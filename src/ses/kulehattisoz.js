// Kule Hattı'nda olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/kulehatti.test.js dener
import { DUYURU, KART, KURAL, YON } from '../oyunlar/kulehattiveri';
// Sesler: khc + kart (sahaya iniş), khv + vuruş, khy + yürüyüş, kho + yıkılış (hepsi sola s, sağa g ile), ötekiler kh + ad
const SG = ['s', 'g'], uz = (x, ben) => (ben ? 4 - x : x), yakin = (x, ben) => 1 - 0.17 * Math.max(0, Math.min(4, uz(x, ben)));
// Birime özel sesler (2 Ocak güncellemesi): khb kesintisiz yürüyüş, khw vuruş, khq yıkılış. Listede olmayan kart türünün ortak sesini çalar
export const OZEL = {
  b: new Set('piyade okcu izci mizrakli suvari arbaletci tufekci kocbasi sifaci sancaktar sovalye balyoz kusatma golem celik alevkoc kalkanaraba sahin ejderha anka kartal melek gargoyle atesbuyu buzbuyu elektrik zehir rahip klon isinla ruzgar kurt minotor hydra sentor kiklop trol siren silindir zeplin akrep semender tank balon yarasa iskelet kement lagim kizak albatros ayna miknatis'.split(' ')),
  w: new Set('okcu izci mizrakli tufekci kocbasi sifaci sancaktar balyoz kusatma celik kalkanaraba sahin melek atesbuyu rahip klon iskelet kiklop trol'.split(' ')),
  q: new Set('piyade okcu izci mizrakli suvari arbaletci tufekci kocbasi sifaci sancaktar sovalye balyoz kusatma tank golem celik alevkoc kalkanaraba sahin yarasa ejderha anka balon kartal melek gargoyle atesbuyu buzbuyu elektrik zehir rahip klon isinla ruzgar kurt iskelet minotor hydra sentor kiklop trol siren'.split(' ')),
};
// Olayın hangi karttan geldiği: 31.3 sunucusu söyler (p.c), daha eskisinde köprüdeki en yakın uygun birimden bulunur. s: olayın sahadaki durumu (ölümde bir önceki)
export function kimden(p, ben, s, alan, deger, once) {
  if (p.c !== undefined) return KART[p.c]; let e = null, en = 0.9; const x0 = uz(p.x, ben);
  for (const u of (s && s.U) || []) { const q = KART[u[1]]; if (u[2] !== p.l || q[alan] !== deger || (p.k !== undefined && !!u[0] !== (p.k === ben))) continue; const d = Math.abs(u[3] - x0); if (d < en) { en = d; e = q; } }
  return e || (once ? kimden(p, ben, once, alan, deger) : null); // vururken ölen birim önceki durumdadır
}
const sahinSay = [0, 0]; // şahin 2 ya da 3 kez ilk sesiyle, sonra 1 kez öbürüyle vurur
const vurus = (id, l) => { if (id !== 'sahin') return `khw${id}`; if (sahinSay[l] <= 0) { sahinSay[l] = 2 + Math.floor(Math.random() * 2); return 'khwsahinoz'; } sahinSay[l]--; return 'khwsahin'; };
export function olaySesi(o, ben, s, once) {
  const p = o.p || {}, y = SG[p.l]; switch (o.kod) {
    case 'kart': return [`khc${KART[p.c].id}${y}`, p.k === ben ? 0.8 : 1]; case 'vur': { const q = p.kl ? null : kimden(p, ben, s, 'vur', p.v, once); return [`${q && q.vur === p.v && OZEL.w.has(q.id) ? vurus(q.id, p.l) : `khv${p.kl ? 'kalkan' : p.v}`}${y}`, (p.kule ? 0.85 : 0.7) * yakin(p.x, ben)]; } case 'dogur': return [`khv${p.v}${y}`, 0.6 * yakin(p.x, ben)];
    // 'yuru' olayı eski uygulamalar içindir; yürüyüş artık birimin gerçekten yürüdüğü sürece çalan döngüdür (yuruyenler)
    case 'ol': { const q = kimden(p, ben, once || s, 'olum', p.o); return [`${q && OZEL.q.has(q.id) ? `khq${q.id}` : `kho${p.o}`}${y}`, 0.65 * yakin(p.x, ben)]; }
    case 'kulecan': case 'dustu': return [`kh${o.kod === 'dustu' ? 'yikil' : 'kulevur'}${p.l === 2 ? '' : y}`, p.ben ? 1 : 0.75]; default: { const d = DUYURU[o.kod]; return d && d.ses ? [`kh${d.ses}`, 0.9] : null; }
  }
}
// Yürüyüş (ses/kuleyuru.js): birim yürüdüğü sürece çalar, durduğu anda susar. İki yan da duyulur, kendi birimlerin daha kısıktır
export const ENCOK = 3, YURU_KART = (c) => (KART[c].id === 'kaya' ? 'golem' : KART[c].id);
export function yuruyenler(s, l, calan = {}) { // her kart (yanına göre) bir kez, en yakın olanıyla; en çok ENCOK ses: önce en yakın düşman, sonra gür olanlar
  if (s.faz !== 'savas' || !s.U) return []; const G = {};
  for (const u of s.U) { const id = YURU_KART(u[1]); if (u[2] !== l || !u[7] || !OZEL.b.has(id)) continue; const a = `${u[0] ? 'b' : 'r'}${id}`, v = (u[0] ? 0.42 : 0.6) * (1 - 0.17 * Math.max(0, Math.min(4, u[3]))) ** 1.5; if (!G[a] || v > G[a].ses) G[a] = { a, id, ben: !!u[0], ses: v }; }
  const L = Object.values(G), yakin1 = L.filter((q) => !q.ben).sort((a, b) => b.ses - a.ses)[0], p = (q) => q.ses + (q === yakin1 ? 9 : 0) + (calan[q.a] ? 0.1 : 0); return L.sort((a, b) => p(b) - p(a)).slice(0, ENCOK);
}
export function yuruyusDuzeni(calan) {
  const A = [{}, {}], kes = (l, a) => { A[l][a].kapat(); delete A[l][a]; };
  return {
    durum(s) { for (const l of [0, 1]) { const Q = yuruyenler(s, l, A[l]); for (const a in A[l]) if (!Q.some((q) => q.a === a)) kes(l, a); for (const q of Q) if (A[l][q.a]) A[l][q.a].ses(q.ses); else A[l][q.a] = calan(`khb${q.id}${'sg'[l]}`, q.ses); } },
    kapat() { for (const l of [0, 1]) for (const a in A[l]) kes(l, a); },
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
