// Masa çekirdeği: bütün oyunların ortak kuralları (koltuklar, sıra, olay duyuruları, hamle denetimi).
// Saf JavaScript'tir; telefonda da sunucuda da aynı dosya çalışır. Masa düz bir JSON nesnesidir.
//
// Oyun modülü sözleşmesi:
//   id, ad, tur, ozet, kurallar[], enAz, enCok, sayilar?, ayarlar[]
//   kur(b)            b.d içine başlangıç durumunu yazar; b.d.sira sıradaki koltuk
//   hamleler(d,k,b)   k koltuğunun yapabileceği hamleler (düz nesneler)
//   dogrula(b,k,h)    (isteğe bağlı) seçimli hamlelerin denetimi: hata metni, '' (geçerli) ya da undefined (listeye bak)
//   oyna(b,k,h)       hamleyi uygular; b.yap / b.yaz / b.ozel ile duyurur; bitince b.bitir(puanlar)
//   bot(b,k,zorluk)   bilgisayarın hamlesi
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

export function baglam(m) {
  const olay = (metin, ses, kim, ozel) => {
    m.olaylar.push({ no: ++m.no, m: metin, ses, kim, ozel });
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
    yaz: (metin, ses) => olay(buyuk(metin), ses),
    // "Murat kupa 5 oynadı" / kendisine "Kupa 5 oynadın". Metin -dı ile biten fiille bitmeli.
    yap: (k, metin, ses, kendine) => olay(`${m.koltuklar[k].ad} ${metin}.`, ses, k, { [k]: buyuk(kendine || metin.replace('sırasını', 'sıranı').replace('filosunu', 'filonu') + 'n') + '.' }),
    // Yalnız bir koltuğun duyacağı bilgi
    ozel: (k, metin, ses) => olay(null, ses, k, { [k]: metin }),
    sonraki: (k, adim = 1) => (((k + adim) % b.n) + b.n) % b.n,
    // puanlar: koltuk başına sayı; buyukIyi=false ise düşük puan kazanır
    bitir: (puanlar, { buyukIyi = true, birim = 'puan', takim, guc } = {}) => {
      // guc: sıralama puanlardan başka bir ölçüye göreyse (elenme sırası gibi), büyük olan önde
      const g = (x) => (guc ? guc[x.k] : buyukIyi ? x.p : -x.p);
      const sirali = puanlar.map((p, k) => ({ k, p })).sort((x, y) => g(y) - g(x));
      let yer = 0;
      sirali.forEach((s, i) => { if (i === 0 || g(s) !== g(sirali[i - 1])) yer = i + 1; s.yer = yer; });
      m.sonuc = { siralama: sirali, birim, takim: !!takim, berabere: sirali.every((s) => s.yer === 1) };
      m.durum = 'bitti';
      m.d.sira = -1;
      const kazanan = sirali.filter((s) => s.yer === 1);
      if (m.sonuc.berabere) olay('Oyun berabere bitti.', 'bitis');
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
  if (m.d.sira !== k) return 'Sıra sende değil.';
  let hata = o.dogrula ? o.dogrula(b, k, h) : undefined;
  if (hata === undefined) hata = o.hamleler(m.d, k, b).some((x) => ayni(x, h)) ? '' : 'Bu hamle şu anda yapılamaz.';
  if (hata) return hata;
  m.hamleNo++;
  o.oyna(b, k, h);
  return '';
}

export function botHamlesi(m) {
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

// Bir oyuncunun ekranına gidecek her şey. Başkasının gizli bilgisi içermez.
export function masaGorunumu(m, k) {
  const g = {
    id: m.id, oyun: m.oyun, kuran: m.kuran, acik: m.acik, ayar: m.ayar, durum: m.durum, ben: k, sonuc: m.sonuc,
    hamleNo: m.hamleNo, no: m.no, sohbet: m.sohbet,
    koltuklar: m.koltuklar.map((x) => ({ ad: x.ad, bot: !!x.bot, zorluk: x.zorluk, ayrildi: !!x.ayrildi })),
    olaylar: m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])).map((x) => ({ no: x.no, m: (x.ozel && x.ozel[k]) || x.m, ses: x.ses, ben: x.kim === k })),
    sira: m.d ? m.d.sira : -1,
  };
  if (m.d) g.g = oyunBul(m.oyun).gorunum(baglam(m), k);
  return g;
}

// İzleyicinin gördüğü: herkese açık olaylar, oyuncu satırları ve BÜTÜN koltukların aynı gördüğü bölgeler.
// Bir bölge tek bir koltukta bile farklıysa gizli bilgi taşıyor olabilir, gösterilmez.
const sade = (x) => (Array.isArray(x) ? x.map(sade) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => !['h', 'secenek', 'soru', 'pasif', 'dogrudan', 'gidis', 'ben'].includes(k)).map(([k, v]) => [k, sade(v)])) : x);
export function izleyiciGorunumu(m) {
  const g = {
    id: m.id, oyun: m.oyun, kuran: m.kuran, acik: m.acik, ayar: m.ayar, durum: m.durum, ben: -1, izleyici: true, sonuc: m.sonuc, hamleNo: m.hamleNo, no: m.no, sohbet: m.sohbet,
    koltuklar: m.koltuklar.map((x) => ({ ad: x.ad, bot: !!x.bot, zorluk: x.zorluk, ayrildi: !!x.ayrildi })),
    olaylar: m.olaylar.filter((x) => x.m).map((x) => ({ no: x.no, m: x.m, ses: x.ses })), sira: m.d ? m.d.sira : -1,
  };
  if (m.d) {
    const o = oyunBul(m.oyun), n = m.koltuklar.length, b = baglam(m), v = m.koltuklar.map((_, k) => o.gorunum(b, k));
    const ortak = n > 1 ? v[0].bolgeler.filter((x) => !x.el && !x.coklu && !x.istaka).map(sade).filter((x) => { const y = JSON.stringify(x); return v.every((q) => q.bolgeler.some((z) => JSON.stringify(sade(z)) === y)); }) : [];
    g.g = { durum: v.every((x) => x.durum === v[0].durum) ? v[0].durum : '', oyuncular: v.map((_, k) => v[(k + 1) % n].oyuncular[k]), bolgeler: ortak, eylemler: [] };
  }
  return g;
}
