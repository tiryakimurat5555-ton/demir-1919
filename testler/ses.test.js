// Ses temaları: çevrilen her adın dosyası var mı, her oyunun mekânı var mı
import { test, expect } from 'bun:test';
import { readFileSync, readdirSync } from 'fs';
import { MEKANLAR, OYUN_SESLERI, sesBul, sessizSes, ekSes, ortamAdi, SOZ_SESLERI, kahramanli } from '../src/ses/tema';
import * as OU from '../src/oyunlar/olayufkuveri';
import { OZGU } from '../src/ses/ozgu';
import { KART } from '../src/oyunlar/sonvirajveri';
import { KAHRAMAN } from '../src/oyunlar/kaosveri';
import { KART as DT } from '../src/oyunlar/demirtahtveri';
import { OYUNLAR } from '../src/oyunlar';
const var_ = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1]));
test('her sesin dosyası var', () => {
  const yok = new Set(); const bak = (a) => { if (!var_.has(a)) yok.add(a); };
  Object.values(MEKANLAR).forEach((m) => Object.values(m).filter((x) => x !== null).forEach(bak));
  Object.values(OYUN_SESLERI).forEach((o) => { Object.values(o[1]).forEach(bak); (o[2] || []).forEach((x) => bak(x[1])); (o[4] || []).forEach((x) => bak(x[1])); });
  OYUNLAR.forEach((o) => { expect(ortamAdi(o.id)).toBeTruthy(); const s = readFileSync(new URL(`../src/oyunlar/${o.id}.js`, import.meta.url), 'utf8'); });
  readdirSync(new URL('../src/oyunlar', import.meta.url)).forEach((f) => { const id = f.slice(0, -3); if (!OYUN_SESLERI[id]) return; for (const x of readFileSync(new URL('../src/oyunlar/' + f, import.meta.url), 'utf8').matchAll(/'(kart|cek|karistir|dagit|topla|tas|tascek|taskaristir|zar|pul|dus|saldiri|ceza|iska|su|isabet|batti|yol|zil|teklif|ihale|tekkart|pisti|elbitti)'/g)) bak(sesBul(x[1], id)); });
  expect([...yok]).toEqual([]);
});
test('cümleye göre ses', () => {
  const s = (o, a, m) => sesBul(a, o, m);
  expect(s('binkm', 'saldiri', 'Ada Boz oyuncusuna Kaza attı.')).toBe('yrkaza'); expect(s('binkm', 'ceza', 'Durdun, çaresi Tamir.')).toBe('yrkaza'); expect(s('binkm', 'topla', 'Ada Benzin kartını oynadı.')).toBe('yrbenzin'); expect(s('binkm', 'yol', 'Ada 200 mil gitti, toplam 400 yaptı.')).toBe('yr200'); expect(s('binkm', 'yol', 'Ada 25 mil gitti, toplam 200 yaptı.')).toBe('yr25');
  expect(s('tkm', 'topla', 'Ada turu aldı, makas kâğıdı keser.')).toBe('yymakas'); expect(s('renk', 'saldiri', 'Artı 4 jokeri attın, renk mavi.')).toBe('yuarti4'); expect(s('renk', 'kart', 'Ada Mavi Pas attı.')).toBe('yupas'); expect(s('barut', 'kart', 'Ada Bora oyuncusuna iki Kehanet oynadı.')).toBe('ykcift'); expect(s('barut', 'kart', 'Üç Kehanet ile Bora oyuncusundan Hedefli saldırı istedin.')).toBe('ykuc');
  expect(s('satranc', 'tas', 'Ada: At b1 c3.')).toBe('yxat'); expect(s('satranc', 'tas', 'At b1 c3.')).toBe('yxat'); expect(s('satranc', 'topla', 'Ada: At c3 e4, at aldı.')).toBe('yxal'); expect(s('tavla', 'zar', 'Ada 6 6, dü şeş attı.')).toBe('yvcift'); expect(s('pisti', 'kazandin')).toBe('ypkazan'); expect(s('tavla', 'sira')).toBe('caykasik');
  expect(s('emlak:japonya', 'pul', 'Ada Kyoto durağına geldi, satılık.')).toBe('takunya'); expect(s('emlak:japonya', 'ihale', 'Kyoto açık artırmada.')).toBe('yeartir'); expect(s('emlak', 'pul', 'Ada Kars durağına geldi, satılık.')).toBe('yesatilik'); expect(s('emlak:misir', 'kazandin')).toBe('zilgit');
});
test('her oyunun kendi sesleri: hiçbir ses iki oyunda ortak değil, hepsinin dosyası var', () => {
  const g = Object.keys(OZGU); expect(g.length).toBeGreaterThan(24); const l = Object.values(OZGU).flatMap((x) => x.map((y) => y[0])); expect(new Set(l).size).toBe(l.length); expect(l.filter((x) => !var_.has(x))).toEqual([]);
  for (const o of g) for (const a of ['kazandin', 'kaybettin', 'bitis']) expect(OZGU[o].some((x) => x[1].includes(a))).toBe(true);
});
test('Son Viraj: hiçbir kart düz kart sesiyle oynanmaz, sessiz sözlerin sesi vardır', () => {
  const ks = Function(`return ({${readFileSync(new URL('../src/oyunlar/sonviraj.js', import.meta.url), 'utf8').match(/KART_SES = \{(.*?)\};/s)[1]}})`)();
  const duz = Object.keys(KART).filter((c) => ['kart', 'kart_2'].includes(sesBul(ks[c] || (KART[c][1] === 'D' ? 'zirh' : 'kart'), 'sonviraj:buz', `Bora ${KART[c][0]} oynadı.`))).map((c) => KART[c][0]); expect(duz).toEqual([]);
  const b = (a, m) => sesBul(a, 'sonviraj', m), s = (m) => sessizSes('sonviraj:col', m);
  // 76 kartın, 8 sınıfın, 25 ortam olayının, 5 bölgenin, 3 havanın, 10 parçanın ayrı sesi
  const l = Object.values(KART).map((k) => b('kart', `Ada desteden Bora oyuncusuna ${k[0]} oynadı.`)); expect(l.length).toBe(76); expect(new Set(l).size).toBe(76); expect(l.every((x) => /^vk\d\d$/.test(x))).toBe(true);
  const k2 = readFileSync(new URL('../src/oyunlar/sonviraj.js', import.meta.url), 'utf8'), olaylar = [...k2.slice(k2.indexOf('const OLAY = ['), k2.indexOf('const OLAY_SES')).matchAll(/\['([A-ZÇĞİÖŞÜ][^']*)', \(b/g)].map((x) => b('yol', `Ortam olayı: ${x[1]}.`)); expect(olaylar.length).toBe(25); expect(new Set(olaylar).size).toBe(25);
  for (const x of k2.matchAll(/kombo\(b, '([^']*)'/g)) expect(b('pisti', `Kombo: ${x[1]}!`)).toMatch(/^vc/);
  expect(b('kart', 'Kör Far attın.')).toBe('vxat'); expect(b('zar', '5 attın.')).toBe('vxzar'); expect(b('cek', 'Kör Far çektin.')).toBe('vxcek'); expect(b('kart', 'Cem oyuncusuna Kör Far oynadın.')).toBe('vk10'); expect(b('pisti', 'Gizli görevin tamamlandı: Risk Sever.')).toBe('vxgorev'); expect(b('pisti', '2. seviyeye yükseldin: Hızın artar')).toBe('vxseviye');
  expect(b('yol', 'Otoyol bölgesine girdin.')).toBe('vr01'); expect(b('marsbas', 'Kaptan sınıfını seçti: Polis.')).toBe('vs06'); expect(b('zirhkir', 'Kalkansız yakalandın.')).toBe('vxkalkangit'); expect(b('kalkis', 'Bora 6 mil gitti, 8. mile geldi.')).toBe('vxkisa'); expect(b('gazkok', 'Bora 12 mil gitti, 18. mile geldi.')).toBe('vxuzun');
  expect(s('Yavaşladın.')).toBe('vxyavas'); expect(s('Bora yavaşladı.')).toBe('vxyavas'); expect(s('Parça sandığı buldun.')).toBe('vxsandik'); expect(s('Bora 3 mil aldı, 9. mile geldi.')).toBe(null); expect(sessizSes('pisti', 'Bora yavaşladı.')).toBe(null);
});
test('Kaos Düellosu ve Olay Ufku: kodda geçen her sesin dosyası var', () => {
  for (const o of ['kaos', 'olayufku', 'demirtaht']) {
    const k = readFileSync(new URL(`../src/oyunlar/${o}.js`, import.meta.url), 'utf8'), l = [];
    for (const x of k.matchAll(/b\.(yap|yaz|ozel)\(/g)) { const satir = k.slice(x.index, k.indexOf(');', x.index)); for (const y of satir.matchAll(/, '([a-z]+)'(?=,|$)/g)) l.push(y[1]); }
    for (const x of k.matchAll(/(?:SES|BIRIM_SES) = (\[.*?\]);/g)) l.push(...[...x[1].matchAll(/'(\w+)'/g)].map((y) => y[1])); for (const x of k.matchAll(/ses = (.*?);/g)) l.push(...[...x[1].matchAll(/[:?]\s*'([a-z]{3,})'/g)].map((y) => y[1])); for (const x of k.matchAll(/ses = '(\w+)'/g)) l.push(x[1]);
    const sozcuk = new Set(['diger', 'kredi', 'zehir', 'yanma', 'kilitlendi']); expect(l.length).toBeGreaterThan(30); expect([...new Set(l)].filter((x) => !sozcuk.has(x) && !var_.has(sesBul(x, o)))).toEqual([]);
  }
});
test('Kaos Düellosu ve Olay Ufku: söz kuralları', () => {
  expect([...new Set(SOZ_SESLERI)].filter((x) => !var_.has(x))).toEqual([]);
  const k = (a, m) => sesBul(a, 'kaos', m), o = (a, m) => sesBul(a, 'olayufku:ic', m);
  // Hedefin ya da oyuncunun adı değil, oynanan kart sesi belirler
  expect(k('buzcatla', 'Kurt Ali Buzul Kalesi birimine Alev Dalgası oynadı.')).toBe('kd021'); expect(k('kart', 'Kurt Ali Yedek Parça oynadı.')).toBe('kd157'); expect(k('kiliccek', 'Şifa Çürütme oynadın.')).toBe('kd168'); expect(k('kapankapan', 'Tuzağın patladı: Avcı Kapanı.')).toBe('kd045'); expect(k('kapankapan', 'Kurt Ali tuzağını patlattı: Avcı Kapanı.')).toBe('kd045');
  expect(k('yumrukvur', 'Tur başı. Sen: 3 can gitti, 20 kaldı, zehir 2.')).toBe('kxzehir'); expect(k('yumrukvur', 'Ada: 3 can gitti, 20 kaldı.')).toBe('kxvur'); expect(ekSes('kaos', 'Ada: 5 can gitti, 9 kaldı, sersemledi.')).toBe('kxsersem'); expect(ekSes('kaos', 'Ada: 5 can gitti, 9 kaldı.')).toBe(null); expect(ekSes('kaos', 'Ada: 5 can gitti, 9 kaldı, Alfa Kurdu gitti.')).toBe('kxbirimgit');
  expect(k('kapankur', 'Ada gizli bir tuzak kurdu.')).toBe('kxtuzak'); expect(k('robotses', 'Titan oldun.')).toBe('kg07'); expect(k('robotses', 'Ada karakterini seçti.')).toBe('kxbirimgel'); // rakibin gizli seçimi sesinden anlaşılmasın
  const m = { oyun: 'kaos', ben: 0, koltuklar: [{ ad: 'Can' }, { ad: 'Ada' }], g: { oyuncular: ['Titan, 30 can', 'Yıldız Kâhini, 28 can'] } }; expect(k('x', kahramanli('Ada kahraman gücünü kullandı.', m))).toBe('kg18'); expect(k('x', kahramanli('Kahraman gücünü kullandın.', m))).toBe('kg07');
  expect(sessizSes('kaos', 'Ada: sonraki tur manası 1 eksik.')).toBe('kxmana'); expect(sessizSes('kaos', 'Ada: susturuldu.')).toBe('kxsus'); expect(sessizSes('kaos', 'Sen: Alfa Kurdu 2 can.')).toBe('kxbirimvur'); expect(sessizSes('kaos', 'Ada: Alfa Kurdu geldi, 4 can.')).toBe(null); expect(sessizSes('kaos', 'Ada sersemlemedi, az önce toparlandı.')).toBe(null);
  expect(o('govdecarp', 'Mayına çarptı, 2 hasar aldın, gövden 8.')).toBe('ux23'); expect(o('govdecarp', 'Ada 2 hasar aldı, gövdesi 8.')).toBe('ux27'); expect(o('elektrikark', 'Ada Bora oyuncusuna lazer attı.')).toBe('ux43'); expect(sessizSes('olayufku', 'Gemin kilitlendi, sonraki tur gidemezsin.')).toBe('ux78'); expect(ekSes('olayufku', 'Ada kilitlendi.')).toBe(null);
  // 40 kart, 30 kozmik olay, 18 keşif, 10 düşman: hepsinin kendi sesi, iki söyleyişte de
  const ayri = (l) => { expect(new Set(l).size).toBe(l.length); return l; };
  ayri(Object.values(OU.KART).map((x) => o('x', `Ada Bora oyuncusuna ${x[0]} oynadı.`))).forEach((x) => expect(x).toMatch(/^uk/));
  for (const f of [(x) => `Ada kozmik olay açtı: ${x[0]}, ${x[2]}.`, (x) => `Kozmik olay: ${x[0]}, ${x[2]}.`]) ayri(OU.KOZMIK.map((x) => o(x[1] < 0 ? 'alarm' : 'cizirti', f(x)))).forEach((x) => expect(x).toMatch(/^uo/));
  for (const f of [(x) => `Keşif yapılıyor. Ada buldu: ${x[0]}, ${x[1]}.`, (x) => `Keşif yapılıyor. ${x[0]}: ${x[1]}.`]) ayri(OU.KESIF.map((x) => o('sonarvur', f(x)))).forEach((x) => expect(x).toMatch(/^un/));
  for (const f of [(x) => `Ada karşısında ${x[0]}, gücü ${x[1]}.`, (x) => `Karşında ${x[0]}. Gücü ${x[1]}.`]) ayri(OU.DUSMAN.map((x) => o('kukreme', f(x)))).forEach((x) => expect(x).toMatch(/^ud/));
});
test('Kaos Düellosu: 400 kartın 400 ayrı sesi var', () => {
  const l = KAHRAMAN.flatMap((h) => h.kartlar.map((k) => sesBul('kart', 'kaos', `Ada ${k[0]} oynadı.`))); expect(new Set(l).size).toBe(400); expect(l.filter((x) => !var_.has(x))).toEqual([]);
});
test('Demir Taht: 64 kartın, 12 hükümdarın, konseyin, hikâyelerin ve kaderin ayrı sesi var', () => {
  const l = Object.values(DT).map((k) => sesBul('dxcek', 'demirtaht:kis', `Ada Bora oyuncusuna ${k[0]} oynadı.`)); expect(new Set(l).size).toBe(64); const n = (a, x) => Array.from({ length: x }, (_, i) => `${a}${String(i).padStart(2, '0')}`);
  expect([...l, ...n('dg', 12), ...n('dk', 14), ...n('dz', 12), ...n('de', 12), ...n('dm', 15)].filter((x) => !var_.has(x))).toEqual([]);
  const k = readFileSync(new URL('../src/oyunlar/demirtaht.js', import.meta.url), 'utf8'); expect([...new Set([...k.matchAll(/'(dx[a-z]+)'/g)].map((x) => x[1]))].filter((x) => !var_.has(x))).toEqual([]);
  expect(sesBul('dxcek', 'demirtaht', 'Ada sana Mancınık Atışı oynadı.')).toBe('da12'); expect(sesBul('dxcek', 'demirtaht', 'Kızıl Yıkım oynadın.')).toBe('da45');
});
test('Yılan Boğazı: 61 kartın, komutanların, ultilerin, ceplerin, olayların ve çağrıların ayrı sesi var', () => {
  const n = (a, x, b = 0) => Array.from({ length: x }, (_, i) => `${a}${String(i + b).padStart(2, '0')}`), k = readFileSync(new URL('../src/oyunlar/bogaz.js', import.meta.url), 'utf8');
  const l = [...n('yb', 36, 1), ...n('yb', 20, 41), ...n('yb', 5, 61), ...n('yu', 10), ...n('yg', 10), ...n('yq', 6), ...n('yo', 10), ...n('ys', 10), ...n('yk', 4), ...['fuze', 'hayalet', 'bomba', 'avci', 'iha'].flatMap((a) => [`ybkur${a}`, `ybat${a}`, `ybvur${a}`]), ...['devriye', 'sam', 'jammer', 'yem'].map((a) => `ybkur${a}`), ...[...k.matchAll(/'(yb[a-z]+)'/g)].map((x) => x[1]).filter((x) => !['ybkur', 'ybvur'].includes(x))];
  expect(l.filter((x) => !var_.has(x))).toEqual([]); expect(sesBul('ybmayin', 'bogaz:sis', 'Ada 5. karede mayına bastı.')).toBe('ybmayin'); expect(sesBul('sira', 'bogaz')).toBe('ybsira');
});
