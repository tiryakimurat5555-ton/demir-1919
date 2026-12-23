import { kucukHarf } from '../cekirdek/dil';
// Bin Mil: yol, engel ve çare kartlarıyla oynanan yarış.
const K = {
  ln: ['Lastik patladı', 3, 'engel'], bz: ['Benzin bitti', 3, 'engel'], kz: ['Kaza', 3, 'engel'], hs: ['Hız sınırı', 4, 'engel'], kr: ['Kırmızı ışık', 5, 'engel'],
  yl: ['Yedek lastik', 6, 'care'], by: ['Benzin', 6, 'care'], tm: ['Tamir', 6, 'care'], ss: ['Sınır sonu', 6, 'care'], ys: ['Yeşil ışık', 14, 'care'],
  pl: ['Patlamaz lastik', 1, 'koruma'], dp: ['Yedek depo', 1, 'koruma'], us: ['Usta sürücü', 1, 'koruma'], on: ['Geçiş üstünlüğü', 1, 'koruma'],
};
const YOL = { 25: 10, 50: 10, 75: 10, 100: 12, 200: 4 };
const CARE = { ln: 'yl', bz: 'by', kz: 'tm', hs: 'ss', kr: 'ys' };
const KORUR = { pl: ['ln'], dp: ['bz'], us: ['kz'], on: ['kr', 'hs'] };
const adi = (c) => (typeof c.t === 'number' ? `${c.t} mil` : K[c.t][0]);
const sinif = (c) => (typeof c.t === 'number' ? 'yol' : K[c.t][2]);
const g = (c) => ({ t: 'km', c: c.t, s: sinif(c), ad: adi(c) });
const korunur = (o, e) => o.koruma.some((x) => KORUR[x].includes(e));
const gider = (o) => !o.engel && (o.yesil || o.koruma.includes('on'));
const SIRA = { yol: 0, care: 1, engel: 2, koruma: 3 };
function cek(b, k) {
  const d = b.d;
  if (!d.deste.length) { if (!d.atik.length) return null; d.deste = b.karistir(d.atik); d.atik = []; b.yaz('Atılan kartlar karıştırılıp desteye kondu.', 'karistir'); }
  const c = d.deste.pop();
  d.eller[k].push(c);
  return c;
}
function sirayaGec(b, k) {
  const d = b.d;
  d.sira = k;
  const c = cek(b, k);
  if (c) b.ozel(k, `${adi(c)} çektin.`, 'cek');
}
function yolda(b, o) { return +b.ayar.yol - o.km; }
const oynanir = (b, d, k, c) => {
  const o = d.o[k];
  if (typeof c.t === 'number') return gider(o) && c.t <= yolda(b, o) && !(o.sinir && c.t > 50) && !(c.t === 200 && o.iki >= 2);
  if (sinif(c) === 'koruma') return true;
  if (c.t === 'ss') return o.sinir;
  if (c.t === 'ys') return !o.yesil && !o.engel && !o.koruma.includes('on') ? true : o.engel === 'kr';
  return o.engel && CARE[o.engel] === c.t;
};
const hedefler = (b, d, k, c) => d.o.map((_, i) => i).filter((i) => i !== k && !korunur(d.o[i], c.t) && (c.t === 'hs' ? !d.o[i].sinir : !d.o[i].engel && gider(d.o[i])));
function koru(b, k, c) {
  const o = b.d.o[k];
  o.koruma.push(c.t);
  if (KORUR[c.t].includes(o.engel)) { o.engel = null; o.yesil = true; }
  if (c.t === 'on') { o.sinir = false; }
}
export default {
  id: 'binkm', ad: 'Bin Mil', tur: 'kart', enAz: 2, enCok: 4, sure: '10 dakika',
  ozet: 'Yola çık, engelleri aş, bitişe ilk sen var.',
  kurallar: [
    'Elinde altı kart olur. Sıran gelince bir kart çeker, bir kart oynar ya da atarsın.',
    'Yola çıkmak için önce yeşil ışık gerekir. Sonra mil kartlarıyla ilerlersin. Bitişe tam sayıyla varmalısın; fazlası oynanamaz. 200 mil kartını en çok iki kez kullanabilirsin.',
    'Rakiplerine engel atabilirsin: lastik patladı, benzin bitti, kaza, kırmızı ışık durdurur; hız sınırı 50 milden büyük kartları engeller.',
    'Her engelin çaresi vardır: yedek lastik, benzin, tamir, yeşil ışık, sınır sonu. Lastik, benzin ve kazadan sonra yola devam için yeniden yeşil ışık gerekir.',
    'Koruma kartları o engele karşı kalıcı koruma sağlar. Geçiş üstünlüğü hem kırmızı ışıktan hem hız sınırından korur ve yeşil ışık gerektirmez. Engelin sürerken oynadığın koruma onu da kaldırır ve hemen yola devam edersin. Sana engel atıldığında koruman elindeyse kendiliğinden oynanır ve sıra sana geçer.',
  ],
  ayarlar: [{ id: 'yol', ad: 'Yol', v: '1000', secenekler: [['500', '500 mil'], ['700', '700 mil'], ['1000', '1000 mil']] }],
  kur(b) {
    const d = b.d;
    let id = 0;
    const ds = [];
    for (const t in YOL) for (let i = 0; i < YOL[t]; i++) ds.push({ id: id++, t: +t });
    for (const t in K) for (let i = 0; i < K[t][1]; i++) ds.push({ id: id++, t });
    d.deste = b.karistir(ds);
    d.atik = [];
    d.eller = b.m.koltuklar.map(() => d.deste.splice(0, 6));
    d.o = b.m.koltuklar.map(() => ({ km: 0, engel: null, sinir: false, yesil: false, koruma: [], iki: 0 }));
    b.yaz(`Yarış başlıyor, yol ${b.ayar.yol} mil. Altışar kart dağıtıldı.`, 'karistir');
    sirayaGec(b, b.tam(b.n));
  },
  hamleler(d, k, b) {
    const l = [];
    for (const c of d.eller[k]) {
      if (sinif(c) === 'engel') for (const h of hedefler(b, d, k, c)) l.push({ k: 'oyna', c: c.id, h });
      else if (oynanir(b, d, k, c)) l.push({ k: 'oyna', c: c.id });
      l.push({ k: 'at', c: c.id });
    }
    return l;
  },
  oyna(b, k, h) {
    const d = b.d, o = d.o[k];
    if (b.m.hamleNo > 1200) { b.yaz('Yarış çok uzadı, en çok yol alan kazanıyor.'); return b.bitir(d.o.map((x) => x.km), { birim: 'mil' }); }
    const [c] = d.eller[k].splice(d.eller[k].findIndex((x) => x.id === h.c), 1);
    if (h.k === 'at') { d.atik.push(c); b.yap(k, `${adi(c)} kartını attı`, 'kart'); return sirayaGec(b, b.sonraki(k)); }
    if (typeof c.t === 'number') {
      d.atik.push(c);
      o.km += c.t; if (c.t === 200) o.iki++;
      b.yap(k, `${c.t} mil gitti, toplam ${o.km} yaptı`, 'yol', `${c.t} mil gittin, toplam ${o.km}`);
      if (o.km === +b.ayar.yol) { b.yap(k, 'bitişe vardı', 'elbitti'); return b.bitir(d.o.map((x) => x.km), { birim: 'mil' }); }
      return sirayaGec(b, b.sonraki(k));
    }
    if (sinif(c) === 'koruma') { koru(b, k, c); b.yap(k, `${adi(c)} korumasını açtı`, 'pisti'); return sirayaGec(b, k); }
    if (sinif(c) === 'care') {
      d.atik.push(c);
      if (c.t === 'ss') o.sinir = false;
      else if (c.t === 'ys') { o.engel = null; o.yesil = true; } else { o.engel = null; if (!o.koruma.includes('on')) o.yesil = false; }
      b.yap(k, `${adi(c)} kartını oynadı`, 'topla');
      return sirayaGec(b, b.sonraki(k));
    }
    const y = d.o[h.h];
    b.yap(k, `${b.ad(h.h)} oyuncusuna ${adi(c)} attı`, 'saldiri');
    const kr = d.eller[h.h].find((x) => KORUR[x.t] && KORUR[x.t].includes(c.t));
    d.atik.push(c);
    if (kr) {
      d.eller[h.h].splice(d.eller[h.h].indexOf(kr), 1);
      koru(b, h.h, kr);
      b.yap(h.h, `${adi(kr)} ile engeli boşa çıkardı`, 'pisti');
      const yeni = cek(b, h.h);
      if (yeni) b.ozel(h.h, `${adi(yeni)} çektin.`, 'cek');
      return sirayaGec(b, h.h);
    }
    if (c.t === 'hs') y.sinir = true; else { y.engel = c.t; y.yesil = false; }
    b.ozel(h.h, c.t === 'hs' ? 'Artık en çok 50 mil gidebilirsin.' : `Durdun, çaresi ${adi({ t: CARE[c.t] })}.`, 'ceza');
    sirayaGec(b, b.sonraki(k));
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), o = d.o[k];
    const c = (h) => d.eller[k].find((x) => x.id === h.c);
    if (z === 0 && b.r() < 0.3) return b.sec(l);
    const deg = (h) => {
      const x = c(h), s = sinif(x);
      if (h.k === 'oyna') {
        if (s === 'yol') return 100 + x.t / 5 + (x.t === yolda(b, o) ? 500 : 0);
        if (s === 'care') return x.t === 'ss' ? 115 : 160;
        if (s === 'engel') return 95 + d.o[h.h].km / 20 + (x.t === 'hs' ? 0 : 12) + (z > 1 && yolda(b, d.o[h.h]) <= 200 ? 60 : 0);
        return d.deste.length < 20 || KORUR[x.t].includes(o.engel) || (x.t === 'on' && !gider(o) && !o.engel) ? 170 : 40;
      }
      // Atma: gereksizler önce
      if (s === 'koruma') return -100;
      if (s === 'yol') return x.t > yolda(b, o) || (x.t === 200 && o.iki > 1) ? 60 : 30 - x.t / 10;
      const e = Object.keys(CARE).find((y) => CARE[y] === x.t);
      if (e && korunur(o, e)) return 58;
      const ayni = d.eller[k].filter((y) => y.t === x.t).length;
      return (ayni > 1 ? 35 : 5) - (x.t === 'ys' ? 20 : 0);
    };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const durum = (o) => (o.engel ? kucukHarf(K[o.engel][0]) : gider(o) ? 'yolda' : 'yeşil ışık bekliyor') + (o.sinir ? ', hız sınırı var' : '') + (o.koruma.length ? ', korumalar: ' + o.koruma.map((x) => kucukHarf(K[x][0])).join(', ') : '');
    const el = [...d.eller[k]].sort((x, y) => SIRA[sinif(x)] - SIRA[sinif(y)] || (typeof x.t === 'number' ? x.t - y.t : String(x.t) < String(y.t) ? -1 : 1));
    const tek = el.filter((c, i) => el.findIndex((x) => x.t === c.t) === i); // aynı kartlar tek durak
    return {
      kisa: '',
      durum: `${d.o[k].km} mildesin, ${durum(d.o[k])}`,
      oyuncuKisa: d.o.map((o) => `${o.km} mil${o.engel ? ', durdu' : ''}`),
      oyuncular: d.o.map((o) => `${o.km} mil, ${durum(o)}`),
      bolgeler: [
        { ad: 'Yol', tur: 'yol', masa: true, son: +b.ayar.yol, seritler: d.o.map((o, i) => ({ ad: b.ad(i), km: o.km, dur: !gider(o), ben: i === k })) },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: tek.map((c) => {
          const kac = el.filter((x) => x.t === c.t).length, ort = { id: c.id, g: g(c), e: adi(c) + (kac > 1 ? `, ${kac} tane` : ''), ...(kac > 1 ? { yigin: kac - 1, alt: `${kac} tane` } : {}) };
          if (!benim) return ort;
          const s = [];
          if (sinif(c) === 'engel') hedefler(b, d, k, c).forEach((h) => s.push({ e: `${b.ad(h)} oyuncusuna at, ${d.o[h].km} milde`, h: { k: 'oyna', c: c.id, h } }));
          else if (oynanir(b, d, k, c)) s.push({ e: 'Oyna', h: { k: 'oyna', c: c.id } });
          const uygun = s.length > 0;
          const at = { e: 'Kartı at, oynama', h: { k: 'at', c: c.id } };
          // Tek yolu olan kart doğrudan oynanır; atmak rotorda ve alttaki Kart at düğmesinde
          return s.length === 1 ? { ...ort, h: s[0].h, yan: [at] } : { ...ort, pasif: !uygun, secenek: [...s, at], soru: adi(c) };
        }) },
      ],
      eylemler: benim ? [{ e: 'Kart at', soru: 'Hangi kartı atacaksın?', secenek: tek.map((c) => ({ e: adi(c), h: { k: 'at', c: c.id } })) }] : [],
      bilgi: `Destede ${d.deste.length} kart var.`,
    };
  },
};
