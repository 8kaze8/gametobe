# Ders 10 - Type Narrowing ve Guards Ödevleri

Bu ödev seti typeof, instanceof, discriminated unions, custom type guard ve exhaustive check üzerinedir.

---

## Egzersiz 1: typeof Narrowing
**Zorluk:** 🟢 Kolay

`degerYazdir(deger: string | number | boolean)` fonksiyonu. `typeof` ile kontrol edip her tip için uygun mesaj yazdırsın (örn. sayı ise "Sayı: X").

**Beklenen:** Her branch'te `deger` daraltılmış tipte kullanılabilmeli.

---

## Egzersiz 2: instanceof Narrowing
**Zorluk:** 🟢 Kolay

`Hata | string` alan bir fonksiyon yazın. `instanceof Error` ile kontrol edip hata ise `message`, değilse string'i olduğu gibi dönsün.

**Beklenen:** `instanceof` sonrası `Error` tipinde daraltma.

---

## Egzersiz 3: Discriminated Union
**Zorluk:** 🔴 Zor

`BasariliYanit = { durum: "ok"; veri: string }`  
`HataYaniti = { durum: "hata"; mesaj: string }`  
`Sonuc = BasariliYanit | HataYaniti`

`islemYap(sonuc: Sonuc)` fonksiyonu `durum`'a göre switch ile dallansın; her case'te ilgili property'lere güvenle erişilsin.

💡 **İpucu:** Ortak `durum` alanı "discriminator" olarak kullanılır.

---

## Egzersiz 4: Custom Type Guard
**Zorluk:** 🟡 Orta

`isString(deger: unknown): deger is string` type guard fonksiyonu.  
`guvenliUstunuAl(deger: unknown): string` fonksiyonu; `isString` ile kontrol edip string ise `toUpperCase()`, değilse "Geçersiz" dönsün.

**Beklenen:** `deger is string` ile TypeScript daraltmayı anlar.

---

## Egzersiz 5: "in" Operator Narrowing
**Zorluk:** 🟡 Orta

`Kedi = { tip: "kedi"; miyavla(): void }`  
`Kopek = { tip: "kopek"; havla(): void }`  
`Hayvan = Kedi | Kopek`

`sesCikar(hayvan: Hayvan)` fonksiyonu. `"miyavla" in hayvan` veya `hayvan.tip` ile kontrol edip doğru metodu çağırsın.

---

## Egzersiz 6: Truthiness ve Nullish Narrowing
**Zorluk:** 🟢 Kolay

`metinUzunlugu(metin: string | null | undefined): number` fonksiyonu. Falsy kontrolü (`if (!metin)`) ile null/undefined/"" durumunda 0, aksi halde `metin.length` dönsün.

---

## Egzersiz 7: Exhaustive Check
**Zorluk:** 🔴 Zor

`Durum = "a" | "b" | "c"` ve `islem(durum: Durum)` fonksiyonu. Switch'te tüm case'leri ele alın. Sonuna `default` branch'te `const _exhaustive: never = durum` ekleyin. Sonra `Durum`'a "d" ekleyin; `default`'ta `durum` artık "d" olacağı için `never`'e atama hata verecektir.

💡 **İpucu:** Yeni durum eklendiğinde unutulan case'leri derleme hatası ile yakalamak için kullanılır.

---

## Egzersiz 8: API Response Handler
**Zorluk:** 🔴 Zor

`ApiYanit<T> = { basarili: true; veri: T } | { basarili: false; hata: string }`.  
`yanitIsle<T>(yanit: ApiYanit<T>): T` fonksiyonu. `basarili`'a göre ya `veri` dönsün ya da `throw new Error(hata)` yapsın.

**Beklenen:** Discriminated union ile güvenli erişim.

---

## Bonus: Assertion Function
**Zorluk:** 🔴 Zor

`assert(condition: unknown, msg?: string): asserts condition` assertion fonksiyonu. `condition` false ise `throw`, true ise hiçbir şey yapmasın. `asserts condition` sayesinde sonrasında `condition` true olarak daraltılır. `assert(value !== null)` sonrası `value`'nun `null` olmadığını test edin.

---
