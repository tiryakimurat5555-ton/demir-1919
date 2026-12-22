const KUTU = ['Birler', 'İkiler', 'Üçler', 'Dörtler', 'Beşler', 'Altılar', 'Üç aynı', 'Dört aynı', 'Full', 'Küçük kent', 'Büyük kent', 'Beş aynı', 'Şans'];
const say = (z) => z.reduce((a, x) => { a[x]++; return a; }, [0, 0, 0, 0, 0, 0, 0]);
export function kutuPuani(z, i) {
  const s = say(z), t = z.reduce((a, x) => a + x, 0);
  if (i < 6) return s[i + 1] * (i + 1);
  const kent = (n) => { let u = 0; for (let x = 1; x <= 6; x++) { u = s[x] ? u + 1 : 0; if (u >= n) return true; } return false; };
  if (i === 6) return Math.max(...s) >= 3 ? t : 0;
  if (i === 7) return Math.max(...s) >= 4 ? t : 0;
  if (i === 8) return (s.includes(3) && s.includes(2)) || s.includes(5) ? 25 : 0;
  if (i === 9) return kent(4) ? 30 : 0;
  if (i === 10) return kent(5) ? 40 : 0;
  if (i === 11) return s.includes(5) ? 50 : 0;
  return t;
}
const ust = (t) => t.slice(0, 6).reduce((a, x) => a + (x || 0), 0);
const toplam = (t) => t.reduce((a, x) => a + (x || 0), 0) + (ust(t) >= 63 ? 35 : 0);
const at = (b, n) => Array.from({ length: n }, () => b.tam(6) + 1);
const ORT = [2, 5, 8, 11, 14, 17, 18, 9, 14, 17, 16, 8, 22];
const deger = (z, tb) => { let en = -99; for (let i = 0; i < 13; i++) if (tb[i] === null) { const p = kutuPuani(z, i); const v = p - ORT[i] * 0.75 + (i < 6 && p >= 3 * (i + 1) ? 6 : 0); if (v > en) en = v; } return en; };
export default {
  id: 'beszar', ad: 'Beş Zar', tur: 'zar', enAz: 1, enCok: 6, sure: '10 dakika',
  ozet: 'Zarları tut, yeniden at, on üç kutuyu doldur.',
  kurallar: [
    'Her turda beş zar atarsın. İstediğin zarları tutup kalanları iki kez daha atabilirsin.',
    'Sonra zarları boş bir kutuya yazarsın. Uymayan kutuya yazarsan sıfır olur.',
    'Birlerden altılara: o sayıdaki zarların toplamı. Bu altı kutunun toplamı 63’ü geçerse 35 puan ek ödül gelir.',
    'Üç aynı ve dört aynı: bütün zarların toplamı. Full 25, küçük kent 30, büyük kent 40, beş aynı 50 puandır. Şans her zaman zarların toplamıdır.',
    'On üç kutu dolunca en yüksek toplam kazanır.',
  ],
  ayarlar: [],
  kur(b) { Object.assign(b.d, { tablo: b.m.koltuklar.map(() => Array(13).fill(null)), zar: null, hak: 3, sira: b.tam(b.n) }); b.d.ilk = b.d.sira; b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'zar'); },
  hamleler(d, k) {
    if (!d.zar) return [{ k: 'at', sec: [] }];
    const l = [];
    d.tablo[k].forEach((x, i) => { if (x === null) l.push({ k: 'yaz', i }); });
    if (d.hak > 0) l.push({ k: 'at', sec: [] });
    return l;
  },
  dogrula(b, k, h) {
    if (h.k !== 'at') return undefined;
    const d = b.d;
    if (d.hak < 1) return 'Atış hakkın kalmadı, bir kutuya yaz.';
    if (!Array.isArray(h.sec) || h.sec.some((x) => !(x >= 0 && x < 5)) || new Set(h.sec).size !== h.sec.length) return 'Geçersiz zar seçimi.';
    if (d.zar && h.sec.length === 5) return 'Beş zarı da tuttun. Bir kutuya yaz ya da birini bırak.';
    return '';
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'at') {
      const tut = d.zar ? h.sec.map((i) => d.zar[i]) : [];
      d.zar = [...tut, ...at(b, 5 - tut.length)].sort((x, y) => x - y);
      d.hak--;
      b.yap(k, `${tut.length ? tut.join(', ') + ' tuttu, ' : ''}zar attı`, 'zar', `Zarlar ${d.zar.join(', ')}. ${d.hak ? `${d.hak} atış hakkın kaldı` : 'Bir kutuya yaz'}`);
      b.m.koltuklar.forEach((_, i) => { if (i !== k) b.ozel(i, `Zarlar ${d.zar.join(', ')}.`); });
      return;
    }
    const p = kutuPuani(d.zar, h.i);
    d.tablo[k][h.i] = p;
    const onceki = ust(d.tablo[k]) - (h.i < 6 ? p : 0);
    b.yap(k, `${KUTU[h.i]} kutusuna ${p} yazdı`, h.i === 11 && p ? 'pisti' : p ? 'topla' : 'ceza');
    if (h.i < 6 && onceki < 63 && ust(d.tablo[k]) >= 63) b.yap(k, '35 puan ek ödül aldı', 'pisti');
    d.zar = null; d.hak = 3;
    d.sira = b.sonraki(k);
    if (d.tablo.every((t) => t.every((x) => x !== null))) b.bitir(d.tablo.map(toplam));
  },
  bot(b, k, z) {
    const d = b.d, tb = d.tablo[k];
    if (!d.zar) return { k: 'at', sec: [] };
    if (d.hak > 0) {
      const N = [6, 20, 45][z];
      let en = deger(d.zar, tb) + (z ? 0 : 3), sec = null;
      const gor = new Set();
      for (let m = 0; m < 31; m++) {
        const tut = [0, 1, 2, 3, 4].filter((i) => m & (1 << i));
        const a = tut.map((i) => d.zar[i]).join('');
        if (gor.has(a)) continue;
        gor.add(a);
        let t = 0;
        for (let i = 0; i < N; i++) t += deger([...tut.map((x) => d.zar[x]), ...at(b, 5 - tut.length)], tb);
        if (t / N > en) { en = t / N; sec = tut; }
      }
      if (sec) return { k: 'at', sec };
    }
    let en = -99, ki = 0;
    for (let i = 0; i < 13; i++) if (tb[i] === null) { const p = kutuPuani(d.zar, i); const v = p - ORT[i] * 0.75 + (i < 6 && p >= 3 * (i + 1) ? 6 : 0); if (v > en) { en = v; ki = i; } }
    return { k: 'yaz', i: ki };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const eylemler = benim && d.hak > 0 ? [{ e: d.zar ? `Seçilenleri tut, kalanı at. ${d.hak} hak` : 'Zar at', h: d.zar ? { k: 'at' } : { k: 'at', sec: [] }, secimli: !!d.zar, bosOlur: true, ana: true }] : [];
    return {
      durum: d.zar ? `Zarlar ${d.zar.join(', ')}` : `${toplam(d.tablo[k])} puanın var`,
      oyuncular: d.tablo.map((t) => `${toplam(t)} puan, ${t.filter((x) => x === null).length} boş kutu`),
      bolgeler: [
        { ad: benim && d.zar && d.hak ? 'Zarlar, tutmak istediklerini seç' : 'Zarlar', tur: 'sira', masa: true, gizleBos: true, bos: 'Zar atılmadı', coklu: benim && !!d.zar && d.hak > 0, secAnahtar: d.hak, ogeler: (d.zar || []).map((x, i) => ({ id: i, e: String(x), g: { t: 'zar', d: x } })) },
        { ad: `Tablon. Üst kutular ${ust(d.tablo[k])}, ödül için 63`, tur: 'liste', izgara: true, ogeler: KUTU.map((a, i) => ({ id: i, e: a, deger: d.tablo[k][i] !== null ? String(d.tablo[k][i]) : benim && d.zar ? `boş, ${kutuPuani(d.zar, i)} yazar` : 'boş', dolu: d.tablo[k][i] !== null, h: benim && d.zar && d.tablo[k][i] === null ? { k: 'yaz', i } : undefined })) },
      ],
      eylemler,
    };
  },
};
