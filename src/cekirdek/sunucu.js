// Masabaşı sunucu çekirdeği: hesap, lobi, masa, sohbet, arkadaşlık. Saf JavaScript.
// Telefonda YerelSunucu bunun içinde tek oturumla çalışır; internet sunucusu kurulunca aynı sınıf
// orada çok oturumla çalışacak. Bağlantı türünü bilmez: istek(oturum, ad, veri) alır, gonder(oturum, tur, veri) ile iletir.
import { kucukHarf } from './dil';
import { oyunBul, OYUNLAR } from '../oyunlar';
import { yeniMasa, baslat, hamleYap, botHamlesi, masaGorunumu, izleyiciGorunumu, ipucu } from './masa';

export const BOT_ADLARI = ['Defne', 'Kerem', 'Nehir', 'Aras', 'Zeynep', 'Toprak', 'Leyla', 'Ozan', 'İpek', 'Deniz', 'Selim', 'Yaman'];
export const HIZLAR = { yavas: 3200, normal: 1900, hizli: 900 };
const AD_KURALI = /^[A-Za-z0-9_çğıöşüÇĞİÖŞÜâîûÂÎÛ]{3,16}$/;
const kucuk = (s) => kucukHarf(String(s || '').trim());
export const TURLAR = ['Çeyrek final', 'Yarı final', 'Final'];
export const turnuvaOyunlari = () => OYUNLAR.filter((o) => o.enAz <= 2 && o.enCok >= 2 && (!o.sayilar || o.sayilar.includes(2)));
export const seviye = (p) => Math.floor(Math.sqrt((p || 0) / 40)) + 1;
export const seviyePuani = (s) => 40 * (s - 1) ** 2;

class Hata extends Error {}
const olmaz = (m) => { throw new Hata(m); };
const yazi = (m) => String(m || '').replace(/\s+/g, ' ').trim().slice(0, 200) || olmaz('Boş mesaj gönderilemez.');

export class SunucuCekirdegi {
  // ozet(parola, tuz) → Promise<metin>; kaydet(durum) kalıcı kayıt; rasgeleMetin() kimlik üretir
  constructor({ ozet, kaydet, gonder, rasgeleMetin, simdi = () => Date.now(), sonra = (f, ms) => setTimeout(f, ms), iptal = (i) => clearTimeout(i), kopmaBekle = 0, durum }) {
    // kopmaBekle: bağlantısı kopan oyuncunun sırası gelince kaç saniye beklenip yerine bilgisayar oynasın (0: hep beklenir)
    Object.assign(this, { ozet, kaydet, gonder, rasgeleMetin, simdi, sonra, iptal, kopmaBekle });
    this.salon = (durum && durum.salon) || [];
    this.hiz = {}; this.cikis = {};
    this.hesaplar = (durum && durum.hesaplar) || {};
    this.belirtecler = (durum && durum.belirtecler) || {};
    this.masalar = (durum && durum.masalar) || {};
    // Listeden çıkarılmış oyunun açık masası sürdürülemez
    for (const id in this.masalar) if (!oyunBul(this.masalar[id].oyun)) delete this.masalar[id];
    this.sikayetler = (durum && durum.sikayetler) || [];
    this.oturumlar = {}; // oturum → hesap anahtarı
    this.saat = {};
  }

  dok() { return { hesaplar: this.hesaplar, belirtecler: this.belirtecler, masalar: this.masalar, sikayetler: this.sikayetler, salon: this.salon }; }
  yaz() { this.kaydet(this.dok()); }

  // Masanın açık kalan koltuğu: ayrılan ya da kayıttan açılan masada yeri duran oyuncu
  bosYeri(m, h) { return m.koltuklar.findIndex((k) => k.h === h && k.ayrildi); }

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

  koptu(oturum) {
    const h = this.oturumlar[oturum];
    delete this.oturumlar[oturum];
    if (!h) return;
    this.cikis[h] = this.simdi();
    this.izlemeBirak(h);
    this.arkadasaHaber(h); this.lobiHaber();
    const m = this.masasi(h); if (m) this.zamanla(m);
  }
  // Bağlanan oyuncuyu arkadaşlarına duyurur; kısa kopmalarda susar
  baglandi(h, yeni) {
    this.arkadasaHaber(h); this.lobiHaber();
    if (yeni && !(this.simdi() - this.cikis[h] < 120000)) for (const x in this.hesaplar) if (this.hesaplar[x].arkadas.includes(h) && !this.hesaplar[h].engel.includes(x)) this.ilet(x, 'arkadasGeldi', this.hesaplar[h].ad);
    const m = this.masasi(h); if (m && m.durum === 'oynaniyor') this.zamanla(m);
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
  izlemeBirak(h) { const m = this.izledigi(h); if (m) { m.izleyen = m.izleyen.filter((x) => x !== h); this.masaIlet(m); } }
  masaSil(m, neden) { (m.izleyen || []).forEach((h) => this.ilet(h, 'cikarildin_masa', neden)); this.iptal(this.saat[m.id]); delete this.masalar[m.id]; }

  // ---- yardımcılar
  profil(h) {
    const x = this.hesaplar[h];
    return { ad: x.ad, simge: x.simge, puan: x.puan, seviye: seviye(x.puan), istat: x.istat, gecmis: x.gecmis, seri: x.seri, enSeri: x.enSeri, kayit: x.kayit, yarim: x.yarim || 0, kimden: x.kimden || 'herkes', kupa: x.kupa || 0 };
  }
  cevrimici(h) { return Object.values(this.oturumlar).includes(h); }
  ilet(h, tur, veri) { for (const o in this.oturumlar) if (this.oturumlar[o] === h) this.gonder(o, tur, veri); }
  arkadasaHaber(h) { for (const x in this.hesaplar) if (this.hesaplar[x].arkadas.includes(h)) this.ilet(x, 'arkadas', null); }
  lobiHaber() { for (const o in this.oturumlar) this.gonder(o, 'lobi', null); }
  masasi(h) { return Object.values(this.masalar).find((m) => m.koltuklar.some((k) => k.h === h && !k.ayrildi)); }
  masaZorunlu(h) { return this.masasi(h) || olmaz('Şu anda bir masada değilsin.'); }
  koltugu(m, h) { return m.koltuklar.findIndex((k) => k.h === h && !k.ayrildi); }
  masaGoster(m, h) {
    const k = this.koltugu(m, h);
    const g = k < 0 ? izleyiciGorunumu(m) : masaGorunumu(m, k);
    g.izleyen = (m.izleyen || []).map((x) => this.hesaplar[x].ad);
    const eng = this.hesaplar[h].engel;
    g.sohbet = m.sohbet.filter((s) => !eng.includes(s.h)).map(({ no, ad, m: metin, h: kim }) => ({ no, ad, m: metin, ben: kim === h }));
    g.kurucu = m.kuranH === h;
    const o = oyunBul(m.oyun), yalniz = !m.turnuva && m.koltuklar.filter((q) => !q.bot).length === 1;
    g.turnuva = m.turnuva || undefined;
    g.kazanc = m.durum === 'bitti' && k >= 0 ? m.koltuklar[k].kazanc : 0;
    g.ipucuVar = yalniz && !o.ipucuYok && k >= 0;
    g.geriVar = yalniz && !!(m.geri && m.geri.length) && m.durum === 'oynaniyor';
    g.sure = m.sure; g.hiz = m.hiz; g.sonAn = m.sonAn || 0;
    g.koltuklar = g.koltuklar.map((x, i) => ({ ...x, simge: m.koltuklar[i].simge }));
    return g;
  }
  masaIlet(m) { for (const k of m.koltuklar) if (k.h && !k.ayrildi) this.ilet(k.h, 'masa', this.masaGoster(m, k.h)); for (const h of m.izleyen || []) this.ilet(h, 'masa', this.masaGoster(m, h)); }
  masaOzeti(m) { return { id: m.id, oyun: m.oyun, kuran: m.kuran, dolu: m.koltuklar.length, enCok: oyunBul(m.oyun).enCok, durum: m.durum, ayar: m.ayar, adlar: m.koltuklar.map((k) => k.ad) }; }

  oturumAc(h, oturum) {
    for (const o in this.oturumlar) if (this.oturumlar[o] === h && o !== oturum) { this.gonder(o, 'cikarildin', 'Hesabına başka bir cihazdan girildi.'); delete this.oturumlar[o]; }
    const yeni = !this.cevrimici(h);
    this.oturumlar[oturum] = h;
    const b = this.rasgeleMetin();
    this.belirtecler[b] = h;
    this.yaz();
    this.baglandi(h, yeni);
    return { belirtec: b, profil: this.profil(h) };
  }
  parolaDenetle(p) { if (typeof p !== 'string' || p.length < 6) olmaz('Parola en az 6 karakter olmalı.'); if (p.length > 64) olmaz('Parola en çok 64 karakter olabilir.'); }

  // ---- masa akışı
  zamanla(m) {
    this.iptal(this.saat[m.id]);
    m.sonAn = 0;
    if (m.durum !== 'oynaniyor') return;
    const s = m.koltuklar[m.d.sira];
    if (!s) return;
    const bot = s.bot || s.ayrildi;
    const kopuk = !bot && this.kopmaBekle > 0 && !this.cevrimici(s.h);
    if (!bot && !m.sure && !kopuk) return;
    const bekle = bot ? HIZLAR[m.hiz] || HIZLAR.normal : (kopuk ? (m.sure ? Math.min(m.sure, this.kopmaBekle) : this.kopmaBekle) : m.sure) * 1000;
    if (!bot) m.sonAn = this.simdi() + bekle;
    this.saat[m.id] = this.sonra(() => {
      if (!this.masalar[m.id] || m.durum !== 'oynaniyor') return;
      if (!bot) { m.olaylar.push({ no: ++m.no, m: kopuk ? `${s.ad} bağlantısı koptuğu için yerine bilgisayar oynadı.` : `${s.ad} süresini doldurdu, yerine bilgisayar oynadı.`, ses: 'ceza', ozel: { [m.d.sira]: 'Süren doldu, yerine bilgisayar oynadı.' } }); }
      try { botHamlesi(m); } catch (e) { console.warn('bot', m.oyun, e); }
      this.hamleSonrasi(m);
    }, bekle);
  }
  hamleSonrasi(m) {
    if (m.durum === 'bitti' && !m.islendi) this.sonucIsle(m);
    this.zamanla(m);
    this.masaIlet(m);
    this.yaz();
  }
  sonucIsle(m) {
    m.islendi = true;
    const insan = m.koltuklar.filter((k) => k.h).length;
    m.koltuklar.forEach((k, i) => {
      if (!k.h || k.ayrildi || !this.hesaplar[k.h]) return;
      const x = this.hesaplar[k.h];
      const s = m.sonuc.siralama.find((q) => q.k === i);
      const kazandi = s.yer === 1 && !m.sonuc.berabere && m.koltuklar.length > 1;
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
    if (m.durum === 'oynaniyor') { m.koltuklar[i].ayrildi = true; m.olaylar.push({ no: ++m.no, m: `${m.koltuklar[i].ad} masadan ayrıldı, yerine bilgisayar oynuyor.`, ses: 'ayrildi' }); } else { m.koltuklar.splice(i, 1); }
    const insan = m.koltuklar.filter((k) => k.h && !k.ayrildi);
    if (!insan.length) this.masaSil(m, 'İzlediğin masa kapandı.'); else {
      if (m.kuranH === h) { m.kuranH = insan[0].h; m.kuran = insan[0].ad; }
      if (m.durum === 'oynaniyor') this.zamanla(m);
      this.masaIlet(m);
    }
    this.lobiHaber();
    this.yaz();
  }
  // Kayıttan dönünce yarım kalan masaların saatini yeniden kurar
  uyan() { for (const id in this.masalar) this.masalar[id].izleyen = []; for (const id in this.masalar) this.zamanla(this.masalar[id]); }
}

const ACIK = new Set(['kayit', 'giris', 'surdur']);
const bosHesap = (ad, tuz, ozet, an) => ({ ad, tuz, ozet, kayit: an, simge: 0, puan: 0, istat: {}, gecmis: [], arkadas: [], engel: [], seri: 0, enSeri: 0 });

const ISTEK = {
  async kayit({ ad, parola }, _, oturum) {
    ad = String(ad || '').trim();
    if (!AD_KURALI.test(ad)) olmaz('Kullanıcı adı 3 ile 16 karakter olmalı; harf, rakam ve alt çizgi kullanabilirsin.');
    this.parolaDenetle(parola);
    if (this.hesaplar[kucuk(ad)]) olmaz('Bu kullanıcı adı alınmış, başka bir ad dene.');
    const tuz = this.rasgeleMetin();
    const o = await this.ozet(parola, tuz);
    if (this.hesaplar[kucuk(ad)]) olmaz('Bu kullanıcı adı alınmış, başka bir ad dene.');
    this.hesaplar[kucuk(ad)] = bosHesap(ad, tuz, o, this.simdi());
    return this.oturumAc(kucuk(ad), oturum);
  },
  async giris({ ad, parola }, _, oturum) {
    const h = kucuk(ad), x = this.hesaplar[h];
    if (!x || (await this.ozet(String(parola || ''), x.tuz)) !== x.ozet) olmaz('Kullanıcı adı ya da parola yanlış.');
    return this.oturumAc(h, oturum);
  },
  async surdur({ belirtec }, _, oturum) {
    const h = this.belirtecler[belirtec];
    if (!h || !this.hesaplar[h]) olmaz('Oturumun süresi dolmuş, yeniden giriş yap.');
    const yeni = !this.cevrimici(h);
    this.oturumlar[oturum] = h;
    this.baglandi(h, yeni);
    return { belirtec, profil: this.profil(h) };
  },
  cikis({ belirtec }, ben, oturum) { const m = this.masasi(ben); if (m) this.masadanCik(m, ben); delete this.belirtecler[belirtec]; this.koptu(oturum); this.yaz(); },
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
    delete this.hesaplar[ben];
    this.salon = this.salon.filter((s) => s.h !== ben);
    for (const h in this.hesaplar) if (this.hesaplar[h].mesaj) delete this.hesaplar[h].mesaj[ben];
    for (const b in this.belirtecler) if (this.belirtecler[b] === ben) delete this.belirtecler[b];
    for (const h in this.hesaplar) for (const l of ['arkadas', 'engel']) this.hesaplar[h][l] = this.hesaplar[h][l].filter((q) => q !== ben);
    delete this.oturumlar[oturum];
    this.yaz();
  },
  masalar(_, ben) {
    const eng = this.hesaplar[ben].engel;
    return Object.values(this.masalar).filter((m) => !eng.includes(m.kuranH) && ((m.acik && m.durum !== 'bitti') || this.bosYeri(m, ben) >= 0)).map((m) => ({ ...this.masaOzeti(m), yerin: this.bosYeri(m, ben) >= 0 }));
  },
  masam(_, ben) { const m = this.masasi(ben) || this.izledigi(ben); return m ? this.masaGoster(m, ben) : null; },
  // Masa seçenekleri: oyun sürerken yalnız hız ve süre değişir
  // Masadaki kişi sayısı: eksikse bilgisayar oturur, fazlaysa son gelen bilgisayarlar kalkar
  kisi({ n, zorluk }, ben) {
    const m = this.masaZorunlu(ben), o = oyunBul(m.oyun);
    if (m.kuranH !== ben) olmaz('Bunu yalnız masayı kuran yapabilir.');
    if (m.durum === 'oynaniyor') olmaz('Oyun sürerken değiştirilemez.');
    if (!(n >= o.enAz && n <= o.enCok)) olmaz('Bu oyun o kadar kişiyle oynanmaz.');
    m.koltuklar = m.koltuklar.filter((k) => !k.ayrildi);
    while (m.koltuklar.length > n) { const i = m.koltuklar.findLastIndex((k) => k.bot); if (i < 0) olmaz('Masada daha çok oyuncu oturuyor.'); m.koltuklar.splice(i, 1); }
    while (m.koltuklar.length < n) this.botKoy(m, zorluk);
    this.masaIlet(m); this.lobiHaber(); this.yaz();
  },
  ayarDegis({ ayar, sure, hiz, acik, zorluk }, ben) {
    const m = this.masaZorunlu(ben);
    if (m.turnuva && (ayar || zorluk !== undefined)) olmaz('Turnuva maçında kurallar değişmez.');
    if (m.kuranH !== ben) olmaz('Seçenekleri yalnız masayı kuran değiştirebilir.');
    if (ayar) {
      if (m.durum === 'oynaniyor') olmaz('Oyunun kuralları oyun sürerken değiştirilemez.');
      for (const s of oyunBul(m.oyun).ayarlar || []) if (s.secenekler.some((x) => x[0] === ayar[s.id])) m.ayar[s.id] = ayar[s.id];
    }
    if ([0, 30, 60, 120].includes(sure)) m.sure = sure;
    if (HIZLAR[hiz]) m.hiz = hiz;
    if (typeof acik === 'boolean') m.acik = acik;
    if ([0, 1, 2].includes(zorluk)) m.koltuklar.forEach((k) => { if (k.bot) k.zorluk = zorluk; });
    if (m.durum === 'oynaniyor') this.zamanla(m);
    this.masaIlet(m); this.lobiHaber(); this.yaz();
  },
  // Masayı olduğu gibi saklar. Oyun sürüyorsa kaydeden masadan kalkar, sonra kaldığı yerden açar.
  masaKaydet(_, ben) {
    const m = this.masaZorunlu(ben), x = this.hesaplar[ben];
    if (m.kuranH !== ben) olmaz('Masayı yalnız kuran kaydedebilir.');
    if (m.turnuva) olmaz('Turnuva maçı kaydedilmez. Bekletip sonra sürdürebilirsin.');
    if (m.durum === 'bitti') olmaz('Bu oyun bitti. Yeniden başlatınca kaydedebilirsin.');
    x.kayitlar = x.kayitlar || [];
    if (x.kayitlar.filter((k) => oyunBul(k.m.oyun)).length >= 20) olmaz('En çok 20 masa kaydedebilirsin. Önce eskilerden birini sil.');
    const suruyor = m.durum === 'oynaniyor';
    const kopya = JSON.parse(JSON.stringify(m));
    kopya.sohbet = []; kopya.izleyen = [];
    if (!suruyor) kopya.koltuklar = kopya.koltuklar.filter((k) => k.bot || k.h === ben);
    x.kayitlar.unshift({ id: this.rasgeleMetin().slice(0, 12), an: this.simdi(), m: kopya });
    if (suruyor) {
      m.koltuklar.forEach((k) => { if (k.h && k.h !== ben && !k.ayrildi) this.ilet(k.h, 'cikarildin_masa', `${x.ad} masayı kaydedip kapattı.`); });
      this.masaSil(m, 'İzlediğin masa kaydedilip kapatıldı.'); this.lobiHaber();
    }
    this.yaz();
    return { suruyor };
  },
  kayitlar(_, ben) {
    return (this.hesaplar[ben].kayitlar || []).filter((k) => oyunBul(k.m.oyun)).map(({ id, an, m }) => ({ id, an, oyun: m.oyun, durum: m.durum, adlar: m.koltuklar.filter((k) => k.h !== ben).map((k) => k.ad), hamle: m.hamleNo, ayar: m.ayar }));
  },
  kayitAc({ id }, ben) {
    const x = this.hesaplar[ben], i = (x.kayitlar || []).findIndex((k) => k.id === id);
    if (i < 0) olmaz('Bu kayıt bulunamadı.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    const m = JSON.parse(JSON.stringify(x.kayitlar[i].m));
    this.izlemeBirak(ben);
    // Yarım oyun açılınca kayıttan çıkar; hazır masa düzeni durur, yeniden kullanılabilir
    if (m.durum === 'oynaniyor') x.kayitlar.splice(i, 1);
    while (this.masalar[m.id]) m.id = String(1000 + (parseInt(this.rasgeleMetin().slice(0, 8), 16) % 9000));
    m.kuranH = ben; m.kuran = x.ad; m.sonAn = 0;
    m.koltuklar.forEach((k) => { if (k.h === ben) { k.ad = x.ad; k.simge = x.simge; k.ayrildi = false; } else if (k.h) k.ayrildi = true; });
    m.olaylar.push({ no: ++m.no, m: m.durum === 'oynaniyor' ? 'Kayıtlı oyun kaldığı yerden sürüyor.' : 'Kayıtlı masa açıldı.' });
    this.masalar[m.id] = m;
    this.zamanla(m); this.lobiHaber(); this.yaz();
    return this.masaGoster(m, ben);
  },
  kayitSil({ id }, ben) { const x = this.hesaplar[ben]; x.kayitlar = (x.kayitlar || []).filter((k) => k.id !== id); this.yaz(); },
  masaKur({ oyun, ayar, acik, sure, hiz, bot, zorluk, kisi }, ben) {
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
    for (let i = 0; i < (bot || 0) && m.koltuklar.length < o.enCok; i++) this.botKoy(m, zorluk);
    if (kisi >= o.enAz && kisi <= o.enCok) while (m.koltuklar.length < kisi) this.botKoy(m, zorluk);
    if (bot !== undefined && (m.koltuklar.length >= o.enAz) && bot >= 0) { const e = baslat(m); if (e) { delete this.masalar[id]; olmaz(e); } this.zamanla(m); }
    this.lobiHaber();
    this.yaz();
    return this.masaGoster(m, ben);
  },
  katil({ id }, ben) {
    const m = this.masalar[String(id || '').trim()] || olmaz('Bu numarada bir masa yok.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    this.izlemeBirak(ben);
    const yer = this.bosYeri(m, ben);
    if (yer >= 0) {
      m.koltuklar[yer].ayrildi = false;
      m.olaylar.push({ no: ++m.no, m: `${m.koltuklar[yer].ad} masaya geri döndü.`, ses: 'katildi' });
      this.zamanla(m); this.masaIlet(m); this.lobiHaber(); this.yaz();
      return this.masaGoster(m, ben);
    }
    if (m.durum !== 'bekliyor') olmaz('Bu masada oyun başlamış.');
    if (this.hesaplar[m.kuranH] && this.hesaplar[m.kuranH].engel.includes(ben)) olmaz('Bu masaya katılamazsın.');
    if (m.koltuklar.length >= oyunBul(m.oyun).enCok) olmaz('Masa dolu.');
    const x = this.hesaplar[ben];
    m.koltuklar.push({ ad: x.ad, h: ben, simge: x.simge });
    m.olaylar.push({ no: ++m.no, m: `${x.ad} masaya oturdu.`, ses: 'katildi' });
    this.masaIlet(m); this.lobiHaber(); this.yaz();
    return this.masaGoster(m, ben);
  },
  ayril(_, ben) { this.masadanCik(this.masaZorunlu(ben), ben); },
  botEkle({ zorluk }, ben) {
    const m = this.masaZorunlu(ben);
    if (m.kuranH !== ben) olmaz('Bunu yalnız masayı kuran yapabilir.');
    if (m.durum === 'oynaniyor') olmaz('Oyun sürerken değiştirilemez.');
    if (m.koltuklar.length >= oyunBul(m.oyun).enCok) olmaz('Masa dolu.');
    const k = this.botKoy(m, zorluk);
    m.olaylar.push({ no: ++m.no, m: `Bilgisayar oyuncusu ${k.ad} masaya oturdu.`, ses: 'katildi' });
    this.masaIlet(m); this.lobiHaber(); this.yaz();
  },
  kaldir({ k }, ben) {
    const m = this.masaZorunlu(ben);
    if (m.kuranH !== ben) olmaz('Bunu yalnız masayı kuran yapabilir.');
    if (m.durum === 'oynaniyor') olmaz('Oyun sürerken değiştirilemez.');
    const x = m.koltuklar[k];
    if (!x || x.h === ben) olmaz('Bu koltuk boşaltılamaz.');
    m.koltuklar.splice(k, 1);
    m.olaylar.push({ no: ++m.no, m: `${x.ad} masadan kalktı.`, ses: 'ayrildi' });
    if (x.h) this.ilet(x.h, 'cikarildin_masa', 'Masayı kuran seni masadan kaldırdı.');
    this.masaIlet(m); this.lobiHaber(); this.yaz();
  },
  // doldur: eksik koltuklara bilgisayar oturtup başlatır
  baslat({ doldur, zorluk } = {}, ben) {
    const m = this.masaZorunlu(ben);
    if (m.kuranH !== ben) olmaz('Oyunu yalnız masayı kuran başlatabilir.');
    if (m.turnuva && m.durum === 'bitti' && !m.sonuc.berabere) olmaz('Bu turnuva maçı bitti.');
    m.geri = [];
    if (m.durum === 'oynaniyor') olmaz('Oyun zaten sürüyor.');
    m.koltuklar = m.koltuklar.filter((k) => !k.ayrildi);
    if (doldur) { const o = oyunBul(m.oyun); while (m.koltuklar.length < (o.kisi || o.enAz) || (o.sayilar && !o.sayilar.includes(m.koltuklar.length))) this.botKoy(m, zorluk); }
    const e = baslat(m);
    if (e) olmaz(e);
    m.islendi = false;
    this.lobiHaber();
    this.hamleSonrasi(m);
  },
  hamle({ h, no }, ben) {
    const m = this.masaZorunlu(ben);
    if (no !== undefined && no !== m.hamleNo && !(h && h.k === 'duzen')) return; // çift dokunma ya da gecikmiş istek
    const o = oyunBul(m.oyun), eski = o.geriAl && !m.turnuva && m.koltuklar.filter((k) => !k.bot).length === 1 ? JSON.stringify({ d: m.d, ek: m.no }) : null;
    const e = hamleYap(m, this.koltugu(m, ben), h);
    if (e) olmaz(e);
    if (eski && m.durum === 'oynaniyor') m.geri = [...(m.geri || []), eski].slice(-20);
    this.hamleSonrasi(m);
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
    m.d = JSON.parse(g.pop()).d; m.hamleNo++;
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
    baslat(m); m.islendi = false; this.hamleSonrasi(m);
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
    const g = (h) => { const m = this.masasi(h); return { ad: this.hesaplar[h].ad, simge: this.hesaplar[h].simge, seviye: seviye(this.hesaplar[h].puan), cevrimici: this.cevrimici(h), masa: m && m.durum === 'bekliyor' && m.acik ? m.id : null, izle: m && m.durum === 'oynaniyor' && m.acik ? m.id : null, oyun: m ? m.oyun : null }; };
    return { arkadas: x.arkadas.map(g), engel: x.engel.map((h) => this.hesaplar[h].ad) };
  },
  arkadasEkle({ ad }, ben) {
    const h = kucuk(ad);
    if (!h) olmaz('Önce kullanıcı adını yaz.');
    if (h === ben) olmaz('Kendini arkadaş ekleyemezsin.');
    if (!this.hesaplar[h]) olmaz('Bu adda bir oyuncu bulunamadı.');
    const x = this.hesaplar[ben];
    if (x.arkadas.includes(h)) olmaz('Bu oyuncu zaten arkadaş listende.');
    x.arkadas.push(h); x.engel = x.engel.filter((q) => q !== h);
    this.yaz();
  },
  arkadasSil({ ad }, ben) { const x = this.hesaplar[ben]; x.arkadas = x.arkadas.filter((q) => q !== kucuk(ad)); this.yaz(); },
  engelle({ ad }, ben) {
    const h = kucuk(ad), x = this.hesaplar[ben];
    if (!this.hesaplar[h] || h === ben) olmaz('Bu oyuncu engellenemez.');
    if (!x.engel.includes(h)) x.engel.push(h);
    x.arkadas = x.arkadas.filter((q) => q !== h);
    this.yaz();
  },
  engelKaldir({ ad }, ben) { const x = this.hesaplar[ben]; x.engel = x.engel.filter((q) => q !== kucuk(ad)); this.yaz(); },
  sikayet({ ad, neden }, ben) { if (!this.hesaplar[kucuk(ad)]) olmaz('Bu oyuncu bulunamadı.'); this.sikayetler.push({ kim: ben, kime: kucuk(ad), neden: String(neden || '').slice(0, 200), an: this.simdi() }); this.yaz(); },
  davet({ ad }, ben) {
    const m = this.masaZorunlu(ben), h = kucuk(ad);
    if (!this.hesaplar[h] || !this.cevrimici(h)) olmaz('Bu oyuncu şu anda çevrimiçi değil.');
    if (!this.ulasir(ben, h)) olmaz('Bu oyuncu davet almak istemiyor.');
    this.hizSinir(ben);
    this.ilet(h, 'davet', { kimden: this.hesaplar[ben].ad, masa: this.masaOzeti(m) });
  },
  // ---- salon
  // Çevrimiçi oyuncular; engellenenler iki yönde de görünmez
  oyuncular(_, ben) {
    return [...new Set(Object.values(this.oturumlar))].filter((h) => h !== ben && this.hesaplar[h] && !this.engelli(ben, h)).map((h) => {
      const x = this.hesaplar[h], m = this.masasi(h);
      return { ad: x.ad, simge: x.simge, seviye: seviye(x.puan), arkadas: this.hesaplar[ben].arkadas.includes(h), oyun: m ? m.oyun : null, masa: m && m.durum === 'bekliyor' && m.acik ? m.id : null, izle: m && m.durum === 'oynaniyor' && m.acik ? m.id : null };
    }).sort((a, b) => b.arkadas - a.arkadas || a.ad.localeCompare(b.ad, 'tr'));
  },
  salon(_, ben) { return this.salon.filter((s) => s.h === ben || (this.hesaplar[s.h] && !this.engelli(ben, s.h))).map((s) => ({ no: s.no, ad: s.ad, m: s.m, an: s.an, ben: s.h === ben })); },
  salonYaz({ m: metin }, ben) {
    metin = yazi(metin); this.hizSinir(ben);
    const s = { no: (this.salon.length ? this.salon[this.salon.length - 1].no : 0) + 1, h: ben, ad: this.hesaplar[ben].ad, m: metin, an: this.simdi() };
    this.salon.push(s); if (this.salon.length > 100) this.salon.shift();
    for (const h of new Set(Object.values(this.oturumlar))) if (h === ben || !this.engelli(ben, h)) this.ilet(h, 'salon', { no: s.no, ad: s.ad, m: s.m, an: s.an, ben: h === ben });
    this.yaz();
  },
  // Özel mesajlar: karşıdaki çevrimdışıysa da kalır, girince okur
  mesajYaz({ ad, m: metin }, ben) {
    const h = kucuk(ad);
    if (!this.hesaplar[h] || h === ben) olmaz('Bu adda bir oyuncu bulunamadı.');
    if (!this.ulasir(ben, h)) olmaz('Bu oyuncu özel mesaj almak istemiyor.');
    metin = yazi(metin); this.hizSinir(ben);
    const an = this.simdi();
    for (const [x, y] of [[ben, h], [h, ben]]) {
      const k = (this.hesaplar[x].mesaj = this.hesaplar[x].mesaj || {}), y1 = (k[y] = k[y] || { l: [], yeni: 0 });
      y1.l.push({ ben: x === ben, m: metin, an }); if (y1.l.length > 50) y1.l.shift();
      y1.yeni = x === h ? y1.yeni + 1 : 0;
      const eski = Object.keys(k).sort((p, q) => k[q].l[k[q].l.length - 1].an - k[p].l[k[p].l.length - 1].an).slice(40); eski.forEach((p) => delete k[p]);
    }
    this.ilet(h, 'mesaj', { ad: this.hesaplar[ben].ad, m: metin });
    this.yaz();
  },
  mesajlar(_, ben) {
    const k = this.hesaplar[ben].mesaj || {};
    return Object.keys(k).filter((h) => this.hesaplar[h] && !this.hesaplar[ben].engel.includes(h)).map((h) => { const son = k[h].l[k[h].l.length - 1]; return { ad: this.hesaplar[h].ad, simge: this.hesaplar[h].simge, yeni: k[h].yeni, son: son.m, benden: son.ben, an: son.an, cevrimici: this.cevrimici(h) }; }).sort((a, b) => b.an - a.an);
  },
  mesajOku({ ad }, ben) { const k = (this.hesaplar[ben].mesaj || {})[kucuk(ad)]; if (!k) return []; if (k.yeni) { k.yeni = 0; this.yaz(); } return k.l; },
  mesajSil({ ad }, ben) { delete (this.hesaplar[ben].mesaj || {})[kucuk(ad)]; this.yaz(); },
  kimden({ kimden }, ben) { if (!['herkes', 'arkadas', 'kimse'].includes(kimden)) olmaz('Böyle bir seçenek yok.'); this.hesaplar[ben].kimden = kimden; this.yaz(); return this.profil(ben); },
  oyuncu({ ad }, ben) {
    const h = kucuk(ad), x = this.hesaplar[h];
    if (!x || x.engel.includes(ben)) olmaz('Bu oyuncu bulunamadı.');
    return { ad: x.ad, simge: x.simge, seviye: seviye(x.puan), puan: x.puan, istat: x.istat, yarim: x.yarim || 0, cevrimici: this.cevrimici(h), arkadas: this.hesaplar[ben].arkadas.includes(h), engel: this.hesaplar[ben].engel.includes(h) };
  },
  izle({ id }, ben) {
    const m = this.masalar[String(id || '').trim()] || olmaz('Bu numarada bir masa yok.');
    if (this.masasi(ben)) olmaz('Zaten bir masadasın. Önce o masadan ayrıl.');
    if (!m.acik || (this.hesaplar[m.kuranH] && this.engelli(ben, m.kuranH))) olmaz('Bu masa izlenemez.');
    if (m.durum !== 'oynaniyor') olmaz('Bu masada süren bir oyun yok.');
    if (m.koltuklar.length < 2) olmaz('Tek kişilik oyun izlenemez.');
    this.izlemeBirak(ben);
    m.izleyen = [...(m.izleyen || []), ben].slice(-30);
    this.masaIlet(m);
    return this.masaGoster(m, ben);
  },
  izleBirak(_, ben) { this.izlemeBirak(ben); },
  siralama({ oyun }) {
    return Object.values(this.hesaplar).map((x) => ({ ad: x.ad, simge: x.simge, puan: oyun ? ((x.istat[oyun] || {}).k || 0) : x.puan, seviye: seviye(x.puan) })).filter((x) => x.puan > 0).sort((a, b) => b.puan - a.puan).slice(0, 50);
  },
};
SunucuCekirdegi.prototype.botKoy = function (m, zorluk) {
  const dolu = new Set(m.koltuklar.map((k) => kucuk(k.ad)));
  const bos = BOT_ADLARI.filter((a) => !dolu.has(kucuk(a)));
  const ad = bos[parseInt(this.rasgeleMetin().slice(0, 8), 16) % bos.length];
  const k = { ad, bot: true, zorluk: [0, 1, 2].includes(zorluk) ? zorluk : 1, simge: BOT_ADLARI.indexOf(ad) % 12 };
  while (m.koltuklar.length < 12 && m.koltuklar.some((x) => x.simge === k.simge)) k.simge = (k.simge + 1) % 12;
  m.koltuklar.push(k);
  return k;
};
export const ISTEKLER = Object.keys(ISTEK);
export const OYUN_SAYISI = OYUNLAR.length;
