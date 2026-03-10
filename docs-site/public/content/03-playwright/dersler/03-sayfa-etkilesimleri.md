# Ders 3: Sayfa Etkileşimleri

## Giriş

Bu derste Playwright ile sayfa elemanlarıyla nasıl etkileşime geçeceğimizi öğreneceğiz. Tıklama, yazı yazma, dropdown seçimi, dosya yükleme gibi yaygın kullanıcı aksiyonlarını Playwright API'leri ile gerçekleştireceğiz.

## click() ve dblclick()

Tek ve çift tıklama işlemleri:

```typescript
import { test } from '@playwright/test';

test('tıklama örnekleri', async ({ page }) => {
  await page.goto('https://example.com');

  // Tek tıklama
  await page.getByRole('link', { name: 'More information' }).click();

  // Çift tıklama
  await page.locator('.editable-cell').dblclick();

  // Modifier tuşlarla tıklama
  await page.getByRole('link').click({ modifiers: ['Control'] }); // Ctrl+Tıklama
  await page.getByRole('link').click({ button: 'right' });        // Sağ tıklama

  // Belirli pozisyona tıklama
  await page.locator('.canvas').click({ position: { x: 100, y: 50 } });
});
```

💡 **İpucu:** `click()` çağrılmadan önce Playwright otomatik olarak elementi scroll eder, görünür yapar ve tıklanabilir olana kadar bekler.

## fill() vs type() Farkı

**fill()**: Input'u önce temizler, sonra metni anında yazar. Input event'lerini tetikler ama tuş tuş yazma simülasyonu yapmaz.

```typescript
// fill() - hızlı, input'u temizler, anında yazar
await page.getByLabel('Kullanıcı adı').fill('admin');
```

**type()**: Karakter karakter, gerçek kullanıcı gibi yazar. `keyboard.delay` ile tuşlar arası bekleme eklenebilir.

```typescript
// type() - karakter karakter, yavaş
await page.getByLabel('Arama').type('Playwright', { delay: 100 });

// Özel tuşlar için type
await page.getByLabel('Arama').type('Playwright', { delay: 50 });
```

| fill() | type() |
|--------|--------|
| Hızlı | Yavaş (karakter karakter) |
| Input'u temizler | Mevcut metne ekler |
| Autocomplete tetiklemez | Autocomplete tetikleyebilir |
| Özel tuşlar yok | Enter, Tab vb. destekler |

## clear() ile Alanı Temizleme

```typescript
const input = page.getByLabel('Arama');
await input.fill('eski değer');
await input.clear();
await input.fill('yeni değer');
```

💡 **İpucu:** `fill()` zaten önce clear yapar, ayrıca `clear()` çağırmanıza gerek yoktur.

## check() ve uncheck() - Checkbox

```typescript
// Checkbox işaretle
await page.getByRole('checkbox', { name: 'Hatırla beni' }).check();

// Checkbox işareti kaldır
await page.getByRole('checkbox', { name: 'Bülten al' }).uncheck();

// Zaten işaretliyse check() hata vermez
await page.getByLabel('Şartları kabul ediyorum').check({ force: true });
```

⚠️ **Dikkat:** Element görünür değilse veya üzerinde başka element varsa `force: true` kullanabilirsiniz; ancak bu gerçek kullanıcı davranışını simüle etmez.

## selectOption() - Dropdown

```typescript
// Tek seçim - value, label veya index ile
await page.getByLabel('Ülke').selectOption('tr');
await page.getByLabel('Ülke').selectOption({ label: 'Türkiye' });
await page.getByLabel('Ülke').selectOption({ index: 2 });

// Çoklu seçim
await page.getByLabel('İlgi alanları').selectOption(['teknoloji', 'spor']);

// Label array ile
await page.getByLabel('Şehirler').selectOption([{ label: 'İstanbul' }, { label: 'Ankara' }]);
```

## hover() - Fare Üzerine Gelme

```typescript
// Mouse'u elementin üzerine getir
await page.getByRole('menuitem', { name: 'Ürünler' }).hover();
await page.getByRole('link', { name: 'Oyun Konsolları' }).click();

// Tooltip göstermek için
await page.locator('.info-icon').hover();
await expect(page.locator('.tooltip')).toBeVisible();
```

## focus() ve blur()

```typescript
// Elemente odaklan
await page.getByLabel('E-posta').focus();
await page.keyboard.type('test@example.com');

// Odaktan çık (blur tetikler, change event vb.)
await page.getByLabel('E-posta').blur();
```

## press() - Klavye Tuşu Basma

```typescript
// Tek tuş
await page.getByLabel('Arama').press('Enter');
await page.getByLabel('Arama').press('Escape');
await page.getByLabel('Arama').press('Tab');

// Kısayol
await page.getByLabel('Arama').press('Control+a');
await page.getByLabel('Arama').press('Meta+k'); // Cmd+K Mac'te
```

## keyboard.type(), keyboard.press(), keyboard.down(), keyboard.up()

`page.keyboard` API'si ile detaylı klavye kontrolü:

```typescript
// Karakter yazma
await page.keyboard.type('Merhaba Dünya');

// Tuş basma (bas-bırak)
await page.keyboard.press('Enter');

// Tuş basılı tutma
await page.keyboard.down('Shift');
await page.keyboard.type('büyük harfler');
await page.keyboard.up('Shift');

// Kısayol
await page.keyboard.press('Control+c');
await page.keyboard.press('Control+v');
```

## mouse.click(), mouse.dblclick(), mouse.move()

Düşük seviye mouse kontrolü:

```typescript
// Belirli koordinata tıklama
await page.mouse.click(100, 200);

// Çift tıklama
await page.mouse.dblclick(150, 150);

// Mouse hareketi
await page.mouse.move(300, 400);
await page.mouse.down();
await page.mouse.move(350, 450);
await page.mouse.up();
```

## dragTo() - Sürükle Bırak

```typescript
// Elementi sürükle
await page.locator('.draggable-item').dragTo(page.locator('.drop-zone'));

// Pozisyon ile
const source = page.locator('#item-1');
const target = page.locator('#zone');
await source.dragTo(target);
```

## setInputFiles() - Dosya Yükleme

```typescript
// Tek dosya
await page.getByLabel('Dosya yükle').setInputFiles('path/to/file.pdf');

// Birden fazla dosya
await page.getByLabel('Dosya yükle').setInputFiles(['file1.jpg', 'file2.jpg']);

// Buffer ile (dinamik içerik)
await page.getByLabel('Dosya yükle').setInputFiles({
  name: 'test.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('test içeriği'),
});
```

## screenshot() - Ekran Görüntüsü

```typescript
// Tüm sayfa
await page.screenshot({ path: 'screenshot.png' });

// Sadece element
await page.locator('.dashboard').screenshot({ path: 'dashboard.png' });

// Full page
await page.screenshot({ path: 'full-page.png', fullPage: true });

// Mask (hassas verileri gizle)
await page.screenshot({
  path: 'masked.png',
  mask: [page.locator('.password-field')],
});
```

## evaluate() - JavaScript Çalıştırma

Sayfa context'inde JavaScript çalıştırma:

```typescript
// Değer döndürme
const title = await page.evaluate(() => document.title);

// Parametre geçirme
const result = await page.evaluate(({ a, b }) => a + b, { a: 10, b: 20 });

// Element referansı
const count = await page.evaluate(() => {
  return document.querySelectorAll('.item').length;
});

// DOM manipülasyonu (dikkatli kullanın!)
await page.evaluate(() => {
  (window as any).scrollTo(0, document.body.scrollHeight);
});
```

⚠️ **Dikkat:** `evaluate()` testleri kırılgan yapabilir. Mümkün olduğunca Playwright API'lerini kullanın.

## waitForTimeout() (ve Neden Dikkatli Kullanılmalı)

```typescript
// Sabit bekleme - KAÇININ
await page.waitForTimeout(2000);
```

**Neden kötü?**
- Gereksiz yavaşlatır (2 sn her zaman beklenir)
- Flaky—bazen 2 sn yeterli olmayabilir
- Race condition'ı gizler

**Ne zaman kabul edilebilir?**
- Animasyon tamamlanması
- Gerçekten sabit gecikme olan bir şey

**Alternatif:** `expect().toBeVisible()` gibi assertion'lar auto-retry yapar; koşul sağlanana kadar bekler.

## Birden Fazla Etkileşimi Zincirleme

```typescript
test('zincirleme örnek', async ({ page }) => {
  await page.goto('/login');
  
  await page.getByLabel('E-posta').fill('user@example.com');
  await page.getByLabel('Şifre').fill('sifre123');
  await page.getByRole('button', { name: 'Giriş' }).click();
  
  await expect(page).toHaveURL(/dashboard/);
  await page.getByRole('link', { name: 'Ürünler' }).click();
  await page.getByPlaceholder('Ara...').fill('laptop');
  await page.getByPlaceholder('Ara...').press('Enter');
  
  await page.locator('.product-card').first().click();
  await page.getByRole('button', { name: 'Sepete Ekle' }).click();
});
```

## Gerçek Dünya Senaryoları

### Login Formu

```typescript
test('başarılı giriş', async ({ page }) => {
  await page.goto('https://example.com/login');
  
  await page.getByLabel('Kullanıcı adı').fill('testuser');
  await page.getByLabel('Şifre').fill('Test123!');
  await page.getByRole('button', { name: 'Giriş Yap' }).click();
  
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByText('Hoş geldin, testuser')).toBeVisible();
});
```

### Arama İşlemi

```typescript
test('ürün arama', async ({ page }) => {
  await page.goto('https://shop.example.com');
  
  await page.getByPlaceholder('Ürün ara').fill('wireless mouse');
  await page.getByPlaceholder('Ürün ara').press('Enter');
  
  await expect(page).toHaveURL(/search/);
  const results = page.locator('.product-item');
  await expect(results).toHaveCount(5);
});
```

### Dropdown Seçim ve Form Gönderimi

```typescript
test('form doldurma', async ({ page }) => {
  await page.goto('/contact');
  
  await page.getByLabel('Ad').fill('Ahmet');
  await page.getByLabel('Soyad').fill('Yılmaz');
  await page.getByLabel('Ülke').selectOption('Türkiye');
  await page.getByLabel('Şehir').selectOption({ label: 'İstanbul' });
  await page.getByLabel('Mesaj').fill('Test mesajı');
  await page.getByRole('checkbox', { name: 'KVKK onayı' }).check();
  await page.getByRole('button', { name: 'Gönder' }).click();
  
  await expect(page.getByText('Mesajınız alındı')).toBeVisible();
});
```

---

# 📝 Özet

- **click()** ve **dblclick()** tıklama aksiyonları için
- **fill()** hızlı input doldurma, **type()** karakter karakter yazma
- **check()** / **uncheck()** checkbox'lar için
- **selectOption()** dropdown seçimi için
- **hover()** tooltip ve menü açma için
- **press()** klavye tuşları için
- **dragTo()** sürükle-bırak için
- **setInputFiles()** dosya yükleme için
- **screenshot()** ekran görüntüsü almada
- **evaluate()** sayfa içi JS çalıştırmada
- **waitForTimeout()** mümkün olduğunca kaçının
- Etkileşimleri zincirleyerek gerçekçi senaryolar yazın
