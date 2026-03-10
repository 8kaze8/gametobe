# Ders 3 - Sayfa Etkileşimleri Ödevleri

Bu ödevler form doldurma, checkbox, dropdown, klavye etkileşimleri ve dosya yükleme gibi sayfa etkileşimlerini pratik etmenizi sağlar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: Form Doldurma 🟢
**Açıklama:** https://the-internet.herokuapp.com/login sayfasında username "tomsmith", password "SuperSecretPassword!" ile formu doldurup "Login" butonuna tıklayın.

**Beklenen Sonuç:** Başarılı giriş sonrası "Welcome" veya "Secure Area" mesajı görünmeli.

---

## Egzersiz 2: Checkbox Etkileşimi 🟢
**Açıklama:** https://the-internet.herokuapp.com/checkboxes sayfasına gidin. Her iki checkbox'ı da kontrol edin, sonra ilkini işaretleyip ikincisini kaldırın.

**Beklenen Sonuç:** Checkbox durumları değişmiş olmalı. `check()` ve `uncheck()` kullanılmalı.

---

## Egzersiz 3: Radio Button Seçimi 🟢
**Açıklama:** Demo bir sayfa veya the-internet'te radio button içeren bir bölüm bulun. Bir radio seçip seçimin doğru olduğunu assert edin.

**Beklenen Sonuç:** Radio button seçimi yapılmış ve doğrulanmış olmalı.

---

## Egzersiz 4: Dropdown (Select) Etkileşimi 🟢
**Açıklama:** https://the-internet.herokuapp.com/dropdown sayfasında dropdown'dan "Option 2" seçin ve seçimin doğru olduğunu doğrulayın.

**Beklenen Sonuç:** `selectOption()` ile Option 2 seçilmiş olmalı.

---

## Egzersiz 5: Klavye Etkileşimi 🟡
**Açıklama:** TodoMVC'de bir todo ekleyin. `keyboard.press('Enter')` ile ekleyin. Başka bir todo'da `keyboard.press('Backspace')` veya benzeri tuşla silme işlemi yapın.

**Beklenen Sonuç:** Enter ile todo eklenmeli, klavye kısayolu ile silme/temizleme yapılmalı.

---

## Egzersiz 6: Dosya Yükleme 🟡
**Açıklama:** https://the-internet.herokuapp.com/upload sayfasına gidin. `setInputFiles()` kullanarak boş veya küçük bir test dosyası yükleyin.

**Beklenen Sonuç:** "File Uploaded!" benzeri başarı mesajı görünmeli.

💡 **İpucu:** `path.join(__dirname, 'fixtures', 'test.txt')` ile test dosyası oluşturup kullanabilirsiniz.

---

## Egzersiz 7: Tam Login Senaryosu 🟡
**Açıklama:** the-internet login sayfasında başarılı login akışını test edin: form doldurma, submit, logout butonuna tıklama, tekrar login sayfasına dönüş.

**Beklenen Sonuç:** Login → Logout → Login sayfasına geri dönüş tamamlanmalı.

---

## Egzersiz 8: Arama Senaryosu 🟡
**Açıklama:** TodoMVC'de birden fazla todo ekleyin. Arama/filtre alanı varsa kullanın; yoksa "Active" filtresine tıklayıp sadece tamamlanmamış todoları listeleyin. Sayıyı doğrulayın.

**Beklenen Sonuç:** Filtreleme veya arama ile liste daraltılmalı, sayı assert edilmiş olmalı.

---

## Bonus Egzersiz 🟡
**Açıklama:** TodoMVC'de `fill()` yerine `type()` veya `pressSequentially()` kullanarak yavaş yazma simülasyonu yapın. Bir todo ekleyin.

**Beklenen Sonuç:** Klavye ile karakter karakter yazılmış todo eklenmeli.
