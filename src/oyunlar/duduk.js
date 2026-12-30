// Son Düdük: iki takım aynı anda, birbirini görmeden hamle seçer; hakem düdüğüyle pozisyon çözülür. Tasarım Murat'ın şartnamesi (belgeler/SON-DUDUK*.md), veriler dudukveri.js.
// 2 kişi tek maç, 4 ve 8 kişi eleme kupasıdır (boş yerlere bot eklenir). Kupada bütün maçlar aynı anda oynanır (eszaman), her maç kendi hızında ilerler.
// Şartnamede açık kalan yerlerde alınan kararlar: şut, duran top ve karambol pozisyonları 1 ya da 2 dakika sürer; devre hücum yarım kalmışken bitmez; ceza sahasında savunan tek dokunuşta savunma hamlesini, ardından açılan listede kaleciyi seçer;
// köşeler vuran oyuncunun gözünden söylenir; kart, faulü yapan hattadır ve kırmızı kart o hattı zayıflatır; formalar aynı seçilirse ikinci takım beyaz ya da siyah giyer; gollerin onda biri VAR'a gider; zaman geçirmek maçta en çok üç kezdir;
// uzaktan şut kaleci sorulmadan çözülür; itiraz ancak aleyhine karardan sonraki pozisyonda edilir; kupada kırmızı kart gören takım sonraki turun ilk yarısında 1 güç eksiktir.
import { BAZ, BIZDE, DEGAJ, DIZ, FAUL, FRIKIK, HAMLE, HAT, KALECI, KARAMBOL, KORNER, KOSE, ONDA, PENALTI, POZ, RENK, SAV, SOZ, SUT, TAC, TARZ, YORAN } from './dudukveri';

const TEMPO = { hizli: [6, 7], orta: [4, 5], uzun: [3, 4] }, HAVA = ['Açık hava', 'Yağmurlu', 'Rüzgarlı'], SINIR = [0, 45, 90, 105, 120], KOSELI = new Set(['kafa', 'vole', 'rov', 'trivela', 'sert', 'plase', 'yerden']), HAVAVUR = new Set(['kafa', 'vole', 'rov']);
const kisit = (x, a = 10, u = 95) => Math.max(a, Math.min(u, x)), buyuk = (x) => x[0].toLocaleUpperCase('tr') + x.slice(1), acik = (M) => M.P.tur === 'oyun';
const macim = (d, k) => d.maclar.find((M) => M.faz !== 'bitti' && M.a.includes(k)), taraf = (M, k) => M.a.indexOf(k);
const bekler = (d, M, c) => (M.faz === 'kur' ? d.T[M.a[c]].asama < 3 : M.faz === 'yazi' ? M.arayan === c : M.faz !== 'bitti' && M.sec[c] === null);
const oynar = (d, k) => { const M = d.maclar && macim(d, k); return !!M && bekler(d, M, taraf(M, k)); };
const sirala = (d) => { d.sira = d.T.findIndex((_, k) => oynar(d, k)); };

// ---- olaylar: maçın iki oyuncusu kendi sözünü, izleyen (ya da finali bekleyen) adıyla yazılanı duyar
function duyur(b, M, c, ben, onun, ucuncu, ses, genel) {
  const d = b.d, [x, y] = [M.a[c], M.a[1 - c]], N = (t) => (t ? (/[.!?]$/.test(t) ? t : `${t}.`) : t), pub = ucuncu && N(ucuncu);
  if (b.n === 2 && pub) return b.yaz(pub, ses, { [x]: N(ben), [y]: N(onun) });
  if (ben) b.ozel(x, N(ben), ses); if (onun) b.ozel(y, N(onun), ses);
  const tek = d.maclar.filter((x) => x.faz !== 'bitti').length < 2;
  if (pub) d.T.forEach((_, k) => { if (!M.a.includes(k) && (genel === 2 || (!macim(d, k) && (genel || tek)))) b.ozel(k, N(pub), ses); }); // maçı süren, öbür maçlardan yalnız tur atlayanı duyar
}
const soz = (b, M, c, ad, genel) => { const s = SOZ[ad]; duyur(b, M, c, s[0], s[1], s[2] && `${b.ad(M.a[c])} ${s[2]}`, s[3], genel); };
const ikisine = (b, M, t, ses, genel) => duyur(b, M, 0, t, t, t, ses, genel);
const ekip = (b, M, c) => RENK[M.renk[c]][1];

// ---- güç: her +1 yüzde 4'tür
function dizEk(F, G, v, hat, kose) { // F hücum edenin, G savunanın dizilişi
  let n = 0;
  if (F === 0) { if (v === 'kafa' || v === 'duvar') n++; if (hat === 1 && !kose && G === 2) n -= 2; }
  if (F === 1) { if (['kanat', 'orta', 'geri', 'vole', 'rov'].includes(v)) n += G === 2 ? 4 : 2; }
  if (F === 2) { if (hat === 1 && ['kisa', 'duvar', 'calim'].includes(v)) n += G === 0 ? 4 : 2; if (['on', 'arka', 'nokta'].includes(v)) n++; }
  if (F === 3) { if (G === 1 && ['uzun', 'ara', 'bek', 'kanat'].includes(v)) n += 2; else if (hat > 0) n -= hat; }
  if (F === 4) { if (['ara', 'duvar', 'uzak', 'trivela', 'sert'].includes(v)) n += G === 3 ? 4 : 2; }
  if (G === 1 && hat === 1) n++; if (G === 3 && hat === 2) n--; if (G === 3 && ['uzak', 'sert'].includes(v)) n--; return n;
}
const dizSav = (G, F, s, hat) => (G === 0 && F === 4 && s === 'pres' ? 1 : 0) + (G === 2 && s === 'pres' && hat === 1 ? 2 : 0) + (G === 3 && ['tuzak', 'alan', 'blok'].includes(s) ? 1 : 0) - (G === 4 && F === 0 && s === 'pres' ? 1 : 0);
function tarzEk(M, c, v) {
  const t = M.tarz[c], Y = M.Y[c]; if (t === 0 && ['kanat', 'orta'].includes(v)) return 2; if (t === 2 && ['kisa', 'ara'].includes(v)) return 2; if (t === 3 && ['ust', 'alt', 'yan', 'pasli', 'on', 'arka', 'nokta', 'kisak', 'tuzun'].includes(v)) return 2;
  if (t === 5 && ['trivela', 'uzak', 'sert'].includes(v)) return 2; if (t === 6 && Y.ilk) return 2; if (t === 7 && ['duzun', 'kafa'].includes(v)) return 2; return 0;
}
const tarzSav = (t, s) => (t === 1 && ['alan', 'blok', 'tuzak'].includes(s) ? 2 : t === 4 && s === 'pres' ? 2 : t === 7 && ['ayakta', 'kayar', 'sonadam'].includes(s) ? 2 : 0);
const yorgunluk = (Y) => (Y.kond >= 70 ? 0 : Y.kond >= 40 ? -8 : -18), faulEk = (Y) => (Y.kond >= 70 ? 0 : Y.kond >= 40 ? 5 : 12);
function fark(M, c, v, s) { // hücum edenin yüzde olarak üstünlüğü
  const A = M.Y[c], B = M.Y[1 - c], hat = M.P.yer[0], F = M.diz[c], G = M.diz[1 - c];
  let n = A.g[hat] - B.g[2 - hat] + dizEk(F, G, v, hat, M.P.yer[1] !== 1) + tarzEk(M, c, v) - dizSav(G, F, s, hat) - tarzSav(M.tarz[1 - c], s) + (A.bonus || 0) - (A.konsa > 0 ? 1 : 0) + (B.konsa > 0 ? 1 : 0) - (A.eksik && M.devre === 1 ? 1 : 0) + (B.eksik && M.devre === 1 ? 1 : 0);
  if (M.dk >= 75 && M.skor[1 - c] - M.skor[c] === 1) n++; return n * 4 + yorgunluk(A);
}
const oran = (M, c, v, s) => { let p = BAZ[v][SAV.indexOf(s)]; if (v === 'uzun' && M.diz[1 - c] === 3) p = Math.min(p, 45); if (v === 'uzun' && M.hava === 2) p -= 6; return kisit(p + fark(M, c, v, s)); };
// Şut: isabet ve kalecinin kurtarma olasılığı (0-1)
function sut(M, c, v, yon, s, kal) {
  const [is, dogru, yanlis, cik, orta] = SUT[v], B = M.Y[1 - c]; let p = is + 7 + fark(M, c, v, s), q = kal === 2 ? cik : kal === 3 ? orta : v === 'asir' ? dogru : kal === yon ? dogru : yanlis;
  if (s === 'hmark') p -= { kafa: 26, vole: 20, rov: 12 }[v] || 0; if (s === 'blok' && ['sert', 'plase', 'yerden', 'vole'].includes(v)) p -= v === 'vole' ? 20 : 25; if (s === 'aci' && v === 'asir') p += 15; if (v === 'trivela' && M.hava === 2) p -= 12;
  return [kisit(p) / 100, kisit(q - (B.kaleci || 0) * 4 - (HAVAVUR.has(v) ? 8 : 0), 4, 97) / 100];
}

// ---- top el değiştirir, pozisyon kurulur
const cevir = ([h, k]) => [2 - h, 2 - k];
function koy(M, top, yer, tur = 'oyun') { M.P = { top, yer, tur }; }
// c topu kaybetti: öbürü aynı yerde, kendi gözünden
function kayip(M, c, kontra, uzak) { const o = 1 - c, y = cevir(M.P.yer); if (uzak && y[0] === 2) y[0] = 1; koy(M, o, y); if (y[0] === 2 && y[1] === 1) M.P.tur = 'yay'; M.Y[c].bonus = 0; Object.assign(M.Y[o], { ilk: 1, bonus: kontra ? 2 : 0 }); }
const kaleden = (M, c) => { koy(M, c, [0, 1]); M.Y.forEach((y) => { y.bonus = 0; }); };
const ayir = (M, n) => { M.ekSay += n; };

function kart(b, M, c, hat, kirmizi) {
  const Y = M.Y[c]; if (!kirmizi) { Y.sari[hat]++; Y.say++; if (Y.sari[hat] < 2) return soz(b, M, c, 'sari'); Y.sari[hat] = 0; soz(b, M, c, 'ikinci'); } else soz(b, M, c, 'kirmizi');
  Y.kir++; Y.g[hat] -= 2; ayir(M, 0.5); if (Y.kir >= 5) { soz(b, M, c, 'hukmen', true); M.skor[c] = 0; M.skor[1 - c] = 3; M.hukmen = 1; }
}
function kaleciKart(b, M, c) { const Y = M.Y[c]; Y.kir++; if (Y.deg) { Y.deg--; soz(b, M, c, 'kaleciatildi'); } else { Y.kaleci = 2; soz(b, M, c, 'kalesaha'); } Y.g[0]--; }
function sakatla(b, M, c, hat) { const Y = M.Y[c]; ayir(M, 1); if (Y.deg) { Y.deg--; Y.kond = Math.min(100, Y.kond + 5); soz(b, M, c, 'sakat'); } else if (Y.sak < 2) { Y.sak++; Y.g[hat]--; soz(b, M, c, 'sakatyok'); } }
// Rakibe faul: c topla oynayan
function faul(b, M, c, sert) {
  const o = 1 - c, [h, k] = M.P.yer; ayir(M, 0.4); M.Y[o].kiz = 1;
  if (h === 0 || (h === 1 && k !== 1 && b.r() < 0.5)) { soz(b, M, c, 'faul'); koy(M, c, [Math.min(1, h + 1), h ? k : 1]); } else { soz(b, M, c, 'frikik'); koy(M, c, [2, 1], 'frikik'); }
  if (b.r() < (sert ? 0.5 : 0.18)) kart(b, M, o, 2 - h, sert && b.r() < 0.1); else if (sert && b.r() < 0.14 + (M.Y[c].kond < 40 ? 0.12 : 0)) sakatla(b, M, c, h);
}
function penaltiVer(b, M, c, ad = 'penalti') { // dörtte biri VAR'a gider
  const o = 1 - c, B = M.Y[o]; soz(b, M, c, ad); M.Y[o].kiz = 1; if (b.r() < 0.25) { ayir(M, 1); if (b.r() < (B.lehte ? 0.6 : 0.25)) { B.lehte = 0; soz(b, M, o, 'varpenyok'); kayip(M, c); return false; } } koy(M, c, [2, 1], 'penalti'); return true;
}
function gol(b, M, c, ad) {
  const o = 1 - c; soz(b, M, c, ad, true); if (!['gpen', 'gorta', 'gpanenka', 'gkendi', 'gbos'].includes(ad)) {
    if (b.r() < 0.1) { ayir(M, 1); if (b.r() < (M.Y[o].lehte ? 0.6 : 0.35)) { M.Y[o].lehte = 0; M.Y[c].kiz = 1; soz(b, M, c, 'variptal', true); return kaleden(M, o); } soz(b, M, c, 'vargecerli', true); }
  }
  M.skor[c]++; ayir(M, 0.5); skorSoz(b, M, c); santra(M, o);
}
function skorSoz(b, M, c) { const [x, y] = [M.skor[c], M.skor[1 - c]]; duyur(b, M, c, `Sen ${x}, rakip ${y}`, `Sen ${y}, rakip ${x}`, `${ekip(b, M, c)}, ${x} gol. ${ekip(b, M, 1 - c)}, ${y} gol`, undefined, true); }
const santra = (M, c) => { koy(M, c, [1, 1]); M.Y.forEach((y) => { y.bonus = 0; y.ilk = 0; }); };
function korner(M, c) { koy(M, c, [2, 1], 'korner'); }

// ---- pozisyonun çözülmesi
function sutCoz(b, M, c, v, yon, s, kal) {
  const o = 1 - c, B = M.Y[o], r = () => b.r();
  if (s === 'sonadam') { const x = r() * 100, k = 38 + tarzSav(M.tarz[o], s) * 4; if (x < k) { soz(b, M, o, 'sonkes'); return r() < 0.35 ? korner(M, c) : kaleden(M, o); } if (x < k + 22 + faulEk(B)) { if (penaltiVer(b, M, c)) { if (kal === 2 && r() < 0.1) kaleciKart(b, M, o); else if (r() < 0.6) kart(b, M, o, 0, r() < 0.1); } return; } }
  if (v === 'topuk') { const p = kisit((s === 'aci' ? 30 : 75) + fark(M, c, v, s) - (kal === 3 ? 10 : 0)); if (r() * 100 >= p) { soz(b, M, o, 'acikes'); return kaleden(M, o); } if (r() < 0.62) return gol(b, M, c, 'gtopuk'); soz(b, M, c, 'aut'); return koy(M, o, [0, 1], 'degaj'); }
  const [p, q] = sut(M, c, v, yon, s, kal);
  if (r() >= p) {
    if (s === 'blok' && ['sert', 'plase', 'yerden', 'vole'].includes(v) && r() < 0.6) { if (r() < 0.05) { soz(b, M, c, 'el'); return void penaltiVer(b, M, c); } if (r() < 0.45) { soz(b, M, c, 'blokkorner'); return korner(M, c); } soz(b, M, o, 'blok'); return kaleden(M, o); }
    if (s === 'hmark' && HAVAVUR.has(v) && r() < 0.6) { soz(b, M, o, 'markaj'); return kaleden(M, o); }
    if (r() < 0.16) { soz(b, M, c, 'direk'); return koy(M, c, [2, 1], 'karambol'); }
    soz(b, M, c, v === 'rov' ? 'rovaut' : v === 'trivela' && M.hava === 2 ? 'ruzgar' : 'aut'); return koy(M, o, [0, 1], 'degaj');
  }
  if (r() < q) {
    if (v === 'asir') { soz(b, M, o, kal === 3 ? 'asirtut' : 'kurtar'); return kaleden(M, o); } if (M.hava === 1 && ['yerden', 'sert'].includes(v) && r() < 0.15) { soz(b, M, c, 'sekti'); return koy(M, c, [2, 1], 'karambol'); }
    if (r() < (['vole', 'sert', 'rov'].includes(v) ? 0.5 : 0.3)) { soz(b, M, c, 'kurtarkorner'); return korner(M, c); } soz(b, M, o, kal === 2 ? 'cikkapat' : 'kurtar'); return kaleden(M, o);
  }
  if (r() < (M.diz[o] === 3 || M.tarz[o] === 1 ? 0.12 : 0.05)) { soz(b, M, o, 'cizgi'); return korner(M, c); }
  gol(b, M, c, `g${v}`);
}
function acikCoz(b, M, c, v, s) {
  const o = 1 - c, A = M.Y[c], B = M.Y[o], P = M.P, [h, k] = P.yer, r = () => b.r(), x = () => r() * 100;
  if (v === 'uzak') {
    if (s === 'kayar' && x() < FAUL.uzak + faulEk(B)) return faul(b, M, c, true); const g = kisit((s === 'pres' ? 13 : s === 'alan' ? 4 : 10) + fark(M, c, v, s) * 0.6, 3, 45), z = x(); if (z < g) return gol(b, M, c, 'guzak'); if (r() < 0.02) { soz(b, M, c, 'el'); return koy(M, c, [2, 1], 'frikik'); }
    const ko = s === 'alan' ? 32 : s === 'pres' ? 20 : 15; if (z < g + ko) { soz(b, M, c, s === 'alan' ? 'blokkorner' : 'kurtarkorner'); return korner(M, c); } if (z < g + ko + 7) { soz(b, M, c, 'direk'); return koy(M, c, [2, 1], 'karambol'); } if (z < g + ko + 38) { soz(b, M, o, s === 'alan' ? 'blok' : 'kurtar'); return kaleden(M, o); } soz(b, M, c, 'aut'); return koy(M, o, [0, 1], 'degaj');
  }
  const fl = s === 'kayar' ? FAUL[v] + faulEk(B) + (M.hava === 1 ? 12 : 0) - (M.tarz[o] === 7 ? 6 : 0) : s === 'ayakta' ? 6 + faulEk(B) / 2 : 0; if (x() < fl) return faul(b, M, c, s === 'kayar');
  const ok = x() < oran(M, c, v, s); A.ilk = 0; const bon = A.bonus; A.bonus = 0;
  if (ok) switch (v) {
    case 'kisa': soz(b, M, c, 'kisa'); return koy(M, c, [Math.min(2, h + 1), h === 1 && k === 1 ? (r() < 0.5 ? 0 : 2) : k]);
    case 'duvar': soz(b, M, c, s === 'tuzak' ? 'tuzakdel' : s === 'pres' ? 'duvarpres' : 'duvar'); return koy(M, c, [2, 1], s === 'tuzak' ? 'bire' : 'yay');
    case 'kanat': soz(b, M, c, 'kanat'); koy(M, c, [2, k === 1 ? (r() < 0.5 ? 0 : 2) : k]); A.bonus = 2; return;
    case 'ara': soz(b, M, c, s === 'tuzak' ? 'tuzakdel' : 'ara'); return koy(M, c, [2, 1], 'bire');
    case 'calim': soz(b, M, c, s === 'tuzak' ? 'tuzakdel' : 'calim'); koy(M, c, [2, 1], s === 'tuzak' ? 'bire' : 'yay'); A.bonus = 2; return;
    case 'bek': { const y = k === 1 ? (r() < 0.5 ? 0 : 2) : k; soz(b, M, c, s === 'pres' ? 'bekpres' : 'bek'); return koy(M, c, [s === 'pres' ? 2 : 1, y]); }
    case 'uzun': soz(b, M, c, 'uzun'); { const y = r(); return y < 0.35 ? koy(M, c, [2, 1], 'hava') : y < 0.55 ? koy(M, c, [2, 1], 'yay') : koy(M, c, [2, r() < 0.5 ? 0 : 2]); }
    case 'don': soz(b, M, c, 'don'); A.kond = Math.min(100, A.kond + 5); A.bonus = 1; return koy(M, c, [0, 1]);
    case 'orta': if (r() < (M.hava === 1 ? 0.05 : 0.02)) return gol(b, M, c, 'gkendi'); soz(b, M, c, 'orta'); return koy(M, c, [2, 1], 'hava');
    case 'geri': soz(b, M, c, 'geri'); koy(M, c, [2, 1], 'yay'); A.bonus = 1; return;
    default: soz(b, M, c, 'ice'); koy(M, c, [2, 1], 'yay'); A.bonus = 1; return;
  }
  if (v === 'don') { if (r() < 0.55) { soz(b, M, o, 'geripas'); return korner(M, o); } soz(b, M, o, 'kalehata'); return koy(M, o, [2, 1], 'yay'); }
  if (v === 'ara' && s === 'tuzak' && r() < 0.87) { soz(b, M, o, 'ofsayt'); A.kiz = 1; if (r() < 0.25) { ayir(M, 1); if (r() < (A.lehte ? 0.6 : 0.3)) { A.lehte = 0; soz(b, M, c, 'varofsayt'); return koy(M, c, [2, 1], 'bire'); } } return koy(M, o, [0, 1]); }
  if (v === 'uzun') { if (r() < 0.35) { const y = r() < 0.5 ? c : o; soz(b, M, y, 'havada'); return koy(M, y, [1, 1]); } soz(b, M, o, 'stoper'); return koy(M, o, [0, 1]); }
  if (['kanat', 'orta', 'geri', 'ice'].includes(v) && s === 'kilit' && x() < 23) { soz(b, M, c, 'kanatkorner'); return korner(M, c); }
  if ((v === 'calim' || v === 'kanat') && x() < 28) { soz(b, M, c, 'tacoldu'); return koy(M, c, [h, k === 1 ? (r() < 0.5 ? 0 : 2) : k], 'tac'); }
  if (v === 'kisa' && s !== 'pres' && x() < 45) { soz(b, M, c, 'denge'); A.bonus = bon; return; }
  soz(b, M, o, v === 'orta' && s !== 'kilit' ? 'ortakes' : s); kayip(M, c, s === 'pres' && h === 1, s !== 'pres');
}
function coz(b, M) {
  const c = M.P.top, o = 1 - c, H = M.sec[c], K = M.sec[o], v = H.v, s = K.v, t = M.P.tur, A = M.Y[c], B = M.Y[o], r = () => b.r(), x = () => r() * 100; M.sec = [null, null];
  M.son = [c, v, s]; M.Y.forEach((y) => { if (y.konsa) y.konsa--; y.kiz = 0; y.zg = 0; }); const mini = t !== 'oyun', T = TEMPO[M.tempo];
  M.dk += M.devre > 2 ? (mini ? 1 : 5) : mini ? 1 + b.tam(2) : T[0] + b.tam(2);
  const yor = (Y, m, i) => { let n = mini && !['hava', 'yay', 'bire'].includes(t) ? 1 : m === 'don' ? 1 : mini ? 1 : YORAN.has(m) ? 5 : 3; if (n > 1 && M.tarz[i] === 7) n--; if (m === 'pres' && (M.tarz[i] === 4 || M.diz[i] === 4)) n++; if (M.tempo === 'hizli' && n > 1) n++; const e = Y.kond; Y.kond = Math.max(0, e - n); if (e >= 70 && Y.kond < 70 && !Y.yor) { Y.yor = 1; M.yorul[i] = 'yorgun'; } if (e >= 40 && Y.kond < 40 && Y.yor !== 2) { Y.yor = 2; M.yorul[i] = 'tukendi'; } }; yor(A, v, c); yor(B, s, o);
  if (t === 'oyun') acikCoz(b, M, c, v, s);
  else if (['hava', 'yay', 'bire'].includes(t)) {
    if (v === 'birak') { if (x() < (A.lehte ? 50 : 30)) { A.lehte = 0; penaltiVer(b, M, c, 'aldatti'); } else { soz(b, M, c, 'yakalandi'); kart(b, M, c, 2); kaleden(M, o); } }
    else if (v === 'calim') { const f = s === 'sonadam' ? 24 : 5; if (x() < f + faulEk(B)) { if (penaltiVer(b, M, c) && r() < 0.6) kart(b, M, o, 0, r() < 0.1); } else if (x() < kisit(58 + fark(M, c, v, s) - (s === 'sonadam' ? 25 : 0) - (K.y === 2 ? 12 : 0))) { soz(b, M, c, 'calim'); koy(M, c, [2, 1], 'bire'); A.bonus = Math.min(4, (A.bonus || 0) + 2); } else { soz(b, M, o, 'sonkes'); kaleden(M, o); } }
    else { sutCoz(b, M, c, v, H.y, s, K.y); A.bonus = 0; }
  } else if (t === 'frikik') {
    const i = ['zipla', 'yatan', 'hafif'].indexOf(s), p = kisit(FRIKIK[v][i] + fark(M, c, v, s) / 2);
    if (v === 'pasli') { if (x() < p) { soz(b, M, c, 'pasli'); koy(M, c, [2, 1], 'yay'); A.bonus = 1; } else { soz(b, M, o, 'paslikes'); kayip(M, c, i === 2); } }
    else if (x() >= p) { if (i === 2 && r() < 0.6) { soz(b, M, o, 'barajkontra'); koy(M, o, [1, 1]); B.bonus = 2; } else if (r() < 0.4) { soz(b, M, c, 'barajkorner'); korner(M, c); } else { soz(b, M, o, 'baraj'); kaleden(M, o); } }
    else { const z = x(), g = kisit(38 + fark(M, c, v, s) / 2 + (i === 0 ? 5 : 0) - (v === 'ust' && M.hava === 2 ? 8 : 0), 10, 70); if (z < g) gol(b, M, c, v === 'alt' && i === 0 ? 'galt' : 'gfrikik'); else if (z < g + 18) { soz(b, M, c, 'kurtarkorner'); korner(M, c); } else if (z < g + 24) { soz(b, M, c, 'direk'); koy(M, c, [2, 1], 'karambol'); } else if (z < g + 42) { soz(b, M, o, 'kurtar'); kaleden(M, o); } else { soz(b, M, c, 'aut'); koy(M, o, [0, 1], 'degaj'); } }
  } else if (t === 'korner') {
    const i = ['onk', 'arkak', 'yumruk', 'alans'].indexOf(s), p = kisit(KORNER[v][i] + fark(M, c, v, s) / 2 + (A.ileri ? 16 : 0)), il = A.ileri; A.ileri = 0;
    if (v === 'kisak') { if (x() < p) { soz(b, M, c, 'kisak'); koy(M, c, [2, r() < 0.5 ? 0 : 2]); } else { soz(b, M, o, 'kilit'); kayip(M, c); } }
    else if (x() < p) { const z = x(), g = 36 + (il ? 10 : 0); if (z < g) gol(b, M, c, 'gkorner'); else if (z < g + 10) { soz(b, M, c, 'direk'); koy(M, c, [2, 1], 'karambol'); } else if (z < g + 22) { soz(b, M, c, 'kurtarkorner'); korner(M, c); } else if (z < g + 40) { soz(b, M, o, 'kurtar'); kaleden(M, o); } else { soz(b, M, c, 'aut'); koy(M, o, [0, 1], 'degaj'); } }
    else if (il && r() < 0.5) gol(b, M, o, 'gbos'); else { soz(b, M, o, i === 2 ? 'yumruk' : 'kornerkes'); koy(M, o, r() < 0.5 ? [0, 1] : [1, 1]); }
  } else if (t === 'penalti') { const n = penVur(b, M, c, v, s); if (n === 'gol') { M.skor[c]++; skorSoz(b, M, c); santra(M, o); } else if (n === 'kurtar' && r() < 0.3) koy(M, c, [2, 1], 'karambol'); else kaleden(M, o); }
  else if (t === 'karambol') { const p = kisit(KARAMBOL[v][s === 'uzaklas' ? 0 : 1] + fark(M, c, v, s) / 2); if (x() < p) gol(b, M, c, 'gkarambol'); else { soz(b, M, o, s); if (s === 'uzaklas' && r() < 0.3) koy(M, c, [1, 1]); else kaleden(M, o); } }
  else if (t === 'degaj') {
    const p = kisit(DEGAJ[v][s === 'pres' ? 0 : s === 'ayakta' ? 1 : 2] + fark(M, c, v, s) - (v === 'duzun' && M.hava === 2 ? 12 : 0));
    if (x() < p) { soz(b, M, c, v); koy(M, c, [1, 1]); if (v === 'dhizli') A.bonus = 1; } else if (v === 'duzun') { soz(b, M, o, 'duzunkes'); koy(M, o, [1, 1]); } else { soz(b, M, o, 'dkisakes'); koy(M, o, [2, 1], v === 'dkisa' ? 'yay' : 'oyun'); if (v !== 'dkisa') koy(M, o, [1, 1]); }
  } else { // taç
    const [h, k] = M.P.yer, p = kisit(TAC[v][s === 'pres' ? 0 : s === 'ayakta' ? 1 : 2] + fark(M, c, v, s)); if (x() >= p) { soz(b, M, o, 'tackes'); M.P.tur = 'oyun'; kayip(M, c); }
    else { soz(b, M, c, v); if (v === 'tkisa') koy(M, c, [h, k]); else if (v === 'tuzun') (h ? koy(M, c, [2, 1], 'hava') : koy(M, c, [1, 1])); else { koy(M, c, [Math.min(2, h + 1), k]); A.bonus = 1; } }
  }
  M.yorul.forEach((y, i) => { if (y) duyur(b, M, i, SOZ[y][0], null, null, SOZ[y][3]); }); M.yorul = [null, null];
  if (M.hukmen) return macBitti(b, M); saat(b, M);
}
// Penaltı vuruşu: 'gol', 'kurtar' ya da 'aut'
function penVur(b, M, c, v, s) {
  const o = 1 - c, X = PENALTI[v], kal = ['soly', 'sagy', 'kal'].indexOf(s), x = () => b.r() * 100; if (x() < X[0] + (yorgunluk(M.Y[c]) ? 3 : 0)) { soz(b, M, c, 'penaut', true); return 'aut'; }
  if (x() < X[1 + kal] - (M.Y[o].kaleci || 0) * 6) { soz(b, M, o, v === 'panenka' ? 'panenkatut' : 'penkurtar', true); return 'kurtar'; } if (v === 'panenka') M.Y[o].konsa = 2; soz(b, M, c, v === 'panenka' ? 'gpanenka' : v === 'ortaya' ? 'gorta' : 'gpen', true); return 'gol';
}

// ---- saat, devre, uzatma, penaltılar
const dakika = (M) => { const s = SINIR[M.devre]; return M.dk > s ? `${s}+${M.dk - s}` : String(M.dk); };
function saat(b, M) {
  const s = SINIR[M.devre]; if (M.dk >= s && !M.ek) { M.ek = Math.max(1, Math.min(5, Math.round(M.ekSay))); M.ekSay = 0; if (M.dk < s + M.ek) ikisine(b, M, `Hakem ${M.ek} dakika uzatma gösterdi`, 'xd13'); }
  if (M.dk >= 75 && !M.itti && M.devre === 2 && Math.abs(M.skor[0] - M.skor[1]) === 1) { M.itti = 1; soz(b, M, M.skor[0] < M.skor[1] ? 0 : 1, 'itis'); }
  if (!(M.dk >= s + (M.ek || 0) && acik(M))) return; const [p, q] = M.skor;
  if (M.devre === 1) { ikisine(b, M, `İlk yarı bitti. ${durumSoz(b, M)}`, 'xd14'); return ara(M, 8); }
  if (M.devre === 2) { if (p !== q || !M.uzat) return macBitti(b, M); ikisine(b, M, 'Doksan dakika berabere bitti, uzatmaya gidiliyor', 'xd14', true); return ara(M, 8); }
  if (M.devre === 3) { ikisine(b, M, 'Uzatmanın ilk yarısı bitti', 'xd14'); return ara(M, 4); }
  if (p !== q) return macBitti(b, M); ikisine(b, M, 'Uzatmalar da eşit bitti, seri penaltılara geçiliyor', 'xd15', true); M.faz = 'pen'; M.pen = { g: [0, 0], n: [0, 0], ilk: b.tam(2) }; koy(M, M.pen.ilk, [2, 1], 'penalti');
}
const durumSoz = (b, M) => `${ekip(b, M, 0)}, ${M.skor[0]} gol. ${ekip(b, M, 1)}, ${M.skor[1]} gol`;
function ara(M, n) { M.faz = 'devre'; M.sec = [null, null]; M.dk = SINIR[M.devre]; M.ek = 0; M.ekSay = 0; M.Y.forEach((y) => { y.kond = Math.min(100, y.kond + n); y.bonus = 0; y.kiz = 0; }); }
function devreBasla(b, M) { M.devre++; M.faz = 'oyun'; M.sec = [null, null]; const c = M.devre === 3 ? b.tam(2) : 1 - (M.basla ?? 0); M.basla = c; santra(M, c); ikisine(b, M, `${ekip(b, M, c)} santrayı yaptı`, 'xd00'); }
function penCoz(b, M) {
  const c = M.P.top, o = 1 - c, H = M.sec[c].v, K = M.sec[o].v, n = M.pen; M.sec = [null, null]; const y = penVur(b, M, c, H, K); n.n[c]++; if (y === 'gol') n.g[c]++; M.Y.forEach((q) => { q.konsa = 0; });
  duyur(b, M, c, `Penaltılar: sen ${n.g[c]}, rakip ${n.g[o]}`, `Penaltılar: sen ${n.g[o]}, rakip ${n.g[c]}`, `Penaltılar ${n.g[0]}, ${n.g[1]}`, undefined, true);
  const kal = (i) => Math.max(0, 5 - n.n[i]), bitti = n.n[0] >= 5 && n.n[1] >= 5 ? n.n[0] === n.n[1] && n.g[0] !== n.g[1] : n.g[0] > n.g[1] + kal(1) || n.g[1] > n.g[0] + kal(0); if (bitti) return macBitti(b, M); koy(M, o, [2, 1], 'penalti');
}

// ---- maçın ve kupanın akışı
const YENI = () => ({ kond: 100, g: [0, 0, 0], sari: [0, 0, 0], say: 0, kir: 0, deg: 3, dizh: 1, sak: 0, kaleci: 0, bonus: 0, ilk: 0, konsa: 0, kiz: 0, lehte: 0, zaman: 0, zg: 0, ileri: 0, eksik: 0 });
function macKur(b, a, tur) { const d = b.d, h = { karisik: b.tam(3), acik: 0, yagmur: 1, ruzgar: 2 }[b.ayar.hava] ?? 0; return { a, tur, faz: 'kur', skor: [0, 0], dk: 0, devre: 1, ek: 0, ekSay: 0, hava: h, tempo: TEMPO[b.ayar.tempo] ? b.ayar.tempo : 'orta', uzat: d.kupa > 0 || b.ayar.uzatma === 'var', P: { top: 0, yer: [1, 1], tur: 'oyun' }, sec: [null, null], Y: [YENI(), YENI()], renk: [0, 1], diz: [0, 0], tarz: [0, 0], yorul: [null, null], pen: null, itti: 0 }; }
function kurBitti(b, M) {
  const d = b.d; if (M.a.some((k) => d.T[k].asama < 3)) return; const [x, y] = M.a.map((k) => d.T[k]); M.renk = [x.renk, y.renk === x.renk ? (x.renk === 4 ? 3 : 4) : y.renk]; M.diz = [x.diz, y.diz]; M.tarz = [x.tarz, y.tarz]; M.Y.forEach((q, i) => { q.eksik = d.T[M.a[i]].ceza ? 1 : 0; });
  M.faz = 'yazi'; M.a.forEach((q) => { d.hn[q]++; }); const kr = M.a.indexOf(0); M.arayan = b.ayar.yazi === 'kuran' && kr >= 0 ? kr : b.ayar.yazi === 'rakip' && kr >= 0 ? 1 - kr : b.tam(2);
  duyur(b, M, 0, `${ekip(b, M, 1)} karşında. ${HAVA[M.hava]}`, `${ekip(b, M, 0)} karşında. ${HAVA[M.hava]}`, `${b.ad(M.a[0])} ile ${b.ad(M.a[1])} sahada. ${HAVA[M.hava]}`, 'xd16');
}
function macBitti(b, M) {
  const d = b.d, [p, q] = M.skor, w = M.pen ? (M.pen.g[0] > M.pen.g[1] ? 0 : 1) : p > q ? 0 : q > p ? 1 : -1; M.faz = 'bitti'; M.w = w; d.sonMac = M;
  if (!M.hukmen) ikisine(b, M, `Bitiş düdüğü çaldı. ${durumSoz(b, M)}${M.pen ? `. Penaltılar ${M.pen.g.join(', ')}` : ''}`, 'xd15', true);
  if (!d.kupa) return void b.bitir([p, q], { birim: 'gol', ...(M.pen || M.hukmen ? { guc: [w === 0 ? 1 : 0, w === 1 ? 1 : 0] } : {}), ...(M.pen ? { notlar: M.skor.map((x, i) => `${x} gol, penaltılarda ${M.pen.g[i]}`) } : {}) });
  const yen = M.a[1 - w], kaz = M.a[w]; d.T[yen].elendi = 1; d.s[yen].elendi = 1; d.T[kaz].tur++; d.T[kaz].ceza = M.Y[w].kir > 0; d.T.forEach((_, k) => { d.T[k].gol += M.a.includes(k) ? M.skor[taraf(M, k)] : 0; });
  if (M.tur === d.sonTur) return kupaBitti(b, kaz); duyur(b, M, w, `${TUR(d, M.tur + 1)} biletini aldın`, 'Kupadan elendin', `${b.ad(kaz)} tur atladı`, 'xt02', 2);
  const tur = d.fikstur[M.tur]; tur[Math.floor(M.no / 2)][M.no % 2] = kaz; const y = tur[Math.floor(M.no / 2)]; if (y[0] !== undefined && y[1] !== undefined && y[0] !== null && y[1] !== null) { const N = macKur(b, [...y], M.tur + 1); N.no = Math.floor(M.no / 2); d.maclar.push(N); kurBitti(b, N); }
  d.maclar = d.maclar.filter((x) => x.faz !== 'bitti');
}
const TUR = (d, t) => ({ 0: 'Final', 1: 'Yarı final', 2: 'Çeyrek final' })[d.sonTur - t];
function kupaBitti(b, k) { const d = b.d, not = (t) => (t.tur > d.sonTur ? 'şampiyon' : { 0: 'finalde elendi', 1: 'yarı finalde elendi', 2: 'çeyrek finalde elendi' }[d.sonTur - t.tur]); b.yaz(`Kupayı ${b.ad(k)} kaldırdı.`, 'xt01'); b.bitir(d.T.map((t) => t.tur), { birim: 'tur', guc: d.T.map((t) => t.tur), notlar: d.T.map(not) }); }

// ---- hamleler
function hucum(M) {
  const { yer: [h, k], tur } = M.P; if (tur === 'hava') return ['kafa', 'vole', 'rov']; if (tur === 'yay') return ['trivela', 'sert', 'plase', 'calim']; if (tur === 'bire') return ['yerden', 'plase', 'asir', 'topuk', 'calim', 'birak'];
  if (tur === 'frikik') return ['ust', 'alt', 'yan', 'pasli']; if (tur === 'korner') return ['on', 'arka', 'nokta', 'kisak']; if (tur === 'penalti') return ['solust', 'sagust', 'solalt', 'sagalt', 'ortaya', 'panenka']; if (tur === 'karambol') return ['tamam', 'kvole']; if (tur === 'degaj') return ['dkisa', 'duzun', 'dhizli']; if (tur === 'tac') return ['tkisa', 'tuzun', 'thizli'];
  return h === 0 ? ['kisa', 'bek', 'uzun', 'don'] : h === 1 ? ['kisa', 'duvar', 'kanat', 'ara', 'calim', 'uzak'] : k === 1 ? ['trivela', 'sert', 'plase', 'calim'] : ['orta', 'geri', 'ice'];
}
function savunma(M) {
  const { yer: [h], tur } = M.P; if (tur === 'hava') return ['hmark', 'blok']; if (tur === 'yay') return ['blok', 'aci', 'sonadam']; if (tur === 'bire') return ['blok', 'aci', 'sonadam']; if (tur === 'frikik') return ['zipla', 'yatan', 'hafif']; if (tur === 'korner') return ['onk', 'arkak', 'yumruk', 'alans'];
  if (tur === 'penalti') return ['soly', 'kal', 'sagy']; if (tur === 'karambol') return ['uzaklas', 'ustune']; if (tur === 'degaj' || tur === 'tac') return ['pres', 'ayakta', 'alan']; return h === 0 ? ['pres', 'kilit', 'ayakta', 'alan'] : h === 1 ? SAV : ['kilit', 'ayakta', 'kayar', 'alan'];
}
const kutu = (M) => ['hava', 'yay', 'bire'].includes(M.P.tur), secenek = (M, c) => (M.P.top === c ? hucum(M).flatMap((v) => (KOSELI.has(v) ? [0, 1].map((y) => ({ k: 'h', v, y })) : [{ k: 'h', v }])) : savunma(M).flatMap((v) => (kutu(M) ? [0, 1, 2, 3].map((y) => ({ k: 'h', v, y })) : [{ k: 'h', v }])));
const durdu = (M) => M.faz === 'devre' || ['frikik', 'korner', 'penalti', 'degaj', 'tac'].includes(M.P.tur);
function yonet(M, c) {
  const Y = M.Y[c], l = []; if (M.faz === 'pen') return l; if (Y.deg && durdu(M)) l.push(...[0, 1, 2].map((v) => ({ k: 'degis', v }))); if (Y.dizh && (M.faz === 'devre' || M.dk >= 60)) DIZ.forEach((_, v) => { if (v !== M.diz[c]) l.push({ k: 'dizdeg', v }); });
  if (M.faz === 'oyun') { if (M.dk >= 70 && M.skor[c] > M.skor[1 - c] && M.P.top === c && acik(M) && Y.zaman < 3 && !Y.zg) l.push({ k: 'zaman' }); if (Y.kiz) l.push({ k: 'itiraz' }); if (M.P.tur === 'korner' && M.P.top === c && M.dk >= 88 && M.skor[c] < M.skor[1 - c] && !Y.ileri) l.push({ k: 'ileri' }); } return l;
}
function hamleler(d, k) {
  const M = macim(d, k); if (!M) return []; const c = taraf(M, k); if (!bekler(d, M, c)) return []; const T = d.T[k];
  if (M.faz === 'kur') return T.asama === 0 ? RENK.map((_, v) => ({ k: 'renk', v })) : T.asama === 1 ? DIZ.map((_, v) => ({ k: 'diz', v })) : TARZ.map((_, v) => ({ k: 'tarz', v })); if (M.faz === 'yazi') return ['yazi', 'tura'].map((v) => ({ k: 'yazi', v }));
  if (M.faz === 'devre') return [{ k: 'basla' }, ...yonet(M, c)]; return [...secenek(M, c), ...yonet(M, c)];
}
function oyna(b, k, h) {
  const d = b.d, M = macim(d, k), c = taraf(M, k), T = d.T[k], Y = M.Y[c]; d.hn[k]++;
  switch (h.k) {
    case 'renk': T.renk = h.v; T.asama = 1; break; case 'diz': T.diz = h.v; T.asama = 2; break; case 'tarz': T.tarz = h.v; T.asama = 3; kurBitti(b, M); break;
    case 'yazi': { const y = b.r() < 0.5 ? 'yazi' : 'tura', w = y === h.v ? c : 1 - c, ad = { yazi: 'Hakem parayı attı, yazı geldi', tura: 'Hakem parayı attı, tura geldi' }; ikisine(b, M, `${ad[y]}. ${ekip(b, M, w)} başlıyor`, 'xd17'); ikisine(b, M, 'Maç başladı', 'xd00'); M.faz = 'oyun'; d.hn[M.a[1 - c]]++; M.basla = w; santra(M, w); break; }
    case 'degis': Y.deg--; Y.g[h.v] += 2; Y.kond = Math.min(100, Y.kond + 20); ayir(M, 0.5); soz(b, M, c, 'degis'); break;
    case 'dizdeg': Y.dizh = 0; M.diz[c] = h.v; duyur(b, M, c, `Takımın ${DIZ[h.v][0]} düzenine geçti`, `Rakip ${DIZ[h.v][0]} düzenine geçti`, `${b.ad(k)} ${DIZ[h.v][0]} düzenine geçti`, 'xd12'); break;
    case 'zaman': Y.zaman++; Y.zg = 1; if (M.dk >= SINIR[M.devre]) M.ek = Math.min(7, (M.ek || 0) + 1); else M.dk = Math.min(SINIR[M.devre], M.dk + 3); soz(b, M, c, 'zaman'); if (b.r() < 0.5) kart(b, M, c, b.tam(3)); if (M.hukmen) return void (macBitti(b, M), sirala(d)); break;
    case 'itiraz': Y.kiz = 0; if (b.r() < 0.5) { soz(b, M, c, 'itirazkart'); kart(b, M, c, 1); if (M.hukmen) return void (macBitti(b, M), sirala(d)); } else { Y.lehte = 1; soz(b, M, c, 'itirazlehte'); } break;
    case 'ileri': Y.ileri = 1; soz(b, M, c, 'ileri'); break;
    default: M.sec[c] = h; if (M.sec[0] && M.sec[1]) { M.a.forEach((q) => { d.hn[q]++; }); if (M.faz === 'devre') devreBasla(b, M); else if (M.faz === 'pen') penCoz(b, M); else coz(b, M); }
  }
  if (b.m.durum !== 'bitti') sirala(d);
}

// ---- bilgisayar: iki tarafın bütün seçeneklerini karşılıklı değerlendirir, karışık strateji oynar (hep aynı hamleyi yapan bot okunur)
const DEG = { oyun: [0.1, 0.18, 0.24], hava: 0.3, yay: 0.3, bire: 0.34, korner: 0.2, frikik: 0.26, penalti: 0.68, karambol: 0.36 };
function beklenen(M, c, h, s) { // hücumun golle ölçülen beklentisi
  const v = h.v, t = M.P.tur, S = s.v, B = M.Y[1 - c], [ha, ko] = M.P.yer, y = (p, iyi, kot) => (p / 100) * iyi - (1 - p / 100) * kot, kay = ha === 0 ? (S === 'pres' ? 0.22 : 0.12) : ha === 1 ? (S === 'pres' ? 0.16 : 0.12) : 0.07;
  if (t === 'oyun') { if (v === 'uzak') { const g = kisit((S === 'pres' ? 13 : S === 'alan' ? 4 : 10) + fark(M, c, v, S) * 0.6, 3, 45) / 100; return g + (S === 'alan' ? 0.32 : 0.18) * DEG.korner - 0.06; } const p = oran(M, c, v, S), f = S === 'kayar' ? (FAUL[v] + faulEk(B)) / 100 : 0, son = { kisa: DEG.oyun[Math.min(2, ha + 1)], duvar: S === 'tuzak' ? DEG.bire : DEG.yay, kanat: DEG.oyun[2] + 0.04, ara: DEG.bire, calim: S === 'tuzak' ? DEG.bire + 0.05 : DEG.yay + 0.05, bek: S === 'pres' ? DEG.oyun[2] : DEG.oyun[1], uzun: 0.24, don: (M.Y[c].kond < 72 ? 0.12 : 0.06), orta: DEG.hava, geri: DEG.yay + 0.02, ice: DEG.yay + 0.02 }[v]; return f * (ha ? DEG.frikik : 0.12) + (1 - f) * y(p, son, v === 'uzun' ? 0.09 : v === 'ara' && S === 'tuzak' ? 0.08 : kay) - (YORAN.has(v) ? 0.006 : 0) + (YORAN.has(S) ? 0.006 : 0); }
  if (kutu(M)) { if (v === 'birak') return 0.2; const pn = S === 'sonadam' ? 0.22 * 0.62 : 0, gc = S === 'sonadam' ? 0.4 : 1; if (v === 'calim') return pn + y(58 + fark(M, c, v, S) - (S === 'sonadam' ? 25 : 0) - (s.y === 2 ? 12 : 0), DEG.bire + 0.1, 0) * (pn ? 0.7 : 1); if (v === 'topuk') return pn + gc * (S === 'aci' ? 0.3 : 0.75) * 0.62; const [p, q] = sut(M, c, v, h.y, S, s.y); return pn + gc * (p * (1 - q) + p * q * 0.05); }
  if (t === 'frikik') { const p = FRIKIK[v][['zipla', 'yatan', 'hafif'].indexOf(S)] / 100; return v === 'pasli' ? p * DEG.yay : p * 0.42; } if (t === 'korner') return (KORNER[v][['onk', 'arkak', 'yumruk', 'alans'].indexOf(S)] / 100) * (v === 'kisak' ? DEG.oyun[2] : 0.42);
  if (t === 'penalti') { const X = PENALTI[v]; return (1 - X[0] / 100) * (1 - X[1 + ['soly', 'sagy', 'kal'].indexOf(S)] / 100); } if (t === 'karambol') return KARAMBOL[v][S === 'uzaklas' ? 0 : 1] / 100; const i = S === 'pres' ? 0 : S === 'ayakta' ? 1 : 2; if (t === 'degaj') return y(DEGAJ[v][i], v === 'dhizli' ? 0.14 : 0.12, v === 'dkisa' ? 0.27 : 0.12); return y(TAC[v][i], v === 'tuzun' ? (ha ? DEG.hava : 0.12) : v === 'thizli' ? DEG.oyun[Math.min(2, ha + 1)] : DEG.oyun[ha], kay);
}
function karisik(M, c) {
  const top = M.P.top, X = secenek(M, top), S = secenek(M, 1 - top), D = X.map((h) => S.map((s) => beklenen(M, top, h, s))), esit = (n) => Array(n).fill(1 / n), yum = (l, i) => { const e = Math.max(...l), w = l.map((x) => Math.exp((x - e) / i)), t = w.reduce((x, y) => x + y, 0); return w.map((x) => x / t); };
  let a = esit(X.length), e = esit(S.length); const kat = kutu(M) || M.P.tur === 'penalti' ? 0.07 : 0.03; // yumuşak en iyi cevap: iyi hamle daha sık, öbürleri de ara sıra
  for (let n = 0; n < 60; n++) { const ya = yum(D.map((l) => l.reduce((t, x, j) => t + x * e[j], 0)), kat), ye = yum(S.map((_, j) => -D.reduce((t, l, i) => t + l[j] * a[i], 0)), kat); a = a.map((x, i) => x * 0.8 + ya[i] * 0.2); e = e.map((x, i) => x * 0.8 + ye[i] * 0.2); }
  return c === top ? [X, a] : [S, e];
}
function bot(b, k, z) {
  const d = b.d, M = macim(d, k), c = taraf(M, k), T = d.T[k], Y = M.Y[c], l = hamleler(d, k); if (M.faz === 'kur' && T.asama === 0) { const o = d.T[M.a[1 - c]]; return b.sec(l.filter((h) => h.v !== o.renk)); } if (M.faz === 'kur' || M.faz === 'yazi') return b.sec(l);
  const fark_ = M.skor[c] - M.skor[1 - c], var_ = (n) => l.filter((h) => h.k === n), deg = var_('degis'); if (deg.length && Y.kond < (M.dk > 70 ? 78 : 66) && z > 0) { const i = fark_ < 0 ? 2 : fark_ > 0 ? 0 : b.sec([0, 1, 2]); const kotu = Y.g.indexOf(Math.min(...Y.g)); return deg.find((h) => h.v === (Y.g[kotu] < 0 ? kotu : i)); }
  if (M.faz === 'devre') { const dz = var_('dizdeg'); if (z === 2 && dz.length && fark_ < 0 && b.r() < 0.5) { const en = [2, 2, 1, 4, 0][M.diz[1 - c]], h = dz.find((x) => x.v === en); if (h) return h; } return { k: 'basla' }; }
  if (var_('ileri').length && z > 0) return { k: 'ileri' }; if (var_('zaman').length && b.r() < [0.1, 0.25, 0.3][z] && Y.sari.every((x) => !x)) return { k: 'zaman' }; if (var_('itiraz').length && b.r() < 0.05) return { k: 'itiraz' };
  const [H, w] = karisik(M, c), top = w.reduce((x, y) => x + y, 0), e = [0.55, 0.22, 0.04][z]; if (b.r() < e) return b.sec(H); let r = b.r() * top, i = 0; while (r > w[i] && i < H.length - 1) { r -= w[i]; i++; } return H[i];
}

// ---- ekran
const imza = (n) => (n > 0 ? `${n} güçlü` : n < 0 ? `${-n} zayıf` : 'dengede');
function satirlar(b, M, c, ben) {
  const Y = M.Y[c], l = [['Forma', RENK[M.renk[c]][0]], ['Diziliş', DIZ[M.diz[c]][0]], ['Oyun tarzı', TARZ[M.tarz[c]][0]], ['Kondisyon', `${Y.kond}${Y.kond < 40 ? ', tükendi' : Y.kond < 70 ? ', yorgun' : ''}`], ['Kartlar', `${Y.say} sarı, ${Y.kir} kırmızı`], ...(ben ? HAT.map((x, i) => [x, `${imza(Y.g[i])}${Y.sari[i] ? ', sarı kartı var' : ''}`]) : []), ['Değişiklik hakkı', String(Y.deg)]]; return l.map(([e, deger], i) => ({ id: i, e, deger }));
}
function gorunum(b, k) {
  const d = b.d, n = b.n, bos = { durum: '', oyuncular: d.T ? d.T.map(() => '') : [], bolgeler: [], eylemler: [] }; if (!d.maclar) return bos; const bitti = b.m.durum === 'bitti', benimMac = macim(d, k), M = benimMac || d.maclar[d.maclar.length - 1] || d.sonMac; if (!M) return bos;
  const c = benimMac ? taraf(M, k) : -1, T = d.T[k], P = M.P, ben = c >= 0, l = ben && !bitti ? hamleler(d, k) : [], sec = l.length > 0, basladi = !['kur', 'yazi'].includes(M.faz), topB = P.top === c, rakip = ben ? b.ad(M.a[1 - c]) : '';
  const sayi = (i) => { const m = d.maclar.find((x) => x.a.includes(i)) || (bitti ? d.sonMac : null); return m && ['oyun', 'devre', 'pen', 'bitti'].includes(m.faz) ? [m, taraf(m, i)] : null; };
  const oyuncular = d.T.map((t, i) => { const y = sayi(i); if (t.elendi) return 'elenen'; if (!y || y[1] < 0) return d.kupa && t.tur > 1 ? 'sırasını bekleyen' : 'hazırlıkta'; const [m, q] = y; return `${m.skor[q]} gol, kondisyon ${m.Y[q].kond}${m.Y[q].say || m.Y[q].kir ? `, ${m.Y[q].say} sarı${m.Y[q].kir ? `, ${m.Y[q].kir} kırmızı` : ''}` : ''}`; });
  const skor = ben ? `Sen ${M.skor[c]}, ${rakip} ${M.skor[1 - c]}` : `${b.ad(M.a[0])} ${M.skor[0]}, ${b.ad(M.a[1])} ${M.skor[1]}`, zaman = M.faz === 'pen' ? 'Seri penaltılar' : `${dakika(M)}. dakika`, yerSoz = !ben ? '' : P.tur !== 'oyun' ? POZ[P.tur][topB ? 0 : 1] : topB ? `Top sende, ${BIZDE[P.yer[0]][P.yer[1]]}` : `Top rakipte, ${ONDA[P.yer[0]][P.yer[1]]}`;
  let durum; if (bitti) durum = 'Maç bitti'; else if (!ben) durum = T && T.elendi ? `Elendin. ${TUR(d, M.tur)} sürüyor` : `${TUR(d, T ? T.tur : 1)} rakibini bekliyorsun`; else if (M.faz === 'kur') durum = !sec ? 'Hazırsın' : ['Formanı seç', 'Dizilişini seç', 'Oyun tarzını seç'][T.asama]; else if (M.faz === 'yazi') durum = sec ? 'Yazı mı, tura mı?' : 'Yazı turayı o seçiyor';
  else if (M.faz === 'devre') durum = `${M.devre === 1 ? 'Devre arası' : 'Uzatma arası'}. ${skor}. Kondisyonun ${M.Y[c].kond}${sec ? '' : '. Hazırsın'}`; else durum = `${d.kupa ? `${skor}. ` : ''}${zaman}. ${sec ? yerSoz : `Seçimin ${sozAd(M.sec[c])}`}`;
  const bol = [], eyl = []; const Kt = (v) => ({ e: HAMLE[v][0], deger: HAMLE[v][1] });
  if (basladi) bol.push({ ad: 'Saha', no: 'saha', tur: 'saha', renk: M.renk.map((x) => RENK[x].slice(2)), skor: M.skor, top: P.top, yer: P.yer, poz: P.tur, hava: M.hava, ben: Math.max(0, c), diz: M.diz, dk: M.faz === 'pen' ? `P ${M.pen.g.join('-')}` : dakika(M), kart: M.Y.map((y) => [y.say, y.kir]) });
  if (ben && !bitti) {
    let og = []; if (sec) {
      if (M.faz === 'kur') og = T.asama === 0 ? RENK.map((x, v) => ({ id: `r${v}`, e: x[0], h: { k: 'renk', v } })) : (T.asama === 1 ? DIZ : TARZ).map((x, v) => ({ id: `s${T.asama}${v}`, e: x[0], deger: x[1], h: l[v] }));
      else if (M.faz === 'yazi') og = [{ id: 'yazi', e: 'Yazı', h: l[0] }, { id: 'tura', e: 'Tura', h: l[1] }];
      else if (M.faz !== 'devre') og = (topB ? hucum(M) : savunma(M)).map((v) => ({ id: v, ...Kt(v), ...(topB && KOSELI.has(v) ? { secenek: [0, 1].map((y) => ({ e: KOSE[y], h: { k: 'h', v, y } })), soru: 'Hangi köşeye?' } : !topB && kutu(M) ? { secenek: KALECI.map((e, y) => ({ e, h: { k: 'h', v, y } })), soru: 'Kalecin ne yapsın?' } : { h: { k: 'h', v } }) }));
    } else if (basladi && M.faz !== 'devre' && M.sec[c]) og = [{ id: 'secili', e: `Seçildi, ${HAMLE[M.sec[c].v][0]}`, deger: HAMLE[M.sec[c].v][1] }];
    const yn = yonet(M, c), Y = M.Y[c], al = (x) => (sec ? yn.filter((h) => h.k === x) : []), sat = (id, e, deger, o, soru) => ({ id, e: sec && !o.length ? `Oynanmaz, ${e}` : e, deger, ...(o.length === 1 && !soru ? { h: o[0].h } : o.length ? { secenek: o, soru } : {}) });
    const Y1 = [sat('degis', 'Oyuncu değiştir', `${Y.deg} hakkın var. 20 kondisyon ve seçtiğin hatta 2 güç`, al('degis').map((h) => ({ e: HAT[h.v], h })), 'Hangi hatta?'), sat('dizdeg', 'Dizilişi değiştir', Y.dizh ? 'Maçta bir kez, devrede ya da 60. dakikadan sonra' : 'Hakkını kullandın', al('dizdeg').map((h) => ({ e: `${DIZ[h.v][0]}. ${DIZ[h.v][1]}`, h })), 'Yeni diziliş')];
    if (M.faz === 'devre') { og = sec ? Y1 : []; if (sec) eyl.push({ e: M.devre === 1 ? 'İkinci yarıya başla' : 'Uzatmaya başla', h: { k: 'basla' }, ana: true }); }
    if (al('ileri').length) og.push({ id: 'ileri', e: 'Kaleciyi İleri Çıkar', deger: 'Korner güçlenir, top kapılırsa kalen boş kalır', h: { k: 'ileri' } });
    bol.push({ ad: basladi ? 'Hamlen' : 'Seçimin', no: basladi ? 'el' : 'sec', tur: 'liste', el: true, ogeler: og });
    if (basladi) {
      bol.push({ ad: 'Takımın', no: 'takim', tur: 'liste', ogeler: satirlar(b, M, c, true) }, { ad: 'Yönetim', no: 'yonet', tur: 'liste', ogeler: [...Y1, sat('zaman', 'Zaman geçir', 'Öndeyken 70. dakikadan sonra. 3 dakika erir, yarı ihtimalle sarı kart', al('zaman').map((h) => ({ h }))), sat('itiraz', 'Hakeme itiraz et', 'Aleyhine karardan sonra. Yarı ihtimalle sarı kart, yarı ihtimalle sonraki sınır kararı sana yakın', al('itiraz').map((h) => ({ h })))] }, { ad: rakip, no: 'rakip', tur: 'liste', ogeler: satirlar(b, M, 1 - c) });
    }
  }
  if (basladi) bol.push({ ad: 'Maç', no: 'mac', tur: 'liste', ogeler: [{ id: 's', e: 'Skor', deger: skor }, { id: 'd', e: 'Süre', deger: zaman }, { id: 'h', e: 'Hava', deger: HAVA[M.hava] }, ...(d.kupa ? [{ id: 't', e: 'Tur', deger: TUR(d, M.tur) }] : []), ...(d.kupa ? d.maclar.filter((x) => x !== M).map((x, i) => ({ id: `m${i}`, e: `${b.ad(x.a[0])}, ${b.ad(x.a[1])}`, deger: `${x.skor[0]}, ${x.skor[1]}` })) : [])] });
  const son = b.m.olaylar.filter((x) => (x.ozel && x.ozel[k]) || x.m).slice(-5).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' '), oku = (c_) => satirlar(b, M, c_, c_ === c).map((x) => `${x.e} ${x.deger}`).join('. ');
  return { durum, kisa: durum, oyuncular, bolgeler: bol, eylemler: eyl, bilgi: basladi ? `${skor}. ${zaman}. ${HAVA[M.hava]}.` : '', basa: M.faz === 'kur' ? T && T.asama : M.faz === 'yazi' ? 9 : undefined, okumalar: basladi && ben ? [['Skor ve süre', `${skor}. ${zaman}`], ['Takımın', oku(c)], ['Rakibin', oku(1 - c)], ['Son olaylar', son || 'Henüz bir şey olmadı']] : undefined, sahne: HAVA[M.hava] === 'Yağmurlu' ? 'yagmur' : M.hava === 2 ? 'ruzgar' : undefined };
}
const sozAd = (h) => (h && h.v ? HAMLE[h.v][0] : 'hazır');

const A = (id, ad, v, l, goster) => ({ id, ad, v, secenekler: l, ...(goster ? { goster } : {}) });
export default {
  id: 'duduk', ad: 'Son Düdük', surum: 27, tur: 'zeka', ipucuYok: true, enAz: 2, enCok: 8, sayilar: [2, 4, 8], kisi: 2, sure: '10 dakika',
  ozet: 'Futbol. İki takım aynı anda, birbirini görmeden hamlesini seçer. 2 kişi maç, 4 ya da 8 kişi kupa oynar.',
  kurallar: [
    'Herkes formasını, dizilişini ve oyun tarzını seçer. Yazı turayı kazanan santrayı yapar.',
    'Her pozisyonda iki taraf da hamlesini gizlice seçer, ikisi de seçince hakem düdüğü çalar. Top sendeyse hücum, rakipteyse savunma hamlesi seçersin. Her hamlenin zayıf olduğu bir karşılık vardır.',
    'Açık oyunda bir pozisyon 4 ya da 5 dakika, şut ve duran top 1 ya da 2 dakika sürer. Hücum bitmeden devre bitmez.',
    'Şutta vuran köşeyi seçer. Savunan önce savunma hamlesini, sonra kalecisinin ne yapacağını seçer. Köşeler vuran oyuncuya göre söylenir.',
    'Takımın 100 kondisyonla başlar. Pres, çalım, duvar pası, bek bindirmesi ve kayarak müdahale 5, öteki hamleler 3 yorar. 70\'in altında ve 40\'ın altında isabet düşer. Devre arası 8 kazandırır.',
    'Üç oyuncu değişikliği hakkın var: devre arasında ve duran toplarda. Dizilişini maçta bir kez, devre arasında ya da 60. dakikadan sonra değiştirebilirsin.',
    'Aynı hatta ikinci sarı kart kırmızıdır. Kırmızı kart o hattı maç sonuna dek zayıflatır. Beşinci kırmızı kartta maç hükmen 3-0 biter.',
    'Öndeyken 70. dakikadan sonra zaman geçirebilirsin. 88. dakikadan sonra gerideysen kornerde kalecini ileri çıkarabilirsin. İkisi de risklidir.',
    'Yağmurda kayarak müdahale daha çok faul getirir, top kaleciden sekebilir. Rüzgarda trivela ve uzun toplar sapar.',
    'Kupada berabere biten maç uzatmaya, sonra seri penaltılara gider. Kırmızı kart gören takım sonraki turun ilk yarısına zayıf başlar.',
  ],
  cesitler: [['Dizilişler', DIZ.map(([a, m]) => `${a}: ${m}`).join('. ') + '.'], ['Oyun tarzları', TARZ.map(([a, m]) => `${a}: ${m}`).join('. ') + '.'], ['Hücum hamleleri', ['kisa', 'duvar', 'kanat', 'ara', 'calim', 'uzak', 'bek', 'uzun', 'don', 'orta', 'geri', 'ice'].map((v) => HAMLE[v].join(': ')).join('. ') + '.'], ['Savunma hamleleri', SAV.map((v) => HAMLE[v].join(': ')).join('. ') + '.'], ['Vuruşlar', ['kafa', 'vole', 'rov', 'trivela', 'sert', 'plase', 'yerden', 'asir', 'topuk'].map((v) => HAMLE[v].join(': ')).join('. ') + '.']],
  ayarlar: [
    A('tempo', 'Maç uzunluğu', 'orta', [['hizli', 'Kısa'], ['orta', 'Normal'], ['uzun', 'Uzun']]), A('hava', 'Hava', 'karisik', [['karisik', 'Karışık'], ['acik', 'Açık'], ['yagmur', 'Yağmurlu'], ['ruzgar', 'Rüzgarlı']]),
    A('uzatma', 'Berabere biterse', 'yok', [['yok', 'Berabere kalır'], ['var', 'Uzatma ve penaltılar']], (a, n) => !(n > 2)), A('yazi', 'Yazı turayı kim seçsin', 'karisik', [['karisik', 'Rastgele'], ['kuran', 'Masayı kuran'], ['rakip', 'Rakibi']]),
  ],
  kur(b) {
    const d = b.d, n = b.n; d.kupa = n > 2 ? n : 0; d.sonTur = n > 2 ? Math.log2(n) : 1; d.hn = Array(n).fill(0); d.s = Array.from({ length: n }, () => ({})); d.T = Array.from({ length: n }, () => ({ asama: 0, tur: 1, gol: 0 })); d.fikstur = {}; for (let t = 1, m = n / 4; m >= 1; t++, m /= 2) d.fikstur[t] = Array.from({ length: m }, () => [null, null]);
    const l = b.karistir(Array.from({ length: n }, (_, i) => i)); if (!d.kupa) l.sort((x, y) => x - y); d.maclar = []; for (let i = 0; i < n; i += 2) { const M = macKur(b, [l[i], l[i + 1]], 1); M.no = i / 2; d.maclar.push(M); }
    if (d.kupa) b.yaz(`${n} takımlı kupa başlıyor.`, 'xt00'); sirala(d);
  },
  eszaman: (d, k) => oynar(d, k), hamleler, oyna, bot, gorunum,
};
