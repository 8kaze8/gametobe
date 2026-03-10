# Ders 12: CI/CD ve Best Practices

## GitHub Actions Workflow

Playwright için örnek GitHub Actions workflow:

```yaml
name: Playwright Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright Browsers
        run: npx playwright install --with-deps

      - name: Run Playwright tests
        run: npx playwright test
        env:
          CI: true

      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

Rapor yükleme (her zaman):

```yaml
- name: Run Playwright tests
  run: npx playwright test
  env:
    CI: true

- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 7
```

## Docker ile Çalıştırma

Resmi Playwright Docker image kullanımı:

```dockerfile
FROM mcr.microsoft.com/playwright:v1.40.0-jammy

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN npx playwright install --with-deps

CMD ["npx", "playwright", "test"]
```

Docker Compose ile:

```yaml
version: '3'
services:
  playwright:
    image: mcr.microsoft.com/playwright:v1.40.0-jammy
    working_dir: /app
    volumes:
      - .:/app
    environment:
      - CI=true
    command: npx playwright test
```

## Paralel Çalıştırma ve Sharding

### Paralel Worker'lar

```typescript
// playwright.config.ts
export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
});
```

### Sharding (Parçalara Bölme)

Testleri birden fazla makineye dağıtmak için:

```bash
# 4 parçaya böl, 2. parçayı çalıştır
npx playwright test --shard=2/4
```

GitHub Actions'ta sharding:

```yaml
strategy:
  fail-fast: false
  matrix:
    shard: [1, 2, 3, 4]
steps:
  - run: npx playwright test --shard=${{ matrix.shard }}/4
```

Her shard farklı worker'da çalışır; süre kısalır.

## Retry Stratejisi

Geçici hataları tolere etmek için retry:

```typescript
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
});
```

Sadece belirli projede:

```typescript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] }, retries: 2 },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] }, retries: 0 },
],
```

## Flaky Test Yönetimi

Flaky (bazen geçen, bazen fail eden) testleri tespit ve yönetme:

1. **Retry ile geçici çözüm**: CI'da 1–2 retry flaky'leri azaltır ama kök neden kalır.
2. **test.describe.serial**: Sıra bağımlı testler bazen flaky olur; serial ile sırayı sabitleyin.
3. **Auto-wait kullanın**: `waitForSelector` yerine `expect(locator).toBeVisible()` gibi auto-retry assertion kullanın.
4. **Deterministik veri**: Rastgele, zamana bağlı veriden kaçının.
5. **Test izolasyonu**: Her test kendi verisiyle çalışsın, global state paylaşmayın.

Flaky testi işaretleme (geçici):

```typescript
test.fixme('flaky - düzeltilecek', async ({ page }) => {
  // ...
});
```

## CI Artifacts

Başarısız testlerde rapor, trace, video yükleme:

```yaml
- name: Run tests
  run: npx playwright test
  env:
    CI: true

- uses: actions/upload-artifact@v4
  if: failure()
  with:
    name: test-results
    path: |
      test-results/
      playwright-report/
```

HTML raporu her zaman oluşturmak için:

```typescript
reporter: [
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['list'],
],
```

## Ortam Değişkenleri

Güvenli şekilde secret ve env kullanımı:

```yaml
- name: Run tests
  run: npx playwright test
  env:
    BASE_URL: ${{ secrets.STAGING_URL }}
    API_KEY: ${{ secrets.API_KEY }}
    CI: true
```

`playwright.config.ts` içinde:

```typescript
export default defineConfig({
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
  },
});
```

`.env` dosyası (yerel, git'e eklenmemeli):

```
BASE_URL=http://localhost:3000
TEST_USER=admin@test.com
TEST_PASS=secret
```

## Çoklu Ortam Testi

Staging, production vb. için ayrı job'lar:

```yaml
jobs:
  test-staging:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
        env:
          BASE_URL: https://staging.example.com

  test-production:
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      # ... aynı adımlar
      - run: npx playwright test
        env:
          BASE_URL: https://example.com
```

## baseURL Kullanımı

Tüm sayfa geçişlerinde baseURL kullanın:

```typescript
// playwright.config.ts
use: {
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
},
```

Testlerde:

```typescript
await page.goto('/');           // baseURL + /
await page.goto('/dashboard');  // baseURL + /dashboard
```

💡 **İpucu:** baseURL sayesinde ortam değişince sadece env değişir, test kodu aynı kalır.

## Cross-Browser Stratejisi

Tam matris (her tarayıcıda tüm testler):

```typescript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
],
```

Smoke sadece Chromium, regresyon tüm tarayıcılar:

```typescript
projects: [
  { name: 'chromium', testMatch: /.*/, use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', testMatch: /.*regression/, use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', testMatch: /.*regression/, use: { ...devices['Desktop Safari'] } },
],
```

## 15+ Best Practices

1. **Anlamlı test isimleri**: "kullanıcı giriş yapabilir" > "test1"
2. **Tek sorumluluk**: Her test tek bir senaryoyu doğrulasın
3. **Page Object / Component**: Tekrar eden locator ve aksiyonları ortak modüllere taşıyın
4. **Data test-id kullanın**: `data-testid` stabil selector sağlar
5. **Role-based selector**: `getByRole`, `getByLabel` öncelikli
6. **Bekleme stratejisi**: Sabit `setTimeout` yerine `expect().toBeVisible()` vb.
7. **Cleanup**: Test verisini oluşturduğunuz yerde temizleyin
8. **CI'da test.only yasak**: `forbidOnly: !!process.env.CI`
9. **Parallel-safe**: Testler birbirine bağımlı olmasın
10. **API ile setup**: UI'dan önce API ile test verisi hazırlayın
11. **Screenshot/trace**: Fail'de artefakt saklayın
12. **baseURL**: Ortam bağımsız URL kullanımı
13. **Secret'ları saklayın**: API key vb. env veya secret store'da
14. **Deterministik**: Tarih, rastgele veri, harici servis bağımlılığından kaçının
15. **Test pyramid**: Çok unit, orta integration, az E2E

## Anti-Pattern'ler (Kaçının)

```typescript
// ❌ Sabit bekleme
await page.waitForTimeout(3000);

// ✅ Locator/assertion ile bekleme
await expect(page.locator('.loaded')).toBeVisible();

// ❌ Kırılgan CSS selector
await page.locator('div > div > span:nth-child(3)').click();

// ✅ Semantik selector
await page.getByRole('button', { name: 'Gönder' }).click();

// ❌ Testler arası bağımlılık
let sharedId;
test('oluştur', () => { sharedId = create(); });
test('sil', () => { delete(sharedId); });  // Sıra değişirse bozulur

// ✅ Her test kendi verisi
test('sil', async ({ request }) => {
  const id = await createTestData(request);
  await deleteUser(request, id);
});
```

## Test Piramidi

```
        /\
       /  \     E2E (az, yavaş, kırılgan)
      /----\
     /      \   Integration (orta)
    /--------\
   /          \  Unit (çok, hızlı, kararlı)
  /------------\
```

Playwright ile odak:
- **E2E**: Kritik kullanıcı akışları (login, checkout, vb.)
- **API testleri**: Hızlı, izole; setup ve doğrulama için
- **Visual**: Kritik sayfalar/bileşenler

## Kurs Özeti

| Ders | Konu |
|------|------|
| 1 | Playwright giriş, kurulum |
| 2 | Locator ve selector stratejileri |
| 3 | Sayfa etkileşimleri |
| 4 | Assertion ve doğrulama |
| 7 | Test organizasyonu |
| 8 | API testing |
| 9 | İleri özellikler (iframe, shadow DOM, dosya, dialog) |
| 10 | Visual testing ve raporlama |
| 11 | Network mocking ve intercepting |
| 12 | CI/CD ve best practices |

Öğrendiklerinizle:
- Cross-browser E2E testleri yazabilirsiniz
- API testleri ile veri hazırlayıp UI doğrulayabilirsiniz
- Network'ü mock'layıp izole testler çalıştırabilirsiniz
- Visual regression ve raporlama kullanabilirsiniz
- CI/CD pipeline'da Playwright'ı koşturabilirsiniz

---

# 📝 Özet

- **GitHub Actions**: Workflow örneği, artifact, env
- **Docker**: Resmi Playwright image ile containerized test
- **Sharding**: Testleri parçalara bölerek paralel çalıştırma
- **Retry**: CI'da geçici hatalara karşı retry
- **Flaky yönetimi**: Deterministik veri, auto-wait, izolasyon
- **baseURL, env**: Ortam bağımsız konfigürasyon
- **Cross-browser**: Proje matrisi ile tarayıcı stratejisi
- **15+ best practice**: Anlamlı isimler, tek sorumluluk, cleanup
- **Anti-pattern**: waitForTimeout, kırılgan selector, test bağımlılığı
- **Test piramidi**: E2E az, API orta, unit çok
