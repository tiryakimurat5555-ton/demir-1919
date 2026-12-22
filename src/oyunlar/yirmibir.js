import { deste, deger, kartAdi, kartG, kapali } from '../cekirdek/kartlar';

export function toplam(el) {
  let t = 0, as = 0;
  for (const c of el) { const d = deger(c); if (d === 1) { as++; t += 11; } else t += Math.min(10, d); }
  while (t > 21 && as) { t -= 10; as--; }
  return { t, yumusak: as > 0 };
}
const bj = (el) => el.length === 2 && toplam(el).t === 21;
const cek = (b) => { const d = b.d; if (d.deste.length < 20) d.deste = b.karistir([...deste(), ...deste(), ...deste(), ...deste()]); return d.deste.pop(); };
const faal = (d, k) => d.pul[k] > 0 || d.bahis[k] > 0;
function turBaslat(b) {
  const d = b.d;
  Object.assign(d, { asama: 'bahis', kasa: [], eller: b.m.koltuklar.map(() => []), bahis: b.m.koltuklar.map(() => 0), bitti: b.m.koltuklar.map(() => false) });
  d.sira = d.pul.findIndex((p) => p >= 10);
  b.yaz(`${d.turu}. tur. Bahisler açıldı.`, 'karistir');
}
function sonrakiOyuncu(b, k) {
  const d = b.d;
  for (let i = k + 1; i < b.n; i++) if (d.bahis[i] && !d.bitti[i]) { d.sira = i; return; }
  kasaOynat(b);
}
function kasaOynat(b) {
  const d = b.d;
  const canli = b.m.koltuklar.some((_, k) => d.bahis[k] && toplam(d.eller[k]).t <= 21 && !bj(d.eller[k]));
  b.yaz(`Kasa kapalı kartını açtı: ${kartAdi(d.kasa[1])}. Kasada ${toplam(d.kasa).t}.`, 'kart');
  while (canli && toplam(d.kasa).t < 17) { const c = cek(b); d.kasa.push(c); b.yaz(`Kasa ${kartAdi(c)} çekti, toplam ${toplam(d.kasa).t}.`, 'cek'); }
  const ks = toplam(d.kasa).t;
  if (ks > 21) b.yaz('Kasa battı.', 'topla');
  for (let k = 0; k < b.n; k++) {
    const x = d.bahis[k];
    if (!x) continue;
    const t = toplam(d.eller[k]).t;
    let geri;
    if (t > 21) geri = 0;
    else if (bj(d.eller[k])) geri = bj(d.kasa) ? x : Math.floor(x * 2.5);
    else if (bj(d.kasa)) geri = 0;
    else geri = ks > 21 || t > ks ? 2 * x : t === ks ? x : 0;
    d.pul[k] += geri;
    b.yap(k, geri > x ? `${geri - x} pul kazandı` : geri === x ? 'bahsini geri aldı' : `${x} pul kaybetti`, geri > x ? 'pul' : undefined);
    d.bahis[k] = 0;
  }
  if (d.turu >= +b.ayar.tur || d.pul.every((p) => p < 10)) return b.bitir(d.pul, { birim: 'pul' });
  d.turu++;
  turBaslat(b);
}
export default {
  id: 'yirmibir', ad: 'Yirmi Bir', tur: 'kart', enAz: 1, enCok: 6, sure: '5 dakika',
  ozet: 'Kasayı geç ama yirmi biri aşma.',
  kurallar: [
    'Oyun yalnız oyun puluyla oynanır; herkes 1000 pulla başlar. Tur başında bahsini koyarsın.',
    'Sana iki açık kart, kasaya biri kapalı iki kart gelir. Papaz, kız, vale 10; as 1 ya da 11 sayılır.',
    'Kart çekebilir ya da durabilirsin. Toplamın 21’i geçerse batarsın. İlk iki kartta bahsi ikiye katlayıp tek kart çekebilirsin.',
    'Kasa 17’ye kadar çeker. 21’e kasadan yakın olan bahsi kadar kazanır; eşitlikte bahis geri döner. İlk iki kartla 21 yapan bahsinin bir buçuk katını kazanır.',
    'Turlar bitince en çok pulu olan birincidir.',
  ],
  ayarlar: [{ id: 'tur', ad: 'Tur sayısı', v: '10', secenekler: [['5', '5 tur'], ['10', '10 tur'], ['20', '20 tur']] }],
  kur(b) { Object.assign(b.d, { deste: [], pul: b.m.koltuklar.map(() => 1000), turu: 1 }); turBaslat(b); },
  hamleler(d, k) {
    if (d.asama === 'bahis') { const l = [10, 25, 50, 100, 200, 500].filter((x) => x <= d.pul[k]).map((x) => ({ k: 'bahis', x })); return l; }
    const l = [{ k: 'cek' }, { k: 'dur' }];
    if (d.eller[k].length === 2 && d.pul[k] >= d.bahis[k]) l.push({ k: 'katla' });
    return l;
  },
  oyna(b, k, h) {
    const d = b.d;
    if (h.k === 'bahis') {
      d.pul[k] -= h.x; d.bahis[k] = h.x;
      b.yap(k, `${h.x} pul koydu`, 'pul');
      for (let i = k + 1; i < b.n; i++) if (d.pul[i] >= 10) { d.sira = i; return; }
      d.asama = 'oyun';
      for (let t = 0; t < 2; t++) { for (let i = 0; i < b.n; i++) if (d.bahis[i]) d.eller[i].push(cek(b)); d.kasa.push(cek(b)); }
      b.yaz(`Kasanın açık kartı ${kartAdi(d.kasa[0])}.`, 'dagit');
      for (let i = 0; i < b.n; i++) if (d.bahis[i]) {
        b.yap(i, `${d.eller[i].map(kartAdi).join(' ve ')} aldı, toplam ${toplam(d.eller[i]).t} yaptı`, 'kart');
        if (bj(d.eller[i])) { d.bitti[i] = true; b.yap(i, 'ilk iki kartla yirmi bir yaptı', 'pisti'); }
      }
      return sonrakiOyuncu(b, -1);
    }
    if (h.k === 'dur') { d.bitti[k] = true; b.yap(k, `${toplam(d.eller[k]).t} ile durdu`, 'pas'); return sonrakiOyuncu(b, k); }
    if (h.k === 'katla') { d.pul[k] -= d.bahis[k]; d.bahis[k] *= 2; b.yap(k, `bahsi ${d.bahis[k]} pula katladı`, 'pul'); }
    const c = cek(b);
    d.eller[k].push(c);
    const t = toplam(d.eller[k]).t;
    b.yap(k, `${kartAdi(c)} çekti, toplam ${t} ${t > 21 ? 'oldu ve battı' : 'yaptı'}`, t > 21 ? 'ceza' : 'cek', t > 21 ? `${kartAdi(c)} çektin, toplam ${t}. Battın` : `${kartAdi(c)} çektin, toplam ${t}`);
    if (t >= 21 || h.k === 'katla') { d.bitti[k] = true; sonrakiOyuncu(b, k); }
  },
  bot(b, k, z) {
    const d = b.d;
    if (d.asama === 'bahis') { const l = this.hamleler(d, k); return l[Math.min(l.length - 1, b.tam(z + 2) + (z ? 1 : 0))]; }
    const { t, yumusak } = toplam(d.eller[k]);
    const kasa = Math.min(10, deger(d.kasa[0])) === 1 ? 11 : Math.min(10, deger(d.kasa[0]));
    if (z === 0) return { k: t < 15 ? 'cek' : 'dur' };
    const katlanir = this.hamleler(d, k).some((h) => h.k === 'katla');
    if (katlanir && !yumusak && (t === 11 || (t === 10 && kasa < 10))) return { k: 'katla' };
    if (yumusak) return { k: t <= 17 || (t === 18 && kasa >= 9) ? 'cek' : 'dur' };
    if (t <= 11) return { k: 'cek' };
    if (t >= 17) return { k: 'dur' };
    return { k: kasa >= 7 ? 'cek' : 'dur' };
  },
  gorunum(b, k) {
    const d = b.d, oyunda = d.asama === 'oyun';
    const t = d.eller[k].length ? toplam(d.eller[k]).t : 0;
    const ad = { cek: 'Kart çek', dur: 'Dur', katla: 'İkiye katla' };
    return {
      durum: !oyunda ? `Bahis zamanı, ${d.pul[k]} pulun var` : `Elinde ${t}, kasada ${kartAdi(d.kasa[0])}`,
      oyuncular: d.pul.map((p, i) => `${p} pul` + (d.bahis[i] ? `, bahis ${d.bahis[i]}` : '') + (d.eller[i].length ? `, toplam ${toplam(d.eller[i]).t}` : '')),
      bolgeler: [
        { ad: 'Kasa', tur: 'sira', masa: true, gizleBos: true, bos: 'Kartlar bahislerden sonra dağıtılacak', ogeler: d.kasa.map((c, i) => (i === 1 ? { id: i, e: 'Kapalı kart', g: kapali } : { id: i, e: kartAdi(c), g: kartG(c) })) },
        { ad: oyunda ? `Elin, toplam ${t}` : 'Elin', tur: 'sira', el: true, gizleBos: true, bos: 'Önce bahsini koy', ogeler: d.eller[k].map((c, i) => ({ id: i, e: kartAdi(c), g: kartG(c) })) },
      ],
      eylemler: d.sira === k ? this.hamleler(d, k).map((h) => ({ e: h.k === 'bahis' ? `${h.x} pul koy` : ad[h.k], h })) : [],
      bilgi: `${d.turu}. tur, toplam ${b.ayar.tur}.`,
    };
  },
};
