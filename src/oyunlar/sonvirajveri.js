// Son Viraj'ın verisi: kartlar, sınıflar, ortamlar, görevler, parçalar. Kaynak: Murat'ın şartnamesi (belgeler/SON-VIRAJ.md). Kurallar sonviraj.js'te.
// Kart: [ad, tür, nadirlik, etki]. Tür: S saldırı, D savunma, H hız ve taktik; sınıf kartlarında başta sınıf kimliği.
// Nadirlik: Y yaygın (3 kopya), O orta (2), N nadir (1), E efsanevi (1). Sınıf kartları yalnız o sınıfın destesinde, ikişer kopya
export const KART = {
  A1: ['Yola Çivi Dök', 'S', 'Y', 'Seçtiğin rakip bir tur durur'],
  A2: ['Ters Şerit', 'S', 'O', 'Seçtiğin rakip bir tur ters gider'],
  A3: ['Çamur Sıçrat', 'S', 'Y', 'Seçtiğin rakip iki tur yavaşlar'],
  A4: ['Radar İhbarı', 'S', 'O', 'En öndeki rakip bir tur durur ve rastgele bir kart atar'],
  A5: ['Şok Dalgası', 'S', 'N', '3 mil içindeki bütün rakipler 3 mil geri gider ve bir tur yavaşlar'],
  A6: ['Motor Hararet', 'S', 'O', 'Seçtiğin rakip sonraki turunda hız kartı oynayamaz'],
  A7: ['Yakıt Hortumla', 'S', 'O', '5 mil içindeki bir rakip 3 mil geri, sen 3 mil ileri gidersin'],
  A8: ['Buz Tuzağı', 'S', 'O', 'Seçtiğin rakip bir tur yavaşlar, Buzlu Dağ\'daysa ters de gider'],
  A9: ['Ağır Yük', 'S', 'Y', 'Seçtiğin rakip sonraki turunda Tam Gaz seçemez'],
  A10: ['Lastik Patlat', 'S', 'N', 'Seçtiğin rakip bir tur durur ve bir tur yavaşlar'],
  A11: ['Kör Far', 'S', 'O', 'Seçtiğin rakip rastgele bir kart atar'],
  A12: ['Zincirleme Kaza', 'S', 'E', '6 mil içindeki bütün rakipler bir tur durur'],
  A13: ['Gecikmeli Tuzak', 'S', 'O', 'Seçtiğin rakip iki tur sonra 3 mil geri gider ve durur'],
  A14: ['Yan Rüzgâr', 'S', 'Y', 'Önündeki en yakın rakibin hızı bir tur 2 azalır'],
  A15: ['Karton Kutu Yağmuru', 'S', 'N', 'Seçtiğin rakip sonraki turunun sonunda kart çekemez'],
  A16: ['Yakıt Sızıntısı', 'S', 'O', 'Seçtiğin rakip iki tur Tam Gaz seçemez'],
  D1: ['Çelik Kalkan', 'D', 'Y', 'Bir kalkan kazanırsın'],
  D2: ['Çift Kat Zırh', 'D', 'N', 'İki kalkan kazanırsın'],
  D3: ['Sigorta Poliçesi', 'D', 'O', 'İki tur ortam cezalarından ve ters gitmekten korunursun'],
  D4: ['Ayna Yansıtma', 'D', 'O', 'Sana gelen ilk saldırı saldırana döner'],
  D5: ['Acil Çekici', 'D', 'Y', 'Durma, yavaşlama ve ters gitme silinir'],
  D6: ['Tampon Güvencesi', 'D', 'O', 'Sonraki yakınlık çarpışmasını kazanır, 3 mil alırsın'],
  D7: ['Yedek Lastik', 'D', 'Y', 'Yavaşlama silinir, 2 mil ilerlersin'],
  D8: ['Takım Siperi', 'D', 'O', 'Arkadaşının kötü durumları silinir, bir kalkan alır. Tek başına: bir kalkan ve 2 mil'],
  D9: ['Güvenli Çekim', 'D', 'O', 'Sıran gelene dek saldırı almazsın, iki kart çekersin. Bu tur saldıramazsın'],
  D10: ['Panik Freni', 'D', 'O', 'Ters gitme silinir, 4 mil ilerlersin'],
  D11: ['Yedek Yakıt', 'D', 'Y', 'Saldırı kilidi ve yavaşlama silinir, 3 mil ilerlersin'],
  D12: ['Gizli Kalkan', 'D', 'N', 'İki tur boyunca tur başında kalkanın yenilenir'],
  D13: ['Kurtarma Vinci', 'D', 'O', 'Ters gitme yediğin an seni bir kez düzeltir'],
  D14: ['Ortam Adaptörü', 'D', 'O', 'Üç tur ortam cezalarından korunursun, bir kart çekersin'],
  H1: ['Nitro Patlaması', 'H', 'Y', '7 mil ilerlersin'],
  H2: ['Hafif Gaz', 'H', 'Y', '4 mil ilerlersin, bir kart çekersin'],
  H3: ['Süper Şarj', 'H', 'N', 'İki tur boyunca hareketine 5 mil eklenir'],
  H4: ['Kopyala ve Geç', 'H', 'O', 'Önündeki en yakın aracın hızı ve son hareketi kadar ilerlersin'],
  H5: ['Şans Zarını Zorla', 'H', 'O', 'Zar: 1 ve 2 boş, 3 ve 4 altı mil, 5 ve 6 on iki mil'],
  H6: ['Yanından Sıyrıl', 'H', 'O', '2 mil içinde rakip varsa 8 mil, yoksa 3 mil ilerlersin'],
  H7: ['Yer Değiştir', 'H', 'E', '8 mil içindeki kalkansız bir araçla yer değiştirirsin, son düzlüktekiyle olmaz'],
  H8: ['Ortamı Değiştir', 'H', 'N', 'Bir tur boyunca bütün pist seçtiğin ortam olur'],
  H9: ['Konvoy İtişi', 'H', 'O', 'Arkadaşın 6 mil ilerler. Tek başına: sen 5 mil ilerlersin'],
  H10: ['Çift Hamle', 'H', 'E', 'Bu tur dört karta kadar oynarsın'],
  H11: ['El Yenile', 'H', 'Y', 'Elindeki bütün kartlar değişir, 2 mil ilerlersin'],
  H12: ['Kör Atış', 'H', 'O', 'Desteden bir kart çekilir ve hemen oynanır, oynanamazsa 3 mil'],
  H13: ['Ortamdan Güç Al', 'H', 'O', 'Şehirde 2, otoyolda 4, buzda 6, ormanda 8, çölde 10 mil ilerlersin'],
  H14: ['Son Nefes', 'H', 'N', 'Liderin 15 mil gerisindeysen 12 mil, değilsen 4 mil ilerlersin'],
};
export const SINIF_KART = {
  mekanik: { M1: ['Acil Onarım', 'D', 'Bütün kötü durumlar silinir, 3 mil ilerlersin'], M2: ['Sabotaj Anahtarı', 'S', 'Seçtiğin rakip bir tur durur ve bir tur yavaşlar'], M3: ['Kriko ve Parça', 'H', 'Takılı bir parçan başka parçayla değişir, 3 mil. Yuvaların boşsa parça takılır'], M4: ['Motor Freni Kilidi', 'S', 'Seçtiğin rakibin hızlanması silinir, sonraki tur hızı 2 azalır'] },
  kacakci: { K1: ['Sahte Plaka', 'D', 'Gelen ilk saldırı saldırana döner, 3 mil ilerlersin'], K2: ['Kaçak Kestirme', 'H', 'Bir tur ortamdan korunursun, 8 mil ilerlersin'], K3: ['Sis Bombası', 'D', 'Sıran gelene dek seçilerek yapılan saldırılar seni bulamaz, 3 mil. Bu tur saldıramazsın'], K4: ['Sınır Kapısı', 'H', 'Sonraki ortamın başına geçersin, en çok 10 mil. Son düzlükte 5 mil'] },
  driftci: { F1: ['Keskin Viraj', 'S', '3 mil içindeki rakipler bir tur yavaşlar, sen 5 mil ilerlersin'], F2: ['Geri Vites Drift', 'H', 'Ters gitme silinir, 4 mil ilerlersin, bu tur hareketine 4 mil eklenir'], F3: ['El Freni Dönüşü', 'H', '4 mil önündeki rakibin önüne geçer, 4 mil daha alırsın, o yavaşlar'], F4: ['Lastik Yakma', 'H', '2 mil içindeki en yakın rakiple hemen yakınlık olayı, zarına 2 eklenir'] },
  hurdaci: { R1: ['Hurda Barikat', 'S', 'İki kalkan kazanırsın, en öndeki rakip bir tur durur'], R2: ['Parça Sök', 'S', 'Seçtiğin rakibin kalkanları silinir, 6 mil ilerlersin'], R3: ['Mıknatıs Kancası', 'S', 'Seçtiğin rakipten rastgele bir kart alırsın'], R4: ['Geri Dönüşüm', 'H', 'En çok üç kart atarsın, her biri için 2 mil ve yeni bir kart'] },
  kaptan: { P1: ['Konvoy Çekimi', 'D', 'Arkadaşını yanına çeker ya da ona yaklaşırsın, bir kalkan. Tek başına: 5 mil ve bir kalkan'], P2: ['Ortak Kalkan', 'D', 'Sen ve arkadaşın birer kalkan ve 3 mil. Tek başına: iki kalkan ve 3 mil'], P3: ['Konvoy Öncüsü', 'D', 'Arkadaşının iki tur hareketine 4 mil eklenir. Tek başına: senin'], P4: ['Telsiz Uyarısı', 'D', 'Takımın saldırı kilidi ve yavaşlaması silinir, bir kart çekersin'] },
  kumarbaz: { B1: ['Çift ya da Hiç', 'H', 'Zar: 4 ve üstü 14 mil, değilse sonraki turun ters gider'], B2: ['Kader Çarkı', 'H', 'Herkes iki rastgele kartını yanındakine verir'], B3: ['Bahis Masası', 'S', 'Seçtiğin rakiple zar atarsınız: kazanan 8 mil ileri, kaybeden 3 mil geri'], B4: ['Hileli Zar', 'H', 'Bu turki ilk zarın 5 sayılır, 2 mil ilerlersin'] },
  polis: { L1: ['Polis Helikopteri', 'D', 'Kendinin ya da arkadaşının durması ve yavaşlaması silinir, 6 mil. Ya da lider yavaşlar ve kart atar'], L2: ['Çekici ve Barikat', 'D', 'Kötü durumların silinir, bir kalkan. 4 mil içindeki bir rakip 2 mil geri gider ve durur'], L3: ['Hız Cezası Makbuzu', 'S', 'Son turunda 8 milden çok giden rakip durur ve kart atar'], L4: ['Yol Çevirmesi', 'H', 'Sonraki ortam sınırına gizli barikat: ilk geçen rakip durur'] },
  kamyoncu: { G1: ['Koruyucu Dorse', 'D', 'İki kalkan, bu tur hareketine 3 mil eklenir'], G2: ['Yolu Kapat', 'S', 'Arkandaki 5 mil içindeki rakipler bir tur yavaşlar, sen 3 mil ilerlersin'], G3: ['Ağır Konvoy', 'H', 'Bu tur Güvenli Sürüş iki kat gider ve bir kalkan verir'], G4: ['Korna Şoku', 'S', '5 mil içindeki rakiplerin aynası ve hızlanması silinir, 2 mil geri giderler'] },
};
export const SINIF_KARTI = {}; // kart → sınıf
for (const s in SINIF_KART) for (const c in SINIF_KART[s]) { const [ad, tur, etki] = SINIF_KART[s][c]; KART[c] = [ad, tur, 'X', etki]; SINIF_KARTI[c] = s; }
export const KOPYA = { Y: 3, O: 2, N: 1, E: 1, X: 2 };
export const TUR = { S: 'Saldırı', D: 'Savunma', H: 'Hız' };

export const SINIF = {
  mekanik: ['Mekanik', ['Durma cezan tur başında silinir', 'Yavaşlaman da bir tur kısalır', 'Her tur başında bir kötü durum silinir ve 1 mil alırsın']],
  kacakci: ['Kaçakçı', ['Kötü ortam olaylarından yüzde 50 kaçarsın', 'Kaçma şansı yüzde 75, Güvenli Sürüş 1 mil fazla', 'Ortam cezası almazsın, saldırı yediğin turdan sonra 3 mil alırsın']],
  driftci: ['Driftçi', ['Buzda ve çamurda yavaşlamaz, 1 mil fazla gidersin', 'Buzda ve çamurda 2 mil fazla, başarılı Tam Gaz 1 mil fazla', 'Tam Gaz 5 ve 6 gelirse 4 mil ve bir kart daha']],
  hurdaci: ['Hurdacı', ['Turda ilk saldırı ya da savunman bir kart çektirir', 'Parça bulma şansın iki katı', 'Takılı her parça tur başında 1 mil verir']],
  kaptan: ['Kaptan', ['Arkadaşın 4 mil içindeyse tur başında ikiniz 2 mil. Tek başına: yüzde 25 kalkan', 'Menzil 8 mil. Tek başına: yüzde 40 kalkan', 'Mesafe aranmaz, üç turda bir kalkan. Tek başına: iki turda bir kalkan']],
  kumarbaz: ['Kumarbaz', ['Maçta üç kez zarını yeniden atabilirsin', 'İki hak daha, 5 ve 6 atınca 2 mil', 'İki hak daha, Tam Gaz 1 ve 2 ceza vermez']],
  polis: ['Polis', ['Şehirde kötü olay almazsın. 2 mil içinde Tam Gaz ya da saldırı yapan yüzde 40 yavaşlar', 'Menzil 3 mil, şans yüzde 60', 'Şans yüzde 75, yakaladığın her rakip sana 2 mil verir']],
  kamyoncu: ['Kamyoncu', ['Çarpışmada ceza almaz, rakibi 2 mil itersin', 'İtişin 3 mil, çarpışmadan bir kalkan alırsın', '3 mil içindekilerin hızlanması silinir, itişin 4 mil']],
};
export const ORTAM = [['Şehir İçi', 'Vites hareketi en çok 10 mil, savunma kartı daha sık gelir'], ['Otoyol', 'Hız kartları 2 mil fazla verir, yakınlık olayı iki kat sık'], ['Buzlu Dağ', 'Tam Gaz\'da 1 ve 2 sonraki turu ters çevirir, 5 ve 6 altı mil fazla verir'], ['Çamurlu Orman', 'Hız 1 azalır, nadir kart daha sık gelir'], ['Çöl', 'Tur başında dörtte bir kum fırtınası yavaşlatır, başarılı saldırı ve savunma 3 mil verir']];
export const ORTAM_KISA = ['sehir', 'otoyol', 'buz', 'orman', 'col'];
export const HAVA = { acik: ['Açık hava', 'Özel kural yok'], yagis: ['Sağanak yağış', 'Yavaşlayan daha az gider, Tam Gaz ancak 4 ve üstünde tutar'], sis: ['Gece sisi', 'Rakiplerin kart sayısı gizli, yakınlık olayı daha sık ve sonunda birer kart çekilir'] };
// Parça: [ad, yuva, etki]
export const PARCA = {
  m1: ['Çift Turbolu V6', 'motor', 'Hızın kalıcı 1 artar'], m2: ['Sessiz Egzoz', 'motor', 'Polis radarına ve Hız Radarı\'na yakalanmazsın'], m3: ['Soğutma Sistemi', 'motor', 'Motor Hararet ve Aşırı Sıcak işlemez'], m4: ['Hızlı Ateşleme', 'motor', 'Tam Gaz bir düşük zarda da tutar'], m5: ['Kriyojenik Motor', 'motor', 'Hızlanman bir tur uzun sürer'],
  l1: ['Çivili Kış Lastiği', 'lastik', 'Buzda ters gitmezsin, buz ödülünü 4\'te de alırsın'], l2: ['Paletli Çamur Lastiği', 'lastik', 'Ormanda yavaşlamazsın, bataklık işlemez'], l3: ['Patlamaz Lastik', 'lastik', 'Yola Çivi Dök ve Lastik Patlat yalnız yavaşlatır'], l4: ['Geniş Taban', 'lastik', 'Yakınlık zarlarına 2 eklenir'], l5: ['Yumuşak Yarış Hamuru', 'lastik', 'Şehirde ve otoyolda Güvenli Sürüş 2 mil fazla'],
};
// Görev: [ad, koşul, hedef, ödül metni, sınıf?]
export const GOREV = {
  g1: ['Temiz Sürüş', 'Üst üste üç tur ceza almadan ilerle', 3, '6 mil ve bir kalkan'], g2: ['Saldırgan Ruh', 'Üç saldırı tuttur', 3, '5 mil ve nadir bir kart'], g3: ['Demir Duvar', 'İki saldırıyı engelle ya da yansıt', 2, '6 mil ve bir parça'], g4: ['Buz Kıran', 'Buzlu Dağ\'ı hiç ters gitmeden geç', 1, '7 mil'],
  g5: ['Yakın Temas', 'Üç yakınlık olayı yaşa', 3, '5 mil ve bir kalkan'], g6: ['Risk Sever', 'Üç kez Tam Gaz tuttur', 3, '6 mil ve bir hız kartı'], g7: ['Garantici', 'Üst üste dört kez Güvenli Sürüş seç', 4, 'bir parça ve iki kart'], g8: ['Çöl Fatihi', 'Çöle en az iki kalkan ya da güvenceyle gir', 1, '6 mil'],
  s1: ['Kusursuz Tamir', 'Üç kötü durum sil', 3, 'bir motor parçası ve 5 mil', 'mekanik'], s2: ['Radardan Kaçış', 'İki kötü ortam olayından kaç', 2, '7 mil ve Kaçak Kestirme kartı', 'kacakci'], s3: ['Kaygan Usta', 'Buzda ve ormanda dört tur geçir', 4, 'bir lastik parçası ve 5 mil', 'driftci'], s4: ['Geri Dönüşüm Ustası', 'Yeteneğinle dört kart çek', 4, '6 mil ve bir parça', 'hurdaci'],
  s5: ['Sadık Konvoy', 'Arkadaşına iki destek kartı oyna. Tek başına: üç kalkan aç', 2, '6 mil, arkadaşına da', 'kaptan'], s6: ['Şans Tanrısı', 'Yeniden attığın iki zar 5 ya da 6 gelsin', 2, '8 mil ve bir yeniden atma hakkı', 'kumarbaz'], s7: ['Asayiş Sağlandı', 'Rakipleri üç kez yavaşlat ya da durdur', 3, '7 mil ve bir kalkan', 'polis'], s8: ['Yolun Hakimi', 'Çarpışmada rakipleri iki kez it', 2, 'bir motor parçası ve 5 mil', 'kamyoncu'],
};
