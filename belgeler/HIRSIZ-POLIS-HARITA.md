# HIRSIZ POLİS — 3 Kollu Dinamik Harita, Bölgeler & Ambiyanslar

> Not: şartnamedeki hazır ses dosyası listesi buradan çıkarıldı. O dosyalar başka bir oyunundur, uygulamada kullanılmaz; bütün sesler araclar/stable-audio/hirsiz.txt ve hirsizdongu.txt tariflerinden bizim ürettiklerimizdir.

> Bağlı Motor: `06_polis_kacis_motor.md`
> Kapsam: 12,000 m (12 km) Rota | 6 Bölge | 5 Adet 3 Kollu Yol Ayrımı (`Fork`) | Ambiyans & Yüzey Etkileri

---

## 1. BÖLGELER VE 3 KOLLU ROTA AĞACI (`0 m -> 12,000 m`)
Rota `6` ana etaptan oluşur; her `2,000 m`'de yol `Sol / Orta / Sağ` olmak üzere `3` kola ayrılır ve `600 m` sonra tekrar ana hatta birleşir.
- Rastgele Harita Kuralı (`Shuffle`): Aşağıdaki etap ve kollar şablon havuzudur; her maç başında ara etapların (`Etap 2–5`) sırası, her yol ayrımında (`Fork #1–5`) `3` kolun hangi şeride (`Sol / Orta / Sağ`) geleceği ve `7` ambiyans/tehlike paketinden hangilerinin çıkacağı rastgele karıştırılır! Böylece hiçbir maç aynı sırayla gelmez.

1. Etap 1 (`0 – 2,000 m`) — Şehir Merkezi Başlangıcı:
   - `2,000 m` Yol Ayrımı #1:
     - `Sol Kol`: Dar Ara Sokak (Helikopter kör olur, `Max Hız -25 km/s`, keskin dönüş drifti).
     - `Orta Kol`: Geniş Bulvar (Standart hız, orta trafik).
     - `Sağ Kol`: Şantiye Geçidi (Tek şerit kapalı, çarpışmada metal tabela/koni sesi).
2. Etap 2 (`2,000 – 4,000 m`) — Çevre Yolu & Köprüler:
   - Ambiyans: Rüzgar + açık yol uğultusu.
   - `4,000 m` Yol Ayrımı #2:
     - `Orta Kol`: Ana Otoyol (`+15 km/s` hız bonusu, Polis barikat kurmaya en uygun yer).
     - `Sağ Kol`: Kıyı Yan Yolu (Sağ şeritte `+30 Nitro` ikmal noktası).
3. Etap 3 (`4,000 – 6,000 m`) — Tünel Kompleksi:
   - `6,000 m` Yol Ayrımı #3:
     - `Orta Kol`: Çift Şeritli Ana Tünel (Polis telsizi `6 sn` zayıflar, yeni barikat kurulamaz).
     - `Sağ Kol`: Servis Çıkışı (Tünelden erken çıkış, `1` adet keskin viraj drifti).
4. Etap 4 (`6,000 – 8,000 m`) — Yağmurlu Fırtına & Dağ Geçidi:
   - Zemin: Islak asfalt — drift süresi `%30` uzar, Nitro daha hızlı dolar.
   - `8,000 m` Yol Ayrımı #4:
     - `Orta Kol`: Hızlı Ekspres Hat (`+20 km/s`, karşı şerit kamyon riski).
5. Etap 5 (`8,000 – 10,000 m`) — Son Barikat Hattı:
   - Ambiyans: Yoğun polis sireni + helikopter devriyesi.
   - `10,000 m` Yol Ayrımı #5 (Final Seçimi):
     - `Sol Kol`: Konteyner Limanı (Helikopteri tamamen atlatır, `2` keskin dönüş).
     - `Orta Kol`: Ana Otoban Çıkışı (En kısa yol ama Polis barikatı garanti çıkar).
     - `Sağ Kol`: Kırık Köprü Rampası (Nitro `>= 40` ise üzerinden uçup barikatı atlar!).
6. Etap 6 (`10,000 – 12,000 m`) — Güvenli Bölge Kaçışı:
   - Son `2,000 m` düz ve yüksek tempolu final koşusu; Polis `Operasyon Enerjisi` `%25` hızlı dolar, Hırsız `12,000 m` çizgisini geçerse kaçış tamamlanır!

---

## 2. SESLİ YOL AYRIMI & ENGEL UYARI ZAMANLAMASI
Görme engelli oyuncunun ekrana bakmadan karar verebilmesi için tüm uyarılarda sabit ses ön-süresi (`audio_cue_lead_sec`, varsayılan `3.5 sn`) uygulanır:
- Engel / Barikat Uyarısı (`T - 3.5 sn`): Engelin bulunduğu şerit stereo pan ile duyurulur (`Sol / Orta / Sağ`), açık şerit sessiz bırakılır veya hafif yön ziliyle işaretlenir.
- Yol Ayrımı Anonsu (`250 m` kala): Tek cümlede 3 kolun kısa özeti okunur; oyuncu seçmek istediği kolun şeridine (`Sol`, `Orta`, `Sağ`) geçer.

---

## 3. 6 ÖZEL AMBİYANS PAKETİ & ORTAMA ÖZEL ENGEL/DURUMLAR
Yol ayrımları veya harita teması (`RoomConfig.biome`) seçildiğinde, o bölgenin ambiyansına özgü dinamik engeller ve tehlike sesleri devreye girer:

1. Fabrika & Liman (`Norway`):
2. Kanyon, Çığ & Heyelan (`Himalaya / India`):
3. Askeri Üs & Hangar (`San Diego`):
4. Çöken Köprü & Mağara (`Cairo`):
5. Buz Gölü & Gayzer (`Greenland`):
6. Sahil, Orman & Tren Geçidi (`Singapore / Chicago`):
7. Şehir & Otoban Trafik Geçiş Paketi (`City / Highway`):
   - Otoban Geçiş Efektleri (Stereo `pan_start -> pan_end` ile yandan vınlama):
