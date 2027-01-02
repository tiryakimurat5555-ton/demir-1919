# Masabaşı — çalışma notları

Bu depo (tiryakimurat5555-ton/demir-1919) ve Expo projesi (@murat5561/demir-1919) 22 Aralık 2026'dan beri Masabaşı'nı barındırıyor:
görme engelliler için "Playroom" tarzı online oyun salonu. Ad Claude'un önerisi (Murat değiştirebilir: app.json name, Giris.js, Ana.js).
Eski projeler dallarda: `yildiz-akincisi-yedek` (çocukların Android TV oyunu 3.2, main 98ce8a5; APK'sı hâlâ tv-son sürüm sayfasında;
o dalda iş akışı yalnız main'i dinler, güncellenecekse tetikleyiciye bu dal eklenmeli) ve `aethelis-yedek`.

## Murat ile çalışma
- Yalnız iPhone'u var; kodu elle düzenleyemez. Dosyaları ben yazar, gönderirim. Kendisinin yapacağı adımlarda doğrudan bağlantı ver.
- Görme engelli (VoiceOver). Görsel tutarlılığı ben denetlerim. Arayüz, kod adları, yorumlar Türkçe.
- Diğer projeler (kayip-okyanus, TaslarPro, Deneme, meyve-oyunu) ayrıdır; dokunma (tek istisna: Deneme'nin masabasi-sunucu dalı). Expo derlemesini sormadan başlatma.
- Denenmemiş özelliği çalışıyor diye sunma: web'de denendi ile telefonda denendi ayrı şeylerdir.

## Murat'ın isteği (22 Aralık)
Kayıt kullanıcı adı + parola. Şimdilik sunucuya bağlamak zorunlu değil ama uygulama online olacak şekilde kurulsun. Çok tercih edilen oyunlar,
çok ayrıntılı. Baştan sona kolay kullanım. Görsellik boş bırakılmasın, kodla yapılabilen en iyisi. Önce tasarım dili, her şey ona göre.

## Kurallar
- Yeni ekran, oyun ya da ses eklemeden önce belgeler/TASARIM-DILI.md okunur; renk ve ölçü yalnız src/arayuz/tema.js'ten alınır,
  ekranlar yalnız src/arayuz/bilesen.js bileşenleriyle kurulur.
- Etikette önce durum ("Seçili, …", "Oynanmaz, …"). Kısa etiket, kullanım ipucu yok.
- Oyun adları Murat'ın isteğiyle özgün adlardır: Uno (renk.js), Bin Mil (binkm.js), Exploding Kittens (barut.js), Connect 4 (dorttas.js), Farkle (acgozlu.js). Çizimler yine bize özgü kalır, marka çizimi ve logosu kullanılmaz.
  Bunlar tescilli adlar: mağazaya göndermeden önce Murat'a hatırlat, kendi adlarımız Renk Kapışması, Bin Kilometre, Barut Fıçısı, Dört Taş, Açgözlü Zar idi.

## Yapı
- src/cekirdek/masa.js: oyun modülü sözleşmesi (dosya başında), olaylar (b.yap → "Defne attı" / "attın"), hamle denetimi, kişiye özel görünüm.
- src/oyunlar/*.js: oyunlar; her biri kur, hamleler, dogrula?, serbest?, oyna, bot(0 kolay 1 orta 2 zor), gorunum. index.js listeler.
  gorunum → {durum, oyuncular[], bolgeler[], eylemler[], bilgi, duzen}. Bölge türleri src/arayuz/bolgeler.js'te:
  sira (coklu, grup, istaka, masa, el, kolon, buyuk, tekOge), siralar (satirlar), tahta dogrudan (tek adımlık hamle listesi), mangala (benim, rakip, hz), liste, tahta (gidis: kaynak → hedef), tavla, dort, zincir, perler, tombala, yol, kizma, emlak, kelime, harfler, soru.
- src/cekirdek/sunucu.js: SunucuCekirdegi (hesap, lobi, masa, sohbet, arkadaş, engel, şikâyet, davet, seviye). Telefonda src/sunucu/yerel.js
  sarar; internet için src/sunucu/uzak.js + ayar.js SUNUCU_ADRESI. Ayrıntı belgeler/PROTOKOL.md.
- src/ekran: Giris, Sekmeler (kök, alt sekmeler), Menu (sol üst), Ana (Oyunlar sekmesi; YeniMasa, Kurulu, Kayitli), Kisiler (arkadaşlar, online oyuncular, profiller, kisiEylemleri), Salon (mesajlar, genel sohbet, sıralama, turnuva), OyunSayfasi (Kurallar, Secenekler), Masa (Bekleme, Oynanis, Sohbet), Ayarlar. App.js: ekran yığını, bildirimler.
- src/ses/ses.js: efektler (iPhone düzeltmeleri: sessiz döngü, keepAudioSessionActive, seekTo bekleme; yalnız iOS). src/ses/anlatici.js:
  VoiceOver duyurusu (kuyruklu) ya da expo-speech. Sesler Stable Audio 3 ile üretilir (araclar/stable-audio). Simge araclar/simge.py.
- Çizimler src/arayuz/gorsel.js (SVG). Yeni oyuna CIZ[id] eklenir, sağ altta braille baş harf kendiliğinden gelir.
- İki parmakla çift dokunma (onMagicTap) ya da durum satırına dokunma: tam durum okur. Kart listelerinin anahtarı sıradır (odak kaybolmasın).

- src/ses/anlatici.js useOkuyucu(): ekran okuyucuya göre düzen (web'de hep açık sayılır; testte window.__okuyucu=true/false). bilesen.js SecimSatiri tek satır ayar.
  Oyun öbekleri src/oyunlar/index.js OBEKLER. Eylemde `menude: true` → Menü'de durur.
- 1.1 (22 Aralık, Murat: "Oyunları derli toplu hale getir"): öbekler, tek ekrana sığan oyunlar.
- 2.0 (22 Aralık, Murat: görme engellilerin en sevdiği oyunları araştır, tam kurallarıyla ekle; ana ekran menü olsun; oyuna dokununca masa kurulsun, sağ üstte Seçenekler):
  13 yeni oyun (kaynak: Playroom ve PlayAural oyun listeleri), 101 Okey tam kural (pagat.com), kayıtlı masalar. Kendi adlarımız: Altıncı Alır, Barut Fıçısı, Şehir Kurucuları.

- Rotor: bilesen.js `rotor([{e, bas}])`, Tas ve Satir'da `eylemler`. iOS eylemi ADINDAN bulur, ad = anahtar, yinelenmez. Sınamada window.__rotor.
- 2.1 (22 Aralık, Murat: "Gerekli yerlere rotor eylemleri ekleyebilirsin").
- 2.2 (22 Aralık, Murat: "Oyunu incele ve gereksiz şeyleri çıkart. Oyun sade kolay olmalı"): Durum düğmesi, rozetler, son oyunlar, masanın son hali, yinelenen düğmeler kalktı;
  çevrimiçi işler `cevrimici` / insanVar ile gizli. Yeni şey eklerken önce gerekli mi diye bak.
- 2.3 (22 Aralık, Murat: "Basit eylenceli karşılıklı oynanan oyunlar kalsın"): 37 oyundan 19 kaldı, öbek sekmeleri başlık oldu. Çıkan 18 oyun `oyunlar-37-yedek` dalında;
  çizimleri (CIZ) ve bölge türleri (siralar, dogrudan, kolon, tekOge, emlak, yol) arayüzde duruyor, geri eklemek için dosya + index.js satırı yeter.
- 2.4 (22 Aralık, Murat: "Scopa 99 bin mil geri gelsin"): Scopa, Doksan Dokuz, Bin Kilometre geri geldi, 22 oyun.
- 2.5 (22 Aralık, Murat: "Oyunları yine kategorilere ayır. Bazı oyunları orjinal ismine getir. Uno gibi mesela"): kategori düğmeleri geri geldi, dört oyunun adı değişti.
- 3.0 (22 Aralık, Murat: "Farkle yap. Ayrıca online bir oyun salonunda neler ne özellikler olur araştır ekle uygulamaya"): src/ekran/Salon.js (genel sohbet, çevrimiçi oyuncular,
  özel mesaj, oyuncu profili, sıralama), masa izleme, oyuncu bekleyen masayı önerme, kimler yazabilir ayarı, oyun tamamlama yüzdesi, arkadaş geldi duyurusu; sunucu/worker.js.
  (O sırada sunucu yayında değildi, 11.0'da açıldı.) Çevrimdışıyken salonda yalnız Sıralama görünür. Çevrimiçi sınama: sunucu/ içinde wrangler dev, tarayıcıda window.__sunucu='ws://localhost:8787/baglan'.
- 3.1 (22 Aralık, Murat: "Galaktik sunucusunu ortak kullanabiliriz ama şimdilik kalsın. Uygulamayı iyice oturtalım… baştan incele"): kısa anlatım (kisa, sus, banaGore), masada hazır rakip ve
  "Kaç kişi oynasın", bilgisayar gücü masadakilere de işler, Bin Mil tek dokunuş, Farkle seçim puanı, tahta koordinatları, puansız oyunlarda sonuç sözü (notlar), Bilgi ve Kelime en az 2 kişi.
  Sunucu ileride Galaktik İmparatorluk'un sunucusuyla ortak olabilir; Murat isteyince.
- 4.0 (22 Aralık, Murat: "Uygulamayı her açıdan geliştir genişlet"): Mangala, Hafıza, Taş Kâğıt Makas; İpucu (masa.js ipucu, hamleAdi), Hamleni geri al (oyunda `geriAl: true`),
  günün oyunu, turnuva (Oyun salonu içinde), kutlama.js, lacivert ve orman renkleri, 284 soru, 550 kelime. Oyun bayrakları: `geriAl`, `ipucuYok`; öğede `sade` → "Oynanmaz" denmez.
- 4.1 (23 Aralık, Murat: "Oyunları botlar ile defalarca oyna ve hataları düzelt"): testler/karma.test.js (rastgele + bilgisayar partileri, N=300 OYUN=okey ile çoğaltılır) ve duzeltme.test.js.
  Dama ve satrançta kök aramanın penceresi şans payı kadar geniş olmalı (yoksa zor bilgisayar kötü oynar). Scopa tek denk kart kuralı, okeyde çift bitiş puanı, dominoda kilit eşitliği düzeldi.
- 5.0 (23 Aralık, Murat: "Oyun ekranları çok karışık"): sade oyun ekranı; kurallar TASARIM-DILI "Ekran düzeni"nde. Oyuncular tek satır, masa bölgesi sessiz, başlıklar yalnız çok bölümde,
  aynı kartlar tek öğe (barut, binkm), Amiral'de filo hazır dizili gelir, diziliş Menü'de.
- 6.0 / 6.1 (23 Aralık): Murat GameBoard kaydını yazısız gönderdi; 6.0'da her şeyi ona benzettik, YANLIŞTI. Murat: "tasarımımızı tamamen buna benzet diye göndermedim… Satranç gibi tahta oyunlarında tahtanın tamamen
  ekranda gözükmesini istedim. Farkle seçeneklerini gör diye gönderdim. Kendi tasarım dilimizde devam edebilirsin." 6.1: 5.0 düzeni geri geldi; tahtalar okuyucuda da tümüyle ekranda, "üzerinde gez" kalktı;
  Farkle hazır hamleler (parcalar), giriş barajı ve en az alınacak puan ayarları.
- 7.0 (23 Aralık, Murat: "Oyunları iyice güzelleştir. Kusursuz hale getir"): iri kartlar, resimli kartlar, tavla ortası, mavi deniz ve gemi gövdeleri, taş görünümlü şıklar, kısa tahta okunuşu, sonuçta alınan puan (masa.kazanc).
- 8.0 (23 Aralık, Murat: "Tek tek oyunların gerçek kurallarını ve versionlarını detaylıca araştırıp oyunlara ekle"): 25 oyuna gerçek kurallar ve türler; kurallar sayfasında "Çeşitler" (oyunda `cesitler`),
  türe göre gizlenen seçenek (`goster(ayar, n)`), önerilen kişi sayısı (`kisi`). Kaynaklar: pagat (pişti, scopa, okey, domino), bkgm (tavla, gülbahar), MEB mangala turnuva kuralları, Vikipedi (uno, mille bornes, türk daması,
  kızma birader), Exploding Kittens kural kâğıtları. Kaynaksız, yaygın bilgiyle yazılanlar: gömmeli batakta gömü sırası ve en az ihale, koz maça puanı, klasik 99 kart değerleri, hapis tavlası, kâğıt filosu, perudo. Murat düzeltirse ona uy.
  Varsayılan değişenler: Uno üst üste ekleme kapalı ve artı 4 itirazı var, Exploding Kittens özgün deste, Scopa primiera, tavla vur kaç yasak. testler/turler.test.js (Chess960 ve çapraz dama hamle sayıları bilinen değerlerle).
- 8.1 (23 Aralık, Murat: "Ekranları derli toplu hale getir güzelce"): masa boşluğu doldurur, elin altta, eş genişlikte düğmeler (Izgara), oyuncu sütunları, OyunIzgara, BosEkran, menü ikonları src/arayuz/ikon.js.
  Sınama: 390x800 ve 375x647, yazı boyu 1 ve 1.36, 2 ile 8 kişi. Bilinen: çok büyük yazıda dört kişilik Kızma Birader biraz kayar.
- 8.2 (23 Aralık, Murat yazısız ekran kaydı gönderdi: 8.1'de iPhone + VoiceOver ile Pişti). Kayıttan duyulan: sıra gelince elindeki kart yeniden okunup "Sıra sende"yi kesiyor, açılış anlatımı yutuluyor.
  Nedeni View ↔ Pressable değişimi (yeniden kurulma) idi; düzeltildi. Sınama: /tmp/s/kalici.py mantığı, yani sıra değişince DOM öğeleri yerinde kalıyor mu. Expo Go'nun mavi düğmesi Menü'nün üstüne geliyordu; Expo Go'da sağa boşluk.
  Yazısız kayıtta ses ve görüntüden kanıtlı hatayı düzelt, tasarımı değiştirme. Ses yazıya dökme: sherpa-onnx + GitHub sürümündeki whisper turbo modeli çalışıyor.
- 8.3 (24 Aralık, Murat: "Oyunun ilk ekranını ve oyunun içindeki sağ üst düğmedeki seçenekleri liste halinde yap"): ana ekran ve oyun içi Menü alt alta liste (Satir); ızgaraya geri çevirme.
- 8.4 (24 Aralık, Murat: "Bu ekranlar da listeli olsun. Bir kategoriye tıkladığımızda oyun listesi açılsın… Yeni ekranda açılsın"): Yeni masa = kategori listesi, `Kategori` ekranı = oyun listesi; masada bekleme düğmeleri ve turnuva seçimi de liste.
- 8.5 (24 Aralık, Murat yazısız ekran kaydı gönderdi: 8.4'te iPhone + VoiceOver ile Farkle). Kayıtta: basılan düğme kaybolunca odak "Geri"ye sıçrıyor, "700 puan aldın, toplam…" ve zarlar yarıda kesiliyor;
  düğmeler her hamlede yer değiştiriyor. Odak durum satırına taşınıyor, düğme yerleri sabit. Öğrenilen: durum satırında odak dururken etiket değişse de VoiceOver yeniden okumuyor.
- 9.0 (24 Aralık, Murat'ın masa tarifi): masa boş kurulur, listeye düşer; Oyunu başlat oyuncu yetmeden soluk; bot Menü'den, gücü rastgele ve gizli ("zeka seviyeleri isminde yazmayacak"); masa ayarında bot hızı/gücü yok
  (Oyun hızı Ayarlar'da). Menü SOL üstte (Murat "sol üstteki menü" dedi), geri taşının yerinde. Gizli/açık masa, masadan at (oyunda yerine bot), oyuncu yerleri, ortak kayıtlı masa ve çağrı (Katıl, Şimdi değil, Kayıtlı oyundan ayrıl).
  Sunucu kuralları testler/masa.test.js. `kisi` isteği ve "Kaç kişi oynasın" kalktı.
- 9.1 (24 Aralık, Murat: "Sol üst derken yanlış söylemişim. Oyunla alakalı seçenekler sağ üstteki seçenekler düğmesinde olacak. Sol üste menü düğmesine başka şeyler ekleyeceğiz. Uygulamanın kendi seçenekleri yani"):
  sağ üst Seçenekler = oyun ve masa (MasaSecenekleri), sol üst Menü = uygulama (UygulamaMenusu: Ana ekrana dön, Oyun salonu, Ayarlar). Menü'ye başka ne geleceğini Murat söyleyecek.
- 9.2 (24 Aralık, Murat): Seçenekler düğmesinin rotoru; masadayken ana ekrana dönmek yok ("Masadan ayrıl diyip ayrılacak"); iki kişilik masada yer değiştirme yok; Menü geri düğmesi olmayan her sayfada ("her şekilde ulaşılması gereken seçenekler koyacağız").
- 9.3 (24 Aralık, Murat): kopan oyuncu kuralları: bekleyen masa 10 dakikada kapanır, oyunda 45 saniyede yerine bot geçer, dönünce bot gider (PROTOKOL.md "Bağlantısı kopan oyuncu"). Herkes koparsa oyunun bekleyip kayda taşınması benim ekim.
- 10.0 (24 Aralık, Murat): alt sekmeler ve alt sekmeleri, karşılıklı arkadaşlık istekleri, profil sayfası ve Profilini düzenle (doğum tarihi, cinsiyet, ülke), Menü'de Online oyuncular, oyuncu rotoru. "Oyun salonu" ekranı kalktı.
  Yaş gizliliği kuralı benim ekim (PROTOKOL.md). testler/kisiler.test.js.
- 11.0 (24 Aralık, Murat: "Prism ve galaktik aynı sunucuyu kullanacak, bu oyunumuz da kullanamaz mı", "Ayrı bir alan adı alırız ilerleyen zamanlarda"): İNTERNET SUNUCUSU YAYINDA. Uygulama artık hep internetle çalışır.
- 11.1 (24 Aralık, Murat: "Kayıt ekranında şifreni unutursan mail adresin gerekli diyerek mail adresi istesek?"): isteğe bağlı mail, Parolamı unuttum (PROTOKOL.md). testler/mail.test.js.
- 11.2 (24 Aralık, Murat kayıt ekranının görüntüsünü yazısız gönderdi; adı "Murat-Tiryaki" idi): kullanıcı adında tire serbest. iPhone, parola yazılırken klavyeyi ve parola kutusunu ekran görüntüsünde boş gösterir, hata sanma.
- 11.3 (24 Aralık, Murat: "klavye kapanmıyor ve sonraki alanlara ilerlemek bu şekilde zor olur"): klavyenin üstünde Sonraki kutu ve Klavyeyi kapat (TASARIM-DILI "Yazı kutuları").
- 11.4 (24 Aralık, Murat yazısız ekran kaydı gönderdi: 11.3'te iPhone + VoiceOver ile hesap oluşturma ve sekmeler). Klavyeyi kapat çalışıyor, Sonraki kutu kayıtta hiç denenmedi. Kanıtlı hata: iPhone'un "Güçlü Parola ile Doldur"u
  klavyeyi kapatınca odak "Hesap oluştur" başlığına sıçrıyordu; artık kutuda kalır. Büyük yazıda iki düğmenin boyu farklıydı, kutu adı durum çubuğunun altında kesiliyordu; düzeldi.
- 11.5 (24 Aralık, Murat: "Arkadaşlar alt sekmeleri grup halinde, onlar da soldan sağa sıralı olmalı"): alt sekmeler hep tek sırada.
- 12.0 (25 Aralık, Murat: "Galaktikte ve prism oyunumuzda yaptığımız gibi bu oyunun da ses efektlerini stable audio dan üret oyuna ekle"), 12.4 (26 Aralık, Murat: "Stable audio dan gerçekçi seslerle tekrardan yenile"): bütün efektler Stable Audio 3 (medium, kredisiz, bu ortamda).
  12.0'daki 1 saniyelik tek vuruş istekleri yapay çıktı. 12.4'ün yolu: 6-9 saniyelik "Real recording of a person…, with pauses" kaydı ürettir (18 sn sürer), içinden tek vuruşları kes. Çalgı ezgileri de kalktı, geri ekleme.
  araclar/stable-audio: liste.txt (tarifler), toplu.py (üretim), kes.py (vuruşları keser, ölçer; tarif.txt), secilen.txt, yerlestir.py (assets/ses + src/ses/liste.js), ham/ (seçilen kesitler). Tek ses değişecekse yeni kesiti ham'a koy, secilen.txt satırını değiştir, `yerlestir.py ham`.
  Kurulum: github Stability-AI/stable-audio-3 optimized/tflite, uv venv python 3.13. kart_2, kart_3 = aynı sesin çeşitleri. Oyuna göre ses: ses.js OYUNA (sunucunun gönderdiği ad değişmez). 12.0 sesleri d175d13'te.
  Ticari kullanım için Murat'ın https://stability.ai/community-license kaydı gerekir (Prism için de aynı kayıt).
- 12.1 (25 Aralık, Murat: "elimdeki karta dokunuyorum ama halen attığım kartın ismini okuyor"): öğeler sıra numarasıyla tutulduğu için kart gidince aynı öğenin adı değişiyordu, VoiceOver eskisini okuyordu. Anahtarlar artık ada bağlı (TASARIM-DILI "Anlatım").
  Sınama: aynı DOM düğümünün aria-label'ı oyun boyunca değişmemeli (Seçili, Gidilebilir, Oynanmaz hariç); window.__odak taşınan odakları verir. Durum satırı bilerek aynı öğe kalır (yenilenirse her hamlede baştan okunur); Murat onda da eski söz duyarsa bakılacak.
- 12.2 / 12.3 (25 Aralık, Murat: "Sıra sende satırının rotorunda ipucu seçeneği var bunu kaldıralım", "Menüden de kaldır"): İpucu arayüzden tümüyle kalktı, geri ekleme. Sunucudaki `ipucu` isteği eski sürümler için duruyor.
- 12.4: yukarıda, 12.0 ile birlikte.
- 13.0 (26 Aralık, Murat: "Her olayın, her oyunun oynanışına ambiyansına uygun ses tasarımları temaları belirle ve ona göre tekrardan üret"): 18 mekân, 25 oyunun ses teması (src/ses/tema.js, belgeler/SES-TEMALARI.md),
  masada kısık ortam sesi (ses.js `ortam`), Ayarlar'da "Ortam sesi" (Kapalı, Kısık varsayılan, Normal). ses.js'teki OYUNA kalktı. Sunucunun gönderdiği olay adları değişmedi; olayın sözüne göre de ses seçilir (`sesBul`).
  Ortam kayıtları araclar/stable-audio/ortamlar.txt; 1,3 saniyeden uzun sesler m4a. testler/ses.test.js her adın dosyasını denetler. Sınama: tarayıcıda HTMLMediaElement.play/pause dinlenir.
- 14.0 (26 Aralık, Murat: "Monopoli oyununu tüm detaylarıyla tüm kurallarıyla oyuna ekle ve diğerlerinde olduğu gibi stable audiodan sesleri üret"): Emlak Turu (src/oyunlar/emlak.js). Türün özgün oyunu: kendi tahtası (36 durak, 7 rota),
  fiyatları, kartları, yapı basamakları, kar kuralı ve kıvrımlı tren yolu çizimi. Marka adı, tahta düzeni, kart metni ve çizimi KULLANILMAZ. Tapu, kira, artırma, ipotek, çok parçalı takas, karşı teklif, iflas, 8 ayar. Mekân: tren garı.
  Bot takası `hazirTakas` ile tek adımda sunar, insan `takas` aşamasında adım adım kurar. testler/emlak.test.js.
- 15.0 (26 Aralık, Murat: "Oyun seçeneklerine farklı tahtalar da ekle. Eklediğin tahtaların da kendine özgü sesleri olsun", sonra: "Bahsettiğim farklı tahtalar bunlar değildi. Farklı ülkeler"): Emlak Turu'na `tahta` ayarı:
  Türkiye (id anadolu), İtalya, İngiltere, Almanya, Japonya, Mısır, Amerika (src/oyunlar/tahtalar.js). Hayalî tahtalar (İpek Yolu, deniz, uzay, perili) yalnız e49224c'de, yayınlanmadı. Yeni ülke: tahtalar.js'e `ulke({...})`, bolgeler.js EMLAK'a çizim,
  tema.js'e mekân ve `emlak:id`. Her tahta 36 durak (eski sürümler de çizer), kendi parası, sözleri, 20 kartı (son ikisi saklanan eşya), yapıları, özel durağı. Tahtası yazılı olmayan eski oyun Türkiye sayılır.

- 16.0 (26 Aralık, Murat: "Hazırla ama apkyi yapma şimdi"): bildirim, sesli mesaj, bağlantıyla katılma, paylaşma ve pano. Yerel paketler requireOptionalNativeModule ile yoklanır (src/arayuz/telefon.js): eski APK ve
  Expo Go'da bu düğmeler görünmez. Çalışması için yeni APK ve Murat'ın Firebase projesi gerekir (Expo'da GOOGLE_SERVICES_JSON dosya değişkeni, FCM V1 anahtarı). Anahtar dosyaları depoya KONMAZ. APK'yı Murat söylemeden yapma.
- 17.0 (26 Aralık, Murat kendi tasarımını gönderdi: "Bu oyunu oyunumuza ekle. Ses efektlerini stable audio dan üret"): Son Viraj (src/oyunlar/sonviraj.js kurallar, sonvirajveri.js kartlar). Şartname belgeler/SON-VIRAJ.md; kural sorusunda ona bak.
  Benim yorumlarım: tur sonunda bir kart çekilir; herkesin destesi ayrı; etkiler sahibinin tur sonunda azalır; olay ve zarlar "Devam"a basmadan işler; Kumarbaz'a 6 gelince sorulmaz; hedefsiz kart tek dokunuşla oynanır.
  35 saniye yerine masanın "Sıra süresi". Yeni genel yollar: görünümde `okumalar` (durum satırının rotoru), `sahne` (oyun:sahne ses teması), ayarda `grup` (ayrı sayfa), oyunda `surum` (eski uygulamaya masası yollanmaz; istemci `masalar`a surum yollar).
  testler/sonviraj.test.js. Denge: Hurdacı ve Kumarbaz öbürlerinden sık kazanıyor (şartnamenin kendisi böyle, Murat'a söylendi).
- 17.1 (26 Aralık, Murat: "uzun listelerde ekranı kaydırınca yukarda sabit durması gereken durum satırı olsun sekmeler olsun onlar da yukarı kayıyor"): `Sabit` ve `Govde` (bilesen.js), bütün ekranlar ve paneller. Yeni ekranda üstte kalması gerekeni `ust` ile ver.
- 17.2 (26 Aralık, Murat: "Özellikle kart oyunlarında elimiz tekrar tekrar mı çiziliyor"): evet, her olayda ve her saniye çiziliyordu; Doksan Dokuz, Scopa, Papaz ve Son Viraj'da el sıra değişince silinip yeniden kuruluyordu.
  `Oge` ve `OdakSatir` artık memo, işlevler `canli`dan okunur; Masa.js bYap/bSor/bSec değişmez. Eldeki öğenin anahtarı `kokAd` ("toplam … olur", "… alır", "Oynanmaz" girmez). Kart ölçüsü el yarıya inene dek sabit.
  Oge'ye yeni özellik eklersen karşılaştırma işlevine de ekle, yoksa ekrana yansımaz. Sınama: window.__cizim(ad) her çizimde çağrılır.
- 17.3 (26 Aralık, Murat yazısız ekran kaydı gönderdi: iPhone + VoiceOver ile Pişti). Kayıttan: el artık yerinde duruyor, "Sıra sende" kesilmiyor. Ama atılan kart silinince VoiceOver odağı bir saniye boşta kalıyor, sonra yandaki kartı okuyup
  "Maça Vale ile 13 kart…" sözünü kesiyor. Artık odak kart silinmeden, basıldığı an yandaki karta geçer (Sira `onceden`). Son kartta yeni el gelince VoiceOver rastgele karta gidiyordu, 250 ms sonra ilk karta istenir. Telefonda doğrulanmadı.
  Kayıttan öğrenilen: `odakla` YAZIDA (Yazi başlık) iPhone'da tutmuyor, yeni ekranda odak hep eski yerindeki satıra düşüyor. Nedeni büyük olasılıkla RN paragrafının kendisi erişilebilir öğe değil; başlığı `accessible` View'a sarmak gerekir. Murat'a soruldu, cevabı gelmeden değiştirme.
- 17.4 (26 Aralık, Murat: "karşımızda tek rakip olsa bile bu seçenek çıkıyor, çıkmaması gerekir"): src/arayuz/sade.js tek kişilik "kime?" sorusunu kaldırır (Exploding Kittens, Uno 7, Son Viraj iki kişi, Emlak takas). Uygulamadadır, sunucu değişmez. testler/sade.test.js.
- 17.5 (26 Aralık, Murat: "Birinin masasına girdiğimizde ve çıktığımızda da ses efektleri var mı"): masadakiler duyuyordu, giren ve çıkan kendisi duymuyordu; App.js istekli katildi/ayrildi çalar. Kendi masasını kurarken ses yok.
- 17.6 (26 Aralık, Murat: "Yeni eklediğimiz oyunun eksik ses efekti kaldı mı"): Son Viraj'a 13 ses daha (yavaşlama, parça sandığı, seviye, görev, kombo, kart sesleri). tema.js SV_SOZ olayın sözüne, SV_SESSIZ sunucunun sessiz yolladığı söze bakar (`sessizSes`);
  yalnız uygulamada, sunucu değişmedi. Masa.js sesleri artık çevrilmiş ada göre teker (bir hamlede iki ayrı kart sesi çıkabilir).
- 18.0 (26 Aralık, Murat iki tasarımını yazısız gönderdi: olay_ufku_tasarim.zip, kaos_duellosu_tasarim.zip; Son Viraj'daki gibi oyuna eklendi): Kaos Düellosu (src/oyunlar/kaos.js, kaosveri.js; şartname belgeler/KAOS-DUELLOSU.md) ve
  Olay Ufku (olayufku.js, olayufkuveri.js; belgeler/OLAY-UFKU.md, OLAY-UFKU-2.md). Benim yorumlarım iki dosyanın başında yazılı. Kaos'ta 400 kart tek etki diliyle yazılır (h3 y2 gibi), kartın metni aynı yerden üretilir; yeni kart = kaosveri.js'e satır.
  Bilgisayar hamleyi kopya masada dener (src/oyunlar/deneme.js, `b.deneme`); yeni karmaşık oyunda aynı yol kullanılabilir. Yeni bölge türleri: `uzay`, `duello`. Görünümde `basa`: değişince sayfa başa kayar. Olay Ufku'nda bütün sorular d.kuyruk'tan geçer, ilerle() yürütür.
  Denge (botlarla): Kaos'ta Rün Büyücüsü ve Biyo-Simyacı zayıf, Toprak Elementali ve Işık Rahibi güçlü; Olay Ufku'nda Korvet ve Madenci güçlü. Şartnamenin kendisi böyle, Murat'a söylendi. testler/kaos.test.js, olayufku.test.js.
- 18.1 (26 Aralık, Murat Olay Ufku'nun ekran görüntüsünü yazısız gönderdi: gemi seçiminden sonra odak Menü'de, harita üstten kesik). Listeden seçilen satır kaybolunca odak her oyunda durum satırına taşınır (`satirDuruyor`); seçim bitince de sayfa başa döner;
  harita ekran boyuna ve yazı boyuna göre küçülür. Yalnız uygulama değişti.
- 18.2 (26 Aralık, Murat: "Oyunları derli toplu hale getir"): 29 oyun ölçüldü, 26'sı tek ekrana sığıyordu; Olay Ufku, Kaos Düellosu ve Son Viraj toplandı (src/arayuz/derli.js, bolgeler.js `Kart`, Masa.js `kutu`). Yalnız uygulama değişti. testler/derli.test.js.
- 18.3 (26 Aralık, Murat: "son eklediğimiz iki oyunu tekrardan incele eksik ses efektti var mı"): 8 yeni ses; tema.js'te Kaos kartları adına göre (KD_KART), Olay Ufku'nda hasar nedeni, düşman, kozmik olay ve kart kendi sesini çalar. OYUN satırında altıncı sıra söz işlevi,
  yedinci sıra asıl sesin yanında ikinci ses (`ekSes`). Yalnız uygulama değişti. Denetim yolu: botlarla oynat, her olayın sözünü ve sesBul sonucunu say.
- 18.4 (26 Aralık, Murat yazısız ekran kaydı gönderdi: 18.3'te iPhone + VoiceOver ile Olay Ufku). Kayıttan: hamlenin sonucu (keşifte kazanılan, alınan bölge) ve rakibin neden elendiği hiç duyulmuyor; odak durum satırına taşınınca okunan uzun satır kuyruktaki duyuruyu yutuyor.
  Artık sonuç durum satırının etiketinin başında (Masa.js `olan`, bütün oyunlarda), oyun sonunda "Kazandın" başlığında ve altında. "4 / 30" "eğik çizgi" diye okunuyordu: ekran okuyucuya giden sözde eğik çizgi kullanma. Yalnız uygulama değişti, telefonda doğrulanmadı.
- 18.5 (27 Aralık, Murat: "Oyunun içinde bir turdan diğerine geçerken 10 saniye süre geçmesi daha iyi olur"): tur, el, etap, maç bitince yenisi 10 saniye sonra başlar. Oyun modülü yenisini kurmadan önce `b.ara('el')` der;
  sunucu (turArasi: 10) hamle almaz, yeni turun kartını ve olayını yollamaz, ekranda biten turda olanlar ve toplam puan durur. "Beklemeden başla" düğmesi benim ekim: bütün oyuncular basınca hemen başlar. 18 oyunda var; Bilgi Yarışması'nda sorular arasında yok.
  Oyuncuların sırayla oynadığı turlar (Olay Ufku'nda, Emlak Turu'nda "5. tur") beklemez. Yeni oyuna el eklenirse b.ara çağrısı unutulmasın. testler/ara.test.js.
- 18.6 (27 Aralık, Murat: arkadaşın çevrimiçi ve çevrimdışı olması, özel mesaj ve masaya davet için Stable Audio sesleri): arkgeldi (serçe), arkgitti (kanat), ozelmesaj (bisiklet zili), davetzil (kapı zili; kayıtlı oyun çağrısında da).
  Çevrimdışı duyurusu yeni: src/sunucu/arkadas.js, 'arkadas' haberinde listeyi karşılaştırır, 30 saniyeden kısa kopmayı söylemez. Yalnız uygulama değişti. `mesaj` sesi masa ve genel sohbette, arkadaşlık isteğinde ve duyuruda kaldı. testler/arkadas.test.js.
- 18.7 (27 Aralık, Murat: "başka uygulamaya geçmesi oyuncuyu uygulamadan mı atıyor… Uygulamayı kapatırsa bu ses çalmalı. Sunucu bu iki durumu birbirinden ayırabilir herhalde"): sunucu.js `ayrilis` ve `hali`. Uygulama arka plana geçerken `arkaplan` {v, p: işletim sistemi} yollar.
  Kapanış birkaç saniyede duyurulur; başka uygulamadaki ("Başka uygulamada", x.uzakta) 10 dakika çıkmış sayılmaz; önde kopan 15, susan 30 saniye bekler. Android'de arka plandayken kapanan bağlantı da çıkıştır; iPhone'da ilk 3 saniyeden sonrası belirsizdir
  (sistem uyuttuğu uygulamanın bağlantısını kendisi de kapatır), uzakta sayılır. 3 saniye sınırı tahmindir: telefonda denenince düzelt. Oyundaki 45 saniye kuralı değişmedi. testler/hal.test.js.
- 19.0 (27 Aralık, Murat: "Oyuna şimdiden en yaygın dilleri ekle ve en doğru şekilde çevirelerini yap"): uygulama dilleri. Çeviri yalnız uygulamada, `src/dil` (yol: araclar/dil/OKU.md). Yeni Türkçe metin eklenince cikar.js ve derle.js çalıştırılır,
  eksik çeviri dil.test.js'i düşürür. Etiket `{...etk('…')}` ile, oyuncunun yazdığı söz `ham()` ile verilir. İlk açılışta telefonun dili, listede yoksa İngilizce; Ayarlar'da ve giriş ekranında "Dil" satırı.
  Türkçe kalanlar: Kelime Avı'nın sözcükleri ve telefon bildirimleri (sunucudan gelir).
- 19.1 (27 Aralık): Almanca, İspanyolca, Fransızca eklendi (aynı istek, 19.0'ın devamı). Yeni dil: sira.txt sırasıyla parca.js, sonra diller.js'e kurallar (kişi, tekil, çoğul), index.js VERI, <dil>-oyun.tsv; denetim dene.js, dene1.js (tek söz), say.js (sayı uyumu), gez.py.
  Kalıpta `[2:a|b]` = {2} başkasıysa a, kendisiyse b. "{0}. mil" gibi deliğe yalnız sayı girer (İngilizcede "Level mile 14" hatası buydu). Arapça eklenirse sağdan sola düzen gerekir.
  Emlak Turu (Murat, Olay Ufku'nun görüntüsüyle: "Monopoli ekranı da bu düzende olsun"): "Tapuların" ve "Duraklar" altta yan yana düğme, tahta kalan alana göre küçülür (src/arayuz/derli.js). Yalnız uygulama değişti; borç ödenirken tapular ekranda kalır.
- 19.2 (27 Aralık, Murat: "Özellikle Kaos Düellosu oyunu için benzersiz kaliteli ses efekleri ürettir. Sanırım çoğu ses efektti ortak"): 400 kart 32 sesi paylaşıyordu; artık her kartın (kd000…kd399), kahramanın (kg00…kg19) ve olayın (kx…) kendi sesi var.
  tema.js'te KD_KART kalktı, KD_NO kart adından ses bulur; `kahramanli` kahraman gücünün kime ait olduğunu görünümden çıkarır. Yalnız uygulama değişti. Tarifler araclar/stable-audio/kaos.txt, kaosolay.txt; üretim toplu.py (4 sn'lik deneme 4,7 sn sürer), seçme kaossec.py (CLAP uyumu, birbirine benzemezlik).
  Denenen: bir kartın iki-üç denemesi; uyumu düşük 75 tarif daha somut yazılıp yeniden üretildi. Seçimler ölçümle yapıldı, kulakla dinlenmedi. Ses 26 MB'tan 36 MB'a çıktı.
- 19.3 (27 Aralık, Murat: "Bahtiyar sanırım bazı sesleri duyamıyor, ses oynatıcısıyla alakalı bir problem oluyor olabilir. Ard arda çalan efektlerden dolayı"): kök neden bulundu: çalınan her farklı ses kendi oynatıcısını hiç kapatmıyordu,
  Android uygulama başına 40 ses kanalı verir, dolunca yeni sesler sessiz kalır. src/ses/havuz.js: en çok 12 (iPhone'da 24) açık oynatıcı, en eskisi kapanır; hata veren atılıp yeniden denenir. Yeni oynatıcıyı elle açma, `cal` kullan. Android telefonda doğrulanmadı. testler/havuz.test.js.
- 19.4 (27 Aralık, Murat: "Son virajın tüm seslerini yeniden ürettir. Prontu hazırlarken oyunun mantığına göre hazırlat her oyun için"): Son Viraj'ın bütün sesleri yeni: kart vk00…vk75, sınıf vs, olay vo, bölge vr, hava vh, parça vp, kombo vc, oyun olayı vx.
  tema.js `svSoz` sesi olayın sözünden bulur, sunucunun yolladığı ad yalnız yedektir; sunucu değişmedi. Tarifler sonviraj.txt; seçim kaossec.py ile ölçülerek yapıldı, kulakla dinlenmedi. Kural (her yeni oyun ve ses için): tarif oyunun mantığına göre yazılır, SES-TEMALARI "Ses tarifi yazma kuralı".
- Ses paketleri (27 Aralık): Expo bir güncellemede en çok 1000 dosya kabul eder; 19.4 ilk gönderimde bu yüzden reddedildi. Kart, kahraman, sınıf sesleri assets/paket/*.db dosyalarında yirmişer toplanır (araclar/stable-audio/listele.py yazar, tek tek sesler assets/ses'te kalır).
  src/ses/paket.js telefonda önbelleğe açar, açılamazsa oyunun genel sesi çalar. Yeni oyunun kart sesleri PAKETLI kalıbına ve ses.js PAKET_ON'a eklenir. Telefonda doğrulanmadı. testler/paket.test.js. Tarayıcı sınaması: window.__calinan.
- 20.0 (27 Aralık, Murat kendi tasarımını yazısız gönderdi: demir_taht_tasarim.zip; önceki üçü gibi oyuna eklendi. Aynı anda: "Oyunun tasarım dilini unutma ki sürekli aynı şeyleri düzelttirmek zorunda kalmayalım"): Demir Taht (src/oyunlar/demirtaht.js, demirtahtveri.js;
  şartname belgeler/DEMIR-TAHT.md, -KARTLAR, -HARITA, -METINLER). Benim yorumlarım demirtaht.js'in başında yazılı. Şartnamede olmayıp eklediğim iki kural: çarpma sura 5 hasar verir (yoksa oyuncu surun önünde turlarca kalıyordu, zarların yarısı boşa gidiyordu) ve 60, 120, 180 altına kart alma
  (altın birikip işe yaramıyordu). Bot kişiliği hükümdara göre kendiliğinden, ayarda sorulmaz (9.0 kuralı). Şartnamedeki ekran çizimi değil bizim düzenimiz kullanıldı. Akış Olay Ufku'nunkidir: d.adim + d.kuyruk; kazanç ve kayıplar `ver()` ile tek cümlede söylenir.
  Yeni bölge türü `krallik`. sade.js: ferman da tek rakibe sorulmadan oynanır, barışı bozacak kart hep sorar. Dil motoru: "35 altın" artık fiil sanılmaz. "Demir Taht" adı tanınmış bir dizinin tahtına benzer: mağazadan önce Murat'a hatırlat. testler/demirtaht.test.js.
  Denge (botlarla): Hazine Düşesi, Kara Yelken, Ejderha Beyi ve Siyah Gül güçlü; Işık Azizesi, Kızıl Simyacı, Ulu Mimar zayıf. Şartnamenin değerleri böyle.
- 20.1 (27 Aralık, Murat: "VoiceOver konuşurken sesler çok takılıyor, sesin seviyesi birden kısılıyor… başa dönüp duruyor"): 19.3'ün iPhone'da bozduğu iki şey. Sessiz döngünün oynatıcısı değişkende tutulmuyordu, bellekten silinince döngü susuyordu (`sessizP`);
  havuz oynatıcıları sık sık yeniden açıyor, yeni açılana da seekTo(0) uygulanıyordu, sarma çalma başladıktan sonra işleyince ses başa dönüyordu. iPhone'da sınır 60, kapatma 1,5 saniye sonra. Ses koduna dokununca iki platformu ayrı ayrı düşün. iPhone'da doğrulanmadı.

- 20.2 (27 Aralık, Murat: "Tarifleri kartın oyunda yaptığı işe göre… bu kuralı mevcut tüm oyunlara uygulayıp yeniden efektler üretmelisin ve bundan sonra da"): 27 oyuna 496 yeni ses. Tek kaynak araclar/stable-audio/ozgu.txt (ad, saniye, çeşit, sunucu olayı, söz kuralı, tarif);
  ozgu.py src/ses/ozgu.js'i ve üretim listesini yazar, toplu.py üretir, kaossec.py seçer ve yerleştirir. İlk uyan kural geçerlidir, özel söz kuralı üstte durur. Hiçbir ses iki oyunda ortak değildir (test denetler). tema.js'te mekân, ortam ve sıra sesi kaldı.
  Emlak Turu'nun altı ülke tahtası kendi seslerini korur, ülkeye özgü olmayan olaylarda ozgu'daki ses çalar. Kaos Düellosu, Demir Taht ve Son Viraj aynı gün bu kurala göre yapıldığı için yeniden üretilmedi. Yeni oyun: ozgu.txt'ye @oyun bölümü.

- 20.3 (27 Aralık, Murat: "farklede zar düğmesi var, zar atınca kayboluyor, bir puan toplayınca geri geliyor, okey de taşlar düğmeye göre bir yukarı bir aşağı kayıyor"): düğmeler yerinde durur. src/arayuz/yerinde.js oyunun sabit düğmelerini tanımlar, basılamayan soluk çizilir;
  değişen seçenekler (Farkle'de alınacak zarlar) yeri hep ayrılmış alandadır (EK). Durum satırı ve oyuncular satırı büyür, küçülmez (`useEnBuyuk`). Yeni oyuna YER satırı eklenir. Sınama: tarayıcıda düğme alanının üst kenarı oyun boyunca değişmemeli. Yalnız uygulama. testler/yerinde.test.js.

- 20.4 / 20.5 (27 Aralık, Murat: "masadan ayrıldım ama… aktif masalar listesinde benim ismim yazıyordu halen", sonra: "Eğer kendi isteğimle masadan ayrıldıysam geri döndüğümde botun yerine geçmemeliyim. Masa sahibi isterse bot ile benim yerimi değiştirir"):
  isteyerek ayrılanın koltuğuna gerçek bot oturur (sunucu.js `botaBirak`), dönen izler, kuran onu botun yerine geçirir. Bağlantısı kopan (45 saniye) ise dönünce yerini kendiliğinden alır, o kural değişmedi. SUNUCU İŞİ. Yüklenince Ana.js'teki `yerin` gereksizdir.
- 20.5 (27 Aralık, Murat: "zar at düğmesine basıyorum, sonra o düğme sırayı atla olması gerekiyor ama halen zar at diye okuyor voiceover. Fakat basınca sırayı atla işlevi gerçekleşiyor"): React Native iPhone'da silinen görünümü hemen yenisine verir (RCTComponentViewRegistry geri dönüşüm havuzu),
  yani key değiştirmek VoiceOver için yeni öğe demek DEĞİL. bilesen.js `Yuva`: her ad kendi görünümünde kalır, geçersiz olan gizlenir. Oyun ekranının bütün düğmeleri Yuva içindedir; adı değişebilen yeni düğme de öyle yapılır. Kartlarda hâlâ key yolu var, Murat kartta eski ad duyarsa aynı neden.
  Sınama: aynı DOM düğümünün aria-label'ı düğmelerde değişmiyor (21 oyun). iPhone'da doğrulanmadı.

- 21.0 (27 Aralık, Murat kendi tasarımını yazısız gönderdi: yilan_bogazi_tasarim.zip; önceki dördü gibi oyuna eklendi): Yılan Boğazı (src/oyunlar/bogaz.js, bogazveri.js; şartname belgeler/YILAN-BOGAZI.md, -HARITA, -KARTLAR, -METINLER). 2 ya da 4 kişi.
  Benim yorumlarım bogaz.js'in başında yazılı. Plan gizlidir (`d.gizli`, yalnız b.ozel); ağ oyununda sırayla kurulur, rakibin ne yaptığı söylenmez. Bot bütün turunu tek hamlede yollar ({k:'plan'}), kopya masada gizli bilgiyi silip (`gizle`) dener.
  Yapılmayanlar: kart yasaklama ayarı, başlangıç komuta ve mühimmatının ayrı ayrı seçilmesi, iki parmakla kaydırma kısayolları (yerine durum satırının rotorunda dört okuma). `surum: 21`. Denge (botlarla): Korsan, Hayalet, Zırhlı, Füze biraz güçlü; Siber, Amiral, İHA biraz zayıf.
  Dosya sayısı 941 oldu (sınır 1000): sıradaki oyunun olay sesleri de pakete konmalı.
  Yeni: `b.ara(ad, oy)` (ara beklemesinde kimin oyu gerektiği), çizim `tur: 'bogaz'`. Sesler bogaz.txt (yb, yu, yg, yq, yo, ys, yk), kart sesleri bogaz paketinde, ortam iklime göre değişir (oyun:sis, firtina, sakin). testler/bogaz.test.js.

- 22.0 (28 Aralık, Murat: "Okey 101 modunu okey oyununun içine oyun ayarlarından seçebildiğimiz oyun türüne ekler misin… sağ üst seçeneklere ve rotora izleyici ol açık kapalı seçeneği… takımlı oyunlarda eşimiz turu bitirdi ya da elendi, fakat halen sıra ona geliyor ve sırayı atla butonuna basmak zorunda kalıyor"):
  101: okey.js'in `tur` ayarı (`yuzbir`), kuralları okey101.js'te (2.3'te çıkan oyun geri geldi). Açılan perler düğmenin panelinde (derli.js `yuzbir`), 6 yeni ses. Eski "Oyun türü" (tek, eşli) artık "Oyuncular", kimliği `es` aynı.
  İzleyici: `izleyici` {v} isteği. Oyun başlamadan ya da bitince koltuğunu bırakır; oyun sürerken kapatan `m.oturacak`a yazılır, yeni oyunda yer varsa oturur (bekleyeDon). Kuran izleyici olursa masa öteki oyuncuya geçer, masada başka insan yoksa olmaz (benim kararım).
  İzleyici ekranında da Menü ve Seçenekler var, "İzlemeyi bırak" düğmesi kalktı. Takımlı oyunda bitirenin sırası yalnız Son Viraj'da geliyordu (şartname: destekçi modu): artık elinde arkadaşına yarayan kart (YARDIM) yoksa kendiliğinden geçer.
  Elenen oyuncu tur arasında "Beklemeden başla"ya basmak zorunda değil (masa.js `elendiMi`). Dosya sayısı 948: yeni oyundan önce ozgu sesleri de pakete alınmalı. testler/izleyici.test.js.

- 23.0 (28 Aralık, Murat kendi tasarımını yazısız gönderdi: hirsiz_polis_tasarim_ve_sesler.zip; öncekiler gibi oyuna eklendi): Hırsız Polis, ilk GERÇEK ZAMANLI oyun (kategori "Gerçek zamanlı"). src/oyunlar/hirsiz.js (masa akışı), hirsizsim.js (sürüş, saniyede 20 adım, saf),
  hirsizveri.js (araçlar, engeller, DUYURU sözleri), src/ekran/Canli.js (ekran), src/ses/surus.js (motor, siren, helikopter döngüleri), surussoz.js (olayın sesi ve sözü). Sunucu döngüsü `canliSur`, PROTOKOL "Canlı oyun". Şartname belgeler/HIRSIZ-POLIS*.md. `surum: 23`.
  Paketteki 363 ses KULLANILMADI: başka bir oyundan (Asphalt) çıkarılmış; depo ve güncelleme herkese açık. Murat "sadece deneyeceğiz" dedi, yine de konmaz; sesler hirsiz.txt ve hirsizdongu.txt'ten bizim. Murat'a söylendi.
  Benim yorumlarım hirsizsim.js başında; azami hızlar birbirine yakınlaştırıldı (PAY, botlarla ayarlandı), bu yüzden arabanın azami hızı söylenmez. Yapılmayan ayarlar: motor sesi kipi, hava sesi kipi, anlatım ayrıntısı; iki parmakla kaydırma yerine durum kutusunun rotorunda üç okuma.
  Sürüş alanı iPhone'da `allowsDirectInteraction` rolüyle doğrudan dokunma alanıdır: kod okunarak bulundu, TELEFONDA DENENMEDİ. Çalışmazsa alttaki düğmeler aynı işi yapar. Sesler ölçümle seçildi. Botlarla: eşit güçte hırsız yüzde 40 ile 65 arası kaçar, maç 2 dakika sürer.
  Ortam sesi artık paketten de çalar (ses.js `ortam`). Dosya sayısı 955, sınır denetimi 975: sıradaki oyundan önce ozgu sesleri de PAKETLI olmalı. testler/hirsiz.test.js. "Kara Şimşek" bilinen bir dizinin Türkçe adıdır: mağazadan önce hatırlat.

- 24.0 (28 Aralık, Murat kendi tasarımını yazısız gönderdi: kiyamet_meydani_tasarim.zip; öncekiler gibi oyuna eklendi): Kıyamet Meydanı, ikinci gerçek zamanlı oyun; kahraman boss'a karşı. src/oyunlar/kiyamet.js (masa akışı), kiyametsim.js (dövüş, saniyede 20 adım, saf),
  kiyametveri.js (10 kahraman, 10 boss, 7 arena, DUYURU), src/ekran/Arena.js (ekran), Meydan.js (çizim), src/ses/arena.js, arenasoz.js. Şartname belgeler/KIYAMET-MEYDANI*.md. `surum: 24`, `canliAra: 100`.
  Benim yorumlarım kiyametsim.js başında: "Arka" yönü yok; bossun canı şartnamedekinin 3,2, parçaları 2 katı (şartnamedeki canla maç yarım dakikada bitiyor, kahraman hep kazanıyordu); kahramana ve bossa küçük denge payları (GELEN, BCAN). Botlarla: eşit güçte kahraman yaklaşık yüzde 60 kazanır, maç 1,5 dakika.
  Yapılmayanlar: ayrı zorluk ayarı (botun gücü 9.0 kuralı), anlatım ayrıntısı ayarı, iki parmak kısayolları (yerine durum kutusunun rotorunda okumalar), seçimde ses önizlemesi. Şartnamenin andığı başka oyunlara ait ses havuzları KULLANILMADI, bütün sesler bizim.
  Parry telefonun saatine göre ölçülür (PROTOKOL). Sesler ölçümle seçildi. Dokunma alanı TELEFONDA DENENMEDİ. testler/kiyamet.test.js. Sıradaki oyundan önce ozgu sesleri de PAKETLI olmalı.

- 24.1 (28 Aralık, Murat: "bu yılan boğazı oyununda bi gariplik var… karşı hamlelerde yada bizim hamlelerimizde ilgili metinler yazmıyo bide sesler gelmiyo, mesela zepline saldırı ayarlıyorum sonucu belirtilmiyo"): kök neden: operasyonun bütün olayları (ortalama 11 ses, 450 harf)
  tek seferde geliyor, Masa.js yalnız son dört sesi çalıyor, uzun söz 10 saniye sonra yeni turun sözüyle kesiliyordu. Artık src/ekran/Operasyon.js: olaylar adım adım, kalkış ve sonuç sesiyle, söz bitince sonraki (iPhone'da announcementFinished); adımlar src/ses/rapor.js.
  Yeni tur başlasa da rapor bitene ya da düğmeye basılana dek durur. Son operasyon "Rapor" düğmesinde yeniden okunur. Silah seçilince sonuç durum satırında yazar (paneldeki seçim odak yüzünden yutuluyordu; bütün kutulu oyunlarda düzeldi). Zeplin, konvoy, ada, şamandıra vuruşu,
  kalkmayan saldırı, yerinde kalma, sis ve S.O.S. için 10 yeni ses (yt00…yt09, paketli). Sunucuda (yüklendi): hedefin adı ("15. kare" yerine "zırhlı zeplin"), menzil dışı uyarısı, "Son olaylar" rotoru. iPhone'da doğrulanmadı. testler/rapor.test.js.
  Aynı kusur (son dört ses) toplu olay yollayan öbür oyunlarda da olabilir (Olay Ufku, Demir Taht, Kaos): Murat söylerse RAPORLU'ya eklenir.

- 25.0 (29 Aralık, Murat kendi tasarımını yazısız gönderdi: sizma_hatti_tasarim.zip; öncekiler gibi oyuna eklendi): Sızma Hattı (src/oyunlar/sizma.js, sizmaveri.js; şartname belgeler/SIZMA-HATTI*.md). İki kişi: tim binaya sızar, savunan binayı kurar; roller her yeni oyunda değişir.
  Akış Yılan Boğazı'nınki: gizli plan, birlikte çözülen operasyon, adım adım rapor (rapor.js artık iki oyuna bakar). Benim yorumlarım sizma.js başında. Şartnamedeki sayılarla botlar arası bütün maçları savunan kazanıyordu; ayarlananlar: timin komutası 7 ya da 8, yıkım kartları 1,4 kat,
  tehdit sınırı 100 yerine 150, savunanın geliri 1, onarım turda bir, çekirdek odasına tek kat zırh, elinde 3 karttan az olana 2 kart, dış ateş son 8 kareye, açılan gedik sonraki operasyonda açık kalır. Botlarla saldıran yüzde 40 ile 45 kazanır, maç 14, 15 tur. Kimya timi zayıf, Siber ve Sessiz iyi.
  Yapılmayanlar: iki parmak kısayolları (yerine durum satırının rotorunda dört okuma). Şartnamenin andığı başka oyunların ses paketleri KULLANILMADI; 214 ses ve 14 kompleks ortamı bizim (sizma.txt, sizmaortam.txt, sizmases.py), ölçümle seçildi, kulakla dinlenmedi. Hepsi `w` paketinde, paket başına 120 ses.
  Dosya sayısı 973, sınır denetimi 985: SIRADAKİ OYUNDAN ÖNCE ozgu sesleri de pakete alınmalı. `surum: 25`. TELEFONDA DENENMEDİ. testler/sizma.test.js.

- 26.0 (29 Aralık, Murat kendi tasarımını yazısız gönderdi: kiyi_hakimiyeti_tasarim.zip; öncekiler gibi oyuna eklendi): Kıyı Hakimiyeti (src/oyunlar/kiyi.js, kiyiveri.js; şartname belgeler/KIYI-HAKIMIYETI*.md). Dosyaların içindeki çalışma adı "Takımada Kuşatması"; oyunun adı Murat'ın dosya adıdır. 2 ile 6 kişi, 4 ve 6 kişide iki takım.
  İLK EŞZAMANLI OYUN: herkes turunu aynı anda oynar (modülde `eszaman`, PROTOKOL "Eşzamanlı oyun"). Kendi adanda yapılan hemen olur ve yalnız sahibine okunur; gemi, casus, teklif gece işler. Gece raporu Operasyon.js'te, tek adımlık sakin gecede açılmaz.
  Benim yorumlarım kiyi.js başında. Şartnamede olmayan puanlar: yeni katman 3, sur yıkmak 5, baskını püskürtmek 3 (yoksa keşfe giden oyuncu geri kalıyordu). Bot bütün turunu tek hamlede oynar ({k:'bot'}, puanlı seçim, kopya masa yok). Botlarla: maç ortalama 20 tur, çoğu puanla biter, dikilitaş ve oyuncu elenmesi seyrektir; Mühendis, Tüccar, Madenci biraz iyi, Savaşçı ve Bataklık biraz zayıf.
  Yapılmayanlar: ısı göstergesi, zorluk ayarı (9.0 kuralı), ortak iskele ve ortak vahşi bölge (takımda), casus raporu paylaşımı, liderin 4 yuvalık çanta seçimi (yerine en çok 6 eşya). Şartnamenin andığı başka oyunların ses arşivleri KULLANILMADI; 341 ses ve 10 ortam bizim (kiyi.txt, kiyiortam.txt, kiyises.py), ölçümle seçildi, kulakla dinlenmedi.
  Takım arkadaşına kaynak verme "Adalar" panelinin başındadır (aynı adada yaşadıkları için ada satırına konamaz). Dil motoru: "2 odun" artık fiil sanılmaz. `surum: 26`. TELEFONDA DENENMEDİ. testler/kiyi.test.js. Dosya sayısı sınıra yakın: sıradaki oyundan önce listele.py'deki BOY notuna bak.

- 26.1 (29 Aralık, Bahtiyar, Murat iletti: Kaos Düellosu'nda "deste tekrar yenilensin yenilenmesin ayarı"): `deste` ayarı (yeni varsayılan, yok = eski kural). Biten deste oynanan, atılan, yanan kartlardan ve düşen birimlerin kartlarından karışır.
  Benim ekim: ilk karıştırma bedava, sonrakiler 10, 20, 30 can götürür; bedelsizken botlar arası maçların yüzde 15 kadarı 60 tur sınırına dayanıyordu, bedelle yüzde 1. Süren maçlar eski kuralla biter (`d.donus` yok). Sunucu işi.

- 27.0 (30 Aralık, Murat kendi tasarımını yazısız gönderdi: son_duduk_tasarim.zip; öncekiler gibi oyuna eklendi): Son Düdük (src/oyunlar/duduk.js, dudukveri.js; şartname belgeler/SON-DUDUK*.md). Futbol, `eszaman` oyun: iki taraf gizlice hamle seçer, ikisi de seçince pozisyon çözülür. 2 kişi maç, 4 ve 8 kişi eleme kupası (`sayilar`);
  kupada maçlar aynı anda, her biri kendi hızında (`d.maclar`), maçı süren öbür maçlardan yalnız tur atlayanı duyar. Söz tablosu SOZ: [yapanın, rakibinin, izleyenin duyduğu, ses]. Benim yorumlarım duduk.js başında; savunan ceza sahasında tek dokunuşta savunma + açılan listede kaleci seçer.
  Yüzdeler şartnameninkidir, ayarlananlar: son adamın penaltısı 35 yerine 22, uzun top ve uzaktan şut biraz düşük, hava markajı vuruşa göre 12 ile 26. Botlar yumuşak en iyi cevap (`karisik`) oynar. Botlarla: maç başına 2,2 gol, 35 pozisyon, yüzde 35 beraberlik; dizilişler ve tarzlar yüzde 46 ile 55 arası.
  Golde ve kaçan şutta tribün ikinci sestir (tema.js DD_TRIBUN). Saha çizimi `tur: 'saha'`, hep altı karta göre ölçülür, yeri oynamaz. 113 ses ve 3 stadyum ortamı bizim (duduk.txt, dudukortam.txt, duduses.py), `x` paketinde; ölçümle seçildi, kulakla dinlenmedi. `surum: 27`. TELEFONDA DENENMEDİ. testler/duduk.test.js.

- 27.0 (30 Aralık, Murat kendi tasarımını yazısız gönderdi: kure_avcisi_tasarim.zip; Son Düdük ile aynı sürümde): Küre Avcısı (src/oyunlar/kuresim.js motor, kureveri.js veriler, kure.js masa akışı, src/ekran/Kure.js + Kureler.js çizim, src/ses/kuresoz.js sözler ve ses sırası; şartname belgeler/KURE-AVCISI*.md).
  Üçüncü gerçek zamanlı oyun, tek kişiyle de başlar (enAz 1). Nişan telefonda hesaplanır, atış sunucuda işler: iki yan aynı motoru kullanır, kuresim.js değişirse SUNUCU DA yenilenmeli, yoksa okunan ile olan ayrılır.
  Benim eklerim: yarışta ve son kademede on atışta bir tavan iner (yoksa maç bitmiyordu); tek kişilik sonuçta kazandın sesi yok. Yapılmayanlar: zorluk ayarı (9.0 kuralı), anlatım ayrıntısı ayarı. Botlarla: tek kişilik oyun ortalama 185 atış, yarış 6 dakika.
  Sesler 211 tarif (kure.txt, kureses.py), `z` paketinde; ölçümle seçildi, kulakla dinlenmedi. Paket boyu 20'den 60'a çıktı (listele.py): dosya sayısı 1000 sınırından uzaklaştı, telefonlar eski paketleri bir kez yeniden indirir.
  Canlı oyun bitince son söz sonuç başlığında okunur (Masa.js `gorulen`), öbür canlı oyunlarda da. TELEFONDA DENENMEDİ. testler/kure.test.js.

- 27.1 (30 Aralık, Murat: "Bilgi yarışması oyunumuza her dile çevrilecek, yani global geçerliliği olan 200/300 soru daha ekler misin. Soruların şıkları hep aynı düzende olmasın"): 288 yeni soru, toplam 572. Yeni soru hep listenin SONUNA eklenir (süren oyun soruyu sırasıyla tutar), her ülkede geçerli ve değişmeyen bilgi olur.
  Şıklar zaten her soruda karışıyordu (ölçüldü: dört harf de yüzde 25). Benim ekim: aynı masada sorulan soru konu tükenene dek yeniden gelmez (`m.sorulan`). Şıklarda yanlış çeviriler düzeldi (At satranç taşı, Fil "Bishop", Al "Buy", Mısır ülke diye çevriliyordu; `bilgi` satırları <dil>-oyun.tsv'de). testler/bilgi.test.js.

- 27.2 (30 Aralık, Bahtiyar, Murat iletti: "son düdükteki gollerin sesleri çok cılız onları güçlendirsin"): gol sesleri katmanlı (araclar/stable-audio/golses.py, tarifler gol.txt): vuruş + golün kendi sesi + file, 6 desibel yüksek; tribün xt10 iki ayrı kayıttan iki kulaklı, 5 saniye, üç çeşit.
  kaossec.py xv, xt10 ya da xt11'i yeniden yazarsa ardından golses.py çalıştırılmalı (ham seçimler golham/). Paketteki seslerin _2, _3 çeşitleri artık çalar (ses.js secCesit). Yalnız uygulama.

- 28.0 (30 Aralık, Murat iki tasarımını yazısız gönderdi: patron_avi_tasarim.zip, halka_imparatorlugu_tasarim.zip; öncekiler gibi oyuna eklendi).
  Patron Avı (gerçek zamanlı, 2, 4, 6 kişi; mafya binalarda saklanan patronu korur, ekip arar): src/oyunlar/patron.js (masa akışı), patronsim.js (motor, saf), patronveri.js, src/ekran/Patron.js, Sehir.js (çizim), src/ses/patronsoz.js; şartname belgeler/PATRON-AVI*.md.
  Benim yorumlarım patronsim.js başında: ön cephe ve çatı hep açık; Ateş açılıp kapanır; sonsuz zayıf yedek tabanca; telsiz izi 20 saniyede bir patronun binasını verir, sahte telsiz yanıltır; iki parmak hareketleri yerine sinyal düğmesi. Botlarla ekip 1'e 1'de yüzde 55, 2'ye 2'de 43, 3'e 3'te 54 kazanır; oyun 3 ile 5 dakika.
  Teknoloji kimliği `tarayici`dır, `termal` silahtır: karıştırma.
  Halka İmparatorluğu (`eszaman`, 2 ile 4 kişi; bir kişi tahtı savunur, öbürleri üç halkadan geçip kuşatır): halka.js, halkakural.js, halkaveri.js, çizim `tur: 'halka'` (bolgeler.js); şartname belgeler/HALKA-IMPARATORLUGU*.md. Tur raporu Operasyon.js'te.
  Benim yorumlarım halkakural.js başında; mana gelirleri, kule hasarları ve 2-3 kişide sur hasarı (PAY) botlarla ayarlandı. Botlarla savunan 2 kişide yüzde 56, 3 kişide 52, 4 kişide 41 kazanır; oyun yaklaşık 18 tur.
  Yapılmayanlar (ikisinde de): zorluk ayarı (9.0 kuralı), anlatım ayrıntısı ayarı. Sesler patron.txt, halka.txt (paket `pv`, `rh`), ortamlar patronses.py, halkases.py; ölçümle seçildi, kulakla dinlenmedi. `surum: 28`. TELEFONDA DENENMEDİ. testler/patron.test.js, halka.test.js.

- 28.1 (30 Aralık, Bahtiyar, Murat iletti: Patron Avı'na "daha gerçekçi silah sesleri… olmazsa drive deki efektler klasöründeki… silah efektlerinden kullansın", "halka imparatorluğu oyunundaki seslerde çark döndürme sesi olsun… rapor okunurken gelen sesler çok cılız", "yürüme sesi 2 3 saniye geliyo halbuki daha uzun süre yürüdüğü oluyo"):
  Silahlar gerçek atış kaydıdır (gercek.py; Sonniss GDC 2016 paketi, Bahtiyar'ın Drive'ı). Lisans oyunda serbest bırakır, ses dosyası olarak dağıtmayı yasaklar: asıl ve işlenmiş tek dosyalar depoya KONMAZ, yalnız karıştırılmış assets/paket/pvgv.db durur (listele.py ona dokunmaz, paket.js çözer).
  Drive'daki öbür dosyaların bir kısmının kaynağı belli değil: kullanmadan önce dosyanın içindeki kayıt bilgisine ve Sonniss listesine bak. Drive bağlantısı 10 MB'tan büyük dosyayı indirmez.
  Adımlar yol boyunca süren döngü (adimses.py, patronsoz.js `adimSesi`). Halka: halkazengin.py (uzun, dolgun, yankılı; kaossec.py'den sonra çalışmalı), halkaların dönüşü ve plandaki çark cark.json'dan. Yalnız uygulama. Kulakla dinlenmedi, telefonda denenmedi.

- 28.2 (31 Aralık, Bahtiyar, Murat iletti: "koşma sesleri… tak tak tak tak şeklinde mekana göre adım sesleri gelirse daha iyi olur", "roket sesini daha doygun güzel bişeyle değiştirsin"; Murat: "Adım sesi hep aynı tonda demek istemiş"):
  dokuz zemin (pvad…; patronsoz.js ZEMIN bina ve alana göre, sokakta asfalt, varmaya 1,6 saniye kala o yerin zemini, harabede enkaz, tünelde su), her döngüde 12 ayrı adım, sol tok sağ parlak. adimses.py + adim.json. Adım döngüleri WAV kalmalı (m4a başta boşluk bırakır, tempo aksar).
  Roket ve Predator vuruşu roketses.py ile katmanlı. Tarifler araclar/stable-audio/adimroket.txt (71-74 ilk, 81-84 ikinci üretim). Yalnız uygulama; kulakla dinlenmedi, telefonda denenmedi.

- 29.0 (31 Aralık, Murat iki tasarımını yazısız gönderdi: makinist_tasarim.zip, son_davetli_tasarim.zip; öncekiler gibi oyuna eklendi). İkisi de gerçek zamanlı.
  Makinist (1 ile 3 kişi, aynı trende birlikte): src/oyunlar/makinist.js (masa akışı), makinistsim.js (motor, saf), makinistveri.js, src/ekran/Makinist.js, Hat.js (çizim), src/ses/makinistsoz.js; şartname belgeler/MAKINIST*.md.
  İLK ORTAK OYUN: modülde `ortak: true`, b.bitir'de `ortak: 'evet' | 'hayir' | 'puan'` (herkes kazanır, kaybeder ya da yalnız puan toplar); turnuvada yoktur. Benim yorumlarım makinistsim.js başında. Botlarla: 20 kilometreyi zor bot yüzde 55, orta 45, kolay 24 bitirir, 6, 7 dakika.
  Son Davetli (4 ile 8 kişi, gizli rol): davetli.js, davetlisim.js, davetliveri.js, src/ekran/SonDavetli.js, Konak.js (çizim), src/ses/davetlisoz.js; şartname belgeler/SON-DAVETLI*.md. Kişiye giden durum `goster`dedir: başkasının rolü, başka odadakiler, karanlıkta kimlik ve bildirilmemiş ölüm gitmez (test denetler).
  Benim yorumlarım davetlisim.js başında: ilerleme yüzdeleri yerine ortak görev sayısı, 7 ve 8 kişide iki katil, intikamcıya ilk 125 saniye saldırı yok, 13. dakikada gün ağarır, toplantıda hazır sözler (en çok üç). Öldürme beklemesi kişi sayısına göre botlarla ayarlandı (PAY.OLDUR).
  Botlarla: konuk yüzde 36 ile 60, katil 25 ile 46, bağımsız 7 ile 30 kazanır; oyun 3, 4 dakika. Kışkırtıcı 8 kişide güçlü.
  Yapılmayanlar (ikisinde de): zorluk ayarı (9.0 kuralı), anlatım ayrıntısı ayarı, iki parmak kısayolları (yerine durum kutusunun rotoru). Canlı ekranların ortak düğme sırası src/ekran/DugmeSirasi.js.
  Zip'lerdeki ses klasörlerinin kaynağı yazmıyordu, KULLANILMADI; sesler makinist.txt, makinistdongu.txt (makinistses.py) ve davetli.txt, davetliortam.txt (davetlises.py: yan odadan boğuk hâller), trenkonak.py (dolgunlaştırır; sırası dosyanın başında), paket `mk`, `sn`. Ölçümle seçildi, kulakla dinlenmedi. `surum: 29`. TELEFONDA DENENMEDİ. testler/makinist.test.js, davetli.test.js.

- 30.0 (1 Ocak 2027, Murat kendi tasarımını yazısız gönderdi: kule_hatti_tasarim.zip; öncekiler gibi oyuna eklendi): Kule Hattı (gerçek zamanlı, 2 kişi, iki köprülü kart düellosu): src/oyunlar/kulehatti.js (masa akışı), kulehattisim.js (motor, saf), kulehattiveri.js (54 kart, 10 arena kuralı, sözler),
  src/ekran/KuleHatti.js, Kopruler.js (çizim), src/ses/kulehattisoz.js; şartname belgeler/KULE-HATTI*.md.
  Benim yorumlarım kulehattisim.js başında: yürüyüş 1,6 kat yavaş, kule okunun hasarı 55 (şartnamede yoktu), rüzgar yarım bölge iter, kışla bir piyade yollar, yıldırım ve havan kuleye az işler, büyü yerini kendi seçer, ani ölümden sonra toplam can. Seçim süresi 4 saniye yerine ayarda 8, 12, 20; benim ekim: Tempo (Sakin yüzde 75).
  Botlarla: iki yan eşit kazanır, maç 3 dakika, kart kazanma oranları yüzde 37 ile 68 arası (Havan, Arbaletçi, Ejderha iyi; Rüzgar, Buzul, Yıldırım zayıf). Son deste telefonda (`kuleDeste`).
  Yapılmayanlar: zorluk ayarı (9.0 kuralı). Sesler Murat'ın zip'inden (1 Ocak: "Zipteki sesleri yükle lisanslı değil onlar"), yerleştiren kulehattizip.py; kaynakları dosyalarda yazmıyor, mağazaya göndermeden önce Murat'a sor.
  Zip'te karşılığı olmayan altı ses (khtik, khcek, khklonla, kholmaz, khzkamp, khzani) Stable Audio'dur. Bütünüyle bizim olan yedek: kulehatti.txt, kulehattiortam.txt (kulehattises.py), işlenmiş hâli 54376d7'de. Paket `kh`; kulakla dinlenmedi. `surum: 30`. TELEFONDA DENENMEDİ. testler/kulehatti.test.js.

- 31.0 (1 Ocak 2027, Murat ek paketi yazısız gönderdi: kule_hatti_ek_paket.zip): Kule Hattı'na 14 kart (toplam 68) ve onun 66 sesi. Şartname belgeler/KULE-HATTI-EK-1.md, sesler kulehattiek.py. `surum: 31`. KART'ta yeni kart 'kaya'dan ÖNCE, eskilerin sonuna eklenir (sıra numarası masada ve telefondaki destede durur).
  Benim yorumlarım: kazıcı seçtirmeden 3. bölgeye çıkar; mıknatıs yarım bölge iter, listesi MADEN; gülle 1 saniyede düşer, kuleye yüzde 25 işler (PAY.kizak; yoksa kızak maçların yüzde 78'ini kazanıyordu); ağ her düşmanı bir kez bağlar; akrebin zehri saniyede 25; geçit birimi kendi seçer; sahte kopya hasar vermez, rakibe söylenmez.
  İki hazır deste benim ekim: Makine akını, Tuzak ve pusu. Botlarla: kızak hâlâ iyi (yüzde 63), ağ ve mıknatıs biraz zayıf.
  Silindir ve zeplin `_loop` dosyaları sessiz gelmişti, dolusu 31.2'de kondu. Kesintisiz yürüyüş src/ses/kuleyuru.js. TELEFONDA DENENMEDİ.

- 31.1 (2 Ocak, Murat ekran kaydıyla: "kart çektiğimde ne çektiğimi çok geç okuyor", Exploding Kittens, 31.0). Kayıtta ölçülen: kart ele girdikten 0,7 saniye, patlayan kedide (odak taşınırken) 1,1 saniye, sonuç ekranında 2 saniye sonra okunuyor. Nedeni 18.4 ve `olaySoyle` beklemeleri.
  Aynı gün: "bülöf oynuyorum, bunun hamlelerini de çok geç okuyor". Blöf'te bot 1,9 saniyede bir oynuyor, blöf deyince okunan söz 5 saniye sürüyor: sözler birikiyordu. Bot artık son olanların harf sayısına göre bekler (sunucu.js `sozBekle`, SUNUCU İŞİ); rakibin hamlesi beklemeden kuyruğa girer, "Sıra sende" yüksek önceliklidir.
  Kendi hamlenin sonucu artık `hemenSoyle` ile yüksek öncelikli ve beklemesiz (bütün oyunlar, yalnız iOS 17+; Android eski yolda). Yalnız uygulama. iPhone'da doğrulanmadı: sonuç hiç duyulmazsa ya da iki kez okunursa önce buraya bak. Sınama: window.__hemen.

- 31.2 (2 Ocak, Bahtiyar, Murat iletti: "move ile looplar milimetrik olarak birleştirilecek hareket ettiklerinde, durduklarında da atak devreye girecek"; düzeltilmiş kule_hatti_ek_paket.zip). Başlangıç + döngü artık TEK dosya (khb…, 32 saniye, kulehattiek.py `ekle`), khd… kalktı; zamanlayıcıyla birleştirme geri gelmesin.
  Birim durduğu an ses kesilir, 250 ms bekleme yok. Yalnız uygulama. Ek yerleri ölçüldü, kulakla dinlenmedi, telefonda denenmedi.

- 31.3 (2 Ocak, Murat yazısız gönderdi: kule_hatti_ses_guncelleme.zip, 125 ses; yönergesi belgeler/KULE-HATTI-SES-1.md): birimlere özel yürüyüş (khb), vuruş (khw), yıkılış (khq), üç yeni iniş. Yerleştiren kulehattigun.py (sıra: kulehattises, kulehattizip, kulehattiek, kulehattigun); liste kulehattisoz.js OZEL.
  Sesin hangi karttan geldiğini sunucu artık olayda söyler (`c`); yüklenene kadar uygulama köprüdeki en yakın uygun birimden bulur (`kimden`, botlu maçlarda yüzde 99 doğru). Yürüyüş artık karta bağlıdır: sürüde en öndeki değişince baştan başlamaz.
  Yönergeye rağmen yapılmayan: süvari hücumunda 1,15 hız (isteğe bağlıydı). Sentor döngüsünün sonunda dosyanın kendi 0,45 saniyelik boşluğu var. Ölçümle yerleştirildi, kulakla dinlenmedi, telefonda denenmedi.

- 31.4 (2 Ocak, Bahtiyar, Murat iletti: "sesleri sahadaki birimlerle eşleştirdimi sanki bazı birimler için halen problemler var", "seslerle atılan adımları eşliyomu"). Her birim tek tek sahaya sürülüp dökülünce bulunanlar: kendi birimlerinin yürüyüşü hiç çalmıyordu; khb'si olmayan on birimin adımı dursa da 1,7 saniyede bir çalıyordu;
  köprü başına yarım saniyede tek vuruş çıktığı için birlikte vuranların biri hiç duyulmuyordu. Artık yürüyen her kart, iki yandan da (kendininki kısık), köprü başına en çok üç ses: `yuruyenler`, kesintisiz ve yürüdüğü kadar; khy sesleri silindi. Vuruş ve ölüm sınırı motorda kart başınadır (`duy`, SUNUCU İŞİ).
  Adımın temposu birimin hızına göre değişmez (yavaşlatılan ya da hızlanan birimde ses aynı hızda). Telefonda denenmedi.

- 32.0 (2 Ocak, Murat yazısız gönderdi: bilgi_yarismasi_soru_bankasi.zip, 3300 soru): Bilgi Yarışması'na 2776 Türkçe soru. Çeviren araclar/soru/banka.py (elenen, düzeltilen, çakışan listeleri içinde); sonuç belgeler/SORU-BANKASI.txt.
  Banka YALNIZ SUNUCUDA: sunucu/sorularTr.js, worker.js `bankaKoy`. Çevrilmedi; masadaki her oyuncunun dili Türkçe ise sorulur (`dil` isteği, `m.turkce`), yoksa SORULAR'daki 572 soru. Numarası 10000'den başlar, yeni soru sona eklenir.
  Benim eklerim: "Soruların zorluğu" ayarı (yalnız Türkçe uygulamada görünür), Karışık'ta konular sırayla, açıklama kendiliğinden okunmaz, durum satırının rotorunda "Önceki sorunun açıklaması". Doğru şıkkın yanındaki parantez cevabı ele veriyordu, kalktı; doğru şık yine de soruların yüzde 39'unda en uzunu.
  Eskiyebilecek sorular (rekor, ödül, kural) bankadadır: yanlış bildirilirse banka.py'de düzelt. TELEFONDA DENENMEDİ.

## Ses kuralı
- Murat (27 Aralık): "bu kuralı mevcut tüm oyunlara uygulayıp yeniden efektler üretmelisin ve bundan sonra da". Bütün oyunlarda ses tarifi kartın, taşın, hamlenin oyunda yaptığı işe göre yazılır (belgeler/SES-TEMALARI.md "Ses tarifi yazma kuralı"). Yeni oyunda sorulmadan uygulanır.

## Sunucu
- Galaktik'in Cloudflare hesabında ayrı Worker `masabasi`, ayrı Durable Object. Adresler src/sunucu/ayar.js (önce alan adı, sonra workers.dev yedeği); Murat yeni alan adı alınca başa eklenir.
- Yükleme: özel Deneme deposunun `masabasi-sunucu` dalında surum.txt'ye bu deponun commit'i yazılır → iş akışı yükler, iki sınama hesabıyla canlı dener, siler. O depoda BAŞKA DALA DOKUNMA.
- src/cekirdek, src/oyunlar ya da sunucu/ değişince SUNUCU DA YÜKLENMELİ, uygulama güncellemesinden ÖNCE; eski uygulama sürümü yeni sunucuyla çalışır kalmalı (istek adlarını silme).
- Her yükleme bağlantıları birkaç saniye koparır, masalar kalır. Oyuncu verisi canlıdır: alan silen ya da yeniden adlandıran değişiklikte eski kayıtları taşı.
- Canlı sınama hesapları `sinama_a/b/c` + 3-5 harf; yarım kalanlar sunucu açılışında silinir. Tarayıcıda yerel kip: window.__sunucu='yerel'; wrangler dev: 'ws://localhost:8787/baglan'.
- Mail gönderimi KAPALI. Murat (24 Aralık): galaktikimparatorluk.com üzerinden açılmayacak; bu oyunun kendi alan adı alınınca onun üzerinden açılacak. O zamana kadar "Parolamı unuttum" maili gitmez.

## Yayın
- Murat (26 Aralık): "Dakika yemeyen güncellemeleri bana tekrardan sormadan yayınlayabilirsin… düzelttikten sonra tekrar sormana gerek yok". İstediği düzeltme bitip sınanınca main'e sormadan gönderilir (bu depo herkese açık, dakika gitmez).
  Kapsam yalnız uygulama güncellemesi: sunucu yenilemesi (gizli Deneme deposu, yaklaşık 2 dakika) ve APK derlemesi için yine sorulur.
- Murat (27 Aralık): "Dakika harcayan güncellemeleri biriktirip toptan göndeririz". Sunucu işi bitince hemen yenileme teklif etme; burada biriktir, o isteyince ya da birkaç iş olunca tek seferde sor.
  SUNUCUDA BEKLEYEN: 31.3 ve 31.4, Kule Hattı: olaylarda kart numarası, birlikte vuran birimlerin hepsinin duyulması. 32.0, soru bankası.
- main'e gönderim → .github/workflows/expo-guncelleme.yml (testler + eas update --branch masabasi) → kayıt `yayin-kaydi` dalında,
  EXPO_GO_BAGLANTISI satırı. Anahtar yoksa atlar; o zaman Expo iş akışı yayin.yml (mcp workflow_run).
- runtimeVersion = sürüm 1.0.0. Aethelis APK'sı main kanalı 0.1.0'da; ona güncelleme gitmez.
- APK (15.1, 26 Aralık, Murat: "Bahtiyar için bu uygulamayı apk derler misin. Güncellemeleri alması için bağlamayı da unutma"): eas.json `apk` profili, kanal `masabasi` = güncelleme dalı. main'e her gönderim APK'ya da gider;
  src/arayuz/guncelleme.js indirir, ana ekranda "Yeni sürüm hazır" sorar. Yeni APK yalnız yerel paket (expo-*, react-native) ya da app.json yerel ayarı değişince gerekir; o zaman `version` de artırılır (runtimeVersion), yoksa eski APK bozuk güncelleme alır.
  Kanal dala kendiliğinden bağlanmadı; iş akışındaki `eas channel:edit` bağlar. Denetim: u.expo.dev/<proje> adresine expo-channel-name: masabasi, expo-platform, expo-runtime-version, expo-protocol-version başlıklarıyla curl, 200 ve son güncelleme kimliği gelmeli.
- Paket adı com.murat5561.masabasi (mağaza kaydı henüz yok).

## Test
- Tür ekranları: seçenekleri oyunAyar ile yükleyip 390x800 ve 375x647'de bak.
- `bun test --timeout 120000 testler` (N=oyun başına parti): bilgisayarlar birbirine karşı oynar; ekrandaki her hamlenin geçerliliği, metinlerde boşluk,
  satranç hamle sayıları, okey per çözücü kaba kuvvetle, iki oyunculu sunucu, gizli kart sızması.
- Görsel: `npx expo export --platform web --output-dir /tmp/web`, http.server, Playwright + /usr/bin/google-chrome, 390x844.
