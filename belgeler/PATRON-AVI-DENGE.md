# PATRON AVI — Denge Tablosu, Metinler & Stereo Ses Haritası

> Bağlı Motor: `13_patron_avi_motor.md` | `13a` | `13b`

---

## 1. SAYISAL DENGE TABLOSU (`GERÇEK ZAMANLI ÖLÇEK`)
- Can Değerleri: `Patron` (`240 HP`, `Yelek` ile `320`), `Mafya Koruması` (`160 HP`, `2v2/3v3`), `Saldıran Operatör` (`150 HP`, `1v1`'de `3` hak), `Taktik Kalkan` (`120` dayanıklılık, `3 sn` aktif / `14 sn` bekleme, max `5` kez, açıkken ateş yok).
- Bina Alan Dayanıklılıkları & Ele Geçirme: `75–200` (`Yakıt İstasyonu 75–100`, `Malikane Bodrumu 200`) | Merkez Ele Geçirme: `5 sn` kontrol (saldırana anlık ikmal/boost; Mafya geri alırsa işlev açılır).
- Savunan İnfaz Ödülü: Saldıran operatör düştüğünde Mafya beklemeleri `-6 sn`, Patron maks canına kadar `+40 HP` (`240/320` tavan), hasarlı bina `+60` onarım kazanır!
- Teknoloji & Süreler:
  - `Alan Geçiş Süresi`: Bina içi `2.5 sn` (`Kanca 1.5 sn`) | Komşu bina `5.0 sn` | Çapraz `7.5 sn` | Uzak uç `10.0 sn` (`Tünel / Araç 5.5 sn`, `18 sn` kaçış beklemesi).
  - `Duvar Katsayısı & Şarjör`: Normal mermi duvara `%25`, `LMG/Zırh Delici` `%50`, `C4/Roket` `%100` | Şarjör: `1.4–3.2 sn`.
  - `Keşif Dronu`: `40 HP | 12 sn` | `Saldırı Dronu`: `65 HP | 16 sn | 18/sn`.
  - `Otomatik Taret`: `90 HP | 16/sn` | `Predator İHA`: `25 sn bekleme | 3.5 sn uyarı | 130 hasar`.
- Silah & Patlayıcı Hasarları: `Taramalı` (`14`), `Pompalı` (`65`), `Susturuculu` (`24`), `Uzun Tüfek` (`75`), `Çift Namlu` (`90–95`), `LMG` (`16`), `Termal` (`32`), `Zırh Delici` (`34`), `Molotof` (`15/sn x 6 sn`), `C4` (`140`), `Roket` (`130`), `Mayın Tuzağı` (`75`), `EMP` (`Dron/Predator tekler`).

---

## 2. DURUM & TALKBACK METİNLERİ (`DOĞRU / YANLIŞ / DENGELİ`)
- Hareket, Ele Geçirme & Yıkım:
  - `Olumlu`: `[Bina] merkezi 5 sn tutuldu — Mafya desteği kesildi, ekibe anlık ikmal/boost geldi!` | `C4 patladı — [Bina] [Alan] duvarı çöktü! İçerdeki [Taret / Patron] açıkta!` | `Cephanelik yıkıldı — Mafya ikmali kesildi, +2 cephane sandığı düştü!`
  - `Olumsuz`: `Mafya [Bina] merkezini geri aldı — teknoloji yeniden açıldı!` | `Operatör düştü — Mafya İnfaz Ödülü (+40 HP & -6 sn bekleme) kazandı!` | `Mermi bitti — silah boş tık etti!`
  - `Dengeli`: `[Alan]'a sızılıyor (2.5 sn); etrafta hareket sesi yok.`
- Predator, Dron & Kalkan:
  - `Olumlu`: `UYARI! Gökten Predator kilidi (3.5 sn) — İç Salona sızdın, füze boş çatıya vurdu!` | `EMP Fişeği Predator İHA'yı havada düşürdü!` | `Taktik Kalkan taret yağmurunu emdi!`
  - `Olumsuz`: `Kalkan beklemede ve açık alandasın — Predator füzesi isabet etti (-130 HP)!` | `Molotof siperini yaktı — açıkta kaldın!`
  - `Dengeli`: `Flaş bombası tareti 4 sn kör etti; iki ekip konum değiştirdi.`
- Patron Avı, Takım & Açık Çatışma:
  - `Olumlu`: `PATRON YAKALANDI! Tünel çökertildi — Patron açık çatışmada köşeye sıkıştı!` | `PATRON İNDİRİLDİ — Gözü Kara Ekip şehri temizledi!` | `TAKIM SİNYALİ: [Oyuncu] -> [Bina / Alan] (110 HP), destek istiyor!`
  - `Olumsuz`: `Patron Yeraltı Tünelinden başka binaya kaçtı!` | `Ekibin tüm operatörleri düştü — Büyük Mafya bölgeyi korudu!`
  - `Dengeli`: `Açık çatışma sürüyor; iki taraf da siper arkasında şarjör değiştiriyor.`

---

## 3. STEREO SES HARİTASI (`40` GERÇEKÇİ SES ID + SÜRE/TARİF)
1. `sfx_footstep_concrete`: Açık sokak (`5.0–10.0 sn`) asfalt/kaldırım adım sesleri (`stereo pan`).
2. `sfx_footstep_indoor`: Bina içi (`2.5 sn`) ahşap/beton adım ve kapı gıcırtısı.
3. `sfx_grapple_hook`: Sessiz Çatı Kancası halat fırlatma ve tırmanış (`1.5 sn`).
4. `sfx_cover_slide`: Sipere kayma, sürtünme ve nefes sesi (`0.4 sn`).
5. `sfx_shield_open`: Taktik Kalkan açılış metalik klik sesi (`0.4 sn`).
6. `sfx_shield_hit`: Kalkan yüzeyinden mermi/patlayıcı sekme çınlaması (`0.3 sn`).
7. `sfx_gun_smg`: Hafif Taramalı & Mafya Taramalısı seri ateş ve kovan düşüşü (`0.22 sn`).
8. `sfx_gun_shotgun`: Ağır Pompalı & Çift Namlu tok barut patlaması ve pompa çekişi (`0.6 sn`).
9. `sfx_gun_silenced`: Susturuculu Tabanca boğuk "puf-tık" atışı (`0.25 sn`).
10. `sfx_gun_sniper`: Uzun Namlulu Tüfek keskin yankılı tüfek patlaması (`0.9 sn`).
11. `sfx_gun_lmg`: Ağır Makineli (LMG) derin baslı seri ateş (`0.20 sn`).
12. `sfx_gun_pistol`: Altın Tabanca, Termal & Zırh Delici keskin tabanca atışı (`0.35 sn`).
13. `sfx_reload`: Şarjör çıkarma, takma ve sürgü çekme sesi (`1.4–3.2 sn`).
14. `sfx_empty_click`: Mermi bittiğinde kuru tetik tıkırtısı (`0.2 sn`).
15. `sfx_wall_c4_beep`: C4 fitil hızlanan bip uyarısı (`2.5 sn`).
16. `sfx_wall_c4_boom`: Beton duvar / tünel çöküşü ve moloz dökülmesi (`1.8 sn`).
17. `sfx_molotov_shatter`: Cam şişe kırılması ve harlayan alev sesi (`1.2 sn`).
18. `sfx_flashbang`: Yüksek tiz çınlama ve kulak basıncı (`1.4 sn`).
19. `sfx_rocket_rpg`: Omuz Roketi fırlatma ıslığı ve büyük patlama (`1.6 sn`).
20. `sfx_emp_zap`: EMP yüksek voltaj boşalması ve devre yanması (`1.0 sn`).
21. `sfx_medkit_heal`: Acil Zırh & Sağlık Kiti fermuar + sargı/şırınga sesi (`1.0 sn`).
22. `sfx_fuel_explosion`: Akaryakıt İstasyonu dev zincirleme patlaması (`2.2 sn`).
23. `sfx_predator_lock`: `3.5 sn` alçalan jet ve kilit uyarısı (`2.8 sn` Radar varsa).
24. `sfx_predator_strike`: Predator füzesinin gökten çakılıp patlaması (`2.0 sn`).
25. `sfx_drone_buzz`: Havada vızıldayan Keşif/Saldırı Dronu motoru (`stereo pan`).
26. `sfx_drone_crash`: EMP veya mermiyle düşen dronun yere çakılması (`1.2 sn`).
27. `sfx_turret_scan` / `sfx_turret_fire`: Taret dönme servo vızıltısı ve seri ateş (`1.0 sn`).
28. `sfx_thermal_jam`: Termal Tarayıcı bip + Sinyal Bozucu statik parazit (`1.0 sn`).
29. `sfx_shutter_lock`: Zırhlı Çelik Kepenk ağır metal iniş ve kilit sesi (`1.1 sn`).
30. `sfx_laser_mine`: Lazer çizgisi bip + ani mayın patlaması (`1.1 sn`).
31. `sfx_toxic_smoke`: Zehirli Sis Bombası gaz fışkırması ve öksürük (`1.2 sn`).
32. `sfx_capture_tick` / `sfx_capture_done`: `5 sn` merkez ele geçirme sayaç tıkı ve başarı akoru (`0.8 sn`).
33. `sfx_boss_escape` / `sfx_decoy_radio`: Tünel/araç kaçış motoru (`1.3 sn`) ve sahte telsiz cızırtısı (`0.9 sn`).
34. `sfx_team_ping` / `sfx_mission_win` / `sfx_mission_fail`: Takım sinyali telsiz bipi (`0.4 sn`) ve maç sonu zafer/yenilgi tonları (`2.0 sn`).
35. `sfx_amb_street_night`: Açık sokak gece rüzgarı, uzak şehir uğultusu ve metal tabela gıcırtısı (`loop`).
36. `sfx_amb_indoor_tense`: Bina içi kapalı oda yankısı, elektrik panosu vızıltısı ve damlama (`loop`).
37. `sfx_amb_casino_hum`: Kumarhane içi neon/makine uğultusu (`loop`).
38. `sfx_amb_fuel_hum`: Akaryakıt İstasyonu pompa ve jeneratör uğultusu (`loop`).
39. `sfx_building_collapse`: Binanın tüm alanları yıkılıp harabeye döndüğünde dev beton/çelik enkaz çöküşü (`2.6 sn`).
40. `sfx_debris_fire_loop`: Yıkılan veya Molotof/Yakıt ile yanan bina kalıntısında alev çıtırtısı ve taş oturması (`loop`).

---

## 4. OLAY -> SES YÖNLENDİRME TABLOSU (BOŞTA AKSİYON YOK)
- `Ambiyans & Yıkım`: `Sokak Geçişi` -> `sfx_amb_street_night` | `Bina İçi` -> `sfx_amb_indoor_tense` (`Kumarhane`: `sfx_amb_casino_hum`, `Yakıt`: `sfx_amb_fuel_hum`) | `Tam Bina Çöküşü` -> `sfx_building_collapse` + `sfx_debris_fire_loop`.
- `Hareket & Siper`: `Sokak Geçişi` -> `sfx_footstep_concrete` | `Bina İçi` -> `sfx_footstep_indoor` | `Çatı Kancası` -> `sfx_grapple_hook` | `Siper` -> `sfx_cover_slide` | `Kalkan` -> `sfx_shield_open` / `sfx_shield_hit`.
- `Silahlar & Cephane`: `Ateş` -> ilgili `sfx_gun_smg/shotgun/silenced/sniper/lmg/pistol` | `Şarjör` -> `sfx_reload` | `Boş Tetik` -> `sfx_empty_click` | `Sağlık Kiti` -> `sfx_medkit_heal`.
- `Patlayıcı & Bina Yıkım`: `C4` -> `sfx_wall_c4_beep` -> `sfx_wall_c4_boom` | `Molotof` -> `sfx_molotov_shatter` | `Flaş` -> `sfx_flashbang` | `Roket` -> `sfx_rocket_rpg` | `EMP` -> `sfx_emp_zap` | `Yakıt Tankı` -> `sfx_fuel_explosion` | `Ele Geçirme` -> `sfx_capture_tick` -> `sfx_capture_done`.
- `Mafya Teknolojisi, Takım & Sonuç`: `Predator` -> `sfx_predator_lock` -> `sfx_predator_strike` | `Dron` -> `sfx_drone_buzz` / `sfx_drone_crash` | `Taret` -> `sfx_turret_scan` / `sfx_turret_fire` | `Kepenk` -> `sfx_shutter_lock` | `Mayın` -> `sfx_laser_mine` | `Zehirli Sis` -> `sfx_toxic_smoke` | `Bozucu` -> `sfx_thermal_jam` | `Kaçış / Sahte Telsiz` -> `sfx_boss_escape` / `sfx_decoy_radio` | `Takım Sinyali` -> `sfx_team_ping` | `Bitiş` -> `sfx_mission_win` / `sfx_mission_fail`.
