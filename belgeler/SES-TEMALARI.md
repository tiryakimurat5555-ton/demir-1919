# Ses temaları

Murat'ın isteği (26 Aralık): her olay ve her oyun, oynanışına ve havasına uygun ses alsın. Kod: src/ses/tema.js. Bütün sesler gerçek kayıt gibidir, müzik ve bip yoktur.

## Kurallar
- Her oyunun bir mekânı vardır. Mekân dört şeyi belirler: ortam sesi, sıra sende, kazanma, kaybetme.
- Oyunun malzemesi kendi sesini çıkarır: kart, taş, zar, pul, çip, piyon.
- Aynı anlam aynı mekânda aynı sestir. Sıra sesi her mekânda kısa, belirgin ve diğer seslerden ayrıdır.
- Ortam sesi konuşmanın altında kalır, içinde müzik ve anlaşılır söz olmaz. Ayarlar'da Kapalı, Kısık, Normal.
- Menü, mesaj, masaya giren ve çıkan sesleri bütün uygulamada aynıdır.
- Arkadaş çevrimiçi olunca serçe, çevrimdışı olunca kanat çırpışı; özel mesajda bisiklet zili; masaya davette kapı zili.

## Mekânlar
| Mekân | Oyunlar | Ortam | Sıra sende |
|---|---|---|---|
| Mahalle kahvesi | Pişti, Batak, Okey, Tavla | uzak konuşmalar, çay bardakları | çay bardağında kaşık |
| İtalyan meydanı | Scopa | meydan kahvesi, güvercinler | espresso fincanı |
| Kumarhane salonu | Doksan Dokuz, Blöf | sakin salon, uzak çipler | karıştırılan çipler |
| Oturma odası | Uno, Papaz Kaçtı | duvar saati | kupaya vuran kaşık |
| Soba başı | Kızma Birader, Tombala | çıtırdayan soba | kupaya vuran kaşık |
| Yol | Bin Mil | giden arabanın içi | kısa korna |
| Kedili oda | Exploding Kittens | mırlayan kedi | miyav |
| Bozkır kampı | Mangala | kamp ateşi, cırcır böceği | koyun çanı |
| Sahil terası | Domino | dalga, ağustos böceği | bardakta buz |
| Korsan gemisi | Yalancı Zar | gıcırdayan tahta, dalga | gemi çanı |
| Orta Çağ hanı | Farkle | şömine, uzak kalabalık | masaya vuran maşrapa |
| Satranç kulübü | Satranç | ayaklı saat | satranç saati |
| Park | Dama | kuşlar, yaprak | bisiklet zili |
| Okul bahçesi | Connect 4, Taş Kâğıt Makas | uzakta oynayan çocuklar | bisiklet zili |
| Savaş gemisi | Amiral Battı | rüzgâr, dalga | gemi düdüğü |
| Yarışma stüdyosu | Bilgi Yarışması | bekleyen seyirci | zil |
| Sınıf | Kelime Avı | kalem sesleri | cetvel |
| Tren garı | Emlak Turu | geniş salon, uzak ayak sesleri | kondüktör düdüğü |
| İtalya | Emlak Turu, İtalya tahtası | kanal suyu, uzak sesler | küçük kilise çanı |
| İngiltere | Emlak Turu, İngiltere tahtası | sokakta yağmur | saat kulesi |
| Almanya | Emlak Turu, Almanya tahtası | akşam meydanı | guguklu saat |
| Japonya | Emlak Turu, Japonya tahtası | bahçede dere, bambu | taşa vuran bambu |
| Mısır | Emlak Turu, Mısır tahtası | Nil kıyısı | deve çanı |
| Amerika | Emlak Turu, Amerika tahtası | gece çayırı, cırcır böceği | uzak yük treni |
| Bahçe | Hafıza | fıskiye, kuşlar | kadeh |
| Yarış pisti | Son Viraj | aracın bulunduğu ortama göre değişir: şehir, otoyol, dağ rüzgârı, ıslak orman, çöl rüzgârı; 76 kartın, 8 sınıfın, 25 olayın, 10 parçanın her birinin kendi sesi | sinyal kolu |
| Taş arena | Kaos Düellosu | meşaleler, uzak yankı | gong |
| Kale avlusu | Demir Taht | mevsime göre değişir: bahar avlusu, yaz tarlası, sonbahar yağmuru, kış rüzgârı | kalkana iki vuruş |
| Savaş gemisi güvertesi | Yılan Boğazı | iklime göre değişir: açık deniz, sis, fırtına, sakin su | küpeşteye iki vuruş |
| Uzay gemisi | Olay Ufku | kabin havalandırması; iç katta çekirdeğin kalın uğultusu | telsiz bibi |

## Kaos Düellosu
Murat'ın isteği (27 Aralık): "Özellikle Kaos Düellosu oyunu için benzersiz kaliteli ses efekleri ürettir." O güne dek 400 kart 32 ses paylaşıyordu.
- Her kartın kendi sesi vardır: kd000…kd399, sıra kaosveri.js'teki karakter × 20 + kart. Tuzak patlayınca kendi kartının sesi çalar, kurulurken hep aynı tuzak sesi (rakip hangisi olduğunu anlamasın).
- 20 kahramanın sesi kg00…kg19: seçilince ve kahraman gücünde. Rakibin gizli seçiminde herkeste aynı ses.
- Olaylar kx…: vuruş (3 çeşit), zırh, kırılan zırh, zehir, yanma, kanama, sersemleme, susma, birim gelmesi, vurulması, düşmesi, kart çekme, tur bitirme.
- Pahalı kart daha uzun sürer: 1,6, 1,9 ya da 2,3 saniye. Kartın sesinden 0,42 saniye sonra vuruş gelir.
- Tarifler araclar/stable-audio/kaos.txt ve kaosolay.txt, üretim toplu.py, seçme ve yerleştirme kaossec.py. Yeni kart eklenince kaos.txt'ye de satır eklenir.

## Demir Taht
Murat'ın tasarımı (27 Aralık). Hiçbir sesi başka oyunla ortak değildir.
- 64 kartın her birinin kendi sesi vardır: da01…da40 ortak kartlar, da41…da64 imza kartları.
- dg00…dg11 hükümdar (seçilince ve ferman yayımlayınca), dk00…dk13 konsey olayları, dz00…dz11 hükümdarın hikâyesi, de00…de11 hikâyenin sonu, dm00…dm14 Mühürlü Kader.
- dx…: zar, adım, sura çarpma (ahşap, taş, diken ayrı), sur dikme, sur yıkılması, kale alma, vergi, gelir, meydan savaşı, Zindan, fidye, barış, ihanet, ejderha, mevsimler, kalkan, kale hasarı, tamir, moral.
- Gizli hendeğin yeri ve gizli görev sesten anlaşılmaz: görev sesini yalnız sahibi duyar.
- Kartın sesinden 0,42 saniye sonra sonucu gelir. Tarifler araclar/stable-audio/demirtaht.txt, seçme ve yerleştirme kaossec.py.

## Halka İmparatorluğu
Mekân: uçurumun üstündeki kale. Her kulenin, büyünün, birimin, ejderin, canavarın, kartın ve olayın kendi sesi vardır: rhkule, rhsov, rhbir, rhejd, rhdev, rhkart, rholay… Halkaların sesi büyüklüğüne göredir (rhcev0 en kalın); plana halka çevirme konunca çark kurulur (rhcark). Rapor sesleri uzun ve kale yankılıdır (halkazengin.py). Ortam: rüzgâr; ritüel sürerken uğultu, taht 90'ın altına inince kuşatma, Boşluk Fırtınası'nda fırtına. Tarifler araclar/stable-audio/halka.txt.
## Kule Hattı
Mekân: orta çağ savaş alanı. 54 kartın her biri sahaya kendi sesiyle iner (khc + kart); vuruş, yürüyüş ve yıkılış sesleri malzemeye göre ortaktır (khv, khy, kho). Köprü sesi kendi yanından gelir (s sol, g sağ), kulene yakın olan gürdür. Yürüyüş sesi birim yürüdüğü sürece kesintisizdir, iki yandan da duyulur (kendi birimlerin kısık), köprü başına en çok üç. Ortam: ordu kampı, savaş alanı, ani ölüm. Seslerin çoğu Murat'ın paketinden (kulehattizip.py), yedek tarifler kulehatti.txt, kulehattiortam.txt. Ek paketin 14 kartı kulehattiek.py ile yerleşir, çeşitli sesler rastgele çalar. Silindir, zeplin, akrep ve semender yürürken sesi kesintisizdir: başlangıç ve döngü tek dosyada, örnek örnek eklenmiştir (khb…, src/ses/kuleyuru.js); durduğu anda susar, vuruş sesi gelir.
Ses güncellemesi (31.3, KULE-HATTI-SES-1.md, kulehattigun.py): 38 birimin daha kendi kesintisiz yürüyüşü (khb + kart), 19 birimin kendi vuruşu (khw + kart), 42 birimin kendi yıkılışı (khq + kart) var; hangi kartta ne olduğu kulehattisoz.js OZEL listesindedir, listede olmayan türünün ortak sesini çalar.

## Makinist
Mekân: gece kaçan tren. Motor (buhar, dizel, maglev) ve ray sesi süren döngüdür, hız arttıkça hızlanır; kazan 90'ı geçince alarm çanı sürer. Yaklaşan engel kendi sesiyle ve kendi rayından gelir (mky + engel, s sol, g sağ). Ortam yol durumuna göre değişir (tünel, sis ve rüzgâr, kum, buz, çöl). Tarifler makinist.txt, makinistdongu.txt.

## Son Davetli
Mekân: fırtınalı konak. Her işin kendi sesi vardır (snis + iş); yan odadan aynı ses duvardan boğuk gelir (snu + iş), uzak odadan gelmez. Çan, cam, şalter, telefon ve kapı bütün konakta duyulur. Her odanın kendi ortamı, karanlığın ve toplantının ayrı ortamı vardır. Ses kimin yaptığını söylemez. Tarifler davetli.txt, davetliortam.txt.

## Patron Avı
Mekân: gece şehir. Her silahın ayrı ateş sesi vardır (pv + silah), kendi ateşin yakından, başka binadaki uzaktan kısık duyulur. Atışlar gerçek kayıttır (gercek.py). Yürürken adımlar varana dek sürer, zemin mekâna göre değişir (dokuz zemin), adımlar birbirinden farklı tondadır, ağır silahla yavaşlar. Ortam bulunduğun yere göre değişir: sokak, bina içi, kumarhane, akaryakıt istasyonu, harabe. Tarifler araclar/stable-audio/patron.txt.
## Küre Avcısı
Oyun kulakla nişan alınarak oynanır, bu yüzden nişan sesleri çok kısadır ve sözün altında kalır: za0 açı, za1 eşleşme zili (solda s, sağda g), za2 duvardan sekme, za3 kilitli ya da iş görmez hedef, za4 küre değiştirme.
Her yaratığın üç sesi vardır: zb belirme, zv vurulma, zd düşme (sıra kureveri.js YARATIK). zo oyun olayları (atış, patlama, dökülme, tavan, özel küre, güçlendirme), zk mağara ortamı ve sonuç. Bir atışın sesleri src/ses/kuresoz.js `atisSesleri` ile küre yol aldıkça sıraya girer, en çok 13 ses. Tarifler kure.txt; sağ sol ayrımı ve ortam kureses.py.

## Son Düdük
Sesi yapılan iş verir (dudukveri.js SOZ dördüncü sütun): xh top sendeyken, xs savunmanın kazandığı top, xd hakem, xv gol vuruşu, xk kaçan şut, xt tribün, xz sıra ve sonuç, xa stadyum ortamı (açık, yağmur, rüzgâr). Golde ve kaçan şutta tribün ikinci sestir (tema.js DD_TRIBUN). Tarifler duduk.txt.

## Kıyı Hakimiyeti
Mekân oyuncunun adasıdır: on adanın kendi ortam sesi (jx00…jx09) sahneyle (`a0`…`a9`) değişir. 341 kısa ses olayın adıyla sunucudan gelir ve hepsi paketlidir; tarifler araclar/stable-audio/kiyi.txt'te.
Aileler: jb ortak bina, jo özel bina, ju birim, je eşya, ji imza ekipmanı, js şema, jl lider, jm kıyı savunması, jk keşif katmanı (tehdidin sesi), jy iyi olay, jd dengeli olay, jt kötü olay, jc ada kültürü, jr takımada olayı, jf efsane (uyanış ve yenilgi), jg genel (tur, toplama, ticaret, deniz, baskın, gece).

## Sızma Hattı
Bütün sesleri kendine özgüdür (sizma.txt): wa saldıran kartı, wd savunan kartı, wy kompleks yapısı, wb tim ve komutan yeteneği, wm seçim, ws tepkime, wk karşı önlem, wo saha olayı, wg genel, wx kompleksin ortamı. Olayın sesi sunucunun yolladığı addır.

## Yılan Boğazı
Murat'ın tasarımı (27 Aralık). Sunucu sesi adıyla yollar, söz kuralı yoktur.
- 61 kartın her birinin kendi sesi vardır: yb01…yb36 taktik, yb41…yb60 imza, yb61…yb65 prototip. yu00…yu09 ulti, yg00…yg09 komutan, yq00…yq05 cebin içi, yo00…yo09 yol olayı, ys00…ys09 S.O.S., yk00…yk03 iklim.
- yb + söz oyunun olaylarıdır: silahın hazırlanması (ybkur…), kalkışı (ybat…) ve vuruşu (ybvur…) ayrı seslerdir; karıştırıcı, yem, batarya ve devriye avcısı saldırıyı ayrı seslerle durdurur.
- Plan yaparken çalan sesleri yalnız sahibi duyar; rakip mayın bıraktığını tek ortak sesten anlar, yerini anlamaz.
- Tarifler araclar/stable-audio/bogaz.txt (üretirken ek konur, dosyanın başında yazar).

## Hırsız Polis
- Sürüş baştan sona sesle anlaşılır. Motorun perdesi hıza ve vitese göre değişir (src/ses/surus.js), polisin sireni yaklaştıkça yükselir, helikopter ve yol ayrı döngüdür. Her araba tipinin kendi motoru vardır (hpm…).
- Uyarıların sol ve sağ hâli vardır (sonda s, g): ses engelin bulunduğu yandan gelir, iki şerit kapalıysa kapalı yanın ağırlığından. Şerit değiştirme sesi de gidilen yandadır.
- hp… sürüş olayları, hpc… neye çarpıldığı, hpo… yol olayı, hpa… on bölgenin ortamı. Hepsi `hp` paketlerindedir. Tarifler hirsiz.txt ve hirsizdongu.txt; üretim toplu.py, tek vuruş seçimi kaossec.py, döngü, ortam ve yan sesler hirsizses.py.

## Oyunların kendi sesleri
Her oyunun sesleri araclar/stable-audio/ozgu.txt'te, oyunun başlığı altında yazılıdır: hangi olayda çaldığı ve tarifi. İki oyun aynı sesi kullanmaz. Mekânın ortam ve sıra sesi ortak kalır.

## Ses tarifi yazma kuralı
Murat (27 Aralık): tarifler her oyunda oyunun mantığına göre yazılır. Kartın adına değil oyunda ne yaptığına bakılır: hareket veren kart motor ve hızlanma, durduran kart fren, koruyan kart metal kilit duyurur. Her kartın, kahramanın ve olayın kendi sesi olur, ortak ses kullanılmaz. Tarif somut tek bir olayı anlatır; uyumu düşük çıkan yalınlaştırılıp yeniden üretilir.

## Kıyamet Meydanı
- Her kahramanın vuruşu, üç yeteneği ve iki ultisi, her bossun hazırlığı, vuruşu, iki saldırısı, iki öfkesi ve yaralanması ayrı sestir (kiyamet.txt). Hiçbiri iki karakterde ortak değildir.
- Hazırlık uyarısı `qu`: ortadan gelen sabit perde, alçak yükselen perde ve gümbürtü, yüksek inen perde ve ıslık, havadakine de vuran hızlı titreyen perde ve cızırtı. Doruğu tam 2 saniyededir; hazırlık süresi neyse o hızda çalınır, doruk darbedir. Yanı s ve g dosyalarındadır.
- `qgping` parry anıdır, başka hiçbir yerde kullanılmaz. Arena ortamı uyarıların altında kalır (-32 LUFS).

Yılan Boğazı (24.1): yt00-yt05 vurulanı söyler (zeplin, konvoy, ada, şamandıra; son darbeler ayrı), yt06 kalkmayan saldırı, yt07 yerinde kalma, yt08 sis, yt09 S.O.S. yanıtı. Operasyonda kalkış sesi önce, vuruşun sesi 0,85 saniye sonra gelir.
