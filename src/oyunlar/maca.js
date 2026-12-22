import { deste, deger, tur, guc, kartAdi, kartOge, kartG, diz } from '../cekirdek/kartlar';

const CIKAR = { 3: [14], 4: [], 5: [14, 1], 6: [1, 14, 27, 40] }; // eşit dağıtmak için çıkan ikililer
const esli = (b) => b.n === 4 && b.ayar.es === 'evet';
function gecerli(d, k) {
  const el = d.eller[k];
  if (!d.yer.length) { const x = el.filter((c) => tur(c) !== 3); return d.kirildi || !x.length ? el : x; }
  const a = el.filter((c) => tur(c) === tur(d.yer[0].c));
  return a.length ? a : el;
}
const alan = (yer) => yer.reduce((a, y) => ((tur(y.c) === tur(a.c) && guc(y.c) > guc(a.c)) || (tur(y.c) === 3 && tur(a.c) !== 3) ? y : a));
function elBaslat(b) {
  const d = b.d, ds = b.karistir(deste().filter((c) => !CIKAR[b.n].includes(c)));
  d.boy = Math.floor(ds.length / b.n);
  d.eller = b.m.koltuklar.map((_, k) => diz(ds.slice(k * d.boy, (k + 1) * d.boy)));
  Object.assign(d, { asama: 'soz', soz: d.eller.map(() => -1), alinan: d.eller.map(() => 0), yer: [], son: [], kirildi: false, cikan: [], elNo: 0, sira: b.sonraki(d.dagitan) });
  b.yaz(`${d.el}. el dağıtıldı. Kaç el alacağını önce ${b.ad(d.sira)} söylüyor.`, 'karistir');
}
// Bir tarafın (tek oyuncu ya da eşler) puanı ve fazla eli
export function macaPuan(b, uyeler, soz, alinan) {
  let p = 0, torba = 0, s = 0, a = 0;
  for (const u of uyeler) {
    if (soz[u] === 0) { p += alinan[u] ? -100 : 100; torba += alinan[u]; } else { s += soz[u]; a += alinan[u]; }
  }
  if (s) {
    if (a >= s) { p += s * 10; torba += a - s; if (b.ayar.ek === 'evet') { if (a === s && s <= 2 && b.n <= 4) p += 20; const esik = { 3: 10, 4: 7, 5: 6, 6: 5 }[b.n] * (uyeler.length > 1 ? 1.5 : 1); if (a >= esik) p += Math.floor(a - esik + 1) * 10; } } else p -= s * 10;
  }
  return { p, torba };
}
function elBitir(b) {
  const d = b.d, tk = esli(b) ? [[0, 2], [1, 3]] : d.eller.map((_, i) => [i]);
  const parca = [];
  tk.forEach((u) => {
    const { p, torba } = macaPuan(b, u, d.soz, d.alinan);
    const once = Math.floor(d.torba[u[0]] / 10), yeni = d.torba[u[0]] + torba;
    const c = (Math.floor(yeni / 10) - once) * 100;
    u.forEach((x) => { d.puan[x] += p + torba - c; d.torba[x] = yeni; });
    parca.push(`${u.map((x) => b.ad(x)).join(' ve ')} ${p + torba - c}, toplam ${d.puan[u[0]]}` + (c ? ', on fazla el için 100 kayıp' : ''));
  });
  b.yaz('El bitti. ' + parca.join('. ').replace(/-(\d)/g, 'eksi $1') + '.', 'elbitti');
  const en = Math.max(...d.puan);
  const lider = tk.filter((u) => d.puan[u[0]] === en).length;
  if (+b.ayar.hedef === 1 || (en >= +b.ayar.hedef && lider === 1) || d.el >= 40) return b.bitir(d.puan, { takim: esli(b) });
  d.el++; d.dagitan = b.sonraki(d.dagitan);
  elBaslat(b);
}
export default {
  id: 'maca', ad: 'Maça', tur: 'kart', enAz: 3, enCok: 6, sure: '20 dakika',
  ozet: 'Kaç el alacağını söyle ve sözünü tut. Koz hep maça.',
  kurallar: [
    'Koz her zaman maçadır. Kartlar eşit dağıtılır: üç kişide 17, dört kişide 13, beş kişide 10, altı kişide 8.',
    'Herkes sırayla kaç el alacağını söyler. Öncekinden yüksek söylemek gerekmez, pas geçilmez. Eşli oyunda eşlerin sözleri toplanır.',
    'Atılan türden kartın varsa ondan atarsın. Yoksa istediğini atabilirsin; maça atarsan çakmış olursun. Maça oynanmadan maça çıkılamaz, elinde başka tür yoksa çıkılabilir.',
    'Sözünü tutan söylediği el başına 10, fazladan aldığı el başına 1 puan alır. Tutamayan söylediği el başına 10 kaybeder. Fazla eller birikir, her on fazla elde 100 puan gider.',
    'Sıfır diyen hiç el almazsa 100 kazanır, bir el bile alırsa 100 kaybeder. Eşlide sıfır diyenin puanı ayrı hesaplanır.',
    'Ek puanlar açıksa, bir ya da iki diyip tam tutturan 20 puan daha alır; çok sayıda el alan eşiği aşan her el için 10 puan daha alır.',
    'Hedefe ulaşan en yüksek puanlı kazanır.',
  ],
  ayarlar: [
    { id: 'hedef', ad: 'Hedef', v: '200', secenekler: [['1', 'Tek el'], ['200', '200 puan'], ['500', '500 puan'], ['1000', '1000 puan']] },
    { id: 'es', ad: 'Dört kişide eşli', v: 'evet', secenekler: [['evet', 'Eşli'], ['hayir', 'Herkes tek']] },
    { id: 'ek', ad: 'Ek puanlar', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']] },
  ],
  kur(b) { const s = b.m.koltuklar.map(() => 0); Object.assign(b.d, { el: 1, puan: [...s], torba: [...s], dagitan: b.tam(b.n) }); elBaslat(b); },
  hamleler: (d, k) => (d.asama === 'soz' ? Array.from({ length: d.boy + 1 }, (_, s) => ({ k: 'soz', s })) : gecerli(d, k).map((c) => ({ k: 'at', c }))),
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'soz') {
      d.soz[k] = h.s;
      b.yap(k, `${h.s === 0 ? 'sıfır' : h.s} dedi`, 'teklif');
      d.sira = b.sonraki(k);
      if (d.soz.every((x) => x >= 0)) { d.asama = 'oyun'; b.yaz(`Söylenen eller toplam ${d.soz.reduce((a, x) => a + x, 0)}, dağıtılan ${d.boy}.`); }
      return;
    }
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.yer.push({ k, c: h.c }); d.cikan.push(h.c);
    b.yap(k, `${kartAdi(h.c)} attı`, 'kart');
    if (tur(h.c) === 3 && !d.kirildi) d.kirildi = true;
    if (d.yer.length < b.n) { d.sira = b.sonraki(k); return; }
    const w = alan(d.yer).k;
    d.alinan[w]++; d.elNo++;
    b.yap(w, `eli aldı, ${d.alinan[w]} oldu`, 'topla', `Eli aldın, ${d.alinan[w]} oldu`);
    d.son = d.yer; d.yer = []; d.sira = w;
    if (!d.eller[w].length) elBitir(b);
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    if (d.asama === 'soz') {
      let g = 0;
      const mc = el.filter((c) => tur(c) === 3);
      g += mc.filter((c) => guc(c) >= 12).length + Math.max(0, mc.length - 3) * 0.8;
      for (let t = 0; t < 3; t++) { const x = el.filter((c) => tur(c) === t).map(guc); if (x.includes(14)) g += 0.9; if (x.includes(13) && x.length > 1) g += 0.65; if (x.length < 2 && mc.length > 1) g += 0.5; }
      if (z > 0 && g < 0.6 && !mc.some((c) => guc(c) > 9) && !el.some((c) => guc(c) > 13)) return { k: 'soz', s: 0 };
      return { k: 'soz', s: Math.max(1, Math.min(d.boy, Math.round(g + (z === 0 ? b.r() * 2 - 1 : -0.1)))) };
    }
    const l = gecerli(d, k), art = [...l].sort((x, y) => (tur(x) === 3) - (tur(y) === 3) || guc(x) - guc(y));
    if (z === 0 && b.r() < 0.35) return { k: 'at', c: b.sec(l) };
    const ister = d.alinan[k] < d.soz[k];
    if (!d.yer.length) return { k: 'at', c: ister ? art[art.length - 1] : art[0] };
    const al = art.filter((c) => alan([...d.yer, { k, c }]).k === k);
    const alma = art.filter((c) => !al.includes(c));
    const es = esli(b) && alan(d.yer).k === (k + 2) % 4 && d.soz[(k + 2) % 4] > 0;
    if (ister && al.length && !es) return { k: 'at', c: d.yer.length === b.n - 1 ? al[0] : al[al.length - 1] };
    return { k: 'at', c: alma.length ? (d.soz[k] === 0 || !ister ? [...alma].sort((x, y) => guc(y) - guc(x))[0] : alma[0]) : art[0] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, soz = d.asama === 'soz';
    const g = benim && !soz ? gecerli(d, k) : [];
    const e = (p) => (p < 0 ? 'eksi ' + -p : p);
    return {
      durum: soz ? (benim ? 'Kaç el alırsın?' : 'Sözler veriliyor') : d.yer.length ? 'Yerde ' + d.yer.map((y) => kartAdi(y.c)).join(', ') : 'Yer boş',
      oyuncular: d.puan.map((p, i) => `${e(p)} puan` + (d.soz[i] >= 0 ? `, ${d.alinan[i]} / ${d.soz[i]} el` : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, gizleBos: soz, bos: 'Yer boş', ogeler: d.yer.map((y) => ({ id: y.c, e: `${b.ad(y.k)}: ${kartAdi(y.c)}`, g: kartG(y.c), alt: b.ad(y.k) })) },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: d.eller[k].map((c) => ({ ...kartOge(c, g.includes(c) ? { k: 'at', c } : undefined), pasif: g.length > 0 && !g.includes(c) })) },
      ],
      eylemler: soz && benim ? this.hamleler(d, k).map((h) => ({ e: h.s === 0 ? 'Sıfır' : String(h.s), h })) : [],
      bilgi: `${d.el}. el. ${d.kirildi ? 'Maça oynandı.' : 'Maça henüz oynanmadı.'} Fazla ellerin ${d.torba[k] % 10}.` + (d.son.length ? ` Önceki el: ${d.son.map((y) => b.ad(y.k) + ' ' + kartAdi(y.c)).join(', ')}.` : ''),
    };
  },
};
