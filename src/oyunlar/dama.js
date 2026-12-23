// Türk daması. Tahta 0..63, 0 = a8. Taş: 1 taş, 2 dama; birinci oyuncu +, yukarı oynar.
import { kareAdi } from './satranc';

const YON = [-8, 8, -1, 1];
const adim = (c, y) => { const s = c & 7; if (y === -1 && s === 0) return -1; if (y === 1 && s === 7) return -1; const h = c + y; return h < 0 || h > 63 ? -1 : h; };
function alimlar(t, c, v, r, gelen) {
  // Bir taşın bütün alma yolları: {yol:[...], al:[...]}
  const l = [];
  for (const y of YON) {
    if (Math.abs(v) === 1 && y === 8 * r) continue;
    if (Math.abs(v) === 2 && gelen !== undefined && y === -gelen) continue;
    let x = adim(c, y);
    if (Math.abs(v) === 2) while (x >= 0 && !t[x]) x = adim(x, y);
    if (x < 0 || t[x] * r >= 0) continue;
    let h = adim(x, y);
    while (h >= 0 && !t[h]) {
      const u = t.slice(); u[c] = 0; u[x] = 0; u[h] = v;
      const dv = alimlar(u, h, v, r, y);
      if (dv.length) dv.forEach((d) => l.push({ yol: [c, ...d.yol], al: [x, ...d.al] })); else l.push({ yol: [c, h], al: [x] });
      if (Math.abs(v) === 1) break;
      h = adim(h, y);
    }
  }
  return l;
}
export function damaHamleleri(t, r) {
  let al = [];
  for (let c = 0; c < 64; c++) if (t[c] * r > 0) al.push(...alimlar(t, c, t[c], r));
  if (al.length) { const m = Math.max(...al.map((x) => x.al.length)); al = al.filter((x) => x.al.length === m); const g = new Set(); return al.filter((x) => { const k = x.yol.join() + '/' + x.al.join(); if (g.has(k)) return false; g.add(k); return true; }); }
  const l = [];
  for (let c = 0; c < 64; c++) {
    const v = t[c] * r;
    if (v <= 0) continue;
    for (const y of YON) {
      if (v === 1 && y === 8 * r) continue;
      let h = adim(c, y);
      while (h >= 0 && !t[h]) { l.push({ yol: [c, h], al: [] }); if (v === 1) break; h = adim(h, y); }
    }
  }
  return l;
}
function oynat(t, h, r) {
  const u = t.slice(), a = h.yol[0], b = h.yol[h.yol.length - 1];
  const v = u[a];
  u[a] = 0; h.al.forEach((x) => { u[x] = 0; });
  u[b] = Math.abs(v) === 1 && b >> 3 === (r === 1 ? 0 : 7) ? 2 * r : v;
  return u;
}
const puan = (t) => { let p = 0; for (let c = 0; c < 64; c++) { const v = t[c]; if (!v) continue; const r = Math.sign(v), i = r === 1 ? 7 - (c >> 3) : c >> 3; p += r * (Math.abs(v) === 2 ? 480 : 100 + i * i * 1.2 + (i === 0 ? 4 : 0)); } return p; };
function ara(t, r, der, a, b, say) {
  if (say.n++ > say.enCok) { say.bitti = true; return puan(t) * r; }
  const l = damaHamleleri(t, r);
  if (!l.length) return -30000 - der;
  if (der <= 0 && !l[0].al.length) return puan(t) * r;
  for (const h of l) { const p = -ara(oynat(t, h, r), -r, der - 1, -b, -a, say); if (p > a) a = p; if (a >= b || say.bitti) break; }
  return a;
}
const hm = (h) => ({ k: 'oyna', y: h.yol, al: h.al });
export default {
  id: 'dama', ad: 'Dama', tur: 'tahta', geriAl: true, enAz: 2, enCok: 2, sure: '15 dakika',
  ozet: 'Türk daması: düz ilerle, almak zorundasın.',
  kurallar: [
    'Türk daması 64 karenin hepsinde, on altışar taşla oynanır. Sütunlar a’dan h’ye, satırlar 1’den 8’e adlandırılır.',
    'Taşlar bir kare ileri ya da yana gider; geri ve çapraz gitmez. Yanındaki rakip taşın arkası boşsa üstünden atlayıp onu alır.',
    'Alma zorunludur ve en çok taş alınan yol seçilmelidir. Art arda almalar tek hamlede yapılır.',
    'Son satıra ulaşan taş dama olur; düz yönlerde istediği kadar gider ve uzaktan alabilir.',
    'Rakibin taşlarını bitiren ya da hamlesiz bırakan kazanır. Kırk hamle boyunca taş alınmaz ve taş ilerlemezse oyun berabere biter. İki tarafta da tek dama kalırsa yine beraberedir.',
  ],
  ayarlar: [],
  kur(b) { const t = Array(64).fill(0); for (let i = 8; i < 24; i++) t[i] = -1; for (let i = 40; i < 56; i++) t[i] = 1; Object.assign(b.d, { t, bos: 0, son: null, sira: b.tam(2) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'tas'); },
  hamleler: (d, k) => [...damaHamleleri(d.t, k ? -1 : 1).map(hm), { k: 'cekil' }],
  oyna(b, k, h) {
    const d = b.d, r = k ? -1 : 1;
    if (h.k === 'cekil') { b.yap(k, 'oyunu bıraktı', 'pas'); return b.bitir([0, 1].map((x) => (x !== k ? 1 : 0))); }
    const a = h.y[0], s = h.y[h.y.length - 1], v = Math.abs(d.t[a]);
    d.t = oynat(d.t, { yol: h.y, al: h.al }, r);
    d.son = { a, b: s };
    d.bos = h.al.length || (v === 1 && Math.abs(a - s) >= 8) ? 0 : d.bos + 1;
    const oldu = v === 1 && Math.abs(d.t[s]) === 2;
    (d.onceki = d.onceki || [null, null])[k] = { a: h.y[0], b: h.y[h.y.length - 1] };
    b.yap(k, `${h.y.map(kareAdi).join(' ')} ${h.al.length ? `ile ${h.al.length} taş aldı` : 'oynadı'}`, h.al.length ? 'topla' : 'tas');
    if (oldu) b.yap(k, 'dama yaptı', 'pisti');
    if (!damaHamleleri(d.t, -r).length) return b.bitir([0, 1].map((x) => (x === k ? 1 : 0)));
    const say = (x) => d.t.filter((y) => y * x > 0);
    if (d.bos >= 80 || (say(1).length === 1 && say(-1).length === 1 && Math.abs(say(1)[0]) === 2 && Math.abs(say(-1)[0]) === 2 && !damaHamleleri(d.t, -r)[0].al.length)) return b.bitir([0.5, 0.5]);
    d.sira = 1 - k;
  },
  bot(b, k, z) {
    const r = k ? -1 : 1, t = b.d.t, l = damaHamleleri(t, r);
    if (l.length === 1 || (z === 0 && b.r() < 0.3)) return hm(b.sec(l));
    // Bir önceki hamlesini geri almasın, oyun ilerlesin
    const o = (b.d.onceki || [])[k], geri = (h) => !!o && !h.al.length && h.yol[0] === o.b && h.yol[h.yol.length - 1] === o.a;
    const say = { n: 0, enCok: [200, 2000, 7000][z] };
    let sec = l[0];
    for (let der = 1; der <= [1, 3, 6][z] && !say.bitti; der++) {
      let a = -1e9, s = null;
      // Pencere şans payı kadar geniş: yoksa elenen kötü hamle, şans payıyla en iyiyi geçer
      for (const h of l) { const p = -ara(oynat(t, h, r), -r, der - 1, -1e9, 3 - a, say) + b.r() * 3 - (geri(h) ? 25 : 0); if (say.bitti) break; if (p > a) { a = p; s = h; } }
      if (s && !say.bitti) sec = s;
    }
    return hm(sec);
  },
  gorunum(b, k) {
    const d = b.d, r = k ? -1 : 1, benim = d.sira === k;
    const l = benim ? damaHamleleri(d.t, r) : [];
    const sira = Array.from({ length: 64 }, (_, i) => (k ? 63 - i : i));
    const say = (x, y) => d.t.filter((v) => v === x * y).length;
    return {
      durum: (l[0] && l[0].al.length ? `${l[0].al.length} taş almak zorundasın. ` : '') + (d.son ? `Son hamle ${kareAdi(d.son.a)} ${kareAdi(d.son.b)}` : 'Oyun başlıyor'),
      kisa: l[0] && l[0].al.length ? `${l[0].al.length} taş almak zorundasın` : '',
      oyuncuKisa: [0, 1].map((x) => `${say(x ? -1 : 1, 1)} taş${say(x ? -1 : 1, 2) ? `, ${say(x ? -1 : 1, 2)} dama` : ''}`),
      oyuncular: [0, 1].map((x) => `${say(x ? -1 : 1, 1)} taş, ${say(x ? -1 : 1, 2)} dama`),
      bolgeler: [{ ad: 'Tahta', tur: 'tahta', stil: 'dama', satir: 8, sutun: 8, son: d.son,
        gidis: l.map((h) => ({ a: h.yol[0], b: h.yol[h.yol.length - 1], h: hm(h), e: h.yol.slice(1).map(kareAdi).join(', sonra ') + (h.al.length ? `, ${h.al.length} taş al` : '') })),
        hucreler: sira.map((c) => { const v = d.t[c] * r; const ad = Math.abs(v) === 2 ? 'Dama' : 'Taş'; return { id: c, e: v ? `${kareAdi(c)}, ${v > 0 ? (v === 2 ? 'daman' : 'taşın') : v === -2 ? 'rakip dama' : 'rakip taş'}` : `${kareAdi(c)}, boş`, p: d.t[c], benim: v > 0, koyu: ((c >> 3) + (c & 7)) % 2 === 1, kisa: v ? `${ad} ${kareAdi(c)}` : kareAdi(c) }; }) }],
      eylemler: benim ? [{ e: 'Oyunu bırak', menude: true, h: { k: 'cekil' }, onay: 'Oyunu bırakırsan rakibin kazanır.' }] : [],
    };
  },
};
