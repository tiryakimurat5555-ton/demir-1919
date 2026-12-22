import { deste, deger, tur, kartAdi, kartOge, kartG, diz } from '../cekirdek/kartlar';

const takim = (b, k) => (b.n === 4 && b.ayar.es === 'evet' ? k % 2 : k);
const takimlar = (b) => (b.n === 4 && b.ayar.es === 'evet' ? 2 : b.n);
const degerPuani = (c) => (deger(c) === 1 || deger(c) === 11 ? 1 : 0) + (c === 1 ? 2 : 0) + (c === 22 ? 3 : 0);

function dagit(b) {
  const d = b.d;
  for (let i = 0; i < 4; i++) for (let k = 0; k < b.n; k++) d.eller[k].push(d.deste.pop());
  b.yaz(`Dörder kart dağıtıldı. Destede ${d.deste.length} kart kaldı.`, 'dagit');
}
function elBaslat(b) {
  const d = b.d;
  d.deste = b.karistir(deste());
  if (b.n === 3) d.deste.length = 52; // 52-4=48, üçe ve dörde bölünür
  d.eller = b.m.koltuklar.map(() => []);
  d.toplanan = Array(takimlar(b)).fill(0).map(() => []);
  d.pisti = Array(takimlar(b)).fill(0);
  d.sonAlan = -1;
  d.yer = d.deste.splice(0, 4);
  d.gizli = 3;
  d.sira = d.baslayan;
  b.yaz(`${d.el}. el. Yerde 4 kart var, üstte ${kartAdi(d.yer[3])}.`, 'karistir');
  dagit(b);
}
function elBitir(b) {
  const d = b.d;
  if (d.yer.length && d.sonAlan >= 0) {
    d.toplanan[takim(b, d.sonAlan)].push(...d.yer);
    b.yap(d.sonAlan, 'yerde kalan kartları aldı');
    d.yer = [];
  }
  const p = d.toplanan.map((t, i) => t.reduce((x, c) => x + degerPuani(c), 0) + d.pisti[i]);
  const enCok = Math.max(...d.toplanan.map((t) => t.length));
  const cok = d.toplanan.filter((t) => t.length === enCok).length === 1 ? d.toplanan.findIndex((t) => t.length === enCok) : -1;
  if (cok >= 0) p[cok] += 3;
  p.forEach((x, i) => { d.puan[i] += x; });
  const adi = (i) => (takimlar(b) < b.n ? `${b.ad(i)} ve ${b.ad(i + 2)}` : b.ad(i));
  b.yaz('El bitti. ' + p.map((x, i) => `${adi(i)} ${x} puan, toplam ${d.puan[i]}`).join('. ') + '.', 'elbitti');
  const en = Math.max(...d.puan);
  const hedef = +b.ayar.hedef;
  if (!hedef || (en >= hedef && d.puan.filter((x) => x === en).length === 1)) {
    b.bitir(b.m.koltuklar.map((_, k) => d.puan[takim(b, k)]), { takim: takimlar(b) < b.n });
    return;
  }
  d.el++;
  d.baslayan = b.sonraki(d.baslayan);
  elBaslat(b);
}
export default {
  id: 'pisti', ad: 'Pişti', tur: 'kart', enAz: 2, enCok: 4, sure: '5 dakika',
  ozet: 'Yerdeki üst kartla aynı değerde kart at, yeri topla.',
  kurallar: [
    'Her oyuncuya dörder kart dağıtılır, yere dört kart açılır. Yalnız en üstteki kart görünür.',
    'Sırayla birer kart atılır. Attığın kart yerdeki üst kartla aynı değerdeyse yerdeki bütün kartları alırsın. Vale her kartı alır.',
    'Yerde tek kart varken onu aynı değerde kartla alırsan pişti olur: 10 puan. Vale ile vale pişti 20 puandır.',
    'As ve vale 1, sinek 2 iki, karo 10 üç puandır. En çok kart toplayan ayrıca 3 puan alır.',
    'Deste bitince yerde kalan kartlar son alana gider. Hedef puana ilk ulaşan kazanır.',
  ],
  ayarlar: [
    { id: 'hedef', ad: 'Hedef', v: '101', secenekler: [['0', 'Tek el'], ['51', '51 puan'], ['101', '101 puan'], ['151', '151 puan']] },
    { id: 'es', ad: 'Dört kişiyle oynarken', v: 'evet', secenekler: [['evet', 'Eşli'], ['hayir', 'Herkes tek']] },
  ],
  kur(b) {
    Object.assign(b.d, { el: 1, puan: Array(takimlar(b)).fill(0), baslayan: b.tam(b.n) });
    elBaslat(b);
  },
  hamleler: (d, k) => d.eller[k].map((c) => ({ k: 'at', c })),
  oyna(b, k, { c }) {
    const d = b.d;
    d.eller[k].splice(d.eller[k].indexOf(c), 1);
    const ust = d.yer[d.yer.length - 1];
    const t = takim(b, k);
    if (ust !== undefined && (deger(c) === deger(ust) || deger(c) === 11)) {
      if (d.yer.length === 1 && deger(c) === deger(ust)) {
        const p = deger(c) === 11 ? 20 : 10;
        d.pisti[t] += p;
        b.yap(k, `${kartAdi(c)} ile pişti yaptı`, 'pisti');
      } else b.yap(k, `${kartAdi(c)} ile ${d.yer.length} kartı aldı`, 'topla');
      if (d.gizli) { b.ozel(k, 'Kapalı kartlar: ' + d.yer.slice(0, d.gizli).map(kartAdi).join(', ') + '.'); d.gizli = 0; }
      d.toplanan[t].push(...d.yer, c);
      d.yer = [];
      d.sonAlan = k;
    } else {
      d.yer.push(c);
      b.yap(k, `${kartAdi(c)} attı`, 'kart');
    }
    d.sira = b.sonraki(k);
    if (d.eller.every((e) => !e.length)) { if (d.deste.length) dagit(b); else elBitir(b); }
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    const ust = d.yer[d.yer.length - 1];
    if (z === 0 && b.r() < 0.5) return { k: 'at', c: b.sec(el) };
    if (ust !== undefined) {
      const es = el.find((c) => deger(c) === deger(ust));
      if (es !== undefined) return { k: 'at', c: es };
      const vale = el.find((c) => deger(c) === 11);
      if (vale !== undefined && d.yer.length >= 3) return { k: 'at', c: vale };
    }
    // Çıkmış kartları say: en çok görülmüş değeri at (karşının elinde olma olasılığı düşük)
    const gorulen = Array(14).fill(0);
    if (z > 1) d.toplanan.flat().forEach((c) => gorulen[deger(c)]++);
    d.yer.slice(d.gizli).forEach((c) => gorulen[deger(c)]++);
    el.forEach((c) => gorulen[deger(c)]++);
    const s = [...el].sort((x, y) => (deger(x) === 11 ? 99 : degerPuani(x) * 2 - gorulen[deger(x)]) - (deger(y) === 11 ? 99 : degerPuani(y) * 2 - gorulen[deger(y)]));
    return { k: 'at', c: s[0] };
  },
  gorunum(b, k) {
    const d = b.d, ust = d.yer[d.yer.length - 1];
    const yer = d.yer.length ? `Yerde ${d.yer.length} kart, üstte ${kartAdi(ust)}` : 'Yer boş';
    return {
      durum: yer, kisa: '',
      oyuncular: b.m.koltuklar.map((_, i) => `${d.puan[takim(b, i)]} puan, toplanan ${d.toplanan[takim(b, i)].length} kart`),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, ogeler: ust === undefined ? [] : [{ id: 'yer', e: yer, g: kartG(ust), yigin: Math.min(3, d.yer.length - 1) }], bos: 'Yer boş' },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: diz(d.eller[k]).map((c) => kartOge(c, { k: 'at', c })) },
      ],
      bilgi: `Destede ${d.deste.length} kart var.`,
    };
  },
};
