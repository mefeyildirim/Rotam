# ROTAM - Kişisel Seyahat ve Gezi Günlüğü

BPR121 Web Tasarımı dersi dönem projesi olarak geliştirilen **ROTAM**; gezilen şehirleri, gezi notlarını, gezilecek yerleri ve fotoğrafları tek bir yerde saklamayı, şehre göre filtrelemeyi ve yönetmeyi sağlayan kişisel bir gezi günlüğü web sitesidir.

## Canlı Site
- **Web Adresi:** https://mefeyildirim.github.io/Rotam/
- **GitHub Deposu:** https://github.com/mefeyildirim/Rotam

## Özellikler
- **Gezi Ekleme:** Yeni gezi kaydı oluştururken başlık, şehir, tarih, gezilecek yerler ve notlar eklenebilir.
- **Fotoğraf Yükleme:** Yeni gezi ekleme formunda cihazdan görsel seçilebilir (`FileReader` ile Base64 olarak saklanır, en fazla 2 MB; görsel seçilmezse varsayılan görsel atanır).
- **Düzenleme ve Silme:** Kayıtlı geziler `id` parametresi üzerinden düzenlenebilir (mevcut fotoğraf korunur) ve onay kutusuyla silinebilir.
- **Şehre Göre Filtreleme:** Ana sayfadaki açılır liste, eklenen şehirlere göre dinamik olarak güncellenir ve kartları anlık filtreler.
- **Kalıcı Hafıza (`localStorage`):** İlk açılışta İstanbul ve Nevşehir örnek kayıtları yüklenir; eklenen, düzenlenen ve silinen tüm veriler tarayıcı hafızasında saklanır.
- **Form Doğrulama:** Başlık, şehir, geçerli tarih ve en az 10 karakterlik gezi notu kontrolü yapılır; iletişim formunda ad soyad, e-posta formatı ve mesaj alanları doğrulanır.
- **Responsive Tasarım:** CSS Flexbox, Grid ve `@media` kurallarıyla bilgisayar ve mobil ekranlara uyum sağlar.

## Sayfalar ve Dosya Yapısı
- `index.html` / `main.css`: Ana sayfa, gezi kartları, şehre göre filtreleme ve silme işlemi
- `gezi-ekle.html` / `gezi-ekle.css`: Fotoğraf destekli ve doğrulamalı yeni gezi ekleme formu
- `gezi-düzenle.html` / `gezi-düzenle.css`: Seçilen gezi kaydını güncelleme formu
- `gezi-detay.html` / `gezi-detay.css`: Gezilecek yerler listesi ve detaylı not görünümü
- `Profil.html` / `profil.css`: Proje tanıtımı ve doğrulamalı iletişim formu
- `script.js`: `localStorage` yönetimi, `FileReader` fotoğraf okuma, DOM filtreleme, silme/düzenleme ve form doğrulama kodları
- `img/`: Örnek gezi görselleri (`istanbul.jpg`, `kapadokya.jpg`)

## Kullanılan Teknolojiler
- HTML5 (Semantik etiketler)
- CSS3 (Sayfalara özel harici stil dosyaları, Flexbox, Grid, Media Queries)
- JavaScript (DOM manipülasyonu, `localStorage`, `FileReader`, `URLSearchParams`)

## Nasıl Çalıştırılır?
1. Depoyu bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone [https://github.com/mefeyildirim/Rotam.git](https://github.com/mefeyildirim/Rotam.git)
