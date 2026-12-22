export const kapatmalar = (acik, t) => { const l = []; const ara = (i, k, s) => { if (!k) { l.push(s); return; } if (i >= acik.length || acik[i] > k) return; ara(i + 1, k - acik[i], [...s, acik[i]]); ara(i + 1, k, s); }; ara(0, t, []); return l; };
const HEPSI = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export default {
  id: 'kutu', ad: 'Kutuları Kapat', tur: 'zar', enAz: 1, enCok: 6, sure: '10 dakika',
  ozet: 'Zar toplamı kadar kutu kapat, kapatamayınca sıra geçer.',
  kurallar: [
    'Birden dokuza numaralı dokuz kutu açık başlar. İki zar atarsın ve toplamı kadar eden bir ya da birkaç açık kutuyu kapatırsın.',
    'Kapatabildiğin sürece atmaya devam edersin. Toplamı açık kutularla yapamazsan sıran biter.',
    'Kapattığın her kutu numarası kadar puandır; hepsi 45 eder. Dokuzunu da kapatırsan hepsi yeniden açılır ve devam edersin.',
    'Hedefe ulaşan olunca diğerlerine birer tur daha verilir, en yüksek puan kazanır.',
  ],
  ayarlar: [{ id: 'hedef', ad: 'Hedef', v: '250', secenekler: [['100', '100 puan'], ['250', '250 puan'], ['500', '500 puan']] }],
  kur(b) { Object.assign(b.d, { puan: b.m.koltuklar.map(() => 0), acik: [...HEPSI], zar: null, tur: 0, son: -1, sira: b.tam(b.n) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'zar'); },
  hamleler: (d) => (d.zar ? kapatmalar(d.acik, d.zar[0] + d.zar[1]).map((l) => ({ k: 'kapat', l })) : [{ k: 'at' }]),
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'at') {
      d.zar = [b.tam(6) + 1, b.tam(6) + 1];
      const t = d.zar[0] + d.zar[1];
      b.yap(k, `${d.zar[0]} ${d.zar[1]} attı, toplam ${t} yaptı`, 'zar', `${d.zar[0]} ${d.zar[1]} attın, toplam ${t}`);
      if (kapatmalar(d.acik, t).length) return;
      d.puan[k] += d.tur;
      b.yap(k, `${t} için kutu bulamadı, ${d.tur} puan aldı, toplam ${d.puan[k]} yaptı`, 'elbitti', `${t} için kutu yok. ${d.tur} puan aldın, toplam ${d.puan[k]}`);
      if (d.puan[k] >= +b.ayar.hedef && d.son < 0) { d.son = k; if (b.n > 1) b.yaz('Hedefe ulaşıldı, diğerlerinin son turu.', 'ihale'); }
      Object.assign(d, { acik: [...HEPSI], zar: null, tur: 0, sira: b.sonraki(k) });
      if (d.sira === d.son) b.bitir(d.puan);
      return;
    }
    d.acik = d.acik.filter((x) => !h.l.includes(x));
    const t = d.zar[0] + d.zar[1];
    d.tur += t; d.zar = null;
    b.yap(k, `${h.l.join(', ')} kapattı, bu tur ${d.tur} puan yaptı`, 'tas', `${h.l.join(', ')} kapattın, bu tur ${d.tur} puan`);
    if (!d.acik.length) { d.acik = [...HEPSI]; b.yap(k, 'bütün kutuları kapattı, kutular yeniden açıldı', 'pisti', 'Bütün kutuları kapattın, kutular yeniden açıldı'); }
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d);
    if (!d.zar || (z === 0 && b.r() < 0.5)) return b.sec(l);
    // Kalan kutularla kaç zar toplamı karşılanabilir
    const YOL = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
    const deg = (h) => { const a = d.acik.filter((x) => !h.l.includes(x)); if (!a.length) return 99; let p = 0; for (let t = 2; t <= 12; t++) if (kapatmalar(a, t).length) p += YOL[t]; return p - h.l.length * 0.1; };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    return {
      durum: (d.zar ? `Zarlar ${d.zar.join(' ve ')}, toplam ${d.zar[0] + d.zar[1]}. ` : '') + `Açık kutular ${d.acik.join(', ')}`,
      oyuncular: d.puan.map((p, i) => `${p} puan` + (i === d.sira && d.tur ? `, bu tur ${d.tur}` : '')),
      bolgeler: [
        { ad: 'Zarlar', tur: 'sira', masa: true, gizleBos: true, ogeler: (d.zar || []).map((x, i) => ({ id: i, e: String(x), g: { t: 'zar', d: x } })) },
        { ad: 'Kutular', tur: 'sira', el: true, kolon: 5, tekOge: `Açık kutular ${d.acik.join(', ')}`, ogeler: HEPSI.map((x) => ({ id: x, e: d.acik.includes(x) ? `${x} açık` : `${x} kapalı`, g: { t: 'kutu', d: x, k: !d.acik.includes(x) } })) },
      ],
      eylemler: !benim ? [] : d.zar ? this.hamleler(d).map((h) => ({ e: `${h.l.join(', ')} kapat`, h })) : [{ e: 'Zar at', h: { k: 'at' }, ana: true }],
      bilgi: `Hedef ${b.ayar.hedef}.`,
    };
  },
};
