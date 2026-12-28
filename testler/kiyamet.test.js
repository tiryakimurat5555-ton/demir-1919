// Kıyamet Meydanı: canlı dövüş, sunucu döngüsü, kopan ve ayrılan oyuncu, rol değişimi
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu } from '../src/cekirdek/masa';
import * as S from '../src/oyunlar/kiyametsim';
import { ARENA, BOSS, DUYURU, ESYA, KAHRAMAN, RUN, TARZ } from '../src/oyunlar/kiyametveri';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const soz = (o, w) => { const x = DUYURU[o.kod][w ? 'b' : 'h']; return typeof x === 'function' ? x(o.p || {}) : x; };
const A = Object.keys(ARENA), T = Object.keys(TARZ), E = Object.keys(ESYA), R = Object.keys(RUN);
const yeni = (ek = {}) => S.kur({ tohum: 7, kahraman: 'okcu', imza: 'a', ulti: 'd', tarz: 'parry', esya: ['sifa', 'enerji'], run: 'kanama', boss: 'ejder' in BOSS ? 'ejder' : Object.keys(BOSS)[0], ofke: 'c', arena: 'normal', sure: 240, parry: 0.38, haz: 1, mod: 'duello', ...ek });
const ilerlet = (c, sn) => { const l = []; for (let i = 0; i < Math.round(sn * 20) && !c.bitti; i++) { S.adim(c); l.push(...c.ol); c.ol = []; } return l; };
const kodlar = (l) => l.map((o) => o.kod);
// Her kahraman, boss, arena, tarz, eşya ve rün en az birkaç kez görünsün
const maclar = function* (kat) { let n = 0; for (const a in KAHRAMAN) for (const b in BOSS) for (let i = 0; i < kat; i++) { n++; yield [n, S.kur({ tohum: n * 7919 + 13, kahraman: a, imza: 'ab'[n % 2], ulti: 'de'[(n >> 1) % 2], tarz: T[n % T.length], esya: [E[n % E.length], E[(n + 1 + (n >> 3)) % E.length]], run: R[n % R.length], boss: b, ofke: 'cd'[(n >> 2) % 2], arena: A[(n * 3 + i) % A.length], sure: 240, parry: 0.38, haz: 1, mod: n % 5 ? 'duello' : 'dalga' })]; } };
const kur = async () => {
  let n = 77, no = 0, an = 1e6; const isler = new Map(), giden = [], s = new SunucuCekirdegi({ kopmaBekle: 45, turArasi: 10, ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, tur, veri) => giden.push({ o, tur, veri: JSON.parse(JSON.stringify(veri ?? null)) }), rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(8, '0'), simdi: () => an, sonra: (f, ms) => { const i = ++no; isler.set(i, { f, an: an + Math.max(0, ms) }); return i; }, iptal: (i) => isler.delete(i) });
  s.giden = giden; s.i = s.istek.bind(s); s.gec = (ms) => { const son = an + ms; for (let k = 0; k < 1e5; k++) { let e = null; for (const [i, x] of isler) if (x.an <= son && (!e || x.an < e[1].an)) e = [i, x]; if (!e) break; isler.delete(e[0]); an = Math.max(an, e[1].an); e[1].f(); } an = son; };
  for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); return s;
};
const secildi = async (s, m) => { const M = s.masalar[m.id]; for (let i = 0; i < 14 && !M.d.c; i++) { const k = M.koltuklar[M.d.sira]; if (k.bot) s.gec(5000); else iyi(await s.i({ ahmet: 'a', bahar: 'b' }[k.h], 'hamle', { h: masaGorunumu(M, M.d.sira).g.bolgeler.find((b) => (b.ogeler || []).some((x) => x.h)).ogeler.find((x) => x.h).h })); } expect(M.d.c).toBeTruthy(); return M; };
const ikili = async () => { const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'kiyamet' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); return [s, m, await secildi(s, m)]; };

test('her eşleşme biter, sözlerde boşluk yoktur, iki taraf da kazanır', () => {
  const kz = { H: 0, B: 0 };
  for (const [n, c] of maclar(3)) { let i = 0; while (!c.bitti && i++ < 30000) { S.botDovus(c, 'H', n % 3); S.botDovus(c, 'B', (n >> 2) % 3); S.adim(c); for (const o of c.ol) { expect(DUYURU[o.kod]).toBeDefined(); for (const w of [0, 1]) if (o.kime === undefined || o.kime === w) expect(soz(o, w)).not.toMatch(/undefined|NaN|null/); } c.ol = []; if (i % 40 === 0) for (const w of [0, 1]) expect(JSON.stringify(S.goster(c, w))).not.toMatch(/NaN|undefined/); } expect(c.bitti).toBeTruthy(); kz[c.bitti.w]++; }
  expect(kz.H).toBeGreaterThan(80); expect(kz.B).toBeGreaterThan(60);
}, 90000);
const saldiriAn = (boss, g, onceki) => { const c = yeni({ boss }); c.B.en = 100; ilerlet(c, 5); c.B.bek = {}; if (onceki) onceki(c); expect(S.girdi(c, 'B', { k: 'saldir', ...g })).toBe(true); return c; };
const vurana = (c) => { const l = []; while (c.tel || c.hukum.length) l.push(...ilerlet(c, 0.05)); return l; };
const b0 = Object.keys(BOSS)[0];
test('yana kaçan, zıplayan ve eğilen kurtulur; yerinde kalan hasar alır', () => {
  for (const [i, k] of [['savur', 'sol'], ['supur', 'zipla'], ['yuksek', 'egil']]) for (const kac of [0, 1]) {
    const c = saldiriAn(b0, { i, s: 1 }, (x) => { x.H.uzak = 0; }); while (c.tel && c.tel.kalan > 0.3) ilerlet(c, 0.05); if (kac) expect(S.girdi(c, 'H', { k })).toBe(true); const can = c.H.can, l = kodlar(vurana(c)); expect(l.includes('kacti')).toBe(!!kac); expect(c.H.can < can).toBe(!kac); }
  const c = saldiriAn(b0, { i: 'supur' }, (x) => { x.H.uzak = 1; }); expect(kodlar(vurana(c))).toContain('kacti');
});
test('parry yalnız pencerede tutar; erken kalkan blok olur; darbeden az sonra gelen kaçış da sayılır', () => {
  for (const [kalan, d, kod] of [[0.2, 0.2, 'parry'], [0.9, 0.9, 'blok'], [0.6, 0.2, 'blok']]) { const c = saldiriAn(b0, { i: 'savur', s: 1 }); while (c.tel.kalan > kalan) ilerlet(c, 0.05); S.girdi(c, 'H', { k: 'kalkan', v: 1, no: c.tel.no, ...(kod === 'parry' ? { d } : {}) }); const l = kodlar(vurana(c)); expect(l).toContain(kod); if (kod === 'parry') { expect(c.B.sersem).toBeGreaterThan(1.5); S.girdi(c, 'H', { k: 'vur' }); expect(kodlar(c.ol)).toContain('kritik'); } }
  const c = saldiriAn(b0, { i: 'savur', s: 1 }); while (c.tel) ilerlet(c, 0.05); expect(c.hukum.length).toBe(1); ilerlet(c, 0.1); S.girdi(c, 'H', { k: 'sol' }); expect(kodlar(vurana(c))).toContain('kacti');
  // Telefon gerçekte olandan çok uzak bir an söylerse sunucu inanmaz
  const e = saldiriAn(b0, { i: 'firlat', s: 1 }); while (e.tel.kalan > 0.8) ilerlet(e, 0.05); S.girdi(e, 'H', { k: 'kalkan', v: 1, no: e.tel.no, d: 0.1 }); expect(kodlar(vurana(e))).not.toContain('parry');
});
test('boss kilitlendikten sonra 5 saniye dirençlidir; parça kırılınca o saldırı kapanır; bot gücü işe yarar', () => {
  const c = yeni({ kahraman: 'buyucu' }); ilerlet(c, 5); const parry = () => { c.B.bek = {}; c.B.en = 100; c.B.dinlen = 0; c.H.kalkanBek = 0; c.H.s = 1; S.girdi(c, 'B', { k: 'saldir', i: 'savur', s: 1 }); while (c.tel.kalan > 0.2) ilerlet(c, 0.05); S.girdi(c, 'H', { k: 'kalkan', v: 1, no: c.tel.no, d: 0.2 }); const l = kodlar(vurana(c)); S.girdi(c, 'H', { k: 'kalkan', v: 0 }); return l; };
  expect(parry()).toContain('parry'); ilerlet(c, 3); expect(c.B.sersem).toBe(0); expect(c.B.direnc).toBeGreaterThan(3); expect(parry()).toContain('parrykilitsiz');
  c.B.kirik[1] = 1; c.B.dinlen = 0; c.B.sira = []; c.B.en = 100; expect(S.girdi(c, 'B', { k: 'saldir', i: 'supur' })).toBe(false); expect(kodlar(c.ol)).toContain('kirik');
});
test('gücü ve ultisi yetmeyen yapamaz, bilinmeyen istek hiçbir şeyi bozmaz', () => {
  const c = yeni(); ilerlet(c, 5); expect(S.girdi(c, 'H', { k: 'ulti' })).toBe(false); c.H.guc = 5; expect(S.girdi(c, 'H', { k: 'zipla' })).toBe(false); expect(S.girdi(c, 'H', { k: 'alan' })).toBe(false); for (const g of [null, {}, { k: 'esya', i: 9 }, { k: 'esya', i: 'x' }, { k: 'saldir', i: 'savur' }, { k: '__proto__' }]) expect(!!S.girdi(c, 'H', g)).toBe(false);
  for (const g of [{ k: 'saldir' }, { k: 'saldir', i: 'toString' }, { k: 'saldir', i: 'constructor' }, { k: 'saldir', i: 'd' + 'x' }, { k: 'vur' }]) expect(!!S.girdi(c, 'B', g)).toBe(false); ilerlet(c, 1); expect(c.bitti).toBe(null);
});
test('dalga türünde üç boss art arda gelir', () => {
  const c = yeni({ mod: 'dalga' }), g = [c.B.kim]; ilerlet(c, 5); for (let i = 0; i < 3; i++) { c.B.can = 0; ilerlet(c, 0.05); if (!c.bitti) g.push(c.B.kim); } expect(new Set(g).size).toBe(3); expect(c.bitti).toMatchObject({ w: 'H', neden: 'can' });
});
test('botlarla masa başından sonuna oynanır; roller her oyunda değişir', () => {
  for (let t = 1; t < 14; t++) { const m = yeniMasa({ id: 'x', oyun: 'kiyamet', kuran: 'Ali', tohum: t * 97, ayar: t % 3 ? undefined : { tur: 'dalga' } }); m.koltuklar = [{ ad: 'Ali', bot: true, zorluk: 1 }, { ad: 'Veli', bot: true, zorluk: 1 }]; baslat(m); let n = 0; while (m.durum === 'oynaniyor' && n++ < 3000) { for (const k of [0, 1]) expect(JSON.stringify(masaGorunumu(m, k))).not.toMatch(/undefined|NaN/); if (n % 20 === 0) expect(JSON.stringify(izleyiciGorunumu(m))).not.toMatch(/undefined|NaN/); botHamlesi(m); } expect(m.durum).toBe('bitti'); expect(m.sonuc.berabere).toBe(false); const h = m.sonKahraman; baslat(m); expect(m.sonKahraman).toBe(1 - h); }
}, 30000);
test('sunucu: iki oyuncu canlı dövüşür, haber sık gelir, dokunuş işler', async () => {
  const [s, , M] = await ikili(), h = M.d.h; s.giden.length = 0; s.gec(6000); const g = (o) => s.giden.filter((x) => x.o === o && x.tur === 'canli').map((x) => x.veri), H = 'ab'[h], B = 'ab'[1 - h]; expect(g('a').length).toBeGreaterThan(50); expect(g('a').length).toBeLessThan(70); expect(g(H)[0].s.rol).toBe(0); expect(g(B)[0].s.rol).toBe(1);
  expect(g(H).flatMap((x) => x.o).map((o) => o.kod).slice(0, 4)).toEqual(['geri3', 'geri2', 'geri1', 'basla']);
  M.d.c.H.et = {}; M.d.c.H.s = 1; M.d.c.H.bek.adim = 0; M.d.c.H.guc = 80; expect(iyi(await s.i(H, 'canli', { g: { k: 'sol' } })).oldu).toBe(true); expect(M.d.c.H.s).toBe(0); expect(iyi(await s.i(B, 'canli', { g: { k: 'sol' } })).oldu).toBe(false); expect((await s.i('c', 'canli', { g: { k: 'sol' } })).hata).toBeDefined();
  s.gec(900000); expect(M.durum).toBe('bitti'); iyi(await s.i('a', 'baslat')); expect(M.d.h).toBe(1 - h);
});
test('sunucu: kopanın yerine bot dövüşür, herkes koparsa durur, dönünce üçten sayar; ayrılanın yerine bot, izleyici, kayıt', async () => {
  const [s, m, M] = await ikili(); s.gec(4000); const be = Object.keys(s.belirtecler).find((x) => s.belirtecler[x] === 'ahmet'); s.koptu('a'); s.koptu('b'); s.gec(1000); const t = M.d.c.t; s.gec(20000); expect(M.d.c.t).toBe(t);
  s.giden.length = 0; iyi(await s.i('a2', 'surdur', { belirtec: be })); s.gec(5000); expect(M.d.c.t).toBeGreaterThan(t); expect(s.giden.filter((x) => x.tur === 'canli').flatMap((x) => x.veri.o).map((o) => o.kod)).toContain('geri3');
  const [q, n, N] = await ikili(); iyi(await q.i('c', 'izle', { id: n.id })); q.gec(6000); expect(q.giden.some((x) => x.o === 'c' && x.tur === 'canli')).toBe(false); expect(q.giden.filter((x) => x.o === 'c' && x.tur === 'masa').length).toBeGreaterThan(1); iyi(await q.i('b', 'ayril')); expect(N.koltuklar[1].bot).toBe(true); q.gec(2000); if (N.durum === 'oynaniyor') { iyi(await q.i('a', 'masaKaydet')); const l = iyi(await q.i('a', 'kayitlar')), y = iyi(await q.i('a', 'kayitAc', { id: l[0].id })); q.gec(900000); expect(q.masalar[y.id].durum).toBe('bitti'); }
});
test('dövüşte duyulan ve okunan her söz dört dile çevrilir; her olayın sesi vardır', async () => {
  const { motorKur } = await import('../src/dil/motor'), { DILLER } = await import('../src/dil/diller'), { ANAHTAR, YUKLEM } = await import('../src/dil/veri/anahtar'), var_ = new Set([...(await import('fs')).readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1])), { okunus, olaySesi, olaySozu } = await import('../src/ses/arenasoz');
  const soz = new Set(), ses = new Set(['qgping', 'qmkalp', 'qmruzgar', ...['orta', 'alcak', 'yuksek', 'hava'].flatMap((x) => ['', 's', 'g'].map((y) => `qu${x}${y}`))]);
  for (const [, c] of maclar(3)) { let i = 0; while (!c.bitti && i++ < 30000) { S.botDovus(c, 'H', 1); S.botDovus(c, 'B', 1); S.adim(c); for (const o of c.ol) { const s = olaySesi(o); if (s) ses.add(s); for (const w of [0, 1]) if (o.kime === undefined || o.kime === w) { const x = olaySozu(o, w); if (x) soz.add(x); } } c.ol = []; if (i % 30 === 0) for (const w of [0, 1]) { const o = okunus(S.goster(c, w)); soz.add([o.ben, o.o, o.yer, o.parca, o.arena].join('. ')); } } }
  for (const d of Object.keys(DILLER)) { const v = await import(`../src/dil/veri/${d}.js`), m = motorKur({ anahtar: ANAHTAR, ceviri: v.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[d], ozel: v.OZEL }); m.baglam('kiyamet'); if (process.env.YAZ) console.log(d, [...soz].filter((x, i) => x.length < 60 || i % 97 === 0).slice(0, 260).map((x) => `${x} → ${m.tam(x).t}`).join('\n')); expect([...soz].filter((x) => { const y = m.tam(x); return !y.ok || /[ğışİ]/.test(y.t); }).slice(0, 12)).toEqual([]); }
  expect([...ses].filter((x) => !var_.has(x))).toEqual([]);
}, 90000);
