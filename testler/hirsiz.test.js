// Hırsız Polis: canlı sürüş, sunucu döngüsü, kopan ve ayrılan oyuncu, rol değişimi
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu } from '../src/cekirdek/masa';
import * as S from '../src/oyunlar/hirsizsim';
import { DUYURU, HIRSIZ, POLIS } from '../src/oyunlar/hirsizveri';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const soz = (o, w) => { const x = DUYURU[o.kod][w ? 'p' : 'h']; return typeof x === 'function' ? x(o.p || {}) : x; };
const yeni = (ek = {}) => S.kur({ tohum: 7, hedef: 12000, ara: 180, uyari: 3.5, arac: ['simsek', 'devriye'], ekip: ['rampa', 'yag', 'tamir'], ...ek });
const ilerlet = (c, sn) => { const l = []; for (let i = 0; i < sn * 20 && !c.bitti; i++) { S.adim(c); l.push(...c.ol); c.ol = []; } return l; };
// Zamanı elle yürüyen sunucu
const kur = async () => {
  let n = 77, no = 0, an = 1e6; const isler = new Map(), giden = [], s = new SunucuCekirdegi({ kopmaBekle: 45, turArasi: 10, ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, tur, veri) => giden.push({ o, tur, veri: JSON.parse(JSON.stringify(veri ?? null)) }), rasgeleMetin: () => (n = (n * 48271 + 11) % 2147483647).toString(16).padStart(8, '0') + String(++no).padStart(8, '0'), simdi: () => an, sonra: (f, ms) => { const i = ++no; isler.set(i, { f, an: an + Math.max(0, ms) }); return i; }, iptal: (i) => isler.delete(i) });
  s.giden = giden; s.i = s.istek.bind(s); s.gec = (ms) => { const son = an + ms; for (let k = 0; k < 1e5; k++) { let e = null; for (const [i, x] of isler) if (x.an <= son && (!e || x.an < e[1].an)) e = [i, x]; if (!e) break; isler.delete(e[0]); an = Math.max(an, e[1].an); e[1].f(); } an = son; };
  for (const [o, ad] of [['a', 'Ahmet'], ['b', 'Bahar'], ['c', 'Cenk']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' })); return s;
};
const secildi = async (s, m) => { const M = s.masalar[m.id]; for (let i = 0; i < 12 && M.d.asama === 'sec'; i++) { const k = M.koltuklar[M.d.sira]; if (k.bot) s.gec(5000); else iyi(await s.i({ ahmet: 'a', bahar: 'b' }[k.h], 'hamle', { h: masaGorunumu(M, M.d.sira).g.bolgeler[0].ogeler[0].h })); } expect(M.d.asama).toBe('surus'); return M; };

test('her araç eşleşmesi biter, sözlerde boşluk yoktur, üç şerit birden kapanmaz', () => {
  const kz = { H: 0, P: 0 };
  for (const a in HIRSIZ) for (const p in POLIS) for (let t = 1; t <= 6; t++) {
    const c = yeni({ arac: [a, p], tohum: t * 7919 + a.length * 31 + p.length, ekip: [['yag', 'telsiz', 'yukle'], ['tamir', 'sok', 'rampa']][t % 2] }); let i = 0;
    while (!c.bitti && i++ < 20000) {
      S.botSur(c, 'H', t % 3); S.botSur(c, 'P', (t + 1) % 3); S.adim(c);
      for (const o of c.ol) { expect(DUYURU[o.kod]).toBeDefined(); for (const w of [0, 1]) if (o.kime === undefined || o.kime === w) expect(soz(o, w)).not.toMatch(/undefined|NaN|null/); } c.ol = [];
      for (const e of c.engel) expect(e.k.length < 3 || e.t === 'gayzer').toBe(true);
      const f = c.engel.filter((e) => !e.iyi && !e.kim && !e.sus && !e.gH && e.k.length); if (i % 10 === 0) for (const e of f) for (const g of f) if (e !== g && !e.v && !g.v && Math.abs(e.m - g.m) < 40 && ['barikat', 'kapan'].includes(e.t)) expect(new Set([...e.k, ...g.k]).size).toBeLessThan(3);
      for (const w of [0, 1]) if (i % 20 === 0) { const g = S.goster(c, w); expect(JSON.stringify(g)).not.toMatch(/null,"hiz|NaN/); expect(g.can).toBeGreaterThanOrEqual(0); }
    }
    expect(c.bitti).not.toBe(null); kz[c.bitti.w]++;
  }
  expect(kz.H).toBeGreaterThan(15); expect(kz.P).toBeGreaterThan(15);
}, 60000);
test('duyuru, engelden ayardaki süre kadar önce gelir', () => {
  for (const u of [2.5, 3.5, 4.5]) { const c = yeni({ uyari: u, tohum: 11 }), an = {}, l = []; c.P.m = -100000; for (let i = 0; i < 1200 && !c.bitti; i++) { S.adim(c); c.P.m = -100000; c.H.can = 120; c.ol = []; for (const e of c.engel) { if (e.soyH && !an[e.no]) an[e.no] = c.t; if (e.gH && an[e.no] && !l.includes(e.no)) { l.push(e.no); an[`s${e.no}`] = c.t - an[e.no]; } } }
    const s = l.map((x) => an[`s${x}`]).sort((a, b) => a - b); expect(s.length).toBeGreaterThan(4); const orta = s[s.length >> 1]; expect(orta).toBeGreaterThan(u - 0.6); expect(orta).toBeLessThan(u + 1.2); }
});
test('kapalı şeritte kalan çarpar, açık şeride kaçan kurtulur', () => {
  for (const kac of [0, 1]) { const c = yeni(); ilerlet(c, 4); c.engel = []; c.sonraki = 1e9; c.engel.push({ no: 99, t: 'barikat', m: c.H.m + 200, k: [1, 2] }); if (kac) S.girdi(c, 'H', { k: 'sol' }); const can = c.H.can, l = ilerlet(c, 5); expect(l.some((o) => o.kod === 'carpti')).toBe(!kac); expect(c.H.can).toBe(kac ? can : can - 22); }
});
test('nitro, fren, drift ve yakalama', () => {
  let c = yeni(); ilerlet(c, 4); c.sonraki = 1e9; c.engel = []; expect(S.girdi(c, 'H', { k: 'nitro' })).toBe(true); const l = ilerlet(c, 0.1); expect(l.some((o) => o.kod === 'nitro')).toBe(true); expect(S.girdi(c, 'H', { k: 'nitro' })).toBe(false);
  c.engel.push({ no: 98, t: 'viraj', m: c.H.m + 120, k: [] }); S.girdi(c, 'H', { k: 'gaz', v: 0 }); expect(ilerlet(c, 6).some((o) => o.kod === 'drift')).toBe(true);
  c = yeni(); c.olayT = 1e9; c.sonraki = 1e9; ilerlet(c, 4); S.girdi(c, 'H', { k: 'gaz', v: 0 }); ilerlet(c, 60); expect(c.bitti).toMatchObject({ w: 'P', neden: 'yakalandi' });
});
test('polis enerjisiz ve bekleme dolmadan yol kesemez; barikatta bir şerit açıktır', () => {
  const c = yeni(); ilerlet(c, 5); c.P.enerji = 10; expect(S.girdi(c, 'P', { k: 'kes', i: 'barikat' })).toBe(false); c.P.enerji = 100; expect(S.girdi(c, 'P', { k: 'kes', i: 'barikat' })).toBe(true); expect(c.engel.find((e) => e.t === 'barikat').k.length).toBe(2); expect(S.girdi(c, 'P', { k: 'kes', i: 'barikat' })).toBe(false); for (const i of ['yok', 'toString', 'constructor']) expect(S.girdi(c, 'P', { k: 'kes', i })).toBe(false); expect(S.girdi(c, 'H', { k: 'kes', i: 'heli' })).toBe(false);
});
test('botlarla masa başından sonuna oynanır; izleyici görünümünde boşluk yoktur', () => {
  for (let t = 1; t < 12; t++) { const m = yeniMasa({ id: 'x', oyun: 'hirsiz', kuran: 'Ali', tohum: t * 97 }); m.koltuklar = [{ ad: 'Ali', bot: true, zorluk: 1 }, { ad: 'Veli', bot: true, zorluk: 1 }]; baslat(m); let n = 0; while (m.durum === 'oynaniyor' && n++ < 2000) { for (const k of [0, 1]) expect(JSON.stringify(masaGorunumu(m, k))).not.toMatch(/undefined|NaN/); if (n % 20 === 0) expect(JSON.stringify(izleyiciGorunumu(m))).not.toMatch(/undefined|NaN/); botHamlesi(m); }
    expect(m.durum).toBe('bitti'); expect(m.sonuc.berabere).toBe(false); expect(masaGorunumu(m, 0).olaylar.length).toBeLessThan(12); const h = m.sonHirsiz; baslat(m); expect(m.sonHirsiz).toBe(1 - h); }
});
test('sunucu: iki oyuncu canlı sürer, dokunuş işler, oyuncu yalnız kendine ait haberi alır', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'hirsiz' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); const M = await secildi(s, m); expect(M.d.h).toBe(0);
  s.giden.length = 0; s.gec(6000); const g = (o) => s.giden.filter((x) => x.o === o && x.tur === 'canli').map((x) => x.veri); expect(g('a').length).toBeGreaterThan(25); expect(g('a').length).toBeLessThan(35); expect(g('a')[0].s.rol).toBe(0); expect(g('b')[0].s.rol).toBe(1); expect(g('a')[0].s.enerji).toBe(undefined); expect(g('b')[0].s.nitro).toBe(undefined);
  expect(g('a').flatMap((x) => x.o).map((o) => o.kod).slice(0, 4)).toEqual(['geri3', 'geri2', 'geri1', 'basla']);
  const once = M.d.c.H.serit; expect(iyi(await s.i('a', 'canli', { g: { k: 'sol' } })).oldu).toBe(true); expect(M.d.c.H.serit).toBe(once - 1); expect(iyi(await s.i('b', 'canli', { g: { k: 'nitro' } })).oldu).toBe(false); expect(iyi(await s.i('a', 'canli', {})).oldu).toBe(false); expect((await s.i('c', 'canli', { g: { k: 'sol' } })).hata).toBeDefined();
  s.gec(900000); expect(M.durum).toBe('bitti'); iyi(await s.i('a', 'baslat')); expect(M.d.h).toBe(1);
});
test('sunucu: kopan oyuncunun arabasını hemen bot sürer, herkes koparsa oyun durur, dönünce üçten sayar', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'hirsiz' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); const M = await secildi(s, m); s.gec(5000);
  const be = Object.keys(s.belirtecler).find((x) => s.belirtecler[x] === 'ahmet'); s.koptu('a'); const h = M.d.c.H; h.son = undefined; h.botT = undefined; s.gec(3000); expect(h.botT).toBeDefined(); s.koptu('b'); s.gec(1000); const t = M.d.c.t; s.gec(20000); expect(M.d.c.t).toBe(t);
  s.giden.length = 0; iyi(await s.i('a2', 'surdur', { belirtec: be })); s.gec(2000); expect(M.d.c.t).toBe(t); s.gec(3000); expect(M.d.c.t).toBeGreaterThan(t); expect(s.giden.filter((x) => x.tur === 'canli').flatMap((x) => x.veri.o).map((o) => o.kod)).toContain('geri3');
});
test('sunucu: ayrılanın yerine bot sürer; izleyici kovalamacayı duyar; kayıttan açılan oyun sürer', async () => {
  const s = await kur(), m = iyi(await s.i('a', 'masaKur', { oyun: 'hirsiz' })); iyi(await s.i('b', 'katil', { id: m.id })); iyi(await s.i('a', 'baslat')); const M = await secildi(s, m); iyi(await s.i('c', 'izle', { id: m.id })); s.gec(8000); s.giden.length = 0; s.gec(20000);
  const iz = s.giden.filter((x) => x.o === 'c' && x.tur === 'masa'); expect(iz.length).toBeGreaterThan(5); expect(iz.length).toBeLessThan(12); expect(iz[iz.length - 1].veri.olaylar.some((o) => /Kovalamaca/.test(o.m))).toBe(true); expect(s.giden.some((x) => x.o === 'c' && x.tur === 'canli')).toBe(false);
  iyi(await s.i('b', 'ayril')); expect(M.koltuklar[1].bot).toBe(true); s.gec(3000); expect(M.d.c.P.botT).toBeDefined(); iyi(await s.i('a', 'masaKaydet')); expect(s.masalar[m.id]).toBe(undefined); const l = iyi(await s.i('a', 'kayitlar')); expect(l.length).toBe(1);
  const y = iyi(await s.i('a', 'kayitAc', { id: l[0].id })), N = s.masalar[y.id], t = N.d.c.t; s.gec(5000); expect(N.d.c.t).toBeGreaterThan(t); s.gec(900000); expect(N.durum).toBe('bitti');
});
test('sürüşte duyulan ve okunan her söz dört dile çevrilir; her olayın sesi vardır', async () => {
  const { motorKur } = await import('../src/dil/motor'), { DILLER } = await import('../src/dil/diller'), { ANAHTAR, YUKLEM } = await import('../src/dil/veri/anahtar'), var_ = new Set([...(await import('fs')).readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1])), { okunus, olaySesi, olaySozu } = await import('../src/ses/surussoz');
  const soz = new Set(), ses = new Set();
  for (const a in HIRSIZ) for (const p in POLIS) for (let t = 0; t < 4; t++) { const d = { c: yeni({ arac: [a, p], tohum: t * 991 + a.length * 7 + p.length, ekip: [['yag', 'telsiz', 'yukle'], ['tamir', 'sok', 'rampa']][t % 2] }) }, c = d.c; let i = 0; while (!c.bitti && i++ < 20000) { S.botSur(c, 'H', 1); S.botSur(c, 'P', 1); S.adim(c); for (const o of c.ol) { const s = olaySesi(o); if (s) ses.add(s); for (const w of [0, 1]) if (o.kime === undefined || o.kime === w) { const x = olaySozu(o, w); if (x) soz.add(x); } } c.ol = []; if (i % 30 === 0) for (const w of [0, 1]) { const o = okunus(S.goster(c, w)); soz.add([o.yol, o.ara, o.can, o.guc, o.araba, o.yer].join('. ')); } } }
  for (const d of Object.keys(DILLER)) { const v = await import(`../src/dil/veri/${d}.js`), m = motorKur({ anahtar: ANAHTAR, ceviri: v.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[d], ozel: v.OZEL }); m.baglam('hirsiz'); expect([...soz].filter((x) => { const y = m.tam(x); return !y.ok || /[ğışİ]/.test(y.t); }).slice(0, 12)).toEqual([]); if (process.env.YAZ) console.log(d, [...soz].filter((_, i) => i % 97 === 0).slice(0, 25).map((x) => `${x} → ${m.tam(x).t}`).join('\n')); }
  expect([...ses].filter((x) => !var_.has(x))).toEqual([]);
}, 60000);
