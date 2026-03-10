# Asenkron JavaScript

Bu ders, JavaScript'in asenkron doğasını, callback'lerden Promise'lere ve async/await'e kadar tüm yapıları öğretecek. API çağrıları ve zamanlayıcılarla gerçek dünya örnekleri göreceksiniz.

---

## Senkron vs Asenkron Kod

### Senkron Kod
Kod sırayla çalışır; bir satır bitmeden sonraki çalışmaz.

```javascript
console.log('1');
console.log('2');
console.log('3');
// Çıktı: 1, 2, 3
```

### Asenkron Kod
Uzun süren işlemler arka planda çalışır; diğer kod beklenmeden devam eder.

```javascript
console.log('1');
setTimeout(() => console.log('2'), 1000);
console.log('3');
// Çıktı: 1, 3, 2
```

---

## JavaScript Event Loop

JavaScript tek iş parçacıklıdır. Asenkronluk **Event Loop** ile sağlanır:

1. **Call Stack**: Çalışan fonksiyonlar
2. **Web APIs / Node APIs**: `setTimeout`, `fetch`, DOM events
3. **Callback Queue (Macrotask)**: Zamanlayıcı ve I/O callback'leri
4. **Microtask Queue**: Promise callback'leri, `queueMicrotask`

Çalışma sırası: Call stack boş → Microtask queue → Macrotask queue

```javascript
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// Çıktı: A, D, C, B
```

💡 **İpucu:** Microtask'lar (Promise) macrotask'lardan (setTimeout) önce çalışır.

---

## setTimeout ve setInterval

### setTimeout
Belirtilen süre sonra callback çalıştırır.

```javascript
setTimeout(() => {
  console.log('3 saniye geçti!');
}, 3000);

// İptal etmek için timer ID saklanır
const timerId = setTimeout(() => console.log('Bu çalışmaz'), 5000);
clearTimeout(timerId);
```

### setInterval
Belirtilen aralıklarla sürekli çalıştırır.

```javascript
let sayac = 0;
const intervalId = setInterval(() => {
  sayac++;
  console.log(sayac);
  if (sayac >= 5) clearInterval(intervalId);
}, 1000);
```

⚠️ **Dikkat:** `setTimeout` ve `setInterval` minimum gecikme garanti etmez. Yoğun iş yükünde gecikebilir.

---

## Callback Fonksiyonlar

Asenkron işlemler tamamlandığında çağrılan fonksiyonlara **callback** denir.

```javascript
function veriCek(callback) {
  setTimeout(() => {
    const veri = { id: 1, ad: 'Ahmet' };
    callback(null, veri);  // Hata yoksa null, veri
  }, 1000);
}

veriCek((hata, veri) => {
  if (hata) console.error(hata);
  else console.log(veri);
});
```

---

## Callback Hell Problemi

İç içe callback'ler okunması zor, hata yönetimi zor kod üretir:

```javascript
veriCek((err1, veri1) => {
  if (err1) return console.error(err1);
  baskaVeriCek(veri1.id, (err2, veri2) => {
    if (err2) return console.error(err2);
    ucuncuVeriCek(veri2.slug, (err3, veri3) => {
      if (err3) return console.error(err3);
      console.log(veri3);  // Pyramid of doom!
    });
  });
});
```

Promise ve async/await bu sorunu çözer.

---

## Promise Nedir?

**Promise**, gelecekte tamamlanacak (veya reddedilecek) asenkron işlemi temsil eder.

- **pending**: Beklemede
- **fulfilled**: Başarıyla tamamlandı
- **rejected**: Hata ile tamamlandı

---

## Promise Oluşturma (new Promise)

```javascript
const promise = new Promise((resolve, reject) => {
  // Asenkron işlem
  setTimeout(() => {
    const basarili = true;
    if (basarili) {
      resolve('İşlem başarılı!');
    } else {
      reject(new Error('İşlem başarısız!'));
    }
  }, 1000);
});
```

`resolve` ve `reject` her biri yalnızca bir kez çağrılabilir.

---

## .then(), .catch(), .finally()

```javascript
promise
  .then((sonuc) => {
    console.log(sonuc);  // 'İşlem başarılı!'
    return 'Devam';
  })
  .catch((hata) => {
    console.error(hata);
  })
  .finally(() => {
    console.log('Her durumda çalışır');
  });
```

---

## Promise Chaining

`.then` içinden dönen değer bir sonraki `.then`'e geçer:

```javascript
fetch('/api/user')
  .then(res => res.json())
  .then(user => fetch(`/api/posts/${user.id}`))
  .then(res => res.json())
  .then(posts => console.log(posts))
  .catch(err => console.error(err));
```

---

## Promise.all() — Tümü Başarılı Olmalı

Tüm Promise'ler resolve olursa sonuçlar dizi olarak döner. Biri reject olursa hepsi iptal.

```javascript
const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const p3 = Promise.resolve(3);

Promise.all([p1, p2, p3]).then(([a, b, c]) => {
  console.log(a, b, c);  // 1 2 3
});

// Biri hata verirse
Promise.all([p1, Promise.reject('Hata!'), p3])
  .then(console.log)
  .catch(console.error);  // 'Hata!' yakalanır
```

---

## Promise.allSettled() — Hepsinin Bitmesini Bekle

Başarı/hata fark etmez; hepsi tamamlanana kadar bekler.

```javascript
Promise.allSettled([
  Promise.resolve(1),
  Promise.reject('Hata'),
  Promise.resolve(3)
]).then((sonuclar) => {
  sonuclar.forEach((s, i) => {
    console.log(s.status, s.value ?? s.reason);
  });
});
// fulfilled 1
// rejected Hata
// fulfilled 3
```

---

## Promise.race() — İlk Biten

İlk tamamlanan (resolve veya reject) sonucu döner.

```javascript
const yavas = new Promise(r => setTimeout(() => r('Yavaş'), 2000));
const hizli = new Promise(r => setTimeout(() => r('Hızlı'), 500));

Promise.race([yavas, hizli]).then(console.log);  // 'Hızlı'
```

---

## Promise.any() — İlk Başarılı

İlk **resolve** olan değeri döner. Hepsi reject olursa `AggregateError` fırlatır.

```javascript
Promise.any([
  Promise.reject('Hata1'),
  Promise.resolve('Başarılı'),
  Promise.reject('Hata2')
]).then(console.log);  // 'Başarılı'
```

---

## async/await Syntax

Promise'leri senkron gibi yazmamızı sağlar.

```javascript
async function veriAl() {
  const yanit = await fetch('/api/veri');
  const veri = await yanit.json();
  return veri;
}
```

`async` fonksiyon her zaman Promise döndürür.

---

## async Fonksiyonlar

```javascript
async function selamla() {
  return 'Merhaba';  // Otomatik Promise.resolve('Merhaba') olur
}

selamla().then(console.log);  // 'Merhaba'
```

---

## await ile Promise Bekleme

`await` yalnızca `async` fonksiyon içinde kullanılır. Promise resolve olana kadar bekler.

```javascript
async function ornek() {
  const a = await Promise.resolve(1);
  const b = await Promise.resolve(2);
  return a + b;  // 3
}
```

---

## try/catch ile async Hata Yakalama

```javascript
async function guvenliCagri() {
  try {
    const res = await fetch('/api/veri');
    if (!res.ok) throw new Error('API hatası');
    const veri = await res.json();
    return veri;
  } catch (hata) {
    console.error('Hata:', hata.message);
    return null;
  }
}
```

---

## fetch API ile HTTP İstekleri

Tarayıcı ve Node.js (18+) ile HTTP istekleri atmak için kullanılır.

### GET İsteği

```javascript
fetch('https://api.example.com/users')
  .then(res => res.json())
  .then(veri => console.log(veri))
  .catch(err => console.error(err));

// async/await ile
async function kullanicilariAl() {
  const res = await fetch('https://api.example.com/users');
  const veri = await res.json();
  return veri;
}
```

### POST İsteği

```javascript
const yeniKullanici = { ad: 'Ali', email: 'ali@test.com' };

fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(yeniKullanici),
})
  .then(res => res.json())
  .then(veri => console.log(veri));
```

---

## Response İşleme (json(), text())

```javascript
const res = await fetch('/api/veri');

// JSON
const jsonVeri = await res.json();

// Düz metin
const metin = await res.text();

// Durum kontrolü
if (!res.ok) {
  throw new Error(`HTTP ${res.status}: ${res.statusText}`);
}
```

---

## Gerçek Dünya Örnekleri

### API'den Veri Çekme

```javascript
async function kullaniciBilgisi(id) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) throw new Error('Kullanıcı bulunamadı');
    const kullanici = await res.json();
    return kullanici;
  } catch (err) {
    console.error(err);
    return null;
  }
}
```

### Birden Fazla API'yi Paralel Çağırma

```javascript
async function tumVerileriAl() {
  const [users, posts, comments] = await Promise.all([
    fetch('https://api.example.com/users').then(r => r.json()),
    fetch('https://api.example.com/posts').then(r => r.json()),
    fetch('https://api.example.com/comments').then(r => r.json()),
  ]);
  return { users, posts, comments };
}
```

💡 **İpucu:** Birbirine bağlı olmayan istekleri `Promise.all` ile paralel atarak süreyi kısaltın.

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Senkron** kod sırayla, **asenkron** kod beklenmeden çalışır
- **Event Loop**: Call stack, microtask ve macrotask kuyrukları
- **setTimeout** / **setInterval** zamanlayıcılar
- **Callback**'ler ve **callback hell** sorunu
- **Promise** ile `resolve`/`reject`, `.then`/`.catch`/`.finally`
- **Promise.all** (tümü), **allSettled** (hepsi), **race** (ilk), **any** (ilk başarılı)
- **async/await** ile temiz asenkron kod
- **fetch API** ile GET ve POST istekleri
- `res.json()` ve `res.text()` ile response işleme

---

**Sonraki Ders:** Modüller ve Paket Yönetimi — import/export, npm, package.json.
