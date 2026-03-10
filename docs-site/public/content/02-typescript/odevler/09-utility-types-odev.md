# Ders 9 - Utility Types Ödevleri

Bu ödev seti Partial, Required, Pick, Omit, Record, Exclude, Extract, ReturnType ve pratik kullanım üzerinedir.

---

## Egzersiz 1: Partial
**Zorluk:** 🟢 Kolay

`Kullanici` tipi: `{ id: number; isim: string; email: string }`.  
`guncelle(id: number, guncellemeler: Partial<Kullanici>)` fonksiyonu. Sadece verilen alanlar güncellensin; tüm alanlar zorunlu olmasın.

**Beklenen:** `guncelle(1, { isim: "Yeni İsim" })` geçerli; `email` vermek zorunlu değil.

---

## Egzersiz 2: Required
**Zorluk:** 🟢 Kolay

`OpsiyonelAyarlar` tipi: `{ tema?: string; dil?: string }`.  
`Required<OpsiyonelAyarlar>` ile tüm alanları zorunlu yapın. Bu tipi kullanan bir nesne oluşturun.

**Beklenen:** `tema` ve `dil` artık zorunlu.

---

## Egzersiz 3: Pick ve Omit
**Zorluk:** 🟡 Orta

`Urun` tipi: `{ id: number; ad: string; fiyat: number; kategori: string }`.  
`Pick<Urun, "id" | "ad">` ile sadece id ve ad alanlarını alan `UrunOzeti` oluşturun.  
`Omit<Urun, "fiyat">` ile fiyat hariç `UrunFiyatsiz` oluşturun.

**Beklenen:** Seçili alanlardan yeni tipler türetme.

---

## Egzersiz 4: Record
**Zorluk:** 🟢 Kolay

`UlkeKodlari` tipi: `Record<"TR" | "DE" | "FR", string>`. Her ülke kodu için ülke adı.  
`Record<string, number>` ile string anahtarlı, number değerli sözlük tipi oluşturun.

**Beklenen:** Dinamik anahtar-değer yapıları için tip güvenliği.

---

## Egzersiz 5: Exclude ve Extract
**Zorluk:** 🟡 Orta

`TumDurumlar = "aktif" | "pasif" | "silindi" | "beklemede"`.  
`Exclude<TumDurumlar, "silindi">` — silindi hariç durumlar.  
`Extract<TumDurumlar, "aktif" | "pasif">` — sadece bu ikisi.

Bu tipleri kullanan fonksiyon parametreleri yazın.

---

## Egzersiz 6: ReturnType
**Zorluk:** 🟡 Orta

`getKullanici(): Promise<{ id: number; isim: string }>` fonksiyonu tanımlayın (implement etmeyin).  
`ReturnType<typeof getKullanici>` — `Promise<...>` döner.  
`Awaited<ReturnType<typeof getKullanici>>` — Promise çözüldüğünde dönen tip.

**Beklenen:** Fonksiyonun dönüş tipini otomatik çıkarma.

---

## Egzersiz 7: Form State Yönetimi
**Zorluk:** 🔴 Zor

`FormAlanlari` = `{ email: string; sifre: string; onay: boolean }`.  
`FormHatalari` = `Partial<Record<keyof FormAlanlari, string>>` — her alan için opsiyonel hata mesajı.

`formDogrula(form: FormAlanlari): FormHatalari` fonksiyonu yazın; geçersiz alanlar için hata mesajı dönsün.

💡 **İpucu:** `keyof FormAlanlari` ile tüm alan isimlerini elde edebilirsiniz.

---

## Egzersiz 8: Kendi Utility Type'ını Yaz
**Zorluk:** 🔴 Zor

`Nullable<T>` — T'nin tüm property'lerini `T | null` yapan bir tip. Örn. `Nullable<{ a: number }>` → `{ a: number | null }`.

`DeepPartial<T>` benzeri (rekansif optional) yazmak zor olabilir; en azından basit bir `Nullable` deneyin.

---

## Bonus: Parameters Utility
**Zorluk:** 🟡 Orta

`Parameters<typeof setTimeout>` ile `setTimeout`'un parametre tiplerini inceleyin. Kendi fonksiyonunuz için `Parameters` kullanarak parametre tipini çıkarın ve bir wrapper fonksiyonda kullanın.

---
