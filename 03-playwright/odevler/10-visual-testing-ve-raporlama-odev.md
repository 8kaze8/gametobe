# Ders 10 - Visual Testing ve Raporlama Ödevleri

Bu ödevler screenshot karşılaştırma, video kaydı, trace viewer ve raporlama araçlarını kapsar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: Manuel Screenshot Alma 🟢
**Açıklama:** Bir sayfaya gidip `page.screenshot({ path: 'screenshot.png' })` ile ekran görüntüsü alın. Full page screenshot da deneyin.

**Beklenen Sonuç:** Belirtilen path'e screenshot kaydedilmiş olmalı.

---

## Egzersiz 2: Screenshot Comparison (toHaveScreenshot) 🟡
**Açıklama:** Bir sayfanın veya elementin `expect(locator).toHaveScreenshot('baseline.png')` ile baseline screenshot'ını oluşturun. Testi iki kez çalıştırıp karşılaştırmanın başarılı olduğunu görün.

**Beklenen Sonuç:** Baseline oluşturulmuş, sonraki çalıştırmada karşılaştırma yapılmış olmalı.

---

## Egzersiz 3: Screenshot Farklılığı Yakalama 🟡
**Açıklama:** Aynı sayfada küçük bir değişiklik yapın (örn. farklı todo ekleyin). `toHaveScreenshot` ile tekrar karşılaştırın. Farkın raporlandığını gözlemleyin.

**Beklenen Sonuç:** Değişiklik sonrası snapshot farkı tespit edilmiş olmalı.

---

## Egzersiz 4: Video Recording 🟢
**Açıklama:** Config'de `video: 'on'` veya `video: 'retain-on-failure'` ayarlayın. Bir test çalıştırıp video çıktısının nerede olduğunu bulun.

**Beklenen Sonuç:** Test videosu kaydedilmiş, path bilinmiş olmalı.

---

## Egzersiz 5: Trace Viewer Kullanımı 🟡
**Açıklama:** Config'de `trace: 'on-first-retry'` veya `trace: 'on'` ayarlayın. Test çalıştırın. `npx playwright show-trace trace.zip` ile trace'i inceleyin.

**Beklenen Sonuç:** Trace dosyası açılıp adımlar, screenshot'lar, network görülebilmeli.

---

## Egzersiz 6: Reporter Yapılandırma 🟡
**Açıklama:** Config'de birden fazla reporter kullanın: `reporter: [['html'], ['list'], ['json', { outputFile: 'results.json' }]]`. Çıktıları inceleyin.

**Beklenen Sonuç:** HTML, list ve JSON formatında raporlar oluşturulmuş olmalı.

---

## Egzersiz 7: Allure Entegrasyonu 🟡
**Açıklama:** `@playwright/test` için Allure reporter'ı ekleyin. `allure-playwright` paketini kurup config'de yapılandırın. Test çalıştırıp Allure raporu oluşturun.

**Beklenen Sonuç:** Allure raporu generate edilip görüntülenebilmeli.

💡 **İpucu:** `npx allure generate allure-results -o allure-report --clean` ve `npx allure open allure-report` komutlarını kullanın.

---

## Bonus Egzersiz 🔴
**Açıklama:** Element-level screenshot (`locator.screenshot()`) ile sadece belirli bir component'in görsel karşılaştırmasını yapın. Örneğin todo listesinin sadece bir bölümü.

**Beklenen Sonuç:** Hedef element için ayrı visual test yazılmış olmalı.
