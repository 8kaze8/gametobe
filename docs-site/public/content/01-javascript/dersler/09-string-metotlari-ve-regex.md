# 09 - String Metotları ve Regular Expressions (Regex)

Metin işleme JavaScript'te çok sık karşılaşacağınız bir iştir. Bu derste string metotlarını ve regex kullanımını detaylıca öğreneceğiz.

---

## String Oluşturma Yöntemleri

```javascript
// Çift tırnak
const str1 = "Merhaba";

// Tek tırnak
const str2 = 'Dünya';

// Template literal (backtick)
const str3 = `JavaScript`;

// String constructor
const str4 = new String("Nadir kullanılır");
```

⚠️ **Dikkat:** `new String()` kullanmayın; obje döndürür, primitive değil. `"x" === new String("x")` false döner.

💡 **İpucu:** Pratikte çift/tek tırnak ve template literal kullanılır.

---

## String Immutability

String'ler **değişmezdir (immutable)**. Metotlar orijinal string'i değiştirmez, yeni string döner.

```javascript
let metin = "merhaba";
metin.toUpperCase();  // Yeni string döner, metin değişmez
console.log(metin);   // "merhaba"

// Değişikliği kaydetmek için atama gerekir
metin = metin.toUpperCase();
console.log(metin);   // "MERHABA"
```

---

## length Özelliği

```javascript
const cumle = "JavaScript öğreniyorum";
console.log(cumle.length);  // 20
```

---

## charAt, indexOf, lastIndexOf

```javascript
const metin = "Merhaba Dünya";

// charAt - index'teki karakter
console.log(metin.charAt(0));   // "M"
console.log(metin.charAt(8));   // "D"
console.log(metin.charAt(99)); // "" (boş string, hata değil)

// indexOf - arananın ilk bulunduğu index
console.log(metin.indexOf("a"));      // 4 (ilk "a")
console.log(metin.indexOf("Dünya"));  // 8
console.log(metin.indexOf("xyz"));    // -1 (bulunamadı)

// lastIndexOf - sondan arama
console.log("test test".lastIndexOf("t"));  // 8
```

---

## includes, startsWith, endsWith

```javascript
const metin = "JavaScript harika bir dildir";

console.log(metin.includes("harika"));   // true
console.log(metin.includes("Python"));   // false
console.log(metin.includes("java"));     // false (büyük/küçük harf duyarlı)

console.log(metin.startsWith("Java"));   // true
console.log(metin.startsWith("Script")); // false

console.log(metin.endsWith("dildir"));  // true
console.log(metin.endsWith("!"));        // false
```

---

## slice, substring

**slice(baslangic, bitis)** - bitis dahil değil. Negatif index destekler.

```javascript
const str = "Merhaba Dünya";

console.log(str.slice(0, 7));    // "Merhaba"
console.log(str.slice(8));      // "Dünya"
console.log(str.slice(-5));     // "Dünya" (sondan 5 karakter)
console.log(str.slice(-12, -6)); // "Merhaba"
```

**substring(baslangic, bitis)** - negatif index yok; 0 kabul edilir.

```javascript
console.log(str.substring(0, 7));  // "Merhaba"
console.log(str.substring(8));    // "Dünya"
console.log(str.substring(8, 3)); // "haba" (küçük değer başlangıç olur)
```

💡 **İpucu:** `slice` daha esnektir; genelde `slice` tercih edilir.

---

## toUpperCase, toLowerCase

```javascript
const metin = "JavaScript";

console.log(metin.toUpperCase());  // "JAVASCRIPT"
console.log(metin.toLowerCase());  // "javascript"

// Sadece ilk harfi büyütme
const baslik = "merhaba dünya";
console.log(baslik.charAt(0).toUpperCase() + baslik.slice(1).toLowerCase());
// "Merhaba dünya"
```

---

## trim, trimStart, trimEnd

Boşlukları kaldırır:

```javascript
const metin = "   Merhaba Dünya   ";

console.log(metin.trim());       // "Merhaba Dünya"
console.log(metin.trimStart()); // "Merhaba Dünya   "
console.log(metin.trimEnd());   // "   Merhaba Dünya"
```

---

## split ve join

**split** - string'i ayırıp dizi oluşturur
**join** - diziyi birleştirip string oluşturur

```javascript
const cumle = "elma armut muz";

console.log(cumle.split(" "));     // ["elma", "armut", "muz"]
console.log(cumle.split(""));      // Her karakter ayrı eleman
console.log("a-b-c".split("-"));   // ["a", "b", "c"]

const kelimeler = ["JavaScript", "harika", "bir", "dil"];
console.log(kelimeler.join(" "));  // "JavaScript harika bir dil"
console.log(kelimeler.join("-"));  // "JavaScript-harika-bir-dil"
```

---

## replace ve replaceAll

```javascript
let metin = "elma armut elma muz elma";

// replace - sadece ilk eşleşmeyi değiştirir
console.log(metin.replace("elma", "portakal"));
// "portakal armut elma muz elma"

// replaceAll - tüm eşleşmeleri değiştirir (ES2021)
console.log(metin.replaceAll("elma", "portakal"));
// "portakal armut portakal muz portakal"

// Regex ile (g flag - global) - tüm eşleşmeler
console.log(metin.replace(/elma/g, "portakal"));
```

---

## repeat, padStart, padEnd

```javascript
// repeat - tekrarla
console.log("ha".repeat(3));  // "hahaha"

// padStart - başa karakter ekle
console.log("5".padStart(3, "0"));   // "005"
console.log("42".padStart(5, " "));  // "   42"

// padEnd - sona karakter ekle
console.log("5".padEnd(3, "0"));     // "500"
```

---

## Template Literals Detaylı Kullanım

```javascript
const isim = "Ali";
const yas = 25;

// Değişken ekleme
console.log(`Merhaba ${isim}, ${yas} yaşındasın.`);

// İfade kullanma
console.log(`2 + 3 = ${2 + 3}`);

// Çok satırlı string
const html = `
  <div>
    <h1>${isim}</h1>
    <p>Yaş: ${yas}</p>
  </div>
`;

// Koşullu içerik
const durum = true;
console.log(`Durum: ${durum ? "Aktif" : "Pasif"}`);
```

---

## Tagged Template Literals (Kısa Tanıtım)

Fonksiyon çağrısı gibi kullanılan özel template işleme:

```javascript
function vurgula(strings, ...values) {
  return strings.reduce((acc, str, i) => {
    return acc + str + (values[i] ? `**${values[i]}**` : "");
  }, "");
}

const isim = "Ali";
const yas = 25;
console.log(vurgula`Merhaba ${isim}, ${yas} yaşındasın.`);
// "Merhaba **Ali**, **25** yaşındasın."
```

---

## RegExp Nedir?

**Regular Expression (Regex)**, metin içinde desen aramak ve eşleştirmek için kullanılan güçlü bir araçtır.

---

## RegExp Oluşturma

### Literal
```javascript
const regex1 = /pattern/;
const regex2 = /elma/gi;  // g: global, i: case-insensitive
```

### Constructor
```javascript
const regex3 = new RegExp("pattern");
const regex4 = new RegExp("elma", "gi");

// Dinamik pattern
const kelime = "test";
const regex5 = new RegExp(kelime);
```

---

## Temel Regex Desenleri

| Desen | Anlamı |
|-------|--------|
| `.` | Herhangi bir karakter (newline hariç) |
| `*` | Önceki karakter 0 veya daha fazla |
| `+` | Önceki karakter 1 veya daha fazla |
| `?` | Önceki karakter 0 veya 1 |
| `\d` | Rakam [0-9] |
| `\w` | Kelime karakteri [a-zA-Z0-9_] |
| `\s` | Boşluk karakteri |
| `^` | Satır başı |
| `$` | Satır sonu |

```javascript
const metin = "Benim 2 numaram 123-456-7890";

console.log(/\d/.test(metin));   // true (rakam var mı)
console.log(/\d+/.exec(metin));  // İlk rakam grubu
console.log(/\d{3}-\d{3}-\d{4}/.test(metin));  // Telefon formatı
```

💡 **İpucu:** Türkçe karakterler (ğ, ü, ş, ı, ö, ç) regex'te düzgün çalışır; `[a-z]` sadece İngilizce alfabeyi kapsar, Türkçe için `[a-züğışöçı]` gibi açık yazın.

---

## Karakter Sınıfları

```javascript
// [a-z] - küçük harf
// [A-Z] - büyük harf
// [0-9] - rakam
// [abc] - a, b veya c

console.log(/[aeiou]/.test("merhaba"));  // true (ünlü var)
console.log(/[0-9]+/.exec("Fiyat: 99 TL"));  // ["99"]
console.log(/[^0-9]/.test("123"));  // false ([^] = değil)
```

---

## test() ve match() Metotları

```javascript
const metin = "JavaScript 2024";

// test() - boolean döner
console.log(/\d/.test(metin));   // true
console.log(/Python/.test(metin));  // false

// match() - eşleşmeleri döner
console.log(metin.match(/\d+/));  // ["2024"]
console.log(metin.match(/\d+/g));  // g ile tüm eşleşmeler
console.log("a1b2c3".match(/\d/g));  // ["1", "2", "3"]
```

---

## Flags (g, i, m)

```javascript
// g - global: tüm eşleşmeler
"elma armut elma".match(/elma/g);  // ["elma", "elma"]

// i - case insensitive
"JavaScript".match(/java/i);  // ["Java"]

// m - multiline: ^ ve $ her satır için
const cokSatir = `birinci
ikinci`;
cokSatir.match(/^ikinci$/m);  // ["ikinci"]
```

---

## Gerçek Dünya Regex Örnekleri

### Email Validasyonu
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(emailRegex.test("ali@example.com"));   // true
console.log(emailRegex.test("gecersiz-email"));    // false
```

### Türk Telefon Numarası
```javascript
// 05XX XXX XX XX formatı
const telefonRegex = /^05[0-9]\s?[0-9]{3}\s?[0-9]{2}\s?[0-9]{2}$/;
console.log(telefonRegex.test("0532 123 45 67"));  // true
console.log(telefonRegex.test("05321234567"));     // true (boşluk opsiyonel)
```

### TC Kimlik Numarası (11 rakam)
```javascript
const tcRegex = /^[1-9][0-9]{10}$/;
console.log(tcRegex.test("12345678901"));  // true
console.log(tcRegex.test("02345678901"));  // false (0 ile başlayamaz)
console.log(tcRegex.test("1234567890"));   // false (11 haneli olmalı)
```

### Basit Şifre Kuralları
```javascript
// En az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam
const sifreRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(sifreRegex.test("Sifre123"));   // true
console.log(sifreRegex.test("sifre123"));   // false (büyük harf yok)
```

---

## String Metotları ile Regex Kullanımı

```javascript
const metin = "Merhaba 123 Dünya 456";

// replace + regex
console.log(metin.replace(/\d+/g, "X"));  // "Merhaba X Dünya X"

// split + regex
console.log("a1b2c3".split(/\d/));  // ["a", "b", "c", ""]

// search - ilk eşleşmenin index'i
console.log(metin.search(/\d+/));  // 8
```

---

## 📝 Özet

| String Metot | Açıklama |
|--------------|----------|
| charAt, indexOf, lastIndexOf | Karakter/konum bulma |
| includes, startsWith, endsWith | İçerik kontrolü |
| slice, substring | Parça alma |
| toUpperCase, toLowerCase | Büyük/küçük harf |
| trim, split, join | Temizleme, ayırma, birleştirme |
| replace, replaceAll | Değiştirme |
| repeat, padStart, padEnd | Tekrar, doldurma |

| Regex | Açıklama |
|-------|----------|
| \d, \w, \s | Rakam, kelime, boşluk |
| ., *, +, ? | Karakter, tekrar |
| [a-z], [0-9] | Karakter sınıfları |
| ^, $ | Başlangıç, bitiş |
| g, i, m | Global, case-insensitive, multiline |
| test(), match() | Eşleşme kontrolü |
