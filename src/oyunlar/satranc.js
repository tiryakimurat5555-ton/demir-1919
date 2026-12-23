import { kucukHarf, buyukHarf } from '../cekirdek/dil';
// Tahta 0..63; 0 = a8, 63 = h1. Taş: 1 piyon 2 at 3 fil 4 kale 5 vezir 6 şah; beyaz +, siyah -.
const TAS = ['', 'Piyon', 'At', 'Fil', 'Kale', 'Vezir', 'Şah'];
const SENIN = ['', 'piyonun', 'atın', 'filin', 'kalen', 'vezirin', 'şahın'];
const DEG = [0, 100, 320, 330, 500, 900, 20000];
export const kareAdi = (c) => 'abcdefgh'[c % 8] + (8 - (c >> 3));
const AT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const DUZ = [[-1, 0], [1, 0], [0, -1], [0, 1]], CAP = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ic = (r, s) => r >= 0 && r < 8 && s >= 0 && s < 8;

export function basla() {
  const a = [4, 2, 3, 5, 6, 3, 2, 4];
  return { t: [...a.map((x) => -x), ...Array(8).fill(-1), ...Array(32).fill(0), ...Array(8).fill(1), ...a], renk: 1, rok: [1, 1, 1, 1], ep: -1, yarim: 0 };
}
// Chess960: arka sıra kurayla dizilir; filler ayrı renkte, şah iki kalenin arasında
export function basla960(tam) {
  const a = Array(8).fill(0), bos = () => a.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
  a[tam(4) * 2] = 3; a[tam(4) * 2 + 1] = 3;
  for (const v of [5, 2, 2]) { const l = bos(); a[l[tam(l.length)]] = v; }
  const [k1, s, k2] = bos(); a[k1] = 4; a[s] = 6; a[k2] = 4;
  return { ...basla(), t: [...a.map((x) => -x), ...Array(8).fill(-1), ...Array(32).fill(0), ...Array(8).fill(1), ...a], f: { s, k: [k2, k1] } };
}
const TEPE = [27, 28, 35, 36];
export function tehdit(t, c, r) {
  // r rengindeki taşlar c karesini tehdit ediyor mu
  const y = c >> 3, s = c & 7;
  const pr = y + r;
  for (const ds of [-1, 1]) if (ic(pr, s + ds) && t[pr * 8 + s + ds] === r) return true;
  for (const [a, b] of AT) if (ic(y + a, s + b) && t[(y + a) * 8 + s + b] === 2 * r) return true;
  for (const [yon, x] of [[DUZ, 4], [CAP, 3]]) for (const [a, b] of yon) {
    let i = y + a, j = s + b, ilk = true;
    while (ic(i, j)) { const v = t[i * 8 + j]; if (v) { if (v === x * r || v === 5 * r || (ilk && v === 6 * r)) return true; break; } i += a; j += b; ilk = false; }
  }
  return false;
}
export function hamleYap(o, h) {
  const t = o.t.slice(), v = t[h.a], r = o.renk;
  if (o.f && v === 6 * r && t[h.b] === 4 * r) {
    // 960 roku: şah kendi kalesinin karesine oynanmış sayılır
    const bas = r === 1 ? 56 : 0, kisa = h.b > h.a, rok = o.rok.slice();
    t[h.a] = 0; t[h.b] = 0; t[bas + (kisa ? 6 : 2)] = v; t[bas + (kisa ? 5 : 3)] = 4 * r;
    rok[r === 1 ? 0 : 2] = 0; rok[r === 1 ? 1 : 3] = 0;
    return { ...o, t, renk: -r, rok, ep: -1, yarim: o.yarim + 1 };
  }
  t[h.a] = 0; t[h.b] = h.t ? h.t * r : v;
  if (Math.abs(v) === 1 && h.b === o.ep) t[h.b + 8 * r] = 0;
  if (!o.f && Math.abs(v) === 6 && Math.abs(h.a - h.b) === 2) { if (h.b > h.a) { t[h.b - 1] = t[h.b + 1]; t[h.b + 1] = 0; } else { t[h.b + 1] = t[h.b - 2]; t[h.b - 2] = 0; } }
  const rok = o.rok.slice();
  if (o.f) { const { s, k } = o.f; for (const c of [h.a, h.b]) { if (c === 56 + s) rok[0] = rok[1] = 0; if (c === s) rok[2] = rok[3] = 0; if (c === 56 + k[0]) rok[0] = 0; if (c === 56 + k[1]) rok[1] = 0; if (c === k[0]) rok[2] = 0; if (c === k[1]) rok[3] = 0; } }
  else {
  if (h.a === 60 || h.b === 60) rok[0] = rok[1] = 0;
  if (h.a === 4 || h.b === 4) rok[2] = rok[3] = 0;
  if (h.a === 63 || h.b === 63) rok[0] = 0;
  if (h.a === 56 || h.b === 56) rok[1] = 0;
  if (h.a === 7 || h.b === 7) rok[2] = 0;
  if (h.a === 0 || h.b === 0) rok[3] = 0;
  }
  return { ...o, t, renk: -r, rok, ep: Math.abs(v) === 1 && Math.abs(h.a - h.b) === 16 ? (h.a + h.b) / 2 : -1, yarim: Math.abs(v) === 1 || o.t[h.b] ? 0 : o.yarim + 1 };
}
const sahYeri = (t, r) => t.indexOf(6 * r);
export function hamleler(o, yalnizAlma = false) {
  const l = [], { t, renk: r } = o;
  const ekle = (a, b, x) => { const h = x ? { a, b, t: x } : { a, b }; const y = hamleYap(o, h); if (!tehdit(y.t, sahYeri(y.t, r), -r)) l.push(h); };
  for (let c = 0; c < 64; c++) {
    const v = t[c] * r;
    if (v <= 0) continue;
    const y = c >> 3, s = c & 7;
    if (v === 1) {
      const u = c - 8 * r, son = r === 1 ? 0 : 7;
      const git = (b) => { if (b >> 3 === son) for (const x of [5, 4, 3, 2]) ekle(c, b, x); else ekle(c, b); };
      if (!t[u] && (!yalnizAlma || u >> 3 === son)) { git(u); if (y === (r === 1 ? 6 : 1) && !t[u - 8 * r] && !yalnizAlma) ekle(c, u - 8 * r); }
      for (const ds of [-1, 1]) if (ic(y - r, s + ds)) { const b = u + ds; if (t[b] * r < 0 || b === o.ep) git(b); }
    } else if (v === 2 || v === 6) {
      for (const [a, b] of v === 2 ? AT : [...DUZ, ...CAP]) if (ic(y + a, s + b)) { const k = (y + a) * 8 + s + b; if (t[k] * r <= 0 && (!yalnizAlma || t[k])) ekle(c, k); }
      if (v === 6 && !yalnizAlma) {
        const [kk, vk] = r === 1 ? [o.rok[0], o.rok[1]] : [o.rok[2], o.rok[3]];
        if (o.f) {
          const bas = r === 1 ? 56 : 0;
          [[kk, o.f.k[0], 6, 5], [vk, o.f.k[1], 2, 3]].forEach(([hak, ks, sh, kh]) => {
            const kale = bas + ks;
            if (!hak || t[kale] !== 4 * r) return;
            const ara = (x, z) => Array.from({ length: Math.abs(x - z) + 1 }, (_, i) => Math.min(x, z) + i);
            if ([...ara(c, bas + sh), ...ara(kale, bas + kh)].some((q) => t[q] && q !== c && q !== kale)) return;
            const u = t.slice(); u[c] = 0; // şah yoldayken kendi arkasını kapatmaz
            if (ara(c, bas + sh).every((q) => !tehdit(u, q, -r))) ekle(c, kale);
          });
        } else if ((kk || vk) && !tehdit(t, c, -r)) {
          if (kk && !t[c + 1] && !t[c + 2] && t[c + 3] === 4 * r && !tehdit(t, c + 1, -r)) ekle(c, c + 2);
          if (vk && !t[c - 1] && !t[c - 2] && !t[c - 3] && t[c - 4] === 4 * r && !tehdit(t, c - 1, -r)) ekle(c, c - 2);
        }
      }
    } else for (const [a, b] of v === 3 ? CAP : v === 4 ? DUZ : [...DUZ, ...CAP]) {
      let i = y + a, j = s + b;
      while (ic(i, j)) { const k = i * 8 + j; if (t[k] * r > 0) break; if (t[k] || !yalnizAlma) ekle(c, k); if (t[k]) break; i += a; j += b; }
    }
  }
  return l;
}
const merkez = (c) => 3.5 - Math.abs((c & 7) - 3.5) + 3.5 - Math.abs((c >> 3) - 3.5);
function degerle(o) {
  let p = 0, tas = 0;
  for (let c = 0; c < 64; c++) if (Math.abs(o.t[c]) > 1) tas++;
  for (let c = 0; c < 64; c++) {
    const v = o.t[c];
    if (!v) continue;
    const r = Math.sign(v), x = Math.abs(v), ileri = r === 1 ? 7 - (c >> 3) : c >> 3;
    let q = DEG[x];
    if (x === 1) q += ileri * (tas < 8 ? 14 : 5) + merkez(c) * 4;
    else if (x === 2) q += merkez(c) * 9 - (ileri === 0 ? 12 : 0);
    else if (x === 3) q += merkez(c) * 5 - (ileri === 0 ? 12 : 0);
    else if (x === 4) q += ileri === 6 ? 20 : 0;
    else if (x === 5) q += merkez(c) * 2;
    else q += tas < 8 ? merkez(c) * 10 : -merkez(c) * 10 - ileri * 15;
    p += r * q;
  }
  if (o.tepe) p += (merkez(sahYeri(o.t, 1)) - merkez(sahYeri(o.t, -1))) * 25;
  return p * o.renk;
}
function ara(o, der, a, b, say) {
  if (o.tepe && TEPE.includes(sahYeri(o.t, -o.renk))) return -50000 - der;
  if (say.n++ > say.enCok) { say.bitti = true; return degerle(o); }
  let sakin = -1e9;
  if (der <= 0) { sakin = degerle(o); if (sakin >= b || der < -4) return sakin; if (sakin > a) a = sakin; }
  const l = hamleler(o, der <= 0);
  if (!l.length) return der <= 0 ? sakin : tehdit(o.t, sahYeri(o.t, o.renk), -o.renk) ? -50000 - der : 0;
  const sira = l.map((h) => [o.t[h.b] ? DEG[Math.abs(o.t[h.b])] * 10 - Math.abs(o.t[h.a]) : h.t ? 5000 : 0, h]).sort((x, y) => y[0] - x[0]);
  let en = sakin;
  for (const [, h] of sira) {
    const p = -ara(hamleYap(o, h), der - 1, -b, -a, say);
    if (p > en) en = p;
    if (p > a) a = p;
    if (a >= b || say.bitti) break;
  }
  return en;
}
const imza = (o) => o.t.join('') + o.renk + o.rok.join('') + o.ep;
const renkAd = (v) => (v > 0 ? 'beyaz' : 'siyah');
export default {
  id: 'satranc', ad: 'Satranç', tur: 'tahta', geriAl: true, enAz: 2, enCok: 2, sure: '20 dakika',
  ozet: 'Rakip şahı mat et.',
  kurallar: [
    'Sütunlar a’dan h’ye, satırlar 1’den 8’e adlandırılır. Önce taşını, sonra gideceği kareyi seçersin; seçtiğin taşın gidebileceği kareler ayrıca liste olarak verilir.',
    'Piyon düz ilerler, çapraz alır; ilk hamlesinde iki kare gidebilir. At L biçiminde, fil çapraz, kale düz, vezir her yöne gider. Şah bir kare gider.',
    'Rok, geçerken alma ve piyonun son satırda vezir, kale, fil ya da ata dönüşmesi vardır.',
    'Şahı tehdit edilen oyuncu şahını kurtarmak zorundadır; kurtaramazsa mat olur ve kaybeder.',
    'Hamlesi kalmayan ama şah çekilmemiş oyuncu pattır, oyun berabere biter. Aynı konumun üç kez oluşması, elli hamle boyunca taş alınmaması ve piyon sürülmemesi ve mat için yetersiz taş da beraberliktir.',
  ],
  cesitler: [
    ['Chess960', 'Arka sıradaki taşlar kurayla dizilir, iki tarafta aynıdır. Filler ayrı renkte, şah iki kalenin arasında olur. Rok yapmak için şahı seçip kendi kaleni seçersin; şah ve kale rokta her zamanki yerlerine gider.'],
    ['Üç şah', 'Rakibine üçüncü kez şah çeken de kazanır.'],
    ['Tepenin kralı', 'Şahını ortadaki dört kareden birine, yani d4, e4, d5 ya da e5 karesine getiren de kazanır.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'klasik', secenekler: [['klasik', 'Klasik'], ['960', 'Chess960'], ['uc', 'Üç şah'], ['tepe', 'Tepenin kralı']] }, { id: 'renk', ad: 'Masayı kuranın rengi', v: 'sans', secenekler: [['sans', 'Şansa'], ['beyaz', 'Beyaz'], ['siyah', 'Siyah']] }],
  kur(b) { const o = b.ayar.tur === '960' ? basla960(b.tam) : { ...basla(), ...(b.ayar.tur === 'tepe' ? { tepe: 1 } : {}) }; Object.assign(b.d, { o, sah: [0, 0], beyaz: b.ayar.renk === 'beyaz' ? 0 : b.ayar.renk === 'siyah' ? 1 : b.tam(2), son: null, gecmis: { [imza(o)]: 1 }, alinan: [[], []] }); b.d.sira = b.d.beyaz; b.yaz(`${b.ad(b.d.beyaz)} beyaz taşlarla başlıyor.`, 'tas'); if (o.f) b.yaz(`Arka sıra a sütunundan başlayarak: ${o.t.slice(56).map((x) => kucukHarf(TAS[x])).join(', ')}.`); },
  hamleler: (d) => [...hamleler(d.o).map((h) => ({ k: 'oyna', ...h })), { k: 'cekil' }],
  oyna(b, k, h) {
    const d = b.d, r = 1 - k;
    if (h.k === 'cekil') { b.yap(k, 'oyunu bıraktı', 'pas'); return b.bitir([0, 1].map((x) => (x === r ? 1 : 0))); }
    const v = Math.abs(d.o.t[h.a]), r960 = !!d.o.f && v === 6 && d.o.t[h.b] === 4 * d.o.renk, hedef = r960 ? 0 : d.o.t[h.b] || (v === 1 && h.b === d.o.ep ? -d.o.renk : 0);
    d.o = hamleYap(d.o, h);
    d.son = { a: h.a, b: h.b };
    if (hedef) d.alinan[k].push(Math.abs(hedef));
    const rok = r960 || (v === 6 && Math.abs(h.a - h.b) === 2 && !d.o.f);
    const sah = tehdit(d.o.t, sahYeri(d.o.t, d.o.renk), -d.o.renk);
    const kal = hamleler(d.o).length;
    let m = rok ? (h.b > h.a ? 'kısa rok' : 'uzun rok') : `${TAS[v]} ${kareAdi(h.a)} ${kareAdi(h.b)}` + (hedef ? `, ${kucukHarf(TAS[Math.abs(hedef)])} aldı` : '') + (h.t ? `, ${kucukHarf(TAS[h.t])} oldu` : '');
    if (sah) m += kal ? ', şah' : ', mat';
    b.m.olaylar.push({ no: ++b.m.no, m: `${b.ad(k)}: ${m}.`, ses: sah ? 'saldiri' : hedef ? 'topla' : 'tas', kim: k, ozel: { [k]: buyukHarf(m[0]) + m.slice(1) + '.' } });
    if (!kal) return b.bitir(sah ? [0, 1].map((x) => (x === k ? 1 : 0)) : [0.5, 0.5]);
    if (d.o.tepe && v === 6 && TEPE.includes(h.b)) { b.yap(k, 'şahını tepeye çıkardı', 'elbitti'); return b.bitir([0, 1].map((x) => (x === k ? 1 : 0))); }
    if (b.ayar.tur === 'uc' && sah) { d.sah[k]++; b.yap(k, `${d.sah[k]}. şahını çekti`, 'zil'); if (d.sah[k] >= 3) return b.bitir([0, 1].map((x) => (x === k ? 1 : 0))); }
    const im = imza(d.o);
    d.gecmis[im] = (d.gecmis[im] || 0) + 1;
    const tas = d.o.t.filter((x) => x && Math.abs(x) !== 6).map(Math.abs);
    if (d.gecmis[im] >= 3 || d.o.yarim >= 100 || (!tas.length && !d.o.tepe) || (!d.o.tepe && b.ayar.tur !== 'uc' && tas.length === 1 && (tas[0] === 2 || tas[0] === 3))) { b.yaz(d.gecmis[im] >= 3 ? 'Aynı konum üç kez oluştu.' : 'Mat için yeterli ilerleme yok.'); return b.bitir([0.5, 0.5]); }
    d.sira = r;
  },
  bot(b, k, z) {
    const o = b.d.o, l = hamleler(o);
    const say = { n: 0, enCok: [300, 3000, 12000][z] };
    if (z === 0 && b.r() < 0.35) return { k: 'oyna', ...b.sec(l) };
    let en = -1e9, sec = l[0], sira = l.map((h) => [0, h]);
    for (let der = 1; der <= z + 1 && !say.bitti; der++) {
      let a = -1e9, dSec = null;
      const yeni = [];
      for (const [, h] of sira) {
        const y = hamleYap(o, h);
        const p = -ara(y, der - 1, -1e9, 8 - a, say) + b.r() * 8 - (b.d.gecmis[imza(y)] || 0) * 60 + (z && b.ayar.tur === 'uc' && tehdit(y.t, sahYeri(y.t, y.renk), -y.renk) ? [80, 250, 60000][b.d.sah[k]] : 0);
        if (say.bitti) break;
        yeni.push([p, h]);
        if (p > a) { a = p; dSec = h; }
      }
      if (dSec && !say.bitti) { en = a; sec = dSec; sira = yeni.sort((x, y) => y[0] - x[0]); }
    }
    return { k: 'oyna', ...sec };
  },
  gorunum(b, k) {
    const d = b.d, o = d.o, benim = d.sira === k;
    const bz = d.beyaz === k;
    const r = bz ? 1 : -1;
    const l = benim ? hamleler(o) : [];
    const sira = Array.from({ length: 64 }, (_, i) => (bz ? i : 63 - i));
    const sah = d.sira >= 0 && tehdit(o.t, sahYeri(o.t, o.renk), -o.renk);
    const gidis = [];
    const gor = {};
    for (const h of l) {
      const rk = o.t[h.b] === 4 * r && Math.abs(o.t[h.a]) === 6;
      const hed = rk ? 0 : o.t[h.b] || (Math.abs(o.t[h.a]) === 1 && h.b === o.ep ? -r : 0);
      const e = rk || (!o.f && Math.abs(o.t[h.a]) === 6 && Math.abs(h.a - h.b) === 2) ? (h.b > h.a ? 'Kısa rok' : 'Uzun rok') : kareAdi(h.b) + (hed ? `, ${kucukHarf(TAS[Math.abs(hed)])} al` : '');
      if (h.t) { const an = h.a + '-' + h.b; if (!gor[an]) { gor[an] = { a: h.a, b: h.b, e: e + ', dönüştür', secenek: [], soru: 'Piyon ne olsun?' }; gidis.push(gor[an]); } gor[an].secenek.push({ e: TAS[h.t], h: { k: 'oyna', ...h } }); } else gidis.push({ a: h.a, b: h.b, e, h: { k: 'oyna', ...h } });
    }
    const say = (rr) => TAS.map((a, i) => { const n = i ? o.t.filter((x) => x === i * rr).length : 0; return n && i < 6 ? `${n} ${kucukHarf(a)}` : ''; }).filter(Boolean).join(', ');
    return {
      durum: (sah ? (benim ? 'Şahın tehdit altında. ' : 'Şah çektin. ') : '') + (d.son ? `Son hamle ${kareAdi(d.son.a)} ${kareAdi(d.son.b)}` : 'Oyun başlıyor')  + (d.son ? '' : `, sen ${bz ? 'beyazsın' : 'siyahsın'}`),
      kisa: d.son ? '' : undefined,
      oyuncular: [0, 1].map((x) => (x === d.beyaz ? 'Beyaz' : 'Siyah') + (b.ayar.tur === 'uc' ? `, ${d.sah[x]} şah çekti` : '') + (d.alinan[x].length ? `, aldığı: ${d.alinan[x].map((q) => kucukHarf(TAS[q])).join(', ')}` : '')),
      bolgeler: [{ ad: 'Tahta', tur: 'tahta', stil: 'satranc', satir: 8, sutun: 8, gidis, son: d.son, hucreler: sira.map((c) => ({ id: c, e: o.t[c] ? `${kareAdi(c)}, ${o.t[c] * r > 0 ? SENIN[Math.abs(o.t[c])] : `rakip ${kucukHarf(TAS[Math.abs(o.t[c])])}`}` : `${kareAdi(c)}, boş`, p: o.t[c], koyu: ((c >> 3) + (c & 7)) % 2 === 1, benim: o.t[c] * r > 0, kisa: o.t[c] ? `${TAS[Math.abs(o.t[c])]} ${kareAdi(c)}` : kareAdi(c) })) }],
      eylemler: benim ? [{ e: 'Oyunu bırak', menude: true, h: { k: 'cekil' }, onay: 'Oyunu bırakırsan rakibin kazanır.' }] : [],
      bilgi: `Senin taşların ${say(r) || 'yalnız şah'}. Rakibin ${say(-r) || 'yalnız şah'}.`,
    };
  },
};
