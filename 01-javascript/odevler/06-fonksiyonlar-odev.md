# Ders 6 - Fonksiyonlar Ödevleri

Bu ödevler, JavaScript fonksiyonlarını farklı biçimlerde yazma ve kullanma becerilerinizi geliştirecektir.

---

## Alıştırma 1: Selamlama Fonksiyonu 🟢 Kolay

Üç farklı biçimde bir `selamla` fonksiyonu yazın:
1. **Function declaration** ile
2. **Function expression** ile
3. **Arrow function** ile

Her biri `ad` parametresi alıp `"Merhaba, {ad}!"` döndürsün.

```
Giriş: selamla("Ahmet")
Çıktı: "Merhaba, Ahmet!"
```

---

## Alıştırma 2: Daire Hesaplayıcı 🟢 Kolay

İki fonksiyon yazın:
- `daireAlani(yaricap)` - Dairenin alanını hesaplar (π × r²)
- `daireCevresi(yaricap)` - Dairenin çevresini hesaplar (2 × π × r)

```
Giriş: daireAlani(5)
Çıktı: 78.54

Giriş: daireCevresi(5)
Çıktı: 31.42
```

💡 İpucu: `Math.PI` kullanın ve sonucu `toFixed(2)` ile 2 ondalık basamağa yuvarlayın.

---

## Alıştırma 3: Sıcaklık Dönüştürücü 🟢 Kolay

İki fonksiyon yazın:
- `celsiusToFahrenheit(c)` - Celsius'tan Fahrenheit'a çevirir (F = C × 9/5 + 32)
- `fahrenheitToCelsius(f)` - Fahrenheit'tan Celsius'a çevirir (C = (F - 32) × 5/9)

```
Giriş: celsiusToFahrenheit(0)
Çıktı: 32

Giriş: celsiusToFahrenheit(100)
Çıktı: 212

Giriş: fahrenheitToCelsius(212)
Çıktı: 100
```

---

## Alıştırma 4: Dizi Ortalaması 🟡 Orta

`ortalama` fonksiyonu yazın. Bir sayı dizisi alıp ortalamasını döndürsün. Dizi boşsa `0` dönsün.

```
Giriş: ortalama([10, 20, 30, 40, 50])
Çıktı: 30

Giriş: ortalama([])
Çıktı: 0
```

---

## Alıştırma 5: Arrow Function ile Dizi İşlemleri 🟡 Orta

Aşağıdaki işlemleri **arrow function** kullanarak tek satırda yapın:

```javascript
const sayilar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
```

1. `map` ile her sayının karesini alın
2. `filter` ile çift sayıları filtreleyin
3. `filter` + `map` ile çift sayıların karelerini bulun
4. `reduce` ile tüm sayıların toplamını bulun

```
Beklenen Çıktı:
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
[2, 4, 6, 8, 10]
[4, 16, 36, 64, 100]
55
```

---

## Alıştırma 6: Rest Parametreli Toplama 🟡 Orta

`topla` adında bir fonksiyon yazın. Rest parametreler (`...sayilar`) kullanarak sınırsız sayıda argüman alabilsin ve hepsini toplasın.

```
Giriş: topla(1, 2, 3)
Çıktı: 6

Giriş: topla(10, 20, 30, 40, 50)
Çıktı: 150

Giriş: topla()
Çıktı: 0
```

---

## Alıştırma 7: Closure ile Sayaç 🔴 Zor

`sayacOlustur()` fonksiyonu yazın. Bu fonksiyon çağrıldığında bir nesne dönsün:
- `artir()` - sayacı 1 artırır ve yeni değeri döndürür
- `azalt()` - sayacı 1 azaltır ve yeni değeri döndürür
- `deger()` - şu anki değeri döndürür
- `sifirla()` - sayacı 0'a döndürür

Sayaç dışarıdan doğrudan erişilemez olmalıdır (closure ile gizli).

```
const sayac = sayacOlustur();
sayac.artir();   // 1
sayac.artir();   // 2
sayac.artir();   // 3
sayac.azalt();   // 2
sayac.deger();   // 2
sayac.sifirla(); // 0
```

💡 İpucu: Fonksiyon içinde `let deger = 0;` tanımlayın ve döndürülen nesne metotlarından bu değişkene erişin.

---

## Alıştırma 8: IIFE ile Kapsülleme 🟡 Orta

Bir IIFE (Immediately Invoked Function Expression) kullanarak aşağıdakileri yapın:

1. IIFE içinde bir `gizliMesaj` değişkeni tanımlayın
2. Dışarıdan erişilebilen sadece `mesajGoster()` ve `mesajDegistir(yeniMesaj)` fonksiyonları olsun
3. `gizliMesaj` değişkenine doğrudan erişim mümkün olmasın

```
mesajModulu.mesajGoster();            // "Varsayılan mesaj"
mesajModulu.mesajDegistir("Yeni!");
mesajModulu.mesajGoster();            // "Yeni!"
console.log(mesajModulu.gizliMesaj);  // undefined (erişilemez)
```

---

## Alıştırma 9: Callback Fonksiyonlar 🟡 Orta

`islemYap` adında bir fonksiyon yazın:
- 3 parametre alsın: `a`, `b`, `callback`
- `callback(a, b)` çağrısının sonucunu döndürsün

Sonra aşağıdaki çağrıları yapın:

```
islemYap(10, 5, (a, b) => a + b);  // 15
islemYap(10, 5, (a, b) => a - b);  // 5
islemYap(10, 5, (a, b) => a * b);  // 50
islemYap(10, 5, (a, b) => a / b);  // 2
```

---

## Bonus: Recursive Üs Alma 🔴 Zor

`us(taban, kuvvet)` fonksiyonunu **recursive** (kendini çağıran) olarak yazın. `Math.pow` veya `**` operatörünü kullanmayın.

```
Giriş: us(2, 10)
Çıktı: 1024

Giriş: us(3, 4)
Çıktı: 81

Giriş: us(5, 0)
Çıktı: 1
```

💡 İpucu: Base case: kuvvet 0 ise 1 döndür. Recursive case: `taban * us(taban, kuvvet - 1)`

---

## Teslim Kontrol Listesi

- [ ] Alıştırma 1: Üç farklı fonksiyon biçimi yazıldı
- [ ] Alıştırma 2: Daire alan/çevre fonksiyonları yazıldı
- [ ] Alıştırma 3: Sıcaklık dönüştürücü yazıldı
- [ ] Alıştırma 4: Dizi ortalaması hesaplandı
- [ ] Alıştırma 5: Arrow function ile dizi işlemleri yapıldı
- [ ] Alıştırma 6: Rest parametreli fonksiyon yazıldı
- [ ] Alıştırma 7: Closure ile sayaç oluşturuldu
- [ ] Alıştırma 8: IIFE ile kapsülleme yapıldı
- [ ] Alıştırma 9: Callback fonksiyonlar uygulandı
- [ ] Bonus: Recursive üs alma yazıldı
