# Ders 1 - TypeScript Giriş ve Kurulum Ödevleri

Bu ödev seti TypeScript kurulumu, derleme ve temel kullanımı üzerinedir.

---

## Egzersiz 1: tsconfig.json Oluşturma
**Zorluk:** 🟢 Kolay

Proje kökünde `tsconfig.json` dosyası oluşturun. Aşağıdaki ayarları içermelidir:
- `target`: ES2020
- `module`: commonjs
- `strict`: true
- `outDir`: dist

`npx tsc --init` ile oluşturup gerekli değişiklikleri yapın.

**Beklenen:** `tsc` çalıştırıldığında projenin derlenmesi ve `dist` klasörüne JS çıktısı üretilmesi.

---

## Egzersiz 2: .ts Dosyası Derleme
**Zorluk:** 🟢 Kolay

`src/merhaba.ts` dosyası oluşturun. İçinde basit bir `console.log("Merhaba TypeScript!")` olsun.

- `tsconfig.json` ile `rootDir: "src"` ayarlayın
- `npx tsc` ile derleyin
- `node dist/merhaba.js` ile çalıştırın

**Beklenen giriş/çıkış:** Konsolda `Merhaba TypeScript!` görüntülenmeli.

---

## Egzersiz 3: Strict Mode Etkisi
**Zorluk:** 🟡 Orta

`strict: false` ile bir `tsconfig.json` oluşturun. Aşağıdaki kodu derleyin:
```typescript
function toplam(a, b) {
  return a + b;
}
console.log(toplam(1, "2"));
```

Sonra `strict: true` yapın ve aynı kodu tekrar derlemeyi deneyin. Hangi derleme hataları oluşuyor?

**Beklenen:** strict mode açıkken tip hatalarının tespit edildiğini ve derlemenin başarısız olduğunu gözlemleyin.

---

## Egzersiz 4: ts-node Kullanımı
**Zorluk:** 🟢 Kolay

`ts-node` paketini kurun ve aşağıdaki kodu doğrudan çalıştırın (derleme adımı olmadan):

```typescript
const sayi: number = 42;
console.log("Sayı:", sayi);
```

**Beklenen:** `npx ts-node dosya.ts` ile kodun doğrudan çalışması ve çıktının görüntülenmesi.

---

## Egzersiz 5: Basit Tipli Değişken Tanımlama
**Zorluk:** 🟢 Kolay

Bir `.ts` dosyasında aşağıdaki değişkenleri tip annotation ile tanımlayın:
- `isim`: string
- `yas`: number
- `aktif`: boolean
- `skorlar`: number dizisi

Her birini `console.log` ile yazdırın. Tüm tiplerin doğru şekilde kontrol edildiğini doğrulayın.

**Beklenen:** Hiçbir tip hatası olmadan derleme ve çalışma.

---

## Egzersiz 6: Hatalı Atama Denemesi
**Zorluk:** 🟡 Orta

`strict: true` ile bir değişkene yanlış tip atamayı deneyin (örn. `yas: number = "otuz"`). Hata mesajını inceleyin. TypeScript'in bu hatayı nasıl yakaladığını açıklayın (sadece yorum satırı olarak).

💡 **İpucu:** Derleyici hata mesajında `Type 'string' is not assignable to type 'number'` benzeri bir ifade göreceksiniz.

---

## Bonus: Watch Mode
**Zorluk:** 🟡 Orta

`tsc --watch` komutunu kullanarak projenizi izleme modunda derleyin. Bir `.ts` dosyasında değişiklik yaptığınızda otomatik derleme olup olmadığını test edin.

---
