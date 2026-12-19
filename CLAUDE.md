# Yıldız Akıncısı — çalışma notları

Bu depo (tiryakimurat5555-ton/demir-1919) ve Expo projesi (@murat5561/demir-1919) Murat'ın çocukları (5 ve 8 yaş) için
Android TV oyunu "Yıldız Akıncısı"nı barındırıyor (19 Aralık 2026'dan beri). Önceki oyunlar: Canavar Labirenti (18 Aralık,
Murat'ın isteğiyle tamamen silindi; git geçmişinde 85e962f), Aethelis (Bahtiyar'ın uzay oyunu; 8412a53 ve öncesi git
geçmişinde, "O oyunu her şeyiyle paketleyip Bahtiyar'a göndermiştik"). Depo adı ve Expo kısa adı değişmedi.

## Murat ile çalışma
- Murat'ın yalnızca iPhone'u var; kodu elle düzenleyemez. Bütün dosyaları ben yazar, depoya gönderirim.
  Asla "şu satırı değiştir" türü talimat verme. Kendisinin yapacağı adımlarda sayfanın doğrudan bağlantısını ver.
- Murat görme engellidir (VoiceOver kullanır); görsel tasarımı görüntüden değerlendiremez.
- Her şey Türkçe: arayüz, sesli anlatım, kod içi adlar ve yorumlar.
- Diğer projeler (kayip-okyanus, TaslarPro, Deneme/Galaktik İmparatorluk, meyve-oyunu) ayrıdır; onlara dokunma.
- Test edilmemiş bir özelliği çalışıyor diye sunma; televizyonda ancak Murat denediğinde doğrulanır.

## Televizyon ve yükleme
- Philips 50PUS8506/62, Android TV 11, IP 192.168.1.100 (değişebilir), ~2,7 GB RAM. iPhone'da iSH + android-tools.
  iSH kısa komutları: tvbaglan, tvkonus (TalkBack aç), tvsus (kapat), ytkapat. Çıktıyı panoya: `> /dev/clipboard`.
- APK: her main gönderiminde .github/workflows/tv-apk.yml (npm install → bun ile oyunu paketle → expo prebuild →
  gradlew assembleRelease, hata ayıklama anahtarıyla imzalı) → https://github.com/tiryakimurat5555-ton/demir-1919/releases/tag/tv-son
  sayfasına yildiz-akincisi.apk. Depo herkese açık: Actions ücretsiz; Expo derleme kredisi kullanılmaz.
- Yükleme (iSH): `curl -L -o /root/yildiz.apk https://github.com/tiryakimurat5555-ton/demir-1919/releases/download/tv-son/yildiz-akincisi.apk`,
  `tvbaglan`, `adb install -r /root/yildiz.apk`, başlatma `adb shell monkey -p com.murat5561.yildizakincisi 1`.
  Eski labirent: `adb uninstall com.murat5561.canavarlabirenti`.
- EAS Update kullanılmıyor.

## Yapı
- web-kaynak/oyun.js: oyunun tamamı (three.js r170 ile 3B; web-kaynak/three.module.min.js). web-kaynak/index.html: HUD ve menü.
- `sh araclar/derle.sh` → assets/web/oyun.js (bun, tek klasik betik; file:// üzerinde modül sorunu olmasın) + index.html.
  İş akışı da derlemeden önce çalıştırır. assets/web/ses/*.mp3: ElevenLabs sesleri (adlar oyun.js'deki SES_DOSYALARI ve
  MUZIKLER). Dosya yoksa oyun aynı adla kodla üretilen yedek sesi çalar (SENTEZ).
- plugins/tv.js: Leanback başlatıcı, android:banner (assets/simge/tv_afis.png), touchscreen/leanback required=false,
  assets/web → android/app/src/main/assets/web kopyası.
- App.js: WebView file:///android_asset/web/index.html. Geri tuşu → window.geri(); oyun {soyle, kes} → expo-speech tr-TR;
  {cik:true} uygulamayı kapatır.
- Paket com.murat5561.yildizakincisi, yatay ekran.

## Oyun
- Kamera geminin arkasında, dünya karşıdan akar (z eksi uzak). Gemi x ±8, y ±4,6. Otomatik ateş; güç kutuları: çift atış,
  yayılan atış (ikinci kutu güçlendirir), güdümlü füze, kalkan, ek can, bomba. Vurulunca silah bir kademe (geminin başlangıç silahına) düşer.
- 30 bölüm, 3 galaksi (BOLUMLER, BOLUM_SAYISI=30). 1. galaksi: 1 Göktaşı Kuşağı, 2 Buz Gezegeni Yörüngesi, 3 Uzaylı Kovanı,
  4 Ateş Bulutsusu, 5 Kara Delik, 6 Gemi Mezarlığı (duvar), 7 Elektrik Fırtınası (şimşek), 8 Kristal Kuşağı (duvar),
  9 Robot Fabrikası (duvar), 10 Galaksi Merkezi (hepsi). 2. galaksi (3.2): 11 Meteor Yağmuru, 12 Donmuş Ay, 13 Mantar Gezegeni,
  14 Volkan Ayı, 15 Solucan Deliği, 16 İstasyon Harabesi (duvar), 17 Plazma Kasırgası (şimşek), 18 Elmas Mağarası (duvar),
  19 Mekanik Ay (duvar), 20 Süpernova (hepsi). 3. galaksi: 21 Asit Bulutları, 22 Kuyruklu Yıldız Yolu, 23 Pulsar Fırtınası
  (şimşek), 24 Lav Kuşağı, 25 Korsan Üssü (duvar), 26 Yansıma Kristalleri (duvar), 27 Siber Kovan (duvar), 28 Karanlık Bulutsu
  (şimşek), 29 Galaksi Kapısı (hepsi), 30 Evrenin Kalbi (hepsi). Müzikler muzik_1..10'dan yeniden kullanılır (yeni müzik yok).
  Bölüm alanları: duvar (sn aralık), simsek (sn aralık), ipucu (başta sesli), bossMuzik. Düşman canı: 1-10 bölümde %10 artar,
  sonra 1,9 + %4/bölüm (30. bölüm ×2,7). Sonsuz mod 10. bölümden sonra açılır (SONSUZ_ESIK=10).
- Düşmanlar: avci, dalga, tank, kamikaze, mayin, kaya; yeni: bolucu (ölünce 3 sinek), sinek (küçük, kovalar), yuva (sinek
  doğurur, en çok 8 sinek), keskin (durur, kırmızı nişan çizgisi + şarj sesi, sonra hızlı mermi), isinlanan.
- Delikli duvar (duvarEkle/duvarIlerle): boşluğun yönü sesli söylenir, boşluktan konumlu zil gelir (içindeyken ince çift zil),
  çarparsa can gider ve gemi boşluğa itilir; oyuncu mermileri duvarda durur. Şimşek = mavi lazerBaslat(simsek=true).
- Boss'lar (BOSSLAR, govde türü modeli belirler): 1. galaksi Taş Muhafız, Buz Ejderi, Kovan Kraliçesi, Alev Çekirdeği,
  Karanlık Göz, Hurda Devi, Fırtına Kuşu, Kristal Örümcek, Robot Komutan, Karanlık İmparator. 2. galaksi (aynı gövdeler, yeni
  renk/can/saldırı): Göktaşı Kralı, Kar Canavarı, Spor Ana, Magma Devi, Boşluk Gözü, Paslı Dev, Yıldırım Ejderi, Elmas Akrep,
  Demir Kral, Gölge Kraliçe (ikinciHalka). 3. galaksi: Zehir Kovanı, Buz Kuyrukluyıldız, Pulsar Kuşu, Ateş Yılanı, Korsan Kaptan,
  Ayna Örümcek, Makine Kovanı, Kara Göz, Kapı Bekçisi, Kozmik İmparator (ikinciHalka, can 520). ikinciHalka: ilk toplar bitince
  1,8 sn sonra ikinci, daha geniş top halkası kurulur. Önce toplar, sonra çekirdek. Bölüm 10 ve 20 sonunda galaksi geçiş konuşması.
- Altın: düşmandan puan/10 (küçük pilot ×1,25), mıknatısla çekilir; boss ölünce 10 altın; bölüm sonu ödül 100×bölüm + 50×yıldız.
  Ölünce toplanan altın kaybolmaz. Yıldız: hiç vurulmadan 3, 1-2 kez 2, fazlası 1 (profil başına en iyisi saklanır).
- Hangar (hangarMenu, her profilin kendi): GELISIMLER lazer/atis (5 sv), zirh/bomba/kalkan/miknatis/fuze (3 sv);
  GEMILER Akıncı (bedava), Şimşek 1500, Kale 2500, Yıldız 4000 (her birinin ayrı modeli ve değerleri). Menü öğelerinin
  "aciklama"sı seçilince sesli okunur.
- Zorluk (zorlukAyari): küçük 7 can/4 bomba, nişan yardımı, mermi 15, boss canı ×0,6; büyük 4 can/3 bomba. Murat: zorluk "tam kıvamında".
- Sonsuz mod: 10. bölüm bitince açılır; her boss sonrası seviye ve hız artar, 2. seviyeden yeni düşmanlar ve duvar, 3.'den şimşek.
- Menü: 6'dan fazla seçenekte kaydırmalı pencere (MENU_PENCERE, ▲/▼ 'n seçenek daha').
- Erişilebilirlik: menüler ve olaylar sesli; 1 tuşu durum (duvar boşluğunun yönü dahil); 0 tuşu oyunun sesli anlatımını aç/kapat
  (anlatimDegistir, menüde ve oyunda, kayit.anlatim'a kaydedilir); yakın mermide konumlu tık; HRTF ses.
- Kayıt localStorage 'yildizAkincisi.v1' (eski kayıt yeni alanlarla tamamlanır). Düşük kare hızında kalite kendiliğinden düşer
  (önce parlama kapanır: fps<42; sonra çözünürlük ve parçacık: fps<38).
- Görsel (3.1.1 sade hali): Murat 3.1 için "çocuklar çok ışık var, hiçbir şey göremiyoruz" dedi. Bu yüzden: renk işleme yok
  (NoToneMapping, 3.0 gibi), parlama varsayılan KAPALI (parlamaAcik=false; açılırsa hafif: 0,35/0,3/0,85), gökyüzü dokusu
  çok sönük, bulut lekeleri 0,25, atmosfer 0,35, halka 0,18, hız çizgileri kaldırıldı (CIZGI_SAYI=0), motor izi beyazsız,
  şok dalgası 0,45. Kural: arka plan oyun nesnelerinden belirgin biçimde koyu kalmalı; yeni ışık efekti eklemeden önce sor.
- Görsel (3.1 ilk hali, aşırı parlaktı): ACES renk işleme (pozlama 1,25); parlama/bloom (web-kaynak/ekler: three r170 EffectComposer, RenderPass,
  UnrealBloomPass yarım çözünürlük, OutputPass; ciz(dt) çizer, __parlama() kancası); bölüme özel boyanmış gökyüzü küresi
  (gokyuzuDokusu, 2048x1024, bulutsu kolu + 4200 yıldız); gezegen atmosfer halesi, şeritli gezegenlere halka; hız çizgileri
  (hizCizgileri, geminin önü boş, z>0 olunca yenilenir); büyük patlamalarda şok dalgası (sokDalgalari); motor izi gemi türünün
  renginde (motorIzi, userData.izRenk); index.html'de kenar kararması (#vinyet).

## ElevenLabs sesleri
- Efektler (34): uzay temalı v2, akış "Yıldız Akıncısı uzay efektleri v2"; ad → oturum araclar/elevenlabs-sesler-v2.json.
  Hepsi sentezlenmiş bilimkurgu dilinde (yazar kasa, çan, çakıl, gök gürültüsü, böcek yok). siren 1 sn geldi, üç kez
  arka arkaya döngülendi (~3 sn). Şu an bağlı ElevenLabs bağlayıcısı kısıtlı: müzik üretemez.
- İlk akıştan kalanlar (araclar/elevenlabs-sesler.json): 14 müzik, bolum_bitti, oyun_bitti, motor. _b/_c/_d yedek çekimler.
- İşlem: efektlerde baştaki/sondaki sessizlik kırpılır, tepe -1 dB, tek kanal 128k, üst süre + sönüm (ör. lazer 0,4,
  dusman_ates 0,5, patlama_buyuk 2, patlama_boss 4,2 sn). Müzik: loudnorm -16 LUFS, 0,08/0,25 sn sönüm, stereo. motor: tepe -3 dB.
- İndirme: creative_get_flow_run_status(flow_id, oturumlar) → generation_links.download_url (elevenlabsusercontent.com açık).

## Test
- Headless Chrome (swiftshader): `google-chrome --headless=new --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader
  --allow-file-access-from-files --virtual-time-budget=... --dump-dom|--screenshot` ; kancalar window.__oyun(), __ekran(),
  __ilerle(dt, ciz), __tus, __bossHedefi(), __baslat(p,n), __menu(). Dikkat: __tus ile tuş 0,9 sn sonra bırakılmış sayılır
  (tusGuvenligi) → otomatik pilotta gemiyi doğrudan kaydır; bölüm sonu menüsü setTimeout ile açılır → tek döngüde bekleme,
  patronun ölümünü (oyun.boss null) ölç. 3.2 ölçümü (geliştirmesiz gemi, tam nişan): patron küçük 18/20/23 sn,
  büyük 37/44/55 sn (bölüm 10/20/30).

## Sürümler
- 2.0 (19 Aralık): Yıldız Akıncısı ilk sürüm. Murat televizyonda çocuklarla oynadı: "Hiç sorun yoktu" (akıcı, kumanda ve
  Türkçe anlatım çalışıyor), zorluk tam kıvamında.
- 3.0 (19 Aralık): Murat "ciddi bir oyun haline getir" dedi; seçtikleri: gemi geliştirme ve dükkân, daha çok bölüm ve düşman,
  gerçek müzik ve efektler. 10 bölüm, altın, hangar, 4 gemi, yeni düşmanlar, duvarlar, şimşek, ayrı boss modelleri. Headless
  otomatik oyunla 10 bölüm ve boss'lar bitirildi. Murat ElevenLabs sesleriyle televizyonda denedi: "Güzel çalışıyor".
- 3.1 (19 Aralık): Murat istedi: sesler uzay temasına uygun olsun, görsellik gelişsin, 0 tuşu anlatımı aç/kapatsın.
  34 efekt yeniden üretildi, görsel katmanlar eklendi (yukarıda), 0 tuşu. Headless: 10. bölüm 9000 kare hatasız; televizyonda
  Murat: "Görselliği kötü oldu, çocuklar çok ışık var hiçbir şey göremiyoruz diyor."
- 3.1.1 (19 Aralık): sade görsel (yukarıda).
- 3.2 (19 Aralık): Murat: "Oyuna çok bölüm ekle, 10 bölüm hemen bitti." 20 yeni bölüm + 20 patron (toplam 30), kaydırmalı menü.
  Headless: 11-30 hepsi açılıyor, doğru patron geliyor, hata yok. Televizyonda henüz denenmedi.
