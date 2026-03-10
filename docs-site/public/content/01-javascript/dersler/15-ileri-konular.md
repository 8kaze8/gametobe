# İleri JavaScript Konuları

Bu ders, JavaScript'in ileri seviye özelliklerini kapsar. Closure, Hoisting, Generator, Proxy, Debounce/Throttle ve daha fazlasıyla dilin derinliklerine dalacağız.

---

## Closure Detaylı

**Closure**, bir fonksiyonun kendi scope'u dışındaki değişkenlere erişebilmesidir. Fonksiyon tanımlandığı ortamdaki (lexical) değişkenleri "hatırlar".

```javascript
function disFonksiyon() {
  const mesaj = 'Merhaba';
  function icFonksiyon() {
    console.log(mesaj);  // disFonksiyon'ın mesaj'ına erişir
  }
  return icFonksiyon;
}

const fn = disFonksiyon();
fn();  // 'Merhaba' — mesaj hâlâ erişilebilir
```

---

## Closure ile Private Değişkenler

Closure kullanarak gerçek private değişkenler oluşturulabilir:

```javascript
function sayacOlustur() {
  let sayac = 0;  // Dışarıdan erişilemez
  return {
    artir() {
      return ++sayac;
    },
    azalt() {
      return --sayac;
    },
    getDeger() {
      return sayac;
    }
  };
}

const sayac = sayacOlustur();
sayac.artir();  // 1
sayac.artir();  // 2
// sayac — direkt erişim yok
```

💡 **İpucu:** Factory function + closure, ES6 class'tan önce private veri için yaygın pattern'di.

---

## Hoisting Detaylı (var, let, function, class)

**Hoisting**, değişken ve fonksiyon tanımlarının scope'un en üstüne "kaldırılması" davranışıdır.

### var

```javascript
console.log(x);  // undefined (tanımsız değil!)
var x = 5;
console.log(x);  // 5

// Aslında şöyle yorumlanır:
// var x;
// console.log(x);  // undefined
// x = 5;
```

### let ve const

```javascript
console.log(y);  // ReferenceError!
let y = 5;
```

`let` ve `const` da hoist edilir ama **Temporal Dead Zone (TDZ)** nedeniyle tanımlanana kadar erişilemez.

### function

```javascript
selamla();  // Çalışır: "Merhaba"
function selamla() {
  console.log('Merhaba');
}
```

Fonksiyon declarasyonları tam olarak hoist edilir.

### class

```javascript
new Kutu();  // ReferenceError!
class Kutu {}
```

`class` hoist edilir ama TDZ'de kalır; tanımlanmadan önce kullanılamaz.

---

## Temporal Dead Zone (TDZ)

`let` ve `const` ile tanımlanan değişkenler, tanımlama satırına kadar **erişilemez** (TDZ):

```javascript
{
  console.log(a);  // ReferenceError — TDZ
  let a = 10;
  console.log(a);  // 10
}
```

⚠️ **Dikkat:** `typeof` bile TDZ'deki değişkene erişmeye çalışırsa hata verir.

---

## Event Loop Detaylı (Microtask vs Macrotask)

### Macrotask (Görev Kuyruğu)

- `setTimeout`, `setInterval`
- I/O işlemleri
- UI rendering

### Microtask (Mikro Görev Kuyruğu)

- Promise `.then`, `.catch`, `.finally`
- `queueMicrotask()`
- `MutationObserver`

**Sıra:** Her macrotask'tan sonra **tüm** microtask'lar çalıştırılır.

```javascript
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
queueMicrotask(() => console.log('4'));
console.log('5');
// 1, 5, 3, 4, 2
```

---

## WeakMap ve WeakSet

### WeakMap

Anahtar olarak **sadece nesne** kabul eder. Referansı kalmayan nesneler çöp toplayıcı tarafından silinir:

```javascript
let obj = { id: 1 };
const wm = new WeakMap();
wm.set(obj, 'gizli veri');
console.log(wm.get(obj));  // 'gizli veri'
obj = null;  // Artık WeakMap'teki girdi GC ile silinebilir
```

- Anahtarlar için `.size`, `.keys()`, `.values()` yok
- Zayıf referans; memory leak önler

### WeakSet

Sadece nesne tutar; zayıf referans:

```javascript
const ws = new WeakSet();
const obj = {};
ws.add(obj);
console.log(ws.has(obj));  // true
```

---

## Symbol Veri Tipi

**Symbol**, benzersiz ve değiştirilemez bir primitiftir. Özellik çakışmasını önlemek için kullanılır:

```javascript
const id1 = Symbol('id');
const id2 = Symbol('id');
console.log(id1 === id2);  // false

const obj = {
  [id1]: 123,
  id: 'normal'
};
console.log(obj[id1]);  // 123
```

---

## Well-Known Symbols

### Symbol.iterator

Nesneyi `for...of` ile iterable yapar:

```javascript
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    return {
      next: () => ({
        value: current,
        done: current++ > this.to
      })
    };
  }
};
for (const n of range) console.log(n);  // 1, 2, 3
```

### Symbol.toPrimitive

Nesnenin primitive'e dönüşümünü kontrol eder:

```javascript
const obj = {
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return 42;
    if (hint === 'string') return 'metin';
    return 'default';
  }
};
+obj;  // 42
String(obj);  // 'metin'
```

---

## Iterator Protokolü

`.next()` metodu olan ve `{ value, done }` döndüren nesneler iterator'dır:

```javascript
const iterator = {
  values: [1, 2, 3],
  index: 0,
  next() {
    if (this.index >= this.values.length) {
      return { done: true };
    }
    return { value: this.values[this.index++], done: false };
  }
};
```

---

## Generator Fonksiyonlar (function*)

**Generator**, durumu koruyan özel iterator üretir. `yield` ile değer döndürür ve duraklar:

```javascript
function* sayilar() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = sayilar();
console.log(gen.next());  // { value: 1, done: false }
console.log(gen.next());  // { value: 2, done: false }
console.log(gen.next());  // { value: 3, done: false }
console.log(gen.next());  // { value: undefined, done: true }
```

---

## yield Keyword

`yield` generator'ı duraklatır ve değer döndürür. `.next(arg)` ile generator'a değer gönderilebilir:

```javascript
function* echo() {
  const x = yield 'ilk';
  const y = yield x;
  return y;
}
const g = echo();
g.next();      // { value: 'ilk', done: false }
g.next(10);    // { value: 10, done: false }
g.next(20);    // { value: 20, done: true }
```

---

## for...of ile Generator Kullanımı

```javascript
function* sonsuzSayac(baslangic = 0) {
  let i = baslangic;
  while (true) {
    yield i++;
  }
}

const gen = sonsuzSayac(5);
// Dikkat: sonsuz döngü! break ile çıkılmalı
for (const n of gen) {
  console.log(n);
  if (n >= 8) break;
}
// 5, 6, 7, 8
```

---

## Proxy ve Reflect (Giriş)

### Proxy

Nesne üzerindeki işlemlere araya girme (trap):

```javascript
const hedef = { ad: 'Test' };
const proxy = new Proxy(hedef, {
  get(target, prop) {
    return `[${target[prop]}]`;
  },
  set(target, prop, value) {
    target[prop] = value.toUpperCase();
    return true;
  }
});

console.log(proxy.ad);   // '[Test]'
proxy.ad = 'yeni';       // set trap
console.log(proxy.ad);   // '[YENI]'
```

### Reflect

Proxy trap'lerinde varsayılan davranışı uygulamak için:

```javascript
get(target, prop) {
  console.log(`Okunan: ${prop}`);
  return Reflect.get(target, prop);
}
```

---

## Map ve Set Detaylı

### Map

Anahtar-değer çiftleri; anahtar herhangi bir tip olabilir:

```javascript
const map = new Map();
map.set('ad', 'Ali');
map.set(1, 'sayi');
map.set({ id: 1 }, 'nesne anahtar');

map.get('ad');       // 'Ali'
map.has('ad');       // true
map.size;            // 3
map.delete('ad');
map.clear();

// Iterasyon
for (const [k, v] of map) { }
map.forEach((v, k) => { });
```

### Set

Benzersiz değerler; tekrarsız koleksiyon:

```javascript
const set = new Set([1, 2, 2, 3, 3]);
console.log([...set]);  // [1, 2, 3]
set.add(4);
set.has(4);  // true
set.delete(4);
```

---

## structuredClone ile Deep Copy

Derin kopyalama için modern API:

```javascript
const orijinal = { a: 1, b: { c: 2 } };
const kopya = structuredClone(orijinal);
kopya.b.c = 99;
console.log(orijinal.b.c);  // 2 — değişmedi
```

⚠️ **Dikkat:** Fonksiyon, Symbol, DOM node gibi tipler kopyalanamaz.

---

## Debounce ve Throttle

### Debounce

Belirli süre içinde tekrar çağrılmazsa işlemi çalıştırır (arama kutusu, resize):

```javascript
function debounce(fn, ms) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), ms);
  };
}

const ara = debounce((term) => console.log('Arama:', term), 300);
// Kullanıcı yazmayı bıraktıktan 300ms sonra ara() çalışır
```

### Throttle

Belirli aralıklarla en fazla bir kez çalıştırır (scroll, mousemove):

```javascript
function throttle(fn, ms) {
  let sonCagri = 0;
  return function (...args) {
    const simdi = Date.now();
    if (simdi - sonCagri >= ms) {
      sonCagri = simdi;
      fn.apply(this, args);
    }
  };
}

const logScroll = throttle(() => console.log('scroll'), 200);
```

💡 **İpucu:** Arama için debounce, scroll/scroll için throttle kullanın.

---

## Currying

Fonksiyonu adım adım argüman alacak şekilde dönüştürme:

```javascript
function currying(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried.apply(this, args.concat(nextArgs));
  };
}

const topla = (a, b, c) => a + b + c;
const curriedTopla = currying(topla);
curriedTopla(1)(2)(3);      // 6
curriedTopla(1, 2)(3);      // 6
curriedTopla(1)(2, 3);      // 6
```

Pratik örnek:

```javascript
const multiply = (a) => (b) => a * b;
const double = multiply(2);
double(5);  // 10
```

---

## JavaScript'in Geleceği ve Özet

JavaScript sürekli evrimleşiyor. ECMAScript yıllık güncellemelerle yeni özellikler ekleniyor: pattern matching, decorator'lar, `using` (resource yönetimi) gibi teklifler üzerinde çalışılıyor.

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Closure**: Fonksiyonun dış scope değişkenlerini hatırlaması; private değişken pattern
- **Hoisting**: `var` (undefined), `let`/`const` (TDZ), `function` (tam), `class` (TDZ)
- **Temporal Dead Zone**: `let`/`const` tanımlanana kadar erişilemez
- **Event Loop**: Microtask (Promise) macrotask'tan (setTimeout) önce
- **WeakMap**, **WeakSet**: Zayıf referanslı koleksiyonlar
- **Symbol**: Benzersiz identifier; well-known symbol'lar (iterator, toPrimitive)
- **Iterator** ve **Generator** (`function*`, `yield`)
- **Proxy** ve **Reflect** ile meta-programlama
- **Map** ve **Set** gelişmiş koleksiyonlar
- **structuredClone** ile deep copy
- **Debounce** ve **Throttle** performans optimizasyonu
- **Currying** ile fonksiyon dönüştürme

---

**Tebrikler!** JavaScript ders serisinin bu aşamasını tamamladınız. Artık modern JavaScript'in temel ve ileri konularına hakimsiniz. Pratik yapmaya devam edin ve TypeScript, framework'ler ve tooling ile yolculuğunuza devam edin.
