// Yılan Boğazı: 35 karelik deniz yolunda birbirine ilerleyen uçak gemileri. Tasarım Murat'ın şartnamesi (belgeler/YILAN-BOGAZI*.md), veriler bogazveri.js.
// Tur iki evredir: herkes planını gizlice kurup kilitler, sonra operasyon birlikte çözülür (hareket → itmeler → saldırılar → ada → görevler).
// Şartnamede açık kalan yerlerde alınan kararlar: iki belge çelişince ana motor belgesi (05) esastır (ada geliştirmeleri, konvoy 10, zeplin 14 can); savunma yalnız kurulduğu turun operasyonunda durur, hazır batarya (Savunma Generali, Terk Edilmiş Batarya) vurana dek bekler;
// menzil dışında kalan saldırı kalkmaz, bedeli geri verilir; rakibin planını etkileyen kartlar (Siber Körlük, Veri Sızıntısı, Tam Karartma) sonraki turda işler; operasyonda kazanılan komuta sonraki tura eklenir; her tur 1, isabet eden saldırı ve düşürülen birim 1 deneyim verir, seviye 5 deneyimdir (yoksa 6. seviyeye varılamıyor);
// ulti maçta bir kez; gemiler birbirinin içinden geçemez, ancak biri cepteyken geçilir; itilen gemi mayına basmaz, cepteki gemi itilmez; konvoy ve zeplin gelene dek o cepler boştur; şamandıra mühimmat 4'ün altındaysa mühimmat, değilse komuta verir; tur sınırında canı çok olan, eşitse adayı tutan, o da eşitse çok hasar vuran kazanır; sınırsızda 40. turda biter.
import { CEP, ENGEL, GOREV, HARITA, IKLIM, KART, KOMUTAN, KTUR, MODBEDEL, MODUL, OLAY, SALDIRI, SALSOZ, SAVUNMA, SOS } from './bogazveri';
import { kopyaMasa } from './deneme';

const EL = 5, KLK = 8, SEVIYE = 5, TAKTIK = Object.keys(KART).filter((c) => c[0] === 'y'), PROTO = Object.keys(KART).filter((c) => c[0] === 'z'), GUCLU = TAKTIK.filter((c) => KART[c][2] >= 3), MOD = Object.keys(MODUL);
const acik = (b, a) => b.ayar[a] !== 'kapali';
const harita = (d) => HARITA[d.N], tip = (d, y) => harita(d)[y][1], ad = (d, y) => harita(d)[y][0], yon = (k) => (k % 2 ? -1 : 1), sinir = (d, y) => Math.max(1, Math.min(d.N, y));
const buyuk = (x) => x[0].toLocaleUpperCase('tr') + x.slice(1), kucuk = (x) => (/^(İHA|EMP)/.test(x) ? x : x[0].toLocaleLowerCase('tr') + x.slice(1)), liste = (l) => l.filter(Boolean).join(', ');
const canli = (d) => d.s.map((_, i) => i).filter((i) => !d.s[i].elendi), dost = (a, c) => a % 2 === c % 2, rakip = (d, k) => canli(d).filter((i) => !dost(i, k)), mes = (d, a, c) => Math.abs(d.s[a].yer - d.s[c].yer);
const iklim = (b) => (acik(b, 'iklim') ? (b.d.zorIklim >= 0 ? b.d.zorIklim : (((b.d.turNo - 1) / 3) | 0) % 4) : -1), bagisik = (s) => s.h === 'iklim' || s.f.iklimsiz;
const seviye = (s, m) => (s.emp || s.sus[m] ? 1 : Math.min(3, s.mod[m] + (s.sancak ? 1 : 0))), tavan = (s, m) => (s.h === 'zirhli' && m === 'motor' ? 2 : 3), muTavan = (s) => (s.h === 'siber' ? 9 : 12);
const cepler = (d) => d.cep.filter((c) => !c.kapali), cepNo = (d, y) => d.cep.findIndex((c) => c.y === y), dolu = (d, c) => !c.kapali && (c.t === 'konvoy' ? d.turNo >= 5 : c.t === 'zeplin' ? d.turNo >= 9 : true) && !!c.t, kuresel = (d) => d.cep.filter((c) => ['konvoy', 'zeplin'].includes(c.t) && dolu(d, c));
const olay = (d, i) => d.olay === i;
const bitis = (a, x) => a + x, no_ = (a, i) => a + String(i).padStart(2, '0');

// ---- anlatım: planlama gizlidir, yalnız sahibine okunur; operasyonda herkes duyar
// "geldi: Ters Akıntı" → iki noktadan sonrası addır, çevrilmez
const kendi = (m) => { const i = m.indexOf(': '), a = i < 0 ? m : m.slice(0, i); return buyuk(a.replace(/([dt][ıiuü])(?= ve |, |$)/g, '$1n') + (i < 0 ? '' : m.slice(i))); };
const yp = (b, k, m, ses, ken, sus) => b.yap(k, m, ses, ken || kendi(m), sus);
const de = (b, k, m, ses, sus) => (b.d.gizli ? b.ozel(k, `${kendi(m)}.`, ses, sus) : yp(b, k, m, ses, undefined, sus));
const BIR = { cp: 'komuta', mu: 'mühimmat', can: 'can', klk: 'kalkan', xp: 'deneyim' };
function ver(b, k, x, ses, sus) {
  const d = b.d, s = d.s[k], g = {}; if (s.elendi) return g;
  if (x.cp) { if (d.gizli) { g.cp = Math.max(-s.cp, x.cp); s.cp += g.cp; } else { s.kredi += x.cp; g.cp = x.cp; } } if (x.mu) { const o = s.mu; s.mu = Math.max(0, Math.min(Math.max(o, muTavan(s)), o + x.mu)); g.mu = s.mu - o; } if (x.can) { const o = s.can; s.can = Math.min(s.tam, o + x.can); g.can = s.can - o; } if (x.klk) { const o = s.klk; s.klk = Math.min(KLK, o + x.klk); g.klk = s.klk - o; } if (x.xp) g.xp = x.xp;
  const l = Object.keys(BIR).filter((a) => g[a] > 0).map((a) => `${g[a]} ${BIR[a]}`); if (l.length && !sus) de(b, k, `${l.join(', ')} aldı`, ses || 'ybal'); if (x.xp) deneyim(b, k, x.xp); return g;
}
function deneyim(b, k, n) {
  const s = b.d.s[k]; s.xp += n * (s.h === 'korsan' ? 1.25 : 1);
  while (s.sv < 6 && s.xp >= SEVIYE * s.sv) { s.sv++; de(b, k, `${s.sv}. seviyeye çıktı`, 'ybseviye'); if (s.sv === 3) kartVer(b, k, [KOMUTAN[s.h].im[1]]); if (s.sv === 5 && acik(b, 'proto')) kartVer(b, k, [b.sec(PROTO)]); if (s.sv === 6) b.ozel(k, `Ultin hazır: ${KOMUTAN[s.h].ulti}.`, 'ybultihazir'); }
}
function kartVer(b, k, l) { const s = b.d.s[k]; if (s.elendi || !l.length) return; s.el.push(...l); b.ozel(k, `${l.map((c) => KART[c][0]).join(', ')} geldi.`, 'ybcek'); }
const cek = (b, k, n = 1, l = TAKTIK) => kartVer(b, k, Array.from({ length: n }, () => b.sec(l)));
function modulSor(b, k) { const s = b.d.s[k]; if (MOD.every((m) => s.mod[m] >= tavan(s, m))) { de(b, k, 'bütün modülleri tam olduğu için onarım aldı', 'ybmodul'); ver(b, k, { can: 4, cp: 3, mu: 2 }); } else s.soru.push({ t: 'modul' }); }
// kim: saldıran, neden: araç adı. gercek: hiçbir koruma tutmaz, delik: kalkanı deler
function hasar(b, t, n, { kim, neden, gercek, delik, ses } = {}) {
  const d = b.d, s = d.s[t]; if (s.elendi || s.can <= 0) return 0; let kalkan = 0; const vardi = s.klk;
  if (!gercek) { if (s.h === 'zirhli' && n > 0 && !s.f.emdi) { s.f.emdi = 1; n--; } if (s.f.filo) n = Math.ceil(n / 2); if (s.f.guverte && n > 0) { n = Math.max(0, n - 3); s.f.guverte = 0; } if (s.f.govde) n = Math.min(n, 4 - (s.f.aldi || 0)); if (!delik) { kalkan = Math.min(s.klk, n); s.klk -= kalkan; n -= kalkan; } }
  n = Math.min(n, s.can); s.can -= n; s.f.aldi = (s.f.aldi || 0) + n; const son = liste([vardi && !gercek && !delik && `kalan kalkan ${s.klk}`, `kalan can ${s.can}`]); if (kim !== undefined) d.s[kim].vurdu += n;
  if (kim !== undefined) yp(b, kim, n ? `${neden} ile ${b.ad(t)} oyuncusuna ${n} hasar verdi, ${son}` : `${neden} ile ${b.ad(t)} oyuncusuna hasar veremedi, ${son}`, ses || (n ? 'ybhasar' : 'ybkalkan')); else { yp(b, t, neden, ses || (n ? 'ybhasar' : 'ybkalkan')); yp(b, t, n ? `${n} hasar aldı, ${son}` : `hasar almadı, ${son}`); } return n;
}
// ---- menzil, bedel, sınır
function menzil(b, k, t) {
  const s = b.d.s[k], u = SALDIRI[t][5]; let r = t === 'fuze' && s.h === 'fuze' ? 35 : t === 'iha' && s.h === 'iha' ? 8 : SALDIRI[t][3];
  if (seviye(s, 'silah') > 1) r += 3; if (u && tip(b.d, s.yer) === 'ruzgar') r++; if (u && olay(b.d, 5)) r += 3; if (s.f.yakit && (u || t === 'iha')) r += 4; if (iklim(b) === 1 && !bagisik(s)) r = Math.max(4, r - 3); return r;
}
const salBedel = (b, k, t) => { const s = b.d.s[k], x = SALDIRI[t]; return [t === 'avci' && s.h === 'amiral' && b.d.turNo >= s.kat ? 0 : x[1] + (t === 'hayalet' && s.h === 'hayalet' ? -1 : 0) + (t === 'avci' && s.h === 'fuze' ? 1 : 0), x[2] + (t === 'bomba' && s.h === 'abis' ? 1 : 0)]; };
const savBedel = (s, t) => [SAVUNMA[t][1] + (t === 'devriye' && s.h === 'fuze' ? 1 : 0), SAVUNMA[t][2]];
const dronBedel = (d, s, ne) => (ne === 'mayin' && s.bedMayin ? 0 : Math.max(0, 2 - (ne === 'mayin' && s.h === 'sam' ? 1 : 0) - (ne !== 'samandira' && tip(d, s.yer) === 'pusu' ? 1 : 0)));
const modBedel = (b, k, m) => { const s = b.d.s[k], x = MODBEDEL[m][s.mod[m] - 1]; return [Math.max(0, x[0] - (iklim(b) === 3 ? 1 : 0) - (s.indirim ? 2 : 0)), x[1]]; };
function gitBedel(b, k, n) {
  const s = b.d.s[k], m = seviye(s, 'motor'); if (n === 0 || n === 1 || n === 'cep' || typeof n === 'string') return 0; if (n === 3) return m > 2 ? 0 : 99; if (n === -1) return m > 2 ? 0 : 1;
  if (s.h === 'zirhli') return 2; if (s.h === 'abis') return 0; return (iklim(b) === 2 && !bagisik(s) ? (m > 1 ? 1 : 2) : m > 1 ? 0 : 1) + (s.h === 'amiral' ? 1 : 0);
}
const dronMenzil = (s) => [1, 4, 6][Math.max(seviye(s, 'motor'), seviye(s, 'radar')) - 1];
const bos = (d, y, k) => !['cep', 'ada', 'liman'].includes(tip(d, y)) && !d.mayin.some((m) => m.y === y && m.kim === k) && !d.sam.some((q) => q.y === y) && !(d.engel[y] && (d.engel[y].bil.includes(k) || d.engel[y].kim === k)) && !d.goz.some((g, i) => !dost(i, k) && !d.s[i].elendi && g.yer === y);
const dronYer = (d, k) => { const s = d.s[k]; return Array.from({ length: dronMenzil(s) + 1 }, (_, i) => s.yer + yon(k) * i).filter((y) => y >= 1 && y <= d.N && bos(d, y, k)); };
const mayinlar = (d, k) => d.mayin.filter((m) => m.kim === k).length, samandira = (d, k) => d.sam.filter((q) => q.kim === k).length;
const onum = (d, k, n) => Array.from({ length: n }, (_, i) => d.s[k].yer + yon(k) * (i + 1)).filter((y) => y >= 1 && y <= d.N);
const hedefler = (d, k) => [...rakip(d, k).map((h) => ({ h })), ...(d.ada.kim >= 0 && !dost(d.ada.kim, k) ? [{ y: d.orta }] : []), ...kuresel(d).map((c) => ({ y: c.y })), ...d.sam.filter((q) => !dost(q.kim, k)).map((q) => ({ y: q.y }))];
// Plan yaparken uzaklık tur başındaki yere göredir
const uzak = (d, k, x) => Math.abs(d.s[k].yer - (x.h !== undefined ? d.goz[x.h].yer : x.y));
// ---- bilgi: hangi oyuncu neyi gördü
function gor(b, k, n, cepSay, zorla) {
  const d = b.d, l = canli(d).filter((i) => dost(i, k)), kor = d.s[k].kor > 0 || (d.jam.some((i) => !dost(i, k)) && !zorla), y = onum(d, k, n), bul = []; if (d.s[k].kor > 0 && !zorla) return de(b, k, 'radarı kör olduğu için bir şey göremedi', 'ybkor');
  y.forEach((q) => { if (d.engel[q] && !d.engel[q].bil.includes(k) && d.engel[q].kim !== k) { d.engel[q].bil.push(...l); bul.push(`${q}. karede ${ENGEL[d.engel[q].t]}`); } d.mayin.forEach((m) => { if (m.y === q && m.kim !== k && !m.bil.includes(k) && !(m.kim >= 0 && dost(m.kim, k)) && !m.gizli) { m.bil.push(...l); if (!bul.includes(`${q}. karede mayın`)) bul.push(`${q}. karede mayın`); } }); });
  if (!kor) d.cep.filter((c) => !c.kapali && !c.bil.includes(k)).sort((p, q) => Math.abs(p.y - d.s[k].yer) - Math.abs(q.y - d.s[k].yer)).slice(0, cepSay).forEach((c) => { c.bil.push(...l); bul.push(`${c.y}. karedeki cepte ${cepAd(d, c)}`); });
  b.ozel(k, bul.length ? `Tarama: ${bul.join(', ')}.` : kor && cepSay ? 'Tarama: yolda bir şey yok, cepler karıştırıcı yüzünden görünmedi.' : 'Tarama: yeni bir şey yok.', 'ybradar');
}
const cepAd = (d, c) => (dolu(d, c) ? CEP[c.t][0] : c.t && ['konvoy', 'zeplin'].includes(c.t) ? 'şimdilik bir şey yok' : 'bir şey yok');
function mayinKoy(b, k, y, gizli) { const d = b.d; if (mayinlar(d, k) >= 3 || y < 1 || y > d.N || ['ada', 'liman', 'cep'].includes(tip(d, y)) || d.mayin.some((m) => m.y === y && m.kim === k)) return false; d.mayin.push({ y, kim: k, bil: [], gizli: gizli ? 1 : 0 }); d.s[k].iz = 1; return true; }
// ---- cep ödülü
function cepOdul(b, k, c, uzaktan) {
  const d = b.d, s = d.s[k], t = c.t, cift = s.h === 'korsan'; c.kapali = true; c.kim = k; s.say.cep++; s.cepTur = d.turNo;
  if (!t) return de(b, k, `${c.y}. karedeki cebi boş buldu`, 'ybcep');
  de(b, k, `${c.y}. karedeki cepte ${CEP[t][0]} buldu`, no_('yq', Object.keys(CEP).indexOf(t)));
  if (t === 'tanker') { ver(b, k, { cp: 3 + (cift ? 2 : 0) }); cek(b, k); } else if (t === 'tersane') ver(b, k, { can: 5, mu: 2 + (cift ? 2 : 0) }); else if (t === 'pusu') { if (!uzaktan) hasar(b, k, 2, { neden: 'mayın pususuna düştü' }); ver(b, k, { cp: 4 + (cift ? 2 : 0) }); s.bedMayin++; } else if (t === 'radar') { d.cep.forEach((q) => { if (!q.bil.includes(k)) q.bil.push(...canli(d).filter((i) => dost(i, k))); }); gor(b, k, 8, 0, true); b.ozel(k, `Cepler: ${cepler(d).map((q) => `${q.y}. karede ${cepAd(d, q)}`).join(', ') || 'hepsi açıldı'}.`); cek(b, k); if (cift) ver(b, k, { cp: 2 }); } else kureselAl(b, k, c, cift);
}
function kureselAl(b, k, c, cift) { const s = b.d.s[k]; c.kapali = true; s.say.konvoy++; if (c.t === 'konvoy') { s.konvoy = 2; modulSor(b, k); cek(b, k); } else { s.zeplin = 3; if (acik(b, 'proto')) kartVer(b, k, [b.sec(PROTO)]); } s.hizli = 1; if (cift) ver(b, k, { cp: 2 }); }
// ---- kart oynama (plan evresi)
const cepUygun = (d) => d.cep.filter((c) => !c.kapali && !['konvoy', 'zeplin'].includes(c.t));
function kartYol(b, k, c) {
  const d = b.d, s = d.s[k], R = rakip(d, k).map((h) => ({ h })), var_ = (x) => (x ? [{}] : []);
  if (KART[c][5]) { if (c === 'm9') return R.filter((x) => d.s[x.h].el.length); if (c === 'm18' || c === 'm19') return R.filter((x) => uzak(d, k, x) <= 13); if (c === 'y28') return d.engel[s.yer + yon(k)] && d.engel[s.yer + yon(k)].t === 'enkaz' && d.engel[s.yer + yon(k)].bil.includes(k) ? R : []; if (c === 'y24') return R.filter((x) => uzak(d, k, x) <= menzil(b, k, 'fuze') + 3); return R; }
  switch (c) {
    case 'y1': return var_(s.can < s.tam); case 'y18': return var_(mayinlar(d, k) < 3); case 'y22': return cepUygun(d).map((q) => ({ y: q.y })); case 'y23': return var_(s.can < 15); case 'y26': return d.sam.filter((q) => !dost(q.kim, k)).map((q) => ({ y: q.y })); case 'y32': return var_(s.klk < KLK);
    case 'y25': return dronYer(d, k).flatMap((y) => [...(mayinlar(d, k) < 3 ? [{ o: 'mayin', y }] : []), ...(d.engel[y] ? [] : [{ o: 'bariyer', y }])]); case 'm20': return var_(rakip(d, k).some((i) => d.s[i].cepTur === d.turNo - 1 && d.turNo > 1)); case 'y5': return var_(s.em.sal.some((a) => a.t === 'bomba')); default: return [{}];
  }
}
function kartOyna(b, k, h) {
  const d = b.d, s = d.s[k], c = h.c, X = KART[c], f = s.f, v = (x) => ver(b, k, x), on = s.yer + yon(k); s.el.splice(s.el.indexOf(c), 1); s.cp -= X[2]; s.mu -= X[3]; s.acikla.push([`${X[0]} oynadı`, kartSes(c)]); b.ozel(k, `${X[0]} oynadın.`, kartSes(c));
  switch (c) {
    case 'y1': v({ can: 4 }); break; case 'y2': f.ek = (f.ek || 0) + 2; break; case 'y3': f.geri = 1; v({ cp: 2 }); break; case 'y4': f.yakit = 1; break; case 'y5': f.eskort = 1; break; case 'y6': v({ cp: 2 }); break; case 'y7': v({ mu: 3 }); break; case 'y8': f.it = [...(f.it || []), [h.h, 2, X[0]]]; break; case 'y9': f.kor = [h.h, 1]; break; case 'y10': f.samIki = 1; break; case 'y11': f.guverte = 1; break; case 'y12': f.sarap = 1; break; case 'y13': f.cepBas = 1; break; case 'y14': f.dalga = 1; break; case 'y15': f.termal = (f.termal || 0) + 1; break; case 'y16': f.yem = (f.yem || 0) + 2; break; case 'y17': f.asiri = 1; break;
    case 'y18': mayinKoy(b, k, on); mayinKoy(b, k, s.yer - yon(k)); break; case 'y19': { const l = onum(d, k, 4), n = d.mayin.length; d.mayin = d.mayin.filter((m) => !(l.includes(m.y) && !(m.kim >= 0 && dost(m.kim, k)))); b.ozel(k, d.mayin.length < n ? `${n - d.mayin.length} mayın temizledin.` : 'Önünde mayın yoktu.'); cek(b, k); break; } case 'y20': f.sessiz = 1; break; case 'y21': f.gozcu = 1; break; case 'y22': cepOdul(b, k, d.cep[cepNo(d, h.y)], true); s.acikla.push([`${h.y}. karedeki cebin ödülünü uzaktan aldı`, 'ybcep']); break; case 'y23': f.intikam = 1; break; case 'y24': f.salvo = { h: h.h }; break;
    case 'y25': if (h.o === 'mayin') { mayinKoy(b, k, h.y); mayinKoy(b, k, h.y + yon(k)); } else bariyer(b, k, h.y); break; case 'y26': { const q = d.sam.find((x) => x.y === h.y); d.sam = d.sam.filter((x) => x !== q); v({ cp: 2 }); s.acikla.push([`${b.ad(q.kim)} oyuncusunun şamandırasını patlattı`, 'ybsambat']); break; } case 'y27': s.sus = {}; s.emp = 0; s.indirim = 1; break; case 'y28': delete d.engel[on]; f.yavas = [...(f.yavas || []), h.h]; break; case 'y29': gor(b, k, 8, 2); break;
    case 'y30': { const a = canli(d).find((i) => i !== k && dost(i, k)); if (a === undefined) v({ cp: 2, mu: 1 }); else { d.s[a].kredi += 3; d.s[a].mu = Math.min(muTavan(d.s[a]), d.s[a].mu + 2); b.ozel(k, `${b.ad(a)} oyuncusuna 3 komuta ve 2 mühimmat yolladın.`); } break; } case 'y31': f.ek = (f.ek || 0) + 1; f.it = [...(f.it || []), [h.h, 1, X[0]]]; break; case 'y32': v({ klk: 4 }); break; case 'y33': f.kilit = 1; break; case 'y34': gor(b, k, 5, 1, true); break; case 'y35': f.iklimsiz = 1; break; case 'y36': v({ cp: 3, mu: 3 }); break;
    case 'm1': s.sancak = 2; break; case 'm2': v({ can: 4, klk: 2 }); break; case 'm3': f.otonom = 1; break; case 'm4': f.yedek = 1; break; case 'm5': f.kor = [h.h, 2]; break; case 'm6': f.golge = 1; break; case 'm7': s.cifte = 2; break; case 'm8': geriVer(b, k); s.em.git = 0; f.kilitli = 1; v({ klk: 5 }); break; case 'm9': { const y = b.sec(d.s[h.h].el); kartVer(b, k, [y]); break; } case 'm10': f.sizinti = h.h; break; case 'm11': f.baslik = 1; break; case 'm12': v({ mu: 4 }); break; case 'm13': { const o = d.goz[h.h].yer, g = yon(h.h); mayinKoy(b, k, o + g, true); mayinKoy(b, k, o + g * 2, true); break; } case 'm14': f.dalis = 1; break; case 'm15': f.yildirim = 1; break;
    case 'm16': f.ek = (f.ek || 0) + 2; f.it = [...(f.it || []), [h.h, 1, X[0]]]; break; case 'm17': f.govde = 1; v({ can: 3 }); break; case 'm18': f.vur = [...(f.vur || []), [h.h, 5, 8, X[0]]]; break; case 'm19': f.kanca = h.h; break; case 'm20': v({ cp: 3, mu: 2 }); break;
    case 'z1': f.vur = [...(f.vur || []), [h.h, 3, 99, X[0]]]; f.emp = h.h; break; case 'z2': v({ klk: 8, can: 4 }); break; case 'z3': { const l = onum(d, k, d.N); d.mayin = d.mayin.filter((m) => !l.includes(m.y) || m.kim === k); l.forEach((y) => { delete d.engel[y]; }); f.it = [...(f.it || []), [h.h, 4, X[0]]]; f.vur = [...(f.vur || []), [h.h, 4, 99, X[0]]]; break; } case 'z4': f.vur = [...(f.vur || []), [h.h, 7, 99, X[0], 1]]; break; case 'z5': s.dron = { h: h.h, n: 3 }; break; default:
  }
}
const kartSes = (c) => (c[0] === 'y' ? no_('yb', +c.slice(1)) : c[0] === 'm' ? no_('yb', 40 + +c.slice(1)) : no_('yb', 60 + +c.slice(1)));
function bariyer(b, k, y) { b.d.engel[y] = { t: 'bariyer', kim: k, bil: canli(b.d).filter((i) => dost(i, k)) }; b.d.s[k].iz = 1; }
function ultiYap(b, k, h) {
  const s = b.d.s[k], f = s.f, i = Object.keys(KOMUTAN).indexOf(s.h), U = KOMUTAN[s.h].ulti, vur = (n, r) => { f.vur = [...(f.vur || []), [h.h, n, r, U, 0, 1]]; }; s.ulti = 1; s.acikla.push([`ultisini kullandı: ${U}`, no_('yu', i)]); b.ozel(k, `Ultini kullandın: ${U}.`, no_('yu', i));
  switch (s.h) { case 'amiral': ver(b, k, { can: 6 }); f.filo = 1; break; case 'iha': f.suru = h.h; break; case 'hayalet': f.baskin = 1; break; case 'sam': f.kubbe = 1; break; case 'siber': f.karart = h.h; break; case 'fuze': vur(8, 99); f.it = [...(f.it || []), [h.h, 2, U]]; break; case 'abis': vur(7, 15); break; case 'iklim': f.it = [...(f.it || []), [h.h, 3, U]]; f.sil = h.h; break; case 'zirhli': vur(9, 10); break; default: f.yagma = h.h; }
}
const ultiYol = (d, k) => (['amiral', 'hayalet', 'sam'].includes(d.s[k].h) ? [{}] : rakip(d, k).map((h) => ({ h })));
function geriVer(b, k) { const s = b.d.s[k]; s.cp += s.em.bd || 0; s.em.bd = 0; if (typeof s.em.git === 'string' && s.em.git[0] === 'h') s.hizli = 1; }
// ---- planlayanın yapabilecekleri
function hazirlik(b, k) {
  const d = b.d, s = d.s[k], l = [], par = (c, m = 0) => s.cp >= c && s.mu >= m, E = s.em, on = s.yer + yon(k), t = tip(d, s.yer), c = cepNo(d, s.yer);
  if (!s.kart) for (const x of new Set(s.el)) if (par(KART[x][2], KART[x][3])) kartYol(b, k, x).forEach((h) => l.push({ k: 'kart', c: x, ...h })); if (s.sv > 5 && !s.ulti) ultiYol(d, k).forEach((h) => l.push({ k: 'ulti', ...h }));
  if (!s.f.kilitli) [0, 1, 2, 3, -1].forEach((n) => { if (n !== E.git && s.cp + (E.bd || 0) >= gitBedel(b, k, n)) l.push({ k: 'git', n }); }); if (!s.f.kilitli && c >= 0 && s.cep < 0 && !d.cep[c].kapali && E.git !== 'cep') l.push({ k: 'git', n: 'cep' }); if (s.hizli && !s.f.kilitli) l.push({ k: 'git', n: 'h3' }, { k: 'git', n: 'h-3' });
  const sal = E.sal, iha = s.h === 'iha' && sal.every((a) => a.t === 'iha'); for (const a of Object.keys(SALDIRI)) { if ((a === 'bomba' && s.h === 'iha') || (a === 'hayalet' && s.h === 'iklim') || sal.length >= (iha && a === 'iha' ? 3 : 2) || (a === 'fuze' && sal.filter((x) => x.t === 'fuze').length >= (s.h === 'fuze' ? 2 : 1)) || !par(...salBedel(b, k, a))) continue; hedefler(d, k).filter((h) => uzak(d, k, h) <= menzil(b, k, a) + 6).forEach((h) => l.push({ k: 'sal', t: a, ...h })); }
  if (E.sav.length < 2) for (const a of Object.keys(SAVUNMA)) if (par(...savBedel(s, a)) && !(['jammer', 'yem'].includes(a) && E.sav.includes(a))) l.push({ k: 'sav', t: a }); sal.forEach((_, i) => l.push({ k: 'sil', a: 'sal', i })); E.sav.forEach((_, i) => l.push({ k: 'sil', a: 'sav', i }));
  const yr = dronYer(d, k); if (mayinlar(d, k) < 3 && par(dronBedel(d, s, 'mayin'))) yr.forEach((y) => l.push({ k: 'mayin', y })); if (par(dronBedel(d, s, 'bariyer'))) yr.filter((y) => !d.engel[y] && y !== s.yer).forEach((y) => l.push({ k: 'bariyer', y })); if (samandira(d, k) < 2 && par(2)) yr.filter((y) => !d.engel[y]).forEach((y) => l.push({ k: 'samandira', y }));
  if (!s.f.tara && (s.bedTar || par(2))) l.push({ k: 'tara' }); if (!s.f.zirh && s.klk < KLK && par(2)) l.push({ k: 'zirh' }); MOD.forEach((m) => { if (s.mod[m] < tavan(s, m) && !s.f.modul && par(...modBedel(b, k, m))) l.push({ k: 'modul', m }); });
  if (d.engel[on] && d.engel[on].t === 'enkaz' && d.engel[on].bil.includes(k) && par(1)) l.push({ k: 'temizle' }); if (t === 'enkaz' && !d.ilk[s.yer] && par(1)) l.push({ k: 'enkaz' }); if (t === 'batarya' && !s.hazir && par(2)) l.push({ k: 'batarya' });
  if (d.ada.kim >= 0 && dost(d.ada.kim, k)) { if (d.ada.can < d.ada.tam && par(2)) l.push({ k: 'ada', o: 'onar' }); if (!d.ada.sam && par(3, 1)) l.push({ k: 'ada', o: 'sam' }); if (!d.ada.tah && par(4, 1)) l.push({ k: 'ada', o: 'tah' }); }
  if (s.h === 'iklim' && iklim(b) >= 0 && d.turNo >= s.ikTur && par(2)) [0, 1, 2, 3].filter((i) => i !== iklim(b)).forEach((i) => l.push({ k: 'iklim', i })); if (s.h === 'siber' && d.turNo >= s.gozTur && !s.f.gozcu && par(1)) l.push({ k: 'gozet' });
  l.push({ k: 'kilitle' }); return l;
}
const sosYol = (s, i) => [0, 1].filter((o) => !((i === 0 && !o && s.cp < 2) || (i === 5 && !o && s.cp < 1) || (i === 6 && !o && s.cp < 3) || (i === 7 && !o && s.mu < 2))).map((o) => ({ k: 'sec', o }));
function secenek(b, k) {
  const d = b.d, s = d.s[k], q = s.soru[0]; if (q.t === 'gorev') return q.l.map((i) => ({ k: 'gorev', i })); if (q.t === 'at') return [...new Set(s.el)].map((c) => ({ k: 'at', c })); if (q.t === 'sos') return sosYol(s, q.i); return MOD.filter((m) => s.mod[m] < tavan(s, m)).map((m) => ({ k: 'mod', m }));
}
function cevap(b, k, h) {
  const d = b.d, s = d.s[k], q = s.soru.shift(), v = (x) => ver(b, k, x);
  if (q.t === 'gorev') { s.gorev = h.i + 1; s.say = bosSay(); b.ozel(k, `Görevin: ${GOREV[h.i][0]}. ${GOREV[h.i][1]}.`, 'ybgorev'); } else if (q.t === 'at') { s.el.splice(s.el.indexOf(h.c), 1); b.ozel(k, `${KART[h.c][0]} attın.`, 'ybat'); } else if (q.t === 'modul') yukselt(b, k, h.m);
  else {
    b.ozel(k, `Seçtin: ${SOS[q.i][h.o + 1][0]}.`, no_('ys', q.i)); if (h.o === 0 || q.i === 2) s.acikla.push(['bir yardım çağrısına yanıt verdi', undefined]);
    switch (q.i * 2 + h.o) { case 0: v({ cp: -2, xp: 3 }); cek(b, k, 1, GUCLU); break; case 1: v({ mu: 3 }); break; case 2: s.indirim = 1; break; case 3: v({ cp: 3 }); break; case 4: v({ cp: 4 }); s.kor = Math.max(s.kor, 2); break; case 5: { const r = b.r(); if (r < 0.5) { s.can = Math.max(1, s.can - 2); b.ozel(k, 'Çatışmada 2 hasar aldın.', 'ybhasar'); } if (acik(b, 'proto') && b.r() < 0.4) kartVer(b, k, [b.sec(PROTO)]); else v({ mu: 2 }); break; } case 6: cek(b, k, 2); s.f.isik = 1; break; case 7: v({ klk: 2 }); break; case 8: v({ can: 2, xp: 3 }); break; case 9: v({ mu: 4 }); break;
      case 10: v({ cp: -1 }); rakip(d, k).forEach((i) => b.ozel(k, `${b.ad(i)}: ${d.goz[i].el.map((c) => KART[c][0]).join(', ') || 'kartı yok'}.`)); break; case 11: v({ can: 2 }); break; case 12: v({ cp: -3, mu: 5 }); break; case 13: v({ xp: 2 }); break; case 14: v({ mu: -2 }); s.bedTar += 2; break; case 15: v({ cp: 2 }); break; case 16: v({ mu: 2 }); break; case 17: if (b.r() < 0.65) v({ mu: 5 }); else { s.can = Math.max(1, s.can - 3); b.ozel(k, 'Cephane patladı, 3 hasar aldın.', 'ybhasar'); } break; case 18: v({ cp: 3 }); break; default: v({ klk: 4 }); }
  }
  ayikla(b, k);
}
// Sırada iki yükseltme sorusu varken modüller dolarsa ikincisi onarıma döner, oyuncu seçeneksiz kalmaz
function ayikla(b, k) { const s = b.d.s[k]; while (s.soru.length && s.soru[0].t === 'modul' && !secenek(b, k).length) { s.soru.shift(); modulSor(b, k); } }
function yukselt(b, k, m) { const s = b.d.s[k]; s.mod[m]++; de(b, k, `modülünü yükseltti: ${MODUL[m][0]}, ${s.mod[m]}. seviye`, 'ybmodul'); if (b.d.gizli) s.acikla.push(['bir modülünü yükseltti', 'ybmodul']); }
// Saldırının hedefi adıyla söylenir
const hedefAd = (b, x) => { const d = b.d; if (x.h !== undefined) return b.ad(x.h); if (x.y === d.orta) return 'ada'; const c = d.cep.find((q) => q.y === x.y && ['konvoy', 'zeplin'].includes(q.t)); if (c) return c.t === 'konvoy' ? 'ikmal konvoyu' : 'zırhlı zeplin'; return d.sam.some((q) => q.y === x.y) ? `${x.y}. karedeki şamandıra` : `${x.y}. kare`; };
function planYap(b, k, h) {
  const d = b.d, s = d.s[k], E = s.em, hs = (x) => hedefAd(b, x), disi = (x, t) => uzak(d, k, x) - menzil(b, k, t);
  switch (h.k) {
    case 'kart': kartOyna(b, k, h); break; case 'ulti': ultiYap(b, k, h); break; case 'git': geriVer(b, k); E.git = h.n; E.bd = gitBedel(b, k, h.n); s.cp -= E.bd; if (typeof h.n === 'string' && h.n[0] === 'h') s.hizli = 0; b.ozel(k, `Hareket: ${gitAd(h.n)}.`, 'ybhareket'); break;
    case 'sal': { const [c, m] = salBedel(b, k, h.t); if (h.t === 'avci' && s.h === 'amiral' && !c) { s.kat = d.turNo + 3; } s.cp -= c; s.mu -= m; const { k: _, ...a } = h; E.sal.push({ ...a, bd: [c, m] }); b.ozel(k, `${SALDIRI[h.t][0]} hazır, hedef ${hs(h)}${disi(h, h.t) > 0 ? `, şu an ${disi(h, h.t)} kare menzil dışında` : ''}.`, bitis('ybkur', h.t)); break; } case 'sav': { const [c, m] = savBedel(s, h.t); s.cp -= c; s.mu -= m; E.sav.push(h.t); b.ozel(k, `${SAVUNMA[h.t][0]} kuruldu.`, bitis('ybkur', h.t)); break; }
    case 'sil': { const [x] = E[h.a].splice(h.i, 1), [c, m] = h.a === 'sal' ? x.bd : savBedel(s, x); s.cp += c; s.mu += m; if (h.a === 'sal' && x.t === 'avci' && s.h === 'amiral' && !c) s.kat = d.turNo; b.ozel(k, `${(h.a === 'sal' ? SALDIRI[x.t] : SAVUNMA[x])[0]} geri alındı.`, 'ybsil'); break; }
    case 'mayin': s.cp -= dronBedel(d, s, 'mayin'); if (s.bedMayin) s.bedMayin--; mayinKoy(b, k, h.y); b.ozel(k, `${h.y}. kareye gizli mayın bıraktın.`, 'ybmayinkoy'); break; case 'bariyer': s.cp -= dronBedel(d, s, 'bariyer'); bariyer(b, k, h.y); b.ozel(k, `${h.y}. kareye çelik bariyer bıraktın.`, 'ybbariyer'); break; case 'samandira': s.cp -= 2; d.sam.push({ y: h.y, kim: k, can: 3, yeni: 1 }); b.ozel(k, `${h.y}. kareye şamandıra kurdun.`, 'ybsam'); s.acikla.push([`${h.y}. kareye ikmal şamandırası kurdu`, 'ybsam']); break;
    case 'tara': if (s.bedTar) s.bedTar--; else s.cp -= 2; s.f.tara = 1; gor(b, k, 5, 1); break; case 'zirh': s.cp -= 2; s.f.zirh = 1; ver(b, k, { klk: 3 }, 'ybzirh'); break; case 'modul': { const [c, m] = modBedel(b, k, h.m); s.cp -= c; s.mu -= m; s.indirim = 0; s.f.modul = 1; yukselt(b, k, h.m); break; } case 'temizle': s.cp--; delete d.engel[s.yer + yon(k)]; b.ozel(k, 'Önündeki enkazı temizledin.', 'ybenkaz'); break; case 'enkaz': s.cp--; d.ilk[s.yer] = 1; ver(b, k, { mu: 2 }, 'ybenkaz'); break; case 'batarya': s.cp -= 2; s.hazir = 1; b.ozel(k, 'Hazır bir bataryan oldu.', 'ybkursam'); break;
    case 'ada': if (h.o === 'onar') { s.cp -= 2; d.ada.can = Math.min(d.ada.tam, d.ada.can + 4); b.ozel(k, `Adayı onardın, canı ${d.ada.can}.`, 'ybmodul'); } else if (h.o === 'sam') { s.cp -= 3; s.mu--; d.ada.sam = 1; b.ozel(k, 'Adaya batarya kurdun.', 'ybkursam'); } else { s.cp -= 4; s.mu--; d.ada.tah = 1; d.ada.tam += 4; d.ada.can += 4; b.ozel(k, 'Adayı tahkim ettin, garnizonu 4 hasar verir.', 'ybmodul'); } s.acikla.push(['adanın savunmasını güçlendirdi', 'ybmodul']); break;
    case 'iklim': s.cp -= 2; s.ikTur = d.turNo + 3; d.zorIklim = h.i; b.ozel(k, `İklimi değiştirdin: ${IKLIM[h.i][0]}.`, no_('yk', h.i)); s.acikla.push([`iklimi değiştirdi: ${IKLIM[h.i][0]}`, no_('yk', h.i)]); break; case 'gozet': s.cp--; s.gozTur = d.turNo + 2; s.f.gozcu = 1; b.ozel(k, 'Rakibin planını dinleyeceksin.', 'ybradar'); break; default:
  }
}
const gitAd = (n) => ({ 0: 'yerinde dur', 1: '1 kare ileri', 2: '2 kare ileri', 3: '3 kare ileri', '-1': '1 kare geri', cep: 'cebe gir', h3: 'hızlı dönüş, 3 kare ileri', 'h-3': 'hızlı dönüş, 3 kare geri' })[n];
// ---- operasyon
function varis(b, k) {
  const d = b.d, s = d.s[k], y = s.yer, t = tip(d, y); if (['komuta', 'kart', 'cephane'].includes(t) && !d.ilk[y]) { d.ilk[y] = 1; if (t === 'komuta') ver(b, k, { cp: 1 }); else if (t === 'cephane') ver(b, k, { mu: 2 }); else cek(b, k); } if (t === 'fener') { s.bedTar = Math.max(1, s.bedTar); } if (t === 'liman' && (y === 1) === !(k % 2)) ver(b, k, { can: 1 });
  const q = d.sam.find((x) => x.y === y && !dost(x.kim, k)); if (q) { d.sam = d.sam.filter((x) => x !== q); yp(b, k, `${b.ad(q.kim)} oyuncusunun ${y}. karedeki şamandırasını ezdi`, 'ybsambat'); }
  if (t === 'ada') { const A = d.ada; if (A.kim < 0 || d.s[A.kim].elendi) { Object.assign(A, { kim: k, tur: 0 }); yp(b, k, 'Merkez Hava Adası\'nı ele geçirdi', 'ybada'); ver(b, k, { xp: 3 }); } else if (!dost(A.kim, k)) { hasar(b, k, A.tah ? 4 : 2, { neden: 'ada garnizonundan ateş yedi' }); } }
}
function hareket(b) {
  const d = b.d, C = canli(d), kal = {}, bas = {}, dur = {};
  for (const k of C) {
    const s = d.s[k], f = s.f, g = s.em.git, abis = s.h === 'abis'; bas[k] = s.yer; let n = g === 'cep' ? 0 : typeof g === 'string' ? +g.slice(1) : g; if (g !== 'cep' && s.cep >= 0 && s.h === 'korsan' && n > 0) n++; if (f.geri) n = -2; else if (g !== 'cep' && !f.kilitli) { if (n > 0 && tip(d, s.yer) === 'sicak') n++; if (n > 1 && tip(d, s.yer) === 'ters') n--; if (f.ek) n = Math.max(0, n) + f.ek; }
    C.forEach((i) => { if (!dost(i, k) && (d.s[i].f.yavas || []).includes(k) && n > 0) n--; }); if (n > 1 && olay(d, 0) && !abis && !bagisik(s)) n = 1; kal[k] = n;
    if (g === 'cep' && !f.geri && s.cep < 0) { s.cep = cepNo(d, s.yer); if (d.cep[s.cep].kapali) s.cep = -1; } else if (n) s.cep = -1;
  }
  for (let a = 0; a < 12 && C.some((k) => kal[k]); a++) {
    const git = {}; C.forEach((k) => { const y = d.s[k].yer + yon(k) * Math.sign(kal[k]); git[k] = kal[k] && y >= 1 && y <= d.N ? y : d.s[k].yer; if (git[k] === d.s[k].yer) kal[k] = 0; });
    for (const i of C) for (const j of C) {
      if (i >= j || dost(i, j) || d.s[i].cep >= 0 || d.s[j].cep >= 0 || (!kal[i] && !kal[j])) continue; const p = d.s[i].yer, q = d.s[j].yer; if (!(git[i] === git[j] || (git[i] === q && git[j] === p))) continue; const ayri = git[i] === git[j]; kal[i] = kal[j] = 0; const sabit = [git[i] === p, git[j] === q]; git[i] = p; git[j] = q; if (!acik(b, 'borda')) { dur.b = 1; continue; }
      b.yaz(`Borda çarpışması: ${b.ad(i)} ile ${b.ad(j)}.`, 'ybborda'); const z = (x, y) => (d.s[x].h === 'zirhli' ? 1 : d.s[y].h === 'zirhli' ? 3 : 2); hasar(b, i, z(i, j), { neden: 'gövdesiyle çarptı' }); hasar(b, j, z(j, i), { neden: 'gövdesiyle çarptı' }); const iy = p < q || (p === q && !(i % 2)) ? -1 : 1; if (!ayri || sabit[0]) { d.s[i].yer = sinir(d, p + iy); git[i] = d.s[i].yer; } if (!ayri || sabit[1]) { d.s[j].yer = sinir(d, q - iy); git[j] = d.s[j].yer; }
    }
    for (const k of C) {
      if (!kal[k]) continue; const s = d.s[k], y = git[k], e = d.engel[y]; kal[k] -= Math.sign(kal[k]);
      if (e && e.t === 'enkaz') { e.bil = [...new Set([...e.bil, ...C.filter((i) => dost(i, k))])]; yp(b, k, `${y}. karede batık enkaza takıldı`, 'ybenkaz'); kal[k] = 0; continue; } if (e && e.t === 'bariyer' && !(e.kim >= 0 && dost(e.kim, k))) { delete d.engel[y]; hasar(b, k, 2, { neden: `${y}. karede çelik bariyeri kırdı`, ses: 'ybbariyerkir' }); kal[k] = 0; continue; }
      const m = d.mayin.find((x) => x.y === y && !(x.kim >= 0 && dost(x.kim, k))); if (m) { d.mayin = d.mayin.filter((x) => x !== m); const kim = m.kim; if (kim >= 0) d.s[kim].say.mayin++; hasar(b, k, kim >= 0 && d.s[kim].h === 'abis' ? 4 : 2, { neden: `${y}. karede ${kim >= 0 ? `${b.ad(kim)} oyuncusundan kalan ` : ''}mayına bastı`, ses: 'ybmayin' }); kal[k] = 0; continue; }
      s.yer = y; if (e && e.t === 'sis' && s.h !== 'abis' && !bagisik(s)) { e.bil.push(k); kal[k] = 0; dur[k] = 'sis'; } varis(b, k);
    }
  }
  for (const k of C) { const s = d.s[k]; if (s.cep >= 0 && s.em.git === 'cep') { yp(b, k, `${s.yer}. karedeki cebe girdi`, 'ybcep'); cepOdul(b, k, d.cep[s.cep]); } else if (s.yer !== bas[k]) yp(b, k, `${s.yer}. kareye geldi: ${ad(d, s.yer)}`, 'ybyol'); else yp(b, k, `${s.yer}. karede kaldı`, undefined, undefined, 'diger'); if (dur[k]) yp(b, k, 'siste yavaşladı'); if (olay(d, 2) && (s.yer - bas[k]) * yon(k) >= 2) ver(b, k, { cp: 2 }); }
  if (dur.b) b.yaz('Gemiler burun buruna durdu.');
}
function it(b, t, n, neden) { const d = b.d, s = d.s[t]; if (s.elendi) return; if (s.cep >= 0) return yp(b, t, 'cepte olduğu için itilmedi', 'ybkalkan'); const o = s.yer; s.yer = sinir(d, s.yer - yon(t) * n); if (s.yer !== o) yp(b, t, `${neden} yüzünden geri itildi, ${s.yer}. karede`, 'ybitme'); }
function saldiri(b) {
  const d = b.d, C = canli(d), L = [], sam = {}, dev = {}, yem = {}, jam = {};
  for (const k of C) {
    const s = d.s[k], f = s.f, E = s.em, iki = s.h === 'sam' || f.samIki ? 2 : 1, n = E.sav.filter((x) => x === 'sam').length + (s.cifte ? 1 : 0); sam[k] = { normal: n * iki, hazir: s.hazir ? iki : 0, ek: (n || s.hazir) && tip(d, s.yer) === 'savas' ? 1 : 0 }; dev[k] = E.sav.filter((x) => x === 'devriye').length * (olay(d, 4) ? 2 : 1); yem[k] = olay(d, 3) ? 0 : (E.sav.includes('yem') ? 1 : 0) + (f.yem || 0) + (s.h === 'siber' ? 1 : 0); jam[k] = !olay(d, 3) && E.sav.includes('jammer') && !C.some((i) => d.s[i].f.karart === k);
    E.sal.forEach((a, i) => L.push({ ...a, k, i })); if (f.eskort && E.sal.some((a) => a.t === 'bomba')) L.push({ ...E.sal.find((a) => a.t === 'bomba'), t: 'avci', k, i: -1, bd: null }); if (f.salvo) L.push({ t: 'fuze', ...f.salvo, k, i: 9, bd: null }); if (f.suru !== undefined) for (let i = 0; i < 3; i++) L.push({ t: 'iha', h: f.suru, k, i: 10 + i, bd: null, her: 1 });
  }
  L.sort((x, y) => (y.t === 'avci') - (x.t === 'avci') || x.i - y.i || x.k - y.k); const samVar = Object.fromEntries(C.map((k) => [k, sam[k].normal + sam[k].hazir > 0]));
  for (let q = 0; q < L.length; q++) {
    const a = L[q], s = d.s[a.k], f = s.f, X = SALDIRI[a.t], u = X[5], N = kucuk(X[0]), hy = a.h !== undefined ? d.s[a.h].yer : a.y, m = Math.abs(s.yer - hy); if (s.can <= 0 && a.gec) continue;
    const yok = a.h !== undefined ? d.s[a.h].elendi : a.y === d.orta ? d.ada.kim < 0 || dost(d.ada.kim, a.k) : !(kuresel(d).some((c) => c.y === a.y) || d.sam.some((c) => c.y === a.y && !dost(c.kim, a.k)));
    if (yok || (!a.her && m > menzil(b, a.k, a.t))) { if (a.bd) { s.kredi += a.bd[0]; s.mu = Math.min(muTavan(s), s.mu + a.bd[1]); } yp(b, a.k, `${N} yollayamadı, ${yok ? 'hedef artık yok' : `hedef ${m} kare uzakta, menzili ${menzil(b, a.k, a.t)}`}`, 'ybsil', undefined, 'diger'); continue; }
    yp(b, a.k, `${N} yolladı, hedef ${hedefAd(b, a)}`, bitis('ybat', a.t), undefined, true); if (a.t === 'iha' && f.yedek) s.kredi++;
    let n = X[4]; if (a.t === 'fuze' && s.h === 'fuze') n = 6; if (a.t === 'iha' && s.h === 'iha') n = 4; if (s.h === 'sam' && (a.t === 'fuze' || a.t === 'bomba')) n--; if (u && iklim(b) === 0) n++; if (seviye(s, 'silah') > 2) n++; if (s.zeplin) n += 2; if (f.intikam && s.can < 15) n += 2; if (a.t === 'hayalet' && f.golge) n += 2;
    if (a.h === undefined) { // ada, konvoy, zeplin, şamandıra
      if (a.y === d.orta) { const A = d.ada, o = A.kim; if (A.sam && ['bomba', 'fuze'].includes(a.t)) { A.sam = 0; yp(b, o, `adadaki bataryayla ${b.ad(a.k)} oyuncusundan gelen saldırıyı durdurdu: ${N}`, 'ybsamvur'); continue; } A.can -= n; if (A.can > 0) yp(b, a.k, `${N} ile adaya ${n} hasar verdi, adada kalan can ${A.can}`, 'ybhasar'); else { Object.assign(A, { kim: a.k, can: 8, tam: +b.ayar.ada || 12, sam: 0, tah: 0, tur: 0 }); yp(b, a.k, 'Merkez Hava Adası\'nı ele geçirdi', 'ybada'); ver(b, a.k, { xp: 3 }); } continue; }
      const c = kuresel(d).find((x) => x.y === a.y); if (c) { c.can -= n; const A = c.t === 'konvoy' ? 'ikmal konvoyuna' : 'zırhlı zepline'; if (c.can > 0) yp(b, a.k, `${N} ile ${A} ${n} hasar verdi, kalan can ${c.can}`, 'ybhasar'); else { yp(b, a.k, `${N} ile ${A} son darbeyi vurdu`, no_('yq', c.t === 'konvoy' ? 1 : 2)); kureselAl(b, a.k, c, s.h === 'korsan'); } continue; }
      const z = d.sam.find((x) => x.y === a.y); z.can -= n; if (z.can <= 0) { d.sam = d.sam.filter((x) => x !== z); yp(b, a.k, `${N} ile ${b.ad(z.kim)} oyuncusunun ${z.y}. karedeki şamandırasını batırdı`, 'ybsambat'); } else yp(b, a.k, `${N} ile ${z.y}. karedeki şamandıraya ${n} hasar verdi, kalan can ${z.can}`, 'ybhasar'); continue;
    }
    const t = a.h, T = d.s[t], F = T.f, del = f.baskin, dus = (ne, ses, xp = 1) => { yp(b, t, `${ne} ${b.ad(a.k)} oyuncusundan gelen saldırıyı durdurdu: ${N}`, ses); if (xp) { T.say.dusur++; ver(b, t, { xp: 1 }, undefined, true); if (u && F.sarap) hasar(b, a.k, 2, { kim: t, neden: 'şarapnel' }); if (f.dalga && !a.dalga && m <= Math.max(6, menzil(b, a.k, 'iha'))) { f.dalga = 0; L.push({ t: 'iha', h: t, k: a.k, i: 20, bd: null, dalga: 1 }); yp(b, a.k, 'ikinci dalgayı kaldırdı', 'ybatiha'); } } };
    if (F.kubbe) { dus('demir kubbeyle', 'ybkubbe', 0); continue; }
    if (a.t === 'fuze' && jam[t] && !f.sessiz && !f.baslik) { dus('karıştırıcıyla', 'ybjam', 0); continue; } if (a.t === 'iha' && jam[t] && F.asiri) { dus('karıştırıcıyla', 'ybjam', 0); continue; } if ((a.t === 'fuze' || a.t === 'avci') && yem[t]) { yem[t]--; if (a.t === 'fuze') T.say.blof++; dus('sahte yemle', 'ybyem', 0); continue; }
    if (u && dev[t] && !del && !(f.termal && a.t !== 'avci' && f.termal--)) { dev[t]--; dus('devriye avcısıyla', 'ybdusur'); continue; }
    if (['fuze', 'bomba', 'iha'].includes(a.t) && !del && !(a.t === 'iha' && f.otonom)) { const S = sam[t]; if ((S.normal || S.hazir || S.ek) && !(olay(d, 0) && b.r() < 0.5)) { if (S.normal) S.normal--; else if (S.ek) S.ek--; else { S.hazir--; T.hazir = 0; } if (a.t !== 'iha') { dus('hava bataryasıyla', 'ybsamvur'); continue; } T.say.dusur++; ver(b, t, { xp: 1 }, undefined, true); n = s.h === 'iha' ? 2 : 1; a.par = 1; } }
    if (!a.par) { if (m <= 6) n++; if (f.cepBas && T.cep >= 0) n += 3; if (a.t === 'fuze' && ((m >= 12 && tip(d, T.yer) === 'siper') || (m >= 10 && olay(d, 7)))) n -= 2; if (u && F.yildirim) n -= 2; } if (F.dalis && ['bomba', 'avci'].includes(a.t)) n = 0; if (a.t === 'iha' && T.h === 'sam') n--; if (T.h === 'zirhli' && m <= 6) n--; if (a.t === 'fuze' && T.h === 'hayalet' && !T.termal) { T.termal = 1; n = Math.ceil(n / 2); }
    n = Math.max(0, n); const delik = f.kilit && ['fuze', 'bomba'].includes(a.t); if (delik) f.kilit = 0; const v = hasar(b, t, n, { kim: a.k, neden: a.par ? `vurulan ${N}` : N, delik, ses: n ? bitis('ybvur', a.t) : undefined }); if (v) { ver(b, a.k, { xp: 1 }, undefined, true); if (m <= 4) s.say.yakin++; if (a.t === 'hayalet' && samVar[t]) s.say.sizma++; }
    if (v && a.t === 'fuze' && f.baslik) { f.baslik = 0; const r = b.sec(MOD); T.sus[r] = 3; yp(b, t, `bir modülü sustu: ${MODUL[r][0]}`, 'ybkor', `Bir modülün sustu: ${MODUL[r][0]}`); }
  }
}
function operasyon(b) {
  const d = b.d, C = canli(d); d.gizli = false; d.asama = 'op'; b.yaz('Planlar kilitlendi, operasyon başladı.', 'ybop');
  for (const k of C) { const s = d.s[k]; s.acikla.forEach(([m, ses]) => C.concat(d.s.map((_, i) => i).filter((i) => d.s[i].elendi)).forEach((i) => { if (i !== k) b.ozel(i, `${b.ad(k)} ${m}.`, ses); })); if (s.iz) d.s.forEach((_, i) => { if (!dost(i, k)) b.ozel(i, `${b.ad(k)} sulara gizli bir şey bıraktı.`, 'ybmayinkoy'); }); s.acikla = []; s.iz = 0; s.sonEm = liste([...s.em.sal.map((a) => kucuk(SALDIRI[a.t][0])), ...s.em.sav.map((a) => kucuk(SAVUNMA[a][0]))]); }
  hareket(b); for (const k of C) for (const [t, n, ne] of d.s[k].f.it || []) it(b, t, n, ne);
  if (olay(d, 1)) { const l = [...C].filter((i) => d.s[i].cep < 0).sort((x, y) => Math.abs(d.s[x].yer - d.orta) - Math.abs(d.s[y].yer - d.orta)); if (l.length && (l.length < 2 || Math.abs(d.s[l[0]].yer - d.orta) !== Math.abs(d.s[l[1]].yer - d.orta))) it(b, l[0], 1, 'ters akıntı'); }
  for (const k of C) { const f = d.s[k].f; if (f.kanca !== undefined && mes(d, k, f.kanca) <= 8) { const E = d.s[f.kanca].em; if (E.sav.length) { const [x] = E.sav.splice(b.tam(E.sav.length), 1); d.s[k].em.sav.push(x); yp(b, k, `${b.ad(f.kanca)} oyuncusundan bir savunma çaldı: ${kucuk(SAVUNMA[x][0])}`, 'ybkanca'); } else yp(b, k, `${b.ad(f.kanca)} oyuncusunda çalacak savunma bulamadı`); } if (f.sil !== undefined) { d.s[f.sil].em.sav = []; Object.assign(d.s[f.sil], { hazir: 0, cifte: 0 }); d.s[f.sil].f.yem = 0; } }
  d.jam = C.filter((k) => d.s[k].em.sav.includes('jammer'));
  saldiri(b);
  for (const k of C) { const s = d.s[k], f = s.f; for (const [t, n, r, ne, g, ulti] of f.vur || []) { if (d.s[t].f.kubbe && !g && !ulti) yp(b, t, `demir kubbeyle ${b.ad(k)} oyuncusundan gelen saldırıyı durdurdu: ${ne}`, 'ybkubbe'); else if (mes(d, k, t) <= r) hasar(b, t, n, { kim: k, neden: ne, gercek: g }); else yp(b, k, `${ne} ile vuramadı, hedef ${mes(d, k, t)} kare uzakta`, 'ybsil'); }
    if (f.emp !== undefined) d.s[f.emp].emp = 2; if (f.kor) d.s[f.kor[0]].kor = Math.max(d.s[f.kor[0]].kor, f.kor[1] + 1); if (f.sizinti !== undefined) d.s[f.sizinti].sizinti = 1; if (f.karart !== undefined) { d.s[f.karart].kor = Math.max(d.s[f.karart].kor, 2); d.s[f.karart].kartKilit = 1; }
    if (f.yagma !== undefined) { const T = d.s[f.yagma], m = Math.min(3, T.mu); T.mu -= m; T.kredi -= 3; s.kredi += 3; s.mu = Math.min(muTavan(s), s.mu + m); yp(b, k, `${b.ad(f.yagma)} oyuncusundan 3 komuta ve ${m} mühimmat çaldı`, 'ybkanca'); if (T.el.length) { const [c] = T.el.splice(b.tam(T.el.length), 1); b.ozel(f.yagma, `${KART[c][0]} kartını çaldırdın.`); kartVer(b, k, [c]); } }
    if (s.dron && s.dron.n) { s.dron.n--; const t = d.s[s.dron.h].elendi ? rakip(d, k)[0] : s.dron.h; if (t !== undefined) hasar(b, t, 2, { kim: k, neden: 'otonom dron', ses: 'ybvuriha' }); } }
  const A = d.ada; if (A.kim >= 0 && d.s[A.kim].can > 0) { A.tur++; d.s[A.kim].say.ada++; const t = rakip(d, A.kim).sort((x, y) => Math.abs(d.s[x].yer - d.orta) - Math.abs(d.s[y].yer - d.orta))[0]; if (t !== undefined) hasar(b, t, 1, { kim: A.kim, neden: 'ada bataryaları', ses: 'ybadaates' }); }
  for (const k of C) { const s = d.s[k]; if (tip(d, s.yer) === 'firtina' && s.cep < 0 && b.r() < 0.5) { const n = b.r() < 0.5 ? 1 : -1; s.yer = sinir(d, s.yer + yon(k) * n); yp(b, k, `fırtına geçidinde savruldu, ${s.yer}. karede`, 'ybitme'); } if (s.can > 0) ver(b, k, { xp: 1 }, undefined, true); }
  gorevBak(b); if (bittiMi(b)) return; const oy = d.s.map((s) => (s.elendi ? 'elendi' : `${s.can} can`)); b.ara('tur', oy); d.turNo++; turBasi(b);
}
const bosSay = () => ({ mayin: 0, cep: 0, ada: 0, dusur: 0, sizma: 0, blof: 0, konvoy: 0, yakin: 0 });
const gorevSay = (d, k) => { const s = d.s[k], y = s.say; return [y.mayin, y.cep, y.ada, y.dusur, y.sizma, y.blof, MOD.filter((m) => s.mod[m] > 1).length, y.konvoy, y.yakin, samandira(d, k)][s.gorev - 1]; };
function gorevBak(b) {
  const d = b.d; for (const k of canli(d)) { const s = d.s[k]; if (!s.gorev || s.can <= 0 || gorevSay(d, k) < GOREV[s.gorev - 1][3]) continue; const i = s.gorev - 1; s.gorev = 0; s.biten.push(i); yp(b, k, `görevini tamamladı: ${GOREV[i][0]}`, 'ybgorevson'); const v = (x) => ver(b, k, x);
    [() => v({ cp: 4, xp: 2 }), () => modulSor(b, k), () => v({ can: 5, mu: 3 }), () => { v({ xp: 3 }); cek(b, k); }, () => v({ cp: 3, mu: 2 }), () => { v({ cp: 4 }); cek(b, k); }, () => { const t = rakip(d, k).sort((x, y) => mes(d, k, x) - mes(d, k, y))[0]; if (t !== undefined) hasar(b, t, 4, { kim: k, neden: 'tam donanım füzesi' }); }, () => v({ xp: 4, can: 4 }), () => v({ mu: 4 }), () => v({ can: 5, cp: 3 })][i](); gorevSor(b, k, 1); }
}
function gorevSor(b, k, n) { const s = b.d.s[k], l = b.karistir(GOREV.map((_, i) => i).filter((i) => !s.biten.includes(i) && !(i === 7 && !acik(b, 'kuresel')) && !(i === 6 && MOD.filter((m) => s.mod[m] > 1).length > 1))).slice(0, n); if (!l.length) return; if (n === 1) { s.gorev = l[0] + 1; s.say = bosSay(); b.ozel(k, `Yeni görevin: ${GOREV[l[0]][0]}. ${GOREV[l[0]][1]}.`, 'ybgorev'); } else s.soru.push({ t: 'gorev', l }); }
function bittiMi(b) {
  const d = b.d; for (const k of canli(d)) if (d.s[k].can <= 0) { d.s[k].elendi = true; yp(b, k, 'gemisini yitirdi', 'ybbat', 'Gemini yitirdin'); const o = canli(d).find((i) => dost(i, k)); if (o !== undefined && d.s[k].mu) { const m = d.s[k].mu; d.s[k].mu = 0; ver(b, o, { mu: m }); } d.mayin = d.mayin.filter((m) => m.kim !== k); d.sam = d.sam.filter((m) => m.kim !== k); if (d.ada.kim === k) d.ada.kim = o === undefined ? -1 : o; }
  const y = [0, 1].map((t) => canli(d).some((i) => i % 2 === t)), son = +b.ayar.sinir || 40; if (y[0] && y[1] && d.turNo < son) return false; if (y[0] && y[1]) b.yaz(`${son}. tur bitti, gemilerin durumuna bakılıyor.`);
  const p = d.s.map((s) => Math.max(0, s.can)), top = (t, f) => d.s.reduce((a, s, i) => a + (i % 2 === t ? f(s, i) : 0), 0), g = [0, 1].map((t) => (y[t] ? 1e6 : 0) + top(t, (s) => Math.max(0, s.can)) * 1000 + (y[t] && d.ada.kim >= 0 && d.ada.kim % 2 === t ? 500 : 0) + (y[t] ? Math.min(499, top(t, (s) => s.vurdu)) : 0));
  d.asama = 'son'; b.bitir(p, { birim: 'can', takim: b.n > 2, guc: p.map((_, i) => g[i % 2]) }); return true;
}
function turBasi(b) {
  const d = b.d, C = canli(d); d.gizli = false; d.olay = -1; const i0 = d.sonIklim; if (d.turNo % 3 === 1) d.zorIklim = -1; const ik = iklim(b);
  if (d.turNo > 1) b.yaz(`${d.turNo}. tur.`, 'ybtur'); if (ik >= 0 && ik !== i0) b.yaz(`İklim: ${IKLIM[ik][0]}, ${IKLIM[ik][1]}.`, no_('yk', ik)); d.sonIklim = ik;
  d.cep.forEach((c) => { if (!c.kapali && ((c.t === 'konvoy' && d.turNo === 5) || (c.t === 'zeplin' && d.turNo === 9))) { C.forEach((k) => c.bil.push(k)); b.yaz(`${c.y}. karedeki cepte ${CEP[c.t][0]} belirdi, ${c.can} can.`, no_('yq', c.t === 'konvoy' ? 1 : 2)); } });
  if (ik === 2) d.mayin.forEach((m) => { const y = m.y + (b.r() < 0.5 ? 1 : -1); if (y > 1 && y < d.N && !['ada', 'cep'].includes(tip(d, y)) && !d.s.some((s) => s.yer === y)) m.y = y; });
  harita(d).forEach((q, y) => { if (q && q[1] === 'mayinli' && b.r() < 0.3 && !d.mayin.some((m) => m.y === y) && !d.s.some((s) => s.yer === y)) d.mayin.push({ y, kim: -1, bil: [] }); });
  if (d.turNo > 1 && b.r() < 0.45) { const o = b.tam(OLAY.length); d.olay = o; b.yaz(`Yol olayı: ${OLAY[o][0]}, ${OLAY[o][1]}.`, no_('yo', o)); if (o === 6) C.forEach((k) => { d.s[k].mu = Math.min(muTavan(d.s[k]), d.s[k].mu + 2); }); if (o === 8) { const l = [...C].sort((x, y) => d.s[x].can - d.s[y].can); if (l.length < 2 || d.s[l[0]].can !== d.s[l[1]].can) ver(b, l[0], { can: 3 }); } if (o === 9) { const y = 11 + b.tam(5); if (!['cep'].includes(tip(d, y)) && !d.s.some((s) => s.yer === y)) d.mayin.push({ y, kim: -1, bil: [] }); } }
  d.gizli = true;
  for (const k of C) {
    const s = d.s[k], ilk = d.turNo === 1, bnk = s.sizinti ? 0 : Math.min(2, s.cp), gel = Math.min(10, KOMUTAN[s.h].cp + d.turNo - 1); ['kor', 'emp', 'sancak', 'cifte', 'zeplin'].forEach((x) => { if (s[x] && !ilk) s[x]--; }); MOD.forEach((m) => { if (s.sus[m] && !--s.sus[m]) delete s.sus[m]; });
    s.f = {}; s.kart = s.kartKilit; s.kartKilit = 0; if (!ilk) { s.cp = Math.max(0, gel + bnk + s.kredi - (s.sizinti ? 2 : 0)); s.mu = Math.max(s.mu, Math.min(muTavan(s), s.mu + 3 + (s.h === 'fuze' ? 1 : 0))); } s.kredi = 0; s.sizinti = 0; const ek = { cp: 0, mu: 0 };
    if (d.ada.kim === k) { if (s.h !== 'korsan') { ek.cp += 2; ek.mu++; } if (s.h === 'amiral') s.can = Math.min(s.tam, s.can + 1); } if (s.konvoy) { s.konvoy--; ek.cp += 3; ek.mu += 2; } if (s.h === 'iklim' && ik === 2) ek.cp++; d.sam.forEach((q) => { if (q.kim === k) { if (s.mu + ek.mu < 4) ek.mu++; else ek.cp++; } }); s.cp += ek.cp; s.mu = Math.max(s.mu, Math.min(muTavan(s), s.mu + ek.mu));
    s.em = { git: 1, bd: 0, sal: [], sav: [] }; if (!ilk) cek(b, k); if (seviye(s, 'radar') > 1 && !ilk) { if (d.turNo % 2) s.bedTar = Math.max(1, s.bedTar); if (!s.kor) sessizGor(b, k); } if (d.turNo > 1 && acik(b, 'sos') && b.r() < 0.18) s.soru.push({ t: 'sos', i: b.tam(SOS.length) }); if (s.kart) b.ozel(k, 'Kartların bu tur kilitli.', 'ybkor'); if (s.kor && !ilk) b.ozel(k, 'Radarın bu tur çalışmıyor.', 'ybkor');
  }
  d.goz = d.s.map((s) => ({ yer: s.yer, cep: s.cep, can: s.can, klk: s.klk, cp: s.cp, mu: s.mu, sv: s.sv, el: [...s.el], son: s.sonEm })); d.asama = 'plan'; d.kilit = []; d.bas = (d.turNo - 1) % b.n; ilerle(b);
}
// Radar 2. seviye: tur başında önündeki yolu kendiliğinden görür, yalnız yeni bir şey varsa söyler
function sessizGor(b, k) { const d = b.d, y = onum(d, k, 5), yeni = y.some((q) => (d.engel[q] && !d.engel[q].bil.includes(k)) || d.mayin.some((m) => m.y === q && !m.gizli && m.kim !== k && !(m.kim >= 0 && dost(m.kim, k)) && !m.bil.includes(k))) || (!d.jam.some((i) => !dost(i, k)) && cepler(d).some((c) => !c.bil.includes(k) && Math.abs(c.y - d.s[k].yer) <= 8)); if (yeni) gor(b, k, 5, 1); }
function ilerle(b) {
  const d = b.d; if (d.asama === 'plan') { for (let i = 0; i < b.n; i++) { const k = (d.bas + i) % b.n; if (!d.s[k].elendi && !d.kilit.includes(k)) { d.sira = k; const s = d.s[k]; ayikla(b, k); if (s.el.length > EL && !s.soru.some((q) => q.t === 'at')) s.soru.push({ t: 'at' }); return; } } canli(d).forEach((k) => { if (d.s[k].f.isik) rakip(d, k).forEach((i) => { d.s[i].f.gozcu = 1; }); }); d.gozcu = canli(d).filter((k) => d.s[k].f.gozcu && !d.s[k].f.kilitli && !d.s[k].kor); d.asama = 'gozcu'; }
  if (d.asama === 'gozcu') { if (d.gozcu.length) { d.sira = d.gozcu[0]; return; } operasyon(b); }
}
const gozcuYol = (b, k) => [{ k: 'kal' }, ...hazirlik(b, k).filter((h) => h.k === 'git')];
function gozSoz(b, k) {
  const d = b.d; return rakip(d, k).map((i) => { const s = d.s[i], E = s.em, sahte = s.h === 'siber' && !s.sahteGitti; return `${b.ad(i)}: ${s.h === 'abis' ? 'hareketi gizli' : gitAd(E.git)}, ${sahte ? 'savunması hava savunma bataryası' : E.sav.length ? `savunması ${E.sav.map((x) => kucuk(SAVUNMA[x][0])).join(', ')}` : 'savunması yok'}`; }).join('. ');
}
// ---- kuruluş
function komutanAl(b, k, h) { const X = KOMUTAN[h], e = +b.ayar.can || 0, bol = b.ayar.kaynak === 'bol' ? 3 : 0; Object.assign(b.d.s[k], { h, can: X.can + e, tam: X.can + e, mod: { ...X.mod }, cp: X.cp + bol, mu: X.mu + bol, el: [X.im[0]], hazir: h === 'sam' ? 1 : 0, bedMayin: h === 'abis' ? 1 : 0 }); yp(b, k, `komutanını seçti: ${X.ad}`, no_('yg', Object.keys(KOMUTAN).indexOf(h)), `Komutanın: ${X.ad}`); }
const secilir = (d) => Object.keys(KOMUTAN).filter((h) => !d.yasak.includes(h));
function kurulus(b) {
  const d = b.d; if (d.asama === 'yasak') { if (d.yasak.length < b.n) { d.sira = d.yasak.length; return; } d.asama = 'komutan'; }
  for (let k = 0; k < b.n; k++) if (!d.s[k].h) { d.sira = k; return; }
  d.s.forEach((_, k) => { d.gizli = true; cek(b, k, 2); gorevSor(b, k, 2); d.gizli = false; }); turBasi(b);
}

const A = (id, a, v = 'acik') => ({ id, ad: a, v, secenekler: [['acik', 'Açık'], ['kapali', 'Kapalı']] });
export default {
  id: 'bogaz', ad: 'Yılan Boğazı', surum: 21, tur: 'kart', ipucuYok: true, enAz: 2, enCok: 4, sayilar: [2, 4], kisi: 2, sure: '25 dakika',
  ozet: 'Uçak geminle dar boğazda rakibe doğru ilerle. Planını gizlice kur, operasyonda saldırılar ve savunmalar birlikte çözülsün.',
  kurallar: [
    'Gemiler 35 karelik yolun iki ucundan birbirine doğru yürür. Rakibin gemisini batıran kazanır. Tur sınırı dolarsa canı çok olan, eşitse adayı tutan kazanır.',
    'Tur iki evredir. Önce herkes planını gizlice kurar: hareket, en çok iki saldırı, en çok iki savunma, kartlar ve yükseltmeler. Herkes kilitleyince operasyon başlar: önce gemiler ilerler, sonra saldırılar uçar.',
    'Komuta puanı her işin bedelidir. Her tur yenilenir ve her tur 1 artar, en çok 10 olur. Kalanın 2 puanı sonraki tura geçer. Mühimmat her tur 3 artar, en çok 12 olur.',
    'Bir kare ilerlemek ücretsizdir. İki kare ileri ya da bir kare geri gitmek 1 komutadır. Bir şey seçmezsen 1 kare ilerlersin.',
    ...Object.keys(SALDIRI).map((t) => `${SALDIRI[t][0]}: ${SALDIRI[t][1]} komuta, ${SALDIRI[t][2]} mühimmat, menzili ${SALDIRI[t][3]}, hasarı ${SALDIRI[t][4]}. ${SALSOZ[t]}.`), ...Object.keys(SAVUNMA).map((t) => `${SAVUNMA[t][0]}: ${SAVUNMA[t][1]} komuta, ${SAVUNMA[t][2]} mühimmat. ${SAVUNMA[t][3]}.`),
    'Savunma yalnız kurulduğu turun operasyonunda durur. 6 kare ve daha yakından her saldırı 1 fazla vurur. Menzil dışında kalan saldırı kalkmaz, bedeli geri gelir.',
    'Ortadaki Merkez Hava Adası\'na ilk varan onu ele geçirir: her tur 2 komuta, 1 mühimmat alır ve rakibe 1 hasar verir. Adayı saldırıyla canını bitirerek alırsın, yeni sahibinde 8 canla başlar. Sahibi adayı onarabilir, batarya kurabilir, tahkim edebilir.',
    `Altı yan cebin içi her oyunda karışıktır. Cep karesindeyken ücretsiz girersin, içindekini ilk giren alır. ${Object.values(CEP).map((c) => `${c[0]}: ${c[1]}`).join('. ')}.`,
    'Konvoy 5., zeplin 9. turda bir cepte belirir. Cebe girerek ya da uzaktan vurarak alınır.',
    'Mayın, bariyer ve şamandıra 2 komutadır, dronunun uçtuğu yere bırakılır. Mayına basan 2 hasar alır, geri itilir. Bariyer durdurur ve 2 hasar verir. Batık enkaz 1 komutaya temizlenmeden geçilmez, sis o tur durdurur. Şamandıra her tur 1 komuta ya da mühimmat getirir.',
    ...Object.keys(MODUL).map((m) => `${MODUL[m][0]}: 2. seviye ${MODBEDEL[m][0][0]} komuta, ${MODUL[m][1]}. 3. seviye ${MODBEDEL[m][1][0]} komuta, ${MODUL[m][2]}.`),
    'İki gemi aynı kareye gelirse borda çarpışması olur: ikisi de 2 hasar alır ve geri seker.', 'Her tur, isabet eden saldırı ve düşürdüğün birim deneyim verir. Seviye 5 deneyimdir. 3. seviyede ikinci imza kartın, 5. seviyede bir prototip, 6. seviyede ultin gelir. Ulti maçta bir kez kullanılır.', 'Herkesin bir gizli görevi vardır, bitince yenisi gelir. Yolda S.O.S. çağrıları ve yol olayları çıkabilir. Elinde en çok 5 kart durur.',
  ],
  cesitler: [...Object.values(KOMUTAN).map((h) => [`Komutan: ${h.ad}`, `${h.gemi}, ${h.can} can, ${h.cp} komuta, ${h.mu} mühimmat. ${h.art}. ${h.zay}. Ulti, ${h.ulti}: ${h.us}.`]), ['İklim', `Üç turda bir değişir. ${IKLIM.map((x) => `${x[0]}: ${x[1]}`).join('. ')}.`], ['Takımlı', 'Dört kişiyle. Birer atlayarak oturanlar takımdır ve aynı uçtan başlar. Arkadaşının mayını ve bariyeri sana işlemez. Gemisi batanın mühimmatı arkadaşına kalır.'], ['Uzun boğaz', '41 kare. Adanın iki yanında üçer açık deniz karesi fazladır.']],
  ayarlar: [
    { id: 'boy', ad: 'Harita', v: '35', secenekler: [['35', '35 kare'], ['41', '41 kare']] }, { id: 'sinir', ad: 'Tur sınırı', v: '16', secenekler: [['12', '12 tur'], ['16', '16 tur'], ['22', '22 tur'], ['0', 'Sınırsız']] }, { id: 'can', ad: 'Gemi canı', v: '0', secenekler: [['-5', '5 eksik'], ['0', 'Komutana göre'], ['10', '10 fazla']] }, { id: 'kaynak', ad: 'Başlangıç kaynağı', v: 'normal', secenekler: [['normal', 'Komutana göre'], ['bol', '3 fazla']] }, { id: 'ada', ad: 'Ada canı', v: '12', secenekler: [['12', '12'], ['16', '16']] },
    { id: 'secim', ad: 'Komutan seçimi', v: 'serbest', secenekler: [['serbest', 'Serbest'], ['yasak', 'Herkes birini yasaklar'], ['ayna', 'Herkese aynı komutan']] }, { id: 'cep', ad: 'Ceplerin içi', v: 'gizli', secenekler: [['gizli', 'Gizli'], ['acik', 'Baştan görünür']] }, A('iklim', 'İklim'), A('kuresel', 'Konvoy ve zeplin'), A('proto', 'Prototip silahlar'), A('sos', 'S.O.S. çağrıları'), A('borda', 'Borda çarpışması'),
  ],
  kur(b) {
    const N = +b.ayar.boy === 41 ? 41 : 35, H = HARITA[N], orta = H.findIndex((q) => q && q[1] === 'ada'), cy = H.map((q, y) => (q && q[1] === 'cep' ? y : 0)).filter(Boolean), ic = Object.fromEntries(cy.map((y) => [y, null])), ort = b.karistir(cy.slice(1, 5)); if (acik(b, 'kuresel')) { ic[ort[0]] = 'konvoy'; ic[ort[1]] = 'zeplin'; } b.karistir(cy.filter((y) => !ic[y])).forEach((y, i) => { ic[y] = ['tanker', 'tersane', 'radar', 'pusu'][i] || null; });
    const hep = b.m.koltuklar.map((_, i) => i), can = +b.ayar.ada || 12; Object.assign(b.d, { N, orta, turNo: 1, asama: b.ayar.secim === 'yasak' ? 'yasak' : 'komutan', yasak: [], engel: {}, mayin: [], sam: [], ilk: {}, jam: [], kilit: [], gozcu: [], goz: [], olay: -1, zorIklim: -1, sonIklim: -1, gizli: false, ada: { kim: -1, can, tam: can, sam: 0, tah: 0, tur: 0 }, cep: cy.map((y) => ({ y, t: ic[y], can: { konvoy: 10, zeplin: 14 }[ic[y]] || 0, kapali: false, bil: b.ayar.cep === 'acik' ? [...hep] : [] })) });
    b.karistir(H.map((q, y) => (q && ['deniz', 'siper', 'savas', 'ruzgar', 'komuta', 'fener', 'pusu', 'kart'].includes(q[1]) && y > 2 && y < N - 1 ? y : 0)).filter(Boolean)).slice(0, 4).forEach((y) => { b.d.engel[y] = { t: b.sec(['enkaz', 'bariyer', 'sis']), kim: -1, bil: [] }; });
    b.d.s = hep.map((k) => ({ h: null, yer: k % 2 ? N : 1, cep: -1, can: 30, tam: 30, klk: 0, cp: 0, mu: 0, sv: 1, xp: 0, mod: { motor: 1, radar: 1, silah: 1 }, sus: {}, el: [], em: { git: 1, bd: 0, sal: [], sav: [] }, f: {}, soru: [], acikla: [], iz: 0, gorev: 0, say: bosSay(), biten: [], kredi: 0, kor: 0, emp: 0, sancak: 0, cifte: 0, zeplin: 0, konvoy: 0, hizli: 0, hazir: 0, bedMayin: 0, bedTar: 0, indirim: 0, kat: 1, ikTur: 1, gozTur: 1, ulti: 0, kart: 0, kartKilit: 0, sizinti: 0, termal: 0, vurdu: 0, dron: null, cepTur: 0, sonEm: '', elendi: false }));
    if (b.ayar.secim === 'ayna') { const h = b.sec(Object.keys(KOMUTAN)); hep.forEach((k) => komutanAl(b, k, h)); } kurulus(b);
  },
  hamleler(d, k, b) { const s = d.s[k]; return d.asama === 'yasak' ? secilir(d).map((x) => ({ k: 'yasak', x })) : d.asama === 'komutan' ? secilir(d).map((x) => ({ k: 'komutan', x })) : d.asama === 'gozcu' ? gozcuYol(b, k) : d.asama === 'plan' ? (s.soru.length ? secenek(b, k) : hazirlik(b, k)) : []; },
  // Bot bütün planını tek hamlede yollar; her adım yine hamle listesinden denetlenir
  dogrula(b, k, h) { return h.k === 'plan' ? (b.d.asama === 'plan' && Array.isArray(h.l) && h.l.length <= 40 ? '' : 'Bu hamle şu anda yapılamaz.') : undefined; },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k];
    if (h.k === 'yasak') { d.yasak.push(h.x); yp(b, k, `bir komutanı yasakladı: ${KOMUTAN[h.x].ad}`, 'ybsil'); return kurulus(b); } if (h.k === 'komutan') { komutanAl(b, k, h.x); return kurulus(b); }
    if (d.asama === 'gozcu') { d.gozcu.shift(); if (h.k === 'git') planYap(b, k, h); rakip(d, k).forEach((i) => { if (d.s[i].h === 'siber') d.s[i].sahteGitti = 1; }); return ilerle(b); }
    if (h.k === 'plan') { for (const x of h.l) { if (x.k === 'kilitle' || !this.hamleler(d, k, b).some((y) => esit(x, y))) continue; if (s.soru.length) cevap(b, k, x); else planYap(b, k, x); if (s.el.length > EL && !s.soru.some((q) => q.t === 'at')) s.soru.push({ t: 'at' }); } while (s.soru.length) cevap(b, k, secenek(b, k)[0]); d.kilit.push(k); return ilerle(b); }
    if (s.soru.length) cevap(b, k, h); else if (h.k === 'kilitle') { d.kilit.push(k); if (d.kilit.length < canli(d).length) b.ozel(k, 'Planın kilitlendi, rakip bekleniyor.', 'ybkilit'); } else planYap(b, k, h); ilerle(b);
  },
  bot(b, k, z) { return bot(this, b, k, z); },
  gorunum(b, k) { return gorunum(this, b, k); },
};
const esit = (x, y) => { const a = Object.keys(x), c = Object.keys(y); return a.length === c.length && a.every((i) => x[i] === y[i]); };

// ---- bilgisayar: gizli bilgiyi bilmeden rastgele planlar kurar, kopya masada operasyonu dener, en iyisini seçer
const AGIR = { git: 3, sal: 7, sav: 4, kart: 4, ulti: 9, mayin: 0.7, bariyer: 0.3, samandira: 0.8, tara: 0.5, zirh: 1.2, modul: 3, temizle: 5, enkaz: 3, batarya: 3, ada: 1.5, iklim: 0.7, gozet: 0.5, sil: 0 };
function gizle(b, k) { // rakibin planı, eli ve görülmeyenler kopyadan silinir
  const d = b.d; d.mayin = d.mayin.filter((m) => m.kim === k || m.bil.includes(k) || (m.kim >= 0 && dost(m.kim, k))); Object.keys(d.engel).forEach((y) => { const e = d.engel[y]; if (!e.bil.includes(k) && e.kim !== k) delete d.engel[y]; }); const g = d.cep.filter((c) => !c.kapali && !c.bil.includes(k) && !dolu(d, { ...c, t: ['konvoy', 'zeplin'].includes(c.t) ? c.t : null })), t = b.karistir(g.map((c) => c.t)); g.forEach((c, i) => { c.t = t[i]; });
  d.s.forEach((s, i) => { if (i === k) return; const e = dost(i, k); Object.assign(s, { em: { git: 1, bd: 0, sal: [], sav: [] }, f: {}, acikla: [], iz: 0, soru: [], el: e ? s.el : s.el.map(() => 'y6'), cp: d.goz[i].cp, mu: d.goz[i].mu, can: d.goz[i].can, klk: d.goz[i].klk }); });
}
function rastgele(b, k, n, z) {
  const d = b.d, s = d.s[k], l = []; for (let i = 0; i < n; i++) {
    const h = s.soru.length ? secenek(b, k) : hazirlik(b, k).slice(0, -1); if (!h.length) break; let x; if (s.soru.length) x = b.sec(h); else {
      const g = {}; h.forEach((y) => { const a = y.k + (y.c || y.t || y.m || y.o || ''); (g[a] = g[a] || []).push(y); }); const A = Object.keys(g), w = A.map((a) => { const y = g[a][0]; let u = AGIR[y.k]; if (y.k === 'sal') { g[a] = g[a].filter((q) => uzak(d, k, q) <= menzil(b, k, q.t) + 2); u = g[a].length ? u : 0; } if (y.k === 'sav' && !rakip(d, k).some((i2) => uzak(d, k, { h: i2 }) <= 34)) u = 0; if (y.k === 'git' && l.some((q) => q.k === 'git')) u = 0; return u; }), T = w.reduce((p, q) => p + q, 0); if (T <= 0 || b.r() < 0.08) break; let r = b.r() * T, j = 0; while (r > w[j] && j < A.length - 1) { r -= w[j]; j++; } x = b.sec(g[A[j]]); }
    l.push(x); if (s.soru.length) cevap(b, k, x); else planYap(b, k, x); if (s.el.length > EL && !s.soru.some((q) => q.t === 'at')) s.soru.push({ t: 'at' });
  } return l;
}
function deger(b, k) {
  const d = b.d, kal = Math.max(0.15, 1 - d.turNo / (+b.ayar.sinir || 30)), bir = (i) => { const s = d.s[i], c = Math.max(0, s.can); if (!c) return -60; const y = Math.abs(s.yer - d.orta); return c * 1.3 - (c < 10 ? (10 - c) * 1.5 : 0) + s.klk * 0.7 + Math.min(4, s.cp) * 0.15 + Math.min(2, s.cp) * 0.5 + s.kredi * 0.7 + Math.min(s.mu, 9) * 0.45 + MOD.reduce((a, m) => a + (s.mod[m] - 1) * 7 * kal, 0) + s.xp * 0.45 + Math.min(4, s.el.length) * 0.9 + s.hazir * 2 + s.bedTar * 0.3 + (d.ada.kim === i ? 9 * kal + 2 : 0) - (d.ada.kim >= 0 && dost(d.ada.kim, i) ? 0 : y * 0.8) + samandira(d, i) * 4 * kal + mayinlar(d, i) * 0.8 + s.konvoy * 3 + s.zeplin * 2 + (s.dron ? s.dron.n * 1.5 : 0) - s.kor * 0.6 - (s.emp ? 2 : 0) - Object.keys(s.sus).length * 2 + (s.ulti ? 0 : s.sv > 5 ? 5 : 0); };
  return d.s.reduce((a, s, i) => a + (dost(i, k) ? (i === k ? 1 : 0.5) : -1.05) * bir(i), 0);
}
function bot(O, b, k, z) {
  const d = b.d; if (d.asama === 'gozcu') return { k: 'kal' }; if (d.asama !== 'plan') return b.sec(O.hamleler(d, k, b));
  const tohum = Math.floor(b.r() * 1e9), T = [6, 26, 60][z], S = [1, 1, 2][z]; let en = -1e9, iyi = [];
  for (let i = 0; i < T; i++) {
    const y = kopyaMasa(b, tohum + i * 7919); y.d.gizli = true; gizle(y, k); const l = rastgele(y, k, 14, z), don = JSON.stringify(y.d); let v = 0;
    for (let j = 0; j < S; j++) { const q = kopyaMasa(y, tohum + j * 104729 + 13); if (j) q.d = JSON.parse(don); for (const r of canli(q.d)) if (r !== k) rastgele(q, r, 4, z); q.d.kilit = canli(q.d); deneOp(q); v += deger(q, k); } v = v / S + b.r() * [9, 3, 0.3][z]; if (v > en) { en = v; iyi = l; }
  } return { k: 'plan', l: iyi };
}
// Operasyonun yeni tura geçmeden denenmesi
function deneOp(b) { const d = b.d, t = d.turNo; b.ara = () => { throw d; }; try { operasyon(b); } catch (e) { if (e !== d) throw e; } d.turNo = t; }

// ---- ekran
function gorunum(O, b, k) {
  const d = b.d, s = d.s[k], benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? O.hamleler(d, k, b) : [], ey = [], bol = [], secimde = ['yasak', 'komutan'].includes(d.asama), H = KOMUTAN[s.h], soru = d.asama === 'plan' && s.soru[0], hazir = benim && d.asama === 'plan' && !soru, S = secimde ? null : (i) => (i === k || b.m.durum === 'bitti' || d.asama === 'son' || !d.goz[i] ? d.s[i] : d.goz[i]);
  const R = secimde ? [] : rakip(d, k), yk = [...R].sort((x, y) => uzak(d, k, { h: x }) - uzak(d, k, { h: y }))[0], kac = benim && hazir, bd = (c, m) => liste([c ? `${c} komuta` : !m && 'ücretsiz', m && `${m} mühimmat`]), sec = (a, og, no) => bol.push({ ad: a, no: no || 'soru', tur: 'liste', el: true, ogeler: og }), radar3 = !secimde && seviye(s, 'radar') > 2 && !s.kor;
  const hedefSoz = (h) => (h.h !== undefined ? `${b.ad(h.h)}, ${uzak(d, k, h)} kare` : h.y === d.orta ? `Hava adası, ${d.ada.can} can, ${uzak(d, k, h)} kare` : d.sam.some((q) => q.y === h.y) ? `${b.ad(d.sam.find((q) => q.y === h.y).kim)}, ${h.y}. karedeki şamandıra, ${uzak(d, k, h)} kare` : `${CEP[d.cep[cepNo(d, h.y)].t][0]}, ${d.cep[cepNo(d, h.y)].can} can, ${uzak(d, k, h)} kare`);
  const yol = (h) => (h.h !== undefined ? hedefSoz(h) : h.y !== undefined ? `${h.o ? `${h.o === 'mayin' ? 'İki mayın' : 'Bariyer'}, ` : ''}${h.y}, ${ad(d, h.y)}` : 'Oyna'), oge = (id, e, deger, o, sr) => { const cok = o.length > 1 || (o[0] && Object.keys(o[0]).some((x) => 'hyn'.includes(x))); return { id, e: `${benim && !o.length ? 'Oynanmaz, ' : ''}${e}`, deger, h: o.length && !cok ? o[0] : undefined, secenek: cok ? o.map((h) => ({ e: yol(h), h })) : undefined, soru: sr || e }; };
  const ozet = (i) => { const q = S(i); return liste([`${q.yer}. kare`, q.cep >= 0 && 'cepte', `${q.can} can`, q.klk && `${q.klk} kalkan`]); }, emir = (i) => { const E = d.s[i].em; return liste([gitAd(E.git), ...E.sal.map((a) => kucuk(SALDIRI[a.t][0])), ...E.sav.map((a) => kucuk(SAVUNMA[a][0]))]); };
  const kareE = (y) => { const g = canli(d).filter((i) => S(i).yer === y), c = cepNo(d, y), e = d.engel[y], bil = (x) => x.bil.includes(k) || x.kim === k || (x.kim >= 0 && dost(x.kim, k)), bu = d.sam.find((q) => q.y === y), M = d.mayin.filter((m) => m.y === y && bil(m)); return { id: y, e: `${y}, ${ad(d, y)}`, deger: liste([g.length && `burada ${g.map((i) => (i === k ? 'sen' : b.ad(i))).join(', ')}`, y === d.orta && adaSoz(), c >= 0 && cepSoz(d.cep[c]), e && bil(e) && ENGEL[e.t] + (e.kim === k ? ', senin' : ''), M.some((m) => m.kim === k) && 'gizli mayının', M.some((m) => m.kim !== k) && 'mayın', bu && `${bu.kim === k ? 'şamandıran' : `${b.ad(bu.kim)}, şamandıra`}, ${bu.can} can`, harita(d)[y][2]]) }; };
  const adaSoz = () => liste([d.ada.kim < 0 ? 'sahipsiz' : d.ada.kim === k ? 'senin' : `sahibi ${b.ad(d.ada.kim)}`, `${d.ada.can} can`, d.ada.sam && dost(d.ada.kim, k) && 'bataryalı', d.ada.tah && 'tahkimli']), cepSoz = (c) => (c.kapali ? 'cebi açıldı, boş' : c.bil.includes(k) ? `cepte ${cepAd(d, c)}${dolu(d, c) && c.can ? `, ${c.can} can` : ''}` : 'cebin içi bilinmiyor');
  const kaynak = liste([`${s.can} can`, s.klk && `${s.klk} kalkan`, `${s.cp} komuta`, `${s.mu} mühimmat`]); let durum = s.elendi ? 'Gemin battı, oyunu izliyorsun' : s.h && !secimde ? `${s.yer}. kare${s.cep >= 0 ? ', cepte' : ''}, ${kaynak}. ${yk === undefined ? '' : `${b.ad(yk)} ${uzak(d, k, { h: yk })} kare uzakta`}` : '', kisa;
  if (secimde) durum = d.asama === 'yasak' ? (benim ? 'Yasaklayacağın komutanı seç' : `${b.ad(d.sira)} bir komutan yasaklıyor`) : benim ? 'Komutanını seç' : `${b.ad(d.sira)} komutanını seçiyor`; else if (benim && soru) durum = soru.t === 'gorev' ? 'Gizli görevini seç' : soru.t === 'at' ? `Elinde ${s.el.length} kart var, ${s.el.length - EL} tanesini at` : soru.t === 'modul' ? 'Ücretsiz yükselteceğin modülü seç' : `Yardım çağrısı: ${SOS[soru.i][0]}`; else if (benim && d.asama === 'gozcu') durum = `${gozSoz(b, k)}. Senin hareketin: ${gitAd(s.em.git)}`; else if (!s.elendi && !benim && d.sira >= 0 && d.kilit.includes(k)) durum = `Planın kilitli: ${emir(k)}. ${b.ad(d.sira)} planını kuruyor`; kisa = durum;
  if (secimde) { if (benim) sec('Komutanlar', l.map((h) => { const x = KOMUTAN[h.x]; return { id: h.x, e: x.ad, deger: `${x.gemi}, ${x.can} can, ${x.cp} komuta, ${x.mu} mühimmat. ${x.art}. ${x.zay}. Ulti, ${x.ulti}: ${x.us}`, h }; })); } else {
    const rk = (i) => (i < 0 ? 0 : i === k ? 1 : dost(i, k) ? 2 : 3), bil = (x) => x.bil.includes(k) || x.kim === k || (x.kim >= 0 && dost(x.kim, k));
    if (benim && soru) { if (soru.t === 'gorev') sec('Görevler', l.map((h) => ({ id: h.i, e: GOREV[h.i][0], deger: `${GOREV[h.i][1]}. Ödülü: ${GOREV[h.i][2]}`, h }))); else if (soru.t === 'sos') sec('Karar', l.map((h) => ({ id: h.o, e: SOS[soru.i][h.o + 1][0], deger: buyuk(SOS[soru.i][h.o + 1][1]), h }))); else if (soru.t === 'modul') sec('Modüller', l.map((h) => ({ id: h.m, e: `${MODUL[h.m][0]}, ${s.mod[h.m] + 1}. seviye`, deger: buyuk(MODUL[h.m][s.mod[h.m]]), h }))); } else if (benim && d.asama === 'gozcu') sec('Hareketin', l.map((h) => (h.k === 'kal' ? { id: 'kal', e: 'Planım kalsın', h } : { id: `n${h.n}`, e: buyuk(gitAd(h.n)), deger: bd(gitBedel(b, k, h.n)), h })));
    bol.push({ ad: 'Boğaz', tur: 'bogaz', ters: k % 2 === 1, kareler: harita(d).slice(1).map((q) => q[1]), gemiler: canli(d).map((i) => ({ y: S(i).yer, r: rk(i), c: S(i).cep >= 0 ? 1 : 0 })), ada: rk(d.ada.kim), cepler: d.cep.map((c) => (c.kapali ? 0 : c.bil.includes(k) && dolu(d, c) ? 2 : 1)), engeller: Object.keys(d.engel).filter((y) => bil(d.engel[y])).map((y) => [+y, d.engel[y].t]), mayinlar: [...new Set(d.mayin.filter(bil).map((m) => m.y))].map((y) => [y, d.mayin.some((m) => m.y === y && m.kim === k) ? 1 : 3]), samlar: d.sam.map((q) => [q.y, rk(q.kim)]), iklim: iklim(b) });
    if (!s.elendi) {
      const elVar = !(benim && soru && soru.t !== 'at') && !(benim && d.asama === 'gozcu'), say = {}, at = benim && soru; s.el.forEach((c) => { say[c] = (say[c] || 0) + 1; }); const yz = (o) => o.map((h) => h);
      if (elVar) bol.push({ ad: `Elin, ${s.el.length} kart`, no: 'el', tur: 'liste', el: true, bos: 'Elinde kart yok', ogeler: Object.keys(say).map((c) => { const o = l.filter((h) => h.c === c), e = `${KART[c][0]}, ${KART[c][2]} komuta${say[c] > 1 ? `, ${say[c]} tane` : ''}`, g = `${KTUR[KART[c][1]]}. ${KART[c][4]}${KART[c][3] ? `. ${KART[c][3]} mühimmat` : ''}`; return at ? { id: c, e, deger: g, h: o[0] } : oge(c, e, g, yz(o), KART[c][0]); }) });
      {
        const gt = l.filter((h) => h.k === 'git'), hr = [{ id: 'g*', e: `Seçili, ${gitAd(s.em.git)}`, deger: s.em.bd ? `${s.em.bd} komuta` : undefined }, ...(kac ? gt.map((h) => ({ id: `g${h.n}`, e: buyuk(gitAd(h.n)), deger: bd(gitBedel(b, k, h.n)), h })) : [])];
        [['temizle', 'Önündeki enkazı temizle', bd(1)], ['enkaz', 'Enkaz alanını topla', '1 komuta, 2 mühimmat verir']].forEach(([a, e, g]) => { const h = kac && l.find((x) => x.k === a); if (h) hr.push({ id: a, e, deger: g, h }); }); bol.push({ ad: 'Hareket', no: 'hareket', tur: 'liste', el: true, ogeler: hr });
        const sl = []; {
          s.em.sal.forEach((a, i) => sl.push({ id: `a${i}`, e: `Seçili, ${kucuk(SALDIRI[a.t][0])}`, deger: `Hedef ${a.h === undefined && !hedefler(d, k).some((q) => q.y === a.y) ? `${a.y}. kare` : hedefSoz(a)}${kac ? '. Dokununca geri alınır' : ''}`, h: kac ? { k: 'sil', a: 'sal', i } : undefined })); s.em.sav.forEach((a, i) => sl.push({ id: `v${i}`, e: `Seçili, ${kucuk(SAVUNMA[a][0])}`, deger: kac ? 'Dokununca geri alınır' : SAVUNMA[a][3], h: kac ? { k: 'sil', a: 'sav', i } : undefined }));
          Object.keys(SALDIRI).forEach((t) => { if ((t === 'bomba' && s.h === 'iha') || (t === 'hayalet' && s.h === 'iklim')) return; const o = l.filter((h) => h.k === 'sal' && h.t === t), r = menzil(b, k, t); sl.push({ id: t, e: `${o.length ? '' : 'Oynanmaz, '}${o.length ? SALDIRI[t][0] : kucuk(SALDIRI[t][0])}`, deger: `${bd(...salBedel(b, k, t))}, menzili ${r}. ${SALSOZ[t]}`, secenek: o.length ? o.map((h) => ({ e: `${hedefSoz(h)}${uzak(d, k, h) > r ? ', menzil dışında' : ''}`, h })) : undefined, soru: SALDIRI[t][0] }); });
          Object.keys(SAVUNMA).forEach((t) => { const h = l.find((x) => x.k === 'sav' && x.t === t); sl.push({ id: t, e: `${h ? '' : 'Oynanmaz, '}${h ? SAVUNMA[t][0] : kucuk(SAVUNMA[t][0])}`, deger: `${bd(...savBedel(s, t))}. ${SAVUNMA[t][3]}`, h }); }); const u = l.filter((h) => h.k === 'ulti'); if (u.length) sl.unshift(oge('ulti', `Ulti, ${H.ulti}`, H.us, u, H.ulti)); bol.push({ ad: 'Saldırı ve savunma', no: 'silah', tur: 'liste', el: true, ogeler: sl });
        }
        const gm = []; {
          MOD.forEach((m) => { const v = s.mod[m], h = l.find((x) => x.k === 'modul' && x.m === m), sn = v >= tavan(s, m); gm.push({ id: m, e: sn || !h ? `${MODUL[m][0]}, ${v}. seviye` : `${MODUL[m][0]} yükselt, ${v + 1}. seviye`, deger: sn ? 'En üst seviye' : `${bd(...modBedel(b, k, m))}. ${buyuk(MODUL[m][v])}`, h }); });
          [['mayin', 'Mayın bırak', `${mayinlar(d, k)} mayının var, en çok 3`], ['bariyer', 'Çelik bariyer bırak', 'Çarpanı durdurur, 2 hasar verir'], ['samandira', 'Şamandıra kur', 'Her tur 1 komuta ya da mühimmat getirir']].forEach(([a, e, g]) => { const o = l.filter((h) => h.k === a); if (o.length) gm.push({ id: a, e, deger: `${bd(dronBedel(d, s, a))}. ${g}`, secenek: o.map((h) => ({ e: yol(h), h })), soru: e }); });
          [['tara', 'Tarama yap', `${s.bedTar ? 'ücretsiz' : '2 komuta'}. Önündeki 5 kareyi ve en yakın cebi gösterir`], ['zirh', '3 kalkan al', '2 komuta'], ['batarya', 'Hazır batarya kur', '2 komuta. Bir saldırı vurana dek durur'], ['gozet', 'Rakibin planını dinle', '1 komuta']].forEach(([a, e, g]) => { const h = l.find((x) => x.k === a); if (h) gm.push({ id: a, e, deger: g, h }); }); [['onar', 'Adayı onar', '2 komuta, 4 can'], ['sam', 'Adaya batarya kur', '3 komuta, 1 mühimmat. Bir füzeyi ya da bombardımanı durdurur'], ['tah', 'Adayı tahkim et', '4 komuta, 1 mühimmat. 4 can, garnizonu 4 vurur']].forEach(([a, e, g]) => { const h = l.find((x) => x.k === 'ada' && x.o === a); if (h) gm.push({ id: bitis('ada', a), e, deger: g, h }); }); const ik = l.filter((h) => h.k === 'iklim'); if (ik.length) gm.push({ id: 'iklim', e: 'İklimi değiştir', deger: '2 komuta', secenek: ik.map((h) => ({ e: `${IKLIM[h.i][0]}, ${IKLIM[h.i][1]}`, h })), soru: 'İklimi değiştir' });
        }
        if (s.gorev) gm.push({ id: 'gorev', e: `Görevin, ${GOREV[s.gorev - 1][0]}`, deger: `${GOREV[s.gorev - 1][1]}. Şu an ${gorevSay(d, k)}, gereken ${GOREV[s.gorev - 1][3]}. Ödülü: ${GOREV[s.gorev - 1][2]}` }); gm.push({ id: 'seviye', e: `${s.sv}. seviye`, deger: s.sv > 5 ? 'En üst seviye' : `Deneyimin ${Math.floor(s.xp)}, gereken ${SEVIYE * s.sv}` }, { id: 'kom', e: H.ad, deger: `${H.art}. ${H.zay}` }); if (s.sv < 6) gm.push({ id: 'ultib', e: `Ulti, ${H.ulti}`, deger: `6. seviyede açılır. ${H.us}` }); bol.push({ ad: 'Gemin', no: 'gemi', tur: 'liste', el: true, ogeler: gm });
      }
    }
    if (!s.elendi) bol.push({ ad: 'Önündeki kareler', no: 'on', tur: 'liste', ogeler: onum(d, k, 6).map((y) => ({ ...kareE(y), id: `o${y}` })) });
    bol.push({ ad: 'Gemiler', no: 'gemiler', tur: 'liste', ogeler: d.s.map((q, i) => ({ id: i, e: `${i === k ? 'Sen' : b.ad(i)}, ${KOMUTAN[q.h].ad}`, deger: q.elendi ? 'battı' : liste([ozet(i), `${S(i).sv}. seviye`, `${S(i).el.length} kart`, i !== k && !dost(i, k) && `${uzak(d, k, { h: i })} kare uzakta`, i !== k && dost(i, k) && 'takım arkadaşın', i !== k && (dost(i, k) || radar3) && `${S(i).cp} komuta, ${S(i).mu} mühimmat`, i !== k && (dost(i, k) || radar3) && d.goz[i] && d.goz[i].son && `son turda ${d.goz[i].son}`]) })) });
    bol.push({ ad: 'Bütün harita', no: 'harita', tur: 'liste', kapali: true, ogeler: Array.from({ length: d.N }, (_, i) => kareE(k % 2 ? d.N - i : i + 1)) });
    if (benim && (hazir || soru)) ey.push({ e: 'Operasyonu başlat', h: { k: 'kilitle' }, ana: true, }); if (soru) ey.pop();
  }
  const o0 = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])), oi = o0.map((x) => x.ses).lastIndexOf('ybop'), oj = o0.findIndex((x, i) => i > oi && x.ses === 'ybtur'), son = ((oi < 0 ? o0.slice(-6) : o0.slice(oi + 1, oj < 0 ? undefined : oj)).filter((x) => x.sus !== true).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' '));
  return {
    durum, kisa, basa: benim && !hazir ? `${d.asama}${b.m.hamleNo}` : undefined, sahne: secimde || iklim(b) < 1 ? undefined : ['', 'sis', 'firtina', 'sakin'][iklim(b)], eylemler: ey, bolgeler: bol,
    okumalar: secimde || !s.h || s.elendi ? undefined : [['Mesafe ve menzildekiler', `${R.map((i) => `${b.ad(i)} ${uzak(d, k, { h: i })} kare uzakta`).join(', ')}. Menzilin yeten: ${Object.keys(SALDIRI).filter((t) => yk !== undefined && uzak(d, k, { h: yk }) <= menzil(b, k, t)).map((t) => kucuk(SALDIRI[t][0])).join(', ') || 'yok'}. ${cepler(d).length ? `En yakın cep ${[...cepler(d)].sort((x, y) => Math.abs(x.y - s.yer) - Math.abs(y.y - s.yer))[0].y}. kare` : 'Açılmamış cep yok'}.`], ['Gemim ve planım', `${buyuk(kaynak)}. ${s.sv}. seviye. ${s.sv > 5 ? (s.ulti ? 'Ultin kullanıldı' : 'Ultin hazır') : `Deneyimin ${Math.floor(s.xp)}`}. Plan: ${emir(k)}.`], ['Ada ve iklim', `Ada ${adaSoz()}. ${iklim(b) >= 0 ? `${IKLIM[iklim(b)][0]}, ${IKLIM[iklim(b)][1]}` : 'İklim kapalı'}.`], ['Son olaylar', son]],
    oyuncular: d.s.map((q, i) => (!q.h ? 'seçiyor' : secimde ? KOMUTAN[q.h].ad : q.elendi ? 'battı' : ozet(i).replace(/^(\d+\. kare(?:, cepte)?), (.*)$/, '$2, $1'))),
    bilgi: [`${d.turNo}. tur`, iklim(b) >= 0 && IKLIM[iklim(b)][0], d.olay >= 0 && OLAY[d.olay][0]].filter(Boolean).join('. '),
  };
}
