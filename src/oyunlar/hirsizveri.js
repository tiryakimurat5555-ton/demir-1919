// Hırsız Polis verileri (şartname: belgeler/HIRSIZ-POLIS*.md). Hızlar km/s, süreler saniye, mesafeler metre.
export const SERIT = ['sol', 'orta', 'sağ'];
// motor: ses adı; ivme: saniyede kazanılan km/s
export const HIRSIZ = {
  simsek: { ad: 'Kara Şimşek', tip: 'Spor araba', can: 120, hiz: 285, ivme: 34, nitro: 100, motor: 'spor', ozel: 'duman', ozelAd: 'Duman perdesi', bek: 14, soz: 'Arkana duman bırakır, yakındaki polis 2,5 saniye savrulur' },
  hayalet: { ad: 'Sessiz Hayalet', tip: 'Elektrikli araba', can: 105, hiz: 295, ivme: 48, nitro: 90, motor: 'elektrik', ozel: 'sessiz', ozelAd: 'Sessiz kaçış', bek: 16, soz: '4 saniye iz bırakmaz: helikopter kaybeder, yakalama sayacı durur' },
  boga: { ad: 'Demir Boğa', tip: 'Zırhlı araba', can: 160, hiz: 265, ivme: 28, nitro: 110, motor: 'kasli', ozel: 'tampon', ozelAd: 'Kıran tampon', bek: 15, soz: '5 saniye içindeki ilk barikatı hasarsız ve hızını kesmeden yarar' },
  tilki: { ad: 'Sokak Tilkisi', tip: 'Drift arabası', can: 110, hiz: 278, ivme: 40, nitro: 120, motor: 'drift', ozel: 'cift', ozelAd: 'Çift şerit kayışı', bek: 10, soz: 'Bir uçtan öbür uca tek hamlede geçer, 25 nitro kazandırır' },
};
export const POLIS = {
  devriye: { ad: 'Devriye', tip: 'Dengeli polis arabası', can: 140, hiz: 280, ivme: 36, motor: 'devriye', enerji: 8, soz: 'Barikat 28 enerjiye kurulur' },
  otoban: { ad: 'Otoban Takip', tip: 'Süper spor polis arabası', can: 115, hiz: 305, ivme: 44, motor: 'super', enerji: 7, soz: 'Hırsızı 3 saniyede yakalar' },
  zirhli: { ad: 'Zırhlı Ekip', tip: 'Ağır polis arabası', can: 190, hiz: 260, ivme: 28, motor: 'agir', enerji: 9, soz: 'Yandan çarpınca iki kat hasar verir' },
  siber: { ad: 'Siber Kruvazör', tip: 'Elektrikli komuta arabası', can: 125, hiz: 288, ivme: 46, motor: 'elektrik', enerji: 10, soz: 'Elektrik kilidi ucuzdur, helikopter 4 saniye uzun kalır' },
};
// [ad, enerji, bekleme, söz]
export const MUDAHALE = {
  barikat: ['Barikat', 35, 12, '400 metre ileride hırsızın şeridini ve bir şerit daha kapatır, bir şerit hep açık kalır'],
  kapan: ['Çivili kapan', 30, 10, '300 metre ileride, senin bulunduğun şeride. Basan 15 hasar alır, 4 saniye yavaşlar'],
  trafik: ['Kamyon', 25, 8, 'Senin bulunduğun şeritten hırsızın üstüne kamyon gelir'],
  heli: ['Helikopter', 50, 22, '12 saniye hırsızı gösterir ve biraz yavaşlatır'],
  emp: ['Elektrik kilidi', 45, 14, '80 metreden yakınsan hırsızın nitrosunu ve ekipmanını 5 saniye kilitler'],
  pusu: ['Pusu', 60, 25, 'Sonraki yol ayrımının orta ya da sağ kolunun çıkışına barikat kurar'],
};
// [ad, bekleme, söz]
export const EKIPMAN = {
  yag: ['Yağ', 14, 'Bulunduğun şeridi kaygan yapar, oradan geçen polis savrulur'],
  telsiz: ['Telsiz karıştırıcı', 18, 'Polis 5 saniye yol kesemez'],
  yukle: ['Nitro yükleme', 16, 'Anında 45 nitro'],
  tamir: ['Acil tamir', 24, '20 can onarır, 1,5 saniye biraz yavaşlatır'],
  sok: ['Şok tamponu', 15, '3 saniye bütün çarpma hasarını yarıya indirir'],
  rampa: ['Rampa', 20, 'Önündeki engelin üstünden atlarsın'],
};
// Yoldaki engeller: [ad, hasar, kalan hız oranı, toparlanma süresi]
export const ENGEL = {
  barikat: ['Barikat', 22, 0.5, 2.5], kapan: ['Kapan', 15, 0.55, 4], kamyon: ['Kamyon', 14, 0.7, 1.5], araba: ['Araba', 10, 0.75, 1.2], koni: ['Yol çalışması', 8, 0.8, 1],
  kapi: ['Kapı kapanıyor', 18, 0.5, 2, 'Kapı'], vinc: ['Vinç', 16, 0.6, 1.5], kaya: ['Kaya düşüyor', 20, 0.5, 2, 'Kaya'], hangar: ['Hangar kapısı', 18, 0.5, 2], trafo: ['Trafo', 6, 0.85, 1], cokme: ['Köprü çöküyor', 25, 0.4, 2.5, 'Köprü'],
  gayzer: ['Gayzer', 0, 1, 0], tren: ['Tren geçiyor', 20, 0.5, 2.5, 'Tren'], cali: ['Çalılık', 4, 0.88, 0.8], viraj: ['Keskin viraj', 6, 0.72, 1.2], yag: ['Yağ', 10, 0.7, 2.5],
};
// Etaplar: ilk ve son sabit, aradakiler karışır. tehlike: null ise paketten gelir
export const BOLGE = {
  sehir: { ad: 'Şehir merkezi', ortam: 'sehir', tehlike: ['araba', 'araba', 'kamyon', 'koni'] },
  cevre: { ad: 'Çevre yolu', ortam: null, tehlike: null },
  tunel: { ad: 'Tünel', ortam: 'tunel', tehlike: ['araba', 'kamyon', 'araba'] },
  firtina: { ad: 'Fırtınalı dağ geçidi', ortam: 'firtina', tehlike: ['kaya', 'araba', 'viraj'], islak: true },
  hat: { ad: 'Barikat hattı', ortam: null, tehlike: null, hat: true },
  final: { ad: 'Son düzlük', ortam: 'acikyol', tehlike: ['araba', 'kamyon'], son: true },
};
export const PAKET = {
  fabrika: { ad: 'fabrika ve liman', ortam: 'liman', tehlike: ['kapi', 'vinc', 'kamyon'] },
  kanyon: { ad: 'kanyon', ortam: 'kanyon', tehlike: ['kaya', 'kaya', 'viraj'] },
  us: { ad: 'askeri üs', ortam: 'us', tehlike: ['hangar', 'trafo', 'kamyon'] },
  kopru: { ad: 'eski köprüler', ortam: 'col', tehlike: ['cokme', 'araba', 'viraj'] },
  buz: { ad: 'buz gölü', ortam: 'buz', tehlike: ['gayzer', 'viraj', 'araba'], buzlu: true },
  sahil: { ad: 'sahil ve orman', ortam: 'sahil', tehlike: ['tren', 'cali', 'araba'] },
  otoban: { ad: 'kalabalık otoban', ortam: 'sehir', tehlike: ['araba', 'kamyon', 'kamyon', 'araba'] },
};
// Yol ayrımının kolları, etabın kimliğine göre. hiz: hız tavanına eklenir; kor: helikopter göremez; dar: polis yanaşamaz; telsiz: polis bu kadar saniye yol kesemez
export const KOL = {
  sehir: [{ id: 'sokak', ad: 'ara sokak', hiz: -25, kor: 1, dar: 1, viraj: 1 }, { id: 'bulvar', ad: 'geniş bulvar' }, { id: 'santiye', ad: 'şantiye', engel: 'koni' }],
  cevre: [{ id: 'ahsap', ad: 'ahşap köprü', dar: 1 }, { id: 'otoyol', ad: 'otoyol', hiz: 15, ucuz: 1 }, { id: 'kiyi', ad: 'kıyı yolu', nitro: 30 }],
  tunel: [{ id: 'hava', ad: 'havalandırma tüneli', yalpa: 1, kor: 1 }, { id: 'anatunel', ad: 'ana tünel', telsiz: 6, kor: 1 }, { id: 'servis', ad: 'servis çıkışı', viraj: 1 }],
  firtina: [{ id: 'dag', ad: 'toprak yol', rampa: 2 }, { id: 'ekspres', ad: 'hızlı yol', hiz: 20, engel: 'kamyon' }, { id: 'cayir', ad: 'benzinlik', can: 20, nitro: 25, yavas: 2 }],
  hat: [{ id: 'konteyner', ad: 'konteyner limanı', kor: 1, viraj: 2 }, { id: 'cikis', ad: 'otoban çıkışı', hiz: 10, engel: 'barikat' }, { id: 'kirik', ad: 'kırık köprü', kirik: 1 }],
};
// Rastgele yol olayları: [duyuru, süre]
export const OLAY = {
  yagmur: ['Yağmur başladı, yol kaygan', 12], dalga: ['Trafik yoğunlaştı', 12], konvoy: ['Kamyon konvoyu geliyor', 8], devriye: ['Polis helikopteri devriyede', 10],
  duzluk: ['Açık düzlük, hız sınırı yükseldi', 10], takviye: ['Polise takviye geldi, enerjisi hızlı doluyor', 8], ruzgar: ['Sert rüzgâr, araba yalpalıyor', 5], istasyon: ['Sağda yakıt istasyonu', 0],
};
const S = (i) => SERIT[i];
// Çarpılan şeyin adı: "Kaya düşüyor" değil "Kaya"
export const engelAdi = (t) => ENGEL[t][4] || ENGEL[t][0];
const acik = (p) => (p.a.length === 1 ? `${S(p.a[0])} açık` : p.a.length === 2 ? `${S(p.k[0])} kapalı` : '');
const gelen = (ad) => (p) => (p.a.length ? `${ad}, ${acik(p)}` : ad);
// Sürüş duyuruları: kod → { h: hırsızın duyacağı, p: polisin duyacağı, ses, on: önemli (o anki sözü keser) }. Söz işlevi olayın bilgisini alır. Boş söz duyurulmaz, yalnız sesi çalar.
const E = (h, p, ses, on) => ({ h, p, ses, on });
export const DUYURU = {
  geri3: E('3', '3', 'geri'), geri2: E('2', '2', 'geri'), geri1: E('1', '1', 'geri'), basla: E('Kaç!', 'Kovala!', 'basla', 1),
  bolge: E((p) => p.ad, (p) => p.ad, 'bolge'),
  barikat: E(gelen('Barikat'), '', 'barikat', 1), kapan: E(gelen('Kapan'), '', 'kapan', 1), kamyon: E(gelen('Kamyon'), gelen('Kamyon'), 'kamyon', 1), araba: E(gelen('Araba'), gelen('Araba'), 'araba', 1), koni: E(gelen('Yol çalışması'), gelen('Yol çalışması'), 'koni', 1),
  kapi: E(gelen('Kapı kapanıyor'), gelen('Kapı kapanıyor'), 'kapi', 1), vinc: E(gelen('Vinç'), gelen('Vinç'), 'vinc', 1), kaya: E(gelen('Kaya düşüyor'), gelen('Kaya düşüyor'), 'kaya', 1), hangar: E(gelen('Hangar kapısı'), gelen('Hangar kapısı'), 'hangar', 1),
  trafo: E(gelen('Trafo'), gelen('Trafo'), 'trafo', 1), cokme: E(gelen('Köprü çöküyor'), gelen('Köprü çöküyor'), 'cokme', 1), gayzer: E((p) => `Gayzer ${S(p.k[0])} şeritte`, (p) => `Gayzer ${S(p.k[0])} şeritte`, 'gayzer', 1), tren: E('Tren geçiyor, fren yap', 'Tren geçiyor, fren yap', 'tren', 1),
  cali: E(gelen('Çalılık'), gelen('Çalılık'), 'cali', 1), viraj: E('Keskin viraj, yavaşla', 'Keskin viraj, yavaşla', 'viraj', 1), yag: E('', (p) => `Yağ ${S(p.k[0])} şeritte`, 'yag', 1),
  carpti: E((p) => `Çarptın: ${engelAdi(p.t)}, ${p.v} hasar`, (p) => (p.b ? `Çarptın: ${engelAdi(p.t)}, ${p.v} hasar` : `Hırsız çarptı: ${engelAdi(p.t)}`), 'carpti', 1),
  bastin: E('Kapana bastın, yavaşladın', 'Hırsız kapana bastı', 'bastin', 1), savruldu: E('Polis savruldu', 'Savruldun', 'savruldu', 1), elektrik: E('Elektrik çarptı, nitro kilitli', 'Elektrik çarptı', 'emp', 1),
  drift: E('Drift, nitro kazandın', '', 'drift'), virajsert: E((p) => `Virajı sert aldın, ${p.v} hasar`, (p) => (p.b ? `Virajı sert aldın, ${p.v} hasar` : ''), 'drift', 1), gectin: E('', '', 'gecis'), yarildi: E('Barikatı yardın', 'Hırsız barikatı yardı', 'yarildi', 1), atladi: E('Üstünden atladın', 'Hırsız engelin üstünden atladı', 'indi'),
  iyi: E((p) => `${p.t === 'nitro' ? 'Nitro' : 'Tamir'} ${S(p.s)} şeritte`, '', 'iyi', 1), itildi: E((p) => `Rüzgâr ${S(p.s)} şeride itti`, '', 'gecis', 1), tik: E('', '', 'tik'), bitis: E('', '', ''),
  ucus: E('Havadasın', '', 'ucus'), indi: E('', '', 'indi'), nitroal: E((p) => `${p.v} nitro aldın`, '', 'nitroal'), canal: E((p) => `${p.v} can onarıldı`, '', 'tamir'),
  ayrim: E((p) => `Yol ayrımı. ${p.l.map((x, i) => `${['Sol', 'Orta', 'Sağ'][i]}: ${x}`).join(', ')}`, (p) => `Yol ayrımı. ${p.l.map((x, i) => `${['Sol', 'Orta', 'Sağ'][i]}: ${x}`).join(', ')}`, 'ayrim', 1),
  kol: E((p) => `Yolun: ${p.ad}`, (p) => `Yolun: ${p.ad}`, 'kol'), kolgor: E('', (p) => `Hırsız ${S(p.s)} kola girdi, ${p.ad}`, 'telsiz', 1), kolkayip: E('', 'Hırsız başka kola girdi', 'telsiz', 1), birlesti: E('Yollar birleşti', 'Yollar birleşti', ''),
  nitro: E('', 'Hırsız nitro bastı', 'nitro'), nitroyok: E('Nitro yetmiyor', '', 'nitroyok'), kilitli: E('Kilitli', 'Yol kesilemiyor', 'nitroyok'), hazirdegil: E((p) => `${p.v} saniye sonra hazır`, (p) => `${p.v} saniye sonra hazır`, 'nitroyok'), enerjiyok: E('', (p) => `Enerji yetmiyor, ${p.v} gerek`, 'nitroyok'), uzaksin: E('', 'Çok uzaksın', 'nitroyok'),
  duman: E('Duman bıraktın', 'Hırsız duman bıraktı', 'duman', 1), sessiz: E('İz bırakmıyorsun', 'Hırsızın izi kayboldu', 'sessiz', 1), sessizbitti: E('Sessiz kaçış bitti', '', ''), tampon: E('Tampon hazır', '', 'tampon'), cift: E('', '', 'drift'),
  yagat: E('Yağ bıraktın', '', 'yagat'), telsiz: E('Telsizi karıştırdın', 'Telsiz karıştı, 5 saniye yol kesilemez', 'parazit', 1), yukle: E('45 nitro yüklendi', '', 'yukle'), tamir: E('20 can onarıldı', '', 'tamir'), sok: E('Şok tamponu açık', '', 'tampon'),
  barikatkur: E('', (p) => `Barikat kuruldu, ${S(p.a[0])} açık`, 'kur'), kapankur: E('', (p) => `Kapan ${S(p.k[0])} şeride atıldı`, 'kur'), kamyonkur: E('', (p) => `Kamyon ${S(p.k[0])} şeritte`, 'kur'), pusukur: E('Çıkışta pusu var', (p) => `Pusu kuruldu: ${p.ad}`, 'pusu', 1),
  heli: E('Tepende helikopter var', 'Helikopter hırsızı görüyor', 'helikur', 1), helibitti: E('Helikopter gitti', 'Helikopter ayrıldı', ''), emp: E('Nitro ve ekipman kilitlendi', 'Hırsız kilitlendi', 'emp', 1), empbitti: E('Kilit açıldı', '', 'yukle'),
  yandan: E((p) => `Polis yandan çarptı, ${p.v} hasar`, (p) => `Yandan çarptın, ${p.v} hasar verdin`, 'yandan', 1), yakin: E('Polis yanında, kaç!', 'Yakaladın, bırakma!', 'yakin', 1), uzaklasti: E('Kurtuldun', 'Hırsız uzaklaştı', ''), yaklasti: E('Polis yaklaştı', 'Hırsıza yaklaştın', 'siren'),
  yikildi: E('Polis arabası devre dışı', 'Araban devre dışı, 8 saniye sonra yedek ekip', 'yikildi', 1), yedek: E('Yedek ekip peşinde', 'Yedek ekip yolda', 'siren', 1), azcan: E('Canın azaldı', 'Hırsızın canı azaldı', 'azcan', 1), yari: E('Yarı yol', 'Yarı yol', ''), sonkm: E('Son 1 kilometre', 'Son 1 kilometre', '', 1),
  olay: E((p) => OLAY[p.id][0], (p) => OLAY[p.id][0], 'olay'), gaz: E((p) => ['Fren', 'Orta hız', 'Tam gaz'][p.v], (p) => ['Fren', 'Orta hız', 'Tam gaz'][p.v], ''),
};
