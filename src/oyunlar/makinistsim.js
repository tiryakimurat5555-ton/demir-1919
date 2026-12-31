// Makinist'in motoru: saniyede 20 adım, saf (saat ve ağ bilmez). Şartname belgeler/MAKINIST*.md
// Benim yorumlarım: "km/s" saatte kilometredir; yol, hedef 5 dakika kadar sürsün diye hızlandırılmıştır (YOL). Trenin itişi kazan basıncından gelir: basınç düşünce hız da düşer, bu yüzden tahliye ve soğutma sona hazırlıktır.
// 18. kilometreye kadar hız 45'in altına inmez (yokuş aşağı hat), yoksa oyuncu baştan durup bekler. Donmuş makas ısıtıcı yoksa 1,5 saniye zorlanarak döner. Balata yangını saniyede yüzde 8 yerine 3 sağlık götürür, 8 saniyede söner (söndürücü seçmeyen hemen ölüyordu).
// Yanan köprü tek rayı kapatır (yoksa yavaşlayan trene çare yoktu). Açık makas tuzağı treni çıkmaz raya çeker, geri dönmek gerekir. Dokunma alanında yukarı çekmek o an işe yarayan donanımı seçer (`acil`).
// Bir koşuda havuzdan 17 olay gelir, 6. kilometreden sonra yanına engel de düşer; kum yatağı hep son 3 kilometrededir. Uyarı süresi ayarı ekran okuyucunun sözüne yer açar.
import { EK, gorev, HAZIR, OL, OLAY, SISTEM, TEMEL, TREN } from './makinistveri';

export const DT = 0.05, AZAMI = 180, RAMPA = 25;
export const PAY = { YOL: 0.0011, itis: 0.155, basinc: 2.3, taban: 0.45, ust: 0.85, ara: 0.68, has: 1.2, dip: 55, son: 24 };
const r = (c) => { c.tohum = (Math.imul(c.tohum, 1664525) + 1013904223) >>> 0; return c.tohum / 4294967296; }, tam = (c, n) => Math.floor(r(c) * n), sec = (c, l) => l[tam(c, l.length)];
const karis = (c, l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = tam(c, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const de = (c, kod, p, ek) => c.ol.push({ no: ++c.no, kod, ...(p ? { p } : {}), ...ek }), var_ = (c, id) => c.hal[id] > 0;
export const yuv = (x) => Math.round(x);
const SAYILAN = OLAY.filter((x) => !['kumyatagi', 'rampa'].includes(x.id)).map((x) => x.id);

export function kur({ tohum, tren, ek, n = 1, sonsuz = false, uzun = 1 }) {
  const T = TREN.find((x) => x.id === tren) || TREN[0], c = { tohum: (tohum >>> 0) || 1, tren: T.id, n, sonsuz, uzun, t: -3, km: 0, hedef: 20, hiz: T.hiz, bas: 35, can: T.can, azami: T.can, ray: 1, gec: null, vagon: T.vagon, kop: 0, guc: 1, hal: {}, bek: {}, stok: {}, E: [], F: [], no: 0, ol: [], puan: 0, sira: [], sonOlay: 0, kmSon: 20, yangin: 0, yv: null, gev: 0, pat: 0, ist: { yardi: 0, carp: 0, kacis: 0, olay: 0 }, bot: {} };
  [...TEMEL, ...ek].forEach((x) => { c.bek[x] = 0; if (SISTEM[x][2]) c.stok[x] = SISTEM[x][2]; }); c.stok.vagon = Math.min(4, T.vagon - 1); c.ek = ek.slice(); deste(c); return c;
}
function deste(c) { c.sira = karis(c, SAYILAN.filter((x) => (x !== 'telsiz' || c.n > 1) && (!c.sonsuz || x !== 'yonlendirme'))); }
export const bolum = (c) => (c.km < 6 ? 0 : c.km < 13 ? 1 : 2);
export function uyari(c) { let u = [4.5, 3.8, 3.2][bolum(c)]; if (c.sonsuz && c.km > 20) u = Math.max(2.2, u - 0.2 * Math.floor((c.km - 15) / 5)); if (var_(c, 'sis')) u -= 1.2; if (var_(c, 'sinyal')) u -= 0.5; return Math.max(2, u) + c.uzun; }
const T_ = (c) => TREN.find((x) => x.id === c.tren), rayi = (c) => (c.gec ? c.gec.h : c.ray);
const makasSn = (c) => T_(c).makas + (var_(c, 'kar') ? 0.2 : 0);
export function hasar(c, v, tur) {
  const t = c.tren; let h = v * (tur === 'carp' ? PAY.has * (t === 'yolcu' ? 1.2 : 1) : 1); if (tur === 'doga' && t === 'askeri') h /= 2; h = Math.max(1, Math.round(h)); c.can = Math.max(0, c.can - h);
  if (tur === 'carp') { c.ist.carp++; if (t === 'kimya' && c.bas > 85) return bitir(c, 'patladi'), h; if (!c.yv && c.vagon > 0 && r(c) < (t === 'askeri' ? 0.35 : 0.15)) { c.yv = { i: c.vagon, s: 0 }; de(c, 'vagonyan', { i: c.vagon }); } }
  if (c.can <= 0) bitir(c, 'devrildi'); else if (c.can < c.azami * 0.3 && !c.az) { c.az = 1; de(c, 'az'); } return h;
}
function bitir(c, neden) { if (!c.bitti) c.bitti = { w: neden === 'durdu', neden }; }
// ---- engeller ve fırsatlar
function engel(c, id, kapali, T, ek = {}) {
  const O = OL[id], acik = [0, 1, 2].filter((x) => !kapali.includes(x)), e = { id, kap: kapali, T, T0: T, ...ek }; c.E.push(e); const sen = kapali.includes(rayi(c));
  if (id === 'serseri') de(c, 'engel', { id, a: acik, sen: 1, r: kapali[0] }); else if (!ek.sus) de(c, var_(c, 'far') ? 'far_engel' : 'engel', { id, a: acik, sen: sen ? 1 : 0, r: kapali.length === 1 ? kapali[0] : kapali.includes(rayi(c)) ? rayi(c) : kapali[0] }); return O;
}
const kapat = (c, n) => { const s = rayi(c); if (n === 2) { const k = [s - 1, s + 1].filter((x) => x >= 0 && x < 3), a = r(c) < 0.8 ? sec(c, k) : s; return [0, 1, 2].filter((x) => x !== a); } return [r(c) < 0.72 ? s : sec(c, [0, 1, 2].filter((x) => x !== s))]; };
function engelCikar(c, id, ek) {
  const T = uyari(c), O = OL[id]; let k = kapat(c, O.ser);
  if (id === 'tuzak') { const s = rayi(c), h = sec(c, [s - 1, s + 1].filter((x) => x >= 0 && x < 3)); if (c.gec || c.hal.donuk > 0) return engelCikar(c, 'ekyeri'); c.gec = { h, s: makasSn(c), T: makasSn(c) }; engel(c, id, [h], T + 0.8, { sus: 1 }); return de(c, 'tuzak', { r: h }); }
  if (id === 'ciftmakas') { k = [rayi(c)]; const y = k[0] === 1 ? sec(c, [0, 2]) : 1; engel(c, id, k, T); c.sonra = { t: T + 0.3, k: [y], T: Math.max(2, T * 0.75) }; return null; }
  return engel(c, id, k, T, ek);
}
function olayCikar(c, id) {
  const O = OL[id], T = T_(c); c.ist.olay++; c.sonOlay = c.km;
  if (O.t === 'engel') return engelCikar(c, id);
  if (O.t === 'firsat') { const e = { id, T: uyari(c) + 1 }; if (O.r) { e.r = id === 'heli' ? 1 : sec(c, [0, 1, 2]); de(c, id === 'yardim' ? 'yardim' : 'rayfirsat', { id, r: e.r }); } else de(c, 'hizfirsat', { id }); c.F.push(e); return; }
  if (O.sn) c.hal[id] = id === 'donuk' && c.tren === 'buzkiran' ? 5 : O.sn;
  switch (id) {
    case 'dolu': { const z = c.tren === 'altin'; de(c, 'dolu', { v: z ? 0 : hasar(c, 10, 'doga') }); return; }
    case 'kar': c.hiz = Math.max(20, c.hiz - 8); break;
    case 'basincz': c.bas = Math.min(100, c.bas + 30); return de(c, 'basincz', { b: yuv(c.bas) });
    case 'balata': c.yangin = 8; break;
    case 'gevsek': if (c.vagon < 2) return olayCikar(c, 'kaynak'); c.gev = 7; break;
    case 'valf': c.valf = 1; break;
    case 'hortum': c.bek.fren = Math.max(c.bek.fren, 0) + 6; break;
    case 'kaynak': return de(c, 'kaynak', { v: hasar(c, c.kop ? 6 : 10, 'doga') });
    case 'yokus': if (T.id === 'celik') c.hal.yokus = 3; break;
    default:
  }
  de(c, id);
}
function carpma(c, e) {
  const O = OL[e.id], k = c.gec && c.gec.s > c.gec.T / 2 ? c.ray : rayi(c); if (!e.kap.includes(k)) { c.ist.kacis++; if (e.kap.length === 1 && Math.abs(e.kap[0] - k) === 1 && !e.sus) de(c, e.id === 'karsi' ? 'teget' : 'gecti', { r: e.kap[0] }); c.puan += 20; return; }
  if (O.dud && e.dud && (e.id === 'kamyon' || c.hiz < 95)) { c.puan += 40; return de(c, e.id === 'suru' ? 'kacisti' : 'cekildi'); }
  if (e.id === 'yanankopru' && c.hiz >= 100) { c.puan += 40; return de(c, 'hizligecti'); }
  if (O.koc !== undefined && c.koc > 0) { c.koc = 0; c.ist.yardi++; c.puan += 40; const v = O.koc ? hasar(c, O.koc, 'koc') : 0; return de(c, 'yardi', { id: e.id, v }); }
  let v = O.has; if (e.id === 'cig' && c.hiz >= 90) v = 20; if (O.hafif && c.tren === 'komur') v /= 2; if (e.id === 'ekyeri' && c.hiz < 70) v = 6; const h = hasar(c, v * (0.75 + Math.min(1, c.hiz / 120) * 0.35), 'carp'); c.hiz = Math.max(20, c.hiz - 6); de(c, 'carpti', { id: e.id, v: h, r: k });
}
const ikmal = (c, x, n = 1) => { if (c.stok[x] !== undefined) c.stok[x] += n; else { c.stok[x] = n; c.bek[x] = 0; if (!c.ek.includes(x)) c.hediye = [...(c.hediye || []), x]; } };
const rasgeleEk = (c) => sec(c, c.ek.filter((x) => c.stok[x] !== undefined).length ? c.ek.filter((x) => c.stok[x] !== undefined) : c.ek);
function firsat(c, e) {
  const O = OL[e.id], k = rayi(c), id = e.id; if (id === 'yardim') { if (!c.kancali) de(c, 'yardimgitti'); c.yard = null; c.kancali = 0; return; }
  if (O.r ? id !== 'yonlendirme' && k !== e.r : c.hiz > O.h || (O.dud && !e.dud)) return de(c, 'kacti', { id }); const h = () => ({ h: yuv(c.hiz) }); c.puan += 40;
  switch (id) {
    case 'istasyon': ['kum', 'sogutma'].forEach((x) => c.ek.includes(x) && ikmal(c, x)); c.bas = Math.max(0, c.bas - 10); return de(c, id);
    case 'ikmal': if (c.ek.includes('kum')) ikmal(c, 'kum'); c.bas = Math.max(0, c.bas - 15); return de(c, id);
    case 'kule': c.bas = Math.max(0, c.bas - 25); return de(c, id, { b: yuv(c.bas) });
    case 'heli': { const x = rasgeleEk(c); if (c.stok[x] !== undefined) ikmal(c, x); else c.bek[x] = 0; return de(c, id, { x }); }
    case 'tirtik': c.hiz = Math.max(0, c.hiz - 14); return de(c, id, h());
    case 'kumyatagi': c.hiz = Math.max(0, c.hiz - 20); return de(c, id, h());
    case 'tamir': c.can = Math.min(c.azami, c.can + 20); return de(c, id);
    case 'komurdepo': c.can = Math.min(c.azami, c.can + 15); return de(c, id);
    case 'tabela': c.puan += 60; return de(c, id);
    case 'koy': c.puan += 110; return de(c, id);
    case 'yonlendirme': if (k === e.r) { c.hedef -= 1; return de(c, 'kisa'); } if (Math.abs(k - e.r) === 2) { c.hedef += 1; return de(c, 'uzun'); } return de(c, 'kacti', { id });
    default:
  }
}
// ---- oyuncunun dokunuşu
export function kullanilir(c, x) { return c.bek[x] !== undefined && c.bek[x] <= 0 && (c.stok[x] === undefined || c.stok[x] > 0); }
export function acil(c) { // yukarı çekince: o an işe yarayan donanım
  const o = (x) => c.ek.includes(x) && kullanilir(c, x), once = c.E.find((e) => e.kap.includes(rayi(c)) && OL[e.id].koc !== undefined);
  if ((c.yangin > 0 || c.yv) && o('kopuk')) return 'kopuk'; if (c.yv && kullanilir(c, 'vagon')) return 'vagon'; if (c.yard && c.yard.yan && rayi(c) === c.yard.r && o('kanca')) return 'kanca'; if (var_(c, 'donuk') && o('isitici')) return 'isitici'; if (once && once.T < 5 && c.koc <= 0 && o('kocbasi')) return 'kocbasi';
  if (c.bas > 60 && o('sogutma')) return 'sogutma'; if (var_(c, 'buz') && !(c.kumT > 0) && o('kum')) return 'kum'; if (!c.sonsuz && c.hedef - c.km < 2 && c.hiz > RAMPA && o('capa')) return 'capa'; return ['kocbasi', 'sogutma', 'capa', 'kum'].find(o) || null;
}
export function girdi(c, k, g) {
  if (!g || c.bitti || c.t < 0 || c.dur > 0) return false; let { k: x } = g; const w = { k }; if (x === 'acil') x = acil(c); if (!x) return false;
  if (x === 'sol' || x === 'sag') {
    if (!gorev(c.n, k, 'makas')) return false; const h = (c.gec ? c.gec.h : c.ray) + (x === 'sol' ? -1 : 1); if (h < 0 || h > 2) return de(c, 'kenar', { r: h < 0 ? 0 : 1 }, w), true; if (c.gec && c.gec.T - c.gec.s < 0.1) return false;
    if (var_(c, 'donuk')) { if (!(c.zor > 0)) { c.zor = 1.5; de(c, 'kilitli'); } c.zorh = h; return true; } makasla(c, h, k); return true;
  }
  if (x === 'duduk') { if (!gorev(c.n, k, x) || c.dudT > 0) return false; c.dudT = 1; de(c, 'duduk'); c.E.forEach((e) => { if (OL[e.id].dud) e.dud = 1; }); c.F.forEach((e) => { if (OL[e.id].dud) e.dud = 1; }); return true; }
  if (!SISTEM[x] || c.bek[x] === undefined || !gorev(c.n, k, x)) return false;
  if (!kullanilir(c, x)) { de(c, 'olmaz', { x, n: c.stok[x] === 0 ? 1 : 0, s: Math.ceil(c.bek[x]) }, w); return true; }
  if (x === 'capa' && var_(c, 'simsek')) { de(c, 'olmaz', { x, n: 0, s: Math.ceil(c.hal.simsek) }, w); return true; }
  if (x === 'fren' && var_(c, 'kumfirtina') && !c.frenAcik) { de(c, 'frentik', undefined, w); return true; } if (x === 'kopuk' && !(c.yangin > 0) && !c.yv) return de(c, 'olmaz', { x, n: 0, s: 0 }, { kime: -1 }), false; if (x === 'isitici' && !var_(c, 'donuk')) return false;
  c.bek[x] = SISTEM[x][1]; if (c.stok[x] !== undefined) c.stok[x]--; if (c.n > 1 && !var_(c, 'telsiz')) de(c, 'yapti', { x, g: rolu(c, k) }, { kimeYok: k });
  const T = T_(c), yav = (n) => { c.hiz = Math.max(0, c.hiz - n); return { h: yuv(c.hiz) }; };
  switch (x) {
    case 'fren': { const kay = var_(c, 'buz') && !(c.kumT > 0), g_ = 18 * c.guc * (T.id === 'komur' ? 0.85 : T.id === 'manyetik' ? 1.25 : 1); if (kay && T.id !== 'buzkiran') { de(c, 'frenkay'); break; } c.islak = 0; de(c, 'fren', yav(kay ? g_ / 2 : g_)); break; }
    case 'tahliye': if (c.valf) { c.valf = 0; c.bek.tahliye = 3; de(c, 'valfacildi'); break; } { const a = var_(c, 'kumfirtina') && !c.frenAcik; if (a) c.frenAcik = 1; c.bas = Math.max(0, c.bas - (T.id === 'posta' ? 25 : 22)); if (T.id !== 'manyetik') yav(10); if (T.id === 'posta' && r(c) < 0.18) c.valf = 1; de(c, 'tahliye', { b: yuv(c.bas), a: a ? 1 : 0 }); } break;
    case 'vagon': c.vagon--; c.kop++; c.guc += T.id === 'celik' ? 0.16 : 0.12; if (T.id === 'nukleer') c.puan -= 150; c.gev = 0; c.yv = null; de(c, 'vagon', { k: c.vagon }); break;
    case 'kum': c.kumT = 5; de(c, 'kum'); break;
    case 'isitici': c.isit = T.id === 'buzkiran' ? 0.6 : 1.2; de(c, 'isitici'); break;
    case 'sogutma': c.bas = Math.max(0, c.bas - 35); de(c, 'sogutma', { b: yuv(c.bas) }); break;
    case 'kocbasi': c.koc = 5; de(c, 'kocbasi'); break;
    case 'kanca': if (c.yard && c.yard.yan && rayi(c) === c.yard.r) { c.kancali = 1; de(c, 'kanca', yav(35)); } else de(c, 'kancabos'); break;
    case 'kopuk': if (c.yangin > 0) c.bek.fren = Math.max(c.bek.fren, 4); c.yangin = 0; c.yv = null; de(c, 'kopuk'); break;
    case 'capa': de(c, 'capa', yav(T.id === 'manyetik' ? 37 : 30)); break;
    default:
  }
  return true;
}
export const rolu = (c, k) => (c.n === 1 ? 0 : Math.min(2, k));
function makasla(c, h, k) { c.gec = { h, s: makasSn(c), T: makasSn(c) }; de(c, 'makas'); if (c.n > 1 && !var_(c, 'telsiz')) de(c, 'yapti', { x: 'makas', r: h, g: rolu(c, k) }, { kimeYok: k }); }
// ---- bir adım
export function adim(c) {
  if (c.bitti) return; if (c.dur > 0) { c.dur -= DT; return; } c.t += DT; if (c.t < 0) return; if (!c.basladi) { c.basladi = 1; de(c, 'basla'); } const T = T_(c), son = c.sonsuz ? 99 : c.hedef - c.km;
  for (const x in c.hal) if (c.hal[x] > 0) { c.hal[x] -= DT; if (c.hal[x] <= 0) { if (x === 'donuk') { c.zor = 0; c.isit = 0; de(c, 'cozuldu'); } if (x === 'kumfirtina') c.frenAcik = 0; } } for (const x in c.bek) if (c.bek[x] > 0) c.bek[x] = Math.max(0, c.bek[x] - DT);
  for (const x of ['kumT', 'koc', 'dudT']) if (c[x] > 0) c[x] -= DT;
  if (c.isit > 0) { c.isit -= DT; if (c.isit <= 0) { c.hal.donuk = 0; c.zor = 0; de(c, 'cozuldu'); if (c.zorh !== undefined) { makasla(c, c.zorh, 0); delete c.zorh; } } } else if (c.zor > 0) { c.zor -= DT; if (c.zor <= 0) { c.hal.donuk = 0; de(c, 'cozuldu'); if (c.zorh !== undefined) { makasla(c, c.zorh, 0); delete c.zorh; } } }
  if (c.gec) { c.gec.s -= DT; if (c.gec.s <= 0) { c.ray = c.gec.h; c.gec = null; de(c, 'ray', { r: c.ray }); } }
  // Kazan ve hız
  const isi = PAY.basinc * (var_(c, 'col') ? (T.id === 'celik' ? 1.4 : 1.8) : 1) * (T.id === 'buzkiran' && (var_(c, 'tunel') || var_(c, 'col')) ? 1.4 : 1) * (son < 2 ? 0.4 : 1) * (1 + 0.12 * bolum(c)) * (c.sonsuz ? 1 + c.km * 0.009 : 1); c.bas = Math.min(100, c.bas + isi * DT);
  if (c.bas >= 100) { if (!c.pat) de(c, 'b100'); c.pat += DT; if (c.pat >= 4) return bitir(c, 'kazan'); } else { if (c.bas < 97) c.pat = 0; if (c.bas >= 85 && !c.b85) { c.b85 = 1; de(c, 'b85'); } if (c.bas < 78) c.b85 = 0; }
  const ek = c.sonsuz && c.km > 20 ? 8 * Math.floor((c.km - 15) / 5) : 0, it = (55 + T.hiz * 0.45 + ek) * (PAY.taban + PAY.ust * c.bas / 100) * (1 - 0.03 * c.kop), hed = Math.max(son < 2 ? PAY.son : PAY.dip, it); c.hiz += (hed - c.hiz) * (hed > c.hiz ? PAY.itis : PAY.itis * 0.35) * DT;
  if (var_(c, 'yokus')) c.hiz += (25 / 6) * DT; if (var_(c, 'tirmanis')) c.hiz -= (18 / 5) * DT; c.hiz = Math.max(son < 2 ? 0 : 35, Math.min(AZAMI, c.hiz));
  const once = c.km; c.km += Math.max(12, c.hiz) * PAY.YOL * DT;
  // Süren arızalar
  if (c.yangin > 0) { c.yangin -= DT; c.can = Math.max(0, c.can - 3 * DT); if (c.yangin <= 0) de(c, 'sondu'); } if (c.yv) { c.yv.s += DT; c.can = Math.max(0, c.can - 1.5 * DT); if (T.id === 'askeri' && c.yv.s > 6) return bitir(c, 'patladi'); if (c.yv.s > 14) { c.yv = null; de(c, 'sondu'); } }
  if (c.gev > 0) { c.gev -= DT; if (c.gev <= 0) { c.vagon--; de(c, 'devrildi', { v: hasar(c, 25, 'devrik') }); } }
  if (var_(c, 'ruzgar') && c.hiz > 110 && !c.sars) { c.sars = 1; de(c, 'sarsildi', { v: hasar(c, T.id === 'kimya' ? 24 : 12, 'doga') }); } if (!var_(c, 'ruzgar')) c.sars = 0; if (var_(c, 'rulman') && c.hiz > 120) { c.rul = (c.rul || 0) + DT; if (c.rul > 2) { c.rul = 0; hasar(c, 5, 'ariza'); de(c, 'rulhasar'); } }
  if (c.can <= 0) return bitir(c, 'devrildi'); if (c.can < c.azami * 0.3 && !c.az) { c.az = 1; de(c, 'az'); }
  // Yaklaşanlar
  for (const e of c.E) { const o = e.T; e.T -= DT; if (e.id === 'serseri' && o > 2.2 && e.T <= 2.2) { const k = kapat(c, 2); e.kap = k; de(c, 'serseri2', { a: [0, 1, 2].filter((x) => !k.includes(x)), r: k[0] }); } if (e.T <= 0) { carpma(c, e); if (c.bitti) return; } } c.E = c.E.filter((e) => e.T > 0);
  if (c.sonra) { c.sonra.t -= DT; if (c.sonra.t <= 0) { const s = c.sonra; c.sonra = null; engel(c, 'ciftmakas', [rayi(c)], s.T); } }
  for (const e of c.F) { const o = e.T; e.T -= DT; if (e.id === 'yardim' && o > 0 && e.T <= 0) { c.yard = { r: e.r, yan: 1 }; de(c, 'yardimyan', { r: e.r }); e.T = -0.001; e.k = 5; } else if (e.k !== undefined) { e.k -= DT; if (e.k <= 0 || c.kancali) { firsat(c, e); e.sil = 1; } } else if (e.T <= 0) { firsat(c, e); e.sil = 1; } } c.F = c.F.filter((e) => !e.sil);
  // Kilometre sözleri, kontrol noktası, bitiş
  if (c.sonsuz) { if (Math.floor(c.km / 5) > Math.floor(once / 5)) { c.can = Math.min(c.azami, c.can + 20); const x = rasgeleEk(c); if (c.stok[x] !== undefined) c.stok[x]++; c.puan += 200; de(c, 'kontrol', { k: Math.floor(c.km / 5) * 5, x }); } } else {
    const kal = c.hedef - c.km; if (kal <= 0) { if (c.hiz <= RAMPA) { c.puan += 1000 + yuv(c.can); return bitir(c, 'durdu'); } return bitir(c, 'rampa'); } const m = Math.ceil(kal); if (m < c.kmSon) { c.kmSon = m; if (m <= 3) de(c, 'kmson', { k: m, h: yuv(c.hiz) }); else if (m % 5 === 0) de(c, 'km', { k: m, h: yuv(c.hiz) }); }
    if (kal < 3.2 && !c.kumy) { c.kumy = 1; olayCikar(c, 'kumyatagi'); }
  }
  // Yeni olay
  if (c.t > 4 && (c.sonsuz || c.hedef - c.km > 1.2) && c.km - c.sonOlay > PAY.ara * (c.sonOlay ? 1 : 0.35) && c.E.length === 0 && !c.sonra) {
    if (!c.sira.length) deste(c); const id = c.sira.pop(); olayCikar(c, id); const b = bolum(c); if (b && OL[id].t !== 'engel' && id !== 'kaynak') c.cift = r(c) < [0, 0.45, 0.65][b] ? 2.2 + r(c) * 1.5 : 0;
  }
  if (c.cift > 0) { c.cift -= DT; if (c.cift <= 0 && !c.E.length) engelCikar(c, sec(c, ['karsi', 'kaya', 'bosvagon', 'agac', ...(bolum(c) > 1 && !var_(c, 'sis') ? ['ciftkaya', 'cig'] : [])])); }
}
// ---- bilgisayar: z 0 kolay, 1 orta, 2 zor. Kendi görevindeki işleri yapar
export function bot(c, k, z) {
  if (c.bitti || c.t < 0) return; const B = (c.bot[k] = c.bot[k] || { b: 0, g: null }); B.b -= DT; const yap = (x) => girdi(c, k, { k: x }), benim = (x) => c.bek[x] !== undefined && gorev(c.n, k, x) && kullanilir(c, x), tep = [1.5, 1, 0.6][z];
  if (gorev(c.n, k, 'makas')) {
    const e = c.E.slice().sort((a, b_) => a.T - b_.T)[0], s = rayi(c); if (e && e.T0 - e.T > tep && !(e.id === 'serseri' && e.T > 2.1)) { if (e.z === undefined) e.z = r(c) < [0.2, 0.1, 0.04][z] ? 1 : 0; if (OL[e.id].dud && !e.dud) yap('duduk'); if (!e.z && e.kap.includes(s)) { const a = [0, 1, 2].filter((x) => !e.kap.includes(x)).sort((x, y) => Math.abs(x - s) - Math.abs(y - s))[0]; if (Math.abs(a - s) * makasSn(c) > e.T || c.zor > 0) { if (benim('kocbasi') && OL[e.id].koc !== undefined) yap('kocbasi'); } else if (!c.gec && B.b <= 0) { yap(a < s ? 'sol' : 'sag'); B.b = 0.3; } } }
    else if (!c.E.length && B.b <= 0) { const f = c.F.find((x) => OL[x.id].r) || (c.yard && { r: c.yard.r }); if (f && f.r !== s && !c.gec) { yap(f.r < s ? 'sol' : 'sag'); B.b = 0.8; } if (c.F.some((x) => x.id === 'koy' && !x.dud)) yap('duduk'); }
  }
  if (B.b > 0) return; const kal = c.sonsuz ? 9 : c.hedef - c.km, zor = 0.3 + z * 0.3;
  if ((c.yangin > 0 || c.yv) && benim('kopuk')) { yap('kopuk'); B.b = tep; return; } if ((c.yv || (c.gev > 0 && c.gev < 5)) && benim('vagon')) { yap('vagon'); B.b = tep; return; } if (c.yard && c.yard.yan && rayi(c) === c.yard.r && benim('kanca')) { yap('kanca'); B.b = tep; return; } if (var_(c, 'donuk') && benim('isitici')) yap('isitici');
  if (benim('sogutma') && (c.bas > 78 || (kal < 5 && c.bas > 30))) { yap('sogutma'); B.b = tep; return; } if (benim('tahliye') && (c.bas > 45 - z * 12 || var_(c, 'kumfirtina') || kal < 5)) { yap('tahliye'); B.b = tep + 0.5; return; }
  if (var_(c, 'buz') && benim('kum') && !(c.kumT > 0) && c.bek.fren < 3) yap('kum'); if (benim('fren') && (c.hiz > 70 || kal < 4) && !(var_(c, 'buz') && !(c.kumT > 0)) && r(c) < zor * 0.2) { yap('fren'); B.b = tep; return; }
  if (benim('vagon') && kal < 14 && c.kop < 1 + z + (kal < 4 ? 1 : 0) && r(c) < 0.01) yap('vagon'); if (benim('capa') && kal < 1.3 && c.hiz > RAMPA) { yap('capa'); B.b = tep; }
  if (c.sonsuz && benim('capa') && c.hiz > 130) { yap('capa'); B.b = tep; }
}
export function goster(c, k) {
  const T = T_(c); return { t: c.t, n: c.n, k, tren: c.tren, km: Math.round(c.km * 100) / 100, hedef: c.sonsuz ? 0 : c.hedef, hiz: yuv(c.hiz), bas: yuv(c.bas), can: Math.ceil(c.can), azami: c.azami, ray: c.ray, gec: c.gec ? [c.gec.h, Math.round((1 - c.gec.s / c.gec.T) * 100) / 100] : null, vagon: c.vagon, vt: T.vagon, kop: c.kop, puan: Math.round(c.puan + c.km * 10), yangin: c.yangin > 0 ? 1 : 0, yv: c.yv ? c.yv.i : 0, gev: c.gev > 0 ? 1 : 0, koc: c.koc > 0 ? 1 : 0, pat: c.bas >= 100 ? Math.max(0, Math.ceil(4 - c.pat)) : 0, valf: c.valf ? 1 : 0,
    hal: Object.keys(c.hal).filter((x) => c.hal[x] > 0).map((x) => [x, Math.ceil(c.hal[x])]), S: [...TEMEL, ...c.ek].map((x) => [x, Math.ceil(c.bek[x]), c.stok[x] === undefined ? -1 : c.stok[x]]), E: c.E.map((e) => [e.id, e.kap, Math.round(e.T * 10) / 10, e.T0]), F: c.F.map((e) => [e.id, e.r === undefined ? -1 : e.r, Math.max(0, Math.round(e.T * 10) / 10)]), yard: c.yard && c.yard.yan ? c.yard.r : -1 };
}
export { EK, HAZIR };
