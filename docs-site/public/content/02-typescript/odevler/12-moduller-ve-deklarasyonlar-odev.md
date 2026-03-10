# Ders 12 - Modüller ve Deklarasyonlar Ödevleri

Bu ödev seti import type, .d.ts dosyaları, module augmentation, @types paketleri ve migration üzerinedir.

---

## Egzersiz 1: import type Kullanımı
**Zorluk:** 🟢 Kolay

Bir modülde `Kullanici` tipini export edin. Başka bir modülde `import type { Kullanici } from "./..."` ile sadece tipi import edin. `import type` kullandığınızda derlenmiş JS çıktısında bu import'un olmadığını kontrol edin (type-only import elenir).

**Beklenen:** Runtime'da gereksiz import yok; sadece tip bilgisi için kullanım.

---

## Egzersiz 2: .d.ts Dosyası Yazma
**Zorluk:** 🟡 Orta

`types/utils.d.ts` dosyası oluşturun. İçinde `declare function formatTarih(tarih: Date): string` ve `declare const API_URL: string` tanımlayın. Bu fonksiyon ve sabiti başka bir `.ts` dosyasında kullanın (implementasyon olmadan; sadece çağrı). 

**Beklenen:** Deklarasyon dosyası sayesinde TypeScript tip kontrolü yapar; implementasyon ayrı bir `.js` dosyasında olabilir.

---

## Egzersiz 3: Module Augmentation
**Zorluk:** 🔴 Zor

`Express` (veya benzeri) `Request` tipine özel property ekleyin. `express.d.ts` veya ayrı `augment.d.ts` dosyasında:

```typescript
declare global {
  namespace Express {
    interface Request {
      kullaniciId?: number;
    }
  }
}
```

`Request` kullanan bir handler yazın; `req.kullaniciId` erişiminin tanındığını doğrulayın.

💡 **İpucu:** `export {}` ile dosyayı module yapın; aksi halde augmentation global olmaz.

---

## Egzersiz 4: @types Paketi
**Zorluk:** 🟢 Kolay

Tip tanımı olmayan bir npm paketi seçin (örn. `lodash` olmayan küçük bir paket). `@types/paket-adi` yükleyin veya yoksa `npm info @types/paket-adi` ile kontrol edin. `@types/node` kullanarak `process.env` veya `__dirname` tiplerini inceleyin.

**Beklenen:** Definely types ile JS kütüphanelerinde tip desteği.

---

## Egzersiz 5: JS'den TS'ye Migration
**Zorluk:** 🔴 Zor

Mevcut bir `.js` dosyasını `.ts`'ye dönüştürün (veya basit bir JS dosyası oluşturup dönüştürün). Önce `allowJs: true` ile JS'i olduğu gibi kabul edin. Sonra `checkJs: true` ile JS'deki hataları görün. Adım adım tip ekleyerek tam TS'ye geçin.

**Beklenen:** Kademeli migration stratejisi; büyük projelerde tek seferde dönüşüm yerine kademeli geçiş.

---

## Egzersiz 6: tsconfig paths
**Zorluk:** 🟡 Orta

`tsconfig.json`'da `paths` ayarlayın:
```json
"baseUrl": ".",
"paths": {
  "@utils/*": ["src/utils/*"],
  "@/*": ["src/*"]
}
```

`import { birFonksiyon } from "@utils/yardimci"` gibi bir import yazın. `baseUrl` ve `paths` sayesinde uzun göreli yollar yerine alias kullanımı.

**Beklenen:** Temiz import yolları; build araçları (webpack, vite) için de `paths` yapılandırması gerekebilir.

---

## Bonus: Ambient Module Declaration
**Zorluk:** 🔴 Zor

`.d.ts` dosyasında `declare module "my-legacy-lib"` ile tip tanımı olmayan bir modülü tanımlayın. `export =` veya `export {}` ile modül yapısını belirleyin. Bu modülü `import x from "my-legacy-lib"` ile kullanın.

---
