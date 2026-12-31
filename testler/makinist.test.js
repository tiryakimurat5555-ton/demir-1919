// Makinist: tren motoru, donanım kuralları, görev paylaşımı, birlikte kazanma, sunucu döngüsü
import { test, expect } from 'bun:test';
import { turnuvaOyunlari } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import * as S from '../src/oyunlar/makinistsim';
import { DUYURU, EK, OLAY, TREN } from '../src/oyunlar/makinistveri';
import { CARP, donguler, okunus, olaySesi, olaySozu, sahne } from '../src/ses/makinistsoz';
import { readdirSync } from 'fs';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; }, KOTU = /undefined|null|NaN|\[object|\/| {2}|\.\./;
const yeni = (ek = {}) => { const c = S.kur({ tohum: 5, tren: 'komur', ek: ['kum', 'isitici', 'sogutma', 'kocbasi'], ...ek }); while (c.t < 0) S.adim(c); c.ol = []; c.sonOlay = 99; return c; }, ilerlet = (c, sn) => { const l = []; for (let i = 0; i < Math.round(sn * 20) && !c.bitti; i++) { S.adim(c); l.push(...c.ol); c.ol = []; } return l; }, kodlar = (l) => l.map((o) => o.kod);

test('her tren ve donanım oynanır, biter, sözlerde boşluk yoktur, kazanılır da kaybedilir de', () => {
  const son = {}, gorulen = new Set(), olay = new Set();
  for (let t = 1; t <= 90; t++) {
    const n = (t % 3) + 1, c = S.kur({ tohum: t * 7919, tren: TREN[t % 10].id, ek: [0, 1, 2, 3].map((i) => EK[(t + i * (1 + (t % 2))) % 7]).filter((x, i, a) => a.indexOf(x) === i), n, sonsuz: t % 6 === 0, uzun: (t % 3) * 1.5 }); let i = 0;
    while (!c.bitti && i++ < 24000) { for (let k = 0; k < n; k++) S.bot(c, k, t % 3); S.adim(c); for (const o of c.ol) { gorulen.add(o.kod); if (o.p && o.p.id) olay.add(o.p.id); expect(DUYURU[o.kod]).toBeDefined(); expect(olaySozu(o)).not.toMatch(KOTU); } c.ol = []; if (i % 97 === 0) { const g = S.goster(c, 0); Object.values(okunus(g)).forEach((m) => expect(m).not.toMatch(KOTU)); expect(sahne(g)).toMatch(/^makinist/); donguler(g).forEach((q) => expect(q[1] > 0.3 && q[1] < 2 && q[2] >= 0 && q[2] <= 1).toBe(true)); } }
    const w = c.bitti ? c.bitti.neden : 'yok'; son[w] = (son[w] || 0) + 1;
  }
  expect(son.durdu).toBeGreaterThan(15); expect(son.rampa).toBeGreaterThan(10); expect(gorulen.size).toBeGreaterThan(75); expect(olay.size).toBeGreaterThan(22);
}, 200000);
test('makas rayı değiştirir, donmuş makas ısıtıcıyla çözülür, ısıtıcısız zorlanır', () => {
  const c = yeni(); expect(S.girdi(c, 0, { k: 'sol' })).toBe(true); ilerlet(c, 1); expect(c.ray).toBe(0); S.girdi(c, 0, { k: 'sol' }); expect(kodlar(c.ol)).toContain('kenar'); c.ol = [];
  c.hal.donuk = 9; S.girdi(c, 0, { k: 'sag' }); expect(kodlar(c.ol)).toContain('kilitli'); expect(c.ray).toBe(0); S.girdi(c, 0, { k: 'isitici' }); const l = kodlar(ilerlet(c, 2.3)); expect(l).toContain('cozuldu'); expect(c.ray).toBe(1);
});
test('buzda fren kumsuz tutmaz, kum fırtınasında tahliye freni açar', () => {
  const c = yeni(); c.hiz = 100; c.hal.buz = 6; S.girdi(c, 0, { k: 'fren' }); expect(c.hiz).toBe(100); c.bek.fren = 0; S.girdi(c, 0, { k: 'kum' }); S.girdi(c, 0, { k: 'fren' }); expect(c.hiz).toBeLessThan(86);
  const q = yeni(); q.hal.kumfirtina = 6; S.girdi(q, 0, { k: 'fren' }); expect(kodlar(q.ol)).toContain('frentik'); expect(q.bek.fren).toBe(0); S.girdi(q, 0, { k: 'tahliye' }); const h = q.hiz; S.girdi(q, 0, { k: 'fren' }); expect(q.hiz).toBeLessThan(h);
});
test('engel önündeyse çarpar, koçbaşı yarar, karşı trene işlemez, düdük sürüyü dağıtır', () => {
  const koy = (c, id) => c.E.push({ id, kap: [1], T: 0.2, T0: 4 }); let c = yeni(); koy(c, 'kaya'); expect(kodlar(ilerlet(c, 0.5))).toContain('carpti'); c = yeni(); S.girdi(c, 0, { k: 'kocbasi' }); koy(c, 'kaya'); const can = c.can; expect(kodlar(ilerlet(c, 0.5))).toContain('yardi'); expect(can - c.can).toBe(15);
  c = yeni(); S.girdi(c, 0, { k: 'kocbasi' }); koy(c, 'karsi'); expect(kodlar(ilerlet(c, 0.5))).toContain('carpti'); c = yeni(); c.hiz = 80; koy(c, 'suru'); S.girdi(c, 0, { k: 'duduk' }); expect(kodlar(ilerlet(c, 0.5))).toContain('kacisti');
});
test('kazan 4 saniyede patlar, rampaya 25 altında giren kazanır', () => {
  let c = yeni(); c.bas = 100; ilerlet(c, 3.5); expect(c.bitti).toBeFalsy(); ilerlet(c, 1); expect(c.bitti.neden).toBe('kazan'); c = yeni(); c.km = 19.999; c.kumy = 1; c.hiz = 40; ilerlet(c, 1); expect(c.bitti.neden).toBe('rampa'); c = yeni(); c.km = 19.999; c.kumy = 1; c.hiz = 20; c.bas = 5; ilerlet(c, 1); expect(c.bitti).toEqual({ w: true, neden: 'durdu' });
});
test('görevler: üç kişide herkes yalnız kendi işini yapar', () => {
  const c = yeni({ n: 3 }); expect(S.girdi(c, 1, { k: 'sol' })).toBe(false); expect(S.girdi(c, 0, { k: 'fren' })).toBe(false); expect(S.girdi(c, 1, { k: 'fren' })).toBe(true); expect(S.girdi(c, 2, { k: 'vagon' })).toBe(true); expect(S.girdi(c, 0, { k: 'kocbasi' })).toBe(true); for (const g of [null, {}, { k: 'constructor' }, { k: 'ek' }, { k: 'toString' }]) expect(!!S.girdi(c, 0, g)).toBe(false);
});
test('her sesin dosyası vardır', () => {
  const l = new Set(readdirSync(new URL('../assets/ses', import.meta.url)).map((x) => x.split('.')[0])); const bak = (a) => a && expect([a, l.has(a)]).toEqual([a, true]);
  for (const kod in DUYURU) for (const r of [0, 1, 2]) for (const id of kod === 'engel' ? OLAY.filter((x) => x.t === 'engel').map((x) => x.id) : ['kaya']) bak(olaySesi({ kod, p: { id, r } })); [...new Set(Object.values(CARP)), 'vagon'].forEach((x) => bak(`mkcarp${x}`)); ['mkdbuhar', 'mkddizel', 'mkdmaglev', 'mkdray', 'mkdyangin', 'mkdalarm', 'mkdurdu', 'mkkaza', 'mkpatlama'].forEach(bak);
});
test('masa: birlikte kazanılır ya da kaybedilir, turnuvaya girmez, tek kişiyle başlar', () => {
  expect(turnuvaOyunlari().some((o) => o.id === 'makinist')).toBe(false); const G = new Set();
  for (let t = 1; t < 14; t++) { const n = (t % 3) + 1, m = yeniMasa({ id: 'x', oyun: 'makinist', kuran: 'a0', tohum: t * 97, ayar: {} }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `a${i}`, bot: true, zorluk: t % 3 })); expect(baslat(m)).toBeFalsy(); let i = 0; while (m.d.asama !== 'yol' && i++ < 9) botHamlesi(m); expect(m.d.ek.length).toBe(4); if (t % 2) m.d.c.can = 1; else { m.d.c.km = 19.99; m.d.c.hiz = 15; m.d.c.bas = 1; }
    let q = 0; while (m.durum !== 'bitti' && q++ < 9000) oyunBul('makinist').canliAdim(baglam(m), 0.15, () => true);
    expect(m.durum).toBe('bitti'); G.add(m.sonuc.ortak); expect(new Set(m.sonuc.siralama.map((x) => x.yer)).size).toBe(1); expect(m.sonuc.siralama[0].yer).toBe(m.sonuc.ortak === 'evet' ? 1 : 2); expect(m.sonuc.berabere).toBe(false); m.olaylar.forEach((o) => o.m && expect(o.m).not.toMatch(KOTU)); }
  expect(G.size).toBe(2);
});
