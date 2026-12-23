// 4.1: botlarla oynanırken bulunan kural hatalarının sınamaları
import { test, expect } from 'bun:test';
import { oyunBul } from '../src/oyunlar';
import { yeniMasa, baslat, hamleYap, baglam } from '../src/cekirdek/masa';
import { alimlar } from '../src/oyunlar/scopa';
import { bitisler } from '../src/oyunlar/okey';
import { parcalar } from '../src/oyunlar/acgozlu';
import { kart } from '../src/cekirdek/kartlar';
const masa = (oyun, n, ayar) => { const m = yeniMasa({ id: 'x', oyun, kuran: 'a', ayar, tohum: 5 }); m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: 'ABCDEF'[i], bot: true, zorluk: 1 })); expect(baslat(m)).toBe(''); return m; };

test('Scopa: tek denk kart varken toplam yapılmaz, son kartla scopa olmaz', () => {
  const yer = [kart(0, 7), kart(1, 3), kart(2, 4)];
  expect(alimlar(yer, kart(3, 7), false)).toEqual([[kart(0, 7)]]);
  expect(alimlar([kart(1, 3), kart(2, 4)], kart(3, 7), false)).toEqual([[kart(1, 3), kart(2, 4)]]);
  for (const [son, beklenen] of [[true, 0], [false, 1]]) {
    const m = masa('scopa', 2, { hedef: '11' }), d = m.d; d.sira = 0; d.yer = [kart(0, 5)]; d.eller = [[kart(1, 5)], son ? [] : [kart(2, 2)]]; d.deste = [];
    hamleYap(m, 0, { k: 'at', c: kart(1, 5), al: [kart(0, 5)] });
    expect(m.olaylar.filter((x) => /scopa yaptı/.test(x.m || '')).length).toBe(beklenen);
  }
});
test('Okey: çiftle bitiş ve okey atarak bitiş önce önerilir, 4 puan düşürür', () => {
  // Yedi çift + okey: okey atılınca biter
  const ok = 51, tas = [0, 1, 6, 7, 12, 13, 28, 29, 40, 41, 60, 61, 80, 81], el = [...tas, 102];
  expect(bitisler(el, ok)).toContain(102);
  // Üç perle biten elde okey fazlaysa önce okey atarak bitiş önerilir
  const per = [0, 2, 4, 6, 8, 26, 28, 30, 32, 34, 52, 54, 56, 58]; expect(bitisler([...per, 102], ok)[0]).toBe(102);
  const el2 = [...tas, 90]; expect(bitisler(el2, ok)).toEqual([90]);
  const m = masa('okey', 4, { puan: '10' }), d = m.d; d.sira = 0; d.asama = 'at'; d.ok = ok; d.eller[0] = el2; hamleYap(m, 0, { k: 'bitir', c: 90 }); expect(m.d.puan).toEqual([10, 6, 6, 6]);
});
test('Domino: kilitlenince en az nokta eşitse puan yazılmaz', () => {
  const m = masa('domino', 2, { hedef: '50' }), d = m.d; Object.assign(d, { sira: 0, pas: 1, depo: [], zincir: [[6, 6]], eller: [[[1, 2]], [[0, 3]]] });
  hamleYap(m, 0, { k: 'pas' }); expect(m.d.puan).toEqual([0, 0]); expect(m.d.el).toBe(2); expect(m.durum).toBe('oynaniyor');
});
test('Satranç: başlangıç konumu üçüncü kez oluşunca berabere', () => {
  const m = masa('satranc', 2, { renk: 'beyaz' }); const l = [[62, 45], [6, 21], [45, 62], [21, 6]];
  for (let i = 0; i < 8; i++) expect(hamleYap(m, i % 2, { k: 'oyna', a: l[i % 4][0], b: l[i % 4][1] })).toBe('');
  expect(m.durum).toBe('bitti'); expect(m.sonuc.berabere).toBe(true);
});
test('Dama: tek damalar karşılaşınca alabilen kazanır', () => {
  const t = Array(64).fill(0); t[8] = -2; t[49] = 2;
  const m = masa('dama', 2, {}); m.d.t = t; m.d.sira = 0;
  expect(hamleYap(m, 0, { k: 'oyna', y: [49, 48], al: [] })).toBe(''); expect(m.durum).toBe('oynaniyor');
  const m2 = masa('dama', 2, {}); const u = Array(64).fill(0); u[8] = -2; u[49] = 2; m2.d.t = u; m2.d.sira = 0; expect(hamleYap(m2, 0, { k: 'oyna', y: [49, 50], al: [] })).toBe(''); expect(m2.sonuc.berabere).toBe(true);
});
test('Exploding Kittens: deste boşken kedi yalnız üste konur', () => {
  const m = masa('barut', 2, {}); Object.assign(m.d, { asama: 'gom', deste: [], sira: 0 }); expect(oyunBul('barut').hamleler(m.d, 0, baglam(m))).toEqual([{ k: 'gom', i: 0 }]); expect(oyunBul('barut').bot(baglam(m), 0, 2).i).toBe(0);
});
test('Kelime Avı: şapkalı yazılan harf kaybolmaz', () => {
  const m = masa('kelime', 2, {}); m.d.kelime = 'KAĞIT'; m.d.sira = 0; expect(hamleYap(m, 0, { k: 'tahmin', v: 'kâğıt' })).toBe(''); expect(m.d.puan[0]).toBe(80);
});
test('Farkle: puanlı parçalar hazır hamle olarak gelir, ayırdıkça birikir', () => {
  expect(parcalar([1, 2, 4, 4, 4, 5]).map((x) => `${x.e} ${x.p}`)).toEqual(['Üç tane 4 400', 'Tek 1 100', 'Tek 5 50']);
  expect(parcalar([1, 2, 3, 4, 5, 6])[0].e).toBe('Birden altıya sıralı'); expect(parcalar([2, 2, 3, 3, 4, 4])[0].e).toBe('Üç çift'); expect(parcalar([2, 3, 4, 6])).toEqual([]);
  const m = masa('acgozlu', 2, {}), d = m.d; d.sira = 0; d.zar = [1, 2, 4, 4, 4, 5];
  expect(hamleYap(m, 0, { k: 'al' })).not.toBe(''); expect(hamleYap(m, 0, { k: 'at' })).not.toBe('');
  expect(hamleYap(m, 0, { k: 'ayir', sec: [2, 3, 4] })).toBe(''); expect(hamleYap(m, 0, { k: 'ayir', sec: [0] })).toBe(''); expect(d.zar).toEqual([2, 5]);
  expect(hamleYap(m, 0, { k: 'al' })).toBe(''); expect(d.puan[0]).toBe(500); expect(d.sira).toBe(1);
});
test('Farkle: giriş barajı ve en az alınacak puan', () => {
  const m = masa('acgozlu', 2, { giris: '500', enaz: '200' }), d = m.d; Object.assign(d, { sira: 0, zar: null, birikim: 450, ayrildi: true, adet: 3 });
  expect(hamleYap(m, 0, { k: 'al' })).not.toBe(''); d.birikim = 500; expect(hamleYap(m, 0, { k: 'al' })).toBe('');
  Object.assign(d, { sira: 0, zar: null, birikim: 150, ayrildi: true }); expect(hamleYap(m, 0, { k: 'al' })).not.toBe(''); d.birikim = 200; expect(hamleYap(m, 0, { k: 'al' })).toBe(''); expect(d.puan[0]).toBe(700);
});
