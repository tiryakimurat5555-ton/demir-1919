import { kucukHarf } from '../cekirdek/dil';
// Uno: renkli, sayılı kartlarla elini bitirme oyunu.
export const RENKLER = ['Kırmızı', 'Sarı', 'Yeşil', 'Mavi'];
// kart: {r: 0-3 | 4 (joker), d: 0-9 | 'pas' | 'yon' | '+2' | 'renk' | '+4', id}
const OZEL = { pas: 'Pas', yon: 'Yön değiştir', '+2': 'Artı 2', renk: 'Renk jokeri', '+4': 'Artı 4 jokeri' };
const adi = (c) => (c.r === 4 ? OZEL[c.d] : `${RENKLER[c.r]} ${OZEL[c.d] || c.d}`);
const g = (c) => ({ t: 'renk', r: c.r, d: c.d });
const puan = (c) => (c.r === 4 ? 50 : typeof c.d === 'number' ? c.d : 20);
function desteYap() {
  const l = [];
  let id = 0;
  for (let r = 0; r < 4; r++) {
    l.push({ r, d: 0, id: id++ });
    for (let t = 0; t < 2; t++) for (const x of [1, 2, 3, 4, 5, 6, 7, 8, 9, 'pas', 'yon', '+2']) l.push({ r, d: x, id: id++ });
  }
  for (let i = 0; i < 4; i++) { l.push({ r: 4, d: 'renk', id: id++ }); l.push({ r: 4, d: '+4', id: id++ }); }
  return l;
}
function cek(b, k, n) {
  const d = b.d;
  const a = [];
  for (let i = 0; i < n; i++) {
    if (!d.deste.length) {
      const ust = d.atilan.pop();
      d.deste = b.karistir(d.atilan);
      d.atilan = [ust];
      if (!d.deste.length) break;
    }
    const c = d.deste.pop();
    d.eller[k].push(c);
    a.push(c);
  }
  return a;
}
// Üst üste ekleme: 'evet' artı 2 üstüne artı 4 de olur, 'ayni' yalnız aynı kart
const olur = (d, c, b) => (d.ceza ? b.ayar.ekle !== 'hayir' && (c.d === d.cezaTur || (b.ayar.ekle !== 'ayni' && d.cezaTur === '+2' && c.d === '+4')) : c.r === 4 || c.r === d.renk || c.d === d.atilan[d.atilan.length - 1].d);
const sirala = (e) => [...e].sort((a, b) => a.r - b.r || String(a.d).length - String(b.d).length || (a.d > b.d ? 1 : -1));
function elBaslat(b) {
  const d = b.d;
  d.deste = b.karistir(desteYap());
  d.eller = b.m.koltuklar.map(() => d.deste.splice(0, 7));
  const i = d.deste.findIndex((c) => typeof c.d === 'number');
  d.atilan = d.deste.splice(i, 1);
  Object.assign(d, { renk: d.atilan[0].r, yon: 1, ceza: 0, cezaTur: null, cekilen: null, itiraz: null, sira: d.baslayan });
  b.yaz(`${d.el}. el. Yedişer kart dağıtıldı. Yerde ${adi(d.atilan[0])}.`, 'karistir');
}
export default {
  id: 'renk', ad: 'Uno', tur: 'kart', enAz: 2, enCok: 8, sure: '10 dakika',
  ozet: 'Rengi ya da sayıyı tuttur, elindeki kartları ilk sen bitir.',
  kurallar: [
    'Herkese yedi kart dağıtılır. Sıran gelince yerdeki kartla aynı renkte ya da aynı sayıda bir kart atarsın.',
    'Atacak kartın yoksa bir kart çekersin. Çektiğin kart uyuyorsa hemen atabilir ya da pas geçebilirsin.',
    'Pas kartı sonraki oyuncuyu atlar. Yön kartı oyunun yönünü çevirir; iki kişilik oyunda sıra yine sana gelir. Artı 2, sonraki oyuncuya iki kart çektirir ve sırasını atlatır.',
    'Renk jokeri her karta atılır ve yeni rengi seçersin. Artı 4 jokeri ayrıca sonraki oyuncuya dört kart çektirir.',
    'Artı 4 ancak elinde yerdeki renkten kart yoksa atılır. Kurala uymadığını düşünen sıradaki oyuncu itiraz edebilir. Haklıysa dört kartı atan çeker, haksızsa itiraz eden altı kart çeker ve sırasını kaybeder.',
    'Elini ilk bitiren, rakiplerin elinde kalan kartların puanını alır: sayılar kendi değeri, özel kartlar 20, jokerler 50.',
  ],
  cesitler: [
    ['Üst üste ekleme', 'Resmî kuralda yoktur, evlerde çok oynanır. Artı 2 yiyen, elindeki artı kartla cezayı büyütüp sonrakine geçirir.'],
    ['Yedi ve sıfır', 'Yedi atan, seçtiği oyuncuyla elini değiştirir. Sıfır atılınca herkes elini oyun yönündeki komşusuna verir.'],
    ['Oynayana kadar çek', 'Atacak kartı olmayan, uyan bir kart gelene kadar çeker ve onu atar.'],
  ],
  ayarlar: [
    { id: 'hedef', ad: 'Hedef', v: '0', secenekler: [['0', 'Tek el'], ['250', '250 puan'], ['500', '500 puan']] },
    { id: 'ekle', ad: 'Üst üste ekleme', v: 'hayir', secenekler: [['hayir', 'Kapalı, resmî kural'], ['ayni', 'Yalnız aynı kartla'], ['evet', 'Artı 2 üstüne artı 4 de olur']] },
    { id: 'itiraz', ad: 'Artı 4 jokerine itiraz', v: 'evet', secenekler: [['evet', 'Var, resmî kural'], ['hayir', 'Yok']] },
    { id: 'yedi', ad: 'Yedi ve sıfır kuralı', v: 'hayir', secenekler: [['hayir', 'Kapalı'], ['evet', 'Açık']] },
    { id: 'cek', ad: 'Kart çekme', v: 'bir', secenekler: [['bir', 'Bir kart'], ['oynat', 'Oynayana kadar']] },
  ],
  kur(b) { Object.assign(b.d, { el: 1, puan: b.m.koltuklar.map(() => 0), baslayan: b.tam(b.n) }); elBaslat(b); },
  hamleler(d, k, b) {
    const l = [];
    for (const c of d.cekilen !== null ? d.eller[k].filter((x) => x.id === d.cekilen) : d.eller[k]) {
      if (!olur(d, c, b)) continue;
      if (c.d === 7 && b.ayar.yedi === 'evet' && d.eller[k].length > 1) b.m.koltuklar.forEach((_, i) => { if (i !== k) l.push({ k: 'at', c: c.id, kime: i }); }); else if (c.r === 4) for (let r = 0; r < 4; r++) l.push({ k: 'at', c: c.id, r }); else l.push({ k: 'at', c: c.id });
    }
    if (d.itiraz && d.ceza) l.push({ k: 'itiraz' });
    if (d.cekilen === null) l.push({ k: 'cek' }); else if (b.ayar.cek !== 'oynat') l.push({ k: 'pas' });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    const ileri = (n = 1) => { d.sira = b.sonraki(k, d.yon * n); d.cekilen = null; };
    if (h.k === 'itiraz') {
      const y = d.itiraz, n = d.ceza;
      d.ceza = 0; d.itiraz = null;
      b.yap(k, `${b.ad(y.k)} oyuncusunun artı 4 jokerine itiraz etti`, 'ihale');
      b.ozel(k, `${b.ad(y.k)} oyuncusunun elinde ${sirala(d.eller[y.k]).map(adi).join(', ')} var.`);
      const kim = y.yasak ? y.k : k, a = cek(b, kim, y.yasak ? n : n + 2);
      b.yap(kim, `${y.yasak ? 'kurala uymamıştı, ' : 'haksız çıktı, '}${a.length} kart çekti`, 'ceza', `${y.yasak ? 'İtiraz haklıydı' : 'İtirazın haksızdı'}, ${a.length} kart çektin: ${a.map(adi).join(', ')}`);
      if (!y.yasak) ileri();
      return;
    }
    d.itiraz = null;
    if (h.k === 'cek') {
      if (d.ceza) {
        const n = d.ceza;
        d.ceza = 0;
        const a = cek(b, k, n);
        b.yap(k, `ceza olarak ${a.length} kart çekti`, 'ceza', `Ceza olarak ${a.length} kart çektin: ${a.map(adi).join(', ')}`);
        return ileri();
      }
      const a = cek(b, k, 1);
      while (b.ayar.cek === 'oynat' && a.length && !olur(d, a[a.length - 1], b)) { const y = cek(b, k, 1); if (!y.length) break; a.push(...y); }
      const s = a[a.length - 1];
      b.yap(k, a.length > 1 ? `${a.length} kart çekti` : 'kart çekti', 'cek', a.length ? `${a.map(adi).join(', ')} çektin` : 'Çekecek kart kalmadı');
      if (s && olur(d, s, b)) d.cekilen = s.id; else ileri();
      return;
    }
    if (h.k === 'pas') { b.yap(k, 'pas geçti', 'pas'); return ileri(); }
    const i = d.eller[k].findIndex((c) => c.id === h.c);
    const [c] = d.eller[k].splice(i, 1);
    d.atilan.push(c);
    const eskiRenk = d.renk;
    d.renk = c.r === 4 ? h.r : c.r;
    b.yap(k, c.r === 4 ? `${adi(c)} attı, rengi ${kucukHarf(RENKLER[h.r])} seçti` : `${adi(c)} attı`, c.d === '+4' || c.d === '+2' ? 'saldiri' : 'kart', c.r === 4 ? `${adi(c)} attın, renk ${kucukHarf(RENKLER[h.r])}` : undefined);
    if (!d.eller[k].length) {
      if (c.d === '+2' || c.d === '+4') cek(b, b.sonraki(k, d.yon), (d.ceza || 0) + (c.d === '+2' ? 2 : 4));
      const p = d.eller.flat().reduce((x, y) => x + puan(y), 0);
      d.puan[k] += p;
      b.yap(k, `elini bitirdi ve ${p} puan aldı`, 'elbitti');
      if (!+b.ayar.hedef || d.puan[k] >= +b.ayar.hedef) return b.bitir(d.puan);
      d.el++;
      d.baslayan = k;
      b.ara('el');
      return elBaslat(b);
    }
    if (d.eller[k].length === 1) b.yap(k, 'Uno dedi, tek kartı kaldı', 'tekkart', 'Uno dedin, tek kartın kaldı');
    if (b.ayar.yedi === 'evet' && c.d === 7) { const e = d.eller; [e[k], e[h.kime]] = [e[h.kime], e[k]]; b.yap(k, `${b.ad(h.kime)} oyuncusuyla elini değiştirdi`, 'karistir', `${b.ad(h.kime)} ile elini değiştirdin, ${e[k].length} kartın var`); b.ozel(h.kime, `Artık ${e[h.kime].length} kartın var.`); }
    if (b.ayar.yedi === 'evet' && c.d === 0) { const e = d.eller; d.eller = e.map((_, i) => e[b.sonraki(i, -d.yon)]); b.yaz('Sıfır atıldı, herkes elini komşusuna verdi.', 'karistir'); d.eller.forEach((x, i) => b.ozel(i, `Artık ${x.length} kartın var.`)); }
    if (c.d === 'yon') { d.yon *= -1; if (b.n === 2) { d.cekilen = null; d.sira = k; } else ileri(); } else if (c.d === 'pas') {
      b.yap(b.sonraki(k, d.yon), 'sırasını kaybetti');
      ileri(2);
    } else if (c.d === '+2' || c.d === '+4') {
      const n = c.d === '+2' ? 2 : 4;
      const itirazli = c.d === '+4' && b.ayar.itiraz === 'evet';
      if (itirazli) d.itiraz = { k, yasak: d.eller[k].some((x) => x.r === eskiRenk) };
      if (b.ayar.ekle !== 'hayir' || itirazli) { d.ceza += n; d.cezaTur = c.d; ileri(); } else {
        const y = b.sonraki(k, d.yon);
        const a = cek(b, y, n);
        b.yap(y, `${a.length} kart çekti ve sırasını kaybetti`, 'ceza', `Ceza: ${a.map(adi).join(', ')} çektin ve sıranı kaybettin`);
        ileri(2);
      }
    } else ileri();
  },
  bot(b, k, z) {
    const d = b.d;
    const l = this.hamleler(d, k, b).filter((h) => h.k === 'at');
    if (!l.length) { if (d.itiraz && d.ceza && b.r() < Math.min(0.6, d.eller[d.itiraz.k].length * [0.03, 0.06, 0.08][z])) return { k: 'itiraz' }; return this.hamleler(d, k, b).find((h) => h.k !== 'itiraz'); }
    if (z === 0 && b.r() < 0.5) return b.sec(l);
    const say = [0, 0, 0, 0];
    d.eller[k].forEach((c) => { if (c.r < 4) say[c.r]++; });
    const az = d.eller[b.sonraki(k, d.yon)].length <= 2;
    const deg = (h) => {
      const c = d.eller[k].find((x) => x.id === h.c);
      if (c.r === 4) return (az ? 30 : -20) + say[h.r] + (c.d === '+4' ? 2 : 0);
      if (h.kime !== undefined) return say[c.r] + (d.eller[k].length - 1 - d.eller[h.kime].length) * 4;
      return say[c.r] + (typeof c.d === 'number' ? c.d / 10 : az ? 20 : 2);
    };
    return l.sort((x, y) => deg(y) - deg(x))[0];
  },
  gorunum(b, k) {
    const d = b.d, ust = d.atilan[d.atilan.length - 1];
    const hm = d.sira === k ? this.hamleler(d, k, b) : [];
    const eylemler = [];
    if (d.sira === k && d.itiraz && d.ceza) eylemler.push({ e: 'İtiraz et', h: { k: 'itiraz' } });
    if (d.sira === k && !(d.cekilen !== null && b.ayar.cek === 'oynat')) eylemler.push(d.cekilen !== null ? { e: 'Pas geç', h: { k: 'pas' } } : { e: d.ceza ? `${d.ceza} kart cezayı çek` : 'Kart çek', h: { k: 'cek' }, ana: hm.length === 1 });
    const joker = hm.filter((h) => h.r !== undefined || h.kime !== undefined);
    return {
      durum: `Yerde ${adi(ust)}` + (ust.r === 4 ? `, renk ${kucukHarf(RENKLER[d.renk])}` : '') + (d.ceza ? `, biriken ceza ${d.ceza} kart` : ''),
      kisa: d.ceza ? `Biriken ceza ${d.ceza} kart` : '',
      oyuncular: d.eller.map((e, i) => `${e.length} kart` + (+b.ayar.hedef ? `, ${d.puan[i]} puan` : '')),
      bolgeler: [
        { ad: 'Yer', tur: 'sira', masa: true, ogeler: [{ id: 'yer', e: adi(ust), g: { ...g(ust), sec: ust.r === 4 ? d.renk : undefined }, yigin: 2 }] },
        { ad: 'Elin', tur: 'sira', el: true, ogeler: sirala(d.eller[k]).map((c) => {
          const js = joker.filter((h) => h.c === c.id);
          return { id: c.id, e: adi(c), g: g(c), h: c.r < 4 && !js.length && hm.some((h) => h.c === c.id) ? { k: 'at', c: c.id } : undefined, secenek: js.length ? js.map((h) => (h.kime !== undefined ? { e: `${b.ad(h.kime)}, ${d.eller[h.kime].length} kart`, h } : { e: RENKLER[h.r], h, g: { t: 'renk', r: h.r, d: 'renk' } })) : undefined, soru: c.r === 4 ? 'Hangi renk olsun?' : 'Kiminle el değiştireceksin?', pasif: d.sira === k && !hm.some((h) => h.c === c.id) };
        }) },
      ],
      eylemler,
      bilgi: `Oyun yönü ${d.yon > 0 ? 'ileri' : 'geri'}. Sırada bekleyen: ${b.ad(b.sonraki(d.sira < 0 ? 0 : d.sira, d.yon))}.`,
    };
  },
};
