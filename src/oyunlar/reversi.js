import { kareAdi } from './satranc';

const Y = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
export function cevir(t, c, r) {
  if (t[c]) return [];
  const a = [], y = c >> 3, s = c & 7;
  for (const [p, q] of Y) { const l = []; let i = y + p, j = s + q; while (i >= 0 && i < 8 && j >= 0 && j < 8 && t[i * 8 + j] === -r) { l.push(i * 8 + j); i += p; j += q; } if (l.length && i >= 0 && i < 8 && j >= 0 && j < 8 && t[i * 8 + j] === r) a.push(...l); }
  return a;
}
const hamle = (t, r) => { const l = []; for (let c = 0; c < 64; c++) if (cevir(t, c, r).length) l.push(c); return l; };
const oyna = (t, c, r) => { const u = t.slice(); cevir(t, c, r).forEach((x) => { u[x] = r; }); u[c] = r; return u; };
const D = [120, -20, 20, 5, 5, 20, -20, 120, -20, -40, -5, -5, -5, -5, -40, -20, 20, -5, 15, 3, 3, 15, -5, 20, 5, -5, 3, 3, 3, 3, -5, 5];
const deg = (c) => D[c < 32 ? c : 63 - (c ^ 7)] ?? 0;
function puan(t, r) { let p = 0, bos = 0; for (let c = 0; c < 64; c++) { if (!t[c]) bos++; else p += t[c] * r * deg(c); } if (bos < 10) return t.reduce((a, x) => a + x * r, 0) * 30; return p + (hamle(t, r).length - hamle(t, -r).length) * 6; }
function ara(t, r, d, a, b, pas) {
  if (!d) return puan(t, r);
  const l = hamle(t, r);
  if (!l.length) return pas ? t.reduce((x, y) => x + y * r, 0) * 1000 : -ara(t, -r, d - 1, -b, -a, true);
  l.sort((x, y) => deg(y) - deg(x));
  for (const c of l) { const p = -ara(oyna(t, c, r), -r, d - 1, -b, -a, false); if (p > a) a = p; if (a >= b) break; }
  return a;
}
export default {
  id: 'reversi', ad: 'Reversi', tur: 'tahta', enAz: 2, enCok: 2, sure: '15 dakika',
  ozet: 'Rakip taşları arana al, kendi rengine çevir.',
  kurallar: [
    'Sekize sekiz tahtada, ortada ikişer taşla başlanır. Sütunlar a’dan h’ye, satırlar 1’den 8’e adlandırılır.',
    'Taşını öyle bir kareye koymalısın ki, onunla başka bir taşın arasında düz ya da çapraz bir çizgide yalnız rakip taşlar kalsın. Arada kalanların hepsi senin olur.',
    'Hiç taş çeviremiyorsan sıran geçer. İki taraf da oynayamayınca oyun biter.',
    'En çok taşı olan kazanır. Köşeler çok değerlidir, oradaki taş geri çevrilemez.',
  ],
  ayarlar: [],
  kur(b) { const t = Array(64).fill(0); t[27] = t[36] = -1; t[28] = t[35] = 1; Object.assign(b.d, { t, son: -1, sira: b.tam(2) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'tas'); },
  hamleler: (d, k) => hamle(d.t, k ? -1 : 1).map((c) => ({ k: 'koy', c })),
  oyna(b, k, h) {
    const d = b.d, r = k ? -1 : 1, n = cevir(d.t, h.c, r).length;
    d.t = oyna(d.t, h.c, r); d.son = h.c;
    b.yap(k, `${kareAdi(h.c)} karesine koydu, ${n} taş çevirdi`, 'tas', `${kareAdi(h.c)}, ${n} taş çevirdin`);
    if (hamle(d.t, -r).length) { d.sira = 1 - k; return; }
    if (hamle(d.t, r).length) { b.yap(1 - k, 'oynayacak yer bulamadı', 'pas'); return; }
    b.bitir([0, 1].map((x) => d.t.filter((v) => v === (x ? -1 : 1)).length), { birim: 'taş' });
  },
  bot(b, k, z) {
    const t = b.d.t, r = k ? -1 : 1, l = hamle(t, r);
    if (z === 0 && b.r() < 0.5) return { k: 'koy', c: b.sec(l) };
    let en = -1e9, s = l[0];
    for (const c of l) { const p = -ara(oyna(t, c, r), -r, [0, 1, 2][z], -1e9, 1e9, false) + b.r() * 4; if (p > en) { en = p; s = c; } }
    return { k: 'koy', c: s };
  },
  gorunum(b, k) {
    const d = b.d, r = k ? -1 : 1, l = d.sira === k ? hamle(d.t, r) : [];
    const say = (x) => d.t.filter((v) => v === (x ? -1 : 1)).length;
    return {
      durum: d.son >= 0 ? `Son taş ${kareAdi(d.son)}` : 'Oyun başlıyor',
      oyuncular: [0, 1].map((x) => `${say(x)} taş`),
      bolgeler: [{ ad: 'Tahta', tur: 'tahta', stil: 'reversi', satir: 8, sutun: 8, son: { a: d.son }, dogrudan: l.map((c) => ({ e: `${kareAdi(c)}, ${cevir(d.t, c, r).length} taş`, h: { k: 'koy', c } })), hucreler: Array.from({ length: 64 }, (_, c) => ({ id: c, e: d.t[c] ? `${d.t[c] === r ? 'Senin' : 'Rakip'}, ${kareAdi(c)}` : l.includes(c) ? `Oynanabilir, ${kareAdi(c)}` : `${kareAdi(c)}, boş`, p: d.t[c], h: l.includes(c) ? { k: 'koy', c } : undefined })) }],
    };
  },
};
