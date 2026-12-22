// Remi: iki ya da daha çok deste, jokerler. Kart kimliği 0..: deste*54 + (0-51 kart, 52-53 joker).
import { kartAdi, TURLER } from '../cekirdek/kartlar';
import { enIyiDizilis } from '../cekirdek/okeytas';

const tip = (id) => (id % 54 > 51 ? -1 : id % 54);
const joker = (id) => tip(id) < 0;
const ad = (id) => (joker(id) ? 'Joker' : kartAdi(tip(id)));
const g = (id) => (joker(id) ? { t: 'joker' } : { t: 'kart', s: Math.floor(tip(id) / 13), d: (tip(id) % 13) + 1 });
const puan = (x, grup) => (x === 14 || (x === 1 && grup) ? 15 : x >= 10 ? 10 : 5);
const KURAL = { puan, perJoker: 1, ustAs: true };
const elPuani = (el) => el.reduce((a, c) => a + (joker(c) ? 20 : puan((tip(c) % 13) + 1, true)), 0);
// Eldeki kartlardan en iyi perler. sart: mutlaka kullanılacak kart
export function remiDiz(el, mod, sart = -1) {
  const nor = el.filter((c) => !joker(c)), jk = el.filter(joker);
  const p = enIyiDizilis(nor.map(tip), jk.length, mod, sart >= 0 && !joker(sart) ? tip(sart) : -1, KURAL);
  const kalan = [...nor].sort((a, b) => (a === sart ? -1 : b === sart ? 1 : 0));
  const perler = p.map((x) => ({ ...x, idler: x.tipler.map((t) => (t === -1 ? jk.pop() : kalan.splice(kalan.findIndex((c) => tip(c) === t), 1)[0])) }));
  return { perler, kalan: [...kalan, ...jk].sort((a, b) => tip(a) - tip(b)), toplam: perler.reduce((a, x) => a + x.deger, 0) };
}
const D = ['', 'as', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'vale', 'kız', 'papaz', 'as'];
const perAdi = (p) => (p.tur === 'grup' ? `${p.idler.length} ${D[p.sayi]}` : `${TURLER[p.renk]} ${D[p.bas]} ile ${D[p.bas + p.idler.length - 1]} arası`);
export const uyar = (p, c) => {
  if (joker(c)) return false;
  const t = Math.floor(tip(c) / 13), n = (tip(c) % 13) + 1;
  if (p.tur === 'grup') return n === p.sayi && p.idler.length < 4 && !p.turler.includes(t);
  const son = p.bas + p.idler.length - 1;
  return t === p.renk && ((son < 13 && n === son + 1) || (son === 13 && n === 1 && p.bas > 1) || (p.bas > 1 && n === p.bas - 1));
};
function isle(p, c) {
  const t = Math.floor(tip(c) / 13), n = (tip(c) % 13) + 1;
  if (p.tur === 'grup') { p.idler.push(c); p.turler.push(t); return; }
  const son = p.bas + p.idler.length - 1;
  if (n === son + 1 || (son === 13 && n === 1)) p.idler.push(c); else { p.idler.unshift(c); p.bas--; }
}
// Masadaki jokerin yerine geçtiği kart (belirsizse -1)
const jokerYeri = (p) => { const i = p.idler.findIndex(joker); if (i < 0) return -1; if (p.tur === 'seri') { const n = p.bas + i; return p.renk * 13 + (n === 14 ? 0 : n - 1); } if (p.idler.length < 4) return -1; return [0, 1, 2, 3].find((t) => !p.turler.includes(t)) * 13 + p.sayi - 1; };
const koyulan = (x, k) => ({ tur: x.tur, bas: x.bas, renk: x.renk, sayi: x.sayi, idler: x.idler, turler: x.tur === 'grup' ? x.idler.filter((c) => !joker(c)).map((c) => Math.floor(tip(c) / 13)) : undefined, k });
function jokerAlma(d, k) {
  const l = [];
  d.masa.forEach((p, i) => {
    const y = jokerYeri(p);
    if (y < 0) return;
    const c = d.eller[k].find((x) => tip(x) === y);
    if (c === undefined) return;
    // Alınan joker aynı turda yeni bir perde kullanılmalı
    const j = p.idler.find(joker), kal = d.eller[k].filter((x) => x !== c && !joker(x));
    const s = remiDiz([...kal, j], 'deger').perler.find((q) => q.idler.includes(j));
    if (s) l.push({ k: 'joker', p: i, c });
  });
  return l;
}
function elBaslat(b) {
  const d = b.d;
  const ds = b.karistir(Array.from({ length: (b.n < 5 ? 2 : 3) * 54 }, (_, i) => i));
  d.eller = b.m.koltuklar.map(() => ds.splice(0, 14));
  d.atilan = [ds.pop()]; d.deste = ds; d.acti = b.m.koltuklar.map(() => false); d.masa = []; d.asama = 'cek'; d.zorunlu = -1; d.karma = 0;
  d.sira = d.baslayan; d.turBasi = null;
  b.yaz(`${d.el}. el. On dörder kart dağıtıldı, yerde ${ad(d.atilan[0])}.`, 'karistir');
}
function elBitir(b, k) {
  const d = b.d;
  if (k >= 0) {
    let p = d.eller.reduce((a, e, i) => (i === k ? a : a + elPuani(e)), 0), ek = 0;
    const yalniz = d.acti.filter((x) => x).length === 1;
    if (yalniz && b.n > 1) ek += 100;
    if (d.turBasi === false) ek += d.isledi ? 200 : 300; // tek turda açıp bitirme
    d.puan[k] += p + ek;
    b.yap(k, `eli bitirdi, ${p} puan${ek ? ` ve ${ek} ek puan` : ''} aldı, toplam ${d.puan[k]} yaptı`, 'elbitti', `Eli bitirdin, ${p} puan${ek ? ` ve ${ek} ek puan` : ''} aldın, toplam ${d.puan[k]}`);
  }
  if ((k >= 0 && d.puan[k] >= +b.ayar.hedef) || d.el >= 40) return b.bitir(d.puan);
  d.el++; d.baslayan = b.sonraki(d.baslayan);
  elBaslat(b);
}
const alinir = (d, k) => { const c = d.atilan[d.atilan.length - 1]; if (c === undefined || !d.acti[k] || joker(c)) return false; return d.masa.some((p) => uyar(p, c)) || remiDiz([...d.eller[k], c], 'deger', c).perler.some((p) => p.idler.includes(c)); };
export default {
  id: 'remi', ad: 'Remi', tur: 'kart', enAz: 2, enCok: 6, sure: '20 dakika',
  ozet: 'Perlerini aç, işle, elini ilk sen bitir.',
  kurallar: [
    'Dört kişiye kadar iki, daha kalabalıkta üç deste ve jokerlerle oynanır. Herkese 14 kart dağıtılır.',
    'Sıran gelince desteden bir kart çeker, istersen per açar ya da işler, sonra bir kart atarsın. Son kartınla bitiyorsan atman gerekmez.',
    'Per, aynı türden en az üç ardışık kart ya da aynı değerde, ayrı türlerden üç dört karttır. As ikinin altına da papazın üstüne de gelir.',
    'Joker yeni kurulan perde her kartın yerine geçer; bir perde en çok bir joker olur ve jokerle işlenmez.',
    'İlk açılışın bir turda sınırı bulmalıdır. 2 ile 9 arası 5, 10 ve resimliler 10, as ikinin altında 5, papazın üstünde ya da aynı değerlilerde 15 puandır.',
    'Açmadan önce yerden kart alamaz, işleyemezsin. Açtıktan sonra yerdeki kartı ancak hemen kullanacaksan alırsın.',
    'Masadaki jokerin yerine geçen kart elindeyse jokeri alabilirsin; aldığın jokerle aynı turda yeni bir per kurman gerekir.',
    'Eli bitiren, rakiplerin elindeki kartların puanını alır; elde kalan joker 20, as 15’tir. Başka kimse açmadan bitiren 100, bir turda açıp bitiren 200, bunu işlemeden yapan 300 ek puan alır.',
  ],
  ayarlar: [
    { id: 'hedef', ad: 'Hedef', v: '300', secenekler: [['1', 'Tek el'], ['300', '300 puan'], ['500', '500 puan'], ['1000', '1000 puan']] },
    { id: 'acilis', ad: 'Açılış sınırı', v: '40', secenekler: [['30', '30'], ['40', '40'], ['50', '50'], ['80', '80']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0), baslayan: b.tam(b.n) }); elBaslat(b); },
  hamleler(d, k, b) {
    if (d.asama === 'cek') return [{ k: 'cek' }, ...(alinir(d, k) ? [{ k: 'yerden' }] : [])];
    const l = [], el = d.eller[k];
    const dz = remiDiz(el, 'deger', d.zorunlu);
    if (d.acti[k] ? dz.perler.length : dz.toplam >= +b.ayar.acilis) l.push({ k: 'ac' });
    if (d.acti[k]) { for (const c of el) d.masa.forEach((p, i) => { if (uyar(p, c)) l.push({ k: 'isle', c, p: i }); }); l.push(...jokerAlma(d, k)); }
    if (d.zorunlu < 0 || !l.length) for (const c of el) l.push({ k: 'at', c });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    const kullan = (ids) => { d.eller[k] = d.eller[k].filter((c) => !ids.includes(c)); if (ids.includes(d.zorunlu)) d.zorunlu = -1; };
    if (h.k === 'cek') {
      if (!d.deste.length) { if (d.atilan.length < 2 || d.karma++ > 3) { b.yaz('Deste bitti, el sonuçsuz kaldı.', 'ceza'); return elBitir(b, -1); } const u = d.atilan.pop(); d.deste = b.karistir(d.atilan); d.atilan = [u]; b.yaz('Atılan kartlar karıştırılıp desteye kondu.', 'karistir'); }
      const c = d.deste.pop(); d.eller[k].push(c); d.asama = 'at'; d.turBasi = d.acti[k]; d.isledi = false;
      b.yap(k, 'desteden kart çekti', 'cek', `${ad(c)} çektin`);
      return;
    }
    if (h.k === 'yerden') { const c = d.atilan.pop(); d.eller[k].push(c); d.zorunlu = c; d.asama = 'at'; d.turBasi = true; b.yap(k, `yerden ${ad(c)} aldı`, 'cek'); return; }
    if (h.k === 'ac') {
      let a = remiDiz(d.eller[k], 'deger', d.zorunlu);
      const ilk = !d.acti[k];
      a.perler.forEach((p) => { d.masa.push(koyulan(p, k)); kullan(p.idler); });
      d.acti[k] = true;
      const m = a.perler.map(perAdi).join(', ');
      b.yap(k, ilk ? `${m} ile, ${a.toplam} puanla elini açtı` : `yeni per koydu: ${m} açtı`, 'pisti', ilk ? `${m}. Elini ${a.toplam} ile açtın` : `Yeni per koydun: ${m}`);
    } else if (h.k === 'isle') { const p = d.masa[h.p], m = perAdi(p); isle(p, h.c); kullan([h.c]); d.isledi = true; b.yap(k, `${ad(h.c)} kartını işledi: ${m} perine koydu`, 'kart', `${ad(h.c)} kartını işledin`); } else if (h.k === 'joker') {
      const p = d.masa[h.p], i = p.idler.findIndex(joker), j = p.idler[i];
      p.idler[i] = h.c; if (p.turler) p.turler.push(Math.floor(tip(h.c) / 13));
      kullan([h.c]);
      const s = remiDiz([...d.eller[k].filter((x) => !joker(x)), j], 'deger').perler.find((q) => q.idler.includes(j));
      d.masa.push(koyulan(s, k)); kullan(s.idler); d.isledi = true;
      b.yap(k, `${ad(h.c)} koyup jokeri aldı, ${perAdi(s)} kurdu`, 'pisti');
    } else {
      d.zorunlu = -1; kullan([h.c]); d.atilan.push(h.c);
      b.yap(k, `${ad(h.c)} attı`, 'kart');
    }
    if (!d.eller[k].length) return elBitir(b, k);
    if (h.k === 'at') { d.sira = b.sonraki(k); d.asama = 'cek'; }
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), bul = (t) => l.find((h) => h.k === t);
    if (d.asama === 'cek') return bul('yerden') && (z > 0 || b.r() < 0.5) ? { k: 'yerden' } : { k: 'cek' };
    const x = bul('ac') || bul('joker') || (z > 0 || b.r() < 0.7 ? bul('isle') : null);
    if (x) return x;
    if (!bul('at')) return l[0];
    const el = d.eller[k];
    const kal = remiDiz(el, 'deger').kalan.filter((c) => !joker(c));
    if (!kal.length) return { k: 'at', c: el.find((c) => !joker(c)) ?? el[0] };
    const yak = (c) => { let p = 0; for (const o of el) if (o !== c && !joker(o)) { const f = Math.abs(tip(o) - tip(c)); if (!f) continue; if (Math.floor(tip(o) / 13) === Math.floor(tip(c) / 13) && f <= 2) p += 3; if (tip(o) % 13 === tip(c) % 13) p += 2.5; } return p - puan((tip(c) % 13) + 1, true) * (d.acti[k] ? 0.4 : 0.1) + (z === 0 ? b.r() * 5 : 0); };
    return { k: 'at', c: kal.sort((x1, y) => yak(x1) - yak(y))[0] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, hm = benim ? this.hamleler(d, k, b) : [];
    const at = benim && d.asama === 'at', ust = d.atilan[d.atilan.length - 1];
    const dz = remiDiz(d.eller[k], 'deger');
    const oge = (c, ek = {}) => {
      const s = hm.filter((h) => h.c === c && (h.k === 'isle' || h.k === 'joker')).map((h) => ({ e: h.k === 'joker' ? 'Jokerin yerine koy, jokeri al' : `${perAdi(d.masa[h.p])} perine işle`, h }));
      const a = hm.find((h) => h.c === c && h.k === 'at');
      if (s.length) { if (a) s.push({ e: 'Kartı at', h: a }); return { id: c, e: ad(c), g: g(c), secenek: s, soru: ad(c), not: 'işlenebilir', ...ek }; }
      return { id: c, e: ad(c), g: g(c), h: a, pasif: at && !a, ...ek };
    };
    const eylemler = [];
    for (const h of hm) {
      if (h.k === 'cek') eylemler.push({ e: 'Desteden çek', h, ana: true });
      if (h.k === 'yerden') eylemler.push({ e: `Yerden ${ad(ust)} al`, h });
      if (h.k === 'ac') eylemler.push({ e: d.acti[k] ? 'Yeni per koy' : `Elini aç, ${remiDiz(d.eller[k], 'deger', d.zorunlu).toplam}`, h, ana: true });
    }
    return {
      durum: benim ? (at ? (d.zorunlu >= 0 && !hm.some((h) => h.k === 'at') ? `Önce yerden aldığın ${ad(d.zorunlu)} kartını kullan` : 'Bir kart at') : 'Kart al') : d.acti[k] ? 'Elin açık' : `Perlerin ${dz.toplam} puan, açmak için ${b.ayar.acilis}`,
      oyuncular: d.puan.map((p, i) => `${p} puan, ${d.eller[i].length} kart` + (d.acti[i] ? ', eli açık' : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: ust === undefined ? [] : [{ id: ust, e: ad(ust), g: g(ust) }] },
        ...(d.masa.length ? [{ ad: `Açılan perler, ${d.masa.length}`, tur: 'perler', perler: d.masa.map((p) => ({ e: `${perAdi(p)}${p.idler.some(joker) ? ', jokerli' : ''}, ${b.ad(p.k)}`, taslar: p.idler.map(g) })) }] : []),
        ...(dz.perler.length ? [{ ad: `Perlerin, ${dz.toplam} puan`, tur: 'sira', istaka: true, ogeler: dz.perler.flatMap((p, i) => p.idler.map((c) => oge(c, { grup: i }))) }] : []),
        { ad: 'Kalan kartların', tur: 'sira', el: true, bos: 'Boşta kartın yok', ogeler: dz.kalan.map((c) => oge(c)) },
      ],
      eylemler,
      bilgi: `${d.el}. el. Destede ${d.deste.length} kart var. Açılış sınırı ${b.ayar.acilis}. Hedef ${b.ayar.hedef}.`,
    };
  },
};
