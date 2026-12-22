import { kartAdi, kartG, kapali } from '../cekirdek/kartlar';

// Kart: 0..103 (iki deste), 104..107 joker
const JOKER = (c) => c >= 104;
const d13 = (c) => (c % 13) + 1;
const ad = (c) => (JOKER(c) ? 'Joker' : kartAdi(c % 52));
const deger = (c) => (JOKER(c) ? -3 : d13(c) === 13 ? 0 : d13(c));
const cins = (c) => (JOKER(c) ? 0 : d13(c));
const g = (c) => (JOKER(c) ? { t: 'joker' } : kartG(c % 52));
const BICIM = { 4: [2, 2], 6: [2, 3], 9: [3, 3] };
// Tam satır ya da sütunu aynı cins olan kartlar sıfır sayılır
export function golfPuan(t, n) {
  const [s, k] = BICIM[n], sil = new Set();
  const bak = (l) => { if (l.every((i) => cins(t[i]) === cins(t[l[0]]))) l.forEach((i) => sil.add(i)); };
  for (let r = 0; r < s; r++) bak(Array.from({ length: k }, (_, c) => r * k + c));
  for (let c = 0; c < k; c++) bak(Array.from({ length: s }, (_, r) => r * k + c));
  return t.reduce((a, c, i) => a + (sil.has(i) && deger(c) > 0 ? 0 : deger(c)), 0);
}
const faal = (d) => d.puan.map((_, i) => i).filter((i) => !d.elendi[i]);
const sonra = (b, k) => { let x = b.sonraki(k); while (b.d.elendi[x]) x = b.sonraki(x); return x; };
const yer = (b, i) => { const k = BICIM[+b.ayar.kart][1]; return `${Math.floor(i / k) + 1}. satır ${(i % k) + 1}. sütun`; };
function elBaslat(b) {
  const d = b.d, n = +b.ayar.kart;
  const ds = b.karistir(Array.from({ length: 108 }, (_, i) => i));
  d.tablo = d.puan.map((_, i) => (d.elendi[i] ? [] : ds.splice(0, n)));
  d.acik = d.tablo.map((t) => t.map(() => false));
  d.atilan = [ds.pop()]; d.deste = ds; d.elde = null; d.bitiren = -1;
  while (d.elendi[d.baslayan]) d.baslayan = b.sonraki(d.baslayan);
  d.sira = d.baslayan;
  b.yaz(`${d.el}. el. Herkese kapalı ${n} kart dağıtıldı. Yerde ${ad(d.atilan[0])}.`, 'karistir');
}
function gec(b, k) {
  const d = b.d;
  d.elde = null;
  if (d.bitiren < 0 && d.acik[k].every((x) => x)) { d.bitiren = k; b.yap(k, 'bütün kartlarını açtı, diğerlerinin son turu', 'ihale', 'Bütün kartlarını açtın, diğerlerinin son turu'); }
  d.sira = sonra(b, k);
  if (d.sira !== d.bitiren) return;
  const f = faal(d), n = +b.ayar.kart;
  const h = d.puan.map((_, i) => (d.elendi[i] ? 0 : golfPuan(d.tablo[i], n)));
  const p = [...h], x = d.bitiren;
  if (f.every((i) => i === x || h[i] > h[x])) p[x] -= 5; else p[x] = Math.max(h[x] * 2, h[x] + 10);
  d.puan = d.puan.map((y, i) => y + p[i]);
  const e = (y) => (y < 0 ? 'eksi ' + -y : y);
  b.yaz('El bitti. ' + f.map((i) => `${b.ad(i)} ${e(h[i])}` + (p[i] !== h[i] ? `, bitirdiği için ${e(p[i])}` : '') + `, toplam ${e(d.puan[i])}`).join('. ') + '.', 'elbitti');
  const cik = f.filter((i) => d.puan[i] >= +b.ayar.sinir);
  if (+b.ayar.sinir === 1 || f.length - cik.length <= 1) return b.bitir(d.puan, { guc: d.puan.map((y, i) => (d.elendi[i] ? d.elendi[i] - 1000 : 0) * 1000 - y) });
  cik.forEach((i) => { d.elendi[i] = d.el; b.yap(i, 'sınıra ulaştı ve elendi', 'ceza'); });
  d.el++; d.baslayan = b.sonraki(d.baslayan);
  elBaslat(b);
}
export default {
  id: 'golf', ad: 'Golf', tur: 'kart', enAz: 2, enCok: 6, sure: '15 dakika',
  ozet: 'Kapalı kartlarını değiştir, en az puanla bitir.',
  kurallar: [
    'İki deste ve dört jokerle oynanır. Önünde kapalı kartlardan küçük bir tablo olur. Amaç en az puanla bitirmektir.',
    'Sıran gelince desteden ya da yerden bir kart alırsın. Aldığın kartı tablondaki açık ya da kapalı bir kartla değiştirirsin; çıkan kart yere gider.',
    'Desteden çektiğin kartı beğenmezsen yere atabilirsin, ama o zaman kapalı kartlarından birini açman gerekir. Yerden aldığın kartı geri atamazsın.',
    'As 1, ikiden ona kendi değeri, vale 11, kız 12, papaz 0, joker eksi 3 puandır. Bir satırın ya da sütunun bütün kartları aynı değerdeyse o kartlar sıfır sayılır.',
    'Biri bütün kartlarını açınca diğerleri birer kez daha oynar, sonra kapalı kartlar açılıp sayılır. Bitiren en az puandaysa 5 puan daha düşer; değilse puanı ikiye katlanır ya da 10 artar, hangisi büyükse.',
    'Sınıra ulaşan elenir, son kalan kazanır.',
  ],
  ayarlar: [
    { id: 'kart', ad: 'Tablo', v: '6', secenekler: [['4', '4 kart'], ['6', '6 kart'], ['9', '9 kart']] },
    { id: 'sinir', ad: 'Sınır', v: '100', secenekler: [['1', 'Tek el'], ['50', '50 puan'], ['100', '100 puan']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0), elendi: b.m.koltuklar.map(() => 0), baslayan: b.tam(b.n) }); elBaslat(b); },
  hamleler(d, k) {
    if (!d.elde) return [{ k: 'cek' }, { k: 'yerden' }];
    const l = d.tablo[k].map((_, i) => ({ k: 'degis', i }));
    if (d.elde.deste) d.acik[k].forEach((a, i) => { if (!a) l.push({ k: 'at', i }); });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'cek') { if (!d.deste.length) { const u = d.atilan.pop(); d.deste = b.karistir(d.atilan); d.atilan = [u]; } d.elde = { c: d.deste.pop(), deste: true }; b.yap(k, 'desteden kart çekti', 'cek', `${ad(d.elde.c)} çektin`); return; }
    if (h.k === 'yerden') { d.elde = { c: d.atilan.pop(), deste: false }; b.yap(k, `yerden ${ad(d.elde.c)} aldı`, 'cek'); return; }
    if (h.k === 'degis') {
      const e = d.tablo[k][h.i];
      d.tablo[k][h.i] = d.elde.c; d.acik[k][h.i] = true; d.atilan.push(e);
      b.yap(k, `${yer(b, h.i)} yerine ${ad(d.elde.c)} koydu, ${ad(e)} attı`, 'kart', `${yer(b, h.i)} artık ${ad(d.elde.c)}, ${ad(e)} attın`);
    } else {
      d.atilan.push(d.elde.c); d.acik[k][h.i] = true;
      b.yap(k, `${ad(d.elde.c)} attı ve ${yer(b, h.i)} kartını açtı: ${ad(d.tablo[k][h.i])} çıktı`, 'kart', `${ad(d.elde.c)} attın. ${yer(b, h.i)}: ${ad(d.tablo[k][h.i])}`);
    }
    gec(b, k);
  },
  bot(b, k, z) {
    const d = b.d, n = +b.ayar.kart, [s, kl] = BICIM[n];
    // Kapalı kart ortalama 6 sayılır; bot kapalı kartına bakmaz
    const tahmin = (t, a) => { const sil = new Set(); const bak = (l) => { if (l.every((i) => a[i] && cins(t[i]) === cins(t[l[0]]))) l.forEach((i) => sil.add(i)); }; for (let r = 0; r < s; r++) bak(Array.from({ length: kl }, (_, c) => r * kl + c)); for (let c = 0; c < kl; c++) bak(Array.from({ length: s }, (_, r) => r * kl + c)); let p = 0; for (let i = 0; i < n; i++) { if (!a[i]) p += 6; else if (!(sil.has(i) && deger(t[i]) > 0)) p += deger(t[i]); } if (z > 0) for (let c = 0; c < kl; c++) if (s === 2 && a[c] && a[c + kl] === false && deger(t[c]) > 6) p -= 1; return p; };
    const dene = (c) => { let en = [1e9, 0]; for (let i = 0; i < n; i++) { const t = [...d.tablo[k]], a = [...d.acik[k]]; t[i] = c; a[i] = true; const p = tahmin(t, a) + (z === 0 ? b.r() * 5 : 0); if (p < en[0]) en = [p, i]; } return en; };
    const simdi = tahmin(d.tablo[k], d.acik[k]);
    if (!d.elde) return { k: dene(d.atilan[d.atilan.length - 1])[0] < simdi - 2.5 ? 'yerden' : 'cek' };
    const [p, i] = dene(d.elde.c);
    const kp = d.acik[k].map((a, q) => (a ? -1 : q)).filter((q) => q >= 0);
    if (d.elde.deste && kp.length && p >= simdi - 0.5 && !(kp.length === 1 && simdi > 14 && z > 0)) return { k: 'at', i: b.sec(kp) };
    return { k: 'degis', i };
  },
  gorunum(b, k) {
    const d = b.d, n = +b.ayar.kart, benim = d.sira === k, el = benim ? d.elde : null;
    const gorunen = (i) => { const t = d.tablo[i].filter((_, q) => d.acik[i][q]); return t.reduce((a, c) => a + deger(c), 0); };
    const e = (y) => (y < 0 ? 'eksi ' + -y : y);
    const ust = d.atilan[d.atilan.length - 1];
    const eylemler = [];
    if (benim && !d.elde) eylemler.push({ e: 'Desteden çek', h: { k: 'cek' }, ana: true }, { e: `Yerden ${ad(ust)} al`, h: { k: 'yerden' } });
    if (el && el.deste && d.acik[k].some((a) => !a)) eylemler.push({ e: `${ad(el.c)} at, bir kartını aç`, soru: 'Hangi kapalı kart açılsın?', secenek: d.acik[k].map((a, i) => (a ? null : { e: yer(b, i), h: { k: 'at', i } })).filter(Boolean) });
    return {
      durum: el ? `Elinde ${ad(el.c)}, hangi kartın yerine koyacağını seç` : ust === undefined ? 'Yer boş' : `Yerde ${ad(ust)}`,
      oyuncular: d.puan.map((p, i) => (d.elendi[i] ? 'elendi' : `${e(p)} puan, açıkları ${e(gorunen(i))}, ${d.acik[i].filter((a) => !a).length} kapalı`)),
      bolgeler: [
        { ad: el ? 'Elindeki kart' : 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: el ? [{ id: 'e' + el.c, e: ad(el.c), g: g(el.c) }] : ust === undefined ? [] : [{ id: 'y' + ust, e: ad(ust), g: g(ust) }] },
        { ad: 'Tablon', tur: 'sira', el: true, kolon: BICIM[n][1], bos: 'Elendin', ogeler: d.tablo[k].map((c, i) => ({ id: i, e: `${d.acik[k][i] ? ad(c) : 'Kapalı'}, ${yer(b, i)}`, g: d.acik[k][i] ? g(c) : kapali, h: el ? { k: 'degis', i } : undefined })) },
      ],
      eylemler,
      bilgi: `${d.el}. el. ` + d.tablo.map((t, i) => (i === k || !t.length ? '' : `${b.ad(i)} açık kartları: ${t.filter((_, q) => d.acik[i][q]).map(ad).join(', ') || 'yok'}.`)).join(' '),
    };
  },
};
