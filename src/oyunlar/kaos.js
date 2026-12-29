// Kaos Düellosu: iki kişilik kart düellosu, 20 karakter, 400 kart. Tasarım Murat'ın şartnamesi (belgeler/KAOS-DUELLOSU.md), kartlar kaosveri.js.
// Şartnamede açık kalan yerlerde alınan kararlar: süresi yazılmayan diken kalıcıdır, "bu tur" diken rakibin turunu da kapsar; mana eksiltme en çok 3 birikir;
// kombo sayısına oynanan kartın kendisi de girer; tuzaklar yalnız rakibin turunda patlar; kaçınma ve diken yalnız kart ve kahraman gücüne işler, birim vuruşuna işlemez.
import { AILE, KAHRAMAN, TUR, anlat, birimAnlat, birimCoz, coz, gucAnlat, kart } from './kaosveri';
import { kopyaMasa } from './deneme';

const EL = 7, ZIRH = 25, YUK = 12, DIKEN = 6, YUVA = 2, TUR_SINIRI = 60, KARI = 10;
const oteki = (k) => 1 - k;
const anti = (t) => t[0] === 'A';
const buyuMu = (c) => !['B', 'U'].includes(kart(c).tur);
const SES = ['kiliccek', 'alevparla', 'yumrukvur', 'simsek', 'kalkanvur', 'agiradim', 'buzcatla', 'robotses', 'zehirkayna', 'kemikdagil', 'zehirkayna', 'kesik', 'buyuruzgar', 'yumrukvur', 'iksirac', 'saatkur', 'buyuruzgar', 'buyuruzgar', 'buyuruzgar', 'elektrikark'];
const BIRIM_SES = ['siyril', 'alevparla', 'kurtulu', 'simsek', 'agiradim', 'agiradim', 'buzcatla', 'robotses', 'zehirkayna', 'kemikdagil', 'robotses', 'siyril', 'buyuruzgar', 'agiradim', 'iksirac', 'saatkur', 'buyuruzgar', 'buyuruzgar', 'buyuruzgar', 'elektrikark'];

// ---- duyuru: kart işledikten sonra iki oyuncuda değişenleri tek cümlede söyler
const foto = (d) => d.s.map((s) => ({ can: s.can, zirh: s.zirh, zehir: s.zehir, yanma: s.yanma, kanama: s.kanama, sersem: s.sersem, sus: s.sus, vergi: s.vergi, kacin: s.kacin, diken: s.diken + s.dikenG, birim: s.birim.map((u) => [u.no, u.ad, u.can, u.ek]) }));
function fark(e, y) {
  const l = [], x = y.can - e.can, z = y.zirh - e.zirh; let ses = '';
  if (x < 0) { l.push(`${-x} can gitti, ${Math.max(0, y.can)} kaldı`); ses = z < 0 ? 'kalkanvur' : 'yumrukvur'; } else if (x > 0) { l.push(`${x} can geldi, ${y.can} oldu`); ses = 'sifacan'; }
  if (z) { l.push(y.zirh ? `zırh ${y.zirh}` : 'zırh bitti'); if (!ses) ses = z > 0 ? 'zirhgiy' : 'kalkanvur'; }
  for (const [a, ad] of [['zehir', 'zehir'], ['yanma', 'yanma'], ['kanama', 'kanama'], ['kacin', 'kaçınma'], ['diken', 'diken']]) if (y[a] !== e[a]) { l.push(y[a] ? `${ad} ${y[a]}` : `${ad} bitti`); if (!ses && y[a] > e[a]) ses = { zehir: 'zehirkayna', yanma: 'alevparla', kanama: 'kesik', kacin: 'siyril', diken: 'zirhgiy' }[a]; }
  if (y.vergi > e.vergi) l.push(`sonraki tur manası ${y.vergi} eksik`); if (y.sersem && !e.sersem) l.push('sersemledi'); if (y.sus && !e.sus) l.push('susturuldu');
  for (const [no, ad, can, ek] of e.birim) { const u = y.birim.find((q) => q[0] === no); if (!u) { l.push(`${ad} gitti`); if (!ses) ses = 'kemikdagil'; } else { if (u[2] !== can) l.push(`${ad} ${u[2]} can`); if (u[3] > ek) { l.push(`${ad} vuruşu ${u[3]} fazla`); if (!ses) ses = 'kurtulu'; } } }
  for (const [no, ad, can] of y.birim) if (!e.birim.some((q) => q[0] === no)) l.push(`${ad} geldi, ${can} can`);
  return [l, ses];
}
function duyur(b, e, once = '') {
  const y = foto(b.d); let ilk = once;
  for (const k of [oteki(b.d.sira), b.d.sira]) { const [l, ses] = fark(e[k], y[k]); if (!l.length) continue; const m = l.join(', '); b.yaz(`${ilk}${b.ad(k)}: ${m}.`, ses, { [k]: `${ilk}Sen: ${m}.` }); ilk = ''; }
}

// ---- kart çekme ve el
function cekBir(b, k) {
  const s = b.d.s[k];
  // Ayara göre biten deste, oynanan, atılan, yanan ve düşen birim kartlarından yeniden karıştırılır. Dirilen birimin kartı desteye döndüğü için ikinci kez sayılmaz.
  if (!s.deste.length && b.d.donus) {
    const l = [...s.atik]; s.mezar.forEach((u) => { if (u.c !== undefined) { l.push(u.c); u.c = undefined; } });
    if (l.length) {
      // İlk karıştırma bedava; sonrakiler artan can götürür, yoksa iyileşen ve zırhlı karakterlerin maçı hiç bitmiyordu
      const n = (s.kari = (s.kari || 0) + 1) > 1 ? (s.kari - 1) * KARI : 0; s.can -= n; s.deste = b.karistir(l); s.atik = [];
      b.yap(k, `destesini yeniden karıştırdı${n ? `, ${n} can yitirdi` : ''}`, 'karistir', `Desten yeniden karıştırıldı${n ? `, ${n} can yitirdin` : ''}`);
    }
  }
  if (!s.deste.length) { s.yorgun++; s.can -= s.yorgun; b.yap(k, `destesi bittiği için ${s.yorgun} can yitirdi`, 'govdedus', `Desten bitti, ${s.yorgun} can yitirdin`); return null; }
  return eleKoy(b, k, { c: s.deste.shift() });
}
function eleKoy(b, k, x) { const s = b.d.s[k]; if (s.el.length >= EL) { b.ozel(k, `Elin dolu, ${kart(x.c).ad} yandı.`, 'alevparla'); s.atik.push(x.c); return null; } s.el.push(x); s.gelen.push(x.c); return x; }
const cek = (b, k, n) => { for (let i = 0; i < n; i++) cekBir(b, k); };
// Çekilenler hamlenin sonunda bir kez okunur
function geldi(b) { b.d.s.forEach((s, k) => { if (s.gelen.length) b.ozel(k, `${s.gelen.map((c) => kart(c).ad).join(', ')} geldi.`, 'cek'); s.gelen = []; }); }

// ---- birimler
function birimKoy(b, k, ad, u) { const s = b.d.s[k]; if (s.birim.length >= YUVA) return null; const y = { no: ++b.d.birimNo, ad, tam: u.can, ek: 0, gecici: 0, sus: 0, ...u }; s.birim.push(y); return y; }
function birimOldu(b, k, u) {
  const s = b.d.s[k], i = s.birim.indexOf(u); if (i < 0) return; s.birim.splice(i, 1); s.mezar.push({ ad: u.ad, c: u.c, can: u.tam, tb: u.tb, kk: u.kk, rk: u.rk, by: u.by, k2: u.k2, ol: u.ol }); b.d.olen++;
  if (u.ol && !s.sus) uygula(b, k, u.ol, { birim: u });
  for (const q of [0, 1]) if (q !== b.d.sira) tuzak(b, q, 'O');
}
function birimeVur(b, k, u, n) { if (!u || n <= 0) return; u.can -= n; if (u.can <= 0) birimOldu(b, k, u); }

// ---- hasar. o.tek: kart ya da kahraman gücü (kaçınma, diken, vuruş tuzakları işler); o.gercek: zırhı yok sayar
function vur(b, k, t, n, o = {}) {
  const d = b.d, s = d.s[t], ben = d.s[k]; if (n <= 0) return 0;
  if (o.tek && s.kacin) { s.kacin--; b.yap(t, 'saldırıdan sıyrıldı', 'siyril', 'Saldırıdan sıyrıldın'); return 0; }
  if (s.isaret) { n += s.isaret; s.isaret = 0; }
  if (o.tek && n >= 5 && tuzak(b, t, 'V5')) n = Math.ceil(n / 2);
  let kalan = n;
  if (!o.gercek && s.zirh) { const a = Math.min(s.zirh, kalan); s.zirh -= a; kalan -= a; if (a && !s.zirh && s.kul) { yuk(ben, 'yanma', s.kul); s.kul = 0; } }
  s.can -= kalan; s.alinan += n;
  if (o.tek) {
    const dk = Math.min(DIKEN, s.diken + s.dikenG); if (dk) vur(b, t, k, dk); if (s.toksik) yuk(ben, 'zehir', s.toksik);
    tuzak(b, t, 'V1'); if (n >= 4) tuzak(b, t, 'V4');
  }
  if (s.can < 15 && s.can > 0 && t !== d.sira) tuzak(b, t, 'C15');
  return n;
}
const yuk = (s, a, n) => { s[a] = Math.min(YUK, s[a] + n); };
function iyiles(b, k, n) {
  const d = b.d, s = d.s[k], r = d.s[oteki(k)]; if (n <= 0) return;
  if (d.ters && k === d.sira) return; // Kimyasal Tuzak: bu kartın iyileşmesi boşa gitti
  if (s.sifaYok) return; if (s.sifaSifir) { s.sifaSifir = 0; b.yap(k, 'iyileşemedi, etki boşa gitti', undefined, 'İyileşmen boşa gitti'); return; }
  if (s.sifaYari) n = Math.ceil(n / 2);
  if (s.sifaCal) { s.sifaCal = 0; const c = Math.floor(n / 2); n -= c; r.can = Math.min(d.can, r.can + c); }
  const x = Math.min(d.can - s.can, n); s.can += x; s.iyilesen += x;
  if (s.sifaYak && x) yuk(s, 'yanma', Math.ceil(x / 2)); if (s.sifaLanet && x) vur(b, oteki(k), k, x, { gercek: true });
}
function zirhla(b, k, n) { const s = b.d.s[k], e = s.zirh; s.zirh = Math.min(ZIRH, s.zirh + n); const x = s.zirh - e; if (x > 0 && k === b.d.sira) { b.d.sonZirh = x; tuzak(b, oteki(k), 'Z'); } }
function temizle(s, l) { let n = 0; for (const a of l) if (s[a]) { n += s[a]; s[a] = 0; } if (n) s.temiz = 2; return n; }

// ---- tuzaklar: kurulu olanlardan uygun ilki patlar
function tuzak(b, k, tetik) {
  const d = b.d, s = d.s[k]; if (k === d.sira || b.m.durum !== 'oynaniyor') return false;
  const i = s.tuzak.findIndex((c) => kart(c).etki.split('>')[0] === tetik); if (i < 0) return false;
  const [c] = s.tuzak.splice(i, 1); s.atik.push(c);
  b.yap(k, `tuzağını patlattı: ${kart(c).ad}`, 'kapankapan', `Tuzağın patladı: ${kart(c).ad}`);
  uygula(b, k, kart(c).etki.split('>')[1], { tuzak: true }); return true;
}

// ---- etki dili
const kombo = (s) => (s.sus ? 0 : s.kombo);
function kosul(b, k, a, o) {
  const s = b.d.s[k], r = b.d.s[oteki(k)];
  switch (a) {
    case 'kart1': return kombo(s) >= 1; case 'kart2': return kombo(s) >= 1; case 'kart3': return kombo(s) >= 2; case 'can15': return r.can <= 15; case 'dinc': return r.can >= 20; case 'zirh': return o.zirhVardi; case 'zirhsiz': return !r.zirh;
    case 'yaniyor': return r.yanma > 0; case 'kaniyor': return r.kanama > 0; case 'sersem': return r.sersem > 0; case 'birim': return s.birim.length > 0; case 'birim2': return s.birim.length > 1; case 'diken': return s.diken + s.dikenG > 0;
    case 'oldurdu': return b.d.olen > o.olen; case 'temiz': return s.temiz > 0; case 'el4': return s.el.length >= 4; case 'el5': return s.el.length <= 5; default: return false;
  }
}
// o: hedef ('u'+no rakip birimi, 'b'+no kendi birimi), birim (vuran birim), yarim, guc
function uygula(b, k, etki, o = {}) {
  const d = b.d; if (o.olen === undefined) o.olen = d.olen; o.zirhVardi = d.s[oteki(k)].zirh > 0; o.ilk = true;
  for (const t of etki.split(/[ ,]/)) { const x = coz(t); if (x.kosul && !kosul(b, k, x.kosul, o)) continue; isle(b, k, x, o); }
}
const saldiriMi = (o) => (o.kart !== undefined && !o.tuzak) || o.guc;
function darbe(b, k, n, gercek, o) {
  const d = b.d, s = d.s[k], t = oteki(k);
  if (o.birim) return vur(b, k, t, n + (o.birim.ek || 0) + (o.birim.gecici || 0), { gercek });
  if (o.tuzak) return vur(b, k, t, n, { gercek });
  if (o.ilk) { o.ilk = false; n += s.bonus + (o.tur === 'S' ? s.sBonus : 0); if (s.zayif) n = Math.max(1, n - s.zayif); }
  if (o.hedef && o.hedef[0] === 'u' && !o.birimIsi) { birimeVur(b, t, d.s[t].birim.find((q) => `u${q.no}` === o.hedef), n); return n; }
  return vur(b, k, t, n, { gercek, tek: true });
}
function isle(b, k, x, o) {
  const d = b.d, s = d.s[k], t = oteki(k), r = d.s[t], Y = (n) => (o.yarim ? Math.ceil(n / 2) : n), n = Y(x.ek && kosul(b, k, x.ek, o) ? x.n2 : x.n);
  const rb = () => r.birim.find((q) => `u${q.no}` === o.hedef) || r.birim[0], kb = () => s.birim.find((q) => `b${q.no}` === o.hedef) || s.birim[0], ele = (at) => { if (!r.el.length) return null; const [q] = r.el.splice(b.tam(r.el.length), 1); if (at) r.atik.push(q.c); return q; };
  switch (x.op) {
    case 'h': case 'H': for (let i = 0; i < x.x; i++) darbe(b, k, n, x.op === 'H', o); break;
    case 'a': case 'A': [...r.birim].forEach((u) => birimeVur(b, t, u, n)); break;
    case 'z': zirhla(b, k, n); break; case 'i': iyiles(b, k, n); break; case 'c': cek(b, k, n); break; case 'm': s.mana += n; break;
    case 'p': yuk(r, 'zehir', n); break; case 'y': yuk(r, 'yanma', n); break; case 'k': yuk(r, 'kanama', n); break;
    case 'sr': if (!r.bagis) r.sersem = 1; else b.yap(t, 'sersemlemedi, az önce toparlandı', undefined, 'Sersemlemedin, az önce toparlandın'); break;
    case 'ss': r.sus = 1; break; case 'v': r.vergi = Math.min(3, r.vergi + n); break; case 'd': s.kacin = Math.min(2, s.kacin + n); break;
    case 't': s.diken = Math.min(DIKEN, s.diken + n); break; case 'tg': s.dikenG = Math.max(s.dikenG, n); s.dikenT = Math.max(1, s.dikenT); break; case 'tu': s.dikenG = Math.max(s.dikenG, n); s.dikenT = 2; break;
    case 'zk': r.zirh = Math.max(0, r.zirh - n); break; case 'zs': r.zirh = 0; break; case 'zy': r.zirh = Math.floor(r.zirh / 2); break;
    case 'f': s.can -= n; break; case 'co': s.kombo += n; break; case 'bo': s.bonus += n; break; case 'sb': s.sBonus += n; break; case 'is': r.isaret = n; break; case 'kb': s.kul = n; break;
    case 'sy': r.sifaYak = 1; break; case 'sl': r.sifaLanet = 1; break; case 'sc': r.sifaYok = 1; break; case 'so': r.sifaSifir = 1; break; case 'sz': r.sifaYari = n; break; case 'sh': r.sifaCal = 1; break; case 'rs': r.yenile = 0; r.sifaSifir = 1; break;
    case 'bs': s.birim.forEach((u) => { u.gecici += n; }); break; case 'bc': s.birim.forEach((u) => { u.can += n; u.tam += n; }); break; case 'bk': s.birim.forEach((u) => { u.ek += n; }); break;
    case 'cb': case 'cu': { const i = s.deste.findIndex((c) => kart(c).tur === 'B'); if (i < 0) b.ozel(k, 'Destende birim kalmadı.'); else eleKoy(b, k, { c: s.deste.splice(i, 1)[0], ...(x.op === 'cu' ? { e: -1 } : {}) }); break; }
    case 'pb': r.pahaliB = n; break; case 'pk': r.pahali = n; break; case 'at': case 'al': if (s.el.length) d.at = x.op; break;
    case 'ug': { const u = rb(); if (u) { r.birim.splice(r.birim.indexOf(u), 1); if (u.c !== undefined) eleKoy(b, t, { c: u.c }); } break; }
    case 'us': { const u = rb(); if (u) u.sus = 1; break; } case 'uy': case 'uo': { const u = rb(); if (u && u.can <= x.n) birimOldu(b, t, u); break; } case 'ub': birimeVur(b, t, r.birim[r.birim.length - 1], n); break;
    case 'ds': r.kacin = 0; break; case 'pe': s.zehir = Math.max(0, s.zehir - n); break; case 'ye': s.yanma = Math.max(0, s.yanma - n); break; case 'ke': s.kanama = Math.max(0, s.kanama - n); break; case 'py': s.zehir = Math.floor(s.zehir / 2); s.yanma = Math.floor(s.yanma / 2); break;
    case 'tp': temizle(s, ['zehir']); break; case 'ty': temizle(s, ['yanma']); break; case 'tk': temizle(s, ['kanama']); break; case 'T': temizle(s, ['zehir', 'yanma', 'kanama']); break; case 'tv': s.vergi = 0; break;
    case 'te': { const a = s.zehir >= s.yanma ? 'zehir' : 'yanma'; if (s[a]) { s[a]--; s.temiz = 2; } break; }
    case 'zh': r.zayif = n; break; case 'e': { const q = ele(true); if (q) b.ozel(t, `${kart(q.c).ad} elinden düştü.`, 'kart'); break; } case 'ek': { const q = ele(false); if (q) { r.deste.splice(b.tam(r.deste.length + 1), 0, q.c); b.ozel(t, `${kart(q.c).ad} destene karıştı.`, 'kart'); } break; }
    case 'to': s.toksik = n; break; case 'ts': if (r.tuzak.length) { const [c] = r.tuzak.splice(b.tam(r.tuzak.length), 1); r.atik.push(c); b.yap(k, `${b.ad(t)} oyuncusunun tuzağını bozdu: ${kart(c).ad}`, 'kapankapan'); } break;
    case 'dr': for (let i = 0; i < x.n && s.mezar.length && s.birim.length < YUVA; i++) { const { ad, ...u } = s.mezar.pop(); birimKoy(b, k, ad, u); } break;
    case 'ff': { const u = kb(); if (u) birimOldu(b, k, u); break; } case 're': s.yenile = n; break; case 'ko': for (let i = 0; i < x.n; i++) s.deste.splice(b.tam(s.deste.length + 1), 0, s.kahraman * 20 + b.tam(20)); break;
    case 'cs': s.cift = 'S'; break; case 'ch': s.cift = 'H'; break; case 'uc': s.ucuz = 1; break; case 'yarim': d.yarim = true; break; case 'iptal': d.iptal = true; break;
    default: ozel(b, k, x.ad, o, n);
  }
}
const ISKELET = { can: 2, tb: 'h2' }, ZOMBI = { can: 3, tb: 'H1', ol: 'p2' };
function ozel(b, k, ad, o) {
  const d = b.d, s = d.s[k], r = d.s[oteki(k)], Y = (n) => (o.yarim ? Math.ceil(n / 2) : n), h = (n) => darbe(b, k, Y(n), false, o), G = (n) => darbe(b, k, Y(n), true, o), yer = s.birim.length < YUVA;
  switch (ad) {
    case 'seri': return h(Math.max(4, Math.min(10, (kombo(s) + 1) * 2))); case 'kor': return h(r.yanma + 3); case 'suru': return h(2 + 3 * s.birim.length); case 'kalkan': return h(Math.ceil(s.zirh / 2) + 2); case 'ezici': return h(Math.min(10, s.zirh)); case 'buzul': return h(Math.min(9, s.zirh));
    case 'yagmur': for (let i = 0; i < 3; i++) { const u = b.tam(r.birim.length + 1); if (u) birimeVur(b, oteki(k), r.birim[u - 1], Y(2)); else h(2); } return;
    case 'ciftzirh': return zirhla(b, k, Math.min(8, Math.ceil(s.zirh / 2))); case 'gul': return zirhla(b, k, Math.max(2, s.diken + s.dikenG)); case 'karsi': return h(Math.min(6, Math.ceil(s.sonHasar / 2))); case 'metal': return zirhla(b, k, 4 * s.birim.length);
    case 'zehirpat': return G(r.zehir + 2); case 'korozyon': { const z = Math.floor(r.zirh / 3); r.zirh = 0; return z ? G(z) : 0; }
    case 'iskelet': while (s.birim.length < YUVA) birimKoy(b, k, 'İskelet', ISKELET); return; case 'isk1': return birimKoy(b, k, 'İskelet', ISKELET); case 'zombi': return birimKoy(b, k, 'Zombi', ZOMBI);
    case 'yagma': return G(Math.max(2, Math.min(6, s.mezar.length))); case 'erime': return vur(b, k, oteki(k), Math.ceil(d.sonZirh / 2), { gercek: true }); case 'reaksiyon': return G(Math.min(10, r.zehir + r.yanma));
    case 'ilahi': return h(Math.max(5, Math.min(10, s.iyilesen + s.sonIyi))); case 'emici': { const n = temizle(s, ['zehir']); return iyiles(b, k, n + 3); } case 'notr': { const n = temizle(s, ['zehir']); return h(n + 2); }
    case 'sonrun': return h(Math.max(6, Math.min(14, s.el.length * 2))); case 'yansit': d.yansit = true; return; case 'kopyala': if (r.el.length) eleKoy(b, k, { c: b.sec(r.el).c }); return;
    case 'kurt': return yer ? birimKoy(b, k, 'Kurt Yavrusu', { can: 2, tb: 'h2' }) : s.birim.forEach((u) => { u.ek++; }); case 'robot': return yer ? birimKoy(b, k, 'Küçük Robot', { can: 4, tb: 'h1,z1' }) : zirhla(b, k, 3);
    case 'kaldir': if (!yer) { G(2); return iyiles(b, k, 1); } return s.mezar.length ? birimKoy(b, k, 'Dirilmiş Zombi', { can: 3, tb: 'H2' }) : birimKoy(b, k, 'İskelet', { can: 2, tb: 'H1' });
    case 'asit': if (r.zirh) r.zirh = Math.max(0, r.zirh - 3); else G(2); return; case 'fidan': iyiles(b, k, yer ? 2 : 3); if (yer) birimKoy(b, k, 'Şifa Fidanı', { can: 3, tb: 'i1' }); return;
    case 'gerisar': return iyiles(b, k, Math.max(2, Math.min(4, Math.ceil(s.sonHasar / 2))));
    case 'run': { cekBir(b, k); const l = s.el.filter((x) => buyuMu(x.c) && bedel(s, x) > 0); if (l.length) { const x = b.sec(l); x.e = (x.e || 0) - 1; b.ozel(k, `${kart(x.c).ad} 1 mana ucuzladı.`); } return; }
    case 'kahin': { const x = cekBir(b, k); if (x && kart(x.c).mana >= 4) h(2); return; } case 'boyut': { const c = b.tam(400); eleKoy(b, k, { c, ...(kart(c).mana <= 3 ? { e: -kart(c).mana } : {}) }); return; }
    default:
  }
}

// ---- bedel ve hedef
const bedel = (s, x) => {
  const q = kart(x.c); let n = Math.max(0, q.mana + (x.e || 0)); if (s.ucuz && n > 1) n--;
  if (s.sersem && !s.oynadi) n += 2; if (s.pahali && !s.oynadi) n += s.pahali; if (s.pahaliB && buyuMu(x.c)) n += s.pahaliB; return n;
};
const HEDEF = {}; // kart → 'r' tek hedef, 'u' rakip birimi şart, 'v' varsa rakip birimi, 'f' kendi birimi şart, '' hedefsiz
function hedefTuru(c) {
  if (HEDEF[c] !== undefined) return HEDEF[c];
  const q = kart(c); let y = ''; if (!['B', 'U'].includes(q.tur)) { const l = q.etki.split(' ').map(coz), v = (...a) => l.some((x) => a.includes(x.op) || a.includes(x.ad)); y = v('uy') ? 'u' : v('ff') ? 'f' : v('ug', 'us', 'uo') ? 'v' : v('h', 'H', 'seri', 'kor', 'suru', 'kalkan', 'ezici', 'buzul', 'karsi', 'zehirpat', 'reaksiyon', 'ilahi', 'sonrun', 'notr', 'korozyon') && !v('a', 'A') ? 'r' : ''; }
  return (HEDEF[c] = y);
}
function hedefler(d, k, c) {
  const s = d.s[k], r = d.s[oteki(k)], t = hedefTuru(c), q = kart(c), bir = r.birim.map((u) => ({ h: `u${u.no}` }));
  if (q.tur === 'B') return s.birim.length < YUVA ? [{}] : []; if (q.tur === 'U') return s.tuzak.length < YUVA ? [{}] : [];
  if (t === 'u') { const m = coz(q.etki.split(' ').find((x) => x.startsWith('uy'))).n; return r.birim.filter((u) => u.can <= m).map((u) => ({ h: `u${u.no}` })); }
  if (t === 'f') return s.birim.map((u) => ({ h: `b${u.no}` })); if (t === 'v') return bir.length ? bir : q.etki.split(' ').length > 1 ? [{}] : [];
  if (/^dr/.test(q.etki) && (!s.mezar.length || s.birim.length >= YUVA) && q.etki === 'dr1') return []; if (/\*kopyala/.test(q.etki) && !r.el.length) return [];
  return t === 'r' && bir.length ? [{ h: 'r' }, ...bir] : [{}];
}
const gucHedef = (d, k) => { const s = d.s[k], g = KAHRAMAN[s.kahraman].guc, bir = d.s[oteki(k)].birim; return /^h|H|\*asit/.test(g) && bir.length && !(/asit/.test(g) && d.s[oteki(k)].zirh) ? [{ h: 'r' }, ...bir.map((u) => ({ h: `u${u.no}` }))] : [{}]; };

// ---- kart oynama
const birimler = (b, k, an) => { const s = b.d.s[k]; if (s.sus) return; [...s.birim].forEach((u) => { if (u[an] && !u.sus && s.birim.includes(u)) { uygula(b, k, u[an], { birim: u }); if (an === 'tb') u.gecici = 0; } }); };
function oyna(b, k, h) {
  const d = b.d, s = d.s[k], t = oteki(k), i = s.el.findIndex((x) => x.c === h.c && bedel(s, x) === h.m), x = s.el[i], q = kart(h.c), e = foto(d);
  s.mana -= h.m; s.el.splice(i, 1); s.pahali = 0; if (buyuMu(h.c)) s.pahaliB = 0;
  const hd = h.h && h.h !== 'r' ? [...s.birim, ...d.s[t].birim].find((u) => h.h.slice(1) === String(u.no)) : null;
  const ses = q.tur === 'B' ? BIRIM_SES[Math.floor(h.c / 20)] : q.tur === 'U' ? 'kapankur' : q.tur === 'S' || (anti(q.tur) && /[hH]\d/.test(q.etki)) || q.tur === 'C' ? SES[Math.floor(h.c / 20)] : /(^| )[iT]\d/.test(q.etki) ? 'sifacan' : /(^| )z\d/.test(q.etki) ? 'zirhgiy' : /(^| )[py]\d/.test(q.etki) ? 'zehirkayna' : 'kart';
  if (q.tur === 'U') b.yap(k, 'gizli bir tuzak kurdu', ses, `${q.ad} tuzağını kurdun`); else b.yap(k, `${hd ? `${hd.ad} birimine ` : ''}${q.ad} oynadı`, ses);
  if (s.kanama) { s.can -= s.kanama; }
  Object.assign(d, { yarim: false, iptal: false, yansit: false, ters: false });
  // Kart işlemeden önce patlayan tuzaklar
  if (q.tur === 'S') tuzak(b, t, 'S'); if (q.mana >= 3) tuzak(b, t, 'M3'); if (q.mana >= 4) tuzak(b, t, 'M4'); if (['B', 'U'].includes(q.tur)) tuzak(b, t, 'BU');
  if (!['B', 'U'].includes(q.tur) && /(^| )i\d|emici/.test(q.etki) && tuzak(b, t, 'I')) d.ters = true;
  const kere = s.cift && (s.cift === 'H' || q.tur === 'S') ? 2 : 1, cift = kere === 2; if (cift) s.cift = '';
  if (s.can > 0 && !d.iptal) {
    if (d.yansit) { const u = s.birim[0], z = [...q.etki.split(' ')].map(coz).filter((y) => y.op === 'h' || y.op === 'H').reduce((a, y) => a + y.n * y.x, 0) || 4; if (u) birimeVur(b, k, u, z); else vur(b, t, k, 3); } else if (q.tur === 'U') s.tuzak.push(h.c); else if (q.tur === 'B' && q.etki[0] !== '*') {
      const y = birimKoy(b, k, q.ad, { ...birimCoz(q.etki), c: h.c }); if (y) { y.yeni = true; if (cift) birimKoy(b, k, q.ad, { ...birimCoz(q.etki), c: h.c }); tuzak(b, t, 'B'); }
    } else for (let n = 0; n < kere && s.can > 0 && d.s[t].can > 0; n++) uygula(b, k, q.etki, { kart: h.c, tur: q.tur, hedef: h.h, birimIsi: hedefTuru(h.c) !== 'r', yarim: d.yarim });
  }
  if (q.tur !== 'U' && x.c !== undefined && !(q.tur === 'B' && !d.iptal)) s.atik.push(h.c);
  s.oynadi++; s.kombo++; d.ters = false;
  if (s.can > 0 && d.s[t].can > 0) { birimlerDis(b, k, 'kk'); if (buyuMu(h.c)) birimler(b, k, 'by'); if (s.kombo >= 2 && !s.ikili) { s.ikili = 1; birimler(b, k, 'k2'); } birimler(b, t, 'rk'); if (s.oynadi === 2) tuzak(b, t, 'K2'); }
  s.birim.forEach((u) => { delete u.yeni; });
  duyur(b, e); geldi(b);
}
// Yeni inen birim kendi gelişine tepki vermez
function birimlerDis(b, k, an) { const s = b.d.s[k]; if (s.sus) return; [...s.birim].forEach((u) => { if (u[an] && !u.yeni && !u.sus && s.birim.includes(u)) uygula(b, k, u[an], { birim: u }); }); }
function guc(b, k, h) {
  const d = b.d, s = d.s[k], e = foto(d); s.mana -= 2; s.guc = 0; b.yap(k, 'kahraman gücünü kullandı', SES[s.kahraman]); tuzak(b, oteki(k), 'G');
  if (s.can > 0) uygula(b, k, KAHRAMAN[s.kahraman].guc, { guc: true, hedef: h.h }); duyur(b, e); geldi(b);
}

// ---- tur akışı
function olum(b) {
  const d = b.d, o = d.s.map((s) => s.can <= 0); if (!o[0] && !o[1]) return false; if (b.m.durum !== 'oynaniyor') return true;
  const bera = o[0] && o[1], kz = bera ? -1 : o[0] ? 1 : 0;
  if (d.gerek === 1) { b.bitir(bera ? [0, 0] : kz ? [0, 1] : [1, 0], { notlar: d.s.map((s, i) => (i === kz ? `${s.can} canla ayakta kaldı` : 'yenildi')) }); return true; }
  if (!bera) d.galip[kz]++;
  b.yaz(bera ? 'İkisi birden düştü, bu el berabere. El yeniden oynanacak.' : `${b.ad(kz)} bu eli kazandı. Eller: ${b.ad(0)} ${d.galip[0]}, ${b.ad(1)} ${d.galip[1]}.`, 'gongvur', bera ? undefined : { [kz]: `Bu eli kazandın. Eller: sen ${d.galip[kz]}, rakip ${d.galip[oteki(kz)]}.` });
  if (!bera && d.galip[kz] >= d.gerek) { b.bitir([...d.galip], { birim: 'el' }); return true; }
  d.sonKazanan = bera ? d.sonKazanan : kz; b.ara('el'); secimBasla(b, bera ? 0 : kz); return true;
}
function basla(b, k) {
  const d = b.d, s = d.s[k]; d.sira = k; d.asama = 'oyna'; d.at = null; d.turNo++;
  if (d.turNo > TUR_SINIRI * 2) { const [x, y] = d.s.map((q) => q.can + q.zirh); d.s[x > y ? 1 : 0].can = 0; if (x === y) d.s[1].can = 0; return void olum(b); }
  s.tam = Math.min(d.manaTavan, s.tam + 1); s.mana = Math.max(0, s.tam - s.vergi); s.vergi = 0; Object.assign(s, { kombo: 0, oynadi: 0, ikili: 0, guc: 1, bonus: 0, sBonus: 0, ucuz: 0, cift: '', toksik: 0 });
  s.sonIyi = s.iyilesen; s.iyilesen = 0; s.sonHasar = s.alinan; s.alinan = 0; if (s.temiz) s.temiz--;
  if (s.dikenT && --s.dikenT === 0) s.dikenG = 0;
  const e = foto(d);
  birimler(b, k, 'tb'); if (s.yenile) { iyiles(b, k, s.yenile); s.yenile = 0; }
  if (s.zehir) { s.can -= s.zehir; s.zehir--; } if (s.yanma) { const n = s.yanma, a = Math.min(s.zirh, n); s.zirh -= a; s.can -= n - a; s.yanma--; }
  if (d.s.every((q) => q.can > 0)) cekBir(b, k);
  duyur(b, e, 'Tur başı. '); geldi(b); olum(b);
}
function turBitir(b, k) {
  const s = b.d.s[k]; s.kanama = 0; s.sus = 0; s.bagis = 0; if (s.sersem) { s.sersem = 0; s.bagis = 1; } s.pahali = 0; s.pahaliB = 0; s.zayif = 0; s.sifaYok = 0; s.sifaYak = 0; s.sifaLanet = 0; if (s.sifaYari) s.sifaYari--; s.birim.forEach((u) => { u.sus = 0; });
  b.yap(k, 'turunu bitirdi', 'pas', undefined, 'diger'); basla(b, oteki(k));
}
// ---- karakter seçimi: tek seçimde rakibinki ikisi de seçene dek gizlidir
function secimBasla(b, ilk) { const d = b.d; d.yeni = [null, null]; d.ilkSecen = ilk; d.s = d.s || [0, 1].map(() => ({})); d.asama = 'karakter'; d.sira = ilk; b.d.elNo = (b.d.elNo || 0) + 1; }
function duelloKur(b) {
  const d = b.d; d.turNo = 0; d.olen = 0; d.birimNo = 0;
  d.s = [0, 1].map((k) => ({ kahraman: d.yeni[k], can: d.can, zirh: 0, mana: 0, tam: 0, deste: b.karistir(Array.from({ length: 20 }, (_, i) => d.yeni[k] * 20 + i)), el: [], atik: [], birim: [], mezar: [], tuzak: [], gelen: [], yorgun: 0, zehir: 0, yanma: 0, kanama: 0, sersem: 0, bagis: 0, sus: 0, vergi: 0, diken: 0, dikenG: 0, dikenT: 0, kacin: 0, kombo: 0, oynadi: 0, ikili: 0, guc: 1, bonus: 0, sBonus: 0, isaret: 0, kul: 0, zayif: 0, toksik: 0, pahali: 0, pahaliB: 0, ucuz: 0, cift: '', yenile: 0, alinan: 0, sonHasar: 0, iyilesen: 0, sonIyi: 0, temiz: 0, sifaYok: 0, sifaSifir: 0, sifaYari: 0, sifaYak: 0, sifaLanet: 0, sifaCal: 0 }));
  b.yaz(`${b.ad(0)} ${KAHRAMAN[d.yeni[0]].ad}, ${b.ad(1)} ${KAHRAMAN[d.yeni[1]].ad}. Düello başlıyor.`, 'gongvur');
  const ilk = b.tam(2), son = oteki(ilk); cek(b, ilk, 3); cek(b, son, 4); d.s[son].tas = 1; d.s.forEach((s, k) => { b.ozel(k, `Elin: ${s.gelen.map((c) => kart(c).ad).join(', ')}.${k === son ? ' İkinci başladığın için bir Denge Taşın var, bir kez 1 mana verir.' : ''}`, 'dagit'); s.gelen = []; });
  b.yaz(`${b.ad(ilk)} başlıyor.`); basla(b, ilk);
}
const aile = (h) => Math.floor(h / 4);
const bosta = (d) => KAHRAMAN.map((_, i) => i).filter((i) => !d.havuz.flat().includes(i));

const canSoz = (u) => `${u.can} can, ${birimAnlat(u)}${u.ek + u.gecici ? `, vuruşu ${u.ek + u.gecici} fazla` : ''}${u.sus ? ', susturuldu' : ''}`;
const kahSoz = (h) => `${KAHRAMAN[h].ad}, ${AILE[aile(h)][0]} aile`;
const iliski = (a, c) => (AILE[aile(a)][1] === aile(c) ? 'Ailen rakibine karşı güçlü' : AILE[aile(a)][2] === aile(c) ? 'Ailen rakibine karşı zayıf' : 'Aileler birbirine denk');
const A = (id, ad, v, l) => ({ id, ad, v, secenekler: l });
export default {
  id: 'kaos', ad: 'Kaos Düellosu', surum: 18, tur: 'kart', ipucuYok: true, enAz: 2, enCok: 2, kisi: 2, sure: '10 dakika',
  ozet: 'Yirmi karakterden birini seç, yirmi kartlık destesiyle düelloya çık. Rakibinin canını bitiren kazanır.',
  kurallar: [
    'İki oyuncu birer karakter seçer. Her karakterin kendine özgü 20 kartı ve bir kahraman gücü vardır. İki seçim bitene dek rakibin karakterini bilmezsin.',
    'Herkes 30 canla başlar. İlk başlayan 3, ikinci 4 kart alır; ikincinin bir kez 1 mana veren Denge Taşı vardır.',
    'Her tur manan bir artar, en çok 8 olur. Tur başında birimlerin çalışır, üstündeki zehir ve yanma işler, bir kart çekersin. Sonra manan yettikçe kart oynar, 2 manaya bir kez kahraman gücünü kullanırsın.',
    'Hasar önce zırhtan düşer. Gerçek hasar ve zehir zırha bakmaz. Zırh en çok 25 olur.',
    'Zehir ve yanma her tur başı yükü kadar can götürür, sonra bir azalır. Yanma önce zırhtan yer. Kanaması olan, o tur oynadığı her kartta o kadar can yitirir.',
    'Sersemleyen o tur kahraman gücünü kullanamaz, ilk kartı 2 mana pahalıdır; ardından bir tur sersemletilemez. Susturulanın birimleri ve komboları bir tur çalışmaz.',
    'Kaçınma gelen bir vuruşu boşa çıkarır, en çok iki tane birikir. Diken sana vurana o kadar hasar verir, en çok 6 olur.',
    'Masada en çok iki birimin, en çok iki gizli tuzağın olur. Rakibin birimi varsa saldırının kime gideceğini seçersin. Tuzak yalnız rakibin turunda patlar.',
    'Elde en çok 7 kart durur, fazlası yanar. Desten bitince oynadığın kartlar yeniden karıştırılır. İlki bedavadır, sonrakiler 10, 20, 30 can götürür. Ayarlardan yenilenmeyi kapatırsan desten bitince her çekişte 1, 2, 3 can yitirirsin.',
    'Aileler çember gibidir: Hızlı Kombo\'yu, Kombo Şifacı\'yı, Şifacı Zehirli\'yi, Zehirli Zırhlı\'yı, Zırhlı Hızlı\'yı zorlar.',
    'İkinizin canı aynı anda biterse el berabere sayılır.',
  ],
  cesitler: [
    ...AILE.map(([a, , , m], i) => [`${a} aile`, `${m}. ${KAHRAMAN.slice(i * 4, i * 4 + 4).map((h, j) => `${h.ad}, ${h.tip}. Gücü: ${gucAnlat(i * 4 + j)}`).join('. ')}.`]),
    ['Seç ve yasakla', 'İki oyuncu sırayla üçer karakter seçer, sonra rakibinin bir karakterini yasaklar. Kalanlarla iki el kazanan maçı alır.'],
  ],
  ayarlar: [
    A('mod', 'Maç', 'tek', [['tek', 'Tek düello'], ['iki', 'İki el kazanan'], ['yasak', 'Seç ve yasakla, iki el kazanan']]),
    A('can', 'Başlangıç canı', '30', [['25', '25, kısa'], ['30', '30'], ['40', '40, uzun']]),
    A('mana', 'Mana tavanı', '8', [['6', '6'], ['8', '8'], ['10', '10']]),
    A('deste', 'Deste bitince', 'yeni', [['yeni', 'Yeniden karıştırılır'], ['yok', 'Yenilenmez']]),
  ],
  kur(b) {
    const d = b.d; Object.assign(d, { can: +b.ayar.can || 30, manaTavan: +b.ayar.mana || 8, donus: b.ayar.deste !== 'yok', gerek: b.ayar.mod === 'tek' ? 1 : 2, galip: [0, 0], havuz: [[], []], elNo: 0 }); d.s = [{}, {}];
    if (b.ayar.mod === 'yasak') { d.asama = 'havuz'; d.sira = b.tam(2); d.ilkHavuz = d.sira; b.yaz(`Karakter seçimi. ${b.ad(d.sira)} başlıyor.`, 'gongvur'); } else secimBasla(b, 0);
  },
  hamleler(d, k) {
    const s = d.s[k];
    if (d.asama === 'havuz') return bosta(d).map((x) => ({ k: 'al', x })); if (d.asama === 'yasak') return d.havuz[oteki(k)].map((x) => ({ k: 'yasakla', x }));
    if (d.asama === 'karakter') return (d.havuz[k].length ? d.havuz[k] : KAHRAMAN.map((_, i) => i)).map((x) => ({ k: 'karakter', x }));
    const gorulen = new Set(), tek = (l) => l.filter((h) => { const a = JSON.stringify(h); if (gorulen.has(a)) return false; gorulen.add(a); return true; });
    if (d.at) return tek(s.el.map((x) => ({ k: 'at', c: x.c })));
    const l = tek(s.el.flatMap((x) => { const m = bedel(s, x); return m <= s.mana ? hedefler(d, k, x.c).map((h) => ({ k: 'kart', c: x.c, m, ...h })) : []; }));
    if (s.guc && !s.sersem && s.mana >= 2) l.push(...gucHedef(d, k).map((h) => ({ k: 'guc', ...h })));
    if (s.tas) l.push({ k: 'tas' });
    return [...l, { k: 'bitir' }];
  },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k];
    switch (h.k) {
      case 'al': d.havuz[k].push(h.x); b.yap(k, `${KAHRAMAN[h.x].ad} aldı`, SES[h.x]); if (d.havuz.every((l) => l.length === 3)) { d.asama = 'yasak'; d.sira = d.ilkHavuz; } else d.sira = oteki(k); return;
      case 'yasakla': { const l = d.havuz[oteki(k)]; l.splice(l.indexOf(h.x), 1); b.yap(k, `${KAHRAMAN[h.x].ad} karakterini yasakladı`, 'kapankapan'); if (k === d.ilkHavuz) d.sira = oteki(k); else secimBasla(b, d.ilkHavuz); return; }
      case 'karakter': d.yeni[k] = h.x; b.yap(k, 'karakterini seçti', SES[h.x], `${KAHRAMAN[h.x].ad} oldun`); if (d.yeni[oteki(k)] === null) d.sira = oteki(k); else duelloKur(b); return;
      case 'at': { const i = s.el.findIndex((x) => x.c === h.c), [x] = s.el.splice(i, 1); if (d.at === 'al') s.deste.push(x.c); else s.atik.push(x.c); b.yap(k, d.at === 'al' ? 'bir kartını destesinin altına koydu' : 'bir kart attı', 'kart', d.at === 'al' ? `${kart(x.c).ad} destenin altında` : `${kart(x.c).ad} attın`); d.at = null; return; }
      case 'tas': s.tas = 0; s.mana++; b.yap(k, 'Denge Taşı\'nı kullandı, bir mana aldı', 'buyuruzgar', 'Denge Taşı\'nı kullandın, bir mana aldın'); return;
      case 'guc': guc(b, k, h); break; case 'kart': oyna(b, k, h); break; case 'bitir': return turBitir(b, k); default:
    }
    olum(b);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k);
    if (d.asama === 'yasak' && z) return l.find((h) => AILE[aile(h.x)][1] === aile(d.havuz[k][0])) || b.sec(l); if (d.asama !== 'oyna') return b.sec(l);
    if (l.length === 1) return l[0];
    if (z === 0) { const o = l.filter((h) => h.k !== 'bitir'); return o.length && b.r() < 0.6 ? b.sec(o) : l[l.length - 1]; }
    const dene = (h) => { const y = kopyaMasa(b, 7 + d.turNo * 31); y.d.s[oteki(k)].tuzak = []; if (h) this.oyna(y, k, h); return deger(y, k); };
    const once = dene(null); let iyi = null, en = d.at ? -1e9 : 0.4;
    for (const h of l) { if (h.k === 'bitir') continue; if (h.k === 'tas') { const s = d.s[k]; if (s.el.some((x) => bedel(s, x) === s.mana + 1) && s.mana >= 1) return h; continue; } const g = dene(h) - once + b.r() * (z === 2 ? 0.2 : 4) - (z === 1 ? 1 : 0); if (g > en) { en = g; iyi = h; } }
    return iyi || l[l.length - 1];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? this.hamleler(d, k) : [], r = oteki(k), ey = [], bol = [], secimde = ['havuz', 'yasak', 'karakter'].includes(d.asama) && b.m.durum === 'oynaniyor';
    const eller = d.gerek > 1 ? (i) => `, ${d.galip[i]} el` : () => '';
    if (secimde || !d.s[k] || d.s[k].kahraman === undefined) {
      const soz = { havuz: 'Karakter al', yasak: 'Rakibinin bir karakterini yasakla', karakter: 'Karakterini seç' }[d.asama], durum = benim ? soz : `${b.ad(d.sira)} seçiyor`;
      const oge = (h) => ({ id: h.x, e: KAHRAMAN[h.x].ad, deger: `${KAHRAMAN[h.x].tip}. Gücü: ${gucAnlat(h.x)}`, h });
      if (benim && l.length > 6) AILE.forEach(([a, g, y, m], i) => { const x = l.filter((h) => aile(h.x) === i); if (x.length) bol.push({ ad: `${a} aile`, no: `a${i}`, tur: 'liste', el: true, ogeler: x.map(oge) }); }); else if (benim) bol.push({ ad: 'Karakterler', no: 'kr', tur: 'liste', el: true, ogeler: l.map(oge) });
      if (b.ayar.mod === 'yasak') [k, r].forEach((i) => bol.push({ ad: i === k ? 'Senin karakterlerin' : 'Rakibinin karakterleri', no: `h${i}`, tur: 'liste', bos: 'Henüz yok', ogeler: d.havuz[i].map((x) => ({ id: x, e: KAHRAMAN[x].ad, deger: `${AILE[aile(x)][0]} aile` })) }));
      return { durum, kisa: durum, basa: benim ? d.asama : undefined, eylemler: ey, bolgeler: bol, oyuncular: [0, 1].map((i) => (d.asama === 'karakter' && d.yeni[i] !== null ? 'seçti' : 'seçiyor') + eller(i)), bilgi: d.gerek > 1 ? `${Math.max(1, d.elNo)}. el` : 'Karakter seçimi' };
    }
    const s = d.s[k], q = d.s[r];
    const durumlar = (x) => [x.zirh && `${x.zirh} zırh`, x.kacin && `${x.kacin} kaçınma`, x.diken + x.dikenG && `${Math.min(DIKEN, x.diken + x.dikenG)} diken`, x.zehir && `${x.zehir} zehir`, x.yanma && `${x.yanma} yanma`, x.kanama && `${x.kanama} kanama`, x.sersem && 'sersem', x.sus && 'susturulmuş', x.vergi && `sonraki tur ${x.vergi} mana eksik`, x.isaret && 'işaretli', x.sifaYok && 'iyileşemez', x.sifaSifir && 'sonraki iyileşmesi boşa'].filter(Boolean);
    const can = (x) => `${Math.max(0, x.can)} can`;
    const kisa = [can(s), ...durumlar(s), `${s.mana} mana`].join(', ');
    let durum = benim && !d.at ? `${kisa}. Rakip ${[can(q), ...durumlar(q)].join(', ')}` : kisa;
    if (benim && d.at) durum = d.at === 'al' ? 'Destenin altına koyacağın kartı seç' : 'Atacağın kartı seç';
    const hedefSoz = (h) => { if (h.h === 'r') return `${KAHRAMAN[q.kahraman].ad}, ${can(q)}${q.zirh ? `, ${q.zirh} zırh` : ''}`; const u = [...q.birim, ...s.birim].find((x) => String(x.no) === h.h.slice(1)); return u ? `${u.ad}, ${canSoz(u)}` : ''; };
    const g = l.filter((h) => h.k === 'guc');
    if (l.some((h) => h.k === 'tas')) ey.push({ e: 'Denge Taşı, 1 mana', h: { k: 'tas' } });
    if (l.some((h) => h.k === 'bitir')) ey.push({ e: 'Turu bitir', h: { k: 'bitir' }, ana: true });
    bol.push({ ad: 'Düello', tur: 'duello', taraflar: [q, s].map((x) => ({ aile: aile(x.kahraman), can: Math.max(0, x.can), tam: d.can, zirh: x.zirh, birim: x.birim.length, tuzak: x.tuzak.length, zehir: x.zehir, yanma: x.yanma })) });
    const say = {}; s.el.forEach((x) => { const m = bedel(s, x), a = `${x.c}:${m}`; say[a] = say[a] || { c: x.c, m, n: 0 }; say[a].n++; });
    bol.push({ ad: `Elin, ${s.el.length} kart`, no: 'el', tur: 'liste', el: true, bos: 'Elinde kart yok', ogeler: Object.values(say).sort((x, y) => x.m - y.m || x.c - y.c).map((x) => {
      const y = kart(x.c), at = l.find((h) => h.k === 'at' && h.c === x.c), o = l.filter((h) => h.k === 'kart' && h.c === x.c && h.m === x.m), sor = o.length > 1 || (o[0] && o[0].h && o[0].h !== 'r');
      return { id: `${x.c}:${x.m}`, e: `${benim && !at && !o.length ? 'Oynanmaz, ' : ''}${y.ad}, ${x.m} mana${x.n > 1 ? `, ${x.n} tane` : ''}`, deger: `${TUR[y.tur]}. ${anlat(x.c)}`, h: at || (o.length && !sor ? o[0] : undefined), secenek: sor ? o.map((h) => ({ e: hedefSoz(h), h })) : undefined, soru: y.ad };
    }) });
    bol.push({ ad: 'Kahraman gücü', no: 'guc', tur: 'liste', el: true, ogeler: [{ id: 'g', e: `${benim && !g.length && !d.at ? 'Oynanmaz, ' : ''}Kahraman gücü, 2 mana`, deger: gucAnlat(s.kahraman), h: g.length === 1 ? g[0] : undefined, secenek: g.length > 1 ? g.map((h) => ({ e: hedefSoz(h), h })) : undefined, soru: 'Kahraman gücü' }] });
    const birimL = (x) => x.birim.map((u) => ({ id: u.no, e: u.ad, deger: canSoz(u) }));
    if (q.birim.length) bol.push({ ad: 'Rakibin birimleri', no: 'rb', tur: 'liste', ogeler: birimL(q) });
    if (s.birim.length) bol.push({ ad: 'Birimlerin', no: 'kb', tur: 'liste', ogeler: birimL(s) });
    if (s.tuzak.length) bol.push({ ad: 'Tuzakların', no: 'tz', tur: 'liste', kapali: true, ogeler: s.tuzak.map((c, i) => ({ id: i, e: kart(c).ad, deger: anlat(c) })) });
    bol.push({ ad: 'Karakterler', no: 'kr', tur: 'liste', kapali: true, ogeler: [[k, s], [r, q]].map(([i, x]) => ({ id: i, e: `${i === k ? 'Sen' : b.ad(i)}, ${KAHRAMAN[x.kahraman].ad}`, deger: `${AILE[aile(x.kahraman)][0]} aile. Gücü: ${gucAnlat(x.kahraman)}` })) });
    const oku = (x, ben) => [`${[can(x), ...durumlar(x)].join(', ')}, ${x.mana} mana`, `${x.el.length} kart, destede ${x.deste.length}`, x.birim.length ? `Birimler: ${x.birim.map((u) => `${u.ad} ${u.can} can`).join(', ')}` : 'Birim yok', ben ? (x.tuzak.length ? `Tuzaklar: ${x.tuzak.map((c) => kart(c).ad).join(', ')}` : 'Tuzak yok') : `${x.tuzak.length} gizli tuzak`].join('. ') + '.';
    const son = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])).slice(-3).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' ');
    return {
      durum, kisa, basa: benim && d.at ? 'at' : undefined, eylemler: ey, bolgeler: bol,
      okumalar: [['Rakibin durumu', `${KAHRAMAN[q.kahraman].ad}. ${oku(q)}`], ['Kendi durumum', `${KAHRAMAN[s.kahraman].ad}. ${oku(s, true)}`], ['Son üç olay', son], ['Aileler ve güçler', `Sen ${kahSoz(s.kahraman)}, gücün: ${gucAnlat(s.kahraman)}. Rakibin ${kahSoz(q.kahraman)}, gücü: ${gucAnlat(q.kahraman)}. ${iliski(s.kahraman, q.kahraman)}.`]],
      oyuncular: d.s.map((x, i) => `${KAHRAMAN[x.kahraman].ad}, ${can(x)}${x.zirh ? `, ${x.zirh} zırh` : ''}, ${x.el.length} kart${eller(i)}`),
      bilgi: `${d.gerek > 1 ? `${d.elNo}. el, ` : ''}${Math.ceil(d.turNo / 2)}. tur. Destende ${s.deste.length} kart var.`,
    };
  },
};
// Bilgisayarın masaya bakışı: can, zırh, birim, durumlar
const yukD = (n) => Math.min(8, (n * (n + 1)) / 2);
const vurusD = (u) => { let y = 0; for (const a of ['tb', 'kk', 'rk', 'by', 'k2']) if (u[a]) for (const t of u[a].split(',')) { const x = coz(t); y += { h: 1, H: 1.3, z: 0.7, i: 0.8, p: 1.3, y: 1, c: 2, t: 1, v: 1.5, zk: 0.5, te: 0.7 }[x.op] * (x.n + (['h', 'H'].includes(x.op) ? u.ek : 0)) * (a === 'tb' ? 1 : 1.3); } return y; };
function deger(b, k) {
  const d = b.d, s = d.s[k], r = d.s[oteki(k)]; if (r.can <= 0 && s.can > 0) return 1e6; if (s.can <= 0) return -1e6;
  const t = (x) => x.can + (x.can < 10 ? (x.can - 10) * 0.6 : 0) + x.zirh * 0.75 - yukD(x.zehir) * 0.9 - yukD(x.yanma) * 0.7 - x.kanama * 1.3 - x.sersem * 2.2 - x.sus * (1 + x.birim.length * 2) - x.vergi * 1.8 + x.kacin * 3.2 + x.diken * 1.6 + x.dikenG * 1 + x.toksik + x.birim.reduce((a, u) => a + 0.6 + u.can * 0.4 + vurusD(u) * 2.4 + u.gecici - u.sus * 1.5, 0) + Math.min(EL, x.el.length) * 1.3 - (d.donus ? 0 : Math.max(0, 6 - x.deste.length) * 1.7) + x.tuzak.length * 3.4 + x.yenile * 0.8 - x.isaret - x.pahali - x.pahaliB - x.zayif * 1.5 - (x.sifaYok + x.sifaSifir + x.sifaYak + x.sifaLanet + x.sifaCal + (x.sifaYari ? 1 : 0)) * (aile(x.kahraman) === 3 ? 3 : 0.8) + (x.kul ? 0.8 : 0);
  return t(s) - t(r) + Math.min(3, s.mana) * 0.25 + (s.cift ? (s.mana >= 3 ? 2 : -2) : 0) + (s.bonus + s.sBonus) * Math.min(3, s.el.filter((x) => kart(x.c).tur === 'S' && bedel(s, x) <= s.mana).length) * 0.9 + (s.ucuz ? s.el.length * 0.4 : 0);
}
