// Halka İmparatorluğu'nun verileri: halkalar, kuleler, birimler, büyüler, kartlar, olaylar. Şartname belgeler/HALKA-IMPARATORLUGU*.md. Kurallar halkakural.js
export const HALKA = ['Dış', 'Orta', 'İç'], SAYI = [12, 8, 4], TAHT = 220, YON = ['kuzey', 'doğu', 'güney', 'batı'];
// Dilimler: ad, dayanıklılık, etkisi. Sıra halkanın içindeki adetleri de verir (dışta altı çeşitten ikişer, ortada DAGIT sırasıyla)
export const DILIM = {
  kopru: ['Köprü Kapısı', 75, 'yıkan 2 mana ve bir kart kazanır'], kristal: ['Kristal Tarlası', 75, 'krala tur başına 1 mana verir'], sarp: ['Sarp Kaya Suru', 100, 'daha dayanıklıdır'], catlak: ['Çatlak Zemin', 75, 'Yere Delik ve Deprem 1 mana ucuzdur, ritüel burada 2 turda patlar'], ruzgar: ['Rüzgarlı Burç', 75, 'konan uçan 10 can kaybeder'], acik: ['Açık Sur', 75, ''],
  kisla: ['Şövalye Kışlası', 100, 'iki turda bir zırhlı verir, yıkılınca dört turda bir'], atolye: ['Büyü Atölyesi', 100, 'üstündeki kule yüzde 15 güçlüdür, yıkılınca Baş Büyücü bir tur geç hazırlanır'], damar: ['Büyü Damarı', 100, 'biri ayaktayken Baş Büyücü 1 mana az harcar'], demir: ['Demir Kapı', 120, 'daha dayanıklıdır'], avlu: ['Saray Avlusu', 100, ''],
  kursu: ['Büyücü Kürsüsü', 130, 'ehlileştirme şansı yüzde 15 artar'], garnizon: ['Muhafız Garnizonu', 130, 'iç halkadaki şövalyeler 8 güç kazanır'], oda: ['Taht Kristal Odası', 130, 'Taht Kalkanı gelen topu geri yansıtır'], gecit: ['İç Geçit Kapısı', 130, ''],
};
export const DAGIT = [['kopru', 'kopru', 'kristal', 'kristal', 'sarp', 'sarp', 'catlak', 'catlak', 'ruzgar', 'ruzgar', 'acik', 'acik'], ['kisla', 'atolye', 'damar', 'damar', 'demir', 'demir', 'avlu', 'avlu'], ['kursu', 'garnizon', 'oda', 'gecit']];
// ad, can, hasar, mana, söz
export const KULE = [
  ['Gök Ağı Kulesi', 70, 0, 3, 'yakındaki bir uçanı ağa düşürür, o tur bir şey yapamaz'], ['Yıldırım Zıpkın Kulesi', 70, 15, 3, 'uçana 28, yürüyene 15 vurur'], ['Büyü Paratoneri', 75, 0, 3, 'yakınına gelen büyülü topu yutar, ritüeli bir tur geciktirir'], ['Ateş ve Lav Burcu', 75, 15, 3, 'yakınındaki iki yürüyene 15 vurur'],
  ['Ayna Kalkan Kulesi', 70, 0, 4, 'gelen topu geri yansıtır, üç turda bir'], ['Buz Kristal Kulesi', 70, 10, 2, 'bir düşmana 10 vurur, iki turda bir dondurur'], ['Şövalye Burcu', 90, 0, 4, 'üç turda bir Kraliyet Zırhlısı çıkarır'], ['Gözcü Feneri', 65, 0, 2, 'rakibin manasını, elini ve en çok hangi yöne yüklendiğini söyler'],
];
// ad, can, güç, mana, söz
export const SOVALYE = [['Kraliyet Zırhlısı', 50, 18, 2, 'gediği tutar'], ['Kargıcı Süvari', 38, 15, 2, 'bir hamlede iki dilim gider'], ['Kraliyet Muhafızı', 65, 22, 3, 'yalnız iç halkada durur, bir vuruşta devrilmez'], ['Yüzük Muhafızı', 90, 28, 0, 'korkudan, zehirden ve ilk vuruşta devrilmekten korunur']];
export const BIRIM = [['Demir Akıncı', 45, 16, 2, 'gediklerden hızla yürür'], ['Çevik Atlayıcı', 38, 14, 2, 'çukura düşmez'], ['Siper Taşıyıcı', 60, 14, 3, 'aynı yerdekilere gelen kule ateşini üstüne alır']];
// ad, can, güç, mana, söz, binicisiyle
export const EJDER = [['Kızıl Ateş Ejderi', 85, 24, 4, 'Gök Ağı Kulesini ve Şövalye Burcunu yakar, buzdan iki kat yaralanır', '10 fazla vurur'], ['Buzul Ejderi', 85, 22, 4, 'kuleyi bir tur, ateş burcunu iki tur dondurur, ateşten iki kat yaralanır', 'yandaki kuleyi de dondurur'], ['Yıldırım Ejderi', 80, 28, 5, 'Taht Kalkanını deler, paratonere takılırsa 28 can kaybeder', 'surlara 12 fazla vurur'], ['Kaya Zırhlı Ejder', 110, 22, 5, 'zıpkından yarı hasar alır, ağa kolay düşer', 'bütün kulelerden yarı hasar alır']];
// ad, can, güç, uçan, söz, binicisiyle
export const DEV = [
  ['Demir Golem', 115, 30, 0, 'sura 15 fazla vurur', 'sura 30 fazla vurur'], ['Altın Grifon', 90, 25, 1, 'şövalyeye 8 fazla vurur', 'şövalyeden karşılık yemez'], ['Çok Başlı Hidra', 105, 28, 0, 'yandaki dilime de yarı vurur, ateş burcu yoksa turda 15 can yeniler', 'turda 25 can yeniler'], ['Yeleli Savaş Aslanı', 95, 28, 0, 'şövalyeye iki kat vurur', 'devirdiği her şövalye 1 mana verir'],
  ['Taş Kanatlı', 95, 25, 1, 'zıpkından yarı hasar alır', 'zıpkından dörtte bir hasar alır'], ['Fırtına Kartalı', 90, 25, 1, 'konduğu yerin kulesini susturur', 'yandaki kuleyi de susturur'], ['Taşlaştıran Kobra', 92, 25, 0, 'önündeki kuleyi bir tur taşlaştırır', 'kuleyi iki tur taşlaştırır'], ['Obsidyen Devi', 140, 34, 0, 'en dayanıklı dev, havaya kalkan dilimi geçemez', 'Yüzük Muhafızı ona fazladan vuramaz'],
  ['Ateş Semenderi', 90, 28, 0, 'Gök Ağı ve Buz Kristal kulelerini yakar, kapılara 15 fazla vurur', 'her dilime 10 fazla vurur'], ['Buz Kanatlı', 95, 25, 1, 'ateş burcunu iki tur dondurur', 'yandaki kuleyi de dondurur'], ['İğneli Kanat', 92, 25, 1, 'bulunduğu dilimdeki şövalyeler 6 güç kaybeder', 'güç kaybı 12 olur'], ['Kum Solucanı', 105, 28, 0, 'görünmez duvarın ve pusunun altından geçer, depremden iki kat yaralanır', 'yıkık dilimden durmadan geçer'],
];
export const TOP = [['Demir Mancınık', 65, 28, 3, 'paratonerden etkilenmez'], ['Kıvılcım Topu', 65, 34, 4, 'şövalyeleri de yaralar, paratonere takılır']];
// ad, mana, bekleme, söz, hedef: dusman, ucan, dilim, yikik, ritüel
export const BUYU = {
  evcil: ['Uçanı Ehlileştir', 4, 3, 'tutarsa uçan iki tur senin için savaşır. Sağlam uçanda yüzde 25, yarı canlıda 70, ağa düşmüşte 85', 'ucan'], delik: ['Yere Delik', 3, 2, 'küçük yürüyenleri yutar, devlere 45 vurup bir tur durdurur', 'yuruyen'], havaya: ['Dilimi Havaya Kaldır', 3, 3, 'iki tur boyunca yürüyen giremez', 'dilim'], deprem: ['Deprem', 3, 3, 'oradakiler bir tur donar, ritüel bir tur gecikir', 'dusman'], duvar: ['Görünmez Duvar', 2, 2, 'ilk giren 28 can kaybeder ve durur, rakip görmez', 'dilim'],
  ates: ['Ateş Yağmuru', 3, 2, 'oradaki herkese 18, mancınığa 36 vurur', 'dusman'], buz: ['Buz Zinciri', 2, 2, '10 vurur, bir tur dondurur. Kızıl Ejdere iki kat', 'dusman'], firtina: ['Fırtına Patlaması', 2, 2, 'uçana 20 vurur, boşluğa savurur', 'ucan'], toprak: ['Toprak Siperi', 3, 3, 'yıkık dilimi 50 dayanıklılıkla kapatır', 'yikik'], karsi: ['Karşı Büyü', 3, 2, 'ritüeli baştan başlatır', 'rituel'],
};
// Dış liderlerin yetenekleri: ad, mana, bekleme, söz
export const YETENEK = {
  kral: { emir: ['Demir Emir', 2, 3, 'toplar bu tur sura 18 fazla vurur'], capa: ['Halka Çapası', 3, 4, 'seçtiğin halka bu tur dönmez'], kiran: ['Kalkan Kıran Darbe', 3, 4, 'Taht Kalkanı ve ayna kuleleri bu tur işlemez'], sancak: ['Sancak Dik', 2, 3, 'yıkık bir dilimde gelecek tur iki akıncı belirir'] },
  kralice: { ciglik: ['Ejderha Çığlığı', 3, 4, 'uçanların bu tur ağa düşmez ve ehlileşmez'], hiz: ['Ritüel Hızlandırma', 3, 4, 'ritüelin bir tur öne geçer'], korku: ['Zihin Korku Dalgası', 2, 3, 'seçtiğin dilimdeki şövalyeler bir tur donar'], iz: ['Çift Geçit İzi', 2, 3, 'iki saatte sahte akıncı görünür, kuleler onlara da ateş eder'] },
};
export const LIDER = { kral: ['Kral', 120, 22], kralice: ['Kraliçe', 100, 18] };
export const KART = [ // ad, mana, söz. 0-9 iç, 10-19 dış
  ['Gizli Sur', 2, 'seçtiğin dilime görünmez duvar örer'], ['Halka Çift Dönüş', 2, 'bir halkayı iki dilim döndürür'], ['Acil Taş Onarımı', 2, 'bir dilime 40 dayanıklılık verir'], ['Sahte Kule', 2, 'boş dilime sahte kule koyar, ilk saldırıyı boşa çeker'], ['Kule Aşırı Yükleme', 2, 'bir kule bu tur iki kat vurur'],
  ['Yüzük Parlaması', 1, 'Yüzük Muhafızı hemen hazırlanır, 15 can kazanır'], ['Fırtına Kalkanı', 2, 'bir dilime bu tur uçan konamaz'], ['Kraliyet Pususu', 2, 'yıkık dilime ilk giren 28 can kaybeder'], ['Zaman Kilidi', 3, 'ritüeller ve çağırma bir tur gecikir'], ['Mana Patlaması', 2, 'seçtiğin yerdeki bütün düşmanlara 18 vurur'],
  ['Çark Kilidi', 2, 'seçtiğin halka bu tur dönmez'], ['Boz Duman', 2, 'fenerler iki tur yanılır, yeni birimlerin bu tur görülmez'], ['Hızlı Ritüel', 3, 'ritüelin bir tur öne geçer'], ['Çift Yönlü Yanıltma', 2, 'iki saatte sahte akıncı görünür'], ['Yedek Gülle Yağmuru', 2, 'toplar bu tur sura 14 fazla vurur'],
  ['Mana Emme', 2, 'kraldan 2 mana alır'], ['Ejderha Öfkesi', 2, 'uçanların bu tur 14 fazla vurur'], ['Köprü Takviyesi', 2, 'yanan köprünü onarır, 2 mana verir'], ['Kalkan Delici Ok', 2, 'Taht Kalkanı ve ayna kuleleri bu tur işlemez'], ['Gece Sızması', 2, 'bir yürüyen birimin yıkık dilimden hemen geçer, kuleler onu bu tur görmez'],
];
export const OLAY = [
  ['Büyük Çark Akımı', 'halka çevirmek bu tur bedava ve iki dilim dönebilir'], ['Boşluk Fırtınası', 'uçanlar 14 can kaybeder'], ['Mana Kuruması', 'herkes bu tur 1 mana az alır'], ['Taş Yağmuru', 'dış halkadaki kuleler 15 can kaybeder'], ['Kızıl Ay', 'ritüeller ve çağırma bir tur hızlanır'], ['Ejderha Göçü', 'her Gök Ağı Kulesi bu tur iki uçan yakalar'],
  ['Altın Çağ Kıvılcımı', 'herkes 2 mana fazla alır'], ['Çatlayan Zemin', 'Yere Delik ve Deprem yarı bedelle kullanılır'], ['Nemli Barut Gecesi', 'Demir Mancınık bu tur yarı hasar verir'], ['Kırağı Gecesi', 'dışarıda bekleyen yürüyenler 10 can kaybeder'], ['Ters Çekim', 'havaya kaldırılan dilim bir tur daha kalır'], ['Kule Yankısı', 'kuleler bu tur 8 fazla vurur'],
  ['Şövalye Seferberliği', 'Kışla ve Şövalye Burcu hemen birer zırhlı verir'], ['Boşluk Geçidi', 'bir saatte bedava bir Demir Akıncı belirir'], ['Zihin Sisi', 'şövalyeler bu tur 5 güç kaybeder, Yüzük Muhafızı etkilenmez'], ['Ağır Yerçekimi', 'uçanlar bu tur orta halkaya inemez'], ['Kraliyet Hazinesi', 'kral bir kart alır'], ['Dış Kervan', 'kuşatanlar birer kart alır'],
];
export const DUELLO = { agir: 'Ağır Darbe', kalkan: 'Kalkan', kesik: 'Karşı Kesik' }, YENER = { agir: 'kesik', kalkan: 'agir', kesik: 'kalkan' };
