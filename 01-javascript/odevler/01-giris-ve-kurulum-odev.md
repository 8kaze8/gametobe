# Ders 1 - Giriş ve Kurulum Ödevleri

Bu ödev dosyası, JavaScript'e giriş ve kurulum konularını pekiştirmeniz için hazırlanmış alıştırmalar içermektedir.

---

## Alıştırmalar

### 1. console.log ile Farklı Mesajlar Yazdırma
**Zorluk:** 🟢 Kolay

Bir JavaScript dosyası oluşturun ve `console.log` kullanarak aşağıdaki mesajları yazdırın:
- Bir selamlama mesajı
- En az bir emoji içeren bir mesaj
- Birden fazla değeri virgülle ayırarak yazdırma
- Boş bir satır yazdırma (`console.log()`)

**Beklenen örnek çıktı:**
```
Merhaba, JavaScript!
🚀 Öğrenmeye hazırım!
Değerler: 10, 20, 30

```

---

### 2. Yorum Satırları ile Kod Açıklama
**Zorluk:** 🟢 Kolay

Verilen kodu yorum satırlarıyla açıklayın. Hem tek satır (`//`) hem de çok satır (`/* */`) yorum kullanın:
- Her satırın ne yaptığını açıklayın
- Dosyanın başına bir açıklama bloğu ekleyin (bu dosya ne için kullanılıyor, yazar adı vb.)

**Örnek kodu yorumlayın:**
```javascript
let x = 5;
let y = 10;
let toplam = x + y;
console.log(toplam);
```

---

### 3. Node.js Version Kontrolü
**Zorluk:** 🟢 Kolay

Terminalde Node.js sürümünüzü kontrol eden bir komut çalıştırın. Ardından bir JavaScript dosyası oluşturup, bu dosyanın içinde `process.version` kullanarak Node.js sürümünü ekrana yazdırın.

**Beklenen örnek çıktı:**
```
v20.10.0
```

---

### 4. Basit Bir Hesaplama Yapıp Sonucu Yazdırma
**Zorluk:** 🟢 Kolay

İki sayı tanımlayın (örn: 15 ve 7) ve şu işlemleri yapıp sonuçlarını `console.log` ile yazdırın:
- Toplama
- Çıkarma
- Çarpma
- Bölme

**Beklenen örnek giriş/çıktı:**
```
15 + 7 = 22
15 - 7 = 8
15 * 7 = 105
15 / 7 = 2.142857142857143
```

---

### 5. "use strict" ile Hata Oluşturma Deneyi
**Zorluk:** 🟡 Orta

Strict mode'da tanımlanmamış değişken kullanımının hataya yol açtığını gösterin:
1. Bir dosyada `"use strict";` olmadan bir değişken tanımlamadan kullanın (örn: `yeniDegisken = 10`)
2. Aynı kodu `"use strict";` ile deneyin
3. Her iki durumun farkını gözlemleyin ve çıktıları karşılaştırın

**💡 İpucu:** Strict mode, kodu dosyanın en üstüne ekleyerek etkinleştirilir. Node.js'te varsayılan olarak modüller strict modda çalışır.

---

### BONUS: Browser Console'da Komut Çalıştırma
**Zorluk:** 🟡 Orta

Tarayıcınızın geliştirici araçlarını (F12 veya Cmd+Option+I) açın ve Console sekmesinde şunları deneyin:
- `2 + 2` yazıp sonucu gözlemleyin
- `alert("Merhaba")` çağrısı yapın
- `document.title` ile sayfa başlığını görüntüleyin
- En az 3 farklı console komutunu deneyin ve ne yaptıklarını not alın

**Not:** Bu alıştırma için sadece tarayıcı konsolunu kullanmanız yeterlidir. Kod dosyası oluşturmanıza gerek yoktur.

---

## Ödev Teslim Kontrol Listesi

- [ ] Tüm alıştırmalar tamamlandı mı?
- [ ] Kodlar düzgün çalışıyor mu?
- [ ] Yorum satırları anlaşılır mı?
- [ ] Bonus alıştırma denenmiş mi?
