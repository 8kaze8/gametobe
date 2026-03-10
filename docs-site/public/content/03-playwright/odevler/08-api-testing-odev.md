# Ders 8 - API Testing Ödevleri

Bu ödevler Playwright'ın `request` context'i ile REST API testlerini kapsar.

**API Demo:** https://jsonplaceholder.typicode.com | https://reqres.in

---

## Egzersiz 1: GET İsteği Testi 🟢
**Açıklama:** https://jsonplaceholder.typicode.com/posts/1 adresine GET isteği atın. Status 200, response body'de `id` ve `title` alanlarının olduğunu doğrulayın.

**Beklenen Sonuç:** GET response doğrulanmış olmalı.

---

## Egzersiz 2: POST İsteği ile Kayıt Oluşturma 🟢
**Açıklama:** jsonplaceholder veya reqres API'sine POST ile yeni bir kayıt gönderin. Status 201 veya 200, body'de oluşturulan kayıt bilgisi dönmeli.

**Beklenen Sonuç:** POST response ve oluşturulan veri assert edilmiş olmalı.

---

## Egzersiz 3: PUT ile Güncelleme 🟢
**Açıklama:** Mevcut bir kaydı PUT ile güncelleyin. Güncellenen alanların response'ta doğru döndüğünü kontrol edin.

**Beklenen Sonuç:** PUT response doğrulanmış olmalı.

---

## Egzersiz 4: DELETE İsteği 🟢
**Açıklama:** Bir kaydı DELETE ile silin. Status 200 veya 204 dönmeli.

**Beklenen Sonuç:** DELETE başarılı olarak assert edilmiş olmalı.

---

## Egzersiz 5: Response Validation (Schema/Structure) 🟡
**Açıklama:** GET response'un yapısını kontrol edin: array mi, object mi, gerekli alanlar var mı? `expect(response).toContain()` veya manuel property kontrolü yapın.

**Beklenen Sonuç:** Response yapısı ve alanları doğrulanmış olmalı.

---

## Egzersiz 6: Auth Token ile İstek 🟡
**Açıklama:** reqres.in veya başka bir auth destekleyen API'ye Authorization header ile istek atın. Token alıp sonraki isteklerde kullanın.

**Beklenen Sonuç:** Token ile authenticated istek başarılı olmalı.

💡 **İpucu:** reqres.in'de login endpoint'i token döner; bunu sonraki isteklerde `Authorization: Bearer <token>` ile kullanabilirsiniz.

---

## Egzersiz 7: API + UI Kombine Test 🟡
**Açıklama:** API ile bir todo veya post oluşturun. Sonra UI'da sayfayı açıp bu kaydın göründüğünü doğrulayın.

**Beklenen Sonuç:** API ile oluşturulan veri UI'da görünür olmalı.

---

## Egzersiz 8: CRUD Test Suite 🟡
**Açıklama:** Tek bir resource için Create, Read, Update, Delete testlerini aynı `describe` altında toplayın. Sıralı çalışsın: önce Create, sonra Read, Update, en son Delete.

**Beklenen Sonuç:** CRUD akışı uçtan uca test edilmiş olmalı.

---

## Bonus Egzersiz 🔴
**Açıklama:** `request.storageState()` kullanarak API'den aldığınız auth bilgisini bir context'e kaydedin. Bu context ile UI testi çalıştırın (eğer uygulama cookie/session kullanıyorsa).

**Beklenen Sonuç:** API auth ile UI oturumu paylaşılabilmeli (uygulanabilir senaryolarda).
