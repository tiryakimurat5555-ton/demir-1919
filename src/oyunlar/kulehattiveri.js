// Kule Hattı'nın verileri: 68 kart (54 ve ek paketteki 14), 10 arena kuralı ve bütün sözler. Şartname: belgeler/KULE-HATTI*.md
// Kart: [id, ad, kısa ad, iksir, sınıf, hedef, hız (bölge başına sn, 0 yapı), adet, can, hasar, vuruş arası sn, menzil (bölge), alan (bölge), özellik, anlatım, vuruş sesi, yürüyüş sesi, ölüm sesi]
// Hedef: y yer, h yer ve hava, b yalnız yapı ve kule, u yalnız uçan (ve kule). Sınıf: a asker, g ağır, u uçan, b büyücü, m yaratık, y yapı, s büyü
const H = 0.9, O = 1.5, Y = 2.5, OH = 1.2, YAKIN = 0.2, UZAK = 1;
const L = [
  ['piyade', 'Kalkanlı Piyade', 'Piyade', 2, 'a', 'y', O, 1, 240, 45, 1.1, YAKIN, 0, { kalkan: 1 }, 'Kalkanı ilk ağır darbenin yüzde 60\'ını emer', 'piyade', 'asker', 'insan'],
  ['okcu', 'Uzun Yaylı Okçu', 'Okçu', 3, 'a', 'h', O, 2, 110, 38, 1.1, UZAK, 0, {}, 'İki okçu arkadan ok atar', 'yay', 'hafif', 'insan'],
  ['izci', 'Çift Hançerli İzci', 'İzci', 2, 'a', 'y', H, 1, 135, 55, 0.8, YAKIN, 0, { avci: 1 }, 'Çok hızlı koşar, büyücülere 2 kat vurur', 'hancer', 'izci', 'insan'],
  ['mizrakli', 'Mızraklı Muhafız', 'Mızraklı', 3, 'a', 'y', O, 1, 280, 52, 1.2, 0.35, 0, { mizrak: 1 }, 'Hücumu durdurur, hücum eden birime 2 kat vurur', 'mizrak', 'asker', 'insan'],
  ['suvari', 'Süvari Akıncısı', 'Süvari', 4, 'a', 'y', H, 1, 420, 85, 1.3, YAKIN, 0, { hucum: 1 }, '2 saniye koşunca ilk vuruşu 2 kat', 'at', 'nal', 'insan'],
  ['arbaletci', 'Tatar Arbaletçisi', 'Arbaletçi', 4, 'a', 'h', O, 1, 260, 115, 1.6, 1.25, 0, {}, 'Uzun menzilli ağır ok atar', 'arbalet', 'hafif', 'insan'],
  ['tufekci', 'Barut Tüfekçisi', 'Tüfekçi', 4, 'a', 'h', O, 1, 275, 95, 1.3, UZAK, 0, {}, 'Orta menzilden tek hedefe vurur', 'tufek', 'hafif', 'insan'],
  ['kocbasi', 'Kuşatma Koçbaşısı', 'Koçbaşı', 4, 'a', 'b', H, 1, 380, 220, 1, YAKIN, 0, { carp: 1, hucumcu: 1, bol: ['piyade', 2] }, 'Kuleye koşar, çarpınca içinden 2 piyade çıkar', 'carpma', 'teker', 'parca'],
  ['sifaci', 'Sıhhiye Şifacısı', 'Şifacı', 4, 'a', 'y', O, 1, 310, 40, 1.3, UZAK, 0, { sifa: 35 }, 'Yanındaki birimlerin canını tazeler', 'sifa', 'hafif', 'insan'],
  ['sancaktar', 'Sancaktar', 'Sancaktar', 3, 'a', 'y', O, 1, 230, 32, 1.2, YAKIN, 0, { sancak: 1 }, 'Yanındaki birimler yüzde 20 hızlanır', 'kilic', 'asker', 'insan'],
  ['sovalye', 'Demir Zırhlı Şövalye', 'Şövalye', 5, 'g', 'y', Y, 1, 680, 110, 1.5, YAKIN, 0.25, {}, 'Ağır zırhlı, kılıcı yakındakilerin hepsine vurur', 'zirhli', 'zirh', 'zirh'],
  ['balyoz', 'Balyozlu Dev', 'Balyoz Dev', 6, 'g', 'y', Y, 1, 950, 145, 1.8, YAKIN, 0.3, {}, 'Canı çok, tek vuruşta küçükleri savurur', 'balyoz', 'dev', 'dev'],
  ['kusatma', 'Yürüyen Kuşatma Kulesi', 'Kuşatma', 7, 'g', 'b', Y, 1, 1050, 130, 1.8, YAKIN, 0, { bol: ['piyade', 3] }, 'Kuleye yürür, yıkılınca 3 piyade iner', 'carpma', 'teker', 'parca'],
  ['tank', 'Buharlı Zırhlı Tank', 'Tank', 7, 'g', 'y', Y, 1, 880, 155, 2.2, 0.9, 0.3, {}, 'Uzaktan top atar, yerdekilerin hepsine vurur', 'top', 'tank', 'parca'],
  ['golem', 'Taş Golem', 'Golem', 8, 'g', 'b', Y, 1, 1350, 140, 2, YAKIN, 0, { patla: 90, bol: ['kaya', 2] }, 'En sağlam birim, yıkılınca patlar ve 2 kaya parçası kalır', 'golem', 'dev', 'dev'],
  ['celik', 'Çelik Dev', 'Çelik Dev', 5, 'g', 'b', Y, 1, 820, 105, 1.5, YAKIN, 0, {}, 'Askerlere aldırmaz, yapılara yürür', 'balyoz', 'zirh', 'zirh'],
  ['alevkoc', 'Ateş Püskürten Koç', 'Alev Koçu', 6, 'g', 'y', Y, 1, 720, 48, 0.7, 0.4, 0.45, {}, 'Önüne sürekli alev püskürtür', 'kocalev', 'zirh', 'hayvan'],
  ['kalkanaraba', 'Kalkan Duvarı Arabası', 'Kalkan Araba', 5, 'g', 'b', O, 1, 620, 85, 1.5, YAKIN, 0, { duvar: 1 }, 'Arkasındakileri oklardan yüzde 70 korur', 'carpma', 'teker', 'parca'],
  ['sahin', 'Şahin Binicisi', 'Şahin', 4, 'u', 'b', H, 1, 360, 95, 1.2, YAKIN, 0, { uc: 1 }, 'Havadan doğru kuleye gider', 'kartal', 'kanat', 'hayvan'],
  ['yarasa', 'Yarasa Sürüsü', 'Yarasalar', 2, 'u', 'h', H, 5, 40, 26, 0.9, YAKIN, 0, { uc: 1 }, '5 zayıf yarasa, tek vuran devleri eritir', 'yarasa', 'yarasa', 'hayvan'],
  ['ejderha', 'Alev Ejderhası', 'Ejderha', 6, 'u', 'h', O, 1, 640, 115, 1.6, 0.8, 0.4, { uc: 1 }, 'Havadan geniş alana alev atar', 'ejder', 'kanat', 'ejder'],
  ['anka', 'Buz Ankası', 'Buz Ankası', 5, 'u', 'h', O, 1, 490, 78, 1.4, 0.8, 0.35, { uc: 1, patla: 70, don: 2.5 }, 'Ölünce patlar ve çevresini 2,5 saniye dondurur', 'anka', 'kanat', 'buyu'],
  ['balon', 'Zırhlı Balon', 'Balon', 5, 'u', 'b', Y, 1, 560, 260, 2.4, YAKIN, 0, { uc: 1, patla: 130 }, 'Kuleye ağır bomba bırakır, düşerken bir bomba daha atar', 'bomba', 'balon', 'parca'],
  ['kartal', 'Gök Kartalı', 'Kartal', 3, 'u', 'u', H, 1, 230, 75, 1.1, YAKIN, 0, { uc: 1, hava2: 1 }, 'Uçan birimleri avlar, onlara 2 kat vurur', 'kartal', 'kanat', 'hayvan'],
  ['melek', 'Fırtına Meleği', 'Melek', 5, 'u', 'h', O, 1, 440, 55, 1.3, 0.9, 0, { uc: 1, sifa: 45 }, 'Havadan vurur, altındaki birimlere can verir', 'sifa', 'kanat', 'buyu'],
  ['gargoyle', 'Taş Gargoyle', 'Gargoyle', 3, 'u', 'h', O, 2, 165, 54, 1.2, YAKIN, 0, { uc: 1 }, '2 kanatlı heykel, yere ve havaya vurur', 'gargoyle', 'kanat', 'dev'],
  ['atesbuyu', 'Ateş Büyücüsü', 'Ateş Büyücü', 5, 'b', 'h', O, 1, 250, 110, 1.5, UZAK, 0.45, {}, 'Ateş küresi kalabalığa tek atışta vurur', 'ates', 'buyucu', 'buyu'],
  ['buzbuyu', 'Buz Büyücüsü', 'Buz Büyücü', 3, 'b', 'h', O, 1, 240, 42, 1.4, UZAK, 0.35, { inis: 45, yavas: 1 }, 'İnişte 45 vurur, vurdukları yüzde 35 yavaşlar', 'buz', 'buyucu', 'buyu'],
  ['elektrik', 'Elektrik Üstadı', 'Elektrik', 4, 'b', 'h', O, 1, 260, 65, 1.4, UZAK, 0, { cift: 2, sersem: 0.5 }, '2 hedefe birden vurur, yarım saniye sersemletir, hücumu ve ışını keser', 'simsek', 'buyucu', 'buyu'],
  ['zehir', 'Zehir Simyacısı', 'Simyacı', 4, 'b', 'y', O, 1, 235, 50, 1.5, UZAK, 0.25, { havuz: 30 }, 'Şişesi yerde 3 saniye zehir bırakır', 'zehir', 'buyucu', 'buyu'],
  ['rahip', 'Çağırıcı Rahip', 'Rahip', 5, 'b', 'h', O, 1, 275, 48, 1.4, UZAK, 0, { cagir: ['iskelet', 3, 5] }, '5 saniyede bir önüne 3 iskelet çıkarır', 'zehir', 'buyucu', 'buyu'],
  ['klon', 'Klon Aynacısı', 'Klon Ayna', 4, 'b', 'y', O, 1, 190, 38, 1.3, 0.8, 0, { klon: 1 }, 'Aynı köprüdeki en yakın birimin yarı canlı kopyasını çıkarır', 'simsek', 'buyucu', 'buyu'],
  ['isinla', 'Işınlanma Ustası', 'Işınlanan', 4, 'b', 'y', H, 1, 270, 98, 1, YAKIN, 0, { isinla: 1 }, 'İlk karşılaşmada rakibin arkasına atlar', 'isinla', 'izci', 'insan'],
  ['ruzgar', 'Rüzgar Büyücüsü', 'Rüzgar', 3, 'b', 'h', O, 1, 225, 40, 1.4, UZAK, 0, { inis: 45, it: 0.5 }, 'İnişte 45 vurur, vurduğunu geri iter', 'ruzgar', 'buyucu', 'buyu'],
  ['kurt', 'Kurt Sürüsü', 'Kurtlar', 3, 'm', 'y', H, 4, 105, 36, 1, YAKIN, 0, {}, '4 hızlı kurt birden koşar', 'kurt', 'hayvan', 'hayvan'],
  ['iskelet', 'İskelet Ordusu', 'İskeletler', 3, 'm', 'y', H, 10, 35, 22, 0.9, YAKIN, 0, {}, '10 zayıf iskelet, devleri eritir', 'kemik', 'iskelet', 'iskelet'],
  ['minotor', 'Minotor', 'Minotor', 5, 'm', 'y', OH, 1, 540, 90, 1.4, YAKIN, 0, { hucum: 1 }, '2 saniye koşunca ilk vuruşu 2 kat', 'boynuz', 'nal', 'hayvan'],
  ['hydra', 'Hydra Yavrusu', 'Hydra', 6, 'm', 'h', O, 1, 610, 70, 1.4, 0.7, 0, { cift: 2 }, 'İki başıyla 2 hedefe birden vurur', 'hydra', 'hayvan', 'ejder'],
  ['sentor', 'Sentor Okçusu', 'Sentor', 4, 'm', 'h', H, 1, 320, 72, 1.2, UZAK, 0, { kosar: 1 }, 'Koşarken ok atar', 'sentor', 'nal', 'hayvan'],
  ['kiklop', 'Tek Gözlü Kiklop', 'Kiklop', 6, 'm', 'y', Y, 1, 780, 165, 2.1, UZAK, 0.35, {}, 'Uzaktan dev kaya atar, yerdekileri ezer', 'kaya', 'dev', 'dev'],
  ['trol', 'Kaya Trolü', 'Trol', 5, 'm', 'y', Y, 1, 640, 95, 1.5, YAKIN, 0, { yenile: 60 }, 'Vurulmadığı her 2 saniyede 60 can yeniler', 'golem', 'dev', 'dev'],
  ['siren', 'Siren', 'Siren', 4, 'm', 'h', O, 1, 310, 62, 1.4, UZAK, 0, { cek: 12 }, '12 saniyede bir öbür köprüden bir rakibi kendi köprüsüne çeker', 'siren', 'buyucu', 'buyu'],
  ['topcu', 'Topçu Kulesi', 'Topçu', 4, 'y', 'y', 0, 1, 520, 95, 1.5, 1.2, 0.35, { omur: 35 }, 'Köprüye gelen yer birimlerini topa tutar', 'topcu', null, 'yapi'],
  ['zipkin', 'Zıpkın Kulesi', 'Zıpkın', 3, 'y', 'h', 0, 1, 420, 58, 0.9, 1.3, 0, { omur: 30 }, 'Yere ve havaya zıpkın atar', 'zipkin', null, 'yapi'],
  ['havan', 'Havan Topu', 'Havan', 4, 'y', 'y', 0, 1, 480, 140, 2.6, 2.9, 0.3, { omur: 30, kor: 0.7 }, 'Kendi alanından rakip kuleyi döver, yakına vuramaz', 'havan', null, 'yapi'],
  ['isin', 'Ateş Işını Kulesi', 'Ateş Işını', 5, 'y', 'h', 0, 1, 560, 35, 0.5, 1.2, 0, { omur: 30, isin: 210 }, 'Aynı hedefe vurdukça hasarı 35\'ten 210\'a çıkar', 'isin', null, 'yapi'],
  ['kisla', 'Piyade Kışlası', 'Kışla', 5, 'y', null, 0, 1, 540, 0, 1, 0, 0, { omur: 40, uret: ['piyade', 1, 8] }, '8 saniyede bir piyade yollar', null, null, 'yapi'],
  ['ocak', 'İksir Ocağı', 'İksir Ocağı', 6, 'y', null, 0, 1, 460, 0, 1, 0, 0, { omur: 45, iksir: 7.5 }, 'Kurulurken 1, ömrü boyunca 6, biterken 1 iksir verir', null, null, 'yapi'],
  ['ok', 'Ok Sağanağı', 'Ok Yağmuru', 3, 's', 'h', 0, 0, 0, 110, 0, 0, 0.7, {}, 'Geniş alanda 110 hasar, sürüleri siler'],
  ['alev', 'Alev Yağmuru', 'Alev Yağmuru', 4, 's', 'h', 0, 0, 0, 260, 0, 0, 0.4, { yan: 20 }, 'Orta alanda 260 hasar, sonra 2 saniye yakar'],
  ['buzul', 'Buzul Dondurma', 'Dondurma', 4, 's', 'h', 0, 0, 0, 65, 0, 0, 0.6, { don: 3.5 }, 'Düşmanları ve kuleyi 3,5 saniye dondurur'],
  ['yildirim', 'Yıldırım Çarpması', 'Yıldırım', 6, 's', 'h', 0, 0, 0, 340, 0, 0, 0.8, { uc3: 1 }, 'En canlı 3 hedefe 340 hasar, yarım saniye sersemletir'],
  ['ofke', 'Öfke İksiri', 'Öfke', 2, 's', 'd', 0, 0, 0, 0, 0, 0, 0.9, { hizlan: 6 }, 'Birimlerin 6 saniye yüzde 35 hızlanır'],
  ['cember', 'Şifa Çemberi', 'Şifa', 3, 's', 'd', 0, 0, 0, 0, 0, 0, 0.9, { iyi: 55 }, 'Birimlerin 4 saniyede 220 can yeniler'],
  // Ek paket 1 (belgeler/KULE-HATTI-EK-1.md)
  ['kement', 'Kementli Avcı', 'Kementçi', 3, 'a', 'h', O, 1, 220, 60, 1.3, UZAK, 0, { kement: 2 }, 'Uçanı 2 saniye yere indirir ve yarı hızda yürütür', 'kement', 'kement', 'insan'],
  ['lagim', 'Lağım Kazıcı', 'Kazıcı', 3, 'a', 'y', H, 1, 310, 65, 1.1, YAKIN, 0, { kazar: 2.2 }, 'Yer altından gider, 2 saniye sonra rakip kulenin önünde yüzeye çıkar', 'lagim', 'lagim', 'insan'],
  ['kizak', 'Ağır Topçu Kızağı', 'Topçu Kızağı', 5, 'g', 'h', Y, 1, 410, 135, 2.4, 2, 0.25, { gulle: 1 }, 'İki bölge öteden gülle atar, gülle az sonra düşer, hızlı birim altından kaçabilir', 'kizak', 'kizak', 'kizak'],
  ['silindir', 'Çivili Silindir', 'Silindir', 4, 'g', 'y', O, 1, 520, 75, 1, YAKIN, 0.3, { ezer: 1, dongu: 1 }, 'Durmadan yuvarlanır, önündeki küçük birimleri ezip geçer', 'silindir', 'silindir', 'silindir'],
  ['albatros', 'Fırtına Albatrosu', 'Albatros', 4, 'u', 'h', O, 1, 330, 70, 1.4, 0.8, 0, { uc: 1, zincir: 0.7, hazir: 0.5 }, 'Şimşeği hedeften yanındakine de sıçrar', 'albatros', 'albatros', 'albatros'],
  ['zeplin', 'Barut Zeplini', 'Zeplin', 6, 'u', 'b', Y, 1, 780, 140, 1.9, YAKIN, 0, { uc: 1, patla: 160, dongu: 1 }, 'Doğrudan kuleye süzülür, düşerse altında patlar', 'zeplin', 'zeplin', 'zeplin'],
  ['ayna', 'Ayna Yanılsamacısı', 'Yanılsama', 3, 'b', 'h', O, 1, 200, 48, 1.2, UZAK, 0, { sahte: 1 }, 'Yanında 1 canlı sahte kopyayla iner, kopya hasar vermez ama ilk vuruşu üstüne çeker', 'ayna', 'ayna', 'ayna'],
  ['miknatis', 'Mıknatıs Ustası', 'Mıknatıs', 4, 'b', 'y', O, 1, 340, 45, 1.4, UZAK, 0, { miknatis: 3 }, '3 saniyede bir zırhlı ya da makine bir düşmanı geri iter ve yavaşlatır', 'miknatis', 'miknatis', 'miknatis'],
  ['akrep', 'Kristal Akrep', 'Akrep', 4, 'm', 'y', H, 1, 350, 75, 1.1, YAKIN, 0, { agu: 25, dongu: 1 }, 'Soktuğunu 3 saniye zehirler', 'akrep', 'akrep', 'akrep'],
  ['semender', 'Lav Semenderi', 'Semender', 5, 'm', 'y', O, 1, 560, 90, 1.4, YAKIN, 0, { lav: 40, dongu: 1 }, 'Ölünce yerde 3 saniye yakan lav bırakır', 'semender', 'semender', 'semender'],
  ['davul', 'Sismik Davul Kulesi', 'Davul Kulesi', 4, 'y', 'y', 0, 1, 480, 55, 1.8, 1.2, 1.2, { omur: 35, sarsar: 0.4 }, 'Her vuruşu çevresindeki bütün yer birimlerini sarsar ve yavaşlatır', 'davul', null, 'davul'],
  ['ag', 'Ağ Tuzak Atölyesi', 'Ağ Tuzağı', 3, 'y', 'h', 0, 1, 320, 25, 2.5, 1.2, 0, { omur: 30, ag: 2.5 }, 'Yaklaşan her düşmanı bir kez 2,5 saniye ağla yerine bağlar', 'ag', null, 'ag'],
  ['ters', 'Ters Rüzgar', 'Ters Rüzgar', 2, 's', 'h', 0, 0, 0, 35, 0, 0, 0.7, { ters: 1 }, 'Düşmanlara 35 hasar verir ve 1 bölge geri iter'],
  ['gecit', 'Çift Yönlü Geçit', 'Geçit', 4, 's', 'd', 0, 0, 0, 0, 0, 0, 0, { gecit: 1 }, 'Dokunduğun köprüdeki en güçlü yer birimini öbür köprünün aynı yerine geçirir'],
  // Kart değil: golemden kalan parça
  ['kaya', 'Kaya Parçası', 'Kaya', 0, 'g', 'b', Y, 1, 260, 50, 1.5, YAKIN, 0, {}, '', 'golem', 'dev', 'dev'],
];
const AD = ['id', 'ad', 'kisa', 'iksir', 'sinif', 'hedef', 'hiz', 'n', 'can', 'hasar', 'ara', 'menzil', 'alan', 'oz', 'anlat', 'vur', 'yuru', 'olum'];
export const KART = L.map((x) => Object.fromEntries(AD.map((a, i) => [a, x[i]]))), NO = Object.fromEntries(KART.map((x, i) => [x.id, i])), SAYI = 68;
// Mıknatısın çektiği zırhlı ve makine birimler
export const MADEN = new Set(['sovalye', 'celik', 'tank', 'kusatma', 'kalkanaraba', 'alevkoc', 'kocbasi', 'kizak', 'silindir']);
export const SINIF = { a: 'Askerler', g: 'Ağır zırhlılar', u: 'Uçanlar', b: 'Büyücüler', m: 'Yaratıklar', y: 'Yapılar', s: 'Büyüler' };
// Hazır desteler (stratejiler): rastgele kipte değil, özel destede öneri olarak durur
export const HAZIR = [
  ['Ağır yarma', ['golem', 'atesbuyu', 'melek', 'piyade', 'buzbuyu', 'topcu', 'ok', 'alev']], ['Çift köprü baskını', ['kusatma', 'kocbasi', 'ofke', 'suvari', 'okcu', 'zipkin', 'yarasa', 'ok']], ['Hava üstünlüğü', ['balon', 'ejderha', 'anka', 'gargoyle', 'yarasa', 'zipkin', 'buzul', 'ok']], ['Sürü baskını', ['iskelet', 'yarasa', 'rahip', 'klon', 'kurt', 'gargoyle', 'ofke', 'cember']],
  ['Uzaktan kuşatma', ['havan', 'topcu', 'piyade', 'okcu', 'ruzgar', 'kartal', 'ok', 'alev']], ['İksir ekonomisi', ['ocak', 'kisla', 'golem', 'balyoz', 'atesbuyu', 'buzbuyu', 'zipkin', 'yildirim']], ['Hızlı akın', ['izci', 'yarasa', 'kurt', 'ruzgar', 'kocbasi', 'okcu', 'zipkin', 'ok']], ['Büyü ve kontrol', ['siren', 'zehir', 'buzul', 'alev', 'sovalye', 'elektrik', 'zipkin', 'ruzgar']],
  ['Makine akını', ['kizak', 'silindir', 'zeplin', 'kement', 'okcu', 'davul', 'ok', 'piyade']], ['Tuzak ve pusu', ['ag', 'akrep', 'semender', 'kement', 'albatros', 'atesbuyu', 'yarasa', 'kizak']],
];
// Arena kuralları
export const KURAL = [
  ['hizli', 'Hızlı iksir', 'İksir yüzde 25 hızlı dolar'], ['ruzgarli', 'Rüzgarlı köprüler', 'Uçanlar yüzde 20 hızlı uçar'], ['tas', 'Taş ustası', 'Yapılar yüzde 25 uzun yaşar'], ['kanli', 'Kanlı hücum', 'Hücum vuruşları yüzde 25 güçlü'], ['buz', 'Buzul zemin', 'Yer birimleri köprünün ortasında yüzde 15 yavaş yürür'],
  ['bereket', 'Ekonomik bereket', 'Kulen her yüzde 25 hasarda sana 1 iksir verir'], ['ucuz', 'Kısa büyü', 'Büyüler 1 iksir ucuz'], ['kalabalik', 'Kalabalık çağı', 'Sürü kartlarından 1 birim fazla çıkar'], ['zirh', 'Ağır kule zırhı', 'Ön kuleler 300 can fazla başlar'], ['uckat', 'Üç kat iksir', 'Son dakikada iksir 3 kat hızlı dolar'],
];
export const SONDEK = (a) => (a[0] === 'uckat' ? 3 : 2);
// ---- Sözler. l köprü (0 sol, 1 sağ); ben: olay senin yanında mı. on: öbür sözü keser
const Y_ = ['Sol', 'Sağ'], y_ = ['sol', 'sağ'], DA = ['Solda', 'Sağda'], A_ = ['sola', 'sağa'];
export const YON = { Y: Y_, y: y_, DA, A: A_ };
const kuleAd = (p) => (p.l === 2 ? 'ana kale' : `${y_[p.l]} kule`);
export const DUYURU = {
  sun: { ses: 'sun', on: 1, m: (p) => `${p.no}. seçim: ${p.l.map((c) => KART[c].ad).join(', ')}` }, sectin: { ses: 'sec', m: (p) => `${KART[p.c].ad} destende` }, bekle: { m: 'Rakibin seçiyor' },
  basla: { ses: 'boru', on: 1, m: (p) => `Savaş başladı. Arena kuralı: ${KURAL[p.a][1]}. ${KURAL[p.a][2]}` },
  oynadin: { m: (p) => `${KART[p.c].ad} ${KART[p.c].hedef === 'd' ? `${y_[p.l]} köprüye` : A_[p.l]}${p.y !== undefined ? `. Eline ${KART[p.y].ad} geldi` : ''}` }, rakip: { on: 1, m: (p) => (KART[p.c].sinif === 's' ? `Rakip ${y_[p.l]} köprüye ${KART[p.c].ad}` : `${DA[p.l]} ${KART[p.c].ad}`) },
  az: { ses: 'olmaz', on: 1, m: (p) => `${p.n} iksir eksik` }, bos: { ses: 'olmaz', on: 1, m: 'Büyü boşa gider, orada hedef yok' },
  dolu: { ses: 'iksir10', m: 'İksir 10' }, kat: { ses: 'boru2', on: 1, m: (p) => `Son dakika, iksir ${p.n} kat hızlı` }, ani: { ses: 'alarm', on: 1, m: 'Ani ölüm. İlk kuleyi yıkan kazanır' }, son10: { ses: 'tik', m: 'Son 10 saniye' },
  kulecan: { on: 1, sesF: () => 'kulevur', m: (p) => `${p.ben ? '' : 'Rakip '}${p.ben ? kuleAd(p)[0].toLocaleUpperCase('tr') + kuleAd(p).slice(1) : kuleAd(p)} yüzde ${p.y}` }, dustu: { ses: 'yikil', on: 1, m: (p) => (p.ben ? `${Y_[p.l]} kulen yıkıldı` : `Rakibin ${y_[p.l]} kulesi yıkıldı`) }, uyandi: { ses: 'kaleuyan', m: (p) => (p.ben ? 'Ana kalen savunmaya geçti' : 'Rakibin ana kalesi savunmaya geçti') },
  saldiri: { m: (p) => (p.l2 === 2 ? `Ana kalen saldırı altında, ${y_[p.l]} köprüden` : `${Y_[p.l]} kulen saldırı altında`) }, temiz: { m: (p) => `${Y_[p.l]} köprü temizlendi` }, yikildi: { m: (p) => `${KART[p.c].ad} yıkıldı` }, bolundu: { ses: 'bol', m: (p) => `${DA[p.l]} ${p.ben ? '' : 'rakip '}${KART[p.c].ad} dağıldı, ${p.n} ${KART[p.y].kisa.toLocaleLowerCase('tr')} kaldı` },
  cekildi: { ses: 'cek', on: 1, m: (p) => (p.ben ? `Siren ${KART[p.c].ad} birimini ${y_[p.l]} köprüye çekti` : `Rakip siren ${KART[p.c].ad} birimini ${y_[p.l]} köprüye çekti`) }, kopya: { ses: 'klonla', m: (p) => `${DA[p.l]} ${p.ben ? '' : 'rakip '}${KART[p.c].ad} kopyalandı` }, bereket: { ses: 'iksir1', m: 'Kulen 1 iksir verdi' }, don: { m: (p) => (p.ben ? `${DA[p.l]} birimlerin dondu` : `${DA[p.l]} rakip birimler dondu`) },
  indi: { m: (p) => `${DA[p.l]} ${p.ben ? '' : 'rakip '}${KART[p.c].ad} yere indi` }, cikti: { on: 1, m: (p) => (p.ben ? `${DA[p.l]} Lağım Kazıcı rakip kulenin önüne çıktı` : `${DA[p.l]} Lağım Kazıcı kulenin önüne çıktı`) }, sahte: { m: (p) => `${DA[p.l]} ${p.ben ? '' : 'rakip '}sahte kopya kırıldı` }, gecti: { on: 1, m: (p) => `${DA[p.l]} ${p.ben ? '' : 'rakip '}${KART[p.c].ad} belirdi` },
  destehazir: { ses: 'sec', on: 1, m: 'Desten hazır, rakip bekleniyor' },
};
