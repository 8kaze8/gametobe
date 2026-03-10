# Ders 2 - Temel Tipler Ödevleri

Bu ödevler, TypeScript temel tip sistemini pratikte kullanmanızı sağlayacaktır.

---

## Alıştırma 1: Tip Annotation Egzersizleri 🟢 Kolay

Aşağıdaki değişkenleri **tip annotation** ile tanımlayın:

1. Bir `isim` değişkeni (string)
2. Bir `yas` değişkeni (number)
3. Bir `aktif` değişkeni (boolean)
4. Bir `notlar` değişkeni (number dizisi)
5. Bir `adresler` değişkeni (string dizisi)

Her birine uygun bir değer atayıp `console.log` ile yazdırın.

```
Beklenen Çıktı:
isim: Ahmet (string)
yas: 25 (number)
aktif: true (boolean)
notlar: [85, 90, 78] (number[])
adresler: ["İstanbul", "Ankara"] (string[])
```

---

## Alıştırma 2: any vs unknown Karşılaştırması 🟡 Orta

Aşağıdaki senaryoları hem `any` hem `unknown` tipiyle deneyin ve farkları gözlemleyin:

```typescript
// Senaryo 1: any tipli değişkene method çağırma
let anyDeger: any = "merhaba";
console.log(anyDeger.toUpperCase()); // Çalışır mı?
anyDeger = 42;
console.log(anyDeger.toUpperCase()); // Çalışır mı?

// Senaryo 2: unknown tipli değişkene method çağırma
let unknownDeger: unknown = "merhaba";
// console.log(unknownDeger.toUpperCase()); // Çalışır mı?
```

`unknown` tip ile güvenli bir şekilde string metodu çağırmak için `typeof` kontrolü yazın.

💡 İpucu: `unknown` tip ile işlem yapmak için önce tip kontrolü (type guard) yapmanız gerekir.

---

## Alıştırma 3: Array ve Tuple Tanımlama 🟡 Orta

Aşağıdaki veri yapılarını TypeScript'te tanımlayın:

1. Sadece string'lerden oluşan bir dizi
2. Sadece number'lardan oluşan bir dizi
3. `[string, number]` tuple (isim ve yaş)
4. `[number, number, number]` tuple (RGB renk)
5. `[string, number, boolean]` tuple (ürün adı, fiyat, stok durumu)

Her birine örnek değer atayın.

```typescript
// Beklenen:
const kullanici: [string, number] = ["Ali", 30];
const renk: [number, number, number] = [255, 128, 0];
```

---

## Alıştırma 4: Type Inference Testi 🟢 Kolay

Aşağıdaki değişkenleri **tip belirtmeden** tanımlayın ve TypeScript'in hangi tipi çıkardığını kontrol edin (VS Code'da fare ile üzerine gelin):

```typescript
let a = 42;              // TypeScript ne tip çıkarır?
let b = "merhaba";       // ?
let c = true;            // ?
let d = [1, 2, 3];       // ?
let e = { x: 1, y: 2 }; // ?
const f = "sabit";       // ? (const ile farkı ne?)
const g = 100;           // ? (const ile farkı ne?)
```

`let` ve `const` ile tanımlama arasındaki tip çıkarım farkını açıklayın.

---

## Alıştırma 5: null ve undefined Kontrolü 🟡 Orta

`strictNullChecks: true` ortamında aşağıdaki fonksiyonu yazın:

```typescript
function kullaniciBul(id: number): { ad: string; yas: number } | null {
  const kullanicilar = [
    { id: 1, ad: "Ali", yas: 25 },
    { id: 2, ad: "Veli", yas: 30 },
  ];
  return kullanicilar.find(k => k.id === id) ?? null;
}
```

Bu fonksiyonun dönüş değerini güvenli bir şekilde kullanın:
1. `if` kontrolü ile
2. Optional chaining (`?.`) ile
3. Non-null assertion (`!`) ile (ve neden tehlikeli olduğunu açıklayın)

---

## Alıştırma 6: Literal Types 🟡 Orta

Aşağıdaki senaryoları literal types kullanarak tanımlayın:

1. `Yon` tipi: sadece `"kuzey"`, `"guney"`, `"dogu"`, `"bati"` değerlerini alabilir
2. `HttpStatus` tipi: sadece `200`, `201`, `400`, `404`, `500` değerlerini alabilir
3. `Tema` tipi: sadece `"acik"` veya `"koyu"` olabilir

Her tip için bir fonksiyon yazın:
- `pilaviPisir(yon: Yon)` - yönü yazdırır
- `durumMesaji(kod: HttpStatus)` - status code'a göre mesaj döner
- `temaUygula(tema: Tema)` - temaya göre renk döner

```typescript
durumMesaji(200); // "Başarılı"
durumMesaji(404); // "Bulunamadı"
durumMesaji(301); // HATA! 301, HttpStatus tipinde değil
```

---

## Alıştırma 7: void ve never Tipleri 🟡 Orta

Aşağıdaki fonksiyonları yazın ve dönüş tiplerini belirleyin:

1. `selamVer(ad: string): void` - console.log ile selamlama yapar (return yok)
2. `hataFirlat(mesaj: string): never` - her zaman hata fırlatır
3. `sonsuzDongu(): never` - sonsuz döngüye girer

Her fonksiyon için `void` mu yoksa `never` mı kullanılacağını açıklayın.

💡 İpucu: `void` fonksiyon bir değer döndürmez. `never` fonksiyon asla normal şekilde tamamlanmaz.

---

## Alıştırma 8: Karmaşık Tip Egzersizi 🔴 Zor

Bir alışveriş sepeti sistemi için aşağıdaki tipleri tanımlayın:

```typescript
// 1. Ürün tipi tanımlayın (id, ad, fiyat, kategori)
// 2. Sepet öğesi tipi tanımlayın (urun, adet)
// 3. Sepet tipi tanımlayın (ogeler dizisi, toplamFiyat)
```

Ardından şu fonksiyonları yazın:
- `urunEkle(sepet, urun, adet)` - sepete ürün ekler
- `toplamHesapla(sepet)` - toplam fiyatı hesaplar
- `sepetOzeti(sepet)` - sepetin özetini string olarak döner

Tüm parametreler ve dönüş değerleri tipli olmalıdır.

---

## Bonus: Generic İlk Adım 🔴 Zor

Henüz generic dersi görmemiş olsanız da aşağıdaki fonksiyonu yazmayı deneyin:

```typescript
function ilkEleman<T>(dizi: T[]): T | undefined {
  return dizi[0];
}
```

Bu fonksiyonu farklı tiplerle çağırın:
```typescript
ilkEleman([1, 2, 3]);        // number | undefined
ilkEleman(["a", "b", "c"]); // string | undefined
ilkEleman([true, false]);    // boolean | undefined
```

`<T>` ifadesinin ne anlama geldiğini kendi cümlelerinizle açıklamaya çalışın.

---

## Teslim Kontrol Listesi

- [ ] Alıştırma 1: Tip annotation ile değişkenler tanımlandı
- [ ] Alıştırma 2: any vs unknown farkı anlaşıldı
- [ ] Alıştırma 3: Array ve Tuple tanımlamaları yapıldı
- [ ] Alıştırma 4: Type inference testleri yapıldı
- [ ] Alıştırma 5: null/undefined güvenli kullanım uygulandı
- [ ] Alıştırma 6: Literal types ile tipler tanımlandı
- [ ] Alıştırma 7: void ve never farkı kavrandı
- [ ] Alıştırma 8: Karmaşık tip sistemi oluşturuldu
- [ ] Bonus: Generic ilk adım denendi
