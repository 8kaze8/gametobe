# Ders 7 Ödevleri - Diziler (Arrays)

Bu ödev dosyası, JavaScript dizileri ve metotlarını pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Diziyi Ters Çevirme
**Zorluk:** 🟢 Kolay

Verilen bir diziyi ters çeviren bir fonksiyon yazın. `reverse()` kullanmadan, döngü ile yapın.

**Örnek giriş:** `[1, 2, 3, 4, 5]`
**Beklenen çıktı:** `[5, 4, 3, 2, 1]`

---

### 2. Dizide Minimum ve Maksimum Bulma
**Zorluk:** 🟢 Kolay

Sayılardan oluşan bir dizide en küçük ve en büyük değeri bulun. `Math.min` ve `Math.max` ile spread kullanabilir veya döngü ile yapabilirsiniz.

**Örnek giriş:** `[3, 7, 2, 9, 1, 5]`
**Beklenen çıktı:** `{ min: 1, max: 9 }` veya `"Min: 1, Max: 9"`

---

### 3. Tekrarlanan Elemanları Kaldırma
**Zorluk:** 🟡 Orta

Bir dizideki tekrarlanan elemanları kaldırıp benzersiz elemanlardan oluşan yeni dizi döndürün. `Set` kullanabilir veya döngü ile manuel yapabilirsiniz.

**Örnek giriş:** `[1, 2, 2, 3, 4, 4, 4, 5, 5]`
**Beklenen çıktı:** `[1, 2, 3, 4, 5]`

---

### 4. İki Diziyi Birleştirme ve Sıralama
**Zorluk:** 🟢 Kolay

İki sayı dizisini birleştirip artan sırada sıralayın. `concat` ve `sort` kullanın.

**Örnek giriş:** `[3, 1, 4]` ve `[2, 5, 6]`
**Beklenen çıktı:** `[1, 2, 3, 4, 5, 6]`

---

### 5. map ile Vergi Hesaplama
**Zorluk:** 🟡 Orta

Fiyat dizisi verilsin: `[100, 200, 50, 300]`. `map` kullanarak her fiyata %18 KDV ekleyip yeni dizi oluşturun.

**Örnek giriş:** `[100, 200, 50]`
**Beklenen çıktı:** `[118, 236, 59]` (yaklaşık)

---

### 6. filter ile Yaş Filtreleme
**Zorluk:** 🟢 Kolay

Nesnelerden oluşan dizi: `[{ad: "Ali", yas: 25}, {ad: "Veli", yas: 17}, ...]`. `filter` ile 18 ve üzeri yaştakileri filtreleyin.

**Örnek giriş:** `[{ad: "Ali", yas: 25}, {ad: "Veli", yas: 17}, {ad: "Ayşe", yas: 30}]`
**Beklenen çıktı:** `[{ad: "Ali", yas: 25}, {ad: "Ayşe", yas: 30}]`

---

### 7. reduce ile Toplam
**Zorluk:** 🟢 Kolay

`reduce` kullanarak sayı dizisinin toplamını hesaplayın. Sonra `reduce` ile en büyük elemanı bulun.

**Örnek giriş:** `[10, 20, 30, 40]`
**Beklenen çıktı (toplam):** `100`

**Örnek giriş:** `[5, 2, 8, 1, 9]`
**Beklenen çıktı (max):** `9`

---

### 8. Öğrenci Listesini Nota Göre Sıralama
**Zorluk:** 🟡 Orta

`[{ad: "Ali", not: 85}, {ad: "Veli", not: 72}, ...]` şeklinde bir dizi verilsin. `sort` ile notlara göre azalan sırada (en yüksek önce) sıralayın.

**Örnek giriş:** `[{ad: "Ali", not: 85}, {ad: "Veli", not: 92}, {ad: "Ayşe", not: 78}]`
**Beklenen çıktı:** `[{ad: "Veli", not: 92}, {ad: "Ali", not: 85}, {ad: "Ayşe", not: 78}]`

---

### 9. Dizi Destructuring
**Zorluk:** 🟢 Kolay

Destructuring kullanarak:
- Bir dizinin ilk iki elemanını değişkenlere atayın
- Rest ile kalan elemanları başka bir diziye atayın
- İlk ve üçüncü elemanı atlayıp ikinciyi alın

**Örnek giriş:** `[10, 20, 30, 40, 50]`
**Beklenen:** `a=10, b=20, rest=[30,40,50]` gibi atamalar

---

### 10. Basit Matris İşlemleri
**Zorluk:** 🔴 Zor

2x2 veya 3x3 matris (iç içe dizi) verilsin. İki matrisin toplamını hesaplayan fonksiyon yazın. Aynı boyutta matrisler varsayılır.

**Örnek giriş:**
```javascript
[[1, 2], [3, 4]] ve [[5, 6], [7, 8]]
```
**Beklenen çıktı:** `[[6, 8], [10, 12]]`

**💡 İpucu:** İç içe döngü kullanın. `matris[i][j] = a[i][j] + b[i][j]`

---

### BONUS: flatten — İç İçe Diziyi Düzleştirme
**Zorluk:** 🔴 Zor

`[1, [2, 3], [4, [5, 6]]]` gibi iç içe diziyi `[1, 2, 3, 4, 5, 6]` şeklinde tek seviyeye indirin. Recursive veya `flat()` ile yapabilirsiniz.

**Örnek giriş:** `[1, [2, [3, 4], 5], 6]`
**Beklenen çıktı:** `[1, 2, 3, 4, 5, 6]`

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] map, filter, reduce doğru kullanılıyor mu?
- [ ] Destructuring anlaşıldı mı?
- [ ] Bonus alıştırma yapıldı mı?
