# Ders 14 - OOP (Nesne Yönelimli Programlama) Ödevleri

Bu ödev dosyası, JavaScript'te sınıflar, kalıtım (inheritance) ve tasarım kalıpları konusunu pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. BankaHesabi Sınıfı
**Zorluk:** 🟢 Kolay

`BankaHesabi` sınıfı oluşturun. Özellikler: `hesapNo`, `bakiye`. Metotlar: `paraYatir(tutar)`, `paraCek(tutar)`, `bakiyeSorgula()`. Yetersiz bakiye durumunda para çekme işlemi yapılmasın veya hata fırlatsın.

**Örnek:** `hesap.paraYatir(100)` → bakiye 100, `hesap.paraCek(30)` → bakiye 70
**Beklenen:** Bakiye takibi doğru çalışmalı

---

### 2. Hayvan Sınıf Hiyerarşisi
**Zorluk:** 🟡 Orta

`Hayvan` temel sınıfı (özellik: `isim`, metot: `sesCikar()`). `Kedi` ve `Kopek` sınıfları `Hayvan`'dan extend etsin. Her alt sınıfın kendi `sesCikar()` implementasyonu olsun (override). `super` kullanımına dikkat edin.

**Örnek:** `new Kedi("Pamuk").sesCikar()` → "Miyav"
**Beklenen:** Polymorphism ile doğru ses çıktıları

---

### 3. Şekil Sınıfları
**Zorluk:** 🟡 Orta

Soyut (abstract) `Shape` sınıfı: `alan()` ve `cevre()` metotları tanımlı ama implementasyon yok (veya hata fırlatsın). `Dikdortgen`, `Daire`, `Ucgen` sınıfları `Shape`'den extend etsin. Her birinde `alan` ve `cevre` hesaplansın.

**Örnek:** `new Dikdortgen(4, 5).alan()` → `20`, `new Daire(3).alan()` → `π*9`
**Beklenen:** Her şekil kendi formülüne göre hesaplama yapmalı

**💡 İpucu:** JavaScript'te abstract metot yoktur; boş metod veya "Override edilmedi" hatası fırlatabilirsiniz.

---

### 4. Öğrenci Yönetim Sistemi
**Zorluk:** 🟡 Orta

`Person` temel sınıfı: `ad`, `soyad`, `yas`. `Student` ve `Teacher` sınıfları `Person`'dan extend etsin. `Student`: `ogrenciNo`, `notlar` dizisi, `ortalamaHesapla()`. `Teacher`: `brans`, `maas`.

**Örnek:** `new Student("Ali", "Yılmaz", 20, "123").ortalamaHesapla()`
**Beklenen:** İki alt sınıf da Person özelliklerini taşımalı

---

### 5. Stack Veri Yapısı
**Zorluk:** 🟢 Kolay

`Stack` sınıfı: `push(eleman)`, `pop()`, `peek()` (üstteki elemanı göster, çıkarmadan), `isEmpty()`. Dahili olarak dizi kullanın.

**Örnek:** `stack.push(1); stack.push(2); stack.pop()` → `2`
**Beklenen:** LIFO (Last In First Out) davranışı

---

### 6. Queue Veri Yapısı
**Zorluk:** 🟢 Kolay

`Queue` sınıfı: `enqueue(eleman)`, `dequeue()`, `front()` (öndeki elemanı göster, çıkarmadan), `isEmpty()`. Dahili olarak dizi kullanın.

**Örnek:** `queue.enqueue(1); queue.enqueue(2); queue.dequeue()` → `1`
**Beklenen:** FIFO (First In First Out) davranışı

---

### 7. Singleton Pattern ile Ayar Yöneticisi
**Zorluk:** 🟡 Orta

`Ayarlar` sınıfı oluşturun. Singleton pattern: Sadece tek instance oluşturulabilsin. `getInstance()` static metodu ile instance dönsün. `get(anahtar)`, `set(anahtar, deger)` metotları olsun.

**Örnek:** `Ayarlar.getInstance() === Ayarlar.getInstance()` → `true`
**Beklenen:** Her çağrıda aynı instance

**💡 İpucu:** Static property'de instance saklayın. Yoksa oluşturup döndürün.

---

### BONUS: Observer Pattern (EventEmitter Benzeri)
**Zorluk:** 🔴 Zor

`on(event, callback)`, `off(event, callback)`, `emit(event, ...args)` metotları olan basit bir EventEmitter sınıfı yazın. Bir event'e birden fazla dinleyici eklenebilsin. `emit` çağrıldığında tüm dinleyiciler tetiklensin.

**Örnek:** `emitter.on("data", (d) => console.log(d)); emitter.emit("data", 42)` → "42"
**Beklenen:** Pub/sub benzeri çalışma

**💡 İpucu:** `Map` veya nesne ile event → callback dizisi tutun. `emit`'te tüm callback'leri sırayla çağırın.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] class, extends, super kullanılabiliyor mu?
- [ ] Constructor ve metot tanımları doğru mu?
- [ ] Static metotlar anlaşıldı mı?
- [ ] Singleton ve Observer pattern uygulandı mı?
- [ ] Bonus: EventEmitter benzeri yapı oluşturuldu mu?
