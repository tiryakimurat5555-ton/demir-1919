// Turlar arası bekleme: yeni turdan bir şey sızmaz, eski uygulama da çizebilir, sunucu 10 saniye bekletir, hazır olan bekletmez
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu } from '../src/cekirdek/masa';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { derli } from '../src/arayuz/derli';
import { sade } from '../src/arayuz/sade';
import { oyunBul } from '../src/oyunlar';

const L = { batak: [4, { eller: '5' }], binkm: [2, { oyun: 'puan', yol: '500' }], doksandokuz: [3, {}], domino: [2, {}], dorttas: [2, { oyun: '3' }], kaos: [2, { mod: 'iki' }], kelime: [2, {}], okey: [4, {}], papaz: [3, { el: '3' }], pisti: [2, {}], renk: [3, { hedef: '500' }], scopa: [2, {}], yalanci: [3, {}], tavla: [2, { sayi: '5' }], mangala: [2, { el: '3' }], tkm: [2, {}], sonviraj: [2, { etap: '3' }], olayufku: [2, { mac: '3' }] };
for (const id in L) test(`${id}: tur arası`, () => {
  const o = oyunBul(id), [n, a] = L[id]; for (const x in a) { const s = o.ayarlar.find((q) => q.id === x); if (!s) throw new Error(`${id} ayarı yok: ${x} (${o.ayarlar.map((q) => q.id + ':' + (q.secenekler || []).map((y) => y[0])).join(' ')})`); }
  const m = yeniMasa({ id: 'x', oyun: id, kuran: 'A', ayar: a, tohum: 7 }); m.koltuklar = ['Ada', 'Bora', 'Can', 'Duru'].slice(0, n).map((ad) => ({ ad, bot: true, zorluk: 0 })); baslat(m);
  let say = 0, c = 0;
  while (m.durum === 'oynaniyor' && c++ < 6000) {
    botHamlesi(m); expect(m.botHatasi).toBe(undefined);
    if (m.durum !== 'oynaniyor' || !m.ara) continue;
    say++; m.ara.son = 1; const gizli = m.olaylar.filter((x) => x.no > m.ara.no && x.m).map((x) => x.m);
    for (let k = -1; k < n; k++) {
      const g = k < 0 ? izleyiciGorunumu(m) : masaGorunumu(m, k), olan = g.g.bolgeler[0].ogeler;
      expect(olan.length).toBeGreaterThan(0); expect(g.sira).not.toBe(k < 0 ? 0 : k); expect(g.no).toBe(m.ara.no); expect(g.g.oyuncular.length).toBe(n);
      expect(g.olaylar.every((x) => x.no <= m.ara.no)).toBe(true); if (gizli.length && id !== 'mangala') expect(olan.some((x) => x.e === gizli[0])).toBe(false);
      if (k >= 0) { derli(sade(g.g, n), id); expect(g.g.eylemler.length).toBe(1); if (say === 1 && k === 0) console.log(id, '|', olan.map((x) => x.e).join(' / '), '|', g.g.oyuncular.join(' ; ')); }
    }
  }
  expect(say).toBeGreaterThan(0);
});

const kur = () => {
  let an = 1e6, no = 0, n = 0; const is = {}, gelen = {};
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => (++n * 7919 + 4096).toString(16).padStart(8, '0') + 'abcdef0123456789', simdi: () => an, sonra: (f, ms) => { is[++no] = [an + ms, f]; return no; }, iptal: (i) => delete is[i], turArasi: 10 });
  const git = (sn) => { const son = an + sn * 1000; for (;;) { const e = Object.entries(is).filter(([, x]) => x[0] <= son).sort((a, b) => a[1][0] - b[1][0])[0]; if (!e) break; an = Math.max(an, e[1][0]); delete is[e[0]]; e[1][1](); } an = son; };
  return { s, git, iyi: async (o, ad, v) => { const y = await s.istek(o, ad, v); expect(y.hata).toBe(undefined); return y.veri; }, ist: (o, ad, v) => s.istek(o, ad, v) };
};
const masada = async () => {
  const q = kur(); await q.iyi('a', 'kayit', { ad: 'Ahmet', parola: 'gizli12' }); await q.iyi('b', 'kayit', { ad: 'Bahar', parola: 'gizli12' });
  await q.iyi('a', 'masaKur', { oyun: 'tkm', acik: true }); const m = Object.values(q.s.masalar)[0]; await q.iyi('b', 'katil', { id: m.id }); await q.iyi('a', 'baslat');
  const tur = async () => { await q.iyi('a', 'hamle', { h: { k: 'sec', s: 0 } }); await q.iyi('b', 'hamle', { h: { k: 'sec', s: 2 } }); };
  return { ...q, m, tur };
};
test('sunucu: 10 saniye bekler, hamle almaz', async () => {
  const { m, tur, git, ist, iyi } = await masada(); await tur(); expect(m.ara.ad).toBe('tur');
  expect((await iyi('a', 'masam')).ara.kalan).toBe(10000); expect((await ist('a', 'hamle', { h: { k: 'sec', s: 0 } })).hata).toBe('Yeni tur birazdan başlıyor.');
  git(9); expect(m.ara).toBeTruthy(); expect((await iyi('a', 'masam')).ara.kalan).toBe(1000); git(1); expect(m.ara).toBe(undefined); const g = await iyi('a', 'masam'); expect(g.ara).toBe(undefined); expect(g.sira).toBe(0); await tur(); expect(m.ara).toBeTruthy();
});
test('sunucu: herkes hazırsa beklemez, biri hazırsa bekler', async () => {
  const { m, tur, iyi, git } = await masada(); await tur(); await iyi('a', 'hamle', { h: { k: 'araGec' } }); expect(m.ara).toBeTruthy(); const g = await iyi('a', 'masam'); expect(g.ara.hazir).toBe(true); expect(g.g.eylemler.length).toBe(0); expect((await iyi('b', 'masam')).g.eylemler.length).toBe(1);
  await iyi('b', 'hamle', { h: { k: 'araGec' } }); expect(m.ara).toBe(undefined); await iyi('b', 'hamle', { h: { k: 'araGec' } }); git(60); await tur(); git(10); expect(m.ara).toBe(undefined);
});
