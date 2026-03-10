# Modüller ve Deklarasyonlar

Bu derste TypeScript **modül sistemi**, tip deklarasyonları (`.d.ts`), `declare` anahtar sözcüğü ve `tsconfig` gelişmiş ayarlarını öğreneceksiniz. JavaScript'ten TypeScript'e geçişte ve üçüncü parti kütüphaneleri kullanırken bu konular kritik öneme sahiptir.

---

## TypeScript Modül Sistemi

TypeScript, ES modülleri (`import`/`export`) ve CommonJS (`require`/`module.exports`) destekler. `tsconfig.json` içindeki `module` ve `moduleResolution` ayarları derleme çıktısını belirler.

```typescript
// ES Module - export
export const PI = 3.14159;
export function topla(a: number, b: number): number {
  return a + b;
}

export default class HesapMakinesi {}

// ES Module - import
import HesapMakinesi, { PI, topla } from "./hesap";
```

---

## import type ve export type

TypeScript 3.8+ ile **sadece tip** içe aktarmak için `import type` kullanılır. Bu import'lar derleme sonrasında tamamen kaldırılır:

```typescript
// Sadece tip import - JS çıktısında yok
import type { Kullanici } from "./types";
import type { Config } from "./config";

const kullanici: Kullanici = { id: 1, isim: "Ali" };

// Karışık: hem tip hem değer
import { Kullanici, kullaniciFactory } from "./api";
```

💡 **İpucu:** Sadece tip kullanıyorsanız `import type` kullanın; bundle boyutunu küçültür ve döngüsel bağımlılıkları azaltır.

---

## namespace

`namespace`, modüller yaygınlaşmadan önce kullanılan **global scope** gruplama yapısıdır. Güncel projelerde modüller tercih edilir:

```typescript
namespace Utils {
  export function formatTarih(t: Date): string {
    return t.toISOString();
  }

  export const VERSIYON = "1.0";
}

Utils.formatTarih(new Date());
Utils.VERSIYON;
```

⚠️ **Dikkat:** Modern TypeScript'te `namespace` yerine ES modülleri kullanın. `namespace` genelde `.d.ts` dosyalarında veya legacy kodda görülür.

---

## .d.ts Dosyaları

**Declaration dosyaları** (`.d.ts`), TypeScript'e bir JavaScript kütüphanesinin **tip bilgilerini** tanımlar. İçlerinde sadece tip tanımları bulunur; değer üretmezler.

```typescript
// types.d.ts
declare interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

declare function kullaniciGetir(id: number): Promise<Kullanici>;
```

---

## @types ve DefinitelyTyped

JavaScript ile yazılmış kütüphanelerin tip tanımları genelde **DefinitelyTyped** projesinde `@types/` paketleri olarak yayınlanır:

```bash
npm install --save-dev @types/node
npm install --save-dev @types/react
npm install --save-dev @types/lodash
```

TypeScript, `node_modules/@types` altındaki paketleri otomatik yükler.

💡 **İpucu:** Kütüphane adı `lodash` ise tip paketi `@types/lodash` olur. Bazı paketler (`typescript` gibi) kendi tiplerini içerir; `@types` gerekmez.

---

## declare Anahtar Sözcüğü

`declare` ile TypeScript'e bir değişkenin, fonksiyonun veya modülün **mevcut olduğunu** bildirirsiniz; tanımı başka yerde (ör. global script, CDN) sağlanır:

```typescript
// Global değişken
declare const API_URL: string;

// Global fonksiyon
declare function greet(isim: string): void;

// Modül deklarasyonu
declare module "eski-kutuphane" {
  export function eskiFonksiyon(x: number): string;
}
```

---

## Global Types

Projenin her yerinde kullanılacak tipler için `global.d.ts` veya `types` klasörü oluşturulur:

```typescript
// global.d.ts
declare global {
  interface Window {
    myApp: { version: string };
  }

  const __DEV__: boolean;
}

export {};
```

`export {}` dosyayı modül yapar; `declare global` bloğu global scope'a ekleme yapar.

---

## Module Augmentation

Mevcut modüllere **yeni tipler eklemek** için module augmentation kullanılır:

```typescript
// express.d.ts
import "express";

declare module "express" {
  interface Request {
    kullanici?: { id: number; isim: string };
  }
}
```

Böylece `req.kullanici` gibi özel alanlar tip güvenli şekilde kullanılabilir.

---

## tsconfig: paths ve baseUrl

`baseUrl` ve `paths` ile **alias** tanımlayarak import yollarını kısaltırsınız:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@utils/*": ["src/utils/*"],
      "@components/*": ["src/components/*"]
    }
  }
}
```

```typescript
import { formatDate } from "@utils/date";
import { Button } from "@components/Button";
```

---

## Project References

Büyük projeleri **alt projelere bölmek** için `references` kullanılır:

```json
{
  "references": [
    { "path": "./packages/shared" },
    { "path": "./packages/frontend" }
  ],
  "files": []
}
```

Her alt proje kendi `tsconfig.json`'ına sahiptir. `tsc --build` ile bağımlılık sırasına göre derleme yapılır.

---

## JS'ten TS'e Geçiş (Migration)

Mevcut JavaScript projesini TypeScript'e taşırken:

1. **AllowJs**: `allowJs: true` ile `.js` dosyaları korunur
2. **CheckJs**: `checkJs: true` ile JS dosyaları da tip kontrolüne alınır (opsiyonel)
3. **Adım adım**: Önce `tsconfig.json` ekleyin, `.ts` dosyalarını yavaşça ekleyin
4. **Deklarasyonlar**: JS API'leri için `.d.ts` yazın veya `// @ts-ignore` geçici kullanın

```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": false,
    "outDir": "./dist"
  },
  "include": ["src/**/*.ts", "src/**/*.js"]
}
```

---

## Gerçek Dünya Örnekleri

### Çevre Değişkeni Tipleri

```typescript
// env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: "development" | "production" | "test";
    API_URL: string;
    API_KEY?: string;
  }
}
```

### CSS Modules

```typescript
// css-modules.d.ts
declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}
```

### SVG ve Görsel Dosyaları

```typescript
// assets.d.ts
declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}
```

---

## 📝 Özet

- **Modül sistemi**: ES modules ve CommonJS desteği
- **import type / export type**: Sadece tip import'ları için
- **namespace**: Legacy gruplama; modüller tercih edilmeli
- **.d.ts**: Tip deklarasyon dosyaları
- **@types / DefinitelyTyped**: Üçüncü parti tip paketleri
- **declare**: Mevcut ama tanımsız değerleri bildirme
- **Module augmentation**: Mevcut modüllere tip ekleme
- **paths, baseUrl**: Import alias'ları
- **Project references**: Monorepo ve alt projeler
- **JS-to-TS migration**: allowJs, checkJs ile adım adım geçiş
