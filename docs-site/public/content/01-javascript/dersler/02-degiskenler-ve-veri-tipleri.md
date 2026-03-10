# Değişkenler ve Veri Tipleri

Değişkenler, verileri saklamak için kullandığımız isimlendirilmiş alanlardır. Bu derste JavaScript'te değişken tanımlama ve veri tipleri konularını detaylıca inceleyeceğiz.

---

## Değişken Nedir?

**Değişken**, bellekte bir değer tutmak için kullandığımız bir "kutudur". Bu kutuya bir isim veririz ve içine değer koyarız. İhtiyaç olduğunda bu değeri kullanır veya değiştiririz.

```javascript
// Basit değişken örneği
let yas = 25;
let isim = "Ahmet";
let aktif = true;

console.log(isim);  // Ahmet
console.log(yas);   // 25
```

Programlama dillerinde değişkenler, gerçek hayattaki etiketli kutulara benzer. "yas" etiketli kutuda 25, "isim" etiketli kutuda "Ahmet" saklanır.

---

## var, let, const Farkları

JavaScript'te üç farklı şekilde değişken tanımlayabiliriz. Her birinin farklı davranışları vardır.

### var (Eski Yöntem - ES5)

```javascript
var sayi = 10;
var metin = "merhaba";

// Yeniden tanımlama (redeclaration) izin verir - BU SORUNLUDUR
var sayi = 20;  // Hata vermez!
console.log(sayi);  // 20

// Fonksiyon scope - blok scope YOK
if (true) {
  var x = 5;
}
console.log(x);  // 5 - Blok dışından erişilebilir!
```

### let (Önerilen - ES6)

```javascript
let sayi = 10;

// Yeniden tanımlama HATA verir
let sayi = 20;  // SyntaxError: Identifier 'sayi' has already been declared

// Değer güncelleme izin verilir
sayi = 20;  // Bu çalışır

// Blok scope
if (true) {
  let y = 5;
}
console.log(y);  // ReferenceError: y is not defined
```

### const (Sabit Değerler için - ES6)

```javascript
const PI = 3.14159;
const API_URL = "https://api.example.com";

// Yeniden atama YASAK
PI = 3.14;  // TypeError: Assignment to constant variable

// const ile nesne/dizi tanımlandığında - içeriği değiştirilebilir
const dizi = [1, 2, 3];
dizi.push(4);  // İzin verilir - referans aynı kalıyor
// dizi = [1, 2, 3, 4];  // Bu HATA - yeni atama yasak
```

### Karşılaştırma Tablosu

| Özellik | var | let | const |
|---------|-----|-----|-------|
| Yeniden tanımlama | ✅ | ❌ | ❌ |
| Yeniden atama | ✅ | ✅ | ❌ |
| Scope | Fonksiyon | Blok | Blok |
| Hoisting | Var (undefined) | Temporal dead zone | Temporal dead zone |

### Hoisting Nedir?

```javascript
// var ile hoisting
console.log(ad);  // undefined (hata vermez ama değer yok)
var ad = "Mehmet";
console.log(ad);  // Mehmet

// let ile - hoisting var ama kullanılamaz (Temporal Dead Zone)
console.log(soyad);  // ReferenceError
let soyad = "Yılmaz";
```

💡 **İpucu:** Modern JavaScript'te `var` kullanmayın. Varsayılan olarak `const`, değişecek değerler için `let` kullanın.

⚠️ **Dikkat:** `const` nesne veya dizi için referansı sabitler, içeriği değil. Yani `dizi.push()` çalışır ama `dizi = []` çalışmaz.

---

## Veri Tipleri

JavaScript'te 7 temel (primitive) veri tipi vardır:

### 1. String (Metin)

```javascript
let tekTirnak = 'Merhaba';
let ciftTirnak = "Dünya";
let templateLiteral = `JavaScript`;

// Kaçış karakterleri
let metin = "O dedi ki: \"Selam!\"";  // O dedi ki: "Selam!"
let yol = "C:\\Users\\dosya.txt";
let satir = "Birinci satır\nİkinci satır";

console.log(typeof metin);  // "string"
```

### 2. Number (Sayı)

```javascript
let tamSayi = 42;
let ondalik = 3.14;
let negatif = -100;
let bilimsel = 2.5e6;  // 2500000

console.log(typeof tamSayi);  // "number"
```

### 3. Boolean (Mantıksal)

```javascript
let dogru = true;
let yanlis = false;

console.log(typeof dogru);  // "boolean"
```

### 4. Null

```javascript
let bos = null;  // Bilinçli "boş" değer

console.log(typeof bos);  // "object" (JavaScript'te bilinen bir hata!)
```

### 5. Undefined

```javascript
let tanimsiz;
console.log(tanimsiz);   // undefined
console.log(typeof tanimsiz);  // "undefined"
```

### 6. Symbol (ES6)

```javascript
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 === id2);  // false - her Symbol benzersizdir

// Nesne özellikleri için benzersiz anahtar
const OBJE = {
  [Symbol("gizli")]: "gizli değer"
};
```

### 7. BigInt (Çok Büyük Sayılar)

```javascript
let buyukSayi = 9007199254740991n;  // n suffix
let baska = BigInt("9007199254740991");

console.log(typeof buyukSayi);  // "bigint"
```

---

## typeof Operatörü

Bir değişkenin tipini öğrenmek için `typeof` kullanırız:

```javascript
console.log(typeof "merhaba");    // "string"
console.log(typeof 42);           // "number"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof null);         // "object" (dikkat!)
console.log(typeof {});           // "object"
console.log(typeof []);           // "object"
console.log(typeof function(){}); // "function"

// Null kontrolü
let deger = null;
console.log(deger === null);  // true - doğru null kontrolü
```

---

## Tip Dönüşümleri

### Otomatik Dönüşüm (Type Coercion)

JavaScript bazı durumlarda tipleri otomatik dönüştürür:

```javascript
// String + Number = String
console.log("5" + 3);     // "53" - string birleştirme
console.log(5 + "3");     // "53"
console.log("5" - 3);     // 2 - çıkarmada number'a dönüşür

// Boolean to Number
console.log(true + 1);    // 2
console.log(false + 1);   // 1

// Karşılaştırmada
console.log("10" == 10);  // true - tip dönüşümü yapar
console.log("10" === 10); // false - tip kontrolü yapar
```

⚠️ **Dikkat:** `==` kullanmak yerine her zaman `===` kullanın. Tip dönüşümü beklenmedik hatalara yol açabilir.

### Açık Dönüşüm (Explicit Conversion)

### Number() Fonksiyonu

```javascript
console.log(Number("42"));      // 42
console.log(Number("3.14"));    // 3.14
console.log(Number(""));        // 0
console.log(Number("  "));      // 0
console.log(Number("abc"));     // NaN
console.log(Number(true));      // 1
console.log(Number(false));     // 0
console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN
```

### String() Fonksiyonu

```javascript
console.log(String(42));        // "42"
console.log(String(3.14));     // "3.14"
console.log(String(true));     // "true"
console.log(String(null));     // "null"
console.log(String(undefined)); // "undefined"
```

### Boolean() Fonksiyonu

```javascript
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean("metin"));  // true
console.log(Boolean(null));     // false
console.log(Boolean(undefined)); // false
```

---

## parseInt ve parseFloat

Sayı içeren metinleri sayıya dönüştürmek için özelleşmiş fonksiyonlar:

```javascript
console.log(parseInt("42"));         // 42
console.log(parseInt("42px"));       // 42 - baştan sayı okur
console.log(parseInt("px42"));       // NaN
console.log(parseInt("10", 10));     // 10 (ondalık)
console.log(parseInt("1010", 2));    // 10 (ikili)

console.log(parseFloat("3.14"));     // 3.14
console.log(parseFloat("3.14.15"));  // 3.14 - ilk geçerli sayıyı alır
```

💡 **İpucu:** CSS değerlerinden sayı çıkarmak için `parseInt("100px")` veya `parseFloat("3.5em")` kullanılır.

---

## NaN ve isNaN

**NaN** = "Not a Number" - Geçersiz sayısal işlem sonucu:

```javascript
console.log(0 / 0);           // NaN
console.log("abc" - 5);       // NaN
console.log(Number("xyz"));   // NaN

// NaN hiçbir şeye eşit değildir, kendisine bile!
console.log(NaN === NaN);     // false

// Doğru NaN kontrolü
console.log(isNaN(NaN));      // true
console.log(isNaN("hello"));  // true
console.log(isNaN("123"));    // false - "123" sayıya dönüştürülebilir

// ES6: Number.isNaN - daha güvenli
console.log(Number.isNaN(NaN));   // true
console.log(Number.isNaN("hello")); // false - önce dönüştürmez
```

---

## Template Literals (Backtick Kullanımı)

Backtick (`` ` ``) ile çok satırlı stringler ve değişken gömme:

```javascript
let ad = "Ali";
let yas = 30;

// Klasik yöntem
let mesaj = "Merhaba " + ad + ", yaşınız " + yas;

// Template literal
let mesaj2 = `Merhaba ${ad}, yaşınız ${yas}`;
console.log(mesaj2);  // Merhaba Ali, yaşınız 30

// İfade kullanımı
console.log(`2 + 3 = ${2 + 3}`);  // 2 + 3 = 5

// Çok satırlı
let cokSatir = `
  Bu bir
  çok satırlı
  metindir.
`;
```

💡 **İpucu:** Template literals sadece string birleştirme için değil, SQL sorguları veya HTML şablonları oluşturmak için de kullanılır.

---

## Değişken İsimlendirme Kuralları

### Geçerli Kurallar

```javascript
let isim;        // ✓ Harf ile başlar
let _gizli;      // ✓ Alt çizgi ile başlayabilir
let sayi2;       // ✓ Rakam ortada olabilir
let kullaniciAdi; // ✓ camelCase önerilir
```

### Geçersiz Örnekler

```javascript
let 2sayi;       // ✗ Rakamla başlayamaz
let kullanici-adi; // ✗ Tire kullanılamaz
let class;       // ✗ Rezerve kelime
let kullanici adi; // ✗ Boşluk olamaz
```

### camelCase Kuralı

JavaScript'te değişken ve fonksiyon isimleri **camelCase** ile yazılır:

```javascript
let kullaniciAdi = "ahmet";
let siparisToplami = 150.50;
let aktifMi = true;

// Sabitler (const) genelde UPPER_SNAKE_CASE
const MAX_SAYI = 100;
const API_BASE_URL = "https://api.example.com";
```

### Rezerve Kelimeler

`let`, `const`, `var`, `if`, `else`, `for`, `function`, `return`, `class` gibi kelimeler kullanılamaz.

---

## 📝 Özet

- **Değişkenler** veri saklamak için kullanılır; `let` ve `const` tercih edilir
- **Veri tipleri**: string, number, boolean, null, undefined, symbol, bigint
- **typeof** ile tip kontrolü yapılır; `null` için `=== null` kullanın
- **Tip dönüşümü**: `Number()`, `String()`, `Boolean()` ile açık dönüşüm yapın
- **parseInt** ve **parseFloat** metin içinden sayı çıkarır
- **NaN** geçersiz sayısal sonuçtur; kontrol için `Number.isNaN()` kullanın
- **Template literals** (`` ` ``) ile `${değişken}` şeklinde string içine değer gömülür
- **camelCase** değişken isimlendirme için standarttır
