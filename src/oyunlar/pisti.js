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
  // Üstteki açık kart vale olamaz; dördü de valeyse yeniden dağıtılır
  const ac = d.yer.findLastIndex((c) => deger(c) !== 11);
  if (ac < 0) return elBaslat(b);
  d.yer.push(...d.yer.splice(ac, 1));
  d.gizli = 3; d.iddia = null;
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
  b.ara('el');
  elBaslat(b);
}
const valePuani = (b) => +(b.ayar.vale || 20);
// Tek karta yapılan piştinin puanı; vale pişti sayılmıyorsa blöfte sıradan pişti gibi işlenir
const pistiPuani = (b, ust) => (deger(ust) === 11 ? valePuani(b) || 10 : 10);
const sonKart = (d, k) => !d.deste.length && d.eller.every((e, i) => e.length === (i === k ? 1 : 0));
function ilerle(b) { const d = b.d; if (d.eller.every((e) => !e.length)) { if (d.deste.length) dagit(b); else elBitir(b); } }
export default {
  id: 'pisti', ad: 'Pişti', tur: 'kart', enAz: 2, enCok: 4, sure: '5 dakika',
  ozet: 'Yerdeki üst kartla aynı değerde kart at, yeri topla.',
  kurallar: [
    'Her oyuncuya dörder kart dağıtılır, yere dört kart açılır. Yalnız en üstteki kart görünür.',
    'Sırayla birer kart atılır. Attığın kart yerdeki üst kartla aynı değerdeyse yerdeki bütün kartları alırsın. Vale her kartı alır.',
    'Yerde tek kart varken onu aynı değerde kartla alırsan pişti olur: 10 puan. Valeyi valeyle almak da piştidir ve 20 puandır; seçeneklerden değişir. Elin en son kartıyla pişti olmaz.',
    'As ve vale 1, sinek 2 iki, karo 10 üç puandır. En çok kart toplayan ayrıca 3 puan alır; eşitse kimse almaz.',
    'Deste bitince yerde kalan kartlar son alana gider. Hedef puana ilk ulaşan kazanır.',
  ],
  cesitler: [
    ['Eşli', 'Dört kişiyle oynarken karşılıklı oturanlar ortaktır, kartları ve puanları birleşir.'],
    ['Blöflü pişti', 'Yerde tek kart varken kapalı kart atıp pişti diyebilirsin. Sıradaki oyuncu inanırsa kart açılmadan piştiyi alırsın. İnanmazsa kart açılır: gerçekten uyuyorsa puan iki katına çıkar, uymuyorsa iki kat puan inanmayana yazılır ve kartlar yerde kalır.'],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Tür', v: 'klasik', secenekler: [['klasik', 'Klasik'], ['blof', 'Blöflü']] },
    { id: 'hedef', ad: 'Hedef', v: '101', secenekler: [['0', 'Tek el'], ['51', '51 puan'], ['101', '101 puan'], ['151', '151 puan']] },
    { id: 'es', ad: 'Dört kişiyle oynarken', v: 'evet', secenekler: [['evet', 'Eşli'], ['hayir', 'Herkes tek']], goster: (_, n) => n === undefined || n === 4 },
    { id: 'vale', ad: 'Vale ile vale pişti', v: '20', secenekler: [['20', '20 puan'], ['10', '10 puan'], ['0', 'Sayılmaz']] },
  ],
  kur(b) {
    Object.assign(b.d, { el: 1, puan: Array(takimlar(b)).fill(0), baslayan: b.tam(b.n) });
    elBaslat(b);
  },
  hamleler: (d, k, b) => (d.iddia ? [{ k: 'inan' }, { k: 'inanma' }] : [...d.eller[k].map((c) => ({ k: 'at', c })), ...(b.ayar.tur === 'blof' && d.yer.length === 1 && !sonKart(d, k) ? d.eller[k].map((c) => ({ k: 'kapali', c })) : [])]),
  oyna(b, k, { k: ne, c }) {
    const d = b.d;
    if (ne === 'kapali') { d.eller[k].splice(d.eller[k].indexOf(c), 1); d.iddia = { k, c }; d.sira = b.sonraki(k); b.yap(k, 'kapalı kart atıp pişti dedi', 'teklif', `${kartAdi(c)} kartını kapalı atıp pişti dedin`); return; }
    if (d.iddia) {
      const { k: i, c: x } = d.iddia, u = d.yer[0], p = pistiPuani(b, u), tutar = deger(x) === deger(u);
      d.iddia = null;
      const al = (puan) => { d.pisti[takim(b, i)] += puan; d.toplanan[takim(b, i)].push(u, x); d.yer = []; d.sonAlan = i; };
      if (ne === 'inan') { b.yap(k, 'inandı', 'pas'); al(p); b.yap(i, `piştiyi aldı, ${p} puan`, 'pisti'); } else {
        b.yap(k, 'inanmadı', 'ihale'); b.yaz(`Kapalı kart ${kartAdi(x)}.`, 'kart');
        if (tutar) { al(2 * p); b.yap(i, `gerçekten pişti yaptı, ${2 * p} puan aldı`, 'pisti'); } else { d.pisti[takim(b, k)] += 2 * p; d.yer.push(x); b.yap(k, `blöfü yakaladı, ${2 * p} puan aldı`, 'pisti'); }
      }
      return ilerle(b);
    }
    const son = sonKart(d, k);
    d.eller[k].splice(d.eller[k].indexOf(c), 1);
    const ust = d.yer[d.yer.length - 1];
    const t = takim(b, k);
    if (ust !== undefined && (deger(c) === deger(ust) || deger(c) === 11)) {
      const p = deger(c) === 11 ? valePuani(b) : 10;
      if (d.yer.length === 1 && deger(c) === deger(ust) && p && !son) {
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
    ilerle(b);
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    const ust = d.yer[d.yer.length - 1];
    if (d.iddia) { const bilinen = el.filter((c) => deger(c) === deger(ust)).length + (z > 1 ? d.toplanan.flat().filter((c) => deger(c) === deger(ust)).length : 0) + 1; return { k: bilinen >= 4 || b.r() < [0.35, 0.3, 0.3][z] + bilinen * 0.12 ? 'inanma' : 'inan' }; }
    if (b.ayar.tur === 'blof' && d.yer.length === 1 && !sonKart(d, k)) {
      const es = el.find((c) => deger(c) === deger(ust));
      if (es !== undefined && b.r() < 0.6) return { k: 'kapali', c: es };
      if (es === undefined && b.r() < 0.15) { const y = el.filter((c) => deger(c) !== 11 && !degerPuani(c)); if (y.length) return { k: 'kapali', c: b.sec(y) }; }
    }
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
    const id = d.iddia, kap = d.sira === k && !id ? this.hamleler(d, k, b).filter((h) => h.k === 'kapali') : [];
    const yer = d.yer.length ? `Yerde ${d.yer.length} kart, üstte ${kartAdi(ust)}` : 'Yer boş';
    return {
      durum: id ? (d.sira === k ? `${b.ad(id.k)} pişti dedi, inanıyor musun?` : `${id.k === k ? '' : b.ad(id.k) + ' '}pişti ${id.k === k ? 'dedin' : 'dedi'}, yanıt bekleniyor`) : yer, kisa: id && d.sira === k ? 'İnanıyor musun?' : '',
      oyuncular: b.m.koltuklar.map((_, i) => `${d.puan[takim(b, i)]} puan, toplanan ${d.toplanan[takim(b, i)].length} kart`),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, ogeler: ust === undefined ? [] : [{ id: 'yer', e: yer, g: kartG(ust), yigin: Math.min(3, d.yer.length - 1) }], bos: 'Yer boş' },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: diz(d.eller[k]).map((c) => ({ ...kartOge(c, id ? undefined : { k: 'at', c }), ...(kap.length ? { yan: [{ e: 'Kapalı at, pişti de', h: { k: 'kapali', c } }] } : {}) })) },
      ],
      eylemler: id && d.sira === k ? [{ e: 'İnanıyorum', h: { k: 'inan' } }, { e: 'İnanmıyorum', h: { k: 'inanma' } }] : kap.length ? [{ e: 'Kapalı at, pişti de', soru: 'Hangi kart?', secenek: diz(d.eller[k]).map((c) => ({ e: kartAdi(c), h: { k: 'kapali', c } })) }] : [],
      bilgi: `Destede ${d.deste.length} kart var.`,
    };
  },
};
