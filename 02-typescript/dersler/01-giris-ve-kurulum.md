# TypeScript'e Giriş ve Kurulum

Bu ders, TypeScript öğrenme yolculuğunuzun ilk adımıdır. JavaScript bilginizi temel alarak tip güvenliği ve modern geliştirme araçlarıyla tanışacaksınız.

---

## TypeScript Nedir?

**TypeScript**, Microsoft tarafından geliştirilen, JavaScript'in üzerine **statik tip kontrolü** ekleyen bir programlama dilidir. TypeScript aslında bir "üst küme" (superset) olduğu için, geçerli tüm JavaScript kodu aynı zamanda geçerli TypeScript kodudur.

```typescript
// Bu JavaScript kodu aynı zamanda TypeScript'tir!
const mesaj = "Merhaba";
console.log(mesaj);
```

TypeScript kodu **derlenir** (compile) ve sonunda **standart JavaScript** (.js) dosyalarına dönüşür. Bu sayede herhangi bir tarayıcıda veya Node.js ortamında çalışır.

---

## TypeScript vs JavaScript Farkları

| Özellik | JavaScript | TypeScript |
|---------|------------|------------|
| **Tip sistemi** | Dinamik (runtime'da belli olur) | Statik (derleme sırasında kontrol) |
| **Tip açıklamaları** | Yok | Var (opsiyonel) |
| **Derleme** | Gerekmez | `.ts` → `.js` dönüşümü gerekir |
| **Hata tespiti** | Çoğunlukla runtime'da | Derleme sırasında |
| **IDE desteği** | Temel | Gelişmiş (otomatik tamamlama, refactoring) |
| **Öğrenme eğrisi** | Daha düşük | Biraz daha yüksek |

💡 **İpucu:** JavaScript bildiğiniz için TypeScript'e geçiş kolay olacaktır. İlk başta tip eklemeden bile `.ts` uzantılı dosya yazıp derleyebilirsiniz.

---

## Neden TypeScript Kullanmalıyız?

1. **Erken hata tespiti**: Hatalar kod çalışmadan önce yakalanır.
2. **Daha iyi IDE desteği**: Otomatik tamamlama, "Go to Definition", refactoring gibi özellikler güçlenir.
3. **Kod dokümantasyonu**: Tipler, kodun ne yaptığını açıklar.
4. **Büyük projelerde ölçeklenebilirlik**: Takım çalışmasında ve refactoring sırasında güven sağlar.
5. **Modern JavaScript**: ES6+ özelliklerini eski tarayıcılara uyumlu hale getirir.

```typescript
// JavaScript'te bu hata runtime'da ortaya çıkardı:
function toplam(a, b) {
  return a + b;
}
toplam("5", 3);  // "53" döner (string birleştirme) - muhtemelen istenmeyen!

// TypeScript'te derleme anında uyarı alırsınız:
function toplamTS(a: number, b: number): number {
  return a + b;
}
toplamTS("5", 3);  // ❌ Derleme hatası: Argument of type 'string' is not assignable to parameter of type 'number'
```

---

## TypeScript Kurulumu

### Global Kurulum

```bash
npm install -g typescript
```

Kurulumu doğrulayın:

```bash
tsc --version
# Örnek çıktı: Version 5.3.3
```

### Proje Bazlı Kurulum (Önerilen)

```bash
cd proje-klasoru
npm init -y
npm install --save-dev typescript
```

Bu yöntem her projede farklı TypeScript versiyonu kullanmanıza olanak tanır.

---

## tsc Komutu ile Derleme

`tsc` (TypeScript Compiler), TypeScript dosyalarınızı JavaScript'e çevirir.

```bash
# Tek dosya derleme
tsc merhaba.ts

# Proje klasöründeki tüm .ts dosyalarını derler (tsconfig.json varsa)
tsc
```

**Örnek akış:**

```typescript
// merhaba.ts
const isim: string = "TypeScript";
console.log(`Merhaba, ${isim}!`);
```

```bash
tsc merhaba.ts
```

Bu komut `merhaba.js` dosyasını oluşturur. Oluşan JavaScript kodu:

```javascript
var isim = "TypeScript";
console.log("Merhaba, " + isim + "!");
```

---

## tsconfig.json Dosyası ve Temel Ayarlar

Proje kökünde `tsconfig.json` oluşturarak derleyiciyi yapılandırırsınız:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### Temel Ayarlar Açıklaması

| Ayar | Açıklama | Örnek Değerler |
|------|----------|----------------|
| **target** | Hedef JavaScript versiyonu | `ES5`, `ES2020`, `ESNext` |
| **module** | Modül sistemi | `commonjs`, `es2015`, `esnext` |
| **strict** | Sıkı tip kontrolü | `true` / `false` |
| **outDir** | Çıktı (JS) klasörü | `./dist`, `./build` |
| **rootDir** | Kaynak (TS) klasörü | `./src` |

💡 **İpucu:** `strict: true` ile başlayın. Başta zor gelse de uzun vadede çok daha güvenli kod yazarsınız.

---

## ts-node ile Doğrudan Çalıştırma

Her seferinde derleyip `node` ile çalıştırmak yerine, **ts-node** ile TypeScript dosyalarını doğrudan çalıştırabilirsiniz:

```bash
npm install --save-dev ts-node
npx ts-node merhaba.ts
```

Bu araç derleme + çalıştırma işlemini tek adımda yapar. Geliştirme ortamında oldukça pratiktir.

---

## İlk TypeScript Programı

`src/merhaba.ts` dosyası oluşturalım:

```typescript
// Tip açıklaması ile
const kullanici: string = "Ahmet";
const yas: number = 25;

function selamla(isim: string): string {
  return `Merhaba, ${isim}!`;
}

console.log(selamla(kullanici));
```

Derleyip çalıştırın:

```bash
tsc
node dist/merhaba.js
```

---

## .ts ve .js Dosyaları Arasındaki İlişki

- **`.ts`** = TypeScript kaynak kodu (tip bilgileriyle)
- **`.js`** = Derlenmiş JavaScript kodu (tarayıcı/Node.js tarafından çalıştırılır)

Derleme sırasında **tüm tip bilgileri silinir**. JavaScript çıktısında `: string`, `: number` gibi ifadeler yer almaz; bunlar sadece geliştirme aşamasında kullanılır.

```typescript
// .ts dosyası
const sayi: number = 42;
```

```javascript
// Derleme sonrası .js dosyası
var sayi = 42;
```

---

## TypeScript Playground Tanıtımı

[TypeScript Playground](https://www.typescriptlang.org/play) adresinde tarayıcıda deneme yapabilirsiniz. Kurulum gerekmez; kodunuzu yazın, sağ tarafta otomatik olarak JavaScript çıktısını ve olası hataları görün.

- Hızlı denemeler için idealdir
- Farklı `tsconfig` ayarlarını test edebilirsiniz
- Kod paylaşımı kolaydır

---

## IDE Desteği ve Otomatik Tamamlama

**Visual Studio Code** TypeScript'i varsayılan olarak destekler. Ek eklenti kurmanız gerekmez.

- **IntelliSense**: Değişken ve fonksiyon önerileri
- **Hata altı çizgisi**: Derleme hatalarını anında gösterir
- **Go to Definition**: Tanıma gitme (F12)
- **Rename Symbol**: Güvenli yeniden adlandırma (F2)

```typescript
const kullanici = {
  isim: "Zeynep",
  yas: 30
};

// kullanici. yazdığınızda IDE otomatik olarak isim ve yas önerir
console.log(kullanici.isim);
```

---

## Strict Mode ve Önemi

`tsconfig.json` içinde `"strict": true` etkinleştirildiğinde şu kontroller açılır:

- **strictNullChecks**: `null` ve `undefined` ile ilgili hataları yakalar
- **strictFunctionTypes**: Fonksiyon parametre tiplerinde sıkı kontrol
- **noImplicitAny**: Açıkça tip vermediğiniz `any` kullanımını engeller
- **strictPropertyInitialization**: Sınıf özelliklerinin atanmasını zorunlu kılar

```typescript
// strict: true iken
function selamla(isim) {  // ❌ Parameter 'isim' implicitly has an 'any' type
  return `Merhaba, ${isim}`;
}

// Doğru kullanım:
function selamla(isim: string) {
  return `Merhaba, ${isim}`;
}
```

⚠️ **Dikkat:** Eski projelere TypeScript eklerken `strict: false` ile başlayıp kademeli olarak `true`'ya geçebilirsiniz. Yeni projelerde doğrudan `strict: true` kullanmanız önerilir.

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **TypeScript**, JavaScript'e statik tip kontrolü ekleyen bir üst kümedir
- **tsc** komutu ile `.ts` dosyaları `.js`'e derlenir
- **tsconfig.json** ile hedef versiyon, modül sistemi, çıktı klasörü ayarlanır
- **ts-node** ile doğrudan TypeScript çalıştırılabilir
- **strict mode** hataları erken yakalamak için önemlidir
- **IDE desteği** (özellikle VS Code) TypeScript ile güçlüdür

### Sonraki Ders: Temel Tipler

Bir sonraki derste `string`, `number`, `boolean`, `any`, `unknown`, `void`, `never`, dizi ve tuple tipleri konularını işleyeceğiz.
