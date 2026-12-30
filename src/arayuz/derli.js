// Çok bilgili oyunlar (Olay Ufku, Kaos Düellosu, Son Viraj, Demir Taht, Emlak Turu) tek ekrana sığsın: ekranda yalnız çizim ve elin kalır, öteki listeler alttaki düğmelerin
// panellerine gider (`kutular`). Yalnız uygulamadadır; sunucunun yolladığı görünüm değişmez. Kartlar ikişerli kutu olarak çizilir (`kartlar`).
const KUTU = {
  olayufku: [['Gemin', ['gemi', 'bolge']], ['Harita', ['on', 'gemiler', 'kat0', 'kat1']]],
  kaos: [['Masadakiler', ['rb', 'kb', 'tz', 'kr']]],
  demirtaht: [['Krallığın', ['kral']], ['Harita', ['on', 'krallar', 'harita']]],
  bogaz: [['Hareket', ['hareket']], ['Silahlar', ['silah']], ['Gemin', ['gemi']], ['Harita', ['on', 'gemiler', 'harita']]],
  sizma: [['Hareket', ['hareket']], ['İnşa', ['insa']], ['Eylemler', ['eylem']], ['Harita', ['durum', 'odalar', 'hat']]],
  kiyi: [['Köyüm', ['bina', 'ozel']], ['Ordum', ['ordu', 'gemi']], ['Keşif', ['vahsi0', 'vahsi1', 'vahsi2', 'vahsi3', 'vahsi4', 'vahsi5', 'canta']], ['Zanaat', ['zanaat']], ['Adalar', ['gelen', 'adalar', 'deniz']]],
  halka: [['Kuleler', ['kule']], ['Şövalyeler', ['sov']], ['Baş Büyücü', ['buyu']], ['Ordu', ['ordu']], ['Canavarlar', ['dev']], ['Liderin', ['lider']], ['Planın', ['plan']], ['Harita', ['bos', 'h0', 'h1', 'h2']]],
  duduk: [['Takımın', ['takim']], ['Yönetim', ['yonet']], ['Rakibin', ['rakip']], ['Maç', ['mac']]],
  sonviraj: [['Aracın', ['ben']], ['Araçlar', ['arac']]],
};
const TUR = /^(Saldırı|Savunma|Kuşatma|Efsane|İmza|Hız|Engel|Destek|Drone|Hareket|Taktik|Birim|Tuzak|Keşif|Prototip|Kontrol|Zırha karşı|Hıza karşı|Zehre karşı|Şifaya karşı|Komboya karşı|Yaklaşma|Kimya|Sabotaj|Saha birimi|Kaynak|İnşa|Yeraltı|Hava|Koruma|Anlık)(, |\. )/;
// Kartın çizimi için parçaları; ekran okuyucu yine satırın kendi adını okur
export function kartParca(o) {
  let ad = String(o.e).replace(/^Oynanmaz, /, ''), metin = o.deger || '', tur = '', m = ad.match(TUR); if (m) { tur = m[1]; ad = ad.slice(m[0].length); } else if ((m = metin.match(TUR))) { tur = m[1]; metin = metin.slice(m[0].length); }
  const mana = ad.match(/, (\d+) (?:mana|altın|komuta)/) || (/, ücretsiz/.test(ad) && [0, '0']), adet = ad.match(/, (\d+) tane$/);
  return { ad: ad.replace(/, (\d+ (mana|altın|komuta)|ücretsiz)/, '').replace(/, \d+ tane$/, ''), mana: mana ? mana[1] : null, adet: adet ? +adet[1] : 1, tur, metin, pasif: /^Oynanmaz/.test(o.e) };
}
// VoiceOver "4 / 30" yazısını "4 eğik çizgi 30" diye okuyor
export const egiksiz = (t) => t.replace(/(\d+) \/ \d+ puan/g, '$1 puan').replace(/(\d+) \/ (\d+)/g, '$1, hedef $2');
export function derli(g, oyun) {
  if (oyun === 'emlak') { // tahta ekranda kalır; tapular ve duraklar alttaki iki düğmede. Borç ödenirken tapular ekranda durur, yapı bozmak için oradan seçilir
    const k = [['Tapuların', 'benim'], ['Duraklar', 'yol']].map(([e, no]) => ({ e, bolgeler: g.bolgeler.filter((b) => b.no === no).map((b) => ({ ...b, kapali: false })) })).filter((x) => x.bolgeler.length);
    return k.length ? { ...g, kutular: k, bolgeler: g.bolgeler.filter((b) => b.no !== 'benim' && b.no !== 'yol') } : g;
  }
  if (g && g.yuzbir) { // 101: açılan perler çoğalınca ıstakayı aşağı iter, tek düğmenin panelinde durur
    const p = g.bolgeler.filter((b) => b.no === 'perler');
    return { ...g, kutular: [{ e: 'Açılan perler', bolgeler: p.length ? p : [{ ad: 'Açılan perler', tur: 'liste', adsiz: true, ogeler: [{ id: 0, e: 'Henüz elini açan yok' }] }] }], bolgeler: g.bolgeler.filter((b) => b.no !== 'perler').map((b) => (b.masa ? { ...b, kucuk: true } : b)) };
  }
  const K = KUTU[oyun]; if (K && g) g = JSON.parse(egiksiz(JSON.stringify(g)));
  const elin = K && g && g.bolgeler.find((b) => b.no === 'el'); if (!elin && oyun === 'demirtaht') { // soru sorulurken de Harita düğmesi yerinde kalır, seçenekler çizimden önce gelir
    const l = ['on', 'krallar', 'harita'].map((no) => g.bolgeler.find((b) => b.no === no)).filter(Boolean), s = g.bolgeler.filter((b) => b.el); if (!l.length) return g;
    return { ...g, kutular: [{ e: 'Harita', bolgeler: l.map((b) => (b.no === 'harita' ? b : { ...b, kapali: false })) }], bolgeler: [...s.map((b) => ({ ...b, adsiz: true })), ...g.bolgeler.filter((b) => b.tur === 'krallik').map((b) => ({ ...b, ust: s.flatMap((x) => x.ogeler.map((o) => (o.deger || '').length)) }))] };
  }
  if (!elin && (oyun === 'bogaz' || oyun === 'sizma' || oyun === 'kiyi' || oyun === 'halka')) { // seçim ekranında (S.O.S., görev) dört düğme yerinde kalır, seçenekler çizimden önce gelir
    const kutular = K.map(([e, l]) => ({ e, bolgeler: l.map((no) => g.bolgeler.find((b) => b.no === no)).filter(Boolean).map((b) => (b.no === 'harita' ? b : { ...b, kapali: false })) })).filter((k) => k.bolgeler.length), s = g.bolgeler.filter((b) => b.no === 'soru'); if (!kutular.length) return g;
    return { ...g, kutular, bolgeler: [...s.map((b) => ({ ...b, adsiz: true })), ...g.bolgeler.filter((b) => b.tur === oyun).map((b) => ({ ...b, ust: s.flatMap((x) => x.ogeler.map((o) => (o.deger || '').length)) }))] };
  }
  if (!elin) return g;
  const al = (no) => g.bolgeler.find((b) => b.no === no), guc = al('guc');
  const kutular = K.map(([e, l]) => ({ e, bolgeler: l.map(al).filter(Boolean).map((b, i, a) => (['durum', 'odalar', 'gemiler', 'on', 'arac', 'ben', 'kr', 'krallar'].includes(b.no) || a.length === 1 ? { ...b, kapali: false } : b)) })).filter((k) => k.bolgeler.length);
  const giden = new Set(['guc', ...K.flatMap(([, l]) => l)]);
  return {
    ...g, kutular,
    // Kara Delik'in yeri dış kattayken gerekmez; durum satırının rotorunda ve Harita'da okunur
    durum: oyun === 'olayufku' ? g.durum.replace(/(^Dış kat .*)\. Kara Delik iç kat \d+$/, '$1') : g.durum,
    bolgeler: g.bolgeler.filter((b) => !giden.has(b.no)).map((b) => (b === elin ? { ...b, kartlar: true, adsiz: true, ogeler: [...b.ogeler, ...(guc ? guc.ogeler : [])] } : b)),
  };
}
