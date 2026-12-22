const adi = ([a, b]) => `${Math.max(a, b)} ${Math.min(a, b)}`;
const nokta = ([a, b]) => (a + b === 0 ? 10 : a + b);
const EL = { 2: 15, 3: 14, 4: 12, 5: 11, 6: 10, 7: 9, 8: 8 };
const uc = (d, t) => { const l = d.tren[t]; return l.length ? l[l.length - 1][1] : d.istasyon; };
const trenAdi = (b, t, k) => (t === b.n ? 'Meksika treni' : t === k ? 'Senin trenin' : `${b.ad(t)} treni`);
const faal = (d) => d.puan.map((_, i) => i).filter((i) => !d.elendi[i]);
const sonra = (b, k) => { let x = b.sonraki(k); while (b.d.elendi[x]) x = b.sonraki(x); return x; };
function trenler(d, k, n) {
  const yigin = d.cift.length ? d.cift[d.cift.length - 1] : -1;
  if (yigin >= 0 && !d.devam) return [yigin];
  const l = [];
  for (let t = 0; t <= n; t++) if (t === n || (!d.elendi[t] && (t === k || d.acik[t])) || t === yigin) l.push(t);
  return l;
}
function elBaslat(b) {
  const d = b.d, l = [];
  d.istasyon = 12 - ((d.el - 1) % 13);
  for (let i = 0; i <= 12; i++) for (let j = i; j <= 12; j++) if (!(i === d.istasyon && j === i)) l.push([i, j]);
  b.karistir(l);
  const n = EL[Math.max(2, faal(d).length)];
  d.eller = d.puan.map((_, i) => (d.elendi[i] ? [] : l.splice(0, n)));
  d.depo = l; d.tren = Array.from({ length: b.n + 1 }, () => []); d.acik = d.puan.map(() => false);
  d.cift = []; d.devam = false; d.cekti = false; d.pas = 0;
  while (d.elendi[d.baslayan]) d.baslayan = b.sonraki(d.baslayan);
  d.sira = d.baslayan;
  b.yaz(`${d.el}. el. İstasyon çift ${d.istasyon}. Herkese ${n} taş dağıtıldı, depoda ${l.length} taş var.`, 'taskaristir');
}
function elBitir(b, k) {
  const d = b.d;
  const c = d.eller.map((e, i) => (i === k ? 0 : e.reduce((a, t) => a + nokta(t), 0)));
  d.puan = d.puan.map((p, i) => p + c[i]);
  const f = faal(d);
  b.yaz('El bitti. ' + f.map((i) => `${b.ad(i)} ${c[i]}, toplam ${d.puan[i]}`).join('. ') + '.', 'elbitti');
  const bitir = () => b.bitir(d.puan, { birim: 'ceza', guc: d.puan.map((p, i) => (d.elendi[i] ? d.elendi[i] - 1000 : 0) * 10000 - p) });
  if (b.ayar.bitis === 'tek' || (b.ayar.bitis === '5' && d.el >= 5) || (b.ayar.bitis === '13' && d.el >= 13)) return bitir();
  if (b.ayar.bitis === 'eleme') { const cik = f.filter((i) => d.puan[i] >= 100); if (f.length - cik.length <= 1) return bitir(); cik.forEach((i) => { d.elendi[i] = d.el; b.yap(i, '100 cezayı buldu ve elendi', 'ceza'); }); }
  d.el++; d.baslayan = b.sonraki(d.baslayan);
  elBaslat(b);
}
export default {
  id: 'tren', ad: 'Meksika Treni', tur: 'tas', enAz: 2, enCok: 8, sure: '25 dakika',
  ozet: 'Trenini uzat, açık trenlere atla, taşlarını bitir.',
  kurallar: [
    'Sıfırdan on ikiye 91 domino taşıyla oynanır. İlk elde ortadaki istasyon çift 12’dir, sonraki ellerde çift 11, çift 10 diye iner. Bütün trenler istasyonun sayısıyla başlar.',
    'Herkesin kendi treni ve ortak bir Meksika treni vardır. Meksika treni herkese açıktır. Kendi trenin başta yalnız sana açıktır.',
    'Sıran gelince kendi trenine, Meksika trenine ya da açık bir trene, ucuna uyan bir taş koyarsın. Uyan taşın yoksa depodan bir taş çekersin; o da uymazsa trenin herkese açılır. Kendi trenine taş koyunca yeniden kapanır.',
    'Çift koyan bir kez daha oynar. Üstü kapatılmayan çiftin kapatılması zorunludur: sonraki oyuncular, o tren kapalı bile olsa yalnız oraya oynayabilir. Birden çok açık çift varsa en son konan önce kapatılır.',
    'Taşlarını ilk bitiren eli kazanır, son taş çift olabilir. Diğerleri ellerinde kalan noktaları ceza yazar; çift sıfır 10 sayılır.',
    'En az cezası olan kazanır. Elemeli oyunda 100 cezaya ulaşan çıkar, son kalan kazanır.',
  ],
  ayarlar: [{ id: 'bitis', ad: 'Oyun uzunluğu', v: 'tek', secenekler: [['tek', 'Tek el'], ['5', '5 el'], ['13', 'Tam oyun, 13 el'], ['eleme', '100 cezada eleme']] }],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0), elendi: b.m.koltuklar.map(() => 0), baslayan: b.tam(b.n) }); elBaslat(b); },
  hamleler(d, k, b) {
    const l = [];
    for (const t of trenler(d, k, b.n)) { const u = uc(d, t); d.eller[k].forEach((x, i) => { if (x.includes(u)) l.push({ k: 'koy', i, t }); }); }
    if (!l.length) l.push(d.depo.length && !d.cekti ? { k: 'cek' } : { k: 'pas' });
    else if (d.cekti) l.push({ k: 'pas' });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    const gec = () => { d.devam = false; d.cekti = false; d.sira = sonra(b, k); };
    if (h.k === 'cek') { const t = d.depo.pop(); d.eller[k].push(t); d.cekti = true; b.yap(k, 'depodan taş çekti', 'tascek', `${adi(t)} çektin`); return; }
    if (h.k === 'pas') {
      const yeni = !d.acik[k];
      d.acik[k] = true;
      b.yap(k, yeni ? 'oynayamadı, treni herkese açıldı' : 'oynayamadı', 'pas', yeni ? 'Oynayamadın, trenin herkese açıldı' : 'Oynayamadın, trenin hâlâ açık');
      d.pas = d.depo.length ? 0 : d.pas + 1;
      if (d.pas >= faal(d).length) { b.yaz('Depo boş ve kimse oynayamıyor.', 'ceza'); return elBitir(b, -1); }
      return gec();
    }
    const [t] = d.eller[k].splice(h.i, 1), u = uc(d, h.t);
    d.tren[h.t].push(t[0] === u ? t : [t[1], t[0]]);
    d.pas = 0;
    const y = d.cift.indexOf(h.t);
    if (y >= 0) { d.cift.splice(y, 1); }
    if (h.t === k) d.acik[k] = false;
    const yer = h.t === b.n ? 'Meksika trenine' : h.t === k ? 'kendi trenine' : `${b.ad(h.t)} trenine`;
    b.yap(k, `${yer} ${adi(t)} koydu, uç ${uc(d, h.t)} oldu`, 'tas', `${yer} ${adi(t)} koydun, uç ${uc(d, h.t)}`);
    if (!d.eller[k].length) { b.yap(k, 'taşlarını bitirdi', 'tekkart'); return elBitir(b, k); }
    if (d.eller[k].length === 1) b.yap(k, 'tek taşa kaldı', 'tekkart');
    if (t[0] === t[1]) { d.cift.push(h.t); d.devam = true; d.cekti = false; b.yap(k, 'çift koydu, bir kez daha oynuyor', 'ihale', 'Çift koydun, bir kez daha oyna'); return; }
    gec();
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), kz = l.filter((h) => h.k === 'koy');
    if (!kz.length) return l[0];
    if (z === 0 && b.r() < 0.5) return b.sec(kz);
    const deg = (h) => { const t = d.eller[k][h.i], u = uc(d, h.t), y = t[0] === u ? t[1] : t[0]; const kal = d.eller[k].filter((_, i) => i !== h.i); return nokta(t) + (h.t === k ? kal.filter((x) => x.includes(y)).length * 3 + (d.acik[k] ? 8 : 0) : 6) + (t[0] === t[1] ? (kal.some((x) => x.includes(y)) ? 8 : -6) : 0); };
    return kz.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, hm = benim ? this.hamleler(d, k, b) : [];
    const son = d.cift.length ? d.cift[d.cift.length - 1] : -1;
    const satir = (t) => { const l = d.tren[t], u = uc(d, t); return { ad: t === b.n ? 'Meksika' : t === k ? 'Sen' : b.ad(t), sag: String(u), isaret: t === b.n || (t < b.n && d.acik[t]), uyari: d.cift.includes(t), e: `${trenAdi(b, t, k)}, uç ${u}, ${l.length} taş, ${t === b.n || d.acik[t] ? 'açık' : 'kapalı'}` + (d.cift.includes(t) ? ', kapatılmamış çift' : ''), ogeler: l.slice(-3).map(([x, y]) => ({ t: 'domino', a: x, b: y, yatay: true, rakam: true })), bos: `İstasyon ${d.istasyon}` }; };
    const sira = [k, b.n, ...d.puan.map((_, i) => i).filter((i) => i !== k)].filter((t) => t === b.n || !d.elendi[t]);
    return {
      durum: (son >= 0 && !d.devam ? `Çift ${uc(d, son)} kapatılmalı, ${trenAdi(b, son, k)}` : `Trenin ${uc(d, k)} ile sürüyor`) + (d.acik[k] ? ', herkese açık' : ''),
      oyuncular: d.eller.map((e, i) => (d.elendi[i] ? 'elendi' : `${e.length} taş` + (b.ayar.bitis === 'tek' ? '' : `, ${d.puan[i]} ceza`))),
      bolgeler: [
        { ad: `Trenler, istasyon ${d.istasyon}`, tur: 'siralar', satirlar: sira.map(satir) },
        { ad: 'Elin', tur: 'sira', el: true, bos: 'Elendin', ogeler: d.eller[k].map((t, i) => ({ t, i })).sort((x, y) => Math.max(...y.t) - Math.max(...x.t) || y.t[0] + y.t[1] - x.t[0] - x.t[1]).map(({ t, i }) => { const s = hm.filter((h) => h.i === i); return { id: i, e: adi(t), g: { t: 'domino', a: Math.max(...t), b: Math.min(...t), rakam: true }, pasif: benim && !s.length, h: s.length === 1 ? s[0] : undefined, secenek: s.length > 1 ? s.map((h) => ({ e: `${trenAdi(b, h.t, k)}, uç ${uc(d, h.t)}`, h })) : undefined, soru: `${adi(t)} hangi trene?` }; }) },
      ],
      eylemler: hm.filter((h) => h.k !== 'koy').map((h) => ({ e: h.k === 'cek' ? `Depodan çek, ${d.depo.length} taş var` : 'Pas geç', h, ana: h.k === 'cek' })),
      bilgi: `${d.el}. el. Depoda ${d.depo.length} taş var.`,
    };
  },
};
