// Hafıza: kapalı kartlardan eşleri bulma oyunu.
export const RESIM = ['Çay', 'Lale', 'Kedi', 'Balık', 'Nota', 'Ay', 'Anahtar', 'Kuş', 'Nar', 'Yelkenli', 'Dağ', 'Yıldız']; // gorsel.js KisiSimge sırası
const kapat = (d) => { d.acik = []; };
export default {
  id: 'hafiza', ad: 'Hafıza', tur: 'zeka', enAz: 2, enCok: 4, sure: '5 dakika', ipucuYok: true,
  ozet: 'Kapalı kartları aç, eşlerini aklında tut.',
  kurallar: [
    'Masada numaralı kapalı kartlar vardır. Her resimden iki tane bulunur.',
    'Sıran gelince iki kart açarsın. Eşse kartlar senin olur ve yeniden oynarsın; değilse kapanır, sıra geçer.',
    'Rakiplerin açtığı kartları da dinle, yerlerini aklında tut.',
    'Kartlar bitince en çok eş bulan kazanır.',
  ],
  cesitler: [['Eş bulunca sıra geçer', 'Küçüklerle oynarken kullanılır: eş bulan kartları alır ama yeniden oynamaz, herkes sırayla dener.']],
  ayarlar: [{ id: 'tekrar', ad: 'Eş bulan', v: 'evet', secenekler: [['evet', 'Yeniden oynar'], ['hayir', 'Sırayı verir']] }, { id: 'kart', ad: 'Kart sayısı', v: '16', secenekler: [['12', '12 kart'], ['16', '16 kart'], ['24', '24 kart']] }],
  kur(b) {
    const n = +b.ayar.kart / 2, r = b.karistir(RESIM.map((_, i) => i)).slice(0, n);
    Object.assign(b.d, { kart: b.karistir([...r, ...r]), kim: Array(n * 2).fill(-1), acik: [], gorulen: [], puan: b.m.koltuklar.map(() => 0), sira: b.tam(b.n) });
    b.yaz(`${n * 2} kart kapalı dizildi. ${b.ad(b.d.sira)} başlıyor.`, 'karistir');
  },
  hamleler: (d) => d.kart.map((_, i) => i).filter((i) => d.kim[i] < 0 && !(d.acik.length === 1 && d.acik[0] === i)).map((i) => ({ k: 'ac', i })),
  oyna(b, k, h) {
    const d = b.d;
    if (d.acik.length === 2) kapat(d);
    d.acik.push(h.i);
    if (!d.gorulen.includes(h.i)) d.gorulen.push(h.i);
    b.yap(k, `${h.i + 1}. kartı açtı, ${RESIM[d.kart[h.i]]}`, 'kart', `${h.i + 1}. kart ${RESIM[d.kart[h.i]]}`);
    if (d.acik.length < 2) return;
    const [x, y] = d.acik;
    if (d.kart[x] === d.kart[y]) {
      d.kim[x] = d.kim[y] = k; d.puan[k]++; kapat(d);
      b.yap(k, `eşini buldu, ${d.puan[k]} eşi oldu`, 'pisti', `Eşini buldun, ${d.puan[k]} eşin oldu`);
      if (d.kim.every((q) => q >= 0)) b.bitir(d.puan, { birim: 'eş' }); else if (b.ayar.tekrar === 'hayir') d.sira = b.sonraki(k);
    } else { b.yaz('Eş değil.', 'iska'); d.sira = b.sonraki(k); }
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d).map((h) => h.i), akil = d.gorulen.filter((i) => d.kim[i] < 0 && b.r() < [0.35, 0.65, 0.92][z]);
    const ilk = d.acik.length === 1 ? d.acik[0] : -1;
    if (ilk >= 0) { const es = akil.find((i) => i !== ilk && d.kart[i] === d.kart[ilk]); if (es !== undefined) return { k: 'ac', i: es }; } else {
      const cift = akil.find((i) => akil.some((j) => j !== i && d.kart[j] === d.kart[i])); if (cift !== undefined) return { k: 'ac', i: cift };
    }
    const yeni = l.filter((i) => !d.gorulen.includes(i));
    return { k: 'ac', i: b.sec(yeni.length ? yeni : l) };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    return {
      kisa: '',
      durum: d.acik.length === 1 ? `${d.acik[0] + 1}. kart ${RESIM[d.kart[d.acik[0]]]}, eşini bul` : `Kapalı ${d.kim.filter((x) => x < 0).length} kart var`,
      oyuncular: d.puan.map((p) => `${p} eş`),
      bolgeler: [{ ad: 'Kartlar', tur: 'sira', kolon: d.kart.length > 16 ? 6 : 4, ogeler: d.kart.map((r, i) => {
        const bul = d.kim[i] >= 0, ac = d.acik.includes(i);
        return { id: i, e: `${i + 1}. kart, ${bul ? `${RESIM[r]}, ${d.kim[i] === k ? 'senin' : b.ad(d.kim[i]) + ' buldu'}` : ac ? RESIM[r] : 'kapalı'}`, pasif: bul, sade: true, g: bul || ac ? { t: 'resim', n: r } : { t: 'numara', d: i + 1 }, h: benim && !bul && !(ac && d.acik.length === 1) ? { k: 'ac', i } : undefined };
      }) }],
    };
  },
};
