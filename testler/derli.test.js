// Toplu görünüm: hiçbir bilgi ve hamle kaybolmaz, yalnız yeri değişir
import { test, expect } from 'bun:test';
import { OYUNLAR, oyunBul } from '../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';
import { derli, egiksiz, kartParca } from '../src/arayuz/derli';
const hamle = (l) => l.flatMap((b) => (b.ogeler || []).flatMap((o) => [o.h, ...(o.secenek || []).map((s) => s.h)])).filter(Boolean).map((h) => JSON.stringify(h)).sort();
for (const id of ['olayufku', 'kaos', 'sonviraj', 'emlak', 'demirtaht', 'bogaz', 'sizma', 'kiyi', 'halka', 'duduk']) test(id, () => {
  for (let t = 1; t < 12; t++) {
    const m = yeniMasa({ id: 'x', oyun: id, kuran: 'a', ayar: {}, tohum: t * 77 }); m.koltuklar = ['Ada', 'Bora'].map((ad) => ({ ad, bot: true, zorluk: 1 })); baslat(m); let c = 0;
    while (m.durum === 'oynaniyor' && c++ < 150) {
      for (const k of [0, 1]) {
        const g = masaGorunumu(m, k).g, d = derli(g, id), hepsi = [...d.bolgeler, ...(d.kutular || []).flatMap((x) => x.bolgeler)]; expect(hamle(hepsi)).toEqual(hamle(g.bolgeler)); expect(hepsi.flatMap((b) => b.ogeler || []).length).toBe(g.bolgeler.flatMap((b) => b.ogeler || []).length);
        const el = d.bolgeler.find((b) => b.kartlar); if (el) { expect(d.bolgeler.filter((b) => b.tur === 'liste' && b.kapali).length).toBe(0); el.ogeler.forEach((o) => { const p = kartParca(o); expect(p.ad.length).toBeGreaterThan(1); expect(p.ad).not.toMatch(/Oynanmaz|mana|komuta|tane/); }); }
      }
      botHamlesi(m);
    }
  }
}, 60000);
test('öbür oyunlara dokunmaz', () => { const g = { bolgeler: [{ no: 'el' }] }; OYUNLAR.filter((o) => !['olayufku', 'kaos', 'sonviraj', 'emlak', 'demirtaht', 'bogaz', 'sizma', 'kiyi', 'halka', 'duduk'].includes(o.id)).forEach((o) => expect(derli(g, o.id)).toBe(g)); });
test('eğik çizgi okunmaz', () => { expect(egiksiz('10 gövde, 4 / 30 puan')).toBe('10 gövde, 4 puan'); expect(egiksiz('3 / 5')).toBe('3, hedef 5'); });
