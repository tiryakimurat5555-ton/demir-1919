// Farkle: puan veren zarları ayır, riske gir ya da puanı al.
export function zarPuani(z) {
  // Seçilen zarların hepsi puan vermeli; vermiyorsa 0
  if (!z.length) return 0;
  const s = [0, 0, 0, 0, 0, 0, 0];
  z.forEach((x) => s[x]++);
  if (z.length === 6) {
    if (s.slice(1).every((x) => x === 1)) return 1500;
    if (s.filter((x) => x === 2).length === 3) return 1500;
  }
  let p = 0;
  for (let x = 1; x <= 6; x++) {
    if (s[x] >= 3) { p += (x === 1 ? 1000 : x * 100) * 2 ** (s[x] - 3); } else if (x === 1) p += s[x] * 100; else if (x === 5) p += s[x] * 50; else if (s[x]) return 0;
  }
  return p;
}
export const altKumeler = (z) => { const l = []; for (let m = 1; m < 1 << z.length; m++) { const i = z.map((_, x) => x).filter((x) => m & (1 << x)); const p = zarPuani(i.map((x) => z[x])); if (p) l.push({ i, p }); } return l; };
const at = (b, n) => Array.from({ length: n }, () => b.tam(6) + 1).sort((x, y) => x - y);
const PATLAMA = [0, 0.667, 0.444, 0.278, 0.157, 0.077, 0.031];
export default {
  id: 'acgozlu', ad: 'Farkle', tur: 'zar', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Altı zar at, puanı cebine koy ya da riske gir.',
  kurallar: [
    'Altı zar atarsın. Puan veren zarlardan en az birini ayırırsın; sonra kalan zarları yeniden atar ya da biriken puanı alırsın.',
    'Attığın zarların hiçbiri puan vermezse farkle olursun, yani o turda birikenlerin hepsi yanar.',
    'Tek 1 yüz, tek 5 elli puandır. Üç tane 1 bin, üç tane başka sayı sayının yüz katıdır. Dördüncü, beşinci ve altıncı aynı zar puanı her seferinde ikiye katlar. Birden altıya sıralı ya da üç çift 1500 puandır.',
    'Altı zarın hepsini ayırırsan altısını birden yeniden atabilirsin.',
    'Hedefe ulaşan olunca diğerlerine birer tur daha verilir, en yüksek puan kazanır.',
  ],
  ayarlar: [{ id: 'hedef', ad: 'Hedef', v: '5000', secenekler: [['3000', '3000 puan'], ['5000', '5000 puan'], ['10000', '10000 puan']] }],
  kur(b) { Object.assign(b.d, { puan: b.m.koltuklar.map(() => 0), zar: null, adet: 6, birikim: 0, son: -1, sira: b.tam(b.n) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'zar'); },
  hamleler(d) {
    if (!d.zar) return [{ k: 'at' }, ...(d.birikim ? [{ k: 'al' }] : [])];
    return altKumeler(d.zar).map((x) => ({ k: 'ayir', sec: x.i }));
  },
  dogrula(b, k, h) {
    if (h.k !== 'ayir') return undefined;
    const d = b.d;
    if (!d.zar) return 'Önce zar at.';
    if (!Array.isArray(h.sec) || !h.sec.length) return 'Önce ayıracağın zarları seç.';
    if (new Set(h.sec).size !== h.sec.length || h.sec.some((i) => !(i >= 0 && i < d.zar.length))) return 'Geçersiz zar seçimi.';
    return zarPuani(h.sec.map((i) => d.zar[i])) ? '' : 'Seçtiklerinin hepsi puan vermeli.';
  },
  oyna(b, k, h) {
    const d = b.d;
    const gec = () => {
      d.zar = null; d.adet = 6; d.birikim = 0;
      d.sira = b.sonraki(k);
      if (d.sira === d.son) b.bitir(d.puan);
    };
    if (h.k === 'at') {
      d.zar = at(b, d.adet);
      b.yap(k, `${d.adet} zar attı`, 'zar', `Zarlar ${d.zar.join(', ')}`, 'diger');
      b.m.koltuklar.forEach((_, i) => { if (i !== k) b.ozel(i, `Zarlar ${d.zar.join(', ')}.`, undefined, true); });
      if (!altKumeler(d.zar).length) { b.yap(k, d.birikim ? `farkle oldu, ${d.birikim} puanı yandı` : 'farkle oldu', 'ceza', d.birikim ? `Farkle oldun, ${d.birikim} puanın yandı` : 'Farkle oldun, sıran geçti'); gec(); }
      return;
    }
    if (h.k === 'ayir') {
      const s = h.sec.map((i) => d.zar[i]);
      const p = zarPuani(s);
      d.birikim += p;
      d.adet = d.zar.length - s.length || 6;
      const hepsi = d.zar.length === s.length;
      d.zar = null;
      b.yap(k, `${s.join(', ')} ayırdı, ${p} puan; birikimi ${d.birikim} yaptı`, 'topla', `${p} puan ayırdın, biriken ${d.birikim}${hepsi ? '. Altı zar yeniden senin' : ''}`);
      return;
    }
    d.puan[k] += d.birikim;
    b.yap(k, `${d.birikim} puan aldı, toplam ${d.puan[k]} yaptı`, 'pul', `${d.birikim} puan aldın, toplam ${d.puan[k]}`);
    if (d.puan[k] >= +b.ayar.hedef && d.son < 0) { d.son = k; b.yaz('Hedefe ulaşıldı, diğerlerinin son turu.', 'ihale'); }
    gec();
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.zar) {
      const l = altKumeler(d.zar);
      const hepsi = l.find((x) => x.i.length === d.zar.length);
      if (hepsi) return { k: 'ayir', sec: hepsi.i };
      const deg = (x) => x.p - x.i.length * (z > 0 ? 55 : 0);
      const s = l.sort((x, y) => deg(y) - deg(x))[0];
      return { k: 'ayir', sec: s.i };
    }
    if (!d.birikim) return { k: 'at' };
    const hedef = +b.ayar.hedef, en = Math.max(...d.puan);
    if (d.son >= 0 && d.puan[k] + d.birikim <= en) return { k: 'at' };
    if (d.puan[k] + d.birikim >= hedef) return { k: 'al' };
    const kazanc = [0, 25, 50, 85, 130, 210, 380][d.adet];
    const devam = (1 - PATLAMA[d.adet]) * (d.birikim + kazanc);
    if (z === 0) return b.r() < 0.5 && d.adet > 2 ? { k: 'at' } : { k: 'al' };
    return devam > d.birikim ? { k: 'at' } : { k: 'al' };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const eylemler = [];
    if (benim && d.zar) {
      eylemler.push({ e: 'Seçilenleri ayır', h: { k: 'ayir' }, secimli: true, ana: true, puanlar: Object.fromEntries(altKumeler(d.zar).map((x) => [x.i.join(), x.p])) });
      const en = altKumeler(d.zar).sort((x, y) => y.p - x.p || x.i.length - y.i.length)[0];
      if (en) eylemler.push({ e: `En yükseği ayır, ${en.p} puan`, etiket: `En yükseği ayır: ${en.i.map((i) => d.zar[i]).join(', ')}, ${en.p} puan`, h: { k: 'ayir', sec: en.i } });
    }
    if (benim && !d.zar) { eylemler.push({ e: `${d.adet} zar at`, h: { k: 'at' }, ana: true }); if (d.birikim) eylemler.push({ e: `${d.birikim} puanı al`, h: { k: 'al' } }); }
    return {
      durum: d.birikim ? `Biriken ${d.birikim} puan` : `${d.puan[k]} puanın var, hedef ${b.ayar.hedef}`,
      kisa: '',
      oyuncular: d.puan.map((p) => `${p} puan`),
      bolgeler: [{ ad: benim && d.zar ? 'Zarlar, ayıracaklarını seç' : 'Zarlar', tur: 'sira', masa: true, gizleBos: true, bos: `${d.adet} zar atılmayı bekliyor`, coklu: benim && !!d.zar, secAnahtar: `${d.birikim}-${d.adet}-${b.m.hamleNo}`, ogeler: (d.zar || []).map((x, i) => ({ id: i, e: String(x), g: { t: 'zar', d: x } })) }],
      eylemler,
    };
  },
};
