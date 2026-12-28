// Rastgele ve bilgisayar oyuncularla karışık partiler: takılma, reddedilen hamle, ekranda eksik hamle, bozuk metin arar. Çok parti: N=300 OYUN=okey,uno
import { test, expect } from 'bun:test';
import { OYUNLAR } from '../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu, hamleYap, baglam } from '../src/cekirdek/masa';
const N = +(process.env.N || 25), SEC = process.env.OYUN;
let z = 12345; const R = (n) => { z = (z * 48271) % 2147483647; return z % n; };
const AD = ['Murat', 'Ayşe', 'Bora', 'Cem', 'Duru', 'Efe', 'Gül', 'Hale'];
const ek = (g) => { const h = []; const gez = (a) => { if (!a) return; if (a.h && !a.secimli && !a.girdi) h.push(a.h); (a.secenek || []).forEach(gez); }; g.bolgeler.forEach((b) => ['ogeler', 'hucreler', 'gidis', 'sutunlar', 'satirlar', 'dogrudan', 'benim'].forEach((q) => (b[q] || []).forEach((x) => { gez(x); (x.yan || []).forEach(gez); (x.ogeler||[]).forEach(gez); }))); (g.eylemler || []).forEach(gez); return h; };
const kanon = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? '{' + Object.keys(x).sort().map((k) => k + ':' + kanon(x[k])).join() + '}' : JSON.stringify(x));
const hata = {}; const say = (o, m) => { const k = o + ' | ' + m; hata[k] = (hata[k] || 0) + 1; };
for (const o of OYUNLAR.filter((x) => !SEC || SEC.split(',').includes(x.id))) test(o.id, () => {
  const uz = []; let bera = 0;
  for (let t = 0; t < N; t++) {
    const s = o.sayilar || Array.from({ length: o.enCok - o.enAz + 1 }, (_, x) => o.enAz + x), n = s[R(s.length)], ayar = {};
    (o.ayarlar || []).forEach((a) => { ayar[a.id] = a.secenekler[R(a.secenekler.length)][0]; });
    const m = yeniMasa({ id: 'x', oyun: o.id, kuran: 'a', ayar, tohum: 1 + R(1e9) }); const kip = R(3); // 0 hep bot, 1 bir kişi rastgele, 2 hepsi rastgele
    m.koltuklar = Array.from({ length: n }, (_, i) => ({ ad: AD[i], bot: true, zorluk: R(3) }));
    const bi = () => `n${n} ${JSON.stringify(ayar)} kip${kip}`;
    try {
      const e = baslat(m); if (e) { say(o.id, 'başlamadı ' + e); continue; }
      let c = 0, son = 0;
      while (m.durum === 'oynaniyor' && c++ < (o.id === 'emlak' ? 60000 : 6000)) {
        if (o.canli && o.canli(m.d)) { botHamlesi(m); continue; }
        const k = m.d.sira; if (!(k >= 0 && k < n)) { say(o.id, 'sıra bozuk ' + k); break; }
        const ras = kip === 2 || (kip === 1 && k === 0);
        if (ras) {
          const l = o.hamleler(m.d, k, baglam(m)), g = masaGorunumu(m, k).g, eh = ek(g), sec = (g.eylemler || []).some((x) => x.secimli || x.girdi);
          // Aynı kartlar ekranda tek öğedir: kart numarası yerine türü karşılaştırılır
          const tr = (h) => (['barut', 'binkm'].includes(o.id) && h.c !== undefined ? { ...h, c: m.d.eller[k].find((x) => x.id === h.c).t } : h);
          const set = new Set(eh.map((h) => kanon(tr(h))));
          if (!l.length && !sec) { say(o.id, 'hamle yok'); break; }
          if (!sec) for (const h of l) if (o.id !== 'yalanci' && h.k !== 'bitir' && !set.has(kanon(tr(h)))) say(o.id, 'ekranda yok: ' + Object.keys(h).join() + ' ' + h.k + ' ' + g.durum.replace(/\d+/g, '#'));
          const h = (eh.length && R(4)) || !l.length ? eh[R(eh.length)] : l[R(l.length)];
          if (h) { const y = hamleYap(m, k, h); if (y) { say(o.id, `reddedildi ${h.k} ${y}`); botHamlesi(m); } } else botHamlesi(m);
        } else botHamlesi(m);
        if (m.botHatasi) { say(o.id, m.botHatasi.replace(/\d+/g, '#')); m.botHatasi = ''; }
        for (const x of m.olaylar) if (x.no > son) { son = x.no; const y = [x.m, ...Object.values(x.ozel || {})].filter(Boolean).join(' '); if (/undefined|NaN|null|\.\.| {2}| ,| \.|\[object/.test(y)) say(o.id, 'metin ' + y); }
        if (c % 5 === 0) for (let q = 0; q < n; q++) { const y = JSON.stringify(masaGorunumu(m, q)); if (/undefined|NaN/.test(y)) say(o.id, 'görünüm'); }
        if (c % 11 === 0) izleyiciGorunumu(m);
      }
      if (m.durum === 'oynaniyor' && c >= (o.id === 'emlak' ? 60000 : 6000)) say(o.id, 'uzun ' + bi());
      if (m.durum === 'bitti') { uz.push(c); for (let q = 0; q < n; q++) masaGorunumu(m, q); if (m.sonuc.berabere) bera++; }
    } catch (e) { say(o.id, 'ÇÖKTÜ ' + e.message + ' ' + (e.stack || '').split('\n')[1] + bi()); }
  }
  uz.sort((a, b) => a - b); console.log(o.id.padEnd(9), 'biten', uz.length, 'orta', uz[uz.length >> 1], 'en çok', uz.at(-1), 'berabere', bera);
  // Yalnız rastgele oynayanlar bir türlü bitiremeyebilir
  for (const k in hata) if (k.includes('uzun') && k.endsWith('kip2')) delete hata[k];
  for (const k in hata) if (k.startsWith(o.id + ' ')) console.log('   ', hata[k], k.slice(0, 330));
  expect(Object.keys(hata).filter((k) => k.startsWith(o.id + ' '))).toEqual([]);
}, 900000);
