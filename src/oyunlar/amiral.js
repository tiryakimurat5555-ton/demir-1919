const GEMI = [['Uçak gemisi', 5], ['Kruvazör', 4], ['Muhrip', 3], ['Denizaltı', 3], ['Hücumbot', 2]];
const N = 10;
const HARF = 'ABCDEFGHIJ';
export const ad = (c) => `${HARF[Math.floor(c / N)]} ${(c % N) + 1}`;
const hucreler = (c, u, dik) => { const r = Math.floor(c / N), s = c % N; if ((dik ? r : s) + u > N) return null; return Array.from({ length: u }, (_, i) => (dik ? c + i * N : c + i)); };
const sigar = (g, h) => h && !g.flat().some((x) => h.includes(x));
function rasgeleDiz(b) {
  const g = [];
  for (const [, u] of GEMI) for (;;) { const h = hucreler(b.tam(100), u, b.r() < 0.5); if (sigar(g, h)) { g.push(h); break; } }
  return g;
}
const batti = (g, a) => g.every((c) => a.includes(c));
export default {
  id: 'amiral', ad: 'Amiral Battı', tur: 'tahta', enAz: 2, enCok: 2, sure: '10 dakika',
  ozet: 'Filonu gizle, rakibin gemilerini bul ve batır.',
  kurallar: [
    'On satır, on sütunluk denize beş gemi dizersin: uçak gemisi 5, kruvazör 4, muhrip 3, denizaltı 3, hücumbot 2 kare. Gemileri kendin yerleştirebilir ya da rastgele dizdirebilirsin.',
    'Sırayla rakibin denizine atış yaparsın. Satırlar harf, sütunlar sayıdır: örneğin C 7.',
    'İsabet, ıskalama ve batan gemi sana söylenir. İsabet eden bir atış daha yapar.',
    'Rakibin beş gemisini ilk batıran kazanır.',
  ],
  ayarlar: [{ id: 'tekrar', ad: 'İsabette yeniden atış', v: 'evet', secenekler: [['evet', 'Var'], ['hayir', 'Yok']] }],
  kur(b) { Object.assign(b.d, { asama: 'diz', gemi: [[], []], atis: [[], []], dik: [false, false], sira: 0 }); b.yaz('Filolar diziliyor.', 'su'); },
  hamleler(d, k) {
    if (d.asama === 'diz') {
      const l = [], g = d.gemi[k];
      if (g.length === 5) l.push({ k: 'hazir' });
      l.push({ k: 'rasgele' });
      if (g.length) l.push({ k: 'temizle' });
      if (g.length < 5) { l.push({ k: 'cevir' }); for (let c = 0; c < 100; c++) if (sigar(g, hucreler(c, GEMI[g.length][1], d.dik[k]))) l.push({ k: 'koy', c }); }
      return l;
    }
    return Array.from({ length: 100 }, (_, c) => c).filter((c) => !d.atis[k].includes(c)).map((c) => ({ k: 'at', c }));
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'rasgele') { d.gemi[k] = rasgeleDiz(b); b.ozel(k, 'Filo rastgele dizildi.', 'su'); return; }
    if (h.k === 'temizle') { d.gemi[k] = []; return; }
    if (h.k === 'cevir') { d.dik[k] = !d.dik[k]; b.ozel(k, d.dik[k] ? 'Gemi aşağı doğru uzanacak.' : 'Gemi sağa doğru uzanacak.'); return; }
    if (h.k === 'koy') { const [a, u] = GEMI[d.gemi[k].length]; const l = hucreler(h.c, u, d.dik[k]); d.gemi[k].push(l); b.ozel(k, `${a} ${ad(l[0])} ile ${ad(l[u - 1])} arasına yerleşti.`, 'su'); return; }
    if (h.k === 'hazir') { b.yap(k, 'filosunu dizdi', 'ihale'); if (k === 0) d.sira = 1; else { d.asama = 'savas'; d.sira = b.tam(2); b.yaz(`Savaş başladı, ilk atış ${b.ad(d.sira)} oyuncusunda.`, 'ihale'); } return; }
    const r = 1 - k;
    d.atis[k].push(h.c);
    const i = d.gemi[r].findIndex((g) => g.includes(h.c));
    if (i < 0) { b.yap(k, `${ad(h.c)} karesine attı, ıska`, 'iska', `${ad(h.c)}, ıska`); d.sira = r; return; }
    const bat = batti(d.gemi[r][i], d.atis[k]);
    b.yap(k, bat ? `${ad(h.c)} karesinde ${GEMI[i][0]} batırdı` : `${ad(h.c)} karesinde isabet aldı`, bat ? 'batti' : 'isabet', bat ? `${ad(h.c)}, isabet. ${GEMI[i][0]} battı` : `${ad(h.c)}, isabet`);
    if (d.gemi[r].every((g) => batti(g, d.atis[k]))) { const p = [0, 1].map((x) => d.gemi[1 - x].filter((g) => batti(g, d.atis[x])).length); return b.bitir(p, { birim: 'gemi' }); }
    if (b.ayar.tekrar !== 'evet') d.sira = r;
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.asama === 'diz') return d.gemi[k].length === 5 ? { k: 'hazir' } : { k: 'rasgele' };
    const r = 1 - k, at = d.atis[k];
    const bos = Array.from({ length: 100 }, (_, c) => c).filter((c) => !at.includes(c));
    const canli = d.gemi[r].filter((g) => !batti(g, at));
    const yara = canli.flat().filter((c) => at.includes(c));
    if (z === 0 && b.r() < 0.4) return { k: 'at', c: b.sec(bos) };
    // Olasılık haritası: kalan gemi boylarının sığabileceği yerler
    const p = Array(100).fill(0);
    const kapali = at.filter((c) => !yara.includes(c));
    for (const g of canli) for (const dik of [false, true]) for (let c = 0; c < 100; c++) {
      const h = hucreler(c, g.length, dik);
      if (!h || h.some((x) => kapali.includes(x))) continue;
      const y = h.filter((x) => yara.includes(x)).length;
      if (yara.length && !y) continue;
      h.forEach((x) => { p[x] += yara.length ? 10 ** y : 1; });
    }
    const en = Math.max(...bos.map((c) => p[c]));
    const l = bos.filter((c) => p[c] >= en * (z > 1 ? 0.999 : 0.75));
    return { k: 'at', c: b.sec(l) };
  },
  gorunum(b, k) {
    const d = b.d, r = 1 - k, benim = d.sira === k;
    const ben = d.gemi[k], hm = benim ? new Set(this.hamleler(d, k).filter((h) => h.c !== undefined).map((h) => h.c)) : new Set();
    const benimT = Array.from({ length: 100 }, (_, c) => {
      const i = ben.findIndex((g) => g.includes(c)), v = d.atis[r].includes(c);
      const bat = i >= 0 && batti(ben[i], d.atis[r]);
      const dz = d.asama === 'diz' && hm.has(c);
      return { id: c, e: `${ad(c)}, ${i >= 0 ? GEMI[i][0] + (bat ? ' battı' : v ? ' vuruldu' : '') : v ? 'ıska' : 'deniz'}`, p: i >= 0 ? (bat ? 'batik' : v ? 'yara' : 'gemi') : v ? 'iska' : '', h: dz ? { k: 'koy', c } : undefined };
    });
    if (d.asama === 'diz') {
      const s = GEMI[ben.length];
      const ey = [];
      if (benim) {
        if (!s) ey.push({ e: 'Filom hazır', h: { k: 'hazir' }, ana: true });
        ey.push({ e: ben.length ? 'Yeniden rastgele diz' : 'Rastgele diz', h: { k: 'rasgele' }, ana: !!s && !ben.length });
        if (s) ey.push({ e: d.dik[k] ? 'Yön: aşağı' : 'Yön: sağa', h: { k: 'cevir' } });
        if (ben.length) ey.push({ e: 'Temizle', h: { k: 'temizle' } });
      }
      return { durum: benim ? (s ? `${s[0]} için başlangıç karesi seç, ${s[1]} kare` : 'Filon dizildi') : 'Rakip filosunu diziyor', oyuncular: d.gemi.map((g, i) => (i === k ? `yerleşen ${g.length} gemi` : 'gemilerini diziyor')), bolgeler: [{ ad: 'Senin denizin', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: benimT, hizli: benim && !!s, katla: true }], eylemler: ey };
    }
    const hedef = Array.from({ length: 100 }, (_, c) => {
      const v = d.atis[k].includes(c), g = d.gemi[r].findIndex((x) => x.includes(c));
      const bat = v && g >= 0 && batti(d.gemi[r][g], d.atis[k]);
      return { id: c, e: v ? `${bat ? 'Battı' : g >= 0 ? 'İsabet' : 'Iska'}, ${ad(c)}` : ad(c), p: v ? (bat ? 'batik' : g >= 0 ? 'yara' : 'iska') : '', h: hm.has(c) ? { k: 'at', c } : undefined };
    });
    const kal = d.gemi[r].map((g, i) => (batti(g, d.atis[k]) ? null : `${GEMI[i][0]} ${GEMI[i][1]}`)).filter(Boolean);
    return {
      durum: `Rakibin ${kal.length} gemisi kaldı`, kisa: '',
      oyuncular: [0, 1].map((x) => `${d.gemi[x].filter((g) => !batti(g, d.atis[1 - x])).length} gemi, ${d.atis[x].length} atış`),
      bolgeler: [
        { ad: 'Rakibin denizi', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: hedef, hizli: benim },
        { ad: 'Senin denizin', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: benimT, kapali: true },
      ],
      bilgi: `Rakibin kalan gemileri: ${kal.join(', ')}.`,
    };
  },
};
