# Type Narrowing ve Guards

Bu derste TypeScript'te **type narrowing** (tip daraltma) ve **type guard** kavramlarını öğreneceksiniz. Değişkenin o an hangi tipte olduğunu anlamak ve güvenli erişim sağlamak için bu teknikler kritiktir.

---

## Type Narrowing Nedir?

**Type narrowing**, bir değişkenin tipini **geniş bir kümeden dar bir alt kümeye** indirgeme işlemidir. TypeScript, `if`, `switch` ve diğer kontrollerden sonra değişkenin tipini otomatik olarak daraltır.

```typescript
function ornek(deger: string | number) {
  if (typeof deger === "string") {
    return deger.toUpperCase();
  }
  return deger.toFixed(2);
}
```

---

## typeof ile Narrowing

`typeof` operatörü ile tip daraltması yapılır:

```typescript
function isle(x: string | number) {
  if (typeof x === "string") {
    console.log(x.length);
  } else {
    console.log(x.toFixed(2));
  }
}
```

Desteklenen sonuçlar: `"string"`, `"number"`, `"boolean"`, `"symbol"`, `"undefined"`, `"object"`, `"function"`, `"bigint"`.

⚠️ **Dikkat:** `typeof null === "object"` döner. Null kontrolü ayrı yapılmalıdır.

---

## Truthiness Narrowing

Falsy değerler: `0`, `""`, `null`, `undefined`, `NaN`, `false`. Truthiness ile null/undefined daraltılabilir:

```typescript
function ornek(deger: string | null) {
  if (!deger) return;
  console.log(deger.length);  // deger: string
}
```

💡 **İpucu:** Boş string `""` falsy olduğu için `if (str)` ile elenir. Sadece null/undefined için `!= null` kullanın.

---

## Equality Narrowing

`===`, `!==` ile eşitlik kontrolü yapıldığında tip daraltması olur:

```typescript
function nullKontrol(deger: string | null) {
  if (deger === null) return;
  console.log(deger.length);  // deger: string
}
```

---

## in Operatörü ile Narrowing

`in` operatörü ile property varlığı kontrol edilir:

```typescript
type Kedi = { meow: () => void };
type Kopek = { bark: () => void };

function sesCikar(hayvan: Kedi | Kopek) {
  if ("meow" in hayvan) {
    hayvan.meow();
  } else {
    hayvan.bark();
  }
}
```

---

## instanceof ile Narrowing

`instanceof` ile sınıf hiyerarşisi kontrol edilir:

```typescript
function ornek(x: Date | Error | string) {
  if (x instanceof Date) {
    console.log(x.toISOString());
  } else if (x instanceof Error) {
    console.log(x.message);
  } else {
    console.log(x.toUpperCase());
  }
}
```

---

## Discriminated Unions

Ortak bir **ayrıştırıcı alan** ile union üyelerini ayırt edebilirsiniz:

```typescript
type Basarili = { durum: "basarili"; veri: string };
type Hatali = { durum: "hatali"; mesaj: string };
type Sonuc = Basarili | Hatali;

function isle(sonuc: Sonuc) {
  switch (sonuc.durum) {
    case "basarili":
      console.log(sonuc.veri);
      break;
    case "hatali":
      console.log(sonuc.mesaj);
      break;
  }
}
```

💡 **İpucu:** `type` veya `kind` gibi ortak alan kullanın; her varyantta farklı literal değer verin.

---

## never ile Exhaustive Check

Tüm varyantlar işlendiyse `default` dalına ulaşılmamalıdır. `never` ile bunu zorunlu kılabilirsiniz:

```typescript
type Sekil =
  | { tur: "daire"; yaricap: number }
  | { tur: "kare"; kenar: number };

function alan(s: Sekil): number {
  switch (s.tur) {
    case "daire":
      return Math.PI * s.yaricap ** 2;
    case "kare":
      return s.kenar ** 2;
    default:
      const _exhaustive: never = s;
      return _exhaustive;
  }
}
```

---

## Custom Type Guard (is Keyword)

`x is T` döndüren fonksiyonlar **type guard** olarak kabul edilir:

```typescript
function isString(deger: unknown): deger is string {
  return typeof deger === "string";
}

function ornek(x: unknown) {
  if (isString(x)) {
    console.log(x.toUpperCase());
  }
}
```

---

## Assertion Functions (asserts Keyword)

`asserts x is T` ile assertion fonksiyonu tanımlanır:

```typescript
function assertString(deger: unknown): asserts deger is string {
  if (typeof deger !== "string") {
    throw new Error("String bekleniyordu");
  }
}

function ornek(x: unknown) {
  assertString(x);
  console.log(x.toUpperCase());
}
```

---

## Control Flow Analysis

TypeScript, kod akışını analiz ederek tip daraltması yapar:

```typescript
function process(deger: string | null) {
  if (deger === null) return;
  return deger.trim();
}
```

---

## Gerçek Dünya Örnekleri

### API Response Handling

```typescript
type ApiYaniti<T> =
  | { ok: true; veri: T }
  | { ok: false; hata: string };

async function fetchKullanici(): Promise<ApiYaniti<{ isim: string }>> {
  const res = await fetch("/api/user");
  const json = await res.json();
  if (res.ok) return { ok: true, veri: json };
  return { ok: false, hata: json.message || "Hata" };
}

const sonuc = await fetchKullanici();
if (sonuc.ok) {
  console.log(sonuc.veri.isim);
} else {
  console.error(sonuc.hata);
}
```

---

## 📝 Özet

- **typeof**, **instanceof**, **in**, **equality** ile otomatik narrowing
- **Truthiness** ile null/undefined elenir
- **Discriminated union** ile ortak alan üzerinden varyantlar ayırt edilir
- **never** ile exhaustive check
- **Custom type guard** (`x is T`) ile kendi kontrol fonksiyonları
- **Assertion function** (`asserts x is T`) ile zorunlu tip garantisi
