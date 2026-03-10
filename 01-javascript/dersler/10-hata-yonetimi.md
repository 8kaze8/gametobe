# 10 - Hata Yönetimi (Error Handling)

Programlarımız çalışırken beklenmeyen durumlarla karşılaşabilir. Hata yönetimi sayesinde bu durumları yakalayıp uygun şekilde ele alabiliriz. Bu derste hata türlerini ve yönetim tekniklerini öğreneceğiz.

---

## Hata Nedir? Runtime vs Syntax Error

### Syntax Error
Kod yazım kurallarına uymadığında oluşur. Program hiç çalışmaz.

```javascript
// Syntax Error örnekleri
// const x = ;           // Eksik değer
// function test( { }    // Kapanmamış parantez
// if (true)             // Eksik süslü parantez
```

### Runtime Error
Kod çalışırken oluşan hatalardır. Program çalışmaya başlar ama belirli bir noktada hata verir.

```javascript
// Runtime Error
const obj = null;
// console.log(obj.property);  // TypeError: Cannot read property of null

const arr = [1, 2, 3];
// arr[10].toString();  // TypeError (undefined üzerinde işlem)
```

---

## try...catch Yapısı

Hataları yakalamak ve programın çökmesini önlemek için kullanılır:

```javascript
try {
  // Riskli kod buraya
  const sonuc = 10 / 0;
  console.log(sonuc);  // Infinity (hata değil)
} catch (hata) {
  // Hata oluşursa bu blok çalışır
  console.log("Hata yakalandı:", hata.message);
}

console.log("Program devam ediyor...");
```

```javascript
try {
  JSON.parse("gecersiz json");  // SyntaxError
} catch (e) {
  console.log("JSON ayrıştırma hatası:", e.message);
}
```

---

## finally Bloğu

`finally` bloğu hata olsun ya da olmasın **her zaman** çalışır. Kaynak temizliği için idealdir.

```javascript
let dosyaAcik = true;

try {
  console.log("Dosya işleniyor...");
  throw new Error("Beklenmeyen hata");
} catch (e) {
  console.log("Hata:", e.message);
} finally {
  dosyaAcik = false;
  console.log("Kaynaklar temizlendi. Dosya kapatıldı.");
}
```

---

## throw İfadesi ile Hata Fırlatma

Kendi hatalarımızı oluşturabiliriz:

```javascript
function yasKontrol(yas) {
  if (yas < 0 || yas > 150) {
    throw new Error("Geçersiz yaş değeri!");
  }
  return "Yaş geçerli: " + yas;
}

try {
  yasKontrol(-5);
} catch (e) {
  console.log(e.message);  // "Geçersiz yaş değeri!"
}
```

---

## Error Nesnesi ve Özellikleri

| Özellik | Açıklama |
|---------|----------|
| message | Hata mesajı |
| name | Hata türü |
| stack | Çağrı yığını (stack trace) |

```javascript
try {
  throw new Error("Özel hata mesajı");
} catch (e) {
  console.log(e.name);    // "Error"
  console.log(e.message); // "Özel hata mesajı"
  console.log(e.stack);   // Hata satırlarını gösterir
}
```

---

## Hata Türleri

### TypeError
Değer beklenen türde değilken:

```javascript
const num = 42;
// num.toUpperCase();  // TypeError: num.toUpperCase is not a function
```

### ReferenceError
Tanımsız değişken kullanıldığında:

```javascript
// console.log(tanimlanmamisDegisken);  // ReferenceError
```

### SyntaxError
Sözdizimi hatası (genelde try-catch ile yakalanamaz - parse aşamasında oluşur):

```javascript
try {
  eval("const x = ;");  // eval ile runtime'da oluşursa yakalanabilir
} catch (e) {
  console.log(e.name);  // SyntaxError
}
```

### RangeError
Sayısal değer izin verilen aralıkta değilse:

```javascript
// const arr = new Array(-1);  // RangeError
```

### URIError
`encodeURI` veya `decodeURI` ile geçersiz URI:

```javascript
try {
  decodeURIComponent("%");
} catch (e) {
  console.log(e.name);  // URIError
}
```

---

## Custom Error Sınıfları Oluşturma

Kendi hata türlerimizi tanımlayabiliriz:

```javascript
class ValidasyonHatasi extends Error {
  constructor(alan, mesaj) {
    super(mesaj);
    this.name = "ValidasyonHatasi";
    this.alan = alan;
  }
}

function emailKontrol(email) {
  if (!email.includes("@")) {
    throw new ValidasyonHatasi("email", "Geçerli bir email giriniz");
  }
}

try {
  emailKontrol("gecersiz");
} catch (e) {
  if (e instanceof ValidasyonHatasi) {
    console.log(`${e.alan} alanında hata: ${e.message}`);
  }
}
```

---

## Error Handling Best Practices

1. **Sadece yakalayabileceğiniz hataları yakalayın** - bilinmeyen hataları da loglayın
2. **Hata mesajlarını anlamlı yazın** - debug'ı kolaylaştırır
3. **Gereksiz try-catch kullanmayın** - her yere sarmalamayın
4. **Hataları bastırmayın** - boş catch bloğu yazmayın

```javascript
// Kötü
try {
  riskliIslem();
} catch (e) {}  // Hata yok sayılıyor!

// İyi
try {
  riskliIslem();
} catch (e) {
  console.error("İşlem başarısız:", e);
  // Gerekirse kullanıcıya bilgi ver
}
```

---

## Asenkron Kodda Hata Yakalama

### Promise.catch
```javascript
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(hata => console.error("API hatası:", hata));
```

### async/await try/catch
```javascript
async function veriGetir() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
  } catch (hata) {
    console.error("Veri alınamadı:", hata);
    throw hata;  // Üst katmana ilet
  }
}
```

⚠️ **Dikkat:** `async/await` kullanırken mutlaka `try/catch` ile sarmalayın; aksi halde rejected promise sessizce kalabilir.

💡 **İpucu:** Geliştirme ortamında `console.error(e)` yerine `console.error(e)` + `e.stack` yazdırmak debug'ı kolaylaştırır. Production'da hassas bilgileri loglamayın.

---

## Defensive Programming

Beklenmeyen durumlara karşı kod yazma yaklaşımı:

```javascript
function kullaniciBilgisi(kullanici) {
  // Null/undefined kontrolü
  if (!kullanici) {
    return "Bilinmeyen kullanıcı";
  }
  return kullanici.isim || "İsimsiz";
}

function sayiBol(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Parametreler sayı olmalı");
  }
  if (b === 0) {
    throw new Error("Sıfıra bölme hatası");
  }
  return a / b;
}
```

---

## Validation Fonksiyonları Yazma

```javascript
function emailGecerliMi(email) {
  if (typeof email !== "string" || email.trim() === "") {
    return { gecerli: false, mesaj: "Email boş olamaz" };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { gecerli: false, mesaj: "Geçersiz email formatı" };
  }
  return { gecerli: true };
}

function sifreGecerliMi(sifre) {
  const hatalar = [];
  if (sifre.length < 8) hatalar.push("En az 8 karakter olmalı");
  if (!/[A-Z]/.test(sifre)) hatalar.push("En az 1 büyük harf olmalı");
  if (!/[a-z]/.test(sifre)) hatalar.push("En az 1 küçük harf olmalı");
  if (!/\d/.test(sifre)) hatalar.push("En az 1 rakam olmalı");
  return {
    gecerli: hatalar.length === 0,
    hatalar
  };
}
```

---

## Gerçek Dünya Örnekleri

### Form Validasyonu
```javascript
function formValidEt(formData) {
  const hatalar = [];

  if (!formData.ad?.trim()) {
    hatalar.push({ alan: "ad", mesaj: "Ad zorunludur" });
  }
  if (!formData.email?.trim()) {
    hatalar.push({ alan: "email", mesaj: "Email zorunludur" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    hatalar.push({ alan: "email", mesaj: "Geçersiz email" });
  }

  return {
    gecerli: hatalar.length === 0,
    hatalar
  };
}

const sonuc = formValidEt({ ad: "", email: "test" });
if (!sonuc.gecerli) {
  sonuc.hatalar.forEach(h => console.log(`${h.alan}: ${h.mesaj}`));
}
```

### API Hata Yönetimi
```javascript
async function apiIstek(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    const data = await response.json();
    return { basarili: true, data };
  } catch (hata) {
    if (hata.name === "TypeError" && hata.message.includes("fetch")) {
      return { basarili: false, mesaj: "Ağ bağlantısı hatası" };
    }
    return { basarili: false, mesaj: hata.message };
  }
}
```

---

## 📝 Özet

| Konu | Açıklama |
|------|----------|
| try/catch/finally | Hata yakalama blokları |
| throw | Özel hata fırlatma |
| Error, TypeError, vb. | Hata türleri |
| Custom Error | extends Error ile özel sınıf |
| async/await | try/catch ile sarmalayın |
| Defensive coding | Null/type kontrolleri |
| Validation | Girdi doğrulama fonksiyonları |
