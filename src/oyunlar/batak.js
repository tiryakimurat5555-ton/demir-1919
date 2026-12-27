import { kucukHarf } from '../cekirdek/dil';
import { deste, tur, kartAdi, kartOge, kartG, diz, guc, TURLER } from '../cekirdek/kartlar';

const MACA = 3;
const turu = (b) => b.ayar.tur || (b.ayar.es === 'evet' ? 'esli' : 'tek');
const maca = (b) => turu(b) === 'maca';
const esli = (b) => turu(b) === 'esli' && b.n === 4;
const gommeli = (b) => b.n === 3 && !maca(b);
const enAzIhale = (b) => +(b.ayar.enaz || 5);
const herkes = (b) => Array.from({ length: b.n }, (_, k) => k);
function elBaslat(b) {
  const d = b.d, n = b.n;
  // Üç kişi: gömmelide 16'şar kart ve dört gömü, koz maçada sinek 2 çıkar ve 17'şer kart
  const ds = b.karistir(deste().filter((c) => !(n === 3 && maca(b) && c === 1)));
  const adet = n === 4 ? 13 : maca(b) ? 17 : 16;
  d.eller = herkes(b).map((k) => diz(ds.slice(k * adet, k * adet + adet)));
  d.gomu = gommeli(b) ? ds.slice(48) : [];
  Object.assign(d, { asama: maca(b) ? 'soz' : 'ihale', teklif: enAzIhale(b) - 1, sahip: -1, pas: Array(n).fill(false), soz: Array(n).fill(0), koz: maca(b) ? MACA : -1, patladi: false, yer: [], alinan: Array(n).fill(0), cikan: [], son: [], adet });
  d.sira = b.sonraki(d.dagitan);
  b.yaz(`${d.el}. el dağıtıldı. ${maca(b) ? `Koz maça. İlk sözü ${b.ad(d.sira)} söylüyor.` : `İhaleyi ${b.ad(d.sira)} açıyor.`}`, 'karistir');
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
// Gömülecek dört kart: koz dışından, as ve papaz olmayan, kısa türlerin küçükleri
const gomulecek = (el) => { const [, kz] = enIyiKoz(el), boy = (c) => el.filter((x) => tur(x) === tur(c)).length; const ag = (c) => (tur(c) === kz ? 100 : 0) + (guc(c) > 12 ? 50 : 0) + boy(c) * 3 + guc(c); return [...el].sort((x, y) => ag(x) - ag(y)).slice(0, 4); };
function elBitir(b) {
  const d = b.d;
  const puanlar = () => 'Puanlar: ' + d.puan.map((p, k) => `${b.ad(k)} ${p}`).join(', ') + '.';
  if (maca(b)) {
    d.alinan.forEach((a, k) => { const s = d.soz[k], tut = a >= s; d.puan[k] += tut ? s * 10 + a - s : -s * 10; b.yap(k, `${s} demişti, ${a} aldı, ${tut ? 'tuttu' : 'battı'}`, tut ? undefined : 'ceza', `${s} demiştin, ${a} aldın, ${tut ? 'tuttun' : 'battın'}`); });
    b.yaz('El bitti. ' + puanlar(), 'elbitti');
  } else {
    const t = esli(b) ? d.alinan.map((x, i) => x + d.alinan[(i + 2) % 4]) : d.alinan;
    for (const k of herkes(b)) {
      const ihaleci = k === d.sahip || (esli(b) && k % 2 === d.sahip % 2);
      if (ihaleci) d.puan[k] += t[k] >= d.teklif ? t[k] : -d.teklif;
      else d.puan[k] += t[k] === 0 && b.ayar.yan !== 'hayir' ? -d.teklif : t[k];
    }
    const tuttu = t[d.sahip] >= d.teklif;
    b.yaz(`El bitti. ${b.ad(d.sahip)} ${d.teklif} demişti, ${t[d.sahip]} aldı; ${tuttu ? 'ihaleyi tuttu' : 'battı'}. ` + puanlar(), 'elbitti', { [d.sahip]: `El bitti. ${d.teklif} demiştin, ${t[d.sahip]} aldın; ${tuttu ? 'ihaleyi tuttun' : 'battın'}. ` + puanlar() });
  }
  if (d.el >= +b.ayar.eller) return b.bitir(d.puan, { takim: esli(b) });
  d.el++;
  d.dagitan = b.sonraki(d.dagitan);
  b.ara('el');
  elBaslat(b);
}
export default {
  id: 'batak', ad: 'Batak', tur: 'kart', enAz: 3, enCok: 4, kisi: 4, sure: '15 dakika',
  ozet: 'İhaleyi al, kozu seç, söylediğin kadar el topla.',
  kurallar: [
    'Dört kişiye on üçer kart dağıtılır. Sırayla kaç el alabileceğini söylersin. Daha yüksek söyleyemeyen pas der. Kimse söylemezse ihale, en az sayının bir eksiğiyle dağıtana kalır.',
    'İhaleyi alan kozu seçer ve ilk kartı atar.',
    'Yere atılan türden kartın varsa onu atmak ve elinden geliyorsa büyütmek zorundasın. O türden yoksa koz atarsın. Yerde koz varsa daha büyüğünü atmaya çalışırsın. Koz da yoksa istediğini atarsın.',
    'Koz bir kez oynanana kadar elde başka tür varken koz çıkılamaz.',
    'İhaleyi alan sözünü tutarsa aldığı el kadar puan yazar, tutamazsa söylediği kadar eksi yazar. Diğerleri aldıkları el kadar puan alır. Yan batma açıksa hiç el alamayan da ihale kadar eksi yazar.',
  ],
  cesitler: [
    ['Eşli', 'Dört kişiyle oynanır. Karşılıklı oturanlar ortaktır, aldıkları eller toplanır.'],
    ['Koz maça', 'İhale yoktur, koz hep maçadır. Herkes kaç el alacağını söyler. Tutan, söylediğinin on katını ve her fazla el için 1 puan alır. Tutamayan söylediğinin on katını kaybeder.'],
    ['Gömmeli', 'Üç kişiyle oynanır. Herkese on altı kart dağıtılır, dört kart gömü kalır. İhaleyi alan gömüyü alır, elinden dört kart gömer, sonra kozu seçer.'],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Oyun türü', v: 'tek', secenekler: [['tek', 'İhaleli, herkes tek'], ['esli', 'İhaleli, eşli'], ['maca', 'Koz maça']] },
    { id: 'eller', ad: 'El sayısı', v: '5', secenekler: [['3', '3 el'], ['5', '5 el'], ['9', '9 el'], ['11', '11 el']] },
    { id: 'enaz', ad: 'İhale en az', v: '5', secenekler: [['5', '5'], ['6', '6'], ['7', '7'], ['8', '8']], goster: (a) => a.tur !== 'maca' },
    { id: 'yan', ad: 'Hiç el alamayan', v: 'evet', secenekler: [['evet', 'Batar'], ['hayir', 'Batmaz']], goster: (a) => a.tur !== 'maca' },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: Array(b.n).fill(0), dagitan: b.tam(b.n) }); elBaslat(b); },
  hamleler(d, k, b) {
    const enCok = d.adet || 13;
    if (d.asama === 'soz') return Array.from({ length: enCok }, (_, i) => ({ k: 'soyle', s: i + 1 }));
    if (d.asama === 'ihale') {
      const l = [{ k: 'pas' }];
      for (let s = d.teklif + 1; s <= enCok; s++) l.push({ k: 'soyle', s });
      return l;
    }
    if (d.asama === 'gom') return [{ k: 'gom', sec: gomulecek(d.eller[k]) }];
    if (d.asama === 'koz') return [0, 1, 2, 3].map((t) => ({ k: 'koz', t }));
    return gecerli(d, k).map((c) => ({ k: 'at', c }));
  },
  dogrula(b, k, h) {
    if (h.k !== 'gom') return undefined;
    const s = h.sec;
    if (b.d.asama !== 'gom') return 'Bu hamle şu anda yapılamaz.';
    if (!Array.isArray(s) || s.length !== 4 || new Set(s).size !== 4) return 'Gömmek için dört kart seç.';
    return s.every((c) => b.d.eller[k].includes(c)) ? '' : 'Bu kartlar elinde yok.';
  },
  oyna(b, k, h) {
    const d = b.d;
    if (d.asama === 'soz') {
      d.soz[k] = h.s; b.yap(k, `${h.s} dedi`, 'teklif');
      d.sira = b.sonraki(k);
      if (d.soz.every((x) => x)) { d.asama = 'oyun'; b.yaz(`İlk kartı ${b.ad(d.sira)} atıyor.`, 'ihale'); }
      return;
    }
    if (d.asama === 'ihale') {
      if (h.k === 'pas') { d.pas[k] = true; b.yap(k, 'pas dedi', 'pas'); } else { d.teklif = h.s; d.sahip = k; b.yap(k, `${h.s} dedi`, 'teklif'); }
      const kalan = herkes(b).filter((x) => !d.pas[x]);
      if (!kalan.length || (kalan.length === 1 && d.sahip >= 0) || d.teklif === d.adet) {
        if (d.sahip < 0) d.sahip = d.dagitan;
        d.asama = 'koz';
        d.sira = d.sahip;
        b.yap(d.sahip, `ihaleyi ${d.teklif} ile aldı`, 'ihale');
        if (d.gomu && d.gomu.length) { d.eller[d.sahip] = diz([...d.eller[d.sahip], ...d.gomu]); b.ozel(d.sahip, `Gömüden ${d.gomu.map(kartAdi).join(', ')} geldi.`, 'dagit'); d.gomu = []; d.asama = 'gom'; }
        return;
      }
      do d.sira = b.sonraki(d.sira); while (d.pas[d.sira]);
      return;
    }
    if (d.asama === 'gom') { d.eller[k] = d.eller[k].filter((c) => !h.sec.includes(c)); d.cikan.push(...h.sec); d.asama = 'koz'; b.yap(k, 'dört kart gömdü', 'kart'); return; }
    if (d.asama === 'koz') { d.koz = h.t; d.asama = 'oyun'; b.yap(k, `kozu ${kucukHarf(TURLER[h.t])} seçti`, 'ihale'); return; }
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.yer.push({ k, c: h.c });
    d.cikan.push(h.c);
    if (tur(h.c) === d.koz && !d.patladi) { d.patladi = true; }
    b.yap(k, `${kartAdi(h.c)} attı`, 'kart');
    if (d.yer.length < b.n) { d.sira = b.sonraki(k); return; }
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
    if (d.asama === 'soz') return { k: 'soyle', s: Math.max(1, Math.min(d.adet, Math.floor(kozGucu(el, MACA) * (b.n === 3 ? 1.15 : 0.95) + (z === 0 ? b.r() * 3 - 1.5 : 0.2)))) };
    if (d.asama === 'gom') return { k: 'gom', sec: gomulecek(el) };
    if (d.asama === 'ihale') {
      let [g] = enIyiKoz(el);
      if (b.n === 3) g += 1.2; // gömü eli güçlendirir
      if (esli(b)) g += d.sahip >= 0 && d.sahip % 2 === k % 2 ? 0.5 : 2.2; // ihale eşindeyse kolay kolay yükseltme
      const s = d.teklif + 1;
      return s <= d.adet && Math.floor(g + (z === 0 ? b.r() * 2 - 1 : 0.3)) >= s ? { k: 'soyle', s } : { k: 'pas' };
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
    const w = kazanan(d), sonuncu = d.yer.length === b.n - 1;
    if (esli(b) && w.k % 2 === k % 2 && sonuncu) return { k: 'at', c: art[0] };
    const alan = art.filter((c) => { const e = { yer: [...d.yer, { k, c }], koz: d.koz }; return kazanan(e).k === k; });
    if (!alan.length) return { k: 'at', c: art[0] };
    return { k: 'at', c: sonuncu ? alan[0] : tur(alan[0]) === d.koz ? alan[0] : alan[alan.length - 1] };
  },
  gorunum(b, k) {
    const d = b.d, mc = maca(b), hepsi = herkes(b);
    const soz = d.soz || [];
    let durum;
    if (d.asama === 'soz') durum = d.sira === k ? 'Kaç el alacaksın?' : 'Sözler söyleniyor, koz maça';
    else if (d.asama === 'ihale') durum = d.sahip >= 0 ? `İhale ${d.sahip === k ? 'sende' : b.ad(d.sahip) + ' oyuncusunda'}, ${d.teklif}` : `İhale başlıyor, en az ${d.teklif + 1}`;
    else if (d.asama === 'gom') durum = d.sahip === k ? 'Gömmek için dört kart seç' : `${b.ad(d.sahip)} kart gömüyor`;
    else if (d.asama === 'koz') durum = d.sahip === k ? `Kozu seç, ihale ${d.teklif}` : `${b.ad(d.sahip)} koz seçiyor, ihale ${d.teklif}`;
    else durum = d.yer.length ? 'Yerde ' + d.yer.map((y) => kartAdi(y.c)).join(', ') : d.sira === k ? 'İlk kartı sen at' : 'Yer boş';
    const g = d.asama === 'oyun' && d.sira === k ? gecerli(d, k) : [];
    const gom = d.asama === 'gom' && d.sira === k;
    const eylemler = [];
    if (gom) eylemler.push({ e: 'Seçilenleri göm', eSay: '{n} kartı göm', h: { k: 'gom' }, secimli: true, ana: true });
    else if (d.sira === k && d.asama !== 'oyun') for (const h of this.hamleler(d, k, b)) eylemler.push({ e: h.k === 'pas' ? 'Pas' : h.k === 'soyle' ? `${h.s} de` : `Koz ${TURLER[h.t]}`, h });
    // Sayılar çoksa ilk altısı düğme olur, gerisi tek düğmenin içinde açılır
    if (eylemler.length > 8) { const say = eylemler.filter((x) => x.h.k === 'soyle').slice(6); eylemler.splice(eylemler.length - say.length, say.length, { e: 'Daha çok', soru: 'Kaç el?', secenek: say }); }
    const sz = (i) => (mc ? (soz[i] ? `, sözü ${soz[i]}` : '') : d.sahip === i && d.asama !== 'ihale' ? `, ihale ${d.teklif}` : '');
    return {
      durum, kisa: d.asama === 'oyun' && d.yer.length ? '' : undefined,
      oyuncuKisa: hepsi.map((i) => (d.asama === 'ihale' ? (d.pas[i] ? 'pas' : `${d.puan[i]} puan`) : mc && soz[i] ? `${d.alinan[i]} el, söz ${soz[i]}` : `${d.alinan[i]} el${d.sahip === i ? `, ihale ${d.teklif}` : ''}`)),
      oyuncular: hepsi.map((i) => `${d.puan[i]} puan, ${d.alinan[i]} el` + sz(i) + (d.asama === 'ihale' && d.pas[i] ? ', pas' : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: d.yer.map((y) => ({ id: y.c, e: `${b.ad(y.k)}: ${kartAdi(y.c)}`, g: kartG(y.c), alt: b.ad(y.k) })) },
        { ad: 'Elin', tur: 'sira', el: true, ...(gom ? { coklu: true, enCok: 4 } : {}), ogeler: d.eller[k].map((c) => ({ ...kartOge(c, g.includes(c) ? { k: 'at', c } : undefined), pasif: g.length > 0 && !g.includes(c) })) },
      ],
      eylemler,
      bilgi: (mc ? 'Koz maça. ' : d.koz >= 0 ? `Koz ${kucukHarf(TURLER[d.koz])}. İhale ${b.ad(d.sahip)}, ${d.teklif}. ` : '') + `${d.el}. el, toplam ${b.ayar.eller}.` + (d.son.length ? ` Önceki el: ${d.son.map((y) => b.ad(y.k) + ' ' + kartAdi(y.c)).join(', ')}.` : ''),
    };
  },
};
