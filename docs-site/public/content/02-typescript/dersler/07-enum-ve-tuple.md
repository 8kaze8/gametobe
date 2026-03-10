# Enum ve Tuple

Bu derste TypeScript'te **enum** (numaralandırma) ve **tuple** (sıralı çoklu) tiplerini öğreneceksiniz. Her ikisi de belirli değer kümelerini veya sabit uzunluklu yapıları ifade etmek için kullanılır.

---

## Enum Nedir?

**Enum**, bir değişkene atanabilecek **sabit değerlerin listesidir**. İlişkili sabitleri gruplar ve okunabilir kod yazmanızı sağlar. JavaScript'te enum diye bir yapı yoktu; TypeScript derleyicisi enum'u JavaScript kodu üretirken obje veya IIFE'ye dönüştürür.

```typescript
// JavaScript'te yoktu - genelde böyle yapılırdı:
const Yon = {
  KUZEY: "kuzey",
  GUNEY: "guney",
  DOGU: "dogu",
  BATI: "bati"
};

// TypeScript enum ile:
enum Yon {
  Kuzey,
  Guney,
  Dogu,
  Bati
}

const secim = Yon.Kuzey;  // 0
```

---

## Numeric Enum (Varsayılan ve Özel Değerler)

Numeric enum'da varsayılan olarak ilk eleman **0**, sonrakiler sırayla **1, 2, 3...** alır.

```typescript
enum HTTPStatus {
  OK,           // 0
  Created,      // 1
  BadRequest,   // 2
  NotFound,     // 3
  ServerError   // 4
}

console.log(HTTPStatus.OK);         // 0
console.log(HTTPStatus.NotFound);   // 3
```

Özel sayı değeri vererek başlangıcı veya tüm değerleri değiştirebilirsiniz:

```typescript
enum HTTPStatus {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  NotFound = 404,
  ServerError = 500
}

console.log(HTTPStatus.OK);  // 200
```

Ara değer verilmezse önceki değere +1 eklenir:

```typescript
enum Sayilar {
  Bir = 1,
  Iki,    // 2
  Uc,     // 3
  Dort = 10,
  Bes     // 11
}
```

---

## String Enum

String enum'da her üyeye **string** atarsınız. Daha okunabilir ve debug sırasında daha anlamlıdır.

```typescript
enum Yon {
  Kuzey = "KUZEY",
  Guney = "GUNEY",
  Dogu = "DOGU",
  Bati = "BATI"
}

const yonum = Yon.Kuzey;  // "KUZEY"
```

💡 **İpucu:** String enum'larda reverse mapping olmaz; ancak JSON serialize edildiğinde anlamlı string değerler döner.

---

## Const Enum ve Performans

`const enum` derleme sonrasında **tamamen kaldırılır**; yerine literal değerler yazılır. Bundle boyutunu küçültür.

```typescript
const enum Yon {
  Kuzey,
  Guney,
  Dogu,
  Bati
}

const yon = Yon.Kuzey;
// Derleme sonrası: const yon = 0;
```

Normal enum runtime'da bir obje üretir; `const enum` üretmez.

---

## Reverse Mapping

Numeric enum'larda **sayıdan isme** erişim otomatik oluşur:

```typescript
enum Yon {
  Kuzey = 0,
  Guney = 1,
  Dogu = 2,
  Bati = 3
}

Yon[0];  // "Kuzey"
Yon[Yon.Kuzey];  // "Kuzey"
```

String enum'larda reverse mapping **yoktur**.

---

## Enum vs Union Types - Ne Zaman Hangisi?

Bazı durumlarda union type daha hafif ve yeterlidir:

```typescript
// Union type - sadece tip, runtime objesi yok
type Yon = "kuzey" | "guney" | "dogu" | "bati";

// Enum - runtime'da obje var
enum YonEnum {
  Kuzey, Guney, Dogu, Bati
}
```

**Union tercih edin:**
- Sadece string/sayı seti gerekiyorsa
- Ekstra obje referansı istemiyorsanız
- Daha hafif çıktı istiyorsanız

**Enum tercih edin:**
- Reverse mapping gerekiyorsa
- API'den gelen sayısal kodları isimle eşleştirmeniz gerekiyorsa (ör. HTTP status)
- Bir obje üzerinden namespace benzeri erişim istiyorsanız

⚠️ **Dikkat:** Heterogeneous enum (hem sayı hem string karışık) kullanımından kaçının. Kod karmaşıklığını artırır.

---

## Tuple Nedir?

**Tuple**, sabit uzunlukta ve her elemanı farklı tipte olabilen bir **sıralı çokludur**. Diziden farkı: eleman sayısı ve her pozisyondaki tip sabittir.

```typescript
// Dizi - tüm elemanlar aynı tip
const sayilar: number[] = [1, 2, 3];

// Tuple - her pozisyon farklı tip
const kisi: [string, number] = ["Ahmet", 25];
```

---

## Tuple Tanımlama

Tuple sözdizimi: köşeli parantez içinde virgülle ayrılmış tipler.

```typescript
// [string, number] - ilk eleman string, ikinci number
const koordinat: [number, number] = [41.0082, 28.9784];

// [string, number, boolean]
const kayit: [string, number, boolean] = ["id-1", 100, true];

// Tuple dizisi
const kullanicilar: [string, number][] = [
  ["Ali", 30],
  ["Veli", 25],
  ["Ayşe", 28]
];
```

---

## Optional Tuple Elemanları

`?` ile elemanlar opsiyonel yapılabilir:

```typescript
type Adres = [string, string?, string?];

const adres1: Adres = ["İstanbul", "Kadıköy"];
const adres2: Adres = ["Ankara", "Çankaya", "06500"];
const adres3: Adres = ["İzmir"];  // ilçe ve posta opsiyonel
```

---

## Rest Elements in Tuples

Tuple'da `...T[]` ile kalan elemanların tipini tanımlayabilirsiniz:

```typescript
type StringNumberBooleans = [string, number, ...boolean[]];

const a: StringNumberBooleans = ["merhaba", 1];
const b: StringNumberBooleans = ["merhaba", 1, true];
const c: StringNumberBooleans = ["merhaba", 1, true, false, true];
```

---

## Named Tuples (Labeled)

TypeScript 4.0+ ile tuple elemanlarına **isim** verilebilir. Okunabilirlik artar:

```typescript
type Koordinat = [x: number, y: number];

const nokta: Koordinat = [10, 20];
// nokta[0] ve nokta[1] hala geçerli
```

---

## Readonly Tuple

`readonly` ile tuple elemanları değiştirilemez yapılır:

```typescript
type ReadonlyKoordinat = readonly [number, number];

const nokta: ReadonlyKoordinat = [10, 20];
// nokta[0] = 5;  // ❌ Hata
```

---

## Tuple vs Array Farkı

| Özellik        | Tuple                      | Array              |
|----------------|----------------------------|--------------------|
| Uzunluk        | Sabit                      | Değişken           |
| Eleman tipleri | Pozisyona göre farklı      | Genelde aynı       |
| Tip güvenliği  | Her indeks ayrı tip       | Tek tip            |
| Kullanım       | Koordinat, key-value vb.   | Liste verileri     |

```typescript
// Array - push, pop ile uzunluk değişir
const arr: number[] = [1, 2, 3];
arr.push(4);  // OK

// Tuple - uzunluk sabit
const tup: [number, number] = [1, 2];
```

---

## Gerçek Dünya Örnekleri

### HTTP Status

```typescript
enum HTTPStatus {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  Unauthorized = 401,
  NotFound = 404,
  ServerError = 500
}

function handleResponse(status: HTTPStatus) {
  if (status === HTTPStatus.OK) {
    console.log("Başarılı");
  } else if (status === HTTPStatus.NotFound) {
    console.log("Bulunamadı");
  }
}
```

### Koordinat Sistemi

```typescript
type Koordinat2D = [number, number];
type Koordinat3D = [number, number, number];

function uzaklik(a: Koordinat2D, b: Koordinat2D): number {
  return Math.sqrt(
    Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)
  );
}
```

### Veritabanı Kaydı

```typescript
type KullaniciKaydi = [number, string, number, boolean];

const kayitlar: KullaniciKaydi[] = [
  [1, "Ali", 30, true],
  [2, "Veli", 25, false],
];

function kullaniciBul(kayitlar: KullaniciKaydi[], id: number): KullaniciKaydi | undefined {
  return kayitlar.find(([kayitId]) => kayitId === id);
}
```

---

## 📝 Özet

- **Enum**: Sabit değer grupları için. Numeric, string veya const enum.
- **Numeric enum**: Varsayılan 0'dan başlar; reverse mapping vardır.
- **String enum**: Daha okunaklı; reverse mapping yok.
- **const enum**: Derleme sonrası kaldırılır, performans avantajı.
- **Tuple**: Sabit uzunlukta, pozisyona göre tip tanımlı sıralı çoklu.
- **Optional** ve **rest** elemanlar tuple'da kullanılabilir.
- **Readonly tuple** ile immutability sağlanır.
- **Enum vs Union**: Hafif kullanım için union; runtime objesi gerekiyorsa enum.
