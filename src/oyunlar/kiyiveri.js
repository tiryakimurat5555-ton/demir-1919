// Kıyı Hakimiyeti'nin verileri: adalar, binalar, birimler, eşyalar, keşif katmanları ve olaylar. Tasarım Murat'ın şartnamesi (belgeler/KIYI-HAKIMIYETI*.md), kurallar kiyi.js'te.
// Kaynak anahtarları: o odun, t taş, e erzak, m malzeme (şartnamedeki yağ ve lif), s0…s8 adaların özel kaynağı, s9 Kurucu Yazıtı
export const KAYNAK = { o: 'odun', t: 'taş', e: 'erzak', m: 'malzeme', s0: 'çelik', s1: 'kristal', s2: 'kara barut', s3: 'şifalı reçine', s4: 'saf cevher', s5: 'kürk', s6: 'ipek', s7: 'zehir özü', s8: 'bakır dişli', s9: 'Kurucu Yazıtı' };

// Ada: ad, halk, vahşi bölge, lider, liderin canı, liderin özelliği, gece özelliği
export const ADA = [
  ['Demir Kıyı', 'Savaşçı', 'Kızıl Kanyon', 'Kılıç Ustası', 34, 'Çelik kılıçla başlar, keşifte ve baskında 3 güç fazladır', 'Baskına gelen her gece karşı darbe yer, 4 güç kaybeder'],
  ['Kristal Kayalıkları', 'Büyücü', 'Yankılı Kule', 'Kristal Okuyucu', 28, 'Soğuktan etkilenmez, keşifte 1 kristal fazla bulur', 'Zehrin ve soğuğun zararı yarıya iner'],
  ['Barut Koyu', 'Korsan', 'Batık İskele', 'Kaptan', 30, 'Uzak adaya 1 gecede varır, iskeleyi yarı fiyata kurar', 'Üç gecede bir kıyıya sandık vurur'],
  ['Yeşil Kök', 'Şifacı', 'Kızılçam Korusu', 'Bitki Hekimi', 30, 'Her gece 4 can yeniler', 'Köy her gece 1 erzak az yer'],
  ['Derin Damar', 'Madenci', 'Çökmüş Galeri', 'Damar Kazıcısı', 32, 'İkinci ve üçüncü katmanın ödülü iki kattır', 'Fırtına ve don köye zarar vermez'],
  ['Ak Sırt', 'Avcı', 'Donmuş Geçit', 'Kuzey Avcısı', 32, 'Soğuktan etkilenmez, her keşifte 2 erzak getirir', 'Adaya çıkan düşmanın gücü dörtte bir düşer'],
  ['Altın İskele', 'Tüccar', 'Eski Gümrük', 'Kervanbaşı', 28, 'İskelesi olmadan pazara gider, her ticarette 2 puan fazla alır', 'Her gece 1 odun, taş ya da erzak gelir'],
  ['Boz Sazlık', 'Bataklık', 'Çürük Bataklık', 'Simya İzcisi', 28, 'Zehirden etkilenmez, kıyı savunmasını yarı fiyata kurar', 'Casuslar binaların yarısını göremez'],
  ['Çark Tepesi', 'Mühendis', 'Saat Kulesi', 'Çark Ustası', 30, 'Her yeni binada 1 odun az öder', 'Üç turda bir 1 eylem hakkı fazladır'],
  ['Bazalt Hisarı', 'Tapınak', 'Mühürlü Zindan', 'Kalıntı Muhafızı', 30, 'Dikilitaşta 1 özel kaynak az ödenir', 'Surlara 10 ekler'],
];
export const BAZALT = 9;

// Ortak binalar: ad, Sv 1 bedeli, çağ, ne yapar (seviyelere göre)
export const BINA = [
  ['Ocak ve kulübeler', { o: 3, t: 1 }, 1, ['5 köylülük yer, ocak 50', '7 köylülük yer, ocak 75', '9 köylülük yer, ocak 100']],
  ['Oduncu kampı', { o: 2, t: 1 }, 1, ['Oduncu başına 2 odun', 'Oduncu başına 3 odun', 'Oduncu başına 4 odun']],
  ['Taş ocağı', { o: 3, t: 1 }, 1, ['Taşçı başına 2 taş', 'Taşçı başına 3 taş', 'Taşçı başına 4 taş']],
  ['Tarla', { o: 2, t: 1 }, 1, ['Çiftçi başına 2 erzak', 'Çiftçi başına 3 erzak', 'Çiftçi başına 4 erzak']],
  ['Zanaat tezgâhı', { o: 3, t: 2 }, 1, ['Eşya yapılır', 'Eşyalar 1 kaynak ucuz', 'Eşyalar 2 kaynak ucuz']],
  ['Kışla', { o: 4, t: 2 }, 2, ['4 birimlik yer', '7 birimlik yer', '10 birimlik yer']],
  ['Kıyı iskelesi', { o: 4, t: 2 }, 2, ['Gemi yapılır', 'Gemiler 1 odun ucuz', 'Gemiler 2 odun ucuz']],
  ['Sur ve nöbet kulesi', { o: 3, t: 3 }, 1, ['Sur 20', 'Sur 35', 'Sur 50']],
];
export const SUR = [0, 20, 35, 50], OCAK = [0, 50, 75, 100];
// Bir kez açılan toplama yerleri
export const YER = [
  ['Kıyı enkazı', { o: 2, t: 1 }, 1, 'İki gecede bir 1 odun, taş ya da erzak ile 1 malzeme getirir'],
  ['Özel damar çukuru', { o: 2, t: 2 }, 2, 'Her gece adanın özel kaynağından 1 çıkarır'],
];
// Özel binalar, ada başına üç: ad, seviyelere göre değer, anlatım ({v} değer). Bedelleri çağa göre: OZBEDEL
export const OZBEDEL = [{ o: 3, t: 2, s: 2 }, { o: 4, t: 3, s: 3 }, { o: 5, t: 4, s: 4 }];
export const OZEL = [
  ['Çelik Dökümhanesi', [2, 3, 4], 'Liderin gücüne {v} ekler'], ['Talim Alanı', [1, 1, 2], 'Her birime {v} güç verir'], ['Savaş Borusu Kulesi', [6, 9, 12], 'Baskına giden orduya {v} güç verir'],
  ['Kristal Ocağı', [10, 15, 20], 'Sura {v} ekler'], ['Serap Sunağı', [60, 80, 95], 'Casusu yüzde {v} yakalar'], ['İlim Kubbesi', [4, 6, 8], 'Lidere 2 güç, sura {v} verir'],
  ['Barut Mahzeni', [4, 6, 8], 'Sura vuran orduya {v} güç verir, barut fıçısı 1 kaynak ucuz'], ['Hızlı Tersane', [2, 3, 4], 'Uzak adaya 1 gecede varılır, baskında {v} kaynak fazla yağmalanır'], ['Kaçakçı Pazarı', [1, 2, 3], 'Pazarda 2 kaynağa özel kaynak alınır, {v} malzeme de gelir'],
  ['Şifa Çadırı', [6, 8, 10], 'Lider her gece {v} can yeniler'], ['Simya Bahçesi', [3, 2, 1], '{v} gecede bir panzehir ya da can iksiri verir'], ['Gizli Ağaç Gözcüsü', [2, 3, 4], 'Keşifte tehdidin eşiği {v} düşer'],
  ['Derin Kuyu Ocağı', [2, 3, 4], 'Her gece {v} taş, 1 saf cevher çıkarır'], ['Usta Atölye', [1, 2, 3], 'Bina yükseltmek {v} taş ucuz'], ['Zırhlı Kasa', [50, 75, 100], 'Baskında kaynakların yüzde {v} kadarı korunur'],
  ['Kürk İşliği', [3, 2, 1], '{v} gecede bir 2 kürk verir, soğuk lidere işlemez'], ['Avcı Kulübesi', [2, 3, 4], 'Her gece {v} erzak, 1 kürk getirir'], ['Buz Duvarı', [15, 20, 25], 'Sura {v} ekler'],
  ['Büyük Ticaret Limanı', [1, 2, 3], 'Pazara gitmek eylem hakkı istemez, turda {v} kez'], ['Takas Evi', [4, 5, 6], 'Oyuncularla her takasta {v} puan fazla'], ['Kiralık Muhafız Hanı', [6, 9, 12], 'Köyün savunmasına {v} güç verir'],
  ['Zehir Kazanı', [4, 6, 8], 'Baskına giden orduya {v} güç verir'], ['Bataklık Kapanı', [4, 6, 8], 'Adaya çıkan düşman {v} güç kaybeder'], ['Gaz Feneri', [5, 10, 15], 'Gece yaratıkları ve korsanlar gelmez, sura {v} ekler'],
  ['Mekanik Kule', [6, 9, 12], 'Köyün savunmasına {v} güç verir'], ['Dürbün Evi', [50, 65, 80], 'Komşu adaların seferlerini ve sahte söylentiyi haber verir, casusu yüzde {v} yakalar'], ['Otomatik Değirmen', [1, 2, 3], 'Her gece {v} odun, {v} erzak üretir'],
  ['Obsidyen Fırını', [2, 3, 4], 'Ağır birimlere {v} güç verir'], ['Taş Nöbetçi Kulesi', [20, 25, 30], 'Sura {v} ekler'], ['Yazıt Arşivi', [1, 2, 3], 'Dikilitaşta {v} özel kaynak az ödenir'],
];
// Birimler, ada başına üç (ön hat, menzilli, ağır): ad, güç, saldırıda ek, savunmada ek, anlatım. Ağır birim sura iki kat vurur
export const BIRBEDEL = [{ e: 2, o: 1 }, { o: 2, e: 1 }, { o: 4, t: 3, s: 1 }];
export const BIRIM = [
  ['Kızıl Kalkanlı', 5, 0, 1], ['Ciritçi', 4, 2, 0], ['Ağır Koçbaşı', 8, 0, 0],
  ['Kristal Muhafız', 4, 0, 2], ['Kıvılcım Atıcı', 4, 1, 1], ['Kristal Topu', 8, 2, 0],
  ['Pala Tayfası', 4, 2, 0], ['Çifte Tabancalı', 4, 2, 0], ['Seyyar Top', 8, 2, 0],
  ['Kızılçam İzcisi', 4, 0, 2], ['Reçine Okçusu', 4, 0, 2], ['Kök Mancınığı', 8, 0, 0],
  ['Demir Kazmacı', 4, 1, 1], ['Kundakçı', 4, 0, 2], ['Tünel Kazıcı', 8, 1, 0],
  ['Buzul Mızrakçısı', 4, 1, 1], ['Kırağı Okçusu', 4, 0, 2], ['Ayı Süvarisi', 8, 2, 0],
  ['Kiralık Kılıç', 4, 2, 0], ['Kervan Arbaletçisi', 4, 0, 2], ['Zırhlı Araba', 7, 0, 3],
  ['Sazlık Kargıcısı', 4, 1, 1], ['Üfleme Borucu', 5, 0, 0], ['Asit Atıcı', 8, 2, 0],
  ['Çarklı Piyade', 4, 0, 1], ['Kurmalı Arbaletçi', 4, 0, 3], ['Buharlı Şahmerdan', 8, 1, 0],
  ['Taş Bekçisi', 5, 0, 2], ['Lav Sapanı', 5, 1, 0], ['Obsidyen Golem', 9, 0, 0],
];
export const GEMI = [
  ['Ticaret gemisi', { o: 3, t: 1 }, 2, 'Pazara gider, oyunculara takas götürür'],
  ['Casus teknesi', { o: 2, e: 1 }, 2, 'Bir adanın surunu, ordusunu ya da kaynağını öğrenir'],
  ['Savaş gemisi', { o: 5, t: 2, s: 1 }, 3, '30 can, 8 güç. Kıyını korur, abluka kurar, çıkarmaya eşlik eder'],
  ['Çıkarma gemisi', { o: 4, t: 2, s: 1 }, 3, 'Orduyu başka adaya taşır'],
];
// Kıyı savunması, ada başına iki: ad, değer, tür (g saldıranın gücü düşer, v savunmaya eklenir, c casus yakalar yüzde, i haber verir, z gemiler gecikir, y saldıranın gücü yüzde düşer, k ağır birimin sura iki katı kalkar, a ağır birim gücü düşer, l yağma azalır, u ocak direnci), anlatım
export const KIYI = [
  ['Mızraklı Barikat', 5, 'g', 'Çıkarmanın gücü 5 düşer'], ['Okçu Mazgalı', 4, 'v', 'Savunmaya 4 güç'],
  ['Kristal Ayna Çiti', 80, 'c', 'Casusu yüzde 80 yakalar'], ['Yankı Çanı', 1, 'i', 'Yola çıkan çıkarmayı haber verir'],
  ['Sualtı Fıçısı', 6, 'g', 'Çıkarmanın gücü 6 düşer'], ['Sahte Liman Feneri', 1, 'z', 'Çıkarma ilk gelişinde 1 gece gecikir'],
  ['Dikenli Çalı Duvarı', 3, 'g', 'Çıkarmanın gücü 3 düşer'], ['Reçine Tütsüsü', 25, 'y', 'Çıkarmanın gücü dörtte bir düşer'],
  ['Demir Raylı Siper', 1, 'k', 'Ağır birimler sura iki kat vuramaz'], ['Çökertme Tüneli', 5, 'a', 'Ağır birimle gelen çıkarmanın gücü 5 düşer'],
  ['Buz Kazığı Hattı', 4, 'g', 'Çıkarmanın gücü 4 düşer'], ['Çığ Tuzağı', 25, 'y', 'Çıkarmanın gücü dörtte bir düşer'],
  ['Zincirli Liman Ağzı', 1, 'l', 'Baskında yağma yarıya iner'], ['Gümrük Kulesi', 80, 'c', 'Casusu yüzde 80 yakalar'],
  ['Asitli Hendek', 5, 'g', 'Çıkarmanın gücü 5 düşer'], ['Çamur Tuzağı', 5, 'a', 'Ağır birimle gelen çıkarmanın gücü 5 düşer'],
  ['Kurmalı Kapan', 5, 'g', 'Çıkarmanın gücü 5 düşer'], ['Çarklı Kapı', 15, 'u', 'Ocağın direncine 15 ekler'],
  ['Obsidyen Dikeni', 4, 'g', 'Çıkarmanın gücü 4 düşer'], ['Lav Hendeği', 6, 'v', 'Savunmaya 6 güç'],
];
// Eşyalar: ad, bedel, tek kullanımlık mı, anlatım
export const ESYA = [
  ['Meşale', { o: 1, m: 1 }, 1, 'Karanlıkta ve soğukta 3 güç. Barut yakınında 3 can yakar'],
  ['Kürk pelerin', { s5: 2, o: 1 }, 0, 'Soğuk işlemez, soğuk katmanda 3 güç. Bataklıkta 1 güç eksiltir'],
  ['Demir kalkan', { s0: 2, t: 1 }, 0, 'Yenilince 4 can az gider, hayvana ve askere karşı 2 güç. Bataklıkta 1 erzak yer'],
  ['Çelik kılıç', { s0: 2, o: 1 }, 0, 'Lidere 4 güç, taş düşmana karşı 2'],
  ['Ağır balyoz', { s0: 2, t: 2 }, 0, 'Taş düşmana karşı 6 güç. Hızlı hayvana karşı 1 güç eksiltir'],
  ['Kehribar mührü', { s1: 2, t: 1 }, 0, 'Büyüye ve yankıya karşı 5 güç'],
  ['Panzehir', { s3: 2 }, 1, 'Zehre karşı 5 güç, zehirli tuzağı siler'],
  ['Can iksiri', { s3: 2, e: 1 }, 1, 'İçince lider 12 can kazanır'],
  ['Avcı ağı', { o: 2, m: 1 }, 1, 'Hızlı hayvana karşı 4 güç, 1 erzak getirir. Dev düşmana işlemez'],
  ['Barut fıçısı', { s2: 2, o: 1 }, 1, 'Baskında sura 25 vurur, kilitli kapıyı açar'],
  ['İzci dürbünü', { s8: 1, o: 1 }, 0, 'Katmanın eşiğini 1 düşürür'],
  ['İpek pelerin', { s6: 2, m: 1 }, 0, 'Geri çekilince ganimet düşmez'],
  ['Tuzak kiti', { s8: 1, s0: 1 }, 1, 'Tuzağa karşı 6 güç, kapanı söker'],
  ['Ateş oku', { o: 2, m: 1 }, 1, 'Buzdan düşmana 5 güç'],
];
// Adaya özel lider ekipmanı: ad, güç, anlatım
export const IMZA = [
  ['Kızıl Çift Balta', 5, 'Baskında 3 güç daha'], ['Kıvılcım Asası', 4, 'Sura 6 ekler'], ['Çifte Çakmaklı', 4, 'Baskında 2 kaynak daha yağmalar'], ['Reçine Yayı', 3, 'Her keşifte 4 can yeniler'], ['Elmas Kazma', 4, 'Göçük ve kaya zarar vermez'],
  ['Kırağı Mızrağı', 4, 'Soğuk zarar vermez'], ['Mühürlü Hançer', 3, 'Lider düşse de ganimetin yarısı kalır'], ['Zehirli Hançer', 5, 'Zehir zarar vermez'], ['Kurmalı El Arbaleti', 4, 'Tuzaklar zarar vermez'], ['Obsidyen Çekici', 5, 'Taş düşmana karşı 3 güç daha'],
];
// Kayıp şemalar: ad, anlatım. Bir maçta en çok üçü bulunur
export const SEMA = [
  ['Buz Kıran Pruva', 'Buz ve fırtına gemilerini geciktirmez'], ['Sessiz Kürek', 'Casusunun yakalanma ihtimali yarıya iner'], ['Yıldız Pusulası', 'Uzak adaya 1 gecede varılır'], ['Fırtına Çanı', 'Gece olaylarının sura zararı yarıya iner'],
  ['Sahte Korsan Bayrağı', 'Kara Yelken sana saldırmaz'], ['Ateş Yağı Bombası', 'Baskında sura 15 vurur, efsaneye karşı 5 güç'], ['Şifacı Tütsüsü', 'Her savaşta 1 birim az kaybedersin'], ['Demir Halatlı Koçbaşı', 'Ağır birimler 3 güç daha vurur'],
  ['Altın Terazi', 'Her ticarette 1 odun, taş ya da erzak da gelir'], ['Çelik Yaylı Arbalet', 'Menzilli birimlere 1 güç'], ['Sızdırmaz Ambar', 'Taşkında ve yosunda kaynak gitmez'], ['Usta Kazma', 'Keşifte 1 özel kaynak daha çıkar'],
];
// Keşif katmanları: yer, tehdit, eşik, tür, bedel (kaynak; i: gereken eşya seçenekleri), ödül, söylenti. Türler: hayvan, hizli, insan, tas, dev, tuzak, buyu, zehir, soguk, karanlik, kaya
const K = (ad, teh, es, tur, bedel, odul, soy) => ({ ad, teh, es, tur, bedel, odul, soy: soy || 0 });
export const KATMAN = [
  [K('Yamaç Patikası', 'Vahşi domuz', 4, 'hayvan', {}, { o: 2, e: 1 }), K('Eski Kamp', 'Çapulcu izci', 6, 'insan', {}, { t: 2, s0: 1 }), K('Kanlı Boğaz', 'Demir pençeli kurt sürüsü', 9, 'hizli', { e: 1 }, { s0: 3 }), K('Çökmüş Kışla', 'Zırhlı iskelet nöbetçi', 12, 'insan', { i: [[2]] }, { s0: 2, m: 1 }), K('Kanyon Zirvesi', 'Kızıl Kılıç Muhafızı', 16, 'insan', { e: 2, i: [[2, 3]] }, { s9: 1, s0: 4 })],
  [K('Dış Avlu', 'Kaya yılanı', 4, 'hizli', {}, { t: 2, o: 1 }), K('Kırık Merdiven', 'Yankı tuzağı', 6, 'buyu', {}, { s1: 2 }), K('Kapalı Kütüphane', 'Yankı kapanı', 9, 'buyu', { i: [[10]] }, { s1: 3 }, 15), K('Çatlak Kubbe', 'Uçan taş nöbetçiler', 12, 'tas', { s1: 1 }, { s1: 2, esya: 5 }), K('Tepe Gözlemevi', 'Kristal Gözcü', 16, 'buyu', { e: 2, i: [[5]] }, { s9: 1, s1: 4 })],
  [K('Çakıllı Koy', 'Yengeçler ve bir kaçakçı', 4, 'insan', {}, { o: 2, e: 1 }), K('Kırık Fıçı Deposu', 'Çürük iskele', 6, 'tuzak', {}, { s2: 2 }), K('Batık Kalyon Güvertesi', 'Deniz yağmacısı', 9, 'insan', { o: 1, m: 1 }, { s2: 3, e: 2 }), K('Kaptan Kamarası', 'Kurmalı top tuzağı', 12, 'tuzak', { i: [[12]] }, { s6: 2, esya: 9 }), K('Mercan Mağarası', 'Zırhlı Korsan Kaptanı', 15, 'insan', { e: 2, i: [[9, 3]] }, { s9: 1, s2: 4 })],
  [K('Dış Çalılık', 'Yaban tilkisi', 4, 'hizli', {}, { o: 2, e: 2 }), K('Dere Kenarı', 'Dikenli sarmaşık', 6, 'zehir', {}, { s3: 2 }), K('Sık Orman', 'Dev yaban ayısı', 9, 'hayvan', { i: [[8]] }, { s3: 3, e: 2 }), K('Mantar Vadisi', 'Uyutan spor bulutu', 12, 'zehir', { i: [[7]] }, { m: 2, s3: 1 }, 15), K('Kök Tapınağı', 'Ağaç Kabuğu Muhafızı', 15, 'dev', { e: 2, i: [[6]] }, { s9: 1, s3: 4 })],
  [K('Açık Ocak Ağzı', 'Gevşek kayalar', 4, 'kaya', {}, { t: 3 }), K('Eski Ray Hattı', 'Yarasa sürüsü', 6, 'hizli', {}, { s4: 2 }), K('Derin Tünel', 'Göçük ve gaz', 9, 'karanlik', { i: [[0]] }, { s4: 3, t: 2 }), K('Kilitli Kasa Odası', 'Taş golem', 12, 'tas', { i: [[4, 9]] }, { s4: 4 }), K('Ana Damar Çekirdeği', 'Dev Demir Golem', 16, 'tas', { o: 2, i: [[0], [4]] }, { s9: 1, s4: 5 })],
  [K('Karlı Sahil', 'Buz tilkisi', 4, 'hizli', {}, { e: 2, s5: 1 }), K('Rüzgârlı Sırt', 'İnce buz', 6, 'soguk', {}, { s5: 2 }), K('Donmuş Geçit', 'Beyaz kurt sürüsü', 9, 'soguk', { i: [[1]] }, { s5: 3 }), K('Buz Mağarası', 'Çığ ve buz yaratığı', 13, 'soguk', { i: [[13, 0]] }, { s5: 3 }, 20), K('Sonsuz Kırağı Sunağı', 'İlk Donmuş Muhafız', 16, 'soguk', { i: [[1], [0, 13]] }, { s9: 1, s5: 4 })],
  [K('Eski Rıhtım', 'Sokak hırsızı', 4, 'insan', {}, { o: 2, s6: 1 }), K('Depo Avlusu', 'Bekçi köpekleri', 6, 'hizli', {}, { s6: 2 }), K('Kilitli Gümrük', 'Mühürlü kasa tuzağı', 9, 'tuzak', { i: [[12]] }, { s6: 3 }), K('Yeraltı Mahzeni', 'Paralı asker', 12, 'insan', { e: 2 }, { puan: 10, s6: 2 }), K('Altın Kasa Salonu', 'Eski Lonca Muhafızı', 15, 'insan', { i: [[11], [3]] }, { s9: 1, s6: 4 })],
  [K('Sazlık Kıyısı', 'Sülükler ve çamur', 4, 'hayvan', {}, { o: 2, s3: 1 }), K('Yosunlu Geçit', 'Zehirli kurbağa', 6, 'zehir', {}, { s7: 2 }), K('Boz Bataklık', 'Asit buharı ve timsah', 9, 'zehir', { i: [[6]] }, { s7: 3 }), K('Çürük İskelet Tarlası', 'Zehirli sürünün öncüsü', 12, 'zehir', { i: [[11], [6]] }, { s7: 3 }, 20), K('Bataklık Kuyusu', 'Dev Bataklık Sürüngeni', 16, 'zehir', { i: [[6]], e: 2 }, { s9: 1, s7: 4 })],
  [K('Hurda Yığını', 'Paslı tuzak', 4, 'tuzak', {}, { o: 2, t: 1 }), K('Eski Atölye', 'Bozuk yaylı ok', 6, 'tuzak', {}, { s8: 2 }), K('Dişli Koridoru', 'Dönen bıçaklar', 9, 'tuzak', { i: [[12]] }, { s8: 3 }), K('Kule Çatı Katı', 'Mekanik kukla nöbetçi', 12, 'insan', { i: [[10]] }, { s8: 2, harita: 1 }), K('Saat Çekirdeği', 'Dev Bronz Otomat', 16, 'tas', { i: [[12], [4]] }, { s9: 1, s8: 4 })],
  [K('Bazalt Sahili', 'Akrepler', 4, 'hayvan', {}, { t: 2, o: 1 }), K('Dış Taş Merdiven', 'Alev tuzağı', 7, 'tuzak', { i: [[0]] }, { rs: 1 }), K('Sütunlu Salon', 'Taş mızrakçı', 11, 'tas', { e: 1, i: [[12]] }, { s9: 1 }), K('Mühürlü Kapı', 'İkiz taş muhafız', 14, 'tas', { i: [[9, 4]] }, { s9: 1 }, 20), K('Bazalt Taht Odası', 'Baş Taş Muhafız', 18, 'tas', { e: 2, i: [[3], [5]] }, { s9: 2 })],
];
// Etki anahtarları: kaynaklar, ozel (gezilen adanın özel kaynağı), rs (rastgele özel kaynak), hp (can), esya (eşya no), koylu, puan, soy (söylenti), sema, harita (rakip surunu öğren),
// guc [güç, tur], kisa (sonraki katman bedelsiz), ucuz (sonraki eşya 1 ucuz), taskat (taş ocağı bu gece iki kat), cal (en çok n kaynak gider), dep (depodan gider), rasg (rastgele eşya), esyaGit (bir eşya gider), ap, gozcu (kıyı 2 gece izlenir), dur (bir bina durur)
export const IYI = [
  ['Terk edilmiş kervan', { o: 2, e: 2 }], ['Sıcak yeraltı pınarı', { hp: 10 }], ['Kıyıya vuran eski sandık', { rs: 1, m: 1 }], ['Gizli cevher damarı', { taskat: 1 }], ['Kayıp haritacının günlüğü', { harita: 1 }],
  ['Dost avcı kampı', { e: 3, esya: 0 }], ['Rüzgârlı açık geçit', { ap: 1 }], ['Sağlam kalyon kalıntısı', { o: 3 }], ['Kalıntı kırıntısı', { s9: 1 }], ['Uysal yaban atı', { o: 2, t: 2 }],
  ['Eski gözcü kulesi', { gozcu: 2 }], ['Zengin şifa çalısı', { s3: 2 }], ['Paslanmamış silah sandığı', { guc: [3, 1] }], ['Temiz yağmur birikintisi', { e: 2 }], ['Unutulmuş tünel', { kisa: 1 }],
  ['Kıyıya sığınan zanaatkâr', { koylu: 1 }], ['Sönmüş kamp ocağı', { esya: 0, hp: 4 }], ['Bakır dişli kutusu', { ucuz: 1 }], ['Güneşli sakin deniz', { hp: 6 }], ['Mühürsüz eski depo', { sema: 1 }],
];
// Dengeli: ad, istenen, verilen, sans (tutmazsa kaybedilen; yarı yarıya)
export const DENGE = [
  ['Yaralı gezgin tüccar', { e: 2 }, { rs: 1 }], ['Kilitli demir kapı', { i: [4, 9] }, { ozel: 3 }], ['Sis içindeki fener', { i: [0] }, { harita: 1, puan: 3 }], ['Aç kurt sürüsü', { e: 2 }, { ozel: 2 }], ['Terk edilmiş demirci ocağı', { o: 2 }, { guc: [2, 3] }],
  ['Yıkık köprü', { o: 1, t: 1 }, { ozel: 2 }], ['Kaçakçı teknesi', { o: 2 }, { soy: 20, m: 2 }], ['Hasta av köpeği', { e: 1 }, { guc: [1, 4] }], ['Eski gümrük nöbetçisi', { rs: 1 }, { puan: 5 }], ['Bozuk çınlayan kristal', { t: 1 }, { s1: 2 }, { hp: -3 }],
  ['Tuzakçı çantası', { i: [12] }, { rasg: 2 }], ['Batık tekne ipi', { m: 1 }, { o: 3 }], ['Kuzeyli kâşif', { i: [1] }, { rs: 2, puan: 3 }], ['Mühürlü kuyu', {}, { s4: 3 }, { hp: -5 }], ['Eski çan kulesi', {}, { puan: 4, soy: 10 }],
  ['Kayıp köylü', { i: [7] }, { koylu: 1 }], ['Kırık top arabası', { o: 2 }, { s2: 1 }], ['Tarafsız denizci', { o: 2 }, { harita: 1 }], ['Sıcak taş çukuru', { e: 1 }, { hp: 4 }], ['Taş düşen sandık', {}, { ozel: 3, hp: -6 }],
];
// Kötü: ad, koruyan (e: eşya no'ları, z: imza ekipmanı adası, tur: zehir, soguk, tuzak, kaya), zarar
export const KOTU = [
  ['Zehirli diken tuzağı', { e: [6], tur: 'zehir' }, { hp: -6 }], ['Çürük zemin', { tur: 'kaya' }, { hp: -5, cal: 1 }], ['Kaya kayması', { tur: 'kaya' }, { e: -1, hp: -2 }], ['Kıvılcım', { yok: 0 }, { hp: -5, esyaGit: 1 }], ['Sahte harabe işareti', {}, { e: -1 }],
  ['Sülükler ve bataklık sisi', { tur: 'zehir' }, { hp: -4, e: -1 }], ['Paslı ayı kapanı', { e: [12], tur: 'tuzak' }, { hp: -7 }], ['Gece çapulcusu', { e: [3] }, { cal: 2 }], ['Buzul çatlağı', { e: [1], tur: 'soguk' }, { hp: -6 }], ['Yanlış kristal', { e: [5] }, { hp: -5, soy: 15 }],
  ['Zehirli yosun', { s: 10, tur: 'zehir' }, { e: -2 }], ['Kuşatılmış kamp', { e: [8] }, { hp: -5 }], ['Fırtına patlaması', { s: 0 }, { hp: -3, o: -1 }], ['Kopan sırt çantası kayışı', {}, { calOzel: 1 }], ['Korkmuş köylüler', {}, { dur: 1 }],
  ['Yaban arısı sürüsü', { e: [0] }, { hp: -4 }], ['Kör duman', { e: [10] }, { hp: -3 }], ['Çatlak zırh', {}, { hp: -3 }], ['Su baskını', { s: 10 }, { o: -1, t: -1 }], ['Uyanan sessiz muhafız', { guc: 14 }, { hp: -8 }],
];
// Ada kültürü, ada başına üç: ad, geçmek için (i: eşya, g: liderin gücü; ikisi de yoksa yarı yarıya), ödül, tutmazsa
export const KULTUR = [
  ['Kırık Kılıç Anıtı', {}, { guc: [3, 3] }, { hp: -2 }], ['Eski Düello Alanı', { g: 9 }, { s0: 2, puan: 3 }, { hp: -5 }], ['Kızıl Sancak Çadırı', { g: 7 }, { birim: 1 }, { hp: -3 }],
  ['Fısıldayan Taş Çember', {}, { s1: 3 }, { hp: -4 }], ['Kırık Küre Odası', { i: [5] }, { harita: 1, s1: 1 }, { hp: -5 }], ['Mühürlü Kristal Sandığı', { i: [5, 10] }, { s1: 3 }, { hp: -4 }],
  ['Gizli Barut Mahzeni', { i: [12] }, { s2: 3 }, { hp: -6 }], ['Eski Korsan Haritası', {}, { rs: 2 }, { e: -1 }], ['Kıyı Pususu', { g: 8 }, { o: 2, e: 2 }, { hp: -4 }],
  ['Yaşlı Şifacı Kulübesi', {}, { esya: 7 }, { e: -1 }], ['Zehirli Sarmaşık Geçidi', { i: [6] }, { s3: 3 }, { hp: -5 }], ['Kuş Yuvası Ağacı', { g: 6 }, { harita: 1, e: 1 }, { hp: -3 }],
  ['Raylı Vagon İnişi', {}, { s4: 2, t: 2 }, { hp: -5 }], ['Mühürlü Kasa Kapısı', { i: [4, 9] }, { s4: 4 }, { hp: -3 }], ['Gazlı Ocak Dibi', { g: 9 }, { s4: 3 }, { hp: -6 }],
  ['Donmuş Kervan', { i: [0, 13] }, { s5: 2, e: 2 }, { hp: -3 }], ['Buzdan Köprü', {}, { s5: 3 }, { hp: -5 }], ['Kırağı Taşındaki İz', { g: 8 }, { s5: 2, soy: 15 }, { hp: -3 }],
  ['Batık Gümrük Kasası', { i: [12] }, { s6: 3 }, { hp: -4 }], ['Eski Pazar Tartısı', {}, { puan: 5 }, { e: -2 }], ['Kiralık Gözcü Hanı', { g: 6 }, { harita: 1, puan: 2 }, { e: -1 }],
  ['Çürük Kayık İskelesi', {}, { o: 4 }, { hp: -4 }], ['Kabarcıklı Gaz Çukuru', { i: [6] }, { s7: 3 }, { hp: -5 }], ['Kurbağa Sunağı', { g: 7 }, { s7: 2, puan: 2 }, { hp: -4 }],
  ['Kurmalı Dişli Kapı', { i: [12] }, { s8: 3 }, { hp: -4 }], ['Eski Dürbün Kulesi', { g: 6 }, { harita: 1, s8: 1 }, { hp: -2 }], ['Paslı Otomat', { i: [4] }, { s8: 3 }, { hp: -4 }],
  ['Taş Mühür Odası', { g: 14 }, { s9: 1 }, { hp: -7 }], ['Sıcak Lav Çatlağı', {}, { s4: 3 }, { hp: -6 }], ['Kurucu Tahtı', { g: 16 }, { s9: 1, puan: 4 }, { hp: -8 }],
];
// Takımada olayları: ad, anlatım
export const OLAY = [
  ['Kuzey ayazı', 'Bu gece kürkü ve meşalesi olmayan lider 5 can kaybeder'], ['Deniz sisi', 'Bu gece casuslar bir şey göremez, Dürbün Evi olan etkilenmez'], ['Kıyıya vuran enkaz', 'İki adaya odun ve özel kaynak vurdu'], ['Kurt sürüsü', 'Bu gece köylere 15 güçle kurtlar iner'], ['Altın rüzgâr', 'Bu tur her ticaret 4 puan fazla verir'],
  ['Fırtınalı deniz', 'Yoldaki gemiler 1 gece gecikir'], ['Bereketli hasat', 'Bu gece her tarla 2 erzak fazla verir'], ['Zehir yağmuru', 'Bu gece Kehribar mührü olmayan lider 4 can kaybeder'], ['Kayıp harabe haritası', 'Bu tur keşifte özel kaynak iki kat çıkar'], ['Yağmacı teknesi', 'Bu gece suru 20 olmayan en zayıf köyden 2 kaynak çalınır'],
  ['Maden damarı', 'Bu gece her taş ocağı 2 taş fazla verir'], ['Sessiz gece', 'Bu gece yaratık gelmez, liderler 5 can dinlenir'], ['Kor ve toz yağmuru', 'Kızıl Krater patladı. Tarlalar bu gece 1 erzak az verir'], ['Kor fırtınası', 'Kızıl Krater patladı. Bu gece bütün surlar 5 zarar görür'], ['Kıyı taşkını', 'Uğuldayan Resif kabardı. Surlar 5 zarar görür, her kıyıdan 1 kaynak gider'],
  ['Deniz girdabı', 'Uğuldayan Resif kabardı. Bu gece savaş gemileri 10 can kaybeder'], ['Ada içi baskın', 'Bu gece üçüncü katmanı temizlenmemiş adalarda yaratıklar köye iner'], ['Buz dağı', 'Bu gece uzak adalara giden gemiler 1 gece gecikir'], ['Kayıp kargo', 'Bu gece denizde gemisi olan bir köy 3 kaynak bulur'], ['Uygun akıntı', 'Bu tur yola çıkan gemiler uzak adaya da 1 gecede varır'],
];
export const KOSUL = [
  ['Uzun kış', 'Soğuk olaylar sık gelir, Donmuş Yürüyenler söylentisi iki kat yayılır'], ['Korsan denizi', 'Yağmacı tekneleri ve kıyı enkazı sık gelir'], ['Bereketli takımada', 'Her tarla 1 erzak fazla verir, ticaret 1 puan fazladır'], ['Yanardağ çağı', 'Kızıl Krater sık patlar, keşifte 1 saf cevher de çıkar'], ['Sert savaş rüzgârı', 'Birimler 1 odun ucuzdur, bir eylemde 3 birim eğitilir'], ['Altın ticaret çağı', 'Oyuncular arası takas 2 puan fazla verir'],
];
// Efsaneler: ad, güç, puan, ganimet, uyandıran ada türleri, zayıf olduğu eşyalar, anlatım
export const EFSANE = [
  ['Donmuş Yürüyenler', 28, 20, { s9: 1, s5: 3 }, [5], [0, 13, 3, 5], 'Buzun üstünden yürüyen ordu her gece bir adaya vurur. Ateş ve çelik iki kat işler'],
  ['Kara Yelken Armadası', 30, 18, { s2: 4 }, [2], [9], 'İskelesi olan kıyıları topa tutar, ticareti keser. Savaş gemisi ve barut iki kat işler'],
  ['Obsidyen Kolordusu', 26, 16, { s9: 1 }, [1, 9], [4], 'En yüksek puanlı iki köye yürür. Balyoz ve ağır birim iki kat işler'],
  ['Zehirli Sürü', 22, 15, { s3: 2, s7: 2 }, [7], [6, 0], 'Üç köyün tarlasını durdurur, lideri zehirler. Panzehir ve ateş iki kat işler'],
];
export const SOYLENTI = ['Kuzey denizinde suyun donduğu, buzun üstünde birilerinin yürüdüğü konuşuluyor', 'Açık denizde kara yelkenler görüldüğü konuşuluyor', 'Tapınaktan taş ayak sesleri geldiği konuşuluyor', 'Bataklıktan kara bir bulutun yükseldiği konuşuluyor'];
export const YEM = [['Sahte seferberlik', 'Adalardan birinin büyük bir çıkarmaya hazırlandığı konuşuluyor'], ['Sahte zengin damar', 'Boş adalardan birinde zengin bir damar bulunduğu konuşuluyor']];
export const CAG = [null, null,
  ['Yerleşke Çağı', { o: 6, t: 4, e: 4 }, [['Üretim', 'Her meslek her gece 1 fazla getirir'], ['Sur', 'Sura 15 ekler']]],
  ['Donanma Çağı', { o: 8, t: 8, e: 6, s: 2 }, [['Donanma', 'Uzak adaya 1 gecede varılır'], ['Kuşatma', 'Baskına giden orduya 4 güç']]],
  ['Hâkimiyet Çağı', { o: 12, t: 12, e: 8, s: 4 }, [['Anıt', 'Dikilitaşta 1 özel kaynak az ödenir'], ['Seçkin ordu', 'Her birime 1 güç']]],
];
// Felaket adaları: ad, iş, gereken güç, ödül, anlatım
export const FELAKET = [
  ['Kızıl Krater', 'Krater vanasını kapat', 14, { puan: 15, s4: 3 }, 'Yanardağ bir daha patlamaz'],
  ['Uğuldayan Resif', 'Eski feneri yak', 14, { puan: 15 }, 'Taşkın ve girdap durur, gemilerin uzak adaya 1 gecede varır'],
];
