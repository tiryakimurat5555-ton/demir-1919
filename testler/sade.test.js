// İki kişilik masada "kime?" sorusu çıkmaz, oynanan hamle geçerlidir; kalabalıkta seçim durur
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, hamleYap } from '../src/cekirdek/masa';
import { sade } from '../src/arayuz/sade';
const gez = (oyun, n, ayar) => {
  let dogru = 0, soru = 0;
  for (let t = 1; t <= 12; t++) {
    const m = yeniMasa({ id: 'x', oyun, kuran: 'a', ayar, tohum: t * 977 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `Oyuncu${i}`, bot: true, zorluk: 1 })); baslat(m);
    for (let c = 0; m.durum === 'oynaniyor' && c < 1500; c++) {
      const k = m.d.sira, ham = masaGorunumu(m, k).g, g = sade(ham, n), oge = (q) => [...q.bolgeler.flatMap((b) => b.ogeler || []), ...q.eylemler], a = oge(ham), y = oge(g);
      for (const x of y) if (x.secenek && !x.h) { const kisi = x.secenek.map((s) => s.h && (s.h.kime ?? (s.h.k === 'kart' ? s.h.h : undefined))).filter((q) => q !== undefined); if (x.secenek.length === 1 && kisi.length) soru++; }
      const i = y.findIndex((x, q) => x.h && !a[q].h); if (i >= 0 && dogru < 40) { const c2 = JSON.parse(JSON.stringify(m)); expect(hamleYap(c2, k, y[i].h)).toBeFalsy(); dogru++; }
      botHamlesi(m);
    }
  }
  return [dogru, soru];
};
test('Exploding Kittens iki kişi', () => { const [d, s] = gez('barut', 2); expect(d).toBeGreaterThan(5); expect(s).toBe(0); });
test('Uno, yedi el değiştirir, iki kişi', () => { const [d, s] = gez('renk', 2, { yedi: 'evet' }); expect(d).toBeGreaterThan(0); expect(s).toBe(0); });
test('Son Viraj iki kişi', () => { const [d, s] = gez('sonviraj', 2); expect(d).toBeGreaterThan(5); expect(s).toBe(0); });
test('Son Viraj dört kişide tek hedef yine sorulur', () => { const g = { bolgeler: [{ ogeler: [{ e: 'x', secenek: [{ e: 'Bora', h: { k: 'kart', c: 'A1', h: 1 } }] }] }], eylemler: [] }; expect(sade(g, 4).bolgeler[0].ogeler[0].h).toBe(undefined); expect(sade(g, 2).bolgeler[0].ogeler[0].h.h).toBe(1); });
test('ipotek gibi tek iş sorulmadan yapılmaz', () => { const g = { bolgeler: [{ ogeler: [{ e: 'x', secenek: [{ e: 'İpotek et', h: { k: 'ipotek', i: 3 } }] }] }], eylemler: [] }; expect(sade(g, 2).bolgeler[0].ogeler[0].secenek.length).toBe(1); });
test('Demir Taht: tek rakibe kart ve ferman sorulmaz, barış bozulacaksa sorulur', () => {
  const g = (e, h) => ({ bolgeler: [{ ogeler: [{ e: 'Kart', secenek: [{ e, h }], soru: 'Kart' }] }], eylemler: [] }), bak = (x, n) => sade(x, n).bolgeler[0].ogeler[0];
  expect(bak(g('Ada, 40 can', { k: 'kart', c: 'k12', h: 1 }), 2).h).toBeTruthy(); expect(bak(g('Ada, 40 can', { k: 'ferman', h: 1 }), 2).h).toBeTruthy(); expect(bak(g('Ada, 40 can, barış bozulur', { k: 'kart', c: 'k12', h: 1 }), 2).h).toBeUndefined(); expect(bak(g('Ada, 40 can', { k: 'ferman', h: 1 }), 3).h).toBeUndefined();
});
