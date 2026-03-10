# 06 - Page Object Model (POM)

## POM Nedir?

**Page Object Model (POM)**, test otomasyonunda sayfa yapısını ve etkileşimlerini soyutlayan bir tasarım kalıbıdır. Her sayfa için bir sınıf oluşturulur; bu sınıf sayfadaki elementleri (locator) ve yapılabilecek aksiyonları (metodlar) içerir.

### Avantajları

- **Tekrar kullanım**: Aynı sayfa birden fazla testte kullanılabilir
- **Bakım kolaylığı**: UI değişince sadece Page sınıfı güncellenir
- **Okunabilirlik**: Testler iş mantığını odaklanır, selector detayları gizlenir
- **Tutarlılık**: Locator'lar tek yerde tanımlanır
- **DRY prensibi**: Don't Repeat Yourself

## Temel Yapı

```
tests/
├── pages/
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   └── CartPage.ts
├── fixtures/
│   └── test.ts
└── auth.spec.ts
```

## Page Sınıfı Oluşturma

Temel bir Page Object örneği:

```typescript
// pages/LoginPage.ts
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(readonly page: Page) {}

  // Locator'lar özellik olarak
  readonly emailInput = this.page.getByLabel('E-posta');
  readonly passwordInput = this.page.getByLabel('Şifre');
  readonly submitButton = this.page.getByRole('button', { name: 'Giriş Yap' });
  readonly errorMessage = this.page.getByRole('alert');

  // Navigasyon
  async goto() {
    await this.page.goto('/login');
  }

  // Aksiyon metotları
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }
}
```

## Locator'lar Özellik Olarak

Locator'ları sınıf özelliği yapmak temiz ve yeniden kullanılabilir kod sağlar:

```typescript
export class ProductPage {
  constructor(readonly page: Page) {}

  readonly productTitle = this.page.getByRole('heading', { level: 1 });
  readonly addToCartBtn = this.page.getByRole('button', { name: 'Sepete Ekle' });
  readonly price = this.page.locator('.price');
  readonly quantitySelect = this.page.getByLabel('Adet');
}
```

💡 **İpucu**: `readonly` kullanarak locator'ların yanlışlıkla değiştirilmesini önleyin.

## Aksiyon Metotları

Her sayfa için anlamlı metotlar tanımlayın:

```typescript
export class CartPage {
  constructor(readonly page: Page) {}

  readonly items = this.page.getByRole('listitem');
  readonly checkoutButton = this.page.getByRole('button', { name: 'Ödemeye Geç' });

  async removeItem(productName: string) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Kaldır' })
      .click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async getItemCount() {
    return this.items.count();
  }
}
```

## Birden Fazla Page Object

Testlerde farklı sayfaları bir arada kullanın:

```typescript
// auth.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('giriş sonrası ana sayfa', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.goto();
  await loginPage.login('user@test.com', 'sifre123');

  await expect(homePage.welcomeMessage).toBeVisible();
});
```

## Kalıtım (Inheritance)

Ortak sayfa davranışları için base class:

```typescript
// pages/BasePage.ts
import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected page: Page, protected path: string) {}

  async goto() {
    await this.page.goto(this.path);
  }

  async getTitle() {
    return this.page.title();
  }
}

// pages/LoginPage.ts
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, '/login');
  }

  readonly emailInput = this.page.getByLabel('E-posta');
  readonly passwordInput = this.page.getByLabel('Şifre');
  readonly submitButton = this.page.getByRole('button', { name: 'Giriş Yap' });

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

## Component Object Pattern

Tekrarlayan UI bileşenleri (navbar, modal, footer) için ayrı sınıflar:

```typescript
// components/Navbar.ts
import { Page } from '@playwright/test';

export class Navbar {
  constructor(private page: Page, private scope = page.locator('nav')) {}

  readonly homeLink = this.scope.getByRole('link', { name: 'Ana Sayfa' });
  readonly cartLink = this.scope.getByRole('link', { name: 'Sepet' });
  readonly userMenu = this.scope.getByRole('button', { name: 'Kullanıcı' });

  async goToCart() {
    await this.cartLink.click();
  }
}

// pages/HomePage.ts
import { Page } from '@playwright/test';
import { Navbar } from '../components/Navbar';

export class HomePage {
  readonly navbar = new Navbar(this.page);

  constructor(readonly page: Page) {}

  async openCart() {
    await this.navbar.goToCart();
  }
}
```

## Fixture Entegrasyonu

Playwright `test.extend()` ile POM'u fixture'a bağlayabilirsiniz:

```typescript
// fixtures/test.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

export const test = base.extend<{
  loginPage: LoginPage;
  homePage: HomePage;
  cartPage: CartPage;
}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
```

Test dosyasında:

```typescript
import { test, expect } from '../fixtures/test';

test('sepete ürün ekleme', async ({ page, loginPage, homePage, cartPage }) => {
  await loginPage.goto();
  await loginPage.login('user@test.com', 'sifre123');

  await homePage.goto();
  await homePage.addProductToCart('Laptop');

  await cartPage.goto();
  await expect(cartPage.items).toHaveCount(1);
});
```

## Gerçek Dünya E-Ticaret Örneği

```typescript
// pages/ProductListPage.ts
import { Page } from '@playwright/test';

export class ProductListPage {
  constructor(readonly page: Page) {}

  readonly searchInput = this.page.getByPlaceholder('Ürün ara');
  readonly productCards = this.page.locator('.product-card');
  readonly sortSelect = this.page.getByLabel('Sırala');

  async goto() {
    await this.page.goto('/products');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async sortBy(sortOption: string) {
    await this.sortSelect.selectOption(sortOption);
  }

  async addToCart(productName: string) {
    await this.productCards
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Sepete Ekle' })
      .click();
  }
}

// pages/CheckoutPage.ts
import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(readonly page: Page) {}

  readonly emailInput = this.page.getByLabel('E-posta');
  readonly addressInput = this.page.getByLabel('Adres');
  readonly payButton = this.page.getByRole('button', { name: 'Ödemeyi Tamamla' });
  readonly orderConfirmation = this.page.getByText('Siparişiniz alındı');

  async fillShippingInfo(email: string, address: string) {
    await this.emailInput.fill(email);
    await this.addressInput.fill(address);
  }

  async completePayment() {
    await this.payButton.click();
  }

  async isOrderConfirmed() {
    return this.orderConfirmation.isVisible();
  }
}
```

Tam akış testi:

```typescript
test('E2E alışveriş', async ({ page, loginPage, productListPage, cartPage, checkoutPage }) => {
  await loginPage.goto();
  await loginPage.login('musteri@test.com', 'sifre123');

  await productListPage.goto();
  await productListPage.search('Laptop');
  await productListPage.addToCart('Dizüstü Bilgisayar X');

  await cartPage.goto();
  await cartPage.proceedToCheckout();

  await checkoutPage.fillShippingInfo('musteri@test.com', 'Test Mah. No:1');
  await checkoutPage.completePayment();

  await expect(checkoutPage.orderConfirmation).toBeVisible();
});
```

## En İyi Uygulamalar

1. **Tek sorumluluk**: Her Page sadece o sayfaya ait olanları içersin
2. **Metotlar iş akışı odaklı olsun**: `login()` gibi anlamlı isimler
3. **Assertion'ları testte tutun**: Page sınıfı assertion içermesin
4. **Locator'ları geciktirmeyin**: Constructor'da tanımlayın (lazy zaten)
5. **Kısa metotlar**: Uzun akışları daha küçük metotlara bölün
6. **Base URL**: `page.goto()` için baseURL kullanın

## Anti-Patternler

```typescript
// ❌ Page içinde assertion
async loginAndAssert() {
  await this.submitButton.click();
  await expect(this.page).toHaveURL(/dashboard/);  // Test tarafında olmalı
}

// ❌ Çok fazla parametre
async fillForm(a: string, b: string, c: string, d: number, e: boolean) {}
// ✅ Obje kullanın
async fillForm(data: FormData) {}

// ❌ Test verisi Page'e
readonly testUser = 'admin@test.com';  // Config veya test'te olsun

// ❌ Aşırı soyutlama
// Her tıklama için ayrı metot gereksiz; doğrudan locator kullanılabilir
```

---

📝 **Özet**:
- POM sayfa yapısını ve etkileşimlerini tek yerde toplar.
- Locator'lar özellik, aksiyonlar metot olarak tanımlanır.
- Base class ile ortak davranış paylaşılır.
- Component Object tekrarlayan UI için kullanılır.
- Fixture ile Page nesneleri testlere kolayca enjekte edilir.
- Assertion'lar testte kalmalı; Page sadece aksiyon ve locator sağlar.
- DRY ve bakım kolaylığı için POM kullanın, ancak aşırı soyutlamadan kaçının.
