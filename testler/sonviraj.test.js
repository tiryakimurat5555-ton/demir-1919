// Son Viraj: şartnamedeki kesin etkiler, öncelikler ve sınırlar (belgeler/SON-VIRAJ.md)
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, botHamlesi, hamleYap, masaGorunumu, baglam } from '../src/cekirdek/masa';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { oyunBul } from '../src/oyunlar';
import { KART, SINIF_KARTI, GOREV, PARCA, SINIF } from '../src/oyunlar/sonvirajveri';
const O = oyunBul('sonviraj');
// Olaysız, açık havalı masa; herkesin sınıfı verilir, sıra 0'da, ilk oyuncu insandır
function kur(siniflar, ayar = {}, tohum = 5) {
  const m = yeniMasa({ id: 'x', oyun: 'sonviraj', kuran: 'a', ayar: { hava: 'acik', olay: 'kapali', yakin: 'kapali', gorev: 'kapali', parca: 'kapali', ...ayar }, tohum });
  m.koltuklar = siniflar.map((_, i) => ({ ad: `Oyuncu${i}`, bot: true, zorluk: 1 })); expect(baslat(m)).toBeFalsy();
  m.d.s.forEach((s, i) => Object.assign(s, { sinif: siniflar[i], el: [], mil: 0, sv: 1, kalkan: 0, dur: 0, yavas: 0, ters: 0, hak: 0 })); Object.assign(m.d, { sira: 0, ilk: 0, asama: 'oyna', zarB: null, olay: null, parcalar: [], tur: { oynanan: 0, limit: 2, adim: 'oyna' } });
  return m;
}
const at = (m, c, ek = {}) => { m.d.s[0].el.push(c); const y = hamleYap(m, 0, { k: 'kart', c, ...ek }); expect(y).toBeFalsy(); return m.d.s; };
const orta = ['mekanik', 'kaptan', 'driftci'];

test('katalog: 76 kart, 8 sınıf, 16 görev, 10 parça', () => {
  expect(Object.keys(KART).length).toBe(76); expect(['S', 'D', 'H'].map((t) => Object.keys(KART).filter((c) => !SINIF_KARTI[c] && KART[c][1] === t).length)).toEqual([16, 14, 14]);
  expect([SINIF, GOREV, PARCA].map((x) => Object.keys(x).length)).toEqual([8, 16, 10]);
});
test('saldırı önceliği: ayna, kalkan, sonra etki; duran araç yeniden durdurulamaz', () => {
  const m = kur(orta), s = m.d.s; s[1].kalkan = 1; s[1].ayna = 1;
  at(m, 'A1', { h: 1 }); expect([s[0].dur, s[1].dur, s[1].kalkan, s[1].ayna]).toEqual([1, 0, 1, 0]);
  at(m, 'A1', { h: 1 }); expect([s[1].dur, s[1].kalkan]).toEqual([0, 0]);
  const n = kur(orta); at(n, 'A1', { h: 1 }); expect(n.d.s[1].dur).toBe(1); n.d.s[0].el.push('A10'); expect(hamleYap(n, 0, { k: 'kart', c: 'A10', h: 1 })).toBeTruthy();
});
test('hız kartları ve ortam: otoyolda 2 fazla, ortamdan güç', () => {
  let m = kur(orta); expect(at(m, 'H1')[0].mil).toBe(7); m = kur(orta); m.d.s[0].mil = 25; expect(at(m, 'H1')[0].mil).toBe(34);
  m = kur(orta); m.d.s[0].mil = 65; expect(at(m, 'H13')[0].mil).toBe(73); m = kur(orta); m.d.s[1].mil = 20; expect(at(m, 'H14')[0].mil).toBe(12);
});
test('vites: Güvenli 5 mil ve iki kart; yavaşta yarım, terste geri, ormanda 1 eksik', () => {
  let m = kur(orta); hamleYap(m, 0, { k: 'guvenli' }); expect([m.d.s[0].mil, m.d.s[0].el.length]).toEqual([5, 2]);
  m = kur(orta); m.d.s[0].yavas = 1; hamleYap(m, 0, { k: 'guvenli' }); expect([m.d.s[0].mil, m.d.s[0].yavas]).toEqual([2, 0]);
  m = kur(orta); Object.assign(m.d.s[0], { mil: 3, ters: 1 }); hamleYap(m, 0, { k: 'guvenli' }); expect([m.d.s[0].mil, m.d.s[0].ters]).toEqual([0, 0]);
  m = kur(orta); m.d.s[0].mil = 62; hamleYap(m, 0, { k: 'guvenli' }); expect(m.d.s[0].mil).toBe(66);
});
test('duran araç gidemez, sonra bir tur durdurulamaz', () => {
  const m = kur(orta); m.d.s[0].dur = 1; const h = O.hamleler(m.d, 0, baglam(m)); expect(h.map((x) => x.k)).toEqual(['bekle']);
  hamleYap(m, 0, { k: 'bekle' }); expect([m.d.s[0].dur, m.d.s[0].durBag, m.d.s[0].mil]).toEqual([0, 1, 0]);
});
test('kombolar', () => {
  let m = kur(orta); m.d.s[0].kalkan = 1; m.d.s[0].mil = 10; m.d.s[1].mil = 15; at(m, 'A5'); expect(m.d.s[1].mil).toBe(12);
  m = kur(orta); m.d.s[0].gaz = 1; m.d.s[0].gazM = 5; expect(at(m, 'H1')[0].mil).toBe(10);
  m = kur(orta); m.d.s[0].dur = 1; m.d.s[0].yavas = 1; expect(at(m, 'D5')[0].mil).toBe(4);
  m = kur(orta); m.d.s[0].mil = 10; m.d.s[1].mil = 11; at(m, 'A7', { h: 1 }); expect([m.d.s[0].mil, m.d.s[1].mil]).toEqual([15, 6]);
});
test('seviye 35 ve 75. milde artar, geri düşünce kalır', () => {
  const m = kur(orta); m.d.s[0].mil = 30; at(m, 'H1'); expect(m.d.s[0].sv).toBe(2); const n = kur(orta); Object.assign(n.d.s[0], { mil: 74, sv: 2 }); at(n, 'H1'); expect(n.d.s[0].sv).toBe(3);
});
test('tur eşitlemesi: bitişi en çok aşan kazanır', () => {
  const m = kur(orta); m.d.s[0].mil = 96; m.d.s[1].mil = 99; m.d.s[2].mil = 10; m.d.s[1].gaz = 1; m.d.s[1].gazM = 12; hamleYap(m, 0, { k: 'guvenli' }); expect(m.durum).toBe('oynaniyor');
  let c = 0; while (m.durum === 'oynaniyor' && c++ < 50) hamleYap(m, m.d.sira, O.hamleler(m.d, m.d.sira, baglam(m)).find((x) => ['guvenli', 'bekle', 'at'].includes(x.k)));
  expect(m.durum).toBe('bitti'); expect(m.sonuc.siralama[0].k).toBe(1);
});
test('takım: arkadaşa saldırılmaz, bitiren saldıramaz ve bir kart oynar', () => {
  const m = kur(['kaptan', 'mekanik', 'mekanik', 'polis'], { mod: 'takim' }); m.d.s[0].el = ['A1', 'D8', 'H1'];
  const l = O.hamleler(m.d, 0, baglam(m)); expect(l.filter((h) => h.c === 'A1').map((h) => h.h)).toEqual([1, 3]); expect(l.filter((h) => h.c === 'D8').map((h) => h.h)).toEqual([2]);
  Object.assign(m.d.s[0], { bitti: true, mil: 100 }); m.d.tur.limit = 1; expect(O.hamleler(m.d, 0, baglam(m)).filter((h) => h.k === 'kart').map((h) => h.c)).toEqual(['D8']);
});
test('yasaklanan kart ve kategori desteye girmez', () => {
  const kartlar = (ayar) => { const m = kur(orta, ayar); return new Set(m.d.s.flatMap((s) => Object.keys({ ...s.deste, ...s.atik }))); };
  expect(kartlar({}).has('A2')).toBe(true); expect(kartlar({ y_A2: 'kapali' }).has('A2')).toBe(false); expect([...kartlar({ saldiri: 'kapali' })].some((c) => KART[c][1] === 'S')).toBe(false); expect([...kartlar({ efsane: 'kapali', sinifkart: 'kapali' })].some((c) => ['E', 'X'].includes(KART[c][2]))).toBe(false);
});
test('insan sınıfını ve görevini seçer; görev ve sisteki kart sayısı rakibe görünmez', () => {
  const m = yeniMasa({ id: 'x', oyun: 'sonviraj', kuran: 'a', ayar: { hava: 'sis' }, tohum: 9 }); m.koltuklar = [{ ad: 'Murat', h: 'murat' }, { ad: 'Bora', bot: true, zorluk: 2 }]; baslat(m);
  expect(m.d.asama).toBe('sinif'); expect(masaGorunumu(m, 0).g.bolgeler[0].ogeler.length).toBe(8); hamleYap(m, 0, { k: 'sinif', x: 'polis' }); expect(m.d.asama).toBe('gorev'); hamleYap(m, 0, { k: 'gorev', x: m.d.s[0].teklif[1] });
  while (m.d.asama !== 'oyna' || m.d.sira !== 0) { if (m.d.sira === 1) botHamlesi(m); else hamleYap(m, 0, O.hamleler(m.d, 0, baglam(m))[0]); }
  const g = JSON.stringify(masaGorunumu(m, 1)); expect(g).not.toContain(GOREV[m.d.s[0].gorev.id][1]); const a = masaGorunumu(m, 1).g.bolgeler.find((b) => b.no === 'arac').ogeler.find((x) => x.id === 0); expect(a.deger).not.toContain('kart');
});
test('eski uygulama Son Viraj masasını listede almaz, yenisi alır', async () => {
  let n = 0; const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: () => {}, rasgeleMetin: () => `b${++n}xxxxxxxx`, simdi: () => 1e6, sonra: () => 0 }), iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
  for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar']]) iyi(await s.istek(o, 'kayit', { ad, parola: 'gizli12' }));
  iyi(await s.istek('a', 'masaKur', { oyun: 'sonviraj', ayar: { y_A2: 'kapali' } })); expect(iyi(await s.istek('b', 'masalar')).length).toBe(0);
  const l = iyi(await s.istek('b', 'masalar', { surum: 17 })); expect(l.length).toBe(1); expect(Object.keys(l[0].ayar).some((a) => a.startsWith('y_'))).toBe(false);
});
