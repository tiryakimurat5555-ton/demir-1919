// Kıyı Hakimiyeti: eşzamanlı tur, üretim ve yemek, keşif, sefer, işgal, teklif, gizlilik ve bilgisayar maçları
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, izleyiciGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { ADA, BAZALT, BINA, BIRIM, DENGE, ESYA, KATMAN, KIYI, KOTU, KULTUR, OZEL } from '../src/oyunlar/kiyiveri';
import { readFileSync } from 'fs';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { adimlar, operasyonAl, raporKutusu } from '../src/ses/rapor';
import { sesBul } from '../src/ses/tema';
const O = oyunBul('kiyi'), l = (m, k) => O.hamleler(m.d, k, baglam(m)), yap = (m, k, ...h) => h.forEach((x) => { const e = hamleYap(m, k, x); if (e) throw new Error(JSON.stringify(x) + e); }), bitir = (m) => m.d.s.forEach((s, k) => { if (m.durum === 'oynaniyor' && O.eszaman(m.d, k)) yap(m, k, { k: 'bitir' }); });
const kur = (n = 2, ayar = {}, tohum = 5) => { const m = yeniMasa({ id: 'x', oyun: 'kiyi', kuran: 'a', ayar, tohum }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `Oyuncu${i}`, h: `o${i}` })); expect(baslat(m)).toBeFalsy(); m.d.kosul = 1; return m; };
const zengin = (m, k, g = {}) => { const s = m.d.s[k]; ['o', 't', 'e', 'm', 's0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'].forEach((a) => { s.dep[a] = 60; }); Object.assign(s, { cag: 4, ap: 40, ...g }); return s; };
const sozler = (m, k) => m.olaylar.map((x) => (x.ozel && x.ozel[k]) || x.m).filter(Boolean).join('\n');
test('veriler tam', () => { expect([ADA.length, BINA.length, OZEL.length, BIRIM.length, KIYI.length, ESYA.length, DENGE.length, KOTU.length, KULTUR.length]).toEqual([10, 8, 30, 30, 20, 14, 20, 20, 30]); KATMAN.forEach((x) => { expect(x.length).toBe(5); expect(x.map((y) => y.es)).toEqual([...x.map((y) => y.es)].sort((a, b) => a - b)); }); });
test('herkes aynı anda oynar, gece herkes bitirince olur, hamle sayacı kişiye özeldir', () => {
  const m = kur(3), g0 = masaGorunumu(m, 2); expect(g0.sira).toBe(2); expect(masaGorunumu(m, 0).sira).toBe(0); yap(m, 2, { k: 'topla', a: 'o' }); expect(masaGorunumu(m, 0).hamleNo).toBe(masaGorunumu(kur(3), 0).hamleNo); expect(masaGorunumu(m, 2).hamleNo).toBe(g0.hamleNo + 1);
  yap(m, 2, { k: 'bitir' }); expect(hamleYap(m, 2, { k: 'topla', a: 'o' })).toBeTruthy(); expect(masaGorunumu(m, 2).sira).not.toBe(2); yap(m, 0, { k: 'bitir' }); expect(m.d.tur).toBe(1); yap(m, 1, { k: 'bitir' }); expect(m.d.tur).toBe(2); expect(masaGorunumu(m, 2).sira).toBe(2);
});
test('üretim, yemek ve açlık', () => {
  const m = kur(2); m.d.s.forEach((s) => { s.t = 0; }); m.d.ada.forEach((a) => { if (a.ev.length) a.t = 0; }); const s = m.d.s[0]; yap(m, 0, { k: 'is', i: 0 }); expect(s.is.reduce((a, b) => a + b)).toBe(3); s.is = [1, 1, 1]; bitir(m); expect([s.dep.o, s.dep.t, s.dep.e]).toEqual([2, 2, 2]); // ilk gece yemek yok
  s.is = [3, 0, 0]; s.dep.e = 0; m.d.olay = -1; bitir(m); expect(s.dep.o).toBe(8); expect(s.ap).toBe(2); expect(sozler(m, 0)).toContain('aç kaldı');
});
test('bina, çağ ve puan', () => {
  const m = kur(2), s = zengin(m, 0, { cag: 1, ap: 9 }); s.t = 3; expect(l(m, 0).some((h) => h.k === 'bina' && h.i === 5)).toBe(false); yap(m, 0, { k: 'bina', i: 1 }, { k: 'cag', y: 1 }, { k: 'bina', i: 7 }); expect(s.puan).toBe(16); expect(s.sur).toBe(35); expect(l(m, 0).some((h) => h.k === 'bina' && h.i === 5)).toBe(true); yap(m, 0, { k: 'cag', y: 0 }); expect(s.cag).toBe(3);
});
test('keşif: ganimet geceye dek sırtta, lider düşünce kaybolur', () => {
  const m = kur(2), s = m.d.s[0]; s.imza = [9]; s.can = 1; s.lsv = 3; const t = s.t; yap(m, 0, { k: 'kesif', a: t, kt: 0 }); expect(s.kat[t]).toBe(1); while (s.soru) yap(m, 0, { k: 'cevap', v: 0 }); if (s.can > 0) { expect(Object.values(s.canta).reduce((a, b) => a + b, 0)).toBeGreaterThan(0); bitir(m); expect(s.canta).toEqual({}); } else expect(s.canta).toEqual({});
  for (let i = 0; i < 300; i++) { const q = kur(2, {}, 100 + i), x = q.d.s[0]; x.can = 2; x.t === 6 || yap(q, 0, { k: 'kesif', a: x.t, kt: 0 }); if (x.can === 0) { expect(x.canta).toEqual({}); expect(x.soru).toBe(null); bitir(q); bitir(q); expect(x.can).toBeGreaterThan(0); return; } } throw new Error('lider hiç düşmedi');
});
test('boş ada ve Bazalt Hisarı çıkarmayla alınır, muhafız güçlüyse alınmaz', () => {
  const m = kur(2), s = zengin(m, 0); m.d.olay = -1; const h = m.d.ada.findIndex((a) => a.t === BAZALT); s.yol[3] = 0; s.bina[5] = 3; s.ord = { [s.t * 3]: 1 }; s.gemi[3] = 1; yap(m, 0, { k: 'sefer', h, l: 0, y: 0 }); bitir(m); expect(m.d.ada[h].sahip).toBe(-1);
  s.ord = { [s.t * 3 + 2]: 6 }; s.gemi[3] = 1; s.ap = 5; m.d.olay = -1; const p = s.puan; yap(m, 0, { k: 'sefer', h, l: 0, y: 0 }); bitir(m); expect(m.d.ada[h].sahip).toBe(0); expect(s.puan - p).toBeGreaterThanOrEqual(23); expect(s.dep.s9).toBeGreaterThanOrEqual(1); expect(s.imza).toContain(9); expect(l(m, 0).some((x) => x.k === 'kesif' && x.a === BAZALT)).toBe(true);
});
test('köye baskın: önce sur ve yağma, sonra ocak düşer; tek adalı oyuncu elenir ve oyun fetihle biter', () => {
  const m = kur(2), s = zengin(m, 0), y = m.d.s[1]; y.dep = { o: 20, t: 20, e: 20, m: 0 }; y.sur = 20; y.bina[7] = 1; y.t = 3; m.d.ada[y.ev].t = 3; s.yol[3] = 0; s.bina[5] = 3; s.sema = [2];
  s.ord = { 2: 2 }; s.gemi[3] = 1; m.d.olay = -1; yap(m, 0, { k: 'sefer', h: y.ev, l: 1, y: 0 }); bitir(m); expect(y.sur).toBeLessThan(20); expect(y.elendi).toBeUndefined(); expect(s.yolda).toBe(0); expect(y.ocak).toBeGreaterThan(0);
  for (let i = 0; i < 6 && m.durum === 'oynaniyor'; i++) { s.ord = { 2: 9 }; s.gemi[3] = 1; s.ap = 5; s.can = 30; s.soru = null; m.d.olay = -1; yap(m, 0, { k: 'sefer', h: y.ev, l: 0, y: 0 }); bitir(m); } expect(m.durum).toBe('bitti'); expect(m.d.neden).toBe('Fetih'); expect(m.sonuc.siralama[0].k).toBe(0); expect(y.elendi).toBe(1);
});
test('kolonisi olan oyuncu ocağı düşünce oraya çekilir; takımda destekçi olur', () => {
  const m = kur(3), s = zengin(m, 0), y = m.d.s[1], bos = m.d.ada.findIndex((a) => a.sahip < 0 && a.t !== BAZALT); m.d.ada[bos].sahip = 1; m.d.ada[bos].kar = 12; y.ocak = 3; s.ord = { 2: 9 }; s.gemi[3] = 1; s.sema = [2]; m.d.olay = -1; const eski = y.ev; yap(m, 0, { k: 'sefer', h: eski, l: 0, y: 0 }); bitir(m); expect(y.elendi).toBeUndefined(); expect(y.ev).toBe(bos); expect(m.d.ada[eski].sahip).toBe(0);
  const q = kur(4, { es: 'takim' }), a = zengin(q, 0), b = q.d.s[1]; expect(q.d.s[0].ev).toBe(q.d.s[2].ev); expect(q.d.hedef).toBe(250); b.ocak = 2; q.d.s[3].ocak = 50; a.ord = { 2: 3 }; a.gemi[3] = 1; a.sema = [2]; q.d.olay = -1; yap(q, 0, { k: 'sefer', h: b.ev, l: 0, y: 0 }); bitir(q); expect(b.destek).toBe(1); expect(q.d.s[3].destek).toBeUndefined(); expect(l(q, 1).some((h) => h.k === 'topla')).toBe(true); expect(l(q, 1).some((h) => h.k === 'bina')).toBe(false); const once = q.d.s[3].dep.o; yap(q, 1, { k: 'topla', a: 'o' }); q.d.s[3].is = [0, 0, q.d.s[3].koylu]; q.d.olay = -1; q.d.s[3].oz = {}; bitir(q); expect(q.d.s[3].dep.o).toBeGreaterThanOrEqual(once + 2); expect(b.dep.o).toBe(0);
});
test('takas: teklif gece gider, kabul edilince iki taraf puan alır; reddedilince mal döner', () => {
  const m = kur(2), s = zengin(m, 0), y = m.d.s[1]; s.gemi[0] = 1; y.dep.t = 5; m.d.olay = -1; yap(m, 0, { k: 'takas', h: 1, v: 's0', n: 2 }); expect(masaGorunumu(m, 0).g.durum).toContain('Ne istiyorsun'); yap(m, 0, { k: 'cevap', v: { a: 't', n: 3 } }); expect(s.dep.s0).toBe(58); expect(y.gelen.length).toBe(0); bitir(m); expect(y.gelen.length).toBe(1); const p = [s.puan, y.puan], t = y.dep.t, c = y.dep.s0 || 0; yap(m, 1, { k: 'yanit', i: 0, v: 1 }); expect(y.dep.t).toBe(t - 3); expect(y.dep.s0).toBe(c + 2); expect(s.puan).toBeGreaterThanOrEqual(p[0] + 3); expect(y.puan).toBeGreaterThanOrEqual(p[1] + 3); expect(s.gemi[0]).toBe(1);
  s.ap = 5; const k = s.dep.s1; yap(m, 0, { k: 'takas', h: 1, v: 's1', n: 1 }, { k: 'cevap', v: { a: 'o', n: 1 } }); bitir(m); yap(m, 1, { k: 'yanit', i: 0, v: 0 }); expect(s.dep.s1).toBeGreaterThanOrEqual(k);
});
test('antlaşmayı bozan ceza görür', () => { const m = kur(2), s = zengin(m, 0), y = m.d.s[1]; s.puan = 30; m.d.pakt = [{ a: 0, b: 1, son: 9 }]; s.ord = { 0: 1 }; s.gemi[3] = 1; yap(m, 0, { k: 'sefer', h: y.ev, l: 0, y: 0 }); expect(s.puan).toBe(20); expect(m.d.pakt).toEqual([]); expect(l(m, 0).some((h) => h.k === 'pazar')).toBe(false); expect(sozler(m, 1)).toContain('antlaşmayı bozdu'); });
test('dikilitaş: üçüncü aşama bir gece daha korununca kazandırır', () => { const m = kur(2), s = zengin(m, 0); s.dep.s9 = 6; m.d.olay = -1; yap(m, 0, { k: 'dikili' }, { k: 'dikili' }); expect(m.d.efs.i).toBe(2); yap(m, 0, { k: 'dikili' }); m.d.efs = null; bitir(m); expect(m.durum).toBe('oynaniyor'); bitir(m); expect(m.durum).toBe('bitti'); expect(m.d.neden).toBe('Dikilitaş'); });
test('gizlilik: rakibin kaynağı, ordusu ve planı görünümde yoktur', () => {
  const m = kur(3, {}, 11), s = zengin(m, 0); s.dep.o = 7771; s.sur = 8883; s.ord = { [s.t * 3]: 6664 }; s.gemi[3] = 1; const bos = m.d.ada.findIndex((a) => a.sahip < 0); yap(m, 0, { k: 'sefer', h: bos, l: 1, y: 0 }); const w = JSON.stringify(masaGorunumu(m, 1)); ['7771', '8883', '6664', 'yolunda'].forEach((x) => expect(w).not.toContain(x)); const z = JSON.stringify(izleyiciGorunumu(m)); ['7771', '8883', '6664', 'yolunda'].forEach((x) => expect(z).not.toContain(x));
  expect(masaGorunumu(m, 0).g.bolgeler.find((b) => b.tur === 'kiyi').sefer.length).toBe(1); expect(masaGorunumu(m, 1).g.bolgeler.find((b) => b.tur === 'kiyi').sefer.length).toBe(0);
});
test('sahte hamle kabul edilmez', () => { const m = kur(2); [{ k: 'bina', i: 99 }, { k: 'topla', a: 's9' }, { k: 'sefer', h: 0, l: 1, y: 0 }, { k: 'cevap', v: 1 }, { k: 'bot', x: 1 }, { k: '__proto__' }, { k: 'dikili' }].forEach((h) => expect(hamleYap(m, 0, h)).toBeTruthy()); });
test('bilgisayar maçları biter, değerler sağlam, ekrandaki her hamle geçerli', () => {
  for (const [n, ayar, t] of [[2, {}, 1], [3, { ada: '10', sinir: '30', hedef: '200' }, 2], [4, { es: 'takim' }, 3], [6, {}, 4], [6, { es: 'takim', sinir: '20' }, 5], [5, { hedef: '120' }, 6]]) {
    const m = yeniMasa({ id: 'x', oyun: 'kiyi', kuran: 'a', ayar, tohum: t * 37 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `O${i}`, bot: true, zorluk: i % 3 })); baslat(m); let c = 0;
    while (m.durum === 'oynaniyor' && c++ < 400) {
      if (c % 7 === 0) for (let k = 0; k < n; k++) { const g = masaGorunumu(m, k).g, L = l(m, k).map((h) => JSON.stringify(h)), gez = (x) => { if (!x) return; if (Array.isArray(x)) return x.forEach(gez); if (x.h) expect(L).toContain(JSON.stringify(x.h)); if (x.secenek) { expect(x.secenek.length).toBeGreaterThan(0); gez(x.secenek); } }; g.bolgeler.forEach((b) => gez(b.ogeler)); gez(g.eylemler); expect(JSON.stringify(g)).not.toMatch(/undefined|NaN|\{v\}|\/ /); }
      botHamlesi(m); expect(m.botHatasi).toBeUndefined(); m.d.s.forEach((s) => { Object.values(s.dep).forEach((x) => { expect(x).toBeGreaterThanOrEqual(0); expect(Number.isInteger(x)).toBe(true); }); expect(s.is.reduce((a, b) => a + b, 0)).toBe(s.koylu); expect(s.sur).toBeGreaterThanOrEqual(0); expect(Object.values(s.ord).every((x) => x > 0)).toBe(true); });
    } expect(m.durum).toBe('bitti'); expect(sozler(m, 0)).not.toMatch(/undefined|NaN/);
  }
}, 60000);
// ---- sunucu: herkes aynı anda oynar
const sunucu = async (sure) => {
  const isler = []; let n = 0, an = 1e6; const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => ((n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++an) + 'abcdef'), simdi: () => an, sonra: (f, ms) => isler.push({ f, son: an + ms }), iptal: (i) => { if (i) isler[i - 1] = null; } });
  s.i = async (o, t, v) => { const y = await s.istek(o, t, v); expect(y.hata).toBe(undefined); return y.veri; }; s.ilerle = (ms) => { const hedef = an + ms; for (;;) { let k = -1; isler.forEach((x, i) => { if (x && x.son <= hedef && (k < 0 || x.son < isler[k].son)) k = i; }); if (k < 0) break; const x = isler[k]; isler[k] = null; an = Math.max(an, x.son); x.f(); } an = hedef; };
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) await s.i(o, 'kayit', { ad, parola: 'gizli12' }); const m = await s.i('a', 'masaKur', { oyun: 'kiyi' }); await s.i('b', 'katil', { id: m.id }); await s.i('a', 'botEkle'); s.masa = Object.values(s.masalar)[0]; if (sure) s.masa.sure = sure; await s.i('a', 'baslat'); return s;
};
test('sunucuda botlar beklemeden oynar, bir oyuncunun hamlesi öbürününkini geçersiz saymaz', async () => {
  const s = await sunucu(), m = s.masa, g = async (o) => s.i(o, 'masam'); const na = (await g('a')).hamleNo; await s.i('b', 'hamle', { h: { k: 'topla', a: 'o' }, no: (await g('b')).hamleNo }); s.ilerle(20000); expect(m.d.s[2].bitti).toBe(1); expect((await g('a')).hamleNo).toBe(na); expect((await g('a')).sira).toBe(0); expect((await g('b')).sira).toBe(1);
  await s.i('a', 'hamle', { h: { k: 'topla', a: 't' }, no: na }); expect(m.d.s[0].ap).toBe(2); await s.i('a', 'hamle', { h: { k: 'topla', a: 't' }, no: na }); expect(m.d.s[0].ap).toBe(2); // çift dokunma
  for (const o of ['a', 'b']) await s.i(o, 'hamle', { h: { k: 'bitir' }, no: (await g(o)).hamleNo }); expect(m.d.tur).toBe(2);
});
test('süre: insanın süresi yalnız kendi hamlesiyle yenilenir, dolunca yerine bot oynar', async () => {
  const s = await sunucu(60), m = s.masa, g = async (o) => s.i(o, 'masam'); s.ilerle(10000); expect(m.d.s[2].bitti).toBe(1); s.ilerle(30000); await s.i('b', 'hamle', { h: { k: 'topla', a: 'o' }, no: (await g('b')).hamleNo }); const a = (await g('a')).sonAn, b = (await g('b')).sonAn; expect(b - a).toBeGreaterThan(35000); s.ilerle(25000); expect(m.d.s[0].bitti).toBe(1); expect(m.d.s[1].bitti).toBe(0); expect((await g('a')).sonAn).toBe(0); s.ilerle(40000); expect(m.d.tur).toBe(2); expect((await g('a')).sonAn).toBeGreaterThan(0);
});
test('gece raporu: her adımın sesi vardır, hiçbir söz dışarıda kalmaz', () => {
  const var_ = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1])); let n = 0; const eksik = new Set();
  for (let t = 1; t <= 8; t++) { const m = yeniMasa({ id: 'x', oyun: 'kiyi', kuran: 'a', ayar: {}, tohum: t * 13 }); m.koltuklar = [0, 1, 2].map((i) => ({ ad: `O${i}`, bot: true, zorluk: 1 })); baslat(m); let no = m.no; while (m.durum === 'oynaniyor') { botHamlesi(m); masaGorunumu(m, 0).olaylar.filter((x) => x.no > no).forEach((x) => { const a = sesBul(x.ses, 'kiyi:a3', x.m); if (!var_.has(a)) eksik.add(a); }); const l = operasyonAl(masaGorunumu(m, 0).olaylar, no); no = m.no; if (!l) continue; n++; const a = adimlar(l, 'kiyi'), hepsi = a.map((x) => x.m).join(' '); l.forEach((x) => expect(hepsi).toContain(x.m)); expect(l[0].m).toMatch(/^\d+\. gece\./); } }
  expect(n).toBeGreaterThan(80); expect([...eksik]).toEqual([]); expect(raporKutusu([], 'kiyi').bolgeler[0].ogeler[0].e).toBe('Henüz gece olmadı');
});
