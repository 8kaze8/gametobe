export interface Lesson {
  id: string
  title: string
  file: string
}

export interface Section {
  id: string
  title: string
  icon: string
  color: string
  lessons: Lesson[]
  exercises: Lesson[]
}

export const sections: Section[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: 'JS',
    color: '#f7df1e',
    lessons: [
      { id: 'js-01', title: '01 - Giriş ve Kurulum', file: '01-javascript/dersler/01-giris-ve-kurulum.md' },
      { id: 'js-02', title: '02 - Değişkenler ve Veri Tipleri', file: '01-javascript/dersler/02-degiskenler-ve-veri-tipleri.md' },
      { id: 'js-03', title: '03 - Operatörler', file: '01-javascript/dersler/03-operatorler.md' },
      { id: 'js-04', title: '04 - Koşullu İfadeler', file: '01-javascript/dersler/04-kosullu-ifadeler.md' },
      { id: 'js-05', title: '05 - Döngüler', file: '01-javascript/dersler/05-donguler.md' },
      { id: 'js-06', title: '06 - Fonksiyonlar', file: '01-javascript/dersler/06-fonksiyonlar.md' },
      { id: 'js-07', title: '07 - Diziler (Arrays)', file: '01-javascript/dersler/07-diziler-arrays.md' },
      { id: 'js-08', title: '08 - Nesneler (Objects)', file: '01-javascript/dersler/08-nesneler-objects.md' },
      { id: 'js-09', title: '09 - String Metotları ve Regex', file: '01-javascript/dersler/09-string-metotlari-ve-regex.md' },
      { id: 'js-10', title: '10 - Hata Yönetimi', file: '01-javascript/dersler/10-hata-yonetimi.md' },
      { id: 'js-11', title: '11 - DOM Manipülasyonu', file: '01-javascript/dersler/11-dom-manipulasyonu.md' },
      { id: 'js-12', title: '12 - Asenkron JavaScript', file: '01-javascript/dersler/12-asenkron-javascript.md' },
      { id: 'js-13', title: '13 - Modüller ve Paket Yönetimi', file: '01-javascript/dersler/13-moduller-ve-paket-yonetimi.md' },
      { id: 'js-14', title: '14 - OOP', file: '01-javascript/dersler/14-oop-nesne-yonelimli-programlama.md' },
      { id: 'js-15', title: '15 - İleri Konular', file: '01-javascript/dersler/15-ileri-konular.md' },
    ],
    exercises: [
      { id: 'js-hw-01', title: '01 - Giriş Ödevleri', file: '01-javascript/odevler/01-giris-ve-kurulum-odev.md' },
      { id: 'js-hw-02', title: '02 - Değişkenler Ödevleri', file: '01-javascript/odevler/02-degiskenler-ve-veri-tipleri-odev.md' },
      { id: 'js-hw-03', title: '03 - Operatörler Ödevleri', file: '01-javascript/odevler/03-operatorler-odev.md' },
      { id: 'js-hw-04', title: '04 - Koşullar Ödevleri', file: '01-javascript/odevler/04-kosullu-ifadeler-odev.md' },
      { id: 'js-hw-05', title: '05 - Döngüler Ödevleri', file: '01-javascript/odevler/05-donguler-odev.md' },
      { id: 'js-hw-06', title: '06 - Fonksiyonlar Ödevleri', file: '01-javascript/odevler/06-fonksiyonlar-odev.md' },
      { id: 'js-hw-07', title: '07 - Diziler Ödevleri', file: '01-javascript/odevler/07-diziler-arrays-odev.md' },
      { id: 'js-hw-08', title: '08 - Nesneler Ödevleri', file: '01-javascript/odevler/08-nesneler-objects-odev.md' },
      { id: 'js-hw-09', title: '09 - String/Regex Ödevleri', file: '01-javascript/odevler/09-string-metotlari-ve-regex-odev.md' },
      { id: 'js-hw-10', title: '10 - Hata Yönetimi Ödevleri', file: '01-javascript/odevler/10-hata-yonetimi-odev.md' },
      { id: 'js-hw-11', title: '11 - DOM Ödevleri', file: '01-javascript/odevler/11-dom-manipulasyonu-odev.md' },
      { id: 'js-hw-12', title: '12 - Asenkron Ödevleri', file: '01-javascript/odevler/12-asenkron-javascript-odev.md' },
      { id: 'js-hw-13', title: '13 - Modüller Ödevleri', file: '01-javascript/odevler/13-moduller-ve-paket-yonetimi-odev.md' },
      { id: 'js-hw-14', title: '14 - OOP Ödevleri', file: '01-javascript/odevler/14-oop-nesne-yonelimli-programlama-odev.md' },
      { id: 'js-hw-15', title: '15 - İleri Konular Ödevleri', file: '01-javascript/odevler/15-ileri-konular-odev.md' },
    ],
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    icon: 'TS',
    color: '#3178c6',
    lessons: [
      { id: 'ts-01', title: '01 - Giriş ve Kurulum', file: '02-typescript/dersler/01-giris-ve-kurulum.md' },
      { id: 'ts-02', title: '02 - Temel Tipler', file: '02-typescript/dersler/02-temel-tipler.md' },
      { id: 'ts-03', title: '03 - Tip Tanımlamaları', file: '02-typescript/dersler/03-tip-tanimlamalari.md' },
      { id: 'ts-04', title: '04 - Interface ve Type', file: '02-typescript/dersler/04-interface-ve-type-farklari.md' },
      { id: 'ts-05', title: '05 - Fonksiyon Tipleri', file: '02-typescript/dersler/05-fonksiyon-tipleri.md' },
      { id: 'ts-06', title: '06 - Generics', file: '02-typescript/dersler/06-generics.md' },
      { id: 'ts-07', title: '07 - Enum ve Tuple', file: '02-typescript/dersler/07-enum-ve-tuple.md' },
      { id: 'ts-08', title: '08 - Class ve OOP', file: '02-typescript/dersler/08-class-ve-oop.md' },
      { id: 'ts-09', title: '09 - Utility Types', file: '02-typescript/dersler/09-utility-types.md' },
      { id: 'ts-10', title: '10 - Type Narrowing', file: '02-typescript/dersler/10-type-narrowing-ve-guards.md' },
      { id: 'ts-11', title: '11 - Mapped & Conditional', file: '02-typescript/dersler/11-mapped-ve-conditional-types.md' },
      { id: 'ts-12', title: '12 - Modüller ve Deklarasyonlar', file: '02-typescript/dersler/12-moduller-ve-deklarasyonlar.md' },
    ],
    exercises: [
      { id: 'ts-hw-01', title: '01 - Giriş Ödevleri', file: '02-typescript/odevler/01-giris-ve-kurulum-odev.md' },
      { id: 'ts-hw-02', title: '02 - Temel Tipler Ödevleri', file: '02-typescript/odevler/02-temel-tipler-odev.md' },
      { id: 'ts-hw-03', title: '03 - Tip Tanımları Ödevleri', file: '02-typescript/odevler/03-tip-tanimlamalari-odev.md' },
      { id: 'ts-hw-04', title: '04 - Interface Ödevleri', file: '02-typescript/odevler/04-interface-ve-type-farklari-odev.md' },
      { id: 'ts-hw-05', title: '05 - Fonksiyon Tipleri Ödevleri', file: '02-typescript/odevler/05-fonksiyon-tipleri-odev.md' },
      { id: 'ts-hw-06', title: '06 - Generics Ödevleri', file: '02-typescript/odevler/06-generics-odev.md' },
      { id: 'ts-hw-07', title: '07 - Enum/Tuple Ödevleri', file: '02-typescript/odevler/07-enum-ve-tuple-odev.md' },
      { id: 'ts-hw-08', title: '08 - Class/OOP Ödevleri', file: '02-typescript/odevler/08-class-ve-oop-odev.md' },
      { id: 'ts-hw-09', title: '09 - Utility Types Ödevleri', file: '02-typescript/odevler/09-utility-types-odev.md' },
      { id: 'ts-hw-10', title: '10 - Type Narrowing Ödevleri', file: '02-typescript/odevler/10-type-narrowing-ve-guards-odev.md' },
      { id: 'ts-hw-11', title: '11 - Mapped Types Ödevleri', file: '02-typescript/odevler/11-mapped-ve-conditional-types-odev.md' },
      { id: 'ts-hw-12', title: '12 - Modüller Ödevleri', file: '02-typescript/odevler/12-moduller-ve-deklarasyonlar-odev.md' },
    ],
  },
  {
    id: 'playwright',
    title: 'Playwright',
    icon: 'PW',
    color: '#2ead33',
    lessons: [
      { id: 'pw-01', title: '01 - Giriş ve Kurulum', file: '03-playwright/dersler/01-giris-ve-kurulum.md' },
      { id: 'pw-02', title: '02 - Locator Stratejileri', file: '03-playwright/dersler/02-locator-ve-selector-stratejileri.md' },
      { id: 'pw-03', title: '03 - Sayfa Etkileşimleri', file: '03-playwright/dersler/03-sayfa-etkilesimleri.md' },
      { id: 'pw-04', title: '04 - Assertion (Doğrulama)', file: '03-playwright/dersler/04-assertion-dogrulama.md' },
      { id: 'pw-05', title: '05 - Bekleme Mekanizmaları', file: '03-playwright/dersler/05-bekleme-mekanizmalari.md' },
      { id: 'pw-06', title: '06 - Page Object Model', file: '03-playwright/dersler/06-page-object-model.md' },
      { id: 'pw-07', title: '07 - Test Organizasyonu', file: '03-playwright/dersler/07-test-organizasyonu.md' },
      { id: 'pw-08', title: '08 - API Testing', file: '03-playwright/dersler/08-api-testing.md' },
      { id: 'pw-09', title: '09 - İleri Düzey Özellikler', file: '03-playwright/dersler/09-ileri-duzey-ozellikler.md' },
      { id: 'pw-10', title: '10 - Visual Testing', file: '03-playwright/dersler/10-visual-testing-ve-raporlama.md' },
      { id: 'pw-11', title: '11 - Network Mocking', file: '03-playwright/dersler/11-network-mocking-ve-intercepting.md' },
      { id: 'pw-12', title: '12 - CI/CD ve Best Practices', file: '03-playwright/dersler/12-ci-cd-ve-best-practices.md' },
    ],
    exercises: [
      { id: 'pw-hw-01', title: '01 - Giriş Ödevleri', file: '03-playwright/odevler/01-giris-ve-kurulum-odev.md' },
      { id: 'pw-hw-02', title: '02 - Locator Ödevleri', file: '03-playwright/odevler/02-locator-ve-selector-stratejileri-odev.md' },
      { id: 'pw-hw-03', title: '03 - Etkileşim Ödevleri', file: '03-playwright/odevler/03-sayfa-etkilesimleri-odev.md' },
      { id: 'pw-hw-04', title: '04 - Assertion Ödevleri', file: '03-playwright/odevler/04-assertion-dogrulama-odev.md' },
      { id: 'pw-hw-05', title: '05 - Bekleme Ödevleri', file: '03-playwright/odevler/05-bekleme-mekanizmalari-odev.md' },
      { id: 'pw-hw-06', title: '06 - POM Ödevleri', file: '03-playwright/odevler/06-page-object-model-odev.md' },
      { id: 'pw-hw-07', title: '07 - Organizasyon Ödevleri', file: '03-playwright/odevler/07-test-organizasyonu-odev.md' },
      { id: 'pw-hw-08', title: '08 - API Testing Ödevleri', file: '03-playwright/odevler/08-api-testing-odev.md' },
      { id: 'pw-hw-09', title: '09 - İleri Düzey Ödevleri', file: '03-playwright/odevler/09-ileri-duzey-ozellikler-odev.md' },
      { id: 'pw-hw-10', title: '10 - Visual Testing Ödevleri', file: '03-playwright/odevler/10-visual-testing-ve-raporlama-odev.md' },
      { id: 'pw-hw-11', title: '11 - Network Ödevleri', file: '03-playwright/odevler/11-network-mocking-ve-intercepting-odev.md' },
      { id: 'pw-hw-12', title: '12 - CI/CD Ödevleri', file: '03-playwright/odevler/12-ci-cd-ve-best-practices-odev.md' },
    ],
  },
]
