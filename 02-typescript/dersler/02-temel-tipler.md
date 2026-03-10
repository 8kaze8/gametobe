# Temel Tipler

TypeScript'in temelini oluşturan tip sistemi bu derste detaylıca incelenecektir. JavaScript'teki primitif tiplere TypeScript'te nasıl tip atadığınızı ve ek tipleri öğreneceksiniz.

---

## Type Annotation Nedir?

**Type annotation** (tip açıklaması), bir değişkene, parametreye veya dönüş değerine hangi tipin atanacağını açıkça belirtmektir. Sözdizimi: `değişken: tip`.

```typescript
// Değişkende tip açıklaması
let isim: string = "Ahmet";
let yas: number = 25;
let aktif: boolean = true;

// JavaScript'te bunu yapmıyorduk; TypeScript bize bu güvenliği sağlıyor
isim = 123;  // ❌ Type 'number' is not assignable to type 'string'
```

Fonksiyonlarda da kullanılır:

```typescript
function toplam(a: number, b: number): number {
  return a + b;
}
```

---

## Primitive Tipler: string, number, boolean

JavaScript'teki üç temel primitif tip TypeScript'te aynı şekilde kullanılır:

### string

Metin verileri için kullanılır. Tek tırnak, çift tırnak veya template literal kabul edilir.

```typescript
let mesaj: string = "Merhaba";
let baslik: string = 'TypeScript';
let selam: string = `Merhaba, ${mesaj}!`;
```

### number

Hem tam sayılar hem ondalıklı sayılar için kullanılır. JavaScript'te ayrı `int` veya `float` yoktur.

```typescript
let tamSayi: number = 42;
let ondalik: number = 3.14;
let negatif: number = -10;
let hex: number = 0xf00d;
```

### boolean

`true` veya `false` değerleri.

```typescript
let dogru: boolean = true;
let yanlis: boolean = false;
```

---

## any Tipi ve Neden Kaçınmalıyız

`any` tipi, TypeScript'in tip kontrolünü devre dışı bırakır. Her şeyi kabul eder:

```typescript
let degisken: any = "merhaba";
degisken = 42;       // OK
degisken = true;     // OK
degisken.foo();      // Derleme hatası vermez ama runtime'da patlar!
```

⚠️ **Dikkat:** `any` kullanmak, TypeScript'in sağladığı güvenliği büyük ölçüde ortadan kaldırır. Mümkün olduğunca kaçının; `unknown` veya daha spesifik tipler tercih edin.

```typescript
// Kötü: any kullanımı
function parseJSON(json: string): any {
  return JSON.parse(json);
}
const sonuc = parseJSON('{"a": 1}');
sonuc.xyz();  // Derleme geçer, runtime hata!

// İyi: Belirli bir tip tanımlayın
interface Konfig {
  a: number;
}
function parseJSON(json: string): Konfig {
  return JSON.parse(json);
}
```

---

## unknown Tipi ve any'den Farkı

`unknown` da her tipi kabul eder, ancak **kullanmadan önce tip kontrolü zorunludur**. Bu sayede güvenli kalırsınız:

```typescript
let deger: unknown = "merhaba";

// ❌ Hata: deger tipi bilinmiyor
// console.log(deger.toUpperCase());

// ✅ Önce tip kontrolü yapın
if (typeof deger === "string") {
  console.log(deger.toUpperCase());  // OK
}

// Veya type assertion ile (dikkatli kullanın)
console.log((deger as string).toUpperCase());
```

| Özellik | any | unknown |
|---------|-----|---------|
| Her değer atanabilir | Evet | Evet |
| Doğrudan metod/property kullanımı | Evet | Hayır |
| Tip kontrolünden sonra kullanım | Gereksiz | Zorunlu |

💡 **İpucu:** Dış kaynaklardan gelen verileri (API, JSON.parse vb.) `unknown` ile işaretleyip, sonra uygun tip kontrolü veya assertion ile kullanın.

---

## void Tipi (Fonksiyonlarda)

`void`, bir fonksiyonun **hiçbir şey döndürmediği** anlamına gelir. `return` yok veya sadece `return;` kullanılır:

```typescript
function logMesaj(mesaj: string): void {
  console.log(mesaj);
  // return yok veya return; (değer yok)
}

function uyar(): void {
  alert("Dikkat!");
}
```

JavaScript'te `undefined` dönen fonksiyonlar da `void` ile işaretlenir. `void` ve `undefined` arasında ince bir fark vardır (ilerideki derste ele alınacak).

---

## never Tipi

`never`, **asla gerçekleşmeyen** bir değeri temsil eder. Fonksiyon hiç normal şekilde bitmezse (sonsuz döngü veya exception fırlatma) kullanılır:

```typescript
// Sonsuz döngü - hiç return etmez
function sonsuzDongu(): never {
  while (true) {
    // ...
  }
}

// Hata fırlatma - normal çıkış yok
function hataFirlat(mesaj: string): never {
  throw new Error(mesaj);
}

// Exhaustive check - tüm durumlar ele alınmış mı kontrol
type Sekil = "daire" | "kare";
function alan(sekil: Sekil): number {
  switch (sekil) {
    case "daire": return Math.PI;
    case "kare": return 1;
    default:
      const _exhaustive: never = sekil;  // Yeni tip eklenirse burada hata alırsınız
      return _exhaustive;
  }
}
```

---

## null ve undefined

JavaScript'te `null` ve `undefined` farklı anlamlara gelir. TypeScript'te de ayrı tiplerdir:

```typescript
let a: undefined = undefined;
let b: null = null;

// strictNullChecks kapalıyken (önerilmez):
let c: string = null;  // Eski davranış

// strictNullChecks açıkken (önerilir):
let d: string = null;  // ❌ Hata!
let e: string | null = null;  // ✅ Union type gerekir
```

---

## strictNullChecks

`tsconfig.json` içinde `strict: true` veya `strictNullChecks: true` etkinse, `null` ve `undefined` sadece kendilerine veya union tiplerine atanabilir:

```typescript
// strictNullChecks: true
function bulKullanici(id: number): Kullanici | undefined {
  const k = veritabani.get(id);
  return k;  // Kullanici | undefined
}

const kullanici = bulKullanici(1);
// kullanici undefined olabilir, direkt property erişimi tehlikeli
console.log(kullanici.isim);  // ❌ Object is possibly 'undefined'

// Önce kontrol edin
if (kullanici) {
  console.log(kullanici.isim);  // ✅
}
```

---

## Array Tipleri (string[], Array<number>)

Dizileri iki şekilde tanımlayabilirsiniz:

```typescript
// Yöntem 1: tip[]
let isimler: string[] = ["Ali", "Veli", "Ayşe"];
let sayilar: number[] = [1, 2, 3];

// Yöntem 2: Array<tip>
let renkler: Array<string> = ["kırmızı", "mavi", "yeşil"];

// Boş dizi
let bos: number[] = [];
```

İkisi de aynı anlama gelir; proje stilinde hangisi kullanılıyorsa onu tercih edin.

```typescript
// Karışık tip - union kullanın
let karisik: (string | number)[] = ["elma", 1, "armut", 2];
```

---

## Tuple Tipi

**Tuple**, sabit uzunlukta ve her elemanı farklı tipte olan dizi türüdür. JavaScript'te doğrudan karşılığı yoktur:

```typescript
// [string, number] - ilk eleman string, ikinci number
let kullanici: [string, number] = ["Ahmet", 25];

console.log(kullanici[0]);  // "Ahmet" - string
console.log(kullanici[1]);  // 25 - number

// kullanici[2] = true;  // ❌ Tuple'da 3. eleman yok

// Kullanım senaryosu: API'den dönen [veri, hata] çifti
type Sonuc<T> = [T, null] | [null, Error];
function fetcData(): Sonuc<string> {
  try {
    return ["veri", null];
  } catch (e) {
    return [null, e as Error];
  }
}
```

---

## Object Tipi

`object` tipi, primitif olmayan her şeyi kabul eder (`string`, `number`, `boolean`, `null`, `undefined` hariç):

```typescript
let obje: object = { a: 1, b: 2 };
obje = [1, 2, 3];   // OK - dizi de object
obje = {};          // OK
// obje = 42;       // ❌ number primitive

// Daha spesifik olmak için interface veya type kullanın
interface Kullanici {
  isim: string;
  yas: number;
}
let k: Kullanici = { isim: "Ali", yas: 30 };
```

---

## Type Inference (Tip Çıkarımı)

TypeScript, çoğu yerde tipi sizin yazmanıza gerek kalmadan **otomatik çıkarır**:

```typescript
let mesaj = "Merhaba";     // mesaj: string çıkarılır
let sayi = 42;             // sayi: number çıkarılır
let dogru = true;          // dogru: boolean çıkarılır

const arr = [1, 2, 3];     // arr: number[] çıkarılır
const kisiler = ["Ali", "Veli"];  // kisiler: string[]
```

Fonksiyon return değerinde de çıkarım yapılır:

```typescript
function carp(a: number, b: number) {
  return a * b;  // Return tipi: number (otomatik)
}
```

💡 **İpucu:** Açıkça yazmanız gerekmeyen yerlerde tip çıkarımına güvenin; kod daha okunaklı kalır. Ancak public API'lerde veya karmaşık fonksiyonlarda açık tip yazmak faydalıdır.

---

## Literal Types

Bir değişkenin sadece **belirli değerler** alabilmesini sağlar:

```typescript
let yon: "kuzey" | "güney" | "doğu" | "batı" = "kuzey";
yon = "kuzey";   // OK
// yon = "merkez";  // ❌

type Yanit = "evet" | "hayır";
let cevap: Yanit = "evet";
```

Numeric literal:

```typescript
let zar: 1 | 2 | 3 | 4 | 5 | 6 = 3;
```

Boolean literal (nadiren kullanılır):

```typescript
let evet: true = true;
// evet = false;  // ❌
```

---

## Detaylı Kod Örnekleri

### Örnek 1: Kullanıcı Validasyonu

```typescript
function gecerliYas(yas: unknown): boolean {
  if (typeof yas !== "number") return false;
  if (Number.isNaN(yas)) return false;
  return yas >= 0 && yas <= 150;
}

console.log(gecerliYas(25));    // true
console.log(gecerliYas("25"));  // false
console.log(gecerliYas(-1));    // false
```

### Örnek 2: Tuple ile Koordinat

```typescript
type Koordinat = [number, number];

function uzaklik(a: Koordinat, b: Koordinat): number {
  const [x1, y1] = a;
  const [x2, y2] = b;
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

console.log(uzaklik([0, 0], [3, 4]));  // 5
```

### Örnek 3: strictNullChecks ile Güvenli Erişim

```typescript
function ilkEleman<T>(arr: T[]): T | undefined {
  return arr[0];
}

const sayilar = [1, 2, 3];
const ilk = ilkEleman(sayilar);

if (ilk !== undefined) {
  console.log(ilk + 1);  // Güvenli
}
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Type annotation** (`: tip`) ile değişken ve fonksiyonlara tip atanır
- **Primitive tipler**: `string`, `number`, `boolean`
- **any**'den kaçının; mümkünse **unknown** kullanın
- **void**: dönüş değeri olmayan fonksiyonlar için
- **never**: hiç bitmeyen veya hata fırlatan fonksiyonlar için
- **null** ve **undefined** için **strictNullChecks** ile güvenli kullanım
- **Diziler**: `string[]` veya `Array<string>`
- **Tuple**: sabit uzunluk ve farklı tiplerde elemanlar
- **Type inference** ile tipi derleyici çıkarır
- **Literal types** ile sadece belirli değerlere izin verilir
