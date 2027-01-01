// Ses temaları: her oyunun bir mekânı vardır. Mekân ortam sesini, sıra, kazanma ve kaybetme seslerini verir; oyun kendi olaylarını ekler.
// Oyunun gönderdiği ses adı (kart, topla, ceza…) burada oyuna özgü sese çevrilir. `soz`: olayın cümlesine göre daha da özel ses.
// Ayrıntı ve gerekçe: belgeler/SES-TEMALARI.md. Ses adları src/ses/liste.js'te olmalı (testler/ses.test.js denetler).
import { OZGU } from './ozgu';
import { KAHRAMAN } from '../oyunlar/kaosveri';
import { KART as SV_KARTLAR, SINIF, PARCA, HAVA, ORTAM } from '../oyunlar/sonvirajveri';
import { KART as OU_KARTLAR } from '../oyunlar/olayufkuveri';
import { KART as DT_KARTLAR } from '../oyunlar/demirtahtveri';
const MEKAN = {
  ...Object.fromEntries([['stat', 'xa00'], ['statyagmur', 'xa01'], ['statruzgar', 'xa02']].map(([a, o]) => [a, { ortam: o, sira: 'xzsira', kazandin: 'xzkazan', bitis: 'xzkazan', kaybettin: 'xzkaybet' }])),
  ...Object.fromEntries([['rhbosluk', 'rhosakin'], ['rhrituel', 'rhorituel'], ['rhtaht', 'rhotaht'], ['rhfirtina', 'rhofirtina']].map(([a, o]) => [a, { ortam: o, sira: 'rhsira', kazandin: 'rhkazan', bitis: 'rhkaybet', kaybettin: 'rhkaybet' }])),
  ...Object.fromEntries([['pvic', 'pvoic'], ['pvkumar', 'pvokumar'], ['pvyakit', 'pvoyakit'], ['pvharabe', 'pvoharabe']].map(([a, o]) => [a, { ortam: o, sira: 'pvsinyal', kazandin: 'pvkazan', bitis: 'pvkaybet', kaybettin: 'pvkaybet' }])),
  ...Object.fromEntries(['hat', 'tunel', 'ruzgar', 'kum', 'buz', 'col'].map((x) => [`mk${x}`, { ortam: `mko${x}`, sira: 'mkhaber', kazandin: 'mkdurdu', bitis: 'mkkaza', kaybettin: 'mkkaza' }])),
  ...Object.fromEntries(['hol', 'kitap', 'calisma', 'mahzen', 'mutfak', 'bahce', 'kule', 'yemek', 'karanlik', 'toplanti'].map((x) => [`sn${x}`, { ortam: `sno${x}`, sira: 'snhazir', kazandin: 'sngong', bitis: 'sngong', kaybettin: 'sngong' }])),
  ...Object.fromEntries(['kamp', 'savas', 'ani'].map((x) => [`kh${x}`, { ortam: `khz${x}`, sira: 'khsec', kazandin: 'khkazan', bitis: 'khkayip', kaybettin: 'khkayip' }])),
  pvsokak: { ortam: 'pvosokak', sira: 'pvsinyal', kazandin: 'pvkazan', bitis: 'pvkaybet', kaybettin: 'pvkaybet' },
  kuremag: { ortam: 'zk00', sira: 'za0', kazandin: 'zkkazan', bitis: 'zkkaybet', kaybettin: 'zkkaybet' },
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
  italyan: { ortam: 'ortvenedik', sira: 'kilisecan', kazandin: 'italyahey', bitis: 'italyahey', kaybettin: 'tabakkir' },
  ingiliz: { ortam: 'ortyagmur', sira: 'saatkulesi', kazandin: 'pubhey', bitis: 'pubhey', kaybettin: 'fincankir' },
  alman: { ortam: 'ortalman', sira: 'guguk', kazandin: 'birahey', bitis: 'birahey', kaybettin: 'ficidus' },
  japon: { ortam: 'ortzen', sira: 'bambu', kazandin: 'senlikhey', bitis: 'senlikhey', kaybettin: 'tapinakcan' },
  misir: { ortam: 'ortnil', sira: 'devecani', kazandin: 'zilgit', bitis: 'zilgit', kaybettin: 'deveses' },
  amerikan: { ortam: 'ortcayir', sira: 'yuktreni', kazandin: 'stadyum', bitis: 'stadyum', kaybettin: 'inek' },
  sehir: { ortam: 'ortsehir', sira: 'vxsira', kazandin: 'vxkazan', bitis: 'vxetap', kaybettin: 'vxkaybet' },
  otoyol: { ortam: 'ortotoyol', sira: 'vxsira', kazandin: 'vxkazan', bitis: 'vxetap', kaybettin: 'vxkaybet' },
  buzdag: { ortam: 'ortbuzdag', sira: 'vxsira', kazandin: 'vxkazan', bitis: 'vxetap', kaybettin: 'vxkaybet' },
  camurorman: { ortam: 'ortcamur', sira: 'vxsira', kazandin: 'vxkazan', bitis: 'vxetap', kaybettin: 'vxkaybet' },
  colyol: { ortam: 'ortcolyol', sira: 'vxsira', kazandin: 'vxkazan', bitis: 'vxetap', kaybettin: 'vxkaybet' },
  arena: { ortam: 'ortarena', sira: 'gongvur', kazandin: 'arenahey', bitis: 'arenahey', kaybettin: 'govdedus' },
  uzay: { ortam: 'ortgemiic', sira: 'telsizbip', kazandin: 'kontrolhey', bitis: 'kontrolhey', kaybettin: 'gucgit' },
  cekirdek: { ortam: 'ortcekirdek', sira: 'telsizbip', kazandin: 'kontrolhey', bitis: 'kontrolhey', kaybettin: 'gucgit' },
  // Demir Taht: ortam sesi mevsime göre değişir
  kale: { ortam: 'ortkale', sira: 'dxsira', kazandin: 'dxkazan', bitis: 'dxkazan', kaybettin: 'dxuzul' },
  kaleyaz: { ortam: 'ortkaleyaz', sira: 'dxsira', kazandin: 'dxkazan', bitis: 'dxkazan', kaybettin: 'dxuzul' },
  kaleguz: { ortam: 'ortkaleguz', sira: 'dxsira', kazandin: 'dxkazan', bitis: 'dxkazan', kaybettin: 'dxuzul' },
  kalekis: { ortam: 'ortkalekis', sira: 'dxsira', kazandin: 'dxkazan', bitis: 'dxkazan', kaybettin: 'dxuzul' },
  // Yılan Boğazı: ortam sesi iklime göre değişir
  bogaz: { ortam: 'ortbogaz', sira: 'ybsira', kazandin: 'ybkazan', bitis: 'ybkazan', kaybettin: 'ybuzul' },
  bogazsis: { ortam: 'ortbogazsis', sira: 'ybsira', kazandin: 'ybkazan', bitis: 'ybkazan', kaybettin: 'ybuzul' },
  bogazfir: { ortam: 'ortbogazfir', sira: 'ybsira', kazandin: 'ybkazan', bitis: 'ybkazan', kaybettin: 'ybuzul' },
  bogazsak: { ortam: 'ortbogazsak', sira: 'ybsira', kazandin: 'ybkazan', bitis: 'ybkazan', kaybettin: 'ybuzul' },
  // Sızma Hattı: ortam sesi komplekse göre
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`ky${i}`, { ortam: `jx${String(i).padStart(2, '0')}`, sira: 'jg33', kazandin: 'jg34', bitis: 'jg34', kaybettin: 'jg35' }])),
  ...Object.fromEntries(Array.from({ length: 14 }, (_, i) => [`sz${i}`, { ortam: `wx${String(i).padStart(2, '0')}`, sira: 'wg25', kazandin: 'wg23', bitis: 'wg23', kaybettin: 'wg24' }])),
  // Kıyamet Meydanı: ortam arenaya göre (Arena.js); normal arenanın ortamı yoktur, şartname öyle ister. Seçim sırasında sütunlu salonun ortamı çalar
  ...Object.fromEntries(['normal', 'sutun', 'ocak', 'sirt', 'duzluk', 'sikilik', 'platform'].map((x) => [`q${x}`, { ortam: x === 'normal' ? null : `qa${x}`, sira: 'qggeribas', kazandin: 'qgkazan', bitis: 'qgkazan', kaybettin: 'qgkaybet' }])),
  // Hırsız Polis: ortam sesi arabanın bulunduğu bölgeye göre değişir (Canli.js), olayların sesi DUYURU'da yazar
  ...Object.fromEntries(['sehir', 'liman', 'kanyon', 'us', 'col', 'buz', 'sahil', 'tunel', 'firtina', 'acikyol'].map((x) => [`hp${x}`, { ortam: `hpa${x}`, sira: 'hpayrim', kazandin: 'hpkazan', bitis: 'hpkazan', kaybettin: 'hpkaybet' }])),
  bahce: { ortam: 'ortbahce', sira: 'sira', kazandin: 'nazikalkis', bitis: 'nazikalkis', kaybettin: 'kahveoo' },
};
// Tahtanın sesleri: takas ve ipotek imzası her tahtada aynıdır, gerisi tahtaya özgüdür
const emlakSes = (mekan, { para, ...x }) => [mekan, { ...x, teklif: para, tekkart: para, kart: x.tas, secildi: 'imza', elbitti: x.pisti }, [[/yol parası|daha aldı|kumbara/, para], [/takas|karşı teklif/, 'imza']], ['pul', 'teklif', 'pisti']];
// ---- Kaos Düellosu ve Olay Ufku: sesi olayın sözünden seçen kurallar. Kart sözü "… Buz Mızrağı oynadı" ya da "… birimine Çift Ok oynadı" biçimindedir
// Oyuncunun adı kart adıyla karışmasın diye cümlenin sonundaki bilinen kart aranır
const KART_ADLARI = new Set([...Object.values(SV_KARTLAR).map((k) => k[0]), ...KAHRAMAN.flatMap((h) => h.kartlar.map((k) => k[0])), ...Object.values(OU_KARTLAR).map((k) => k[0]), ...Object.values(DT_KARTLAR).map((k) => k[0])]);
const oynananKart = (soz) => { const m = soz.match(/^(.*) oynad(?:ı|ın)\.$/); if (!m) return null; const l = m[1].split(' '); for (let i = 0; i < l.length; i++) { const a = l.slice(i).join(' '); if (KART_ADLARI.has(a)) return a; } return null; };
const ilkUyan = (l, x) => { const y = l.find(([r]) => r.test(x)); return y ? y[1] : null; };
// ---- Son Viraj: ortam sesi aracın bulunduğu bölgeye göre değişir (görünümdeki `sahne`), olayın sesi sözünden bulunur
// Her kartın (vk00…vk75, sonvirajveri.js sırasıyla), sınıfın, parçanın, ortam olayının, bölgenin, havanın ve kombonun kendi sesi vardır; vx… oyunun olaylarıdır
const SV_OLAY = ['Yeşil Dalga', 'Kırmızı Işık', 'Trafik Polisi', 'Belediye Tamiri', 'Ara Sokak', 'Açık Şerit', 'Hız Radarı', 'Tır Konvoyu', 'Dinlenme Tesisi', 'Asfalt Çukuru', 'Kara Buz', 'Çığ Uyarısı', 'Buzul Yokuşu', 'Dağ Kulübesi', 'Zincir Takviyesi',
  'Bataklık', 'Gizli Patika', 'Düşen Ağaç', 'Orman Hurdalığı', 'Sis Çökmesi', 'Serap', 'Kum Hortumu', 'Vaha', 'Aşırı Sıcak', 'Son Düzlük Nitrosu'];
const SV_KOMBO = { 'Takip Avı': 'vctakip', 'Buzda Kaydır': 'vcbuz', 'Nitro Patlama': 'vcnitro', 'Çift Yansıma': 'vcyansima', 'Hurda Patlaması': 'vchurda', 'Kaptan Emri': 'vckaptan', 'Kumarda Zafer': 'vckumar', 'Polis Kıskacı': 'vckiskac', 'Temiz Çıkış': 'vctemiz', 'Zırhlı Darbe': 'vczirh' };
const sira2 = (on, l) => new Map(l.map((a, i) => [a, `${on}${String(i).padStart(2, '0')}`]));
const SV_KART = sira2('vk', Object.values(SV_KARTLAR).map((k) => k[0])), SV_SINIF = sira2('vs', Object.values(SINIF).map((x) => x[0])), SV_PARCA = sira2('vp', Object.values(PARCA).map((x) => x[0])),
  SV_OLAYLAR = sira2('vo', SV_OLAY), SV_BOLGE = sira2('vr', ORTAM.map((x) => x[0])), SV_HAVA = sira2('vh', Object.values(HAVA).map((x) => x[0]));
const icinde = (m, soz) => { for (const [a, s] of m) if (soz.includes(a)) return s; return null; };
const SV_SOZ = [
  [/^Oyun bitti|etap bitti/, 'vxetap'], [/bitiş çizgisini geç/, 'vxfinis'], [/seviyeye yüksel/, 'vxseviye'], [/izli görev(in|ini) tamamla/, 'vxgorev'], [/hurdaya ver/, 'vxhurdaver'], [/^Elin:/, 'vxdagit'], [/^Herkes iki kart/, 'vxkarma'],
  [/kart değiştir|takas olmadı/, 'vxtakas'], [/yeniden at|^Bahis zarları|\d attın?\.$/, 'vxzar'], [/fazla kartını at|bir kartını ver|(?<!oyna)(attın|verdin)\.$/, 'vxat'], [/çektin\.$/, 'vxcek'],
  [/ters yönde/i, 'vxtersgit'], [/ters yöne dön/i, 'vxters'], [/tampon tampona/, 'vxtampon'], [/omuz omuza/, 'vxomuz'], [/sürtün/, 'vxsurtun'], [/gölgele/, 'vxgolge'], [/konvoy kur/, 'vxkonvoy'], [/rüzgârına gir/, 'vxruzgar'],
  [/altındaki tuzak patla/, 'vxtuzakpat'], [/radarına yakalan|yol çevirmesine|^Hız radarı/, 'vxradar'], [/önüne devir/, 'vxagac'], [/Kum fırtınası|çamura saplan/, 'vxkum'], [/aynayla geri/, 'vxayna'], [/kalkanını yitir|[Kk]alkansız yakalan/, 'vxkalkangit'], [/kalkanıyla durdur|kalkanıyla koru|kalkanıyla .*koru|boşa gitti|[Oo]rtamdan korun/, 'vxkalkantut'],
  [/kalkan aldı/, 'vxkalkan'], [/[Yy]önünü düzelt/, 'vxyon'], [/tamir et|toparla|vinciyle/, 'vxtoparla'], [/frene bas|kilitlendi/, 'vxyavas'], [/bir tur dur/i, 'vxdur'], [/bekleyerek geç/, 'vxbekle'],
];
// Sunucunun sessiz yolladığı sözlerin sesi
const SV_SESSIZ = [
  [/[Yy]avaşla(dı|dın)\.|tur yavaşsın|hızın? .*azaldı/, 'vxyavas'], [/arça sandığı/, 'vxsandik'], [/kartını (düşürdü|kaptırdı)|^Kutular yolu/, 'vxdus'], [/geri itti/, 'vxit'], [/geri savrul/, 'vxsavrul'], [/ürktü|geri düştü|[Ss]eraba aldan/, 'vxgeri'], [/altına gecikmeli tuzak|^Altına tuzak/, 'vxtuzakkur'],
  [/[Bb]ataklıktan geç/, 'vxbatak'], [/sıyrıld|polis olduğu için|etkilenmedi/, 'vxsiyril'], [/^Şans gülmedi|oynanamadı|^Kart çıkmadı/, 'vxsans'], [/Tam Gaz seçemez|hız kartı oynayamaz/, 'vxgazyok'], [/[Tt]ampon güvencesi/, 'vxruzgar'],
];
const svSoz = (soz) => {
  const k = oynananKart(soz); if (k && SV_KART.has(k)) return SV_KART.get(k);
  let m = soz.match(/^Ortam olayı: (.*)\.$/); if (m) return SV_OLAYLAR.get(m[1]) || null;
  m = soz.match(/^Kombo: (.*)!$/); if (m) return SV_KOMBO[m[1]] || null;
  m = soz.match(/^Hava: ([^.]*)\./); if (m) return SV_HAVA.get(m[1]) || null;
  m = soz.match(/ sınıfını seçti: (.*)\.$|^([^.]*) oldun\./); if (m) return SV_SINIF.get(m[1] || m[2]) || null;
  if (/ bölgesine gir|^Bütün pist bir tur/.test(soz)) return icinde(SV_BOLGE, soz);
  if (/ taktın?(\.|$)/.test(soz)) return icinde(SV_PARCA, soz);
  return ilkUyan(SV_SOZ, soz);
};
const svSes = (mekan) => [mekan, { kalkis: 'vxkisa', gazkok: 'vxuzun', motorsus: 'vxbekle', zar: 'vxzar', cek: 'vxcek', kart: 'vxat', dagit: 'vxdagit', karistir: 'vxkarma', fren: 'vxdur', patinaj: 'vxters', zirh: 'vxkalkan', zirhkir: 'vxkalkantut', tamir: 'vxtoparla', siren: 'vxradar', omuzat: 'vxomuz', korna: 'vxkonvoy', bijon: 'vxtoparla', yol: 'vxkisa', elbitti: 'vxetap', yarishey: 'vxfinis', secildi: 'vxtakas', pisti: 'vxgorev' }, null, null, SV_SESSIZ, svSoz];
// ---- Kaos Düellosu
// Kaos Düellosu: 400 kartın her birinin kendi sesi vardır (kd000…kd399, kaosveri.js sırasıyla), 20 kahramanın da (kg00…kg19); kx… oyunun olaylarıdır
const iki = (n, u) => String(n).padStart(u, '0');
const KD_NO = new Map(KAHRAMAN.flatMap((h, i) => h.kartlar.map((k, j) => [k[0], `kd${iki(i * 20 + j, 3)}`]))), KG_NO = new Map(KAHRAMAN.map((h, i) => [h.ad, `kg${iki(i, 2)}`]));
const KD_SOZ = [
  [/yeniden karıştır/, 'kxkaristir'],
  [/gizli bir tuzak kurdu|tuzağını kurdun/, 'kxtuzak'], [/^Tur başı.*can gitti.*zehir/, 'kxzehir'], [/^Tur başı.*can gitti.*yanma/, 'kxyanma'], [/bu eli kazandı|Bu eli kazandın/, 'kxelbitti'], [/destesi bittiği|Desten bitti/, 'kxyorgun'], [/^Desten/, 'kxiyiyok'],
  [/karakterini yasakladı/, 'kxyasak'], [/karakterini seçti/, 'kxbirimgel'], [/^Elin dolu/, 'kxkartyan'], [/^[^:]*: zırh bitti/, 'kxkirik'],
];
// Asıl sesin yanında da çalar: "5 can gitti, sersemledi" hem vuruşu hem miğferi duyurur
const KD_EK = [[/sersemledi[,.]/, 'kxsersem'], [/susturuldu/, 'kxsus'], [/zırh bitti/, 'kxkirik'], [/manası? \d eksik/, 'kxmana'], [/iyileşemedi|İyileşmen boşa/, 'kxiyiyok'], [/(?<! can) gitti[,.]/, 'kxbirimgit'], [/(Kurt Yavrusu|İskelet|Zombi|Robot|robot) geldi, \d/, 'kxbirimgel'], [/^(?!.* geldi, \d+ can)[^:]*: (?:.*, )?[^,:]+ \d+ can[,.]/, 'kxbirimvur']];
const kdSes = (soz) => {
  const k = oynananKart(soz) || (soz.match(/^(?:.* tuzağını patlattı|Tuzağın patladı): (.*)\.$/) || [])[1]; if (k && KD_NO.has(k)) return KD_NO.get(k);
  const h = soz.match(/^(.*) (?:aldın?|oldun|gücünü kullandın?)\.$/); if (h) for (const [ad, no] of KG_NO) if (h[1].endsWith(ad)) return no;
  return ilkUyan(KD_SOZ, soz);
};
// "Ada kahraman gücünü kullandı": hangi kahraman olduğu görünümden bulunur, ses ona göre çalar
export const kahramanli = (soz, masa) => {
  if (masa.oyun !== 'kaos' || !/kahraman gücünü kullandı/i.test(soz || '') || !masa.g || !masa.g.oyuncular) return soz;
  const i = masa.koltuklar.findIndex((k, x) => x !== masa.ben && soz.startsWith(k.ad + ' ')), g = masa.g.oyuncular[i < 0 ? masa.ben : i]; return g ? `${g.split(', ')[0]} gücünü kullandı.` : soz;
};
// Demir Taht: 64 kartın her birinin kendi sesi vardır (da01…da40 ortak, da41…da64 imza kartları); hükümdar, konsey, hikâye ve kader sesleri oyundan adıyla gelir
const DT_NO = new Map(Object.entries(DT_KARTLAR).map(([c, k]) => [k[0], `da${iki((c[0] === 'i' ? 40 : 0) + +c.slice(1), 2)}`]));
const dtSes = (soz) => { const k = oynananKart(soz); return (k && DT_NO.get(k)) || null; };
const PV = { dagit: 'pvesya', pkazan: 'pvkazan', pmafya: 'pvmafya' };
const KH = { dagit: 'khsun' }, MK = { dagit: 'mkkol' }, SN = { dagit: 'snipucu' };
const RH = {}, rhSes = (soz, ad) => (ad === 'rhsec' && /Halka çevir: /.test(soz) ? 'rhcark' : null); // halka çevirme planlanınca çark kurulur, tur çözülürken bütün halka döner (rhcev0-2)
const KM = { dagit: 'qgsec', bossoldu: 'qgsersem', yenildi: 'qgisabet' };
const HP = { dagit: 'hpekip', kacti: 'hpkacti', yakalandi: 'hpyakalandi', dagildi: 'hpdagildi' };
// Yılan Boğazı: neyin vurulduğu sesten anlaşılsın (zeplin, konvoy, ada, şamandıra); sunucunun sessiz yolladığı olaylar da duyulsun
const BZ_SOZ = [[/zepline son darbe/, 'yt01'], [/konvoyuna son darbe/, 'yt03'], [/zepline \d+ hasar/, 'yt00'], [/konvoyuna \d+ hasar/, 'yt02'], [/ile adaya \d+ hasar/, 'yt04'], [/şamandıraya \d+ hasar/, 'yt05'], [/yollayamadı|ile vuramadı/, 'yt06']];
const BZ_SESSIZ = [[/karede kaldı|burun buruna/, 'yt07'], [/iste yavaşladı/, 'yt08'], [/yardım çağrısına/, 'yt09'], [/hasar almadı/i, 'ybkalkan'], [/modülün sustu/, 'ybkor']];
const bzSes = (soz) => { const x = soz && BZ_SOZ.find(([r]) => r.test(soz)); return x ? x[1] : null; };
// Son Düdük: olayın sesi oyundan adıyla gelir; golde ve kaçan şutta tribün de duyulur
const DD_TRIBUN = [[/Gol!$/, 'xt10'], [/Gol yedin|kendi kalene gol|golü attı|gole çevirdi|golü kazandı/, 'xt11'], [/auta|dışarı gitti|dışarı attı|direkten|direğinden|direğe|rüzgara takıldı/, 'xt12']];
const OYUN = {
  // Kendi sesleri ozgu.js'te olan oyunlarda burada yalnız mekân yazar (ortam sesi ve sıra sesi)
  pisti: ['kahve', {}], batak: ['kahve', {}], okey: ['kahve', {}], tavla: ['kahve', {}], scopa: ['italya', {}], doksandokuz: ['casino', {}], blof: ['casino', {}], papaz: ['ev', {}], renk: ['ev', {}], binkm: ['yol', {}], barut: ['kedi', {}], kizma: ['soba', {}], tombala: ['soba', {}], mangala: ['bozkir', {}], domino: ['ada', {}], yalanci: ['gemi', {}], acgozlu: ['taverna', {}], satranc: ['kulup', {}], dama: ['park', {}], dorttas: ['okul', {}], amiral: ['deniz', {}], bilgi: ['studyo', {}], kelime: ['sinif', {}], hafiza: ['bahce', {}], tkm: ['okul', {}], emlak: ['gar', {}],
  sonviraj: svSes('sehir'), 'sonviraj:otoyol': svSes('otoyol'), 'sonviraj:buz': svSes('buzdag'), 'sonviraj:orman': svSes('camurorman'), 'sonviraj:col': svSes('colyol'),
  kaos: ['arena', { kart: 'kxcek', cek: 'kxcek', dagit: 'kxdiz', pas: 'kxpas', yumrukvur: 'kxvur', kalkanvur: 'kxkalkan', zirhgiy: 'kxzirh', sifacan: 'kxsifa', zehirkayna: 'kxzehir', alevparla: 'kxyanma', kesik: 'kxkanama', siyril: 'kxsiyril', kemikdagil: 'kxbirimgit', kurtulu: 'kxbirimgel', kapankapan: 'kxyasak', kapankur: 'kxtuzak', govdedus: 'kxyorgun', buyuruzgar: 'kxtas' }, null, null, KD_EK, kdSes, true], olayufku: ['uzay', {}], 'olayufku:ic': ['cekirdek', {}],
  // Olayların ve kartların sesi oyundan adıyla gelir (yb01…yb65 kartlar, yu ulti, yg komutan, yq cep, yo olay, ys S.O.S., yk iklim, yb+söz)
  kure: ['kuremag', {}],
  halka: ['rhbosluk', RH, null, null, null, rhSes], ...Object.fromEntries(['rituel', 'taht', 'firtina'].map((x) => [`halka:${x}`, [`rh${x}`, RH, null, null, null, rhSes]])),
  kulehatti: ['khkamp', KH], 'kulehatti:savas': ['khsavas', KH], 'kulehatti:ani': ['khani', KH],
  makinist: ['mkhat', MK], ...Object.fromEntries(['tunel', 'ruzgar', 'kum', 'buz', 'col'].map((x) => [`makinist:${x}`, [`mk${x}`, MK]])),
  davetli: ['snhol', SN], ...Object.fromEntries(['hol', 'kitap', 'calisma', 'mahzen', 'mutfak', 'bahce', 'kule', 'yemek', 'karanlik', 'toplanti'].map((x) => [`davetli:${x}`, [`sn${x}`, SN]])),
  patron: ['pvsokak', PV], ...Object.fromEntries(['ic', 'kumar', 'yakit', 'harabe'].map((x) => [`patron:${x}`, [`pv${x}`, PV]])),
  duduk: ['stat', {}, null, null, DD_TRIBUN, null, true], 'duduk:yagmur': ['statyagmur', {}, null, null, DD_TRIBUN, null, true], 'duduk:ruzgar': ['statruzgar', {}, null, null, DD_TRIBUN, null, true],
  kiyi: ['ky0', {}], ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`kiyi:a${i}`, [`ky${i}`, {}]])), // olaylar ses adıyla gelir (jb bina, jk katman, jy iyi olay…)
  sizma: ['sz0', { wtur: 'wg14' }], ...Object.fromEntries(Array.from({ length: 14 }, (_, i) => [`sizma:s${i}`, [`sz${i}`, { wtur: 'wg14' }]])),
  bogaz: ['bogaz', {}, null, null, BZ_SESSIZ, bzSes], 'bogaz:sis': ['bogazsis', {}, null, null, BZ_SESSIZ, bzSes], 'bogaz:firtina': ['bogazfir', {}, null, null, BZ_SESSIZ, bzSes], 'bogaz:sakin': ['bogazsak', {}, null, null, BZ_SESSIZ, bzSes],
  kiyamet: ['qsutun', KM], ...Object.fromEntries(['normal', 'sutun', 'ocak', 'sirt', 'duzluk', 'sikilik', 'platform'].map((x) => [`kiyamet:${x}`, [`q${x}`, KM]])),
  hirsiz: ['hpsehir', HP], ...Object.fromEntries(['sehir', 'liman', 'kanyon', 'us', 'col', 'buz', 'sahil', 'tunel', 'firtina', 'acikyol'].map((x) => [`hirsiz:${x}`, [`hp${x}`, HP]])),
  demirtaht: ['kale', {}, null, null, null, dtSes], 'demirtaht:yaz': ['kaleyaz', {}, null, null, null, dtSes], 'demirtaht:guz': ['kaleguz', {}, null, null, null, dtSes], 'demirtaht:kis': ['kalekis', {}, null, null, null, dtSes],
  // Emlak Turu'nun öteki tahtaları: anahtar oyun:tahta
  'emlak:italya': emlakSes('italyan', { pul: 'scooter', tas: 'damga', para: 'madenipara', cek: 'zarf', ihale: 'tokmak', dus: 'mermer', saldiri: 'yikim', yol: 'gisebar', ceza: 'grev', topla: 'bisikletsur', pisti: 'italyahey', batti: 'kepenk', karistir: 'cesmepara' }),
  'emlak:ingiltere': emlakSes('ingiliz', { pul: 'atarabasi', tas: 'muhur', para: 'parasay', cek: 'mektupkapak', ihale: 'tokmak', dus: 'tuglaor', saldiri: 'yikim', yol: 'telefonzil', ceza: 'sisdudugu', topla: 'kibrit', pisti: 'pubhey', batti: 'kepenk', karistir: 'metrotren' }),
  'emlak:almanya': emlakSes('alman', { pul: 'tramvay', tas: 'biletdel', para: 'yazarkasa', cek: 'gazeteac', ihale: 'tokmak', dus: 'testere', saldiri: 'yikim', yol: 'gisebar', ceza: 'trafikkorna', topla: 'marsbas', pisti: 'birahey', batti: 'kepenk', karistir: 'otoban' }),
  'emlak:japonya': emlakSes('japon', { pul: 'takunya', tas: 'damga', para: 'madenipara', cek: 'cubuksalla', ihale: 'tokmak', dus: 'tokmakahsap', saldiri: 'yikim', yol: 'hemzemin', ceza: 'tayfun', topla: 'semsiyeac', pisti: 'senlikhey', batti: 'kepenk', karistir: 'havaifisek' }),
  'emlak:misir': emlakSes('misir', { pul: 'deveadim', tas: 'muhur', para: 'akce', cek: 'parsomen', ihale: 'pirinctas', dus: 'tasyont', saldiri: 'testikir', yol: 'yelken', ceza: 'kumtipi', topla: 'suicme', pisti: 'zilgit', batti: 'testikir', karistir: 'pazaryeri' }),
  'emlak:amerika': emlakSes('amerikan', { pul: 'kamyongec', tas: 'damga', para: 'yazarkasa', cek: 'radyoayar', ihale: 'tokmak', dus: 'civitabanca', saldiri: 'yikim', yol: 'gazozac', ceza: 'hortum', topla: 'marsbas', pisti: 'stadyum', batti: 'kepenk', karistir: 'dortnal' }),
};
export const MEKANLAR = MEKAN, OYUN_SESLERI = OYUN;
// Masanın ses anahtarı: tahtası olan oyunda oyun:tahta, sahnesi değişen oyunda oyun:sahne
export const sesAnahtari = (oyun, ayar, g) => { const a = `${oyun}:${(g && g.sahne) || (ayar && ayar.tahta)}`; return OYUN[a] ? a : oyun; };
export const ortamAdi = (oyun) => (OYUN[oyun] ? MEKAN[OYUN[oyun][0]].ortam : null);
export const sessizSes = (oyun, soz) => { const z = soz && ozguBul(oyun, '-', soz); if (z) return z; const o = OYUN[oyun], x = o && o[4] && soz && o[4].find(([r]) => r.test(soz)); return x ? x[1] : null; };
// Asıl sesin yanında çalacak ikinci ses (yalnız bunu isteyen oyunda)
export const ekSes = (oyun, soz) => (OYUN[oyun] && OYUN[oyun][6] ? sessizSes(oyun, soz) : null);
// Sınama için: söz kurallarının verebileceği bütün sesler
export const OZGU_SESLERI = Object.values(OZGU).flatMap((l) => l.map((x) => x[0]));
export const SOZ_SESLERI = [...SV_SOZ, ...SV_SESSIZ, ...Object.values(SV_KOMBO).map((x) => [0, x]), ...[SV_KART, SV_SINIF, SV_PARCA, SV_OLAYLAR, SV_BOLGE, SV_HAVA].flatMap((m) => [...m.values()].map((x) => [0, x])), ...KD_SOZ, ...KD_EK, ...BZ_SOZ, ...BZ_SESSIZ, ...DD_TRIBUN].map((x) => x[1]).concat([...KD_NO.values()], [...KG_NO.values(), ...DT_NO.values()]);
// Oyunun kendi sesleri (ozgu.js): önce olay ve söz kuralına bakılır. Emlak Turu'nun ülke tahtalarında ülkenin kendi sesi öncedir
const ozguBul = (oyun, ad, soz) => { const l = OZGU[oyun.split(':')[0]]; if (!l) return null; const x = l.find(([, o, r]) => (o.includes(ad) || (ad !== '-' && o[0] === '*')) && (!r || (soz && r.test(soz)))); return x ? x[0] : null; };
const ULKE = new Set(['italyan', 'ingiliz', 'alman', 'japon', 'misir', 'amerikan']), ULKE_DEGIL = new Set(['damga', 'tokmak', 'yikim', 'kepenk', 'imza', 'zar', 'pas', 'dagit', 'kart', 'celikkasa']);
const eskiBul = (ad, o, soz) => {
  const oz = soz && o[5] && o[5](soz, ad); if (oz) return oz;
  if (soz && o[2] && o[3].includes(ad)) { const x = o[2].find(([r]) => r.test(soz)); if (x) return x[1]; }
  return o[1][ad] || MEKAN[o[0]][ad] || ad;
};
export function sesBul(ad, oyun, soz) {
  const o = OYUN[oyun]; if (!o) return ad;
  if (ad === 'sira') return MEKAN[o[0]].sira;
  if (ULKE.has(o[0])) { const e = eskiBul(ad, o, soz); if (e !== ad && !ULKE_DEGIL.has(e)) return e; }
  return ozguBul(oyun, ad, soz) || eskiBul(ad, o, soz);
}
