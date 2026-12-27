// Çeviri: her dilin sözlüğü tam mı, botların kurduğu cümleler çevriliyor mu, örnek cümleler doğru mu
import { expect, test } from 'bun:test';
import { motorKur } from '../src/dil/motor';
import { DILLER } from '../src/dil/diller';
import { ANAHTAR, YUKLEM } from '../src/dil/veri/anahtar';
import { korpus } from '../araclar/dil/korpus';
const adlar = ['Defne', 'Yaman', 'Nehir', 'Selim', 'Aras', 'Ceren', 'Bora', 'Deniz'], K = korpus(0.5);
const kur = async (d) => { const v = await import(`../src/dil/veri/${d}.js`), m = motorKur({ anahtar: ANAHTAR, ceviri: v.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[d], ozel: v.OZEL }); m.adEkle(adlar); return [m, v.default]; };
for (const d of Object.keys(DILLER)) {
  test(`${d}: sözlük tam`, async () => {
    const [, c] = await kur(d); expect(c.length).toBe(ANAHTAR.length);
    expect(ANAHTAR.filter((k, i) => !c[i])).toEqual([]);
  });
  test(`${d}: botların cümleleri`, async () => {
    const [m] = await kur(d), kotu = []; for (const [s, o] of K) { m.baglam(o); const x = m.tam(s); if (/[{}\u0002]|\[[^\]]*\|| ¦ |undefined/.test(x.t.replace(/\{n\}/g, ''))) throw new Error(`${s} → ${x.t}`); if (!x.ok) kotu.push(`${s} → ${x.t}`); }
    if (kotu.length > K.length * 0.003) console.log(kotu.slice(0, 40).join('\n'));
    expect(kotu.length).toBeLessThan(K.length * 0.003);
  }, 60000);
}
test('en: örnekler', async () => {
  const [m] = await kur('en');
  for (const [o, s, c] of [
    ['pisti', 'Karo 9 attın.', 'You played 9 of Diamonds.'], ['pisti', 'Defne Maça As ile 12 kartı aldı.', 'Defne took 12 cards with Ace of Spades.'], ['satranc', 'Defne: Vezir c3 b2, mat.', 'Defne: Queen c3 b2, checkmate.'],
    ['tavla', '5 2 attın.', 'You rolled 5 2.'], ['kelime', 'Kelime saat. Sen 120, Yaman 20 puan.', 'The word was saat. You 120, Yaman 20 points.'], ['papaz', 'Ceren senden kart çekti ve bir çift attı.', 'Ceren drew a card from you and discarded a pair.'],
    ['sonviraj', 'Yaman: 18. mil, Şehir İçi, vinç hazır.', 'Yaman: mile 18, City, crane ready.'], ['', 'Seçili, Karo 9', 'Selected, 9 of Diamonds'],
  ]) { m.baglam(o); expect(m.cevir(s)).toBe(c); }
});
