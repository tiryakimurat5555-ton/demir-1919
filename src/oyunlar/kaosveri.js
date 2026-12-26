// Kaos Düellosu verileri: Murat'ın şartnamesi (belgeler/KAOS-DUELLOSU.md). 20 karakter, her birinin 20 kartı.
// Kart satırı: Ad|mana|tür|etki. Etki sözcükleri kaos.js'te işler, açıklama metni de aynı sözcüklerden üretilir (`anlat`), ayrı metin yazılmaz.
// Etki: harf + sayı (h3: 3 hasar), h2x3: 3 kez 2, h5?can15:7: koşul tutarsa 7, [birim]k1: koşul tutarsa. Birim: can;tb=tur başı;kk=kendi kartında;rk=rakip kartında;by=kendi büyüsünde;k2=ikinci kartta;ol=ölünce. Tuzak: tetik>etki
export const TUR = { S: 'Saldırı', D: 'Savunma', T: 'Taktik', B: 'Birim', U: 'Tuzak', C: 'Kontrol', AZ: 'Zırha karşı', AH: 'Hıza karşı', AP: 'Zehre karşı', AS: 'Şifaya karşı', AK: 'Komboya karşı' };
// [ad, güçlü olduğu aile, zayıf olduğu aile, açıklama]
export const AILE = [
  ['Hızlı', 4, 1, 'Ucuz saldırılarla erken bastırır'],
  ['Zırhlı', 0, 2, 'Zırh ve dikenle dayanır, rakibi tüketir'],
  ['Zehirli', 1, 3, 'Zehir ve gerçek hasarla zırhı yok sayar'],
  ['Şifacı', 2, 4, 'Kötü durumları temizler, can yeniler'],
  ['Kombo', 3, 0, 'Oyunu yavaşlatır, tek turda ağır vurur'],
];
const H = (ad, tip, guc, kartlar) => ({ ad, tip, guc, kartlar: kartlar.trim().split('\n').map((x) => x.trim().split('|')) });
export const KAHRAMAN = [
  H('Gölge Suikastçısı', 'Savaşçı', 'h2?kart1:3', `Hızlı Çizik|1|S|h3
    Çift Hançer|2|S|h2x2
    Gölge Adımı|1|D|d1 c1
    Zayıf Nokta|2|AZ|[zirh]h4 [zirh]zk3
    Kanlı Kesik|2|S|h3 k1
    Sırtından Vur|3|S|h5?can15:7
    Bıçak Yağmuru|3|S|h4 a2
    Gölge Klonu|2|B|2;tb=h2
    Sis Perdesi|1|U|S>yarim h2
    Kombo Kıvılcımı|0|T|co1 m1
    Büyü Kesici|2|AK|h3 v1
    Adrenalin|1|T|bo2 c1
    Zehirli Uç|2|S|h2 p2
    Seri Saldırı|4|S|*seri
    Kalkan Delici|3|AZ|H3
    Çevik Kaçış|2|D|d1 i2
    Hedef İşareti|1|T|is3
    Suikastçı İzi|3|B|3;kk=h1
    Ölümcül Darbe|5|S|h9?zirhsiz:11
    Son Gölge|4|S|h6 d1`),
  H('Alev Elementali', 'Element', 'h1 y2', `Kıvılcım|1|S|h2 y1
    Alev Dalgası|2|S|h3 y2
    Kor Patlaması|3|S|*kor
    Ateş Ruhu|2|B|3;tb=y1
    Yakıcı Öfke|1|T|f2 m2
    Kül Bariyeri|2|D|z4 kb2
    Cehennem Çemberi|4|S|h6 a3
    Şifa Yakıcı|2|AS|h3 sy1
    Alev Tuzağı|2|U|B>ub3 y2
    Hızlı Alev|0|S|h1 y1
    Magma Mızrağı|3|S|h5?yaniyor:7
    Kömürleştir|3|AZ|zk4 y2
    Ateş Fırtınası|5|S|h8 y3
    Sıcaklık Artışı|2|T|c2 f2
    Lav Totemi|3|B|4;tb=h2
    Kıvılcım Yağmuru|2|S|*yagmur
    Küllerden Doğ|3|D|i4 z2
    Yakıt Dök|1|T|y2
    Patlayıcı Çekirdek|4|S|h6 [oldurdu]m2
    Süpernova|6|S|h11 y2 f2`),
  H('Kurt Savaşçısı', 'Savaşçı', '*kurt', `Kurt Isırığı|1|S|h3
    Alfa Kurdu|3|B|4;tb=h3
    Sürü Saldırısı|2|S|*suru
    Vahşi Uluma|1|T|bs2 bc1
    Kürk Zırhı|2|D|z4 c1
    Avcı Kapanı|2|U|M4>h3 k2
    Çifte Pençe|2|S|h4 [birim]k1
    Hızlı İz Sürme|1|T|cb1
    Parçalayıcı Atılış|3|S|h5 [oldurdu]z3
    Yaban Domuzu|2|B|3;tb=h2,z1
    Büyü Kokusu|2|AK|pb2
    Kan Kokusu|1|S|h2?kaniyor:4
    Zırh Kemir|3|AZ|zy1 h3
    Sürü Desteği|2|D|i3?birim:5
    Vahşi Pusuda|3|S|h5 c1
    Kıyamet Kurdu|5|B|6;tb=h4
    Kısasa Kısas|2|D|tg3 z2
    Hızlı Takip|0|T|m1
    Sürünün Gazabı|4|S|h7?birim2:9
    Son Av|5|S|h8 k2`),
  H('Fırtına Elementali', 'Element', 'h2?zirhsiz:3', `Rüzgâr Oku|1|S|h3
    Seri Atış|2|S|h1x3 c1
    Yıldırım Oku|3|S|h5 ss1
    Rüzgâr Kalkanı|2|D|d1 z2
    Şahin Gözcüsü|2|B|2;tb=h2
    Delici Ok|3|AZ|H4
    Yaylım Ateşi|4|S|h4 a4
    Fırtına Tuzağı|2|U|G>h4
    Hızlı Sadak|1|T|c2 at1
    Şok Oku|2|AK|h3 sr1
    Çift Ok|2|S|h4
    Elektrik Totemi|3|B|4;rk=h1
    Zehirli Ok|2|S|h2 p2
    Geri Çekilme|1|D|z3 c1
    Keskin Nişan|4|S|h7 c1
    Fırtına Çağırma|3|T|sb2
    Kasırga|3|C|ug1 h2
    Hedef Kilit|1|T|ds1 h2
    Gök Gürültüsü|5|S|h8 v1
    Son Ok|6|S|h10 v1`),
  H('Demir Şövalye', 'Savaşçı', 'z4', `Çelik Kalkan|1|D|z4
    Kalkan Vuruşu|2|S|*kalkan
    Demir Duvar|3|D|z8
    Kule Muhafızı|3|B|6;tb=z2
    Dikenli Zırh|2|D|tu2 z3
    Ağır Çekiç|3|S|h5 sr1
    Hız Kesen|2|AH|pk2
    Kale Kapısı|2|U|S>z5
    Zırh Tamiri|1|D|z3 c1
    Ezici Kalkan|4|S|*ezici
    Taş Golem|4|B|7;tb=h3
    Savunma Duruşu|2|D|z4 i2
    Zehir Filtresi|2|AP|pe2 z2
    Şok Dalgası|3|S|h3 a3
    Çift Zırhlama|3|T|*ciftzirh
    Demir Zincir|2|C|us1 h2
    Dayanıklı Gövde|2|D|i4 z2
    Ağır Darbe|5|S|h8 z4
    Kırılmaz Kale|5|D|z12
    Son Savunma|6|S|h7 z7`),
  H('Dikenli Savaşçı', 'Savaşçı', 'z2 tg2', `Diken Kabuğu|1|D|z3 t1
    Diken Fırlat|2|S|h3 t2
    Demir Çalı|3|B|5;tb=t1,h2
    Geri Tepme|2|U|V1>h4
    Zırhlı Hücum|3|S|h4 z4
    Kanayan Diken|2|S|h2 k2
    Hızlı Kırıcı|2|AH|a2 z2
    Kök Salma|3|D|i5 z3
    Çelik Gül|1|T|*gul c1
    Ağır Mızrak|4|S|h6?diken:8
    Diken Duvarı|4|D|z7 t3
    Toksin Temizliği|2|AP|ty1 tk1 pe2
    Zırhlı Yaban|3|B|5;tb=z2
    Karşı Darbe|2|S|*karsi
    Ezici Zırh|3|S|h5
    Kalkan Yenile|1|D|z3
    Diken Yağmuru|5|S|h7 a4
    Büyü Kalkanı|2|AK|d1 z2
    Şövalye Yemini|4|D|z6 c1
    Dikenli Kıyamet|6|S|h9 t4 z5`),
  H('Buz Elementali', 'Element', 'z2 v1', `Buz Zırhı|1|D|z4
    Donduran Dokunuş|2|S|h2 sr1
    Buzul Kalesi|3|B|6;tb=z3
    Soğuk Zincir|2|AH|v2
    Buz Mızrağı|3|S|h5?sersem:8
    Don Tuzağı|2|U|K2>h4 v2
    Buz Kalkanı|2|D|z5 c1
    Ayaz Patlaması|4|S|h5 a3 ss1
    Derin Dondurucu|3|C|uy4
    Kar Fırtınası|4|D|z6 h3
    Soğuk Şifa|2|D|i4 z2
    Buz Totemi|2|B|4;tb=h1,z1
    Zehir Dondur|2|AP|py1 z2
    Kristal Parçası|1|S|h3
    Kışın Hükmü|5|S|h7 v2
    Buzdan Duvar|4|D|z10
    Çatlatan Soğuk|3|S|H4
    Donmuş Kalp|1|T|c2 z2
    Buzul Çarpışması|5|S|*buzul sr1
    Ebedi Kış|6|S|h8 z8 v2`),
  H('Titan', 'Robot', '*robot', `Çelik Plaka|1|D|z4
    Lazer Kaynağı|2|D|i3 z3
    Savunma Tareti|3|B|5;tb=h2,z1
    Mıknatıs Kalkanı|2|AH|z5 zh1
    Hidrolik Yumruk|3|S|h6
    Elektro Şok|2|S|h3 ss1
    Otomatik Tamir|2|U|C15>z6 i3
    Metal Fırtınası|4|S|*metal h4
    Aşırı Şarj|2|T|c1 bc2
    Kısa Devre|3|AK|e1 h2
    Ağır Top|4|S|h7
    Zırhlı Drone|2|B|4;tb=z2
    Zehir Tahliyesi|2|AP|pe2 ye2 z2
    Perçin Atışı|1|S|h3
    Dev Kalkan|4|D|z9
    Kıvılcım Topu|3|S|h4 y2
    Çelik Ezici|5|S|h9
    Yedek Parça|1|T|c2
    Kale Protokolü|5|D|z8 i4
    Kıyamet Makinesi|6|S|h10 z6`),
  H('Venom Biyonik', 'Biyonik', 'p2', `Zehir Damlası|1|S|p2
    Asit Şişesi|2|AZ|zk6 p2
    Zehir Patlaması|3|S|*zehirpat
    Veba Sıçanı|2|B|3;tb=p1
    Zehirli Sis|3|S|p3 A2
    Toksik Kalkan|2|D|z3 to2
    Kimyasal Tuzak|2|U|I>p3
    Kan Zehri|2|S|k2 p1
    Şifa Çürütme|2|AS|sc1 p1
    Çifte Doz|3|T|p2 c1
    Yılan Isırığı|1|S|H2
    Asit Yağmuru|4|S|H3 p3
    Zehir Totemi|3|B|4;kk=p1
    Panik İksiri|1|D|i3 c1
    Korozyon|3|AZ|*korozyon
    Ölümcül İksir|4|S|H5 p2
    Hız Kesen Zehir|2|AH|p2 v1
    Simyacı Çantası|1|T|c2
    Veba Salgını|5|S|p5 uo99
    Son Toksin|6|S|H8 p4`),
  H('Nekromanser', 'Nekrotik', '*kaldir', `İskelet Çağır|1|B|2;tb=h2
    Veba Zombisi|2|B|3;tb=H1;ol=p2
    İskelet Sürüsü|3|B|*iskelet
    Mezarlıktan Dirilt|2|T|dr1
    Ceset Patlaması|2|S|ff1 H5
    Kemik Zırhı|2|D|z4?birim:6
    Ruh Hasadı|2|U|O>i3 c1
    Kemik Golemi|4|B|6;tb=H2,z1
    Zırh Çürümesi|2|AZ|zk5 p2
    Ölüm Çağrısı|1|T|cu1
    Kanlı Kurban|1|T|ff1 m2 c2
    Lanetli Ruh|3|B|4;tb=H2
    Şifa Laneti|2|AS|sl1
    Mezar Yağması|2|T|*yagma
    Kemik Mızrağı|3|S|H4?birim:6
    Ölümsüz Ordu|4|T|bc2 bk1
    Susturan Çığlık|2|AK|ss1 H2
    Ölüm Dokunuşu|3|S|uy99 *isk1
    Karanlık Diriliş|5|T|dr2 z3
    Lich'in Hükmü|6|S|H8 p3 *zombi`),
  H('Asit Robotu', 'Robot', '*asit', `Asit Püskürt|1|AZ|zk4 H1
    Pas Bombası|2|AZ|zs1 p2
    Kimyasal Püskürtücü|3|B|5;tb=H2
    Erime Tuzağı|2|U|Z>*erime
    Yanıcı Gaz|2|S|y2 p2
    Zırh Eritme|3|S|H4 k1
    Koruyucu Cam|2|D|z5
    Büyü Çözer|2|AK|ts1 h2
    Asit Havuzu|4|S|H5 a4
    Toksik Duman|1|T|p1 c1
    Hurda Asit|2|S|H3
    Asit Drone|2|B|3;tb=zk2,h1
    Nötrleştirici|1|D|i3 ty1
    Şifa Sabotajı|3|AS|H4 sz2
    Basınçlı Tank|3|S|h5 p2
    Karışım Hazırla|2|T|c2 m1
    Çift Reaksiyon|4|S|*reaksiyon
    Ağır Asit|5|S|H7 p3
    Tamir Kalkanı|3|D|i4 z4
    Asit Tufanı|6|S|H10 zs1`),
  H('Siber Parazit', 'Biyonik', 'k2 H1', `Kan İğnesi|1|S|h2 k2
    Gölge Zehir|2|S|p3
    Karanlık Totem|3|B|4;rk=h1
    Kan Tuzağı|2|U|K2>h5
    Zırh Delen|2|AZ|H3 zk3
    Gece Örtüsü|2|D|d1 c1
    Yavaşlatan Lanet|2|AH|v1 p2
    Ruh Çal|3|S|H4 i3
    Şifa Zehirle|2|AS|p2?dinc:4
    Karanlık Patlama|4|S|h7
    Gölge Yarasa|2|B|3;tb=H1,i1
    Kanlı Ayin|1|T|f2 c2
    Çifte Kanama|2|S|k3 h2
    Karanlık Kalkan|2|D|z4 h2
    Veba Dalgası|4|S|H3 A3 p2
    Güç Emici|3|C|us1 h4
    Gizli Hançer|0|S|H2
    Yıkım Büyüsü|5|S|h9 k2
    Ebedi Gece|4|D|i5 d1
    Kara Delik Büyüsü|6|S|H10 p3`),
  H('Işık Rahibi', 'Büyücü', 'i3 pe1 ye1 ke1', `Işık Dokunuşu|1|D|i4
    Arınma|1|AP|T1 i2
    Kutsal Işın|2|S|h4?temiz:6
    Şifa Meleği|3|B|5;tb=i2
    Işık Kalkanı|2|D|i4 z3
    Koruma Tuzağı|2|U|V5>yarim i3
    Büyük Şifa|3|D|i8
    Büyü Yansıtma|2|AK|d1 i2
    Güneş Çarpması|3|S|h5 y1
    Saf Kalp|1|T|c2 i2
    Işık Totemi|2|B|4;tb=te1,i1
    Zırh Parçala|2|AZ|zk4 h3
    İlahi Ceza|4|S|*ilahi
    Yeniden Doğuş|4|D|i10 T1
    Huzur Dalgası|3|C|ss1 i3
    Kutsal Zincir|2|AH|h3 sr1
    Parlak Patlama|4|S|h6 a3
    Ruhsal Denge|1|T|m1 i2
    Güneş Kalkanı|5|D|i7 z7
    Işık Kıyameti|6|S|h9 i6`),
  H('Toprak Elementali', 'Element', '*fidan', `Şifa Otu|1|AP|tp1 ty1 i3
    Doğanın Gücü|2|S|h3?birim:5
    Kadim Ağaç|4|B|7;tb=i2,z2
    Kök Tuzağı|2|U|B>ub4 i3
    Rejenerasyon|3|D|i6 re3
    Sarmaşık Kırbacı|2|S|h4 v1
    Orman Ruhu|2|B|4;tb=i2
    Zehir Emici|2|AP|*emici
    Yaprak Kalkanı|2|D|z5 i2
    Fırtına Susturucu|2|AK|ss1 h2
    Yabani Çiçek|1|T|c1 bc2
    Doğa İntikamı|3|S|h5 a2
    Yaşam Pınarı|4|D|i9 c1
    Hız Kesen Kök|2|AH|h3 k1
    Güneş Yağmuru|3|T|c2 i3
    Taş Cilt|3|D|z6 t2
    Ormanın Öfkesi|5|S|h8 i4
    Canlı Tohum|1|D|i3 z1
    Doğa Mucizesi|5|D|i11 T1
    Yaşam Ağacı|6|S|h8 i8`),
  H('Biyo-Simyacı', 'Biyonik', 'i2 [el5]c1', `Panzehir|1|AP|T1 i2
    Can İksiri|2|D|i6
    İksir Tezgâhı|3|B|4;tb=i2
    Şişe Patlaması|2|S|h4
    Altın İksir|3|D|i5 z4
    İksir Tuzağı|2|U|S>i5
    Asit Nötrleştirici|2|AP|*notr
    Enerji İksiri|0|T|m1 i1
    Büyü Kesen İksir|2|AK|v2 h2
    Şifa Bombası|3|S|h4 i4
    Yedek Şişe|1|T|c2
    Zırh İksiri|2|D|z6
    Büyük Panzehir|3|AP|T1 i7
    Kristal İksir|3|B|4;kk=i1
    Alev İksiri|3|S|h5 y2
    Tam Yenilenme|5|D|i12
    Kalkan Kırıcı İksir|3|AZ|zk5 h3
    Hızlı Karışım|2|T|c2 i2
    Şifalı Fırtına|4|S|h6 i5
    Ölümsüzlük İksiri|6|D|i10 d1 z4`),
  H('Krono-Mek', 'Robot', '*gerisar', `Zaman Sarmalı|1|D|i4
    Durumu Geri Al|2|AP|T1 tv1 i3
    Kum Saati|3|B|5;tb=i2,z1
    Zaman Darbesi|2|S|h4 c1
    Gecikmeli Kalkan|2|U|V4>i4 d1
    Krono Şifa|3|D|i7
    Zaman Çökmesi|3|S|h5 sr1
    Büyü Yavaşlat|2|AK|v2
    Geleceği Gör|1|T|c2 at1
    Zaman Balonu|2|D|z5 i2
    Yansıma Alanı|3|D|d1 i4
    Zaman Totemi|2|B|3;tb=te1,i2
    Zırh Çözülmesi|2|AZ|H3
    Sonsuz Döngü|4|D|i8 ko2
    Hızlı Geri Sarma|1|T|m1 i2
    Zaman Patlaması|4|S|h7
    Yaşlandırma|3|S|h4 k2
    Tam Zaman|5|D|i11 z3
    Zaman Kilidi|4|C|ss1 h5
    Zamanın Sonu|6|S|h9 i7`),
  H('Rün Büyücüsü', 'Büyücü', '*run', `Rün Kıvılcımı|1|S|h2?kart2:4
    Mana Kristali|1|T|m2
    Rün Patlaması|4|S|h7?kart3:11
    Büyü Kütüphanesi|3|B|4;tb=c1
    Rün Bariyeri|2|D|z5 c1
    Karşı Büyü|2|U|M3>yarim h3
    Şifa Kilidi|3|AS|h5 so1
    Rün Zinciri|2|T|c2
    Zaman Dondur|3|C|sr1 h3
    Kozmik Işın|5|S|h9?kart2:12
    Enerji Bariyeri|2|D|d1 z2
    Rün Totemi|2|B|3;by=h1
    Zırh Kıran Rün|3|AZ|H4
    Hız Kesen Rün|2|AH|a2 z3
    Büyü Çoğaltma|3|T|cs1
    Yıldız Çöküşü|6|S|h12 a5
    Bilgi Akışı|0|T|c1 co1
    Susturan Rün|2|C|ss1 h2
    Rün Yenilenmesi|3|D|i5 c1
    Son Rün|6|S|*sonrun`),
  H('İllüzyonist', 'Büyücü', 'v1 h1', `Ayna Görüntü|1|D|d1
    Zihin Şoku|2|S|h3 ek1
    İllüzyon Klonu|3|B|4;rk=h2
    Yanılsama Tuzağı|2|U|S>*yansit
    Büyük Patlama|5|S|h10
    Şifa Çal|3|AS|h4 sh1
    Zihin Zinciri|2|C|sr1 v1
    İllüzyon Kalkanı|2|D|z5 d1
    Kart Kopyala|2|T|*kopyala
    Kâbus|4|S|h6 ss1
    Serap Totemi|2|B|3;tb=v1
    Gölge İtmesi|3|C|uy5
    Zırh Yanılsaması|3|AZ|H4
    Hız Kesen Sis|2|AH|a3
    Zihin Fırtınası|4|S|h7 c2
    Sahte Güç|1|T|m2
    Gerçeklik Çatlağı|5|S|h9 k2
    Akıl Dengeleme|2|D|i4 c1
    Çift İllüzyon|3|T|c2 d1
    Son Yanılsama|6|S|h12 sr1`),
  H('Yıldız Kâhini', 'Büyücü', '*kahin', `Yıldız Kıvılcımı|1|S|h3
    Kader Çizgisi|1|T|c2 al1
    Güneş Patlaması|4|S|h8 y2
    Yıldız Totemi|3|B|4;tb=h2,z1
    Kozmik Kalkan|2|D|z6
    Kader Tuzağı|2|U|K2>h5 c1
    Şifa Söndüren|3|AS|h5 rs1
    Ay Işığı|2|D|i5
    Meteor Yağmuru|5|S|h9 a4
    Yıldız Hizası|2|T|uc1
    Işık İkizi|3|B|4;k2=h3
    Kara Delik Çekimi|3|C|uo99 h2
    Zırh Delen Işın|3|AZ|H4
    Hız Kesen Çekim|2|AH|z4 sr1
    Süpernova Dalgaları|4|S|h7 c1
    Yıldız Enerjisi|0|T|m1 [el4]c1
    Kozmik Fırtına|6|S|h13
    Ruhsal Kalkan|2|D|d1 i2
    Galaktik Hüküm|5|S|h10 v2
    Evrenin Sonu|7|S|h15`),
  H('Boyut Yapay Zekâsı', 'Robot', '*boyut', `Boyut Kesiti|1|S|H2
    Paralel Mana|1|T|m2
    Boyut Yırtığı|4|S|h8?kart2:11
    Portal Kapısı|3|B|4;tb=c1,z1
    Boyut Kalkanı|2|D|z5 d1
    Geçiş Tuzağı|2|U|BU>iptal h4
    Şifa Kilitleme|3|AS|h5 sc1
    Gerçeklik Bükümü|3|C|ug1 v1
    Boyut Bombası|5|S|h10
    Zaman Kayması|2|T|c2
    Yankı Totemi|2|B|3;tb=h2
    Zırh Sökücü|3|AZ|zk6 h3
    Hız Kesen Portal|2|AH|sr1 z3
    Enerji Sızıntısı|2|D|i4 z2
    Çift Boyut|3|T|ch1
    Kıyamet Yarığı|6|S|h12 ss1
    Sıfır Noktası|0|T|co1 h1
    Boyut Sürgünü|4|S|h7 e1
    Kalkan Duvarı|4|D|z9
    Çoklu Evren Patlaması|7|S|H14`),
];
// Kart kimliği: karakter * 20 + sıra
export const kart = (c) => { const x = KAHRAMAN[Math.floor(c / 20)].kartlar[c % 20]; return { ad: x[0], mana: +x[1], tur: x[2], etki: x[3] }; };

// ---- metin üretimi
const KOSUL = {
  kart1: 'bu tur daha önce kart oynadıysan', kart2: 'bu tur ikinci kartın ya da sonrasıysa', kart3: 'bu tur üçüncü kartın ya da sonrasıysa', can15: 'rakibin canı 15 ya da altındaysa', dinc: 'rakibin canı 20 ya da üstündeyse', zirh: 'rakibin zırhı varsa', zirhsiz: 'rakibin zırhı yoksa',
  yaniyor: 'rakip yanıyorsa', kaniyor: 'rakip kanıyorsa', sersem: 'rakip sersemse', birim: 'masada birimin varsa', birim2: 'masada iki birimin varsa', diken: 'dikenin varsa', oldurdu: 'birim yok edersen', temiz: 'bu tur ya da geçen tur kötü durum temizlediysen', el4: 'elinde 4 kart varsa', el5: 'elinde en çok 5 kart varsa',
};
const SOZ = {
  h: (n, x) => (x > 1 ? `${x} kez ${n} hasar` : `${n} hasar`), H: (n) => `${n} gerçek hasar`, a: (n) => `rakip birimlere ${n} hasar`, A: (n) => `rakip birimlere ${n} gerçek hasar`, z: (n) => `${n} zırh`, i: (n) => `${n} can yenile`, c: (n) => `${n} kart çek`, m: (n) => `bu tur ${n} mana`,
  p: (n) => `rakibe ${n} zehir`, y: (n) => `rakibe ${n} yanma`, k: (n) => `rakibe ${n} kanama`, sr: () => 'rakibi sersemlet', ss: () => 'rakibi sustur', v: (n) => `rakibin sonraki tur manası ${n} eksik`, d: (n) => `${n} kaçınma`, t: (n) => `${n} diken`, tg: (n) => `sonraki turuna dek ${n} diken`, tu: (n) => `iki tur ${n} diken`,
  zk: (n) => `rakibin zırhını ${n} azalt`, zs: () => 'rakibin bütün zırhını sil', zy: () => 'rakibin zırhını yarıya indir', f: (n) => `kendi canından ${n} ver`, co: () => 'kombona bir kart ekle', bo: (n) => `bu tur saldırıların ${n} fazla vurur`, sb: (n) => `bu tur Saldırı kartların ${n} fazla vurur`, is: (n) => `rakibin alacağı ilk hasar ${n} fazla`,
  kb: (n) => `zırhın kırılırsa rakibe ${n} yanma`, sy: () => 'rakip sonraki tur iyileşirse yarısı kadar yanma alır', sl: () => 'rakip sonraki tur iyileşirse o kadar gerçek hasar alır', sc: () => 'rakip sonraki tur iyileşemez', so: () => 'rakibin sonraki iyileşmesi boşa gider', sz: (n) => `rakibin iyileşmesi ${n} tur yarıya iner`, sh: () => 'rakibin sonraki iyileşmesinin yarısı senin olur', rs: () => 'rakibin süren iyileşmesi silinir, sonraki iyileşmesi boşa gider',
  bs: (n) => `birimlerin sonraki vuruşu ${n} fazla`, bc: (n) => `birimlerine ${n} can`, bk: (n) => `birimlerin hep ${n} fazla vurur`, cb: () => 'desteden bir birim çek', cu: () => 'desteden bir birim çek, 1 mana ucuzlasın', pb: (n) => `rakibin sonraki tur ilk büyüsü ${n} mana pahalı`, pk: (n) => `rakibin sonraki tur ilk kartı ${n} mana pahalı`, at: () => 'elinden bir kart at', al: () => 'bir kartını destenin altına koy',
  ug: () => 'rakibin bir birimini eline geri gönder', us: () => 'rakibin bir birimini sustur', uy: (n) => (n < 99 ? `rakibin canı ${n} ya da az olan bir birimini yok et` : 'rakibin bir birimini yok et'), uo: () => 'rakibin bir birimini yok et', ds: () => 'rakibin kaçınmasını sil', pe: (n) => `zehrin ${n} azalır`, ye: (n) => `yanman ${n} azalır`, ke: (n) => `kanaman ${n} azalır`, py: () => 'zehrin ve yanman yarıya iner',
  tp: () => 'zehrini sil', ty: () => 'yanmanı sil', tk: () => 'kanamanı sil', T: () => 'zehir, yanma ve kanamanı sil', tv: () => 'mana eksiltmesini sil', te: () => 'bir kötü durumunu azalt', zh: (n) => `rakibin sonraki tur saldırıları ${n} eksik vurur`, e: () => 'rakibin elinden bir kart düşür', ek: () => 'rakibin elinden bir kart destesine döner', to: (n) => `sonraki turuna dek sana vuran ${n} zehir alır`, ts: () => 'rakibin bir tuzağını boz',
  dr: (n) => (n > 1 ? 'ölen son iki birimini dirilt' : 'ölen son birimini dirilt'), ff: () => 'bir birimini feda et', re: (n) => `sonraki tur başı ${n} can yenile`, ko: (n) => `destene ${n} kartının kopyası karışır`, cs: () => 'bu tur sonraki Saldırı kartın iki kez işler', ch: () => 'bu tur sonraki kartın iki kez işler', uc: () => 'bu tur elindeki kartlar 1 mana ucuz, en az 1', ub: (n) => `o birime ${n} hasar`,
  yarim: () => 'etkisini yarıya indir', iptal: () => 'kartı boşa çıkar',
};
export const OZEL = {
  seri: 'bu tur oynadığın her kart için 2 hasar, en az 4, en çok 10', kor: 'rakibin yanması artı 3 hasar', yagmur: '3 kez 2 hasar, her biri rakibe ya da bir birimine rastgele', suru: '2 hasar, her birimin için 3 fazla', kalkan: 'zırhının yarısı artı 2 hasar', ezici: 'zırhın kadar hasar, en çok 10', ciftzirh: 'zırhın yarısı kadar artar, en çok 8', gul: 'dikenin kadar zırh, en az 2', karsi: 'son aldığın hasarın yarısı kadar hasar, en çok 6', buzul: 'zırhın kadar hasar, en çok 9', metal: 'her birimin için 4 zırh',
  zehirpat: 'rakibin zehri artı 2 gerçek hasar', korozyon: 'rakibin bütün zırhını sil, silinen her 3 zırh için 1 gerçek hasar', iskelet: 'boş birim yerlerini 2 canlı İskeletle doldur, her biri tur başı 2 hasar', yagma: 'ölen her birimin için 1 gerçek hasar, en az 2, en çok 6', isk1: '2 canlı İskelet çağır', zombi: 'yer varsa 3 canlı Zombi çağır', erime: 'kazandığı zırhın yarısı kadar can yitirir', reaksiyon: 'rakibin zehir ve yanma toplamı kadar gerçek hasar, en çok 10',
  ilahi: 'son iyileştiğin can kadar hasar, en az 5, en çok 10', emici: 'zehrini sil, zehrin artı 3 can yenile', notr: 'zehrini sil, silinen artı 2 hasar', sonrun: 'elindeki her kart için 2 hasar, en az 6, en çok 14', yansit: 'saldırı kendi birimine döner, birimi yoksa 3 hasar alır', kopyala: 'rakibin elinden bir kartı kopyala',
  kurt: '2 canlı Kurt Yavrusu çağır, tur başı 2 hasar. Yer yoksa birimlerin hep 1 fazla vurur', robot: '4 canlı Küçük Robot çağır, tur başı 1 hasar, 1 zırh. Yer yoksa 3 zırh', kaldir: '2 canlı İskelet çağır, tur başı 1 gerçek hasar. Ölen birimin varsa 3 canlı Zombi, 2 gerçek hasar. Yer yoksa 2 gerçek hasar, 1 can yenile', asit: 'rakibin zırhını 3 azalt, zırhı yoksa 2 gerçek hasar', fidan: '2 can yenile, 3 canlı Şifa Fidanı çağır, tur başı 1 can. Yer yoksa 3 can yenile',
  gerisar: 'son aldığın hasarın yarısı kadar can yenile, en az 2, en çok 4', run: '1 kart çek, elindeki bir büyü 1 mana ucuzlasın', kahin: '1 kart çek, 4 mana ve üstüyse 2 hasar', boyut: 'bütün karakterlerin kartlarından biri gelir, 3 mana ve altıysa bedava olur',
};
const bas = (s) => s[0].toLocaleUpperCase('tr') + s.slice(1);
export function coz(t) {
  if (t[0] === '*') return { op: 'ozel', ad: t.slice(1) };
  const m = t.match(/^(?:\[(\w+)\])?([a-zA-Z]+?)(\d+)?(?:x(\d+))?(?:\?(\w+):(\d+))?$/);
  return { kosul: m[1], op: m[2], n: m[3] === undefined ? 0 : +m[3], x: m[4] ? +m[4] : 1, ek: m[5], n2: m[6] ? +m[6] : 0 };
}
const soz = (t) => { const o = coz(t); if (o.op === 'ozel') return OZEL[o.ad]; const s = SOZ[o.op](o.n, o.x); return o.ek ? `${s}, ${KOSUL[o.ek]} ${o.n2}` : o.kosul ? `${KOSUL[o.kosul]} ${s}` : s; };
export const anlatEtki = (e) => e.split(/[ ,]/).map(soz).join('; ');
const TETIK = { S: 'Rakip Saldırı kartı oynayınca', B: 'Rakip birim indirince', BU: 'Rakip birim ya da tuzak oynayınca', G: 'Rakip kahraman gücünü kullanınca', I: 'Rakip can yenileyen kart oynayınca iyileşmesi yerine', Z: 'Rakip zırh kazanınca', O: 'Bir birim ölünce', K2: 'Rakip bir turda ikinci kartını oynayınca', C15: 'Canın 15 altına inince', V1: 'Rakip sana vurunca', V4: 'Rakip 4 ve üstü vurunca', V5: 'Rakip tek vuruşta 5 ve üstü vurunca', M3: 'Rakip 3 mana ve üstü kart oynayınca', M4: 'Rakip 4 mana ve üstü kart oynayınca' };
const ZAMAN = { tb: 'tur başı', kk: 'sen kart oynadıkça', rk: 'rakip kart oynadıkça', by: 'sen büyü oynadıkça', k2: 'ikinci kartını oynadığın turda', ol: 'ölünce' };
export const birimCoz = (e) => { const [can, ...l] = e.split(';'); return { can: +can, ...Object.fromEntries(l.map((x) => x.split('='))) }; };
export const birimAnlat = (u) => Object.keys(ZAMAN).filter((z) => u[z]).map((z) => `${ZAMAN[z]} ${anlatEtki(u[z])}`).join('; ');
export function anlat(c) {
  const { tur, etki } = kart(c);
  if (tur === 'B' && etki[0] !== '*') { const u = birimCoz(etki); return `${u.can} canlı birim, ${birimAnlat(u)}`; }
  if (tur === 'U') { const [t, e] = etki.split('>'); return `${TETIK[t]} ${anlatEtki(e)}`; }
  return bas(anlatEtki(etki));
}
export const gucAnlat = (h) => bas(anlatEtki(KAHRAMAN[h].guc));
