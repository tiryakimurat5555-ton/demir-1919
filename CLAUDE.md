# Canavar Labirenti — çalışma notları

Bu depo (tiryakimurat5555-ton/demir-1919) ve Expo projesi (@murat5561/demir-1919) 18 Aralık 2026'dan beri Murat'ın
çocukları (5 ve 8 yaş) için Android TV oyunu "Canavar Labirenti"ni barındırıyor. Önceki oyun Aethelis (Bahtiyar Cankurt'un
uzay oyunu) bütünüyle `aethelis-yedek` dalında duruyor; Murat: "O oyunu her şeyiyle paketleyip Bahtiyar'a göndermiştik."
Depo adı ve Expo kısa adı (slug) değişmedi.

## Murat ile çalışma
- Murat'ın yalnızca iPhone'u var; kodu elle düzenleyemez. Bütün dosyaları ben yazar, depoya gönderirim.
  Asla "şu satırı değiştir" türü talimat verme. Kendisinin yapacağı adımlarda sayfanın doğrudan bağlantısını ver.
- Murat görme engellidir (VoiceOver kullanır); görsel tasarımı görüntüden değerlendiremez.
- Her şey Türkçe: arayüz, sesli anlatım, kod içi adlar ve yorumlar.
- Diğer projeler (kayip-okyanus, TaslarPro, Deneme/Galaktik İmparatorluk, meyve-oyunu) ayrıdır; onlara dokunma.
- Test edilmemiş bir özelliği çalışıyor diye sunma; televizyonda ancak Murat denediğinde doğrulanır.

## Televizyon ve yükleme
- Evdeki televizyon: Philips 50PUS8506/62, Android TV 11, IP 192.168.1.100 (değişebilir). Geliştirici seçenekleri ve
  USB hata ayıklaması açık. Murat iPhone'da iSH (Alpine) + android-tools ile `adb connect 192.168.1.100:5555` bağlanıyor
  (iSH'nin Yerel Ağ izni açık). iSH'de kısa komutlar: tvbaglan, tvkonus (TalkBack aç), tvsus (kapat), ytkapat.
- Çıktıyı panoya almak için iSH'de komutun sonuna `> /dev/clipboard`.
- APK: her main gönderiminde .github/workflows/tv-apk.yml derler (npm install → expo prebuild → gradlew assembleRelease,
  imza: Expo şablonunun hata ayıklama anahtarı) ve https://github.com/tiryakimurat5555-ton/demir-1919/releases/tag/tv-son
  sayfasına canavar-labirenti.apk olarak koyar. Depo herkese açık: Actions ücretsiz; Expo derleme kredisi kullanılmaz.
- Yükleme: iSH'de `curl -L -o /root/canavar.apk https://github.com/tiryakimurat5555-ton/demir-1919/releases/download/tv-son/canavar-labirenti.apk`
  ve `adb install -r /root/canavar.apk`. Başlatma: `adb shell monkey -p com.murat5561.canavarlabirenti 1`.
- EAS Update kullanılmıyor (app.json'da updates yok, expo-updates kaldırıldı). Eski Aethelis APK'sı runtime 0.1.0 ile
  kanal main'e bakar; bu depodan artık eas update yayınlanmıyor, o yüzden Bahtiyar'daki Aethelis etkilenmez.

## Yapı
- oyun/oyun.html: oyunun tamamı (tek dosya; canvas ışın izleme 3B, Web Audio ile kodla üretilen sesler, menüler).
  Değiştirdikten sonra `node araclar/html-gom.js` → src/oyunHtml.js (iş akışı da derlemeden önce çalıştırır).
- App.js: WebView kabuğu. Geri tuşu → window.geri(); oyun {soyle, kes} mesajıyla expo-speech'e konuşturur (tr-TR);
  {cik: true} uygulamayı kapatır.
- plugins/tv.js: Leanback başlatıcı kategorisi, android:banner (assets/simge/tv_afis.png → drawable/tv_afis),
  touchscreen/leanback required=false.
- Paket adı com.murat5561.canavarlabirenti; yatay ekran.

## Oyun kuralları (Murat, 18 Aralık: "3D labirent, bir canavardan kaçılır, kapıları açmak için kapının üzerinde yazan
matematik işlemini çözmek gerekir, cevap kumandanın numara tuşlarıyla yazılır")
- Labirent kusursuz (döngüsüz) üretilir; kapılar başlangıçtan en uzak hücreye (çıkış yıldızı) giden yolun üstündeki
  geçitlere konur, yani hepsi zorunlu. Kapı karenin ortasında girintili çizilir; soru hem kapının üstünde hem alttaki
  panelde yazar, sesli okunur. Cevap basamak sayısına ulaşınca kendiliğinden denetlenir. Yanlışta ipucu: küçükte 3., büyükte 4. denemede cevap söylenir.
- Canavar başlangıçta uyur (sayaç), sonra kapalı kapılardan geçemeden BFS ile kovalar. Yakalarsa: açılan kapılar açık
  kalır, oyuncu başa döner, canavar yeniden uyur. Yıldız: yakalanmadan 3, bir kez 2, daha çok 1.
- Zorluk (zorluk()): küçük boyut 4+sv (≤9), kapı 1+sv (≤5), uyku 26−2sv (≥14 sn), adım 2,1−0,08sv (≥1,35 sn);
  büyük boyut 5+sv (≤11), kapı 2+sv (≤7), uyku 16−sv (≥8), adım 1,45−0,06sv (≥0,8).
- Sorular (soruUret): küçük 1-2. seviye 10'a kadar toplama, sonra çıkarma da (nokta resimleriyle); büyük toplama/çıkarma
  üst sınır 20+10(sv−1) (≤100), 2. seviyeden çarpma (2-5, 4. seviyeden 2-10), 6. seviyeden tam bölme.
- Sesler: ortam uğultusu, adım, dönüş, duvara çarpma, doğru/yanlış, kapı, canavar hırıltısı (yaklaştıkça yüksek, arkadaysa
  boğuk, stereo yön), 5 adımdan yakınken kalp atışı ve ekran kenarı kızarması, çıkış yıldızının yön veren çanı.
- Kayıt localStorage 'canavarLabirenti.v1' (profil seviyeleri, yıldızlar, ses/anlatım ayarı).

## Test
- Headless Chrome: oyun.html'e test betiği ekleyip `google-chrome --headless=new --no-sandbox --virtual-time-budget=5000
  --dump-dom` (window.__oyun(), __ekran(), __ilerle(dt, zaman) zamanı elle ilerletir). Ekran görüntüsü --screenshot.

## Sürümler
- 1.0 (18 Aralık): ilk sürüm. Televizyonda denenmedi. Belirsiz noktalar: WebView'in kumanda tuşlarını (yön, rakam, Tamam)
  alıp almadığı, Android TV'de expo-speech Türkçe sesi, Gradle derlemesinin ilk seferde geçmesi.
