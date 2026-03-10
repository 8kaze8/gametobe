# Döngüler

Döngüler, belirli kod bloklarını tekrarlı çalıştırmamızı sağlar. Bu derste JavaScript'teki tüm döngü türlerini ve gerçek dünya örneklerini öğreneceksiniz.

---

## for Döngüsü (Klasik for)

Belirli sayıda tekrarlama için en yaygın kullanılan döngü:

```javascript
// Sözdizimi
// for (başlatma; koşul; güncelleme) { ... }

for (let i = 0; i < 5; i++) {
  console.log(i);  // 0, 1, 2, 3, 4
}
```

### Bileşenler

```javascript
for (let i = 0;  i < 10;  i += 2) {
  //  ↑ başlatma  ↑ koşul  ↑ güncelleme (her turda)
  console.log(i);  // 0, 2, 4, 6, 8
}
```

- **Başlatma**: Döngü başında bir kez çalışır
- **Koşul**: Her turda kontrol edilir; `false` olunca döngü biter
- **Güncelleme**: Her tur sonunda çalışır

### Ters Sayma

```javascript
for (let i = 5; i >= 1; i--) {
  console.log(i);  // 5, 4, 3, 2, 1
}
```

### Dizi Üzerinde Döngü

```javascript
const meyveler = ["elma", "armut", "muz"];
for (let i = 0; i < meyveler.length; i++) {
  console.log(`${i}: ${meyveler[i]}`);
}
// 0: elma
// 1: armut
// 2: muz
```

---

## while Döngüsü

Koşul **true** olduğu sürece çalışır. Kaç kez döneceği önceden belli olmayan durumlar için uygundur:

```javascript
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
```

### Önce Koşul, Sonra Çalışma

```javascript
let sayi = 10;
while (sayi > 0) {
  console.log(sayi);
  sayi -= 2;
}
// 10, 8, 6, 4, 2
```

### Kullanıcı Girişi Benzeri Senaryo

```javascript
// Simülasyon: Geçerli sayı gelene kadar döngü
let giris = -1;
while (giris < 0 || giris > 100) {
  giris = Math.floor(Math.random() * 10) + 95;  // 95-105 arası
  console.log("Deneme:", giris);
}
console.log("Geçerli değer:", giris);
```

---

## do...while Döngüsü

Koşul sonda kontrol edilir. En az **bir kez** çalışır:

```javascript
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);
```

### while vs do...while Farkı

```javascript
// while: Koşul false ise hiç çalışmaz
let a = 10;
while (a < 5) {
  console.log("while");  // Çalışmaz
}

// do...while: En az bir kez çalışır
let b = 10;
do {
  console.log("do-while");  // Bir kez çalışır!
} while (b < 5);
```

💡 **İpucu:** Menü gösterimi, en az bir kez çalışması gereken işlemler için `do...while` uygundur.

---

## for...of Döngüsü (Diziler ve Stringler için)

**ES6** ile geldi. Dizi veya string'in **değerlerini** direkt verir:

```javascript
const meyveler = ["elma", "armut", "muz"];
for (const meyve of meyveler) {
  console.log(meyve);  // elma, armut, muz
}

// String üzerinde
const isim = "Ali";
for (const harf of isim) {
  console.log(harf);  // A, l, i
}
```

### İndeks Gerekirse

```javascript
const renkler = ["kırmızı", "yeşil", "mavi"];
let index = 0;
for (const renk of renkler) {
  console.log(`${index}: ${renk}`);
  index++;
}

// Veya entries() kullanın
for (const [i, renk] of renkler.entries()) {
  console.log(`${i}: ${renk}`);
}
```

---

## for...in Döngüsü (Nesneler için)

Nesnenin **özellik (key) adlarını** döner. Diziler için genelde **for...of** tercih edilir:

```javascript
const kisi = { ad: "Ahmet", yas: 30, sehir: "İstanbul" };
for (const key in kisi) {
  console.log(key, ":", kisi[key]);
}
// ad : Ahmet
// yas : 30
// sehir : İstanbul
```

### Dizi ile for...in (Dikkatli Kullanın)

```javascript
const dizi = [10, 20, 30];
for (const index in dizi) {
  console.log(index, dizi[index]);  // "0" 10, "1" 20, "2" 30
}
// index string olarak gelir! Sayısal işlemde sorun çıkarabilir
```

⚠️ **Dikkat:** Diziler için `for...of` kullanın. `for...in` kalıtılmış özellikleri de dönebilir ve `index` string olur.

---

## break İfadesi

Döngüyü **anında** sonlandırır:

```javascript
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break;  // 5'te döngü biter
  }
  console.log(i);  // 0, 1, 2, 3, 4
}
```

### Örnek: Arama

```javascript
const sayilar = [3, 7, 2, 9, 5];
let bulundu = false;
for (const sayi of sayilar) {
  if (sayi === 9) {
    bulundu = true;
    break;
  }
}
console.log("9 bulundu mu?", bulundu);
```

---

## continue İfadesi

O anki turu atlayıp **sonraki tura** geçer:

```javascript
for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) {
    continue;  // Çift sayıları atla
  }
  console.log(i);  // 1, 3, 5
}
```

### Örnek: Geçersiz Değerleri Atlama

```javascript
const degerler = [1, null, 3, undefined, 5, "", 7];
let toplam = 0;
for (const v of degerler) {
  if (v == null || v === "") continue;
  toplam += v;
}
console.log(toplam);  // 16
```

---

## Label Kullanımı

İç içe döngülerde `break` veya `continue`'un hangi döngüyü etkileyeceğini belirlemek için:

```javascript
disDongu: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) {
      break disDongu;  // Dış döngüyü kır
    }
    console.log(i, j);
  }
}
// 0 0, 0 1, 0 2, 1 0 - sonra dış döngü biter
```

💡 **İpucu:** Label nadiren gerekir. Genelde iç döngüyü fonksiyona çıkarıp `return` kullanmak daha okunaktır.

---

## İç İçe Döngüler (Nested Loops)

Döngü içinde döngü:

```javascript
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    console.log(`(${i}, ${j})`);
  }
}
// (0,0), (0,1), (0,2), (1,0), ...
```

### Matris/2D Dizi Örneği

```javascript
const matris = [
  [1, 2],
  [3, 4],
  [5, 6]
];
for (let i = 0; i < matris.length; i++) {
  for (let j = 0; j < matris[i].length; j++) {
    console.log(matris[i][j]);
  }
}
```

---

## Sonsuz Döngü ve Bundan Kaçınma

Koşul hiç **false** olmazsa döngü sonsuza kadar çalışır:

```javascript
// UYARI: Bu kodu çalıştırmayın!
// while (true) {
//   console.log("Sonsuz...");
// }
```

### Nasıl Kaçınılır?

1. Koşulun bir noktada false olacağından emin olun
2. `break` ile çıkış noktası koyun
3. Sayaç/güncelleme unutmayın

```javascript
// Güvenli örnek
let sayac = 0;
while (true) {
  sayac++;
  if (sayac > 5) break;
  console.log(sayac);
}
```

---

## Performans İpuçları

### 1. Dizi Uzunluğunu Önbelleğe Alın

```javascript
// Daha yavaş: her turda length hesaplanır
for (let i = 0; i < dizi.length; i++) { }

// Daha hızlı: uzunluk bir kez alınır
const len = dizi.length;
for (let i = 0; i < len; i++) { }
```

### 2. Ters Döngü (Bazen Daha Hızlı)

```javascript
for (let i = dizi.length - 1; i >= 0; i--) {
  // Karşılaştırma 0 ile yapıldığı için optimize edilebilir
}
```

### 3. Gereksiz İşlemleri Döngü Dışına Alın

```javascript
// Kötü
for (let i = 0; i < 100; i++) {
  const sabit = agirHesaplama();  // Her turda hesaplanıyor!
  console.log(sabit + i);
}

// İyi
const sabit = agirHesaplama();  // Bir kez
for (let i = 0; i < 100; i++) {
  console.log(sabit + i);
}
```

---

## Gerçek Dünya Örnekleri

### Çarpım Tablosu

```javascript
console.log("5'ler Tablosu:");
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
```

### Fibonacci Dizisi

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}
console.log(fibonacci(10));  // 55
```

### Asal Sayı Bulma

```javascript
function asalMi(sayi) {
  if (sayi < 2) return false;
  for (let i = 2; i <= Math.sqrt(sayi); i++) {
    if (sayi % i === 0) return false;
  }
  return true;
}

// 1-50 arası asal sayılar
for (let n = 2; n <= 50; n++) {
  if (asalMi(n)) console.log(n);
}
```

### Dizi Toplama ve Ortalama

```javascript
const notlar = [85, 90, 78, 92, 88];
let toplam = 0;
for (const not of notlar) {
  toplam += not;
}
const ortalama = toplam / notlar.length;
console.log(`Ortalama: ${ortalama}`);  // 86.6
```

### Sayı Tahmin Oyunu (Basit)

```javascript
const hedef = 7;
let tahmin = 0;
let deneme = 0;
while (tahmin !== hedef) {
  tahmin = Math.floor(Math.random() * 10);
  deneme++;
  console.log(`Deneme ${deneme}: ${tahmin}`);
}
console.log(`${deneme} denemede bulundu!`);
```

---

## 📝 Özet

- **for**: Belirli sayıda tekrar; en çok kullanılan döngü
- **while**: Koşul true iken döner; tekrar sayısı önceden belli değilse
- **do...while**: En az bir kez çalışır; koşul sonda kontrol edilir
- **for...of**: Dizi/string değerleri üzerinde dönmek için
- **for...in**: Nesne key'leri için; dizide tercih edilmez
- **break**: Döngüyü hemen sonlandırır
- **continue**: O turu atlayıp sonrakine geçer
- **Label**: İç içe döngülerde hedef döngüyü belirtmek için
- **Sonsuz döngü**: Koşulun false olacağından ve `break` noktasından emin olun
- **Performans**: `length` önbellekleme, gereksiz işlemleri döngü dışına alma
