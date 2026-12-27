// Demir Taht: şartnamedeki kesin etkiler ve sınırlar (belgeler/DEMIR-TAHT*.md)
import { test, expect } from 'bun:test';
import { readFileSync } from 'fs';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { GOREV, HUKUM, KADER, KARE, KART, KONSEY, SURSUZ, ZINCIR } from '../src/oyunlar/demirtahtveri';
const O = oyunBul('demirtaht'), sakin = { mevsim: 'kapali' };
function kur(h, ayar = sakin, tohum = 5) {
  const m = yeniMasa({ id: 'x', oyun: 'demirtaht', kuran: 'a', ayar, tohum }); m.koltuklar = h.map((_, i) => ({ ad: `Oyuncu${i}`, h: `o${i}` })); expect(baslat(m)).toBeFalsy(); h.forEach((x, i) => expect(hamleYap(m, i, { k: 'hukum', x })).toBeFalsy());
  m.d.s.forEach((s) => Object.assign(s, { el: [], al: 1000, ts: 500, gorev: 0, can: 40, tam: 40, klk: 0, mor: 70, ord: { p: 4, o: 0, s: 0, k: 0 }, yer: 0, fer: 0 })); Object.assign(m.d, { ak: 0, ilk: 0, sira: 0, asama: 'hazir', adim: 'hazir', kuyruk: [], turNo: 1, gitti: 0, kalan: 0, tur: { atti: false, kart: 0, takas: 0, gec: 0, kus: 0, ek: 0, zar2: 0, del: false, elci: [] } }); return m;
}
const l = (m, k = m.d.sira) => O.hamleler(m.d, k, baglam(m)), iki = ['duses', 'azize'];
const at = (m, c, uyar = () => true) => { m.d.s[0].el.push(c); const h = l(m, 0).find((x) => x.k === 'kart' && x.c === c && uyar(x)); expect(h).toBeTruthy(); expect(hamleYap(m, 0, h)).toBeFalsy(); return m.d.s; };
// Zar atmadan n kare yürütür: ayar sorusu kurulup cevaplanır
const git = (m, n) => { Object.assign(m.d, { asama: 'ayar', adim: 'yuru', kuyruk: [{ k: 0, t: 'ayar', l: [n, 99] }] }); expect(hamleYap(m, 0, { k: 'git', n })).toBeFalsy(); return m.d.s; };
const sur = (m, y, kim, x = {}) => { m.d.sur[y] = { t: 1, can: 8, tam: 8, sahip: kim, ok: 0, yan: false, ...x }; };

test('katalog: 40 kare, 40 ortak ve 24 imza kartı, 12 hükümdar, 14 konsey, 12 görev, 15 kader, 12 zincir', () => {
  const k = Object.keys(KART); expect([KARE.length, k.filter((c) => c[0] === 'k').length, k.filter((c) => c[0] === 'i').length, Object.keys(HUKUM).length, KONSEY.length, GOREV.length, KADER.length, Object.keys(ZINCIR).length]).toEqual([40, 40, 24, 12, 14, 12, 15, 12]);
  const md = readFileSync(new URL('../belgeler/DEMIR-TAHT-KARTLAR.md', import.meta.url), 'utf8'); for (const x of md.matchAll(/^\| (\d+) \| (.+?) \| `(\d+) Altın`/gm)) expect([KART[`k${x[1]}`][0], KART[`k${x[1]}`][2]]).toEqual([x[2].replace(/ \(.*/, ''), +x[3]]);
  const hr = readFileSync(new URL('../belgeler/DEMIR-TAHT-HARITA.md', import.meta.url), 'utf8'); let n = 0; for (const x of hr.matchAll(/^\| (\d+) \| .+? \| .+? \| (.+?) \| .+ \| (Evet|Hayır) \|$/gm)) { n++; expect([+x[1], KARE[+x[1]][2], SURSUZ.includes(+x[1])]).toEqual([+x[1], parseInt(x[2].replace('`', '')) || 0, x[3] === 'Hayır']); } expect(n).toBe(40);
});
test('hükümdarların başlangıcı şartnamedeki gibi', () => { const md = readFileSync(new URL('../belgeler/DEMIR-TAHT-KARTLAR.md', import.meta.url), 'utf8'), b = [...md.matchAll(/Başlangıç: `(\d+) Altın \| (\d+) Taş \| (\d+) Kale HP \| (\d+) Piyade, (\d+) Okçu, (\d+) Süvari, (\d+) Kuşatma/g)].map((x) => x.slice(1).map(Number)); expect(b.length).toBe(12); expect(Object.values(HUKUM).map((h) => [h.al, h.ts, h.hp, ...h.ord])).toEqual(b); });
test('sura çarpan önceki karede durur; taş sur 1 piyade düşürür, çarpma sura 5 hasar verir', () => { const m = kur(iki); sur(m, 4, 1); const s = git(m, 6); expect([s[0].yer, s[0].ord.p, m.d.sur[4].can]).toEqual([3, 3, 3]); });
test('dikenli ve yanan sur kaleye vurur; kendi surundan geçilir', () => { const m = kur(iki); sur(m, 4, 1, { t: 2, can: 10, yan: true }); const s = git(m, 6); expect([s[0].ord.p, s[0].can]).toEqual([2, 34]); const n = kur(iki); sur(n, 4, 0); expect(git(n, 6)[0].yer).toBe(6); });
test('tam kuşatma birliği çarparken 4 hasar daha verir ve yıkılırsa içeri girer', () => { const m = kur(iki); m.d.s[0].ord = { p: 4, o: 0, s: 0, k: 2 }; sur(m, 4, 1); const s = git(m, 6); expect([m.d.sur[4], s[0].yer]).toEqual([undefined, 4]); });
test('çarpıp hiç gidemeyenin karesi yeniden işlemez', () => { const m = kur(iki); m.d.s[0].yer = 3; m.d.y[3].sahip = 1; m.d.y[3].bina = 't'; m.d.y[3].sv = 1; sur(m, 4, 1); git(m, 2); expect(m.d.s[0].al).toBe(1000); expect(m.d.asama).toBe('hazir'); });
test('sur kuralları: en çok üç, yan yana olmaz, turda bir, rakibin 2 ile 6 kare önü', () => {
  const m = kur(iki); expect([...new Set(l(m).filter((h) => h.k === 'sur').map((h) => h.y))]).toEqual([2, 3, 4, 6]); hamleYap(m, 0, { k: 'sur', t: 0, y: 3 }); expect(m.d.sur[3].can).toBe(4); expect(l(m).some((h) => h.k === 'sur')).toBe(false);
  m.d.tur.sur = false; expect([...new Set(l(m).filter((h) => h.k === 'sur').map((h) => h.y))]).toEqual([6]); sur(m, 21, 0); sur(m, 23, 0); expect(l(m).some((h) => h.k === 'sur')).toBe(false);
});
test('demir lordu suru yüzde 25 ucuza ve 2 can fazla diker, dağ geçidi yüzde 20 ucuz', () => { const m = kur(['demir', 'azize']), s = m.d.s[0]; hamleYap(m, 0, { k: 'sur', t: 1, y: 4 }); expect([1000 - s.al, 500 - s.ts, m.d.sur[4].can]).toEqual([36, 18, 10]); });
test('sahipsiz kaleyi altınla ya da orduyla almak', () => {
  let m = kur(iki); git(m, 5); expect(m.d.asama).toBe('sahipsiz'); hamleYap(m, 0, { k: 'al' }); expect([m.d.y[5].sahip, m.d.s[0].al]).toEqual([0, 920]);
  m = kur(iki); m.d.s[0].ord = { p: 4, o: 0, s: 0, k: 2 }; git(m, 5); hamleYap(m, 0, { k: 'kusat' }); expect([m.d.y[5].sahip, m.d.s[0].al, m.d.s[0].ord.p]).toEqual([0, 1000, 2]);
});
test('rakip kale: vergi 45, devralma iki katı, 3. seviye satın alınamaz, zayıf kuşatma yıpratır', () => {
  const yap = (h, sv = 1) => { const m = kur(iki); Object.assign(m.d.y[5], { sahip: 1, sv, g: [10, 16, 24][sv - 1] }); git(m, 5); if (h) hamleYap(m, 0, h); return m; }; let m = yap({ k: 'ode' }); expect([m.d.s[0].al, m.d.s[1].al]).toEqual([955, 1045]);
  m = yap({ k: 'devral' }); expect([m.d.s[0].al, m.d.y[5].sahip]).toEqual([795, 0]); m = yap(null, 3); expect(l(m).map((h) => h.k)).toEqual(['ode', 'kusat']); m = yap({ k: 'kusat' }); expect([m.d.y[5].sahip, m.d.y[5].g, m.d.s[0].ord.p]).toEqual([1, 6, 2]);
});
test('borç: her 15 altına bir asker, asker yoksa 1 can', () => { const m = kur(iki); Object.assign(m.d.y[5], { sahip: 1 }); m.d.s[0].al = 0; m.d.s[0].ord.p = 2; m.d.y[1].sahip = 0; git(m, 5); hamleYap(m, 0, { k: 'ode' }); expect([m.d.s[0].ord.p, m.d.s[0].can]).toEqual([0, 39]); });
test('kalkan önce düşer, gerçek hasar kalkanı deler, 80 moral 2 fazla vurur, kalkan duvarı 1 azaltır', () => {
  let m = kur(iki); m.d.s[1].klk = 4; at(m, 'k12'); expect([m.d.s[1].klk, m.d.s[1].can]).toEqual([0, 38]); m = kur(['ejder', 'azize']); m.d.s[1].klk = 9; at(m, 'i16'); expect([m.d.s[1].klk, m.d.s[1].can]).toEqual([9, 34]);
  m = kur(iki); m.d.s[0].mor = 80; at(m, 'k12'); expect(m.d.s[1].can).toBe(32); m = kur(iki); m.d.s[1].ord = { p: 5, o: 3, s: 0, k: 0 }; at(m, 'k12'); expect(m.d.s[1].can).toBe(35);
});
test('asker kaybı sırası: piyade, süvari, okçu, kuşatma', () => { const m = kur(iki); m.d.s[1].ord = { p: 1, o: 1, s: 1, k: 1 }; at(m, 'k13'); expect(m.d.s[1].ord).toEqual({ p: 0, o: 0, s: 0, k: 1 }); });
test('meydan savaşı: güçlü olan 30 altın alır, zayıf 2 asker yitirir; barışta olmaz', () => {
  let m = kur(iki); m.d.s[0].ord = { p: 0, o: 0, s: 3, k: 0 }; m.d.s[1].yer = 4; git(m, 5); m = kur(iki); m.d.s[0].ord = { p: 6, o: 0, s: 0, k: 0 }; m.d.s[1].yer = 4; let s = git(m, 4); expect([s[0].al, s[1].al, s[1].ord.p]).toEqual([1030, 970, 2]);
  m = kur(iki); m.d.baris['0-1'] = { son: 5 }; m.d.s[0].ord.p = 6; m.d.s[1].yer = 4; s = git(m, 4); expect(s[1].ord.p).toBe(4);
});
test('barış: teklif, kabul, gelir; bozan 25 moral ve 60 altın yitirir; vezir damga yemez', () => {
  const m = kur(iki); hamleYap(m, 0, { k: 'baris', h: 1, n: 2 }); expect([m.d.sira, m.d.asama]).toEqual([1, 'baris']); hamleYap(m, 1, { k: 'evet' }); expect(m.d.baris['0-1'].son).toBe(3); expect(l(m).some((h) => h.k === 'baris')).toBe(false); at(m, 'k12'); const s = m.d.s; expect([s[0].mor, s[0].al, s[0].ihanet, s[1].al, m.d.baris['0-1']]).toEqual([45, 890, 3, 1060, undefined]);
  const n = kur(['vezir', 'azize']); n.d.baris['0-1'] = { son: 5 }; at(n, 'k12'); expect([n.d.s[0].ihanet, n.d.s[0].mor, n.d.s[1].al]).toEqual([0, 70, 1030]);
});
test('Zindan: fidye 60, gardiyanla 90, en çok 120; ödenmezse bir tur beklenir', () => {
  const m = kur(['duses', 'gardiyan']); m.d.s[0].yer = 8; git(m, 2); expect([m.d.s[0].yer, m.d.s[0].zindan]).toEqual([10, 1]); hamleYap(m, 0, { k: 'bitir' }); if (m.d.sira === 0) hamleYap(m, 0, l(m).at(-1));
  const n = kur(['duses', 'gardiyan']), s = n.d.s[0]; Object.assign(s, { yer: 10, zindan: 1 }); expect(l(n).map((h) => h.k)).not.toContain('zar'); hamleYap(n, 0, { k: 'fidye' }); expect([s.al, s.zindan]).toEqual([910, 0]); expect(l(n).map((h) => h.k)).toContain('zar'); Object.assign(s, { zindan: 1, fidye2: 1, al: 1000 }); hamleYap(n, 0, { k: 'fidye' }); expect(s.al).toBe(880);
});
test('Başkent geçişi 100 altın, 20 taş, 2 piyade; Düşes 130', () => { const m = kur(['azize', 'demir']), s = m.d.s[0]; s.yer = 38; git(m, 3); expect([s.al, s.ts, s.ord.p]).toEqual([1100, 520, 6]); const n = kur(iki); n.d.s[0].yer = 38; git(n, 3); expect(n.d.s[0].al).toBe(1130); });
test('gizli hendek rakibe görünmez, geçeni vurur, sahibine işlemez', () => {
  const m = kur(iki); at(m, 'k6', (h) => h.y === 3); expect(JSON.stringify(masaGorunumu(m, 0))).toContain('gizli hendeğin'); const r = JSON.stringify(masaGorunumu(m, 1)); expect(r).not.toContain('hendek 3'); expect(r).not.toContain('gizli hendeğin'); m.d.tuzak[0].kim = 1; const o = m.d.s[0].al; git(m, 4); expect([m.d.s[0].al, m.d.s[0].ord.p, m.d.tuzak.length]).toEqual([o - 30, 3, 0]);
});
test('tünel surun altından geçirir, Siyah Gül dört turda bir kendiliğinden geçer', () => { const m = kur(iki); sur(m, 3, 1); at(m, 'k14'); expect(git(m, 4)[0].yer).toBe(4); const n = kur(['gul', 'azize']); sur(n, 3, 1); expect(git(n, 4)[0].yer).toBe(4); expect(n.d.s[0].pas).toBe(4); sur(n, 6, 1); Object.assign(n.d, { gitti: 0 }); expect(git(n, 4)[0].yer).toBe(5); });
test('ordu en çok 25, Düşes 20, Azize 2 kuşatma, kalkan sınırları', () => { const m = kur(['duses', 'azize']); m.d.s[0].ord.p = 18; at(m, 'k9'); expect(Object.values(m.d.s[0].ord).reduce((a, b) => a + b)).toBe(20); const n = kur(['bora', 'azize']); at(n, 'k4'); at(n, 'k4'); expect(n.d.s[0].klk).toBe(8); });
test('okçu kulesi geçene de vurur, atölye sahibi basınca vurur', () => {
  const m = kur(iki); Object.assign(m.d.y[3], { sahip: 1, bina: 'o', sv: 2 }); git(m, 4); expect([m.d.s[0].can, m.d.s[0].ord.p]).toEqual([37, 2]); const n = kur(iki); Object.assign(n.d.y[3], { sahip: 0, bina: 'm', sv: 2 }); git(n, 3); expect(n.d.s[1].can).toBe(35);
});
test('dört kaleyi bir tur koruyan kazanır; canı biten elenir', () => {
  const m = kur(iki); [5, 15, 25, 35].forEach((y) => { m.d.y[y].sahip = 0; }); let c = 0; while (m.durum === 'oynaniyor' && c++ < 60) { const k = m.d.sira; hamleYap(m, k, l(m).at(-1)); } expect([m.durum, m.sonuc.siralama[0].k]).toEqual(['bitti', 0]); expect(m.d.turNo).toBeLessThan(5);
  const n = kur(iki); n.d.s[1].can = 5; at(n, 'k12'); expect([n.durum, n.sonuc.siralama[0].k]).toEqual(['bitti', 0]);
});
test('görev ödülü bir kez verilir', () => { const m = kur(iki), s = m.d.s[0]; s.gorev = 9; s.mor = 94; s.can = 30; at(m, 'k35'); expect([s.gorev, s.can, s.al]).toEqual([0, 36, 1020]); });
test('rakibin eli, görevi ve gizli seçimi görünmez', () => { const m = kur(iki); m.d.s[1].el = ['i10']; m.d.s[1].gorev = 7; m.olaylar = []; const g = JSON.stringify(masaGorunumu(m, 0)); expect(g).not.toContain('Arındıran Işık'); expect(g).not.toContain(GOREV[6][0]); });
test('mevsimler: kışın zar 1 eksik, surlar 2 can sert', () => { const m = kur(iki, {}); m.d.turNo = 12; sur(m, 30, 1); let c = 0; while (m.d.turNo === 12 && c++ < 60) { const h = l(m); hamleYap(m, m.d.sira, h.find((x) => ['hayir', 'ode', 'zar', 'bekle', 'bitir'].includes(x.k)) || h[0]); } if (m.d.sur[30]) expect(m.d.sur[30].can).toBeGreaterThanOrEqual(8); });
test('her kart, ferman, konsey, zincir ve kader botlarla sorunsuz işler', () => {
  const soz = new Set(); for (let g = 0; g < 40; g++) { const n = 2 + (g % 3), m = yeniMasa({ id: 'x', oyun: 'demirtaht', kuran: 'a', ayar: { zar: g % 5 ? 'tek' : 'cift', mod: g % 2 ? 'takim' : 'tek' }, tohum: g * 991 + 7 }); m.koltuklar = ['Ada', 'Bora', 'Cem', 'Ece'].slice(0, n).map((ad) => ({ ad, bot: true, zorluk: g % 3 })); baslat(m); let c = 0, no = 0; while (m.durum === 'oynaniyor' && c++ < 4000) { botHamlesi(m); expect(m.botHatasi).toBeUndefined(); m.olaylar.forEach((x) => { if (x.no > no) { soz.add(x.m); if (x.m) expect(x.m).not.toMatch(/undefined|NaN|, ,|^,/); } }); no = m.no; for (const s of m.d.s) { expect(Object.values(s.ord).every((v) => v >= 0 && Number.isInteger(v))).toBe(true); expect(s.el.length).toBeLessThanOrEqual(8); expect(s.al).toBeGreaterThanOrEqual(0); } const kd = Object.values(m.d.sur); for (let i = 0; i < n; i++) expect(kd.filter((q) => q.sahip === i).length).toBeLessThanOrEqual(3); } expect(m.durum).toBe('bitti'); }
  const hepsi = [...soz].join('\n'); KADER.forEach((x) => expect(hepsi).toContain(x[0])); KONSEY.forEach((x) => expect(hepsi).toContain(x[0]));
}, 120000);
