import { deste, deger, tur, guc, kartAdi, kartOge, kartG, diz } from '../cekirdek/kartlar';

const MACAKIZ = 50, KAROVALE = 23;
const ceza = (c) => (tur(c) === 2 ? 1 : c === MACAKIZ ? 13 : 0);
const CIKAR = { 3: [14], 4: [], 5: [14, 40], 6: [2, 15, 28, 41] };
// Kart verme yönleri: koltuk farkı; 0 kart verilmez
const YON = { 3: [1, 2, 0], 4: [1, 3, 2, 0], 5: [1, 4, 2, 3, 0], 6: [1, 5, 2, 4, 3, 0] };
function gecerli(d, k) {
  const el = d.eller[k];
  if (!d.yer.length) {
    if (d.elNo === 0) return [1];
    const x = el.filter((c) => tur(c) !== 2);
    return d.kirildi || !x.length ? el : x;
  }
  const ayni = el.filter((c) => tur(c) === tur(d.yer[0].c));
  if (ayni.length) return ayni;
  if (d.elNo === 0) { const x = el.filter((c) => !ceza(c)); return x.length ? x : el; }
  return el;
}
const alan = (yer) => yer.reduce((a, y) => (tur(y.c) === tur(a.c) && guc(y.c) > guc(a.c) ? y : a));
function baslaOyun(b) { const d = b.d; d.asama = 'oyun'; d.sira = d.eller.findIndex((e) => e.includes(1)); b.yaz(`Sinek 2 ${b.ad(d.sira)} oyuncusunda, o başlıyor.`); }
function elBaslat(b) {
  const d = b.d, ds = b.karistir(deste().filter((c) => !CIKAR[b.n].includes(c)));
  const n = Math.floor(ds.length / b.n);
  d.eller = b.m.koltuklar.map((_, k) => diz(ds.slice(k * n, k * n + n)));
  Object.assign(d, { yer: [], son: [], elNo: 0, kirildi: false, alinan: d.eller.map(() => []), elSay: d.eller.map(() => 0), verilen: d.eller.map(() => null), cikan: [] });
  d.yon = YON[b.n][(d.el - 1) % YON[b.n].length];
  b.yaz(`${d.el}. el dağıtıldı.`, 'karistir');
  if (d.yon) { d.asama = 'ver'; d.sira = 0; } else { b.yaz('Bu elde kart verilmiyor.'); baslaOyun(b); }
}
export default {
  id: 'kupa', ad: 'Kupa Kaçtı', tur: 'kart', enAz: 3, enCok: 6, sure: '20 dakika',
  ozet: 'Kupalardan ve maça kızından kaç, ya da hepsini topla.',
  kurallar: [
    'Bütün kartlar dağıtılır; üç, beş ve altı kişide eşitlik için birkaç küçük kart çıkarılır. Her elin başında herkes gizlice üç kart seçip bir rakibine verir. Yön her elde değişir ve son elde kart verilmez.',
    'Sinek 2 kimdeyse onunla başlar. Atılan türden kartın varsa ondan atmak zorundasın; yoksa istediğini atarsın. Koz yoktur, çıkılan türün en büyüğü eli alır ve yeni eli o açar. As en büyüktür.',
    'İlk elde kupa ve maça kızı atılamaz. Bir kupa düşmeden kupa çıkılamaz; elinde başka tür yoksa çıkabilirsin.',
    'Her kupa 1, maça kızı 13 ceza puanıdır. Seçenek açıksa karo valesi 10 puan sildirir.',
    'Bütün kupaları ve maça kızını tek başına toplayan ceza almaz, diğerlerine 26 yazılır. Ellerin tamamını alan ise 26 puan sildirir ve diğerlerine 26 yazılır.',
    'Biri sınıra ulaşınca oyun biter, en az cezası olan kazanır.',
  ],
  ayarlar: [
    { id: 'sinir', ad: 'Sınır', v: '50', secenekler: [['1', 'Tek el'], ['50', '50 ceza'], ['100', '100 ceza']] },
    { id: 'vale', ad: 'Karo valesi eksi 10', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0) }); elBaslat(b); },
  hamleler(d, k) { return d.asama === 'ver' ? [{ k: 'ver', sec: d.eller[k].slice(-3) }] : gecerli(d, k).map((c) => ({ k: 'at', c })); },
  dogrula(b, k, h) {
    if (h.k !== 'ver') return undefined;
    if (b.d.asama !== 'ver') return 'Kart verme bitti.';
    const s = h.sec;
    return Array.isArray(s) && s.length === 3 && new Set(s).size === 3 && s.every((c) => b.d.eller[k].includes(c)) ? '' : 'Tam üç kart seçmelisin.';
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'ver') {
      d.verilen[k] = h.sec;
      b.yap(k, 'üç kart seçti', 'kart', `${h.sec.map(kartAdi).join(', ')} verdin`);
      if (k < b.n - 1) { d.sira = k + 1; return; }
      d.verilen.forEach((s, i) => { d.eller[i] = d.eller[i].filter((c) => !s.includes(c)); });
      d.verilen.forEach((s, i) => { const a = b.sonraki(i, d.yon); d.eller[a].push(...s); b.ozel(a, `${b.ad(i)} sana ${s.map(kartAdi).join(', ')} verdi.`, 'dagit'); });
      d.eller = d.eller.map((e) => diz(e));
      return baslaOyun(b);
    }
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.yer.push({ k, c: h.c }); d.cikan.push(h.c);
    b.yap(k, `${kartAdi(h.c)} attı`, h.c === MACAKIZ ? 'saldiri' : 'kart');
    if (tur(h.c) === 2 && !d.kirildi) { d.kirildi = true; b.yaz('Kupa düştü.'); }
    if (d.yer.length < b.n) { d.sira = b.sonraki(k); return; }
    const w = alan(d.yer).k;
    const p = d.yer.reduce((a, y) => a + ceza(y.c), 0);
    d.alinan[w].push(...d.yer.map((y) => y.c)); d.elSay[w]++; d.elNo++;
    b.yap(w, p ? `eli aldı, ${p} ceza` : 'eli aldı', p ? 'ceza' : 'topla', p ? `Eli aldın, ${p} ceza` : undefined);
    d.son = d.yer; d.yer = []; d.sira = w;
    if (d.eller[w].length) return;
    let c = d.alinan.map((l) => l.reduce((a, x) => a + ceza(x), 0));
    const hepsi = c.reduce((a, x) => a + x, 0), ay = c.findIndex((x) => x === hepsi);
    const gunes = d.elSay.findIndex((x) => x === d.elNo);
    if (gunes >= 0) { c = c.map((_, i) => (i === gunes ? -26 : 26)); b.yap(gunes, 'bütün elleri aldı', 'pisti'); } else if (ay >= 0) { c = c.map((_, i) => (i === ay ? 0 : 26)); b.yap(ay, 'bütün cezaları topladı', 'pisti'); }
    if (b.ayar.vale === 'evet') d.alinan.forEach((l, i) => { if (l.includes(KAROVALE)) c[i] -= 10; });
    d.puan = d.puan.map((x, i) => x + c[i]);
    b.yaz('El bitti. ' + c.map((x, i) => `${b.ad(i)} ${x < 0 ? 'eksi ' + -x : x}, toplam ${d.puan[i] < 0 ? 'eksi ' + -d.puan[i] : d.puan[i]}`).join('. ') + '.', 'elbitti');
    if (Math.max(...d.puan) >= +b.ayar.sinir || +b.ayar.sinir === 1) return b.bitir(d.puan, { buyukIyi: false, birim: 'ceza' });
    d.el++;
    elBaslat(b);
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    if (d.asama === 'ver') {
      const maca = el.filter((c) => tur(c) === 3).length;
      const deg = (c) => (c === MACAKIZ ? (maca > 4 ? 0 : 60) : tur(c) === 3 && guc(c) > 12 ? (maca > 4 ? 0 : 45) : guc(c) + (tur(c) === 2 ? 6 : 0) - el.filter((x) => tur(x) === tur(c)).length);
      return { k: 'ver', sec: [...el].sort((x, y) => deg(y) - deg(x)).slice(0, 3) };
    }
    const l = gecerli(d, k), art = [...l].sort((x, y) => guc(x) - guc(y));
    if (z === 0 && b.r() < 0.35) return { k: 'at', c: b.sec(l) };
    if (!d.yer.length) { const x = art.filter((c) => c !== MACAKIZ && !(tur(c) === 3 && guc(c) > 12)); return { k: 'at', c: x[0] ?? art[0] }; }
    const ilk = tur(d.yer[0].c), a = alan(d.yer);
    if (tur(l[0]) !== ilk || !el.some((c) => tur(c) === ilk)) { if (l.includes(MACAKIZ)) return { k: 'at', c: MACAKIZ }; return { k: 'at', c: [...l].sort((x, y) => guc(y) + (tur(y) === 2 ? 5 : 0) - guc(x) - (tur(x) === 2 ? 5 : 0))[0] }; }
    const alt = art.filter((c) => guc(c) < guc(a.c));
    if (alt.length) return { k: 'at', c: alt.includes(MACAKIZ) ? MACAKIZ : alt[alt.length - 1] };
    const kizsiz = art.filter((c) => c !== MACAKIZ);
    const temiz = d.yer.every((y) => !ceza(y.c));
    return { k: 'at', c: (d.yer.length === b.n - 1 && (temiz || z > 0) ? kizsiz[kizsiz.length - 1] : kizsiz[0]) ?? art[0] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, ver = d.asama === 'ver';
    const g = benim && !ver ? gecerli(d, k) : [];
    const e = (p) => (p < 0 ? 'eksi ' + -p : p);
    return {
      durum: ver ? `${b.ad(b.sonraki(k, d.yon))} oyuncusuna vereceğin üç kartı seç` : d.yer.length ? 'Yerde ' + d.yer.map((y) => kartAdi(y.c)).join(', ') : d.elNo ? 'Yer boş' : 'Sinek 2 ile başlanacak',
      oyuncular: d.puan.map((p, i) => `${e(p)} ceza` + (ver ? '' : `, bu el ${d.alinan[i].reduce((a, c) => a + ceza(c), 0)}`)),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, gizleBos: ver, bos: 'Yer boş', ogeler: d.yer.map((y) => ({ id: y.c, e: `${b.ad(y.k)}: ${kartAdi(y.c)}`, g: kartG(y.c), alt: b.ad(y.k) })) },
        { ad: 'Elin', tur: 'sira', el: true, coklu: ver && benim, ogeler: d.eller[k].map((c) => ({ ...kartOge(c, g.includes(c) ? { k: 'at', c } : undefined), pasif: g.length > 0 && !g.includes(c) })) },
      ],
      eylemler: ver && benim ? [{ e: 'Seçilen üç kartı ver', h: { k: 'ver' }, secimli: true, ana: true }] : [],
      bilgi: `${d.el}. el. ${d.kirildi ? 'Kupa düştü.' : 'Kupa henüz düşmedi.'}` + (d.son.length ? ` Önceki el: ${d.son.map((y) => b.ad(y.k) + ' ' + kartAdi(y.c)).join(', ')}.` : ''),
    };
  },
};
