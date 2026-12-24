// Farkle: puan veren zarları ayır, riske gir ya da puanı al.
import { kucukHarf } from '../cekirdek/dil';
const SABIT = [0, 0, 0, 0, 1000, 2000, 3000];
// tablo 'sabit': dört, beş, altı aynı zar her sayıda aynı puandır
export function zarPuani(z, tablo) {
  const sbt = tablo === 'sabit';
  // Seçilen zarların hepsi puan vermeli; vermiyorsa 0
  if (!z.length) return 0;
  const s = [0, 0, 0, 0, 0, 0, 0];
  z.forEach((x) => s[x]++);
  if (z.length === 6) {
    if (s.slice(1).every((x) => x === 1)) return 1500;
    if (s.filter((x) => x === 2).length === 3) return 1500;
    if (sbt && s.filter((x) => x === 3).length === 2) return 2500;
    if (sbt && s.includes(4) && s.includes(2)) return 1500;
  }
  let p = 0;
  for (let x = 1; x <= 6; x++) {
    if (s[x] >= 3) { p += sbt ? SABIT[s[x]] || (x === 1 ? 300 : x * 100) : (x === 1 ? 1000 : x * 100) * 2 ** (s[x] - 3); } else if (x === 1) p += s[x] * 100; else if (x === 5) p += s[x] * 50; else if (s[x]) return 0;
  }
  return p;
}
const KAC = ['', 'Tek', 'İki tane', 'Üç tane', 'Dört tane', 'Beş tane', 'Altı tane'];
// Zarlardan ayrılabilecek puanlı parçalar, çok puandan aza: { i: sıraları, p, e: 'Üç tane 4' }
export function parcalar(z, tablo) {
  const l = [];
  if (z.length === 6) {
    const s = [1, 2, 3, 4, 5, 6].map((x) => z.filter((q) => q === x).length).filter(Boolean).sort().join('');
    const e = { 111111: 'Birden altıya sıralı', 222: 'Üç çift', ...(tablo === 'sabit' ? { 33: 'İki üçlü', 24: 'Dörtlü ve çift' } : {}) }[s];
    if (e) l.push({ i: [0, 1, 2, 3, 4, 5], p: zarPuani(z, tablo), e });
  }
  for (let x = 1; x <= 6; x++) {
    const i = z.map((_, q) => q).filter((q) => z[q] === x);
    if (i.length >= 3) l.push({ i, p: zarPuani(i.map((q) => z[q]), tablo), e: `${KAC[i.length]} ${x}` });
    if (i.length && (x === 1 || x === 5)) l.push({ i: [i[0]], p: x === 1 ? 100 : 50, e: `Tek ${x}` });
  }
  return l.sort((a, b) => b.p - a.p);
}
const at = (b, n) => Array.from({ length: n }, () => b.tam(6) + 1).sort((x, y) => x - y);
const PATLAMA = [0, 0.667, 0.444, 0.278, 0.157, 0.077, 0.031];
export default {
  id: 'acgozlu', ad: 'Farkle', tur: 'zar', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Altı zar at, puanı cebine koy ya da riske gir.',
  kurallar: [
    'Altı zar atarsın. Puan verenler listelenir, dokunduğunu ayırırsın. En az birini ayırınca kalan zarları yeniden atabilir ya da biriken puanı alabilirsin.',
    'Attığın zarların hiçbiri puan vermezse farkle olursun, yani o turda birikenlerin hepsi yanar.',
    'Tek 1 yüz, tek 5 elli puandır. Üç tane 1 bin, üç tane başka sayı sayının yüz katıdır. Dördüncü, beşinci ve altıncı aynı zar puanı her seferinde ikiye katlar. Birden altıya sıralı ya da üç çift 1500 puandır.',
    'Altı zarın hepsini ayırırsan altısını birden yeniden atabilirsin.',
    'Seçeneklerden giriş barajı konursa ilk puanını almak için o kadar biriktirmen gerekir. En az alınacak puan konursa her turda ona ulaşmadan duramazsın.',
    'Hedefe ulaşan olunca diğerlerine birer tur daha verilir, en yüksek puan kazanır.',
  ],
  cesitler: [
    ['Sabit puan tablosu', 'Kutulu Farkle oyununun tablosudur. Üç tane 1 üç yüz puandır, üç tane başka sayı sayının yüz katıdır. Hangi sayı olursa olsun dört aynı 1000, beş aynı 2000, altı aynı 3000 puandır. İki üçlü 2500, dörtlü ve çift 1500 puandır.'],
    ['Üç farkle cezası', 'Üst üste üç turda farkle olan 1000 puan kaybeder; puanı sıfırın altına inmez.'],
  ],
  ayarlar: [{ id: 'tablo', ad: 'Puan tablosu', v: 'katla', secenekler: [['katla', 'Her fazla zar ikiye katlar'], ['sabit', 'Sabit tablo']] }, { id: 'uc', ad: 'Üst üste üç farkle', v: 'hayir', secenekler: [['hayir', 'Cezasız'], ['evet', '1000 puan götürür']] }, { id: 'hedef', ad: 'Hedef', v: '5000', secenekler: [['3000', '3000 puan'], ['5000', '5000 puan'], ['10000', '10000 puan']] },
    { id: 'giris', ad: 'Oyuna giriş barajı', v: '0', secenekler: [['0', 'Yok'], ['300', '300 puan'], ['500', '500 puan'], ['1000', '1000 puan']] },
    { id: 'enaz', ad: 'En az alınacak puan', v: '0', secenekler: [['0', 'Yok'], ['200', '200 puan'], ['300', '300 puan'], ['500', '500 puan']] }],
  // Almak için gereken puan: ilk alışta giriş barajı, sonra en az alınacak puan
  sinir: (b, k) => Math.max(+(b.ayar.enaz || 0), b.d.puan[k] ? 0 : +(b.ayar.giris || 0)),
  kur(b) { Object.assign(b.d, { puan: b.m.koltuklar.map(() => 0), bos: b.m.koltuklar.map(() => 0), zar: null, adet: 6, birikim: 0, ayrildi: false, son: -1, sira: b.tam(b.n) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'zar'); },
  hamleler(d, k, b) {
    const l = d.zar ? parcalar(d.zar, b.ayar.tablo).map((x) => ({ k: 'ayir', sec: x.i })) : [];
    return !d.zar || d.ayrildi ? [...l, { k: 'at' }, ...(d.birikim && d.birikim >= this.sinir(b, k) ? [{ k: 'al' }] : [])] : l;
  },
  oyna(b, k, h) {
    const d = b.d;
    const gec = () => {
      d.zar = null; d.adet = 6; d.birikim = 0; d.ayrildi = false;
      d.sira = b.sonraki(k);
      if (d.sira === d.son) b.bitir(d.puan);
    };
    if (h.k === 'at') {
      if (d.zar) d.adet = d.zar.length;
      d.zar = at(b, d.adet); d.ayrildi = false;
      b.yap(k, `${d.adet} zar attı`, 'zar', `Zarlar ${d.zar.join(', ')}`, 'diger');
      b.m.koltuklar.forEach((_, i) => { if (i !== k) b.ozel(i, `Zarlar ${d.zar.join(', ')}.`, undefined, true); });
      if (!parcalar(d.zar, b.ayar.tablo).length) { b.yap(k, d.birikim ? `farkle oldu, ${d.birikim} puanı yandı` : 'farkle oldu', 'ceza', d.birikim ? `Farkle oldun, ${d.birikim} puanın yandı` : 'Farkle oldun, sıran geçti');
        if (b.ayar.uc === 'evet' && ++d.bos[k] >= 3) { d.bos[k] = 0; const c = Math.min(1000, d.puan[k]); d.puan[k] -= c; if (c) b.yap(k, `üst üste üç farkle oldu, ${c} puan kaybetti`, 'saldiri', `Üst üste üç farkle, ${c} puan kaybettin`); }
        gec(); }
      return;
    }
    if (h.k === 'ayir') {
      const x = parcalar(d.zar, b.ayar.tablo).find((q) => q.i.join() === h.sec.join());
      d.birikim += x.p; d.ayrildi = true;
      d.zar = d.zar.filter((_, i) => !x.i.includes(i));
      const hepsi = !d.zar.length;
      if (hepsi) { d.zar = null; d.adet = 6; }
      b.yap(k, `${kucukHarf(x.e)} ayırdı, birikimi ${d.birikim}`, 'topla', `Biriken ${d.birikim}${hepsi ? '. Altı zar yeniden senin' : ''}`);
      return;
    }
    d.puan[k] += d.birikim; if (d.bos) d.bos[k] = 0;
    b.yap(k, `${d.birikim} puan aldı, toplam ${d.puan[k]} yaptı`, 'pul', `${d.birikim} puan aldın, toplam ${d.puan[k]}`);
    if (d.puan[k] >= +b.ayar.hedef && d.son < 0) { d.son = k; b.yaz('Hedefe ulaşıldı, diğerlerinin son turu.', 'ihale'); }
    gec();
  },
  bot(b, k, z) {
    const d = b.d;
    const l = d.zar ? parcalar(d.zar, b.ayar.tablo) : [], ayir = (x) => ({ k: 'ayir', sec: x.i });
    // Zarı harcamaya değen parça: puanı, elden giden zarın değerinden çok olan
    const deger = (x) => x.p - x.i.length * (z > 0 ? 55 : 0);
    if (l.length) {
      if (zarPuani(d.zar, b.ayar.tablo)) return ayir(l[0]);
      const s = [...l].sort((x, y) => deger(y) - deger(x))[0];
      if (!d.ayrildi || deger(s) > 0) return ayir(s);
    }
    const adet = d.zar ? d.zar.length : d.adet;
    if (!d.birikim) return { k: 'at' };
    const hedef = +b.ayar.hedef, en = Math.max(...d.puan);
    if (d.son >= 0 && d.puan[k] + d.birikim <= en) return { k: 'at' };
    if (d.birikim < this.sinir(b, k)) return { k: 'at' };
    const al = () => (l.length ? ayir(l[0]) : { k: 'al' }); // almadan önce kalan puanlı zar da toplanır
    if (d.puan[k] + d.birikim >= hedef) return al();
    const kazanc = [0, 25, 50, 85, 130, 210, 380][adet];
    const devam = (1 - PATLAMA[adet]) * (d.birikim + kazanc);
    if (z === 0) return b.r() < 0.5 && adet > 2 ? { k: 'at' } : al();
    return devam > d.birikim ? { k: 'at' } : al();
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const adet = d.zar ? d.zar.length : d.adet;
    const eylemler = !benim ? [] : this.hamleler(d, k, b).map((h) => (h.k === 'at' ? { e: `${adet} zar at`, h, ana: true } : h.k === 'al' ? { e: `${d.birikim} puanı al`, h, yan: true } : (() => { const x = parcalar(d.zar, b.ayar.tablo).find((q) => q.i.join() === h.sec.join()); return { e: `${x.e}, ${x.p} puan`, h }; })()));
    const sn = this.sinir(b, k), gerek = benim && d.birikim && d.birikim < sn ? `, almak için ${sn} gerek` : '';
    return {
      durum: d.zar ? `Zarlar ${d.zar.join(', ')}${d.birikim ? `. Biriken ${d.birikim}${gerek}` : ''}` : d.birikim ? `Biriken ${d.birikim} puan${gerek}` : `${d.puan[k]} puanın var, hedef ${b.ayar.hedef}`,
      kisa: '',
      oyuncular: d.puan.map((p) => `${p} puan`),
      oyuncuKisa: d.puan.map(String),
      eylemKol: 1,
      bolgeler: [{ ad: 'Zarlar', tur: 'sira', masa: true, kare: true, ogeler: (d.zar || []).map((x, i) => ({ id: i, e: String(x), g: { t: 'zar', d: x } })) }],
      eylemler,
    };
  },
};
