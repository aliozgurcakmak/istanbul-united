# İstanbul United — Yayın Adayı v1.1

Üç Efsane. Tek Şehir. Işık Üniversitesi MISY2213 Web Design and Programming final projesi.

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
- `index.html`: semantic HTML, navigasyon, tüm site bölümleri.
- `style.css`: responsive tasarım, oyun sahası, renkler, CSS animasyonları.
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
Özgür — proje yönetimi, ana sayfa, harita, GitHub ve entegrasyon.
Yiğit — tasarım, HTML, GS Wordle.
Görkem — tarihî mekânlar, CSS, BJK Wordle.
Beyza — UI/UX, mini oyun tasarımı.
Doğu — tarihsel hikâyeler, JS, FB Wordle.

Bu liste planlanan görev dağılımıdır; gerçek katkıların ekip tarafından doğrulanması gerekir.

## Yayın ve teslim öncesi zorunlu kontrol
- [ ] Öğretim elemanının AI kullanım koşullarını teyit et; AI destekli kod ve metinleri ekipçe incele ve anla.
- [ ] Özellikle stadyum fotoğraflarının ekip tarafından çekildiğini ve tüm medya/logoların yayın iznini doğrula; izin yoksa değiştir veya kaldır.
- [ ] Beşiktaş Çarşı/Kartal Heykeli görselini ekle (şu anda metinle gösterilir). `script.js` içinde id 15 için `image: 'besiktas/kartal-heykeli.webp'` yaz.
- [ ] Papazın Çayırı ve güncel FB stadyumu aynı tarihsel çevreyle ilişkilidir. Beş ayrı fiziksel konum zorunlu ise birini, örneğin Moda kuruluş semti ile değiştir; gerçek fotoğraf ve kaynak ekle.
- [ ] Tarihsel kaynakları ve fotoğraf açıklamalarını ekipçe doğrula; dış bağlantıların tamamı bu sürümde tek tek ağ üzerinden test edilmemiştir.
- [ ] GitHub Pages üzerinde gerçek yayın bağlantısını ve `localStorage` kalıcılığını test et.

Yapay zekâ desteği kullanılmıştır. Site bağımsız öğrenci projesidir, kulüplerin resmî sitesi değildir.

## v1.1 içerik ve marka düzenlemesi
Site yalnızca futbol tarihi, stadyumlar, şehir kültürü ve oyunlar üzerine odaklanır. Önceki ortak hikâye ve üç quiz sorusu bu kapsama uygun biçimde değiştirilmiştir. Yeni amblem navigasyonda, footer’da, ortak hikâyede ve tarayıcı sekmesinde kullanılır (`images/logos/istanbul-united.webp`).
