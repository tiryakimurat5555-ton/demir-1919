import { readdirSync } from 'fs';
// Patron Avı: canlı kuşatma, giriş ve görüş kuralları, gizli bilgi, sunucu döngüsü, taraf değişimi
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi } from '../src/cekirdek/masa';
import * as S from '../src/oyunlar/patronsim';
import { BINA, DUYURU, EKIPESYA, EKIPSIL, ESYA, MAFTAK, MAFTEK, SILAH, YAKIT } from '../src/oyunlar/patronveri';
import { okunus, olaySesi, olaySozu, sahne } from '../src/ses/patronsoz';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kisi = (n, e = ['tarama', 'zirhdelici', 'c4', 'kit'], m = ['taret', 'kepenk', 'mafyatarama', 'yelek']) => Array.from({ length: n * 2 }, (_, k) => ({ k, w: k % 2 ? 'm' : 'e', pat: k === 1, yuva: k % 2 ? m : e }));
const yeni = (ek = {}) => S.kur({ tohum: 11, sure: 600, kisi: kisi(1), ...ek }), ilerlet = (c, sn) => { const l = []; for (let i = 0; i < Math.round(sn * 20) && !c.bitti; i++) { S.adim(c); l.push(...c.ol); c.ol = []; } return l; }, kodlar = (l) => l.map((o) => o.kod);
const sozDenetle = (o, k, w) => { expect(DUYURU[o.kod]).toBeDefined(); const m = olaySozu(o, k, w); expect(typeof m).toBe('string'); expect(m).not.toMatch(/undefined|null|NaN|\[object|\/| {2}|\.\./); return m; };

test('her ekip ve silah birleşimi oynanır, biter, sözlerde boşluk yoktur, iki taraf da kazanır', () => {
  const kz = { e: 0, m: 0 }, gorulen = new Set();
  for (let t = 1; t <= 120; t++) {
    const n = (t % 3) + 1, d = (l, i) => [l[(t + i) % l.length], l[(t + i + 1 + (t % (l.length - 1))) % l.length]], ks = Array.from({ length: n * 2 }, (_, k) => ({ k, w: k % 2 ? 'm' : 'e', pat: k === 1, yuva: k % 2 ? [...d(MAFTEK, k), ...d(MAFTAK, k * 2)] : [...d(EKIPSIL, k), ...d(EKIPESYA, k * 3)] })), c = S.kur({ tohum: t * 7919, sure: 480, kisi: ks }); let i = 0;
    while (!c.bitti && i++ < 11000) { ks.forEach((x) => S.bot(c, x.k, t % 3)); S.adim(c); for (const o of c.ol) { gorulen.add(o.kod); ks.forEach((x) => { if (o.kime === undefined || o.kime === x.k || o.kime === x.w) sozDenetle(o, x.k, x.w); }); } c.ol = []; if (i % 97 === 0) ks.forEach((x) => { const g = S.goster(c, x.k), y = okunus(g); Object.values(y).forEach((m) => expect(m).not.toMatch(/undefined|null|NaN|\/| {2}/)); expect(sahne(g)).toMatch(/^patron/); }); }
    expect(c.bitti).toBeTruthy(); kz[c.bitti.w]++;
  }
  expect(kz.e).toBeGreaterThan(30); expect(kz.m).toBeGreaterThan(30); expect(gorulen.size).toBeGreaterThan(60);
}, 200000);
test('salona duvar yıkılınca, bodruma salondan kapı kırılınca girilir', () => {
  const c = yeni(); ilerlet(c, 4); expect(S.girdi(c, 0, { k: 'git', b: 2, a: 2 })).toBe(false); expect(S.girdi(c, 0, { k: 'git', b: 2, a: 0 })).toBe(true); ilerlet(c, 10.5); expect(c.U[0].b).toBe(2); expect(S.girilir(c, 2, 2, 'e')).toBe(false); c.B[2].d[1] = 0; expect(S.girilir(c, 2, 2, 'e')).toBe(true); expect(S.girilir(c, 2, 3, 'e')).toBe(false); c.B[2].d[3] = 0; expect(S.girilir(c, 2, 3, 'e')).toBe(true); expect(S.girilir(c, 2, 3, 'm')).toBe(true);
});
test('görüş yıkılan duvardan geçer; otelin çatısı komşuyu görür', () => {
  const c = yeni(); expect(S.gorur(c, 0, 0, 0, 2)).toBe(false); c.B[0].d[0] = 0; expect(S.gorur(c, 0, 0, 0, 2)).toBe(true); expect(S.gorur(c, 0, 1, 0, 2)).toBe(false); expect(S.gorur(c, 0, 2, 0, 3)).toBe(false); const y = BINA.findIndex((_, i) => i !== 7 && S.uzaklik(c, 7, i) === 1); expect(S.gorur(c, 7, 1, y, 0)).toBe(true); expect(S.gorur(c, 7, 1, y, 2)).toBe(false); expect(S.gorur(c, 7, 0, y, 0)).toBe(false);
});
test('C4 fitili 2,5 saniyedir, kapıyı kırar; siper mermiyi azaltır; kalkan açıkken ateş edilmez', () => {
  const c = yeni(); ilerlet(c, 4); c.T = []; S.girdi(c, 0, { k: 'git', b: 5, a: 0 }); ilerlet(c, 11); const u = c.U[0]; expect(S.girdi(c, 0, { k: 'at' })).toBe(true); expect(kodlar(ilerlet(c, 2))).not.toContain('c4patla'); expect(kodlar(ilerlet(c, 1))).toContain('kapiyik'); expect(c.B[5].d[0]).toBe(0);
  expect(S.girdi(c, 0, { k: 'kalkan' })).toBe(true); expect(S.girdi(c, 0, { k: 'ates' })).toBe(false); ilerlet(c, 3.2); expect(u.ks).toBe(0); expect(S.girdi(c, 0, { k: 'kalkan' })).toBe(false); expect(u.kh).toBe(4);
});
test('merkez 5 saniyede ele geçer; hangar düşünce dron kalkmaz; yakıt istasyonu bir kez patlar', () => {
  const c = yeni({ kisi: kisi(1, ['tarama', 'pompali', 'molotof', 'roket'], ['dron', 'predator', 'altin', 'gaz']) }); ilerlet(c, 4); const u = c.U[0]; expect(S.girdi(c, 1, { k: 'tek', i: 0, b: 3, a: 0 })).toBe(true); expect(S.girdi(c, 1, { k: 'tek', i: 0, b: 3, a: 0 })).toBe(false); Object.assign(u, { b: 1, a: 2, yol: null, can: 150 }); c.D = []; expect(kodlar(ilerlet(c, 5.2))).toContain('ele'); expect(c.B[1].el).toBe(1); c.U[1].tek[0][1] = 0; expect(S.girdi(c, 1, { k: 'tek', i: 0, b: 3, a: 0 })).toBe(false); expect(S.girdi(c, 1, { k: 'tek', i: 1, b: 3, a: 0 })).toBe(false);
  Object.assign(u, { b: YAKIT, a: 0 }); u.h = 'w0'; expect(S.girdi(c, 0, { k: 'at' })).toBe(true); expect(c.ol.map((o) => o.kod)).toContain('yakit'); expect(u.can).toBeLessThan(150); expect(c.B[YAKIT].sif).toBe(1);
});
test('Predator açık alana vurur, içeri giren kurtulur', () => {
  for (const kac of [0, 1]) { const c = yeni({ kisi: kisi(1, undefined, ['predator', 'taret', 'altin', 'gaz']) }); ilerlet(c, 4); c.T = []; const u = c.U[0]; Object.assign(u, { b: 6, a: 0, yol: null }); c.B[6].d[0] = 0; expect(S.girdi(c, 1, { k: 'tek', i: 0, b: 6, a: 2 })).toBe(false); expect(S.girdi(c, 1, { k: 'tek', i: 0, b: 6, a: 0 })).toBe(true); if (kac) S.girdi(c, 0, { k: 'git', b: 6, a: 2 }); const l = kodlar(ilerlet(c, 4)); expect(l.includes('predbos')).toBe(!!kac); expect(u.can).toBe(kac ? 150 : 20); }
});
test('düşen operatör mafyaya yarar, üç operatör de düşerse mafya kazanır; patron düşerse ekip kazanır', () => {
  const c = yeni(); ilerlet(c, 4); const p = c.U[1]; p.can = 100; for (let i = 0; i < 3; i++) { const u = c.U[0]; Object.assign(u, { b: 0, a: 0, yol: null, can: 1, yeni: 0 }); let q = 0; while (u.can > 0 && q++ < 400) ilerlet(c, 0.05); if (i === 0) expect(p.can).toBe(140); if (i < 2) ilerlet(c, 4.2); } expect(c.bitti).toEqual({ w: 'm', neden: 'ekip' });
  const e = yeni(); ilerlet(e, 4); Object.assign(e.U[0], { b: 0, a: 2, yol: null }); e.T = []; e.U[1].can = 5; S.girdi(e, 0, { k: 'ates' }); ilerlet(e, 3); expect(e.bitti).toEqual({ w: 'e', neden: 'patron' });
});
test('patronun yeri ekibe, görünmeyen operatörün yeri mafyaya gitmez', () => {
  const c = yeni(); ilerlet(c, 5); Object.assign(c.U[1], { b: 9, a: 3, yol: null, gor: 0 }); c.sonGor = null; c.iz = null; const g = S.goster(c, 0); expect(g.ds.length).toBe(0); expect(g.pt).toBe(0); expect(JSON.stringify(g.B)).not.toContain('may'); expect(g.B.every((x) => x[4] === 0)).toBe(true); Object.assign(c.U[0], { b: 4, a: 0, yol: null, gor: 0 }); expect(S.goster(c, 1).ds.length).toBe(0); c.U[0].gor = 3; expect(S.goster(c, 1).ds.length).toBe(1);
});
test('bilinmeyen istek hiçbir şeyi bozmaz', () => {
  const c = yeni(); ilerlet(c, 5); for (const k of [0, 1, 7]) for (const g of [null, {}, { k: 'git' }, { k: 'git', b: 99, a: 0 }, { k: 'git', b: 1.5, a: 0 }, { k: 'tek', i: 9, b: 0, a: 0 }, { k: 'tek', i: 'constructor', b: 0, a: 0 }, { k: 'hedef', id: 'x' }, { k: 'at', b: -1 }, { k: 'toString' }]) expect(!!S.girdi(c, k, g)).toBe(false); ilerlet(c, 1); expect(c.bitti).toBe(null);
});
test('adım sesi mekânın zeminine göredir, sokakta asfalttır', async () => {
  const { adimSesi, ZEMIN } = await import('../src/ses/patronsoz'); const c = yeni(); ilerlet(c, 5); const s = S.goster(c, 0), ses = readdirSync(new URL('../assets/ses', import.meta.url));
  Object.assign(s.ben, { siper: 0, can: 100, yol: [4, 2, 5, 6, 0] }); expect(adimSesi(s)[0]).toBe('pvadasfalt'); s.ben.yol = [4, 2, 1.2, 6, 0]; expect(adimSesi(s)[0]).toBe('pvadhali'); s.ben.yol = [4, 0, 3, 4, 4]; expect(adimSesi(s)[0]).toBe('pvadmermer'); expect(adimSesi(s, true)).toBe(null); s.ben.yol = [9, 3, 5, 6, 0]; expect(adimSesi(s, false, true)[0]).toBe('pvadsu'); s.ben.siper = 1; expect(adimSesi(s)).toBe(null);
  expect(ZEMIN.length).toBe(BINA.length); [...ZEMIN.flat(), 'asfalt', 'enkaz'].forEach((z) => expect(ses.includes(`pvad${z}.wav`)).toBe(true));
});
test('her olayın sesi ses tarifinde vardır', async () => {
  const l = new Set((await Bun.file(new URL('../araclar/stable-audio/patron.txt', import.meta.url)).text()).split('\n').map((x) => x.replace('#gerçek ', '')).filter((x) => x && x[0] !== '#').map((x) => x.split('|')[0])); Object.keys(DUYURU).forEach((kod) => { if (kod === 'ates') return; const a = olaySesi({ kod, p: {} }); if (a) expect(l.has(a)).toBe(true); }); Object.keys(SILAH).forEach((s) => expect(l.has(`pv${s}`)).toBe(true)); expect(l.has('pvsarjoruzun')).toBe(true); expect(Object.keys(ESYA).length).toBe(10);
});
test('botlarla masa başından sonuna oynanır, taraflar her oyunda değişir', () => {
  for (const n of [2, 4, 6]) { const m = yeniMasa({ id: 'x', oyun: 'patron', kuran: 'a0', tohum: n * 97, ayar: {} }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `a${i}`, bot: true, zorluk: 1 })); const mf = []; for (let o = 0; o < 2; o++) { baslat(m); mf.push(m.d.mafya); let c = 0; while (!m.d.c && c++ < 40) botHamlesi(m); expect(m.d.c).toBeTruthy(); m.d.c.U[mf[o]].can = 1; m.durum = 'bitti'; } expect(mf[0]).toBe(1 - mf[1]); }
});
test('sunucu: seçimler aynı anda yapılır, baskın canlı yürür, dokunuş işler, kopanın yerine bot oynar', async () => {
  let n = 77, no = 0, an = 1e6; const isler = new Map(), giden = [], s = new SunucuCekirdegi({ kopmaBekle: 45, turArasi: 10, ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, tur, veri) => giden.push({ o, tur, veri: JSON.parse(JSON.stringify(veri ?? null)) }), rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(8, '0'), simdi: () => an, sonra: (f, ms) => { const i = ++no; isler.set(i, { f, an: an + Math.max(0, ms) }); return i; }, iptal: (i) => isler.delete(i) });
  const i = s.istek.bind(s), gec = (ms) => { const son = an + ms; for (let k = 0; k < 1e5; k++) { let e = null; for (const [q, x] of isler) if (x.an <= son && (!e || x.an < e[1].an)) e = [q, x]; if (!e) break; isler.delete(e[0]); an = Math.max(an, e[1].an); e[1].f(); } an = son; };
  for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar']]) iyi(await i(o, 'kayit', { ad, parola: 'gizli12' })); const m = iyi(await i('a', 'masaKur', { oyun: 'patron' })); iyi(await i('b', 'katil', { id: m.id })); iyi(await i('a', 'baslat')); const M = s.masalar[m.id];
  iyi(await i('b', 'hamle', { h: { k: 'hazir' } })); expect(M.d.asama).toBe('sec'); iyi(await i('a', 'hamle', { h: { k: 'hazir' } })); expect(M.d.asama).toBe('baskin'); giden.length = 0; gec(5000); const l = giden.filter((x) => x.tur === 'canli' && x.o === 'a'); expect(l.length).toBeGreaterThan(15); const ek = M.d.mafya === 0 ? 'b' : 'a'; expect(iyi(await i(ek, 'canli', { g: { k: 'git', b: 0, a: 0 } })).oldu).toBe(true); gec(11000); const u = M.d.c.U.find((x) => x.w === 'e'); expect(u.b).toBe(0);
  gec(620000); expect(M.durum).toBe('bitti'); expect(M.sonuc.siralama.length).toBe(2);
}, 60000);
