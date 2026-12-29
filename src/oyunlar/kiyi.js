// Kıyı Hakimiyeti: her oyuncu bir adada köy kurar, adasını keşfeder, denize açılır. Tasarım Murat'ın şartnamesi (belgeler/KIYI-HAKIMIYETI*.md), veriler kiyiveri.js.
// Turlar eşzamanlıdır (eszaman): herkes aynı anda oynar, bütün oyuncular turu bitirince gece çözülür. Kendi adanda yaptıkların hemen olur ve yalnız sana okunur; gemiler, casuslar ve teklifler gece işler.
// Şartnamede açık kalan yerlerde alınan kararlar: ilk üç turda köylü binasız 2, sonra 1 toplar; kamplar üç ayrı bina, ek kulübe ocağın seviyesidir; işçi yerini değiştirmek ve gelen teklife cevap vermek eylem istemez, gerisi 1 eylem; bir eylemde 2 birim eğitilir;
// kalıcı eşyalar katman bedelinde harcanmaz, tek kullanımlıklar harcanır; çantada en çok 6 eşya durur; temizlenen katman yeniden gezilince ödülün yarısı çıkar; Bazalt Hisarı keşifle değil çıkarmayla alınır, alınınca zindanı gezilir; sahibi olduğun her ada boş adaların muhafızını güçlendirir;
// ordu savaştan sonra aynı gece döner; uzak adaların kolonisini 12 güçlük karakol korur; Bazalt Hisarı iki gecede bir yazıt verir; yeni katman 3, suru yıkan 5, baskını püskürten 3 puan alır; söylentiler kendiliğinden de büyür (yoksa efsane neredeyse hiç uyanmıyordu); efsane altı gecede dağılır; takım arkadaşları aynı adada ayrı köy kurar, surları ve orduları birlikte savunur, vahşi bölgeyi ayrı gezer; ittifak yalnız saldırmazlıktır;
// kamp ısısı göstergesi yok, soğuk yalnız olaylarla vurur; söylentinin yemleri yalnız sözdür, bilgisayar oyuncuları şaşırtır.
import { ADA, BAZALT, BINA, BIRBEDEL, BIRIM, CAG, DENGE, EFSANE, ESYA, FELAKET, GEMI, IMZA, IYI, KATMAN, KAYNAK, KIYI, KOSUL, KOTU, KULTUR, OCAK, OLAY, OZBEDEL, OZEL, SEMA, SOYLENTI, SUR, YEM, YER } from './kiyiveri';

const CANTA = 6, KARAKOL = 12, EFSOMUR = 6, ORTAK = ['o', 't', 'e'], OZK = ['s0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'], HEPSI = Object.keys(KAYNAK);
const no2 = (a, i) => a + String(i).padStart(2, '0'), buyuk = (x) => x[0].toLocaleUpperCase('tr') + x.slice(1), kucuk = (x) => x[0].toLocaleLowerCase('tr') + x.slice(1), liste = (l) => l.filter(Boolean).join(', ');
const say = (o) => Object.values(o).reduce((a, x) => a + x, 0), kayn = (g) => liste(HEPSI.filter((a) => g[a] > 0).map((a) => `${g[a]} ${KAYNAK[a]}`));
const S = (b, k) => b.d.s[k], taraf = (d, k) => (d.takim ? k % 2 : k), dost = (d, a, c) => taraf(d, a) === taraf(d, c), sag = (d) => d.s.map((_, i) => i).filter((i) => !d.s[i].elendi), rakipler = (d, k) => sag(d).filter((i) => !dost(d, i, k));
const adasi = (d, k) => d.ada[d.s[k].ev], adalar = (d, k) => d.ada.map((_, i) => i).filter((i) => d.ada[i].sahip >= 0 && taraf(d, d.ada[i].sahip) === taraf(d, k)), koloni = (d, k) => d.ada.map((_, i) => i).filter((i) => d.ada[i].sahip === k && i !== d.s[k].ev);
const tipler = (d, k) => [adasi(d, k).t, ...koloni(d, k).map((i) => d.ada[i].t)].filter((x, i, a) => a.indexOf(x) === i);
const sema = (s, i) => s.sema.includes(i), var_ = (s, i) => s.esya[i] || 0, esyaSay = (s) => say(s.esya), oz = (s, i) => { const v = s.oz[i] || 0; return v ? OZEL[i][1][v - 1] : 0; }, imza = (s, i) => s.imza.includes(i), yol = (s, c, i) => s.yol[c] === i;
const lider = (s, t) => s.t === t, saglam = (b, s) => s.can > 0 && !s.yolda && s.dus < b.d.tur;
export const mesafe = (d, i, j) => { const n = d.ada.length, x = Math.abs(i - j); return Math.min(x, n - x); };
function gece(b, k, h) { // yolculuk kaç gece sürer
  const d = b.d, s = S(b, k), hizli = lider(s, 2) || oz(s, 7) || sema(s, 2) || yol(s, 3, 0) || d.fener === taraf(d, k) || d.olay === 19, uzak = h < 0 || mesafe(d, s.ev, h) > 1; return (uzak && !hizli ? 2 : 1) + (d.olay === 17 && uzak && !sema(s, 0) && !lider(s, 5) ? 1 : 0);
}
const paktli = (d, a, c) => d.pakt.find((p) => (p.a === a && p.b === c) || (p.a === c && p.b === a));

// ---- bedel: `s` ada türü verilmişse o adanın, verilmemişse elde en çok olan özel kaynaktır
function coz(s, bedel, tip) {
  const g = {}; for (const a of Object.keys(bedel)) if (a !== 's' && bedel[a] > 0) { if ((s.dep[a] || 0) < bedel[a]) return null; g[a] = bedel[a]; }
  let n = bedel.s || 0; if (n && tip !== undefined) { const a = `s${tip}`; if ((s.dep[a] || 0) < n + (g[a] || 0)) return null; g[a] = (g[a] || 0) + n; n = 0; }
  if (n) { const l = OZK.map((a) => [a, (s.dep[a] || 0) - (g[a] || 0) + (a === `s${s.t}` ? 0.5 : 0)]).sort((x, y) => y[1] - x[1]); while (n > 0) { l.sort((x, y) => y[1] - x[1]); if (l[0][1] < 1) return null; g[l[0][0]] = (g[l[0][0]] || 0) + 1; l[0][1]--; n--; } } return g;
}
const ode = (s, g) => { for (const a of Object.keys(g)) s.dep[a] = (s.dep[a] || 0) - g[a]; };
const bedelSoz = (g, tip) => liste([kayn(g), g.s > 0 && `${g.s} ${tip === undefined ? 'özel kaynak' : KAYNAK[`s${tip}`]}`]) || 'ücretsiz';
const binaBedel = (s, i) => { const v = s.bina[i], g = { ...BINA[i][1] }; if (v) { g.o = (g.o || 0) + v; g.t = Math.max(0, (g.t || 0) + v - oz(s, 13)); } else if (lider(s, 8)) g.o--; if (i === 6 && !v && lider(s, 2)) { g.o = 2; g.t = 1; } return g; };
const ozBedel = (s, i) => { const v = s.oz[i] || 0, g = { ...OZBEDEL[i % 3] }; if (v) { g.o += v; g.t = Math.max(0, g.t + v - oz(s, 13)); } else if (lider(s, 8)) g.o--; return g; };
const birBedel = (b, s, u) => { const g = { ...BIRBEDEL[u % 3] }; if (b.d.kosul === 4) g.o--; return g; };
const gemiBedel = (s, i) => { const g = { ...GEMI[i][1] }; g.o = Math.max(1, g.o - Math.max(0, s.bina[6] - 1)); return g; };
const kiyiBedel = (s) => (lider(s, 7) ? { o: 1 } : { o: 1, t: 1 });
function esyaBedel(s, i) { const g = { ...ESYA[i][1] }; let n = Math.max(0, s.bina[4] - 1) + (s.ucuz ? 1 : 0) + (i === 9 && oz(s, 6) ? 1 : 0); for (const a of ['o', 't', 'e', 'm', ...OZK]) while (n > 0 && g[a] > 0 && say(g) > 1) { g[a]--; n--; } return g; }
function dikBedel(s) { const v = s.dik + 1, in_ = (lider(s, 9) || imza(s, 9) ? 1 : 0) + (yol(s, 4, 0) ? 1 : 0) + oz(s, 29); return { y: v, s: Math.max(v === 3 ? 2 : v === 2 ? 1 : 0, v - in_) }; }
function dikOde(s) { const g = dikBedel(s); if ((s.dep.s9 || 0) < g.y) return null; if (s.dik < 2) { const x = coz(s, { s: g.s }); return x && { ...x, s9: g.y }; } const l = OZK.filter((a) => s.dep[a] > 0).sort((x, y) => s.dep[y] - s.dep[x]).slice(0, g.s); return l.length < g.s ? null : { s9: g.y, ...Object.fromEntries(l.map((a) => [a, 1])) }; }

// ---- değerler
const yerSay = (s) => 3 + 2 * s.bina[0], birSay = (s) => say(s.ord), birYer = (s) => (s.bina[5] ? 1 + 3 * s.bina[5] : 0), hakki = (b, k) => (S(b, k).cag > 2 ? 4 : 3) + (lider(S(b, k), 8) && b.d.tur % 3 === 0 ? 1 : 0);
const surTam = (d, s) => SUR[s.bina[7]] + (s.bina[7] ? oz(s, 3) + oz(s, 5) + oz(s, 17) + oz(s, 23) + oz(s, 28) + (yol(s, 2, 1) ? 15 : 0) + (imza(s, 1) ? 6 : 0) : 0) + (d.ada.some((a) => a.t === BAZALT && a.sahip === d.s.indexOf(s)) ? 10 : 0);
const ocakTam = (s) => OCAK[s.bina[0]] + kiyi(s, 'u');
const kiyi = (s, tur) => s.kiyi.reduce((a, i) => (KIYI[i][2] === tur ? Math.max(a, 0) + KIYI[i][1] : a), 0);
const lGuc = (s) => 6 + 2 * (s.lsv - 1) + (var_(s, 3) ? 4 : 0) + oz(s, 0) + (oz(s, 5) ? 2 : 0) + Math.max(0, ...s.imza.map((i) => IMZA[i][1])) + (s.gucTur > 0 ? s.guc : 0);
function birGuc(s, u, sal) { const x = BIRIM[u]; return x[1] + (sal ? x[2] : x[3]) + (oz(s, 1)) + (yol(s, 4, 1) ? 1 : 0) + (u % 3 === 1 && sema(s, 9) ? 1 : 0) + (u % 3 === 2 ? oz(s, 27) + (sema(s, 7) ? 3 : 0) : 0); }
const ordGuc = (s, ord, sal) => Object.keys(ord).reduce((a, u) => a + ord[u] * birGuc(s, +u, sal), 0);
const savunma = (b, k) => { const s = S(b, k); return ordGuc(s, s.ord, 0) + (saglam(b, s) ? lGuc(s) : 0) + oz(s, 20) + oz(s, 24) + kiyi(s, 'v'); };
function yakala(b, k) { const s = S(b, k); return Math.min(95, Math.max(15, oz(s, 4), oz(s, 25), s.sav.length ? 50 : 0, kiyi(s, 'c'))); }

// ---- anlatım ve kazanç
const fis = (b, k, m, ses) => b.ozel(k, `${buyuk(m)}.`, ses);
function puan(b, k, n) { const s = S(b, k); s.puan = Math.max(0, s.puan + n); }
function yazit(b, k, n) { puan(b, k, 8 * n); S(b, k).yazit += n; }
function can(b, k, n) { const s = S(b, k), e = s.can; if (n < 0 && s.can <= 0) return 0; s.can = Math.max(0, Math.min(s.tam, s.can + n)); if (!s.can && n < 0) { s.dus = b.d.tur + 1; const y = say(s.canta); if (imza(s, 6)) for (const a of Object.keys(s.canta)) s.canta[a] = Math.ceil(s.canta[a] / 2); else s.canta = {}; s.soru = null; fis(b, k, `liderin düştü${y && !imza(s, 6) ? ', bugünkü ganimet yolda kaldı' : ''}. Yarın geceye dek baygın, sonra 15 canla uyanır`, 'jg11'); } return s.can - e; }
const semaVer = (b, k) => { const d = b.d, s = S(b, k), l = SEMA.map((_, i) => i).filter((i) => !d.semalar.includes(i)); if (!l.length || d.semalar.length >= 3) return null; const i = b.sec(l); d.semalar.push(i); s.sema.push(i); return i; };
function esyaVer(b, k, i) { const s = S(b, k); if (esyaSay(s) >= CANTA || (!ESYA[i][2] && var_(s, i))) return false; s.esya[i] = var_(s, i) + 1; return true; }
// kazancı ya da kaybı işler, sözünü döndürür. tip: gezilen adanın türü (özel kaynak onundur); çanta: ganimet geceye dek liderin sırtındadır
function isle(b, k, g, tip, cantaya) {
  const d = b.d, s = S(b, k), al = {}, ver = {}, l = [], koy = (a, n) => { if (n > 0) { al[a] = (al[a] || 0) + n; if (cantaya) s.canta[a] = (s.canta[a] || 0) + n; else s.dep[a] = (s.dep[a] || 0) + n; } else { let m = Math.min(-n, (s.canta[a] || 0) + (s.dep[a] || 0)); if (m > 0) ver[a] = (ver[a] || 0) + m; const c = Math.min(m, s.canta[a] || 0); if (c) s.canta[a] -= c; s.dep[a] = (s.dep[a] || 0) - (m - c); } };
  for (const a of HEPSI) if (g[a]) koy(a, g[a]); if (g.ozel) koy(tip === BAZALT ? b.sec(OZK) : `s${tip}`, g.ozel); if (g.rs) for (let i = 0; i < Math.abs(g.rs); i++) { const y = g.rs > 0 ? OZK : OZK.filter((a) => s.dep[a] > 0); if (y.length) koy(b.sec(y), Math.sign(g.rs)); }
  if (g.cal) for (let i = 0; i < g.cal; i++) { const y = ORTAK.filter((a) => (s.dep[a] || 0) + (s.canta[a] || 0) > 0); if (y.length) koy(b.sec(y), -1); } if (g.calOzel) { const y = OZK.filter((a) => (s.canta[a] || 0) > 0); if (y.length) koy(b.sec(y), -1); }
  if (al.s9) yazit(b, k, al.s9); if (kayn(al)) l.push(`${kayn(al)} buldun`); if (kayn(ver)) l.push(`${kayn(ver)} gitti`);
  if (g.esya !== undefined) l.push(esyaVer(b, k, g.esya) ? `${kucuk(ESYA[g.esya][0])} buldun` : `${kucuk(ESYA[g.esya][0])} çantana sığmadı`); if (g.rasg) for (let i = 0; i < g.rasg; i++) { const e = b.tam(ESYA.length); if (esyaVer(b, k, e)) l.push(`${kucuk(ESYA[e][0])} buldun`); } if (g.esyaGit) { const y = Object.keys(s.esya).filter((e) => s.esya[e] > 0); if (y.length) { const e = b.sec(y); s.esya[e]--; l.push(`${kucuk(ESYA[e][0])} yandı`); } }
  if (g.puan) { puan(b, k, g.puan); l.push(`${g.puan} puan aldın`); } if (g.koylu) { if (s.koylu < yerSay(s)) { s.koylu++; s.is[2]++; l.push('köyüne 1 köylü katıldı'); } else { koy('e', 3); l.push('kulübelerde yer yok, 3 erzak bıraktılar'); } }
  if (g.birim) { if (birSay(s) < Math.max(4, birYer(s))) { const u = s.t * 3; s.ord[u] = (s.ord[u] || 0) + 1; l.push(`${BIRIM[u][0]} orduna katıldı`); } else { koy('e', 2); l.push('orduda yer yok, 2 erzak verdiler'); } }
  if (g.guc) { s.guc = g.guc[0]; s.gucTur = g.guc[1]; l.push(`liderin ${g.guc[1]} tur ${g.guc[0]} güç kazandı`); } if (g.kisa) { s.kisa = 1; l.push('sıradaki katmana bedelsiz girersin'); } if (g.ucuz) { s.ucuz = 1; l.push('sıradaki eşya 1 kaynak ucuz'); } if (g.taskat) { s.taskat = 1; l.push('taş ocağın bu gece iki kat çalışır'); } if (g.ap) { s.ap += g.ap; l.push(`${g.ap} eylem hakkı kazandın`); }
  if (g.sema) { const i = semaVer(b, k); if (i === null) { koy('m', 2); l.push('2 malzeme buldun'); } else l.push(`kayıp şema buldun. ${SEMA[i][0]}. ${SEMA[i][1]}`); } if (g.gozcu) { s.gozcu = d.tur + g.gozcu; l.push(`kıyın ${g.gozcu} gece gözleniyor, gelen çıkarmayı duyarsın`); }
  if (g.dur) { const y = [1, 2, 3].filter((i) => s.bina[i] && s.dur[i] !== d.tur); if (y.length) { const i = b.sec(y); s.dur[i] = d.tur; l.push(`${kucuk(BINA[i][0])} bu gece duruyor`); } else l.push('bir şey olmadı'); } if (g.harita) { const y = rakipler(d, k); if (y.length) { const h = b.sec(y); s.rapor[h] = { ...(s.rapor[h] || {}), sur: Math.max(0, S(b, h).sur), tur: d.tur }; l.push(`${ADA[S(b, h).t][0]} suru ${S(b, h).sur}`); } }
  if (g.soy) { soyle(b, tip, g.soy); l.push('söylenti yayıldı'); } if (g.hp > 0) { const n = can(b, k, g.hp); if (n) l.push(`liderin ${n} can kazandı`); } else if (g.hp < 0) l.push(`liderin ${-g.hp} can kaybetti`); // canı çağıran düşürür: düşme sözü sonra okunsun
  return liste(l) || 'bir şey çıkmadı';
}
const SOYTIP = { 5: 0, 2: 1, 1: 2, 9: 2, 7: 3 };
function soyle(b, tip, n) { const d = b.d, i = SOYTIP[tip] !== undefined ? SOYTIP[tip] : b.tam(4); d.soy[i] = Math.min(100, d.soy[i] + n * (i === 0 && d.kosul === 0 ? 2 : 1)); }

// ---- keşif
const GUCLER = { // tür → eşyaların gücü
  0: { karanlik: 3, soguk: 3 }, 1: { soguk: 3, zehir: -1 }, 2: { hayvan: 2, insan: 2 }, 3: { tas: -2 }, 4: { tas: 6, hizli: -1 }, 5: { buyu: 5 }, 6: { zehir: 5 }, 8: { hizli: 4 }, 12: { tuzak: 6 }, 13: { soguk: 5 },
};
const esik = (s, x) => Math.max(1, x.es - oz(s, 11) - (var_(s, 10) ? 1 : 0));
function kesifGuc(s, x) { let g = lGuc(s) + (lider(s, 0) ? 3 : 0), yak = []; for (const i of Object.keys(GUCLER)) { const v = GUCLER[i][x.tur]; if (!v || !var_(s, i)) continue; if (ESYA[i][2]) { yak.push([+i, v]); continue; } g += v; } if (imza(s, 9) && x.tur === 'tas') g += 3; if (imza(s, 1) && x.tur === 'buyu') g += 2; yak.sort((a, c) => a[1] - c[1]); return { g, yak }; }
const bedelEsya = (s, x) => { const l = []; for (const g of x.bedel.i || []) { const i = g.find((e) => var_(s, e) > l.filter((q) => q === e).length); if (i === undefined) return null; l.push(i); } return l; };
const kesifOlur = (s, t, kt) => { const x = KATMAN[t][kt], v = s.kat[t] || 0; if (kt > v) return false; if (kt < v || s.kisa) return true; const { i, ...g } = x.bedel; return !!coz(s, g) && !!bedelEsya(s, x); };
const korur = (s, tur) => (tur === 'zehir' ? lider(s, 7) || imza(s, 7) : tur === 'soguk' ? lider(s, 5) || lider(s, 1) || imza(s, 5) || var_(s, 1) || oz(s, 15) : tur === 'tuzak' ? imza(s, 8) : tur === 'kaya' ? imza(s, 4) : false);
function kesif(b, k, t, kt) {
  const d = b.d, s = S(b, k), x = KATMAN[t][kt], yeni = kt === (s.kat[t] || 0); let harcanan = []; s.gezdi = 1;
  if (yeni && !s.kisa) { const { i, ...g } = x.bedel; ode(s, coz(s, g)); harcanan = bedelEsya(s, x).filter((e) => ESYA[e][2]); harcanan.forEach((e) => { s.esya[e]--; }); } if (yeni) s.kisa = 0;
  const { g, yak } = kesifGuc(s, x), E = esik(s, x), z = b.tam(4); let G = g + harcanan.reduce((a, e) => a + ((GUCLER[e] || {})[x.tur] || (e === 9 ? 6 : 0)), 0); const kul = []; while (G + z < E && yak.length) { const [i, v] = yak.pop(); G += v; s.esya[i]--; kul.push(kucuk(ESYA[i][0])); if (i === 8) s.canta.e = (s.canta.e || 0) + 1; }
  fis(b, k, `${x.ad}. ${x.teh} karşına çıktı${kul.length ? `, ${liste(kul)} kullandın` : ''}`, no2('jk', t * 5 + kt)); if (t === 2 && harcanan.concat(kul.length ? [0] : []).includes(0) && var_(s, 0) >= 0 && kul.includes('meşale')) can(b, k, -3);
  if (G + z >= E) return ganimet(b, k, t, kt, 1); s.soru = { t: 'risk', a: t, kt, fark: E - G - z };
}
function ganimet(b, k, t, kt, olay) {
  const d = b.d, s = S(b, k), x = KATMAN[t][kt], yeni = kt === (s.kat[t] || 0), g = {}; for (const a of Object.keys(x.odul)) g[a] = x.odul[a];
  if (!yeni) { delete g.s9; delete g.esya; delete g.puan; delete g.harita; for (const a of Object.keys(g)) g[a] = Math.max(1, Math.floor(g[a] / 2)); if (!Object.keys(g).length) g[t === BAZALT ? 'rs' : `s${t}`] = 1; }
  const oa = `s${t}`, ekle = (n) => { if (t !== BAZALT) g[oa] = (g[oa] || 0) + n; }; if (lider(s, 4) && (kt === 1 || kt === 2)) for (const a of Object.keys(g)) if (a === 't' || a[0] === 's') g[a] *= 2; if (d.olay === 8 && g[oa]) g[oa] *= 2; if (lider(s, 1) && t === 1) ekle(1); if (sema(s, 11)) ekle(1); if (d.kosul === 3) g.s4 = (g.s4 || 0) + 1; if (lider(s, 5)) g.e = (g.e || 0) + 2; if (g.s9 === undefined && imza(s, 3)) can(b, k, 4);
  const soz = isle(b, k, g, t, 1); if (yeni) puan(b, k, 3); fis(b, k, `${x.teh} yenildi. ${buyuk(soz)}${yeni ? ', 3 puan aldın' : ''}`, 'jg08'); if (x.soy && yeni) soyle(b, t, x.soy);
  if (yeni) { s.kat[t] = kt + 1; if (kt === 2 && s.lsv < 2) terfi(b, k); if (kt === 4 && s.lsv < 3) terfi(b, k); if (kt === 3 && !imza(s, t)) imzaVer(b, k, t); if (kt >= 2 && b.r() < 0.25) { const i = semaVer(b, k); if (i !== null) fis(b, k, `kayıp şema buldun. ${SEMA[i][0]}. ${SEMA[i][1]}`, no2('js', i)); } }
  if (olay && s.can > 0) kesifOlay(b, k, t);
}
function terfi(b, k) { const s = S(b, k); if (s.lsv >= 3) return; s.lsv++; s.tam += 4; s.can += s.can > 0 ? 4 : 0; fis(b, k, `${ADA[s.t][3]} ${s.lsv}. seviyeye çıktı, 2 güç ve 4 can kazandı`, no2('jl', s.t)); }
function imzaVer(b, k, i) { const s = S(b, k); if (imza(s, i)) return; s.imza.push(i); fis(b, k, `${IMZA[i][0]} artık liderinin. ${IMZA[i][1]} güç. ${IMZA[i][2]}`, no2('ji', i)); }
function kesifOlay(b, k, t) {
  const s = S(b, k), z = b.r(); if (z < 0.2) return; if (z < 0.36) { s.soru = { t: 'kultur', i: t * 3 + b.tam(3), a: t }; fis(b, k, `${KULTUR[s.soru.i][0]} karşına çıktı`, no2('jc', s.soru.i)); return; }
  if (z < 0.58) { const i = b.tam(20); if (i === 19 && b.d.semalar.length >= 3) return; fis(b, k, `${IYI[i][0]}. ${buyuk(isle(b, k, IYI[i][1], t, 1))}`, no2('jy', i)); return; }
  if (z < 0.8) { const l = DENGE.map((_, i) => i).filter((i) => olur(s, DENGE[i][1])); const i = b.sec(l); s.soru = { t: 'denge', i, a: t }; fis(b, k, `${DENGE[i][0]} karşına çıktı`, no2('jd', i)); return; }
  const i = b.tam(20), [ad, kor, z_] = KOTU[i]; let e; if (kor.yok !== undefined && !var_(s, kor.yok)) e = 'yanında ateş yok'; else if (kor.e) { const x = kor.e.find((q) => var_(s, q)); if (x !== undefined) { e = kucuk(ESYA[x][0]); if (ESYA[x][2]) s.esya[x]--; } } if (!e && kor.s !== undefined && sema(s, kor.s)) e = kucuk(SEMA[kor.s][0]); if (!e && kor.tur && korur(s, kor.tur)) e = 'liderin hazırlıklı'; if (!e && kor.guc && lGuc(s) >= kor.guc) e = 'liderin güçlü';
  if (e) return fis(b, k, `${ad}. Zarar görmedin, ${e}`, no2('jt', i)); fis(b, k, `${ad}. ${buyuk(isle(b, k, zarar(s, z_, kor.tur), t))}`, no2('jt', i)); if (z_.hp) can(b, k, zarar(s, z_, kor.tur).hp);
}
const zarar = (s, z, tur) => (z.hp < 0 && lider(s, 1) && (tur === 'zehir' || tur === 'soguk') ? { ...z, hp: Math.ceil(z.hp / 2) } : z);
const olur = (s, g) => { const { i, rs, ...r } = g; return !!coz(s, r) && (!rs || OZK.some((a) => s.dep[a] > 0)) && (!i || i.some((e) => var_(s, e))); };
const KSOZ = (g, tip) => liste([kayn(g), g.ozel && `${g.ozel} ${tip === BAZALT ? 'özel kaynak' : KAYNAK[`s${tip}`]}`, g.rs > 0 && `${g.rs} rastgele özel kaynak`, g.esya !== undefined && kucuk(ESYA[g.esya][0]), g.rasg && `${g.rasg} rastgele eşya`, g.puan && `${g.puan} puan`, g.koylu && '1 köylü', g.birim && '1 birim', g.guc && `${g.guc[1]} tur ${g.guc[0]} güç`, g.harita && 'bir rakibin suru', g.soy && 'söylenti', g.hp > 0 && `${g.hp} can`]);
const ZSOZ = (g) => liste([g.hp < 0 && `${-g.hp} can`, ...ORTAK.map((a) => g[a] < 0 && `${-g[a]} ${KAYNAK[a]}`)]), ISOZ = (g) => liste([kayn(g), g.rs && `${g.rs} özel kaynak`, g.i && kucuk(g.i.map((e) => ESYA[e][0]).join(' ya da '))]);
function cevap(b, k, v) {
  const s = S(b, k), q = s.soru; s.soru = null;
  if (q.t === 'risk') { if (v) { const n = Math.max(1, 6 + Math.max(0, q.fark - 2) - (var_(s, 2) ? 4 : 0)); fis(b, k, `dişini sıktın, liderin ${n} can kaybetti`, 'jg10'); can(b, k, -n); if (s.can > 0) ganimet(b, k, q.a, q.kt, 0); } else { const y = !var_(s, 11) && isle(b, k, { cal: 1 }, q.a); fis(b, k, `geri çekildin${y && y !== 'bir şey çıkmadı' ? `, ${y}` : ''}`, 'jg09'); } return; }
  if (q.t === 'denge') { const [ad, is, ve, sa] = DENGE[q.i]; if (!v) return fis(b, k, 'yoluna devam ettin', 'jg07'); const { i, rs, ...r } = is; ode(s, coz(s, r) || {}); if (rs) isle(b, k, { rs: -rs }, q.a); if (i) { const e = i.find((x) => var_(s, x)); if (ESYA[e][2] || q.i === 12) s.esya[e]--; } if (sa && b.r() < 0.5) { fis(b, k, `${ad}. Tutmadı, ${isle(b, k, sa, q.a)}`, 'jg10'); if (sa.hp) can(b, k, sa.hp); return; } fis(b, k, `${ad}. ${buyuk(isle(b, k, ve, q.a, 1))}`, 'jg08'); if (ve.hp < 0) can(b, k, ve.hp); return; }
  if (q.t === 'kultur') { const [ad, ge, od, ce] = KULTUR[q.i]; if (!v) return fis(b, k, 'yoluna devam ettin', 'jg07'); const e = ge.i && ge.i.find((x) => var_(s, x)), ok = ge.i ? e !== undefined : ge.g ? lGuc(s) >= ge.g : b.r() < 0.5; if (ok && e !== undefined && ESYA[e][2]) s.esya[e]--; fis(b, k, `${ad}. ${ok ? buyuk(isle(b, k, od, q.a, 1)) : `Olmadı, ${isle(b, k, ce, q.a)}`}`, ok ? 'jg08' : 'jg10'); if (!ok && ce.hp) can(b, k, ce.hp); return; }
  if (q.t === 'al') { if (!v) return; s.ap--; s.gemi[0]--; ode(s, { [q.v]: q.n }); b.d.posta.push({ t: 'takas', kim: k, h: q.h, v: q.v, n: q.n, a: v.a, an: v.n }); fis(b, k, `ticaret gemin ${b.ad(q.h)} oyuncusuna teklif götürüyor. ${buyuk(kayn({ [q.v]: q.n }))} verip ${kayn({ [v.a]: v.n })} istedin`, 'jg13'); }
}

// ---- eylemler. Her biri 1 eylem hakkı ister; `liste_` yapılabilecekleri verir, `yap_` yapar
const sirala = (d) => { d.sira = d.s.findIndex((s) => !s.elendi && !s.bitti); };
function hamleler(d, k, b) {
  const s = d.s[k], l = []; if (!s || s.elendi || s.bitti || d.asama !== 'gunduz') return []; const q = s.soru;
  if (q) { if (q.t === 'al') { for (const a of HEPSI) if (a !== q.v) for (const n of [1, 2, 3]) l.push({ k: 'cevap', v: { a, n } }); l.push({ k: 'cevap', v: 0 }); return l; } return [{ k: 'cevap', v: 1 }, { k: 'cevap', v: 0 }]; }
  [0, 1, 2].forEach((i) => { if (s.is.some((n, j) => j !== i && n > 0)) l.push({ k: 'is', i }); }); if (var_(s, 7) && s.can > 0 && s.can < s.tam) l.push({ k: 'ic' }); s.gelen.forEach((t, i) => { if (t.t !== 'takas' || (s.dep[t.a] || 0) >= t.an) l.push({ k: 'yanit', i, v: 1 }); l.push({ k: 'yanit', i, v: 0 }); });
  if (d.takim) sag(d).forEach((h) => { if (h !== k && dost(d, h, k)) HEPSI.forEach((a) => { [1, 3].forEach((n) => { if (s.dep[a] >= n) l.push({ k: 'yolla', h, a, n }); }); }); });
  const pazar = (s.bina[6] || lider(s, 6)) && !(s.ambargo > d.tur), gem = s.gemi[0] > 0 || lider(s, 6), bed = oz(s, 18) > s.pazar; if (pazar && gem && (s.ap > 0 || bed)) pazarlar(d, k).forEach((h) => { ORTAK.forEach((v) => { if ((s.dep[v] || 0) >= kur(s)) l.push({ k: 'pazar', h, v }); }); });
  if (s.ap > 0) {
    ORTAK.forEach((a) => l.push({ k: 'topla', a })); if (s.gezer !== d.tur && saglam(b, s)) tipler(d, k).forEach((t) => { for (let kt = 0; kt < 5; kt++) if (kesifOlur(s, t, kt)) l.push({ k: 'kesif', a: t, kt }); });
    if (!s.destek) {
      if (s.koylu < yerSay(s) && s.dep.e >= 3) l.push({ k: 'koylu' }); BINA.forEach((x, i) => { if (s.bina[i] < 3 && s.cag >= x[2] && coz(s, binaBedel(s, i))) l.push({ k: 'bina', i }); }); YER.forEach((x, i) => { if (!s.yer[i] && s.cag >= x[2] && coz(s, x[1])) l.push({ k: 'yer', i }); });
      tipler(d, k).forEach((t) => [0, 1, 2].forEach((j) => { const i = t * 3 + j; if ((s.oz[i] || 0) < 3 && s.cag >= j + 2 && coz(s, ozBedel(s, i), t)) l.push({ k: 'oz', i }); if (s.bina[5] && s.cag >= (j === 2 ? 3 : 2)) for (const n of d.kosul === 4 ? [1, 2, 3] : [1, 2]) { const g = birBedel(b, s, i), c = {}; Object.keys(g).forEach((a) => { c[a] = g[a] * n; }); if (birSay(s) + n <= birYer(s) && coz(s, c, t === BAZALT ? undefined : t)) l.push({ k: 'egit', u: i, n }); } }));
      if ((s.sur < surTam(d, s) || s.ocak < ocakTam(s)) && s.dep.t >= 2) l.push({ k: 'onar' }); const c = CAG[s.cag + 1]; if (c && coz(s, c[1])) [0, 1].forEach((y) => l.push({ k: 'cag', y })); if (s.dik < 3 && s.cag > (s.dik < 2 ? 1 : 3) && dikOde(s)) l.push({ k: 'dikili' });
      [0, 1].forEach((j) => { const i = s.t * 2 + j; if (!s.kiyi.includes(i) && s.cag > 1 && coz(s, kiyiBedel(s))) l.push({ k: 'kiyi', i }); });
      if (s.bina[6]) GEMI.forEach((x, i) => { if (s.cag >= x[2] && coz(s, gemiBedel(s, i)) && (i === 2 ? s.sav.length < 3 : s.gemi[i] < 2)) l.push({ k: 'gemi', i }); });
      koloni(d, k).forEach((h) => { if (s.dep.t >= 2 && d.ada[h].kar < 30) l.push({ k: 'karakol', h }); });
    }
    if (s.bina[4] && !s.destek && esyaSay(s) < CANTA) ESYA.forEach((x, i) => { if ((ESYA[i][2] || !var_(s, i)) && coz(s, esyaBedel(s, i))) l.push({ k: 'zan', i }); });
    if (!s.destek) {
      if (s.gemi[1]) rakipler(d, k).forEach((h) => [0, 1, 2].forEach((o) => l.push({ k: 'casus', h, o })));
      if (s.bina[6] || s.gemi[0]) rakipler(d, k).forEach((h) => { if (s.gemi[0]) HEPSI.forEach((v) => [1, 2, 3].forEach((n) => { if (s.dep[v] >= n) l.push({ k: 'takas', h, v, n }); })); if (!paktli(d, k, h) && !d.posta.some((t) => t.kim === k && t.h === h && t.t !== 'takas')) { l.push({ k: 'pakt', h }); if (coz(s, { s: 2 })) l.push({ k: 'harac', h, v: 's' }); ORTAK.forEach((v) => { if (s.dep[v] >= 4) l.push({ k: 'harac', h, v }); }); } });
      if (s.sav.length) rakipler(d, k).forEach((h) => { if (!d.abluka.some((a) => a.k === k && a.h === S({ d }, h).ev)) l.push({ k: 'abluka', h }); });
      if (s.gemi[3]) { const sm = saglam(b, s), n = birSay(s), git = (h) => { if (n) { if (sm) l.push({ k: 'sefer', h, l: 1, y: 0 }); l.push({ k: 'sefer', h, l: 0, y: 0 }); if (n > 1) { if (sm) l.push({ k: 'sefer', h, l: 1, y: 1 }); l.push({ k: 'sefer', h, l: 0, y: 1 }); } } else if (sm) l.push({ k: 'sefer', h, l: 1, y: 0 }); }; d.ada.forEach((a, h) => { if (a.sahip < 0 || taraf(d, a.sahip) !== taraf(d, k)) git(h); }); if (!d.krater) git(-1); if (d.fener < 0) git(-2); }
      if (coz(s, { s: 1 })) for (let i = 0; i < 6; i++) l.push({ k: 'soylenti', i }); if (s.ap > 1 && !d.efs && coz(s, { s: 3 })) EFSANE.forEach((x, i) => { if (x[4].some((t) => tipler(d, k).includes(t))) l.push({ k: 'uyandir', i }); });
      if (d.efs && (birSay(s) || saglam(b, s))) l.push({ k: 'efsane' });
    }
  }
  l.push({ k: 'bitir' }); return l;
}
const kur = (s) => (oz(s, 8) ? 2 : 3), pazarlar = (d, k) => d.ada.map((_, i) => i).filter((i) => d.ada[i].sahip < 0 && d.ada[i].t !== BAZALT);
function ticPuan(b, k, oyuncuyla) { const d = b.d, s = S(b, k); let n = oyuncuyla ? 3 : 2; if (lider(s, 6)) n += oyuncuyla ? 2 : 1; if (d.olay === 4) n += 4; if (d.kosul === 2) n++; if (oyuncuyla) n += oz(s, 19) + (d.kosul === 5 ? 2 : 0); puan(b, k, n); soyle(b, -1, 4); if (sema(s, 8)) s.dep[b.sec(ORTAK)]++; return n; }
function yap_(b, k, h) {
  const d = b.d, s = S(b, k);
  if (h.k === 'is') { const l = [0, 1, 2].filter((i) => i !== h.i && s.is[i] > 0).sort((x, y) => s.is[y] - s.is[x]); s.is[l[0]]--; s.is[h.i]++; return fis(b, k, `${s.is[0]} köylü odunda, ${s.is[1]} köylü taşta, ${s.is[2]} köylü erzakta`, ['jg02', 'jg03', 'jg04'][h.i]); }
  if (h.k === 'cevap') return cevap(b, k, h.v); if (h.k === 'ic') { s.esya[7]--; return fis(b, k, `iksiri içtin, liderin ${can(b, k, 12)} can kazandı`, 'je07'); }
  if (h.k === 'yanit') { const t = s.gelen.splice(h.i, 1)[0]; return yanit(b, k, t, h.v); }
  if (h.k === 'yolla') { ode(s, { [h.a]: h.n }); S(b, h.h).dep[h.a] = (S(b, h.h).dep[h.a] || 0) + h.n; fis(b, k, `${b.ad(h.h)} oyuncusuna ${kayn({ [h.a]: h.n })} verdin`, 'jg14'); return fis(b, h.h, `${b.ad(k)} sana ${kayn({ [h.a]: h.n })} verdi`, 'jg14'); }
  if (h.k === 'pazar') { const a = `s${d.ada[h.h].t}`, bed = oz(s, 18) > s.pazar; ode(s, { [h.v]: kur(s) }); if (bed) s.pazar++; else s.ap--; s.dep[a] = (s.dep[a] || 0) + 1; if (oz(s, 8)) s.dep.m += oz(s, 8); const n = ticPuan(b, k, 0); return fis(b, k, `${ADA[d.ada[h.h].t][0]} pazarında ${kayn({ [h.v]: kur(s) })} verdin, ${kayn({ [a]: 1, m: oz(s, 8) })} aldın. ${n} puan`, 'jg14'); }
  if (h.k === 'takas') { s.soru = { t: 'al', h: h.h, v: h.v, n: h.n }; return; }
  s.ap--;
  if (h.k === 'topla') { const n = 2 + (h.a !== 'e' && lider(s, 2) && s.cag < 2 ? 1 : 0); s.dep[h.a] += n; return fis(b, k, `liderin ${kayn({ [h.a]: n })} topladı`, { o: 'jg02', t: 'jg03', e: 'jg04' }[h.a]); }
  if (h.k === 'kesif') return kesif(b, k, h.a, h.kt);
  if (h.k === 'koylu') { s.dep.e -= 3; s.koylu++; const i = s.is.indexOf(Math.min(...s.is)); s.is[i]++; return fis(b, k, `köyüne 1 köylü katıldı, işi ${['odun', 'taş', 'erzak'][i]}`, 'jg06'); }
  if (h.k === 'bina') { const e = surTam(d, s); ode(s, binaBedel(s, h.i)); s.bina[h.i]++; puan(b, k, 3); const eski = OCAK[s.bina[0] - 1]; if (h.i === 0) s.ocak += OCAK[s.bina[0]] - eski; s.sur += surTam(d, s) - e; return fis(b, k, `${kucuk(BINA[h.i][0])} ${s.bina[h.i]}. seviye. ${BINA[h.i][3][s.bina[h.i] - 1]}`, no2('jb', h.i)); }
  if (h.k === 'yer') { ode(s, YER[h.i][1]); s.yer[h.i] = 1; return fis(b, k, `${kucuk(YER[h.i][0])} açıldı. ${YER[h.i][3]}`, ['jb09', 'jb10'][h.i]); }
  if (h.k === 'oz') { const t = Math.floor(h.i / 3), e = surTam(d, s); ode(s, coz(s, ozBedel(s, h.i), t)); s.oz[h.i] = (s.oz[h.i] || 0) + 1; puan(b, k, 3); s.sur += surTam(d, s) - e; return fis(b, k, `${OZEL[h.i][0]} ${s.oz[h.i]}. seviye. ${OZEL[h.i][2].replace('{v}', oz(s, h.i)).replace('{v}', oz(s, h.i))}`, no2('jo', h.i)); }
  if (h.k === 'egit') { const t = Math.floor(h.u / 3), g = birBedel(b, s, h.u), c = {}; Object.keys(g).forEach((a) => { c[a] = g[a] * h.n; }); ode(s, coz(s, c, t === BAZALT ? undefined : t)); s.ord[h.u] = (s.ord[h.u] || 0) + h.n; return fis(b, k, `${h.n} ${BIRIM[h.u][0]} orduna katıldı. Ordun ${birSay(s)} birim`, no2('ju', h.u)); }
  if (h.k === 'onar') { s.dep.t -= 2; const e = s.sur, o = s.ocak; s.sur = Math.min(surTam(d, s), s.sur + 20); s.ocak = Math.min(ocakTam(s), s.ocak + 10); return fis(b, k, `${liste([s.sur > e && `surun ${s.sur}`, s.ocak > o && `ocağın ${s.ocak}`])} oldu`, 'jg26'); }
  if (h.k === 'cag') { ode(s, coz(s, CAG[s.cag + 1][1])); const e = surTam(d, s); s.cag++; s.yol[s.cag] = h.y; puan(b, k, 10); s.sur += surTam(d, s) - e; if (s.cag === 3) s.ap++; const y = CAG[s.cag][2][h.y]; fis(b, k, `${CAG[s.cag][0]} başladı, 10 puan. ${y[0]}. ${y[1]}`, 'jg05'); return; }
  if (h.k === 'dikili') { ode(s, dikOde(s)); s.dik++; b.yap(k, `Takımada Dikilitaşı'nın ${s.dik}. aşamasını bitirdi`, 'jb08'); if (s.dik === 2 && !d.efs) uyan(b, 2); if (s.dik === 3) { s.dikTur = d.tur; b.yaz(`${b.ad(k)} iki gece dikilitaşını korursa kazanır.`, 'jg23'); } return; }
  if (h.k === 'kiyi') { ode(s, kiyiBedel(s)); s.kiyi.push(h.i); if (KIYI[h.i][2] === 'u') s.ocak += KIYI[h.i][1]; return fis(b, k, `${KIYI[h.i][0]} kuruldu. ${KIYI[h.i][3]}`, no2('jm', h.i)); }
  if (h.k === 'gemi') { ode(s, coz(s, gemiBedel(s, h.i))); if (h.i === 2) s.sav.push(30); else s.gemi[h.i]++; return fis(b, k, `${kucuk(GEMI[h.i][0])} suya indi`, 'jg13'); }
  if (h.k === 'karakol') { s.dep.t -= 2; d.ada[h.h].kar += 8; return fis(b, k, `${ADA[d.ada[h.h].t][0]} karakolu güçlendi, ${d.ada[h.h].kar} güç`, 'jg26'); }
  if (h.k === 'zan') { ode(s, esyaBedel(s, h.i)); s.ucuz = 0; s.esya[h.i] = var_(s, h.i) + 1; return fis(b, k, `${kucuk(ESYA[h.i][0])} hazır. ${ESYA[h.i][3]}`, no2('je', h.i)); }
  if (h.k === 'casus') { s.gemi[1]--; d.casus.push({ k, h: h.h, o: h.o }); return fis(b, k, `casus teknen gece ${ADA[S(b, h.h).t][0]} kıyısına varacak`, 'jg15'); }
  if (h.k === 'pakt') { d.posta.push({ t: 'pakt', kim: k, h: h.h }); return fis(b, k, `${b.ad(h.h)} oyuncusuna 5 turluk ittifak teklif ettin`, 'jg24'); }
  if (h.k === 'harac') { const g = h.v === 's' ? coz(s, { s: 2 }) : { [h.v]: 4 }; ode(s, g); d.posta.push({ t: 'harac', kim: k, h: h.h, g }); return fis(b, k, `${b.ad(h.h)} oyuncusuna 3 turluk barış için ${kayn(g)} önerdin`, 'jg24'); }
  if (h.k === 'abluka') { d.abluka.push({ k, h: S(b, h.h).ev }); return fis(b, k, `savaş gemin bu gece ${ADA[S(b, h.h).t][0]} önünde ablukada`, 'jg30'); }
  if (h.k === 'sefer') return seferCik(b, k, h);
  if (h.k === 'soylenti') { ode(s, coz(s, { s: 1 })); if (h.i < 4) { d.soy[h.i] = Math.min(100, d.soy[h.i] + 25 * (h.i === 0 && d.kosul === 0 ? 2 : 1)); d.fisilti.push({ m: SOYLENTI[h.i], k, sahte: 1 }); } else { d.fisilti.push({ m: YEM[h.i - 4][1], k, sahte: 1 }); d.yem = h.i - 4; } return fis(b, k, 'söylentin gece bütün adalara yayılacak', 'jg22'); }
  if (h.k === 'uyandir') { s.ap--; ode(s, coz(s, { s: 3 })); d.uyandir = { i: h.i, k }; return fis(b, k, `${EFSANE[h.i][0]} bu gece uyanacak`, 'jg22'); }
  if (h.k === 'efsane') return efsVur(b, k);
}
const YAR = (ord) => { const y = {}; let top_ = 0; Object.keys(ord).forEach((u) => { const n = ord[u]; for (let i = 0; i < n; i++) { if (top_ % 2 === 0) y[u] = (y[u] || 0) + 1; top_++; } }); return y; };
const adaSoz = (d, h) => (h < 0 ? FELAKET[-h - 1][0] : ADA[d.ada[h].t][0]);
function seferCik(b, k, h) {
  const d = b.d, s = S(b, k), ord = h.y ? YAR(s.ord) : { ...s.ord }; Object.keys(ord).forEach((u) => { s.ord[u] -= ord[u]; if (!s.ord[u]) delete s.ord[u]; }); s.gemi[3]--; if (h.l) s.yolda = 1; const esk = s.sav.length && !d.abluka.some((a) => a.k === k) ? [s.sav.pop()] : [], bar = var_(s, 9); s.esya[9] = 0; const n = gece(b, k, h.h);
  d.sefer.push({ k, h: h.h, kal: n, ord, l: h.l, esk, bar }); fis(b, k, `ordun ${adaSoz(d, h.h)} yolunda, ${say(ord)} birim${h.l ? ', liderin başında' : ''}${esk.length ? ', savaş gemisi eşliğinde' : ''}. ${n === 1 ? 'Bu gece' : `${n} gece sonra`} varır`, 'jg30');
  const c = h.h >= 0 ? d.ada[h.h].sahip : -1; if (c >= 0) { const p = d.ada[h.h].ev.concat(c).map((x) => paktli(d, k, x)).find(Boolean); if (p) { d.pakt = d.pakt.filter((x) => x !== p); puan(b, k, -10); s.ambargo = d.tur + 3; b.yap(k, 'antlaşmayı bozdu, 10 puan kaybetti. İhanet eden 3 tur pazara giremez', 'jg23', 'Antlaşmayı bozdun, 10 puan kaybettin. 3 tur pazara giremezsin'); } d.ada[h.h].ev.concat(c).filter((x, i, a) => a.indexOf(x) === i).forEach((x) => { const y = S(b, x); if (n > 1 && (y.gozcu >= d.tur || kiyi(y, 'i') || (oz(y, 25) && mesafe(d, y.ev, s.ev) <= 1))) d.haber.push({ k: x, m: `${ADA[s.t][0]} üzerinden bir çıkarma geliyor` }); }); }
}
function yanit(b, k, t, v) {
  const d = b.d, s = S(b, k), g = S(b, t.kim), geri = () => { if (t.t === 'takas') { g.dep[t.v] = (g.dep[t.v] || 0) + t.n; g.gemi[0]++; } if (t.t === 'harac') Object.keys(t.g).forEach((a) => { g.dep[a] += t.g[a]; }); };
  if (!v || g.elendi) { geri(); if (v === 0) { fis(b, k, 'teklifi geri çevirdin', 'jg24'); } if (!g.elendi) fis(b, t.kim, `${b.ad(k)} teklifini kabul etmedi`, 'jg24'); return; }
  if (t.t === 'takas') { ode(s, { [t.a]: t.an }); g.dep[t.a] = (g.dep[t.a] || 0) + t.an; s.dep[t.v] = (s.dep[t.v] || 0) + t.n; g.gemi[0]++; const x = ticPuan(b, k, 1), y = ticPuan(b, t.kim, 1); fis(b, k, `takas tamam. ${buyuk(kayn({ [t.v]: t.n }))} aldın, ${x} puan`, 'jg14'); return fis(b, t.kim, `${b.ad(k)} takası kabul etti. ${buyuk(kayn({ [t.a]: t.an }))} aldın, ${y} puan`, 'jg14'); }
  if (t.t === 'harac') Object.keys(t.g).forEach((a) => { s.dep[a] = (s.dep[a] || 0) + t.g[a]; }); if (paktli(d, k, t.kim)) return; d.pakt.push({ a: k, b: t.kim, son: d.tur + (t.t === 'pakt' ? 5 : 3) }); const m = t.t === 'pakt' ? '5 turluk ittifak' : '3 turluk barış'; fis(b, k, `${b.ad(t.kim)} ile ${m} kurdun`, 'jg24'); fis(b, t.kim, `${b.ad(k)} ile ${m} kurdun`, 'jg24');
}

// ---- gece
const liste2 = (l) => `${l.filter(Boolean).join('. ')}.`;
function kayip(b, k, ord, n) { const s = S(b, k), ol = {}; n = Math.max(0, n - (sema(s, 6) ? 1 : 0)); while (n > 0 && say(ord)) { const u = Object.keys(ord).filter((x) => ord[x] > 0).sort((x, y) => BIRIM[x][1] - BIRIM[y][1])[0]; ord[u]--; if (!ord[u]) delete ord[u]; ol[u] = (ol[u] || 0) + 1; n--; } return say(ol); }
const kayipSoz = (n) => (n ? `${n} birim kaybetti` : 'kayıp vermedi'), kaybim = (n) => (n ? `${n} birim kaybettin` : 'kayıp vermedin');
function don(b, x) { const s = S(b, x.k); if (s.elendi) return; Object.keys(x.ord).forEach((u) => { s.ord[u] = (s.ord[u] || 0) + x.ord[u]; }); if (x.l) s.yolda = 0; s.sav.push(...x.esk.filter((c) => c > 0)); }
function saldiriGuc(b, x) { const s = S(b, x.k); return ordGuc(s, x.ord, 1) + (x.l && s.can > 0 ? lGuc(s) + (lider(s, 0) ? 3 : 0) + (imza(s, 0) ? 3 : 0) : 0) + (say(x.ord) ? oz(s, 2) + oz(s, 21) + (yol(s, 3, 1) ? 4 : 0) : 0); }
function deniz(b, x, l) { // savunanın kıyıdaki savaş gemileri eşlikçiyle çarpışır; eşliksiz çıkarma yolda yıpranır
  const d = b.d, sv = l.map((k) => S(b, k)).filter((s) => s.sav.length); if (!sv.length) return 0; const p = sv.reduce((a, s) => a + s.sav.length, 0), vur = p * 8, e = x.esk.length; let kal = vur;
  if (e) { x.esk = x.esk.map((c) => { const n = Math.min(c, kal); kal -= n; return c - n; }).filter((c) => c > 0); let g = e * 8; sv.forEach((s) => { s.sav = s.sav.map((c) => { const n = Math.min(c, g); g -= n; return c - n; }).filter((c) => c > 0); }); kal = 0; }
  const m = e ? `savaş gemileri kıyıda çarpıştı` : `savaş gemileri çıkarmayı kıyıda karşıladı, ${kal} güç eksildi`; l.concat(x.k).forEach((k) => fis(b, k, m, 'jg17')); return kal;
}
function varis(b, x) {
  const d = b.d, k = x.k, s = S(b, k); if (s.elendi) return; const yer = adaSoz(d, x.h); let G = saldiriGuc(b, x);
  if (x.h < 0) { const f = FELAKET[-x.h - 1], i = -x.h - 1; if (i ? d.fener >= 0 : d.krater) { fis(b, k, `${yer} çoktan susmuş, ordun döndü`, 'jg32'); return don(b, x); } if (G >= f[2]) { if (i) d.fener = taraf(d, k); else d.krater = 1; isle(b, k, f[3], s.t); b.yap(k, i ? 'Uğuldayan Resif üzerindeki feneri yaktı, taşkınlar durdu' : 'Kızıl Krater vanasını kapattı, yanardağ sustu', i ? 'jg28' : 'jg27', i ? 'Uğuldayan Resif üzerindeki feneri yaktın, taşkınlar durdu' : 'Kızıl Krater vanasını kapattın, yanardağ sustu'); } else { const n = kayip(b, k, x.ord, 1); fis(b, k, `${yer} için gücün yetmedi, ${G} güç, gereken ${f[2]}. ${buyuk(kaybim(n))}`, 'jg10'); if (x.l) can(b, k, -5); } return don(b, x); }
  const a = d.ada[x.h]; if (a.sahip >= 0 && taraf(d, a.sahip) === taraf(d, k)) return don(b, x);
  const ev = a.ev.filter((q) => !S(b, q).elendi && !S(b, q).destek);
  if (!ev.length) { // boş ada ya da koloni
    const M = a.sahip < 0 ? muhafiz(d, k, x.h) : a.kar, eski = a.sahip, n = kayip(b, k, x.ord, Math.floor(M / 8)); if (x.l) can(b, k, -Math.min(8, Math.floor(M / 5))); if (G < M) { fis(b, k, `${yer} muhafızı güçlü çıktı. ${G} güçle vurdun, onda ${M} vardı. ${buyuk(kaybim(n))}`, 'jg19'); if (eski >= 0) fis(b, eski, `${yer} karakolun ${b.ad(k)} oyuncusunun baskınını geri püskürttü`, 'jg19'); return don(b, x); }
    a.sahip = k; a.kar = KARAKOL + (a.t === BAZALT ? 10 : 0); puan(b, k, 15); b.yap(k, `${yer} adasını ele geçirdi`, 'jg21', undefined); if (say(x.ord) > 1) { kayip(b, k, x.ord, 1 + (sema(s, 6) ? 1 : 0)); fis(b, k, 'adada 1 birim nöbete kaldı', 'jg24'); } if (a.t === BAZALT) { yazit(b, k, 1); s.dep.s9 = (s.dep.s9 || 0) + 1; fis(b, k, 'tapınakta 1 Kurucu Yazıtı buldun', 'jy08'); imzaVer(b, k, BAZALT); s.sur += 10; } if (s.lsv < 2) terfi(b, k); return don(b, x);
  }
  // köye baskın: kıyı savunması, ordular, sur, ocak
  ev.forEach((q) => { S(b, q).son_ = 0; }); const z = ev.find((q) => kiyi(S(b, q), 'z') && !S(b, q).fener); if (z !== undefined) { S(b, z).fener = 1; x.kal = 1; fis(b, z, 'sahte liman feneri bir çıkarmayı kayalıklara çekti, 1 gece gecikti', 'jm05'); fis(b, k, 'sahte bir fener gemini kayalıklara çekti, 1 gece geciktin', 'jm05'); d.sefer.push(x); return; }
  G -= deniz(b, x, ev); let kes = 0; const agir = Object.keys(x.ord).some((u) => u % 3 === 2); ev.forEach((q) => { const y = S(b, q); kes += kiyi(y, 'g') + (agir ? kiyi(y, 'a') : 0) + oz(y, 22) + (lider(y, 0) ? 4 : 0); y.kiyi.forEach((i) => { if (['g', 'y', 'a'].includes(KIYI[i][2])) fis(b, q, `${KIYI[i][0]} çıkarmayı karşıladı`, no2('jm', i)); }); }); G -= kes; const yuz = Math.max(...ev.map((q) => Math.max(kiyi(S(b, q), 'y'), lider(S(b, q), 5) ? 25 : 0))); G = Math.max(0, Math.round((G * (100 - yuz)) / 100));
  const D = ev.reduce((q, i) => q + savunma(b, i), 0), olK = kayip(b, k, x.ord, Math.floor(D / 8)); let olD = 0; const kd = Math.floor(G / 8); let kalan = kd; ev.forEach((q) => { const n = kayip(b, q, S(b, q).ord, kalan); kalan -= n; olD += n; }); if (x.l) can(b, k, -Math.min(10, Math.floor(D / 5))); ev.forEach((q) => { if (saglam(b, S(b, q))) can(b, q, -Math.min(8, Math.floor(G / 6))); });
  let art = G - D; const ad = b.ad(k); if (art <= 0) { ev.forEach((q) => { fis(b, q, `${ad} kıyına çıktı ama geri püskürttün. ${G} güçle geldi, sen ${D} güçle durdun. ${buyuk(kaybim(olD))}`, 'jg19'); if (!d.takim) puan(b, q, 3); }); fis(b, k, `${yer} baskını tutmadı. ${G} güçle vardın, ${D} güçle durduruldun. ${buyuk(kaybim(olK))}`, 'jg19'); return don(b, x); }
  const kat = ev.some((q) => kiyi(S(b, q), 'k')) ? 0 : Object.keys(x.ord).filter((u) => u % 3 === 2).reduce((q, u) => q + x.ord[u] * birGuc(s, +u, 1), 0); let S_ = art + kat + (x.bar ? 25 : 0) + oz(s, 6) + (sema(s, 5) ? 15 : 0); const once = ev.reduce((q, i) => q + S(b, i).sur, 0);
  ev.forEach((q) => { const y = S(b, q), n = Math.min(y.sur, S_); y.sur -= n; S_ -= n; }); S_ = Math.min(S_, art); // sura özel vuruş ocağa geçmez
  if (S_ <= 0) { ev.forEach((q) => fis(b, q, `${ad} köyüne saldırdı, surun ${S(b, q).sur} kaldı. ${buyuk(kaybim(olD))}`, 'jg18')); fis(b, k, `${yer} surunu dövdün, ${once} idi, ${ev.reduce((q, i) => q + S(b, i).sur, 0)} kaldı. ${buyuk(kaybim(olK))}`, 'jg18'); return don(b, x); }
  let kalO = S_; for (const q of ev.sort((m, n) => S(b, m).ocak - S(b, n).ocak)) { const y = S(b, q), n = Math.min(y.ocak, kalO); y.ocak -= n; kalO -= n; if (y.dik === 3) { y.dik = 2; b.yap(k, `${b.ad(q)} oyuncusunun dikilitaşını yıktı, 2. aşamaya düştü`, 'jg20', `${b.ad(q)} oyuncusunun dikilitaşını yıktın, 2. aşamaya düştü`); } yagma(b, k, q); if (q === ev[0]) puan(b, k, 5); if (y.ocak > 0) { fis(b, q, `${ad} surunu yıktı, ocağın ${y.ocak} kaldı. ${buyuk(kaybim(olD))}`, 'jg18'); } }
  fis(b, k, `${yer} suru yıkıldı, ocağa ${S_} vurdun, 5 puan. ${buyuk(kaybim(olK))}`, 'jg18'); const dusen = ev.filter((q) => S(b, q).ocak <= 0); dusen.forEach((q) => dus_(b, q, k)); don(b, x);
}
function yagma(b, k, q) { const s = S(b, k), y = S(b, q), g = {}, kor = oz(y, 14) / 100; let bol = 0.5 * (1 - kor) * (kiyi(y, 'l') ? 0.5 : 1); ORTAK.forEach((a) => { const n = Math.floor((y.dep[a] || 0) * bol); if (n) { g[a] = n; y.dep[a] -= n; s.dep[a] += n; } }); const ek = (lider(s, 2) ? 2 : 0) + oz(s, 7) + (imza(s, 2) ? 2 : 0); for (let i = 0; i < ek; i++) { const l = [...ORTAK, ...OZK].filter((a) => y.dep[a] > 0); if (!l.length || kor >= 1) break; const a = b.sec(l); y.dep[a]--; s.dep[a] = (s.dep[a] || 0) + 1; g[a] = (g[a] || 0) + 1; } const l = [1, 2, 3].filter((i) => y.bina[i]); if (l.length) { const i = b.sec(l); y.dur[i] = b.d.tur + 1; } if (say(g)) { fis(b, k, `yağmada ${kayn(g)} aldın`, 'jg29'); fis(b, q, `yağmada ${kayn(g)} gitti`, 'jg29'); } }
function dus_(b, q, k) { // ocak düştü: ada el değiştirir; başka adası varsa oraya çekilir, takım arkadaşı ayaktaysa destekçi olur, yoksa elenir
  const d = b.d, y = S(b, q), i = y.ev, a = d.ada[i], son = a.ev.filter((x) => x !== q && !S(b, x).elendi && !S(b, x).destek); y.ord = {}; y.sav = []; y.gemi = [0, 0, 0, 0]; b.yap(k, `${b.ad(q)} oyuncusunun ocağını düşürdü`, 'jg20'); if (d.takim && son.length) { y.destek = 1; y.ocak = 0; y.sur = 0; y.is = [0, 0, 0]; y.koylu = 0; y.can = Math.max(15, y.can); return fis(b, q, 'köyün düştü. Artık arkadaşına liderinle destek verirsin, topladıkların gece ona gider', 'jg35'); }
  puan(b, k, 15); if (d.takim) a.ev.forEach((x) => { S(b, x).elendi = 1; }); const s = S(b, k); a.sahip = k; a.kar = KARAKOL + 8; a.ev = []; const ty = a.t; [0, 1, 2].forEach((j) => { const o = ty * 3 + j; if (y.oz[o] && !s.oz[o]) s.oz[o] = 1; }); if (s.lsv < 2) terfi(b, k); b.yap(k, `${ADA[ty][0]} adasını ele geçirdi`, 'jg21');
  const l = koloni(d, q); if (!d.takim && l.length) { y.ev = l[0]; d.ada[l[0]].ev = [q]; y.ocak = 35; y.sur = 0; y.bina = [1, 0, 0, 0, y.bina[4] ? 1 : 0, 0, 0, 0]; y.oz = {}; y.kiyi = []; y.koylu = Math.min(3, y.koylu); y.is = [1, 1, Math.max(0, y.koylu - 2)]; y.can = 15; y.dik = 0; fis(b, q, `adanı kaybettin, ${ADA[d.ada[l[0]].t][0]} adasına çekildin`, 'jg35'); } else if (!d.takim) { y.elendi = 1; y.sirano = ++d.elenen; koloni(d, q).forEach((x) => { d.ada[x].sahip = -1; }); b.yap(q, 'elendi', 'jg35', 'Elendin'); }
  d.sefer = d.sefer.filter((x) => !S(b, x.k).elendi);
}
const muhafiz = (d, k, h) => d.ada[h].muh + 3 * koloni(d, k).length;
function casusla(b, c) {
  const d = b.d, s = S(b, c.k), y = S(b, c.h); if (s.elendi || y.elendi) return; const ad = ADA[y.t][0]; if (d.olay === 1 && !oz(s, 25)) { s.gemi[1]++; return fis(b, c.k, `sis yüzünden casus teknen ${ad} kıyısını bulamadı, geri döndü`, 'jr01'); }
  if (b.r() * 100 < yakala(b, c.h) * (sema(s, 1) ? 0.5 : 1)) { fis(b, c.k, `casus teknen ${ad} kıyısında yakalandı`, 'jg16'); return fis(b, c.h, oz(y, 25) ? `kıyında ${b.ad(c.k)} oyuncusunun casus teknesi yakalandı` : 'kıyında bir casus teknesi yakalandı, kimin olduğu belli değil', 'jg16'); }
  s.gemi[1]++; const r = (s.rapor[c.h] = { ...(s.rapor[c.h] || {}), tur: d.tur }); let m;
  if (c.o === 0) { r.sur = y.sur; r.guc = savunma(b, c.h); r.gem = y.sav.length; m = `sur ${y.sur}, savunma gücü ${r.guc}, ${y.sav.length ? `${y.sav.length} savaş gemisi` : 'savaş gemisi yok'}`; } else if (c.o === 1) { const n = say(y.dep), l = Object.keys(y.oz).filter((_, i) => !lider(y, 7) || i % 2 === 0); r.kay = n < 10 ? 'az' : n < 25 ? 'orta' : 'çok'; m = `kaynağı ${r.kay}, ${l.length ? `özel binaları: ${l.map((i) => OZEL[i][0]).join(', ')}` : 'özel binası yok'}`; } else { r.dik = y.dik; const f = d.gecmisSoy.some((x) => x.k === c.h && x.tur > d.tur - 4); m = `dikilitaşı ${y.dik ? `${y.dik}. aşamada` : 'yok'}, ${y.dep.s9 || 0} Kurucu Yazıtı var, ${f ? 'yakında söylenti yaydı' : 'söylenti yaymadı'}`; }
  fis(b, c.k, `casusun ${ad} adasından döndü. ${buyuk(m)}`, 'jg15');
}
function uyan(b, i, k) { const d = b.d, x = EFSANE[i]; d.soy[i] = 0; d.efs = { i, guc: x[1], bas: d.tur, k: k === undefined ? -1 : k }; b.yaz(`Efsane uyandı. ${x[0]}. ${x[6]}.`, no2('jf', i)); }
const zayif = (s, i) => EFSANE[i][5].some((e) => var_(s, e)) || (i === 0 && sema(s, 5)) || (i === 1 && s.sav.length > 0) || (i === 2 && Object.keys(s.ord).some((u) => u % 3 === 2)) || (i === 2 && imza(s, 1)) || (i === 3 && (s.dep.s3 || 0) > 0);
function efsOl(b, k) { const d = b.d, x = EFSANE[d.efs.i], i = d.efs.i; d.efs = null; puan(b, k, x[2]); const g = { ...x[3] }; if (g.s9) { yazit(b, k, g.s9); } Object.keys(g).forEach((a) => { S(b, k).dep[a] = (S(b, k).dep[a] || 0) + g[a]; }); b.yap(k, `${x[0]} tehdidini yendi, ${x[2]} puan aldı`, no2('jf', i + 4)); fis(b, k, `ganimetin ${kayn(g)}`, 'jg08'); }
function efsVur(b, k) { const d = b.d, s = S(b, k), i = d.efs.i, l = saglam(b, s), z = zayif(s, i), G = Math.round((ordGuc(s, s.ord, 1) + (l ? lGuc(s) : 0) + (i === 1 ? s.sav.length * 8 : 0) + (sema(s, 5) ? 5 : 0)) * (z ? 2 : 1) * 0.5), once = d.efs.guc; d.efs.guc = Math.max(0, once - G); const n = kayip(b, k, s.ord, Math.floor(once / 12)); if (l) can(b, k, -Math.min(6, Math.floor(once / 5))); fis(b, k, `${EFSANE[i][0]} üstüne yürüdün, ${once - d.efs.guc} vurdun${z ? ', zayıf yanını buldun' : ''}. Gücü ${d.efs.guc} kaldı. ${buyuk(kaybim(n))}`, 'jg19'); if (!d.efs.guc) efsOl(b, k); }
function efsGece(b) {
  const d = b.d, e = d.efs; if (!e) return; const i = e.i, x = EFSANE[i], gun = d.tur - e.bas, l = sag(d).filter((k) => !S(b, k).destek); if (gun >= EFSOMUR) { d.efs = null; return b.yaz(`${x[0]} geldiği gibi çekildi.`, no2('jf', i + 4)); }
  let hed = i === 0 ? [b.sec(l)] : i === 1 ? l.filter((k) => S(b, k).bina[6] && !sema(S(b, k), 4)) : i === 2 ? [...l].sort((p, q) => S(b, q).puan - S(b, p).puan).slice(0, 2) : b.karistir([...l]).slice(0, 3); if (e.k >= 0 && gun >= 3 && !hed.includes(e.k) && !S(b, e.k).elendi) hed.push(e.k);
  for (const k of hed) {
    const s = S(b, k), z = zayif(s, i), D = Math.round((savunma(b, k) + (s.sur / (i === 0 && !z ? 4 : 2))) * (z ? 2 : 1)), vur = Math.max(1, Math.round(D / 5)), fark = Math.max(0, e.guc - D), n = i === 1 ? Math.max(4, Math.min(10, e.guc - Math.round(savunma(b, k) / 2))) : Math.min(15, Math.round(fark / 2)); e.guc = Math.max(0, e.guc - vur); s.sur = Math.max(0, s.sur - n); const ek = [];
    if (n > s.sur && !s.sur && fark > 8) { s.ocak = Math.max(5, s.ocak - 5); ek.push(`Ocağın ${s.ocak} kaldı`); if (i === 0) e.guc += 3; } if (i === 3) { s.dur[3] = d.tur + 1; ek.push('Tarlan yarın durur'); }
    fis(b, k, [`${x[0]} köyüne geldi`, n > 0 ? `Surun ${s.sur} kaldı` : 'Surun dayandı', ...ek, `Ona ${vur} vurdun, gücü ${e.guc} kaldı`].join('. '), no2('jf', i)); if (i === 3 && !korur(s, 'zehir') && !(s.dep.s3 > 0) && s.can > 0) { const c = lider(s, 1) ? 2 : 4; fis(b, k, `liderin zehirden ${c} can kaybetti`, 'jg10'); can(b, k, -c); } if (!e.guc) return efsOl(b, k);
  }
}
function yaratik(b, k, G, neden, ses) { const d = b.d, s = S(b, k), D = savunma(b, k) + s.sur; if (oz(s, 23)) return fis(b, k, `${neden} Gaz Feneri'ni görünce uzaklaştı`, 'jo23'); if (D >= G) return fis(b, k, `${neden} köyüne indi, ${D} güçle durdurdun`, ses); const y = isle(b, k, { e: -3 }, s.t), l = [1, 2, 3].filter((i) => s.bina[i]); let m = ''; if (l.length) { const i = b.sec(l); s.dur[i] = d.tur + 1; m = `${BINA[i][0]} yarın durur`; } fis(b, k, [`${neden} köyüne indi. Gücün ${D}, gereken ${G}`, buyuk(y), m].filter(Boolean).join('. '), ses); }
function uret(b, k) {
  const d = b.d, s = S(b, k), g = {}, ek = yol(s, 2, 0) ? 1 : 0, koy = (a, n) => { if (n > 0) g[a] = (g[a] || 0) + n; };
  if (!s.destek) {
    [1, 2, 3].forEach((i) => { const a = ORTAK[i - 1], n = s.is[i - 1], v = s.bina[i]; if (!n || s.dur[i] === d.tur) return; let x = n * (v ? v + 1 : d.tur < 4 ? 2 : 1) + ek; if (i === 2 && v && d.olay === 10) x += 2; if (i === 2 && v && s.taskat) x *= 2; if (i === 3 && v) x += (d.olay === 6 ? 2 : 0) + (d.kosul === 2 ? 1 : 0) - (d.olay === 12 ? 1 : 0); koy(a, x); }); s.taskat = 0;
    if (s.yer[0] && d.tur % 2 === 0) { koy(b.sec(ORTAK), 1); koy('m', 1); } if (s.yer[1]) koy(adasi(d, k).t === BAZALT ? 's4' : `s${adasi(d, k).t}`, 1); if (oz(s, 12)) { koy('t', oz(s, 12)); koy('s4', 1); } if (oz(s, 16)) { koy('e', oz(s, 16)); koy('s5', 1); } if (oz(s, 26)) { koy('o', oz(s, 26)); koy('e', oz(s, 26)); } if (oz(s, 15) && d.tur % oz(s, 15) === 0) koy('s5', 2); if (lider(s, 6)) koy(b.sec(ORTAK), 1);
    koloni(d, k).forEach((i) => { const t = d.ada[i].t; if (t !== BAZALT) koy(`s${t}`, 1); else if (d.tur % 2 === 0) { koy('s9', 1); yazit(b, k, 1); } });
  }
  Object.keys(s.canta).forEach((a) => koy(a, s.canta[a])); s.canta = {}; Object.keys(g).forEach((a) => { s.dep[a] = (s.dep[a] || 0) + g[a]; }); const ek_ = [];
  ek_.push(() => { if (oz(s, 10) && d.tur % oz(s, 10) === 0) { const e = b.sec([6, 7]); if (esyaVer(b, k, e)) fis(b, k, `Simya Bahçesi ${kucuk(ESYA[e][0])} verdi`, 'jo10'); } if (lider(s, 2) && d.tur % 3 === 0) fis(b, k, `kıyına bir sandık vurdu. ${buyuk(isle(b, k, { rs: 1, o: 1 }, s.t))}`, 'jr18'); }); return { sozu: kayn(g) ? `Köye ${kayn(g)} geldi` : 'Köye bir şey gelmedi', ek: ek_ };
}
function yemek(b, k) { const s = S(b, k); if (s.destek || b.d.tur < 2) return ''; const n = Math.max(0, s.koylu - (lider(s, 3) ? 1 : 0)), v = Math.min(n, s.dep.e || 0); s.dep.e -= v; if (v < n) { const a = Math.min(n - v, s.koylu - 1); s.ac = 1; if (n - v > 2 && s.koylu > 2) { s.koylu--; const i = s.is.indexOf(Math.max(...s.is)); s.is[i]--; return `Erzak yetmedi, ${n - v} köylü aç kaldı, biri köyden ayrıldı`; } return `Erzak yetmedi, ${n - v} köylü aç kaldı. Yarın 1 eylem hakkın az`; } return `Köylüler ${v} erzak yedi, ${s.dep.e} kaldı`; }
function gece_(b) {
  const d = b.d; d.asama = 'gece'; if (d.tur > 3) soyle(b, -1, 7); sag(d).forEach((k) => { const m = uret(b, k); b.ozel(k, liste2([`${d.tur}. gece`, m.sozu, yemek(b, k)]), 'jg01'); m.ek.forEach((f) => f()); });
  d.haber.forEach((x) => { if (!S(b, x.k).elendi) fis(b, x.k, x.m, 'jg16'); }); d.haber = []; if (d.uyandir) { uyan(b, d.uyandir.i, d.uyandir.k); d.uyandir = null; }
  d.casus.forEach((c) => casusla(b, c)); d.casus = [];
  // teklifler yola çıkar; abluka altındaki kıyıya giden ya da oradan çıkan yükün yarısı gider
  sag(d).forEach((k) => { const l = S(b, k).gelen; S(b, k).gelen = []; l.forEach((t) => yanit(b, k, t, undefined)); }); d.posta.forEach((t) => { const g = S(b, t.kim), y = S(b, t.h); if (y.elendi || g.elendi) return yanit(b, t.h, t, undefined); if (t.t === 'takas') { const a = d.abluka.find((x) => !dost(d, x.k, t.kim) && !dost(d, x.k, t.h) && [g.ev, y.ev].includes(x.h)); if (a && t.n > 1) { const n = Math.floor(t.n / 2); t.n -= n; S(b, a.k).dep[t.v] = (S(b, a.k).dep[t.v] || 0) + n; fis(b, a.k, `ablukan bir ticaret gemisi yakaladı, ${kayn({ [t.v]: n })} aldın`, 'jg17'); fis(b, t.kim, `ticaret gemin ablukaya takıldı, ${kayn({ [t.v]: n })} gitti`, 'jg17'); } } y.gelen.push(t); fis(b, t.h, teklifSoz(b, t), 'jg24'); }); d.posta = [];
  const ab = d.abluka; d.sefer.forEach((x) => { if (x.kal === 1 || !x.cikti) { const a = ab.find((q) => !dost(d, q.k, x.k) && q.h === S(b, x.k).ev && !x.cikti); x.cikti = 1; if (a) { if (x.esk.length) x.esk[0] -= 8; else { const n = kayip(b, x.k, x.ord, Math.ceil(say(x.ord) / 3)); fis(b, x.k, `ablukayı yararak çıktın, ${kaybim(n)}`, 'jg17'); fis(b, a.k, `ablukan ${ADA[S(b, x.k).t][0]} çıkarmasını hırpaladı`, 'jg17'); } } } });
  if (d.olay === 5) d.sefer.forEach((x) => { const s = S(b, x.k); if (!oz(s, 7) && !sema(s, 0)) x.kal++; }); d.sefer.forEach((x) => { x.kal--; }); const gelen = d.sefer.filter((x) => x.kal <= 0); d.sefer = d.sefer.filter((x) => x.kal > 0); b.karistir(gelen).forEach((x) => varis(b, x)); d.abluka = [];
  efsGece(b); olayGece(b);
  sag(d).forEach((k) => { const s = S(b, k); if (s.destek) { const h = sag(d).find((x) => x !== k && dost(d, x, k) && !S(b, x).destek); if (h !== undefined) { Object.keys(s.dep).forEach((a) => { S(b, h).dep[a] = (S(b, h).dep[a] || 0) + s.dep[a]; s.dep[a] = 0; }); } } if (s.can > 0) { const n = can(b, k, (lider(s, 3) ? 4 : 0) + oz(s, 9) + (d.olay === 11 ? 5 : 0) + (s.gezdi ? 0 : 3)); if (n > 3) fis(b, k, `liderin ${n} can yeniledi, ${s.can} canı var`, 'jg12'); } else if (s.dus <= d.tur) { s.can = 15; fis(b, k, 'liderin 15 canla uyandı', 'jg12'); } s.gezdi = 0; s.sur = Math.min(surTam(d, s), s.sur + (s.bina[7] ? 5 : 0)); if (!s.destek) s.ocak = Math.min(ocakTam(s), s.ocak + 3); s.sav = s.sav.map((c) => Math.min(30, c + 10)); if (s.gucTur) s.gucTur--; });
  d.fisilti.forEach((f) => { d.gecmisSoy.push({ k: f.k, tur: d.tur }); b.yaz(`Söylenti: ${f.m}.`, 'jg22'); sag(d).forEach((k) => { if (k !== f.k && f.sahte && oz(S(b, k), 25)) fis(b, k, `Dürbün Evi söylentinin sahte olduğunu gördü, yayan ${b.ad(f.k)}`, 'jo25'); }); }); d.fisilti = []; const u = d.soy.findIndex((x) => x >= 100); if (u >= 0 && !d.efs) uyan(b, u);
  d.pakt = d.pakt.filter((p) => { if (p.son > d.tur) return true; [p.a, p.b].forEach((k) => { if (!S(b, k).elendi) fis(b, k, `${b.ad(k === p.a ? p.b : p.a)} ile antlaşman bitti`, 'jg24'); }); return false; });
  if (bittiMi(b)) return; d.tur++; turBasi(b);
}
const teklifSoz = (b, t) => (t.t === 'takas' ? `${b.ad(t.kim)}: ${kayn({ [t.v]: t.n })} veriyor, ${kayn({ [t.a]: t.an })} istiyor` : t.t === 'pakt' ? `${b.ad(t.kim)} 5 turluk ittifak öneriyor` : `${b.ad(t.kim)} 3 turluk barış için ${kayn(t.g)} öneriyor`);
function olayGece(b) {
  const d = b.d, o = d.olay, l = sag(d).filter((k) => !S(b, k).destek), don_ = (s) => (lider(s, 4) ? 1 : 0);
  if (o === 0) l.forEach((k) => { const s = S(b, k); if (s.can <= 0) return; if (korur(s, 'soguk') || var_(s, 0)) { if (!korur(s, 'soguk')) s.esya[0]--; return fis(b, k, 'soğuk liderine işlemedi', 'jr00'); } fis(b, k, 'liderin soğuktan 5 can kaybetti', 'jr00'); can(b, k, -5); }); if (o === 7) l.forEach((k) => { const s = S(b, k); if (s.can > 0 && !var_(s, 5) && !korur(s, 'zehir')) { const n = lider(s, 1) ? 2 : 4; fis(b, k, `liderin zehir yağmurunda ${n} can kaybetti`, 'jr07'); can(b, k, -n); } });
  if (o === 3) l.forEach((k) => yaratik(b, k, 15, 'Kurt sürüsü', 'jr03')); if (o === 9) { const y = l.filter((k) => S(b, k).sur < 20 && !oz(S(b, k), 23)).sort((p, q) => S(b, p).sur - S(b, q).sur)[0]; if (y !== undefined) fis(b, y, `yağmacı teknesi kıyına yanaştı, ${isle(b, y, { cal: 2 }, 0)}`, 'jr09'); }
  if (o === 13 || o === 14) l.forEach((k) => { const s = S(b, k); if (don_(s)) return fis(b, k, 'köyün kaya tünellerine sığındı, zarar görmedi', no2('jr', o)); const n = Math.min(s.sur, sema(s, 3) ? 2 : 5); s.sur -= n; const y = o === 14 && !sema(s, 10) ? isle(b, k, { cal: 1 }, 0) : ''; fis(b, k, `surun ${s.sur}${y && y !== 'bir şey çıkmadı' ? `, ${y}` : ''}`, no2('jr', o)); }); if (o === 15) l.forEach((k) => { const s = S(b, k); if (s.sav.length) { s.sav = s.sav.map((c) => c - 10).filter((c) => c > 0); fis(b, k, 'savaş gemilerin girdapta 10 can kaybetti', 'jr15'); } });
  if (o === 16) l.filter((k) => (S(b, k).kat[S(b, k).t] || 0) < 3).forEach((k) => yaratik(b, k, 15 + Math.floor(d.tur / 2), 'Adanın yaratıkları', 'jr16')); if (o === 18) { const y = l.filter((k) => S(b, k).sav.length || S(b, k).gemi[0]); if (y.length) { const k = b.sec(y); fis(b, k, `denizde bir sandık buldun, ${isle(b, k, { rs: 1, o: 1, t: 1 }, 0)}`, 'jr18'); } }
}
function turBasi(b) {
  const d = b.d; d.asama = 'gunduz'; sag(d).forEach((k) => { const s = S(b, k); s.ap = hakki(b, k) - (s.ac ? 1 : 0); s.ac = 0; s.bitti = 0; s.soru = null; s.pazar = 0; d.hn[k]++; });
  d.olay = -1; if (d.tur > 2 && b.r() < 0.75) { const ag = OLAY.map((_, i) => { if (i === 16) return d.tur % 4 === 0 ? 6 : 0; if (i === 12 || i === 13) return d.krater ? 0 : d.kosul === 3 ? 2 : 1; if (i === 14 || i === 15) return d.fener >= 0 ? 0 : 1; if (i === 0) return d.kosul === 0 ? 3 : 1; if (i === 2 || i === 9) return d.kosul === 1 ? 2.5 : 1; if ([5, 17, 18, 19].includes(i)) return d.s.some((s) => s.bina[6]) ? 1 : 0; return 1; }), T = ag.reduce((x, y) => x + y, 0); let r = b.r() * T, i = 0; while (r > ag[i]) { r -= ag[i]; i++; } if (i !== d.sonOlay) { d.olay = i; d.sonOlay = i; } }
  b.yaz(`${d.tur}. tur.`, 'jg00'); if (d.olay >= 0) b.yaz(`${OLAY[d.olay][0]}. ${OLAY[d.olay][1]}.`, no2('jr', d.olay)); if (d.olay === 2) b.karistir(sag(d).filter((k) => !S(b, k).destek)).slice(0, 2).forEach((k) => fis(b, k, `kıyına enkaz vurdu, ${isle(b, k, { o: 2, rs: 1 }, 0)}`, 'jr02'));
  d.s.forEach((s, k) => { if (s.dik === 3 && !s.elendi) b.yaz(`${b.ad(k)} dikilitaşını bir gece daha korursa kazanır.`, 'jg23'); }); sirala(d);
}
const top_ = (d, t) => d.s.reduce((a, s, i) => a + (taraf(d, i) === t ? s.puan : 0), 0);
function bittiMi(b) {
  const d = b.d, can_ = sag(d), T = [...new Set(can_.map((k) => taraf(d, k)))], adaS = (t) => d.ada.filter((a) => a.sahip >= 0 && taraf(d, a.sahip) === t).length, yarim = d.ada.length > 8 ? 6 : 5;
  const fe = T.length === 1 ? T[0] : T.find((t) => adaS(t) >= yarim); if (fe !== undefined) return bitir(b, fe, 'Fetih'); const di = can_.filter((k) => S(b, k).dik === 3 && d.tur - S(b, k).dikTur >= 1); if (di.length) return bitir(b, taraf(d, di[0]), 'Dikilitaş'); const p = T.filter((t) => top_(d, t) >= d.hedef).sort((x, y) => sirasi(d, y) - sirasi(d, x)); if (p.length) return bitir(b, p[0], 'Puan'); if (d.tur >= d.sinir) return bitir(b, [...T].sort((x, y) => sirasi(d, y) - sirasi(d, x))[0], 'Tur sınırı'); return false;
}
const sirasi = (d, t) => { const l = d.s.filter((_, i) => taraf(d, i) === t); return top_(d, t) * 1e4 + d.ada.filter((a) => a.sahip >= 0 && taraf(d, a.sahip) === t).length * 500 + l.reduce((a, s) => a + s.yazit * 20 + say(s.dep) / 50, 0); };
function bitir(b, t, neden) {
  const d = b.d; d.asama = 'son'; d.neden = neden; const kim = d.s.map((_, i) => i).filter((i) => taraf(d, i) === t).map((i) => b.ad(i)).join(' ve '); b.yaz({ Fetih: `${kim} takımadanın hâkimi oldu.`, Dikilitaş: `${kim} dikilitaşını korudu.`, Puan: `${kim} ${top_(d, t)} puana ulaştı.`, 'Tur sınırı': `Son tur bitti, en çok puan ${kim} oyuncusunda.` }[neden], 'jg34');
  const p = d.s.map((s, i) => (d.takim ? top_(d, taraf(d, i)) : s.puan)); b.bitir(p, { birim: 'puan', takim: d.takim, guc: d.s.map((s, i) => (taraf(d, i) === t ? 1e12 : s.elendi && !d.takim ? s.sirano - 1e6 : sirasi(d, taraf(d, i)))) }); return true;
}
function bitirTur(b, k) { const d = b.d; S(b, k).bitti = 1; S(b, k).soru = null; sirala(d); if (d.sira < 0) gece_(b); }

// ---- bilgisayar
const DEGER = { o: 1, t: 1.1, e: 1, m: 1, s9: 11 }, deg = (a) => DEGER[a] || 2.8;
function hedefler(b, k) { // sırada ne için kaynak biriktiriyor
  const d = b.d, s = S(b, k), l = []; const c = CAG[s.cag + 1]; if (c) l.push(c[1]); [1, 2, 3, 7, 0, 5, 6, 4].forEach((i) => { if (s.bina[i] < Math.min(3, s.cag) && s.cag >= BINA[i][2]) l.push(binaBedel(s, i)); }); return l;
}
function botIs(b, k) { // köylüleri dağıtır: önce açlık, sonra eksik olan
  const d = b.d, s = S(b, k); if (s.destek || !s.koylu) return; const ver = (i) => (s.bina[i + 1] ? s.bina[i + 1] + 1 : d.tur < 4 ? 2 : 1), ye = Math.max(0, s.koylu - (lider(s, 3) ? 1 : 0)), is = [0, 0, 0]; let kal = s.koylu; const eks = ye * 2 + 4 - (s.dep.e || 0) - oz(s, 16) - oz(s, 26); while (kal > 0 && is[2] * ver(2) < Math.min(ye + 2, eks)) { is[2]++; kal--; }
  const ih = { o: 0, t: 0, e: 0 }; hedefler(b, k).slice(0, 3).forEach((g, i) => ORTAK.forEach((a) => { ih[a] += (g[a] || 0) / (i + 1); })); while (kal > 0) { const x = [0, 1, 2].map((i) => ih[ORTAK[i]] - (s.dep[ORTAK[i]] || 0) - is[i] * ver(i) + (i === 2 ? -3 : 0) - (i === 1 ? 0.5 : 0)); is[x.indexOf(Math.max(...x))]++; kal--; } s.is = is;
}
function skor(b, k, h, z) {
  const d = b.d, s = S(b, k), K = s.kis, kal = d.sinir - d.tur, w = Math.min(1, kal / 8);
  const pay = (g) => Object.keys(g || {}).reduce((a, x) => a + g[x] * (deg(x)) * 0.35, 0);
  switch (h.k) {
    case 'bitir': return 0.5; case 'topla': { const g = hedefler(b, k)[0] || {}; return 2 + ((g[h.a] || 0) > (s.dep[h.a] || 0) ? 1.6 : 0) + (h.a === 'e' && s.dep.e < s.koylu ? 2.5 : 0); }
    case 'koylu': return s.dep.e >= 3 + s.koylu * 0.6 ? 6 * w + (s.koylu < 6 ? 2 : 0) : 0.4;
    case 'bina': { const v = s.bina[h.i], T = [4.5, 7, 6.5, 7, 5 + (K === 2 ? 2 : 0) - s.bina[4] * 3, 5 + (K === 1 ? 4 : 1), 4 + (K === 0 ? 4 : 2), 5 + (d.tur > 4 ? 2 : 0)][h.i]; return 3 + T * (v ? (h.i < 5 && h.i ? 0.55 : 0.6) : 1) * (0.5 + w / 2) + (h.i === 0 && s.koylu >= yerSay(s) ? 3 : 0) - pay(binaBedel(s, h.i)) * 0.3; }
    case 'yer': return (h.i ? 7 : 4.5) * w; case 'oz': return 8 + ([12, 16, 26, 19, 0].includes(h.i) ? 3 : 0) - (s.oz[h.i] ? 1.5 : 0) - pay(ozBedel(s, h.i)) * 0.15;
    case 'cag': return 13 + (h.y === (K === 1 ? 1 : 0) ? 0.5 : 0); case 'dikili': return s.dik < 2 ? 11 : 20;
    case 'kesif': { const x = KATMAN[h.a][h.kt], g = kesifGuc(s, x), G = g.g + (h.kt === (s.kat[h.a] || 0) ? (bedelEsya(s, x) || []).reduce((a, e) => a + ((GUCLER[e] || {})[x.tur] || 0), 0) : 0) + g.yak.reduce((a, y) => a + y[1] * 0.6, 0), f = G + 1.5 - esik(s, x), yeni = h.kt === (s.kat[h.a] || 0); if (s.can < 11) return 0; let v = Object.keys(x.odul).reduce((a, y) => a + (y === 'esya' ? 4 : y === 'puan' ? 5 : deg(y) * x.odul[y]), 0) * (yeni ? 1 : 0.42); if (yeni) v += [3, 5, 8, 10, 10][h.kt]; if (f < 0) v = v * 0.5 + f * 1.6; return v * 0.72 + (K === 2 ? 1.5 : 0) - (s.can < 18 ? 2 : 0); }
    case 'zan': { const t = adasi(d, k).t, x = KATMAN[t][s.kat[t] || 0]; if (h.i === 7) return s.can < 14 ? 6 : 1; const ge = x && (x.bedel.i || []).some((g) => g.includes(h.i) && !g.some((e) => var_(s, e))); return ge ? 10 : h.i === 3 ? 7 : h.i === 2 ? 4.5 : h.i === 9 ? (K === 1 && s.gemi[3] ? 5 : 0.5) : x && (GUCLER[h.i] || {})[x.tur] > 2 && kesifGuc(s, x).g < x.es && !var_(s, h.i) ? 6 : 0.5; }
    case 'egit': { const r = birSay(s), g = savunma(b, k) + s.sur; return (K === 1 ? 8 : 5) + (h.u % 3 === 2 ? 2 : 0) + (h.n > 1 ? 1 : 0) - r * 0.45 + (g < 15 + d.tur ? 2.5 : 0) - (kal < 4 ? 3 : 0); }
    case 'gemi': return h.i === 3 ? (birSay(s) >= 2 && !s.gemi[3] ? 8 + (K === 1 ? 2 : 0) : 0) : h.i === 0 ? (s.gemi[0] ? 0 : 6 + (K === 0 ? 3 : 0)) : h.i === 2 ? (s.sav.length ? 1 : 4 + (K === 1 ? 2 : 0)) : s.gemi[1] ? 0 : K === 1 ? 4 : 1.5;
    case 'kiyi': return 4 - s.kiyi.length + (d.tur > 6 ? 1.5 : 0); case 'onar': return (surTam(d, s) - s.sur) / 7 + (ocakTam(s) - s.ocak) / 5; case 'karakol': return d.ada[h.h].kar < 20 ? 3 : 0.5;
    case 'pazar': { const a = `s${d.ada[h.h].t}`, c = CAG[s.cag + 1]; if ((s.dep[h.v] || 0) - kur(s) < (h.v === 'e' ? s.koylu : 1)) return 0.3; const t = adasi(d, k).t, x = KATMAN[t][s.kat[t] || 0]; let v = 3.2 + (K === 0 ? 2.5 : 0) + (d.olay === 4 ? 4 : 0) + (lider(s, 6) ? 1 : 0); const it = x && (x.bedel.i || []).filter((g) => !g.some((e) => var_(s, e))).map((g) => g[0]); if (it && it.some((e) => ESYA[e][1][a] > (s.dep[a] || 0))) v += 3; if (!var_(s, 3) && a === 's0' && !(s.dep.s0 > 1)) v += 2.5; if (s.dep[a]) v -= 0.5; if (c && c[1].s && !coz(s, { s: c[1].s })) v += 2; v += ((s.dep[h.v] || 0) - 6) * 0.15; return v; }
    case 'casus': return s.rapor[h.h] && s.rapor[h.h].tur > d.tur - 3 ? 0 : K === 1 && h.o === 0 ? 5 : 1.5; case 'pakt': return K === 1 ? 0.3 : d.tur > 5 && d.pakt.length < 2 && b.r() < 0.3 ? 4 : 0; case 'harac': return s.ocak < 30 && s.sur < 10 ? 5 : 0; case 'abluka': return 0.6;
    case 'sefer': return seferSkor(b, k, h, z); case 'soylenti': return b.r() < 0.06 && say(s.dep) > 12 ? 4 : 0; case 'uyandir': return 0; case 'efsane': { const G = (ordGuc(s, s.ord, 1) + lGuc(s)) * (zayif(s, d.efs.i) ? 1 : 0.5); return s.can < 12 ? 0 : G >= d.efs.guc ? 16 : G > 8 ? 5 : 1; }
    default: return 0;
  }
}
function seferSkor(b, k, h, z) {
  const d = b.d, s = S(b, k), x = { k, ord: h.y ? YAR(s.ord) : s.ord, l: h.l }, G = saldiriGuc(b, x), kal = d.sinir - d.tur; if (gece(b, k, h.h) > kal || (h.l && s.can < 14)) return 0; const bos = h.y ? 0 : 1.2;
  if (h.h < 0) return G >= FELAKET[-h.h - 1][2] ? 15 - bos : 0; const a = d.ada[h.h]; if (d.yem === 1 && z < 2 && a.sahip < 0) return 6; if (a.sahip < 0) { const M = muhafiz(d, k, h.h); return G >= M ? 16 + (a.t === BAZALT ? 5 : 0) - bos - (G - M > 12 && !h.y ? 1 : 0) : 0; }
  if (d.yem === 0 && z < 2) return 0; if (paktli(d, k, a.sahip)) return 0; if (!a.ev.length) return G > a.kar + 3 ? 15 : G > 20 ? 3 : 0; const r = s.rapor[a.ev[0]], bil = r && r.guc !== undefined && r.tur > d.tur - 5, D = bil ? r.guc : 10 + d.tur * 0.9, su = bil ? r.sur : 15 + d.tur, f = G - D - 4; if (f <= 0) return 0; const lid = top_(d, taraf(d, a.sahip)) > d.hedef * 0.7 || a.ev.some((q) => S(b, q).dik === 3); return (s.kis === 1 ? 7 : 4) + Math.min(9, (f * 1.6) / Math.max(6, su) * 5) + (lid ? 6 : 0) + (bil ? 1 : -1.5);
}
function botCevap(b, k, z) { const s = S(b, k), q = s.soru; if (q.t === 'risk') return s.can > 8 + Math.max(0, q.fark - 2) + (var_(s, 2) ? 0 : 4) ? 1 : 0; if (q.t === 'denge') { const x = DENGE[q.i]; if (x[2].hp < 0 || (x[3] && x[3].hp)) return s.can > 14 ? 1 : 0; return q.i === 12 && s.t === 5 ? 0 : 1; } if (q.t === 'kultur') { const x = KULTUR[q.i], g = x[1]; return g.i ? (g.i.some((e) => var_(s, e)) ? 1 : 0) : g.g ? (lGuc(s) >= g.g ? 1 : 0) : s.can > 13 ? 1 : 0; } return 0; }
function botYanit(b, k, t) { const s = S(b, k), d = b.d; if (t.t === 'takas') { const f = t.n * deg(t.v) - t.an * deg(t.a) + 2.5 + (s.dep[t.a] || 0) * 0.2 - (s.dep[t.v] || 0) * 0.15 - (t.a === 'e' && s.dep.e - t.an < s.koylu ? 3 : 0); return f > 0 && (s.dep[t.a] || 0) >= t.an ? 1 : 0; } if (t.t === 'harac') return 1; return s.kis === 1 ? (b.r() < 0.35 ? 1 : 0) : b.r() < 0.75 ? 1 : 0; }
function botTakas(b, k) { // elindeki fazlayı, rakibin adasında çıkan kaynakla değiştirmeyi önerir
  const d = b.d, s = S(b, k); if (!s.gemi[0] || !s.ap || b.r() > (s.kis === 0 ? 0.6 : 0.25)) return null; const l = rakipler(d, k); if (!l.length) return null; const h = b.sec(l), a = `s${S(b, h).t}`, v = [...OZK, 'o', 't'].filter((x) => x !== a && (s.dep[x] || 0) > 3).sort((x, y) => s.dep[y] - s.dep[x])[0]; if (!v || (s.dep[a] || 0) > 1) return null; return [{ k: 'takas', h, v, n: OZK.includes(v) ? 2 : 3 }, { k: 'cevap', v: { a, n: OZK.includes(v) ? 2 : 1 } }];
}
function botTur(b, k, z) {
  const d = b.d, s = S(b, k); if (s.can < 13 && var_(s, 7) && s.can > 0) yap_(b, k, { k: 'ic' }); while (s.gelen.length) { const t = s.gelen[0]; yap_(b, k, { k: 'yanit', i: 0, v: botYanit(b, k, t) }); } botIs(b, k); const t = !s.destek && botTakas(b, k); if (t) t.forEach((h) => yap_(b, k, h));
  for (let i = 0; i < 24 && (s.ap > 0 || s.soru); i++) { if (s.soru) { yap_(b, k, { k: 'cevap', v: botCevap(b, k, z) }); continue; } const l = hamleler(d, k, b).filter((h) => !['is', 'ic', 'yanit', 'yolla', 'takas'].includes(h.k)); let en = -1e9, iyi = null; for (const h of l) { const v = skor(b, k, h, z) + b.r() * [7, 2, 0.6][z]; if (v > en) { en = v; iyi = h; } } if (!iyi || iyi.k === 'bitir') break; yap_(b, k, iyi); } botIs(b, k);
}

// ---- ekran
const SV = (v) => `${v}. seviye`;
function gorunum(O, b, k) {
  const d = b.d, s = d.s[k], bitti = d.asama === 'son' || b.m.durum === 'bitti', oyn = !bitti && k >= 0 && s && !s.elendi, l = oyn ? hamleler(d, k, b) : [], q = oyn && s.soru, bol = [], hz = oyn && !s.bitti && !q; if (!s) return { durum: '', oyuncular: [], bolgeler: [], eylemler: [] };
  const f = (n, g) => l.filter((h) => h.k === n && (!g || g(h))), pas = (o, e) => (hz && !o ? `Oynanmaz, ${e}` : e), tek = (id, e, deger, h) => ({ id, e: pas(h, e), deger, h }), cok = (id, e, deger, o, soru) => ({ id, e: pas(o.length, e), deger, secenek: o.length ? o : undefined, soru: soru || e }), kay = kayn(s.dep) || 'kaynağın yok', gel = s.gelen.length;
  const saglik = s.can > 0 ? `Lider ${s.can} can${s.yolda ? ', seferde' : ''}` : 'Lider baygın', soruSoz = () => { if (q.t === 'risk') return `${KATMAN[q.a][q.kt].teh} ağır bastı, ${q.fark} güç eksik`; if (q.t === 'denge') return DENGE[q.i][0]; if (q.t === 'kultur') return KULTUR[q.i][0]; return `${b.ad(q.h)} oyuncusuna ${kayn({ [q.v]: q.n })} veriyorsun. Ne istiyorsun?`; };
  const durum = !oyn ? (bitti ? 'Oyun bitti' : 'Elendin') : s.bitti ? `Turunu bitirdin. ${buyuk(kay)}` : q ? soruSoz() : `${s.ap} eylem hakkı. ${buyuk(kay)}. ${saglik}${gel ? `. ${gel} teklif var` : ''}`;
  if (q) {
    let og; if (q.t === 'risk') { const n = Math.max(1, 6 + Math.max(0, q.fark - 2) - (var_(s, 2) ? 4 : 0)); og = [{ id: 1, e: 'Devam et', deger: `${n} can gider, ganimet senin olur${n >= s.can ? '. Liderin düşer' : ''}`, h: { k: 'cevap', v: 1 } }, { id: 0, e: 'Geri çekil', deger: var_(s, 11) ? 'Bir şey kaybetmezsin' : 'Yolda 1 kaynak düşebilir', h: { k: 'cevap', v: 0 } }]; }
    else if (q.t === 'denge') { const x = DENGE[q.i], is = ISOZ(x[1]); og = [{ id: 1, e: 'Kabul et', deger: `${liste([is && `${is} verirsin`, `${KSOZ(x[2], q.a)} alırsın`, x[2].hp < 0 && `${-x[2].hp} can gider`])}${x[3] ? `. Yarı ihtimalle tutmaz, ${ZSOZ(x[3])} gider` : ''}`, h: { k: 'cevap', v: 1 } }, { id: 0, e: 'Geç', deger: 'Yoluna devam edersin', h: { k: 'cevap', v: 0 } }]; }
    else if (q.t === 'kultur') { const x = KULTUR[q.i], g = x[1]; og = [{ id: 1, e: 'Dene', deger: `${g.i ? `${buyuk(g.i.map((e) => kucuk(ESYA[e][0])).join(' ya da '))} gerek, ${g.i.some((e) => var_(s, e)) ? 'sende var' : 'sende yok'}` : g.g ? `${g.g} güç gerek, liderin ${lGuc(s)}` : 'Yarı yarıya'}. Olursa ${KSOZ(x[2], q.a)}, olmazsa ${ZSOZ(x[3])} gider`, h: { k: 'cevap', v: 1 } }, { id: 0, e: 'Geç', deger: 'Yoluna devam edersin', h: { k: 'cevap', v: 0 } }]; }
    else og = [...HEPSI.filter((a) => a !== q.v).map((a) => ({ id: a, e: buyuk(KAYNAK[a]), secenek: [1, 2, 3].map((n) => ({ e: kayn({ [a]: n }), h: { k: 'cevap', v: { a, n } } })), soru: buyuk(KAYNAK[a]) })), { id: 'v', e: 'Vazgeç', h: { k: 'cevap', v: 0 } }];
    bol.push({ ad: 'Karar', no: 'soru', tur: 'liste', el: true, ogeler: og });
  }
  const yer = (i) => (dost(d, d.ada[i].sahip, k) ? (i === s.ev ? 1 : 3) : 2);
  bol.push({ ad: 'Takımada', tur: 'kiyi', adalar: d.ada.map((a, i) => [a.t, a.sahip < 0 ? 0 : yer(i), a.ev.length ? 1 : 0]), koy: [s.bina, Object.keys(s.oz).length, s.sur, surTam(d, s), s.ocak, ocakTam(s), s.dik, s.t], gemiler: [s.sav.length, s.gemi[0] + s.gemi[1] + s.gemi[3]], sefer: d.sefer.filter((x) => x.k === k).map((x) => [x.h, x.kal]), efs: d.efs ? d.efs.i : -1, felaket: [d.krater ? 1 : 0, d.fener >= 0 ? 1 : 0], gece: s.bitti ? 1 : 0 });
  if (oyn) {
    const geceSoz = (x) => `Gecede ${x}`, ISAD = ['Oduncular', 'Taşçılar', 'Çiftçiler'], uretir = (i) => { const v = s.bina[i + 1], n = s.is[i]; return n ? n * (v ? v + 1 : d.tur < 4 ? 2 : 1) + (yol(s, 2, 0) ? 1 : 0) : 0; }, c = CAG[s.cag + 1];
    if (!q) bol.push({ ad: 'İşler', no: 'el', tur: 'liste', el: true, ogeler: [
      ...(s.destek ? [] : ISAD.map((e, i) => tek(`i${i}`, `${e}, ${s.is[i]} köylü`, s.dur[i + 1] === d.tur ? 'Bu gece çalışmaz' : geceSoz(`${uretir(i)} ${KAYNAK[ORTAK[i]]}`), (f('is', (h) => h.i === i)[0] || undefined)))),
      cok('topla', 'Elle topla', 'Liderin 2 kaynak toplar', f('topla').map((h) => ({ e: buyuk(KAYNAK[h.a]), h }))),
      ...(s.destek ? [] : [tek('koylu', 'Köylü çağır', s.koylu >= yerSay(s) ? `Yer dolu, ${s.koylu} köylü` : `3 erzak. ${s.koylu} köylü, ${yerSay(s)} yer`, f('koylu')[0]), c ? cok('cag', `${c[0]}`, `${bedelSoz(c[1])}. 10 puan`, f('cag').map((h) => ({ e: `${c[2][h.y][0]}. ${c[2][h.y][1]}`, h })), `${c[0]} için yolunu seç`) : tek('cag', 'Çağ', 'Son çağdasın')]),
    ] });
    if (!s.destek) {
      const db = dikBedel(s), bn = BINA.map((x, i) => { const v = s.bina[i]; return v >= 3 ? tek(`b${i}`, `${x[0]}, ${SV(3)}`, x[3][2]) : tek(`b${i}`, `${x[0]}${v ? `, ${SV(v)}` : ''}`, `${v ? `${x[3][v - 1]}. Sonra: ${kucuk(x[3][v])}` : x[3][0]}. ${s.cag < x[2] ? CAG[x[2]][0] : bedelSoz(binaBedel(s, i))}`, f('bina', (h) => h.i === i)[0]); });
      bn.push(...YER.map((x, i) => tek(`y${i}`, `${x[0]}${s.yer[i] ? ', açık' : ''}`, `${x[3]}${s.yer[i] ? '' : `. ${s.cag < x[2] ? CAG[x[2]][0] : bedelSoz(x[1])}`}`, f('yer', (h) => h.i === i)[0])), tek('onar', 'Onarım', `2 taş. Sura 20, ocağa 10. Şimdi sur ${s.sur}, en çok ${surTam(d, s)}. Ocak ${s.ocak}, en çok ${ocakTam(s)}`, f('onar')[0]), tek('dik', `Takımada Dikilitaşı${s.dik ? `, ${s.dik}. aşama` : ''}`, s.dik > 2 ? 'Tamamlandı' : `${s.dik + 1}. aşama: ${liste([db.s && `${db.s} ${s.dik === 2 ? 'ayrı adanın özel kaynağı' : 'özel kaynak'}`, `${db.y} Kurucu Yazıtı`])}${s.cag < (s.dik < 2 ? 2 : 4) ? `. ${CAG[s.dik < 2 ? 2 : 4][0]}` : ''}`, f('dikili')[0]));
      bol.push({ ad: 'Binalar', no: 'bina', tur: 'liste', el: true, ogeler: bn });
      bol.push({ ad: 'Özel binalar', no: 'ozel', tur: 'liste', el: true, ogeler: tipler(d, k).flatMap((t) => [0, 1, 2].map((j) => { const i = t * 3 + j, v = s.oz[i] || 0, x = OZEL[i]; return tek(`o${i}`, `${x[0]}${v ? `, ${SV(v)}` : ''}`, `${x[2].replace(/\{v\}/g, x[1][Math.max(0, v - 1)])}${v && v < 3 && x[1][v] !== x[1][v - 1] ? `. Sonra ${x[1][v]}` : ''}${v > 2 ? '' : `. ${s.cag < j + 2 ? CAG[j + 2][0] : bedelSoz(ozBedel(s, i), t)}`}`, f('oz', (h) => h.i === i)[0]); })) });
      const od = tipler(d, k).flatMap((t) => [0, 1, 2].map((j) => { const u = t * 3 + j, x = BIRIM[u], n = s.ord[u] || 0, ek = liste([`${birGuc(s, u, 1)} saldırı`, `${birGuc(s, u, 0)} savunma`, j === 2 && 'sura iki kat vurur']); return cok(`u${u}`, `${x[0]}${n ? `, ${n} birim` : ''}`, `${ek}. ${!s.bina[5] ? 'Kışla gerek' : s.cag < (j === 2 ? 3 : 2) ? CAG[3][0] : bedelSoz(birBedel(b, s, u), t === BAZALT ? undefined : t)}`, f('egit', (h) => h.u === u).map((h) => ({ e: `${h.n} birim`, h })), `${x[0]}, kaç birim`); }));
      bol.push({ ad: `Ordu, ${birSay(s)} birim`, no: 'ordu', tur: 'liste', el: true, ogeler: [{ id: 'g', e: `Savunma gücün ${savunma(b, k)}, surun ${s.sur}`, deger: `${s.bina[5] ? `Orduda ${birYer(s)} yer` : 'Kışlan yok'}` }, ...od, ...[0, 1].map((j) => { const i = s.t * 2 + j, x = KIYI[i], v = s.kiyi.includes(i); return tek(`k${i}`, `${x[0]}${v ? ', kurulu' : ''}`, `${x[3]}${v ? '' : `. ${s.cag < 2 ? CAG[2][0] : bedelSoz(kiyiBedel(s))}`}`, f('kiyi', (h) => h.i === i)[0]); })] });
      bol.push({ ad: 'Gemiler', no: 'gemi', tur: 'liste', el: true, ogeler: GEMI.map((x, i) => { const n = i === 2 ? s.sav.length : s.gemi[i]; return tek(`g${i}`, `${x[0]}${n ? `, sende ${n}` : ''}`, `${x[3]}${n && i === 2 ? `. Canı ${s.sav.join(', ')}` : ''}. ${!s.bina[6] ? 'İskele gerek' : s.cag < x[2] ? CAG[x[2]][0] : bedelSoz(gemiBedel(s, i))}`, f('gemi', (h) => h.i === i)[0]); }) });
    }
    tipler(d, k).forEach((t, ti) => bol.push({ ad: ADA[t][2], no: `vahsi${ti}`, tur: 'liste', el: true, ogeler: KATMAN[t].map((x, kt) => { const v = s.kat[t] || 0, g = kesifGuc(s, x), E = esik(s, x), be = liste([kayn(x.bedel), ...(x.bedel.i || []).map((e) => kucuk(e.map((y) => ESYA[y][0]).join(' ya da ')))]); return tek(`v${t}${kt}`, `${kt + 1}. katman, ${x.ad}`, kt > v ? 'Önce önceki katman' : kt < v ? `Temizlendi. Yeniden gezersen ödülün yarısı. Eşik ${E}, gücün ${g.g}` : `${x.teh}. Eşik ${E}, gücün ${g.g}. Ödül ${KSOZ(x.odul, t)}${be && !s.kisa ? `. Gereken ${be}` : ''}`, f('kesif', (h) => h.a === t && h.kt === kt)[0]); }) }));
    bol.push({ ad: `Çanta, ${esyaSay(s)} eşya`, no: 'canta', tur: 'liste', el: true, ogeler: [{ id: 'l', e: `${ADA[s.t][3]}, ${SV(s.lsv)}`, deger: `${lGuc(s)} güç, ${s.can} can, en çok ${s.tam}. ${ADA[s.t][5]}` }, ...s.imza.map((i) => ({ id: `z${i}`, e: IMZA[i][0], deger: `${IMZA[i][1]} güç. ${IMZA[i][2]}` })), ...Object.keys(s.esya).filter((i) => s.esya[i] > 0).map((i) => (+i === 7 && f('ic').length ? { id: 'e7', e: 'Can iksiri iç', deger: `${s.esya[7]} tane. Lider 12 can kazanır, eylem istemez`, h: { k: 'ic' } } : { id: `e${i}`, e: `${ESYA[i][0]}${s.esya[i] > 1 ? `, sende ${s.esya[i]}` : ''}`, deger: ESYA[i][3] })), ...s.sema.map((i) => ({ id: `s${i}`, e: SEMA[i][0], deger: SEMA[i][1] }))] });
    if (!s.destek) bol.push({ ad: 'Zanaat', no: 'zanaat', tur: 'liste', el: true, ogeler: s.bina[4] ? ESYA.map((x, i) => tek(`z${i}`, x[0], `${x[3]}. ${!x[2] && var_(s, i) ? 'Sende var' : esyaSay(s) >= CANTA ? 'Çanta dolu' : bedelSoz(esyaBedel(s, i))}`, f('zan', (h) => h.i === i)[0])) : [{ id: 0, e: 'Zanaat tezgâhın yok' }] });
    if (gel) bol.push({ ad: 'Teklifler', no: 'gelen', tur: 'liste', el: true, ogeler: s.gelen.map((t, i) => ({ id: `t${i}`, e: buyuk(teklifSoz(b, t)), secenek: f('yanit', (h) => h.i === i).map((h) => ({ e: h.v ? 'Kabul et' : 'Geri çevir', h })), soru: buyuk(teklifSoz(b, t)) })) });
    const isAd = (h) => (h.l ? (h.y ? 'Yarısı, liderle' : say(s.ord) ? 'Bütün ordu, liderle' : 'Yalnız lider') : h.y ? 'Yarısı, lidersiz' : 'Bütün ordu, lidersiz'), cs = ['Sur ve ordu', 'Kaynak ve özel binalar', 'Dikilitaş ve söylenti'], gr = (e, o, sr) => (o.length ? [{ e, secenek: o, soru: sr || e }] : []);
    bol.push({ ad: 'Adalar', no: 'adalar', tur: 'liste', el: true, ogeler: [...sag(d).filter((x) => x !== k && dost(d, x, k)).map((x) => cok(`d${x}`, `${b.ad(x)} oyuncusuna kaynak ver`, `Takım arkadaşın. Kaynağı ${kayn(S(b, x).dep) || 'yok'}`, HEPSI.map((v) => { const g = f('yolla', (z) => z.h === x && z.a === v); return g.length ? { e: buyuk(KAYNAK[v]), secenek: g.map((z) => ({ e: kayn({ [v]: z.n }), h: z })), soru: 'Kaç tane?' } : null; }).filter(Boolean), 'Ne veriyorsun?')), ...d.ada.map((a, h) => { if (h === s.ev) return null; const sh = a.sahip, ev = a.ev.filter((x) => !S(b, x).elendi), rk = ev.filter((x) => !dost(d, x, k)), bn = sh >= 0 && dost(d, sh, k), o = [], n = gece(b, k, h), sf = f('sefer', (x) => x.h === h), r = rk.map((x) => s.rapor[x]).find(Boolean), kol = !ev.length && sh >= 0;
      o.push(...f('karakol', (x) => x.h === h).map((x) => ({ e: 'Karakolu güçlendir, 2 taş', h: x })), ...gr(`Pazara git, ${kur(s)} kaynağa 1 ${KAYNAK[`s${a.t}`]}`, f('pazar', (x) => x.h === h).map((x) => ({ e: `${kur(s)} ${KAYNAK[x.v]}`, h: x })), 'Ne veriyorsun?'));
      rk.forEach((x) => { const y = rk.length > 1 ? `${b.ad(x)}: ` : '', tv = HEPSI.map((v) => { const g = f('takas', (z) => z.h === x && z.v === v); return g.length ? { e: buyuk(KAYNAK[v]), secenek: g.map((z) => ({ e: kayn({ [v]: z.n }), h: z })), soru: 'Kaç tane?' } : null; }).filter(Boolean); o.push(...gr(`${y}Takas öner`, tv, 'Ne veriyorsun?'), ...gr(`${y}Casus gönder`, f('casus', (z) => z.h === x).map((z) => ({ e: cs[z.o], h: z })), 'Neyi öğrensin?'), ...f('pakt', (z) => z.h === x).map((z) => ({ e: `${y}5 turluk ittifak öner`, h: z })), ...gr(`${y}Barış satın al, 3 tur`, f('harac', (z) => z.h === x).map((z) => ({ e: z.v === 's' ? '2 özel kaynak' : `4 ${KAYNAK[z.v]}`, h: z })), 'Ne öneriyorsun?'), ...f('abluka', (z) => z.h === x).map((z) => ({ e: `${y}Abluka kur`, h: z }))); });
      const pk = rk.map((x) => paktli(d, k, x)).find(Boolean); o.push(...gr(`Çıkarma yap${pk ? ', antlaşma bozulur' : ''}`, sf.map((x) => ({ e: isAd(x), h: x })), 'Kim gitsin?'));
      return cok(`a${h}`, `${ADA[a.t][0]}, ${bn ? (kol ? 'senin' : 'dost') : sh < 0 ? 'boş' : rk.length ? rk.map((x) => b.ad(x)).join(' ve ') : b.ad(sh)}`, liste([`${n} gece uzakta`, KAYNAK[`s${a.t}`], bn && kol ? `karakol ${a.kar} güç` : sh < 0 && `muhafızı ${muhafiz(d, k, h)} güç`, pk && `antlaşma ${pk.son - d.tur + 1} tur daha`, r && r.guc !== undefined && `savunması ${r.guc} güç`, r && r.sur !== undefined && `suru ${r.sur}`, r && r.kay && `kaynağı ${r.kay}`, r && r.dik && `dikilitaşı ${r.dik}. aşamada`]) + (r ? ['', r.tur === d.tur ? 'Bugün görüldü' : `${d.tur - r.tur} tur önce görüldü`].join('. ') : ''), o); }).filter(Boolean)] });
    if (!s.destek) { const dz = FELAKET.map((x, i) => { const son = i ? d.fener >= 0 : d.krater, o = f('sefer', (h) => h.h === -i - 1); return cok(`f${i}`, `${x[0]}${son ? ', sustu' : ''}`, son ? x[4] : `${x[1]}, ${x[2]} güç gerek. ${x[3].puan} puan. ${x[4]}`, o.map((h) => ({ e: isAd(h), h })), x[1]); }); if (d.efs) { const x = EFSANE[d.efs.i]; dz.unshift(tek('efs', `${x[0]}, ${d.efs.guc} güç`, `${x[6]}. Yenen ${x[2]} puan alır`, f('efsane')[0])); } dz.push(cok('soy', 'Söylenti yay', '1 özel kaynak. Yayan belli olmaz', f('soylenti').map((h) => ({ e: h.i < 4 ? `${EFSANE[h.i][0]}, yüzde ${d.soy[h.i]}` : YEM[h.i - 4][0], h })), 'Hangi söylenti?')); f('uyandir').forEach((h) => dz.push(tek(`w${h.i}`, `${EFSANE[h.i][0]} uyansın`, '2 eylem, 3 özel kaynak', h))); bol.push({ ad: 'Açık deniz', no: 'deniz', tur: 'liste', el: true, ogeler: [...d.sefer.filter((x) => x.k === k).map((x, i) => ({ id: `x${i}`, e: `Ordun ${adaSoz(d, x.h)} yolunda`, deger: x.kal === 1 ? 'Bu gece varır' : `${x.kal} gece sonra varır` })), ...dz] }); }
  }
  const ol = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])), oi = ol.map((x) => x.ses === 'jg01').lastIndexOf(true), son = (oi < 0 ? ol.slice(-5) : ol.slice(oi + 1)).slice(0, 14).map((x) => (x.ozel && x.ozel[k]) || x.m).filter(Boolean).join(' '), sirali = sag(d).sort((x, y) => d.s[y].puan - d.s[x].puan);
  return {
    durum, kisa: durum, basa: q ? `soru${d.hn[k]}` : undefined, sahne: `a${s.t}`, bolgeler: bol, eylemler: hz && f('bitir').length ? [{ e: 'Turu bitir', h: { k: 'bitir' }, ana: true }] : [],
    okumalar: !oyn ? undefined : [['Köyüm', `${ADA[s.t][0]}. ${s.cag}. çağ. ${s.koylu} köylü. Sur ${s.sur}. Ocak ${s.ocak}. Ordu ${birSay(s)} birim. ${saglik}.`], ['Rakiplerim', `${sirali.filter((i) => i !== k).map((i) => `${b.ad(i)}, ${ADA[d.s[i].t][0]}, ${d.s[i].puan} puan`).join('. ')}.`], ['Dünya', `${KOSUL[d.kosul][0]}. ${KOSUL[d.kosul][1]}.${d.olay >= 0 ? ` ${OLAY[d.olay][0]}. ${OLAY[d.olay][1]}.` : ''}`], ['Son olaylar', son || 'Henüz bir şey olmadı.']],
    oyuncular: d.s.map((x, i) => (x.elendi ? 'elendi' : `${d.takim ? `${top_(d, taraf(d, i))} puan, takım ${taraf(d, i) + 1}` : `${x.puan} puan`}, ${ADA[x.t][0]}${x.bitti && !bitti ? ', hazır' : ''}`)), bilgi: `${d.tur}. tur, son tur ${d.sinir}. Hedef ${d.hedef} puan. ${KOSUL[d.kosul][0]}`,
  };
}

export default {
  id: 'kiyi', ad: 'Kıyı Hakimiyeti', tur: 'zeka', surum: 26, enAz: 2, enCok: 6, kisi: 3, ipucuYok: true, sure: '40 dakika',
  ozet: 'Adanda köy kur, vahşi bölgeyi keşfet, ticaret yap ya da takımadayı ele geçir.',
  kurallar: [
    'Herkes bir adada 3 köylüyle ve kaynaksız başlar. Turlar aynı anda oynanır: her turda 3, Donanma Çağı ile 4 eylem hakkın olur. Herkes turunu bitirince gece çözülür.',
    'Köylülerin her gece odun, taş ya da erzak getirir. İlk üç turda köylü başına 2, sonra kampın yoksa 1. Kamp kurdukça 2, 3 ve 4 olur. Köylünün işini değiştirmek eylem istemez.',
    'İkinci geceden başlayarak her köylü 1 erzak yer. Erzak yetmezse ertesi gün 1 eylem hakkın azalır, çok köylü aç kalırsa biri köyden ayrılır.',
    'Dört çağ vardır: Kamp, Yerleşke, Donanma ve Hâkimiyet. Her çağ yeni bina, birim ve gemi açar, 10 puan verir. Çağ atlarken iki yoldan birini seçersin.',
    'Sekiz ortak binanın her birinin üç seviyesi, her adanın kendine özgü üç özel binası, üç birimi, iki kıyı savunması ve bir lideri vardır.',
    'Liderin adanın beş katmanlı vahşi bölgesini gezer. Liderin gücü, eşyaları ve şansı eşiği geçerse ganimeti alırsın; geçmezse canından verip devam eder ya da geri çekilirsin. Lider düşerse o günün ganimeti yolda kalır, köydeki kaynaklara bir şey olmaz.',
    'Derin katmanlar kaynak ya da eşya ister. Tek kullanımlık eşyalar harcanır, kalıcılar sende kalır. Üçüncü ve beşinci katman lideri seviye atlatır, dördüncü katman adaya özel ekipmanı verir.',
    'İskele kurunca pazara gidersin: boş bir adada 3 odun, taş ya da erzak verip oranın özel kaynağından 1 alırsın. Oyunculara da takas, ittifak ve barış önerebilirsin. Antlaşma varken saldıran 10 puan kaybeder, 3 tur pazara giremez.',
    'Donanma Çağı\'nda çıkarma gemisiyle ordunu yollarsın. Komşu ada 1, uzak ada 2 gece sürer. Boş adada muhafızı, rakip adada orduyu, suru ve ocağı yenmen gerekir. Sur yıkılırsa yağma olur, ocak sıfırlanırsa ada el değiştirir.',
    'Savaşta her 8 güç karşı taraftan 1 birim düşürür. Artan güç sura, sur bitince ocağa vurur. Ağır birimler sura iki kat vurur.',
    'Rakiplerin köyünde ne olduğunu ancak casusla öğrenirsin. Söylenti yayılıp yüzde yüze varınca bir efsane uyanır: Donmuş Yürüyenler, Kara Yelken Armadası, Obsidyen Kolordusu ya da Zehirli Sürü. Son darbeyi vuran büyük puan alır.',
    'Puan: çağ 10, bina seviyesi 3, yeni katman 3, ada 15, Kurucu Yazıtı 8, oyuncularla takas 3, pazar 2, sur yıkmak 5, baskını püskürtmek 3, efsane 15 ile 20, felaket adasını susturmak 15.',
    'Üç yolla kazanılır: hedef puana ulaşmak, Takımada Dikilitaşı\'nın üç aşamasını bitirip bir gece daha korumak ya da adaların yarıdan fazlasını almak. Son tur bitince puanı çok olan kazanır.',
    'Takımlı oyunda arkadaşlar aynı adada ayrı köy kurar, birlikte savunur, birbirine karşılıksız kaynak verir. Puanlar toplanır.',
  ],
  cesitler: [...ADA.map((x, i) => [`${x[1]}: ${x[0]}`, `${x[3]}, ${x[4]} can. ${x[5]}. ${x[6]}. Özel kaynağı ${KAYNAK[`s${i}`]}. ${[0, 1, 2].map((j) => `${OZEL[i * 3 + j][0]}: ${OZEL[i * 3 + j][2].replace(/\{v\}/g, OZEL[i * 3 + j][1].join(', '))}`).join('. ')}.`]), ...KOSUL.map((x) => [`Dünya: ${x[0]}`, `${x[1]}.`]), ...EFSANE.map((x) => [`Efsane: ${x[0]}`, `${x[6]}. Gücü ${x[1]}, yenen ${x[2]} puan alır.`])],
  ayarlar: [
    { id: 'es', ad: 'Oyuncular', v: 'tek', secenekler: [['tek', 'Herkes tek'], ['takim', 'İki takım']], goster: (a, n) => n === 4 || n === 6 },
    { id: 'ada', ad: 'Ada sayısı', v: '8', secenekler: [['8', '8 ada'], ['10', '10 ada']] },
    { id: 'sinir', ad: 'Tur sayısı', v: '25', secenekler: [['20', '20 tur'], ['25', '25 tur'], ['30', '30 tur']] },
    { id: 'hedef', ad: 'Hedef puan', v: '150', secenekler: [['120', '120 puan'], ['150', '150 puan'], ['200', '200 puan']] },
  ],
  eszaman: (d, k) => d.asama === 'gunduz' && !!d.s[k] && !d.s[k].elendi && !d.s[k].bitti,
  kur(b) {
    const d = b.d, n = b.n, takim = b.ayar.es === 'takim' && (n === 4 || n === 6), N = +b.ayar.ada || 8, tip = b.karistir([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, N - 1); tip.push(BAZALT); b.karistir(tip);
    Object.assign(d, { asama: 'gunduz', tur: 1, sinir: +b.ayar.sinir || 25, hedef: (+b.ayar.hedef || 150) + (takim ? 100 : 0), takim, kosul: b.tam(6), olay: -1, soy: [0, 0, 0, 0], efs: null, krater: 0, fener: -1, casus: [], posta: [], sefer: [], abluka: [], fisilti: [], haber: [], pakt: [], semalar: [], gecmisSoy: [], uyandir: null, yem: -1, elenen: 0, sonOlay: -1, hn: Array(n).fill(0), s: [] });
    d.ada = tip.map((t) => ({ t, sahip: -1, ev: [], muh: t === BAZALT ? 26 : 13 + b.tam(4), kar: 0 })); const bosAda = b.karistir(d.ada.map((_, i) => i).filter((i) => d.ada[i].t !== BAZALT)), kis = b.karistir([0, 1, 2, 0, 1, 2]);
    for (let k = 0; k < n; k++) { const ev = bosAda[takim ? k % 2 : k], t = d.ada[ev].t; if (d.ada[ev].sahip < 0) d.ada[ev].sahip = k; d.ada[ev].ev.push(k); d.s.push({ t, ev, koylu: 3, is: [1, 1, 1], dep: { o: 0, t: 0, e: 0, m: 0 }, can: ADA[t][4], tam: ADA[t][4], lsv: 1, cag: 1, yol: [], bina: [1, 0, 0, 0, 0, 0, 0, 0], oz: {}, yer: [0, 0], sur: 0, ocak: 50, kiyi: [], esya: t === 0 ? { 3: 1 } : {}, sema: [], imza: [], ord: {}, gemi: [0, 0, 0, 0], sav: [], kat: {}, ap: 3, puan: 0, yazit: 0, soru: null, canta: {}, dur: {}, rapor: {}, gelen: [], dik: 0, dus: 0, guc: 0, gucTur: 0, kis: kis[k], bitti: 0 }); }
    b.yaz(`${KOSUL[d.kosul][0]}. ${KOSUL[d.kosul][1]}.`, 'jg00'); d.s.forEach((s, k) => { const x = ADA[s.t]; b.ozel(k, `Adan ${x[0]}. Liderin ${x[3]}. ${x[5]}. ${x[6]}.`, no2('jl', s.t)); }); if (takim) d.s.forEach((s, k) => b.ozel(k, `Takım arkadaşların: ${d.s.map((_, i) => i).filter((i) => i !== k && i % 2 === k % 2).map((i) => b.ad(i)).join(', ')}.`, 'jg06')); sirala(d);
  },
  hamleler: (d, k, b) => hamleler(d, k, b),
  dogrula(b, k, h) { return h.k === 'bot' && Object.keys(h).length === 1 && !S(b, k).bitti ? '' : undefined; },
  oyna(b, k, h) {
    const d = b.d; d.hn[k]++; if (h.k === 'bot') { botTur(b, k, b.m.koltuklar[k].zorluk ?? 1); return bitirTur(b, k); } if (h.k === 'bitir') return bitirTur(b, k); yap_(b, k, h); if (S(b, k).elendi) sirala(d);
  },
  bot: () => ({ k: 'bot' }),
  gorunum(b, k) { return gorunum(this, b, k); },
};
export { hamleler as _hamleler, savunma as _savunma, lGuc as _lGuc };
