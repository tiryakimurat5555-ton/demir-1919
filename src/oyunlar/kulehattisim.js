// Kule Hattı'nın motoru: zamanla ilerler (saniyede 10 adım), saf ve tohumludur. Veriler kulehattiveri.js, şartname belgeler/KULE-HATTI*.md
// x: köprüdeki yer, 0 birinci oyuncunun kulesi, 4 ikincinin; ana kaleler -0,7 ve 4,7. Köprü 0 iki oyuncuya da soldadır. U: birimler {i, k sahibi, l, x, c kart, h can, m tam can, a vuruşa kalan, …}
// Benim yorumlarım: kart kendi kulenin önüne iner (yapı kendi alanına), büyü en çok işe yarayacağı yere kendisi düşer. Yürüyüş şartnamedekinin PAY.yol katı yavaştır: hızlı birim kuleye 3 saniyede varıyor, ekran okuyucuyla duyup karşılık verilemiyordu.
// Kule okunun hasarı şartnamede yoktu (PAY.ok, PAY.kale). Rüzgar Büyücüsü'nün vuruşu hafifi yarım, ağırı çeyrek bölge iter (her vuruşta tam bölge itince karşısındaki hiç yürüyemiyordu). Kışla 2 yerine 1 piyade yollar. Yıldırım ve havan kuleye az işler.
// Gök Kartalı uçan bulamazsa kuleye vurur. Ani ölüm de bitmezse kulelerinin toplam canı çok olan kazanır. İki oyuncu aynı anda seçer, seçim süresi ayardadır.
// Ek paket: kement uçanı indirir (yr), ağ bir birimi bir kez bağlar (ko), kazıcı yer altındayken sahada yoktur (gel), gülle geç düşer (gul), mıknatıs tam değil PAY.mik bölge iter (tam bölgede ağırlar hiç ilerleyemiyordu), büyü gibi geçit de birimi kendi seçer, akrebin zehri saniyede 25'tir.
import { HAZIR, KART, KURAL, MADEN, NO, SAYI } from './kulehattiveri';
export const DT = 0.1, MAC = 180, ANI = 60;
export const PAY = { yol: 1.6, ok: 55, kale: 70, menzil: 1.25, hazirlan: 1, buyuKule: 0.35, havan: 0.75, itH: 0.5, itA: 0.25, mik: 0.5, kizak: 0.25 };
const R = (c) => { c.tohum = (c.tohum + 0x6d2b79f5) >>> 0; let x = c.tohum; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const sec = (c, l) => l[Math.floor(R(c) * l.length)], kar = (c, l) => { const y = l.slice(); for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(R(c) * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; } return y; };
const de = (c, k, kod, p) => { c.ol.push({ no: ++c.no, kod, ...(k === undefined ? {} : { k }), ...(p ? { p } : {}) }); }, ikisi = (c, kod, f) => [0, 1].forEach((k) => de(c, k, kod, f(k)));
export const kendi = (k, x) => (k ? 4 - x : x), dunya = kendi;
const kur_ = (c, a) => KURAL[c.kural][0] === a, TUM = Array.from({ length: SAYI }, (_, i) => i), sn = (i) => KART[i].sinif;
const vurur = (i) => KART[i].hedef === 'h' && sn(i) !== 's';
// Kalan kartları dengeli tamamlar: havaya vuran, ucuz kart, büyü ya da yapı eksik kalmaz
function tamamla(c, d, n = 8) {
  const l = d.slice(), kat = (f) => { if (l.length < n && !l.some(f)) { const y = TUM.filter((i) => !l.includes(i) && f(i)); if (y.length) l.push(sec(c, y)); } };
  kat(vurur); kat((i) => ['ok', 'alev', 'yildirim', 'buzul'].includes(KART[i].id)); kat((i) => KART[i].iksir <= 2); kat((i) => ['y', 'b', 'd'].includes(KART[i].hedef) && sn(i) !== 's' && sn(i) !== 'y');
  while (l.length < n) { const agir = l.reduce((a, i) => a + KART[i].iksir, 0) / l.length, y = TUM.filter((i) => !l.includes(i) && (agir > 4.2 ? KART[i].iksir <= 3 : agir < 3.2 ? KART[i].iksir >= 4 : true)); l.push(sec(c, y)); } return l;
}
const rastgele = (c) => { const l = []; for (const f of [(i) => sn(i) === 'g', (i) => sn(i) === 'u', (i) => vurur(i) && KART[i].menzil >= 0.7 && sn(i) !== 'u' && sn(i) !== 'y', (i) => sn(i) === 's', (i) => sn(i) === 'y']) l.push(sec(c, TUM.filter((i) => !l.includes(i) && f(i)))); return tamamla(c, l); };
export function kur({ tohum, mod = 'secim', sure = 12 }) {
  const c = { tohum: tohum >>> 0, no: 0, ol: [], faz: mod === 'rastgele' ? 'savas' : mod === 'ozel' ? 'deste' : 'secim', mod, fz: mod === 'ozel' ? 90 : sure, sure, t: -7, U: [], son: 0, D: [null, null], S: [{ d: [], no: 0, l: null }, { d: [], no: 0, l: null }], vt: [0, 0], ot: [0, 0], yt: [[0.5, 1.2], [0.5, 1.2]], sl: [[0, 0], [0, 0]], hz: [], gel: [], gul: [] };
  c.kural = Math.floor(R(c) * KURAL.length); const can = 1000 + (kur_(c, 'zirh') ? 300 : 0); c.K = [0, 1].map(() => [0, 1, 2].map((i) => ({ h: i === 2 ? 1800 : can, m: i === 2 ? 1800 : can, a: 0, d: 0, y: 100, uyan: i !== 2 }))); c.ist = [0, 1].map(() => ({ kart: 0, hasar: 0, kule: 0 })); c.iz = [0, 1].map(() => ({}));
  if (c.faz === 'secim') [0, 1].forEach((k) => sun(c, k)); if (c.faz === 'savas') { c.S.forEach((s) => { s.d = rastgele(c); }); basla(c); } return c;
}
function sun(c, k) { const s = c.S[k]; s.no++; s.l = kar(c, TUM.filter((i) => !s.d.includes(i))).slice(0, 3); de(c, k, 'sun', { no: s.no, l: s.l }); }
function secti(c, k, i) { const s = c.S[k]; if (!s.l || s.l[i] === undefined) return false; s.d.push(s.l[i]); de(c, k, 'sectin', { c: s.l[i] }); s.l = null; if (c.S.every((q) => !q.l)) { if (c.S[0].d.length >= 4) { c.S.forEach((q) => { q.d = tamamla(c, q.d); }); basla(c); } else { c.fz = c.sure; [0, 1].forEach((j) => sun(c, j)); } } else de(c, k, 'bekle'); return true; }
function basla(c) { c.faz = 'savas'; c.t = -7; c.D = c.S.map((s) => { const l = kar(c, s.d); return { el: l.slice(0, 4), kuyruk: l.slice(4), ix: 5 }; }); ikisi(c, 'basla', () => ({ a: c.kural })); }
export const bedel = (c, i) => (sn(i) === 's' && kur_(c, 'ucuz') ? Math.max(1, KART[i].iksir - 1) : KART[i].iksir);
export function hizi(c) { const s = c.t >= MAC - 60; return (1 / 2.6) * (kur_(c, 'hizli') ? 1.25 : 1) * (s ? (kur_(c, 'uckat') ? 3 : 2) : 1); }
// ---- birimler
function cikar(c, k, i, l, kx, ek) {
  const q = KART[i], oz = q.oz, n = (ek && ek.n) || q.n + (q.n >= 2 && kur_(c, 'kalabalik') && !(ek && ek.dogdu) ? 1 : 0), y = [];
  for (let j = 0; j < n; j++) { const u = { i: ++c.son, k, l, c: i, x: dunya(k, Math.max(0, kx - 0.05 * j)), h: q.can, m: q.can, a: 0.2 + 0.06 * j, b: ek && ek.dogdu ? 0.4 : PAY.hazirlan, vr: 9 }; if (oz.kalkan) u.kl = 1; if (oz.hucum || oz.hucumcu) u.hu = 0; if (oz.omur) u.om = oz.omur * (kur_(c, 'tas') ? 1.25 : 1); if (oz.cagir) u.cg = 2; if (oz.uret) u.cg = 2; if (oz.iksir) u.cg = oz.iksir; if (oz.cek) u.cg = 1.5; if (oz.isinla) u.sc = 1; if (oz.miknatis) u.cg = 1.5; c.U.push(u); y.push(u); } return y;
}
const oz = (u) => KART[u.c].oz, ucar = (u) => !!oz(u).uc && !(u.yr > 0), sag = (u) => u.h > 0, dus = (c, u) => c.U.filter((e) => e.k !== u.k && e.l === u.l && e.h > 0), gecerli = (q, e) => (q.hedef === 'h' ? true : q.hedef === 'u' ? ucar(e) : q.hedef === 'b' ? sn(e.c) === 'y' : !ucar(e));
const onK = (c, k, l) => (c.K[1 - k][l].h > 0 ? [c.K[1 - k][l], dunya(1 - k, 0), l] : [c.K[1 - k][2], dunya(1 - k, -0.7), 2]);
function vurul(c, e, d, uzak, kim) {
  if (e.h <= 0) return; if (e.kl && d >= 80) { d *= 0.4; e.kl = 0; c.kv = 1; } if (uzak && !ucar(e)) { const ex = kendi(e.k, e.x); if (c.U.some((q) => q.k === e.k && q.l === e.l && q.h > 0 && q !== e && oz(q).duvar && kendi(q.k, q.x) >= ex && kendi(q.k, q.x) - ex <= 1)) d *= 0.3; }
  if (kim) kim.ver = (kim.ver || 0) + Math.min(d, e.h); e.h -= d; e.vr = 0; if (e.h <= 0) oldu(c, e);
}
function oldu(c, u) {
  const q = KART[u.c], o = q.oz; u.h = 0; if (duy(c, `o${u.k}${u.l}${u.c}`, 0.3) || q.iksir >= 5) { de(c, undefined, 'ol', { o: q.olum, c: u.c, l: u.l, x: Math.round(u.x * 10) / 10 }); } if (o.iksir) { const D = c.D[u.k]; D.ix = Math.min(10, D.ix + 1); } if (sn(u.c) === 'y' && u.om > 0) ikisi(c, 'yikildi', () => ({ c: u.c }));
  if (u.sh) { ikisi(c, 'sahte', (k) => ({ l: u.l, ben: k === u.k ? 1 : 0 })); return; } if (o.lav) c.hz.push({ k: u.k, l: u.l, x: u.x, s: 3, d: o.lav, a: 0.4, yer: 1 });
  if (u.kp) return; if (o.patla) { c.U.forEach((e) => { if (e.k !== u.k && e.l === u.l && e.h > 0 && Math.abs(e.x - u.x) <= 0.45) { if (o.don) e.d = Math.max(e.d || 0, o.don); vurul(c, e, o.patla); } }); const [K, kx, j] = onK(c, u.k, u.l); if (Math.abs(kx - u.x) <= 0.45) kuleVur(c, u.k, K, j, u.l, o.patla); if (q.id !== 'zeplin') de(c, undefined, 'vur', { v: o.don ? 'anka' : 'bomba', l: u.l, x: u.x }); }
  if (o.bol) { const i = NO[o.bol[0]]; cikar(c, u.k, i, u.l, kendi(u.k, u.x), { n: o.bol[1], dogdu: true }); ikisi(c, 'bolundu', (k) => ({ c: u.c, y: i, n: o.bol[1], l: u.l, ben: k === u.k ? 1 : 0 })); }
}
function kuleVur(c, k, K, j, l, d) {
  if (K.h <= 0 || (j === 2 && !K.uyan)) return; K.h = Math.max(0, K.h - d); c.ist[k].hasar += d; const r = 1 - k; if (c.sl[r][l] <= 0) de(c, r, 'saldiri', { l, l2: j }); c.sl[r][l] = 9;
  const y = (K.h / K.m) * 100, e = [75, 50, 25].filter((q) => y <= q && K.y > q); if (e.length) { K.y = e[e.length - 1]; if (kur_(c, 'bereket')) { c.D[r].ix = Math.min(10, c.D[r].ix + e.length); de(c, r, 'bereket'); } if (K.h > 0) ikisi(c, 'kulecan', (q) => ({ l: j, y: K.y, ben: q === r ? 1 : 0 })); }
  if (K.h <= 0) { if (j === 2) return bitir(c, k, 'kale'); c.ist[k].kule++; ikisi(c, 'dustu', (q) => ({ l: j, ben: q === r ? 1 : 0 })); if (!c.K[r][2].uyan) { c.K[r][2].uyan = true; ikisi(c, 'uyandi', (q) => ({ ben: q === r ? 1 : 0 })); } if (c.ani) bitir(c, k, 'ani'); }
}
function bitir(c, w, neden) { if (c.bitti) return; c.bitti = { w, neden }; c.faz = 'bitti'; }
// Aynı köprüde vuran her birim duyulur: yalnız aynı yanın aynı kartı yarım saniye içinde yinelenmez (31.4'e dek köprü başına tek vuruş çıkıyor, birlikte vuranların biri hiç duyulmuyordu)
const duy = (c, a, s) => { c.sz = c.sz || {}; if (c.sz[a] > c.t) return false; c.sz[a] = c.t + s - 0.01; return true; };
const ses = (c, v, u) => { if (v && duy(c, `v${u.k}${u.l}${v}${u.c}`, 0.5)) { de(c, undefined, 'vur', { v, c: u.c, l: u.l, x: Math.round(u.x * 10) / 10, k: u.k, ...(c.kv ? { kl: 1 } : {}) }); c.kv = 0; } };
function saldir(c, u, t, K) {
  const q = KART[u.c], o = q.oz; let d = u.sh ? 0 : q.hasar * (u.kp ? 0.75 : 1), huc = false; if ((o.hucum && u.hu >= 2) || o.carp) { if (o.hucum) { d *= 2; huc = true; } if (kur_(c, 'kanli')) d *= 1.25; } if (u.hu !== undefined) u.hu = 0; const uzak = q.menzil > 0.4, vs = u.sh ? 'aynasahte' : q.vur;
  if (o.gulle) { c.gul.push({ s: o.gulle, k: u.k, l: u.l, x: t ? t.x : K[1], d, a: q.alan, u, ...(t ? {} : { j: K[2] }) }); ses(c, vs, u); return; }
  if (o.isin) { const id = t ? t.i : 'k'; if (u.hd !== id) { u.hd = id; u.is = 0; } u.is = Math.min(4, u.is + q.ara); d = (q.hasar + (o.isin - q.hasar) * (u.is / 4)) * q.ara; }
  if (t) {
    const vur = (e) => { let x = d; if (o.avci && sn(e.c) === 'b') x *= 2; if (o.hava2 && oz(e).uc) x *= 2; if (o.mizrak && e.hu >= 2) { x *= 2; e.hu = 0; } if (o.yavas) e.ya = 2; if (o.agu) e.zh = { s: 3, d: o.agu, u }; if (o.sarsar) { e.ya = 1; e.d = Math.max(e.d || 0, o.sarsar); if (e.hu !== undefined) e.hu = 0; } if (o.ag && !e.ag && sn(e.c) !== 'y') { e.ag = 1; e.ko = o.ag; if (e.hu !== undefined) e.hu = 0; }
      if (o.kement && oz(e).uc) { if (!(e.yr > 0)) { ikisi(c, 'indi', (k) => ({ c: e.c, l: e.l, ben: k === e.k ? 1 : 0 })); de(c, undefined, 'vur', { v: 'kementcek', l: u.l, x: Math.round(e.x * 10) / 10, k: u.k }); } e.yr = o.kement; } if (o.sersem) { e.d = Math.max(e.d || 0, o.sersem); e.is = 0; if (e.hu !== undefined) e.hu = 0; } if (o.it && sn(e.c) !== 'y') { const g = (sn(e.c) === 'g' || KART[e.c].iksir >= 6 ? PAY.itA : PAY.itH); e.x = dunya(e.k, Math.max(0, kendi(e.k, e.x) - g)); if (e.hu !== undefined) e.hu = 0; } vurul(c, e, x, uzak, u); };
    if (q.alan) { const m = o.sarsar ? u.x : t.x; c.U.filter((e) => e.k !== u.k && e.l === u.l && e.h > 0 && gecerli(q, e) && Math.abs(e.x - m) <= q.alan).forEach(vur); } else if (o.zincir) { const e = dus(c, u).filter((e) => e !== t && gecerli(q, e) && Math.abs(e.x - t.x) <= o.zincir).sort((a, b) => Math.abs(a.x - t.x) - Math.abs(b.x - t.x))[0]; vur(t); if (e) vur(e); } else if (o.cift) dus(c, u).filter((e) => gecerli(q, e) && Math.abs(e.x - u.x) <= q.menzil).sort((a, b) => Math.abs(a.x - u.x) - Math.abs(b.x - u.x)).slice(0, o.cift).forEach(vur); else vur(t);
    if (o.havuz) c.hz.push({ k: u.k, l: u.l, x: t.x, s: 3, d: o.havuz, a: 0.25, yer: 1 });
  } else { if (o.kor) d *= PAY.havan; kuleVur(c, u.k, K[0], K[2], u.l, d); if (!c.bitti && duy(c, `v${u.k}${u.l}${vs}${u.c}`, 0.5)) { de(c, undefined, 'vur', { v: vs, c: u.c, l: u.l, x: Math.round(u.x * 10) / 10, k: u.k, kule: 1 }); } u.ver = (u.ver || 0) + d; if (o.carp) { u.h = 0; oldu(c, u); } return; }
  ses(c, huc ? 'boynuz' : vs, u); if (o.sifa) iyi(c, u, o.sifa);
}
const iyi = (c, u, n) => c.U.forEach((e) => { if (e.k === u.k && e.l === u.l && e.h > 0 && e !== u && sn(e.c) !== 'y' && Math.abs(e.x - u.x) <= 0.8) { const a = Math.min(e.m - e.h, n); e.h += a; u.ver = (u.ver || 0) + a; } });
// Büyünün düşeceği yer: [x, değer]. Değer iksir cinsindendir
export function buyuYeri(c, k, i, l) {
  const q = KART[i], dost = q.hedef === 'd', L = c.U.filter((u) => u.l === l && u.h > 0 && (dost ? u.k === k && sn(u.c) !== 'y' && !u.sh && !(q.oz.gecit && oz(u).uc) : u.k !== k)), ux = L.map((u) => u.x), K = dost ? null : onK(c, k, l); if (!dost && (q.id === 'buzul' || q.id === 'yildirim') && K[0].uyan) ux.push(K[1]); let en = [null, 0];
  if (q.oz.gecit) { const e = L.sort((a, b) => (KART[b.c].iksir / KART[b.c].n || 1) * (b.h / b.m) - (KART[a.c].iksir / KART[a.c].n || 1) * (a.h / a.m))[0]; return e ? [e.x, (KART[e.c].iksir / KART[e.c].n || 1) * (e.h / e.m), e] : en; }
  for (const x of ux) { let v = 0; const y = L.filter((u) => Math.abs(u.x - x) <= q.alan).sort((a, b) => b.h - a.h); (q.oz.uc3 ? y.slice(0, 3) : y).forEach((u) => { const pay = KART[u.c].iksir / Math.max(1, KART[u.c].n) || 1; v += dost ? (q.id === 'ofke' ? (kendi(k, u.x) > 1.6 ? pay * 0.35 : pay * 0.1) : (pay * Math.min(220, u.m - u.h)) / u.m) : (pay * Math.min(u.h, q.hasar + (q.oz.yan ? 40 : 0))) / u.m + (q.oz.don ? pay * 0.25 : 0) + (q.oz.ters && sn(u.c) !== 'y' ? pay * (kendi(k, u.x) < 1.4 ? 0.4 : 0.15) : 0); }); if (K && Math.abs(K[1] - x) <= q.alan && v > 0) v += 0.3; if (v > en[1] || en[0] === null) en = [x, v]; } return en;
}
function buyu(c, k, i, l) {
  const q = KART[i], o = q.oz, [x, , e0] = buyuYeri(c, k, i, l); if (x === null) return false; if (o.gecit) { e0.l = 1 - l; if (e0.hu !== undefined) e0.hu = 0; e0.hd = 0; ikisi(c, 'gecti', (j) => ({ c: e0.c, l: 1 - l, ben: j === k ? 1 : 0 })); return true; } const L = c.U.filter((u) => u.l === l && u.h > 0 && Math.abs(u.x - x) <= q.alan), D = L.filter((u) => u.k !== k), B = L.filter((u) => u.k === k);
  if (o.hizlan) { B.forEach((u) => { u.of = o.hizlan; }); return true; } if (o.iyi) { c.hz.push({ k, l, x, s: 4, iyi: o.iyi, r: q.alan, a: 1 }); return true; }
  const K = onK(c, k, l), kv = (q.id === 'buzul' || o.uc3) && Math.abs(K[1] - x) <= q.alan && K[0].uyan, hf = o.uc3 ? D.sort((a, b) => b.h - a.h).slice(0, kv ? 2 : 3) : D; if (o.don && D.length) ikisi(c, 'don', (j) => ({ l, ben: j === k ? 0 : 1 }));
  hf.forEach((u) => { if (o.ters && sn(u.c) !== 'y') { u.x = dunya(u.k, Math.max(0, kendi(u.k, u.x) - 1)); if (u.hu !== undefined) u.hu = 0; } if (o.don) { u.d = Math.max(u.d || 0, o.don); if (u.hu !== undefined) u.hu = 0; } if (o.uc3) { u.d = Math.max(u.d || 0, 0.5); u.is = 0; } vurul(c, u, q.hasar); }); if (kv && !c.bitti) { if (o.don) K[0].d = o.don; kuleVur(c, k, K[0], K[2], l, q.hasar * PAY.buyuKule); } if (o.yan) c.hz.push({ k, l, x, s: 2, d: o.yan, a: q.alan }); return true;
}
function inis(c, k, i, l, y) {
  const q = KART[i], o = q.oz; if (o.inis) { const v = c.U.filter((e) => e.k !== k && e.l === l && e.h > 0).map((e) => [e, Math.abs(e.x - y[0].x)]).filter((e) => e[1] <= 1.1); v.forEach(([e]) => { if (o.yavas) e.ya = 2; vurul(c, e, o.inis); }); }
  if (o.sahte) { const u = { ...y[0], i: ++c.son, h: 1, m: 1, sh: 1, x: dunya(k, kendi(k, y[0].x) + 0.12) }; c.U.push(u); }
  if (o.klon) { const e = c.U.filter((e) => e.k === k && e.l === l && e.h > 0 && e !== y[0] && !e.kp && !e.sh && sn(e.c) !== 'y' && KART[e.c].id !== 'klon').sort((a, b) => Math.abs(a.x - y[0].x) - Math.abs(b.x - y[0].x))[0]; if (e) { const u = { ...e, i: ++c.son, h: e.m * 0.5, m: e.m * 0.5, kp: 1, x: dunya(k, Math.max(0, kendi(k, e.x) - 0.12)), d: 0, ver: 0 }; delete u.sc; c.U.push(u); ikisi(c, 'kopya', (j) => ({ l, c: e.c, ben: j === k ? 1 : 0 })); } }
}
export function girdi(c, k, g) {
  if (!g || c.bitti) return false; if (c.faz === 'secim') return g.k === 'sec' && secti(c, k, g.i);
  if (c.faz === 'deste') { const l = Array.isArray(g.l) ? [...new Set(g.l)] : []; if (g.k !== 'deste' || c.S[k].d.length || l.length !== 8 || l.some((i) => !(Number.isInteger(i) && i >= 0 && i < SAYI))) return false; c.S[k].d = l; if (c.S.every((s) => s.d.length)) basla(c); else de(c, k, 'destehazir'); return true; }
  if (c.faz !== 'savas' || c.t < 0 || g.k !== 'oyna' || (g.l !== 0 && g.l !== 1)) return false; const D = c.D[k], i = D.el[g.i]; if (i === undefined || (g.c !== undefined && g.c !== i)) return false; const b = bedel(c, i); if (D.ix < b) { de(c, k, 'az', { n: Math.ceil(b - D.ix) }); return false; }
  const q = KART[i]; if (q.sinif === 's' && !buyuYeri(c, k, i, g.l)[0] && buyuYeri(c, k, i, g.l)[0] !== 0) { de(c, k, 'bos'); return false; } D.ix -= b; const y = D.kuyruk.shift(); D.kuyruk.push(i); D.el[g.i] = y; c.ist[k].kart++; c.iz[k][i] = (c.iz[k][i] || 0) + 1; de(c, k, 'oynadin', { c: i, l: g.l, y }); de(c, 1 - k, 'rakip', { c: i, l: g.l }); de(c, undefined, 'kart', { c: i, l: g.l, k });
  if (q.sinif === 's') buyu(c, k, i, g.l); else if (q.oz.kazar) c.gel.push({ s: q.oz.kazar, k, i, l: g.l }); else inis(c, k, i, g.l, cikar(c, k, i, g.l, q.sinif === 'y' ? 1.15 : 0.45)); if (q.oz.iksir) D.ix = Math.min(10, D.ix + 1); return true;
}
function birim(c, u) {
  const q = KART[u.c], o = q.oz; u.yu = 0; u.vr += DT; if (u.om !== undefined) { u.om -= DT; if (u.om <= 0) { oldu(c, u); return; } } for (const x of ['ya', 'of', 'yr', 'ko']) if (u[x] > 0) u[x] -= DT; if (u.d > 0) { u.d -= DT; return; } if (u.b > 0) { u.b -= DT; return; }
  const hiz = (u.ya > 0 ? 0.65 : 1) * (u.yr > 0 ? 0.5 : 1) * (u.of > 0 ? 1.35 : 1) * (sn(u.c) !== 'y' && c.U.some((e) => e.k === u.k && e.l === u.l && e.h > 0 && e !== u && oz(e).sancak && Math.abs(e.x - u.x) <= 0.8) ? 1.2 : 1); u.a -= DT * hiz;
  if (o.yenile && u.vr >= 2) { u.h = Math.min(u.m, u.h + o.yenile); u.vr = 0; } if (u.cg !== undefined && (u.cg -= DT) <= 0) {
    if (o.cagir) { u.cg = o.cagir[2]; if (!u.kp) { cikar(c, u.k, NO[o.cagir[0]], u.l, kendi(u.k, u.x) + 0.2, { n: o.cagir[1], dogdu: true }); de(c, undefined, 'dogur', { l: u.l, x: u.x, v: 'kemik' }); } } if (o.uret) { u.cg = o.uret[2]; cikar(c, u.k, NO[o.uret[0]], u.l, kendi(u.k, u.x) + 0.15, { n: o.uret[1], dogdu: true }); de(c, undefined, 'dogur', { l: u.l, x: u.x, v: 'kisla' }); } if (o.iksir) { u.cg = o.iksir; c.D[u.k].ix = Math.min(10, c.D[u.k].ix + 1); de(c, u.k, 'dogur', { l: u.l, x: u.x, v: 'ocak' }); }
    if (o.miknatis) { const e = c.U.filter((e) => e.k !== u.k && e.l === u.l && e.h > 0 && !ucar(e) && MADEN.has(KART[e.c].id) && !(e.b > 0) && Math.abs(e.x - u.x) <= 1.3).sort((a, b) => Math.abs(a.x - u.x) - Math.abs(b.x - u.x))[0]; u.cg = e ? o.miknatis : 0.3; if (e) { e.x = dunya(e.k, Math.max(0, kendi(e.k, e.x) - PAY.mik)); e.ya = 2; if (e.hu !== undefined) e.hu = 0; de(c, undefined, 'vur', { v: 'miknatiscek', l: u.l, x: Math.round(e.x * 10) / 10, k: u.k }); } }
    if (o.cek) { const e = c.U.filter((e) => e.k !== u.k && e.l !== u.l && e.h > 0 && sn(e.c) !== 'y' && !(e.b > 0)).sort((a, b) => KART[b.c].iksir / KART[b.c].n - KART[a.c].iksir / KART[a.c].n)[0]; if (e) { u.cg = o.cek; e.l = u.l; e.x = dunya(u.k, Math.min(3.4, kendi(u.k, u.x) + 0.8)); if (e.hu !== undefined) e.hu = 0; ikisi(c, 'cekildi', (k) => ({ c: e.c, l: u.l, ben: k === u.k ? 1 : 0 })); } else u.cg = 1; }
  }
  if (!q.hedef) return; const E = dus(c, u).filter((e) => gecerli(q, e)), uz = (e) => Math.abs(e.x - u.x); let t = null; for (const e of E) { const d = uz(e); if (d <= q.menzil + 0.001 && (!o.kor || d >= o.kor) && (!t || d < uz(t))) t = e; }
  const K = onK(c, u.k, u.l), kd = Math.abs(K[1] - u.x), kv = K[0].uyan && kd <= q.menzil + 0.12;
  if (u.sc && t) { u.sc = 0; const ar = c.U.filter((e) => e.k !== u.k && e.l === u.l && e.h > 0 && !ucar(e) && uz(e) <= 1.6).sort((a, b) => kendi(u.k, b.x) - kendi(u.k, a.x))[0]; if (ar) { u.x = dunya(u.k, Math.min(3.9, kendi(u.k, ar.x) + 0.1)); t = ar; de(c, undefined, 'vur', { v: 'isinla', l: u.l, x: u.x, k: u.k }); } }
  if (o.hazir) { if (t || kv) { if (!u.hz) { u.hz = 1; u.a = Math.max(u.a, o.hazir); de(c, undefined, 'vur', { v: 'albahazir', l: u.l, x: Math.round(u.x * 10) / 10, k: u.k }); } } else u.hz = 0; }
  if (t || kv) { if (u.a <= 0) { u.a = q.ara; saldir(c, u, t, K); } if (!(o.kosar && (t ? uz(t) > 0.5 : kd > 0.5)) && !(o.ezer && t && t.m < 500 && sn(t.c) !== 'y')) return; } if (!q.hiz || u.h <= 0 || u.ko > 0) return;
  // geride kalan düşmana döner; kule avcısı dönmez
  let yon = 1; if (q.hedef !== 'b' && !o.ezer && !t) { const ge = E.filter((e) => kendi(u.k, e.x) < kendi(u.k, u.x) && uz(e) <= 1.3 && !(o.kor)); if (ge.length && !E.some((e) => kendi(u.k, e.x) >= kendi(u.k, u.x) && uz(e) <= 1)) yon = -1; }
  const kx = kendi(u.k, u.x), v = ((DT / (q.hiz * PAY.yol)) * hiz * (ucar(u) && kur_(c, 'ruzgarli') ? 1.2 : 1) * (!ucar(u) && kur_(c, 'buz') && kx > 1.6 && kx < 2.4 ? 0.85 : 1) * (u.hu >= 2 ? 1.25 : 1)); if (u.hu !== undefined && yon > 0) u.hu += DT; u.x = dunya(u.k, Math.max(0, Math.min(K[2] === 2 ? 4.6 : 3.9, kx + v * yon))); u.yu = 1;
}
function kuleler(c) {
  for (const k of [0, 1]) for (let j = 0; j < 3; j++) { const K = c.K[k][j]; if (K.h <= 0 || !K.uyan) continue; if (K.d > 0) { K.d -= DT; continue; } if ((K.a -= DT) > 0) continue; let t = null, en = 9; for (const u of c.U) { if (u.k === k || u.h <= 0 || (j < 2 ? u.l !== j : c.K[k][u.l].h > 0)) continue; const d = kendi(k, u.x) + (j === 2 ? 0.7 : 0); if (d <= PAY.menzil && d < en) { en = d; t = u; } } if (t) { K.a = 1; vurul(c, t, j === 2 ? PAY.kale : PAY.ok, true); if (duy(c, `k${k}${t.l}`, 0.4)) { de(c, undefined, 'vur', { v: 'kuleok', l: t.l, x: dunya(k, 0), k }); } } }
}
export function adim(c) {
  if (c.bitti) return; if (c.dur > 0) { c.dur -= DT; return; }
  if (c.faz === 'secim' || c.faz === 'deste') { c.fz -= DT; if (c.fz <= 0) { if (c.faz === 'deste') { c.S.forEach((s) => { if (!s.d.length) s.d = rastgele(c); }); basla(c); } else [0, 1].forEach((k) => { const s = c.S[k]; if (c.faz === 'secim' && s.l && c.fz <= 0) { const ort = s.d.reduce((a, i) => a + KART[i].iksir, 0) / (s.d.length || 1) || 4; secti(c, k, s.l.map((i, j) => [Math.abs(KART[i].iksir + ort - 7.6) - (vurur(i) ? 0.5 : 0), j]).sort((a, b) => a[0] - b[0])[0][1]); } }); } return; }
  const o = c.t; c.t += DT; if (c.t < 0) return; const ger = (s) => o < s && c.t >= s; if (ger(MAC - 60)) hepsi(c, 'kat', { n: kur_(c, 'uckat') ? 3 : 2 }); if (ger(MAC - 10) || (c.ani && ger(MAC + ANI - 10))) hepsi(c, 'son10');
  if (!c.ani && c.t >= MAC) { const a = c.ist[0].kule, b = c.ist[1].kule; if (a !== b) return bitir(c, a > b ? 0 : 1, 'sure'); c.ani = true; hepsi(c, 'ani'); } if (c.ani && c.t >= MAC + ANI) { const T = c.K.map((K) => Math.round(K.reduce((a, q) => a + q.h, 0))); return bitir(c, T[0] === T[1] ? -1 : T[0] > T[1] ? 0 : 1, 'can'); }
  for (const k of [0, 1]) { const D = c.D[k], e = D.ix; D.ix = Math.min(10, e + hizi(c) * DT); if (e < 10 && D.ix >= 10) de(c, k, 'dolu'); for (const l of [0, 1]) { if (c.sl[k][l] > 0) c.sl[k][l] -= DT; if ((c.yt[k][l] -= DT) <= 0) { const q = c.U.filter((u) => u.k !== k && u.l === l && u.h > 0 && KART[u.c].yuru && !(u.b > 0)).sort((a, b) => kendi(k, a.x) - kendi(k, b.x))[0]; const dg = q && oz(q).dongu; c.yt[k][l] = q && !dg ? 1.7 : 0.4; if (q && !dg) de(c, k, 'yuru', { y: KART[q.c].yuru, l, x: Math.round(q.x * 10) / 10 }); } } }
  c.vt = c.vt.map((x) => x - DT); c.ot = c.ot.map((x) => x - DT); const V = [0, 1].map((k) => [0, 1].map((l) => c.U.some((u) => u.k !== k && u.l === l))); const sira = c.U.slice(); if (Math.round(c.t * 10) % 2) sira.reverse(); for (const u of sira) { if (c.bitti) return; if (sag(u)) birim(c, u); } if (c.bitti) return; kuleler(c);
  for (const g of c.gel) { g.s -= DT; if (g.s <= 0) { cikar(c, g.k, g.i, g.l, 3); de(c, undefined, 'dogur', { v: 'lagimcik', l: g.l, x: dunya(g.k, 3) }); ikisi(c, 'cikti', (j) => ({ l: g.l, ben: j === g.k ? 1 : 0 })); } } c.gel = c.gel.filter((g) => g.s > 0);
  for (const g of c.gul) { g.s -= DT; if (g.s > 0 || c.bitti) continue; if (g.j !== undefined) kuleVur(c, g.k, c.K[1 - g.k][g.j], g.j, g.l, g.d * PAY.kizak); else c.U.forEach((e) => { if (e.k !== g.k && e.l === g.l && e.h > 0 && Math.abs(e.x - g.x) <= g.a) vurul(c, e, g.d, true, g.u); }); de(c, undefined, 'vur', { v: 'kizakvar', l: g.l, x: Math.round(g.x * 10) / 10, k: g.k, ...(g.j !== undefined ? { kule: 1 } : {}) }); } c.gul = c.gul.filter((g) => g.s > 0); if (c.bitti) return;
  for (const u of c.U) if (u.zh && u.h > 0) { u.zh.s -= DT; const z = u.zh; if (z.s <= 0) delete u.zh; vurul(c, u, z.d * DT); }
  for (const h of c.hz) { h.s -= DT; c.U.forEach((u) => { if (u.l !== h.l || u.h <= 0 || Math.abs(u.x - h.x) > (h.r || h.a)) return; if (h.iyi) { if (u.k === h.k) u.h = Math.min(u.m, u.h + h.iyi * DT); } else if (u.k !== h.k && !(h.yer && ucar(u))) vurul(c, u, h.d * DT); }); } c.hz = c.hz.filter((h) => h.s > 0); c.U = c.U.filter(sag);
  for (const k of [0, 1]) for (const l of [0, 1]) if (V[k][l] && !c.U.some((u) => u.k !== k && u.l === l)) de(c, k, 'temiz', { l });
}
const hepsi = (c, kod, p) => de(c, undefined, kod, p);
// ---- Bot: yalnız sahada görüneni tartar. z: 0 dalgın, 2 dikkatli
export function bot(c, k, z = 1) {
  if (c.bitti) return; c.bb = c.bb || [0, 0]; if (c.dur > 0) return; if ((c.bb[k] -= DT) > 0) return; c.bb[k] = [1.8, 1, 0.5][z] + R(c) * [3, 1.4, 0.6][z];
  if (c.faz === 'secim') { const s = c.S[k]; if (s.l && R(c) < 0.4) { const ort = s.d.length ? s.d.reduce((a, i) => a + KART[i].iksir, 0) / s.d.length : 4; secti(c, k, s.l.map((i, j) => [-Math.abs(KART[i].iksir - (ort > 4 ? 3 : 4)) * 0.4 + (vurur(i) && !s.d.some(vurur) ? 1 : 0) + R(c), j]).sort((a, b) => b[0] - a[0])[0][1]); } return; }
  if (c.faz === 'deste') { if (!c.S[k].d.length) girdi(c, k, { k: 'deste', l: sec(c, HAZIR)[1].map((x) => NO[x]) }); return; } if (c.t < 0) return;
  const D = c.D[k], deger = (u) => (KART[u.c].iksir / Math.max(1, KART[u.c].n) || 1) * (0.35 + 0.65 * (u.h / u.m)), S = [0, 1].map((l) => { const E = c.U.filter((u) => u.k !== k && u.l === l && u.h > 0), B = c.U.filter((u) => u.k === k && u.l === l && u.h > 0), ya = E.filter((u) => sn(u.c) !== 'y'); return { E, B, teh: ya.reduce((a, u) => a + deger(u) * (kendi(k, u.x) < 1.5 ? 1.5 : kendi(k, u.x) < 2.6 ? 1.15 : 0.7), 0), sav: B.reduce((a, u) => a + deger(u) * (kendi(k, u.x) < 2.6 ? 1 : 0.35), 0), hava: ya.filter((u) => oz(u).uc).reduce((a, u) => a + deger(u), 0), suru: ya.filter((u) => u.m <= 120).length, dev: ya.some((u) => u.m >= 600), avci: ya.some((u) => KART[u.c].hedef === 'b'), on: B.filter((u) => kendi(k, u.x) > 0.8 && sn(u.c) !== 'y').reduce((a, u) => a + deger(u), 0), tankim: B.some((u) => u.m >= 600 && u.h > u.m * 0.4), ya: E.some((u) => sn(u.c) === 'y') }; });
  let en = null; const gur = [3, 1.6, 0.7][z], zay = [0, 1].map((l) => onK(c, k, l)).map((K) => (K[2] === 2 ? 1.2 : 1 - K[0].h / K[0].m)), dolu = D.ix >= 9.2, kat = hizi(c) > 0.6;
  D.el.forEach((i, e) => { const q = KART[i], b = bedel(c, i); if (D.ix < b) return; for (const l of [0, 1]) { const s = S[l], o = q.oz; let p = -1;
    if (q.sinif === 's') { const [x, v] = buyuYeri(c, k, i, l); if (x === null) continue; p = (v - b * 0.85) * 1.3; const K = onK(c, k, l); if (q.id === 'yildirim' && K[0].uyan && K[0].h <= q.hasar * PAY.buyuKule && Math.abs(x - K[1]) < q.alan) p = 9; if (q.hedef === 'd' && s.on < 3) p = -1; if (o.gecit) { const e = buyuYeri(c, k, i, l)[2], h = S[1 - l]; p = e && v >= 2.5 && kendi(k, e.x) > 1.8 && h.teh + h.sav < 1.5 && s.E.length ? 1 + zay[1 - l] : -1; } }
    else { const ac = s.teh - s.sav; let uy = 1; if (s.hava > s.teh * 0.5) uy = q.hedef === 'h' || q.hedef === 'u' ? 1.3 : q.hedef === 'b' ? 0 : 0.15; else if (q.hedef === 'u') uy = 0.1; if (q.hedef === 'b') uy = 0.15; if (s.suru >= 3) uy *= q.alan || o.inis ? 1.6 : q.n >= 4 ? 1 : 0.75; if (s.dev) uy *= q.n >= 4 || o.isin ? 1.5 : q.alan && q.hasar < 90 ? 0.8 : 1; if (s.avci && q.sinif === 'y' && q.hedef) uy *= 1.4; if (o.kement && s.hava > 1) uy *= 1.2; if (o.miknatis && s.E.some((u) => MADEN.has(KART[u.c].id))) uy *= 1.5; if (o.mizrak && s.E.some((u) => u.hu !== undefined)) uy *= 1.4;
      if (ac > 0.8 && q.hedef) p = Math.min(ac, q.iksir * uy) * 1.15 - b * 0.32;
      let h = -0.6 + (dolu ? 1.6 : D.ix >= 7.5 ? 0.5 : 0) + zay[l] * 1.1 + (kat ? 0.5 : 0) - Math.max(0, ac) * 0.5; if (q.sinif === 'y') h += q.hedef ? (o.kor ? 0.6 : -1.2) : c.t < 130 ? 0.9 : -0.6; else if (q.can >= 600) h += D.ix >= 8 ? 0.9 : -0.3; else if (s.tankim && (q.menzil >= 0.7 || o.sifa || q.n >= 3)) h += 1.5; else if (s.on >= 3) h += 0.8; if (q.hedef === 'b' && !s.ya) h += 0.5; if (q.hedef === 'u') h -= 0.8; if (S[1 - l].teh - S[1 - l].sav > 2) h -= 1.5; if (o.kazar) h += dolu || zay[l] > 0.5 ? 1 : 0.2; if (o.klon) h += s.tankim || s.on >= 4 ? 1.2 : -1.5; p = Math.max(p, h); }
    p += (R(c) - 0.5) * gur; if (!en || p > en[0]) en = [p, e, l, i]; } });
  if (en && en[0] > 0.55) girdi(c, k, { k: 'oyna', i: en[1], l: en[2] });
}
// Oyuncuya giden durum: rakibin eli, iksiri, destesi gitmez. Yerler kendi kulenden ölçülür
export function goster(c, k) {
  const s = c.S[k], D = c.D[k], x1 = (v) => Math.round(v * 10) / 10, kl = (K) => K.map((q) => [Math.ceil(q.h), q.m, q.uyan ? 1 : 0, q.d > 0 ? 1 : 0]);
  return { faz: c.faz, kalan: Math.ceil(c.faz === 'savas' ? (c.t < 0 ? -c.t : c.ani ? MAC + ANI - c.t : MAC - c.t) : c.fz), bas: c.t < 0 ? 1 : 0, ani: !!c.ani, kural: c.kural, ...(c.faz === 'secim' ? { sec: s.l, no: s.no } : {}), deste: s.d, ...(D ? { el: D.el.map((i) => [i, bedel(c, i)]), son: D.kuyruk[0], ix: x1(D.ix), kat: hizi(c) > 0.6 ? 1 : 0, B: kl(c.K[k]), Ra: kl(c.K[1 - k]), U: c.U.filter(sag).map((u) => [u.k === k ? 1 : 0, u.c, u.l, x1(kendi(k, u.x)), Math.max(1, Math.round((u.h / u.m) * 100)), u.d > 0 ? 1 : 0, u.i, u.yu ? 1 : 0, u.yr > 0 ? 1 : u.ko > 0 ? 2 : 0]) } : {}) };
}
