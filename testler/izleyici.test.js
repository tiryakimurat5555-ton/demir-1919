// 22.0: izleyici ol açık kapalı, elenen oyuncunun arayı bekletmemesi, takımlı oyunda bitirenin sırası
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi, baglam, hamleYap, masaGorunumu } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kur = async () => {
  let n = 77, no = 0, an = 1e6; const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(6, '0'), simdi: () => an, sonra: () => 0, iptal: () => {}, turArasi: 10 });
  s.i = s.istek.bind(s); for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); return s;
};
test('oyun başlamadan izleyici olur, kapatınca yeniden oturur; masa kuranınsa masa öbürüne geçer', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); expect((await s.i('a', 'izleyici', { v: true })).hata).toContain('başka oyuncu yok');
  iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('b', 'izleyici', { v: true })); let g = iyi(await s.i('b', 'masam')); expect(g.izleyici).toBe(true); expect(g.koltuklar.map((k) => k.ad)).toEqual(['Ahmet']); expect(g.izleyen).toEqual(['Bahar']);
  iyi(await s.i('a', 'botEkle')); iyi(await s.i('a', 'baslat')); expect(iyi(await s.i('b', 'masam')).koltuklar.length).toBe(2);
  expect((await s.i('a', 'izleyici', { v: true })).hata).toContain('sürerken');
  const s2 = await kur(), m2 = iyi(await s2.i('a', 'masaKur', { oyun: 'pisti' })); iyi(await s2.i('b', 'katil', { id: m2.id })); iyi(await s2.i('a', 'izleyici', { v: true })); expect(iyi(await s2.i('b', 'masam')).kurucu).toBe(true); expect(iyi(await s2.i('a', 'masam')).kurucu).toBe(false);
  iyi(await s2.i('a', 'izleyici', { v: false })); g = iyi(await s2.i('a', 'masam')); expect(g.izleyici).toBe(undefined); expect(g.koltuklar.map((k) => k.ad)).toEqual(['Bahar', 'Ahmet']); expect(g.izleyen).toEqual([]);
});
test('oyun sürerken kapatan, yeni oyunda boş yere oturur; yer yoksa izlemeyi sürdürür', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'doksandokuz' })); iyi(await s.i('a', 'botEkle')); iyi(await s.i('a', 'baslat')); iyi(await s.i('b', 'izle', { id: m.id }));
  expect(iyi(await s.i('b', 'izleyici', { v: false })).oturacak).toBe(true); expect(iyi(await s.i('b', 'masam')).oturacak).toBe(true); expect(iyi(await s.i('b', 'izleyici', { v: false })).oturacak).toBe(false); iyi(await s.i('b', 'izleyici', { v: false }));
  const M = s.masalar[m.id]; for (let i = 0; M.durum === 'oynaniyor' && i < 5000; i++) botHamlesi(M); expect(M.durum).toBe('bitti'); iyi(await s.i('a', 'baslat')); expect(M.koltuklar.map((k) => k.h)).toEqual(['ahmet', undefined, 'bahar']); expect(M.izleyen).toEqual([]);
});
test('biten oyunda izleyici olan sonraki oyuna girmez', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'doksandokuz' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'botEkle')); iyi(await s.i('a', 'baslat'));
  const M = s.masalar[m.id]; for (let i = 0; M.durum === 'oynaniyor' && i < 5000; i++) botHamlesi(M); iyi(await s.i('b', 'izleyici', { v: true })); iyi(await s.i('a', 'baslat')); expect(M.koltuklar.length).toBe(2); expect(M.durum).toBe('oynaniyor'); expect(iyi(await s.i('b', 'masam')).izleyici).toBe(true);
});
test('elenen oyuncu yeni turun başlamasını bekletmez', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'doksandokuz' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'botEkle')); iyi(await s.i('a', 'baslat')); const M = s.masalar[m.id];
  M.d.elendi[1] = true; M.ara = { ad: 'tur', bas: 0, no: M.no, hazir: [], son: 1e9 }; expect(iyi(await s.i('b', 'masam')).g.eylemler).toEqual([]); expect(iyi(await s.i('a', 'masam')).g.eylemler.length).toBe(1); iyi(await s.i('a', 'hamle', { h: { k: 'araGec' } })); expect(M.ara).toBe(undefined);
});
test('takımlı oyunların hiçbirinde bitiren ya da elenen boş yere sıra beklemez', () => {
  for (const [id, ayar, n] of [['sonviraj', { mod: 'takim' }, 4], ['sonviraj', { mod: 'takim' }, 6], ['olayufku', { mod: 'takim' }, 4], ['demirtaht', { mod: 'takim' }, 4], ['bogaz', {}, 4]]) {
    let bitmis = 0; for (let t = 1; t <= 6; t++) {
      const m = yeniMasa({ id: 'x', oyun: id, kuran: 'a', ayar, tohum: t * 991 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `Oyuncu${i}`, bot: true, zorluk: 1 })); baslat(m);
      for (let c = 0; m.durum === 'oynaniyor' && c < 4000; c++) { const k = m.d.sira, s = m.d.s[k]; if (m.d.s.some((q) => q.bitti || q.elendi)) bitmis++; expect(!!s.elendi).toBe(false); if (s.bitti) expect(oyunBul(id).hamleler(m.d, k, baglam(m)).some((h) => h.k !== 'bekle')).toBe(true); botHamlesi(m); }
      expect(m.durum).toBe('bitti');
    } if (id === 'sonviraj') expect(bitmis).toBeGreaterThan(0);
  }
}, 120000);
test('101, okeyin türüdür: 21 taş, 101 ile açılır, cezalar yazılır', () => {
  const kur1 = (ayar, t = 5) => { const m = yeniMasa({ id: 'x', oyun: 'okey', kuran: 'a', ayar: { tur: 'yuzbir', ...ayar }, tohum: t }); m.koltuklar = [0, 1, 2, 3].map((i) => ({ ad: `Oyuncu${i}`, bot: true, zorluk: 2 })); baslat(m); return m; }, T = (r, n) => (r * 13 + n - 1) * 2;
  let m = kur1(), d = m.d, k = d.sira; expect(d.eller.map((e) => e.length).sort()).toEqual([21, 21, 21, 22]);
  d.ok = 40; d.masa = [{ tur: 'seri', renk: 0, bas: 3, idler: [T(0, 3), T(0, 4), T(0, 5)], k: 1 }]; d.eller[k] = [T(0, 6), ...d.eller[k].filter((x) => x >> 1 !== T(0, 6) >> 1)]; expect(hamleYap(m, k, { k: 'at', c: T(0, 6) })).toBe(''); expect(d.ek[k]).toBe(101);
  m = kur1(); d = m.d; k = d.sira; d.ok = 40; d.eller[k] = [9, 10, 11, 12, 13].map((n) => T(0, n)).concat([10, 11, 12, 13].map((n) => T(1, n)), [T(2, 1), T(2, 4), T(2, 8)]); expect(oyunBul('okey').hamleler(d, k, baglam(m)).some((h) => h.k === 'ac')).toBe(true); expect(hamleYap(m, k, { k: 'ac' })).toBe(''); expect(d.acti[k]).toBe('seri'); expect(masaGorunumu(m, 0).g.bolgeler.some((b) => b.no === 'perler')).toBe(true);
  for (const es of ['hayir', 'evet']) for (let t = 1; t <= 6; t++) { const x = kur1({ es, eller: '3', kat: t % 2 ? 'kat' : 'duz' }, t * 31); let c = 0; while (x.durum === 'oynaniyor' && c++ < 6000) botHamlesi(x); expect(x.durum).toBe('bitti'); expect(x.botHatasi).toBe(undefined); expect(x.sonuc.takim).toBe(es === 'evet'); }
}, 120000);
