// Olay Ufku: şartnamedeki kesin etkiler ve sınırlar (belgeler/OLAY-UFKU.md, OLAY-UFKU-2.md)
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, hamleYap, masaGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { DRONE, DUSMAN, GEMI, KARE, KART, KESIF, KOZMIK } from '../src/oyunlar/olayufkuveri';
const O = oyunBul('olayufku');
function kur(gemiler, ayar = {}, tohum = 5) {
  const m = yeniMasa({ id: 'x', oyun: 'olayufku', kuran: 'a', ayar, tohum }); m.koltuklar = gemiler.map((_, i) => ({ ad: `Oyuncu${i}`, h: `o${i}` })); expect(baslat(m)).toBeFalsy(); gemiler.forEach((g, i) => hamleYap(m, i, { k: 'gemi', x: g }));
  m.d.s.forEach((s) => Object.assign(s, { el: [], kr: 10, p: 0 })); Object.assign(m.d, { ak: 0, ilk: 0, sira: 0, asama: 'hazir', adim: 'hazir', kuyruk: [], tur: { kart: 0, vur: [], emp: false, yavas: false } }); return m;
}
const l = (m, k = m.d.sira) => O.hamleler(m.d, k, baglam(m));
const at = (m, c, uyar = () => true) => { m.d.s[0].el.push(c); const h = l(m, 0).find((x) => x.k === 'kart' && x.c === c && uyar(x)); expect(h).toBeTruthy(); expect(hamleYap(m, 0, h)).toBeFalsy(); return m.d.s; };
const git = (m, kat, yer) => { Object.assign(m.d.s[0], { kat, yer: (yer + (kat ? 11 : 19)) % (kat ? 16 : 24), kapiKilit: 5 }); return at(m, 'M1'); }; // Hiper Sıçrama 5 kare: tam o kareye iner
const iki = ['madenci', 'komuta'], sakin = { ihale: 'kapali', donus: 'kapali', dongu: 'kapali' };

test('katalog: 40 kare, 40 kart, 30 olay, 18 keşif, 10 düşman, 8 drone, 5 gemi', () => expect([KARE, KART, KOZMIK, KESIF, DUSMAN, DRONE, GEMI].map((x) => Object.keys(x).length)).toEqual([40, 40, 30, 18, 10, 8, 5]));
test('sektör alma, vergi, ele geçirme', () => {
  const m = kur(iki, sakin), s = m.d.s; git(m, 0, 1); expect(m.d.asama).toBe('satin'); hamleYap(m, 0, { k: 'evet' }); expect([m.d.dis[1].sahip, s[0].kr, s[0].p]).toEqual([0, 7, 2]);
  const n = kur(iki, sakin), q = n.d.s; n.d.dis[1].sahip = 1; git(n, 0, 1); expect([q[0].kr, q[1].kr, n.d.asama]).toEqual([8, 12, 'ele']); hamleYap(n, 0, { k: 'evet' }); expect([n.d.dis[1].sahip, q[0].kr]).toEqual([0, 4]);
});
test('yedinci bölge en eskisini bıraktırır', () => { const m = kur(iki, sakin); [3, 5, 7, 9, 10, 13].forEach((i, j) => Object.assign(m.d.dis[i], { sahip: 0, al: j })); m.d.alNo = 9; git(m, 0, 1); hamleYap(m, 0, { k: 'evet' }); expect([m.d.dis[3].sahip, m.d.dis[1].sahip]).toEqual([-1, 0]); });
test('kapı: duran 2 kredi alır, bedava geçer', () => { const m = kur(iki, sakin), s = m.d.s; git(m, 0, 6); expect(s[0].kr).toBe(12); const n = kur(iki, sakin); n.d.s[0].yer = 1; at(n, 'M1'); expect(n.d.asama).toBe('kapi'); hamleYap(n, 0, { k: 'evet' }); expect([n.d.s[0].kat, n.d.s[0].yer]).toEqual([1, 4]); });
test('kapının üstünden geçerken 1 krediye kat değişir, kalan kareler gidilir', () => { const m = kur(iki, sakin), s = m.d.s; s[0].yer = 4; at(m, 'M1'); expect(m.d.asama).toBe('kapi'); hamleYap(m, 0, { k: 'evet' }); expect([s[0].kat, s[0].yer]).toEqual([1, 7]); expect(s[0].kr).toBe(9); });
test('Kara Delik: 3 gövde, 1 puan, dış kapıya; 2. seviye açık kalkan kurtarır', () => {
  let m = kur(iki, sakin), s = m.d.s; Object.assign(s[0], { kat: 1, yer: 10, p: 5, g: 10 }); at(m, 'A4', (h) => h.o === 2); expect([s[0].g, s[0].p, s[0].kat]).toEqual([7, 4, 0]); expect([12, 18]).toContain(s[0].yer);
  m = kur(iki, sakin); s = m.d.s; Object.assign(s[0], { kat: 1, yer: 9, p: 5, kalkan: true }); s[0].m.kalkan = 2; at(m, 'A4', (h) => h.o === 2); expect([s[0].g, s[0].p, s[0].kat, s[0].yer, s[0].kalkan]).toEqual([10, 5, 0, 0, false]);
});
test('iç kat dönüşü kapıları oynatmaz', () => { const m = kur(iki, sakin); at(m, 'M3'); expect([0, 4, 8, 12].map((i) => m.d.ic[i].id)).toEqual(['i0', 'i4', 'i8', 'i12']); expect([m.d.ic[3].id, m.d.ic[1].id, m.d.ic[5].id]).toEqual(['i1', 'i14', 'i2']); });
test('mayın: durdurur, 2 hasar, kalkan tutar, rakibe görünmez', () => {
  let m = kur(iki, sakin), s = m.d.s; m.d.s[0].m.motor = 3; m.d.dis[9].engel = { t: 'mayin', kim: 1, tur: 0 }; expect(JSON.stringify(masaGorunumu(m, 0))).not.toContain('İyon Mayını'); s[0].yer = 7; at(m, 'M1'); expect([s[0].yer, s[0].g, m.d.dis[9].engel]).toEqual([9, 8, null]);
  m = kur(iki, sakin); s = m.d.s; s[0].m.motor = 3; s[0].kalkan = true; m.d.dis[9].engel = { t: 'mayin', kim: 1, tur: 0 }; s[0].yer = 7; at(m, 'M1'); expect([s[0].yer !== 9, s[0].g]).toEqual([true, 10]);
});
test('modül bedelleri 4, 6, 8, 10; lazer 3te durur', () => { const m = kur(iki, sakin), s = m.d.s[0]; s.kr = 100; for (const n of [4, 6, 8, 10]) { const o = s.kr; hamleYap(m, 0, { k: 'mod', m: 'kalkan' }); expect(o - s.kr).toBe(n); } hamleYap(m, 0, { k: 'mod', m: 'lazer' }); hamleYap(m, 0, { k: 'mod', m: 'lazer' }); expect(hamleYap(m, 0, { k: 'mod', m: 'lazer' })).toBeTruthy(); const n = kur(['korvet', 'komuta'], sakin); hamleYap(n, 0, { k: 'mod', m: 'motor' }); expect(n.d.s[0].kr).toBe(7); });
test('lazer: menzil, 2 hasar, kruvazör 3; aynı hedefe turda bir; kalkan tutar', () => {
  const m = kur(['kruvazor', 'komuta'], sakin), s = m.d.s; s[0].m.lazer = 2; s[1].yer = 4; expect(l(m).some((h) => h.k === 'lazer')).toBe(false); s[1].yer = 3; hamleYap(m, 0, { k: 'lazer', h: 1 }); expect([s[1].g, s[0].kr]).toEqual([7, 8]); expect(l(m).some((h) => h.k === 'lazer' || h.k === 'yetenek')).toBe(false);
  const n = kur(iki, sakin); n.d.s[0].m.lazer = 3; n.d.s[1].kalkan = true; Object.assign(n.d.s[0], { yer: 9 }); Object.assign(n.d.s[1], { kat: 1, yer: 6 }); hamleYap(n, 0, { k: 'lazer', h: 1 }); expect([n.d.s[1].g, n.d.s[1].kalkan]).toEqual([10, false]);
});
test('EMP: zar atamaz, kart oynar, art arda kilitlenmez', () => { const m = kur(iki, sakin), s = m.d.s; at(m, 'A2'); expect(s[1].emp).toBe(1); s[1].el = ['D2']; s[1].g = 5; s[0].kapiKilit = 5; let c = 0; hamleYap(m, 0, { k: 'zar' }); while (m.d.sira === 0 && c++ < 9) hamleYap(m, 0, l(m, 0).at(-1)); expect(l(m, 1).map((h) => h.k)).toContain('bekle'); expect(l(m, 1).some((h) => h.c === 'D2')).toBe(true); expect(l(m, 1).some((h) => h.k === 'zar')).toBe(false); hamleYap(m, 1, { k: 'bekle' }); s[0].el = ['A2']; expect(l(m, 0).some((h) => h.c === 'A2')).toBe(false); });
test('turda en çok iki kart', () => { const m = kur(iki, sakin); at(m, 'D6'); at(m, 'D13'); m.d.s[0].el = ['D7']; expect(l(m).some((h) => h.k === 'kart')).toBe(false); });
test('gövde bitince elenir, son kalan kazanır; elenme kapalıyken tamirden döner', () => {
  const m = kur(iki, sakin), s = m.d.s; s[1].g = 2; s[1].yer = 2; at(m, 'A14'); expect([m.durum, m.sonuc.siralama[0].k]).toEqual(['bitti', 0]); const n = kur(iki, { ...sakin, elenme: 'kapali' }); n.d.s[1].g = 2; n.d.s[1].yer = 2; at(n, 'A14'); expect([n.durum, n.d.s[1].tamir]).toEqual(['oynaniyor', 1]); let c = 0; while (n.d.s[1].tamir && c++ < 9) hamleYap(n, n.d.sira, l(n).at(-1)); expect(n.d.s[1].g).toBeGreaterThanOrEqual(3);
});
test('ihale gizli: en yüksek teklif kazanır, teklifler rakibe söylenmez', () => {
  const m = kur(iki, { dongu: 'kapali', donus: 'kapali' }), d = m.d; Object.assign(d, { ihale: { o: 3, t: {} }, kuyruk: [{ k: 0, t: 'teklif' }, { k: 1, t: 'teklif' }], asama: 'teklif' }); hamleYap(m, 0, { k: 'teklif', n: 4 }); expect(m.olaylar.at(-1).m).not.toContain('4'); hamleYap(m, 1, { k: 'teklif', n: 6 }); expect([d.s[1].p, d.s[1].kr, d.s[0].kr]).toEqual([4, 4, 10]);
});
test('yasaklanan kart ve kategori havuza girmez; takımda hedef 50', () => { const m = kur(iki, { y_A2: 'kapali', t_E: 'kapali' }); expect(m.d.havuz.includes('A2')).toBe(false); expect(m.d.havuz.some((c) => KART[c][1] === 'E')).toBe(false); expect(m.d.havuz.length).toBe(35); expect(kur(['korvet', 'komuta', 'korvet', 'komuta'], { mod: 'takim' }).d.hedef).toBe(50); });
test('rakibin eli görünmez', () => { const m = kur(iki, sakin); m.d.s[1].el = ['A12']; m.olaylar = []; expect(JSON.stringify(masaGorunumu(m, 0))).not.toContain('Teknoloji Hırsızı'); });
