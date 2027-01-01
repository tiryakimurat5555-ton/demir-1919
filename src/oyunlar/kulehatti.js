// Kule Hattı: gerçek zamanlı, iki köprülü kart düellosu, 2 kişi. Motor kulehattisim.js, kartlar ve sözler kulehattiveri.js, şartname belgeler/KULE-HATTI*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Rakibin eli, destesi ve iksiri oyuncuya gitmez (goster). Kipler: kart seçimi, rastgele deste, kendi desten. Zorluk ayarı yok (botun gücü gizlidir).
import { DUYURU, KART, KURAL, SAYI, SINIF } from './kulehattiveri';
import { adim, bot as botOyna, DT, girdi, goster, kur } from './kulehattisim';
const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const HEDEF = { y: 'Yere vurur', h: 'Yere ve havaya vurur', b: 'Yalnız yapılara ve kulelere gider', u: 'Uçanlara vurur' }, HIZ = (h) => (h <= 0.9 ? 'Hızlı' : h <= 1.5 ? 'Orta hızlı' : 'Yavaş');
export const kartSoz = (q) => [`${q.iksir} iksir`, q.anlat, q.sinif !== 's' && q.n > 1 && `${q.n} birim`, q.sinif !== 's' && `${q.can} can`, q.sinif !== 's' && q.hasar > 0 && `${q.hasar} hasar`, q.hiz > 0 && HIZ(q.hiz), q.oz.omur && `${q.oz.omur} saniye durur`, q.sinif !== 's' && HEDEF[q.hedef]].filter(Boolean).join('. ') + '.';
const IZLE = new Set(['basla', 'kat', 'ani', 'son10']);
function bitti(b) {
  const d = b.d, c = d.c, { w, neden } = c.bitti, n = sure(Math.max(1, c.t)), A = w >= 0 ? b.ad(w) : '';
  if (w < 0) b.yaz(`Kuleler eşit kaldı. ${n} sürdü.`, 'khalarm'); else {
    const s = { kale: ['ana kaleyi yıktı', 'Ana kaleyi yıktın', 'Ana kalen yıkıldı'], sure: ['daha çok kule yıktı', 'Daha çok kule yıktın', 'Rakibin daha çok kule yıktı'], ani: ['ani ölümde kuleyi yıktı', 'Ani ölümde kuleyi sen yıktın', 'Ani ölümde kulen yıkıldı'], can: ['kulelerini daha sağlam tuttu', 'Kulelerin daha sağlam kaldı', 'Rakibin kuleleri daha sağlam kaldı'] }[neden];
    b.yaz(`${A} ${s[0]}. ${n} sürdü.`, neden === 'kale' ? 'khyikil' : 'khboru', { [w]: `${s[1]}. ${n} sürdü.`, [1 - w]: `${s[2]}. ${n} sürdü.` });
  }
  d.asama = 'bitti'; const kule = c.ist.map((x, k) => x.kule + (w === k && neden === 'kale' ? 1 : 0)); delete d.c; b.bitir([0, 1].map((k) => (w < 0 || w === k ? 1 : 0)), { notlar: kule.map((x) => (x ? `${x} kule yıktı` : 'kule yıkamadı')) });
}
export default {
  id: 'kulehatti', ad: 'Kule Hattı', surum: 31, tur: 'kart', ipucuYok: true, enAz: 2, enCok: 2, kisi: 2, sure: '4 dakika', canliAra: 200,
  ozet: 'Gerçek zamanlı kart düellosu. İki köprüden birine asker, canavar, yapı ya da büyü sür, kulelerini koru, rakibin ana kalesini yık.',
  kurallar: [
    'İki oyuncu arasında iki köprü vardır: sol ve sağ. Herkesin sol kulesi, sağ kulesi ve ana kalesi vardır. Ana kaleyi yıkan hemen kazanır.',
    'Elinde 4 kart durur. Kartın iksirini ödeyip bir köprüye sürersin: önce karta, sonra köprüye dokun. Kartın rotorunda da Sola sür ve Sağa sür vardır. Oynanan kartın yerine sıradaki gelir.',
    'İksir 2,6 saniyede 1 dolar, en çok 10 olur. Maç 3 dakikadır, son dakikada iksir 2 kat hızlı dolar.',
    'Birimler kendiliğinden rakip kuleye yürür, menziline giren düşmanla dövüşür. Yerdekiler uçanlara vuramaz; uçanı okçu, büyücü, savunma yapısı, kule ya da büyü düşürür.',
    'Kule avcıları askerlere aldırmaz, yapıya ya da kuleye gider. Yapılar kulenin önüne kurulur, onları üstüne çeker ve 30 ile 45 saniye durur.',
    'Büyü köprüde en çok işe yarayacağı yere kendisi düşer. Orada hedef yoksa oynanmaz.',
    'Ön kule yıkılınca o köprüden ana kaleye yol açılır ve ana kale de ok atmaya başlar.',
    'Süre bitince çok kule yıkan kazanır. Eşitse 1 dakikalık ani ölüm başlar: ilk kuleyi yıkan kazanır. O da bitmezse kulelerinin toplam canı çok olan kazanır.',
    'Boş köprüye dokunmak o köprüde olanları okur. Durum kutusunun rotorunda kuleler, köprüler, elin ve arena kuralı vardır.',
    'Her maçta rastgele bir arena kuralı açılır.',
  ],
  cesitler: [['Kart seçimi', 'Dört kez sana özel 3 karttan birini seçersin, kalan 4 kart rastgele tamamlanır.'], ['Rastgele deste', 'Herkese dengeli ve sürpriz 8 kart gelir.'], ['Kendi desten', 'Hazır destelerden birini alırsın ya da 68 karttan 8 kart seçersin. Son desten telefonunda kalır.'], ...KURAL.map((x) => [x[1], `${x[2]}.`]), ...KART.slice(0, SAYI).map((q) => [`${q.ad}, ${SINIF[q.sinif].toLocaleLowerCase('tr')}`, kartSoz(q)])],
  ayarlar: [
    { id: 'mod', ad: 'Desteler', v: 'secim', secenekler: [['secim', 'Kart seçimi'], ['rastgele', 'Rastgele deste'], ['ozel', 'Kendi desten']] },
    { id: 'sure', ad: 'Seçim süresi', v: '12', secenekler: [['8', '8 saniye'], ['12', '12 saniye'], ['20', '20 saniye']], goster: (a) => (a.mod || 'secim') === 'secim' },
    { id: 'tempo', ad: 'Tempo', v: 'normal', secenekler: [['sakin', 'Sakin'], ['normal', 'Normal']] },
  ],
  kur(b) { Object.assign(b.d, { asama: 'oyun', sira: -1 }); b.d.c = kur({ tohum: Math.floor(b.r() * 4294967296), mod: b.ayar.mod || 'secim', sure: +b.ayar.sure || 12 }); b.yaz(b.ayar.mod === 'ozel' ? 'Desteni seç.' : b.ayar.mod === 'rastgele' ? 'Desteler dağıtıldı.' : 'Kart seçimi başladı.', 'dagit'); },
  hamleler: () => [], oyna() {}, bot: () => null,
  gorunum(b) {
    const d = b.d, c = d.c; if (d.asama !== 'oyun') return { durum: '', oyuncular: ['', ''], bilgi: '', eylemler: [], bolgeler: [] }; const sav = c.faz === 'savas', yz = (k, j) => `yüzde ${Math.ceil((c.K[k][j].h / c.K[k][j].m) * 100)}`;
    return { surus: 'kulehatti', durum: sav ? 'Savaş sürüyor' : 'Desteler hazırlanıyor', oyuncular: [0, 1].map((k) => (sav ? `${c.ist[k].kule} kule yıktı` : '')), bilgi: '', eylemler: [], bolgeler: sav ? [0, 1].map((k) => ({ ad: `${b.ad(k)}, kuleler`, tur: 'liste', ogeler: [['Sol kule', 0], ['Ana kale', 2], ['Sağ kule', 1]].map(([e, j]) => ({ id: j, e, deger: c.K[k][j].h > 0 ? yz(k, j) : 'yıkıldı' })) })) : [] };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'oyun',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bl = [0, 1].filter((k) => botMu(k)), hz = c.faz === 'savas' && b.ayar.tempo === 'sakin' ? 0.75 : 1; let ol = c.ol; c.ol = []; c.art = (c.art || 0) + sn * hz;
    while (c.art >= DT - 1e-9 && !c.bitti) { c.art -= DT; bl.forEach((k) => botOyna(c, k, b.m.koltuklar[k].zorluk ?? 1)); adim(c); if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; } }
    for (const o of ol) if (o.k === undefined || (o.kod === 'basla' && o.k === 0)) { if (IZLE.has(o.kod)) { const m = DUYURU[o.kod].m; b.izle(`${typeof m === 'function' ? m(o.p || {}) : m}.`, 'dagit'); } } else if (o.kod === 'rakip') b.izle(`${b.ad(1 - o.k)}: ${DUYURU.oynadin.m(o.p)}.`, 'dagit'); else if (o.kod === 'dustu' && o.p.ben) b.izle(`${b.ad(o.k)}, ${o.p.l ? 'sağ' : 'sol'} kulesi yıkıldı.`, 'dagit');
    if (c.bitti) bitti(b); return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k, g); }, canliGoster(d, k) { return goster(d.c, k); },
  canliOlay: (d, k, l) => l.filter((o) => o.k === undefined || o.k === k).map(({ no, kod, p }) => ({ no, kod, ...(p ? { p } : {}) })),
  canliDevam(d) { d.c.dur = 2; d.c.ol = []; },
};
