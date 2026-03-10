# Ders 10: Visual Testing ve Raporlama

## Visual Regression Nedir?

Visual regression (görsel gerileme) testleri, arayüzün beklenen görünümünü koruduğunu doğrular. Baseline (referans) görüntü ile mevcut çıktı karşılaştırılır; fark varsa test başarısız olur.

Kullanım alanları:
- UI bileşenlerinde beklenmeyen stil değişiklikleri
- Responsive tasarım bozulmaları
- Font, renk, layout değişimleri
- Cross-browser tutarlılık

## toHaveScreenshot Temel Kullanım

```typescript
import { test, expect } from '@playwright/test';

test('ana sayfa görsel doğrulama', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage.png');
});
```

İlk çalıştırmada baseline oluşturulur (`tests/homepage.spec.ts-snapshots/homepage-chromium.png`). Sonraki çalışmalarda mevcut ekran görüntüsü bu baseline ile karşılaştırılır.

Element bazlı screenshot:

```typescript
await expect(page.locator('.hero-section')).toHaveScreenshot('hero.png');
```

## toHaveScreenshot Seçenekleri

```typescript
await expect(page).toHaveScreenshot('page.png', {
  fullPage: true,           // Tüm sayfa (scroll)
  clip: { x: 0, y: 0, width: 800, height: 600 },  // Belirli alan
  mask: [page.locator('.sensitive')],  // Maskeleme
  maskColor: '#FF0000',     // Mask rengi
  stylePath: 'test-styles.css',  // Ek CSS
  maxDiffPixels: 100,       // Kabul edilebilir piksel farkı
  maxDiffPixelRatio: 0.02,  // Oran (örn. %2)
  threshold: 0.2,           // Renk farkı eşiği (0-1)
  animations: 'disabled',   // Animasyonları durdur
  caret: 'hide',            // İmleci gizle
});
```

### maxDiffPixels ve maxDiffPixelRatio

Küçük, önemsiz farkları tolere etmek için:

```typescript
// En fazla 100 piksel farklılık kabul
await expect(page).toHaveScreenshot('dashboard.png', {
  maxDiffPixels: 100,
});

// Ekranın %2'sine kadar fark kabul
await expect(page).toHaveScreenshot('dashboard.png', {
  maxDiffPixelRatio: 0.02,
});
```

Font, anti-aliasing veya zaman bazlı içerik (tarih/saat) değişimlerinde bu seçenekler faydalıdır.

### mask ile Hassas Veri Gizleme

```typescript
await expect(page).toHaveScreenshot('profile.png', {
  mask: [
    page.locator('.user-email'),
    page.locator('.balance'),
  ],
});
```

Maskelenen alanlar baseline'da sabit bir renk ile gösterilir, böylece dinamik veri görsel fark oluşturmaz.

## Baseline Güncelleme

Kasıtlı UI değişikliklerinde baseline'ı güncellemek gerekir:

```bash
npx playwright test --update-snapshots
```

veya tek dosya için:

```bash
npx playwright test homepage.spec.ts --update-snapshots
```

⚠️ **Dikkat:** Baseline güncellemeden önce değişikliğin kasıtlı olduğundan emin olun. Gereksiz güncelleme gerçek regresyonları gizleyebilir.

## Video Kaydı

Test sırasında video kaydetme (config):

```typescript
// playwright.config.ts
use: {
  video: 'on',              // Her zaman
  video: 'retain-on-failure', // Sadece fail'de
  video: 'on-first-retry',   // İlk retry'da
  video: 'off',
},
```

Özel video path:

```typescript
use: {
  video: {
    dir: 'test-results/videos',
    size: { width: 640, height: 480 },
  },
},
```

## Trace Viewer

Trace, test sırasındaki tüm aksiyonları kaydeder. Fail durumunda debug için paha biçilmezdir.

```typescript
use: {
  trace: 'on',
  trace: 'retain-on-failure',
  trace: 'on-first-retry',
},
```

Trace görüntüleme:

```bash
npx playwright show-trace trace.zip
```

Trace içeriği:
- Her aksiyonun screenshot'ı
- Network istekleri
- Console logları
- DOM snapshots
- Zaman çizelgesi

💡 **İpucu:** CI'da disk alanı tasarrufu için `trace: 'on-first-retry'` kullanın. Sadece retry yapılan testlerde trace kaydedilir.

## HTML ve JSON Raporlar

```typescript
// playwright.config.ts
reporter: [
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['json', { outputFile: 'test-results/results.json' }],
  ['list'],  // Konsol çıktısı
],
```

### HTML Reporter

En detaylı rapor. Her testin adımları, screenshot, trace, video linkleri içerir.

```bash
npx playwright show-report
```

### JSON Reporter

Sonuçları makine tarafından işlemek için:

```typescript
reporter: [['json', { outputFile: 'results.json' }]],
```

## JUnit ve List Reporters

CI sistemleri (Jenkins, GitLab CI vb.) JUnit formatını destekler:

```typescript
reporter: [
  ['junit', { outputFile: 'test-results/junit.xml' }],
],
```

List reporter: Konsola detaylı çıktı verir.

```typescript
reporter: [['list']],
```

## Birden Fazla Reporter

Aynı anda farklı formatlarda rapor üretmek:

```typescript
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['json', { outputFile: 'test-results/results.json' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
  ['list'],
],
```

## Özel Reporter

Kendi reporter'ınızı yazabilirsiniz:

```typescript
// custom-reporter.ts
import type { Reporter } from '@playwright/test/reporter';

class MyReporter implements Reporter {
  onBegin(config, suite) {
    console.log(`Toplam ${suite.allTests().length} test`);
  }

  onTestEnd(test, result) {
    if (result.status !== 'passed') {
      console.log(`FAIL: ${test.title}`);
    }
  }

  onEnd(result) {
    console.log(`Süre: ${result.duration}ms`);
  }
}

export default MyReporter;
```

```typescript
// playwright.config.ts
reporter: [['./custom-reporter.ts']],
```

## Allure Entegrasyonu

Allure, zengin HTML raporları sunan popüler bir araçtır.

```bash
npm install -D @playwright/test allure-playwright
```

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
});
```

Rapor oluşturma:

```bash
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report
```

## Test Artifacts (Artefaktlar)

Başarısız testlerde otomatik saklanan çıktılar:
- Screenshot
- Video
- Trace
- Har (network)

Konfigürasyon:

```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
},
```

Artifact'lar `test-results/` altında saklanır.

## Visual Testing Best Practices

1. **Tutarlı ortam**: Aynı viewport, font, theme kullanın. CI ve lokal aynı olsun.
2. **Dinamik içerik**: Tarih, saat, rastgele ID'leri mask'leyin veya mock'layın.
3. **Animasyonları kapatın**: `animations: 'disabled'` veya CSS override.
4. **Küçük bileşenlere odaklanın**: Tüm sayfa yerine kritik bileşenleri test edin.
5. **Baseline'ı kontrol altında tutun**: Screenshot'ları git'e commit edin, PR'da değişiklikleri inceleyin.
6. **threshold kullanın**: Küçük font/rendering farkları için `threshold` veya `maxDiffPixels` ayarlayın.

```typescript
// Örnek: Animasyonsuz, maskeli, tutarlı viewport
test('dashboard görsel', async ({ page }) => {
  await page.addInitScript(() => {
    document.documentElement.style.animation = 'none !important';
  });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/dashboard');
  await expect(page.locator('.dashboard')).toHaveScreenshot('dashboard.png', {
    mask: [page.locator('.live-data')],
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
});
```

---

# 📝 Özet

- **toHaveScreenshot**: Baseline ile görsel karşılaştırma
- **maxDiffPixels, maxDiffPixelRatio, threshold**: Tolerans ayarları
- **mask**: Hassas/dinamik alanları maskeleme
- **--update-snapshots**: Baseline güncelleme
- **video, trace**: Hata ayıklama artefaktları
- **HTML, JSON, JUnit, List**: Farklı rapor formatları
- **Allure**: Gelişmiş raporlama
- **Özel reporter**: İhtiyaca göre genişletme
- **Best practices**: Tutarlı ortam, mask, animasyonları kapatma
