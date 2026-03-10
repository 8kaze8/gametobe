# Ders 11 - DOM Manipülasyonu Ödevleri

Bu ödevler, JavaScript ile DOM üzerinde işlem yapma becerilerinizi geliştirecektir. Her alıştırma için bir HTML dosyası oluşturun ve JavaScript kodunuzu ayrı bir `.js` dosyasında yazın.

---

## Alıştırma 1: Renk Değiştirici 🟢 Kolay

Bir buton ve bir `<div>` elemanı oluşturun. Butona her tıklandığında `<div>`'in arka plan rengi rastgele değişsin.

**Beklenen Davranış:**
- Sayfada bir renkli kutu ve bir "Renk Değiştir" butonu var
- Her tıklamada kutu rastgele bir renge dönüşür

💡 İpucu: `Math.random().toString(16).slice(2, 8)` ile rastgele hex renk üretebilirsiniz.

---

## Alıştırma 2: Karakter Sayacı 🟢 Kolay

Bir `<textarea>` ve altında kalan karakter sayısını gösteren bir `<span>` oluşturun. Maksimum 150 karakter olsun.

**Beklenen Davranış:**
- Kullanıcı yazarken "Kalan: 142 karakter" gibi güncellenen bir sayaç görür
- 0'a ulaşınca daha fazla yazamasın veya uyarı gösterilsin
- Son 20 karakterde sayaç kırmızıya dönsün

---

## Alıştırma 3: Dinamik Liste (TODO) 🟡 Orta

Bir input alanı, "Ekle" butonu ve bir `<ul>` listesi oluşturun.

**Beklenen Davranış:**
- Input'a yazıp "Ekle"ye tıklayınca listeye yeni eleman eklenir
- Her elemanın yanında bir "Sil" butonu olur
- "Sil"e tıklayınca eleman listeden kaldırılır
- Boş input ile ekleme yapılamasın (uyarı göster)
- Enter tuşu ile de eklenebilsin

---

## Alıştırma 4: Accordion (Akordiyon) Bileşeni 🟡 Orta

En az 3 adet başlık-içerik çiftinden oluşan bir akordiyon oluşturun.

**Beklenen Davranış:**
- Başlıklara tıklandığında ilgili içerik açılır/kapanır
- Bir seferde sadece bir içerik açık olabilir (diğerleri kapanır)
- Açık olan başlığa tekrar tıklanınca kapanır
- Açık/kapalı duruma göre bir ok ikonu (▼/▶) değişsin

💡 İpucu: `classList.toggle()` ve CSS `max-height` transition kullanın.

---

## Alıştırma 5: Dark/Light Mode Toggle 🟡 Orta

Sayfaya dark mode / light mode geçiş butonu ekleyin.

**Beklenen Davranış:**
- Buton tıklandığında sayfa koyu/açık mod arasında geçiş yapar
- Kullanıcının tercihi `localStorage`'da saklanır
- Sayfa yenilendiğinde son tercih korunur
- Buton ikonu/metni moda göre değişir (🌙/☀️)

---

## Alıştırma 6: Gerçek Zamanlı Form Validasyonu 🔴 Zor

Bir kayıt formu oluşturun (ad, email, şifre, şifre tekrar).

**Beklenen Davranış:**
- Her alan yazılırken (`input` event) gerçek zamanlı doğrulama yapılır
- Ad: en az 2 karakter
- Email: geçerli email formatı (basit regex)
- Şifre: en az 8 karakter, 1 büyük harf, 1 rakam
- Şifre Tekrar: şifre ile aynı olmalı
- Hatalı alanlarda kırmızı kenarlık ve hata mesajı görünür
- Tüm alanlar doğruysa "Kayıt Ol" butonu aktif olur
- Form submit'te `preventDefault()` ile gönderim engellenir ve başarı mesajı gösterilir

---

## Alıştırma 7: Tab Bileşeni 🟡 Orta

En az 3 sekmeli bir tab bileşeni oluşturun.

**Beklenen Davranış:**
- Sekme başlıkları yan yana görünür
- Tıklanan sekmenin içeriği gösterilir, diğerleri gizlenir
- Aktif sekme görsel olarak farklı görünür (alt çizgi veya farklı renk)
- İlk sekme varsayılan olarak açık gelir

---

## Alıştırma 8: Zamanlayıcı (Countdown Timer) 🟡 Orta

Bir geri sayım zamanlayıcısı oluşturun.

**Beklenen Davranış:**
- Kullanıcı dakika ve saniye girebilir
- "Başlat" butonu ile geri sayım başlar
- "Duraklat" butonu ile durur
- "Sıfırla" butonu ile başlangıç değerine döner
- Süre bittiğinde sesli/görsel uyarı verilir
- Ekranda MM:SS formatında görüntülenir

💡 İpucu: `setInterval` ve `clearInterval` kullanın.

---

## Bonus: Sürükle-Bırak Sıralama Listesi 🔴 Zor

Sürükle-bırak ile sıralanabilen bir liste oluşturun.

**Beklenen Davranış:**
- Liste elemanları sürüklenebilir (`draggable="true"`)
- Bir elemanı tutup başka bir elemanın üzerine bırakınca yer değiştirirler
- Sürükleme sırasında görsel feedback verilir
- `dragstart`, `dragover`, `dragenter`, `dragleave`, `drop` eventleri kullanılır

💡 İpucu: HTML5 Drag and Drop API kullanın. `event.dataTransfer` ile veri aktarımı yapın.

---

## Teslim Kontrol Listesi

- [ ] Alıştırma 1: Renk değiştirici çalışıyor
- [ ] Alıştırma 2: Karakter sayacı doğru çalışıyor
- [ ] Alıştırma 3: Dinamik liste ekleme/silme yapılıyor
- [ ] Alıştırma 4: Accordion açılıp kapanıyor
- [ ] Alıştırma 5: Dark/Light mode localStorage ile çalışıyor
- [ ] Alıştırma 6: Form validasyonu gerçek zamanlı çalışıyor
- [ ] Alıştırma 7: Tab bileşeni sorunsuz çalışıyor
- [ ] Alıştırma 8: Zamanlayıcı doğru sayıyor
- [ ] Bonus: Sürükle-bırak listesi çalışıyor
