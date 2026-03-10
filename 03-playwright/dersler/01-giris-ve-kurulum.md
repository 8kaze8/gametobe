# 01 - Playwright Giriş ve Kurulum

## Playwright Nedir?

**Playwright**, Microsoft tarafından geliştirilen, modern web uygulamalarını test etmek için kullanılan açık kaynaklı bir otomasyon kütüphanesidir. Hem end-to-end (E2E) testleri hem de API testleri için kullanılabilir. Playwright'un temel özellikleri:

- **Cross-browser**: Chromium, Firefox ve WebKit (Safari) desteği
- **Cross-platform**: Windows, macOS ve Linux üzerinde çalışır
- **Cross-language**: JavaScript/TypeScript, Python, .NET ve Java destekler
- **Güçlü API**: Otomatik bekleme, ağ engelleme, mobil emülasyon gibi özellikler
- **Paralel çalışma**: Birden fazla tarayıcı bağlamında aynı anda test yürütme

## Playwright vs Selenium vs Cypress

| Özellik | Playwright | Selenium | Cypress |
|---------|------------|----------|---------|
| **Tarayıcı desteği** | Chromium, Firefox, WebKit | Tüm ana tarayıcılar | Sadece Chromium tabanlı |
| **Otomatik bekleme** | ✅ Yerleşik | ❌ Manuel | ✅ Yerleşik |
| **Paralel test** | ✅ Yerleşik | Manuel yapılandırma | Sınırlı |
| **API testi** | ✅ Aynı çatı | Ayrı araç | Ayrı (cy.request) |
| **Raporlama** | HTML, JSON, JUnit | Çeşitli | Dashboard |
| **Öğrenme eğrisi** | Orta | Zor | Kolay |
| **Hız** | Çok hızlı | Orta | Hızlı |

💡 **İpucu**: Modern web uygulamaları ve SPA'lar için Playwright, Selenium'a göre genellikle daha hızlı ve güvenilirdir. Cypress'tan farklı olarak gerçek Firefox ve Safari testleri yapabilirsiniz.

## Desteklenen Tarayıcılar

- **Chromium** (Chrome, Edge, Opera)
- **Firefox** (Gecko engine)
- **WebKit** (Safari)

Tarayıcılar otomatik olarak indirilir—manuel kurulum gerekmez.

## Kurulum

### Başlangıç Projesi Oluşturma

```bash
# Yeni bir Playwright projesi oluştur
npm init playwright@latest
```

Bu komut interaktif olarak size şunları sorar:
- E2E test klasörü adı (varsayılan: `tests` veya `e2e`)
- Add a GitHub Actions workflow? (Evet/Hayır)
- TypeScript kullanılacak mı?
- Test dosyalarının konumu
- Playwright global kurulumu (önerilir)

### Manuel Kurulum

```bash
# Mevcut projeye ekleme
npm init -y
npm install -D @playwright/test
npx playwright install
```

`npx playwright install` komutu tarayıcıları indirir (~400MB). CI/CD için `npx playwright install --with-deps` kullanın.

## Proje Yapısı

Tipik bir Playwright projesi:

```
my-playwright-project/
├── playwright.config.ts    # Ana yapılandırma dosyası
├── package.json
├── tests/                   # Test dosyaları
│   ├── example.spec.ts
│   └── auth.spec.ts
├── tests-examples/          # Örnek testler (isteğe bağlı)
└── e2e/                     # Alternatif test klasörü
```

## playwright.config.ts

Yapılandırma dosyası tüm test ayarlarını merkezileştirir:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'https://example.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

| Seçenek | Açıklama |
|---------|----------|
| `testDir` | Test dosyalarının konumu |
| `fullyParallel` | Testler paralel çalışsın mı |
| `retries` | Başarısız testler tekrar denensin mi |
| `baseURL` | Tüm sayfa navigasyonları için ön ek |
| `trace` | Hata ayıklama için iz kaydı |
| `screenshot` | Başarısızlıkta ekran görüntüsü |
| `video` | Başarısızlıkta video kaydı |

## İlk Test

`tests/example.spec.ts` dosyası oluşturun:

```typescript
import { test, expect } from '@playwright/test';

test('başlık kontrolü', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});

test('bağlantı tıklaması', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/.*intro/);
});
```

## Testleri Çalıştırma

```bash
# Tüm testler
npx playwright test

# Belirli bir dosya
npx playwright test example.spec.ts

# Belirli bir test (grep ile)
npx playwright test -g "başlık kontrolü"

# Sadece Chromium
npx playwright test --project=chromium

# Paralel worker sayısını ayarla
npx playwright test --workers=4
```

## UI Modu

Playwright'un interaktif UI modu ile testleri görsel olarak çalıştırabilirsiniz:

```bash
npx playwright test --ui
```

UI modunda:
- Test ağacını görebilirsiniz
- Testleri tek tek veya gruplar halinde çalıştırabilirsiniz
- Zaman çizelgesi ve iz kayıtlarını inceleyebilirsiniz
- Watch modunda değişiklikleri izleyebilirsiniz

## Headed Modu

Varsayılan olarak testler **headless** (arka planda, görünmez) çalışır. Tarayıcıyı görmek için:

```bash
# Tüm testler görünür tarayıcıda
npx playwright test --headed

# Veya kısa form
npx playwright test --headed
```

Tek bir test için yapılandırma:

```typescript
test('görsel debug', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://playwright.dev');
  await page.pause(); // Debugger'da duraklar
});
```

`page.pause()` kullandığınızda `--headed` modunda Playwright Inspector açılır.

## HTML Raporu

Testler bittikten sonra HTML raporu oluşturulur:

```bash
# Testleri çalıştır ve raporu aç
npx playwright test
npx playwright show-report
```

Rapor özellikleri:
- Geçen/başarısız test sayısı
- Her test için süre
- Başarısız testlerde ekran görüntüsü ve trace
- Zaman çizelgesi görünümü

Rapor konumu varsayılan olarak `playwright-report/` klasöründedir.

## VS Code Uzantısı

Playwright Test for VS Code uzantısını yükleyerek:
- Testleri doğrudan editörden çalıştırabilirsiniz
- Test sonuçlarını görüntüleyebilirsiniz
- Trace viewer entegrasyonu kullanabilirsiniz
- Pick locator aracına erişebilirsiniz

Uzantıyı yüklemek için VS Code'da "Playwright Test for VS Code" arayın.

⚠️ **Dikkat**: İlk kurulumda `npx playwright install` komutunu çalıştırdığınızdan emin olun. Aksi takdirde tarayıcılar indirilmemiş olur ve testler çalışmaz.

## Örnek: Tam Kurulum Adımları

```bash
# 1. Proje oluştur
mkdir playwright-egitim && cd playwright-egitim
npm init playwright@latest

# 2. Varsayılan seçeneklerle devam edin (Enter)

# 3. İlk testi çalıştırın
npx playwright test

# 4. HTML raporunu inceleyin
npx playwright show-report

# 5. UI modunda keşfedin
npx playwright test --ui
```

---

📝 **Özet**:
- Playwright modern, hızlı ve güçlü bir E2E test framework'üdür.
- `npm init playwright@latest` ile hızlıca başlayın.
- `playwright.config.ts` ile projeyi yapılandırın.
- `npx playwright test` ile testleri çalıştırın.
- `--ui` ve `--headed` ile debug yapın.
- HTML raporu başarısızlıkları analiz etmek için idealdir.
