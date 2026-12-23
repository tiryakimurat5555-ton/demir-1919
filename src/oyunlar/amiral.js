const KLASIK = [['Uçak gemisi', 5], ['Kruvazör', 4], ['Muhrip', 3], ['Denizaltı', 3], ['Hücumbot', 2]];
const KAGIT = [['Amiral gemisi', 4], ['Kruvazör', 3], ['Kruvazör', 3], ['Muhrip', 2], ['Muhrip', 2], ['Muhrip', 2], ['Denizaltı', 1], ['Denizaltı', 1], ['Denizaltı', 1], ['Denizaltı', 1]];
const kagit = (b) => b.ayar.filo === 'kagit';
const filo = (b) => (kagit(b) ? KAGIT : KLASIK);
const salvo = (b) => b.ayar.tekrar === 'salvo';
const komsu = (c) => { const r = Math.floor(c / N), s = c % N, l = []; for (let a = -1; a < 2; a++) for (let q = -1; q < 2; q++) if (r + a >= 0 && r + a < N && s + q >= 0 && s + q < N) l.push((r + a) * N + s + q); return l; };
const N = 10;
const HARF = 'ABCDEFGHIJ';
export const ad = (c) => `${HARF[Math.floor(c / N)]} ${(c % N) + 1}`;
const hucreler = (c, u, dik) => { const r = Math.floor(c / N), s = c % N; if ((dik ? r : s) + u > N) return null; return Array.from({ length: u }, (_, i) => (dik ? c + i * N : c + i)); };
// Kâğıt filosunda gemiler çaprazdan bile birbirine değemez
const sigar = (g, h, b) => { if (!h) return false; const dolu = new Set(kagit(b) ? g.flat().flatMap(komsu) : g.flat()); return !h.some((x) => dolu.has(x)); };
function rasgeleDiz(b) {
  for (;;) {
    const g = [];
    for (const [, u] of filo(b)) for (let x = 0; x < 300; x++) { const h = hucreler(b.tam(100), u, b.r() < 0.5); if (sigar(g, h, b)) { g.push(h); break; } }
    if (g.length === filo(b).length) return g;
  }
}
const batti = (g, a) => g.every((c) => a.includes(c));
export default {
  id: 'amiral', ad: 'Amiral Battı', tur: 'tahta', enAz: 2, enCok: 2, sure: '10 dakika',
  ozet: 'Filonu gizle, rakibin gemilerini bul ve batır.',
  kurallar: [
    'On satır, on sütunluk denize beş gemi dizersin: uçak gemisi 5, kruvazör 4, muhrip 3, denizaltı 3, hücumbot 2 kare. Gemileri kendin yerleştirebilir ya da rastgele dizdirebilirsin.',
    'Sırayla rakibin denizine atış yaparsın. Satırlar harf, sütunlar sayıdır: örneğin C 7.',
    'İsabet, ıskalama ve batan gemi sana söylenir. İsabet eden bir atış daha yapar; atış kuralı seçeneklerden değişir.',
    'Rakibin bütün gemilerini ilk batıran kazanır.',
  ],
  cesitler: [
    ['Her elde bir atış', 'Kutulu oyunun kuralıdır: isabet etse de etmese de sıra geçer.'],
    ['Salvo', 'Her elde, batmamış gemi sayın kadar atış yaparsın. Gemin battıkça atışın azalır.'],
    ['Kâğıt filosu', 'Kareli kâğıtta oynanan on gemilik filo: bir tane dörtlük, iki üçlük, üç ikilik ve dört teklik. Gemiler birbirine köşeden bile değemez.'],
  ],
  ayarlar: [{ id: 'tekrar', ad: 'Atış', v: 'evet', secenekler: [['evet', 'İsabet eden yeniden atar'], ['hayir', 'Her elde bir atış'], ['salvo', 'Salvo, gemi sayısı kadar']] }, { id: 'filo', ad: 'Filo', v: 'klasik', secenekler: [['klasik', 'Beş gemi'], ['kagit', 'Kâğıt filosu, on gemi']] }],
  kur(b) { Object.assign(b.d, { asama: 'diz', gemi: [rasgeleDiz(b), rasgeleDiz(b)], atis: [[], []], dik: [false, false], sira: 0 }); b.yaz('Filolar rastgele dizildi.', 'su'); },
  hamleler(d, k, b) {
    const GEMI = filo(b), T = GEMI.length;
    if (d.asama === 'diz') {
      const l = [], g = d.gemi[k];
      if (g.length === T) l.push({ k: 'hazir' });
      l.push({ k: 'rasgele' });
      if (g.length === T) l.push({ k: 'temizle' });
      if (g.length < T) { l.push({ k: 'cevir' }); for (let c = 0; c < 100; c++) if (sigar(g, hucreler(c, GEMI[g.length][1], d.dik[k]), b)) l.push({ k: 'koy', c }); }
      return l;
    }
    return Array.from({ length: 100 }, (_, c) => c).filter((c) => !d.atis[k].includes(c)).map((c) => ({ k: 'at', c }));
  },
  oyna(b, k, h) {
    const d = b.d, GEMI = filo(b);
    const kalan = (x) => d.gemi[x].filter((g) => !batti(g, d.atis[1 - x])).length;
    const sonra = (isabet) => { if (salvo(b)) { if (--d.hak > 0) return; d.sira = 1 - k; d.hak = kalan(1 - k); } else if (!isabet || b.ayar.tekrar !== 'evet') d.sira = 1 - k; };
    if (h.k === 'rasgele') { d.gemi[k] = rasgeleDiz(b); b.ozel(k, 'Filo rastgele dizildi.', 'su'); return; }
    if (h.k === 'temizle') { d.gemi[k] = []; return; }
    if (h.k === 'cevir') { d.dik[k] = !d.dik[k]; b.ozel(k, d.dik[k] ? 'Gemi aşağı doğru uzanacak.' : 'Gemi sağa doğru uzanacak.'); return; }
    if (h.k === 'koy') { const [a, u] = GEMI[d.gemi[k].length]; const l = hucreler(h.c, u, d.dik[k]); d.gemi[k].push(l); b.ozel(k, `${a} ${ad(l[0])} ile ${ad(l[u - 1])} arasına yerleşti.`, 'su'); return; }
    if (h.k === 'hazir') { b.yap(k, 'filosunu dizdi', 'ihale'); if (k === 0) d.sira = 1; else { d.asama = 'savas'; d.sira = b.tam(2); d.hak = GEMI.length; b.yaz(`Savaş başladı, ilk atış ${b.ad(d.sira)} oyuncusunda.`, 'ihale'); } return; }
    const r = 1 - k;
    d.atis[k].push(h.c);
    const i = d.gemi[r].findIndex((g) => g.includes(h.c));
    if (i < 0) { b.yap(k, `${ad(h.c)} karesine attı, ıska`, 'iska', `${ad(h.c)}, ıska`); return sonra(false); }
    const bat = batti(d.gemi[r][i], d.atis[k]);
    b.yap(k, bat ? `${ad(h.c)} karesinde ${GEMI[i][0]} batırdı` : `${ad(h.c)} karesini vurdu`, bat ? 'batti' : 'isabet', bat ? `${ad(h.c)}, isabet. ${GEMI[i][0]} battı` : `${ad(h.c)}, isabet`);
    if (d.gemi[r].every((g) => batti(g, d.atis[k]))) { const p = [0, 1].map((x) => d.gemi[1 - x].filter((g) => batti(g, d.atis[x])).length); return b.bitir(p, { birim: 'gemi' }); }
    sonra(true);
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.asama === 'diz') return d.gemi[k].length === filo(b).length ? { k: 'hazir' } : { k: 'rasgele' };
    const r = 1 - k, at = d.atis[k];
    const bos = Array.from({ length: 100 }, (_, c) => c).filter((c) => !at.includes(c));
    const canli = d.gemi[r].filter((g) => !batti(g, at));
    const yara = canli.flat().filter((c) => at.includes(c));
    if (z === 0 && b.r() < 0.4) return { k: 'at', c: b.sec(bos) };
    // Olasılık haritası: kalan gemi boylarının sığabileceği yerler
    const p = Array(100).fill(0);
    const kapali = at.filter((c) => !yara.includes(c));
    if (kagit(b)) d.gemi[r].filter((g) => batti(g, at)).flat().forEach((c) => kapali.push(...komsu(c)));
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
    const GEMI = filo(b), d = b.d, r = 1 - k, benim = d.sira === k;
    const ben = d.gemi[k], hm = benim ? new Set(this.hamleler(d, k, b).filter((h) => h.c !== undefined).map((h) => h.c)) : new Set();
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
        ey.push({ e: s ? 'Rastgele diz' : 'Başka diz', h: { k: 'rasgele' } });
        if (s) ey.push({ e: d.dik[k] ? 'Yön: aşağı' : 'Yön: sağa', h: { k: 'cevir' } });
        else ey.push({ e: 'Kendim dizeceğim', h: { k: 'temizle' } });
      }
      return { durum: benim ? (s ? `${s[0]}, ${s[1]} kare, yerini seç` : 'Filon hazır') : 'Rakip filosunu diziyor', oyuncuKisa: ['', ''], oyuncular: d.gemi.map((g, i) => (i === k ? `yerleşen ${g.length} gemi` : 'gemilerini diziyor')), bolgeler: [{ ad: 'Senin denizin', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: benimT, hizli: benim && !!s, katla: true }], eylemler: ey };
    }
    const hedef = Array.from({ length: 100 }, (_, c) => {
      const v = d.atis[k].includes(c), g = d.gemi[r].findIndex((x) => x.includes(c));
      const bat = v && g >= 0 && batti(d.gemi[r][g], d.atis[k]);
      return { id: c, e: v ? `${bat ? 'Battı' : g >= 0 ? 'İsabet' : 'Iska'}, ${ad(c)}` : ad(c), p: v ? (bat ? 'batik' : g >= 0 ? 'yara' : 'iska') : '', h: hm.has(c) ? { k: 'at', c } : undefined };
    });
    const kal = d.gemi[r].map((g, i) => (batti(g, d.atis[k]) ? null : `${GEMI[i][0]} ${GEMI[i][1]}`)).filter(Boolean);
    return {
      durum: `Rakibin ${kal.length} gemisi kaldı` + (salvo(b) && benim ? `, ${d.hak} atışın var` : ''), kisa: salvo(b) ? `${d.hak} atışın var` : '',
      oyuncular: [0, 1].map((x) => `${d.gemi[x].filter((g) => !batti(g, d.atis[1 - x])).length} gemi, ${d.atis[x].length} atış`),
      bolgeler: [
        { ad: 'Rakibin denizi', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: hedef },
        { ad: 'Senin denizin', tur: 'tahta', stil: 'deniz', satir: 10, sutun: 10, hucreler: benimT, kapali: true },
      ],
      bilgi: `Rakibin kalan gemileri: ${kal.join(', ')}.`,
    };
  },
};
