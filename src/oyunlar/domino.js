const adi = ([a, b]) => `${Math.max(a, b)} ${Math.min(a, b)}`;
const puan = (e) => e.reduce((x, t) => x + t[0] + t[1], 0);
const uclar = (d) => (d.zincir.length ? [d.zincir[0][0], d.zincir[d.zincir.length - 1][1]] : null);
const esli = (b) => b.ayar.es === 'evet' && b.n === 4;
const tk = (b, k) => (esli(b) ? k % 2 : k);
const besli = (b) => b.ayar.tur === 'besli';
// Depodan çekilebilir mi: kapalı oyunda hiç çekilmez, çekmelide son iki taş kalır
const cekilir = (b) => b.ayar.tur !== 'kapali' && b.d.depo.length > (besli(b) ? 0 : 2);
const adlar = (b, t) => (esli(b) ? `${b.ad(t)} ve ${b.ad(t + 2)}` : b.ad(t));
// Beşlide açık uçların toplamı; çift taş uçtaysa iki yanı da sayılır
export const ucToplami = (z) => { if (z.length === 1) return z[0][0] + z[0][1]; const u = (t, x) => (t[0] === t[1] ? x * 2 : x); return u(z[0], z[0][0]) + u(z[z.length - 1], z[z.length - 1][1]); };
const bitir = (b) => b.bitir(b.m.koltuklar.map((_, i) => b.d.puan[tk(b, i)]), { takim: esli(b) });
function elBaslat(b, baslayan) {
  const d = b.d;
  const l = [];
  for (let i = 0; i < 7; i++) for (let j = i; j < 7; j++) l.push([i, j]);
  b.karistir(l);
  const kac = besli(b) && b.n === 4 ? 5 : 7;
  d.eller = b.m.koltuklar.map(() => l.splice(0, kac));
  d.depo = l;
  d.zincir = [];
  d.pas = 0; d.ilk = null;
  if (baslayan === undefined) {
    let en = [-1, 0];
    d.eller.forEach((e, k) => e.forEach((t) => { const g = t[0] === t[1] ? 100 + t[0] : t[0] + t[1]; if (g > en[0]) en = [g, k, t]; }));
    baslayan = en[1]; d.ilk = en[2]; // en büyük çift açar
  }
  d.sira = baslayan;
  b.yaz(`${d.el}. el. ${kac === 5 ? 'Beşer' : 'Yedişer'} taş dağıtıldı${l.length ? `, depoda ${l.length} taş var` : ''}. ${b.ad(baslayan)} başlıyor${d.ilk ? `, ${adi(d.ilk)} ile açacak` : ''}.`, 'taskaristir');
}
function elBitir(b, k) {
  const d = b.d;
  const p = d.eller.map(puan);
  const nokta = p.reduce((a, x, i) => a + (tk(b, i) === tk(b, k) ? 0 : x), 0);
  const top = besli(b) ? Math.round(nokta / 5) * 5 : nokta, t = tk(b, k);
  d.puan[t] += top;
  b.yap(k, `${top} puan aldı, toplam ${d.puan[t]} yaptı`, 'elbitti', `${top} puan aldın, toplam ${d.puan[t]}`);
  if (d.puan[t] >= +b.ayar.hedef) return bitir(b);
  d.el++;
  b.ara('el');
  elBaslat(b, k);
}
export default {
  id: 'domino', ad: 'Domino', tur: 'tas', enAz: 2, enCok: 4, sure: '10 dakika',
  ozet: 'Uçları eşleştir, taşlarını ilk sen bitir.',
  kurallar: [
    'Herkese yedi taş dağıtılır. Sıran gelince yerdeki dizinin iki ucundan birine, sayısı uyan bir taş koyarsın.',
    'İlk eli, elinde en büyük çift olan o çiftle açar. Sonraki elleri önceki eli alan açar.',
    'Uyan taşın yoksa depodan çekersin. Depodaki son iki taş çekilmez. Çekecek taş kalmadıysa sıran geçer.',
    'Taşlarını ilk bitiren, rakiplerin elinde kalan noktaların toplamını puan olarak alır. Kimse oynayamazsa elinde en az nokta olan alır; eşitse el yinelenir.',
    'Hedef puana ilk ulaşan kazanır.',
  ],
  cesitler: [
    ['Kapalı', 'Depodan hiç taş çekilmez. Uyan taşı olmayan sırasını kaybeder.'],
    ['Beşli', 'Taş koyunca iki açık ucun toplamı 5, 10, 15 ya da 20 ederse o kadar puan alırsın. Uçtaki çift taşın iki yanı da sayılır. Elin sonunda rakiplerde kalan noktalar en yakın beşe yuvarlanıp yazılır. Dört kişiye beşer taş dağıtılır, depo sonuna kadar çekilir.'],
    ['Eşli', 'Dört kişiyle karşılıklı oturanlar ortaktır; yalnız karşı takımın elinde kalan noktalar yazılır.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'cekmeli', secenekler: [['cekmeli', 'Çekmeli'], ['kapali', 'Kapalı, çekmek yok'], ['besli', 'Beşli, uçları say']] }, { id: 'es', ad: 'Dört kişiyle oynarken', v: 'hayir', secenekler: [['hayir', 'Herkes tek'], ['evet', 'Eşli']], goster: (_, n) => n === undefined || n === 4 }, { id: 'hedef', ad: 'Hedef', v: '50', secenekler: [['1', 'Tek el'], ['50', '50 puan'], ['100', '100 puan']] }],
  kur(b) { Object.assign(b.d, { el: 1, puan: Array(esli(b) ? 2 : b.n).fill(0) }); elBaslat(b); },
  hamleler(d, k, b) {
    const u = uclar(d), l = [];
    d.eller[k].forEach((t, i) => {
      if (!u) { if (!d.ilk || (t[0] === d.ilk[0] && t[1] === d.ilk[1])) l.push({ k: 'koy', i, y: 1 }); }
      else {
        if (t.includes(u[0])) l.push({ k: 'koy', i, y: 0 });
        if (t.includes(u[1]) && !(u[0] === u[1])) l.push({ k: 'koy', i, y: 1 });
      }
    });
    if (!l.length) l.push(cekilir(b) ? { k: 'cek' } : { k: 'pas' });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'cek') { const t = d.depo.pop(); d.eller[k].push(t); b.yap(k, 'depodan taş çekti', 'tascek', `${adi(t)} çektin`); return; }
    if (h.k === 'pas') {
      b.yap(k, 'oynayacak taş bulamadı', 'pas');
      if (++d.pas >= b.n) {
        const p = d.eller.map(puan);
        const en = Math.min(...p);
        b.yaz('Oyun kilitlendi, elinde en az nokta olan kazanıyor.', 'ceza');
        if (p.filter((x) => x === en).length > 1) { b.yaz('En az nokta eşit çıktı, bu eli kimse almadı.'); d.el++; b.ara('el'); return elBaslat(b); }
        return elBitir(b, p.indexOf(en));
      }
      d.sira = b.sonraki(k);
      return;
    }
    d.pas = 0;
    const [t] = d.eller[k].splice(h.i, 1);
    const u = uclar(d);
    if (!u) d.zincir.push([...t]);
    else if (h.y === 0) d.zincir.unshift(t[1] === u[0] ? [...t] : [t[1], t[0]]);
    else d.zincir.push(t[0] === u[1] ? [...t] : [t[1], t[0]]);
    const v = uclar(d);
    b.yap(k, `${adi(t)} koydu; uçlar ${v[0]} ve ${v[1]} oldu`, 'tas', `${adi(t)} koydun; uçlar ${v[0]} ve ${v[1]}`);
    if (besli(b)) { const u5 = ucToplami(d.zincir); if (u5 && u5 % 5 === 0) { d.puan[tk(b, k)] += u5; b.yap(k, `uçlardan ${u5} puan aldı, toplam ${d.puan[tk(b, k)]} yaptı`, 'topla', `Uçlardan ${u5} puan aldın, toplam ${d.puan[tk(b, k)]}`); if (d.puan[tk(b, k)] >= +b.ayar.hedef && +b.ayar.hedef > 1) return bitir(b); } }
    if (!d.eller[k].length) { b.yap(k, 'taşlarını bitirdi', 'tekkart'); return elBitir(b, k); }
    if (d.eller[k].length === 1) b.yap(k, 'tek taşa kaldı', 'tekkart');
    d.sira = b.sonraki(k);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b);
    if (l[0].k !== 'koy' || (z === 0 && b.r() < 0.5)) return b.sec(l);
    const deg = (h) => {
      const t = d.eller[k][h.i];
      const u = uclar(d);
      const yeni = u ? (h.y === 0 ? (t[1] === u[0] ? t[0] : t[1]) : t[0] === u[1] ? t[1] : t[0]) : t[0];
      if (besli(b) && z > 0) { const c = !u ? [t] : h.y === 0 ? [t[1] === u[0] ? t : [t[1], t[0]], ...d.zincir] : [...d.zincir, t[0] === u[1] ? t : [t[1], t[0]]], q = ucToplami(c); if (q && q % 5 === 0) return 100 + q; }
      return t[0] + t[1] + (t[0] === t[1] ? 4 : 0) + d.eller[k].filter((x, i) => i !== h.i && x.includes(yeni)).length * (z > 1 ? 3 : 1.5);
    };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, u = uclar(d), benim = d.sira === k;
    const l = benim ? this.hamleler(d, k, b) : [];
    return {
      durum: u ? `Uçlar ${u[0]} ve ${u[1]}` : d.ilk ? `Yer boş, ${adi(d.ilk)} ile açılacak` : 'Yer boş, istediğin taşla başla',
      kisa: !u ? undefined : l[0] && l[0].k !== 'koy' ? 'Oynayacak taşın yok' : '',
      oyuncular: d.eller.map((e, i) => `${e.length} taş, ${d.puan[tk(b, i)]} puan`),
      bolgeler: [
        { ad: 'Yerdeki dizi', tur: 'zincir', masa: true, bos: 'Yer boş', taslar: d.zincir, e: d.zincir.map((t) => t.join(' ')).join(', ') },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: d.eller[k].map((t, i) => {
          const h = l.filter((x) => x.i === i);
          return { id: i, e: adi(t), g: { t: 'domino', a: Math.max(...t), b: Math.min(...t) }, h: h.length === 1 ? h[0] : undefined, secenek: h.length > 1 ? h.map((x) => ({ e: x.y === 0 ? `Baştaki ${u[0]} yanına` : `Sondaki ${u[1]} yanına`, h: x })) : undefined, soru: 'Hangi uca?', pasif: benim && !h.length };
        }) },
      ],
      eylemler: l[0] && l[0].k !== 'koy' ? [{ e: l[0].k === 'cek' ? `Depodan çek, ${d.depo.length} taş var` : 'Pas geç', h: l[0], ana: true }] : [],
      bilgi: `Depoda ${d.depo.length} taş var.`,
    };
  },
};
