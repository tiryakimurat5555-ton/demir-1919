// Botlarla oynatıp ekrana giden bütün metinleri toplar
import { OYUNLAR, oyunBul } from '../../src/oyunlar';
import { yeniMasa, baslat, botHamlesi, masaGorunumu, izleyiciGorunumu, hamleYap, baglam } from '../../src/cekirdek/masa';
import { derli } from '../../src/arayuz/derli';
import { sade } from '../../src/arayuz/sade';
const ALAN = new Set(['e','durum','kisa','deger','alt','bilgi','soru','metin','bos','ad','etiket','onay','eSay','m','girdi','bitis','hucreAd','okunus','not','birim']);
export function korpus(N = 1, oyun = process.env.OYUN) {
const S = new Map(); const ekle = (s, o) => { if (typeof s === 'string' && s && !S.has(s)) S.set(s, o); };
const gez = (x, o, k) => { if (typeof x === 'string') { if (ALAN.has(k)) ekle(x, o); } else if (Array.isArray(x)) x.forEach((y) => gez(y, o, k === 'oyuncular' || k === 'okumalar' || k === 'oyuncuKisa' || k==='secenekler' ? 'e' : k)); else if (x && typeof x === 'object') for (const q in x) if (q !== 'h' && q !== 'g') gez(x[q], o, q); };
const ad = ['Defne','Yaman','Nehir','Selim','Aras','Ceren','Bora','Deniz'];
for (const o of OYUNLAR) { if (oyun && o.id !== oyun) continue;
  gez({ e: o.ad, a: { e: o.ozet }, k: { e: o.kurallar }, c: { e: (o.cesitler || []).flat() } }, o.id); for (const s of o.ayarlar || []) { ekle(s.ad, o.id); s.grup && ekle(s.grup, o.id); (s.secenekler || []).forEach((q) => ekle(q[1], o.id)); }
  for (let t = 0; t < N * 4; t++) { const ns = o.sayilar || Array.from({ length: o.enCok - o.enAz + 1 }, (_, i) => o.enAz + i), n = ns[t % ns.length]; const ayar = {}; for (const s of o.ayarlar || []) if (t) ayar[s.id] = s.secenekler[(t * 7 + s.id.length * 3) % s.secenekler.length][0];
    const m = yeniMasa({ id: 'x', oyun: o.id, kuran: 'Defne', ayar, tohum: 100 + t }); m.koltuklar = ad.slice(0, n).map((a, i) => ({ ad: a, bot: true, zorluk: (t + i) % 3 })); if (baslat(m)) continue; let c = 0; const bas = Date.now();
    while (m.durum === 'oynaniyor' && c++ < 700 && Date.now() - bas < 2500) { const k = Math.max(0, m.d.sira); if (o.canli) m.olaylar.forEach((x) => x.izle && ekle(x.m, o.id)); if (c % 3 === 0 || c < 40) for (const q of [k, 0]) { const g = masaGorunumu(m, q); gez(g.g, o.id); g.olaylar.forEach((x) => ekle(x.m, o.id)); if (c % 9 === 0) { gez(derli(sade(masaGorunumu(m, q).g, n), o.id), o.id); } }
      if (c % 11 === 0) { const w = baglam(m); let l = []; try { l = o.hamleler(m.d, k, w); } catch (e) {} if (l.length) { const h = l[(c * 7) % l.length]; if (!hamleYap(m, k, h)) { masaGorunumu(m, 0).olaylar.forEach((x) => ekle(x.m, o.id)); continue; } } } botHamlesi(m); masaGorunumu(m, 0).olaylar.slice(-6).forEach((x) => ekle(x.m, o.id)); masaGorunumu(m, 1 % n).olaylar.slice(-6).forEach((x) => ekle(x.m, o.id)); if (m.ara) { m.ara.son = 1; gez(masaGorunumu(m, 0).g, o.id); } }
    if (m.sonuc) { ekle(m.sonuc.birim, o.id); m.sonuc.siralama.forEach((x) => ekle(x.not, o.id)); }
  } }
  return [...S];
}
if (import.meta.main) { const l = korpus(+(process.env.N || 3)); await Bun.write('/tmp/korpus.json', JSON.stringify(l)); console.log(l.length); }
