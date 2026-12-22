import { etkin, okeyTipi, jokerMi, tasAdi, tipAdi, elDiz as elDizTemel, ciftDiz, yakinlik, RENK, YUZBIR_KURAL } from '../cekirdek/okeytas';
import { tasOge, siraliEl, DUZEN } from './okey';

const elDiz = (el, ok, mod, sart) => elDizTemel(el, ok, mod, sart, YUZBIR_KURAL);
const es = (b, k) => (b.ayar.es === 'evet' ? (k + 2) % 4 : -1);
const topla = (p) => p.reduce((a, x) => a + x.deger, 0);
const sayisi = (id, ok) => (jokerMi(id, ok) ? 101 : (etkin(id, ok) % 13) + 1);
const elToplam = (el, ok) => el.reduce((a, x) => a + sayisi(x, ok), 0);
function elBaslat(b) {
  const d = b.d;
  const t = b.karistir(Array.from({ length: 106 }, (_, i) => i));
  d.gosterge = t.splice(t.findIndex((x) => x < 104), 1)[0];
  d.ok = okeyTipi(Math.floor(d.gosterge / 2));
  d.sira = d.dagitan;
  d.eller = [0, 1, 2, 3].map((k) => t.splice(0, k === d.sira ? 22 : 21));
  d.yigin = t;
  d.atilan = [[], [], [], []];
  d.acti = [null, null, null, null];
  d.masa = [];
  d.esik = 101;
  d.ciftEsik = 5;
  d.asama = 'at';
  d.zorunlu = -1;
  d.ek = [0, 0, 0, 0];
  d.elden = false;
  b.yaz(`${d.el}. el. Gösterge ${tipAdi(Math.floor(d.gosterge / 2))}, okey ${tipAdi(d.ok)}. ${b.ad(d.sira)} başlıyor.`, 'taskaristir');
}
// Eldeki en değerli açılış. En az bir taş atmak için elde kalmalı.
function acilis(el, ok, zorunlu) {
  const s = elDiz(el, ok, 'deger', zorunlu);
  if (!s.kalan.length) {
    const u = s.perler.filter((p) => p.idler.length > 3 && p.tur === 'seri').sort((x, y) => x.bas - y.bas)[0];
    if (u) { u.idler = u.idler.slice(1); u.tipler = u.tipler.slice(1); u.deger -= u.bas; u.bas++; } else { const g = s.perler.find((p) => p.idler.length > 3); if (g) { g.idler.pop(); g.tipler.pop(); g.deger -= g.sayi; } else s.perler.pop(); }
  }
  if (zorunlu >= 0 && !s.perler.some((p) => p.idler.includes(zorunlu))) return { perler: [], deger: 0 };
  return { perler: s.perler, deger: topla(s.perler) };
}
function ciftAcilis(el, ok, zorunlu) {
  const c = ciftDiz(el, ok).ciftler;
  if (c.length * 2 >= el.length) c.pop();
  return zorunlu >= 0 && !c.some((x) => x.includes(zorunlu)) ? [] : c;
}
const uyar = (p, id, ok) => {
  if (p.tur === 'cift') return false;
  const son = p.bas + p.idler.length - 1;
  if (jokerMi(id, ok)) return p.tur === 'grup' ? p.idler.length < 4 : son < 13 || p.bas > 1;
  const t = etkin(id, ok), r = Math.floor(t / 13), n = (t % 13) + 1;
  if (p.tur === 'grup') return n === p.sayi && p.idler.length < 4 && !p.idler.some((x) => !jokerMi(x, ok) && Math.floor(etkin(x, ok) / 13) === r);
  return r === p.renk && ((son < 13 && n === son + 1) || (p.bas > 1 && n === p.bas - 1));
};
function isle(p, id, ok) {
  if (p.tur === 'grup') { p.idler.push(id); return; }
  const son = p.bas + p.idler.length - 1;
  const n = (etkin(id, ok) % 13) + 1;
  if (jokerMi(id, ok) ? son < 13 : son < 13 && n === son + 1) p.idler.push(id); else { p.idler.unshift(id); p.bas--; }
}
const perAdi = (p, ok) => (p.tur === 'cift' ? `Çift ${tasAdi(p.idler.find((x) => !jokerMi(x, ok)) ?? p.idler[0], ok)}` : p.tur === 'grup' ? `${p.idler.length} tane ${p.sayi}` : `${RENK[p.renk]} ${p.bas}'den ${p.bas + p.idler.length - 1 === 14 ? '1' : p.bas + p.idler.length - 1}'e`.replace(/(\d+)'den (\d+)'e/, '$1 ile $2 arası'));
function alinir(d, k, b) {
  const s = d.atilan[b.sonraki(k, -1)];
  if (!s.length) return false;
  const c = s[s.length - 1];
  if (jokerMi(c, d.ok)) return false;
  if (d.acti[k]) {
    if (d.masa.some((p) => uyar(p, c, d.ok))) return true;
    if (d.acti[k] === 'cift') return ciftAcilis([...d.eller[k], c], d.ok, c).length > 0;
    return acilis([...d.eller[k], c], d.ok, c).perler.length > 0;
  }
  const a = acilis([...d.eller[k], c], d.ok, c);
  return a.deger >= d.esik || ciftAcilis([...d.eller[k], c], d.ok, c).length >= d.ciftEsik;
}
const eksi = (x) => (x < 0 ? 'eksi ' + -x : `${x}`);
// k biten koltuk; taş biterse k = -1. Bitiş türü ve son taş cezaları katlar.
function elBitir(b, k, okeyle) {
  const d = b.d, ok = d.ok;
  let c;
  if (k < 0) {
    c = d.eller.map((el) => el.filter((x) => jokerMi(x, ok)).length * 101);
    b.yaz('Kimse bitiremedi. Yalnız elde kalan okeyler ceza yazılır, aynı oyuncu yeniden dağıtır.');
  } else {
    const cift = d.acti[k] === 'cift';
    const kat = (cift ? 2 : 1) * (okeyle ? 2 : 1);
    c = d.eller.map((el, i) => {
      if (i === k) return -101 * (d.elden ? (okeyle ? 4 : 2) : kat);
      if (i === es(b, k)) return 0;
      if (d.elden) return okeyle ? 808 : 404;
      if (!d.acti[i]) return kat > 1 ? 404 : 202;
      return elToplam(el, ok) * kat * (d.acti[i] === 'cift' ? 2 : 1);
    });
  }
  c = c.map((x, i) => x + d.ek[i]);
  d.puan = d.puan.map((p, i) => p + c[i]);
  b.yaz('El bitti. ' + c.map((x, i) => `${b.ad(i)} ${eksi(x)}` + (d.ek[i] ? `, ${d.ek[i]} taş cezası dahil` : '') + `, toplam ${eksi(d.puan[i])}`).join('. ') + '.', 'elbitti');
  if (d.el >= +b.ayar.eller) {
    const t = d.puan.map((p, i) => (es(b, i) >= 0 ? p + d.puan[es(b, i)] : p));
    if (es(b, 0) >= 0) b.yaz(`Eşlerin toplamı: ${b.ad(0)} ve ${b.ad(2)} ${eksi(t[0])}, ${b.ad(1)} ve ${b.ad(3)} ${eksi(t[1])}.`);
    return b.bitir(t, { buyukIyi: false, birim: 'ceza puanı', takim: es(b, 0) >= 0 });
  }
  if (k >= 0 || ++d.bos >= 3) { d.el++; d.bos = 0; d.dagitan = b.sonraki(d.dagitan); }
  elBaslat(b);
}
export default {
  id: 'okey101', ad: '101 Okey', tur: 'tas', enAz: 4, enCok: 4, sure: '25 dakika',
  ozet: 'En az 101 ile elini aç, taşlarını işle, cezasız bitir.',
  kurallar: [
    'Başlayan 22, diğerleri 21 taş alır. Göstergenin bir büyüğü okeydir ve her taşın yerine geçer. Sahte okey, okey olan taşın kendi değerini taşır.',
    'Per, aynı renkten en az üç ardışık sayı ya da aynı sayının üç dört ayrı rengidir. 1 yalnız başta kullanılır; 12, 13, 1 olmaz.',
    'Perlerinin sayı toplamı en az 101 olunca elini açabilirsin. En az beş çiftle de açılır. Per ve çift aynı elde karışmaz. Katlamalı oyunda her açılış öncekinden yüksek olmalıdır.',
    'Açtıktan sonra yeni per koyabilir, masadaki bütün perlere taş işleyebilirsin. Çiftle açan yeni çift koyar ve başkalarının perlerine işler. Masaya konan okey geri alınmaz.',
    'Solundaki oyuncunun attığı taşı ancak o turda kullanabileceksen alırsın.',
    'Her tur bir taş atarak biter; son taş da atılır.',
    'İşlek taş, yani masadaki bir pere uyan taş atmak 101 cezadır. Okey atmak da 101 cezadır. İkisi de bitirirken atılırsa ceza yazılmaz.',
    'Perle biten eksi 101 yazar. Elini açanlar kalan taşlarının toplamını, çiftle açanlar iki katını, açamayanlar 202 yazar. Elde kalan okey 101 sayılır.',
    'Çiftle ya da okey atarak bitilirse her şey ikiye katlanır, açamayanlar 404 yazar; ikisi birden olursa açanların cezası dörde katlanır.',
    'Kimse açmamışken bütün taşlarını tek seferde açıp biten eksi 202, diğerleri 404 yazar; okey atarak olursa eksi 404 ve 808.',
    'Taşlar biterse kimseye taş cezası yazılmaz, yalnız elde kalan her okey 101 ceza olur ve aynı oyuncu yeniden dağıtır.',
    'Eşli oyunda karşılıklı oturanlar ortaktır: eşi biten ceza yazmaz, sonda eşlerin puanları toplanır. En düşük toplam kazanır.',
  ],
  ayarlar: [
    { id: 'eller', ad: 'El sayısı', v: '3', secenekler: [['1', '1 el'], ['3', '3 el'], ['5', '5 el'], ['9', '9 el'], ['11', '11 el']] },
    { id: 'es', ad: 'Oyun türü', v: 'hayir', secenekler: [['hayir', 'Tek'], ['evet', 'Eşli']] },
    { id: 'kat', ad: 'Açılış', v: 'duz', secenekler: [['duz', 'Katlamasız'], ['kat', 'Katlamalı']] },
    { id: 'islek', ad: 'İşlek taş cezası', v: 'evet', secenekler: [['evet', 'Var'], ['hayir', 'Yok']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: [0, 0, 0, 0], dagitan: b.tam(4), bos: 0, duzen: ['per', 'per', 'per', 'per'] }); elBaslat(b); },
  serbest(b, k, h) { if (h.k === 'duzen' && DUZEN.some((x) => x[0] === h.v)) { b.d.duzen[k] = h.v; return true; } return false; },
  hamleler(d, k, b) {
    if (d.asama === 'cek') return [...(d.yigin.length ? [{ k: 'cek' }] : []), ...(alinir(d, k, b) ? [{ k: 'yerden' }] : [])];
    const l = [], el = d.eller[k], ok = d.ok;
    if (!d.acti[k]) {
      const a = acilis(el, ok, d.zorunlu);
      if (a.deger >= d.esik || (a.perler.length && el.length === 22 && a.perler.reduce((t, p) => t + p.idler.length, 0) === 21)) l.push({ k: 'ac' });
      if (ciftAcilis(el, ok, d.zorunlu).length >= d.ciftEsik) l.push({ k: 'cift' });
    } else if (el.length > 1) {
      if (d.acti[k] === 'seri' && acilis(el, ok, -1).perler.length) l.push({ k: 'ac' });
      if (d.acti[k] === 'cift' && ciftAcilis(el, ok, -1).length) l.push({ k: 'cift' });
      for (const c of el) d.masa.forEach((p, i) => { if (uyar(p, c, ok)) l.push({ k: 'isle', c, p: i }); });
    }
    if (d.zorunlu < 0 || !l.length) for (const c of el) l.push({ k: 'at', c });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d, ok = d.ok;
    const kullan = (ids) => { d.eller[k] = d.eller[k].filter((x) => !ids.includes(x)); if (ids.includes(d.zorunlu)) d.zorunlu = -1; };
    if (h.k === 'cek') { const c = d.yigin.pop(); d.eller[k].push(c); d.asama = 'at'; b.yap(k, 'ortadan taş çekti', 'tascek', `${tasAdi(c, ok)} çektin`); return; }
    if (h.k === 'yerden') { const c = d.atilan[b.sonraki(k, -1)].pop(); d.eller[k].push(c); d.asama = 'at'; d.zorunlu = c; b.yap(k, `yerden ${tasAdi(c, ok)} aldı`, 'tascek'); return; }
    if (h.k === 'ac') {
      // Önce zorunlu taşı kullanan açılış, yoksa genel
      let a = acilis(d.eller[k], ok, d.zorunlu);
      if (!a.perler.length) a = acilis(d.eller[k], ok, -1);
      const ilk = !d.acti[k];
      const once = d.eller[k].length, kimseYok = !d.masa.length;
      a.perler.forEach((p) => { d.masa.push({ tur: p.tur, bas: p.bas, renk: p.renk, sayi: p.sayi, idler: p.idler, k }); kullan(p.idler); });
      if (ilk && kimseYok && once === 22 && d.eller[k].length === 1) d.elden = true;
      const m = a.perler.map((p) => perAdi(p, ok)).join(', ');
      if (ilk) { d.acti[k] = 'seri'; if (b.ayar.kat === 'kat') d.esik = a.deger + 1; b.yap(k, `${m} perleriyle, ${a.deger} ile elini açtı`, 'pisti', `${m}. Elini ${a.deger} ile açtın`); } else b.yap(k, `yeni per koydu: ${m} açtı`, 'topla', `Yeni per koydun: ${m}`);
      return;
    }
    if (h.k === 'cift') {
      let c = ciftAcilis(d.eller[k], ok, d.zorunlu);
      if (!c.length) c = ciftAcilis(d.eller[k], ok, -1);
      const ilk = !d.acti[k];
      c.forEach((x) => { d.masa.push({ tur: 'cift', idler: x, k }); kullan(x); });
      if (ilk) { d.acti[k] = 'cift'; if (b.ayar.kat === 'kat') d.ciftEsik = c.length + 1; }
      b.yap(k, ilk ? `${c.length} çiftle elini açtı` : `${c.length} çift daha koydu`, 'pisti');
      return;
    }
    if (h.k === 'isle') { const p = d.masa[h.p]; const m = perAdi(p, ok); isle(p, h.c, ok); kullan([h.c]); b.yap(k, `${tasAdi(h.c, ok)} taşını işledi: ${m} perine koydu`, 'tas', `${tasAdi(h.c, ok)} taşını işledin`); return; }
    d.zorunlu = -1;
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.atilan[k].push(h.c);
    b.yap(k, `${tasAdi(h.c, ok)} attı`, 'tas');
    if (d.eller[k].length) {
      if (jokerMi(h.c, ok)) { d.ek[k] += 101; b.yap(k, 'okey attığı için 101 ceza yedi', 'ceza', 'Okey attın, 101 ceza yedin'); } else if (b.ayar.islek === 'evet' && d.masa.some((p) => uyar(p, h.c, ok))) { d.ek[k] += 101; b.yap(k, 'işlek taş attığı için 101 ceza yedi', 'ceza', 'Attığın taş işlekti, 101 ceza yedin'); }
      d.elden = false;
    }
    if (!d.eller[k].length) { b.yap(k, jokerMi(h.c, ok) ? 'okey atarak bitti' : 'taşlarını bitirdi', 'tekkart', jokerMi(h.c, ok) ? 'Okey atarak bitirdin' : undefined); return elBitir(b, k, jokerMi(h.c, ok)); }
    d.sira = b.sonraki(k);
    d.asama = 'cek';
    if (!d.yigin.length && !alinir(d, d.sira, b)) { b.yaz('Ortada taş kalmadı.', 'ceza'); elBitir(b, -1, false); }
  },
  bot(b, k, z) {
    const d = b.d, ok = d.ok, l = this.hamleler(d, k, b);
    const bul = (t) => l.find((h) => h.k === t);
    if (d.asama === 'cek') return (z > 0 || b.r() < 0.5) && bul('yerden') ? { k: 'yerden' } : l[0];
    if (bul('ac')) return bul('ac');
    if (bul('cift')) return bul('cift');
    const is = l.filter((h) => h.k === 'isle' && (!jokerMi(h.c, ok) || d.eller[k].length <= 2));
    if (is.length) return is.find((h) => h.c === d.zorunlu) || is[0];
    if (!bul('at')) return l[0];
    const el = d.eller[k];
    const islek = (x) => b.ayar.islek === 'evet' && z > 0 && d.masa.some((p) => uyar(p, x, ok));
    if (d.acti[k]) { const t = el.filter((x) => !jokerMi(x, ok)), a = t.some((x) => !islek(x)) ? t.filter((x) => !islek(x)) : t; return { k: 'at', c: a.length ? a.reduce((x, y) => (sayisi(y, ok) > sayisi(x, ok) ? y : x)) : el[0] }; }
    const cf = ciftDiz(el, ok);
    let kalan = (cf.ciftler.length >= 5 ? cf.kalan : elDiz(el, ok, 'deger').kalan).filter((x) => !jokerMi(x, ok));
    if (kalan.some((x) => !islek(x))) kalan = kalan.filter((x) => !islek(x));
    if (!kalan.length) return { k: 'at', c: (el.some((x) => !jokerMi(x, ok) && !islek(x)) ? el.filter((x) => !jokerMi(x, ok) && !islek(x)) : el.filter((x) => !jokerMi(x, ok))).reduce((x, y) => (sayisi(y, ok) < sayisi(x, ok) ? y : x)) };
    const y = yakinlik(kalan, ok).map((p, i) => p + sayisi(kalan[i], ok) * (z > 0 ? 0.12 : 0) + (z === 0 ? b.r() * 4 : 0));
    return { k: 'at', c: kalan[y.indexOf(Math.min(...y))] };
  },
  gorunum(b, k) {
    const d = b.d, ok = d.ok, el = d.eller[k], benim = d.sira === k;
    const hm = benim ? this.hamleler(d, k, b) : [];
    const at = benim && d.asama === 'at';
    const sol = b.sonraki(k, -1), solT = d.atilan[sol];
    const oge = (c, ek = {}) => {
      const s = hm.filter((h) => h.c === c && h.k === 'isle').map((h) => ({ e: `${perAdi(d.masa[h.p], ok)} perine işle`, h }));
      const a = hm.find((h) => h.c === c && h.k === 'at');
      if (!s.length) return tasOge(c, ok, a, { ...ek, pasif: at && !a, not: a && el.length > 1 && jokerMi(c, ok) ? 'atarsan 101 ceza' : a && !d.acti[k] && b.ayar.islek === 'evet' && d.masa.some((p) => uyar(p, c, ok)) ? 'işlek, atarsan 101 ceza' : undefined });
      if (a) s.push({ e: 'Taşı at', h: a });
      return tasOge(c, ok, undefined, { ...ek, secenek: s, soru: tasAdi(c, ok), not: 'işlenebilir' });
    };
    const z = elDiz(el, ok, 'deger'), cf = ciftDiz(el, ok).ciftler;
    let elB;
    if (d.duzen[k] === 'per') {
      elB = [
        ...(z.perler.length ? [{ ad: `Perlerin, toplam ${topla(z.perler)}`, tur: 'sira', istaka: true, ogeler: z.perler.flatMap((p, i) => p.idler.map((x) => oge(x, { grup: i }))) }] : []),
        { ad: 'Kalan taşların', tur: 'sira', el: true, istaka: true, bos: 'Boşta taşın yok', ogeler: z.kalan.map((x) => oge(x)) },
      ];
    } else elB = [{ ad: 'Istakan', tur: 'sira', el: true, istaka: true, ogeler: siraliEl(el, ok, d.duzen[k]).map((x) => oge(x)) }];
    const eylemler = [];
    for (const h of hm) {
      if (h.k === 'cek') eylemler.push({ e: 'Ortadan çek', h, ana: true });
      if (h.k === 'yerden') eylemler.push({ e: `Yerden ${tasAdi(solT[solT.length - 1], ok)} al`, h });
      if (h.k === 'ac') eylemler.push({ e: d.acti[k] ? 'Yeni per koy' : `Elini aç, ${acilis(el, ok, d.zorunlu).deger}`, h, ana: true });
      if (h.k === 'cift') eylemler.push({ e: d.acti[k] ? 'Yeni çift koy' : `Çiftle aç, ${ciftAcilis(el, ok, d.zorunlu).length} çift`, h });
    }
    return {
      durum: benim ? (at ? (d.zorunlu >= 0 && !hm.some((h) => h.k === 'at') ? `Önce yerden aldığın ${tasAdi(d.zorunlu, ok)} taşını kullan` : 'Bir taş at') : 'Taş al') : d.acti[k] ? 'Elin açık' : `Perlerin toplam ${topla(z.perler)}, ${cf.length} çiftin var`,
      oyuncular: d.puan.map((p, i) => `${p < 0 ? 'eksi ' + -p : p} ceza, ${d.eller[i].length} taş` + (d.acti[i] ? (d.acti[i] === 'cift' ? ', çiftle açtı' : ', eli açık') : '') + (d.ek[i] ? `, bu el ${d.ek[i]} taş cezası` : '')),
      bolgeler: [
        { ad: 'Masa', tur: 'sira', masa: true, ogeler: [
          tasOge(d.gosterge, ok, undefined, { e: `Gösterge ${tipAdi(Math.floor(d.gosterge / 2))}`, alt: 'Gösterge' }),
          ...(solT.length ? [tasOge(solT[solT.length - 1], ok, undefined, { e: `${b.ad(sol)} attı: ${tasAdi(solT[solT.length - 1], ok)}`, alt: b.ad(sol) })] : []),
        ] },
        ...(d.masa.length ? [{ ad: `Açılan perler, ${d.masa.length}`, tur: 'perler', perler: d.masa.map((p) => ({ e: `${perAdi(p, ok)}, ${b.ad(p.k)}`, taslar: p.idler.map((x) => tasOge(x, ok).g) })) }] : []),
        ...elB,
      ],
      eylemler,
      duzen: { v: d.duzen[k], secenekler: DUZEN },
      bilgi: `Okey ${tipAdi(ok)}. Ortada ${d.yigin.length} taş var. Açmak için en az ${d.esik} ya da ${d.ciftEsik} çift gerekir. ${d.el}. el, toplam ${b.ayar.eller}.`,
    };
  },
};
