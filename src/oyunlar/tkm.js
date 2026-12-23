// Taş Kâğıt Makas: iki oyuncu gizlice seçer, birlikte açılır.
const AD = ['Taş', 'Kâğıt', 'Makas'], S = ['tas', 'kagit', 'su'], RENK = [5, 1, 3];
const K = ['taş', 'kâğıt', 'makas'];
const YENER = ['makası kırar', 'taşı sarar', 'kâğıdı keser'];
export default {
  id: 'tkm', ad: 'Taş Kâğıt Makas', tur: 'zeka', enAz: 2, enCok: 2, sure: '2 dakika', ipucuYok: true,
  ozet: 'Rakibin ne seçeceğini sez, üç turu ilk sen al.',
  kurallar: [
    'İki oyuncu da gizlice taş, kâğıt ya da makas seçer; seçimler birlikte açılır.',
    'Taş makası kırar, makas kâğıdı keser, kâğıt taşı sarar. Aynı seçilirse tur yinelenir.',
    'Belirlenen sayıda turu ilk alan kazanır.',
  ],
  ayarlar: [{ id: 'tur', ad: 'Kaç tur alan kazanır', v: '3', secenekler: [['1', '1 tur'], ['3', '3 tur'], ['5', '5 tur'], ['10', '10 tur']] }],
  kur(b) { Object.assign(b.d, { sec: [-1, -1], puan: [0, 0], son: null, gecmis: [[], []], sira: 0 }); b.yaz('Seçimler gizli, birlikte açılacak.', 'zil'); },
  hamleler: () => [0, 1, 2].map((s) => ({ k: 'sec', s })),
  oyna(b, k, h) {
    const d = b.d;
    d.sec[k] = h.s;
    if (d.sec[1 - k] < 0) { b.ozel(k, `${AD[h.s]} seçtin.`, 'kart'); d.sira = 1 - k; return; }
    const [x, y] = d.sec;
    d.son = [x, y]; [0, 1].forEach((i) => { d.gecmis[i].push(d.sec[i]); d.gecmis[i] = d.gecmis[i].slice(-12); }); d.sec = [-1, -1];
    const w = x === y ? -1 : (x - y + 3) % 3 === 1 ? 0 : 1;
    [0, 1].forEach((i) => b.ozel(i, `Sen ${K[d.son[i]]}, ${b.ad(1 - i)} ${K[d.son[1 - i]]}.`, 'kart'));
    if (w < 0) b.yaz('Berabere, yeniden.', 'pas'); else { d.puan[w]++; b.yap(w, `turu aldı, ${K[d.son[w]]} ${YENER[d.son[w]]}. ${b.ad(0)} ${d.puan[0]}, ${b.ad(1)} ${d.puan[1]}`, 'topla', `${AD[d.son[w]]} ${YENER[d.son[w]]}, turu aldın. ${b.ad(0)} ${d.puan[0]}, ${b.ad(1)} ${d.puan[1]}`); }
    if (w >= 0 && d.puan[w] >= +b.ayar.tur) return b.bitir(d.puan, { birim: 'tur' });
    d.sira = 0;
  },
  // Zor bilgisayar rakibin sık seçtiğine göre oynar; o anki gizli seçime bakmaz
  bot(b, k, z) {
    const g = b.d.gecmis[1 - k];
    if (!z || g.length < 3 || b.r() < [1, 0.7, 0.35][z]) return { k: 'sec', s: b.tam(3) };
    const say = [0, 1, 2].map((s) => g.filter((x) => x === s).length); return { k: 'sec', s: (say.indexOf(Math.max(...say)) + 1) % 3 };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, r = 1 - k;
    const kart = (s) => ({ t: 'ozel', ad: AD[s], renk: RENK[s], s: S[s] });
    return {
      kisa: 'Seçimini yap',
      durum: d.sec[k] >= 0 ? `${AD[d.sec[k]]} seçtin, rakip bekleniyor` : 'Seçimini yap',
      oyuncular: d.puan.map((p) => `${p} tur`),
      bolgeler: [
        { ad: 'Son tur', tur: 'sira', masa: true, bos: 'Henüz oynanmadı', ogeler: d.son ? [{ id: 'b' + b.m.hamleNo, e: `Sen ${AD[d.son[k]]}`, g: kart(d.son[k]), alt: 'Sen' }, { id: 'r' + b.m.hamleNo, e: `${b.ad(r)} ${AD[d.son[r]]}`, g: kart(d.son[r]), alt: b.ad(r) }] : [] },
        { ad: 'Seçimin', tur: 'sira', el: true, buyuk: true, ogeler: [0, 1, 2].map((s) => ({ id: s, e: AD[s], g: kart(s), h: benim ? { k: 'sec', s } : undefined })) },
      ],
    };
  },
};
