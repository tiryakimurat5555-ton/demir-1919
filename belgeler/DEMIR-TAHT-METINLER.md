# DEMİR TAHT — Ekran Tasarımı, Erişilebilirlik, Anlatım & Karşıt Metinleri

> Bağlı Motor: `04_ortacag_kusatma_motor.md` | Kartlar: `04a_ortacag_karakterler_kartlar_olaylar.md` | Harita: `04b_ortacag_harita_ve_binalar.md`
> Amaç: Oyundaki tüm ekranların görsel/dokunmatik yerleşimini, TalkBack/VoiceOver anonslarını, ses ipuçlarını ve her kart/olay için birebir oyuncu + karşıt (rakip) metinlerini eksiksiz tanımlamak.

---

## 1. EKRAN TASARIMI VE GÖRSEL YERLEŞİM (MOBİL & ERİŞİLEBİLİRLİK)

### 1.1 Genel Görsel Kurallar
- Tema Paleti: Koyu Arduvaz arka plan (`#14181F`), Parşömen/Altın vurgu (`#E5B84B`), Yüksek Kontrast Metin (`#F5F7FA`, en az `4.5:1` kontrast).
- Dokunmatik Kurallar: Sürükle-bırak kesinlikle yoktur. Tüm butonlar minimum `52dp` yüksekliğinde, aralarında en az `8dp` boşluklu büyük dikey kartlar/butonlar halindedir.
- Durum Renkleri & Simgeleri (Renk körlüğü için metin + simge birlikte):
  - Sur: Kırmızı/Turuncu kalkan ikonu + `[SUR]` etiketi
  - Sahipsiz/Fethedilmiş Kale: Altın/Mavi kale ikonu + `[KALE]`
  - Mühürlü Kader: Mor mühür ikonu + `[KADER]`
  - Ejderha Baskını Bölgesi: Alev ikonu + `[EJDERHA TEHLİKESİ]`

### 1.2 Ekran Akışı (5 Ana Ekran)
1. Ana Menü:
   - Büyük 4 buton: `Hızlı Maç (1v1 Bot)`, `Çok Oyunculu / Oda Kur`, `Hükümdarlar & Kartlar Rehberi`, `Erişilebilirlik & Ses Ayarları`.
2. Oda Kurma & Bot Ayarları Ekranı:
   - Mod (`1v1 / 3'lü / 4'lü / 2v2`), Kazanma Şartı (`Kale Yıkımı / Tam Hakimiyet / Hibrit`), Başlangıç Kale HP (`30/40/50`), Zar (`Tek/Çift`), Diplomasi (`Açık/Kapalı`), Mevsimler (`Açık/Kapalı`), Bot Zorluğu (`Kolay/Orta/Zor`), Bot Kişiliği (`Oto / Rastgele / 6 Profil`), Tur Süresi (`40sn/60sn/Sınırsız`) ve `Ekran Okuyucu +15sn Bonusu`.
3. Hükümdar Seçim Ekranı:
   - `12` karakter dikey liste halinde: `[Adı] | Başlangıç Altın/Taş/HP | Pasif | Zayıflık | Ferman | 2 İmza Kartı`. Dokununca sesli önizleme + `Seç ve Başla`.
4. Ana Oyun Ekranı (4 Bloklu Tek Dokunuş):
   - Üst Blok (Sabit Durum Şeridi): `Tur 6 (Yaz/Hasat) | Kare 15: Liman Kalesi | Kale: 36/40 HP (+5 Kalkan) | 210 Altın | 35 Taş | Ordu: 6P 3O 1S 1K | Moral: 75`.
   - Orta Blok (Önündeki Yol & Olay Günlüğü): Bulunduğun kare ve önündeki `1–6` (veya `2–12`) kare satır satır listelenir; son hamle duyuru şeridi en üstte durur.
   - Aksiyon Çubuğu (Büyük Butonlar): `Zar At`, `Ferman Kullan`, `Sur / Bina İnşa Et`, `Diplomasi / Görev`, `Turu Bitir`.
   - Alt Blok (Elindeki Kartlar): Maksimum `6` kart büyük dikey liste (`[Maliyet] [Kart Adı]: [Kısa Etki]`). Dokununca `Kartı Oyna` onay butonu açılır.
5. Açılır Karar / Diplomasi / Maç Sonu Pencereleri:
   - Konsey, Mühürlü Kader ve Barış Teklifi tam ekranı kaplayan sade bir kart olarak açılır; TalkBack odağı otomatik olarak başlığa düşer, altında `2–3` büyük seçenek butonu bulunur.

---

## 2. ÇEKİRDEK OLAY ANLATIM & KARŞIT METİNLERİ
Her olayda `[OYUNCU]` (hamleyi yapan) ve `[RAKİP]` (diğer oyuncular) için net duyuru metinleri:

### 2.1 Zar, Hareket ve Sur Çarpışması
- Zar & İlerleme: `[OYUNCU] {zar} attı ve Kare {eski} -> Kare {yeni} ({kare_adi}) karesine ulaştı.`
- Sur'a Çarpıp Durma (Ahşap Çit):
  - Oyuncu: `Dur! Kare {sur_kare} üzerindeki {sahip} Ahşap Çitine çarptın ve Kare {durulan_kare} üzerinde kaldın. Kalan {kalan_adim} adımın yandı.`
  - Rakip: `{oyuncu}, Kare {sur_kare} üzerindeki Ahşap Çitine çarptı ve durdu!`
- Sur'a Çarpıp Durma (Taş Sur):
  - Oyuncu: `Sert çarpışma! Kare {sur_kare} üzerindeki Taş Sur'a çarptın, Kare {durulan_kare}'de durdun ve 1 Piyade kaybettin.`
  - Rakip: `{oyuncu}, Taş Suruna çarptı! 1 Piyadesini kaybetti ve ilerleyemedi.`
- Sur'a Çarpıp Durma (Dikenli / Kızgın Yağlı Sur):
  - Oyuncu: `Ağır pusu! Kare {sur_kare} üzerindeki Dikenli/Kızgın Yağlı Sur'a çarptın! 2 Piyade kaybettin ve Ana Kalen 3 hasar aldı (Kalan Kale HP: {hp}).`
  - Rakip: `{oyuncu}, Dikenli Suruna çarptı! 2 Piyade ve 3 Kale HP kaybetti.`
- Sur Yıkılması: `Kare {sur_kare} üzerindeki {sur_tipi} yıkıldı, yol artık açık!`

### 2.2 Kaleler, Binalar, Çarpışma ve Borç
- Sahipsiz Kale Fethi: `{oyuncu}, {kale_adi} kalesini {bedel} Altın karşılığı fethetti! Artık her tur gelir üretecek.`
- Kale Geçiş Vergisi: `{oyuncu}, {sahip} kontrolündeki {kale_adi} kalesinden geçti ve {vergi} Altın vergi ödedi.`
- Meydan Çarpışması: `Meydan savaşı! {kazanan} ordusu {kaybeden} ordusunu bozguna uğrattı. {kaybeden} 2 asker ve 30 Altın kaybetti.`
- Borç / Ödeyememe: `Hazine boş! {oyuncu}, {eksik} Altın borcuna karşılık {kayip_asker} asker ve {kayip_hp} Kale HP kaybetti.`
- Krallık Çöküşü (İflas): `{oyuncu} hiç kalesi, binası ve altını kalmadığı için Krallığı çöktü ve elendi!`

### 2.3 Zindan, Diplomasi, Mevsim ve Ejderha Baskını
- Zindan: `{oyuncu}, Kare 10 Zindana düştü! 1 tur bekleyecek veya {fidye} Altın fidye ödeyecek.`
- Barış Paktı İmzalandı: `{p1} ile {p2} arasında {tur} turluk Barış Paktı imzalandı! Her iki taraf tur başı +30 Altın ticaret geliri alacak.`
- İhanet (Antlaşma Bozucu): `İHANET! {oyuncu} Barış Paktını bozdu! 3 tur Antlaşma Bozucu damgası yedi (-25 Moral, 60 Altın tazminat).`
- Mevsim Değişimleri:
  - Bahar: `Bahar geldi! Asker alımları %20 ucuzladı, Arazi binaları +10 Altın fazla üretecek.`
  - Yaz / Hasat: `Yaz Hasadı başladı! Kaleler ve Ticaret binaları +15 Altın fazla veriyor, herkes +5 Moral kazandı.`
  - Sonbahar / Fırtına: `Fırtına Mevsimi! Okçu Kuleleri 1 az vurur; Liman ve Kuşatma baskınları +2 bonus hasar verir.`
  - Sert Kış: `Sert Kış çöktü! Zar atışları -1 adım (min 1), Kale tamiri %25 pahalı; tüm Surlar +2 HP sertleşti.`
- Kızgın Ejderha Baskını:
  - Başlangıç: `KIZGIN EJDERHA! {bolge} semalarına Ejderha indi! Bölgedeki herkes 1 Piyade kaybetti, en güçlü Sur 4 yanma hasarı aldı.`
  - Kovma: `CESUR ZAFER! {oyuncu} {bolge} Ejderhasını kovdu ve +100 Altın Ejderha Hazinesi ile +15 Moral kazandı!`
- Mühürlü Kader:
  - Belirme: `Haritada Kare {kare} üzerinde gizemli bir Mühürlü Kader belirdi! İçinde ne olduğu açılana kadar bilinmiyor.`
  - Açılma: `{oyuncu} Mühürlü Kaderin mührünü kırdı! Sonuç: {kader_adi} — {kader_etkisi}.`

---

## 3. 40 ORTAK KART + 24 İMZA KARTI ANLATIM & KARŞIT METİNLERİ
Her kart oynandığında hem oynayan hem rakip için ekrana/sesli okuyucuya yansıyan metinler:

### 3.1 Ortak Kartlar (1–40)
1. Hızlı Ahşap Çit: `Kare {hedef}'e Ahşap Çit (4 HP) dikildi.` | Rakip: `{oyuncu} Kare {hedef}'e Ahşap Çit dikti, dikkat!`
2. Sağlam Taş Sur: `Kare {hedef}'e Taş Sur (8 HP) dikildi.` | Rakip: `{oyuncu} yoluna Taş Sur ördü!`
3. Kızgın Yağ Kazanı: `Kare {hedef} Surun Dikenli/Kızgın Yağlı Sura yükseltildi.` | Rakip: `{oyuncu}'nun Kare {hedef} Suru artık kızgın yağlı!`
4. Kale Burcu Takviyesi: `Ana Kalene +6 Kalkan eklendi (Toplam: {kalkan}).` | Rakip: `{oyuncu} kalesini +6 Kalkanla güçlendirdi.`
5. Taş Ustaları: `Ana Kalen +5 HP tamir edildi ve +15 Taş kazandın.` | Rakip: `{oyuncu} kalesini 5 HP onardı.`
6. Gizli Hendek: `Kare {hedef}'e Gizli Hendek kuruldu.` | Rakip: `{oyuncu} haritaya gizli bir tuzak yerleştirdi!` (Tetiklenince: `Tuzağa bastın! 30 Altın ve 1 Piyade kaybettin.`)
7. Okçu Mazgalı: `Kare {hedef} Suruna okçu yerleştirildi.` | Rakip: `{oyuncu} surunu okçularla güçlendirdi.`
8. Demir Kapı: `Kare {hedef} Surun onarıldı (+4 HP bonus).` | Rakip: `{oyuncu} suruna demir kapı taktı.`
9. Kraliyet Muhafızları: `Orduna +4 Piyade ve +2 Okçu katıldı.` | Rakip: `{oyuncu} 6 yeni muhafız topladı.`
10. Acil Tahkimat: `Acil savunma! +4 Kalkan kazandın.` | Rakip: `{oyuncu} anlık +4 Kalkan çekti.`
11. Ağır Koçbaşı: `Ağır Koçbaşı Kare {hedef}'teki Suru yerle bir etti!` | Rakip: `{oyuncu} Koçbaşı ile Kare {hedef} Surunu yıktı!`
12. Mancınık Atışı: `Mancınık ateşlendi! {rakip} Ana Kalesine 6 hasar vuruldu.` | Rakip: `Kalen mancınık ateşi altında! 6 hasar aldın (Kalan HP: {hp}).`
13. Alevli Ok Yağmuru: `{rakip} ordusundan 3 asker düştü ve Kalesi 3 hasar aldı.` | Rakip: `Alevli oklar yağdı! 3 asker ve 3 Kale HP kaybettin.`
14. Tünel Kazma: `Toprak altı tüneli hazır! Bu tur önündeki 1 Surun altından geçeceksin.` | Rakip: `{oyuncu} tünel kazıyor, surunu aşabilir!`
15. Kuşatma Merdiveni: `Merdivenler dayandı! Suru aşıp +2 Piyade ile kaleye hücum ettin.` | Rakip: `{oyuncu} merdivenle surunu aşıp kalene saldırdı!`
16. Lağımcı Patlaması: `Kare {hedef} Suru patlatıldı ve {rakip} 2 asker kaybetti!` | Rakip: `Lağımcılar surunu patlattı ve 2 askerin düştü!`
17. Kraliyet Kuşatması: `Tüm Kuşatma Makinelerin ateşlendi! {rakip} Kalesine {hasar} hasar!` | Rakip: `Topyekün kuşatma! Kalen {hasar} ağır hasar aldı.`
18. İkmal Kervanını Bas: `{rakip}'ten 45 Altın ve 15 Taş yağmaladın!` | Rakip: `Kervanın basıldı! 45 Altın ve 15 Taş kaybettin.`
19. Sınır Baskını: `{rakip}'in 1 kartı yakıldı ve Kalesi 2 hasar aldı.` | Rakip: `Sınır baskını! Elinden 1 kart yandı ve Kalen 2 hasar aldı.`
20. Zehirli Kuyu: `{rakip} ordusunun Morali 20 düştü (1 tur maaş yok).` | Rakip: `Kuyular zehirlendi! Moralin 20 düştü.`
21. Çift Zar Hücumu: `Çift zar hücumu aktif! Ekstra zar atıp kaleye +3 hasarla vur.` | Rakip: `{oyuncu} çift zarla hücuma kalktı!`
22. Şövalye Hücumu: `Şövalyeler hücum etti! {rakip} Kalesine 7 hasar ve ücretsiz kale kuşatması!` | Rakip: `Ağır şövalye hücumu! Kalen 7 hasar aldı.`
23. Vergi Fermanı: `{kale_sayisi} Kalenden toplam +{altin} Altın vergi topladın.` | Rakip: `{oyuncu} kalelerinden toplu vergi topladı.`
24. Zorunlu Askerlik: `+4 Piyade toplandı, Moral 10 düştü.` | Rakip: `{oyuncu} zorla asker topladı (+4 Piyade).`
25. Zafer Şöleni: `Şölen düzenlendi! +25 Moral ve +1 yeni kart.` | Rakip: `{oyuncu} ordusuna şölen verdi (Moral yükseldi).`
26. Kervan Koruması: `+60 Altın kazandın ve 1 tur yağmadan korundun.` | Rakip: `{oyuncu} kervanını korumaya aldı (+60 Altın).`
27. Sahte Barış Elçisi: `1 tur boyunca {rakip} sana saldıramaz; sen saldırırsan Antlaşma Bozucu sayılmazsın.` | Rakip: `{oyuncu} sahte barış elçisi yolladı, 1 tur saldıramazsın!`
28. Müttefik Takviyesi: `Takviye ulaştı! (+50 Altın / +2 Piyade veya kendine +3 Piyade).` | Rakip: `{oyuncu} cepheye takviye gönderdi.`
29. Casus Ağı: `{rakip}'in eli açığa çıktı ve {kart} kartının bedeli 2 katına çıktı!` | Rakip: `Casuslar elini gördü! {kart} kartın 2 kat pahalılaştı.`
30. Zorla Satış: `{rakip}'in Kare {hedef} Burç kalkanı 1 tur devre dışı!` | Rakip: `Burç kalkanın 1 tur susturuldu!`
31. Taş Ocağı Açılışı: `+40 Taş kazandın; sonraki Sur inşaatın ücretsiz!` | Rakip: `{oyuncu} yeni taş ocağı açtı.`
32. Fidye Mektubu: `Zindan bedeli 2 katına çıktı (veya Zindandan bedava çıktın).` | Rakip: `{oyuncu} Zindan kurallarını lehine çevirdi!`
33. İhanet Rüşveti: `{rakip} ordusundan 2 asker senin safına geçti!` | Rakip: `Rüşvet! 2 askerin taraf değiştirip {oyuncu}'ya geçti.`
34. Stratejik Geri Çekilme: `İstediğin 1–3 kare geriye çekildin (Kare {yeni}).` | Rakip: `{oyuncu} taktiksel olarak {yeni}. kareye geri çekildi.`
35. Kraliyet Affı: `Antlaşma Bozucu cezan silindi ve +15 Moral kazandın.` | Rakip: `{oyuncu} Kraliyet Affı ile cezasını sildirdi.`
36. Yüce Taç Töreni: `Görkemli tören! +10 Kale HP, +20 Moral ve +2 yeni kart.` | Rakip: `{oyuncu} Taç Töreni yaptı (Kalesi 10 HP iyileşti!).`
37. Ejderha Nefesi: `Ejderha ateşi! Kare {hedef} Suru eridi ve {rakip} Kalesi 5 gerçek hasar aldı!` | Rakip: `EJDERHA NEFESİ! Surun eridi ve Kalen Kalkanı delen 5 hasar yedi!`
38. Simyacı Ateşi: `Kare {hedef} Surun Yanan Sura dönüştü!` | Rakip: `{oyuncu}'nun Kare {hedef} Suru artık Yanan Sur!`
39. Lanetli Sis: `Sis çöktü! {rakip}'in sonraki zarı yarıya düşecek.` | Rakip: `Lanetli Sis seni sardı! Sonraki zarın yarıya düşecek.`
40. Kule Gözcüsü: `Önündeki 8 karedeki tüm tuzaklar temizlendi ve +1 kart çektin.` | Rakip: `{oyuncu} gözcü yollayıp önündeki tuzakları temizledi.`

### 3.2 24 İmza Kartı Metinleri (Karakterlere Özel)
1. Demirhisar Kalesi: `Tüm Surların +4 HP ve Kalen +4 Kalkan kazandı.` | Rakip: `{oyuncu} tüm surlarını ve kalesini tahkim etti!`
2. Çelik Kapı Kapanı: `Rakibin önündeki Kare {hedef}'e anında Dikenli Sur dikildi!` | Rakip: `DİKKAT! Önüne aniden Dikenli Sur örüldü!`
3. Siyah Gül Zehri: `{rakip} ordusundan 3 asker düştü ve Morali 20 kırıldı.` | Rakip: `Zehirli suikast! 3 askerin öldü ve Moralin 20 düştü.`
4. Karanlık Sabotaj: `{rakip}'in Kare {hedef} yapısı sabotajla düşürüldü.` | Rakip: `Sabotaj! Kare {hedef} üzerindeki yapın zarar gördü!`
5. Kızıl Yıkım: `Önündeki tüm Surlar yıkıldı ve {rakip} Kalesi 5 hasar yedi!` | Rakip: `Kızıl Yıkım! Surların devrildi ve Kalen 5 hasar aldı!`
6. Demir Zincirli Koçbaşı: `+1 Kuşatma kazandın; bu tur Kuşatma atışların Kalkanı deler!` | Rakip: `{oyuncu} zırh delen koçbaşı çıkardı!`
7. Kraliyet Tahvili: `Hazine faizi işledi: +{altin} Altın kazandın!` | Rakip: `{oyuncu} tahvilden büyük Altın çekti.`
8. Paralı Tümen: `+5 Piyade ve +2 Süvari orduna katıldı.` | Rakip: `{oyuncu} paralı ordu kiraladı (+7 asker).`
9. Kutsal Sığınak: `Ana Kalen +7 HP iyileşti ve Moralin +20 yükseldi.` | Rakip: `{oyuncu} kalesini 7 HP iyileştirdi.`
10. Arındıran Işık: `Tüm kötü etkiler/Zindan temizlendi ve +5 Kalkan kazandın.` | Rakip: `{oyuncu} tüm cezalarından arınıp +5 Kalkan aldı.`
11. Yıldırım Akını: `Zarına +3 adım eklendi ve {rakip}'ten 35 Altın yağmaladın!` | Rakip: `Yıldırım akını! {oyuncu} hızlanıp 35 Altınını kaptı.`
12. Bora Mızrağı: `Bu tur Meydan Çarpışmasında Süvarilerin 2 kat güçlü!` | Rakip: `{oyuncu} Bora Mızrağını çekti, çarpışmada dikkat!`
13. Kızıl İksir: `25 Taş dönüştürüldü: +75 Altın ve +4 Kalkan.` | Rakip: `{oyuncu} simyayla Taşını Altın ve Kalkana çevirdi.`
14. Patlayıcı Şişe: `Kare {hedef} Suru patlatıldı ve {rakip} 3 asker kaybetti!` | Rakip: `Simya bombası! Surun patladı ve 3 askerin düştü.`
15. Ejderha Pulu: `+6 Kalkan kazandın; bu tur gelen tüm hasarlar yarıya iner.` | Rakip: `{oyuncu} Ejderha Pulu kuşandı (+6 Kalkan, yarı hasar).`
16. Gökyüzü Ateşi: `Haritanın öbür ucundan {rakip} Kalesine 6 gerçek hasar!` | Rakip: `GÖKYÜZÜ ATEŞİ! Kalen Kalkanı delen 6 hasar aldı!`
17. Demir Kelepçe: `{rakip}'in sonraki zarı 1 veya 2 ile sınırlandı!` | Rakip: `Ayağına Demir Kelepçe vuruldu! Sonraki zarın en fazla 2 olacak.`
18. Zindan Haracı: `Tutuklu/yakalanan {rakip}'ten 60 Altın haraç aldın!` | Rakip: `Zindan haracı! {oyuncu} senden 60 Altın kopardı.`
19. Korsan Bordası: `{rakip}'in Sahipsiz Kalesine uzaktan 6 garnizon hasarı!` | Rakip: `Korsan bordası! Kalenin garnizonu 6 hasar aldı.`
20. Kara Yelken Yağması: `{rakip}'ten 50 Altın ve 1 kart çaldın!` | Rakip: `Korsan baskını! 50 Altın ve elinden 1 kart çalındı.`
21. Sahte Ferman: `{rakip}'in Ferman süresi +2 tur uzatıldı ve +1 kart çektin.` | Rakip: `Sahte ferman! Kraliyet Fermanın 2 tur gecikti.`
22. Kuzgun İhaneti: `{rakip}'in Sahipsiz Kalesinin bu turluk geliri sana aktarıldı!` | Rakip: `Kuzgun İhaneti! Kalenin bu turluk geliri çalındı.`
23. Şaheser Burç: `Kare {hedef} binan ücretsiz 1 seviye yükseldi ve +5 Kalkan!` | Rakip: `{oyuncu} binasını yükseltip +5 Kalkan aldı.`
24. Kraliyet İstihkamı: `Tüm binaların +4 HP garnizon ve +30 Altın kazandı.` | Rakip: `{oyuncu} tüm binalarını güçlendirdi.`

---

## 4. SES İPUCU HARİTASI (AUDIO CUES)
Görme engelli ve gören oyuncuların ekrana bakmadan olayı ayırt edebilmesi için:
- Zar Atma & Piyon Adımı: Ahşap zar yuvarlanma + adım tık sesi.
- Sur'a Çarpma: Kalın taş/ahşap çarpma gümbürtüsü + metal kalkan çınlaması.
- Sur / Kale Yıkımı: Ağır koçbaşı darbesi + taş dökülme sesi.
- Kale Hasarı vs Kalkan Hasarı: Kalkan emerse tok metal klang; HP düşerse derin davul darbesi.
- Mühürlü Kader: Gizemli kristal mühür kırılma sesi (iyi sürprizde parlak arp, kötüde gergin yaylı).
- Kızgın Ejderha Baskını: Ejderha kükremesi + alev uğultusu.
- Barış Paktı / İhanet: Parşömen mühürleme sesi / İhanette keskin hançer çekme sesi.
- Mevsim Değişimi: Baharda kuş/rüzgar, Yazda hasat borusu, Sonbaharda gök gürültüsü, Kışta buzlu rüzgar uğultusu.
