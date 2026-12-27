// Mangala: altışar kuyu ve birer hazine. d.t[0-5] ilk oyuncunun kuyuları, 6 hazinesi; 7-12 ikincinin kuyuları, 13 hazinesi.
const HZ = [6, 13];
const kuyular = (k) => (k ? [7, 8, 9, 10, 11, 12] : [0, 1, 2, 3, 4, 5]);
// Kuyudan dağıtır; döner: {t, tekrar, son, aldi, tur, bitti}
// Kalah türünde ilk taş kuyuda kalmaz, çift kuralı yoktur, el bitince kalan taşlar sahibinindir
export function dagit(t0, k, i, kalah) {
  const t = [...t0], kendi = i + k * 7, r = 1 - k;
  let n = t[kendi], p = kendi;
  t[kendi] = 0;
  if (n > 1 && !kalah) { t[kendi] = 1; n--; }
  while (n > 0) { p = (p + 1) % 14; if (p === HZ[r]) continue; t[p]++; n--; }
  let aldi = 0, tur = '';
  const benimKuyu = kuyular(k).includes(p);
  if (!kalah && kuyular(r).includes(p) && t[p] % 2 === 0) { aldi = t[p]; t[p] = 0; tur = 'cift'; } else if (benimKuyu && t[p] === 1 && t[12 - p] > 0) { aldi = 1 + t[12 - p]; t[p] = 0; t[12 - p] = 0; tur = 'bos'; }
  t[HZ[k]] += aldi;
  // Kuyuları ilk boşalan, karşıda kalanları da alır
  const bos = [0, 1].find((x) => kuyular(x).every((y) => !t[y]));
  if (bos !== undefined) { kuyular(1 - bos).forEach((y) => { t[HZ[kalah ? 1 - bos : bos]] += t[y]; t[y] = 0; }); }
  return { t, tekrar: p === HZ[k] && bos === undefined, son: p, aldi, tur, bos, bitti: bos !== undefined };
}
function ara(t, k, der, a, b, ben, kl) {
  if (!der) return t[HZ[ben]] - t[HZ[1 - ben]];
  const l = [5, 4, 3, 2, 1, 0].filter((i) => t[i + k * 7]);
  let en = k === ben ? -99 : 99;
  for (const i of l) {
    const s = dagit(t, k, i, kl);
    const p = s.bitti ? (s.t[HZ[ben]] - s.t[HZ[1 - ben]]) * 1.5 : ara(s.t, s.tekrar ? k : 1 - k, der - 1, a, b, ben, kl);
    if (k === ben) { en = Math.max(en, p); a = Math.max(a, p); } else { en = Math.min(en, p); b = Math.min(b, p); }
    if (a >= b) break;
  }
  return en;
}
const kl = (b) => b.ayar.tur === 'kalah';
export default {
  id: 'mangala', ad: 'Mangala', tur: 'tas', enAz: 2, enCok: 2, sure: '5 dakika', geriAl: true,
  ozet: 'Taşlarını dağıt, hazinende en çok taşı sen topla.',
  kurallar: [
    'Her oyuncunun altı kuyusu ve bir hazinesi vardır. Her kuyuda dört taşla başlanır.',
    'Bir kuyunu seçersin. İlk taş aynı kuyuda kalır, diğerleri birer birer sıradaki kuyulara ve hazinene bırakılır; rakibin hazinesi atlanır. Kuyuda tek taş varsa yandaki kuyuya geçer.',
    'Son taş hazinene gelirse bir kez daha oynarsın.',
    'Son taş rakibin bir kuyusunda taş sayısını çift yaparsa o kuyudaki bütün taşları alırsın.',
    'Son taş kendi boş kuyuna gelirse ve karşısındaki kuyuda taş varsa ikisini de alırsın.',
    'Kuyuları ilk boşalan oyuncu, rakibinin kuyularında kalan taşları da alır. Hazinesinde çok taş olan eli kazanır.',
  ],
  cesitler: [
    ['Kalah', 'Dünyada en yaygın türdür. İlk taş kuyuda kalmaz, hepsi sonraki kuyulardan başlayarak dağıtılır. Çift yapma kuralı yoktur. El bitince kuyularda kalan taşlar sahibinin hazinesine gider.'],
    ['Turnuva', 'Türkiye turnuvalarında iki eli alan kazanır ve eller sırayla başlanır. Bunun için kaç el kazanan alır seçeneğini iki yap.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'turk', secenekler: [['turk', 'Türk mangalası'], ['kalah', 'Kalah']] }, { id: 'el', ad: 'Kaç el kazanan alır', v: '1', secenekler: [['1', '1 el'], ['2', '2 el'], ['3', '3 el']] }],
  kur(b) { Object.assign(b.d, { t: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0], sayi: [0, 0], ilk: b.tam(2), son: -1 }); b.d.sira = b.d.ilk; b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'taskaristir'); },
  hamleler: (d, k) => [0, 1, 2, 3, 4, 5].filter((i) => d.t[i + k * 7]).map((i) => ({ k: 'oyna', i })),
  oyna(b, k, h) {
    const d = b.d, n = d.t[h.i + k * 7], s = dagit(d.t, k, h.i, kl(b));
    d.t = s.t; d.son = s.son;
    b.yap(k, `${h.i + 1}. kuyudan ${n} taş dağıttı`, 'tas');
    if (s.aldi) b.yap(k, s.tur === 'cift' ? `rakibin kuyusunu çift yapıp ${s.aldi} taş aldı` : `boş kuyuya gelip karşısıyla birlikte ${s.aldi} taş aldı`, 'topla');
    if (s.bitti) {
      const [x, y] = [s.t[6], s.t[13]];
      b.yaz(`${b.ad(s.bos)} kuyularını boşalttı. Hazineler: ${b.ad(0)} ${x}, ${b.ad(1)} ${y}.`, 'elbitti', { [s.bos]: `Kuyuların boşaldı. Hazineler: ${b.ad(0)} ${x}, ${b.ad(1)} ${y}.` });
      if (x !== y) d.sayi[x > y ? 0 : 1]++; else if (+b.ayar.el > 1) b.yaz('El berabere, yeniden dağıtılıyor.');
      if (+b.ayar.el === 1) return b.bitir([x, y], { birim: 'taş' });
      if (Math.max(...d.sayi) >= +b.ayar.el) return b.bitir(d.sayi, { birim: 'el' });
      b.ara('el');
      d.ilk = 1 - d.ilk; d.t = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]; d.son = -1; d.sira = d.ilk;
      return;
    }
    if (s.tekrar) b.yap(k, 'son taşı hazinesine bıraktı, yeniden oynuyor', 'zil', 'Son taş hazinende, yeniden oynuyorsun'); else d.sira = 1 - k;
  },
  bot(b, k, z) {
    const l = this.hamleler(b.d, k);
    if (z === 0 && b.r() < 0.4) return b.sec(l);
    let en = -1e9, sec = l[0];
    for (const h of l) { const s = dagit(b.d.t, k, h.i, kl(b)); const p = (s.bitti ? (s.t[HZ[k]] - s.t[HZ[1 - k]]) * 1.5 : ara(s.t, s.tekrar ? k : 1 - k, [0, 3, 6][z], -99, 99, k, kl(b))) + b.r() * 0.5; if (p > en) { en = p; sec = h; } }
    return sec;
  },
  gorunum(b, k) {
    const d = b.d, r = 1 - k, benim = d.sira === k;
    const sonuc = (i) => { const s = dagit(d.t, k, i, kl(b)); return s.tekrar ? ', yeniden oynarsın' : s.aldi ? `, ${s.aldi} taş alırsın` : ''; };
    const kuyu = (x, i) => { const n = d.t[i + x * 7], h = benim && x === k && n ? { k: 'oyna', i } : undefined; return { n, h, son: d.son === i + x * 7, e: `${i + 1}. kuyu${x === k ? 'n' : ''}, ${n ? n + ' taş' : 'boş'}${h ? sonuc(i) : ''}` }; };
    return {
      kisa: '',
      durum: `Hazinende ${d.t[HZ[k]]} taş, rakipte ${d.t[HZ[r]]}`,
      oyuncuKisa: [0, 1].map((x) => (+b.ayar.el > 1 ? `${d.sayi[x]} el` : '')),
      oyuncular: [0, 1].map((x) => `hazinede ${d.t[HZ[x]]} taş` + (+b.ayar.el > 1 ? `, aldığı ${d.sayi[x]} el` : '')),
      bolgeler: [{ ad: 'Kuyular', tur: 'mangala', masa: true, benim: [0, 1, 2, 3, 4, 5].map((i) => kuyu(k, i)), rakip: [0, 1, 2, 3, 4, 5].map((i) => kuyu(r, i)), hz: [d.t[HZ[k]], d.t[HZ[r]]] }],
    };
  },
};
