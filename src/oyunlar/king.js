import { deste, deger, tur, guc, kartAdi, kartOge, kartG, diz, TURLER } from '../cekirdek/kartlar';

const RIFKI = 38; // kupa papazı
const CEZA = {
  rifki: { ad: 'Rıfkı', p: 320, top: 1, k: (c) => c === RIFKI, a: 'kupa papazını alan 320 kaybeder' },
  kiz: { ad: 'Kız almaz', p: 100, top: 4, k: (c) => deger(c) === 12, a: 'alınan her kız 100 kaybettirir' },
  erkek: { ad: 'Erkek almaz', p: 60, top: 8, k: (c) => deger(c) === 11 || deger(c) === 13, a: 'alınan her vale ve papaz 60 kaybettirir' },
  kupa: { ad: 'Kupa almaz', p: 30, top: 13, k: (c) => tur(c) === 2, a: 'alınan her kupa 30 kaybettirir' },
  el: { ad: 'El almaz', p: 50, top: 13, a: 'alınan her el 50 kaybettirir' },
  son: { ad: 'Son iki', p: 180, top: 2, a: 'son iki elin her biri 180 kaybettirir' },
};
const oyunAdi = (o) => (o[0] === 'k' && o.length === 2 ? `Koz ${TURLER[+o[1]]}` : CEZA[o].ad);
const kozlu = (o) => (/^k\d$/.test(o) ? +o[1] : -1);
const enBuyuk = (yer, koz) => yer.reduce((a, y) => ((tur(y.c) === tur(a.c) && guc(y.c) > guc(a.c)) || (tur(y.c) === koz && tur(a.c) !== koz) ? y : a));
export function kingGecerli(d, k) {
  const el = d.eller[k], koz = kozlu(d.oyun);
  if (!d.yer.length) {
    const yasak = koz >= 0 ? koz : d.oyun === 'kupa' || d.oyun === 'rifki' ? 2 : -1;
    const x = el.filter((c) => tur(c) !== yasak);
    return yasak < 0 || d.acildi || !x.length ? el : x;
  }
  const ilk = tur(d.yer[0].c);
  const ayni = el.filter((c) => tur(c) === ilk);
  if (koz >= 0) {
    const kozlar = d.yer.filter((y) => tur(y.c) === koz).map((y) => guc(y.c));
    const enK = Math.max(0, ...kozlar);
    if (ayni.length) { if (ilk !== koz) return ayni; const b = ayni.filter((c) => guc(c) > enK); return b.length ? b : ayni; }
    const kz = el.filter((c) => tur(c) === koz);
    if (!kz.length) return el;
    const b = kz.filter((c) => guc(c) > enK);
    return b.length ? b : kz;
  }
  const ck = CEZA[d.oyun].k;
  if (!ayni.length) { const z = ck ? el.filter(ck) : []; return z.length ? z : el; }
  if (ck && d.oyun !== 'kupa') {
    const en = Math.max(...d.yer.filter((y) => tur(y.c) === ilk).map((y) => guc(y.c)));
    const z = ayni.filter((c) => ck(c) && guc(c) < en);
    if (z.length) return z;
  }
  return ayni;
}
function elBaslat(b) {
  const d = b.d, ds = b.karistir(deste());
  d.eller = [0, 1, 2, 3].map((k) => diz(ds.slice(k * 13, k * 13 + 13)));
  Object.assign(d, { asama: 'sec', yer: [], son: [], alinan: [0, 0, 0, 0], acildi: false, oyun: null, elNo: 0, cikan: [], sira: d.secen, bulunan: 0 });
  b.yaz(`${d.el}. oyun dağıtıldı. Oyunu ${b.ad(d.secen)} seçecek.`, 'karistir');
}
function elBitir(b) {
  const d = b.d, koz = kozlu(d.oyun);
  const p = koz >= 0 ? 50 : -CEZA[d.oyun].p;
  const f = d.alinan.map((x) => x * p);
  d.puan = d.puan.map((x, k) => x + f[k]);
  b.yaz(`${oyunAdi(d.oyun)} bitti. ` + f.map((x, k) => `${b.ad(k)} ${x < 0 ? 'eksi ' + -x : x}, toplam ${d.puan[k] < 0 ? 'eksi ' + -d.puan[k] : d.puan[k]}`).join('. ') + '.', 'elbitti');
  if (d.el >= +b.ayar.oyun) return b.bitir(d.puan);
  d.el++;
  d.secen = b.sonraki(d.secen);
  elBaslat(b);
}
export default {
  id: 'king', ad: 'King', tur: 'kart', enAz: 4, enCok: 4, sure: '40 dakika',
  ozet: 'Cezalardan kaç, kozlarda el topla.',
  kurallar: [
    'Dört kişiyle, herkese 13 kart dağıtılarak oynanır. Tam oyun yirmi eldir: her oyuncu sırası gelince üç ceza ve iki koz seçer. Aynı ceza masada en çok iki kez oynanabilir. Oyunu seçen ilk kartı atar.',
    'Cezalar: Rıfkı, kupa papazını alan 320 kaybeder. Kız almaz, her kız 100. Erkek almaz, her vale ve papaz 60. Kupa almaz, her kupa 30. El almaz, her el 50. Son iki, son iki elin her biri 180.',
    'Kozda alınan her el 50 kazandırır.',
    'Yere atılan türden kartın varsa ondan atarsın. Cezalarda o tür yoksa elindeki ceza kartını atmak zorundasın. Yerdeki kart ceza kartından büyükse o türdeki ceza kartını da atmak zorundasın.',
    'Kozda, atılan tür yoksa koz atmak zorundasın; koz çıkıldıysa büyütmen gerekir. Koz oynanmadan koz çıkılamaz. Kupa almaz ve Rıfkı’da da kupa düşmeden kupa çıkılamaz.',
    'Bütün oyunlar bitince en yüksek puan kazanır. Tam oyunda cezaların toplamı kozların toplamına eşittir.',
  ],
  ayarlar: [{ id: 'oyun', ad: 'Oyun uzunluğu', v: '8', secenekler: [['4', '4 el'], ['8', '8 el'], ['12', '12 el'], ['20', 'Tam oyun, 20 el']] }],
  kur(b) {
    const n = +b.ayar.oyun / 4;
    const koz = n === 5 ? 2 : 1;
    Object.assign(b.d, { el: 1, puan: [0, 0, 0, 0], secen: b.tam(4), hakCeza: Array(4).fill(n - koz), hakKoz: Array(4).fill(koz), say: { rifki: 0, kiz: 0, erkek: 0, kupa: 0, el: 0, son: 0 } });
    elBaslat(b);
  },
  hamleler(d, k) {
    if (d.asama === 'sec') return [...(d.hakCeza[k] ? Object.keys(CEZA).filter((x) => d.say[x] < 2).map((o) => ({ k: 'sec', o })) : []), ...(d.hakKoz[k] ? [0, 1, 2, 3].map((t) => ({ k: 'sec', o: 'k' + t })) : [])];
    return kingGecerli(d, k).map((c) => ({ k: 'at', c }));
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'sec') {
      d.oyun = h.o; d.asama = 'oyun';
      if (kozlu(h.o) >= 0) d.hakKoz[k]--; else { d.hakCeza[k]--; d.say[h.o]++; }
      b.yap(k, `${oyunAdi(h.o)} seçti`, 'ihale');
      if (CEZA[h.o]) b.yaz(CEZA[h.o].a + '.');
      return;
    }
    const koz = kozlu(d.oyun);
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.yer.push({ k, c: h.c }); d.cikan.push(h.c);
    if (tur(h.c) === (koz >= 0 ? koz : 2)) d.acildi = true;
    b.yap(k, `${kartAdi(h.c)} attı`, 'kart');
    if (d.yer.length < 4) { d.sira = b.sonraki(k); return; }
    const w = enBuyuk(d.yer, koz);
    d.elNo++;
    const ck = CEZA[d.oyun] && CEZA[d.oyun].k;
    const n = koz >= 0 || d.oyun === 'el' ? 1 : d.oyun === 'son' ? (d.elNo > 11 ? 1 : 0) : d.yer.filter((y) => ck(y.c)).length;
    d.alinan[w.k] += n; d.bulunan += n;
    b.yap(w.k, ck && n ? `eli aldı, içinde ${n} ceza kartı vardı` : 'eli aldı', ck && n ? 'ceza' : 'topla', ck && n ? `Eli aldın, içinde ${n} ceza kartı vardı` : undefined);
    d.son = d.yer; d.yer = []; d.sira = w.k;
    if (d.elNo === 13 || (koz < 0 && d.bulunan >= CEZA[d.oyun].top)) elBitir(b);
  },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    if (d.asama === 'sec') {
      const l = this.hamleler(d, k).map((h) => h.o);
      const t = (s) => el.filter((c) => tur(c) === s);
      const kp = (s) => t(s).length * 1.1 + el.filter((c) => guc(c) >= 13).length * 0.8 + t(s).filter((c) => guc(c) >= 12).length;
      const kz = l.filter((o) => kozlu(o) >= 0).map((o) => [kp(+o[1]), o]).sort((a, c) => c[0] - a[0])[0];
      const cz = l.filter((o) => CEZA[o]);
      if (kz && (!cz.length || kz[0] > 7.5)) return { k: 'sec', o: kz[1] };
      const buyuk = el.filter((c) => guc(c) > 10).length;
      const pu = { rifki: el.includes(RIFKI) ? 5 : 1 + t(2).filter((c) => guc(c) > 13).length * 2, kiz: el.filter((c) => deger(c) >= 12 || deger(c) === 1).length * 0.8, erkek: buyuk, kupa: t(2).filter((c) => guc(c) > 9).length * 1.5, el: buyuk * 1.1, son: buyuk * 0.9 };
      return { k: 'sec', o: z === 0 ? b.sec(cz) : cz.sort((a, c) => pu[a] - pu[c])[0] };
    }
    const l = kingGecerli(d, k), koz = kozlu(d.oyun);
    if (z === 0 && b.r() < 0.35) return { k: 'at', c: b.sec(l) };
    const art = [...l].sort((x, y) => (tur(x) === koz) - (tur(y) === koz) || guc(x) - guc(y));
    if (koz >= 0) {
      if (!d.yer.length) { const kesin = l.filter((c) => { for (let g = guc(c) + 1; g <= 14; g++) { const x = tur(c) * 13 + (g === 14 ? 0 : g - 1); if (!d.cikan.includes(x) && !el.includes(x)) return false; } return true; }); return { k: 'at', c: kesin[0] ?? art[0] }; }
      const al = art.filter((c) => enBuyuk([...d.yer, { k, c }], koz).k === k);
      return { k: 'at', c: al.length ? al[d.yer.length === 3 ? 0 : al.length - 1] : art[0] };
    }
    if (d.oyun === 'son' && el.length > 3) return { k: 'at', c: art[art.length - 1] }; // büyükleri erken boşalt
    if (!d.yer.length) return { k: 'at', c: art.find((c) => !(CEZA[d.oyun].k && CEZA[d.oyun].k(c))) ?? art[0] };
    const altta = art.filter((c) => enBuyuk([...d.yer, { k, c }], -1).k !== k);
    if (altta.length) return { k: 'at', c: altta.sort((x, y) => guc(y) - guc(x))[0] };
    return { k: 'at', c: d.yer.length === 3 ? art[art.length - 1] : art[0] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const g = benim && d.asama === 'oyun' ? kingGecerli(d, k) : [];
    const koz = d.oyun ? kozlu(d.oyun) : -1;
    const e = (p) => (p < 0 ? 'eksi ' + -p : p);
    return {
      durum: d.asama === 'sec' ? `${b.ad(d.secen)} oyun seçiyor` : `${oyunAdi(d.oyun)}. ` + (d.yer.length ? 'Yerde ' + d.yer.map((y) => kartAdi(y.c)).join(', ') : 'Yer boş, ilk kart atılacak'),
      oyuncular: d.puan.map((p, i) => `${e(p)} puan` + (d.asama === 'oyun' ? `, ${d.alinan[i]} ${koz >= 0 || d.oyun === 'el' || d.oyun === 'son' ? 'el' : 'ceza'}` : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, gizleBos: d.asama === 'sec', bos: 'Yer boş', ogeler: d.yer.map((y) => ({ id: y.c, e: `${b.ad(y.k)}: ${kartAdi(y.c)}`, g: kartG(y.c), alt: b.ad(y.k) })) },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: d.eller[k].map((c) => ({ ...kartOge(c, g.includes(c) ? { k: 'at', c } : undefined), pasif: g.length > 0 && !g.includes(c) })) },
      ],
      eylemler: benim && d.asama === 'sec' ? this.hamleler(d, k).map((h) => ({ e: oyunAdi(h.o), h })) : [],
      bilgi: `${d.el}. el, toplam ${b.ayar.oyun}. Kalan seçimlerin: ${d.hakCeza[k]} ceza, ${d.hakKoz[k]} koz.` + (CEZA[d.oyun] ? ` ${oyunAdi(d.oyun)}: ${CEZA[d.oyun].a}.` : '') + (d.son.length ? ` Önceki el: ${d.son.map((y) => b.ad(y.k) + ' ' + kartAdi(y.c)).join(', ')}.` : ''),
    };
  },
};
