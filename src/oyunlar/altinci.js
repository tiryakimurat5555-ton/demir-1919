export const bas = (c) => (c === 55 ? 7 : c % 11 === 0 ? 5 : c % 10 === 0 ? 3 : c % 5 === 0 ? 2 : 1);
const topla = (l) => l.reduce((a, c) => a + bas(c), 0);
const faal = (d) => d.puan.map((_, i) => i).filter((i) => !d.elendi[i]);
function elBaslat(b) {
  const d = b.d, f = faal(d);
  const n = b.ayar.deste === 'az' ? f.length * 10 + 4 : 104;
  const ds = b.karistir(Array.from({ length: n }, (_, i) => i + 1));
  d.eller = d.puan.map((_, i) => (d.elendi[i] ? [] : ds.splice(0, 10).sort((x, y) => x - y)));
  d.siralar = ds.splice(0, 4).sort((x, y) => x - y).map((c) => [c]);
  d.secim = d.puan.map(() => 0); d.asama = 'sec'; d.elCeza = d.puan.map(() => 0);
  d.sira = f[0];
  b.yaz(`${d.el}. el. Onar kart dağıtıldı. Sıraların başında ${d.siralar.map((s) => s[0]).join(', ')} var.`, 'karistir');
}
function al(b, k, i, c) {
  const d = b.d, p = topla(d.siralar[i]);
  d.elCeza[k] += p;
  d.siralar[i] = [c];
  b.yap(k, `${i + 1}. sırayı aldı, ${p} ceza`, 'ceza', `${i + 1}. sırayı aldın, ${p} ceza`);
}
function yerlestir(b) {
  const d = b.d;
  while (d.kuyruk.length) {
    const { k, c } = d.kuyruk[0];
    const u = d.siralar.map((s) => s[s.length - 1]);
    const uy = u.map((x, i) => [x, i]).filter(([x]) => x < c).sort((x, y) => y[0] - x[0])[0];
    if (!uy) { d.asama = 'sira'; d.sira = k; b.ozel(k, `${c} hiçbir sıraya sığmıyor, almak istediğin sırayı seç.`); return; }
    const i = uy[1];
    if (d.siralar[i].length === 5) al(b, k, i, c); else { d.siralar[i].push(c); b.yap(k, `${c} kartını ${i + 1}. sıraya koydu`, 'kart'); }
    d.kuyruk.shift();
  }
  d.secim = d.puan.map(() => 0); d.asama = 'sec';
  const f = faal(d);
  d.sira = f[0];
  if (d.eller[f[0]].length) return;
  d.puan = d.puan.map((p, i) => p + d.elCeza[i]);
  b.yaz('El bitti. ' + f.map((i) => `${b.ad(i)} ${d.elCeza[i]} ceza, toplam ${d.puan[i]}`).join('. ') + '.', 'elbitti');
  const s = +b.ayar.sinir;
  const cik = f.filter((i) => d.puan[i] >= s);
  const bitir = () => b.bitir(d.puan, { birim: 'ceza', guc: d.puan.map((p, i) => (d.elendi[i] ? d.elendi[i] - 1000 : 0) * 1000 - p) });
  if (b.ayar.bitis === 'ilk' ? cik.length : cik.length >= f.length - 1 && cik.length) return bitir();
  cik.forEach((i) => { d.elendi[i] = d.el; b.yap(i, 'sınırı geçti ve elendi', 'ceza'); });
  d.el++;
  elBaslat(b);
}
export default {
  id: 'altinci', ad: 'Altıncı Alır', tur: 'kart', enAz: 2, enCok: 8, sure: '15 dakika',
  ozet: 'Kartını gizlice seç, sıranın altıncısı olma.',
  kurallar: [
    '1’den 104’e numaralı kartlarla oynanır. Herkese on kart dağıtılır, yere dört sıranın ilk kartları açılır.',
    'Herkes gizlice bir kart seçer, sonra kartlar birlikte açılır ve küçükten büyüğe yerleştirilir.',
    'Bir kart, kendinden küçük olan ve ona en yakın son karta sahip sıraya konur. Bir sırada en çok beş kart olur; altıncı kartı koyan önceki beşini ceza olarak alır, kartı yeni sırayı başlatır.',
    'Kartın bütün sıraların sonundan küçükse istediğin bir sırayı ceza olarak alırsın ve kartın o sırayı başlatır.',
    'Ceza değerleri: 5’le bitenler 2, 10’un katları 3, 11’in katları 5, 55 yedi, diğerleri 1.',
    'Sınıra ulaşan elenir ve son kalan kazanır. İstersen biri sınıra ulaşınca oyun biter ve en az cezası olan kazanır.',
  ],
  ayarlar: [
    { id: 'sinir', ad: 'Ceza sınırı', v: '66', secenekler: [['33', '33'], ['66', '66'], ['100', '100']] },
    { id: 'bitis', ad: 'Bitiş', v: 'ilk', secenekler: [['ilk', 'İlk ulaşanda biter'], ['eleme', 'Son kalana kadar']] },
    { id: 'deste', ad: 'Deste', v: 'tam', secenekler: [['tam', '104 kart'], ['az', 'Yalnız gereken kartlar']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0), elendi: b.m.koltuklar.map(() => 0) }); elBaslat(b); },
  hamleler: (d, k) => (d.asama === 'sira' ? [0, 1, 2, 3].map((i) => ({ k: 'al', i })) : d.eller[k].map((c) => ({ k: 'sec', c }))),
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'al') { const { c } = d.kuyruk.shift(); al(b, k, h.i, c); return yerlestir(b); }
    d.eller[k].splice(d.eller[k].indexOf(h.c), 1);
    d.secim[k] = h.c;
    b.yap(k, 'kartını seçti', 'kart', `${h.c} seçtin`);
    const f = faal(d), x = f[f.indexOf(k) + 1];
    if (x !== undefined) { d.sira = x; return; }
    d.kuyruk = f.map((i) => ({ k: i, c: d.secim[i] })).sort((a, c) => a.c - c.c);
    b.yaz('Kartlar açıldı: ' + d.kuyruk.map((q) => `${b.ad(q.k)} ${q.c}`).join(', ') + '.', 'dagit');
    yerlestir(b);
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.asama === 'sira') { const t = d.siralar.map(topla); return { k: 'al', i: t.indexOf(Math.min(...t)) }; }
    const el = d.eller[k];
    if (z === 0 && b.r() < 0.5) return { k: 'sec', c: b.sec(el) };
    const enAz = Math.min(...d.siralar.map(topla)), n = faal(d).length;
    const deg = (c) => {
      const u = d.siralar.map((s, i) => [s[s.length - 1], i]).filter(([x]) => x < c).sort((x, y) => y[0] - x[0])[0];
      if (!u) return enAz * 1.1 + 1;
      const s = d.siralar[u[1]], bosluk = 5 - s.length, fark = c - u[0] - 1;
      const araya = Math.min(n - 1, (fark / 104) * 10 * (n - 1) * (z > 1 ? 1 : 0.7));
      return bosluk <= 0 ? topla(s) + 2 : araya >= bosluk ? (topla(s) + 3) * Math.min(1, (araya - bosluk + 1) / 2) : (araya / bosluk) * 1.5;
    };
    return { k: 'sec', c: [...el].sort((x, y) => deg(x) - deg(y) || y - x)[0] };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, sr = benim && d.asama === 'sira';
    return {
      durum: sr ? `${d.kuyruk[0].c} sığmıyor, bir sıra al` : d.asama === 'sira' ? `${b.ad(d.sira)} sıra seçiyor` : benim ? 'Bir kart seç' : 'Kartlar seçiliyor',
      oyuncular: d.puan.map((p, i) => (d.elendi[i] ? 'elendi' : `${p + d.elCeza[i]} ceza` + (d.secim[i] && d.asama === 'sec' ? ', seçti' : ''))),
      bolgeler: [
        { ad: 'Sıralar', tur: 'siralar', satirlar: d.siralar.map((s, i) => ({ e: `${i + 1}. sıra: ${s.join(', ')}. ${s.length} kart, ${topla(s)} ceza`, ad: String(i + 1), sag: `${topla(s)}`, ogeler: s.map((c) => ({ t: 'sayi', d: c, c: bas(c) })), h: sr ? { k: 'al', i } : undefined })) },
        { ad: 'Elin', tur: 'sira', el: true, bos: 'Elendin', ogeler: d.eller[k].map((c) => ({ id: c, e: `${c}` + (bas(c) > 1 ? `, ${bas(c)} ceza` : ''), g: { t: 'sayi', d: c, c: bas(c) }, h: benim && d.asama === 'sec' ? { k: 'sec', c } : undefined })) },
      ],
      bilgi: `${d.el}. el. Sınır ${b.ayar.sinir} ceza.`,
    };
  },
};
