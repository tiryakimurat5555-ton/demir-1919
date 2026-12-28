// Kıyamet Meydanı'nın gerçek zamanlı dövüşü. Saf JavaScript: sunucu saniyede 20 adım işletir, testler hızla oynatır. c: düz JSON durum (m.d.c). H kahraman, B boss
// Benim yorumlarım: "Arka" yönü yoktur (şartnamenin durum modelinde de yok). Uzakta 3 saniyeden fazla kalana boss kendisi yaklaşır. Hangi parçanın açık olduğu bossun son saldırısına bağlıdır: savurmadan sonra uzuv, uzaktan
//   ve özel saldırıdan sonra çekirdek, yoksa zırh. Kırılan zırh yüzde 25 fazla hasar demektir (iki belgede 15 ve 25 yazıyordu). Dalga türünde üç boss art arda gelir.
// Ağ gecikmesi: darbe anı telefonda işitilen sese göredir. Darbe yere indikten sonra HUKUM kadar beklenir; o arada gelen kaçış sayılır, parry oyuncunun telefonundaki ana göre (g.d saniye) ölçülür.
import { ARENA, BOSS, DARBEKAT, ESYA, KAHRAMAN, OLAY, TEMEL } from './kiyametveri';

export const DT = 0.05, HUKUM = 0.35;
// Bossun canı ve parçaları şartnamedekinin katıdır: şartnamedeki canla maç yarım dakikada bitiyor, kahraman hep kazanıyordu
export const CANKAT = 3.2, PARCAKAT = 2;
// Kahramanlar ve bosslar botlarla denk çıksın diye küçük paylar: kahramanın aldığı hasar, bossun canı
const GELEN = { sovalye: 1.42, saman: 1.55, cekic: 1.38, muhendis: 1.28, simyaci: 1.08, okcu: 1.0, suikastci: 0.97, kesis: 1.0, mizrak: 0.93, buyucu: 1.05 }, BCAN = { golem: 0.82, kiyici: 0.96, iblis: 1.06, buz: 1.05, yarasa: 1.06, orumcek: 1.04 };
const FAZ = [1, 0.86, 0.7], DIRENC = 5, VURUS = 1.3, sinir = (x, a, b) => Math.max(a, Math.min(b, x)), tamsayi = (x) => Math.max(0, Math.round(x));
const BEKLE = { 'çok hızlı': 0.22, hızlı: 0.32, normal: 0.42, yavaş: 0.55 };
function r(c) { c.tohum = (c.tohum + 0x6d2b79f5) >>> 0; let t = c.tohum; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const tam = (c, n) => Math.floor(r(c) * n), sec = (c, l) => l[tam(c, l.length)];
// kime: 0 kahraman, 1 boss, yoksa ikisi. ek: sesin adı (yeteneğe ve saldırıya özgü)
const de = (c, kod, p, kime, ek) => { c.ol.push({ no: ++c.no, kod, ...(p ? { p } : {}), ...(kime === undefined ? {} : { kime }), ...(ek ? { ses: ek } : {}) }); };
export const KNO = Object.keys(KAHRAMAN), BNO = Object.keys(BOSS);
export const hsesi = (c, x) => `qh${KNO.indexOf(c.H.kim)}${x}`, bsesi = (c, x) => `qb${BNO.indexOf(c.B.kim)}${x}`;

function bossKur(c, kim, secO, oran = 1) {
  const x = BOSS[kim]; return { kim, can: Math.round((x.can * oran * CANKAT * (BCAN[kim] || 1)) / 10) * 10, tamCan: Math.round((x.can * oran * CANKAT * (BCAN[kim] || 1)) / 10) * 10, en: 20, parca: x.parca.map((p) => Math.round(p[1] * PARCAKAT * (oran < 1 ? 0.6 : 1))), kirik: [0, 0, 0], aktif: 0, faz: 1, sersem: 0, krit: 0, direnc: 0, kor: 0, bek: {}, dinlen: 1.2, guc: [0, 0], yavas: [0, 0], enk: 0, azal: [0, 0], erit: 0, gecik: 0, secO, sira: [] };
}
export function kur({ tohum, kahraman, imza, ulti, tarz, esya, run, boss, ofke, arena, sure, parry, haz, mod }) {
  const k = KAHRAMAN[kahraman], c = { t: -3.2, tohum: tohum >>> 0 || 1, no: 0, ol: [], eNo: 0, sure, parry, haz, mod, arena, tel: null, hukum: [], min: [], minT: 0, teh: [], bitti: null, olayT: 14, etki: {}, ist: { parry: 0, parca: 0, dalga: 1 } };
  if (arena === 'rastgele') c.arena = sec(c, Object.keys(ARENA));
  const can = k.can + (tarz === 'zirh' ? 30 : 0);
  c.H = { kim: kahraman, can, tamCan: can, guc: k.sta, s: 1, uzak: 1, uzakT: 0, hava: 0, havaKul: 0, egil: 0, kalkan: 0, kalkanBek: 0, ulti: 0, bek: { alan: 0, a: 0, c: 0, e0: 0, e1: 0, v: 0, adim: 0 }, imza, sulti: ulti, tarz, esya, run, plat: 0, say: 0, et: {}, son: [], runT: 0, kanT: 0 };
  c.B = bossKur(c, boss, ofke, mod === 'dalga' ? 0.5 : 1);
  c.sutun = c.arena === 'sutun' ? [2, 2, 2] : null; c.sarkit = c.arena === 'sirt' ? 3 : 0; c.gayzer = c.arena === 'ocak' ? 2 : 0; c.arT = 9; return c;
}
const A = (c, x) => c.arena === x, et = (c, x) => (c.H.et[x] || 0) > 0;
export const parryPencere = (c) => c.parry + (c.H.kim === 'sovalye' ? 0.12 : 0) + (c.H.tarz === 'parry' ? 0.08 : 0) + (c.etki.yanki > 0 ? 0.1 : 0) + (c.H.kim === 'sovalye' && A(c, 'sutun') ? 0.05 : 0);
const pist = (c) => c.etki.pist > 0;

// ---- hasar
function bossaVur(c, v, { alan, p, oz, kritsiz } = {}) {
  const H = c.H, B = c.B; if (c.bitti) return 0; let k = 1;
  if (B.krit && !kritsiz) { k *= 2.2 + (c.etki.yanki > 0 ? 0.3 : 0); B.krit = 0; oz = 1; }
  if (B.kirik[0]) k *= 1.25; if (B.erit > 0) k *= 1.15; if (B.azal[1] > 0) k *= 1 - B.azal[0]; if (c.etki.sarsH) { k *= 0.8; c.etki.sarsH = 0; }
  v = Math.round(v * k); B.can = Math.max(0, B.can - v); ulti(c, v * 0.045 + 0.6);
  // Parçaya işleyen: sersemken ve özel vuruşta hepsi, alan vuruşunda iki parça, yoksa üçte biri
  const kat = (H.kim === 'cekic' ? 1.4 : 1) * (et(c, 'bileme') ? 1.35 : 1), acik = [B.aktif, 0, 1, 2].filter((x, i, l) => l.indexOf(x) === i && !B.kirik[x]);
  acik.slice(0, alan ? 2 : 1).forEach((x) => parcaya(c, x, v * (B.sersem > 0 || oz ? 1 : alan ? 0.7 : 0.34) * kat));
  if (p && p.zirh && !B.kirik[0]) parcaya(c, 0, p.zirh * kat); if (p && p.aktif && acik.length) parcaya(c, acik[0], p.aktif * kat);
  if (alan) { if (c.min.length) minyonVur(c, v); if (H.kim === 'simyaci') B.erit = 6; if (H.run === 'kivilcim' && H.runT <= 0) { H.runT = 3; B.can = Math.max(0, B.can - 15); de(c, 'yandi2', null, 0, 'qgrkivilcim'); } sarkit(c); }
  if (H.run === 'calma' && H.runT <= 0 && H.can < H.tamCan) { H.runT = 1.5; can(c, 4); }
  if (!B.yari && B.can <= B.tamCan / 2) { B.yari = 1; de(c, 'yarican'); }
  return v;
}
function parcaya(c, i, v) { const B = c.B; if (B.kirik[i]) return; B.parca[i] -= v; if (B.parca[i] <= 0) { B.parca[i] = 0; B.kirik[i] = 1; c.ist.parca++; de(c, ['zirh', 'uzuv', 'cekirdek'][i]); de(c, 'aci', null, undefined, bsesi(c, 'y')); } }
function minyonVur(c, v) { const n = c.min.length; c.min = c.min.map((x) => x - v).filter((x) => x > 0); if (n && !c.min.length) de(c, 'minol'); }
function sarkit(c) { if (c.sarkit > 0) { c.sarkit--; c.B.can = Math.max(0, c.B.can - 45); de(c, 'sarkit'); kilit(c, 1.5); } }
const can = (c, v) => { c.H.can = Math.min(c.H.tamCan, c.H.can + v); if (c.H.can > c.H.tamCan * 0.35) c.H.az = 0; };
const ulti = (c, v) => { const H = c.H, o = H.ulti; H.ulti = Math.min(100, H.ulti + v * (A(c, 'duzluk') ? 1.2 : 1) * (c.etki.taskin > 0 ? 2 : 1)); if (o < 100 && H.ulti >= 100) de(c, 'ultihazir', null, 0); };
// Boss kilitlenir; çıktıktan sonra 5 saniye yeni kilide dirençlidir
function kilit(c, sn, krit) { const B = c.B; if (B.sersem > 0 || B.direnc > 0) { if (krit) B.krit = 1; return false; } B.sersem = sn; if (krit) B.krit = 1; boz(c); return true; }
function boz(c) { c.tel = null; c.B.sira = []; }
function hasarAl(c, v, kod = 'isabet', p) {
  const H = c.H; if (H.et.olumsuz > 0) { const g = H.et.olumsuzK || 0; if (g) { bossaVur(c, g, { kritsiz: 1 }); de(c, 'karsi', { v: g }); } else de(c, 'dokunmaz'); return 0; }
  if (et(c, 'azal')) v *= 1 - H.et.azalO; if (et(c, 'emme')) v *= 1 - H.et.emmeO;
  if (H.kim === 'buyucu' && v >= H.can && !(H.et.kader > 0)) { v /= 2; H.et.kader = 20; }
  v = tamsayi(v * GELEN[H.kim]); if (!v) return 0; H.can = Math.max(0, H.can - v); H.son.push([c.t, v]); if (c.t - (H.son[0] || [0])[0] > 3) H.son.shift(); ulti(c, v * 0.12); de(c, kod, { ...p, v }, undefined, kod === 'yandi' ? `qgz${p.t}` : undefined);
  if (H.can > 0 && H.can <= H.tamCan * 0.3 && !H.az) { H.az = 1; de(c, 'azcan'); } return v;
}

// ---- bossun saldırıları
const uzunluk = (c, x) => { const B = c.B; return Math.max(1, BOSS[B.kim].haz * FAZ[B.faz - 1] * c.haz * (x.hiz || 1) * (A(c, 'duzluk') && B.kim === 'titan' ? 0.9 : 1)); };
function bolgeler(c, k, hedef) { const s = hedef ?? c.H.s; if (k === 'sol') return [0]; if (k === 'orta') return [1]; if (k === 'sag') return [2]; if (k === 'hepsi') return [0, 1, 2]; if (k === 'rastgele') return [r(c) < 0.5 ? c.H.s : tam(c, 3)]; if (k === 'iki') { const o = sec(c, [0, 1, 2].filter((x) => x !== s)); return [s, o].sort(); } return [s]; }
function hazirla(c, x, sn, i) {
  const B = c.B, ofke = !!x.ofke, k = bolgeler(c, x.k, x.hedef), gizli = c.etki.sagir > 0 || c.etki.sis > 0; let gk = k;
  if (x.sahte) gk = [sec(c, [0, 1, 2].filter((q) => !k.includes(q)))];
  if (et(c, 'pusula')) sn += 0.5; if (B.gecik) { sn += B.gecik; B.gecik = 0; }
  c.tel = { no: ++c.eNo, k, gk, y: x.y, h: x.h, x, kalan: sn, top: sn, gizli: gizli ? 1 : 0, i };
  de(c, 'hazirlik', { k: gk, y: x.y, ...(x.ad && !i ? { ad: x.ad } : {}), ...(gizli ? { gizli: 1 } : {}) }, undefined, i ? undefined : bsesi(c, 'h'));
}
function saldir(c, i, hedef) { // i: savur, supur, yuksek, firlat, a, b, ofke
  const B = c.B, b = BOSS[B.kim]; B.kim2 = i;
  if (i === 'ofke') {
    const o = b.y[B.secO], bek = B.kirik[2] ? 28 : 14; B.en -= b.ofke; B.bek.ofke = bek; de(c, 'ofke', { ad: o.ad }, undefined, bsesi(c, B.secO)); ekEtki(c, o);
    B.sira = o.l.slice(1).map(([k, y, h, t]) => [t, { k, y, h, ham: 1, em: o.em, ofke: 1, kafes: o.kafes, ses: 'v' }]); const [k, y, h] = o.l[0]; hazirla(c, { k, y, h, ham: 1, em: o.em, ofke: 1, hiz: o.hiz, kafes: o.kafes, cek: o.cek, minyon: o.minyon, buzPist: o.buzPist, ses: 'v' }, uzunluk(c, o) * 1.1, 1); B.aktif = 2; return;
  }
  const temel = TEMEL[i], x = temel || b.y[i]; B.en -= x.e; if (x.b) B.bek[i] = x.b; hazirla(c, { ...x, hedef, ad: temel ? null : x.ad, ses: temel ? 'v' : i }, uzunluk(c, x)); B.aktif = i === 'savur' || x.agirSup ? 1 : 2;
  // İkinci fazdan sonra savurma çift gelir
  if (i === 'savur' && B.faz > 1 && r(c) < (B.faz === 3 ? 0.55 : 0.4)) B.sira = [[0.95, { k: 'hedef', y: 'orta', h: 0.8, ses: 'v', kayik: 1 }]];
}
function ekEtki(c, o) { if (o.azalB) c.B.azal = o.azalB.slice(); if (o.sagir) c.etki.sagir = o.sagir; if (o.kafesUzak) c.H.et.kafesUzak = o.kafesUzak; }
const kacar = (c, t) => { const H = c.H, y = t.y; if (t.x.yakin && H.uzak) return true; if (H.arkada > 0) return true; if (y === 'alcak' && (H.hava > 0 || H.plat)) return true; if (y === 'yuksek' && H.egil > 0) return true; if (y === 'ates' && (H.hava > 0 || H.egil > 0)) return true; return !t.k.includes(H.s); };
function indir(c) { const t = c.tel; t.kacti = kacar(c, t) ? 1 : 0; t.kalan = HUKUM; c.hukum.push(t); c.tel = null; }
function hukmet(c, t) {
  const H = c.H, B = c.B, x = t.x, darbe = (x.ham ? t.h : t.h * BOSS[B.kim].darbe) * DARBEKAT; de(c, 'vurus', null, undefined, bsesi(c, x.ses || 'v'));
  if (t.parry) {
    c.ist.parry++; if (H.kim === 'sovalye') can(c, 20); ulti(c, 12 + (H.run === 'sarj' ? 12 : 0)); if (H.kim === 'muhendis') Object.keys(H.bek).forEach((k) => { H.bek[k] = Math.max(0, H.bek[k] - 2); });
    if (H.kim === 'kesis') { if (H.et.yanki > 0) bossaVur(c, 35, { kritsiz: 1 }); H.et.yanki = 6; }
    return de(c, kilit(c, 2.5, 1) ? 'parry' : 'parrykilitsiz');
  }
  if (t.kacti || kacar(c, t)) return de(c, 'kacti', null, undefined);
  if (x.uzaktan && c.sutun && c.sutun[H.s] > 0 && t.y === 'orta') { if (--c.sutun[H.s] <= 0) { de(c, 'sutunyikil'); bossaVur(c, 20, { alan: 1, kritsiz: 1 }); if (B.kim === 'golem') B.en = Math.min(100, B.en + 15); } else de(c, 'emildi'); return; }
  if (x.uzaktan && et(c, 'yansit')) { bossaVur(c, darbe, { kritsiz: 1 }); return de(c, 'karsi', { v: tamsayi(darbe) }); }
  if (H.plat && ++H.platVur >= 2) titret(c);
  let v = darbe * (B.guc[1] > 0 ? 1 - B.guc[0] : 1), blok = H.kalkan && H.guc > 0; if (c.etki.sarsB) { v *= 0.8; c.etki.sarsB = 0; }
  if (blok) v *= 0.5; v = hasarAl(c, v, blok ? 'blok' : 'isabet'); if (!v) return;
  if (x.em) { const n = Math.round(v * x.em); B.can = Math.min(B.tamCan, B.can + n); de(c, 'emdi', { v: n }); }
  if (blok) return;
  if (x.cek && H.uzak) { H.uzak = 0; de(c, 'cekildi'); } if (x.sus) { H.et.sus = x.sus; de(c, 'sustu'); } if (x.agir) { H.et.agir = x.agir; de(c, 'agir'); } if (x.kafes) { H.et.kafes = x.kafes; de(c, 'kafes'); }
}
function bittiSaldiri(c, t) { const x = t.x; if (x.teh) t.k.forEach((s) => tehlike(c, s, x.teh, 5)); if (x.minyon) { const n = Math.min(x.minyon, 4 - c.min.length); if (n > 0) { for (let i = 0; i < n; i++) c.min.push(45); c.minT = 3; de(c, 'minyon', { v: n }); } } if (x.buzPist) { c.etki.pist = x.buzPist; de(c, 'pist'); } }
function tehlike(c, s, t, sn) { c.teh = c.teh.filter((x) => x.s !== s); c.teh.push({ s, t, sn, v: 0 }); de(c, 'teh', { s, t }, undefined, `qgz${t}`); }

// ---- girdiler. Dönen: işledi mi
export function girdi(c, w, g) {
  if (c.bitti || !g || c.t < 0 || c.dur > 0) return false;
  return w === 'H' ? kahramanGirdi(c, g) : bossGirdi(c, g);
}
function harca(c, v) { const H = c.H; if (H.guc < v) { de(c, 'gucyok', null, 0); return false; } H.guc -= v; return true; }
const agirlik = (c) => (et(c, 'agir') || pist(c) ? 2 : 1);
function kahramanGirdi(c, g) {
  const H = c.H, K = KAHRAMAN[H.kim], bedava = et(c, 'bedava'), hazir = (b) => (H.bek[b] > 0 ? (de(c, 'hazirdegil', { v: Math.ceil(H.bek[b]) }, 0), false) : true);
  if (g.k === 'sol' || g.k === 'sag') {
    const y = H.s + (g.k === 'sol' ? -1 : 1); if (y < 0 || y > 2 || H.bek.adim > 0) return false; if (et(c, 'kafes')) { de(c, 'kilitli', null, 0); return false; }
    if (!bedava && !harca(c, 12 * agirlik(c))) return false; H.s = y; H.bek.adim = BEKLE[K.adim] + (A(c, 'sirt') && K.hava < 1.6 ? 0.15 : 0); H.et.adimdan = 2;
    if (H.plat && (y === 1 && !(H.hava > 0 && K.hava >= 1.3))) { H.plat = 0; H.platT = 0; de(c, 'platformin'); }
    de(c, 'yer', { s: y }, 1); al(c); return true;
  }
  if (g.k === 'zipla') {
    const uz = K.hava + (H.tarz === 'akrobat' ? 0.6 : 0) + (A(c, 'ocak') ? 0.3 : 0);
    if (H.hava > 0) { if (H.asili || et(c, 'kafes')) return false; H.asili = 1; H.hava = Math.max(H.hava, uz); return true; }
    if (H.bek.adim > 0) return false; if (!et(c, 'suz') && !harca(c, 18 * agirlik(c))) return false; H.hava = et(c, 'suz') ? H.et.suz : 0.85; H.asili = 0; H.egil = 0; H.kalkan = 0; de(c, 'zipla');
    if (c.gayzer > 0 && H.s !== 1 && r(c) < 0.5) { c.gayzer--; H.hava = 2; H.asili = 1; de(c, 'gayzer'); }
    return true;
  }
  if (g.k === 'egil') {
    if (H.hava > 0) { H.hava = 0.01; return true; } if (H.plat) { H.plat = 0; H.platT = 0; de(c, 'platformin'); return true; }
    if (H.egil > 0.3 || !harca(c, A(c, 'sikilik') ? 8 : 10)) return false; H.egil = 0.9; H.kalkan = 0; de(c, 'egil'); return true;
  }
  if (g.k === 'geri') { if (H.uzak) return false; if (et(c, 'kafes') || et(c, 'kafesUzak')) { de(c, 'kilitli', null, 0); return false; } if (!harca(c, 10 * agirlik(c))) return false; H.uzak = 1; H.uzakT = 0; de(c, 'geri'); return true; }
  if (g.k === 'yaklas') { if (!H.uzak) return false; H.uzak = 0; de(c, 'yaklas'); return true; }
  if (g.k === 'kalkan') {
    const acik = g.v ? 1 : 0; if (acik && !H.kalkan) de(c, 'kalkan'); H.kalkan = acik; if (!acik && g.d === undefined) return true;
    if (H.kalkanBek > 0) return true; const t = [...c.hukum, c.tel].find((x) => x && (g.no === undefined || x.no === g.no)); if (!t || t.parry) return true;
    // telefonun söylediği an, sunucunun bildiğinden en çok 0,9 saniye ayrı olabilir
    const bende = c.hukum.includes(t) ? t.kalan - HUKUM : t.kalan, d = g.d === undefined ? bende : sinir(+g.d || 0, bende - 0.2, bende + 0.9); H.kalkanBek = 0.6; if (d <= parryPencere(c) && d >= -0.1) t.parry = 1; return true;
  }
  if (g.k === 'vur') {
    if (H.bek.v > 0) return false; const hava = H.hava > 0, uz = H.uzak && H.kim !== 'okcu' ? 0.65 : 1; H.bek.v = VURUS * (et(c, 'suz') ? 0.8 : 1); H.kalkan = 0; let v = K.vur * uz, p; H.say++; if (H.kim === 'mizrak' && hava) v *= 1.3; if (H.kim === 'suikastci' && et(c, 'adimdan')) { v *= 2; H.et.adimdan = 0; } if (H.kim === 'okcu' && (hava || H.uzak) && H.say % 3 === 0) p = { aktif: v * 0.5 };
    const krit = c.B.krit; v = bossaVur(c, v * (et(c, 'klon') ? 2 : 1), { p }); de(c, krit ? 'kritik' : 'vurdu', { v }, undefined, hsesi(c, 'v')); if (H.run === 'kanama') kanat(c, 12, 3); if (et(c, 'iksir')) kanat(c, 18, 3); if (H.run === 'buz' && H.runT <= 0) { H.runT = 4; c.B.gecik += 0.3; de(c, 'run', null, 0, 'qgrbuz'); } return true;
  }
  if (g.k === 'alan') { if (!hazir('alan') || !harca(c, 30)) return false; H.bek.alan = H.tarz === 'alan' ? 4 : 6; H.kalkan = 0; const krit = c.B.krit, v = bossaVur(c, K.vur * 1.7 * (H.uzak ? 0.65 : 1), { alan: 1 }); de(c, krit ? 'kritik' : 'alan', { v }, undefined, 'qgalan'); return true; }
  if (g.k === 'imza' || g.k === 'ulti') {
    if (et(c, 'sus')) { de(c, 'susuk', null, 0); return false; } const u = g.k === 'ulti', i = u ? H.sulti : g.i === 2 ? 'c' : H.imza, y = K.y[i], b = i === 'c' ? 'c' : 'a';
    if (u) { if (H.ulti < 100) { de(c, 'ultiyok', { v: Math.floor(H.ulti) }, 0); return false; } H.ulti = 0; } else { if (!hazir(b)) return false; H.bek[b] = y.bek; } uygula(c, y, hsesi(c, i)); return true;
  }
  if (g.k === 'esya') {
    const i = +g.i, e = H.esya[i]; if (!e || !hazir(`e${i}`)) return false; H.bek[`e${i}`] = ESYA[e][1]; de(c, 'esya', { ad: ESYA[e][0] }, undefined, `qgk${e}`);
    if (e === 'sifa') can(c, 45); if (e === 'bileme') H.et.bileme = 8; if (e === 'pusula') H.et.pusula = 10; if (e === 'muhur') { bossaVur(c, 50, { alan: 1, kritsiz: 1 }); c.teh = []; } if (e === 'cizme') H.et.bedava = 5; if (e === 'enerji') { H.guc = Math.min(K.sta, H.guc + 50); ulti(c, 20); } return true;
  }
  return false;
}
function kanat(c, v, sn) { const o = c.B.kan; if (!o || o[0] * o[1] < (v / sn) * sn) c.B.kan = [v / sn, sn]; }
function uygula(c, y, ses) {
  const H = c.H, B = c.B; let v = 0; if (y.uzak) { H.uzak = 1; H.uzakT = 0; } if (y.hava && H.hava <= 0) { H.hava = 0.85; H.egil = 0; } if (y.arka) { H.arkada = 1.2; H.uzak = 0; }
  if (y.h) v = bossaVur(c, y.h * (H.kim === 'mizrak' && H.hava > 0 ? 1.3 : 1) * (et(c, 'klon') ? 2 : 1), { p: y.p, oz: y.p && y.p.aktif }); if (y.a) v = bossaVur(c, y.a, { alan: 1, p: y.p });
  de(c, 'yetenek', { ad: y.ad, ...(v ? { v } : {}) }, undefined, ses);
  if (y.gec) B.gecik += y.gec, c.tel && (c.tel.kalan += y.gec, c.tel.top += y.gec, B.gecik -= y.gec); if (y.don) kilitle(c, y.don); if (y.kor) kilitle(c, y.kor); if (y.iptal && c.tel) { boz(c); B.dinlen = 0.8; }
  if (y.guc) B.guc = y.guc.slice(); if (y.kan) kanat(c, ...y.kan); if (y.can) can(c, y.can); if (y.sta) H.guc = Math.min(KAHRAMAN[H.kim].sta, H.guc + y.sta); if (y.yavas) B.yavas = y.yavas.slice(); if (y.enk) B.enk = y.enk;
  if (y.temiz) { minyonVur(c, 999); c.teh = []; H.et.agir = 0; } if (y.sondur) c.teh = []; if (y.cansn) { H.et.cansn = y.cansn[1]; H.et.cansnV = y.cansn[0]; } if (y.olumsuz) { H.et.olumsuz = y.olumsuz[0]; H.et.olumsuzK = y.olumsuz[1]; } if (y.klon) H.et.klon = y.klon; if (y.emme) { H.et.emme = y.emme[1]; H.et.emmeO = y.emme[0]; }
  if (y.taret) c.taret = { v: y.taret[0], sn: y.taret[1], yakin: y.taret[2] || 0, t: 2 }; if (y.bomba) c.bomba = { v: y.bomba[0], sn: y.bomba[1], t: 1 }; if (y.hizli) H.et.hizli = y.hizli; if (y.yansit) H.et.yansit = y.yansit; if (y.suz) { H.et.suz = y.suz; H.hava = y.suz; H.asili = 1; } if (y.iksir) H.et.iksir = y.iksir;
  if (y.azal) { H.et.azal = y.azal[1]; H.et.azalO = y.azal[0]; } if (y.bedava) H.et.bedava = y.bedava; if (y.sar) can(c, H.son.filter(([t]) => c.t - t <= 2.5).reduce((q, [, x]) => q + x, 0));
}
function kilitle(c, sn) { if (kilit(c, sn)) de(c, 'sersem'); else de(c, 'direnc', null, 0); }
export const bossHazir = (c, i) => { const B = c.B, b = BOSS[B.kim]; if (B.bek[i] > 0) return ['hazirdegil', { v: Math.ceil(B.bek[i]) }]; if (i === 'ofke') return B.en < b.ofke ? ['ultiyok', { v: Math.floor((B.en / b.ofke) * 100) }] : null; const x = Object.hasOwn(TEMEL, i) ? TEMEL[i] : (i === 'a' || i === 'b') && b.y[i]; if (!x) return ['yok']; if (x.agirSup && B.kirik[1]) return ['kirik']; return B.en < x.e ? ['gucyok'] : null; };
function bossGirdi(c, g) {
  const B = c.B; if (g.k === 'vazgec') { if (!c.tel || c.tel.x.ofke || c.tel.kalan < 0.4) return false; boz(c); B.dinlen = 0.5; de(c, 'vazgec'); return true; }
  if (g.k !== 'saldir') return false; if (B.sersem > 0) { de(c, 'kilitli', null, 1); return false; } if (c.tel || B.sira.length || B.dinlen > 0) { if (B.dinlen > 0 && !c.tel) B.siradaki = [g.i, g.s, c.t]; return false; }
  const n = bossHazir(c, g.i); if (n) { if (n[0] !== 'yok') de(c, n[0], n[1], 1); return false; } saldir(c, g.i, [0, 1, 2].includes(g.s) ? g.s : undefined); return true;
}

function titret(c) { if (c.H.titre) return; c.H.titre = 3; de(c, 'titreme', { s: c.H.s }); }
function al(c) { const H = c.H, m = c.mantar; if (m && m.s === H.s) { c.mantar = null; if (m.t === 'can') { can(c, 25); de(c, 'iyiles', { v: 25 }); } else { ulti(c, 30); de(c, 'cicek'); } } if (c.isik && c.isik.s === H.s && !c.isik.d) { c.isik.d = 1; } }
export function adim(c) {
  if (c.bitti) return;
  if (c.dur > 0) { const o = c.dur; c.dur = Math.max(0, c.dur - DT); [[3, 'geri3'], [2, 'geri2'], [1, 'geri1']].forEach(([x, k]) => { if (o > x && c.dur <= x) de(c, k); }); return; }
  const H = c.H, B = c.B, K = KAHRAMAN[H.kim], b = BOSS[B.kim], once = c.t; c.t = Math.round((c.t + DT) * 1000) / 1000;
  if (c.t < 0) { [[-3, 'geri3'], [-2, 'geri2'], [-1, 'geri1']].forEach(([x, k]) => { if (once < x && c.t >= x) de(c, k); }); return; } if (once < 0) de(c, 'basla');
  // Kahramanın süreleri
  const az = (o, k, h = 1) => { if (o[k] > 0) o[k] = Math.max(0, o[k] - DT * h); }, hizli = (et(c, 'hizli') ? 2 : 1) * (A(c, 'sikilik') && ['saman', 'suikastci'].includes(H.kim) ? 1.1 : 1);
  for (const k in H.bek) az(H.bek, k, k === 'adim' || k === 'v' ? 1 : hizli); for (const k in H.et) if (!/O$|K$|V$/.test(k)) az(H.et, k); az(H, 'kalkanBek'); az(H, 'runT'); az(H, 'egil'); az(H, 'arkada');
  if (H.hava > 0) { const uc = H.asili && !et(c, 'suz'); if (uc) { H.guc = Math.max(0, H.guc - 12 * DT); if (H.guc <= 0) H.hava = 0; } H.hava = Math.max(0, H.hava - DT); if (H.hava <= 0) { H.asili = 0; de(c, 'indi'); if (A(c, 'platform') && H.s !== 1 && !H.plat && !(c.coktu && c.coktu[H.s] > 0)) { H.plat = 1; H.platT = 0; H.platVur = 0; de(c, 'platform'); } } }
  if (H.kalkan) H.guc = Math.max(0, H.guc - 5 * DT); else if (H.hava <= 0) H.guc = Math.min(K.sta, H.guc + 13 * (A(c, 'ocak') ? 0.85 : 1) * DT); ulti(c, 0.9 * DT); if (et(c, 'cansn')) can(c, H.et.cansnV * DT);
  // Bossun süreleri
  const eskiS = B.sersem; az(B, 'sersem'); if (eskiS > 0 && B.sersem <= 0) { B.direnc = DIRENC; B.krit = 0; B.dinlen = 0.6; de(c, 'acildi'); } az(B, 'direnc'); az(B, 'dinlen'); az(B, 'enk'); az(B, 'erit'); ['guc', 'yavas', 'azal'].forEach((k) => { if (B[k][1] > 0) B[k][1] = Math.max(0, B[k][1] - DT); }); for (const k in B.bek) az(B.bek, k, k === 'ofke' && B.kirik[2] ? 0.5 : 1); for (const k in c.etki) if (k[0] !== 's' || k === 'sis' || k === 'sagir') az(c.etki, k);
  if (B.enk <= 0) { const e = B.en; B.en = Math.min(100, B.en + b.en * 0.62 * (A(c, 'duzluk') ? 1.2 : 1) * (B.kim === 'buz' && A(c, 'sirt') ? 1.1 : 1) * (c.etki.taskin > 0 ? 2 : 1) * DT); if (e < b.ofke && B.en >= b.ofke) de(c, 'ofkehazir', null, 1); }
  if (B.kan) { B.can = Math.max(0, B.can - B.kan[0] * DT); B.kan[1] -= DT; if (B.kan[1] <= 0) B.kan = null; }
  for (const [ad, o, a] of [['taret', c.taret, 2], ['bomba', c.bomba, 1]]) if (o) { o.sn -= DT; o.t -= DT; if (o.t <= 0) { o.t = a; if (!o.yakin || !H.uzak) { const v = bossaVur(c, o.v, { alan: ad === 'bomba' || o.yakin, kritsiz: 1 }); de(c, 'vurdu', { v: 0 }, undefined, hsesi(c, 'v')); } } if (o.sn <= 0) c[ad] = null; }
  // Mesafe: uzun süre uzakta kalana boss yaklaşır
  if (H.uzak) { H.uzakT += DT; if (H.uzakT > 3.5 && B.sersem <= 0 && !c.tel) { H.uzak = 0; de(c, 'bosyaklas'); } } else H.uzakT = 0;
  // Saldırı: hazırlık, darbe, hüküm
  if (c.tel) { const t = c.tel, e = t.kalan; t.kalan -= DT * (B.yavas[1] > 0 ? 1 - B.yavas[0] : 1); if (t.x.sahte && e > t.top / 2 && t.kalan <= t.top / 2) { t.gk = t.k; de(c, 'sahtelik', { k: t.k }, 0); } if (t.kalan <= 0) indir(c); }
  for (const t of c.hukum) { t.kalan -= DT; if (t.kalan <= 0) { t.bit = 1; const n = c.tel, q = B.sira; hukmet(c, t); bittiSaldiri(c, t); if (!t.parry && B.sersem <= 0 && q.length && !n) { const [sn, x] = q.shift(); hazirla(c, x, Math.max(0.75, sn * c.haz), 1); } else if (!q.length) B.dinlen = Math.max(B.dinlen, 0.7); } } c.hukum = c.hukum.filter((t) => !t.bit);
  if (B.siradaki && B.dinlen <= 0 && !c.tel && B.sersem <= 0) { const [i, s, t] = B.siradaki; B.siradaki = null; if (c.t - t < 1) bossGirdi(c, { k: 'saldir', i, s }); }
  // Minyonlar
  if (c.min.length && (c.minT -= DT) <= 0) { c.minT = 3.4; if (H.hava <= 0) { if (H.kalkan) de(c, 'blok', { v: 0 }); else hasarAl(c, 3 + 3 * c.min.length, 'minvur'); } }
  // Zemin
  for (const x of c.teh) { x.sn -= DT; if (x.s === H.s && H.hava <= 0 && !H.plat && H.kim !== 'saman') { x.v += DT; if (x.v >= 1) { x.v = 0; hasarAl(c, x.t === 'ag' ? 3 : 8, 'yandi', { t: x.t }); if (x.t === 'ag') H.et.agir = Math.max(H.et.agir || 0, 1.2); } } else x.v = Math.min(x.v, 0.5); } c.teh = c.teh.filter((x) => x.sn > 0);
  arenaIsle(c); olayIsle(c);
  // Fazlar
  const oran = B.can / B.tamCan, f = oran > 0.6 ? 1 : oran > 0.25 ? 2 : 3; if (f > B.faz && B.can > 0) { B.faz = f; de(c, `faz${f}`); de(c, 'aci', null, undefined, bsesi(c, 'y')); }
  if (B.can <= 0) { if (c.mod === 'dalga' && c.ist.dalga < 3) { c.ist.dalga++; const l = BNO.filter((x) => x !== B.kim && !(c.eski || []).includes(x)), yeni = sec(c, l); c.eski = [...(c.eski || []), B.kim]; c.B = bossKur(c, yeni, r(c) < 0.5 ? 'c' : 'd', 0.5); c.B.dinlen = 3; c.tel = null; c.hukum = []; c.min = []; c.teh = []; can(c, H.tamCan * 0.4); de(c, 'dalga', { v: c.ist.dalga, ad: BOSS[yeni].ad }, undefined, bsesi(c, 'h')); return; } return bit(c, 'H', 'can'); }
  if (H.can <= 0) return bit(c, 'B', 'can');
  if (c.sure) { const k = c.sure - c.t; if (!c.dk && k <= 60) { c.dk = 1; de(c, 'birdk'); } if (!c.on && k <= 10) { c.on = 1; de(c, 'onsn'); } if (k <= 0) return bit(c, c.mod === 'dalga' ? 'B' : H.can / H.tamCan >= B.can / B.tamCan ? 'H' : 'B', 'sure'); } else if (c.t > 1200) bit(c, 'B', 'sure');
}
function arenaIsle(c) {
  const H = c.H, B = c.B; if (c.coktu) for (const s in c.coktu) if (c.coktu[s] > 0) c.coktu[s] -= DT;
  if (H.plat) { H.platT += DT; if (H.platT > 10) titret(c); } if (H.titre > 0) { H.titre -= DT; if (H.titre <= 0) { H.titre = 0; if (H.plat) { c.coktu = { ...(c.coktu || {}), [H.s]: 4 }; H.plat = 0; de(c, 'cokme'); if (H.hava <= 0) hasarAl(c, 10); } } }
  if (c.yil) { c.yil.sn -= DT; if (c.yil.sn <= 0) { const s = c.yil.s; c.yil = null; if (H.s === s && !H.uzak) { B.can = Math.max(1, B.can - 55); parcaya(c, 0, 40); de(c, 'yildirim'); if (H.kim === 'muhendis') H.guc = Math.min(KAHRAMAN[H.kim].sta, H.guc + 25); } else de(c, 'yildirimbos'); } }
  if (c.mantar && (c.mantar.sn -= DT) <= 0) c.mantar = null;
  if ((c.arT -= DT) > 0) return;
  if (A(c, 'ocak')) { c.arT = 11 + r(c) * 5; if (B.faz > 1) tehlike(c, tam(c, 3), 'lav', 5); } else if (A(c, 'duzluk')) { c.arT = 16; c.yil = { s: r(c) < 0.5 ? 0 : 2, sn: 1.8 }; de(c, 'cizirti', { s: c.yil.s }); }
  else if (A(c, 'sikilik')) { c.arT = 15; c.mantar = { s: r(c) < 0.5 ? 0 : 2, t: r(c) < 0.55 ? 'can' : 'ulti', sn: 7 }; de(c, 'mantar', { s: c.mantar.s, t: c.mantar.t }); al(c); } else c.arT = 99;
}
function olayIsle(c) {
  const H = c.H; if (c.tavan) { c.tavan -= DT; if (c.tavan <= 0) { c.tavan = 0; if (H.s === 1) hasarAl(c, 25); else de(c, 'kacti'); } }
  if (c.sok) { c.sok[0] -= DT; if (c.sok[0] <= 0) { if (H.hava <= 0 && !H.plat) hasarAl(c, 14); else de(c, 'kacti'); c.sok = c.sok.length > 1 ? [c.sok[1]] : null; } }
  if (c.isik) { c.isik.sn -= DT; if (c.isik.s === H.s) can(c, 8 * DT); if (c.isik.sn <= 0) c.isik = null; }
  if (c.zemin) { c.zemin.sn -= DT; if (c.zemin.sn < 3 && !H.uzak && H.hava <= 0 && (c.zemin.v += DT) >= 1) { c.zemin.v = 0; hasarAl(c, 10); } if (c.zemin.sn <= 0) c.zemin = null; }
  if (c.B.faz < 2 || A(c, 'normal') || (c.olayT -= DT) > 0) return; c.olayT = 20 + r(c) * 10;
  const id = sec(c, Object.keys(OLAY)), p = { id }; if (id === 'tavan') { c.tavan = 2.4; p.s = 1; } if (id === 'yanki') c.etki.yanki = 6; if (id === 'sis') c.etki.sis = 4; if (id === 'sok') c.sok = [2.2, 1.6]; if (id === 'taskin') c.etki.taskin = 8; if (id === 'sarsinti') { if (r(c) < 0.5) c.etki.sarsH = 1; else c.etki.sarsB = 1; } if (id === 'isik') { c.isik = { s: tam(c, 3), sn: 6 }; p.s = c.isik.s; } if (id === 'zemin') c.zemin = { sn: 5, v: 0 };
  de(c, 'olay', p, undefined, `qgo${id}`);
}
function bit(c, w, neden) { c.bitti = { w, neden }; de(c, 'bitis', { w, neden }); }

// ---- bot. z: 0 kolay, 1 orta, 2 zor
export function botDovus(c, w, z = 1) {
  if (c.t < 0 || c.dur > 0 || c.bitti) return; return w === 'H' ? botH(c, z) : botB(c, z);
}
function botH(c, z) {
  const H = c.H, B = c.B, o = (H.bot = H.bot || { t: 0 }), yap = (g) => girdi(c, 'H', g); if (o.t > 0) { o.t -= DT; return; } o.t = [0.5, 0.36, 0.24][z] + r(c) * 0.2;
  const t = c.tel; if (H.kalkan && !t) yap({ k: 'kalkan', v: 0 });
  if (t && o.no !== t.no) { o.no = t.no; const p = r(c); o.is = p < [0.06, 0.12, 0.2][z] ? 'parry' : p < [0.42, 0.6, 0.77][z] ? 'kac' : p < [0.7, 0.85, 0.96][z] ? 'blok' : 'yok'; if (t.gizli && o.is === 'kac') o.is = 'blok'; }
  if (t && t.kalan < 1.3) {
    const teh = c.teh.map((x) => x.s), acik = [0, 1, 2].filter((s) => !t.gk.includes(s)).sort((p, q) => Math.abs(p - H.s) - Math.abs(q - H.s) + (teh.includes(p) - teh.includes(q)) * 2);
    if (o.is === 'parry') { if (t.kalan <= parryPencere(c) * 0.9 + 0.1) return void (t.parry || (yap({ k: 'kalkan', v: 1, no: t.no, d: Math.min(t.kalan, parryPencere(c) * (0.7 + r(c) * 0.55)) }))); o.t = 0.05; return; }
    if (o.is === 'kac' && !kacar(c, t)) {
      if (t.y === 'alcak' || (t.y === 'ates' && H.guc > 40)) { if (t.kalan < 0.5) yap({ k: 'zipla' }); else o.t = 0.05; return; } if (t.y === 'yuksek' || t.y === 'ates') { if (t.kalan < 0.5) yap({ k: 'egil' }); else o.t = 0.05; return; }
      if (acik.length) { yap({ k: acik[0] < H.s ? 'sol' : 'sag' }); o.t = Math.max(H.bek.adim, 0.1); return; } if (!H.kalkan) yap({ k: 'kalkan', v: 1 }); return;
    }
    if (o.is === 'blok') { if (!H.kalkan) yap({ k: 'kalkan', v: 1 }); return; }
  }
  if (c.teh.some((x) => x.s === H.s) && H.kim !== 'saman' && r(c) < 0.6) { const s = [0, 1, 2].filter((x) => !c.teh.some((q) => q.s === x)).sort((p, q) => Math.abs(p - H.s) - Math.abs(q - H.s))[0]; if (s !== undefined && yap({ k: s < H.s ? 'sol' : 'sag' })) return; }
  if (c.sok && c.sok[0] < 0.45 && H.hava <= 0 && z) return void yap({ k: 'zipla' }); if (c.tavan && H.s === 1 && z) return void yap({ k: r(c) < 0.5 ? 'sol' : 'sag' }); if (c.zemin && !H.uzak && z) return void yap({ k: 'geri' });
  if (c.mantar && z && !t && Math.abs(c.mantar.s - H.s) > 0) return void yap({ k: c.mantar.s < H.s ? 'sol' : 'sag' });
  const krit = B.krit; if (H.uzak && (krit || (H.kim !== 'okcu' && r(c) < 0.5))) return void yap({ k: 'yaklas' });
  if (H.ulti >= 100 && !et(c, 'sus') && (krit || r(c) < 0.3)) return void yap({ k: 'ulti' }); const y = KAHRAMAN[H.kim].y, sif = (q) => (q.can || q.sar) && !q.h;
  if (!et(c, 'sus')) for (const [i, b, q] of [[1, 'a', y[H.imza]], [2, 'c', y.c]]) if (H.bek[b] <= 0 && (sif(q) ? H.can < H.tamCan * 0.65 : r(c) < 0.45)) return void yap({ k: 'imza', i });
  for (const i of [0, 1]) if (H.bek[`e${i}`] <= 0 && (H.esya[i] === 'sifa' ? H.can < H.tamCan - 45 : r(c) < 0.12)) return void yap({ k: 'esya', i });
  if (H.bek.alan <= 0 && H.guc > 60 && (c.min.length || r(c) < 0.35)) return void yap({ k: 'alan' }); if (H.bek.v <= 0) yap({ k: 'vur' });
}
function botB(c, z) {
  const B = c.B, H = c.H, o = (B.bot = B.bot || { t: 1 }); if (c.tel || B.sersem > 0 || B.sira.length || c.hukum.length) { if (c.tel && z && !c.tel.x.ofke && c.tel.kalan > 0.4 && c.tel.kalan < 0.7 && r(c) < 0.004 * z) girdi(c, 'B', { k: 'vazgec' }); return; } if (B.dinlen > 0) return; if (o.t > 0) { o.t -= DT; return; }
  const hz = (i) => !bossHazir(c, i), y = BOSS[B.kim].y; let l = ['savur', 'savur']; if (hz('ofke')) l = ['ofke', 'ofke', 'savur']; else { const sakla = z && B.en > 55 && B.bek.ofke <= 0; for (const i of ['a', 'b']) if (hz(i) && !sakla && !(H.uzak && y[i].yakin)) l.push(i, i); if (!H.uzak) for (const i of ['supur', 'yuksek']) if (hz(i) && !sakla) l.push(i); if (hz('firlat')) l.push('firlat', ...(H.uzak ? ['firlat'] : [])); }
  girdi(c, 'B', { k: 'saldir', i: sec(c, l) }); o.t = [1.7, 1.1, 0.6][z] * (0.6 + r(c) * 0.8) * (B.faz === 3 ? 0.7 : 1);
}

// Ekrana giden durum: k 0 kahraman, 1 boss
export function goster(c, k) {
  const { H, B } = c, b = BOSS[B.kim], y = (x) => Math.round(x * 100) / 100, bek = (o) => Object.fromEntries(Object.entries(o).filter(([a]) => a !== 'adim' && a !== 'v').map(([a, v]) => [a, Math.ceil(v)])), t = c.tel;
  return {
    t: y(c.t), rol: k, arena: c.arena, kalan: c.sure ? Math.max(0, Math.ceil(c.sure - Math.max(0, c.t))) : 0, dalga: c.mod === 'dalga' ? c.ist.dalga : 0,
    h: { kim: H.kim, can: Math.ceil(H.can), tam: H.tamCan, guc: Math.floor(H.guc), s: H.s, uzak: H.uzak, hava: H.hava > 0 ? 1 : 0, egil: H.egil > 0 ? 1 : 0, kalkan: H.kalkan, plat: H.plat ? 1 : 0, ulti: Math.floor(H.ulti), sus: et(c, 'sus') ? 1 : 0 },
    b: { kim: B.kim, can: Math.ceil(B.can), tam: B.tamCan, faz: B.faz, en: Math.floor(B.en), parca: B.parca.map((x) => Math.ceil(x)), aktif: B.aktif, sersem: y(B.sersem), krit: B.krit, ofke: Math.min(100, Math.floor((B.en / b.ofke) * 100)) },
    ...(k ? { bek: bek(B.bek), ofkeSec: B.secO, hazir: Object.fromEntries(['savur', 'supur', 'yuksek', 'firlat', 'a', 'b', 'ofke'].map((i) => [i, bossHazir(c, i) ? 0 : 1])) } : { bek: bek(H.bek), imza: H.imza, ulti: H.sulti, esya: H.esya, pen: y(parryPencere(c)) }),
    tel: t ? { no: t.no, k: t.gk, y: t.y, kalan: y(t.kalan / (B.yavas[1] > 0 ? 1 - B.yavas[0] : 1)), top: y(t.top), gizli: t.gizli } : null, min: c.min.length, teh: c.teh.map((x) => [x.s, x.t]), sutun: c.sutun, mantar: c.mantar ? [c.mantar.s, c.mantar.t] : null, isik: c.isik ? c.isik.s : -1, yil: c.yil ? c.yil.s : -1,
  };
}
