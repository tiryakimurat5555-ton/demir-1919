import { test, expect } from 'bun:test';
import { sonuclar } from '../src/oyunlar/doksandokuz';
import { alimlar } from '../src/oyunlar/scopa';
import altinci, { bas } from '../src/oyunlar/altinci';
import { kapatmalar } from '../src/oyunlar/kutu';
import { golfPuan } from '../src/oyunlar/golf';
import { macaPuan } from '../src/oyunlar/maca';
import { kingGecerli } from '../src/oyunlar/king';
import { cevir } from '../src/oyunlar/reversi';
import { remiDiz, uyar } from '../src/oyunlar/remi';
import { kart } from '../src/cekirdek/kartlar';
import { elDiz, YUZBIR_KURAL } from '../src/cekirdek/okeytas';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';

const masa = (oyun, n, ayar = {}, tohum = 5) => { const m = yeniMasa({ id: '1', oyun, kuran: 'a', ayar, tohum }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: ['Ali', 'Banu', 'Cem', 'Duru', 'Ece', 'Fuat', 'Gül'][i], bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); return m; };
const yap = (m, h) => { const e = hamleYap(m, m.d.sira, h); expect(e).toBe(''); };

test('doksan dokuz: kart değerleri ve jetonlar', () => {
  expect(sonuclar(kart(0, 2), 50)).toEqual([[25, 0]]); expect(sonuclar(kart(0, 2), 48)).toEqual([[96, 0]]); expect(sonuclar(kart(0, 2), 51)).toEqual([[102, 0]]);
  expect(sonuclar(kart(0, 9), 70)).toEqual([[70, 0]]); expect(sonuclar(kart(0, 10), 70).map((x) => x[0])).toEqual([80, 60]); expect(sonuclar(kart(0, 1), 88).map((x) => x[0])).toEqual([89, 99]);
  const dene = (toplam, c, s = 0) => { const m = masa('doksandokuz', 3); const k = m.d.sira; m.d.toplam = toplam; m.d.eller[k][0] = c; yap(m, { k: 'at', c, s }); return [k, m]; };
  let [k, m] = dene(28, kart(0, 5)); expect(m.d.jeton.map((j, i) => (i === k ? j : -j)).sort((a, b) => a - b)).toEqual([-8, -8, 9]);
  [k, m] = dene(30, kart(0, 13)); expect(m.d.jeton[k]).toBe(8); expect(m.d.jeton.reduce((a, x) => a + x)).toBe(26);
  [k, m] = dene(63, kart(0, 2)); expect(m.d.jeton[k]).toBe(6); // 126: 66 ve 99 birlikte aşılır, 3 jeton
  [k, m] = dene(89, kart(0, 10), 10); expect(m.d.jeton[k]).toBe(9); expect(m.d.jeton.reduce((a, x) => a + x)).toBe(23);
  [k, m] = dene(10, kart(0, 11)); expect(m.d.sira).toBe((k + 2) % 3);
});
test('scopa ve escoba alımları', () => {
  expect(alimlar([kart(0, 7), kart(1, 3), kart(2, 4)], kart(3, 7), false).length).toBe(2);
  expect(alimlar([kart(0, 9), kart(1, 4), kart(2, 5)], kart(3, 6), true).length).toBe(2);
});
test('altıncı alır: ceza, yerleştirme, sıra alma', () => {
  expect([55, 44, 30, 25, 7].map(bas)).toEqual([7, 5, 3, 2, 1]);
  expect(Array.from({ length: 104 }, (_, i) => bas(i + 1)).reduce((a, x) => a + x)).toBe(171);
  const m = masa('altinci', 2); m.d.siralar = [[10], [20, 21, 22, 23, 24], [50], [90]]; m.d.eller = [[26, 60], [3, 70]]; m.d.sira = 0;
  yap(m, { k: 'sec', c: 26 }); yap(m, { k: 'sec', c: 3 });
  expect(m.d.sira).toBe(1); yap(m, { k: 'al', i: 0 }); // 3 sığmaz: 10'u alır (3 ceza)
  expect(m.d.elCeza).toEqual([[20, 21, 22, 23, 24].reduce((a, c) => a + bas(c), 0), 3]);
  expect(m.d.siralar[0]).toEqual([3]); expect(m.d.siralar[1]).toEqual([26]);
});
test('kutular', () => { expect(kapatmalar([1, 2, 3, 4], 5)).toEqual([[1, 4], [2, 3]]); expect(kapatmalar([1, 2], 9)).toEqual([]); });
test('golf puanı', () => {
  const K = (d, t = 0) => t * 13 + d - 1;
  expect(golfPuan([K(5), K(2), K(12), K(5, 1), K(3), K(13)], 6)).toBe(17); // 5'ler sütunda sıfır
  expect(golfPuan([K(8), K(8, 1), K(8, 2), K(1), K(2), K(3)], 6)).toBe(6);
  expect(golfPuan([104, K(2), K(3), K(13)], 4)).toBe(2);
});
test('maça sözleşme puanları', () => {
  const b = { n: 4, ayar: { ek: 'hayir' } };
  expect(macaPuan(b, [0], [4, 0, 0, 0], [6, 0, 0, 0])).toEqual({ p: 40, torba: 2 }); // 42 puan
  expect(macaPuan(b, [0], [5], [3]).p).toBe(-50); expect(macaPuan(b, [0], [0], [0]).p).toBe(100); expect(macaPuan(b, [0], [0], [2])).toEqual({ p: -100, torba: 2 });
  expect(macaPuan(b, [0, 2], [3, 0, 4, 0], [2, 0, 5, 0]).p).toBe(70);
});
test('king: zorunluluklar', () => {
  const y = (l) => l.map((c, k) => ({ k, c }));
  expect(kingGecerli({ oyun: 'rifki', eller: [[38, 0, 5]], yer: y([kart(1, 4)]) }, 0)).toEqual([38]); // tür yok, Rıfkı atılır
  expect(kingGecerli({ oyun: 'kiz', eller: [[kart(1, 12), kart(1, 3)]], yer: y([kart(1, 1)]) }, 0)).toEqual([kart(1, 12)]); // as üstünde kız zorunlu
  expect(kingGecerli({ oyun: 'k3', eller: [[kart(3, 5), kart(0, 5)]], yer: y([kart(1, 4)]) }, 0)).toEqual([kart(3, 5)]);
  expect(kingGecerli({ oyun: 'k3', eller: [[kart(3, 5), kart(0, 5)]], yer: [], acildi: false }, 0)).toEqual([kart(0, 5)]);
  // Tam oyunun puanları sıfır toplanır: cezalar 2 × 2600, kozlar 8 × 13 × 50
  const m = masa('king', 4, { oyun: '20' }, 9); let g = 0; while (m.durum === 'oynaniyor' && g++ < 3000) botHamlesi(m);
  expect(m.durum).toBe('bitti'); expect(m.d.puan.reduce((a, x) => a + x)).toBe(0); expect(Object.values(m.d.say)).toEqual([2, 2, 2, 2, 2, 2]);
});
test('kupa kaçtı: el toplamı 26 ya da ay/güneş', () => {
  for (let t = 1; t < 25; t++) for (const n of [3, 4, 5, 6]) { const m = masa('kupa', n, { sinir: '1' }, t); let g = 0; while (m.durum === 'oynaniyor' && g++ < 200) botHamlesi(m); expect([26, 25, 26 * (n - 1), 26 * (n - 2)]).toContain(m.d.puan.reduce((a, x) => a + x)); }
});
test('reversi açılış', () => { const t = Array(64).fill(0); t[27] = t[36] = -1; t[28] = t[35] = 1; expect(cevir(t, 19, 1)).toEqual([27]); expect(cevir(t, 20, 1)).toEqual([]); });
test('remi: per, joker ve puanlar', () => {
  const J = 52, c = (t, d, ds = 0) => ds * 54 + t * 13 + d - 1;
  expect(remiDiz([c(0, 12), c(0, 13), c(0, 1)], 'deger').toplam).toBe(35); // kız 10 papaz 10 as 15
  expect(remiDiz([c(0, 1), c(0, 2), c(0, 3)], 'deger').toplam).toBe(15);
  expect(remiDiz([c(0, 1), c(1, 1), c(2, 1)], 'deger').toplam).toBe(45);
  expect(remiDiz([c(0, 5), J, J + 1], 'deger').perler.length).toBe(0); // perde en çok bir joker
  expect(remiDiz([c(0, 5), c(0, 7), J], 'deger').perler.length).toBe(1);
  const p = { tur: 'seri', renk: 0, bas: 11, idler: [1, 2, 3] };
  expect(uyar(p, c(0, 1))).toBe(true); expect(uyar(p, c(0, 10))).toBe(true); expect(uyar(p, J)).toBe(false);
});
test('101: 12 13 1 per olmaz, işlek ve okey cezası', () => {
  const T = (r, n, i = 0) => (r * 13 + n - 1) * 2 + i;
  expect(elDiz([T(0, 12), T(0, 13), T(0, 1)], 40, 'deger', -1, YUZBIR_KURAL).perler.length).toBe(0);
  expect(elDiz([T(0, 1), T(0, 2), T(0, 3)], 40, 'deger', -1, YUZBIR_KURAL).perler.length).toBe(1);
  const m = masa('okey101', 4); const d = m.d, k = d.sira; d.ok = 40; d.masa = [{ tur: 'seri', renk: 0, bas: 3, idler: [T(0, 3), T(0, 4), T(0, 5)], k: 1 }];
  d.eller[k][0] = T(0, 6); d.eller[k] = d.eller[k].filter((x, i) => !i || x !== T(0, 6)); yap(m, { k: 'at', c: T(0, 6) }); expect(d.ek[k]).toBe(101);
});
test('meksika treni: çift kapatma zorunluluğu', () => {
  const m = masa('tren', 3), d = m.d, k = d.sira;
  d.eller = [[[12, 5], [5, 5], [3, 3], [1, 2]], [[12, 5], [5, 5], [3, 3], [1, 2]], [[12, 5], [5, 5], [3, 3], [1, 2]]];
  yap(m, { k: 'koy', i: 0, t: k }); const s = d.sira;
  d.eller[s] = [[12, 4], [4, 4], [0, 1], [0, 2]]; yap(m, { k: 'koy', i: 0, t: 3 });
  const u = d.sira; d.eller[u] = [[4, 4], [0, 1], [0, 2]]; yap(m, { k: 'koy', i: 0, t: 3 }); expect(d.sira).toBe(u); expect(d.cift).toEqual([3]);
  yap(m, { k: 'cek' }); if (d.sira === u) { const l = masaGorunumu(m, u); expect(l.g.eylemler.length).toBeGreaterThan(0); yap(m, { k: 'pas' }); }
  expect(d.acik[u]).toBe(true); d.eller[d.sira] = [[12, 1], [4, 9], [7, 7]];
  expect(hamleYap(m, d.sira, { k: 'koy', i: 0, t: d.sira })).not.toBe(''); yap(m, { k: 'koy', i: 1, t: 3 }); expect(d.cift).toEqual([]);
});
test('barut: Dur, Dur ile bozulur; susuz fıçı eler', () => {
  const m = masa('barut', 3), d = m.d; d.sira = 0; d.eller = [[{ id: 900, t: 'saldir' }, { id: 901, t: 'dur' }], [{ id: 902, t: 'dur' }], [{ id: 903, t: 'k1' }]];
  yap(m, { k: 'oyna', t: 'saldir' }); expect(d.sira).toBe(1); yap(m, { k: 'dur' }); expect(d.sira).toBe(0); yap(m, { k: 'dur' });
  expect(d.asama).toBe('oyna'); expect(d.sira).toBe(1); expect(d.hak).toBe(2);
  d.deste.push({ id: 999, t: 'fici' }); yap(m, { k: 'cek' }); expect(d.elendi[1]).toBe(true); expect(d.sira).toBe(2);
});
test('şehir: büyücü desteyle değiştirir, gizli karakter sızmaz', () => {
  let m;
  for (let t = 1; t < 60; t++) { m = masa('sehir', 4, {}, t); let g = 0; while (g++ < 4000 && m.durum === 'oynaniyor' && !(m.d.asama === 'oyna' && m.d.cagri === 3 && m.d.guc && m.d.eller[m.d.sira].length > 1)) botHamlesi(m); if (m.durum === 'oynaniyor') break; }
  const k = m.d.sira, n = m.d.eller[k].length; expect(m.d.cagri).toBe(3);
  yap(m, { k: 'deste', sec: m.d.eller[k].slice(0, 2).map((c) => c.id) }); expect(m.d.eller[k].length).toBe(n);
  const y = JSON.stringify(masaGorunumu(m, (k + 1) % 4).g); expect(y).not.toContain('"rol"');
});
