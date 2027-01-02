// Kule Hattı'nda olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/kulehatti.test.js dener
import { DUYURU, KART, KURAL, YON } from '../oyunlar/kulehattiveri';
// Sesler: khc + kart (sahaya iniş), khv + vuruş, khy + yürüyüş, kho + yıkılış (hepsi sola s, sağa g ile), ötekiler kh + ad
const SG = ['s', 'g'], uz = (x, ben) => (ben ? 4 - x : x), yakin = (x, ben) => 1 - 0.17 * Math.max(0, Math.min(4, uz(x, ben)));
export function olaySesi(o, ben) {
  const p = o.p || {}, y = SG[p.l]; switch (o.kod) {
    case 'kart': return [`khc${KART[p.c].id}${y}`, p.k === ben ? 0.8 : 1]; case 'vur': return [`khv${p.kl ? 'kalkan' : p.v}${y}`, (p.kule ? 0.85 : 0.7) * yakin(p.x, ben)]; case 'dogur': return [`khv${p.v}${y}`, 0.6 * yakin(p.x, ben)]; case 'yuru': return [`khy${p.y}${y}`, 0.6 * yakin(p.x, ben) ** 1.5]; case 'ol': return [`kho${p.o}${y}`, 0.65 * yakin(p.x, ben)];
    case 'kulecan': case 'dustu': return [`kh${o.kod === 'dustu' ? 'yikil' : 'kulevur'}${p.l === 2 ? '' : y}`, p.ben ? 1 : 0.75]; default: { const d = DUYURU[o.kod]; return d && d.ses ? [`kh${d.ses}`, 0.9] : null; }
  }
}
// Kesintisiz yürüyen birim (ses/kuleyuru.js): köprüde sana en yakın düşman yürüyorsa ve sesi döngüyse
export function yuruyen(s, l) { if (s.faz !== 'savas' || !s.U) return null; let e = null; for (const u of s.U) if (!u[0] && u[2] === l && KART[u[1]].yuru && (!e || u[3] < e[3])) e = u; return e && e[7] && KART[e[1]].oz.dongu ? { i: e[6], id: KART[e[1]].id, ses: 0.6 * (1 - 0.17 * Math.max(0, Math.min(4, e[3]))) ** 1.5 } : null; }
export function yuruyusDuzeni(calan) {
  const A = [null, null], kes = (l) => { if (A[l]) { A[l].o.kapat(); A[l] = null; } };
  return {
    durum(s) { for (const l of [0, 1]) { const q = yuruyen(s, l), a = A[l]; if (q && a && a.i === q.i) a.o.ses(q.ses); else { kes(l); if (q) A[l] = { i: q.i, o: calan(`khb${q.id}${'sg'[l]}`, q.ses) }; } } },
    kapat() { kes(0); kes(1); },
  };
}
export const olaySozu = (o) => { const d = DUYURU[o.kod], x = d && d.m; return (typeof x === 'function' ? x(o.p || {}) : x) || ''; };
export const onemli = (o) => !!(DUYURU[o.kod] && DUYURU[o.kod].on);
export const sahne = (s) => (s.faz !== 'savas' ? 'kulehatti' : s.ani ? 'kulehatti:ani' : 'kulehatti:savas');
const yeri = (x) => (x < 0.7 ? 'kulenin dibinde' : x < 1.6 ? 'senin yanında' : x < 2.4 ? 'ortada' : x < 3.3 ? 'rakip yanında' : 'rakip kulede');
const TEK = { Kurtlar: 'Kurt', Yarasalar: 'Yarasa', İskeletler: 'İskelet' }, tekil = (x) => TEK[x] || x;
function grup(s, ben, l) { const G = new Map(); s.U.forEach(([b, c, q, x, h, d, , , z]) => { if (b !== ben || q !== l) return; const g = G.get(c) || { c, n: 0, x: ben ? -9 : 9, h: 0, d: 0, y: 0, a: 0 }; g.n++; g.h += h; g.d += d; g.y += z === 1; g.a += z === 2; g.x = ben ? Math.max(g.x, x) : Math.min(g.x, x); G.set(c, g); }); return [...G.values()].sort((a, b) => (ben ? b.x - a.x : a.x - b.x)).slice(0, 4).map((g) => `${g.n > 1 ? `${g.n} tane ${tekil(KART[g.c].kisa)}` : tekil(KART[g.c].kisa)}, ${yeri(g.x)}, yüzde ${Math.round(g.h / g.n)}${g.d ? ', donmuş' : g.y ? ', yere indi' : g.a ? ', ağda' : ''}`); }
export const sayi = (s, ben, l) => s.U.filter((u) => u[0] === ben && u[2] === l).length;
export function kopru(s, l) { const r = grup(s, 0, l), b = grup(s, 1, l), ad = `${YON.Y[l]} köprü`; return !r.length && !b.length ? `${YON.Y[l]} köprü boş` : `${ad}. ${r.length ? `Rakip: ${r.join('. ')}` : 'Rakip yok'}. ${b.length ? `Seninkiler: ${b.join('. ')}` : 'Birimin yok'}`; }
const kule = (q) => (q[0] > 0 ? `yüzde ${Math.ceil((q[0] / q[1]) * 100)}` : 'yıkık'), sure = (t) => { const d = Math.floor(t / 60), s = t % 60; return [d && `${d} dakika`, (s || !d) && `${s} saniye`].filter(Boolean).join(' '); };
export function okunus(s) {
  if (s.faz !== 'savas') return { kendi: s.faz === 'secim' ? `${Math.min(4, s.no)}. seçim, ${s.kalan} saniye` : `Desteni seç, ${s.kalan} saniye`, deste: s.deste.length ? `Desten: ${s.deste.map((c) => KART[c].ad).join(', ')}` : 'Desten boş' };
  const K = KURAL[s.kural], kl = (Q, a, b, c) => `${a} ${kule(Q[0])}, ${b} ${kule(Q[2])}, ${c} ${kule(Q[1])}`;
  return { kendi: `İksir ${Math.floor(s.ix)}, ${s.bas ? `başlamasına ${s.kalan} saniye` : `${sure(s.kalan)}${s.ani ? ', ani ölüm' : ''}`}`, sen: kl(s.B, 'Sol kulen', 'ana kalen', 'sağ kulen'), rakip: kl(s.Ra, 'Rakip sol kule', 'ana kale', 'sağ kule'), sol: kopru(s, 0), sag: kopru(s, 1), el: `Elin: ${s.el.map(([c, b]) => `${KART[c].kisa}, ${b} iksir`).join('. ')}. Sıradaki ${KART[s.son].kisa}`, kural: `${K[1]}. ${K[2]}`, deste: `Desten: ${s.deste.map((c) => KART[c].ad).join(', ')}` };
}
