import { etkin, okeyTipi, jokerMi, tasAdi, tasG, tipAdi, elDiz, ciftDiz, yakinlik } from '../cekirdek/okeytas';
import { YUZBIR } from './okey101';

// 101 bu oyunun bir türüdür; masanın `tur` ayarına göre bütün işler oraya gider
const yb = (b) => b.ayar.tur === 'yuzbir', duz = (a) => a.tur !== 'yuzbir', yuz = (a) => a.tur === 'yuzbir';
export const tasOge = (id, ok, h, ek = {}) => ({ id, e: tasAdi(id, ok) + (id >= 104 ? `, ${tipAdi(ok)} yerine` : ''), g: tasG(id, ok), h, ...ek });
export const siraliEl = (el, ok, duzen) => [...el].sort((a, b) => {
  const f = (x) => (jokerMi(x, ok) ? 999 : duzen === 'sayi' ? (etkin(x, ok) % 13) * 4 + Math.floor(etkin(x, ok) / 13) : etkin(x, ok));
  return f(a) - f(b);
});
export const DUZEN = [['per', 'Perlere göre'], ['renk', 'Renge göre'], ['sayi', 'Sayıya göre']];
const biter = (el, ok) => el.length === 14 && (elDiz(el, ok).kalan.length === 0 || ciftDiz(el, ok).ciftler.length === 7);
// 15 taşla bitiş: atılınca eli tamamlayan taşlar
export const bitisler = (el, ok) => {
  if (el.length !== 15) return [];
  if (elDiz(el, ok).kalan.length > 1 && ciftDiz(el, ok).ciftler.length < 7) return [];
  const g = new Set();
  const cift = (x) => ciftDiz(el.filter((y) => y !== x), ok).ciftler.length === 7;
  // Çok puan getiren bitiş önce: okey atarak ya da çiftle
  return el.filter((x) => { const a = jokerMi(x, ok) ? -5 : etkin(x, ok); if (g.has(a)) return false; g.add(a); return biter(el.filter((y) => y !== x), ok); }).map((x) => [x, jokerMi(x, ok) || cift(x) ? 0 : 1]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
};
const esli = (b) => b.ayar.es === 'evet';
const rakipler = (b, k) => [0, 1, 2, 3].filter((i) => (esli(b) ? i % 2 !== k % 2 : i !== k));
// Göstergenin eşi elinde olan, ilk taşını almadan önce gösterir
const gosterebilir = (b, k) => { const d = b.d; return b.ayar.gosterge !== 'hayir' && !!(d.gost || [])[k] && d.eller[k].some((x) => x < 104 && Math.floor(x / 2) === Math.floor(d.gosterge / 2)); };
const puanBitir = (b) => b.bitir(b.d.puan, { takim: esli(b) });
// Bu taşı atarak bitince rakiplerden düşecek puan
function bitisPuani(b, k, c) {
  const d = b.d, el = d.eller[k].filter((x) => x !== c), cift = ciftDiz(el, d.ok).ciftler.length === 7, okeyle = jokerMi(c, d.ok);
  const tekRenk = b.ayar.renkli === 'evet' && new Set(el.filter((x) => !jokerMi(x, d.ok)).map((x) => Math.floor(etkin(x, d.ok) / 13))).size === 1;
  return { cift, okeyle, tekRenk, p: (cift || okeyle ? 4 : 2) * (tekRenk ? 2 : 1) };
}
const iyiBitis = (b, k) => bitisler(b.d.eller[k], b.d.ok).map((c) => [bitisPuani(b, k, c).p, c]).sort((x, y) => y[0] - x[0]).map((x) => x[1]);
function elBaslat(b) {
  const d = b.d;
  const t = b.karistir(Array.from({ length: 106 }, (_, i) => i));
  const gi = t.findIndex((x) => x < 104);
  d.gosterge = t.splice(gi, 1)[0];
  d.ok = okeyTipi(Math.floor(d.gosterge / 2));
  d.sira = d.dagitan;
  d.eller = [0, 1, 2, 3].map((k) => t.splice(0, k === d.sira ? 15 : 14));
  d.yigin = t;
  d.atilan = [[], [], [], []];
  d.asama = 'at'; d.gost = [true, true, true, true];
  b.yaz(`${d.el}. el. Gösterge ${tipAdi(Math.floor(d.gosterge / 2))}, okey ${tipAdi(d.ok)}. ${b.ad(d.sira)} başlıyor.`, 'taskaristir');
}
export default {
  id: 'okey', ad: 'Okey', tur: 'tas', enAz: 4, enCok: 4, sure: '15 dakika',
  ozet: 'Perlerini tamamla, son taşı ortaya at.',
  kurallar: [
    'Dört renkte 1’den 13’e ikişer taş ve iki sahte okey vardır. Göstergenin bir büyüğü okeydir; okey her taşın yerine geçer. Sahte okey, okey olan taşın kendi değerini taşır.',
    'Başlayan 15, diğerleri 14 taş alır. Sıran gelince ortadan ya da solundaki oyuncunun attığı taştan birini alır, sonra bir taş atarsın.',
    'Eldeki 14 taşın hepsini perlere ayırınca bitersin. Per, aynı renkten en az üç ardışık sayı ya da aynı sayının üç dört ayrı rengidir. 12, 13, 1 olur; 13, 1, 2 olmaz. Yedi çiftle de bitilir.',
    'Bitebilecek durumdayken Bitir düğmesi çıkar. Taşlarını perlere, renge ya da sayıya göre dizdirebilirsin.',
    'Herkes aynı puanla başlar. Normal bitişte rakipler 2, okey atarak ya da çiftle bitişte 4 puan kaybeder. Bir oyuncunun puanı bitince en yüksek puan kazanır. Ortadaki taşlar biterse el puansız kapanır.',
    'Göstergenin eşi sendeyse ilk taşını almadan önce gösterebilirsin; rakipler 1 puan kaybeder.',
  ],
  cesitler: [
    ['Renkli okey', 'Bütün taşları aynı renkten olan bitişte rakiplerin kaybettiği puan iki katına çıkar: 4, okey atarak ya da çiftle biterse 8.'],
    ['Eşli', 'Karşılıklı oturanlar ortaktır. Biri bitince ya da gösterge gösterince yalnız karşı takım puan kaybeder. 101’de eşi biten ceza yazmaz, sonda eşlerin cezaları toplanır.'],
    ['101', 'Başlayan 22, diğerleri 21 taş alır, her tur bir taş atarak biter. Perlerinin sayı toplamı en az 101 olunca ya da en az beş çiftin olunca elini açarsın; per ve çift aynı elde karışmaz. 1 yalnız başta kullanılır, 12, 13, 1 olmaz. Solundakinin attığı taşı ancak o turda kullanabileceksen alırsın. En düşük ceza toplamı kazanır.'],
    ['101, işlemek', 'Elini açtıktan sonra yeni per koyar, masadaki bütün perlere taş işlersin. Çiftle açan yeni çift koyar ve başkalarının perlerine işler. Masaya konan okey geri alınmaz. Masadaki bir pere uyan taşı ya da okeyi atmak 101 cezadır; bitirirken atılırsa ceza yazılmaz.'],
    ['101, el sonu', 'Perle biten eksi 101 yazar. Elini açanlar kalan taşlarının toplamını, çiftle açanlar iki katını, açamayanlar 202 yazar. Elde kalan okey 101 sayılır. Çiftle ya da okey atarak bitilirse her şey ikiye katlanır, ikisi birden olursa açanların cezası dörde katlanır. Kimse açmamışken bütün taşlarını tek seferde açıp biten eksi 202, diğerleri 404 yazar; okey atarak olursa eksi 404 ve 808. Taşlar biterse yalnız elde kalan her okey 101 ceza olur, aynı oyuncu yeniden dağıtır.'],
    ['101, katlamalı', 'Her açılış bir öncekinden yüksek olmalıdır.'],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Oyun türü', v: 'duz', secenekler: [['duz', 'Düz okey'], ['yuzbir', '101']] },
    { id: 'puan', ad: 'Başlangıç puanı', v: '10', secenekler: [['2', 'Tek el'], ['10', '10 puan'], ['20', '20 puan']], goster: duz },
    { id: 'eller', ad: 'El sayısı', v: '3', secenekler: [['1', '1 el'], ['3', '3 el'], ['5', '5 el'], ['9', '9 el'], ['11', '11 el']], goster: yuz },
    { id: 'es', ad: 'Oyuncular', v: 'hayir', secenekler: [['hayir', 'Herkes tek'], ['evet', 'Eşli']] },
    { id: 'gosterge', ad: 'Gösterge gösterme', v: 'evet', secenekler: [['evet', 'Var'], ['hayir', 'Yok']], goster: duz },
    { id: 'renkli', ad: 'Renkli okey', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']], goster: duz },
    { id: 'kat', ad: 'Açılış', v: 'duz', secenekler: [['duz', 'Katlamasız'], ['kat', 'Katlamalı']], goster: yuz },
    { id: 'islek', ad: 'İşlek taş cezası', v: 'evet', secenekler: [['evet', 'Var'], ['hayir', 'Yok']], goster: yuz },
  ],
  kur(b) { if (yb(b)) return YUZBIR.kur(b); Object.assign(b.d, { el: 1, puan: Array(4).fill(+b.ayar.puan), dagitan: b.tam(4), duzen: ['per', 'per', 'per', 'per'] }); elBaslat(b); },
  serbest(b, k, h) { if (h.k === 'duzen' && DUZEN.some((x) => x[0] === h.v)) { b.d.duzen[k] = h.v; return true; } return false; },
  hamleler(d, k, b) {
    if (yb(b)) return YUZBIR.hamleler(d, k, b);
    const gs = gosterebilir(b, k) ? [{ k: 'goster' }] : [];
    if (d.asama === 'cek') { const sol = d.atilan[b.sonraki(k, -1)]; return [{ k: 'cek' }, ...(sol.length ? [{ k: 'yerden' }] : []), ...gs]; }
    return [...bitisler(d.eller[k], d.ok).map((c) => ({ k: 'bitir', c })), ...d.eller[k].map((c) => ({ k: 'at', c })), ...gs];
  },
  oyna(b, k, h) {
    if (yb(b)) return YUZBIR.oyna(b, k, h);
    const d = b.d;
    if (d.gost) d.gost[k] = false;
    if (h.k === 'goster') {
      b.yap(k, `göstergeyi gösterdi, ${tipAdi(Math.floor(d.gosterge / 2))}`, 'pisti');
      rakipler(b, k).forEach((i) => { d.puan[i]--; });
      b.yaz(`Rakiplerden 1 puan düştü. ${d.puan.map((p, i) => `${b.ad(i)} ${p}`).join(', ')}.`);
      if (d.puan.some((p) => p <= 0)) puanBitir(b);
      return;
    }
    if (h.k === 'cek') { const c = d.yigin.pop(); d.eller[k].push(c); d.asama = 'at'; b.yap(k, 'ortadan taş çekti', 'tascek', `${tasAdi(c, d.ok)} çektin`, 'diger'); return; }
    if (h.k === 'yerden') { const c = d.atilan[b.sonraki(k, -1)].pop(); d.eller[k].push(c); d.asama = 'at'; b.yap(k, `yerden ${tasAdi(c, d.ok)} aldı`, 'tascek'); return; }
    const son = h.k === 'bitir' ? bitisPuani(b, k, h.c) : null;
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    if (son) {
      const { cift, okeyle, tekRenk, p: c } = son;
      b.yap(k, `${okeyle ? 'okey atarak' : cift ? 'çiftle' : tasAdi(h.c, d.ok) + ' atarak'} bitti`, 'elbitti', `${okeyle ? 'Okey atarak' : cift ? 'Çiftle' : tasAdi(h.c, d.ok) + ' atarak'} bitirdin`);
      if (tekRenk) b.yaz('Bütün taşlar aynı renk, puan iki katı.');
      rakipler(b, k).forEach((i) => { d.puan[i] -= c; });
      b.yaz(`Rakiplerden ${c} puan düştü. ` + d.puan.map((p, i) => `${b.ad(i)} ${p}`).join(', ') + '.');
      if (d.puan.some((p) => p <= 0)) return puanBitir(b);
      d.el++; d.dagitan = b.sonraki(d.dagitan);
      b.ara('el');
      return elBaslat(b);
    }
    d.atilan[k].push(h.c);
    b.yap(k, `${tasAdi(h.c, d.ok)} attı`, 'tas');
    if (!d.yigin.length) {
      b.yaz('Ortada taş kalmadı, el berabere bitti.', 'elbitti');
      if (d.el >= 30) return puanBitir(b);
      d.el++; d.dagitan = b.sonraki(d.dagitan);
      b.ara('el');
      return elBaslat(b);
    }
    d.asama = 'cek';
    d.sira = b.sonraki(k);
  },
  bot(b, k, z) {
    if (yb(b)) return YUZBIR.bot(b, k, z);
    const d = b.d, el = d.eller[k], ok = d.ok;
    if (gosterebilir(b, k)) return { k: 'goster' };
    if (d.asama === 'cek') {
      const sol = d.atilan[b.sonraki(k, -1)];
      if (sol.length && (z > 0 || b.r() < 0.4)) {
        const c = sol[sol.length - 1];
        if (bitisler([...el, c], ok).length) return { k: 'yerden' };
        const cf = ciftDiz(el, ok).ciftler.length;
        if (cf >= 5) return { k: ciftDiz([...el, c], ok).ciftler.length > cf ? 'yerden' : 'cek' };
        if (elDiz([...el, c], ok).kalan.length <= elDiz(el, ok).kalan.length - 1) return { k: 'yerden' };
      }
      return { k: 'cek' };
    }
    const bt = iyiBitis(b, k);
    if (bt.length) return { k: 'bitir', c: bt[0] };
    const cf = ciftDiz(el, ok);
    const kalan = cf.ciftler.length >= 5 ? cf.kalan : elDiz(el, ok).kalan;
    const gor = {};
    d.atilan.flat().forEach((x) => { gor[etkin(x, ok)] = (gor[etkin(x, ok)] || 0) + 1; });
    const ad = kalan.filter((x) => !jokerMi(x, ok));
    if (!ad.length) return { k: 'at', c: el.find((x) => !jokerMi(x, ok)) };
    const y = yakinlik(ad, ok, z > 1 ? gor : null).map((p) => p + (z === 0 ? b.r() * 4 : 0));
    return { k: 'at', c: ad[y.indexOf(Math.min(...y))] };
  },
  gorunum(b, k) {
    if (yb(b)) return YUZBIR.gorunum(b, k);
    const d = b.d, ok = d.ok, el = d.eller[k], benim = d.sira === k;
    const at = benim && d.asama === 'at';
    const sol = b.sonraki(k, -1);
    const solT = d.atilan[sol];
    const oge = (c, ek) => tasOge(c, ok, at ? { k: 'at', c } : undefined, ek);
    let elB;
    if (d.duzen[k] === 'per') {
      const z = elDiz(el, ok), c = ciftDiz(el, ok);
      const cift = c.ciftler.length >= 5;
      const gr = cift ? c.ciftler : z.perler.map((p) => p.idler);
      elB = [
        ...(gr.length ? [{ ad: cift ? `Çiftlerin, ${gr.length} çift` : `Perlerin, ${gr.length} per`, tur: 'sira', istaka: true, ogeler: gr.flatMap((g, i) => g.map((x) => oge(x, { grup: i }))) }] : []),
        { ad: 'Kalan taşların', tur: 'sira', el: true, istaka: true, bos: 'Boşta taşın yok', ogeler: (cift ? c.kalan : z.kalan).map((x) => oge(x)) },
      ];
    } else elB = [{ ad: 'Istakan', tur: 'sira', el: true, istaka: true, ogeler: siraliEl(el, ok, d.duzen[k]).map((x) => oge(x)) }];
    const eylemler = [];
    if (benim && gosterebilir(b, k)) eylemler.push({ e: 'Göstergeyi göster', h: { k: 'goster' } });
    if (benim && d.asama === 'cek') {
      eylemler.push({ e: 'Ortadan çek', h: { k: 'cek' }, ana: true });
      if (solT.length) eylemler.push({ e: `Yerden ${tasAdi(solT[solT.length - 1], ok)} al`, h: { k: 'yerden' } });
    }
    if (at) iyiBitis(b, k).slice(0, 2).forEach((c) => eylemler.push({ e: `Bitir, ${tasAdi(c, ok)} at`, h: { k: 'bitir', c }, ana: true }));
    return {
      durum: benim ? (at ? 'Bir taş at' : 'Taş al') : `Ortada ${d.yigin.length} taş`,
      oyuncular: d.puan.map((p) => `${p} puan`),
      bolgeler: [
        { ad: 'Masa', tur: 'sira', masa: true, ogeler: [
          tasOge(d.gosterge, ok, undefined, { e: `Gösterge ${tipAdi(Math.floor(d.gosterge / 2))}`, alt: 'Gösterge' }),
          ...(solT.length ? [tasOge(solT[solT.length - 1], ok, undefined, { e: `${b.ad(sol)} attı: ${tasAdi(solT[solT.length - 1], ok)}`, alt: b.ad(sol) })] : []),
        ] },
        ...elB,
      ],
      eylemler,
      duzen: { v: d.duzen[k], secenekler: DUZEN },
      bilgi: `Okey ${tipAdi(ok)}. Ortada ${d.yigin.length} taş var. ${d.el}. el.` + (d.atilan.some((a) => a.length) ? ` Son atılanlar: ${d.atilan.map((a, i) => (a.length ? `${b.ad(i)} ${tasAdi(a[a.length - 1], ok)}` : '')).filter(Boolean).join(', ')}.` : ''),
    };
  },
};
