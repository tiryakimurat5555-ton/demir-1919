import { deste, deger, tur, kartAdi, kartOge, kapali, diz } from '../cekirdek/kartlar';

// Eldeki çiftleri atar, atılan çiftlerin adlarını döndürür
const kirmizi = (c) => tur(c) === 1 || tur(c) === 2;
function ciftAt(el, renkli) {
  const a = [];
  for (let x = 1; x <= 13; x++) for (const rk of renkli ? [0, 1] : [2]) {
    const l = el.filter((c) => deger(c) === x && (rk === 2 || kirmizi(c) === !!rk));
    for (let i = 0; i + 1 < l.length; i += 2) { el.splice(el.indexOf(l[i]), 1); el.splice(el.indexOf(l[i + 1]), 1); a.push(l[i]); }
  }
  return a;
}
const sonrakiDolu = (b, k) => { let x = b.sonraki(k); while (!b.d.eller[x].length && x !== k) x = b.sonraki(x); return x; };
const renkli = (b) => b.ayar.cift === 'renk';
function dagit(b) {
  const d = b.d;
  const papazlar = b.karistir([12, 25, 38, 51]).slice(0, 3);
  const ds = b.karistir(deste().filter((c) => !papazlar.includes(c)));
  d.eller = b.m.koltuklar.map((_, k) => ds.filter((_, i) => i % b.n === k));
  d.cikis = [];
  b.yaz(`${+b.ayar.el > 1 ? `${d.el}. el. ` : ''}Kartlar dağıtıldı, çiftler atıldı.`, 'karistir');
  d.eller.forEach((e, k) => { ciftAt(e, renkli(b)); b.karistir(e); if (!e.length) d.cikis.push(k); });
  while (!d.eller[d.sira].length) d.sira = b.sonraki(d.sira);
}
export default {
  id: 'papaz', ad: 'Papaz Kaçtı', tur: 'kart', ipucuYok: true, enAz: 2, enCok: 6, sure: '5 dakika',
  ozet: 'Çiftlerini at, papaz elinde kalmasın.',
  kurallar: [
    'Destede tek bir papaz bırakılır ve bütün kartlar dağıtılır. Elindeki aynı değerde çiftler kendiliğinden atılır.',
    'Sıran gelince yanındaki oyuncunun kapalı kartlarından birini seçip çekersin. Çift olursa o çift de atılır.',
    'Elini bitiren kurtulur. Sona kalan ve papazı elinde tutan oyunu kaybeder.',
  ],
  cesitler: [
    ['Renkler de tutmalı', 'Çift olması için iki kartın değeri gibi rengi de aynı olmalıdır: iki kırmızı ya da iki siyah.'],
    ['Birkaç el', 'Her elde papazla kalana bir ceza yazılır. Eller bitince en az cezası olan kazanır.'],
  ],
  ayarlar: [
    { id: 'el', ad: 'El sayısı', v: '1', secenekler: [['1', 'Tek el'], ['3', '3 el'], ['5', '5 el']] },
    { id: 'cift', ad: 'Çift olması için', v: 'deger', secenekler: [['deger', 'Aynı değer yeter'], ['renk', 'Renkler de tutmalı']] },
  ],
  kur(b) {
    Object.assign(b.d, { el: 1, ceza: b.m.koltuklar.map(() => 0), sira: b.tam(b.n) });
    dagit(b);
  },
  hamleler: (d, k, b) => d.eller[sonrakiDolu(b, k)].map((_, i) => ({ k: 'cek', i })),
  oyna(b, k, h) {
    const d = b.d, r = sonrakiDolu(b, k);
    const [c] = d.eller[r].splice(h.i, 1);
    d.eller[k].push(c);
    const a = ciftAt(d.eller[k], renkli(b));
    const x = kartAdi(c);
    b.yap(k, a.length ? `${b.ad(r)} oyuncusundan kart çekti ve bir çift attı` : `${b.ad(r)} oyuncusundan kart çekti`, a.length ? 'topla' : 'cek', a.length ? `${x} çektin, çift oldu ve attın` : `${x} çektin`);
    b.ozel(r, `${x} gitti.`);
    b.karistir(d.eller[k]);
    for (const y of [r, k]) if (!d.eller[y].length && !d.cikis.includes(y)) { d.cikis.push(y); b.yap(y, 'elini bitirdi ve kurtuldu', 'tekkart'); }
    const kalan = d.eller.map((e, i) => (e.length ? i : -1)).filter((i) => i >= 0);
    if (kalan.length <= 1) {
      const p = b.m.koltuklar.map((_, i) => (d.cikis.includes(i) ? b.n - d.cikis.indexOf(i) : 0));
      if (kalan.length) b.yap(kalan[0], 'papazla kaldı', 'ceza');
      if (+b.ayar.el > 1) {
        if (kalan.length) d.ceza[kalan[0]]++;
        if (d.el >= +b.ayar.el) return b.bitir(d.ceza, { buyukIyi: false, notlar: d.ceza.map((x) => (x ? `${x} kez papazla kaldı` : 'hep kurtuldu')) });
        d.el++; d.sira = b.sonraki(kalan.length ? kalan[0] : k);
        b.ara('el');
        return dagit(b);
      }
      return b.bitir(p, { notlar: d.eller.map((e) => (e.length ? 'papazla kalan' : 'kurtulan')) });
    }
    d.sira = sonrakiDolu(b, k);
  },
  bot(b, k) { return b.sec(this.hamleler(b.d, k, b)); },
  gorunum(b, k) {
    const d = b.d;
    const r = d.sira === k ? sonrakiDolu(b, k) : -1;
    return {
      durum: r >= 0 ? `${b.ad(r)} oyuncusundan kart seç` : d.eller[k].some((c) => deger(c) === 13) ? 'Papaz sende' : 'Papaz sende değil',
      oyuncular: d.eller.map((e, i) => (e.length ? `${e.length} kart` : 'elini bitirdi') + ((d.ceza || [])[i] ? `, ${d.ceza[i]} ceza` : '')),
      bolgeler: [
        ...(r >= 0 ? [{ ad: `${b.ad(r)}, kapalı kartlar`, tur: 'sira', masa: true, ogeler: d.eller[r].map((_, i) => ({ id: i, e: `Kapalı kart ${i + 1}`, g: kapali, h: { k: 'cek', i } })) }] : []),
        { ad: 'Elin', tur: 'sira', el: r < 0, ogeler: diz(d.eller[k]).map((c) => kartOge(c)), bos: 'Elin bitti, kurtuldun' },
      ],
    };
  },
};
