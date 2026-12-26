// Emlak Turu kuralları: kira, rota, yapı, ipotek, takas, artırma, kar, iflas
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, hamleYap, masaGorunumu } from '../src/cekirdek/masa';
import { DURAK, kira } from '../src/oyunlar/emlak';
const kur = (n = 3, ayar = {}) => { const m = yeniMasa({ id: 'x', oyun: 'emlak', kuran: 'a', ayar, tohum: 5 }); m.koltuklar = ['Ali', 'Bora', 'Cem', 'Duru'].slice(0, n).map((ad) => ({ ad })); baslat(m); m.d.sira = 0; return m; };
const no = (ad) => DURAK.findIndex((x) => x.ad === ad);
const Y = (m, k, h) => expect(hamleYap(m, k, h)).toBe('');
// İstenen zarı atana dek tohum dener
const at = (m, k, x, y) => { for (let t = 1; t < 5000; t++) { const c = JSON.parse(JSON.stringify(m)); c.tohum = t; hamleYap(c, k, { k: 'at' }); if (c.d.zar[0] === x && c.d.zar[1] === y) { m.tohum = t; return Y(m, k, { k: 'at' }); } } throw new Error('zar'); };

test('tahta: 36 durak, 7 rota, hepsi satılabilir yerler fiyatlı', () => { expect(DURAK.length).toBe(36); expect(new Set(DURAK.filter((x) => x.tur === 'sehir').map((x) => x.g)).size).toBe(7); expect(DURAK.filter((x) => x.tur === 'ulasim').length).toBe(4); });
test('satın alma, kira ve sıra', () => {
  const m = kur(), d = m.d; at(m, 0, 1, 3); expect(d.yer[0]).toBe(4); expect(d.asama).toBe('al'); Y(m, 0, { k: 'al' }); expect(d.pul[0]).toBe(1690); expect(d.sahip[4]).toBe(0); expect(d.sira).toBe(1);
  at(m, 1, 3, 1); expect(d.pul[1]).toBe(1800 - 9); expect(d.pul[0]).toBe(1699); expect(d.sira).toBe(2);
});
test('rota tamamsa kira iki kat, yapı eşit gelişir, saray 40 kat', () => {
  const m = kur(), d = m.d, g = ['Kümbet', 'Uzungöl', 'Ayder'].map(no); g.forEach((i) => { d.sahip[i] = 0; }); expect(kira(d, g[0], 7)).toBe(12);
  Y(m, 0, { k: 'kur', i: g[0] }); expect(kira(d, g[0], 7)).toBe(30); expect(hamleYap(m, 0, { k: 'kur', i: g[0] })).not.toBe(''); expect(hamleYap(m, 0, { k: 'ipotek', i: g[1] })).not.toBe('');
  Y(m, 0, { k: 'kur', i: g[1] }); Y(m, 0, { k: 'kur', i: g[2] }); Y(m, 0, { k: 'kur', i: g[0] }); expect(d.pul[0]).toBe(1800 - 240); Y(m, 0, { k: 'boz', i: g[0] }); expect(d.pul[0]).toBe(1800 - 210); d.yapi[g[0]] = 4; expect(kira(d, g[0], 7)).toBe(240);
});
test('ulaşım ve işletme kirası', () => { const m = kur(), d = m.d, u = DURAK.map((_, i) => i).filter((i) => DURAK[i].tur === 'ulasim'); [30, 60, 120, 240].forEach((x, i) => { d.sahip[u[i]] = 1; expect(kira(d, u[0], 5)).toBe(x); }); d.sahip[no('Kaplıca')] = 1; expect(kira(d, no('Kaplıca'), 8)).toBe(40); d.sahip[no('Rüzgâr santrali')] = 1; expect(kira(d, no('Kaplıca'), 8)).toBe(96); });
test('ipotek: yarı fiyat, kira yok, yüzde on fazlasıyla kalkar', () => { const m = kur(), d = m.d; d.sahip[4] = 0; Y(m, 0, { k: 'ipotek', i: 4 }); expect(d.pul[0]).toBe(1855); d.sira = 1; at(m, 1, 1, 3); expect(d.pul[1]).toBe(1800); d.sira = 0; d.asama = 'at'; Y(m, 0, { k: 'coz', i: 4 }); expect(d.pul[0]).toBe(1855 - 61); });
test('açık artırma: en çok veren alır, almayan da katılabilir', () => {
  const m = kur(), d = m.d; at(m, 0, 1, 3); Y(m, 0, { k: 'gec' }); expect(d.asama).toBe('artirma'); expect(d.sira).toBe(1); Y(m, 1, { k: 'ver', x: 10 }); Y(m, 2, { k: 'ver', x: 60 }); Y(m, 0, { k: 'ver', x: 70 }); Y(m, 1, { k: 'cekil' }); Y(m, 2, { k: 'cekil' });
  expect(d.sahip[4]).toBe(0); expect(d.pul[0]).toBe(1730); expect(d.sira).toBe(1); expect(d.asama).toBe('at');
});
test('kar: üç çift, zincir, üçüncü denemede ödeme', () => {
  const m = kur(), d = m.d; d.cift = 2; at(m, 0, 2, 2); expect(d.yer[0]).toBe(9); expect(d.kar[0]).toBe(3); expect(d.sira).toBe(1);
  d.sira = 0; at(m, 0, 1, 2); expect(d.kar[0]).toBe(2); d.sira = 0; at(m, 0, 1, 2); d.sira = 0; const p = d.pul[0]; at(m, 0, 4, 5); expect(d.kar[0]).toBe(0); expect(d.yer[0]).toBe(18); expect(d.pul[0]).toBe(p - 75);
  d.kar[0] = 3; d.sira = 0; d.asama = 'at'; d.deste = d.deste.filter((x) => x !== 18); d.zincir[0] = 1; Y(m, 0, { k: 'zincir' }); expect(d.kar[0]).toBe(0); expect(d.deste.includes(18)).toBe(true); expect(d.sira).toBe(0);
});
test('takas: çok tapu, para, ipotek faizi, karşı teklif', () => {
  const m = kur(), d = m.d; d.sahip[1] = 0; d.sahip[4] = 1; d.sahip[5] = 1; d.ipotek[4] = true;
  Y(m, 0, { k: 'takas', kime: 1 }); expect(hamleYap(m, 0, { k: 'sun' })).not.toBe(''); Y(m, 0, { k: 'aldir', i: 4 }); Y(m, 0, { k: 'aldir', i: 5 }); expect(hamleYap(m, 0, { k: 'sun' })).not.toBe(''); Y(m, 0, { k: 'verdir', i: 1 }); Y(m, 0, { k: 'para', x: 100 }); Y(m, 0, { k: 'sun' });
  expect(d.sira).toBe(1); expect(masaGorunumu(m, 1).g.durum).toBe('Ali takas öneriyor. Alırsın: Kümbet, 100 lira. Verirsin: Ayder (ipotekli), Kars treni');
  Y(m, 1, { k: 'karsi' }); Y(m, 1, { k: 'para', x: -50 }); Y(m, 1, { k: 'sun' }); expect(d.sira).toBe(0); Y(m, 0, { k: 'kabul' });
  expect([d.sahip[1], d.sahip[4], d.sahip[5]]).toEqual([1, 0, 0]); expect(d.pul[0]).toBe(1800 - 150 - 6); expect(d.pul[1]).toBe(1950); expect(d.sira).toBe(0); expect(d.asama).toBe('at');
});
test('iflas: alacaklı kalanı ve tapuları alır; kasaya iflasta tapular artırmaya çıkar', () => {
  const m = kur(), d = m.d; d.sahip[4] = 1; d.sahip[1] = 1; d.sahip[2] = 1; d.yapi[1] = d.yapi[2] = d.yapi[4] = 4; d.pul[0] = 50; d.sahip[5] = 0; d.ipotek[5] = true; at(m, 0, 1, 3); expect(d.asama).toBe('borc'); Y(m, 0, { k: 'iflas' }); expect(d.batti[0]).toBe(true); expect(d.pul[1]).toBe(1850); expect(d.sahip[5]).toBe(1); expect(d.sira).toBe(1);
  const q = kur(), e = q.d; e.yer[0] = no('Köprü gişesi') - 4; e.pul[0] = 20; e.sahip[5] = 0; e.ipotek[5] = true; at(q, 0, 1, 3); Y(q, 0, { k: 'iflas' }); expect(e.asama).toBe('artirma'); expect(e.art.i).toBe(5); expect(e.ipotek[5]).toBe(false); Y(q, 1, { k: 'ver', x: 10 }); Y(q, 2, { k: 'cekil' }); expect(e.sahip[5]).toBe(1); expect(e.sira).toBe(1);
});
import { TAHTALAR } from '../src/oyunlar/tahtalar';
test('her tahta sağlam: 36 durak, 20 kart, git kartının yeri var, tuzak ve özel durak tanımlı', () => {
  for (const t of Object.values(TAHTALAR)) { const say = (x) => t.durak.filter((y) => y.tur === x).length; expect(t.durak.length).toBe(36); expect(t.kart.length).toBe(20); expect(t.rota.length).toBe(7); expect(t.yapi.length).toBe(5); expect(say('ulasim')).toBe(4); expect(say('isletme')).toBe(2); expect(t.durak[t.gecit].tur).toBe('gecit'); expect(say('ozel')).toBe({ anadolu: 0, ingiltere: 2 }[t.id] ?? 1);
    t.kart.filter((k) => k[1] === 'git').forEach((k) => expect(t.durak.some((x) => x.ad === k[2])).toBe(true)); expect(t.kart.slice(18).every((k) => k[1] === 'esya')).toBe(true); expect(new Set(t.durak.filter((x) => x.tur === 'sehir').map((x) => x.ad)).size).toBe(20);
    for (const x of ['basDan', 'bas', 'basCift', 'gise', 'gecit', 'cay', 'kumbara', 'haber', 'tuzak', 'cik', 'bekle', 'ode', 'actir', 'acti', 'ile', 'esya']) expect(!!t.soz[x]).toBe(true); }
});
test('özel duraklar: her ülkenin durağı kendi işini yapar', () => {
  const git = (tahta) => { const m = kur(3, { tahta }), d = m.d, i = d.sahip.findIndex((_, y) => TAHTALAR[tahta].durak[y].tur === 'ozel'); d.yer[0] = (i + 32) % 36; at(m, 0, 1, 3); return [d, i]; };
  let [d, i] = git('almanya'); expect(d.yer[0]).toBe(i + 4); [d, i] = git('ingiltere'); expect(d.yer[0]).not.toBe(i); expect(TAHTALAR.ingiltere.durak[d.yer[0]].tur).toBe('ozel');
  [d] = git('misir'); expect(d.pul[0]).toBeGreaterThan(1800); [d] = git('japonya'); expect(d.pul).toEqual([1850, 1775, 1775]); [d] = git('amerika'); expect([1920, 1760]).toContain(d.pul[0]); [d] = git('italya'); expect(d.pul[0]).not.toBe(1800);
});
test('tahtası yazılı olmayan eski oyun Anadolu tahtasıyla sürer', () => { const m = kur(); delete m.d.tahta; delete m.ayar.tahta; at(m, 0, 1, 3); expect(m.d.yer[0]).toBe(4); expect(masaGorunumu(m, 0).g.durum).toContain('Ayder satılık'); });
