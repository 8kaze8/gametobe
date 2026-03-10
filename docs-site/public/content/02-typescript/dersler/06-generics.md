# Generics

Bu derste TypeScript'in en güçlü özelliklerinden biri olan **generics** (jenerik tipler) konusunu öğreneceksiniz. Tekrar kullanılabilir, tip-güvenli kod yazmak için generics nasıl kullanılır, göreceksiniz.

---

## Generic Nedir ve Neden Kullanılır?

**Generic**, bir tipi veya fonksiyonu yazarken **somut tipi şimdiden sabitlememek**, bunu **kullanım anında** belirlemektir. Böylece aynı kod farklı tiplerle çalışabilir; hem tekrar kullanılabilirlik hem de tip güvenliği korunur.

JavaScript'te tip olmadığı için böyle bir kavram yoktu. TypeScript'te `any` kullanmak tip güvenliğini kaybettirir; generics ise hem esneklik hem güvenlik sunar.

```typescript
// any - tip güvenliği yok
function firstAny(arr: any[]): any {
  return arr[0];
}
const a = firstAny([1, 2, 3]);  // a: any - .toFixed() yazınca kontrol yok

// Generic - tip korunur
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const b = first([1, 2, 3]);     // b: number | undefined
const c = first(["a", "b"]);    // c: string | undefined
// b.toFixed() - number metodları mevcut
// c.toUpperCase() - string metodları mevcut
```

---

## Generic Fonksiyonlar

Tip parametresi `<>` içinde tanımlanır. Genelde tek harfli isimler kullanılır: `T`, `U`, `K`, `V`.

```typescript
function identity<T>(deger: T): T {
  return deger;
}

const num = identity(42);       // number
const str = identity("merhaba"); // string
const obj = identity({ a: 1 });  // { a: number }

function ciftEleman<T>(arr: T[]): T[] {
  return [...arr, ...arr];
}

ciftEleman([1, 2, 3]);    // number[]
ciftEleman(["a", "b"]);   // string[]
```

Birden fazla tip parametresi:

```typescript
function cift<T, U>(a: T, b: U): [T, U] {
  return [a, b];
}

const sonuc = cift("ahmet", 25);  // [string, number]
```

---

## Generic Interface

Interface'lerde de generic kullanılır. Tip parametresi interface adından sonra gelir:

```typescript
interface Kutu<T> {
  icerik: T;
}

const stringKutu: Kutu<string> = { icerik: "merhaba" };
const numberKutu: Kutu<number> = { icerik: 42 };

interface Yanit<T> {
  veri: T;
  hata: string | null;
  durum: number;
}

const kullaniciYaniti: Yanit<{ isim: string }> = {
  veri: { isim: "Ali" },
  hata: null,
  durum: 200
};
```

---

## Generic Class

Sınıflarda da generic kullanılır. Sınıf seviyesinde tip parametresi tanımlanır:

```typescript
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.pop();  // number | undefined

const stringStack = new Stack<string>();
stringStack.push("a");
stringStack.push("b");
```

---

## Generic Constraints (extends)

Generic tipin **belli bir yapıyı karşılaması** zorunlu kılınabilir. `extends` ile sınırlama konur:

```typescript
interface Uzunluk {
  length: number;
}

function logUzunluk<T extends Uzunluk>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logUzunluk("merhaba");     // OK - string.length var
logUzunluk([1, 2, 3]);     // OK - array.length var
logUzunluk({ length: 10 }); // OK
// logUzunluk(42);         // ❌ number'da length yok
```

---

## keyof ile Constraints

`keyof` ile bir tipin anahtarlarını kısıtlayarak, sadece geçerli property isimlerinin kullanılmasını sağlarsınız:

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const kullanici = { isim: "Ali", yas: 30 };
getProperty(kullanici, "isim");  // string
getProperty(kullanici, "yas");   // number
// getProperty(kullanici, "email");  // ❌ "email" yok
```

---

## Multiple Type Parameters

Birden fazla generic parametre birlikte kullanılabilir:

```typescript
function mapObject<K extends string | number | symbol, V, R>(
  obj: Record<K, V>,
  fn: (value: V, key: K) => R
): Record<K, R> {
  const result = {} as Record<K, R>;
  for (const key in obj) {
    result[key] = fn(obj[key], key);
  }
  return result;
}

const sayilar = { a: 1, b: 2, c: 3 };
mapObject(sayilar, (v) => v * 2);  // { a: 2, b: 4, c: 6 }
```

---

## Default Type Parameters

Generic tip parametresine **varsayılan değer** verilebilir. TypeScript 2.3+ ile desteklenir:

```typescript
interface Olay<T = Event> {
  tip: string;
  veri: T;
}

// T belirtilmezse Event kullanılır
const e: Olay = {
  tip: "click",
  veri: new Event("click")
};

const o: Olay<MouseEvent> = {
  tip: "click",
  veri: new MouseEvent("click")
};
```

---

## Generic Utility Fonksiyonları Yazma

Kendi yardımcı fonksiyonlarınızı generic yazarak yeniden kullanılabilir hale getirebilirsiniz:

```typescript
function benzersiz<T>(arr: T[], keyFn?: (item: T) => unknown): T[] {
  const seen = new Set<unknown>();
  return arr.filter((item) => {
    const key = keyFn ? keyFn(item) : item;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

benzersiz([1, 2, 2, 3, 1]);           // [1, 2, 3]
benzersiz([{ id: 1 }, { id: 2 }, { id: 1 }], (x) => x.id);
```

---

## Generic ile Diziler

Dizi işlemleri sıkça generic kullanır:

```typescript
function sonEleman<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

function grupla<T, K extends string | number>(
  arr: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {} as Record<K, T[]>);
}
```

---

## Generic ile Promise

Async fonksiyonlar ve Promise'ler sıklıkla generic ile kullanılır:

```typescript
async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.statusText);
  return res.json();
}

interface Kullanici {
  id: number;
  isim: string;
}

const kullanici = await fetchJSON<Kullanici>("/api/user/1");
// kullanici: Kullanici
```

---

## Yaygın Generic Pattern'ler

### 1. Factory Fonksiyon

```typescript
function create<T>(Constructor: new () => T): T {
  return new Constructor();
}

class Kutu {}
const k = create(Kutu);  // Kutu
```

### 2. Singleton / Cache

```typescript
function singleton<T>(factory: () => T): () => T {
  let instance: T | null = null;
  return () => {
    if (!instance) instance = factory();
    return instance;
  };
}
```

### 3. Partial / Required Benzeri

```typescript
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

interface Kullanici {
  id: number;
  isim: string;
  email: string;
}

type KullaniciGuncelleme = PartialBy<Kullanici, "id">;
// { isim?: string; email?: string } - id hariç
```

---

## Gerçek Dünya Örnekleri

### API Wrapper

```typescript
class ApiClient {
  async get<T>(endpoint: string): Promise<T> {
    const res = await fetch(`/api${endpoint}`);
    if (!res.ok) throw new Error(res.statusText);
    return res.json();
  }

  async post<T, D>(endpoint: string, data: D): Promise<T> {
    const res = await fetch(`/api${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(res.statusText);
    return res.json();
  }
}

interface Urun {
  id: number;
  ad: string;
  fiyat: number;
}

const api = new ApiClient();
const urun = await api.get<Urun>("/products/1");
const yeniUrun = await api.post<Urun, Omit<Urun, "id">>("/products", {
  ad: "Laptop",
  fiyat: 25000
});
```

### Storage Helper

```typescript
interface StorageInterface {
  getItem<T>(key: string): T | null;
  setItem<T>(key: string, value: T): void;
}

const JSONStorage: StorageInterface = {
  getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  setItem<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

interface Ayarlar {
  tema: "acik" | "koyu";
  dil: "tr" | "en";
}

const ayarlar = JSONStorage.getItem<Ayarlar>("ayarlar");
JSONStorage.setItem("ayarlar", { tema: "koyu", dil: "tr" });
```

### Event Emitter

```typescript
type EventMap = Record<string, unknown>;

class EventEmitter<T extends EventMap> {
  private listeners: {
    [K in keyof T]?: Array<(data: T[K]) => void>;
  } = {};

  on<K extends keyof T>(event: K, handler: (data: T[K]) => void): void {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event]!.push(handler);
  }

  emit<K extends keyof T>(event: K, data: T[K]): void {
    this.listeners[event]?.forEach((fn) => fn(data));
  }
}

interface AppEvents {
  login: { userId: number };
  logout: void;
}

const emitter = new EventEmitter<AppEvents>();
emitter.on("login", (data) => console.log(data.userId));
emitter.emit("login", { userId: 1 });
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Generics** tipi kullanım anında belirleyerek esnek ve tip güvenli kod sağlar
- **Generic fonksiyonlar**: `<T>(arg: T) => T` formunda
- **Generic interface** ve **generic class** tanımlanabilir
- **extends** ile generic kısıtlanır; `keyof` ile property güvenliği artar
- Birden fazla tip parametresi ve varsayılan tipler kullanılabilir
- **Promise**, diziler ve yardımcı fonksiyonlar sıkça generic ile yazılır
- API client, storage, event emitter gibi gerçek senaryolarda generics yaygındır
