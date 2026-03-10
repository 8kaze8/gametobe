# Ders 11 - Network Mocking ve Intercepting Ödevleri

Bu ödevler `route`, `fulfill`, `abort`, HAR dosyaları ve API mock'lama tekniklerini kapsar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: route ile Basit Mock 🟢
**Açıklama:** Bir sayfa yüklenirken belirli bir URL pattern'ine giden isteği `page.route()` ile yakalayın. `route.fulfill()` ile kendi response'unuzu döndürün.

**Beklenen Sonuç:** İstek intercept edilip custom response dönmüş olmalı.

---

## Egzersiz 2: fulfill ile JSON Response Mock 🟡
**Açıklama:** API çağrısı yapan bir sayfada (veya TodoMVC backend'i) API response'unu mock'layın. Farklı bir JSON body ile `fulfill` yapın. UI'da bu mock verinin yansıdığını kontrol edin.

**Beklenen Sonuç:** Mock JSON ile sayfa farklı veri göstermeli.

---

## Egzersiz 3: abort ile İstek Engelleme 🟡
**Açıklama:** Belirli bir URL'ye giden isteği `route.abort()` veya `route.abort('failed')` ile engelleyin. Sayfanın bu durumda nasıl davrandığını test edin.

**Beklenen Sonuç:** Abort edilen istek gerçekten yapılmamalı, hata senaryosu simüle edilmiş olmalı.

---

## Egzersiz 4: HAR Kayıt ve Replay 🟡
**Açıklama:** Bir sayfayı normal şekilde açıp `page.context().storageState()` yerine HAR kullanın. Önce `recordHar` ile kayıt alın, sonra `reuseHar` ile bu kayıttan replay yapın.

**Beklenen Sonuç:** HAR ile kaydedilen network trafiği replay edilebilmeli.

💡 **İpucu:** `browser.newContext({ recordHar: { path: 'test.har' } })` ve sonra `context.routeFromHAR('test.har')` kullanabilirsiniz.

---

## Egzersiz 5: API Hata Senaryosu Mock 🟡
**Açıklama:** Başarılı API çağrısı yapan bir sayfada, aynı endpoint için 500 veya 404 response mock'layın. UI'da hata mesajının veya fallback davranışının göründüğünü doğrulayın.

**Beklenen Sonuç:** Hata response'u ile UI davranışı test edilmiş olmalı.

---

## Egzersiz 6: Offline Test 🟡
**Açıklama:** `context.setOffline(true)` ile offline moda geçin. Önceden yüklenmiş bir sayfada yeni bir işlem yapmayı deneyin. Sonra `setOffline(false)` ile tekrar online olun.

**Beklenen Sonuç:** Offline durumda uygun hata/fallback görülmeli.

---

## Egzersiz 7: Koşullu route (Request Filtreleme) 🟡
**Açıklama:** Sadece belirli bir URL pattern'ine veya method'a (GET/POST) sahip istekleri mock'layın. Diğer isteklerin normal geçmesine izin verin.

**Beklenen Sonuç:** Sadece hedeflenen istekler mock'lanmış olmalı.

---

## Bonus Egzersiz 🔴
**Açıklama:** `route.continue()` ile request/response'u değiştirmeden sadece loglayın. Hangi isteklerin yapıldığını bir array'e toplayıp test sonunda assert edin.

**Beklenen Sonuç:** Network trafiği loglanmış, belirli bir isteğin yapıldığı doğrulanmış olmalı.
