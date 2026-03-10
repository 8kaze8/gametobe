# Ders 9 - İleri Düzey Özellikler Ödevleri

Bu ödevler iframe, dosya yükleme/indirme, dialog, multi-tab ve diğer ileri seviye Playwright özelliklerini kapsar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: iframe İçinde Element Bulma 🟡
**Açıklama:** https://the-internet.herokuapp.com/iframe adresine gidin. Sayfa bir iframe içeriyor. İframe'e geçip içindeki editor veya input alanına erişin ve metin yazın.

**Beklenen Sonuç:** iframe içindeki element bulunup etkileşim yapılabilmeli. `frameLocator()` kullanılmalı.

---

## Egzersiz 2: Dosya İndirme Testi 🟡
**Açıklama:** https://the-internet.herokuapp.com/download adresinde bir dosya indirme linkine tıklayın. `page.waitForEvent('download')` ile indirmeyi yakalayın. Dosya adı ve boyutunu doğrulayın.

**Beklenen Sonuç:** Download event yakalanmış, dosya bilgisi assert edilmiş olmalı.

---

## Egzersiz 3: Dosya Yükleme (Tekrar) 🟡
**Açıklama:** the-internet Upload sayfasında `setInputFiles()` ile dosya yükleyin. Bu sefer `path.join` ile fixtures klasöründen farklı tip dosya (txt, png) deneyin.

**Beklenen Sonuç:** En az 2 farklı dosya tipi ile yükleme test edilmiş olmalı.

---

## Egzersiz 4: Dialog Handling 🟡
**Açıklama:** https://the-internet.herokuapp.com/javascript_alerts sayfasına gidin. `page.on('dialog', ...)` veya `dialog.accept()` kullanarak alert, confirm ve prompt dialog'larını handle edin.

**Beklenen Sonuç:** Her dialog tipi için uygun handler yazılmış, test dialog çıktığında çökmeden tamamlanmalı.

---

## Egzersiz 5: Multi-Tab / Yeni Sekme 🟡
**Açıklama:** Bir linke tıklayın ama `target="_blank"` ile yeni sekme açılsın. `page.waitForEvent('popup')` ile yeni sayfayı yakalayın, orada işlem yapıp kapatın.

**Beklenen Sonuç:** Popup/yan sekme üzerinde işlem yapılmış olmalı.

💡 **İpucu:** the-internet'te "Multiple Windows" veya benzeri bir sayfa arayın.

---

## Egzersiz 6: storageState ile Oturum Paylaşımı 🟡
**Açıklama:** Login yaptıktan sonra `context.storageState({ path: 'auth.json' })` ile state'i kaydedin. Yeni bir testte `storageState: 'auth.json'` kullanarak bu state ile başlayın. Login atlanmış olmalı.

**Beklenen Sonuç:** Kaydedilen storage state ile authenticated sayfa açılabilmeli.

---

## Egzersiz 7: Device Emulation 🟡
**Açıklama:** `playwright.devices['iPhone 13']` veya `viewport` ile mobil görünümde bir test çalıştırın. Responsive davranışı kontrol edin.

**Beklenen Sonuç:** Mobil viewport ile test çalışmış olmalı.

---

## Egzersiz 8: Geolocation Testi 🟡
**Açıklama:** `context.grantPermissions(['geolocation'])` ve `context.setGeolocation({ latitude: 41.0082, longitude: 28.9784 })` kullanın. Konum kullanan bir sayfada (veya demo) bu ayarların etkisini doğrulayın.

**Beklenen Sonuç:** Geolocation ayarlarının uygulandığı test edilmiş olmalı.

---

## Bonus Egzersiz 🔴
**Açıklama:** Hem iframe hem dialog'u aynı senaryoda handle edin. Örneğin iframe içindeki bir buton tıklanınca alert çıkarsa, her ikisini de ele alın.

**Beklenen Sonuç:** İki farklı ileri özellik tek testte birlikte kullanılmış olmalı.
