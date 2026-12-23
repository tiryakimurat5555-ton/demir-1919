import { buyukHarf } from '../cekirdek/dil';
// Noktalar 0..23 birinci oyuncunun gözünden; + birinci, - ikinci oyuncunun pulları.
const CIFT = ['', 'hepyek', 'dubara', 'dü se', 'dört cihar', 'dü beş', 'dü şeş'];
const ix = (k, n) => (k === 0 ? n - 1 : 24 - n);
const ben = (d, k, n) => { const v = d.t[ix(k, n)]; return k === 0 ? Math.max(0, v) : Math.max(0, -v); };
const rakip = (d, k, n) => { const v = d.t[ix(k, n)]; return k === 0 ? Math.max(0, -v) : Math.max(0, v); };
const enGeri = (d, k) => { if (d.kirik[k]) return 25; for (let n = 24; n; n--) if (ben(d, k, n)) return n; return 0; };
function tekHamle(d, k, z) {
  const l = [];
  if (d.kirik[k]) { if (rakip(d, k, 25 - z) < 2) l.push(25); return l; }
  const g = enGeri(d, k);
  for (let n = g; n; n--) {
    if (!ben(d, k, n)) continue;
    const h = n - z;
    if (h >= 1 ? rakip(d, k, h) < 2 : g <= 6 && (h === 0 || n === g)) l.push(n);
  }
  return l;
}
function uygula(d, k, a, z) {
  const y = { t: [...d.t], kirik: [...d.kirik], cik: [...d.cik] };
  const s = k === 0 ? 1 : -1;
  if (a === 25) y.kirik[k]--; else y.t[ix(k, a)] -= s;
  const h = a - z;
  if (h < 1) y.cik[k]++;
  else { const i = ix(k, h); if (y.t[i] === -s) { y.t[i] = 0; y.kirik[1 - k]++; y.vurdu = true; } y.t[i] += s; }
  return y;
}
const imza = (d) => d.t.join() + '|' + d.kirik.join() + '|' + d.cik.join();
function enUzun(d, k, zarlar, bellek = new Map()) {
  if (!zarlar.length) return 0;
  const key = imza(d) + zarlar.join('');
  if (bellek.has(key)) return bellek.get(key);
  let en = 0;
  for (const z of new Set(zarlar)) {
    const kal = [...zarlar]; kal.splice(kal.indexOf(z), 1);
    for (const a of tekHamle(d, k, z)) { en = Math.max(en, 1 + enUzun(uygula(d, k, a, z), k, kal, bellek)); if (en === zarlar.length) { bellek.set(key, en); return en; } }
  }
  bellek.set(key, en);
  return en;
}
function gecerliler(d, k) {
  const m = enUzun(d, k, d.zar);
  if (!m) return [];
  const l = [];
  for (const z of new Set(d.zar)) {
    const kal = [...d.zar]; kal.splice(kal.indexOf(z), 1);
    for (const a of tekHamle(d, k, z)) if (1 + enUzun(uygula(d, k, a, z), k, kal) === m) l.push({ k: 'oyna', a, z });
  }
  // Tek zar oynanabiliyorsa büyük olan oynanır
  if (m === 1 && d.zar.length === 2 && d.zar[0] !== d.zar[1]) { const b = Math.max(...l.map((h) => h.z)); return l.filter((h) => h.z === b); }
  return l;
}
function puanla(d, k, z) {
  const r = 1 - k;
  let p = d.cik[k] * 12 - d.kirik[k] * 25 + d.kirik[r] * 22;
  let pipB = d.kirik[k] * 25, pipR = d.kirik[r] * 25, seri = 0;
  for (let n = 1; n <= 24; n++) {
    const x = ben(d, k, n), y = rakip(d, k, n);
    pipB += x * n; pipR += y * (25 - n);
    if (x >= 2) { seri++; p += n <= 7 && n >= 4 ? 7 : n <= 6 ? 4 : n >= 18 ? 4 : 2; p += seri * 1.2; } else seri = 0;
    if (x === 1) {
      let t = 0;
      for (let q = 1; q < n; q++) if (rakip(d, k, q)) t += n - q <= 6 ? 3 : n - q <= 11 ? 1 : 0.3;
      if (d.kirik[r]) t += 2;
      p -= Math.min(9, t) * (1 + (25 - n) / 18) * (z ? 1 : 0.3);
    }
    if (x > 4) p -= (x - 4) * 1.5;
  }
  return p + (pipR - pipB) * 0.35;
}
function oyunBaslat(b) {
  const d = b.d;
  d.t = Array(24).fill(0);
  [[24, 2], [13, 5], [8, 3], [6, 5]].forEach(([n, a]) => { d.t[ix(0, n)] += a; d.t[ix(1, n)] -= a; });
  Object.assign(d, { kirik: [0, 0], cik: [0, 0], zar: [], asama: 'at' });
}
function sonraki(b, k) { const d = b.d; d.zar = []; d.asama = 'at'; d.sira = 1 - k; }
const nokta = (n) => (n === 25 ? 'kırık' : `${n}`);
export default {
  id: 'tavla', ad: 'Tavla', tur: 'zar', enAz: 2, enCok: 2, sure: '15 dakika',
  ozet: 'Pullarını evine topla, rakibinden önce dışarı çıkar.',
  kurallar: [
    'Haneler sana göre numaralıdır: 24 en uzak, 1 en yakın hanedir. Pulların 24’ten 1’e doğru ilerler. 6 ile 1 arası senin evindir.',
    'İki zar atarsın, her zar bir pulu o kadar hane ilerletir. Çift atınca dört kez oynarsın. Mümkünse bütün zarları oynamak zorundasın.',
    'Rakibin iki ya da daha çok pulu olan haneye giremezsin. Tek pulu varsa kırarsın; kırılan pul oyuna rakibin evinden yeniden girer. Kırığın varken başka pul oynayamazsın.',
    'Bütün pulların evine girince toplamaya başlarsın. On beş pulunu ilk toplayan oyunu alır.',
    'Rakip hiç pul toplayamadıysa mars olur ve iki sayı yazılır.',
  ],
  ayarlar: [{ id: 'sayi', ad: 'Kaç sayıda biter', v: '1', secenekler: [['1', '1'], ['3', '3'], ['5', '5'], ['7', '7']] }],
  kur(b) {
    const d = b.d;
    d.sayi = [0, 0];
    oyunBaslat(b);
    let x, y;
    do { x = b.tam(6) + 1; y = b.tam(6) + 1; } while (x === y);
    d.sira = x > y ? 0 : 1;
    b.yaz(`${b.ad(0)} ${x}, ${b.ad(1)} ${y} attı. ${b.ad(d.sira)} başlıyor.`, 'zar');
  },
  hamleler: (d, k) => (d.asama === 'at' ? [{ k: 'at' }] : gecerliler(d, k)),
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'at') {
      const x = b.tam(6) + 1, y = b.tam(6) + 1;
      d.zar = x === y ? [x, x, x, x] : [Math.max(x, y), Math.min(x, y)];
      b.yap(k, x === y ? `${x} ${y}, ${CIFT[x]} attı` : `${d.zar[0]} ${d.zar[1]} attı`, 'zar');
      d.asama = 'oyna';
      if (!gecerliler(d, k).length) { b.yap(k, 'oynayacak yer bulamadı', 'pas'); sonraki(b, k); }
      return;
    }
    const y = uygula(d, k, h.a, h.z);
    d.t = y.t; d.kirik = y.kirik; d.cik = y.cik;
    d.zar.splice(d.zar.indexOf(h.z), 1);
    const hd = h.a - h.z;
    const r = 1 - k;
    // Herkese kendi numarasıyla anlat
    const metin = (kim) => { const n = (x) => (kim === k ? x : 25 - x); return hd < 1 ? `${n(h.a)}. haneden pul topladı` : h.a === 25 ? `kırığını ${n(hd)}. haneye soktu` : `${n(h.a)}. haneden ${n(hd)}. haneye oynadı`; };
    b.m.olaylar.push({ no: ++b.m.no, m: `${b.ad(k)} ${metin(r)}${y.vurdu ? ' ve pul kırdı' : ''}.`, ses: y.vurdu ? 'saldiri' : hd < 1 ? 'topla' : 'pul', kim: k, ozel: { [k]: (metin(k) + (y.vurdu ? ' ve pul kırdı' : '')).replace(/^./, (c) => buyukHarf(c)) + 'n.' } });
    if (d.cik[k] === 15) {
      const mars = d.cik[r] === 0;
      d.sayi[k] += mars ? 2 : 1;
      b.yap(k, mars ? 'mars yaptı ve iki sayı aldı' : 'oyunu aldı', 'elbitti');
      if (d.sayi[k] >= +b.ayar.sayi) return b.bitir(d.sayi, { birim: 'sayı' });
      b.yaz(`Durum ${b.ad(0)} ${d.sayi[0]}, ${b.ad(1)} ${d.sayi[1]}.`);
      oyunBaslat(b);
      d.sira = k;
      return;
    }
    if (!d.zar.length) sonraki(b, k);
    else if (!gecerliler(d, k).length) { b.yap(k, 'kalan zarı oynayamadı', 'pas'); sonraki(b, k); }
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.asama === 'at') return { k: 'at' };
    const l = gecerliler(d, k);
    if (z === 0 && b.r() < 0.4) return b.sec(l);
    // Bütün diziliş sonuçlarını ara, en iyisinin ilk hamlesini oyna
    let en = -1e9, sec = l[0];
    const gor = new Set();
    let sayac = 0;
    const ara = (dd, zar, ilk) => {
      if (sayac++ > (z > 1 ? 2500 : 600)) return;
      const key = imza(dd) + '/' + zar.join('');
      if (gor.has(key)) return;
      gor.add(key);
      let var_ = false;
      if (zar.length) for (const zz of new Set(zar)) { const kal = [...zar]; kal.splice(kal.indexOf(zz), 1); for (const a of tekHamle(dd, k, zz)) { var_ = true; ara(uygula(dd, k, a, zz), kal, ilk); } }
      if (!var_) { const p = puanla(dd, k, z); if (p > en) { en = p; sec = ilk; } }
    };
    for (const h of l) { const kal = [...d.zar]; kal.splice(kal.indexOf(h.z), 1); ara(uygula(d, k, h.a, h.z), kal, h); }
    return sec;
  },
  gorunum(b, k) {
    const d = b.d, r = 1 - k, benim = d.sira === k;
    const l = benim && d.asama === 'oyna' ? gecerliler(d, k) : [];
    const pip = (x) => { let p = d.kirik[x] * 25; for (let n = 1; n <= 24; n++) p += ben(d, x, n) * n; return p; };
    const noktalar = [];
    for (let n = 24; n >= 1; n--) { const x = ben(d, k, n), y = rakip(d, k, n); noktalar.push({ n, kim: x ? 0 : y ? 1 : -1, adet: x || y, e: x ? `${n}. hane, ${x} pulun` : y ? `${n}. hane, rakibin ${y} pulu` : `${n}. hane, boş` }); }
    return {
      kisa: '',
      durum: d.zar.length ? `Kalan zar ${d.zar.join(', ')}` : benim ? 'Zar at' : 'Rakip oynuyor',
      oyuncuKisa: [0, 1].map((x) => (d.kirik[x] ? `${d.kirik[x]} kırık` : d.cik[x] ? `${d.cik[x]} pul` : `yol ${pip(x)}`)),
      oyuncular: [0, 1].map((x) => `${+b.ayar.sayi > 1 ? d.sayi[x] + ' sayı, ' : ''}toplanan ${d.cik[x]} pul, kalan yol ${pip(x)}` + (d.kirik[x] ? `, ${d.kirik[x]} kırık` : '')),
      bolgeler: [
        { ad: 'Zarlar', tur: 'sira', masa: true, gizleBos: true, bos: 'Zar atılmadı', ogeler: d.zar.map((x, i) => ({ id: i, e: String(x), g: { t: 'zar', d: x } })) },
        { ad: 'Tahta', tur: 'tavla', noktalar, kirik: [d.kirik[k], d.kirik[r]], cik: [d.cik[k], d.cik[r]], gidis: l.map((h) => { const t = h.a - h.z; return { a: h.a, b: Math.max(0, t), h, e: t < 1 ? `Topla, ${h.z} ile` : `${t}. haneye, ${h.z} ile` + (rakip(d, k, t) === 1 ? ', kırar' : ben(d, k, t) === 1 ? ', kapı olur' : ben(d, k, t) ? '' : ', açık kalır') }; }) },
      ],
      eylemler: benim && d.asama === 'at' ? [{ e: 'Zar at', h: { k: 'at' }, ana: true }] : [],
    };
  },
  _ic: { gecerliler, nokta },
};
