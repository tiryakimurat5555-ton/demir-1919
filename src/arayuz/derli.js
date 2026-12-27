// Çok bilgili oyunlar (Olay Ufku, Kaos Düellosu, Son Viraj, Emlak Turu) tek ekrana sığsın: ekranda yalnız çizim ve elin kalır, öteki listeler alttaki düğmelerin
// panellerine gider (`kutular`). Yalnız uygulamadadır; sunucunun yolladığı görünüm değişmez. Kartlar ikişerli kutu olarak çizilir (`kartlar`).
const KUTU = {
  olayufku: [['Gemin', ['gemi', 'bolge']], ['Harita', ['on', 'gemiler', 'kat0', 'kat1']]],
  kaos: [['Masadakiler', ['rb', 'kb', 'tz', 'kr']]],
  sonviraj: [['Aracın', ['ben']], ['Araçlar', ['arac']]],
};
const TUR = /^(Saldırı|Savunma|Hız|Engel|Destek|Drone|Hareket|Taktik|Birim|Tuzak|Kontrol|Zırha karşı|Hıza karşı|Zehre karşı|Şifaya karşı|Komboya karşı)(, |\. )/;
// Kartın çizimi için parçaları; ekran okuyucu yine satırın kendi adını okur
export function kartParca(o) {
  let ad = String(o.e).replace(/^Oynanmaz, /, ''), metin = o.deger || '', tur = '', m = ad.match(TUR); if (m) { tur = m[1]; ad = ad.slice(m[0].length); } else if ((m = metin.match(TUR))) { tur = m[1]; metin = metin.slice(m[0].length); }
  const mana = ad.match(/, (\d+) mana/), adet = ad.match(/, (\d+) tane$/);
  return { ad: ad.replace(/, \d+ mana/, '').replace(/, \d+ tane$/, ''), mana: mana ? mana[1] : null, adet: adet ? +adet[1] : 1, tur, metin, pasif: /^Oynanmaz/.test(o.e) };
}
// VoiceOver "4 / 30" yazısını "4 eğik çizgi 30" diye okuyor
export const egiksiz = (t) => t.replace(/(\d+) \/ \d+ puan/g, '$1 puan').replace(/(\d+) \/ (\d+)/g, '$1, hedef $2');
export function derli(g, oyun) {
  if (oyun === 'emlak') { // tahta ekranda kalır; tapular ve duraklar alttaki iki düğmede. Borç ödenirken tapular ekranda durur, yapı bozmak için oradan seçilir
    const k = [['Tapuların', 'benim'], ['Duraklar', 'yol']].map(([e, no]) => ({ e, bolgeler: g.bolgeler.filter((b) => b.no === no).map((b) => ({ ...b, kapali: false })) })).filter((x) => x.bolgeler.length);
    return k.length ? { ...g, kutular: k, bolgeler: g.bolgeler.filter((b) => b.no !== 'benim' && b.no !== 'yol') } : g;
  }
  const K = KUTU[oyun]; if (K && g) g = JSON.parse(egiksiz(JSON.stringify(g)));
  const elin = K && g && g.bolgeler.find((b) => b.no === 'el'); if (!elin) return g;
  const al = (no) => g.bolgeler.find((b) => b.no === no), guc = al('guc');
  const kutular = K.map(([e, l]) => ({ e, bolgeler: l.map(al).filter(Boolean).map((b, i, a) => (['gemiler', 'arac', 'ben', 'kr'].includes(b.no) || a.length === 1 ? { ...b, kapali: false } : b)) })).filter((k) => k.bolgeler.length);
  const giden = new Set(['guc', ...K.flatMap(([, l]) => l)]);
  return {
    ...g, kutular,
    // Kara Delik'in yeri dış kattayken gerekmez; durum satırının rotorunda ve Harita'da okunur
    durum: oyun === 'olayufku' ? g.durum.replace(/(^Dış kat .*)\. Kara Delik iç kat \d+$/, '$1') : g.durum,
    bolgeler: g.bolgeler.filter((b) => !giden.has(b.no)).map((b) => (b === elin ? { ...b, kartlar: true, adsiz: true, ogeler: [...b.ogeler, ...(guc ? guc.ogeler : [])] } : b)),
  };
}
