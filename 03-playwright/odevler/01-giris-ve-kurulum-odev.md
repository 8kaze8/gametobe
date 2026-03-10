# Ders 1 - Giriş ve Kurulum Ödevleri

Bu ödevler Playwright kurulumu, proje oluşturma ve temel konfigürasyon becerilerini geliştirmenizi hedefler.

---

## Egzersiz 1: Playwright Kurulumu 🟢
**Açıklama:** Sıfırdan yeni bir Node.js projesi oluşturup Playwright'ı TypeScript ile kurun. `package.json` ve gerekli bağımlılıklar hazır olsun.

**Beklenen Sonuç:** `npm test` veya `npx playwright test` komutu hatasız çalışmalı. `package.json` içinde Playwright bağımlılığı görünmeli.

---

## Egzersiz 2: İlk Proje Yapısı 🟢
**Açıklama:** Standart Playwright proje yapısını oluşturun: `tests/` klasörü, `playwright.config.ts` dosyası ve `tests/example.spec.ts` adında boş bir test dosyası.

**Beklenen Sonuç:** `tests/example.spec.ts` içinde en az bir `test()` bloğu olmalı ve `npx playwright test` komutu yeşil geçmeli (veya test atlamalı).

---

## Egzersiz 3: İlk Gerçek Test 🟢
**Açıklama:** https://demo.playwright.dev/todomvc adresine gidip sayfa başlığının "TodoMVC" içerdiğini doğrulayan bir test yazın.

**Beklenen Sonuç:** Test başarıyla geçmeli, tarayıcı açılıp kapanmalı, "TodoMVC" başlığı assert edilmiş olmalı.

---

## Egzersiz 4: Farklı Browser'larda Çalıştırma 🟡
**Açıklama:** Aynı testi sırasıyla Chromium, Firefox ve WebKit browser'larında çalıştırın. Hem komut satırından (`--project`) hem de config'den farklı projeler tanımlayarak deneyin.

**Beklenen Sonuç:** Üç browser'da da test aynı sonucu vermeli. `playwright.config.ts` içinde en az 3 farklı project (chromium, firefox, webkit) tanımlı olmalı.

---

## Egzersiz 5: HTML Rapor İnceleme 🟢
**Açıklama:** Testleri çalıştırdıktan sonra HTML rapor oluşturup inceleyin. `--reporter=html` kullanın ve raporu tarayıcıda açın.

**Beklenen Sonuç:** `playwright-report/index.html` açıldığında test sonuçları, süreler ve geçiş bilgileri görünür olmalı.

---

## Egzersiz 6: Config Dosyası Değiştirme 🟡
**Açıklama:** `playwright.config.ts` dosyasında şu değişiklikleri yapın: varsayılan timeout 30 saniye, baseURL `https://demo.playwright.dev/todomvc`, headless mod kapalı (geliştirme için), screenshot on failure açık.

**Beklenen Sonuç:** Testler `baseURL` kullanarak `page.goto('/')` ile çalışabilmeli. Başarısız testler otomatik screenshot almalı.

---

## Bonus Egzersiz 🟡
**Açıklama:** https://the-internet.herokuapp.com adresine gidip "A/B Testing" linkine tıklayan ve sayfanın yüklendiğini doğrulayan bir test yazın. Testi hem headed hem headless modda çalıştırın.

**Beklenen Sonuç:** Her iki modda da test geçmeli. A/B Testing sayfasının URL'i veya içeriği assert edilmiş olmalı.
