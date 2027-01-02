import { expect, test } from 'bun:test';
import { readdirSync } from 'fs';
import * as S from '../src/oyunlar/kulehattisim';
import { DUYURU, HAZIR, KART, KURAL, NO, SAYI, SINIF } from '../src/oyunlar/kulehattiveri';
import { okunus, olaySesi, OZEL, olaySozu, sahne, yuruyenler, yuruyusDuzeni } from '../src/ses/kulehattisoz';
import { MEKANLAR, OYUN_SESLERI } from '../src/ses/tema';
import { baglam, baslat, yeniMasa } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
const sakin = KURAL.findIndex((k) => k[0] === 'uckat'), yeni = () => { const c = S.kur({ tohum: 5, mod: 'rastgele' }); c.kural = sakin; c.K.forEach((K) => K.forEach((q, j) => { q.h = q.m = j === 2 ? 1800 : 1000; })); c.t = 0; c.ol = []; return c; }, sar = (c, sn) => { for (let i = 0; i < sn * 10 && !c.bitti; i++) S.adim(c); };
const ver = (c, k, id) => { const D = c.D[k]; D.el[0] = NO[id]; D.ix = 10; return NO[id]; }, oyna = (c, k, id, l = 0) => { ver(c, k, id); return S.girdi(c, k, { k: 'oyna', i: 0, c: NO[id], l }); }, bir = (c, k, id) => c.U.filter((u) => u.k === k && u.c === NO[id]), say = (c, kod, k) => c.ol.filter((o) => o.kod === kod && (k === undefined || o.k === k)).length;
const sus = (c) => c.K.forEach((K) => K.forEach((q) => { q.d = 999; })); // kuleler ok atmasın

test('kartlar: 68 kart, şartnamenin iksirleri, sınıf sayıları ve hazır desteler', () => {
  expect(SAYI).toBe(68); expect(Object.fromEntries(Object.keys(SINIF).map((s) => [s, KART.slice(0, 68).filter((q) => q.sinif === s).length]))).toEqual({ a: 12, g: 10, u: 10, b: 10, m: 10, y: 8, s: 8 }); expect(new Set(KART.map((q) => q.id)).size).toBe(69); expect(KURAL.length).toBe(10);
  expect(['golem', 'piyade', 'ocak', 'yildirim', 'ofke', 'kusatma'].map((x) => KART[NO[x]].iksir)).toEqual([8, 2, 6, 6, 2, 7]); HAZIR.forEach(([, l]) => { expect(new Set(l).size).toBe(8); l.forEach((x) => expect(NO[x]).toBeDefined()); });
});
test('deste kurma: seçim, rastgele ve kendi desten hep 8 farklı karttır', () => {
  for (let t = 0; t < 60; t++) for (const mod of ['secim', 'rastgele', 'ozel']) { const c = S.kur({ tohum: t, mod, sure: 8 }); let i = 0; while (c.faz !== 'savas' && i++ < 1200) S.adim(c); expect(c.faz).toBe('savas'); c.S.forEach((s) => { expect(s.d.length).toBe(8); expect(new Set(s.d).size).toBe(8); expect(s.d.every((x) => x >= 0 && x < 68)).toBe(true); }); if (mod !== 'ozel') c.S.forEach((s) => expect(s.d.some((x) => KART[x].hedef === 'h')).toBe(true)); }
  const c = S.kur({ tohum: 1, mod: 'ozel' }), l = HAZIR[0][1].map((x) => NO[x]); for (const k of [l.slice(0, 7), [...l.slice(0, 7), l[0]], [...l.slice(0, 7), 68], [...l.slice(0, 7), 'a'], null]) expect(S.girdi(c, 0, { k: 'deste', l: k })).toBe(false); expect(S.girdi(c, 0, { k: 'deste', l })).toBe(true); expect(S.girdi(c, 0, { k: 'deste', l })).toBe(false); expect(S.girdi(c, 1, { k: 'deste', l })).toBe(true); expect(c.faz).toBe('savas');
});
test('kart oynama: iksir düşer, eksikse oynanmaz, el döner', () => {
  const c = yeni(), son = c.D[0].kuyruk[0]; ver(c, 0, 'piyade'); expect(S.girdi(c, 0, { k: 'oyna', i: 0, c: NO.golem, l: 0 })).toBe(false); expect(S.girdi(c, 0, { k: 'oyna', i: 0, c: NO.piyade, l: 2 })).toBe(false); expect(S.girdi(c, 0, { k: 'oyna', i: 0, c: NO.piyade, l: 1 })).toBe(true); expect(c.D[0].ix).toBe(8); expect(c.D[0].el[0]).toBe(son); expect(c.D[0].kuyruk.length).toBe(4);
  ver(c, 0, 'golem'); c.D[0].ix = 7.2; expect(S.girdi(c, 0, { k: 'oyna', i: 0, c: NO.golem, l: 1 })).toBe(false); expect(c.ol.find((o) => o.kod === 'az').p.n).toBe(1); expect(oyna(c, 0, 'ok', 0)).toBe(false); expect(say(c, 'bos', 0)).toBe(1); expect(c.D[0].ix).toBe(10);
});
test('yerdeki uçana vuramaz, uçan avcısı ve büyü vurur', () => {
  const c = yeni(); sus(c); oyna(c, 0, 'sovalye'); oyna(c, 1, 'gargoyle'); const s = bir(c, 0, 'sovalye')[0]; bir(c, 1, 'gargoyle').forEach((u) => { u.x = 1; }); s.x = 1; sar(c, 4); expect(bir(c, 1, 'gargoyle').every((u) => u.h === 165)).toBe(true); expect(s.h).toBeLessThan(680);
  oyna(c, 0, 'kartal'); bir(c, 0, 'kartal')[0].x = bir(c, 1, 'gargoyle')[0].x; sar(c, 2.5); expect(bir(c, 1, 'gargoyle').length).toBeLessThan(2);
});
test('kule avcısı askere aldırmaz, yapıya gider; koçbaşı çarpınca 2 piyade çıkar', () => {
  const c = yeni(); sus(c); oyna(c, 0, 'celik'); oyna(c, 1, 'piyade'); bir(c, 1, 'piyade')[0].x = 1.2; sar(c, 9); expect(bir(c, 1, 'piyade')[0].h).toBe(240); expect(bir(c, 0, 'celik')[0].x).toBeGreaterThan(1.8);
  const e = yeni(); sus(e); oyna(e, 0, 'kocbasi'); for (let i = 0; i < 90 && bir(e, 0, 'kocbasi').length; i++) S.adim(e); expect(e.K[1][0].h).toBe(780); expect(bir(e, 0, 'kocbasi').length).toBe(0); expect(bir(e, 0, 'piyade').length).toBe(2);
});
test('özellikler: kalkan, hücum ve mızrak, şifa, klon, siren, buz, golem, ocak', () => {
  let c = yeni(); sus(c); oyna(c, 1, 'piyade'); bir(c, 1, 'piyade')[0].x = 2; oyna(c, 0, 'yildirim'); expect(bir(c, 1, 'piyade')[0].h).toBe(240 - 136);
  c = yeni(); sus(c); oyna(c, 0, 'suvari'); oyna(c, 1, 'balyoz'); bir(c, 1, 'balyoz')[0].x = 2.6; bir(c, 1, 'balyoz')[0].d = 99; sar(c, 5); expect(bir(c, 1, 'balyoz')[0].h).toBeLessThanOrEqual(950 - 170); c = yeni(); sus(c); oyna(c, 0, 'mizrakli'); oyna(c, 1, 'minotor'); bir(c, 1, 'minotor')[0].hu = 3; bir(c, 1, 'minotor')[0].x = 0.75; sar(c, 1.4); expect(bir(c, 1, 'minotor')[0].h).toBe(540 - 104);
  c = yeni(); sus(c); oyna(c, 0, 'balyoz'); oyna(c, 0, 'klon'); expect(bir(c, 0, 'balyoz').map((u) => u.h)).toEqual([950, 475]); oyna(c, 0, 'topcu', 1); oyna(c, 0, 'klon', 1); expect(bir(c, 0, 'topcu').length).toBe(1);
  c = yeni(); sus(c); oyna(c, 1, 'balyoz', 1); oyna(c, 0, 'siren', 0); sar(c, 3); expect(bir(c, 1, 'balyoz')[0].l).toBe(0); c = yeni(); oyna(c, 1, 'yarasa'); bir(c, 1, 'yarasa').forEach((u) => { u.x = 0.6; }); oyna(c, 0, 'buzbuyu'); expect(c.U.filter((u) => u.k === 1 && u.h > 0).length).toBe(0);
  c = yeni(); sus(c); oyna(c, 0, 'golem'); const g = bir(c, 0, 'golem')[0]; g.h = 1; g.x = 2; oyna(c, 1, 'yildirim'); expect(bir(c, 0, 'kaya').length).toBe(2); c = yeni(); oyna(c, 0, 'ocak'); expect(c.D[0].ix).toBe(5); sar(c, 46); expect(bir(c, 0, 'ocak').length).toBe(0);
});
test('ek paket: kement, kazıcı, gülle, zincir, sahte kopya, mıknatıs, zehir, lav, davul, ağ, ters rüzgar, geçit', () => {
  const koy = (c, k, id, x, l = 0) => { oyna(c, k, id, l); const u = bir(c, k, id)[0]; u.x = x; u.b = 0; return u; };
  let c = yeni(), e, u; sus(c); koy(c, 0, 'kement', 1).a = 0; e = koy(c, 1, 'ejderha', 1.5); e.d = 9; expect(oyna(c, 0, 'sovalye')).toBe(true); u = bir(c, 0, 'sovalye')[0]; u.x = 1.5; u.b = 0; sar(c, 0.3); expect(e.yr).toBeGreaterThan(1); expect(say(c, 'indi')).toBe(2); const h = e.h; sar(c, 1.8); expect(e.h).toBeLessThan(h - 100);
  c = yeni(); sus(c); oyna(c, 0, 'lagim', 1); expect(c.U.length).toBe(0); sar(c, 2.3); u = bir(c, 0, 'lagim')[0]; expect(u.x).toBeCloseTo(3, 0); expect(u.l).toBe(1); expect(say(c, 'cikti')).toBe(2);
  c = yeni(); sus(c); koy(c, 0, 'kizak', 1).a = 0; e = koy(c, 1, 'davul', 2.9); sar(c, 0.5); expect(e.h).toBe(480); sar(c, 1); expect(e.h).toBe(480 - 135);
  c = yeni(); sus(c); koy(c, 0, 'albatros', 1).a = 0; e = koy(c, 1, 'balyoz', 1.5); u = koy(c, 1, 'sovalye', 1.9); e.d = u.d = 9; sar(c, 0.8); expect([e.h, u.h]).toEqual([880, 610]); expect(c.ol.filter((o) => o.p && o.p.v === 'albahazir').length).toBe(1);
  c = yeni(); sus(c); oyna(c, 0, 'ayna'); expect(c.U.map((q) => q.h)).toEqual([200, 1]); e = koy(c, 1, 'arbaletci', 1.5); e.a = 0; sar(c, 0.2); expect(bir(c, 0, 'ayna').map((q) => q.h)).toEqual([200]); expect(say(c, 'sahte')).toBe(2);
  c = yeni(); sus(c); koy(c, 0, 'miknatis', 1); e = koy(c, 1, 'celik', 2); u = koy(c, 1, 'golem', 2); e.d = u.d = 9; sar(c, 2); expect(e.x).toBeCloseTo(2.5); expect(u.x).toBe(2);
  c = yeni(); sus(c); u = koy(c, 0, 'akrep', 1); u.a = 0; e = koy(c, 1, 'balyoz', 1.1); e.d = 9; sar(c, 0.2); u.h = 0; sar(c, 4); expect(e.h).toBeGreaterThan(950 - 75 - 80); expect(e.h).toBeLessThan(950 - 75 - 70);
  c = yeni(); sus(c); u = koy(c, 0, 'semender', 2); u.h = 1; oyna(c, 1, 'yildirim'); e = koy(c, 1, 'golem', 2.1); e.d = 9; sar(c, 4); expect(e.h).toBeCloseTo(1350 - 120, -1);
  c = yeni(); sus(c); koy(c, 0, 'davul', 1).a = 0; e = koy(c, 1, 'suvari', 2); u = koy(c, 1, 'yarasa', 1); e.hu = 2; sar(c, 0.2); expect(e.h).toBe(365); expect(e.hu).toBeLessThan(1); expect(u.h).toBe(40);
  c = yeni(); sus(c); koy(c, 0, 'ag', 1).a = 0; e = koy(c, 1, 'kocbasi', 2.1); sar(c, 0.3); const x = e.x; sar(c, 2); expect(e.x).toBeCloseTo(x); sar(c, 1.5); expect(e.x).toBeLessThan(x - 0.3);
  c = yeni(); sus(c); e = koy(c, 1, 'balyoz', 1); expect(oyna(c, 0, 'ters')).toBe(true); expect([e.x, e.h]).toEqual([2, 915]);
  c = yeni(); sus(c); expect(oyna(c, 0, 'gecit')).toBe(false); koy(c, 0, 'ejderha', 2); expect(oyna(c, 0, 'gecit')).toBe(false); u = koy(c, 0, 'golem', 2.5); koy(c, 0, 'piyade', 1); expect(oyna(c, 0, 'gecit')).toBe(true); expect([u.l, u.x]).toEqual([1, 2.5]); expect(say(c, 'gecti')).toBe(2);
});
test('kesintisiz yürüyüş durunca aynı anda susar ve vuruş gelir; yürürken hiç kesilmez', () => {
  for (const id of ['silindir', 'zeplin', 'akrep', 'semender']) {
    const c = yeni(); sus(c); oyna(c, 1, id); const u = bir(c, 1, id)[0]; c.ol = []; if (id !== 'zeplin') { oyna(c, 0, id === 'silindir' ? 'golem' : 'balyoz'); const e = c.U[1]; e.x = 2; e.b = 0; e.d = 99; }
    const y = []; let an = 0, dur = null, vur = null; const Y = yuruyusDuzeni((ad) => { y.push([an, 'çal', ad]); return { ses() {}, kapat() { y.push([an, 'sus', ad]); } }; });
    for (; an < 400 && vur === null; an++) { const n = c.ol.length; S.adim(c); if (an % 2 === 0) Y.durum(S.goster(c, 0)); if (dur === null && an > 10 && !u.yu && y.length) dur = an; if (c.ol.slice(n).some((o) => o.kod === 'vur' && o.p && o.p.v === KART[NO[id]].vur)) vur = an; }
    Y.durum(S.goster(c, 0)); expect(y.map((q) => [q[1], q[2]])).toEqual([['çal', `khb${id}s`], ['sus', `khb${id}s`]]); expect(y[1][0] - dur).toBeLessThanOrEqual(2); expect([id, Math.abs(vur - dur) <= 4]).toEqual([id, true]);
  }
});
test('yürüyüş sesi: iki yan da yürüdükçe duyulur, duran susar, köprüde en çok üç', () => {
  const g = (U) => ({ faz: 'savas', U }), A = NO.akrep, b = (ben, c, x, yu = 1, l = 0) => [ben, c, l, x, 100, 0, 7, yu, 0], ad = (U) => yuruyenler(g(U), 0).map((q) => q.a);
  expect(ad([b(0, A, 2)])).toEqual(['rakrep']); expect(ad([b(1, A, 2)])).toEqual(['bakrep']); expect(ad([b(0, A, 2, 0)])).toEqual([]); expect(ad([b(0, A, 2, 1, 1)])).toEqual([]); expect(ad([b(0, NO.kaya, 2)])).toEqual(['rgolem']);
  expect(ad([b(0, NO.kurt, 2), b(0, NO.kurt, 1.9), b(1, NO.kurt, 1)]).sort()).toEqual(['bkurt', 'rkurt']); const k = ad([b(1, NO.tank, 0), b(1, NO.golem, 0), b(1, NO.trol, 0), b(0, NO.balon, 3.9)]); expect([k.length, k[0]]).toEqual([3, 'rbalon']);
  for (const q of KART) if (q.hiz) expect([q.id, OZEL.b.has(q.id) || q.id === 'kaya']).toEqual([q.id, true]);
});
test('aynı anda vuran iki birimin ikisi de duyulur', () => {
  const c = yeni(); sus(c); oyna(c, 0, 'sovalye'); oyna(c, 1, 'balyoz'); const [a, e] = c.U; a.x = 2; e.x = 2.1; a.b = e.b = a.a = e.a = 0; a.h = a.m = e.h = e.m = 9999; c.ol = []; sar(c, 4); const n = (k) => c.ol.filter((o) => o.kod === 'vur' && o.p.k === k).length; expect(n(0)).toBeGreaterThan(1); expect(n(1)).toBeGreaterThan(1);
});
test('kule kuralları: ana kale ön kule düşmeden açılmaz, ana kale düşünce biter', () => {
  const c = yeni(); sus(c); c.K[1][0].h = 10; oyna(c, 0, 'celik'); bir(c, 0, 'celik')[0].x = 3.9; expect(c.K[1][2].uyan).toBe(false); sar(c, 2); expect(c.K[1][0].h).toBe(0); expect(c.K[1][2].uyan).toBe(true); expect(say(c, 'dustu')).toBe(2); c.K[1][2].h = 50; sar(c, 8); expect(c.bitti).toEqual({ w: 0, neden: 'kale' });
});
test('süre: çok kule yıkan kazanır, eşitlikte ani ölüm, sonra toplam can', () => {
  let c = yeni(); c.t = 179.95; c.ist[1].kule = 1; sar(c, 1); expect(c.bitti).toEqual({ w: 1, neden: 'sure' }); c = yeni(); c.t = 179.95; sar(c, 1); expect(c.ani).toBe(true); expect(c.bitti).toBeUndefined(); c.K[0][1].h = 900; sar(c, 61); expect(c.bitti).toEqual({ w: 1, neden: 'can' });
  c = yeni(); c.t = 179.95; sar(c, 61.5); expect(c.bitti.w).toBe(-1); c = yeni(); c.t = 119; const a = S.hizi(c); sar(c, 2); expect(S.hizi(c)).toBeCloseTo(a * 3);
});
test('gizli bilgi sızmaz, sözler ve okunuşlar temizdir', () => {
  for (let t = 0; t < 36; t++) { const c = S.kur({ tohum: t * 13, mod: ['secim', 'rastgele', 'ozel'][t % 3] }); let i = 0; while (!c.bitti && i++ < 5000) { S.bot(c, 0, 1); S.bot(c, 1, t % 3); S.adim(c); for (const o of c.ol) { if (['sun', 'sectin', 'oynadin', 'az', 'dolu', 'bereket'].includes(o.kod)) expect(o.k).toBeDefined(); expect(/undefined|null|NaN|\//.test(olaySozu(o))).toBe(false); } c.ol = []; if (i % 40 === 0) for (const k of [0, 1]) { const g = S.goster(c, k); expect(Object.keys(g).some((x) => ['D', 'S', 'iz'].includes(x))).toBe(false); if (c.D[0]) expect(g.el.map((q) => q[0])).toEqual(c.D[k].el); expect(g.deste).toEqual(c.S[k].d); Object.values(okunus(g)).forEach((x) => expect(/undefined|null|NaN|\/|\.\.|, ,/.test(String(x))).toBe(false)); c.U.forEach((u) => { expect(u.x).toBeGreaterThan(-1.01); expect(u.x).toBeLessThan(5.01); }); } } expect(c.bitti).toBeTruthy(); }
});
test('her sesin dosyası ve her sahnenin ortamı vardır', () => {
  const l = new Set(readdirSync(new URL('../assets/ses', import.meta.url)).map((x) => x.split('.')[0])), bak = (o) => [0, 1].forEach((y) => { const a = olaySesi({ ...o, p: { l: y, x: 2, ...o.p } }, 0); if (a) expect([a[0], l.has(a[0])]).toEqual([a[0], true]); });
  KART.forEach((q, c) => { if (c < SAYI) bak({ kod: 'kart', p: { c, k: 0 } }); if (q.vur) bak({ kod: 'vur', p: { v: q.vur } }); ['b', 'w', 'q'].forEach((o) => ['s', 'g'].forEach((y) => expect([o, q.id, l.has(`kh${o}${q.id}${y}`)]).toEqual([o, q.id, OZEL[o].has(q.id)]))); if (q.vur) bak({ kod: 'vur', p: { c, v: q.vur } }); if (q.olum) bak({ kod: 'ol', p: { c, o: q.olum } }); if (q.olum) bak({ kod: 'ol', p: { o: q.olum } }); }); ['kuleok', 'kalkan', 'kisla', 'ocak', 'kemik', 'isinla', 'bomba', 'anka', 'boynuz', 'kizakvar', 'albahazir', 'aynasahte', 'kementcek', 'miknatiscek', 'lagimcik'].forEach((v) => bak({ kod: 'vur', p: { v } })); for (const kod in DUYURU) { bak({ kod }); bak({ kod, p: { l: 2 } }); }
  for (const s of [{ faz: 'secim' }, { faz: 'savas' }, { faz: 'savas', ani: true }]) { const a = OYUN_SESLERI[sahne(s)]; expect(a).toBeTruthy(); const m = MEKANLAR[a[0]]; ['ortam', 'sira', 'kazandin', 'kaybettin'].forEach((x) => expect([m[x], l.has(m[x])]).toEqual([m[x], true])); }
});
test('masa: botlar üç kipte de oynar, sonuç yazılır', () => {
  for (const mod of ['secim', 'rastgele', 'ozel']) for (const tempo of ['normal', 'sakin']) { const m = yeniMasa({ id: 'x', oyun: 'kulehatti', kuran: 'A', ayar: { mod, tempo }, tohum: 9 }); m.koltuklar.push({ ad: 'A', bot: true, zorluk: 2 }, { ad: 'B', bot: true, zorluk: 0 }); baslat(m); const o = oyunBul('kulehatti'); let i = 0; while (m.durum === 'oynaniyor' && i++ < 4000) { o.canliAdim(baglam(m), 0.2, () => true); if (m.durum === 'oynaniyor') { o.gorunum(baglam(m), 0); JSON.stringify(o.canliGoster(m.d, 1)); } } expect(m.durum).toBe('bitti'); expect(m.sonuc.siralama.length).toBe(2); expect(m.sonuc.siralama.every((s) => s.not)).toBe(true); }
});

test('birime özel sesler: olayın kartı, şahinin sırası, yürüyüşü süren birimde ortak adım yok', () => {
  const S = (l) => ({ faz: 'savas', U: l }), k = NO.klon, e = NO.elektrik;
  expect(olaySesi({ kod: 'vur', p: { c: k, v: 'simsek', l: 0, x: 2, k: 1 } }, 0, S([]))[0]).toBe('khwklons'); expect(olaySesi({ kod: 'vur', p: { c: e, v: 'simsek', l: 0, x: 2, k: 1 } }, 0, S([]))[0]).toBe('khvsimseks');
  // kartı söylemeyen eski sunucu: köprüdeki en yakın uygun birim
  expect(olaySesi({ kod: 'vur', p: { v: 'simsek', l: 1, x: 2, k: 1 } }, 0, S([[0, k, 1, 2, 90, 0, 1, 0, 0], [0, e, 1, 2.6, 90, 0, 2, 0, 0], [1, e, 1, 2, 90, 0, 3, 0, 0]]))[0]).toBe('khwklong');
  expect(olaySesi({ kod: 'ol', p: { o: 'dev', l: 0, x: 3 } }, 1, S([]), S([[0, NO.trol, 0, 1.1, 5, 0, 1, 0, 0]]))[0]).toBe('khqtrols'); expect(olaySesi({ kod: 'ol', p: { o: 'dev', l: 0, x: 3 } }, 1, S([]), S([]))[0]).toBe('khodevs');
  const d = []; for (let i = 0; i < 60; i++) d.push(olaySesi({ kod: 'vur', p: { c: NO.sahin, v: 'kartal', l: 0, x: 2 } }, 0, S([]))[0] === 'khwsahinozs' ? 1 : 0); const ara = d.join('').split('1').slice(1, -1).map((x) => x.length); expect(new Set(ara)).toEqual(new Set([2, 3]));
  expect(olaySesi({ kod: 'yuru', p: { y: 'tank', l: 0, x: 2 } }, 0, S([]))).toBe(null);
});
