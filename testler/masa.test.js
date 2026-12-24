// 9.0: masa kurma, botlar, gizli masa, atma, yer değiştirme, ortak kayıtlı masa
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { OYUNLAR } from '../src/oyunlar';

const kur = async () => {
  const gelen = {}, isler = []; let n = 0, an = 1e6;
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => ((n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++an) + 'abcdef'), simdi: () => an, sonra: (f, ms) => isler.push({ f, ms }), iptal: (i) => { if (i) isler[i - 1] = null; } });
  s.i = s.istek.bind(s); s.gelen = gelen; s.isler = isler; s.ilerle = () => { an += 60000; };
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  return s;
};
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const son = (s, o, t) => (s.gelen[o] || []).filter((x) => x[0] === t).map((x) => x[1]).pop();
const masa = async (s, o) => iyi(await s.i(o, 'masam'));

test('masa boş kurulur, listeye düşer, oyuncu yetmeden başlamaz; botun gücü rastgele ve gizli', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'okey' }));
  expect(m.koltuklar.length).toBe(1); expect(iyi(await s.i('b', 'masalar'))[0].id).toBe(m.id); expect(iyi(await s.i('a', 'masalar'))[0].id).toBe(m.id);
  for (let i = 0; i < 3; i++) { kotu(await s.i('a', 'baslat')); iyi(await s.i('a', 'botEkle', { zorluk: 2 })); }
  expect(kotu(await s.i('a', 'botEkle'))).toContain('dolu'); expect(JSON.stringify(await masa(s, 'a'))).not.toContain('zorluk');
  const g = new Set(); for (let i = 0; i < 40; i++) { iyi(await s.i('a', 'kaldir', { k: 3 })); iyi(await s.i('a', 'botEkle')); g.add(s.masasi('murat').koltuklar[3].zorluk); } expect(g.size).toBe(3);
  iyi(await s.i('a', 'baslat')); kotu(await s.i('a', 'botEkle')); kotu(await s.i('b', 'botEkle'));
});
test('gizli masa listede görünmez, numarayla girilir', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); iyi(await s.i('a', 'ayarDegis', { acik: false }));
  expect(iyi(await s.i('b', 'masalar'))).toEqual([]); kotu(await s.i('b', 'izle', { id: m.id })); expect(iyi(await s.i('a', 'masalar')).length).toBe(1);
  expect(iyi(await s.i('b', 'katil', { id: m.id })).izleyici).toBe(undefined); iyi(await s.i('a', 'baslat')); iyi(await s.i('a', 'ayarDegis', { acik: true })); expect(iyi(await s.i('c', 'masalar')).length).toBe(1);
});
test('oyuncuları çevrimdışı olan masa listelenmez', async () => {
  const s = await kur(); iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); expect(iyi(await s.i('b', 'masalar')).length).toBe(1); s.koptu('a'); expect(iyi(await s.i('b', 'masalar'))).toEqual([]);
});
test('oyun sürerken gelen oyuncu izler, botun yerine geçer; atılanın yerine bot oturur', async () => {
  for (const o of OYUNLAR.filter((x) => x.enCok > 1)) {
    const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: o.id })); iyi(await s.i('a', 'baslat', { doldur: true }));
    expect(iyi(await s.i('b', 'katil', { id: m.id })).izleyici).toBe(true); kotu(await s.i('a', 'yerDegis', { k: 0, ad: 'Bahar' })); kotu(await s.i('b', 'yerDegis', { k: 1, ad: 'Bahar' })); kotu(await s.i('a', 'yerDegis', { k: 0, k2: 1 }));
    iyi(await s.i('a', 'yerDegis', { k: 1, ad: 'Bahar' })); const b = await masa(s, 'b'); expect(b.ben).toBe(1); expect(b.izleyici).toBe(undefined); expect(b.koltuklar[1]).toMatchObject({ ad: 'Bahar', bot: false }); expect(b.izleyen).toEqual([]);
    kotu(await s.i('b', 'kaldir', { k: 0 })); kotu(await s.i('a', 'kaldir', { k: 0 })); iyi(await s.i('a', 'kaldir', { k: 1 }));
    const a = await masa(s, 'a'); expect(a.durum).toBe('oynaniyor'); expect(a.koltuklar[1].bot).toBe(true); expect(await masa(s, 'b')).toBe(null); expect(son(s, 'b', 'cikarildin_masa')).toBeTruthy();
    kotu(await s.i('b', 'katil', { id: m.id })); expect(iyi(await s.i('b', 'masalar'))).toEqual([]);
    for (let i = 0; i < 30; i++) { const j = s.isler.findIndex((x) => x); if (j < 0) break; const x = s.isler[j]; s.isler[j] = null; x.f(); } expect(s.masasi('murat').botHatasi).toBe(undefined);
    s.ilerle(); iyi(await s.i('a', 'davet', { ad: 'Bahar' })); expect(iyi(await s.i('b', 'katil', { id: m.id })).izleyici).toBe(true);
  }
});
test('dolu masaya gelen izler; beklerken yer değişir; biten oyundan kalkan sonucu bozmaz', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'tavla' })); iyi(await s.i('a', 'botEkle'));
  expect(iyi(await s.i('b', 'katil', { id: m.id })).izleyici).toBe(true); iyi(await s.i('a', 'yerDegis', { k: 1, ad: 'bahar' })); iyi(await s.i('a', 'yerDegis', { k: 0, k2: 1 }));
  expect((await masa(s, 'a')).ben).toBe(1); iyi(await s.i('a', 'baslat'));
  const x = s.masasi('murat'); x.durum = 'bitti'; x.sonuc = { berabere: false, siralama: [{ k: 0, yer: 1, p: 1 }, { k: 1, yer: 2, p: 0 }] }; s.hamleSonrasi(x);
  iyi(await s.i('b', 'ayril')); expect((await masa(s, 'a')).koltuklar.length).toBe(2); iyi(await s.i('a', 'baslat')); expect(await masa(s, 'a')).toMatchObject({ durum: 'bekliyor', sonuc: null }); iyi(await s.i('a', 'botEkle')); iyi(await s.i('a', 'baslat'));
});
const kayitli = async () => { const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); iyi(await s.i('a', 'masaKaydet')); return [s, iyi(await s.i('a', 'kayitlar'))[0].id]; };
test('ortak kayıt iki listede görünür; öteki müsait değilse açılmaz', async () => {
  const [s, id] = await kayitli(); expect(iyi(await s.i('b', 'kayitlar'))[0]).toMatchObject({ id, ortak: ['Murat'] }); expect(iyi(await s.i('c', 'kayitlar'))).toEqual([]); kotu(await s.i('c', 'kayitAc', { id })); kotu(await s.i('c', 'kayitSil', { id }));
  const m = iyi(await s.i('c', 'masaKur', { oyun: 'tavla' })); iyi(await s.i('c', 'botEkle')); iyi(await s.i('b', 'katil', { id: m.id })); expect(kotu(await s.i('a', 'kayitAc', { id }))).toContain('izliyor'); iyi(await s.i('b', 'izleBirak'));
  iyi(await s.i('b', 'masaKur', { oyun: 'tavla' })); expect(kotu(await s.i('a', 'kayitAc', { id }))).toContain('başka bir masada'); iyi(await s.i('b', 'ayril')); s.koptu('b'); expect(kotu(await s.i('a', 'kayitAc', { id }))).toContain('çevrimiçi değil');
});
test('çağrı: katıl, şimdi değil, ayrıl, cevapsız, kopan', async () => {
  let [s, id] = await kayitli(); const sor = async (o = 'a', k = 'b') => { s.ilerle(); expect(iyi(await s.i(o, 'kayitAc', { id })).cagri).toBeTruthy(); return son(s, k, 'kayitCagri'); };
  let c = await sor(); expect(c).toMatchObject({ kimden: 'Murat', oyun: 'pisti' }); kotu(await s.i('a', 'kayitAc', { id })); kotu(await s.i('c', 'kayitCevap', { id: c.id, cevap: 'katil' }));
  iyi(await s.i('b', 'kayitCevap', { id: c.id, cevap: 'simdiDegil' })); expect(son(s, 'a', 'duyuru')).toContain('şimdi oynayamıyor'); expect(await masa(s, 'a')).toBe(null);
  c = await sor(); s.isler.filter(Boolean).pop().f(); expect(son(s, 'a', 'duyuru')).toContain('cevap vermedi'); expect(son(s, 'b', 'kayitCagriKapan')).toBe(c.id); kotu(await s.i('b', 'kayitCevap', { id: c.id, cevap: 'katil' }));
  c = await sor(); iyi(await s.i('a', 'masaKur', { oyun: 'tavla' })); iyi(await s.i('b', 'kayitCevap', { id: c.id, cevap: 'katil' })); expect(await masa(s, 'b')).toBe(null); iyi(await s.i('a', 'ayril')); expect(iyi(await s.i('a', 'kayitlar')).length).toBe(1);
  c = await sor(); s.koptu('b'); expect(son(s, 'a', 'duyuru')).toContain('çevrimdışı'); iyi(await s.i('b', 'giris', { ad: 'Bahar', parola: 'gizli12' }));
  c = await sor('b', 'a'); iyi(await s.i('a', 'kayitCevap', { id: c.id, cevap: 'katil' })); expect(son(s, 'a', 'masayaGit').ben).toBe(0); expect(son(s, 'b', 'masayaGit').ben).toBe(1); expect((await masa(s, 'a')).kurucu).toBe(true); expect(iyi(await s.i('b', 'kayitlar'))).toEqual([]);
  [s, id] = await kayitli(); c = await sor(); iyi(await s.i('b', 'kayitCevap', { id: c.id, cevap: 'ayril' })); expect(son(s, 'a', 'duyuru')).toContain('kayıtlı masa silindi'); expect(iyi(await s.i('a', 'kayitlar'))).toEqual([]); expect(Object.keys(s.cagrilar)).toEqual([]);
});
