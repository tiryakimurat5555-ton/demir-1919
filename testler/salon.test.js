import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { OYUNLAR } from '../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, izleyiciGorunumu } from '../src/cekirdek/masa';

const kur = (ek = {}) => {
  const gelen = {}, isler = []; let n = 0, an = 1e6;
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => (++n * 7919 + 4096).toString(16).padStart(8, '0') + 'abcdef0123456789', simdi: () => an, sonra: (f, ms) => isler.push({ f, ms }), iptal: (i) => { if (i) isler[i - 1] = null; }, ...ek });
  s.i = s.istek.bind(s); s.gelen = gelen; s.isler = isler; s.ilerle = (ms) => { an += ms; };
  return s;
};
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const uc = async (s) => { for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); };
const tur = (s, o, t) => (s.gelen[o] || []).filter((x) => x[0] === t).map((x) => x[1]);

test('salon sohbeti, engel ve hız sınırı', async () => {
  const s = kur(); await uc(s);
  iyi(await s.i('a', 'salonYaz', { m: '  Herkese   merhaba ' }));
  expect(tur(s, 'b', 'salon')[0]).toMatchObject({ ad: 'Murat', m: 'Herkese merhaba', ben: false });
  iyi(await s.i('c', 'engelle', { ad: 'murat' })); iyi(await s.i('a', 'salonYaz', { m: 'ikinci' }));
  expect(tur(s, 'c', 'salon').length).toBe(1); expect(iyi(await s.i('c', 'salon'))).toEqual([]); expect(iyi(await s.i('b', 'salon')).length).toBe(2);
  expect(iyi(await s.i('c', 'oyuncular')).map((x) => x.ad)).toEqual(['Bahar']); expect(iyi(await s.i('a', 'oyuncular')).map((x) => x.ad)).toEqual(['Bahar']);
  for (let i = 0; i < 4; i++) iyi(await s.i('a', 'salonYaz', { m: 'x' })); expect(kotu(await s.i('a', 'salonYaz', { m: 'x' }))).toContain('hızlı');
  s.ilerle(11000); iyi(await s.i('a', 'salonYaz', { m: 'x' })); kotu(await s.i('a', 'salonYaz', { m: '   ' }));
});
test('özel mesaj: çevrimdışına kalır, okununca sıfırlanır, izin ayarı', async () => {
  const s = kur(); await uc(s); s.koptu('b');
  iyi(await s.i('a', 'mesajYaz', { ad: 'bahar', m: 'Akşam oynayalım' }));
  iyi(await s.i('b', 'giris', { ad: 'Bahar', parola: 'gizli12' }));
  expect(iyi(await s.i('b', 'mesajlar'))[0]).toMatchObject({ ad: 'Murat', yeni: 1, son: 'Akşam oynayalım', benden: false });
  expect(iyi(await s.i('b', 'mesajOku', { ad: 'Murat' })).length).toBe(1); expect(iyi(await s.i('b', 'mesajlar'))[0].yeni).toBe(0);
  iyi(await s.i('b', 'kimden', { kimden: 'arkadas' })); kotu(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'selam' }));
  iyi(await s.i('b', 'arkadasEkle', { ad: 'Murat' })); iyi(await s.i('a', 'istekCevap', { ad: 'Bahar', kabul: true })); iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'selam' })); expect(tur(s, 'b', 'mesaj').length).toBe(1);
  iyi(await s.i('a', 'hesapSil', { parola: 'gizli12' })); expect(iyi(await s.i('b', 'mesajlar'))).toEqual([]);
});
test('arkadaş geldi duyurusu', async () => {
  const s = kur(); await uc(s); iyi(await s.i('a', 'arkadasEkle', { ad: 'Bahar' })); iyi(await s.i('b', 'istekCevap', { ad: 'Murat', kabul: true })); s.koptu('b'); s.ilerle(5000);
  iyi(await s.i('b', 'giris', { ad: 'Bahar', parola: 'gizli12' })); expect(tur(s, 'a', 'arkadasGeldi')).toEqual([]);
  s.koptu('b'); s.ilerle(200000); iyi(await s.i('b', 'giris', { ad: 'Bahar', parola: 'gizli12' })); expect(tur(s, 'a', 'arkadasGeldi')).toEqual(['Bahar']);
});
test('izleme, yarım bırakma ve kopan oyuncu', async () => {
  const s = kur({ kopmaBekle: 45 }); await uc(s);
  const m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti', ayar: { hedef: '0' } })); iyi(await s.i('b', 'katil', { id: m.id })); 
  iyi(await s.i('a', 'baslat')); const l = iyi(await s.i('c', 'masalar')); expect(l[0].durum).toBe('oynaniyor');
  const g = iyi(await s.i('c', 'izle', { id: m.id })); expect(g.izleyici).toBe(true); expect(g.g.bolgeler.some((x) => x.el)).toBe(false); kotu(await s.i('c', 'hamle', { h: { k: 'at' } })); kotu(await s.i('c', 'sohbet', { m: 'ipucu' }));
  expect(iyi(await s.i('a', 'masam')).izleyen).toEqual(['Cenk']);
  const sira = iyi(await s.i('a', 'masam')).sira === 0 ? 'a' : 'b'; s.koptu(sira); const is = s.isler.filter(Boolean).pop(); expect(is.ms).toBe(45000); s.ilerle(45000); is.f();
  expect(iyi(await s.i('c', 'masam')).olaylar.some((x) => x.m.includes('yerine bot oynuyor'))).toBe(true);
  iyi(await s.i(sira, 'giris', { ad: sira === 'a' ? 'Murat' : 'Bahar', parola: 'gizli12' })); iyi(await s.i('a', 'ayril')); expect(iyi(await s.i('a', 'ben')).yarim).toBe(1);
  iyi(await s.i('b', 'ayril')); expect(iyi(await s.i('b', 'ben')).yarim).toBe(0); expect(tur(s, 'c', 'cikarildin_masa').length).toBe(1); expect(iyi(await s.i('c', 'masam'))).toBe(null);
});
test('izleyici hiçbir oyunda gizli kart görmez', () => {
  for (const o of OYUNLAR) for (const n of [Math.max(2, o.enAz), o.enCok]) {
    if (o.sayilar && !o.sayilar.includes(n)) continue;
    const m = yeniMasa({ id: '1', oyun: o.id, kuran: 'a', tohum: n * 13 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: 'Oyuncu' + i, bot: true, zorluk: 1 })); expect(baslat(m)).toBe('');
    for (let i = 0; i < 60 && m.durum === 'oynaniyor'; i++) {
      const g = izleyiciGorunumu(m); expect(g.g.oyuncular.length).toBe(n); g.g.oyuncular.forEach((x) => expect(typeof x).toBe('string'));
      expect(g.g.bolgeler.some((b) => b.el || b.coklu || b.istaka)).toBe(false); expect(JSON.stringify(g)).not.toContain('"h":');
      botHamlesi(m);
    }
  }
});
