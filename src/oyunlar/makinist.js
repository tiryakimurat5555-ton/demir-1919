// Makinist: gerçek zamanlı kaçak tren. Tek kişi ya da aynı trende iki üç kişi; hep birlikte kazanılır ya da kaybedilir (`ortak`). Motor makinistsim.js, veriler ve sözler makinistveri.js, şartname belgeler/MAKINIST*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Treni masayı kuran, dört ek donanımı sırayla herkes seçer. Benim yorumlarım makinistsim.js başında; zorluk ayarı yok, uyarı süresi ayarı var.
import { EK, HAZIR, OL, OLAY, ROL, SISTEM, TEMEL, TREN } from './makinistveri';
import { adim, bot as botOyna, DT, girdi, goster, kur, rolu } from './makinistsim';

const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const v = (n) => String(Math.round(n * 10) / 10).replace('.', ',');
const IZLE = { basla: () => 'Tren kaçıyor', carpti: (p) => `Tren çarptı: ${OL[p.id].k}`, yardi: (p) => `Koçbaşı yardı: ${OL[p.id].k}`, vagon: (p) => `Vagon koptu, ${p.k} kaldı`, kanca: () => 'Yardım lokomotifine kanca takıldı', b100: () => 'Kazan patlamak üzere', km: (p) => `${p.k} kilometre kaldı, hız ${p.h}`, kmson: (p) => `Son ${p.k} kilometre, hız ${p.h}`, kontrol: (p) => `${p.k} kilometre geçildi` };
const SON = { durdu: ['Tren rampada durdu', 'mkdurdu'], rampa: ['Rampaya çok hızlı girildi, tren istasyona çakıldı', 'mkkaza'], devrildi: ['Tren dağıldı ve raydan çıktı', 'mkkaza'], kazan: ['Kazan patladı', 'mkpatlama'], patladi: ['Yük patladı', 'mkpatlama'] };
function bitti(b) {
  const d = b.d, c = d.c, n = c.bitti.neden, puan = Math.max(0, Math.round(c.puan + c.km * 10)), [e, ses] = SON[n];
  b.yaz(`${e}. ${c.sonsuz ? `${v(c.km)} kilometre gidildi` : n === 'durdu' ? `Hız ${Math.round(c.hiz)}, sağlık ${Math.ceil(c.can)}` : n === 'rampa' ? `Hız ${Math.round(c.hiz)}, sınır 25` : `${v(Math.max(0, c.hedef - c.km))} kilometre kalmıştı`}. ${sure(c.t)} sürdü, ${c.ist.carp} çarpışma.`, ses);
  d.asama = 'bitti'; delete d.c; b.bitir(d.s.map(() => puan), { ortak: c.sonsuz ? 'puan' : c.bitti.w ? 'evet' : 'hayir', birim: 'puan' });
}
const trenSoz = (T) => `${T.can} sağlık, hız ${T.hiz}, ${T.vagon} vagon, makas ${v(T.makas)} saniye. ${T.m}`, ekSoz = (x) => { const [, bek, n, m] = SISTEM[x]; return `${m}. ${n ? `${n} tane` : `${bek} saniyede bir`}`; };
export default {
  id: 'makinist', ad: 'Makinist', surum: 29, tur: 'zar', ipucuYok: true, ortak: true, enAz: 1, enCok: 3, kisi: 1, sure: '6 dakika', canliAra: 150,
  ozet: 'Gerçek zamanlı kaçak tren. Tek başına ya da aynı trende üç kişiye kadar, engellerden kaç, kazanı soğut ve treni durdur.',
  kurallar: [
    'Frenleri boşalmış tren üç rayda gidiyor. 20 kilometre sonundaki rampaya en çok 25 hızla girersen tren durur ve kazanırsın. Birden çok kişiyseniz aynı trendesiniz, birlikte kazanır ya da kaybedersiniz.',
    'Sağlık bitince, kazan basıncı 100 olup 4 saniye düşmeyince ya da rampaya 25 üstü hızla girilince oyun biter. Sonsuz kaçakta rampa yoktur, en uzağa giden puan toplar.',
    'İlerideki engel birkaç saniye önce söylenir: önün kapalıysa hangi rayın açık olduğu da okunur. Sesi engelin bulunduğu yandan gelir. Makasla açık raya geç.',
    'Treni kazan basıncı iter. Basınç kendiliğinden yükselir, yükseldikçe tren hızlanır. Tahliye ve soğutma basıncı, fren ve çapa hızı düşürür. Rampaya düşük basınçla girmek gerekir.',
    ...[...TEMEL, ...EK].map((x) => `${SISTEM[x][0]}: ${ekSoz(x)}.`),
    'Fren, tahliye ve vagon koparma her trende vardır. Öbür yedi donanımdan dördünü seçersin.',
    'Raylar buzluyken fren kumsuz tutmaz. Kum fırtınası freni tıkar, tahliye açar. Donmuş makası ısıtıcı çözer, ısıtıcı yoksa makas 1,5 saniye zorlanarak döner.',
    'Yanan vagon koparılır ya da köpükle söndürülür. Gevşeyen vagon 7 saniye içinde koparılmazsa devrilir ve hasar verir.',
    'İstasyon, su kulesi, tamir ekibi gibi yerlerden söylenen hızın altında geçersen yardım alırsın. Rayı söylenen yardımlar için o raya geç.',
    'Düdük hayvan sürüsünü dağıtır, geçitte sıkışan kamyonu uyarır ve köyde puan kazandırır.',
    'Üç kişide makinist makası, düdüğü, koçbaşını ve çapayı; teknisyen freni, tahliyeyi, soğutmayı, kumu ve ısıtıcıyı; vagon sorumlusu vagonları, kancayı ve köpüğü yönetir. İki kişide vagon işleri ikinizindir.',
    'Ekran okuyucuyla ortadaki alanda tek parmak yeter: sola ve sağa çekmek makas, aşağı çekmek fren ya da tahliye, yukarı çekmek o an işe yarayan donanım, dokunmak düdüktür. Aynı işler alttaki düğmelerde de vardır.',
    'Bağlantısı kopan ya da uygulamadan çıkan oyuncunun yerine dönene kadar bot oynar.',
  ],
  cesitler: [...TREN.map((T) => [`Tren: ${T.ad}`, `${trenSoz(T)}.`]), ...[['engel', 'Engeller'], ['hava', 'Yol ve hava'], ['ariza', 'Arızalar'], ['firsat', 'Fırsatlar']].map(([t, ad]) => [ad, `${OLAY.filter((x) => x.t === t).map((x) => x.ad).join(', ')}.`])],
  ayarlar: [
    { id: 'mod', ad: 'Hat', v: 'hedef', secenekler: [['hedef', '20 kilometre'], ['sonsuz', 'Sonsuz kaçak']] },
    { id: 'uyari', ad: 'Uyarı süresi', v: '1.5', secenekler: [['0', 'Kısa'], ['1.5', 'Orta'], ['3', 'Uzun']] },
  ],
  kur(b) { const m = b.m, kuran = Math.max(0, m.koltuklar.findIndex((x) => x.ad === m.kuran)); Object.assign(b.d, { asama: 'tren', ek: [], s: Array.from({ length: b.n }, () => ({})), sira: kuran, ilk: kuran }); b.yaz('Trenin frenleri boşaldı.', 'dagit'); },
  hamleler(d) { if (d.asama === 'tren') return [{ k: 'tren', x: 'rastgele' }, ...TREN.map((T) => ({ k: 'tren', x: T.id }))]; if (d.asama !== 'ek') return []; return [...(d.ek.length ? [] : [{ k: 'hazir' }]), ...EK.filter((x) => !d.ek.includes(x)).map((x) => ({ k: 'ek', x }))]; },
  oyna(b, k, h) {
    const d = b.d; if (h.k === 'tren') { d.tren = h.x === 'rastgele' ? b.sec(TREN).id : h.x; d.asama = 'ek'; const T = TREN.find((x) => x.id === d.tren); b.yaz(`Tren: ${T.ad}.`, 'dagit'); }
    else if (h.k === 'hazir') { d.ek = HAZIR.slice(); b.yaz(`Donanım: ${d.ek.map((x) => SISTEM[x][0]).join(', ')}.`, 'dagit'); } else { d.ek.push(h.x); b.yap(k, `${SISTEM[h.x][0].toLocaleLowerCase('tr')} donanımını seçti`, 'dagit'); }
    if (d.ek.length < 4) { if (h.k === 'ek') d.sira = b.sonraki(k); return; } d.asama = 'yol'; d.sira = -1; d.c = kur({ tohum: Math.floor(b.r() * 4294967296), tren: d.tren, ek: d.ek, n: b.n, sonsuz: b.ayar.mod === 'sonsuz', uzun: +(b.ayar.uyari ?? 1.5) });
    b.yaz('Tren yola çıkıyor.', 'dagit', b.n > 1 ? Object.fromEntries(d.s.map((_, i) => [i, `Tren yola çıkıyor. Görevin: ${ROL[rolu(d.c, i)].toLocaleLowerCase('tr')}.`])) : undefined);
  },
  bot(b, k) { const l = this.hamleler(b.d, k); return b.d.asama === 'tren' ? l[0] : l[0].k === 'hazir' && b.n === 1 ? l[0] : b.sec(l.filter((h) => h.k !== 'hazir')); },
  gorunum(b, k) {
    const d = b.d, c = d.c, oyuncular = d.s.map((_, i) => (b.n > 1 ? ROL[Math.min(2, i)].toLocaleLowerCase('tr') : ''));
    if (d.asama === 'yol') return { surus: 'makinist', durum: 'Tren kaçıyor', oyuncular, bilgi: '', eylemler: [], bolgeler: [{ ad: 'Tren', tur: 'liste', adsiz: true, ogeler: [{ id: 1, e: 'Hız', deger: `${Math.round(c.hiz)}` }, { id: 2, e: 'Kazan basıncı', deger: `yüzde ${Math.round(c.bas)}` }, { id: 3, e: 'Sağlık', deger: `${Math.ceil(c.can)}` }, { id: 4, e: c.sonsuz ? 'Gidilen yol' : 'Kalan yol', deger: `${v(c.sonsuz ? c.km : Math.max(0, c.hedef - c.km))} kilometre` }] }] };
    const benim = d.sira === k, l = benim ? this.hamleler(d, k) : [], T = (x) => TREN.find((y) => y.id === x);
    return { durum: d.asama === 'bitti' ? '' : benim ? (d.asama === 'tren' ? 'Trenini seç' : `${['İlk', 'İkinci', 'Üçüncü', 'Son'][d.ek.length]} donanımı seç`) : `${b.ad(d.sira)} seçiyor`, oyuncular, bilgi: '', eylemler: [], bolgeler: l.length ? [{ ad: 'Seçenekler', tur: 'liste', adsiz: true, ogeler: l.map((h) => (h.k === 'tren' ? { id: h.x, e: h.x === 'rastgele' ? 'Rastgele tren' : T(h.x).ad, deger: h.x === 'rastgele' ? undefined : trenSoz(T(h.x)), h } : { id: `e${d.ek.length}${h.x || 'hazir'}`, e: h.k === 'hazir' ? 'Hazır donanım' : SISTEM[h.x][0], deger: h.k === 'hazir' ? HAZIR.map((x) => SISTEM[x][0]).join(', ') : ekSoz(h.x), h })) }] : [], basa: benim ? `sec${d.asama}${d.ek.length}` : undefined };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'yol',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bl = d.s.map((_, k) => k).filter((k) => botMu(k)); let ol = c.ol; c.ol = []; c.art = (c.art || 0) + sn;
    while (c.art >= DT - 1e-9 && !c.bitti) { c.art -= DT; bl.forEach((k) => botOyna(c, k, b.m.koltuklar[k].zorluk ?? 1)); adim(c); if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; } }
    for (const o of ol) if (IZLE[o.kod] && o.kime === undefined) b.izle(`${IZLE[o.kod](o.p || {})}.`, 'dagit'); if (c.bitti) bitti(b); return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k, g); }, canliGoster(d, k) { return goster(d.c, k); },
  canliOlay: (d, k, l) => l.filter((o) => (o.k === undefined || o.k === k) && o.kime === undefined && o.kimeYok !== k).map(({ no, kod, p }) => ({ no, kod, ...(p ? { p } : {}) })),
  canliDevam(d) { d.c.dur = 2; d.c.ol = []; },
};
