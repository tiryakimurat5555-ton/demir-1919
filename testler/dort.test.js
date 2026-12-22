// 4.0: ipucu, geri al, günün oyunu, turnuva, yeni oyunların kuralları
import { test, expect } from 'bun:test';
import { SunucuCekirdegi, turnuvaOyunlari } from '../src/cekirdek/sunucu';
import { OYUNLAR, oyunBul } from '../src/oyunlar';
import { dagit } from '../src/oyunlar/mangala';
import { RESIM } from '../src/oyunlar/hafiza';
import { yeniMasa, baslat, botHamlesi, ipucu } from '../src/cekirdek/masa';

const kur = () => {
  const isler = []; let n = 0, an = 1e9;
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => (++n * 7919 + 4096).toString(16).padStart(8, '0') + 'abcdef0123456789', simdi: () => an, sonra: (f, ms) => isler.push({ f, ms }), iptal: (i) => { if (i) isler[i - 1] = null; } });
  s.i = s.istek.bind(s); s.ilerle = (ms) => { an += ms; };
  s.botlar = () => { let t = 0; while (t++ < 500) { const j = isler.findIndex((x) => x); if (j < 0) return; const x = isler[j]; isler[j] = null; x.f(); } };
  return s;
};
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const gir = async (s) => iyi(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12' }));
const bitir = (s, m, kim) => { s.iptal(s.saat[m.id]); m.durum = 'bitti'; m.sonuc = { berabere: kim < 0, siralama: m.koltuklar.map((_, k) => ({ k, yer: kim < 0 || k === kim ? 1 : 2, puan: 0 })) }; s.hamleSonrasi(m); };

test('ipucu her oyunda her sırada okunur bir hamle verir', () => {
  for (const o of OYUNLAR.filter((x) => !x.ipucuYok)) for (let p = 0; p < 3; p++) {
    const n = Math.max(o.enAz, 2), m = yeniMasa({ id: 'x', oyun: o.id, kuran: 'A', ayar: {} });
    m.koltuklar = Array.from({ length: o.sayilar && !o.sayilar.includes(n) ? o.sayilar[0] : n }, (_, i) => ({ ad: 'B' + i, bot: true, zorluk: 1 }));
    expect(baslat(m)).toBeFalsy();
    for (let i = 0; i < 40 && m.durum === 'oynaniyor'; i++) {
      const once = JSON.stringify(m), y = ipucu(m, m.d.sira);
      if (!y || /undefined|null|NaN|\[object/.test(y)) throw new Error(`${o.id} ${i}: ${y}`);
      expect(JSON.stringify(m)).toBe(once); botHamlesi(m);
    }
  }
}, 120000);

test('geri al: hamleden önceki konuma döner, turnuvada ve bitince yok', async () => {
  for (const oyun of ['mangala', 'dama', 'satranc', 'dorttas']) {
    const s = kur(); await gir(s); iyi(await s.i('a', 'masaKur', { oyun })); iyi(await s.i('a', 'baslat', { doldur: true })); s.botlar();
    const m = s.masasi('murat'); expect(s.masaGoster(m, 'murat').geriVar).toBe(false); kotu(await s.i('a', 'geriAl'));
    const once = JSON.stringify(m.d), h = oyunBul(oyun).hamleler(m.d, 0, { d: m.d, m, ayar: m.ayar })[0];
    iyi(await s.i('a', 'hamle', { h })); expect(JSON.stringify(m.d)).not.toBe(once); s.botlar();
    iyi(await s.i('a', 'geriAl')); expect(JSON.stringify(m.d)).toBe(once); expect(s.masaGoster(m, 'murat').geriVar).toBe(false);
    expect(iyi(await s.i('a', 'ipucu')).length).toBeGreaterThan(2);
  }
});

test('günün oyunu: günde bir kez 50 puan, art arda günler sayılır', async () => {
  const s = kur(); await gir(s); const oyna = async (kim) => { const g = iyi(await s.i('a', 'gunluk')); iyi(await s.i('a', 'masaKur', { oyun: g.oyun })); iyi(await s.i('a', 'baslat', { doldur: true })); const p = s.hesaplar.murat.puan, m = s.masasi('murat'); if (m.durum !== 'bitti') bitir(s, m, kim); const f = s.hesaplar.murat.puan - p; iyi(await s.i('a', 'ayril')); return f; };
  expect(await oyna(1)).toBe(10); expect(iyi(await s.i('a', 'gunluk'))).toMatchObject({ tamam: false, seri: 0 });
  expect(await oyna(0)).toBe(80); expect(await oyna(0)).toBe(30);
  s.ilerle(86400000); expect(iyi(await s.i('a', 'gunluk'))).toMatchObject({ tamam: false, seri: 1 }); expect(await oyna(0)).toBe(80);
  expect(iyi(await s.i('a', 'gunluk'))).toMatchObject({ tamam: true, seri: 2 });
  s.ilerle(2 * 86400000); expect(iyi(await s.i('a', 'gunluk')).seri).toBe(0);
});

test('turnuva: üç tur, şampiyonluk, eleme, ayrılınca eleme', async () => {
  for (const o of turnuvaOyunlari()) { const s = kur(); await gir(s); iyi(await s.i('a', 'turnuvaKur', { oyun: o.id })); expect(iyi(await s.i('a', 'turnuvaMac')).koltuklar.length).toBe(2); }
  const s = kur(); await gir(s); const t = async () => iyi(await s.i('a', 'turnuva'));
  expect(await t()).toBe(null); iyi(await s.i('a', 'turnuvaKur', { oyun: 'dama' })); expect(new Set((await t()).rakipler).size).toBe(3);
  for (let i = 0; i < 3; i++) {
    const g = iyi(await s.i('a', 'turnuvaMac')); expect(g.turnuva.tur).toBe(i); expect(g.ipucuVar).toBe(false); kotu(await s.i('a', 'masaKaydet'));
    if (i === 1) { bitir(s, s.masasi('murat'), -1); expect((await t()).durum).toBe('suruyor'); iyi(await s.i('a', 'baslat')); }
    bitir(s, s.masasi('murat'), 0); kotu(await s.i('a', 'baslat'));
  }
  expect(await t()).toMatchObject({ durum: 'sampiyon', kupa: 1 }); kotu(await s.i('a', 'turnuvaMac'));
  iyi(await s.i('a', 'ayril')); iyi(await s.i('a', 'turnuvaKur', { oyun: 'tkm' })); iyi(await s.i('a', 'turnuvaMac')); iyi(await s.i('a', 'ayril')); expect((await t()).durum).toBe('elendi');
});

test('Mangala: dağıtma, çift alma, boş kuyu, tekrar, bitiş', () => {
  const b = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0];
  expect(dagit(b, 0, 3)).toMatchObject({ tekrar: true, t: [4, 4, 4, 1, 5, 5, 1, 4, 4, 4, 4, 4, 4, 0] });
  expect(dagit([0, 0, 0, 0, 0, 2, 0, 3, 1, 1, 1, 1, 1, 0], 0, 5).tekrar).toBe(true);
  expect(dagit([1, 0, 0, 0, 0, 3, 0, 3, 1, 1, 1, 1, 1, 0], 0, 5)).toMatchObject({ aldi: 4, tur: 'cift' });
  expect(dagit([1, 0, 0, 0, 0, 3, 0, 3, 1, 1, 1, 5, 1, 0], 0, 0)).toMatchObject({ aldi: 6, tur: 'bos' });
  const s = dagit([0, 0, 0, 0, 0, 1, 21, 3, 1, 1, 1, 1, 1, 18], 0, 5); expect(s.bitti).toBe(true); expect(s.t[6]).toBe(30); expect(s.t[13]).toBe(18);
  let r = 7; for (let i = 0; i < 500; i++) { let t = b, k = 0; for (let j = 0; j < 200; j++) { const l = [0, 1, 2, 3, 4, 5].filter((x) => t[x + k * 7]); r = (r * 16807) % 2147483647; const y = dagit(t, k, l[r % l.length]); expect(y.t.reduce((a, c) => a + c)).toBe(48); expect(Math.min(...y.t)).toBeGreaterThanOrEqual(0); if (y.bitti) break; t = y.t; if (!y.tekrar) k = 1 - k; } }
});

test('Hafıza: kapalı kartın resmi ekrana sızmaz', async () => {
  const s = kur(); await gir(s); iyi(await s.i('a', 'masaKur', { oyun: 'hafiza' })); iyi(await s.i('a', 'baslat', { doldur: true }));
  const g = JSON.stringify(s.masaGoster(s.masasi('murat'), 'murat')); for (const r of RESIM) expect(g.includes(r)).toBe(false);
});
test('Taş Kâğıt Makas: rakibin seçimi önceden sızmaz', async () => {
  const s = kur(); await gir(s); iyi(await s.i('a', 'masaKur', { oyun: 'tkm' })); iyi(await s.i('a', 'baslat', { doldur: true })); const m = s.masasi('murat');
  m.d.sira = 0; m.d.sec = [-1, 2]; const x = JSON.stringify(s.masaGoster(m, 'murat').bolgeler); m.d.sec = [-1, 0]; expect(JSON.stringify(s.masaGoster(m, 'murat').bolgeler)).toBe(x);
});
