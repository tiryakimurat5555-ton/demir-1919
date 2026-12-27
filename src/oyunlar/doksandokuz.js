import { deste, deger, kartAdi, kartOge, kartG, diz } from '../cekirdek/kartlar';

const canli = (d) => d.jeton.map((_, i) => i).filter((i) => !d.elendi[i]);
const ileri = (b, k, n = 1) => { let x = k; for (let i = 0; i < n; i++) do x = b.sonraki(x, b.d.yon); while (b.d.elendi[x]); return x; };
// Kartın toplamı götürebileceği yerler: [yeni toplam, seçim]
export function sonuclar(c, t, klasik) {
  const d = deger(c);
  // Klasik 99: 4 ve 9 sıfır, 10 eksi on, papaz toplamı 99 yapar
  if (klasik) return d === 1 ? [[t + 1, 1], [t + 11, 11]] : d === 4 || d === 9 ? [[t, 0]] : d === 10 ? [[Math.max(0, t - 10), 0]] : d === 13 ? [[Math.max(99, t), 0]] : [[t + Math.min(d, 10), 0]];
  if (d === 1) return [[t + 1, 1], [t + 11, 11]];
  if (d === 2) return [[t % 2 === 0 && t > 49 ? t / 2 : t * 2, 0]];
  if (d === 9) return [[t, 0]];
  if (d === 10) return [[t + 10, 10], [t - 10, -10]];
  if (d > 10) return [[t + 10, 0]];
  return [[t + d, 0]];
}
function dagit(b) {
  const d = b.d;
  d.deste = b.karistir(b.n > 5 ? [...deste(), ...deste()].map((c, i) => c + (i >= 52 ? 52 : 0)) : deste());
  d.atilan = []; d.toplam = 0; d.yon = 1;
  d.eller = d.jeton.map((_, i) => (d.elendi[i] ? [] : d.deste.splice(0, 3)));
  while (d.elendi[d.baslayan]) d.baslayan = b.sonraki(d.baslayan);
  d.sira = d.baslayan;
  b.yaz(`${d.turu}. tur. Üçer kart dağıtıldı, toplam sıfır.`, 'karistir');
}
// n jeton kaybettirir; elenirse true
function kaybet(b, k, n) {
  const d = b.d;
  if (d.elendi[k]) return;
  if (d.jeton[k] < n) { d.jeton[k] = 0; d.elendi[k] = true; d.cikis.push(k); d.eller[k] = []; b.yap(k, 'jetonsuz kaldı ve elendi', 'ceza'); } else { d.jeton[k] -= n; b.ozel(k, `${n} jeton kaybettin, ${d.jeton[k]} jetonun kaldı.`, 'pul'); }
}
const gercek = (c) => c % 52;
const kl = (b) => b.ayar.tur === 'klasik';
export default {
  id: 'doksandokuz', ad: 'Doksan Dokuz', tur: 'kart', enAz: 2, enCok: 8, sure: '10 dakika',
  ozet: 'Toplamı büyüt ama 99’u geçme.',
  kurallar: [
    'Herkeste 9 jeton ve 3 kart vardır. Yığın sıfırdan başlar. Sıran gelince bir kart atarsın, değeri toplama eklenir ve yeni kart çekersin.',
    '3’ten 8’e kartlar kendi değeridir. 9 toplamı değiştirmez. Vale, kız, papaz 10 ekler. 10, istersen 10 ekler istersen 10 çıkarır. As 1 ya da 11 ekler.',
    '2, toplam çiftse ve 49’dan büyükse yarıya indirir; değilse ikiye katlar.',
    'Vale sonraki oyuncunun sırasını atlatır, iki kişide yeniden sen oynarsın. 4 oyunun yönünü çevirir, iki kişide etkisi yoktur.',
    'Toplamı tam 33 ya da 66 yaparsan diğer herkes 1 jeton kaybeder. 33’ü ya da 66’yı yukarı doğru aşarsan sen 1 jeton kaybedersin.',
    'Tam 99 yapan turu kazanır, diğerleri 2 jeton kaybeder. 99’u geçen turu bitirir ve 2 jeton kaybeder.',
    'Jetonu olmadığı halde jeton kaybetmesi gereken elenir. Son kalan kazanır.',
  ],
  cesitler: [
    ['Klasik', 'As 1 ya da 11, 4 sıfırdır ve yönü çevirir, 9 sıfırdır, 10 toplamı 10 azaltır, papaz toplamı 99 yapar, vale ve kız 10 ekler, diğerleri kendi değeridir. 33 ve 66 kuralı yoktur; 99 yapmak serbesttir. 99’u geçen 1 jeton kaybeder ve yeniden dağıtılır.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'esik', secenekler: [['esik', '33, 66 ve 99 eşikli'], ['klasik', 'Klasik']] }, { id: 'jeton', ad: 'Jeton', v: '9', secenekler: [['3', '3 jeton'], ['5', '5 jeton'], ['9', '9 jeton'], ['15', '15 jeton']] }],
  kur(b) { Object.assign(b.d, { jeton: b.m.koltuklar.map(() => +b.ayar.jeton), elendi: b.m.koltuklar.map(() => false), cikis: [], turu: 1, baslayan: b.tam(b.n) }); dagit(b); },
  hamleler: (d, k, b) => d.eller[k].flatMap((c) => sonuclar(gercek(c), d.toplam, kl(b)).filter(([t]) => t >= 0 || d.toplam < 0).map(([, s]) => ({ k: 'at', c, s }))),
  oyna(b, k, h) {
    const d = b.d, g = gercek(h.c), eski = d.toplam;
    const yeni = sonuclar(g, eski, kl(b)).find((x) => x[1] === h.s)[0];
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.atilan.push(h.c); d.toplam = yeni;
    b.yap(k, `${kartAdi(g)} attı, toplam ${yeni} oldu`, 'kart', `${kartAdi(g)} attın, toplam ${yeni}`);
    const diger = canli(d).filter((i) => i !== k);
    if (!kl(b)) for (const s of [33, 66]) {
      if (yeni === s) { b.yap(k, `tam ${s} yaptı, diğerleri 1 jeton kaybetti`, 'pisti', `Tam ${s} yaptın, diğerleri 1 jeton kaybetti`); diger.forEach((i) => kaybet(b, i, 1)); } else if (eski < s && yeni > s) { b.yap(k, `${s} sınırını aştı`, 'ceza'); kaybet(b, k, 1); }
    }
    let bitti = false;
    if (yeni === 99 && !kl(b)) { b.yap(k, 'tam 99 yaptı ve turu kazandı', 'elbitti'); diger.forEach((i) => kaybet(b, i, 2)); bitti = true; } else if (yeni > 99) { b.yap(k, '99’u geçti ve turu bitirdi', 'elbitti'); kaybet(b, k, kl(b) ? 1 : 2); bitti = true; }
    const c = canli(d);
    if (c.length <= 1) return b.bitir(d.jeton, { birim: 'jeton', notlar: d.jeton.map((j, i) => (d.elendi[i] ? 'elenen' : `${j} jeton`)), guc: d.jeton.map((_, i) => (d.elendi[i] ? d.cikis.indexOf(i) : b.n)) });
    if (bitti) { d.turu++; d.baslayan = b.sonraki(d.baslayan); b.ara('tur'); return dagit(b); }
    if (!d.elendi[k]) {
      if (!d.deste.length) { const u = d.atilan.pop(); d.deste = b.karistir(d.atilan); d.atilan = [u]; }
      const x = d.deste.pop();
      if (x !== undefined) { d.eller[k].push(x); b.ozel(k, `${kartAdi(gercek(x))} çektin.`); }
    }
    if (deger(g) === 4 && c.length > 2) d.yon *= -1;
    const atla = !kl(b) && deger(g) === 11;
    d.sira = ileri(b, k, atla ? 2 : 1);
    if (atla && c.length === 2 && !d.elendi[k]) d.sira = k;
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b);
    if (z === 0 && b.r() < 0.4) return b.sec(l);
    const deg = (h) => {
      const t = sonuclar(gercek(h.c), d.toplam, kl(b)).find((x) => x[1] === h.s)[0], e = d.toplam;
      let p = 0;
      if (kl(b)) return (t > 99 ? -1000 : 0) - (t > 88 && t < 99 ? 5 : 0) - ([4, 9, 10, 13].includes(deger(gercek(h.c))) ? 40 : 0) - (h.s === 1 ? 20 : 0) + (99 - t) * 0.05 + b.r();
      if (t === 99) p += 100; if (t > 99) p -= 100;
      for (const s of [33, 66]) { if (t === s) p += 40; else if (e < s && t > s) p -= 45; }
      for (const s of [33, 66, 99]) if (t < s && s - t <= 11) p -= [3, 4, 5, 6, 7, 8, 10, 1, 11].includes(s - t) ? 6 : 1;
      if ([9, 10, 2, 4].includes(deger(gercek(h.c)))) p -= z > 1 ? 7 : 3; // kurtarıcı kartları sakla
      if (d.toplam > 88) p -= t * 0.1;
      return p;
    };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, ust = d.atilan[d.atilan.length - 1];
    const hm = benim ? this.hamleler(d, k, b) : [];
    const uz = (h) => { const t = sonuclar(gercek(h.c), d.toplam, kl(b)).find((x) => x[1] === h.s)[0]; return t; };
    return {
      durum: `Toplam ${d.toplam}`, kisa: '',
      oyuncular: d.jeton.map((j, i) => (d.elendi[i] ? 'elendi' : `${j} jeton`)),
      bolgeler: [
        { ad: `Yığın, toplam ${d.toplam}`, tur: 'sira', masa: true, bos: 'Yığın boş', ogeler: ust === undefined ? [{ id: 't', e: 'Toplam 0', g: { t: 'pul', d: 0 } }] : [{ id: 'y' + d.atilan.length, e: kartAdi(gercek(ust)), g: kartG(gercek(ust)) }, { id: 't' + d.toplam, gizli: true, e: `Toplam ${d.toplam}`, g: { t: 'pul', d: d.toplam } }] },
        { ad: 'Elin', tur: 'sira', el: true, bos: 'Elendin', ogeler: diz(d.eller[k], (c) => deger(c)).map((c) => { const s = hm.filter((h) => h.c === c); const o = kartOge(gercek(c)); return { ...o, id: c, h: s.length === 1 ? s[0] : undefined, secenek: s.length > 1 ? s.map((h) => ({ e: `${h.s > 0 ? h.s + ' ekle' : -h.s + ' çıkar'}, toplam ${uz(h)}`, h })) : undefined, soru: kartAdi(gercek(c)), e: o.e + (s.length ? `, toplam ${s.map(uz).join(' ya da ')} olur` : '') }; }) },
      ],
      bilgi: `${d.turu}. tur. Yön ${d.yon > 0 ? 'ileri' : 'geri'}.`,
    };
  },
};
