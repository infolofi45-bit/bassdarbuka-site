BASSDARBUKA — SİTE PAKETİ
==========================

İÇİNDEKİLER
- index.html      → Ana site
- dj.html          → Her DJ'nin tıklanınca açılan tekil profil sayfası
- admin.html       → İçerik yönetim paneli (metin, DJ kadrosu, fotoğraf düzenleme)
- content.json     → Sitedeki TÜM metin/fiyat/DJ verisi (admin panel bunu düzenler)
- style.css        → Ana site tasarımı
- admin.css        → Yönetim paneli tasarımı
- shared.js        → index.html, dj.html, admin.html'in ortak kullandığı yardımcı kod
- main.js          → Ana sitenin içerik yükleme mantığı
- dj.js            → DJ profil sayfasının mantığı
- admin.js         → Yönetim panelinin mantığı

1) YAYINLAMA
Bu 7 dosyayı OLDUĞU GİBİ (aynı klasörde, isimleri değiştirmeden) herhangi bir
web hosting hesabına yükleyin (cPanel Dosya Yöneticisi, FTP, Netlify, GitHub
Pages vb.). Ayrı bir veritabanı veya sunucu kodu gerekmez — tamamen statik
bir sitedir.

2) İÇERİĞİ DÜZENLEME (kod bilmeden)
- Tarayıcıdan siteniz-adresiniz.com/admin.html adresini açın.
- Metinleri, fiyatları, DJ kadrosunu değiştirin.
- "Değişiklikleri İndir" butonuna basın → yeni bir content.json iner.
- Bu dosyayı hosting'inizdeki eski content.json'un ÜZERİNE yükleyin.
- Sayfayı yenileyin, değişiklikler canlıdır.

Not: admin.html herkese açık bir adrestir, sadece link paylaşılmadığı sürece
kimse bulamaz; yine de hosting sağlayıcınızın "dizin/sayfa şifreleme"
(ör. cPanel'de "Password Protect Directories") özelliğiyle bu sayfaya ekstra
bir şifre katmanı eklemenizi öneririm.

3) DOĞRUDAN DOSYAYI DÜZENLEMEK İSTERSENİZ
content.json herhangi bir metin editörüyle de açılabilir; her hizmetin adı,
fiyatı ve açıklaması, her DJ'nin sahne adı/unvan/tanıtımı ve iletişim
bilgileri bu dosyada düz JSON olarak durur.

4) DJ KADROSU VE PROFİL SAYFALARI
9 sanatçı (F.R.K.N-26, ISOTTO, Seyido, İrem, Doğa, Özge, Nurkan, Osman, Yaprak)
kadroya eklendi. Ana sayfadaki her DJ kartına tıklayınca o sanatçının kendi
profil sayfası (dj.html) açılır: fotoğraf, unvan, tanıtım yazısı ve varsa
sahne fotoğrafları galerisi gösterilir.

FOTOĞRAF EKLEME
- Hosting'inize (reponuza) bir "images" klasörü oluşturup DJ fotoğraflarını
  buraya yükleyin (ör. images/seyido.jpg).
- admin.html içinde ilgili DJ'nin "Profil fotoğrafı" kutusuna bu yolu yazın:
  images/seyido.jpg
- Aynı şekilde "Galeri görselleri" kutusuna, her satıra bir görsel yolu
  yazarak birden fazla sahne fotoğrafı ekleyebilirsiniz.
- Fotoğraf eklenmemiş bir DJ'de, kartta ve profil sayfasında otomatik olarak
  sahne adının baş harfleri (ör. "SD") marka renginde gösterilir.

Not: Bir DJ'nin sahne adını değiştirirseniz, o kişinin profil sayfası linki
(dj.html?slug=...) de otomatik olarak yeniden oluşur. Aynı linki paylaştıysanız
isim değişikliğinden sonra eski link çalışmayabilir.

5) FİYATLARI GÖSTER / GİZLE
Şu an sitede fiyatlar GİZLİ — hizmetler bölümünde sadece hizmet adı ve
açıklaması görünüyor. admin.html → "Hizmetler ve Fiyatlar" panelindeki
"Fiyatları sitede göster" kutucuğunu işaretleyip content.json'u indirip
yeniden yüklerseniz fiyatlar tekrar görünür hale gelir. Fiyat verileri
sistemde saklı kalmaya devam eder, sadece görünürlüğü kapatılmıştır.

6) İLETİŞİM/WHATSAPP
Header, hero ve CTA bölümlerindeki "Teklif Al" butonları content.json'daki
telefon1 numarasına göre otomatik WhatsApp linki oluşturur. Teklif formu da
doldurulduğunda WhatsApp'a yönlendirir — form verisi hiçbir yerde saklanmaz.

7) SONRAKİ ADIMLAR (opsiyonel)
- DJ'lerin gerçek fotoğrafları ve sahne görselleri eklendikçe kadro
  görsel olarak da tamamlanmış olur.
- Google Haritalar, Instagram beslemesi veya online rezervasyon takvimi gibi
  ek entegrasyonlar istenirse ayrıca eklenebilir.
