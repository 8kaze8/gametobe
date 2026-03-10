# Operatörler

Operatörler, değişkenler ve değerler üzerinde işlem yapmamızı sağlar. Bu derste JavaScript'teki tüm operatör türlerini detaylı kod örnekleriyle öğreneceksiniz.

---

## Aritmetik Operatörler

Matematiksel işlemler için kullanılır:

```javascript
let a = 10;
let b = 3;

console.log(a + b);   // 13 - Toplama
console.log(a - b);   // 7  - Çıkarma
console.log(a * b);   // 30 - Çarpma
console.log(a / b);   // 3.333... - Bölme
console.log(a % b);   // 1  - Modulo (kalan)
console.log(a ** b);  // 1000 - Üs alma (10^3)
```

### Özel Durumlar

```javascript
console.log("5" + 3);   // "53" - String birleştirme
console.log("5" - 3);   // 2 - Çıkarmada otomatik number'a dönüşüm
console.log(5 / 0);     // Infinity
console.log(-5 / 0);    // -Infinity
console.log(0 / 0);     // NaN
```

### Bir Arttırma / Azaltma (++ ve --)

```javascript
let sayi = 5;

sayi++;   // sayi = sayi + 1 → 6 (postfix)
++sayi;   // sayi = sayi + 1 → 7 (prefix)

// Fark: Döndürülen değerde
let x = 5;
let y = x++;  // y = 5, x = 6 (önce değer döner, sonra arttırılır)
let z = ++x;  // z = 7, x = 7 (önce arttırılır, sonra değer döner)
```

💡 **İpucu:** Karışıklık yaratmamak için genelde `sayi += 1` veya `sayi = sayi + 1` kullanın. Döngü sayaçları için `i++` yaygındır.

---

## Atama Operatörleri

Değişkene değer atamak ve aynı anda işlem yapmak:

```javascript
let x = 10;   // Temel atama

x += 5;   // x = x + 5  → 15
x -= 3;   // x = x - 3  → 12
x *= 2;   // x = x * 2  → 24
x /= 4;   // x = x / 4  → 6
x %= 4;   // x = x % 4  → 2
x **= 2;  // x = x ** 2 → 4
```

### Zincirleme Atama

```javascript
let a = b = c = 10;
console.log(a, b, c);  // 10 10 10
```

⚠️ **Dikkat:** Zincirleme atamada `let` sadece ilk değişkene uygulanır. `let a = b = c = 10` yazarsanız `b` ve `c` global olur (strict modda hata).

---

## Karşılaştırma Operatörleri

İki değeri karşılaştırır, **boolean** (true/false) döner:

```javascript
let a = 5;
let b = 10;

console.log(a == b);   // false - Eşit mi? (tip dönüşümlü)
console.log(a != b);   // true  - Eşit değil mi?
console.log(a === b);  // false - Katı eşit (tip dahil)
console.log(a !== b);  // true  - Katı eşit değil
console.log(a > b);    // false - Büyüktür
console.log(a < b);    // true  - Küçüktür
console.log(a >= b);   // false - Büyük eşit
console.log(a <= b);   // true  - Küçük eşit
```

---

## == vs === Farkı (Type Coercion)

### == (Gevşek Eşitlik) - Tip Dönüşümü Yapar

```javascript
console.log(5 == "5");      // true - string sayıya dönüşür
console.log(0 == false);    // true - false, 0'a dönüşür
console.log("" == false);  // true - ikisi de "falsy"
console.log(null == undefined);  // true - özel kural
console.log([] == "");      // true - dizi stringe dönüşür
```

### === (Katı Eşitlik) - Tip Kontrolü Yapar

```javascript
console.log(5 === "5");     // false - tipler farklı
console.log(0 === false);   // false
console.log(null === undefined);  // false
console.log(NaN === NaN);   // false - NaN kendine eşit değil!
```

💡 **İpucu:** **Her zaman `===` ve `!==` kullanın.** Tip dönüşümü beklenmedik bug'lara yol açar. `==` kullanmak JavaScript'te kötü bir pratiktir.

---

## Mantıksal Operatörler

### && (VE - AND)

Her iki koşul da true ise true döner:

```javascript
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false
console.log(false && false); // false

// Gerçek örnek
let yas = 25;
let ehliyetVar = true;
console.log(yas >= 18 && ehliyetVar);  // true
```

### || (VEYA - OR)

En az biri true ise true döner:

```javascript
console.log(true || false);  // true
console.log(false || true);  // true
console.log(true || true);   // true
console.log(false || false); // false

// Varsayılan değer atama
let isim = kullaniciAdi || "Misafir";
```

### ! (DEĞİL - NOT)

Değeri tersine çevirir:

```javascript
console.log(!true);   // false
console.log(!false);  // true
console.log(!0);      // true
console.log(!" ");    // false

// Çift DEĞİL - Boolean'a çevirir
console.log(!!"merhaba");  // true
console.log(!!0);          // false
```

---

## Short-Circuit Evaluation

`&&` ve `||` operatörleri soldan sağa değerlendirir ve gerektiğinde durur:

### && ile Short-Circuit

```javascript
// İlk false bulunduğunda durur, o değeri döner
console.log(false && console.log("çalışmaz"));  // false (sağ taraf çalışmaz)

// Hepsi true ise son değeri döner
console.log(1 && 2 && 3);  // 3
console.log(1 && 0 && 3);  // 0 (0'da durdu)
```

### || ile Short-Circuit

```javascript
// İlk true bulunduğunda durur, o değeri döner
console.log(true || console.log("çalışmaz"));  // true

// Varsayılan değer pattern'i
function selamla(isim) {
  const ad = isim || "Dünya";
  return `Merhaba ${ad}`;
}
console.log(selamla());      // "Merhaba Dünya"
console.log(selamla("Ali")); // "Merhaba Ali"
```

---

## Nullish Coalescing Operatörü (??)

**ES2020** ile geldi. Sadece `null` veya `undefined` için varsayılan değer kullanır:

```javascript
// || ile sorun: 0, "", false da varsayılan değere gider
let sayi1 = 0;
console.log(sayi1 || 100);  // 100 - 0 "falsy" kabul edilir

// ?? ile: Sadece null/undefined için
console.log(sayi1 ?? 100);  // 0 - 0 geçerli değer

let deger = null;
console.log(deger ?? "varsayılan");  // "varsayılan"

deger = undefined;
console.log(deger ?? "varsayılan");  // "varsayılan"

deger = "";
console.log(deger ?? "varsayılan");  // "" - boş string geçerli
```

💡 **İpucu:** API'dan gelen değerler `null` veya `undefined` olabilir, `0` veya `""` geçerli değerler olabilir. Bu durumda `??` kullanın.

---

## Optional Chaining (?.)

**ES2020** ile geldi. İç içe nesne erişiminde `null`/`undefined` hatası önler:

```javascript
const kullanici = {
  ad: "Ahmet",
  adres: {
    sehir: "İstanbul",
    postaKodu: "34000"
  }
};

// Klasik yöntem - hata riski
// console.log(kullanici.adres.sokak.no);  // TypeError!

// Optional chaining
console.log(kullanici?.adres?.sokak?.no);  // undefined (hata vermez)

// Dizi erişiminde
const dizi = [{ isim: "Ali" }];
console.log(dizi[0]?.isim);   // "Ali"
console.log(dizi[5]?.isim);   // undefined

// Fonksiyon çağrısında
const obj = { metot: () => "merhaba" };
console.log(obj.metot?.());   // "merhaba"

const obj2 = {};
console.log(obj2.metot?.());  // undefined (hata vermez)
```

---

## Ternary Operatör (Koşullu Operatör)

`koşul ? değer1 : değer2` - Kısa if-else:

```javascript
let yas = 20;
let durum = yas >= 18 ? "Reşit" : "Reşit değil";
console.log(durum);  // "Reşit"

// İç içe (dikkatli kullanın - okunabilirliği azaltır)
let not = 75;
let harf = not >= 90 ? "A" : not >= 80 ? "B" : not >= 70 ? "C" : "F";
console.log(harf);  // "C"

// Atama yerine kullanım
const sayi = 5;
console.log(sayi % 2 === 0 ? "Çift" : "Tek");  // "Tek"
```

⚠️ **Dikkat:** İç içe ternary karmaşıklaşabilir. 2'den fazla koşulda `if-else` veya `switch` tercih edin.

---

## Bitwise Operatörler (Kısa Tanıtım)

Bit seviyesinde işlem yapar. Performans kritik durumlarda veya özel algoritmalarda kullanılır:

```javascript
// AND (&) - Her iki bit 1 ise 1
console.log(5 & 1);   // 1  (0101 & 0001 = 0001)

// OR (|) - En az biri 1 ise 1
console.log(5 | 1);   // 5  (0101 | 0001 = 0101)

// XOR (^) - Farklı ise 1
console.log(5 ^ 1);   // 4

// NOT (~) - Bitleri tersine çevirir
console.log(~5);      // -6

// Left shift (<<) - Sola kaydırma (2 ile çarpma)
console.log(5 << 1);  // 10  (5 * 2)

// Right shift (>>) - Sağa kaydırma (2'ye bölme)
console.log(10 >> 1); // 5   (10 / 2)
```

💡 **İpucu:** Günlük JavaScript kodunda nadiren kullanılır. Matematiksel tricks için (örn: `x << 1` = `x * 2`) bilmek yararlıdır.

---

## Operatör Önceliği

JavaScript'te işlemler belirli sırayla yapılır. Parantez her zaman en yüksek önceliğe sahiptir:

```javascript
console.log(2 + 3 * 4);      // 14 (önce 3*4)
console.log((2 + 3) * 4);    // 20 (önce parantez)

// Karışık örnek
let sonuc = 10 + 5 * 2 - 8 / 4;
// Sıra: 5*2=10, 8/4=2 → 10+10-2 = 18
console.log(sonuc);  // 18
```

### Öncelik Sırası (Yüksekten düşüğe)

1. `()` (parantez)
2. `!`, `++`, `--` (tekli)
3. `**` (üs)
4. `*`, `/`, `%`
5. `+`, `-`
6. `>`, `<`, `>=`, `<=`
7. `==`, `!=`, `===`, `!==`
8. `&&`
9. `||`
10. `??`
11. `?:` (ternary)
12. `=`, `+=`, `-=` vb.

💡 **İpucu:** Belirsizlik olduğunda parantez kullanın. `(a && b) || c` okunaklılığı artırır.

---

## 📝 Özet

- **Aritmetik**: `+`, `-`, `*`, `/`, `%`, `**`
- **Atama**: `=`, `+=`, `-=`, `*=`, `/=`, `%=`
- **Karşılaştırma**: `===` ve `!==` kullanın (tip güvenliği)
- **Mantıksal**: `&&`, `||`, `!` - short-circuit davranışı önemli
- **??** Sadece null/undefined için varsayılan değer
- **?.** Güvenli iç içe erişim
- **Ternary**: Kısa koşullar için `a ? b : c`
- **Öncelik**: Belirsizlikte parantez kullanın
