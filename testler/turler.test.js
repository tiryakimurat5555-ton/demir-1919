// 8.0: gerçek kurallar ve oyun türleri
import { test, expect } from 'bun:test';
import { oyunBul, OYUNLAR } from '../src/oyunlar';
import { yeniMasa, baslat, hamleYap, baglam, masaGorunumu } from '../src/cekirdek/masa';
import { hamleler, hamleYap as st } from '../src/oyunlar/satranc';
import { damaHamleleri } from '../src/oyunlar/dama';
import { alimlar, primiera, napola } from '../src/oyunlar/scopa';
import { zarPuani, parcalar } from '../src/oyunlar/acgozlu';
import { ucToplami } from '../src/oyunlar/domino';
import { elPuani } from '../src/oyunlar/binkm';
import { dagit } from '../src/oyunlar/mangala';
import { sonuclar } from '../src/oyunlar/doksandokuz';
import { kart } from '../src/cekirdek/kartlar';
const masa = (oyun, n, ayar = {}, d) => { const m = yeniMasa({ id: 'x', oyun, kuran: 'a', ayar, tohum: 5 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: 'ABCDEF'[i], bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); Object.assign(m.d, d); return m; };
const yap = (m, k, h) => expect(hamleYap(m, k, h)).toBe('');
const l = (m, k) => oyunBul(m.oyun).hamleler(m.d, k, baglam(m));

test('her seçeneğin varsayılanı listede, çeşitler ad ve metinden oluşur', () => {
  for (const o of OYUNLAR) { for (const a of o.ayarlar) expect(a.secenekler.some((x) => x[0] === a.v)).toBe(true); for (const c of o.cesitler || []) { expect(c.length).toBe(2); expect(c[1].endsWith('.')).toBe(true); } }
});
test('Chess960 hamle sayıları bilinen değerlerle aynı', () => {
  const H = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 };
  const fen = (s, k) => { const t = []; for (const c of s.replace(/\//g, '')) if (+c) t.push(...Array(+c).fill(0)); else t.push(c === c.toLowerCase() ? -H[c] : H[c.toLowerCase()]); return { t, renk: 1, rok: [1, 1, 1, 1], ep: -1, yarim: 0, f: { s: t.indexOf(6) & 7, k } }; };
  const say = (o, d) => { const x = hamleler(o); return d === 1 ? x.length : x.reduce((a, h) => a + say(st(o, h), d - 1), 0); };
  const a = fen('bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR', [7, 5]); expect([1, 2, 3].map((d) => say(a, d))).toEqual([21, 528, 12189]);
  const b = fen('2nnrbkr/p1qppppp/8/1ppb4/6PP/3PP3/PPP2P2/BQNNRBKR', [7, 4]); expect([1, 2, 3].map((d) => say(b, d))).toEqual([21, 807, 18002]);
}, 60000);
test('İngiliz ve Rus daması hamle sayıları bilinen değerlerle aynı', () => {
  const o = oyunBul('dama'), say = (m, k, d) => { const x = l(m, k).filter((h) => h.k === 'oyna'); if (d === 1) return x.length; return x.reduce((a, h) => { const y = JSON.parse(JSON.stringify(m)); y.d.sira = k; hamleYap(y, k, h); return a + (y.durum === 'oynaniyor' ? say(y, 1 - k, d - 1) : 0); }, 0); };
  expect(o.id).toBe('dama');
  expect([1, 2, 3, 4, 5].map((d) => say(masa('dama', 2, { tur: 'ingiliz' }, { sira: 0 }), 0, d))).toEqual([7, 49, 302, 1469, 7361]);
  expect([1, 2, 3, 4, 5].map((d) => say(masa('dama', 2, { tur: 'rus' }, { sira: 0 }), 0, d))).toEqual([7, 49, 302, 1469, 7482]);
}, 60000);
test('Satranç: üçüncü şah ve tepe kazandırır', () => {
  const m = masa('satranc', 2, { tur: 'uc', renk: 'beyaz' }); m.d.sah = [2, 0]; const t = Array(64).fill(0); t[60] = 6; t[4] = -6; t[56] = 4; t[11] = -1; t[12] = -1; t[13] = -1; m.d.o = { ...m.d.o, t, rok: [0, 0, 0, 0] }; yap(m, 0, { k: 'oyna', a: 56, b: 0 }); expect(m.sonuc.siralama[0].k).toBe(0);
  const q = masa('satranc', 2, { tur: 'tepe', renk: 'beyaz' }), u = Array(64).fill(0); u[43] = 6; u[4] = -6; q.d.o = { ...q.d.o, t: u, rok: [0, 0, 0, 0] }; yap(q, 0, { k: 'oyna', a: 43, b: 35 }); expect(q.sonuc.siralama[0].k).toBe(0);
});
test('Pişti: son kart ve vale ayarı, blöf', () => {
  const kur = (ayar, d) => masa('pisti', 2, ayar, { sira: 0, yer: [kart(0, 5)], gizli: 0, pisti: [0, 0], ...d });
  let m = kur({}, { deste: [], eller: [[kart(1, 5)], []], toplanan: [[], []] }); yap(m, 0, { k: 'at', c: kart(1, 5) }); expect(m.olaylar.some((x) => /pişti yaptı/.test(x.m))).toBe(false);
  m = kur({}, { eller: [[kart(1, 5), 0], [1]] }); yap(m, 0, { k: 'at', c: kart(1, 5) }); expect(m.d.pisti).toEqual([10, 0]);
  m = kur({ vale: '0' }, { yer: [kart(0, 11)], eller: [[kart(1, 11), 0], [1]] }); yap(m, 0, { k: 'at', c: kart(1, 11) }); expect(m.d.pisti).toEqual([0, 0]); expect(m.d.yer).toEqual([]);
  for (const [c, yanit, puan, yer] of [[kart(1, 5), 'inanma', [20, 0], 0], [kart(1, 6), 'inanma', [0, 20], 2], [kart(1, 6), 'inan', [10, 0], 0]]) { m = kur({ tur: 'blof' }, { eller: [[c, 0], [1]] }); yap(m, 0, { k: 'kapali', c }); expect(JSON.stringify(masaGorunumu(m, 1).g)).not.toContain(`"s":1,"d":${(c % 13) + 1}`); yap(m, 1, { k: yanit }); expect(m.d.pisti).toEqual(puan); expect(m.d.yer.length).toBe(yer); expect(m.d.sira).toBe(1); }
});
test('Batak: koz maça ve gömmeli', () => {
  let m = masa('batak', 4, { tur: 'maca' }); expect(m.d.koz).toBe(3); expect(m.d.asama).toBe('soz');
  for (let i = 0; i < 4; i++) yap(m, m.d.sira, { k: 'soyle', s: 3 }); expect(m.d.asama).toBe('oyun');
  m = masa('batak', 3, { enaz: '7' }); expect(m.d.eller.map((e) => e.length)).toEqual([16, 16, 16]); expect(m.d.gomu.length).toBe(4); const k = m.d.sira; expect(l(m, k)[1].s).toBe(7); yap(m, k, { k: 'soyle', s: 16 });
  expect(m.d.asama).toBe('gom'); expect(m.d.eller[k].length).toBe(20); expect(hamleYap(m, k, { k: 'gom', sec: [1, 2] })).not.toBe(''); yap(m, k, { k: 'gom', sec: m.d.eller[k].slice(0, 4) }); expect(m.d.eller[k].length).toBe(16); expect(m.d.asama).toBe('koz');
});
test('Scopa: primiera, napola, as hepsini alır, eşli', () => {
  expect(primiera([kart(0, 7), kart(1, 7), kart(2, 6), kart(3, 1)])).toBe(76); expect(primiera([kart(0, 7), kart(1, 7), kart(2, 6)])).toBe(0);
  expect(napola([kart(1, 1), kart(1, 2)])).toBe(0); expect(napola([1, 2, 3, 4, 6].map((d) => kart(1, d)))).toBe(4);
  expect(alimlar([kart(0, 5), kart(1, 9)], kart(2, 1), false, true)).toEqual([[kart(0, 5), kart(1, 9)]]); expect(alimlar([kart(0, 5), kart(1, 1)], kart(2, 1), false, true)).toEqual([[kart(1, 1)]]); expect(alimlar([], kart(2, 1), false, true)).toEqual([]);
  expect(masa('scopa', 4, { es: 'evet' }).d.puan.length).toBe(2);
});
test('Klasik 99', () => { expect(sonuclar(kart(0, 13), 40, true)).toEqual([[99, 0]]); expect(sonuclar(kart(0, 10), 40, true)).toEqual([[30, 0]]); expect(sonuclar(kart(0, 4), 40, true)).toEqual([[40, 0]]); });
test('Blöf: değeri açan seçer, herkes pas derse yer kapanır', () => {
  const m = masa('blof', 3, { tur: 'serbest' }), k = m.d.sira, d = m.d; yap(m, k, { k: 'deger', d: 7 }); yap(m, k, { k: 'at', sec: [d.eller[k][0]] }); expect(d.sirali).toBe(7);
  yap(m, d.sira, { k: 'pas' }); yap(m, d.sira, { k: 'pas' }); expect(d.sira).toBe(k); expect(d.yer.length).toBe(0); expect(d.sirali).toBe(0);
});
test('Uno: artı 4 itirazı, yedi ve sıfır, oynayana kadar çekme', () => {
  const c = (r, d, id) => ({ r, d, id });
  for (const [kirmizi, beklenen, sira] of [[true, [5, 1], 1], [false, [1, 7], 0]]) {
    const m = masa('renk', 2, {}, { sira: 0, renk: 0, atilan: [c(0, 3, 900)], eller: [[c(4, '+4', 901), c(kirmizi ? 0 : 1, 5, 902)], [c(2, 1, 903)]] });
    yap(m, 0, { k: 'at', c: 901, r: 2 }); expect(m.d.sira).toBe(1); expect(l(m, 1).some((h) => h.k === 'at')).toBe(false); yap(m, 1, { k: 'itiraz' }); expect(m.d.eller.map((e) => e.length)).toEqual(beklenen); expect(m.d.sira).toBe(sira);
  }
  let m = masa('renk', 3, { yedi: 'evet' }, { sira: 0, renk: 0, yon: 1, atilan: [c(0, 3, 900)], eller: [[c(0, 7, 901), c(1, 5, 902)], [c(2, 1, 903), c(2, 2, 904), c(2, 3, 905)], [c(3, 1, 906)]] }); yap(m, 0, { k: 'at', c: 901, kime: 2 }); expect(m.d.eller[0][0].id).toBe(906); expect(m.d.eller[2][0].id).toBe(902);
  m = masa('renk', 3, { yedi: 'evet' }, { sira: 0, renk: 0, yon: 1, atilan: [c(0, 3, 900)], eller: [[c(0, 0, 901), c(1, 5, 902)], [c(2, 1, 903), c(2, 2, 904)], [c(3, 1, 906)]] }); yap(m, 0, { k: 'at', c: 901 }); expect(m.d.eller.map((e) => e[0].id)).toEqual([906, 902, 903]);
  m = masa('renk', 2, { cek: 'oynat' }, { sira: 0, renk: 0, atilan: [c(0, 3, 900)], eller: [[c(1, 5, 902)], [c(2, 1, 903)]] }); m.d.deste.push(c(0, 9, 950), c(1, 8, 951), c(2, 8, 952)); yap(m, 0, { k: 'cek' }); expect(m.d.eller[0].length).toBe(4); expect(l(m, 0)).toEqual([{ k: 'at', c: 950 }]);
});
test('Bin Mil: el puanı, uzatma ve eşli', () => {
  const o = (x) => ({ km: 0, koruma: [], iki: 0, aninda: 0, ...x });
  expect(elPuani({ deste: [1], o: [o({ km: 700, koruma: ['pl'], aninda: 1 }), o()] }, 0, 0).p).toBe(700 + 100 + 300 + 400 + 300 + 500);
  expect(elPuani({ deste: [], uzatan: 0, o: [o({ km: 1000, koruma: ['pl', 'dp', 'us', 'on'], iki: 1 }), o({ km: 25 })] }, 0, 0).p).toBe(1000 + 400 + 300 + 400 + 300 + 200);
  const m = masa('binkm', 2, { oyun: 'puan', yol: '700' }, { sira: 0 }); Object.assign(m.d.o[0], { km: 600, yesil: true }); m.d.eller[0] = [{ id: 900, t: 100 }]; yap(m, 0, { k: 'oyna', c: 900 }); expect(m.d.asama).toBe('uzat'); yap(m, 0, { k: 'uzat' }); expect(m.d.yol).toBe(1000); expect(m.d.sira).toBe(1);
  expect(masa('binkm', 4, { es: 'evet' }).d.o.length).toBe(2);
});
test('Exploding Kittens: deste, saldırıda kalan turlar', () => {
  const say = (n, a) => { const d = masa('barut', n, a).d, t = [...d.deste, ...d.eller.flat()]; return [t.length, t.filter((c) => c.t === 'su').length, t.filter((c) => c.t === 'fici').length]; };
  expect(say(4, {})).toEqual([46 + 6 + 3, 6, 3]); expect(say(2, {})).toEqual([46 + 4 + 1, 4, 1]); expect(say(5, {})).toEqual([46 + 6 + 4, 6, 4]);
  const m = masa('barut', 3, {}, { sira: 0, hak: 1, saldiri: true, eller: [[{ id: 900, t: 'saldir' }], [{ id: 901, t: 'k1' }], [{ id: 902, t: 'k1' }]] }); yap(m, 0, { k: 'oyna', t: 'saldir' }); expect(m.d.hak).toBe(3);
});
test('Okey: gösterge, renkli bitiş, eşli', () => {
  let m = masa('okey', 4, {}); let d = m.d, k = d.sira; const es = d.gosterge ^ 1; d.eller.forEach((e) => { const i = e.indexOf(es); if (i >= 0) e[i] = 105; }); d.eller[k][0] = es; yap(m, k, { k: 'goster' }); expect(d.puan.reduce((a, x) => a + x)).toBe(37); expect(l(m, k).some((h) => h.k === 'goster')).toBe(false);
  // Hepsi sarı: 1-7 ve 8-13 ile 1
  m = masa('okey', 4, { renkli: 'evet', es: 'evet', gosterge: 'hayir' }); d = m.d; d.sira = 0; d.ok = 51; d.eller[0] = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 1, 60]; yap(m, 0, { k: 'bitir', c: 60 }); expect(d.puan).toEqual([10, 6, 10, 6]);
});
test('Kalah: ilk taş kuyuda kalmaz, kalanlar sahibinin', () => {
  expect(dagit([4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0], 0, 2, true)).toMatchObject({ tekrar: true, t: [4, 4, 0, 5, 5, 5, 1, 4, 4, 4, 4, 4, 4, 0] });
  expect(dagit([0, 0, 0, 0, 0, 1, 10, 0, 3, 0, 0, 0, 0, 5], 0, 5, true).t).toEqual([0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 8]);
});
test('Domino: uç toplamı, ilk çift, depoda iki taş kalır', () => {
  expect(ucToplami([[5, 5]])).toBe(10); expect(ucToplami([[5, 5], [5, 0]])).toBe(10); expect(ucToplami([[3, 1], [1, 2]])).toBe(5);
  const m = masa('domino', 2, {}); expect(l(m, m.d.sira).length).toBe(1);
  Object.assign(m.d, { sira: 0, zincir: [[6, 6]], eller: [[[1, 2]], [[0, 3]]], depo: [[1, 1], [1, 3]] }); expect(l(m, 0)).toEqual([{ k: 'pas' }]);
});
test('Tavla: evinde vur kaç yok, Gülbahar ve Hapis', () => {
  const T = (o) => { const t = Array(24).fill(0); for (const i in o) t[i] = o[i]; return t; };
  let m = masa('tavla', 2, {}, { sira: 0, asama: 'oyna', zar: [2, 1], t: T({ 7: 1, 5: -1, 20: 1, 23: -2 }) }); m.d.sira = 0; yap(m, 0, { k: 'oyna', a: 8, z: 2 }); expect(m.d.kirik).toEqual([0, 1]); expect(l(m, 0).some((h) => h.a === 6)).toBe(false); expect(l(m, 0).some((h) => h.a === 21)).toBe(true);
  m = masa('tavla', 2, { vurkac: 'serbest' }, { sira: 0, asama: 'oyna', zar: [2, 1], t: T({ 7: 1, 5: -1, 20: 1, 23: -2 }) }); yap(m, 0, { k: 'oyna', a: 8, z: 2 }); expect(l(m, 0).some((h) => h.a === 6)).toBe(true);
  m = masa('tavla', 2, { tur: 'gul' }); expect(m.d.t[23]).toBe(15); expect(m.d.t[11]).toBe(-15); Object.assign(m.d, { sira: 0, asama: 'oyna', zar: [6, 1], t: T({ 23: 15, 17: -1, 11: -14 }) }); expect(l(m, 0).every((h) => h.z === 1)).toBe(true);
  m = masa('tavla', 2, { tur: 'hapis' }, { sira: 0, asama: 'oyna', zar: [3, 1], t: T({ 23: 14, 12: 1, 9: -1, 0: -14 }) }); yap(m, 0, { k: 'oyna', a: 13, z: 3 }); expect(m.d.esir[9]).toBe(-1); expect(m.d.t[9]).toBe(1); expect(m.d.kirik).toEqual([0, 0]);
  Object.assign(m.d, { sira: 1, asama: 'oyna', zar: [3, 3] }); expect(l(m, 1).some((h) => h.a === 15)).toBe(false); // esir oynayamaz, üstü kapı
  Object.assign(m.d, { sira: 0, asama: 'oyna', zar: [1, 1] }); yap(m, 0, { k: 'oyna', a: 10, z: 1 }); expect(m.d.t[9]).toBe(-1); expect(m.d.esir[9]).toBe(0);
  m = masa('tavla', 2, { tur: 'hapis' }, { sira: 0, asama: 'oyna', zar: [2, 1], t: T({ 23: 14, 2: 1, 0: -1, 10: -14 }) }); yap(m, 0, { k: 'oyna', a: 3, z: 2 }); expect(m.sonuc.siralama[0]).toMatchObject({ k: 0, p: 2 });
});
test('Kızma Birader: çıkarma zorunlu, çıkış karesi boşalır, hedefte atlanmaz', () => {
  const m = masa('kizma', 2, {}, { sira: 0, asama: 'sec', zar: 6 }); m.d.piyon[0] = [-1, 5, 41, 60 - 21]; expect(l(m, 0)).toEqual([{ k: 'oyna', p: 0 }]);
  Object.assign(m.d, { zar: 3 }); m.d.piyon[0] = [-1, 0, 20, 42]; expect(l(m, 0)).toEqual([{ k: 'oyna', p: 1 }]);
  Object.assign(m.d, { zar: 3 }); m.d.piyon[0] = [38, 40, 10, 43]; expect(l(m, 0).map((h) => h.p)).toEqual([2]);
});
test('Yalancı Zar: Perudo ve tam', () => {
  const m = masa('yalanci', 3, { tur: 'perudo', tam: 'evet' }, { sira: 0 }); expect(l(m, 0).some((h) => h.s === 1)).toBe(false); yap(m, 0, { k: 'soyle', a: 5, s: 4 });
  const x = l(m, 1).filter((h) => h.k === 'soyle'); expect(Math.min(...x.filter((h) => h.s === 1).map((h) => h.a))).toBe(3); yap(m, 1, { k: 'soyle', a: 3, s: 1 }); expect(Math.min(...l(m, 2).filter((h) => h.s > 1).map((h) => h.a))).toBe(7);
  m.d.zarlar = [[1, 1, 3, 4, 5], [1, 2, 2, 2, 2], [6, 6, 6, 6]]; m.d.adet = [5, 5, 4]; yap(m, 2, { k: 'tam' }); expect(m.d.adet).toEqual([5, 5, 5]); expect(m.d.sira).toBe(2);
  const q = masa('yalanci', 3, { tur: 'perudo' }, { sira: 0, adet: [2, 5, 5], teklif: { a: 9, s: 5, k: 1 }, zarlar: [[2, 2], [5, 5, 5, 5, 5], [5, 5, 5, 5, 5]] }); yap(q, 0, { k: 'yalan' }); expect(q.d.adet[0]).toBe(1); expect(q.d.tekZar).toBe(true); expect(l(q, 0).some((h) => h.s === 1)).toBe(true);
});
test('Farkle sabit tablo', () => {
  expect(zarPuani([1, 1, 1], 'sabit')).toBe(300); expect(zarPuani([4, 4, 4, 4], 'sabit')).toBe(1000); expect(zarPuani([2, 2, 2, 5, 5, 5], 'sabit')).toBe(2500); expect(zarPuani([2, 2, 2, 2, 3, 3], 'sabit')).toBe(1500); expect(zarPuani([6, 6, 6, 6, 6, 6], 'sabit')).toBe(3000); expect(zarPuani([2, 2, 2, 5, 5, 5])).toBe(700);
  expect(parcalar([2, 2, 2, 5, 5, 5], 'sabit')[0]).toMatchObject({ p: 2500, e: 'İki üçlü' });
});
test('Connect 4: alttan çıkarma', () => {
  const t = Array(42).fill(0); t[35] = -1; [28, 36, 37, 38].forEach((i) => { t[i] = 1; }); // sütun 1: altta rakip, üstünde sen
  const m = masa('dorttas', 2, { tur: 'cikar' }, { t, sira: 1 }); yap(m, 1, { k: 'cikar', c: 0 }); expect(m.sonuc.siralama[0].k).toBe(0);
});
test('Amiral Battı: salvo ve kâğıt filosu', () => {
  const m = masa('amiral', 2, { tekrar: 'salvo', filo: 'kagit' }), g = m.d.gemi[0]; expect(g.map((x) => x.length)).toEqual([4, 3, 3, 2, 2, 2, 1, 1, 1, 1]);
  g.forEach((x, i) => g.forEach((y, j) => { if (i !== j) for (const a of x) for (const q of y) expect(Math.max(Math.abs(Math.floor(a / 10) - Math.floor(q / 10)), Math.abs(a % 10 - q % 10))).toBeGreaterThan(1); }));
  yap(m, 0, { k: 'hazir' }); yap(m, 1, { k: 'hazir' }); const k = m.d.sira; for (let i = 0; i < 10; i++) { expect(m.d.sira).toBe(k); yap(m, k, { k: 'at', c: i }); } expect(m.d.sira).toBe(1 - k);
});
test('Taş kâğıt makas türleri dengeli: her çiftin tek kazananı var', () => {
  for (const [cesit, T] of [['klasik', [0, 1, 2]], ['kuyu', [0, 1, 2, 5]], ['besli', [0, 1, 2, 3, 4]]]) for (const x of T) for (const y of T) if (x !== y) { const p = [[x, y], [y, x]].map(([a, c]) => { const m = masa('tkm', 2, { cesit, tur: '1' }); yap(m, 0, { k: 'sec', s: a }); yap(m, 1, { k: 'sec', s: c }); return m.sonuc.siralama[0].k; }); expect(p[0]).toBe(1 - p[1]); }
});
