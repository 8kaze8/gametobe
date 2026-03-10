# Ders 12 - Asenkron JavaScript Ödevleri

Bu ödevler, callback, Promise ve async/await kullanımını pekiştirecektir.

---

## Alıştırma 1: setTimeout ile Geri Sayım 🟢 Kolay

`geriSayim(n)` fonksiyonu yazın. `n`'den 0'a kadar her saniye bir sayı yazdırsın, sonunda "Süre doldu!" yazdırsın.

```
Giriş: geriSayim(5)
Çıktı:
5 (0. saniye)
4 (1. saniye)
3 (2. saniye)
2 (3. saniye)
1 (4. saniye)
Süre doldu! (5. saniye)
```

💡 İpucu: `setInterval` veya recursive `setTimeout` kullanabilirsiniz.

---

## Alıştırma 2: Promise Oluşturma 🟢 Kolay

`bekle(ms)` fonksiyonu yazın. Bir Promise döndürsün ve belirtilen milisaniye sonra resolve olsun.

```javascript
bekle(2000).then(() => console.log("2 saniye geçti!"));
```

Ardından bu fonksiyonu kullanarak 1, 2, 3 saniye arayla mesajlar yazdırın.

---

## Alıştırma 3: Sırayla API Çağrısı 🟡 Orta

`fetch` kullanarak JSONPlaceholder API'sinden sırayla 3 farklı veri çekin:
1. İlk kullanıcıyı: `https://jsonplaceholder.typicode.com/users/1`
2. O kullanıcının ilk postunu: `https://jsonplaceholder.typicode.com/posts?userId=1`
3. O postun yorumlarını: `https://jsonplaceholder.typicode.com/comments?postId=1`

Her adımın sonucunu yazdırın. **async/await** kullanın.

```
Beklenen Çıktı:
Kullanıcı: Leanne Graham
İlk Post: sunt aut facere repellat provident...
Yorum Sayısı: 5
```

---

## Alıştırma 4: Promise.all ile Paralel Veri Çekme 🟡 Orta

`Promise.all` kullanarak aynı anda 5 kullanıcının bilgisini çekin:
- `https://jsonplaceholder.typicode.com/users/1`
- `https://jsonplaceholder.typicode.com/users/2`
- ... (5'e kadar)

Tüm kullanıcıların adlarını bir dizide döndürün.

```
Beklenen Çıktı:
["Leanne Graham", "Ervin Howell", "Clementine Bauch", ...]
```

---

## Alıştırma 5: Async/Await ile Hata Yakalama 🟡 Orta

Aşağıdaki senaryolar için async fonksiyonlar yazın ve try/catch ile hataları yakalayın:

1. Geçersiz bir URL'den veri çekmeye çalışın
2. Geçerli bir URL'den veri çekin ama JSON parse hatasını yakalayın
3. Network hatası simülasyonu (fetch'i reject eden bir mock)

Her durumda anlamlı hata mesajları yazdırın.

---

## Alıştırma 6: Retry Fonksiyonu 🔴 Zor

`retry(fn, maxDeneme, gecikme)` fonksiyonu yazın:
- `fn`: async bir fonksiyon (Promise dönen)
- `maxDeneme`: kaç kere deneneceği
- `gecikme`: denemeler arasındaki bekleme süresi (ms)

Fonksiyon başarılı olana kadar (veya max denemeye ulaşana kadar) tekrar dener.

```javascript
let deneme = 0;
const rastgeleBasan = async () => {
  deneme++;
  if (Math.random() > 0.3) throw new Error(`Deneme ${deneme} başarısız`);
  return "Başarılı!";
};

const sonuc = await retry(rastgeleBasan, 5, 1000);
console.log(sonuc); // "Başarılı!" (birkaç denemeden sonra)
```

💡 İpucu: Her denemede `console.log` ile hangi denemede olduğunuzu yazdırın.

---

## Alıştırma 7: Rate Limiter 🔴 Zor

`rateLimiter(fonksiyonlar, limitMs)` fonksiyonu yazın. Bir async fonksiyon dizisi alıp, her fonksiyonu belirli aralıklarla (limitMs) çağırsın.

```javascript
const istekler = [
  () => fetch("https://jsonplaceholder.typicode.com/posts/1").then(r => r.json()),
  () => fetch("https://jsonplaceholder.typicode.com/posts/2").then(r => r.json()),
  () => fetch("https://jsonplaceholder.typicode.com/posts/3").then(r => r.json()),
];

const sonuclar = await rateLimiter(istekler, 1000); // Her 1 saniyede bir istek
console.log(sonuclar); // 3 postun verisi
```

---

## Alıştırma 8: Promise.allSettled Kullanımı 🟡 Orta

5 farklı API çağrısı yapın, bazıları bilerek hatalı URL'ler olsun. `Promise.allSettled` kullanarak hepsinin sonucunu bekleyin ve başarılı/başarısız olanları ayırın.

```javascript
const urls = [
  "https://jsonplaceholder.typicode.com/users/1",    // başarılı
  "https://jsonplaceholder.typicode.com/users/999",   // 404
  "https://invalid-url.com/data",                     // network hatası
  "https://jsonplaceholder.typicode.com/users/2",    // başarılı
  "https://jsonplaceholder.typicode.com/users/3",    // başarılı
];

// Beklenen çıktı:
// Başarılı: 3
// Başarısız: 2
// Başarılı kullanıcılar: [...]
```

---

## Bonus: Promise Tabanlı sleep ve Sıralı İşlem 🔴 Zor

1. `sleep(ms)` fonksiyonu yazın (Promise tabanlı)
2. Bu fonksiyonu kullanarak "animasyonlu" bir yükleme simülasyonu yapın:

```
Yükleniyor.    (1 saniye sonra)
Yükleniyor..   (2 saniye sonra)
Yükleniyor...  (3 saniye sonra)
Tamamlandı! ✓  (4 saniye sonra)
```

3. Bir dizi iş parçasını sırayla ama arada bekleme ile çalıştıran `pipeline(isler, araGecikme)` fonksiyonu yazın.

---

## Teslim Kontrol Listesi

- [ ] Alıştırma 1: Geri sayım çalışıyor
- [ ] Alıştırma 2: Promise tabanlı bekle fonksiyonu yazıldı
- [ ] Alıştırma 3: Sırayla API çağrısı yapıldı
- [ ] Alıştırma 4: Promise.all ile paralel çağrı yapıldı
- [ ] Alıştırma 5: Hata yakalama senaryoları uygulandı
- [ ] Alıştırma 6: Retry fonksiyonu çalışıyor
- [ ] Alıştırma 7: Rate limiter doğru çalışıyor
- [ ] Alıştırma 8: Promise.allSettled ile sonuçlar ayrıştırıldı
- [ ] Bonus: Sleep ve pipeline uygulandı
