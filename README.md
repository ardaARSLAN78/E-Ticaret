# Kobi CMS - Profesyonel Anahtar Teslim E-Ticaret & Ajans CMS Platformu

Müşterilerinizin sıfır teknik bilgi ve kodlama ihtiyacı olmadan kendi marka bilgilerini, ödeme altyapılarını (PayTR, iyzico, Havale/EFT, Kapıda Ödeme), kargo firmalarını (Yurtiçi, Aras, Sürat, DHL), pazaryeri entegrasyonlarını (Trendyol, Hepsiburada) tanımlayabileceği, varyantlı ürün yükleyip satış yapabileceği yeni nesil anahtar teslim e-ticaret yazılımı.

---

## 🚀 Hızlı Başlangıç (Kurulum ve Çalıştırma)

1. **Bağımlılıkları Yükleme:**
   ```bash
   npm install
   ```

2. **Veritabanı ve Hazır Demo Verilerini Yükleme:**
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

3. **Geliştirme Sunucusunu Başlatma:**
   ```bash
   npm run dev
   ```
   - **Vitrin (Mağaza):** `http://localhost:3000`
   - **Yönetim Paneli (Admin):** `http://localhost:3000/admin`

---

## 🌟 Öne Çıkan Özellikler & Modüller

### 1. 🛍️ Vitrin (Storefront - Referans Görsel 1 İle Uyumlu)
- **Modern Header & Dinamik Menü:** Anlık arama (autocomplete popup), kategori linkleri, sepet çekmecesi ve favoriler.
- **Hero Slider & Karşılama Alanı:** Yönetim panelinden dinamik yönetilen 16:9 ana slaytlar.
- **Split Hero ("Kumaştan yaşam alanına"):** Çift butonlu (CTA) ve görsel destekli tanıtım bölümü.
- **Güven Özellikleri (4'lü Kart Izgarası):** Hızlı Kargo, Kolay İade, Güvenli Ödeme, Destek.
- **Varyantlı Ürün Kartları:** Renk/Beden seçenekleri, anlık indirim rozetleri, hızlı sepete ekleme, favori butonu.
- **Detaylı Ürün Sayfası:** Çoklu görsel galerisi, varyant seçimine göre anlık değişen fiyat/stok, teknik özellik tablosu, müşteri yorumları ve onay mekanizması, doğrudan ürün linkli WhatsApp danışma butonu.
- **Sepet & Çok Adımlı Checkout (Ödeme):**
  - Adres ve Fatura bilgileri
  - Kargo şirketi seçimi (Yurtiçi, Aras, Sürat)
  - Ücretsiz kargo baremi (750 TL üzeri ücretsiz)
  - Kupon kodu motoru (`HOSGELDIN10`, `YAZ100` vb.)
  - Ödeme Yöntemleri: PayTR Sanal POS, iyzico 3D Secure, Havale/EFT (otomatik IBAN kopyalama ve %5 indirim avantajı), Kapıda Ödeme (+29.90 TL kapıda tahsilat).
- **Sipariş Takip & Kargo Sorgulama:** Sipariş no ile anlık durum ve kargo takip numarası sorgulama.
- **Kurumsal & CMS Sayfaları:** Hakkımızda, Neden Biz, SSS (Sıkça Sorulan Sorular akordiyonu), İletişim & Şubeler, Blog & Kumaş Rehberi, Çerez Politikası & KVKK.
- **WhatsApp Canlı Destek & Hızlı Arama Butonları:** Sağ altta sabit, tek tıkla sohbete başlayan iletişim araçları.

---

### 2. 🎛️ Yönetim Paneli (Admin CMS - Referans Görseller 2, 3, 4, 5 İle Uyumlu)

- **Gösterge Paneli (Dashboard):** 
  - Günlük, haftalık ve aylık ciro/sipariş grafikleri (Recharts ile dinamik).
  - Son siparişler tablosu ve kritik stok uyarıları.
- **İçerik Yönetimi (CMS):**
  - **Ana Sayfa Hero (Görsel 2):** Üst etiket, ana başlık, açıklama, buton metinleri & linkleri, görsel yükleme, Güven Özellikleri kartları tablosu.
  - **Slayt Yönetimi:** Ana sayfa banner slider yönetimi.
  - **Kurumsal & Bilgi Sayfaları:** Zengin metin editörlü dinamik sayfalar.
  - **Sıkça Sorulan Sorular (SSS):** Kategori bazlı SSS ekleme ve sıralama.
  - **Blog & Medya Merkezi:** Makale, görsel ve içerik kütüphanesi.
  - **Gelen Kutusu:** Siteden gönderilen iletişim formlarını okuma ve e-posta yanıtlama.
- **Mağaza Yönetimi (Store - Görsel 4):**
  - **Ürünler & Varyant Matrisi:** Sınırsız renk, beden, numara varyantı oluşturma; her varyanta özel stok ve ek fiyat tanımlama.
  - **Kategoriler:** Resimli kategori ve alt kategori ağacı.
  - **Siparişler:** Sipariş detay popup'ı, kargo takip kodu girme, sipariş durumunu "Kargoya Verildi" yapma, **Yazdırılabilir E-Arşiv Fatura ve Sevk İrsaliyesi**.
  - **Kuponlar:** Yüzdelik veya sabit tutarlı indirim kuponları tanımlama.
- **Entegrasyonlar (Görsel 3 & 5):**
  - **Pazaryeri - Trendyol (Görsel 5):** Satıcı ID, API Key, API Secret, Entegratör Adı, Test/Stage modu, Marka/Kargo/Sevkiyat Adres ID'leri, bağlantı testi simülasyonu, tek tıkla ürün aktarma ve sipariş çekme sekmeleri.
  - **Ödeme:** PayTR Sanal POS, iyzico Sandbox/Canlı, Havale/EFT (Banka hesap yöneticisi & IBAN tanımlama), Kapıda Ödeme komisyon ayarı.
  - **Kargo:** Yurtiçi, Aras, Sürat ve DHL eCommerce API entegrasyon ekranları.
- **Sistem & Ayarlar:**
  - **Modüller (Aç / Kapat):** Blog, Yorumlar, Kuponlar, Pazaryeri, Çeviri, WhatsApp butonunu tek tıkla aktif/pasif etme.
  - **Tema & Renk Özelleştirici:** Ana marka rengi (Primary Color), İkincil renk (Accent Color), Hazır tema paletleri ve canlı önizleme kutusu.
