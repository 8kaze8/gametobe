# Ders 8 - Class ve OOP Ödevleri

Bu ödev seti class property/constructor tipleri, access modifiers, abstract class, interface implements ve tasarım kalıpları üzerinedir.

---

## Egzersiz 1: Class Property ve Constructor Tipleri
**Zorluk:** 🟢 Kolay

`Urun` sınıfı: `id: number`, `ad: string`, `fiyat: number` property'leri. Constructor'da bu değerleri alıp atayın. `getFiyat(): number` metodu fiyatı dönsün.

**Beklenen:** Tip güvenli sınıf; tüm property'ler açıkça tip almış.

---

## Egzersiz 2: Access Modifiers (public, private, protected)
**Zorluk:** 🟡 Orta

`BankaHesabi` sınıfı: `private bakiye: number`, `public hesapNo: string`. `paraYatir(tutar: number)` ve `bakiyeSorgula(): number` public metodları. `bakiye`'ye sadece sınıf içinden erişilebilmeli.

**Beklenen:** Dışarıdan `hesap.bakiye` erişimi derleme hatası verir.

---

## Egzersiz 3: Readonly ve Constructor Shorthand
**Zorluk:** 🟢 Kolay

Constructor parametrelerinde `readonly` kullanın: `constructor(public readonly id: number, private _isim: string)`. `id`'nin constructor dışında atanamadığını test edin.

---

## Egzersiz 4: Abstract Class
**Zorluk:** 🔴 Zor

`abstract class Sekil` tanımlayın: `abstract alanHesapla(): number`, `abstract cevreHesapla(): number`. `Dikdortgen` ve `Daire` sınıfları bu abstract class'ı extend etsin ve metotları implement etsin.

💡 **İpucu:** Abstract sınıf doğrudan `new` ile oluşturulamaz; sadece extend eden somut sınıflar instance oluşturabilir.

---

## Egzersiz 5: Interface implements
**Zorluk:** 🟡 Orta

`Yazdirilabilir` interface: `yazdir(): string`.  
`Belge` sınıfı bu interface'i implement etsin. `yazdir` metodu sınıf bilgilerini string olarak dönsün.

**Beklenen:** `Belge` instance'ı `Yazdirilabilir` tipinde kullanılabilmeli.

---

## Egzersiz 6: Generic Class
**Zorluk:** 🟡 Orta

`Koleksiyon<T>` generic sınıfı: `items: T[]`, `ekle(item: T)`, `elemanSayisi(): number`. `Koleksiyon<string>` ve `Koleksiyon<number>` ile test edin.

---

## Egzersiz 7: Repository Pattern
**Zorluk:** 🔴 Zor

`IRepository<T>` interface: `findById(id: number): T | undefined`, `save(item: T): void`, `delete(id: number): boolean`.  
`KullaniciRepository` sınıfı bu interface'i implement etsin; dahili bir `Map` veya dizi ile çalışsın.

💡 **İpucu:** Generic interface sayesinde farklı entity tipleri için aynı repository şeması kullanılabilir.

---

## Egzersiz 8: Logger Pattern
**Zorluk:** 🔴 Zor

`Logger` abstract sınıfı: `abstract log(mesaj: string, seviye: "info" | "hata" | "uyari"): void`.  
`KonsolLogger` ve `DosyaLogger` (mock — sadece `console.log` benzeri) sınıfları extend etsin. Factory fonksiyonu `loggerOlustur(tip: "konsol" | "dosya"): Logger` yazın.

---

## Bonus: Getter ve Setter
**Zorluk:** 🟡 Orta

`private _yasi: number` olan bir sınıfta `get yas(): number` ve `set yas(deger: number)` tanımlayın. Setter'da değer 0–150 arasında olmalı; değilse hata fırlatsın veya sınırlara çeksin.

---
