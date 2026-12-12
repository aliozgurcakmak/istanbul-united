# Yayın adayı — Test raporu

12 Aralık 2026

## Gerçekleştirilen kontroller
- Node.js `--check`: JavaScript sözdizimi başarılı.
- Statik HTML: yinelenen ID bulunmadı; tüm sayfa içi bağlantı hedefleri mevcut.
- Statik varlık kontrolü: HTML/CSS ve harita verilerinde kontrol edilen yerel yollar mevcut.
- Chromium DOM testleri: 1280, 390 ve 320 piksel genişlikte üç kulüp filtresi, 15 mekân kartı, bilgi paneli, üç Wordle kazanma akışı, 11 kişilik kadro tamamlanması/sıfırlanması, 15 soruluk quiz ve mobil menü test edildi.
- 320 px genişlikte Kör 11 panelinin yatay taşması tespit edilip CSS ile giderildi. Tekrar testinde üç ekran genişliğinde yatay taşma veya JS istisnası gözlenmedi.
- Skorlar test ortamında localStorage taklidiyle çalıştırıldı.

## Kapsam sınırları
Ağ navigasyonu test ortamında engellendi; bu nedenle Chromium testleri HTML/CSS/JS'nin inline yerleştirildiği DOM üzerinde programatik tıklamalarla gerçekleştirildi. Gerçek HTTP yüklemesi, tarayıcı yeniden açılışıyla depolama kalıcılığı, tüm medya dosyalarının görsel yükleme testi ve GitHub Pages yayını doğrulanmadı. Safari/iOS gerçek cihaz testi ve tüm harici kaynakların tek tek erişim doğrulaması yapılmadı. Görsel lisansları ve ekip özgün fotoğraf koşulu açık konulardır.

## v1.1 kontrol notu
Marka ve futbol odaklı içerik düzenlemesi yapıldı. Önceki tarayıcı testi v1.0’a aittir; canlı v1.1 üzerinde mobil navigasyon, logo ve favicon ile oyun akışları tekrar kontrol edilmelidir.

## v2.0 statik kontroller
- 16 HTML sayfası, benzersiz sayfa içi ID'ler ve sayfa başına bir H1.
- HTML bağlantıları ve sayfa içi hedefler statik olarak kontrol edildi.
- JS sözdizimi, 40 quiz sorusu, 57 oyuncu, 10 hikâye ve 15 mekân sayısı kontrol edildi.
- Tarayıcıda v2.0 uçtan uca oyun, responsive, favicon ve gerçek storage testleri henüz gerçekleştirilmedi.

## v2.1 — Beyza'nın revizyonları
- Wordle kutuları ilk yüklemede oluşturulur; aktif satır güncellemesi ve mobil animasyon azaltımı eklendi. Gerçek cihazda performans ölçümü henüz yapılmadı.
- Harita zoom kontrolleri, merkez koruma ve fare sürükleme eklendi. Gerçek tarayıcıda kaydırma, işaretçi seçimi ve mobil test tekrarlanmalı.
- Lisanslı ana sayfa görseli uzak sunucudan yüklenir; başarısız olursa yerel görsel gösterilir. Canlı yayın yüklemesi henüz doğrulanmadı.
