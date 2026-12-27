import { kucukHarf, buyukHarf } from '../cekirdek/dil';
import { KONULAR } from '../veri/kelimeler';

export const ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('');
const SIK = 'AEİNRLIKDMYUTSBOÜŞZGÇHVĞCÖPFJ'.split('');
const buy = (s) => buyukHarf(String(s)).replace(/Â/g, 'A').replace(/Î/g, 'İ').replace(/Û/g, 'U').replace(/[^A-ZÇĞİÖŞÜI]/g, '');
const TUM = Object.entries(KONULAR).flatMap(([konu, l]) => l.split(' ').map((w) => ({ konu, w: buy(w) })));
const uyar = (w, d) => w.length === d.kelime.length && [...w].every((h, i) => (d.acik.includes(d.kelime[i]) ? h === d.kelime[i] : !d.acik.includes(h) && !d.yok.includes(h)));
function yeni(b) {
  const d = b.d;
  let s;
  do s = b.sec(TUM); while (d.cikan.includes(s.w));
  Object.assign(d, { kelime: s.w, konu: s.konu, acik: b.ayar.ilk === 'acik' ? [s.w[0]] : [], yok: [], yanlis: [] });
  d.cikan.push(s.w);
  b.yaz(`${d.tur}. kelime. Konu ${s.konu}, ${s.w.length} harf${b.ayar.ilk === 'acik' ? `, ${s.w[0]} ile başlıyor` : ''}.`, 'karistir');
}
const maske = (d) => [...d.kelime].map((h) => (d.acik.includes(h) ? h : '_'));
function bitti(b) {
  const d = b.d;
  b.yaz(`Kelime ${kucukHarf(d.kelime)}. ` + d.puan.map((p, i) => `${b.ad(i)} ${p}`).join(', ') + ' puan.', 'elbitti');
  if (d.tur >= +b.ayar.kelime) return b.bitir(d.puan);
  d.tur++;
  b.ara('kelime');
  yeni(b);
  d.sira = b.sonraki(d.sira);
}
export default {
  id: 'kelime', ad: 'Kelime Avı', tur: 'zeka', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Harfleri bul, kelimeyi herkesten önce söyle.',
  kurallar: [
    'Gizli bir kelimenin konusu ve harf sayısı verilir. Sıran gelince bir harf söylersin.',
    'Harf kelimede varsa bulunduğu her yer için 10 puan alır ve devam edersin. Yoksa sıra geçer.',
    'Kelimeyi bildiğini düşünüyorsan yazarsın. Doğruysa 30 puan ve açılmamış her harf için 10 puan alırsın. Yanlışsa 20 puan kaybeder, sıranı verirsin.',
    'Bütün kelimeler bitince en yüksek puan kazanır.',
  ],
  cesitler: [['İlk harf açık', 'Kelimenin ilk harfi, geçtiği her yerde baştan açık gelir. Kısa oyun için iyidir.']],
  ayarlar: [{ id: 'ilk', ad: 'İlk harf', v: 'kapali', secenekler: [['kapali', 'Kapalı'], ['acik', 'Açık başlar']] }, { id: 'kelime', ad: 'Kelime sayısı', v: '5', secenekler: [['3', '3 kelime'], ['5', '5 kelime'], ['10', '10 kelime']] }],
  kur(b) { Object.assign(b.d, { tur: 1, puan: b.m.koltuklar.map(() => 0), cikan: [], sira: b.tam(b.n) }); yeni(b); },
  hamleler: (d) => ALFABE.filter((h) => !d.acik.includes(h) && !d.yok.includes(h)).map((h) => ({ k: 'harf', h })),
  dogrula(b, k, h) { if (h.k !== 'tahmin') return undefined; const w = buy(h.v || ''); if (!w) return 'Önce kelimeyi yaz.'; return w.length === b.d.kelime.length ? '' : `Kelime ${b.d.kelime.length} harfli, yazdığın ${w.length} harfli.`; },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'tahmin') {
      const w = buy(h.v);
      if (w === d.kelime) { const n = maske(d).filter((x) => x === '_').length; d.puan[k] += 30 + n * 10; b.yap(k, `kelimeyi bildi, ${30 + n * 10} puan aldı`, 'pisti'); return bitti(b); }
      d.puan[k] = Math.max(0, d.puan[k] - 20); d.yanlis.push(w);
      b.yap(k, `${kucukHarf(w)} dedi, yanlış`, 'ceza', `${kucukHarf(w)} yanlış, 20 puan kaybettin`);
      d.sira = b.sonraki(k);
      return;
    }
    const n = [...d.kelime].filter((x) => x === h.h).length;
    if (n) {
      d.acik.push(h.h); d.puan[k] += n * 10;
      const yerler = [...d.kelime].map((x, i) => (x === h.h ? i + 1 : 0)).filter(Boolean).join(', ').replace(/, (\d+)$/, ' ve $1');
      b.yap(k, `${h.h} harfini buldu, ${yerler}. harf`, 'topla', `${h.h} var, ${yerler}. harf`);
      if (!maske(d).includes('_')) return bitti(b);
    } else { d.yok.push(h.h); b.yap(k, `${h.h} dedi, yok`, 'iska', `${h.h} yok`); d.sira = b.sonraki(k); }
  },
  bot(b, k, z) {
    const d = b.d, kalan = SIK.filter((h) => !d.acik.includes(h) && !d.yok.includes(h));
    const uyan = TUM.filter((x) => x.konu === d.konu && uyar(x.w, d) && !d.yanlis.includes(x.w));
    const gizli = maske(d).filter((x) => x === '_').length;
    if (uyan.length && b.r() < [0.05, 0.25, 0.55][z] && (uyan.length === 1 ? gizli <= d.kelime.length * 0.6 : uyan.length === 2 && z > 1)) return { k: 'tahmin', v: b.sec(uyan).w };
    if (z > 0 && uyan.length < 12 && uyan.length && b.r() < 0.5) {
      const s = kalan.map((h) => [uyan.filter((x) => x.w.includes(h)).length, h]).sort((x, y) => y[0] - x[0]);
      return { k: 'harf', h: s[0][1] };
    }
    return { k: 'harf', h: kalan[Math.min(kalan.length - 1, b.tam(z === 0 ? 8 : 4))] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, m = maske(d);
    return {
      kisa: '',
      durum: `${d.konu}, ${d.kelime.length} harf`,
      oyuncular: d.puan.map((p) => `${p} puan`),
      bolgeler: [
        { ad: `Kelime, ${d.kelime.length} harf`, tur: 'kelime', masa: true, adsiz: true, harfler: m, e: m.join('').match(/_+|[^_]/g).map((h) => (h[0] === '_' ? (h.length > 1 ? `${h.length} boş` : 'boş') : h)).join(', ') },
        { ad: 'Harfler', tur: 'harfler', adsiz: true, ogeler: ALFABE.map((h) => ({ id: h, e: d.acik.includes(h) ? `Var, ${h}` : d.yok.includes(h) ? `Yok, ${h}` : h, harf: h, v: d.acik.includes(h) ? 'var' : d.yok.includes(h) ? 'yok' : '', h: benim && !d.acik.includes(h) && !d.yok.includes(h) ? { k: 'harf', h } : undefined })) },
      ],
      eylemler: benim ? [{ e: 'Kelimeyi söyle', girdi: 'Kelime', alan: 'v', h: { k: 'tahmin' } }] : [],
      bilgi: `${d.tur}. kelime, toplam ${b.ayar.kelime}.` + (d.yok.length ? ` Olmayan harfler ${d.yok.join(', ')}.` : ''),
    };
  },
};
