import { kucukHarf } from '../cekirdek/dil';
import { deste, deger, tur, kartAdi, kartOge, kartG, diz, guc, TURLER } from '../cekirdek/kartlar';

const esli = (b) => b.ayar.es === 'evet';
function elBaslat(b) {
  const d = b.d;
  const ds = b.karistir(deste());
  d.eller = [0, 1, 2, 3].map((k) => diz(ds.slice(k * 13, k * 13 + 13)));
  Object.assign(d, { asama: 'ihale', teklif: 4, sahip: -1, pas: [false, false, false, false], koz: -1, patladi: false, yer: [], alinan: [0, 0, 0, 0], cikan: [], son: [] });
  d.sira = b.sonraki(d.dagitan);
  b.yaz(`${d.el}. el dağıtıldı. İhaleyi ${b.ad(d.sira)} açıyor.`, 'karistir');
}
export function gecerli(d, k) {
  const el = d.eller[k];
  if (!d.yer.length) {
    const kozsuz = el.filter((c) => tur(c) !== d.koz);
    return d.patladi || !kozsuz.length ? el : kozsuz;
  }
  const ilk = tur(d.yer[0].c);
  const ayni = el.filter((c) => tur(c) === ilk);
  const kozlar = d.yer.filter((y) => tur(y.c) === d.koz).map((y) => guc(y.c));
  if (ayni.length) {
    if (ilk !== d.koz && kozlar.length) return ayni;
    const en = Math.max(...d.yer.filter((y) => tur(y.c) === ilk).map((y) => guc(y.c)));
    const b = ayni.filter((c) => guc(c) > en);
    return b.length ? b : ayni;
  }
  const koz = el.filter((c) => tur(c) === d.koz);
  if (!koz.length) return el;
  const b = koz.filter((c) => guc(c) > Math.max(0, ...kozlar));
  return b.length ? b : koz;
}
const kazanan = (d) => d.yer.reduce((a, y) => ((tur(y.c) === tur(a.c) && guc(y.c) > guc(a.c)) || (tur(y.c) === d.koz && tur(a.c) !== d.koz) ? y : a));
function kozGucu(el, t) {
  let p = 0;
  const kz = el.filter((c) => tur(c) === t);
  p += kz.filter((c) => guc(c) >= 12).length + Math.max(0, kz.length - 3) * 0.9;
  for (let s = 0; s < 4; s++) if (s !== t) {
    const x = el.filter((c) => tur(c) === s).map(guc);
    if (x.includes(14)) p += 0.95;
    if (x.includes(13) && x.length > 1) p += 0.7;
    if (x.includes(12) && x.length > 2) p += 0.3;
    if (x.length < 2 && kz.length > 2) p += 0.7;
  }
  return p;
}
const enIyiKoz = (el) => [0, 1, 2, 3].map((t) => [kozGucu(el, t), t]).sort((a, b) => b[0] - a[0])[0];
function elBitir(b) {
  const d = b.d;
  const t = esli(b) ? [0, 1, 0, 1].map((x, i) => d.alinan[i] + d.alinan[(i + 2) % 4]) : d.alinan;
  const fark = [0, 0, 0, 0];
  for (let k = 0; k < 4; k++) {
    const ihaleci = k === d.sahip || (esli(b) && k % 2 === d.sahip % 2);
    if (ihaleci) fark[k] = t[k] >= d.teklif ? t[k] : -d.teklif;
    else fark[k] = t[k] === 0 ? -d.teklif : t[k];
    d.puan[k] += fark[k];
  }
  const tuttu = t[d.sahip] >= d.teklif;
  const puanlar = '. Puanlar: ' + d.puan.map((p, k) => `${b.ad(k)} ${p}`).join(', ') + '.';
  b.yaz(`El bitti. ${b.ad(d.sahip)} ${d.teklif} demişti, ${t[d.sahip]} aldı; ${tuttu ? 'ihaleyi tuttu' : 'battı'}` + puanlar, 'elbitti', { [d.sahip]: `El bitti. ${d.teklif} demiştin, ${t[d.sahip]} aldın; ${tuttu ? 'ihaleyi tuttun' : 'battın'}` + puanlar });
  if (d.el >= +b.ayar.eller) return b.bitir(d.puan, { takim: esli(b) });
  d.el++;
  d.dagitan = b.sonraki(d.dagitan);
  elBaslat(b);
}
export default {
  id: 'batak', ad: 'Batak', tur: 'kart', enAz: 4, enCok: 4, sure: '15 dakika',
  ozet: 'İhaleyi al, kozu seç, söylediğin kadar el topla.',
  kurallar: [
    'Herkese 13 kart dağıtılır. Sırayla kaç el alabileceğini söylersin; en az 5. Daha yüksek söyleyemeyen pas der. Kimse söylemezse ihale 4 ile dağıtana kalır.',
    'İhaleyi alan kozu seçer ve ilk kartı atar.',
    'Yere atılan türden kartın varsa onu atmak ve elinden geliyorsa büyütmek zorundasın. O türden yoksa koz atarsın. Koz da yoksa istediğini atarsın.',
    'Koz bir kez oynanana kadar elde başka tür varken koz çıkılamaz.',
    'İhaleyi alan sözünü tutarsa aldığı el kadar puan yazar, tutamazsa söylediği kadar eksi yazar. Diğerleri aldıkları el kadar puan alır; hiç el alamayan ihale kadar eksi yazar.',
    'Eşli oyunda karşılıklı oturanlar ortaktır, aldıkları eller toplanır.',
  ],
  ayarlar: [
    { id: 'eller', ad: 'El sayısı', v: '5', secenekler: [['3', '3 el'], ['5', '5 el'], ['9', '9 el'], ['11', '11 el']] },
    { id: 'es', ad: 'Oyun türü', v: 'hayir', secenekler: [['hayir', 'Tek'], ['evet', 'Eşli']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: [0, 0, 0, 0], dagitan: b.tam(4) }); elBaslat(b); },
  hamleler(d, k) {
    if (d.asama === 'ihale') {
      const l = [{ k: 'pas' }];
      for (let s = Math.max(5, d.teklif + 1); s <= 13; s++) l.push({ k: 'soyle', s });
      return l;
    }
    if (d.asama === 'koz') return [0, 1, 2, 3].map((t) => ({ k: 'koz', t }));
    return gecerli(d, k).map((c) => ({ k: 'at', c }));
  },
  oyna(b, k, h) {
    const d = b.d;
    if (d.asama === 'ihale') {
      if (h.k === 'pas') { d.pas[k] = true; b.yap(k, 'pas dedi', 'pas'); } else { d.teklif = h.s; d.sahip = k; b.yap(k, `${h.s} dedi`, 'teklif'); }
      const kalan = [0, 1, 2, 3].filter((x) => !d.pas[x]);
      if (!kalan.length || (kalan.length === 1 && d.sahip >= 0) || d.teklif === 13) {
        if (d.sahip < 0) { d.sahip = d.dagitan; d.teklif = 4; }
        d.asama = 'koz';
        d.sira = d.sahip;
        b.yap(d.sahip, `ihaleyi ${d.teklif} ile aldı`, 'ihale');
        return;
      }
      do d.sira = b.sonraki(d.sira); while (d.pas[d.sira]);
      return;
    }
    if (d.asama === 'koz') { d.koz = h.t; d.asama = 'oyun'; b.yap(k, `kozu ${kucukHarf(TURLER[h.t])} seçti`, 'ihale'); return; }
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.yer.push({ k, c: h.c });
    d.cikan.push(h.c);
    if (tur(h.c) === d.koz && !d.patladi) { d.patladi = true; }
    b.yap(k, `${kartAdi(h.c)} attı`, 'kart');
    if (d.yer.length < 4) { d.sira = b.sonraki(k); return; }
    const w = kazanan(d);
    d.alinan[w.k]++;
    d.son = d.yer;
    d.yer = [];
    b.yap(w.k, `eli aldı`, 'topla');
    d.sira = w.k;
    if (!d.eller[w.k].length) elBitir(b);
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    if (d.asama === 'ihale') {
      let [g] = enIyiKoz(el);
      if (esli(b)) g += d.sahip >= 0 && d.sahip % 2 === k % 2 ? 0.5 : 2.2; // ihale eşindeyse kolay kolay yükseltme
      const s = Math.max(5, d.teklif + 1);
      return Math.floor(g + (z === 0 ? b.r() * 2 - 1 : 0.3)) >= s ? { k: 'soyle', s } : { k: 'pas' };
    }
    if (d.asama === 'koz') return { k: 'koz', t: enIyiKoz(el)[1] };
    const l = gecerli(d, k);
    if (z === 0 && b.r() < 0.4) return { k: 'at', c: b.sec(l) };
    const art = [...l].sort((x, y) => (tur(x) === d.koz) - (tur(y) === d.koz) || guc(x) - guc(y));
    if (!d.yer.length) {
      // Çıkmamış en büyük kart benimse onu oyna, değilse küçük çık
      const buyukler = l.filter((c) => { for (let g = guc(c) + 1; g <= 14; g++) { const x = tur(c) * 13 + (g === 14 ? 1 : g) - 1; if (!d.cikan.includes(x) && !el.includes(x)) return false; } return true; });
      const s = buyukler.sort((x, y) => (tur(x) === d.koz) - (tur(y) === d.koz));
      if (s.length) return { k: 'at', c: s[0] };
      return { k: 'at', c: art[0] };
    }
    const w = kazanan(d);
    if (esli(b) && w.k % 2 === k % 2 && d.yer.length === 3) return { k: 'at', c: art[0] };
    const alan = art.filter((c) => { const e = { yer: [...d.yer, { k, c }], koz: d.koz }; return kazanan(e).k === k; });
    if (!alan.length) return { k: 'at', c: art[0] };
    return { k: 'at', c: d.yer.length === 3 ? alan[0] : tur(alan[0]) === d.koz ? alan[0] : alan[alan.length - 1] };
  },
  gorunum(b, k) {
    const d = b.d;
    const kozAd = d.koz >= 0 ? TURLER[d.koz] : '';
    let durum;
    if (d.asama === 'ihale') durum = d.sahip >= 0 ? `İhale ${d.sahip === k ? 'sende' : b.ad(d.sahip) + ' oyuncusunda'}, ${d.teklif}` : 'İhale başlıyor, en az 5';
    else if (d.asama === 'koz') durum = d.sahip === k ? `Kozu seç, ihale ${d.teklif}` : `${b.ad(d.sahip)} koz seçiyor, ihale ${d.teklif}`;
    else durum = d.yer.length ? 'Yerde ' + d.yer.map((y) => kartAdi(y.c)).join(', ') : d.sira === k ? 'İlk kartı sen at' : 'Yer boş';
    const g = d.asama === 'oyun' && d.sira === k ? gecerli(d, k) : [];
    const eylemler = [];
    if (d.sira === k && d.asama !== 'oyun') for (const h of this.hamleler(d, k)) eylemler.push({ e: h.k === 'pas' ? 'Pas' : h.k === 'soyle' ? `${h.s} de` : `Koz ${TURLER[h.t]}`, h });
    return {
      durum, kisa: d.asama === 'oyun' && d.yer.length ? '' : undefined,
      oyuncuKisa: [0, 1, 2, 3].map((i) => (d.asama === 'ihale' ? (d.pas[i] ? 'pas' : `${d.puan[i]} puan`) : `${d.alinan[i]} el${d.sahip === i ? `, ihale ${d.teklif}` : ''}`)),
      oyuncular: [0, 1, 2, 3].map((i) => `${d.puan[i]} puan, ${d.alinan[i]} el` + (d.sahip === i && d.asama !== 'ihale' ? `, ihale ${d.teklif}` : '') + (d.asama === 'ihale' && d.pas[i] ? ', pas' : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: d.yer.map((y) => ({ id: y.c, e: `${b.ad(y.k)}: ${kartAdi(y.c)}`, g: kartG(y.c), alt: b.ad(y.k) })) },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: d.eller[k].map((c) => ({ ...kartOge(c, g.includes(c) ? { k: 'at', c } : undefined), pasif: g.length > 0 && !g.includes(c) })) },
      ],
      eylemler,
      bilgi: (kozAd ? `Koz ${kozAd}. İhale ${b.ad(d.sahip)}, ${d.teklif}. ` : '') + `${d.el}. el, toplam ${b.ayar.eller}.` + (d.son.length ? ` Önceki el: ${d.son.map((y) => b.ad(y.k) + ' ' + kartAdi(y.c)).join(', ')}.` : ''),
    };
  },
};
