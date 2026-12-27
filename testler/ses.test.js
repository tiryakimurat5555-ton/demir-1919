// Ses temaları: çevrilen her adın dosyası var mı, her oyunun mekânı var mı
import { test, expect } from 'bun:test';
import { readFileSync, readdirSync } from 'fs';
import { MEKANLAR, OYUN_SESLERI, sesBul, sessizSes, ekSes, ortamAdi, SOZ_SESLERI, kahramanli } from '../src/ses/tema';
import { KART } from '../src/oyunlar/sonvirajveri';
import { KAHRAMAN } from '../src/oyunlar/kaosveri';
import { KART as DT } from '../src/oyunlar/demirtahtveri';
import { OYUNLAR } from '../src/oyunlar';
const var_ = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1]));
test('her sesin dosyası var', () => {
  const yok = new Set(); const bak = (a) => { if (!var_.has(a)) yok.add(a); };
  Object.values(MEKANLAR).forEach((m) => Object.values(m).forEach(bak));
  Object.values(OYUN_SESLERI).forEach((o) => { Object.values(o[1]).forEach(bak); (o[2] || []).forEach((x) => bak(x[1])); (o[4] || []).forEach((x) => bak(x[1])); });
  OYUNLAR.forEach((o) => { expect(ortamAdi(o.id)).toBeTruthy(); const s = readFileSync(new URL(`../src/oyunlar/${o.id}.js`, import.meta.url), 'utf8'); });
  readdirSync(new URL('../src/oyunlar', import.meta.url)).forEach((f) => { const id = f.slice(0, -3); if (!OYUN_SESLERI[id]) return; for (const x of readFileSync(new URL('../src/oyunlar/' + f, import.meta.url), 'utf8').matchAll(/'(kart|cek|karistir|dagit|topla|tas|tascek|taskaristir|zar|pul|dus|saldiri|ceza|iska|su|isabet|batti|yol|zil|teklif|ihale|tekkart|pisti|elbitti)'/g)) bak(sesBul(x[1], id)); });
  expect([...yok]).toEqual([]);
});
test('cümleye göre ses', () => {
  expect(sesBul('saldiri', 'binkm', 'Ada Boz oyuncusuna Kaza attı.')).toBe('kaza'); expect(sesBul('topla', 'binkm', 'Ada Benzin kartını oynadı.')).toBe('benzin');
  expect(sesBul('topla', 'tkm', 'Ada turu aldı, makas kâğıdı keser.')).toBe('makas'); expect(sesBul('kart', 'binkm', 'Ada Kaza kartını attı.')).toBe('kart'); expect(sesBul('sira', 'tavla')).toBe('caykasik');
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
  expect(o('govdecarp', 'Mayına çarptı, 2 hasar aldın, gövden 8.')).toBe('patlama'); expect(o('govdecarp', 'Ada 2 hasar aldı, gövdesi 8.')).toBe('govdecarp'); expect(o('kukreme', 'Karşında İyon Sülüğü. Gücü 5. Yenilirsen 1 hasar.')).toBe('elektrikark'); expect(o('kukreme', 'Ada karşısında Galaktik Leviathan, gücü 8.')).toBe('kukreme');
  expect(o('elektrikark', 'Ada Bora oyuncusuna lazer attı.')).toBe('lazerates'); expect(o('elektrikark', 'Ada Bora oyuncusuna EMP Darbesi oynadı.')).toBe('elektrikark'); expect(sessizSes('olayufku', 'Gemin kilitlendi, sonraki tur gidemezsin.')).toBe('gucgit'); expect(ekSes('olayufku', 'Ada kilitlendi.')).toBe(null);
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
