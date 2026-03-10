# Ders 15 - İleri Konular Ödevleri

Bu ödev dosyası, closure, memoization, debounce, throttle, iterator, generator ve fonksiyonel programlama konularını pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Closure ile Counter
**Zorluk:** 🟢 Kolay

Closure kullanarak `increment`, `decrement`, `reset` metotlarına sahip bir counter nesnesi döndüren fonksiyon yazın. Sayacın değeri fonksiyon dışında erişilemez (private) olsun.

**Örnek:** `const c = createCounter(); c.increment(); c.increment(); c.getCount()` (veya value döndüren metot) → `2`
**Beklenen:** Sadece metotlarla sayaca erişilebilmeli

---

### 2. Memoize Fonksiyonu Yazma
**Zorluk:** 🟡 Orta

Bir fonksiyonu sarmalayıp sonuçları önbelleğe alan `memoize(fn)` fonksiyonu yazın. Aynı argümanlarla tekrar çağrıldığında önbellekten dönsün. Basit argümanlar için `JSON.stringify` veya map kullanabilirsiniz.

**Örnek:** `const memoFibo = memoize(fibonacci); memoFibo(40)` — ikinci çağrıda anında sonuç
**Beklenen:** Önceki hesaplanan değerler cache'den gelmeli

**💡 İpucu:** `Map` veya obje ile argüman → sonuç eşlemesi tutun. Argümanları key yapmak için stringify kullanın.

---

### 3. Debounce Fonksiyonu Implementasyonu
**Zorluk:** 🟡 Orta

`debounce(fn, delay)` fonksiyonu yazın. Verilen `fn` fonksiyonu, son çağrıdan `delay` ms geçene kadar çalışmasın. Örn: resize oluşumunda sürekli tetiklenmeyi engellemek için kullanılır.

**Örnek:** Debounce 300ms ile buton tıklamaları — hızlı 5 tıklamada sadece 1 kez çalışsın
**Beklenen:** delay süresi dolana kadar bekleyip son çağrıyı yürütsün

**💡 İpucu:** `setTimeout` ve `clearTimeout` kullanın. Her çağrıda önceki timeout'u iptal edin.

---

### 4. Throttle Fonksiyonu Implementasyonu
**Zorluk:** 🟡 Orta

`throttle(fn, limit)` fonksiyonu yazın. Verilen `fn` en fazla `limit` ms'de bir kez çalışsın. Scroll event'inde sürekli tetiklenmeyi sınırlamak için kullanılır.

**Örnek:** Throttle 1000ms ile — 3 saniye içinde 50 çağrı olsa bile en fazla 3-4 kez çalışsın
**Beklenen:** Belirli aralıklarla en fazla bir kez tetiklenme

**💡 İpucu:** Son çalışma zamanını tutun. limit geçtiyse çalıştırıp zamanı güncelleyin.

---

### 5. Custom Iterator (Range Fonksiyonu)
**Zorluk:** 🟡 Orta

`range(baslangic, bitis, adim)` fonksiyonu yazın. [Symbol.iterator] ile iterable döndürsün. `for...of` ile kullanılabilsin. `range(1, 5)` → 1, 2, 3, 4 veya `range(0, 10, 2)` → 0, 2, 4, 6, 8.

**Örnek:** `for (const n of range(1, 4)) console.log(n)` → 1, 2, 3
**Beklenen:** for...of ile çalışan custom iterable

**💡 İpucu:** Obje döndürün: `{ [Symbol.iterator]() { return { next() { ... } } } }`

---

### 6. Generator ile Sonsuz Fibonacci Dizisi
**Zorluk:** 🟡 Orta

`function* fibonacci()` generator fonksiyonu yazın. Her `next()` çağrısında sıradaki Fibonacci sayısını üretsin. Sonsuz dizi olabilir; kullanıcı `next()` ile ilerlesin.

**Örnek:** `const fib = fibonacci(); fib.next().value` → 1, `fib.next().value` → 1, `fib.next().value` → 2 ...
**Beklenen:** Generator her seferinde bir sonraki Fibonacci sayısını üretmeli

---

### 7. Curry Fonksiyonu Yazma
**Zorluk:** 🔴 Zor

`curry(fn)` fonksiyonu: Verilen fonksiyonu curried formuna çevirsin. Argümanlar eksikse yeni fonksiyon dönsün, tamamsa sonucu dönsün. `add(a,b,c)` → `curry(add)(1)(2)(3)` → 6.

**Örnek:** `curry((a,b) => a + b)(1)(2)` → `3`
**Beklenen:** Kısmi uygulama (partial application) desteklenmeli

**💡 İpucu:** `fn.length` ile beklenen argüman sayısını alın. Yeterli argüman biriktiğinde `fn(...args)` çağırın.

---

### 8. Map ve Set ile Unique Kelime Sayacı
**Zorluk:** 🟢 Kolay

Bir metindeki benzersiz kelimelerin her birinin kaç kez geçtiğini sayan fonksiyon yazın. `Map` kullanarak kelime → sayı eşlemesi yapın. Kelimeleri küçük harfe çevirip noktalama işaretlerini temizleyin.

**Örnek giriş:** `"Merhaba merhaba dünya"`
**Beklenen çıktı:** `Map { "merhaba" => 2, "dünya" => 1 }`

---

### BONUS: Pipe / Compose Fonksiyonu
**Zorluk:** 🔴 Zor

`pipe(...fns)` veya `compose(...fns)` fonksiyonu yazın. `pipe(f, g, h)(x)` = `h(g(f(x)))`, `compose(f, g, h)(x)` = `f(g(h(x)))`. Birden fazla fonksiyonu zincirleyip tek çağrıda çalıştırsın.

**Örnek:** `pipe(x => x + 1, x => x * 2)(5)` → 12 (5+1=6, 6*2=12)
**Beklenen:** Fonksiyon zinciri doğru sırayla uygulanmalı

**💡 İpucu:** `reduce` kullanın. `pipe` için soldan sağa, `compose` için sağdan sola uygulayın.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] Closure ve lexical scope anlaşıldı mı?
- [ ] Memoize, debounce, throttle uygulanabildi mi?
- [ ] Iterator ve Generator kullanılabiliyor mu?
- [ ] Curry ve yüksek mertebeden fonksiyonlar anlaşıldı mı?
- [ ] Map, Set kullanımı öğrenildi mi?
- [ ] Bonus: Pipe/Compose yazıldı mı?
