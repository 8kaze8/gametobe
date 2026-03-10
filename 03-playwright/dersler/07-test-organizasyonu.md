# Ders 7: Test Organizasyonu

## test.describe ile Gruplama

`test.describe()` kullanarak ilişkili testleri mantıksal gruplara ayırabilirsiniz. Bu, okunabilirlik, bakım kolaylığı ve raporlama açısından faydalıdır.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login sayfası', () => {
  test('geçerli kimlik bilgileri ile giriş yapılabilir', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('E-posta').fill('user@example.com');
    await page.getByLabel('Şifre').fill('secret123');
    await page.getByRole('button', { name: 'Giriş' }).click();
    await expect(page).toHaveURL(/dashboard/);
  });

  test('geçersiz şifre ile hata mesajı gösterilir', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('E-posta').fill('user@example.com');
    await page.getByLabel('Şifre').fill('wrong');
    await page.getByRole('button', { name: 'Giriş' }).click();
    await expect(page.getByText('Geçersiz kimlik bilgileri')).toBeVisible();
  });
});

test.describe('Kayıt sayfası', () => {
  test('yeni kullanıcı kaydedilebilir', async ({ page }) => {
    await page.goto('/register');
    // ...
  });
});
```

İç içe describe kullanımı:

```typescript
test.describe('Dashboard', () => {
  test.describe('Özet kartları', () => {
    test('toplam gelir kartı görünür', async ({ page }) => { /* ... */ });
    test('aktif kullanıcı sayısı doğru', async ({ page }) => { /* ... */ });
  });
  test.describe('Grafikler', () => {
    test('aylık grafik render edilir', async ({ page }) => { /* ... */ });
  });
});
```

## beforeAll ve afterAll

Tüm test grubu için **bir kez** çalışan lifecycle hook'larıdır. Veritabanı bağlantısı, test verisi hazırlama gibi maliyetli işlemler için idealdir.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Kullanıcı yönetimi', () => {
  let authToken: string;

  test.beforeAll(async ({ request }) => {
    // Tüm testlerden önce bir kez - admin token al
    const response = await request.post('/api/auth/login', {
      data: { email: 'admin@test.com', password: 'admin123' },
    });
    const data = await response.json();
    authToken = data.token;
  });

  test.afterAll(async () => {
    // Tüm testlerden sonra temizlik
    console.log('Tüm kullanıcı testleri tamamlandı');
  });

  test('kullanıcı listesi alınabilir', async ({ page, request }) => {
    await page.goto('/users', { headers: { Authorization: `Bearer ${authToken}` } });
    await expect(page.locator('table')).toBeVisible();
  });
});
```

⚠️ **Dikkat:** `beforeAll`/`afterAll` worker içinde paylaşılır. Worker'lar farklı process'lerde çalıştığı için, bir worker'daki değişken diğer worker'da görünmez. Paylaşılacak veri için `test.info().project` veya global setup kullanın.

## beforeEach ve afterEach

Her testten **önce** ve **sonra** çalışır. Her test izole bir ortamda çalışmalı; bu hook'lar bunu sağlar.

```typescript
test.describe('Sepet işlemleri', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/cart');
    // Her test için temiz sepet sayfası
  });

  test.afterEach(async ({ page }) => {
    // Test sonrası temizlik (opsiyonel)
    await page.evaluate(() => localStorage.clear());
  });

  test('ürün eklenebilir', async ({ page }) => {
    await page.getByRole('button', { name: 'Ekle' }).click();
    await expect(page.locator('.cart-item')).toHaveCount(1);
  });

  test('ürün silinebilir', async ({ page }) => {
    await page.getByRole('button', { name: 'Ekle' }).click();
    await page.getByRole('button', { name: 'Sil' }).click();
    await expect(page.locator('.cart-item')).toHaveCount(0);
  });
});
```

💡 **İpucu:** `beforeEach` içinde login yapmak, her testin temiz bir oturumla başlamasını sağlar. `storageState` ile oturumu dosyaya kaydedip tekrar yükleyerek login süresini kısaltabilirsiniz.

## test.only, test.skip, test.fixme, test.slow

### test.only
Sadece işaretli test(ler) çalışır. Debug için kullanılır. CI'da engellenmesi önerilir.

```typescript
test.only('şu anda debug ediyorum', async ({ page }) => {
  await page.goto('/');
  // ...
});
```

### test.skip
Test atlanır, raporlarda "skipped" olarak görünür.

```typescript
test.skip('henüz implemente edilmedi', async ({ page }) => {
  // Bu test çalışmaz
});

// Koşullu skip
test.skip(({ browserName }) => browserName === 'webkit', 'WebKit\'te bilinen bug');
```

### test.fixme
Test çalışır ama fail ederse "expected to fail" sayılır. Bilinen hatalı testler için kullanılır.

```typescript
test.fixme('bilinen flaky test - düzeltilecek', async ({ page }) => {
  await page.goto('/flaky-feature');
});
```

### test.slow
Testin timeout'unu 3x artırır. Yavaş testler için kullanılır.

```typescript
test.slow('çok veri yükleyen test', async ({ page }) => {
  await page.goto('/reports/big-report');
  // Varsayılan 30 sn yerine 90 sn timeout
});
```

## Annotations ve Tag'ler

Testlere metadata ekleyebilirsiniz. Bu, gruplama, filtreleme ve raporlama için faydalıdır.

```typescript
test('sadece smoke @smoke', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Ana Sayfa/);
});

test('regresyon @regression @critical', async ({ page }) => {
  // ...
});

// Annotations API
test('detaylı annotation', async ({ page }) => {
  test.info().annotations.push({
    type: 'Jira',
    description: 'PROJ-123',
  });
  // ...
});
```

Komut satırından filtreleme:

```bash
npx playwright test --grep @smoke
npx playwright test --grep-inverse @slow
```

## test.step ile Adımlar

Test içindeki adımları gruplayıp raporlarda daha okunaklı hale getirir. Başarısız assertion hangi adımda olduğunu gösterir.

```typescript
test('sipariş oluşturma', async ({ page }) => {
  await test.step('Login ol', async () => {
    await page.goto('/login');
    await page.getByLabel('E-posta').fill('user@test.com');
    await page.getByLabel('Şifre').fill('pass');
    await page.getByRole('button', { name: 'Giriş' }).click();
  });

  await test.step('Ürün ekle', async () => {
    await page.goto('/products');
    await page.getByRole('button', { name: 'Sepete Ekle' }).first().click();
  });

  await test.step('Ödemeyi tamamla', async () => {
    await page.goto('/checkout');
    await page.getByRole('button', { name: 'Öde' }).click();
    await expect(page.getByText('Sipariş tamamlandı')).toBeVisible();
  });
});
```

İç içe step:

```typescript
await test.step('Checkout süreci', async () => {
  await test.step('Adres bilgisi gir', async () => { /* ... */ });
  await test.step('Ödeme bilgisi gir', async () => { /* ... */ });
});
```

## Parametrize ve Data-Driven Testing

Aynı test mantığını farklı verilerle çalıştırmak için `test.extend` veya `forEach` kullanılır.

```typescript
const credentials = [
  { user: 'admin@test.com', role: 'admin' },
  { user: 'user@test.com', role: 'user' },
  { user: 'guest@test.com', role: 'guest' },
];

for (const { user, role } of credentials) {
  test(`${role} olarak giriş yapılabilir`, async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('E-posta').fill(user);
    await page.getByLabel('Şifre').fill('test123');
    await page.getByRole('button', { name: 'Giriş' }).click();
    await expect(page.getByText(role)).toBeVisible();
  });
}
```

`test.extend` ile parametrik fixture:

```typescript
import { test as base } from '@playwright/test';

const test = base.extend<{ userData: { email: string; password: string } }>({
  userData: async ({}, use, testInfo) => {
    const param = testInfo.parameter;
    await use({ email: param.email, password: param.password });
  },
});

test.describe.parallel('Login - parametrik', () => {
  for (const [email, password] of [
    ['a@test.com', 'pass1'],
    ['b@test.com', 'pass2'],
  ]) {
    test(`giriş: ${email}`, async ({ page }, testInfo) => {
      testInfo.annotations.push({ type: 'email', description: email });
      await page.goto('/login');
      await page.getByLabel('E-posta').fill(email);
      await page.getByLabel('Şifre').fill(password);
      await page.getByRole('button', { name: 'Giriş' }).click();
    });
  }
});
```

## Dosya Organizasyonu

Proje boyutu büyüdükçe testlerin mantıklı şekilde bölünmesi gerekir.

Önerilen yapı:

```
tests/
├── e2e/
│   ├── auth/
│   │   ├── login.spec.ts
│   │   └── register.spec.ts
│   ├── dashboard/
│   │   └── dashboard.spec.ts
│   └── checkout/
│       └── checkout.spec.ts
├── api/
│   ├── users.api.spec.ts
│   └── products.api.spec.ts
├── fixtures/
│   └── auth.fixture.ts
└── utils/
    └── helpers.ts
```

`playwright.config.ts` ile birden fazla proje:

```typescript
export default defineConfig({
  projects: [
    { name: 'e2e', testDir: './tests/e2e' },
    { name: 'api', testDir: './tests/api' },
  ],
});
```

## Paralel ve Seri Çalışma

Varsayılan: testler paralel çalışır. Bazı testler sıralı çalışmalı (örn. kaynak paylaşan testler):

```typescript
test.describe.serial('Sıralı test grubu', () => {
  test('adım 1', async ({ page }) => { /* ... */ });
  test('adım 2', async ({ page }) => { /* ... */ }); // 1'den sonra
});
```

Paralel (açıkça belirtmek için):

```typescript
test.describe.parallel('Paralel test grubu', () => {
  test('test A', async () => { /* ... */ });
  test('test B', async () => { /* ... */ });
});
```

## Test İzolasyonu

Her test kendi tarayıcı context'inde çalışır. Ortak state paylaşmaz. Bu sayede:

- Testler birbirinden bağımsız çalışır
- Sıra önemli değildir
- Paralel çalışma güvenlidir
- Bir test fail etse diğerleri etkilenmez

⚠️ **Dikkat:** `beforeAll` ile paylaşılan state, aynı worker içindeki testler arasında paylaşılır. Worker sayısı > 1 olduğunda farklı worker'lar farklı state'e sahip olabilir.

## Global Setup ve Teardown

Tüm test sürecinden önce/sonra bir kez çalışan script'ler.

`global-setup.ts`:

```typescript
async function globalSetup() {
  console.log('Global setup: Test veritabanı hazırlanıyor...');
  // Örn: Docker container başlat, seed data ekle
  process.env.TEST_DB_READY = 'true';
}

export default globalSetup;
```

`playwright.config.ts`:

```typescript
export default defineConfig({
  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',
});
```

`global-teardown.ts`:

```typescript
async function globalTeardown() {
  console.log('Global teardown: Kaynaklar temizleniyor...');
}
```

---

# 📝 Özet

- **test.describe**: Test gruplama
- **beforeAll / afterAll**: Grup bazlı bir kez setup/teardown
- **beforeEach / afterEach**: Her test öncesi/sonrası
- **test.only / skip / fixme / slow**: Debug ve atlama kontrolleri
- **Annotations**: @smoke, @regression gibi tag'ler
- **test.step**: Adım bazlı raporlama
- **Parametrize**: Data-driven testler
- **Dosya organizasyonu**: e2e/, api/, fixtures/
- **serial / parallel**: Çalışma sırası kontrolü
- **Global setup/teardown**: Tüm süreç için tek seferlik işlemler
