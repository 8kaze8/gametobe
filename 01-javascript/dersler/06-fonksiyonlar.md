# 06 - Fonksiyonlar (Functions)

Fonksiyonlar JavaScript'in en temel yapı taşlarından biridir. Bu derste fonksiyonların ne olduğunu, nasıl kullanıldığını ve farklı fonksiyon türlerini detaylıca öğreneceğiz.

---

## Fonksiyon Nedir ve Neden Kullanılır?

**Fonksiyon**, belirli bir işi yapan ve gerektiğinde tekrar tekrar çağrılabilen kod bloklarıdır. Fonksiyonlar sayesinde:

- **Kod tekrarını önleriz** (DRY - Don't Repeat Yourself prensibi)
- **Kodu modüler hale getiririz** - her fonksiyon tek bir işe odaklanır
- **Okunabilirliği artırırız** - karmaşık mantığı mantıksal parçalara böleriz

```javascript
// Fonksiyon olmadan - tekrar eden kod
console.log("Merhaba Ahmet!");
console.log("Merhaba Ayşe!");
console.log("Merhaba Mehmet!");

// Fonksiyon ile - temiz ve tekrarsız
function selamla(isim) {
  console.log("Merhaba " + isim + "!");
}
selamla("Ahmet");
selamla("Ayşe");
selamla("Mehmet");
```

---

## Function Declaration (Fonksiyon Bildirimi)

En geleneksel fonksiyon tanımlama yöntemidir. `function` anahtar kelimesiyle başlar ve **hoisting** sayesinde tanımlanmadan önce bile çağrılabilir.

```javascript
// Fonksiyon bildirimi
function topla(sayi1, sayi2) {
  return sayi1 + sayi2;
}

console.log(topla(5, 3)); // 8

// Hoisting - fonksiyon tanımlanmadan önce çağrılabilir
console.log(carp(4, 5)); // 20
function carp(a, b) {
  return a * b;
}
```

---

## Function Expression (Fonksiyon Ifadesi)

Fonksiyonu bir değişkene atayarak tanımlarız. Hoisting ile davranışı farklıdır.

```javascript
// Fonksiyon ifadesi
const cikar = function(sayi1, sayi2) {
  return sayi1 - sayi2;
};

console.log(cikar(10, 4)); // 6

// Bu çalışmaz! cikar henüz tanımlanmadı (temporal dead zone)
// console.log(cikar(10, 4));
// const cikar = function(sayi1, sayi2) { return sayi1 - sayi2; };
```

---

## Arrow Function (Ok Fonksiyonları) ve Farkları

ES6 ile gelen, daha kısa sözdizimi sağlayan fonksiyon türüdür.

```javascript
// Geleneksel fonksiyon
function kare1(x) {
  return x * x;
}

// Arrow function eşdeğeri
const kare2 = (x) => {
  return x * x;
};

// Tek parametre - parantez opsiyonel
const kare3 = x => x * x;  // return de opsiyonel (tek ifade)

// Çok parametre - parantez gerekli
const topla2 = (a, b) => a + b;

// Parametre yok - boş parantez gerekli
const selam = () => console.log("Merhaba!");
```

**Arrow fonksiyonların önemli farkları:**
- Kendi `this` değerine sahip değildir - dış scope'un `this`'ini kullanır
- `arguments` objesi yoktur
- Constructor olarak kullanılamaz (`new` ile çağrılamaz)

```javascript
const obje = {
  isim: "Test",
  normalFunc: function() {
    console.log(this.isim); // "Test"
  },
  arrowFunc: () => {
    console.log(this.isim); // undefined (this window/global'dır)
  }
};
```

---

## Parametreler ve Argümanlar

- **Parametre**: Fonksiyon tanımında kullanılan placeholder değişkenler
- **Argüman**: Fonksiyonu çağırırken geçirilen gerçek değerler

```javascript
function tanis(name, age) {  // name, age = parametreler
  console.log(`Ben ${name}, ${age} yaşındayım.`);
}

tanis("Elif", 25);  // "Elif", 25 = argümanlar
tanis("Can");       // age undefined olur
tanis("Zeynep", 30, "extra");  // Fazla argüman göz ardı edilir
```

---

## Default Parametreler

Parametrelere varsayılan değer verebiliriz. Argüman geçilmezse bu değer kullanılır.

```javascript
function selamla(isim = "Misafir") {
  console.log("Merhaba " + isim + "!");
}

selamla("Ali");     // Merhaba Ali!
selamla();          // Merhaba Misafir!

function ucretHesapla(fiyat, kdv = 0.18) {
  return fiyat * (1 + kdv);
}
console.log(ucretHesapla(100));      // 118 (default %18 KDV)
console.log(ucretHesapla(100, 0.08)); // 108 (özel %8 KDV)
```

💡 **İpucu:** Default parametreler, `undefined` geçirildiğinde devreye girer; `null` geçirirseniz null kullanılır.

---

## Rest Parametreler (...args)

Sonsuz sayıda argüman almak için `...` operatörü kullanılır. Rest parametre gerçek bir dizidir.

```javascript
function toplam(...sayilar) {
  return sayilar.reduce((acc, val) => acc + val, 0);
}

console.log(toplam(1, 2, 3));           // 6
console.log(toplam(1, 2, 3, 4, 5));     // 15

// Rest parametre sonda olmalı
function ornek(birinci, ikinci, ...digerleri) {
  console.log(birinci);    // 1
  console.log(ikinci);     // 2
  console.log(digerleri);  // [3, 4, 5]
}
ornek(1, 2, 3, 4, 5);
```

---

## Return Ifadesi

`return` fonksiyonun sonucunu döndürür ve fonksiyonun çalışmasını durdurur.

```javascript
function kontrolEt(yas) {
  if (yas < 18) {
    return "Reşit değilsiniz";
  }
  return "Hoş geldiniz!";  // 18+ için
}

// return olmayan fonksiyon undefined döner
function bosFonksiyon() {
  console.log("Merhaba");
}
console.log(bosFonksiyon()); // "Merhaba" + undefined
```

---

## Scope (Kapsam)

Scope, değişkenlerin erişilebilir olduğu alanı belirler.

### Global Scope
Tüm kodda erişilebilir.

```javascript
const globalDegisken = "Her yerden erişilebilir";
function test() {
  console.log(globalDegisken);
}
```

### Local (Function) Scope
Sadece fonksiyon içinde erişilebilir.

```javascript
function test() {
  const localDegisken = "Sadece fonksiyon içinde";
  console.log(localDegisken); // OK
}
// console.log(localDegisken); // Hata!
```

### Block Scope
`let` ve `const` ile `{}` blokları içinde geçerlidir.

```javascript
if (true) {
  let blockDegisken = "Sadece blok içinde";
  const sabit = 42;
}
// console.log(blockDegisken); // Hata!
```

⚠️ **Dikkat:** `var` block scope'a uymaz, sadece function scope'a sahiptir!

---

## Closure Kavramı (Giriş Seviyesi)

Closure, bir fonksiyonun kendi scope'u dışındaki değişkenlere erişebilmesidir. İç fonksiyon, dış fonksiyonun değişkenlerini "hatırlar".

```javascript
function sayacOlustur() {
  let sayac = 0;
  return function() {
    sayac++;
    return sayac;
  };
}

const sayac = sayacOlustur();
console.log(sayac()); // 1
console.log(sayac()); // 2
console.log(sayac()); // 3
```

💡 **İpucu:** Closure'lar private veri saklamak için çok kullanışlıdır.

---

## Callback Fonksiyonlar (Giriş Seviyesi)

Callback, başka bir fonksiyona parametre olarak geçirilen fonksiyondur. İşlem tamamlandığında çağrılır.

```javascript
function islemYap(sayi, callback) {
  const sonuc = sayi * 2;
  callback(sonuc);
}

islemYap(5, function(sonuc) {
  console.log("Sonuç: " + sonuc);  // Sonuç: 10
});

// Array metodları callback kullanır
[1, 2, 3].forEach(function(deger) {
  console.log(deger * 2);
});
```

---

## IIFE (Immediately Invoked Function Expression)

Tanımlandığı anda çalışan fonksiyonlardır. Eski JavaScript'te scope izolasyonu için kullanılırdı.

```javascript
(function() {
  const gizli = "Bu değişken dışarıdan erişilemez";
  console.log(gizli);
})();

// Parametre alabilir
(function(isim) {
  console.log("Merhaba " + isim);
})("Dünya");

// Return değeri saklanabilir
const sonuc = (function(a, b) {
  return a + b;
})(3, 4);
console.log(sonuc); // 7
```

---

## Fonksiyon İsimlendirme Best Practices

- **Fiil kullanın**: `hesaplaToplam`, `kullaniciGetir`, `formuTemizle`
- **Ne yaptığını açıklayın**: `gecerliEmailMi` (boolean döner)
- **Kısa ve anlaşılır olun**: `ekle` yerine `sepeteEkle`

```javascript
// İyi örnekler
function toplamHesapla(sayilar) { }
function kullaniciBul(id) { }
function formGecerliMi(form) { }

// Kötü örnekler
function fonksiyon1() { }
function veri() { }  // Ne yapıyor belli değil
```

---

## 📝 Özet

| Konu | Açıklama |
|------|----------|
| Function Declaration | `function isim() {}` - hoisting var |
| Function Expression | `const fn = function() {}` |
| Arrow Function | `() => {}` - kısa sözdizimi, this farklı |
| Default Parametre | `param = "varsayılan"` |
| Rest Parametre | `...args` - sonsuz argüman |
| Closure | İç fonksiyon dış değişkenlere erişir |
| Callback | Fonksiyona parametre olarak geçirilen fonksiyon |
| IIFE | `(function() {})()` - anında çalışan |
