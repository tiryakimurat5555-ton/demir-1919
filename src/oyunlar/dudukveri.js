// Son Düdük'ün verileri: hamleler, karşılık yüzdeleri, dizilişler, tarzlar, formalar ve spiker sözleri. Şartname belgeler/SON-DUDUK*.md
export const YON = ['Sola', 'Sağa'], KOSE = ['Sol köşeye', 'Sağ köşeye'];
// [ad, forma sözü, iki renk]
export const RENK = [
  ['Kırmızı', 'Kırmızı formalı ekip', '#D7263D', '#D7263D'], ['Lacivert', 'Lacivert formalı ekip', '#22378C', '#22378C'], ['Yeşil', 'Yeşil formalı ekip', '#2E8B57', '#2E8B57'], ['Siyah', 'Siyah formalı ekip', '#26262B', '#26262B'],
  ['Beyaz', 'Beyaz formalı ekip', '#F7F4EC', '#F7F4EC'], ['Sarı', 'Sarı formalı ekip', '#FFC928', '#FFC928'], ['Bordo', 'Bordo formalı ekip', '#7A1F35', '#7A1F35'], ['Turuncu', 'Turuncu formalı ekip', '#F07A1F', '#F07A1F'],
  ['Sarı lacivert', 'Sarı lacivertli ekip', '#FFC928', '#22378C'], ['Siyah beyaz', 'Siyah beyazlı ekip', '#26262B', '#F7F4EC'], ['Sarı kırmızı', 'Sarı kırmızılı ekip', '#FFC928', '#D7263D'], ['Bordo mavi', 'Bordo mavili ekip', '#7A1F35', '#4FA3DD'], ['Yeşil beyaz', 'Yeşil beyazlı ekip', '#2E8B57', '#F7F4EC'],
];
export const DIZ = [
  ['4-4-2', 'Dengeli. Kafa vuruşu ve duvar pası güçlü, orta sahada 3-5-2 karşısında ezilir'],
  ['4-3-3', 'Kanat atağı ve ortalar güçlü, orta saha savunması zayıf'],
  ['3-5-2', 'Orta sahada pas ve pres güçlü, kanat savunması 4-3-3 karşısında açık'],
  ['5-3-2', 'Savunma ve ofsayt tuzağı güçlü, hücum zayıf, 4-2-3-1 karşısında zorlanır'],
  ['4-2-3-1', 'Ara pası, duvar pası ve uzaktan şut güçlü, pres çok yorar'],
];
export const TARZ = [
  ['Kanat Fırtınası', 'Kanada açma ve ortalar güçlü'], ['Demir Savunma', 'Alan kapatma, blok ve ofsayt tuzağı güçlü'], ['Pas Makinesi', 'Kısa pas ve ara pasında top kaybı azalır'], ['Duran Top Ustası', 'Korner, frikik ve uzun taç güçlü'],
  ['Yüksek Pres Ekibi', 'Pres güçlü, kondisyon daha hızlı düşer'], ['Uzaktan Şutörler', 'Trivela ve uzaktan şut güçlü'], ['Kontra Şimşeği', 'Topu kaptıktan sonraki ilk hamle güçlü'], ['Sert ve İnatçı', 'İkili mücadele güçlü, kondisyon yavaş düşer'],
];
export const HAT = ['Savunma', 'Orta saha', 'Hücum'];
// Top sendeyken bölgenin adı ve rakipteyken senin gözünden adı: [hat][koridor]
export const BIZDE = [['sol bekte', 'stoperde', 'sağ bekte'], ['sol kanatta', 'orta sahada', 'sağ kanatta'], ['sol çaprazda', 'ceza sahası önünde', 'sağ çaprazda']];
export const ONDA = [['sol çaprazında', 'kendi sahasında', 'sağ çaprazında'], ['sol kanadında', 'orta sahada', 'sağ kanadında'], ['sol bekinin yanında', 'ceza sahanın önünde', 'sağ bekinin yanında']];
// Açık oyun dışındaki pozisyonlar: [top sendeyken, rakipteyken]
export const POZ = {
  hava: ['Orta geliyor, vuruşunu seç', 'Rakibin ortası geliyor'], yay: ['Şut açın var', 'Rakibin şut açısı var'], bire: ['Kaleciyle karşı karşıyasın', 'Rakibin kalecinle karşı karşıya'],
  frikik: ['Frikik senin', 'Rakip frikik kullanıyor'], korner: ['Korner senin', 'Rakip korner kullanıyor'], penalti: ['Penaltı senin', 'Rakip penaltı kullanıyor'], karambol: ['Ceza sahasında karambol, top önünde', 'Kalende karambol var'],
  degaj: ['Kale vuruşu senin', 'Rakip kale vuruşu kullanıyor'], tac: ['Taç senin', 'Rakip taç kullanıyor'],
};
// Hamlelerin adı ve kartında yazan söz
export const HAMLE = {
  kisa: ['Kısa Pas', 'Bir hat ilerler, preste kesilir'], duvar: ['Duvar Pası', 'Presi ve ofsayt tuzağını deler, alan kapatmada kesilir'], kanat: ['Kanada Aç', 'Çapraza taşır, kanat kilidinde kesilir'], ara: ['Ara Pası', 'Ceza sahasına indirir, ofsayta düşebilir'],
  calim: ['Çalım', 'Geçerse şutun güçlenir, kayarak müdahale durdurur'], uzak: ['Uzaktan Şut', 'Doğrudan kaleye, alan kapatma keser'],
  bek: ['Bek Bindirmesi', 'Orta saha kanadına çıkar, prese yakalanmaz'], uzun: ['Uzun Top', 'Presi atlayıp hücuma gider'], don: ['Kaleciye Dön', 'Dinlendirir, preste hata çıkabilir'],
  orta: ['Havadan Orta', 'Kafa, vole ve rövaşata açar'], geri: ['Geriye Çıkar', 'Yayın önündeki arkadaşına şut açar'], ice: ['İçe Kat Et', 'Merkeze girer, trivela güçlenir'],
  kafa: ['Kafa Vuruşu', 'İsabeti yüksek'], vole: ['Gelişine Vole', 'Çok sert, kaleciden sekebilir'], rov: ['Rövaşata', 'İsabeti düşük, tutarsa kurtarmak çok zor'],
  trivela: ['Trivela', 'Dış ayakla, doğru köşeye uzanan kaleciyi de aşabilir'], sert: ['Sert Şut', 'Güçlü, kaleciden sekebilir'], plase: ['Plase', 'İsabeti yüksek, çıkan kaleci kapatır'],
  yerden: ['Yerden Sert Şut', 'Köşeye, çıkan kaleci kapatır'], asir: ['Aşırtma', 'Çıkan kaleciyi aşar, yerinde kalan tutar'], topuk: ['Topuk Pası', 'Boş arkadaşına, pas açısı kapalıysa kesilir'], birak: ['Kendini Bırak', 'Hakem kanarsa penaltı, kanmazsa sarı kart'],
  ust: ['Baraj Üstünden Falso', 'Yere yatan oyuncuya takılmaz, zıplayan baraj keser'], alt: ['Baraj Altından Yerden', 'Zıplayan barajın altından geçer'], yan: ['Baraj Yanından Sert', 'Her baraja karşı dengeli'], pasli: ['Paslı Organizasyon', 'Barajı boşa çıkarır, atak sürer'],
  on: ['Ön Direğe Kes', 'Ön direkte kafa'], arka: ['Arka Direğe Aç', 'Arka direkte vole'], nokta: ['Penaltı Noktasına', 'Kaleciye yakın, sert'], kisak: ['Kısa Kullan', 'Atak çaprazdan sürer'],
  solust: ['Sol Üst', 'Kurtarması zor, dışarı gidebilir'], solalt: ['Sol Alt', 'Güvenli'], sagust: ['Sağ Üst', 'Kurtarması zor, dışarı gidebilir'], sagalt: ['Sağ Alt', 'Güvenli'], ortaya: ['Ortaya Sert', 'Kaleci ortada kalırsa çıkarır'], panenka: ['Panenka', 'Kaleci köşeye yatarsa gol, ortada kalırsa tutar'],
  tamam: ['Tamamla', 'Yakından dokunuş'], kvole: ['Vole', 'Üstüne yatılan topu kaçırmaz'],
  dkisa: ['Kısa Pasla Çık', 'Güvenli, preste tehlikeli'], duzun: ['Uzun Degaj', 'Orta sahada hava topu olur'], dhizli: ['Hızlı Başlat', 'Rakip yerleşmeden çıkar'],
  tkisa: ['Kısa Taç', 'Top sende kalır'], tuzun: ['Uzun Taç', 'Ceza sahasına hava topu atar'], thizli: ['Hızlı Taç', 'Rakip yerleşmeden bir hat ilerler'],
  // savunma
  pres: ['Yüksek Pres', 'Kısa pası boğar, ara pası ve duvar pası geçer'], kilit: ['Kanadı Kapat', 'Kanat oyununu keser'], tuzak: ['Ofsayt Tuzağı', 'Ara pasını ofsayta düşürür, çalım ve duvar pası arkana sarkar'], ayakta: ['Ayakta Müdahale', 'Dengeli, faul riski az'], kayar: ['Kayarak Müdahale', 'Çalımı ve şutu keser, faul ve kart riski var'], alan: ['Alan Kapat', 'Uzaktan şutu ve duvar pasını keser'],
  blok: ['Şuta Blok', 'Sert ve plase vuruşu zayıflatır'], hmark: ['Hava Markajı', 'Kafa, vole ve rövaşatayı bozar'], aci: ['Pas Açısını Kapat', 'Topuk pasını keser, aşırtmaya açık'], sonadam: ['Son Adam Müdahalesi', 'Topu keser ya da penaltı yaptırır'],
  zipla: ['Barajı Zıplat', 'Üstten geleni keser, alttan geleni kaçırır'], yatan: ['Barajın Altına Yat', 'Yerden geleni keser'], hafif: ['İki Kişilik Baraj', 'Az keser, kapılan top kontra olur'],
  onk: ['Ön Direği Kapat', 'Ön direğe geleni keser'], arkak: ['Arka Direği Kapat', 'Arka direğe geleni keser'], yumruk: ['Kaleci Yumruklasın', 'Penaltı noktasına geleni keser'], alans: ['Alan Savunması', 'Her kornere karşı dengeli'],
  soly: ['Sola Yat', 'Sol köşeyi tutar'], sagy: ['Sağa Yat', 'Sağ köşeyi tutar'], kal: ['Ortada Kal', 'Ortayı ve panenkayı tutar'], uzaklas: ['Uzaklaştır', 'Voleyi keser'], ustune: ['Üstüne Yat', 'Yakın dokunuşu keser'],
};
export const KALECI = ['Sol köşeye uzansın', 'Sağ köşeye uzansın', 'Çıksın, açıyı kapatsın', 'Ortada kalsın'];

// Hücum hamlesinin savunmaya karşı başarı yüzdesi: pres, kilit, tuzak, ayakta, kayar, alan
export const SAV = ['pres', 'kilit', 'tuzak', 'ayakta', 'kayar', 'alan'];
export const BAZ = {
  kisa: [35, 80, 85, 65, 70, 75], duvar: [80, 70, 82, 55, 60, 35], kanat: [75, 35, 80, 68, 65, 75], ara: [78, 68, 25, 60, 55, 50], calim: [65, 60, 80, 55, 35, 65],
  bek: [75, 40, 72, 66, 64, 68], uzun: [62, 48, 40, 42, 48, 38], don: [82, 95, 95, 95, 95, 95], orta: [78, 42, 76, 74, 74, 62], geri: [78, 46, 78, 74, 72, 58], ice: [74, 58, 78, 56, 50, 76],
};
export const FAUL = { kisa: 20, duvar: 25, kanat: 20, ara: 25, calim: 40, uzak: 15, bek: 20, uzun: 8, don: 4, orta: 18, geri: 20, ice: 32 };
export const YORAN = new Set(['pres', 'calim', 'duvar', 'bek', 'kayar']), DINLEN = new Set(['don']);
// Vuruşların isabeti ve kalecinin kurtarma yüzdeleri: [doğru köşe, yanlış köşe, çıkan, ortada kalan]
export const SUT = {
  kafa: [75, 72, 18, 40, 14], vole: [58, 56, 12, 30, 10], rov: [42, 40, 4, 12, 6], trivela: [60, 58, 22, 26, 20], sert: [68, 64, 16, 48, 16], plase: [78, 72, 18, 68, 14], yerden: [74, 72, 18, 68, 14], asir: [72, 55, 55, 15, 85],
};
// Frikik (zıplayan, yatan, hafif baraj) barajı geçme; korner (ön, arka, yumruk, alan) topa vurma; karambol (uzaklaştır, üstüne yat) yüzdeleri
export const FRIKIK = { ust: [30, 60, 62], alt: [90, 10, 60], yan: [48, 46, 46], pasli: [76, 70, 60] };
export const KORNER = { on: [24, 60, 46, 48], arka: [60, 24, 50, 48], nokta: [55, 55, 22, 46], kisak: [78, 78, 82, 62] };
export const KARAMBOL = { tamam: [50, 26], kvole: [26, 52] };
// Penaltı: [dışarı gitme, sola yatan, sağa yatan, ortada kalan kalecinin kurtarması]
export const PENALTI = { solust: [17, 42, 2, 6], solalt: [6, 70, 2, 10], sagust: [17, 2, 42, 6], sagalt: [6, 2, 70, 10], ortaya: [5, 8, 8, 82], panenka: [4, 3, 3, 96] };
export const DEGAJ = { dkisa: [45, 88, 92], duzun: [58, 52, 50], dhizli: [70, 50, 54] }, TAC = { tkisa: [66, 84, 92], tuzun: [62, 50, 48], thizli: [76, 52, 62] };

// Spiker: [işi yapanın duyduğu, rakibinin duyduğu, izleyenin duyduğu (oyuncunun adından sonra), ses]
export const SOZ = {
  // açık oyun, top sahibi başarılı
  kisa: ['Kısa paslarla rahat çıktın, bir hat ileridesin', 'Rakip kısa paslarla bir hat ilerledi', 'kısa paslarla bir hat ilerledi', 'xh00'],
  duvar: ['Harika duvar pası, savunmayı geçtin', 'Rakip duvar pasıyla savunmanı geçti', 'duvar pasıyla savunmayı geçti', 'xh01'],
  duvarpres: ['Duvar pasıyla presi kırdın, ceza sahası önündesin', 'Rakip duvar pasıyla presini kırdı', 'duvar pasıyla presi kırdı', 'xh01'],
  kanat: ['Top hızla kanada açıldı, orta yolun açık', 'Rakip topu kanada açtı', 'topu kanada açtı', 'xh02'],
  ara: ['Müthiş ara pası savunmayı yardı, ceza sahasındasın', 'Rakibin ara pası savunmanı yardı', 'ara pasıyla savunmayı yardı', 'xh03'],
  tuzakdel: ['Ofsayt tuzağı tutmadı, kaleciyle baş başasın', 'Ofsayt tuzağın tutmadı, rakip kalecinle baş başa', 'ofsayt tuzağını deldi, kaleciyle baş başa kaldı', 'xh12'],
  calim: ['Şık çalımla rakibini geçtin, şutun güçlendi', 'Rakip çalımla seni geçti', 'şık bir çalımla rakibini geçti', 'xh04'],
  bek: ['Bekin bindirdi, kanattan orta sahaya çıktın', 'Rakibin beki kanattan çıktı', 'bekiyle kanattan çıktı', 'xh06'],
  bekpres: ['Bekin presin arkasındaki boşluğu buldu, çaprazdasın', 'Presin arkada boşluk bıraktı, rakip çaprazda', 'presin arkasındaki boşluğu buldu', 'xh06'],
  uzun: ['Uzun top forvete indi, baskıyı aştın', 'Rakibin uzun topu forvetine indi', 'uzun topla baskıyı aştı', 'xh07'],
  don: ['Kaleciye dönüp tempoyu düşürdün, takımın nefes aldı', 'Rakip kaleciye dönüp tempoyu düşürdü', 'kaleciye dönüp tempoyu düşürdü', 'xh08'],
  orta: ['Orta ceza sahasına geldi, hava topu senin', 'Rakip ceza sahana orta yaptı', 'ceza sahasına orta yaptı', 'xh09'],
  geri: ['Yerden geriye harika pas, yayın önü bomboş', 'Rakip topu geriye çıkardı, yayın önü boş', 'topu yayın önüne çıkardı', 'xh10'],
  ice: ['İçe kat ettin, trivela açısı yakalandı', 'Rakip içe kat etti', 'içe kat etti', 'xh11'],
  denge: ['Pas trafiği sürüyor, açık arıyorsun', 'Rakip açık arıyor, top onda', 'açık arıyor, topu bırakmadı', 'xh13'],
  // savunma başarılı
  pres: ['Yüksek pres sonuç verdi, topu kaptın', 'Yüksek pres pasını kesti, top rakipte', 'yüksek presle topu kaptı', 'xs00'],
  kilit: ['Kanat koridorunu kilitledin, topu kazandın', 'Rakip kanadı kapattı, topu kaybettin', 'kanadı kapatıp topu kazandı', 'xs01'],
  ofsayt: ['Savunma çizgin kusursuz çıktı. Ofsayt', 'Yan hakem bayrağını kaldırdı. Ofsayt', 'rakibini ofsayta düşürdü', 'xd02'],
  ayakta: ['Temiz omuz müdahalesiyle topu kazandın', 'Rakip omuz omuza mücadelede topu aldı', 'omuz müdahalesiyle topu kazandı', 'xs02'],
  kayar: ['Zamanlaması kusursuz kayış, topu söktün', 'Rakip kayarak topu temiz söktü', 'kayarak topu temiz söktü', 'xs03'],
  alan: ['Alanı kapattın, pas ayağına geldi', 'Savunma alanı kapattı, pasın kesildi', 'alanı kapatıp pası kesti', 'xs04'],
  tuzak: ['Savunma çizgin yerindeydi, topu kazandın', 'Savunma çizgisi yerindeydi, topu kaybettin', 'savunma çizgisiyle topu kazandı', 'xs05'],
  stoper: ['Stoperin uzun topu kafayla karşıladı', 'Rakip stoper uzun topunu kafayla karşıladı', 'uzun topu kafayla karşıladı', 'xs06'],
  ortakes: ['Savunman ortayı uzaklaştırdı, top sende', 'Ortan savunmada kaldı', 'ortayı uzaklaştırdı', 'xs07'],
  havada: ['Hava topu orta sahada kaldı, top sende', 'Hava topu orta sahada kaldı, top rakipte', 'orta sahadaki hava topunu kazandı', 'xh14'],
  tacoldu: ['İkili mücadelede top taca çıktı, taç senin', 'İkili mücadelede top taca çıktı, taç rakibin', 'taç kazandı', 'xs08'],
  kanatkorner: ['Rakip kanatta topu kornere attı', 'Kanatta topu kornere attın', 'kanattan korner kazandı', 'xs09'],
  geripas: ['Presin kaleciyi zora soktu, korner senin', 'Sert pres kalecini zora soktu, top kornere gitti', 'presle kaleciyi zora soktu, korner kazandı', 'xs10'],
  kalehata: ['Rakip kaleci hata yaptı, top ceza sahası önünde sende', 'Kalecin pres altında hata yaptı, top rakipte', 'kaleciye hata yaptırdı', 'xs11'],
  // faul, kart, sakatlık
  faul: ['Faul kazandın, top sende', 'Geç kaldın, faul yaptın', 'faul kazandı', 'xd01'],
  frikik: ['Tehlikeli yerde faul, frikik senin', 'Geç kaldın, tehlikeli yerde faul yaptın', 'tehlikeli yerde frikik kazandı', 'xd01'],
  penalti: ['Hakem noktayı gösterdi. Penaltı senin', 'Hakem noktayı gösterdi. Penaltı rakibin', 'penaltı kazandı', 'xd03'],
  sari: ['Sarı kart gördün', 'Rakip sarı kart gördü', 'sarı kart gördü', 'xd04'],
  ikinci: ['Aynı hatta ikinci sarı, kırmızı kart gördün', 'Rakip ikinci sarıdan kırmızı kart gördü', 'ikinci sarıdan kırmızı kart gördü', 'xd05'],
  kirmizi: ['Kırmızı kart gördün, o hattın zayıfladı', 'Rakip kırmızı kart gördü, o hattı zayıfladı', 'kırmızı kart gördü', 'xd05'],
  kaleciatildi: ['Kalecin atıldı, yedek kaleci girdi', 'Rakip kaleci atıldı, yedeği girdi', 'kalecisini kırmızı kartla kaybetti', 'xd06'],
  kalesaha: ['Kalecin atıldı, kaleye saha oyuncusu geçti', 'Rakip kaleci atıldı, kaleye saha oyuncusu geçti', 'kaleye saha oyuncusunu geçirdi', 'xd06'],
  sakat: ['Oyuncun sakatlandı, yerine yedeği girdi', 'Rakibin sakatlanan oyuncusunun yerine yedeği girdi', 'sakatlanan oyuncusunu değiştirdi', 'xd07'],
  sakatyok: ['Oyuncun sakatlandı, değişiklik hakkın yok, o hattın zayıfladı', 'Rakibin oyuncusu sakatlandı, değişiklik hakkı yok', 'sakatlık yüzünden zayıfladı', 'xd07'],
  hukmen: ['Beşinci kırmızı kartı gördün, hükmen 3-0 yenildin', 'Rakip beşinci kırmızı kartı gördü, maç hükmen 3-0 senin', 'beşinci kırmızı kartla hükmen yenildi', 'xd08'],
  // şutlar
  gkafa: ['Güçlü kafa köşeden ağlara gitti. Gol!', 'Rakibin kafası köşeden ağlara gitti. Gol yedin', 'kafayla golü attı', 'xv00'],
  gvole: ['Gelişine vole ağları havalandırdı. Gol!', 'Rakibin volesi ağlarında. Gol yedin', 'voleyle golü attı', 'xv01'],
  grov: ['Sırtı dönük muhteşem rövaşata. Gol!', 'Rakipten muhteşem rövaşata. Gol yedin', 'rövaşatayla golü attı', 'xv02'],
  gtrivela: ['Dış ayakla trivela, top ters köşeye kıvrıldı. Gol!', 'Rakibin trivelası ters köşeye kıvrıldı. Gol yedin', 'trivelayla golü attı', 'xv03'],
  gsert: ['Füze gibi şut ağlara gömüldü. Gol!', 'Rakibin füzesi ağlarına gömüldü. Gol yedin', 'sert şutla golü attı', 'xv04'],
  gplase: ['Köşeye bıraktın, kaleci uzanamadı. Gol!', 'Rakip köşeye bıraktı, kalecin uzanamadı. Gol yedin', 'plaseyle golü attı', 'xv05'],
  gyerden: ['Yerden sert şut köşeden girdi. Gol!', 'Rakibin yerden şutu köşeden girdi. Gol yedin', 'yerden şutla golü attı', 'xv06'],
  gasir: ['Kalecinin üstünden ince aşırtma. Gol!', 'Rakip kalecinin üstünden aşırttı. Gol yedin', 'aşırtmayla golü attı', 'xv07'],
  gtopuk: ['Topuk pası kaleciyi ters köşeye yatırdı, arkadaşın boş kaleye attı. Gol!', 'Rakibin topuk pası savunmanı dağıttı. Gol yedin', 'topuk pasından golü attı', 'xv08'],
  guzak: ['Otuz metreden doksana. Gol!', 'Rakip otuz metreden doksana taktı. Gol yedin', 'otuz metreden golü attı', 'xv09'],
  gfrikik: ['Frikik barajı geçti, top ağlarda. Gol!', 'Rakibin frikiği barajını geçti. Gol yedin', 'frikikten golü attı', 'xv10'],
  galt: ['Yerden şut zıplayan barajın altından geçti. Gol!', 'Rakip zıplayan barajının altından geçirdi. Gol yedin', 'barajın altından golü attı', 'xv11'],
  gkorner: ['Kornerde yükselip ağları buldun. Gol!', 'Rakip kornerden vurdu. Gol yedin', 'kornerden golü attı', 'xv12'],
  gpen: ['Kaleci bir köşeye, top öbür köşeye. Gol!', 'Rakip penaltıyı gole çevirdi', 'penaltıyı gole çevirdi', 'xv13'],
  gorta: ['Ortaya sert vurdun, kaleci köşeye yatmıştı. Gol!', 'Rakip penaltıyı ortaya vurdu. Gol yedin', 'penaltıyı ortaya vurup golü attı', 'xv13'],
  gpanenka: ['Kaleci köşeye uçtu, ortadan yumuşacık panenka. Gol!', 'Rakip panenka attı, kalecin köşeye uçmuştu. Gol yedin', 'panenkayla golü attı', 'xv14'],
  gkarambol: ['Karambolde topu içeri ittin. Gol!', 'Rakip karambolde topu içeri itti. Gol yedin', 'karambolden golü attı', 'xv15'],
  gbos: ['Kaleci ilerideydi, uzaktan boş kaleye yuvarladın. Gol!', 'Kalecin ilerideydi, rakip boş kaleye attı. Gol yedin', 'boş kaleye golü attı', 'xv16'],
  gkendi: ['Rakip ters dokundu, top kendi kalesine girdi. Gol!', 'Savunman ters dokundu, kendi kalene gol', 'rakibinin ters dokunuşuyla golü kazandı', 'xv17'],
  kurtar: ['Kalecin topu iki hamlede kontrol etti', 'Kaleci şutunu tuttu', 'kalecisiyle topu kurtardı', 'xk00'],
  kurtarkorner: ['Kaleci şutunu parmaklarının ucuyla kornere çeldi', 'Kalecin topu parmaklarının ucuyla kornere çeldi', 'şutundan korner kazandı', 'xk01'],
  asirtut: ['Kalecin yerinde kaldı, aşırtmayı rahatça tuttu', 'Kaleci yerinde kaldı, aşırtmanı rahatça tuttu', 'kalecisiyle aşırtmayı tuttu', 'xk02'],
  cikkapat: ['Kalecin çıkıp açıyı kapattı, top göğsünde', 'Kaleci çıkıp açıyı kapattı', 'kalecisiyle açıyı kapattı', 'xk03'],
  sekti: ['Islak top kaleciden sekti, karambol', 'Islak top kalecinden sekti, karambol', 'şutunda top kaleciden sekti', 'xk04'],
  aut: ['Vuruşun auta gitti', 'Rakibin vuruşu auta gitti', 'topu auta attı', 'xk05'],
  rovaut: ['Rövaşata denemesi üstten auta çıktı', 'Rakibin rövaşatası üstten auta çıktı', 'rövaşatayı üstten auta attı', 'xk05'],
  ruzgar: ['Rüzgara takılan trivela auta çıktı', 'Rakibin trivelası rüzgara takıldı', 'trivelayı rüzgara kaptırdı', 'xk06'],
  direk: ['Top direkten döndü, ceza sahasında karambol', 'Rakibin şutu direğinden döndü, karambol', 'direğe nişanladı', 'xk07'],
  blok: ['Şutu gövdenle kestin, top sende', 'Şutun savunmaya çarptı, top rakipte', 'şutu gövdesiyle kesti', 'xk08'],
  blokkorner: ['Şutun savunmadan sekip kornere çıktı', 'Şut savunmandan sekip kornere çıktı', 'şutundan korner kazandı', 'xk09'],
  markaj: ['Hava markajın vuruşu bozdu, top sende', 'Markaj altında vuruşun auta gitti', 'hava markajıyla vuruşu bozdu', 'xk10'],
  acikes: ['Pas açısını kapattın, topuk pası sende kaldı', 'Pas açın kapalıydı, topuk pasın kesildi', 'topuk pasını kesti', 'xk11'],
  sonkes: ['Son adam müdahalesi tuttu, topu kestin', 'Son adam yetişti, topu kesti', 'son anda topu kesti', 'xk12'],
  cizgi: ['Stoperin topu çizgiden çıkardı, korner', 'Stoper topu çizgiden çıkardı, korner senin', 'topu çizgiden çıkardı', 'xk13'],
  // duran toplar
  baraj: ['Vuruş barajına çarptı, top sende', 'Vuruşun baraja çarptı', 'barajıyla vuruşu kesti', 'xk14'],
  barajkorner: ['Vuruşun barajdan sekip kornere çıktı', 'Vuruş barajından sekip kornere çıktı', 'frikikten korner kazandı', 'xk14'],
  barajkontra: ['İki kişilik baraj topu kaptı, kontraya çıktın', 'Baraj topu kaptı, rakip kontraya çıktı', 'barajdan kontraya çıktı', 'xk15'],
  pasli: ['Paslı frikik barajı boşa çıkardı, şut açın var', 'Rakip frikiği pasla kullandı, barajın boşa çıktı', 'frikiği pasla kullandı', 'xh15'],
  paslikes: ['Paslı frikiği okudun, topu kestin', 'Paslı frikiğin kesildi', 'paslı frikiği kesti', 'xs04'],
  kornerkes: ['Savunman kornerde topu uzaklaştırdı', 'Kornerin savunmadan döndü', 'kornerde topu uzaklaştırdı', 'xk16'],
  yumruk: ['Kalecin çıkıp topu yumrukladı', 'Kaleci çıkıp kornerini yumrukladı', 'kalecisiyle korneri yumrukladı', 'xk17'],
  kisak: ['Korneri kısa kullandın, top çaprazda sende', 'Rakip korneri kısa kullandı', 'korneri kısa kullandı', 'xh16'],
  penkurtar: ['Kalecin penaltıyı kurtardı', 'Kaleci penaltını kurtardı', 'kalecisiyle penaltıyı kurtardı', 'xk18'],
  penaut: ['Penaltın dışarı gitti', 'Rakibin penaltısı dışarı gitti', 'penaltıyı dışarı attı', 'xk19'],
  panenkatut: ['Kalecin yerinden kıpırdamadı, panenkayı kucağında tuttu', 'Kaleci yerinden kıpırdamadı, panenkanı tuttu', 'kalecisiyle panenkayı tuttu', 'xk20'],
  uzaklas: ['Karambolde topu uzaklaştırdın', 'Rakip karambolde topu uzaklaştırdı', 'karambolde topu uzaklaştırdı', 'xs12'],
  ustune: ['Kalecin topun üstüne yattı', 'Kaleci topun üstüne yattı', 'kalecisiyle topun üstüne yattı', 'xk21'],
  dkisa: ['Kalecin kısa pasla çıktı, top orta sahada sende', 'Rakip kaleci kısa pasla çıktı', 'kaleden kısa pasla çıktı', 'xh17'],
  dkisakes: ['Presin kale önünde topu kaptı', 'Kısa çıkarken topu kale önünde kaptırdın', 'kale önünde topu kaptı', 'xs00'],
  duzun: ['Uzun degajda hava topunu kazandın', 'Rakip uzun degajda hava topunu kazandı', 'uzun degajda hava topunu kazandı', 'xh18'],
  duzunkes: ['Uzun degajda hava topunu aldın', 'Uzun degajda hava topunu rakip aldı', 'uzun degajda hava topunu aldı', 'xh18'],
  dhizli: ['Hızlı başladın, rakip yerleşemeden çıktın', 'Rakip hızlı başladı, savunman yerleşemedi', 'hızlı başlayıp çıktı', 'xh19'],
  tkisa: ['Kısa taç, top sende', 'Rakip tacı kısa kullandı', 'tacı kısa kullandı', 'xh20'],
  tuzun: ['Uzun taç ceza sahasına düştü', 'Rakibin uzun tacı ceza sahana düştü', 'tacı ceza sahasına attı', 'xh21'],
  thizli: ['Hızlı taç, rakip eksik yakalandı', 'Rakip hızlı taç attı, eksik yakalandın', 'hızlı taçla ilerledi', 'xh22'],
  tackes: ['Taçta topu kaptın', 'Tacında topu rakip kaptı', 'taçta topu kaptı', 'xs13'],
  // garip olaylar
  aldatti: ['Kendini bıraktın, hakem kandı', 'Rakip kendini bıraktı, hakem kandı', 'kendini bıraktı, hakem kandı', 'xd03'],
  yakalandi: ['Hakem aldatmayı gördü, top rakipte', 'Rakip kendini bıraktı, hakem kanmadı, top sende', 'kendini bıraktı, hakem kanmadı', 'xt03'],
  zaman: ['Köşe bayrağında üç dakika erittin', 'Rakip köşe bayrağında zaman geçirdi', 'köşe bayrağında zaman geçirdi', 'xt04'],
  itirazlehte: ['Kaptanın hakemi etkiledi, sonraki sınır kararı sana yakın', 'Rakip kaptan hakeme baskı yaptı', 'hakeme baskı yaptı', 'xt05'],
  itirazkart: ['Kaptanın itirazdan kart gördü', 'Rakip kaptan itirazdan kart gördü', 'itirazdan kart gördü', 'xt05'],
  el: ['Şutun savunmanın eline çarptı', 'Şut savunmanın eline çarptı', 'topu savunmanın eline çarptırdı', 'xt06'],
  vargecerli: ['VAR incelemesi bitti, gol geçerli', 'VAR incelemesi bitti, gol geçerli', 'VAR incelemesinden golle çıktı', 'xd09'],
  variptal: ['VAR incelemesi bitti, golün iptal', 'VAR incelemesi bitti, rakibin golü iptal', 'golünü VAR incelemesinde kaybetti', 'xd10'],
  varofsayt: ['VAR incelemesi bitti, ofsayt yok, kaleciyle baş başasın', 'VAR incelemesi bitti, ofsayt yok, rakip kalecinle baş başa', 'VAR incelemesiyle ofsayttan kurtuldu', 'xd09'],
  varpenyok: ['VAR incelemesi bitti, penaltı iptal, top sende', 'VAR incelemesi bitti, penaltın iptal, top rakipte', 'VAR incelemesiyle penaltıdan kurtuldu', 'xd10'],
  ileri: ['Kalecin kornere çıktı, kalen boş', 'Rakip kaleci kornere çıktı, kalesi boş', 'kalecisini kornere çıkardı', 'xt07'],
  itis: ['Tribün takımını itiyor', 'Tribün rakibini itiyor', 'tribünün desteğini aldı', 'xt08'],
  // yönetim
  degis: ['Taze oyuncu girdi, kondisyonun yükseldi', 'Rakip oyuncu değiştirdi', 'oyuncu değiştirdi', 'xd11'],
  dizdeg: ['Dizilişini değiştirdin', 'Rakip dizilişini değiştirdi', 'dizilişini değiştirdi', 'xd12'],
  yorgun: ['Takımın yoruldu, isabetin düşüyor', null, null, 'xt09'],
  tukendi: ['Takımın tükendi, isabetin çok düştü', null, null, 'xt09'],
};
