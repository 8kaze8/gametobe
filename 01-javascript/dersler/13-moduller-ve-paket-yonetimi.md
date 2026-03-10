# Modüller ve Paket Yönetimi

Bu ders, JavaScript'te kod organizasyonu (modüller) ve paket yönetimi (npm) konularını kapsar. Büyük projeleri nasıl düzenleyeceğinizi ve harici kütüphaneleri nasıl kullanacağınızı öğreneceksiniz.

---

## Modül Nedir ve Neden Önemlidir?

**Modül**, belirli bir işlevi yerine getiren, bağımsız ve yeniden kullanılabilir kod birimidir. Büyük uygulamaları küçük parçalara bölerek:

- **Okunabilirlik** artar
- **Bakım** kolaylaşır
- **Yeniden kullanım** sağlanır
- **İsim çakışmaları** azalır (scope izolasyonu)

```javascript
// modulsuz - her şey global
var toplam = 0;
function ekle(a, b) { return a + b; }
function carp(a, b) { return a * b; }
// Tüm fonksiyonlar aynı isim alanında!
```

---

## Modül Sistemlerinin Tarihçesi

- **2009**: Node.js ile **CommonJS** yaygınlaştı
- **2015**: ES6 ile **ES Modules** (import/export) standart oldu
- **Günümüz**: Tarayıcı ve Node.js'de ES Modules destekleniyor

---

## CommonJS (require, module.exports) — Node.js

Node.js'in geleneksel modül sistemi.

### Export

```javascript
// math.js
function topla(a, b) {
  return a + b;
}
function carp(a, b) {
  return a * b;
}

module.exports = { topla, carp };

// Veya tek tek
exports.topla = topla;
exports.carp = carp;
```

### Import (require)

```javascript
// main.js
const { topla, carp } = require('./math');
console.log(topla(2, 3));   // 5
console.log(carp(2, 3));   // 6

// Tüm modül
const math = require('./math');
math.topla(2, 3);
```

💡 **İpucu:** `require` senkron çalışır; dosya hemen yüklenir.

---

## ES Modules (import, export) — Modern Standart

Tarayıcı ve modern Node.js'de kullanılan resmi standart.

### Named Export

```javascript
// utils.js
export function formatDate(tarih) {
  return tarih.toISOString().split('T')[0];
}
export const PI = 3.14159;
export class Kullanici {}
```

### Default Export

```javascript
// UserService.js
export default class UserService {
  getAll() {
    return fetch('/api/users').then(r => r.json());
  }
}
```

### Import

```javascript
// Named import
import { formatDate, PI } from './utils.js';

// Default import
import UserService from './UserService.js';

// Hepsi birlikte
import UserService, { formatDate } from './index.js';

// Yeniden adlandırma
import { formatDate as tarihFormatla } from './utils.js';

// Tümünü namespace olarak
import * as utils from './utils.js';
utils.formatDate(new Date());
```

⚠️ **Dikkat:** Tarayıcıda ES Modules kullanırken dosya uzantısı (`.js`) eklemek bazı ortamlarda gerekebilir.

---

## Re-export

Bir modülden alıp başka modülden dışa aktarma:

```javascript
// index.js - barrel file
export { topla, carp } from './math.js';
export { default as UserService } from './UserService.js';
export * from './utils.js';
```

---

## Dynamic import (import())

Çalışma zamanında modül yükleme — Promise döner:

```javascript
// Koşula bağlı yükleme
const modul = await import('./agir-modul.js');
modul.default();

// Event ile
buton.addEventListener('click', async () => {
  const { showModal } = await import('./modal.js');
  showModal();
});
```

---

## npm Nedir?

**npm** (Node Package Manager), JavaScript paketlerini yönetmek için kullanılan varsayılan paket yöneticisidir. Node.js ile birlikte gelir.

- Paket indirme ve yükleme
- Proje bağımlılıklarını yönetme
- Script çalıştırma
- Paket yayınlama

---

## package.json Dosyası ve Alanları

Proje kökünde proje bilgilerini ve bağımlılıkları tutar.

```json
{
  "name": "proje-adi",
  "version": "1.0.0",
  "description": "Proje açıklaması",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js",
    "test": "node test.js"
  },
  "keywords": ["javascript", "egitim"],
  "author": "Adınız",
  "license": "MIT",
  "dependencies": {
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "eslint": "^8.0.0"
  }
}
```

---

## npm init

Yeni proje için `package.json` oluşturur:

```bash
npm init        # Soru-cevap modu
npm init -y     # Varsayılanlarla oluştur
```

---

## npm install — dependencies vs devDependencies

### Bağımlılık Türleri

- **dependencies**: Uygulama çalışırken gerekli (lodash, express)
- **devDependencies**: Sadece geliştirme sırasında (eslint, jest, typescript)

```bash
# Tüm bağımlılıkları yükle
npm install

# Production bağımlılığı ekle
npm install lodash

# Dev bağımlılığı ekle
npm install --save-dev eslint

# Belirli versiyon
npm install lodash@4.17.21
```

---

## npm scripts

`package.json` içindeki `scripts` ile komutlar tanımlanır:

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js",
    "test": "jest",
    "lint": "eslint src/"
  }
}
```

```bash
npm run start   # veya npm start (start özel)
npm run dev
npm run test
```

---

## node_modules ve .gitignore

`npm install` paketleri `node_modules` klasörüne indirir. Bu klasör:

- Çok büyük olabilir
- `package.json` ve `package-lock.json` ile yeniden oluşturulabilir
- **Genelde Git'e eklenmez**

`.gitignore` dosyasına ekleyin:

```
node_modules/
```

---

## npx Kullanımı

Paketi yüklemeden çalıştırır veya geçici kullanır:

```bash
npx create-react-app my-app
npx eslint src/
npx cowsay "Merhaba"
```

---

## Semantic Versioning (semver)

Versiyon formatı: **major.minor.patch** (örn: 1.2.3)

- **major**: Geriye uyumsuz değişiklikler
- **minor**: Geriye uyumlu yeni özellikler
- **patch**: Hata düzeltmeleri

`package.json`'da:

- `^1.2.3` → 1.x.x (minor ve patch güncellenir)
- `~1.2.3` → 1.2.x (sadece patch)
- `1.2.3` → Tam sabit versiyon

---

## package-lock.json

`npm install` ile oluşur. Kullanılan tam versiyonları sabitler; farklı ortamlarda aynı ağacı garantiler.

⚠️ **Dikkat:** `package-lock.json` dosyasını Git'e ekleyin; silmeyin.

---

## Kendi Modülünü Yazma ve Kullanma

### Proje Yapısı Örneği

```
proje/
├── package.json
├── src/
│   ├── index.js       # Giriş noktası
│   ├── math.js
│   ├── utils.js
│   └── services/
│       └── api.js
└── node_modules/
```

### Örnek Modül

```javascript
// src/math.js
export function topla(a, b) {
  return a + b;
}
export function carp(a, b) {
  return a * b;
}
```

```javascript
// src/index.js
import { topla, carp } from './math.js';
console.log(topla(2, 3));
```

---

## Proje Yapısı Önerileri

- **Küçük proje**: `src/` klasörü, `index.js` giriş
- **Orta proje**: `src/`, `utils/`, `services/`, `components/` ayırımı
- **Büyük proje**: Feature-based klasörleme (her özellik kendi modülü)

```text
src/
├── components/
├── utils/
├── api/
└── index.js
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **Modüller** kod organizasyonu ve yeniden kullanım için önemlidir
- **CommonJS**: `require`, `module.exports` (Node.js)
- **ES Modules**: `import`, `export` (modern standart)
- **Named** ve **default** export
- **Dynamic import** çalışma zamanında yükleme için
- **npm** paket yöneticisi, `package.json` proje tanımı
- **dependencies** vs **devDependencies**
- **npm scripts** ile komut tanımlama
- **node_modules** ve **.gitignore**
- **npx** paket çalıştırma
- **Semver** versiyonlama
- **package-lock.json** tutarlı kurulum için

---

**Sonraki Ders:** OOP — Nesne Yönelimli Programlama (Class, kalıtım, kapsülleme).
