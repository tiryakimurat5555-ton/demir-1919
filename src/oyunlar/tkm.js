// Taş Kâğıt Makas: iki oyuncu gizlice seçer, birlikte açılır.
const AD = ['Taş', 'Kâğıt', 'Makas', 'Kertenkele', 'Spock', 'Kuyu'], S = ['tas', 'kagit', 'su', 'kertenkele', 'selam', 'kuyu'], RENK = [5, 1, 3, 2, 4, 0];
const K = ['taş', 'kâğıt', 'makas', 'kertenkele', 'Spock', 'kuyu'];
// YENER[a][b]: a, b'yi yener; sözü sonuçta okunur
const YENER = [
  { 2: 'makası kırar', 3: 'kertenkeleyi ezer' }, { 0: 'taşı sarar', 4: 'Spock’u çürütür', 5: 'kuyuyu örter' }, { 1: 'kâğıdı keser', 3: 'kertenkelenin başını keser' },
  { 1: 'kâğıdı yer', 4: 'Spock’u zehirler' }, { 0: 'taşı buharlaştırır', 2: 'makası parçalar' }, { 0: 'taşı yutar', 2: 'makası yutar' },
];
const takim = (b) => ({ kuyu: [0, 1, 2, 5], besli: [0, 1, 2, 3, 4] }[b.ayar.cesit] || [0, 1, 2]);
export default {
  id: 'tkm', ad: 'Taş Kâğıt Makas', tur: 'zeka', enAz: 2, enCok: 2, sure: '2 dakika', ipucuYok: true,
  ozet: 'Rakibin ne seçeceğini sez, üç turu ilk sen al.',
  kurallar: [
    'İki oyuncu da gizlice taş, kâğıt ya da makas seçer; seçimler birlikte açılır.',
    'Taş makası kırar, makas kâğıdı keser, kâğıt taşı sarar. Aynı seçilirse tur yinelenir.',
    'Belirlenen sayıda turu ilk alan kazanır.',
  ],
  cesitler: [
    ['Kuyulu', 'Kuyu taşı ve makası yutar, kâğıt kuyuyu örter.'],
    ['Kertenkele ve Spock', 'Kertenkele kâğıdı yer ve Spock’u zehirler. Spock makası parçalar ve taşı buharlaştırır. Taş kertenkeleyi ezer, makas kertenkelenin başını keser, kâğıt Spock’u çürütür.'],
  ],
  ayarlar: [{ id: 'cesit', ad: 'Tür', v: 'klasik', secenekler: [['klasik', 'Klasik'], ['kuyu', 'Kuyulu'], ['besli', 'Kertenkele ve Spock']] }, { id: 'tur', ad: 'Kaç tur alan kazanır', v: '3', secenekler: [['1', '1 tur'], ['3', '3 tur'], ['5', '5 tur'], ['10', '10 tur']] }],
  kur(b) { Object.assign(b.d, { sec: [-1, -1], puan: [0, 0], son: null, gecmis: [[], []], sira: 0 }); b.yaz('Seçimler gizli, birlikte açılacak.', 'zil'); },
  hamleler: (d, k, b) => takim(b).map((s) => ({ k: 'sec', s })),
  oyna(b, k, h) {
    const d = b.d;
    d.sec[k] = h.s;
    if (d.sec[1 - k] < 0) { b.ozel(k, `${AD[h.s]} seçtin.`, 'kart'); d.sira = 1 - k; return; }
    const [x, y] = d.sec;
    d.son = [x, y]; [0, 1].forEach((i) => { d.gecmis[i].push(d.sec[i]); d.gecmis[i] = d.gecmis[i].slice(-12); }); d.sec = [-1, -1];
    const w = x === y ? -1 : YENER[x][y] ? 0 : 1;
    [0, 1].forEach((i) => b.ozel(i, `Sen ${K[d.son[i]]}, ${b.ad(1 - i)} ${K[d.son[1 - i]]}.`, 'kart'));
    if (w < 0) b.yaz('Berabere, yeniden.', 'pas'); else { d.puan[w]++; b.yap(w, `turu aldı, ${K[d.son[w]]} ${YENER[d.son[w]][d.son[1 - w]]}. ${b.ad(0)} ${d.puan[0]}, ${b.ad(1)} ${d.puan[1]}`, 'topla', `${AD[d.son[w]]} ${YENER[d.son[w]][d.son[1 - w]]}, turu aldın. ${b.ad(0)} ${d.puan[0]}, ${b.ad(1)} ${d.puan[1]}`); }
    if (w >= 0 && d.puan[w] >= +b.ayar.tur) return b.bitir(d.puan, { birim: 'tur' });
    if (w >= 0) b.ara('tur');
    d.sira = 0;
  },
  // Zor bilgisayar rakibin sık seçtiğine göre oynar; o anki gizli seçime bakmaz
  bot(b, k, z) {
    const g = b.d.gecmis[1 - k];
    if (!z || g.length < 3 || b.r() < [1, 0.7, 0.35][z]) return { k: 'sec', s: b.sec(takim(b)) };
    const T = takim(b), say = (s) => g.filter((x) => x === s).length, sik = [...T].sort((x, y) => say(y) - say(x))[0]; return { k: 'sec', s: b.sec(T.filter((s) => YENER[s][sik])) };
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
        { ad: 'Seçimin', tur: 'sira', el: true, buyuk: true, ogeler: takim(b).map((s) => ({ id: s, e: AD[s], g: kart(s), h: benim ? { k: 'sec', s } : undefined })) },
      ],
    };
  },
};
