// Oyunun değişmeyen düğmeleri. Düğme basılamadığı an kaybolmaz, yerinde soluk durur; böylece elin ve taşlar yukarı aşağı kaymaz, düğmenin yeri ezberlenir.
// Yalnız uygulamadadır, sunucunun yolladığı eylemler değişmez. Sıra: [[hamle adları, soluk dururken adı, safran mı], …]; en alttaki sıra en çok basılandır.
const y = (k, e, ana) => ({ k: [].concat(k), e, ana: !!ana });
const YER = {
  acgozlu: () => [[y('al', 'Puanı al'), y('at', 'Zar at', 1)]],
  okey: (a) => (a.tur === 'yuzbir' ? [[y(['ac', 'cift'], 'Elini aç')], [y('yerden', 'Yerden al'), y('cek', 'Ortadan çek', 1)]] : [[y('bitir', 'Bitir', 1)], [y('yerden', 'Yerden al'), y('cek', 'Ortadan çek', 1)]]),
  tavla: () => [[y('at', 'Zar at', 1)]],
  kizma: () => [[y('at', 'Zar at', 1)]],
  tombala: () => [[y('cek', 'Taş çek', 1)]],
  domino: (a) => [[a.tur === 'kapali' ? y('pas', 'Pas geç', 1) : y(['cek', 'pas'], 'Depodan çek', 1)]],
  renk: () => [[y('pas', 'Pas geç'), y('cek', 'Kart çek', 1)]],
  barut: () => [[y('dur', 'Dur de'), y(['cek', 'gecsin'], 'Kart çek', 1)]],
  blof: () => [[y('blof', 'Blöf de')], [y(['at', 'inan'], 'Seçilenleri at', 1)]],
  binkm: () => [[y('', 'Kart at')]],
  pisti: (a) => (a.tur === 'blof' ? [[y('', 'Kapalı at, pişti de')]] : null),
  dorttas: (a) => (a.tur === 'cikar' ? [[y('', 'Alttan taş çıkar')]] : null),
  bilgi: (a) => (a.yanlis === 'eksi' ? [[y('cevap', 'Pas')]] : null),
  kelime: () => [[y('tahmin', 'Kelimeyi söyle')]],
  yalanci: (a) => [[y('yalan', 'Yalan!'), ...(a.tam === 'evet' ? [y('tam', 'Tam')] : [])]],
  emlak: () => [[y('takas', 'Takas'), y('at', 'Zar at', 1)]],
  olayufku: () => [[y('zar', 'Zar at', 1)]],
  kaos: () => [[y('bitir', 'Turu bitir', 1)]],
  sonviraj: () => [[y('guvenli', 'Güvenli Sürüş'), y('gaz', 'Tam Gaz')]],
  bogaz: () => [[y('kilitle', 'Operasyonu başlat', 1)]],
  sizma: () => [[y('kilitle', 'Operasyonu başlat', 1)]],
  halka: () => [[y('geri', 'Geri al'), y('bitir', 'Turu bitir', 1)]],
  kiyi: () => [[y('bitir', 'Turu bitir', 1)]],
  demirtaht: () => [[y('bitir', 'Turu bitir'), y('zar', 'Zar at', 1)]],
};
// Öbür eylemler bu oyunlarda ayrı, yeri hep ayrılmış bir alanda durur (kaç sıralık)
const EK = { acgozlu: 2, yalanci: 2, emlak: 1 };
// Seçim ekranı olan oyunlarda (gemi, karakter…) düğmeler ancak oyun başlayınca, bilgi düğmeleriyle birlikte gelir
const SECIMLI = new Set(['olayufku', 'kaos', 'sonviraj', 'demirtaht', 'bogaz', 'sizma', 'kiyi', 'halka']);
const uyar = (s, x) => (x.h && x.h.k && s.k.includes(x.h.k)) || x.e === s.e;

// → null (oyunun sabit düğmesi yok) ya da { siralar: [[{ e, h…, soluk, ana, no }]], ek: [eylem], ekSira }
export function yerinde(oyun, eylemler, { ayar = {}, izler = false, kutular = false } = {}) {
  const S = !izler && YER[oyun] && (!SECIMLI.has(oyun) || kutular) && YER[oyun](ayar); if (!S) return null;
  let ek = [...eylemler], canli = 0;
  const siralar = S.map((sira, i) => sira.map((s, j) => {
    const n = ek.findIndex((x) => uyar(s, x)); if (n < 0) return { e: s.e, ana: s.ana, soluk: true, no: `${i}.${j}` };
    canli++; return { ...ek.splice(n, 1)[0], renkli: s.ana, no: `${i}.${j}` };
  }));
  const koy = (x, no) => ({ ...x, renkli: !!x.ana, no });
  // Emlak Turu'nda açık artırma ve teklif gibi sorularda son iki seçenek sabit düğmelerin yerini alır, kalanı ayrılmış sıraya sığar
  if (oyun === 'emlak' && !canli && ek.length) { ek.sort((x, z) => !!x.ana - !!z.ana); siralar[0] = ek.splice(-2).map((x, j) => koy(x, `s${j}`)); }
  if (EK[oyun]) return { siralar, ek, ekSira: EK[oyun] };
  // Başka bir soru sorulurken (Al, Alma) seçenekler sabit düğmelerin yerine geçer
  if (!canli && ek.length && ek.length < 3) { siralar[siralar.length - 1] = ek.sort((a, b) => !!a.ana - !!b.ana).map((x, j) => koy(x, `s${j}`)); ek = []; }
  // Seyrek gelen eylem (Göstergeyi göster, İtiraz et) soluk düğmenin yerini alır
  for (const sira of siralar) for (let j = 0; j < sira.length && ek.length; j++) if (sira[j].soluk && !sira[j].ana) { const x = ek.shift(); sira[j] = koy(x, `y${j}`); }
  for (const sira of siralar) for (let j = 0; j < sira.length && ek.length; j++) if (sira[j].soluk) { const x = ek.shift(); sira[j] = koy(x, `y${j}`); }
  return { siralar, ek, ekSira: 0 };
}
export const YERLI = Object.keys(YER);
