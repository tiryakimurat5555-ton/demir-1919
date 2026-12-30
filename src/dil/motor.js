// Çeviri motoru. Oyun ve sunucu Türkçe cümle kurar; burada ekrana ya da ekran okuyucuya gitmeden hemen önce kalıplarla çevrilir.
// Kalıp: "{0} ile {1} kartı aldı" → "took {1} cards with {0}". Oyuncunun kendisi SEN işaretidir, dile göre "you/dich/ti" olur.
//   {0}      ad ya da parça; {0:d} {0:a} {0:s} oyuncunun kendisi için eklerin (datif, akuzatif, iyelik) hâli
//   [a|b]    ilk ad başkasıysa a, oyuncunun kendisiyse b; [2:a|b] {2} için      <a|b>  {0} yalnız sayıysa a (zar), değilse b (kart)
// Yüklem: b.yap metni. Sözlükte üçüncü kişi yazılır; ikinci kişi "3.kişi ¦ 2.kişi" ile ya da dilin `sen` kuralıyla kurulur.
// ozel: aynı sözün o oyundaki anlamı (satrançta Kale), {oyun: [[kalıp, çeviri, yüklem]]}
const SEN = '\u0002';
// Hermes'te \p{…} yok: harf öbekleri elle yazılır. B büyük, K küçük, L bütün harfler (Latin, Yunan, Kiril, Arap)
const B = 'A-ZÀ-ÖØ-ÞĂĄĆČĎĐĘĚĞİŁŃŇŐŒŘŚŞŠŤŮŰŸŹŻŽΑ-ΩА-ЯЁІЇЄҐ', K = 'a-zß-öø-ÿăąćčďđęěğıłńňőœřśşšťůűźżžα-ωа-яёіїєґ', L = `${B}${K}\u0600-\u06FF\uE002`;
const depo = new Map(), R = (k, f = '') => { const a = f + k; if (!depo.has(a)) depo.set(a, new RegExp(k, f)); return depo.get(a); };
const kacis = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const kucuk1 = (s) => s && (s[0] === 'İ' ? 'i' : s[0] === 'I' ? 'ı' : s[0].toLowerCase()) + s.slice(1);
const buyuk1 = (s) => s && (s[0] === 'i' ? 'İ' : s[0] === 'ı' ? 'I' : s[0].toUpperCase()) + s.slice(1);
const Buyuk = (s) => s.replace(R(`^([^${L}\\d\u0002]*)([${K}])`), (_, a, h) => a + h.toUpperCase()); // hedef dilde cümle başı
const Kucuk = (s) => (R(`^[${B}]([${K}]| )`).test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const HARF = /[A-Za-zÇĞİÖŞÜçğıöşüâîû]/, KOORD = R(`^[${L}]?\\d*(-\\d+)?$`); // "c3", "A 10", tek harf: çevrilmez
const SOZCUK = R(`[${L}\\d’']+`, 'g');
const CUMLE = R(`(?<=[.!?…])(?<!\\b[IVX]+\\.) (?=[${B}\\d\u0002\uE002“-]|iPhone)|(?<=^[A-D]\\.) `); // "3. el" bölünmez, "Toplam 5. Defne" bölünür
const KOSUL = /([ıiuü]nc[ae]|s[ae]|yerine|turda|oynadıkça)$/u;
const FIIL2 = /(?:(?<!(?:^|\s)o)dun|tun|[dt][ıiü]n)$/, /* odun fiil değildir */ FIIL = /([dt][ıiuü]n?|[ıiuü]r(sın|sin|sun|sün)?|yor|yorsun)$/, HAZIR = /(hazır|sıfır|[ıiuü]ncü|ayrı|Bakır|Sır)$/;

export function motorKur({ anahtar, ceviri, yuklem = [], dil, ozel = {}, eksik }) {
  const adlar = new Set(), onbellek = new Map(), kalip = [], T0 = { D: new Map(), Y: new Map() }, T = {};
  let bag = ''; // açık masanın oyunu
  const ekle = (k, c, y, o) => {
    if (!c || c === '-') return; // "-": kalıp bu dilde kullanılmaz
    const t = o ? (T[o] = T[o] || { D: new Map(), Y: new Map() }) : T0; if (y) t.Y.set(k, c);
    if (/\{\d\}/.test(k)) kalip.push({ k, c, y, o }); else if (!y || !t.D.has(k)) t.D.set(k, c.split(' ¦ ')[0]);
  };
  anahtar.forEach((k, i) => ekle(k, ceviri[i], !!yuklem[i]));
  // Çok cümleli metnin cümleleri tek başına da gelebilir: iki dilde cümle sayısı ve delikler denkse her cümle ayrı kalıp olur
  const BOL = R(`(?<=[.!?…]) (?=[${B}\\d{“¿¡[-])`), yeni = [];
  anahtar.forEach((k, i) => {
    const c = ceviri[i]; if (!c || c === '-' || yuklem[i] || !/[.!?…] /.test(k)) return;
    const a = k.split(BOL), b = c.split(BOL); if (a.length < 2 || a.length !== b.length) return;
    a.forEach((x, j) => { const n = [...new Set(x.match(/\{\d/g) || [])]; if (/^\{\d\}[.!?]?$/.test(x) || [...new Set(b[j].match(/\{\d/g) || [])].some((q) => !n.includes(q)) || n.some((q) => !b[j].includes(q))) return;
      const no = (t) => t.replace(/\{(\d)/g, (_, q) => `{${n.indexOf('{' + q)}`); yeni.push([no(x), no(b[j])]); });
  });
  const varOlan = new Set(anahtar.map((k) => k.replace(/\.$/, '')));
  for (const [k, c] of yeni) if (!varOlan.has(k.replace(/\.$/, ''))) { ekle(k, c); const n = k.replace(/\.$/, ''); if (n !== k && !T0.D.has(n)) ekle(n, c.replace(/\.$/, '')); }
  for (const o in ozel) ozel[o].forEach(([k, c, y]) => ekle(k, c, !!y, o));
  // Her kalıp en seyrek tam sözcüğüyle bulunur, metinde o sözcük yoksa hiç denenmez; sabit harfi çok olan önce denenir
  for (let i = kalip.length - 1; i >= 0; i--) if (!R(`[${L}]{2}`).test(kalip[i].k.replace(/\{\d\}/g, ' '))) kalip.splice(i, 1);
  const sik = new Map(), dizin = new Map(), hep = [];
  for (const x of kalip) {
    const p = x.k.split(/\{\d\}/); x.uz = p.join('').length + (x.o ? 0.5 : 0); x.ilk = p[0]; x.delik = p.length - 1;
    const b = p.map(kacis); if (HARF.test(p[0][0] || '')) b[0] = `[${kucuk1(p[0])[0]}${buyuk1(p[0])[0]}]` + kacis(p[0].slice(1));
    x.sira = p.slice(1).map((q) => /^\. [a-zçğıöşü]/.test(q)); // "{0}. mil": deliğe yalnız sayı girer
    x.b = b;
    x.cumle = CUMLE.test(x.k.replace(/\{\d\}/g, 'A')); // kalıbın kendisi birden çok cümle
    const soz = x.k.replace(/\{\d\}/g, ' ').match(SOZCUK) || []; x.dar = soz.length === 1 && x.delik === 1 && !/[:.]/.test(x.k) && !FIIL.test(x.k) && !/ (al|at|oyna|çek|seç|koy|aç|ver)$/.test(x.k); // "Kupa {0}", "{0} kart": deliğe tek söz girer
    x.soz = [...new Set((x.k.replace(R(`[${L}\\d’']*\\{\\d\\}[${L}\\d’']*`, 'g'), ' ').match(SOZCUK) || []).map(kucuk1))]; x.soz.forEach((w) => sik.set(w, (sik.get(w) || 0) + 1));
  }
  kalip.sort((a, b) => b.uz - a.uz).forEach((x, i) => { x.no = i; const w = [...x.soz].sort((a, b) => sik.get(a) - sik.get(b))[0]; if (!w) return hep.push(x); if (!dizin.has(w)) dizin.set(w, []); dizin.get(w).push(x); });
  // Düzenli ifade ilk gerektiğinde kurulur, açılış hızlı olsun
  const ifade = (x, a) => x[a] || (x[a] = new RegExp('^' + x.b.join(a === 'r' ? '([\\s\\S]+?)' : '([\\s\\S]+)') + '$'));
  const adaylar = (s) => { const w = new Set((s.match(SOZCUK) || []).map(kucuk1)), l = [...hep]; for (const q of w) if (dizin.has(q)) l.push(...dizin.get(q)); return l.filter((x) => (!x.o || x.o === bag) && x.soz.every((q) => w.has(q))).sort((a, b) => a.no - b.no); };

  const zamir = dil.zamir;
  function yerlestir(c, l) {
    const ilkAd = l.find((x) => x.ad !== undefined), sen = ilkAd && ilkAd.ad === SEN, sayi = l[0] && /^[\d ]+$/.test(l[0].t);
    return c.replace(/<([^<>|]*)\|([^<>|]*)>/g, (_, a, b) => (sayi ? a : b)).replace(/\[(?:(\d):)?([^\][|]*)\|([^\][|]*)\]/g, (_, n, a, b) => ((n ? l[+n] && l[+n].ad === SEN : sen) ? b : a))
      .replace(/\{(\d)(?::(\w))?\}/g, (_, i, h) => { const x = l[+i]; if (!x) return ''; if (x.ad === SEN) return zamir[h || 0]; return h === 's' ? dil.iyelik(x.t) : x.t; });
  }
  const sozluk = (s, y) => {
    for (const q of [T[bag], T0]) if (q) {
      const M = q[y ? 'Y' : 'D']; let c = M.get(s); if (c !== undefined) return c;
      c = M.get(kucuk1(s)); if (c !== undefined) return y ? c : Buyuk(c);
      c = M.get(buyuk1(s)); if (c !== undefined) return dil.buyukAd ? c : Kucuk(c);
    }
  };
  // → {t, ok, uz, ad}: ok, bütün parçalar bilinen söz, sayı ya da ad; uz, eşleşen sabit harf sayısı
  let derin = 0, adim = 0, kesik = false;
  function cevir(s, y) {
    if (s === SEN) return { t: zamir[0], ok: true, ad: SEN, uz: 0 };
    if (!s || !HARF.test(s) || KOORD.test(s)) return { t: s, ok: true, uz: 0 };
    const an = (y ? 'y' : '') + s, h = onbellek.get(an); if (h) return h;
    if (!derin) { adim = 0; kesik = false; }
    if (derin > 9 || adim > 500) { kesik = true; return { t: s, ok: false, uz: 0, puan: -s.length }; }
    derin++; adim++; const c = hesapla(s, y); derin--;
    if (onbellek.size > 6000) onbellek.clear();
    if (derin === 0 || c.ok || !kesik) onbellek.set(an, c);
    return c;
  }
  function hesapla(s, y) {
    if (adlar.has(s)) return { t: s, ok: true, ad: s, uz: 0 };
    if (/^[^()]*\)$/.test(s)) { const q = cevir(s.slice(0, -1), y); return { ...q, t: q.t + ')' }; } // "(a, b)" virgülden bölününce kalan uç
    const bas = /^\s*/.exec(s)[0], kuy = /\s*$/.exec(s)[0]; if (bas || kuy) { const c = cevir(s.trim(), y); return { ...c, t: bas + c.t + kuy }; }
    const u = /[.!?…]$/.exec(s), govde = u ? s.slice(0, -1) : s, son = u ? u[0] : '';
    let c = sozluk(s, y); if (c !== undefined) return { t: c, y, ok: true, uz: s.length };
    if (/^[A-Z0-9]{2,}$/.test(s)) return { t: s, ok: true, uz: 0 }; // kısaltma
    if (son && !y) { c = sozluk(govde); if (c !== undefined) return { t: c + son, ok: true, uz: s.length }; }
    let eniyi = null, tamam = null;
    const dene = (x) => { if (!x) return; if (x.ok) { if (!tamam || x.uz > tamam.uz) tamam = x; } else if (!eniyi || x.puan > eniyi.puan) eniyi = x; };
    const cumleli = CUMLE.test(s), adli = adayAd(s).length > 0;
    // Oyuncu + yüklem: "Defne kart çekti." · kendine: "Kart çektin."
    if (!y && !cumleli) {
      for (const ad of adayAd(s)) if (govde.startsWith(ad + ' ')) { const q = cevir(govde.slice(ad.length + 1), true), z = { ok: q.ok && !!q.y, uz: q.uz + 1, t: Buyuk(`${ad === SEN ? zamir.B : ad} ${kisi(q.t, ad === SEN)}`) + son, puan: q.puan || 0 }; if (z.ok) return z; if (q.y) dene(z); }
      const fg = govde.replace(/(^|\s)(altın|odun)(?=$|[ ,:])/g, (_, a, w) => `${a}${w === 'odun' ? '§' : '#'}`); /* "35 altın", "2 odun" fiil değildir */ if (FIIL2.test(fg) || /[dt][ıiuü]n[:,] /.test(fg)) { const g = fg.replace(/([dt][ıiuü])n(?= ve |, |: |$)/g, '$1').replace(/#/g, 'altın').replace(/§/g, 'odun'), q = cevir(g, true); if (q.y) dene({ ok: q.ok, uz: q.uz, t: Buyuk(`${zamir.B} ${kisi(q.t, true)}`) + son, puan: q.puan || 0 }); }
    }
    // Koşul + sonuç: "Rakip birim indirince o birime 4 hasar" · virgül ya da noktalı virgül varsa önce oradan bölünür
    if (!y && !/[;:.,] /.test(s)) { const w = s.split(' '); for (let i = Math.min(w.length - 1, 12); i > 1; i--) if (KOSUL.test(w[i - 1])) { const a = sozluk(w.slice(0, i).join(' ')); if (a === undefined) continue; const b = cevir(w.slice(i).join(' ')); if (b.ok) return { t: `${a}, ${b.t}`, ok: true, uz: s.length }; } }
    let virgul = null;
    for (const x of adaylar(s)) {
      if (y ? !x.y : x.y && (tamam || adli)) continue;
      if (tamam && x.uz <= tamam.uz) break;
      if (cumleli && !x.cumle) continue;
      const denenen = son && !/[.!?]$/.test(x.k) ? govde : s, kapat = denenen === s ? '' : son;
      for (const r of x.delik > 1 ? [ifade(x, 'r'), ifade(x, 'r2')] : [ifade(x, 'r')]) {
        const m = r.exec(denenen); if (!m) continue;
        const p = m.slice(1), lit = x.k.split(/\{\d\}/); if (!/;/.test(x.k) && p.some((q) => /; /.test(q))) continue; if (x.cumle && !x.ilk && p.length > 1 && CUMLE.test(p[0])) continue; if (p.some((q, i) => x.sira[i] && !/^(\d+(\+\d+)?(, \d+)*( ve \d+)?|\{\w+\})$/.test(q))) continue; if (x.dar && (FIIL2.test(p[0]) || p[0].split(' ').length > 3 || (/[,;:.] /.test(p[0]) && HARF.test(p[0])))) break;
        const l = p.map((q, i) => (x.c.includes(`{${i}:h}`) ? { t: q, ok: true } : cevir(q))); // {0:h}: olduğu gibi (Kelime Avı'nın sözcüğü)
        let t = y ? x.c.split(' ¦ ').map((q) => yerlestir(q, l)).join(' ¦ ') : yerlestir(x.c.split(' ¦ ')[0], l);
        if (!y && x.ilk && HARF.test(x.ilk[0])) { if (denenen[0] !== x.ilk[0]) t = denenen[0] === x.ilk[0].toLowerCase() || denenen[0] === kucuk1(x.ilk)[0] ? (dil.buyukAd ? t : Kucuk(t)) : Buyuk(t); } else if (!y && R(`^[${B}]`).test(denenen) && x.y === false && R(`^[${K}]`).test(t)) t = Buyuk(t);
        const z = { t: t + kapat, y, ok: l.every((q) => q.ok), uz: x.uz, puan: x.uz - l.reduce((a, q) => a + (q.ok ? 0 : q.t.length), 0) };
        if (z.ok && !y && !x.cumle && p.some((q, i) => (HARF.test(q) || q.includes(SEN)) && ((/: /.test(q) && !/:/.test(x.k)) || (/, /.test(q) && !(FIIL.test(govde) && !HAZIR.test(govde)) && !/: $/.test(lit[i]))))) { virgul = virgul || z; continue; } // delikte liste var: virgülden bölmek de denensin
        dene(z); if (z.ok) break;
      }
    }
    if (tamam) return tamam;
    if (y) { const q = cevir(s); return q.ok ? { ...q, y: true } : eniyi || { ...q, y: true }; } // yüklem değişkenle verildiyse sözlükte düz söz olarak durur
    // Parçalara ayır: cümleler, sonra iki nokta, virgül, ve
    for (const [r, ara] of [[CUMLE, ' '], [/ \/ /, ' / '], [/: /, ': '], [/; /, '; '], [/, /, ', '], [/ ve /, ` ${dil.ve} `], [/ \((?=.*\)$)/, ' (']]) {
      let l = s.split(r); if (l.length < 2) continue;
      if (ara === ', ') { const b = []; for (let i = 0; i < l.length;) { let j = l.length; for (; j > i + 1; j--) if (sozluk(l.slice(i, j).join(ara)) !== undefined) break; b.push(l.slice(i, j).join(ara)); i = j; } l = b; if (l.length < 2) continue; }
      const q = l.map((p, i) => { const v = i && ara === ', ' ? sozluk(', ' + p) : undefined; return v !== undefined ? { t: v.replace(/^, /, ''), ok: true } : cevir(p); }), z = { t: q.map((p) => p.t).join(ara), uz: 1, ok: q.every((p) => p.ok), puan: -q.reduce((a, p, i) => a + (p.ok ? 0 : l[i].length), 0) + (q.some((p) => p.ok) ? 0.5 : 0) }; if (z.ok) return z; dene(z);
    }
    if (virgul) return virgul;
    if (/\)$/.test(s)) { const q = cevir(s.slice(0, -1)); if (q.ok) return { t: q.t + ')', ok: true, uz: q.uz }; }
    if (son) { const q = cevir(govde), z = { ...q, ad: undefined, t: q.t + son, puan: (q.puan || 0) - (q.ok ? 0 : 1) }; if (z.ok) return z; dene(z); }
    // Başta sayı: "3 kart", "-5 puan" · sonda sayı ya da kare: "Kupa 3", "At g1"
    const n = /^([-−+×x]?\d+[.,\d]*%?)\s+(.+)$/.exec(s); if (n) { const q = cevir(n[2]), z = { t: `${n[1]} ${q.t}`, ok: q.ok, uz: 1, puan: q.puan }; if (z.ok) return z; dene(z); }
    const sn = /^(.+) ((?:[A-Za-zÇĞİÖŞÜ]?\d+|[a-hA-J]\d+)(?: [a-hA-J]?\d+)*)$/.exec(s); if (sn) { const q = cevir(sn[1]), z = { t: `${q.t} ${sn[2]}`, ok: q.ok, uz: 1, puan: q.puan }; if (z.ok) return z; dene(z); }
    // Yan yana iki bilinen söz: "Renk jokeri" gibi sözlükte olmayan birleşimler
    const bo = s.split(' '); if (bo.length > 1 && bo.length < 6) for (let i = bo.length - 1; i > 0; i--) { const ilk = bo.slice(0, i).join(' '), a = adlar.has(ilk) || ilk === SEN ? (ilk === SEN ? zamir.B : ilk) : sozluk(ilk); if (a === undefined) continue; const b = cevir(bo.slice(i).join(' ')); if (b.ok) return { t: `${a} ${b.t}`, ok: true, uz: 1 }; }
    if (!eniyi && eksik) eksik(s);
    return eniyi || { t: s, ok: false, uz: 0, puan: -s.length };
  }
  const adayAd = (s) => { const l = []; if (s[0] === SEN) l.push(SEN); for (const a of adlar) if (s.startsWith(a + ' ')) l.push(a); return l.sort((a, b) => b.length - a.length); };
  const kisi = (t, sen) => { const [a, b] = t.split(' ¦ '); return !sen ? a : b !== undefined ? b : dil.sen(a); };
  // Sunucu kişiye özel yazarken oyuncunun adını "sen, senden, sana…" yapar; kalıba uysun diye geri açılır
  const EK = { enden: ' oyuncusundan', ende: ' oyuncusunda', enin: ' oyuncusunun', eni: ' oyuncusunu', en: '' };
  const ac = (s) => s.replace(R(`(^|[^${L}])[Ss](enden|ende|enin|eni|en)(?![${L}])`, 'g'), (_, o, e) => `${o}${SEN}${EK[e]}`).replace(R(`(^|[^${L}])[Ss]ana(?![${L}])`, 'g'), `$1${SEN} oyuncusuna`)
    .replace(/\u0002 ([^.\u0002]*)başlıyorsun/g, '\u0002 $1başlıyor').replace(/\u0002 açıyorsun/g, '\u0002 açıyor');
  function tam(s) {
    s = s.replace(/ {2,}/g, ' ').replace(/(\d)n(?=[.!]?$)/, '$1');
    let c = cevir(s); if (/[Ss](en|ana)/.test(s)) { const d = cevir(ac(s)); if (d.ok ? !c.ok || d.uz > c.uz || (d.uz === c.uz && R(`(^|[^${L}])[Ss]en(?![${L}])`).test(s)) : !c.ok && (d.puan ?? -1e9) > (c.puan ?? -1e9)) c = d; }
    let t = dil.son(c.t.replace(/\u0002/g, zamir[0]).split(' ¦ ')[0]);
    t = t.replace(R(`${dil.sirano ? `(?<=[${L})”"'][.!?…] )` : '(?<=[.!?…] )'}([${K}])(?!Phone|Pad|OS)`, 'g'), (h) => h.toUpperCase()); if (R(`^\\d+\\. [${K}]`).test(s) || R(`^[${B}]`).test(s)) t = Buyuk(t);
    t = t.replace(/(?<=\S )[A-H](?=\d [a-h]\d)/g, (h) => h.toLowerCase()); // "E2 e3 oynadın"
    return { ...c, t };
  }
  return {
    cevir: (s) => tam(s).t, tam, adlar,
    adEkle: (l) => { let y = false; for (const a of l) if (a && !adlar.has(a)) { adlar.add(a); y = true; } if (y) onbellek.clear(); },
    baglam: (o) => { if (o !== bag) { bag = o || ''; onbellek.clear(); } },
  };
}
