# HIRSIZ POLİS — Ses Motoru, DSP Komutları, Tasarım & Metinler

> Not: şartnamedeki hazır ses dosyası listesi buradan çıkarıldı. O dosyalar başka bir oyunundur, uygulamada kullanılmaz; bütün sesler araclar/stable-audio/hirsiz.txt ve hirsizdongu.txt tariflerinden bizim ürettiklerimizdir.

> Bağlı Motor: `06_polis_kacis_motor.md`
> Amaç: Yapay zeka geliştiricinin doğrudan kodlayabileceği canlı ses sentezleyici, FFmpeg/DSP komutları ve erişilebilirlik metinleri.

---

## 1. CANLI FREKANS-KİLİTLİ MOTOR SENTEZLEYİCİ (`Pitch-Locked Engine Synth`)
Oyun motoru sabit tek bir motor sesi çalmak yerine, gerçek zamanlı `speed_kmh` / `rpm_hz` değerine göre `Motor_Sesleri` katmanlarını şu kuralla sentezler:

### 1.1 Katman Hazırlama & F0 Ölçümü (Başlangıç Pipeline)
2. Her parçanın gerçek temel frekansı (`F0`) FFT + parabolik tepe interpolasyonu (`60–450 Hz`) ile ölçülür ve küçükten büyüğe sıralanır.
     `seg 01 (139.97 Hz)`, `seg 02 (154.56 Hz)`, `seg 05 (175.34 Hz)`, `seg 06 (185.47 Hz)`, `seg 04 (195.85 Hz)`, `seg 07 (217.57 Hz)`, `seg 08 (229.15 Hz)`, `seg 18 (247.77 Hz)`, `seg 19 (269.88 Hz)`.
   - Not: `seg 20` (`158.78 Hz` ana frekans, `318 Hz` harmonik) ve elektrik vızıltılı (`whine > 2.0`) parçalar benzinli merdivene karıştırılmaz; aksi halde "VTEC nota zıplaması" olur.

### 1.2 Gerçek Zamanlı Frekans Kilitleme (Zero-Jump Blending)
- `f_target(t)`: Anlık hız ve vitese göre `126 Hz` (rölanti) ile `285 Hz` (tam gaz/nitro) arasında kosinüs yumuşatmalı hedef frekans.
- Aktif İki Katman Seçimi: `f_nodes` içinde `f_prev <= f_target <= f_next` aralığındaki iki komşu katman seçilir.
- Frekans Kilitleme Formülü:
  - `rate_prev = f_target / f_prev`
  - `rate_next = f_target / f_next`
  - `u = (f_target - f_prev) / (f_next - f_prev)`
  - `w_prev = cos(0.5 × pi × u)`, `w_next = sin(0.5 × pi × u)`
  - Her iki katman da ××birebir aynı `f_target` frekansına kilitli×× çaldığı için geçişlerde çift-nota sıçraması sıfırdır.

### 1.3 Çevrimdışı Ses Üretimi & FFmpeg Komut Şablonu
- Mono `44100 Hz` PCM'e açma:
- Yumuşak Master Limiter (Kırpma Önleyici):
  `stereo = tanh(stereo × 1.15) × 0.86`

---


- Polis Siren & Telsiz:
- Barikat, Engel & Çarpışma:
  - Lastik, Fren, Drift & Nitro:
- Trafik & Ambiyans:
  - Bölgeye Özel Ambiyans & Tehlikeler:
  - Yakalanma, Sayaç & Bitiş Efektleri:

---

## 3. 3D STEREO PAN & GÖRME ENGELLİ ERİŞİLEBİLİRLİK TASARIMI

### 3.1 Stereo Konumlandırma Formülü
- Şerit Pan Değerleri (`pan` in `[-1.0, +1.0]`):
  - `Sol Şerit (0)`: `pan = -0.75`
  - `Orta Şerit (1)`: `pan = 0.00`
  - `Sağ Şerit (2)`: `pan = +0.75`
- Eşit Güçlü Pan Yasası (`Equal-Power Pan`):
  - `angle = (pan + 1.0) × (pi / 4.0)`
  - `gain_L = cos(angle)`, `gain_R = sin(angle)`
- Mesafe Ses Seviyesi: `dist_gain = clamp(1.0 - (hazard_dist_m / lead_dist_m), 0.12, 1.0)`.
- Yaklaşan Kamyon / Geçiş: `pan_start -> pan_end` (ör. `+0.85 -> -0.85`) ile hız hissi verilir.

### 3.2 Dokunmatik & TalkBack/VoiceOver Düzeni (4 Ekran Akışı)
- Tüm butonlar en az `48×48 dp` dokunma alanına sahiptir; renk tek başına bilgi taşımaz (her durum ikon + yazılı etiketle verilir). Anlatım detayı (`verbosity`): `Kısa` (sadece sayı/yön) veya `Detaylı` (tam telsiz cümlesi).
- 4 Ana Ekran:
  1. Lobi & Masa Başlatıcı (`RoomConfig`): Mod (`1v1 / PvP`), Mesafe (`8 / 12 / 16 km`), Başlangıç Farkı, Zorluk, `audio_cue_lead_sec`, `air_audio_mode`, `verbosity`.
  2. Rol & Araç/Ekipman Seçimi: `4` Hırsız veya `4` Polis aracından biri seçilir (odaklanınca motor sesi kısa `1.5 sn` önizleme çalar!) + Hırsız için `3` ekipman slotu belirlenir.
  3. Canlı Sürüş & Operasyon Ekranı (3 Büyük Bölge):
     - Üst Çubuk (Odak 1): `Mesafe: 5,450 / 12,000 m | Polis Farkı: 140 m | Araç HP: 98 | Nitro: 75%`.
     - Orta Dokunmatik Alan (Odak 2): Ekranın sol yarısı `Sola Şerit Değiştir`, sağ yarısı `Sağa Şerit Değiştir`, dikey kaydırma `Gaz / Fren`.
     - Alt Aksiyon Barı (Odak 3): `Nitro Patlat` ve `Özel Ekipman` (Polis modunda `Barikat`, `Kapan`, `Trafik`, `Helikopter`, `EMP`, `Pusu`).
  4. Maç Sonu & İstatistik Ekranı: Kazanan, bitiş sebebi (`Takedown / HP=0 / 12 km Kaçış`), toplam süre, aşılan barikat, yıkılan polis sayısı.
- 2 Parmak Kısayolları:
  - 2 Parmak Yukarı: `Polis mesafesi ve önündeki en yakın engel şeridi`.
  - 2 Parmak Aşağı: `Hız, vites, HP ve Nitro/Enerji durumu`.
  - 2 Parmak Sola/Sağa: `Aktif bölge ve yaklaşan 3 kollu yol ayrımı bilgisi`.

---

## 4. EYLEM, YETENEK & OLAY ANONS METİNLERİ (OYUNCU & KARŞIT)

1. Barikat Kuruldu:
   - Polis: `Barikat 400 metre ilerideki iki şeride kuruldu!`
   - Hırsız (Sesli Uyarı): `Dikkat! İleride barikat kuruldu — [Açık Şerit Adı] şeridi açık!`
2. Barikata Çarpma:
   - Hırsız: `Barikata çarptın! -22 HP ve hız kaybı.`
   - Polis: `İsabet! Hırsız barikata girdi, aradaki fark kapanıyor!`
3. Çivili Kapan:
   - Polis: `Çivili kapan [Şerit] şeridine bırakıldı.`
   - Hırsız (Basınca): `Lastikler kapana girdi! -15 HP ve 4 saniye yavaşlama!`
4. Trafik Yönlendirme:
   - Polis: `Trafik yönlendirildi: Kamyon konvoyu [Şerit] şeridine sürüldü.`
   - Hırsız: `Dikkat! [Şerit] şeridinden karşı yön kamyonu geliyor!`
5. Helikopter Spotu:
   - Polis: `Helikopter spotu kilitlendi (12 sn); Hırsız [Kol Adı] koluna saptı!`
   - Hırsız: `Uyarı! Tepende polis helikopteri var — Ara Sokak veya Tünele gir!`
6. EMP Devre Kilidi:
   - Polis: `EMP ateşlendi! Hırsızın Nitro ve ekipmanı 5 saniye kilitlendi.`
   - Hırsız: `Sistem kilidi! Nitro ve özel ekipman 5 saniye devre dışı.`
7. Çift Ekip Pusu:
   - Polis: `Yol ayrımı çıkışına Çift Ekip Pusu kuruldu!`
   - Hırsız: `İleride çift taraflı siren uyarısı — çıkışta pusu var!`
8. PIT Darbesi, Polis Yıkma & Yedek Ekip:
   - PIT Teması: `Yan darbe! Polis aracı bordana çarptı (-10 HP).` / Polis: `PIT teması başarılı!`
   - Polis Yıkma: `Polis aracı devre dışı bırakıldı!` / Polis: `Araç hasar aldı, 8 saniye sonra yedek ekip devreye giriyor.`
9. Hırsız Özel Yetenek & Ekipmanları:
   - Nitro Patlaması: `Nitro ateşlendi! +38 km/s hız artışı.` / Polis: `Hırsız Nitro bastı, mesafe açılıyor!`
   - Duman / Yağ: `Tuzak bırakıldı! Takip eden polis savruldu.` / Polis: `Yolda yağ/duman var, 2.5 sn savrulma!`
   - Sessiz Kaçış: `Sessiz mod aktif (4 sn): Motor sesi ve spot takibi kesildi.` / Polis: `Hedef sinyali geçici olarak kayboldu!`
   - Barikat Kıran / Şok Tamponu: `Zırhlı tampon aktif: Darbe hasarı engellendi.` / Polis: `Hırsız zırhlı tamponla barikatı yarıp geçti!`
   - Sahte Telsiz Karıştırıcı: `Telsiz karıştırıldı: Polis kurulumları 5 sn gecikecek.` / Polis: `Telsiz paraziti! Ön hat komutları 5 sn kilitlendi.`
   - Acil Tamir / Nitro Yükleme: `Acil onarım (+20 HP) / Aşırı yükleme (+45 Nitro) tamamlandı.`
   - Kestirme Rampa: `Rampa atlayışı! Barikatın üstünden hasarsız geçildi.` / Polis: `Hırsız rampadan uçup barikatı atlattı!`
10. Dinamik Yol & Bölge Tehlikeleri:
    - Çığ / Heyelan (`Himalaya`): `Uyarı! [Şerit] şeridine çığ ve kaya düşüyor!`
    - Çöken Köprü (`Cairo`): `[Şerit] şeridinde köprü çöküyor — sağlam şeride geç!`
    - Gayzer Fırlatması (`Greenland`): `Gayzer patladı! Araç 1.4 sn havaya fırladı.`
    - Fabrika Kapısı (`Norway`) / Hemzemin Tren (`Chicago`): `İleride kapanan kapı / yaklaşan tren var — zamanlamanı ayarla!`
11. Yol Ayrımı (`Fork`) Seçimi:
    - Hırsız: `[Sol/Orta/Sağ] kola girildi: [Bölge Adı].`
    - Polis (Spot açıksa): `Hırsız [Kol Adı] koluna girdi!` / (Spot kapalıysa): `Hırsız yol ayrımında izini kaybettirdi, kol seç!`
12. Yakalama / Kaçış Sonucu:
    - Yakalama: `YAKALANDIN! Polis 12 metre içinde tutunup aracı durdurdu.` / Polis: `OPERASYON BAŞARILI! Kaçan araç durduruldu.`
    - Kaçış: `KAÇIŞ TAMAMLANDI! 12,000 metre güvenli bölgeye ulaştın.` / Polis: `Hedef güvenli bölgeye kaçtı, takip başarısız.`
