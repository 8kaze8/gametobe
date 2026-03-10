# JavaScript, TypeScript & Playwright Eğitim Programı

> **Hedef:** Sıfırdan başlayarak JavaScript ve TypeScript dillerini öğrenmek, ardından Playwright ile profesyonel test otomasyonu yazmak.

---

## Eğitim Yapısı

| Bölüm | Ders Sayısı | Tahmini Süre |
|-------|-------------|-------------|
| 01 - JavaScript | 15 Ders | 6-8 Hafta |
| 02 - TypeScript | 12 Ders | 4-6 Hafta |
| 03 - Playwright | 12 Ders | 4-6 Hafta |
| **Toplam** | **39 Ders** | **14-20 Hafta** |

---

## Bölüm 1: JavaScript (01-javascript/)

### Temel Seviye (Ders 1-6)

| # | Ders | Konu |
|---|------|------|
| 01 | Giriş ve Ortam Kurulumu | Node.js kurulumu, VS Code, ilk program, console.log |
| 02 | Değişkenler ve Veri Tipleri | var, let, const, string, number, boolean, null, undefined, typeof |
| 03 | Operatörler | Aritmetik, karşılaştırma, mantıksal, atama, ternary operatör |
| 04 | Koşullu İfadeler | if/else, else if, switch/case, truthy/falsy değerler |
| 05 | Döngüler | for, while, do-while, for...of, for...in, break, continue |
| 06 | Fonksiyonlar | Function declaration, expression, arrow functions, parametreler, return, scope |

### Orta Seviye (Ders 7-11)

| # | Ders | Konu |
|---|------|------|
| 07 | Diziler (Arrays) | Dizi oluşturma, CRUD, map, filter, reduce, find, some, every, sort, spread |
| 08 | Nesneler (Objects) | Nesne oluşturma, erişim, Object.keys/values/entries, destructuring, spread |
| 09 | String Metotları ve Regex | String metotları, template literals, RegExp temelleri |
| 10 | Hata Yönetimi | try/catch/finally, throw, Error türleri, custom error |
| 11 | DOM Manipülasyonu | querySelector, event listener, DOM CRUD, event delegation |

### İleri Seviye (Ders 12-15)

| # | Ders | Konu |
|---|------|------|
| 12 | Asenkron JavaScript | Callback, Promise, async/await, Promise.all, fetch API |
| 13 | Modüller ve Paket Yönetimi | ES Modules, CommonJS, npm, package.json, node_modules |
| 14 | OOP (Nesne Yönelimli Programlama) | Class, constructor, inheritance, encapsulation, polymorphism, static |
| 15 | İleri Konular ve Pratik Proje | Closure, hoisting, event loop, WeakMap/WeakSet, Symbol, Iterator, Generator |

---

## Bölüm 2: TypeScript (02-typescript/)

### Temel Seviye (Ders 1-4)

| # | Ders | Konu |
|---|------|------|
| 01 | TypeScript Giriş ve Kurulum | TypeScript nedir, tsc kurulumu, tsconfig.json, ilk .ts dosyası |
| 02 | Temel Tipler | string, number, boolean, any, unknown, void, never, null, undefined |
| 03 | Tip Tanımlamaları | Type alias, union types, intersection types, literal types, type assertion |
| 04 | Interface ve Type Farkları | Interface tanımlama, extend, implements, interface vs type |

### Orta Seviye (Ders 5-8)

| # | Ders | Konu |
|---|------|------|
| 05 | Fonksiyon Tipleri | Parametre tipleri, return tipleri, optional/default params, overload, rest params |
| 06 | Generics | Generic fonksiyonlar, generic interface, generic class, constraints |
| 07 | Enum ve Tuple | Numeric enum, string enum, const enum, tuple tanımlama ve kullanım |
| 08 | Class ve OOP | Class tipleri, access modifiers, abstract class, interface implement |

### İleri Seviye (Ders 9-12)

| # | Ders | Konu |
|---|------|------|
| 09 | Utility Types | Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, ReturnType |
| 10 | Type Narrowing ve Guards | typeof, instanceof, in operator, discriminated unions, custom type guard |
| 11 | Mapped ve Conditional Types | Mapped types, conditional types, infer, template literal types |
| 12 | Modüller, Namespace ve Deklarasyonlar | ES modules ile TS, namespace, declaration files (.d.ts), @types |

---

## Bölüm 3: Playwright (03-playwright/)

### Temel Seviye (Ders 1-4)

| # | Ders | Konu |
|---|------|------|
| 01 | Playwright Giriş ve Kurulum | Playwright nedir, kurulum, proje yapısı, ilk test, test runner |
| 02 | Locator ve Selector Stratejileri | getByRole, getByText, getByLabel, CSS, XPath, locator chaining |
| 03 | Sayfa Etkileşimleri | click, fill, type, check, selectOption, hover, drag-drop, keyboard/mouse |
| 04 | Assertion (Doğrulama) | expect, toBeVisible, toHaveText, toHaveURL, toHaveCount, soft assertions |

### Orta Seviye (Ders 5-8)

| # | Ders | Konu |
|---|------|------|
| 05 | Bekleme Mekanizmaları | Auto-waiting, waitForSelector, waitForURL, waitForResponse, timeout |
| 06 | Page Object Model (POM) | POM pattern, page class oluşturma, fixture entegrasyonu |
| 07 | Test Organizasyonu | describe, test.only, test.skip, annotations, tags, parametrize, gruplandırma |
| 08 | API Testing | APIRequestContext, GET/POST/PUT/DELETE, response validation, API + UI test |

### İleri Seviye (Ders 9-12)

| # | Ders | Konu |
|---|------|------|
| 09 | İleri Düzey Özellikler | iframe, shadow DOM, file upload/download, dialog, multiple tabs, storageState |
| 10 | Visual Testing ve Raporlama | Screenshot comparison, video recording, trace viewer, HTML reporter, Allure |
| 11 | Network Mocking ve Intercepting | route, fulfill, abort, HAR dosyaları, mock API responses |
| 12 | CI/CD Entegrasyonu ve Best Practices | GitHub Actions, Docker, parallel execution, retry, flaky test, best practices |

---

## Klasör Yapısı

```
js-ts-lessons/
├── mufredat.md                    # Bu dosya - Ders programı
├── 01-javascript/
│   ├── dersler/
│   │   ├── 01-giris-ve-kurulum.md
│   │   ├── 02-degiskenler-ve-veri-tipleri.md
│   │   ├── ...
│   │   └── 15-ileri-konular.md
│   └── odevler/
│       ├── 01-giris-ve-kurulum-odev.md
│       ├── ...
│       └── 15-ileri-konular-odev.md
├── 02-typescript/
│   ├── dersler/
│   │   ├── 01-giris-ve-kurulum.md
│   │   ├── ...
│   │   └── 12-moduller-ve-deklarasyonlar.md
│   └── odevler/
│       ├── 01-giris-ve-kurulum-odev.md
│       ├── ...
│       └── 12-moduller-ve-deklarasyonlar-odev.md
└── 03-playwright/
    ├── dersler/
    │   ├── 01-giris-ve-kurulum.md
    │   ├── ...
    │   └── 12-ci-cd-ve-best-practices.md
    └── odevler/
        ├── 01-giris-ve-kurulum-odev.md
        ├── ...
        └── 12-ci-cd-ve-best-practices-odev.md
```

---

## Nasıl Çalışmalısın?

1. **Her dersi sırayla oku** - Dersler birbirine bağlıdır, atlamadan ilerle
2. **Kod örneklerini elle yaz** - Kopyala/yapıştır yapma, kendin yaz
3. **Ödevleri mutlaka yap** - Her dersin sonunda ödev dosyası var
4. **Takıldığında geri dön** - Anlamadığın konuyu tekrar oku
5. **Playwright'a geçmeden önce** JS ve TS bölümlerini tamamla
