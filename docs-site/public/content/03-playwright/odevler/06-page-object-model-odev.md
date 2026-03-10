# Ders 6 - Page Object Model Ödevleri

Bu ödevler Page Object Model (POM) desenini ve fixture entegrasyonunu pratik etmenizi hedefler.

**Demo Siteler:** https://demo.playwright.dev/todomvc | https://the-internet.herokuapp.com

---

## Egzersiz 1: LoginPage Sınıfı 🟢
**Açıklama:** https://the-internet.herokuapp.com/login için `LoginPage` class'ı oluşturun. Metotlar: `goto()`, `login(username, password)`, `getErrorMessage()`. Locator'lar sınıf içinde tanımlı olsun.

**Beklenen Sonuç:** Login sayfasına ait tüm locator ve temel aksiyonlar sınıf içinde olmalı. Test bu sınıfı kullanarak login yapabilmeli.

---

## Egzersiz 2: HomePage Sınıfı 🟢
**Açıklama:** Login sonrası açılan "Secure Area" sayfası için `HomePage` (veya `SecurePage`) class'ı oluşturun. `logout()`, `getWelcomeText()` gibi metotlar ekleyin.

**Beklenen Sonuç:** Logout ve welcome mesajı gibi işlemler sınıf üzerinden yapılabilmeli.

---

## Egzersiz 3: Component Object Oluşturma 🟡
**Açıklama:** TodoMVC için `TodoList` veya `TodoItem` gibi bir component sınıfı oluşturun. Todo ekleme, liste elemanı alma, tamamlama gibi metotlar içersin.

**Beklenen Sonuç:** Tekrarlayan UI blokları component olarak modülize edilmiş olmalı.

---

## Egzersiz 4: Fixture Entegrasyonu 🟡
**Açıklama:** `@playwright/test` fixture'ını extend ederek `LoginPage` ve `HomePage`'i otomatik inject eden bir `test` fixture'ı oluşturun. Test içinde `test.loginPage` ile erişilebilsin.

**Beklenen Sonuç:** `test.extend()` ile custom fixture tanımlanmış, testler bu fixture ile Page Object'lere erişebilmeli.

---

## Egzersiz 5: POM ile Login Flow Testi 🟡
**Açıklama:** `LoginPage` ve `HomePage` kullanarak tam login → welcome kontrol → logout akışını test edin.

**Beklenen Sonuç:** Tüm akış tek testte, Page Object'ler üzerinden yürütülmeli.

---

## Egzersiz 6: POM ile E-ticaret Test Suite Taslağı 🟡
**Açıklama:** TodoMVC'yi basit bir "e-ticaret" gibi düşünün. `TodoPage`, `TodoList`, `FilterBar` gibi sınıflar tanımlayın. En az 2 farklı senaryoyu (örn. todo ekleme + filtreleme) bu yapı ile test edin.

**Beklenen Sonuç:** Modüler Page/Component yapısı ile en az 2 senaryo çalışır olmalı.

---

## Bonus Egzersiz 🔴
**Açıklama:** Base bir `BasePage` sınıfı oluşturun. `LoginPage` ve `HomePage` bu sınıftan türesin. `BasePage`'de ortak metotlar (örn. `waitForPageLoad`) tanımlayın.

**Beklenen Sonuç:** Inheritance ile kod tekrarı azaltılmış olmalı.
