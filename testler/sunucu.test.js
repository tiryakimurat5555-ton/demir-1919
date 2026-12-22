import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { banaGore } from '../src/cekirdek/masa';

function kur(durum) {
  let n = 1; const is = []; const gelen = {}; let son = null; let saat = 0;
  const c = new SunucuCekirdegi({
    durum, ozet: async (p, t) => t + '|' + [...p].reverse().join(''), kaydet: (d) => { son = JSON.stringify(d); },
    gonder: (o, t, v) => { (gelen[o] = gelen[o] || []).push([t, v]); }, rasgeleMetin: () => ((n = (n * 48271) % 2147483647).toString(16).padStart(8, '0') + 'aa'),
    simdi: () => saat, sonra: (f, ms) => { is.push([f, ms]); return is.length; }, iptal: (i) => { if (i) is[i - 1] = null; },
  });
  return { c, gelen, is, kayit: () => JSON.parse(son), i: async (o, a, v) => c.istek(o, a, v), don: () => { const f = is.map((x, i) => [x, i]).filter((x) => x[0]); if (!f.length) return false; const [x, i] = f[f.length - 1]; is[i] = null; x[0](); return true; } };
}
const iyi = (y) => { expect(y.hata).toBeUndefined(); expect(y.tamam).toBe(true); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };

test('hesap', async () => {
  const s = kur();
  expect(kotu(await s.i('a', 'masalar'))).toContain('giriş');
  kotu(await s.i('a', 'kayit', { ad: 'ab', parola: 'gizli12' }));
  kotu(await s.i('a', 'kayit', { ad: 'Murat', parola: '123' }));
  const m = iyi(await s.i('a', 'kayit', { ad: 'Işık_Murat', parola: 'gizli12' }));
  expect(m.profil.ad).toBe('Işık_Murat');
  kotu(await s.i('b', 'kayit', { ad: 'IŞIK_murat', parola: 'gizli12' }));
  kotu(await s.i('b', 'giris', { ad: 'ışık_murat', parola: 'yanlış' }));
  iyi(await s.i('b', 'giris', { ad: 'IŞIK_MURAT', parola: 'gizli12' }));
  expect(s.gelen.a.some((x) => x[0] === 'cikarildin')).toBe(true);
  iyi(await s.i('c', 'surdur', { belirtec: m.belirtec }));
  iyi(await s.i('c', 'parola', { eski: 'gizli12', yeni: 'yeni123' }));
  kotu(await s.i('d', 'giris', { ad: 'Işık_Murat', parola: 'gizli12' }));
  expect(JSON.stringify(s.kayit())).not.toContain('yeni123');
  kotu(await s.i('c', 'hesapSil', { parola: 'x' }));
  iyi(await s.i('c', 'hesapSil', { parola: 'yeni123' }));
  kotu(await s.i('c', 'giris', { ad: 'Işık_Murat', parola: 'yeni123' }));
});
test('iki gerçek oyuncu aynı masada; gizli kartlar sızmaz', async () => {
  const s = kur();
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  const m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti', ayar: { hedef: '0' }, acik: true }));
  expect(m.durum).toBe('bekliyor');
  expect(iyi(await s.i('b', 'masalar')).length).toBe(1);
  iyi(await s.i('b', 'katil', { id: m.id }));
  kotu(await s.i('b', 'baslat'));
  iyi(await s.i('a', 'botEkle', { zorluk: 2 }));
  iyi(await s.i('a', 'kaldir', { k: 2 }));
  iyi(await s.i('b', 'sohbet', { m: 'Merhaba' }));
  iyi(await s.i('a', 'baslat'));
  kotu(await s.i('c', 'katil', { id: m.id }));
  let t = 0;
  for (;;) {
    const ga = iyi(await s.i('a', 'masam')), gb = iyi(await s.i('b', 'masam'));
    if (ga.durum === 'bitti') break;
    const elA = ga.g.bolgeler[1].ogeler, elB = gb.g.bolgeler[1].ogeler;
    expect(elA.some((x) => elB.some((y) => y.id === x.id))).toBe(false);
    const [o, g, el] = ga.sira === ga.ben ? ['a', ga, elA] : ['b', gb, elB];
    kotu(await s.i(o === 'a' ? 'b' : 'a', 'hamle', { h: el[0].h }));
    iyi(await s.i(o, 'hamle', { h: el[0].h, no: g.hamleNo }));
    if (++t > 100) throw new Error('bitmedi');
  }
  const p = iyi(await s.i('a', 'ben'));
  expect(p.istat.pisti.o).toBe(1);
  expect(p.puan).toBeGreaterThan(0);
  iyi(await s.i('a', 'baslat')); // yeniden oyna
  iyi(await s.i('a', 'ayril')); // kuran ayrılınca bilgisayar yerine oynar
  const gb = iyi(await s.i('b', 'masam'));
  expect(gb.koltuklar[0].ayrildi).toBe(true); expect(gb.kurucu).toBe(true);
  iyi(await s.i('b', 'ayril'));
  expect(Object.keys(s.c.masalar).length).toBe(0);
});
test('arkadaş, davet, engel', async () => {
  const s = kur();
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  kotu(await s.i('a', 'arkadasEkle', { ad: 'yok' }));
  iyi(await s.i('a', 'arkadasEkle', { ad: 'bahar' }));
  expect(iyi(await s.i('a', 'arkadaslar')).arkadas[0].cevrimici).toBe(true);
  iyi(await s.i('a', 'masaKur', { oyun: 'tavla' }));
  iyi(await s.i('a', 'davet', { ad: 'Bahar' }));
  expect(s.gelen.b.find((x) => x[0] === 'davet')[1].kimden).toBe('Murat');
  iyi(await s.i('b', 'engelle', { ad: 'Murat' }));
  expect(iyi(await s.i('b', 'masalar')).length).toBe(0);
  kotu(await s.i('a', 'davet', { ad: 'Bahar' }));
});
test('botlar, süre dolması ve kayıttan dönüş', async () => {
  const s = kur();
  iyi(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12' }));
  const g = iyi(await s.i('a', 'masaKur', { oyun: 'domino', bot: 2, zorluk: 1, sure: 30, ayar: { hedef: '1' } }));
  expect(g.durum).toBe('oynaniyor');
  for (let i = 0; i < 12 && s.c.masasi('murat').durum === 'oynaniyor'; i++) expect(s.don()).toBe(true);
  const s2 = kur(s.kayit());
  s2.c.uyan();
  iyi(await s2.i('x', 'surdur', { belirtec: Object.keys(s.kayit().belirtecler)[0] }));
  while (iyi(await s2.i('x', 'masam')).durum === 'oynaniyor') expect(s2.don()).toBe(true);
  expect(iyi(await s2.i('x', 'ben')).istat.domino.o).toBe(1);
});

test('seçenekler, kaydetme, kaldığı yerden sürdürme ve geri dönme', async () => {
  const s = kur();
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  const m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' }));
  iyi(await s.i('b', 'katil', { id: m.id }));
  kotu(await s.i('b', 'ayarDegis', { ayar: { hedef: '0' } }));
  iyi(await s.i('a', 'ayarDegis', { ayar: { hedef: '0', sacma: 1 }, sure: 60, acik: false }));
  expect(iyi(await s.i('b', 'masam')).ayar.hedef).toBe('0');
  expect(iyi(await s.i('b', 'masalar')).length).toBe(0);
  iyi(await s.i('a', 'baslat'));
  kotu(await s.i('a', 'ayarDegis', { ayar: { hedef: '51' } }));
  iyi(await s.i('a', 'ayarDegis', { hiz: 'hizli' }));
  for (let i = 0; i < 5; i++) { const g = iyi(await s.i('a', 'masam')); const o = g.sira === g.ben ? 'a' : 'b'; const w = iyi(await s.i(o, 'masam')); iyi(await s.i(o, 'hamle', { h: w.g.bolgeler[1].ogeler[0].h })); }
  const once = JSON.stringify(iyi(await s.i('a', 'masam')).g);
  kotu(await s.i('b', 'masaKaydet'));
  expect(iyi(await s.i('a', 'masaKaydet')).suruyor).toBe(true);
  expect(iyi(await s.i('a', 'masam'))).toBe(null); expect(s.gelen.b.some((x) => x[0] === 'cikarildin_masa')).toBe(true);
  const [k] = iyi(await s.i('a', 'kayitlar')); expect(k.adlar).toEqual(['Bahar']); expect(JSON.stringify(k)).not.toContain('eller');
  const y = iyi(await s.i('a', 'kayitAc', { id: k.id }));
  expect(JSON.stringify(y.g)).toBe(once); expect(y.koltuklar[1].ayrildi).toBe(true); expect(iyi(await s.i('a', 'kayitlar')).length).toBe(0);
  const l = iyi(await s.i('b', 'masalar')); expect(l[0].yerin).toBe(true);
  expect(iyi(await s.i('b', 'katil', { id: l[0].id })).koltuklar[1].ayrildi).toBe(false);
  iyi(await s.i('a', 'ayril')); iyi(await s.i('b', 'ayril'));
  iyi(await s.i('a', 'masaKur', { oyun: 'batak', ayar: { eller: '3' } })); iyi(await s.i('a', 'botEkle', { zorluk: 2 })); iyi(await s.i('a', 'masaKaydet'));
  iyi(await s.i('a', 'baslat', { doldur: true, zorluk: 0 })); expect(iyi(await s.i('a', 'masam')).koltuklar.length).toBe(4);
  iyi(await s.i('a', 'ayril')); const h = iyi(await s.i('a', 'kayitlar'))[0]; expect(h.durum).toBe('bekliyor');
  const z = iyi(await s.i('a', 'kayitAc', { id: h.id })); expect(z.koltuklar.length).toBe(2); expect(z.ayar.eller).toBe('3'); expect(iyi(await s.i('a', 'kayitlar')).length).toBe(1);
  iyi(await s.i('a', 'kayitSil', { id: h.id })); expect(iyi(await s.i('a', 'kayitlar')).length).toBe(0);
});

test('kişi sayısı, bilgisayar gücü ve metnin kişiye göre düzelmesi', async () => {
  const s = kur(); for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  const m = iyi(await s.i('a', 'masaKur', { oyun: 'renk', kisi: 4, zorluk: 0 })); expect(m.durum).toBe('bekliyor'); expect(m.koltuklar.length).toBe(4);
  iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'kisi', { n: 3 })); let g = iyi(await s.i('a', 'masam')); expect(g.koltuklar.map((k) => !!k.bot)).toEqual([false, true, false]);
  kotu(await s.i('b', 'kisi', { n: 5 })); kotu(await s.i('a', 'kisi', { n: 9 })); iyi(await s.i('a', 'kisi', { n: 2 })); expect(kotu(await s.i('b', 'baslat'))).toContain('kuran');
  iyi(await s.i('a', 'kisi', { n: 5, zorluk: 1 })); iyi(await s.i('a', 'ayarDegis', { zorluk: 2 })); g = iyi(await s.i('a', 'masam')); expect(g.koltuklar.filter((k) => k.bot).every((k) => k.zorluk === 2)).toBe(true);
  expect(banaGore('Yaman Murat oyuncusundan kart çekti.', 'Murat')).toBe('Yaman senden kart çekti.'); expect(banaGore('Murat beyaz taşlarla başlıyor.', 'Murat')).toBe('Sen beyaz taşlarla başlıyorsun.');
  expect(banaGore('2. el. Okey Mavi 5. Murat başlıyor.', 'Murat')).toBe('2. el. Okey Mavi 5. Sen başlıyorsun.'); expect(banaGore('Muratcan Murat_1 Murat oyuncusuna Kaza attı.', 'Murat')).toBe('Muratcan Murat_1 sana Kaza attı.');
});
