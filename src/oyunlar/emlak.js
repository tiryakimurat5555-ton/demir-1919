// Emlak Turu: şehirleri gez, tapu al, ev kur, kira topla.
const GRUP = ['Kahverengi', 'Turkuaz', 'Pembe', 'Turuncu', 'Kırmızı', 'Sarı', 'Yeşil', 'Lacivert'];
const S = (ad, g, f, k) => ({ ad, tur: 'sehir', g, f, k });
const G = (ad) => ({ ad, tur: 'gar', f: 200 });
export const KARELER = [
  { ad: 'Başlangıç', tur: 'bas' }, S('Kars', 0, 60, 4), S('Ardahan', 0, 70, 5), { ad: 'Sürpriz', tur: 'kart' }, G('Haydarpaşa Garı'),
  S('Sinop', 1, 100, 7), S('Kastamonu', 1, 100, 7), { ad: 'Belediye vergisi', tur: 'vergi', f: 100 }, S('Bartın', 1, 120, 9), { ad: 'Sürpriz', tur: 'kart' },
  { ad: 'Ziyaretçi durağı', tur: 'bos' }, S('Mardin', 2, 140, 11), { ad: 'Elektrik İdaresi', tur: 'idare', f: 150 }, S('Şanlıurfa', 2, 140, 11), S('Gaziantep', 2, 160, 13),
  G('Sirkeci Garı'), S('Konya', 3, 180, 15), { ad: 'Sürpriz', tur: 'kart' }, S('Kayseri', 3, 180, 15), S('Nevşehir', 3, 200, 17),
  { ad: 'Çay bahçesi', tur: 'bos' }, S('Rize', 4, 220, 19), S('Artvin', 4, 220, 19), { ad: 'Sürpriz', tur: 'kart' }, S('Trabzon', 4, 240, 21),
  G('Alsancak Garı'), S('Edirne', 5, 260, 23), S('Eskişehir', 5, 260, 23), { ad: 'Su İdaresi', tur: 'idare', f: 150 }, S('Bursa', 5, 280, 25),
  { ad: 'Nezarete git', tur: 'git' }, S('Muğla', 6, 300, 27), S('Antalya', 6, 300, 27), { ad: 'Sürpriz', tur: 'kart' }, S('İzmir', 6, 320, 30),
  G('Ankara Garı'), S('Ankara', 7, 360, 38), { ad: 'Emlak vergisi', tur: 'vergi', f: 150 }, S('İstanbul', 7, 400, 50), { ad: 'Sürpriz', tur: 'kart' },
];
const KATSAYI = [1, 5, 13, 30, 38, 46];
const evF = (g) => 50 * (Math.floor(g / 2) + 1);
const grupta = (g) => KARELER.map((x, i) => i).filter((i) => KARELER[i].g === g);
const tapular = (d, k) => KARELER.map((_, i) => i).filter((i) => d.sahip[i] === k);
const takim = (d, i) => KARELER[i].tur === 'sehir' && grupta(KARELER[i].g).every((x) => d.sahip[x] === d.sahip[i]);
export function kira(d, i, zar) {
  const x = KARELER[i], s = d.sahip[i];
  if (x.tur === 'gar') return 25 * 2 ** (tapular(d, s).filter((y) => KARELER[y].tur === 'gar').length - 1);
  if (x.tur === 'idare') return zar * (tapular(d, s).filter((y) => KARELER[y].tur === 'idare').length === 2 ? 10 : 4);
  const e = d.ev[i];
  return e ? x.k * KATSAYI[e] : x.k * (takim(d, i) ? 2 : 1);
}
const servet = (d, k) => (d.batti[k] ? 0 : d.pul[k] + tapular(d, k).reduce((a, i) => a + (d.ipotek[i] ? KARELER[i].f / 2 : KARELER[i].f) + d.ev[i] * (KARELER[i].tur === 'sehir' ? evF(KARELER[i].g) : 0), 0));
const KART = [
  ['Eski bir borcun geri ödendi, 100 lira al', (b, k) => ver(b, k, 100)],
  ['Bulmaca yarışmasında ikinci oldun, 50 lira al', (b, k) => ver(b, k, 50)],
  ['Halk konserinden pay geldi, 150 lira al', (b, k) => ver(b, k, 150)],
  ['Çatı tamiri için 80 lira öde', (b, k) => ode(b, k, 80)],
  ['Telefonunun ekranı kırıldı, 60 lira öde', (b, k) => ode(b, k, 60)],
  ['Doğum günün, herkesten 25 lira al', (b, k) => { for (let i = 0; i < b.n; i++) if (i !== k && !b.d.batti[i]) { ode(b, i, 25); ver(b, k, 25); } }],
  ['Masaya çay ısmarladın, herkese 20 lira öde', (b, k) => { for (let i = 0; i < b.n; i++) if (i !== k && !b.d.batti[i]) { ode(b, k, 20); ver(b, i, 20); } }],
  ['Başlangıca ilerle, 200 lira al', (b, k) => { b.d.yer[k] = 0; ver(b, k, 200); }],
  ['Üç kare geri git', (b, k) => { b.d.yer[k] = (b.d.yer[k] + 37) % 40; return var_(b, k, 0); }],
  ['Trene bindin, sonraki gara git', (b, k) => { const d = b.d; let i = d.yer[k]; do { i = (i + 1) % 40; if (i === 0) ver(b, k, 200); } while (KARELER[i].tur !== 'gar'); d.yer[k] = i; return var_(b, k, 0); }],
  ['Yanlış park, nezarete git', (b, k) => nezaret(b, k)],
  ['Evlerin için bakım zamanı, ev başına 25 lira öde', (b, k) => { const n = tapular(b.d, k).reduce((a, i) => a + b.d.ev[i], 0); if (n) ode(b, k, n * 25); }],
  ['Yoğurt tarifin tuttu, 75 lira al', (b, k) => ver(b, k, 75)],
  ['İstanbul’a davetlisin, oraya git', (b, k) => { b.d.yer[k] = 38; return var_(b, k, 0); }],
];
function ver(b, k, x) { b.d.pul[k] += x; }
function ode(b, k, x, kime = -1) { b.d.pul[k] -= x; if (kime >= 0) b.d.pul[kime] += x; }
function nezaret(b, k) { const d = b.d; d.yer[k] = 10; d.nezaret[k] = 3; d.tekrar = false; b.yap(k, 'nezarete girdi', 'ceza'); }
// Gelinen karenin işlemi. true dönerse oyuncunun kararı bekleniyor demektir.
function var_(b, k, zar) {
  const d = b.d, i = d.yer[k], x = KARELER[i];
  if (x.f && x.tur !== 'vergi') {
    if (d.sahip[i] === -1) {
      b.yap(k, `${x.ad} karesine geldi, satılık`, 'pul', `${x.ad} karesine geldin. Satılık, ${x.f} lira`);
      d.asama = 'al';
      return true;
    }
    if (d.sahip[i] === k) { b.yap(k, `kendi yeri ${x.ad} karesine geldi`, 'pul', `Kendi yerin ${x.ad} karesine geldin`); return false; }
    if (d.ipotek[i]) { b.yap(k, `${x.ad} karesine geldi, ipotekli olduğu için kira ödemedi`, 'pul'); return false; }
    const t = kira(d, i, zar || b.tam(11) + 2);
    b.yap(k, `${x.ad} karesine geldi, ${b.ad(d.sahip[i])} oyuncusuna ${t} lira kira ödedi`, 'ceza');
    ode(b, k, t, d.sahip[i]);
    return false;
  }
  if (x.tur === 'vergi') { b.yap(k, `${x.ad} için ${x.f} lira ödedi`, 'ceza'); ode(b, k, x.f); return false; }
  if (x.tur === 'git') { nezaret(b, k); return false; }
  if (x.tur === 'kart') { const c = b.sec(KART); b.yap(k, 'sürpriz kartı çekti', 'cek'); b.yaz(`Kart: ${c[0]}.`); return c[1](b, k); }
  b.yap(k, x.tur === 'bas' ? 'başlangıç karesinde durdu' : `${x.ad} karesine geldi`, 'pul');
  return false;
}
function kapat(b, k) {
  const d = b.d;
  // Borçta kalan var mı? Önce sıradaki oyuncu, sonra diğerleri
  for (let i = 0; i < b.n; i++) { const x = (k + i) % b.n; if (!d.batti[x] && d.pul[x] < 0) { d.asama = 'borc'; d.asil = k; d.sira = x; b.ozel(x, `${-d.pul[x]} lira borcun var. İpotek et ya da ev sat.`, 'ceza'); return; } }
  const kalan = d.pul.map((_, i) => i).filter((i) => !d.batti[i]);
  if (kalan.length === 1) return b.bitir(d.pul.map((_, i) => servet(d, i)), { birim: 'lira' });
  d.asama = 'at'; d.teklifHak = true;
  if (d.tekrar && !d.batti[k] && !d.nezaret[k]) { d.sira = k; d.tekrar = false; return; }
  d.tekrar = false; d.cift = 0;
  let x = b.sonraki(k);
  while (d.batti[x]) x = b.sonraki(x);
  if (x <= k) { d.turu++; if (d.turu > (+b.ayar.tur || 150)) { b.yaz('Tur sınırı doldu, servetler sayılıyor.', 'elbitti'); return b.bitir(d.pul.map((_, i) => servet(d, i)), { birim: 'lira' }); } }
  d.sira = x;
}
const yonetim = (d, k) => {
  const l = [];
  for (const i of tapular(d, k)) {
    const x = KARELER[i];
    if (x.tur === 'sehir' && takim(d, i)) {
      const g = grupta(x.g), ev = g.map((y) => d.ev[y]);
      if (!g.some((y) => d.ipotek[y]) && d.ev[i] < 5 && d.ev[i] === Math.min(...ev) && d.pul[k] >= evF(x.g)) l.push({ k: 'ev', i });
      if (d.ev[i] > 0 && d.ev[i] === Math.max(...ev)) l.push({ k: 'evsat', i });
    }
    if (!d.ipotek[i] && !(x.tur === 'sehir' && grupta(x.g).some((y) => d.ev[y]))) l.push({ k: 'ipotek', i });
    if (d.ipotek[i] && d.pul[k] >= Math.round(x.f * 0.55)) l.push({ k: 'coz', i });
  }
  return l;
};
const evAdi = (n) => (n === 5 ? 'otel' : n ? `${n} ev` : 'evsiz');
export default {
  id: 'emlak', ad: 'Emlak Turu', tur: 'zar', enAz: 2, enCok: 6, sure: '40 dakika',
  ozet: 'Şehirleri al, ev kur, rakiplerinden kira topla.',
  kurallar: [
    'Herkes 1500 lirayla başlar. Zar atıp kırk karelik yolda ilerlersin; başlangıçtan her geçişte 200 lira alırsın. Çift atan bir kez daha oynar, üç kez çift atan nezarete girer.',
    'Sahipsiz bir şehre, gara ya da idareye gelince satın alabilirsin. Almazsan açık artırmaya çıkar.',
    'Başkasının yerine gelince kira ödersin. Bir renk grubunun tamamına sahipsen kira ikiye katlanır ve ev kurabilirsin; dört evden sonra otel gelir. Evler gruba eşit dağıtılır.',
    'Sıran gelince zar atmadan önce ev kurabilir, ipotek yapabilir ya da başka bir oyuncunun yeri için teklif verebilirsin.',
    'Nezaretten çift atarak ya da 50 lira ödeyerek çıkarsın; üçüncü denemede ödeyip çıkmak zorunludur.',
    'Borcunu ödeyemeyen iflas eder. Son kalan ya da tur sınırında serveti en yüksek olan kazanır.',
  ],
  ayarlar: [{ id: 'tur', ad: 'Tur sınırı', v: '30', secenekler: [['15', '15 tur'], ['30', '30 tur'], ['60', '60 tur'], ['0', 'Sınırsız']] }],
  kur(b) {
    const n = b.m.koltuklar.map(() => 0);
    Object.assign(b.d, { pul: n.map(() => 1500), yer: [...n], nezaret: [...n], batti: n.map(() => false), sahip: KARELER.map(() => -1), ev: KARELER.map(() => 0), ipotek: KARELER.map(() => false), asama: 'at', cift: 0, tekrar: false, turu: 1, zar: [], teklifHak: true, sira: b.tam(b.n) });
    b.yaz(`Herkeste 1500 lira var. ${b.ad(b.d.sira)} başlıyor.`, 'pul');
  },
  hamleler(d, k, b) {
    if (d.asama === 'al') { const f = KARELER[d.yer[k]].f; return [...(d.pul[k] >= f ? [{ k: 'al' }] : []), { k: 'gec' }]; }
    if (d.asama === 'artirma') return [{ k: 'pas' }, ...[10, 50, 100].map((x) => d.art.x + x).filter((x) => x <= d.pul[k]).map((x) => ({ k: 'ver', x }))];
    if (d.asama === 'cevap') return [{ k: 'kabul' }, { k: 'red' }];
    if (d.asama === 'borc') { const l = yonetim(d, k).filter((h) => h.k === 'evsat' || h.k === 'ipotek'); return l.length ? l : [{ k: 'iflas' }]; }
    const l = [{ k: 'at' }];
    if (d.nezaret[k] && d.pul[k] >= 50) l.push({ k: 'kefalet' });
    l.push(...yonetim(d, k));
    if (d.teklifHak) for (let i = 0; i < 40; i++) { const s = d.sahip[i]; if (s >= 0 && s !== k && !(KARELER[i].tur === 'sehir' && grupta(KARELER[i].g).some((y) => d.ev[y]))) for (const c of [1, 1.5, 2, 3]) { const x = Math.round(KARELER[i].f * c); if (x <= d.pul[k]) l.push({ k: 'teklif', i, x }); } }
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'at') {
      const x = b.tam(6) + 1, y = b.tam(6) + 1;
      d.zar = [x, y];
      b.yap(k, `${x} ${y} attı`, 'zar');
      if (d.nezaret[k]) {
        if (x === y) { d.nezaret[k] = 0; b.yap(k, 'çift atıp nezaretten çıktı', 'topla'); } else if (--d.nezaret[k] === 0) { ode(b, k, 50); b.yap(k, '50 lira ödeyip nezaretten çıktı', 'ceza'); } else { b.yap(k, 'nezarette kaldı', 'pas'); return kapat(b, k); }
      } else if (x === y) { d.cift = (d.cift || 0) + 1; if (d.cift === 3) { nezaret(b, k); return kapat(b, k); } d.tekrar = true; }
      const yeni = d.yer[k] + x + y;
      if (yeni >= 40) { ver(b, k, 200); b.yap(k, 'başlangıçtan geçip 200 lira aldı', 'pul'); }
      d.yer[k] = yeni % 40;
      if (!var_(b, k, x + y)) kapat(b, k);
      return;
    }
    if (h.k === 'kefalet') { ode(b, k, 50); d.nezaret[k] = 0; b.yap(k, '50 lira ödeyip nezaretten çıktı', 'pul'); return; }
    if (h.k === 'al') { const i = d.yer[k]; ode(b, k, KARELER[i].f); d.sahip[i] = k; b.yap(k, `${KARELER[i].ad} tapusunu ${KARELER[i].f} liraya aldı`, 'topla'); if (takim(d, i)) b.yap(k, `${GRUP[KARELER[i].g]} grubunu tamamladı`, 'pisti'); return kapat(b, k); }
    if (h.k === 'gec') {
      const i = d.yer[k];
      d.art = { i, x: 0, k: -1, kalan: d.pul.map((_, y) => y).filter((y) => !d.batti[y] && d.pul[y] >= 10), asil: k };
      b.yaz(`${KARELER[i].ad} açık artırmada.`, 'ihale');
      if (d.art.kalan.length < 1) return kapat(b, k);
      d.asama = 'artirma';
      d.sira = d.art.kalan.find((y) => y > k) ?? d.art.kalan[0];
      return;
    }
    if (h.k === 'ver' || h.k === 'pas') {
      const a = d.art;
      const yer = a.kalan.indexOf(k);
      const sonra = a.kalan[(yer + 1) % a.kalan.length];
      if (h.k === 'ver') { a.x = h.x; a.k = k; b.yap(k, `${h.x} lira verdi`, 'teklif'); } else { a.kalan.splice(yer, 1); b.yap(k, 'artırmadan çekildi', 'pas'); }
      const uygun = a.kalan.filter((y) => y === a.k || d.pul[y] >= a.x + 10);
      a.kalan = uygun;
      if (!uygun.length || (uygun.length === 1 && a.k === uygun[0])) {
        if (a.k >= 0) { ode(b, a.k, a.x); d.sahip[a.i] = a.k; b.yap(a.k, `${KARELER[a.i].ad} tapusunu ${a.x} liraya aldı`, 'topla'); if (takim(d, a.i)) b.yap(a.k, `${GRUP[KARELER[a.i].g]} grubunu tamamladı`, 'pisti'); } else b.yaz(`${KARELER[a.i].ad} satılmadı.`);
        return kapat(b, a.asil);
      }
      d.sira = uygun.includes(sonra) ? sonra : uygun.find((y) => y > k) ?? uygun[0];
      if (d.sira === a.k) d.sira = uygun[(uygun.indexOf(a.k) + 1) % uygun.length];
      return;
    }
    if (h.k === 'teklif') { d.teklif = { k, i: h.i, x: h.x }; d.teklifHak = false; d.asama = 'cevap'; d.sira = d.sahip[h.i]; b.yap(k, `${b.ad(d.sira)} oyuncusunun ${KARELER[h.i].ad} tapusu için ${h.x} lira teklif etti`, 'teklif'); return; }
    if (h.k === 'kabul' || h.k === 'red') {
      const t = d.teklif;
      if (h.k === 'kabul') { ode(b, t.k, t.x, k); d.sahip[t.i] = t.k; b.yap(k, 'teklifi kabul etti', 'topla'); if (takim(d, t.i)) b.yap(t.k, `${GRUP[KARELER[t.i].g]} grubunu tamamladı`, 'pisti'); } else b.yap(k, 'teklifi reddetti', 'pas');
      d.asama = 'at'; d.sira = t.k;
      return;
    }
    if (h.k === 'iflas') {
      d.batti[k] = true; d.pul[k] = 0;
      tapular(d, k).forEach((i) => { d.sahip[i] = -1; d.ev[i] = 0; d.ipotek[i] = false; });
      b.yap(k, 'iflas etti, tapuları bankaya döndü', 'ceza');
      return kapat(b, d.asil);
    }
    const x = KARELER[h.i];
    if (h.k === 'ev') { ode(b, k, evF(x.g)); d.ev[h.i]++; b.yap(k, `${x.ad} şehrine ${d.ev[h.i] === 5 ? 'otel' : 'ev'} kurdu`, 'topla'); }
    if (h.k === 'evsat') { ver(b, k, evF(x.g) / 2); d.ev[h.i]--; b.yap(k, `${x.ad} şehrinden bir ev sattı`, 'pul'); }
    if (h.k === 'ipotek') { ver(b, k, x.f / 2); d.ipotek[h.i] = true; b.yap(k, `${x.ad} tapusunu ipotek etti`, 'pul'); }
    if (h.k === 'coz') { ode(b, k, Math.round(x.f * 0.55)); d.ipotek[h.i] = false; b.yap(k, `${x.ad} ipoteğini kaldırdı`, 'pul'); }
    if (d.asama === 'borc' && d.pul[k] >= 0) kapat(b, d.asil);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b);
    const eksik = (i, kim) => KARELER[i].tur === 'sehir' && grupta(KARELER[i].g).every((y) => y === i || d.sahip[y] === kim);
    if (d.asama === 'al') return l[0].k === 'al' && (d.pul[k] - KARELER[d.yer[k]].f >= [200, 60, 20][z] || eksik(d.yer[k], k)) ? l[0] : { k: 'gec' };
    if (d.asama === 'artirma') { const f = KARELER[d.art.i].f * (eksik(d.art.i, k) ? 1.8 : [0.5, 0.75, 0.9][z]); const v = l.find((h) => h.k === 'ver'); return v && v.x <= f && d.pul[k] - v.x > 50 ? v : { k: 'pas' }; }
    if (d.asama === 'cevap') { const t = d.teklif; const or = t.x / KARELER[t.i].f; const verir = eksik(t.i, t.k); return { k: takim(d, t.i) ? 'red' : or >= (verir ? 3 : 2) || (!verir && or >= 1.5 && d.pul[k] < 200) ? 'kabul' : 'red' }; }
    if (d.asama === 'borc') return l.find((h) => h.k === 'ipotek' && !takim(d, h.i)) || l.find((h) => h.k === 'evsat') || l[0];
    const yedek = [400, 250, 180][z];
    const ev = l.filter((h) => h.k === 'ev' && d.pul[k] - evF(KARELER[h.i].g) >= yedek);
    if (ev.length) return ev[ev.length - 1];
    const coz = l.find((h) => h.k === 'coz' && d.pul[k] - KARELER[h.i].f > yedek * 2);
    if (coz) return coz;
    if (z > 0) { const t = l.filter((h) => h.k === 'teklif' && eksik(h.i, k) && h.x >= KARELER[h.i].f * 2 && d.pul[k] - h.x >= yedek); if (t.length && b.r() < 0.5) return b.sec(t); }
    return d.nezaret[k] && d.turu < 12 && l.some((h) => h.k === 'kefalet') && d.pul[k] > 300 ? { k: 'kefalet' } : { k: 'at' };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const l = benim ? this.hamleler(d, k, b) : [];
    const bas = { at: 'Zar at', kefalet: '50 lira öde ve çık', pas: 'Çekil', kabul: 'Kabul et', red: 'Reddet', iflas: 'İflas et', gec: 'Alma, artırmaya çıksın' };
    const eylemler = l.filter((h) => bas[h.k]).map((h) => ({ e: bas[h.k], h, ana: h.k === 'at' }));
    const i = d.yer[k];
    if (d.asama === 'al' && l[0] && l[0].k === 'al') eylemler.unshift({ e: `${KARELER[i].ad} al, ${KARELER[i].f} lira`, h: { k: 'al' }, ana: true });
    l.filter((h) => h.k === 'ver').forEach((h) => eylemler.push({ e: `${h.x} lira ver`, h }));
    const tk = l.filter((h) => h.k === 'teklif');
    if (tk.length) {
      const yerler = [...new Set(tk.map((h) => h.i))];
      eylemler.push({ e: 'Tapu için teklif ver', soru: 'Hangi tapu?', secenek: yerler.map((y) => ({ e: `${KARELER[y].ad}, ${b.ad(d.sahip[y])}`, soru: `${KARELER[y].ad} için kaç lira?`, secenek: tk.filter((h) => h.i === y).map((h) => ({ e: `${h.x} lira`, h })) })) });
    }
    const isim = { ev: (h) => `${d.ev[h.i] === 4 ? 'Otel' : 'Ev'} kur, ${evF(KARELER[h.i].g)} lira`, evsat: (h) => `Ev sat, ${evF(KARELER[h.i].g) / 2} lira`, ipotek: (h) => `İpotek et, ${KARELER[h.i].f / 2} lira`, coz: (h) => `İpoteği kaldır, ${Math.round(KARELER[h.i].f * 0.55)} lira` };
    let durum = `${KARELER[i].ad} karesindesin, ${d.pul[k]} liran var`;
    if (d.asama === 'artirma') durum = `${KARELER[d.art.i].ad} artırmada, ` + (d.art.k >= 0 ? `${b.ad(d.art.k)} ${d.art.x} lira verdi` : 'henüz teklif yok');
    if (d.asama === 'cevap') durum = `${b.ad(d.teklif.k)}, ${KARELER[d.teklif.i].ad} için ${d.teklif.x} lira öneriyor`;
    if (d.asama === 'borc' && benim) durum = `${-d.pul[k]} lira borcun var`;
    return {
      durum,
      oyuncular: d.pul.map((p, x) => (d.batti[x] ? 'iflas etti' : `${p} lira, ${KARELER[d.yer[x]].ad}, ${tapular(d, x).length} tapu` + (d.nezaret[x] ? ', nezarette' : ''))),
      bolgeler: [
        { ad: 'Tahta', tur: 'emlak', masa: true, zar: d.zar, kareler: KARELER.map((x, y) => ({ g: x.g, tur: x.tur, s: d.sahip[y], ev: d.ev[y] })), yerler: d.yer.map((y, x) => (d.batti[x] ? -1 : y)), ben: k },
        { ad: `Tapuların, ${tapular(d, k).length}`, no: 'benim', tur: 'liste', kapali: true, bos: 'Henüz tapun yok', ogeler: tapular(d, k).map((y) => { const x = KARELER[y], s = l.filter((h) => h.i === y && isim[h.k]).map((h) => ({ e: isim[h.k](h), h })); return { id: y, e: x.ad, grup: x.g, deger: (x.tur === 'sehir' ? `${GRUP[x.g]}, ${evAdi(d.ev[y])}, ` : '') + (d.ipotek[y] ? 'ipotekli' : x.tur === 'idare' ? 'kira zarın katı' : `kira ${kira(d, y, 7)}`), secenek: s.length ? s : undefined, soru: x.ad }; }) },
        { ad: 'Rakip tapuları', no: 'rakip', tur: 'liste', kapali: true, bos: 'Rakiplerin tapusu yok', ogeler: KARELER.map((_, y) => y).filter((y) => d.sahip[y] >= 0 && d.sahip[y] !== k).map((y) => ({ id: y, e: KARELER[y].ad, grup: KARELER[y].g, deger: `${b.ad(d.sahip[y])}, ` + (KARELER[y].tur === 'sehir' ? `${GRUP[KARELER[y].g]}, ${evAdi(d.ev[y])}` : '') + (d.ipotek[y] ? ', ipotekli' : '') })) },
      ],
      eylemler,
      bilgi: `${d.turu}. tur` + (+b.ayar.tur ? `, sınır ${b.ayar.tur}.` : '.'),
    };
  },
};
