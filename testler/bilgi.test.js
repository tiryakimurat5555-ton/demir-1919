// Bilgi Yarışması: soru bütünlüğü, şıkların her seferinde karışması, aynı masada soru yinelenmemesi, çeviri
import { test, expect } from 'bun:test';
import { SORULAR } from '../src/veri/sorular';
import { yeniMasa, baslat, botHamlesi } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { motorKur } from '../src/dil/motor';
import { DILLER } from '../src/dil/diller';
import { ANAHTAR, YUKLEM } from '../src/dil/veri/anahtar';
const kur = (tohum, ayar = {}) => { const m = yeniMasa({ id: 'x', oyun: 'bilgi', kuran: 'A', tohum, ayar }); m.koltuklar = [{ ad: 'A', bot: true, zorluk: 1 }, { ad: 'B', bot: true, zorluk: 1 }]; expect(baslat(m)).toBe(''); return m; };
const oyna = (m, f) => { let i = 0; while (m.durum === 'oynaniyor' && i++ < 500) { f && f(); botHamlesi(m); expect(m.botHatasi).toBeUndefined(); } expect(m.durum).toBe('bitti'); };
test('her sorunun konusu, dört ayrı şıkkı var; soru yinelenmez', () => { expect(SORULAR.length).toBeGreaterThan(570); const K = oyunBul('bilgi').ayarlar.find((a) => a.id === 'konu').secenekler.map((x) => x[0]); for (const s of SORULAR) { expect(s.length).toBe(6); expect(K).toContain(s[0]); expect(s[1].endsWith('?')).toBe(true); expect(new Set(s.slice(2)).size).toBe(4); } expect(new Set(SORULAR.map((s) => s[1])).size).toBe(SORULAR.length); });
test('aynı sorunun doğru şıkkı her seferinde başka yerde: dört harf de eşit sıklıkta', () => { const yer = {}, top = [0, 0, 0, 0]; for (let t = 1; t < 700; t++) { const m = kur(t * 7919, { soru: '20', konu: 'Erişilebilirlik' }); let son = -1; oyna(m, () => { if (m.d.no === son) return; son = m.d.no; const y = m.d.sik.indexOf(2), q = m.d.liste[son]; top[y]++; (yer[q] = yer[q] || [0, 0, 0, 0])[y]++; }); } const n = top.reduce((a, b) => a + b); top.forEach((x) => expect(Math.abs(x / n - 0.25)).toBeLessThan(0.02)); Object.values(yer).forEach((v) => { const c = v.reduce((a, b) => a + b); v.forEach((x) => { expect(x / c).toBeGreaterThan(0.17); expect(x / c).toBeLessThan(0.33); }); }); }, 60000);
test('aynı masada yeni oyunda sorular baştan gelmez; konu tükenince yeniden başlar', () => { const m = kur(5, { soru: '20' }), G = new Set(); for (let i = 0; i < 20; i++) { m.d.liste.forEach((q) => { expect(G.has(q)).toBe(false); G.add(q); }); oyna(m); expect(baslat(m)).toBe(''); } const k = kur(9, { soru: '20', konu: 'Erişilebilirlik' }); for (let i = 0; i < 5; i++) { expect(new Set(k.d.liste).size).toBe(20); oyna(k); baslat(k); } });
test('bütün sorular dört dilde eksiksiz, şıklar çeviride de birbirinden ayrı', async () => { for (const d of ['en', 'de', 'es', 'fr']) { const v = await import(`../src/dil/veri/${d}.js`), m = motorKur({ anahtar: ANAHTAR, ceviri: v.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[d], ozel: v.OZEL }); m.baglam('bilgi'); for (const s of SORULAR) { expect(m.tam(`3. soru, ${s[0]}. ${s[1]}`).ok).toBe(true); const l = s.slice(2).map((x) => m.tam(`B. ${x}`)); if (s[2].length > 2) expect(l.every((x) => x.ok)).toBe(true); expect(new Set(l.map((x) => x.t)).size).toBe(4); } const e = (x) => m.tam(`B. ${x}`).t.slice(3); expect([e('At'), e('Fil'), e('Al')]).toEqual({ en: ['Horse', 'Elephant', 'Al'], de: ['Pferd', 'Elefant', 'Al'], es: ['Caballo', 'Elefante', 'Al'], fr: ['Cheval', 'Éléphant', 'Al'] }[d]); } });
// Türkçe soru bankası (sunucu/sorularTr.js)
const { bankaKoy } = await import('../src/oyunlar/bilgi');
const BANKA = (await import('../sunucu/sorularTr')).default;
const bankali = async (f) => { bankaKoy(BANKA); try { await f(); } finally { bankaKoy([]); } };
test('banka: her soruda dört ayrı şık, konu, zorluk, açıklama; sorular ne kendi içinde ne oyundakilerle aynı', () => { expect(BANKA.length).toBeGreaterThan(2700); const K = new Set(SORULAR.map((s) => s[0])), e = (s) => s.toLocaleLowerCase('tr').replace(/[^\wçğıöşü]/g, ''), G = new Set(SORULAR.map((s) => e(s[1]))); for (const s of BANKA) { expect(s.length).toBe(8); expect(K.has(s[0])).toBe(true); expect(s[1]).toContain('?'); expect(new Set(s.slice(2, 6).map((x) => x.toLocaleLowerCase('tr'))).size).toBe(4); s.slice(2, 6).forEach((x) => expect(x.trim().length).toBeGreaterThan(0)); expect([0, 1, 2]).toContain(s[6]); expect(s[7].length).toBeGreaterThan(5); expect(G.has(e(s[1]))).toBe(false); G.add(e(s[1])); } });
test('banka yalnız herkes Türkçe kullanıyorsa; zorluk seçimi, konu dengesi, açıklama, yarım kalan oyun', () => bankali(() => {
  const tr = (ayar, t = 3) => { const m = yeniMasa({ id: 'x', oyun: 'bilgi', kuran: 'A', tohum: t, ayar }); m.koltuklar = [{ ad: 'A', bot: true, zorluk: 2 }, { ad: 'B', bot: true, zorluk: 2 }]; m.turkce = true; expect(baslat(m)).toBe(''); return m; };
  for (let t = 1; t < 40; t++) expect(kur(t, { soru: '20', zorluk: '2' }).d.liste.every((q) => q < 10000)).toBe(true);
  let say = 0; for (let t = 1; t < 60; t++) { const m = tr({ soru: '20', konu: 'hepsi' }, t); const k = {}; m.d.liste.forEach((q) => { if (q >= 10000) say++; const c = (q < 10000 ? SORULAR[q] : BANKA[q - 10000])[0]; k[c] = (k[c] || 0) + 1; }); expect(Object.keys(k).length).toBe(7); expect(Math.max(...Object.values(k))).toBeLessThan(4); } expect(say).toBeGreaterThan(700);
  for (const z of ['0', '1', '2']) expect(tr({ soru: '20', konu: 'Tarih', zorluk: z }).d.liste.every((q) => BANKA[q - 10000][6] === +z && BANKA[q - 10000][0] === 'Tarih')).toBe(true);
  const m = tr({ soru: '20', zorluk: '0' }), ilk = BANKA[m.d.liste[0] - 10000]; expect(oyunBul('bilgi').gorunum({ d: m.d, ayar: m.ayar }, 0).okumalar).toBeUndefined(); botHamlesi(m); botHamlesi(m); expect(oyunBul('bilgi').gorunum({ d: m.d, ayar: m.ayar }, 0).okumalar[0][1]).toBe(ilk[7]); oyna(m);
  const G = new Set(), y = tr({ soru: '20', konu: 'Sanat', zorluk: '0' }, 8); for (let i = 0; i < 2; i++) { y.d.liste.forEach((q) => { expect(G.has(q)).toBe(false); G.add(q); }); oyna(y); y.turkce = true; expect(baslat(y)).toBe(''); }
}));
test('sunucu: masadaki herkes Türkçe ise banka açılır, biri başka dildeyse ya da dili bilinmiyorsa (eski uygulama) açılmaz', () => bankali(async () => {
  const { SunucuCekirdegi } = await import('../src/cekirdek/sunucu');
  const sunucuKur = async () => { let n = 0, an = 1e6; const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => ((n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++an) + 'abcdef'), simdi: () => an, sonra: () => 1, iptal: () => {} }); for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) await s.istek(o, 'kayit', { ad, parola: 'gizli12' }); s.i = s.istek.bind(s); return s; };
  for (const [a, b, var_] of [['tr', 'tr', true], ['tr', 'en', false], ['tr', null, false]]) {
    const s = await sunucuKur(); await s.i('a', 'dil', { v: a }); if (b) await s.i('b', 'dil', { v: b });
    const m = (await s.i('a', 'masaKur', { oyun: 'bilgi', ayar: { soru: '20', zorluk: '0' } })).veri; await s.i('b', 'katil', { id: m.id }); expect((await s.i('a', 'baslat')).tamam).toBe(true);
    expect(s.masalar[m.id].d.liste.some((q) => q >= 10000)).toBe(var_);
  }
}));
