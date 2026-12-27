// Tek seçenekli soru sorulmaz: kartın oynanacağı tek kişi varsa (tek rakip kaldıysa) kart doğrudan oynanır, "kime?" paneli açılmaz.
// Yalnız kişi seçimi ve düz "Oyna" için geçerlidir; ipotek gibi işler tek başına da olsa ne yapacağını söylemeden çalışmaz.
// Demir Taht'ta barışı bozacak saldırı tek rakip varken de sorulur: yanlışlıkla ihanet edilmesin.
// Son Viraj'da ikiden çok kişi varken o an vurulabilen tek araç yine sorulur: kime gideceği belli değildir.
const dogrudan = (h, n) => !!h && (h.kime !== undefined || (h.k === 'oyna' && h.t !== undefined) || ((h.k === 'kart' || h.k === 'ferman') && h.h !== undefined && n === 2));
const tek = (n) => (x) => {
  if (x.h || !x.secenek || x.secenek.length !== 1) return x;
  const s = x.secenek[0], { secenek, soru, ...o } = x;
  return s.secenek ? { ...o, secenek: s.secenek, soru: s.soru || soru } : dogrudan(s.h, n) && !/barış bozulur/.test(s.e) ? { ...o, h: s.h } : x;
};
export const sade = (g, n) => g && { ...g, bolgeler: g.bolgeler.map((b) => (b.ogeler ? { ...b, ogeler: b.ogeler.map(tek(n)) } : b)), eylemler: (g.eylemler || []).map(tek(n)) };
