# Ders 2: Locator ve Selector Stratejileri

## Locator Nedir?

Locator, Playwright'da sayfadaki bir elementi bulmak ve onunla etkileşime geçmek için kullanılan nesnedir. Selenium'daki "selector" kavramından farklı olarak, locator yalnızca bir adres değil—elementle nasıl etkileşime geçileceğini de tanımlar.

Önemli fark: Locator **lazy** çalışır. Yani locator tanımlandığı anda DOM'da arama yapılmaz; `click()`, `fill()` gibi bir aksiyon çağrıldığında element aranır ve bulunur.

```typescript
// Locator tanımlandı - henüz arama yok
const button = page.getByRole('button', { name: 'Gönder' });

// Şimdi tıklama anında element aranacak ve tıklanacak
await button.click();
```

## Playwright'ın Locator Felsefesi (Kullanıcı Odaklı)

Playwright, testlerin **kullanıcının gördüğü gibi** yazılmasını teşvik eder. Kullanıcı "Gönder butonuna tıklar" der, "id='submit-btn' olan div'e tıklar" demez. Bu nedenle:

1. **Önce rol tabanlı seçimler** kullanın (getByRole, getByLabel, getByText)
2. **Son çare olarak** CSS veya XPath kullanın
3. **data-testid** kararlı testler için iyi bir seçenektir

## page.getByRole() - Rol Tabanlı Seçim

ARIA rolüne göre element seçimi. Erişilebilirlik semantiği ile uyumlu, en önerilen yöntemdir.

```typescript
// Buton seçimi
await page.getByRole('button', { name: 'Kaydet' }).click();
await page.getByRole('button', { name: /Kaydet|Submit/ }).click();

// Link seçimi
await page.getByRole('link', { name: 'Ana Sayfa' }).click();

// Başlık seçimi
const heading = page.getByRole('heading', { name: 'Hoş Geldiniz', level: 1 });

// Form elementleri
await page.getByRole('textbox', { name: 'E-posta' }).fill('test@test.com');
await page.getByRole('checkbox', { name: 'Şartları kabul ediyorum' }).check();
await page.getByRole('radio', { name: 'Erkek' }).check();
await page.getByRole('combobox', { name: 'Ülke' }).selectOption('Türkiye');

// Liste öğesi
await page.getByRole('listitem').filter({ hasText: 'Üçüncü' }).click();
```

Yaygın roller: `button`, `link`, `heading`, `textbox`, `checkbox`, `radio`, `combobox`, `listitem`, `img`, `menuitem`, `tab`

## page.getByText() - Metin ile Seçim

Elementin görünür metnine göre seçim. Tam eşleşme veya regex kullanılabilir.

```typescript
// Tam metin
await page.getByText('Giriş Yap').click();

// Alt metin (substring)
await page.getByText('Giriş', { exact: false }).click();

// Regex
await page.getByText(/Hoş geldin, \w+/).click();

// Birden fazla eşleşme - locator daraltılmalı
const list = page.locator('ul.menu');
await list.getByText('Ürünler').click();
```

⚠️ **Dikkat:** `getByText` birden fazla element bulursa hata verir. Daha spesifik locator kullanın.

## page.getByLabel() - Label ile Seçim

Form alanlarında `<label>` elementi ile ilişkili input'ları seçer.

```typescript
// Label metnine göre
await page.getByLabel('Kullanıcı adı').fill('admin');
await page.getByLabel('Şifre').fill('sifre123');

// Label for attribute ile eşleşen
await page.getByLabel(/e-posta/i).fill('test@example.com');
```

💡 **İpucu:** Form testlerinde getByLabel genellikle en iyi seçimdir çünkü label değişirse test de güncellenir—bu doğru davranıştır.

## page.getByPlaceholder() - Placeholder ile Seçim

Placeholder attribute'una göre input seçimi.

```typescript
await page.getByPlaceholder('E-posta adresinizi girin').fill('test@test.com');
await page.getByPlaceholder(/arama/i).fill('Playwright');
```

## page.getByAltText() - Alt Text ile Seçim

Görseller için `alt` attribute'u ile seçim.

```typescript
await page.getByAltText('Sepet ikonu').click();
await page.getByAltText(/ürün görseli/).click();
```

## page.getByTitle() - Title ile Seçim

`title` attribute'una göre seçim (tooltip veya başlık).

```typescript
await page.getByTitle('Kapat').click();
await page.getByTitle(/ayarlar/i).click();
```

## page.getByTestId() - Test ID ile Seçim

`data-testid` attribute'u için özel metod. Kararlı testler için idealdir.

```html
<button data-testid="submit-button">Gönder</button>
```

```typescript
await page.getByTestId('submit-button').click();
```

💡 **İpucu:** UI değişikliklerinden etkilenmeyen testler için data-testid kullanın. Ancak production'da bu attribute'ların kalması gerektiğini unutmayın.

## page.locator() - CSS Selector ile Seçim

CSS selector kullanarak element seçimi. Gerekli olduğunda kullanın.

```typescript
await page.locator('button.primary').click();
await page.locator('#username').fill('admin');
await page.locator('.dropdown > ul li:first-child').click();
await page.locator('[data-cy="submit"]').click();
```

## XPath Kullanımı

XPath kullanımı mümkün ama genellikle önerilmez:

```typescript
await page.locator('xpath=//button[text()="Gönder"]').click();
await page.locator('//form[@id="login"]//input[@type="submit"]').click();
```

⚠️ **Dikkat:** XPath kırılgan olabilir ve DOM değişikliklerinden kolayca etkilenir. Önce diğer locator stratejilerini deneyin.

## Locator Chaining (Locator İçinde Locator)

Bir locator'ı başka bir locator içinde daraltabilirsiniz:

```typescript
// Sidebar içindeki "Ayarlar" linki
await page.locator('.sidebar').getByRole('link', { name: 'Ayarlar' }).click();

// Form içindeki e-posta alanı
const form = page.locator('form#login');
await form.getByLabel('E-posta').fill('test@test.com');
await form.getByLabel('Şifre').fill('123456');
await form.getByRole('button', { name: 'Giriş' }).click();

// Tablo içindeki belirli hücre
await page.locator('table').locator('tr').nth(2).locator('td').nth(1).click();
```

## locator.filter() ile Filtreleme

Locator sonuçlarını filtreler:

```typescript
// Görünür olanlar
await page.getByRole('button').filter({ hasNotText: 'Devre Dışı' }).click();

// Belirli atributa sahip olanlar
await page.locator('li').filter({ has: page.locator('img') }).first().click();
```

## locator.nth(), first(), last()

Liste benzeri elementlerde sıra seçimi:

```typescript
// İlk buton
await page.getByRole('button').first().click();

// Son link
await page.getByRole('link').last().click();

// 3. element (0-indexed)
await page.locator('.item').nth(2).click();

// 2. son element
await page.locator('.item').nth(-2).click();
```

## has ve hasText Filtreleri

```typescript
// Belirli metni içeren
await page.locator('li').filter({ hasText: 'Seçili' }).click();

// Belirli locator içeren
await page.locator('div.card').filter({
  has: page.getByRole('button', { name: 'Satın Al' })
}).click();

// hasNot - içermeyen
await page.locator('tr').filter({ hasNot: page.locator('[data-status="deleted"]') });
```

## Locator Strictness (Strict Mode)

Playwright strict mode'dadır: Bir locator birden fazla element bulursa **hata verir**.

```typescript
// Bu 2+ buton bulursa hata verir
await page.getByRole('button').click(); // Error: strict mode violation

// Çözüm: daha spesifik olun
await page.getByRole('button', { name: 'Gönder' }).click();
await page.locator('.modal').getByRole('button').click();
await page.getByRole('button').first().click();
```

## Hangi Locator Stratejisini Ne Zaman Kullanmalı?

| Durum | Önerilen Locator |
|-------|------------------|
| Buton/Link tıklama | `getByRole('button', { name: '...' })` |
| Form alanı doldurma | `getByLabel('...')` veya `getByPlaceholder('...')` |
| Görsel tıklama | `getByAltText('...')` |
| Kararlı test (UI değişebilir) | `getByTestId('...')` |
| Liste/Grid'de sıra | `locator().nth()` veya `first()`, `last()` |
| Dinamik içerik | `getByText(/regex/)` |
| Kompleks hiyerarşi | `locator().filter()` veya chaining |

## Best Practices

1. **Kullanıcı perspektifi**: Kullanıcı "Gönder butonuna tıklar" - getByRole kullanın
2. **Unik olun**: Birden fazla eşleşme yerine spesifik locator yazın
3. **Resilient testler**: CSS class'ları (`.btn-primary`) yerine semantik locator'lar tercih edin
4. **Test ID**: Değişken UI'da data-testid kullanın
5. **Chaining**: Geniş scope'tan başlayıp daraltın

```typescript
// Kötü
await page.locator('div > div > button.btn.submit').click();

// İyi
await page.getByRole('button', { name: 'Gönder' }).click();

// Form context'i gerekiyorsa
await page.locator('form#login').getByRole('button', { name: 'Giriş' }).click();
```

---

# 📝 Özet

- **Locator** element bulma nesnesidir, lazy evaluation ile çalışır
- **getByRole** en önerilen yöntem—erişilebilirlik ile uyumlu
- **getByLabel**, **getByText**, **getByPlaceholder** form ve metin seçiminde güçlü
- **getByTestId** kararlı testler için ideal
- **locator()** CSS selector ile son çare
- **Chaining** ve **filter()** ile locator'ları daraltın
- **nth()**, **first()**, **last()** liste elemanlarında kullanılır
- **Strict mode** birden fazla eşleşmede hata verir—spesifik olun
- Kullanıcı odaklı, semantik locator'lar yazın
