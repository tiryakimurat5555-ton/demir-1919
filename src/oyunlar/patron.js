// Patron Avı: gerçek zamanlı kuşatma. Bir taraf patronu ve on binalı şehri korur, öbür taraf binaları yıkıp patronu arar. Seçimler herkesin aynı anda (eszaman), çatışma canlıdır (patronsim.js). Şartname: belgeler/PATRON-AVI*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Koltuklar tek ve çift iki takımdır, mafya tarafı her yeni oyunda değişir; mafyanın ilk koltuğu patron, öbürleri korumadır.
import { BINA, EKIPESYA, EKIPSIL, ESYA, MAFTAK, MAFTEK, MALIKANE, SILAH, TEKNO, yuvaAd, yuvaSoz } from './patronveri';
import { adim, bot as botOyna, DT, girdi, goster, kur, KHAK, KSURE, KALKAN, KBEK } from './patronsim';

const taraf = (d, k) => (k % 2 === d.mafya ? 'm' : 'e'), rol = (d, k) => (taraf(d, k) === 'e' ? 'Ekip' : k < 2 ? 'Patron' : 'Koruma');
const HAVUZ = { e: [EKIPSIL, EKIPESYA], m: [MAFTEK, MAFTAK] }, HAZIR = { e: ['tarama', 'zirhdelici', 'c4', 'kit'], m: ['taret', 'dron', 'mafyatarama', 'yelek'], k: ['predator', 'mayin', 'patrontufek', 'gaz'] };
const havuz = (d, k) => { const s = d.s[k].yuva, l = HAVUZ[taraf(d, k)][s.length < 2 ? 0 : 1]; return l.filter((x) => !s.includes(x) && !(x === 'yelek' && rol(d, k) !== 'Patron')); }, hazir = (d, k) => HAZIR[taraf(d, k) === 'e' ? 'e' : k < 2 ? 'm' : 'k'];
const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const IZLE = { basla: () => 'Baskın başladı', duvaryik: (p) => `Duvar yıkıldı: ${BINA[p.b].ad}`, kapiyik: (p) => `Kapı kırıldı: ${BINA[p.b].ad}`, harabe: (p) => `${BINA[p.b].ad} çöktü`, ele: (p) => `Ekip ele geçirdi: ${BINA[p.b].ad}`, geri: (p) => `Mafya geri aldı: ${BINA[p.b].ad}`, opdustu: () => 'Bir operatör düştü', koruma: () => 'Koruma düştü', arac: () => 'Patron araçla kaçıyor', yakit: () => 'Akaryakıt istasyonu havaya uçtu', predvur: () => 'Predator vurdu', dakika: (p) => `${p.v} dakika kaldı` };
function basla(b) {
  const d = b.d; d.asama = 'baskin'; d.sira = -1; d.c = kur({ tohum: Math.floor(b.r() * 4294967296), sure: (+b.ayar.sure || 10) * 60, kisi: d.s.map((s, k) => ({ k, w: taraf(d, k), pat: rol(d, k) === 'Patron', yuva: s.yuva })) }); b.yaz('Herkes hazır, baskın başlıyor.', 'dagit');
}
function bitti(b) {
  const d = b.d, c = d.c, w = c.bitti.w, s = sure(c.t), ek = `Yıkılan duvar ${c.ist.duvar}, ele geçirilen bina ${c.ist.ele}, düşen operatör ${c.ist.dus}.`, P = b.ad(d.mafya), oz = {}, on = { patron: ['Patron indirildi', 'Patronu indirdiniz', 'Patron düştü'], ekip: ['Ekibin bütün operatörleri düştü', 'Ekibin bütün operatörleri düştü', 'Ekibi durdurdunuz'], sure: ['Süre doldu, patron ayakta', 'Süre doldu, patron kaçtı', 'Süre doldu, patron ayakta'] }[c.bitti.neden];
  d.s.forEach((_, k) => { const e = taraf(d, k) === 'e'; oz[k] = `${b.n === 2 && c.bitti.neden === 'patron' && e ? 'Patronu indirdin' : b.n === 2 && c.bitti.neden === 'ekip' && !e ? 'Ekibi durdurdun' : c.bitti.neden === 'patron' && rol(d, k) === 'Patron' ? 'Vuruldun' : on[e ? 1 : 2]}. Baskın ${s} sürdü. ${ek}`; });
  b.yaz(`${on[0]}. ${w === 'e' ? 'Ekip' : `${P} ve mafya`} kazandı. Baskın ${s} sürdü. ${ek}`, w === 'e' ? 'pkazan' : 'pmafya', oz); d.asama = 'bitti'; delete d.c;
  b.bitir(d.s.map((_, k) => (taraf(d, k) === w ? 1 : 0)), { takim: b.n > 2, notlar: d.s.map((_, k) => (taraf(d, k) === 'e' ? 'ekip' : rol(d, k) === 'Patron' ? 'patron' : 'koruma')) });
}
const v = (n) => String(n).replace('.', ',');
export default {
  id: 'patron', ad: 'Patron Avı', surum: 28, tur: 'zar', ipucuYok: true, enAz: 2, enCok: 6, sayilar: [2, 4, 6], kisi: 2, sure: '6 dakika', canliAra: 200,
  ozet: 'Gerçek zamanlı kuşatma. Bir taraf on binalı şehirde patronu saklar, öbür taraf duvarları yıkıp onu arar.',
  kurallar: [
    'Sıra yoktur, iki taraf aynı anda oynar. Ekip patronu indirirse kazanır. Süre dolduğunda patron ayaktaysa ya da bütün operatörler düştüyse mafya kazanır.',
    'İki kişide ekibin üç operatör hakkı vardır. Dört ve altı kişide iki takım olur, her ekip oyuncusunun iki hakkı vardır; mafyanın ilk oyuncusu patron, öbürleri korumadır. Taraflar her yeni oyunda değişir.',
    'Başta herkes dört yuva seçer. Ekip iki silah ve iki eşya, mafya iki teknoloji ve iki silah ya da taktik alır.',
    'Her binanın dört alanı vardır: ön cephe, çatı, iç salon, bodrum. Ön cepheye ve çatıya herkes girer. İç salona kapı, çatı kapağı ya da salon duvarı yıkılınca, bodruma salondan bodrum kapısı kırılınca girilir. Görüş de yıkılan duvarlardan geçer.',
    'Bir alana dokununca oraya yürürsün. Bina içi 2,5 saniye, komşu bina 5, orta uzaklık 7,5, uzak bina 10 saniye sürer. Yolda ateş edilmez; siper almak yürüyüşü durdurur.',
    `Hedef kendiliğinden seçilir, istersen değiştirirsin. Ateş düğmesi ateşi başlatır, hedef düşene ya da yeniden basana dek sürer. Şarjör kendiliğinden değişir. Mermi biterse zayıf yedek tabanca kalır.`,
    `Siper mermi hasarını yüzde 65 keser. Ateş ve patlama siperdekini açığa çıkarır. Ekibin kalkanı ${KSURE} saniyede ${KALKAN} hasar tutar, ${KBEK} saniyede bir açılır, operatör başına ${KHAK} haktır; kalkan açıkken ateş edilmez.`,
    'Mermi duvara dörtte bir, ağır makineli ve zırh delici yarım, C4 ve roket tam hasar verir. Dört duvarı da yıkılan bina harabe olur, işlevi biter.',
    'İç salonda düşmansız 5 saniye duran ekip binayı ele geçirir: mafyanın o binadan aldığı destek kesilir, ekip bir kerelik ödül alır. Mafya da aynı yolla geri alır.',
    'Mafya teknolojisini uzaktan kullanır: önce bina ve alan seçer, sonra teknolojiye basar. Dron ve Predator Drone Hangarı ister. Düşen koruma teknolojisini kullanmayı sürdürür.',
    'Patron başka binaya geçerken önce tüneli, yoksa zırhlı aracı kullanır: 5,5 saniye, 18 saniyede bir. Tünel görünmez, araç görünür. İkisi de yoksa sokaktan yürür.',
    'Patronun yeri gizlidir. Görülünce ya da 20 saniyede bir gelen telsiz iziyle bulunduğu bina söylenir. Sahte telsiz bu izi yanıltır.',
    'Düşen her operatör mafyaya yarar: teknoloji 6 saniye erken hazırlanır, patron 40 can toplar, hasarlı bir bina 60 onarılır.',
    'Ekran okuyucuyla ortadaki alanda tek parmak yeter: dokunmak ateş, sola ve sağa çekmek hedef değiştirme, aşağı çekmek siper, yukarı çekmek ekipte kalkan, mafyada silah değiştirmedir. Aynı işler alttaki düğmelerde de vardır.',
    'Bağlantısı kopan ya da uygulamadan çıkan oyuncunun yerine dönene kadar bot oynar.',
  ],
  cesitler: [
    ...BINA.map((x) => [`Bina: ${x.ad}`, `${x.alan.map((a, i) => `${a} ${x.can[i]}`).join(', ')}. Mafyadayken: ${x.m}. Ekip ele geçirince: ${x.e}.`]),
    ...EKIPSIL.map((x) => [`Ekip silahı: ${SILAH[x].ad}`, `${yuvaSoz(x)}.`]), ...EKIPESYA.map((x) => [`Ekip eşyası: ${ESYA[x][0]}`, `${yuvaSoz(x)}.`]), ...MAFTEK.map((x) => [`Teknoloji: ${TEKNO[x][0]}`, `${yuvaSoz(x)}.`]), ...MAFTAK.map((x) => [`Mafya: ${yuvaAd(x)}`, `${yuvaSoz(x)}.`]),
  ],
  ayarlar: [
    { id: 'sure', ad: 'Süre', v: '10', secenekler: [['8', '8 dakika'], ['10', '10 dakika'], ['12', '12 dakika']] },
    { id: 'rol', ad: 'Kim mafya', v: 'sira', secenekler: [['sira', 'Her oyunda değişir'], ['kuran', 'Masayı kuran'], ['diger', 'Öbür taraf']] },
  ],
  kur(b) {
    const m = b.m, kuran = Math.max(0, m.koltuklar.findIndex((x) => x.ad === m.kuran)) % 2, r = b.ayar.rol, mafya = r === 'kuran' ? kuran : r === 'diger' ? 1 - kuran : m.sonMafya === undefined ? 1 - kuran : 1 - m.sonMafya; m.sonMafya = mafya;
    Object.assign(b.d, { asama: 'sec', mafya, s: Array.from({ length: b.n }, () => ({ yuva: [] })), hn: Array(b.n).fill(0), sira: 0 });
    b.yaz(`${b.ad(mafya)} patron.`, 'dagit', Object.fromEntries(b.d.s.map((_, k) => [k, { Ekip: 'Sen ekiptesin.', Patron: 'Sen patronsun.', Koruma: 'Sen patronun korumasısın.' }[rol(b.d, k)]])));
  },
  eszaman: (d, k) => d.asama === 'sec' && !!d.s[k] && d.s[k].yuva.length < 4,
  hamleler(d, k) { if (d.asama !== 'sec' || !d.s[k] || d.s[k].yuva.length >= 4) return []; return [...(d.s[k].yuva.length ? [] : [{ k: 'hazir' }]), ...havuz(d, k).map((x) => ({ k: 'yuva', x }))]; },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k]; d.hn[k]++; if (h.k === 'hazir') { s.yuva = hazir(d, k).slice(); b.ozel(k, 'Hazır kurulum seçildi.', 'dagit'); } else { s.yuva.push(h.x); b.ozel(k, `${yuvaAd(h.x)} seçildi.`, 'dagit'); }
    const i = d.s.findIndex((x) => x.yuva.length < 4); if (i < 0) basla(b); else d.sira = i;
  },
  bot(b, k) { const l = this.hamleler(b.d, k); return l[0].k === 'hazir' && b.r() < 0.35 ? l[0] : b.sec(l.filter((h) => h.k !== 'hazir')); },
  gorunum(b, k) {
    const d = b.d, c = d.c, oyuncular = d.s.map((s, i) => `${rol(d, i).toLocaleLowerCase('tr')}${d.asama === 'sec' && s.yuva.length >= 4 ? ', hazır' : ''}`);
    if (d.asama === 'baskin') return { surus: 'patron', durum: 'Baskın sürüyor', oyuncular, bilgi: '', eylemler: [], bolgeler: [{ ad: 'Baskın', tur: 'liste', adsiz: true, ogeler: [{ id: 1, e: 'Patronun canı', deger: `${Math.ceil(c.U.find((u) => u.pat).can)}` }, { id: 2, e: 'Kalan operatör', deger: `${c.U.filter((u) => u.w === 'e').reduce((t, u) => t + u.hak, 0)}` }, { id: 3, e: 'Kalan süre', deger: sure(Math.max(0, c.sure - c.t)) || '0' }] }] };
    const benim = this.eszaman(d, k), s = d.s[k], l = benim ? this.hamleler(d, k) : [], n = s ? s.yuva.length : 0, e = s && taraf(d, k) === 'e';
    return { durum: d.asama === 'bitti' ? '' : benim ? (e ? ['İlk silahını seç', 'İkinci silahını seç', 'İlk eşyanı seç', 'İkinci eşyanı seç'] : ['İlk teknolojini seç', 'İkinci teknolojini seç', 'Silahını ya da taktiğini seç', 'İkinci silahını ya da taktiğini seç'])[n] : 'Öbür oyuncular seçiyor', oyuncular, bilgi: '', eylemler: [], bolgeler: l.length ? [{ ad: 'Seçenekler', tur: 'liste', adsiz: true, ogeler: l.map((h) => ({ id: h.k === 'hazir' ? 'hazir' : `y${n}${h.x}`, e: h.k === 'hazir' ? 'Hazır kurulum' : yuvaAd(h.x), deger: h.k === 'hazir' ? hazir(d, k).map(yuvaAd).join(', ') : yuvaSoz(h.x), h })) }] : [], basa: benim ? `sec${n}` : undefined };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'baskin',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bl = d.s.map((_, k) => k).filter((k) => botMu(k)); let ol = []; c.art = (c.art || 0) + sn;
    while (c.art >= DT - 1e-9 && !c.bitti) { c.art -= DT; bl.forEach((k) => botOyna(c, k, b.m.koltuklar[k].zorluk ?? 1)); adim(c); if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; } }
    for (const o of ol) if (IZLE[o.kod] && o.kime === undefined) b.izle(`${IZLE[o.kod](o.p || {})}.`, 'dagit');
    if (c.bitti) bitti(b); return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k, g); },
  canliGoster(d, k) { return goster(d.c, k); },
  canliOlay: (d, k, l) => { const w = taraf(d, k), u = d.c && d.c.U.find((x) => x.k === k), yb = u && (u.yol && !u.yol.ic ? u.yol.b : u.b); return l.filter((o) => o.kime === undefined || o.kime === k || o.kime === w).map(({ no, kod, p, ses }) => ({ no, kod, ...(p ? { p } : {}), ...(ses ? { ses } : {}), ...(p && p.b !== undefined && p.b !== yb ? { uz: 1 } : {}) })); },
  canliDevam(d) { d.c.dur = 2; d.c.ol = []; },
};
