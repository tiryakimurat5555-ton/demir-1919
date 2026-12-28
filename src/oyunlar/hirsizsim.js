// Hırsız Polis'in gerçek zamanlı sürüşü. Saf JavaScript: sunucu saniyede 20 adım işletir, testler hızla oynatır. c: düz JSON durum (m.d.c)
// Benim yorumlarım: polis kendi kurduğu engele takılmaz; kapan ve kamyon polisin bulunduğu şeride gider; iki araç ayrı koldayken temas ve yakalama olmaz;
// yol ayrımı anonsu 250 yerine 420 metre önce başlar (üç kolun adı 250 metrede okunup bitmiyor); keskin virajda fren drift sayılır ve nitro kazandırır.
import { HIRSIZ, POLIS, MUDAHALE, EKIPMAN, ENGEL, BOLGE, PAKET, KOL, OLAY } from './hirsizveri';

export const DT = 0.05;
const GAZ = [0.35, 0.72, 1], KOL_BOYU = 600, AYRIM = 420, YAKIN = 12;
// Araçların azami hızları birbirine yakınlaştırılır, üstüne bilgisayar maçlarıyla ayarlanmış küçük bir pay eklenir (özel güçler denk değil; bu yüzden azami hız ekranda söylenmez):
// 12 kilometrede 20 km/s fark, sürüşe bakmadan maçı belirliyordu.
const PAY = { simsek: -8, hayalet: -1, boga: 12, tilki: 6, devriye: 7, otoban: 0, zirhli: 13, siber: 1 };
const TAVAN = (h, a) => 279 + (h - 279) * 0.2 + PAY[a];
const ms = (h) => h / 3.6, sinir = (x, a, b) => Math.max(a, Math.min(b, x));
function r(c) { c.tohum = (c.tohum + 0x6d2b79f5) >>> 0; let t = c.tohum; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const tam = (c, n) => Math.floor(r(c) * n), sec = (c, l) => l[tam(c, l.length)];
const karis = (c, a) => { for (let i = a.length - 1; i > 0; i--) { const j = tam(c, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// kime: 0 hırsız, 1 polis, yoksa ikisi
const de = (c, kod, p, kime) => { c.ol.push({ no: ++c.no, kod, ...(p ? { p } : {}), ...(kime === undefined ? {} : { kime }) }); };

export function kur({ tohum, hedef, ara, uyari, arac, ekip }) {
  const c = { t: -3.2, tohum: tohum >>> 0 || 1, hedef, uyari, no: 0, ol: [], engel: [], eNo: 0, sonraki: 500, olayT: 22, kol: [null, null], kolBit: [0, 0], ayrimSoy: 0, heli: 0, sayac: 0, temas: 0, dalga: 0, konvoy: 0, duz: 0, takviye: 0, ruzgar: 0, yagmur: 0, yedek: 0, pusu: null, bitti: null, ist: { barikat: 0, polis: 0, enHiz: 0 } };
  const ad = ['cevre', 'tunel', 'firtina', 'hat'], n = Math.round(hedef / 2000), p = karis(c, Object.keys(PAKET)); let orta = []; while (orta.length < n - 2) orta = orta.concat(karis(c, ad.slice()));
  c.etap = ['sehir', ...orta.slice(0, n - 2), 'final'].map((b, i) => ({ b, p: BOLGE[b].tehlike ? null : p[i % p.length], kol: KOL[b] ? karis(c, KOL[b].map((_, j) => j)) : null }));
  c.i = 0;
  const h = HIRSIZ[arac[0]], q = POLIS[arac[1]];
  c.H = { arac: arac[0], serit: 1, gaz: 2, hiz: 60, m: 0, can: h.can, nitro: 40, nitroT: 0, carp: 0, carpO: 1, hava: 0, kilit: 0, ozelT: 0, ekip, bek: { ozel: 0, e0: 0, e1: 0, e2: 0 }, sessiz: 0, tampon: 0, sok: 0, yavas: 0, az: 0 };
  c.P = { arac: arac[1], serit: 1, gaz: 2, hiz: 60, m: -ara, can: q.can, enerji: 30, bek: Object.fromEntries(Object.keys(MUDAHALE).map((x) => [x, 0])), carp: 0, carpO: 1, savrul: 0, hava: 0, telsiz: 0, yok: 0 };
  return c;
}
const etapNo = (c, m) => sinir(Math.floor(m / 2000), 0, c.etap.length - 1);
export const bolge = (c, m = c.H.m) => { const e = c.etap[etapNo(c, Math.max(0, m))]; return { ...BOLGE[e.b], id: e.b, paket: e.p ? PAKET[e.p] : null }; };
export const bolgeAdi = (c, i) => { const e = c.etap[i]; return `${BOLGE[e.b].ad}${e.p ? `, ${PAKET[e.p].ad}` : ''}`; };
export const kollar = (c, i) => { const e = c.etap[i]; return e && e.kol && i < c.etap.length - 1 ? e.kol.map((j) => KOL[e.b][j]) : null; };
export const kolu = (c, k) => (c.kol[k] ? KOL[c.kol[k][0]].find((x) => x.id === c.kol[k][1]) : null);
const ayniYol = (c) => { const a = c.kol[0], b = c.kol[1]; return !a || !b ? !a === !b || Math.abs(c.H.m - c.P.m) > KOL_BOYU || !ikiKol(c) : a[1] === b[1]; };
// Biri kola girmiş, öteki daha ayrıma varmamışsa ayrı yolda sayılmazlar
const ikiKol = (c) => c.kol[0] && c.kol[1] && c.kol[0][0] === c.kol[1][0] && c.kol[0][2] === c.kol[1][2];
export const temasOlur = (c) => !c.P.yok && ayniYol(c) && !(kolu(c, 0) || {}).dar;
export const fark = (c) => Math.max(0, c.H.m - c.P.m);
const acikSerit = (k) => [0, 1, 2].filter((x) => !k.includes(x));
export const telsizYok = (c) => c.P.telsiz > 0;
const gorunur = (c) => c.heli > 0 && !(kolu(c, 0) || {}).kor && c.H.sessiz <= 0;

function engelKoy(c, tur, m, kapali, ek) { c.engel.push({ no: ++c.eNo, t: tur, m, k: kapali, ...ek }); }
// Yeni engel, uyarı süresinden biraz daha uzağa konur ki duyuru hep tam zamanında gelsin
function uzaklik(c) { return Math.max(330, ms(c.H.hiz + 40) * (c.uyari + 1.6)); }
function rastgeleEngel(c) {
  const z = bolge(c, c.H.m + 300), l = z.paket ? [...z.paket.tehlike, 'araba'] : z.tehlike, m = bosYer(c, c.H.m + uzaklik(c)), t = c.konvoy > 0 ? 'kamyon' : c.dalga > 0 && r(c) < 0.7 ? 'araba' : sec(c, l);
  if (ayrimda(c, m, t === 'viraj' || t === 'tren')) return false;
  if (r(c) < 0.24 && c.konvoy <= 0) { c.engel.push({ no: ++c.eNo, t: r(c) < 0.72 ? 'nitro' : 'can', m, k: [tam(c, 3)], iyi: true }); return true; }
  const s = tam(c, 3), iki = ['araba', 'kaya', 'koni', 'kapi', 'hangar'].includes(t) && r(c) < (c.dalga > 0 ? 0.6 : 0.3);
  if (t === 'viraj') engelKoy(c, 'viraj', m, []); else if (t === 'tren') engelKoy(c, 'tren', m, []);
  else engelKoy(c, t, m, iki || t === 'kapi' || t === 'hangar' ? [0, 1, 2].filter((x) => x !== s) : [s], t === 'kamyon' ? { v: -14 } : t === 'araba' ? { v: 16 } : null);
  return true;
}
// Yol ayrımının hemen önünde şerit seçimi engellenmesin
const ayrimda = (c, m, genis) => { const f = (etapNo(c, m) + 1) * 2000, var_ = etapNo(c, m) < c.etap.length - 1; return (var_ && f - m < 260) || (m % 2000 < (genis ? 160 : 90) && m > 1000); };

function hasar(c, w, v) { if (w === 'H' && c.H.sok > 0) v = Math.round(v / 2); c[w].can = Math.max(0, c[w].can - v); return v; }
function yavaslat(o, oran, sure) { o.carp = sure; o.carpO = oran; o.hiz *= oran; }
function kaza(c, w, e) {
  const o = c[w], x = ENGEL[e.t], ben = w === 'H' ? 0 : 1;
  if (e.t === 'barikat' && w === 'H' && o.tampon > 0) { o.tampon = 0; c.ist.barikat++; return de(c, 'yarildi'); }
  if (e.t === 'gayzer') { o.hava = 1.4; return de(c, 'ucus', null, ben); }
  if (e.t === 'yag') { const v = hasar(c, w, 10); yavaslat(o, 0.7, 2.5); o.savrul = 2.5; return de(c, 'savruldu', { v }); }
  const v = hasar(c, w, x[1]); yavaslat(o, x[2], x[3]);
  if (e.t === 'trafo') { if (w === 'H') o.kilit = Math.max(o.kilit, 3); de(c, 'elektrik', null, ben); return; }
  if (e.t === 'kapan') return de(c, 'bastin');
  if (e.t === 'barikat') c.ist.barikat++;
  c.son = e.t; de(c, 'carpti', { t: e.t, v, b: ben }, ben); if (!ben && fark(c) < 400) de(c, 'carpti', { t: e.t, v }, 1);
}
function gec(c, w, e) {
  const o = c[w], ben = w === 'H' ? 0 : 1;
  if (e.iyi) { if (o.hava <= 0 && e.k.includes(o.serit) && !ben) { if (e.t === 'nitro') { nitroEkle(c, 35); de(c, 'nitroal', { v: 35 }, 0); } else { canEkle(c, 15); de(c, 'canal', { v: 15 }, 0); } e.al = 1; } return; }
  if (e.t === 'viraj') { if (o.hava > 0) return; if (o.gaz === 0) { if (!ben) { nitroEkle(c, bolge(c).islak ? 22 : 16); de(c, 'drift', null, 0); } } else if (o.gaz === 2) { const v = hasar(c, w, 6); yavaslat(o, 0.72, 1.2); de(c, 'virajsert', { v, b: ben }, ben); } return; }
  if (e.t === 'tren') { if (o.hava > 0 || o.gaz === 0 || (o.nitroT || 0) > 0) return de(c, 'gectin', null, ben); return kaza(c, w, e); }
  if (!e.k.includes(o.serit)) return de(c, 'gectin', { t: e.t, s: e.k[0] }, ben);
  if (o.hava > 0) return e.t === 'gayzer' || e.t === 'yag' ? null : de(c, 'atladi', null, ben);
  kaza(c, w, e);
}
const nitroEkle = (c, v) => { c.H.nitro = Math.min(HIRSIZ[c.H.arac].nitro, c.H.nitro + v); };
const canEkle = (c, v) => { c.H.can = Math.min(HIRSIZ[c.H.arac].can, c.H.can + v); if (c.H.can > 40) c.H.az = 0; };

function yandan(c) { // yan yana sürtünme
  if (c.temas > 0 || !temasOlur(c) || fark(c) > YAKIN || c.H.hava > 0) return;
  const f = Math.abs(c.H.hiz - c.P.hiz), zirh = c.P.arac === 'zirhli', v = hasar(c, 'H', Math.round(sinir(8 + f / 8, 8, 15) * (zirh ? 1.8 : 1)));
  c.temas = 1.6; hasar(c, 'P', c.H.arac === 'boga' ? 22 : zirh ? 6 : 13); c.P.hiz *= 0.9; c.H.hiz *= 0.96; c.P.m -= 5; de(c, 'yandan', { v }); c.son = 'yandan';
}

// Oyuncunun dokunuşu. Dönen: true yapıldı; değilse nedeni duyurulur
export function girdi(c, w, g) {
  const ben = w === 'H' ? 0 : 1, o = c[w], ret = (kod, p) => { de(c, kod, p, ben); return false; };
  if (c.bitti || !g || c.t < 0 || c.dur > 0) return false;
  if (g.k === 'sol' || g.k === 'sag') {
    const y = o.serit + (g.k === 'sol' ? -1 : 1); if (y < 0 || y > 2 || o.hava > 0 || (!ben && o.savrul > 0) || o.savrul > 0 || o.yok > 0) return false;
    o.serit = y; o.son = c.t; if (fark(c) <= YAKIN && c.P.serit === c.H.serit) yandan(c); return true;
  }
  if (g.k === 'gaz') { const v = +g.v; if (![0, 1, 2].includes(v) || v === o.gaz) return false; o.gaz = v; return true; }
  if (!ben) {
    if (g.k === 'nitro') {
      if (o.kilit > 0) return ret('kilitli'); if (o.nitroT > 0) return false; if (o.nitro < 40) return ret('nitroyok');
      o.nitro -= 40; o.nitroT = 3.5; de(c, 'nitro'); return true;
    }
    if (g.k === 'ozel') {
      const h = HIRSIZ[o.arac]; if (o.kilit > 0) return ret('kilitli'); if (o.bek.ozel > 0) return ret('hazirdegil', { v: Math.ceil(o.bek.ozel) });
      if (h.ozel === 'cift') { if (o.hava > 0) return false; o.serit = o.serit === 1 ? (c.P.serit === 2 ? 0 : 2) : 2 - o.serit; o.son = c.t; nitroEkle(c, 25); de(c, 'cift'); }
      if (h.ozel === 'duman') { de(c, 'duman'); if (fark(c) < 160 && ayniYol(c) && !c.P.yok) { c.P.savrul = 2.5; yavaslat(c.P, 0.75, 2.5); de(c, 'savruldu'); } }
      if (h.ozel === 'sessiz') { o.sessiz = 4; if (c.heli > 0) { c.heli = 0; de(c, 'helibitti'); } de(c, 'sessiz'); }
      if (h.ozel === 'tampon') { o.tampon = 5; de(c, 'tampon', null, 0); }
      o.bek.ozel = h.bek; return true;
    }
    if (g.k === 'ekip') {
      const i = +g.i, e = o.ekip[i]; if (!e) return false; if (o.kilit > 0) return ret('kilitli'); if (o.bek[`e${i}`] > 0) return ret('hazirdegil', { v: Math.ceil(o.bek[`e${i}`]) });
      if (e === 'yag') { engelKoy(c, 'yag', o.m - 2, [o.serit], { kim: 'P' }); de(c, 'yagat', null, 0); if (ayniYol(c) && fark(c) < 300) de(c, 'yag', { k: [o.serit], a: acikSerit([o.serit]) }, 1); }
      if (e === 'telsiz') { c.P.telsiz = Math.max(c.P.telsiz, 5); de(c, 'telsiz'); }
      if (e === 'yukle') { nitroEkle(c, 45); de(c, 'yukle', null, 0); }
      if (e === 'tamir') { canEkle(c, 20); o.yavas = 1.5; de(c, 'tamir', null, 0); }
      if (e === 'sok') { o.sok = 3; de(c, 'sok', null, 0); }
      if (e === 'rampa') { if (o.hava > 0) return false; o.hava = 1.3; de(c, 'ucus', null, 0); }
      o.bek[`e${i}`] = EKIPMAN[e][1]; return true;
    }
    return false;
  }
  if (g.k === 'kes') {
    const x = Object.hasOwn(MUDAHALE, g.i) && MUDAHALE[g.i]; if (!x || o.yok > 0) return false;
    if (g.i !== 'emp' && c.P.telsiz > 0) return ret('kilitli'); if (o.bek[g.i] > 0) return ret('hazirdegil', { v: Math.ceil(o.bek[g.i]) });
    const ucret = bedel(c, g.i); if (o.enerji < ucret) return ret('enerjiyok', { v: ucret });
    const H = c.H, ileri = (m) => Math.max(H.m + m, H.m + ms(H.hiz + 40) * (c.uyari + 0.3));
    if (g.i === 'emp') { if (fark(c) > 80 || !ayniYol(c)) return ret('uzaksin'); H.kilit = 5; H.nitroT = 0; de(c, 'emp'); }
    if (g.i === 'barikat') { const m = bosYer(c, ileri(400)), b = sec(c, [0, 1, 2].filter((s) => s !== H.serit)), k = acikSerit([b]); engelKoy(c, 'barikat', m, k, { pol: 1 }); de(c, 'barikatkur', { a: [b], k }, 1); }
    if (g.i === 'kapan') { const m = bosYer(c, ileri(300)); engelKoy(c, 'kapan', m, [o.serit], { pol: 1 }); de(c, 'kapankur', { k: [o.serit] }, 1); }
    if (g.i === 'trafik') { const m = bosYer(c, ileri(420) + 60); engelKoy(c, 'kamyon', m, [o.serit], { v: -14, pol: 1 }); de(c, 'kamyonkur', { k: [o.serit] }, 1); }
    if (g.i === 'heli') { c.heli = 12 + (o.arac === 'siber' ? 4 : 0); de(c, 'heli'); }
    if (g.i === 'pusu') { const e = etapNo(c, H.m), l = kollar(c, e); if (!l || (e + 1) * 2000 - H.m < 250) return ret('uzaksin'); const s = 1 + tam(c, 2); c.pusu = { e, id: l[s].id, ad: l[s].ad }; de(c, 'pusukur', { ad: l[s].ad }); }
    o.enerji -= ucret; o.bek[g.i] = x[2]; return true;
  }
  return false;
}
export const bedel = (c, i) => { const a = c.P.arac; let v = MUDAHALE[i][1]; if (i === 'barikat' && a === 'devriye') v = 28; if (i === 'emp' && a === 'siber') v = 34; if (i === 'barikat' && (kolu(c, 0) || {}).ucuz) v -= 8; return v; };
// Engeller üst üste binip üç şeridi birden kapatmasın: yakınında engel varsa yeni engel onun ötesine kayar
function bosYer(c, m) { for (let i = 0; i < 12; i++) { const e = c.engel.find((x) => !x.iyi && !x.kim && !x.sus && Math.abs(x.m - m) < 130); if (!e) break; m = e.m + 135; } return m; }

function hizla(c, w, tavan) {
  const o = c[w], a = w === 'H' ? HIRSIZ[o.arac] : POLIS[o.arac]; let h = tavan * GAZ[o.gaz];
  if (o.carp > 0) h = Math.min(h, tavan * Math.min(1, o.carpO + 0.15));
  const fren = bolge(c, Math.max(0, o.m)); const ivme = h > o.hiz ? a.ivme * (o.nitroT > 0 ? 2 : 1) * (o.hiz > 200 ? 0.6 : 1) : o.gaz === 0 ? 110 * (c.yagmur > 0 || fren.islak || (fren.paket || {}).buzlu ? 0.62 : 1) : 45;
  o.hiz = h > o.hiz ? Math.min(h, o.hiz + ivme * DT) : Math.max(h, o.hiz - ivme * DT);
}
function kolaGir(c, k) {
  const o = k ? c.P : c.H, e = etapNo(c, o.m) - 1, l = kollar(c, e); if (!l) return; const x = l[o.serit]; c.kol[k] = [c.etap[e].b, x.id, e]; c.kolBit[k] = (e + 1) * 2000 + KOL_BOYU; de(c, 'kol', { ad: x.ad, s: o.serit, id: x.id }, k);
  if (k) return;
  const bas = (e + 1) * 2000; c.engel = c.engel.filter((q) => q.m < bas || q.kim || q.pol); c.sonraki = Math.max(c.sonraki, bas + 330);
  if (gorunur(c) || (c.heli > 0 && !x.kor) || fark(c) < 250) de(c, 'kolgor', { s: o.serit, ad: x.ad }, 1); else de(c, 'kolkayip', null, 1);
  if (x.kor && c.heli > 0) { c.heli = 0; de(c, 'helibitti'); }
  if (x.telsiz) { c.P.telsiz = Math.max(c.P.telsiz, x.telsiz); } if (x.nitro) { nitroEkle(c, x.nitro); de(c, 'nitroal', { v: x.nitro }, 0); } if (x.can) { canEkle(c, x.can); de(c, 'canal', { v: x.can }, 0); } if (x.yavas) o.yavas = x.yavas; if (x.yalpa) c.ruzgar = Math.max(c.ruzgar, 5);
  const u = uzaklik(c); if (x.viraj) for (let i = 0; i < x.viraj; i++) engelKoy(c, 'viraj', bas + 330 + i * 230, []);
  if (x.engel && !(c.pusu && c.pusu.e === e && c.pusu.id === x.id)) { const s = tam(c, 3); engelKoy(c, x.engel, bosYer(c, bas + Math.min(500, u)), x.engel === 'barikat' ? acikSerit([s]) : [s], x.engel === 'kamyon' ? { v: -14 } : null); }
  if (x.rampa) for (let i = 0; i < x.rampa; i++) engelKoy(c, 'gayzer', bas + 200 + i * 230, [0, 1, 2], { rampa: 1, sus: 1 });
  if (x.kirik) { if (o.nitro >= 40) { o.hava = 1.6; de(c, 'ucus', null, 0); } else { const s = tam(c, 3); engelKoy(c, 'cokme', bosYer(c, bas + Math.min(500, u)), acikSerit([s])); } }
  if (c.pusu && c.pusu.e === e) { if (c.pusu.id === x.id) { const s = tam(c, 3); engelKoy(c, 'barikat', bosYer(c, bas + 560), acikSerit([s])); } c.pusu = null; }
}

export function adim(c) {
  if (c.bitti) return;
  if (c.dur > 0) { const o = c.dur; c.dur = Math.max(0, c.dur - DT); [[3, 'geri3'], [2, 'geri2'], [1, 'geri1']].forEach(([x, k]) => { if (o > x && c.dur <= x) de(c, k); }); return; }
  const H = c.H, P = c.P, once = c.t; c.t = Math.round((c.t + DT) * 1000) / 1000;
  if (c.t < 0) { [[-3, 'geri3'], [-2, 'geri2'], [-1, 'geri1']].forEach(([x, k]) => { if (once < x && c.t >= x) de(c, k); }); return; }
  if (once < 0) { de(c, 'basla'); de(c, 'bolge', { ad: bolgeAdi(c, 0) }); }
  // Süreler
  const az = (o, l) => l.forEach((x) => { if (o[x] > 0) o[x] = Math.max(0, o[x] - DT); });
  const eskiHava = H.hava, eskiP = P.hava, eskiS = H.sessiz, eskiK = H.kilit, eskiHe = c.heli;
  az(H, ['nitroT', 'carp', 'hava', 'kilit', 'sessiz', 'tampon', 'sok', 'yavas']); az(P, ['carp', 'savrul', 'hava', 'telsiz', 'yok']); az(H.bek, Object.keys(H.bek)); az(P.bek, Object.keys(P.bek)); az(c, ['heli', 'temas', 'dalga', 'konvoy', 'duz', 'takviye', 'ruzgar', 'yagmur']);
  if (eskiHava > 0 && H.hava <= 0) de(c, 'indi', null, 0); if (eskiP > 0 && P.hava <= 0) de(c, 'indi', null, 1); if (eskiS > 0 && H.sessiz <= 0) de(c, 'sessizbitti', null, 0); if (eskiK > 0 && H.kilit <= 0) de(c, 'empbitti', null, 0); if (eskiHe > 0 && c.heli <= 0) de(c, 'helibitti');
  // Hızlar
  const kh = kolu(c, 0) || {}, kp = kolu(c, 1) || {}, zh = bolge(c), f0 = fark(c);
  hizla(c, 'H', TAVAN(HIRSIZ[H.arac].hiz, H.arac) + (kh.hiz || 0) + (c.duz > 0 ? 20 : 0) + (H.nitroT > 0 ? 38 : 0) - (H.yavas > 0 ? 45 : 0) - (gorunur(c) ? 13 : 0)); if (H.nitroT > 0 && H.gaz === 2) H.hiz = Math.max(H.hiz, 120);
  let pt = TAVAN(POLIS[P.arac].hiz, P.arac) + (kp.hiz || 0) + (c.duz > 0 ? 20 : 0); pt *= f0 > 250 ? 1.1 : f0 > 120 ? 1.05 : f0 > 60 ? 1.025 : f0 > 25 ? 1.015 : 1.01; hizla(c, 'P', pt);
  if (P.savrul > 0) P.hiz *= 0.995;
  H.m += ms(H.hiz) * DT; if (P.yok > 0) { P.m = H.m - 220; P.hiz = H.hiz; } else P.m += ms(P.hiz) * DT;
  if (P.m > H.m - 3) { P.m = H.m - 3; P.hiz = Math.min(P.hiz, H.hiz); }
  c.ist.enHiz = Math.max(c.ist.enHiz, H.hiz);
  if (H.gaz === 2 && H.nitroT <= 0) nitroEkle(c, 2.6 * DT); P.enerji = Math.min(100, P.enerji + POLIS[P.arac].enerji * (c.takviye > 0 ? 1.5 : 1) * (zh.son || zh.hat ? 1.25 : 1) * DT);
  if (P.can <= 0 && P.yok <= 0) { P.yok = 8; P.can = POLIS[P.arac].can; P.yikik = 1; c.ist.polis++; c.sayac = 0; c.yakin = 0; de(c, 'yikildi'); }
  if (P.yikik && P.yok <= 0) { P.yikik = 0; P.serit = 1; P.gaz = 2; P.savrul = 0; de(c, 'yedek'); }
  // Bölge ve kollar
  const i = etapNo(c, H.m); if (i !== c.i) { c.i = i; de(c, 'bolge', { ad: bolgeAdi(c, i) }, 0); if (BOLGE[c.etap[i].b].hat) { c.heli = Math.max(c.heli, 10); } }
  if (c.kol[0] && H.m >= c.kolBit[0]) { c.kol[0] = null; de(c, 'birlesti', null, 0); } if (c.kol[1] && P.m >= c.kolBit[1]) c.kol[1] = null;
  [H, P].forEach((o, k) => { if (o.yok > 0) return; const e = etapNo(c, Math.max(0, o.m)); if (e > (o.e || 0)) { o.e = e; kolaGir(c, k); } });
  const af = (c.i + 1) * 2000 - H.m, kl = kollar(c, c.i); if (kl && af < AYRIM && c.ayrimSoy < c.i + 1) { c.ayrimSoy = c.i + 1; de(c, 'ayrim', { l: kl.map((x) => x.ad) }); }
  if (!c.yari && H.m > c.hedef / 2) { c.yari = 1; de(c, 'yari'); } if (!c.sonkm && H.m > c.hedef - 1000) { c.sonkm = 1; de(c, 'sonkm'); }
  // Engeller: önce haber, sonra geçiş
  if (H.m + uzaklik(c) > c.sonraki && H.m < c.hedef - 500) { const oldu = rastgeleEngel(c); c.sonraki = H.m + uzaklik(c) + (oldu ? ms(H.hiz + 30) * (c.dalga > 0 || c.konvoy > 0 ? 3 : 3.8 + r(c) * 2.4) : 60); }
  for (const e of c.engel) {
    if (e.v) e.m += e.v * DT;
    for (const [w, o, k] of [['H', H, 0], ['P', P, 1]]) {
      if (e.al || (e.kim && e.kim !== w) || (k && (e.t === 'barikat' || e.t === 'kapan'))) continue;
      const bit = k ? 'gP' : 'gH', soy = k ? 'soyP' : 'soyH'; if (e[bit]) continue;
      if (k && (P.yok > 0 || !ayniYol(c))) { if (P.m > e.m) e[bit] = 1; continue; }
      const kalan = e.m - o.m, hizi = Math.max(12, ms(o.hiz) - (e.v || 0));
      if (!e[soy] && !e.sus && kalan / hizi <= c.uyari) { e[soy] = 1; if (e.iyi) { if (!k) de(c, 'iyi', { t: e.t, s: e.k[0] }, 0); } else if (e.t !== 'yag') de(c, e.t, { k: e.k, a: acikSerit(e.k) }, k); }
      if (kalan <= 0) { e[bit] = 1; gec(c, w, e); }
    }
  }
  c.engel = c.engel.filter((e) => !e.al && e.m > P.m - 40 && !(e.gH && e.gP) && !(e.gH && (e.t === 'barikat' || e.t === 'kapan' || e.iyi)) && !(e.kim && e.gP));
  // Rüzgâr: ara sıra kendiliğinden yan şeride iter
  if (c.ruzgar > 0 && H.hava <= 0 && r(c) < 0.0065) { const y = H.serit === 1 ? (r(c) < 0.5 ? 0 : 2) : 1; H.serit = y; de(c, 'itildi', { s: y }, 0); }
  // Yakalama
  const f = fark(c), yakin = f <= YAKIN && temasOlur(c) && H.hava <= 0;
  if (yakin && H.sessiz <= 0 && P.savrul <= 0) { if (!c.yakin) { c.yakin = 1; de(c, 'yakin'); } const eski = c.sayac; c.sayac += DT; if (Math.floor(eski * 2) !== Math.floor(c.sayac * 2)) de(c, 'tik', { v: Math.ceil((P.arac === 'otoban' ? 3 : 4) - c.sayac) }); } else if (!yakin && c.sayac > 0 && f > YAKIN + 1) { c.sayac = 0; if (c.yakin) { c.yakin = 0; de(c, 'uzaklasti'); } }
  if (f < 60 && !c.yak60 && !P.yok) { c.yak60 = 1; de(c, 'yaklasti'); } else if (f > 110) c.yak60 = 0;
  if (H.can <= 40 && !H.az && H.can > 0) { H.az = 1; de(c, 'azcan'); }
  // Yol olayları
  if ((c.olayT -= DT) <= 0 && H.m < c.hedef - 900) {
    c.olayT = 24 + r(c) * 14; const l = Object.keys(OLAY).filter((x) => !(x === 'devriye' && c.heli > 0) && !(x === 'yagmur' && zh.islak)), x = sec(c, l), s = OLAY[x][1]; de(c, 'olay', { id: x });
    if (x === 'yagmur') c.yagmur = s; if (x === 'dalga') c.dalga = s; if (x === 'konvoy') c.konvoy = s; if (x === 'devriye') c.heli = s; if (x === 'duzluk') c.duz = s; if (x === 'takviye') c.takviye = s; if (x === 'ruzgar') c.ruzgar = s;
    if (x === 'istasyon') c.engel.push({ no: ++c.eNo, t: 'nitro', m: H.m + ms(H.hiz) * 5, k: [2], iyi: true, soyH: 1 });
  }
  if (H.can <= 0) bit(c, 'P', 'can'); else if (c.sayac >= (P.arac === 'otoban' ? 3 : 4)) bit(c, 'P', 'yakalandi'); else if (H.m >= c.hedef) bit(c, 'H', 'kacti'); else if (c.t > 900) bit(c, 'P', 'sure');
}
function bit(c, w, neden) { c.bitti = { w, neden, son: c.son || null }; de(c, 'bitis', { w, neden }); }

// ---- bot sürücü. z: 0 kolay, 1 orta, 2 zor. o.botT: düşünme aralığı; insan gibi geç ve ara sıra yanlış karar verir
export function botSur(c, w, z = 1) {
  const o = c[w]; if (c.t < 0 || c.dur > 0 || c.bitti) return; if (o.botT > 0) { o.botT -= DT; return; } o.botT = [0.55, 0.38, 0.26][z] + r(c) * 0.25;
  if (o.yok > 0) return;
  const H = c.H, P = c.P, f = fark(c), bilir = w === 'H' ? 'soyH' : 'soyP', gec_ = w === 'H' ? 'gH' : 'gP', hata = [0.2, 0.09, 0.025][z];
  const l = c.engel.filter((e) => e[bilir] && !e[gec_] && !e.iyi && e.m > o.m).sort((a, b) => a.m - b.m), ilk = l[0], git = (s) => { if (s !== o.serit) girdi(c, w, { k: s < o.serit ? 'sol' : 'sag' }); }, gaz = (v) => girdi(c, w, { k: 'gaz', v });
  if (ilk && ilk.dus === undefined) ilk.dus = {}; if (ilk && ilk.dus[w] === undefined) ilk.dus[w] = r(c) < hata ? 1 : 0;
  const tehlike = ilk && !ilk.dus[w], kapali = tehlike ? ilk.k : [], s = o.serit, acik = acikSerit(kapali).sort((a, b) => Math.abs(a - s) - Math.abs(b - s));
  if (tehlike && ['viraj', 'tren'].includes(ilk.t)) { const sn = (ilk.m - o.m) / Math.max(12, ms(o.hiz)); if (sn < (ilk.t === 'tren' ? 0.9 : 0.8)) gaz(0); else if (o.gaz === 0) gaz(2); } else if (o.gaz !== 2) gaz(2);
  if (kapali.includes(s) && ilk.t !== 'gayzer') { if (w === 'H' && z && ilk.k.length === 2 && (ilk.m - H.m) / ms(H.hiz) < 1.4 && Math.abs(acik[0] - s) > 1 && ekipKullan(c, 'rampa')) return; return git(acik[0] ?? s); }
  if (w === 'H') {
    const kl = kollar(c, c.i), af = (c.i + 1) * 2000 - H.m;
    if (kl && c.ayrimSoy === c.i + 1 && af < 330 && !tehlike) {
      const puan = (x) => (x.can ? (H.can < 60 ? 9 : 2) : 0) + (x.kor && c.heli > 0 ? 5 : 0) + (x.nitro ? 3 : 0) + (x.hiz || 0) / 8 + (x.dar && f < 80 ? 6 : 0) + (x.telsiz ? 2 : 0) - (x.viraj || 0) * 1.5 - (x.engel ? 2 : 0) + (x.kirik ? (H.nitro >= 40 ? 4 : -7) : 0) + (x.rampa ? 2 : 0);
      if (o.kolSec === undefined || o.kolSec[0] !== c.i) o.kolSec = [c.i, z ? [0, 1, 2].sort((a, b) => puan(kl[b]) - puan(kl[a]))[0] : tam(c, 3)]; return git(o.kolSec[1]);
    }
    if (o.kilit <= 0) {
      if (o.nitro >= 40 && o.nitroT <= 0 && !tehlike && (f < 45 || (o.nitro > 85 && f < 220) || (z === 2 && o.nitro > 95)) && girdi(c, w, { k: 'nitro' })) return;
      const oz = HIRSIZ[o.arac].ozel; if (o.bek.ozel <= 0 && ((oz === 'duman' && f < 90) || (oz === 'sessiz' && (f <= 14 || c.heli > 3)) || (oz === 'tampon' && ilk && ilk.t === 'barikat') || (oz === 'cift' && z && f < 30 && (!tehlike)))) return girdi(c, w, { k: 'ozel' });
      if (H.can < HIRSIZ[H.arac].can - 25 && ekipKullan(c, 'tamir')) return; if (o.nitro < 25 && ekipKullan(c, 'yukle')) return; if (f < 70 && f > 8 && P.serit === s && ekipKullan(c, 'yag')) return; if (f > 60 && z && P.enerji > 40 && r(c) < 0.12 && ekipKullan(c, 'telsiz')) return; if (ilk && ilk.dus[w] && ekipKullan(c, 'sok')) return;
    }
    const iyi = c.engel.find((e) => e.iyi && e.soyH && e.m > o.m && !kapali.includes(e.k[0])); if (iyi && !tehlike && z) return git(iyi.k[0]);
    if (f <= YAKIN + 4 && P.serit !== s && z && r(c) < 0.25) return git(P.serit === 1 ? s : s === 0 ? 0 : 2);
    return;
  }
  const kes = (i) => girdi(c, w, { k: 'kes', i }), hazir = (i) => o.bek[i] <= 0 && o.enerji >= bedel(c, i) && (i === 'emp' || o.telsiz <= 0), yavasla = [0.35, 0.65, 1][z];
  if (r(c) < yavasla * 0.5) {
    if (f <= 80 && f > 6 && hazir('emp') && H.kilit <= 0 && ayniYol(c)) return kes('emp');
    if (hazir('barikat') && f > 30) return kes('barikat'); if (hazir('kapan') && f > 20 && !(f > 60 && o.bek.barikat < 4 && o.enerji < 55)) return kes('kapan');
    if (hazir('trafik') && o.enerji > 45) return kes('trafik'); if (hazir('heli') && o.enerji > 78 && c.heli <= 0) return kes('heli'); if (hazir('pusu') && o.enerji > 88 && kollar(c, c.i) && (c.i + 1) * 2000 - H.m > 500) return kes('pusu');
  }
  if (c.kol[0] && !c.kol[1] && f < 400) { const l2 = kollar(c, c.i - 1); if (l2 && (gorunur(c) || f < 250)) { const j = l2.findIndex((x) => x.id === c.kol[0][1]); if (j >= 0) return git(j); } }
  if (f < 260 && H.sessiz <= 0 && c.t - (H.son || 0) > [1.1, 0.7, 0.5][z]) { if (H.serit !== s && !tehlike) return git(H.serit); if (f <= YAKIN && H.serit === s && c.temas <= 0 && z && r(c) < 0.3 && temasOlur(c)) { const y = s === 1 ? (r(c) < 0.5 ? 0 : 2) : 1; if (!kapali.includes(y)) git(y); } }
}
function ekipKullan(c, e) { const i = c.H.ekip.indexOf(e); return i >= 0 && c.H.bek[`e${i}`] <= 0 && girdi(c, 'H', { k: 'ekip', i }); }

// Ekrana giden durum: k 0 hırsız, 1 polis. Polis, hırsızı uzaktayken ancak helikopterle şeridine kadar görür
export function goster(c, k) {
  const { H, P } = c, f = Math.round(fark(c)), y = (x) => Math.round(x * 10) / 10, o = k ? P : H, gor = !k || f < 250 || gorunur(c), z = bolge(c, Math.max(0, o.m)), kl = kolu(c, k);
  return {
    t: y(c.t), rol: k, m: Math.round(H.m), hedef: c.hedef, f, serit: o.serit, gaz: o.gaz, hiz: Math.round(o.hiz), can: Math.round(o.can), hava: o.hava > 0 ? 1 : 0, savrul: o.savrul > 0 ? 1 : 0,
    oteki: k ? { serit: gor && H.sessiz <= 0 ? H.serit : -1, hiz: Math.round(H.hiz), can: Math.round(H.can) } : { serit: P.yok > 0 ? -1 : P.serit, hiz: Math.round(P.hiz), can: Math.round(P.can) },
    ...(k ? { enerji: Math.floor(P.enerji), bek: Object.fromEntries(Object.entries(P.bek).map(([a, v]) => [a, Math.ceil(v)])), bedel: Object.fromEntries(Object.keys(MUDAHALE).map((x) => [x, bedel(c, x)])), kilit: Math.ceil(P.telsiz), yok: Math.ceil(P.yok) } : { nitro: Math.floor(H.nitro), nitroT: y(H.nitroT), bek: Object.fromEntries(Object.entries(H.bek).map(([a, v]) => [a, Math.ceil(v)])), kilit: Math.ceil(H.kilit), sessiz: H.sessiz > 0 ? 1 : 0, tampon: H.tampon > 0 ? 1 : 0 }),
    heli: c.heli > 0 ? 1 : 0, sayac: y(c.sayac), yanyol: ayniYol(c) ? 0 : 1, bolge: bolgeAdi(c, etapNo(c, Math.max(0, o.m))), kol: kl ? kl.ad : null, kolId: kl ? kl.id : null, ayrim: Math.max(0, Math.round((c.i + 1) * 2000 - H.m)), kollar: (kollar(c, c.i) || []).map((x) => x.ad),
    ortam: kl && ['hava', 'anatunel'].includes(kl.id) ? 'tunel' : kl && kl.id === 'konteyner' ? 'liman' : c.yagmur > 0 ? 'firtina' : z.paket ? z.paket.ortam : z.ortam,
    engel: c.engel.filter((e) => (k ? !e.gP && (e.kim || !['barikat', 'kapan'].includes(e.t) || e.m > H.m - 20) : !e.gH && !e.kim) && e.m - o.m < 520 && e.m > o.m - 10 && !(k && e.iyi)).map((e) => ({ no: e.no, t: e.t, k: e.k, d: Math.round(e.m - o.m), v: e.v || 0, u: e[k ? 'soyP' : 'soyH'] ? 1 : 0 })),
  };
}
