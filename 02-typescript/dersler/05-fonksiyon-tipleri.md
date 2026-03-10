# Fonksiyon Tipleri

Bu derste TypeScript'te fonksiyonlara nasıl tip atandığını, parametrelerin ve dönüş değerlerinin nasıl tanımlandığını, overload (aşırı yükleme) ve callback tiplerini öğreneceksiniz.

---

## Fonksiyon Parametre Tipleri

JavaScript'te fonksiyon parametrelerine tip vermiyorduk. TypeScript'te her parametreye tip atanır:

```typescript
function toplam(a: number, b: number) {
  return a + b;
}

function selamla(isim: string) {
  return `Merhaba, ${isim}!`;
}

// Yanlış kullanım derleme hatası verir
toplam("5", 3);   // ❌ Argument of type 'string' is not assignable to parameter of type 'number'
selamla(123);     // ❌ Argument of type 'number' is not assignable to parameter of type 'string'
```

---

## Return Tip Tanımlama

Fonksiyonun döndüreceği değerin tipini `: tip` ile belirtirsiniz. Çoğu durumda TypeScript bunu **otomatik çıkarır**, ancak açık yazmak dokümantasyon ve kontrol için faydalıdır:

```typescript
function carp(a: number, b: number): number {
  return a * b;  // number dönmeli
}

function formatTarih(tarih: Date): string {
  return tarih.toISOString();
}

// Hatalı return - yakalanır
function yanlisReturn(): number {
  return "merhaba";  // ❌ Type 'string' is not assignable to type 'number'
}
```

💡 **İpucu:** Public API'lerde veya karmaşık fonksiyonlarda return tipini açıkça yazın. Basit yardımcı fonksiyonlarda çıkarıma güvenebilirsiniz.

---

## Optional Parametreler

Parametre sonuna `?` ekleyerek opsiyonel yaparsınız. Opsiyonel parametreler sonda olmalıdır:

```typescript
function selamla(isim: string, unvan?: string): string {
  if (unvan) {
    return `Merhaba, ${unvan} ${isim}!`;
  }
  return `Merhaba, ${isim}!`;
}

selamla("Ahmet");              // "Merhaba, Ahmet!"
selamla("Ahmet", "Dr.");       // "Merhaba, Dr. Ahmet!"
```

JavaScript'te `undefined` geçirerek de opsiyonel parametreyi atlayabilirsiniz; TypeScript bunu bilir.

---

## Default Parametreler

JavaScript'teki gibi varsayılan değer atayabilirsiniz. Varsayılan değer verilen parametre otomatik olarak opsiyonel kabul edilir:

```typescript
function carp(a: number, b: number = 1): number {
  return a * b;
}

carp(5);      // 5 (b=1 kullanıldı)
carp(5, 3);   // 15

function gecisMesaji(isim: string, durum: "giris" | "cikis" = "giris"): string {
  return durum === "giris" ? `${isim} hoş geldin!` : `${isim} görüşürüz!`;
}
```

---

## Rest Parametreler ile Tipler

Rest parametreler dizi olarak tiplendirilir:

```typescript
function toplam(...sayilar: number[]): number {
  return sayilar.reduce((a, b) => a + b, 0);
}

toplam(1, 2, 3, 4, 5);  // 15

function birlestir(ayrac: string, ...kelimeler: string[]): string {
  return kelimeler.join(ayrac);
}

birlestir("-", "a", "b", "c");  // "a-b-c"
```

---

## Function Type Expression

Fonksiyon tipini değişkene atarken `(parametreler) => dönüş tipi` sözdizimini kullanırsınız:

```typescript
type ToplamaFonksiyonu = (a: number, b: number) => number;

const topla: ToplamaFonksiyonu = (x, y) => x + y;
// Parametre isimleri (x, y) tip tanımındaki (a, b) ile eşleşmek zorunda değildir

type Selamla = (isim: string) => string;
const selam: Selamla = (n) => `Merhaba, ${n}!`;
```

---

## Call Signatures

Interface veya type içinde fonksiyonun **çağrılabilir** olduğunu tanımlamak için call signature kullanılır. Normal property'den farkı, parantez ile "çağrı" imzasıdır:

```typescript
interface HesapMakinesi {
  (a: number, b: number): number;  // Call signature
}

const carp: HesapMakinesi = (a, b) => a * b;

// Hem property hem call - overload benzeri
interface Karisik {
  (x: string): string;
  versiyon: string;
}
```

---

## Construct Signatures

`new` ile oluşturulabilen (constructor) fonksiyonlar için `new` anahtar kelimesi kullanılır:

```typescript
interface SinifOlusturucu {
  new (isim: string): { isim: string };
}

function olustur(Constructor: SinifOlusturucu, isim: string) {
  return new Constructor(isim);
}

class Kisi {
  constructor(public isim: string) {}
}

olustur(Kisi, "Ali");  // { isim: "Ali" }
```

---

## Function Overloading

Aynı fonksiyon ismiyle **farklı parametre imzaları** tanımlayıp, farklı çağrı türlerine farklı dönüş tipleri vermek için overload kullanılır. Önce overload imzaları, en sonda uygulama (implementation) yazılır:

```typescript
function makeDate(timestamp: number): Date;
function makeDate(yil: number, ay: number, gun: number): Date;
function makeDate(yilOrTimestamp: number, ay?: number, gun?: number): Date {
  if (ay !== undefined && gun !== undefined) {
    return new Date(yilOrTimestamp, ay - 1, gun);
  }
  return new Date(yilOrTimestamp);
}

const d1 = makeDate(1234567890000);     // Date
const d2 = makeDate(2024, 3, 15);      // Date
// makeDate(2024, 3);  // ❌ Bu imza yok
```

Overload'larda **implementation imzası** dışarıdan görülemez; sadece overload imzaları kullanılır.

---

## Generic Fonksiyonlar (Giriş)

Parametre veya dönüş tipinin **çağrı anında** belirlenmesi için generics kullanılır. Detaylar sonraki derste; burada kısa giriş:

```typescript
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = firstElement([1, 2, 3]);    // number | undefined
const s = firstElement(["a", "b"]);   // string | undefined
```

---

## void vs undefined Return

`void` ve `undefined` return tipleri arasında ince fark vardır:

- **void**: Fonksiyonun dönüş değerinin **kullanılmaması** gerektiğini belirtir. `return` olmayabilir veya `return;` (değersiz) olabilir.
- **undefined**: Fonksiyonun açıkça `undefined` dönmesi gerekir.

```typescript
function logMesaj(mesaj: string): void {
  console.log(mesaj);
  // return yok - void için OK
}

function logMesaj2(mesaj: string): undefined {
  console.log(mesaj);
  return;  // return undefined ile aynı
}

// void dönen fonksiyonun sonucu kullanılmamalı (stil/amaç)
type VoidCallback = () => void;
const cb: VoidCallback = () => "merhaba";  // OK - string döner ama void beklenir, sonuç yok sayılır
```

---

## never Return Tipi

Fonksiyon **hiç normal şekilde dönmüyorsa** (sonsuz döngü veya her zaman exception) `never` kullanılır:

```typescript
function hataFirlat(mesaj: string): never {
  throw new Error(mesaj);
}

function sonsuzDongu(): never {
  while (true) {
    // ...
  }
}

// Exhaustive check örneği
function assertNever(x: never): never {
  throw new Error("Beklenmeyen değer: " + x);
}

type Sekil = "daire" | "kare";
function alan(s: Sekil): number {
  switch (s) {
    case "daire": return Math.PI;
    case "kare": return 1;
    default: return assertNever(s);  // Yeni tip eklenirse burada hata
  }
}
```

---

## this Parametresi

Fonksiyonun `this` değerinin ne olacağını tip olarak belirtebilirsiniz. İlk parametre `this: Tip` şeklinde yazılır ve gerçek parametrelerden önce gelir:

```typescript
interface Kullanici {
  id: number;
  isim: string;
  admin: boolean;
}

function buKullanici(this: Kullanici) {
  return this.isim;
}

const k: Kullanici = { id: 1, isim: "Ali", admin: false };
buKullanici.call(k);  // "Ali"
// buKullanici();     // ❌ this bağlı değil
```

Callback'lerde de kullanılır:

```typescript
interface UI {
  kaydet: (this: UI) => void;
}

const ui: UI = {
  kaydet() {
    console.log(this);  // this: UI
  }
};
```

---

## Callback Fonksiyon Tipleri

Event handler, `map`, `filter`, `forEach` gibi yerlerde callback tipleri önemlidir:

```typescript
// Basit callback
type NumberCallback = (n: number) => void;

function herSayi(arr: number[], fn: NumberCallback) {
  arr.forEach(fn);
}

herSayi([1, 2, 3], (n) => console.log(n));

// Hata-first callback (Node.js stili)
type Callback<T> = (err: Error | null, data?: T) => void;

function asyncIslem(cb: Callback<string>) {
  setTimeout(() => {
    cb(null, "sonuc");
  }, 100);
}

// React onClick benzeri
type MouseHandler = (event: MouseEvent) => void;
const handleClick: MouseHandler = (e) => {
  console.log(e.clientX, e.clientY);
};
```

---

## Detaylı Örnekler

### Örnek 1: Array.prototype.map Tipi

```typescript
function myMap<T, U>(arr: T[], fn: (item: T, index: number, array: T[]) => U): U[] {
  const result: U[] = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i], i, arr));
  }
  return result;
}

const sayilar = [1, 2, 3];
const kareler = myMap(sayilar, (n) => n * n);  // number[]
const metinler = myMap(sayilar, (n) => n.toString());  // string[]
```

### Örnek 2: Overload ile fetch Benzeri

```typescript
function get(url: string): Promise<string>;
function get(url: string, options: { json: true }): Promise<unknown>;
function get(url: string, options?: { json?: boolean }): Promise<string | unknown> {
  return fetch(url).then((res) =>
    options?.json ? res.json() : res.text()
  );
}

const html = await get("/page");           // Promise<string>
const data = await get("/api/data", { json: true });  // Promise<unknown>
```

### Örnek 3: Event Emitter Benzeri

```typescript
type EventMap = {
  login: (user: { id: number; isim: string }) => void;
  logout: () => void;
  mesaj: (mesaj: string) => void;
};

function on<K extends keyof EventMap>(event: K, handler: EventMap[K]) {
  // Kayıt mantığı...
}

on("login", (user) => {
  console.log(user.isim);  // user: { id: number; isim: string }
});
on("logout", () => {});
on("mesaj", (m) => console.log(m));
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- Fonksiyon parametrelerine ve dönüş değerine **tip atanır**
- **Optional** (`?`) ve **default** parametreler tanımlanabilir
- **Rest parametreler** dizi tipi alır
- **Function type expression**: `(a: T, b: T) => R`
- **Call signature**: interface içinde `(params) => return` ile fonksiyon tanımı
- **Construct signature**: `new (params) => Instance` ile constructor
- **Function overloading**: farklı imzalar, tek uygulama
- **void**: dönüş kullanılmaz; **never**: hiç dönmez
- **this** parametresi ile `this` tipi belirtilir
- Callback tipleri event handler ve yardımcı fonksiyonlarda sık kullanılır
