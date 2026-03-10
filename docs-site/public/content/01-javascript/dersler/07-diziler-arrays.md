# 07 - Diziler (Arrays)

Diziler, JavaScript'te birden fazla değeri tek bir değişkende saklamamızı sağlayan veri yapılarıdır. Bu derste dizilerin tüm özelliklerini ve metotlarını öğreneceğiz.

---

## Dizi Nedir ve Nasıl Oluşturulur?

**Dizi**, sıralı veri koleksiyonudur. Elemanlar **sıfır tabanlı index** ile erişilir.

```javascript
// Literal (köşeli parantez) yöntemi - en yaygın
const meyveler = ["elma", "armut", "muz", "çilek"];

// Constructor yöntemi
const sayilar = new Array(1, 2, 3, 4, 5);

// Boş dizi
const bosDizi = [];

// Karışık tip elemanlar (JavaScript'te geçerli)
const karisik = ["merhaba", 42, true, null, { isim: "Ali" }];
```

---

## Dizi Elemanlarına Erişim (Index)

Index 0'dan başlar. Negatif index JavaScript'te doğrudan desteklenmez (Python'daki gibi).

```javascript
const renkler = ["kırmızı", "yeşil", "mavi"];

console.log(renkler[0]);  // "kırmızı"
console.log(renkler[1]);  // "yeşil"
console.log(renkler[2]);  // "mavi"
console.log(renkler[3]);  // undefined

// at() metodu ile negatif index (ES2022)
console.log(renkler.at(-1));  // "mavi" (sondan birinci)
console.log(renkler.at(-2));  // "yeşil" (sondan ikinci)
```

---

## length Özelliği

Dizideki eleman sayısını verir.

```javascript
const sayilar = [10, 20, 30, 40];
console.log(sayilar.length);  // 4

// length ile son elemana erişim
console.log(sayilar[sayilar.length - 1]);  // 40

// length değiştirilebilir - dikkatli kullanın!
sayilar.length = 2;
console.log(sayilar);  // [10, 20] - elemanlar silindi!
```

⚠️ **Dikkat:** `length` özelliğini küçültmek elemanları kalıcı olarak siler!

---

## push, pop, shift, unshift

**Sona/sona** veya **başa/baştan** eleman ekleme/çıkarma:

```javascript
const arr = [2, 3, 4];

// push - sona ekler, yeni length döner
arr.push(5);
console.log(arr);  // [2, 3, 4, 5]

// pop - sondan çıkarır, çıkan elemanı döner
const son = arr.pop();
console.log(son, arr);  // 5, [2, 3, 4]

// unshift - başa ekler
arr.unshift(1);
console.log(arr);  // [1, 2, 3, 4]

// shift - baştan çıkarır
const ilk = arr.shift();
console.log(ilk, arr);  // 1, [2, 3, 4]
```

---

## splice, slice

**splice** - diziyi yerinde değiştirir (ekleme, silme, değiştirme)
**slice** - dizinin bir kısmının kopyasını döner (orijinali değiştirmez)

```javascript
// splice(index, silinecekSayi, ...eklenecekler)
const arr1 = ["a", "b", "c", "d"];
arr1.splice(2, 1);           // 2. index'ten 1 eleman sil
console.log(arr1);           // ["a", "b", "d"]

const arr2 = [1, 2, 5, 6];
arr2.splice(2, 0, 3, 4);     // 2. index'e 3 ve 4 ekle
console.log(arr2);           // [1, 2, 3, 4, 5, 6]

// slice(baslangic, bitis) - bitis dahil değil
const arr3 = [10, 20, 30, 40, 50];
console.log(arr3.slice(1, 4));   // [20, 30, 40]
console.log(arr3.slice(2));      // [30, 40, 50] - sonuna kadar
console.log(arr3.slice(-2));     // [40, 50] - sondan 2 eleman
```

💡 **İpucu:** `slice()` parametresiz çağrılırsa dizinin kopyasını oluşturur.

---

## indexOf, includes, find, findIndex

**indexOf** - değerin ilk bulunduğu index (yoksa -1)
**includes** - değer var mı? (true/false)
**find** - koşula uyan ilk eleman
**findIndex** - koşula uyan ilk elemanın indexi

```javascript
const meyveler = ["elma", "armut", "muz", "elma", "üzüm"];

console.log(meyveler.indexOf("muz"));     // 2
console.log(meyveler.indexOf("elma"));    // 0 (ilk)
console.log(meyveler.indexOf("kivi"));    // -1
console.log(meyveler.includes("muz"));    // true
console.log(meyveler.includes("çilek"));  // false

// find ve findIndex - callback ile
const sayilar = [5, 12, 8, 130, 44];
console.log(sayilar.find(n => n > 10));     // 12
console.log(sayilar.findIndex(n => n > 10)); // 1
```

---

## map - Her Eleman Üzerinde İşlem

Her elemanı dönüştürür, yeni dizi döner.

```javascript
const sayilar = [1, 2, 3, 4, 5];

const kareler = sayilar.map(n => n * n);
console.log(kareler);  // [1, 4, 9, 16, 25]

const kisiler = [
  { ad: "Ali", yas: 25 },
  { ad: "Veli", yas: 30 }
];
const isimler = kisiler.map(k => k.ad);
console.log(isimler);  // ["Ali", "Veli"]
```

---

## filter - Filtreleme

Koşula uyan elemanları yeni dizide toplar.

```javascript
const sayilar = [1, 2, 3, 4, 5, 6];

const ciftler = sayilar.filter(n => n % 2 === 0);
console.log(ciftler);  // [2, 4, 6]

const uzunIsimler = ["Ali", "Ayşe", "Abdurrahman", "Elif"]
  .filter(isim => isim.length > 4);
console.log(uzunIsimler);  // ["Abdurrahman"]
```

---

## reduce - İndirgeme

Diziyi tek bir değere indirger.

```javascript
const sayilar = [1, 2, 3, 4, 5];

const toplam = sayilar.reduce((acc, val) => acc + val, 0);
console.log(toplam);  // 15

// Başlangıç değeri önemli!
const carpim = sayilar.reduce((acc, val) => acc * val, 1);
console.log(carpim);  // 120

// Objeye indirgeme
const kelimeler = ["elma", "armut", "elma", "muz"];
const sayim = kelimeler.reduce((acc, kelime) => {
  acc[kelime] = (acc[kelime] || 0) + 1;
  return acc;
}, {});
console.log(sayim);  // { elma: 2, armut: 1, muz: 1 }
```

---

## forEach - Her Eleman İçin

Döngü gibi kullanılır, bir şey döndürmez.

```javascript
const renkler = ["kırmızı", "yeşil", "mavi"];

renkler.forEach((renk, index) => {
  console.log(`${index}: ${renk}`);
});
// 0: kırmızı
// 1: yeşil
// 2: mavi
```

⚠️ **Dikkat:** `forEach` içinden `return` kullanılsa bile dizi değişmez; sadece o iterasyon durur. Yeni dizi oluşturmak için `map` kullanın.

---

## some ve every

**some** - En az bir eleman koşulu sağlıyor mu?
**every** - Tüm elemanlar koşulu sağlıyor mu?

```javascript
const sayilar = [2, 4, 6, 8];

console.log(sayilar.every(n => n % 2 === 0));  // true (hepsi çift)
console.log(sayilar.some(n => n > 5));         // true (6 ve 8 var)

const sayilar2 = [1, 3, 5];
console.log(sayilar2.every(n => n % 2 === 0)); // false
console.log(sayilar2.some(n => n % 2 === 0));  // false
```

---

## sort ve reverse (ve sort gotchas)

**sort** - Diziyi yerinde sıralar (orijinali değiştirir!)
**reverse** - Diziyi ters çevirir

```javascript
const harfler = ["d", "b", "a", "c"];
harfler.sort();
console.log(harfler);  // ["a", "b", "c", "d"]

const sayilar = [40, 100, 1, 5];
sayilar.sort();  // ⚠️ String olarak sıralar!
console.log(sayilar);  // [1, 100, 40, 5] - yanlış!

// Sayısal sıralama için karşılaştırıcı kullanın
sayilar.sort((a, b) => a - b);  // Artan
console.log(sayilar);  // [1, 5, 40, 100]

sayilar.sort((a, b) => b - a);  // Azalan
console.log(sayilar);  // [100, 40, 5, 1]

// reverse
const arr = [1, 2, 3];
arr.reverse();
console.log(arr);  // [3, 2, 1]
```

⚠️ **Dikkat:** `sort()` varsayılan olarak elemanları stringe çevirip sıralar. Sayılar için mutlaka `(a, b) => a - b` kullanın!

---

## flat ve flatMap

**flat** - İç içe dizileri düzleştirir
**flatMap** - map + flat birleşimi

```javascript
const icIce = [1, 2, [3, 4, [5, 6]]];
console.log(icIce.flat());      // [1, 2, 3, 4, [5, 6]] (1 seviye)
console.log(icIce.flat(2));     // [1, 2, 3, 4, 5, 6] (2 seviye)
console.log(icIce.flat(Infinity));  // Tüm seviyeler

// flatMap
const cumleler = ["Merhaba Dünya", "JavaScript Öğreniyorum"];
const kelimeler = cumleler.flatMap(c => c.split(" "));
console.log(kelimeler);  // ["Merhaba", "Dünya", "JavaScript", "Öğreniyorum"]
```

---

## Spread Operatörü ile Diziler

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Birleştirme
const birlestirilmis = [...arr1, ...arr2];
console.log(birlestirilmis);  // [1, 2, 3, 4, 5, 6]

// Kopyalama (shallow)
const kopya = [...arr1];

// Dizi argüman olarak spread
const sayilar = [5, 2, 8, 1];
console.log(Math.max(...sayilar));  // 8
```

---

## Destructuring Assignment

```javascript
const renkler = ["kırmızı", "yeşil", "mavi"];

const [ilk, ikinci, ucuncu] = renkler;
console.log(ilk);    // "kırmızı"
console.log(ikinci); // "yeşil"

// Atlayarak
const [birinci, , ucuncu] = renkler;

// Rest ile kalan
const [a, ...geriKalan] = renkler;
console.log(geriKalan);  // ["yeşil", "mavi"]

// Default değer
const [x, y, z = "varsayılan"] = ["a", "b"];
console.log(z);  // "varsayılan"
```

---

## Array.from ve Array.isArray

```javascript
// Array.isArray - dizi mi kontrolü
console.log(Array.isArray([1, 2, 3]));    // true
console.log(Array.isArray("merhaba"));    // false
console.log(Array.isArray({ a: 1 }));     // false

// Array.from - iterable veya array-like'dan dizi oluştur
const set = new Set([1, 2, 3]);
console.log(Array.from(set));  // [1, 2, 3]

const nodeList = document.querySelectorAll("div");
const divler = Array.from(nodeList);  // Artık array metotları kullanılabilir

// Map fonksiyonu ile birlikte
console.log(Array.from("hello", c => c.toUpperCase()));  // ["H", "E", "L", "L", "O"]
```

---

## Pratik Örnekler

```javascript
// Tekrarlanan elemanları kaldırma
const tekrarli = [1, 2, 2, 3, 3, 3, 4];
const benzersiz = [...new Set(tekrarli)];
console.log(benzersiz);  // [1, 2, 3, 4]

// Dizi boş mu?
const bos = [];
console.log(bos.length === 0);  // true

// İki dizi eşit mi?
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];
console.log(JSON.stringify(arr1) === JSON.stringify(arr2));  // Basit karşılaştırma

// Rastgele karıştırma (Fisher-Yates)
const karistir = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
console.log(karistir([1, 2, 3, 4]));
```

---

## 📝 Özet

| Metot | Açıklama |
|-------|----------|
| push/pop | Sona ekle/çıkar |
| unshift/shift | Başa ekle/çıkar |
| splice | Yerinde ekle/sil/değiştir |
| slice | Kopya veya parça al |
| map | Dönüştür, yeni dizi |
| filter | Koşula göre filtrele |
| reduce | Tek değere indir |
| find/findIndex | Koşula uyan ilk eleman |
| some/every | Koşul kontrolü |
| sort | Sırala (karşılaştırıcı kullan!) |
| flat/flatMap | Düzleştir |
| Array.from | Dizi oluştur |
