# Ders 3 - Tip Tanımlamaları Ödevleri

Bu ödev seti type alias, union, intersection, type assertion ve gelişmiş tip özellikleri üzerinedir.

---

## Egzersiz 1: Type Alias (Tip Takma Adı)
**Zorluk:** 🟢 Kolay

`Kullanici` tipini tanımlayın: `{ id: number; isim: string; email: string }`. Bu tipi kullanan bir `kullanici` değişkeni oluşturup özelliklere erişin.

**Beklenen:** Type alias sayesinde tekrarlayan nesne tipleri yerine okunabilir kod.

---

## Egzersiz 2: Union Types
**Zorluk:** 🟢 Kolay

`Sonuc` tipini `"basarili" | "hata" | "beklemede"` olarak tanımlayın. `sonucDurumu(sonuc: Sonuc): string` fonksiyonu her durum için Türkçe mesaj dönsün.

**Beklenen giriş/çıkış:** `sonucDurumu("basarili")` → "İşlem başarıyla tamamlandı" benzeri mesaj.

---

## Egzersiz 3: Intersection Types
**Zorluk:** 🟡 Orta

`AdSoyad` tipi: `{ ad: string; soyad: string }`  
`Yas` tipi: `{ yas: number }`  

`Personel` tipini bu ikisinin intersection'ı olarak tanımlayın. Bir personel nesnesi oluşturup tüm alanlara erişin.

**Beklenen:** `Personel` hem ad/soyad hem yas içermeli.

---

## Egzersiz 4: Type Assertion
**Zorluk:** 🟡 Orta

`document.getElementById("kutu")` çağrısı `HTMLElement | null` döner. Tip assertion kullanarak (`as HTMLInputElement`) bir `HTMLInputElement` elde ettiğinizi varsayın. `.value` özelliğine erişmeyi deneyin.

⚠️ Gerçek DOM'da `#kutu` id'li bir input olmalı; sadece tip bilgisini doğru vermek için assertion kullanın.

**Beklenen:** TypeScript `HTMLInputElement` varsayarak `.value` erişimine izin vermeli.

---

## Egzersiz 5: as const
**Zorluk:** 🟡 Orta

```typescript
const renkler = ["kirmizi", "yesil", "mavi"];
```

Bunu `as const` ile tanımlayın. `renkler` tipinin `readonly ["kirmizi", "yesil", "mavi"]` olduğunu doğrulayın. `renkler.push("sari")` çağrısının hata verdiğini kontrol edin.

**Beklenen:** `as const` ile literal tuple tipi; dizi değiştirilemez.

---

## Egzersiz 6: keyof Kullanımı
**Zorluk:** 🟡 Orta

`Kullanici` tipi: `{ id: number; isim: string; email: string }`.  
`keyof Kullanici` tipini kullanan bir fonksiyon yazın: `getProperty<T>(obj: T, key: keyof T)` — verilen objenin verilen anahtarının değerini dönsün.

**Beklenen giriş/çıkış:** `getProperty({ id: 1, isim: "Ali" }, "isim")` → "Ali"

---

## Egzersiz 7: Template Literal Types
**Zorluk:** 🔴 Zor

`Birim` = `"px" | "em" | "rem"`  
`CssDeger` tipini template literal ile tanımlayın: `\`${number}${Birim}\`` (örn. "16px", "2em").

`cssDegerKabulEden(deger: CssDeger)` fonksiyonu yazın. `"16px"` kabul etmeli, `"16"` veya `"16abc"` etmemeli.

💡 **İpucu:** Template literal type'larda `${number}` sayısal kısmı temsil eder.

---

## Egzersiz 8: Indexed Access Types
**Zorluk:** 🟡 Orta

```typescript
type Kullanici = {
  id: number;
  profil: { yas: number; sehir: string };
};
```

`Kullanici["profil"]` ile `ProfilTipi` alias'ı oluşturun. `ProfilTipi`'nin `{ yas: number; sehir: string }` olduğunu doğrulayın.

**Beklenen:** Indexed access ile nested tip çıkarımı.

---

## Bonus: Recursive Type
**Zorluk:** 🔴 Zor

`Agac` tipini tanımlayın: `{ deger: number; sol?: Agac; sag?: Agac }`. Bu tipi kullanan örnek bir ağaç yapısı oluşturun. Recursive tipin nasıl çalıştığını inceleyin.

---
