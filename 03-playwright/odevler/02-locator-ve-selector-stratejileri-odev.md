# Ders 2 - Locator ve Selector Stratejileri Ödevleri

Bu ödevler Playwright'ın locator stratejilerini ve element bulma tekniklerini pekiştirmenizi sağlar.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: getByRole ile Element Bulma 🟢
**Açıklama:** TodoMVC sitesinde input alanını `getByRole` kullanarak bulun. "placeholder" veya "text" ile arama yapın. Input'a "Yeni görev" yazıp blur edin.

**Beklenen Sonuç:** Input bulunup doldurulmalı. `getByRole('textbox', { name: /.../ })` veya benzeri kullanılmış olmalı.

---

## Egzersiz 2: getByText ile Tıklanabilir Element 🟢
**Açıklama:** TodoMVC'de "All", "Active", "Completed" filtre linklerini `getByText` ile bulup her birine tıklayın. Her tıklamada URL veya görünür durum değişmeli.

**Beklenen Sonuç:** Üç filtre de sırayla tıklanmalı ve test geçmeli.

---

## Egzersiz 3: getByLabel ile Form Elemanı 🟢
**Açıklama:** https://the-internet.herokuapp.com/login sayfasına gidin. `getByLabel` kullanarak "Username" ve "Password" alanlarını bulup doldurun.

**Beklenen Sonuç:** Label'lara göre input'lar bulunup doldurulmalı. `getByLabel('Username')` gibi kullanım yapılmış olmalı.

---

## Egzersiz 4: getByTestId Kullanımı 🟡
**Açıklama:** TodoMVC'de `data-testid` attribute'u olan elementleri bulun. Eğer yoksa, kendi demo bir HTML sayfası oluşturup `data-testid` ile element ekleyin ve bu elemente Playwright ile erişin.

**Beklenen Sonuç:** `getByTestId('...')` kullanılarak element bulunup etkileşim yapılmalı.

💡 **İpucu:** Playwright'ın built-in test sayfası veya statik HTML'de `data-testid` ekleyebilirsiniz.

---

## Egzersiz 5: CSS Selector ile Element Bulma 🟡
**Açıklama:** TodoMVC'de sadece CSS selector kullanarak (`.todo-list li`, `input.new-todo` vb.) todo ekleyip liste elemanlarını sayın.

**Beklenen Sonuç:** CSS selector'lar ile en az 2 farklı element bulunmuş olmalı. Liste sayısı doğrulanmalı.

---

## Egzersiz 6: Locator Chaining 🟡
**Açıklama:** Bir todo ekleyin, sonra `locator.filter()`, `locator.first()`, `locator.last()` veya `locator.nth()` kullanarak belirli bir todo'ya tıklayın (ör. tamamlandı işareti).

**Beklenen Sonuç:** Chaining ile hedeflenen tek bir element seçilip işlem yapılmalı.

---

## Egzersiz 7: filter() ile Filtreleme 🟡
**Açıklama:** Birden fazla todo ekleyin. `filter({ hasText: '...' })` veya `filter({ has: locator })` kullanarak sadece belirli metni içeren todoları bulup işaretleyin.

**Beklenen Sonuç:** Filtrelenmiş locator ile sadece eşleşen elementlere erişim sağlanmalı.

---

## Egzersiz 8: Demo Sitede Karışık Strateji 🟡
**Açıklama:** https://the-internet.herokuapp.com üzerinde "Dropdown", "Checkboxes", "Inputs" gibi farklı sayfaları gezin. Her sayfada farklı bir locator stratejisi kullanın (getByRole, getByLabel, getByText, CSS).

**Beklenen Sonuç:** En az 3 farklı sayfada en az 3 farklı locator tipi kullanılmış olmalı.

---

## Bonus Egzersiz 🟡
**Açıklama:** TodoMVC'de "Double-click to edit" özelliğini kullanarak bir todo'nun metnini düzenleyin. Gerekli locator'ları bulup `dblclick()` ile düzenleme moduna geçin.

**Beklenen Sonuç:** Çift tıklama ile todo metni değiştirilmiş olmalı.
