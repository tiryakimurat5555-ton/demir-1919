// Masa çekirdeği: bütün oyunların ortak kuralları (koltuklar, sıra, olay duyuruları, hamle denetimi).
// Saf JavaScript'tir; telefonda da sunucuda da aynı dosya çalışır. Masa düz bir JSON nesnesidir.
//
// Oyun modülü sözleşmesi:
//   id, ad, tur, ozet, kurallar[], cesitler? [[ad, metin]], enAz, enCok, kisi? (önerilen sayı), sayilar?, ayarlar[] (goster?(ayar, n): türe göre gizlenir)
//   kur(b)            b.d içine başlangıç durumunu yazar; b.d.sira sıradaki koltuk
//   hamleler(d,k,b)   k koltuğunun yapabileceği hamleler (düz nesneler)
//   dogrula(b,k,h)    (isteğe bağlı) seçimli hamlelerin denetimi: hata metni, '' (geçerli) ya da undefined (listeye bak)
//   oyna(b,k,h)       hamleyi uygular; b.yap / b.yaz / b.ozel ile duyurur; bitince b.bitir(puanlar)
//                     el ya da tur bitip yenisi kurulmadan hemen önce b.ara('el'): sunucu yenisini TUR_ARASI saniye bekletir
//   bot(b,k,zorluk)   bilgisayarın hamlesi
//                     gorunum.kisa: sıra gelince okunan kısa söz ('' → yalnız "Sıra sende"); az önce okunanı yineleme
//   eszaman?(d,k)     herkesin aynı anda oynadığı oyun: k bu turda hâlâ oynayabilir mi. d.hn koltuk başına hamle sayacı, d.sira oynamamış ilk koltuk
//   gorunum(b,k)      k koltuğunun GÖREBİLECEĞİ her şey (gizli bilgi buraya konmaz)
import { buyuk } from './dil';
import { oyunBul } from '../oyunlar';

const OLAY_SINIRI = 160;

export function yeniMasa({ id, oyun, kuran, ayar, acik = true, tohum }) {
  const o = oyunBul(oyun);
  const a = {};
  for (const s of o.ayarlar || []) a[s.id] = s.v;
  return {
    id, oyun, kuran, acik, ayar: { ...a, ...ayar }, tohum: tohum >>> 0 || 1,
    durum: 'bekliyor', koltuklar: [], d: null, olaylar: [], no: 0, hamleNo: 0, sonuc: null, sohbet: [], sohbetNo: 0,
  };
}

function rasgele(m) {
  m.tohum = (m.tohum + 0x6d2b79f5) >>> 0;
  let t = m.tohum;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Ortak metinde kendi adı geçen oyuncuya göre düzeltir: "Yaman Murat oyuncusundan aldı" → "Yaman senden aldı"
const harfMi = (c) => !!c && (c.toLowerCase() !== c.toUpperCase() || /[0-9_]/.test(c));
export function banaGore(metin, ad) {
  if (!metin || !metin.includes(ad)) return metin;
  const l = metin.split(ad);
  let s = l[0];
  for (let i = 1; i < l.length; i++) s += (harfMi(s[s.length - 1]) || harfMi(l[i][0]) ? ad : '\u0001') + l[i];
  s = s.replace(/(^|[.!?] )\u0001/g, '$1\u0002\u0001').replace(/\u0001 oyuncusundan/g, 'senden').replace(/\u0001 oyuncusunda/g, 'sende').replace(/\u0001 oyuncusunun/g, 'senin').replace(/\u0001 oyuncusunu/g, 'seni').replace(/\u0001 oyuncusuna/g, 'sana')
    .replace(/\u0001 ([^.\u0001]*)başlıyor\./g, 'sen $1başlıyorsun.').replace(/\u0001 açıyor/g, 'sen açıyorsun').replace(/\u0001/g, 'sen');
  return s.replace(/\u0002(.)/g, (_, h) => buyuk(h)); // \u0002: cümle başı
}
const eksi = (s) => s && s.replace(/(^|[ (])-(\d)/g, '$1eksi $2');

export function baglam(m) {
  // sus: true → kimseye, 'diger' → yalnız yapanın kendisine okunur; "Olan bitenler" içinde hep durur
  const olay = (metin, ses, kim, ozel, sus) => {
    m.olaylar.push({ no: ++m.no, m: metin, ses, kim, ozel, sus });
    if (m.olaylar.length > OLAY_SINIRI) m.olaylar.splice(0, m.olaylar.length - OLAY_SINIRI);
  };
  const b = {
    m,
    get d() { return m.d; },
    set d(v) { m.d = v; },
    n: m.koltuklar.length,
    ayar: m.ayar,
    r: () => rasgele(m),
    tam: (n) => Math.floor(rasgele(m) * n),
    sec: (a) => a[Math.floor(rasgele(m) * a.length)],
    karistir: (a) => {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rasgele(m) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    ad: (k) => m.koltuklar[k].ad,
    // Herkese aynı metin
    yaz: (metin, ses, ozel) => olay(buyuk(metin), ses, undefined, ozel),
    // "Murat kupa 5 oynadı" / kendisine "Kupa 5 oynadın". Metin -dı ile biten fiille bitmeli; "geçti ve bitirdi" → "geçtin ve bitirdin"
    yap: (k, metin, ses, kendine, sus) => olay(`${m.koltuklar[k].ad} ${metin}.`, ses, k, { [k]: buyuk(kendine || metin.replace('sırasını', 'sıranı').replace('filosunu', 'filonu').replace(/([dt][ıiuü])(?= ve |, |: |$)/g, '$1n')) + '.' }, sus),
    // Yalnız bir koltuğun duyacağı bilgi
    ozel: (k, metin, ses, sus) => olay(null, ses, k, { [k]: metin }, sus),
    // Canlı oyunda yalnız izleyenlerin duyacağı; oyuncular kendi ekranında başka sözle duyar
    izle: (metin, ses) => { olay(buyuk(metin), ses); m.olaylar[m.olaylar.length - 1].izle = 1; },
    // Bir tur bitti, yenisi kuruluyor. Yeni turun olayları (no'su bundan büyük olanlar) ve kartları ara bitene dek kimseye gitmez
    ara: (ad, oy) => { m.ara = { ad, bas: m.hamleBas || 0, no: m.no, hazir: [], ...(oy ? { oy } : {}) }; }, // oy: arada oyuncu satırında yazacaklar
    sonraki: (k, adim = 1) => (((k + adim) % b.n) + b.n) % b.n,
    // puanlar: koltuk başına sayı; buyukIyi=false ise düşük puan kazanır
    bitir: (puanlar, { buyukIyi = true, birim = 'puan', takim, guc, notlar, ortak } = {}) => {
      // ortak: herkes aynı taraftadır (Makinist); 'evet' birlikte kazandılar, 'hayir' kaybettiler, 'puan' yalnız puan topladılar
      // guc: sıralama puanlardan başka bir ölçüye göreyse (elenme sırası gibi), büyük olan önde
      const g = (x) => (guc ? guc[x.k] : buyukIyi ? x.p : -x.p);
      const sirali = puanlar.map((p, k) => ({ k, p })).sort((x, y) => g(y) - g(x));
      // notlar: puanı olmayan oyunlarda sonuç satırında yazan söz ("elenen", "son kalan")
      if (notlar) sirali.forEach((s) => { s.not = notlar[s.k]; });
      let yer = 0;
      sirali.forEach((s, i) => { if (i === 0 || g(s) !== g(sirali[i - 1])) yer = i + 1; s.yer = yer; });
      m.sonuc = { siralama: sirali, birim, takim: !!takim, berabere: !ortak && sirali.every((s) => s.yer === 1), ...(ortak ? { ortak } : {}) };
      if (ortak === 'hayir') sirali.forEach((s) => { s.yer = 2; });
      m.durum = 'bitti';
      m.d.sira = -1;
      const kazanan = sirali.filter((s) => s.yer === 1);
      if (ortak) olay(ortak === 'evet' ? 'Oyun bitti. Kazandınız!' : ortak === 'hayir' ? 'Oyun bitti. Kaybettiniz.' : 'Oyun bitti.', 'bitis');
      else if (m.sonuc.berabere) olay('Oyun berabere bitti.', 'bitis');
      else {
        const adlar = kazanan.map((s) => m.koltuklar[s.k].ad).join(' ve ');
        const ozel = {};
        m.koltuklar.forEach((_, k) => { ozel[k] = kazanan.some((s) => s.k === k) ? 'Oyun bitti. Kazandın!' : `Oyun bitti. ${adlar} kazandı.`; });
        olay(`Oyun bitti. ${adlar} kazandı.`, 'bitis', kazanan[0].k, ozel);
      }
    },
  };
  return b;
}

export function baslat(m) {
  const o = oyunBul(m.oyun);
  const n = m.koltuklar.length;
  if (n < o.enAz || n > o.enCok || (o.sayilar && !o.sayilar.includes(n))) return 'Bu oyuncu sayısıyla başlanamaz.';
  m.durum = 'oynaniyor';
  m.sonuc = null;
  delete m.ara;
  m.hamleNo = 0;
  m.d = { sira: 0 };
  o.kur(baglam(m));
  return '';
}

const ayni = (a, b) => {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  const x = Object.keys(a), y = Object.keys(b);
  return x.length === y.length && x.every((k) => ayni(a[k], b[k]));
};

// Hamleyi denetler ve uygular. Dönen değer: '' ya da kullanıcıya gösterilecek hata.
export function hamleYap(m, k, h) {
  if (m.durum !== 'oynaniyor') return 'Oyun şu anda oynanmıyor.';
  const o = oyunBul(m.oyun);
  const b = baglam(m);
  if (!h || typeof h !== 'object') return 'Geçersiz hamle.';
  // Sıra beklemeyen kişisel düzenlemeler (ıstaka dizme gibi)
  if (o.serbest && o.serbest(b, k, h)) return '';
  if (m.d.sira !== k && !(o.eszaman && o.eszaman(m.d, k))) return 'Sıra sende değil.';
  let hata = o.dogrula ? o.dogrula(b, k, h) : undefined;
  if (hata === undefined) hata = o.hamleler(m.d, k, b).some((x) => ayni(x, h)) ? '' : 'Bu hamle şu anda yapılamaz.';
  if (hata) return hata;
  delete m.ara; // arayı sunucu tutar; sunucusuz oynatılan masada (sınama) beklenmez
  m.hamleNo++;
  m.hamleBas = m.no;
  o.oyna(b, k, h);
  return '';
}

// Hamlenin ekrandaki adı: "At g1, f3", "Kupa 5", "Seçilenleri ayır: 1, 1"
export function hamleAdi(g, h) {
  const kap = Object.keys(h).filter((x) => x !== 'sec').reduce((a, x) => ({ ...a, [x]: h[x] }), {});
  const bul = (l) => { for (const o of l || []) { if (o.h && !o.girdi && (ayni(o.h, h) || (!o.secimli && ayni(o.h, h)))) return o.kisa || o.harf || o.e; if (o.secenek) { const y = bul(o.secenek); if (y) return y.startsWith(o.e) ? y : `${o.e}: ${y}`; } } return null; };
  for (const b of g.bolgeler) {
    const git = (b.gidis || []).find((x) => (x.h && ayni(x.h, h)) || (x.secenek || []).some((q) => ayni(q.h, h)));
    if (git) { const k = (b.hucreler || []).find((x) => x.id === git.a); return `${k ? k.kisa : git.a === 25 ? 'Kırık pul' : `${git.a}. hane`}, ${git.e}`; }
    const y = bul(b.ogeler) || bul(b.hucreler) || bul(b.sutunlar) || bul(b.benim);
    if (y) return y;
  }
  for (const x of g.eylemler || []) {
    if (x.girdi && h[x.alan] !== undefined) return `${x.e}: ${h[x.alan]}`;
    if (x.secimli && h.sec && ayni(x.h, kap)) { const b = g.bolgeler.find((q) => q.coklu); const ad = h.sec.map((i) => (b.ogeler.find((q) => q.id === i) || {}).e); return `${x.e}: ${ad.length ? ad.join(', ') : 'hiçbiri'}`; }
  }
  return bul(g.eylemler);
}

// Zor bilgisayarın bu koltukta oynayacağı hamle; masaya dokunmaz
export function ipucu(m, k) {
  const c = JSON.parse(JSON.stringify(m)), o = oyunBul(m.oyun), b = baglam(c);
  return hamleAdi(o.gorunum(baglam(m), k), o.bot(b, k, 2));
}

export function botHamlesi(m) {
  { const o = oyunBul(m.oyun); if (o.canli && o.canli(m.d)) return void o.canliAdim(baglam(m), 1, () => true); } // sunucusuz oynatılan masa: iki arabayı da bot sürer
  const k = m.d.sira;
  const o = oyunBul(m.oyun);
  const b = baglam(m);
  const h = o.bot(b, k, m.koltuklar[k].zorluk ?? 1);
  const hata = hamleYap(m, k, h);
  if (hata) {
    // Botun hamlesi reddedilirse oyun takılmasın: ilk geçerli hamleyi oyna
    m.botHatasi = `${m.oyun}: ${hata} ${JSON.stringify(h)}`;
    const l = o.hamleler(m.d, k, b);
    if (l.length) hamleYap(m, k, l[0]);
  }
}

// İki tur arasında ekrana giden (yalnız sunucu arayı başlattıysa, yani m.ara.son varsa): biten turda olanlar ve puanlar. Yeni turdan hiçbir şey sızmaz.
// sira bilerek başkasını gösterir: eski uygulama sürümü "Sıra sende" demesin.
// Oyuncunun satırından yalnız toplam kalır; "7 kart", "0 el" yeni turundur
const arada = (x) => x.split(', ').filter((y) => /^((aldığı )?-?\d+ (puan|jeton|zar|oyun|tur|sayı|ceza|maç)|aldığı \d+ el|elendi|elenen)$/.test(y)).join(', ');
// Elenen oyuncu yeni eli beklemez: düğmesi çıkmaz, öbürleri hazır olunca ondan cevap beklenmez
export const elendiMi = (m, k) => { const d = m.d || {}; return !!((d.s && d.s[k] && d.s[k].elendi) || (Array.isArray(d.elendi) && d.elendi[k]) || (m.oyun === 'yalanci' && d.adet && d.adet[k] === 0)); };
const oynayanInsan = (m) => m.koltuklar.some((q, i) => q.h && !q.ayrildi && !q.vekil && !elendiMi(m, i));
function araGorunumu(m, g, k) {
  const a = m.ara, n = m.koltuklar.length;
  g.olaylar = g.olaylar.filter((x) => x.no <= a.no); g.no = a.no; g.sira = k < 0 ? -1 : (k + 1) % n;
  g.ara = { ad: a.ad, son: a.son || 0, hazir: a.hazir.includes(k) || undefined };
  const olan = g.olaylar.filter((x) => x.no > a.bas && !x.sus);
  g.g = { durum: `Yeni ${a.ad} birazdan başlıyor`, kisa: '', oyuncular: a.oy || g.g.oyuncular.map(arada), bilgi: '',
    bolgeler: [{ ad: `Biten ${a.ad}`, tur: 'liste', adsiz: true, ogeler: olan.map((x) => ({ id: x.no, e: x.m })) }],
    eylemler: k < 0 || a.hazir.includes(k) || (elendiMi(m, k) && oynayanInsan(m)) ? [] : [{ e: 'Beklemeden başla', h: { k: 'araGec' }, ana: true }] };
  return g;
}

// Eşzamanlı oyunda (modülde eszaman(d, k): k bu turda hâlâ oynayabilir mi) her oyuncu sıra kendisindeymiş gibi oynar; hamle sayacı da kişiye özeldir,
// yoksa başkasının hamlesi açık paneli kapatır, dokunuşu gecikmiş saydırır
export const hamleNosu = (m, k) => (m.d && m.d.hn && m.d.hn[k] !== undefined ? m.d.hn[k] + (m.durum === 'bitti' ? 1e6 : 0) : m.hamleNo);
const siraGoster = (m, k) => { const o = oyunBul(m.oyun); return o.eszaman && m.durum === 'oynaniyor' && o.eszaman(m.d, k) ? k : m.d.sira; };

// Bir oyuncunun ekranına gidecek her şey. Başkasının gizli bilgisi içermez.
export function masaGorunumu(m, k) {
  const g = {
    id: m.id, oyun: m.oyun, kuran: m.kuran, acik: m.acik, ayar: m.ayar, durum: m.durum, ben: k, sonuc: m.sonuc,
    hamleNo: hamleNosu(m, k), no: m.no, sohbet: m.sohbet,
    koltuklar: m.koltuklar.map((x) => ({ ad: x.ad, bot: !!x.bot, ayrildi: !!x.ayrildi })),
    olaylar: m.olaylar.filter((x) => !x.izle && (x.m || (x.ozel && x.ozel[k]))).map((x) => ({ no: x.no, m: eksi(banaGore((x.ozel && x.ozel[k]) || x.m, m.koltuklar[k].ad)), ses: x.ses, ben: x.kim === k, sus: x.sus === true || (x.sus === 'diger' && x.kim !== k) || undefined })),
    sira: m.d ? siraGoster(m, k) : -1,
  };
  if (m.d) { g.g = oyunBul(m.oyun).gorunum(baglam(m), k); g.g.bilgi = eksi(banaGore(g.g.bilgi, m.koltuklar[k].ad)); }
  return m.ara && m.ara.son && m.durum === 'oynaniyor' ? araGorunumu(m, g, k) : g;
}

// İzleyicinin gördüğü: herkese açık olaylar, oyuncu satırları ve BÜTÜN koltukların aynı gördüğü bölgeler.
// Bir bölge tek bir koltukta bile farklıysa gizli bilgi taşıyor olabilir, gösterilmez.
const sade = (x) => (Array.isArray(x) ? x.map(sade) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => !['h', 'secenek', 'soru', 'pasif', 'dogrudan', 'gidis', 'ben'].includes(k)).map(([k, v]) => [k, sade(v)])) : x);
export function izleyiciGorunumu(m) {
  const g = {
    id: m.id, oyun: m.oyun, kuran: m.kuran, acik: m.acik, ayar: m.ayar, durum: m.durum, ben: -1, izleyici: true, sonuc: m.sonuc, hamleNo: m.hamleNo, no: m.no, sohbet: m.sohbet,
    koltuklar: m.koltuklar.map((x) => ({ ad: x.ad, bot: !!x.bot, ayrildi: !!x.ayrildi })),
    olaylar: m.olaylar.filter((x) => x.m).map((x) => ({ no: x.no, m: eksi(x.m), ses: x.ses, sus: x.sus ? true : undefined })), sira: m.d ? m.d.sira : -1,
  };
  if (m.d) {
    const o = oyunBul(m.oyun), n = m.koltuklar.length, b = baglam(m), v = m.koltuklar.map((_, k) => o.gorunum(b, k));
    const ortak = n > 1 ? v[0].bolgeler.filter((x) => !x.el && !x.coklu && !x.istaka).map(sade).filter((x) => { const y = JSON.stringify(x); return v.every((q) => q.bolgeler.some((z) => JSON.stringify(sade(z)) === y)); }) : [];
    g.g = { durum: v.every((x) => x.durum === v[0].durum) ? v[0].durum : '', oyuncular: v.map((_, k) => v[(k + 1) % n].oyuncular[k]), bolgeler: ortak, eylemler: [] };
  }
  return m.ara && m.ara.son && m.durum === 'oynaniyor' ? araGorunumu(m, g, -1) : g;
}
