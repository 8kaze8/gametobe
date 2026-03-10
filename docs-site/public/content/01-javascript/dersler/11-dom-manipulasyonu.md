# DOM Manipülasyonu ve Event'ler

Bu ders, JavaScript ile web sayfalarını nasıl etkileşimli hale getireceğinizi öğretecek. DOM yapısından event dinleme ve gerçek dünya örneklerine kadar her şeyi adım adım keşfedeceğiz.

---

## DOM Nedir? (Document Object Model)

**DOM**, HTML belgesinin tarayıcı tarafından ağaç yapısında temsil edilmesidir. JavaScript bu yapıya erişerek HTML öğelerini okur, değiştirir, siler veya yenilerini ekler.

DOM bir **programlama arayüzüdür**; HTML'deki her etiket JavaScript nesnesine dönüşür. Bu sayede sayfa içeriğini dinamik olarak değiştirebiliriz.

```javascript
// Tarayıcıda DOM'a erişim
console.log(document);           // Tüm belge
console.log(document.body);      // <body> elementi
console.log(document.head);      // <head> elementi
```

---

## DOM Ağaç Yapısı

DOM hiyerarşik bir ağaç yapısındadır:

```
document (Document)
└── html (HTMLHtmlElement)
    ├── head (HTMLHeadElement)
    │   ├── title
    │   └── meta
    └── body (HTMLBodyElement)
        ├── header
        │   └── nav
        ├── main
        │   ├── h1
        │   ├── p
        │   └── div
        └── footer
```

Her HTML elementi bir **node** (düğüm)dur. Elementler arasındaki ilişkiler:
- **parentNode**: Üst öğe
- **childNodes**: Alt öğeler
- **nextSibling**: Sonraki kardeş
- **previousSibling**: Önceki kardeş

```javascript
const paragraf = document.querySelector('p');
console.log(paragraf.parentNode);     // Üst öğe
console.log(paragraf.childNodes);     // Alt öğeler (NodeList)
console.log(paragraf.nextElementSibling);  // Sonraki element
```

💡 **İpucu:** `childNodes` metin ve boşluk düğümlerini de içerir. Sadece elementleri almak için `children` kullanın.

---

## document.getElementById()

Belirli bir `id` değerine sahip elementi bulur. ID benzersiz olmalıdır.

```html
<div id="ana-konteyner">İçerik</div>
```

```javascript
const konteyner = document.getElementById('ana-konteyner');
console.log(konteyner);  // <div id="ana-konteyner">...</div>

// ID yoksa null döner
const yok = document.getElementById('olmayan-id');
console.log(yok);  // null
```

⚠️ **Dikkat:** ID'ler sayfada benzersiz olmalı. Birden fazla öğeyi seçmek için `querySelectorAll` kullanın.

---

## document.querySelector() ve querySelectorAll()

Modern ve güçlü seçim metodları. CSS seçicileri kullanır.

### querySelector()
İlk eşleşen elementi döndürür.

```javascript
// ID seçici
const kutu = document.querySelector('#kutu');

// Sınıf seçici
const baslik = document.querySelector('.baslik');

// Etiket seçici
const ilkParagraf = document.querySelector('p');

// Karmaşık seçiciler
const menuLink = document.querySelector('nav ul li a.active');
const formInput = document.querySelector('form input[type="email"]');
```

### querySelectorAll()
Tüm eşleşen öğeleri **NodeList** olarak döndürür.

```javascript
const tumParagraflar = document.querySelectorAll('p');
const tumButonlar = document.querySelectorAll('.btn');

// NodeList üzerinde döngü
tumButonlar.forEach(btn => console.log(btn.textContent));
```

💡 **İpucu:** `querySelector` ve `querySelectorAll` herhangi bir elementte çağrılabilir — sadece `document` değil:

```javascript
const article = document.querySelector('article');
const links = article.querySelectorAll('a');  // Sadece article içindeki linkler
```

---

## getElementsByClassName ve getElementsByTagName

**Live collections** döndürürler — DOM değişince liste otomatik güncellenir.

```javascript
// Sınıfa göre (birden fazla element)
const kartlar = document.getElementsByClassName('kart');

// Etiket adına göre
const divlar = document.getElementsByTagName('div');

// Belirli element içinde arama
const nav = document.getElementById('nav');
const navLinkleri = nav.getElementsByTagName('a');
```

⚠️ **Dikkat:** Bu metodlar `HTMLCollection` döndürür; `forEach` yoktur. Döngü için `for...of` veya `Array.from()` kullanın:

```javascript
const kartlar = document.getElementsByClassName('kart');
Array.from(kartlar).forEach(kart => console.log(kart));
```

---

## Element İçeriği: innerHTML, textContent, innerText

### innerHTML
HTML etiketleri dahil içeriği okur/yazar. **XSS riski** taşır!

```javascript
const div = document.querySelector('#icerik');
div.innerHTML = '<strong>Kalın metin</strong> ve <em>italik</em>';
console.log(div.innerHTML);  // HTML string döner
```

### textContent
Sadece metin içeriği; HTML etiketleri yorumlanmaz. Güvenlidir.

```javascript
div.textContent = '<script>alert("xss")</script>';  // Script çalışmaz!
console.log(div.textContent);  // Metin olarak görünür
```

### innerText
Görünen metni döndürür (CSS ile gizlenmiş içeriği hariç tutar). `textContent`'den yavaştır.

```javascript
div.innerText = 'Sadece düz metin';
```

💡 **İpucu:** Kullanıcı girişi eklerken `innerHTML` kullanmayın. `textContent` veya güvenli sanitizasyon kütüphaneleri kullanın.

---

## Element Nitelikleri: getAttribute, setAttribute, removeAttribute

HTML özniteliklerini (attributes) okumak ve değiştirmek için:

```javascript
const resim = document.querySelector('img');

// Okuma
const src = resim.getAttribute('src');
const alt = resim.getAttribute('alt');

// Yazma
resim.setAttribute('alt', 'Yeni açıklama');
resim.setAttribute('data-id', '123');

// Silme
resim.removeAttribute('title');
```

### data-* Nitelikleri

Özel veri tutmak için `data-` önekli nitelikler kullanılır:

```html
<div data-user-id="42" data-role="admin">Kullanıcı</div>
```

```javascript
const div = document.querySelector('div');
// dataset ile erişim (camelCase)
console.log(div.dataset.userId);   // "42"
console.log(div.dataset.role);     // "admin"

div.dataset.yeniOzellik = 'deger';
```

---

## CSS Manipülasyonu: style ve classList

### Inline Style

```javascript
const kutu = document.getElementById('kutu');
kutu.style.backgroundColor = 'blue';
kutu.style.color = 'white';
kutu.style.fontSize = '20px';
kutu.style.display = 'none';  // Gizle
```

⚠️ **Dikkat:** CSS'de `background-color`, JavaScript'te `backgroundColor` (camelCase).

### classList

Sınıf ekleme, çıkarma ve kontrol:

```javascript
const element = document.querySelector('.mevcut');

// Ekleme
element.classList.add('yeni-sinif');
element.classList.add('sinif1', 'sinif2');

// Çıkarma
element.classList.remove('eski-sinif');

// Toggle (varsa çıkar, yoksa ekle)
element.classList.toggle('aktif');

// Kontrol
if (element.classList.contains('aktif')) {
  console.log('Element aktif');
}

// Değiştir (replace)
element.classList.replace('eski', 'yeni');
```

💡 **İpucu:** Stil değişiklikleri için CSS sınıfları kullanmak, inline style'dan daha temiz ve bakımı kolaydır.

---

## Element Oluşturma: createElement, appendChild, insertBefore

### Yeni Element Oluşturma

```javascript
// Element oluştur
const yeniParagraf = document.createElement('p');
yeniParagraf.textContent = 'Ben yeni bir paragrafım!';
yeniParagraf.className = 'vurgulu';

// DOM'a ekleme
document.body.appendChild(yeniParagraf);
```

### insertBefore

Belirli bir öğenin önüne ekleme:

```javascript
const ana = document.getElementById('ana');
const yeniDiv = document.createElement('div');
yeniDiv.textContent = 'En üstte';

const ilkCocuk = ana.firstElementChild;
ana.insertBefore(yeniDiv, ilkCocuk);  // ilkCocuk'tan önce
```

### append ve prepend (Modern)

```javascript
ana.append(yeniDiv);   // Sona ekle (birden fazla argüman alabilir)
ana.prepend(yeniDiv);  // Başa ekle
ana.before(yeniDiv);   // Elementin kendisinden önce (kardeş)
ana.after(yeniDiv);    // Elementin kendisinden sonra (kardeş)
```

---

## Element Silme: removeChild ve remove()

```javascript
const ana = document.getElementById('liste');
const silinecek = document.getElementById('oge-3');

// removeChild - üst öğeden çıkarır
ana.removeChild(silinecek);

// remove() - modern, doğrudan siler
silinecek.remove();  // Kendini DOM'dan kaldırır
```

---

## Event Listener: addEventListener ve removeEventListener

Kullanıcı etkileşimlerini dinlemek için:

```javascript
const buton = document.getElementById('tiklama');

function tiklandi() {
  console.log('Butona tıklandı!');
}

// Listener ekleme
buton.addEventListener('click', tiklandi);

// Listener kaldırma (aynı fonksiyon referansı gerekli)
buton.removeEventListener('click', tiklandi);
```

⚠️ **Dikkat:** `removeEventListener` için aynı fonksiyon referansını kullanmalısınız. Anonim fonksiyon kaldırılamaz.

---

## Event Nesnesi ve Özellikleri

Event handler'a otomatik geçen event nesnesi:

```javascript
buton.addEventListener('click', function(event) {
  console.log(event.type);      // 'click'
  console.log(event.target);    // Tıklanan element
  console.log(event.currentTarget);  // Listener'ın bağlı olduğu element
  console.log(event.clientX, event.clientY);  // Fare konumu
});
```

---

## Yaygın Event'ler

| Event | Açıklama |
|-------|----------|
| `click` | Tıklama |
| `dblclick` | Çift tıklama |
| `submit` | Form gönderimi |
| `keydown` | Tuşa basma |
| `keyup` | Tuş bırakma |
| `change` | Input değeri değiştiğinde (blur sonrası) |
| `input` | Her karakter girişinde |
| `load` | Sayfa/resim yüklendiğinde |
| `DOMContentLoaded` | DOM hazır (resimler beklenmeden) |
| `focus` / `blur` | Odaklanma / odak kaybı |
| `mouseenter` / `mouseleave` | Fare giriş / çıkış |

```javascript
// Form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Form gönderildi');
});

// DOM hazır olduğunda
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM hazır!');
});

// Input değişikliği
input.addEventListener('input', (e) => {
  console.log('Değer:', e.target.value);
});
```

---

## Event Bubbling ve Capturing

**Bubbling**: Event içten dışa (child → parent) yayılır (varsayılan).

**Capturing**: Event dıştan içe (parent → child) yayılır.

```javascript
// useCapture: true → capturing fazı
element.addEventListener('click', handler, true);

// useCapture: false (varsayılan) → bubbling fazı
element.addEventListener('click', handler, false);
```

---

## Event Delegation

Üst elementte tek listener ile tüm alt öğeleri dinleme:

```html
<ul id="liste">
  <li>Öğe 1</li>
  <li>Öğe 2</li>
  <li>Öğe 3</li>
</ul>
```

```javascript
document.getElementById('liste').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    console.log('Tıklanan:', e.target.textContent);
  }
});
```

💡 **İpucu:** Dinamik eklenen öğeler için event delegation idealdir — her yeni öğe için ayrı listener gerekmez.

---

## preventDefault ve stopPropagation

```javascript
link.addEventListener('click', (e) => {
  e.preventDefault();  // Linkin varsayılan davranışını engelle
});

div.addEventListener('click', (e) => {
  e.stopPropagation();  // Event'in üst öğelere yayılmasını durdur
});
```

---

## Gerçek Dünya Örnekleri

### Basit TODO Listesi

```html
<div>
  <input type="text" id="gorev-input" placeholder="Yeni görev">
  <button id="ekle">Ekle</button>
  <ul id="gorev-listesi"></ul>
</div>
```

```javascript
const input = document.getElementById('gorev-input');
const ekleBtn = document.getElementById('ekle');
const liste = document.getElementById('gorev-listesi');

ekleBtn.addEventListener('click', () => {
  const metin = input.value.trim();
  if (!metin) return;

  const li = document.createElement('li');
  li.textContent = metin;
  li.addEventListener('click', () => li.classList.toggle('tamamlandi'));

  liste.appendChild(li);
  input.value = '';
});
```

### Basit Form Validasyonu

```javascript
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.querySelector('[type="email"]').value;
  const hata = document.getElementById('hata');

  if (!email.includes('@')) {
    hata.textContent = 'Geçerli bir e-posta girin.';
    hata.style.display = 'block';
  } else {
    hata.style.display = 'none';
    form.submit();
  }
});
```

---

## 📝 Özet

Bu derste öğrendiklerimiz:

- **DOM**, HTML'in JavaScript ile erişilebilir ağaç yapısıdır
- Element seçimi: `getElementById`, `querySelector`, `querySelectorAll`
- İçerik: `innerHTML` (riskli), `textContent` (güvenli), `innerText`
- Nitelikler: `getAttribute`, `setAttribute`, `removeAttribute`, `dataset`
- CSS: `style` (inline), `classList` (sınıflar)
- Element işlemleri: `createElement`, `appendChild`, `insertBefore`, `remove`
- **addEventListener** ile event dinleme; **removeEventListener** ile kaldırma
- **Event delegation** dinamik içerik için kullanışlıdır
- **preventDefault** varsayılan davranışı, **stopPropagation** event yayılımını durdurur

---

**Sonraki Ders:** Asenkron JavaScript — callback, Promise, async/await ve fetch API.
