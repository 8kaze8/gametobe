# Class ve OOP

Bu derste TypeScript'te **sınıf (class)** kullanımını, access modifier'ları, abstract sınıfları ve OOP desenlerini öğreneceksiniz. JavaScript ES6 class syntax'ını biliyorsunuz; TypeScript bu yapıya **tipler** ekleyerek güçlendirir.

---

## TypeScript'te Class Kullanımı

TypeScript sınıfları JavaScript sınıflarının genişletilmiş halidir. Property'lere ve metodlara **açık tip** verilir:

```typescript
class Kullanici {
  isim: string;
  yas: number;

  constructor(isim: string, yas: number) {
    this.isim = isim;
    this.yas = yas;
  }

  selamla(): string {
    return `Merhaba, ben ${this.isim}`;
  }
}

const kullanici = new Kullanici("Ali", 30);
console.log(kullanici.selamla());
```

---

## Class Property Tipleri

Her property için tip tanımlanmalıdır. Varsayılan değer vererek tip inference'a izin verebilirsiniz:

```typescript
class Urun {
  id: number;
  ad: string;
  fiyat: number;
  stok: number = 0;

  constructor(id: number, ad: string, fiyat: number, stok?: number) {
    this.id = id;
    this.ad = ad;
    this.fiyat = fiyat;
    if (stok !== undefined) this.stok = stok;
  }
}
```

---

## Constructor ile Tip Tanımlama

Constructor parametrelerine de tip verilir:

```typescript
class Nokta {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  uzaklik(): number {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}
```

---

## Access Modifiers: public, private, protected

TypeScript'te property ve metodların **erişilebilirliği** modifier ile belirlenir:

| Modifier   | Sınıf içi | Alt sınıf | Dışarıdan |
|------------|-----------|-----------|-----------|
| `public`   | ✓         | ✓         | ✓         |
| `private`  | ✓         | ✗         | ✗         |
| `protected`| ✓         | ✓         | ✗         |

```typescript
class BankaHesabi {
  public hesapNo: string;
  private bakiye: number;
  protected parola: string;

  constructor(hesapNo: string, bakiye: number, parola: string) {
    this.hesapNo = hesapNo;
    this.bakiye = bakiye;
    this.parola = parola;
  }

  public bakiyeGoster(): number {
    return this.bakiye;
  }

  private bakiyeGuncelle(tutar: number): void {
    this.bakiye += tutar;
  }

  public paraYatir(tutar: number): void {
    if (tutar > 0) this.bakiyeGuncelle(tutar);
  }
}
```

💡 **İpucu:** Varsayılan modifier `public`'tir. Yazmasanız da public kabul edilir.

---

## readonly Modifier

`readonly` ile property sadece **tanımlandığı veya constructor'da** atanabilir; sonrasında değiştirilemez:

```typescript
class Konfigurasyon {
  readonly apiUrl: string;
  readonly timeout: number = 5000;

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }
}
```

---

## Parameter Properties (Constructor Kısayolu)

Constructor parametresine `public`, `private`, `protected` veya `readonly` verirseniz, **otomatik property** oluşur:

```typescript
class Kullanici {
  constructor(
    public isim: string,
    public yas: number,
    private email: string,
    readonly id: number
  ) {}
}

const k = new Kullanici("Ali", 30, "ali@test.com", 1);
k.isim;   // ✓
k.id;     // ✓
// k.email;  // ❌ private
```

---

## Abstract Class ve Abstract Methods

**Abstract sınıf** doğrudan örneklenemez; sadece **kalıtım** için kullanılır. Abstract metodlar alt sınıfta **mutlaka** implemente edilmelidir:

```typescript
abstract class Sekil {
  constructor(public renk: string) {}

  abstract alan(): number;
  abstract cevre(): number;

  bilgi(): string {
    return `${this.renk} renkli şekil, alan: ${this.alan()}`;
  }
}

class Dikdortgen extends Sekil {
  constructor(renk: string, public genislik: number, public yukseklik: number) {
    super(renk);
  }

  alan(): number {
    return this.genislik * this.yukseklik;
  }

  cevre(): number {
    return 2 * (this.genislik + this.yukseklik);
  }
}
```

---

## Interface Implements

Sınıf bir veya birden fazla **interface**'i implemente edebilir:

```typescript
interface Yazilabilir {
  yaz(metin: string): void;
}

interface Okunabilir {
  oku(): string;
}

class Dosya implements Yazilabilir, Okunabilir {
  private icerik: string = "";

  yaz(metin: string): void {
    this.icerik += metin;
  }

  oku(): string {
    return this.icerik;
  }
}
```

---

## Static Members

`static` üyeler sınıfın kendisine aittir; instance'a değil:

```typescript
class Matematik {
  static PI: number = 3.14159;
  static topla(a: number, b: number): number {
    return a + b;
  }
}

console.log(Matematik.PI);
console.log(Matematik.topla(3, 5));
```

---

## Getter/Setter ile Tipler

Getter ve setter'da dönüş ve parametre tipleri belirtilir:

```typescript
class Daire {
  private _yaricap: number = 0;

  get yaricap(): number {
    return this._yaricap;
  }

  set yaricap(deger: number) {
    if (deger < 0) throw new Error("Yarıçap negatif olamaz");
    this._yaricap = deger;
  }
}
```

---

## Generic Class

Sınıflar da generic olabilir:

```typescript
class Kutu<T> {
  private icerik: T;

  constructor(icerik: T) {
    this.icerik = icerik;
  }

  getIcerik(): T {
    return this.icerik;
  }
}
```

---

## Gerçek Dünya Örnekleri

### Logger Sınıfı

```typescript
enum LogLevel {
  Debug,
  Info,
  Warn,
  Error
}

class Logger {
  private static instance: Logger;
  private level: LogLevel = LogLevel.Info;

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  info(msg: string): void {
    console.log(`[INFO] ${new Date().toISOString()} - ${msg}`);
  }

  error(msg: string): void {
    console.error(`[ERROR] ${new Date().toISOString()} - ${msg}`);
  }
}
```

### Repository Pattern

```typescript
interface Entity {
  id: number;
}

interface BaseRepository<T extends Entity> {
  findById(id: number): T | undefined;
  save(entity: Omit<T, "id">): T;
}

class Kullanici implements Entity {
  constructor(public id: number, public isim: string, public email: string) {}
}

class KullaniciRepository implements BaseRepository<Kullanici> {
  private kayitlar: Kullanici[] = [];
  private sonId = 0;

  findById(id: number): Kullanici | undefined {
    return this.kayitlar.find((k) => k.id === id);
  }

  save(entity: Omit<Kullanici, "id">): Kullanici {
    const yeni = new Kullanici(++this.sonId, entity.isim, entity.email);
    this.kayitlar.push(yeni);
    return yeni;
  }
}
```

---

⚠️ **Dikkat:** TypeScript'te `private` ve `protected` sadece **derleme zamanında** etkilidir. JavaScript'e derlendiğinde bu modifier'lar kaldırılır; runtime'da erişim engellenmez.

---

## 📝 Özet

- **Class property** ve **constructor** parametrelerine tip verilir.
- **public**, **private**, **protected** erişim düzeyini belirler.
- **readonly** ile property sonradan değiştirilemez.
- **Parameter properties** ile constructor kısayolu kullanılır.
- **Abstract class** ve **abstract method** ile şablon sınıflar oluşturulur.
- **implements** ile interface'ler uygulanır.
- **Static** üyeler sınıfa aittir.
- **Generic class** ile tip parametreli sınıflar yazılır.
