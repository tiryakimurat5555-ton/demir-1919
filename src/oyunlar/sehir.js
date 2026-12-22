// Şehir Kurucuları: her turda gizlice bir karakter seç, altın topla, yapı kur.
const ROL = [null, ['Suikastçı', 'Bir karakteri bu tur oynatmaz'], ['Hırsız', 'Bir karakterin bütün altınını alır'], ['Büyücü', 'Kartlarını bir oyuncuyla ya da desteyle değiştirir'], ['Kral', 'Tacı alır, soylu yapılardan altın toplar'], ['Rahip', 'Yapıları yıkılamaz, dini yapılardan altın toplar'], ['Tüccar', 'Bir altın fazla alır, ticaret yapılarından altın toplar'], ['Mimar', 'İki kart fazla çeker, üç yapı kurabilir'], ['Komutan', 'Bir yapı yıkabilir, askeri yapılardan altın toplar']];
export const TURU = ['Soylu', 'Dini', 'Ticaret', 'Askeri', 'Özel'];
const GELIR = { 4: 0, 5: 1, 6: 2, 8: 3 };
// ad, tür, bedel, adet
const YAPI = [['Köşk', 0, 3, 5], ['Kale', 0, 4, 4], ['Saray', 0, 5, 3], ['Tapınak', 1, 1, 3], ['Mescit', 1, 2, 3], ['Manastır', 1, 3, 3], ['Katedral', 1, 5, 2], ['Kahvehane', 2, 1, 5], ['Pazar', 2, 2, 4], ['Çarşı', 2, 2, 3], ['İskele', 2, 3, 3], ['Liman', 2, 4, 3], ['Belediye', 2, 5, 2], ['Gözcü kulesi', 3, 1, 3], ['Zindan', 3, 2, 3], ['Kışla', 3, 3, 3], ['Hisar', 3, 5, 2]];
const OZEL = { perili: ['Perili mahalle', 2, 'Oyun sonunda istediğin tür sayılır'], ickale: ['İç kale', 3, 'Yıkılamaz'], lab: ['Laboratuvar', 5, 'Turda bir kez bir kart atıp bir altın alırsın'], demir: ['Demirhane', 5, 'Turda bir kez iki altına üç kart çekersin'], rasat: ['Rasathane', 5, 'Kart çekerken üç karttan seçersin'], kutup: ['Kütüphane', 6, 'Kart çekince ikisini de alırsın'], okul: ['Büyü okulu', 6, 'Gelirde istediğin tür sayılır'], ejder: ['Ejder kapısı', 6, 'Oyun sonunda 8 puan eder'], unv: ['Üniversite', 6, 'Oyun sonunda 8 puan eder'], hazine: ['Hazine', 5, 'Oyun sonunda her altının 1 puan eder'], harita: ['Harita odası', 5, 'Oyun sonunda eldeki her kart 1 puan eder'] };
const desteYap = () => { const l = []; let id = 0; YAPI.forEach(([ad, t, f, n]) => { for (let i = 0; i < n; i++) l.push({ id: id++, ad, t, f }); }); for (const o in OZEL) l.push({ id: id++, ad: OZEL[o][0], t: 4, f: OZEL[o][1], o }); return l; };
const g = (c) => ({ t: 'ozel', ad: c.ad, renk: c.t, f: c.f, s: 'bina' + c.t });
const adi = (c) => `${c.ad}, ${TURU[c.t]}, ${c.f} altın` + (c.o ? `. ${OZEL[c.o][2]}` : '');
const var_ = (d, k, o) => d.sehir[k].some((c) => c.o === o);
const hedef = (b) => +b.ayar.yapi;
const DAGIT = { 4: [2, 1], 5: [1, 1], 6: [0, 1], 7: [0, 1] }; // açık, kapalı ayrılan
export const sehirPuan = (d, k) => {
  const s = d.sehir[k];
  let p = s.reduce((a, c) => a + (c.o === 'ejder' || c.o === 'unv' ? 8 : c.f), 0);
  const t = new Set(s.map((c) => c.t));
  if (t.size === 5 || (t.size === 4 && s.some((c) => c.o === 'perili') && s.filter((c) => c.t === 4).length > 1)) p += 3;
  if (d.ilk === k) p += 4; else if (s.length >= d.hedef) p += 2;
  if (s.some((c) => c.o === 'hazine')) p += d.altin[k];
  if (s.some((c) => c.o === 'harita')) p += d.eller[k].length;
  return p;
};
function turBaslat(b) {
  const d = b.d, [acik, kap] = DAGIT[b.n];
  const r = b.karistir([1, 2, 3, 4, 5, 6, 7, 8]);
  d.acikRol = [];
  while (d.acikRol.length < acik) { const i = r.findIndex((x) => x !== 4); d.acikRol.push(...r.splice(i, 1)); }
  d.gizliRol = r.splice(0, kap); d.kalanRol = r.sort((x, y) => x - y);
  Object.assign(d, { rol: d.eller.map(() => 0), oldu: 0, soyulan: 0, hirsiz: -1, asama: 'rol', sira: d.tac, cagri: 0 });
  b.yaz(`${d.tur}. tur. Taç ${b.ad(d.tac)} oyuncusunda.` + (d.acikRol.length ? ` Bu tur olmayanlar: ${d.acikRol.map((x) => ROL[x][0]).join(', ')}.` : ''), 'karistir');
}
function cagir(b) {
  const d = b.d;
  while (d.cagri < 8) {
    d.cagri++;
    const k = d.rol.indexOf(d.cagri);
    if (k < 0) continue;
    if (d.cagri === d.oldu) { b.yaz(`${ROL[d.cagri][0]} çağrıldı ama bu tur oynayamıyor.`, 'ceza'); b.ozel(k, 'Suikasta uğradın, bu tur oynayamıyorsun.'); continue; }
    b.yap(k, `${ROL[d.cagri][0]} olarak ortaya çıktı`, 'ihale', `Sıra ${ROL[d.cagri][0]} karakterinde, yani sende`);
    if (d.cagri === d.soyulan && d.hirsiz >= 0) { const x = d.altin[k]; d.altin[d.hirsiz] += x; d.altin[k] = 0; b.yap(d.hirsiz, `${b.ad(k)} oyuncusunun ${x} altınını aldı`, 'pul'); }
    if (d.cagri === 4) { d.tac = k; b.yap(k, 'tacı aldı', 'pisti'); }
    Object.assign(d, { sira: k, asama: 'kaynak', kur: d.cagri === 7 ? 3 : 1, guc: true, gelir: d.cagri in GELIR, lab: true, demir: true, secilen: null });
    return;
  }
  // Tur sonu
  if (d.oldu === 4) { const k = d.rol.indexOf(4); if (k >= 0) { d.tac = k; b.yap(k, 'kralın varisi olarak tacı aldı', 'pisti'); } }
  if (d.ilk >= 0) {
    const p = d.eller.map((_, k) => sehirPuan(d, k));
    b.yaz('Oyun bitti, şehirler sayıldı. ' + p.map((x, k) => `${b.ad(k)} ${x} puan`).join(', ') + '.', 'elbitti');
    return b.bitir(p, { guc: p.map((x, k) => x * 1000 + d.sehir[k].reduce((a, c) => a + c.f, 0) * 10 + Math.min(9, d.altin[k])) });
  }
  d.tur++;
  turBaslat(b);
}
const cekN = (b, n) => { const d = b.d, l = []; while (l.length < n) { if (!d.deste.length) { if (!d.atik.length) break; d.deste = b.karistir(d.atik); d.atik = []; } l.push(d.deste.pop()); } return l; };
const gelirSay = (d, k, r) => d.sehir[k].filter((c) => c.t === GELIR[r] || c.o === 'okul').length;
function gelirAl(b, k) { const d = b.d; if (!d.gelir) return; d.gelir = false; const n = gelirSay(d, k, d.cagri); if (n) { d.altin[k] += n; b.yap(k, `yapılarından ${n} altın topladı`, 'pul'); } }
const yikilir = (d, k) => { const l = []; if (d.cagri !== 8 || !d.guc) return l; d.sehir.forEach((s, i) => { if (i === k || s.length >= d.hedef || (d.rol[i] === 5 && d.oldu !== 5)) return; s.forEach((c) => { if (c.o !== 'ickale' && d.altin[k] >= c.f - 1) l.push({ k: 'yik', kime: i, c: c.id }); }); }); return l; };
export default {
  id: 'sehir', ad: 'Şehir Kurucuları', tur: 'kart', enAz: 4, enCok: 7, sure: '40 dakika',
  ozet: 'Gizlice karakterini seç, altın topla, en değerli şehri kur.',
  kurallar: [
    'Herkes 2 altın ve 4 yapı kartıyla başlar. Her turda tacı taşıyandan başlayarak herkes gizlice bir karakter seçer. Kişi sayısına göre bazı karakterler ayrılır; açık ayrılanlar o tur yoktur.',
    'Karakterler numara sırasıyla çağrılır: Suikastçı, Hırsız, Büyücü, Kral, Rahip, Tüccar, Mimar, Komutan.',
    'Sıran gelince önce 2 altın alırsın ya da iki kart çekip birini tutarsın. Sonra bedelini ödeyip bir yapı kurabilirsin. Aynı addaki yapıdan şehrinde ikinci bir tane olamaz.',
    'Suikastçı bir karakteri o tur oynatmaz. Hırsız bir karakter seçer; o çağrılınca altınını alır, ama Suikastçıyı ve öldürüleni soyamaz. Büyücü elini bir oyuncununkiyle değiştirir ya da seçtiği kartları desteyle değiştirir.',
    'Kral tacı alır ve soylu yapı başına 1 altın toplar. Rahibin yapıları yıkılamaz, dini yapılardan toplar. Tüccar 1 altın fazla alır, ticaret yapılarından toplar. Mimar 2 kart fazla çeker ve üç yapı kurabilir.',
    'Komutan askeri yapılardan toplar ve başkasının bir yapısını bedelinden 1 eksik ödeyip yıkabilir; tamamlanmış şehre dokunamaz.',
    'Özel yapıların kendine has gücü vardır; kart seçilince okunur.',
    'Biri hedef yapı sayısına ulaşınca o tur sonunda oyun biter. Yapıların bedelleri toplanır; beş türün hepsi olana 3, şehrini ilk bitirene 4, bitiren diğerlerine 2 puan eklenir.',
  ],
  ayarlar: [{ id: 'yapi', ad: 'Biten şehir', v: '7', secenekler: [['6', '6 yapı'], ['7', '7 yapı'], ['8', '8 yapı']] }],
  kur(b) {
    const d = b.d;
    d.deste = b.karistir(desteYap()); d.atik = [];
    Object.assign(d, { eller: b.m.koltuklar.map(() => d.deste.splice(0, 4)), altin: b.m.koltuklar.map(() => 2), sehir: b.m.koltuklar.map(() => []), tac: b.tam(b.n), ilk: -1, tur: 1, hedef: hedef(b) });
    turBaslat(b);
  },
  hamleler(d, k, b) {
    if (d.asama === 'rol') return d.kalanRol.map((r) => ({ k: 'rol', r }));
    if (d.asama === 'kaynak') return [{ k: 'altin' }, { k: 'kart' }];
    if (d.asama === 'tut') return d.secilen.map((c) => ({ k: 'tut', c: c.id }));
    const l = [{ k: 'bitir' }], r = d.cagri;
    if (d.kur > 0) d.eller[k].forEach((c) => { if (c.f <= d.altin[k] && !d.sehir[k].some((s) => s.ad === c.ad)) l.push({ k: 'kur', c: c.id }); });
    if (d.gelir && gelirSay(d, k, r)) l.push({ k: 'gelir' });
    if (d.guc) {
      if (r === 1) for (let x = 2; x <= 8; x++) if (!d.acikRol.includes(x)) l.push({ k: 'oldur', r: x });
      if (r === 2) for (let x = 3; x <= 8; x++) if (x !== d.oldu && !d.acikRol.includes(x)) l.push({ k: 'soy', r: x });
      if (r === 3) { for (let i = 0; i < b.n; i++) if (i !== k) l.push({ k: 'degis', kime: i }); }
      l.push(...yikilir(d, k));
    }
    if (d.lab && var_(d, k, 'lab')) d.eller[k].forEach((c) => l.push({ k: 'lab', c: c.id }));
    if (d.demir && var_(d, k, 'demir') && d.altin[k] >= 2) l.push({ k: 'demir' });
    return l;
  },
  dogrula(b, k, h) {
    if (h.k !== 'deste') return undefined;
    const d = b.d;
    if (d.asama !== 'oyna' || d.cagri !== 3 || !d.guc) return 'Bunu yalnız Büyücü, turda bir kez yapabilir.';
    return Array.isArray(h.sec) && h.sec.length && new Set(h.sec).size === h.sec.length && h.sec.every((c) => d.eller[k].some((x) => x.id === c)) ? '' : 'Önce değiştireceğin kartları seç.';
  },
  oyna(b, k, h) {
    const d = b.d;
    const cikar = (id) => d.eller[k].splice(d.eller[k].findIndex((c) => c.id === id), 1)[0];
    
    switch (h.k) {
      case 'rol':
        d.rol[k] = h.r; d.kalanRol = d.kalanRol.filter((x) => x !== h.r);
        b.yap(k, 'karakterini seçti', 'kart', `${ROL[h.r][0]} seçtin`);
        d.sira = b.sonraki(k);
        if (d.rol.every((x) => x)) { b.yaz('Karakterler çağrılıyor.'); cagir(b); } else if (b.n === 7 && d.rol.filter((x) => !x).length === 1) d.kalanRol = [...d.kalanRol, ...d.gizliRol].sort((x, y) => x - y);
        return;
      case 'altin': d.altin[k] += 2; b.yap(k, '2 altın aldı', 'pul'); break;
      case 'kart': {
        const l = cekN(b, var_(d, k, 'rasat') ? 3 : 2);
        if (!l.length) { b.yap(k, 'çekecek kart bulamadı', 'pas'); break; }
        if (var_(d, k, 'kutup')) { d.eller[k].push(...l); b.yap(k, `${l.length} kart aldı`, 'cek', `${l.map((c) => c.ad).join(', ')} aldın`); break; }
        d.secilen = l; d.asama = 'tut'; b.yap(k, 'kart çekti, birini seçiyor', 'cek', `${l.map((c) => `${c.ad} ${c.f} altın`).join(', ')} çektin, birini tut`); return;
      }
      case 'tut': { const c = d.secilen.find((x) => x.id === h.c); d.eller[k].push(c); d.deste.unshift(...d.secilen.filter((x) => x !== c)); d.secilen = null; b.yap(k, 'bir kart aldı', 'kart', `${c.ad} aldın`); break; }
      case 'gelir': gelirAl(b, k); return;
      case 'kur': {
        const c = cikar(h.c); d.altin[k] -= c.f; d.sehir[k].push(c); d.kur--;
        b.yap(k, `${c.f} altına ${c.ad} kurdu, ${d.sehir[k].length} yapısı oldu`, 'topla', `${c.f} altına ${c.ad} kurdun, ${d.sehir[k].length} yapın var`);
        if (d.sehir[k].length >= d.hedef && d.ilk < 0) { d.ilk = k; b.yap(k, 'şehrini ilk tamamladı, bu tur sonunda oyun bitiyor', 'pisti', 'Şehrini ilk sen tamamladın, bu tur sonunda oyun bitiyor'); }
        return;
      }
      case 'oldur': d.oldu = h.r; d.guc = false; b.yap(k, `${ROL[h.r][0]} karakterini hedef aldı`, 'saldiri'); return;
      case 'soy': d.soyulan = h.r; d.hirsiz = k; d.guc = false; b.yap(k, `${ROL[h.r][0]} karakterini soyacak, hedefini söyledi`, 'saldiri', `${ROL[h.r][0]} karakterini soyacaksın`); return;
      case 'degis': [d.eller[k], d.eller[h.kime]] = [d.eller[h.kime], d.eller[k]]; d.guc = false; b.yap(k, `elini ${b.ad(h.kime)} ile değiştirdi`, 'karistir', `Elini ${b.ad(h.kime)} ile değiştirdin: ${d.eller[k].map((c) => c.ad).join(', ') || 'kart yok'}`); b.ozel(h.kime, `Yeni elin: ${d.eller[h.kime].map((c) => c.ad).join(', ') || 'kart yok'}.`); return;
      case 'deste': { const a = h.sec.map(cikar); const y = cekN(b, a.length); d.deste.unshift(...a); d.eller[k].push(...y); d.guc = false; b.yap(k, `${a.length} kartını desteyle değiştirdi`, 'karistir', `Yeni kartların: ${y.map((c) => c.ad).join(', ')}`); return; }
      case 'yik': { const s = d.sehir[h.kime], c = s.splice(s.findIndex((x) => x.id === h.c), 1)[0]; d.altin[k] -= c.f - 1; d.atik.push(c); d.guc = false; b.yap(k, `${b.ad(h.kime)} oyuncusunun ${c.ad} yapısını yıktı`, 'batti'); return; }
      case 'lab': { const c = cikar(h.c); d.atik.push(c); d.altin[k]++; d.lab = false; b.yap(k, 'laboratuvarda bir kartı altına çevirdi', 'pul'); return; }
      case 'demir': { d.altin[k] -= 2; d.demir = false; const y = cekN(b, 3); d.eller[k].push(...y); b.yap(k, 'demirhanede üç kart aldı', 'cek', `${y.map((c) => c.ad).join(', ')} aldın`); return; }
      default: gelirAl(b, k); b.yap(k, 'turunu bitirdi', 'pas'); return cagir(b);
    }
    // Kaynak alındıktan sonra
    d.asama = 'oyna';
    if (d.cagri === 6) { d.altin[k]++; b.yap(k, 'tüccar olarak bir altın daha aldı', 'pul'); }
    if (d.cagri === 7) { const y = cekN(b, 2); d.eller[k].push(...y); b.yap(k, 'mimar olarak iki kart daha çekti', 'cek', `Mimar olarak ${y.map((c) => c.ad).join(', ')} çektin`); }
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), bul = (t) => l.filter((h) => h.k === t);
    const en = d.sehir.map((s, i) => [s.reduce((a, c) => a + c.f, 0) + s.length * 2, i]).filter((x) => x[1] !== k).sort((x, y) => y[0] - x[0])[0][1];
    if (d.asama === 'rol') {
      const p = { 1: 2 + (d.sehir[en].length >= d.hedef - 2 ? 3 : 0), 2: d.tur > 1 ? 2 + Math.max(...d.altin.filter((_, i) => i !== k)) * 0.4 : 0.5, 3: d.eller[k].length < 2 ? 5 : 1, 4: 2.5 + gelirSay(d, k, 4) * 1.5, 5: 1.8 + gelirSay(d, k, 5) * 1.5 + d.sehir[k].length * 0.3, 6: 3 + gelirSay(d, k, 6) * 1.5, 7: 2.5 + (d.altin[k] >= 4 ? 2 : 0) + (d.eller[k].length < 2 ? 2 : 0), 8: 1.5 + gelirSay(d, k, 8) * 1.5 };
      return l.map((h) => [p[h.r] + b.r() * (z === 0 ? 6 : 2), h]).sort((x, y) => y[0] - x[0])[0][1];
    }
    if (d.asama === 'kaynak') { const u = d.eller[k].filter((c) => !d.sehir[k].some((s) => s.ad === c.ad)); return { k: !u.length ? 'kart' : 'altin' }; }
    if (d.asama === 'tut') { const u = d.secilen.map((c) => [(d.sehir[k].some((s) => s.ad === c.ad) || d.eller[k].some((s) => s.ad === c.ad) ? -9 : 0) - Math.abs(c.f - (z ? 3.5 : 2)), c]).sort((x, y) => y[0] - x[0])[0][1]; return { k: 'tut', c: u.id }; }
    if (bul('gelir').length) return bul('gelir')[0];
    if (bul('oldur').length) return z > 0 ? b.sec(bul('oldur').filter((h) => [4, 6, 7, 8, 2].includes(h.r)).concat(bul('oldur').slice(0, 1))) : b.sec(bul('oldur'));
    if (bul('soy').length) return b.sec(bul('soy'));
    if (d.cagri === 3 && d.guc && d.eller[k].length < 2) { const x = bul('degis').sort((x1, y) => d.eller[y.kime].length - d.eller[x1.kime].length)[0]; if (d.eller[x.kime].length > d.eller[k].length + 1) return x; }
    const kr = bul('kur').map((h) => d.eller[k].find((c) => c.id === h.c)).sort((x, y) => y.f - x.f + (d.sehir[k].some((s) => s.t === x.t) - d.sehir[k].some((s) => s.t === y.t)));
    if (kr.length) return { k: 'kur', c: kr[0].id };
    const yk = bul('yik').filter((h) => { const c = d.sehir[h.kime].find((x) => x.id === h.c); return c.f <= 2 && h.kime === en; });
    if (yk.length && z > 0) return yk[0];
    if (bul('demir').length && !d.eller[k].length && d.altin[k] >= 4) return { k: 'demir' };
    const cft = bul('lab').find((h) => { const c = d.eller[k].find((x) => x.id === h.c); return d.sehir[k].some((s) => s.ad === c.ad); });
    return cft || { k: 'bitir' };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k, hm = benim ? this.hamleler(d, k, b) : [];
    const oyna = benim && d.asama === 'oyna', buyu = oyna && d.cagri === 3 && d.guc;
    const eylemler = [], sec = (t) => hm.filter((h) => h.k === t);
    if (benim && d.asama === 'rol') sec('rol').forEach((h) => eylemler.push({ e: ROL[h.r][0], etiket: `${ROL[h.r][0]}, ${ROL[h.r][1]}`, h }));
    if (benim && d.asama === 'kaynak') eylemler.push({ e: '2 altın al', h: { k: 'altin' }, ana: true }, { e: var_(d, k, 'rasat') ? 'Üç kart çek, birini tut' : 'İki kart çek, birini tut', h: { k: 'kart' } });
    if (oyna) {
      if (sec('gelir').length) eylemler.push({ e: `Geliri al, ${gelirSay(d, k, d.cagri)} altın`, h: { k: 'gelir' } });
      if (sec('oldur').length) eylemler.push({ e: 'Suikast', soru: 'Kim oynayamasın?', secenek: sec('oldur').map((h) => ({ e: ROL[h.r][0], h })) });
      if (sec('soy').length) eylemler.push({ e: 'Soy', soru: 'Kimin altınını alacaksın?', secenek: sec('soy').map((h) => ({ e: ROL[h.r][0], h })) });
      if (sec('degis').length) eylemler.push({ e: 'Elini değiştir', soru: 'Kiminle?', secenek: sec('degis').map((h) => ({ e: `${b.ad(h.kime)}, ${d.eller[h.kime].length} kart`, h })) });
      if (buyu && d.eller[k].length) eylemler.push({ e: 'Seçilenleri desteyle değiştir', h: { k: 'deste' }, secimli: true });
      const y = sec('yik'); if (y.length) eylemler.push({ e: 'Yapı yık', soru: 'Kimin yapısı?', secenek: [...new Set(y.map((h) => h.kime))].map((i) => ({ e: b.ad(i), soru: 'Hangi yapı?', secenek: y.filter((h) => h.kime === i).map((h) => { const c = d.sehir[i].find((x) => x.id === h.c); return { e: `${c.ad}, ${c.f - 1} altın`, h }; }) })) });
      if (sec('lab').length) eylemler.push({ e: 'Laboratuvar: kart ver, altın al', soru: 'Hangi kart?', secenek: sec('lab').map((h) => ({ e: d.eller[k].find((c) => c.id === h.c).ad, h })) });
      if (sec('demir').length) eylemler.push({ e: 'Demirhane: 2 altına 3 kart', h: { k: 'demir' } });
      eylemler.push({ e: 'Turu bitir', h: { k: 'bitir' }, ana: true });
    }
    const rolum = d.rol[k] ? ROL[d.rol[k]][0] : '';
    const sehirSatir = (i) => ({ ad: i === k ? 'Sen' : b.ad(i), sag: `${d.sehir[i].length}/${d.hedef}`, e: `${i === k ? 'Senin şehrin' : b.ad(i) + ' şehri'}: ${d.sehir[i].map((c) => `${c.ad} ${c.f}`).join(', ') || 'yapı yok'}`, bos: 'Yapı yok', ogeler: d.sehir[i].map(g) });
    return {
      durum: d.asama === 'rol' ? (benim ? 'Karakterini seç' : 'Karakterler seçiliyor') : benim ? `${ROL[d.cagri][0]} sensin, ${d.altin[k]} altının var` : `${ROL[d.cagri] ? ROL[d.cagri][0] + ' oynuyor' : 'Tur bitiyor'}${rolum ? `, sen ${rolum}` : ''}`,
      oyuncular: d.eller.map((e, i) => `${d.altin[i]} altın, ${e.length} kart, ${d.sehir[i].length} yapı` + (d.tac === i ? ', taç' : '')),
      bolgeler: [
        ...(benim && d.asama === 'tut' ? [{ ad: 'Tutacağın kart', tur: 'sira', masa: true, ogeler: d.secilen.map((c) => ({ id: c.id, e: adi(c), g: g(c), h: { k: 'tut', c: c.id } })) }] : []),
        { ad: 'Elindeki yapılar', tur: 'sira', el: true, buyuk: true, coklu: buyu, bos: 'Elinde yapı yok', ogeler: d.eller[k].map((c) => { const h = hm.find((x) => x.k === 'kur' && x.c === c.id); return { id: c.id, e: adi(c), g: g(c), h: buyu ? undefined : h, pasif: oyna && !buyu && !h }; }) },
        { ad: 'Şehirler', tur: 'siralar', satirlar: [k, ...d.eller.map((_, i) => i).filter((i) => i !== k)].map(sehirSatir) },
      ],
      eylemler,
      bilgi: `${d.tur}. tur. Taç ${b.ad(d.tac)} oyuncusunda.` + (rolum ? ` Karakterin ${rolum}.` : '') + (d.acikRol.length ? ` Bu tur olmayanlar: ${d.acikRol.map((x) => ROL[x][0]).join(', ')}.` : ''),
    };
  },
};
