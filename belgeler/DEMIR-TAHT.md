# DEMİR TAHT: KUŞATMA — Ortaçağ Tahta & Krallık Simülasyonu (Ana Motor Şartnamesi)

> Hedef Platform: Mobil (Dokunmatik Ekran, Sade 4 Bloklu Arayüz, Sürükle-Bırak Yok)
> Tema: Düşük Fantezi (Gerçekçi Ortaçağ Krallık Simülasyonu + Ejderha/Kule/Simya Dokunuşları)
> Erişilebilirlik: %100 TalkBack (Android) & VoiceOver (iOS) Uyumlu
> Oyuncu Sayısı: 2–4 Oyuncu (1v1 Bot/İnsan, 3–4 Kişi Herkes Tek veya 2v2 Takımlı)
> Harita: 40 Karelik Büyük Krallık Yolu (`0–39`) + Merkez Kestirme Geçidi

---

## 1. TEMEL FİKİR
Her oyuncu haritaya `Kare 0` (Başkent Meydanı)'ndan eşit başlar ve tek bir Hükümdar/Komutan piyonu yönetir. Başlangıçta haritada kimseye ait sabit bir kale yoktur; her oyuncunun kendi kişisel Karargah/Ana Kale sağlığı (`castle_hp`) vardır ve haritadaki 4 Sahipsiz Kaleyi ele geçirip surlarla savunarak rakipleri yıkmaya veya haritanın tüm kalelerine hakim olmaya çalışır.

---

## 2. VERİ MODELİ (`KingdomPlayerState` — Varsayılan Baz Değerler)
Not: Seçilen Hükümdar/Komutan bu baz başlangıç değerlerini (Altın, Taş, Kale HP, Ordu, Moral ve İmza Kartları) kendi profiline göre değiştirir; her oyuncu elinde `1` adet kendi İmza Kartı + `2` ortak Krallık Kartı ile başlar (`2.` İmza Kartı `5.` Turun başında otomatik eline gelir; el `6` kartla doluysa sıradaki ilk boşlukta alınır).
```json
{
  "id": "p1",
  "team_id": "t1",
  "is_bot": false,
  "hero_id": "KRL_DEMIR",
  "pos": 0,
  "gold": 250,
  "stone": 40,
  "castle_hp": 40,
  "max_castle_hp": 40,
  "castle_shield": 0,
  "army": {
    "infantry": 6,
    "archer": 3,
    "cavalry": 1,
    "siege": 1
  },
  "morale": 70,
  "hand": [],
  "active_walls": [],
  "owned_castles": [],
  "owned_shields": [],
  "peace_pacts": {},
  "oathbreaker_turns": 0,
  "jail_turns": 0,
  "crown_points": 0,
  "secret_quest": null,
  "event_chain_stage": 0
}
```

---

## 3. 40 KARELİK BÜYÜK TAHTA (`0–39`)
Harita 4 ana bölgeden oluşur: Kuzey Dağları (`1–9`), Doğu Limanı (`11–19`), Güney Ovası (`21–29`), Batı Ormanı (`31–39`).

### 3.1 4 Köşe Karesi
- `Kare 0 — Başkent Meydanı:` Turu tamamlayıp buradan geçen veya duran oyuncu `+100 Altın`, `+20 Taş` ve `+2 Piyade` alır; üzerindeki `oathbreaker_turns` `1` azalır.
- `Kare 10 — Zindan / Esaret:` Kuşatma veya tuzakla yakalanan komutan buraya düşer. `1` tur bekler ya da `60 Altın` fidye ödeyerek hemen çıkar.
- `Kare 20 — Kervansaray (Büyük Pazar):` Asker satın alma, Altın-Taş takası, Kart yenileme ve Barış Paktı teklif etme merkezi.
- `Kare 30 — Kuşatma Kapısı:` `50 Altın` ödeyerek haritanın karşı yakasındaki herhangi bir boş veya kendi kalene kestirme sıçrama yapabilirsin (surların üzerinden değil, sadece açık karelere; bu ışınlanma Başkent `Kare 0` geçiş maaşını tetiklemez).

### 3.2 Stratejik Kareler (36 Kare Dağılımı)
- 4 Sahipsiz Kale (`Kare 5, 15, 25, 35`): Kuzey Hisarı, Liman Kalesi, Demir Burç, Altın Şato.
  - Başlangıçta sahipsizdir (`10 HP` garnizon). İlk gelen `80 Altın` veya orduyla fetheder.
  - Fethedilen her kale sahibine tur başı `+35 Altın` ve `+1 Piyade` üretir. Rakip düşerse geçiş vergisi (`45 Altın`) veya kuşatma savaşı yaşanır.
- 4 Kalkan / Burç Bölgesi (`Kare 8, 18, 28, 38`):
  - Paramanya Kuşatma mantığıyla çalışır: Bu kareyi elinde tutan oyuncunun Ana Kalesi her tur başında `+3 castle_shield` (maks. `15`) kazanır.
- 9 İnşaat / Kaynak Arazisi (Taş Ocağı, Demir Madeni, Köy, Tersane, Fener Kulesi, Tarla, Pazar, Kereste, Gümrük):
  - Sahibi olan oyuncu buraya Ticaret, Kışla, Okçu Kulesi veya Kuşatma Atölyesi kurabilir; rakip düştüğünde kuşatma saldırısı veya haraç tetiklenir.
- 5 Askeri & Kutsal Kare (`3` Kışla, `1` Eski Cephanelik, `1` Şifahane/Manastır): Altın karşılığı Piyade, Okçu, Süvari, Kuşatma Makinesi alımı veya Moral/Kale tamiri.
- 6 Kraliyet Konseyi (Karar) Karesi: Gelindiğinde `2–3` seçenekli Ortaçağ ikilemi (ör. Kıtlık, İsyan, Elçi, Gezgin Şövalye) açılır.
- 4 Hazine / Kart Karesi: Rastgele Kuşatma, Savunma, Tuzak veya Diplomasi kartı çektirir.
- 3 Efsanevi / Düşük Fantezi Noktası:
  - Ejderha Geçidi: 60 Altın veya 2 Piyade ödeyen oyuncu, seçtiği rakip Surunu veya Kaleyi Ejderha Ateşi ile yakar (4 hasar).
  - Simyacı Kulesi: Taş/Altın karşılığı Kale tamiri, Kızgın Yağ veya rastgele 1 özel kart üretir.
  - Lanetli Bataklık: Buraya düşen oyuncunun sonraki zar atışı 2 eksilir (min 1); ancak buraya dikilen Surlar +3 HP ekstra dayanıklı olur.
- 1 Sınır / Pusu Karesi: Tuzak kurulmaya ve Sur dikmeye en uygun dar geçit.

---

## 4. SUR DİKME & ÇARPIP DURMA MEKANİĞİ
Oyunun imza mekaniğidir. Oyuncular yol üzerindeki uygun karelere (`Kare 0, 10, 20, 30` köşeleri hariç) Taş ve Altın harcayarak veya kartla Sur dikebilir.

### 4.1 Çarpışma Kuralı
- Zar (`1–6` veya çift zar `2–12` oda ayarına göre) atıldığında oyuncu adım adım ilerler.
- İlerlediği yol üzerinde rakibe ait bir Sur varsa oyuncu o karenin üzerinden geçemez: Sur'a çarpar ve hemen bir önceki karede durur! Kalan zar adımları yanar.
- Kendi Sur'un ve Takım Arkadaşının Sur'u (`2v2`): Kapıdan ücretsiz ve durmadan geçilir.

### 4.2 3 Sur Tipi
1. Ahşap Çit (`30 Altın / 15 Taş` | `4 HP`): Çarpan rakibi durdurur; ekstra hasar vermez.
2. Taş Sur (`60 Altın / 30 Taş` | `8 HP`): Çarpan rakibi durdurur ve ordusundan `1` Piyade düşürür.
3. Dikenli / Kızgın Yağlı Sur (`90 Altın / 45 Taş` | `10 HP`): Çarpan rakibi durdurur, `2` Piyade düşürür ve Ana Kalesine `3` hasar yansıtır!

### 4.3 Sur Yıkma & Aşma Yolları
- Sur'a çarpan veya önünde duran oyuncu elinde Koçbaşı / Mancınık kartı varsa ya da ordusunda `siege >= 2` varsa Sur'a saldırıp yıkabilir.
- Tünel Kaz veya Uçan Merdiven kartı oynanırsa Sur'a çarpmadan üzerinden/altından geçilir.

---

## 5. ORDU (4 BİRLİK), ÜRETİM, SİNERJİ VE KUŞATMA SAVAŞI
- 4 Birlik Tipi ve Üretim Maliyetleri (Kışla, Cephanelik, At Çiftliği, Kervansaray ve Binalardan üretilir):
  - `infantry` (Piyade — `12 Altın`): Ön saf kalkanı ve kale fethi birliği (`1` meydan gücü). Başkent geçişi (`+2`) ve Garnizon binalarından ücretsiz de gelir.
  - `archer` (Okçu — `18 Altın`): Menzilli & savunma uzmanı (Kale/Sur savunmasında `2` güç, meydanda `1`). Okçu Kulesi ve Akademiden destek verir.
  - `cavalry` (Süvari — `35 Altın`): Hızlı baskın ve meydan savaşı birliği (`2` meydan gücü). Orduda en az `2` Süvari varsa oyuncu isterse zarına `+1` adım ekleyebilir!
  - `siege` (Kuşatma Makinesi — `45 Altın + 15 Taş`): Sur ve Kale yıkıcısı (her biri Sur'a ve Kaleye `3` hasar vurur; Kızıl Koçbaşı'nda `4`).
- Kayıp Öncelik Sırası: Asker kaybı yaşandığında birlikler rastgele gitmez; sırasıyla önce `infantry` (Piyade) -> sonra `cavalry` (Süvari) -> sonra `archer` (Okçu) -> en son `siege` (Kuşatma Makinesi) kaybedilir.
- Ordu Diziliş Sinerjileri:
  - Kalkan Duvarı (`5+ Piyade` ve `3+ Okçu`): Ana Kalene gelen tüm saldırı hasarları `1` azalır (`min 1`).
  - Tam Kuşatma Birliği (`2+ Kuşatma` ve `4+ Piyade`): Rakip Sur'una çarptığında Sur anında `4` hasar yer (yıkılırsa `1` adım içeri geçebilirsin).
- Moral (`0–100`):
  - `80+` Moral: Tüm saldırılarda `+2` bonus hasar.
  - `30–79` Moral: Normal.
  - `0–29` Moral: Düşük moral — her tur `1` Piyade firar eder.
- Aynı Karede Çarpışma: İki rakip aynı kareye denk gelirse (ve aralarında Barış Paktı yoksa) Meydan Çarpışması olur; toplam meydan gücü (`infantry + archer + 2x cavalry`) yüksek olan taraf rakibin `2` askerini düşürür ve `30 Altın` ganimet alır.

---

## 6. BARIŞ ANLAŞMASI & DİPLOMASİ (SİMÜLASYON)
- Barış Paktı (`2` veya `3` Tur): Herhangi bir oyuncu kendi turunda rakibine (2v2'de karşı takıma) Barış Paktı önerebilir. Kabul edilirse:
  - `2–3` tur boyunca birbirlerinin surlarına/kalelerine saldıramazlar ve meydan çarpışması olmaz.
  - Her iki taraf tur başı `+30 Altın` Ticaret Geliri kazanır.
- İhanet (`Antlaşma Bozucu`): Barış süresi bitmeden saldırmak serbesttir ama ihanet eden oyuncu `3` tur boyunca `"Antlaşma Bozucu"` damgası yer: Moral `-25` düşer, `60 Altın` tazminat öder ve o sürede yeni barış teklif edemez.

---

## 6B. GİZLİ KRALİYET GÖREVLERİ & KARAKTER OLAY ZİNCİRLERİ
- Gizli Kraliyet Görevleri: Maç başında her oyuncuya gizli `2` görev sunulur, `1` tanesini seçer (rakipler göremez). Tamamlandığında büyük ödül verilir ve Konsey/Kart/Kervansaray karesinde yeni `1` görev çekilebilir (Kervansaray'da `30 Altın` ile `1` kez değiştirilebilir).
- Karaktere Özel Şansa Bağlı Olay Zinciri (`event_chain_stage: 0 -> 1 -> 2 -> 3`): Konsey, Hazine veya Efsane karelerine düşüldüğünde `%40` şansla (zar/olasılık ile) oyuncunun seçtiği Hükümdara özel 3 aşamalı hikaye/risk zinciri tetiklenir. İlk 2 aşamada riskli kararlar verilir; 3. aşama tamamlandığında o karaktere özel büyük imza ödülü açılır!
- Kızgın Ejderha Baskını (Periyodik Harita Olayı): Her `6` turda `1` kez (veya "Dağlarda Ejderha Görüldü" Konsey olayında haraç/avcı seçilip kovulmazsa) rastgele `1` bölgeye (`Kuzey / Doğu / Güney / Batı`) Kızgın Ejderha iner ve `1` tur kalır:
  - O bölgedeki oyuncular `1` Piyade kaybeder (`Ejderha Beyi` hariç) ve bölgedeki en yüksek HP'li `1` Sur `4` yanma hasarı alır.
  - O bölgeden geçerken en az `4` Okçu ile saldıran veya `60 Altın` haraç ödeyen ilk oyuncu Ejderhayı kovar ve `+100 Altın` Ejderha Hazinesi + `+15 Moral` kazanır!
- Mühürlü Kader (Gelene Kadar Bilinmeyen Sürpriz):
  - Her `3` turda bir, haritadaki köşeler hariç (`0, 10, 20, 30` dışında) rastgele `1` kareye Mühürlü Kader bırakılır (aynı anda haritada en fazla `1` aktif Mühürlü Kader bulunur).
  - Üzerine gelen oyuncu açana kadar içinde ne olduğunu ne sahibi ne rakipler bilir; sesli okuyucu sadece `"Kare X üzerinde Mühürlü Kader var"` bilgisini verir.
  - Kareye inen oyuncu mührü kırdığında `15` farklı iyi/kötü/kaotik kader etkisinden `1` tanesi rastgele ve anında uygulanır, ardından sandık haritadan kalkar. (`Kare 7` ve `Kare 26` da `%50` ihtimalle normal kart yerine Mühürlü Kader açabilir.)
- Mevsim Döngüsü (`4` Turda `1` Değişir — Bahar -> Yaz -> Sonbahar -> Kış):
  - Bahar (1–4. Turlar): Piyade ve Okçu alımları `%20` ucuzdur; Arazi binaları `+10 Altın` ekstra gelir verir.
  - Yaz / Hasat (5–8. Turlar): Tüm Sahipsiz Kaleler ve Ticaret binaları tur başı `+15 Altın` fazla üretir; herkes `+5 Moral` kazanır.
  - Sonbahar / Fırtına (9–12. Turlar): Okçu Kulesi hasarları `1` azalır (`min 1`); Doğu Limanı (`11–19`) ve Kuşatma baskınları `+2` bonus hasar vurur.
  - Sert Kış (13–16. Turlar): Tüm zar atışları `-1` adım ilerler (`min 1`), Kale tamirleri `%25` pahalılaşır; ancak haritadaki tüm Surlar `+2 HP` sertleşir! (`17.` turda tekrar Bahar'a döner.)

---

## 7. TEKLİ VE TAKIMLI (`2v2`) KURALLAR + KAZANMA ŞARTLARI
- Desteklenen Modlar: `1v1` (Bot/Oyuncu), `3–4` Kişi Herkes Tek, `2v2` Takımlı.
- 2v2 Takım Kuralları:
  - Takım arkadaşları birbirinin Sur'larından ve Kalelerinden ücretsiz geçer.
  - Takım arkadaşının kalesine veya karesine düşen oyuncu `Altın/Asker` takviyesi bırakabilir veya kaleyi tamir edebilir.
  - Kalkan/Burç bölgeleri takımın iki Ana Kalesine de kalkan verir (veya ortak Kale modu seçilebilir).
- Kazanma & Kaybetme Şartları (Oda Ayarından Seçilebilir):
  1. Karargah / Kale Yıkımı (Varsayılan): Rakibin Karargah/Ana Kale canını (`castle_hp`) `0`'a indiren kazanır (`3–4` kişide son ayakta kalan, `2v2`'de rakip takımın kaleleri düştüğünde kazanılır).
  2. Tam Hakimiyet / Fetih Zaferi: Haritadaki `4` Sahipsiz Kaleden `4`'ünü (veya oda ayarında `3`'ünü) aynı anda ele geçirip `1` tam tur koruyan oyuncu/takım doğrudan kazanır!
  3. Çöküş / İflas Kuralı: Haritadaki `4` Kalenin tamamı kapıldıktan sonra bir oyuncunun elinde `0` Kale, `0` Arazi binası kalır ve Altını da `0`'a düşerse (borcunu da ödeyemezse) Krallığı çökmüş sayılır ve elenir.
  4. Krallık Puanı / Tur Sınırı (`hybrid`): Belirlenen tur (ör. `20` veya `30` tur) dolduğunda kimse yıkılmadıysa `Altın + Kale HP + Sahipsiz Kaleler + Ordu` puanı en yüksek olan kazanır.

---

## 8. ANTI-İSTİSMAR VE DENGE KURALLARI
1. Maksimum Sur Limiti & Arka Arkaya Sur Yasağı: Bir oyuncu haritada aynı anda en fazla `3` aktif Sur bulundurabilir ve 2 ardışık kareye peş peşe Sur dikilemez (haritanın tamamen kilitlenmesini önler).
2. Ordu Tavanı: Bir oyuncunun toplam askeri (`infantry + archer + cavalry + siege`) en fazla `25` olabilir.
3. Kalkan Tavanı: `castle_shield` en fazla `15` olabilir.
4. El Limiti: Elde maksimum `6` kart tutulabilir.
5. Sonsuz Barış Engeli: Bir maçta aynı iki taraf arasında arka arkaya en fazla `1` barış yapılabilir; bittikten sonra en az `2` tur geçmeden yeni barış önerilemez.
6. Zindan Fidye Tavanı: Demir Gardiyan pasifi veya Fidye Mektubu birleşse bile tek seferlik Zindan çıkış bedeli en fazla `120 Altın` olabilir.
7. Borç / Altın Yetmemesi Kuralı: Bir oyuncu geçiş vergisi, haraç veya cezayı ödeyecek Altına sahip değilse önce mevcut tüm Altınını verir; kalan her `15 Altın` borç için `1` asker kaybeder, askeri de yoksa eksik her `15 Altın` için Ana Kalesi `1 HP` hasar yer.

---

## 9. ODA KURUCUSU AYARLARI (`RoomConfig`)
- `mode`: `"1v1" | "ffa_3" | "ffa_4" | "team_2v2"`
- `win_condition`: `"castle_destroy" | "conquest_3_castles" | "hybrid"`
- `start_castle_hp`: `30 | 40 | 50`
- `dice_mode`: `"single_d6" | "double_2d6"`
- `diplomacy_enabled`: `true | false`
- `seasons_enabled`: `true | false`
- `bot_difficulty`: `"easy" | "medium" | "hard"`
- `bot_personality`: `"auto_by_hero" | "random" | "siege" | "warden" | "merchant" | "schemer" | "conqueror" | "chaos"`
- `turn_timer_sec`: `40 | 60 | 0` (`screen_reader_bonus_sec: 15` destekli)

---

## 9B. YAPAY ZEKÂ BOT KİŞİLİKLERİ (`6` FARKLI PROFİL)
Tekli veya eksik oyunculu odalarda her bot seçilen ya da Hükümdarına yakışan şu `6` profilden biriyle oynar:

1. Kuşatmacı (`siege` — Kızıl Koçbaşı / Ejderha Beyi):
   - Önceliği `Kuşatma Makinesi` (`siege`) üretmek ve `Kuşatma Atölyesi` kurmaktır.
   - Barış tekliflerini `%80` reddeder; rakip Surunu yıkmadan veya Kale canını düşürmeden durmaz.
2. Kale Muhafızı (`warden` — Demirhisar Lordu / Işık Azizesi / Ulu Mimar):
   - `Kalkan Burcu` karelerini ve `Okçu Kulesi` binalarını toplar, `3` aktif Sur limitini sürekli dolu tutar.
   - `Kalkan Duvarı` sinerjisini (`5+ Piyade, 3+ Okçu`) kurup rakibi yıpratarak kazanmaya oynar.
3. Tüccar / Banker (`merchant` — Hazine Düşesi):
   - `Sahipsiz Kale` ve `Ticaret Binası` odaklıdır; erken oyunda Barış Paktı teklif edip Altın biriktirir.
   - Kasası `350+ Altın` olduğunda paralı ordu ve İmza Kartıyla bitirici hamleyi yapar.
4. Entrikacı (`schemer` — Kuzgun Vezir / Siyah Gül / Demir Gardiyan):
   - `Gizli Hendek` tuzakları, `Zindan` kartları ve kart çalma/sabotaj hamlelerini kovalar.
   - Barış Paktı imzalayıp rakip zayıfladığı anda (özellikle `Kuzgun Vezir` ise cezasız) bozar!
5. Fetihçi Komutan (`conqueror` — Bora Şövalyesi / Kara Yelken Amiralı):
   - `25` ordu tavanına hızlı ulaşır, sürekli rakiple aynı karede `Meydan Çarpışması` arar.
   - Haritadaki `4` Sahipsiz Kaleden `3`'ünü tutup `Fetih Zaferi` ile maçı bitirmeye çalışır.
6. Kaos / Macera Avcısı (`chaos` — Kızıl Simyacı / Rastgele):
   - `Mühürlü Kader`, `Ejderha Geçidi`, `Simyacı Kulesi` ve `Kuşatma Kapısı` gibi sürprizli kareleri hedefler.
   - Konsey ikilemlerinde her zaman yüksek risk / yüksek ödül şıkkını seçer.

- Zorluk Seviyeleri: `easy` (`%30` hatalı/rastgele hamle), `medium` (kişiliğine sadık standart oyun), `hard` (Mevsim döngüsüne göre önlem alır, `2v2`'de takım arkadaşına aktif Altın/Asker bırakır).

---

## 10. SADE MOBİL EKRAN DÜZENİ & GÖRME ENGELLİ ERİŞİLEBİLİRLİĞİ
- 4 Bloklu Tek Dokunuş Ekran (Sürükle-Bırak Yok):
  1. Üst Blok (Krallık Özeti): `Kare Konumun | Ana Kale HP & Kalkan | Altın & Taş | Ordu (Piyade/Okçu/Süvari/Kuşatma) | Moral`.
  2. Orta Blok (Tahta Görünümü & Önündeki Yol): Bulunduğun kare ve önündeki `1–6` (veya `2–12`) kare listelenir — özellikle Sur olan kareler net vurgulanır (`Kare 14: Taş Sur - Rakip`).
  3. Aksiyon Butonları: `Zar At`, `Kart Kullan`, `Sur / Yapı İnşa Et`, `Diplomasi / Barış`, `Turu Bitir`.
  4. Alt Blok (Elindeki Kartlar): Büyük dikey kart listesi; tek dokunuşla açıklama + oyna butonu.
- 2 Parmak Kısayolları:
  - `2 Parmak Yukarı`: Önündeki `6` karedeki Sur, Kale ve Rakipleri okur.
  - `2 Parmak Aşağı`: Kendi Kale, Ordu, Moral, Altın/Taş ve Aktif Surlarını okur.
  - `2 Parmak Sola`: Son `3` hamleyi ve Konsey kararını okur.
  - `2 Parmak Sağa`: Tüm rakiplerin Kale HP ve Sahipsiz Kale sahipliğini okur.
- Ayırt Edici Ses İpuçları: Sur'a çarpma tok taş/ahşap sesi, Koçbaşı kırılma sesi, Kale kuşatma borusu, Konsey mühür sesi, Barış anlaşması parşömen sesi, Altın toplama sesi.
