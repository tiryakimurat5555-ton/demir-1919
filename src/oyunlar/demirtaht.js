// Demir Taht: 40 karelik krallık yolu, surlar, kaleler, ordu ve barış. Tasarım Murat'ın şartnamesi (belgeler/DEMIR-TAHT*.md), veriler demirtahtveri.js.
// Şartnamede olmayan tek kural: turda 60, 120, 180 altına üç kart alınabilir (altın birikip işe yaramıyor, oyun bitmiyordu). Şartnamede açık kalan yerlerde alınan kararlar: turda bir sur dikilir (kartlar ayrı); çarpma sura da 5 hasar verir (yoksa kuşatma makinesi olmayan oyuncu bir surun önünde sonsuza dek kalabiliyor); çarpıp hiç gidemeyenin karesi yeniden işlemez;
// surlar ve tuzaklar rakiplerin 2 ile 6 kare önüne kurulur; turda bir bina işi yapılır; arazi garnizonu 4, 6, 10, 14, burç garnizonu 8 candır; başarısız kuşatma garnizonu yıpratır; Başkent ve Zindan'da meydan savaşı olmaz;
// olay zinciri çıkınca o karenin kendi olayı açılmaz; 30. turda en yüksek krallık puanı kazanır; barışta rakip surlar yine durdurur ama kuleler vurmaz; hükümdarlar oyuncular arasında yinelenmez.
// Akış: d.adim (hazir → yuru → kare → meydan → hazir → son) ilerle() ile yürür; oyuncuya sorulacak her şey d.kuyruk'a girer.
import { ASKER, BINA, BOLGE, GELIR, GOREV, HUKUM, KADER, KALE, KARE, KART, KISILIK, KONSEY, KTUR, MEVSIM, SUR, SURSUZ, ZINCIR } from './demirtahtveri';
import { kopyaMasa } from './deneme';

const N = 40, TUR_SINIRI = 30, EL = 6, KARTBED = 60, KALELER = [5, 15, 25, 35], BIRIM = ['p', 'o', 's', 'k'], KAYIP = ['p', 's', 'o', 'k'], DUZ = Object.keys(KART).filter((c) => c[0] === 'k');
const acik = (b, a) => b.ayar[a] !== 'kapali';
const mod_ = (x) => ((x % N) + N) % N, ileri = (a, c) => mod_(c - a), bolge = (y) => Math.floor(y / 10), ad = (y) => KARE[y][0], tip = (y) => KARE[y][1];
const buyuk = (x) => x[0].toLocaleUpperCase('tr') + x.slice(1), kucuk = (x) => x.toLocaleLowerCase('tr');
const hepsi = (d) => d.s.map((_, i) => i), canli = (d) => hepsi(d).filter((i) => !d.s[i].elendi), dost = (d, a, c) => a === c || (d.takimli && a % 2 === c % 2), rakip = (d, k) => canli(d).filter((i) => !dost(d, i, k));
const ordu = (s) => BIRIM.reduce((a, x) => a + s.ord[x], 0), orduTavan = (s) => (s.h === 'duses' ? 20 : 25);
const mevsim = (b) => (acik(b, 'mevsim') ? (((b.d.turNo - 1) / 4) | 0) % 4 : -1);
const yapilar = (d, k, t) => Object.keys(d.y).map(Number).filter((i) => d.y[i].sahip === k && (!t || tip(i) === t)), surlar = (d, k) => Object.keys(d.sur).map(Number).filter((i) => d.sur[i].sahip === k), rakipSur = (d, k) => Object.keys(d.sur).map(Number).filter((i) => !dost(d, d.sur[i].sahip, k));
const garnizon = (d, y) => { const q = d.y[y], t = tip(y); return t === 'kale' ? [10, 16, 24][q.sv - 1] : t === 'burc' ? 8 : [4, 6, 10, 14][q.sv] + (q.sahip >= 0 && d.s[q.sahip].h === 'mimar' ? 3 : 0); };
const taraf = (d, i) => (d.takimli ? i % 2 : i), anahtar = (d, a, c) => [taraf(d, a), taraf(d, c)].sort().join('-'), pakt = (d, a, c) => (!dost(d, a, c) && d.baris[anahtar(d, a, c)]) || null;
const puan = (d, i) => { const s = d.s[i]; return s.elendi ? 0 : Math.round(s.can + s.al / 20 + yapilar(d, i, 'kale').length * 15 + yapilar(d, i).length * 5 + ordu(s)); };
const no_ = (a, i) => a + String(i).padStart(2, '0');
const liste = (l) => l.filter(Boolean).join(', ');

// ---- kaynaklar
const BIRIMAD = { al: 'altın', ts: 'taş', p: 'piyade', o: 'okçu', s: 'süvari', k: 'kuşatma makinesi', mor: 'moral', can: 'can', klk: 'kalkan' }, SIRA = ['al', 'ts', 'can', 'klk', 'p', 'o', 's', 'k', 'mor'];
// Kazanç ve kayıpları işler, tek cümlede duyurur. sus: duyurma
function ver(b, k, x, ses, sus) {
  const s = b.d.s[k], g = {}; if (s.elendi) return g;
  for (const a of SIRA) {
    let n = x[a]; if (!n) continue; let o;
    if (a === 'al' || a === 'ts') { o = s[a]; s[a] = Math.max(0, s[a] + n); g[a] = s[a] - o; } else if (a === 'can') { o = s.can; s.can = Math.min(s.tam, s.can + n); g[a] = s.can - o; } else if (a === 'klk') { o = s.klk; s.klk = Math.max(o, Math.min(HUKUM[s.h].klk, o + n)); g[a] = s.klk - o; }
    else if (a === 'mor') { if (n < 0 && x.konsey && s.h === 'azize') n = Math.ceil(n / 2); o = s.mor; s.mor = Math.max(0, Math.min(100, o + n)); g[a] = s.mor - o; } else { if (n > 0) n = Math.min(n, orduTavan(s) - ordu(s), a === 'k' && s.h === 'azize' ? Math.max(0, 2 - s.ord.k) : 99); o = s.ord[a]; s.ord[a] = Math.max(0, o + n); g[a] = s.ord[a] - o; }
  }
  if (sus) return g; const art = SIRA.filter((a) => g[a] > 0).map((a) => `${g[a]} ${BIRIMAD[a]}`), eks = SIRA.filter((a) => g[a] < 0).map((a) => `${-g[a]} ${BIRIMAD[a]}`);
  if (eks.length) b.yap(k, `${eks.join(', ')} yitirdi`, art.length ? undefined : ses || 'dxkayip'); if (art.length) b.yap(k, `${art.join(', ')} aldı`, ses || 'dxgelir'); return g;
}
function kayip(b, k, n, neden) {
  const s = b.d.s[k], g = {}; for (let i = 0; i < n; i++) { const a = KAYIP.find((x) => s.ord[x] > 0); if (!a) break; s.ord[a]--; g[a] = (g[a] || 0) + 1; }
  const l = BIRIM.filter((a) => g[a]).map((a) => `${g[a]} ${BIRIMAD[a]}`); if (l.length) b.yap(k, `${neden ? `${neden}, ` : ''}${l.join(', ')} yitirdi`, 'dxkayip'); return BIRIM.reduce((a, x) => a + (g[x] || 0), 0);
}
// Borç kuralı: altın yetmezse kalan her 15 altın için bir asker, o da yoksa kaleden 1 can
function ode(b, k, n, kime) {
  const d = b.d, s = d.s[k], v = Math.min(s.al, n); s.al -= v; if (kime !== undefined && v) d.s[kime].al += v; let e = n - v; if (e <= 0) return v;
  let as = 0, cn = 0; while (e > 0) { const a = KAYIP.find((x) => s.ord[x] > 0); if (a) { s.ord[a]--; as++; } else cn++; e -= 15; }
  b.yap(k, `borcuna karşılık ${liste([as && `${as} asker`, cn && `${cn} can`])} yitirdi`, 'dxkayip'); s.can -= cn; if (s.can <= 0) return ele(b, k), v;
  if (KALELER.every((i) => d.y[i].sahip >= 0) && !yapilar(d, k, 'kale').length && !yapilar(d, k, 'arazi').length) { b.yap(k, 'kalesiz, arazisiz ve altınsız kaldı', undefined); ele(b, k); } return v;
}
function ele(b, k) {
  const d = b.d, s = d.s[k]; if (s.elendi) return; Object.assign(s, { elendi: true, can: 0, el: [] }); yapilar(d, k).forEach((i) => Object.assign(d.y[i], { sahip: -1, sv: tip(i) === 'kale' ? 1 : 0, bina: null, g: 0 })); Object.keys(d.y).forEach((i) => { if (d.y[i].sahip < 0) d.y[i].g = garnizon(d, +i); });
  surlar(d, k).forEach((i) => { delete d.sur[i]; }); d.tuzak = d.tuzak.filter((t) => t.kim !== k); d.kuyruk = d.kuyruk.filter((q) => q.k !== k); b.yap(k, 'krallığını yitirdi, elendi', 'dxelendi', 'Krallığın yıkıldı, elendin');
}
// kim: saldıran (morali 80 ve üstüyse 2 fazla vurur), gercek: kalkanı deler
function hasar(b, t, n, { kim, gercek, neden } = {}) {
  const d = b.d, s = d.s[t]; if (s.elendi || n <= 0) return; if (kim !== undefined) { if (d.s[kim].mor >= 80) n += 2; if (kim === d.ak && d.tur.del) gercek = true; }
  if (s.pul) n = Math.ceil(n / 2); if (s.ord.p >= 5 && s.ord.o >= 3) n = Math.max(1, n - 1);
  const m = gercek ? 0 : Math.min(s.klk, n); s.klk -= m; n -= m; s.can -= n; const on = neden ? `${neden}, ` : '';
  if (!n) b.yap(t, `kalkanıyla ${m} hasarı tuttu`, 'dxkalkan', `Kalkanın ${m} hasarı tuttu`); else if (m) b.yap(t, `kalkanıyla ${m} hasarı tuttu, ${n} hasar aldı, ${Math.max(0, s.can)} canı kaldı`, 'dxhasar', `Kalkanın ${m} hasarı tuttu, ${n} hasar aldın, ${Math.max(0, s.can)} canın kaldı`); else b.yap(t, `${on}${n} hasar aldı, ${Math.max(0, s.can)} canı kaldı`, 'dxhasar', buyuk(`${on}${n} hasar aldın, ${Math.max(0, s.can)} canın kaldı`));
  if (s.can <= 0) ele(b, t);
}
// ---- kart
const DESTE = { hepsi: DUZ, saldiri: DUZ.filter((c) => KART[c][1] === 'K'), tuzak: [...DUZ.filter((c) => KART[c][1] === 'K'), 'k6'], guclu: ['k37', 'k12', 'k17'], efsane: DUZ.filter((c) => 'KE'.includes(KART[c][1])) };
function kartVer(b, k, l) { const s = b.d.s[k]; if (s.elendi) return; l.forEach((c) => s.el.push(c)); b.ozel(k, `${l.map((c) => KART[c][0]).join(', ')} geldi.`, 'dxcek'); fazla(b, k); }
const cek = (b, k, n = 1, d = 'hepsi') => kartVer(b, k, Array.from({ length: n }, () => b.sec(DESTE[d])));
function fazla(b, k) { const d = b.d; if (d.s[k].el.length > EL && !d.kuyruk.some((q) => q.t === 'at' && q.k === k)) d.kuyruk.push({ k, t: 'at' }); }
function dusur(b, t) { const s = b.d.s[t]; if (!s.el.length) return null; const [c] = s.el.splice(b.tam(s.el.length), 1); return c; }
const kartBedel = (s, c) => (s.bedKart.includes(c) ? 0 : KART[c][2] * (s.pahali === c ? 2 : 1));
// ---- fiyatlar
const zam = (b, s) => (b.d.zam > 0 ? 1.25 : 1) * (s.indirim ? 0.75 : 1);
const askerBedel = (b, k, a, t) => { const s = b.d.s[k], m = mevsim(b); return Math.round(t * zam(b, s) * (m === 0 && (a === 'p' || a === 'o') ? 0.8 : 1) * (a === 'k' && s.h === 'demir' ? 1.25 : 1) * (s.h === 'amiral' && s.yer >= 1 && s.yer <= 9 ? 1.25 : 1)); };
const surBedel = (b, k, t, y) => { const s = b.d.s[k]; if (s.bedSur) return [0, 0]; const c = (s.h === 'demir' ? 0.75 : s.h === 'kocbasi' ? 1.3 : 1) * (y === 4 ? 0.8 : 1) * (s.h === 'amiral' && y >= 1 && y <= 9 ? 1.25 : 1) * (s.indirim ? 0.75 : 1); return [Math.round(SUR[t][1] * c), Math.round(SUR[t][2] * c)]; };
const binaBedel = (b, k, y, t) => { const q = b.d.y[y], s = b.d.s[k]; return Math.round(BINA[t][q.sv + 1][1] * zam(b, s) * (s.h === 'mimar' ? 0.7 : s.h === 'vezir' ? 1.2 : 1)); };
const kaleBedel = (b, k, y) => { const sv = b.d.y[y].sv, c = (b.d.s[k].h === 'demir' ? 0.75 : 1) * zam(b, b.d.s[k]); return [Math.round([90, 130][sv - 1] * c), Math.round([20, 30][sv - 1] * c)]; };
const deger_ = (d, y) => { const q = d.y[y]; return KARE[y][2] + (tip(y) === 'kale' ? [0, 90, 220][q.sv - 1] : q.bina ? BINA[q.bina].slice(1, q.sv + 1).reduce((a, x) => a + x[1], 0) : 0); };
const tamirBedel = (b, n) => Math.round(n * (mevsim(b) === 3 ? 1.25 : 1));
const vergi = (d, y) => { const q = d.y[y], t = tip(y); let n = t === 'kale' ? KALE[y][1] + [0, 20, 45][q.sv - 1] : t === 'arazi' ? (q.bina === 't' ? [25, 45, 70][q.sv - 1] : y === 39 ? 35 : 0) : 0; if (n && d.s[q.sahip].h === 'gardiyan') n += 15; return n; };
const fidye = (d, k) => { const s = d.s[k]; let n = 60; rakip(d, k).forEach((i) => { const r = d.s[i]; if (r.h === 'gardiyan') n = Math.max(n, 90) + (r.hucre ? 30 : 0); }); return Math.min(120, n * (s.fidye2 ? 2 : 1)); };
// ---- surlar
const surTam = (b, k, t, y) => SUR[t][3] + (b.d.s[k].h === 'demir' ? 2 : 0) + (y === 34 ? 3 : 0) + (mevsim(b) === 3 ? 2 : 0);
const surAd = (q) => (q.yan ? `yanan ${kucuk(SUR[q.t][0])}` : kucuk(SUR[q.t][0]));
const surUygun = (d, y) => !SURSUZ.includes(y) && !d.sur[y] && !d.sur[mod_(y + 1)] && !d.sur[mod_(y - 1)] && !canli(d).some((i) => d.s[i].yer === y);
const surYeri = (d, k) => (surlar(d, k).length >= 3 ? [] : onleri(d, k).filter((y) => surUygun(d, y)));
const onleri = (d, k) => { const l = new Set(); rakip(d, k).forEach((i) => { for (let a = 2; a <= 6; a++) l.add(mod_(d.s[i].yer + a)); }); return [...l]; };
function surDik(b, k, t, y) { const h = surTam(b, k, t, y); b.d.sur[y] = { t, can: h, tam: h, sahip: k, ok: 0, yan: false }; b.yap(k, `${y}. kareye ${SUR[t][0]} dikti`, ['dxsurahsap', 'dxsurtas', 'dxsuryag'][t]); }
function surVur(b, y, n, kim) {
  const d = b.d, q = d.sur[y]; if (!q) return false; q.can -= n; if (q.can > 0) { b.yaz(`${y}. karedeki ${surAd(q)} ${n} hasar aldı, ${q.can} canı kaldı.`, 'dxtas'); return false; }
  delete d.sur[y]; b.yaz(`${y}. karedeki ${surAd(q)} yıkıldı.`, 'dxyik'); if (kim !== undefined && !dost(d, kim, q.sahip)) d.s[kim].say.yik++; return true;
}
const surYik = (b, y, kim) => surVur(b, y, 99, kim);
// ---- barış ve saldırı
const ateskes = (d) => d.ateskes >= d.turNo && d.ateskes > 0;
const saldirilir = (d, k, t) => !ateskes(d) && !d.s[k].engel.includes(t);
const kirar = (d, k, t) => !!pakt(d, k, t) && !(d.tur && d.tur.elci && d.tur.elci.includes(t)) && !d.s[k].elci.includes(t);
const hedefler = (d, k) => rakip(d, k).filter((t) => saldirilir(d, k, t));
function ihanet(b, k, t) {
  const d = b.d, s = d.s[k]; if (!pakt(d, k, t)) return; const ceza = kirar(d, k, t); delete d.baris[anahtar(d, k, t)]; d.barisSon[anahtar(d, k, t)] = d.turNo; if (!ceza) return; s.say.ihanet++;
  if (s.h === 'vezir') { b.yap(k, 'barışı bozdu, 30 altın verdi', 'dxihanet'); ode(b, k, 30, t); return; }
  s.ihanet = 3; const g = ver(b, k, { mor: s.h === 'azize' ? -50 : -25 }, undefined, true); b.yap(k, `barışı bozdu, antlaşma bozucu oldu, ${-(g.mor || 0)} moral ve 60 altın yitirdi`, 'dxihanet'); ode(b, k, 60, t);
}
function yagma(b, k, t, al, ts = 0) { const d = b.d, T = d.s[t]; if (T.koru) return b.yap(t, 'kervanını korudu, yağmalanmadı', 'dxkalkan'); const a = Math.min(T.al, al), c = Math.min(T.ts, ts); T.al -= a; T.ts -= c; d.s[k].al += a; d.s[k].ts += c; b.yap(k, a || c ? `${b.ad(t)} oyuncusundan ${liste([a && `${a} altın`, c && `${c} taş`])} aldı` : `${b.ad(t)} oyuncusunda alacak bir şey bulamadı`, 'dxgelir'); }
function zindan(b, t, kim) { const d = b.d, s = d.s[t]; if (s.elendi) return; s.yer = 10; s.zindan = 1; if (t === d.ak) { d.kalan = 0; } if (kim !== undefined) d.s[kim].say.zindan++; b.yap(t, 'Zindan\'a düştü', 'dxzindan'); }
const sabotajTut = (b, t) => { const s = b.d.s[t]; if (!s.sorus) return false; s.sorus = 0; b.yap(t, 'sabotajı önceden öğrendi ve engelledi', 'dxkalkan'); return true; };
// Bir rakibe yapılan bileşik iş
function is(b, k, t, x) {
  const d = b.d, T = d.s[t]; if (T.elendi) return; if (!x.uysal) ihanet(b, k, t);
  if (x.yik) { const l = surlar(d, t).sort((p, q) => d.sur[q].can - d.sur[p].can); if (l.length) surYik(b, l[0], k); } if (x.v) hasar(b, t, x.v, { kim: k, gercek: x.g }); if (T.elendi) return;
  if (x.zn) { zindan(b, t, k); } if (x.y) yagma(b, k, t, x.y); if (x.gor) gorEl(b, k, t); if (x.hendek) { const l = [1, 2, 3, 4, 5, 6].map((a) => mod_(T.yer + a)).filter((y) => y % 10 && !d.tuzak.some((q) => q.y === y)); if (l.length) { const y = b.sec(l); d.tuzak.push({ y, kim: k }); b.yap(k, 'gizli bir tuzak kurdu', 'dxkuyu', `${y}. kareye gizli hendek kurdun`); } }
  if (x.kop) { const l = b.karistir([...T.el]).slice(0, x.kop); if (l.length) { b.yap(k, `${b.ad(t)} oyuncusunun ${l.length} kartını kopyaladı`, 'dxcek'); kartVer(b, k, l); } } if (x.cal) { const c = dusur(b, t); if (c) { b.yap(k, `${b.ad(t)} oyuncusundan bir kart aldı`, 'dxcek'); kartVer(b, k, [c]); } } if (x.cek) cek(b, k, x.cek);
}
const gorEl = (b, k, t) => b.ozel(k, `${b.ad(t)}: ${b.d.s[t].el.map((c) => KART[c][0]).join(', ') || 'kartı yok'}.`, 'dxcek');
// Rakip birden çoksa kime olduğunu sorar
function hedefSor(b, k, x) { const d = b.d, l = x.uysal ? rakip(d, k) : hedefler(d, k), u = x.kop || x.cal ? l.filter((t) => d.s[t].el.length) : l; if (!u.length) return; if (u.length === 1 || b.deneme) is(b, k, u[0], x); else d.kuyruk.unshift({ k, t: 'hedef', x, l: u }); }
// ---- meydan savaşı
const meydanGuc = (b, k) => { const s = b.d.s[k]; return Math.max(0, s.ord.p + s.ord.o + s.ord.s * (s.mizrak ? 4 : 2) + (s.h === 'amiral' && bolge(s.yer) === 1 ? 2 : 0) - (s.h === 'mimar' ? 2 : 0)); };
function meydan(b) {
  const d = b.d, k = d.ak, s = d.s[k]; if (s.elendi || s.zindan || s.yer === 0 || s.yer === 10 || !d.gitti || ateskes(d)) return;
  for (const t of rakip(d, k).filter((i) => d.s[i].yer === s.yer && !d.s[i].zindan && !pakt(d, k, i))) {
    const x = meydanGuc(b, k), y = meydanGuc(b, t); if (x === y) { b.yaz(`Karşılaşma: ${b.ad(k)} ile ${b.ad(t)}, güçler eşit.`, 'dxmeydan'); continue; }
    const w = x > y ? k : t, l = x > y ? t : k; b.yaz(`Meydan savaşı: ${b.ad(w)} ${Math.max(x, y)}, ${b.ad(l)} ${Math.min(x, y)} güçle. ${b.ad(w)} kazandı.`, 'dxmeydan', { [w]: `Meydan savaşı: sen ${Math.max(x, y)}, ${b.ad(l)} ${Math.min(x, y)} güçle. Kazandın.`, [l]: `Meydan savaşı: ${b.ad(w)} ${Math.max(x, y)}, sen ${Math.min(x, y)} güçle. Yenildin.` });
    kayip(b, l, 2); const n = Math.min(30, d.s[l].al); if (n) { d.s[l].al -= n; d.s[w].al += n; b.yap(w, `${n} altın ganimet aldı`, 'dxgelir'); } if (s.elendi) return;
  }
}
// ---- kuşatma
const kusatGuc = (b, k) => { const d = b.d, s = d.s[k]; return s.ord.k * (s.h === 'kocbasi' ? 4 : 3) + s.ord.p + (s.mor >= 80 ? 2 : 0) + (mevsim(b) === 2 ? 2 : 0) + (s.h === 'amiral' && bolge(s.yer) === 1 ? 2 : 0) + ((d.tur && d.ak === k && d.tur.kus) || 0); };
function al(b, k, y) { const d = b.d, q = d.y[y], o = q.sahip; if (o >= 0) d.s[k].say.ihanet++; Object.assign(q, { sahip: k, sus: 0, calan: -1 }); q.g = garnizon(d, y); return o; }
function kusat(b, k, y, bedava) {
  const d = b.d, q = d.y[y], g = kusatGuc(b, k); if (q.sahip >= 0) ihanet(b, k, q.sahip); q.g -= g;
  if (q.g <= 0) { al(b, k, y); b.yap(k, `${ad(y)} karesini ${g} güçle kuşatıp aldı`, 'dxele'); } else b.yap(k, `${ad(y)} karesini ${g} güçle kuşattı, alamadı, garnizonda ${q.g} can kaldı`, 'dxhasar'); if (!bedava) kayip(b, k, 2);
}
// ---- hareket
function gecis(b, k, son) {
  const d = b.d, s = d.s[k], y = s.yer;
  if (y === 0) { const n = Math.round(100 * (s.h === 'duses' ? 1.3 : 1)); s.say.tur++; if (s.ihanet) s.ihanet--; b.yap(k, 'Başkent\'ten geçti', undefined); ver(b, k, { al: n, ts: 20, p: 2 }, 'dxgelir'); }
  const t = d.tuzak.findIndex((q) => q.y === y && !dost(d, q.kim, k)); if (t >= 0) { const [q] = d.tuzak.splice(t, 1); b.yap(k, `${b.ad(q.kim)} oyuncusunun gizli hendeğine düştü`, 'dxkuyu'); ver(b, k, { al: -30, p: -1 }); }
  const q = d.y[y]; if (!son && q && q.bina === 'o' && q.sv > 1 && !dost(d, q.sahip, k)) kule(b, k, y);
}
function kule(b, k, y) {
  const d = b.d, q = d.y[y]; if (pakt(d, q.sahip, k) || ateskes(d)) return; const n = Math.max(1, [2, 3, 4][q.sv - 1] + (y === 17 ? 1 : 0) - (mevsim(b) === 2 ? 1 : 0)); b.yap(k, `${ad(y)} karesinde ${b.ad(q.sahip)} oyuncusunun okçularına yakalandı`, 'dxisabet'); kayip(b, k, q.sv > 1 ? 2 : 1); hasar(b, k, n);
}
function carp(b, k, y) {
  const d = b.d, s = d.s[k], q = d.sur[y], X = SUR[q.t], tam = s.ord.k >= 2 && s.ord.p >= 4; d.s[q.sahip].say.carp++; b.yap(k, `${y}. karede ${b.ad(q.sahip)} oyuncusunun suruna çarptı: ${surAd(q)}, ${s.yer}. karede kaldı`, ['dxahsap', 'dxtas', 'dxdiken'][q.t], `${y}. karede ${b.ad(q.sahip)} oyuncusunun suruna çarptın: ${surAd(q)}, ${s.yer}. karedesin`);
  const p = Math.min(s.ord.p, X[4] + q.ok); if (p) ver(b, k, { p: -p }); const h = X[5] + (q.yan ? 3 : 0); if (h) hasar(b, k, h); if (s.elendi) return;
  if (surVur(b, y, 5 + (tam ? 4 : 0), k) && tam) { s.yer = y; d.gitti++; b.yap(k, `yıkılan surdan ${y}. kareye girdi`); gecis(b, k, true); }
}
function yuru(b) {
  const d = b.d, k = d.ak, s = d.s[k]; d.adim = 'kare';
  while (d.kalan > 0 && !s.elendi) {
    const y = mod_(s.yer + 1), q = d.sur[y];
    if (q && !dost(d, q.sahip, k)) {
      const ses = s.h === 'ejder' || s.ucus ? 'dg07' : 'da14', uc = (n) => b.yap(k, `${y}. karedeki surun ${n} geçti`, ses);
      if (d.tur.gec) { d.tur.gec--; uc('altından'); } else if (s.ucus) uc('üstünden'); else if (['gul', 'ejder'].includes(s.h) && !s.pas) { s.pas = 4; uc(s.h === 'gul' ? 'altından' : 'üstünden'); } else if (s.tunel) { s.tunel--; uc('altından'); } else { carp(b, k, y); d.kalan = 0; break; }
    }
    s.yer = y; d.kalan--; d.gitti++; gecis(b, k, !d.kalan); if (s.zindan) break;
  }
  if (!s.elendi && d.gitti && !s.zindan) b.yap(k, `${s.yer}. kareye geldi: ${ad(s.yer)}`, 'dxadim', `${s.yer}. kare, ${ad(s.yer)}`);
}
function atla(b, k, n) { const d = b.d, s = d.s[k]; for (let i = 0; i < Math.abs(n); i++) { s.yer = mod_(s.yer + Math.sign(n)); if (n > 0 && s.yer === 0) gecis(b, k, true); } if (k === d.ak) { d.kalan = 0; d.gitti = 1; d.adim = 'kare'; } b.yap(k, `${s.yer}. kareye gitti: ${ad(s.yer)}`, 'dxbirgec', `${s.yer}. kare, ${ad(s.yer)}`); }
// ---- kare etkisi
function kareEtki(b) {
  const d = b.d, k = d.ak, s = d.s[k], sor = (t, x) => d.kuyruk.push({ k, t, ...x }); if (s.elendi || !d.gitti || s.zindan) return;
  if (d.kader === s.yer) { d.kader = -1; kaderAc(b, k); if (s.elendi || s.zindan) return; }
  const y = s.yer, t = tip(y), q = d.y[y]; if (t === 'efsane' && !s.ef.includes(y)) s.ef.push(y); if (y === 34 && !s.camur) { s.camur = 1; b.yap(k, 'bataklığa saplandı, sonraki zarı 2 eksik', 'dxbatak', 'Bataklığa saplandın, sonraki zarın 2 eksik'); }
  if (['konsey', 'kart', 'efsane'].includes(t)) { if (!s.gorev && ['konsey', 'kart'].includes(t)) gorevSor(b, k); if (s.zn < 3 && b.r() < 0.4) return zincir(b, k); }
  if (q) {
    if (q.sahip < 0) { if (s.al >= KARE[y][2] || (t === 'kale' && kusatGuc(b, k) >= q.g)) sor('sahipsiz'); return; }
    if (q.sahip === k) { if (q.bina === 'm') hedefSor(b, k, { v: [3, 5, 8][q.sv - 1], yik: q.sv > 2 }); if (t === 'kale' ? q.sv < 3 && yukVar(b, k, y) : t === 'arazi' && binaYol(b, k, y).length) sor(t === 'kale' ? 'yukselt' : 'bina'); return; }
    if (dost(d, q.sahip, k)) { if (s.al >= 50 || s.ord.p >= 2) sor('destek'); return; }
    if (q.bina === 'o') { kule(b, k, y); if (s.elendi) return; } if (yapiYol(b, k).length > 1 || vergi(d, y)) sor('yapi'); return;
  }
  switch (t) {
    case 'konsey': { let l = KONSEY.map((_, i) => i).filter((i) => i !== 2 || (acik(b, 'baris') && baristaki(b, k).length)); konsey(b, k, b.sec(l)); break; }
    case 'kart': if ((y === 7 || y === 26) && b.r() < 0.5) kaderAc(b, k); else if (y === 16) sor('lonca'); else cek(b, k, 1, y === 36 ? 'tuzak' : 'hepsi'); break;
    case 'cephane': case 'kisla': if (alimYol(b, k).length > 1) sor('alim'); break; case 'sifa': if (s.al >= tamirBedel(b, 25)) sor('sifa'); break;
    case 'efsane': if (y === 9) { if (ejderYol(b, k).length > 1) sor('ejder'); } else if (y === 19 && simyaYol(b, k).length > 1) sor('simya'); break;
    case 'kose': if (y === 10) zindan(b, k); else if (y === 20) { if (!s.gorev) gorevSor(b, k); sor('pazar'); } else if (y === 30 && kapiYol(d, k).length && (s.h === 'amiral' || s.al >= 50)) sor('kapi'); break; default:
  }
}
const kapiYol = (d, k) => KALELER.filter((y) => d.y[y].sahip < 0 || dost(d, d.y[y].sahip, k));
const yukVar = (b, k, y) => { const s = b.d.s[k], [a, t] = kaleBedel(b, k, y); return s.al >= a && s.ts >= t; };
const binaYol = (b, k, y) => { const q = b.d.y[y], s = b.d.s[k]; return q.sv >= 3 || (b.d.tur && b.d.ak === k && b.d.tur.bina) ? [] : (q.bina ? [q.bina] : Object.keys(BINA)).filter((t) => s.al >= binaBedel(b, k, y, t)).map((t) => ({ k: 'bina', y, t })); };
function yapiYol(b, k) { const d = b.d, s = d.s[k], y = s.yer, q = d.y[y], v = vergi(d, y), l = [{ k: 'ode' }]; if (saldirilir(d, k, q.sahip) && ordu(s)) l.push({ k: 'kusat' }); if (q.sv < 3 && s.al >= v + deger_(d, y) * 2) l.push({ k: 'devral' }); return l; }
const ALIM = { 6: [[{ k: 1 }, 45, 0]], 12: [[{ p: 2 }, 20, 0], [{ o: 2 }, 30, 0]], 24: [[{ s: 1 }, 35, 0], [{ p: 2, hiz: 1 }, 30, 0]], 32: [[{ o: 2 }, 25, 0]], 20: [[{ p: 1 }, 12, 0], [{ o: 1 }, 18, 0], [{ s: 1 }, 35, 0], [{ k: 1 }, 45, 15]] };
function alimYol(b, k) {
  const d = b.d, s = d.s[k], l = []; (ALIM[s.yer] || []).forEach(([x, t, c], i) => { const a = BIRIM.find((z) => x[z]), bd = askerBedel(b, k, a, t); if (s.al >= bd && s.ts >= c && ordu(s) + x[a] <= orduTavan(s) && !(a === 'k' && (s.h === 'ejder' || (s.h === 'azize' && s.ord.k >= 2)))) l.push({ k: 'al', i }); }); return [...l, { k: 'hayir' }];
}
function pazarYol(b, k) { const d = b.d, s = d.s[k], l = alimYol(b, k).slice(0, -1); if (s.ts >= 20 && d.tur.takas < 3) l.push({ k: 'takas', o: 'altin' }); if (s.al >= 40 && d.tur.takas < 3) l.push({ k: 'takas', o: 'tas' }); if (s.al >= 20 && !d.tur.yenile) [...new Set(s.el)].filter((c) => c[0] === 'k').forEach((c) => l.push({ k: 'yenile', c })); if (s.gorev && s.al >= 30 && !s.gorevDeg) l.push({ k: 'gorevdeg' }); return [...l, { k: 'hayir' }]; }
function ejderYol(b, k) { const d = b.d, s = d.s[k], bd = s.h === 'ejder' ? [30, 1] : [60, 2], l = []; [['al', s.al >= bd[0]], ['p', s.ord.p >= bd[1]]].forEach(([o, u]) => { if (!u) return; hedefler(d, k).forEach((h) => { l.push({ k: 'ates', o, h }); surlar(d, h).forEach((y) => l.push({ k: 'ates', o, y })); }); }); return [...l, { k: 'hayir' }]; }
function simyaYol(b, k) { const d = b.d, s = d.s[k], bed = s.h === 'simyaci', l = []; if (!bed && s.al < 40) return [{ k: 'hayir' }]; if (s.can < s.tam) l.push({ k: 'tamir' }); surlar(d, k).filter((y) => !d.sur[y].yan).forEach((y) => l.push({ k: 'yan', y })); l.push({ k: 'kart' }); return [...l, { k: 'hayir' }]; }
// ---- görev, konsey, zincir, kader
function gorevSor(b, k) { const d = b.d, l = b.karistir(GOREV.map((_, i) => i).filter((i) => !d.s[k].bitenG.includes(i) && (i !== 4 && i !== 10 || acik(b, 'baris')))).slice(0, 2); if (!l.length || d.kuyruk.some((q) => q.k === k && q.t === 'gorev')) return; if (b.m.koltuklar[k].bot) return gorevAl(b, k, b.sec(l)); d.kuyruk.push({ k, t: 'gorev', l }); }
function gorevAl(b, k, i) { const s = b.d.s[k]; s.gorev = i + 1; Object.assign(s, { say: { carp: 0, yik: 0, zindan: 0, baris: 0, ihanet: 0, tur: 0 }, ef: [] }); b.ozel(k, `Gizli görevin: ${GOREV[i][0]}. ${GOREV[i][1]}.`, 'dxgorev'); }
const gorevSay = (d, k) => { const s = d.s[k], y = s.say; return [y.carp, yapilar(d, k, 'kale').length, yapilar(d, k, 'burc').length, ordu(s), y.baris, y.zindan, y.yik, s.ef.length, s.mor, yapilar(d, k, 'arazi').filter((i) => d.y[i].sv > 1).length, y.ihanet, y.tur][s.gorev - 1]; };
function gorevBak(b) {
  const d = b.d; for (const k of canli(d)) {
    const s = d.s[k]; if (!s.gorev || gorevSay(d, k) < GOREV[s.gorev - 1][3]) continue; const i = s.gorev - 1; s.gorev = 0; s.bitenG.push(i); b.yap(k, `gizli görevini tamamladı: ${GOREV[i][0]}`, 'dxgorevson');
    [() => { ver(b, k, { al: 80 }); surSor(b, k, 1); }, () => ver(b, k, { k: 1, mor: 15 }), () => ver(b, k, { klk: 8, al: 40 }), () => { hedefSor(b, k, { v: 5 }); cek(b, k); }, () => ver(b, k, { al: 110, mor: 20 }), () => ver(b, k, { al: 70, p: 2 }), () => ver(b, k, { k: 2 }), () => cek(b, k, 2, 'efsane'), () => ver(b, k, { can: 6, al: 50 }), () => ver(b, k, { al: 90, ts: 30 }), () => { ver(b, k, { al: 45 }); hedefSor(b, k, { cal: 1, uysal: 1 }); }, () => ver(b, k, { al: 100, o: 3 })][i](); return true;
  } return false;
}
function surSor(b, k, t) { const d = b.d; if (surYeri(d, k).length) d.kuyruk.push({ k, t: 'surkoy', s: t }); else b.ozel(k, 'Şu anda sur dikecek yerin yok.'); }
const baristaki = (b, k) => { const d = b.d; if (!acik(b, 'baris') || d.s[k].ihanet || d.kiskirt.tur >= d.turNo && d.kiskirt.kim !== k) return []; return rakip(d, k).filter((t) => !pakt(d, k, t) && !d.s[t].ihanet && !(d.barisSon[anahtar(d, k, t)] && d.turNo - d.barisSon[anahtar(d, k, t)] < 2)); };
function barisYap(b, k, t, n) { const d = b.d; d.baris[anahtar(d, k, t)] = { son: d.turNo + n }; b.yaz(`Barış yapıldı: ${b.ad(k)} ile ${b.ad(t)}, ${n} tur.`, 'dxbaris'); }
const KBED = { 0: [40], 1: [50], 3: [35], 4: [0, 45], 5: [30], 6: [40], 7: [50], 9: [45], 12: [60] };
function konseyYol(d, k, i) { const s = d.s[k]; return [0, 1].filter((o) => s.al >= ((KBED[i] || [])[o] || 0) && !(i === 12 && o && s.ord.p < 2) && !(i === 4 && !o && s.ord.p < 2) && !(i === 13 && (o ? s.ts < 25 : s.al < 40))).map((o) => ({ k: 'sec', o })); }
function konsey(b, k, i) { const X = KONSEY[i]; b.yaz(`${b.ad(k)} konseyi topladı: ${X[0]}.`, no_('dk', i), { [k]: `Konsey: ${X[0]}.` }); b.d.kuyruk.push({ k, t: 'konsey', i }); }
function konseyIs(b, k, i, o) {
  const d = b.d, s = d.s[k], v = (x) => ver(b, k, { ...x, konsey: 1 }); b.yap(k, `seçti: ${KONSEY[i][o + 1][0]}`, 'dxkonsey', `Seçtin: ${KONSEY[i][o + 1][0]}`);
  switch (i * 2 + o) {
    case 0: v({ al: -40, mor: 20 }); break; case 1: v({ al: 70, mor: -25 }); if (s.mor < 30) kayip(b, k, 2, 'asker firar etti'); break; case 2: v({ al: -50, p: 4, k: 1 }); break; case 3: surSor(b, k, 1); break; case 4: { const t = baristaki(b, k).sort((x, y) => ileri(s.yer, d.s[x].yer) - ileri(s.yer, d.s[y].yer))[0]; if (t !== undefined) barisYap(b, k, t, 2); v({ al: 50 }); break; } case 5: v({ mor: 15 }); cek(b, k, 1, 'saldiri'); break;
    case 6: v({ al: -35, mor: 10, ts: 25 }); break; case 7: s.tasYok = 1; break; case 8: v({ p: -2, al: 90 }); break; case 9: v({ al: -45 }); break; case 10: v({ al: -30 }); s.sorus = 1; break; case 11: cek(b, k); if (b.r() < 0.5) hasar(b, k, 3, { gercek: true, neden: 'söylenti doğruymuş' }); break;
    case 12: v({ al: -40, mor: 25, o: 2 }); break; case 13: { const z = b.tam(6) + 1; b.yap(k, `turnuvada ${z} attı`, 'dxzar'); v({ al: z > 3 ? 100 : -20 }); break; } case 14: v({ al: -50 }); break; case 15: s.bekle = 1; break; case 16: atla(b, k, 4); break; case 17: v({ al: 65 }); break;
    case 18: v({ al: -45, k: 2 }); break; case 19: v({ klk: 5 }); break; case 20: s.araziYok = 1; v({ mor: 20 }); break; case 21: v({ p: -1, al: 40, mor: -10 }); break; case 22: v({ al: 80, mor: 10 }); break; case 23: v({ p: 3 }); cek(b, k); break;
    case 24: v({ al: -60 }); hedefSor(b, k, { v: 4, g: 1 }); break; case 25: v({ p: -2, al: 90, mor: 15 }); break; case 26: v({ al: -40 }); s.yanHak++; break; default: v({ ts: -25, al: 65 });
  }
}
const ZBED = { gul0: [25], kocbasi0: [40], duses0: [50], azize0: [30], ejder0: [45], gardiyan0: [0, 20], gardiyan1: [35], vezir1: [25], mimar0: [30] };
const zincirYol = (d, k) => { const s = d.s[k], l = [0, 1].filter((o) => s.al >= ((ZBED[s.h + s.zn] || [])[o] || 0)).map((o) => ({ k: 'sec', o })); return l.length ? l : [{ k: 'hayir' }]; };
function zincir(b, k) {
  const d = b.d, s = d.s[k], Z = ZINCIR[s.h], hn = Object.keys(HUKUM).indexOf(s.h); if (s.zn < 2) { b.yaz(`${b.ad(k)} için ${Z[0]}: ${Z[s.zn + 1][0]}.`, no_('dz', hn), { [k]: `${Z[0]}: ${Z[s.zn + 1][0]}.` }); d.kuyruk.push({ k, t: 'zincir' }); return; }
  s.zn = 3; b.yap(k, `${Z[0]} hikâyesini bitirdi: ${Z[3][0]}`, no_('de', hn), `${Z[0]} tamam: ${Z[3][0]}, ${Z[3][1]}`); const v = (x) => ver(b, k, x), h = (x) => hedefSor(b, k, x);
  ({ demir: () => { surlar(d, k).forEach((y) => { d.sur[y].can += 4; d.sur[y].tam += 4; }); v({ klk: 6 }); }, gul: () => h({ v: 5, g: 1, cek: 2 }), kocbasi: () => h({ yik: 1, v: 6 }), duses: () => { v({ al: 120 }); s.indirim = 2; }, azize: () => v({ can: 8, mor: 100 }), bora: () => { v({ s: 2 }); s.ikiTur = 2; }, simyaci: () => v({ al: 80, ts: 30, can: 6 }), ejder: () => { h({ v: 7, g: 1 }); s.ucus = 2; }, gardiyan: () => h({ zn: 1, y: 50 }), amiral: () => { h({ y: 65 }); s.kapiHak = 1; }, vezir: () => h({ kop: 2, y: 50 }), mimar: () => { v({ klk: 7 }); s.harika = 1; } })[s.h]();
}
function zincirIs(b, k, o) {
  const d = b.d, s = d.s[k], a = s.zn++, v = (x) => ver(b, k, x), sans = (n) => { const u = b.r() < n; b.yap(k, u ? 'şansı yaver gitti' : 'şansı tutmadı', u ? 'dxsevin' : 'dxuzul'); return u; }, h = (x) => hedefSor(b, k, x); if (o === undefined) return; b.yap(k, `seçti: ${ZINCIR[s.h][a + 1][o + 1][0]}`, undefined, `Seçtin: ${ZINCIR[s.h][a + 1][o + 1][0]}`);
  const L = {
    demir: [() => (sans(0.65) ? v({ ts: 40 }) : v({ p: -1 })), () => v({ ts: 15 }), () => { surlar(d, k).forEach((y) => { d.sur[y].can += 4; d.sur[y].tam += 4; }); }, () => v({ al: 60 })], gul: [() => { v({ al: -25 }); h({ gor: 1, uysal: 1 }); }, () => sans(0.5) && v({ al: 40 }), () => { s.tunel++; }, () => h({ hendek: 1 })],
    kocbasi: [() => v({ al: -40, k: 1 }), () => v({ mor: 10 }), () => { if (sans(0.7)) { s.bedKart.push('k12'); kartVer(b, k, ['k12']); } else hasar(b, k, 2); }, () => {}], duses: [() => { v({ al: -50 }); if (sans(0.7)) v({ al: 110 }); }, () => v({ al: 25 }), () => v({ al: 35, mor: 10 }), () => v({ al: 60, mor: -10 })],
    azize: [() => v({ al: -30, mor: 20 }), () => v({ mor: 10 }), () => sans(0.75) && v({ can: 5 }), () => v({ p: 2 })], bora: [() => (sans(0.65) ? v({ s: 2 }) : v({ al: -20 })), () => v({ mor: 10 }), () => atla(b, k, 3), () => v({ mor: 15 })],
    simyaci: [() => v({ al: sans(0.6) ? 60 : -20 }), () => v({ ts: 15 }), () => { s.yanHak++; }, () => v({ klk: 5 })], ejder: [() => v({ al: -45, mor: 15 }), () => { v({ al: 75 }); s.zn = 3; }, () => (sans(0.7) ? h({ yik: 1 }) : v({ al: -25 })), () => v({ klk: 4 })],
    gardiyan: [() => (sans(0.7) ? v({ al: 50 }) : v({ p: -2 })), () => v({ al: -20 }), () => { v({ al: -35 }); s.hucre = 1; }, () => v({ ts: 20 })], amiral: [() => (sans(0.65) ? v({ al: 80 }) : v({ p: -1 })), () => v({ al: 15 }), () => (sans(0.5) ? v({ o: 2, al: 40 }) : v({ p: -2 })), () => cek(b, k)],
    vezir: [() => (sans(0.7) ? h({ cal: 1 }) : v({ mor: -15 })), () => v({ al: 30 }), () => { v({ al: -25 }); d.kiskirt = { tur: d.turNo + 2, kim: k }; }, () => v({ al: 50 })], mimar: [() => v({ al: -30, ts: 45 }), () => v({ al: 55 }), () => surSor(b, k, 1), () => v({ al: 40 })],
  }; L[s.h][a * 2 + o]();
}
function kaderAc(b, k) {
  const d = b.d, s = d.s[k], i = b.tam(KADER.length), v = (x) => ver(b, k, x); b.yaz(`${b.ad(k)} Mühürlü Kader açtı: ${KADER[i][0]}, ${KADER[i][1]}.`, no_('dm', i), { [k]: `Mühürlü Kader: ${KADER[i][0]}, ${KADER[i][1]}.` });
  [() => v({ al: 120, ts: 25 }), () => cek(b, k, 1, 'guclu'), () => v({ p: 3, o: 2 }), () => v({ can: 5, klk: 5 }), () => v({ k: 1, mor: 15 }), () => { s.ciftHiz = 1; }, () => surSor(b, k, 1), () => { const t = rakip(d, k).sort((x, y) => d.s[y].al - d.s[x].al)[0]; if (t !== undefined) yagma(b, k, t, 55); },
    () => { if (s.ord.p) v({ p: -2 }); else hasar(b, k, 2, { gercek: true }); }, () => v({ al: -50 }), () => zindan(b, k), () => v({ mor: -20, o: -1 }), () => Object.keys(d.sur).forEach((y) => surVur(b, +y, 3)), () => { canli(d).forEach((t) => ver(b, t, { al: 40 }, undefined, true)); d.zam = 2; }, () => { canli(d).forEach((t) => ver(b, t, { al: 20 }, undefined, true)); d.ateskes = d.turNo + 1; }][i]();
}
// ---- tur akışı
function gelirTopla(b, k) {
  const d = b.d, s = d.s[k], m = mevsim(b), x = { al: 0, ts: 0, p: 0, o: 0, mor: 0, klk: 0 }; let kl = 0;
  for (const y of yapilar(d, k)) {
    const q = d.y[y], t = tip(y); if (t === 'burc') { if (q.sus) q.sus = 0; else x.klk += 3; continue; }
    if (t === 'kale') { let n = KALE[y][0] + [0, 25, 55][q.sv - 1] + (m === 1 ? 15 : 0); if (s.h === 'duses') n = Math.round(n * 1.3); if (q.calan >= 0) { const c = q.calan; q.calan = -1; if (!d.s[c].elendi) { d.s[c].al += n; b.yap(c, `${ad(y)} kalesinin ${n} altın gelirini aldı`, 'dxgelir'); } } else kl += n; x[KALE[y][2]]++; continue; }
    if (s.araziYok) continue; const [a, c, r] = GELIR[y]; x.al += a; if (!s.tasYok) x.ts += c; x.mor += r; if (q.bina) { if (m === 0) x.al += 10; if (q.bina === 't') x.al += [15, 30, 55][q.sv - 1] + (m === 1 ? 15 : 0); if (q.bina === 'k') { if (q.sv > 1 || s.tur % 2 === 0) x.p++; if (q.sv > 2 && s.tur % 2 === 0) x.o++; } }
  }
  if (d.takimli) hepsi(d).filter((i) => i !== k && dost(d, i, k)).forEach((i) => yapilar(d, i, 'burc').forEach((y) => { if (!d.y[y].sus) x.klk += 3; }));
  x.al += kl; if (s.harika) x.al += 25; rakip(d, k).filter((t) => pakt(d, k, t)).slice(0, d.takimli ? 1 : 9).forEach(() => { x.al += s.h === 'duses' ? 60 : 30; }); if (s.maasYok) { s.maasYok = 0; x.al = 0; } s.araziYok = 0; s.tasYok = 0; if (s.h === 'azize') x.can = 1;
  const g = ver(b, k, x, undefined, true), l = SIRA.filter((a) => g[a] > 0).map((a) => `${g[a]} ${BIRIMAD[a]}`); if (l.length) b.yap(k, `gelir topladı: ${l.join(', ')}`, 'dxgelir', `Gelirin ${l.join(', ')}. ${s.al} altının var`, 'diger');
}
function basla(b, k) {
  const d = b.d, s = d.s[k]; s.tur++; Object.assign(d, { ak: k, sira: k, adim: 'hazir', kalan: 0, gitti: 0, tur: { atti: false, kart: 0, takas: 0, gec: 0, kus: 0, ek: 0, zar2: 0, del: false, elci: s.elci } });
  Object.assign(s, { pul: 0, koru: 0, elci: [] }); if (s.fer) s.fer--; if (s.pas) s.pas--; s.kayma = s.bekle; s.bekle = 0; gelirTopla(b, k);
  if (s.mor < 30 && s.ord.p) { s.ord.p--; b.yap(k, 'moral düşük, 1 piyadesi firar etti', 'dxuzul', 'Moralin düşük, 1 piyaden firar etti'); }
  if (s.tur >= 5 && s.imza && s.el.length < EL) { s.imza = 0; kartVer(b, k, [HUKUM[s.h].im[1]]); }
  if (s.zindan) b.yap(k, 'Zindan\'da', 'dxzindan', `Zindan'dasın. Çıkmak ${fidye(d, k)} altın`); else if (s.kayma) b.yap(k, 'karantinada, bu tur gitmiyor', undefined, 'Karantinadasın, bu tur yerinde kalıyorsun');
}
function turSonu(b) {
  const d = b.d, k = d.ak, s = d.s[k]; Object.assign(s, { mizrak: 0, engel: [], kayma: 0 }); if (d.tur.kald) { s.zindan = 0; s.fidye2 = 0; } for (const x of ['indirim', 'ucus', 'ikiTur']) if (s[x]) s[x]--;
  let x = k, don = false; do { x = b.sonraki(x); if (x === d.ilk) don = true; } while (d.s[x].elendi && x !== k); d.gelecek = x; if (don) turDon(b); if (b.m.durum === 'oynaniyor') d.adim = 'gec';
}
function turDon(b) {
  const d = b.d, esik = b.ayar.zafer === 'fetih' ? 3 : 4, tut = hepsi(d).find((i) => KALELER.filter((y) => d.y[y].sahip >= 0 && dost(d, d.y[y].sahip, i)).length >= esik), t = tut === undefined ? -1 : taraf(d, tut);
  if (t >= 0 && d.hak === t) { b.yap(tut, `${esik} kaleyi bir tur korudu`, 'dxkale'); return bitir(b, t); } d.hak = t; if (t >= 0) b.yap(tut, `${esik} kaleyi elinde tutuyor, bir tur korursa kazanır`, 'dxkale', `${esik} kale elinde, bir tur korursan kazanırsın`);
  if (d.turNo >= (b.ayar.zafer === 'sinir' ? 20 : TUR_SINIRI)) return bitir(b, -1); const once = mevsim(b); d.turNo++; if (d.zam) d.zam--;
  for (const a of Object.keys(d.baris)) if (d.turNo > d.baris[a].son) { delete d.baris[a]; d.barisSon[a] = d.turNo; const [x, y] = a.split('-').map(Number); b.yaz(d.takimli ? 'Takımlar arasındaki barış bitti.' : `Barış bitti: ${b.ad(x)} ile ${b.ad(y)}.`, 'dxbaris'); hepsi(d).filter((i) => [x, y].includes(taraf(d, i))).forEach((i) => d.s[i].say.baris++); }
  const m = mevsim(b); if (m !== once) { b.yaz(`${MEVSIM[m][0]} geldi: ${MEVSIM[m][1]}.`, ['dxbahar', 'dxyaz', 'dxsonbahar', 'dxkis'][m]); if (m === 1) canli(d).forEach((i) => ver(b, i, { mor: 5 }, undefined, true)); if (m === 3) Object.values(d.sur).forEach((q) => { q.can += 2; q.tam += 2; }); }
  if (d.ejder >= 0) { d.ejder = -1; b.yaz('Ejderha uçup gitti.', 'dxkov'); }
  if (d.turNo % 6 === 0) { const r = b.tam(4); d.ejder = r; b.yaz(`Kızgın ejderha indi: ${BOLGE[r]}.`, 'dxejder'); canli(d).filter((i) => bolge(d.s[i].yer) === r && d.s[i].h !== 'ejder' && d.s[i].ord.p).forEach((i) => ver(b, i, { p: -1 })); const l = Object.keys(d.sur).map(Number).filter((y) => bolge(y) === r).sort((x, y) => d.sur[y].can - d.sur[x].can); if (l.length) surVur(b, l[0], 4); }
  if (d.turNo % 3 === 0 && d.kader < 0) { const l = Array.from({ length: N }, (_, i) => i).filter((i) => i % 10 && !d.sur[i] && !canli(d).some((x) => d.s[x].yer === i)); d.kader = b.sec(l); b.yaz(`${d.kader}. karede Mühürlü Kader belirdi.`, 'dxkader'); }
}
function bitir(b, t) {
  const d = b.d, top = (i) => (d.takimli ? hepsi(d).filter((x) => dost(d, x, i)).reduce((a, x) => a + puan(d, x), 0) : puan(d, i)), p = hepsi(d).map(top);
  b.bitir(p, { takim: d.takimli, guc: p.map((x, i) => x + (t >= 0 && taraf(d, i) === t ? 1e6 : 0) - (d.s[i].elendi && !(d.takimli && t === taraf(d, i)) ? 1e5 : 0)) });
}
function ilerle(b) {
  const d = b.d; if (b.deneme) return;
  for (let g = 0; g < 500 && b.m.durum === 'oynaniyor'; g++) {
    if (d.asama === 'hukum') return; const ay = canli(d); if (!ay.length) { bitir(b, taraf(d, d.ak)); return; } if (ay.every((i) => dost(d, i, ay[0]))) { bitir(b, taraf(d, ay[0])); return; }
    if (d.kuyruk.length) { const q = d.kuyruk[0]; if (d.s[q.k].elendi || !secenek(d, q, b).length) { d.kuyruk.shift(); continue; } d.sira = q.k; d.asama = q.t; return; }
    if (d.adim !== 'gec' && gorevBak(b)) continue; if (d.adim === 'gec') { basla(b, d.gelecek); continue; } d.sira = d.ak; const s = d.s[d.ak]; if (s.elendi) d.adim = 'son';
    if (d.adim === 'hazir') { d.asama = 'hazir'; if (d.tur.atti && hazirlik(b, d.ak).length === 1) { d.adim = 'son'; continue; } return; }
    if (d.adim === 'yuru') yuru(b); else if (d.adim === 'kare') { d.adim = 'meydan'; kareEtki(b); } else if (d.adim === 'meydan') { d.adim = 'hazir'; d.tur.atti = true; meydan(b); } else turSonu(b);
  }
}
// ---- kartların oynanışı
function kartYol(b, k, c) {
  const d = b.d, s = d.s[k], h = (l) => l.map((t) => ({ h: t })), y = (l) => l.map((x) => ({ y: x })), var_ = (x) => (x ? [{}] : []), v = hedefler(d, k), ben = surlar(d, k), on = (n, l) => l.filter((x) => { const u = ileri(s.yer, x); return u > 0 && u <= n; }), kork = (x) => saldirilir(d, k, d.sur[x].sahip), yolda = !d.tur.atti && !s.zindan && !s.kayma, yer = ben.length < 3, bina = (i) => yapilar(d, i, 'arazi').filter((x) => d.y[x].bina);
  switch (c) {
    case 'k1': return yer ? y([1, 2, -1, -2].map((a) => mod_(s.yer + a)).filter((x) => surUygun(d, x))) : []; case 'k2': return yer ? y([1, 2, 3, 4].map((a) => mod_(s.yer + a)).filter((x) => surUygun(d, x))) : []; case 'k3': return y(ben.filter((x) => d.sur[x].t < 2)); case 'k4': case 'k10': return var_(s.klk < HUKUM[s.h].klk); case 'k6': return y(onleri(d, k).filter((x) => x % 10 && !d.tuzak.some((q) => q.y === x && q.kim === k)));
    case 'k7': return y(ben.filter((x) => !d.sur[x].ok)); case 'k8': return s.h === 'bora' ? [] : y(ben); case 'k9': case 'k24': case 'i8': return var_(ordu(s) < orduTavan(s)); case 'k11': return y(on(6, rakipSur(d, k)).filter(kork)); case 'k12': case 'k13': case 'k18': case 'k20': case 'i15x': case 'i16': return h(v); case 'k14': return var_(yolda); case 'k15': case 'k21': case 'i11': case 'i12': return var_(yolda);
    case 'k16': case 'i14': return y(rakipSur(d, k).filter(kork)); case 'k17': return s.ord.k ? h(v) : []; case 'k19': return h(v); case 'k22': return ordu(s) >= 8 ? h(v) : []; case 'k23': return var_(yapilar(d, k, 'kale').length); case 'k27': return h(rakip(d, k)); case 'k28': return d.takimli ? h(canli(d).filter((i) => i !== k && dost(d, i, k))) : var_(ordu(s) < orduTavan(s)); case 'k29': return h(rakip(d, k).filter((i) => d.s[i].el.length));
    case 'k30': return y(v.flatMap((i) => yapilar(d, i, 'burc')).filter((x) => !d.y[x].sus)); case 'k32': return s.zindan ? [{}] : h(rakip(d, k).filter((i) => d.s[i].zindan && !d.s[i].fidye2)); case 'k33': return ordu(s) < orduTavan(s) ? h(v.filter((i) => ordu(d.s[i]))) : []; case 'k34': return yolda ? [1, 2, 3].filter((n) => !d.sur[mod_(s.yer - n)] || dost(d, d.sur[mod_(s.yer - n)].sahip, k)).map((n) => ({ n })) : [];
    case 'k37': return h(v); case 'k38': return y(ben.filter((x) => !d.sur[x].yan)); case 'k39': case 'i17': case 'i21': return h(v.filter((i) => (c === 'k39' ? !d.s[i].sis : c === 'i17' ? !d.s[i].kelepce : true))); case 'i1': return var_(ben.length || s.klk < HUKUM[s.h].klk);
    case 'i2': return yer ? h(v.filter((i) => [1, 2, 3].some((a) => surUygun(d, mod_(d.s[i].yer + a))))) : []; case 'i3': return h(v.filter((i) => d.s[i].ord.o + d.s[i].ord.s || d.s[i].mor)); case 'i4': return y(v.flatMap((i) => [...bina(i), ...surlar(d, i)])); case 'i5': return h(v); case 'i13': return var_(s.ts >= 25);
    case 'i18': return h(v.filter((i) => d.s[i].zindan || (d.y[d.s[i].yer] && d.y[d.s[i].yer].sahip === k))); case 'i19': return y(v.flatMap((i) => yapilar(d, i, 'kale'))); case 'i20': return h(v); case 'i22': return y(v.flatMap((i) => yapilar(d, i, 'kale')).filter((x) => d.y[x].calan < 0)); case 'i23': return y(bina(k).filter((x) => d.y[x].sv < 3)); case 'i24': return var_(bina(k).length); default: return [{}];
  }
}
const SABOTAJ = ['k19', 'k20', 'k29', 'k30', 'i4', 'i21', 'i22'], UYSAL = ['k27', 'k28', 'k29', 'k32'];
const surBuyut = (b, k, y) => { const d = b.d, q = d.sur[y], n = SUR[2][3] - SUR[q.t][3]; q.t = 2; q.can += n; q.tam += n; b.yap(k, `${y}. karedeki surunu Dikenli Sur yaptı`, 'dxsuryag', `${y}. karedeki surun Dikenli Sur oldu`); };
const yanYap = (b, k, y) => { b.d.sur[y].yan = true; b.yap(k, `${y}. karedeki surunu yanan sura çevirdi`, 'da38', `${y}. karedeki surun yanan sur oldu`); };
const yukselt = (b, k, y) => { const q = b.d.y[y]; q.sv++; q.g = garnizon(b.d, y) + (q.ek || 0); b.yap(k, `${ad(y)} karesindeki binasını yükseltti: ${BINA[q.bina][q.sv][0]}`, 'dxbina', `${ad(y)}: ${BINA[q.bina][q.sv][0]} oldu`); };
function kartOyna(b, k, h) {
  const d = b.d, s = d.s[k], { c } = h, v = (x) => ver(b, k, x), kurban = h.h !== undefined ? h.h : h.y === undefined ? undefined : d.sur[h.y] ? d.sur[h.y].sahip : d.y[h.y] ? d.y[h.y].sahip : undefined, t = kurban !== undefined && kurban >= 0 && !dost(d, kurban, k) && !['k1', 'k2', 'k6'].includes(c) ? kurban : undefined, T = t === undefined ? null : d.s[t];
  s.al -= kartBedel(s, c); s.el.splice(s.el.indexOf(c), 1); if (s.pahali === c) s.pahali = null; const bi = s.bedKart.indexOf(c); if (bi >= 0) s.bedKart.splice(bi, 1);
  b.yap(k, `${t !== undefined ? `${b.ad(t)} oyuncusuna ` : ''}${KART[c][0]} oynadı`, 'dxcek'); if (T && !UYSAL.includes(c)) ihanet(b, k, t); if (T && SABOTAJ.includes(c) && sabotajTut(b, t)) return; const vur = (n, g) => hasar(b, t, n, { kim: k, gercek: g });
  switch (c) {
    case 'k1': surDik(b, k, 0, h.y); break; case 'k2': surDik(b, k, 1, h.y); break; case 'k3': surBuyut(b, k, h.y); break; case 'k4': v({ klk: 6 }); break; case 'k5': v({ can: 5, ts: 15 }); break; case 'k6': d.tuzak.push({ y: h.y, kim: k }); b.ozel(k, `Gizli hendek ${h.y}. karede.`); break; case 'k7': d.sur[h.y].ok = 2; break; case 'k8': { const q = d.sur[h.y]; q.tam += 4; q.can = q.tam; b.yap(k, `${h.y}. karedeki surunu onardı, ${q.can} can`, 'dxtamir', `${h.y}. karedeki surun ${q.can} can oldu`); break; }
    case 'k9': v({ p: 4, o: 2 }); break; case 'k10': v({ klk: 4 }); break; case 'k11': surYik(b, h.y, k); break; case 'k12': vur(6); break; case 'k13': kayip(b, t, 3); vur(3); break; case 'k14': d.tur.gec++; break; case 'k15': d.tur.gec++; d.tur.kus += 2; break; case 'k16': surYik(b, h.y, k); kayip(b, t, 2); break; case 'k17': vur(2 * s.ord.k); break; case 'k18': yagma(b, k, t, 45, 15); break;
    case 'k19': { const x = dusur(b, t); if (x) b.yap(t, 'bir kartını yitirdi', undefined, `${KART[x][0]} kartın yandı`); vur(2); break; } case 'k20': ver(b, t, { mor: -20 }, 'dxuzul'); T.maasYok = 1; break; case 'k21': d.tur.zar2 = 1; d.tur.kus += 3; break; case 'k22': { vur(7); const l = KALELER.filter((y) => d.y[y].sahip < 0 && d.y[y].g <= kusatGuc(b, k)).sort((x, y) => ileri(s.yer, x) - ileri(s.yer, y)); if (l.length) kusat(b, k, l[0], true); break; }
    case 'k23': v({ al: 35 * yapilar(d, k, 'kale').length }); break; case 'k24': v({ p: 4, mor: -10 }); break; case 'k25': v({ mor: 25 }); cek(b, k); break; case 'k26': v({ al: 60 }); s.koru = 1; break; case 'k27': T.engel.push(k); d.tur.elci = [...d.tur.elci, t]; s.elci.push(t); break; case 'k28': if (h.h !== undefined) ver(b, h.h, { al: 50, p: 2 }); else v({ p: 3 }); break;
    case 'k29': { gorEl(b, k, t); const x = [...T.el].sort((p, q) => KART[q][2] - KART[p][2])[0]; T.pahali = x; b.yap(t, 'elini rakibine gösterdi', undefined, `Rakibin elini gördü, ${KART[x][0]} iki kat pahalandı`); break; } case 'k30': d.y[h.y].sus = 1; b.yaz(`${ad(h.y)} bir tur kalkan vermeyecek.`); break; case 'k31': v({ ts: 40 }); s.bedSur = 1; break; case 'k32': if (T) { T.fidye2 = 1; b.yap(t, 'daha çok fidye ödeyecek', undefined, `Fidyen ${fidye(d, t)} altın oldu`); } else { s.zindan = 0; b.yap(k, 'Zindan\'dan çıktı', 'dxfidye'); } break;
    case 'k33': { const o = {}; for (let i = 0; i < 2; i++) { const a = KAYIP.find((x) => T.ord[x] > 0); if (a && ordu(s) < orduTavan(s)) { T.ord[a]--; s.ord[a]++; o[a] = (o[a] || 0) + 1; } } b.yap(k, `${b.ad(t)} oyuncusundan ${BIRIM.filter((a) => o[a]).map((a) => `${o[a]} ${BIRIMAD[a]}`).join(', ')} aldı`, 'dxasker'); break; } case 'k34': atla(b, k, -h.n); break; case 'k35': s.ihanet = 0; v({ mor: 15 }); break; case 'k36': v({ can: 10, mor: 20 }); cek(b, k, 2); break;
    case 'k37': { const l = surlar(d, t).sort((x, y) => d.sur[y].can - d.sur[x].can); if (l.length) surYik(b, l[0], k); vur(5, true); break; } case 'k38': yanYap(b, k, h.y); break; case 'k39': T.sis = 1; break; case 'k40': { let n = 0; d.tuzak = d.tuzak.filter((q) => { const u = ileri(s.yer, q.y), sil = u > 0 && u <= 8 && !dost(d, q.kim, k); if (sil) n++; return !sil; }); b.yap(k, n ? `önündeki ${n} tuzağı temizledi` : 'önünde tuzak bulmadı', undefined); cek(b, k); break; }
    case 'i1': surlar(d, k).forEach((y) => { d.sur[y].can += 4; d.sur[y].tam += 4; }); v({ klk: 4 }); break; case 'i2': surDik(b, k, 2, [1, 2, 3].map((a) => mod_(T.yer + a)).find((y) => surUygun(d, y))); break; case 'i3': { const o = Math.min(3, T.ord.o), sv = Math.min(3 - o, T.ord.s); ver(b, t, { o: -o, s: -sv, mor: -20 }, 'dxkayip'); break; }
    case 'i4': if (d.sur[h.y] && d.sur[h.y].sahip === t) surYik(b, h.y, k); else { const q = d.y[h.y]; q.sv--; if (!q.sv) q.bina = null; q.g = Math.min(q.g, garnizon(d, h.y)); b.yaz(`${ad(h.y)} karesindeki bina bir seviye düştü.`, 'dxyik'); } break;
    case 'i5': rakipSur(d, k).filter((y) => { const u = ileri(s.yer, y); return u > 0 && u <= 6 && saldirilir(d, k, d.sur[y].sahip); }).forEach((y) => { ihanet(b, k, d.sur[y].sahip); surYik(b, y, k); }); vur(5); break; case 'i6': v({ k: 1 }); d.tur.del = true; break; case 'i7': v({ al: Math.min(100, Math.floor(s.al / 4)) }); break; case 'i8': v({ p: 5, s: 2 }); break; case 'i9': v({ can: 7, mor: 20 }); break;
    case 'i10': Object.assign(s, { zindan: 0, camur: 0, sis: 0, kelepce: 0, ihanet: 0, maasYok: 0, araziYok: 0, tasYok: 0, kayma: 0, bekle: 0, pahali: null, fidye2: 0, engel: [] }); v({ klk: 5 }); break; case 'i11': { d.tur.ek += 3; const l = hedefler(d, k).filter((i) => !pakt(d, k, i)).sort((x, y) => ileri(s.yer, d.s[x].yer) - ileri(s.yer, d.s[y].yer)); if (l.length) yagma(b, k, l[0], 35); break; } case 'i12': s.mizrak = 1; break;
    case 'i13': v({ ts: -25, al: 75, klk: 4 }); break; case 'i14': surYik(b, h.y, k); kayip(b, t, 3); break; case 'i15': v({ klk: 6 }); s.pul = 1; break; case 'i16': vur(6, true); break; case 'i17': T.kelepce = 1; break; case 'i18': yagma(b, k, t, 60); break; case 'i19': garVur(b, h.y, 6); break;
    case 'i20': yagma(b, k, t, 50); { const x = dusur(b, t); if (x) { b.yap(k, `${b.ad(t)} oyuncusundan bir kart aldı`, 'dxcek'); kartVer(b, k, [x]); } } break; case 'i21': T.fer += 2; cek(b, k); break; case 'i22': d.y[h.y].calan = k; break; case 'i23': yukselt(b, k, h.y); v({ klk: 5 }); break; case 'i24': yapilar(d, k, 'arazi').filter((y) => d.y[y].bina).forEach((y) => { d.y[y].g += 4; d.y[y].ek = (d.y[y].ek || 0) + 4; }); v({ al: 30 }); break; default:
  }
}
function garVur(b, y, n) { const d = b.d, q = d.y[y]; q.g -= n; if (q.g > 0) return b.yaz(`${ad(y)} garnizonu ${n} hasar aldı, ${q.g} canı kaldı.`, 'dxhasar'); Object.assign(q, { sahip: -1, sv: 1, calan: -1 }); q.g = garnizon(d, y); b.yaz(`${ad(y)} garnizonu dağıldı, kale sahipsiz kaldı.`, 'dxyik'); }
// ---- ferman
function fermanYol(b, k) {
  const d = b.d, s = d.s[k], h = (l) => l.map((t) => ({ h: t })), v = hedefler(d, k); if (s.fer) return [];
  switch (s.h) {
    case 'demir': { const l = surYeri(d, k); return l.length ? l.map((y) => ({ y })) : [{}]; } case 'gul': return [...h(v), ...rakipSur(d, k).filter((y) => saldirilir(d, k, d.sur[y].sahip)).map((y) => ({ y }))]; case 'kocbasi': { const l = rakipSur(d, k).filter((y) => { const u = ileri(s.yer, y); return u > 0 && u <= 6 && saldirilir(d, k, d.sur[y].sahip); }); return l.length ? l.map((y) => ({ y })) : [{}]; }
    case 'bora': return d.tur.atti || s.zindan || s.kayma ? [] : [{}]; case 'simyaci': return [...(s.ts >= 25 ? [{ o: 'altin' }] : []), ...(s.al >= 40 ? [{ o: 'kalkan' }] : [])]; case 'ejder': case 'amiral': return s.h === 'ejder' ? h(v) : v.length ? [{ h: [...v].sort((x, y) => yakinlik(s, d.s[x]) - yakinlik(s, d.s[y]))[0] }] : []; case 'gardiyan': return h(v.filter((i) => { const u = ileri(s.yer, d.s[i].yer); return u > 0 && u <= 6 && !d.s[i].zindan; }));
    case 'vezir': return h(rakip(d, k).filter((i) => d.s[i].el.length)); case 'mimar': return yapilar(d, k, 'arazi').filter((y) => d.y[y].bina && d.y[y].sv < 3).map((y) => ({ y })); default: return [{}];
  }
}
const yakinlik = (s, t) => Math.min(ileri(s.yer, t.yer), ileri(t.yer, s.yer));
function ferman(b, k, h) {
  const d = b.d, s = d.s[k], v = (x) => ver(b, k, x); s.fer = 3; b.yap(k, `ferman yayımladı: ${HUKUM[s.h].fer}`, no_('dg', Object.keys(HUKUM).indexOf(s.h)), `Fermanın: ${HUKUM[s.h].fer}`); if (h.h !== undefined && s.h !== 'vezir') ihanet(b, k, h.h); if (h.y !== undefined && ['gul', 'kocbasi'].includes(s.h)) ihanet(b, k, d.sur[h.y].sahip);
  switch (s.h) {
    case 'demir': v({ klk: 5 }); if (h.y !== undefined) surDik(b, k, 0, h.y); break; case 'gul': if (h.y !== undefined) surVur(b, h.y, 4, k); else yagma(b, k, h.h, 40); break; case 'kocbasi': v({ k: 1 }); if (h.y !== undefined) surVur(b, h.y, 5, k); break; case 'duses': v({ al: 90, ts: 20, mor: 10 }); break; case 'azize': v({ can: 6, mor: 15 }); break; case 'bora': d.tur.iki = 1; break;
    case 'simyaci': v(h.o === 'altin' ? { ts: -25, al: 60 } : { al: -40, klk: 5 }); if (b.r() < 0.15) hasar(b, k, 1, { gercek: true, neden: 'deney geri tepti' }); break; case 'ejder': hasar(b, h.h, 4, { kim: k, gercek: true }); break; case 'gardiyan': zindan(b, h.h, k); break; case 'amiral': yagma(b, k, h.h, 35, 10); break; case 'vezir': is(b, k, h.h, { kop: 1, uysal: 1 }); break; default: yukselt(b, k, h.y);
  }
}
// ---- sırası gelenin yapabilecekleri
function hazirlik(b, k) {
  const d = b.d, s = d.s[k], l = [];
  for (const c of new Set(s.el)) if (s.al >= kartBedel(s, c)) kartYol(b, k, c).forEach((x) => l.push({ k: 'kart', c, ...x })); fermanYol(b, k).forEach((x) => l.push({ k: 'ferman', ...x }));
  const yr = d.tur.sur ? [] : surYeri(d, k); if (d.tur.kart < 3 && s.al >= KARTBED * (d.tur.kart + 1) && s.el.length < EL) l.push({ k: 'kartal' }); [0, 1, 2].forEach((t) => yr.forEach((y) => { const [a, c] = surBedel(b, k, t, y); if (s.al >= a && s.ts >= c) l.push({ k: 'sur', t, y }); }));
  yapilar(d, k, 'arazi').forEach((y) => l.push(...binaYol(b, k, y))); if (tip(s.yer) === 'kale' && d.y[s.yer].sahip === k && d.y[s.yer].sv < 3 && yukVar(b, k, s.yer)) l.push({ k: 'yukselt' }); if (s.yanHak) surlar(d, k).filter((y) => !d.sur[y].yan).forEach((y) => l.push({ k: 'yanhak', y }));
  const o = mod_(s.yer + 1), q = d.sur[o]; if (q && !dost(d, q.sahip, k) && s.ord.k >= 2 && !d.tur.vurdu && !s.zindan && saldirilir(d, k, q.sahip)) l.push({ k: 'survur' });
  if (d.ejder >= 0 && bolge(s.yer) === d.ejder) { if (s.ord.o >= 4) l.push({ k: 'kov', o: 'okcu' }); if (s.al >= 60) l.push({ k: 'kov', o: 'altin' }); } if (!d.tur.teklif) baristaki(b, k).forEach((h) => l.push({ k: 'baris', h, n: 2 }, { k: 'baris', h, n: 3 }));
  if (!d.tur.atti && s.kapiHak && !s.zindan && !s.kayma) kapiYol(d, k).filter((y) => y !== s.yer).forEach((y) => l.push({ k: 'sicra', y })); if (s.zindan && !d.tur.atti && s.al >= fidye(d, k)) l.push({ k: 'fidye' });
  l.push({ k: d.tur.atti ? 'bitir' : s.zindan || s.kayma ? 'bekle' : 'zar' }); return l;
}
function secenek(d, q, b) {
  const s = d.s[q.k], ev = [{ k: 'evet' }, { k: 'hayir' }], k = q.k;
  switch (q.t) {
    case 'gorev': return q.l.map((i) => ({ k: 'gorev', i })); case 'ayar': return q.l.map((n) => ({ k: 'git', n })); case 'at': return s.el.length > EL ? [...new Set(s.el)].map((c) => ({ k: 'at', c })) : [];
    case 'sahipsiz': { const y = s.yer, l = []; if (!d.y[y] || d.y[y].sahip >= 0) return []; if (s.al >= KARE[y][2]) l.push({ k: 'al' }); if (tip(y) === 'kale' && ordu(s)) l.push({ k: 'kusat' }); return l.length ? [...l, { k: 'hayir' }] : []; } case 'yapi': return d.y[s.yer] && d.y[s.yer].sahip >= 0 && !dost(d, d.y[s.yer].sahip, k) ? yapiYol(b, k) : []; case 'yukselt': return yukVar(b, k, s.yer) ? ev : [];
    case 'bina': { const l = binaYol(b, k, s.yer); return l.length ? [...l, { k: 'hayir' }] : []; } case 'destek': return [...(s.al >= 50 ? [{ k: 'altin' }] : []), ...(s.ord.p >= 2 ? [{ k: 'asker' }] : []), { k: 'hayir' }]; case 'konsey': { const l = konseyYol(d, k, q.i); return l.length ? l : [{ k: 'hayir' }]; } case 'zincir': return zincirYol(d, k); case 'hedef': return q.l.filter((t) => !d.s[t].elendi).map((h) => ({ k: 'hedef', h }));
    case 'surkoy': { const l = surYeri(d, k); return l.length ? [...l.map((y) => ({ k: 'koy', y })), { k: 'hayir' }] : []; } case 'alim': return alimYol(b, k).length > 1 ? alimYol(b, k) : []; case 'pazar': return pazarYol(b, k).length > 1 ? pazarYol(b, k) : []; case 'ejder': return ejderYol(b, k); case 'simya': return simyaYol(b, k); case 'sifa': return [{ k: 'moral' }, ...(s.can < s.tam ? [{ k: 'tamir' }] : []), { k: 'hayir' }];
    case 'lonca': return s.al >= 30 ? ev : []; case 'loncasec': return q.l.map((c) => ({ k: 'loncasec', c })); case 'kapi': return [...kapiYol(d, k).map((y) => ({ k: 'sicra', y })), { k: 'hayir' }]; default: return ev;
  }
}
function cevap(b, k, h) {
  const d = b.d, q = d.kuyruk.shift(), s = d.s[k], y = s.yer, e = h.k === 'evet', yine = () => d.kuyruk.unshift(q);
  switch (q.t) {
    case 'gorev': gorevAl(b, k, h.i); break; case 'ayar': Object.assign(d, { kalan: h.n, adim: 'yuru' }); break; case 'at': s.el.splice(s.el.indexOf(h.c), 1); b.yap(k, 'fazla kartını attı', 'dxcek', `${KART[h.c][0]} attın`); break; case 'hedef': is(b, k, h.h, q.x); break;
    case 'sahipsiz': if (h.k === 'al') { s.al -= KARE[y][2]; al(b, k, y); if (tip(y) === 'arazi' && binaYol(b, k, y).length) d.kuyruk.unshift({ k, t: 'bina' }); b.yap(k, `${ad(y)} karesini ${KARE[y][2]} altına aldı`, tip(y) === 'kale' ? 'dxkale' : 'dxvergi', `${ad(y)} senin oldu. ${s.al} altının kaldı`); } else if (h.k === 'kusat') kusat(b, k, y); break;
    case 'yapi': { const o = d.y[y].sahip; if (h.k === 'kusat') { kusat(b, k, y); break; } const n = vergi(d, y); if (n) { const v = ode(b, k, n, o); if (v) b.yap(k, `${b.ad(o)} oyuncusuna ${v} altın geçiş vergisi ödedi`, 'dxvergi'); } if (h.k === 'devral' && !s.elendi) { const c = deger_(d, y) * 2; s.al -= c; d.s[o].al += c; al(b, k, y); b.yap(k, `${ad(y)} karesini ${b.ad(o)} oyuncusundan ${c} altına devraldı`, 'dxele'); } break; }
    case 'yukselt': if (e) kaleYuk(b, k); break; case 'bina': if (h.k === 'bina') binaYap(b, k, h); break; case 'destek': { const o = d.y[y].sahip; if (h.k === 'altin') { s.al -= 50; d.s[o].al += 50; b.yap(k, `${b.ad(o)} oyuncusuna 50 altın bıraktı`, 'dxvergi'); } else if (h.k === 'asker') { s.ord.p -= 2; ver(b, o, { p: 2 }, 'dxasker'); } break; }
    case 'konsey': if (h.k === 'sec') konseyIs(b, k, q.i, h.o); break; case 'zincir': zincirIs(b, k, h.k === 'sec' ? h.o : undefined); break; case 'surkoy': if (h.k === 'koy') surDik(b, k, q.s, h.y); break; case 'alim': if (h.k === 'al') { askerAl(b, k, h.i); yine(); } break;
    case 'pazar': if (h.k === 'hayir') break; yine(); if (h.k === 'al') askerAl(b, k, h.i); else if (h.k === 'takas') { d.tur.takas++; ver(b, k, h.o === 'altin' ? { ts: -20, al: 35 } : { al: -40, ts: 20 }, undefined, true); b.yap(k, h.o === 'altin' ? '20 taşı 35 altına çevirdi' : '40 altına 20 taş aldı', 'dxpazar'); } else if (h.k === 'yenile') { s.al -= 20; d.tur.yenile = 1; s.el.splice(s.el.indexOf(h.c), 1); b.yap(k, 'bir kartını yeniledi', 'dxcek'); cek(b, k); } else { s.al -= 30; s.gorevDeg = 1; s.bitenG.push(s.gorev - 1); s.gorev = 0; b.yap(k, 'gizli görevini değiştirdi', 'dxgorev'); gorevSor(b, k); const i = d.kuyruk.findIndex((x) => x.k === k && x.t === 'gorev'); if (i > 0) d.kuyruk.unshift(...d.kuyruk.splice(i, 1)); } break;
    case 'ejder': if (h.k === 'ates') { const yr = s.h === 'ejder'; if (h.o === 'al') s.al -= yr ? 30 : 60; else s.ord.p -= yr ? 1 : 2; b.yap(k, 'ejderhayı saldı', 'dxgecit'); const t = h.h !== undefined ? h.h : d.sur[h.y].sahip; ihanet(b, k, t); if (h.h !== undefined) hasar(b, t, 4, { kim: k }); else surVur(b, h.y, 4, k); } break;
    case 'simya': if (h.k === 'hayir') break; if (s.h !== 'simyaci') s.al -= 40; b.yap(k, 'simyacıya iş verdi', 'dxsimya'); if (h.k === 'tamir') ver(b, k, { can: 5 }); else if (h.k === 'yan') yanYap(b, k, h.y); else cek(b, k, 1, 'efsane'); break; case 'sifa': if (h.k === 'hayir') break; s.al -= h.k === 'tamir' ? tamirBedel(b, 25) : 25; ver(b, k, h.k === 'tamir' ? { can: 4 } : { mor: 15 }, 'dxsifa'); break;
    case 'lonca': if (e) { s.al -= 30; d.kuyruk.unshift({ k, t: 'loncasec', l: [b.sec(DUZ), b.sec(DUZ)] }); } else cek(b, k); break; case 'loncasec': kartVer(b, k, [h.c]); break; case 'kapi': if (h.k === 'sicra') { if (s.h !== 'amiral') s.al -= 50; sicra(b, k, h.y); } break;
    case 'baris': if (e) barisYap(b, q.kim, k, q.n); else b.yap(k, `${b.ad(q.kim)} oyuncusunun barış teklifini geri çevirdi`, 'dxihanet'); break; default:
  }
}
function askerAl(b, k, i) { const d = b.d, s = d.s[k], [x, t, c] = ALIM[s.yer][i], a = BIRIM.find((z) => x[z]); s.al -= askerBedel(b, k, a, t); s.ts -= c; if (x.hiz) s.hiz = 1; ver(b, k, { [a]: x[a] }, 'dxasker'); }
function binaYap(b, k, h) { const d = b.d, s = d.s[k], q = d.y[h.y]; s.al -= binaBedel(b, k, h.y, h.t); if (d.tur) d.tur.bina = true; if (q.bina) return yukselt(b, k, h.y); q.bina = h.t; q.sv = 1; q.g = garnizon(d, h.y); b.yap(k, `${ad(h.y)} karesine ${BINA[h.t][1][0]} kurdu`, 'dxbina'); }
function kaleYuk(b, k) { const d = b.d, s = d.s[k], y = s.yer, [a, t] = kaleBedel(b, k, y); s.al -= a; s.ts -= t; d.y[y].sv++; d.y[y].g = garnizon(d, y); b.yap(k, `${ad(y)} kalesini ${d.y[y].sv}. seviyeye yükseltti`, 'dxbina'); }
function sicra(b, k, y) { const d = b.d; Object.assign(d.s[k], { yer: y }); Object.assign(d, { kalan: 0, gitti: 1, adim: 'kare' }); b.yap(k, `${ad(y)} karesine sıçradı`, 'dxkapi'); }
function zarAt(b, k) {
  const d = b.d, s = d.s[k], ikili = b.ayar.zar === 'cift', at = () => { const z = b.tam(6) + 1; return ikili ? z + b.tam(6) + 1 : z; }, iki = d.tur.iki || s.ciftHiz || s.ikiTur, z = at(), z2 = iki ? at() : 0, z3 = d.tur.zar2 ? b.tam(6) + 1 : 0;
  const duz = (n) => { if (s.h === 'gardiyan' && z === 6 && !ikili) n--; n += z3 + d.tur.ek + (s.hiz ? 1 : 0) - (mevsim(b) === 3 ? 1 : 0) - (s.camur ? 2 : 0); if (s.sis) n = Math.floor(n / 2); if (s.kelepce) n = Math.min(n, 2); return Math.max(1, n); };
  const l = new Set([duz(z)]); if (iki) l.add(duz(z2)); if (s.ciftHiz) l.add(duz(z + z2)); if (s.ord.s >= 2) [...l].forEach((n) => l.add(n + 1)); if (s.h === 'bora') [...l].forEach((n) => { l.add(n + 1); if (n > 1) l.add(n - 1); });
  const n = duz(z), soz = [z, z2, z3].filter(Boolean).join(' ve '); b.yap(k, `${soz} attı${!iki && n !== z ? `, ${n} kare gidiyor` : ''}`, 'dxzar', `${soz} attın${!iki && n !== z ? `, ${n} kare gidiyorsun` : ''}`); Object.assign(s, { hiz: 0, camur: 0, sis: 0, kelepce: 0, ciftHiz: 0 }); Object.assign(d, { kalan: 0, gitti: 0, adim: 'yuru', zarSon: soz });
  if (l.size > 1) d.kuyruk.push({ k, t: 'ayar', l: [...l].sort((x, y) => x - y) }); else d.kalan = n;
}
// ---- kuruluş
function hukumSecim(b, k) {
  const d = b.d; for (; k < b.n; k++) { if (d.s[k].h) continue; if (!b.m.koltuklar[k].bot) { d.sira = k; return; } hukumAl(b, k, b.sec(bosHukum(d))); }
  d.s.forEach((s, i) => { s.el = [HUKUM[s.h].im[0], b.sec(DUZ), b.sec(DUZ)]; b.ozel(i, `Elin: ${s.el.map((c) => KART[c][0]).join(', ')}.`, 'dxdiz'); gorevSor(b, i); }); d.ilk = b.tam(b.n); b.yaz(`${b.ad(d.ilk)} başlıyor.`); d.asama = 'hazir'; d.gelecek = d.ilk; d.adim = 'gec';
}
const bosHukum = (d) => Object.keys(HUKUM).filter((h) => !d.s.some((s) => s.h === h));
function hukumAl(b, k, h) { const H = HUKUM[h], c = H.hp + ((+b.ayar.can || 40) - 40); Object.assign(b.d.s[k], { h, al: H.al, ts: H.ts, can: c, tam: c, mor: H.mor, ord: Object.fromEntries(BIRIM.map((x, i) => [x, H.ord[i]])) }); b.yap(k, `hükümdarını seçti: ${H.ad}`, no_('dg', Object.keys(HUKUM).indexOf(h)), `${H.ad} oldun`); }

const A = (id, a, v = 'acik') => ({ id, ad: a, v, secenekler: [['acik', 'Açık'], ['kapali', 'Kapalı']] });
export default {
  id: 'demirtaht', ad: 'Demir Taht', surum: 20, tur: 'zar', ipucuYok: true, enAz: 2, enCok: 4, kisi: 2, sure: '30 dakika',
  ozet: 'Krallık yolunda ilerle, kaleleri al, rakiplerinin önüne sur dik. Rakip kaleyi yıkan ya da dört kaleyi tutan kazanır.',
  kurallar: [
    'Krallık yolu 40 karedir. Herkes Başkent\'ten başlar ve bir hükümdar seçer. Ana kalenin canı biterse elenirsin. Dört sahipsiz kaleyi bir tur boyunca elinde tutan da kazanır.',
    'Sıran gelince kalelerin ve arazilerin gelir verir. Zardan önce ve sonra kart oynar, barış önerirsin. Turda bir sur diker, bir bina kurar ya da yükseltirsin. 60 altına bir kart alabilirsin, aynı turda ikincisi 120, üçüncüsü 180 altındır. Zar atınca bastığın kare işler. İşin bitince turu bitirirsin.',
    'Suru bir rakibinin 2 ile 6 kare önüne dikersin. Çarpan rakip bir önceki karede durur, kalan adımları yanar. En çok üç surun olur, yan yana iki kareye sur dikilmez. Kendi surundan ve arkadaşının surundan geçersin.',
    ...SUR.map((x) => `${x[0]}: ${x[1]} altın, ${x[2]} taş, ${x[3]} can.${x[4] ? ` Çarpan ${x[4]} piyade yitirir${x[5] ? `, kalesi ${x[5]} hasar alır` : ''}.` : ''}`),
    'Her çarpma sura 5 hasar verir. İki kuşatma makinen varsa önündeki sura turda bir kez saldırabilirsin. İki kuşatma makinesi ve dört piyadesi olan çarparken 4 hasar daha verir.',
    'Sahipsiz kaleyi altınla ya da orduyla alırsın. Rakibin karesine basınca geçiş vergisi öder, kuşatır ya da değerinin iki katına devralırsın. 3. seviye yapı satın alınamaz.',
    'Kuşatma gücün: her piyade 1, her kuşatma makinesi 3. Garnizonun canını bitirirsen yapı senin olur. Kuşatma iki askerine mal olur.',
    'Kale 2. seviyeye 90 altın, 20 taşa, 3. seviyeye 130 altın, 30 taşa çıkar. Garnizonu 10, 16 ve 24 candır.',
    'Rakiple aynı karede durursan meydan savaşı olur: piyade ve okçu 1, süvari 2 güç. Kaybeden iki asker ve 30 altın yitirir.',
    'Asker önce piyadeden, sonra süvari, okçu ve kuşatma makinesinden eksilir. İki süvarin varsa zarına 1 ekleyebilirsin. Beş piyade ve üç okçu kalene gelen hasarı 1 azaltır.',
    'Moralin 80 ve üstündeyse saldırıların 2 fazla vurur. 30\'un altındaysa her tur bir piyade firar eder.',
    'Barış iki ya da üç tur sürer: saldırı ve meydan savaşı olmaz, iki taraf tur başı 30 altın alır. Bozan 25 moral ve 60 altın yitirir, üç tur antlaşma bozucu sayılır.',
    '30 tur dolarsa krallık puanı en yüksek olan kazanır: can, asker, her 20 altın 1, her yapı 5, her kale 15 fazla.',
    'Altının yetmezse borcun her 15 altını için bir asker, askerin de yoksa 1 can gider.',
    'Zindan\'a düşen bir tur bekler ya da fidye öder. Mühürlü Kader üç turda bir haritaya düşer, açılana dek içini kimse bilmez. Altı turda bir kızgın ejderha bir bölgeye iner; dört okçuyla ya da 60 altınla kovan 100 altın ve 15 moral alır.',
    'Herkesin bir gizli görevi vardır. Konsey, kart ve efsane karelerinde hükümdarının üç aşamalı hikâyesi çıkabilir.',
  ],
  cesitler: [
    ...Object.values(HUKUM).map((h) => [`Hükümdar: ${h.ad}`, `${h.hp} can, ${h.al} altın, ${h.ts} taş. ${h.ust}. ${h.zay}. ${h.fer}, üç turda bir: ${h.soz}.`]),
    ...Object.values(BINA).map((x) => [`Bina: ${x[0]}`, x.slice(1).map((y) => `${y[0]}, ${y[1]} altın: ${y[2]}`).join('. ') + '.']), ['Mevsimler', `Dört turda bir değişir. ${MEVSIM.map((x) => `${x[0]}: ${x[1]}`).join('. ')}.`],
    ['Takımlı', 'Dört kişiyle. Birer atlayarak oturanlar takımdır. Arkadaşının surundan ve karesinden bedava geçersin, ona altın ya da asker bırakabilirsin. Burçlar iki kaleye de kalkan verir.'],
  ],
  ayarlar: [
    { id: 'mod', ad: 'Mod', v: 'tek', secenekler: [['tek', 'Herkes tek başına'], ['takim', 'Takımlı']], goster: (a, n) => n === 4 }, { id: 'zafer', ad: 'Kazanma', v: 'yikim', secenekler: [['yikim', 'Kale yıkımı'], ['fetih', 'Üç kale tutmak da kazandırır'], ['sinir', '20 tur sonunda puan']] },
    { id: 'can', ad: 'Kale canı', v: '40', secenekler: [['30', '30, hızlı'], ['40', '40'], ['50', '50, uzun']] }, { id: 'zar', ad: 'Zar', v: 'tek', secenekler: [['tek', 'Tek zar'], ['cift', 'Çift zar']] }, A('baris', 'Barış'), A('mevsim', 'Mevsimler'),
  ],
  kur(b) {
    const y = {}; KARE.forEach((q, i) => { if (['arazi', 'kale', 'burc'].includes(q[1])) y[i] = { sahip: -1, sv: q[1] === 'kale' ? 1 : 0, bina: null, g: 0, sus: 0, calan: -1 }; });
    Object.assign(b.d, { takimli: b.ayar.mod === 'takim' && b.n === 4, y, sur: {}, tuzak: [], kader: -1, ejder: -1, turNo: 1, zam: 0, ateskes: 0, baris: {}, barisSon: {}, kiskirt: { tur: 0, kim: -1 }, hak: -1, kuyruk: [], asama: 'hukum', adim: '', ak: 0, tur: null, kalan: 0, gitti: 0 });
    b.d.s = b.m.koltuklar.map(() => ({ h: null, yer: 0, al: 0, ts: 0, can: 40, tam: 40, klk: 0, ord: { p: 0, o: 0, s: 0, k: 0 }, mor: 70, el: [], elendi: false, zindan: 0, ihanet: 0, fer: 0, pas: 0, tur: 0, gorev: 0, gorevDeg: 0, bitenG: [], say: { carp: 0, yik: 0, zindan: 0, baris: 0, ihanet: 0, tur: 0 }, ef: [], zn: 0, imza: 1, bedKart: [], bedSur: 0, yanHak: 0, kapiHak: 0, tunel: 0, ucus: 0, ikiTur: 0, ciftHiz: 0, hiz: 0, camur: 0, sis: 0, kelepce: 0, bekle: 0, kayma: 0, pul: 0, koru: 0, mizrak: 0, indirim: 0, harika: 0, hucre: 0, sorus: 0, maasYok: 0, araziYok: 0, tasYok: 0, fidye2: 0, pahali: null, engel: [], elci: [] }));
    Object.keys(y).forEach((i) => { y[i].g = garnizon(b.d, +i); }); hukumSecim(b, 0); ilerle(b);
  },
  hamleler(d, k, b) { return d.asama === 'hukum' ? bosHukum(d).map((x) => ({ k: 'hukum', x })) : d.asama === 'hazir' ? hazirlik(b, k) : d.kuyruk.length ? secenek(d, d.kuyruk[0], b) : []; },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k];
    if (d.asama === 'hukum') { hukumAl(b, k, h.x); hukumSecim(b, k + 1); } else if (d.asama !== 'hazir') cevap(b, k, h); else switch (h.k) {
      case 'kart': kartOyna(b, k, h); break; case 'ferman': ferman(b, k, h); break; case 'sur': { const [a, t] = surBedel(b, k, h.t, h.y); s.al -= a; s.ts -= t; s.bedSur = 0; d.tur.sur = true; surDik(b, k, h.t, h.y); break; } case 'bina': binaYap(b, k, h); break; case 'yukselt': kaleYuk(b, k); break; case 'yanhak': s.yanHak--; yanYap(b, k, h.y); break;
      case 'kartal': { const n = KARTBED * ++d.tur.kart; s.al -= n; b.yap(k, `${n} altına bir kart aldı`, 'dxvergi'); cek(b, k); break; }
      case 'survur': { d.tur.vurdu = true; const y = mod_(s.yer + 1); ihanet(b, k, d.sur[y].sahip); b.yap(k, 'önündeki sura saldırdı', 'dg02'); surVur(b, y, s.ord.k * (s.h === 'kocbasi' ? 4 : 3) + (s.mor >= 80 ? 2 : 0), k); break; }
      case 'kov': if (h.o === 'altin') s.al -= 60; d.ejder = -1; b.yap(k, 'ejderhayı kovdu', 'dxkov'); ver(b, k, { al: 100, mor: 15 }); break; case 'baris': d.tur.teklif = true; b.yap(k, `${b.ad(h.h)} oyuncusuna ${h.n} turluk barış önerdi`, 'dxgorev'); d.kuyruk.push({ k: h.h, t: 'baris', kim: k, n: h.n }); break;
      case 'sicra': s.kapiHak = 0; sicra(b, k, h.y); break; case 'fidye': { const n = fidye(d, k); s.al -= n; Object.assign(s, { zindan: 0, fidye2: 0 }); rakip(d, k).forEach((i) => { d.s[i].say.zindan++; }); b.yap(k, `${n} altın fidye ödedi, Zindan'dan çıktı`, 'dxfidye'); break; }
      case 'zar': zarAt(b, k); break; case 'bekle': d.tur.atti = true; d.tur.kald = !!s.zindan; break; case 'bitir': d.adim = 'son'; break; default:
    }
    ilerle(b);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b); if (l.length === 1 || d.asama === 'hukum') return b.sec(l); const s = d.s[k], son = l[l.length - 1], K = KISILIK[HUKUM[s.h].kis];
    if (d.asama === 'ayar') return z ? [...l].sort((x, y) => gidis(b, k, y.n) - gidis(b, k, x.n))[0] : b.sec(l); if (d.asama === 'at') return z ? [...l].sort((x, y) => KART[x.c][2] - KART[y.c][2])[0] : b.sec(l);
    if (d.asama === 'baris') { const q = d.kuyruk[0], o = d.s[q.kim], p = (HUKUM[s.h].kis === 'kusat' ? 0.2 : HUKUM[s.h].kis === 'tuccar' ? 0.8 : 0.5) + (s.can < o.can - 8 ? 0.25 : 0) - (o.can < 12 ? 0.5 : 0); return b.r() < p ? l[0] : l[1]; }
    if (z === 0 && d.asama === 'hazir') { const o = l.slice(0, -1).filter((h) => h.k !== 'baris'); return o.length && b.r() < 0.4 ? b.sec(o) : son; } if (z === 0 && b.r() < 0.3) return b.sec(l);
    const dene = (h) => { let t = 0; const kac = h && ['konsey', 'zincir'].includes(d.asama) ? 5 : 1; for (let i = 0; i < kac; i++) { const y = kopyaMasa(b, 11 + i * 7717 + d.turNo * 5 + l.length); if (h) this.oyna(y, k, h); t += deger(y, k, K); } return t / kac; };
    if (d.asama !== 'hazir') return l.map((h) => [dene(h) + b.r() * (z === 2 ? 0.1 : 1), h]).sort((x, y) => y[0] - x[0])[0][1];
    const once = dene(null), grup = {}; let en = 0.6, iyi = son; for (const h of b.karistir(l.slice(0, -1))) {
      const a = `${h.k}${h.c || ''}${h.t ?? ''}`; if ((grup[a] = (grup[a] || 0) + 1) > 7) continue; if (h.k === 'baris') { if (b.r() < (HUKUM[s.h].kis === 'tuccar' ? 0.35 : HUKUM[s.h].kis === 'kusat' ? 0.03 : 0.12) / rakip(d, k).length) return h; continue; }
      const g = dene(h) - once + b.r() * (z === 2 ? 0.2 : 1.5) + (h.k === 'kart' ? kartEk(b, k, h) : h.k === 'kartal' && s.al > 250 ? 1.5 : 0); if (g > en) { en = g; iyi = h; }
    } return iyi;
  },
  gorunum(b, k) { return gorunum(this, b, k); },
};
// ---- bilgisayarın masaya bakışı
const kartEk = (b, k, h) => { const d = b.d, s = d.s[k]; return { k6: 2.2, k14: rakipSur(d, k).some((y) => ileri(s.yer, y) && ileri(s.yer, y) <= 6) ? 4 : -4, k15: rakipSur(d, k).some((y) => ileri(s.yer, y) && ileri(s.yer, y) <= 6) ? 4 : -4, k21: -1, k27: -1, k29: 0, k34: -2, k39: 1.5, k40: 2, i6: s.el.some((c) => ['k12', 'k17'].includes(c)) ? 2 : 0, i11: 1, i12: -1, i15: 1, i17: 2, i21: 2, i22: 3, k30: 0, k20: 1.5, k26: 0.5, k32: 1 }[h.c] || 0; };
function deger(b, k, K) {
  const d = b.d, kis = mevsim(b) === 3, kalan = Math.min(1, (TUR_SINIRI - d.turNo) / 12), bir = (i, W) => {
    const s = d.s[i]; if (s.elendi) return -80; let t = s.can * 1.5 - (s.can < 12 ? (12 - s.can) * 2.5 : 0) + s.klk * 0.8 + Math.min(s.al, 200) * 0.045 * W.altin + Math.min(Math.max(0, s.al - 200), 300) * 0.012 + Math.max(0, s.al - 500) * 0.002 + Math.min(s.ts, 60) * 0.05 + (s.ord.p * 1 + s.ord.o * 1.2 + s.ord.s * 1.9 + s.ord.k * 3) * W.asker + (s.ord.p >= 5 && s.ord.o >= 3 ? 2 : 0) + (s.ord.k >= 2 && s.ord.p >= 4 ? 2 : 0) + s.mor * 0.05 + (s.mor >= 80 ? 2 : s.mor < 30 ? -4 : 0) + Math.min(s.el.length, 3) * 1.6 + Math.max(0, s.el.length - 3) * 0.4 - s.zindan * 5 - s.ihanet - s.camur - s.sis - s.kelepce * 1.5 - s.maasYok * 2 - s.bekle * 4 - s.fer * 0.4 + s.bedSur * 2 + s.yanHak * 1.5 + s.tunel * 2 + s.kapiHak * 2 + s.indirim + s.harika * 6 + (s.pul ? 1 : 0) + s.sorus;
    for (const y of yapilar(d, i)) { const q = d.y[y], u = tip(y); if (u === 'kale') t += (11 + (q.sv - 1) * 5) * W.kale * Math.max(0.5, kalan) + (yapilar(d, i, 'kale').length > 2 ? 4 : 0) - (q.calan >= 0 ? 2 : 0); else if (u === 'burc') t += 7 * W.burc * Math.max(0.4, kalan) - q.sus * 3; else { const g = GELIR[y]; t += (3 + g[0] * 0.14 + g[1] * 0.1) * Math.max(0.3, kalan); if (q.bina) t += { t: [4.5, 9.5, 17], k: [4, 9, 15], o: [4 * W.burc, 9 * W.burc, 15 * W.burc], m: [4 * W.saldir, 9 * W.saldir, 16 * W.saldir] }[q.bina][q.sv - 1] * Math.max(0.3, kalan); } }
    for (const y of surlar(d, i)) { const q = d.sur[y], on = rakip(d, i).map((r) => ileri(d.s[r].yer, y)).filter((a) => a > 0), u = Math.min(40, ...on); t += (u <= 6 ? 4 - Math.abs(u - 2) * 0.3 : u <= 12 ? 2 : 0.8) * W.sur * [0.8, 1.15, 1.6][q.t] + q.can * 0.12 + (q.yan ? 1.5 : 0) + q.ok * 0.5; } return t;
  };
  const r = hepsi(d).filter((i) => !dost(d, i, k)), a = hepsi(d).filter((i) => i !== k && dost(d, i, k)), DUZK = KISILIK.kaos;
  return bir(k, K) + (kis ? 0 : 0) + a.reduce((t, i) => t + bir(i, DUZK), 0) * 0.7 - (r.length ? r.reduce((t, i) => t + bir(i, DUZK), 0) / r.length : 0) * 1.15 * K.saldir;
}
function gidis(b, k, n) {
  const d = b.d, s = d.s[k]; let y = s.yer; for (let i = 0; i < n; i++) { const x = mod_(y + 1), q = d.sur[x]; if (q && !dost(d, q.sahip, k) && !d.tur.gec && !s.tunel && !s.ucus && !(['gul', 'ejder'].includes(s.h) && !s.pas)) return -2 - q.t * 2 + n * 0.01; y = x; }
  const t = tip(y), q = d.y[y]; if (d.kader === y) return 4; if (q) { if (q.sahip < 0) return s.al >= KARE[y][2] ? (t === 'kale' ? 12 : t === 'burc' ? 7 : 6) : 0; if (dost(d, q.sahip, k)) return t === 'kale' ? 3 : q.bina === 'm' ? 6 : 1.5; return -vergi(d, y) * 0.06 - (q.bina === 'o' ? q.sv * 2 : 0) + (kusatGuc(b, k) >= q.g ? 9 : 0); } return { 10: -6, 34: -2, 20: 3, 9: 3, 19: 3, 0: 1, 30: 2 }[y] ?? (t === 'kart' ? 3 : t === 'konsey' ? 2.5 : 1.5);
}
// ---- ekran
const DUG = { yukselt: ['Yükselt', 'Yükseltme'], lonca: ['30 altına iki karttan seç', 'Bedava bir kart çek'], baris: ['Kabul et', 'Geri çevir'] };
function gorunum(O, b, k) {
  const d = b.d, s = d.s[k], benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? O.hamleler(d, k, b) : [], ey = [], bol = [], secimde = d.asama === 'hukum', H = HUKUM[s.h], hazir = benim && d.asama === 'hazir';
  const kim = (i) => (i === k ? 'senin' : dost(d, i, k) ? `${b.ad(i)}, arkadaşın` : `sahibi ${b.ad(i)}`), kisi = (i) => (i === k ? 'sen' : b.ad(i));
  const orduSoz = (i) => BIRIM.filter((a) => d.s[i].ord[a]).map((a) => `${d.s[i].ord[a]} ${BIRIMAD[a]}`).join(', ') || 'ordusu yok';
  const ozet = (i) => { const q = d.s[i]; return liste([`${q.can} can`, q.klk && `${q.klk} kalkan`, `${q.al} altın`, `${q.ts} taş`]); };
  const durumlar = (i) => { const q = d.s[i]; return [q.zindan && 'Zindan\'da', q.ihanet && `${q.ihanet} tur antlaşma bozucu`, q.camur && 'sonraki zarı 2 eksik', q.sis && 'sonraki zarı yarım', q.kelepce && 'kelepçeli, zarı en çok 2', q.bekle && 'karantinada', q.maasYok && 'sonraki tur altın geliri yok', q.koru && 'yağmaya karşı korunuyor', q.pul && 'yarı hasar alıyor', i !== k && pakt(d, k, i) && `${pakt(d, k, i).son - d.turNo + 1} tur barış`].filter(Boolean); };
  const surSoz = (y) => { const q = d.sur[y]; return `${surAd(q)}, ${kim(q.sahip)}, ${q.can} can`; }, yapiSoz = (y) => { const q = d.y[y], t = tip(y); return liste([q.sahip < 0 ? `sahipsiz, ${KARE[y][2]} altın` : kim(q.sahip), q.bina && kucuk(BINA[q.bina][q.sv][0]), t === 'kale' && q.sv > 1 && `${q.sv}. seviye`, q.sahip >= 0 && !dost(d, q.sahip, k) && vergi(d, y) && `vergisi ${vergi(d, y)}`]); };
  const kareE = (y) => { const g = canli(d).filter((i) => d.s[i].yer === y); return { id: y, e: d.sur[y] ? `Sur, ${y}, ${ad(y)}` : `${y}, ${ad(y)}`, deger: liste([d.sur[y] && surSoz(y), g.length && `burada ${g.map(kisi).join(', ')}`, d.kader === y && 'Mühürlü Kader', d.ejder >= 0 && bolge(y) === d.ejder && 'ejderha bölgesi', d.tuzak.some((q) => q.y === y && dost(d, q.kim, k)) && 'gizli hendeğin', d.y[y] && yapiSoz(y), KARE[y][3]]) }; };
  const uzak = (y) => { const r = rakip(d, k).map((i) => [i, ileri(d.s[i].yer, y)]).filter((x) => x[1] > 0 && x[1] <= 6).sort((p, q) => p[1] - q[1])[0]; return r ? `${b.ad(r[0])} oyuncusunun ${r[1]} kare önü` : ''; }, yerSoz = (y) => liste([`${y}, ${ad(y)}`, uzak(y)]);
  const hedefSoz = (i) => liste([buyuk(b.ad(i)), `${d.s[i].can} can`, d.s[i].klk && `${d.s[i].klk} kalkan`, kirar(d, k, i) && 'barış bozulur']);
  const yol = (h) => (h.h !== undefined ? hedefSoz(h.h) : h.n !== undefined ? `${h.n} kare geri, ${ad(mod_(s.yer - h.n))}` : h.o ? { altin: '25 taşı 60 altına çevir', kalkan: '40 altını 5 kalkana çevir' }[h.o] : h.y !== undefined ? (d.sur[h.y] ? `${h.y}. karedeki ${surSoz(h.y)}${kirar(d, k, d.sur[h.y].sahip) ? ', barış bozulur' : ''}` : d.y[h.y] && d.y[h.y].sahip >= 0 && !['k6'].includes(h.c) ? `${ad(h.y)}, ${yapiSoz(h.y)}` : yerSoz(h.y)) : 'Oyna');
  const oge = (id, e, deger, o, soru) => { const cok = o.length > 1 || (o[0] && Object.keys(o[0]).some((x) => 'hyno'.includes(x))); return { id, e: `${benim && !o.length ? 'Oynanmaz, ' : ''}${e}`, deger, h: o.length && !cok ? o[0] : undefined, secenek: cok ? o.map((h) => ({ e: yol(h), h })) : undefined, soru: soru || e }; };
  const sec = (a, og) => bol.push({ ad: a, no: d.asama, tur: 'liste', el: true, ogeler: og }), ana = (e, h) => ey.push({ e, h, ana: true }), ek = (e, h) => ey.push({ e, h });
  const q0 = d.kuyruk[0], K = s.h && d.y[s.yer]; let durum = s.elendi ? 'Elendin, oyunu izliyorsun' : s.h ? [`${s.yer}, ${ad(s.yer)}`, ozet(k), `ordu ${ordu(s)}`, `moral ${s.mor}`, ...durumlar(k)].join(', ') : '', kisa = durum;
  const al = (n) => `${n}, sende ${s.al}`;
  if (secimde) durum = kisa = benim ? 'Hükümdarını seç' : `${b.ad(d.sira)} hükümdarını seçiyor`; else if (benim && !hazir) durum = kisa = {
    gorev: () => 'Gizli görevini seç', ayar: () => `${d.zarSon} attın. Nereye gideceğini seç`, at: () => `Elinde ${s.el.length} kart var, ${s.el.length - EL} tanesini at`, sahipsiz: () => `${ad(s.yer)} sahipsiz. ${al(`${KARE[s.yer][2]} altın`)}${tip(s.yer) === 'kale' ? `. Garnizonu ${K.g}, kuşatma gücün ${kusatGuc(b, k)}` : ''}`,
    yapi: () => `${ad(s.yer)}, ${kim(K.sahip)}. ${vergi(d, s.yer) ? `Geçiş vergisi ${al(`${vergi(d, s.yer)} altın`)}. ` : ''}Garnizonu ${K.g}, kuşatma gücün ${kusatGuc(b, k)}`, yukselt: () => { const [a, t] = kaleBedel(b, k, s.yer); return `${ad(s.yer)} senin. ${a} altın, ${t} taşa ${K.sv + 1}. seviyeye yükseltilsin mi, sende ${s.al} altın, ${s.ts} taş`; }, bina: () => `${ad(s.yer)} senin. Bina kurulsun mu, sende ${s.al} altın`, destek: () => `${ad(s.yer)}, ${kim(K.sahip)}. Destek bırakabilirsin`,
    konsey: () => `Konsey: ${KONSEY[q0.i][0]}`, zincir: () => `${ZINCIR[s.h][0]}: ${ZINCIR[s.h][s.zn + 1][0]}`, hedef: () => 'Kime karşı olduğunu seç', surkoy: () => `Bedava ${SUR[q0.s][0]}. Dikeceğin kareyi seç`, alim: () => `${ad(s.yer)}. ${s.al} altının, ${ordu(s)} askerin var`, pazar: () => `Kervansaray. ${s.al} altının, ${s.ts} taşın var`, ejder: () => `Ejderha Geçidi. Bir suru ya da kaleyi yaktırabilirsin, ${s.al} altının var`,
    simya: () => `Simyacı Kulesi. ${s.h === 'simyaci' ? 'Sana bedava' : `Her iş ${al('40 altın')}`}`, sifa: () => `Şifahane. ${al('25 altın')}`, lonca: () => `Tüccar Loncası. ${s.al} altının var`, loncasec: () => 'İki karttan birini seç', kapi: () => `Kuşatma Kapısı. ${s.h === 'amiral' ? 'Sana bedava' : al('50 altın')}. Sıçrayacağın kaleyi seç`, baris: () => `${b.ad(q0.kim)} ${q0.n} turluk barış öneriyor. ${ozet(q0.kim)}`,
  }[d.asama]();
  if (benim && DUG[d.asama]) { ana(DUG[d.asama][0], l[0]); ek(DUG[d.asama][1], l[1]); } else if (benim && !secimde) {
    const gec = l.find((h) => h.k === 'hayir'), kalan = l.filter((h) => h !== gec), satir = (id, e, deger, h) => ({ id, e, deger, h });
    switch (d.asama) {
      case 'hazir': { const x = l[l.length - 1]; if (l.some((h) => h.k === 'survur')) ek('Önündeki sura saldır', { k: 'survur' }); l.filter((h) => h.k === 'kov').forEach((h) => ek(h.o === 'okcu' ? 'Ejderhayı okçularla kov' : 'Ejderhayı 60 altınla kov', h)); if (l.some((h) => h.k === 'fidye')) ek(`${fidye(d, k)} altın fidye öde`, { k: 'fidye' }); l.filter((h) => h.k === 'yukselt').forEach((h) => ek('Bu kaleyi yükselt', h)); ana({ zar: 'Zar at', bekle: 'Bu tur bekle', bitir: 'Turu bitir' }[x.k], x); break; }
      case 'gorev': sec('Görevler', l.map((h) => satir(h.i, GOREV[h.i][0], `${GOREV[h.i][1]}. Ödülü: ${GOREV[h.i][2]}`, h))); break; case 'at': case 'loncasec': break; case 'hedef': kalan.forEach((h) => ek(hedefSoz(h.h), h)); break;
      case 'ayar': sec('Gideceğin kareler', l.map((h) => { let y = s.yer, dur = -1; for (let i = 0; i < h.n; i++) { const x = mod_(y + 1), q = d.sur[x]; if (q && !dost(d, q.sahip, k)) { dur = x; break; } y = x; } const x = kareE(mod_(s.yer + h.n)); return satir(h.n, `${h.n} kare, ${ad(mod_(s.yer + h.n))}`, dur >= 0 ? `yolda sur var: ${dur}. kare, ${surSoz(dur)}` : x.deger, h); })); break;
      case 'sahipsiz': kalan.forEach((h) => (h.k === 'al' ? ana('Al', h) : ek('Kuşat', h))); break; case 'yapi': l.forEach((h) => (h.k === 'ode' ? ana(vergi(d, s.yer) ? 'Vergiyi öde' : 'Geç', h) : ek(h.k === 'kusat' ? `Kuşat${kirar(d, k, K.sahip) ? ', barış bozulur' : ''}` : `${deger_(d, s.yer) * 2} altına devral`, h))); break;
      case 'bina': sec('Binalar', kalan.map((h) => { const x = BINA[h.t][K.sv + 1]; return satir(h.t, `${x[0]}, ${binaBedel(b, k, h.y, h.t)} altın`, x[2], h); })); break; case 'destek': kalan.forEach((h) => ek(h.k === 'altin' ? '50 altın bırak' : '2 piyade bırak', h)); break;
      case 'konsey': sec('Seçenekler', kalan.map((h) => satir(h.o, KONSEY[q0.i][h.o + 1][0], KONSEY[q0.i][h.o + 1][1], h))); break; case 'zincir': sec('Seçenekler', kalan.map((h) => { const x = ZINCIR[s.h][s.zn + 1][h.o + 1]; return satir(h.o, x[0], x[1], h); })); break; case 'surkoy': sec('Kareler', kalan.map((h) => satir(h.y, `${h.y}, ${ad(h.y)}`, uzak(h.y), h))); break;
      case 'alim': case 'pazar': { const as = kalan.filter((h) => h.k === 'al').map((h) => { const [x, t, c] = ALIM[s.yer][h.i], a = BIRIM.find((z) => x[z]); return satir(`a${h.i}`, `${x[a]} ${BIRIMAD[a]}, ${askerBedel(b, k, a, t)} altın${c ? `, ${c} taş` : ''}`, x.hiz ? 'sonraki zarın 1 fazla' : '', h); }), yn = kalan.filter((h) => h.k === 'yenile'); kalan.filter((h) => h.k === 'takas').forEach((h) => as.push(satir(h.o, h.o === 'altin' ? '20 taş ver, 35 altın al' : '40 altın ver, 20 taş al', '', h))); if (yn.length) as.push({ id: 'yn', e: 'Kart yenile, 20 altın', deger: '', secenek: yn.map((h) => ({ e: KART[h.c][0], h })), soru: 'Değiştireceğin kart' }); kalan.filter((h) => h.k === 'gorevdeg').forEach((h) => as.push(satir('gd', 'Gizli görevini değiştir, 30 altın', '', h))); sec('Satılanlar', as); break; }
      case 'ejder': sec('Hedefler', kalan.map((h) => satir(`${h.o}${h.h ?? ''}y${h.y ?? ''}`, h.h !== undefined ? hedefSoz(h.h) : yol(h), h.o === 'al' ? `${s.h === 'ejder' ? 30 : 60} altın, 4 hasar` : `${s.h === 'ejder' ? 1 : 2} piyade, 4 hasar`, h))); break; case 'simya': sec('İşler', kalan.map((h) => satir(`${h.k}${h.y ?? ''}`, h.k === 'tamir' ? '5 can tamir' : h.k === 'kart' ? 'Özel bir kart' : `${h.y}. karedeki surunu yanan sur yap`, '', h))); break;
      case 'sifa': kalan.forEach((h) => ek(h.k === 'moral' ? '15 moral al' : `4 can tamir${tamirBedel(b, 25) > 25 ? `, ${tamirBedel(b, 25)} altın` : ''}`, h)); break; case 'kapi': sec('Kaleler', kalan.map((h) => satir(h.y, `${h.y}, ${ad(h.y)}`, yapiSoz(h.y), h))); break; default:
    }
    if (gec) ek({ alim: 'Bitir', pazar: 'Bitir', sahipsiz: 'Alma', surkoy: 'Dikme', bina: 'Kurma' }[d.asama] || 'Geç', gec);
    if (d.asama === 'sahipsiz' || d.asama === 'yapi') ey.sort((x, y) => (x.ana ? 1 : 0) - (y.ana ? 1 : 0));
  }
  if (secimde) { if (benim) sec('Hükümdarlar', l.map((h) => { const x = HUKUM[h.x]; return { id: h.x, e: x.ad, deger: `${x.hp} can, ${x.al} altın, ${x.ts} taş. ${x.ust}. ${x.zay}. ${x.fer}: ${x.soz}`, h }; })); } else {
    const rk = (i) => (i < 0 ? 0 : i === k ? 1 : dost(d, i, k) ? 2 : 3);
    bol.push({ ad: 'Krallık', tur: 'krallik', kareler: KARE.map((q, y) => [q[1], d.y[y] ? rk(d.y[y].sahip) : 0, d.y[y] ? d.y[y].sv : 0]), surlar: Object.keys(d.sur).map((y) => [+y, rk(d.sur[y].sahip), d.sur[y].t]), kader: d.kader, ejder: d.ejder, mevsim: mevsim(b), piyonlar: canli(d).map((i) => ({ y: d.s[i].yer, r: rk(i) })) });
    if (!s.elendi && (!benim || ['hazir', 'at', 'loncasec'].includes(d.asama))) {
      const lo = d.asama === 'loncasec' && benim, say = {}; (lo ? q0.l : s.el).forEach((c) => { say[c] = (say[c] || 0) + 1; }); const sirala = 'IKSTE';
      bol.push({ ad: lo ? 'Kartlar' : `Elin, ${s.el.length} kart`, no: 'el', tur: 'liste', el: true, bos: 'Elinde kart yok', ogeler: Object.keys(say).sort((x, y) => sirala.indexOf(KART[x][1]) - sirala.indexOf(KART[y][1]) || x.localeCompare(y)).map((c) => { const at = l.find((h) => ['at', 'loncasec'].includes(h.k) && h.c === c), o = l.filter((h) => h.k === 'kart' && h.c === c), e = `${KART[c][0]}, ${kartBedel(s, c)} altın${say[c] > 1 ? `, ${say[c]} tane` : ''}`, g = `${KTUR[KART[c][1]]}. ${KART[c][3]}`; return at ? { id: c, e, deger: g, h: at } : oge(c, e, g, o, KART[c][0]); }) });
      const kr = [], fr = l.filter((h) => h.k === 'ferman'); if (!lo && d.asama !== 'at') bol.push({ ad: 'Ferman', no: 'guc', tur: 'liste', el: true, ogeler: [oge('fr', H.fer, `${buyuk(H.soz)}. ${s.fer ? `${s.fer} tur sonra` : 'Hazır'}`, fr)] });
      [0, 1, 2].forEach((t) => { const o = l.filter((h) => h.k === 'sur' && h.t === t), [a, c] = surBedel(b, k, t, -1); if (hazir && o.length) kr.push({ id: `s${t}`, e: `${SUR[t][0]} dik`, deger: a || c ? `${a} altın, ${c} taş, ${SUR[t][3]} can` : 'bedava', secenek: o.map((h) => ({ e: yerSoz(h.y), h })), soru: SUR[t][0] }); });
      const yh = l.filter((h) => h.k === 'yanhak'); if (yh.length) kr.push({ id: 'yh', e: 'Bir surunu yanan sur yap', deger: 'bedava', secenek: yh.map((h) => ({ e: yol(h), h })), soru: 'Yanan sur' }); const sc = l.filter((h) => h.k === 'sicra'); if (hazir && sc.length) kr.push({ id: 'sc', e: 'Bir kaleye sıçra', deger: 'bedava', secenek: sc.map((h) => ({ e: `${h.y}, ${ad(h.y)}`, h })), soru: 'Kuşatma Kapısı' });
      if (l.some((h) => h.k === 'kartal')) kr.unshift({ id: 'ka', e: 'Kart al', deger: `${KARTBED * (d.tur.kart + 1)} altın`, h: { k: 'kartal' } });
      const br = l.filter((h) => h.k === 'baris'); if (br.length) kr.push({ id: 'br', e: 'Barış öner', deger: 'iki taraf tur başı 30 altın alır', secenek: br.map((h) => ({ e: `${b.ad(h.h)}, ${h.n} tur`, h })), soru: 'Barış öner' });
      if (s.gorev) kr.push({ id: 'gv', e: `Gizli görevin, ${GOREV[s.gorev - 1][0]}`, deger: `${GOREV[s.gorev - 1][1]}. Şu an ${gorevSay(d, k)}, gereken ${GOREV[s.gorev - 1][3]}. Ödülü: ${GOREV[s.gorev - 1][2]}` });
      kr.push({ id: 'hk', e: H.ad, deger: `${H.ust}. ${H.zay}` }, { id: 'or', e: `Ordun, ${ordu(s)} asker`, deger: orduSoz(k) });
      yapilar(d, k).forEach((y) => { const q = d.y[y], o = l.filter((h) => h.k === 'bina' && h.y === y); kr.push({ id: `y${y}`, e: `${y}, ${ad(y)}`, deger: liste([q.bina ? `${kucuk(BINA[q.bina][q.sv][0])}, ${BINA[q.bina][q.sv][2]}` : KARE[y][3], tip(y) === 'kale' && `${q.sv}. seviye`, `garnizonu ${q.g}`]), secenek: o.length ? o.map((h) => { const x = BINA[h.t][q.sv + 1]; return { e: `${x[0]}, ${binaBedel(b, k, y, h.t)} altın, ${x[2]}`, h }; }) : undefined, soru: ad(y) }); });
      surlar(d, k).forEach((y) => kr.push({ id: `u${y}`, e: `${y}. karedeki surun`, deger: `${surAd(d.sur[y])}, ${d.sur[y].can} can${d.sur[y].ok ? ', okçulu' : ''}` })); d.tuzak.filter((q) => q.kim === k).forEach((q) => kr.push({ id: `t${q.y}`, e: `${q.y}. karede gizli hendeğin`, deger: ad(q.y) }));
      bol.push({ ad: 'Krallığın', no: 'kral', tur: 'liste', el: true, ogeler: kr });
    }
    if (!s.elendi) bol.push({ ad: 'Önündeki kareler', no: 'on', tur: 'liste', kapali: benim && !hazir, ogeler: Array.from({ length: b.ayar.zar === 'cift' ? 12 : 7 }, (_, i) => ({ ...kareE(mod_(s.yer + i + 1)), id: `o${i}` })) });
    bol.push({ ad: 'Krallıklar', no: 'krallar', tur: 'liste', kapali: true, ogeler: hepsi(d).map((i) => ({ id: i, e: `${i === k ? 'Sen' : b.ad(i)}, ${HUKUM[d.s[i].h].ad}`, deger: d.s[i].elendi ? 'elendi' : liste([`${d.s[i].yer}, ${ad(d.s[i].yer)}`, ozet(i), orduSoz(i), `moral ${d.s[i].mor}`, `${d.s[i].el.length} kart`, `${yapilar(d, i, 'kale').length} kale`, `${surlar(d, i).length} sur`, ...durumlar(i), d.takimli && i !== k ? (dost(d, i, k) ? 'takım arkadaşın' : 'rakip') : '']) })) });
    bol.push({ ad: 'Bütün harita', no: 'harita', tur: 'liste', kapali: true, ogeler: KARE.map((_, y) => kareE(y)) });
  }
  const olaylar = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])).slice(-3).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' ');
  return {
    durum, kisa, basa: benim && !hazir ? `${d.asama}${b.m.hamleNo}` : undefined, sahne: secimde || mevsim(b) < 1 ? undefined : ['', 'yaz', 'guz', 'kis'][mevsim(b)], eylemler: ey, bolgeler: bol,
    okumalar: secimde || !s.h ? undefined : [['Bulunduğum kare ve önüm', [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = kareE(mod_(s.yer + i)); return `${x.e}: ${x.deger}`; }).join('. ') + '.'], ['Kendi krallığım', `${H.ad}. ${ozet(k)}. ${buyuk(orduSoz(k))}. Moral ${s.mor}. ${yapilar(d, k).length ? `Yapıların: ${yapilar(d, k).map(ad).join(', ')}` : 'Yapın yok'}. ${surlar(d, k).length ? `Surların: ${surlar(d, k).map((y) => `${y}. kare`).join(', ')}` : 'Surun yok'}.`], ['Rakipler', `${rakip(d, k).map((i) => `${b.ad(i)}: ${d.s[i].yer}, ${ad(d.s[i].yer)}, ${ozet(i)}, ordu ${ordu(d.s[i])}, kaleleri ${yapilar(d, i, 'kale').map(ad).join(', ') || 'yok'}`).join('. ')}.`], ['Son üç olay', olaylar]],
    oyuncular: d.s.map((q, i) => (!q.h ? 'seçiyor' : secimde ? HUKUM[q.h].ad : q.elendi ? 'elendi' : `${q.can} can, ${q.yer}. kare, ${q.al} altın`)),
    bilgi: [`${d.turNo}. tur`, mevsim(b) >= 0 && MEVSIM[mevsim(b)][0], d.ejder >= 0 && `Ejderha: ${BOLGE[d.ejder]}`].filter(Boolean).join('. '),
  };
}
