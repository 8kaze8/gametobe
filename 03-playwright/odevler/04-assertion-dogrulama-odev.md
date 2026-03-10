# Ders 4 - Assertion Ödevleri

Bu ödevler Playwright assertion'ları ve doğrulama tekniklerini pekiştirmenizi hedefler.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: toBeVisible Kullanımı 🟢
**Açıklama:** TodoMVC'ye gidip yeni todo ekleme input'unun görünür olduğunu `expect(locator).toBeVisible()` ile doğrulayın.

**Beklenen Sonuç:** Input elementinin visible olduğu assert edilmiş olmalı.

---

## Egzersiz 2: toHaveText ile Metin Kontrolü 🟢
**Açıklama:** TodoMVC'de bir todo ekleyin. Liste elemanlarında eklediğiniz metnin `toHaveText()` ile göründüğünü doğrulayın.

**Beklenen Sonuç:** Todo metni `toHaveText()` veya `toContainText()` ile assert edilmiş olmalı.

---

## Egzersiz 3: toHaveURL ile URL Kontrolü 🟢
**Açıklama:** TodoMVC'de "Active" veya "Completed" filtresine tıklayın. `expect(page).toHaveURL(/.../)` ile URL'nin doğru olduğunu kontrol edin.

**Beklenen Sonuç:** Filtre URL'i regex veya string ile doğrulanmış olmalı.

---

## Egzersiz 4: toHaveValue ile Input Değeri 🟢
**Açıklama:** Bir input alanına değer yazın. `toHaveValue()` ile yazılan değerin doğru olduğunu assert edin.

**Beklenen Sonuç:** Input değeri assert edilmiş olmalı.

---

## Egzersiz 5: toHaveCount ile Liste Sayısı 🟢
**Açıklama:** TodoMVC'de 3 todo ekleyin. Todo listesi locator'ının `toHaveCount(3)` ile 3 eleman içerdiğini doğrulayın.

**Beklenen Sonuç:** Liste sayısı assert edilmiş olmalı.

---

## Egzersiz 6: toHaveAttribute ile Attribute Kontrolü 🟡
**Açıklama:** Bir elementte `class`, `href`, `data-*` veya başka bir attribute'un varlığını ve değerini `toHaveAttribute()` ile kontrol edin.

**Beklenen Sonuç:** En az bir attribute assert edilmiş olmalı.

---

## Egzersiz 7: Soft Assertion Kullanımı 🟡
**Açıklama:** Aynı test içinde birden fazla assertion yapın. `expect.soft()` kullanarak bir tanesi başarısız olsa bile diğerlerinin çalıştığını gözlemleyin. Sonunda `expect.assertions()` veya tüm soft assertion sonuçlarını raporlayın.

**Beklenen Sonuç:** Soft assertion ile tüm kontroller yapılmış, başarısız olanlar raporlanmış olmalı.

💡 **İpucu:** Kasıtlı yanlış bir assert ekleyip soft'un davranışını inceleyebilirsiniz.

---

## Egzersiz 8: not Modifier ile Olumsuz Kontrol 🟡
**Açıklama:** TodoMVC'de bir todo'yu tamamlayın. "Active" filtresine tıklayın. Tamamlanan todo'nun listede görünmediğini `expect(...).not.toBeVisible()` veya `not.toHaveCount()` ile doğrulayın.

**Beklenen Sonuç:** Olumsuz durum (element görünmemeli, sayı eşit olmamalı vb.) assert edilmiş olmalı.

---

## Bonus Egzersiz 🟡
**Açıklama:** `toHaveCSS()` kullanarak bir elementin CSS özelliğini kontrol edin (örn. rengi, font-size). TodoMVC'de tamamlanan todo'nun `text-decoration` veya `opacity` değeri farklı olabilir.

**Beklenen Sonuç:** En az bir CSS property assert edilmiş olmalı.
