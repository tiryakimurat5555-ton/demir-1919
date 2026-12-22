import { kucukHarf } from '../cekirdek/dil';
import { deste, deger, tur, guc, kartAdi, kartOge, kartG, kapali, DEGERLER } from '../cekirdek/kartlar';

const AD = ['yüksek kart', 'per', 'döper', 'üçlü', 'kent', 'renk', 'ful', 'kare', 'sıralı renk'];
const dAd = (g) => kucukHarf(DEGERLER[g === 14 ? 1 : g]);
// 5-7 kartlık elin en iyi beşlisinin gücü: [sınıf, ...eşitlik bozanlar]
export function elGucu(el) {
  const g = el.map(guc);
  const say = {};
  g.forEach((x) => { say[x] = (say[x] || 0) + 1; });
  const gr = Object.entries(say).map(([x, n]) => [n, +x]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  const kent = (l) => { const s = new Set(l); if (s.has(14)) s.add(1); for (let u = 14; u >= 5; u--) if ([0, 1, 2, 3, 4].every((i) => s.has(u - i))) return u; return 0; };
  const renk = [0, 1, 2, 3].map((t) => el.filter((c) => tur(c) === t).map(guc).sort((a, b) => b - a)).find((l) => l.length >= 5);
  if (renk && kent(renk)) return [8, kent(renk)];
  const tek = Object.keys(say).map(Number).sort((a, b) => b - a);
  const kalan = (...x) => tek.filter((y) => !x.includes(y));
  if (gr[0][0] === 4) return [7, gr[0][1], kalan(gr[0][1])[0]];
  if (gr[0][0] === 3 && gr[1] && gr[1][0] >= 2) return [6, gr[0][1], Math.max(...gr.slice(1).filter((x) => x[0] >= 2).map((x) => x[1]))];
  if (renk) return [5, ...renk.slice(0, 5)];
  if (kent(g)) return [4, kent(g)];
  if (gr[0][0] === 3) return [3, gr[0][1], ...kalan(gr[0][1]).slice(0, 2)];
  if (gr[0][0] === 2 && gr[1] && gr[1][0] === 2) return [2, gr[0][1], gr[1][1], kalan(gr[0][1], gr[1][1])[0]];
  if (gr[0][0] === 2) return [1, gr[0][1], ...kalan(gr[0][1]).slice(0, 3)];
  return [0, ...tek.slice(0, 5)];
}
export const kiyas = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const f = (a[i] || 0) - (b[i] || 0); if (f) return f; } return 0; };
const elAdi = (p) => (p[0] === 0 || p[0] === 1 || p[0] === 3 || p[0] === 7 ? `${dAd(p[1])} ${AD[p[0]]}` : p[0] === 2 || p[0] === 6 ? `${dAd(p[1])} ${dAd(p[2])} ${AD[p[0]]}` : AD[p[0]]);

const oyunda = (d) => d.pul.map((_, k) => k).filter((k) => d.eller[k].length && !d.cekildi[k]);
const sonrakiCanli = (b, k) => { let x = b.sonraki(k); while (b.d.pul[x] <= 0) x = b.sonraki(x); return x; };
function koy(d, k, x) { const y = Math.min(x, d.pul[k]); d.pul[k] -= y; d.tur[k] += y; d.ortada[k] += y; return y; }
function elBaslat(b) {
  const d = b.d;
  const ds = b.karistir(deste());
  const canli = d.pul.map((p, k) => k).filter((k) => d.pul[k] > 0);
  const kat = 2 ** Math.floor((d.el - 1) / 5);
  d.kor = 10 * kat;
  Object.assign(d, { deste: ds, eller: d.pul.map((p) => (p > 0 ? [ds.pop(), ds.pop()] : [])), cekildi: d.pul.map(() => false), tur: d.pul.map(() => 0), ortada: d.pul.map(() => 0), konustu: d.pul.map(() => false), ortak: [], acik: null });
  d.dagitan = sonrakiCanli(b, d.dagitan);
  const kk = canli.length === 2 ? d.dagitan : sonrakiCanli(b, d.dagitan);
  const bk = sonrakiCanli(b, kk);
  koy(d, kk, d.kor); koy(d, bk, d.kor * 2);
  d.artis = d.kor * 2;
  b.yaz(`${d.el}. el. ${b.ad(kk)} ${d.kor}, ${b.ad(bk)} ${d.kor * 2} pul ile başladı.`, 'karistir');
  b.m.koltuklar.forEach((_, k) => { if (d.eller[k].length) b.ozel(k, `Kartların: ${d.eller[k].map(kartAdi).join(' ve ')}.`, 'dagit'); });
  siradaki(b, bk);
}
const pot = (d) => d.ortada.reduce((a, x) => a + x, 0);
function siradaki(b, k) {
  const d = b.d;
  const o = oyunda(d);
  if (o.length === 1) return elBitir(b, o[0]);
  const en = Math.max(...d.tur);
  let x = b.sonraki(k);
  for (let i = 0; i < b.n; i++, x = b.sonraki(x)) {
    if (!o.includes(x) || d.pul[x] <= 0) continue;
    if (d.tur[x] < en) { d.sira = x; return; }
    if (!d.konustu[x] && o.filter((y) => d.pul[y] > 0).length > 1) { d.sira = x; return; }
  }
  // Tur kapandı
  d.tur = d.tur.map(() => 0); d.konustu = d.konustu.map(() => false); d.artis = d.kor * 2;
  if (d.ortak.length === 5) return goster(b);
  const yeni = d.ortak.length ? 1 : 3;
  const c = d.deste.splice(-yeni);
  d.ortak.push(...c);
  b.yaz(`Yere açıldı: ${c.map(kartAdi).join(', ')}. Ortada ${pot(d)} pul.`, 'kart');
  siradaki(b, d.dagitan);
}
function goster(b) {
  const d = b.d, o = oyunda(d);
  const p = {};
  o.forEach((k) => { p[k] = elGucu([...d.eller[k], ...d.ortak]); });
  d.acik = o;
  b.yaz('Kartlar açılıyor. ' + o.map((k) => `${b.ad(k)}: ${d.eller[k].map(kartAdi).join(' ve ')}, ${elAdi(p[k])}`).join('. ') + '.', 'kart');
  // Yan potlar
  const kalan = [...d.ortada];
  const kaz = {};
  while (kalan.some((x) => x > 0)) {
    const az = Math.min(...kalan.filter((x) => x > 0));
    let top = 0;
    const hak = o.filter((k) => kalan[k] > 0);
    kalan.forEach((x, i) => { if (x > 0) { top += az; kalan[i] -= az; } });
    const adaylar = hak.length ? hak : o;
    const en = adaylar.reduce((a, k) => (kiyas(p[k], p[a]) > 0 ? k : a));
    const w = adaylar.filter((k) => kiyas(p[k], p[en]) === 0);
    w.forEach((k, i) => { kaz[k] = (kaz[k] || 0) + Math.floor(top / w.length) + (i < top % w.length ? 1 : 0); });
  }
  for (const k in kaz) { d.pul[k] += kaz[k]; b.yap(+k, `${elAdi(p[k])} ile ${kaz[k]} pul aldı`, 'pul'); }
  bittiMi(b);
}
function elBitir(b, k) { const d = b.d; const x = pot(d); d.pul[k] += x; b.yap(k, `ortadaki ${x} pulu aldı`, 'pul'); bittiMi(b); }
function bittiMi(b) {
  const d = b.d;
  d.pul.forEach((p, k) => { if (p <= 0 && d.eller[k].length) { d.elenen.push(k); b.yap(k, 'pulsuz kaldı ve elendi', 'ceza'); } });
  if (d.pul.filter((p) => p > 0).length < 2 || d.el >= +b.ayar.el) return b.bitir(d.pul, { birim: 'pul' });
  d.el++;
  elBaslat(b);
}
export default {
  id: 'poker', ad: 'Teksas Poker', tur: 'kart', enAz: 2, enCok: 8, sure: '15 dakika',
  ozet: 'İki kartını sakla, beş ortak kartla en iyi eli kur.',
  kurallar: [
    'Oyun yalnız oyun puluyla oynanır; herkes 1000 pulla başlar. Herkese iki kapalı kart gelir.',
    'Her elde iki oyuncu zorunlu başlangıç pulu koyar. Bu pullar her beş elde bir ikiye katlanır.',
    'Dört konuşma turu vardır: kartlardan sonra, yere açılan ilk üç karttan sonra, dördüncü ve beşinci karttan sonra. Sıran gelince çekilebilir, görebilir ya da artırabilirsin. Bahis yoksa bekle dersin.',
    'Sona kalanlar iki kartı ve yerdeki beş karttan en iyi beşliyi yapar. Güçlüden zayıfa: sıralı renk, kare, ful, renk, kent, üçlü, döper, per, yüksek kart.',
    'Herkesin pulunu alan ya da eller bittiğinde en çok pulu olan kazanır.',
  ],
  ayarlar: [{ id: 'el', ad: 'En çok el', v: '20', secenekler: [['10', '10 el'], ['20', '20 el'], ['40', '40 el']] }],
  kur(b) { Object.assign(b.d, { pul: b.m.koltuklar.map(() => 1000), el: 1, dagitan: b.tam(b.n), elenen: [], eller: [] }); elBaslat(b); },
  hamleler(d, k) {
    const en = Math.max(...d.tur), gor = en - d.tur[k];
    const l = gor > 0 ? [{ k: 'cekil' }, { k: 'gor' }] : [{ k: 'gor' }];
    if (d.pul[k] > gor && oyunda(d).some((x) => x !== k && d.pul[x] > 0)) {
      const p = pot(d) + gor;
      const s = new Set([d.artis, Math.max(d.artis, Math.round(p / 20) * 10), Math.max(d.artis, Math.round(p / 10) * 10)]);
      for (const a of s) if (a + gor < d.pul[k]) l.push({ k: 'art', a });
      l.push({ k: 'art', a: d.pul[k] - gor });
    }
    return l;
  },
  oyna(b, k, h) {
    const d = b.d, gor = Math.max(...d.tur) - d.tur[k];
    d.konustu[k] = true;
    if (h.k === 'cekil') { d.cekildi[k] = true; b.yap(k, 'çekildi', 'pas'); } else if (h.k === 'gor') {
      const x = koy(d, k, gor);
      b.yap(k, x ? (d.pul[k] ? `${x} pul ile gördü` : `kalan ${x} puluyla gördü`) : 'bekledi', x ? 'pul' : 'pas');
    } else {
      koy(d, k, gor + h.a);
      d.artis = Math.max(d.artis, h.a);
      d.konustu = d.konustu.map((_, i) => i === k);
      b.yap(k, d.pul[k] ? `${h.a} pul artırdı` : `bütün pulunu, ${gor + h.a} pulu ortaya koydu`, 'pul');
    }
    siradaki(b, k);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k);
    if (z === 0 && b.r() < 0.35) return b.sec(l.slice(0, 3));
    const gor = Math.max(...d.tur) - d.tur[k];
    const rakip = oyunda(d).length - 1;
    // Kazanma olasılığı: rastgele dağıtımlarla deneme
    const N = [15, 40, 90][z];
    const bilinen = new Set([...d.eller[k], ...d.ortak]);
    const kalan = deste().filter((c) => !bilinen.has(c));
    let w = 0;
    for (let i = 0; i < N; i++) {
      const s = [];
      const kul = new Set();
      while (s.length < 5 - d.ortak.length + 2 * rakip) { const c = b.sec(kalan); if (!kul.has(c)) { kul.add(c); s.push(c); } }
      const o = [...d.ortak, ...s.splice(0, 5 - d.ortak.length)];
      const ben = elGucu([...d.eller[k], ...o]);
      let en = true;
      for (let r = 0; r < rakip && en; r++) if (kiyas(elGucu([s[2 * r], s[2 * r + 1], ...o]), ben) > 0) en = false;
      if (en) w++;
    }
    const p = w / N, oran = gor / (pot(d) + gor || 1);
    const art = l.filter((h) => h.k === 'art');
    const esik = 1 / (rakip + 1);
    if (art.length && p > Math.max(0.55, esik * 1.7) && b.r() < 0.75) return art[p > 0.85 && z ? Math.min(2, art.length - 1) : Math.min(p > 0.7 ? 1 : 0, art.length - 1)];
    if (art.length > 1 && z > 0 && gor === 0 && b.r() < 0.08) return art[0];
    if (gor === 0) return { k: 'gor' };
    return p > oran + (gor > d.pul[k] / 3 ? 0.1 : 0.02) ? { k: 'gor' } : { k: 'cekil' };
  },
  gorunum(b, k) {
    const d = b.d;
    const gor = Math.max(...d.tur) - d.tur[k];
    const benim = d.eller[k].length && !d.cekildi[k];
    const guc_ = benim && d.ortak.length ? elAdi(elGucu([...d.eller[k], ...d.ortak])) : '';
    return {
      durum: `Ortada ${pot(d)} pul` + (d.sira === k && gor ? `, görmek ${Math.min(gor, d.pul[k])} pul` : '') + (guc_ ? `. Elin ${guc_}` : ''),
      oyuncular: d.pul.map((p, i) => `${p} pul` + (!d.eller[i].length ? ', elendi' : d.cekildi[i] ? ', çekildi' : d.tur[i] ? `, bu tur ${d.tur[i]}` : '')),
      bolgeler: [
        { ad: 'Yerdeki ortak kartlar', tur: 'sira', masa: true, bos: 'Yerde henüz kart yok', ogeler: d.ortak.map((c) => ({ id: c, e: kartAdi(c), g: kartG(c) })) },
        { ad: 'Elin', tur: 'sira', el: true, bos: 'Bu elde değilsin', ogeler: d.eller[k].map((c) => kartOge(c)) },
      ],
      eylemler: d.sira === k ? this.hamleler(d, k).map((h) => ({ e: h.k === 'cekil' ? 'Çekil' : h.k === 'gor' ? (gor ? `Gör, ${Math.min(gor, d.pul[k])} pul` : 'Bekle') : h.a + gor === d.pul[k] ? `Hepsini koy, ${d.pul[k]} pul` : `${h.a} pul artır`, h })) : [],
      bilgi: `${d.el}. el, en çok ${b.ayar.el}. Başlangıç pulları ${d.kor} ve ${d.kor * 2}. Dağıtan ${b.ad(d.dagitan)}.`,
    };
  },
};
