// Uygulamanın dili. Kod ve sunucu Türkçe konuşur; metin ekrana (Yazi), etikete (etk) ya da sese (soyle) giderken çevrilir.
// Oyuncunun yazdığı metin `ham()` ile işaretlenir, çevrilmez. Yeni dil: araclar/dil/OKU.md
import { useAyar, ayarOku } from '../arayuz/ayarlar';
import { DILLER } from './diller';
import { motorKur } from './motor';

const VERI = { en: () => require('./veri/en'), de: () => require('./veri/de'), es: () => require('./veri/es'), fr: () => require('./veri/fr') };
export const DIL_LISTESI = [['tr', 'Türkçe'], ...Object.keys(VERI).map((d) => [d, DILLER[d].ad])];
// Telefonun dili listede varsa o, yoksa İngilizce
const telefon = (() => { try { return Intl.DateTimeFormat().resolvedOptions().locale.slice(0, 2); } catch (e) { return 'tr'; } })();
const ILK = telefon === 'tr' || VERI[telefon] ? telefon : 'en';
const sec = (a) => (a.dil && (a.dil === 'tr' || VERI[a.dil]) ? a.dil : ILK);
export const dilKodu = () => sec(ayarOku());
export const useDil = () => sec(useAyar());
export const sesDili = () => { const d = dilKodu(); return d === 'tr' ? 'tr-TR' : DILLER[d].ses; };

// Vale, kız, papazın kart üstündeki harfi
export const dilKarti = () => { const d = dilKodu(); return d === 'tr' ? {} : { 11: DILLER[d].kart[0], 12: DILLER[d].kart[1], 13: DILLER[d].kart[2] }; };

const motorlar = {}, adlar = new Set();
let oyun = '';
function motor() {
  const d = dilKodu(); if (d === 'tr') return null;
  if (!motorlar[d]) { const { ANAHTAR, YUKLEM } = require('./veri/anahtar'), v = VERI[d](); motorlar[d] = motorKur({ anahtar: ANAHTAR, ceviri: v.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[d], ozel: v.OZEL }); motorlar[d].adEkle(adlar); motorlar[d].baglam(oyun); }
  return motorlar[d];
}
// Açık masanın oyunu: aynı söz oyundan oyuna değişir (Kale: satrançta Rook)
export const dilOyunu = (o) => { oyun = o || ''; const m = motor(); if (m) m.baglam(oyun); };
// Oyuncu adları çevrilmez. Sunucudan gelen her şeyde kişi, `ad` ile birlikte `simge` ya da `m` (mesaj) taşır
export function adlariTopla(v, n = 0) {
  if (!v || typeof v !== 'object' || n > 6) return;
  const yeni = []; const gez = (x, k) => {
    if (!x || typeof x !== 'object' || k > 6) return;
    if (Array.isArray(x)) return x.forEach((q) => gez(q, k + 1));
    if (typeof x.ad === 'string' && ('simge' in x || 'm' in x)) yeni.push(x.ad);
    for (const a of ['kimden', 'kuran', 'adlar', 'rakipler', 'ortak', 'rakip', 'hazir', 'sorulan']) if (typeof x[a] === 'string' && a !== 'kimden') yeni.push(x[a]); else if (Array.isArray(x[a])) x[a].forEach((q) => typeof q === 'string' && yeni.push(q));
    if (typeof x.kimden === 'string' && !('simge' in x)) yeni.push(x.kimden);
    for (const a in x) if (a !== 'g') gez(x[a], k + 1);
  };
  gez(v, 0); adEkle(yeni);
}
export function adEkle(l) { const y = l.filter((a) => a && !adlar.has(a)); if (!y.length) return; y.forEach((a) => adlar.add(a)); for (const d in motorlar) motorlar[d].adEkle(y); }

const AC = '\uE000', KAPA = '\uE001', YER = '\uE002', HAM = /\uE000([^\uE001]*)\uE001/g;
export const ham = (s) => (s && dilKodu() !== 'tr' ? `${AC}${String(s).replace(/[\uE000-\uE002]/g, '')}${KAPA}` : s);
const bir = (m, s) => { if (typeof window === 'undefined' || !window.__dil) return m.cevir(s); const c = m.tam(s); window.__dil(s, c.t, c.ok); return c.t; }; // tarayıcıda sınama: çevrilemeyenler toplanır
export function cv(s) {
  if (typeof s !== 'string' || !s) return s;
  const m = motor(); if (!m) return s.replace(/(\d)n(?=[.!]?$)/, '$1');
  if (!s.includes(AC)) return s.includes('\n') ? s.split('\n').map((x) => bir(m, x)).join('\n') : bir(m, s);
  const l = []; s = s.replace(HAM, (_, x) => { l.push(x); return YER; });
  if (s === YER) return l[0];
  m.adEkle([YER]); let i = 0; return m.cevir(s).replace(/\uE002/g, () => l[i++] ?? '');
}
// Ekran okuyucu etiketi; telefonun dili farklıysa doğru sesle okunsun diye dili de yazar
export const etk = (e) => (e ? { accessibilityLabel: cv(e), ...(dilKodu() !== telefon ? { accessibilityLanguage: dilKodu() } : null) } : null);
// Yazi'nin çocukları: yan yana sözler tek cümle olarak çevrilir, araya giren öğeler yerinde kalır
export function cvCocuk(c) {
  if (typeof c === 'string') return cv(c);
  if (!Array.isArray(c) || !motor()) return c;
  if (c.every((x) => x === null || x === undefined || typeof x !== 'object')) return cv(c.filter((x) => x !== null && x !== undefined && typeof x !== 'boolean').join(''));
  return c.map((x) => (typeof x === 'string' ? cv(x) : x));
}
