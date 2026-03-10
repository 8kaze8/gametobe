# Mapped ve Conditional Types

Bu derste TypeScript'in ileri seviye tip sistemini oluşturan **mapped types** (haritalanmış tipler) ve **conditional types** (koşullu tipler) konularını öğreneceksiniz. Bu yapılar dinamik tip dönüşümleri için güçlü araçlardır.

---

## Mapped Types Nedir?

**Mapped type**, bir tipin tüm property'lerini **iterasyona sokarak** yeni bir tip üretir. Sözdizimi: `{ [K in KeyofT]: YeniTip }`

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

interface Kullanici {
  id: number;
  isim: string;
}

type ReadonlyKullanici = Readonly<Kullanici>;
// { readonly id: number; readonly isim: string }
```

---

## Mapped Types Sözdizimi

Temel form: `[P in keyof T]`. Her `P` bir anahtar, `T[P]` o anahtarın değer tipidir.

```typescript
type Optional<T> = {
  [P in keyof T]?: T[P];
};

type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

interface Urun {
  id: number;
  ad: string;
  fiyat: number;
}

type UrunNullable = Nullable<Urun>;
// { id: number | null; ad: string | null; fiyat: number | null }
```

---

## Modifiers: +, -, readonly, ?

Mapped type'larda modifier'lar property özelliklerini değiştirir:

```typescript
// + ile ekleme (varsayılan)
type AddReadonly<T> = {
  +readonly [P in keyof T]: T[P];
};

// - ile kaldırma
type RemoveReadonly<T> = {
  -readonly [P in keyof T]: T[P];
};

// -? ile opsiyonel kaldırma (Required benzeri)
type MakeRequired<T> = {
  [P in keyof T]-?: T[P];
};
```

💡 **İpucu:** `+` ve `-` prefix'leri TypeScript 4.8+ ile daha açık modifier kontrolü sağlar.

---

## Key Remapping (as)

TypeScript 4.1+ ile `as` kullanarak anahtarları **yeniden adlandırabilir** veya **filtreleyebilirsiniz**:

```typescript
// Getter prefix ekleme
type Getters<T> = {
  [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

interface Kullanici {
  isim: string;
  yas: number;
}

type KullaniciGetters = Getters<Kullanici>;
// { getName: () => string; getYas: () => number }
```

Belirli anahtarları çıkarma:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : P]: T[P];
};

interface Mixed {
  a: string;
  b: number;
  c: string;
}

type NoStrings = OmitByType<Mixed, string>;
// { b: number }
```

---

## Conditional Types (extends)

**Conditional type**, `T extends U ? X : Y` formundadır. `T`, `U`'ya atanabiliyorsa `X`, değilse `Y` döner:

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;   // true
type B = IsString<number>;   // false

type IdOrArray<T> = T extends number ? number : T[];

type X = IdOrArray<number>;  // number
type Y = IdOrArray<string>;  // string[]
```

---

## infer ile Tip Çıkarma

`infer` ile conditional type içinde **tip çıkarımı** yapılır:

```typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function foo(): number { return 42; }
type FooReturn = ReturnType<typeof foo>;  // number

type Parameters<T> = T extends (...args: infer P) => any ? P : never;
type FooParams = Parameters<typeof foo>;  // []
```

💡 **İpucu:** `infer` sadece conditional type'ın `true` dalında kullanılabilir.

---

## Distributive Conditional Types

Union üzerinde conditional type kullanıldığında, her union üyesi **ayrı ayrı** değerlendirilir (dağıtıcı davranış):

```typescript
type ToArray<T> = T extends any ? T[] : never;

type A = ToArray<string | number>;
// string[] | number[] (string[] | number[], ToArray<string> | ToArray<number>)

// Dağıtıcı olmayan hali için tuple ile sarmalayın:
type ToArrayNonDist<T> = [T] extends [any] ? T[] : never;
type B = ToArrayNonDist<string | number>;
// (string | number)[]
```

⚠️ **Dikkat:** Dağıtıcı davranış bazen beklenmeyen sonuçlar verir. Tuple sarmalama ile devre dışı bırakılabilir.

---

## Recursive Types

Mapped ve conditional type'lar **özyinelemeli** kullanılabilir:

```typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? T[P] extends Function
      ? T[P]
      : DeepReadonly<T[P]>
    : T[P];
};

interface Nested {
  a: number;
  b: { c: string };
}

type ReadonlyNested = DeepReadonly<Nested>;
// { readonly a: number; readonly b: { readonly c: string } }
```

---

## Template Literal Types

Template literal ile string tipler birleştirilebilir:

```typescript
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<"click">;  // "onClick"
type FocusEvent = EventName<"focus">;  // "onFocus"

type Concat<A extends string, B extends string> = `${A}${B}`;
type AB = Concat<"hello", "World">;  // "helloWorld"
```

---

## Intrinsic String Manipulation

TypeScript, string tipler için **intrinsic** fonksiyonlar sağlar:

- `Uppercase<S>` – tüm karakterleri büyük
- `Lowercase<S>` – tüm karakterleri küçük
- `Capitalize<S>` – ilk karakteri büyük
- `Uncapitalize<S>` – ilk karakteri küçük

```typescript
type T1 = Uppercase<"hello">;      // "HELLO"
type T2 = Capitalize<"hello">;     // "Hello"
type T3 = Uncapitalize<"Hello">;   // "hello"
```

---

## Gerçek Dünya Örnekleri

### API Event Mapper

```typescript
type ApiEvents = "user.create" | "user.update" | "order.create";

type EventPayload = {
  "user.create": { isim: string; email: string };
  "user.update": { id: number; isim?: string };
  "order.create": { urunId: number; miktar: number };
};

type EventHandler<E extends ApiEvents> = (payload: EventPayload[E]) => void;

const onUserCreate: EventHandler<"user.create"> = (p) => {
  console.log(p.isim, p.email);
};
```

### PartialBy ve RequiredBy

```typescript
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

interface Kullanici {
  id: number;
  isim: string;
  email?: string;
}

type CreateInput = PartialBy<Kullanici, "id">;
type UpdateInput = RequiredBy<Kullanici, "email">;
```

---

## 📝 Özet

- **Mapped type**: `[P in keyof T]` ile property iterasyonu
- **Modifiers**: `+`, `-`, `readonly`, `?` ile özellik değiştirme
- **Key remapping**: `as` ile anahtar yeniden adlandırma ve filtreleme
- **Conditional type**: `T extends U ? X : Y` ile koşullu tip
- **infer**: Conditional type içinde tip çıkarımı
- **Distributive**: Union üzerinde her üye ayrı değerlendirilir
- **Template literal types**: String birleştirme
- **Intrinsic**: Uppercase, Lowercase, Capitalize, Uncapitalize
