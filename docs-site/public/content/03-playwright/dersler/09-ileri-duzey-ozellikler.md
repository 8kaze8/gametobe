# Ders 9: İleri Düzey Özellikler

## iframe İçindeki Elementlere Erişim

Sayfa içinde gömülü iframe'lerdeki elementlere erişmek için önce iframe locator'ını kullanıp, sonra içindeki elementleri seçersiniz.

```typescript
import { test, expect } from '@playwright/test';

test('iframe içindeki butona tıkla', async ({ page }) => {
  await page.goto('/embedded-form');

  const iframe = page.frameLocator('iframe#payment-form');
  await iframe.getByLabel('Kart Numarası').fill('4111111111111111');
  await iframe.getByLabel('Son Kullanma').fill('12/28');
  await iframe.getByRole('button', { name: 'Öde' }).click();

  await expect(iframe.getByText('Ödeme başarılı')).toBeVisible();
});
```

İsim veya src ile iframe bulma:

```typescript
const iframe = page.frameLocator('iframe[src*="payment"]');
// veya
const iframe = page.frameLocator('iframe[name="payment-iframe"]');
```

`page.frame()` ile Frame objesi (daha düşük seviye):

```typescript
const frame = page.frame({ name: 'payment' });
if (frame) {
  await frame.click('button.submit');
}
```

⚠️ **Dikkat:** iframe henüz yüklenmemişse locator başarısız olabilir. Playwright auto-wait yapar ama `waitForSelector` ile iframe'in hazır olmasını bekleyebilirsiniz.

## Shadow DOM Erişimi

Shadow DOM içindeki elementlere doğrudan CSS selector veya `locator` ile erişilir. Playwright otomatik olarak shadow boundary'leri geçer.

```typescript
test('shadow DOM elementi', async ({ page }) => {
  await page.goto('/web-components');

  // Shadow root içindeki element - ::part veya >>> kullanımı
  const host = page.locator('custom-component');
  const shadowButton = host.locator('button');
  await shadowButton.click();

  // veya pierce ile
  const inner = page.locator('custom-component >> button');
  await inner.click();
});
```

`>>` (pierce) kullanımı:

```typescript
// Host element >> shadow içi selector
await page.locator('my-element >> .inner-class').click();
```

💡 **İpucu:** Web Component kütüphaneleri (Lit, Stencil, vb.) kullanıyorsanız `locator` ile doğrudan erişim genelde yeterlidir. Sorun yaşarsanız `evaluate` ile `shadowRoot` üzerinden erişebilirsiniz.

## Dosya Yükleme (File Upload)

### Input type="file" ile

```typescript
test('dosya yükle', async ({ page }) => {
  await page.goto('/upload');

  await page.getByLabel('Dosya seç').setInputFiles({
    name: 'test.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('PDF content...'),
  });

  await expect(page.getByText('Yükleme başarılı')).toBeVisible();
});
```

Gerçek dosyadan:

```typescript
await page.getByLabel('Dosya seç').setInputFiles('./fixtures/test-image.png');
```

Çoklu dosya:

```typescript
await page.getByLabel('Dosya seç').setInputFiles([
  './file1.pdf',
  './file2.pdf',
]);
```

Dosya kaldırma (input'u temizleme):

```typescript
await page.getByLabel('Dosya seç').setInputFiles([]);
```

### Drag & Drop ile yükleme

```typescript
const fileChooserPromise = page.waitForEvent('filechooser');
await page.locator('.drop-zone').dispatchEvent('dragenter', { dataTransfer: await createDataTransfer() });
// veya click ile file chooser aç
await page.locator('.drop-zone').click();
const fileChooser = await fileChooserPromise;
await fileChooser.setFiles('./test-file.pdf');
```

## Dosya İndirme (Download)

İndirme tetiklenip dosyanın kaydedildiğini doğrulama:

```typescript
test('PDF indir', async ({ page }) => {
  const downloadPromise = page.waitForEvent('download');

  await page.goto('/reports');
  await page.getByRole('button', { name: 'PDF İndir' }).click();

  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain('.pdf');

  const path = await download.path();
  expect(path).toBeTruthy();

  const content = await download.createReadStream();
  // content ile doğrulama yapılabilir
});
```

İndirilen dosyayı geçici olarak saklama:

```typescript
const download = await downloadPromise;
const path = await download.saveAs('./downloads/report.pdf');
```

## Dialog (alert, confirm, prompt) Yönetimi

Dialog açıldığında otomatik kabul/red için listener ekleyin:

```typescript
test('confirm dialog', async ({ page }) => {
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toContain('Silmek istediğinize emin misiniz?');
    await dialog.accept();
  });

  await page.goto('/users');
  await page.getByRole('button', { name: 'Sil' }).click();
  await expect(page.getByText('Kayıt silindi')).toBeVisible();
});
```

`dialog.dismiss()` ile iptal:

```typescript
page.on('dialog', (dialog) => dialog.dismiss());
```

Prompt için değer gönderme:

```typescript
page.on('dialog', (dialog) => dialog.accept('Kullanıcı adı'));
```

⚠️ **Dikkat:** Listener'ı tıklamadan önce tanımlayın. Dialog açıldıktan sonra listener eklemek işe yaramaz.

## Çoklu Sekme (Multiple Tabs)

Yeni sekme açıldığında:

```typescript
test('yeni sekme', async ({ page, context }) => {
  const pagePromise = context.waitForEvent('page');

  await page.goto('/');
  await page.getByRole('link', { name: 'Yeni pencerede aç' }).click();

  const newPage = await pagePromise;
  await newPage.waitForLoadState('domcontentloaded');
  await expect(newPage).toHaveURL(/external/);

  await newPage.close();
});
```

Mevcut sekmeler arasında geçiş:

```typescript
const pages = context.pages();
const secondPage = pages[1];
await secondPage.bringToFront();
```

## BrowserContext ve storageState

`BrowserContext` bir tarayıcı oturumunu temsil eder. Cookie, localStorage vb. içerir.

```typescript
test('context ile çalışma', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('/login');
  await page.getByLabel('E-posta').fill('user@test.com');
  await page.getByLabel('Şifre').fill('pass');
  await page.getByRole('button', { name: 'Giriş' }).click();

  await context.storageState({ path: 'auth.json' });
  await context.close();
});
```

Kaydedilen state'i tekrar kullanma:

```typescript
// playwright.config.ts
export default defineConfig({
  use: {
    storageState: 'auth.json',
  },
  projects: [
    { name: 'setup', testMatch: /.*auth.setup.ts/ },
    { name: 'authenticated', use: { storageState: 'auth.json' }, dependencies: ['setup'] },
  ],
});
```

## Auth Tekrar Kullanımı

Login yapıp state'i kaydeden setup testi:

```typescript
// auth.setup.ts
import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('E-posta').fill(process.env.TEST_USER!);
  await page.getByLabel('Şifre').fill(process.env.TEST_PASS!);
  await page.getByRole('button', { name: 'Giriş' }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({ path: 'auth.json' });
});
```

Diğer testler `auth.json` ile başlar, login atlanır.

## Konum, Saat Dilimi, Locale Emülasyonu

```typescript
// playwright.config.ts veya test.use
use: {
  locale: 'tr-TR',
  timezoneId: 'Europe/Istanbul',
  geolocation: { longitude: 28.9784, latitude: 41.0082 },
  permissions: ['geolocation'],
},
```

Test bazında override:

```typescript
test('İstanbul konumunda test', async ({ browser }) => {
  const context = await browser.newContext({
    geolocation: { longitude: 28.9784, latitude: 41.0082 },
    permissions: ['geolocation'],
    locale: 'tr-TR',
  });
  const page = await context.newPage();
  await page.goto('/location-based');
  // ...
});
```

## Cihaz Emülasyonu

Playwright hazır cihaz profilleri sunar:

```typescript
import { devices } from '@playwright/test';

test.use(devices['iPhone 14']);
test('mobil görünüm', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.mobile-menu')).toBeVisible();
});
```

Özel viewport:

```typescript
test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  isLandscape: false,
});
```

## İzinler (Permissions)

```typescript
const context = await browser.newContext({
  permissions: ['geolocation', 'notifications'],
});

// Veya mevcut context'te değiştirme
const page = await context.newPage();
const client = await page.context().newCDPSession(page);
await client.send('Browser.grantPermissions', { permissions: ['geolocation'] });
```

## Renk Düzeni (Color Scheme)

Koyu/açık tema testi:

```typescript
test('koyu tema', async ({ browser }) => {
  const context = await browser.newContext({
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('body')).toHaveCSS('color-scheme', 'dark');
});
```

`colorScheme: 'light' | 'dark' | 'no-preference'`

## Pano (Clipboard)

```typescript
test('clipboard', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Kopyala' }).click();

  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toBe('Beklenen metin');

  // Yazma
  await page.evaluate(async () => {
    await navigator.clipboard.writeText('Yeni metin');
  });
});
```

Context izinleri gerekebilir: `permissions: ['clipboard-read', 'clipboard-write']`

---

# 📝 Özet

- **iframe**: `frameLocator()` ile içerideki elementlere erişim
- **Shadow DOM**: `>>` pierce veya locator ile otomatik geçiş
- **Dosya yükleme**: `setInputFiles()`, `waitForEvent('filechooser')`
- **Dosya indirme**: `waitForEvent('download')`, `suggestedFilename()`
- **Dialog**: `page.on('dialog', ...)` ile accept/dismiss
- **Çoklu sekme**: `context.waitForEvent('page')`
- **storageState**: Auth durumunu kaydetme ve tekrar kullanma
- **geolocation, timezone, locale**: Ortam emülasyonu
- **devices**: Mobil cihaz profilleri
- **permissions, colorScheme, clipboard**: Tarayıcı özellikleri
