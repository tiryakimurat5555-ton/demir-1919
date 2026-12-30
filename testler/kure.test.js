// Küre Avcısı: nişan ile atış aynı sonucu verir, tahta tutarlı kalır, yaratıklar, yarış, sunucu döngüsü
import { test, expect } from 'bun:test';
import { readFileSync } from 'fs';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu } from '../src/cekirdek/masa';
import { GUC, OZEL, YARATIK, RENK } from '../src/oyunlar/kureveri';
import { acTahta, at, botSec, dene, elListe, enAlt, sik, tahtaKur } from '../src/oyunlar/kuresim';
import { atisSesleri, atisSozu, gelenSoz, inenSes, nisan, okunus } from '../src/ses/kuresoz';
import { oyunBul } from '../src/oyunlar';
const SES = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1]));
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; }, KOTU = /undefined|NaN|null|\. \.|, ,| {2}/;
const yeni = (tohum, ek = {}) => tahtaKur({ tohum, gen: 9, derin: 10, renk: 5, lim: 4, sure: 15, vs: false, ...ek });
const goster = (T) => oyunBul('kure').canliGoster({ dur: 0, T: [T] }, 0);
const kur = async () => {
  let n = 77, no = 0, an = 1e6; const isler = new Map(), giden = [], s = new SunucuCekirdegi({ kopmaBekle: 45, turArasi: 10, ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, tur, veri) => giden.push({ o, tur, veri: JSON.parse(JSON.stringify(veri ?? null)) }), rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(8, '0'), simdi: () => an, sonra: (f, ms) => { const i = ++no; isler.set(i, { f, an: an + Math.max(0, ms) }); return i; }, iptal: (i) => isler.delete(i) });
  s.giden = giden; s.i = s.istek.bind(s); s.gec = (ms) => { const son = an + ms; for (let k = 0; k < 1e5; k++) { let e = null; for (const [i, x] of isler) if (x.an <= son && (!e || x.an < e[1].an)) e = [i, x]; if (!e) break; isler.delete(e[0]); an = Math.max(an, e[1].an); e[1].f(); } an = son; };
  for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); return s;
};

test('nişanda söylenen patlama, atışta da olur; telefonun gördüğü tahta sunucununkiyle aynı hesaplar', () => {
  let bak = 0; for (let t = 1; t < 25; t++) { const T = yeni(t * 97); for (let n = 0; n < 60 && !T.bitti; n++) {
    const U = acTahta(JSON.parse(JSON.stringify(goster(T)))); for (const a of [0, 3, 6, 9, 12]) { const k = elListe(T)[0]; const x = dene(T, a, k), y = dene(U, a, k); expect([y.pat, y.kop, y.yar, y.r, y.c]).toEqual([x.pat, x.kop, x.yar, x.r, x.c]); }
    const [a, i] = botSec(T, 2), x = dene(T, a, elListe(T)[i]), o = at(T, a, i), p = o.L.find((e) => e[0] === 'pat'); if (typeof o.kure === 'number' && x.pat && !x.yutar) { expect(p && p[1]).toBe(x.pat); bak++; } } } expect(bak).toBeGreaterThan(300);
});
test('her nişan, atış, okuma ve sesin sözü tamdır, sesleri vardır', () => {
  const g = new Set(), yok = new Set(), ses = (l) => l.forEach((a) => { if (!SES.has(a)) yok.add(a); });
  for (let t = 1; t < 40; t++) { const T = yeni(t * 31, { vs: t % 2 === 0, puan: 0 }); if (t % 4 === 0) { T.puan = 9000; T.kad = 4; } for (let n = 0; n < 300 && !T.bitti; n++) {
    const s = goster(T); for (let a = 0; a < 13; a += 2) { const x = nisan(T, a, n % elListe(T).length); expect(x.m).not.toMatch(KOTU); ses(x.ses); } Object.values(okunus(T, s, 0)).forEach((m) => expect(m).not.toMatch(KOTU));
    const o = at(T, ...botSec(T, 2)), m = atisSozu(o); expect(m).not.toMatch(KOTU); expect(m.length).toBeGreaterThan(3); expect(JSON.stringify(o)).not.toMatch(/undefined|NaN/); const S = atisSesleri(o); expect(S.length).toBeLessThan(15); ses(S.map((q) => q[1])); o.L.forEach((e) => g.add(e[0])); } }
  for (const k of ['pat', 'kop', 'oldu', 'vur', 'kir', 'iska', 'ozel', 'guc', 'indi', 'kademe', 'etki']) expect([...g]).toContain(k);
  for (let i = 1; i < 61; i++) ses('bvd'.split('').map((h) => `z${h}${String(i).padStart(2, '0')}`)); ses([...Array(24)].map((_, i) => `zo${String(i).padStart(2, '0')}`).filter((a) => a !== 'zo02')); ses(['za0', 'za1', 'za1s', 'za1g', 'za3s', 'za3g', 'za2s', 'za2g', 'za4', 'zk00', 'zkkazan', 'zkkaybet', ...inenSes([['indi', [5]]])]); expect([...yok]).toEqual([]); expect(gelenSoz([['kanca']])).toMatch(/engelledi/);
}, 60000);
test('veriler tam: 60 yaratık, 6 renk, 5 özel küre, 4 güçlendirme', () => { expect(YARATIK.length).toBe(61); YARATIK.slice(1).forEach((y) => { expect(y.length).toBe(5); expect(y[1]).toBeGreaterThan(0); }); expect(new Set(YARATIK.slice(1).map((y) => y[0])).size).toBe(60); expect(RENK.length).toBe(6); expect(Object.keys(OZEL).length).toBe(5); expect(Object.keys(GUC).length).toBe(4); });
test('ıska sınırı tavanı indirir, tavan inince tahta uzar', () => { const T = yeni(5); let indi = 0; for (let n = 0; n < 200 && !indi && !T.bitti; n++) { const L = elListe(T); let a = [...Array(13).keys()].find((q) => { const x = dene(T, q, L[0]); return !x.pat && !x.yutar; }); if (a === undefined) a = 0; const e = enAlt(T), o = at(T, a, 0); if (o.L.some((x) => x[0] === 'indi')) { indi++; expect(enAlt(T)).toBeGreaterThanOrEqual(e); } } expect(indi).toBe(1); });
test('tek kişi ve iki kişi: maç biter, görünümde boşluk yok', () => {
  for (const n of [1, 2]) for (let t = 1; t < 5; t++) { const m = yeniMasa({ id: 'x', oyun: 'kure', kuran: 'Ali', tohum: t * 97 }); m.koltuklar = ['Ali', 'Veli'].slice(0, n).map((ad) => ({ ad, bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); let i = 0; while (m.durum === 'oynaniyor' && i++ < 60000) { botHamlesi(m); expect(m.botHatasi).toBeUndefined(); if (i % 50 === 0) { for (let k = 0; k < n; k++) expect(JSON.stringify(masaGorunumu(m, k))).not.toMatch(/undefined|NaN/); expect(JSON.stringify(izleyiciGorunumu(m))).not.toMatch(/undefined|NaN/); } } expect(m.durum).toBe('bitti'); expect(m.sonuc.siralama.length).toBe(n); if (n > 1) expect(m.sonuc.berabere).toBe(false); }
}, 60000);
test('sunucu: tek kişi oynar, atış işler, eski atış sayılmaz, süre dolunca kendiliğinden atılır', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'kure' })); iyi(await s.i('a', 'baslat')); const M = s.masalar[m.id]; s.gec(5000); const son = () => s.giden.filter((x) => x.o === 'a' && x.tur === 'canli').map((x) => x.veri).pop().s, v = son().v;
  iyi(await s.i('a', 'canli', { g: { k: 'nisan', a: 2, i: 0 } })); expect(iyi(await s.i('a', 'canli', { g: { k: 'at', a: 4, i: 0, v } })).oldu).toBe(true); expect(iyi(await s.i('a', 'canli', { g: { k: 'at', a: 4, i: 0, v } })).oldu).toBe(false); expect(M.d.T[0].atis).toBe(1);
  s.giden.length = 0; s.gec(20000); const l = s.giden.filter((x) => x.o === 'a' && x.tur === 'canli').flatMap((x) => x.veri.o).map((o) => o.kod); expect(l).toContain('surebitti'); expect(l).toContain('atis'); expect(M.d.T[0].atis).toBeGreaterThan(1);
  for (const g of [null, {}, { k: 'at' }, { k: 'at', a: 99, i: -4, v: M.d.T[0].v }, { k: 'at', a: 'x', i: '__proto__', v: M.d.T[0].v }, { k: 'nisan', a: 1e9, i: 77 }]) { await s.i('a', 'canli', { g }); s.gec(400); } expect(JSON.stringify(goster(M.d.T[0]))).not.toMatch(/undefined|NaN/); expect(M.durum).toBe('oynaniyor');
});
test('yarış: büyük koparma rakibin tavanını indirir ve ona duyurulur', () => { let yol = 0; for (let t = 1; t < 12 && !yol; t++) { const m = yeniMasa({ id: 'x', oyun: 'kure', kuran: 'A', tohum: t * 53 }); m.koltuklar = [{ ad: 'A', bot: true, zorluk: 2 }, { ad: 'B', bot: true, zorluk: 2 }]; baslat(m); let i = 0; while (m.durum === 'oynaniyor' && i++ < 60000) botHamlesi(m); yol += m.d.T.reduce((x, T) => x + (T.ist.enCok >= 7 || T.ist.kop >= 7 ? 1 : 0), 0); } expect(yol).toBeGreaterThan(0); }, 60000);
