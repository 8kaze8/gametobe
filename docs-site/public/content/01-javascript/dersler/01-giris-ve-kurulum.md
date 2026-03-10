# JavaScript'e Giriş ve Kurulum

Bu ders, JavaScript öğrenme yolculuğunuzun ilk adımıdır. Kurulumdan ilk programınıza kadar her şeyi adım adım öğreneceksiniz.

---

## JavaScript Nedir?

**JavaScript**, web sayfalarına etkileşim eklemek için 1995 yılında Brendan Eich tarafından geliştirilmiş bir programlama dilidir. Başlangıçta sadece tarayıcılarda çalışıyordu, ancak günümüzde çok daha geniş alanlarda kullanılmaktadır.

### Tarihçe

- **1995**: Netscape Navigator için "LiveScript" adıyla oluşturuldu, sonradan JavaScript olarak adlandırıldı
- **1997**: ECMAScript standardı oluşturuldu (ECMA-262)
- **2009**: Node.js ile sunucu tarafında JavaScript çalıştırılabilir hale geldi
- **2015**: ES6 (ES2015) büyük güncelleme — modern JavaScript'in temelleri
- **Günümüz**: Web, mobil uygulamalar, sunucu, masaüstü uygulamaları ve hatta IoT cihazlarında kullanılıyor

### Nerede Kullanılır?

1. **Web Tarayıcıları**: Form validasyonu, animasyonlar, dinamik içerik, SPA (Single Page Application)
2. **Sunucu (Node.js)**: API'ler, veritabanı işlemleri, dosya sistemi
3. **Mobil Uygulamalar**: React Native, Ionic ile cross-platform uygulamalar
4. **Masaüstü**: Electron ile VS Code, Discord gibi uygulamalar
5. **Oyun Geliştirme**: Browser tabanlı oyunlar

---

## Node.js Nedir ve Neden Kullanacağız?

**Node.js**, JavaScript'i tarayıcı dışında çalıştırmamızı sağlayan bir runtime ortamıdır. V8 JavaScript motorunu kullanır (Chrome tarayıcısındaki ile aynı).

### Neden Node.js?

- **Hızlı geliştirme**: JavaScript ile hem frontend hem backend yazabilirsiniz
- **NPM (Node Package Manager)**: Dünyanın en büyük paket ekosistemi
- **Hızlı ve ölçeklenebilir**: Asenkron, event-driven mimari
- **Öğrenme**: Kurulumu basit, hemen kod yazmaya başlayabilirsiniz

---

## Node.js Kurulumu (macOS için)

### Yöntem 1: Resmi Web Sitesinden

1. [nodejs.org](https://nodejs.org) adresine gidin
2. LTS (Long Term Support) sürümünü indirin
3. `.pkg` dosyasını çalıştırın ve kurulum sihirbazını takip edin

### Yöntem 2: Homebrew ile (Önerilen)

```bash
# Homebrew yüklü değilse önce kurun: https://brew.sh
brew install node
```

### Kurulumu Doğrulama

Terminal açın ve şu komutları çalıştırın:

```bash
node --version   # v20.x.x gibi bir çıktı görmelisiniz
npm --version    # 10.x.x gibi bir çıktı görmelisiniz
```

💡 **İpucu:** Birden fazla Node.js versiyonu kullanmak için `nvm` (Node Version Manager) kullanabilirsiniz.

---

## VS Code Kurulumu ve Önerilen Eklentiler

**Visual Studio Code**, ücretsiz ve güçlü bir kod editörüdür. JavaScript geliştirme için mükemmeldir.

### Kurulum

1. [code.visualstudio.com](https://code.visualstudio.com) adresinden indirin
2. Kurulumu tamamlayın

### Önerilen Eklentiler

| Eklenti | Açıklama |
|---------|----------|
| **ESLint** | Kod kalitesi ve stil kontrolü |
| **Prettier** | Otomatik kod formatlama |
| **JavaScript (ES6) code snippets** | Kısayol kod blokları |
| **Path Intellisense** | Dosya yolu tamamlama |
| **Bracket Pair Colorizer** | Parantez eşleştirme vurgusu |

⚠️ **Dikkat:** VS Code varsayılan olarak JavaScript destekler, bu eklentiler işinizi kolaylaştırır ama zorunlu değildir.

---

## İlk JavaScript Programımız

Proje klasörünüzü oluşturun ve `merhaba.js` adında bir dosya açın:

```javascript
console.log("Merhaba, Dünya!");
console.log("JavaScript öğrenmeye başladım!");
```

Bu kod, ekrana iki satır metin yazdırır.

### console.log Nedir?

`console.log()` fonksiyonu, çıktıyı konsola (terminal veya tarayıcı console'u) yazdırır. Debugging ve öğrenme için en sık kullanılan araçtır.

```javascript
console.log("Metin");
console.log(42);
console.log(true);
console.log(3.14, "ve", "birden fazla değer");
```

---

## Node.js ile .js Dosyası Çalıştırma

Terminalde, dosyanızın bulunduğu klasöre gidin ve şu komutu çalıştırın:

```bash
node merhaba.js
```

Çıktı:
```
Merhaba, Dünya!
JavaScript öğrenmeye başladım!
```

💡 **İpucu:** VS Code'da sağ tıklayıp "Open in Integrated Terminal" seçeneği ile terminali direkt o klasörde açabilirsiniz.

---

## Browser Console Kullanımı

Tarayıcıda JavaScript çalıştırmak için Developer Tools'u kullanırız:

1. **Chrome/Edge**: `F12` veya `Cmd + Option + J` (Mac) / `Ctrl + Shift + J` (Windows)
2. **Console** sekmesine tıklayın
3. JavaScript kodunuzu yazıp Enter'a basın

```javascript
console.log("Tarayıcıda çalışıyorum!");
alert("Merhaba!");  // Uyarı penceresi gösterir
```

⚠️ **Dikkat:** `alert()` sadece tarayıcıda çalışır, Node.js'de çalışmaz.

---

## Yorum Satırları

Kodunuzu açıklamak veya geçici olarak devre dışı bırakmak için yorum kullanırız. Yorumlar çalıştırılmaz.

### Tek Satır Yorum (//)

```javascript
// Bu bir yorum satırıdır
console.log("Bu çalışır");  // satır sonu yorumu
// console.log("Bu çalışmaz");  // devre dışı kod
```

### Çok Satırlı Yorum (/* */)

```javascript
/*
  Bu bir çok satırlı yorumdur.
  Açıklama veya uzun notlar için kullanılır.
  /* iç içe yorum desteklenmez! */
*/
```

💡 **İpucu:** Kodun ne yaptığını açıklamak yerine, *neden* yaptığını yazın. İyi yorum "neden" sorusunu cevaplar.

---

## "use strict" Modu

**Strict mod**, JavaScript'in daha güvenli ve temiz çalışmasını sağlar. Hataları yakalamayı kolaylaştırır.

Dosyanın veya fonksiyonun **en başına** ekleyin:

```javascript
"use strict";

// Bu modda tanımlanmamış değişkene atama hata verir
x = 5;  // ReferenceError! (strict olmasa global değişken oluştururdu)
```

Strict modun sağladıkları:
- Tanımlanmamış değişken kullanımını engeller
- Silinemez özellikleri korur
- Daha açık hata mesajları verir

```javascript
"use strict";

function test() {
  // Fonksiyon içinde de kullanılabilir
  y = 10;  // Hata!
}
```

---

## Özet ve Sonraki Ders

### 📝 Özet

Bu derste öğrendiklerimiz:

- **JavaScript** evrensel bir dil; web, sunucu, mobil ve masaüstünde kullanılır
- **Node.js** ile JavaScript'i terminalde çalıştırabiliriz
- **VS Code** güçlü bir editör; eklentilerle daha verimli olur
- **console.log()** çıktı almak için temel araçtır
- **Yorumlar** (`//` ve `/* */`) kod dokümantasyonu için kullanılır
- **"use strict"** daha güvenli kod yazmamızı sağlar

### Sonraki Ders: Değişkenler ve Veri Tipleri

Bir sonraki derste değişken tanımlama (`var`, `let`, `const`), veri tipleri (string, number, boolean vb.) ve tip dönüşümleri konularını işleyeceğiz.

```javascript
// Ders sonu alıştırma
console.log("1. Dersi tamamladım!");
```
