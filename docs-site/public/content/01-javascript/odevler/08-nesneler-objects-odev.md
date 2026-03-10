# Ders 8 Ödevleri - Nesneler (Objects)

Bu ödev dosyası, JavaScript nesneleri ve işlemleri konusunu pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Kullanıcı Nesnesi Oluşturma
**Zorluk:** 🟢 Kolay

`ad`, `soyad`, `yas`, `email` özelliklerine sahip bir kullanıcı nesnesi oluşturun. Hem literal hem `new Object()` ile oluşturmayı deneyin. Özelliklere nokta ve köşeli parantez ile erişin.

**Örnek çıktı:** `kullanici.ad` → `"Ahmet"`, `kullanici["yas"]` → `25`

---

### 2. Object.keys ve Object.values
**Zorluk:** 🟢 Kolay

Verilen bir nesnenin tüm anahtarlarını `Object.keys()`, tüm değerlerini `Object.values()` ile alın. Sonuçları yazdırın.

**Örnek giriş:** `{ a: 1, b: 2, c: 3 }`
**Beklenen çıktı:** keys: `["a", "b", "c"]`, values: `[1, 2, 3]`

---

### 3. Nesne Destructuring
**Zorluk:** 🟢 Kolay

Bir nesneden destructuring ile özellik çıkarın:
- `const { ad, yas } = kullanici`
- Farklı isimle atama: `const { ad: isim } = kullanici`
- Varsayılan değer: `const { sehir = "Bilinmiyor" } = kullanici`

**Beklenen:** Çıkarılan değerlerin doğru atandığını doğrulayın.

---

### 4. İç İçe Nesneler
**Zorluk:** 🟡 Orta

`{ kullanici: { ad: "Ali", adres: { sehir: "İstanbul", ilce: "Kadıköy" } } }` yapısında:
- İç içe özelliklere erişin
- Destructuring ile `sehir` ve `ilce` çıkarın
- Optional chaining ile var olmayan `telefon.alanKodu` erişimi yapın

**Beklenen:** Hata almadan `undefined` veya değer dönmeli.

---

### 5. Nesne Dizisinde CRUD İşlemleri
**Zorluk:** 🟡 Orta

Kitap nesnelerinden oluşan dizi: `[{ id: 1, baslik: "Kitap A" }, ...]`
- **Create:** Yeni kitap ekleyin
- **Read:** ID'ye göre kitap bulun
- **Update:** ID'ye göre kitabı güncelleyin
- **Delete:** ID'ye göre kitabı diziden çıkarın

**Örnek:** `find`, `findIndex`, `push`, `splice` kullanabilirsiniz.

---

### 6. JSON'a Dönüştürme ve Geri Alma
**Zorluk:** 🟢 Kolay

Bir nesneyi `JSON.stringify` ile JSON string'e çevirin. Ardından `JSON.parse` ile tekrar nesneye dönüştürün. `JSON.stringify`'a `null, 2` parametreleri vererek güzel formatlı çıktı alın.

**Örnek giriş:** `{ ad: "Test", sayi: 42 }`
**Beklenen:** String ve parse sonrası aynı nesne.

---

### 7. Spread ile Nesne Birleştirme
**Zorluk:** 🟡 Orta

İki nesneyi spread operatörü ile birleştirin. Aynı anahtarlar varsa sonraki nesnenin değeri öncelikli olsun. Sonra `Object.assign` ile aynı işlemi yapın.

**Örnek giriş:** `{ a: 1, b: 2 }` ve `{ b: 3, c: 4 }`
**Beklenen çıktı:** `{ a: 1, b: 3, c: 4 }`

---

### 8. Optional Chaining ile Güvenli Erişim
**Zorluk:** 🟡 Orta

`config?.database?.host` gibi zincirler kullanarak aşağıdaki yapıda güvenli erişim sağlayın:
```javascript
const config = { database: { host: "localhost" } };
// config.database?.credentials?.password → undefined (hata vermeden)
```

Nullish coalescing ile varsayılan değer verin: `config?.port ?? 3000`

---

### 9. Adres Defteri (İsim-Arama)
**Zorluk:** 🟡 Orta

İsim-adres eşlemesi tutan bir nesne veya dizi yapısı oluşturun. Verilen isme göre adresi döndüren fonksiyon yazın. İsim bulunamazsa "Kayıt bulunamadı" dönün.

**Örnek giriş:** `{ "Ali": "İstanbul", "Veli": "Ankara" }`, arama: "Ali"
**Beklenen çıktı:** `"İstanbul"`

---

### 10. Derin Birleştirme (Deep Merge)
**Zorluk:** 🔴 Zor

İki nesneyi recursive olarak birleştirin. İç içe nesneler varsa onlar da birleşsin, primitive değerlerde sonraki nesne öncelikli olsun.

**Örnek giriş:**
```javascript
{ a: 1, b: { c: 2 } } ve { b: { d: 3 }, e: 4 }
```
**Beklenen çıktı:** `{ a: 1, b: { c: 2, d: 3 }, e: 4 }`

**💡 İpucu:** `typeof obj === "object"` ve `obj !== null` ile nesne kontrolü. Recursive fonksiyon kullanın.

---

### BONUS: Nesne Karşılaştırma (Shallow)
**Zorluk:** 🟡 Orta

İki nesnenin aynı anahtarlara ve aynı değerlere sahip olup olmadığını kontrol eden `nesnelerEsitMi(a, b)` fonksiyonu yazın. Sadece bir seviye derinlik yeterli (shallow). `Object.keys` ile anahtarları karşılaştırın.

**Örnek giriş:** `{ x: 1, y: 2 }` ve `{ x: 1, y: 2 }` → `true`
**Örnek giriş:** `{ x: 1 }` ve `{ x: 1, y: 2 }` → `false`

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] Object.keys, values, destructuring kullanılabiliyor mu?
- [ ] JSON dönüşümü yapılabiliyor mu?
- [ ] Optional chaining ve spread anlaşıldı mı?
- [ ] Bonus alıştırma yapıldı mı?
