import { test, expect } from 'bun:test';
import { OYUNLAR } from '../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, hamleYap } from '../src/cekirdek/masa';

const N = +(process.env.N || 12);
function oyna(o, n, ayar, tohum, kay) {
  const m = yeniMasa({ id: 'x', oyun: o.id, kuran: 'a', ayar, tohum });
  m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: ['Murat', 'Ayşe', 'Bora', 'Cem', 'Duru', 'Efe', 'Gül', 'Hale'][i], bot: true, zorluk: (i + kay) % 3 }));
  expect(baslat(m)).toBe('');
  let s = 0, son = 0, enUzun = 0;
  const topla = [];
  while (m.durum === 'oynaniyor') {
    if (++s > 30000) throw new Error(`${o.id} bitmiyor`);
    const t = performance.now();
    botHamlesi(m);
    enUzun = Math.max(enUzun, performance.now() - t);
    if (m.botHatasi) throw new Error(m.botHatasi);
    for (const x of m.olaylar) if (x.no > son) { topla.push(x); son = x.no; }
    if (s % 7 === 0 || m.durum === 'bitti') {
      JSON.parse(JSON.stringify(m));
      for (let k = 0; k < n; k++) {
        const g = masaGorunumu(m, k);
        const y = JSON.stringify(g);
        if (/undefined|NaN/.test(y)) throw new Error(`${o.id} görünümde tanımsız: ${y.match(/.{40}(undefined|NaN).{40}/)}`);
        // Ekrana çıkan her hamle geçerli olmalı
        if (m.durum === 'oynaniyor' && m.d.sira === k && s % 21 === 0) {
          const h = [];
          const gez = (a) => { if (!a) return; if (a.h && !a.secimli && !a.girdi) h.push(a.h); (a.secenek || []).forEach(gez); };
          g.g.bolgeler.forEach((b) => ['ogeler', 'hucreler', 'gidis', 'sutunlar', 'satirlar', 'dogrudan', 'benim'].forEach((q) => (b[q] || []).forEach(gez)));
          (g.g.eylemler || []).forEach(gez);
          if (!h.length && !(g.g.eylemler || []).some((e) => e.secimli)) throw new Error(`${o.id}: oyuncunun yapacak hamlesi yok: ${g.g.durum}`);
          for (const x of h.slice(0, 8)) { const kop = JSON.parse(JSON.stringify(m)); const e = hamleYap(kop, k, x); if (e) throw new Error(`${o.id} ekrandaki hamle reddedildi ${JSON.stringify(x)}: ${e}`); }
        }
        // Rakip gizli bilgisi sızmasın
        for (const ol of g.olaylar) expect(ol.m).toBeTruthy();
      }
    }
  }
  for (const x of topla) { const t = [x.m, ...Object.values(x.ozel || {})].join(' '); if (/undefined|NaN|null|\.\./.test(t)) throw new Error(`${o.id} metin: ${t}`); }
  return { m, s, enUzun, topla };
}
for (const o of OYUNLAR) {
  test(o.ad, () => {
    let top = 0, uz = 0, i = 0;
    const kaz = [0, 0, 0];
    for (let t = 0; t < N; t++) {
      const sayilar = o.sayilar || Array.from({ length: o.enCok - o.enAz + 1 }, (_, x) => o.enAz + x);
      const ayar = {};
      (o.ayarlar || []).forEach((a, x) => { ayar[a.id] = a.secenekler[(t + x) % a.secenekler.length][0]; });
      const r = oyna(o, sayilar[t % sayilar.length], ayar, 1000 + t * 77, t);
      top += r.s; uz = Math.max(uz, r.enUzun); i++;
      r.m.sonuc.siralama.filter((x) => x.yer === 1).forEach((x) => kaz[(x.k + t) % 3]++);
      if (t === 0 && process.env.YAZ === o.id) console.log(r.topla.map((x) => x.m || JSON.stringify(x.ozel)).join('\n'));
    }
    console.log(o.id.padEnd(9), 'ort hamle', Math.round(top / i), 'en uzun bot', uz.toFixed(0) + 'ms', 'kazanan kolay/orta/zor', kaz.join('/'));
  }, 600000);
}
