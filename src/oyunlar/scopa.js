import { deger, tur, kart, kartAdi, kartOge, kartG, diz } from '../cekirdek/kartlar';
import { ve } from '../cekirdek/dil';

const desteYap = () => { const l = []; for (let t = 0; t < 4; t++) for (let d = 1; d <= 10; d++) l.push(kart(t, d)); return l; };
// Dört ya da altı kişi eşli oynayabilir: karşılıklı oturanlar aynı takımdadır
const esli = (b) => b.ayar.es === 'evet' && (b.n === 4 || b.n === 6);
const tk = (b, k) => (esli(b) ? k % 2 : k);
const PRIM = [0, 16, 12, 13, 14, 15, 18, 21, 10, 10, 10];
// Primiera: her türden en değerli kartın toplamı; dört türü de olmayan 0
export const primiera = (l) => { const t = [0, 1, 2, 3].map((x) => Math.max(0, ...l.filter((c) => tur(c) === x).map((c) => PRIM[deger(c)]))); return t.every((x) => x) ? t.reduce((a, x) => a + x, 0) : 0; };
// Napola: karo as, 2, 3 ile başlayan kesintisiz karo dizisi; en az üç kart
export const napola = (l) => { let n = 0; while (n < 10 && l.includes(kart(1, n + 1))) n++; return n >= 3 ? n : 0; };
// Bu kartla alınabilecek yer kartı öbekleri
export function alimlar(yer, c, escoba, as) {
  // As hepsini alır: yerde as varsa yalnız asları
  if (as && deger(c) === 1) { const a = yer.filter((x) => deger(x) === 1); return a.length ? [a] : yer.length ? [[...yer]] : []; }
  const hedef = escoba ? 15 - deger(c) : deger(c);
  const l = [];
  const ara = (i, t, s) => { if (t === hedef && s.length) { l.push(s); return; } if (i >= yer.length || t > hedef) return; ara(i + 1, t + deger(yer[i]), [...s, yer[i]]); ara(i + 1, t, s); };
  ara(0, 0, []);
  // Scopa kuralı: tek başına denk kart varsa toplam yapılamaz, o alınır
  const tek = l.filter((x) => x.length === 1);
  return !escoba && tek.length ? tek : l;
}
function dagit(b) {
  const d = b.d;
  const n = b.n === 5 && d.deste.length === 20 ? 4 : 3;
  for (let i = 0; i < n; i++) for (let k = 0; k < b.n; k++) d.eller[k].push(d.deste.pop());
  b.yaz(`Kartlar dağıtıldı, destede ${d.deste.length} kart kaldı.`, 'dagit');
}
function elBaslat(b) {
  const d = b.d;
  d.deste = b.karistir(desteYap());
  d.eller = b.m.koltuklar.map(() => []); d.alinan = d.puan.map(() => []); d.scopa = d.puan.map(() => 0); d.sonAlan = -1;
  d.yer = d.deste.splice(0, b.n === 5 ? 5 : 4);
  // Yerde üç dört papaz varsa süpürme olamaz, yeniden dağıtılır
  if (d.yer.filter((c) => deger(c) === 10).length > 2) return elBaslat(b);
  b.yaz(`${d.el}. el. Yerde ${ve(d.yer.map(kartAdi))}.`, 'karistir');
  d.sira = d.baslayan;
  dagit(b);
}
function elBitir(b) {
  const d = b.d;
  if (d.yer.length && d.sonAlan >= 0) { d.alinan[tk(b, d.sonAlan)].push(...d.yer); b.yap(d.sonAlan, 'yerde kalan kartları aldı'); d.yer = []; }
  const p = [...d.scopa], neden = d.scopa.map((x) => (x ? [`${x} scopa`] : []));
  const enCok = (f, ad) => { const s = d.alinan.map(f), m = Math.max(...s); if (m > 0 && s.filter((x) => x === m).length === 1) { const i = s.indexOf(m); p[i]++; neden[i].push(ad); } };
  enCok((l) => l.length, 'en çok kart'); enCok((l) => l.filter((c) => tur(c) === 1).length, 'en çok karo'); if (b.ayar.yedi === 'yedili') enCok((l) => l.filter((c) => deger(c) === 7).length, 'en çok yedili'); else enCok(primiera, 'primiera');
  const y = d.alinan.findIndex((l) => l.includes(kart(1, 7)));
  if (y >= 0) { p[y]++; neden[y].push('karo yedili'); }
  if (b.ayar.ek === 'papaz' || b.ayar.ek === 'ikisi') { const x = d.alinan.findIndex((l) => l.includes(kart(1, 10))); if (x >= 0) { p[x]++; neden[x].push('karo papaz'); } }
  if (b.ayar.ek === 'napola' || b.ayar.ek === 'ikisi') d.alinan.forEach((l, x) => { const q = napola(l); if (q) { p[x] += q; neden[x].push(`napola ${q}`); } });
  const ad = (i) => (esli(b) ? ve(b.m.koltuklar.map((_, k) => k).filter((k) => k % 2 === i).map(b.ad)) : b.ad(i));
  const bit = () => b.bitir(b.m.koltuklar.map((_, k) => d.puan[tk(b, k)]), { takim: esli(b) });
  b.yaz('El bitti. ' + p.map((x, i) => `${ad(i)} ${x} puan${neden[i].length ? ' (' + neden[i].join(', ') + ')' : ''}`).join('. ') + '.', 'elbitti');
  if (b.ayar.ters === 'evet') { const t = p.reduce((a, x) => a + x, 0); d.puan = d.puan.map((x, i) => x + (t - p[i])); b.yaz('Ters oyun: herkes başkalarının puanını aldı.'); } else d.puan = d.puan.map((x, i) => x + p[i]);
  const s = [...d.puan].sort((a, c) => c - a);
  if ((s[0] >= +b.ayar.hedef && s[0] > s[1]) || +b.ayar.hedef === 1 || d.el >= 60) return bit();
  b.yaz('Toplam: ' + d.puan.map((x, i) => `${ad(i)} ${x}`).join(', ') + '.');
  d.el++; d.baslayan = b.sonraki(d.baslayan);
  b.ara('el');
  elBaslat(b);
}
export default {
  id: 'scopa', ad: 'Scopa', tur: 'kart', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Yerdeki kartları değerleriyle topla, masayı süpür.',
  kurallar: [
    'İtalyan oyunudur, astan 10’a kadar kırk kartla oynanır; as 1 sayılır. Yere dört kart açılır, herkese üçer kart dağıtılır. Kartlar bitince yeniden dağıtılır.',
    'Attığın kart yerdeki bir karta ya da toplamı ona eşit birkaç karta denkse onları alırsın. Tek başına denk kart varken toplam yapılmaz. Birden çok yol varsa seçersin. Denk kart yoksa kartın yerde kalır.',
    'Yerdeki bütün kartları tek seferde alırsan scopa olur, 1 puan. Elin en son atılan kartıyla scopa olmaz.',
    'Deste bitince sayılır: en çok kart 1, en çok karo 1, karo yedili 1 ve primiera 1 puan. Eşitlikte kimse almaz. Yerde kalanlar son alana gider.',
    'Primiera için her türden en değerli kartın sayılır: yedili 21, altılı 18, as 16, beşli 15, dörtlü 14, üçlü 13, ikili 12, vale kız papaz 10. Toplamı en yüksek olan alır; bir türden hiç kartı olmayan alamaz.',
    'Dağıtımda yerde üç ya da dört papaz varsa kartlar yeniden dağıtılır. Hedefe ulaşan kazanır; en yüksek puan eşitse oyun sürer.',
  ],
  cesitler: [
    ['Escoba', 'İspanyol türüdür. Attığın kart ile aldıkların toplam 15 etmelidir.'],
    ['As hepsini alır', 'As atan yerdeki bütün kartları alır ama bu scopa sayılmaz. Yerde as varsa yalnız asları alır, yer boşsa as yerde kalır.'],
    ['Napola', 'Karo as, iki ve üçü toplayan 3 puan alır; dizi kesintisiz uzadıkça her karo için 1 puan daha eklenir.'],
    ['Karo papaz', 'Karo papazı alan 1 puan daha yazar.'],
    ['Eşli', 'Dört ya da altı kişiyle, bir atlayarak oturanlar aynı takımda oynar.'],
    ['Ters oyun', 'Her puan rakiplere yazılır, yani toplamamaya çalışırsın.'],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Tür', v: 'scopa', secenekler: [['scopa', 'Scopa'], ['escoba', 'Escoba, toplam 15'], ['as', 'As hepsini alır']] },
    { id: 'hedef', ad: 'Hedef', v: '11', secenekler: [['1', 'Tek el'], ['11', '11 puan'], ['16', '16 puan'], ['21', '21 puan']] },
    { id: 'yedi', ad: 'Yedili puanı', v: 'prim', secenekler: [['prim', 'Primiera'], ['yedili', 'En çok yedili']] },
    { id: 'ek', ad: 'Ek puanlar', v: 'yok', secenekler: [['yok', 'Yok'], ['napola', 'Napola'], ['papaz', 'Karo papaz'], ['ikisi', 'Napola ve karo papaz']] },
    { id: 'es', ad: 'Eşli oyun', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']], goster: (_, n) => n === undefined || n === 4 || n === 6 },
    { id: 'ters', ad: 'Ters oyun', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: Array(esli(b) ? 2 : b.n).fill(0), baslayan: b.tam(b.n) }); elBaslat(b); },
  hamleler: (d, k, b) => d.eller[k].flatMap((c) => { const a = alimlar(d.yer, c, b.ayar.tur === 'escoba', b.ayar.tur === 'as'); return a.length ? a.map((al) => ({ k: 'at', c, al })) : [{ k: 'at', c, al: [] }]; }),
  oyna(b, k, h) {
    const d = b.d;
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    if (h.al.length) {
      d.yer = d.yer.filter((c) => !h.al.includes(c));
      d.alinan[tk(b, k)].push(h.c, ...h.al); d.sonAlan = k;
      b.yap(k, `${kartAdi(h.c)} ile ${ve(h.al.map(kartAdi))} aldı`, 'topla');
      const sonEl = d.deste.length < b.n && d.eller.every((e) => !e.length);
      if (!d.yer.length && !sonEl && !(b.ayar.tur === 'as' && deger(h.c) === 1)) { d.scopa[tk(b, k)]++; b.yap(k, 'scopa yaptı', 'pisti'); }
    } else { d.yer.push(h.c); b.yap(k, `${kartAdi(h.c)} attı`, 'kart'); }
    d.sira = b.sonraki(k);
    if (d.eller.every((e) => !e.length)) { if (d.deste.length >= b.n) dagit(b); else elBitir(b); }
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), es = b.ayar.tur === 'escoba', ters = b.ayar.ters === 'evet' ? -1 : 1;
    if (z === 0 && b.r() < 0.4) return b.sec(l);
    const dgr = (c) => 1 + (tur(c) === 1 ? 1 : 0) + (deger(c) === 7 ? 2 : 0) + (c === kart(1, 7) ? 4 : 0);
    const deg = (h) => {
      const kal = h.al.length ? d.yer.filter((c) => !h.al.includes(c)) : [...d.yer, h.c];
      let p = h.al.length ? [h.c, ...h.al].reduce((a, c) => a + dgr(c), 0) + (kal.length ? 0 : 8) : -dgr(h.c);
      const t = kal.reduce((a, c) => a + deger(c), 0);
      if (z > 0 && kal.length && (es ? t >= 5 && t < 15 : t <= 10)) p -= 5;
      return p * ters;
    };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const hm = benim ? this.hamleler(d, k, b) : [];
    return {
      durum: d.yer.length ? `Yerde ${d.yer.map(kartAdi).join(', ')}` : 'Yer boş',
      kisa: d.yer.length ? '' : 'Yer boş',
      oyuncular: b.m.koltuklar.map((_, q) => tk(b, q)).map((i) => `${d.puan[i]} puan, toplanan ${d.alinan[i].length} kart` + (d.scopa[i] ? `, ${d.scopa[i]} scopa` : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: diz(d.yer, deger).map((c) => ({ id: c, e: kartAdi(c), g: kartG(c) })) },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: diz(d.eller[k], deger).map((c) => {
          const s = hm.filter((h) => h.c === c), a = s.filter((h) => h.al.length);
          return { ...kartOge(c, s.length === 1 ? s[0] : undefined), e: kartAdi(c) + (a.length === 1 ? `, ${ve(a[0].al.map(kartAdi))} alır` : a.length ? `, ${a.length} alma yolu` : ''), isaret: a.length > 0, secenek: s.length > 1 ? s.map((h) => ({ e: ve(h.al.map(kartAdi)) + ' al', h })) : undefined, soru: kartAdi(c) };
        }) },
      ],
      bilgi: `${d.el}. el. Destede ${d.deste.length} kart var. Hedef ${b.ayar.hedef}.`,
    };
  },
};
