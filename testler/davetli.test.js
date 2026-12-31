import { expect, test } from 'bun:test';
import { readdirSync } from 'fs';
import * as S from '../src/oyunlar/davetlisim';
import { DUYURU, GOREV, HIRSIZG, ISLEV, KARAG, KONUKG, ODA, ROL } from '../src/oyunlar/davetliveri';
import { isler, okunus, olaySesi, olaySozu, sahne } from '../src/ses/davetlisoz';
import { MEKANLAR, OYUN_SESLERI } from '../src/ses/tema';
import { baglam, baslat, yeniMasa } from '../src/cekirdek/masa';
import { oyunBul } from '../src/oyunlar';
const yeni = (o = {}) => { const c = S.kur({ tohum: 7, n: 6, ...o }); while (c.faz === 'rol') S.adim(c); c.ol = []; return c; }, sar = (c, sn) => { for (let i = 0; i < sn * 10 && !c.bitti; i++) S.adim(c); }, A = (k) => (k < 0 ? 'Biri' : `Kişi${k}`);
const rol = (c, k, r) => { const o = c.O[k]; Object.assign(o, { r, bek: 0, hak: -1, g: [], gec: null, is: null }); return o; }, sade = (n = 6) => { const c = yeni({ n }); c.O.forEach((o, k) => rol(c, k, k ? 'mirasci' : 'baskatil')); c.kota = 99; return c; }, yer = (c, k, o) => { c.O[k].o = o; c.O[k].gec = null; };
const say = (c, kod, k) => c.ol.filter((o) => o.kod === kod && (k === undefined || o.k === k)).length;

test('rol dağılımı: katil sayısı ve görevler kişi sayısına uyar', () => {
  for (let n = 4; n <= 8; n++) for (let t = 0; t < 60; t++) for (const u of [true, false]) { const c = S.kur({ tohum: t, n, ucuncu: u }), l = c.O.map((o) => ROL[o.r][1]); expect(l.filter((x) => x === 'c').length).toBe(n >= 7 ? 2 : 1); expect(l.filter((x) => x === 'u').length).toBeLessThanOrEqual(u ? 1 : 0); if (!u) expect(l.includes('u')).toBe(false); expect(new Set(c.O.map((o) => o.r)).size).toBe(n); c.O.forEach((o) => o.g.forEach((g) => expect((o.r === 'hirsiz' ? HIRSIZG : ROL[o.r][1] === 'k' ? KONUKG : KARAG).includes(g)).toBe(true))); }
  for (const o of ODA) for (const f of o.f) expect(ISLEV[f]).toBeTruthy(); for (const g in GOREV) expect(isler.includes(GOREV[g][2])).toBe(true);
});
test('gizli bilgi sızmaz: başkasının rolü, uzaktakiler, karanlıkta kimlik ve bildirilmemiş ölüm gitmez', () => {
  for (let t = 0; t < 40; t++) {
    const c = S.kur({ tohum: t * 31, n: 4 + (t % 5) }); let i = 0; while (!c.bitti && i++ < 9000) {
      for (let k = 0; k < c.n; k++) S.bot(c, k, 1); S.adim(c); const ol = c.ol; c.ol = [];
      if (i % 25 === 0) for (let k = 0; k < c.n; k++) { const s = S.goster(c, k), o = c.O[k], m = JSON.stringify({ ...s, r: 0, ekip: 0, not: 0, bil: 0, T: 0 }); for (const r in ROL) expect(m.includes(`"${r}"`)).toBe(false); if (ROL[o.r][1] !== 'c') expect(s.ekip.length).toBe(0); s.l.forEach(([j]) => { expect(c.O[j].o).toBe(o.o); expect(c.O[j].can).toBe(true); }); if (c.kr > 0) expect(s.l.length).toBe(0); c.C.forEach((x) => { expect(c.bil[x.k]).toBe(null); if (x.o !== o.o) expect(s.C.includes(x.k)).toBe(false); }); s.bil.forEach((b, j) => { if (b && b !== 'olu') expect(c.O[j].can).toBe(false); }); }
      for (const o of ol) { if (['oldurdun', 'oldun', 'basla', 'hedef', 'sorgu', 'zehirlendin', 'zehirledin', 'susturdu', 'yetenek', 'tuttu', 'saldiri', 'tanik', 'girdi', 'cikti', 'yapiyor'].includes(o.kod)) expect(o.k).toBeDefined(); const z = olaySozu(o, A, 0); expect(/undefined|null|NaN|\[object|\//.test(z)).toBe(false); }
    }
    expect(c.bitti).toBeTruthy();
  }
});
test('öldürme: tanık görür, karanlıkta tanımaz; tabanca iz bırakır ve yandan duyulur', () => {
  let c = sade(); [0, 1, 2].forEach((k) => yer(c, k, 1)); yer(c, 3, 2); yer(c, 4, 6); yer(c, 5, 4); expect(S.girdi(c, 0, { k: 'yet', h: 4 })).toBe(false); expect(S.girdi(c, 0, { k: 'yet', h: 1, y: 'barut' })).toBe(true); expect(c.O[1].can).toBe(false); expect(c.ol.find((o) => o.kod === 'tanik').p.k).toBe(0); expect(say(c, 'silah', 3)).toBe(1); expect(say(c, 'silah', 5)).toBe(0); expect(c.O[0].iz.barut).toBeGreaterThan(0); expect(S.girdi(c, 0, { k: 'yet', h: 2 })).toBe(false);
  c = sade(); [0, 1, 2].forEach((k) => yer(c, k, 1)); [3, 4, 5].forEach((k) => yer(c, k, 4)); c.kr = 10; expect(S.girdi(c, 0, { k: 'yet', h: -1 })).toBe(true); expect(c.ol.find((o) => o.kod === 'tanik').p.k).toBe(-1); expect(c.O[0].iz.barut).toBeUndefined();
});
test('koruma, şamdan, fıçı ve zehir', () => {
  const c = sade(8); c.O.forEach((_, k) => yer(c, k, k < 2 ? 7 : 5)); rol(c, 2, 'koruma'); expect(S.girdi(c, 2, { k: 'yet', h: 1 })).toBe(true); S.girdi(c, 0, { k: 'yet', h: 1 }); expect(c.O[1].can).toBe(true); expect(say(c, 'tuttu', 0)).toBe(1);
  c.O[0].bek = 0; c.oda[7].samdan = 5; expect(S.girdi(c, 0, { k: 'yet', h: 1 })).toBe(false); c.oda[7].samdan = 0; expect(S.girdi(c, 0, { k: 'yet', h: 1, y: 'zehir' })).toBe(false); c.O[0].zhaz = true; expect(S.girdi(c, 0, { k: 'yet', h: 1, y: 'zehir' })).toBe(true); expect(c.O[1].can).toBe(true); yer(c, 1, 4); sar(c, 3); expect(S.girdi(c, 1, { k: 'is', f: 'corba' })).toBe(true); sar(c, 4); expect(c.O[1].zeh).toBe(0); c.O[1].zeh = 1; sar(c, 2); expect(c.O[1].can).toBe(false); expect(c.C.length).toBe(1);
});
test('toplantı: bildirme, söz sınırı, susturma, Mirasçı\'nın iki oyu, beraberlik', () => {
  const c = sade(8); c.O.forEach((_, k) => yer(c, k, k < 3 ? 3 : 0)); for (let k = 3; k < 8; k++) rol(c, k, ['dedektif', 'adli', 'gozcu', 'koruma', 'cilingir'][k - 3]); S.girdi(c, 0, { k: 'yet', h: 1 }); expect(S.girdi(c, 4, { k: 'bildir' })).toBe(false); c.O[5].sus = true; expect(S.girdi(c, 2, { k: 'bildir' })).toBe(true); expect(c.faz).toBe('toplanti'); expect(c.bil[1]).toBe('olu');
  expect(S.girdi(c, 5, { k: 'oy', h: 0 })).toBe(false); for (let i = 0; i < 3; i++) expect(S.girdi(c, 2, { k: 'soz', x: 'suphe', j: 0 })).toBe(true); expect(S.girdi(c, 2, { k: 'soz', x: 'bos' })).toBe(false); expect(S.girdi(c, 1, { k: 'oy', h: 0 })).toBe(false); expect(S.girdi(c, 2, { k: 'oy', h: 1 })).toBe(false);
  S.girdi(c, 2, { k: 'oy', h: 0 }); expect(S.girdi(c, 2, { k: 'oy', h: 3 })).toBe(false); S.girdi(c, 0, { k: 'oy', h: 2 }); S.girdi(c, 3, { k: 'oy', h: 2 }); [4, 6, 7].forEach((k) => S.girdi(c, k, { k: 'oy', h: k === 4 ? -1 : k === 6 ? 3 : 4 })); S.adim(c); expect(c.faz).toBe('kesif'); expect(say(c, 'berabere')).toBe(1); expect(c.bitti).toBeUndefined();
  c.can1 = true; yer(c, 2, 6); expect(S.girdi(c, 2, { k: 'is', f: 'can' })).toBe(true); sar(c, 3); expect(c.faz).toBe('toplanti'); [0, 2, 3, 4, 5, 6, 7].forEach((k) => S.girdi(c, k, { k: 'oy', h: k ? 0 : 2 })); S.adim(c); expect(c.bitti.w).toBe('k'); expect(c.bitti.neden).toBe('temiz');
});
test('kazanma yolları: görev, üç sabotaj, Kışkırtıcı, Kasa Hırsızı, İntikamcı, çoğunluk', () => {
  let c = sade(); c.kota = 1; c.O[1].g = ['mum']; c.O[1].gt = 0; yer(c, 1, 3); expect(S.girdi(c, 1, { k: 'gorev' })).toBe(true); sar(c, 8); expect(c.bitti.neden).toBe('gorev');
  c = sade(); c.tel = false; c.kapi = false; yer(c, 0, 3); expect(S.girdi(c, 0, { k: 'is', f: 'kes' })).toBe(true); sar(c, 4); expect(c.bitti.neden).toBe('sabotaj'); c = sade(); yer(c, 1, 3); expect(S.girdi(c, 1, { k: 'is', f: 'kes' })).toBe(false);
  c = sade(); rol(c, 1, 'kiskirtici'); c.O.forEach((_, k) => yer(c, k, 6)); S.girdi(c, 2, { k: 'is', f: 'can' }); sar(c, 3); for (let k = 0; k < 6; k++) S.girdi(c, k, { k: 'oy', h: k === 1 ? -1 : 1 }); S.adim(c); expect(c.bitti).toEqual({ w: 'u', neden: 'atildi', kim: 1 });
  c = sade(); rol(c, 1, 'hirsiz').muc = 3; yer(c, 1, 0); c.kapi = false; expect(S.girdi(c, 1, { k: 'yet' })).toBe(false); c.kapi = true; expect(S.girdi(c, 1, { k: 'yet' })).toBe(true); expect(c.bitti.neden).toBe('kacti');
  c = sade(); Object.assign(rol(c, 1, 'intikamci'), { hedef: 2, hak: 1 }); yer(c, 1, 2); yer(c, 2, 2); yer(c, 0, 2); S.girdi(c, 0, { k: 'yet', h: 2 }); expect(c.O[1].r).toBe('kiskirtici'); c = sade(); Object.assign(rol(c, 1, 'intikamci'), { hedef: 2, hak: 1 }); yer(c, 1, 2); yer(c, 2, 2); expect(S.girdi(c, 1, { k: 'yet', h: 2 })).toBe(true); expect(c.bitti.kim).toBe(1);
  c = sade(4); c.O.forEach((_, k) => yer(c, k, 1)); S.girdi(c, 0, { k: 'yet', h: 1 }); expect(c.bitti).toBeUndefined(); c.O[0].bek = 0; S.girdi(c, 0, { k: 'yet', h: 2 }); expect(c.bitti.neden).toBe('cogunluk');
});
test('okunuş: her durumda boşluksuz cümle, eğik çizgi yok', () => { for (let t = 0; t < 12; t++) { const c = S.kur({ tohum: t, n: 8 }); let i = 0; while (!c.bitti && i++ < 6000) { for (let k = 0; k < 8; k++) S.bot(c, k, 1); S.adim(c); if (i % 60 === 0) for (let k = 0; k < 8; k++) { const o = okunus(S.goster(c, k), A); Object.values(o).forEach((x) => expect(/undefined|null|NaN|\/|\.\.|, ,|: $/.test(String(x))).toBe(false)); } } } });
test('her sesin dosyası ve her sahnenin ortamı vardır', () => {
  const l = new Set(readdirSync(new URL('../assets/ses', import.meta.url)).map((x) => x.split('.')[0])), bak = (a) => a && expect([a, l.has(a)]).toEqual([a, true]);
  isler.forEach((f) => { bak(olaySesi({ kod: 'is', p: { f } })); if (f !== 'gecit') bak(olaySesi({ kod: 'duydun', p: { f } })); }); for (const kod in DUYURU) for (const y of ['bicak', 'barut', 'zehir']) for (const c of [undefined, 1]) if (kod !== 'yapiyor' && kod !== 'duydun') bak(olaySesi({ kod, p: { y, c } })); ['ahsap', 'tas', 'camur'].forEach((z) => bak(olaySesi({ kod: 'yuru', p: { z } }))); ['snkazank', 'snkazanc', 'snkazanu'].forEach(bak);
  for (const s of [{ faz: 'toplanti' }, { kr: 3 }, { o: -1 }, ...ODA.map((_, o) => ({ o }))]) { const a = OYUN_SESLERI[sahne(s)]; expect(a).toBeTruthy(); bak(MEKANLAR[a[0]].ortam); }
});
test('masa: botlar oynar, sonuç takımlı ve roller yazar', () => {
  for (let n = 4; n <= 8; n += 2) { const m = yeniMasa({ id: 'x', oyun: 'davetli', kuran: 'A', ayar: {}, tohum: n * 5 }); for (let i = 0; i < n; i++) m.koltuklar.push({ ad: `Bot ${i}`, bot: true, zorluk: 1 }); baslat(m); const o = oyunBul('davetli'); let i = 0; while (m.durum === 'oynaniyor' && i++ < 4000) { o.canliAdim(baglam(m), 0.2, () => true); if (m.durum === 'oynaniyor') { o.gorunum(baglam(m), 0); JSON.stringify(o.canliGoster(m.d, 1)); } } expect(m.durum).toBe('bitti'); expect(m.sonuc.takim).toBe(true); expect(m.sonuc.siralama.every((s) => s.not)).toBe(true); expect(m.sonuc.siralama.some((s) => s.yer === 1)).toBe(true); }
});
