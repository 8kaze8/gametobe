# Ders 4 - Interface ve Type Farkları Ödevleri

Bu ödev seti interface tanımlama, extends, implements, declaration merging ve pratik kullanım üzerinedir.

---

## Egzersiz 1: Interface Tanımlama
**Zorluk:** 🟢 Kolay

`Urun` interface'i tanımlayın: `id: number`, `ad: string`, `fiyat: number`, `stok: number`. Bu interface ile 2 ürün nesnesi oluşturun.

**Beklenen:** Tüm alanlar zorunlu; eksik alan durumunda derleme hatası.

---

## Egzersiz 2: Optional ve Readonly
**Zorluk:** 🟢 Kolay

`Adres` interface'i: `sokak: string`, `sehir: string`, `postaKodu?: string` (opsiyonel), `ulke: readonly string` (değiştirilemez).

Bir adres oluşturup `postaKodu` vermeden ve `ulke`'yi sonradan değiştirmeye çalışarak davranışı test edin.

**Beklenen:** Opsiyonel alan atlanabilir; readonly alan yeniden atanamaz.

---

## Egzersiz 3: Interface Extends
**Zorluk:** 🟡 Orta

`TemelEntity` interface: `id: number`, `olusturulmaTarihi: Date`.  
`Kullanici` interface: `TemelEntity`'den extend edilsin, ek olarak `isim: string`, `email: string` içersin.

Bir `Kullanici` nesnesi oluşturun; hem `id`, `olusturulmaTarihi` hem `isim`, `email` alanları olmalı.

**Beklenen:** Miras alınan interface'in alanları da zorunlu.

---

## Egzersiz 4: Class implements Interface
**Zorluk:** 🟡 Orta

`Konusabilen` interface: `konus(mesaj: string): void` metodu.  
`Robot` sınıfı bu interface'i implement etsin. `konus` metodunda verilen mesajı `console.log` ile yazdırsın.

**Beklenen:** Robot instance'ı `Konusabilen` tipinde kullanılabilmeli.

---

## Egzersiz 5: Declaration Merging
**Zorluk:** 🟡 Orta

Aynı isimde `Ayarlar` interface'ini iki kez tanımlayın:
- İlkinde: `tema: string`
- İkincisinde: `dil: string`

Bir değişkene `Ayarlar` tipi verin ve hem `tema` hem `dil` özelliklerine erişin.

**Beklenen:** TypeScript iki tanımı birleştirir; tek interface gibi kullanılır.

---

## Egzersiz 6: Interface vs Type — Extends
**Zorluk:** 🟡 Orta

`type A = { x: number }` ve `interface B extends A { y: string }` kullanın.  
Sonra `type C = A & { z: boolean }` yazın. İkisinin farkını açıklayın (yorum satırı olarak).

**Beklenen:** Interface `extends` ile, type `&` (intersection) ile genişletilir.

---

## Egzersiz 7: API Response Modelleme
**Zorluk:** 🔴 Zor

Bir REST API yanıtı için interface'ler tanımlayın:
- `ApiYanit<T>`: `{ veri: T; durum: number; mesaj: string }`
- `Kullanici`: id, isim, email
- `KullaniciListesiYaniti`: `ApiYanit<Kullanici[]>` tipinde

Örnek bir yanıt nesnesi oluşturun.

💡 **İpucu:** Generic interface ile farklı veri tiplerini tek bir yanıt şemasında modelleyebilirsiniz.

---

## Egzersiz 8: Index Signature
**Zorluk:** 🔴 Zor

`Sozluk` interface'i: `[key: string]: number` index signature. Anahtarlar string, değerler number. Bu tipi kullanarak örnek bir sözlük oluşturun (örn. `{ "elma": 5, "armut": 3 }`).

`string` index signature'ın tüm property'lerin `number` dönmesini zorunlu kıldığını gözlemleyin.

**Beklenen:** Dinamik anahtarlı nesneler için tip güvenliği.

---

## Bonus: Interface'te Fonksiyon Tipleri
**Zorluk:** 🟡 Orta

`Callable` interface: hem `(): void` call signature hem `isim: string` property. Bu interface'i implement eden bir nesne oluşturun (object literal + fonksiyon). TypeScript'te nesnelerin callable olması için farklı yöntemler araştırın.

---
