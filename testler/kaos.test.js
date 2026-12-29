// Kaos Düellosu: şartnamedeki kartlar, durumlar, tuzaklar ve sınırlar (belgeler/KAOS-DUELLOSU.md)
import { test, expect } from 'bun:test';
import { readFileSync } from 'fs';
import { yeniMasa, baslat, botHamlesi, hamleYap, masaGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { KAHRAMAN, kart, anlat, gucAnlat } from '../src/oyunlar/kaosveri';
const O = oyunBul('kaos'), no = (ad) => { for (let c = 0; c < 400; c++) if (kart(c).ad === ad) return c; throw new Error(ad); };
function kur(a, c, ayar = {}, tohum = 3) {
  const m = yeniMasa({ id: 'x', oyun: 'kaos', kuran: 'a', ayar, tohum }); m.koltuklar = [{ ad: 'Ada', h: 'a' }, { ad: 'Bora', h: 'b' }]; expect(baslat(m)).toBeFalsy();
  hamleYap(m, 0, { k: 'karakter', x: a }); hamleYap(m, 1, { k: 'karakter', x: c }); m.d.s.forEach((s) => Object.assign(s, { el: [], can: 30, mana: 8, tam: 8, tas: 0, yorgun: 0 })); m.d.sira = 0; return m;
}
const oyna = (m, ad, h, k = 0) => { const c = no(ad); m.d.s[k].el.push({ c }); m.d.s[k].mana = 10; const x = O.hamleler(m.d, k).find((y) => y.k === 'kart' && y.c === c && (h === undefined || y.h === h)); expect(x).toBeTruthy(); expect(hamleYap(m, k, x)).toBeFalsy(); return m.d.s; };
const bitir = (m) => hamleYap(m, m.d.sira, { k: 'bitir' });

test('400 kart şartnamedeki ad ve manada, hepsinin açıklaması var', () => {
  const md = readFileSync(new URL('../belgeler/KAOS-DUELLOSU.md', import.meta.url), 'utf8').split('\n').filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split('|').map((x) => x.trim())), d = (x) => x.replace(/â/g, 'a'); expect(md.length).toBe(400);
  md.forEach((l, i) => { expect([d(l[2]), +l[3]]).toEqual([d(kart(i).ad), kart(i).mana]); expect(anlat(i)).not.toMatch(/undefined|NaN/); }); KAHRAMAN.forEach((_, i) => expect(gucAnlat(i)).not.toMatch(/undefined|NaN/));
});
test('kart metnindeki sayılar şartnamedekilerle aynı (saldırı kartları)', () => {
  const md = readFileSync(new URL('../belgeler/KAOS-DUELLOSU.md', import.meta.url), 'utf8').split('\n').filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split('|').map((x) => x.trim())), kotu = [];
  md.forEach((l, i) => { const x = l[5].match(/^`(\d+)` (gerçek )?hasar/); if (!x || kart(i).etki[0] === '*') return; const y = kart(i).etki.match(/(^| )([hH])(\d+)/); if (!y || y[3] !== x[1] || (y[2] === 'H') !== !!x[2]) kotu.push(kart(i).ad); }); expect(kotu).toEqual([]);
});
test('zırh, gerçek hasar, kaçınma, diken', () => {
  const m = kur(0, 4), s = m.d.s; s[1].zirh = 2; oyna(m, 'Hızlı Çizik'); expect([s[1].zirh, s[1].can]).toEqual([0, 29]); s[1].zirh = 5; oyna(m, 'Kalkan Delici'); expect([s[1].zirh, s[1].can]).toEqual([5, 26]);
  s[1].zirh = 0; s[1].kacin = 1; oyna(m, 'Çift Hançer'); expect([s[1].kacin, s[1].can]).toEqual([0, 24]); s[1].diken = 2; oyna(m, 'Çift Hançer'); expect([s[0].can, s[1].can]).toEqual([26, 20]);
});
test('koşullu kartlar ve kombo', () => {
  let m = kur(16, 4), s = m.d.s; oyna(m, 'Bilgi Akışı'); oyna(m, 'Rün Patlaması'); expect(s[1].can).toBe(19); m = kur(0, 4); s = m.d.s; s[1].can = 15; oyna(m, 'Sırtından Vur'); expect(s[1].can).toBe(8);
  m = kur(1, 4); s = m.d.s; oyna(m, 'Alev Dalgası'); expect(s[1].yanma).toBe(2); oyna(m, 'Magma Mızrağı'); expect(s[1].can).toBe(20); m = kur(19, 4); s = m.d.s; oyna(m, 'Çift Boyut'); oyna(m, 'Boyut Bombası'); expect(s[1].can).toBe(10);
});
test('zehir ve yanma tur başında işler, bir azalır', () => {
  const m = kur(8, 4), s = m.d.s; oyna(m, 'Zehir Damlası'); s[1].zirh = 5; s[1].yanma = 3; bitir(m); expect([s[1].can, s[1].zehir, s[1].zirh, s[1].yanma]).toEqual([28, 1, 2, 2]);
});
test('sersemletme: güç yok, ilk kart 2 pahalı, ardından bağışık; mana eksiltme', () => {
  const m = kur(3, 4), s = m.d.s; oyna(m, 'Şok Oku'); oyna(m, 'Gök Gürültüsü'); s[1].el = [{ c: no('Çelik Kalkan') }]; bitir(m); expect(s[1].mana).toBe(7); const l = O.hamleler(m.d, 1); expect(l.some((h) => h.k === 'guc')).toBe(false); expect(l.find((h) => h.c === no('Çelik Kalkan')).m).toBe(3);
  bitir(m); oyna(m, 'Şok Oku'); expect(s[1].sersem).toBe(0);
});
test('birim: en çok iki, hedef seçimi, tur başı vuruş, geri gönderme', () => {
  const m = kur(2, 3), s = m.d.s; oyna(m, 'Alfa Kurdu'); oyna(m, 'Yaban Domuzu'); s[0].el.push({ c: no('Kıyamet Kurdu') }); expect(O.hamleler(m.d, 0).some((h) => h.c === no('Kıyamet Kurdu'))).toBe(false); s[0].el = [];
  bitir(m); const kurt = s[0].birim[0].no; oyna(m, 'Çift Ok', `u${kurt}`, 1); expect(s[0].birim.length).toBe(1); oyna(m, 'Kasırga', undefined, 1); expect([s[0].birim.length, s[0].el.some((x) => x.c === no('Yaban Domuzu'))]).toEqual([0, true]); expect(s[0].can).toBe(28);
});
test('tuzaklar: hasarı yarıya indirme, yansıtma, iptal, iyileşme yerine zehir; rakip adını görmez', () => {
  let m = kur(0, 17), s = m.d.s; s[1].tuzak = [no('Karşı Büyü')]; oyna(m, 'Ölümcül Darbe'); expect([s[1].can, s[0].can]).toEqual([24, 27]); s[1].tuzak = [no('Yanılsama Tuzağı')]; expect(JSON.stringify(masaGorunumu(m, 0))).not.toContain('Yanılsama'); s[1].can = 30; oyna(m, 'Hızlı Çizik'); expect([s[1].can, s[0].can]).toEqual([30, 24]);
  m = kur(2, 19); s = m.d.s; s[1].tuzak = [no('Geçiş Tuzağı')]; oyna(m, 'Alfa Kurdu'); expect([s[0].birim.length, s[0].can]).toEqual([0, 26]); m = kur(12, 8); s = m.d.s; s[0].can = 20; s[1].tuzak = [no('Kimyasal Tuzak')]; oyna(m, 'Büyük Şifa'); expect([s[0].can, s[0].zehir]).toEqual([20, 3]);
});
test('nekromanser: diriltme ve feda', () => {
  const m = kur(9, 4), s = m.d.s; oyna(m, 'Veba Zombisi'); oyna(m, 'Ceset Patlaması'); expect([s[1].can, s[1].zehir, s[0].birim.length]).toEqual([25, 2, 0]); oyna(m, 'Mezarlıktan Dirilt'); expect(s[0].birim[0]).toMatchObject({ ad: 'Veba Zombisi', can: 3 });
});
test('sınırlar: zırh 25, zehir 12, el 7, boş destede artan yorgunluk', () => {
  const m = kur(4, 8), s = m.d.s; s[0].zirh = 20; oyna(m, 'Kırılmaz Kale'); expect(s[0].zirh).toBe(25); s[1].deste = []; bitir(m); expect(s[1].can).toBe(29); bitir(m); bitir(m); expect(s[1].can).toBe(27);
  s[1].el = Array.from({ length: 7 }, () => ({ c: 160 })); s[1].deste = [161]; bitir(m); bitir(m); expect(s[1].el.length).toBe(7); s[0].zehir = 11; oyna(m, 'Zehir Damlası', undefined, 1); expect(s[0].zehir).toBe(12);
});
test('aynı anda biten canlar berabere', () => { const m = kur(0, 4), s = m.d.s; s[0].can = 2; s[1].can = 2; s[1].diken = 3; oyna(m, 'Hızlı Çizik'); expect(m.durum).toBe('bitti'); expect(m.sonuc.berabere).toBe(true); });
test('rakibin karakteri ikisi de seçene dek gizli; seç ve yasakla', () => {
  const m = yeniMasa({ id: 'x', oyun: 'kaos', kuran: 'a', ayar: {}, tohum: 1 }); m.koltuklar = [{ ad: 'Ada', h: 'a' }, { ad: 'Bora', h: 'b' }]; baslat(m); hamleYap(m, 0, { k: 'karakter', x: 7 }); const g = masaGorunumu(m, 1); expect(g.g.oyuncular[0]).toBe('seçti'); expect(m.olaylar.at(-1).m).not.toContain('Titan');
  const y = yeniMasa({ id: 'y', oyun: 'kaos', kuran: 'a', ayar: { mod: 'yasak' }, tohum: 2 }); y.koltuklar = [{ ad: 'Ada', bot: true, zorluk: 2 }, { ad: 'Bora', bot: true, zorluk: 2 }]; baslat(y); for (let i = 0; i < 6; i++) botHamlesi(y); expect(new Set(y.d.havuz.flat()).size).toBe(6); botHamlesi(y); botHamlesi(y); expect(y.d.havuz.map((l) => l.length)).toEqual([2, 2]);
  let c = 0; while (y.durum === 'oynaniyor' && c++ < 4000) botHamlesi(y); expect(y.durum).toBe('bitti'); expect(Math.max(...y.sonuc.siralama.map((q) => q.p))).toBe(2);
});

test('biten deste ayara göre yeniden karıştırılır: ilki bedava, ikincisi 10 can', () => {
  const m = kur(4, 8), s = m.d.s[1]; m.d.donus = true; s.deste = []; s.atik = [160, 161, 162]; s.mezar = [{ ad: 'Eski', c: 163, can: 2 }];
  bitir(m); expect(s.can).toBe(30); expect(s.el.length).toBe(1); expect(s.deste.length).toBe(3); expect(s.atik).toEqual([]); expect([...s.deste, s.el[0].c].sort()).toEqual([160, 161, 162, 163]); expect(s.yorgun).toBe(0);
  expect(m.olaylar.some((o) => /destesini yeniden karıştırdı/.test(o.m || ''))).toBe(true);
  bitir(m); s.deste = []; s.atik = [160, 161]; bitir(m); expect(s.can).toBe(20);
  bitir(m); m.d.donus = false; s.deste = []; s.atik = [160]; bitir(m); expect(s.can).toBe(19); expect(s.atik).toEqual([160]);
});
