// Ses temaları: her oyunun bir mekânı vardır. Mekân ortam sesini, sıra, kazanma ve kaybetme seslerini verir; oyun kendi olaylarını ekler.
// Oyunun gönderdiği ses adı (kart, topla, ceza…) burada oyuna özgü sese çevrilir. `soz`: olayın cümlesine göre daha da özel ses.
// Ayrıntı ve gerekçe: belgeler/SES-TEMALARI.md. Ses adları src/ses/liste.js'te olmalı (testler/ses.test.js denetler).
const MEKAN = {
  kahve: { ortam: 'ortkahve', sira: 'caykasik', kazandin: 'kahvealkis', bitis: 'kahvealkis', kaybettin: 'kahveoo', pas: 'pas' },
  italya: { ortam: 'ortitalya', sira: 'fincan', kazandin: 'bravo', bitis: 'bravo', kaybettin: 'kahveoo' },
  casino: { ortam: 'ortcasino', sira: 'cipkar', kazandin: 'casinoalkis', bitis: 'casinoalkis', kaybettin: 'cipdok', kart: 'kecekart' },
  ev: { ortam: 'ortev', sira: 'kupavur', kazandin: 'aileey', bitis: 'aileey', kaybettin: 'ailegul' },
  soba: { ortam: 'ortsoba', sira: 'kupavur', kazandin: 'aileey', bitis: 'aileey', kaybettin: 'ailegul' },
  yol: { ortam: 'ortyol', sira: 'korna', kazandin: 'finis', bitis: 'finis', kaybettin: 'motorsus' },
  kedi: { ortam: 'ortkedi', sira: 'miyav', kazandin: 'aileey', bitis: 'aileey', kaybettin: 'kedihis' },
  bozkir: { ortam: 'ortbozkir', sira: 'cingirak', kazandin: 'kahvealkis', bitis: 'kahvealkis', kaybettin: 'kahveoo' },
  ada: { ortam: 'ortada', sira: 'buz', kazandin: 'bravo', bitis: 'bravo', kaybettin: 'kahveoo' },
  gemi: { ortam: 'ortgemi', sira: 'gemizili', kazandin: 'korsanhey', bitis: 'korsanhey', kaybettin: 'mirilti' },
  taverna: { ortam: 'orttaverna', sira: 'masrapa', kazandin: 'tavernahey', bitis: 'tavernahey', kaybettin: 'tavernagul' },
  kulup: { ortam: 'ortkulup', sira: 'satrancsaat', kazandin: 'nazikalkis', bitis: 'nazikalkis', kaybettin: 'sahdevir' },
  park: { ortam: 'ortpark', sira: 'bisiklet', kazandin: 'nazikalkis', bitis: 'nazikalkis', kaybettin: 'kahveoo' },
  okul: { ortam: 'ortokul', sira: 'bisiklet', kazandin: 'cocukhey', bitis: 'cocukhey', kaybettin: 'cocukoo' },
  deniz: { ortam: 'ortdeniz', sira: 'gemiduduk', kazandin: 'denizhey', bitis: 'denizhey', kaybettin: 'batti' },
  studyo: { ortam: 'ortstudyo', sira: 'zil', kazandin: 'stualkis', bitis: 'stualkis', kaybettin: 'stuoo' },
  sinif: { ortam: 'ortsinif', sira: 'cetvel', kazandin: 'cocukhey', bitis: 'cocukhey', kaybettin: 'cocukoo' },
  gar: { ortam: 'ortgar', sira: 'kondudugu', kazandin: 'garalkis', bitis: 'garalkis', kaybettin: 'trenkalk' },
  col: { ortam: 'ortcol', sira: 'devecani', kazandin: 'kervanhey', bitis: 'kervanhey', kaybettin: 'deveses' },
  derin: { ortam: 'ortsualti', sira: 'dalgiccan', kazandin: 'yunus', bitis: 'yunus', kaybettin: 'balina' },
  uzay: { ortam: 'ortistasyon', sira: 'telsiztik', kazandin: 'kontrolalkis', bitis: 'kontrolalkis', kaybettin: 'gucdus' },
  perili: { ortam: 'ortperili', sira: 'baykus', kazandin: 'cadigul', bitis: 'cadigul', kaybettin: 'kurtulu' },
  bahce: { ortam: 'ortbahce', sira: 'sira', kazandin: 'nazikalkis', bitis: 'nazikalkis', kaybettin: 'kahveoo' },
};
// Tahtanın sesleri: takas ve ipotek imzası her tahtada aynıdır, gerisi tahtaya özgüdür
const emlakSes = (mekan, { para, ...x }) => [mekan, { ...x, teklif: para, tekkart: para, kart: x.tas, secildi: 'imza', elbitti: x.pisti }, [[/yol parası|daha aldı|kumbara/, para], [/takas|karşı teklif/, 'imza']], ['pul', 'teklif', 'pisti']];
const OYUN = {
  pisti: ['kahve', { pisti: 'elvurhey', ihale: 'saldiri', teklif: 'pas', elbitti: 'desteduz' }],
  batak: ['kahve', { teklif: 'pas', pas: 'vurtek', ihale: 'saldiri', ceza: 'kahveoo', elbitti: 'desteduz' }],
  okey: ['kahve', { tascek: 'okeycek', elbitti: 'istakadevir', pisti: 'kahveey' }],
  tavla: ['kahve', { saldiri: 'pulkir', topla: 'pultopla', elbitti: 'tavlakapa' }],
  scopa: ['italya', { pisti: 'supurgebravo', elbitti: 'desteduz' }],
  doksandokuz: ['casino', { pul: 'cip', pisti: 'cipdok', ceza: 'cipver', elbitti: 'desteduz' }],
  blof: ['casino', { teklif: 'saldiri', ihale: 'cip', ceza: 'topla', tekkart: 'cipdok' }],
  renk: ['ev', { saldiri: 'kartvur', ceza: 'cekcok', tekkart: 'islik', elbitti: 'aileey', ihale: 'saldiri' }],
  papaz: ['ev', { ceza: 'ailegul', tekkart: 'islik' }],
  kizma: ['soba', { zar: 'karezar', pul: 'piyon', saldiri: 'piyonkir', pisti: 'aileey' }],
  tombala: ['soba', { taskaristir: 'torba', tascek: 'torbacek', zil: 'fasulye', pisti: 'aileey' }],
  binkm: ['yol', { yol: 'yol', topla: 'motorac', saldiri: 'fren', ceza: 'fren', pisti: 'motorac', elbitti: 'finis', ihale: 'korna' },
    [[/Lastik patladı/, 'lastikpat'], [/Kaza/, 'kaza'], [/Benzin bitti/, 'motorsus'], [/Hız sınırı/, 'siren'], [/Kırmızı ışık/, 'fren'], [/Tamir/, 'tamir'], [/Yedek lastik|Patlamaz/, 'bijon'], [/Benzin|Yedek depo/, 'benzin'], [/Yeşil ışık|Geçiş|Usta/, 'motorac'], [/Sınır sonu/, 'yol']], ['saldiri', 'topla', 'pisti']],
  barut: ['kedi', { batti: 'patlama', su: 'sondur', ihale: 'saldiri', zil: 'pas', ceza: 'fitil' }, [[/patlayan kediyi çek/, 'kedifitil'], [/tur oyna/, 'saldiri']], ['saldiri']],
  mangala: ['bozkir', { tas: 'cakildag', topla: 'kuyutopla', taskaristir: 'kuyutopla', zil: 'cakilhazine', elbitti: 'kuyutopla' }],
  domino: ['ada', { tas: 'domino', taskaristir: 'dominokar', tekkart: 'buz', topla: 'cip', ceza: 'kahveoo', elbitti: 'kahveey' }],
  yalanci: ['gemi', { zar: 'zarbardak', teklif: 'masrapa', saldiri: 'saldiri', ceza: 'mirilti', zil: 'gemizili', pisti: 'korsanhey' }],
  acgozlu: ['taverna', { topla: 'zartopla', pul: 'kese', ceza: 'tavernagul', ihale: 'masrapa', saldiri: 'mirilti' }],
  emlak: ['gar', { pul: 'valiz', tas: 'damga', teklif: 'parasay', tekkart: 'madenipara', cek: 'zarf', ihale: 'tokmak', dus: 'insaat', saldiri: 'yikim', kart: 'celikkasa', yol: 'turnike', ceza: 'tipi', topla: 'kurek', pisti: 'garalkis', secildi: 'imza', batti: 'kepenk', elbitti: 'garalkis' },
    [[/yol parası|lira daha aldı/, 'yazarkasa'], [/takas|karşı teklif/, 'imza'], [/zinciriyle/, 'zincir'], [/kumbara/, 'yazarkasa']], ['pul', 'teklif', 'topla', 'pisti']],
  // Emlak Turu'nun öteki tahtaları: anahtar oyun:tahta
  'emlak:ipek': emlakSes('col', { pul: 'deveadim', tas: 'muhur', para: 'akce', cek: 'parsomen', ihale: 'pirinctas', dus: 'cadirkur', saldiri: 'testikir', yol: 'demirkapi', ceza: 'kumtipi', topla: 'suicme', pisti: 'kervanhey', batti: 'testikir', karistir: 'pazaryeri' }),
  'emlak:deniz': emlakSes('derin', { pul: 'yuzus', tas: 'istiridye', para: 'inciler', cek: 'sisetipa', ihale: 'cakilsu', dus: 'suceki', saldiri: 'havakabar', yol: 'denizkapak', ceza: 'girdap', topla: 'tupnefes', pisti: 'yunus', batti: 'havakabar', karistir: 'akinti' }),
  'emlak:uzay': emlakSes('uzay', { pul: 'itki', tas: 'kenetle', para: 'metalpul', cek: 'yazici', ihale: 'salter', dus: 'vidala', saldiri: 'metalcok', yol: 'havakilidi', ceza: 'goktasi', topla: 'roket', pisti: 'kontrolalkis', batti: 'metalcok', karistir: 'solucan' }),
  'emlak:perili': emlakSes('perili', { pul: 'gicirti', tas: 'anahtarkilit', para: 'altinsandik', cek: 'fisilti', ihale: 'gokgurul', dus: 'tahtacivi', saldiri: 'camkir', yol: 'fener', ceza: 'mahzen', topla: 'paslikapi', pisti: 'cadigul', batti: 'camkir', karistir: 'kazan' }),
  satranc: ['kulup', { tas: 'tahta', topla: 'tahtaal', saldiri: 'sahvur', zil: 'sahvur', elbitti: 'nazikalkis', pas: 'sahdevir' }],
  dama: ['park', { tas: 'damatas', topla: 'tahtaal', pisti: 'damaust', pas: 'pas' }],
  dorttas: ['okul', { elbitti: 'diskdok', tas: 'pas' }],
  amiral: ['deniz', { iska: 'topsu', isabet: 'isabet', ihale: 'alarm', su: 'zincir', birakildi: 'pas' }],
  bilgi: ['studyo', { tas: 'buton', topla: 'dogrualkis', ceza: 'buzzer', zil: 'zil' }],
  kelime: ['sinif', { topla: 'tebesir', iska: 'silgi', karistir: 'okulzil', pisti: 'cocukhey', ceza: 'cocukoo', elbitti: 'tebesir' }],
  hafiza: ['bahce', { kart: 'kalinkart', karistir: 'dagit', pisti: 'ruzgarcan', iska: 'kalinkapa' }],
  tkm: ['okul', { kart: 'avucvur', topla: 'cocukhey', pas: 'cocukoo', zil: 'avucvur' }, [[/kırar/, 'taskir'], [/keser/, 'makas'], [/sarar/, 'kagitsar'], [/yutar/, 'kuyudus']], ['topla']],
};
export const MEKANLAR = MEKAN, OYUN_SESLERI = OYUN;
// Masanın ses anahtarı: tahtası olan oyunda oyun:tahta
export const sesAnahtari = (oyun, ayar) => { const a = `${oyun}:${ayar && ayar.tahta}`; return OYUN[a] ? a : oyun; };
export const ortamAdi = (oyun) => (OYUN[oyun] ? MEKAN[OYUN[oyun][0]].ortam : null);
export function sesBul(ad, oyun, soz) {
  const o = OYUN[oyun]; if (!o) return ad;
  if (soz && o[2] && o[3].includes(ad)) { const x = o[2].find(([r]) => r.test(soz)); if (x) return x[1]; }
  return o[1][ad] || MEKAN[o[0]][ad] || ad;
}
