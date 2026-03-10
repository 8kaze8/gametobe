# Ders 3 - Operatörler Ödevleri

Bu ödevler, JavaScript operatörlerini pratikte kullanmanızı sağlayacaktır.

---

## Alıştırma 1: Aritmetik Hesaplamalar 🟢 Kolay

Aşağıdaki hesaplamaları yapıp sonuçları `console.log` ile yazdırın:

- 15 + 8
- 100 - 37
- 12 * 6
- 45 / 9
- 17 % 5 (mod alma)
- 2 ** 10 (üs alma)

```
Beklenen Çıktı:
23
63
72
5
2
1024
```

---

## Alıştırma 2: == vs === Karşılaştırmaları 🟢 Kolay

Aşağıdaki karşılaştırmaların sonucunu **önce tahmin edin**, sonra kodda çalıştırıp kontrol edin:

```javascript
console.log(5 == "5");      // ?
console.log(5 === "5");     // ?
console.log(0 == false);    // ?
console.log(0 === false);   // ?
console.log(null == undefined);  // ?
console.log(null === undefined); // ?
console.log("" == false);   // ?
console.log("" === false);  // ?
console.log(NaN == NaN);    // ?
console.log(NaN === NaN);   // ?
```

Her birinin neden o sonucu verdiğini yorum satırı olarak açıklayın.

---

## Alıştırma 3: Mantıksal Operatör Soruları 🟡 Orta

Aşağıdaki ifadelerin sonucunu tahmin edin, sonra doğrulayın:

```javascript
console.log(true && "merhaba");   // ?
console.log(false && "merhaba");  // ?
console.log("" || "varsayılan"); // ?
console.log("değer" || "varsayılan"); // ?
console.log(0 || 42);            // ?
console.log(0 ?? 42);            // ?
console.log(null ?? "yedek");    // ?
console.log("" ?? "yedek");      // ?
```

💡 İpucu: `||` ve `??` arasındaki farkı iyi anlayın. `||` tüm falsy değerlerde devreye girerken, `??` sadece `null` ve `undefined` için çalışır.

---

## Alıştırma 4: Ternary Operatör Egzersizleri 🟡 Orta

Aşağıdaki durumları ternary operatör ile yazın:

1. Bir `yas` değişkeni 18 veya üzeriyse `"Yetişkin"`, değilse `"Çocuk"` yazdırın.
2. Bir `sapiSayisi` değişkeni 0'dan büyükse `"Sepette ${sapiSayisi} ürün var"`, değilse `"Sepet boş"` yazdırın.
3. Bir `not` değişkeni 50 veya üzeriyse `"Geçti"`, değilse `"Kaldı"` yazdırın.

```
Örnek Giriş: yas = 20
Beklenen Çıktı: "Yetişkin"
```

---

## Alıştırma 5: Nullish Coalescing (??) Kullanımı 🟡 Orta

Bir kullanıcı ayarları nesnesi düşünün. Kullanıcı bazı alanları boş bırakmış olabilir:

```javascript
let kullaniciAdi = null;
let tema = undefined;
let bildirimSayisi = 0;
let dil = "";
```

`??` operatörünü kullanarak her değişken için varsayılan değer atayın:
- `kullaniciAdi` -> varsayılan: `"Misafir"`
- `tema` -> varsayılan: `"açık"`
- `bildirimSayisi` -> varsayılan: `10`
- `dil` -> varsayılan: `"tr"`

Sonuçları yazdırın ve `||` kullanmış olsaydınız sonuçların nasıl farklı olacağını açıklayın.

---

## Alıştırma 6: Optional Chaining (?.) Kullanımı 🟡 Orta

Aşağıdaki nesne verildiğinde, optional chaining kullanarak güvenli erişim yapın:

```javascript
const kullanici = {
  ad: "Ahmet",
  adres: {
    sehir: "İstanbul",
    ilce: "Kadıköy"
  },
  telefonlar: ["555-1234"]
};

const misafir = {
  ad: "Ziyaretçi"
};
```

Her iki nesne için aşağıdaki bilgilere optional chaining ile erişin:
- Şehir bilgisi
- İlçe bilgisi
- İlk telefon numarası
- Posta kodu (olmayan alan)

```
Beklenen Çıktı (kullanici):
İstanbul
Kadıköy
555-1234
undefined

Beklenen Çıktı (misafir):
undefined
undefined
undefined
undefined
```

---

## Alıştırma 7: Operatör Önceliği Soruları 🔴 Zor

Aşağıdaki ifadelerin sonuçlarını **parantez kullanmadan** tahmin edin:

```javascript
console.log(2 + 3 * 4);          // ?
console.log((2 + 3) * 4);        // ?
console.log(10 - 2 ** 3);        // ?
console.log(true || false && false);  // ?
console.log(!true || true);      // ?
console.log(3 > 2 && 2 > 1);    // ?
console.log(3 > 2 > 1);         // ?
```

💡 İpucu: Son ifade çok yanıltıcıdır! JavaScript karşılaştırmaları soldan sağa yapar. `3 > 2` ifadesinin sonucu `true`, sonra `true > 1` karşılaştırılır.

---

## Alıştırma 8: Atama Operatörleri ile Hesaplamalar 🟢 Kolay

Bir `toplam` değişkeni `100` olarak başlatın ve aşağıdaki işlemleri sırayla yapın (her adımda sonucu yazdırın):

1. 25 ekle (`+=`)
2. 10 çıkar (`-=`)
3. 2 ile çarp (`*=`)
4. 5'e böl (`/=`)
5. 7'ye göre mod al (`%=`)

```
Beklenen Çıktı:
125
115
230
46
4
```

---

## Alıştırma 9: Short-Circuit ile Default Değer Atama 🔴 Zor

Bir fonksiyon yazın: `selamla(ad, selamlama)`. Eğer `selamlama` verilmemişse (undefined), varsayılan olarak `"Merhaba"` kullanılsın. Bunu 3 farklı yöntemle yapın:

1. `||` operatörü ile
2. `??` operatörü ile
3. Default parametre ile

Her 3 yöntemde de aşağıdaki çağrıları deneyin ve farkları açıklayın:

```javascript
selamla("Ali");              // "Merhaba Ali"
selamla("Ali", "Selam");     // "Selam Ali"
selamla("Ali", "");          // Yöntemlere göre farklı sonuç!
selamla("Ali", 0);           // Yöntemlere göre farklı sonuç!
```

💡 İpucu: `""` ve `0` falsy değerlerdir. `||` bunları da "boş" sayarken, `??` saymaz.

---

## Bonus: Bit Düzeyinde Operatörlerle Hızlı İşlemler 🔴 Zor

Aşağıdaki bitwise trick'leri araştırın ve deneyin:

1. `~~3.7` ifadesi ne döner? Neden? (`Math.floor` alternatifi)
2. `5 | 0` ifadesi ne yapar?
3. `n << 1` ifadesi ile `n * 2` arasındaki ilişki nedir?
4. `n >> 1` ifadesi ile `Math.floor(n / 2)` arasındaki ilişki nedir?
5. Bir sayının çift mi tek mi olduğunu `&` operatörü ile nasıl kontrol edersiniz?

---

## Teslim Kontrol Listesi

- [ ] Alıştırma 1: Aritmetik hesaplamalar yapıldı
- [ ] Alıştırma 2: == vs === farkları anlaşıldı
- [ ] Alıştırma 3: Mantıksal operatör sonuçları tahmin edildi
- [ ] Alıştırma 4: Ternary operatör kullanıldı
- [ ] Alıştırma 5: ?? operatörü uygulandı
- [ ] Alıştırma 6: ?. operatörü uygulandı
- [ ] Alıştırma 7: Operatör önceliği anlaşıldı
- [ ] Alıştırma 8: Atama operatörleri uygulandı
- [ ] Alıştırma 9: Short-circuit farkları kavrandı
- [ ] Bonus: Bitwise trick'ler denendi
