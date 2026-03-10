# Ders 5 - Fonksiyon Tipleri Ödevleri

Bu ödev seti fonksiyon parametre/dönüş tipleri, overload, callback ve generic fonksiyon girişi üzerinedir.

---

## Egzersiz 1: Parametre ve Dönüş Tipleri
**Zorluk:** 🟢 Kolay

`carp(a: number, b: number): number` fonksiyonu yazın. İki sayıyı çarpsın ve sonucu dönsün. Parametre veya dönüş tipi yanlış olursa hata verdiğini test edin.

**Beklenen giriş/çıkış:** `carp(3, 4)` → 12

---

## Egzersiz 2: Optional Parametre
**Zorluk:** 🟢 Kolay

`selamla(isim: string, unvan?: string): string` fonksiyonu. `unvan` verilirse `"Sayın Dr. Ali"`, verilmezse `"Merhaba Ali"` dönsün.

**Beklenen giriş/çıkış:**
- `selamla("Ali", "Dr.")` → "Sayın Dr. Ali"
- `selamla("Ayşe")` → "Merhaba Ayşe"

---

## Egzersiz 3: Rest Parametre
**Zorluk:** 🟢 Kolay

`toplam(...sayilar: number[]): number` fonksiyonu. Verilen tüm sayıların toplamını dönsün.

**Beklenen giriş/çıkış:** `toplam(1, 2, 3, 4, 5)` → 15

---

## Egzersiz 4: Fonksiyon Tipi (Type Alias)
**Zorluk:** 🟡 Orta

`MatematikIslemi` tipi: `(a: number, b: number) => number`.  
`hesapla(a: number, b: number, islem: MatematikIslemi): number` fonksiyonu yazın. Verilen `islem` callback'ini çağırsın.

**Beklenen giriş/çıkış:** `hesapla(10, 5, (x, y) => x - y)` → 5

---

## Egzersiz 5: Function Overload
**Zorluk:** 🔴 Zor

`birlestir` fonksiyonu için overload tanımlayın:
- `birlestir(a: string, b: string): string` — iki string'i birleştirir
- `birlestir(a: number, b: number): number` — iki sayıyı toplar

Tek bir implementasyon yazın; gelen tiplere göre davranışı ayarlayın.

💡 **İpucu:** Overload imzaları implementasyonun üstünde tanımlanır; implementasyon tüm overload'ları kapsayan genel tipleri kullanır.

---

## Egzersiz 6: void vs undefined Dönüş
**Zorluk:** 🟡 Orta

`void` dönen bir fonksiyon: `logMesaj(mesaj: string): void`  
`undefined` dönen bir fonksiyon: `secimYap(): undefined`

İkisinin farkını test edin. `void` fonksiyonun `return` değeri kullanılamaz; `undefined` dönen fonksiyonun dönüş değeri `undefined` olarak kullanılabilir. Bu davranışı karşılaştırın.

---

## Egzersiz 7: Callback Tipi — Hata Yakalama
**Zorluk:** 🟡 Orta

`IslemCallback` tipi: `(hata: Error | null, sonuc: string) => void`.  
`asyncIslem(callback: IslemCallback)` fonksiyonu yazın; `setTimeout` ile 1 saniye sonra `callback(null, "Tamamlandı")` çağırsın. Hata senaryosunda `callback(new Error("Hata!"), "")` düşünün.

**Beklenen:** Callback'in ilk parametresi hata veya null; ikincisi sonuç.

---

## Egzersiz 8: Generic Fonksiyon (Giriş)
**Zorluk:** 🟡 Orta

`ilkEleman<T>(dizi: T[]): T | undefined` fonksiyonu. Verilen dizinin ilk elemanını dönsün. `number[]`, `string[]` ve `{ id: number }[]` ile test edin.

**Beklenen giriş/çıkış:**
- `ilkEleman([1, 2, 3])` → 1
- `ilkEleman(["a", "b"])` → "a"
- `ilkEleman([])` → undefined

---

## Bonus: Default Generic
**Zorluk:** 🔴 Zor

`Varsayilan<T = number>` generic tipi tanımlayın. Generic verilmezse `number` kabul etsin. `id: Varsayilan` kullanan bir interface yazın; `id` tipinin `number` olduğunu doğrulayın.

---
