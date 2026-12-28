# KIYAMET MEYDANI — Tasarım, 3D Arena Sesi & Tüm Anons Metinleri

> Bağlı Motor: `07_tapinak_takibi_motor.md`

---

## 1. TASARIM & GÖRME ENGELLİ ERİŞİLEBİLİRLİĞİ (TAP-ONLY)
- Sürükle-bırak yok; tüm butonlar en az `48×48 dp`. Renk tek başına bilgi taşımaz (ikon + yazılı etiket).
- 4 Ana Ekran:
  1. Lobi & Masa Başlatıcı (`RoomConfig`): Mod (`Kahraman vs AI Boss / Boss vs AI Kahraman / Online PvP / Dalga Hayatta Kalma`), Arena (`Normal / Platformlar / Çatlak Sütunlar / Kızgın Ocak / Camlaşmış Sırt / Yıldırım Düzlüğü / Fısıldayan Sıkılık`), Zorluk, `parry_window_ms` (`280 / 380 / 500 ms`), `verbosity` (`Kısa / Detaylı`).
  2. Taraf, Karakter & Özellik Seçimi: `10` İyi Kahraman veya `10` Kötü Boss + `İmza 1 (A/B)` + `Ulti (A/B)` + `1` Dövüş Tarzı + `2` Ortak Arena Ekipmanı + `1` Karakter Rünü seçilir (`1.5 sn` ses önizlemesi).
  3. Canlı Arena Ekranı:
     - Üst Çubuk: `Faz 1/2/3 | Kahraman HP & Stamina | Boss HP & Kırılabilir Parçalar | Mesafe`.
     - Üst Yön Tuşları: `Sola Adım`, `Sağa Adım`, `Yakınlaş / Zıpla`, `Uzaklaş / Eğil`.
     - Alt Savaş Barı: `Hızlı Vuruş`, `Alan Etkili Vuruş (AoE)`, `Kalkan / Parry`, `İmza 1`, `İmza 2`, `Ulti`, `Ekipman 1/2`.
  4. Maç Sonu Ekranı: Kazanan, bitiş süresi, yapılan toplam `Parry` sayısı, kırılan Boss parçası sayısı.
- 2 Parmak Kısayolları:
  - 2 Parmak Yukarı: `Boss'un baktığı yön, aktif saldırı uyarısı ve mesafe`.
  - 2 Parmak Aşağı: `Kahraman HP, Stamina, Ulti, Boss HP ve kalan parça direnci`.
  - 2 Parmak Sola/Sağa: `Aktif arena mekaniği ve çevre olayı`.

---

## 2. 3D STEREO ARENA SESİ & PARRY ZAMANLAMASI
1. Yönlü Saldırı Uyarısı (`Telegraph`):
   - `Sol`: `pan = -0.85` | `Orta/Ön`: `pan = 0.00` | `Sağ`: `pan = +0.85`.
   - Yükseklik: `Zıpla` gereken yer süpürmesi alçak bas ses + yükselen bip; `Eğil` gereken yüksek savurma tiz vınlama + alçalan bip.
2. Kusursuz Blok (`Parry`) İşareti:
   - Tam darbe anına (`0.38 sn` pencere) girildiğinde keskin metal/kristal parlama sesi çalar — `Kalkan / Parry` basılırsa ağır metalik çınlama (`CLANG!`) patlar.
3. Parça Kırma & Faz Geçişi:
   - Parça kırıldığında ağır zırh parçalanma sesi; `Faz 2` ve `Faz 3` geçişlerinde kükreme + nabız hızlanması.

---

## 3. EYLEM, PARRY, PARÇA KIRMA & GENEL ANONS METİNLERİ
- `Parry` Başarılı: `KUSURSUZ PARRY! Saldırı geri sekti — Boss 2.5 sn sersemledi, sonraki vuruşun 2.2x kritik!` / Boss: `Saldırın geri püskürtüldü! 2.5 sn sersemledin!`
- Normal Blok / İsabet: `Saldırı kalkanla karşılandı (%50 hasar azaltıldı).` | `Boss saldırısı isabet etti: -[X] HP!`
- `AoE` Alan Etkili Vuruş: `Alan Vuruşu! Yakındaki hedeflere ve 2 Boss parçasına birden hasar verildi.`
- Parça Kırma:
  - `Zırh Kırıldı`: `BOSS ZIRHI PARÇALANDI! Artık kalıcı +25% fazla hasar alıyor!`
  - `Uzuv Kırıldı`: `BOSS UZVU KIRILDI! Ağır süpürme saldırısı devre dışı kaldı!`
  - `Çekirdek Kırıldı`: `BOSS ÇEKİRDEĞİ KIRILDI! Öfke Ultisi 2x yavaş doluyor!`
- Faz Geçişi & Bitiş: `DİKKAT! Boss Faz [2/3] Öfke Moduna geçti!` | İyi Zafer: `ARENA ŞAMPİYONU! Boss düşürüldü!` | Kötü Zafer: `ARENA HÂKİMİ! Kahraman yenildi!`

---

## 4. 10 İYİ KAHRAMAN YETENEK & KARŞIT METİNLERİ
1. Kırağı Nişancısı: `Buz Oku Boss'u yavaşlattı!` / `Geri Sıçrama!` / `ULTİ — Buzul Yağmuru (140 AoE + Donma)!` | Karşıt: `Buz oku ve dondurucu yağmur isabet etti!`
2. Güneş Muhafızı: `Kalkan Çarpması Boss'un hazırlığını bozdu!` / `Güneş Parlaması kör etti!` / `ULTİ — Adalet İnişi!` | Karşıt: `Kalkan darbesiyle sarsıldın!`
3. Gece Yürüyeni: `Gölge Adımıyla arkaya sızdın!` / `Zehirli Hançer kanama bıraktı!` / `ULTİ — Karanlık Kesik!` | Karşıt: `Arkandan kritik darbe aldın!`
4. Kök Bilgesi: `Sarmaşık Bağı Boss'un gücünü %40 düşürdü!` / `Yaşam Pınarı (+45 HP)!` / `ULTİ — Doğa Patlaması!` | Karşıt: `Sarmaşık kolunu sardı!`
5. Çark Ustası: `Otomatik Taret kuruldu!` / `Şok Kapsülü patladı!` / `ULTİ — Mega Top (170 AoE + +125 Zırh Hasarı)!` | Karşıt: `Taret ve Mega Top zırhını dövüyor!`
6. Kum Saati Kâhini: `Zaman Kırılması Boss'u %40 yavaşlattı!` / `Geri Sarma son hasarı sildi!` / `ULTİ — Kronos Mührü (3.5 sn Donma)!` | Karşıt: `Zaman büküldü, hareketin ağırlaştı!`
7. Ses Keşişi: `Yankı Avucu Boss'u zayıflattı!` / `İç Sükûnet (+30 Stamina)!` / `ULTİ — Çan Rezonansı (135 AoE)!` | Karşıt: `Ses dalgası hazırlığını bozdu!`
8. Kanatlı Mızrakçı: `Gök Dalışı havadan vurdu!` / `Rüzgar Mızrağı deldi!` / `ULTİ — Fırtına İnişi (155 AoE)!` | Karşıt: `Mızrakçı tependen dalış yaptı!`
9. Demir Simyacı: `Asit Şişesi zırhı eritiyor!` / `Sis Kapsülü (0 Stamina Adım)!` / `ULTİ — Büyük Karışım (150 AoE)!` | Karşıt: `Asit karışımı zırhını eritti!`
10. Kaya Yaran: `Çekiç Ezmesi parçalara ağır vurdu!` / `Sarsılmaz Duruş!` / `ULTİ — Dağ Kıran (185 Hasar)!` | Karşıt: `Dev çekiç zırhını çatlattı!`

---

## 5. 10 KÖTÜ BOSS SALDIRI & ÖFKE METİNLERİ
1. Kül Kanatlı: `Ateş Süpürmesi geliyor — Eğil veya Zıpla!` / `ULTİ — Kıyamet Nefesi! Siper arkasına geç!`
2. Bazalt Yıkıcı: `Zemin Ezmesi — Zıpla!` / `Kaya Fırlatma — Sağa/Sola Adım at!` / `ULTİ — Arena Çöküşü!`
3. Yankı Hırsızı: `Dikkat! Sahte yankı tuzağı!` / `Susturma Çığlığı (3 sn Kilit)!` / `ULTİ — Çift Klon Saldırısı!`
4. Ayaz Pençesi: `Buzul Süpürme!` / `Sarkıt Yağmuru — Eğil!` / `ULTİ — Mutlak Sıfır (Buz Pisti)!`
5. Solgun Efendi: `[Sol/Sağ] taraftan İskelet minyon geliyor!` / `Yaşam Emme!` / `ULTİ — Ruh Patlaması!`
6. Bulut Yırtan: `[Bölge]'ye Yıldırım Sütunu düşüyor!` / `Şok Çekimi — Yanına çekildin!` / `ULTİ — Süper Kasırga!`
7. Asit Akrebi: `Hızlı Kuyruk Saplaması!` / `[Şerit]'e asit havuzu püskürtüldü!` / `ULTİ — Zehir Yağmuru!`
8. Mekanik Kıyıcı: `Testere Süpürmesi — Zıpla veya Geri Çekil!` / `Mıknatıs çekiyor!` / `ULTİ — Dönen Kasırga!`
9. Kanlı Yarasa Lordu: `Ultrasonik Çığlık — Eğil veya Parry!` / `Süzülme Dalışı havadan vurdu!` / `ULTİ — Karanlık Sürü!`
10. Ağ Örümceği: `Ağ Fırlatma — Adım hızın %40 düştü!` / `[Sol/Sağ] platform ağla kaplandı!` / `ULTİ — Kafes Ağı!`

---

## 6. 7 ARENA, 4 DÖVÜŞ TARZI, 6 EKİPMAN & 8 OLAY METİNLERİ
- 7 Arena Mekan Tetiklenmeleri:
  1. `Çatlak Sütunlar`: `Sütun arkasına geçtin — saldırı emildi!` / `Sütun yıkıldı (20 AoE taş hasarı)!`
  2. `Kızgın Ocak`: `[Bölge] lavla kaplandı — kenara adım at!` / `Lav Gayzeri seni 2.0 sn havaya fırlattı!`
  3. `Camlaşmış Sırt`: `Buzlu zeminde uzun kayma!` / `AoE darbenle Buz Sarkıtı Boss'a düştü (45 Hasar + Sersemleme)!`
  4. `Yıldırım Düzlüğü`: `[Sol/Sağ] paratonerde cızırtı — Boss'u oraya çek (-55 HP)!`
  5. `Fısıldayan Sıkılık`: `[Sol/Sağ] kenarda Şifa Mantarı (+25 HP) / Güç Çiçeği (+30 Ulti) belirdi!`
  6. `Normal Arena`: `Saf Turnuva Arenası — çevre tehlikesi yok, tüm odak düelloda!`
  7. `Yüzen Platformlar`: `Yüksek platforma çıktın (yer dalgaları işlemez)!` / `DİKKAT! Platform titriyor, 3 sn içinde çökecek!`
- 4 Dövüş Tarzı, 6 Ekipman & 5 Karakter Rünü:
  - Tarzlar: `Parry Ustası (+80 ms)` | `Hava Akrobatı (+0.6 sn Süzülüş)` | `Alan Yıkıcı (4 sn AoE)` | `Dayanıklı Zırh (+30 HP)`.
  - Ekipmanlar: `Şifa İksiri (+45 HP)` | `Bileme Taşı (+35% Parça Hasarı)` | `Sesli Pusula (+0.5 sn Erken Uyarı)` | `Patlayıcı Mühür (50 AoE + Zemin Temizliği)` | `Hız Çizmesi (0 Stamina Adım)` | `Enerji Şişesi (+50 Stamina + +20 Ulti)`.
  - Karakter Rünleri: `Kanama Rünü: Hedefe 12 kanama işlendi!` | `Yakıcı Kıvılcım: AoE sonrası +15 yanma!` | `Buz Tutuşu: Boss'un sonraki hazırlığı +0.3 sn uzadı!` | `Can Çalma Rünü: +4 HP yenilendi!` | `Parry Şarjı: Kusursuz bloktan +12 Ulti!`
- Seçilen Varyant & Alternatif Ulti B Metinleri:
  - Kahraman Varyantları (`1B`): `Çoklu Şarapnel (3 şeride 35 AoE)!` | `Çelik Süpürme (+45 Zırh Hasarı)!` | `Keskin Çapraz (65 Çift Darbe)!` | `Diken Çemberi (Minyon Temizliği)!` | `Alev Tareti Kuruldu!` | `Çarpıtılmış Kum (Boss Enerjisi 3 sn Kilitli)!` | `Şok Çanı (Zemin Tehlikesi Söndü)!` | `Dönen Mızrak (55 AoE)!` | `Donma Şişesi (2 sn Yavaşlama)!` | `Deprem Darbesi (70 AoE)!`
  - Kahraman Alternatif Ultileri (`Ulti B`): `Delici Tek Atış (180 Parça Hasarı)!` | `Kutsal Hisar (5 sn Ölümsüzlük + 40 Yansıma)!` | `Gölge Klonu (6 sn Çift Saldırı)!` | `Kadim Ağaç Ruhu (8 sn %35 Emme)!` | `Hava Gemisi Desteği (6 sn Havadan Bombardıman)!` | `Hızlandırılmış Zaman (6 sn 2x Bekleme Hızı)!` | `Yankı Kubbesi (4 sn Menzilli Yansıtma)!` | `Göklerin Koruması (5 sn 0 Stamina Süzülüş)!` | `Simya İksiri (+70 HP + Zehirli Vuruş)!` | `Titan Kalkanı (4 sn Darbe Emme + +50 Şok)!`
  - Boss Alternatif Öfke Ultileri (`Ulti B`): `Lav Yağmuru!` | `Sarsılmaz Zırh (%50 Azaltma)!` | `Tam Ses Körlüğü (4 sn Yön Karışımı)!` | `Buzul Kapanı!` | `İskelet Ordusu!` | `Çifte Yıldırım!` | `Yeraltı Pusu!` | `Aşırı Mıknatıs Çekimi!` | `Kan Çekimi Dalışı!` | `Zehirli Yavru Sürüsü!`
- 8 Arena Olayı: `Arena Olayı — [Tavan Çökmesi / Ses Yankısı / Karanlık Sis / Şok Dalgası / Enerji Taşkını / Yer Sarsıntısı / Kutsal Işık / Kırık Zemin] tetiklendi!`

---

## 7. GERÇEKÇİ SES YÖNLENDİRME KOMUTLARI & OLAY-EFEKT EŞLEŞTİRME SİSTEMİ
Yapay zeka geliştirici her olayda şu `3D Konumlandırma`, `DSP Filtre` ve `Çoklu Katman Efekt` komutlarını uygular (`pitch` her tetiklemede `0.95 – 1.05` arası çeşitlendirilir):

### 7.1 3D Uzamsal Ses & Mesafe Komutları (`SpatialAudioEngine`)
- Yatay Pan (`Sol / Orta / Sağ`):
  - `Sol`: `pan = -0.85` | `Orta`: `pan = 0.00` | `Sağ`: `pan = +0.85` | `Arka`: `pan = 0.00` + `lowpass(1200 Hz)` (arkadan gelen ses boğuklaştırılır).
  - Formül: `angle = (pan + 1.0) × (pi / 4.0)` -> `gain_L = cos(angle)`, `gain_R = sin(angle)`.
- Mesafe Zayıflaması (`0–10 m`):
  - `dist_gain = clamp(1.0 - (dist_m / 12.0), 0.25, 1.0)`.
  - `Uzak (4–10 m)` mesafede `lowpass(4500 Hz)` uygulanır; `Yakın (0–3 m)` mesafede tam frekans (`20–20000 Hz`) açıktır.
- Platform Yükseklik Efekti (`Yüzen Platformlar`):
  - Oyuncu platformdayken adım/kaçınma seslerine `highpass(220 Hz)` + hafif rüzgar (`gain = 0.20`) eklenir; alt zemindeyken `0–180 Hz` tok taş bası açılır.

### 7.2 Olay Bazlı Gerçekçi Efekt Komut Zincirleri (`Event -> AudioCommand`)
1. `Sola / Sağa Adım` (`0.20 sn`):
   - `play_pan("footstep_dash", pan_start -> pan_end, dur=0.20s)` + `whoosh(gain=0.35)`.
2. `Zıpla & Havada Kalma` (`Hang-Time`):
   - Kopuş: `play("jump_burst", pitch=1.08)` | Havadayken: `loop("air_wind", fade_in=0.15s, gain=0.42)` | İniş: `play("land_stone", gain=0.75)`.
3. `Boss Saldırı Hazırlığı (Telegraph)`:
   - `play_ramp("boss_charge", pan=target_dir, pitch: 0.80 -> 1.35, dur=telegraph_sec)`.
   - Yükseklik İşareti: `Alçak Süpürme` için `sub_rumble(90 Hz)` + yükselen bip (`300 -> 700 Hz`); `Yüksek Savurma` için `air_slash_whine` + alçalan bip (`900 -> 350 Hz`).
4. `Kusursuz Blok (Parry)`:
   - Pencere Girişi (`0.38 sn`): Keskin `shimmer_ping(2400 Hz, dur=0.08s)` çalar.
   - Başarılı `Parry`: `play("metal_clang_heavy", gain=1.0)` + `sub_impact(60 Hz, dur=0.25s)` + Boss kükremesi `pitch: 1.0 -> 0.65` düşüp kesilir (`Stagger` hissi!).
5. `Hızlı Vuruş` & `AoE Alan Vuruşu`:
   - `Hızlı Vuruş`: Kılıç/ok/büyü kesme sesi + zırha çarpma (`hit_flesh` / `hit_armor`).
   - `AoE Vuruş`: Geniş stereo dalga (`pan: -0.8 -> +0.8` `0.25 sn` yayılım) + `sub_boom(80 Hz)` + çoklu parça çatırtısı.
6. `Parça Kırma (Zırh / Uzuv / Çekirdek)`:
   - `play("armor_shatter", gain=0.95)` + `play("boss_pain_roar", gain=0.85)` + `200 ms` `slowmo_dip(pitch=0.75)` dramatik vurgu!
7. `7 Arena Mekanı Ambiyans & Tehlike Komutları`:
   - `Normal`: Temiz açık alan + `0` çevre gürültüsü.
   - `Çatlak Sütunlar`: `reverb(room=0.55)` + sütun darbesinde `stone_crack` + yıkılışta `stone_collapse`.
   - `Kızgın Ocak`: `loop("lava_bubble", gain=0.28)` + lav sektörü uyarısında `lava_surge(pan=sector)` + gayzerde `geyser_blast`.
   - `Camlaşmış Sırt`: `loop("cold_wind", gain=0.25)` + kaymada `ice_scrape` + sarkıt düşüşünde `ice_shatter`.
   - `Yıldırım Düzlüğü`: `loop("rain_storm", gain=0.24)` + `1.8 sn` önceden `electric_crackle(pan=sector)` -> `thunder_clap`.
   - `Fısıldayan Sıkılık`: `loop("forest_wind", gain=0.22)` + mantar/çiçek çıktığında `crystal_chime(pan=side)`.
   - `Yüzen Platformlar`: Çökmeden `3 sn` önce `stone_creak(pan=side, repeat=3)` -> `platform_collapse`.
8. `Faz Geçişi & Maç Sonu`:
   - `Faz 2 / 3`: `play("boss_rage_roar", gain=1.0)` + arka plan nabız/davul temposu `1.0x -> 1.25x` hızlanır.
