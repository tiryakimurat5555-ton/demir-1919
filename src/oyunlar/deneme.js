// Bilgisayarın hamleyi önce kopya masada denemesi için: aynı durum, sessiz olaylar, başka zar. Asıl masaya dokunmaz.
export function kopyaMasa(b, tohum) {
  const m = { ...b.m, d: JSON.parse(JSON.stringify(b.m.d)), olaylar: [] };
  let t = (tohum >>> 0) || 1; const bos = () => {};
  const r = () => { t = (t + 0x6d2b79f5) >>> 0; let x = t; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const y = {
    m, get d() { return m.d; }, set d(v) { m.d = v; }, n: b.n, ayar: b.ayar, deneme: true, r, tam: (n) => Math.floor(r() * n), sec: (a) => a[Math.floor(r() * a.length)],
    karistir: (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    ad: b.ad, yaz: bos, yap: bos, ozel: bos, ara: bos, sonraki: b.sonraki, bitir: () => { m.durum = 'bitti'; },
  };
  return y;
}
