// Tombala kartı: 3 satır, 9 sütun, satır başına 5 sayı
function kartYap(b) {
  for (;;) {
    const say = Array(9).fill(1);
    let kalan = 6;
    while (kalan) { const s = b.tam(9); if (say[s] < 3) { say[s]++; kalan--; } }
    // Satırlara yerleştir: her satırda tam 5
    const satir = [5, 5, 5];
    const yer = [];
    let olur = true;
    for (const s of say.map((n, i) => [n, i]).sort((x, y) => y[0] - x[0])) {
      const r = b.karistir([0, 1, 2]).sort((x, y) => satir[y] - satir[x]).slice(0, s[0]);
      if (r.some((x) => satir[x] <= 0)) { olur = false; break; }
      r.forEach((x) => { satir[x]--; yer.push([x, s[1]]); });
    }
    if (!olur || satir.some((x) => x)) continue;
    const k = [0, 1, 2].map(() => Array(9).fill(0));
    for (let c = 0; c < 9; c++) {
      const rs = yer.filter((y) => y[1] === c).map((y) => y[0]).sort();
      const alt = c === 0 ? 1 : c * 10, ust = c === 8 ? 90 : c * 10 + 9;
      const sayilar = b.karistir(Array.from({ length: ust - alt + 1 }, (_, i) => alt + i)).slice(0, rs.length).sort((x, y) => x - y);
      rs.forEach((r, i) => { k[r][c] = sayilar[i]; });
    }
    return k;
  }
}
const ODUL = ['birinci çinko', 'ikinci çinko', 'tombala'];
const PUAN = [1, 2, 5];
export default {
  id: 'tombala', ad: 'Tombala', tur: 'tas', ipucuYok: true, enAz: 2, enCok: 8, sure: '5 dakika',
  ozet: 'Torbadan taş çek, kartını ilk sen doldur.',
  kurallar: [
    'Herkesin kartında 1 ile 90 arasından on beş sayı vardır; her satırda beş sayı bulunur.',
    'Oyuncular sırayla torbadan taş çeker. Çekilen sayı kartında varsa kendiliğinden kapanır.',
    'Bir satırı ilk dolduran birinci çinkoyu, iki satırı ilk dolduran ikinci çinkoyu, bütün kartı ilk dolduran tombalayı yapar.',
    'Birinci çinko 1, ikinci çinko 2, tombala 5 puandır. Aynı anda yapanların hepsi puan alır.',
  ],
  ayarlar: [{ id: 'tur', ad: 'Oyun sayısı', v: '1', secenekler: [['1', '1 oyun'], ['3', '3 oyun'], ['5', '5 oyun']] }],
  yeni(b) {
    const d = b.d;
    d.torba = b.karistir(Array.from({ length: 90 }, (_, i) => i + 1));
    d.cikan = [];
    d.kartlar = b.m.koltuklar.map(() => kartYap(b));
    d.odul = 0;
    b.yaz(`${d.oyunNo}. oyun. Kartlar dağıtıldı, torbada 90 taş var.`, 'taskaristir');
  },
  kur(b) { Object.assign(b.d, { oyunNo: 1, puan: b.m.koltuklar.map(() => 0), sira: b.tam(b.n) }); this.yeni(b); },
  hamleler: () => [{ k: 'cek' }],
  oyna(b, k) {
    const d = b.d;
    const s = d.torba.pop();
    d.cikan.push(s);
    b.yap(k, `${s} çekti`, 'tascek');
    const acik = new Set(d.cikan);
    d.kartlar.forEach((kr, i) => { if (kr.flat().includes(s)) { const kal = kr.flat().filter((x) => x && !acik.has(x)).length; b.ozel(i, `${s} sende var, ${kal} sayı kaldı.`, 'zil'); } });
    const dolu = d.kartlar.map((kr) => kr.filter((r) => r.every((x) => !x || acik.has(x))).length);
    while (d.odul < 3 && dolu.some((x) => x > d.odul)) {
      dolu.forEach((x, i) => { if (x > d.odul) { d.puan[i] += PUAN[d.odul]; b.yap(i, `${ODUL[d.odul]} yaptı`, 'pisti'); } });
      d.odul++;
    }
    d.sira = b.sonraki(k);
    if (d.odul === 3) {
      if (d.oyunNo >= +b.ayar.tur) return b.bitir(d.puan);
      d.oyunNo++;
      this.yeni(b);
    }
  },
  bot: () => ({ k: 'cek' }),
  gorunum(b, k) {
    const d = b.d, acik = new Set(d.cikan), kr = d.kartlar[k];
    const kalan = (x) => x.flat().filter((y) => y && !acik.has(y));
    return {
      durum: d.cikan.length ? `Son çıkan ${d.cikan[d.cikan.length - 1]}. Sende kalan ${kalan(kr).length} sayı` : 'Torba hazır',
      kisa: '',
      oyuncular: d.kartlar.map((x, i) => `${kalan(x).length} sayı kaldı, ${d.puan[i]} puan`),
      bolgeler: [
        { ad: 'Son çıkanlar', tur: 'sira', masa: true, bos: 'Henüz taş çekilmedi', ogeler: d.cikan.slice(-5).reverse().map((s) => ({ id: s, e: String(s), g: { t: 'pul', d: s } })) },
        { ad: 'Kartın', tur: 'tombala', satirlar: kr.map((r, i) => ({ e: `${i + 1}. satır, ${kalan([r]).length ? 'kalan: ' + kalan([r]).join(', ') : 'doldu'}`, s: r.map((x) => ({ s: x, acik: acik.has(x) })) })) },
      ],
      eylemler: d.sira === k ? [{ e: 'Taş çek', h: { k: 'cek' }, ana: true }] : [],
      bilgi: `Torbada ${d.torba.length} taş var. Sıradaki ödül ${ODUL[d.odul] || 'yok'}.`,
    };
  },
};
