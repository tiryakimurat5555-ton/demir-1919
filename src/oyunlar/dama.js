// Türk daması. Tahta 0..63, 0 = a8. Taş: 1 taş, 2 dama; birinci oyuncu +, yukarı oynar.
import { kareAdi } from './satranc';

const YON = [-8, 8, -1, 1];
const adim = (c, y) => { const s = c & 7; if (y === -1 && s === 0) return -1; if (y === 1 && s === 7) return -1; const h = c + y; return h < 0 || h > 63 ? -1 : h; };
// Çapraz türler: İngiliz (taş yalnız ileri alır, dama bir kare gider) ve Rus (taş geri de alır, dama uzaktan gider)
const CAPRAZ = [-9, -7, 7, 9];
const yonler = (kr) => (kr === 'turk' ? YON : CAPRAZ);
const git = (c, y, kr) => { if (kr === 'turk') return adim(c, y); const h = c + y; return h < 0 || h > 63 || Math.abs((h & 7) - (c & 7)) !== 1 ? -1 : h; };
const geri = (y, r, kr) => (kr === 'turk' ? y === 8 * r : y * r > 0); // r = 1 yukarı, yani eksi yöne ilerler
const sonSira = (c, r) => c >> 3 === (r === 1 ? 0 : 7);
function alimlar(t, c, v, r, gelen, kr) {
  // Bir taşın bütün alma yolları: {yol:[...], al:[...]}
  const l = [], uzun = Math.abs(v) === 2 && kr !== 'ingiliz';
  for (const y of yonler(kr)) {
    if (Math.abs(v) === 1 && kr !== 'rus' && geri(y, r, kr)) continue;
    if (Math.abs(v) === 2 && kr !== 'ingiliz' && gelen !== undefined && y === -gelen) continue;
    let x = git(c, y, kr);
    if (uzun) while (x >= 0 && !t[x]) x = git(x, y, kr);
    if (x < 0 || t[x] * r >= 0) continue;
    let h = git(x, y, kr);
    const inis = [];
    while (h >= 0 && !t[h]) {
      // Türk damasında alınan taş hemen kalkar; çapraz türlerde hamle bitene kadar durur, üstünden yeniden geçilmez
      const u = t.slice(); u[c] = 0; u[x] = kr === 'turk' ? 0 : r * 9;
      const oldu = kr !== 'turk' && Math.abs(v) === 1 && sonSira(h, r), nv = oldu ? 2 * r : v;
      u[h] = nv;
      inis.push([h, oldu && kr === 'ingiliz' ? [] : alimlar(u, h, nv, r, y, kr)]);
      if (!uzun) break;
      h = git(h, y, kr);
    }
    // Rus: devamı olan iniş varken devamsız inişe konulmaz
    const surer = kr === 'rus' && inis.some((q) => q[1].length);
    for (const [q, dv] of inis) if (dv.length) dv.forEach((d) => l.push({ yol: [c, ...d.yol], al: [x, ...d.al] })); else if (!surer) l.push({ yol: [c, q], al: [x] });
  }
  return l;
}
export function damaHamleleri(t, r, kr = 'turk') {
  let al = [];
  for (let c = 0; c < 64; c++) if (t[c] * r > 0) al.push(...alimlar(t, c, t[c], r, undefined, kr));
  if (al.length) { if (kr === 'turk') { const m = Math.max(...al.map((x) => x.al.length)); al = al.filter((x) => x.al.length === m); } const g = new Set(); return al.filter((x) => { const k = x.yol.join() + '/' + x.al.join(); if (g.has(k)) return false; g.add(k); return true; }); }
  const l = [];
  for (let c = 0; c < 64; c++) {
    const v = t[c] * r;
    if (v <= 0) continue;
    for (const y of yonler(kr)) {
      if (v === 1 && geri(y, r, kr)) continue;
      let h = git(c, y, kr);
      while (h >= 0 && !t[h]) { l.push({ yol: [c, h], al: [] }); if (v === 1 || kr === 'ingiliz') break; h = git(h, y, kr); }
    }
  }
  return l;
}
function oynat(t, h, r, kr = 'turk') {
  const u = t.slice(), a = h.yol[0], b = h.yol[h.yol.length - 1];
  const v = u[a];
  u[a] = 0; h.al.forEach((x) => { u[x] = 0; });
  u[b] = Math.abs(v) === 1 && (kr === 'rus' ? h.yol.slice(1).some((c) => sonSira(c, r)) : sonSira(b, r)) ? 2 * r : v;
  return u;
}
const turu = (b) => b.ayar.tur || 'turk';
const puan = (t, kr) => { let p = 0; for (let c = 0; c < 64; c++) { const v = t[c]; if (!v) continue; const r = Math.sign(v), i = r === 1 ? 7 - (c >> 3) : c >> 3; p += r * (Math.abs(v) === 2 ? (kr === 'ingiliz' ? 190 : kr === 'rus' ? 330 : 480) : 100 + i * i * 1.2 + (i === 0 ? 4 : 0)); } return p; };
function ara(t, r, der, a, b, say, kr) {
  if (say.n++ > say.enCok) { say.bitti = true; return puan(t, kr) * r; }
  const l = damaHamleleri(t, r, kr);
  if (!l.length) return -30000 - der;
  if (der <= 0 && !l[0].al.length) return puan(t, kr) * r;
  for (const h of l) { const p = -ara(oynat(t, h, r, kr), -r, der - 1, -b, -a, say, kr); if (p > a) a = p; if (a >= b || say.bitti) break; }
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
  cesitler: [
    ['İngiliz daması', 'Taşlar koyu karelerde çapraz gider, on ikişer taş vardır. Taş yalnız ileri gider ve ileri alır. Almak zorunludur ama en çok alanı seçmek gerekmez. Dama her yöne birer kare gider.'],
    ['Rus daması', 'Çapraz oynanır, on ikişer taş vardır. Taş ileri gider ama geriye de alır. Dama çaprazda istediği kadar gider ve uzaktan alır. Alırken son satıra uğrayan taş hemen dama olur ve dama gibi almayı sürdürür.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'turk', secenekler: [['turk', 'Türk daması'], ['ingiliz', 'İngiliz daması, çapraz'], ['rus', 'Rus daması, çapraz']] }],
  kur(b) { const t = Array(64).fill(0); if (turu(b) === 'turk') { for (let i = 8; i < 24; i++) t[i] = -1; for (let i = 40; i < 56; i++) t[i] = 1; } else for (let i = 0; i < 64; i++) if (((i >> 3) + (i & 7)) % 2) { if (i < 24) t[i] = -1; else if (i >= 40) t[i] = 1; } Object.assign(b.d, { t, bos: 0, son: null, sira: b.tam(2) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'tas'); },
  hamleler: (d, k, b) => [...damaHamleleri(d.t, k ? -1 : 1, turu(b)).map(hm), { k: 'cekil' }],
  oyna(b, k, h) {
    const d = b.d, r = k ? -1 : 1, kr = turu(b);
    if (h.k === 'cekil') { b.yap(k, 'oyunu bıraktı', 'pas'); return b.bitir([0, 1].map((x) => (x !== k ? 1 : 0))); }
    const a = h.y[0], s = h.y[h.y.length - 1], v = Math.abs(d.t[a]);
    d.t = oynat(d.t, { yol: h.y, al: h.al }, r, kr);
    d.son = { a, b: s };
    d.bos = h.al.length || (v === 1 && a >> 3 !== s >> 3) ? 0 : d.bos + 1;
    const oldu = v === 1 && Math.abs(d.t[s]) === 2;
    (d.onceki = d.onceki || [null, null])[k] = { a: h.y[0], b: h.y[h.y.length - 1] };
    b.yap(k, `${h.y.map(kareAdi).join(' ')} ${h.al.length ? `ile ${h.al.length} taş aldı` : 'oynadı'}`, h.al.length ? 'topla' : 'tas');
    if (oldu) b.yap(k, 'dama yaptı', 'pisti');
    if (!damaHamleleri(d.t, -r, kr).length) return b.bitir([0, 1].map((x) => (x === k ? 1 : 0)));
    const say = (x) => d.t.filter((y) => y * x > 0);
    if (d.bos >= 80 || (say(1).length === 1 && say(-1).length === 1 && Math.abs(say(1)[0]) === 2 && Math.abs(say(-1)[0]) === 2 && !damaHamleleri(d.t, -r, kr)[0].al.length)) return b.bitir([0.5, 0.5]);
    d.sira = 1 - k;
  },
  bot(b, k, z) {
    const r = k ? -1 : 1, kr = turu(b), t = b.d.t, l = damaHamleleri(t, r, kr);
    if (l.length === 1 || (z === 0 && b.r() < 0.3)) return hm(b.sec(l));
    // Bir önceki hamlesini geri almasın, oyun ilerlesin
    const o = (b.d.onceki || [])[k], geri = (h) => !!o && !h.al.length && h.yol[0] === o.b && h.yol[h.yol.length - 1] === o.a;
    const say = { n: 0, enCok: [200, 2000, 7000][z] };
    let sec = l[0];
    for (let der = 1; der <= [1, 3, 6][z] && !say.bitti; der++) {
      let a = -1e9, s = null;
      // Pencere şans payı kadar geniş: yoksa elenen kötü hamle, şans payıyla en iyiyi geçer
      for (const h of l) { const p = -ara(oynat(t, h, r, kr), -r, der - 1, -1e9, 3 - a, say, kr) + b.r() * 3 - (geri(h) ? 25 : 0); if (say.bitti) break; if (p > a) { a = p; s = h; } }
      if (s && !say.bitti) sec = s;
    }
    return hm(sec);
  },
  gorunum(b, k) {
    const d = b.d, r = k ? -1 : 1, benim = d.sira === k;
    const kr = turu(b), l = benim ? damaHamleleri(d.t, r, kr) : [];
    const sira = Array.from({ length: 64 }, (_, i) => (k ? 63 - i : i));
    const say = (x, y) => d.t.filter((v) => v === x * y).length;
    return {
      durum: (l[0] && l[0].al.length ? (kr === 'turk' ? `${l[0].al.length} taş almak zorundasın. ` : 'Taş almak zorundasın. ') : '') + (d.son ? `Son hamle ${kareAdi(d.son.a)} ${kareAdi(d.son.b)}` : 'Oyun başlıyor'),
      kisa: l[0] && l[0].al.length ? (kr === 'turk' ? `${l[0].al.length} taş almak zorundasın` : 'Taş almak zorundasın') : '',
      oyuncuKisa: [0, 1].map((x) => `${say(x ? -1 : 1, 1)} taş${say(x ? -1 : 1, 2) ? `, ${say(x ? -1 : 1, 2)} dama` : ''}`),
      oyuncular: [0, 1].map((x) => `${say(x ? -1 : 1, 1)} taş, ${say(x ? -1 : 1, 2)} dama`),
      bolgeler: [{ ad: 'Tahta', tur: 'tahta', stil: kr === 'turk' ? 'dama' : 'capraz', satir: 8, sutun: 8, son: d.son,
        gidis: l.map((h) => ({ a: h.yol[0], b: h.yol[h.yol.length - 1], h: hm(h), e: h.yol.slice(1).map(kareAdi).join(', sonra ') + (h.al.length ? `, ${h.al.length} taş al` : '') })),
        hucreler: sira.map((c) => { const v = d.t[c] * r; const ad = Math.abs(v) === 2 ? 'Dama' : 'Taş'; return { id: c, ...(kr !== 'turk' && ((c >> 3) + (c & 7)) % 2 === 0 ? { yok: true } : {}), e: v ? `${kareAdi(c)}, ${v > 0 ? (v === 2 ? 'daman' : 'taşın') : v === -2 ? 'rakip dama' : 'rakip taş'}` : `${kareAdi(c)}, boş`, p: d.t[c], benim: v > 0, koyu: ((c >> 3) + (c & 7)) % 2 === 1, kisa: v ? `${ad} ${kareAdi(c)}` : kareAdi(c) }; }) }],
      eylemler: benim ? [{ e: 'Oyunu bırak', menude: true, h: { k: 'cekil' }, onay: 'Oyunu bırakırsan rakibin kazanır.' }] : [],
    };
  },
};
