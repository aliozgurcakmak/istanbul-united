# İstanbul United — v2.0 · Çok sayfalı sürüm

İstanbul futbol kültürü, tarih ve oyunlar. Işık Üniversitesi MISY2213 Web Design and Programming final projesi.

## Yerel kullanım
ZIP dosyasını çıkartın ve `index.html` dosyasını Chrome veya Edge ile açın.
HTML, CSS ve Vanilla JavaScript dışında bir çalışma zamanı, paket, API anahtarı veya backend gerekmez.
Gerçek tarayıcı depolamasını denemek için VS Code Live Server gibi yerel bir HTTP sunucusu kullanılabilir; bu, projenin bağımlılığı değildir.

## GitHub Pages
1. Görsel hakları, AI kullanım izni ve ekip katkılarını teyit edin (aşağıdaki kontrol listesi).
2. GitHub'da `istanbul-united` adlı bir repository oluşturun. Ücretsiz GitHub Pages için public repository kullanın.
3. ZIP'in içindeki dosya ve klasörleri repo köküne yükleyin. `index.html`, `style.css`, `script.js`, `images/` ve `.nojekyll` aynı seviyede olmalıdır.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch.
5. Branch: `main`, Folder: `/(root)` → Save.
6. Pages ekranında GitHub'ın verdiği bağlantıyı açın. Beklenen adres biçimi: `https://KULLANICI-ADI.github.io/istanbul-united/`.
7. Gerçek yayın adresinde görselleri, haritayı, üç Wordle oyununu, Kör 11'i, quiz'i ve yenileme sonrası skorları kontrol edin.

Resmî rehber: https://docs.github.com/en/pages/quickstart

## Dosya yapısı
- `index.html`: ana sayfa. Diğer 15 HTML dosyası kendi içeriklerini taşır; ortak stil ve JavaScript kullanılır.
- `style.css`: responsive tasarım, oyun sahası, renkler, oyun geri bildirim animasyonları.
- `script.js`: harita, bağımsız Wordle oyunları, skorlar, Kör 11, quiz, hikâyeler, mobil menü.
- `images/`: yerel görseller. İnternet bağlantısı gerektirmez.
- `SOURCES.md`: kaynak bağlantıları ve görsel envanteri.
- `TEST.md`: gerçekleştirilen testler ve kapsamı.
- `.nojekyll`: statik dosyaların Jekyll işlemesi olmadan sunulması.

## Oyun kuralları ve teknik sınırlar
- Wordle: 3 kulüp, 10'ar kelime, 6 deneme, 100–50 puan. Tam Türkçe sözlük yok; beş harfli girdiler kontrol edilir.
- Kör 11: 57 futbolculuk sabit seçki, 4-3-3'e uygun dengeli ve rastgele açılan deste, 110 azami puan. Zar görseldir. Mevkiler sadeleştirilmiştir.
- Quiz: 40 sorudan dengeli dağılımla 15 soru, her doğru 10 puan.
- Skorlar: `localStorage`, sadece aynı tarayıcı; gerçek zamanlı ortak liderlik tablosu değildir.
- Harita: 15 tarihsel kayıt, yaklaşık işaretçiler ve mobil gruplama. GPS haritası değildir.

## Ekip ve katkılar
Ali Özgür Çakmak — proje yönetimi, ana sayfa, harita, HTML, CSS, JavaScript, GitHub ve entegrasyon.
Yiğit Yücekurt — görsel tasarım, HTML desteği, GS Wordle.
Görkem Kılıçarslan — tarihî mekânlar, görsel içerik, CSS desteği, BJK Wordle.
Beyza Alıcı — UI/UX, kullanılabilirlik incelemesi, mini oyun tasarımı.
İlke Doğu Kaynak — tarihsel hikâyeler, JavaScript desteği, FB Wordle.

Bu liste planlanan görev dağılımıdır; gerçek katkıların ekip tarafından doğrulanması gerekir.

## Yayın ve teslim öncesi zorunlu kontrol
- [ ] Öğretim elemanının AI kullanım koşullarını teyit et; AI destekli kod ve metinleri ekipçe incele ve anla.
- [ ] Özellikle stadyum fotoğraflarının ekip tarafından çekildiğini ve tüm medya/logoların yayın iznini doğrula; izin yoksa değiştir veya kaldır.
- [x] Kartal Heykeli görseli eklendi (İskele Meydanı; önceki Köyiçi durağı yerine). Kaynak ve lisans: SOURCES.md.
- [ ] Papazın Çayırı ve güncel FB stadyumu aynı tarihsel çevreyle ilişkilidir. Beş ayrı fiziksel konum zorunlu ise birini, örneğin Moda kuruluş semti ile değiştir; gerçek fotoğraf ve kaynak ekle.
- [ ] Tarihsel kaynakları ve fotoğraf açıklamalarını ekipçe doğrula; dış bağlantıların tamamı bu sürümde tek tek ağ üzerinden test edilmemiştir.
- [ ] GitHub Pages üzerinde gerçek yayın bağlantısını ve `localStorage` kalıcılığını test et.

Yapay zekâ desteği kullanılmıştır. Site bağımsız öğrenci projesidir, kulüplerin resmî sitesi değildir.

## v1.1 içerik ve marka düzenlemesi
Site yalnızca futbol tarihi, stadyumlar, şehir kültürü ve oyunlar üzerine odaklanır. Önceki ortak hikâye ve üç quiz sorusu bu kapsama uygun biçimde değiştirilmiştir. Yeni amblem navigasyonda, footer’da, ortak hikâyede ve tarayıcı sekmesinde kullanılır (`images/logos/istanbul-united.webp`).

## v2.0 — Çok sayfalı yapı
- `index.html`: Ana sayfa
- `kulupler.html`: Kulüpler
- `galatasaray.html`: Galatasaray
- `fenerbahce.html`: Fenerbahçe
- `besiktas.html`: Beşiktaş
- `galeri.html`: Galeri
- `harita.html`: Harita
- `hikayeler.html`: Hikâyeler
- `oyunlar.html`: Oyunlar
- `gs-wordle.html`: GS Wordle
- `fb-wordle.html`: FB Wordle
- `bjk-wordle.html`: BJK Wordle
- `kor-11.html`: Kör 11
- `quiz.html`: Quiz
- `skorlar.html`: Skorlar
- `hakkimizda.html`: Hakkımızda

- [UI tasarım kararları](UI-TASARIM-KARARLARI.md)
- [Tam içerik envanteri](SITE-ICERIGI.md)
- Normal HTML bağlantıları; her sayfaya ayrı URL ve başlık. Wordle turu sessionStorage, ortak puanlar localStorage. Sade tipografi, daha az dekoratif animasyon, Türkçe menü. Telif ve gizlilik notları her sayfadan erişilebilir.

## v2.1 — Beyza'nın UI/UX revizyonları
- Koyu tema, navigasyon ve kulüp kimlikleri korundu; ana kulüp ve oyun butonları ortak altın tonunda.
- Ana sayfada lisanslı yüksek çözünürlüklü Boğaz fotoğrafı ve kaynak kredisi; yüklenemezse yerel görsel.
- Üç Wordle sayfasında sürekli görünür renk rehberi. Oyun tahtası bir kez kurulur, harf girişlerinde sadece aktif satır güncellenir. Taslak kayıtları 180 ms gecikmeyle yapılır.
- Haritada %100–%400 zoom, 50 yüzde puanlık adımlar, sıfırlama, doğal dokunmatik kaydırma ve fareyle sürükleme. Şematik koordinatlar korunur.

## Görsel güncellemesi — 12 Aralık 2026
Ana sayfadaki harici Boğaz fotoğrafı ve haritadaki Galatasaray Adası fotoğrafı kullanıcı tarafından gönderilen yeni görsellerle değiştirildi. Her iki fotoğraf da yerel WebP dosyasıdır. Ana sayfada köprünün görünür kalması için kırpma konumu ayarlandı. Fotoğrafçı ve kullanım izinleri teyit bekliyor.

## 15 Aralık 2026 — Metin ve kod düzenlemesi
Kulüp tarihçeleri, mekân açıklamaları, hikâye başlıkları ve oyun yönergeleri sadeleştirildi. Kod içindeki öğretici yorumlar kaldırıldı; fonksiyon adları, okunabilir girintiler ve oyun kuralları korundu. Yapay zekâ kullanım beyanı Hakkımızda sayfasında yer alır.
