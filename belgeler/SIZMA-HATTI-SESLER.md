# SIZMA HATTI — Ses Verisi Üretim & UI Tasarım Yönergesi

> Bağlı Motor: `08_kusatma_rotasi_motor.md` | `08c_tasarim_ses_ve_metinler.md` | `08e_tum_etkilesim_ve_durum_metinleri.md`
> Amaç: Hem ses paketinden/üretim aracından doğru ses verisinin üretilmesi hem de görme engelli dostu iki taraflı arayüzün seslerle uyumlu kurulması için tek başvuru dökümanıdır.

---

## 1. SES MİKSİ, KANAL ÖNCELİĞİ & ÇAKIŞMA KURALLARI
- Kanal 1 (`UI & Odak — 0 dB`): Kart seçimi, buton tıklama, `5.` kart atma uyarısı ve `Operasyonu Başlat` kilidi. TalkBack okurken arka plan seslerini otomatik `-10 dB` kısar (`ducking`).
- Kanal 2 (`Kurulu Kare Ortamı — -12 dB`): Yalnızca üzerinde yapı/modül bulunan bina karelerine girildiğinde veya odaklanıldığında çalar. Boş karelerde bu kanal tamamen susar (yalnızca kare adı okunur).
- Kanal 3 (`Operasyon Fazı Sıralı Efektler — 0 dB`): Tur sonunda iki taraf da onay verince olaylar aynı anda binmez; şu sırayla `0.35 sn` ara ile çalar:
  1. `Hareket / Kazı / Atlayış` -> 2. `Tarama / Jammer / Dron` -> 3. `Kart & Sabotaj` -> 4. `Sinerji / Karşı Önlem` -> 5. `Taret / Devriye / Alarm` -> 6. `Karşılıklı Tur Raporu`.

---

## 2. İKİ TARAFLI GİZLİ UI & EKRAN TASARIMI (TAP-ONLY)
- Kurulum Ekranı (Maç Başı): Savunan `Ana Çekirdek`'i `Son 2 Satır` karelerinden birine dokunarak yerleştirir (`Onayla`). Saldıran yalnızca `Tim` seçer ve dış hat başlangıcında bekler.
- Savunan Ekranı: `3×4` ızgarada kendi kurduğu tüm yapıları, gizli tuzak simgelerini (`[GİZLİ]`), `CP / Malzeme` sayacını ve son bilinen Saldıran izini (`Son Görülen: Satır X`) görür.
- Saldıran Ekranı: Geliş hattı (`Kare 1..16`) + bina ızgarasında yalnızca keşfettiği/taradığı kareleri görür; keşfedilmemiş odalar `[BİLİNMEYEN ODA]` olarak okunur.
- Sıkı El Limiti (`Max 4` Kart) Penceresi: Elinde `4` kart varken yeni kart gelirse ekran altta `Atılacak 1 Kart Seç` moduna geçer (diğer butonlar geçici kilitlenir).

---

## 3. SES VERİSİ ÜRETİM & EŞLEME TABLOSU (KATEGORİ & TARİF)

### 3.1 UI, Tur Akışı & Uyarı Sesleri
1. `sfx_ui_card_select`: Kısa, tok kağıt/tablet tıklama sesi (`0.15 sn`).
2. `sfx_ui_card_discard`: Hızlı kağıt yırtma veya enerji sönümleme sesi (`0.3 sn`, el limiti dolduğunda).
3. `sfx_ui_turn_lock`: Çift mekanik kilit klik sesi (`Operasyonu Başlat` basıldığında, `0.3 sn`).
4. `sfx_ui_phase_start`: Düşük frekanslı telsiz/radar açılış tonu (`0.6 sn`, Operasyon Fazı başlarken).
5. `sfx_ui_blocked`: Tok ve kısa hata/reddetme sesi (`0.25 sn`, yetersiz `CP` veya geçersiz kare).
6. `sfx_ui_report_open`: Kısa telsiz bip + kağıt/veri akışı sesi (`0.4 sn`, Karşılıklı Rapor açılırken).
7. `sfx_match_win`: Yükselen temiz akor/başarı tonu (`2.0 sn`).
8. `sfx_match_lose`: Alçalan ağır siren/kesinti tonu (`2.0 sn`).

### 3.2 Hareket, Dış Hat & Tim Mekanik Sesleri
9. `sfx_move_step_outdoor`: Çakıl/asfalt üzerinde temkinli 2–3 bot adımı (`0.7 sn`).
10. `sfx_move_fast_infiltrate`: Hızlı koşu + rüzgar kesme sesi (`0.8 sn`, `Hızlı Sızma`).
11. `sfx_tunnel_dig`: Boğuk toprak kazma ve el matkabı sesi (`1.2 sn`, `Gizli Tünel`).
12. `sfx_tunnel_hit_concrete`: Sert betona çarpan matkap gıcırtısı ve durma (`0.9 sn`, `Beton Taban`).
13. `sfx_supply_pocket`: Fermuar/kutu açılma ve metal malzeme toplama sesi (`0.7 sn`, `İkmal Cebi`).
14. `sfx_vent_leap`: Metal havalandırma kapağı açılışı + hızlı kayma/iniş sesi (`1.0 sn`, `Havalandırma Atlayışı`).

### 3.3 Kartlar, Sabotaj & Karşı Önlem Sesleri
15. `sfx_drone_scan`: İnce pervane vızıltısı + 2 kısa sonar tarama bipi (`1.2 sn`, `Keşif / Yem Dronu`).
16. `sfx_aa_shootdown`: Uçaksavar patlaması + düşen dron cızırtısı (`1.1 sn`, `Uçaksavar`).
17. `sfx_emp_pulse`: Yüksekten alçağa düşen manyetik uğultu + elektrik kesintisi (`1.1 sn`, `EMP`).
18. `sfx_jammer_deflect`: Radyo paraziti + sinyalin yankılanıp sönmesi (`0.9 sn`, `Jammer / Paratoner`).
19. `sfx_smoke_hiss`: Basınçlı duman tüpü tıslaması (`1.0 sn`, `Duman Atışı`).
20. `sfx_mine_sweep_ok`: Metal dedektörü bipi + tel kesme çıtı (`0.9 sn`, `Mayın Tarayıcı`).
21. `sfx_water_leak`: Borudan akan yoğun su ve zemine sıçrama sesi (`1.0 sn`, `Su Sızıntısı`).
22. `sfx_foam_spray`: Yoğun köpük püskürtme ve boğuklaşan ses (`0.9 sn`, `Gürültü Köpüğü`).
23. `sfx_fan_blow`: Güçlü pervane uğultusu + hava akımı (`1.0 sn`, `Havalandırma Fanı`).
24. `sfx_magnet_clank`: Ağır metal çekme + mekanik taret dönme gıcırtısı (`1.0 sn`, `Hurda Mıknatısı`).
25. `sfx_spark_flare`: Çakmak/fişek parlaması ve cızırtı (`0.7 sn`, `Kıvılcım Fişeği`).
26. `sfx_nitrogen_freeze`: Soğuk gaz püskürmesi + buz kristalleşme çıtırtısı (`1.1 sn`, `Sıvı Nitrojen`).
27. `sfx_sonic_blast`: Kulak çınlatan kısa basınçlı ses dalgası + metal yankısı (`1.0 sn`, `Ses Bombası`).
28. `sfx_crypto_decode`: Hızlı dijital tuşlama + kilit açılma mekanizması (`1.0 sn`, `Kripto Çözücü / Sistem Devralma`).
29. `sfx_thermal_cutter`: Yüksek ısılı kaynak/plazma kesici cızırtısı (`1.3 sn`, `Termal Kesici`).
30. `sfx_silent_charge`: Boğuk, düşük sesli basınçlı patlama (`0.8 sn`, `Sessiz Fünye`).
31. `sfx_heavy_breach`: Derin baslı duvar yıkım patlaması + moloz dökülmesi (`1.4 sn`, `Ağır Fünye / Çift Yükleme`).
32. `sfx_counter_shield`: Enerji kalkanına çarpan tok darbe sesi (`0.8 sn`, `Kalkan / Yalıtım / Duş`).
33. `sfx_defender_watch`: Telsiz anons + köpek havlaması/adım veya zırhlı araç motoru (`1.1 sn`, `K9 / Devriye / APC`).

### 3.4 Sinerji & Kritik Dönüm Sesleri
34. `sfx_synergy_short_circuit`: Su sıçramasıyla birleşen yüksek voltaj arkı ve patlama (`1.4 sn`).
35. `sfx_synergy_chain_blast`: Art arda gelen iki büyük patlama + metal çöküşü (`1.8 sn`, `Yakıt Tankı`).
36. `sfx_synergy_fireball`: Ani gaz tutuşması ve alev uğultusu (`1.4 sn`, `Kıvılcım + Gaz`).
37. `sfx_synergy_shatter_ice`: Donmuş çeliğin cam gibi tuzla buz olma sesi (`1.2 sn`, `Nitrojen + Çelik`).
38. `sfx_synergy_friendly_fire`: Taret ateşi + Savunanın telsizde panik ikaz tonu (`1.3 sn`).
39. `sfx_synergy_collapse`: Ağır beton/çelik tavan çöküşü ve toz uğultusu (`1.7 sn`, `Ağır Yük Çöküşü`).
40. `sfx_backup_core_online`: Ana patlama ardından yükselen yedek türbin devreye giriş sesi (`1.6 sn`).
41. `sfx_main_core_destroyed`: Dev reaktör sönümlemesi + bina alarmının kesilmesi (`2.2 sn`).

---

## 4. 14 KOMPLEKS İÇİN KURULU KARE ZEMİN & ORTAM SES PROFİLLERİ
1. `SET_LIMAN`: Islak ahşap iskele adımı + uzak dalga ve vinç zinciri sesi.
2. `SET_ISTIHBARAT`: Halı/yükseltilmiş döşeme adımı + sunucu fanı ve düşük veri tıkırtısı.
3. `SET_RAFINERI`: Metal ızgara adımı + basınçlı boru buhar tıslaması.
4. `SET_KALE`: Ağır taş/beton zemin yankısı + kalın çelik kapı uğultusu.
5. `SET_YASAK`: Steril epoksi zemin + düşük frekanslı manyetik/lazer vızıltısı.
6. `SET_SIVIL`: Asfalt/mermer koridor + uzak şehir/trafik uğultusu.
7. `SET_TREN`: Çakıl ve demiryolu rayı adımı + yeraltı tünel yankısı.
8. `SET_IHA`: Hangar betonu + rüzgar ve uzak pervane sesi.
9. `SET_NUKLEER`: Ağır kurşun/beton kat + derin türbin ve soğutma suyu uğultusu.
10. `SET_FINANS`: Mermer/cam lobi adımı + sessiz klima ve lazer sensör tonu.
11. `SET_KIMYA`: Cam/seramik laboratuvar zemini + aspiratör ve sıvı fokurtusu.
12. `SET_FUZE`: Dağ kayası/beton sığınak + sert rüzgar ve radar dönüş sesi.
13. `SET_SIBER`: Soğutmalı veri merkezi + kriyojenik fan ve elektrik vızıltısı.
14. `SET_MADEN`: Çakıl/toprak zemin + ahşap gıcırtısı ve damlayan su yankısı.
