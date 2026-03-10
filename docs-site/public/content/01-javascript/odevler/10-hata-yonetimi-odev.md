# Ders 10 - Hata Yönetimi Ödevleri

Bu ödev dosyası, JavaScript'te try/catch, custom hata sınıfları ve hata yönetimi konusunu pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. try/catch ile Bölme İşlemi
**Zorluk:** 🟢 Kolay

İki sayıyı bölen fonksiyon yazın. try/catch kullanarak sıfıra bölme durumunda hatayı yakalayın ve anlamlı bir mesaj döndürün veya kullanıcıya bildirin. Bölme işlemi başarılıysa sonucu döndürün.

**Örnek giriş:** `bol(10, 2)`, `bol(5, 0)`
**Beklenen çıktı:** `5`, Hata mesajı (örn: "Sıfıra bölme hatası!")

---

### 2. Custom ValidationError Sınıfı Oluşturma
**Zorluk:** 🟢 Kolay

`Error` sınıfından türeyen `ValidationError` sınıfı oluşturun. Constructor'da `message` ve opsiyonel `field` parametrelerini alın. `name` özelliğini "ValidationError" yapın. `throw new ValidationError("Geçersiz email", "email")` ile test edin.

**Örnek kullanım:** `throw new ValidationError("Alan boş olamaz", "ad")`
**Beklenen:** `instanceof ValidationError` true, `error.field` → `"ad"`

---

### 3. Form Validasyon Fonksiyonu
**Zorluk:** 🟡 Orta

Form verilerini (ad, email, yaş vb.) alan ve validasyon kurallarını kontrol eden fonksiyon yazın. Tüm hataları toplayıp tek seferde döndürün. Hata yoksa boş dizi veya `null`, varsa hata mesajları dizisi dönün. ValidationError veya benzeri kullanabilirsiniz.

**Örnek giriş:** `{ ad: "", email: "gecersiz", yas: -5 }`
**Beklenen çıktı:** `["Ad boş olamaz", "Geçersiz email", "Yaş 0'dan büyük olmalı"]`

**💡 İpucu:** Döngü ile her alanı kontrol edip hata dizisine push edin. Hata yoksa boş dizi dönün.

---

### 4. JSON Parse Güvenli Wrapper Fonksiyonu (safeParse)
**Zorluk:** 🟢 Kolay

`JSON.parse`'ı sarmalayan `safeParse(jsonString)` fonksiyonu yazın. Parse başarılıysa `{ success: true, data: ... }`, hatalıysa `{ success: false, error: ... }` döndürün. try/catch kullanın, hata fırlatmayın.

**Örnek giriş:** `'{"a":1}'`, `'geçersiz json'`
**Beklenen çıktı:** `{ success: true, data: { a: 1 } }`, `{ success: false, error: SyntaxError }`

---

### 5. Retry Mekanizması Yazma
**Zorluk:** 🟡 Orta

Belirli sayıda tekrar deneyen `retry(fn, maxAttempts)` fonksiyonu yazın. `fn` bir fonksiyon olacak (sync veya Promise dönebilir). Hata fırlatırsa tekrar deneyin, `maxAttempts` kadar deneme sonunda hâlâ hata varsa hatayı fırlatın.

**Örnek kullanım:** `retry(() => fetchData(), 3)` — 3 kez deneyecek
**Beklenen:** Başarılı olana kadar veya 3 denemeden sonra hata dönene kadar çalışacak

**💡 İpucu:** Döngü veya recursive yaklaşım kullanın. Promise ise `then/catch` veya `async/await` ile ele alın.

---

### 6. API Hata Handler Yazma
**Zorluk:** 🟡 Orta

HTTP status code'a göre uygun hata fırlatan fonksiyon yazın. `handleApiError(response)` — 404 için NotFoundError, 401 için UnauthorizedError, 500 için ServerError gibi. Her biri Error'dan türeyen custom sınıf olabilir.

**Örnek giriş:** `{ status: 404, statusText: "Not Found" }`
**Beklenen çıktı:** `throw new NotFoundError("Kaynak bulunamadı")` benzeri

**💡 İpucu:** switch veya if-else ile status kodlarına göre dallanın. Hata sınıflarını önceden tanımlayın.

---

### BONUS: Error Chain / Cause Kullanımı
**Zorluk:** 🔴 Zor

ES2022'deki `Error.cause` özelliğini kullanarak hata zinciri oluşturun. Bir hata fırlatırken `new Error("Üst seviye hata", { cause: altHata })` şeklinde önceki hatayı cause olarak iletin. Bir API çağrısı hatasını sarmalayan "Veri yüklenemedi" hatası gibi örnek yapın.

**Örnek:** Network hatası → "İstek başarısız" → cause olarak orijinal hata
**Beklenen:** `catch` içinde `error.cause` ile önceki hataya erişilebilmeli

**💡 İpucu:** `error.cause` zincirini döngü ile takip edip tüm hataları loglayabilirsiniz.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] try/catch/finally doğru kullanılıyor mu?
- [ ] Custom Error sınıfları oluşturulabildi mi?
- [ ] safeParse gibi güvenli wrapper'lar yazılabildi mi?
- [ ] Retry ve API hata handler mantığı anlaşıldı mı?
- [ ] Bonus: Error.cause kullanımı öğrenildi mi?
