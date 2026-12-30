// Küre Avcısı'nın motoru: saf ve belirlenimci, telefonda (nişan) ve sunucuda (atış) aynı dosya çalışır.
// Tahta T.s[sıra][yuva]: null | { r: renk 0-5, b?: buzlu, g?: rengi gizli (kaç atış), i?: işaretli } | { y: yaratık, r?, c: can, n: atış sayacı, ... }. T.p: ilk sıranın kayması (0 geniş, 1 dar).
// Benim yorumlarım: tavan inince üste yeni sıra gelir, yukarı itilince en üst sıra gider; kilit, yaratığın o anki komşularından hesaplanır; yaratığa özel küre 2 can işler; 6'dan çok koparma süreyi değil ıska sayısını sıfırlar; tahta boşalırsa 500 puanla yeni sıralar gelir;
// yan yana iki aynı tür elit gelmez; aynı açıya üst üste üç atışta yeni küre o hedefin renginden başka gelir; süre dolunca küre o anki açıyla atılır.
import { KADEME, OZEL, yar } from './kureveri';

export const ACI = Array.from({ length: 13 }, (_, i) => (i - 6) * 10), YUK = Math.sqrt(3) / 2;
const TEK = Object.keys(OZEL), GUCLER = ['don', 'cift', 'uclu', 'kanca'];
export function rasgele(T) { T.tohum = (T.tohum + 0x6d2b79f5) >>> 0; let t = T.tohum; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const tam = (T, n) => Math.floor(rasgele(T) * n), sec = (T, l) => l[tam(T, l.length)];
const dar = (T, r) => (r + T.p) % 2, en = (T, r) => T.gen - dar(T, r);
export const merkez = (T, r, c) => [c + 0.5 + dar(T, r) / 2, r * YUK + 0.5];
export const komsu = (T, r, c) => { const d = dar(T, r); return [[r, c - 1], [r, c + 1], [r - 1, c - 1 + d], [r - 1, c + d], [r + 1, c - 1 + d], [r + 1, c + d]].filter(([a, b]) => a >= 0 && b >= 0 && b < en(T, a)); };
const al = (T, r, c) => (T.s[r] && T.s[r][c]) || null, koy = (T, r, c, h) => { while (T.s.length <= r) T.s.push(Array(en(T, T.s.length)).fill(null)); T.s[r][c] = h; };
const hepsi = (T) => T.s.flatMap((l, r) => l.map((h, c) => h && [r, c, h]).filter(Boolean)), alt = (T, r, c) => komsu(T, r, c).filter(([a]) => a > r);
const say = (T, y) => hepsi(T).filter(([, , h]) => h.y === y).length;
export const enAlt = (T) => { for (let r = T.s.length - 1; r >= 0; r--) if (T.s[r].some(Boolean)) return r + 1; return 0; };
const ozellik = (h, x) => yar(h.y)[3].includes(x);

// ---- kilit: canlı tutucuların o anki tuttuğu küreler
export function kilitler(T) {
  const K = new Map(), ekle = (l, h) => l.forEach(([a, b]) => { const q = al(T, a, b); if (q && !q.y) K.set(`${a},${b}`, h.y); });
  hepsi(T).forEach(([r, c, h]) => { if (!h.y) return; const A = alt(T, r, c); if (h.y === 4) ekle(A.slice(0, 1), h); else if (h.y === 16) ekle([...A, ...(A[0] ? alt(T, ...A[0]).slice(0, 1) : [])], h); else if (h.y === 23) ekle([[r, c - 1], [r, c + 1]], h); else if (h.y === 42) ekle([...A, ...A.flatMap(([a, b]) => alt(T, a, b))], h); else if (h.y === 49) ekle(komsu(T, r, c), h); }); return K;
}
const renkli = (h) => h && !h.b && h.r >= 0 && (!h.y || h.y === 18);
export function kume(T, r, c, K = kilitler(T)) { const h = al(T, r, c); if (!renkli(h) || K.has(`${r},${c}`)) return []; const G = new Set([`${r},${c}`]), y = [[r, c]]; for (let i = 0; i < y.length; i++) for (const [a, b] of komsu(T, ...y[i])) { const k = `${a},${b}`, q = al(T, a, b); if (!G.has(k) && renkli(q) && q.r === h.r && !K.has(k)) { G.add(k); y.push([a, b]); } } return y; }
export function asili(T) { const G = new Set(), y = []; (T.s[0] || []).forEach((h, c) => { if (h) { G.add(`0,${c}`); y.push([0, c]); } }); for (let i = 0; i < y.length; i++) for (const [a, b] of komsu(T, ...y[i])) { const k = `${a},${b}`; if (!G.has(k) && al(T, a, b)) { G.add(k); y.push([a, b]); } } return hepsi(T).filter(([r, c]) => !G.has(`${r},${c}`)); }

// ---- ışın: a açı sırası (0-12). Dönen: yol, sekilen duvarlar (0 sol, 1 sağ), konacağı yuva, çarptığı öğe
export function tara(T, a, tur, ters) {
  const W = T.gen, rad = ((ters ? -ACI[a] : ACI[a]) * Math.PI) / 180, AD = 0.05; let x = W / 2, y = T.derin * YUK + 0.9, dx = Math.sin(rad) * AD; const dy = -Math.cos(rad) * AD, yol = [[x, y]], sek = [], H = hepsi(T).map(([r, c, h]) => [r, c, ...merkez(T, r, c), h.y === 25 && tur !== 'isin' ? 1.25 : 0.86]), del = [];
  for (let i = 0; i < 3000; i++) {
    x += dx; y += dy; if (x < 0.5 || x > W - 0.5) { x = Math.max(0.5, Math.min(W - 0.5, x)); dx = -dx; sek.push(dx > 0 ? 0 : 1); yol.push([x, y]); }
    if (tur === 'isin') H.forEach((q) => { if (!q[5] && Math.hypot(q[2] - x, q[3] - y) < 0.62) { q[5] = 1; del.push([q[0], q[1]]); } }); else if (tur !== 'cift' || sek.length >= 2 || y <= 0.6) { const v = H.find((q) => Math.hypot(q[2] - x, q[3] - y) < q[4]); if (v) { yol.push([x, y]); return { yol, sek, v: [v[0], v[1]], ...yuva(T, x, y) }; } }
    if (y <= 0.5) { yol.push([x, 0.5]); return { yol, sek, v: null, del, ...yuva(T, x, 0.5) }; }
  } return { yol, sek, v: null, del, r: 0, c: 0 };
}
function yuva(T, x, y) { let iyi = [1e9, 0, 0]; const r0 = Math.round((y - 0.5) / YUK); for (let r = Math.max(0, r0 - 2); r <= r0 + 2; r++) for (let c = 0; c < en(T, r); c++) { if (al(T, r, c)) continue; if (r && !komsu(T, r, c).some(([a, b]) => al(T, a, b))) continue; const [mx, my] = merkez(T, r, c), d = Math.hypot(mx - x, my - y); if (d < iyi[0]) iyi = [d, r, c]; } return { r: iyi[1], c: iyi[2] }; }
// Nişan okuması ve bot için: atılsa ne olur (tahtaya dokunmaz)
export function dene(T, a, kure) {
  const t = tara(T, a, typeof kure === 'string' ? kure : undefined), v = t.v && al(T, ...t.v), K = kilitler(T), s = { ...t, h: v, kilit: t.v ? K.get(t.v.join()) : undefined, pat: 0, kop: 0, yar: 0 }; if (typeof kure === 'string') { s.pat = kure === 'isin' ? t.del.length : kure === 'bomba' ? komsu(T, t.r, t.c).filter(([p, q]) => al(T, p, q)).length : t.v ? 1 : 0; return s; }
  if (v && v.y === 36) return { ...s, yutar: 1 }; const e = al(T, t.r, t.c); koy(T, t.r, t.c, { r: kure }); const G = kume(T, t.r, t.c, kilitler(T)); s.grup = G.length;
  if (G.length > 2) { const eski = G.map(([p, q]) => [p, q, al(T, p, q)]); G.forEach(([p, q]) => koy(T, p, q, null)); const D = asili(T); s.pat = G.length; s.kop = D.filter(([, , h]) => !h.y).length; s.yar = D.length - s.kop; eski.forEach(([p, q, h]) => koy(T, p, q, h)); } koy(T, t.r, t.c, e); return s;
}

// ---- sıra üretimi
const canliRenk = (T) => { const G = new Set(hepsi(T).filter(([, , h]) => renkli(h) || (h.r >= 0 && !h.y)).map(([, , h]) => h.r)); return G.size ? [...G] : Array.from({ length: T.renk }, (_, i) => i); };
const kademe = (p) => KADEME.filter((x) => p >= x).length;
function yaratikSec(T) { const k = T.kad, u = rasgele(T), g = k === 1 ? 1 : u < 0.62 ? k : u < 0.9 ? k - 1 : 1 + tam(T, k); let y = (g - 1) * 15 + 1 + tam(T, 15); if (y === 60 && (rasgele(T) < 0.5 || say(T, 60))) y = 46 + tam(T, 9); if (y > 45 && say(T, y)) y = 31 + tam(T, 15); if (y === 59 || y === 56) y = T.s.length && y === 59 ? 59 : 56; return y; }
export const yeniYaratik = (T, y) => { const h = { y, c: yar(y)[2], n: 0, r: -1 }; if ([2, 18, 27, 30, 50].includes(y)) h.r = tam(T, T.renk); if (y === 50) h.r2 = tam(T, T.renk); return h; };
function satir(T, r, yog = 1) {
  const n = en(T, r), l = Array(n).fill(null), bosluk = tam(T, n), gen = 1 + tam(T, 2); let once = tam(T, T.renk), yn = 0;
  for (let c = 0; c < n; c++) { if ((c >= bosluk && c < bosluk + gen) || rasgele(T) < 0.07) continue; if (rasgele(T) > 0.62) once = tam(T, T.renk); const ust = al(T, r - 1, Math.min(c, en(T, Math.max(0, r - 1)) - 1)); if (ust && !ust.y && rasgele(T) < 0.28) once = ust.r; l[c] = { r: once }; if (yn < (T.kad > 2 ? 3 : 2) && rasgele(T) < (0.08 + T.kad * 0.02) * yog) { l[c] = yeniYaratik(T, yaratikSec(T)); yn++; } }
  for (let c = 0; c < n; c++) if (l[c] && l[c].y === 56) { l.forEach((h, i) => { if (i !== c && h && h.y === 56) l[i] = { r: once }; }); const b = Math.min(c, n - 3); for (let i = 0; i < n; i++) if (l[i] && l[i].y === 56) l[i] = { r: once }; for (let i = b; i < b + 3; i++) l[i] = { ...yeniYaratik(T, 56) }; break; } return l;
}
// Üstten yeni sıra: eski sıralardan hiçbiri boşta kalmasın diye gerekli yuvalar doldurulur
function ustenSira(T, yog) { T.p = 1 - T.p; T.s.unshift(Array(en(T, 0)).fill(null)); T.s[0] = satir(T, 0, yog); for (let i = 0; i < 30; i++) { const D = asili(T).filter(([r]) => r === 1); if (!D.length) break; const [r, c] = D[0], u = komsu(T, r, c).filter(([a]) => a === 0); koy(T, ...sec(T, u), { r: tam(T, T.renk) }); } return T.s[0].filter((h) => h && h.y).map((h) => h.y); }
export function tahtaKur(o) { const T = { tohum: o.tohum >>> 0 || 1, gen: o.gen, derin: o.derin, renk: o.renk, lim: o.lim, sure: o.sure, vs: o.vs ? 1 : 0, p: 0, s: [], puan: 0, kad: 1, iska: 0, seri: 0, atis: 0, kalan: o.sure, el: [], oz: [], uc: 0, cp: 0, kanca: 0, don: 0, ayni: [0, 0], nis: 6, bitti: 0, v: 1, ist: { pat: 0, kop: 0, yar: 0, seri: 0 } }; for (let i = 0; i < 5; i++) ustenSira(T, 0.7); T.el = [kureUret(T), kureUret(T), kureUret(T)]; return T; }
function kureUret(T, haric) { let l = canliRenk(T); if (haric !== undefined && l.length > 1) l = l.filter((x) => x !== haric); return sec(T, l); }

// ---- atış
export function at(T, a, sira) {
  const L = [], ek = (...x) => { L.push(x); }, eli = elListe(T), i = Math.max(0, Math.min(eli.length - 1, sira | 0)), K = eli[i], ozel = typeof K === 'string'; if (ozel) T.oz.splice(T.oz.indexOf(K), 1); else { T.el.splice(i, 1); }
  a = Math.max(0, Math.min(12, a | 0)); T.nis = a; T.ayni = T.ayni[0] === a ? [a, T.ayni[1] + 1] : [a, 1]; T.atis++; const once = T.puan; let t = tara(T, a, ozel ? K : undefined); const ilkYol = t.yol, sek = t.sek.length; let kopan = 0, patlayan = 0, oldu = false, hedefR; const carp = [1, 1, 1.5, 2][Math.min(3, T.seri + 1)] * (T.cp > 0 ? 2 : 1), puan = (n) => { const x = Math.round(n * carp); T.puan += x; return x; };
  const kuyruk = [], sil = (r, c) => { const h = al(T, r, c); koy(T, r, c, null); return h; };
  // yaratığa vuruş: n can, tur 'yan' | 'temas' | 'ozel'
  const vur = (r, c, n, tur, bil = {}) => {
    const h = al(T, r, c); if (!h || !h.y) return; const y = h.y, O = (x) => ozellik(h, x); if (tur !== 'ozel') { if (O('k') || O('o') || (tur === 'yan' && !O('y')) || (tur === 'temas' && !O('t')) || (O('a') && bil.alttan) || (y === 20 && h.kapali)) { if (tur === 'temas' || y === 31) ek('sek', y); return; } }
    if (tur === 'ozel') { if (y === 58 && !['cift', 'boya', 'bomba'].includes(K)) return ek('sek', y); if (y === 40 && !['bomba', 'alev', 'isin'].includes(K)) return ek('sek', y); n = y === 48 && K === 'alev' ? 3 : [23, 32, 62, 5].includes(y) && K === 'alev' ? 9 : y === 56 ? 9 : 2; }
    if (y === 33 && tur !== 'ozel') { if (h.once === bil.renk || bil.renk === undefined) return ek('vur', y, h.c); h.once = bil.renk; n = 1; } if (y === 50 && tur !== 'ozel' && bil.renk !== undefined && bil.renk !== h.r) return ek('vur', y, h.c, h.r);
    if (y === 43 && tur === 'yan') { const bos = [[r, c - 1], [r, c + 1]].filter(([p, q]) => q >= 0 && q < en(T, p) && !al(T, p, q)); if (bos.length) { sil(r, c); koy(T, ...sec(T, bos), h); return ek('kac', y); } n = 9; }
    if (y === 5 && tur === 'yan') n = 2;
    h.c -= n; if (h.c > 0) {
      if (y === 3 || y === 15) { const bos = y === 3 ? komsu(T, r, c).filter(([p, q]) => p === r && !al(T, p, q)) : (T.s[0] || []).map((q, i2) => [0, i2]).filter(([p, q]) => !al(T, p, q)); const y2 = bos.length ? bos : hepsi(T).flatMap(([p, q]) => komsu(T, p, q)).filter(([p, q]) => !al(T, p, q) && p < T.derin - 2); if (y2.length) { sil(r, c); koy(T, ...sec(T, y2), h); } return ek('kac', y); }
      if (y === 26) { const l = komsu(T, r, c).filter(([p, q]) => { const z = al(T, p, q); return z && !z.y && !z.b; }); if (l.length) al(T, ...sec(T, l)).b = 1; } if (y === 50) h.r = h.r2; return ek('vur', y, h.c, y === 50 ? h.r : undefined);
    }
    kuyruk.push([r, c, h, bil]); sil(r, c);
  };
  const oldur = () => { // sıradaki ölümlerin sonuçları
    while (kuyruk.length) {
      const [r, c, h, bil] = kuyruk.shift(), y = h.y; if (y === 2) { koy(T, r, c, { r: h.r }); puan(30); ek('ac', y, h.r); continue; } kopan++; if (y <= 60) T.ist.yar++; ek('oldu', y, puan(yar(y)[1] + (y === 22 && sek ? 120 : 0)));
      const N = komsu(T, r, c), top = N.filter(([p, q]) => { const z = al(T, p, q); return z && !z.y; }), A = N.filter(([p]) => p > r), sil1 = (l) => l.forEach(([p, q]) => { const z = al(T, p, q); if (!z) return; if (z.y) return vur(p, q, 1, 'yan'); sil(p, q); kopan++; puan(10); });
      if (y >= 11 && y <= 14) { const R = [3, 1, 0, 2][y - 11]; top.slice(0, 2).forEach(([p, q]) => { al(T, p, q).r = R; }); } if (y === 9) sil1(A.slice(0, 2)); if (y === 21 && top.length) koy(T, ...sec(T, top), yeniYaratik(T, 61)); if (y === 22 && sek) yukari(); if (y === 24) sil1((T.s[r + 1] || []).map((_, i2) => [r + 1, i2]));
      if (y === 28) hepsi(T).filter(([, , z]) => !z.y).sort((p, q) => Math.abs(p[0] - r) + Math.abs(p[1] - c) - Math.abs(q[0] - r) - Math.abs(q[1] - c)).slice(0, 3).forEach(([, , z]) => { z.g = 2; }); if (y === 30) (T.s[r] || []).forEach((z) => { if (z && !z.y && z.r === h.r) z.i = 1; }); if (y === 35) (T.s[r] || []).forEach((z, i2) => { if (z && z.y && z.y <= 15) { z.c = 0; kuyruk.push([r, i2, z, bil]); sil(r, i2); } });
      if (y === 39) T.iska = Math.max(0, T.iska - 2); if (y === 44) sil1(A.filter(([p, q]) => { const z = al(T, p, q); return z && !z.y; })); if (y === 45 || y === 54) sil1(N.slice(0, y === 45 ? 5 : 6)); if (y === 46) sil1([...A, ...A.flatMap(([p, q]) => alt(T, p, q))]); if (y === 47) sil1((T.s[r] || []).map((_, i2) => [r, i2])); if (y === 51) ozelVer(); if (y === 53) yukari();
      if (y === 56) hepsi(T).forEach(([p, q, z]) => { if (z.y === 56) { sil(p, q); kopan++; } }); if (y === 59) sil1(hepsi(T).filter(([p, q]) => Math.abs(p - r) <= 2 && Math.abs(q - c) <= 2).map(([p, q]) => [p, q])); if (y === 60) { const l = hepsi(T); l.forEach(([p, q]) => sil(p, q)); kopan += l.length; ek('ejder'); }
      if (y > 15 && y <= 60 && rasgele(T) < 0.15) gucVer();
    }
  };
  const ozelVer = () => { if (T.oz.length >= 2) return; const z = sec(T, TEK.filter((x) => !T.oz.includes(x))); T.oz.push(z); ek('ozel', z); }, gucVer = () => { const z = sec(T, GUCLER); if (z === 'don') T.don = 1; else if (z === 'cift') T.cp = 4; else if (z === 'uclu') T.uc = 4; else T.kanca = 1; ek('guc', z); };
  const yukari = () => { if (T.s.length > 2) { T.s.shift(); T.p = 1 - T.p; ek('yukari'); } };
  const dok = () => { oldur(); for (let q = 0; q < 12; q++) { const D = asili(T); if (!D.length) break; const Y = D.filter(([, , h]) => h.y && h.y <= 60), kur = D.filter(([, , h]) => h.y === 24); let p = 0; D.forEach(([r, c, h]) => { sil(r, c); p += h.y ? yar(h.y)[1] * 2 : 25 * (h.i ? 2 : 1); }); kopan += D.length; T.ist.yar += Y.length; T.ist.kop += D.length; ek('kop', D.length - Y.length, Y.map(([, , h]) => h.y), puan(p)); if (Y.some(([, , h]) => h.y === 60)) { hepsi(T).forEach(([p2, q2]) => sil(p2, q2)); ek('ejder'); } if (Y.some(([, , h]) => h.y === 53)) yukari(); if (Y.some(([, , h]) => h.y === 51)) ozelVer(); kur.length = 0; oldur(); } };
  const patlat = (G, renk) => { let p = 0; G.forEach(([r, c]) => { const h = al(T, r, c); p += h.y ? yar(h.y)[1] : 10 * (h.i ? 2 : 1); if (h.y) T.ist.yar++; sil(r, c); }); patlayan += G.length; kopan += G.length; T.ist.pat += G.length; ek('pat', G.length, puan(p), renk); const Y = new Map(); G.forEach(([r, c]) => komsu(T, r, c).forEach(([p2, q]) => { const h = al(T, p2, q); if (h && h.b) { delete h.b; } if (h && h.y) { const k = `${p2},${q}`, alttan = r > p2; if (!Y.has(k)) Y.set(k, [p2, q, alttan]); else if (!alttan) Y.get(k)[2] = false; } })); Y.forEach(([p2, q, alttan]) => vur(p2, q, 1, 'yan', { alttan, renk })); hepsi(T).forEach(([r, c, h]) => { if (h.y === 34 && !komsu(T, r, c).some(([p2, q]) => al(T, p2, q) && p2 >= r)) { h.c = 0; kuyruk.push([r, c, h, {}]); sil(r, c); } }); };

  const V = t.v && al(T, ...t.v);
  if (!ozel) {
    if (V && V.y === 41 && V.c > 1) { V.c = 1; ek('ayna', 41); t = tara(T, a, undefined, true); }
    const v = t.v && al(T, ...t.v), alttan = !!t.v && t.r > t.v[0];
    if (v && v.y === 36) ek('yut', 36);
    else {
      koy(T, t.r, t.c, { r: K }); const G = kume(T, t.r, t.c); if (G.length > 2) { oldu = true; patlat(G, K); if (v && v.y && al(T, ...t.v) === v && ozellik(v, 't')) vur(...t.v, 1, 'temas', { alttan, renk: K }); dok(); }
      else if (v && v.y === 19) { koy(T, t.r, t.c, null); ek('yut', 19); } else if (v && v.y) { const kil = v.y, n0 = L.length; vur(...t.v, 1, 'temas', { alttan, renk: K }); dok(); if (L.length > n0 && L.some((x) => x[0] === 'oldu' || x[0] === 'ac')) oldu = true; if (!oldu && L.length === n0 && (ozellik({ y: kil }, 'k') || ozellik({ y: kil }, 'o'))) ek('sek', kil); }
    }
    if (T.ayni[1] >= 3 && v && v.r >= 0) hedefR = v.r;
  } else {
    const N = [[t.r, t.c], ...komsu(T, t.r, t.c)]; ek('kullan', K); let n = 0; const kir = (l) => l.forEach(([p, q]) => { const h = al(T, p, q); if (!h) return; n++; if (h.y) vur(p, q, 2, 'ozel'); else { sil(p, q); kopan++; T.ist.pat++; puan(10); } });
    if (K === 'isin') kir(t.del); if (K === 'bomba') kir(N); if (K === 'alev') { N.forEach(([p, q]) => { const h = al(T, p, q); if (h) delete h.b; }); if (t.v) kir([t.v]); } if (K === 'cift' && t.v) { const h = al(T, ...t.v), G = h && !h.y ? kume(T, ...t.v) : []; kir(G.length ? G : [t.v]); }
    if (K === 'boya') { const l = komsu(T, t.r, t.c).filter(([p, q]) => renkli(al(T, p, q))), R = l.length ? al(T, ...l[0]).r : tam(T, T.renk); if (t.v && al(T, ...t.v) && al(T, ...t.v).y) vur(...t.v, 2, 'ozel'); koy(T, t.r, t.c, { r: R }); l.forEach(([p, q]) => { const h = al(T, p, q); if (h) h.r = R; }); const G = kume(T, t.r, t.c); n = G.length; if (G.length > 2) patlat(G, R); }
    oldu = n > 0; ek('kir', n); dok();
  }
  T.ist.enCok = Math.max(T.ist.enCok || 0, kopan);

  // ---- atıştan sonra
  if (oldu) { T.seri++; T.ist.seri = Math.max(T.ist.seri, T.seri); if (T.seri > 1) ek('seri', T.seri); if (T.seri % 3 === 0) ozelVer(); if (kopan >= 6) { T.iska = 0; if (rasgele(T) < 0.35) gucVer(); } if (kopan >= 10) yukari(); }
  else { T.seri = 0; T.iska++; ek('iska', T.iska, T.lim); }
  if (T.cp) T.cp--; if (T.uc) T.uc--; let in_ = 0; hepsi(T).forEach(([, , h]) => { if (h.g) { h.g--; if (!h.g) delete h.g; } });
  hepsi(T).forEach(([r, c, h]) => {
    if (!h.y || al(T, r, c) !== h) return; h.n++; const N = komsu(T, r, c), top = N.filter(([p, q]) => { const z = al(T, p, q); return z && !z.y; }), bos = N.filter(([p, q]) => !al(T, p, q) && p < T.derin - 1), y = h.y;
    if (y === 7 && h.n % 3 === 0 && top.length) { al(T, ...top[0]).r = tam(T, T.renk); ek('etki', 7); } if (y === 18) { h.r = tam(T, T.renk); ek('renk', 18, h.r); } if (y === 20 && h.n % 2 === 0) { h.kapali = h.kapali ? 0 : 1; } if (y === 29 && h.n % 4 === 0) { const a2 = bos.filter(([p]) => p > r); if (a2.length) { sil(r, c); koy(T, ...sec(T, a2), h); ek('etki', 29); } }
    if (y === 32 && h.n === 5 && top.length) { koy(T, ...sec(T, top), yeniYaratik(T, 62)); ek('etki', 32); } if (y === 37 && h.n % 5 === 0 && bos.length) { koy(T, ...sec(T, bos), { r: tam(T, T.renk) }); ek('etki', 37); } if (y === 45) { if (h.n >= 4) { koy(T, r, c, yeniYaratik(T, 61)); ek('etki', 45); } else ek('tik', 45, 4 - h.n); } if (y === 48 && h.n % 4 === 0) { in_ = 1; ek('etki', 48); }
    if (y === 52 && h.n % 3 === 0 && top.length > 1) { const [p, q] = [al(T, ...top[0]), al(T, ...top[1])]; koy(T, ...top[0], q); koy(T, ...top[1], p); ek('etki', 52); } if (y === 53 && h.n >= 5) { sil(r, c); ek('etki', 53); } if (y === 57 && h.n % 4 === 0 && bos.length) { koy(T, ...sec(T, bos), yeniYaratik(T, 61)); ek('etki', 57); }
  });
  { const D = asili(T); if (D.length) { D.forEach(([r, c]) => sil(r, c)); ek('kop', D.length, [], puan(25 * D.length)); } }
  if (T.iska >= T.lim) { T.iska = 0; in_++; } if ((T.vs || T.kad === 4) && T.atis % 10 === 0) in_++; /* yarışta ve son kademede on atışta bir tavan kendiliğinden iner, yoksa maç bitmiyordu */ for (let q = 0; q < in_; q++) indir(T, L);
  const k = kademe(T.puan); if (k > T.kad) { T.kad = k; ek('kademe', k); ozelVer(); } if (!hepsi(T).length) { T.puan += 500; ek('temiz'); for (let q = 0; q < 5; q++) ustenSira(T, 0.8); }
  while (T.el.length < 3) T.el.push(kureUret(T, hedefR)); if (T.el.some((x) => !canliRenk(T).includes(x))) T.el = T.el.map((x) => (canliRenk(T).includes(x) ? x : kureUret(T)));
  kirp(T); if (enAlt(T) > T.derin) { T.bitti = 1; ek('bitti'); } else if (enAlt(T) > T.derin - 2) ek('kritik'); T.v++; T.don2 = T.don; T.don = 0; T.kalan = T.don2 || !T.sure ? 0 : sureTam(T); return { a, kure: K, yol: ilkYol, yol2: t.yol === ilkYol ? undefined : t.yol, sek: t.sek, L, kopan, puan: T.puan - once, oldu };
}
const kirp = (T) => { while (T.s.length && !T.s[T.s.length - 1].some(Boolean)) T.s.pop(); };
export const sureTam = (T) => (T.sure ? Math.max(5, T.sure - (say(T, 55) ? 2 : 0)) + 0.8 : 0); // atışın uçuşu ve sözü süreden yenmesin
export const elListe = (T) => [...T.el.slice(0, T.uc > 0 ? 3 : 2), ...T.oz];
export function indir(T, L) { if (T.kanca) { T.kanca = 0; L.push(['kanca']); return; } const y = ustenSira(T, 1); L.push(['indi', y]); if (enAlt(T) > T.derin) { T.bitti = 1; } }
export const saldiri = (T) => { const L = []; indir(T, L); if (T.bitti) L.push(['bitti']); else if (enAlt(T) > T.derin - 2) L.push(['kritik']); T.v++; return L; };

// ---- bot: bütün açıları ve elindeki küreleri dener, gücüne göre yanılır
export function botSec(T, z) { let iyi = [-1e9, 6, 0]; elListe(T).forEach((k, i) => { for (let a = 0; a < 13; a++) { const s = dene(T, a, k); let p = typeof k === 'string' ? s.pat * 6 - 14 + (enAlt(T) > T.derin - 3 ? 20 : 0) : s.yutar ? -20 : s.pat ? s.pat * 10 + s.kop * 22 + s.yar * 45 : (s.grup || 1) * 4 - s.r * 2.2; p += rasgele(T) * [70, 28, 6][z]; if (p > iyi[0]) iyi = [p, a, i]; } }); return iyi.slice(1); }

// ---- ekrana giden sıkıştırılmış tahta ve geri açılışı
export const sik = (T) => T.s.map((l) => l.map((h) => (!h ? 0 : h.y ? [h.y, h.r, h.c, h.kapali ? 1 : 0, h.n] : h.r + 1 + (h.b ? 10 : 0) + (h.i ? 20 : 0) + (h.g ? 40 : 0))));
export const acTahta = (o) => ({ ...o, s: o.s.map((l) => l.map((x) => (!x ? null : Array.isArray(x) ? { y: x[0], r: x[1], c: x[2], kapali: x[3], n: x[4] } : (() => { const h = { r: 0 }; if (x >= 40) { h.g = 1; x -= 40; } if (x >= 20) { h.i = 1; x -= 20; } if (x >= 10) { h.b = 1; x -= 10; } h.r = x - 1; return h; })()))) });
