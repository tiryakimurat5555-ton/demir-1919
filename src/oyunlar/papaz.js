import { deste, deger, kartAdi, kartOge, kapali, diz } from '../cekirdek/kartlar';

// Eldeki çiftleri atar, atılan çiftlerin adlarını döndürür
function ciftAt(el) {
  const a = [];
  for (let x = 1; x <= 13; x++) {
    const l = el.filter((c) => deger(c) === x);
    for (let i = 0; i + 1 < l.length; i += 2) { el.splice(el.indexOf(l[i]), 1); el.splice(el.indexOf(l[i + 1]), 1); a.push(l[i]); }
  }
  return a;
}
const sonrakiDolu = (b, k) => { let x = b.sonraki(k); while (!b.d.eller[x].length && x !== k) x = b.sonraki(x); return x; };
export default {
  id: 'papaz', ad: 'Papaz Kaçtı', tur: 'kart', ipucuYok: true, enAz: 2, enCok: 6, sure: '5 dakika',
  ozet: 'Çiftlerini at, papaz elinde kalmasın.',
  kurallar: [
    'Destede tek bir papaz bırakılır ve bütün kartlar dağıtılır. Elindeki aynı değerde çiftler kendiliğinden atılır.',
    'Sıran gelince yanındaki oyuncunun kapalı kartlarından birini seçip çekersin. Çift olursa o çift de atılır.',
    'Elini bitiren kurtulur. Sona kalan ve papazı elinde tutan oyunu kaybeder.',
  ],
  ayarlar: [],
  kur(b) {
    const d = b.d;
    const papazlar = b.karistir([12, 25, 38, 51]).slice(0, 3);
    const ds = b.karistir(deste().filter((c) => !papazlar.includes(c)));
    d.eller = b.m.koltuklar.map((_, k) => ds.filter((_, i) => i % b.n === k));
    d.cikis = [];
    b.yaz('Kartlar dağıtıldı, çiftler atıldı.', 'karistir');
    d.eller.forEach((e, k) => { ciftAt(e); b.karistir(e); if (!e.length) d.cikis.push(k); });
    d.sira = b.tam(b.n);
    while (!d.eller[d.sira].length) d.sira = b.sonraki(d.sira);
  },
  hamleler: (d, k, b) => d.eller[sonrakiDolu(b, k)].map((_, i) => ({ k: 'cek', i })),
  oyna(b, k, h) {
    const d = b.d, r = sonrakiDolu(b, k);
    const [c] = d.eller[r].splice(h.i, 1);
    d.eller[k].push(c);
    const a = ciftAt(d.eller[k]);
    const x = kartAdi(c);
    b.yap(k, a.length ? `${b.ad(r)} oyuncusundan kart çekti ve bir çift attı` : `${b.ad(r)} oyuncusundan kart çekti`, a.length ? 'topla' : 'cek', a.length ? `${x} çektin, çift oldu ve attın` : `${x} çektin`);
    b.ozel(r, `${x} gitti.`);
    b.karistir(d.eller[k]);
    for (const y of [r, k]) if (!d.eller[y].length && !d.cikis.includes(y)) { d.cikis.push(y); b.yap(y, 'elini bitirdi ve kurtuldu', 'tekkart'); }
    const kalan = d.eller.map((e, i) => (e.length ? i : -1)).filter((i) => i >= 0);
    if (kalan.length <= 1) {
      const p = b.m.koltuklar.map((_, i) => (d.cikis.includes(i) ? b.n - d.cikis.indexOf(i) : 0));
      if (kalan.length) b.yap(kalan[0], 'papazla kaldı', 'ceza');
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
      oyuncular: d.eller.map((e) => (e.length ? `${e.length} kart` : 'elini bitirdi')),
      bolgeler: [
        ...(r >= 0 ? [{ ad: `${b.ad(r)}, kapalı kartlar`, tur: 'sira', masa: true, ogeler: d.eller[r].map((_, i) => ({ id: i, e: `Kapalı kart ${i + 1}`, g: kapali, h: { k: 'cek', i } })) }] : []),
        { ad: 'Elin', tur: 'sira', el: r < 0, ogeler: diz(d.eller[k]).map((c) => kartOge(c)), bos: 'Elin bitti, kurtuldun' },
      ],
    };
  },
};
