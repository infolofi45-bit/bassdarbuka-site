BASSDARBUKA — SİTE PAKETİ
==========================

İÇİNDEKİLER
- index.html      → Ana site
- admin.html       → İçerik yönetim paneli (fiyat, metin, DJ kadrosu düzenleme)
- content.json     → Sitedeki TÜM metin/fiyat/DJ verisi (admin panel bunu düzenler)
- style.css        → Ana site tasarımı
- admin.css        → Yönetim paneli tasarımı
- main.js          → Ana sitenin içerik yükleme mantığı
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

4) DJ KADROSU HAKKINDA
Şu an F.R.K.N-26 ve ISOTTO (fiyat listenizde adı geçen iki premium DJ) gerçek
profille eklendi. Diğer 7 sanatçı için placeholder ("DJ 03"–"DJ 09") bırakıldı.
DJ'lerin gerçek sahne adı, uzmanlık alanı ve kısa tanıtım yazısını gönderdiğinizde
ya da admin panelden kendiniz girdiğinizde kadro tamamlanmış olur.

5) İLETİŞİM/WHATSAPP
Header, hero ve CTA bölümlerindeki "Teklif Al" butonları content.json'daki
telefon1 numarasına göre otomatik WhatsApp linki oluşturur. Teklif formu da
doldurulduğunda WhatsApp'a yönlendirir — form verisi hiçbir yerde saklanmaz.

6) SONRAKİ ADIMLAR (opsiyonel)
- Gerçek DJ/etkinlik fotoğrafları eklemek isterseniz görselleri hosting'e
  yükleyip content.json'a bir "foto" alanı eklenebilir (bu paket şu an
  fotoğrafsız, marka renklerinden oluşan avatarlarla tasarlandı).
- Google Haritalar, Instagram beslemesi veya online rezervasyon takvimi gibi
  ek entegrasyonlar istenirse ayrıca eklenebilir.
