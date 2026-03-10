# Utility Types

Bu derste TypeScript'in hazır **utility type**'larını öğreneceksiniz. Bu tipler mevcut tiplerden yeni tipler türetmenizi sağlar; tekrar yazmadan tutarlı ve güvenli tip dönüşümleri yaparsınız.

---

## Utility Types Nedir?

**Utility type**, var olan bir tipi alıp **farklı bir varyasyonunu** üreten yapılardır. Örneğin tüm alanları opsiyonel yapmak, belirli alanları seçmek veya dönüş tipini çıkarmak için kullanılır.

---

## Partial\<T\>

`Partial<T>`, `T`'nin tüm property'lerini **opsiyonel** yapar:

```typescript
interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

type KullaniciGuncelleme = Partial<Kullanici>;
// { id?: number; isim?: string; email?: string }

const guncelleme: KullaniciGuncelleme = { isim: "Yeni İsim" };
```

---

## Required\<T\>

`Required<T>`, tüm opsiyonel alanları **zorunlu** yapar:

```typescript
interface Ayarlar {
  tema?: string;
  dil?: string;
}

type ZorunluAyarlar = Required<Ayarlar>;
// { tema: string; dil: string }
```

---

## Readonly\<T\>

`Readonly<T>`, tüm property'leri **sadece okunur** yapar:

```typescript
interface Nokta {
  x: number;
  y: number;
}

const nokta: Readonly<Nokta> = { x: 10, y: 20 };
// nokta.x = 5;  // ❌ Hata
```

---

## Pick\<T, K\>

`Pick<T, K>`, `T`'den sadece `K` anahtarlarını seçer:

```typescript
interface Kullanici {
  id: number;
  isim: string;
  email: string;
  sifre: string;
}

type KullaniciOzet = Pick<Kullanici, "id" | "isim" | "email">;
// { id: number; isim: string; email: string }
```

💡 **İpucu:** API'den hassas alanları çıkarmak için kullanışlıdır.

---

## Omit\<T, K\>

`Omit<T, K>`, `T`'den `K` anahtarlarını **çıkarır**:

```typescript
type KullaniciOlustur = Omit<Kullanici, "id">;
// { isim: string; email: string; sifre: string }
```

---

## Record\<K, T\>

`Record<K, T>`, `K` anahtarlarına `T` tipinde değer atayan obje tipi oluşturur:

```typescript
type Renk = "kirmizi" | "yesil" | "mavi";
type RenkKodu = Record<Renk, string>;

const kodlar: RenkKodu = {
  kirmizi: "#ff0000",
  yesil: "#00ff00",
  mavi: "#0000ff"
};
```

---

## Exclude\<T, U\>

`Exclude<T, U>`, `T` union'ından `U`'ya atanabilen tipleri **çıkarır**:

```typescript
type A = "a" | "b" | "c";
type B = Exclude<A, "b">;  // "a" | "c"
```

---

## Extract\<T, U\>

`Extract<T, U>`, `T`'den `U`'ya atanabilen tipleri **seçer**:

```typescript
type Mix = string | number | boolean;
type OnlyString = Extract<Mix, string>;  // string
```

---

## NonNullable\<T\>

`NonNullable<T>`, `T`'den `null` ve `undefined`'ı **çıkarır**:

```typescript
type T = string | null | undefined;
type Safe = NonNullable<T>;  // string
```

---

## ReturnType\<T\>

`ReturnType<T>`, fonksiyon tipi `T`'nin **dönüş tipini** çıkarır:

```typescript
function topla(a: number, b: number): number {
  return a + b;
}

type Sonuc = ReturnType<typeof topla>;  // number
```

---

## Parameters\<T\>

`Parameters<T>`, fonksiyonun **parametre tiplerini** tuple olarak çıkarır:

```typescript
function greet(isim: string, yas: number): void {}
type GreetParams = Parameters<typeof greet>;  // [string, number]
```

---

## InstanceType\<T\>

`InstanceType<T>`, constructor tipi `T`'nin **örnek tipini** çıkarır:

```typescript
class Kullanici {
  constructor(public isim: string) {}
}

type KullaniciInstance = InstanceType<typeof Kullanici>;  // Kullanici
```

---

## Awaited\<T\>

`Awaited<T>` (TS 4.5+), `T` içindeki `Promise`'leri **açarak** sonuç tipini verir:

```typescript
type A = Awaited<Promise<string>>;           // string
type B = Awaited<Promise<Promise<number>>>;  // number
```

---

## Utility Type'ları Birleştirme

Utility type'lar **iç içe** kullanılabilir:

```typescript
type ApiKullanici = Readonly<Pick<Kullanici, "id" | "isim" | "email">>;
type FormGuncelleme = Partial<Pick<Kullanici, "isim" | "email">>;
```

---

## Kendi Utility Type'ını Yazma

```typescript
type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};
```

---

## Gerçek Dünya Örnekleri

### API Request/Response

```typescript
type CreateKullaniciBody = Omit<Kullanici, "id" | "createdAt">;
type UpdateKullaniciBody = Partial<Omit<Kullanici, "id" | "createdAt">>;
```

### Form State

```typescript
type FormHatalari = Partial<Record<keyof FormAlanlari, string>>;
```

---

⚠️ **Dikkat:** `ReturnType` ve `Parameters` için `typeof` ile fonksiyon referansı geçmeniz gerekir.

---

## 📝 Özet

- **Partial**, **Required**, **Readonly**: Alan zorunluluğu ve değiştirilebilirlik
- **Pick**, **Omit**: Belirli alanları seçme veya çıkarma
- **Record**: Anahtar-değer haritalama
- **Exclude**, **Extract**: Union üzerinde filtreleme
- **NonNullable**: null/undefined çıkarma
- **ReturnType**, **Parameters**: Fonksiyon tiplerinden bilgi çıkarma
- **InstanceType**: Sınıf örnek tipi
- **Awaited**: Promise sonuç tipi
