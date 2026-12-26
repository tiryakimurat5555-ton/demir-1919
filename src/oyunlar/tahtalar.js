// Emlak Turu'nun tahtaları. Hepsi bize özgü: durak adları, sıraları, fiyatlar, kartlar, para, yapılar, mahsur kalma ve özel durak.
// Her tahta 36 duraktır (eski uygulama sürümleri de çizebilsin); özel durak: pazar, akinti, gecis, kazan.
// Kart: [metin, tür, değer]. al, ode, herkesten, herkese, basa, geri, ulasim, git, tuzak, yapi, tapu, esya (oyuncuda kalır; her tahtada son iki kart)
const S = (ad, g, f) => ({ ad, tur: 'sehir', g, f });
const U = (ad) => ({ ad, tur: 'ulasim', f: 220 });
const I = (ad) => ({ ad, tur: 'isletme', f: 170 });
const X = (tur, ad, ek) => ({ ad, tur, ...ek });
const para = (ad, e, le, i, n) => ({ ad, e, le, i, n }); // lira, liraya, lirayla, lirayı, liran
const kur = (t) => { t.durak.forEach((x) => { if (x.tur === 'sehir') x.k = Math.round(x.f * t.oran); }); t.gecit = t.durak.findIndex((x) => x.tur === 'gecit'); return t; };

const anadolu = kur({
  id: 'anadolu', ad: 'Anadolu treni', oran: 0.08, para: para('lira', 'liraya', 'lirayla', 'lirayı', 'liran'),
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

const ipek = kur({
  id: 'ipek', ad: 'İpek Yolu', oran: 0.08, para: para('akçe', 'akçeye', 'akçeyle', 'akçeyi', 'akçen'), ozel: 'pazar',
  rota: ['Hanlar kolu', 'Kafkas kolu', 'Bahçeler kolu', 'Çöl kolu', 'Türkistan kolu', 'Dağ kolu', 'Doğu kolu'], yapi: ['boş arsa', 'çadır', 'dükkân', 'han', 'kervansaray'],
  durak: [
    X('bas', 'Kervan meydanı'), S('Sultanhanı', 0, 80), X('kart', 'Yolcu mektubu'), S('Ağzıkarahan', 0, 90), S('Harput', 0, 110), I('Baharat deposu'), S('Tiflis', 1, 130), U('At kervanı'), S('Gence', 1, 130), S('Şeki', 1, 150),
    X('gecit', 'Issız kuyu'), S('Tebriz', 2, 170), S('Nişabur', 2, 180), X('ozel', 'Pazar yeri'), S('İsfahan', 2, 200), U('Hazar gemisi'), S('Merv', 3, 220), S('Hive', 3, 240), X('cay', 'Nar bahçesi'), X('kart', 'Yolcu mektubu'),
    S('Taşkent', 4, 260), S('Buhara', 4, 270), U('Deve kervanı'), S('Semerkant', 4, 300), X('gise', 'Sınır kapısı', { f: 110 }), S('Yarkent', 5, 310), S('Hoten', 5, 320), S('Kaşgar', 5, 350), X('firtina', 'Kum fırtınası'),
    I('İpek atölyesi'), S('Turfan', 6, 380), X('kart', 'Yolcu mektubu'), S('Dunhuang', 6, 400), U('Nehir salı'), X('kart', 'Yolcu mektubu'), S('Çangan', 6, 450),
  ],
  soz: { basDan: 'Kervan meydanından', bas: 'Kervan meydanında durdu', basCift: 'Kervan meydanında durup', gise: 'Sınır kapısında', gecit: 'Issız kuyu başında su içti', cay: 'Nar bahçesinde dinlendi', kumbara: 'Nar bahçesinde', haber: 'yolcu mektubu aldı',
    tuzak: 'kum fırtınasına yakalandı, Issız kuyu durağında mahsur kaldı', cik: 'kumdan sıyrıldı, yola çıktı', bekle: 'fırtınanın dinmesini bekledi', ode: 'kılavuz tutmak için', actir: 'Kılavuz tut', acti: 'kılavuz tuttu', ile: 'pusulayla yolunu buldu, kurtuldu', esya: 'pusula' },
  kart: [
    ['İpek topların yağmurdan sağlam çıktı. 120 akçe al', 'al', 120], ['Deven pazarda bir sepet kavun yedi. 40 akçe öde', 'ode', 40], ['Masal anlatma yarışında han halkını ağlattın. 90 akçe al', 'al', 90], ['Terazin ayarsız çıktı, yenisini aldın. 60 akçe öde', 'ode', 60],
    ['Bir seyyah haritanı satın aldı. 170 akçe al', 'al', 170], ['Çarığın delindi, ustaya uğradın. 30 akçe öde', 'ode', 30], ['Kervanın aşçısı sensin, herkes sana 30 akçe verdi', 'herkesten', 30], ['Bütün kervana nar şerbeti ısmarladın. Oyunculara 20’şer akçe öde', 'herkese', 20],
    ['Yeni kervan toplanıyor. Kervan meydanına git', 'basa'], ['Ayak izlerini karıştırdın. Üç durak geri dön', 'geri', 3], ['Yaşlı deveci seni en yakın ulaşım hattına bırakıyor', 'ulasim'], ['Semerkant’ta kâğıt ustası seni bekliyor. Oraya git', 'git', 'Semerkant'], ['Şeki’de düğün var, davetlisin. Oraya git', 'git', 'Şeki'], ['Ufuk sarardı', 'tuzak'],
    ['Bütün yapıların kapısı yeniden boyandı. Her basamak için 30 akçe öde', 'yapi', 30], ['Kervancıbaşı defterini övdü. Her tapun için 15 akçe al', 'tapu', 15], ['Kaybolan tayı buldun. 80 akçe al', 'al', 80], ['Baharat çuvalı yırtıldı, yol tarçın koktu. 70 akçe öde', 'ode', 70],
    ['Kumda bir pusula buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Gökbilimci sana pusulasını verdi. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const deniz = kur({
  id: 'deniz', ad: 'Derin deniz', oran: 0.08, para: para('inci', 'inciye', 'inciyle', 'inciyi', 'incin'), ozel: 'akinti',
  rota: ['Kıyı sığlığı', 'Mercan bahçesi', 'Yosun ormanı', 'Batıklar', 'Mağaralar', 'Işıklı derinlik', 'Dip şehirleri'], yapi: ['boş kumluk', 'kabin', 'gözlemevi', 'kubbe', 'deniz sarayı'],
  durak: [
    X('bas', 'Dalış iskelesi'), S('Midye Koyu', 0, 80), S('Yengeç Geçidi', 0, 90), S('Kumul Düzü', 0, 110), X('kart', 'Şişedeki mesaj'), S('Süngerli', 1, 130), U('Denizaltı hattı'), S('Denizatı Sokağı', 1, 130), S('Kızıl Mercan', 1, 150), X('ozel', 'Akıntı'),
    I('Dalga santrali'), X('gecit', 'Yosun düğümü'), S('Yeşil Perde', 2, 170), S('Salyangoz Tepesi', 2, 180), S('Kalamar Yuvası', 2, 200), U('Dalgıç çanı'), X('kart', 'Şişedeki mesaj'), S('Paslı Çapa', 3, 220), S('Eski Kalyon', 3, 240),
    X('cay', 'Kabarcık kahvesi'), S('Yankı Mağarası', 4, 260), S('Ahtapot Kapısı', 4, 270), X('kart', 'Şişedeki mesaj'), S('İnci Mağarası', 4, 290), U('Cam asansör'), X('gise', 'Mercan kapısı', { f: 120 }), S('Mavi Işık', 5, 310), S('Denizanası Bulvarı', 5, 320), S('Fenerbalığı Meydanı', 5, 350),
    X('firtina', 'Girdap'), X('kart', 'Şişedeki mesaj'), S('Balina Durağı', 6, 380), U('Kaplumbağa servisi'), S('Sessiz Çukur', 6, 400), I('İnci çiftliği'), S('Cam Kubbe', 6, 450),
  ],
  soz: { basDan: 'Dalış iskelesinden', bas: 'Dalış iskelesinde durdu', basCift: 'Dalış iskelesinde durup', gise: 'Mercan kapısında', gecit: 'Yosun düğümü durağında balıkları izledi', cay: 'Kabarcık kahvesinde dinlendi', kumbara: 'Kabarcık kahvesinde', haber: 'şişedeki mesajı okudu',
    tuzak: 'girdaba kapıldı, Yosun düğümü durağında mahsur kaldı', cik: 'yosunlardan kurtuldu, yüzmeye başladı', bekle: 'yosunların arasında bekledi', ode: 'dalgıç çağırmak için', actir: 'Dalgıç çağır', acti: 'dalgıç çağırdı', ile: 'yedek tüple yüzeye çıktı, kurtuldu', esya: 'yedek tüp' },
  kart: [
    ['Batıkta eski bir gemi çanı buldun. 120 inci al', 'al', 120], ['Ahtapot sekiz eldiven istedi, almak zorunda kaldın. 50 inci öde', 'ode', 50], ['Denizatı yarışında birinci oldun. 90 inci al', 'al', 90], ['Paletini yengeç kesti. 40 inci öde', 'ode', 40],
    ['Bilim insanları çizdiğin dip haritasını aldı. 180 inci al', 'al', 180], ['Pencere camın buğulandı, yenisi takıldı. 60 inci öde', 'ode', 60], ['Balina korosunu yönettin, herkes sana 30 inci verdi', 'herkesten', 30], ['Herkese yosun çorbası ısmarladın. Oyunculara 20’şer inci öde', 'herkese', 20],
    ['Yeni dalış başlıyor. Dalış iskelesine git', 'basa'], ['Ters yöne yüzdün. İki durak geri dön', 'geri', 2], ['Yunuslar seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['Eski Kalyon’da sandık açılıyor. Oraya git', 'git', 'Eski Kalyon'], ['Mavi Işık’ta gösteri var. Oraya git', 'git', 'Mavi Işık'], ['Sular dönmeye başladı', 'tuzak'],
    ['Yapılarının üstündeki midyeler temizlendi. Her basamak için 30 inci öde', 'yapi', 30], ['Mercanları koruduğun için ödül aldın. Her tapun için 15 inci al', 'tapu', 15], ['Yavru foku annesine ulaştırdın. 80 inci al', 'al', 80], ['Denizaltın park yasağına takıldı. 70 inci öde', 'ode', 70],
    ['Kumda dolu bir yedek tüp buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Dalgıç arkadaşın sana yedek tüp bıraktı. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const uzay = kur({
  id: 'uzay', ad: 'Uzay', oran: 0.09, para: para('kredi', 'krediye', 'krediyle', 'krediyi', 'kredin'), ozel: 'gecis',
  rota: ['Ay üsleri', 'Kızıl vadiler', 'Taş kuşağı', 'Bulut dünyası', 'Halkalar', 'Buz dünyaları', 'Uzak yıldızlar'], yapi: ['boş arazi', 'kapsül', 'modül', 'istasyon', 'koloni'],
  durak: [
    X('bas', 'Fırlatma rampası'), S('Toz Ovası', 0, 90), S('Gri Krater', 0, 100), U('Ay mekiği'), S('Mavi Doğuş', 0, 120), X('kart', 'Telsiz mesajı'), S('Pas Vadisi', 1, 140), X('ozel', 'Solucan deliği'), S('Kutup Buzulu', 1, 140), S('Kızıl Kanyon', 1, 160),
    X('gecit', 'Sessiz yörünge'), S('Demir Kaya', 2, 180), I('Güneş tarlası'), S('Çifte Taş', 2, 190), S('Maden Halkası', 2, 210), U('Yük roketi'), S('Bulut Limanı', 3, 230), X('kart', 'Telsiz mesajı'), S('Fırtına Gözü', 3, 250),
    X('cay', 'Sera bahçesi'), S('Buz Halkası', 4, 270), S('Gümüş Halka', 4, 280), U('Güneş yelkenlisi'), S('Halka Tiyatrosu', 4, 310), X('gise', 'Uzay gümrüğü', { f: 130 }), X('ozel', 'Solucan deliği'), S('Mavi Sis', 5, 320), S('Donuk Deniz', 5, 340), S('Elmas Yağmuru', 5, 370),
    X('firtina', 'Göktaşı yağmuru'), I('Oksijen fabrikası'), S('İkiz Güneş', 6, 400), X('kart', 'Telsiz mesajı'), S('Kuyruklu Kent', 6, 420), U('Işın treni'), S('Işık Kapısı', 6, 480),
  ],
  soz: { basDan: 'Fırlatma rampasından', bas: 'Fırlatma rampasında durdu', basCift: 'Fırlatma rampasında durup', gise: 'Uzay gümrüğünde', gecit: 'Sessiz yörünge durağında yıldızları izledi', cay: 'Sera bahçesinde dinlendi', kumbara: 'Sera bahçesinde', haber: 'telsiz mesajı aldı',
    tuzak: 'göktaşı yağmuruna yakalandı, Sessiz yörünge durağında mahsur kaldı', cik: 'motoru çalıştırdı, yola çıktı', bekle: 'yörüngede dönmeyi sürdürdü', ode: 'çekici gemi çağırmak için', actir: 'Çekici çağır', acti: 'çekici gemi çağırdı', ile: 'yedek motorla yörüngeden çıktı, kurtuldu', esya: 'yedek motor' },
  kart: [
    ['Yeni bir kuyruklu yıldıza adın verildi. 130 kredi al', 'al', 130], ['Kahven yerçekimsiz ortamda dağıldı, tavanı sildirdin. 40 kredi öde', 'ode', 40], ['Ay taşı koleksiyonun sergilendi. 90 kredi al', 'al', 90], ['Uzay giysinin fermuarı takıldı. 60 kredi öde', 'ode', 60],
    ['Yetiştirdiğin domates istasyonun en iyisi seçildi. 190 kredi al', 'al', 190], ['Robotun kendine şapka sipariş etmiş. 50 kredi öde', 'ode', 50], ['Mürettebata saç kestin, herkes sana 30 kredi verdi', 'herkesten', 30], ['Doğum gününde herkese tüpte pasta dağıttın. Oyunculara 20’şer kredi öde', 'herkese', 20],
    ['Yeni görev başlıyor. Fırlatma rampasına git', 'basa'], ['Haritayı ters tuttun. Üç durak geri dön', 'geri', 3], ['Otomatik pilot seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['Halka Tiyatrosu’nda oyunun ilk gecesi. Oraya git', 'git', 'Halka Tiyatrosu'], ['Kızıl Kanyon’da ayak izleri bulundu. Oraya git', 'git', 'Kızıl Kanyon'], ['Radar taş gösteriyor', 'tuzak'],
    ['Yapılarının hava süzgeçleri değişti. Her basamak için 35 kredi öde', 'yapi', 35], ['Yılın kâşifi seçildin. Her tapun için 15 kredi al', 'tapu', 15], ['Kayıp uyduyu yörüngesine oturttun. 90 kredi al', 'al', 90], ['Işık hızı sınırını aştın. 80 kredi öde', 'ode', 80],
    ['Hurdalıkta çalışan bir yedek motor buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Mühendis arkadaşın yedek motorunu verdi. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});

const perili = kur({
  id: 'perili', ad: 'Perili kasaba', oran: 0.12, para: para('altın', 'altına', 'altınla', 'altını', 'altının'), ozel: 'kazan',
  rota: ['Eski mahalle', 'Bostan yolu', 'Orman kıyısı', 'Göl kıyısı', 'Kasaba meydanı', 'Tepe evleri', 'Şato yolu'], yapi: ['boş arsa', 'kulübe', 'köşk', 'kule', 'şato'],
  durak: [
    X('bas', 'Kasaba kapısı'), S('Gıcırtılı Kapı', 0, 80), X('kart', 'Fısıltı'), S('Sisli Sokak', 0, 90), S('Kör Lamba', 0, 110), U('Hayalet tramvay'), X('ozel', 'Cadı kazanı'), S('Karga Meşesi', 1, 130), S('Korkuluk Tarlası', 1, 130), S('Balkabağı Bostanı', 1, 150),
    X('gise', 'Bekçi kulübesi', { f: 100 }), S('Mantar Çemberi', 2, 170), S('Baykuş Kütüğü', 2, 180), S('Fısıltılı Koru', 2, 200), I('Mum atölyesi'), X('gecit', 'Kilitli mahzen'), U('Sisli sandal'), S('Batık Çan', 3, 220), S('Ayna Gölü', 3, 240), X('kart', 'Fısıltı'),
    X('cay', 'Hayaletler kahvesi'), S('Boş Tiyatro', 4, 260), S('Durmuş Saat', 4, 270), S('Kuklacı Dükkânı', 4, 290), U('Atsız araba'), X('kart', 'Fısıltı'), S('Yarasalı Çatı', 5, 310), S('Rüzgârlı Köşk', 5, 320), I('İksir dükkânı'), S('Kırk Odalı Ev', 5, 350),
    X('firtina', 'Gizli kapak'), U('Uçan süpürge'), S('Taş Köprü', 6, 380), X('kart', 'Fısıltı'), S('Örümcekli Kule', 6, 400), S('Ay Işığı Şatosu', 6, 450),
  ],
  soz: { basDan: 'Kasaba kapısından', bas: 'Kasaba kapısında durdu', basCift: 'Kasaba kapısında durup', gise: 'Bekçi kulübesinde', gecit: 'Kilitli mahzen önünden parmak ucunda geçti', cay: 'Hayaletler kahvesinde dinlendi', kumbara: 'Hayaletler kahvesinde', haber: 'bir fısıltı duydu',
    tuzak: 'gizli kapaktan düştü, Kilitli mahzen durağında mahsur kaldı', cik: 'kapıyı omuzladı, dışarı çıktı', bekle: 'mahzende beklemeyi sürdürdü', ode: 'bekçiyi çağırmak için', actir: 'Bekçiyi çağır', acti: 'bekçiyi çağırdı', ile: 'paslı anahtarla kapıyı açtı, kurtuldu', esya: 'paslı anahtar' },
  kart: [
    ['Tavan arasında unutulmuş bir kumbara buldun. 120 altın al', 'al', 120], ['Hayalet çarşafını yıkattı, hesabı sana yazdı. 50 altın öde', 'ode', 50], ['En ürkütücü balkabağı senin oldu. 90 altın al', 'al', 90], ['Kara kedi yününü çözdü. 30 altın öde', 'ode', 30],
    ['Kırk yıldır duran saati çalıştırdın. 170 altın al', 'al', 170], ['Süpürgen havada bozuldu. 70 altın öde', 'ode', 70], ['Hayalet hikâyen herkesi titretti, dinleyenler 30 altın verdi', 'herkesten', 30], ['Kapını çalan herkese şeker dağıttın. Oyunculara 20’şer altın öde', 'herkese', 20],
    ['Gün doğuyor. Kasaba kapısına git', 'basa'], ['Arkandan bir öksürük geldi. Üç durak geri kaç', 'geri', 3], ['Fener kendiliğinden yandı, seni en yakın ulaşım hattına götürüyor', 'ulasim'], ['Boş Tiyatro’da perde açılıyor. Oraya git', 'git', 'Boş Tiyatro'], ['Batık Çan gece yarısı çalacak. Oraya git', 'git', 'Batık Çan'], ['Ayağının altındaki tahta oynadı', 'tuzak'],
    ['Yapılarının bütün örümcek ağları alındı. Her basamak için 30 altın öde', 'yapi', 30], ['Kasaba seni en cesur komşu seçti. Her tapun için 15 altın al', 'tapu', 15], ['İskeletin kayıp düğmesini buldun. 80 altın al', 'al', 80], ['Aynadaki yansıman borç almış. 60 altın öde', 'ode', 60],
    ['Saksının altında paslı bir anahtar buldun. Mahsur kalınca kullanmak için sakla', 'esya'], ['Karga ayağının dibine paslı bir anahtar bıraktı. Mahsur kalınca kullanmak için sakla', 'esya'],
  ],
});
export const TAHTALAR = { anadolu, ipek, deniz, uzay, perili };
