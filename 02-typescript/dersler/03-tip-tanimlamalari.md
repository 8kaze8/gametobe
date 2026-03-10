# Tip Tanımlamaları

Bu derste `type` alias, union, intersection, type assertion ve TypeScript'in gelişmiş tip operatörlerini öğreneceksiniz. Karmaşık tipleri nasıl tanımlayacağınızı ve manipüle edeceğinizi göreceksiniz.

---

## Type Alias (type keyword)

**Type alias**, bir tipi yeniden adlandırmanıza veya karmaşık bir yapıyı tek bir isimle kullanmanıza olanak tanır. `type` anahtar kelimesiyle tanımlanır:

```typescript
// Basit alias
type KullaniciAdi = string;
type Yas = number;

let isim: KullaniciAdi = "Ahmet";
let yas: Yas = 25;

// Karmaşık obje tipi
type Kullanici = {
  id: number;
  isim: string;
  email: string;
  yas?: number;  // Opsiyonel
};

const kullanici: Kullanici = {
  id: 1,
  isim: "Zeynep",
  email: "zeynep@example.com"
};
```

JavaScript'te böyle bir yapı yoktu; tipler runtime'da zaten silinir. TypeScript sadece geliştirme aşamasında bu bilgiyi kullanır.

---

## Union Types (string | number)

**Union type**, bir değerin birden fazla tipten **birini** alabileceğini belirtir. `|` operatörü kullanılır:

```typescript
type StringOrNumber = string | number;

let degisken: StringOrNumber = "merhaba";
degisken = 42;        // OK
// degisken = true;   // ❌ boolean union'da değil

function idYazdir(id: string | number) {
  console.log(`ID: ${id}`);
}
idYazdir("user-123");
idYazdir(456);
```

Union ile çalışırken **type narrowing** (tip daraltma) yapmanız gerekebilir:

```typescript
function islem(deger: string | number) {
  if (typeof deger === "string") {
    return deger.toUpperCase();  // Burada deger: string
  }
  return deger.toFixed(2);  // Burada deger: number
}
```

---

## Intersection Types (Type1 & Type2)

**Intersection type**, bir değerin birden fazla tipin **tüm özelliklerini** taşıması gerektiğini belirtir. `&` operatörü kullanılır:

```typescript
type Ad = { ad: string };
type Soyad = { soyad: string };
type TamIsim = Ad & Soyad;

const kisi: TamIsim = {
  ad: "Ahmet",
  soyad: "Yılmaz"
};

// Başka örnek
type Yasanabilir = { yas: boolean };
type Kosulabilir = { kos: boolean };
type Canli = Yasanabilir & Kosulabilir;

const insan: Canli = {
  yas: true,
  kos: true
};
```

💡 **İpucu:** Interface'lerde `extends` ile benzer sonuç alırsınız. Intersection daha çok type alias'larla ve birleştirme gerektiğinde kullanılır.

---

## Literal Types ("success" | "error")

Literal type, bir değişkenin **yalnızca belirli string veya number değerlerini** almasını sağlar:

```typescript
type Durum = "success" | "error" | "loading";

function handleDurum(durum: Durum) {
  switch (durum) {
    case "success":
      return "İşlem başarılı";
    case "error":
      return "Hata oluştu";
    case "loading":
      return "Yükleniyor...";
  }
}

type HTTPStatus = 200 | 201 | 400 | 404 | 500;

function statusMesaji(code: HTTPStatus): string {
  const mesajlar: Record<HTTPStatus, string> = {
    200: "OK",
    201: "Created",
    400: "Bad Request",
    404: "Not Found",
    500: "Internal Server Error"
  };
  return mesajlar[code];
}
```

---

## Type Assertion (as keyword)

Bazen TypeScript'ten daha iyi bildiğiniz bir durumda, değeri belirli bir tipe **zorla** atayabilirsiniz. Buna **type assertion** denir:

```typescript
// Örnek 1: DOM element
const input = document.getElementById("email") as HTMLInputElement;
input.value = "test@example.com";  // HTMLInputElement olarak bildik

// Örnek 2: JSON parse
const json = '{"isim": "Ali"}';
const obje = JSON.parse(json) as { isim: string };
console.log(obje.isim);

// Alternatif sözdizimi (JSX içinde karışıklık yaratabilir)
const input2 = <HTMLInputElement>document.getElementById("email");
```

⚠️ **Dikkat:** Type assertion gerçek bir dönüşüm yapmaz! Sadece derleyiciye "bana güven" dersiniz. Yanlış assertion runtime hatasına yol açar.

```typescript
const yanlis = "metin" as number;  // Derleme geçer ama mantıksız!
// yanlis artık number gibi davranır, runtime'da string
```

---

## Type Assertion vs Type Casting

**Type casting** (C, Java gibi dillerde) runtime'da gerçek bir dönüşüm yapar. **Type assertion** ise sadece derleme aşamasında tip bilgisini değiştirir; JavaScript çıktısında hiçbir fark yoktur.

```typescript
// Type assertion - sadece derleyiciye bilgi
const a = "123" as unknown as number;  // Tehlikeli "double assertion"

// Gerçek dönüşüm için fonksiyon kullanın
const gercekSayi = Number("123");  // number: 123
```

---

## Non-null Assertion (!)

`!` operatörü, bir değerin `null` veya `undefined` olmadığını derleyiciye **garanti eder**. Dikkatli kullanılmalıdır:

```typescript
function getElement(id: string): HTMLElement | null {
  return document.getElementById(id);
}

const el = getElement("myId");
// el null olabilir
// el.innerHTML = "test";  // ❌ Object is possibly 'null'

// Eğer kesinlikle var olduğunu biliyorsanız:
el!.innerHTML = "test";  // "null değil" diye iddia ediyoruz
```

⚠️ **Dikkat:** Eğer `el` gerçekten `null` ise, runtime'da hata alırsınız. Sadece gerçekten emin olduğunuz yerlerde kullanın.

```typescript
// Daha güvenli alternatif
if (el) {
  el.innerHTML = "test";
}
```

---

## Const Assertion (as const)

`as const` ile bir değeri **readonly** ve **literal** tip olarak işaretlersiniz. Derin (nested) yapılar da dahil salt okunur hale gelir:

```typescript
const renkler = ["kırmızı", "yeşil", "mavi"] as const;
// renkler: readonly ["kırmızı", "yeşil", "mavi"]
// renkler[0] = "sarı";  // ❌ Readonly

type Renk = typeof renkler[number];  // "kırmızı" | "yeşil" | "mavi"

const config = {
  host: "localhost",
  port: 3000
} as const;
// config.host = "x";  // ❌ Readonly
```

💡 **İpucu:** Sabit konfigürasyonlar ve enum benzeri değerler için `as const` çok kullanışlıdır.

---

## typeof ile Tip Kullanma

`typeof` operatörü, bir **değerin** tipini çıkarmak için kullanılır. Değişkenden tip üretirsiniz:

```typescript
const kullanici = {
  isim: "Ali",
  yas: 30,
  aktif: true
};

type KullaniciTipi = typeof kullanici;
// { isim: string; yas: number; aktif: boolean }

function kullaniciYazdir(u: typeof kullanici) {
  console.log(u.isim);
}
```

Değişken tanımlanmadan önce `typeof` kullanamazsınız; önce değer, sonra tip.

---

## keyof Operatörü

`keyof` bir tipin **tüm anahtar (key) isimlerini** union olarak verir:

```typescript
interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

type KullaniciKey = keyof Kullanici;  // "id" | "isim" | "email"

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const k: Kullanici = { id: 1, isim: "Ali", email: "a@b.com" };
getProperty(k, "isim");   // string döner
// getProperty(k, "yas"); // ❌ "yas" Kullanici'de yok
```

---

## Template Literal Types

TypeScript 4.1+ ile string literal tipleri birleştirerek yeni tipler oluşturabilirsiniz:

```typescript
type EventName = "click" | "scroll" | "focus";
type Handler = `on${Capitalize<EventName>}`;
// "onClick" | "onScroll" | "onFocus"

type CSSUnits = "px" | "em" | "rem";
type Width = `${number}${CSSUnits}`;
// "10px" | "2em" | "1.5rem" gibi

// Pratik örnek
type ApiMethod = "get" | "post" | "put" | "delete";
type ApiPath = `/api/${string}`;
type ApiEndpoint = `${Uppercase<ApiMethod>} ${ApiPath}`;
```

---

## Indexed Access Types

Bir tipin belirli bir property'sinin tipine `T["key"]` ile erişirsiniz:

```typescript
interface Kullanici {
  id: number;
  isim: string;
  profil: {
    avatar: string;
    bio: string;
  };
}

type KullaniciAdi = Kullanici["isim"];           // string
type ProfilTipi = Kullanici["profil"];           // { avatar: string; bio: string }
type BioTipi = Kullanici["profil"]["bio"];       // string

// Dizi eleman tipi
type StringArray = string[];
type StringEleman = StringArray[number];         // string
```

---

## Detaylı Örnekler ve Kullanım Senaryoları

### Senaryo 1: API Yanıt Tipi

```typescript
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

async function fetchUser(id: number): Promise<ApiResponse<{ name: string }>> {
  try {
    const res = await fetch(`/api/users/${id}`);
    const data = await res.json();
    return { success: true, data };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

const sonuc = await fetchUser(1);
if (sonuc.success) {
  console.log(sonuc.data.name);  // data mevcut
} else {
  console.log(sonuc.error);      // error mevcut
}
```

### Senaryo 2: Form Alanı Tipleri

```typescript
type InputType = "text" | "email" | "password" | "number";

type FormField<T extends InputType> = {
  name: string;
  type: T;
  value: T extends "number" ? number : string;
};

const alan: FormField<"email"> = {
  name: "email",
  type: "email",
  value: "test@test.com"
};
```

### Senaryo 3: keyof ile Generic Constraint

```typescript
function siralama<T extends object>(
  arr: T[],
  key: keyof T,
  yon: "artan" | "azalan" = "artan"
): T[] {
  return [...arr].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    if (typeof aVal === "string" && typeof bVal === "string") {
      return yon === "artan"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    if (typeof aVal === "number" && typeof bVal === "number") {
      return yon === "artan" ? aVal - bVal : bVal - aVal;
    }
    return 0;
  });
}

const kisiler = [{ isim: "Ali", yas: 30 }, { isim: "Veli", yas: 25 }];
siralama(kisiler, "isim");
siralama(kisiler, "yas", "azalan");
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **type** ile tip alias tanımlanır
- **Union** (`|`): değer birden fazla tipten biri olabilir
- **Intersection** (`&`): değer birden fazla tipin tümünü karşılamalı
- **Literal types**: sadece belirli değerlere izin verilir
- **Type assertion** (`as`): derleyiciye tip bilgisi zorla verilir (dönüşüm yapmaz)
- **Non-null assertion** (`!`): null/undefined olmadığı iddia edilir
- **as const**: değer readonly ve literal yapılır
- **typeof**: değişkenden tip çıkarılır
- **keyof**: tipin anahtarları union olarak alınır
- **Template literal types**: string tipleri birleştirilir
- **Indexed access** (`T["key"]`): iç içe veya belirli property tipine erişilir
