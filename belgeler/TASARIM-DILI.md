# Masabaşı tasarım dili

Her ekran, oyun ve ses buradaki kurallara uyar. Yeni bir şey eklenirken önce burası okunur; kural yetmiyorsa önce kural yazılır.

## Fikir: altı nokta
Bir zarın altı yüzü ile dolu bir braille hücresi aynı şekildir: iki sütun, üç satır, altı nokta. Masabaşı'nın işareti budur.
- Logo, altı noktalı fildişi bir taştır.
- Her oyunun taşında adının ilk harfi braille ile kabartılır (Okey → o). Süs değildir, okunur.
- Bekleme göstergesi noktaların sırayla dolmasıdır. Başka dönen simge kullanılmaz.
Cesur olan tek öğe budur; çevresindeki her şey sakin kalır.

## Renk
| Ad | Kod | Görevi |
|---|---|---|
| mürdüm | #2B1029 | uygulamanın zemini, masa örtüsü |
| örtü | #3F1B3C | masanın ortası, bölümler |
| kenar | #7E5579 | ince ayırıcı çizgiler |
| fildişi | #FFF3DA | taşlar, kartlar, ana yazı |
| safran | #FFC145 | yalnız "sıra sende" ve ekrandaki tek ana eylem |
| çini | #5FE0CF | seçili olan, gidilebilen yer |
| nar | #FF9285 | hata, ceza, tehlike |
Oyun türlerinin rengi yalnız oyun taşının alt kenarında görünür: kart nar, taş safran, zar çini, tahta leylak, zekâ yaprak yeşili.
Yazı ile zemin arasındaki karşıtlık en az 7:1. Renk tek başına bilgi taşımaz: şekil, yazı ya da simge de aynı bilgiyi verir
(renkli kartlarda her rengin ayrı şekli vardır). "Yüksek karşıtlık" teması aynı adları siyah, beyaz ve sarıyla doldurur.

## Yazı
Tek yazı ailesi: Atkinson Hyperlegible Next. Braille Institute'un az görenler için çizdirdiği, birbirine benzeyen harfleri (I l 1, O 0) ayıran yazıdır.
Ölçek 15, 17, 20, 26, 34. Başlık 800, düğme ve ad 700, metin 400. Kısa etiketler büyük harfle yazılmaz. Ayarlarda üç yazı boyu vardır.

## Biçim
- **Taş**: basılabilen her şey. Fildişi ya da örtü renginde, köşesi 10, alt kenarı 4 birim kalın. Basınca aşağı iner. Ana eylem safran taştır; bir ekranda en çok bir tane bulunur.
- **Satır**: listeler kutu kutu bölünmez; ekran boyunca uzanır, ince çizgiyle ayrılır.
- **Kart, okey taşı, zar, domino**: gerçek nesne oranında, fildişi, yazıları iri.
- Gölge, cam efekti, renk geçişi kullanılmaz. Derinliği yalnız taşın alt kenarı verir.
- Yazılar sola dayalıdır. Dokunma alanı en az 48 birimdir.

## Ekran düzeni
Üstte geri taşı (masada solda Menü, sağda Seçenekler) ve başlık, ortada içerik, altta ekranın eylemleri. Oyun ekranı hep aynı sıradadır:
oyuncular (tek satır) → durum şeridi → masa → elin → eylemler. 27 oyunun hepsi bu sırayı ve aynı bileşenleri kullanır.
Bir bilgi ekranda bir kez okunur:
- Oyuncular tek duraktır: "Sen 14 puan. Deniz 12 puan". Kişi başına tek bilgi (`oyuncuKisa`, yoksa `oyuncular` metninin ilk parçası); dokununca ayrıntılarıyla okunur.
- Yerdeki kart, zar, dizi yalnız çizimdir, ekran okuyucu atlar (sessizMi); bilgisi durum satırında bulunmak zorundadır. Boşsa çizilmez.
- Bölüm başlığı yalnız ekranda birden çok bölüm varsa yazılır (Okey: Perlerin, Kalan taşların). "Yer", "Elin" yazılmaz.
- Elin kartları ekrana sığan en büyük ölçüdedir (elEni): az kart iri, çok kart küçük; oyun kaydırma istemez. Papaz, Kız, Vale kendi büstlerimizdir (gorsel.js RESIMLI).
- Yer boşken masa kesik çizgili boş bir yuva gösterir, ekran zıplamaz. Tavlada zarlar ve kırık pullar tahtanın ortasındaki çubuktadır.
- Tahta karesinde önce yer, sonra taş okunur: "a2, piyonun", "a7, rakip piyon". Boş harfler toplanır: "3 boş, A".
- Aynı kartlar tek duraktır: "100 mil, 2 tane". Seyrek kullanılan ayar (taşların dizilişi) Seçenekler'dedir.

- Oyun ekranı baştan sona doludur, boş yarı kalmaz: durum üstte, masa örtüsü ortada boşluğu doldurur (Bolge `buyur`), elin hep altta, düğmelerin hemen üstündedir. Tahtalar boşluğun ortasında durur.
- Elin ve yerdeki kartlar ortalanır, sıralar dengeli bölünür (5 kart: 3 + 2). Istakadaki okey taşları sola dayalıdır.
- Oyuncular eşit sütunlardadır: 2 ve 4 kişi ikişer; 3, 5, 6 kişi üçer ve bilgisi adının altında; 7, 8 kişi dörder.
- Çok bilgili oyunlar (Olay Ufku, Kaos Düellosu, Son Viraj, Demir Taht, Yılan Boğazı, Sızma Hattı, Kıyı Hakimiyeti, Son Düdük, Halka İmparatorluğu) da tek ekrana sığar: ekranda yalnız çizim, elin (ikişerli kart kutusu) ve düğmeler durur. Gemi, bölge, birim, harita gibi listeler altta hep aynı yerde duran düğmelerin
  panelindedir (src/arayuz/derli.js KUTU). Yeni böyle bir oyunda listeyi ekrana dizme, KUTU'ya yaz. Çizim, kartlardan artan yere göre küçülür. Sınama: 390x800, yazı 1.36'da kayma payı 0 olmalı.
- Böyle bir oyunda soru sorulurken de düğmeler yerinde kalır: seçenekler üstte, çizim altında artan yerde (yer yoksa çekilir), Harita düğmesi hep altta. Vazgeçme düğmesi ("Geç", "Alma", "Bitir") safran olmaz; safran yalnız asıl eylemdir.

## Sabit üst bölüm
- Uzun liste kayarken üst şeridin altındaki şu öğeler yerinde kalır (`Sabit`; sayfada `ust`, sekmede `Govde ust`): alt sekmeler, oyunda oyuncular ve durum satırı, sonuç başlığı, izlemede durum, beklemede masa bilgisi, sohbet yazı kutusu, Sıralama'nın oyun seçimi, giriş ekranlarının başlığı.
- Panelde başlık ve kapatma düğmesi sabittir, yalnız arası kayar. Yazı yazılırken kapatma düğmesi çekilir, yer klavyeye kalır.
- Sabit bölüm ekranın yarısını biraz aşarsa (çok büyük yazı) kendi içinde kayar; içerik hiç kesilmez.

## Anlatım kesilmesin
- Bir öğe sıra değişince silinip yeniden kurulmaz: aynı anahtar, aynı bileşen (Pressable) kalır; yalnız etiketi ve rolü değişir. Yoksa VoiceOver odağı yeni öğeye düşürür, onu baştan okur ve o anki sözü keser.
- Basılan düğme hamleden sonra kayboluyorsa odak hemen durum satırına taşınır (Masa.js `basilan`); yoksa VoiceOver "Geri"ye sıçrar ve sözü keser. Durum satırında okunan söz duyuruda yinelenmez.
- Aynı iş hep aynı yerdedir: Farkle'de "puanı al" sol altta, "zar at" sağ altta durur (`yan`), puanlı zarlar üstünde alt alta listedir (`eylemKol: 1`).
- Oyuncunun kendi hamlesinin sonucu (çektiği kart, attığı zar) hiç bekletilmez: `hemenSoyle`, 90 harfe kadar; iOS 17 ve sonrasında kesilmez. Odak durum satırına ya da sonuç başlığına taşınırsa orada yinelenmez.
- Öbür oyun olayları `olaySoyle` ile söylenir (300 ms bekler, yeni oyunda 1000 ms). Oyun başlarken odak elle taşınmaz.

## Derli toplu ekran
- Yan yana düğmeler hep eş genişliktedir (`Izgara`): kısa adlar dörder, uzunlar ikişer, tek kalan sırayı doldurur. Ana eylem (safran) hep en altta ve en sondadır; oyun içinde, masada ve sonuçta aynı yerdedir.
- Hesap, ayar ve salon işleri satırdır; satırların içinde düğme bulunmaz. Oyunlar her yerde alt alta listedir (`KategoriListesi`, `OyunListesi`): solda küçük oyun çizimi, sağında adı.
- Boş ekran tek başına yazı değildir: çizim, bir cümle ve yapılacak iş (`BosEkran`).
- Her ekran olabildiğince tek bakışta görülür; kaydırma son çaredir. Uzun metin, uzun liste ve az kullanılan işler panelde ya da kapalı bölümde durur.
- Oyunda hiçbir şey yer değiştirmez (Murat, 27 Aralık): oyunun düğmeleri basılamadığı an kaybolmaz, yerinde soluk durur; elin, taşların ve tahtanın yeri sıra değişince kaymaz (`yerinde.js`).
- Sadelik (oyun içi düğmeler dışında): işe yaramayacağı anda düğme gösterilmez. Sunucu bağlı değilken davet, masa numarası, sıra süresi; masada başka insan yokken sohbet ve oyunu bırakma çıkmaz.
  Bir iş ekranda bir kez bulunur, iki ayrı düğmesi olmaz.
- Uygulamanın kökünde altta dört sekme vardır (`Sekmeler.js`): Oyunlar, Mesajlar, Arkadaşlar, Profil. Seçili sekme "Seçili, …" diye okunur, bekleyen varsa sayısı eklenir. Sekmenin içinde üstte alt sekmeler (`AltSekmeler`, hep tek sırada soldan sağa, alt sıraya bölünmez): Mesajlar'da Özel mesajlar ve Genel sohbet; Arkadaşlar'da Arkadaşlarım, Gönderilen istekler, Gelen istekler, Engellenenler; Profil'de Bilgilerim ve Oyunlarım. Sekme değişince odak sekmede kalır.
- Oyunlar sekmesi alt alta tek sütun listedir (`Satir`, solda ikon): Yeni masa kur, Günün oyunu, Kurulu masalar, Kayıtlı masalar, Turnuva, Sıralama, Ayarlar. Oyun içi Menü ve Seçenekler de aynı biçimde listedir; kutu ve yan yana düğme kullanılmaz (Murat'ın isteği). Sol üstünde Menü durur.
- Oyuna dokunmak masayı kurar; ara sayfa yoktur. Masada yalnız kuran oturur ve masa Kurulu masalar listesine düşer. "Oyunu başlat" hep görünür, oyuncu yetmezken soluktur ve üstünde kaç kişi gerektiği yazar. Bot Seçenekler'den eklenir; gücü rastgeledir, hiçbir yerde yazmaz. Yanında yalnız "Bot" yazar, "bilgisayar" denmez.
- Masada iki düğme vardır (beklerken, oyunda, sonuçta aynı): sağ üstte Seçenekler oyunla ve masayla ilgili her işi (`MasaSecenekleri`), sol üstte Menü uygulamanın kendi işlerini (`UygulamaMenusu`) alt alta listeler. Oyunun kuralları Seçenekler içindeki Oyun ayarları satırındadır ve oyun başına hatırlanır. Masadayken ana ekrana dönülmez: masadan yalnız Seçenekler içindeki Masadan ayrıl ile çıkılır, uygulama yeniden açılınca masaya gelinir. Seçenekler düğmesinin rotorunda Bot ekle, Masayı gizli yap, Masadan ayrıl vardır.
- Menü geri taşı olmayan her ekranda sol üsttedir (sekmeler, masa); her yerden ulaşılması gereken işler oraya konur (src/ekran/Menu.js).
- Yeni masa ekranı beş satırlık kategori listesidir: İskambil, Özel kartlar, Taş, Zar, Tahta ve zekâ. Dokununca o kategorinin oyun listesi yeni ekranda açılır; geri kategorilere döner. Turnuva da oyunu aynı yoldan seçtirir. Oyun seçimi: kuralı kısa, karşılıklı, eğlenceli.
- Üst üste sıralar (Altıncı Alır, trenler, şehirler) `siralar` bölgesidir: her sıra ekran okuyucuda tek öğe, "ad, içerik, sayı" biçiminde okunur.
- Üstteki bildirim 2 saniyede kalkar, düğmeleri örtmesin.
- Ayar tek satırdır: solda adı, sağda değeri; basınca seçenekler açılır.
- Boş bölge gösterilmez (`gizleBos`). Oyun bitince yalnız sonuç kalır, masanın son hali istenirse açılır.
- Tahta oyunlarında (Satranç, Dama, Tavla, Amiral Battı) tahta her zaman tümüyle ekrandadır, ekran okuyucu açıkken de; hamle tahtadan yapılır: taşa dokun, gidilebilir kareye dokun. Taş seçilince odak yerinde kalır, gidebileceği yerler okunur ve tahtanın altında listelenir. Rotorda tek adımda oynanır.
- Mümkünse seçim yaptırmak yerine hazır hamle verilir (Farkle: "Tek 1, 100 puan").
- İpucu ve Hamleni geri al: Seçenekler'in ilk satırları ve durum satırının rotor eylemi; yalnız botlara karşı. İpucu bildirimle görünür ve okunur.
- Kazanınca Kutlama (src/arayuz/kutlama.js) bir kez renkli nokta döker; ekran okuyucu görmez, hareketi azalt açıksa çizilmez.
- Menü'de Online oyuncular (alfabetik) ve Ayarlar vardır; masada sekmeler olmadığı için Mesajlar ve Arkadaşlar da eklenir. Oyuncu satırına dokunmak profilini açar, rotorda yapılabilecekler vardır. Sohbetlerde yazı kutusu üstte, en yeni yazı ilk sırada. Oyuncuyla yapılabilecek her iş tek listeden gelir (kisiEylemleri).

## Canlı oyun ekranı (Canli.js)
- Üstte tek durum kutusu: son duyuru, uzaklık, hız ve can. Dokununca hepsi okunur, rotorunda üç kısa okuma vardır. Ortada yolun kendisi, altta yeri ve adı hiç değişmeyen düğmeler.
- Yolun çizildiği alan iPhone'da doğrudan dokunma alanıdır: tek parmakla çekmek şerit ve hız değiştirir, iki dokunuş asıl işi yapar. Android'de ayarlanabilir öğedir. Aynı işler düğmelerde de vardır.
- Dövüş alanı (Arena.js) aynı kurala uyar; kahramanda alan ikiye bölünür: sol yarı kalkan, sağ yarı vuruş, basılı tutmak sürdürür. Uyarının dört yüksekliği dört ayrı ses biçimidir, yalnız renkle ya da yalnız sözle ayrım yapılmaz.
- Nişan ekranı (Kure.js): açı her değiştiğinde yön, duvar, sıra, renk ve ne olacağı bu sırayla tek solukta okunur; yeni açı öncekini keser. Her rengin kendi şekli vardır. Atıştan sonra ne olduğu, yeni küre ve tam ortadaki hedef okunur.
- Hazır olmayan düğme soluktur ama basılır; basınca nedeni söylenir. Bekleme süresi yalnız yazıda durur, etikete girmez.
- Son Davetli'de sekiz oda düğmesi iki sırada durur; toplantıda aynı iki sırada kişiler vardır, sıra sayısı değişmez. Kimlik gerektiren her seçim (kime, hangi oda, hangi iz) panelde satırla yapılır.
- Kule Hattı'nda eldeki kart düğmesi `yuva`dır (DugmeSirasi.js): kart değişince VoiceOver eski adı okumasın diye her ad kendi görünümünde durur. Kart seçiliyken köprü düğmesi oraya sürer, seçili değilken köprüyü okur; kartın rotorunda da Sola sür, Sağa sür vardır.
- Söz en çok birkaç sözcüktür ve önce ne olduğunu, sonra ne yapılacağını söyler ("Barikat, sol açık"). Önemli söz öncekini keser; önemsizi araya girmez. Uyarının sesi engelin bulunduğu yandan gelir.

## Hareket
Yalnız bir şeyin değiştiğini göstermek için: taş basılınca iner, yere düşen kart yerine oturur, zar döner. 200 milisaniyeyi geçmez
(zar 450). Telefonda hareketi azalt açıksa hiçbiri oynatılmaz.

## Ses
Bütün sesler gerçek kayıt gibidir: kâğıt, taş, zar, tahta, cam, zil, kapı, insan. Çalgı ezgisi, bip ve yapay efekt kullanılmaz.
Her oyunun bir mekânı vardır (Pişti kahvede, Farkle handa, Amiral Battı savaş gemisinde). Mekân ortam sesini, sıra sesini, kazanma ve kaybetme seslerini belirler; malzeme (kart, taş, zar, çip, piyon) kendi sesini çıkarır. Tablo ve kurallar belgeler/SES-TEMALARI.md, eşleme src/ses/tema.js. Menü, mesaj, masaya giren çıkan ve hata sesleri bütün uygulamada aynıdır. Yeni oyuna mekân seçmeden ses verilmez. Sık duyulan seslerin iki ile dört çeşidi vardır.

## Anlatım (ekran okuyucu)
- Olaylar kısa cümleyle söylenir; oyuncunun kendisi için "attın", başkası için "Defne attı".
- Etikette önce durum gelir: "Seçili, Kupa 5", "Oynanmaz, Karo 9". 
- Etiketler kısadır; üstteki satırda yazan bilgi düğmede yinelenmez. Kullanım ipucu okunmaz.
- Elden kart çıkınca odak aynı sıradaki karta geçer.
- Adı değişen öğe yeni öğe olur: anahtarı yeri + adıdır, elde kartın adıdır. VoiceOver aynı öğenin eski adını okuyabilir, duyulan ile oynanan farklı olur. Basılan öğe yenilenince odak onda kalır (bolgeler.js Dokun, sonBas).
- İki parmakla çift dokunma (iPhone) ya da durum satırına dokunmak oyunun o anki durumunu okur. İki parmakla Z hareketi geri gider.
- Rotor eylemleri (Eylemler): iki adım isteyen her iş rotorda tek adımdır. Kartın oynanma yolları, taşın gidebileceği yerler, oyunun düğmeleri, ayarın değerleri,
  listedeki kaydın işleri. Rotordaki her iş ekranda düğme olarak da bulunur; yalnız rotorda duran iş olmaz (okuma eylemleri dışında). Eylem adı düğmenin adıyla aynıdır.
- Kartta yalnız kartın kendi yolları (ve çoklu seçimde seçimin eylemleri) bulunur. Oyunun düğmeleri ve okuma eylemleri yalnız durum satırındadır.
- Süs olan her çizim ekran okuyucudan gizlidir.

- Az önce okunan yinelenmez: rakibin hamlesi okunduktan sonra yalnız "Sıra sende" denir (gorunum.kisa). Sonucu değiştirmeyen ayrıntı ("ortadan taş çekti") okunmaz, Olan bitenler'de durur (sus).
- Oyuncunun kendi adı ona okunmaz: "Yaman senden kart çekti", "Sen başlıyorsun" (banaGore).
- Çoklu seçimde her dokunuş sonucu söyler: "Seçildi, 3 seçili", "Seçildi, 200 puan". Düğme de seçimi yazar: "3 kartı As diye at".
- Oyuncu satırı kişiden bağımsız yazılır ("toplanan 12 kart"), çünkü "Sen" için de aynı metin kullanılır.

## Dil
Düğme ne yapıyorsa onu söyler: "Masayı kur", "Elini aç, 104". Aynı işin adı her yerde aynıdır. Hata iletisi neyin olmadığını ve ne yapılacağını söyler, özür dilemez.

## Yazı kutuları
- Yazı kutusu yalnız `Girdi` ile konur ve `Sayfa`, `Panel` ya da `YaziAlani` içinde durur. Biri yazılırken klavyenin hemen üstünde "Sonraki kutu" (altında kutu varsa) ve "Klavyeyi kapat" çıkar.
- Klavyenin bitti tuşu alttaki kutuya geçer, son kutuda işi yapar ya da klavyeyi kapatır; bunun için ekranda ayrıca kod yazılmaz.
- İki parmakla geri hareketi önce klavyeyi kapatır, klavye kapalıysa geri gider. Yazılan kutu kendiliğinden yukarı kayar.
- Klavye nasıl kapanırsa kapansın ekran okuyucu yazılan kutuda kalır, başlığa dönmez.
