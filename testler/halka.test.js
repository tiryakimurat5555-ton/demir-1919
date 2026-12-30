// Halka İmparatorluğu: dönen halkalar, çözüm sırası, gizli plan, ritüel, binicilik, düello, bilgisayar oyunları
import { test, expect } from 'bun:test';
import { yeniMasa, baslat, botHamlesi, hamleYap, baglam, masaGorunumu, izleyiciGorunumu } from '../src/cekirdek/masa';
import { _hamleler, _tahtDustu, aci, acifark, karsisi, TIP } from '../src/oyunlar/halkakural';
import { BUYU, DILIM, KART, KULE, OLAY, SAYI } from '../src/oyunlar/halkaveri';
import { adimlar, sonOperasyon } from '../src/ses/rapor';
const kur = (n = 2, ayar = {}, tohum = 5) => { const m = yeniMasa({ id: 'x', oyun: 'halka', kuran: 'A0', tohum, ayar: { rol: 'kuran', ...ayar } }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: `A${i}`, bot: true, zorluk: 1 })); baslat(m); return m; };
const y = (m, k, h) => expect(hamleYap(m, k, h)).toBe(''), sec = (m, l) => l.forEach((x, k) => y(m, k, { k: 'lider', x })), bitir = (m) => m.d.s.forEach((s, k) => { if (m.d.asama === 'plan' && !s.elendi && !s.bitti) y(m, k, { k: 'bitir' }); });
const hazir = (n = 2, ayar, l = ['kral', 'kral', 'kralice', 'kral']) => { const m = kur(n, ayar); sec(m, l.slice(0, n)); m.d.s.forEach((s) => { s.mana = 10; }); return m; }, olaysiz = (m) => { m.d.tur = 3; m.d.olay = -1; };
const birim = (m, t, h, p, ek = {}) => { const x = TIP[t], u = { no: ++m.d.no, k: 1, t, can: x.can, tam: x.can, h, p, geldi: 0, son: 99, ...ek }; m.d.B.push(u); return u; }, sozler = (m, bas = 0) => m.olaylar.filter((o) => o.no > bas).map((o) => o.m || Object.values(o.ozel || {})[0]);

test('halkalar 12, 8, 4 dilimdir, karşılıklar her dilimi tutar, sayılar uyar', () => {
  const m = kur(); expect(m.d.R.map((x) => x.length)).toEqual(SAYI); expect(new Set(m.d.R[0].map((_, p) => karsisi(0, p))).size).toBe(8); expect(new Set(m.d.R[1].map((_, p) => karsisi(1, p))).size).toBe(4); for (let p = 0; p < 12; p++) expect(acifark(aci(0, p), aci(1, karsisi(0, p)))).toBeLessThan(31);
  expect([KULE.length, KART.length, OLAY.length, Object.keys(BUYU).length, Object.keys(DILIM).length]).toEqual([8, 20, 18, 10, 15]); expect(Object.keys(TIP).filter((x) => x[0] === 'd').length).toBe(12); expect(Object.keys(TIP).filter((x) => x[0] === 'e').length).toBe(4);
});
test('halka dönünce üstündekiler birlikte döner, aynı halka art arda dönmez, çapa kilitler', () => {
  const m = hazir(); olaysiz(m); const u = birim(m, 'b0', 0, 4, { dur: 99 }), z = m.d.R[0][4]; z.d = 0; y(m, 0, { k: 'cevir', h: 0, y: 1 }); bitir(m); expect(u.p).toBe(5); expect(m.d.R[0][5]).toBe(z); expect(_hamleler(m.d, 0).some((h) => h.k === 'cevir' && h.h === 0)).toBe(false);
  m.d.olay = -1; m.d.s[1].mana = m.d.s[0].mana = 10; const R = m.d.R[1].slice(); y(m, 1, { k: 'yet', x: 'capa', h: 1 }); y(m, 0, { k: 'cevir', h: 1, y: -1 }); bitir(m); expect(m.d.R[1]).toEqual(R);
});
test('plan gizlidir ve geri alınır; mana ve kart geri gelir', () => {
  const m = hazir(); const on = JSON.parse(JSON.stringify({ ...m.d.s[0], geri: 0 })); y(m, 0, { k: 'kule', i: 3, h: 0, p: m.d.R[0].findIndex((c) => !c.kule) }); expect(m.d.s[0].mana).toBe(7); const g = JSON.stringify(masaGorunumu(m, 1)); expect(g).not.toContain('Plan 1'); expect(g).not.toMatch(/Planlandı/); expect(m.d.R[0].some((c) => c.kule)).toBe(false); y(m, 0, { k: 'geri' }); expect({ ...m.d.s[0], geri: 0 }).toEqual(on);
  m.d.R[0][3].duvar = 1; expect(JSON.stringify(masaGorunumu(m, 1).g)).not.toContain('Görünmez duvar var'); expect(JSON.stringify(masaGorunumu(m, 0).g)).toContain('Görünmez duvar var');
});
test('ritüel üç turda dilimi yıkar; patlayacağı tur halka dönerse boşa gider', () => {
  for (const don of [0, 1]) { const m = hazir(); m.d.R[1][0].kule = null; m.d.R.flat().forEach((c) => { c.kule = null; c.sov = []; if (c.z === 'catlak') c.z = 'acik'; }); y(m, 1, { k: 'rituel', h: 0, p: 2 }); const c = m.d.R[0][2]; for (let t = 0; t < 3; t++) { m.d.olay = -1; m.d.s.forEach((s) => { s.mana = 10; }); if (t === 2 && don) y(m, 0, { k: 'cevir', h: 0, y: 1 }); bitir(m); } expect(m.d.rit.length).toBe(0); expect(c.d).toBe(don ? c.tam : 0); }
});
test('yürüyen gedikten turda bir halka girer; görünmez duvar durdurur; uçan ilk inişte orta halkayı geçmez', () => {
  const m = hazir(); olaysiz(m); m.d.R.flat().forEach((c) => { c.kule = null; c.sov = []; c.d = 0; }); m.d.kislaSay = -50; const u = birim(m, 'b0', -1, 0), e = birim(m, 'e2', -1, 6); bitir(m); expect(u.h).toBe(0); expect(e.h).toBe(1); m.d.olay = -1; m.d.R[1][0].duvar = 1; bitir(m); expect(u.h).toBe(0); expect(u.can).toBe(17); expect(e.h).toBe(2); const t = m.d.taht; m.d.olay = -1; bitir(m); expect(u.h).toBe(1); expect(m.d.taht).toBeLessThan(t);
});
test('ehlileştirme ağdakinde kolaylaşır, binicili uçan ehlileşmez', () => {
  let n = 0; for (let t = 0; t < 40; t++) { const m = kur(2, {}, t * 31 + 3); sec(m, ['kral', 'kral']); olaysiz(m); m.d.s[0].mana = 10; m.d.R.flat().forEach((c) => { c.kule = null; }); const e = birim(m, 'e3', -1, 3, { ag: 3, dur: 3 }); y(m, 0, { k: 'buyu', x: 'evcil', u: e.no }); bitir(m); if (e.evcil) n++; } expect(n).toBeGreaterThan(28);
  const m = hazir(); olaysiz(m); const e = birim(m, 'e3', -1, 3, { bin: 1 }); y(m, 0, { k: 'buyu', x: 'evcil', u: e.no }); bitir(m); expect(e.evcil).toBe(undefined);
});
test('binek ölünce lider yere düşer, lider ölünce içerideki kazanır; üç kişide yalnız o oyuncu elenir', () => {
  const m = hazir(); olaysiz(m); const e = birim(m, 'd0', -1, 3, { bin: 1, can: 5 }); m.d.R[0][3].kule = { t: 1, can: 70, say: 0, sus: 0 }; bitir(m); expect(m.d.B.includes(e)).toBe(false); const l = m.d.B.find((u) => u.t === 'l0'); expect(l).toBeTruthy(); l.can = 1; m.d.olay = -1; bitir(m); expect(m.durum).toBe('bitti'); expect(m.sonuc.siralama[0].k).toBe(0);
  const q = hazir(3); olaysiz(q); birim(q, 'l0', -1, 3, { can: 1 }); q.d.R[0][3].kule = { t: 1, can: 70, say: 0, sus: 0 }; bitir(q); expect(q.durum).toBe('oynaniyor'); expect(q.d.s[1].elendi).toBe(1); y(q, 2, { k: 'bitir' });
});
test('taht düşünce düello: içerideki kazanırsa taht 45 ile kalır, ikinci kez düello olmaz', () => {
  const ac = (ayar) => { const m = hazir(2, ayar); olaysiz(m); m.d.taht = 5; m.d.R[2].forEach((c) => { c.kule = null; c.sov = []; }); m.d.R[1].forEach((c) => { c.sov = []; }); birim(m, 'd7', 2, 1); bitir(m); return m; }; const m = ac(); expect(m.d.asama).toBe('duello'); for (let i = 0; i < 3 && m.d.asama === 'duello'; i++) { y(m, 0, { k: 'duello', x: 'agir' }); expect(JSON.stringify(masaGorunumu(m, 1))).not.toContain('Ağır Darbe seçtin'); y(m, 1, { k: 'duello', x: 'kesik' }); } expect(m.d.taht).toBe(45); expect(m.d.asama).toBe('plan'); m.d.taht = 0; m.d.sonVuran = 1; expect(_tahtDustu(baglam(m))).toBe(true); expect(m.durum).toBe('bitti'); expect(m.sonuc.siralama[0].k).toBe(1);
  expect(ac({ duello: 'yok' }).sonuc.siralama[0].k).toBe(1);
});
test('son tur bitince içerideki kazanır; pakt iki taraf isteyince kurulur', () => {
  const m = hazir(2, { sinir: '16' }); m.d.tur = 16; m.d.olay = -1; bitir(m); expect(m.sonuc.siralama[0].k).toBe(0); const q = hazir(3); y(q, 1, { k: 'pakt', q: 2 }); y(q, 2, { k: 'pakt', q: 1 }); bitir(q); expect(q.d.s[1].pakt[2]).toBeGreaterThan(1); expect(_hamleler(q.d, 1).some((h) => h.k === 'sabotaj')).toBe(false);
});
test('botlar 2, 3 ve 4 kişi bitirir; ekrandaki her seçenek geçerlidir, sözlerde boşluk yoktur, rapor kısadır', () => {
  const kz = [0, 0]; for (let t = 1; t <= 24; t++) {
    const n = 2 + (t % 3), m = kur(n, { rol: 'sira' }, t * 131); let c = 0, tur = 1; while (m.durum === 'oynaniyor' && c++ < 900) {
      if (c % 5 === 0) for (let k = 0; k < n; k++) { const g = masaGorunumu(m, k).g, L = _hamleler(m.d, k).map((h) => JSON.stringify(h)), gez = (l) => l.flatMap((o) => [o, ...gez(o.secenek || [])]); const og = g.bolgeler.flatMap((b) => gez(b.ogeler || [])); og.forEach((o) => { expect(`${o.e} ${o.deger || ''}`).not.toMatch(/undefined|null|NaN|\[object|\/| {2}/); if (o.h) expect(L).toContain(JSON.stringify(o.h)); }); const G = new Set([...og, ...g.eylemler].filter((o) => o.h).map((o) => JSON.stringify(o.h))); if (m.d.asama === 'plan') L.forEach((h) => expect(G.has(h)).toBe(true)); (g.okumalar || []).forEach((x) => expect(x[1]).not.toMatch(/undefined|null|NaN|\//)); expect(g.durum).not.toMatch(/undefined|NaN/); }
      const no = m.no; botHamlesi(m); sozler(m, no).forEach((x) => expect(x).not.toMatch(/undefined|null|NaN|\[object|\/| {2}|: :/)); if (m.d.tur !== tur) { tur = m.d.tur; expect(adimlar(sonOperasyon(masaGorunumu(m, 0).olaylar), 'halka').length).toBeLessThan(45); }
    }
    expect(m.durum).toBe('bitti'); kz[m.sonuc.siralama[0].k === m.d.ic ? 0 : 1]++; izleyiciGorunumu(m);
  } expect(kz[0]).toBeGreaterThan(3); expect(kz[1]).toBeGreaterThan(3);
}, 120000);
test('her olayın sesi ses tarifinde vardır', async () => {
  const oku = async (a) => (await Bun.file(new URL(a, import.meta.url)).text()), l = new Set((await oku('../araclar/stable-audio/halka.txt')).split('\n').filter((x) => x && x[0] !== '#').map((x) => x.split('|')[0])), k = await oku('../src/oyunlar/halkakural.js'); [...k.matchAll(/'(rh[a-z]+\d*)'/g)].forEach((x) => expect(l.has(x[1])).toBe(true)); Object.values(TIP).forEach((x) => { expect(l.has(x.ses)).toBe(true); expect(l.has(x.ol)).toBe(true); }); for (let i = 0; i < 20; i++) expect(l.has(`rhkart${i}`)).toBe(true); for (let i = 0; i < 18; i++) expect(l.has(`rholay${i}`)).toBe(true);
});
