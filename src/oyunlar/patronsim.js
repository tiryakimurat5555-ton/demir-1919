// Patron Avı'nın gerçek zamanlı motoru. Saf JavaScript: sunucu saniyede 20 adım işletir, testler hızla oynatır. c: düz JSON durum (m.d.c). w: e ekip, m mafya
// Benim yorumlarım: ön cephe ile çatı her zaman açık havadır; iç salona kapı, çatı kapağı ya da salon duvarı yıkılınca, bodruma salondan bodrum kapısı yıkılınca girilir. Görüş de yıkılan duvarlardan geçer.
//   Ateş aç kapa düğmesidir, kilitli hedef düşene dek sürer; insana atılan mermilerin payı ISABET'tir (nişan alma yok, yoksa dövüş iki saniyede bitiyordu). Mermi bitince zayıf yedek tabanca kalır.
//   Patronun yeri gizlidir: 20 saniyede bir telsiz izi bulunduğu binayı söyler, sahte telsiz bu izi yanıltır. Düşen koruma teknolojisini uzaktan kullanmayı sürdürür. Drone paketi tek düğmedir: gider, tarar, bulduğuna ateş eder.
import { BINA, CEPHANE, ESYA, GARAJ, HANGAR, KUMAR, LIMAN, MALIKANE, OTEL, RADAR, SILAH, TEKNO, TUNEL, YAKIT } from './patronveri';
export const DT = 0.05, KALKAN = 120, KSURE = 3, KBEK = 14, KHAK = 5, KACBEK = 18, TUT = 5;
// Botlarla denk çıksın diye ayarlanan paylar
export const ISABET = { e: 0.44, m: 0.6 }, SIPER = 0.35, TARETV = 11, DRONV = 14;
const yuv = (x) => Math.max(0, Math.round(x)), sinir = (x, a, b) => Math.max(a, Math.min(b, x));
function r(c) { c.tohum = (c.tohum + 0x6d2b79f5) >>> 0; let t = c.tohum; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const tam = (c, n) => Math.floor(r(c) * n), sec = (c, l) => l[tam(c, l.length)];
// kime: yoksa herkes, 'e' ya da 'm' taraf, sayı tek kişi. p.k olayın sahibi, p.b yer: o binada olmayan kısık duyar
const de = (c, kod, p, kime, ses) => { c.ol.push({ no: ++c.no, kod, ...(p ? { p } : {}), ...(kime === undefined ? {} : { kime }), ...(ses ? { ses } : {}) }); };

// ---- harita: üç hat, 3 + 4 + 3 bina. yer[i] = [hat, sütun]
const YUVA = [[0, 0.5], [0, 1.5], [0, 2.5], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0.5], [2, 2.5]], ORTA = [2, 1.5];
export const uzaklik = (c, i, j) => { if (i === j) return 0; const [a, x] = c.yer[i], [b, y] = c.yer[j], m = Math.abs(a - b) + Math.abs(x - y); return m <= 1.6 ? 1 : m <= 2.6 ? 2 : 3; };
export const yolSn = (c, i, j) => (i < 0 ? [5, 7.5, 10][c.yer[j][0]] : [2.5, 5, 7.5, 10][uzaklik(c, i, j)]);
const saglam = (c, i, a) => c.B[i].d[a] > 0, isler = (c, i) => !c.B[i].har && !c.B[i].el;
export const girilir = (c, i, a, w) => { if (w === 'm' || a < 2 || c.B[i].har) return true; const ic = !saglam(c, i, 0) || !saglam(c, i, 1) || !saglam(c, i, 2) || !!c.B[i].el; return a === 2 ? ic : ic && !saglam(c, i, 3); };
export const gorur = (c, b, a, y, z) => { if (b < 0 || y < 0) return false; if (b === y) { if (a === z || c.B[b].har) return true; const p = Math.min(a, z), q = Math.max(a, z); if (q === 1) return true; if (q === 2) return !saglam(c, b, p) || !saglam(c, b, 2); return p === 2 && !saglam(c, b, 3); } return b === OTEL && a === 1 && z < 2 && uzaklik(c, b, y) === 1; };
const uzakGor = (c, u, y, z) => silahi(u).uzak && u.b >= 0 && u.a < 2 && z < 2 && u.b !== y && uzaklik(c, u.b, y) === 1;

// ---- kurulum. kisi: [{ k, w, pat, yuva: [4] }]
export function kur({ tohum, kisi, sure }) {
  const c = { t: -3, tohum: tohum >>> 0 || 1, no: 0, ol: [], sure, U: [], T: [], D: [], P: [], C: [], sahte: null, izT: 14, bitti: null, id: 0, dk: 0, ist: { duvar: 0, ele: 0, dus: 0 } };
  const y = YUVA.slice(); for (let i = y.length - 1; i > 0; i--) { const j = tam(c, i + 1); [y[i], y[j]] = [y[j], y[i]]; } c.yer = [ORTA, ...y];
  c.B = BINA.map((x) => ({ d: x.can.slice(), tam: x.can.slice(), el: 0, har: 0, kep: [0, 0, 0, 0], may: [0, 0, 0, 0], ates: [0, 0, 0, 0], gaz: [0, 0, 0, 0], tut: 0, tw: 0, sif: 0 }));
  const ne = kisi.filter((x) => x.w === 'e').length; let n = 0;
  c.U = kisi.map((x) => birim(c, x, x.w === 'e' ? (ne > 1 ? 2 : 3) : 1, x.w === 'e' && ne > 1 ? ++n : 0));
  taretKur(c, MALIKANE, 0); taretKur(c, MALIKANE, 2); return c;
}
function birim(c, x, hak, n) {
  const e = x.w === 'e', s = x.yuva.filter((q) => SILAH[q]), can = e ? 150 : x.pat ? 240 + (x.yuva.includes('yelek') ? 80 : 0) : 160;
  const u = { k: x.k, w: x.w, pat: x.pat ? 1 : 0, n, hak, can, tam: can, b: e ? -1 : MALIKANE, a: e ? -1 : 2, yol: null, siper: e ? 0 : 1, ks: 0, kc: 0, kb: 0, kh: e ? KHAK : 0, sil: s.concat('yedek'), s: 0, mer: s.map((q) => SILAH[q].mer), sar: s.map((q) => SILAH[q].sar), es: x.yuva.filter((q) => ESYA[q] && q !== 'yelek').map((q) => [q, ESYA[q][1]]), e: 0, tek: x.yuva.filter((q) => TEKNO[q]).map((q) => [q, 0, TEKNO[q][2]]), bek: 0, dol: 0, ates: 0, h: null, kor: 0, boz: 0, gor: 0, kac: 0, yeni: 0, aci: 0 };
  if (!s.length) u.s = 0; return u;
}
export const silahi = (u) => SILAH[u.sil[u.s]];
const canli = (u) => u.can > 0, taraf = (c, w) => c.U.filter((u) => u.w === w && canli(u)), icinde = (c, b, a) => c.U.filter((u) => canli(u) && duran(u) && u.b === b && (a === undefined || u.a === a));
const duran = (u) => !u.yol || !!u.yol.ic; // bina içinde yürüyen, varana dek çıktığı alandadır
const sokakta = (u) => !!u.yol && !u.yol.ic && !u.yol.giz;
// Mafyanın bir ekip üyesinden haberi var mı: açıkça görüyor ya da az önce izi çıktı
const gozler = (c, w) => (w === 'm' ? [...taraf(c, 'm').filter((u) => !u.yol), ...c.T.filter((t) => t.kor <= 0), ...c.D.filter((d) => d.yol <= 0 && d.kor <= 0)] : taraf(c, 'e').filter((u) => !u.yol && u.b >= 0));
export const belli = (c, w, u) => u.gor > 0 || (duran(u) && gozler(c, w).some((g) => gorur(c, g.b, g.a, u.b, u.a) || (g.sil && uzakGor(c, g, u.b, u.a)))) || (sokakta(u) && gozler(c, w).some((g) => g.b >= 0 && g.a < 2 && (g.b === u.yol.b || g.b === u.b)));

// ---- hedefler. id: u koltuk, t taret, d dron, w duvar
export function hedefler(c, u) {
  if (!canli(u) || u.yol || u.b < 0) return []; const l = [], g = (b, a) => gorur(c, u.b, u.a, b, a) || uzakGor(c, u, b, a);
  c.U.forEach((x) => { if (x.w !== u.w && canli(x) && (!duran(x) ? sokakta(x) && u.a < 2 && (x.yol.b === u.b || x.b === u.b) : g(x.b, x.a))) l.push({ id: `u${x.k}`, tur: x.w === 'e' ? 'op' : x.pat ? 'patron' : 'koruma', b: duran(x) ? x.b : u.b, a: duran(x) ? x.a : 0, can: x.can, yol: x.yol ? 1 : 0 }); });
  if (u.w === 'm') return l;
  c.D.forEach((d) => { if (d.yol <= 0 && (d.b === u.b || g(d.b, d.a))) l.push({ id: `d${d.no}`, tur: 'dron', b: d.b, a: d.a, can: d.can }); }); c.T.forEach((t) => { if (g(t.b, t.a)) l.push({ id: `t${t.no}`, tur: 'taret', b: t.b, a: t.a, can: t.can }); });
  const B = c.B[u.b], w = u.a === 0 ? [0, 2] : u.a === 1 ? [1, 2] : u.a === 2 ? [3] : []; w.forEach((i) => { if (B.d[i] > 0) l.push({ id: `w${i}`, tur: `duvar`, b: u.b, a: i, can: B.d[i] }); });
  if (silahi(u).uzak && u.a < 2) BINA.forEach((_, j) => { if (j !== u.b && uzaklik(c, u.b, j) === 1) [0, 1].forEach((i) => { if (saglam(c, j, i)) l.push({ id: `v${j}${i}`, tur: 'duvar', b: j, a: i, can: c.B[j].d[i] }); }); });
  return l;
}
const ONCE = { patron: 0, koruma: 1, op: 0, dron: 2, taret: 3, duvar: 4 };
export const hedefi = (c, u, l = hedefler(c, u)) => l.find((x) => x.id === u.h) || null;
function hedefSec(c, u) { const l = hedefler(c, u); if (hedefi(c, u, l)) return; const y = l.slice().sort((x, z) => ONCE[x.tur] - ONCE[z.tur])[0]; u.h = y ? y.id : null; }

// ---- hasar
function vur(c, u, v, { mermi, kim, ses = 'vurul' } = {}) {
  if (!canli(u) || c.bitti) return 0; if (u.yeni > 0) return 0;
  if (u.ks > 0) { const e = Math.min(u.kc, v); u.kc -= e; v -= e; de(c, 'kalkanvur', { k: u.k, b: u.b }, u.k); if (u.kc <= 0) { u.ks = 0; u.kb = KBEK; de(c, 'kalkanbit', { k: u.k }, u.k); } if (v <= 0) return 0; }
  if (mermi && u.siper) v *= SIPER; v = Math.max(1, yuv(v)); const on = u.can; u.can = Math.max(0, u.can - v); u.aci = 2.5; u.vb = (u.vb || 0) + v;
  if (u.can <= 0) { dustu(c, u, kim); return v; }
  if (c.t - (u.vt || -9) > 0.7) { u.vt = c.t; de(c, ses === 'vurul' ? 'vurul' : ses, { k: u.k, b: u.b, v: u.vb, c: yuv(u.can) }, u.k); u.vb = 0; }
  if (on > u.tam * 0.3 && u.can <= u.tam * 0.3) de(c, 'azcan', { k: u.k, c: yuv(u.can) }, u.k); return v;
}
function dustu(c, u) {
  const p = { k: u.k, n: u.n, b: u.b }; u.ates = 0; u.yol = null; u.siper = 0; u.ks = 0;
  if (u.w === 'm') { if (u.pat) return bit(c, 'e', 'patron'); de(c, 'koruma', p); return; }
  u.hak--; c.ist.dus++; de(c, 'opdustu', { ...p, v: u.hak }); c.U.filter((x) => x.w === 'm').forEach((x) => { x.tek.forEach((t) => { t[1] = Math.max(0, t[1] - 6); }); x.kac = Math.max(0, x.kac - 6); if (x.pat) x.can = Math.min(x.tam, x.can + 40); });
  const y = c.B.map((B, i) => [i, B.d.reduce((t, x, j) => t + (x > 0 ? B.tam[j] - x : 0), 0)]).filter(([i, e]) => e > 0 && isler(c, i)).sort((a, b) => b[1] - a[1])[0]; if (y) { const B = c.B[y[0]]; let o = 60; B.d.forEach((x, j) => { if (x > 0) { const e = Math.min(o, Math.max(0, B.tam[j] - x)); B.d[j] += e; o -= e; } }); }
  if (u.hak > 0) u.don = 4; else if (!c.U.some((x) => x.w === 'e' && (canli(x) || x.hak > 0))) bit(c, 'm', 'ekip');
}
function yenile(c, u) { const y = birim(c, { k: u.k, w: 'e', yuva: u.yuva0 }, u.hak, u.n); Object.assign(u, y, { yeni: 1.5, don: 0, bot: u.bot }); de(c, 'yeni', { k: u.k, n: u.n }, 'e'); }
function duvarVur(c, b, a, v, kim) {
  const B = c.B[b]; if (B.d[a] <= 0) return; B.d[a] = Math.max(0, B.d[a] - v); if (B.d[a] > 0) return; c.ist.duvar++; de(c, a === 0 || a === 3 ? 'kapiyik' : 'duvaryik', { b, a });
  if (B.d.every((x) => x <= 0) && !B.har) { B.har = 1; B.el = 0; B.tut = 0; de(c, 'harabe', { b }); if (b === CEPHANE) { ikmal(c, 1, 0); de(c, 'ikmal', {}, 'e'); } }
}
const ikmal = (c, n, es) => taraf(c, 'e').forEach((u) => { u.sar = u.sar.map((x, i) => x + (n === 1 ? 1 : SILAH[u.sil[i]].agir ? 2 : n)); if (es) u.es = u.es.map(([x, q]) => [x, q + 1]); });
function aygitVur(c, l, x, v) { x.can -= v; if (x.can > 0) return; c[l] = c[l].filter((y) => y !== x); de(c, l === 'T' ? 'taretdus' : 'dronduss', { b: x.b, a: x.a }); }
function patla(c, b, a, v, { duvar = 0, yan = 0, ates } = {}) {
  if (duvar) { c.B[b].may[a] = 0; duvarVur(c, b, a, duvar); }
  c.U.forEach((u) => { if (canli(u) && duran(u) && u.b === b && u.w === 'm') { const k = u.a === a ? 1 : gorur(c, b, a, b, u.a) ? yan : 0; if (k) { if (u.siper && k === 1) { u.siper = 0; de(c, 'siperyandi', { k: u.k }, u.k); } vur(c, u, v * k); } } });
  c.T.slice().forEach((t) => { if (t.b === b && t.a === a) aygitVur(c, 'T', t, v); }); if (!ates) c.D.slice().forEach((d) => { if (d.b === b && d.a === a && d.yol <= 0) aygitVur(c, 'D', d, v); });
}
function yakit(c) {
  const B = c.B[YAKIT]; if (B.sif) return; B.sif = 1; de(c, 'yakit', { b: YAKIT }); c.U.forEach((u) => { if (canli(u) && duran(u) && u.b === YAKIT) { u.siper = 0; vur(c, u, 90); } });
  c.T.slice().filter((t) => t.b === YAKIT).forEach((t) => aygitVur(c, 'T', t, 90)); c.D.slice().filter((t) => t.b === YAKIT).forEach((t) => aygitVur(c, 'D', t, 90)); [0, 1, 2, 3].forEach((a) => duvarVur(c, YAKIT, a, 60));
}
function bit(c, w, neden) { if (c.bitti) return; c.bitti = { w, neden }; }

// ---- girdi
const yokDe = (c, u, kod, p) => { de(c, kod, { k: u.k, ...p }, u.k); return false; };
function gonder(c, u, b, a, sn, x) { u.yol = { b, a, kalan: sn, tam: sn, ic: b === u.b ? 1 : 0, ...x }; u.siper = 0; u.ates = 0; u.h = null; }
export function girdi(c, k, g) {
  const u = c.U.find((x) => x.k === k); if (!u || c.t < 0 || c.dur > 0 || c.bitti || !g) return false; const e = u.w === 'e', yer = Number.isInteger(g.b) && g.b >= 0 && g.b < 10, alan = Number.isInteger(g.a) && g.a >= 0 && g.a < 4;
  if (g.k === 'tek') return !e && yer && alan ? teknoloji(c, u, g.i, g.b, g.a) : false; if (!canli(u)) return false;
  switch (g.k) {
    case 'git': return yer && alan ? git(c, u, g.b, g.a) : false;
    case 'siper': if (!u.yol && u.b < 0) return yokDe(c, u, 'olmaz', { x: 'sokak' }); if (u.ks > 0) return yokDe(c, u, 'kalkanli'); if (u.yol && (u.yol.arac || u.yol.giz)) return false; u.siper = u.siper ? 0 : 1; de(c, u.yol ? (u.siper ? 'dur' : 'devam') : u.siper ? 'siper' : 'sipercik', { k }, k); return true;
    case 'kalkan': if (!e) return false; if (u.ks > 0) { u.ks = 0; u.kb = KBEK; de(c, 'kalkanind', { k }, k); return true; } if (u.kb > 0) return yokDe(c, u, 'bekle', { v: Math.ceil(u.kb) }); if (u.kh <= 0) return yokDe(c, u, 'kalkanyok'); u.kh--; u.ks = KSURE; u.kc = KALKAN; u.ates = 0; de(c, 'kalkan', { k, b: u.b }, k); return true;
    case 'silah': { const n = u.sil.length; u.s = (u.s + 1) % n; u.dol = 0; u.bek = Math.max(u.bek, 0.4); const s = u.sil[u.s]; de(c, 'silah', { k, s, v: u.mer[u.s] ?? 0, x: u.sar[u.s] ?? 0 }, k); hedefSec(c, u); return true; }
    case 'esya': if (!u.es.length) return yokDe(c, u, 'esyayok'); u.e = (u.e + 1) % u.es.length; de(c, 'esya', { k, s: u.es[u.e][0], v: u.es[u.e][1] }, k); return true;
    case 'hedef': { const l = hedefler(c, u); if (!l.length) return yokDe(c, u, 'hedefyok'); const i = l.findIndex((x) => x.id === u.h), y = g.id ? l.find((x) => x.id === g.id) : l[(i + (g.y === -1 ? -1 : 1) + l.length * 2) % l.length]; if (!y) return false; u.h = y.id; de(c, 'hedef', { k, h: hedefOzet(c, u, y) }, k); return true; }
    case 'ates': if (u.ates) { u.ates = 0; de(c, 'ateskes', { k }, k); return true; } if (u.yol) return yokDe(c, u, 'olmaz', { x: 'yol' }); if (u.ks > 0) return yokDe(c, u, 'kalkanli'); hedefSec(c, u); if (!u.h) return yokDe(c, u, 'hedefyok'); u.ates = 1; return true;
    case 'at': return at(c, u, g);
    case 'sinyal': { const q = c.t - (u.sin || -9); if (q < 3) return false; u.sin = c.t; de(c, 'sinyal', { k, n: u.n || (u.pat ? 0 : 1), b: u.b, a: u.a, c: yuv(u.can) }, u.w); return true; }
  } return false;
}
export const hedefOzet = (c, u, x) => [x.tur, x.b, x.a, yuv(x.can), x.b === u.b && x.a === u.a ? 1 : 0, x.yol ? 1 : 0];
function git(c, u, b, a) {
  if (u.w === 'e') {
    if (!u.yol && u.b === b && u.a === a) return yokDe(c, u, 'ayni'); if (!girilir(c, b, a, 'e') || (a === 3 && u.b !== b)) return yokDe(c, u, 'kapali', { a: a === 3 && girilir(c, b, 2, 'e') ? 3 : 2 });
    let sn = yolSn(c, u.b, b); if (u.yol && !u.yol.ic) { const gec = u.yol.tam - u.yol.kalan; sn = u.yol.b === b ? u.yol.kalan : Math.max(2.5, Math.min(10, sn * 0.5 + gec * 0.5 + 2)); }
    if (silahi(u).agir) sn += 0.8; gonder(c, u, b, a, sn); if (silahi(u).agir) u.yol.tam = sn; de(c, 'yola', { k: u.k, b, a, v: Math.round(sn) }, u.k); return true;
  }
  if (u.yol) return yokDe(c, u, 'olmaz', { x: 'yol' }); if (u.b === b && u.a === a) return yokDe(c, u, 'ayni');
  if (u.b === b) { gonder(c, u, b, a, 2.5); de(c, 'yola', { k: u.k, b, a, v: 3 }, u.k); return true; }
  const t = u.kac <= 0 && isler(c, TUNEL) ? 'tunel' : u.kac <= 0 && isler(c, GARAJ) ? 'arac' : null, sn = t ? 5.5 : yolSn(c, u.b, b), gor = belli(c, 'e', u);
  if (t) u.kac = KACBEK; if (u.pat) { if (t === 'tunel') { if (gor) de(c, 'tunel', { k: u.k, b, a }); else de(c, 'tunel', { k: u.k, b, a }, 'm'); } else if (t) de(c, 'arac', { k: u.k, b, a }); else { de(c, 'yola', { k: u.k, b, a, v: Math.round(sn) }, u.k); if (gor) de(c, 'kacti', { b: u.b }, 'e'); } } else de(c, 'yola', { k: u.k, b, a, v: Math.round(sn) }, u.k);
  gonder(c, u, b, a, sn, t === 'tunel' ? { giz: 1 } : t ? { arac: 1 } : {}); if (u.pat) { c.sonGor = null; c.izT = Math.min(c.izT, 12); } return true;
}
function at(c, u, g) {
  const s = u.es[u.e]; if (!s || s[1] <= 0) { const i = u.es.findIndex((x) => x[1] > 0); if (i < 0) return yokDe(c, u, 'esyayok'); u.e = i; de(c, 'esya', { k: u.k, s: u.es[i][0], v: u.es[i][1] }, u.k); return false; }
  const id = s[0]; if (u.ks > 0) return yokDe(c, u, 'kalkanli'); if (u.el > 0) return false; const bitir = (kod, p, kime = u.k) => { s[1]--; u.el = 0.9; de(c, kod, { k: u.k, b: u.b, a: u.a, ...p }, kime); if (s[1] <= 0) { const i = u.es.findIndex((x) => x[1] > 0); if (i >= 0) u.e = i; } return true; };
  if (id === 'kit') { if (u.can >= u.tam) return false; u.can = Math.min(u.tam, u.can + 60); return bitir('iyiles', { c: yuv(u.can) }); }
  if (id === 'kanca') { const b = u.yol && !u.yol.ic ? u.yol.b : u.b; if (b < 0 || (!u.yol && u.a === 1)) return yokDe(c, u, 'ayni'); u.yol = null; u.b = b; gonder(c, u, b, 1, 1.5); u.yol.ic = 1; return bitir('kanca', { b, a: 1 }); }
  if (id === 'sahte') { const b = Number.isInteger(g.b) && g.b >= 0 && g.b < 10 ? g.b : -1; if (b < 0) return false; c.sahte = { b, sn: 40 }; c.izT = Math.min(c.izT, 3); return bitir('sahte', { b }); }
  if (u.yol || u.b < 0) return yokDe(c, u, 'olmaz', { x: u.yol ? 'yol' : 'sokak' });
  if (id === 'gaz') { c.B[u.b].gaz[u.a] = 5; return bitir('gaz', {}, undefined); }
  if (id === 'emp') { const y = c.D.filter((d) => d.b === u.b || (d.b >= 0 && uzaklik(c, d.b, u.b) === 1)), n = y.length + c.P.length; y.forEach((d) => aygitVur(c, 'D', d, 999)); if (c.P.length) { c.P = []; de(c, 'preddus', {}); } c.B[u.b].may = [0, 0, 0, 0]; c.T.forEach((t) => { if (t.b === u.b) t.kor = Math.max(t.kor, 3); }); return bitir('emp', { v: n }); }
  hedefSec(c, u); const h = hedefi(c, u); if (!h) return yokDe(c, u, 'hedefyok'); const { b, a } = h;
  if (id === 'molotof') { c.B[b].ates[a] = 6; if (b === YAKIT) yakit(c); return bitir('molotof', { b, a }, undefined); }
  if (id === 'c4') { if (b !== u.b) return yokDe(c, u, 'hedefyok'); c.C.push({ b, a, sn: 2.5 }); de(c, 'c4bip', { b }); return bitir('c4', { b, a }); }
  if (id === 'flas') { c.T.forEach((t) => { if (t.b === b) t.kor = 4; }); c.D.forEach((d) => { if (d.b === b) d.kor = 4; }); c.U.forEach((x) => { if (x.w === 'm' && canli(x) && duran(x) && x.b === b && (x.a === a || gorur(c, b, a, b, x.a))) { x.kor = 3; de(c, 'kor', { k: x.k }, x.k); } }); return bitir('flas', { b, a }, undefined); }
  if (id === 'roket') { const t = h.tur; bitir('roket', { b, a }, undefined); if (t === 'duvar') patla(c, b, a, 130, { duvar: 130, yan: 0.4 }); else { const ins = h.id[0] === 'u'; if (ins) { const x = c.U.find((q) => `u${q.k}` === h.id); if (!duran(x)) vur(c, x, x.yol.arac ? 130 : 90); } patla(c, b, a, ins ? 95 : 130, { yan: 0.4 }); duvarVur(c, b, a, 65); } if (b === YAKIT) yakit(c); return true; }
  return false;
}
function taretKur(c, b, a) { c.T.push({ no: ++c.id, b, a, can: 90, kor: 0, bek: 0, h: null }); }
function teknoloji(c, u, i, b, a) {
  const t = Number.isInteger(i) && u.tek[i]; if (!t) return false; const [id] = t, hayir = (x) => yokDe(c, u, 'olmaz', { x }); if (t[1] > 0) return yokDe(c, u, 'bekle', { v: Math.ceil(t[1]) }); if (TEKNO[id][2] && t[2] <= 0) return hayir('bitti'); const B = c.B[b], p = { k: u.k, b, a };
  const kullan = () => { t[1] = TEKNO[id][1] * (TEKNO[id][2] ? 1 : isler(c, KUMAR) ? 1 : 1.3) * (id === 'taret' && !isler(c, CEPHANE) ? 1.8 : 1); if (TEKNO[id][2]) t[2]--; return true; };
  if (id === 'dron') { if (!isler(c, HANGAR)) return hayir('hangar'); c.D.push({ no: ++c.id, b, a: 0, can: 65, yol: 3, sn: 14, kor: 0, bek: 0, u: u.k }); de(c, 'dron', p, u.k); de(c, 'dron', { b, a }, 'e'); return kullan(); }
  if (id === 'predator') { if (!isler(c, HANGAR)) return hayir('hangar'); if (a > 1) return hayir('acik'); const sn = isler(c, RADAR) ? 2.8 : 3.5; c.P.push({ b, a, sn }); de(c, 'predyolla', p, u.k); const l = tehlikede(c, b, a); c.U.forEach((x) => { if (x.w === 'e' && canli(x)) de(c, 'predkilit', { b, a, v: String(sn).replace('.', ','), ...(l.includes(x) ? { k: x.k } : {}) }, x.k); }); return kullan(); }
  if (id === 'tarayici') { const l = c.U.filter((x) => x.w === 'e' && canli(x) && (x.b === b || (sokakta(x) && x.yol.b === b))); l.forEach((x) => { x.gor = 6; x.boz = 4; de(c, 'bozucu', { k: x.k }, x.k); }); de(c, 'termal', { ...p, a: l[0] && l[0].a >= 0 ? l[0].a : 0, v: l.length }, u.k); return kullan(); }
  if (B.har) return hayir('yikik'); if (B.el) return hayir('ele');
  if (id === 'taret') { if (c.T.length >= 4) return yokDe(c, u, 'taretdolu'); if (c.T.some((x) => x.b === b && x.a === a)) return hayir('var'); if (icinde(c, b, a).some((x) => x.w === 'e')) return hayir('dusman'); taretKur(c, b, a); de(c, 'taret', p, 'm'); de(c, 'taret', { b, a, u: 1 }, 'e'); return kullan(); }
  if (id === 'kepenk') { if (B.kep[a]) return hayir('var'); B.kep[a] = 1; B.d[a] += 80; B.tam[a] = Math.max(B.tam[a], B.d[a]); de(c, 'kepenk', p, 'm'); de(c, 'kepenk', { b, a }, 'e'); return kullan(); }
  if (id === 'mayin') { if (B.may[a]) return hayir('var'); if (icinde(c, b, a).some((x) => x.w === 'e')) return hayir('dusman'); B.may[a] = 1; de(c, 'mayin', p, 'm'); return kullan(); } return false;
}
const tehlikede = (c, b, a) => c.U.filter((x) => x.w === 'e' && canli(x) && (x.yol ? x.yol.b === b && !x.yol.ic : x.b === b && x.a === a));

// ---- adım
export function adim(c) {
  if (c.bitti) return; if (c.dur > 0) { c.dur -= DT; return; } const on = c.t; c.t += DT; if (c.t < 0) { if (Math.ceil(-on) !== Math.ceil(-c.t) && c.t > -3) de(c, 'gerisay', { v: Math.ceil(-c.t) }); return; } if (on < 0) de(c, 'basla');
  const kal = c.sure - c.t, dk = Math.ceil(kal / 60); if (kal <= 0) return bit(c, 'm', 'sure'); if (dk !== c.dk) { if (c.dk && (dk % 2 === 0 || dk < 3) && dk) de(c, 'dakika', { v: dk }); c.dk = dk; } if (kal <= 10 && !c.on) { c.on = 1; de(c, 'onsn'); }
  c.U.forEach((u) => birimAdim(c, u)); c.T.slice().forEach((t) => taretAdim(c, t)); c.D.slice().forEach((d) => dronAdim(c, d));
  c.P = c.P.filter((p) => { p.sn -= DT; if (p.sn > 0) return true; const l = tehlikede(c, p.b, p.a); if (l.length) { de(c, 'predvur', { b: p.b, v: 130 }); l.forEach((u) => vur(c, u, 130)); } else de(c, 'predbos', { b: p.b }); duvarVur(c, p.b, p.a, 40); return false; });
  c.C = c.C.filter((x) => { x.sn -= DT; if (x.sn > 0) return true; de(c, 'c4patla', { b: x.b }); patla(c, x.b, x.a, 45, { duvar: 140, yan: 0.4 }); return false; });
  c.B.forEach((B, b) => {
    for (let a = 0; a < 4; a++) {
      if (B.ates[a] > 0) { const e = Math.ceil(B.ates[a]); B.ates[a] = Math.max(0, B.ates[a] - DT); if (Math.ceil(B.ates[a]) !== e) { icinde(c, b, a).filter((u) => u.w === 'm').forEach((u) => { if (u.siper) { u.siper = 0; de(c, 'siperyandi', { k: u.k }, u.k); } vur(c, u, 15, { ses: 'yanma' }); }); c.T.slice().filter((t) => t.b === b && t.a === a).forEach((t) => aygitVur(c, 'T', t, 15)); } }
      if (B.gaz[a] > 0) { const e = Math.ceil(B.gaz[a]); B.gaz[a] = Math.max(0, B.gaz[a] - DT); if (Math.ceil(B.gaz[a]) !== e) icinde(c, b, a).filter((u) => u.w === 'e').forEach((u) => vur(c, u, 12, { ses: 'zehir' })); }
    }
    if (B.har) return; const l = icinde(c, b, 2).filter((u) => !u.yol), w = B.el ? 'm' : 'e', dost = l.filter((u) => u.w === w), karsi = l.some((u) => u.w !== w) || (w === 'e' && c.T.some((t) => t.b === b && t.a === 2)); // merkez kontrolü
    if (dost.length && !karsi) { if (!B.tut) de(c, 'tut', { k: dost[0].k, b, v: TUT }, dost[0].k); B.tut += DT; B.tw = w; if (B.tut >= TUT) { B.tut = 0; ele(c, b, w); } } else if (B.tut) { if (dost.length) de(c, 'tutbit', { k: dost[0].k }, dost[0].k); B.tut = 0; }
  });
  if (c.sahte && (c.sahte.sn -= DT) <= 0) c.sahte = null; iz(c);
}
function iz(c) {
  const p = c.U.find((u) => u.pat); if (duran(p) && belli(c, 'e', p)) { if (!c.sonGor || c.sonGor.b !== p.b || c.sonGor.a !== p.a || c.t - c.sonGor.t > 12) de(c, 'patrongor', { b: p.b, a: p.a }); c.sonGor = { b: p.b, a: p.a, t: c.t }; c.izT = 20; return; }
  if ((c.izT -= DT) > 0 || p.yol) return; c.izT = 20; const b = c.sahte && r(c) < 0.7 ? c.sahte.b : p.b; c.iz = { b, t: c.t }; de(c, 'iz', { b }, 'e');
}
function ele(c, b, w) {
  const B = c.B[b]; B.el = w === 'e' ? 1 : 0; if (w === 'm') { de(c, 'geri', { b }); return; } c.ist.ele++; de(c, 'ele', { b }); if (B.odul) return; B.odul = 1; const l = taraf(c, 'e');
  if (b === HANGAR || b === YAKIT) l.forEach((u) => { u.kh++; }); if (b === CEPHANE) { ikmal(c, 3, 1); de(c, 'ikmal', {}, 'e'); } if (b === KUMAR || b === GARAJ || b === OTEL) l.forEach((u) => { u.can = Math.min(u.tam, u.can + 40); });
  if (b === LIMAN) l.forEach((u) => ['roket', 'emp'].forEach((id) => { const x = u.es.find((y) => y[0] === id); if (x) x[1]++; else u.es.push([id, 1]); }));
  if (b === MALIKANE || b === HANGAR || b === RADAR) { const p = c.U.find((u) => u.pat); p.gor = b === RADAR ? 6 : 2; if (!p.yol) { c.sonGor = { b: p.b, a: p.a, t: c.t }; de(c, 'patrongor', { b: p.b, a: p.a }); } }
  c.T.slice().filter((t) => t.b === b).forEach((t) => aygitVur(c, 'T', t, 999));
}
function birimAdim(c, u) {
  if (!u.yuva0) u.yuva0 = u.sil.filter((x) => x !== 'yedek').concat(u.es.map((x) => x[0])); for (const x of ['ks', 'kb', 'bek', 'kor', 'boz', 'gor', 'kac', 'yeni', 'aci', 'el']) if (u[x] > 0) { u[x] = Math.max(0, u[x] - DT); if (!u[x]) { if (x === 'ks') { u.kb = KBEK; de(c, 'kalkanind', { k: u.k }, u.k); } if (x === 'kac') de(c, 'kachazir', { k: u.k }, u.k); } }
  u.tek.forEach((t) => { if (t[1] > 0) { t[1] = Math.max(0, t[1] - DT); if (!t[1] && !TEKNO[t[0]][2]) de(c, 'hazir', { k: u.k, s: t[0] }, u.k); } });
  if (!canli(u)) { if (u.don > 0 && (u.don -= DT) <= 0) yenile(c, u); return; }
  if (u.w === 'm' && !u.yol) { if (isler(c, CEPHANE) && c.t - (u.ikm || 0) > 45) { u.ikm = c.t; let y = 0; u.sar.forEach((x, i) => { if (x < SILAH[u.sil[i]].sar) { u.sar[i]++; y = 1; } }); if (y) de(c, 'ikmal', { k: u.k }, u.k); } const x = c.U.filter((q) => q.w === 'e' && canli(q) && belli(c, 'm', q)); x.forEach((q) => { if (!q.gb || c.t - q.gb > 15) de(c, 'yerin', { n: q.n, b: q.yol ? q.yol.b : q.b, a: q.yol ? undefined : q.a }, 'm'); q.gb = c.t; }); }
  if (u.yol) { if (u.siper) return; u.yol.kalan -= DT; if (u.yol.kalan <= 0) vardi(c, u); return; }
  if ((u.tt = (u.tt || 0) - DT) <= 0) { u.tt = 0.5; const l = hedefler(c, u).filter((x) => x.tur !== 'duvar'), on = u.bil || []; const y = l.find((x) => !on.includes(x.id) && x.id !== u.h); u.bil = l.map((x) => x.id); if (y && u.bilYer === `${u.b}${u.a}`) de(c, 'tehdit', { k: u.k, b: u.b, h: hedefOzet(c, u, y) }, u.k); u.bilYer = `${u.b}${u.a}`; }
  if (u.dol > 0) { u.dol -= DT; if (u.dol <= 0) { u.dol = 0; u.mer[u.s] = silahi(u).mer; u.sar[u.s]--; de(c, 'dolu', { k: u.k, v: u.mer[u.s] }, u.k); } else return; }
  if (!u.ates || u.ks > 0 || u.bek > 0 || u.kor > 1.5) return; const l = hedefler(c, u); let h = hedefi(c, u, l);
  if (!h) { u.h = null; hedefSec(c, u); h = hedefi(c, u); if (!h || (h.tur === 'duvar' && u.sonTur !== 'duvar')) { u.ates = 0; if (h) de(c, 'hedef', { k: u.k, h: hedefOzet(c, u, h) }, u.k); else de(c, 'ateskes', { k: u.k }, u.k); return; } de(c, 'hedef', { k: u.k, h: hedefOzet(c, u, h) }, u.k); }
  u.sonTur = h.tur; atesEt(c, u, h);
}
function vardi(c, u) {
  const { b, a, giz } = u.yol; u.b = b; u.a = a; u.yol = null; const B = c.B[b]; let x = ''; if (u.w === 'e' && !girilir(c, b, a, 'e')) { u.a = 0; }
  if (giz) x = ''; const l = hedefler(c, u); u.h = null; hedefSec(c, u); de(c, 'vardi', { k: u.k, b, a: u.a, h: u.h && hedefi(c, u, l) ? hedefOzet(c, u, hedefi(c, u, l)) : null, x }, u.k);
  if (u.w === 'e' && B.may[u.a]) { B.may[u.a] = 0; const on = u.can; vur(c, u, 75); de(c, 'mayinpat', { k: u.k, b, a: u.a, c: yuv(u.can) }); if (on > 0 && u.can > 0) u.siper = 0; }
}
function atesEt(c, u, h) {
  const id = u.sil[u.s], s = SILAH[id]; let n = s.seri || 1; if (!s.yedek) { if (u.mer[u.s] <= 0) return sarjor(c, u); n = Math.min(n, u.mer[u.s]); u.mer[u.s] -= n; } u.bek = s.hiz * (s.seri || 1);
  de(c, 'ates', { k: u.k, b: u.b, s: id }, undefined); if (u.w === 'e' && !s.sessiz && isler(c, RADAR)) u.gor = Math.max(u.gor, 3); if (u.w === 'm' && u.pat) u.gor = Math.max(u.gor, 1);
  let v = s.h * n * (u.kor > 0 && !s.termal ? 0.3 : 1) * (u.boz > 0 && !s.termal ? 0.5 : 1); const ayni = h.b === u.b && h.a === u.a; if (s.yakin && !ayni) v *= 0.45; if (u.siper) v *= 0.9;
  if (h.tur === 'duvar') { v *= (s.duvar || s.kapi || 0.25); duvarVur(c, h.b, h.a, v); if (!u.dt || c.t - u.dt > 1) { u.dt = c.t; de(c, 'duvar', { k: u.k, b: h.b }, u.k); } }
  else if (h.tur === 'taret' || h.tur === 'dron') { const L = h.tur === 'taret' ? 'T' : 'D', x = c[L].find((q) => q.no === +h.id.slice(1)); de(c, 'isabet', { k: u.k, b: h.b }, u.k); if (x) aygitVur(c, L, x, v * (s.zirh || 1) * 0.8); }
  else { const x = c.U.find((q) => `u${q.k}` === h.id); de(c, 'isabet', { k: u.k, b: h.b }, u.k); vur(c, x, v * ISABET[u.w] * (x.pat && s.zirh ? s.zirh : 1) * (x.yol ? 0.6 : 1), { mermi: 1, kim: u.k }); }
  if (!s.yedek && u.mer[u.s] <= 0) sarjor(c, u);
}
function sarjor(c, u) {
  const s = silahi(u); if (u.sar[u.s] > 0) { u.dol = s.dol; de(c, 'sarjor', { k: u.k, b: u.b, v: u.sar[u.s] - 1 }, u.k, s.agir ? 'sarjoruzun' : undefined); return; }
  const i = u.sil.findIndex((x, j) => x !== 'yedek' && (u.mer[j] > 0 || u.sar[j] > 0)); u.s = i >= 0 ? i : u.sil.length - 1; if (i >= 0) de(c, 'silah', { k: u.k, s: u.sil[i], v: u.mer[i], x: u.sar[i] }, u.k); else de(c, 'bos', { k: u.k }, u.k);
}
function taretAdim(c, t) {
  if (t.kor > 0) { t.kor -= DT; return; } if (t.bek > 0) { t.bek -= DT; return; } const l = c.U.filter((u) => u.w === 'e' && canli(u) && duran(u) && gorur(c, t.b, t.a, u.b, u.a)); if (!l.length) { t.h = null; return; }
  const u = l.find((x) => x.k === t.h) || l[0]; if (t.h !== u.k) { t.h = u.k; t.bek = 1; de(c, 'taretuyan', { k: u.k, b: t.b }, u.k); return; } t.bek = 1; de(c, 'taretates', { b: t.b }); vur(c, u, TARETV, { mermi: 1 });
}
function dronAdim(c, d) {
  if (d.yol > 0) { d.yol -= DT; return; } if (d.kor > 0) { d.kor -= DT; return; } if ((d.sn -= DT) <= 0) { c.D = c.D.filter((x) => x !== d); de(c, 'dronbit', { b: d.b }, 'm'); return; } if (d.bek > 0) { d.bek -= DT; return; }
  const l = c.U.filter((u) => u.w === 'e' && canli(u) && (!duran(u) ? sokakta(u) && (u.b === d.b || u.yol.b === d.b) : u.b === d.b && u.a < 3)); if (!l.length) { d.h = null; return; } const u = l.find((x) => x.k === d.h) || l[0]; u.gor = Math.max(u.gor, 3);
  if (d.h !== u.k) { d.h = u.k; d.bek = 1; d.a = duran(u) ? Math.max(0, u.a) : 0; de(c, 'dronbul', { b: d.b, a: d.a }, 'm'); de(c, 'dronbul', { k: u.k, b: d.b, a: d.a }, u.k); return; } d.a = duran(u) ? Math.max(0, u.a) : 0; d.bek = 1; de(c, 'dronates', { b: d.b }); vur(c, u, DRONV, { mermi: 1 });
}

// ---- botlar. z: 0 kolay, 1 orta, 2 zor
export function bot(c, k, z = 1) {
  const u = c.U.find((x) => x.k === k); if (!u || c.t < 0 || c.dur > 0 || c.bitti) return; const o = (u.bot = u.bot || { t: 0 }); if (o.t > 0) { o.t -= DT; return; } o.t = [1.1, 0.7, 0.45][z] + r(c) * 0.4;
  if (u.w === 'e') { if (canli(u)) botE(c, u, z, o); } else botM(c, u, z, o);
}
const varE = (u, id) => { const i = u.es.findIndex((x) => x[0] === id && x[1] > 0); return i; }, atE = (c, u, id, g) => { const i = varE(u, id); if (i < 0 || u.el > 0) return false; u.e = i; return girdi(c, u.k, { k: 'at', ...g }); };
function botE(c, u, z, o) {
  const G = (g) => girdi(c, u.k, g), P = c.P.find((p) => tehlikede(c, p.b, p.a).includes(u)), pat = c.U.find((x) => x.pat), biliyor = c.sonGor && c.t - c.sonGor.t < 25 && (!pat.yol || c.sonGor.t > c.t - 3), iz = c.iz && c.t - c.iz.t < 40 ? c.iz.b : -1;
  if (P) { if (atE(c, u, 'emp')) return; if (!u.yol && z && girilir(c, u.b, 2, 'e') && u.a < 2 && P.sn > 2.5) return void G({ k: 'git', b: u.b, a: 2 }); if (P.sn < 2 && u.kb <= 0 && u.kh > 0 && u.ks <= 0) return void G({ k: 'kalkan' }); if (u.ks > 0) return; }
  if (u.can < u.tam - 60 && atE(c, u, 'kit')) return; if (u.can < u.tam * 0.4 && u.aci > 0 && u.kb <= 0 && u.kh > 0 && r(c) < [0.3, 0.6, 0.8][z]) return void G({ k: 'kalkan' });
  let hb = biliyor ? c.sonGor.b : iz >= 0 ? iz : o.hb ?? MALIKANE; if (c.t < 20) hb = MALIKANE; if (hb !== u.b && o.bos === hb && c.t - (o.bosT || 0) < 18) hb = o.hb ?? hb;
  const mal = c.t < 200 && isler(c, CEPHANE) && u.sar.every((x) => x === 0); if (mal && !biliyor) hb = CEPHANE; o.hb = hb;
  if (u.yol) { if (!u.yol.ic && u.yol.b !== hb && u.yol.kalan > 3 && biliyor) G({ k: 'git', b: hb, a: 0 }); else if (!u.yol.ic && r(c) < 0.5) atE(c, u, 'kanca'); return; }
  if (u.b !== hb && !c.D.some((d) => d.b === u.b)) return void G({ k: 'git', b: hb, a: girilir(c, hb, 2, 'e') && z && r(c) < 0.6 ? 2 : r(c) < 0.75 ? 0 : 1 });
  const l = hedefler(c, u), can = l.filter((x) => x.tur !== 'duvar'), ins = can.filter((x) => x.id[0] === 'u'), B = u.b >= 0 ? c.B[u.b] : null; if (!B) return void G({ k: 'git', b: hb, a: 0 });
  if (can.length) {
    const y = ins[0] || can.slice().sort((p, q) => ONCE[p.tur] - ONCE[q.tur])[0]; u.h = y.id; if (y.id[0] === 'u') { if (c.B[y.b].ates[y.a] <= 0 && atE(c, u, 'molotof')) return; if (r(c) < 0.6 && atE(c, u, 'roket')) return; if (r(c) < 0.5 && atE(c, u, 'flas')) return; if (r(c) < 0.3 && atE(c, u, 'c4')) return; } else if (y.tur === 'taret' && r(c) < 0.4 && c.T.some((t) => t.b === y.b && t.kor <= 0) && atE(c, u, 'flas')) return;
    if (y.id[0] === 'u' && silahi(u).yakin && y.a !== u.a && girilir(c, y.b, y.a, 'e') && r(c) < 0.4) return void G({ k: 'git', b: y.b, a: y.a });
    const ayni = y.b === u.b && y.a === u.a, iy = u.sil.map((x, i) => [i, x]).filter(([i, x]) => x === 'yedek' ? 0 : u.mer[i] > 0 || u.sar[i] > 0).sort((p, q) => (SILAH[q[1]].yakin ? (ayni ? 1 : -1) : 0) - (SILAH[p[1]].yakin ? (ayni ? 1 : -1) : 0))[0]; if (iy && iy[0] !== u.s && u.dol <= 0 && r(c) < 0.6) return void G({ k: 'silah' });
    if (!u.siper && r(c) < 0.8) return void G({ k: 'siper' }); if (!u.ates) G({ k: 'ates' }); return;
  }
  // Görünen düşman yok: duvar aç, içeri gir, merkezi tut, bodruma in
  if (u.a === 2) { const bod = B.d[3] > 0; if (!bod && !o[`g${u.b}`]) { o[`g${u.b}`] = c.t; return void G({ k: 'git', b: u.b, a: 3 }); } if (!B.el && !B.har && B.tut < TUT && r(c) < 0.85 && !(bod && u.ates)) { if (bod && !u.ates) { u.h = 'w3'; if (varE(u, 'c4') >= 0 && !c.C.length) atE(c, u, 'c4'); else if (!c.C.length) G({ k: 'ates' }); } return; } if (bod) { u.h = 'w3'; if (varE(u, 'c4') >= 0 && !c.C.length) atE(c, u, 'c4'); else if (!c.C.length && !u.ates) G({ k: 'ates' }); return; } o.bos = u.b; o.bosT = c.t; o.hb = null; const y = BINA.map((_, i) => i).filter((i) => i !== u.b && isler(c, i)); if (y.length && r(c) < 0.35) { o.hb = sec(c, y); G({ k: 'git', b: o.hb, a: 0 }); } return; }
  if (u.a === 3) return void G({ k: 'git', b: u.b, a: 2 }); if (girilir(c, u.b, 2, 'e')) return void G({ k: 'git', b: u.b, a: 2 }); if (c.C.some((x) => x.b === u.b)) return;
  u.h = `w${u.a === 1 ? 1 : B.d[0] > B.d[2] * 1.5 ? 2 : 0}`; if (varE(u, 'c4') >= 0) return void atE(c, u, 'c4'); if (varE(u, 'roket') >= 0 && r(c) < 0.7) return void atE(c, u, 'roket'); if (!u.ates) G({ k: 'ates' });
}
function botM(c, u, z, o) {
  const G = (g) => girdi(c, u.k, g), dus = c.U.filter((x) => x.w === 'e' && canli(x) && belli(c, 'm', x)), yer = (x) => [x.yol && !x.yol.ic ? x.yol.b : x.b, x.yol && !x.yol.ic ? 0 : x.a], pat = c.U.find((x) => x.pat);
  if (r(c) < [0.35, 0.6, 0.85][z]) u.tek.some(([id, bek, n], i) => {
    if (bek > 0 || (TEKNO[id][2] && n <= 0)) return false; const d = dus.length ? sec(c, dus) : null, y = d && yer(d), T = (b, a) => girdi(c, u.k, { k: 'tek', i, b, a });
    if (id === 'dron') return isler(c, HANGAR) && y && y[0] >= 0 && !c.D.some((q) => q.b === y[0]) ? T(y[0], 0) : false; if (id === 'predator') return isler(c, HANGAR) && y && y[0] >= 0 && y[1] < 2 ? T(y[0], Math.max(0, y[1])) : false; if (id === 'tarayici') return y && y[0] >= 0 && r(c) < 0.5 ? T(y[0], 0) : !y && r(c) < 0.2 ? T(pat.b, 0) : false;
    const b = pat.yol ? pat.yol.b : pat.b, B = c.B[b]; if (B.har || B.el) return false; const a = id === 'kepenk' ? [0, 2, 1, 3].find((q) => !B.kep[q] && (B.d[q] < B.tam[q] || c.t < 40)) : id === 'mayin' ? [2, 0, 3, 1].find((q) => !B.may[q]) : [2, 0, 1, 3].find((q) => !c.T.some((t) => t.b === b && t.a === q)); if (a === undefined || (id === 'taret' && (c.T.length >= 4 || c.T.filter((t) => t.b === b).length >= 2)) || (id === 'mayin' && r(c) < 0.6)) return false; return T(b, a);
  });
  if (!canli(u) || u.yol) return; const l = hedefler(c, u), B = c.B[u.b];
  if (l.length) {
    if (u.pat && (u.can < u.tam * [0.3, 0.45, 0.55][z] || (u.siper === 0 && B.ates[u.a] > 1)) && u.kac <= 0 && (isler(c, TUNEL) || isler(c, GARAJ))) return void kac(c, u, G); if (B.ates[u.a] > 1.5) return void G({ k: 'git', b: u.b, a: u.a === 2 ? 3 : 2 });
    if (l[0].a === u.a && atE(c, u, 'gaz')) return; u.h = l[0].id; if (!u.siper && r(c) < 0.8) return void G({ k: 'siper' }); if (!u.ates) G({ k: 'ates' }); return;
  }
  if (!u.siper) return void G({ k: 'siper' }); if (B.ates[u.a] > 1.5) return void G({ k: 'git', b: u.b, a: u.a === 2 ? 3 : 2 });
  if (u.pat) { const yakin = dus.some((x) => yer(x)[0] === u.b); if (varE(u, 'sahte') >= 0 && !c.sahte && c.t > 25 && !yakin && r(c) < 0.05 * (z + 1)) return void atE(c, u, 'sahte', { b: sec(c, BINA.map((_, i) => i).filter((i) => i !== u.b)) }); if (yakin && girilir(c, u.b, 2, 'e') && u.kac <= 0 && u.can < u.tam * 0.75 && r(c) < 0.3) return void kac(c, u, G); if (yakin && u.a === 2 && r(c) < 0.05) G({ k: 'git', b: u.b, a: 3 }); return; }
  if (u.b !== pat.b && !pat.yol && r(c) < 0.5) return void G({ k: 'git', b: pat.b, a: r(c) < 0.6 ? 2 : 0 }); const gB = c.B.findIndex((x) => x.el); if (gB >= 0 && r(c) < 0.05) G({ k: 'git', b: gB, a: 2 });
}
function kac(c, u, G) { const e = c.U.filter((x) => x.w === 'e' && canli(x) && belli(c, 'm', x)).map((x) => (x.yol ? x.yol.b : x.b)).filter((x) => x >= 0), l = BINA.map((_, i) => i).filter((i) => i !== u.b && !c.B[i].har && !c.B[i].el && i !== YAKIT).map((i) => [i, e.reduce((t, j) => t + uzaklik(c, i, j), 0) + r(c) * 1.5]).sort((a, b) => b[1] - a[1]); G({ k: 'git', b: l.length ? l[0][0] : tam(c, 10), a: r(c) < 0.7 ? 2 : 3 }); }

// ---- ekrana giden durum
export function goster(c, k) {
  const u = c.U.find((x) => x.k === k), y = (x) => Math.round(x * 10) / 10, e = u.w === 'e', l = hedefler(c, u), es = c.U.filter((x) => x.w === u.w && x !== u && canli(x)), ds = c.U.filter((x) => x.w !== u.w && canli(x) && belli(c, u.w, x)), yol = (x) => (x.yol ? [x.yol.b, x.yol.a, y(x.yol.kalan), x.yol.tam, x.b] : 0);
  const aygit = (x) => !e || (u.b >= 0 && !u.yol && (gorur(c, u.b, u.a, x.b, x.a) || uzakGor(c, u, x.b, x.a) || x.b === u.b));
  return {
    t: y(c.t), w: u.w, pat: u.pat, kalan: Math.max(0, Math.ceil(c.sure - Math.max(0, c.t))), n: c.U.length, yer: c.yer,
    ben: { can: Math.ceil(u.can), tam: u.tam, b: u.b, a: u.a, yol: yol(u), siper: u.siper, ks: y(u.ks), kc: yuv(u.kc), kb: Math.ceil(u.kb), kh: u.kh, sil: u.sil[u.s], mer: u.mer[u.s] ?? 0, sar: u.sar[u.s] ?? 0, dol: y(u.dol), es: u.es[u.e] || 0, ates: u.ates, h: u.h, kor: y(u.kor), hak: u.hak, kac: Math.ceil(u.kac), don: y(u.don || 0) },
    tek: u.tek.map(([id, bek, n]) => [id, Math.ceil(bek), n]), hl: l.map((x) => [x.id, ...hedefOzet(c, u, x)]), kacis: isler(c, TUNEL) ? 'tunel' : isler(c, GARAJ) ? 'arac' : '',
    B: c.B.map((B, i) => [B.d.map((x, a) => (x <= 0 ? 0 : Math.max(1, Math.min(100, Math.round((x / B.tam[a]) * 100))))), B.el, B.har, B.ates.map((x) => (x > 0 ? 1 : 0)), !e ? B.may : 0, B.tut ? y(TUT - B.tut) : 0, [0, 1, 2, 3].filter((a) => girilir(c, i, a, u.w))]),
    es: es.map((x) => [x.n, x.pat, Math.ceil(x.can), x.b, x.a, yol(x)]), ds: ds.map((x) => [x.k, x.pat, Math.ceil(x.can), x.yol ? x.yol.b : x.b, x.yol ? 0 : x.a, x.n]), T: c.T.filter(aygit).map((t) => [t.b, t.a, Math.ceil(t.can), t.kor > 0 ? 1 : 0]), D: c.D.filter((d) => d.yol <= 0 && aygit(d)).map((d) => [d.b, d.a]), P: c.P.map((p) => [p.b, p.a, y(p.sn)]),
    pt: e ? (c.sonGor ? [c.sonGor.b, c.sonGor.a, Math.round(c.t - c.sonGor.t)] : c.iz ? [c.iz.b, -1, Math.round(c.t - c.iz.t)] : 0) : 0, hak: c.U.filter((x) => x.w === 'e').reduce((t, x) => t + x.hak, 0), pc: Math.ceil(c.U.find((x) => x.pat).can), sahte: c.sahte && !e ? c.sahte.b : -1,
  };
}
