# Ders 7 - Enum ve Tuple Ödevleri

Bu ödev seti numeric/string enum, const enum, tuple ve pratik kullanım üzerinedir.

---

## Egzersiz 1: Numeric Enum
**Zorluk:** 🟢 Kolay

`Gun` enum'u: Pazartesi=1, Salı, Çarşamba, ..., Pazar. Değerler 1'den başlasın. Bir değişken tanımlayıp `Gun.Carsamba` atayın ve değerini yazdırın.

**Beklenen:** `Gun.Carsamba` → 3

---

## Egzersiz 2: String Enum
**Zorluk:** 🟢 Kolay

`Yon` enum'u: Kuzey="K", Guney="G", Dogu="D", Bati="B". String değerler kullanın. `yuru(yon: Yon)` fonksiyonu yazın.

**Beklenen:** Reverse mapping yok; sadece string değerler.

---

## Egzersiz 3: Const Enum
**Zorluk:** 🟡 Orta

`const enum Renk { Kirmizi = 1, Yesil, Mavi }` tanımlayın. `Renk.Yesil` kullanın ve derlenmiş JS çıktısına bakın. Normal enum ile farkı inceleyin.

**Beklenen:** Const enum inline olarak değere dönüşür; runtime'da enum objesi oluşmaz.

---

## Egzersiz 4: Tuple Tanımlama
**Zorluk:** 🟢 Kolay

`Koordinat: [number, number]` — x, y değerleri.  
`Kisi: [string, number, boolean]` — isim, yaş, aktif.

Her biri için örnek oluşturup destructuring kullanın.

**Beklenen:** Sabit uzunluk ve sıralı tipler.

---

## Egzersiz 5: Named Tuple (Labeled Tuple)
**Zorluk:** 🟡 Orta

`[isim: string, yas: number, sehir: string]` named tuple tanımlayın. Bir değişkene atayıp `[0]`, `[1]` veya isimleriyle erişin.

**Beklenen:** Daha okunabilir tuple; IDE'de anlamlı etiketler.

---

## Egzersiz 6: Enum vs Union Type
**Zorluk:** 🟡 Orta

`type Durum = "aktif" | "pasif" | "beklemede"`  
`enum DurumEnum { Aktif = "aktif", Pasif = "pasif", Beklemede = "beklemede" }`

İkisini karşılaştırın: ne zaman enum, ne zaman union kullanırsınız? Bir fonksiyon her ikisini de parametre olarak kabul edecek şekilde overload veya union ile yazın.

---

## Egzersiz 7: HTTP Status Kodları
**Zorluk:** 🔴 Zor

`HttpStatus` enum'u: 200, 201, 400, 401, 404, 500 gibi yaygın HTTP kodları. `mesajAl(kod: HttpStatus): string` fonksiyonu her kod için Türkçe mesaj dönsün.

💡 **İpucu:** Numeric enum kullanırsanız `HttpStatus[200]` ile "OK" benzeri string almak için ayrı bir map gerekebilir; string enum veya const object da alternatiftir.

---

## Egzersiz 8: Tuple ile Fonksiyon Dönüşü
**Zorluk:** 🟡 Orta

`bolme(bolunen: number, bolen: number): [sonuc: number, kalan: number]` fonksiyonu. Bölüm ve kalanı tuple olarak dönsün.

**Beklenen giriş/çıkış:** `bolme(17, 5)` → [3, 2]

---

## Bonus: Readonly Tuple
**Zorluk:** 🟡 Orta

`readonly [number, string]` tipinde bir tuple oluşturun. `.push()` veya indeks ataması ile değiştirmeyi deneyin; hata aldığınızı doğrulayın. `as const` ile `[1, "a"] as const` kullanımını da test edin.

---
