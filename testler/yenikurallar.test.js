import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';

const masa = (oyun, n, ayar = {}, tohum = 5) => { const m = yeniMasa({ id: '1', oyun, kuran: 'a', ayar, tohum }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: ['Ali', 'Banu', 'Cem', 'Duru', 'Ece', 'Fuat', 'Gül'][i], bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); return m; };
const yap = (m, h) => { const e = hamleYap(m, m.d.sira, h); expect(e).toBe(''); };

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
