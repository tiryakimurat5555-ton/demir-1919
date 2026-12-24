// 9.3: bağlantısı kopan oyuncu
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';

const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const PAROLA = 'gizli12';
// Sahte saat: git(sn) zamanı ilerletir, vakti gelen işleri sırayla çalıştırır
const kur = async (durum, an0 = 1e6) => {
  let n = an0 % 9973, an = an0, is = [], no = 0, kayit = null; const gelen = {};
  const s = new SunucuCekirdegi({ durum, kopmaBekle: 45, ozet: async (p, t) => p + t, kaydet: (d) => { kayit = JSON.stringify(d); }, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(6, '0'), simdi: () => an, sonra: (f, ms) => { is.push({ f, t: an + ms, no: ++no }); return no; }, iptal: (i) => { is = is.filter((x) => x.no !== i); } });
  s.i = s.istek.bind(s); s.gelen = gelen; s.kayit = () => JSON.parse(kayit); s.an = () => an;
  s.git = (sn) => { const son = an + sn * 1000; for (let i = 0; i < 5000; i++) { is.sort((a, b) => a.t - b.t); if (!is.length || is[0].t > son) break; const x = is.shift(); an = Math.max(an, x.t); x.f(); } an = son; };
  if (!durum) for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: PAROLA }));
  return s;
};
const gir = async (s, o, ad) => iyi(await s.i(o, 'giris', { ad, parola: PAROLA }));
const liste = async (s, o) => iyi(await s.i(o, 'masalar')).length;
const son = (s, o, t) => (s.gelen[o] || []).filter((x) => x[0] === t).map((x) => x[1]).pop();
const soz = (m, x) => m.olaylar.filter((q) => (q.m || '').includes(x)).length;
const oyun = async () => { const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'pisti' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); return [s, s.masalar[m.id]]; };

test('bekleyen masa: listeden hemen kalkar, 10 dakikada kapanır, önce dönerse durur', async () => {
  const s = await kur(); iyi(await s.i('a', 'masaKur', { oyun: 'okey' })); iyi(await s.i('a', 'botEkle')); expect(await liste(s, 'b')).toBe(1);
  s.koptu('a'); expect(await liste(s, 'b')).toBe(0); s.git(590); await gir(s, 'a', 'Ahmet'); expect(await liste(s, 'b')).toBe(1); s.git(3600); expect(iyi(await s.i('a', 'masam')).koltuklar.length).toBe(2);
  s.koptu('a'); s.git(599); expect(Object.keys(s.masalar).length).toBe(1); s.git(2); expect(Object.keys(s.masalar).length).toBe(0); await gir(s, 'a', 'Ahmet'); expect(iyi(await s.i('a', 'masam'))).toBe(null);
});
test('bekleyen masada öteki bağlıysa masa ona geçer', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'okey' })); iyi(await s.i('b', 'katil', { id: m.id })); s.koptu('a'); expect(await liste(s, 'c')).toBe(1);
  expect(iyi(await s.i('b', 'masam')).koltuklar[0].kopuk).toBe(true); s.git(601); const g = iyi(await s.i('b', 'masam')); expect(g.kurucu).toBe(true); expect(g.koltuklar.map((k) => k.ad)).toEqual(['Bahar']);
});
test('oyunda 45 saniye sonra bot geçer, dönünce bot gider', async () => {
  const [s, m] = await oyun(); m.d.sira = 0; s.koptu('a'); s.git(44); expect(m.koltuklar[0].vekil).toBe(undefined); expect(m.d.sira).toBe(0); s.git(6);
  expect(m.koltuklar[0].vekil).toBe(true); expect(m.d.sira).toBe(1); expect(soz(m, 'yerine bot oynuyor')).toBe(1);
  // Sonraki sıralarda yeniden 45 saniye beklenmez
  const g = iyi(await s.i('b', 'masam')), h = g.g.bolgeler.find((b) => b.el).ogeler[0].h; iyi(await s.i('b', 'hamle', { h })); expect(m.d.sira).toBe(0); s.git(5); expect(m.d.sira).toBe(1); expect(soz(m, 'yerine bot oynuyor')).toBe(1);
  await gir(s, 'a', 'Ahmet'); expect(m.koltuklar[0]).toMatchObject({ ad: 'Ahmet', h: 'ahmet' }); expect(m.koltuklar[0].vekil).toBe(undefined); expect(soz(m, 'geri döndü')).toBe(1); expect(iyi(await s.i('a', 'masam')).ben).toBe(0);
  m.d.sira = 0; s.zamanla(m); s.git(300); expect(m.d.sira).toBe(0); expect(m.koltuklar.length).toBe(2);
});
test('kısa kopmada bot gelmez', async () => { const [s, m] = await oyun(); s.koptu('b'); s.git(30); await gir(s, 'b', 'Bahar'); s.git(600); expect(soz(m, 'bot')).toBe(0); });
test('herkes koparsa oyun bekler, 10 dakikada kayda taşınır; sunucu yeniden başlasa da süre işler', async () => {
  let [s, m] = await oyun(); const h = m.hamleNo; s.koptu('a'); s.koptu('b'); s.git(500); expect(m.hamleNo).toBe(h); expect(m.durum).toBe('oynaniyor'); await gir(s, 'a', 'Ahmet'); s.git(5); expect(soz(m, 'Bahar geri dönmedi')).toBe(1);
  s.koptu('a'); s.git(100); const s2 = await kur(s.kayit(), s.an()); s2.uyan(); s2.git(499); expect(Object.keys(s2.masalar).length).toBe(1); s2.git(2); expect(Object.keys(s2.masalar).length).toBe(0);
  await gir(s2, 'b', 'Bahar'); s2.git(2); expect(son(s2, 'b', 'duyuru')).toContain('Kayıtlı masalar'); const k = iyi(await s2.i('b', 'kayitlar')); expect(k.length).toBe(1); expect(k[0].ortak).toEqual(['Ahmet']);
  await gir(s2, 'a', 'Ahmet'); iyi(await s2.i('a', 'kayitAc', { id: k[0].id })); iyi(await s2.i('b', 'kayitCevap', { id: son(s2, 'b', 'kayitCagri').id, cevap: 'katil' })); expect(iyi(await s2.i('b', 'masam')).durum).toBe('oynaniyor');
});
test('oyun bitince dönmeyen kalkar', async () => {
  const [s, m] = await oyun(); s.koptu('a'); s.git(60); m.durum = 'bitti'; m.sonuc = { berabere: false, siralama: [{ k: 0, yer: 1, p: 1 }, { k: 1, yer: 2, p: 0 }] }; s.hamleSonrasi(m); s.git(600);
  expect(iyi(await s.i('b', 'masam')).kurucu).toBe(true); expect(m.koltuklar[0].ayrildi).toBe(true);
});
