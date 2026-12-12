# User Interface Designerımızın karar vermesi gerekenler — Beyza

**Proje:** İstanbul United · MISY2213  
**Sorumlu:** Beyza (UI/UX ve oyun tasarımı)  
**Teknik sınır:** HTML, CSS, Vanilla JavaScript. Harici framework, backend veya ücretli servis yok.  
**Amaç:** Üç kulübü eşit temsil eden, fotoğraf kalitesi yüksek, erişilebilir, sade ve sunumda açıklanabilir bir futbol arşivi ve oyun sitesi.

Her satır için **karar, kısa gerekçe ve uygulanacağı sayfa** yaz. Seçilen değerleri Özgür'e ilet. Fonksiyonların davranışını değiştirecek kararlar ekipçe onaylanmalı.

| # | Karar alanı | Beyza'nın belirleyeceği | Sınır / kontrol |
|---|---|---|---|
| 1 | Genel görsel kimlik | Editoryal futbol arşivi / modern spor sitesi / sade müze | Beyza seçmeli; üç kulübe eşit görsel ağırlık |
| 2 | Renkler | Arka plan, yüzey, metin, vurgu, kenarlık, üç kulüp rengi; HEX değerleri | WCAG AA kontrastını hedefle; skor ve Wordle anlamları yalnız renge bağlı olmasın |
| 3 | Logo | Header boyutu, siyah/beyaz zemin, kelime markası, footer konumu; favicon kırpması | Gönderilen amblem korunmalı; kullanım izni doğrulanmalı |
| 4 | Tipografi | Başlık ve metin fontu, H1–H3 boyutları, satır yüksekliği, kalınlık | Türkçe karakter ve mobil okunabilirlik; dış font bağımlılığı şart değil |
| 5 | Izgara ve boşluk | Maksimum genişlik, 4/8 px boşluk ölçeği, kart kenar yarıçapı, sütun sayısı | 320 px mobil, 768 px tablet, 1280 px masaüstü |
| 6 | Menü | Sıralama, aktif sayfa vurgusu, hamburger görünümü, üst menü sabitliği | Normal HTML bağlantıları; en çok 8 ana menü öğesi |
| 7 | Ana sayfa | Görsel kırpma, metin-görsel yerleşimi, ana buton, kısayollar | Kısa, net; bütün siteyi tek sayfaya yığma |
| 8 | Kulüp liste sayfası | Kart yapısı, logo, kuruluş yılı, fotoğraf, bağlantı | Üç kulübe aynı boyut ve aynı hiyerarşi |
| 9 | Kulüp detayları | Stadyum fotoğrafının yeri, zaman çizelgesi, galeri ve harita bağlantısı | Üç kulüpte aynı şablon |
| 10 | Fotoğraf galerisi | Dış cephe/iç mekân/kutlama sırası, kırpma, oran, altyazı, fotoğraf kredisi | Orijinal fotoğrafı bozma; hak sahipliğini belirt |
| 11 | Harita | İşaretçi boyutu, renk/etiket, filtreler, detay paneli ve mobil liste | Harita şematik; konumlar yaklaşık; kart alternatifi korunmalı |
| 12 | Hikâyeler | Kart mı editoryal liste mi; başlık, tarih, kategori, kaynak, açılır metin | Hikâyeler ile kaynaklar net ayrılmalı |
| 13 | Oyunlar menüsü | Beş oyun kartının sıralaması, ikonları, açıklamaları | Kör 11, Quiz, üç Wordle ayrı sayfalarda |
| 14 | Wordle | Kutu boyutu, yeşil/sarı/gri, klavye düzeni, kural paneli, sonuç, tekrar oyna | 6×5; Türkçe klavye; renk dışı erişilebilir açıklamalar |
| 15 | Kör 11 | Saha ölçüsü, formasyon, oyuncu kartı, zar, pozisyon etiketleri, puan paneli | 4-3-3; seçilen oyuncular kilitli; mobilde taşma olmasın |
| 16 | Quiz | Soru alanı, seçenekler, doğru/yanlış, ilerleme ve sonuç ekranı | 15 soru; doğru başına 10 puan |
| 17 | Skorlar | Sıralama biçimi, bar grafik, sıfırlama ve onay | Global sıralama iddiası yok; yerel veri |
| 18 | Ekip ve telif | İsim/rol kartları, kaynak listesi, görsel izin notları, AI beyanı, gizlilik ve footer | © 2026; üçüncü taraf haklarını sahiplenme |
| 19 | Etkileşim halleri | Normal, hover, focus, active, disabled, error, success, empty | Önemli işlemlerde görünür geri bildirim |
| 20 | Hareket | Zar ve Wordle animasyon süreleri, geçişler | Dekoratif scroll efektleri kapalı; reduced motion korunmalı |
| 21 | Erişilebilirlik | Kontrast, klavye, odak halkası, dokunma alanı, alternatif metin | 44 px hedef; hiçbir işlev sadece hover ile çalışmamalı |
| 22 | Mobil ve tablet | 320/390/768 px kırılımlar; menü, oyun sahası ve klavye | Yatay taşma ve küçük yazı olmasın |
| 23 | Metin dili | Türkçe başlıklar, buton ifadeleri, hitap ve hata mesajları | Jenerik sloganları ve gereksiz İngilizce etiketleri azalt |
| 24 | Teslim kriteri | Her sayfanın masaüstü ve mobil taslağı; renk/font/boşluk tokenları | Kararları gerekçesiyle Özgür'e ilet |

## Beklenen teslim
- [ ] Genel tasarım yönü ve 3–5 örnek referans.
- [ ] Renk paleti (HEX), font ve boyut tablosu, boşluk ve kenar yarıçapları.
- [ ] Ana sayfa, kulüpler, kulüp detay, galeri, harita, hikâyeler, oyunlar, Wordle, Kör 11, quiz, skorlar ve hakkımızda için taslaklar. Üç kulüp ve üç Wordle aynı bileşen şablonunu paylaşabilir.
- [ ] 390 px mobil ve 1280 px masaüstü örnekleri; 320 px kontrolü.
- [ ] Bileşen durumları ve HCI gerekçeleri.
- [ ] Ekip içi onay ve uygulanabilir revizyon listesi.

## Değişmemesi gerekenler
Türkçe içerik, futbol odaklı tarafsız anlatı, her kulübe eşit yer, 15 tarihsel durak, 3 Wordle, Kör 11, quiz, yerel skor, görsel/telif ve AI kullanım beyanları. Görsellerin sahipliği ve kullanım hakları henüz doğrulanmamıştır.
