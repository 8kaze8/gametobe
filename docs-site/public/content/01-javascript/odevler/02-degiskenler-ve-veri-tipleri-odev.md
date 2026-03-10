# Ders 2 Ödevleri - Değişkenler ve Veri Tipleri

Bu ödev dosyası, JavaScript'te değişken tanımlama ve veri tipleri konularını pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. var, let ve const ile Değişken Tanımlama
**Zorluk:** 🟢 Kolay

Aynı isimde değişkenler tanımlayarak `var`, `let` ve `const` arasındaki farkları deneyin:
- `var` ile bir değişken tanımlayıp tekrar tanımlayın (re-declaration)
- `let` ile aynı değişkeni tekrar tanımlamayı deneyin
- `const` ile bir değişken tanımlayıp yeniden atama yapmayı deneyin

**Beklenen:** Hangi durumlarda hata aldığınızı not alın.

---

### 2. typeof ile Veri Tipi Kontrolü
**Zorluk:** 🟢 Kolay

Aşağıdaki değerlerin veri tiplerini `typeof` operatörü ile kontrol edip `console.log` ile yazdırın:
- `42`
- `"Merhaba"`
- `true`
- `undefined`
- `null`
- `[1, 2, 3]`
- `{ isim: "Ali" }`

**Beklenen örnek çıktı:**
```
number
string
boolean
undefined
object
object
object
```

---

### 3. Template Literal ile Kişiselleştirilmiş Mesaj
**Zorluk:** 🟢 Kolay

`let` ile `ad` ve `yas` değişkenleri tanımlayın. Template literal (`` ` ``) kullanarak şu formatta bir mesaj oluşturun:
"Merhaba, ben [ad]. [yas] yaşındayım."

**Örnek giriş:**
```
ad = "Elif", yas = 25
```

**Beklenen çıktı:**
```
Merhaba, ben Elif. 25 yaşındayım.
```

---

### 4. String'den Number'a Dönüşüm
**Zorluk:** 🟢 Kolay

`"123"`, `"45.67"` ve `" 100 "` string değerlerini sayıya dönüştürün. Hem `Number()` hem de `parseInt()`/`parseFloat()` kullanarak farkları gözlemleyin. Sonuçları `console.log` ile yazdırın.

**Beklenen:** Her yöntemin farklı string'lerde nasıl davrandığını karşılaştırın.

---

### 5. Number'dan String'e Dönüşüm
**Zorluk:** 🟢 Kolay

`42` ve `3.14` sayılarını stringe dönüştürmenin farklı yollarını deneyin:
- `String(42)`
- `(42).toString()`
- `42 + ""`

Sonuçların hepsinin string olduğunu `typeof` ile doğrulayın.

---

### 6. Boolean Dönüşüm Kuralları
**Zorluk:** 🟡 Orta

Aşağıdaki değerleri `Boolean()` ile dönüştürüp sonuçlarını yazdırın. Hangi değerlerin "falsy" olduğunu listeleyin:
- `0`, `""`, `null`, `undefined`, `NaN`, `false`
- `"hello"`, `1`, `[]`, `{}`

**Beklenen:** Falsy ve truthy değerlerin listesini oluşturun.

---

### 7. Çok Satırlı Template Literal
**Zorluk:** 🟡 Orta

Template literal kullanarak bir alışveriş fişi formatında çıktı oluşturun. Ürün adı, miktar, birim fiyat ve toplam bilgilerini içeren, birden fazla satırlı bir yapı oluşturun.

**Örnek giriş:**
```
Ürün: Elma, Miktar: 3, Birim Fiyat: 5 TL
```

**Beklenen çıktı:**
```
--------- Fiş ---------
Ürün: Elma
Miktar: 3
Birim Fiyat: 5 TL
Toplam: 15 TL
-----------------------
```

---

### 8. Tip Dönüşümü Tuzakları
**Zorluk:** 🔴 Zor

Aşağıdaki ifadelerin sonuçlarını tahmin edin, ardından kodu çalıştırarak doğrulayın. Beklenmedik sonuçları yorum satırı ile açıklayın:
- `"5" + 3`
- `"5" - 3`
- `"5" * "2"`
- `"10" / "2"`
- `+"123"`
- `!!0` ve `!!" "`

**💡 İpucu:** JavaScript'te `+` operatörü string birleştirme yaparken, `-`, `*`, `/` sayıya dönüştürür (type coercion).

---

### BONUS: Dinamik Bilgi Kartı Oluşturucu
**Zorluk:** 🟡 Orta

Kullanıcı bilgilerini (ad, soyad, meslek, e-posta) değişkenlerde tutarak, template literal ile güzel formatlanmış bir "bilgi kartı" çıktısı oluşturun. Kart sınırları için `-` ve `|` karakterlerini kullanabilirsiniz.

**Örnek çıktı:**
```
+-------------------+
|     BİLGİ KARTI   |
+-------------------+
| Ad: Ahmet Yılmaz  |
| Meslek: Mühendis  |
| E-posta: a@x.com  |
+-------------------+
```

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] var/let/const farkları anlaşıldı mı?
- [ ] typeof ve tip dönüşümleri doğru kullanılıyor mu?
- [ ] Template literal ile rahat mesaj oluşturabiliyor musunuz?
- [ ] Bonus alıştırma yapıldı mı?
