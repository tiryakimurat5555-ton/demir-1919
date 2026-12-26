// Telefon bildirimi, sesli mesaj ve çevrimdışı davet (sunucu tarafı)
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
const J = (x) => `ExponentPushToken[${x.repeat(12)}]`;
const kur = () => {
  const gelen = {}, giden = [], depo = {}; let n = 0, an = 1e9;
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => (++n * 7919 + 4096).toString(16).padStart(8, '0') + 'abcdef0123456789' + n, simdi: () => an, sonra: () => 1, iptal: () => {}, bildirimGonder: (l) => giden.push(...l), sesDeposu: { koy: async (i, v) => { depo[i] = v; }, al: async (i) => depo[i] || null, sil: (l) => l.forEach((i) => delete depo[i]) } });
  s.i = s.istek.bind(s); return Object.assign(s, { giden, depo, gelenler: gelen, ilerle: (ms) => { an += ms; } });
};
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; }, kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const uc = async (s) => { for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); };
const V = 'QUJD'.repeat(100);

test('bildirim yalnız uygulaması kapalı ya da arka planda olana gider, mesajın kendisini taşımaz', async () => {
  const s = kur(); await uc(s); kotu(await s.i('b', 'bildirimKayit', { jeton: 'http://kotu' })); iyi(await s.i('b', 'bildirimKayit', { jeton: J('b') }));
  iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'gizli söz' })); expect(s.giden.length).toBe(0);
  iyi(await s.i('b', 'arkaplan', { v: true })); iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'gizli söz' })); expect(s.giden.length).toBe(1);
  expect(s.giden[0]).toMatchObject({ to: J('b'), body: 'Murat sana yazdı', data: { tur: 'mesaj', ad: 'Murat' } }); expect(JSON.stringify(s.giden)).not.toContain('gizli');
  iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'x' })); expect(s.giden.length).toBe(1); s.ilerle(61000); s.koptu('b'); iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'x' })); expect(s.giden.length).toBe(2);
});
test('kapatılan tür, çıkış, engel ve başka hesaba geçen cihaz', async () => {
  const s = kur(); await uc(s); iyi(await s.i('b', 'bildirimKayit', { jeton: J('b') })); expect(iyi(await s.i('b', 'bildirimAyar', { tur: 'mesaj', acik: false })).bildirimKapali).toEqual(['mesaj']); kotu(await s.i('b', 'bildirimAyar', { tur: 'yok', acik: true }));
  iyi(await s.i('b', 'arkaplan', { v: true })); iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'x' })); expect(s.giden.length).toBe(0); iyi(await s.i('a', 'arkadasEkle', { ad: 'Bahar' })); expect(s.giden[0].body).toBe('Murat sana arkadaşlık isteği gönderdi');
  iyi(await s.i('c', 'bildirimKayit', { jeton: J('b') })); expect(s.hesaplar.bahar.jeton).toEqual([]); expect(s.hesaplar.cenk.jeton).toEqual([J('b')]);
  s.jetonSil(J('b')); expect(s.hesaplar.cenk.jeton).toEqual([]); iyi(await s.i('c', 'bildirimKayit', { jeton: J('c') })); iyi(await s.i('c', 'cikis', { belirtec: 'x', jeton: J('c') })); expect(s.hesaplar.cenk.jeton).toEqual([]);
});
test('çevrimdışı arkadaş bildirimle davet edilir, bildirimi olmayan edilemez', async () => {
  const s = kur(); await uc(s); iyi(await s.i('b', 'bildirimKayit', { jeton: J('b') })); s.koptu('b'); s.koptu('c');
  const m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); kotu(await s.i('a', 'davet', { ad: 'Cenk' })); expect(iyi(await s.i('a', 'davet', { ad: 'Bahar' }))).toEqual({ bildirim: true });
  expect(s.giden[0]).toMatchObject({ body: 'Murat seni Pişti masasına çağırıyor', data: { tur: 'davet', masa: m.id } });
});
test('sesli mesaj: gider, yalnız iki taraf dinler, iki taraf da silince kayıt silinir', async () => {
  const s = kur(); await uc(s); kotu(await s.i('a', 'sesYolla', { ad: 'Bahar', v: '<x>'.repeat(100), sn: 3 })); kotu(await s.i('a', 'sesYolla', { ad: 'Bahar', v: 'A'.repeat(200001), sn: 3 }));
  iyi(await s.i('a', 'sesYolla', { ad: 'Bahar', v: V, sn: 99 })); const x = iyi(await s.i('b', 'mesajOku', { ad: 'Murat' }))[0]; expect(x).toMatchObject({ m: 'Sesli mesaj, 30 saniye', sn: 30, ben: false });
  expect(iyi(await s.i('b', 'sesAl', { ad: 'Murat', id: x.ses }))).toBe(V); kotu(await s.i('c', 'sesAl', { ad: 'Murat', id: x.ses })); kotu(await s.i('c', 'sesAl', { ad: 'Bahar', id: x.ses }));
  iyi(await s.i('b', 'mesajSil', { ad: 'Murat' })); expect(Object.keys(s.depo).length).toBe(1); iyi(await s.i('a', 'mesajSil', { ad: 'Bahar' })); expect(Object.keys(s.depo).length).toBe(0);
  s.ilerle(20000); iyi(await s.i('a', 'sesYolla', { ad: 'Bahar', v: V, sn: 3 })); iyi(await s.i('a', 'hesapSil', { parola: 'gizli12' })); expect(Object.keys(s.depo).length).toBe(0);
  iyi(await s.i('b', 'kimden', { kimden: 'kimse' })); kotu(await s.i('c', 'sesYolla', { ad: 'Bahar', v: V, sn: 3 }));
});
test('elli mesajı aşan yazışmada düşen ses kaydı silinir', async () => {
  const s = kur(); await uc(s); iyi(await s.i('a', 'sesYolla', { ad: 'Bahar', v: V, sn: 3 })); for (let i = 0; i < 50; i++) { s.ilerle(3000); iyi(await s.i('a', 'mesajYaz', { ad: 'Bahar', m: 'x' })); } expect(Object.keys(s.depo).length).toBe(0);
});
