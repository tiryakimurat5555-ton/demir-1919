import { deste, deger, kartAdi, kartOge, kapali, DEGERLER } from '../cekirdek/kartlar';
import { buyuk } from '../cekirdek/dil';

const serbest = (b) => b.ayar.tur === 'serbest';
const sirala = (e) => [...e].sort((a, b) => deger(a) - deger(b) || a - b);
export default {
  id: 'blof', ad: 'Blöf', tur: 'kart', enAz: 3, enCok: 6, sure: '10 dakika',
  ozet: 'Kapalı kart at, istersen yalan söyle, yakalanma.',
  kurallar: [
    'Bütün kartlar dağıtılır. İlk oyuncu as, sonraki iki, sonraki üç atar; papazdan sonra yeniden asa dönülür.',
    'Sıran gelince kapalı olarak bir ile dört arası kart atarsın ve hepsinin sıradaki değer olduğunu söylemiş olursun. Elinde yoksa başka kart atıp blöf yaparsın.',
    'Senden önceki oyuncuya inanmıyorsan “Blöf” dersin ve kartlar açılır. Blöfse yerdeki bütün kartları o alır, doğruysa sen alırsın.',
    'Elini ilk bitiren kazanır; ama son attığı kartlara da blöf denebilir.',
  ],
  cesitler: [
    ['Değeri açan seçer', 'Yer boşken sırası gelen bir değer seçer ve kart atar. Sonrakiler ya aynı değerden kart ekler, ya blöf der ya da pas geçer. Herkes pas derse yerdeki kartlar oyundan çıkar ve son kart atan yeni değer seçer. Blöfü bilen, bilemezse blöf denen oyuncu yeniden açar.'],
  ],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'sirali', secenekler: [['sirali', 'Değer sırayla ilerler'], ['serbest', 'Değeri açan seçer']] }],
  kur(b) {
    const ds = b.karistir(deste());
    Object.assign(b.d, { eller: b.m.koltuklar.map((_, k) => sirala(ds.filter((_, i) => i % b.n === k))), yer: [], son: null, pas: 0, sirali: serbest(b) ? 0 : 1, sira: b.tam(b.n) });
    b.yaz(serbest(b) ? `Kartlar dağıtıldı. ${b.ad(b.d.sira)} açıyor.` : 'Kartlar dağıtıldı. Aslarla başlanıyor.', 'karistir');
  },
  hamleler(d, k, b) { if (!d.sirali) return DEGERLER.slice(1).map((_, i) => ({ k: 'deger', d: i + 1 })); return [...(serbest(b) && d.son && d.eller[d.son.k].length ? [{ k: 'pas' }] : []), ...(d.son ? [{ k: 'blof' }] : []), ...(d.son && !d.eller[d.son.k].length ? [{ k: 'inan' }] : d.eller[k].map((c) => ({ k: 'at', sec: [c] })))]; },
  dogrula(b, k, h) {
    if (h.k !== 'at') return undefined;
    const d = b.d, s = h.sec;
    if (!d.sirali) return 'Önce değeri seç.';
    if (d.son && !d.eller[d.son.k].length) return 'Önce son atılan kartlara karar ver.';
    if (!Array.isArray(s) || !s.length) return 'Önce atacağın kartları seç.';
    if (s.length > 4) return 'En çok dört kart atabilirsin.';
    if (new Set(s).size !== s.length || !s.every((c) => d.eller[k].includes(c))) return 'Bu kartlar elinde yok.';
    return '';
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'deger') { d.sirali = h.d; b.yap(k, `${DEGERLER[h.d]} ile açtı`, 'ihale'); return; }
    if (h.k === 'pas') {
      b.yap(k, 'pas geçti', 'pas');
      if (++d.pas < b.n - 1) { d.sira = b.sonraki(k); return; }
      b.yaz(`Herkes pas dedi, yerdeki ${d.yer.length} kart oyundan çıktı.`, 'topla');
      d.sira = d.son.k; d.yer = []; d.son = null; d.pas = 0; d.sirali = 0;
      return;
    }
    d.pas = 0;
    if (h.k === 'inan') return this.kazandi(b, d.son.k);
    if (h.k === 'blof') {
      const s = d.son;
      const yalan = s.c.some((c) => deger(c) !== s.d);
      b.yap(k, 'blöf dedi', 'teklif');
      b.yaz(`Açılan kartlar: ${s.c.map(kartAdi).join(', ')}.`, 'kart');
      const alan = yalan ? s.k : k;
      d.eller[alan] = sirala([...d.eller[alan], ...d.yer]);
      b.yap(alan, `yerdeki ${d.yer.length} kartı aldı`, 'ceza');
      d.yer = [];
      d.son = null;
      if (!yalan && !d.eller[s.k].length) return this.kazandi(b, s.k);
      if (serbest(b)) { d.sirali = 0; d.sira = yalan ? k : s.k; } else d.sira = yalan ? k : b.sonraki(k);
      return;
    }
    d.eller[k] = d.eller[k].filter((c) => !h.sec.includes(c));
    d.yer.push(...h.sec);
    d.son = { k, c: h.sec, d: d.sirali };
    b.yap(k, `${h.sec.length} tane ${DEGERLER[d.sirali]} dedi`, 'kart');
    if (!d.eller[k].length) b.yap(k, 'son kartını attı', 'tekkart');
    if (!serbest(b)) d.sirali = (d.sirali % 13) + 1;
    d.sira = b.sonraki(k);
  },
  kazandi(b, k) { b.bitir(b.d.eller.map((e, i) => (i === k ? 0 : e.length)), { buyukIyi: false, birim: 'kart' }); },
  bot(b, k, z) {
    const d = b.d, el = d.eller[k];
    if (!d.sirali) { const say = (x) => el.filter((c) => deger(c) === x).length; return { k: 'deger', d: deger([...el].sort((x, y) => say(deger(y)) - say(deger(x)))[0]) }; }
    if (d.son) {
      const bende = el.filter((c) => deger(c) === d.son.d).length;
      const imkansiz = bende + d.son.c.length > 4;
      const kuvvet = [0.12, 0.1, 0.07][z] + (d.son.c.length > 2 ? 0.25 : 0) + (z > 0 ? bende * 0.13 : 0);
      // Değeri açan seçerken yerdeki bütün kartlar aynı değerden sayılır; dörtten çoğu varsa biri yalandır
      if (serbest(b) && z > 0 && d.eller[d.son.k].length) { if (d.yer.length + bende > 4) { if (b.r() < 0.9) return { k: 'blof' }; } else if (b.r() < (bende > 1 ? 0.3 : 0.05)) return { k: 'blof' }; } else if ((imkansiz && z > 0) || !d.eller[d.son.k].length || b.r() < kuvvet) return { k: 'blof' };
    }
    const var_ = el.filter((c) => deger(c) === d.sirali);
    if (var_.length) {
      const s = [...var_];
      if (z > 1 && s.length < 3 && b.r() < 0.25) { const y = el.find((c) => !s.includes(c)); if (y !== undefined) s.push(y); }
      return { k: 'at', sec: s };
    }
    if (serbest(b) && d.son && b.r() > (d.yer.length > 3 ? 0.05 : [0.4, 0.25, 0.2][z])) return { k: 'pas' };
    // Yakında sırası gelmeyecek kartlardan biriyle blöf
    const uzak = [...el].sort((x, y) => ((deger(y) - d.sirali + 13) % 13) - ((deger(x) - d.sirali + 13) % 13));
    return { k: 'at', sec: uzak.slice(0, b.r() < 0.25 && el.length > 4 ? 2 : 1) };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k;
    const bekle = d.son && !d.eller[d.son.k].length;
    const eylemler = [];
    if (benim && !d.sirali) DEGERLER.slice(1).forEach((x, i) => eylemler.push({ e: buyuk(x), h: { k: 'deger', d: i + 1 } }));
    else if (benim) {
      if (d.son) eylemler.push({ e: `Blöf de, ${b.ad(d.son.k)}`, h: { k: 'blof' } });
      if (bekle) eylemler.push({ e: 'İnanıyorum', h: { k: 'inan' } });
      else eylemler.push({ e: `Seçilenleri ${DEGERLER[d.sirali]} diye at`, h: { k: 'at' }, secimli: true, eSay: `{n} kartı ${DEGERLER[d.sirali]} diye at`, ana: true });
      if (serbest(b) && d.son && !bekle) eylemler.push({ e: 'Pas geç', h: { k: 'pas' } });
    }
    return {
      durum: !d.sirali ? (benim ? 'Hangi değerle açacaksın?' : `${b.ad(d.sira < 0 ? 0 : d.sira)} değer seçiyor`) : `${serbest(b) ? 'Oynanan' : 'Sıradaki'} değer ${DEGERLER[d.sirali]}, ${d.yer.length ? `yerde ${d.yer.length} kart` : 'yer boş'}` + (d.son ? `. ${d.son.k === k ? '' : b.ad(d.son.k) + ' '}${d.son.c.length} tane ${DEGERLER[d.son.d]} ${d.son.k === k ? 'dedin' : 'dedi'}` : ''),
      kisa: !d.sirali ? 'Hangi değerle açacaksın?' : `${serbest(b) ? 'Oynanan' : 'Sıradaki'} değer ${DEGERLER[d.sirali]}`,
      oyuncular: d.eller.map((e) => `${e.length} kart`),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, bos: 'Yer boş', ogeler: d.yer.length ? [{ id: 'y', e: `${d.yer.length} kapalı kart`, g: kapali, yigin: Math.min(3, d.yer.length - 1) }] : [] },
        { ad: 'Elin', tur: 'sira', el: true, coklu: benim && !bekle && !!d.sirali, enCok: 4, ogeler: d.eller[k].map((c) => kartOge(c)) },
      ],
      eylemler,
    };
  },
};
