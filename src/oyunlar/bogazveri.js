// Yılan Boğazı'nın verileri: harita, birimler, komutanlar, kartlar, olaylar, S.O.S. ikilemleri, görevler. Şartname belgeler/YILAN-BOGAZI*.md
// Kare: [ad, tür, etki]
const YARIM = [
  ['Ana Liman', 'liman', 'geri dönene 1 can'], ['Sığ Körfez', 'komuta', 'ilk geçene 1 komuta'], ['Kayalık Boğaz', 'pusu', 'burada mayın ve bariyer 1 komuta ucuz'], ['Batı Deniz Feneri', 'fener', 'geçene ücretsiz tarama'],
  ['Batı Fırtına Geçidi', 'firtina', 'tur sonunda bir kare ileri ya da geri savurabilir'], ['Sol Cep', 'cep', ''], ['Batı Gözetleme Kulesi', 'kart', 'ilk geçene bir kart'], ['Sıcak Akıntı', 'sicak', 'buradan çıkan 1 kare fazla gider'],
  ['Batı Enkaz Alanı', 'enkaz', '1 komutaya 2 mühimmat'], ['Terk Edilmiş Batarya', 'batarya', '2 komutaya bir hava savunma bataryası'], ['Sağ Cep', 'cep', ''], ['Batı Çatışma Sınırı', 'savas', 'buradaki batarya bir hedef fazla vurur'],
  ['Sisli Resifler', 'siper', '12 kareden uzak füzeler 2 eksik vurur'], ['Batı Devriye Suları', 'fener', 'geçene ücretsiz tarama'], ['Sol Cep', 'cep', ''], ['Kuzey Rüzgâr Koridoru', 'ruzgar', 'uçakların menzili 1 fazla'], ['Batı Mayınlı Akıntı', 'mayinli', 'her tur mayın düşebilir'],
];
const ADA = ['Merkez Hava Adası', 'ada', ''];
const YARIM2 = [
  ['Doğu Mayınlı Akıntı', 'mayinli', 'her tur mayın düşebilir'], ['Güney Rüzgâr Koridoru', 'ruzgar', 'uçakların menzili 1 fazla'], ['Sağ Cep', 'cep', ''], ['Doğu Devriye Suları', 'fener', 'geçene ücretsiz tarama'], ['Mercan Siperi', 'siper', '12 kareden uzak füzeler 2 eksik vurur'],
  ['Doğu Çatışma Sınırı', 'savas', 'buradaki batarya bir hedef fazla vurur'], ['Sol Cep', 'cep', ''], ['Cephane Enkazı', 'cephane', 'ilk geçene 2 mühimmat'], ['Doğu Gözetleme Suları', 'kart', 'ilk geçene bir kart'], ['Ters Akıntı', 'ters', 'buradan 2 kare yerine 1 kare gidilir'],
  ['Doğu Enkaz Alanı', 'enkaz', '1 komutaya 2 mühimmat'], ['Sağ Cep', 'cep', ''], ['Doğu Fırtına Geçidi', 'firtina', 'tur sonunda bir kare ileri ya da geri savurabilir'], ['Doğu Deniz Feneri', 'fener', 'geçene ücretsiz tarama'], ['Mercan Boğazı', 'pusu', 'burada mayın ve bariyer 1 komuta ucuz'],
  ['Derin Körfez', 'komuta', 'ilk geçene 1 komuta'], ['Ana Liman', 'liman', 'geri dönene 1 can'],
];
const ACIK = ['Açık Deniz', 'deniz', ''];
// Kare numarası dizideki yeridir; 0 boştur. 41 karelik haritada adanın iki yanına üçer açık deniz karesi eklenir
export const HARITA = { 35: [null, ...YARIM, ADA, ...YARIM2], 41: [null, ...YARIM, ACIK, ACIK, ACIK, ADA, ACIK, ACIK, ACIK, ...YARIM2] };

// Saldırı: [ad, komuta, mühimmat, menzil, hasar, uçak mı]
export const SALDIRI = {
  fuze: ['Gemi savar füze', 3, 3, 32, 5, 0], hayalet: ['Hayalet uçak', 5, 2, 22, 5, 1], bomba: ['Ağır bombardıman', 4, 2, 12, 6, 1], avci: ['Avcı filosu', 2, 1, 10, 2, 1], iha: ['İHA sürüsü', 2, 0, 6, 3, 0],
};
export const SALSOZ = {
  fuze: 'Karıştırıcı saptırır, yem kandırır, batarya vurur', hayalet: 'Bataryaya görünmez, yalnız devriye avcısı düşürür', bomba: 'Devriye avcısı ve batarya düşürür', avci: 'Devriye avcısıyla çarpışınca ikisi de düşer, yem kandırır', iha: 'Batarya vursa bile 1 hasar geçer',
};
// Savunma: [ad, komuta, mühimmat, açıklama]. Yalnız o turun operasyonunda durur
export const SAVUNMA = {
  devriye: ['Devriye avcısı', 2, 1, 'Gelen bir uçağı düşürür'], sam: ['Hava savunma bataryası', 3, 2, 'Bir bombardımanı, füzeyi ya da İHA sürüsünü vurur, hayaleti göremez'], jammer: ['Elektronik karıştırıcı', 2, 0, 'Gelen bütün füzeleri saptırır, rakibin taramasını bozar'], yem: ['Sahte yem', 1, 0, 'Gelen ilk füzeyi ya da avcıyı kandırır'],
};
export const MODUL = {
  motor: ['Motor', 'iki kare ücretsiz, dron 4 kareye uçar', 'üç kare ya da bir kare geri ücretsiz, dron 6 kareye uçar'], radar: ['Radar', 'önündeki beş kareyi ve en yakın cebi kendiliğinden görür, dron 4 kareye uçar', 'rakibin kaynaklarını ve son tur ne yaptığını gösterir, dron 6 kareye uçar'], silah: ['Silah güvertesi', 'saldırıların menzili 3 fazla', 'saldırıların hasarı 1 fazla'],
};
export const MODBEDEL = { motor: [[4, 0], [6, 2]], radar: [[3, 0], [5, 0]], silah: [[4, 2], [6, 3]] };
export const IKLIM = [['Açık gökyüzü', 'uçaklar 1 fazla vurur'], ['Yoğun sis', 'saldırı menzilleri 3 kısa'], ['Şiddetli fırtına', 'hızlanmak pahalı, mayınlar sürüklenir'], ['Sakin deniz', 'modüller 1 komuta ucuz']];
export const CEP = {
  tanker: ['Yakıt Tankeri', '3 komuta ve bir kart'], konvoy: ['Büyük İkmal Konvoyu', 'ücretsiz modül, bir kart, iki tur 3 komuta ve 2 mühimmat'], zeplin: ['Dev Zırhlı Zeplin', 'bir prototip silah, üç tur saldırılara 2 hasar'], tersane: ['Gizli Tersane', '5 can ve 2 mühimmat'], radar: ['Eski Radar Üssü', 'bütün cepleri açar, bir kart'], pusu: ['Mayın Pususu', '2 hasar, sonra 4 komuta ve ücretsiz bir mayın'],
};
export const ENGEL = { enkaz: 'batık enkaz', bariyer: 'çelik bariyer', sis: 'yoğun sis' };
// Komutan: can, motor, radar, silah, komuta, mühimmat, imza kartları
const K = (ad, gemi, can, m, r, s, cp, mu, im, art, zay, ulti, us) => ({ ad, gemi, can, mod: { motor: m, radar: r, silah: s }, cp, mu, im, art, zay, ulti, us });
export const KOMUTAN = {
  amiral: K('Amiral Demirel', 'Sancak Uçak Gemisi', 35, 1, 1, 1, 5, 4, ['m1', 'm2'], 'Üç turda bir avcı filosu komutasız kalkar. Adayı tutarken her tur 1 can alır', 'İki kare gitmek 1 komuta pahalı', 'Filo Kalkanı', '6 can alır, bu tur gelen hasar yarıya iner'),
  iha: K('İHA Komutanı Aras', 'Hafif İHA Taşıyıcısı', 29, 2, 1, 1, 5, 3, ['m3', 'm4'], 'Bir turda üç İHA sürüsü yollar. Sürülerin menzili 8, hasarı 4', 'Ağır bombardıman çıkaramaz', 'Sürü Kıyameti', 'Her mesafeden üç İHA sürüsü yollar'),
  hayalet: K('Hayalet Filo Pilotu', 'Hayalet Korvet', 27, 1, 2, 1, 6, 4, ['m5', 'm6'], 'Hayalet uçak 1 komuta ucuz. İlk gelen füze yarı vurur', 'Gövdesi ince, 27 canla başlar', 'Görünmez Baskın', 'Bu tur saldırıları batarya ve devriye avcısı durduramaz'),
  sam: K('Savunma Generali', 'Yüzer Kale', 33, 1, 1, 1, 4, 5, ['m7', 'm8'], 'Bataryası iki hedef vurur, bir bataryayla başlar. Mayın 1 komuta ucuz, İHA sürüleri ona 1 eksik vurur', 'Füzesi ve bombardımanı 1 eksik vurur', 'Demir Kubbe', 'Bu tur gelen bütün saldırılar boşa gider'),
  siber: K('Siber Harp Uzmanı', 'Elektronik İstihbarat Gemisi', 28, 1, 2, 1, 6, 3, ['m9', 'm10'], 'Her tur ücretsiz bir sahte yemi olur. İki turda bir, 1 komutaya rakibin planını görür', 'En çok 9 mühimmat taşır', 'Tam Karartma', 'Rakibin karıştırıcısı bu tur, kartları ve radarı sonraki tur çalışmaz'),
  fuze: K('Füze Komutanı', 'Füze Kruvazörü', 30, 1, 1, 2, 4, 6, ['m11', 'm12'], 'Bir turda iki füze atar, menzili 35, hasarı 6. Her tur 1 mühimmat fazla alır', 'Avcı filosu ve devriye avcısı 1 komuta pahalı', 'Kıyamet Salvosu', 'Karıştırıcıyı delen 8 hasar vurur, rakibi 2 kare geri iter'),
  abis: K('Abis Kaptanı', 'Denizaltı Ana Gemisi', 30, 1, 1, 1, 5, 4, ['m13', 'm14'], 'Mayınları 4 hasar vurur, bir mayınla başlar. İki kare gitmek ona ücretsiz, sis ve fırtına onu yavaşlatmaz', 'Ağır bombardıman 1 mühimmat pahalı', 'Derin Torpido', '15 kare içinde savunmayı atlayan 7 hasar vurur'),
  iklim: K('Fırtına Meteoroloğu', 'İklim Araştırma Gemisi', 30, 2, 1, 1, 5, 4, ['m15', 'm16'], 'İklim cezaları ona işlemez, fırtınada her tur 1 komuta fazla alır. Üç turda bir, 2 komutaya iklimi değiştirir', 'Hayalet uçak çıkaramaz', 'Süper Tayfun', 'Rakibi 3 kare geri savurur, savunmalarını siler'),
  zirhli: K('Zırhlı Kruvazör', 'Dretnot Zırhlısı', 38, 1, 1, 1, 4, 5, ['m17', 'm18'], 'Her tur ilk 1 hasarı emer, 6 kareden yakın saldırılar 1 eksik vurur. Borda çarpışmasında 1 alır, 3 vurur', 'Motoru en çok 2. seviye, iki kare gitmek hep 2 komuta', 'Ana Top Ateşi', '10 kare içinde durdurulamayan 9 hasar vurur'),
  korsan: K('Korsan Amiral', 'Hızlı Baskın Firkateyni', 28, 2, 1, 1, 6, 4, ['m19', 'm20'], 'Ceplerden 2 komuta fazla alır, cepten çıkınca 1 kare fazla gider. Deneyimi dörtte bir hızlı artar', 'Ada ona kaynak vermez', 'Büyük Yağma', 'Rakipten 3 komuta, 3 mühimmat ve bir kart çalar'),
};
// Kart: [ad, tür, komuta, mühimmat, metin, rakip seçilir mi]
export const KTUR = { H: 'Hareket', S: 'Saldırı', V: 'Savunma', D: 'Destek', T: 'Tuzak', F: 'Keşif', I: 'İmza', P: 'Prototip' };
export const KART = {
  y1: ['Ani Tamir', 'D', 2, 0, '4 can al'], y2: ['Turbo Motor', 'H', 1, 0, 'Bu tur 2 kare fazla git'], y3: ['Acil Geri Çekilme', 'H', 1, 0, 'Bu tur 2 kare geri çekil, 2 komuta al'], y4: ['Uzun Menzil Yakıtı', 'S', 2, 0, 'Bu tur uçaklarının ve sürülerinin menzili 4 fazla'], y5: ['Eskort Koruması', 'S', 2, 0, 'Bu tur bombardımanının yanında ücretsiz bir avcı filosu kalkar'], y6: ['Yedek Yakıt', 'D', 0, 0, '2 komuta al'],
  y7: ['Cephane İkmali', 'D', 1, 0, '3 mühimmat al'], y8: ['Geri İtme Torpidosu', 'H', 2, 0, 'Rakibi 2 kare geri it', 1], y9: ['Siber Körlük', 'F', 2, 0, 'Rakibin radarı ve taraması sonraki tur çalışmaz', 1], y10: ['Güçlendirilmiş Batarya', 'V', 2, 1, 'Bu tur bataryaların ikişer hedef vurur'], y11: ['Çelik Güverte', 'V', 2, 0, 'Bu tur gelen ilk hasar 3 eksik'], y12: ['Şarapnel Tepmesi', 'V', 2, 0, 'Bu tur düşürdüğün her uçak rakibe 2 hasar verir'],
  y13: ['Cep Baskını', 'S', 2, 0, 'Bu tur cepteki rakibe saldırıların 3 fazla vurur'], y14: ['İkinci Dalga', 'S', 3, 0, 'Bu tur düşen ilk saldırının yerine 6 kare içinde bir İHA sürüsü kalkar'], y15: ['Termal Fişek', 'S', 1, 0, 'Bu tur bir uçağını devriye avcısı düşüremez'], y16: ['Çifte Yem', 'V', 1, 0, 'Bu tur gemine iki sahte yem kur'], y17: ['Aşırı Yükleme', 'V', 2, 0, 'Karıştırıcın bu tur İHA sürülerini de durdurur'], y18: ['Mayın Tarlası', 'T', 3, 0, 'Önündeki ve arkandaki kareye birer gizli mayın bırak'],
  y19: ['Mayın Temizleme', 'F', 1, 0, 'Önündeki 4 karedeki mayınları temizle, bir kart çek'], y20: ['Sessiz Fırlatma', 'S', 3, 0, 'Bu tur füzelerini karıştırıcı saptıramaz'], y21: ['Yüksek İrtifa Keşfi', 'F', 2, 0, 'Rakip planını kilitleyince gideceği yeri ve savunmasını gör, hareketini değiştirebilirsin'], y22: ['Hızlı İniş Cebi', 'D', 2, 0, 'Açılmamış bir cebin ödülünü uzaktan al'], y23: ['İntikam Ateşi', 'S', 3, 0, 'Canın 15 altındaysa bu tur saldırıların 2 fazla vurur'], y24: ['Tam Salvo', 'S', 4, 2, 'Bu tur fazladan bir füze at', 1],
  y25: ['Dron Sürüsü', 'T', 3, 0, 'Dronunun uçtuğu yere yan yana iki gizli mayın ya da bir bariyer bırak'], y26: ['Şamandıra Sabotajı', 'S', 2, 0, 'Rakibin bir şamandırasını patlat, 2 komuta al'], y27: ['Acil Modül Tamiri', 'D', 2, 0, 'Susturulan modüllerini aç, sonraki yükseltme 2 komuta ucuz'], y28: ['Enkaz Fırlatma', 'H', 2, 0, 'Önündeki batık enkazı kaldır, rakip bu tur 1 kare az gider', 1], y29: ['Çift Dron Keşfi', 'F', 1, 0, 'Önündeki 8 kareyi ve en yakın iki cebi gör'], y30: ['İkmal Hattı', 'D', 2, 0, '2 komuta ve 1 mühimmat al. Takımda arkadaşına 3 komuta ve 2 mühimmat gider'],
  y31: ['Geri Dönüş Akıntısı', 'H', 2, 0, 'Rakip 1 kare geri gider, sen 1 kare fazla gidersin', 1], y32: ['Kalkan Şarjı', 'V', 2, 0, '4 kalkan al'], y33: ['Hedef Kilitleme', 'S', 2, 0, 'Bu tur bir füzen ya da bombardımanın kalkanı deler'], y34: ['Yedek Radar', 'F', 1, 0, 'Karıştırma olsa da önündeki 5 kareyi ve en yakın cebi gör'], y35: ['Fırtına Kalkanı', 'V', 2, 0, 'Bu tur iklim sana işlemez'], y36: ['Büyük Takviye', 'D', 4, 0, '3 komuta ve 3 mühimmat al'],
  m1: ['Amiral Sancağı', 'I', 3, 0, 'Modüllerin iki tur 1 seviye üstün sayılır'], m2: ['Sancak Onarımı', 'I', 2, 0, '4 can ve 2 kalkan al'], m3: ['Otonom Sürü', 'I', 2, 0, 'Bu tur İHA sürülerini batarya vuramaz'], m4: ['Yedek Batarya', 'I', 1, 0, 'Bu tur yolladığın her İHA sürüsü sana 1 komuta geri verir'], m5: ['Radar Körü', 'I', 2, 0, 'Rakibin radarı ve taraması iki tur çalışmaz', 1], m6: ['Gölge Sızması', 'I', 3, 0, 'Bu tur hayalet uçağın 2 fazla vurur'],
  m7: ['Çifte Batarya', 'I', 3, 1, 'İki tur boyunca fazladan bir bataryan olur'], m8: ['Kale Kilidi', 'I', 2, 0, 'Bu tur yerinde dur, 5 kalkan al'], m9: ['Sinyal Klonu', 'I', 2, 0, 'Rakibin bir kartının kopyasını al', 1], m10: ['Veri Sızıntısı', 'I', 2, 0, 'Rakip sonraki tura 2 komuta eksik başlar, komuta devredemez', 1], m11: ['Taktik Başlık', 'I', 3, 2, 'Bu tur füzen karıştırıcıyı deler, vurursa rakibin bir modülünü iki tur susturur'], m12: ['Cephe Doldurma', 'I', 1, 0, '4 mühimmat al'],
  m13: ['Sessiz Mayın Ağı', 'I', 2, 0, 'Rakibin önündeki iki kareye gizli mayın döşe', 1], m14: ['Acil Dalış', 'I', 2, 0, 'Bu tur bombardıman ve avcı sana hasar veremez'], m15: ['Yıldırım Koridoru', 'I', 2, 0, 'Bu tur sana gelen uçaklar 2 eksik vurur'], m16: ['Fırtına İtkisi', 'I', 2, 0, 'Sen 2 kare fazla git, rakip 1 kare geri gitsin', 1], m17: ['Çelik Gövde', 'I', 2, 0, '3 can al, bu tur en çok 4 hasar alırsın'], m18: ['Ağır Baraj', 'I', 3, 2, 'Rakip 8 kare içindeyse 5 hasar vur', 1],
  m19: ['Korsan Kancası', 'I', 2, 0, 'Rakip 8 kare içindeyse bir savunmasını çal', 1], m20: ['Ganimet Payı', 'I', 1, 0, 'Rakip geçen tur bir cebe girdiyse 3 komuta ve 2 mühimmat al'],
  z1: ['EMP Füzesi', 'P', 0, 0, 'Rakibe 3 hasar vur, modülleri bir tur 1. seviyeye düşer', 1], z2: ['Çift Kalkan Jeneratörü', 'P', 0, 0, '8 kalkan ve 4 can al'], z3: ['Plazma Anaforu', 'P', 0, 0, 'Rakibi 4 kare geri savur, 4 hasar vur, önündeki mayınları ve engelleri temizle', 1], z4: ['Yörünge Lazeri', 'P', 0, 0, 'Savunma ve mesafe dinlemeden 7 hasar vur', 1], z5: ['Otonom Savaş Dronu', 'P', 0, 0, 'Üç tur boyunca her tur rakibe 2 hasar verir', 1],
};
export const OLAY = [
  ['Yoğun Fırtına', 'gemiler en çok 1 kare ilerler, bataryalar yarı yarıya ıskalar'], ['Ters Akıntı', 'merkeze yakın olan gemi 1 kare geri itilir'], ['Yakıt Sandığı', 'en az 2 kare ilerleyen 2 komuta alır'], ['Güneş Patlaması', 'karıştırıcı ve sahte yem çalışmaz'], ['Açık Gök', 'devriye avcıları iki uçak düşürebilir'],
  ['Kuyruk Rüzgârı', 'uçakların menzili 3 fazla'], ['Kayıp Cephane', 'herkes 2 mühimmat bulur'], ['Sis Perdesi', '10 kareden uzak füzeler 2 eksik vurur'], ['Acil Yardım Sinyali', 'canı az olan gemi 3 can alır'], ['Kararsız Mayın Bölgesi', 'adanın batısına sahipsiz bir mayın düşer'],
];
// S.O.S.: [ad, A, B]; seçenek: [düğme, sonucu]
export const SOS = [
  ['Yanan müttefik muhribi', ['Kurtar', '2 komuta verirsin, 3 deneyim ve güçlü bir kart alırsın'], ['Enkazı yağmala', '3 mühimmat']], ['Terk edilmiş bilim gemisi', ['Verileri al', 'sonraki modül 2 komuta ucuz'], ['Yakıtı çek', '3 komuta']], ['Kaçakçı konvoyu', ['Rüşvet al', '4 komuta, sonraki tur radarın kapalı'], ['Baskın yap', '2 hasar alabilirsin, prototip çıkabilir']],
  ['Fırtınada kaybolan filo', ['Işıkları yak', 'iki kart, rakip planını görür'], ['Sessiz kal', '2 kalkan']], ['Çökmüş denizaltı', ['Mürettebatı kurtar', '3 deneyim ve 2 can'], ['Torpidoları al', '4 mühimmat']], ['Gizemli siyah kutu', ['Şifreyi kır', '1 komuta verirsin, rakibin elini görürsün'], ['Denize at', '2 can']], ['Korsan pazarlığı', ['Öde', '3 komutaya 5 mühimmat'], ['Reddet', '2 deneyim']],
  ['Arızalı hava balonu', ['Tamir et', '2 mühimmat verirsin, iki ücretsiz tarama alırsın'], ['Düşür', '2 komuta']], ['Eski cephane adacığı', ['Dikkatli taşı', '2 mühimmat'], ['Hızlı yükle', 'çoğunlukla 5 mühimmat, bazen 3 hasar']], ['Kutup ışıkları', ['Enerji topla', '3 komuta'], ['Kalkan yükle', '4 kalkan']],
];
// Görev: [ad, ne yapılacağı, ödül, gereken]
export const GOREV = [
  ['Mayın Tuzağı', 'Bir rakibi mayınına bastır', '4 komuta, 2 deneyim', 1], ['Cep Kaşifi', 'İki yan cebe gir', 'ücretsiz bir modül', 2], ['Ada Hakimi', 'Adayı iki tur tut', '5 can, 3 mühimmat', 2], ['Göklerin Efendisi', 'Üç saldırı birimi düşür', '3 deneyim, bir kart', 3], ['Sessiz Sızma', 'Bataryası olan gemiyi hayalet uçakla vur', '3 komuta, 2 mühimmat', 1],
  ['Blöf Ustası', 'Sahte yemle bir saldırıyı boşa harcat', '4 komuta, bir kart', 1], ['Tam Donanım', 'İki modülünü 2. seviyeye çıkar', 'rakibe 4 hasar', 2], ['Konvoy Avcısı', 'Konvoyu ya da zeplini ele geçir', '4 deneyim, 4 can', 1], ['Yakın Çarpışma', '4 kareden yakındaki rakibe iki kez isabet ettir', '4 mühimmat', 2], ['Şamandıra Ağı', 'Aynı anda iki şamandıran olsun', '5 can, 3 komuta', 2],
];
