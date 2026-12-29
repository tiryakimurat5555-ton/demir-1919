// Sabit düğmeler: hiçbir eylem kaybolmaz, düğme sayısı ve sırası oyun boyunca aynı kalır
import { test, expect } from 'bun:test';
import { OYUNLAR } from '../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';
import { derli } from '../src/arayuz/derli';
import { sade } from '../src/arayuz/sade';
import { yerinde, YERLI } from '../src/arayuz/yerinde';
for (const o of OYUNLAR.filter((x) => YERLI.includes(x.id))) test(o.ad, () => {
  for (let t = 1; t < 7; t++) {
    const n = Math.max(o.enAz, Math.min(o.enCok, t % 2 ? 2 : 4)), m = yeniMasa({ id: 'x', oyun: o.id, kuran: 'a', ayar: {}, tohum: t * 91 }); m.koltuklar = ['Ada', 'Bora', 'Cem', 'Deniz'].slice(0, n).map((ad) => ({ ad, bot: true, zorluk: 1 })); baslat(m);
    const boy = new Set(), alt = new Set(); let c = 0, buyuk = 0, say = 0;
    while (m.durum === 'oynaniyor' && c++ < 300) {
      const g = derli(sade(masaGorunumu(m, 0).g, n), o.id), l = (g.eylemler || []).filter((x) => !x.menude), y = yerinde(o.id, l, { ayar: m.ayar, kutular: !!g.kutular });
      if (y) {
        const canli = [...y.ek, ...y.siralar.flat().filter((x) => !x.soluk)]; expect(canli.map((x) => x.e).sort()).toEqual(l.map((x) => x.e).sort());
        boy.add(y.siralar.length); y.siralar.flat().forEach((x) => { expect(x.e.length).toBeGreaterThan(1); if (!x.soluk) expect(x.h || x.secenek || x.girdi).toBeTruthy(); }); expect(new Set(y.siralar.flat().map((x) => x.no)).size).toBe(y.siralar.flat().length);
        say++; if (y.ek.length > y.ekSira * 4) buyuk++; alt.add(y.siralar[y.siralar.length - 1].length);
      }
      botHamlesi(m); if (m.ara) m.ara = null;
    }
    expect(boy.size).toBeLessThan(2); if (say > 50) expect(buyuk / say).toBeLessThan(.1); // alan büyüten seyrek sorular (kediyi nereye koyacaksın?) dışında sabit
  }
}, 60000);
test('Farkle: Zar at ve Puanı al hep aynı yerde', () => {
  const at = { e: '3 zar at', h: { k: 'at' }, ana: true }, al = { e: '300 puanı al', h: { k: 'al' } }, tek = { e: 'Tek 1, 100 puan', h: { k: 'ayir' } };
  const s = (l) => yerinde('acgozlu', l).siralar[0].map((x) => [x.no, !!x.soluk]); expect(s([])).toEqual([['0.0', true], ['0.1', true]]); expect(s([tek])).toEqual([['0.0', true], ['0.1', true]]); expect(s([tek, at, al])).toEqual([['0.0', false], ['0.1', false]]); expect(yerinde('acgozlu', [tek, at]).ek).toEqual([tek]);
});
test('izleyende ve seçim ekranında sabit düğme yok', () => { expect(yerinde('okey', [], { izler: true })).toBe(null); expect(yerinde('olayufku', [], {})).toBe(null); expect(yerinde('pisti', [], {})).toBe(null); });
