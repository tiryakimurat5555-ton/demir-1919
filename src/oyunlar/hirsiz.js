// Hırsız Polis: gerçek zamanlı kovalamaca. Araç ve ekipman seçimi sırayla (olağan masa akışı), sürüş canlıdır (hirsizsim.js).
// Şartname: belgeler/HIRSIZ-POLIS*.md. Canlı oyun sözleşmesi (sunucu.js canliSur): canli(d), canliAdim(b, saniye, botMu) → olaylar, canliGirdi(d, k, g), canliGoster(d, k), canliDevam(d).
import { HIRSIZ, POLIS, EKIPMAN, MUDAHALE, engelAdi, KOL } from './hirsizveri';
import { adim, bolgeAdi, botSur, DT, fark, girdi, goster, kur } from './hirsizsim';

const isim = (d, k) => (k === d.h ? 'Hırsız' : 'Polis'), ARAC = (d, k) => (k === d.h ? HIRSIZ : POLIS);
const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const hizlanma = (v) => (v >= 44 ? 'çok çabuk hızlanır' : v >= 34 ? 'çabuk hızlanır' : 'yavaş hızlanır');
// İzleyicinin duyduğu önemli anlar (yalnız herkese açık olanlar; kurulan kapanın ve barikatın yeri söylenmez)
const IZLE = {
  basla: () => 'Kovalamaca başladı', bolge: (p) => p.ad, carpti: (p) => `${p.b ? 'Polis' : 'Hırsız'} çarptı: ${engelAdi(p.t)}`, bastin: () => 'Hırsız kapana bastı', savruldu: () => 'Polis savruldu', yarildi: () => 'Hırsız barikatı yardı', nitro: () => 'Hırsız nitro bastı',
  duman: () => 'Hırsız duman bıraktı', sessiz: () => 'Hırsızın izi kayboldu', heli: () => 'Helikopter hırsızı görüyor', emp: () => 'Hırsız kilitlendi', yandan: () => 'Polis hırsıza yandan çarptı', yakin: () => 'Polis hırsızın yanında', uzaklasti: () => 'Hırsız kurtuldu', yikildi: () => 'Polis arabası devre dışı', yedek: () => 'Yedek ekip yolda', azcan: () => 'Hırsızın canı azaldı', yari: () => 'Yarı yol', sonkm: () => 'Son 1 kilometre',
};

function surusBaslat(b) {
  const d = b.d, p = 1 - d.h; d.asama = 'surus'; d.sira = -1;
  d.c = kur({ tohum: Math.floor(b.r() * 4294967296), hedef: +b.ayar.mesafe * 1000 || 12000, ara: +b.ayar.ara || 180, uyari: +b.ayar.uyari || 3.5, arac: [d.arac[d.h], d.arac[p]], ekip: d.ekip });
}
function bitti(b) {
  const d = b.d, c = d.c, h = d.h, p = 1 - h, H = b.ad(h), P = b.ad(p), kz = c.bitti.w === 'H' ? h : p, s = sure(c.t), n = c.bitti.neden;
  const kalan = Math.max(0, Math.round((c.hedef - c.H.m) / 100) / 10).toString().replace('.', ',');
  if (n === 'kacti') b.yaz(`${H} ${c.hedef / 1000} kilometreyi ${s} içinde tamamlayıp kaçtı.`, 'kacti', { [h]: `${c.hedef / 1000} kilometreyi ${s} içinde tamamlayıp kaçtın.`, [p]: `Hırsız kaçtı, süresi ${s}.` });
  if (n === 'yakalandi') b.yaz(`${P} hırsızı yakaladı, bitişe ${kalan} kilometre kalmıştı.`, 'yakalandi', { [p]: `Hırsızı yakaladın, bitişe ${kalan} kilometre kalmıştı.`, [h]: `Yakalandın, bitişe ${kalan} kilometre kalmıştı.` });
  if (n === 'can') b.yaz(`${H} arabasını parçaladı, bitişe ${kalan} kilometre kalmıştı.`, 'dagildi', { [h]: `Araban dağıldı, bitişe ${kalan} kilometre kalmıştı.`, [p]: `Hırsızın arabası dağıldı, bitişe ${kalan} kilometre kalmıştı.` });
  if (n === 'sure') b.yaz('Süre doldu, hırsız kaçamadı.', 'yakalandi');
  d.asama = 'bitti'; delete d.c;
  b.bitir([0, 1].map((k) => (k === kz ? 1 : 0)), { notlar: [0, 1].map((k) => (k === h ? (kz === h ? 'kaçtı' : n === 'can' ? 'arabası dağıldı' : 'yakalandı') : kz === p ? 'yakaladı' : 'yakalayamadı')) });
}
export default {
  id: 'hirsiz', ad: 'Hırsız Polis', surum: 23, tur: 'zar', ipucuYok: true, enAz: 2, enCok: 2, kisi: 2, sure: '4 dakika',
  ozet: 'Gerçek zamanlı kovalamaca. Biriniz üç şeritli yolda kaçar, öbürü kovalar, yolunu keser ve yakalamaya çalışır.',
  kurallar: [
    'Sıra yoktur, iki araba da aynı anda sürülür. Hırsız yolun sonuna varırsa kazanır. Polis hırsızı yakalarsa ya da arabasını dağıtırsa kazanır.',
    'Yolda üç şerit vardır: sol, orta, sağ. İleride bir engel varsa hangi şeritlerin açık olduğu söylenir. Kapalı şeritte kalan çarpar, can ve hız kaybeder.',
    'Üç hız vardır: fren, orta hız ve tam gaz. Keskin virajda fren yapan hırsız drift atar ve nitro kazanır, tam gaz giren hasar alır. Tren geçerken fren yapılır, nitroyla da kaçılır.',
    'Ekran okuyucuyla sürüş alanına parmağını koyup sola ya da sağa çekersen şerit, yukarı ya da aşağı çekersen hız değişir. İki kez dokunmak hırsızda nitro basar, poliste barikat kurar. Aynı işler alttaki düğmelerde de vardır.',
    'Nitro 40 birimdir ve 3,5 saniye sürer. Tam gazda yavaş yavaş dolar, yoldan ve driftten kazanılır.',
    'Yakalama: polis 12 metreden yakınken 4 saniye dolarsa hırsız yakalanır. Bip sesi sıklaşır. Uzaklaşan hırsızın sayacı sıfırlanır. Polis yan yanayken hırsızın şeridine girerse çarpar, 8 ile 15 arası hasar verir.',
    'Polis çok hasar alırsa arabası devre dışı kalır, 8 saniye sonra 220 metre geriden yedek ekip gelir.',
    ...Object.values(MUDAHALE).map((x) => `${x[0]}, polis: ${x[1]} enerji, ${x[2]} saniyede bir. ${x[3]}.`),
    ...Object.values(EKIPMAN).map((x) => `${x[0]}, hırsız: ${x[1]} saniyede bir. ${x[2]}.`),
    'Her 2 kilometrede yol üçe ayrılır. Bulunduğun şerit gireceğin koldur. Kolların yeri her oyunda karışır. Ayrı kollara giren iki araba birbirine dokunamaz, yollar 600 metre sonra birleşir.',
    'Yolda nitro ve tamir bulunur: söylenen şeritten geçen hırsız alır. Yağmur, kamyon konvoyu, helikopter devriyesi gibi olaylar kendiliğinden çıkar.',
    'Bağlantısı kopan ya da uygulamadan çıkan oyuncunun arabasını dönene kadar bot sürer.',
  ],
  cesitler: [
    ...Object.values(HIRSIZ).map((h) => [`Hırsız: ${h.ad}`, `${h.tip}, ${h.can} can, ${h.nitro} nitro, ${hizlanma(h.ivme)}. ${h.ozelAd}, ${h.bek} saniyede bir: ${h.soz}.`]),
    ...Object.values(POLIS).map((h) => [`Polis: ${h.ad}`, `${h.tip}, ${h.can} can, saniyede ${h.enerji} enerji, ${hizlanma(h.ivme)}. ${h.soz}.`]),
    ['Yol ayrımları', `${Object.values(KOL).flat().map((k) => `${k.ad}: ${kolSoz(k)}`).join('. ')}.`],
  ],
  ayarlar: [
    { id: 'mesafe', ad: 'Yol', v: '12', secenekler: [['8', '8 kilometre'], ['12', '12 kilometre'], ['16', '16 kilometre']] },
    { id: 'rol', ad: 'Kim kaçar', v: 'sira', secenekler: [['sira', 'Her oyunda değişir'], ['kuran', 'Masayı kuran'], ['diger', 'Öbür oyuncu']] },
    { id: 'ara', ad: 'Başlangıçta ara', v: '180', secenekler: [['150', '150 metre'], ['180', '180 metre'], ['220', '220 metre']] },
    { id: 'uyari', ad: 'Engel uyarısı', v: '3.5', secenekler: [['2.5', '2,5 saniye önce'], ['3.5', '3,5 saniye önce'], ['4.5', '4,5 saniye önce']] },
  ],
  kur(b) {
    const m = b.m, kuran = Math.max(0, m.koltuklar.findIndex((x) => x.ad === m.kuran)), r = b.ayar.rol;
    const h = r === 'kuran' ? kuran : r === 'diger' ? 1 - kuran : m.sonHirsiz === undefined ? kuran : 1 - m.sonHirsiz; m.sonHirsiz = h;
    Object.assign(b.d, { asama: 'sec', h, arac: [null, null], ekip: [], sira: h });
    b.yaz(`${b.ad(h)} hırsız, ${b.ad(1 - h)} polis.`, 'dagit', { [h]: 'Sen hırsızsın.', [1 - h]: 'Sen polissin.' });
  },
  hamleler(d, k) {
    if (d.asama !== 'sec' || k !== d.sira) return [];
    if (!d.arac[k]) return Object.keys(ARAC(d, k)).map((x) => ({ k: 'arac', x }));
    return Object.keys(EKIPMAN).filter((x) => !d.ekip.includes(x)).map((x) => ({ k: 'ekip', x }));
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'arac') { d.arac[k] = h.x; b.yap(k, `arabasını seçti: ${ARAC(d, k)[h.x].ad}`, 'hparac', `Arabanı seçtin: ${ARAC(d, k)[h.x].ad}`); if (k !== d.h) surusBaslat(b); return; }
    d.ekip.push(h.x); b.ozel(k, `${EKIPMAN[h.x][0]} alındı.`, 'hpekip'); if (d.ekip.length === 3) { b.yaz(`${b.ad(k)} hazır.`, 'hparac', { [k]: `Ekipmanın: ${d.ekip.map((x) => EKIPMAN[x][0]).join(', ')}.` }); d.sira = 1 - d.h; }
  },
  bot(b, k) { return b.sec(this.hamleler(b.d, k)); },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k && b.m.durum === 'oynaniyor', c = d.c;
    const oyuncular = [0, 1].map((i) => [isim(d, i).toLocaleLowerCase('tr'), d.arac[i] && ARAC(d, i)[d.arac[i]].ad].filter(Boolean).join(', '));
    if (d.asama === 'surus') {
      const kalan = Math.max(0, c.hedef - c.H.m), km = (x) => `${(Math.round(x / 100) / 10).toString().replace('.', ',')}`;
      return { surus: true, durum: `Bitişe ${km(kalan)} kilometre`, oyuncular, bilgi: '', eylemler: [], bolgeler: [{ ad: 'Kovalamaca', tur: 'liste', adsiz: true, ogeler: [{ id: 1, e: 'Aradaki uzaklık', deger: `${Math.round(fark(c))} metre` }, { id: 2, e: 'Hırsızın canı', deger: `${Math.round(c.H.can)}` }, { id: 3, e: 'Bölge', deger: bolgeAdi(c, c.i) }] }] };
    }
    const arac = !d.arac[k], l = benim ? this.hamleler(d, k) : [], sirada = d.sira >= 0 ? d.sira : 0;
    const og = l.map((h, i) => { if (h.k === 'ekip') return { id: h.x, e: EKIPMAN[h.x][0], deger: `${EKIPMAN[h.x][2]}, ${EKIPMAN[h.x][1]} saniyede bir`, h }; const x = ARAC(d, k)[h.x]; return { id: h.x, e: x.ad, deger: `${x.tip}, ${x.can} can${x.nitro ? `, ${x.nitro} nitro` : ''}, ${hizlanma(x.ivme)}. ${x.ozelAd ? `${x.ozelAd}: ` : ''}${x.soz}`, h }; });
    const soz = d.asama === 'bitti' ? '' : benim ? (arac ? `${isim(d, k)} arabanı seç` : `Ekipman seç, ${3 - d.ekip.length} kaldı`) : `${isim(d, sirada)} ${d.arac[sirada] ? 'ekipman' : 'araba'} seçiyor`;
    return { durum: soz, oyuncular, bilgi: '', eylemler: [], bolgeler: og.length ? [{ ad: arac ? 'Arabalar' : 'Ekipman', tur: 'liste', adsiz: true, ogeler: og }] : [], basa: benim ? `${d.asama}${arac ? 'a' : d.ekip.length}` : undefined };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'surus',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bh = botMu(d.h), bp = botMu(1 - d.h), z = (k) => b.m.koltuklar[k].zorluk ?? 1; let ol = []; c.art = (c.art || 0) + sn;
    while (c.art >= DT - 1e-9 && !c.bitti) {
      c.art -= DT; if (bh) botSur(c, 'H', z(d.h)); if (bp) botSur(c, 'P', z(1 - d.h)); adim(c);
      if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; }
    }
    for (const o of ol) if (IZLE[o.kod] && (o.kime === undefined || (o.kime === 0 && o.kod !== 'kolgor') || (o.kod === 'carpti' && o.p.b))) b.izle(`${IZLE[o.kod](o.p || {})}.`, o.kod);
    if (c.bitti) bitti(b);
    return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k === d.h ? 'H' : 'P', g); },
  // Oyuncunun kendisine giden durum; olaylar yalnız onu ilgilendirenler
  canliGoster(d, k) { return { ...goster(d.c, k === d.h ? 0 : 1), arac: d.arac[k], araclar: [d.arac[d.h], d.arac[1 - d.h]], ...(k === d.h ? { ekip: d.ekip } : {}) }; },
  canliOlay: (d, k, l) => { const w = k === d.h ? 0 : 1; return l.filter((o) => o.kime === undefined || o.kime === w).map(({ no, kod, p }) => ({ no, kod, ...(p ? { p } : {}) })); },
  // Duran oyun sürerken (herkes koptu, kayıttan açıldı) yeniden üçten sayılır
  canliDevam(d) { d.c.dur = 3.2; d.c.ol = []; },
};
function kolSoz(k) {
  return [k.hiz > 0 && 'hızlıdır', k.hiz < 0 && 'yavaştır', k.kor && 'helikopter göremez', k.dar && 'polis yanaşamaz', k.viraj && 'virajlıdır', k.engel && 'önünde engel vardır', k.telsiz && 'polis bir süre yol kesemez', k.nitro && `${k.nitro} nitro verir`, k.can && `${k.can} can onarır`, k.yavas && 'biraz yavaşlatır', k.yalpa && 'rüzgâr şeritten iter', k.rampa && 'araba iki kez havalanır', k.ucuz && 'barikat ucuzdur', k.kirik && '40 nitrosu olan üstünden atlar, olmayan bir engelle karşılaşır'].filter(Boolean).join(', ') || 'düz ve sakindir';
}
