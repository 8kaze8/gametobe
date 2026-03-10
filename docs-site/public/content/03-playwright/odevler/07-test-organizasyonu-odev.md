# Ders 7 - Test Organizasyonu Ödevleri

Bu ödevler test gruplama, hook'lar, tagging, data-driven test ve paralel çalıştırma konularını kapsar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: describe ile Gruplandırma 🟢
**Açıklama:** Login ile ilgili en az 3 testi `describe('Login')` bloğu altında toplayın. Todo ile ilgili testleri `describe('Todo')` altında gruplandırın.

**Beklenen Sonuç:** İlgili testler mantıksal gruplar halinde organize edilmiş olmalı.

---

## Egzersiz 2: beforeEach / afterEach Kullanımı 🟢
**Açıklama:** `beforeEach` ile her testten önce TodoMVC sayfasına gidin. `afterEach` ile başarısız testlerde screenshot alın (hook içinde `testInfo.status` kontrol ederek).

**Beklenen Sonuç:** Her test temiz bir sayfa ile başlamalı. Başarısız testlerde screenshot kaydedilmiş olmalı.

---

## Egzersiz 3: beforeAll / afterAll 🟡
**Açıklama:** `beforeAll` ile bir kez login yapıp `storageState` kaydedin. `afterAll` ile test dosyası bitince temizlik yapın (opsiyonel). İkinci bir `describe` bloğunda bu storage state ile authenticated testler yazın.

**Beklenen Sonuç:** Login bir kez yapılıp sonraki testler oturumlu devam edebilmeli.

---

## Egzersiz 4: Tagging ile Test Seçimi 🟡
**Açıklama:** Testlere `@smoke`, `@regression`, `@login` gibi tag'ler ekleyin. `--grep @smoke` ile sadece smoke testlerin çalıştığını doğrulayın.

**Beklenen Sonuç:** `test('...', { tag: '@smoke' })` kullanılarak tag'li testler tanımlanmış, grep ile filtreleme yapılabilmeli.

---

## Egzersiz 5: Data-Driven Test 🟡
**Açıklama:** Login testini farklı username/password kombinasyonları ile çalıştırın. `test.describe` + döngü veya `test.step` ile her kombinasyonu ayrı adımda raporlayın.

**Beklenen Sonuç:** Aynı test farklı veri setleri ile birden fazla kez çalışmış olmalı.

---

## Egzersiz 6: Paralel Çalıştırma 🟡
**Açıklama:** Config'de `fullyParallel: true` ile paralel çalışmayı açın. En az 4 test yazın ve hepsinin paralel çalıştığını (rapor veya süre ile) gözlemleyin.

**Beklenen Sonuç:** Testler paralel çalışmalı, toplam süre sıralı çalışmadan kısa olmalı.

---

## Egzersiz 7: test.step ile Adım Raporlama 🟡
**Açıklama:** Uzun bir testi `test.step('Adım adı', async () => { ... })` bloklarına bölün. HTML raporunda adımların ayrı ayrı göründüğünü kontrol edin.

**Beklenen Sonuç:** Raporlarda her adım ayrı satırda ve anlamlı isimle görünmeli.

---

## Egzersiz 8: Global Setup Kullanımı 🟡
**Açıklama:** `globalSetup` ile testlerden önce bir dosya çalıştırın. Örneğin ortam değişkenlerini set edin veya test veritabanını hazırlayın (mock). Setup sonucunu `process.env` ile testlere aktarın.

**Beklenen Sonuç:** globalSetup bir kez çalışmış, testler bu hazırlıktan faydalanabilmeli.

---

## Bonus Egzersiz 🔴
**Açıklama:** `test.describe.serial()` kullanarak bazı testlerin sıralı çalışmasını sağlayın. Örneğin: todo ekle → düzenle → sil akışını seri çalıştırın.

**Beklenen Sonuç:** Seri testler birbirinin sırasına bağlı çalışabilmeli.
