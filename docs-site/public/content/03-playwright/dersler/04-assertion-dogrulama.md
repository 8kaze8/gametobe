# 04 - Assertion ve Doğrulama

## expect() Giriş

Playwright, Vitest/Jest uyumlu `expect` kullanır. Assertion'lar test sonuçlarını doğrulamak için kritiktir:

```typescript
import { test, expect } from '@playwright/test';

test('değer kontrolü', async () => {
  const sayi = 42;
  expect(sayi).toBe(42);
  expect(sayi).not.toBe(0);
});
```

## Genel Assertion'lar (Generic)

Temel JavaScript değerleri için:

```typescript
// Eşitlik
expect(42).toBe(42);           // Strict equality (===)
expect({ a: 1 }).toEqual({ a: 1 });  // Deep equality

// Boolean
expect(true).toBeTruthy();
expect(false).toBeFalsy();

// Sayılar
expect(10).toBeGreaterThan(5);
expect(10).toBeGreaterThanOrEqual(10);
expect(5).toBeLessThan(10);

// Tip kontrolü
expect('metin').toContain('met');
expect([1, 2, 3]).toContain(2);
expect('hello').toMatch(/hel.o/);

// Null/Undefined
expect(null).toBeNull();
expect(undefined).toBeUndefined();
expect('değer').toBeDefined();

// Dizi
expect([1, 2, 3]).toHaveLength(3);
expect([]).toEqual([]);
```

## Sayfa Assertion'ları

Sayfa düzeyinde doğrulamalar:

```typescript
test('sayfa özellikleri', async ({ page }) => {
  await page.goto('https://example.com');

  // URL kontrolü
  await expect(page).toHaveURL('https://example.com');
  await expect(page).toHaveURL(/example\.com/);

  // Başlık kontrolü
  await expect(page).toHaveTitle('Example Domain');
  await expect(page).toHaveTitle(/Example/);
});
```

## Locator Assertion'ları

Element durumlarını kontrol etme:

### Görünürlük

```typescript
// Element görünür mü
await expect(page.getByRole('button', { name: 'Gönder' })).toBeVisible();

// Element gizli mi
await expect(page.getByRole('alert')).toBeHidden();

// Bağlanabilir (attached) mi
await expect(page.locator('#dynamic')).toBeAttached();

// DOM'dan ayrılmış mı
await expect(page.locator('#removed')).toBeDetached();
```

### Etkileşim Durumu

```typescript
// Etkin mi (tıklanabilir, yazılabilir)
await expect(page.getByRole('button')).toBeEnabled();
await expect(page.getByRole('button', { name: 'Yükleniyor' })).toBeDisabled();

// Editable mi (input/textarea)
await expect(page.getByRole('textbox')).toBeEditable();
await expect(page.getByRole('textbox', { name: 'Salt okunur' })).toBeReadOnly();

// Seçili mi (checkbox, radio)
await expect(page.getByLabel('Kabul')).toBeChecked();
await expect(page.getByLabel('Reddet')).not.toBeChecked();

// Varsayılan seçili (select option)
await expect(page.getByRole('option', { name: 'Türkiye' })).toBeSelected();
```

### Metin ve Değer

```typescript
// Metin içeriği
await expect(page.getByRole('heading')).toHaveText('Hoş Geldiniz');
await expect(page.locator('.message')).toHaveText(/Başarılı/);
await expect(page.locator('ul')).toContainText(['Öğe 1', 'Öğe 2']);

// Input değeri
await expect(page.getByLabel('E-posta')).toHaveValue('user@test.com');
await expect(page.getByLabel('Ara')).toHaveValue('');
```

### Attribute ve Class

```typescript
// Attribute
await expect(page.locator('a')).toHaveAttribute('href', '/login');
await expect(page.locator('img')).toHaveAttribute('src', /logo\.png/);

// Class
await expect(page.locator('.btn')).toHaveClass(/primary/);
await expect(page.locator('.item')).toHaveClass(['item', 'active']);
```

### Sayı (Count)

```typescript
// Kaç element eşleşiyor
await expect(page.getByRole('listitem')).toHaveCount(5);
await expect(page.locator('.error')).toHaveCount(0);
```

### Ekran Görüntüsü Karşılaştırma

```typescript
// Görsel regresyon testi
await expect(page.getByRole('main')).toHaveScreenshot('ana-sayfa.png');
await expect(page).toHaveScreenshot('tam-sayfa.png', { fullPage: true });
```

İlk çalıştırmada referans görsel oluşturulur, sonrakilerde karşılaştırılır.

## Soft Assertion (Yumuşak Doğrulama)

Varsayılan assertion başarısız olunca test hemen durur. `soft` ile tüm assertion'lar çalıştırılır, sonunda özet raporlanır:

```typescript
test('soft assertion örneği', async ({ page }) => {
  await page.goto('/form');

  await expect.soft(page.getByLabel('Ad')).toBeVisible();
  await expect.soft(page.getByLabel('Soyad')).toBeVisible();
  await expect.soft(page.getByLabel('E-posta')).toBeVisible();
  // Hepsi kontrol edilir, biri bile başarısız olursa test sonunda fail eder
});
```

## not Modifier

Tersini doğrulama:

```typescript
await expect(page.getByRole('alert')).not.toBeVisible();
await expect(page).not.toHaveURL(/login/);
await expect(page.getByLabel('Şifre')).not.toHaveValue('');
```

## Polling ve Auto-Retry

Playwright assertion'ları **otomatik olarak yeniden dener**. Element hemen görünmezse belirli aralıklarla tekrar kontrol eder:

```typescript
// Element 5 saniye içinde görünür olana kadar dener
await expect(page.getByText('Yükleme tamamlandı')).toBeVisible();

// Timeout özelleştirme
await expect(page.getByText('Geç geldi')).toBeVisible({ timeout: 10000 });
```

Bu özellik asenkron UI güncellemelerinde `waitForTimeout` kullanımını gereksiz kılar.

## En İyi Uygulamalar

1. **Anlamlı assertion**: Ne kontrol ettiğinizi bilin; `toBeVisible` ile `toExist` farklıdır.
2. **Tek sorumluluk**: Her assertion tek bir şeyi kontrol etmeli.
3. **Locator önceliği**: Assertion için de semantik locator kullanın.
4. **Timeout**: Varsayılan 5 saniye çoğu senaryo için yeterlidir; gerekirse artırın.
5. **Soft assertion**: Birden fazla bağımsız kontrolü raporlamak için kullanın.
6. **Görsel test**: UI değişikliklerini yakalamak için `toHaveScreenshot`; threshold ile tolerans ayarlayın.

```typescript
// ✅ İyi
await expect(page.getByRole('alert', { name: 'Başarılı' })).toBeVisible();
await expect(page.getByLabel('E-posta')).toHaveValue('test@test.com');

// ❌ Kötü
await expect(page.locator('div')).toBeVisible();  // Çok genel
await expect(true).toBe(true);  // Anlamsız
```

💡 **İpucu**: Assertion mesajları özelleştirilebilir: `expect(value, 'Açıklama').toBe(expected)` — hata durumunda debug'ı kolaylaştırır.

---

📝 **Özet**:
- `expect` hem genel hem Playwright'a özel assertion'ları destekler.
- Sayfa için: `toHaveURL`, `toHaveTitle`.
- Locator için: `toBeVisible`, `toBeEnabled`, `toHaveText`, `toHaveValue`, `toHaveAttribute`, `toHaveClass`, `toHaveCount`.
- `toHaveScreenshot` görsel regresyon için kullanılır.
- `expect.soft` ile birden fazla assertion çalıştırıp hepsini raporlayabilirsiniz.
- Assertion'lar otomatik retry ile flaky testleri azaltır.
