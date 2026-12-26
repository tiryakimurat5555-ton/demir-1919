// Emlak Turu'nun tahtaları: her biri bir ülke. Hepsi bize özgü: durak sırası, fiyatlar, kartlar, yapılar, mahsur kalma ve özel durak; şehir adları gerçektir.
// Her tahta 36 duraktır (eski uygulama sürümleri de çizebilsin). Özel durak (`ozel`): pazar, akinti, gecis, talih, senlik, yaris; sözleri soz.oz ve soz.ozNe.
// Kart: [metin, tür, değer]. al, ode, herkesten, herkese, basa, geri, ulasim, git, tuzak, yapi, tapu, esya (oyuncuda kalır; her tahtada son iki kart)
const S = (ad, g, f) => ({ ad, tur: 'sehir', g, f });
const U = (ad) => ({ ad, tur: 'ulasim', f: 220 });
const I = (ad) => ({ ad, tur: 'isletme', f: 170 });
const X = (tur, ad, ek) => ({ ad, tur, ...ek });
const para = (ad, e, le, i, n) => ({ ad, e, le, i, n }); // lira, liraya, lirayla, lirayı, liran
const kur = (t) => { t.durak.forEach((x) => { if (x.tur === 'sehir') x.k = Math.round(x.f * t.oran); }); t.gecit = t.durak.findIndex((x) => x.tur === 'gecit'); return t; };

const anadolu = kur({
  id: 'anadolu', ad: 'Türkiye', oran: 0.08, para: para('lira', 'liraya', 'lirayla', 'lirayı', 'liran'),
  rota: ['Yayla yolu', 'Göl yolu', 'Taş evler yolu', 'Lezzet yolu', 'Tarih yolu', 'Deniz yolu', 'Büyük şehirler'], yapi: ['boş arsa', 'kamp', 'pansiyon', 'konak', 'saray'],
  durak: [
    X('bas', 'Hareket garı'), S('Kümbet', 0, 80), S('Uzungöl', 0, 90), X('kart', 'Yol haberi'), S('Ayder', 0, 110), U('Kars treni'), S('Eğirdir', 1, 130), S('Sapanca', 1, 130), S('Abant', 1, 150),
    X('gecit', 'Dağ geçidi'), S('Beypazarı', 2, 170), I('Rüzgâr santrali'), S('Safranbolu', 2, 180), S('Mardin', 2, 200), U('Van feribotu'), X('kart', 'Yol haberi'), S('Afyon', 3, 220), S('Gaziantep', 3, 240),
    X('cay', 'Çay bahçesi'), S('Hattuşa', 4, 260), S('Göbeklitepe', 4, 270), X('kart', 'Yol haberi'), S('Efes', 4, 290), U('Kapadokya balonu'), S('Amasra', 5, 310), S('Kaş', 5, 320), S('Bodrum', 5, 350),
    X('firtina', 'Kar fırtınası'), S('İzmir', 6, 380), I('Kaplıca'), X('kart', 'Yol haberi'), S('Ankara', 6, 400), U('Boğaz vapuru'), X('gise', 'Köprü gişesi', { f: 120 }), S('İstanbul', 6, 450), X('bos', 'Seyir tepesi'),
  ],
  soz: { basDan: 'Hareket garından', bas: 'Hareket garında durdu', basCift: 'Hareket garında durup', gise: 'Köprü gişesinde', gecit: 'Dağ geçidi durağında mola verdi', cay: 'Çay bahçesinde dinlendi', kumbara: 'Çay bahçesinde', bos: 'Seyir tepesinde manzaraya baktı', haber: 'yol haberi aldı',
    tuzak: 'kar fırtınasına yakalandı, Dağ geçidi durağında mahsur kaldı', cik: 'karı aştı, yola çıktı', bekle: 'karda beklemeyi sürdürdü', ode: 'yolu açtırmak için', actir: 'Yolu açtır', acti: 'yolu açtırdı', ile: 'kar zinciriyle kurtuldu', esya: 'kar zinciri' },
  kart: [
    ['Çektiğin gün batımı fotoğrafı takvime kapak oldu. 120 lira al', 'al', 120], ['Trende unuttuğun şemsiyeyi getirene çikolata aldın. 30 lira öde', 'ode', 30], ['Köy şenliğinde çuval yarışını kazandın. 60 lira al', 'al', 60], ['Peynir festivaline katıldın, eve beş teker peynirle döndün. 90 lira öde', 'ode', 90],
    ['Gezi günlüğün gazetede yayımlandı. 180 lira al', 'al', 180], ['Termosun devrildi, vagonun koltuğunu temizlettin. 50 lira öde', 'ode', 50], ['Yolculara saz çaldın, şapkana herkes 30 lira attı', 'herkesten', 30], ['Vagondaki herkese simit ısmarladın. Oyunculara 20’şer lira öde', 'herkese', 20],
    ['Ekspres kalkıyor. Hareket garına git', 'basa'], ['Yanlış perondan bindin. İki durak geri dön', 'geri', 2], ['Rehber seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['Kuzenin Efes’te seni bekliyor. Oraya git', 'git', 'Efes'], ['Balıkçılar seni Amasra’ya çağırdı. Oraya git', 'git', 'Amasra'], ['Yollar kapandı', 'tuzak'],
    ['Kış hazırlığı: bütün konaklama yerlerinin çatısı elden geçti. Her basamak için 30 lira öde', 'yapi', 30], ['Turizm ödülü sana verildi. Her tapun için 15 lira al', 'tapu', 15], ['Kayıp kediyi sahibine ulaştırdın. 80 lira al', 'al', 80], ['Fazla bagaj ücreti çıktı. 70 lira öde', 'ode', 70],
    ['Kar zinciri buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Kamyoncu sana kar zincirini armağan etti. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});


// Ülke tahtasını kısa yazımdan kurar. duzen harfleri: B başlangıç, s şehir, k haber, u ulaşım, i işletme, G mahsur yeri, C dinlenme, F tuzak, g gişe, o özel
const FIYAT = [80, 90, 110, 130, 130, 150, 170, 180, 200, 220, 240, 260, 270, 290, 310, 320, 350, 380, 400, 450];
const ulke = ({ duzen, sehir, ulasim, isletme, yer, gise = 120, kart, ...t }) => {
  const c = Object.values(sehir).flatMap((l, g) => l.map((ad) => [ad, g])), u = [...ulasim], i = [...isletme]; let n = 0;
  const durak = [...duzen].map((h) => (h === 's' ? S(...c[n], FIYAT[n++]) : h === 'u' ? U(u.shift()) : h === 'i' ? I(i.shift()) : X({ B: 'bas', k: 'kart', G: 'gecit', C: 'cay', F: 'firtina', g: 'gise', o: 'ozel' }[h], yer[h], h === 'g' ? { f: gise } : {})));
  return kur({ oran: 0.08, ...t, rota: Object.keys(sehir), durak, kart: kart.map(([m, ...x]) => [m.replace(/\{p\}/g, t.para.ad), ...x]) });
};
const avro = para('avro', 'avroya', 'avroyla', 'avroyu', 'avron');

const italya = ulke({
  id: 'italya', ad: 'İtalya', para: avro, ozel: 'talih', yapi: ['boş arsa', 'dükkân', 'kahvehane', 'taş ev', 'saray'],
  duzen: 'BsssuskossGsiusskssCkiusssgsFsssusks',
  sehir: { Sicilya: ['Siraküza', 'Katanya', 'Palermo'], 'Çizmenin topuğu': ['Matera', 'Lecce', 'Bari'], 'Napoli körfezi': ['Sorrento', 'Amalfi', 'Napoli'], Sardinya: ['Alghero', 'Cagliari'], 'Tepe şehirleri': ['Perugia', 'Siena', 'Floransa'], 'Kuzey ovası': ['Verona', 'Cenova', 'Torino'], 'Büyük şehirler': ['Milano', 'Venedik', 'Roma'] },
  ulasim: ['Sicilya feribotu', 'Gece treni', 'Sahil otobüsü', 'Gondol seferi'], isletme: ['Zeytinyağı değirmeni', 'Makarna fabrikası'],
  yer: { B: 'Liman meydanı', k: 'Kartpostal', G: 'Boş peron', C: 'Dondurmacı', F: 'Tren grevi', g: 'Otoyol gişesi', o: 'Dilek çeşmesi' },
  soz: { basDan: 'Liman meydanından', bas: 'Liman meydanında durdu', basCift: 'Liman meydanında durup', gise: 'Otoyol gişesinde', gecit: 'Boş peron durağında sandviç yedi', cay: 'Dondurmacıda dinlendi', kumbara: 'Dondurmacıda', haber: 'kartpostal aldı', oz: ['Dilek çeşmesinde dilek tuttu', 'kazandı', 'Dilek çeşmesine', 'attı'], ozNe: 'şansına göre para verir ya da alır',
    tuzak: 'tren grevine denk geldi, Boş peron durağında mahsur kaldı', cik: 'yolcu otobüsü buldu, yola çıktı', bekle: 'peronda beklemeyi sürdürdü', ode: 'taksi tutmak için', actir: 'Taksi tut', acti: 'taksi tuttu', ile: 'bisiklete atladı, kurtuldu', esya: 'bisiklet' },
  kart: [
    ['Ninenin sos tarifi yarışmayı kazandı. 120 {p} al', 'al', 120], ['Dondurman gömleğine aktı, temizleyiciye uğradın. 30 {p} öde', 'ode', 30], ['Meydanda mandolin çaldın. 60 {p} al', 'al', 60], ['Gondolda şapkanı suya düşürdün. 40 {p} öde', 'ode', 40],
    ['Yaptığın mozaik müzeye alındı. 180 {p} al', 'al', 180], ['Yanlış yere park ettin. 80 {p} öde', 'ode', 80], ['Karnaval maskeni herkes beğendi, oyuncular 30’ar {p} verdi', 'herkesten', 30], ['Bütün masaya pizza ısmarladın. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Vapur kalkıyor. Liman meydanına git', 'basa'], ['Dar sokaklarda kayboldun. İki durak geri dön', 'geri', 2], ['Postacı seni en yakın ulaşım hattına bırakıyor', 'ulasim'], ['Floransa’da sergin açılıyor. Oraya git', 'git', 'Floransa'], ['Napoli’de fırından yeni pizza çıktı. Oraya git', 'git', 'Napoli'], ['Hoparlör bir şey duyuruyor', 'tuzak'],
    ['Yapılarının kiremitleri yenilendi. Her basamak için 30 {p} öde', 'yapi', 30], ['Turizm derneği seni ödüllendirdi. Her tapun için 15 {p} al', 'tapu', 15], ['Bağ bozumuna yardım ettin. 80 {p} al', 'al', 80], ['Kahveni ayakta değil masada içtin, hesap kabardı. 50 {p} öde', 'ode', 50],
    ['Bisikletçi sana yeni bir bisiklet armağan etti. Mahsur kalınca kullanmak için sakla', 'esya'], ['Komşun eski bisikletini verdi. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const ingiltere = ulke({
  id: 'ingiltere', ad: 'İngiltere', para: para('sterlin', 'sterline', 'sterlinle', 'sterlini', 'sterlinin'), ozel: 'gecis', gise: 110, yapi: ['boş arsa', 'kulübe', 'pansiyon', 'malikâne', 'kale'],
  duzen: 'BssksusssoiGssusksssCiusgosskFssusss',
  sehir: { 'Güney kıyısı': ['Hastings', 'Portsmouth', 'Brighton'], 'Batı kıyısı': ['Penzance', 'Plymouth', 'Bristol'], 'Orta İngiltere': ['Derby', 'Coventry', 'Nottingham'], 'Göller bölgesi': ['Kendal', 'Keswick', 'Windermere'], Kuzey: ['Leeds', 'Newcastle', 'York'], 'Sanayi şehirleri': ['Liverpool', 'Manchester'], 'Büyük şehirler': ['Cambridge', 'Oxford', 'Londra'] },
  ulasim: ['Kanal teknesi', 'Buharlı tren', 'Çift katlı otobüs', 'Manş feribotu'], isletme: ['Yün fabrikası', 'Çay deposu'],
  yer: { B: 'Saat kulesi', k: 'Posta kutusu', G: 'Bataklık yolu', C: 'Çay salonu', F: 'Yoğun sis', g: 'Köprü geçişi', o: 'Yeraltı treni' },
  soz: { basDan: 'Saat kulesinden', bas: 'Saat kulesinde durdu', basCift: 'Saat kulesinde durup', gise: 'Köprü geçişinde', gecit: 'Bataklık yolu kıyısında yürüyüş yaptı', cay: 'Çay salonunda dinlendi', kumbara: 'Çay salonunda', haber: 'posta kutusunu açtı', oz: 'yeraltı trenine bindi, öteki istasyonda indi', ozNe: 'öteki Yeraltı treni istasyonuna götürür',
    tuzak: 'yoğun siste yolunu yitirdi, Bataklık yolu durağında mahsur kaldı', cik: 'sisin içinden çıktı, yolu buldu', bekle: 'sisin dağılmasını bekledi', ode: 'rehber tutmak için', actir: 'Rehber tut', acti: 'rehber tuttu', ile: 'sis feneriyle yolu buldu, kurtuldu', esya: 'sis feneri' },
  kart: [
    ['Balkabağın köy fuarında birinci oldu. 120 {p} al', 'al', 120], ['Şemsiyen rüzgârda ters döndü. 30 {p} öde', 'ode', 30], ['Çan kulesinde nöbet tuttun. 60 {p} al', 'al', 60], ['Kütüphane kitabını on yıl geç getirdin. 50 {p} öde', 'ode', 50],
    ['Tavan arasında değerli bir tablo buldun. 180 {p} al', 'al', 180], ['Martı balığını kaptı, yenisini aldın. 40 {p} öde', 'ode', 40], ['Dedektif hikâyeni okuyan herkes sana 30 {p} verdi', 'herkesten', 30], ['Bütün masaya çay ve kurabiye ısmarladın. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Çan on ikiyi vurdu. Saat kulesine git', 'basa'], ['Yolun solundan gitmeyi unuttun. Üç durak geri dön', 'geri', 3], ['Nazik bir bekçi seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['York’ta eski surlar yürüyüşü var. Oraya git', 'git', 'York'], ['Liverpool’da rıhtım şenliği başlıyor. Oraya git', 'git', 'Liverpool'], ['Göz gözü görmüyor', 'tuzak'],
    ['Yapılarının bacaları temizlendi. Her basamak için 30 {p} öde', 'yapi', 30], ['Bahçelerin yılın bahçesi seçildi. Her tapun için 15 {p} al', 'tapu', 15], ['Kaçan koyunları ağıla soktun. 80 {p} al', 'al', 80], ['Düdüklü çaydanlığın patladı, mutfağı boyattın. 70 {p} öde', 'ode', 70],
    ['Deniz fenerinin bekçisi sana bir sis feneri verdi. Mahsur kalınca kullanmak için sakla', 'esya'], ['Bitpazarında sağlam bir sis feneri buldun. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const almanya = ulke({
  id: 'almanya', ad: 'Almanya', para: avro, ozel: 'akinti', yapi: ['boş arsa', 'bağ evi', 'pansiyon', 'konak', 'şato'],
  duzen: 'BskssusssGsokissusCskisusssFssgkusss',
  sehir: { 'Kuzey kıyısı': ['Emden', 'Husum', 'Kiel'], 'Doğu şehirleri': ['Erfurt', 'Leipzig', 'Dresden'], 'Kara Orman': ['Triberg', 'Freiburg'], 'Masal yolu': ['Kassel', 'Hameln', 'Bremen'], 'Ren kıyısı': ['Koblenz', 'Bonn', 'Köln'], Güney: ['Ulm', 'Nürnberg', 'Stuttgart'], 'Büyük şehirler': ['Hamburg', 'Münih', 'Berlin'] },
  ulasim: ['Teleferik', 'Ren gemisi', 'Tramvay hattı', 'Hızlı tren'], isletme: ['Saat atölyesi', 'Ekmek fabrikası'],
  yer: { B: 'Merkez garı', k: 'Gazete ilanı', G: 'Uzun kuyruk', C: 'Pasta evi', F: 'Yol çalışması', g: 'Köprü geçişi', o: 'Otoban' },
  soz: { basDan: 'Merkez garından', bas: 'Merkez garında durdu', basCift: 'Merkez garında durup', gise: 'Köprü geçişinde', gecit: 'Uzun kuyruk durağında simit yedi', cay: 'Pasta evinde dinlendi', kumbara: 'Pasta evinde', haber: 'gazete ilanı okudu', oz: 'otobana çıktı, dört durak ileri gitti', ozNe: 'dört durak ileri götürür',
    tuzak: 'yol çalışmasına takıldı, Uzun kuyruk durağında mahsur kaldı', cik: 'kuyruktan sıyrıldı, yola çıktı', bekle: 'kuyrukta beklemeyi sürdürdü', ode: 'çekici çağırmak için', actir: 'Çekici çağır', acti: 'çekici çağırdı', ile: 'haritadan yan yolu buldu, kurtuldu', esya: 'yol haritası' },
  kart: [
    ['Guguklu saatin sergide ödül aldı. 120 {p} al', 'al', 120], ['Şişeleri yanlış kutuya attın. 30 {p} öde', 'ode', 30], ['Fırında üç yüz çeşit ekmeği saydın. 70 {p} al', 'al', 70], ['Bileti makineye bastırmayı unuttun. 60 {p} öde', 'ode', 60],
    ['Garajındaki eski arabaya koleksiyoncu talip oldu. 190 {p} al', 'al', 190], ['Pazar günü çim biçtin, komşular şikâyet etti. 50 {p} öde', 'ode', 50], ['Orman korosunu yönettin, oyuncular 30’ar {p} verdi', 'herkesten', 30], ['Herkese kestaneli pasta ısmarladın. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Tren tam vaktinde kalkıyor. Merkez garına git', 'basa'], ['Yanlış çıkıştan saptın. İki durak geri dön', 'geri', 2], ['Yolcu danışma seni en yakın ulaşım hattına yolluyor', 'ulasim'], ['Bremen’de sokak çalgıcıları buluşuyor. Oraya git', 'git', 'Bremen'], ['Köln’de karnaval başladı. Oraya git', 'git', 'Köln'], ['Turuncu huniler göründü', 'tuzak'],
    ['Yapılarının ahşap kirişleri yenilendi. Her basamak için 30 {p} öde', 'yapi', 30], ['Güneş panellerin ödül getirdi. Her tapun için 15 {p} al', 'tapu', 15], ['Bisiklet yarışını bitiren en yaşlı köpeğin sahibisin. 80 {p} al', 'al', 80], ['Depozitolu bardağı kırdın. 40 {p} öde', 'ode', 40],
    ['Benzinlikte ayrıntılı bir yol haritası buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Emekli şoför sana yol haritasını verdi. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const japonya = ulke({
  id: 'japonya', ad: 'Japonya', oran: 0.1, para: para('yen', 'yene', 'yenle', 'yeni', 'yenin'), ozel: 'senlik', yapi: ['boş arsa', 'çay evi', 'dükkân', 'han', 'pagoda'],
  duzen: 'BssussisksGsssusskCossusgksisFssusks',
  sehir: { 'Kuzey adası': ['Abaşiri', 'Hakodate', 'Sapporo'], Kuzeydoğu: ['Aomori', 'Akita', 'Sendai'], 'Güney adaları': ['Naha', 'Kagoşima', 'Nagazaki'], 'Batı kıyısı': ['Matsue', 'Okayama', 'Hiroşima'], 'Dağ yolu': ['Takayama', 'Nagano'], 'Eski başkentler': ['Kanazava', 'Nara', 'Kyoto'], 'Büyük şehirler': ['Yokohama', 'Osaka', 'Tokyo'] },
  ulasim: ['Dağ treni', 'Ada feribotu', 'Şehir metrosu', 'Hızlı tren'], isletme: ['Pirinç değirmeni', 'Kâğıt atölyesi'],
  yer: { B: 'Kırmızı kapı', k: 'Talih kâğıdı', G: 'Dağ tapınağı', C: 'Kaplıca', F: 'Tayfun', g: 'Köprü gişesi', o: 'Kiraz çiçeği şenliği' },
  soz: { basDan: 'Kırmızı kapıdan', bas: 'Kırmızı kapıda durdu', basCift: 'Kırmızı kapıda durup', gise: 'Köprü gişesinde', gecit: 'Dağ tapınağı bahçesinde yürüdü', cay: 'Kaplıcada dinlendi', kumbara: 'Kaplıcada', haber: 'talih kâğıdı çekti', oz: 'Kiraz çiçeği şenliğinde fener astı, her oyuncudan', ozNe: 'her oyuncudan 25 yen aldırır',
    tuzak: 'tayfuna yakalandı, Dağ tapınağı durağında mahsur kaldı', cik: 'yağmurun dindiğini gördü, yola çıktı', bekle: 'tapınakta yağmurun dinmesini bekledi', ode: 'dağ aracını çağırmak için', actir: 'Dağ aracı çağır', acti: 'dağ aracı çağırdı', ile: 'sağlam şemsiyesini açtı, kurtuldu', esya: 'sağlam şemsiye' },
  kart: [
    ['Kâğıttan katladığın turna sergiye alındı. 120 {p} al', 'al', 120], ['Trende uyuyup son durağa gittin. 40 {p} öde', 'ode', 40], ['Şiir akşamında alkış aldın. 60 {p} al', 'al', 60], ['Geyikler haritanı yedi, yenisini aldın. 30 {p} öde', 'ode', 30],
    ['Yetiştirdiğin minik çam ağacı birinci seçildi. 180 {p} al', 'al', 180], ['İçecek makinesinden on kutu birden düştü. 60 {p} öde', 'ode', 60], ['Davul gösterine gelen herkes 30 {p} verdi', 'herkesten', 30], ['Yolculuktan herkese armağan getirdin. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Yeni yıl geldi. Kırmızı kapıya git', 'basa'], ['Terliklerini handa unuttun. Üç durak geri dön', 'geri', 3], ['İstasyon görevlisi seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['Kyoto’da çay töreni seni bekliyor. Oraya git', 'git', 'Kyoto'], ['Sapporo’da kardan heykeller yapılıyor. Oraya git', 'git', 'Sapporo'], ['Bulutlar hızla dönüyor', 'tuzak'],
    ['Yapılarının kâğıt kapıları yenilendi. Her basamak için 30 {p} öde', 'yapi', 30], ['Mahallenin en temiz sokağı seninki. Her tapun için 15 {p} al', 'tapu', 15], ['Kayıp cüzdanı görevliye teslim ettin. 90 {p} al', 'al', 90], ['Makarnayı höpürdetirken komşunun kravatına sıçrattın. 50 {p} öde', 'ode', 50],
    ['Usta sana sağlam bir şemsiye yaptı. Mahsur kalınca kullanmak için sakla', 'esya'], ['Kayıp eşya bürosu sağlam şemsiyeni buldu. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const misir = ulke({
  id: 'misir', ad: 'Mısır', para: para('lira', 'liraya', 'lirayla', 'lirayı', 'liran'), ozel: 'pazar', gise: 130, yapi: ['boş arsa', 'çadır', 'dükkân', 'han', 'saray'],
  duzen: 'BsksusosisssGsksusssCsssiuksFsksguss',
  sehir: { 'Batı çölü': ['Bahariye', 'Siva'], 'Nil deltası': ['Tanta', 'Mansura', 'Reşid'], 'Orta Nil': ['Minya', 'Asyut', 'Sohag'], 'Kanal boyu': ['Süveyş', 'İsmailiye', 'Port Said'], Kızıldeniz: ['Safaga', 'Hurgada', 'Dahab'], 'Eski kentler': ['Edfu', 'Asvan', 'Luksor'], 'Büyük şehirler': ['Gize', 'İskenderiye', 'Kahire'] },
  ulasim: ['Deve kervanı', 'Çöl treni', 'Yelkenli kayık', 'Nil gemisi'], isletme: ['Hurma bahçesi', 'Papirüs atölyesi'],
  yer: { B: 'Nil iskelesi', k: 'Papirüs', G: 'Issız vaha', C: 'Nane çayı bahçesi', F: 'Kum fırtınası', g: 'Kanal geçişi', o: 'Kapalı çarşı' },
  soz: { basDan: 'Nil iskelesinden', bas: 'Nil iskelesinde durdu', basCift: 'Nil iskelesinde durup', gise: 'Kanal geçişinde', gecit: 'Issız vaha kıyısında su içti', cay: 'Nane çayı bahçesinde dinlendi', kumbara: 'Nane çayı bahçesinde', haber: 'papirüs açtı', oz: 'Kapalı çarşıda', ozNe: 'zarın on katı para kazandırır',
    tuzak: 'kum fırtınasına yakalandı, Issız vaha durağında mahsur kaldı', cik: 'kumdan sıyrıldı, yola çıktı', bekle: 'fırtınanın dinmesini bekledi', ode: 'kılavuz tutmak için', actir: 'Kılavuz tut', acti: 'kılavuz tuttu', ile: 'pusulayla yolunu buldu, kurtuldu', esya: 'pusula' },
  kart: [
    ['Kazıda bulduğun çömlek müzeye konuldu. 120 {p} al', 'al', 120], ['Deven inatlaştı, bir çuval hurma aldın. 40 {p} öde', 'ode', 40], ['Nil kıyısında balık tutma yarışını kazandın. 70 {p} al', 'al', 70], ['Pazarlıkta yenildin. 60 {p} öde', 'ode', 60],
    ['Eski yazıyı çözdün, bilginler seni ödüllendirdi. 180 {p} al', 'al', 180], ['Şapkan piramidin tepesine uçtu. 30 {p} öde', 'ode', 30], ['Ud dinletine gelen herkes 30 {p} verdi', 'herkesten', 30], ['Herkese nane çayı ısmarladın. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Gemi kalkıyor. Nil iskelesine git', 'basa'], ['Kum tepelerini karıştırdın. Üç durak geri dön', 'geri', 3], ['Çöl kılavuzu seni en yakın ulaşım hattına bırakıyor', 'ulasim'], ['Luksor’da balon turu var. Oraya git', 'git', 'Luksor'], ['Reşid’de eski bir taş bulundu. Oraya git', 'git', 'Reşid'], ['Ufuk sarardı', 'tuzak'],
    ['Yapılarının önündeki kum temizlendi. Her basamak için 30 {p} öde', 'yapi', 30], ['Gölgeliklerin yolcuları sevindirdi. Her tapun için 15 {p} al', 'tapu', 15], ['Müzenin kedisini buldun. 80 {p} al', 'al', 80], ['Kayığın yelkeni yırtıldı. 70 {p} öde', 'ode', 70],
    ['Kumda bir pusula buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Kaptan sana pusulasını verdi. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const amerika = ulke({
  id: 'amerika', ad: 'Amerika', para: para('dolar', 'dolara', 'dolarla', 'doları', 'doların'), ozel: 'yaris', yapi: ['boş arsa', 'karavan', 'motel', 'çiftlik', 'gökdelen'],
  duzen: 'BssusksssGkssiusossCsksussgsksFiusss',
  sehir: { 'Güneybatı çölü': ['Tucson', 'Santa Fe', 'Phoenix'], 'Büyük ovalar': ['Omaha', 'Tulsa', 'Denver'], 'Nehir boyu': ['Memphis', 'Nashville', 'New Orleans'], 'Göller kıyısı': ['Cleveland', 'Detroit', 'Chicago'], Kuzeybatı: ['Boise', 'Portland', 'Seattle'], 'Batı kıyısı': ['San Diego', 'San Francisco', 'Los Angeles'], 'Doğu kıyısı': ['Boston', 'New York'] },
  ulasim: ['Uzun yol otobüsü', 'Nehir vapuru', 'Kıta treni', 'İç hat uçağı'], isletme: ['Mısır silosu', 'Petrol kuyusu'],
  yer: { B: 'Kasaba benzinliği', k: 'Radyo anonsu', G: 'Yeraltı sığınağı', C: 'Yol lokantası', F: 'Hortum', g: 'Köprü geçişi', o: 'Rodeo' },
  soz: { basDan: 'Kasaba benzinliğinden', bas: 'Kasaba benzinliğinde durdu', basCift: 'Kasaba benzinliğinde durup', gise: 'Köprü geçişinde', gecit: 'Yeraltı sığınağı kapısında mola verdi', cay: 'Yol lokantasında dinlendi', kumbara: 'Yol lokantasında', haber: 'radyo anonsu dinledi', oz: 'Rodeoda', ozNe: 'zar yedi ya da üstüyse 120 kazandırır, değilse 40 ödetir',
    tuzak: 'hortumdan kaçtı, Yeraltı sığınağı durağında mahsur kaldı', cik: 'kapağı açtı, yola çıktı', bekle: 'sığınakta beklemeyi sürdürdü', ode: 'kurtarma kamyoneti çağırmak için', actir: 'Kamyonet çağır', acti: 'kamyonet çağırdı', ile: 'pilli radyodan havanın açıldığını duydu, kurtuldu', esya: 'pilli radyo' },
  kart: [
    ['Dev balkabağın fuarda rekor kırdı. 130 {p} al', 'al', 130], ['Karavanının lastiği patladı. 50 {p} öde', 'ode', 50], ['Garaj satışında eski plaklarını sattın. 70 {p} al', 'al', 70], ['Rakun buzdolabını boşalttı. 40 {p} öde', 'ode', 40],
    ['Çizgi romanın yayımlandı. 180 {p} al', 'al', 180], ['Kasabada hız sınırını aştın. 80 {p} öde', 'ode', 80], ['Bandoda trompet çaldın, oyuncular 30’ar {p} verdi', 'herkesten', 30], ['Herkese elmalı turta ısmarladın. Oyunculara 20’şer {p} öde', 'herkese', 20],
    ['Depoyu doldurma zamanı. Kasaba benzinliğine git', 'basa'], ['Çıkışı kaçırdın. İki durak geri dön', 'geri', 2], ['Kamyoncu seni en yakın ulaşım hattına bırakıyor', 'ulasim'], ['New Orleans’ta sokak şenliği var. Oraya git', 'git', 'New Orleans'], ['Seattle’da yağmurda koşu düzenleniyor. Oraya git', 'git', 'Seattle'], ['Gökyüzü yeşile döndü', 'tuzak'],
    ['Yapılarının tabela ışıkları değişti. Her basamak için 30 {p} öde', 'yapi', 30], ['Yol boyunun en güler yüzlü ev sahibi seçildin. Her tapun için 15 {p} al', 'tapu', 15], ['Kaçan buzağıyı yakaladın. 80 {p} al', 'al', 80], ['Mısır tarlasındaki labirentte kayboldun. 30 {p} öde', 'ode', 30],
    ['Çekmecede çalışan bir pilli radyo buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Şerif sana pilli radyosunu bıraktı. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});
export const TAHTALAR = { anadolu, italya, ingiltere, almanya, japonya, misir, amerika };
