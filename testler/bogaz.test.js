// Yılan Boğazı: şartnamedeki kesin değerler ve sınırlar (belgeler/YILAN-BOGAZI*.md)
import { test, expect } from 'bun:test';
import { readFileSync } from 'fs';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, baglam } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
import { GOREV, HARITA, KART, KOMUTAN, OLAY, SALDIRI, SOS } from '../src/oyunlar/bogazveri';
const O = oyunBul('bogaz'), oku = (a) => readFileSync(new URL(`../belgeler/YILAN-BOGAZI${a}.md`, import.meta.url), 'utf8');
const sakin = { iklim: 'kapali', sos: 'kapali', kuresel: 'kapali' };
function kur(h, x = {}, ayar = sakin) {
  const m = yeniMasa({ id: 'x', oyun: 'bogaz', kuran: 'a', ayar, tohum: 5 }); m.koltuklar = h.map((_, i) => ({ ad: `Oyuncu${i}`, h: `o${i}` })); expect(baslat(m)).toBeFalsy(); h.forEach((k, i) => expect(hamleYap(m, i, { k: 'komutan', x: k })).toBeFalsy());
  const d = m.d; Object.assign(d, { engel: {}, mayin: [], olay: -1, turNo: 2, bas: 0, sira: 0 }); d.s.forEach((s, i) => Object.assign(s, { soru: [], el: [], gorev: 0, cp: 20, mu: 12, xp: 0, hazir: 0, can: 30, tam: 30, bedMayin: 0, ...(x[i] || {}) })); d.goz = d.s.map((s) => ({ yer: s.yer, cep: s.cep, can: s.can, klk: s.klk, cp: s.cp, mu: s.mu, sv: s.sv, el: [], son: '' })); return m;
}
const l = (m, k = m.d.sira) => O.hamleler(m.d, k, baglam(m)), yap = (m, k, ...h) => h.forEach((x) => expect(hamleYap(m, k, x)).toBeFalsy()), dur = { k: 'git', n: 0 }, son = { k: 'kilitle' };
const tur = (m, a, c = []) => { yap(m, 0, dur, ...a, son); yap(m, 1, ...(c.some((h) => h.k === 'git') ? [] : [dur]), ...c, son); return m.d.s; };
const yak = (n, x = {}, y = {}) => [{ yer: 9, ...x }, { yer: 9 + n, ...y }], fuze = { k: 'sal', t: 'fuze', h: 1 }, sal = (t) => ({ k: 'sal', t, h: 1 }), sav = (t) => ({ k: 'sav', t });
const zar = (m) => { m.d.olay = -1; }; // yol olayı yeni turda çıkar, operasyonu etkilemez

test('katalog: harita, birimler, komutanlar, kartlar şartnamedeki gibi', () => {
  expect([HARITA[35].length - 1, HARITA[41].length - 1, Object.keys(KOMUTAN).length, Object.keys(KART).filter((c) => c[0] === 'y').length, Object.keys(KART).filter((c) => c[0] === 'm').length, OLAY.length, SOS.length, GOREV.length]).toEqual([35, 41, 10, 36, 20, 10, 10, 10]); expect(HARITA[35][18][1]).toBe('ada'); expect(HARITA[41][21][1]).toBe('ada'); expect(HARITA[35].map((q, i) => (q && q[1] === 'cep' ? i : 0)).filter(Boolean)).toEqual([6, 11, 15, 21, 25, 30]);
  const K = oku('-KARTLAR'), kom = [...K.matchAll(/`(\d+) HP \| Motor (\d), Radar (\d), Silah (\d).*? \| (\d) CP, (\d) Mühimmat`/g)].map((x) => x.slice(1).map(Number)); expect(Object.values(KOMUTAN).map((h) => [h.can, h.mod.motor, h.mod.radar, h.mod.silah, h.cp, h.mu])).toEqual(kom);
  const b4 = K.split('## 4. 24')[1].split('## 4B')[0]; for (const x of b4.matchAll(/^(\d+)\. (.+?) \(`(\d) CP(?: \| (\d) Müh)?`\)/gm)) expect([+x[1], ...KART[`y${x[1]}`].slice(2, 4)]).toEqual([+x[1], +x[3], +(x[4] || 0)]);
  expect(Object.values(SALDIRI).map((x) => x.slice(1, 5))).toEqual([[3, 3, 32, 5], [5, 2, 22, 5], [4, 2, 12, 6], [2, 1, 10, 2], [2, 0, 6, 3]]);
});
test('hasarlar: füze 5, hayalet 5, bombardıman 6, avcı 2, İHA 3; yakında 1 fazla', () => { for (const [t, n, v] of [['fuze', 16, 5], ['hayalet', 16, 5], ['bomba', 10, 6], ['avci', 10, 2], ['iha', 5, 4], ['bomba', 5, 7]]) { const s = tur(kur(['amiral', 'amiral'], yak(n)), [sal(t)]); expect([t, s[1].can]).toEqual([t, 30 - v]); } });
test('savunmalar: karıştırıcı ve yem füzeyi, devriye uçağı, batarya bombardımanı durdurur; hayalet bataryaya görünmez, İHA 1 geçirir', () => {
  for (const [t, z, v] of [['fuze', 'jammer', 0], ['fuze', 'yem', 0], ['fuze', 'devriye', 5], ['fuze', 'sam', 0], ['hayalet', 'sam', 5], ['hayalet', 'devriye', 0], ['bomba', 'sam', 0], ['bomba', 'devriye', 0], ['bomba', 'jammer', 6], ['avci', 'sam', 2], ['avci', 'yem', 0]]) { const s = tur(kur(['amiral', 'amiral'], yak(10)), [sal(t)], [sav(z)]); expect([t, z, s[1].can]).toEqual([t, z, 30 - v]); }
  expect(tur(kur(['amiral', 'amiral'], yak(5)), [sal('iha')], [sav('sam')])[1].can).toBe(29); expect(tur(kur(['iha', 'amiral'], yak(5)), [sal('iha')], [sav('sam')])[1].can).toBe(28);
});
test('avcı devriyeyi düşürür, arkadaki bombardıman geçer', () => { const s = tur(kur(['amiral', 'amiral'], yak(10)), [sal('avci'), sal('bomba')], [sav('devriye')]); expect(s[1].can).toBe(24); });
test('en çok iki saldırı, iki savunma, bir füze; Aras üç İHA, Füze Komutanı iki füze', () => {
  const m = kur(['amiral', 'amiral'], yak(5)); yap(m, 0, fuze); expect(l(m).some((h) => h.k === 'sal' && h.t === 'fuze')).toBe(false); yap(m, 0, sal('iha')); expect(l(m).some((h) => h.k === 'sal')).toBe(false); yap(m, 0, sav('sam'), sav('sam')); expect(l(m).some((h) => h.k === 'sav')).toBe(false); yap(m, 0, { k: 'sil', a: 'sal', i: 0 }); expect(l(m).some((h) => h.k === 'sal' && h.t === 'fuze')).toBe(true);
  const n = kur(['iha', 'fuze'], yak(5)); yap(n, 0, sal('iha'), sal('iha'), sal('iha')); expect(l(n).some((h) => h.k === 'sal')).toBe(false); expect(l(n).some((h) => h.t === 'bomba')).toBe(false); yap(n, 0, son); yap(n, 1, { k: 'sal', t: 'fuze', h: 0 }, { k: 'sal', t: 'fuze', h: 0 });
});
test('menzil dışında kalan saldırı kalkmaz, bedeli geri verilir', () => { const m = kur(['amiral', 'amiral'], yak(15)), s = tur(m, [{ k: 'sal', t: 'bomba', h: 1 }]); expect([s[1].can, s[0].mu]).toEqual([30, 12]); });
test('hareket: 1 ücretsiz, 2 kare 1 komuta, geri 1 komuta; Amiral 2, Zırhlı 2, Abis 0; seçilmezse 1 kare', () => {
  for (const [h, n, c] of [['fuze', 2, 1], ['fuze', -1, 1], ['amiral', 2, 2], ['zirhli', 2, 2], ['abis', 2, 0], ['korsan', 2, 0], ['fuze', 1, 0]]) { const m = kur([h, 'fuze'], yak(20)); if (n !== 1) yap(m, 0, { k: 'git', n }); expect([h, n, m.d.s[0].cp]).toEqual([h, n, 20 - c]); yap(m, 0, son); yap(m, 1, dur, son); expect(m.d.s[0].yer).toBe(9 + n); }
  const m = kur(['fuze', 'fuze'], yak(20)); yap(m, 0, { k: 'git', n: 2 }, { k: 'git', n: 0 }); expect(m.d.s[0].cp).toBe(20);
});
test('mayın 2 hasar verir, geri iter; Abis 4; dost mayına basılmaz; en çok üç mayın', () => {
  for (const [h, v] of [['fuze', 2], ['abis', 4]]) { const m = kur(['fuze', h], yak(20)); m.d.mayin = [{ y: 10, kim: 1, bil: [] }]; yap(m, 0, son); yap(m, 1, dur, son); expect([m.d.s[0].yer, m.d.s[0].can, m.d.mayin.filter((q) => q.kim === 1).length]).toEqual([9, 30 - v, 0]); } const m = kur(['fuze', 'fuze'], yak(20)); m.d.mayin = [{ y: 10, kim: 0, bil: [] }, { y: 12, kim: 0, bil: [] }, { y: 13, kim: 0, bil: [] }]; expect(l(m).some((h) => h.k === 'mayin')).toBe(false); yap(m, 0, son); yap(m, 1, dur, son); expect(m.d.s[0].yer).toBe(10);
});
test('engeller: enkaz durdurur ve 1 komutaya temizlenir, bariyer 2 hasar verip kırılır, sis o tur durdurur', () => {
  let m = kur(['fuze', 'fuze'], yak(20)); m.d.engel = { 10: { t: 'enkaz', kim: -1, bil: [0] } }; expect(l(m).some((h) => h.k === 'temizle')).toBe(true); yap(m, 0, son); yap(m, 1, dur, son); expect(m.d.s[0].yer).toBe(9); m = kur(['fuze', 'fuze'], yak(20)); m.d.engel = { 10: { t: 'enkaz', kim: -1, bil: [0] } }; yap(m, 0, { k: 'temizle' }, son); yap(m, 1, dur, son); expect([m.d.s[0].yer]).toEqual([10]);
  m = kur(['fuze', 'fuze'], yak(20)); m.d.engel = { 10: { t: 'bariyer', kim: -1, bil: [] } }; yap(m, 0, son); yap(m, 1, dur, son); expect([m.d.s[0].yer, m.d.s[0].can, m.d.engel[10]]).toEqual([9, 28, undefined]); m = kur(['korsan', 'fuze'], yak(20)); m.d.engel = { 10: { t: 'sis', kim: -1, bil: [] } }; yap(m, 0, { k: 'git', n: 2 }, son); yap(m, 1, dur, son); expect(m.d.s[0].yer).toBe(10);
});
test('borda: ikisi 2 hasar alır ve geri seker; zırhlı 1 alır 3 vurur; gemiler birbirinden geçemez', () => {
  let m = kur(['fuze', 'fuze'], yak(2)); yap(m, 0, son); yap(m, 1, son); expect(m.d.s.map((s) => [s.yer, s.can])).toEqual([[9, 28], [11, 28]]); m = kur(['fuze', 'zirhli'], yak(2, {}, { klk: 0 })); yap(m, 0, son); yap(m, 1, son); expect(m.d.s[0].can).toBe(27); m = kur(['korsan', 'korsan'], yak(1)); yap(m, 0, { k: 'git', n: 2 }, son); yap(m, 1, son); expect(m.d.s[0].yer).toBeLessThan(m.d.s[1].yer);
  m = kur(['fuze', 'fuze'], yak(2), { ...sakin, borda: 'kapali' }); yap(m, 0, son); yap(m, 1, son); expect(m.d.s.map((s) => [s.yer, s.can])).toEqual([[9, 30], [11, 30]]);
});
test('ada: ilk varan alır, her tur 2 komuta ve 1 mühimmat gelir, rakibe 1 hasar; saldırıyla 8 canla el değiştirir; garnizon 2', () => {
  let m = kur(['fuze', 'fuze'], [{ yer: 17, mu: 0, cp: 0 }, { yer: 34 }]); yap(m, 0, son); yap(m, 1, dur, son); expect([m.d.ada.kim, m.d.s[1].can, m.d.s[0].mu, m.d.s[0].xp]).toEqual([0, 29, 5, 4]); m = kur(['fuze', 'fuze'], [{ yer: 9 }, { yer: 19 }]); Object.assign(m.d.ada, { kim: 1, can: 5 }); tur(m, [{ k: 'sal', t: 'fuze', y: 18 }]); expect([m.d.ada.kim, m.d.ada.can]).toEqual([0, 8]);
  m = kur(['fuze', 'fuze'], [{ yer: 17 }, { yer: 34 }]); m.d.ada.kim = 1; yap(m, 0, son); yap(m, 1, dur, son); expect([m.d.ada.kim, m.d.s[0].can]).toEqual([1, 27]);
});
test('cepler: içi bilinmez, ilk giren alır, konvoy 5. turda belirir', () => {
  const m = kur(['fuze', 'fuze'], [{ yer: 6, cp: 0, mu: 0 }, { yer: 34 }]); m.d.cep[0].t = 'tersane'; m.d.s[0].can = 20; expect(JSON.stringify(masaGorunumu(m, 0))).not.toContain('Gizli Tersane'); yap(m, 0, { k: 'git', n: 'cep' }, son); yap(m, 1, dur, son); expect([m.d.s[0].can, m.d.s[0].mu, m.d.cep[0].kapali]).toEqual([25, 6, true]);
  const n = kur(['fuze', 'fuze'], [{ yer: 11 }, { yer: 34 }]); Object.assign(n.d.cep[1], { t: 'konvoy', can: 10 }); expect(l(n).some((h) => h.k === 'sal' && h.y === 11)).toBe(false); n.d.turNo = 5; expect(l(n).some((h) => h.k === 'sal' && h.y === 11)).toBe(true); yap(n, 0, { k: 'git', n: 'cep' }, son); yap(n, 1, dur, son); expect(n.d.s[0].soru.some((q) => q.t === 'modul')).toBe(true);
});
test('kartlar: tamir, kalkan tavanı 8, itme, turbo, salvo, lazer kalkanı deler, dalış', () => {
  const oyna = (c, x = {}, a = {}, y = {}) => { const m = kur(['fuze', 'fuze'], yak(12, a, y)); m.d.s[0].el = [c]; tur(m, [{ k: 'kart', c, ...x }]); return m.d.s; }; expect(oyna('y1', {}, { can: 20 })[0].can).toBe(24); expect(oyna('y8', { h: 1 })[1].yer).toBe(23); expect(oyna('y2')[0].yer).toBe(11); expect(oyna('y3')[0].yer).toBe(7); expect(oyna('y24', { h: 1 })[1].can).toBe(24); expect(oyna('z4', { h: 1 }, {}, { klk: 8 })[1]).toMatchObject({ can: 23, klk: 8 }); expect(oyna('z2', {}, { klk: 5, can: 20 })[0]).toMatchObject({ klk: 8, can: 24 }); const s = oyna('z1', { h: 1 }); expect([s[1].can, s[1].emp]).toEqual([27, 1]);
  const m = kur(['amiral', 'abis'], yak(8)); m.d.s[1].el = ['m14']; tur(m, [sal('bomba'), sal('hayalet')], [{ k: 'kart', c: 'm14' }]); expect(m.d.s[1].can).toBe(25);
});
test('ultiler: 6. seviyede açılır, bir kez; kubbe hepsini siler, top 9, torpido 7, salvo 8', () => {
  const u = (h, n, x = { h: 1 }, a = [], c = []) => { const m = kur([h, 'amiral'], yak(n, { sv: 6, xp: 40 })); tur(m, [{ k: 'ulti', ...x }, ...a], c); expect(m.d.s[0].ulti).toBe(1); return m.d.s; }; const m = kur(['zirhli', 'fuze'], yak(9)); expect(l(m).some((h) => h.k === 'ulti')).toBe(false); expect(u('zirhli', 9)[1].can).toBe(21); expect(u('zirhli', 14)[1].can).toBe(30); expect(u('abis', 14)[1].can).toBe(23); const s = u('fuze', 14); expect([s[1].can, s[1].yer]).toEqual([22, 25]); expect(u('sam', 10, {}, [], [{ k: 'sal', t: 'bomba', h: 0 }, { k: 'sal', t: 'fuze', h: 0 }])[0].can).toBe(30); expect(u('iha', 16)[1].can).toBe(18);
});
test('modüller: silah menzili 3 uzatır, dron 4 ve 6 kareye uçar, zırhlının motoru 2 seviyedir', () => {
  const m = kur(['fuze', 'zirhli'], [{ yer: 7, mod: { motor: 1, radar: 1, silah: 1 } }, { yer: 34 }]), y = () => [...new Set(l(m).filter((h) => h.k === 'samandira').map((h) => h.y))].length; const bir = y(); m.d.s[0].mod.motor = 3; expect([bir, y()]).toEqual([2, 6]); yap(m, 0, { k: 'modul', m: 'radar' }); expect([m.d.s[0].mod.radar, m.d.s[0].cp]).toEqual([2, 17]); yap(m, 0, son); m.d.s[1].mod.motor = 2; expect(l(m).some((h) => h.k === 'modul' && h.m === 'motor')).toBe(false);
});
test('kaynak: komuta her tur 1 artar, 2 devreder, mühimmat 3 gelir ve tavanı 12, Siber 9', () => { const m = kur(['iklim', 'siber'], [{ yer: 1, cp: 7, mu: 11 }, { yer: 35, cp: 0, mu: 8 }]); yap(m, 0, dur, son); yap(m, 1, dur, son); expect([m.d.s[0].cp, m.d.s[0].mu, m.d.s[1].cp, m.d.s[1].mu]).toEqual([5 + 2 + 2, 12, 8, 9]); });
test('rakibin planı, eli, mayını ve görevi görünmez; plan sözleri yalnız sahibine gider', () => {
  const m = kur(['fuze', 'fuze'], yak(14)); m.d.s[0].el = ['y20']; m.d.s[0].gorev = 5; m.olaylar = []; const once = JSON.stringify(masaGorunumu(m, 1).g.bolgeler); yap(m, 0, fuze, sav('jammer'), { k: 'mayin', y: 10 }, { k: 'kart', c: 'y20' }, { k: 'zirh' }, { k: 'modul', m: 'motor' }); const g = masaGorunumu(m, 1); expect(JSON.stringify(g.g.bolgeler).replace(/Oynanmaz, /g, '')).toBe(once.replace(/Oynanmaz, /g, '')); expect(g.olaylar.filter((x) => x.m)).toEqual([]); expect(JSON.stringify(g)).not.toContain(GOREV[4][0]);
});
test('gözcü: rakibin planı kilitlenince görünür, hareket değiştirilebilir', () => { const m = kur(['fuze', 'fuze'], yak(14)); m.d.s[0].el = ['y21']; yap(m, 0, { k: 'kart', c: 'y21' }, son); yap(m, 1, dur, sav('jammer'), son); expect([m.d.asama, m.d.sira]).toEqual(['gozcu', 0]); expect(masaGorunumu(m, 0).g.durum).toContain('elektronik karıştırıcı'); yap(m, 0, { k: 'git', n: -1 }); expect(m.d.s[0].yer).toBe(8); });
test('batan kaybeder; tur sınırında canı çok olan, eşitse adayı tutan kazanır', () => {
  let m = kur(['fuze', 'fuze'], yak(15, {}, { can: 5 })); tur(m, [fuze]); expect([m.durum, m.sonuc.siralama[0].k]).toEqual(['bitti', 0]); m = kur(['fuze', 'fuze'], [{ yer: 5 }, { yer: 30, can: 20 }]); m.d.turNo = 16; tur(m, []); expect([m.durum, m.sonuc.siralama[0].k]).toEqual(['bitti', 0]); m = kur(['fuze', 'fuze'], [{ yer: 5 }, { yer: 30, can: 31, tam: 31 }]); m.d.turNo = 16; m.d.ada.kim = 0; tur(m, []); expect(m.sonuc.siralama[0].k).toBe(0);
});
test('tur arası: operasyon raporu ve canlar görünür', () => { const m = kur(['fuze', 'fuze'], yak(15)); tur(m, [fuze]); m.ara.son = 1; const g = masaGorunumu(m, 0); expect(g.g.oyuncular).toEqual(['30 can', '24 can']); expect(JSON.stringify(g.g.bolgeler)).toContain('hasar verdin'); });
test('botlar her ayarda oyunu bitirir, bütün kartlar ve olaylar işler, sözler düzgündür', () => {
  const soz = new Set(); for (let g = 0; g < 70; g++) {
    const n = g % 5 === 4 ? 4 : 2, m = yeniMasa({ id: 'x', oyun: 'bogaz', kuran: 'a', ayar: { boy: g % 3 ? '35' : '41', secim: ['serbest', 'yasak', 'ayna'][g % 3], sinir: ['12', '16', '0'][g % 3], borda: g % 4 ? 'acik' : 'kapali', cep: g % 2 ? 'gizli' : 'acik' }, tohum: g * 991 + 3 }); m.koltuklar = ['Ada', 'Bora', 'Cem', 'Ece'].slice(0, n).map((ad) => ({ ad, bot: true, zorluk: g % 2 })); baslat(m); let c = 0, no = 0;
    while (m.durum === 'oynaniyor' && c++ < 900) { botHamlesi(m); expect(m.botHatasi).toBeUndefined(); m.olaylar.forEach((x) => { if (x.no > no) for (const q of [x.m, ...Object.values(x.ozel || {})]) if (q) { soz.add(q); expect(q).not.toMatch(/undefined|NaN|, ,|^,|\.\./); } }); no = m.no; for (const s of m.d.s) { expect(s.cp >= 0 && s.mu >= 0 && s.can >= 0 && s.can <= s.tam && s.klk <= 8 && Number.isInteger(s.can + s.cp + s.mu)).toBe(true); expect(m.d.mayin.filter((q) => q.kim >= 0).length).toBeLessThanOrEqual(3 * n); } }
    expect(m.durum).toBe('bitti');
  }
  const hepsi = [...soz].join('\n'); Object.entries(KART).filter(([c]) => c[0] === 'y').forEach(([, x]) => expect(hepsi).toContain(x[0])); OLAY.forEach((x) => expect(hepsi).toContain(x[0]));
}, 120000);
test('iki yükseltme sorusu varken modüller dolarsa oyuncu seçeneksiz kalmaz', () => {
  const m = kur(['amiral', 'sam'], yak(20)); const s = m.d.s[0]; Object.keys(s.mod).forEach((x) => { s.mod[x] = 9; }); const [a] = Object.keys(s.mod); s.mod[a] = 1; s.soru = [{ t: 'modul' }, { t: 'modul' }]; let c = 0;
  while (s.soru.length && c++ < 9) { const h = l(m, 0); expect(h.length).toBeGreaterThan(0); expect(h[0].k).toBe('mod'); yap(m, 0, h[0]); } expect(s.soru.length).toBe(0); expect(l(m, 0).some((x) => x.k === 'kilitle')).toBe(true);
});
