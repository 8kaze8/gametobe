# OOP — Nesne Yönelimli Programlama

Bu ders, JavaScript'te nesne yönelimli programlamanın temellerini öğretecek. Class syntax, kalıtım, kapsülleme ve gerçek dünya örnekleriyle OOP kavramlarını uygulayacaksınız.

---

## OOP Nedir ve Temel İlkeleri

**Nesne Yönelimli Programlama (OOP)**, yazılımı **nesneler** etrafında yapılandıran bir paradigmalıdır. Temel ilkeler:

1. **Kapsülleme (Encapsulation)**: Veri ve davranışı bir arada tutma, gizlilik
2. **Kalıtım (Inheritance)**: Bir sınıfın başka sınıftan özellik devralması
3. **Çok Biçimlilik (Polymorphism)**: Aynı interface ile farklı davranışlar
4. **Soyutlama (Abstraction)**: Karmaşıklığı gizleyip sade arayüz sunma

---

## Class Syntax (ES6+)

ES6 ile gelen `class` keyword'ü, constructor fonksiyonları için sözdizimsel şeker sağlar:

```javascript
class Kullanici {
  constructor(ad, email) {
    this.ad = ad;
    this.email = email;
  }

  selamla() {
    return `Merhaba, ${this.ad}!`;
  }
}

const kullanici = new Kullanici('Ahmet', 'ahmet@test.com');
console.log(kullanici.selamla());  // Merhaba, Ahmet!
```

---

## Constructor Metodu

`constructor`, sınıftan yeni nesne oluşturulduğunda otomatik çalışır. Nesnenin başlangıç durumunu kurar.

```javascript
class Araba {
  constructor(marka, model, yil) {
    this.marka = marka;
    this.model = model;
    this.yil = yil;
    this.hiz = 0;
  }
}

const araba = new Araba('Toyota', 'Corolla', 2023);
```

---

## Özellikler (Properties) ve Metotlar

```javascript
class Dikdortgen {
  // Özellikler constructor'da veya sınıf gövdesinde
  constructor(genislik, yukseklik) {
    this.genislik = genislik;
    this.yukseklik = yukseklik;
  }

  // Metot
  alan() {
    return this.genislik * this.yukseklik;
  }

  cevre() {
    return 2 * (this.genislik + this.yukseklik);
  }
}
```

---

## this Keyword Detaylı

`this`, **çağrıldığı bağlama** (context) göre değişir:

```javascript
class Sayac {
  constructor() {
    this.deger = 0;
  }

  artir() {
    this.deger++;  // this = Sayac örneği
  }
}

const s = new Sayac();
s.artir();  // this = s
```

⚠️ **Dikkat:** Callback'lerde `this` kaybolabilir. Çözüm: arrow function veya `bind`:

```javascript
class Ornek {
  constructor() {
    this.isim = 'Test';
  }

  // Arrow function this'i lexical olarak bağlar
  gecikmeli = () => {
    console.log(this.isim);  // Doğru çalışır
  };
}
```

---

## Getter ve Setter

Özelliklere erişimi kontrol etmek için `get` ve `set` kullanılır:

```javascript
class Daire {
  constructor(yaricap) {
    this._yaricap = yaricap;  // _ ile "private" hissi
  }

  get yaricap() {
    return this._yaricap;
  }

  set yaricap(deger) {
    if (deger < 0) throw new Error('Yarıçap negatif olamaz');
    this._yaricap = deger;
  }

  get alan() {
    return Math.PI * this._yaricap ** 2;
  }
}

const d = new Daire(5);
console.log(d.alan);      // Getter — parantez yok
d.yaricap = 10;           // Setter — atama gibi
```

---

## Static Metotlar ve Özellikler

Sınıfın **kendisine** ait; örnekler üzerinden değil, sınıf adıyla çağrılır:

```javascript
class MathUtils {
  static PI = 3.14159;

  static topla(a, b) {
    return a + b;
  }

  static karesi(x) {
    return x * x;
  }
}

console.log(MathUtils.PI);
console.log(MathUtils.topla(2, 3));
// const m = new MathUtils(); m.topla(2,3) — HATA!
```

---

## Kalıtım (Inheritance) — extends

Bir sınıf başka sınıftan özellik devralır:

```javascript
class Hayvan {
  constructor(isim) {
    this.isim = isim;
  }

  konus() {
    return `${this.isim} bir ses çıkarıyor`;
  }
}

class Kopek extends Hayvan {
  constructor(isim, irk) {
    super(isim);   // Üst sınıf constructor'ını çağır — ZORUNLU
    this.irk = irk;
  }

  konus() {
    return `${this.isim} hav hav!`;
  }
}

const kopek = new Kopek('Karabaş', 'Golden');
console.log(kopek.konus());  // Karabaş hav hav!
```

---

## super Keyword

`super`, üst sınıfa referans verir:

```javascript
class Ucak extends Arac {
  constructor(marka, maxHiz) {
    super(marka);  // Önce üst constructor
    this.maxHiz = maxHiz;
  }

  bilgi() {
    return super.bilgi() + `, Max: ${this.maxHiz} km/s`;  // Üst metodu çağır
  }
}
```

---

## Method Overriding

Alt sınıf, üst sınıfın metotunu aynı isimle yeniden tanımlayarak **ezebilir** (override):

```javascript
class Sekil {
  alan() {
    return 0;
  }
}

class Kare extends Sekil {
  constructor(kenar) {
    super();
    this.kenar = kenar;
  }

  alan() {
    return this.kenar * this.kenar;  // Override
  }
}
```

---

## Kapsülleme (Encapsulation) — # Private Fields

ES2022 ile **#** ile private alanlar:

```javascript
class BankaHesabi {
  #bakiye = 0;  // Dışarıdan erişilemez

  constructor(baslangic) {
    this.#bakiye = baslangic;
  }

  paraYatir(tutar) {
    if (tutar > 0) this.#bakiye += tutar;
  }

  bakiyeGoster() {
    return this.#bakiye;  // Sadece sınıf içinden
  }
}

const hesap = new BankaHesabi(100);
// hesap.#bakiye — SyntaxError!
console.log(hesap.bakiyeGoster());  // 100
```

---

## Çok Biçimlilik (Polymorphism)

Farklı sınıflar aynı metodu farklı şekilde uygular:

```javascript
class Sekil {
  alan() {
    throw new Error('Alt sınıf implement etmeli');
  }
}

class Dikdortgen extends Sekil {
  constructor(g, h) {
    super();
    this.g = g;
    this.h = h;
  }
  alan() { return this.g * this.h; }
}

class Ucgen extends Sekil {
  constructor(taban, yukseklik) {
    super();
    this.taban = taban;
    this.yukseklik = yukseklik;
  }
  alan() { return (this.taban * this.yukseklik) / 2; }
}

// Aynı metot, farklı davranış
const sekiller = [new Dikdortgen(4, 5), new Ucgen(4, 5)];
sekiller.forEach(s => console.log(s.alan()));  // 20, 10
```

---

## instanceof Operatörü

Nesnenin belirli bir sınıftan olup olmadığını kontrol eder:

```javascript
const kopek = new Kopek('Rex');
console.log(kopek instanceof Kopek);   // true
console.log(kopek instanceof Hayvan);  // true
console.log(kopek instanceof Object);  // true
```

---

## Mixin Pattern

Birden fazla sınıftan davranış almak için:

```javascript
const Yuzebilir = (Base) => class extends Base {
  yuz() {
    return 'Yüzüyor...';
  }
};

const Ucabilir = (Base) => class extends Base {
  uc() {
    return 'Uçuyor...';
  }
};

class Kus extends Ucabilir(Object) {}
class Ordek extends Yuzebilir(Ucabilir(Object)) {}
```

---

## Prototype Chain (Kavramsal)

JavaScript'te kalıtım **prototype** zinciri ile çalışır. `class` sözdizimi bunu sadeleştirir:

```javascript
// class A extends B — A.prototype, B.prototype'ı genişletir
// new A() — A.prototype'dan özellikleri alır
```

Her nesnenin `__proto__` (veya `Object.getPrototypeOf()`) ile erişilen bir prototype'ı vardır.

---

## Class vs Factory Function Tartışması

**Factory function** — `new` kullanmadan nesne döndüren fonksiyon:

```javascript
function kullaniciOlustur(ad, email) {
  return {
    ad,
    email,
    selamla() {
      return `Merhaba, ${this.ad}`;
    }
  };
}

const u = kullaniciOlustur('Ali', 'ali@test.com');
```

| Class | Factory |
|-------|---------|
| `new` gerekir | `new` gerekmez |
| `instanceof` çalışır | Prototype zinciri yok |
| Kalıtım kolay | Kompozisyon tercih edilir |

💡 **İpucu:** Basit nesneler için factory, hiyerarşi ve OOP pattern'ları için class kullanın.

---

## Gerçek Dünya Örnekleri

### Araç Sınıfı Hiyerarşisi

```javascript
class Arac {
  constructor(marka, model) {
    this.marka = marka;
    this.model = model;
    this.hiz = 0;
  }

  hizlan(deger) {
    this.hiz += deger;
  }
}

class Otomobil extends Arac {
  constructor(marka, model, kapiSayisi) {
    super(marka, model);
    this.kapiSayisi = kapiSayisi;
  }
}

class Kamyon extends Arac {
  constructor(marka, model, yukKapasitesi) {
    super(marka, model);
    this.yukKapasitesi = yukKapasitesi;
  }
}
```

### Kullanıcı Yönetimi

```javascript
class Kullanici {
  constructor(id, ad, email) {
    this.id = id;
    this.ad = ad;
    this.email = email;
  }
}

class Admin extends Kullanici {
  constructor(id, ad, email, yetkiler) {
    super(id, ad, email);
    this.yetkiler = yetkiler;
  }

  kullaniciSil(kullaniciId) {
    return `Kullanıcı ${kullaniciId} silindi`;
  }
}
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **OOP** ilkeleri: kapsülleme, kalıtım, çok biçimlilik
- **class** syntax: constructor, özellikler, metotlar
- **this** bağlamı, callback'lerde dikkat
- **getter** ve **setter** ile kontrollü erişim
- **static** metotlar ve özellikler
- **extends** ve **super** ile kalıtım
- **Method overriding** ile özelleştirme
- **# private** alanlar ile kapsülleme
- **instanceof** ile tip kontrolü
- **Mixin** ile çoklu davranış
- **Class** vs **Factory** seçimi

---

**Sonraki Ders:** İleri Konular — Closure, Generator, Proxy, Debounce, Currying.
