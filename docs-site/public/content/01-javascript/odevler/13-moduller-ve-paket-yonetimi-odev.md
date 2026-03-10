# Ders 13 - Modüller ve Paket Yönetimi Ödevleri

Bu ödev dosyası, ES modülleri (import/export), package.json ve npm kullanımı konusunu pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Matematik Modülü Oluşturma
**Zorluk:** 🟢 Kolay

`math-utils.js` dosyasında named export ile şu fonksiyonları dışa aktarın: `topla`, `cikar`, `carp`, `bol`, `ussu` (üstel). Ana dosyada `import { topla, carp } from './math-utils.js'` şeklinde kullanın.

**Örnek:** `topla(2, 3)` → `5`, `ussu(2, 3)` → `8`
**Beklenen:** Tüm fonksiyonlar named export ile erişilebilir olmalı

---

### 2. Validator Modülü
**Zorluk:** 🟡 Orta

`validator.js` modülü oluşturun. İçinde `validateEmail`, `validatePhone`, `validateTCKimlik` fonksiyonları olsun. Her biri string alıp boolean dönsün. Regex veya basit kurallar kullanın. Named export ile dışa aktarın.

**Örnek:** `validateEmail("test@mail.com")` → `true`
**Beklenen:** Üç fonksiyon da modülden import edilebilmeli

---

### 3. Default Export ile Logger Sınıfı
**Zorluk:** 🟡 Orta

`logger.js` dosyasında `Logger` sınıfı oluşturun. `log`, `warn`, `error` metotları olsun. Default export ile dışa aktarın. `import Logger from './logger.js'` şeklinde kullanılsın.

**Örnek:** `new Logger().log("Mesaj")` → konsola "[LOG] Mesaj" yazsın
**Beklenen:** Default export ile tek sınıf dışa aktarımı

---

### 4. package.json Oluşturma ve Scripts Tanımlama
**Zorluk:** 🟢 Kolay

Proje dizininde `npm init -y` veya manuel `package.json` oluşturun. `scripts` bölümüne `start`, `test`, `dev` script'leri ekleyin. `npm run start` ile basit bir Node script çalıştırın (örn: `node index.js`).

**Beklenen:** `npm run start` komutu tanımlı script'i çalıştırmalı

---

### 5. npm Paketi ile Tarih Formatlama
**Zorluk:** 🟡 Orta

`dayjs` veya `date-fns` paketini npm ile yükleyin. Kurulu paketi kullanarak mevcut tarihi farklı formatlarda (örn: "DD.MM.YYYY", "YYYY-MM-DD") gösterin. Tarih ekleme/çıkarma işlemleri yapın.

**Örnek:** `dayjs().format("DD.MM.YYYY")` → "10.03.2025"
**Beklenen:** Paket kurulu ve tarih işlemleri çalışıyor olmalı

**💡 İpucu:** `npm install dayjs` veya `npm install date-fns` kullanın. ESM import: `import dayjs from 'dayjs'`

---

### BONUS: Kendi Mini Utility Kütüphanesi
**Zorluk:** 🔴 Zor

Birden fazla modülden oluşan mini kütüphane oluşturun. Örn: `utils/string.js`, `utils/array.js`, `utils/date.js`. Her modülde 2-3 yardımcı fonksiyon olsun. Ana `index.js` dosyasında tüm modülleri `export { ... } from './string.js'` şeklinde birleştirip tek noktadan export edin (barrel pattern).

**Örnek kullanım:** `import { capitalize, unique } from './utils/index.js'`
**Beklenen:** Tüm fonksiyonlar tek index üzerinden import edilebilmeli

**💡 İpucu:** Barrel export: `index.js` içinde her modülden re-export yapın.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] Named export ve default export farkı anlaşıldı mı?
- [ ] import/export sözdizimi doğru kullanılıyor mu?
- [ ] package.json ve npm scripts kullanılabiliyor mu?
- [ ] Harici paket yüklenip kullanılabiliyor mu?
- [ ] Bonus: Barrel export pattern uygulandı mı?
