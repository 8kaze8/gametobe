# 05 - Bekleme Mekanizmaları

## Otomatik Bekleme (Auto-Waiting)

Playwright, diğer birçok araca göre **otomatik bekleme** sunar. Bir aksiyon (click, fill vb.) çağrıldığında Playwright, element hazır olana kadar bekler:

- Element DOM'da var mı?
- Element görünür mü?
- Element stabil mi (animasyon bitmiş mi)?
- Element enabled mı?
- Element üzerinde başka element var mı (obscured)?

```typescript
// Playwright bu click'i yapmadan önce otomatik olarak bekler
await page.getByRole('button', { name: 'Gönder' }).click();
```

Bu sayede çoğu senaryoda manuel `wait` gerekmez.

## Eylem Uygunluk Kontrolleri (Actionability Checks)

Her aksiyon öncesi şu kontroller yapılır:

| Kontrol | Açıklama |
|---------|----------|
| **Attached** | Element DOM'a bağlı mı |
| **Visible** | Görünür ve opacity > 0 mı |
| **Stable** | Element hareket etmiyor mu (2 frame) |
| **Enabled** | Disabled değil mi |
| **Editable** | Input için düzenlenebilir mi |
| **Receives Events** | Başka element tarafından kapatılmamış mı |

Bu kontroller geçene kadar aksiyon ertelenir. Varsayılan timeout aşılırsa hata fırlatılır.

## waitForSelector

Belirli bir selector'ın karşılanmasını bekler:

```typescript
// Element görünene kadar bekle
await page.waitForSelector('.sonuc-mesaji');

// Gizlenene kadar bekle
await page.waitForSelector('.yukleyici', { state: 'hidden' });

// Attached/detached
await page.waitForSelector('#dynamic', { state: 'attached' });
await page.waitForSelector('#removed', { state: 'detached' });

// Timeout özelleştirme
await page.waitForSelector('.modal', { timeout: 10000 });
```

⚠️ **Dikkat**: Genelde `expect(locator).toBeVisible()` tercih edilir çünkü assertion + retry birlikte çalışır ve daha okunabilirdir.

## waitForURL

URL değişimini bekler:

```typescript
// Tam URL veya regex
await page.waitForURL('https://example.com/dashboard');
await page.waitForURL(/\/dashboard/);

// Navigasyon sırasında
await page.getByRole('link', { name: 'Dashboard' }).click();
await page.waitForURL(/dashboard/);
```

## waitForLoadState

Sayfa yükleme durumlarını bekler:

```typescript
// DOMContentLoaded - DOM hazır
await page.waitForLoadState('domcontentloaded');

// load - Tüm kaynaklar (resimler, stiller) yüklendi
await page.waitForLoadState('load');

// networkidle - 500ms süreyle ağ isteği yok
await page.waitForLoadState('networkidle');
```

`page.goto()` zaten `load` durumuna kadar bekler. SPA'larda `domcontentloaded` bazen yeterlidir.

## waitForResponse

Belirli bir API yanıtını bekler:

```typescript
// URL pattern ile
const [response] = await Promise.all([
  page.waitForResponse(resp => resp.url().includes('/api/users') && resp.status() === 200),
  page.getByRole('button', { name: 'Yükle' }).click(),
]);

const data = await response.json();
expect(data.users).toHaveLength(10);
```

Bu yöntem API çağrılarının tamamlanmasını doğrulamak için idealdir.

## waitForRequest

Belirli bir isteğin gönderilmesini bekler:

```typescript
const [request] = await Promise.all([
  page.waitForRequest(req => req.url().includes('/api/search')),
  page.getByPlaceholder('Ara').fill('test'),
]);

expect(request.postData()).toContain('test');
```

## waitForEvent

Sayfa/context olaylarını bekler:

```typescript
// Yeni sayfa (popup)
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.getByRole('link', { name: 'Yeni sekmede aç' }).click(),
]);

// İlk istek
const request = await page.waitForEvent('requestfinished', { 
  predicate: req => req.url().includes('/api/data') 
});
```

## waitForFunction

Özel bir koşulun sağlanmasını bekler:

```typescript
// Özel JavaScript koşulu
await page.waitForFunction(() => {
  return document.querySelectorAll('.yuklenen-item').length >= 5;
}, { timeout: 10000 });

// Argüman ile
await page.waitForFunction(
  (count) => document.querySelectorAll('tr').length >= count,
  5,
  { timeout: 5000 }
);
```

## Timeout Yönetimi

### Global ve Test Seviyesi

```typescript
// playwright.config.ts
export default defineConfig({
  timeout: 60000,        // Her test için
  expect: { timeout: 10000 },  // Her assertion için
});

// Tek test
test('uzun test', async ({ page }) => {
  test.setTimeout(120000);
  // ...
});

// Tek aksiyon
await page.getByRole('button').click({ timeout: 15000 });
```

### Hiyerarşi

1. Aksiyon/assertion timeout (en spesifik)
2. Test timeout
3. Global config timeout
4. Varsayılan (30 saniye test, 5 saniye assertion)

## expect Auto-Retry

`expect` assertion'ları otomatik retry yapar. Element hemen hazır değilse timeout'a kadar dener:

```typescript
// Bu assertion, element görünene veya 5 saniyeye kadar (varsayılan) tekrarlanır
await expect(page.getByText('İşlem tamamlandı')).toBeVisible();
```

Bu, `waitForSelector` + ayrı assertion yerine tek satırda çözüm sağlar.

## Flaky Testler

**Flaky test**: Bazen geçen, bazen kalan test. Genel sebepler:

1. **Timing**: Sabit `waitForTimeout` veya yetersiz bekleme
2. **Race condition**: Paralel işlemlerin sırası belirsiz
3. **Test izolasyonu**: Testler birbirini etkiliyor
4. **Harici bağımlılıklar**: Ağ, saat, rastgele veri

### Çözümler

```typescript
// ❌ Flaky
await page.getByRole('button').click();
await page.waitForTimeout(2000);  // Her zaman 2 saniye bekler
await expect(page.getByText('Sonuç')).toBeVisible();

// ✅ Güvenilir
await page.getByRole('button').click();
await expect(page.getByText('Sonuç')).toBeVisible();  // Görünene kadar bekler
```

## Race Condition

Birden fazla asenkron işlem birbiriyle yarışıyorsa `Promise.all` kullanın:

```typescript
// Navigasyon + response bekleme
await Promise.all([
  page.waitForURL(/dashboard/),
  page.waitForResponse(resp => resp.url().includes('/api/session')),
  page.getByRole('button', { name: 'Giriş' }).click(),
]);
```

Böylece hem navigasyon hem API cevabı garanti altına alınır.

## En İyi Uygulamalar

1. **Otomatik beklemeden faydalanın**: Playwright'un actionability check'lerine güvenin.
2. **expect kullanın**: `waitForSelector` yerine `expect(locator).toBeVisible()`.
3. **waitForTimeout'tan kaçının**: Koşula dayalı bekleme tercih edin.
4. **API için waitForResponse**: Veri yüklemesini doğrulamak için ideal.
5. **Timeout'ları makul tutun**: Çok düşük flaky, çok yüksek yavaş testlere yol açar.
6. **Test izolasyonu**: Her test kendi `page` ve `context` ile çalışmalı.
7. **Retry stratejisi**: CI'da `retries: 2` flaky'leri azaltabilir ama kök nedenini çözün.

💡 **İpucu**: Sorun yaşadığınızda `trace: 'on'` ile testi çalıştırın. Trace viewer'da her adımın timing'ini inceleyebilirsiniz.

---

📝 **Özet**:
- Playwright otomatik actionability check ile çoğu manuel wait'i ortadan kaldırır.
- `waitForSelector`, `waitForURL`, `waitForLoadState` sayfa durumu için.
- `waitForResponse`, `waitForRequest` ağ istekleri için.
- `expect` auto-retry ile koşula dayalı bekleme sağlar.
- `waitForTimeout` flaky testlere yol açar; kaçının.
- Timeout'ları hiyerarşik (global → test → aksiyon) yapılandırın.
