# Koşullu İfadeler

Programlarımızda kararlar almamızı sağlayan yapılar bu derste ele alınacak. Hangi kodun ne zaman çalışacağını kontrol etmeyi öğreneceksiniz.

---

## if İfadesi

Belirli bir koşul **true** olduğunda kod bloğunu çalıştırır:

```javascript
let yas = 20;

if (yas >= 18) {
  console.log("Reşitsiniz.");
}

// Tek satır için süslü parantez opsiyonel (önerilmez)
if (yas >= 18) console.log("Reşitsiniz.");
```

### Temel Sözdizimi

```javascript
if (koşul) {
  // koşul true ise burası çalışır
}
```

```javascript
// Örnek: Pozitif sayı kontrolü
let sayi = 5;
if (sayi > 0) {
  console.log("Sayı pozitiftir.");
}

// Örnek: String kontrolü
let isim = "Ahmet";
if (isim.length > 0) {
  console.log(`Hoş geldin, ${isim}!`);
}
```

---

## if...else İfadesi

Koşul **false** olduğunda alternatif kod çalıştırır:

```javascript
let yas = 15;

if (yas >= 18) {
  console.log("Reşitsiniz.");
} else {
  console.log("Reşit değilsiniz.");
}
// Çıktı: "Reşit değilsiniz."
```

```javascript
// Çift sayı kontrolü
let sayi = 7;
if (sayi % 2 === 0) {
  console.log("Çift sayı");
} else {
  console.log("Tek sayı");
}
```

---

## else if Zinciri

Birden fazla koşulu sırayla kontrol etmek için:

```javascript
let not = 75;

if (not >= 90) {
  console.log("Harf notu: A");
} else if (not >= 80) {
  console.log("Harf notu: B");
} else if (not >= 70) {
  console.log("Harf notu: C");
} else if (not >= 60) {
  console.log("Harf notu: D");
} else {
  console.log("Harf notu: F");
}
// Çıktı: "Harf notu: C"
```

⚠️ **Dikkat:** `else if` sıralaması önemlidir. Önce genel koşullar, sonra özel koşullar yazılmalı. `not >= 60`'ı en başa yazarsanız diğerleri hiç çalışmaz.

---

## switch...case Yapısı

Tek bir değişkenin farklı değerlerine göre dallanma:

```javascript
let gun = 3;

switch (gun) {
  case 1:
    console.log("Pazartesi");
    break;
  case 2:
    console.log("Salı");
    break;
  case 3:
    console.log("Çarşamba");
    break;
  case 4:
    console.log("Perşembe");
    break;
  case 5:
    console.log("Cuma");
    break;
  case 6:
  case 7:
    console.log("Hafta sonu");
    break;
  default:
    console.log("Geçersiz gün");
}
// Çıktı: "Çarşamba"
```

### String ile switch

```javascript
let meyve = "elma";

switch (meyve) {
  case "elma":
    console.log("Kırmızı veya yeşil");
    break;
  case "muz":
    console.log("Sarı");
    break;
  case "portakal":
    console.log("Turuncu");
    break;
  default:
    console.log("Bilinmeyen meyve");
}
```

---

## break ve default

### break

`break` olmazsa **fall-through** olur: Sonraki case'ler de çalışır:

```javascript
let x = 1;
switch (x) {
  case 1:
    console.log("Bir");
    // break YOK!
  case 2:
    console.log("İki");
    break;
}
// Çıktı: "Bir" ve "İki" (ikisi de yazdırılır!)
```

Bazı durumlarda fall-through bilerek kullanılır (örneğin yukarıdaki 6 ve 7 hafta sonu için).

### default

Hiçbir case eşleşmezse `default` bloğu çalışır. Sonda olması zorunlu değildir:

```javascript
switch (deger) {
  default:
    console.log("Bilinmiyor");
    break;
  case "a":
    console.log("A");
    break;
}
```

---

## Truthy ve Falsy Değerler

JavaScript'te koşullarda kullanılan bazı değerler otomatik olarak **true** veya **false** gibi değerlendirilir.

### Falsy Değerler (false gibi kabul edilenler)

```javascript
// 6 tane falsy değer var:
Boolean(false);    // false
Boolean(0);        // false
Boolean(-0);       // false
Boolean("");       // false - boş string
Boolean(null);     // false
Boolean(undefined);// false
Boolean(NaN);      // false
```

### Truthy Değerler

Yukarıdakiler dışındaki **her şey** truthy'dir:

```javascript
Boolean(" ");      // true - boşluk bile
Boolean("false");  // true - string "false"
Boolean(1);        // true
Boolean([]);       // true - boş dizi
Boolean({});       // true - boş nesne
Boolean(function(){}); // true
```

### Kısa Kontrol Örnekleri

```javascript
let isim = "";
if (isim) {
  console.log("İsim var");
} else {
  console.log("İsim boş");  // Bu çalışır
}

let dizi = [];
if (dizi) {
  console.log("Dizi var");  // Bu çalışır - boş dizi truthy!
}
if (dizi.length) {
  console.log("Dizide eleman var");  // Çalışmaz - 0 falsy
}
```

💡 **İpucu:** Dizinin boş olup olmadığını `dizi.length === 0` ile, string boşluğu `metin === ""` veya `metin.length === 0` ile kontrol edin.

---

## Mantıksal Operatörlerle Koşullar

`&&` ve `||` ile kısa koşullar yazılabilir:

```javascript
let yas = 25;
let ehliyetVar = true;

// && ile: Her ikisi de gerekli
if (yas >= 18 && ehliyetVar) {
  console.log("Araç kullanabilirsiniz.");
}

// || ile: Biri yeterli
let odemeYontemi = "nakit";  // veya "kredi" veya "havale"
if (odemeYontemi === "nakit" || odemeYontemi === "kredi") {
  console.log("Ödeme kabul edildi.");
}

// ! ile ters çevirme
let kapali = false;
if (!kapali) {
  console.log("Mağaza açık.");
}
```

---

## İç İçe if Yapıları (Nested if)

if bloğunun içinde başka if kullanmak:

```javascript
let yas = 25;
let ehliyetVar = true;

if (yas >= 18) {
  if (ehliyetVar) {
    console.log("Araç kullanabilirsiniz.");
  } else {
    console.log("Ehliyet almanız gerekiyor.");
  }
} else {
  console.log("Yaşınız yeterli değil.");
}
```

⚠️ **Dikkat:** Çok fazla iç içe if (3+ seviye) kod okunabilirliğini azaltır. Guard clause veya fonksiyonlara bölme düşünün.

---

## Ternary Operatör ile Koşullar

Kısa if-else için tek satırda yazım:

```javascript
let yas = 20;
let mesaj = yas >= 18 ? "Reşit" : "Reşit değil";
console.log(mesaj);

// Fonksiyon dönüşünde
function minBul(a, b) {
  return a < b ? a : b;
}
console.log(minBul(5, 10));  // 5
```

---

## Guard Clause Pattern

Önce hata/geçersiz durumları kontrol edip erken çıkış yapmak. İç içe if'leri azaltır:

```javascript
// Kötü: İç içe if
function kullaniciBilgisi(kullanici) {
  if (kullanici) {
    if (kullanici.ad) {
      if (kullanici.yas >= 18) {
        return `Hoş geldin ${kullanici.ad}`;
      }
    }
  }
  return "Geçersiz kullanıcı";
}

// İyi: Guard clause
function kullaniciBilgisi(kullanici) {
  if (!kullanici) return "Geçersiz kullanıcı";
  if (!kullanici.ad) return "İsim gerekli";
  if (kullanici.yas < 18) return "Yaş sınırı 18";

  return `Hoş geldin ${kullanici.ad}`;
}
```

💡 **İpucu:** Guard clause ile "mutlu yol" (happy path) en altta kalır, kod daha okunaklı olur.

---

## Gerçek Dünya Örnekleri

### Yaş Kontrolü

```javascript
function yasKontrol(yas) {
  if (typeof yas !== "number" || yas < 0) {
    return "Geçersiz yaş";
  }
  if (yas < 18) {
    return "Reşit değilsiniz";
  }
  if (yas >= 65) {
    return "Yaşlı indirimi uygulanabilir";
  }
  return "İşlem devam edebilir";
}

console.log(yasKontrol(25));  // "İşlem devam edebilir"
console.log(yasKontrol(16));  // "Reşit değilsiniz"
```

### Not Hesaplama

```javascript
function harfNotu(puan) {
  if (puan < 0 || puan > 100) return "Geçersiz puan";

  if (puan >= 90) return "A";
  if (puan >= 80) return "B";
  if (puan >= 70) return "C";
  if (puan >= 60) return "D";

  return "F";
}

console.log(harfNotu(85));   // "B"
console.log(harfNotu(55));   // "F"
```

### Giriş Validasyonu

```javascript
function girisKontrol(kullaniciAdi, sifre) {
  if (!kullaniciAdi || !kullaniciAdi.trim()) {
    return { basarili: false, mesaj: "Kullanıcı adı boş olamaz" };
  }
  if (kullaniciAdi.length < 3) {
    return { basarili: false, mesaj: "Kullanıcı adı en az 3 karakter olmalı" };
  }
  if (!sifre || sifre.length < 6) {
    return { basarili: false, mesaj: "Şifre en az 6 karakter olmalı" };
  }

  return { basarili: true, mesaj: "Giriş başarılı" };
}

console.log(girisKontrol("", "123456"));      // { basarili: false, ... }
console.log(girisKontrol("ali", "123"));      // { basarili: false, ... }
console.log(girisKontrol("ahmet", "sifre123")); // { basarili: true, ... }
```

---

## 📝 Özet

- **if**: Koşul sağlanırsa blok çalışır
- **if...else**: Koşul false ise alternatif blok çalışır
- **else if**: Çoklu koşul zinciri; sıralama önemli
- **switch**: Tek değişkene göre dallanma; `break` unutmayın
- **Truthy/Falsy**: `false`, `0`, `""`, `null`, `undefined`, `NaN` falsy; diğerleri truthy
- **Guard clause**: Erken çıkış ile iç içe if'leri azaltır
- **Ternary**: Kısa koşullar için `koşul ? a : b`
