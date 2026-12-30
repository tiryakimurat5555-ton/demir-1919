// Küre Avcısı: gerçek zamanlı, sesle nişan alınan küre patlatma. Tek kişi sonsuz skor ya da iki kişi birbirinin tavanına sıra yollar. Motor kuresim.js, veriler kureveri.js, şartname belgeler/KURE-AVCISI*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Nişanı uygulama kendisi hesaplar (aynı motor), sunucuya yalnız atış ve son açı gider; süre dolunca küre o açıyla atılır.
// Benim eklerim: tek kişilik masa (enAz 1); yarışta ve son kademede on atışta bir tavan iner; zorluk ayarı yok, botun gücü rastgele ve gizli (9.0 kuralı); anlatım ayrıntısı ayarı yok.
import { GUC, OZEL, YARATIK } from './kureveri';
import { at, botSec, enAlt, saldiri, sik, sureTam, tahtaKur } from './kuresim';

const OLCU = { dar: [9, 10], genis: [11, 12] };
const ozet = (T) => `${T.puan} puan, ${T.kad}. kademe`;
function bitir(b) {
  const d = b.d, n = b.n; d.asama = 'bitti'; const kz = n === 1 ? 0 : !d.T[0].bitti ? 0 : !d.T[1].bitti ? 1 : d.T[0].puan >= d.T[1].puan ? 0 : 1;
  if (n === 1) b.yaz(`Tavan sınıra indi. ${ozet(d.T[0])}, ${d.T[0].atis} atış.`, 'zo20');
  else b.yaz(`${b.ad(1 - kz)} oyuncusunun tavanı çöktü. ${ozet(d.T[kz])}.`, 'zo20', { [kz]: `Rakibinin tavanı çöktü. ${ozet(d.T[kz])}.`, [1 - kz]: `Tavanın çöktü. ${ozet(d.T[1 - kz])}.` });
  b.bitir(d.T.map((T) => T.puan), { birim: 'puan', ...(n > 1 ? { guc: d.T.map((_, i) => (i === kz ? 1 : 0)) } : {}) });
}
function atis(d, k, [a, i], ol) {
  const T = d.T[k], o = at(T, a, i), yaz = (kod, kime, p) => ol.push({ no: ++d.no, kod, kime, ...(p ? { p } : {}) }); T.sec = 0; yaz('atis', k, o); if (d.T.length < 2) return; const R = d.T[1 - k]; yaz('rakip', 1 - k, { kopan: o.kopan });
  if (o.kopan >= 7 && !R.bitti) { yaz('yolladi', k); yaz('geldi', 1 - k, { L: saldiri(R) }); }
}
export default {
  id: 'kure', ad: 'Küre Avcısı', surum: 27, tur: 'zar', ipucuYok: true, enAz: 1, enCok: 2, kisi: 1, sure: '10 dakika', canliAra: 200,
  ozet: 'Sesle nişan alıp aynı renk küreleri patlat. Tek başına puan için, iki kişi birbirinin tavanını indirmek için oynar.',
  kurallar: [
    'Tavandan küreler sarkar, sen altta ortadan küre atarsın. Üç ya da daha çok aynı renk yan yana gelince patlar. Tavanla bağı kopan her şey düşer.',
    'On üç açı vardır, 60 derece soldan 60 derece sağa. Açıyı değiştirdikçe nereye çarpacağın okunur ve ses o yandan gelir. Küre yan duvardan sekebilir, böylece üst sıralara ulaşırsın.',
    'Patlayan küre 10, düşen küre 25 puan verir. Düşen yaratık kendi puanının iki katını verir. Arka arkaya ikinci isabette puan 1,5 kat, üçüncüden sonra 2 kat olur.',
    'Eşleşmeyen her atış ıskadır. Iska sınırı dolunca tavan bir sıra iner. Bir atışta 6 küre koparırsan ıska sayın sıfırlanır, 10 küre koparırsan tavan bir sıra yukarı çıkar.',
    'Her atışın süresi vardır. Süre dolarsa küre durduğun açıyla atılır. Küreler alttaki sınırı geçerse oyun biter.',
    'Dört kademe vardır: 2000, 5000 ve 9000 puanda daha güçlü yaratıklar gelir. Son kademede on atışta bir tavan kendiliğinden iner.',
    'Üst üste üç isabette ve yeni kademede özel küre kazanırsın. En çok iki tanesi elinde durur. Küre değiştir düğmesi elindeki kürelerin hepsini dolaşır.',
    'İki kişi oynarken bir atışta 7 küre koparan, rakibinin tavanını bir sıra indirir. On atışta bir ikinizin de tavanı iner. Tavanı önce çöken kaybeder.',
  ],
  cesitler: [
    ['Özel küreler', `${Object.values(OZEL).map((x) => x.join(': ')).join('. ')}.`], ['Güçlendirmeler', `${Object.values(GUC).map((x) => x.join(': ')).join('. ')}.`],
    ...[1, 2, 3, 4].map((k) => [`${k}. kademenin yaratıkları`, `${YARATIK.slice((k - 1) * 15 + 1, k * 15 + 1).map((y) => `${y[0]}, ${y[1]} puan: ${y[4]}`).join('. ')}.`]),
  ],
  ayarlar: [
    { id: 'olcu', ad: 'Tahta', v: 'dar', secenekler: [['dar', '9 sütun'], ['genis', '11 sütun']] },
    { id: 'sure', ad: 'Atış süresi', v: '15', secenekler: [['10', '10 saniye'], ['12', '12 saniye'], ['15', '15 saniye'], ['0', 'Sınırsız']] },
    { id: 'iska', ad: 'Iska sınırı', v: '4', secenekler: [['3', '3'], ['4', '4'], ['5', '5']] },
    { id: 'renk', ad: 'Renk sayısı', v: '5', secenekler: [['5', '5'], ['6', '6']] },
  ],
  kur(b) {
    const y = b.ayar, [gen, derin] = OLCU[y.olcu] || OLCU.dar; Object.assign(b.d, { sira: -1, asama: 'oyun', dur: 4, no: 0, bekleyen: [] });
    b.d.T = Array.from({ length: b.n }, () => tahtaKur({ tohum: Math.floor(b.r() * 4294967296), gen, derin, renk: +y.renk || 5, lim: +y.iska || 4, sure: +(y.sure ?? 15), vs: b.n > 1 })); b.d.bot = b.d.T.map(() => 3); b.yaz('Küreler dizildi.', 'zo00');
  },
  hamleler: () => [], oyna: () => {}, bot: () => null,
  gorunum(b) {
    const d = b.d, o = { durum: d.asama === 'oyun' ? 'Küreler havada' : '', oyuncular: d.T.map(ozet), bilgi: '', eylemler: [], bolgeler: [{ ad: 'Durum', tur: 'liste', adsiz: true, ogeler: d.T.map((T, i) => ({ id: i, e: b.ad(i), deger: `${ozet(T)}, ${T.atis} atış, en uzun seri ${T.ist.seri}` })) }] };
    if (d.asama === 'oyun') o.surus = 'kure'; return o;
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'oyun',
  canliAdim(b, sn, botMu) {
    const d = b.d, ol = d.bekleyen || []; d.bekleyen = []; if (d.dur > 0) { d.dur -= sn; if (d.dur <= 0) ol.push({ no: ++d.no, kod: 'basla' }); return ol; }
    d.T.forEach((T, k) => {
      if (T.bitti || d.T.some((q) => q.bitti)) return;
      if (botMu(k)) { d.bot[k] -= sn; if (d.bot[k] <= 0) { const z = b.m.koltuklar[k].zorluk ?? 1; atis(d, k, botSec(T, z), ol); d.bot[k] = [6, 4.8, 3.6][z] + b.r() * 2.5; } return; }
      if (T.kalan > 0) { T.kalan -= sn; if (T.kalan <= 0) { ol.push({ no: ++d.no, kod: 'surebitti', kime: k }); atis(d, k, [T.nis, T.sec || 0], ol); } }
    });
    for (const o of ol) if (o.kod === 'atis' && o.p.kopan >= 7) b.izle(`${b.ad(o.kime)} tek atışta ${o.p.kopan} küre kopardı.`, 'zo06');
    if (d.T.some((T) => T.bitti)) bitir(b); return ol;
  },
  canliGirdi(d, k, g) {
    const T = d.T[k]; if (!T || T.bitti || !g) return false; if (g.k === 'nisan') { T.nis = Math.max(0, Math.min(12, g.a | 0)); T.sec = Math.max(0, g.i | 0); return true; }
    if (g.k !== 'at' || d.dur > 0 || g.v !== T.v || d.T.some((q) => q.bitti)) return false; atis(d, k, [g.a, g.i], d.bekleyen); return true;
  },
  canliGoster(d, k) {
    const T = d.T[k], R = d.T[1 - k], { v, gen, derin, p, el, oz, uc, cp, kanca, puan, kad, iska, lim, seri, atis: n, bitti } = T;
    return { dur: d.dur > 0 ? Math.ceil(d.dur) : 0, v, gen, derin, p, s: sik(T), el, oz, uc, cp, kanca, puan, kad, iska, lim, seri, atis: n, bitti, sure: T.sure ? sureTam(T) - 0.8 : 0, kalan: T.kalan > 0 ? Math.round(T.kalan * 10) / 10 : 0, ...(R ? { rak: { puan: R.puan, kad: R.kad, tavan: enAlt(R), p: R.p, s: sik(R) } } : {}) };
  },
  canliOlay: (d, k, l) => l.filter((o) => o.kime === undefined || o.kime === k).map(({ no, kod, p }) => ({ no, kod, ...(p ? { p } : {}) })),
  canliDevam(d) { d.dur = 3.2; },
};
