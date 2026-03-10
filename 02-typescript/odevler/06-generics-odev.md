# Ders 6 - Generics Ödevleri

Bu ödev seti generic fonksiyon, interface, class, constraints ve pratik kullanım senaryoları üzerinedir.

---

## Egzersiz 1: Generic Fonksiyon
**Zorluk:** 🟢 Kolay

`ciftDizi<T>(item: T): [T, T]` fonksiyonu. Verilen elemanı iki kez içeren tuple dönsün.

**Beklenen giriş/çıkış:** `ciftDizi("test")` → `["test", "test"]`

---

## Egzersiz 2: Generic Interface
**Zorluk:** 🟢 Kolay

`Kutu<T>` interface: `icerik: T`, `ac(): T` metodu (içeriği döner). Bu interface'i implement eden bir sınıf veya nesne oluşturun.

**Beklenen:** Farklı tipler için tekrar kullanılabilir `Kutu` tipi.

---

## Egzersiz 3: Generic Class
**Zorluk:** 🟡 Orta

`Stack<T>` generic sınıfı: `push(item: T)`, `pop(): T | undefined`, `isEmpty(): boolean`. Sayı ve string ile test edin.

**Beklenen giriş/çıkış:** `push(1)`, `push(2)`, `pop()` → 2

---

## Egzersiz 4: Generic Constraints (extends)
**Zorluk:** 🟡 Orta

`uzunlukAl<T extends { length: number }>(item: T): number` fonksiyonu. Sadece `length` özelliği olan tipleri kabul etsin (string, dizi, vb.).

**Beklenen:** `uzunlukAl("merhaba")` → 7; `uzunlukAl(42)` → derleme hatası

---

## Egzersiz 5: keyof Constraint
**Zorluk:** 🔴 Zor

`getProperty<T, K extends keyof T>(obj: T, key: K): T[K]` fonksiyonu. Objeden verilen anahtarın değerini dönsün. Dönüş tipi `T[K]` olmalı.

**Beklenen giriş/çıkış:** `getProperty({ a: 1, b: "x" }, "b")` → "x" (tip: string)

---

## Egzersiz 6: API Wrapper
**Zorluk:** 🔴 Zor

`ApiCagir<T>(url: string): Promise<T>` tipinde bir fonksiyon imzası yazın. Gerçek fetch yapmadan, `Promise.resolve({ id: 1, isim: "Test" } as T)` ile mock dönüş yapan bir implementasyon yazın.

`Kullanici` tipi ile `ApiCagir<Kullanici>("...")` çağrısının doğru tip döndüğünü doğrulayın.

---

## Egzersiz 7: Storage Helper
**Zorluk:** 🟡 Orta

`LocalStorageHelper` class'ı:
- `kaydet<T>(anahtar: string, deger: T): void` — `JSON.stringify` ile kaydeder
- `yukle<T>(anahtar: string): T | null` — `JSON.parse` ile yükler, tip güvenliği için generic kullanır

**Beklenen:** `yukle<Kullanici>("user")` çağrısı `Kullanici | null` döner.

---

## Egzersiz 8: Birden Fazla Generic Parametre
**Zorluk:** 🟡 Orta

`esle<K, V>(anahtarlar: K[], degerler: V[]): Map<K, V>` fonksiyonu. İki diziyi eşleştirip `Map` oluştursun. Uzunluklar farklıysa kısa olan kadar eşleştirsin.

**Beklenen giriş/çıkış:** `esle(["a", "b"], [1, 2])` → `Map { "a" => 1, "b" => 2 }`

---

## Bonus: Conditional Generic Default
**Zorluk:** 🔴 Zor

`Cikti<T>` tipi: `T` bir dizi ise `T[number][]` (düzleştirilmiş), değilse `T`. Basit bir örnek ile test edin. (Not: Gerçek conditional type implementasyonu biraz karmaşık olabilir; en azından `T extends any[]` kontrolünü deneyin.)

---
