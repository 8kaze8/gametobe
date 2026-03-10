# Ders 11: Network Mocking ve Intercepting

## page.route ile İstek Yakalama

`page.route()` ile sayfanın yaptığı HTTP isteklerini yakalayıp değiştirebilir, bloke edebilir veya olduğu gibi devam ettirebilirsiniz.

```typescript
import { test, expect } from '@playwright/test';

test('route örneği', async ({ page }) => {
  await page.route('**/api/users', async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.name = 'Mocked User';
    await route.fulfill({ response, json: body });
  });

  await page.goto('/profile');
  await expect(page.getByText('Mocked User')).toBeVisible();
});
```

## route.fulfill — Sahte Cevap Döndürme

Gerçek sunucuya gitmeden custom response döndürme:

```typescript
await page.route('**/api/products', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { id: 1, name: 'Test Ürün 1', price: 99 },
      { id: 2, name: 'Test Ürün 2', price: 149 },
    ]),
  });
});
```

Dosyadan body okuma:

```typescript
await page.route('**/api/config', async (route) => {
  await route.fulfill({
    status: 200,
    path: './fixtures/config.json',
  });
});
```

## route.abort — İsteği İptal Etme

İsteği tamamen iptal etme (offline simülasyonu, hata testi):

```typescript
await page.route('**/api/analytics', async (route) => {
  await route.abort();  // Varsayılan: failed
});

// Net hata kodu ile
await page.route('**/api/fail', async (route) => {
  await route.abort('failed');      // Genel hata
  await route.abort('connectionrefused');
  await route.abort('timedout');
  await route.abort('blockedbyclient');
});
```

## route.continue — Varsayılan Davranış

İsteği değiştirmeden gerçek sunucuya yönlendirme (değişiklik yapıp devam ettirmek için):

```typescript
await page.route('**/*', async (route) => {
  const request = route.request();
  if (request.url().includes('/api/')) {
    await route.fulfill({ status: 200, body: '{}' });
  } else {
    await route.continue();  // Diğer istekler normal aksın
  }
});
```

Header ekleyerek devam:

```typescript
await page.route('**/*', async (route) => {
  const headers = { ...route.request().headers(), 'X-Test': 'true' };
  await route.continue({ headers });
});
```

## URL Pattern Eşleştirmesi

String, Glob, RegExp desteklenir:

```typescript
// Tam URL
await page.route('https://api.example.com/users', handler);

// Glob - ** wildcard
await page.route('**/api/**', handler);
await page.route('**/*.json', handler);

// RegExp
await page.route(/\/api\/users\/\d+/, handler);
await page.route(/\.(png|jpg|jpeg)$/, handler);

// Fonksiyon
await page.route((url) => url.href.includes('/api/'), handler);
```

## Mock API Cevapları ile Test

Gerçek API'ye bağımlılığı kaldırma, hızlı ve kararlı testler:

```typescript
test('ürün listesi mock', async ({ page }) => {
  await page.route('**/api/products*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 1, name: 'Mocked Product', price: 99 },
      ]),
    });
  });

  await page.goto('/products');
  await expect(page.getByText('Mocked Product')).toBeVisible();
});
```

Farklı senaryolar (boş liste, hata):

```typescript
test('boş ürün listesi', async ({ page }) => {
  await page.route('**/api/products*', (route) =>
    route.fulfill({ status: 200, body: '[]' })
  );
  await page.goto('/products');
  await expect(page.getByText('Ürün bulunamadı')).toBeVisible();
});

test('API hatası', async ({ page }) => {
  await page.route('**/api/products*', (route) =>
    route.fulfill({ status: 500, body: 'Internal Server Error' })
  );
  await page.goto('/products');
  await expect(page.getByText('Bir hata oluştu')).toBeVisible();
});
```

## Request ve Response Event'leri

Tüm istekleri dinleme (logging, analiz):

```typescript
page.on('request', (request) => {
  console.log('>>', request.method(), request.url());
});

page.on('response', (response) => {
  console.log('<<', response.status(), response.url());
});
```

Belirli isteği bekleme:

```typescript
const [response] = await Promise.all([
  page.waitForResponse(resp => resp.url().includes('/api/save') && resp.status() === 200),
  page.getByRole('button', { name: 'Kaydet' }).click(),
]);
const data = await response.json();
expect(data.id).toBeDefined();
```

## HAR Dosyaları

HAR (HTTP Archive), tüm network trafiğini kaydeden standart formattır.

### HAR Kaydetme

```typescript
const context = await browser.newContext({
  recordHar: {
    path: 'network.har',
    mode: 'minimal',  // veya 'full'
  },
});
// ... test aksiyonları ...
await context.close();
```

### HAR Replay (Yeniden Oynatma)

Kaydedilmiş trafiği kullanarak offline veya tutarlı test:

```typescript
const context = await browser.newContext({
  recordHar: {
    path: 'fixtures/recorded.har',
    url: '**/api/**',
    mode: 'minimal',
  },
});
```

Replay için:

```typescript
const context = await browser.newContext({
  recordHar: {
    path: 'test.har',
    url: /.*/,
    mode: 'full',
    content: 'embed',
  },
});

// Veya mevcut HAR'dan yükle
// Not: Playwright doğrudan "replay from HAR" yerine
// route + HAR parse veya har-to-mock kullanılabilir
```

💡 **İpucu:** HAR, gerçek trafiği kaydedip tekrarlamak için kullanılır. Test verisi oluşturma veya regression analizi için faydalıdır. `har` paketi ile HAR dosyasını parse edip route handler'lara dönüştürebilirsiniz.

## Request Logging

Test sırasında network aktivitesini inceleme:

```typescript
test('network log', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (req) => requests.push(`${req.method()} ${req.url()}`));

  await page.goto('/');
  await page.getByRole('button', { name: 'Yükle' }).click();

  expect(requests).toContainEqual(expect.stringContaining('/api/data'));
});
```

## Network Throttling

Yavaş ağ simülasyonu:

```typescript
const context = await browser.newContext();
await context.route('**/*', (route) => route.continue());

// CDP ile throttle (Chromium)
const client = await context.newCDPSession(page);
await client.send('Network.emulateNetworkConditions', {
  offline: false,
  downloadThroughput: (500 * 1024) / 8,  // 500 Kbps
  uploadThroughput: (500 * 1024) / 8,
  latency: 100,
});

await page.goto('/');
```

Veya hazır profiller:

```typescript
// playwright.config.ts - devices ile
test.use(devices['Slow 3G']);
```

## Offline Testi

Çevrimdışı davranışı test etme:

```typescript
test('offline mod', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.getByText('Çevrimiçi')).toBeVisible();

  await context.setOffline(true);

  await page.reload();
  await expect(page.getByText('Çevrimdışısınız')).toBeVisible();

  await context.setOffline(false);
});
```

## Gerçek Dünya Senaryoları

### 1. Yavaş API Simülasyonu

```typescript
await page.route('**/api/slow**', async (route) => {
  await new Promise((r) => setTimeout(r, 3000));
  await route.continue();
});
```

### 2. Auth Token Enjeksiyonu

```typescript
await page.route('**/api/**', async (route) => {
  const headers = {
    ...route.request().headers(),
    Authorization: `Bearer ${process.env.TEST_TOKEN}`,
  };
  await route.continue({ headers });
});
```

### 3. A/B Test Senaryosu

```typescript
await page.route('**/api/feature-flags', (route) =>
  route.fulfill({
    status: 200,
    body: JSON.stringify({ newCheckout: true }),
  })
);
```

### 4. Üçüncü Taraf Script Bloklama

```typescript
await page.route('**/analytics.js', (route) => route.abort());
await page.route('**/ads/**', (route) => route.abort());
```

### 5. Görsel Placeholder

```typescript
await page.route('**/*.{png,jpg}', (route) =>
  route.fulfill({
    status: 200,
    path: './fixtures/placeholder.png',
  })
);
```

---

# 📝 Özet

- **page.route()**: İstek yakalama ve yönetme
- **route.fulfill()**: Özel/sahte response döndürme
- **route.abort()**: İsteği iptal etme
- **route.continue()**: Değiştirerek veya olduğu gibi devam
- **URL pattern**: String, Glob, RegExp, fonksiyon
- **Mock API**: Test verisi, hata senaryoları
- **Request/response events**: Logging, waitForResponse
- **HAR**: Kayıt ve replay için network arşivi
- **Throttling, offline**: Ağ koşulları simülasyonu
- **Gerçek senaryolar**: Token, A/B, bloklama, placeholder
