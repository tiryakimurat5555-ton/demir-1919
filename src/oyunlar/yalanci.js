const SAYI = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı'];
const at = (b, n) => Array.from({ length: n }, () => b.tam(6) + 1).sort((x, y) => x - y);
const canli = (b, k) => { let x = b.sonraki(k); while (!b.d.adet[x]) x = b.sonraki(x); return x; };
const perudo = (b) => b.ayar.tur === 'perudo';
const jokerli = (b) => b.ayar.tur !== 'jokersiz' && !b.d.tekZar;
const sayilan = (b, s) => (x) => x === s || (jokerli(b) && x === 1);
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
    'Zarı kalmayan elenir, son kalan kazanır. Turu, son zar kaybeden açar.',
  ],
  cesitler: [
    ['Jokersiz', 'Birler joker değildir, sıradan bir sayıdır ve üzerine iddia söylenir.'],
    ['Perudo', 'Birler jokerdir ama üzerine iddia da söylenir. Birlere geçerken adet yarıya iner, yukarı yuvarlanır; birlerden başka sayıya dönerken adet iki katından bir fazla olmalıdır. Tur birlerle açılmaz. İlk kez tek zara düşen oyuncu turu açar; o turda joker yoktur ve sayıyı yalnız tek zarı olanlar değiştirebilir.'],
    ['Tam demek', 'Sırası gelen, iddianın tam tuttuğunu düşünüyorsa Tam der. Bilirse bir zar geri alır, bilemezse bir zar kaybeder.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'klasik', secenekler: [['klasik', 'Birler joker'], ['jokersiz', 'Jokersiz'], ['perudo', 'Perudo']] }, { id: 'tam', ad: 'Tam demek', v: 'hayir', secenekler: [['hayir', 'Yok'], ['evet', 'Var']] }, { id: 'adet', ad: 'Başlangıç zarı', v: '5', secenekler: [['3', '3 zar'], ['5', '5 zar']] }],
  kur(b) { Object.assign(b.d, { adet: b.m.koltuklar.map(() => +b.ayar.adet), elenen: [], tekOldu: b.m.koltuklar.map(() => false), tekZar: false, sira: b.tam(b.n) }); turBaslat(b); },
  hamleler(d, k, b) {
    const top = d.adet.reduce((a, x) => a + x, 0), t = d.teklif, l = [];
    if (t) { l.push({ k: 'yalan' }); if (b.ayar.tam === 'evet') l.push({ k: 'tam' }); }
    const birli = !jokerli(b) || (perudo(b) && !!t);
    const olur = (a, s) => {
      if (!t) return true;
      if (d.tekZar) return (s === t.s || d.adet[k] === 1) && (a > t.a || (a === t.a && s > t.s));
      if (perudo(b) && s === 1) return t.s === 1 ? a > t.a : a >= Math.ceil(t.a / 2);
      if (perudo(b) && t.s === 1) return a > 2 * t.a;
      return a > t.a || (a === t.a && s > t.s);
    };
    for (let a = 1; a <= top; a++) for (let s = birli ? 1 : 2; s <= 6; s++) if (olur(a, s)) l.push({ k: 'soyle', a, s });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'soyle') { d.teklif = { a: h.a, s: h.s, k }; b.yap(k, `${h.a} tane ${SAYI[h.s]} dedi`, 'teklif'); d.sira = canli(b, k); return; }
    const t = d.teklif;
    const tam = h.k === 'tam';
    b.yap(k, tam ? 'tam dedi' : 'yalan dedi', 'saldiri');
    const n = d.zarlar.flat().filter(sayilan(b, t.s)).length;
    b.yaz('Zarlar açıldı. ' + d.zarlar.map((z, i) => (z.length ? `${b.ad(i)}: ${z.join(', ')}` : '')).filter(Boolean).join('. ') + `. ${jokerli(b) && t.s !== 1 ? 'Birlerle birlikte' : 'Masada'} ${n} tane ${SAYI[t.s]} var.`, 'zar');
    d.tekZar = false;
    if (tam && n === t.a) { d.adet[k] = Math.min(+b.ayar.adet, d.adet[k] + 1); b.yap(k, `tam bildi, ${d.adet[k]} zarı oldu`, 'pisti', `Tam bildin, ${d.adet[k]} zarın var`); d.sira = k; b.ara('tur'); return turBaslat(b); }
    const kay = tam || n >= t.a ? k : t.k;
    d.adet[kay]--;
    b.yap(kay, 'bir zar kaybetti', 'ceza');
    if (!d.adet[kay]) { d.elenen.push(kay); b.yap(kay, 'elendi', 'ceza'); }
    const kal = d.adet.filter((x) => x).length;
    if (kal === 1) return b.bitir(b.m.koltuklar.map((_, i) => (d.adet[i] ? b.n : d.elenen.indexOf(i) + 1)), { notlar: d.adet.map((n) => (n ? 'son kalan' : 'elenen')) });
    d.sira = kay;
    b.ara('tur');
    if (perudo(b) && d.adet[kay] === 1 && !d.tekOldu[kay] && kal > 2) { d.tekOldu[kay] = true; d.tekZar = true; b.yaz(`${b.ad(kay)} tek zara düştü. Bu tur joker yok, sayı değişmez.`, 'zil'); }
    turBaslat(b);
  },
  bot(b, k, z) {
    const d = b.d, ben = d.zarlar[k], t = d.teklif;
    const diger = d.adet.reduce((a, x) => a + x, 0) - ben.length;
    const bende = (s) => ben.filter(sayilan(b, s)).length;
    // En az g zarın tutma olasılığı: jokerliyse üçte bir, değilse altıda bir
    const ol = (g, s) => { const o = jokerli(b) && s !== 1 ? 1 / 3 : 1 / 6; if (g <= 0) return 1; let p = 0, c = 1; for (let i = 0; i <= diger; i++) { if (i >= g) p += c * o ** i * (1 - o) ** (diger - i); c = (c * (diger - i)) / (i + 1); } return p; };
    const l = this.hamleler(d, k, b).filter((h) => h.k === 'soyle' && (!t || h.a <= (t.s === 1 && h.s !== 1 ? 2 * t.a + 2 : t.a + 2))).map((h) => ({ h, p: ol(h.a - bende(h.s), h.s) }));
    if (t && z > 0 && b.ayar.tam === 'evet') { const g = t.a - bende(t.s), tamOl = ol(g, t.s) - ol(g + 1, t.s); if (g >= 0 && tamOl > 0.42 && !l.some((x) => x.p > 0.6)) return { k: 'tam' }; }
    if (t && (!l.length || (z < 2 && ol(t.a - bende(t.s), t.s) < [0.2, 0.3][z]))) return { k: 'yalan' };
    if (z > 1) { const e = [...l].sort((x, y) => y.p - x.p || x.h.a - y.h.a)[0]; if (t && 1 - ol(t.a - bende(t.s), t.s) > e.p) return { k: 'yalan' }; const y = l.filter((x) => x.p > e.p - 0.12); return y[b.tam(y.length)].h; }
    if (z === 0) { const u = l.filter((x) => x.p > 0.3); return (u.length ? b.sec(u.slice(0, 6)) : l.sort((x, y) => y.p - x.p)[0]).h; }
    const iyi = l.filter((x) => x.p > 0.55).sort((x, y) => y.h.a - x.h.a || y.p - x.p);
    if (iyi.length) return iyi[Math.min(iyi.length - 1, b.tam(3))].h;
    const en = l.sort((x, y) => y.p - x.p)[0];
    return t && en.p < 1 - ol(t.a - bende(t.s), t.s) ? { k: 'yalan' } : en.h;
  },
  gorunum(b, k) {
    const d = b.d, t = d.teklif, benim = d.sira === k;
    const top = d.adet.reduce((a, x) => a + x, 0);
    const eylemler = [];
    if (benim) {
      if (t) eylemler.push({ e: 'Yalan!', h: { k: 'yalan' } });
      if (t && b.ayar.tam === 'evet') eylemler.push({ e: 'Tam', h: { k: 'tam' } });
      const hep = this.hamleler(d, k, b).filter((h) => h.k === 'soyle'), prBir = perudo(b) && !d.tekZar;
      const say = prBir ? hep.filter((h) => h.s !== 1) : hep, bir = prBir ? hep.filter((h) => h.s === 1).slice(0, 4) : [];
      const bas = say.length ? say[0].a : top + 1;
      if (bir.length) eylemler.push({ e: 'Birler', soru: 'Kaç tane bir?', secenek: bir.map((h) => ({ e: `${h.a} tane bir`, h })) });
      for (let a = bas; a <= Math.min(top, (t ? bas : Math.max(1, Math.floor(top / 3))) + 3); a++) {
        const s = say.filter((h) => h.a === a);
        if (s.length) eylemler.push({ e: `${a} tane`, soru: `${a} tane kaç?`, secenek: s.map((h) => ({ e: `${a} tane ${SAYI[h.s]}`, h })) });
      }
    }
    return {
      durum: t ? `${t.k === k ? 'Sen' : b.ad(t.k)}: ${t.a} tane ${SAYI[t.s]}` : benim ? 'İlk iddiayı sen söyle' : 'İlk iddia bekleniyor',
      kisa: t ? '' : 'İlk iddiayı sen söyle',
      oyuncular: d.adet.map((n) => (n ? `${n} zar` : 'elendi')),
      bolgeler: [
        { ad: 'Son iddia', tur: 'sira', masa: true, kare: true, bos: 'Henüz iddia yok', ogeler: t ? [{ id: 't', e: `${t.a} tane ${SAYI[t.s]}`, g: { t: 'zar', d: t.s }, alt: `${t.a} tane` }] : [] },
        { ad: 'Zarların', tur: 'sira', el: true, tekOge: d.zarlar[k].length ? `Zarların: ${d.zarlar[k].map((x) => (x === 1 && jokerli(b) ? 'joker' : x)).join(', ')}` : 'Zarın kalmadı', bos: 'Zarın kalmadı', ogeler: d.zarlar[k].map((x, i) => ({ id: i, e: x === 1 && jokerli(b) ? 'Bir, joker' : String(x), g: { t: 'zar', d: x } })) },
      ],
      eylemler,
      bilgi: `Masada ${top} zar var. ${jokerli(b) ? 'Birler joker.' : 'Joker yok.'}`,
    };
  },
};
