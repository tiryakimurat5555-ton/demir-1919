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
  yayılan atış (ikinci kutu güçlendirir), güdümlü füze (14 sn), kalkan (12 sn), ek can, bomba. Vurulunca silah bir kademe düşer.
- Düşmanlar: avci (ateş eder), dalga (yılan), tank (3'lü ateş), kamikaze (kilitlenip dalar), mayin (yakında patlar, saçılır),
  kaya (büyüğü ikiye bölünür). Dizilişler: sıra, V, yılan, çember.
- Bölümler ~105-130 sn, sonra boss: Taş Muhafız, Buz Ejderi, Kovan Kraliçesi, Alev Çekirdeği, Karanlık Göz. Önce çevre topları,
  sonra çekirdek. Saldırılar: yayilim, nisan, halka, kaya, cagir, lazer (uyarı çizgisi sonra ışın).
- Zorluk (zorlukAyari): küçük 7 can/4 bomba, nişan yardımı, mermi 15, boss canı ×0,6, kutu çekimi 9; büyük 4 can/3 bomba.
- Sonsuz mod: 5. bölüm bitince açılır; her boss sonrası seviye ve hız artar.
- Erişilebilirlik: menüler ve olaylar sesli; 1 tuşu durum; yakın mermide konumlu tık sesi; boss konumlu (HRTF) ses.
- Kayıt localStorage 'yildizAkincisi.v1'. Düşük kare hızında çözünürlük ve parçacık sayısı kendiliğinden düşer.

## Test
- Headless Chrome (swiftshader): `google-chrome --headless=new --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader
  --allow-file-access-from-files --virtual-time-budget=... --dump-dom|--screenshot` ; kancalar window.__oyun(), __ekran(),
  __ilerle(dt, ciz), __tus.

## Sürümler
- 2.0 (19 Aralık): Yıldız Akıncısı ilk sürüm. Televizyonda denenmedi. Belirsiz: WebGL hızı TV'de, kumanda tuşları,
  expo-speech Türkçe sesi. ElevenLabs sesleri üretildi (ElevenLabs akışı "Yıldız Akıncısı sesleri") ama bu makine
  elevenlabsusercontent.com'a erişemediği için henüz depoya konmadı; şimdilik yedek sesler çalıyor.
