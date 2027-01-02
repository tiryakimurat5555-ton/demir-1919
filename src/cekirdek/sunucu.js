// Masabaşı sunucu çekirdeği: hesap, lobi, masa, sohbet, arkadaşlık. Saf JavaScript.
// Telefonda YerelSunucu bunun içinde tek oturumla çalışır; internet sunucusu kurulunca aynı sınıf
// orada çok oturumla çalışacak. Bağlantı türünü bilmez: istek(oturum, ad, veri) alır, gonder(oturum, tur, veri) ile iletir.
import { kucukHarf } from './dil';
import { oyunBul, OYUNLAR } from '../oyunlar';
import { ulkeAdi } from '../veri/ulkeler';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, hamleNosu, izleyiciGorunumu, ipucu, elendiMi, baglam } from './masa';

export const BOT_ADLARI = ['Defne', 'Kerem', 'Nehir', 'Aras', 'Zeynep', 'Toprak', 'Leyla', 'Ozan', 'İpek', 'Deniz', 'Selim', 'Yaman'];
export const HIZLAR = { yavas: 3200, normal: 1900, hizli: 900 };
// Ekran okuyucu son olanları bitirmeden bot oynarsa sözler kuyrukta birikir, hamleler gitgide geç duyulur: bot uzun sözün harf sayısı kadar da bekler
const HARF = { yavas: 75, normal: 60, hizli: 45 };
export const sozBekle = (m) => { const n = m.olaylar.filter((x) => x.no > (m.sozNo || 0) && x.sus !== true && !x.izle).reduce((t, x) => t + (x.m || '').length, 0); m.sozNo = m.no; return Math.min(9000, n * (HARF[m.hiz] || HARF.normal)); };
export const BILDIRIM_TURLERI = ['mesaj', 'davet', 'istek', 'kayit'];
const KISA_ARKA = 3000; // arka plana geçişten sonra bu kadar çabuk kopan bağlantı: uygulama kapatıldı
const KAPANMA = 600; // saniye: bağlantısı kopup dönmeyen oyuncu masadan kalkar, boş kalan masa kapanır
const AD_KURALI = /^(?=.*[^_-])[A-Za-z0-9_çğıöşüÇĞİÖŞÜâîûÂÎÛ-]{3,16}$/;
const kucuk = (s) => kucukHarf(String(s || '').trim());
const o_canli = (m) => { const o = oyunBul(m.oyun); return !!(o.canli && o.canli(m.d)); };
export const TURLAR = ['Çeyrek final', 'Yarı final', 'Final'];
export const turnuvaOyunlari = () => OYUNLAR.filter((o) => !o.ortak && o.enAz <= 2 && o.enCok >= 2 && (!o.sayilar || o.sayilar.includes(2)));
export const seviye = (p) => Math.floor(Math.sqrt((p || 0) / 40)) + 1;
export const seviyePuani = (s) => 40 * (s - 1) ** 2;

class Hata extends Error {}
const olmaz = (m) => { throw new Hata(m); };
const yazi = (m) => String(m || '').replace(/\s+/g, ' ').trim().slice(0, 200) || olmaz('Boş mesaj gönderilemez.');

export class SunucuCekirdegi {
  // ozet(parola, tuz) → Promise<metin>; kaydet(durum) kalıcı kayıt; rasgeleMetin() kimlik üretir
  constructor({ ozet, kaydet, gonder, rasgeleMetin, simdi = () => Date.now(), sonra = (f, ms) => setTimeout(f, ms), iptal = (i) => clearTimeout(i), kopmaBekle = 0, turArasi = 0, durum, mailGonder = null, bildirimGonder = null, sesDeposu = null }) {
    // turArasi: el ya da tur bitince yenisi kaç saniye sonra başlasın
    // kopmaBekle: süren oyunda bağlantısı kopanın yerine kaç saniye sonra bot geçsin (0: telefon içi sunucu, kopma yoktur)
    Object.assign(this, { ozet, kaydet, gonder, rasgeleMetin, simdi, sonra, iptal, kopmaBekle, turArasi, mailGonder, bildirimGonder, sesDeposu }); this.arka = new Map(); this.sonBildirim = {}; // bildirimGonder([{to, title, body, data}]): telefon bildirimi; sesDeposu {koy, al, sil}; arka: uygulaması arka planda olan oturumlar
    // mailGonder({kime, konu, metin}) → Promise; yoksa mail yollanamaz
    this.salon = (durum && durum.salon) || [];
    this.hiz = {}; this.yolda = {};
    this.hesaplar = (durum && durum.hesaplar) || {};
    for (const x of Object.values(this.hesaplar)) { x.gelen = x.gelen || []; x.giden = x.giden || []; }
    this.belirtecler = (durum && durum.belirtecler) || {};
    this.masalar = (durum && durum.masalar) || {};
    // Listeden çıkarılmış oyunun açık masası sürdürülemez
    for (const id in this.masalar) if (!oyunBul(this.masalar[id].oyun)) delete this.masalar[id];
    this.sikayetler = (durum && durum.sikayetler) || [];
    this.oturumlar = {}; // oturum → hesap anahtarı
    this.saat = {}; this.kopSaat = {}; this.canliAn = {};
    this.cagrilar = {}; // kayıtlı oyuna çağrılar: yalnız bellekte durur, cevap gelince ya da süre dolunca silinir
  }

  dok() { return { hesaplar: this.hesaplar, belirtecler: this.belirtecler, masalar: this.masalar, sikayetler: this.sikayetler, salon: this.salon }; }
  yaz() { this.kaydet(this.dok()); }

  // Süren oyundan ayrılanın koltuğuna gerçek bir bot oturur. Ayrılan dönerse izler; botun yerine onu ancak masayı kuran geçirir
  botaBirak(m, i) { const b = this.botYap(m); b.insandi = true; return (m.koltuklar[i] = b); }

  async istek(oturum, ad, veri = {}) {
    try {
      const f = Object.hasOwn(ISTEK, ad) ? ISTEK[ad] : null;
      if (!f) olmaz('Bilinmeyen istek.');
      const ben = this.oturumlar[oturum];
      if (!ACIK.has(ad) && !(ben && this.hesaplar[ben])) olmaz('Önce giriş yapmalısın.');
      const y = await f.call(this, veri || {}, ben, oturum);
      return { tamam: true, veri: y === undefined ? null : y };
    } catch (e) {
      if (!(e instanceof Hata)) console.warn('sunucu', ad, e);
      return { tamam: false, hata: e instanceof Hata ? e.message : 'Beklenmeyen bir sorun oldu, yeniden dene.' };
    }
  }

  // nasil: 'kapandi' (telefon bağlantıyı kapattı), 'sessiz' (ses kesildi, sunucu kapattı), 'cikis' (hesaptan çıktı)
  koptu(oturum, nasil = 'kapandi') {
    const h = this.oturumlar[oturum], arka = this.arka.get(oturum);
    delete this.oturumlar[oturum]; this.arka.delete(oturum);
    if (!h || this.cevrimici(h)) return; // aynı hesap yeni bağlantıyla dönmüş
    this.ayrilis(h, arka, nasil);
    this.izlemeBirak(h);
    for (const c of Object.values(this.cagrilar)) if (c.isteyen === h || c.oyuncular.includes(h)) this.cagriBitir(c, `${this.hesaplar[h] ? this.hesaplar[h].ad : 'Oyuncu'} çevrimdışı oldu, kayıtlı masa açılmadı.`);
    this.arkadasaHaber(h); this.lobiHaber();
    const m = this.masasi(h);
    if (m) { this.zamanla(m); if (this.masalar[m.id]) this.masaIlet(m); this.yaz(); }
  }
  // Çıktı mı, yoksa başka uygulamada mı? Uygulama kapanınca telefon bağlantıyı hemen kapatır; başka uygulamaya geçince uygulama önce haber verir,
  // sonra telefon onu uyutur ve bağlantı susar. iPhone uyuttuğu uygulamanın bağlantısını kendisi de kapatabilir, o zaman ancak ilk saniyelerdeki kapanış kesin çıkıştır.
  ayrilis(h, arka, nasil) {
    const uzakta = !!arka && nasil !== 'cikis' && (nasil === 'sessiz' || (arka.p !== 'android' && this.simdi() - arka.an > KISA_ARKA));
    const ms = nasil === 'cikis' ? 0 : uzakta ? KAPANMA * 1000 : arka ? 3000 : nasil === 'sessiz' ? 30000 : 15000;
    this.yoldaSil(h);
    if (ms) this.yolda[h] = { son: this.simdi() + ms, uzakta, saat: this.sonra(() => { delete this.yolda[h]; if (this.hesaplar[h] && !this.cevrimici(h)) this.arkadasaHaber(h); }, ms) };
  }
  yoldaSil(h) { if (this.yolda[h]) { this.iptal(this.yolda[h].saat); delete this.yolda[h]; } }
  // uzakta: başka uygulamada (bağlantısı açık da olsa kopmuş da olsa); gitti: gerçekten çıktı, arkadaşlarına ancak o zaman söylenir
  hali(h) {
    const o = Object.keys(this.oturumlar).filter((q) => this.oturumlar[q] === h), y = this.yolda[h], y2 = y && y.son > this.simdi() ? y : null;
    return o.length ? { uzakta: o.every((q) => this.arka.has(q)), gitti: false } : { uzakta: !!y2 && y2.uzakta, gitti: !y2 };
  }
  // Bağlanan oyuncuyu arkadaşlarına duyurur; çıktı sayılmadan dönen ve sunucu yeni açıldığında dönen duyurulmaz
  baglandi(h, yeni) {
    const y = this.yolda[h], donen = y && y.son > this.simdi();
    this.yoldaSil(h);
    this.arkadasaHaber(h); this.lobiHaber();
    if (yeni && !donen && !(this.simdi() - this.acilis < 60000)) for (const x in this.hesaplar) if (this.hesaplar[x].arkadas.includes(h) && !this.hesaplar[h].engel.includes(x)) this.ilet(x, 'arkadasGeldi', this.hesaplar[h].ad);
    const m = this.masasi(h);
    if (m) {
      const k = m.koltuklar[this.koltugu(m, h)];
      if (k.vekil) m.olaylar.push({ no: ++m.no, m: `${k.ad} geri döndü, yerine oynayan bot gitti.`, ses: 'katildi' });
      delete k.vekil; delete k.kopAn;
      this.zamanla(m); this.masaIlet(m); this.yaz();
    }
    const x = this.hesaplar[h];
    if (x.haber) { const soz = x.haber; delete x.haber; this.yaz(); this.sonra(() => this.ilet(h, 'duyuru', soz), 1500); }
  }
  // Bağlantısı kopan oyuncular. Süren oyunda, masada bağlı başka oyuncu varsa yerine bot geçer; kimse yoksa oyun bekler.
  // KAPANMA dolunca: bekleyen masadan kalkar (boş masa kapanır), herkesin gittiği süren oyun kayıtlı masalara taşınır
  kopanlar(m) {
    this.iptal(this.kopSaat[m.id]);
    if (!this.kopmaBekle) return;
    const an = this.simdi(), insan = m.koltuklar.filter((k) => k.h && !k.ayrildi), uzak = insan.filter((k) => !this.cevrimici(k.h));
    if (!uzak.length) return;
    uzak.forEach((k) => { k.kopAn = k.kopAn || an; });
    const kalan = (k, sn) => sn * 1000 - (an - k.kopAn), bagli = uzak.length < insan.length, suruyor = m.durum === 'oynaniyor', bekle = [];
    if (suruyor && bagli) for (const k of uzak) {
      if (k.vekil) continue;
      if (kalan(k, this.kopmaBekle) > 0) { bekle.push(kalan(k, this.kopmaBekle)); continue; }
      k.vekil = true;
      m.olaylar.push({ no: ++m.no, m: `${k.ad} geri dönmedi, yerine bot oynuyor.`, ses: 'ayrildi' });
    } else if (suruyor) {
      if (m.turnuva) return;
      const son = Math.max(...uzak.map((k) => kalan(k, KAPANMA)));
      if (son <= 0) return this.kayitaTasi(m);
      bekle.push(son);
    } else for (const k of uzak) {
      if (kalan(k, KAPANMA) > 0) { bekle.push(kalan(k, KAPANMA)); continue; }
      if (bagli) m.olaylar.push({ no: ++m.no, m: `${k.ad} geri dönmedi, masadan kalktı.`, ses: 'ayrildi' });
      this.masadanCik(m, k.h);
      if (!this.masalar[m.id]) return;
    }
    if (bekle.length) this.kopSaat[m.id] = this.sonra(() => { if (this.masalar[m.id]) { this.zamanla(m); if (this.masalar[m.id]) this.masaIlet(m); this.yaz(); } }, Math.min(...bekle));
  }
  kayitKopyasi(m) { const c = JSON.parse(JSON.stringify(m)); c.sohbet = []; c.izleyen = []; c.koltuklar.forEach((k) => { delete k.vekil; delete k.kopAn; }); return { id: this.rasgeleMetin().slice(0, 12), an: this.simdi(), m: c }; }
  kayitaTasi(m) {
    const x = this.hesaplar[m.kuranH];
    if (x) {
      x.kayitlar = [this.kayitKopyasi(m), ...(x.kayitlar || [])];
      for (const k of m.koltuklar) if (k.h && !k.ayrildi && this.hesaplar[k.h]) this.hesaplar[k.h].haber = `Yarım kalan ${oyunBul(m.oyun).ad} oyunun Kayıtlı masalar listende.`;
    }
    this.masaSil(m, 'İzlediğin masa kapandı.'); this.lobiHaber(); this.yaz();
  }
  hizSinir(h) {
    const an = this.simdi(), l = (this.hiz[h] = (this.hiz[h] || []).filter((x) => an - x < 10000));
    if (l.length >= 6) olmaz('Çok hızlı yazıyorsun, birkaç saniye bekle.');
    l.push(an);
  }
  engelli(a, b) { return this.hesaplar[a].engel.includes(b) || this.hesaplar[b].engel.includes(a); }
  // Karşı tarafın "kimler yazabilir ve davet edebilir" ayarı
  ulasir(ben, h) { const x = this.hesaplar[h]; return !this.engelli(ben, h) && (x.kimden === 'kimse' ? false : x.kimden === 'arkadas' ? x.arkadas.includes(ben) : true); }
  izledigi(h) { return Object.values(this.masalar).find((m) => (m.izleyen || []).includes(h)); }
  izlemeBirak(h) { const m = this.izledigi(h); if (m) { m.izleyen = m.izleyen.filter((x) => x !== h); this.siraSil(m, h); this.masaIlet(m); } }
  // Oyun sürerken izlemekten vazgeçen, oyun bitince boş yere oturmak için sıraya yazılır (m.oturacak)
  siraSil(m, h) { if (m.oturacak) m.oturacak = m.oturacak.filter((x) => x !== h); }
  otur(m, h) { const x = this.hesaplar[h]; m.izleyen = m.izleyen.filter((q) => q !== h); this.siraSil(m, h); m.koltuklar.push({ ad: x.ad, h, simge: x.simge }); }
  masaSil(m, neden) { (m.izleyen || []).forEach((h) => this.ilet(h, 'cikarildin_masa', neden)); this.iptal(this.saat[m.id]); this.iptal(this.kopSaat[m.id]); delete this.canliAn[m.id]; delete this.masalar[m.id]; }

  // ---- yardımcılar
  profil(h) {
    const x = this.hesaplar[h];
    return { ad: x.ad, simge: x.simge, puan: x.puan, seviye: seviye(x.puan), istat: x.istat, gecmis: x.gecmis, seri: x.seri, enSeri: x.enSeri, kayit: x.kayit, yarim: x.yarim || 0, kimden: x.kimden || 'herkes', kupa: x.kupa || 0, mail: x.mail || null, bildirimKapali: x.bildirimKapali || [], bilgi: { dogum: null, cinsiyet: null, ulke: null, ...x.bilgi } };
  }
  iliski(ben, h) { const x = this.hesaplar[ben]; return { arkadas: x.arkadas.includes(h), giden: x.giden.includes(h), gelen: x.gelen.includes(h), engel: x.engel.includes(h) }; }
  yas(x) { const d = x.bilgi && x.bilgi.dogum; if (!d) return null; const [y, a, g] = d.split('-').map(Number), t = new Date(this.simdi() + 3 * 3600000); return t.getUTCFullYear() - y - (t.getUTCMonth() + 1 < a || (t.getUTCMonth() + 1 === a && t.getUTCDate() < g) ? 1 : 0); }
  // İki hesap arasındaki istekleri ve arkadaşlığı siler
  bagKopar(a, b) { for (const [p, q] of [[a, b], [b, a]]) for (const l of ['arkadas', 'gelen', 'giden']) this.hesaplar[p][l] = this.hesaplar[p][l].filter((x) => x !== q); }
  arkadasYap(a, b) { this.bagKopar(a, b); this.hesaplar[a].arkadas.push(b); this.hesaplar[b].arkadas.push(a); }
  cevrimici(h) { return Object.values(this.oturumlar).includes(h); }
  // Telefona bildirim: yalnız uygulaması kapalı ya da arka planda olana. İçinde mesajın kendisi yazmaz (kilit ekranı, üçüncü taraf sunucular).
  // Aynı kişiden aynı tür bildirim dakikada bir gider. Gönderildiyse true
  bildirimAlir(h, tur) { const x = this.hesaplar[h]; return !!(this.bildirimGonder && x && (x.jeton || []).length && !(x.bildirimKapali || []).includes(tur)); }
  bildir(h, tur, kimden, metin, veri = {}) {
    if (!this.bildirimAlir(h, tur)) return false;
    const o = Object.keys(this.oturumlar).filter((q) => this.oturumlar[q] === h); if (o.some((q) => !this.arka.has(q))) return false;
    const a = `${h}|${tur}|${kimden}`, an = this.simdi(); if (an - (this.sonBildirim[a] || -1e9) < 60000) return true;
    this.sonBildirim[a] = an;
    this.bildirimGonder(this.hesaplar[h].jeton.map((to) => ({ to, title: 'Masabaşı', body: metin, data: { ...veri, tur }, sound: 'default', priority: 'high', channelId: 'genel' })));
    return true;
  }
  jetonSil(j) { let n = 0; for (const x of Object.values(this.hesaplar)) if (x.jeton && x.jeton.includes(j)) { x.jeton = x.jeton.filter((q) => q !== j); n++; } if (n) this.yaz(); }
  // Özel mesaj iki tarafın listesine de yazılır. ek: {ses, sn} sesli mesaj
  mesajKoy(ben, h, metin, ek = {}) {
    const an = this.simdi(), giden = [];
    for (const [x, y] of [[ben, h], [h, ben]]) {
      const k = (this.hesaplar[x].mesaj = this.hesaplar[x].mesaj || {}), y1 = (k[y] = k[y] || { l: [], yeni: 0 });
      y1.l.push({ ben: x === ben, m: metin, an, ...ek }); if (y1.l.length > 50) giden.push(...y1.l.splice(0, y1.l.length - 50));
      y1.yeni = x === h ? y1.yeni + 1 : 0;
      const eski = Object.keys(k).sort((p, q) => k[q].l[k[q].l.length - 1].an - k[p].l[k[p].l.length - 1].an).slice(40); eski.forEach((p) => { giden.push(...k[p].l); delete k[p]; });
    }
    this.sesTemizle(giden);
    this.ilet(h, 'mesaj', { ad: this.hesaplar[ben].ad, m: metin });
    this.bildir(h, 'mesaj', ben, ek.ses ? `${this.hesaplar[ben].ad} sesli mesaj gönderdi` : `${this.hesaplar[ben].ad} sana yazdı`, { ad: this.hesaplar[ben].ad });
    this.yaz();
  }
  // Artık kimsenin yazışmasında durmayan ses kayıtlarını siler
  sesTemizle(l) {
    const id = [...new Set(l.map((x) => x.ses).filter(Boolean))]; if (!id.length || !this.sesDeposu) return;
    const duran = new Set(); for (const x of Object.values(this.hesaplar)) for (const k of Object.values(x.mesaj || {})) for (const q of k.l) if (q.ses) duran.add(q.ses);
    const sil = id.filter((q) => !duran.has(q)); if (sil.length) this.sesDeposu.sil(sil);
  }
  ilet(h, tur, veri) { for (const o in this.oturumlar) if (this.oturumlar[o] === h) this.gonder(o, tur, veri); }
  arkadasaHaber(h) { for (const x in this.hesaplar) if (this.hesaplar[x].arkadas.includes(h)) this.ilet(x, 'arkadas', null); }
  lobiHaber() { for (const o in this.oturumlar) this.gonder(o, 'lobi', null); }
  masasi(h) { return Object.values(this.masalar).find((m) => m.koltuklar.some((k) => k.h === h && !k.ayrildi)); }
  masaZorunlu(h) { return this.masasi(h) || olmaz('Şu anda bir masada değilsin.'); }
  koltugu(m, h) { return m.koltuklar.findIndex((k) => k.h === h && !k.ayrildi); }
  basla(m) { const l = m.koltuklar.filter((k) => k.h && !k.ayrildi); m.turkce = l.length > 0 && l.every((k) => (this.hesaplar[k.h] || {}).dil === 'tr'); return baslat(m); }
  masaGoster(m, h) {
    const k = this.koltugu(m, h);
    const g = k < 0 ? izleyiciGorunumu(m) : masaGorunumu(m, k);
    g.izleyen = (m.izleyen || []).map((x) => this.hesaplar[x].ad);
    const eng = this.hesaplar[h].engel;
    g.sohbet = m.sohbet.filter((s) => !eng.includes(s.h)).map(({ no, ad, m: metin, h: kim }) => ({ no, ad, m: metin, ben: kim === h }));
    g.kurucu = m.kuranH === h;
    if (k < 0 && (m.oturacak || []).includes(h)) g.oturacak = true;
    const o = oyunBul(m.oyun), yalniz = !m.turnuva && m.koltuklar.filter((q) => !q.bot).length === 1;
    g.turnuva = m.turnuva || undefined;
    g.kazanc = m.durum === 'bitti' && k >= 0 ? m.koltuklar[k].kazanc : 0;
    g.ipucuVar = yalniz && !o.ipucuYok && k >= 0;
    g.geriVar = yalniz && !!(m.geri && m.geri.length) && m.durum === 'oynaniyor';
    g.sure = m.sure; g.hiz = m.hiz; g.sonAn = m.sure && k >= 0 && o.eszaman && m.durum === 'oynaniyor' ? (o.eszaman(m.d, k) && m.esSon && m.esSon[k] ? m.esSon[k].son : 0) : m.sonAn || 0; if (g.ara) g.ara.kalan = Math.max(0, m.ara.son - this.simdi());
    g.koltuklar = g.koltuklar.map((x, i) => ({ ...x, simge: m.koltuklar[i].simge, kopuk: (this.kopmaBekle > 0 && !!m.koltuklar[i].h && !m.koltuklar[i].ayrildi && !this.cevrimici(m.koltuklar[i].h)) || undefined }));
    return g;
  }
  masaIlet(m) { for (const k of m.koltuklar) if (k.h && !k.ayrildi) this.ilet(k.h, 'masa', this.masaGoster(m, k.h)); for (const h of m.izleyen || []) this.ilet(h, 'masa', this.masaGoster(m, h)); }
  masaOzeti(m) { return { id: m.id, oyun: m.oyun, kuran: m.kuran, dolu: m.koltuklar.length, enCok: oyunBul(m.oyun).enCok, durum: m.durum, ayar: Object.fromEntries(Object.entries(m.ayar).filter(([a]) => !a.startsWith('y_'))), adlar: m.koltuklar.map((k) => (k.vekil ? 'Bot' : k.bot ? `Bot ${k.ad}` : k.ad)) }; }

  oturumAc(h, oturum) {
    for (const o in this.oturumlar) if (this.oturumlar[o] === h && o !== oturum) { this.gonder(o, 'cikarildin', 'Hesabına başka bir cihazdan girildi.'); delete this.oturumlar[o]; }
    const yeni = !this.cevrimici(h);
    this.oturumlar[oturum] = h;
    const b = this.rasgeleMetin();
    this.belirtecler[b] = h;
    // Hesap başına son 5 oturum anahtarı geçerlidir
    Object.keys(this.belirtecler).filter((x) => this.belirtecler[x] === h).slice(0, -5).forEach((x) => delete this.belirtecler[x]);
    this.yaz();
    this.baglandi(h, yeni);
    return { belirtec: b, profil: this.profil(h) };
  }
  mailDenetle(m) { m = String(m || '').trim().toLowerCase(); if (!m) return null; if (m.length > 100 || !/^[^\s@,;<>"]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(m)) olmaz('Mail adresi doğru görünmüyor. Kontrol et ya da boş bırak.'); return m; }
  parolaDenetle(p) { if (typeof p !== 'string' || p.length < 6) olmaz('Parola en az 6 karakter olmalı.'); if (p.length > 64) olmaz('Parola en çok 64 karakter olabilir.'); }

  // ---- masa akışı
  zamanla(m) {
    this.iptal(this.saat[m.id]);
    m.sonAn = 0;
    this.kopanlar(m);
    if (!this.masalar[m.id] || m.durum !== 'oynaniyor') { delete m.esSon; return; }
    if (m.ara && !this.turArasi) delete m.ara;
    if (m.ara && !m.ara.son) m.ara.son = this.simdi() + this.turArasi * 1000;
    if (this.kopmaBekle && !m.koltuklar.some((k) => k.h && !k.ayrildi && this.cevrimici(k.h))) return; // masada kimse yok, oyun bekler
    if (m.ara) {
      this.saat[m.id] = this.sonra(() => { if (this.masalar[m.id] === m && m.ara) this.araBitir(m); }, Math.max(0, m.ara.son - this.simdi()));
      return;
    }
    if (o_canli(m)) return this.canliSur(m);
    const es = oyunBul(m.oyun).eszaman, botMu = (q) => !!(q.bot || q.ayrildi || q.vekil);
    // Eşzamanlı oyun: önce botlar oynar, insanın süresi yalnız kendi hamlesiyle yenilenir; süresi en önce dolacak olan beklenir
    if (es) {
      const l = m.koltuklar.map((_, i) => i).filter((i) => es(m.d, i)), bt = l.find((i) => botMu(m.koltuklar[i])), e = (m.esSon = m.esSon || {});
      if (m.sure) l.forEach((i) => { const a = hamleNosu(m, i); if (!e[i] || e[i].a !== a) e[i] = { a, son: this.simdi() + m.sure * 1000 }; });
      if (l.length) m.d.sira = bt !== undefined ? bt : m.sure ? l.sort((x, y) => e[x].son - e[y].son)[0] : l[0];
    }
    const s = m.koltuklar[m.d.sira];
    if (!s) return;
    const bot = botMu(s);
    if (!bot) m.sozNo = m.no; // insanın sırası gelene dek olanlar artık okunmuş sayılır
    if (!bot && !m.sure) return;
    const bekle = bot ? Math.max(HIZLAR[m.hiz] || HIZLAR.normal, es || !m.koltuklar.some((q) => !botMu(q)) ? 0 : sozBekle(m)) : es ? Math.max(0, m.esSon[m.d.sira].son - this.simdi()) : m.sure * 1000;
    if (!bot) m.sonAn = this.simdi() + bekle;
    this.saat[m.id] = this.sonra(() => {
      if (!this.masalar[m.id] || m.durum !== 'oynaniyor') return;
      if (!bot) { m.olaylar.push({ no: ++m.no, m: `${s.ad} süresini doldurdu, yerine bot oynadı.`, ses: 'ceza', ozel: { [m.d.sira]: 'Süren doldu, yerine bot oynadı.' } }); }
      try { botHamlesi(m); } catch (e) { console.warn('bot', m.oyun, e); }
      this.hamleSonrasi(m);
    }, bekle);
  }
  // Gerçek zamanlı oyun: saniyede beş kez geçen süre kadar ilerletilir, her oyuncuya kendi durumu yollanır. Koltuğunda gerçek oyuncu bağlı değilse arabasını hemen bot sürer
  canliSur(m) {
    const o = oyunBul(m.oyun), an = this.simdi(), c = (this.canliAn[m.id] = this.canliAn[m.id] || { son: 0, izle: 0, yaz: an });
    if (an - c.son > 3000) { if (c.son || m.canliBasladi) o.canliDevam(m.d); c.son = an; } m.canliBasladi = true;
    this.saat[m.id] = this.sonra(() => {
      if (this.masalar[m.id] !== m || m.durum !== 'oynaniyor' || !o.canli(m.d)) return;
      const t = this.simdi(), sn = Math.min(1, Math.max(0, (t - c.son) / 1000)); c.son = t; let l = [];
      try { l = o.canliAdim(baglam(m), sn, (k) => { const q = m.koltuklar[k]; return !!(q.bot || q.ayrildi || q.vekil || (this.kopmaBekle > 0 && !this.cevrimici(q.h))); }); } catch (e) { console.warn('canli', m.oyun, e); }
      if (m.durum === 'bitti') { delete this.canliAn[m.id]; delete m.canliBasladi; m.hamleNo++; return this.hamleSonrasi(m); }
      this.canliIlet(m, l);
      if (t - c.izle > 2000 && (m.izleyen || []).length) { c.izle = t; for (const h of m.izleyen) this.ilet(h, 'masa', this.masaGoster(m, h)); }
      if (t - c.yaz > 15000) { c.yaz = t; this.yaz(); }
      this.canliSur(m);
    }, o.canliAra || 200);
  }
  canliIlet(m, l = [], yalniz) { const o = oyunBul(m.oyun); m.koltuklar.forEach((q, k) => { if (q.h && !q.ayrildi && (yalniz === undefined || yalniz === k)) this.ilet(q.h, 'canli', { id: m.id, s: o.canliGoster(m.d, k), o: o.canliOlay(m.d, k, l) }); }); }
  araBitir(m) { delete m.ara; this.zamanla(m); this.masaIlet(m); this.yaz(); }
  hamleSonrasi(m) {
    if (m.durum === 'bitti' && !m.islendi) this.sonucIsle(m);
    this.zamanla(m);
    this.masaIlet(m);
    this.yaz();
  }
  sonucIsle(m) {
    m.islendi = true;
    const insan = m.koltuklar.filter((k) => k.h || k.insandi).length; // rakibi kaçan oyuncu daha az puan almasın
    m.koltuklar.forEach((k, i) => {
      if (!k.h || k.ayrildi || !this.hesaplar[k.h]) return;
      const x = this.hesaplar[k.h];
      const s = m.sonuc.siralama.find((q) => q.k === i);
      const kazandi = s.yer === 1 && !m.sonuc.berabere && m.koltuklar.length > 1 && m.sonuc.ortak !== 'puan';
      const p = (kazandi ? 30 : m.sonuc.berabere ? 15 : 10) * (insan > 1 ? 2 : 1);
      const once = x.puan;
      x.puan += p;
      this.gunlukIsle(x, m, kazandi);
      if (m.turnuva) this.turnuvaIsle(x, m, kazandi);
      k.kazanc = x.puan - once;
      const t = (x.istat[m.oyun] = x.istat[m.oyun] || { o: 0, k: 0 });
      t.o++; if (kazandi) t.k++;
      x.seri = kazandi ? x.seri + 1 : 0;
      x.enSeri = Math.max(x.enSeri, x.seri);
      x.gecmis.unshift({ oyun: m.oyun, yer: s.yer, n: m.koltuklar.length, berabere: m.sonuc.berabere, puan: p, an: this.simdi(), rakip: m.koltuklar.filter((_, q) => q !== i).map((q) => q.ad) });
      x.gecmis.length = Math.min(30, x.gecmis.length);
      this.ilet(k.h, 'profil', this.profil(k.h));
    });
  }
  // Günün oyunu: her gün başka oyun; Türkiye saatiyle gece yarısı değişir
  gun() { return Math.floor((this.simdi() + 3 * 3600000) / 86400000); }
  gununOyunu() { return OYUNLAR[(this.gun() * 7) % OYUNLAR.length].id; }
  gunlukIsle(x, m, kazandi) {
    const g = this.gun(), e = x.gunluk || { gun: 0, seri: 0 };
    if (!kazandi || m.oyun !== this.gununOyunu() || e.gun === g) return;
    x.gunluk = { gun: g, seri: e.gun === g - 1 ? e.seri + 1 : 1 };
    x.puan += 50;
    m.olaylar.push({ no: ++m.no, m: 'Günün oyunu kazanıldı.', ses: 'zil', ozel: { [m.koltuklar.findIndex((k) => this.hesaplar[k.h] === x)]: `Günün oyununu kazandın, 50 puan daha aldın.${x.gunluk.seri > 1 ? ` ${x.gunluk.seri} gün üst üste.` : ''}` } });
  }
  turnuvaIsle(x, m, kazandi) {
    const t = x.turnuva;
    if (!t || t.durum !== 'suruyor' || m.sonuc.berabere) return;
    const de = (s, ses) => m.olaylar.push({ no: ++m.no, m: s, ses });
    if (!kazandi) { t.durum = 'elendi'; return de(`Turnuva bitti, ${TURLAR[t.tur].toLocaleLowerCase('tr')} turunda elendin.`, 'ceza'); }
    if (t.tur === 2) { t.durum = 'sampiyon'; x.puan += 100; x.kupa = (x.kupa || 0) + 1; return de('Şampiyon oldun, 100 puan daha aldın.', 'pisti'); }
    t.tur++; de(`Turu geçtin, sırada ${TURLAR[t.tur].toLocaleLowerCase('tr')} var.`, 'zil');
  }
  masadanCik(m, h) {
    const i = this.koltugu(m, h);
    if (m.turnuva && m.durum === 'oynaniyor') { const t = this.hesaplar[h].turnuva; if (t) t.durum = 'elendi'; }
    if (m.durum === 'oynaniyor' && m.koltuklar.some((k) => k.h && k.h !== h && !k.ayrildi)) this.hesaplar[h].yarim = (this.hesaplar[h].yarim || 0) + 1;
    if (m.durum === 'oynaniyor') { const { ad } = m.koltuklar[i], b = this.botaBirak(m, i); m.olaylar.push({ no: ++m.no, m: `${ad} masadan ayrıldı, yerine Bot ${b.ad} oturdu.`, ses: 'ayrildi' }); } else if (m.durum === 'bitti') m.koltuklar[i].ayrildi = true; /* sonuç ekranı bozulmasın */ else m.koltuklar.splice(i, 1);
    const insan = m.koltuklar.filter((k) => k.h && !k.ayrildi);
    if (!insan.length) this.masaSil(m, 'İzlediğin masa kapandı.'); else {
      if (m.kuranH === h) { m.kuranH = insan[0].h; m.kuran = insan[0].ad; }
      if (m.durum === 'oynaniyor') this.zamanla(m);
      this.masaIlet(m);
    }
    this.lobiHaber();
    this.yaz();
  }
  kuranMi(ben) { const m = this.masaZorunlu(ben); if (m.kuranH !== ben) olmaz('Bunu yalnız masayı kuran yapabilir.'); if (m.turnuva) olmaz('Turnuva maçında masa değiştirilemez.'); return m; }
  // Biten oyunun masasını yeniden oyuncu bekler duruma getirir
  bekleyeDon(m) { if (m.durum !== 'bitti') return; m.koltuklar = m.koltuklar.filter((k) => !k.ayrildi); Object.assign(m, { durum: 'bekliyor', sonuc: null, geri: [], islendi: false }); delete m.d;
    // Sıraya yazılan izleyiciler boş yerlere oturur; oturunca sayı bozulacaksa (dört kişilik oyunda beşinci, eşli oyunda üçüncü) sonuncular izlemeyi sürdürür
    const o = oyunBul(m.oyun), l = (m.oturacak || []).filter((h) => (m.izleyen || []).includes(h) && this.hesaplar[h] && !this.masasi(h)), n = m.koltuklar.length; m.oturacak = [];
    let s = Math.min(l.length, o.enCok - n); if (o.sayilar && o.sayilar.includes(n)) while (s > 0 && !o.sayilar.includes(n + s)) s--;
    for (const h of l.slice(0, Math.max(0, s))) { this.otur(m, h); m.olaylar.push({ no: ++m.no, m: `${this.hesaplar[h].ad} masaya oturdu.`, ses: 'katildi' }); }
  }
  sayiUygun(m) { const o = oyunBul(m.oyun), n = m.koltuklar.length; return n >= o.enAz && n <= o.enCok && (!o.sayilar || o.sayilar.includes(n)); }
  masaDegisti(m, soz, ses) { if (soz) m.olaylar.push({ no: ++m.no, m: soz, ses }); if (m.durum === 'oynaniyor') { m.geri = []; this.zamanla(m); } this.masaIlet(m); this.lobiHaber(); this.yaz(); }
  // Yer yoksa ya da oyun sürüyorsa gelen oyuncu izleyici olur; masayı kuran onu bir botun yerine geçirebilir
  izleyiciOl(m, h) {
    if (m.izleyen && m.izleyen.includes(h)) return this.masaGoster(m, h);
    this.izlemeBirak(h);
    m.izleyen = [...(m.izleyen || []), h].slice(-30);
    this.masaDegisti(m, `${this.hesaplar[h].ad} masaya izleyici olarak geldi.`, 'katildi');
    return this.masaGoster(m, h);
  }
  // ---- kayıtlı masalar: kuranın hesabında durur, oyundaki gerçek oyuncuların hepsi listesinde görür
  kayittakiler(k) { return k.m.koltuklar.filter((q) => q.h && !q.ayrildi && this.hesaplar[q.h]).map((q) => q.h); }
  kayitBul(id, ben) {
    for (const sahip in this.hesaplar) { const k = (this.hesaplar[sahip].kayitlar || []).find((x) => x.id === id); if (k && oyunBul(k.m.oyun) && (sahip === ben || this.kayittakiler(k).includes(ben))) return { sahip, k }; }
    return olmaz('Bu kayıt bulunamadı.');
  }
  kayitCikar(sahip, id) { const x = this.hesaplar[sahip]; if (x) x.kayitlar = (x.kayitlar || []).filter((k) => k.id !== id); }
  // Oyuncu şu an masaya çekilebilir mi? Değilse nedenini döner
  mesgul(h) {
    const ad = this.hesaplar[h].ad;
    return !this.cevrimici(h) ? `${ad} şu anda çevrimiçi değil. Masa ancak o da buradayken açılır.` : this.masasi(h) ? `${ad} başka bir masada oturuyor. O masadan kalkınca yeniden dene.` : this.izledigi(h) ? `${ad} başka bir masayı izliyor. İzlemeyi bırakınca yeniden dene.` : '';
  }
  cagriBitir(c, soz, kim) {
    this.iptal(c.saat); delete this.cagrilar[c.id];
    for (const h of c.oyuncular) this.ilet(h, 'kayitCagriKapan', c.id);
    if (soz) for (const h of [c.isteyen, ...c.kabul]) if (h !== kim) this.ilet(h, 'duyuru', soz);
  }
  kayitMasasi(sahip, k, isteyen) {
    const m = JSON.parse(JSON.stringify(k.m)), gelen = [isteyen, ...this.kayittakiler(k)];
    // Yarım oyun açılınca kayıttan çıkar; eski hazır masa düzenleri durur
    if (m.durum === 'oynaniyor') this.kayitCikar(sahip, k.id);
    while (this.masalar[m.id]) m.id = String(1000 + (parseInt(this.rasgeleMetin().slice(0, 8), 16) % 9000));
    if (!gelen.includes(m.kuranH)) m.kuranH = isteyen;
    m.kuran = this.hesaplar[m.kuranH].ad; m.sonAn = 0; m.izleyen = []; m.oturacak = [];
    m.koltuklar.forEach((q, i) => { if (!q.h) return; const x = this.hesaplar[q.h]; if (x && gelen.includes(q.h)) { q.ad = x.ad; q.simge = x.simge; q.ayrildi = false; } else if (m.durum === 'oynaniyor') this.botaBirak(m, i); else q.ayrildi = true; });
    m.olaylar.push({ no: ++m.no, m: m.durum === 'oynaniyor' ? 'Kayıtlı oyun kaldığı yerden sürüyor.' : 'Kayıtlı masa açıldı.' });
    this.masalar[m.id] = m;
    for (const h of gelen) this.izlemeBirak(h);
    this.zamanla(m); this.lobiHaber(); this.yaz();
    return m;
  }
  // Kayıttan dönünce yarım kalan masaların saatini yeniden kurar
  uyan() { this.acilis = this.simdi(); for (const id in this.masalar) { const m = this.masalar[id]; m.izleyen = []; m.oturacak = []; if (m.durum === 'oynaniyor') m.koltuklar.forEach((k, i) => { if (k.ayrildi) this.botaBirak(m, i); }); } for (const id in this.masalar) this.zamanla(this.masalar[id]); }
}

const ACIK = new Set(['kayit', 'giris', 'surdur', 'parolaKodu', 'parolaSifirla']);
const bosHesap = (ad, tuz, ozet, an) => ({ ad, tuz, ozet, kayit: an, simge: 0, puan: 0, istat: {}, gecmis: [], arkadas: [], gelen: [], giden: [], engel: [], seri: 0, enSeri: 0 });

const ISTEK = {
  async kayit({ ad, parola, mail }, _, oturum) {
    ad = String(ad || '').trim();
    if (!AD_KURALI.test(ad)) olmaz('Kullanıcı adı 3 ile 16 karakter olmalı; harf, rakam, tire ve alt çizgi kullanabilirsin.');
    this.parolaDenetle(parola);
    mail = this.mailDenetle(mail);
    if (this.hesaplar[kucuk(ad)]) olmaz('Bu kullanıcı adı alınmış, başka bir ad dene.');
    const tuz = this.rasgeleMetin();
    const o = await this.ozet(parola, tuz);
    if (this.hesaplar[kucuk(ad)]) olmaz('Bu kullanıcı adı alınmış, başka bir ad dene.');
    this.hesaplar[kucuk(ad)] = bosHesap(ad, tuz, o, this.simdi());
    if (mail) this.hesaplar[kucuk(ad)].mail = mail;
    return this.oturumAc(kucuk(ad), oturum);
  },
  async giris({ ad, parola }, _, oturum) {
    const h = kucuk(ad), x = this.hesaplar[h];
    if (!x || (await this.ozet(String(parola || ''), x.tuz)) !== x.ozet) olmaz('Kullanıcı adı ya da parola yanlış.');
    return this.oturumAc(h, oturum);
  },
  // Parola unutma: kod kayıtlı maile gider, 15 dakika ve 5 deneme geçerlidir. kim: kullanıcı adı ya da mail adresi
  async parolaKodu({ kim }) {
    const s = String(kim || '').trim(), mailMi = s.includes('@');
    if (!s) olmaz('Kullanıcı adını ya da mail adresini yaz.');
    if (!this.mailGonder) olmaz('Şu anda mail gönderilemiyor.');
    const l = mailMi ? Object.keys(this.hesaplar).filter((h) => this.hesaplar[h].mail === s.toLowerCase()).slice(0, 5) : [kucuk(s)];
    if (!mailMi && !this.hesaplar[l[0]]) olmaz('Bu adda bir hesap yok.');
    if (!mailMi && !this.hesaplar[l[0]].mail) olmaz('Bu hesaba mail adresi eklenmemiş, parola yenilenemez.');
    const talep = this.rasgeleMetin(), an = this.simdi();
    for (const h of l) {
      const x = this.hesaplar[h];
      x.kodAn = (x.kodAn || []).filter((t) => an - t < 3600000);
      if (x.kodAn.length >= 3) { if (mailMi) continue; olmaz('Bu hesaba son bir saatte üç kod gönderildi. Biraz sonra yeniden dene.'); }
      const kod = String(parseInt(this.rasgeleMetin().slice(0, 12), 16) % 1000000).padStart(6, '0');
      x.kodAn.push(an);
      x.sifirla = { talep, an, deneme: 0, ozet: await this.ozet(kod, talep) };
      this.yaz();
      try { await this.mailGonder({ kime: x.mail, konu: `Masabaşı parola kodun: ${kod}`, metin: `Merhaba ${x.ad},\n\nMasabaşı parolanı yenilemek için kodun: ${kod}\n\nKod 15 dakika geçerli. Uygulamada kodu ve yeni parolanı yaz.\n\nBunu sen istemediysen bu maili silmen yeterli, parolan değişmez.` }); } catch (e) { console.warn('mail', e); delete x.sifirla; this.yaz(); olmaz('Mail şu anda gönderilemedi. Biraz sonra yeniden dene.'); }
    }
    return { talep };
  },
  async parolaSifirla({ talep, kod, yeni }, _, oturum) {
    this.parolaDenetle(yeni);
    const l = Object.keys(this.hesaplar).filter((h) => { const q = this.hesaplar[h].sifirla; return q && talep && q.talep === talep && this.simdi() - q.an < 900000 && q.deneme < 5; });
    if (!l.length) olmaz('Kodun süresi doldu ya da çok deneme yapıldı. Yeni kod iste.');
    l.forEach((h) => { this.hesaplar[h].sifirla.deneme++; });
    this.yaz();
    const o = await this.ozet(String(kod || '').replace(/\D/g, ''), talep), h = l.find((q) => this.hesaplar[q] && this.hesaplar[q].sifirla && this.hesaplar[q].sifirla.ozet === o);
    if (!h) olmaz('Kod yanlış. Maildeki altı rakamı kontrol et.');
    const x = this.hesaplar[h];
    delete x.sifirla;
    x.ozet = await this.ozet(yeni, x.tuz);
    for (const b in this.belirtecler) if (this.belirtecler[b] === h) delete this.belirtecler[b];
    return this.oturumAc(h, oturum);
  },
  async mailDegis({ mail, parola }, ben) {
    const x = this.hesaplar[ben];
    if ((await this.ozet(String(parola || ''), x.tuz)) !== x.ozet) olmaz('Parola yanlış, mail adresi değişmedi.');
    mail = this.mailDenetle(mail);
    if (mail) x.mail = mail; else delete x.mail;
    delete x.sifirla;
    this.yaz();
    return this.profil(ben);
  },
  async surdur({ belirtec }, _, oturum) {
    const h = this.belirtecler[belirtec];
    if (!h || !this.hesaplar[h]) olmaz('Oturumun süresi dolmuş, yeniden giriş yap.');
    const yeni = !this.cevrimici(h);
    this.oturumlar[oturum] = h;
    this.baglandi(h, yeni);
    return { belirtec, profil: this.profil(h) };
  },
  cikis({ belirtec, jeton }, ben, oturum) { if (jeton) this.hesaplar[ben].jeton = (this.hesaplar[ben].jeton || []).filter((q) => q !== jeton); const m = this.masasi(ben); if (m) this.masadanCik(m, ben); delete this.belirtecler[belirtec]; this.koptu(oturum, 'cikis'); this.yaz(); },
  ben(_, ben) { return this.profil(ben); },
  simge({ simge }, ben) { if (!(simge >= 0 && simge < 12)) olmaz('Böyle bir simge yok.'); this.hesaplar[ben].simge = simge; this.yaz(); return this.profil(ben); },
  async parola({ eski, yeni }, ben) {
    const x = this.hesaplar[ben];
    if ((await this.ozet(String(eski || ''), x.tuz)) !== x.ozet) olmaz('Şu anki parolan yanlış.');
    this.parolaDenetle(yeni);
    x.ozet = await this.ozet(yeni, x.tuz);
    this.yaz();
  },
  async hesapSil({ parola }, ben, oturum) {
    const x = this.hesaplar[ben];
    if ((await this.ozet(String(parola || ''), x.tuz)) !== x.ozet) olmaz('Parola yanlış, hesap silinmedi.');
    const m = this.masasi(ben);
    if (m) this.masadanCik(m, ben);
    this.izlemeBirak(ben);
    for (const c of Object.values(this.cagrilar)) if (c.isteyen === ben || c.oyuncular.includes(ben)) this.cagriBitir(c, `${x.ad} çevrimdışı oldu, kayıtlı masa açılmadı.`);
    delete this.hesaplar[ben];
    this.salon = this.salon.filter((s) => s.h !== ben);
    for (const h in this.hesaplar) if (this.hesaplar[h].mesaj) delete this.hesaplar[h].mesaj[ben];
    this.sesTemizle(Object.values(x.mesaj || {}).flatMap((k) => k.l));
    for (const b in this.belirtecler) if (this.belirtecler[b] === ben) delete this.belirtecler[b];
    for (const h in this.hesaplar) for (const l of ['arkadas', 'gelen', 'giden', 'engel']) this.hesaplar[h][l] = this.hesaplar[h][l].filter((q) => q !== ben);
    delete this.oturumlar[oturum];
    this.yaz();
  },
  // Eski uygulama tanımadığı oyunun masasını gösteremez: oyunda `surum` varsa ancak o kadar yeni uygulamaya yollanır
  masalar(v, ben) {
    const eng = this.hesaplar[ben].engel;
    return Object.values(this.masalar).filter((m) => (oyunBul(m.oyun).surum || 0) <= ((v && v.surum) || 0) && !eng.includes(m.kuranH) && !(m.atilan || []).includes(ben) && ((m.acik && m.durum !== 'bitti' && m.koltuklar.some((k) => k.h && !k.ayrildi && this.cevrimici(k.h))) || (m.kuranH === ben && this.koltugu(m, ben) >= 0))).map((m) => this.masaOzeti(m));
  },
  masam(_, ben) { const m = this.masasi(ben) || this.izledigi(ben); return m ? this.masaGoster(m, ben) : null; },
  // Masa seçenekleri: oyun sürerken yalnız hız ve süre değişir
  ayarDegis({ ayar, sure, hiz, acik }, ben) {
    const m = this.masaZorunlu(ben);
    if (m.turnuva && ayar) olmaz('Turnuva maçında kurallar değişmez.');
    if (m.kuranH !== ben) olmaz('Seçenekleri yalnız masayı kuran değiştirebilir.');
    if (ayar) {
      if (m.durum === 'oynaniyor') olmaz('Oyunun kuralları oyun sürerken değiştirilemez.');
      for (const s of oyunBul(m.oyun).ayarlar || []) if (s.secenekler.some((x) => x[0] === ayar[s.id])) m.ayar[s.id] = ayar[s.id];
    }
    if ([0, 30, 60, 120].includes(sure)) m.sure = sure;
    if (HIZLAR[hiz]) m.hiz = hiz;
    if (typeof acik === 'boolean') m.acik = acik;
    if (m.durum === 'oynaniyor') this.zamanla(m);
    this.masaIlet(m); this.lobiHaber(); this.yaz();
  },
  // Süren oyunu saklar ve masayı kapatır; oyuncuların hepsi kayıtlı masalarında görür
  masaKaydet(_, ben) {
    const m = this.masaZorunlu(ben), x = this.hesaplar[ben];
    if (m.kuranH !== ben) olmaz('Masayı yalnız kuran kaydedebilir.');
    if (m.turnuva) olmaz('Turnuva maçı kaydedilmez.');
    if (m.durum === 'bitti') olmaz('Bu oyun bitti. Yeniden başlatınca kaydedebilirsin.');
    if (m.durum !== 'oynaniyor') olmaz('Masa oyun başladıktan sonra kaydedilebilir.');
    x.kayitlar = x.kayitlar || [];
    if (x.kayitlar.filter((k) => oyunBul(k.m.oyun)).length >= 20) olmaz('En çok 20 masa kaydedebilirsin. Önce eskilerden birini sil.');
    x.kayitlar.unshift(this.kayitKopyasi(m));
    m.koltuklar.forEach((k) => { if (k.h && k.h !== ben && !k.ayrildi) this.ilet(k.h, 'cikarildin_masa', `${x.ad} masayı kaydetti. Oyun Kayıtlı masalar listende.`); });
    this.masaSil(m, 'İzlediğin masa kaydedilip kapatıldı.'); this.lobiHaber();
    this.yaz();
    return { suruyor: true };
  },
  kayitlar(_, ben) {
    const l = [];
    for (const sahip in this.hesaplar) for (const k of this.hesaplar[sahip].kayitlar || []) if (oyunBul(k.m.oyun) && (sahip === ben || this.kayittakiler(k).includes(ben))) l.push(k);
    return l.sort((a, b) => b.an - a.an).map((k) => ({ id: k.id, an: k.an, oyun: k.m.oyun, durum: k.m.durum, adlar: k.m.koltuklar.filter((q) => q.h !== ben).map((q) => q.ad), ortak: this.kayittakiler(k).filter((h) => h !== ben).map((h) => this.hesaplar[h].ad), hamle: k.m.hamleNo, ayar: k.m.ayar }));
  },
  // Kayıtta başka gerçek oyuncu varsa önce ona sorulur: {cagri, sorulan} döner, masa herkes katılınca açılır
  kayitAc({ id }, ben) {
    const { sahip, k } = this.kayitBul(id, ben);
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    const diger = this.kayittakiler(k).filter((h) => h !== ben);
    if (!diger.length) return this.masaGoster(this.kayitMasasi(sahip, k, ben), ben);
    if (Object.values(this.cagrilar).some((c) => c.kayit === id)) olmaz('Bu oyun için zaten bir çağrı var, cevap bekleniyor.');
    for (const h of diger) { if (this.engelli(ben, h)) olmaz(`${this.hesaplar[h].ad} ile bu oyun açılamaz.`); const n = this.mesgul(h); if (n) { if (!this.cevrimici(h) && this.ulasir(ben, h) && this.bildir(h, 'kayit', ben, `${this.hesaplar[ben].ad} kayıtlı ${oyunBul(k.m.oyun).ad} oyununuza seni bekliyor`)) olmaz(`${this.hesaplar[h].ad} şu anda çevrimiçi değil, telefonuna bildirim gönderildi. Gelince yeniden dene.`); olmaz(n); } }
    this.hizSinir(ben);
    const c = { id: this.rasgeleMetin().slice(0, 12), kayit: id, isteyen: ben, oyuncular: diger, kabul: [] };
    this.cagrilar[c.id] = c;
    c.saat = this.sonra(() => { if (this.cagrilar[c.id]) this.cagriBitir(c, `${c.oyuncular.filter((h) => !c.kabul.includes(h)).map((h) => this.hesaplar[h].ad).join(' ve ')} cevap vermedi, kayıtlı masa açılmadı.`); }, 60000);
    for (const h of diger) { this.ilet(h, 'kayitCagri', { id: c.id, kimden: this.hesaplar[ben].ad, oyun: k.m.oyun }); this.bildir(h, 'kayit', ben, `${this.hesaplar[ben].ad} kayıtlı ${oyunBul(k.m.oyun).ad} oyununuza seni bekliyor`); }
    return { cagri: c.id, sorulan: diger.map((h) => this.hesaplar[h].ad) };
  },
  // cevap: 'katil' | 'simdiDegil' | 'ayril' (ayrılınca kayıt silinir)
  kayitCevap({ id, cevap }, ben) {
    const c = this.cagrilar[id];
    if (!c || !c.oyuncular.includes(ben)) olmaz('Bu çağrının süresi dolmuş.');
    const ad = this.hesaplar[ben].ad;
    if (cevap === 'ayril') return void ISTEK.kayitSil.call(this, { id: c.kayit }, ben);
    if (cevap !== 'katil') return void this.cagriBitir(c, `${ad} şimdi oynayamıyor. Kayıtlı oyununuz duruyor.`, ben);
    if (this.masasi(ben) || this.izledigi(ben)) olmaz('Önce bulunduğun masadan ayrıl.');
    if (!c.kabul.includes(ben)) c.kabul.push(ben);
    if (c.kabul.length < c.oyuncular.length) return;
    const { sahip, k } = this.kayitBul(c.kayit, ben);
    for (const h of [c.isteyen, ...c.oyuncular]) { const n = this.mesgul(h); if (n) return void this.cagriBitir(c, n); }
    this.cagriBitir(c);
    const m = this.kayitMasasi(sahip, k, c.isteyen);
    for (const h of [c.isteyen, ...c.oyuncular]) this.ilet(h, 'masayaGit', this.masaGoster(m, h));
  },
  // Kaydı siler. Ortak kayıtta bu "kayıtlı oyundan ayrıl" demektir, ötekilere haber gider
  kayitSil({ id }, ben) {
    const { sahip, k } = this.kayitBul(id, ben), ad = this.hesaplar[ben].ad;
    for (const c of Object.values(this.cagrilar)) if (c.kayit === id) this.cagriBitir(c);
    this.kayitCikar(sahip, id);
    for (const h of this.kayittakiler(k)) if (h !== ben) { this.ilet(h, 'duyuru', `${ad} kayıtlı ${oyunBul(k.m.oyun).ad} oyununuzdan ayrıldı, kayıtlı masa silindi.`); this.ilet(h, 'lobi', null); }
    this.yaz();
  },
  masaKur({ oyun, ayar, acik, sure, hiz, bot }, ben) {
    const o = oyunBul(oyun) || olmaz('Böyle bir oyun yok.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    const a = {};
    for (const s of o.ayarlar || []) a[s.id] = ayar && s.secenekler.some((x) => x[0] === ayar[s.id]) ? ayar[s.id] : s.v;
    let id;
    do id = String(1000 + (parseInt(this.rasgeleMetin().slice(0, 8), 16) % 9000)); while (this.masalar[id]);
    const x = this.hesaplar[ben];
    const m = yeniMasa({ id, oyun, kuran: x.ad, ayar: a, acik: acik !== false, tohum: parseInt(this.rasgeleMetin().slice(0, 8), 16) });
    Object.assign(m, { kuranH: ben, sure: [0, 30, 60, 120].includes(sure) ? sure : 0, hiz: HIZLAR[hiz] ? hiz : 'normal' });
    m.koltuklar.push({ ad: x.ad, h: ben, simge: x.simge });
    this.izlemeBirak(ben);
    this.masalar[id] = m;
    for (let i = 0; i < (bot || 0) && m.koltuklar.length < o.enCok; i++) this.botKoy(m);
    if (bot !== undefined && (m.koltuklar.length >= o.enAz) && bot >= 0) { const e = this.basla(m); if (e) { delete this.masalar[id]; olmaz(e); } this.zamanla(m); }
    this.lobiHaber();
    this.yaz();
    return this.masaGoster(m, ben);
  },
  katil({ id }, ben) {
    const m = this.masalar[String(id || '').trim()] || olmaz('Bu numarada bir masa yok.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    if ((m.atilan || []).includes(ben)) olmaz('Bu masaya katılamazsın.');
    if (this.hesaplar[m.kuranH] && this.hesaplar[m.kuranH].engel.includes(ben)) olmaz('Bu masaya katılamazsın.');
    if (m.turnuva) olmaz('Turnuva maçına katılamazsın.');
    if (m.durum !== 'bekliyor' || m.koltuklar.length >= oyunBul(m.oyun).enCok) return this.izleyiciOl(m, ben);
    this.izlemeBirak(ben);
    const x = this.hesaplar[ben];
    m.koltuklar.push({ ad: x.ad, h: ben, simge: x.simge });
    m.olaylar.push({ no: ++m.no, m: `${x.ad} masaya oturdu.`, ses: 'katildi' });
    this.masaIlet(m); this.lobiHaber(); this.yaz();
    return this.masaGoster(m, ben);
  },
  ayril(_, ben) { this.masadanCik(this.masaZorunlu(ben), ben); },
  // Botun gücü rastgeledir ve kimseye söylenmez
  botEkle(_, ben) {
    const m = this.kuranMi(ben);
    if (m.durum === 'oynaniyor') olmaz('Oyun sürerken bot eklenemez.');
    this.bekleyeDon(m);
    if (m.koltuklar.length >= oyunBul(m.oyun).enCok) olmaz('Masa dolu.');
    this.masaDegisti(m, `Bot ${this.botKoy(m).ad} masaya oturdu.`, 'katildi');
  },
  // Masadan atma: k koltuk, ad izleyici. Oyun sürerken atılan oyuncunun yerine bot oturur
  kaldir({ k, ad }, ben) {
    const m = this.kuranMi(ben), at = (h) => { m.atilan = [...(m.atilan || []), h]; this.ilet(h, 'cikarildin_masa', 'Masayı kuran seni masadan çıkardı.'); };
    if (ad !== undefined) {
      const h = kucuk(ad); if (!(m.izleyen || []).includes(h)) olmaz('Bu oyuncu artık masada değil.');
      m.izleyen = m.izleyen.filter((q) => q !== h); this.siraSil(m, h); at(h);
      return this.masaDegisti(m, `${this.hesaplar[h].ad} masadan çıkarıldı.`, 'ayrildi');
    }
    const x = m.koltuklar[k];
    if (!x || x.h === ben) olmaz('Bu koltuk boşaltılamaz.');
    if (m.durum === 'oynaniyor') {
      if (x.bot) olmaz('Oyun sürerken bot çıkarılamaz. Yerine gerçek bir oyuncu geçirebilirsin.');
      const b = (m.koltuklar[k] = this.botYap(m)); if (!x.ayrildi) at(x.h);
      return this.masaDegisti(m, `${x.ad} masadan çıkarıldı, yerine Bot ${b.ad} oturdu.`, 'ayrildi');
    }
    this.bekleyeDon(m);
    m.koltuklar = m.koltuklar.filter((q) => q !== x);
    if (x.h && !x.ayrildi) at(x.h);
    this.masaDegisti(m, `${x.bot ? 'Bot ' : ''}${x.ad} masadan çıkarıldı.`, 'ayrildi');
  },
  // Yer değiştirme: ad verilirse izleyen oyuncu k koltuğundaki botun yerine geçer; k2 verilirse iki koltuk yer değiştirir
  yerDegis({ k, k2, ad }, ben) {
    const m = this.kuranMi(ben), x = m.koltuklar[k];
    if (!x) olmaz('Bu koltuk artık yok.');
    if (ad !== undefined) {
      const h = kucuk(ad), y = this.hesaplar[h];
      if (!(m.izleyen || []).includes(h)) olmaz('Bu oyuncu artık masada değil.');
      if (!x.bot && !x.ayrildi) olmaz('Bu koltukta gerçek bir oyuncu oturuyor.');
      const yeni = { ad: y.ad, h, simge: y.simge };
      if (m.durum === 'bitti') { x.ayrildi = false; this.siraSil(m, h); this.bekleyeDon(m); }
      m.koltuklar[m.koltuklar.indexOf(x)] = yeni;
      m.izleyen = m.izleyen.filter((q) => q !== h); this.siraSil(m, h);
      return this.masaDegisti(m, `${y.ad} ${x.bot ? 'Bot ' : ''}${x.ad} yerine oyuna girdi.`, 'katildi');
    }
    if (m.durum === 'oynaniyor') olmaz('Oyun sürerken oyuncular yer değiştiremez.');
    const y = m.koltuklar[k2];
    if (!y || x === y) olmaz('Bu koltuk artık yok.');
    this.bekleyeDon(m);
    const i = m.koltuklar.indexOf(x), j = m.koltuklar.indexOf(y);
    if (i < 0 || j < 0) olmaz('Bu koltuk artık yok.');
    [m.koltuklar[i], m.koltuklar[j]] = [y, x];
    this.masaDegisti(m, `${x.ad} ile ${y.ad} yer değiştirdi.`, 'katildi');
  },
  // doldur: eksik koltuklara bot oturtup başlatır
  baslat({ doldur } = {}, ben) {
    const m = this.masaZorunlu(ben);
    if (m.kuranH !== ben) olmaz('Oyunu yalnız masayı kuran başlatabilir.');
    if (m.turnuva && m.durum === 'bitti' && !m.sonuc.berabere) olmaz('Bu turnuva maçı bitti.');
    if (m.durum === 'oynaniyor') olmaz('Oyun zaten sürüyor.');
    const bitti = m.durum === 'bitti';
    this.bekleyeDon(m);
    if (doldur) { const o = oyunBul(m.oyun); while (m.koltuklar.length < Math.max(2, o.kisi || o.enAz) || (o.sayilar && !o.sayilar.includes(m.koltuklar.length))) this.botKoy(m); }
    // Biten oyundan kalkanlar oldu: masa yeniden oyuncu bekler
    if (bitti && !this.sayiUygun(m)) return this.masaDegisti(m, 'Yeni oyun için masada yeterli oyuncu yok.', 'ayrildi');
    const e = this.basla(m);
    if (e) olmaz(e);
    m.geri = []; m.islendi = false;
    this.lobiHaber();
    this.hamleSonrasi(m);
  },
  hamle({ h, no }, ben) {
    const m = this.masaZorunlu(ben);
    if (no !== undefined && no !== hamleNosu(m, this.koltugu(m, ben)) && !(h && h.k === 'duzen')) return; // çift dokunma ya da gecikmiş istek
    if (m.ara && m.durum === 'oynaniyor') {
      const k = this.koltugu(m, ben);
      if (!h || h.k !== 'araGec' || k < 0) olmaz(`Yeni ${m.ara.ad} birazdan başlıyor.`);
      if (!m.ara.hazir.includes(k)) m.ara.hazir.push(k);
      // Masadaki bütün oyuncular hazırsa beklenmez; bağlantısı kopan ve yerine bot geçen sayılmaz
      if (m.koltuklar.every((q, i) => !q.h || q.ayrildi || q.vekil || elendiMi(m, i) || m.ara.hazir.includes(i) || (this.kopmaBekle > 0 && !this.cevrimici(q.h)))) this.araBitir(m); else this.masaIlet(m);
      return;
    }
    if (h && h.k === 'araGec') return; // ara o sırada kendiliğinden bitti
    const o = oyunBul(m.oyun), eski = o.geriAl && !m.turnuva && m.koltuklar.filter((k) => !k.bot).length === 1 ? JSON.stringify({ d: m.d, ek: m.no }) : null;
    const e = hamleYap(m, this.koltugu(m, ben), h);
    if (e) olmaz(e);
    if (eski && m.durum === 'oynaniyor') m.geri = [...(m.geri || []), eski].slice(-20);
    this.hamleSonrasi(m);
  },
  // Canlı oyunda dokunuş: hemen işler, sonucu beklemeden yalnız dokunana yollanır
  canli({ g } = {}, ben) {
    const m = this.masaZorunlu(ben), k = this.koltugu(m, ben), o = oyunBul(m.oyun);
    if (k < 0 || m.durum !== 'oynaniyor' || !o.canli || !o.canli(m.d) || m.koltuklar[k].vekil) return { oldu: false };
    const oldu = !!o.canliGirdi(m.d, k, g); this.canliIlet(m, [], k); return { oldu };
  },
  ipucu(_, ben) {
    const m = this.masaZorunlu(ben), k = this.koltugu(m, ben), o = oyunBul(m.oyun);
    if (m.turnuva || o.ipucuYok || m.koltuklar.filter((q) => !q.bot).length > 1) olmaz('Bu masada ipucu kullanılmaz.');
    if (m.durum !== 'oynaniyor' || m.d.sira !== k) olmaz('İpucu sıra sendeyken verilir.');
    return ipucu(m, k) || olmaz('Şu anda önerecek hamle bulunamadı.');
  },
  geriAl(_, ben) {
    const m = this.masaZorunlu(ben), g = m.geri || [];
    if (m.turnuva || m.durum !== 'oynaniyor' || !g.length || m.koltuklar.filter((q) => !q.bot).length > 1) olmaz('Geri alınacak hamle yok.');
    m.d = JSON.parse(g.pop()).d; delete m.ara; m.hamleNo++;
    m.olaylar.push({ no: ++m.no, m: 'Son hamle geri alındı.', ses: 'birakildi' });
    this.hamleSonrasi(m);
  },
  gunluk(_, ben) { const e = this.hesaplar[ben].gunluk || { gun: 0, seri: 0 }, g = this.gun(); return { oyun: this.gununOyunu(), tamam: e.gun === g, seri: e.gun >= g - 1 ? e.seri : 0 }; },
  // Turnuva: sekiz oyuncu, üç tur; rakipler her turda güçlenir
  turnuva(_, ben) { const t = this.hesaplar[ben].turnuva; return t && oyunBul(t.oyun) ? { ...t, turAdi: TURLAR[t.tur], rakip: t.rakipler[t.tur], kupa: this.hesaplar[ben].kupa || 0 } : null; },
  turnuvaKur({ oyun }, ben) {
    if (!turnuvaOyunlari().some((o) => o.id === oyun)) olmaz('Bu oyunla turnuva yapılmıyor.');
    const x = this.hesaplar[ben], ad = BOT_ADLARI.filter((a) => kucuk(a) !== ben), rakipler = [];
    while (rakipler.length < 3) { const a = ad[parseInt(this.rasgeleMetin().slice(0, 8), 16) % ad.length]; if (!rakipler.includes(a)) rakipler.push(a); }
    x.turnuva = { oyun, tur: 0, rakipler, durum: 'suruyor' }; this.yaz();
  },
  turnuvaMac(_, ben) {
    const x = this.hesaplar[ben], t = x.turnuva;
    if (!t || t.durum !== 'suruyor') olmaz('Süren bir turnuvan yok.');
    const acik = this.masasi(ben);
    if (acik && acik.turnuva && acik.durum === 'oynaniyor') return this.masaGoster(acik, ben);
    if (acik && !(acik.turnuva && acik.durum === 'bitti')) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    if (acik) this.masadanCik(acik, ben);
    ISTEK.masaKur.call(this, { oyun: t.oyun, acik: false }, ben);
    const m = this.masasi(ben);
    m.turnuva = { tur: t.tur, ad: TURLAR[t.tur] };
    m.koltuklar.push({ ad: t.rakipler[t.tur], bot: true, zorluk: t.tur, simge: BOT_ADLARI.indexOf(t.rakipler[t.tur]) % 12 });
    m.hiz = 'normal';
    this.basla(m); m.islendi = false; this.hamleSonrasi(m);
    return this.masaGoster(m, ben);
  },
  sohbet({ m: metin }, ben) {
    const m = this.masaZorunlu(ben);
    metin = String(metin || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    if (!metin) olmaz('Boş mesaj gönderilemez.');
    this.hizSinir(ben);
    m.sohbet.push({ no: ++m.sohbetNo, ad: this.hesaplar[ben].ad, h: ben, m: metin });
    if (m.sohbet.length > 60) m.sohbet.shift();
    this.masaIlet(m); this.yaz();
  },
  arkadaslar(_, ben) {
    const x = this.hesaplar[ben];
    const g = (h) => { const m = this.masasi(h); return { ad: this.hesaplar[h].ad, simge: this.hesaplar[h].simge, seviye: seviye(this.hesaplar[h].puan), cevrimici: this.cevrimici(h), ...this.hali(h), bildirim: (!this.cevrimici(h) && this.bildirimAlir(h, 'davet') && this.ulasir(ben, h)) || undefined, masa: m && m.durum === 'bekliyor' && m.acik ? m.id : null, izle: m && m.durum === 'oynaniyor' && m.acik ? m.id : null, oyun: m ? m.oyun : null }; };
    const sirali = (l) => l.filter((h) => this.hesaplar[h]).map(g).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
    return { arkadas: sirali(x.arkadas).sort((a, b) => b.cevrimici - a.cevrimici), gelen: sirali(x.gelen), giden: sirali(x.giden), engel: x.engel.map((h) => this.hesaplar[h].ad) };
  },
  // Arkadaşlık karşılıklıdır: istek gider, kabul edilince iki listeye de yazılır. Karşı taraf zaten istemişse hemen arkadaş olunur
  arkadasEkle({ ad }, ben) {
    const h = kucuk(ad), x = this.hesaplar[ben], y = this.hesaplar[h];
    if (!h) olmaz('Önce kullanıcı adını yaz.');
    if (h === ben) olmaz('Kendini arkadaş ekleyemezsin.');
    if (!y) olmaz('Bu adda bir oyuncu bulunamadı.');
    if (x.arkadas.includes(h)) olmaz('Bu oyuncu zaten arkadaşın.');
    if (x.engel.includes(h)) olmaz('Bu oyuncuyu engelledin. Önce engeli kaldır.');
    if (x.gelen.includes(h)) { ISTEK.istekCevap.call(this, { ad, kabul: true }, ben); return { arkadas: true }; }
    if (x.giden.includes(h)) olmaz('Bu oyuncuya zaten istek gönderdin, cevabı bekleniyor.');
    if (y.engel.includes(ben) || y.kimden === 'kimse') olmaz('Bu oyuncu arkadaşlık isteği almıyor.');
    if (x.giden.length >= 50) olmaz('Cevap bekleyen çok isteğin var. Önce bazılarını geri çek.');
    this.hizSinir(ben);
    x.giden.push(h); y.gelen.push(ben);
    this.ilet(h, 'arkadasIstegi', x.ad); this.bildir(h, 'istek', ben, `${x.ad} sana arkadaşlık isteği gönderdi`); this.yaz();
    return { arkadas: false };
  },
  istekCevap({ ad, kabul }, ben) {
    const h = kucuk(ad), x = this.hesaplar[ben];
    if (!x.gelen.includes(h) || !this.hesaplar[h]) olmaz('Bu istek artık yok.');
    if (kabul) { this.arkadasYap(ben, h); this.ilet(h, 'duyuru', `${x.ad} arkadaşlık isteğini kabul etti`); } else this.bagKopar(ben, h);
    this.ilet(h, 'arkadas', null); this.yaz();
  },
  istekGeri({ ad }, ben) { const h = kucuk(ad); if (!this.hesaplar[ben].giden.includes(h)) olmaz('Bu istek artık yok.'); this.bagKopar(ben, h); this.ilet(h, 'arkadas', null); this.yaz(); },
  arkadasSil({ ad }, ben) { const h = kucuk(ad); if (!this.hesaplar[h]) olmaz('Bu oyuncu bulunamadı.'); this.bagKopar(ben, h); this.ilet(h, 'arkadas', null); this.yaz(); },
  engelle({ ad }, ben) {
    const h = kucuk(ad), x = this.hesaplar[ben];
    if (!this.hesaplar[h] || h === ben) olmaz('Bu oyuncu engellenemez.');
    if (!x.engel.includes(h)) x.engel.push(h);
    this.bagKopar(ben, h); this.ilet(h, 'arkadas', null);
    this.yaz();
  },
  // Sekmelerdeki ve Menü'deki sayılar
  sayilar(_, ben) { const x = this.hesaplar[ben]; return { mesaj: Object.entries(x.mesaj || {}).reduce((t, [h, k]) => t + (this.hesaplar[h] && !x.engel.includes(h) ? k.yeni : 0), 0), gelen: x.gelen.length, kisi: ISTEK.oyuncular.call(this, {}, ben).length }; },
  // İsteğe bağlı profil bilgileri; null siler
  profilDuzenle(v, ben) {
    const b = { ...this.hesaplar[ben].bilgi };
    if (v.dogum !== undefined) {
      if (v.dogum !== null) {
        const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v.dogum), t = m && new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
        if (!m || t.getUTCMonth() !== m[2] - 1 || t.getUTCDate() !== +m[3] || +m[1] < 1900 || t.getTime() > this.simdi()) olmaz('Bu tarih geçerli değil. Günü, ayı ve yılı kontrol et.');
      }
      b.dogum = v.dogum;
    }
    if (v.cinsiyet !== undefined) { if (![null, 'kadin', 'erkek'].includes(v.cinsiyet)) olmaz('Böyle bir seçenek yok.'); b.cinsiyet = v.cinsiyet; }
    if (v.ulke !== undefined) { if (v.ulke !== null && !ulkeAdi(v.ulke)) olmaz('Bu ülke listede yok.'); b.ulke = v.ulke; }
    this.hesaplar[ben].bilgi = b; this.yaz();
    return this.profil(ben);
  },
  engelKaldir({ ad }, ben) { const x = this.hesaplar[ben]; x.engel = x.engel.filter((q) => q !== kucuk(ad)); this.yaz(); },
  sikayet({ ad, neden }, ben) { if (!this.hesaplar[kucuk(ad)]) olmaz('Bu oyuncu bulunamadı.'); this.sikayetler.push({ kim: ben, kime: kucuk(ad), neden: String(neden || '').slice(0, 200), an: this.simdi() }); this.yaz(); },
  davet({ ad }, ben) {
    const m = this.masaZorunlu(ben), h = kucuk(ad);
    if (!this.hesaplar[h] || (!this.cevrimici(h) && !this.bildirimAlir(h, 'davet'))) olmaz('Bu oyuncu şu anda çevrimiçi değil.');
    if (!this.ulasir(ben, h)) olmaz('Bu oyuncu davet almak istemiyor.');
    this.hizSinir(ben);
    m.atilan = (m.atilan || []).filter((q) => q !== h);
    this.ilet(h, 'davet', { kimden: this.hesaplar[ben].ad, masa: this.masaOzeti(m) });
    return { bildirim: this.bildir(h, 'davet', ben, `${this.hesaplar[ben].ad} seni ${oyunBul(m.oyun).ad} masasına çağırıyor`, { masa: m.id }) };
  },
  // ---- salon
  // Çevrimiçi oyuncular; engellenenler iki yönde de görünmez
  oyuncular(_, ben) {
    return [...new Set(Object.values(this.oturumlar))].filter((h) => h !== ben && this.hesaplar[h] && !this.engelli(ben, h)).map((h) => {
      const x = this.hesaplar[h], m = this.masasi(h);
      return { ad: x.ad, simge: x.simge, seviye: seviye(x.puan), ...this.iliski(ben, h), oyun: m ? m.oyun : null, masa: m && m.durum === 'bekliyor' && m.acik ? m.id : null, izle: m && m.durum === 'oynaniyor' && m.acik ? m.id : null };
    }).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  },
  salon(_, ben) { return this.salon.filter((s) => s.h === ben || (this.hesaplar[s.h] && !this.engelli(ben, s.h))).map((s) => ({ no: s.no, ad: s.ad, m: s.m, an: s.an, ben: s.h === ben, ...this.iliski(ben, s.h) })); },
  salonYaz({ m: metin }, ben) {
    metin = yazi(metin); this.hizSinir(ben);
    const s = { no: (this.salon.length ? this.salon[this.salon.length - 1].no : 0) + 1, h: ben, ad: this.hesaplar[ben].ad, m: metin, an: this.simdi() };
    this.salon.push(s); if (this.salon.length > 100) this.salon.shift();
    for (const h of new Set(Object.values(this.oturumlar))) if (h === ben || !this.engelli(ben, h)) this.ilet(h, 'salon', { no: s.no, ad: s.ad, m: s.m, an: s.an, ben: h === ben, ...this.iliski(h, ben) });
    this.yaz();
  },
  // Özel mesajlar: karşıdaki çevrimdışıysa da kalır, girince okur
  mesajYaz({ ad, m: metin }, ben) {
    const h = kucuk(ad);
    if (!this.hesaplar[h] || h === ben) olmaz('Bu adda bir oyuncu bulunamadı.');
    if (!this.ulasir(ben, h)) olmaz('Bu oyuncu özel mesaj almak istemiyor.');
    metin = yazi(metin); this.hizSinir(ben);
    this.mesajKoy(ben, h, metin);
  },
  // Sesli mesaj: v = base64 m4a, en çok 30 saniye. Kayıt ayrı depodadır, yazışmada yalnız kimliği durur
  async sesYolla({ ad, v, sn }, ben) {
    const h = kucuk(ad);
    if (!this.sesDeposu) olmaz('Sesli mesaj şu anda kullanılamıyor.');
    if (!this.hesaplar[h] || h === ben) olmaz('Bu adda bir oyuncu bulunamadı.');
    if (!this.ulasir(ben, h)) olmaz('Bu oyuncu özel mesaj almak istemiyor.');
    if (typeof v !== 'string' || v.length < 200 || v.length > 200000 || !/^[A-Za-z0-9+/]+=*$/.test(v)) olmaz('Ses kaydı gönderilemedi, yeniden dene.');
    this.hizSinir(ben);
    const l = (this.sesHiz = this.sesHiz || {}), an = this.simdi(); l[ben] = (l[ben] || []).filter((x) => an - x < 3600000); if (l[ben].length >= 60) olmaz('Bir saatte çok sesli mesaj gönderdin, biraz sonra yeniden dene.'); l[ben].push(an);
    const id = this.rasgeleMetin().slice(0, 16), s = Math.max(1, Math.min(30, Math.round(+sn) || 1));
    await this.sesDeposu.koy(id, v);
    if (!this.hesaplar[h] || !this.hesaplar[ben]) return void this.sesDeposu.sil([id]);
    this.mesajKoy(ben, h, `Sesli mesaj, ${s} saniye`, { ses: id, sn: s });
  },
  async sesAl({ ad, id }, ben) {
    const k = (this.hesaplar[ben].mesaj || {})[kucuk(ad)];
    if (!k || !k.l.some((x) => x.ses === id)) olmaz('Bu sesli mesaj bulunamadı.');
    const v = this.sesDeposu && await this.sesDeposu.al(id);
    return v || olmaz('Bu sesli mesajın süresi doldu.');
  },
  mesajlar(_, ben) {
    const k = this.hesaplar[ben].mesaj || {};
    return Object.keys(k).filter((h) => this.hesaplar[h] && !this.hesaplar[ben].engel.includes(h)).map((h) => { const son = k[h].l[k[h].l.length - 1]; return { ad: this.hesaplar[h].ad, simge: this.hesaplar[h].simge, yeni: k[h].yeni, son: son.m, benden: son.ben, an: son.an, cevrimici: this.cevrimici(h) }; }).sort((a, b) => b.an - a.an);
  },
  mesajOku({ ad }, ben) { const k = (this.hesaplar[ben].mesaj || {})[kucuk(ad)]; if (!k) return []; if (k.yeni) { k.yeni = 0; this.yaz(); } return k.l; },
  mesajSil({ ad }, ben) { const k = this.hesaplar[ben].mesaj || {}, x = k[kucuk(ad)]; delete k[kucuk(ad)]; if (x) this.sesTemizle(x.l); this.yaz(); },
  // Telefon bildirimi: jeton cihazındır, başka hesaba geçince eskisinden silinir
  bildirimKayit({ jeton }, ben) {
    if (typeof jeton !== 'string' || !/^Expo(nent)?PushToken\[[\w:-]{10,200}\]$/.test(jeton)) olmaz('Bildirimler açılamadı.');
    const x = this.hesaplar[ben]; if ((x.jeton || []).includes(jeton)) return;
    this.jetonSil(jeton); x.jeton = [...(x.jeton || []), jeton].slice(-5); this.yaz();
  },
  bildirimAyar({ tur, acik }, ben) { if (!BILDIRIM_TURLERI.includes(tur)) olmaz('Böyle bir seçenek yok.'); const x = this.hesaplar[ben]; x.bildirimKapali = (x.bildirimKapali || []).filter((q) => q !== tur); if (!acik) x.bildirimKapali.push(tur); this.yaz(); return this.profil(ben); },
  // Uygulamanın dili: Bilgi Yarışması'nın yalnız Türkçe soruları masadaki herkes Türkçe kullanıyorsa sorulur
  dil({ v }, ben) { if (!/^[a-z]{2}$/.test(v)) olmaz('Böyle bir seçenek yok.'); const x = this.hesaplar[ben]; if (x.dil !== v) { x.dil = v; this.yaz(); } },
  arkaplan({ v, p }, ben, oturum) { if (v) this.arka.set(oturum, { an: this.simdi(), p }); else this.arka.delete(oturum); this.arkadasaHaber(ben); },
  kimden({ kimden }, ben) { if (!['herkes', 'arkadas', 'kimse'].includes(kimden)) olmaz('Böyle bir seçenek yok.'); this.hesaplar[ben].kimden = kimden; this.yaz(); return this.profil(ben); },
  oyuncu({ ad }, ben) {
    const h = kucuk(ad), x = this.hesaplar[h];
    if (!x || x.engel.includes(ben)) olmaz('Bu oyuncu bulunamadı.');
    // Yaşı yalnız arkadaşları görür; 18 yaşından küçüğün yaşı kimseye gitmez
    const m = this.masasi(h), y = this.yas(x), yasi = y !== null && y >= 18 && this.hesaplar[ben].arkadas.includes(h) ? y : null;
    return { ad: x.ad, simge: x.simge, seviye: seviye(x.puan), puan: x.puan, istat: x.istat, yarim: x.yarim || 0, cevrimici: this.cevrimici(h), uzakta: this.hali(h).uzakta, ...this.iliski(ben, h), kayit: x.kayit, cinsiyet: (x.bilgi && x.bilgi.cinsiyet) || null, ulke: (x.bilgi && x.bilgi.ulke) || null, yas: yasi, masa: m && m.durum === 'bekliyor' && m.acik ? m.id : null, izle: m && m.durum === 'oynaniyor' && m.acik ? m.id : null };
  },
  izle({ id }, ben) {
    const m = this.masalar[String(id || '').trim()] || olmaz('Bu numarada bir masa yok.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    if (!m.acik || (this.hesaplar[m.kuranH] && this.engelli(ben, m.kuranH))) olmaz('Bu masa izlenemez.');
    if ((m.atilan || []).includes(ben)) olmaz('Bu masa izlenemez.');
    return this.izleyiciOl(m, ben);
  },
  // İzleyici ol: v true → koltuğunu bırakır, aynı masayı izler; v false → yeniden oturur (oyun sürüyorsa bitince)
  izleyici({ v }, ben) {
    const m = v ? this.masaZorunlu(ben) : this.masasi(ben) ? olmaz('Zaten masada oturuyorsun.') : this.izledigi(ben) || olmaz('Şu anda bir masada değilsin.'), x = this.hesaplar[ben];
    if (m.turnuva) olmaz('Turnuva maçında izleyici olunmaz.');
    if (v) {
      if (m.durum === 'oynaniyor') olmaz('Oyun sürerken izleyici olunmaz. Oyun bitince olabilirsin.');
      const kalan = m.koltuklar.find((k) => k.h && k.h !== ben && !k.ayrildi); if (!kalan) olmaz('Masada başka oyuncu yok. İzleyici olman için önce birinin oturması gerekir.');
      const i = this.koltugu(m, ben); if (m.durum === 'bitti') m.koltuklar[i].ayrildi = true; else m.koltuklar.splice(i, 1);
      if (m.kuranH === ben) { m.kuranH = kalan.h; m.kuran = kalan.ad; }
      m.izleyen = [...(m.izleyen || []), ben].slice(-30);
      return this.masaDegisti(m, `${x.ad} artık izliyor.`, 'ayrildi');
    }
    if (m.durum !== 'bekliyor') { const var_ = (m.oturacak || []).includes(ben); this.siraSil(m, ben); if (!var_) m.oturacak = [...(m.oturacak || []), ben]; this.masaIlet(m); this.yaz(); return { oturacak: !var_ }; }
    if (m.koltuklar.length >= oyunBul(m.oyun).enCok) olmaz('Masa dolu.');
    this.otur(m, ben);
    return this.masaDegisti(m, `${x.ad} masaya oturdu.`, 'katildi');
  },
  izleBirak(_, ben) { this.izlemeBirak(ben); },
  siralama({ oyun }) {
    return Object.values(this.hesaplar).map((x) => ({ ad: x.ad, simge: x.simge, puan: oyun ? ((x.istat[oyun] || {}).k || 0) : x.puan, seviye: seviye(x.puan) })).filter((x) => x.puan > 0).sort((a, b) => b.puan - a.puan).slice(0, 50);
  },
};
SunucuCekirdegi.prototype.botYap = function (m) {
  const sayi = () => parseInt(this.rasgeleMetin().slice(0, 8), 16);
  const dolu = new Set(m.koltuklar.map((k) => kucuk(k.ad)));
  const bos = BOT_ADLARI.filter((a) => !dolu.has(kucuk(a)));
  const ad = bos[sayi() % bos.length];
  const k = { ad, bot: true, zorluk: sayi() % 3, simge: BOT_ADLARI.indexOf(ad) % 12 };
  while (m.koltuklar.length < 12 && m.koltuklar.some((x) => x.simge === k.simge)) k.simge = (k.simge + 1) % 12;
  return k;
};
SunucuCekirdegi.prototype.botKoy = function (m) { const k = this.botYap(m); m.koltuklar.push(k); return k; };
export const ISTEKLER = Object.keys(ISTEK);
export const OYUN_SAYISI = OYUNLAR.length;
