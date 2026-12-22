// Okey taşları ve per çözücü. Taş kimliği 0..105; 104 ve 105 sahte okeydir.
// Tip = renk * 13 + sayı - 1 (0..51).
export const RENK = ['Sarı', 'Mavi', 'Siyah', 'Kırmızı'];
export const tipi = (id) => (id >= 104 ? -1 : Math.floor(id / 2));
export const tipAdi = (t) => `${RENK[Math.floor(t / 13)]} ${(t % 13) + 1}`;
export const okeyTipi = (gosterge) => Math.floor(gosterge / 13) * 13 + (((gosterge % 13) + 1) % 13);
export const jokerMi = (id, ok) => tipi(id) === ok;
// Taşın oyundaki değeri: sahte okey, okey taşının yerine geçer
export const etkin = (id, ok) => (id >= 104 ? ok : tipi(id));
export const tasAdi = (id, ok) => (jokerMi(id, ok) ? `Okey` : id >= 104 ? 'Sahte okey' : tipAdi(tipi(id)));
export const tasG = (id, ok) => ({ t: 'okey', r: id >= 104 ? 4 : Math.floor(tipi(id) / 13), d: id >= 104 ? 0 : (tipi(id) % 13) + 1, ok: jokerMi(id, ok) });

// Bir başlangıç tipinden kurulabilecek perler: {tur, tipler:[tip|-1 (joker)], bas, deger}
// kural: {puan(konum 1..14, grup mu), perJoker: per başına en çok joker, ustAs: 13'ten sonra 1 gelir mi}
export const OKEY_KURAL = { puan: (x) => (x === 14 ? 1 : x), perJoker: 9, ustAs: true };
export const YUZBIR_KURAL = { ...OKEY_KURAL, ustAs: false };
function perler(say, jokerler, i, cb, kr) {
  const joker = Math.min(jokerler, kr.perJoker), tepe = kr.ustAs ? 14 : 13;
  const renk = Math.floor(i / 13), n = (i % 13) + 1;
  // Aynı sayı, farklı renk
  const yuk = [];
  for (let r = renk + 1; r < 4; r++) if (say[r * 13 + n - 1]) yuk.push(r * 13 + n - 1);
  for (let m = 0; m < 1 << yuk.length; m++) {
    const s = [i];
    for (let x = 0; x < yuk.length; x++) if (m & (1 << x)) s.push(yuk[x]);
    for (let j = 0; j <= joker && s.length + j <= 4; j++) if (s.length + j >= 3) cb({ tur: 'grup', sayi: n, tipler: [...s, ...Array(j).fill(-1)], deger: kr.puan(n, true) * (s.length + j) }, s, j);
  }
  // Aynı renk, ardışık sayı
  const dene = (bas, ilkJ) => {
    const yuru = (x, tipler, gercek, j, deger) => {
      if (tipler.length >= 3) cb({ tur: 'seri', renk, bas, tipler, deger }, gercek, j);
      if (x > tepe) return;
      const t = x === 14 ? renk * 13 : renk * 13 + x - 1;
      const v = kr.puan(x);
      if (say[t] - (t === i ? 1 : 0) > 0 && !(x === 14 && gercek.includes(t))) yuru(x + 1, [...tipler, t], [...gercek, t], j, deger + v);
      if (j < joker) yuru(x + 1, [...tipler, -1], gercek, j + 1, deger + v);
    };
    let d = kr.puan(n);
    for (let x = bas; x < n; x++) d += kr.puan(x);
    yuru(n + 1, [...Array(ilkJ).fill(-1), i], [i], ilkJ, d);
  };
  dene(n, 0);
  if (n >= 12) for (let j = 1; j <= joker; j++) dene(n - j, j);
  if (n === 1 && kr.ustAs) {
    // 1'in 13'ten sonra geldiği seri: ... 12 13 1
    const geri = (x, tipler, gercek, j, deger) => {
      if (tipler.length >= 3) cb({ tur: 'seri', renk, bas: x + 1, tipler, deger }, gercek, j);
      if (x < 2) return;
      const t = renk * 13 + x - 1;
      if (say[t]) geri(x - 1, [t, ...tipler], [t, ...gercek], j, deger + kr.puan(x));
      if (j < joker) geri(x - 1, [-1, ...tipler], gercek, j + 1, deger + kr.puan(x));
    };
    geri(13, [i], [i], 0, kr.puan(14));
  }
}

// En iyi per dizilişi. mod 'adet': en çok taş; 'deger': en yüksek sayı toplamı. sart: mutlaka kullanılacak tip.
export function enIyiDizilis(tipler, joker, mod = 'adet', sart = -1, kr = OKEY_KURAL) {
  const say = Array(52).fill(0);
  tipler.forEach((t) => say[t]++);
  const bellek = new Map();
  const coz = (i, j, sv) => {
    while (i < 52 && !say[i]) i++;
    if (i === 52) return [0, null];
    const anahtar = i + ':' + j + ':' + (sv ? 1 : 0) + ':' + say.slice(i).join('');
    const var_ = bellek.get(anahtar);
    if (var_) return var_;
    say[i]--;
    let en = [coz(i, j, sv)[0], null];
    say[i]++;
    perler(say, j, i, (p, gercek, kj) => {
      gercek.forEach((t) => say[t]--);
      const sartli = sv && gercek.includes(sart);
      const alt = coz(i, j - kj, sv && !sartli)[0];
      gercek.forEach((t) => say[t]++);
      const puan = alt + (mod === 'adet' ? p.tipler.length + p.deger / 10000 : p.deger + p.tipler.length / 1000) + (sartli ? 5000 : 0);
      if (puan > en[0]) en = [puan, { p, gercek, kj, sartli }];
    }, kr);
    bellek.set(anahtar, en);
    return en;
  };
  const sonuc = [];
  let i = 0, j = joker, sv = sart >= 0;
  while (i < 52) {
    if (!say[i]) { i++; continue; }
    const [, s] = coz(i, j, sv);
    if (!s) { say[i]--; continue; }
    sonuc.push(s.p);
    s.gercek.forEach((t) => say[t]--);
    j -= s.kj;
    if (s.sartli) sv = false;
  }
  return sonuc;
}

// Eldeki taş kimliklerini perlere dağıtır: {perler:[{...,idler}], kalan:[id]}
export function elDiz(el, ok, mod = 'adet', sartId = -1, kr = OKEY_KURAL) {
  const jok = el.filter((x) => jokerMi(x, ok));
  const nor = el.filter((x) => !jokerMi(x, ok));
  const sart = sartId >= 0 && !jokerMi(sartId, ok) ? etkin(sartId, ok) : -1;
  const p = enIyiDizilis(nor.map((x) => etkin(x, ok)), jok.length, mod, sart, kr);
  const kalan = [...nor].sort((a, b) => (a === sartId ? -1 : b === sartId ? 1 : 0));
  const j = [...jok];
  const cikti = p.map((x) => ({
    ...x,
    idler: x.tipler.map((t) => (t === -1 ? j.pop() : kalan.splice(kalan.findIndex((y) => etkin(y, ok) === t), 1)[0])),
  }));
  return { perler: cikti, kalan: [...kalan, ...j].sort((a, b) => etkin(a, ok) - etkin(b, ok)) };
}

// Çiftler: {ciftler:[[id,id]], kalan}
export function ciftDiz(el, ok) {
  const j = el.filter((x) => jokerMi(x, ok));
  const g = {};
  el.filter((x) => !jokerMi(x, ok)).forEach((x) => { const t = etkin(x, ok); (g[t] = g[t] || []).push(x); });
  const ciftler = [], tek = [];
  Object.values(g).forEach((l) => { while (l.length >= 2) ciftler.push([l.pop(), l.pop()]); tek.push(...l); });
  while (j.length && tek.length) ciftler.push([tek.pop(), j.pop()]);
  if (j.length === 2) ciftler.push(j.splice(0, 2));
  return { ciftler, kalan: [...tek, ...j] };
}

// Kalan taşların birbirine yakınlığı: bilgisayar hangi taşı atacağını bununla seçer
export function yakinlik(kalan, ok, gorulen) {
  const t = kalan.map((x) => etkin(x, ok));
  return kalan.map((x, i) => {
    if (jokerMi(x, ok)) return 1000;
    let p = 0;
    for (let k = 0; k < t.length; k++) if (k !== i) {
      const f = Math.abs(t[k] - t[i]);
      if (f === 0) continue;
      if (Math.floor(t[k] / 13) === Math.floor(t[i] / 13) && f <= 2) p += f === 1 ? 3 : 2;
      if (t[k] % 13 === t[i] % 13) p += 2.5;
    }
    if (gorulen) p -= (gorulen[t[i]] || 0) * 0.3;
    const s = (t[i] % 13) + 1;
    return p + (s > 2 && s < 12 ? 0.4 : 0);
  });
}
