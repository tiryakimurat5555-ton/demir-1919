const SAYI = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı'];
const at = (b, n) => Array.from({ length: n }, () => b.tam(6) + 1).sort((x, y) => x - y);
const canli = (b, k) => { let x = b.sonraki(k); while (!b.d.adet[x]) x = b.sonraki(x); return x; };
function turBaslat(b) {
  const d = b.d;
  d.zarlar = d.adet.map((n) => at(b, n));
  d.teklif = null;
  if (!d.adet[d.sira]) d.sira = canli(b, d.sira);
  b.yaz(`Zarlar atıldı, masada ${d.adet.reduce((a, x) => a + x, 0)} zar var.`, 'zar');
  d.zarlar.forEach((z, k) => { if (z.length) b.ozel(k, `Zarların ${z.join(', ')}.`); });
}
export default {
  id: 'yalanci', ad: 'Yalancı Zar', tur: 'zar', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Bardağın altını yalnız sen biliyorsun. Söyle ya da yakala.',
  kurallar: [
    'Herkesin beş zarı vardır ve yalnız kendi zarlarını bilir.',
    'Sırayla masadaki bütün zarlar için iddia söylersin: örneğin “dört tane beş”. Sonraki iddia ya adedi artırmalı ya da aynı adette sayıyı yükseltmelidir.',
    'Birler jokerdir ve her sayının yerine geçer. Birler üzerine iddia söylenmez.',
    'İnanmıyorsan “Yalan” dersin ve zarlar açılır. İddia tutmuyorsa söyleyen, tutuyorsa yalan diyen bir zar kaybeder.',
    'Zarı kalmayan elenir, son kalan kazanır.',
  ],
  ayarlar: [{ id: 'adet', ad: 'Başlangıç zarı', v: '5', secenekler: [['3', '3 zar'], ['5', '5 zar']] }],
  kur(b) { Object.assign(b.d, { adet: b.m.koltuklar.map(() => +b.ayar.adet), elenen: [], sira: b.tam(b.n) }); turBaslat(b); },
  hamleler(d) {
    const top = d.adet.reduce((a, x) => a + x, 0), t = d.teklif, l = [];
    if (t) l.push({ k: 'yalan' });
    for (let a = t ? t.a : 1; a <= top; a++) for (let s = 2; s <= 6; s++) if (!t || a > t.a || s > t.s) l.push({ k: 'soyle', a, s });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'soyle') { d.teklif = { a: h.a, s: h.s, k }; b.yap(k, `${h.a} tane ${SAYI[h.s]} dedi`, 'teklif'); d.sira = canli(b, k); return; }
    const t = d.teklif;
    b.yap(k, 'yalan dedi', 'saldiri');
    const n = d.zarlar.flat().filter((x) => x === t.s || x === 1).length;
    b.yaz('Zarlar açıldı. ' + d.zarlar.map((z, i) => (z.length ? `${b.ad(i)}: ${z.join(', ')}` : '')).filter(Boolean).join('. ') + `. Birlerle birlikte ${n} tane ${SAYI[t.s]} var.`, 'zar');
    const kay = n >= t.a ? k : t.k;
    d.adet[kay]--;
    b.yap(kay, 'bir zar kaybetti', 'ceza');
    if (!d.adet[kay]) { d.elenen.push(kay); b.yap(kay, 'elendi', 'ceza'); }
    const kal = d.adet.filter((x) => x).length;
    if (kal === 1) return b.bitir(b.m.koltuklar.map((_, i) => (d.adet[i] ? b.n : d.elenen.indexOf(i) + 1)), { notlar: d.adet.map((n) => (n ? 'son kalan' : 'elenen')) });
    d.sira = kay;
    turBaslat(b);
  },
  bot(b, k, z) {
    const d = b.d, ben = d.zarlar[k], t = d.teklif;
    const diger = d.adet.reduce((a, x) => a + x, 0) - ben.length;
    const bende = (s) => ben.filter((x) => x === s || x === 1).length;
    // En az g zarın tutma olasılığı (p=1/3)
    const ol = (g) => { if (g <= 0) return 1; let p = 0, c = 1; for (let i = 0; i <= diger; i++) { if (i >= g) p += c * (1 / 3) ** i * (2 / 3) ** (diger - i); c = (c * (diger - i)) / (i + 1); } return p; };
    const l = this.hamleler(d).filter((h) => h.k === 'soyle' && (!t || h.a <= t.a + 2)).map((h) => ({ h, p: ol(h.a - bende(h.s)) }));
    if (t && (ol(t.a - bende(t.s)) < [0.2, 0.3, 0.33][z] || !l.length)) return { k: 'yalan' };
    if (z === 0) { const u = l.filter((x) => x.p > 0.3); return (u.length ? b.sec(u.slice(0, 6)) : l.sort((x, y) => y.p - x.p)[0]).h; }
    const iyi = l.filter((x) => x.p > 0.55).sort((x, y) => y.h.a - x.h.a || y.p - x.p);
    if (iyi.length) return iyi[Math.min(iyi.length - 1, b.tam(3))].h;
    const en = l.sort((x, y) => y.p - x.p)[0];
    return t && en.p < 1 - ol(t.a - bende(t.s)) ? { k: 'yalan' } : en.h;
  },
  gorunum(b, k) {
    const d = b.d, t = d.teklif, benim = d.sira === k;
    const top = d.adet.reduce((a, x) => a + x, 0);
    const eylemler = [];
    if (benim) {
      if (t) eylemler.push({ e: 'Yalan!', h: { k: 'yalan' } });
      const say = this.hamleler(d).filter((h) => h.k === 'soyle');
      for (let a = t ? t.a : 1; a <= Math.min(top, (t ? t.a : Math.max(1, Math.floor(top / 3))) + 3); a++) {
        const s = say.filter((h) => h.a === a);
        if (s.length) eylemler.push({ e: `${a} tane`, soru: `${a} tane kaç?`, secenek: s.map((h) => ({ e: `${a} tane ${SAYI[h.s]}`, h })) });
      }
    }
    return {
      durum: t ? `${t.k === k ? 'Sen' : b.ad(t.k)}: ${t.a} tane ${SAYI[t.s]}` : benim ? 'İlk iddiayı sen söyle' : 'İlk iddia bekleniyor',
      kisa: t ? '' : 'İlk iddiayı sen söyle',
      oyuncular: d.adet.map((n) => (n ? `${n} zar` : 'elendi')),
      bolgeler: [
        { ad: 'Son iddia', tur: 'sira', masa: true, gizleBos: true, bos: 'Henüz iddia yok', ogeler: t ? [{ id: 't', e: `${t.a} tane ${SAYI[t.s]}`, g: { t: 'zar', d: t.s }, alt: `${t.a} tane` }] : [] },
        { ad: 'Zarların', tur: 'sira', el: true, tekOge: d.zarlar[k].length ? `Zarların: ${d.zarlar[k].map((x) => (x === 1 ? 'joker' : x)).join(', ')}` : 'Zarın kalmadı', bos: 'Zarın kalmadı', ogeler: d.zarlar[k].map((x, i) => ({ id: i, e: x === 1 ? 'Bir, joker' : String(x), g: { t: 'zar', d: x } })) },
      ],
      eylemler,
      bilgi: `Masada ${top} zar var. Birler joker.`,
    };
  },
};
