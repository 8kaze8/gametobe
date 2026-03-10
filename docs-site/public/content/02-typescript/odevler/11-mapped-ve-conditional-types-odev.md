# Ders 11 - Mapped ve Conditional Types Ödevleri

Bu ödev seti mapped type, conditional type, infer, template literal types ve özel utility tipleri üzerinedir.

---

## Egzersiz 1: Mapped Type Temel
**Zorluk:** 🟢 Kolay

`Kullanici` = `{ id: number; isim: string; email: string }`.  
`TumStringYap<T>` mapped type: T'nin tüm property'lerini `string` yap. `TumStringYap<Kullanici>` → `{ id: string; isim: string; email: string }`.

**Beklenen:** `keyof T` ve `in` kullanarak döngüsel tip dönüşümü.

---

## Egzersiz 2: Readonly Mapped Type
**Zorluk:** 🟢 Kolay

`ReadonlyAl<T>` mapped type: T'nin tüm property'lerini `readonly` yap. Hazır `Readonly<T>` ile karşılaştırın; kendi versiyonunuzu yazın.

---

## Egzersiz 3: Conditional Type Temel
**Zorluk:** 🟡 Orta

`DiziMi<T> = T extends any[] ? true : false` (veya `"evet" | "hayir"` döndürün).  
`DiziMi<string[]>` → true, `DiziMi<number>` → false.

**Beklenen:** Üçlü operatör benzeri mantık; tiplerde dallanma.

---

## Egzersiz 4: infer Kullanımı
**Zorluk:** 🔴 Zor

`PromiseIcindeki<T>`: T bir `Promise<X>` ise X'i çıkarsın, değilse T kalsın.  
`PromiseIcindeki<Promise<number>>` → `number`.  
`infer U` ile `Promise<infer U>` kullanın.

💡 **İpucu:** `T extends Promise<infer U> ? U : T`

---

## Egzersiz 5: Function Return Type Çıkarma
**Zorluk:** 🔴 Zor

`FonksiyonDonusTipi<T>`: T bir `(...args: any) => infer R` ise R'yi dönsün. `ReturnType` ile benzer; kendi implementasyonunuzu yazın.

**Beklenen:** `FonksiyonDonusTipi<(a: number) => string>` → `string`

---

## Egzersiz 6: Template Literal Types (Mapped ile)
**Zorluk:** 🔴 Zor

`OnEk<On extends string, T>`: T'nin tüm key'lerini `On` ile prefix'leyen mapped type.  
Örn. `OnEk<"get", { isim: string; yas: number }>` → `{ "getisim": string; "getyas": number }`.

💡 **İpucu:** Template literal type: `` `${On}${K}` ``.

---

## Egzersiz 7: Kendi Pick ve Omit'inizi Yazın
**Zorluk:** 🟡 Orta

`BenimPick<T, K extends keyof T> = { [P in K]: T[P] }`  
`BenimOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>`

Bu tipleri test edin. Mevcut `Pick` ve `Omit` ile davranışı karşılaştırın.

---

## Egzersiz 8: Deep Readonly (Basit)
**Zorluk:** 🔴 Zor

`DerinReadonly<T>`: T'nin tüm property'lerini, nested objeler dahil readonly yap. Basit versiyonda sadece bir seviye derinlik yeterli; recursive tip ile tüm seviyeleri kapsayabilirsiniz.

**Beklenen:** `DerinReadonly<{ a: { b: number } }>` → `{ readonly a: { readonly b: number } }`

---

## Bonus: Promise Flatten
**Zorluk:** 🔴 Zor

`PromiseDuzlestir<T>`: T `Promise<Promise<X>>` ise `Promise<X>`, T `Promise<X>` ise `Promise<X>`, değilse `T`. Recursive conditional type ile `Promise<Promise<...>>` zincirini tek seviyeye indirin.

---
