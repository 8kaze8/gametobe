# 08 - Nesneler (Objects)

Nesneler, anahtar-değer çiftleriyle veri saklamamızı sağlayan JavaScript'in temel veri yapılarından biridir. Bu derste nesnelerin tüm özelliklerini ve kullanım alanlarını öğreneceğiz.

---

## Nesne Nedir?

**Nesne (Object)**, gerçek dünyadaki varlıkları programlamada temsil etmek için kullandığımız yapılardır. Özellikler (property) ve davranışlar (method) içerir.

```javascript
// Basit bir nesne
const kisi = {
  isim: "Ali",
  yas: 25,
  sehir: "İstanbul"
};
```

---

## Nesne Oluşturma Yöntemleri

### 1. Object Literal (En yaygın)
```javascript
const urun = {
  id: 1,
  ad: "Laptop",
  fiyat: 25000
};
```

### 2. Object Constructor
```javascript
const kisi = new Object();
kisi.isim = "Ayşe";
kisi.yas = 30;
```

### 3. Object.create()
```javascript
const prototip = { selamla: function() { console.log("Merhaba"); } };
const obje = Object.create(prototip);
obje.isim = "Mehmet";
```

💡 **İpucu:** Günlük kullanımda Object Literal tercih edilir; daha okunaklı ve kısadır.

---

## Özelliklere Erişim

### Dot Notation (Nokta ile)
```javascript
const kisi = {
  isim: "Elif",
  yas: 28,
  "favori renk": "mavi"  // Boşluklu key
};

console.log(kisi.isim);     // "Elif"
console.log(kisi.yas);      // 28
// console.log(kisi.favori renk);  // Hata! Boşluklu key için bracket
```

### Bracket Notation (Köşeli parantez ile)
```javascript
console.log(kisi["isim"]);        // "Elif"
console.log(kisi["favori renk"]); // "mavi"

// Değişken ile dinamik erişim
const anahtar = "yas";
console.log(kisi[anahtar]);  // 28
```

---

## Özellik Ekleme, Güncelleme, Silme

```javascript
const araba = {
  marka: "Toyota",
  model: "Corolla"
};

// Ekleme
araba.yil = 2023;
araba["renk"] = "Beyaz";

// Güncelleme
araba.model = "Camry";

// Silme
delete araba.renk;
console.log(araba);  // { marka: "Toyota", model: "Camry", yil: 2023 }
```

---

## Object.keys(), Object.values(), Object.entries()

```javascript
const kisi = {
  isim: "Can",
  yas: 22,
  sehir: "Ankara"
};

console.log(Object.keys(kisi));    // ["isim", "yas", "sehir"]
console.log(Object.values(kisi)); // ["Can", 22, "Ankara"]
console.log(Object.entries(kisi));
// [["isim", "Can"], ["yas", 22], ["sehir", "Ankara"]]

// Döngü ile kullanım
for (const [key, value] of Object.entries(kisi)) {
  console.log(`${key}: ${value}`);
}
```

---

## Object.assign() ve Spread ile Kopyalama

```javascript
const kaynak = { a: 1, b: 2 };
const hedef = {};

// Object.assign - hedefe kopyalar
Object.assign(hedef, kaynak);
console.log(hedef);  // { a: 1, b: 2 }

// Spread ile kopyalama (daha modern)
const kopya = { ...kaynak };

// Birden fazla nesne birleştirme
const obj1 = { a: 1 };
const obj2 = { b: 2 };
const birlestirilmis = { ...obj1, ...obj2 };
console.log(birlestirilmis);  // { a: 1, b: 2 }
```

⚠️ **Dikkat:** Her iki yöntem de **shallow (sığ) kopya** yapar. İç içe nesneler referans olarak kopyalanır.

```javascript
const orijinal = { ad: "Test", detay: { x: 1 } };
const kopya = { ...orijinal };
kopya.detay.x = 999;
console.log(orijinal.detay.x);  // 999 - orijinal de değişti!
```

---

## Destructuring Assignment

```javascript
const kisi = {
  isim: "Zeynep",
  yas: 26,
  sehir: "İzmir"
};

const { isim, yas } = kisi;
console.log(isim, yas);  // "Zeynep" 26

// Farklı değişken adı
const { isim: ad, yas: yil } = kisi;

// Default değer
const { isim: n, ulke = "Türkiye" } = kisi;
console.log(ulke);  // "Türkiye"

// Rest
const { isim: i, ...digerleri } = kisi;
console.log(digerleri);  // { yas: 26, sehir: "İzmir" }
```

---

## Computed Property Names

Köşeli parantez ile dinamik key oluşturma:

```javascript
const prefix = "user";
const id = 1;

const obje = {
  [prefix + "_" + id]: "Ali",
  [prefix + "Name"]: "Ayşe",
  ["hesapla_" + 2 + "_kati"]: 4
};

console.log(obje.user_1);  // "Ali"
console.log(obje.userName);  // "Ayşe"
```

---

## Shorthand Property Names

Değişken adı ile key aynıysa kısaltma kullanılabilir:

```javascript
const isim = "Mehmet";
const yas = 35;
const sehir = "Bursa";

// Uzun
const kisi1 = {
  isim: isim,
  yas: yas,
  sehir: sehir
};

// Shorthand
const kisi2 = { isim, yas, sehir };
console.log(kisi2);  // { isim: "Mehmet", yas: 35, sehir: "Bursa" }
```

---

## Method Tanımlama

Nesne içinde fonksiyon tanımlama:

```javascript
const hesapMakinesi = {
  topla: function(a, b) {
    return a + b;
  },
  // Shorthand - ES6
  cikar(a, b) {
    return a - b;
  }
};

console.log(hesapMakinesi.topla(5, 3));   // 8
console.log(hesapMakinesi.cikar(10, 4));  // 6
```

---

## this Keyword (Temel Seviye)

`this`, metodu çağıran nesneye referans verir:

```javascript
const kisi = {
  isim: "Ali",
  selamla: function() {
    console.log("Merhaba, ben " + this.isim);
  }
};

kisi.selamla();  // "Merhaba, ben Ali"
```

⚠️ **Dikkat:** Arrow function'da `this` farklı davranır - kendi `this`'ine sahip değildir, dış scope'un `this`'ini alır.

```javascript
const obje = {
  isim: "Test",
  normal: function() { console.log(this.isim); },  // "Test"
  ok: () => console.log(this.isim)                // undefined
};
```

---

## Nested Objects

İç içe nesneler:

```javascript
const sirket = {
  ad: "TechCo",
  adres: {
    sehir: "İstanbul",
    ilce: "Kadıköy",
    sokak: "Moda Cad. No:1"
  },
  calisanlar: [
    { isim: "Ali", departman: "Yazılım" },
    { isim: "Ayşe", departman: "Tasarım" }
  ]
};

console.log(sirket.adres.sehir);      // "İstanbul"
console.log(sirket.calisanlar[0].isim);  // "Ali"
```

---

## Optional Chaining (?.) ile Güvenli Erişim

Eksik veya undefined property'lere erişirken hata önleme:

```javascript
const kisi = {
  isim: "Can",
  adres: {
    sehir: "Ankara"
    // ilce yok
  }
};

// Geleneksel - hata riski
// console.log(kisi.adres.ilce.postaKodu);  // Hata!

// Optional chaining
console.log(kisi.adres?.ilce?.postaKodu);  // undefined (hata yok)

const kisi2 = null;
console.log(kisi2?.isim);  // undefined
```

---

## Object.freeze() ve Object.seal()

**Object.freeze()** - Nesneyi tamamen dondurur; ekleme, silme, değiştirme yapılamaz.

```javascript
const sabit = Object.freeze({ a: 1, b: 2 });
sabit.a = 99;  // Sessizce yok sayılır (strict mode'da hata)
sabit.c = 3;   // Eklenemez
delete sabit.a;  // Silinemez
```

**Object.seal()** - Özellik ekleme/silme engellenir; mevcut özellikler güncellenebilir.

```javascript
const muhur = Object.seal({ x: 1 });
muhur.x = 2;   // OK
muhur.y = 3;   // Eklenemez
delete muhur.x;  // Silinemez
```

---

## JSON.stringify() ve JSON.parse()

Nesneleri string'e çevirme (API'ye göndermek için) ve string'den nesne oluşturma:

```javascript
const kisi = {
  isim: "Elif",
  yas: 28
};

const jsonString = JSON.stringify(kisi);
console.log(jsonString);  // '{"isim":"Elif","yas":28}'
console.log(typeof jsonString);  // "string"

// Geri dönüşüm
const nesne = JSON.parse(jsonString);
console.log(nesne.isim);  // "Elif"
```

⚠️ **Dikkat:** `JSON.stringify` fonksiyonları, `undefined` ve Symbol'leri atlar. Tarih objeleri string'e dönüşür.

---

## Gerçek Dünya Örnekleri

### Kullanıcı Nesnesi
```javascript
const kullanici = {
  id: 1,
  email: "ali@example.com",
  profil: {
    ad: "Ali",
    soyad: "Yılmaz",
    avatar: "https://example.com/avatar.jpg"
  },
  girisYapti: false,
  girisYap() {
    this.girisYapti = true;
    console.log("Hoş geldiniz, " + this.profil.ad + "!");
  }
};

kullanici.girisYap();
```

### Ürün Kataloğu
```javascript
const urunler = [
  { id: 1, ad: "Klavye", fiyat: 350, stok: 50 },
  { id: 2, ad: "Mouse", fiyat: 150, stok: 0 },
  { id: 3, ad: "Monitor", fiyat: 5000, stok: 12 }
];

// Stokta olanları filtrele
const stoktaOlanlar = urunler.filter(u => u.stok > 0);

// Toplam envanter değeri
const toplamDeger = urunler.reduce((acc, u) => acc + (u.fiyat * u.stok), 0);
console.log("Toplam envanter: " + toplamDeger + " TL");
```

---

## 📝 Özet

| Konu | Açıklama |
|------|----------|
| Literal | `{ key: value }` - en yaygın |
| Dot vs Bracket | `.key` veya `["key"]` |
| keys/values/entries | Nesne anahtar ve değerlerini al |
| Spread `{...obj}` | Shallow kopya |
| Destructuring | `const { a, b } = obj` |
| Optional chaining | `obj?.prop?.nested` |
| freeze/seal | Değişikliği kısıtla |
| JSON | `stringify` / `parse` |
