# Ders 5 Ödevleri - Döngüler

Bu ödev dosyası, for, while ve do-while döngülerini pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. 1'den N'e Kadar Sayma
**Zorluk:** 🟢 Kolay

`for` döngüsü ile 1'den N'e kadar (N dahil) sayıları yan yana yazdırın. N değeri kullanıcıdan veya değişkenden alınabilir.

**Örnek giriş:** `n = 5`
**Beklenen çıktı:** `1 2 3 4 5`

---

### 2. Çarpım Tablosu
**Zorluk:** 🟢 Kolay

Verilen bir sayı için çarpım tablosu (1'den 10'a kadar) oluşturun. Örn: 7 x 1 = 7, 7 x 2 = 14, ...

**Örnek giriş:** `sayi = 7`
**Beklenen çıktı:**
```
7 x 1 = 7
7 x 2 = 14
...
7 x 10 = 70
```

---

### 3. FizzBuzz
**Zorluk:** 🟡 Orta

1'den 100'e kadar sayıları yazdırın. Ancak:
- 3'e bölünenler yerine "Fizz"
- 5'e bölünenler yerine "Buzz"
- Hem 3 hem 5'e bölünenler yerine "FizzBuzz" yazın

**Beklenen çıktı:** `1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz, ...`

---

### 4. Fibonacci Dizisi
**Zorluk:** 🟡 Orta

`for` veya `while` ile ilk N Fibonacci sayısını üretin. Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, ... (her sayı önceki ikisinin toplamı)

**Örnek giriş:** `n = 8`
**Beklenen çıktı:** `[0, 1, 1, 2, 3, 5, 8, 13]` veya yan yana `0 1 1 2 3 5 8 13`

---

### 5. Asal Sayı Kontrolü
**Zorluk:** 🟡 Orta

Verilen bir sayının asal olup olmadığını kontrol edin. Asal sayı: 1 ve kendisinden başka böleni olmayan, 1'den büyük sayı. 2'den başlayıp sayının kareköküne kadar bölünebilirlik kontrolü yeterlidir.

**Örnek giriş:** `sayi = 17`
**Beklenen çıktı:** `"Asal sayı"`

**Örnek giriş:** `sayi = 20`
**Beklenen çıktı:** `"Asal değil"`

**💡 İpucu:** `Math.sqrt(sayi)` ile karekök alabilirsiniz. 2'den önce 2'den küçük veya 2'ye eşit sayıları özel ele alın.

---

### 6. Faktöriyel Hesaplama
**Zorluk:** 🟢 Kolay

Verilen bir sayının faktöriyelini hesaplayın. n! = 1 × 2 × 3 × ... × n. 0! = 1 kabul edilir.

**Örnek giriş:** `n = 5`
**Beklenen çıktı:** `120`

---

### 7. Yıldız Piramidi
**Zorluk:** 🟡 Orta

Verilen yükseklikte (örn: 5) yıldız piramidi çizin. Her satırda satır numarası kadar yıldız, ortalanmış görünüm.

**Örnek giriş:** `yukseklik = 5`
**Beklenen çıktı:**
```
    *
   ***
  *****
 *******
*********
```

**💡 İpucu:** Boşluk sayısı = (yukseklik - satır_no), yıldız sayısı = 2*satır_no - 1

---

### 8. Collatz (3n+1) Dizisi
**Zorluk:** 🔴 Zor

Bir pozitif sayı ile başlayın. Kurallar:
- Çift ise: 2'ye böl
- Tek ise: 3 ile çarp, 1 ekle
- 1'e ulaşana kadar devam et

1'e ulaşana kadar kaç adım atıldığını ve diziyi yazdırın.

**Örnek giriş:** `n = 6`
**Beklenen çıktı:** Dizi: `6, 3, 10, 5, 16, 8, 4, 2, 1` — Adım sayısı: 8

**💡 İpucu:** `while (n !== 1)` döngüsü ile her adımda n'i güncelleyin.

---

### BONUS: İç İçe Döngü ile Çarpım Tablosu Matrisi
**Zorluk:** 🟡 Orta

İç içe for döngüsü ile 1x1'den 10x10'a kadar tüm çarpım tablosunu matris formatında yazdırın. Her satırda 10 sonuç olsun.

**Beklenen çıktı (örnek satır):**
```
1  2  3  4  5  6  7  8  9  10
2  4  6  8  10 12 14 16 18 20
...
```

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] for, while doğru kullanılıyor mu?
- [ ] Sonsuz döngüye düşmemeye dikkat edildi mi?
- [ ] Bonus alıştırma yapıldı mı?
