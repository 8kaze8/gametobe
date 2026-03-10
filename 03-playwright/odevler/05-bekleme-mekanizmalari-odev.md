# Ders 5 - Bekleme Mekanizmaları Ödevleri

Bu ödevler Playwright'ın bekleme mekanizmalarını ve timeout yönetimini pratik etmenizi sağlar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: waitForSelector Temelleri 🟢
**Açıklama:** https://the-internet.herokuapp.com/dynamic_loading adresindeki "Example 1" veya "Example 2" sayfasına gidin. "Start" butonuna tıklayın ve yükleme tamamlandığında görünen elementi bekleyin.

**Beklenen Sonuç:** Dinamik yükleme tamamlanmadan önce assertion yapılmamalı. Element görünür olana kadar bekleme sağlanmalı.

---

## Egzersiz 2: waitForURL Kullanımı 🟢
**Açıklama:** Bir sayfada navigasyon tetikleyin (örn. link tıklaması). `waitForURL()` ile hedef URL'e geçişin tamamlanmasını bekleyin.

**Beklenen Sonuç:** URL değişimi tamamlanana kadar test devam etmemeli.

---

## Egzersiz 3: waitForResponse ile API Bekleme 🟡
**Açıklama:** TodoMVC veya başka bir site açıldığında API çağrısı yapılıyorsa, `page.waitForResponse()` ile bu response'u bekleyin. Response status veya body kontrolü yapın.

**Beklenen Sonuç:** İlgili network response yakalanıp doğrulanmış olmalı.

💡 **İpucu:** `response.url()` veya `response.status()` kullanarak filtreleme yapabilirsiniz.

---

## Egzersiz 4: waitForLoadState Kullanımı 🟡
**Açıklama:** Yavaş yüklenen bir sayfada `waitForLoadState('networkidle')` veya `waitForLoadState('domcontentloaded')` kullanın. Farkın ne olduğunu gözlemleyin.

**Beklenen Sonuç:** Sayfa tam yüklenmeden etkileşime geçilmemeli. Hangi load state'in uygun olduğu test senaryosuna göre seçilmiş olmalı.

---

## Egzersiz 5: Timeout Yönetimi 🟡
**Açıklama:** Config'de `timeout: 5000` gibi kısa bir değer verin. Bir testte `test.setTimeout(15000)` veya locator bazlı `{ timeout: 10000 }` kullanarak farklı timeout stratejileri deneyin.

**Beklenen Sonuç:** Testler uygun timeout değerleriyle çalışmalı. Timeout aşımı durumunda anlamlı hata mesajı alınmalı.

---

## Egzersiz 6: Flaky Test Düzeltme 🟡
**Açıklama:** Kasıtlı olarak flaky bir test yazın (örn. hemen tıklama yapıp element henüz hazır değilken assert). Sonra bu testi düzelterek uygun bekleme ekleyin.

**Beklenen Sonuç:** Düzeltilmiş test tutarlı şekilde geçmeli. Gereksiz `page.waitForTimeout()` yerine `expect` veya `waitFor` kullanılmalı.

---

## Egzersiz 7: Kombinasyon - Dinamik İçerik Senaryosu 🟡
**Açıklama:** https://the-internet.herokuapp.com üzerinde dinamik içerik yükleyen bir sayfa seçin. `waitForSelector`, `waitForLoadState` ve assertion'ı birlikte kullanarak güvenilir bir test yazın.

**Beklenen Sonuç:** Tüm bekleme mekanizmaları bir arada kullanılmış, test flaky olmamalı.

---

## Bonus Egzersiz 🔴
**Açıklama:** `page.expectRequest()` veya `page.expectResponse()` ile belirli bir request/response'u bekleyin. Örneğin todo eklerken XHR/Fetch isteğinin tetiklendiğini ve 200 döndüğünü doğrulayın.

**Beklenen Sonuç:** İlgili network olayı yakalanıp assert edilmiş olmalı.
