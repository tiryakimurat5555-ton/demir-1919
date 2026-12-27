// Olay Ufku: iki katlı uzay tahtası, gemi geliştirme. Tasarım Murat'ın şartnamesi (belgeler/OLAY-UFKU.md, OLAY-UFKU-2.md), veriler olayufkuveri.js.
// Şartnamede açık kalan yerlerde alınan kararlar: Kara Delik çekiminden 2. seviye kalkan korur (şartname bir yerde 1, bir yerde 2 diyor); mayınlar rakibe gizlidir;
// yedinci bölgeyi alan en eski bölgesini bırakır; 60. turda oyun biter, en yüksek puan kazanır; engel cezaları kendiliğinden ödenir.
// Akış: d.adim (hazir → yuru → kare → dalas → son) ilerle() ile yürür; oyuncuya sorulacak her şey d.kuyruk'a girer.
import { DONGU, DRONE, DUSMAN, ENGEL, GEMI, IHALE, KARE, KART, KESIF, KOZMIK, KTUR, MODUL, MODUL_SOZ, TIP } from './olayufkuveri';
import { kopyaMasa } from './deneme';

const TUR_SINIRI = 60, BOLGE = 6, YER = [24, 16], KATAD = ['Dış kat', 'İç kat'], KAPI = [[0, 6, 12, 18], [0, 4, 8, 12]], DONEN = [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15];
const MOD = Object.keys(MODUL), STANDART = ['tamir', 'maden', 'saldiri', 'kalkan'], NADIR = ['casus', 'kesif', 'cekim'];
const acik = (b, a) => b.ayar[a] !== 'kapali';
const kareler = (d, kat) => (kat ? d.ic : d.dis), kareAt = (d, kat, i) => kareler(d, kat)[i], kareS = (d, s) => kareAt(d, s.kat, s.yer);
const ad = (q) => KARE[q.id][0], tip = (q) => KARE[q.id][1];
const karsi = (kat, i) => (kat ? Math.ceil(i * 1.5) : Math.floor((i * 16) / 24));
const uz = (kat, a, c) => { const n = YER[kat], x = (((a - c) % n) + n) % n; return Math.min(x, n - x); };
const mod_ = (x, n) => ((x % n) + n) % n;
const hepsi = (d) => d.s.map((_, i) => i), canli = (d) => hepsi(d).filter((i) => !d.s[i].elendi);
const dost = (d, a, c) => a === c || (d.takimli && a % 2 === c % 2);
const rakip = (d, k) => canli(d).filter((i) => !dost(d, i, k) && !d.s[i].tamir);
const hedefli = (d, k) => rakip(d, k).filter((i) => !d.s[i].gorunmez);
const yakin = (d, k, n, l = hedefli(d, k)) => l.filter((i) => d.s[i].kat === d.s[k].kat && uz(d.s[k].kat, d.s[i].yer, d.s[k].yer) <= n);
const enYakin = (d, k, l) => [...l].sort((x, y) => uz(d.s[k].kat, d.s[x].yer, d.s[k].yer) - uz(d.s[k].kat, d.s[y].yer, d.s[k].yer))[0];
const sv = (s, m) => (s.kapaliM[m] || (s.bozuk && (m === 'kalkan' || m === 'sensor')) ? 1 : s.m[m] + (s.sarj ? 1 : 0) + (m === 'sensor' && s.gozlem ? 1 : 0));
const tavan = (s) => (s.gemi === 'kruvazor' ? 14 : 12) + Math.max(0, s.m.kalkan - 3);
const elSiniri = (s) => (sv(s, 'sensor') >= 3 ? 7 : 6);
const agir = (s) => MOD.filter((m) => s.m[m] >= 4).length >= 2;
const bolgeler = (d, k) => [...d.dis.map((q, i) => [q, 0, i]), ...d.ic.map((q, i) => [q, 1, i])].filter(([q]) => q.sahip === k);
const bul = (d, id) => { const i = d.dis.findIndex((q) => q.id === id); return i >= 0 ? [0, i] : [1, d.ic.findIndex((q) => q.id === id)]; };
const bosSektor = (d) => [...d.dis, ...d.ic].filter((q) => tip(q) === 'sektor' && q.sahip < 0);
const yerSoz = (d, s) => `${KATAD[s.kat]} ${s.yer}, ${ad(kareS(d, s))}`;
const kapiYakin = (i) => KAPI[0].map((x) => x).sort((x, y) => uz(0, x, i) - uz(0, y, i))[0];
const buyuk = (x) => x[0].toLocaleUpperCase('tr') + x.slice(1);

// ---- kaynaklar
const kredi = (s, n) => { s.kr = Math.max(0, s.kr + n); };
const puan = (d, k, n) => { d.s[k].p = Math.max(0, d.s[k].p + n); };
const govde = (s, n) => { s.g = Math.min(tavan(s), s.g + n); };
function kalkanAc(b, k, ses = true) { const s = b.d.s[k]; if (s.kalkan) return; s.kalkan = true; if (ses) b.yap(k, 'kalkanını açtı', 'enerjiac'); }
function hasar(b, k, n, neden) {
  const d = b.d, s = d.s[k]; if (s.elendi || s.tamir || n <= 0) return; s.g -= n;
  b.yap(k, `${neden ? `${neden}, ` : ''}${n} hasar aldı, gövdesi ${Math.max(0, s.g)}`, 'govdecarp', `${neden ? `${buyuk(neden)}, ` : ''}${n} hasar aldın, gövden ${Math.max(0, s.g)}`);
  if (s.g > 0) return;
  if (!acik(b, 'elenme')) { Object.assign(s, { g: 0, tamir: 1, kalkan: false }); b.yap(k, 'dağıldı, bir tur tamirde bekleyecek', 'patlama', 'Gemin dağıldı, bir tur tamirde bekleyeceksin'); return; }
  s.elendi = true; s.g = 0; s.el = []; [...d.dis, ...d.ic].forEach((q) => { if (q.sahip === k) Object.assign(q, { sahip: -1, sv: 1 }); });
  b.yap(k, 'gemisini yitirdi, elendi', 'patlama', 'Gemini yitirdin, elendin'); d.kuyruk = d.kuyruk.filter((q) => q.k !== k);
}
// Tek hedefli saldırı: gizlenme, kalkan. true → işledi
function vurulur(b, k, t) {
  const d = b.d, s = d.s[t];
  if (s.gemi === 'hayalet' && d.turNo - s.gizTur >= 3) { s.gizTur = d.turNo; b.yap(t, 'saldırıdan gizlendi', 'dumanbomba', 'Saldırıdan gizlendin'); return false; }
  if (s.kalkan) { s.kalkan = false; b.yap(t, 'saldırıyı kalkanıyla tuttu', 'zirhkir'); if (sv(s, 'kalkan') >= 3 && d.s[k].kr) { kredi(d.s[k], -1); kredi(s, 1); b.yap(t, `${b.ad(k)} oyuncusundan 1 kredi çaldı`); } return false; }
  return true;
}
const yasakli = (b, c) => b.ayar[`y_${c}`] === 'kapali' || b.ayar[`t_${KART[c][1]}`] === 'kapali';
function cek(b, k, n = 1) {
  const s = b.d.s[k], h = b.d.havuz; if (s.elendi || !h.length) return; const l = [];
  for (let i = 0; i < n; i++) { const c = b.sec(h); s.el.push(c); l.push(c); }
  b.ozel(k, `${l.map((c) => KART[c][0]).join(', ')} geldi.`, 'cek'); fazla(b, k);
}
function kartVer(b, k, c) { b.d.s[k].el.push(c); b.ozel(k, `${KART[c][0]} geldi.`, 'cek'); fazla(b, k); }
function fazla(b, k) { const d = b.d; if (d.s[k].el.length > elSiniri(d.s[k]) && !d.kuyruk.some((q) => q.t === 'at' && q.k === k)) d.kuyruk.push({ k, t: 'at' }); }
function dusur(b, k) { const s = b.d.s[k]; if (!s.el.length) return false; const [c] = s.el.splice(b.tam(s.el.length), 1); b.yap(k, 'bir kartını yitirdi', 'kart', `${KART[c][0]} kartını yitirdin`); return true; }
function yukselt(b, k, m, sinir = 99) { const s = b.d.s[k]; if (s.m[m] >= sinir || (m === 'lazer' && s.m[m] >= 3) || (!acik(b, 'sinirsiz') && s.m[m] >= 3)) return false; s.m[m]++; if (m === 'kalkan' && s.m[m] > 3) govde(s, 1); b.yap(k, `${MODUL[m].toLocaleLowerCase('tr')} modülünü ${s.m[m]}. seviyeye yükseltti`, 'havalianahtar', `${MODUL[m]} ${s.m[m]}. seviyeye çıktı`); return true; }
const enDusuk = (s) => [...MOD].sort((x, y) => s.m[x] - s.m[y])[0], enYuksek = (s) => [...MOD].sort((x, y) => s.m[y] - s.m[x])[0];
function dronEkle(b, k, t) {
  const s = b.d.s[k], yuva = s.gemi === 'komuta' ? 3 : 2; if (s.dr.some((x) => x.t === t)) { kredi(s, 2); b.yap(k, `${DRONE[t][0]} zaten var diye 2 kredi aldı`, 'sandik', `${DRONE[t][0]} sende var, 2 kredi aldın`); return; }
  if (s.dr.length >= yuva) { const x = s.dr.shift(); b.yap(k, `${DRONE[x.t][0]} yerine ${DRONE[t][0]} aldı`, 'dronevizilti'); } else b.yap(k, `${DRONE[t][0]} aldı`, 'dronevizilti'); s.dr.push({ t, n: 0 });
}
function sahiplen(b, k, q) {
  const d = b.d, s = d.s[k], l = bolgeler(d, k); if (l.length >= BOLGE) { const x = l.sort((x, y) => x[0].al - y[0].al)[0][0]; Object.assign(x, { sahip: -1, sv: 1 }); b.yap(k, `${ad(x)} bölgesini bıraktı`); }
  const ilk = !q.ilk; Object.assign(q, { sahip: k, sv: 1, ilk: true, al: ++d.alNo }); puan(d, k, 2); b.yap(k, `${ad(q)} bölgesini aldı, 2 puan`, 'damga', `${ad(q)} senin oldu, 2 puan`);
  if (ilk && q.id === 'd15') cek(b, k); if (ilk && q.id === 'i3') yukselt(b, k, enDusuk(s));
}
// Bölgenin tur başı geliri: [kredi, puan]
function gelir(d, q, kat) {
  const u = q.sv - 1; if (q.durdu) return [0, 0];
  if (q.id === 'd22') return [0, 1 + u]; if (q.id === 'i9') return [3 + u, 1]; if (q.id === 'i15') return [2 + u, 2]; if (q.id === 'd1') return [2 + u + (d.dongu === 1 ? 2 : 0), 0]; return kat ? [2 + u, 1] : [1 + u, 0];
}

// ---- Kara Delik
const kdVar = (b) => b.ayar.kd !== 'kapali';
const kdKorur = (d, k) => { const s = d.s[k]; return s.kdKalkan > 0 || (kareS(d, s).id === 'i13' && kareS(d, s).sahip === k); };
function kdOynat(b, n) { const d = b.d; if (!kdVar(b)) return; for (let i = 0; i < Math.abs(n); i++) { d.kd = mod_(d.kd + Math.sign(n), 16); kdBak(b); } }
function kdBak(b, tek) {
  const d = b.d; if (!kdVar(b)) return;
  for (const k of tek === undefined ? canli(d) : [tek]) {
    const s = d.s[k]; if (s.kat !== 1 || s.yer !== d.kd || s.elendi || s.tamir || s.kdTur === d.turNo || kdKorur(d, k)) continue;
    s.kdTur = d.turNo; const kp = kapiYakin(karsi(1, s.yer));
    if (s.kalkan && sv(s, 'kalkan') >= 2) { s.kalkan = false; Object.assign(s, { kat: 0, yer: 0 }); b.yap(k, 'Kara Delik\'e girdi, kalkanı kurtardı, dış kata savruldu', 'vakum', 'Kara Delik\'e girdin, kalkanın kurtardı. Dış kat 0. karedesin'); if (d.ak === k) d.kalan = 0; continue; }
    Object.assign(s, { kat: 0, yer: kp }); if (d.ak === k) d.kalan = 0;
    if (sv(s, 'kalkan') >= 3) { b.yap(k, 'Kara Delik\'ten zararsız çıktı, dış kata savruldu', 'vakum', `Kara Delik zarar vermedi. Dış kat ${kp}. karedesin`); continue; }
    puan(d, k, -1); b.yap(k, 'Kara Delik\'e düştü, 1 puan yitirdi', 'vakum', `Kara Delik'e düştün, 1 puan gitti. Dış kat ${kp}. karedesin`); hasar(b, k, 3);
  }
}
function donder(b, n) { const d = b.d, l = DONEN.map((i) => d.ic[i]); DONEN.forEach((i, j) => { d.ic[i] = l[mod_(j - n, 12)]; }); }

// ---- hareket
function yerles(b, k, kat, yer) { const s = b.d.s[k]; s.kat = kat; s.yer = mod_(yer, YER[kat]); }
const zarM = (b, k, s) => { const m = sv(s, 'motor'); return (m >= 3 ? 2 : m === 2 ? 1 : 0) + (m >= 4 ? Math.floor((m - 2) / 2) : 0) + (b.d.dongu === 1 && s.kat === 0 ? 1 : 0) + (s.tunel ? 2 : 0); };
const kapiUcret = (s, durdu) => (agir(s) ? 1 : 0) + (durdu || sv(s, 'motor') >= 2 ? 0 : 1);
const kapiAcik = (s, durdu) => !s.kapiKilit && s.kr >= kapiUcret(s, durdu);
// Kareye giriş: engeller ve geçiş etkileri. true → burada durur
function gir(b, k, atla) {
  const d = b.d, s = d.s[k], q = kareS(d, s); let dur = false;
  if (!atla && !s.kat && q.id === 'd9' && q.sahip >= 0 && !dost(d, q.sahip, k) && s.kr && !s.gorunmez) { kredi(s, -1); kredi(d.s[q.sahip], 1); b.yap(k, `Mıknatıs Kuşağı'ndan geçerken 1 kredisini ${b.ad(q.sahip)} oyuncusuna kaptırdı`, 'miknatis', `Mıknatıs Kuşağı 1 kredini çekti`); }
  if (q.id === 'd23' && q.sahip === k) s.tunel2 = 1;
  const e = q.engel; if (!e || (e.kim >= 0 && dost(d, e.kim, k))) return false;
  const siyril = (yz, soz) => { if (b.r() < yz) { b.yap(k, soz); return true; } return false; };
  if (e.t === 'mayin') {
    if (s.gorunmez || s.zirhli) return false; if (s.gemi === 'hayalet' && siyril(0.6, 'mayının yanından hayalet gibi geçti')) return false; if (MOD.every((m) => s.m[m] < 3) && siyril(0.5, 'hafif gemisiyle mayından sıyrıldı')) return false;
    q.engel = null; if (s.kalkan) { s.kalkan = false; b.yap(k, 'mayına çarptı, kalkanı tuttu', 'zirhkir'); return false; } hasar(b, k, 2, 'mayına çarptı'); dur = true;
  } else if (e.t === 'capa') { if (s.gemi === 'hayalet' && siyril(0.6, 'çapadan sıyrıldı')) return false; if (!s.yavas) { s.yavas = 1; b.yap(k, 'çekim çapasına takıldı, sonraki tur yavaş', 'gucgit', 'Çekim çapasına takıldın, sonraki tur yavaşsın'); } } else if (e.t === 'gumruk') {
    if (s.kr >= 2) { kredi(s, -2); b.yap(k, 'gümrük kilidine 2 kredi ödedi', 'parasay'); } else if (dusur(b, k)) b.yap(k, 'gümrük kilidini kartıyla geçti'); else { b.yap(k, 'gümrük kilidinde durdu', 'gisebar'); dur = true; }
  } else if (e.t === 'meteor') { q.engel = null; if (s.kalkan) { s.kalkan = false; b.yap(k, 'meteoru kalkanıyla tuttu', 'zirhkir'); } else hasar(b, k, 1, 'meteora çarptı'); }
  return dur;
}
function yuru(b) {
  const d = b.d, k = d.ak, s = d.s[k];
  while (d.kalan > 0 && !s.elendi && !s.tamir) {
    s.yer = mod_(s.yer + d.yon, YER[s.kat]); d.kalan--; if (s.kat === 0 && s.yer === 0 && d.yon > 0) cek(b, k);
    if (gir(b, k)) d.kalan = 0;
    if (d.kalan && KAPI[s.kat].includes(s.yer) && kapiAcik(s, false)) { d.kuyruk.push({ k, t: 'kapi', gec: true }); return; }
  }
  d.adim = 'kare'; if (!s.elendi && !s.tamir) b.yap(k, `${KATAD[s.kat].toLocaleLowerCase('tr')} ${s.yer}. kareye geldi: ${ad(kareS(d, s))}`, 'roketates', `${KATAD[s.kat]} ${s.yer}. kare, ${ad(kareS(d, s))}`);
}
function zipla(b, k, kat, yer) { const d = b.d; yerles(b, k, kat, yer); gir(b, k, true); if (k === d.ak) { d.kalan = 0; d.adim = 'yuru'; } }

// ---- kare etkisi
const vergi = (d, k, q, kat) => (kat ? 3 : 2) + q.sv - 1 << (d.s[q.sahip].vergi2 ? 1 : 0);
const alBedel = (kat) => (kat ? 4 : 3), eleBedel = (d, k, q) => (q.id === 'i15' ? 7 : 5) + (q.sv > 1 ? 3 : 0) - (d.s[k].gemi === 'madenci' ? 1 : 0);
function kareEtki(b) {
  const d = b.d, k = d.ak, s = d.s[k]; if (s.elendi || s.tamir) return;
  kdBak(b, k); if (s.elendi || s.tamir) return; const q = kareS(d, s), sor = (t, x) => d.kuyruk.push({ k, t, ...x });
  switch (tip(q)) {
    case 'kapi': kredi(s, 2); if (s.gemi === 'korvet') puan(d, k, 1); b.yap(k, '2 kredi aldı', 'madenipara'); if (kapiAcik(s, true)) sor('kapi'); break;
    case 'sektor': sektor(b, k, q); break;
    case 'kozmik': if (q.id === 'd11') { if (s.kalkan) { s.kalkan = false; b.yap(k, 'radyasyonu kalkanıyla tuttu', 'zirhkir'); } else hasar(b, k, 2, 'radyasyona girdi'); if (s.elendi || s.tamir) return; } kozmik(b, k); cek(b, k); break;
    case 'tamir': tamir(b, k, q); break;
    case 'solucan': { const [kt, y] = bul(d, q.id === 'i2' ? 'i10' : 'i2'); s.kat = kt; s.yer = y; puan(d, k, 2 + (s.gemi === 'korvet' ? 1 : 0)); b.yap(k, `solucan deliğinden geçti, iç kat ${y}. karede, ${s.gemi === 'korvet' ? 3 : 2} puan`, 'solucan', `Solucan deliğinden geçtin, iç kat ${y}. karedesin, ${s.gemi === 'korvet' ? 3 : 2} puan`); kdBak(b, k); break; }
    case 'cekirdek': puan(d, k, 4); b.yap(k, 'çekirdek madeninden 4 puan aldı', 'kristal'); break;
    case 'dusman': if (acik(b, 'kesifdusman')) { const l = q.id === 'i11' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], x = b.sec(l), u = DUSMAN[x]; b.yaz(`${b.ad(k)} karşısında ${u[0]}, gücü ${u[1]}.`, 'kukreme', { [k]: `Karşında ${u[0]}. Gücü ${u[1]}. Yenilirsen ${u[2]}, yenersen ${u[3]}.` }); sor('savas', { u: x }); } break;
    default: if (acik(b, 'kesifdusman')) kesif(b, k);
  }
}
function tamir(b, k, q) { const s = b.d.s[k], n = q.id === 'i7' ? 4 : 3; govde(s, n); s.emp = 0; s.yavas = 0; if (q.id === 'd21') s.gozlem = 2; b.yap(k, `tamir oldu, gövdesi ${s.g}`, 'tamir', `Tamir oldun, gövden ${s.g}`); if (s.el.length < 2) cek(b, k); }
function sektor(b, k, q) {
  const d = b.d, s = d.s[k], sor = (t, x) => d.kuyruk.push({ k, t, ...x }), baska = q.sahip >= 0 && !dost(d, q.sahip, k);
  if (s.sahte && q.sahip < 0) { s.sahte = 0; kredi(s, -2); b.yap(k, 'sahte sinyale aldandı, 2 kredi yitirdi', 'cizirti'); }
  if (baska && !s.gorunmez) {
    if (s.zirhli) b.yap(k, 'zırhlı gövdesiyle vergi ödemedi'); else { const n = Math.min(s.kr, vergi(d, k, q, s.kat)); kredi(s, -n); kredi(d.s[q.sahip], n); b.yap(k, `${b.ad(q.sahip)} oyuncusuna ${n} kredi vergi ödedi`, 'parasay'); }
    if (q.id === 'd3' && !s.kalkan && !s.yavas) { s.yavas = 1; b.yap(k, 'buzda yavaşladı', 'svbuz', 'Buzda yavaşladın, sonraki turun yarım hız'); }
    if (q.id === 'd17' && !s.kalkan) dusur(b, k); if (q.id === 'i1' && !s.kalkan) hasar(b, k, 1, 'radyasyona girdi'); if (s.elendi || s.tamir) return;
    if (s.kr >= eleBedel(d, k, q)) sor('ele');
  } else if (q.sahip < 0) { if (s.kr >= alBedel(s.kat)) sor('satin'); } else if (q.sahip === k) { if (q.id === 'd13') kalkanAc(b, k); if (q.sv < 2 && s.kr >= 4) sor('us'); }
  if (q.id === 'd10' && s.el.length) sor('kargo');
  if (q.id === 'd19') { const t = enYakin(d, k, hedefli(d, k).filter((i) => d.s[i].kat === s.kat)); if (t !== undefined) { b.yap(k, `topçu kulesinden ${b.ad(t)} oyuncusuna ateş etti`, 'patlama'); if (vurulur(b, k, t)) hasar(b, t, 2); } }
}
function kozmik(b, k, c) {
  const d = b.d, s = d.s[k]; if (c === undefined) { const l = KOZMIK.map((_, i) => i).flatMap((i) => (d.dongu === 2 && KOZMIK[i][1] === 1 ? [i, i] : [i])); c = b.sec(l); }
  b.yaz(`${b.ad(k)} kozmik olay açtı: ${KOZMIK[c][0]}, ${KOZMIK[c][2]}.`, KOZMIK[c][1] < 0 ? 'alarm' : 'cizirti', { [k]: `Kozmik olay: ${KOZMIK[c][0]}, ${KOZMIK[c][2]}.` });
  if (KOZMIK[c][1] < 0 && sv(s, 'sensor') >= 2 && s.kr >= 2 && !d.tur.sensor) { d.kuyruk.unshift({ k, t: 'sensor', c }); return; }
  olay(b, k, c);
}
const z6 = (b, k) => { const z = b.tam(6) + 1; b.yap(k, `${z} attı`, 'zar'); return z; };
function olay(b, k, c) {
  const d = b.d, s = d.s[k], T = (i) => d.s[i], can = canli(d).filter((i) => !T(i).tamir), sor = (t, x) => d.kuyruk.unshift({ k, t, ...x });
  switch (c) {
    case 0: kredi(s, 3); puan(d, k, 2); break; case 1: can.forEach((i) => { if (!T(i).kat) T(i).kalkan = false; hasar(b, i, 1, 'güneş patlamasında'); }); break; case 2: cek(b, k, 2); break; case 3: if (s.kr >= 3 && s.el.length) sor('korsan'); else if (s.el.length) dusur(b, k); else kredi(s, -3); break;
    case 4: d.tur.ekZar = (d.tur.ekZar || 0) + 1; if (d.tur.ekZar < 4) { const n = z6(b, k) + zarM(b, k, s); Object.assign(d, { kalan: n, yon: 1, adim: 'yuru' }); } break;
    case 5: if (s.kalkan) { s.kalkan = false; b.yap(k, 'kalkanını yitirdi', 'zirhkir'); } else s.yavas = 1; break; case 6: { const l = bosSektor(d); if (l.length) sahiplen(b, k, b.sec(l)); break; }
    case 7: if (z6(b, k) >= 4) puan(d, k, 3); else { yerles(b, k, 1, b.tam(16)); b.yap(k, `iç kat ${s.yer}. kareye çekildi`, 'vakum'); kdBak(b, k); } break;
    case 8: { const l = [...can].sort((x, y) => T(x).kr - T(y).kr), son = l[l.length - 1]; kredi(T(l[0]), 4); b.yap(l[0], '4 kredi aldı', 'madenipara'); if (son !== l[0]) { kredi(T(son), -2); b.yap(son, '2 kredi yitirdi'); } break; }
    case 9: sor('catlak'); break; case 10: yukselt(b, k, enDusuk(s)); break; case 11: kdOynat(b, 2); break; case 12: kredi(s, 4); dronEkle(b, k, b.sec(STANDART)); break;
    case 13: can.filter((i) => T(i).kat && sv(T(i), 'kalkan') < 2).forEach((i) => hasar(b, i, 2, 'radyasyon sızıntısında')); break; case 14: if (s.kr >= 3 || s.g > 2) sor('tuccar'); break; case 15: can.forEach((i) => dusur(b, i)); break;
    case 16: s.harita = 2; puan(d, k, 2); break; case 17: { const l = [...can].sort((x, y) => T(y).p - T(x).p); if (l.length > 1) { const y = l[l.length - 1]; kredi(T(y), 3); b.yap(y, '3 kredi buldu', 'madenipara'); hasar(b, l[0], 2, 'enkaza çarptı'); } break; }
    case 18: s.hologram = 1; break; case 19: s.sarj = 1; break; case 20: { const l = can.filter((i) => T(i).kat && kdVar(b) && !kdKorur(d, i)).sort((x, y) => uz(1, T(x).yer, d.kd) - uz(1, T(y).yer, d.kd))[0]; if (l !== undefined) { const q = T(l); for (let i = 0; i < 2 && q.kat && q.yer !== d.kd; i++) q.yer = mod_(q.yer + (mod_(d.kd - q.yer, 16) <= 8 ? 1 : -1), 16); b.yap(l, 'Kara Delik\'e doğru çekildi', 'vakum'); kdBak(b, l); } break; }
    case 21: { const n = bolgeler(d, k).length; kredi(s, n); govde(s, n); break; } case 22: { const l = [...can].map((i) => [i, enYuksek(T(i))]).sort((x, y) => T(y[0]).m[y[1]] - T(x[0]).m[x[1]])[0]; if (T(l[0]).m[l[1]] >= 3) { T(l[0]).kapaliM[l[1]] = 1; b.yap(l[0], `bir tur ${MODUL[l[1]].toLocaleLowerCase('tr')} modülünü kullanamaz`, 'gucgit', `${MODUL[l[1]]} modülün bir tur çalışmaz`); } break; }
    case 23: if (s.kalkan) puan(d, k, 2); else kalkanAc(b, k); break;
    case 24: { const t = hedefli(d, k).find((i) => T(i).kat !== s.kat && (s.kat ? karsi(0, T(i).yer) === s.yer : karsi(0, s.yer) === T(i).yer)); if (t !== undefined) { const x = b.tam(6) + 1, y = b.tam(6) + 1; b.yaz(`${b.ad(k)} ${x}, ${b.ad(t)} ${y} attı.`, 'zar'); if (x !== y) { const w = x > y ? k : t, l = x > y ? t : k, n = Math.min(2, T(l).kr); kredi(T(l), -n); kredi(T(w), n); b.yap(w, `${n} kredi aldı`, 'madenipara'); } } break; }
    case 25: { const t = [...can].sort((x, y) => T(x).g - T(y).g)[0]; govde(T(t), 3); kredi(T(t), 2); b.yap(t, '3 gövde, 2 kredi aldı', 'tamir'); break; } case 26: donder(b, -1); kdBak(b); break; case 27: kredi(s, 5); puan(d, k, 1); break; case 28: can.filter((i) => MOD.some((m) => T(i).m[m] >= 4)).forEach((i) => hasar(b, i, 2, 'aşırı ısındı')); break;
    default: { const z = z6(b, k); if (z === 6) puan(d, k, 6); else if (z === 1) hasar(b, k, 2); else kredi(s, 2); }
  }
}
function kesif(b, k) {
  const d = b.d, s = d.s[k], x = b.tam(18), sor = (t, y) => d.kuyruk.unshift({ k, t, ...y }), dus = (m) => { if (s.m[m] > 1) { s.m[m]--; b.yap(k, `${MODUL[m].toLocaleLowerCase('tr')} modülü ${s.m[m]}. seviyeye düştü`, 'gucgit', `${MODUL[m]} ${s.m[m]}. seviyeye düştü`); } };
  b.yaz(`Keşif yapılıyor. ${b.ad(k)} buldu: ${KESIF[x][0]}, ${KESIF[x][1]}.`, 'sonarvur', { [k]: `Keşif yapılıyor. ${KESIF[x][0]}: ${KESIF[x][1]}.` });
  switch (x) {
    case 0: puan(d, k, 5); cek(b, k); break; case 1: sor('modul'); break; case 2: s.emp = 2; s.kilitOdul = 1; break; case 3: dus(enYuksek(s)); break; case 4: { const l = MOD.filter((m) => s.m[m] > 1); if (l.length) { const m = b.sec(l); if (s.kr >= 3) sor('girdap', { m }); else dus(m); } break; }
    case 5: s.emp = 1; hasar(b, k, 1); break; case 6: { const yuva = s.gemi === 'komuta' ? 3 : 2; if (s.dr.length >= yuva) kredi(s, 4); else sor('drone', { l: [...STANDART, ...NADIR].filter((t) => !s.dr.some((y) => y.t === t)) }); break; } case 7: kredi(s, 6); puan(d, k, 2); break;
    case 8: if (s.kalkan) { s.kalkan = false; b.yap(k, 'kalkanını yitirdi', 'zirhkir'); } else hasar(b, k, 3); break; case 9: sor('goz'); break; case 10: s.kdKalkan = 3; puan(d, k, 2); break; case 11: if (z6(b, k) >= 4) { puan(d, k, 4); kredi(s, 3); } else hasar(b, k, 2); break;
    case 12: s.g = tavan(s); kalkanAc(b, k); break; case 13: { const n = bolgeler(d, k).length; if (s.kr >= n) kredi(s, -n); else { s.kr = 0; hasar(b, k, 1); } break; } case 14: sor('isinla'); break; case 15: s.kapaliM.sensor = 2; s.yavas = 1; break; case 16: cek(b, k, 2); kredi(s, 2); break;
    default: { const z = z6(b, k); if (z >= 5) puan(d, k, 6); else if (z >= 3) kredi(s, 3); else { s.emp = 2; hasar(b, k, 2); } }
  }
}
function savas(b, k, u, c) {
  const d = b.d, s = d.s[k], x = DUSMAN[u]; let ek = Math.min(2, s.m.lazer - 1); if (c) { s.el.splice(s.el.indexOf(c), 1); ek += 2; b.yap(k, `${KART[c][0]} kartını yaktı`, 'alevparla'); }
  const z = b.tam(6) + 1, t = z + ek; b.yap(k, `${z} attı${ek ? `, toplam ${t}` : ''}`, 'zar'); const H = (n) => { if (s.kalkan) { s.kalkan = false; b.yap(k, 'hasarı kalkanıyla tuttu', 'zirhkir'); } else hasar(b, k, n); };
  if (t >= x[1]) {
    b.yap(k, `${x[0]} karşısında kazandı: ${x[3]}`, 'kontrolhey');
    [() => { kredi(s, 2); cek(b, k); }, () => { kredi(s, 2); puan(d, k, 1); }, () => { govde(s, 2); puan(d, k, 2); }, () => { kartVer(b, k, 'A1'); puan(d, k, 2); }, () => { kalkanAc(b, k); kredi(s, 2); }, () => { kredi(s, 4); puan(d, k, 3); }, () => { puan(d, k, 3); cek(b, k); }, () => yukselt(b, k, enDusuk(s)), () => { puan(d, k, 4); dronEkle(b, k, b.sec([...STANDART, ...NADIR])); }, () => { puan(d, k, 5); kredi(s, 4); kalkanAc(b, k); }][u]();
  } else {
    b.yap(k, `${x[0]} karşısında yenildi`, 'patlama');
    [() => kredi(s, -1), () => H(1), () => { s.yavas = 1; H(1); }, () => H(2), () => { s.kalkan = false; hasar(b, k, 1); }, () => { kredi(s, -2); H(2); }, () => H(2), () => H(3), () => { s.emp = 1; H(2); }, () => { kredi(s, -2); H(3); }][u]();
  }
}
function itDalasi(b) {
  const d = b.d, k = d.ak, s = d.s[k]; if (s.elendi || s.tamir) return; const ay = canli(d).filter((i) => i !== k && !d.s[i].tamir && d.s[i].kat === s.kat && d.s[i].yer === s.yer);
  for (const t of ay.filter((i) => dost(d, i, k))) { govde(s, 1); govde(d.s[t], 1); b.yap(k, `${b.ad(t)} oyuncusuyla buluştu, ikisi de 1 gövde onarıldı`, 'havalianahtar', `${b.ad(t)} oyuncusuyla buluştun, ikiniz de 1 gövde onarıldınız`); }
  if (!acik(b, 'dalas') || s.gorunmez) return; const t = ay.find((i) => !dost(d, i, k) && !d.s[i].gorunmez); if (t === undefined) return;
  const x = b.tam(6) + 1, y = b.tam(6) + 1; b.yaz(`İt dalaşı: ${b.ad(k)} ${x}, ${b.ad(t)} ${y}.`, 'govdecarp'); if (x === y) return void b.yaz('Kimse üstün gelemedi.');
  const w = x > y ? k : t, l = x > y ? t : k, q = d.s[l]; if (q.kr) { kredi(q, -1); kredi(d.s[w], 1); } b.yap(w, 'it dalaşını kazandı', undefined); q.yer = mod_(q.yer - 1, YER[q.kat]); if (q.kalkan) { q.kalkan = false; b.yap(l, 'hasarı kalkanıyla tuttu', 'zirhkir'); } else hasar(b, l, 2, 'dalaşı yitirdi'); if (!q.elendi && !q.tamir) kdBak(b, l);
}

// ---- tur akışı
function gelirTopla(b, k, sinir) {
  const d = b.d, s = d.s[k], l = bolgeler(d, k); let kr = 0, p = 0; for (const [q, kat] of l) { const [x, y] = gelir(d, q, kat); kr += x; p += y; } if (s.gemi === 'madenci' && !sinir) kr += Math.min(3, l.length); if (sinir) kr = Math.min(sinir, kr);
  kredi(s, kr); puan(d, k, p); return [kr, p];
}
function drones(b, k, hepsiMi) {
  const d = b.d, s = d.s[k]; if (s.emp && !hepsiMi) return; if (s.drUyku) { return; }
  for (const x of [...s.dr]) {
    x.n++; const iki = x.n % 2 === 0; if (s.elendi) return;
    if (x.t === 'tamir' && s.g < tavan(s)) govde(s, 1); else if (x.t === 'maden') kredi(s, 1); else if (x.t === 'saldiri') { const l = yakin(d, k, 3); if (l.length) { const t = b.sec(l); b.yap(k, `Saldırı Dronu'yla ${b.ad(t)} oyuncusuna ateş etti`, 'elektrikark'); if (vurulur(b, k, t)) hasar(b, t, 1); } } else if (x.t === 'kalkan' && iki) kalkanAc(b, k); else if (x.t === 'casus' && iki) { const t = yakin(d, k, 4).find((i) => d.s[i].kr); if (t !== undefined) { kredi(d.s[t], -1); kredi(s, 1); b.yap(k, `Casus Dronu'yla ${b.ad(t)} oyuncusundan 1 kredi çaldı`, 'telsizbip'); } } else if (x.t === 'kesif' && x.n % 3 === 0) { cek(b, k); for (let i = 1; i < 4; i++) { const q = kareAt(d, s.kat, mod_(s.yer + i, YER[s.kat])); if (q.engel && q.engel.t === 'mayin' && !dost(d, q.engel.kim, k)) { q.engel = null; b.yap(k, 'önündeki mayını temizledi', 'telsizbip'); } } } else if (x.t === 'cekim' && kdVar(b) && s.kat && uz(1, s.yer, d.kd) <= 2) { d.kd = mod_(d.kd + (mod_(d.kd - s.yer, 16) <= 8 ? 1 : -1), 16); b.yap(k, 'Çekim Dronu\'yla Kara Delik\'i itti', 'vakum'); } else if (x.t === 'cekirdek' && iki) puan(d, k, 1);
  }
}
function basla(b, k) {
  const d = b.d, s = d.s[k]; Object.assign(d, { ak: k, sira: k, adim: 'hazir', kalan: 0, yon: 1, tur: { kart: 0, vur: [], emp: s.emp > 0, yavas: s.yavas > 0 } });
  Object.assign(s, { gorunmez: 0, vergi2: 0, tunel: s.tunel2 || 0, tunel2: 0, bozuk: 0 }); s.tur++; if (s.cd) s.cd--; if (s.gozlem) s.gozlem--; if (s.harita) s.harita--;
  if (s.tamir) { Object.assign(s, { tamir: 0, g: 4, kat: 0, yer: 0, emp: 0, yavas: 0 }); b.yap(k, 'tamirden çıktı, dış kat 0. karede', 'tamir', 'Gemin onarıldı, dış kat 0. karedesin. Bu tur bekliyorsun'); d.adim = 'son'; return; }
  for (let i = -2; i <= 2; i++) { const e = kareAt(d, s.kat, mod_(s.yer + i, YER[s.kat])).engel; if (e && e.t === 'bozucu' && !dost(d, e.kim, k)) s.bozuk = 1; }
  const o = [s.kr, s.p]; gelirTopla(b, k); if (sv(s, 'sensor') >= 4 && b.r() < Math.min(0.75, 0.15 * (sv(s, 'sensor') - 3))) kredi(s, 1);
  drones(b, k); if (sv(s, 'kalkan') >= 2 && s.tur % 3 === 0) kalkanAc(b, k);
  if (s.kr > o[0] || s.p > o[1]) b.yap(k, `gelir topladı, ${s.kr} kredisi, ${s.p} puanı var`, 'madenipara', `${s.kr > o[0] ? `${s.kr - o[0]} kredi` : ''}${s.kr > o[0] && s.p > o[1] ? ', ' : ''}${s.p > o[1] ? `${s.p - o[1]} puan` : ''} gelir. ${s.kr} kredin, ${s.p} puanın var`, 'diger');
  if (kdVar(b) && s.kat && !kdKorur(d, k) && sv(s, 'kalkan') < 2 && uz(1, s.yer, d.kd) <= (agir(s) ? 2 : 1)) hasar(b, k, 1, 'Kara Delik\'in çekiminde');
  if (s.elendi || s.tamir) d.adim = 'son'; else if (s.emp) b.yap(k, 'kilitli, bu tur gidemez', 'elektrikark', 'Gemin kilitli, bu tur gidemezsin');
}
function turSonu(b) {
  const d = b.d, k = d.ak, s = d.s[k];
  if (d.tur.emp && s.emp) { s.emp--; if (!s.emp && s.kilitOdul) { s.kilitOdul = 0; puan(d, k, 4); b.yap(k, 'M87 kilidinden çıktı, 4 puan aldı', 'kontrolhey'); } if (!s.emp) s.empBag = 2; } if (d.tur.yavas && s.yavas) s.yavas--; if (s.empBag) s.empBag--;
  for (const x of ['zirhli', 'kdKalkan', 'kapiKilit', 'drUyku', 'sarj', 'yariFiyat']) if (s[x]) s[x]--; for (const m of MOD) if (s.kapaliM[m] && s.kapaliM[m] !== d.tur[`k_${m}`]) s.kapaliM[m]--;
  let x = k; do { x = b.sonraki(x); if (x === d.ilk) { d.yeniTur = true; } } while (d.s[x].elendi && x !== k);
  d.gelecek = x; if (d.yeniTur) { d.yeniTur = false; turDon(b); }
  if (b.m.durum === 'oynaniyor') { d.adim = 'gec'; }
}
function turDon(b) {
  const d = b.d; if (bitisBak(b)) return; d.turNo++; [...d.dis, ...d.ic].forEach((q) => { if (q.engel && q.engel.tur && --q.engel.tur <= 0) q.engel = null; if (q.durdu) q.durdu--; });
  if (kdVar(b)) { kdOynat(b, b.ayar.kd === 'hizli' ? 2 : 1); b.yaz(`${d.turNo}. tur. Kara Delik iç kat ${d.kd}. karede.`, 'vakum'); }
  if (acik(b, 'donus') && d.turNo % 3 === 1 && d.turNo > 1) { donder(b, 2); b.yaz('Yörünge kayması! İç kat iki kare döndü.', 'carkdon'); kdBak(b); }
  if (d.dongu === 3) { const l = [...d.dis, ...d.ic].filter((q) => !q.engel && tip(q) !== 'kapi'); if (l.length) { const q = b.sec(l); q.engel = { t: 'meteor', kim: -1, tur: 4 }; b.yaz(`${ad(q)} üstüne meteor düştü.`, 'kayadus'); } }
  if (d.turNo % 4 === 1 && d.turNo > 1) {
    if (acik(b, 'dongu')) { d.dongu = (d.dongu + 1) % 4; b.yaz(`Galaktik döngü: ${DONGU[d.dongu][0]}, ${DONGU[d.dongu][1]}.`, ['enerjiac', 'ruzgartunel', 'simsek', 'kayadus'][d.dongu]); }
    if (acik(b, 'ihale') && canli(d).filter((i) => d.s[i].kr >= 2).length) { d.ihale = { o: b.tam(5), t: {} }; b.yaz(`Galaktik ihale: ${IHALE[d.ihale.o]}. Gizli teklifler alınıyor.`, 'tokmak'); canli(d).filter((i) => d.s[i].kr >= 2).forEach((i) => d.kuyruk.push({ k: i, t: 'teklif' })); }
  }
}
function ihaleBitir(b) {
  const d = b.d, h = d.ihale; d.ihale = null; const l = Object.entries(h.t).map(([i, n]) => [+i, n]).filter((x) => x[1] && !d.s[x[0]].elendi).sort((x, y) => y[1] - x[1] || d.s[x[0]].p - d.s[y[0]].p); if (!l.length) return void b.yaz('Kimse teklif vermedi, ihale kapandı.', 'tokmak');
  const [k, n] = l[0]; kredi(d.s[k], -n); b.yap(k, `ihaleyi ${n} krediyle kazandı: ${IHALE[h.o]}`, 'tokmak');
  if (h.o === 0) dronEkle(b, k, 'cekirdek'); else if (h.o === 1) d.kuyruk.push({ k, t: 'drone', l: NADIR }); else if (h.o === 2) d.kuyruk.push({ k, t: 'modul' }); else if (h.o === 3) puan(d, k, 4); else { kartVer(b, k, 'A14'); kartVer(b, k, 'D1'); }
}
const takimP = (d, i) => (d.takimli ? hepsi(d).filter((x) => x % 2 === i % 2).reduce((a, x) => a + d.s[x].p, 0) : d.s[i].p);
function bitisBak(b) {
  const d = b.d, l = canli(d), tek = l.length && l.every((i) => dost(d, i, l[0])); if (!l.length || tek) return macBitti(b, true);
  if (!hepsi(d).some((i) => takimP(d, i) >= d.hedef) && d.turNo < TUR_SINIRI) return false; return macBitti(b, false);
}
function macBitti(b, eleme) {
  const d = b.d, ayakta = canli(d), kalanVar = (i) => (d.takimli ? ayakta.some((x) => x % 2 === i % 2) : ayakta.includes(i)), g = hepsi(d).map((i) => (eleme ? (kalanVar(i) ? 1e6 : 0) : 0) + takimP(d, i) * 1000 + (d.takimli ? 0 : bolgeler(d, i).length * 20 + d.s[i].g));
  if (d.mac === 1) { b.bitir(hepsi(d).map((i) => takimP(d, i)), { guc: g, takim: d.takimli }); return true; }
  const en = Math.max(...g), kz = hepsi(d).filter((i) => g[i] === en); kz.forEach((i) => { d.galip[i]++; }); b.yaz(`${d.macNo}. maç bitti. ${kz.map((i) => b.ad(i)).join(' ve ')} kazandı.`, 'kontrolhey', Object.fromEntries(kz.map((i) => [i, `${d.macNo}. maç bitti. Maçı kazandın.`])));
  if (d.macNo >= d.mac || Math.max(...d.galip) > d.mac / 2) { b.bitir([...d.galip], { birim: 'maç', takim: d.takimli, guc: d.galip.map((x, i) => x * 1e8 + g[i]) }); return true; } d.macNo++; b.ara('maç'); macKur(b); return true;
}
// Sorulacak şey varsa ona, yoksa sıradaki adıma geçer
function ilerle(b) {
  const d = b.d; if (b.deneme) return;
  for (let g = 0; g < 400 && b.m.durum === 'oynaniyor'; g++) {
    if (d.asama === 'gemi') return;
    const ay = canli(d); if (ay.length && ay.every((i) => dost(d, i, ay[0]))) { macBitti(b, true); continue; } if (!ay.length) { macBitti(b, true); continue; }
    if (d.kuyruk.length) { const q = d.kuyruk[0]; if (d.s[q.k].elendi || d.s[q.k].tamir && q.t !== 'teklif' || !secenek(d, q, b).length) { d.kuyruk.shift(); if (q.t === 'teklif' && !d.kuyruk.some((x) => x.t === 'teklif')) ihaleBitir(b); continue; } d.sira = q.k; d.asama = q.t; return; }
    if (d.adim === 'gec') { basla(b, d.gelecek); continue; }
    d.sira = d.ak; const s = d.s[d.ak]; if ((s.elendi || s.tamir) && ['hazir', 'yuru', 'kare', 'dalas'].includes(d.adim)) d.adim = 'son';
    if (d.adim === 'hazir') { d.asama = 'hazir'; return; } if (d.adim === 'yuru') yuru(b); else if (d.adim === 'kare') { d.adim = 'dalas'; kareEtki(b); } else if (d.adim === 'dalas') { d.adim = 'son'; itDalasi(b); } else turSonu(b);
  }
}

// ---- hazırlık hamleleri
const yari = (s, n) => (s.yariFiyat ? Math.floor(n / 2) : n);
const modBedel = (b, k, m) => { const d = b.d, s = d.s[k], x = s.m[m]; if ((m === 'lazer' || !acik(b, 'sinirsiz')) && x >= 3) return null; let n = x === 1 ? 4 : x === 2 ? 6 : 2 * x + 2; if (s.gemi === 'korvet' && m === 'motor' && !s.motorInd) n--; if (d.takimli && canli(d).some((i) => i !== k && dost(d, i, k) && d.s[i].gemi === 'komuta')) n--; return yari(s, n); };
const lazerBedel = (d, s) => yari(s, 2 + (d.dongu === 2 ? 1 : 0));
const lazerHedef = (d, k) => { const s = d.s[k], v = sv(s, 'lazer'); if (v < 2) return []; const l = yakin(d, k, 3); if (v >= 3) l.push(...hedefli(d, k).filter((i) => d.s[i].kat !== s.kat && (s.kat ? karsi(0, d.s[i].yer) === s.yer : karsi(0, s.yer) === d.s[i].yer))); return l.filter((i) => !d.tur.vur.includes(i)); };
const kacakci = (d, s) => { const [kt, y] = bul(d, 'd7'); return kareAt(d, kt, y).sahip === d.s.indexOf(s) && s.kat === kt && uz(kt, s.yer, y) <= 1; };
const engelYeri = (d, k, m = 3) => { const s = d.s[k], l = []; for (let i = -m; i <= m; i++) { const y = mod_(s.yer + i, YER[s.kat]), q = kareAt(d, s.kat, y); if (!q.engel && tip(q) !== 'kapi' && (q.sahip < 0 || q.sahip === k)) l.push([s.kat, y]); } return l; };
function kartYol(b, k, c) {
  const d = b.d, s = d.s[k], h = (l) => l.map((t) => ({ h: t })), v = hedefli(d, k), var_ = (x) => (x ? [{}] : []), yer = () => engelYeri(d, k).map(([kat, y]) => ({ y, kat }));
  if (d.dongu === 2 && c === 'D1' && !s.kr) return [];
  switch (c) {
    case 'A1': case 'A3': case 'A8': return yer(); case 'A2': return h(v.filter((i) => !d.s[i].emp && !d.s[i].empBag)); case 'A4': return kdVar(b) ? [{ o: 2 }, { o: -1 }] : []; case 'A5': return h(yakin(d, k, 4).filter((i) => d.s[i].kr)); case 'A6': return rakip(d, k).flatMap((i) => bolgeler(d, i).filter(([q]) => !q.durdu).map(([q]) => ({ q: q.id })));
    case 'A7': return h(v.filter((i) => d.s[i].kat)); case 'A9': return var_(v.some((i) => d.s[i].kr || d.s[i].el.length)); case 'A10': case 'A15': case 'A16': return h(v); case 'A11': return h(v.filter((i) => !d.tur.vur.includes(i))); case 'A12': return v.flatMap((i) => MOD.filter((m) => d.s[i].m[m] > s.m[m]).map((m) => ({ h: i, o: m }))); case 'A13': return h(v.filter((i) => d.s[i].dr.length));
    case 'A14': return s.kr >= 3 ? h(yakin(d, k, 5).filter((i) => !d.tur.vur.includes(i))) : []; case 'A17': return var_(bolgeler(d, k).length); case 'A18': return var_([1, -1].some((i) => { const q = kareAt(d, s.kat, mod_(s.yer + i, YER[s.kat])); return !q.engel && tip(q) !== 'kapi'; }));
    case 'D1': return var_(!s.kalkan); case 'D2': return var_(s.g < tavan(s)); case 'D3': return MOD.filter((m) => s.m[m] < 3).map((m) => ({ o: m })); case 'D4': return var_(s.emp || s.yavas || s.g < tavan(s)); case 'D10': return var_(s.yavas || s.g < tavan(s)); case 'D5': return var_(tip(kareS(d, s)) === 'sektor' && kareS(d, s).sahip < 0); case 'D7': { const a = canli(d).filter((i) => i !== k && dost(d, i, k)); return a.length ? a.flatMap((i) => [{ h: i, o: 'kredi' }, ...(d.s[i].kalkan ? [] : [{ h: i, o: 'kalkan' }])]) : [{}]; }
    case 'D9': return STANDART.filter((t) => !s.dr.some((x) => x.t === t)).map((t) => ({ o: t })); case 'D11': return var_(s.p >= 2); case 'D12': return var_(kdVar(b)); case 'M1': case 'M7': return var_(!s.emp); case 'M8': return var_(!s.emp && kdVar(b) && s.kat && uz(1, s.yer, d.kd) <= 3); case 'M4': case 'M6': return var_(!s.emp); case 'M5': return var_(bolgeler(d, k).length);
    case 'M9': return bolgeler(d, k).flatMap(([q, kat]) => rakip(d, k).flatMap((i) => bolgeler(d, i).filter((x) => x[1] === kat).map(([x]) => ({ q: q.id, o: x.id })))); default: return [{}];
  }
}
function kartOyna(b, k, h) {
  const d = b.d, s = d.s[k], { c } = h, T = h.h === undefined ? null : d.s[h.h], t = h.h, kon = (kat, y, e, tur) => { kareAt(d, kat, y).engel = { t: e, kim: k, tur }; };
  s.el.splice(s.el.indexOf(c), 1); d.tur.kart++; if (d.dongu === 2 && c === 'D1') kredi(s, -1);
  const ses = { A2: 'elektrikark', A4: 'vakum', A5: 'telsizbip', A7: 'solucan', A10: 'miknatis', A11: 'gucgit', A12: 'cizirti', A13: 'cizirti', A14: 'roketates', A15: 'gisebar', A16: 'cizirti', A17: 'yazarkasa', A9: 'alarm', A6: 'yikim', D2: 'enerjiac', D8: 'solucan', D9: 'dronevizilti', D11: 'yazarkasa', M1: 'roketates', M2: 'solucan', M3: 'carkdon', M7: 'roketates', M8: 'vakum', M9: 'imza', M5: 'kristal' }[c] || { S: 'elektrikark', E: 'kapankur', D: 'havalianahtar', R: 'dronevizilti', H: 'roketates' }[KART[c][1]];
  b.yap(k, `${T && !dost(d, t, k) ? `${b.ad(t)} oyuncusuna ` : ''}${KART[c][0]} oynadı`, ses);
  const saldir = (f) => { if (vurulur(b, k, t)) f(); };
  switch (c) {
    case 'A1': kon(h.kat, h.y, 'mayin', 0); b.ozel(k, `Mayın ${h.y}. karede.`); break; case 'A3': kon(h.kat, h.y, 'capa', 3); b.yaz(`${ad(kareAt(d, h.kat, h.y))} karesinde çekim çapası var.`); break; case 'A8': kon(h.kat, h.y, 'bozucu', 4); b.yaz(`${ad(kareAt(d, h.kat, h.y))} karesinde sinyal bozucu var.`); break;
    case 'A2': saldir(() => { T.emp = 1; b.yap(t, 'kilitlendi', undefined, 'Gemin kilitlendi, sonraki tur gidemezsin'); }); break; case 'A4': kdOynat(b, h.o); b.yaz(`Kara Delik iç kat ${d.kd}. karede.`); break; case 'A5': saldir(() => { const n = Math.min(3, T.kr); kredi(T, -n); kredi(s, n); b.yap(k, `${n} kredi çaldı`, 'madenipara'); }); break;
    case 'A6': { const q = [...d.dis, ...d.ic].find((x) => x.id === h.q); q.durdu = 2; b.yaz(`${ad(q)} iki tur gelir vermeyecek.`); break; } case 'A7': saldir(() => { yerles(b, t, 0, kapiYakin(karsi(1, T.yer))); b.yap(t, `dış kat ${T.yer}. kareye fırladı`); }); break;
    case 'A9': { const x = [...hedefli(d, k)].sort((x, y) => d.s[y].kr - d.s[x].kr)[0]; if (vurulur(b, k, x)) { kredi(d.s[x], -2); b.yap(x, '2 kredi yitirdi'); dusur(b, x); } break; } case 'A10': saldir(() => { T.yer = mod_(T.yer - 3, YER[T.kat]); b.yap(t, `${T.yer}. kareye itildi`); kdBak(b, t); }); break;
    case 'A11': { d.tur.vur.push(t); T.kalkan = false; const x = (q) => MOD.reduce((a, m) => a + q.m[m], 0); hasar(b, t, Math.max(1, x(T) - x(s))); break; } case 'A12': saldir(() => { T.m[h.o]--; if (T.g > tavan(T)) T.g = tavan(T); s.m[h.o]++; b.yap(k, `${MODUL[h.o].toLocaleLowerCase('tr')} modülünden bir seviye çaldı`, 'havalianahtar'); }); break; case 'A13': saldir(() => { T.drUyku = 2; }); break;
    case 'A14': kredi(s, -3); d.tur.vur.push(t); saldir(() => hasar(b, t, 3)); break; case 'A15': saldir(() => { T.kapiKilit = 1; }); break; case 'A16': saldir(() => { T.sahte = 1; }); break; case 'A17': s.vergi2 = 1; break;
    case 'A18': [1, -1].forEach((i) => { const y = mod_(s.yer + i, YER[s.kat]), q = kareAt(d, s.kat, y); if (!q.engel && tip(q) !== 'kapi') kon(s.kat, y, 'mayin', 0); }); break;
    case 'D1': kalkanAc(b, k); break; case 'D2': govde(s, 4); break; case 'D3': yukselt(b, k, h.o); break; case 'D4': s.emp = 0; s.yavas = 0; d.tur.yavas = false; govde(s, 2); break; case 'D5': sahiplen(b, k, kareS(d, s)); break; case 'D6': s.zirhli = 2; break; case 'D7': if (!T) puan(d, k, 2); else if (h.o === 'kredi') kredi(T, 3); else kalkanAc(b, t); break;
    case 'D8': { const l = []; [0, 1].forEach((kat) => kareler(d, kat).forEach((q, i) => { if (tip(q) === 'tamir') l.push([kat, i, kat === s.kat ? uz(kat, i, s.yer) : 100]); })); const x = l.sort((p, q) => p[2] - q[2])[0]; yerles(b, k, x[0], x[1]); tamir(b, k, kareS(d, s)); break; }
    case 'D9': dronEkle(b, k, h.o); break; case 'D10': govde(s, 4); s.yavas = 0; d.tur.yavas = false; break; case 'D11': kredi(s, Math.min(5, Math.floor(s.p / 2))); break; case 'D12': s.kdKalkan = Math.max(2, s.kdKalkan); break; case 'D13': s.yariFiyat = 1; break;
    case 'M1': Object.assign(d, { kalan: 5, yon: 1, adim: 'yuru' }); break; case 'M2': yerles(b, k, 1 - s.kat, karsi(s.kat, s.yer)); b.yap(k, `${KATAD[s.kat].toLocaleLowerCase('tr')} ${s.yer}. kareye geçti`); kdBak(b, k); break; case 'M3': donder(b, 2); kdBak(b); break; case 'M4': s.ciftZar = 1; break; case 'M5': { const n = bolgeler(d, k).length; puan(d, k, n); b.yap(k, `${n} puan topladı`); break; } case 'M6': s.ters = 1; break;
    case 'M7': { const x = b.tam(6) + 1, y = b.tam(6) + 1; b.yap(k, `${x} ve ${y} attı`, 'zar'); zipla(b, k, s.kat, s.yer + x + y); break; } case 'M8': puan(d, k, 2); zipla(b, k, s.kat, s.yer + 6); break;
    case 'M9': { const l = [...d.dis, ...d.ic], x = l.find((q) => q.id === h.q), y = l.find((q) => q.id === h.o), o = y.sahip; y.sahip = k; x.sahip = o; b.yaz(`${ad(x)} ile ${ad(y)} el değiştirdi.`); break; } default:
  }
}
const yetenekVar = (d, k) => { const s = d.s[k]; if (s.cd) return []; if (s.gemi === 'korvet') return s.emp ? [] : [1, 2, 3, 4, 5, 6, 7, 8].map((o) => ({ o })); if (s.gemi === 'kruvazor') return yakin(d, k, 5).some((i) => !d.tur.vur.includes(i)) ? [{}] : []; if (s.gemi === 'madenci') return bolgeler(d, k).length ? [{}] : []; if (s.gemi === 'komuta') return s.dr.length && !s.drUyku ? [{}] : []; return [{}]; };
function yetenek(b, k, h) {
  const d = b.d, s = d.s[k]; s.cd = 4; b.yap(k, `süper yeteneğini kullandı: ${GEMI[s.gemi][4]}`, { korvet: 'roketates', kruvazor: 'patlama', madenci: 'kristal', hayalet: 'dumanbomba', komuta: 'dronevizilti' }[s.gemi], `Süper yeteneğin: ${GEMI[s.gemi][4]}`);
  if (s.gemi === 'korvet') zipla(b, k, s.kat, s.yer + h.o); if (s.gemi === 'kruvazor') yakin(d, k, 5).filter((i) => !d.tur.vur.includes(i)).forEach((t) => { d.tur.vur.push(t); if (vurulur(b, k, t)) hasar(b, t, 2); }); if (s.gemi === 'madenci') { const [n, p] = gelirTopla(b, k, 6); b.yap(k, `${n} kredi${p ? `, ${p} puan` : ''} topladı`, 'madenipara'); } if (s.gemi === 'hayalet') s.gorunmez = 1; if (s.gemi === 'komuta') drones(b, k, true);
}
function hazirlik(b, k) {
  const d = b.d, s = d.s[k], l = [];
  if (d.tur.kart < 2) for (const c of new Set(s.el)) kartYol(b, k, c).forEach((x) => l.push({ k: 'kart', c, ...x }));
  for (const m of MOD) { const n = modBedel(b, k, m); if (n !== null && s.kr >= n) l.push({ k: 'mod', m }); }
  if (s.kr >= lazerBedel(d, s)) lazerHedef(d, k).forEach((h) => l.push({ k: 'lazer', h })); yetenekVar(d, k).forEach((x) => l.push({ k: 'yetenek', ...x }));
  if (s.kr >= 4) bolgeler(d, k).filter(([q]) => q.sv < 2).forEach(([q]) => l.push({ k: 'us', q: q.id }));
  const eb = 3 - (kacakci(d, s) ? 1 : 0); if (s.kr >= eb && !d.tur.engel) bolgeler(d, k).filter(([q]) => !q.engel).forEach(([q]) => ['mayin', 'capa', 'gumruk', 'bozucu'].forEach((e) => l.push({ k: 'engel', q: q.id, e })));
  const q = kareS(d, s); if (q.sahip === k && q.id === 'd5' && s.kr && !d.tur.hurda) l.push({ k: 'hurda' }); if (q.sahip === k && q.id === 'i6' && !d.tur.kule && kdVar(b)) l.push({ k: 'kule', o: 1 }, { k: 'kule', o: -1 });
  l.push({ k: s.emp ? 'bekle' : 'zar' }); return l;
}
// Kuyruktaki sorunun seçenekleri
function secenek(d, q, b) {
  const s = d.s[q.k], ev = [{ k: 'evet' }, { k: 'hayir' }];
  switch (q.t) {
    case 'ayar': return q.l.map((n) => ({ k: 'git', n })); case 'savas': return [{ k: 'savas' }, ...[...new Set(s.el)].filter((c) => KART[c][1] === 'S').map((c) => ({ k: 'savas', c }))]; case 'at': return s.el.length > elSiniri(s) ? [...new Set(s.el)].map((c) => ({ k: 'at', c })) : []; case 'kargo': return s.el.length ? [...[...new Set(s.el)].map((c) => ({ k: 'ver', c })), { k: 'hayir' }] : [];
    case 'modul': return MOD.filter((m) => m !== 'lazer' ? acik(b, 'sinirsiz') || s.m[m] < 3 : s.m[m] < 3).map((m) => ({ k: 'mod', m })); case 'drone': return q.l.map((t) => ({ k: 'drone', t })); case 'catlak': return [{ k: 'git', n: 4 }, { k: 'git', n: -4 }]; case 'tuccar': return [...(s.kr >= 3 ? [{ k: 'tamir' }] : []), ...(s.g > 2 ? [{ k: 'kredi' }] : []), { k: 'hayir' }];
    case 'isinla': return KAPI[1 - s.kat].map((y) => ({ k: 'git', n: y })); case 'teklif': return [0, ...Array.from({ length: Math.max(0, Math.min(20, s.kr) - 1) }, (_, i) => i + 2)].map((n) => ({ k: 'teklif', n })); default: return ev;
  }
}
function cevap(b, k, h) {
  const d = b.d, q = d.kuyruk.shift(), s = d.s[k], e = h.k === 'evet', K = kareS(d, s);
  switch (q.t) {
    case 'ayar': Object.assign(d, { kalan: Math.abs(h.n), yon: h.n < 0 ? -1 : 1, adim: 'yuru' }); break;
    case 'kapi': if (e) { const n = kapiUcret(s, !q.gec); kredi(s, -n); const y = KAPI[1 - s.kat][KAPI[s.kat].indexOf(s.yer)]; s.kat = 1 - s.kat; s.yer = y; if (q.gec && s.gemi === 'korvet') puan(d, k, 1); b.yap(k, `${s.kat ? 'iç' : 'dış'} kata geçti`, 'havakilidi', `${KATAD[s.kat]} ${y}. karedesin`); if (q.gec) { gir(b, k); } kdBak(b, k); } break;
    case 'satin': if (e) { kredi(s, -alBedel(s.kat)); sahiplen(b, k, K); } break; case 'ele': if (e) { const o = K.sahip; kredi(s, -eleBedel(d, k, K)); b.yap(k, `${b.ad(o)} oyuncusunun bölgesini ele geçirdi`, 'alarm'); sahiplen(b, k, K); } break; case 'us': if (e) usKur(b, k, K); break;
    case 'savas': savas(b, k, q.u, h.c); break; case 'at': s.el.splice(s.el.indexOf(h.c), 1); b.yap(k, 'fazla kartını attı', 'kart', `${KART[h.c][0]} attın`); break; case 'kargo': if (h.c) { s.el.splice(s.el.indexOf(h.c), 1); b.yap(k, 'bir kartını değiştirdi', 'kart'); cek(b, k); } break;
    case 'sensor': d.tur.sensor = true; if (e) { kredi(s, -2); b.yap(k, 'sensörüyle olayı değiştirdi', 'sonarvur'); kozmik(b, k); } else olay(b, k, q.c); break; case 'modul': yukselt(b, k, h.m); break; case 'drone': dronEkle(b, k, h.t); break;
    case 'korsan': if (e) { kredi(s, -3); b.yap(k, 'korsanlara 3 kredi ödedi', 'parasay'); } else dusur(b, k); break; case 'catlak': zipla(b, k, s.kat, s.yer + h.n); break; case 'tuccar': if (h.k === 'tamir') { kredi(s, -3); govde(s, 4); b.yap(k, '3 krediye 4 gövde aldı', 'tamir'); } else if (h.k === 'kredi') { s.g -= 2; kredi(s, 4); b.yap(k, '2 gövdeye 4 kredi aldı', 'madenipara'); } break;
    case 'girdap': if (e) { kredi(s, -3); b.yap(k, '3 kredi ödeyip kurtuldu', 'parasay'); } else { s.m[q.m]--; b.yap(k, `${MODUL[q.m].toLocaleLowerCase('tr')} modülü bir seviye düştü`, 'gucgit', `${MODUL[q.m]} bir seviye düştü`); } break; case 'goz': if (e) { s.emp = 1; puan(d, k, 5); b.yap(k, '5 puan aldı, sonraki tur bekleyecek', 'kristal', '5 puan aldın, sonraki tur bekleyeceksin'); } else kredi(s, 1); break;
    case 'isinla': yerles(b, k, 1 - s.kat, h.n); b.yap(k, `${KATAD[s.kat].toLocaleLowerCase('tr')} ${h.n}. kareye ışınlandı`, 'solucan'); kdBak(b, k); break; case 'teklif': d.ihale.t[k] = h.n; b.yap(k, 'teklifini verdi', 'zarf', h.n ? `${h.n} kredi teklif verdin` : 'Pas dedin'); if (!d.kuyruk.some((x) => x.t === 'teklif')) ihaleBitir(b); break; default:
  }
}
function usKur(b, k, q) { kredi(b.d.s[k], -4); q.sv = 2; b.yap(k, `${ad(q)} bölgesine uzay üssü kurdu`, 'insaat'); }
function zarAt(b, k) {
  const d = b.d, s = d.s[k]; let z = b.tam(6) + 1, soz = `${z}`; if (s.ciftZar) { const y = b.tam(6) + 1; soz = `${z} ve ${y}`; z = Math.max(z, y); s.ciftZar = 0; }
  let n = z + zarM(b, k, s); if (s.yavas) n = Math.ceil(n / 2); s.tunel = 0; b.yap(k, `${soz} attı${n !== z ? `, ${n} kare gidiyor` : ''}`, 'zar', `${soz} attın${n !== z ? `, ${n} kare gidiyorsun` : ''}`); d.zarSon = n;
  if (s.hologram) { s.hologram = 0; if (z <= 3) { s.emp = 1; b.yap(k, 'hologram tuzağına düştü, sonraki tur kilitli', 'elektrikark', 'Hologram tuzağına düştün, sonraki tur kilitlisin'); } }
  const l = [n]; if (sv(s, 'motor') >= 3) { if (n > 1) l.unshift(n - 1); l.push(n + 1); } if (s.ters) { s.ters = 0; l.push(-n); } Object.assign(d, { kalan: 0, adim: 'yuru' }); if (l.length > 1) d.kuyruk.push({ k, t: 'ayar', l }); else Object.assign(d, { kalan: n, yon: 1 });
}

// ---- kuruluş
function macKur(b) {
  const d = b.d; d.dis = Array.from({ length: 24 }, (_, i) => ({ id: `d${i}`, sahip: -1, sv: 1, engel: null, durdu: 0, ilk: false })); d.ic = Array.from({ length: 16 }, (_, i) => ({ id: `i${i}`, sahip: -1, sv: 1, engel: null, durdu: 0, ilk: false }));
  Object.assign(d, { kd: 8, turNo: 1, dongu: 0, alNo: 0, kuyruk: [], ihale: null, tur: null, adim: '', asama: 'gemi', yeniTur: false });
  d.s = b.m.koltuklar.map(() => ({ gemi: null, kat: 0, yer: 0, g: 10, kr: 5, p: 0, el: [], m: { motor: 1, lazer: 1, kalkan: 1, sensor: 1 }, kapaliM: {}, dr: [], elendi: false, tamir: 0, kalkan: false, emp: 0, empBag: 0, yavas: 0, cd: 0, tur: 0, gorunmez: 0, vergi2: 0, tunel: 0, tunel2: 0, bozuk: 0, zirhli: 0, kdKalkan: 0, kapiKilit: 0, drUyku: 0, sarj: 0, gozlem: 0, harita: 0, yariFiyat: 0, sahte: 0, hologram: 0, kilitOdul: 0, ciftZar: 0, ters: 0, kdTur: 0, gizTur: -9 })); gemiSecim(b, 0);
}
function gemiSecim(b, k) {
  const d = b.d; for (; k < b.n; k++) { if (d.s[k].gemi) continue; if (!b.m.koltuklar[k].bot) { d.sira = k; return; } gemiAl(b, k, b.sec(Object.keys(GEMI))); }
  const zengin = b.ayar.zengin === 'acik'; d.s.forEach((s, i) => { if (zengin) s.kr += 4; const l = Array.from({ length: d.havuz.length ? (zengin ? 5 : 3) : 0 }, () => b.sec(d.havuz)); s.el = l; if (l.length) b.ozel(i, `Elin: ${l.map((c) => KART[c][0]).join(', ')}.`, 'dagit'); });
  d.ilk = b.tam(b.n); b.yaz(`${b.ad(d.ilk)} başlıyor.`); d.asama = 'hazir'; d.gelecek = d.ilk; d.adim = 'gec';
}
function gemiAl(b, k, g) { const s = b.d.s[k]; Object.assign(s, { gemi: g, g: GEMI[g][1], kr: GEMI[g][2] }); b.yap(k, `gemisini seçti: ${GEMI[g][0]}`, 'enerjiac', `${GEMI[g][0]} senin`); }

const A = (id, a, v = 'acik') => ({ id, ad: a, v, secenekler: [['acik', 'Açık'], ['kapali', 'Kapalı']] });
export default {
  id: 'olayufku', ad: 'Olay Ufku', surum: 18, tur: 'zar', ipucuYok: true, enAz: 2, enCok: 6, kisi: 3, sure: '30 dakika',
  ozet: 'Uzay gemini geliştir, bölgeleri ele geçir, Kara Delik\'ten kaç. 30 puana ilk varan ya da son kalan kazanır.',
  kurallar: [
    'Harita iç içe iki kattır: 24 karelik dış kat ve daha tehlikeli, daha kazançlı 16 karelik iç kat. Dört kapı iki katı birbirine bağlar.',
    'Her oyuncu bir gemi seçer. Gövden biterse elenirsin. Kredinle bölge alır, modül geliştirir, engel kurarsın. 30 puana varılan tur tamamlanınca en yüksek puan kazanır.',
    'Sıran gelince bölgelerin gelir verir, dronelar çalışır. Sonra en çok iki kart oynar, modül yükseltir, lazer atarsın. Zar atınca gemin ilerler ve bastığın kare işler.',
    'Boş sektör dış katta 3, iç katta 4 krediye senin olur ve 2 puan verir. Rakibin sektörüne basan vergi öder; 5 krediye ele geçirebilir. En çok 6 bölgen olur, yedinciyi alınca en eskisini bırakırsın.',
    'Kendi sektörünü 4 krediye uzay üssüne çevirebilirsin: gelir ve vergi 1 artar, ele geçirmesi 3 kredi pahalanır.',
    'Kapıda duran 2 kredi alır ve kat değiştirebilir. Kapının üstünden geçerken kat değiştirmek 1 kredidir.',
    'Kara Delik her tur iç katta bir kare ilerler. Yakaladığı gemi 3 gövde, 1 puan yitirir ve dış kata savrulur. Bir kare yakınında tur başlatan 1 gövde yitirir; 2. seviye kalkan bundan korur.',
    'Her üç turda bir iç kat iki kare döner, kapılar yerinde kalır. Her dört turda bir uzayın koşulu değişir ve gizli teklifli bir ihale açılır.',
    ...Object.keys(MODUL).map((m) => `${MODUL[m]} modülü: ${MODUL_SOZ[m].map((x, i) => `${i + 1}. seviye, ${x.toLocaleLowerCase('tr')}`).join('. ')}.`),
    'Modülün ikinci seviyesi 4, üçüncüsü 6, dördüncüsü 8 kredidir, sonra ikişer artar. Lazer üçüncü seviyede durur. İki modülü dördüncü seviyeye varan gemi ağırlaşır: kapı 1 kredi pahalanır, Kara Delik iki kareden çeker.',
    `Engeller: ${Object.values(ENGEL).map((x) => x.join(', ')).join('. ')}. Mayının yerini yalnız kuran bilir.`,
    'Rakiple aynı karede durursan it dalaşı olur: büyük atan 1 kredi alır, küçük atan 2 hasarla bir kare geri düşer.',
    'Düşman karesinde zar atarsın. Zarın ve lazer seviyen düşmanın gücüne yeterse ödülü alırsın. Bir saldırı kartı yakmak zara 2 ekler.',
    'Kalkan gelen bir saldırıyı tutar ve söner. Bir turda aynı rakibe lazer, torpido ve salvodan yalnız biri işler.',
  ],
  cesitler: [
    ...Object.values(GEMI).map((g) => [`Gemi: ${g[0]}`, `${g[1]} gövde, ${g[2]} kredi. ${g[3]}. Süper yeteneği ${g[4]}: ${g[5]}. Dört turda bir kullanılır.`]),
    ['Dronelar', Object.values(DRONE).map((x) => `${x[0]}: ${x[1]}`).join('. ') + '.'], ['Galaktik döngü', DONGU.map((x) => `${x[0]}: ${x[1]}`).join('. ') + '.'],
    ['Takımlı', 'Dört ya da altı kişiyle. Birer atlayarak oturanlar takımdır, puanlar toplanır, hedef 50 olur. Arkadaşınla aynı karede buluşunca ikiniz de 1 gövde onarılırsınız.'],
  ],
  ayarlar: [
    { id: 'mod', ad: 'Mod', v: 'tek', secenekler: [['tek', 'Herkes tek başına'], ['takim', 'Takımlı']], goster: (a, n) => n === 4 || n === 6 },
    { id: 'hedef', ad: 'Hedef puan', v: '30', secenekler: [['20', '20, hızlı'], ['30', '30'], ['45', '45, uzun']] }, { id: 'mac', ad: 'Maç sayısı', v: '1', secenekler: [['1', 'Tek maç'], ['3', '3 maç'], ['5', '5 maç']] },
    { id: 'kd', ad: 'Kara Delik', v: 'normal', secenekler: [['normal', 'Turda 1 kare'], ['hizli', 'Turda 2 kare'], ['kapali', 'Kapalı']] },
    A('elenme', 'Elenme'), A('sinirsiz', 'Sınırsız modül'), A('donus', 'İç kat dönüşü'), A('dongu', 'Galaktik döngü'), A('ihale', 'Galaktik ihale'), A('dalas', 'İt dalaşı'), A('kesifdusman', 'Keşif ve düşman kareleri'), A('zengin', 'Zengin başlangıç', 'kapali'),
    ...Object.keys(KTUR).map((t) => A(`t_${t}`, `${KTUR[t]} kartları`)), ...Object.keys(KART).map((c) => ({ ...A(`y_${c}`, `${KTUR[KART[c][1]]}: ${KART[c][0]}`), grup: 'Kart kuralları' })),
  ],
  kur(b) { const t = b.ayar.mod === 'takim' && (b.n === 4 || b.n === 6), h = +b.ayar.hedef || 30; Object.assign(b.d, { takimli: t, hedef: t ? { 20: 35, 30: 50, 45: 75 }[h] || 50 : h, mac: +b.ayar.mac || 1, macNo: 1, galip: b.m.koltuklar.map(() => 0), havuz: Object.keys(KART).filter((c) => !yasakli(b, c) && !(c === 'A4' && b.ayar.kd === 'kapali') && !(['D12', 'M8'].includes(c) && b.ayar.kd === 'kapali')) }); macKur(b); ilerle(b); },
  hamleler(d, k, b) { return d.asama === 'gemi' ? Object.keys(GEMI).map((x) => ({ k: 'gemi', x })) : d.asama === 'hazir' ? hazirlik(b, k) : d.kuyruk.length ? secenek(d, d.kuyruk[0], b) : []; },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k];
    if (d.asama === 'gemi') { gemiAl(b, k, h.x); gemiSecim(b, k + 1); } else if (d.asama !== 'hazir') cevap(b, k, h); else switch (h.k) {
      case 'kart': kartOyna(b, k, h); break; case 'mod': kredi(s, -modBedel(b, k, h.m)); if (h.m === 'motor') s.motorInd = 1; yukselt(b, k, h.m); break;
      case 'lazer': { kredi(s, -lazerBedel(d, s)); d.tur.vur.push(h.h); b.yap(k, `${b.ad(h.h)} oyuncusuna lazer attı`, 'elektrikark'); if (vurulur(b, k, h.h)) hasar(b, h.h, 2 + (s.gemi === 'kruvazor' ? 1 : 0)); break; }
      case 'yetenek': yetenek(b, k, h); break; case 'us': usKur(b, k, [...d.dis, ...d.ic].find((q) => q.id === h.q)); break;
      case 'engel': { kredi(s, -(3 - (kacakci(d, s) ? 1 : 0))); d.tur.engel = 1; const q = [...d.dis, ...d.ic].find((x) => x.id === h.q); q.engel = { t: h.e, kim: k, tur: { capa: 3, bozucu: 4 }[h.e] || 0 }; if (h.e === 'mayin') b.yap(k, 'bir bölgesine mayın kurdu', 'kapankur', `${ad(q)} karesine mayın kurdun`); else b.yap(k, `${ad(q)} karesine ${ENGEL[h.e][0]} kurdu`, 'kapankur'); break; }
      case 'hurda': kredi(s, -1); d.tur.hurda = 1; b.yap(k, 'hurda pazarından bir kart aldı', 'hurda'); cek(b, k); break; case 'kule': d.tur.kule = 1; b.yap(k, 'kuleyle Kara Delik\'i itti', 'vakum'); kdOynat(b, h.o); break; case 'zar': zarAt(b, k); break; case 'bekle': d.adim = 'son'; break; default:
    }
    ilerle(b);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b); if (l.length === 1 || d.asama === 'gemi') return b.sec(l); const s = d.s[k], son = l[l.length - 1];
    if (d.asama === 'teklif') { const e = z ? [7, 5, 6, 8, 5][d.ihale.o] : 3, n = Math.min(s.kr, Math.round(e * (0.5 + b.r() * 0.7))); return { k: 'teklif', n: n >= 2 ? n : 0 }; }
    if (d.asama === 'ayar') return z ? [...l].sort((x, y) => kareDeger(b, k, s.kat, s.yer + y.n) - kareDeger(b, k, s.kat, s.yer + x.n))[0] : b.sec(l);
    if (d.asama === 'savas') { const u = DUSMAN[d.kuyruk[0].u], ek = Math.min(2, s.m.lazer - 1), kt = l.filter((h) => h.c); return z && kt.length && u[1] - ek >= 4 ? kt[0] : l[0]; }
    if (d.asama === 'at' || d.asama === 'kargo') return z && d.asama === 'at' ? [...l].sort((x, y) => kartDeger(x.c) - kartDeger(y.c))[0] : z ? [...l].filter((h) => h.c && kartDeger(h.c) < 2)[0] || son : b.sec(l);
    if (d.asama === 'kapi') { const q = d.kuyruk[0]; if (z === 0) return b.sec(l); const y = KAPI[1 - s.kat][KAPI[s.kat].indexOf(s.yer)], f = (kat, yer) => { let t = 0; for (let i = 1; i <= 6; i++) t += kareDeger(b, k, kat, yer + i); return t / 6; }; return f(1 - s.kat, y) - (s.kat || s.g > 5 ? 0 : 3) - (q.gec ? 0.5 : 0) > f(s.kat, s.yer) ? l[0] : l[1]; }
    if (d.asama === 'catlak') return [...l].sort((x, y) => kareDeger(b, k, s.kat, s.yer + y.n) - kareDeger(b, k, s.kat, s.yer + x.n))[0];
    if (z === 0) { if (d.asama !== 'hazir') return b.sec(l); const o = l.slice(0, -1).filter((h) => h.k !== 'engel'); return o.length && d.tur.kart < 1 && b.r() < 0.35 ? b.sec(o) : son; }
    const dene = (h) => { let t = 0; const kac = 2; for (let i = 0; i < kac; i++) { const y = kopyaMasa(b, 11 + i * 77 + d.turNo * 5 + d.tur.kart); if (h) this.oyna(y, k, h); t += deger(y, k); if (h && y.d.adim === 'yuru' && d.adim === 'hazir') { const q = y.d.s[k]; t += (y.d.kalan ? kareDeger(y, k, q.kat, q.yer + y.d.kalan) : kareDeger(y, k, q.kat, q.yer)) - ortalama(b, k); } } return t / kac; };
    if (d.asama !== 'hazir') return l.map((h) => [dene(h) + b.r() * 0.5, h]).sort((x, y) => y[0] - x[0])[0][1];
    const once = dene(null); let en = 0.7, iyi = son;
    for (const h of l) { if (h === son) continue; if (h.k === 'engel' && (d.turNo < 3 || s.kr < 8 || h.e !== 'mayin')) continue; const g = dene(h) - once + b.r() * (z === 2 ? 0.3 : 2.5) + (h.k === 'kart' ? -kartEk(b, k, h) : 0); if (g > en) { en = g; iyi = h; } } return iyi;
  },
  gorunum(b, k) {
    const d = b.d, s = d.s[k], benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? this.hamleler(d, k, b) : [], ey = [], bol = [], secimde = d.asama === 'gemi';
    const durumlar = (i) => { const q = d.s[i]; return [q.kalkan && 'kalkan açık', q.emp && `${q.emp} tur kilitli`, q.yavas && 'yavaş', q.gorunmez && 'görünmez', q.zirhli && 'zırhlı', q.kdKalkan && `${q.kdKalkan} tur Kara Delik koruması`, q.kapiKilit && 'kapı kilitli', q.drUyku && 'droneları uykuda', q.tamir && 'tamirde', MOD.some((m) => q.kapaliM[m]) && 'modülü kapalı'].filter(Boolean); };
    const gorur = (q) => q.engel && (q.engel.t !== 'mayin' || dost(d, q.engel.kim, k) || s.harita), sahip = (q) => (q.sahip < 0 ? '' : q.sahip === k ? 'senin' : dost(d, q.sahip, k) ? `${b.ad(q.sahip)}, arkadaşın` : `sahibi ${b.ad(q.sahip)}`);
    const kareE = (kat, i, uzak) => { const q = kareAt(d, kat, i), g = canli(d).filter((x) => d.s[x].kat === kat && d.s[x].yer === i), t = tip(q); return { id: `${kat}${i}`, e: `${i}, ${ad(q)}`, deger: [kat && d.kd === i && kdVar(b) && 'Kara Delik burada', g.length && `burada ${g.map((x) => (x === k ? 'sen' : b.ad(x))).join(', ')}`, gorur(q) || (q.engel && uzak && uzak <= 4 && sv(s, 'sensor') >= 3) ? ENGEL[q.engel.t][0] : '', t === 'sektor' ? (q.sahip < 0 ? `boş, ${alBedel(kat)} kredi` : `${sahip(q)}${q.sv > 1 ? ', uzay üssü' : ''}`) : TIP[t], KARE[q.id][2]].filter(Boolean).join(', ') }; };
    const ozet = (i) => `${d.s[i].g} gövde, ${d.s[i].kr} kredi, ${d.takimli ? `${d.s[i].p} puan` : `${d.s[i].p} / ${d.hedef} puan`}`, yer = (i) => (d.s[i].elendi ? 'elendi' : yerSoz(d, d.s[i]));
    const q0 = d.kuyruk[0], K = s.gemi && kareS(d, s); let durum = s.elendi ? 'Elendin, oyunu izliyorsun' : [yerSoz(d, s), ozet(k), ...durumlar(k)].join(', '), kisa = durum;
    if (secimde) durum = kisa = benim ? 'Gemini seç' : `${b.ad(d.sira)} gemisini seçiyor`; else if (benim && d.asama === 'hazir') durum += `. ${2 - d.tur.kart ? `${2 - d.tur.kart} kart hakkın var` : 'Kart hakkın bitti'}${kdVar(b) ? `. Kara Delik iç kat ${d.kd}` : ''}`;
    else if (benim) durum = kisa = { ayar: () => `${d.zarSon} kare. Nereye duracağını seç`, kapi: () => `${ad(K)}. ${s.kat ? 'Dış' : 'İç'} kata geçilsin mi${kapiUcret(s, !q0.gec) ? `, ${kapiUcret(s, !q0.gec)} kredi` : ''}`, satin: () => `${ad(K)} boş, ${alBedel(s.kat)} kredi, sende ${s.kr}. Alınsın mı`, ele: () => `${ad(K)}, sahibi ${b.ad(K.sahip)}. ${eleBedel(d, k, K)} krediye ele geçirilsin mi, sende ${s.kr}`, us: () => `${ad(K)} senin. 4 krediye uzay üssü kurulsun mu, sende ${s.kr}`, savas: () => { const u = DUSMAN[q0.u]; return `${u[0]}, gücü ${u[1]}. Zarına ${Math.min(2, s.m.lazer - 1)} eklenir. Yenilirsen ${u[2]}, yenersen ${u[3]}`; }, at: () => `Elinde ${s.el.length} kart var, ${s.el.length - elSiniri(s)} tanesini at`, kargo: () => 'Kargo Üssü. Bir kartını yenisiyle değiştirebilirsin', sensor: () => `${KOZMIK[q0.c][0]}: ${KOZMIK[q0.c][2]}. Sensörle 2 krediye değiştirilsin mi`, modul: () => 'Bedava yükselteceğin modülü seç', drone: () => 'Alacağın dronu seç', korsan: () => 'Uzay korsanları. 3 kredi ver ya da bir kart yitir', catlak: () => 'Solucan çatlağı. 4 kare ileri ya da geri', tuccar: () => `Yakıt tüccarı. ${ozet(k)}`, girdap: () => `Girdap. 3 kredi ver ya da ${MODUL[q0.m].toLocaleLowerCase('tr')} modülün bir seviye düşsün`, goz: () => 'Siyah Göz. Bir tur bekle 5 puan al ya da geç 1 kredi al', isinla: () => 'Işınlanacağın kapıyı seç', teklif: () => `İhale: ${IHALE[d.ihale.o]}. ${s.kr} kredin var` }[d.asama]();
    const DUG = { kapi: ['Geç', 'Bu katta kal'], satin: ['Al', 'Alma'], ele: ['Ele geçir', 'Geçirme'], us: ['Üs kur', 'Kurma'], sensor: ['Değiştir', 'Kabul et'], korsan: ['3 kredi ver', 'Kart yitir'], girdap: ['3 kredi ver', 'Modül düşsün'], goz: ['Bekle, 5 puan', 'Geç, 1 kredi'] }[d.asama];
    const liste = (a, og) => bol.push({ ad: a, no: d.asama, tur: 'liste', el: true, ogeler: og });
    if (benim && DUG) ey.push({ e: DUG[0], h: l[0], ana: true }, { e: DUG[1], h: l[1] });
    if (benim) switch (d.asama) {
      case 'hazir': { const x = l[l.length - 1]; ey.push({ e: x.k === 'zar' ? 'Zar at' : 'Turu bitir', h: x, ana: true }); break; } case 'ayar': l.forEach((h) => { const y = mod_(s.yer + h.n, YER[s.kat]); ey.push({ e: `${Math.abs(h.n)} kare ${h.n < 0 ? 'geri' : 'ileri'}, ${ad(kareAt(d, s.kat, y))}`, h }); }); break; case 'catlak': l.forEach((h) => ey.push({ e: `4 kare ${h.n < 0 ? 'geri' : 'ileri'}, ${ad(kareAt(d, s.kat, mod_(s.yer + h.n, YER[s.kat])))}`, h })); break;
      case 'savas': ey.push({ e: 'Savaş zarı at', h: l[0], ana: true }); if (l.length > 1) liste('Kart yakıp zara 2 ekle', l.slice(1).map((h) => ({ id: h.c, e: KART[h.c][0], deger: KART[h.c][2], h }))); break; case 'tuccar': l.forEach((h) => ey.push({ e: { tamir: '3 kredi ver, 4 gövde al', kredi: '2 gövde ver, 4 kredi al', hayir: 'Geç' }[h.k], h })); break; case 'kargo': ey.push({ e: 'Değiştirme', h: l[l.length - 1] }); break;
      case 'isinla': l.forEach((h) => ey.push({ e: `${KATAD[1 - s.kat]} ${h.n}. kare`, h })); break; case 'modul': liste('Modüller', l.map((h) => ({ id: h.m, e: `${MODUL[h.m]}, ${s.m[h.m]}. seviye`, deger: `Sonraki: ${modSoz(h.m, s.m[h.m] + 1)}`, h }))); break; case 'drone': liste('Dronelar', l.map((h) => ({ id: h.t, e: DRONE[h.t][0], deger: DRONE[h.t][1], h }))); break; case 'teklif': liste('Teklifin', l.map((h) => ({ id: h.n, e: h.n ? `${h.n} kredi` : 'Pas', h }))); break; default:
    }
    if (secimde) { if (benim) liste('Gemiler', l.map((h) => { const g = GEMI[h.x]; return { id: h.x, e: g[0], deger: `${g[1]} gövde, ${g[2]} kredi. ${g[3]}. Süper yeteneği: ${g[5]}`, h }; })); } else {
      const rk = (q) => (q.sahip < 0 ? 0 : q.sahip === k ? 1 : dost(d, q.sahip, k) ? 2 : 3);
      bol.push({ ad: 'Uzay', tur: 'uzay', dis: d.dis.map((q) => [tip(q), rk(q), gorur(q) ? 1 : 0, q.sv]), ic: d.ic.map((q) => [tip(q), rk(q), gorur(q) ? 1 : 0, q.sv]), kd: kdVar(b) ? d.kd : -1, gemiler: canli(d).map((i) => ({ kat: d.s[i].kat, yer: d.s[i].yer, r: i === k ? 1 : dost(d, i, k) ? 2 : 3 })) });
      if (!s.elendi && !['modul', 'drone', 'teklif', 'savas'].includes(d.asama) || !benim && !s.elendi) {
        const hed = (c, h) => { if (h.h !== undefined) return [h.o && MODUL[h.o], b.ad(h.h), h.o === 'kredi' ? '3 kredi' : h.o === 'kalkan' ? 'kalkan' : '', yer(h.h), `${d.s[h.h].g} gövde`, d.s[h.h].kalkan && 'kalkan açık'].filter(Boolean).join(', '); if (h.y !== undefined) return `${h.y}, ${ad(kareAt(d, h.kat, h.y))}`; if (c === 'A4') return h.o > 0 ? '2 kare ileri' : '1 kare geri'; if (c === 'M9') return `${KARE[h.q][0]} ver, ${KARE[h.o][0]} al`; if (h.q) return KARE[h.q][0]; if (c === 'D9') return `${DRONE[h.o][0]}, ${DRONE[h.o][1]}`; return h.o ? `${MODUL[h.o]}, ${s.m[h.o]}. seviye` : 'Oyna'; };
        const say = {}; s.el.forEach((c) => { say[c] = (say[c] || 0) + 1; }); const sirala = 'SEDRH';
        bol.push({ ad: `Elin, ${s.el.length} kart`, no: 'el', tur: 'liste', el: true, bos: 'Elinde kart yok', ogeler: Object.keys(say).sort((x, y) => sirala.indexOf(KART[x][1]) - sirala.indexOf(KART[y][1]) || x.localeCompare(y)).map((c) => { const at = l.find((h) => ['at', 'ver'].includes(h.k) && h.c === c), o = l.filter((h) => h.k === 'kart' && h.c === c), cok = o.length > 1 || (o[0] && Object.keys(o[0]).length > 2); return { id: c, e: `${benim && !at && !o.length ? 'Oynanmaz, ' : ''}${KART[c][0]}${say[c] > 1 ? `, ${say[c]} tane` : ''}`, deger: `${KTUR[KART[c][1]]}. ${KART[c][2]}`, h: at || (o.length && !cok ? o[0] : undefined), secenek: cok ? o.map((h) => ({ e: hed(c, h), h })) : undefined, soru: KART[c][0] }; }) });
        const gem = MOD.map((m) => { const h = l.find((x) => x.k === 'mod' && x.m === m && d.asama === 'hazir'), n = modBedel(b, k, m); return { id: m, e: `${MODUL[m]}, ${s.m[m]}. seviye`, deger: `${modSoz(m, s.m[m])}.${n === null ? ' En üst seviyede' : ` Yükseltmesi ${n} kredi: ${modSoz(m, s.m[m] + 1)}`}`, h }; });
        const lz = l.filter((h) => h.k === 'lazer'); if (lz.length) gem.push({ id: 'lz', e: 'Lazer atışı', deger: `${lazerBedel(d, s)} kredi, ${s.gemi === 'kruvazor' ? 3 : 2} hasar`, secenek: lz.map((h) => ({ e: hed('', h), h })), soru: 'Lazer atışı' });
        const yt = l.filter((h) => h.k === 'yetenek'); gem.push({ id: 'yt', e: `${benim && !yt.length ? 'Oynanmaz, ' : ''}${GEMI[s.gemi][4]}`, deger: `${buyuk(GEMI[s.gemi][5])}. ${s.cd ? `${s.cd} tur sonra` : 'Hazır'}`, h: yt.length === 1 ? yt[0] : undefined, secenek: yt.length > 1 ? yt.map((h) => ({ e: `${h.o} kare, ${ad(kareAt(d, s.kat, mod_(s.yer + h.o, YER[s.kat])))}`, h })) : undefined, soru: GEMI[s.gemi][4] });
        l.filter((h) => h.k === 'hurda').forEach((h) => gem.push({ id: 'hr', e: 'Hurda pazarından kart çek', deger: '1 kredi', h })); const ku = l.filter((h) => h.k === 'kule'); if (ku.length) gem.push({ id: 'ku', e: 'Kara Delik\'i it', deger: 'Kara Çekim Kulesi', secenek: ku.map((h) => ({ e: h.o > 0 ? 'Bir kare ileri' : 'Bir kare geri', h })), soru: 'Kara Delik\'i it' });
        s.dr.forEach((x) => gem.push({ id: `d${x.t}`, e: DRONE[x.t][0], deger: buyuk(DRONE[x.t][1]) })); bol.push({ ad: `Gemin, ${GEMI[s.gemi][0]}`, no: 'gemi', tur: 'liste', el: true, ogeler: gem });
        const bl = bolgeler(d, k); if (bl.length) bol.push({ ad: `Bölgelerin, ${bl.length}`, no: 'bolge', tur: 'liste', el: true, ogeler: bl.map(([q, kat, i]) => { const us = l.find((h) => h.k === 'us' && h.q === q.id && d.asama === 'hazir'), en = l.filter((h) => h.k === 'engel' && h.q === q.id), [x, y] = gelir(d, q, kat), yol = [...(us ? [{ e: 'Uzay üssü kur, 4 kredi', h: us }] : []), ...en.map((h) => ({ e: `${ENGEL[h.e][0]}, ${ENGEL[h.e][1]}`, h }))]; return { id: q.id, e: `${ad(q)}, ${KATAD[kat].toLocaleLowerCase('tr')} ${i}`, deger: [q.sv > 1 && 'uzay üssü', q.durdu ? 'sabotajlı' : `gelir ${[x && `${x} kredi`, y && `${y} puan`].filter(Boolean).join(', ')}`, q.engel && ENGEL[q.engel.t][0]].filter(Boolean).join(', '), secenek: yol.length ? yol : undefined, soru: ad(q) }; }) });
        bol.push({ ad: 'Önündeki kareler', no: 'on', tur: 'liste', ogeler: [1, 2, 3, 4, 5, 6].map((i) => { const x = kareE(s.kat, mod_(s.yer + i, YER[s.kat]), i); return { ...x, id: `o${i}` }; }) });
      }
      bol.push({ ad: 'Gemiler', no: 'gemiler', tur: 'liste', kapali: true, ogeler: hepsi(d).map((i) => ({ id: i, e: `${i === k ? 'Sen' : b.ad(i)}, ${GEMI[d.s[i].gemi][0]}`, deger: d.s[i].elendi ? 'elendi' : [yer(i), ozet(i), `${d.s[i].el.length} kart`, MOD.map((m) => `${MODUL[m].toLocaleLowerCase('tr')} ${d.s[i].m[m]}`).join(', '), d.s[i].dr.map((x) => DRONE[x.t][0]).join(', '), `${bolgeler(d, i).length} bölge`, ...durumlar(i), d.takimli && i !== k ? (dost(d, i, k) ? 'takım arkadaşın' : 'rakip') : ''].filter(Boolean).join(', ') })) });
      [0, 1].forEach((kat) => bol.push({ ad: `${KATAD[kat]} haritası`, no: `kat${kat}`, tur: 'liste', kapali: true, ogeler: kareler(d, kat).map((_, i) => kareE(kat, i)) }));
    }
    const son = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])).slice(-3).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' ');
    return {
      durum, kisa, basa: benim && d.asama !== 'hazir' ? `${d.asama}${b.m.hamleNo}` : undefined, sahne: secimde ? undefined : s.kat ? 'ic' : undefined, eylemler: ey, bolgeler: bol,
      okumalar: secimde ? undefined : [['Bütün gemiler', `${hepsi(d).map((i) => `${i === k ? 'Sen' : b.ad(i)}: ${d.s[i].elendi ? 'elendi' : `${yer(i)}, ${ozet(i)}`}`).join('. ')}.${kdVar(b) ? ` Kara Delik iç kat ${d.kd}. karede.` : ''}`], ['Kendi gemim', `${GEMI[s.gemi][0]}. ${ozet(k)}. ${MOD.map((m) => `${MODUL[m]} ${s.m[m]}`).join(', ')}. ${s.dr.length ? s.dr.map((x) => DRONE[x.t][0]).join(', ') : 'Drone yok'}. ${bolgeler(d, k).length ? `Bölgelerin: ${bolgeler(d, k).map(([q]) => ad(q)).join(', ')}` : 'Bölgen yok'}.`], ['Son üç olay', son], ['Bulunduğum kare ve önüm', [0, 1, 2, 3, 4].map((i) => { const x = kareE(s.kat, mod_(s.yer + i, YER[s.kat]), i); return `${x.e}: ${x.deger}`; }).join('. ') + '.']],
      oyuncular: d.s.map((q, i) => (!q.gemi ? 'seçiyor' : secimde ? GEMI[q.gemi][0] : q.elendi ? 'elendi' : `${KATAD[q.kat].toLocaleLowerCase('tr')} ${q.yer}, ${ozet(i)}`) + (d.mac > 1 ? `, ${d.galip[i]} maç` : '')),
      bilgi: `${d.mac > 1 ? `${d.macNo}. maç, ` : ''}${d.turNo}. tur. ${acik(b, 'dongu') ? DONGU[d.dongu][0] : ''}${d.takimli ? ` Takımın ${takimP(d, k)} / ${d.hedef} puan.` : ''}`,
    };
  },
};
const modSoz = (m, x) => MODUL_SOZ[m][Math.min(x, MODUL_SOZ[m].length) - 1];

// ---- bilgisayarın masaya bakışı
const kartDeger = (c) => ({ D3: 5, M5: 3, A14: 3, D9: 3.5, D5: 3, D2: 2, D10: 2, A12: 3, M4: 1.2, M6: 1, D12: 1, A15: 0.8, A16: 0.8, A17: 1, D13: 1.5, M9: 1, M3: 0.6, D7: 3, D11: 1.8 }[c] ?? 1.6);
const kartEk = (b, k, h) => ({ D13: b.d.s[k].kr < 5 ? 3 : 0, D11: b.d.s[k].p < 8 ? 4 : 0, M5: bolgeler(b.d, k).length < 3 ? 5 : 0, D4: b.d.s[k].emp ? -3 : 1, A2: -2, A3: 0, A8: 0.5, A15: 0.5, D6: 0, M3: 1 }[h.c] || 0);
function sahipDeger(d, q, kat) { const [x, y] = gelir(d, { ...q, durdu: 0 }, kat); return x * 2.6 + y * 9 + 1; }
function deger(b, k) {
  const d = b.d, kalan = Math.max(0.35, Math.min(1.2, (d.hedef - Math.max(...hepsi(d).map((i) => takimP(d, i)))) / 25)), bir = (i) => {
    const s = d.s[i]; if (s.elendi) return -60; if (s.tamir) return s.p * 3 - 15;
    return s.p * 3 + s.g * 1.1 - (s.g < 5 ? (5 - s.g) * 5 : 0) + Math.min(s.kr, 10) * 0.9 + Math.max(0, s.kr - 10) * 0.3 + MOD.reduce((a, m) => a + (s.m[m] - 1) * { motor: 4.2, lazer: 3.4, kalkan: 5, sensor: 3 }[m] * (s.m[m] > 3 ? 0.8 : 1), 0) * Math.max(0.6, kalan) + s.el.reduce((a, c) => a + kartDeger(c), 0) * 0.8 + bolgeler(d, i).reduce((a, [q, kat]) => a + sahipDeger(d, q, kat) * kalan + (q.durdu ? -2 : 0) + (q.engel && q.engel.kim === i ? 1.6 : 0), 0) + s.dr.reduce((a, x) => a + (x.t === 'cekirdek' ? 8 : 4.5) * kalan, 0) + (s.kalkan ? 3 : 0) - s.emp * 6 - s.yavas * 2.5 - s.sahte - s.kapiKilit - s.drUyku * s.dr.length + (s.zirhli ? 1.6 : 0) + (s.kdKalkan && s.kat ? 2 : 0) + (s.gorunmez ? 2.5 : 0) + (s.vergi2 ? 0.8 * bolgeler(d, i).length : 0) + (s.yariFiyat && s.kr >= 2 ? 1.5 : 0) + s.ciftZar * 1.4 + s.ters * 0.8 + (s.kat && kdVar(b) && !kdKorur(d, i) && [0, 1].includes(mod_(s.yer - d.kd, 16)) ? -5 : 0) + (s.cd ? -1.2 : 0);
  };
  const r = canli(d).length < 1 ? [] : hepsi(d).filter((i) => !dost(d, i, k)), a = hepsi(d).filter((i) => i !== k && dost(d, i, k)); let ek = 0; [...d.dis, ...d.ic].forEach((q) => { if (q.engel && q.engel.kim === k && q.sahip !== k) ek += { mayin: 1.8, capa: 1.7, bozucu: 1.2, gumruk: 1.5 }[q.engel.t] || 0; });
  return bir(k) + ek + (a.length ? a.reduce((t, i) => t + bir(i), 0) * 0.7 : 0) - (r.length ? r.reduce((t, i) => t + bir(i) * (i === [...r].sort((x, y) => d.s[y].p - d.s[x].p)[0] ? 1.4 : 0.8), 0) / r.length : 0) * 0.8;
}
function kareDeger(b, k, kat, yer) {
  const d = b.d, s = d.s[k], i = mod_(yer, YER[kat]), q = kareAt(d, kat, i); let v = 0;
  switch (tip(q)) { case 'kapi': v = 2; break; case 'cekirdek': v = 12; break; case 'solucan': v = 6.5; break; case 'kozmik': v = 2 - (q.id === 'd11' && !s.kalkan ? 2.5 : 0); break; case 'tamir': v = Math.min(3, tavan(s) - s.g) * (s.g < 6 ? 3 : 1.1) + 0.3; break; case 'kesif': v = 3; break; case 'dusman': v = s.g < 4 ? -4 : s.m.lazer; break; default: if (q.sahip < 0) v = s.kr >= alBedel(kat) ? sahipDeger(d, q, kat) * 0.7 + 4 : 0.5; else if (dost(d, q.sahip, k)) v = 1.5; else v = -vergi(d, k, q, kat) * 0.9 + (s.kr >= eleBedel(d, k, q) + 2 ? 4 : 0); }
  if (kat && kdVar(b) && i === d.kd) v = -9; if (q.engel && !dost(d, q.engel.kim, k) && q.engel.t !== 'mayin') v -= 1.5; return v;
}
function ortalama(b, k) { const s = b.d.s[k], m = zarM(b, k, s); let t = 0; for (let i = 1; i <= 6; i++) t += kareDeger(b, k, s.kat, s.yer + (s.yavas ? Math.ceil((i + m) / 2) : i + m)); return t / 6; }
