# Ders 4 Ödevleri - Koşullu İfadeler

Bu ödev dosyası, if/else ve switch yapılarını pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Yaş Kontrolü
**Zorluk:** 🟢 Kolay

Bir `yas` değişkeni alın. 18 ve üzeri ise "Reşitsiniz", değilse "Reşit değilsiniz" mesajı yazdırın.

**Örnek giriş:** `yas = 20`
**Beklenen çıktı:** `"Reşitsiniz"`

**Örnek giriş:** `yas = 16`
**Beklenen çıktı:** `"Reşit değilsiniz"`

---

### 2. Not Hesaplama (0-100)
**Zorluk:** 🟢 Kolay

0-100 arası bir `not` değişkeni alın. Aşağıdaki aralıklara göre harf notu verin:
- 90-100: A
- 80-89: B
- 70-79: C
- 60-69: D
- 0-59: F

**Örnek giriş:** `not = 85`
**Beklenen çıktı:** `"B"`

---

### 3. Çift / Tek Sayı Kontrolü
**Zorluk:** 🟢 Kolay

Bir sayının çift mi tek mi olduğunu kontrol edin. Mod operatörü (`%`) kullanın. Sonucu "Çift" veya "Tek" olarak yazdırın.

**Örnek giriş:** `sayi = 7`
**Beklenen çıktı:** `"Tek"`

**Örnek giriş:** `sayi = 10`
**Beklenen çıktı:** `"Çift"`

---

### 4. Haftanın Günü (switch)
**Zorluk:** 🟡 Orta

1-7 arası bir sayı alın. switch kullanarak gün adını yazdırın:
- 1: Pazartesi, 2: Salı, ... 7: Pazar
- Geçersiz sayı için "Geçersiz gün" mesajı

**Örnek giriş:** `gun = 3`
**Beklenen çıktı:** `"Çarşamba"`

---

### 5. Üçgen Geçerliliği
**Zorluk:** 🟡 Orta

Üç kenar uzunluğu (`a`, `b`, `c`) alın. Bu kenarların geçerli bir üçgen oluşturup oluşturmadığını kontrol edin. Üçgen eşitsizliği: Herhangi iki kenarın toplamı üçüncü kenardan büyük olmalıdır.

**Örnek giriş:** `a=3, b=4, c=5`
**Beklenen çıktı:** `"Geçerli üçgen"`

**Örnek giriş:** `a=1, b=2, c=10`
**Beklenen çıktı:** `"Geçersiz üçgen"`

---

### 6. BMI Hesaplama ve Kategori
**Zorluk:** 🟡 Orta

Kilo (kg) ve boy (m) alarak BMI hesaplayın. Formül: `kilo / (boy * boy)`. BMI'ya göre kategori yazdırın:
- 18.5 altı: Zayıf
- 18.5-24.9: Normal
- 25-29.9: Fazla kilolu
- 30 ve üzeri: Obez

**Örnek giriş:** `kilo = 70, boy = 1.75`
**Beklenen çıktı:** `"Normal"` (BMI ≈ 22.86)

---

### 7. Basit Hesap Makinesi
**Zorluk:** 🟡 Orta

İki sayı ve bir operatör (`+`, `-`, `*`, `/`) alın. switch veya if/else ile işlemi yapıp sonucu yazdırın. Bölmede sıfıra bölme kontrolü ekleyin.

**Örnek giriş:** `sayi1 = 10, sayi2 = 3, operator = "*"`
**Beklenen çıktı:** `30`

**Örnek giriş:** `sayi1 = 10, sayi2 = 0, operator = "/"`
**Beklenen çıktı:** `"Sıfıra bölme hatası"`

---

### 8. Taş-Kağıt-Makas Oyunu
**Zorluk:** 🔴 Zor

İki oyuncunun seçimini ("taş", "kağıt", "makas") karşılaştırarak kazananı belirleyin. Berabere durumunu da ele alın.

**Örnek giriş:** `oyuncu1 = "taş", oyuncu2 = "makas"`
**Beklenen çıktı:** `"Oyuncu 1 kazandı"`

**Örnek giriş:** `oyuncu1 = "kağıt", oyuncu2 = "kağıt"`
**Beklenen çıktı:** `"Berabere"`

**💡 İpucu:** Tüm kazanma durumlarını tek tek yazmak yerine, kazanan kombinasyonları bir nesne veya koşullarla ifade edebilirsiniz.

---

### BONUS: Artık Yıl Kontrolü
**Zorluk:** 🟡 Orta

Bir yıl değeri alın. Artık yıl olup olmadığını kontrol edin:
- 4'e bölünebilen yıllar artık yıldır
- 100'e bölünebilen yıllar artık yıl değildir (400'e bölünenler hariç)
- 400'e bölünebilen yıllar artık yıldır

**Örnek giriş:** `yil = 2024`
**Beklenen çıktı:** `"Artık yıl"`

**Örnek giriş:** `yil = 1900`
**Beklenen çıktı:** `"Artık yıl değil"`

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] if/else ve switch doğru kullanılıyor mu?
- [ ] Edge case'ler (sıfıra bölme, geçersiz giriş) ele alındı mı?
- [ ] Bonus alıştırma yapıldı mı?
