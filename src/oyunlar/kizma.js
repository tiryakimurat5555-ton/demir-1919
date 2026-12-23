const RENK = ['Kırmızı', 'Mavi', 'Sarı', 'Yeşil'];
const renk = (b, k) => (b.n === 2 ? k * 2 : k);
const mutlak = (b, k, p) => (p + 10 * renk(b, k)) % 40;
function secenekler(b, k, z) {
  const p = b.d.piyon[k], son = 39 + p.length, cik = z === 6 || (b.ayar.cikis === '61' && z === 1);
  const l = p.map((x, i) => {
    if (x === -1) return cik && !p.includes(0) ? i : -1;
    const y = x + z;
    // Hedefte piyon piyonun üstünden atlayamaz
    for (let q = Math.max(40, x + 1); q < y; q++) if (p.includes(q)) return -1;
    return y <= son && !p.includes(y) ? i : -1;
  }).filter((i) => i >= 0).filter((i, s, a) => p[i] !== -1 || a.findIndex((j) => p[j] === -1) === s);
  // Öncelik: evden çıkarma, sonra çıkış karesini boşaltma, sonra (seçilmişse) zorunlu kırma
  const cikan = l.filter((i) => p[i] === -1); if (cikan.length) return cikan;
  if (p.includes(-1)) { const bas = l.filter((i) => p[i] === 0); if (bas.length) return bas; }
  if (b.ayar.zorunlu === 'evet') { const v = l.filter((i) => vurulacak(b, k, p[i] + z)); if (v.length) return v; }
  return l;
}
const vurulacak = (b, k, y) => { if (y > 39) return null; const m = mutlak(b, k, y); for (let r = 0; r < b.n; r++) if (r !== k) { const i = b.d.piyon[r].findIndex((x) => x >= 0 && x < 40 && mutlak(b, r, x) === m); if (i >= 0) return [r, i]; } return null; };
const yer = (x) => (x === -1 ? 'evde' : x > 39 ? `hedefte ${x - 39}. sırada` : `yolda ${x + 1}. karede`);
export default {
  id: 'kizma', ad: 'Kızma Birader', tur: 'zar', enAz: 2, enCok: 4, sure: '15 dakika',
  ozet: 'Altı at, evden çık, turu tamamla.',
  kurallar: [
    'Piyonunu evden çıkarmak için altı atman gerekir. Bütün piyonların evde ya da hedefteyken üç kez deneyebilirsin. Altı atınca evde piyonun varsa çıkarmak zorundasın. Çıkış karesinde duran piyonun, evde başka piyon varken ilk fırsatta ilerlemek zorundadır.',
    'Yol kırk karedir. Turu tamamlayan piyon hedefe girer; hedefe tam sayıyla yerleşir ve oradaki piyonların üstünden atlayamaz.',
    'Rakip piyonun bulunduğu kareye gelirsen o piyon evine döner. Kendi piyonunun üstüne gelemezsin.',
    'Altı atan bir kez daha atar. Bütün piyonlarını hedefe ilk sokan kazanır.',
  ],
  cesitler: [
    ['Bir ile de çıkma', 'Piyon evden altı ya da birle çıkar. Yeniden atma hakkını yalnız altı verir.'],
    ['Zorunlu kırma', 'Rakip piyonu evine gönderebiliyorsan başka piyon oynayamazsın.'],
  ],
  ayarlar: [{ id: 'cikis', ad: 'Evden çıkaran zar', v: '6', secenekler: [['6', 'Yalnız altı'], ['61', 'Altı ve bir']] }, { id: 'zorunlu', ad: 'Rakip piyonu kırmak', v: 'hayir', secenekler: [['hayir', 'İsteğe bağlı'], ['evet', 'Zorunlu']] }, { id: 'piyon', ad: 'Piyon sayısı', v: '4', secenekler: [['2', '2 piyon'], ['4', '4 piyon']] }],
  kur(b) { Object.assign(b.d, { piyon: b.m.koltuklar.map(() => Array(+b.ayar.piyon).fill(-1)), zar: 0, asama: 'at', deneme: 3, sira: b.tam(b.n) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'zar'); },
  hamleler(d, k, b) { return d.asama === 'at' ? [{ k: 'at' }] : secenekler(b, k, d.zar).map((p) => ({ k: 'oyna', p })); },
  oyna(b, k, h) {
    const d = b.d;
    const gec = () => { d.asama = 'at'; d.zar = 0; d.sira = b.sonraki(k); d.deneme = d.piyon[d.sira].every((x) => x === -1 || x > 39) ? 3 : 1; };
    if (h.k === 'at') {
      d.zar = b.tam(6) + 1;
      b.yap(k, `${d.zar} attı`, 'zar', undefined, 'diger');
      const s = secenekler(b, k, d.zar);
      if (!s.length) { d.deneme--; if (d.zar === 6) { d.deneme = Math.max(1, d.deneme); return; } if (d.deneme > 0) return; b.yap(k, 'oynayacak piyon bulamadı', 'pas'); return gec(); }
      d.asama = 'sec';
      if (s.length === 1) this.oyna(b, k, { k: 'oyna', p: s[0] });
      return;
    }
    const p = d.piyon[k], x = p[h.p], y = x === -1 ? 0 : x + d.zar;
    const v = vurulacak(b, k, y);
    p[h.p] = y;
    b.yap(k, x === -1 ? `${h.p + 1}. piyonunu evden çıkardı` : y > 39 ? `${h.p + 1}. piyonunu hedefe soktu` : `${h.p + 1}. piyonunu ${y + 1}. kareye götürdü`, y > 39 ? 'pisti' : 'pul', x === -1 ? `${h.p + 1}. piyonun evden çıktı` : y > 39 ? `${h.p + 1}. piyonun hedefe girdi` : `${h.p + 1}. piyonun ${y + 1}. karede`);
    if (v) { d.piyon[v[0]][v[1]] = -1; b.yap(k, `${b.ad(v[0])} oyuncusunun piyonunu evine gönderdi`, 'saldiri'); }
    if (p.every((q) => q > 39)) return b.bitir(d.piyon.map((l) => l.reduce((a, q) => a + Math.max(0, q + 1), 0)), { notlar: d.piyon.map((l) => `hedefte ${l.filter((q) => q > 39).length} piyon`) });
    if (d.zar === 6) { d.asama = 'at'; d.deneme = 1; } else gec();
  },
  bot(b, k, z) {
    const l = this.hamleler(b.d, k, b);
    if (l[0].k === 'at' || (z === 0 && b.r() < 0.6)) return b.sec(l);
    const p = b.d.piyon[k];
    const tehlike = (y) => { if (y > 39 || y < 0) return 0; const m = mutlak(b, k, y); let t = 0; for (let r = 0; r < b.n; r++) if (r !== k) for (const x of b.d.piyon[r]) if (x >= 0 && x < 40) { const f = (m - mutlak(b, r, x) + 40) % 40; if (f && f <= 6 && x + f < 40) t++; } return t; };
    const deg = (h) => { const x = p[h.p], y = x === -1 ? 0 : x + b.d.zar; const v = vurulacak(b, k, y); return (v ? 40 + b.d.piyon[v[0]][v[1]] : 0) + (x === -1 ? 30 : 0) + (y > 39 && x < 40 ? 35 : 0) + (tehlike(x) - tehlike(y)) * (8 + x / 3) + x / 10 - (x > 39 ? 20 : 0); };
    return l.sort((a, c) => deg(c) - deg(a))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const s = benim && d.asama === 'sec' ? secenekler(b, k, d.zar) : [];
    return {
      durum: benim && d.asama === 'at' ? (d.zar === 6 ? 'Altı attın, yeniden at' : d.deneme > 1 ? `Zar at, ${d.deneme} deneme hakkın var` : 'Zar at') : d.zar ? `Zar ${d.zar}` : 'Rakip zar atacak',
      kisa: benim && d.asama === 'at' && d.zar === 6 ? 'Yeniden at' : benim && d.deneme > 1 ? `${d.deneme} deneme hakkın var` : '',
      oyuncuKisa: d.piyon.map((p) => `hedefte ${p.filter((x) => x > 39).length}`),
      oyuncular: d.piyon.map((p, i) => `${RENK[renk(b, i)]}, evde ${p.filter((x) => x === -1).length}, yolda ${p.filter((x) => x >= 0 && x < 40).length}, hedefte ${p.filter((x) => x > 39).length}`),
      bolgeler: [
        { ad: 'Tahta', tur: 'kizma', masa: true, zar: d.zar, piyonlar: d.piyon.map((p, i) => ({ renk: renk(b, i), yerler: p.map((x) => (x === -1 ? { ev: true } : x > 39 ? { hedef: x - 40 } : { yol: mutlak(b, i, x) })) })) },
        { ad: 'Piyonların', tur: 'liste', izgara: true, ogeler: d.piyon[k].map((x, i) => { const y = x === -1 ? 0 : x + d.zar; const v = s.includes(i) ? vurulacak(b, k, y) : null; return { id: i, e: `${i + 1}. piyon`, deger: yer(x) + (s.includes(i) ? `, ${y > 39 ? 'hedefe girer' : `${y + 1}. kareye gider`}` + (v ? `, ${b.ad(v[0])} evine döner` : '') : ''), h: s.includes(i) ? { k: 'oyna', p: i } : undefined, renk: renk(b, k) }; }) },
      ],
      eylemler: benim && d.asama === 'at' ? [{ e: 'Zar at', h: { k: 'at' }, ana: true }] : [],
    };
  },
};
