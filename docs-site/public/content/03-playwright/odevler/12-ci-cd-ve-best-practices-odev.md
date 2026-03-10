# Ders 12 - CI/CD ve Best Practices Ödevleri

Bu ödevler GitHub Actions, Docker, sharding, retry ve test best practices konularını kapsar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: GitHub Actions Workflow 🟡
**Açıklama:** `.github/workflows/playwright.yml` oluşturun. Push veya PR'da Playwright testlerini çalıştıran bir workflow yazın. Playwright browser'ları kurulum adımını ekleyin.

**Beklenen Sonuç:** GitHub'da workflow tetiklenip testler başarıyla çalışmalı.

---

## Egzersiz 2: Docker ile Playwright Çalıştırma 🟡
**Açıklama:** `playwright` Docker image'ını kullanarak testleri container içinde çalıştırın. `docker run` veya docker-compose ile yapılandırın.

**Beklenen Sonuç:** Testler Docker container'da çalışıp sonuç verebilmeli.

---

## Egzersiz 3: Sharding ile Paralel Dağıtım 🟡
**Açıklama:** `npx playwright test --shard=1/4` gibi sharding kullanın. 4 shard'tan birinde testlerin çalıştığını doğrulayın. Tüm shard'ları sırayla çalıştırıp toplam süreyi karşılaştırın.

**Beklenen Sonuç:** Shard'lar farklı test gruplarını paralel çalıştırabilmeli.

---

## Egzersiz 4: Retry Yapılandırması 🟢
**Açıklama:** Config'de `retries: 2` ayarlayın. Kasıtlı flaky bir test yazın (örn. rastgele 50% başarısız). Retry'ların çalıştığını raporlarda görün.

**Beklenen Sonuç:** Başarısız test en fazla 2 kez yeniden çalıştırılmış olmalı.

---

## Egzersiz 5: Test Suite Best Practice Refactoring 🟡
**Açıklama:** Mevcut testlerinizden birini inceleyin. Şu iyileştirmeleri yapın: tekrarlayan kodu helper/fixture'a taşıma, locator'ları sabitlere çıkarma, test adlarını anlamlı yapma, gereksiz `waitForTimeout` kaldırma.

**Beklenen Sonuç:** Kod daha okunabilir ve bakımı kolay hale gelmiş olmalı.

---

## Egzersiz 6: Final Capstone - E-ticaret Test Framework 🔴
**Açıklama:** TodoMVC veya the-internet üzerinde tam bir e-ticaret test framework'ü oluşturun: Page Object Model, fixture'lar, API + UI testleri, raporlama, CI/CD workflow. En az 5 farklı senaryo (ürün listeleme, filtreleme, arama, form, hata durumları) içermeli.

**Beklenen Sonuç:** Modüler, bakımı kolay, CI'da çalışan bir test suite.

💡 **İpucu:** TodoMVC'yi "ürün listesi" gibi düşünün: todo = ürün, filtre = kategori, tamamlama = sepete ekleme gibi metaforlar kullanabilirsiniz.

---

## Bonus Egzersiz 🔴
**Açıklama:** GitHub Actions'ta matrix strategy ile farklı Node versiyonları (18, 20) ve farklı browser'lar (chromium, firefox) üzerinde paralel çalıştırma yapın. Artifact olarak HTML rapor ve screenshot'ları yükleyin.

**Beklenen Sonuç:** Matrix ile çoklu ortamda test çalışmış, artifact'lar indirilebilir olmalı.
