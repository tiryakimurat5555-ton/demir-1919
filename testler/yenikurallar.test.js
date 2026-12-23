import { test, expect } from 'bun:test';
import { sonuclar } from '../src/oyunlar/doksandokuz';
import { alimlar } from '../src/oyunlar/scopa';
import { kart } from '../src/cekirdek/kartlar';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';

const masa = (oyun, n, ayar = {}, tohum = 5) => { const m = yeniMasa({ id: '1', oyun, kuran: 'a', ayar, tohum }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: ['Ali', 'Banu', 'Cem', 'Duru', 'Ece', 'Fuat', 'Gül'][i], bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); return m; };
const yap = (m, h) => { const e = hamleYap(m, m.d.sira, h); expect(e).toBe(''); };

test('doksan dokuz: kart değerleri ve jetonlar', () => {
  expect(sonuclar(kart(0, 2), 50)).toEqual([[25, 0]]); expect(sonuclar(kart(0, 2), 48)).toEqual([[96, 0]]); expect(sonuclar(kart(0, 2), 51)).toEqual([[102, 0]]);
  expect(sonuclar(kart(0, 9), 70)).toEqual([[70, 0]]); expect(sonuclar(kart(0, 10), 70).map((x) => x[0])).toEqual([80, 60]); expect(sonuclar(kart(0, 1), 88).map((x) => x[0])).toEqual([89, 99]);
  const dene = (toplam, c, s = 0) => { const m = masa('doksandokuz', 3); const k = m.d.sira; m.d.toplam = toplam; m.d.eller[k][0] = c; yap(m, { k: 'at', c, s }); return [k, m]; };
  let [k, m] = dene(28, kart(0, 5)); expect(m.d.jeton.map((j, i) => (i === k ? j : -j)).sort((a, b) => a - b)).toEqual([-8, -8, 9]);
  [k, m] = dene(30, kart(0, 13)); expect(m.d.jeton[k]).toBe(8); expect(m.d.jeton.reduce((a, x) => a + x)).toBe(26);
  [k, m] = dene(63, kart(0, 2)); expect(m.d.jeton[k]).toBe(6); // 126: 66 ve 99 birlikte aşılır, 3 jeton
  [k, m] = dene(89, kart(0, 10), 10); expect(m.d.jeton[k]).toBe(9); expect(m.d.jeton.reduce((a, x) => a + x)).toBe(23);
  [k, m] = dene(10, kart(0, 11)); expect(m.d.sira).toBe((k + 2) % 3);
});
test('scopa ve escoba alımları', () => {
  expect(alimlar([kart(0, 7), kart(1, 3), kart(2, 4)], kart(3, 7), false)).toEqual([[kart(0, 7)]]);
  expect(alimlar([kart(0, 9), kart(1, 4), kart(2, 5)], kart(3, 6), true).length).toBe(2);
});
test('barut: Dur, Dur ile bozulur; susuz fıçı eler', () => {
  const m = masa('barut', 3), d = m.d; d.sira = 0; d.eller = [[{ id: 900, t: 'saldir' }, { id: 901, t: 'dur' }], [{ id: 902, t: 'dur' }], [{ id: 903, t: 'k1' }]];
  yap(m, { k: 'oyna', t: 'saldir' }); expect(d.sira).toBe(1); yap(m, { k: 'dur' }); expect(d.sira).toBe(0); yap(m, { k: 'dur' });
  expect(d.asama).toBe('oyna'); expect(d.sira).toBe(1); expect(d.hak).toBe(2);
  d.deste.push({ id: 999, t: 'fici' }); yap(m, { k: 'cek' }); expect(d.elendi[1]).toBe(true); expect(d.sira).toBe(2);
});

test('listeden çıkarılan oyunun masası ve kaydı uygulamayı bozmaz', async () => {
  const kur = (durum) => new SunucuCekirdegi({ durum, ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => 'abcdef0123456789' + Math.floor(Math.random() * 1e9).toString(16).padStart(8, '0'), sonra: () => 0, iptal: () => {} });
  let s = kur(); await s.istek('a', 'kayit', { ad: 'Murat', parola: 'gizli12' }); await s.istek('a', 'masaKur', { oyun: 'pisti' }); await s.istek('a', 'masaKaydet');
  const d = JSON.parse(JSON.stringify(s.dok()).replaceAll('"pisti"', '"king"'));
  s = kur(d); expect(Object.keys(s.masalar).length).toBe(0); s.uyan(); const g = await s.istek('a', 'giris', { ad: 'Murat', parola: 'gizli12' }); expect(g.tamam).toBe(true);
  expect((await s.istek('a', 'kayitlar')).veri).toEqual([]); expect((await s.istek('a', 'masam')).veri).toBe(null); expect((await s.istek('a', 'masalar')).veri).toEqual([]);
});
