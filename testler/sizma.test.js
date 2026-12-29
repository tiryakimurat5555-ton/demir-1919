// Sızma Hattı: kurallar, tepkimeler, karşı önlemler, gizli bilgi (belgeler/SIZMA-HATTI*.md)
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, izleyiciGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { DKART, KOMPLEKS, KOMUTAN, OLAY, SKART, TIM } from '../src/oyunlar/sizmaveri';
import { readFileSync } from 'fs';
const SES = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1]));
const O = oyunBul('sizma'), l = (m, k = m.d.sira) => O.hamleler(m.d, k, baglam(m)), yap = (m, k, ...h) => h.forEach((x) => { const e = hamleYap(m, k, x); if (e) throw new Error(JSON.stringify(x) + e); }), son = { k: 'kilitle' };
// 0 saldıran, 1 savunan; çekirdek 3B'de (7). Tim 1B'de (1) durur, elinde istenen kartlar vardır
function kur(sel = [], odalar = {}, a = {}, tim = 'sessiz', kom = 'gozetim', ayar = {}) {
  const m = yeniMasa({ id: 'x', oyun: 'sizma', kuran: 'a', ayar: { rol: 'kuran', set: '3', kaos: 'standart', ...ayar }, tohum: 5 }); m.koltuklar = [0, 1].map((i) => ({ ad: `Oyuncu${i}`, h: `o${i}` })); expect(baslat(m)).toBeFalsy(); yap(m, 0, { k: 'tim', x: tim }); yap(m, 1, { k: 'kom', x: kom }, { k: 'cek', o: 7 });
  const d = m.d; Object.assign(d, { turNo: 2, bas: 0, sira: 0, olay: -1, kilit: [], mayin: [] }); Object.assign(d.a, { el: [...sel], cp: 20, o: 1, h: 0, soru: [], ...a }); Object.assign(d.s, { el: [], cp: 20, mal: 5, soru: [] }); d.a.em = { git: { n: 0 }, bd: 0, l: [] };
  for (const [o, x] of Object.entries(odalar)) { const { t, sv, ...r } = x; Object.assign(d.oda[o], { can: 60, tam: 60, y: t ? { t, sv: sv || 1 } : null }, r); } return m;
}
const bitir = (m, ...h) => { yap(m, 0, ...h, son); while (m.d.sira === 1 && m.d.s.soru.length) yap(m, 1, l(m, 1)[0]); yap(m, 1, son); return m.d; }, kart = (c, o) => ({ k: 'kart', c, ...(o === undefined ? {} : { o }) }), can = (d, o) => d.oda[o].can;

test('katalog: 4 tim, 4 komutan, 63 kart, 14 kompleks, 70 yapı, 10 olay', () => { expect([TIM, KOMUTAN, SKART, DKART].map((x) => Object.keys(x).length)).toEqual([4, 4, 26, 37]); expect(KOMPLEKS.length).toBe(14); KOMPLEKS.forEach((x) => expect(x[1].length).toBe(5)); expect(OLAY.length).toBe(10); });
test('her kartın, yapının, yeteneğin ve kompleksin sesi var', () => {
  const v = (n, i) => n + String(i).padStart(2, '0'), l = [...Array(26).keys()].map((i) => v('wa', i)).concat([...Array(37).keys()].map((i) => v('wd', i)), [...Array(70).keys()].map((i) => v('wy', i)), [...Array(8).keys()].flatMap((i) => [v('wb', i), v('wm', i)]), [...Array(15).keys()].map((i) => v('ws', i)), [...Array(12).keys()].map((i) => v('wk', i)), [...Array(10).keys()].map((i) => v('wo', i)), [...Array(28).keys()].map((i) => v('wg', i)), [...Array(14).keys()].map((i) => v('wx', i)));
  expect(l.filter((x) => !SES.has(x))).toEqual([]);
});
test('tepkimeler', () => {
  expect(can(bitir(kur(['su'], { 4: { t: 'kamera' } }), kart('su', 4)), 4)).toBe(35); let d = bitir(kur(['su'], { 4: { t: 'kamera' } }), kart('su', 4)); expect(d.oda[4].yandi).toBe(1);
  d = bitir(kur(['kopuk', 'termal'], { 4: { termal: 1, y: null } }), kart('kopuk', 4), kart('termal', 4)); expect(can(d, 4)).toBe(20); d = bitir(kur(['termal'], { 4: { termal: 1 } }), kart('termal', 4)); expect(can(d, 4)).toBe(50);
  d = bitir(kur(['valf', 'kivilcim'], { 4: { t: 'tank' } }), kart('valf', 4), kart('kivilcim', 4)); expect([can(d, 4), can(d, 3), can(d, 5), can(d, 7)]).toEqual([18, 0, 0, 25]); d = bitir(kur(['kivilcim'], { 4: { et: 'gazli', nobet: 1 } }), kart('kivilcim', 4)); expect([can(d, 4), d.oda[4].nobet]).toEqual([30, 0]);
  d = bitir(kur(['nitrojen', 'sfunye'], { 4: { celik: 1 } }), kart('nitrojen', 4), kart('sfunye', 4)); expect(can(d, 4)).toBe(0); d = bitir(kur(['takoz'], { 4: { t: 'depo', sv: 3 } }), kart('takoz', 4)); expect(can(d, 4)).toBe(0); d = bitir(kur(['takoz'], { 4: { t: 'depo' } }), kart('takoz', 4)); expect(can(d, 4)).toBe(54);
  d = bitir(kur(['miknatis'], { 4: { t: 'taret' }, 3: { t: 'depo' }, 5: { t: 'jen' } }), kart('miknatis', 4)); expect(d.a.can).toBe(28); expect([3, 5, 7].map((o) => can(d, o)).filter((x) => x < 60 && x !== 40).length).toBe(1);
  d = bitir(kur(['ses'], { 4: { celik: 1, nobet: 1 } }), kart('ses', 4)); expect(d.tehdit).toBeLessThan(5); d = bitir(kur(['kablo', 'emp'], { 4: { t: 'taret', et: 'islak' }, 0: { t: 'jen' } }), kart('kablo', 4), kart('emp', 4)); expect(can(d, 4)).toBe(38);
});
test('karşı önlemler', () => {
  expect(can(bitir(kur(['su'], { 4: { t: 'kamera', yalitim: 1 } }), kart('su', 4)), 4)).toBe(60); expect(can(bitir(kur(['kivilcim'], { 4: { et: 'gazli', sondur: 1 } }), kart('kivilcim', 4)), 4)).toBe(60); expect(can(bitir(kur(['takoz'], { 4: { t: 'depo', sv: 3, payanda: 1 } }), kart('takoz', 4)), 4)).toBe(60);
  let m = kur(['tunel'], { 4: { beton: 1 } }), d = bitir(m, kart('tunel', 4)); expect(d.a.o).toBe(1); d = bitir(kur(['tunel'], { 4: {} }), kart('tunel', 4)); expect(d.a.o).toBe(4); d = bitir(kur(['tunel'], { 4: { ymayin: 1, sismik: 1 } }), kart('tunel', 4)); expect([d.a.o, d.a.can, d.tehdit > 14]).toEqual([4, 21, true]);
  m = kur(['dron'], { 4: { t: 'depo' } }); m.d.hava = 1; d = bitir(m, kart('dron', 4)); expect([d.a.bil[4], d.hava]).toEqual([undefined, 0]); m = kur(['emp'], { 4: { t: 'jen' } }); m.d.jammer = 1; d = bitir(m, kart('emp', 4)); expect([d.jammer, d.oda[4].kapali]).toEqual([0, 0]);
  expect(can(bitir(kur(['afunye'], { 4: { kalkan: 2 } }), kart('afunye', 4)), 4)).toBe(60); m = kur(['kivilcim'], { 4: { et: 'gazli', asi: 2 } }); d = bitir(m, kart('kivilcim', 4)); expect([can(d, 4), d.a.can]).toEqual([60, 20]); d = bitir(kur(['kopuk'], { 4: { fan: 1, termal: 1 } }), kart('kopuk', 4)); expect(d.oda[4].kirilgan).toBeFalsy();
  m = kur(['kripto'], { 4: { kilit: 1, kilitT: 1, can: 5 } }); expect(l(m, 0).some((h) => h.k === 'git' && h.o === 4)).toBe(true); d = bitir(m, { k: 'git', o: 4 }, kart('kripto', 4)); expect([d.a.o, d.oda[4].kilit]).toEqual([1, 0]);
});
test('geçiş: direnç 10 ve altında girilir; açılan gedik onarılsa da sonraki operasyonda geçilir, acil kilit kapatır', () => {
  let d = bitir(kur([], { 4: { can: 11 } }), { k: 'git', o: 4 }); expect(d.a.o).toBe(1); d = bitir(kur([], { 4: { can: 10 } }), { k: 'git', o: 4 }); expect(d.a.o).toBe(4);
  for (const kilit of [0, 1]) { const m = kur([], { 4: { can: 18, tam: 30 } }); bitir(m, { k: 'zorla', o: 4 }); expect(can(m.d, 4)).toBe(9); m.ara = null; Object.assign(m.d, { olay: -1 }); m.d.s.el = ['kilit']; m.d.s.cp = 9; const sv = () => { while (m.d.s.soru.length) yap(m, 1, l(m, 1)[0]); yap(m, 1, { k: 'onar', o: 4 }, ...(kilit ? [kart('kilit', 4)] : []), son); }, sa = () => { while (m.d.a.soru.length) yap(m, 0, l(m, 0)[0]); yap(m, 0, { k: 'git', o: 4 }, son); }; if (m.d.sira) { sv(); sa(); } else { sa(); sv(); } expect(m.d.a.o).toBe(kilit ? 1 : 4); }
});
test('hareket: bir kare ücretsiz, iki kare 1 komuta, hızlı sızma dört kare; Sessiz tim odanın üstünden atlar', () => {
  let m = kur([], {}, { o: -1, h: 2 }); yap(m, 0, { k: 'git', n: 2 }); expect(m.d.a.cp).toBe(19); yap(m, 0, { k: 'git', n: 1 }); expect(m.d.a.cp).toBe(20); m = kur(['hizli'], {}, { o: -1, h: 2 }); m.d.cep = [-1, -1, -1]; let d = bitir(m, kart('hizli'), { k: 'git', n: 4, hz: 1 }); expect(d.a.h).toBe(6); d = bitir(kur(), { k: 'git', o: 7, z: 1 }); expect([d.a.o, d.a.atla]).toEqual([7, 1]);
});
test('kazanma: çekirdek, üç oda, can, tehdit, tur sınırı; yedek çekirdek oyunu sürdürür', () => {
  let m = kur(['afunye', 'sfunye'], { 7: { cek: 'ana', can: 40 } }, { o: 4 }); m.d.oda[7].can = 30; bitir(m, kart('afunye', 7), kart('sfunye', 7)); expect([m.durum, m.d.kazanan]).toEqual(['bitti', 0]); m = kur(['afunye'], { 7: { cek: 'ana', can: 20 }, 8: { cek: 'yedek', can: 20 } }, { o: 4 }); bitir(m, kart('afunye', 7)); expect([m.durum, m.d.oda[8].cek]).toEqual(['oynaniyor', 'ana']);
  m = kur(['valf', 'kivilcim'], { 4: { t: 'tank', can: 30 }, 3: { t: 'depo', can: 15 }, 5: { t: 'depo', can: 15 } }); bitir(m, kart('valf', 4), kart('kivilcim', 4)); expect([m.durum, m.d.bit]).toEqual(['bitti', 'zincir']); m = kur([], { 1: { nobet: 1 } }, { can: 2 }); bitir(m); expect([m.durum, m.d.kazanan]).toEqual(['bitti', 1]);
  m = kur([], { 1: { nobet: 1 } }); m.d.tehdit = 148; bitir(m); expect(m.d.kazanan).toBe(1); m = kur(); m.d.turNo = m.d.sinir; bitir(m); expect(m.d.kazanan).toBe(1);
});
test('sınırlar: turda en çok 10 hasar, 40 tehdit; el 4 kart; roller sonraki oyunda değişir', () => {
  const m = kur([], { 1: { nobet: 1, k9: 1 }, 4: { t: 'taret', sv: 3 }, 0: { t: 'jen' }, 2: { t: 'nisanci' }, 3: { t: 'taret', sv: 3 } }); const d = bitir(m); expect(d.a.can).toBe(18); expect(d.tehdit).toBeLessThanOrEqual(40);
  const n = yeniMasa({ id: 'x', oyun: 'sizma', kuran: 'a', ayar: {}, tohum: 9 }); n.koltuklar = [0, 1].map((i) => ({ ad: `O${i}`, bot: true, zorluk: 0 })); baslat(n); const a = n.d.A; while (n.durum === 'oynaniyor') { botHamlesi(n); expect(n.d.a.el.length).toBeLessThan(7); } baslat(n); expect(n.d.A).toBe(1 - a);
});
test('gizli bilgi: saldıran görmediği odayı, savunan görmediği timi ve planı bilmez', () => {
  for (let t = 1; t < 9; t++) {
    const m = yeniMasa({ id: 'x', oyun: 'sizma', kuran: 'a', ayar: {}, tohum: t * 31 }); m.koltuklar = [0, 1].map((i) => ({ ad: `O${i}`, bot: true, zorluk: 0 })); baslat(m); let c = 0;
    while (m.durum === 'oynaniyor' && c++ < 60) {
      if (m.d.asama === 'plan') {
        const d = m.d, a = masaGorunumu(m, d.A).g, s = masaGorunumu(m, d.D).g, w = izleyiciGorunumu(m).g, ciz = (g) => g.bolgeler.find((b) => b.tur === 'sizma'); ciz(a).odalar.forEach((q, o) => { if (!d.a.bil[o]) expect(q).toBe(null); }); expect([ciz(a).mayin, ciz(a).devriye]).toEqual([[], 0]); expect(ciz(s).tim).toBe(null); if (!d.iz && d.sira === d.D && !d.s.soru.length) expect(s.durum + s.kisa).toContain('Tim daha görülmedi'); expect(JSON.stringify(w.bolgeler)).not.toMatch(/direnç|elin/);
        for (const [k, ek] of [[d.D, SKART], [d.A, DKART]]) { const el = masaGorunumu(m, k).g.bolgeler.find((b) => b.no === 'el'); if (el) el.ogeler.forEach((x) => expect(k === d.A ? SKART[x.id] : DKART[x.id]).toBeTruthy()); }
      } botHamlesi(m);
    }
  }
});
test('bozuk istek kabul edilmez', () => { const m = kur(['su'], {}); for (const h of [{ k: 'kart', c: 'toString', o: 1 }, { k: 'kart', c: 'afunye', o: 4 }, { k: 'zorla', o: 99 }, { k: 'sil', i: 0 }, { k: 'plan', l: 5 }, { k: 'constructor' }, null]) expect(hamleYap(m, 0, h)).toBeTruthy(); expect(hamleYap(m, 0, { k: 'plan', l: [null, { k: 'kart', c: 'toString' }, 3] })).toBeFalsy(); });
test('her kompleks yapısı kurulur, yükselir ve oyunu bozmaz', () => {
  KOMPLEKS.forEach((x, set) => x[1].forEach((_, i) => { const m = kur(['su', 'emp', 'termal'], { 0: { t: 'jen' } }, {}, 'istihkam', 'muhendis', { set: String(set) }); yap(m, 0, son); while (m.d.s.soru.length) yap(m, 1, l(m, 1)[0]); m.d.s.cp = 20; yap(m, 1, { k: 'insa', i, o: 4 }, { k: 'yukselt', o: 4 }, son); for (let n = 0; n < 6 && m.durum === 'oynaniyor'; n++) { m.d.a.can = 30; const k = m.d.sira, s = k === m.d.A ? m.d.a : m.d.s; if (s.soru.length) { yap(m, k, l(m, k)[0]); continue; } yap(m, k, son); JSON.parse(JSON.stringify(masaGorunumu(m, 0))); } expect(JSON.stringify(m.d)).not.toMatch(/NaN|undefined/); }));
});
