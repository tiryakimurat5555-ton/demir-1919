# HIRSIZ POLİS — Gerçek Zamanlı Hırsız–Polis Motoru (Ana Motor)

> Tür: Gerçek Zamanlı Asimetrik Kovalama (Kart Yok, Zar Yok)
> Amaç: Hırsızın 3 şeritli + 3 kollu yolda sesle yön bularak kaçması; Polisin ise hem kovalayıp hem önden barikat, trafik yönlendirme ve helikopterle yol kesmesi.
> Bağlı Dosyalar: `06a_araclar_ekipman_ve_olaylar.md` | `06b_uc_kollu_harita_ve_bolgeler.md` | `06c_ses_motoru_tasarim_ve_komutlar.md`

---

## 1. TEMEL GERÇEK ZAMANLI DÖNGÜ (`20 Hz` Simülasyon / `60 FPS` Ses)
Oyun tamamen gerçek zamanlı akar; tur bekleme, kart çekme veya zar atma yoktur:
- Kaçış Hedefi: Hırsız `0 m` noktasından başlar ve `12,000 m` (`12 km` Güvenli Bölge) hattına ulaşmaya çalışır (`~220 km/s` ortalama hızla `~3–3.5` dakikalık tempolu kovalamaca).
- Başlangıç Mesafesi: Polis Hırsızın `180 m` gerisinden başlar. Bu mesafe Hırsıza kaçış payı, Polise ise önden hazırlık yapma zamanı verir.
- Yakalama (Busted) Koşulları:
  1. Polis Hırsızın `<= 12 m` mesafesinde kesintisiz `4.0` saniye tutunursa (`Takedown Sayacı`) Hırsız yakalanır.
  2. Hırsızın `Gövde HP` değeri `0`'a düşerse araç durur ve Polis kazanır.
  3. Polis `HP`'si `0` olursa polis aracı devre dışı kalır ve `8` saniye sonra `220 m` geriden yedek ekip olarak tekrar takibe katılır.

---

## 2. KONTROLLER (BASİT, TEK DOKUNUŞ & KLAVYE DOSTU)
Sürükle-bırak veya karmaşık direksiyon açısı yoktur; her iki rol de 3 şerit (`0: Sol`, `1: Orta`, `2: Sağ`) üzerinde akar:

### 2.1 Hırsız (Kaçan) Kontrolleri
- Şerit Değiştirme (`Sol / Sağ` dokunuş veya ok tuşu): `0.28 sn` içinde komşu şeride geçer.
- Gaz / Fren (`Yukarı / Aşağı` veya 3 Kademeli Hız Modu):
  - `Tam Gaz (100%)`: Maksimum hıza tırmanır, motor devri yükselir, Nitro dolar.
  - `Kontrollü Seyir (70%)`: Viraj ve barikat öncesi güvenli manevra hızı.
  - `Fren / El Freni Drift (35%)`: Sert dönüşlerde veya son anda barikattan kaçarken hız kesip keskin şerit değiştirir (lastik sesi çıkarır, ek Nitro doldurur).
- Aksiyon Butonları (2 Büyük Buton):
  - `Nitro Patlaması`: `3.5 sn` boyunca `+38 km/s` hız artışı ve motor üst devir patlaması.
  - `Savunma / Tuzak`: Seçilen aracın özel ekipmanını (`Yağ Sızıntısı`, `Duman Perdesi`, `Şok Tamponu`) arkaya bırakır.

### 2.2 Polis (Kovalayan & Operasyon Yöneten) Kontrolleri
Polis hem kendi aracını 3 şeritte sürer hem de dolan `Operasyon Enerjisi` (`0–100`, saniyede `+8` dolar) ile Hırsızın önüne hazırlık kurar:
- `Barikat Kur` (`35 Enerji`): Hırsızın `400 m` ilerisindeki `2` şeride metal/beton barikat yerleştirir (`1` şerit mutlaka açık bırakılır!).
- `Çivili Kapan At` (`30 Enerji`): `300 m` ilerideki seçilen `1` şeride kapan bırakır; Hırsız basarsa `4.0 sn` hızı `%45` düşer ve `-15 HP` alır.
- `Trafik Yönlendirme` (`25 Enerji`): Karşıdan gelen sivil kamyon veya yoğun trafik konvoyunu seçilen şeride kaydırır.
- `Helikopter & Spot` (`50 Enerji`): `12 sn` boyunca tepeden takip başlatır; Hırsızın seçtiği yol kolunu anında bildirir ve Hırsızın gizlenmesini engeller.

---

## 3. 3 ŞERİT + 3 KOLLU DİNAMİK ROTA SEÇİMİ (`Fork` Sistemi)
Yol sadece düz bir 3 şerit değildir; her `2,000 m`'de bir (`2000, 4000, 6000, 8000, 10000 m`) yol 3 ayrı kola (`Sol Kol | Orta Kol | Sağ Kol`) ayrılır:
- Yol ayrımına `250 m` kala (`~4.5 sn` önceden) sesli anons ve 3D stereo ipucu başlar:
  - Örn: `Yol Ayrımı 250 metre! Sol: Dar Ara Sokak | Orta: Geniş Otoyol | Sağ: Yankılı Tünel.`
- Hırsız yol ayrımı noktasında hangi şeritteyse (`Sol / Orta / Sağ`) otomatik olarak o kola girer!
- Kol Özellikleri:
  - `Sol Kol (Ara Sokak / Şantiye)`: Helikopter takibini keser, dar olduğu için polis yanına gelemez; ama hız tavanı `-25 km/s` düşer ve keskin virajlar vardır.
  - `Orta Kol (Ana Otoyol)`: En yüksek hız (`+15 km/s` bonus), bol Nitro rampası; ama Polis barikatları en kolay burada kurulur.
  - `Sağ Kol (Tünel / Liman / Köprü)`: Polis telsiz bağlantısını `6 sn` zayıflatır (polis erken barikat kuramaz); ancak içeride trafik ve dar duvar çarpma riski vardır.
- Polis Dengesi: Hırsız bir kola sapınca Polis de aynı kolu seçebilir veya telsizle diğer kollara destek ekip yönlendirip çıkışta pusu kurabilir.

---

## 4. ÇARPIŞMA, HASAR & GERÇEK ZAMANLI DURUM MODELİ (`ChaseState`)
- Metal / Beton Barikat Çarpması: Hırsız açık şeridi bulamayıp barikata dalarsa `-22 HP` alır, hızı `%50` düşer (`2.5 sn` toparlanma) ve barikat parçalanır.
- Trafik / Kamyon Sürtünmesi: `-14 HP` ve `%30` hız kaybı.
- Polis Borda Teması (Yan Yana Sürtünme): Her çarpışmada hız farkına göre `8–15 HP` hasar ve geri sekme.
- Veri Yapısı (`ChaseState`):
  - `tick_hz: 20`, `elapsed_sec`, `thief_dist_m`, `police_dist_m`, `gap_m`
  - `thief: { lane: 0|1|2, speed_kmh, rpm_hz, gear: 1..5, hp, nitro: 0..100, throttle: 0..1, drift_active }`
  - `police: { lane: 0|1|2, speed_kmh, rpm_hz, hp, op_energy: 0..100, heli_timer, takedown_timer }`
  - `active_hazards: [{ id, type, dist_m, lane, pan }]`
  - `current_zone`, `next_fork_dist_m`, `fork_options[3]`

---

## 5. ODA AYARLARI (`RoomConfig`) & ERİŞİLEBİLİRLİK DENGESİ
- `mode`: `"thief_vs_ai_police" | "police_vs_ai_thief" | "pvp_online"`
- `target_distance_m`: `8000 | 12000 | 16000` (Kısa: `8 km`, Standart: `12 km`, Uzun: `16 km`)
- `start_gap_m`: `150 | 180 | 220`
- `difficulty`: `"easy" | "normal" | "hard"`
- `audio_cue_lead_sec`: `2.5 | 3.5 | 4.5` (Engel ve yol ayrımı seslerinin kaç saniye önceden duyurulacağı — görme engelli oyuncular için varsayılan `3.5 sn`).
- `engine_sound_mode`: `"combustion_v8" | "electric_vjjj" | "muscle_v8" | "supercar"`
- `air_audio_mode`: `"realistic_rev" | "cinematic_wind_focus"` (Rampadan uçuşta motorun serbest devir fırlaması veya kısılıp tamamen uçuş rüzgarına odaklanması)
- `verbosity`: `"short" | "detailed"`

---

## 6. OLASI DURUMLAR, POLİS & HIRSIZ HAREKET KARAR MATRİSİ

### 6.1 Polis Nasıl Hareket Eder? (Mesafe & Duruma Göre)
- Mesafe `> 250 m` (Geride Kalma / Hazırlık Modu):
  - Polis aracı `%10` yakalama hızı desteği alır ve enerjisini kovalamadan çok önden yol kesmeye harcar: `400 m` ileriye `Barikat` kurar, `Trafik Yönlendirme` yapar veya yaklaşan `3` kollu yol ayrımı öncesinde `Helikopter Spotu` açar.
- Mesafe `40 – 250 m` (Aktif Takip Modu):
  - Polis, Hırsızın şerit değişimini `0.6 sn` reaksiyon gecikmesiyle izler; ön şeride `300 m` ileriden `Çivili Kapan` bırakır.
  - Mesafe `<= 80 m`'ye inince ilk fırsatta `EMP Devre Kilidi` atarak Hırsızın Nitro ile kaçmasını engellemeye çalışır.
- Mesafe `<= 40 m` (Yakın Temas & PIT Manevrası):
  - Polis Hırsızın yan şeridine veya tam arkasına oturur, `<= 12 m` mesafede `4.0 sn` tutunup `Takedown` sayacını doldurmaya ya da yan şeritten çarpıp barikata sıkıştırmaya çalışır.
- Polis İçin Olası Özel Durumlar:
  - Hırsız `Yağ Sızıntısı` veya `Duman Perdesi` bırakırsa -> Polis şeridi değiştirmemişse `2.5 sn` savrulur ve şerit takibini kaybeder.
  - Hırsız `Tünel` koluna girerse -> Telsiz `6 sn` zayıflar; Polis yeni barikat/kapan kuramaz, yalnızca kendi aracını sürerek takip eder.
  - Hırsız `Ara Sokak` / `Liman` koluna saparsa -> Helikopter spotu kesilir; Polis ya aynı kola dalar ya da çıkış noktasına `Çift Ekip Pusu` kurar.
  - Polis `HP = 0` olursa -> Yıkım efektiyle devre dışı kalır ve `8 sn` sonra `220 m` geriden yedek polis ekibi olarak takibe yeniden girer.

### 6.2 Hırsız Nasıl Hareket Eder? (Mesafe & Duruma Göre)
- Mesafe `> 160 m` (Rahat Kaçış / Rota Yönetimi):
  - `Kontrollü Seyir (70%)` veya `Tam Gaz (100%)` ile ilerler; `3.5 sn` önceden gelen stereo pan uyarılarına göre barikat ve kamyonlardan boş şeride kaçar, yoldaki `Nitro` / `Tamir` kapsüllerini toplar.
- Mesafe `<= 40 m` (Yakın Tehlike / Savunma):
  - Polisin `PIT` yan darbesinden kaçmak için `Drift` ile hızlı şerit değiştirir, `Yağ / Duman` tuzağını bırakır ve `Nitro Patlaması` ile `<= 12 m` yakalama sayacını sıfırlar.
- `3` Kollu Yol Ayrımı (`Fork`) Kararları:
  - `HP < 45` ise: `Yeşil Çayır & Benzinlik` koluna sapıp `+20 HP` tamir ve `+25 Nitro` alır.
  - `Helikopter` tepedeyse: `Dar Ara Sokak` veya `Tünel` kolunu seçip spot ışığını bozar.
  - `Polis` çok gerideyse ve `Nitro >= 40` ise: `Otoyol` veya `Kırık Köprü Rampası` üzerinden uçarak hem hızlanır hem barikatı atlar.
- Hırsız İçin Olası Özel Durumlar:
  - `Barikata` veya `Kamyona` çarparsa -> `-22 / -14 HP` hasar ve `2.5 sn` toparlanma penceresi; hemen ardından `Tamir` veya `Nitro` ile hızı geri toplar.
  - `Çivili Kapana` basarsa -> `4 sn` `%45` yavaşlar; bu sürede şerit değiştirerek Polisin yanına gelip sıkıştırmasını engellemeye çalışır.
  - `EMP` yerse -> `5 sn` Nitro ve özel ekipman kilitlenir; sadece `Fren + Drift` ile hayatta kalmaya odaklanır.
  - `Rampa / Havada Uçma` anında -> Havadayken şerit değişimi kilitlenir; yere iniş darbesinden hemen sonra yönünü toparlayıp tam gaza devam eder.
