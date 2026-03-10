# Ders 9 - String Metotları ve Regex Ödevleri

Bu ödev dosyası, JavaScript string metotları ve regular expressions (regex) konusunu pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. Palindrome Kontrolü
**Zorluk:** 🟢 Kolay

Bir string'in palindrom olup olmadığını kontrol eden fonksiyon yazın. Stringi ters çevirip orijinal metinle karşılaştırın. Boşlukları ve büyük/küçük harf farkını dikkate alın (veya almayın - açıklayın).

**Örnek giriş:** `"kayak"`, `"Merhaba dünya"`
**Beklenen çıktı:** `true`, `false`

---

### 2. Cümledeki Kelime Sayısını Bulma
**Zorluk:** 🟢 Kolay

Verilen bir cümledeki kelime sayısını döndüren fonksiyon yazın. `split`, `trim` veya regex kullanabilirsiniz. Birden fazla boşluk durumunu ele alın.

**Örnek giriş:** `"  Merhaba   dünya, nasılsın?  "`
**Beklenen çıktı:** `3`

---

### 3. Her Kelimenin İlk Harfini Büyük Yapma (Capitalize)
**Zorluk:** 🟢 Kolay

Verilen string'deki her kelimenin ilk harfini büyük, diğerlerini küçük yapan fonksiyon yazın. `split`, `map`, `charAt`, `slice` veya `toUpperCase`/`toLowerCase` kullanın.

**Örnek giriş:** `"merhaba dünya"`
**Beklenen çıktı:** `"Merhaba Dünya"`

---

### 4. Email Validasyonu
**Zorluk:** 🟡 Orta

Regex kullanarak email adresinin geçerli olup olmadığını kontrol eden fonksiyon yazın. Temel format: `kullanici@domain.uzanti` şeklinde olmalı.

**Örnek giriş:** `"test@mail.com"`, `"geçersiz.email"`
**Beklenen çıktı:** `true`, `false`

**💡 İpucu:** `test()` veya `match()` metotlarını kullanın. Regex deseninde `@` ve `.` karakterlerini unutmayın.

---

### 5. Telefon Numarası Formatlama
**Zorluk:** 🟡 Orta

10 haneli bir telefon numarasını `5XX XXX XX XX` formatına dönüştüren fonksiyon yazın. Giriş sadece rakamlardan oluşmalı veya boşluk/tire içerebilir. Geçersiz uzunlukta ise hata döndürün veya orijinali döndürün.

**Örnek giriş:** `"5321234567"` veya `"532 123 45 67"`
**Beklenen çıktı:** `"532 123 45 67"`

---

### 6. Metin İçindeki Tüm URL'leri Bulma
**Zorluk:** 🟡 Orta

Bir metin içindeki tüm URL'leri (http, https ile başlayan) regex ile bulan fonksiyon yazın. `match()` veya `matchAll()` kullanabilirsiniz. Sonuç bir dizi olarak dönmeli.

**Örnek giriş:** `"Site: https://example.com ve http://test.org"`
**Beklenen çıktı:** `["https://example.com", "http://test.org"]`

**💡 İpucu:** `https?` ile hem http hem https eşleşir. URL deseni için `\S+` veya daha spesifik bir pattern kullanın.

---

### 7. CamelCase'i Kebab-Case'e Çevirme
**Zorluk:** 🟡 Orta

CamelCase formatındaki string'i kebab-case formatına çeviren fonksiyon yazın. Örn: `camelCase` → `camel-case`. Büyük harflerin önüne tire ekleyip küçük harfe çevirin.

**Örnek giriş:** `"backgroundColor"`, `"myVariableName"`
**Beklenen çıktı:** `"background-color"`, `"my-variable-name"`

**💡 İpucu:** Regex ile büyük harf öncesini bulup `replace` ile tire ekleyebilirsiniz.

---

### 8. TC Kimlik No Validasyonu
**Zorluk:** 🔴 Zor

TC Kimlik numarasının temel kurallarını regex ve algoritma ile kontrol eden fonksiyon yazın. 11 rakam, ilk hane 0 olamaz, ilk 10 hanenin belirli işleme göre 11. hane ile uyumu gibi basit kurallar uygulayabilirsiniz.

**Örnek giriş:** `"12345678901"` (örnek, gerçek algoritma farklı olabilir)
**Beklenen çıktı:** `true` veya `false`

**💡 İpucu:** TC Kimlik algoritması için araştırma yapın. Temel regex: `^\d{11}$` ile başlayın.

---

### 9. String Sıkıştırma
**Zorluk:** 🟡 Orta

Ardışık tekrar eden karakterleri sayıyla değiştiren fonksiyon yazın. `"aaabbc"` → `"a3b2c1"`.

**Örnek giriş:** `"aaabbc"`, `"xyz"`
**Beklenen çıktı:** `"a3b2c1"`, `"x1y1z1"`

---

### BONUS: Basit Template Engine
**Zorluk:** 🔴 Zor

`{{degiskenAdi}}` formatındaki placeholder'ları verilen nesneyle değiştiren fonksiyon yazın. Örn: `"Merhaba {{name}}, yaşınız {{age}}"` ve `{ name: "Ali", age: 25 }` → `"Merhaba Ali, yaşınız 25"`.

**Örnek giriş:** Template string ve data nesnesi
**Beklenen çıktı:** Placeholder'ların değerlerle değiştirilmiş string

**💡 İpucu:** `replace` ve regex ile `/\{\{(\w+)\}\}/g` deseni kullanabilirsiniz. Callback fonksiyon ile nesneden değer alın.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] String metotları (split, join, replace, trim) doğru kullanılıyor mu?
- [ ] Regex temel desenleri anlaşıldı mı?
- [ ] Email, URL, TC Kimlik validasyonları çalışıyor mu?
- [ ] Bonus alıştırma yapıldı mı?
