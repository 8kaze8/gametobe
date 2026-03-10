# Interface ve Type Farkları

Bu derste TypeScript'te nesne şekillerini tanımlamanın iki ana yolu olan **interface** ve **type alias** arasındaki farkları, ne zaman hangisini kullanacağınızı ve interface'in özel özelliklerini öğreneceksiniz.

---

## Interface Nedir?

**Interface**, bir nesnenin (veya sınıfın) sahip olması gereken **özellikleri ve metodları** tanımlayan bir sözleşmedir. JavaScript'te runtime'da karşılığı yoktur; sadece TypeScript için tip kontrolü sağlar.

```typescript
interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

const kullanici: Kullanici = {
  id: 1,
  isim: "Ahmet",
  email: "ahmet@example.com"
};
```

JavaScript'te `interface` diye bir kavram yoktu; bu tamamen TypeScript'in tip sistemiyle gelen bir yapıdır.

---

## Interface Tanımlama

Temel sözdizimi:

```typescript
interface Urun {
  id: number;
  ad: string;
  fiyat: number;
  stok: number;
}

const laptop: Urun = {
  id: 101,
  ad: "Dizüstü Bilgisayar",
  fiyat: 25000,
  stok: 15
};
```

Birden fazla metod da tanımlanabilir:

```typescript
interface HesapMakinesi {
  topla(a: number, b: number): number;
  cikar(a: number, b: number): number;
}

const hesap: HesapMakinesi = {
  topla: (a, b) => a + b,
  cikar: (a, b) => a - b
};
```

---

## Optional Properties (?)

Bazı özelliklerin **opsiyonel** (isteğe bağlı) olduğunu `?` ile belirtirsiniz. Bu özellikler atanmayabilir:

```typescript
interface KullaniciProfil {
  isim: string;
  yas: number;
  telefon?: string;      // Opsiyonel - olmayabilir
  adres?: string;
}

const profil1: KullaniciProfil = {
  isim: "Ali",
  yas: 30
  // telefon ve adres atanmadı - sorun yok
};

const profil2: KullaniciProfil = {
  isim: "Veli",
  yas: 25,
  telefon: "555-1234"
};
```

---

## Readonly Properties

`readonly` ile bir özelliğin **sadece okunabilir** (atama sonrası değiştirilemez) olduğunu belirtirsiniz:

```typescript
interface Nokta {
  readonly x: number;
  readonly y: number;
}

const p: Nokta = { x: 10, y: 20 };
// p.x = 5;  // ❌ Cannot assign to 'x' because it is a read-only property

// readonly diziler
interface SabitListe {
  readonly degerler: number[];
}
const liste: SabitListe = { degerler: [1, 2, 3] };
// liste.degerler = [4, 5, 6];  // ❌ Liste referansı değiştirilemez
liste.degerler.push(4);  // ⚠️ Dikkat: İçerik değişebilir! readonly sadece referansı korur
```

💡 **İpucu:** Tam sabit dizi için `readonly number[]` veya `ReadonlyArray<number>` kullanın.

---

## Index Signatures

Nesnede **dinamik anahtarlar** olacağını, ancak değer tiplerinin belli olduğunu belirtmek için index signature kullanılır:

```typescript
interface StringMap {
  [key: string]: string;
}

const renkler: StringMap = {
  kirmizi: "#f00",
  yesil: "#0f0",
  mavi: "#00f",
  // sayi: 123  // ❌ number string değil
};

// Sayısal indeks (genelde dizi benzeri yapılar için)
interface NumberMap {
  [index: number]: string;
}
const sira: NumberMap = { 0: "ilk", 1: "ikinci", 2: "ucuncu" };
```

⚠️ **Dikkat:** Index signature tanımlanan interface'te diğer property'ler de aynı değer tipine uymalıdır:

```typescript
interface Karmasik {
  isim: string;        // OK - string
  [key: string]: string | number;  // string veya number olmalı
}
```

---

## Interface Extending (Kalıtım)

Bir interface, başka bir interface'in özelliklerini **miras alarak** genişleyebilir. `extends` kullanılır:

```typescript
interface Temel {
  id: number;
  olusturmaTarihi: Date;
}

interface Kullanici extends Temel {
  isim: string;
  email: string;
}

const k: Kullanici = {
  id: 1,
  olusturmaTarihi: new Date(),
  isim: "Zeynep",
  email: "zeynep@example.com"
};
```

---

## Multiple Interface Extend

Bir interface birden fazla interface'den kalıtım alabilir:

```typescript
interface Yuruyebilir {
  yuru(): void;
}

interface Kosulabilir {
  kos(): void;
}

interface Konusabilir {
  konus(mesaj: string): void;
}

interface Insan extends Yuruyebilir, Kosulabilir, Konusabilir {
  isim: string;
}

const ahmet: Insan = {
  isim: "Ahmet",
  yuru: () => console.log("Yürüyorum"),
  kos: () => console.log("Koşuyorum"),
  konus: (m) => console.log(m)
};
```

---

## Interface vs Type Alias - Ne Zaman Hangisi?

İkisi de benzer amaçlara hizmet eder, ancak farklar vardır:

| Özellik | interface | type |
|---------|-----------|------|
| Nesne şekilleri | ✅ | ✅ |
| Union/Intersection | ❌ | ✅ |
| Declaration merging | ✅ | ❌ |
| Extends/Implements | ✅ extends | & ile intersection |
| Primitive alias | ❌ | ✅ (type X = string) |

**Interface tercih edin:** Nesne şekilleri, sınıf sözleşmeleri, declaration merging gerekiyorsa.

**Type tercih edin:** Union tipler, intersection, primitive alias, tuple, mapped types.

```typescript
// Union - sadece type
type Id = string | number;

// Nesne - ikisi de
interface Kullanici { isim: string; }
type KullaniciType = { isim: string; };
```

---

## Declaration Merging (Interface'in Özel Özelliği)

Aynı isimde birden fazla **interface** tanımı yapılırsa, TypeScript bunları **otomatik olarak birleştirir**. Bu, **declaration merging** olarak bilinir:

```typescript
interface Pencere {
  genislik: number;
}

interface Pencere {
  yukseklik: number;
}

// İki tanım birleşir
const p: Pencere = {
  genislik: 800,
  yukseklik: 600
};
```

Bu özellik özellikle **ambient declaration**'larda (`.d.ts` dosyalarında) kullanışlıdır. Örneğin kütüphane tiplerini genişletmek için:

```typescript
// Kendi modülümüzde Express Request'e özellik eklemek
declare global {
  namespace Express {
    interface Request {
      kullaniciId?: number;
    }
  }
}
```

⚠️ **Dikkat:** `type` ile declaration merging yapılamaz. Aynı isimde ikinci bir `type` tanımı hata verir.

---

## Interface ile Fonksiyon Tipleri

Interface içinde çağrılabilir (callable) yapılar tanımlanabilir:

```typescript
// Call signature
interface Selamla {
  (isim: string): string;
}

const selamla: Selamla = (isim) => `Merhaba, ${isim}!`;

// Hem property hem fonksiyon
interface Sayac {
  deger: number;
  artir(): void;
  sifirla(): void;
}

const sayac: Sayac = {
  deger: 0,
  artir() { this.deger++; },
  sifirla() { this.deger = 0; }
};
```

---

## Interface ile Class Implementasyonu

Bir sınıf, bir interface'i **implement** ederek o interface'in sözleşmesine uymak zorundadır:

```typescript
interface Hayvan {
  isim: string;
  sesCikar(): void;
}

class Kopek implements Hayvan {
  isim = "Karabaş";
  sesCikar() {
    console.log("Hav hav!");
  }
}

class Kedi implements Hayvan {
  isim = "Tekir";
  sesCikar() {
    console.log("Miyav!");
  }
}
```

Birden fazla interface implement edilebilir:

```typescript
interface Yuzebilir {
  yuz(): void;
}

interface Ucabilir {
  uc(): void;
}

class Ördek implements Hayvan, Yuzebilir, Ucabilir {
  isim = "Ördek";
  sesCikar() { console.log("Vak vak"); }
  yuz() { console.log("Yüzüyorum"); }
  uc() { console.log("Uçuyorum"); }
}
```

---

## Gerçek Dünya Örnekleri

### API Response Tipleri

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

// Kullanım
async function getKullanici(id: number): Promise<ApiResponse<Kullanici>> {
  const res = await fetch(`/api/users/${id}`);
  const json = await res.json();
  return json;
}
```

### Kullanıcı Modeli

```typescript
interface Adres {
  sehir: string;
  ilce: string;
  mahalle: string;
  sokakNo?: string;
}

interface Kullanici {
  id: number;
  isim: string;
  soyisim: string;
  email: string;
  telefon?: string;
  adres?: Adres;
  kayitTarihi: Date;
  aktif: boolean;
}

interface KullaniciEkleDTO extends Omit<Kullanici, "id" | "kayitTarihi"> {
  sifre: string;
}
```

### Form State

```typescript
interface FormAlan {
  deger: string;
  hata?: string;
  dokunuldu: boolean;
}

interface GirisFormu {
  email: FormAlan;
  sifre: FormAlan;
  hatirla: boolean;
}
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Interface** nesne şekillerini tanımlar; JavaScript'te runtime karşılığı yoktur
- **Optional properties** (`?`) ile özellikler isteğe bağlı olabilir
- **readonly** ile özellikler salt okunur yapılır
- **Index signatures** (`[key: string]: T`) dinamik anahtarlar için kullanılır
- **extends** ile interface'ler kalıtım alır; birden fazla extend edilebilir
- **Interface vs type**: Nesne şekilleri için ikisi de uygun; union/primitive için `type`
- **Declaration merging** sadece interface'te vardır
- **implements** ile sınıflar interface sözleşmesine uyar
- API yanıtları, DTO'lar ve form state gibi gerçek senaryolarda interface yaygın kullanılır
