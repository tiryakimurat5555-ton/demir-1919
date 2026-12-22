import { test, expect } from 'bun:test';
import { basla, hamleler, hamleYap } from '../src/oyunlar/satranc';
import { damaHamleleri } from '../src/oyunlar/dama';
import { elGucu, kiyas } from '../src/oyunlar/poker';
import { kart } from '../src/cekirdek/kartlar';
import { elDiz, ciftDiz, okeyTipi } from '../src/cekirdek/okeytas';
import { kutuPuani } from '../src/oyunlar/beszar';
import { zarPuani } from '../src/oyunlar/acgozlu';
import { toplam } from '../src/oyunlar/yirmibir';
import * as dil from '../src/cekirdek/dil';

const say = (o, d) => { const l = hamleler(o); if (d === 1) return l.length; return l.reduce((a, h) => a + say(hamleYap(o, h), d - 1), 0); };
const fen = (s) => { const [t, r, k, e] = s.split(' '); const H = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 }; const a = []; for (const c of t.replace(/\//g, '')) if (+c) a.push(...Array(+c).fill(0)); else a.push(c === c.toLowerCase() ? -H[c] : H[c.toLowerCase()]); return { t: a, renk: r === 'w' ? 1 : -1, rok: ['K', 'Q', 'k', 'q'].map((x) => (k.includes(x) ? 1 : 0)), ep: e === '-' ? -1 : 'abcdefgh'.indexOf(e[0]) + (8 - +e[1]) * 8, yarim: 0 }; };
test('satranç hamle sayıları bilinen değerlerle aynı', () => {
  expect([1, 2, 3].map((d) => say(basla(), d))).toEqual([20, 400, 8902]);
  const kiwi = fen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -');
  expect([1, 2, 3].map((d) => say(kiwi, d))).toEqual([48, 2039, 97862]);
  const u = fen('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - -');
  expect([1, 2, 3, 4].map((d) => say(u, d))).toEqual([14, 191, 2812, 43238]);
  const t = fen('r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq -');
  expect([1, 2, 3].map((d) => say(t, d))).toEqual([6, 264, 9467]);
}, 60000);
test('dama', () => {
  const t = Array(64).fill(0); for (let i = 8; i < 24; i++) t[i] = -1; for (let i = 40; i < 56; i++) t[i] = 1;
  expect(damaHamleleri(t, 1).length).toBe(8);
  const u = Array(64).fill(0); u[59] = 1; u[51] = -1; u[35] = -1; u[60] = -1; u[0] = -1;
  const l = damaHamleleri(u, 1);
  expect(l.every((h) => h.al.length === 2)).toBe(true);
  expect(l[0].yol).toEqual([59, 43, 27]);
  const d = Array(64).fill(0); d[56] = 2; d[24] = -1; d[7] = -1; // dama uzaktan alır, alımdan sonra istediği kareye iner
  expect(damaHamleleri(d, 1).length).toBeGreaterThan(0);
  expect(damaHamleleri(d, 1).every((h) => h.al.length >= 1)).toBe(true);
});
test('poker elleri', () => {
  const g = (...a) => elGucu(a.map(([t, d]) => kart(t, d)));
  expect(g([0, 1], [0, 2], [0, 3], [0, 4], [0, 5])).toEqual([8, 5]);
  expect(g([0, 10], [0, 11], [0, 12], [0, 13], [0, 1], [1, 2], [2, 2])).toEqual([8, 14]);
  expect(g([0, 5], [1, 5], [2, 5], [3, 9], [0, 9], [1, 9], [2, 2])).toEqual([6, 9, 5]);
  expect(g([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 13], [2, 13])).toEqual([4, 5]);
  expect(kiyas(g([0, 2], [1, 2], [2, 9], [3, 9], [0, 1]), g([0, 3], [1, 3], [2, 9], [3, 9], [0, 13]))).toBeLessThan(0);
  expect(g([0, 7], [1, 7], [2, 7], [3, 7], [0, 1], [1, 1], [2, 1])[0]).toBe(7);
});
test('okey perleri', () => {
  const T = (r, n, i = 0) => (r * 13 + n - 1) * 2 + i;
  const ok = okeyTipi(1 * 13 + 4); // gösterge Mavi 5 → okey Mavi 6
  expect(ok).toBe(13 + 5);
  expect(okeyTipi(12)).toBe(0); // 13 → 1
  const tam = [T(0, 1), T(0, 2), T(0, 3), T(1, 7), T(2, 7), T(3, 7), T(3, 11), T(3, 12), T(3, 13), T(3, 1), T(2, 2), T(2, 3), T(2, 4), T(2, 5)];
  expect(elDiz(tam, ok).kalan.length).toBe(0);
  const okeyli = [...tam.filter((x) => x !== T(2, 3)), T(1, 6)];
  expect(elDiz(okeyli, ok).kalan.length).toBe(0);
  const s = elDiz([T(0, 13), T(0, 1), T(0, 2)], ok);
  expect(s.perler.length).toBe(0); // 13, 1, 2 olmaz
  expect(elDiz([T(1, 5), 104, T(1, 7)], ok).perler.length).toBe(1); // sahte okey Mavi 6 yerine
  expect(ciftDiz([T(0, 1), T(0, 1, 1), T(2, 4), T(1, 6)], ok).ciftler.length).toBe(2);
  // Kaba kuvvetle karşılaştırma: atılan taş sayısı doğru mu (rastgele 9 taş)
  let r = 7; const R = (n) => { r = (r * 1103515245 + 12345) & 0x7fffffff; return (r >> 8) % n; };
  for (let d = 0; d < 300; d++) {
    const l = new Set(); while (l.size < 9) l.add(R(104)); const e = [...l].filter((x) => x >> 1 !== ok);
    const t = e.map((x) => x >> 1);
    const per = (a) => { if (a.length < 3) return false; const n = a.map((x) => (x % 13) + 1).sort((x, y) => x - y), c = new Set(a.map((x) => Math.floor(x / 13))); if (new Set(n).size === 1 && c.size === a.length) return true; if (c.size > 1) return false; const ard = (q) => q.every((x, i) => !i || x === q[i - 1] + 1); return ard(n) || (n[0] === 1 && ard([...n.slice(1), 14])); };
    const M = 1 << t.length, iyi = []; for (let m = 1; m < M; m++) { const a = t.filter((_, i) => m & (1 << i)); if (per(a)) iyi.push([m, a.length]); }
    const dp = Array(M).fill(0); for (let m = 1; m < M; m++) for (const [p, n] of iyi) if ((m & p) === p) dp[m] = Math.max(dp[m], dp[m ^ p] + n);
    expect(e.length - elDiz(e, ok).kalan.length).toBe(dp[M - 1]);
  }
});
test('zar ve kart puanları', () => {
  expect(kutuPuani([2, 2, 3, 3, 3], 8)).toBe(25); expect(kutuPuani([1, 2, 3, 4, 6], 9)).toBe(30); expect(kutuPuani([2, 3, 4, 5, 6], 10)).toBe(40);
  expect(zarPuani([1, 1, 1])).toBe(1000); expect(zarPuani([1, 5])).toBe(150); expect(zarPuani([2, 2])).toBe(0); expect(zarPuani([4, 4, 4, 4])).toBe(800); expect(zarPuani([1, 2, 3, 4, 5, 6])).toBe(1500);
  expect(toplam([kart(0, 1), kart(1, 1), kart(2, 9)]).t).toBe(21);
});
test('Türkçe ekler', () => {
  expect(dil.nin('Ayşe')).toBe("Ayşe'nin"); expect(dil.e('Murat')).toBe("Murat'a"); expect(dil.den('Murat')).toBe("Murat'tan"); expect(dil.i('Duru')).toBe("Duru'yu");
});
