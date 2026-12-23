import { buyuk } from '../cekirdek/dil';
// Exploding Kittens: sırayla kart çekilir, patlayan kediyi çeken Kurtar kartı yoksa elenir.
const K = {
  fici: ['Patlayan kedi', 'Kurtar kartın yoksa elenirsin', 0], su: ['Kurtar', 'Patlayan kediden kurtarır', 3], dur: ['Dur', 'Son oynanan kartı boşa çıkarır', 4],
  saldir: ['Saldırı', 'Çekmeden sıranı bitirir, sonraki iki tur oynar', 0], hedef: ['Hedefli saldırı', 'Saldırıyı istediğine yollarsın', 0], atla: ['Atla', 'Çekmeden bir turunu bitirir', 2], ters: ['Ters', 'Çekmeden bir turunu bitirir, yönü çevirir', 2],
  rica: ['Rica', 'Seçtiğin oyuncu sana bir kartını verir', 1], karis: ['Karıştır', 'Desteyi karıştırır', 1], gor: ['Kehanet', 'Destenin üstündeki üç kartı görürsün', 4], alttan: ['Alttan çek', 'Sıranı destenin altından çekerek bitirir', 3],
  k5: ['Boncuk', 'Tek başına etkisi yok, aynılarıyla oynanır', 5],
  k1: ['Tekir', 'Tek başına etkisi yok, aynılarıyla oynanır', 5], k2: ['Sarman', 'Tek başına etkisi yok, aynılarıyla oynanır', 5], k3: ['Pamuk', 'Tek başına etkisi yok, aynılarıyla oynanır', 5], k4: ['Duman', 'Tek başına etkisi yok, aynılarıyla oynanır', 5],
};
const SAYI = { su: 6, dur: 5, saldir: 4, hedef: 2, atla: 4, ters: 3, rica: 4, karis: 4, gor: 5, alttan: 3, k1: 4, k2: 4, k3: 4, k4: 4, k5: 4 };
const EK = ['hedef', 'ters', 'alttan']; // yalnız genişletilmiş destede
const SIRA = Object.keys(K);
const ad = (c) => K[c.t][0];
const g = (c) => ({ t: 'ozel', ad: K[c.t][0], renk: K[c.t][2], s: c.t });
const canli = (d) => d.eller.map((_, i) => i).filter((i) => !d.elendi[i]);
const ileri = (b, k) => { let x = k; do x = b.sonraki(x, b.d.yon); while (b.d.elendi[x]); return x; };
const kedi = (t) => /^k\d$/.test(t);
const HEDEFLI = ['rica', 'hedef'];
function turBitir(b, k) { const d = b.d; d.hak--; if (d.hak > 0) { b.ozel(k, `${d.hak} turun daha var.`); return; } d.sira = ileri(b, k); d.hak = 1; d.saldiri = false; }
function cek(b, k, alttan) {
  const d = b.d, c = alttan ? d.deste.shift() : d.deste.pop();
  if (c.t !== 'fici') { d.eller[k].push(c); b.yap(k, `kart çekti, destede ${d.deste.length} kart kaldı`, 'cek', `${ad(c)} çektin, destede ${d.deste.length} kart kaldı`); return turBitir(b, k); }
  b.yap(k, 'patlayan kediyi çekti', 'saldiri');
  const s = d.eller[k].findIndex((x) => x.t === 'su');
  if (s >= 0) { d.atilan.push(...d.eller[k].splice(s, 1)); d.fici = c; d.asama = 'gom'; b.yap(k, 'Kurtar kartını oynadı', 'su'); return; }
  d.elendi[k] = true; d.cikis.push(k); d.atilan.push(...d.eller[k]); d.eller[k] = [];
  b.yap(k, 'havaya uçtu ve elendi', 'batti');
  const l = canli(d);
  if (l.length === 1) return b.bitir(d.eller.map((_, i) => (d.elendi[i] ? d.cikis.indexOf(i) + 1 : b.n)), { notlar: d.eller.map((_, i) => (d.elendi[i] ? 'patlayan' : 'son kalan')) });
  d.sira = ileri(b, k); d.hak = 1; d.saldiri = false;
}
// Oynanan kartın etkisi (Dur ile engellenmediyse)
function uygula(b) {
  const d = b.d, h = d.bekleyen, k = h.kim;
  d.bekleyen = null; d.asama = 'oyna'; d.sira = k;
  if (h.engel) { b.yaz('Kartın etkisi olmadı.'); return; }
  const cal = () => { const l = d.eller[h.kime]; if (!l.length) return; const [c] = l.splice(b.tam(l.length), 1); d.eller[k].push(c); b.yap(k, `${b.ad(h.kime)} oyuncusundan bir kart aldı`, 'cek', `${ad(c)} aldın`); b.ozel(h.kime, `Senden ${ad(c)} alındı.`, 'ceza'); };
  switch (h.t) {
    case 'saldir': d.sira = ileri(b, k); d.hak = (d.saldiri ? d.hak : 0) + 2; d.saldiri = true; b.yap(d.sira, `${d.hak} tur oynayacak`, 'saldiri', `Sana saldırıldı, ${d.hak} tur oynayacaksın`); break;
    case 'hedef': d.sira = h.kime; d.hak = (d.saldiri ? d.hak : 0) + 2; d.saldiri = true; b.yap(d.sira, `${d.hak} tur oynayacak`, 'saldiri', `Sana saldırıldı, ${d.hak} tur oynayacaksın`); break;
    case 'atla': turBitir(b, k); break;
    case 'ters': d.yon *= -1; turBitir(b, k); break;
    case 'karis': b.karistir(d.deste); d.gorulen = {}; b.yaz('Deste karıştırıldı.', 'karistir'); break;
    case 'gor': { const u = d.deste.slice(-3).reverse(); d.gorulen[k] = u.map((c) => c.id); b.ozel(k, `Destenin üstünden sırayla: ${u.map(ad).join(', ')}.`, 'zil'); break; }
    case 'alttan': cek(b, k, true); break;
    case 'rica': if (d.eller[h.kime].length) { d.asama = 'ver'; d.isteyen = k; d.sira = h.kime; b.ozel(h.kime, `${b.ad(k)} senden bir kart rica ediyor.`, 'mesaj'); } break;
    case 'cift': cal(); break;
    case 'uclu': { const i = d.eller[h.kime].findIndex((c) => c.t === h.iste); if (i < 0) b.yaz(`${b.ad(h.kime)} oyuncusunda ${K[h.iste][0]} yok.`); else { d.eller[k].push(...d.eller[h.kime].splice(i, 1)); b.yap(k, `${b.ad(h.kime)} oyuncusundan ${K[h.iste][0]} aldı`, 'topla'); } break; }
    case 'besli': { const i = d.atilan.map((c) => c.t).lastIndexOf(h.iste); if (i >= 0) { d.eller[k].push(...d.atilan.splice(i, 1)); b.yap(k, `atılanlardan ${K[h.iste][0]} aldı`, 'topla'); } break; }
    default:
  }
}
// Dur kartı olanlara sırayla sorulur
function sor(b, sonra) { const d = b.d; d.soru = canli(d).filter((i) => i !== sonra && d.eller[i].some((c) => c.t === 'dur')); if (!d.soru.length) return uygula(b); d.asama = 'dur'; d.sira = d.soru.shift(); }
export default {
  id: 'barut', ad: 'Exploding Kittens', tur: 'kart', enAz: 2, enCok: 6, sure: '10 dakika',
  ozet: 'Patlayan kediyi çekme, çekersen Kurtar kartını oyna. Son kalan kazanır.',
  kurallar: [
    'Herkese bir Kurtar kartı ve yedi kart verilir. Desteye en çok iki Kurtar daha ve oyuncu sayısından bir eksik patlayan kedi konup karıştırılır.',
    'Sıran gelince istediğin kadar kart oynar, sonra desteden bir kart çekerek turunu bitirirsin.',
    'Patlayan kedi çeken, Kurtar kartı varsa kurtulur ve kediyi destenin istediği yerine gizlice koyar. Kartı yoksa elenir.',
    'Saldırı: çekmeden sıranı bitirir, sonraki oyuncu iki tur oynar; saldırıya saldırıyla karşılık verirsen kalan turların da eklenerek sonrakine geçer. Atla: bir turunu çekmeden bitirir.',
    'Rica: seçtiğin oyuncu sana istediği bir kartını verir. Karıştır: desteyi karıştırır. Kehanet: üstteki üç kartı görürsün.',
    'Dur: başka birinin oynadığı kartı boşa çıkarır. Bir Dur, başka bir Dur ile bozulabilir. Patlayan kediye karşı işe yaramaz.',
    'Aynı karttan iki tane oynayan bir rakipten rastgele kart çalar. Üç tane oynayan istediği kartın adını söyler, rakipte varsa alır. Beş ayrı kart oynayan atılanlardan istediği kartı alır.',
    'Son kalan kazanır.',
  ],
  cesitler: [
    ['Genişletilmiş deste', 'Üç kart daha eklenir. Hedefli saldırı: kimin iki tur oynayacağını sen seçersin. Ters: bir turunu çekmeden bitirir ve yönü çevirir. Alttan çek: turunu destenin altından çekerek bitirirsin.'],
    ['Kısa oyun', 'Destenin üçte biri rastgele çıkarılır, hangi kartların çıktığını kimse bilmez. İki ve üç kişi için önerilir.'],
  ],
  ayarlar: [
    { id: 'kart', ad: 'Deste', v: 'ozgun', secenekler: [['ozgun', 'Özgün deste'], ['genis', 'Genişletilmiş deste']] },
    { id: 'boy', ad: 'Oyun', v: 'tam', secenekler: [['tam', 'Tam deste'], ['kisa', 'Kısa oyun']] },
  ],
  kur(b) {
    const d = b.d, ds = [];
    let id = 0;
    for (const t in SAYI) if (t !== 'su' && (b.ayar.kart === 'genis' || !EK.includes(t))) for (let i = 0; i < SAYI[t]; i++) ds.push({ id: id++, t });
    b.karistir(ds);
    d.eller = b.m.koltuklar.map(() => [...ds.splice(0, 7), { id: id++, t: 'su' }]);
    if (b.ayar.boy === 'kisa') ds.length = Math.ceil(ds.length * 2 / 3);
    for (let i = 0; i < Math.min(2, SAYI.su - b.n); i++) ds.push({ id: id++, t: 'su' });
    for (let i = 0; i < b.n - 1; i++) ds.push({ id: id++, t: 'fici' });
    Object.assign(d, { deste: b.karistir(ds), atilan: [], elendi: b.m.koltuklar.map(() => false), cikis: [], yon: 1, hak: 1, saldiri: false, asama: 'oyna', gorulen: {}, bekleyen: null, sira: b.tam(b.n) });
    b.yaz(`Destede ${ds.length} kart, içinde ${b.n - 1} patlayan kedi var.`, 'karistir');
  },
  hamleler(d, k, b) {
    if (d.asama === 'dur') return [{ k: 'gecsin' }, { k: 'dur' }];
    if (d.asama === 'ver') return d.eller[k].map((c) => ({ k: 'ver', c: c.id }));
    if (d.asama === 'gom') return [0, 1, 2, 3, 4].filter((i) => !i || i < d.deste.length).map((i) => ({ k: 'gom', i })).concat(d.deste.length > 5 ? [{ k: 'gom', i: -1 }] : [], d.deste.length ? [{ k: 'gom', i: 'alt' }] : []);
    const l = [{ k: 'cek' }], rk = canli(d).filter((i) => i !== k), el = d.eller[k], say = {};
    el.forEach((c) => { say[c.t] = (say[c.t] || 0) + 1; });
    const dolu = rk.filter((i) => d.eller[i].length);
    for (const t in say) {
      if (!kedi(t) && t !== 'su' && t !== 'dur') { if (HEDEFLI.includes(t)) (t === 'rica' ? dolu : rk).forEach((i) => l.push({ k: 'oyna', t, kime: i })); else l.push({ k: 'oyna', t }); }
      if (say[t] >= 2) dolu.forEach((i) => l.push({ k: 'cift', t, kime: i }));
      if (say[t] >= 3) dolu.forEach((i) => SIRA.filter((x) => x !== 'fici').forEach((iste) => l.push({ k: 'uclu', t, kime: i, iste })));
    }
    if (Object.keys(say).length >= 5) [...new Set(d.atilan.map((c) => c.t))].filter((x) => x !== 'fici').forEach((iste) => l.push({ k: 'besli', iste }));
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'cek') return cek(b, k, false);
    if (h.k === 'gom') { const n = d.deste.length; const i = h.i === 'alt' ? 0 : h.i === -1 ? b.tam(n + 1) : n - h.i; d.deste.splice(i, 0, d.fici); d.fici = null; d.gorulen = h.i === 'alt' || h.i === -1 ? {} : { [k]: d.deste.slice(-5).reverse().map((c) => c.id) }; d.asama = 'oyna'; b.yap(k, 'patlayan kediyi desteye geri koydu', 'kart'); return turBitir(b, k); }
    if (h.k === 'ver') { const i = d.eller[k].findIndex((c) => c.id === h.c); const [c] = d.eller[k].splice(i, 1); d.eller[d.isteyen].push(c); b.yap(k, `${b.ad(d.isteyen)} oyuncusuna bir kart verdi`, 'kart', `${ad(c)} verdin`); b.ozel(d.isteyen, `${ad(c)} aldın.`); d.asama = 'oyna'; d.sira = d.isteyen; return; }
    if (h.k === 'gecsin') { if (d.soru.length) d.sira = d.soru.shift(); else uygula(b); return; }
    const at = (t, n = 1) => { for (let i = 0; i < n; i++) d.atilan.push(...d.eller[k].splice(d.eller[k].findIndex((c) => c.t === t), 1)); };
    if (h.k === 'dur') { at('dur'); d.bekleyen.engel = !d.bekleyen.engel; b.yap(k, d.bekleyen.engel ? 'Dur dedi' : 'Dur kartını Dur ile bozdu', 'ihale'); return sor(b, k); }
    const kime = h.kime !== undefined ? `${b.ad(h.kime)} oyuncusuna ` : '';
    if (h.k === 'oyna') { at(h.t); b.yap(k, `${kime}${K[h.t][0]} oynadı`, 'kart'); d.bekleyen = { t: h.t, kim: k, kime: h.kime, engel: false }; } else if (h.k === 'besli') { const t = [...new Set(d.eller[k].map((c) => c.t))].sort((x, y) => ['su', 'dur'].includes(x) - ['su', 'dur'].includes(y) || kedi(y) - kedi(x)).slice(0, 5); t.forEach((x) => at(x)); b.yap(k, `beş ayrı kart attı, atılanlardan ${K[h.iste][0]} istedi`, 'kart'); d.bekleyen = { t: 'besli', kim: k, iste: h.iste, engel: false }; } else { const n = h.k === 'cift' ? 2 : 3; at(h.t, n); b.yap(k, h.k === 'cift' ? `${kime}iki ${K[h.t][0]} oynadı` : `üç ${K[h.t][0]} ile ${b.ad(h.kime)} oyuncusundan ${K[h.iste][0]} istedi`, 'kart'); d.bekleyen = { t: h.k, kim: k, kime: h.kime, iste: h.iste, engel: false }; }
    sor(b, k);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), el = d.eller[k];
    if (d.asama === 'dur') { const h = d.bekleyen; const bana = h.kime === k || (h.t === 'saldir' && ileri(b, h.kim) === k); return { k: (h.engel ? h.kim === k : bana) && b.r() < [0.4, 0.75, 0.9][z] ? 'dur' : 'gecsin' }; }
    if (d.asama === 'ver') { const dg = (c) => (kedi(c.t) ? 0 : c.t === 'su' ? 9 : c.t === 'dur' ? 6 : 3); return { k: 'ver', c: [...el].sort((x, y) => dg(x) - dg(y))[0].id }; }
    if (d.asama === 'gom') return z > 0 ? { k: 'gom', i: b.r() < 0.6 || d.deste.length < 2 ? 0 : 1 } : b.sec(l);
    const fk = canli(d).length - 1, ris = fk / d.deste.length;
    const ust = d.deste[d.deste.length - 1], bil = (d.gorulen[k] || []).includes(ust.id);
    const tehlike = bil ? (ust.t === 'fici' ? 1 : 0) : ris;
    const bul = (t) => l.find((h) => h.k === 'oyna' && h.t === t);
    const su = el.some((c) => c.t === 'su');
    if (bil && ust.t !== 'fici') { const c = l.filter((h) => h.k === 'cift' && kedi(h.t)); if (c.length && b.r() < 0.3) return b.sec(c); return { k: 'cek' }; }
    if (z === 0) return b.r() < 0.3 ? b.sec(l) : { k: 'cek' };
    if (tehlike > (su ? 0.3 : 0.12)) {
      if (!bil && bul('gor')) return bul('gor');
      const x = bul('saldir') || bul('hedef') || bul('atla') || bul('ters') || bul('alttan') || (bil ? bul('karis') : null);
      if (x) return x;
      const c = l.filter((h) => h.k === 'cift' && (kedi(h.t) || tehlike > 0.5)); if (c.length) return b.sec(c);
      if (bul('rica')) return b.sec(l.filter((h) => h.t === 'rica' && h.k === 'oyna'));
      const u = l.filter((h) => h.k === 'uclu' && kedi(h.t) && h.iste === 'su'); if (u.length) return b.sec(u);
      if (!su) { const q = l.find((h) => h.k === 'besli' && h.iste === 'su'); if (q) return q; }
    } else if (b.r() < 0.2) { const c = l.filter((h) => h.k === 'cift' && kedi(h.t)); if (c.length) return b.sec(c); }
    return { k: 'cek' };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, hm = benim ? this.hamleler(d, k, b) : [], h = d.bekleyen;
    const el = [...d.eller[k]].sort((x, y) => SIRA.indexOf(x.t) - SIRA.indexOf(y.t));
    const eylemler = [];
    if (benim && d.asama === 'oyna') { eylemler.push({ e: 'Kart çek', h: { k: 'cek' }, ana: true }); const bs = hm.filter((x) => x.k === 'besli'); if (bs.length) eylemler.push({ e: 'Beş ayrı kart at', soru: 'Atılanlardan hangisini alacaksın?', secenek: bs.map((x) => ({ e: K[x.iste][0], h: x })) }); }
    if (benim && d.asama === 'dur') eylemler.push({ e: 'Dur de', h: { k: 'dur' } }, { e: 'Geçsin', h: { k: 'gecsin' }, ana: true });
    if (benim && d.asama === 'gom') hm.forEach((x) => eylemler.push({ e: x.i === 'alt' ? 'En alta' : x.i === -1 ? 'Rastgele bir yere' : x.i === 0 ? 'En üste' : `Üstten ${x.i + 1}. sıraya`, h: x }));
    const ust = d.atilan[d.atilan.length - 1];
    return {
      durum: d.asama === 'dur' && h ? buyuk(`${h.kim === k ? '' : b.ad(h.kim) + ' '}${h.t === 'cift' ? 'çift' : h.t === 'uclu' ? 'üçlü' : h.t === 'besli' ? 'beşli' : K[h.t][0]} ${h.kim === k ? 'oynadın' : 'oynadı'}` + (h.kime !== undefined ? `, hedef ${h.kime === k ? 'sensin' : b.ad(h.kime)}` : '') + (h.engel ? ', Dur dendi' : '')) : d.asama === 'gom' ? (benim ? 'Patlayan kediyi desteye nereye koyacaksın?' : 'Patlayan kedi desteye konuyor') : d.asama === 'ver' ? (benim ? `${b.ad(d.isteyen)} için bir kart seç` : 'Rica edilen kart bekleniyor') : `Destede ${d.deste.length} kart, ${canli(d).length - 1} patlayan kedi` + (d.hak > 1 ? `, ${d.hak} tur oynanacak` : ''),
      kisa: benim && d.asama === 'oyna' ? (d.hak > 1 ? `${d.hak} tur oynayacaksın` : '') : undefined,
      oyuncular: d.eller.map((e, i) => (d.elendi[i] ? 'elendi' : `${e.length} kart`)),
      bolgeler: [
        { ad: 'Son oynanan', tur: 'sira', masa: true, bos: 'Henüz kart oynanmadı', ogeler: ust ? [{ id: ust.id, e: ad(ust), g: g(ust) }] : [] },
        { ad: 'Elin', tur: 'sira', el: true, bos: d.elendi[k] ? 'Elendin' : 'Elin boş', ogeler: el.filter((c, i) => el.findIndex((x) => x.t === c.t) === i).map((c) => {
          const kac = el.filter((x) => x.t === c.t).length, say = kac > 1 ? { yigin: kac - 1, alt: `${kac} tane`, e: `${ad(c)}, ${kac} tane` } : { e: ad(c) };
          if (d.asama === 'ver' && benim) return { id: c.id, g: g(c), h: { k: 'ver', c: c.id }, ...say };
          const s = [], bnm = hm.filter((x) => x.t === c.t);
          bnm.filter((x) => x.k === 'oyna').forEach((x) => s.push({ e: x.kime === undefined ? 'Oyna' : `${b.ad(x.kime)} oyuncusuna oyna`, h: x }));
          bnm.filter((x) => x.k === 'cift').forEach((x) => s.push({ e: `İki tane at, ${b.ad(x.kime)} oyuncusundan rastgele kart al`, h: x }));
          const u = bnm.filter((x) => x.k === 'uclu');
          [...new Set(u.map((x) => x.kime))].forEach((i) => s.push({ e: `Üç tane at, ${b.ad(i)} oyuncusundan kart iste`, soru: 'Hangi kart?', secenek: u.filter((x) => x.kime === i).map((x) => ({ e: K[x.iste][0], h: x })) }));
          return { id: c.id, g: g(c), ...say, secenek: s.length ? s : undefined, soru: ad(c), metin: K[c.t][1], pasif: benim && d.asama === 'oyna' && !s.length };
        }) },
      ],
      eylemler,
      bilgi: `Yön ${d.yon > 0 ? 'ileri' : 'geri'}.`,
    };
  },
};
