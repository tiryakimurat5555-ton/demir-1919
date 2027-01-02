import { SORULAR } from '../veri/sorular';

// Türkçe soru bankası (Murat, 2 Ocak 2027) yalnız sunucudadır: sunucu/sorularTr.js, worker.js `bankaKoy` ile tanıtır. Masadaki herkes uygulamayı Türkçe kullanıyorsa (m.turkce) sorulur, başka dillere çevrilmemiştir.
// Süren oyun soruyu numarasıyla tutar: 0…9999 her dildeki sorular, 10000'den sonrası banka
let BANKA = []; const BN = 10000;
export const bankaKoy = (l) => { BANKA = l; };
export const soruNo = (s) => (s < BN ? SORULAR[s] : BANKA[s - BN]);
// Karışıkta konular sırayla gelir, yoksa soruların yarısına yakını en kalabalık konudan (Genel kültür) olurdu
function sirala(b, l) { const K = new Map(); b.karistir(l).forEach((i) => { const k = soruNo(i)[0]; if (!K.has(k)) K.set(k, []); K.get(k).push(i); }); const y = []; while (y.length < l.length) for (const k of b.karistir([...K.keys()])) { const q = K.get(k); if (q.length) y.push(q.pop()); } return y; }
const HARF = ['A', 'B', 'C', 'D'];
function yeni(b) {
  const d = b.d;
  const s = d.liste[d.no];
  const x = soruNo(s);
  d.sik = b.karistir([2, 3, 4, 5]);
  d.cevap = b.m.koltuklar.map(() => -1);
  d.sira = d.no % b.n;
  b.yaz(`${d.no + 1}. soru, ${x[0]}. ${x[1]}`, 'zil');
}
export default {
  id: 'bilgi', ad: 'Bilgi Yarışması', tur: 'zeka', ipucuYok: true, enAz: 2, enCok: 8, sure: '10 dakika',
  ozet: 'Soruyu dinle, doğru şıkkı seç.',
  kurallar: [
    'Herkes aynı soruyu sırayla yanıtlar. Verilen yanıtlar herkes bitirene kadar gizli kalır.',
    'Doğru yanıt 10 puandır. Art arda bildiğin her soru için 2 puan daha eklenir; bu ek en çok 10 olur.',
    'Sorular bitince en yüksek puan kazanır.',
  ],
  cesitler: [['Yanlışta puan düşer', 'Yanlış yanıt 5 puan götürür, puan sıfırın altına inmez. Bilmiyorsan Pas diyebilirsin; pas puan götürmez ama art arda bilme ekini sıfırlar.']],
  ayarlar: [
    { id: 'yanlis', ad: 'Yanlış yanıt', v: 'yok', secenekler: [['yok', 'Puan götürmez'], ['eksi', '5 puan götürür']] },
    { id: 'soru', ad: 'Soru sayısı', v: '10', secenekler: [['5', '5 soru'], ['10', '10 soru'], ['20', '20 soru']] },
    { id: 'konu', ad: 'Konu', v: 'hepsi', secenekler: [['hepsi', 'Karışık'], ['Coğrafya', 'Coğrafya'], ['Tarih', 'Tarih'], ['Bilim', 'Bilim'], ['Sanat', 'Sanat'], ['Spor', 'Spor'], ['Genel kültür', 'Genel kültür'], ['Erişilebilirlik', 'Erişilebilirlik']] },
    { id: 'zorluk', ad: 'Soruların zorluğu', v: 'hepsi', goster: (a, n, dil) => dil === 'tr', secenekler: [['hepsi', 'Karışık'], ['0', 'Kolay'], ['1', 'Orta'], ['2', 'Zor']] },
  ],
  kur(b) {
    const banka = b.m.turkce && BANKA.length, z = banka && b.ayar.zorluk && b.ayar.zorluk !== 'hepsi' ? +b.ayar.zorluk : null; // zorluğu yazılı olanlar yalnız bankadakiler
    const h = [...(z === null ? SORULAR.map((_, i) => i) : []), ...(banka ? BANKA.map((_, i) => BN + i).filter((i) => z === null || soruNo(i)[6] === z) : [])].filter((i) => b.ayar.konu === 'hepsi' || soruNo(i)[0] === b.ayar.konu);
    // Aynı masada sorulmuş soru, konunun soruları tükenene dek yeniden gelmez
    const eski = new Set(b.m.sorulan || []), taze = sirala(b, h.filter((i) => !eski.has(i))), n = Math.min(+b.ayar.soru, h.length), liste = [...taze, ...sirala(b, h.filter((i) => eski.has(i)))].slice(0, n);
    b.m.sorulan = taze.length < n ? [...(b.m.sorulan || []).filter((i) => !h.includes(i)), ...liste] : [...eski, ...liste];
    Object.assign(b.d, { liste, no: 0, puan: b.m.koltuklar.map(() => 0), seri: b.m.koltuklar.map(() => 0), dogru: b.m.koltuklar.map(() => 0) });
    yeni(b);
  },
  hamleler: (d, k, b) => [0, 1, 2, 3, ...(b.ayar.yanlis === 'eksi' ? [4] : [])].map((i) => ({ k: 'cevap', i })), // 4: pas
  oyna(b, k, h) {
    const d = b.d, x = soruNo(d.liste[d.no]);
    d.cevap[k] = h.i;
    if (b.n > 1) b.yap(k, 'yanıtını verdi', 'tas', h.i === 4 ? 'Pas dedin' : `${HARF[h.i]}, ${x[d.sik[h.i]]} dedin`, 'diger');
    if (d.cevap.some((c) => c < 0)) { d.sira = b.sonraki(k); return; }
    b.yaz(`Doğru yanıt ${HARF[d.sik.indexOf(2)]}, ${x[2]}.`);
    d.cevap.forEach((c, i) => {
      if (d.sik[c] === 2) { const p = 10 + Math.min(10, d.seri[i] * 2); d.seri[i]++; d.dogru[i]++; d.puan[i] += p; b.yap(i, `bildi, ${p} puan aldı`, 'topla'); } else { d.seri[i] = 0; const e = b.ayar.yanlis === 'eksi' && c !== 4 ? Math.min(5, d.puan[i]) : 0; d.puan[i] -= e; b.yap(i, c === 4 ? 'pas demişti' : e ? `bilemedi, ${e} puan kaybetti` : 'bilemedi', 'ceza', c === 4 ? 'Pas demiştin' : undefined); }
    });
    d.not = x[7] || ''; d.no++;
    if (d.no >= d.liste.length) return b.bitir(d.puan);
    yeni(b);
  },
  bot(b, k, z) { const d = b.d; return { k: 'cevap', i: b.r() < [0.35, 0.55, 0.78][z] ? d.sik.indexOf(2) : b.ayar.yanlis === 'eksi' && b.r() < 0.5 ? 4 : b.tam(4) }; },
  gorunum(b, k) {
    const d = b.d, x = soruNo(d.liste[Math.min(d.no, d.liste.length - 1)]), benim = d.sira === k;
    return {
      durum: `${x[0]}, ${Math.min(d.no + 1, d.liste.length)}. soru, toplam ${d.liste.length}`,
      kisa: '', basa: d.no,
      okumalar: d.not ? [['Önceki sorunun açıklaması', d.not]] : undefined, masaOku: true,
      oyuncular: d.puan.map((p, i) => `${p} puan, ${d.dogru[i]} doğru` + (d.cevap[i] >= 0 ? ', yanıtladı' : '')),
      bolgeler: [
        { ad: x[0], tur: 'soru', masa: true, adsiz: true, e: x[1] },
        { ad: 'Şıklar', tur: 'liste', adsiz: true, sik: true, ogeler: d.sik.map((s, i) => ({ id: i, e: `${HARF[i]}. ${x[s]}`, h: benim ? { k: 'cevap', i } : undefined, dolu: d.cevap[k] === i, deger: d.cevap[k] === i ? 'yanıtın' : '' })) },
      ],
      eylemler: benim && b.ayar.yanlis === 'eksi' ? [{ e: 'Pas', h: { k: 'cevap', i: 4 } }] : [],
    };
  },
};
