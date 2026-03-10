# Ders 8: API Testing

## APIRequestContext Nedir?

Playwright, tarayıcı olmadan HTTP istekleri göndermenizi sağlayan `APIRequestContext` API'si sunar. Bu sayede REST API'leri hızlı, izole ve UI'dan bağımsız test edebilirsiniz.

API testlerinin avantajları:
- **Hız**: Tarayıcı başlatmaya gerek yok
- **İzolasyon**: Sadece API katmanını test eder
- **Test verisi**: UI testlerinden önce veri hazırlama
- **Doğrudan doğrulama**: Response body, status, headers

## request.newContext ile Başlangıç

`request` fixture'ı her test için bir `APIRequestContext` sağlar:

```typescript
import { test, expect } from '@playwright/test';

test('API context kullanımı', async ({ request }) => {
  // request, APIRequestContext'tir
  const response = await request.get('https://api.example.com/users');
  expect(response.ok()).toBeTruthy();
});
```

Özel context oluşturma (baseURL, extra headers vb.):

```typescript
import { test, expect } from '@playwright/test';

test.use({
  extraHTTPHeaders: {
    'X-Custom-Header': 'test-value',
  },
});

test('özel header ile istek', async ({ request }) => {
  const response = await request.get('/api/data');
  // X-Custom-Header otomatik eklenir
});
```

## HTTP Metodları: GET, POST, PUT, PATCH, DELETE

```typescript
// GET
const getResponse = await request.get('https://api.example.com/users/1');

// POST
const postResponse = await request.post('https://api.example.com/users', {
  data: {
    name: 'Ali',
    email: 'ali@example.com',
  },
});

// PUT (tam güncelleme)
const putResponse = await request.put('https://api.example.com/users/1', {
  data: {
    name: 'Ali Güncel',
    email: 'ali@example.com',
  },
});

// PATCH (kısmi güncelleme)
const patchResponse = await request.patch('https://api.example.com/users/1', {
  data: { name: 'Ali Yeni' },
});

// DELETE
const deleteResponse = await request.delete('https://api.example.com/users/1');
```

JSON gönderimi (Content-Type otomatik ayarlanır):

```typescript
const response = await request.post('/api/users', {
  data: { name: 'Test', age: 25 },
});

// FormData ile
const formData = new FormData();
formData.append('file', blob);
formData.append('name', 'doc.pdf');
await request.post('/api/upload', { multipart: formData });
```

## Response Doğrulama: Status, Body, Headers

```typescript
test('response doğrulama', async ({ request }) => {
  const response = await request.get('https://api.example.com/users/1');

  // Status kod
  expect(response.status()).toBe(200);
  expect(response.ok()).toBe(true);  // 200-299 arası
  expect(response.statusText()).toBe('OK');

  // Body (JSON)
  const body = await response.json();
  expect(body).toHaveProperty('id', 1);
  expect(body.name).toBe('Ali');
  expect(body.email).toContain('@');

  // Headers
  const contentType = response.headers()['content-type'];
  expect(contentType).toContain('application/json');
  expect(response.headers()).toHaveProperty('content-type');
});
```

Metin body:

```typescript
const textBody = await response.text();
expect(textBody).toContain('success');
```

Binary/ArrayBuffer:

```typescript
const buffer = await response.body();
expect(buffer.length).toBeGreaterThan(0);
```

## Auth Token ile İstek

Bearer token kullanımı:

```typescript
test('auth ile korumalı endpoint', async ({ request }) => {
  const loginResponse = await request.post('/api/auth/login', {
    data: { email: 'user@test.com', password: 'secret' },
  });
  const { token } = await loginResponse.json();

  const response = await request.get('/api/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(response.ok()).toBeTruthy();
});
```

API Key header:

```typescript
await request.get('/api/data', {
  headers: {
    'X-API-Key': process.env.API_KEY,
  },
});
```

## API Fixture

Tekrarlayan auth veya setup'ı fixture'a taşıyın:

```typescript
import { test as base, expect } from '@playwright/test';

type ApiFixtures = {
  authenticatedRequest: import('@playwright/test').APIRequestContext;
  userId: number;
};

export const test = base.extend<ApiFixtures>({
  authenticatedRequest: async ({ request }, use) => {
    const loginRes = await request.post('/api/auth/login', {
      data: { email: 'admin@test.com', password: 'admin123' },
    });
    const { token } = await loginRes.json();

    const context = await request.newContext({
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    await use(context);
    await context.dispose();
  },

  userId: async ({ authenticatedRequest }, use) => {
    const res = await authenticatedRequest.get('/api/me');
    const user = await res.json();
    await use(user.id);
  },
});

test('kullanıcı profilini güncelle', async ({ authenticatedRequest, userId }) => {
  const response = await authenticatedRequest.patch(`/api/users/${userId}`, {
    data: { displayName: 'Yeni Ad' },
  });
  expect(response.ok()).toBeTruthy();
});
```

## API + UI Testleri Birlikte

Önce API ile veri hazırla, sonra UI ile doğrula:

```typescript
test('API ile oluştur, UI ile doğrula', async ({ request, page }) => {
  // API: Test verisi oluştur
  const createRes = await request.post('/api/products', {
    data: {
      name: 'Test Ürün',
      price: 99.99,
      sku: 'TEST-001',
    },
  });
  const product = await createRes.json();
  expect(createRes.ok()).toBeTruthy();

  // UI: Sayfada görünüyor mu?
  await page.goto('/products');
  await expect(page.getByText('Test Ürün')).toBeVisible();
  await expect(page.getByText('99.99')).toBeVisible();

  // Teardown: API ile sil
  await request.delete(`/api/products/${product.id}`);
});
```

## Test Verisi Setup ve Teardown via API

Test öncesi veri hazırlama, test sonrası temizlik:

```typescript
test.describe('Sipariş akışı', () => {
  let orderId: number;

  test.beforeEach(async ({ request }) => {
    const res = await request.post('/api/orders', {
      data: { items: [{ productId: 1, quantity: 2 }] },
    });
    orderId = (await res.json()).id;
  });

  test.afterEach(async ({ request }) => {
    if (orderId) {
      await request.delete(`/api/orders/${orderId}`);
    }
  });

  test('sipariş iptal edilebilir', async ({ page, request }) => {
    await page.goto(`/orders/${orderId}`);
    await page.getByRole('button', { name: 'İptal' }).click();
    await expect(page.getByText('Sipariş iptal edildi')).toBeVisible();

    const checkRes = await request.get(`/api/orders/${orderId}`);
    const order = await checkRes.json();
    expect(order.status).toBe('cancelled');
  });
});
```

## Gerçek Dünya CRUD Örneği

Tam bir CRUD senaryosu:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Kullanıcı API CRUD', () => {
  let createdUserId: number;

  test('CREATE - yeni kullanıcı oluştur', async ({ request }) => {
    const response = await request.post('https://api.example.com/users', {
      data: {
        name: 'Test Kullanıcı',
        email: `test-${Date.now()}@example.com`,
        role: 'user',
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.name).toBe('Test Kullanıcı');
    createdUserId = body.id;
  });

  test('READ - kullanıcı getir', async ({ request }) => {
    const response = await request.get(
      `https://api.example.com/users/${createdUserId}`
    );
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.id).toBe(createdUserId);
  });

  test('UPDATE - kullanıcı güncelle', async ({ request }) => {
    const response = await request.patch(
      `https://api.example.com/users/${createdUserId}`,
      { data: { name: 'Güncellenmiş Ad' } }
    );
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.name).toBe('Güncellenmiş Ad');
  });

  test('DELETE - kullanıcı sil', async ({ request }) => {
    const response = await request.delete(
      `https://api.example.com/users/${createdUserId}`
    );
    expect(response.status()).toBe(204);

    const getRes = await request.get(
      `https://api.example.com/users/${createdUserId}`
    );
    expect(getRes.status()).toBe(404);
  });
});
```

⚠️ **Dikkat:** Yukarıdaki örnekte testler sıralı çalışmalı (serial) çünkü `createdUserId` önceki testten geliyor. `test.describe.serial()` kullanın veya `beforeEach` ile her test için ayrı kullanıcı oluşturun.

baseURL ile sadeleştirme:

```typescript
// playwright.config.ts
export default defineConfig({
  use: {
    baseURL: 'https://api.example.com',
  },
});

// Test içinde
const response = await request.get(`/users/${id}`);
```

💡 **İpucu:** API testlerinde `baseURL` kullanın ve path'leri relative yazın. Ortam değişince (staging, prod) sadece config değişir.

---

# 📝 Özet

- **APIRequestContext**: Tarayıcısız HTTP istekleri
- **request** fixture: Her test için hazır context
- **GET, POST, PUT, PATCH, DELETE**: Standart HTTP metodları
- **response.status(), .json(), .headers()**: Doğrulama
- **extraHTTPHeaders**: Auth token ve custom header'lar
- **API fixture**: Auth context tekrar kullanımı
- **API + UI**: Veri setup'ı API, doğrulama UI
- **Setup/teardown**: beforeEach/afterEach ile API temizliği
- **CRUD senaryoları**: Create, Read, Update, Delete testleri
