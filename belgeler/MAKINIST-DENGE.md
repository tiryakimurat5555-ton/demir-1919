# MAKİNİST — Denge Tablosu, TalkBack Metinleri & Sistematik Ses Mimarisi

> Bağlı Motor: `14_makinist_motor.md` | `14a` | `14b`

---

## 1. SAYISAL DENGE TABLOSU
- Mesafe, Zorluk & Süre: `20 km` parkur (`~4–6 dk` tempolu koşu) | Kademeli rastgele uyarı penceresi: `0–6 km: 4.5 sn`, `6–13 km: 3.8 sn`, `13–20 km: 3.2 sn` (`Kör Sis`te ek `-1.2 sn`; `Sonsuz`'da her `+5 km` için `-0.2 sn`, min `2.2 sn`).
- Hız & Basınç: Başlangıç `90–125 km/s`, Maksimum `180 km/s`, Rampa Güvenli Sınırı `0–25 km/s` | Kazan Basıncı `0–100%` (`100%`'de `4 sn` patlama sayacı).
- Tren Dayanıklılıkları (`10` Tren): `140–260 HP` (`Yolcu 140`, `Manyetik 150`, `Kimyasal 160`, `Buharlı 170`, `Nükleer 200`, `Buzkıran 210`, `Mühimmat 220`, `Çelik 230`, `Kömür Devi 240`, `Altın Zırhlısı 260`).
- Müdahale Değerleri: `Dinamik Fren` (`-18 km/s | 10 sn`), `Buhar Tahliye` (`-22% basınç, -10 km/s | 8 sn`), `Kum` (`5 sn | 4 adet`), `Soğutma` (`-35% | 3 adet`), `Kanca` (`-35 km/s | 2 adet`), `Çapa` (`-30 km/s | 2 adet`), `Vagon Koparma` (`-15% ağırlık, +12% fren | max 4 vagon`).

---

## 2. TALKBACK METİNLERİ (`OLUMLU / OLUMSUZ / DENGELİ`)
- Makas & Ray Engelleri:
  - `Olumlu`: `Makas tam zamanında döndü — karşı tren yan raydan teğet geçti!` | `Koçbaşı kaya çöküntüsünü yardı (-15 HP)!` | `Isıtıcı donmuş makası çözdü!`
  - `Olumsuz`: `MAKAS KİLİTLİ! Isıtıcı açılmadı — tren engele çarptı (-45 HP)!` | `Kör siste geç kalındı — vagon hasar aldı!`
  - `Dengeli`: `Ray değişti; tren hafif sarsıntıyla yeni hatta oturdu.`
- Hız, Kazan & Fren:
  - `Olumlu`: `Kum püskürtüldü — buzlu rayda frenler %100 tuttu (-18 km/s)!` | `Buhar tahliye edildi — kazan basıncı düştü!` | `Vagon [X] koparıldı — tren hafifledi (+%12 fren gücü)!`
  - `Olumsuz`: `BUZLANMADA FREN BOŞA KAYDI! Hız düşmedi!` | `KAZAN PATLAMAK ÜZERE (%100) — 4 sn içinde tahliye et!` | `Balata alev aldı — sağlık düşüyor!`
  - `Dengeli`: `Dik yokuşta hız arttı ama tahliye dengede tuttu.`
- Kurtarma, İstasyon & Bitiş:
  - `Olumlu`: `KURTARMA KANCASI TAKILDI! Yardım lokomotifi hızı -35 km/s kırdı!` | `İstasyondan +1 Kum ve Su ikmali alındı!` | `Helikopter çatıya +1 acil donanım bıraktı!` | `Yanan köprüden tam gaz hasarsız geçildi!` | `TREN DURDURULDU! 20. km rampasına güvenle girildi — Makinist kazandı!`
  - `Olumsuz`: `Kanca ıskalandı — yardım lokomotifi geride kaldı!` | `Kum Fırtınası freni tıkadı — Buhar Tahliye şart!` | `Fren hortumu patladı!` | `SON RAMPA AŞILDI! Hız 25 km/s üstünde kaldı — tren raydan çıktı!`
  - `Dengeli`: `Son 2 km'ye girildi; ekip son frenler için pozisyon aldı.`

---

## 3. GERÇEK ZAMANLI `4` KATMANLI SES MİKSAJI & STEREO YÖN KURALI
- Katman 1 (Hıza Bağlı Motor & Ray — Sürekli): `sfx_rail_clack_loop` ve `sfx_steam_chug_loop` hızla senkron çalışır (`60 km/s`: yavaş ağır tıkırtı -> `140+ km/s`: sık, titreşimli yüksek tempo ve rüzgar basıncı).
- Katman 2 (Bölge Ambiyansı — Sürekli/Geçişli): `Karanlık Tünel` (`sfx_tunnel_echo`), `Yan Rüzgar / Kör Sis` (`sfx_wind_howl`), `Kum Fırtınası` (`sfx_sandstorm_howl`), `Açık Çöl / Vadi` (`sfx_desert_ambient_loop`), `Buzul Geçidi` (`sfx_frost_creak_loop`).
- Katman 3 (Kabin İç Alarm & Arıza): `Kazan %90+` (`sfx_boiler_alarm`), `Balata Yangını` (`sfx_fire_crackle`).
- Katman 4 (`3D Stereo Pan`: `Sol = -0.8`, `Orta = 0.0`, `Sağ = +0.8`): Tüm yaklaşan engeller (`Karşı Tren`, `Yardım Lokomotifi`, `Çığ`, `Ters Vagon`, `Kaya`) kulaklıkta kendi ray yönünden başlar ve hızla yaklaşır (`Doppler` + ses yükselmesi!).

---

## 4. SİSTEMATİK SES KÜTÜPHANESİ (`46` GERÇEKÇİ SES ID — ÖZET YOK, AKUSTİK TARİFLİ)
1. `sfx_rail_clack_loop`: Ray ek yerlerinden geçen çelik tekerleklerin ritmik çift "tak-tak / tak-tak" vuruntusu ve alt ray uğultusu (`loop`, hıza göre tempo).
2. `sfx_steam_chug_loop`: Lokomotif pistonlarının ritmik buhar itişi, metal bağlantı şakırtısı ve ağır motor bası (`loop`, `Manyetik Ekspres`'te bunun yerine `sfx_maglev_hum_loop`).
3. `sfx_maglev_hum_loop`: Manyetik Hızlı Ekspres'e özel düşük frekanslı elektrik/manyetik süzülme uğultusu (`loop`).
4. `sfx_whistle_train`: İki tonlu derin pirinç tren düdüğü, açık alanda uzak vadi yankısıyla (`1.6 sn`).
5. `sfx_switch_lever`: Kabin içindeki ağır demir makas kolunun mekanik dişli sesiyle çekilmesi (`0.45 sn`).
6. `sfx_switch_clunk`: Ray makasının raylara sertçe oturması, ardından vagonların yandan çapraz geçiş sarsıntısı (`0.8 sn`, hafif stereo kayma).
7. `sfx_switch_frozen`: Donmuş makasa basıldığında buzlu demirin sıkışıp takılma gıcırtısı (`0.7 sn`).
8. `sfx_heater_hiss`: Buharlı makas ısıtıcısının alt raylara sıcak buhar püskürtüp buzu eritme cızlaması (`1.1 sn`).
9. `sfx_brake_screech`: Çelik fren pabuçlarının tekerleklere sürtünüp kıvılcım çıkaran yüksek tiz metal cıyaklaması ve yavaşlama bası (`1.5 sn`).
10. `sfx_brake_ice_slip`: Buzlu rayda fren tutmadığında tekerleğin kilitlenip ray üstünde boş kayma hışırtısı (`1.2 sn`).
11. `sfx_sand_spray`: Ray önüne yüksek basınçlı hava ile ince kum püskürtme ve tekerleklerin anında tutunma hışırtısı (`1.1 sn`).
12. `sfx_steam_release`: Kazan tahliye valfinin açılmasıyla göğe fışkıran yüksek basınçlı keskin buhar ıslığı (`1.3 sn`).
13. `sfx_boiler_alarm`: Kazan basıncı `%90+` olduğunda kabinde çalan mekanik pirinç zil ve kesik buhar düdüğü alarmı (`0.9 sn`).
14. `sfx_boiler_cool`: Soğutma suyunun kızgın kazan borularına boşalıp yoğun buhara dönüşme cızlaması (`1.2 sn`).
15. `sfx_coupler_detach`: Vagon bağlantı kancasının ağır çekiç darbesi, kopan zincir şakırtısı ve geride uzaklaşan vagon tıkırtısı (`1.2 sn`).
16. `sfx_ram_smash`: Ön koçbaşının kaya veya ahşap barikata çarpıp molozları iki yana savurma gümbürtüsü (`1.3 sn`).
17. `sfx_oncoming_horn`: Karşı raydan son sürat gelen yük treninin `Doppler` efektli yaklaşan ve teğet geçerken alçalan ağır kornası (`2.0 sn`, stereo pan).
18. `sfx_bridge_creak`: Kırık köprü veya yanan ahşap köprü yaklaşımında gerilen çelik halat ve çatırtılı tahta sesi (`1.2 sn`).
19. `sfx_rockslide_rumble`: Dağ yamacından kopan kayaların ve çığın derin sub-bas yuvarlanma gürültüsü (`1.6 sn`, stereo pan).
20. `sfx_fire_crackle`: Balata, köprü veya mühimmat vagonunda harlayan alev çıtırtısı ve duman uğultusu (`loop`).
21. `sfx_foam_extinguish`: Basınçlı yangın söndürme köpüğünün yoğun fışkırma ve alev boğma sesi (`1.1 sn`).
22. `sfx_rescue_horn`: Paralel raya hız eşitleyerek yanaşan yardım lokomotifinin kısa selam kornası ve yan motor uğultusu (`1.4 sn`, stereo pan).
23. `sfx_rescue_hook`: Ağır çelik kurtarma kancasının fırlatılıp yardım lokomotifine "küt-çın!" kilitlenme ve halat gerilme sesi (`1.0 sn`).
24. `sfx_anchor_drop`: Manyetik ray çapasının ray yatağına düşüp güçlü elektromıknatıs uğultusuyla hızı kesme sesi (`1.4 sn`).
25. `sfx_tunnel_echo`: Karanlık tünele girildiğinde tüm tren seslerinin kapalı taş duvarlarda boğuk yankılanması (`loop`).
26. `sfx_wind_howl`: Şiddetli yan rüzgarın ve kör sisin tren pencerelerinde uğuldaması (`loop`).
27. `sfx_desert_ambient_loop`: Sıcak çöl/vadi düzlüğünde kuru rüzgar ve metal genleşme çıtırtısı (`loop`).
28. `sfx_frost_creak_loop`: Buzul geçidinde rayların ve vagon kapılarının soğuktan buz çıtırtısı (`loop`).
29. `sfx_sandstorm_howl`: Kum fırtınasında ön camı döven binlerce kum tanesi ve keskin rüzgar ıslığı (`loop`).
30. `sfx_hail_impact`: Vagon metal tavanına art arda çarpan sert dolu taneleri yağmuru (`1.3 sn`).
31. `sfx_helicopter_supply`: Trenin tam üstünde alçalan helikopter pervanesi bası ve çatıya düşen ikmal sandığı darbesi (`1.6 sn`).
32. `sfx_water_tower_pour`: Yol kenarı su kulesi altından geçerken oluktan boşalan gür su ve kazan serinleme sesi (`1.3 sn`).
33. `sfx_hose_burst`: Fren hava hortumunun patlamasıyla aniden boşalan yüksek basınçlı hava tıslaması (`1.0 sn`).
34. `sfx_radio_static`: Telsiz, far veya elektrik arızasında kısa keskin statik cızırtısı ve röle tıkı (`0.8 sn`).
35. `sfx_electric_spark`: Yüksek gerilim teli veya şimşek çarpmasında yüksek voltaj arkı ve gök gürültüsü (`1.1 sn`).
36. `sfx_station_bell`: İstasyon veya hemzemin geçitten geçerken yaklaşan ve uzaklaşan mekanik geçit çanı (`1.0 sn`, Doppler).
37. `sfx_cattle_scatter`: Raydaki hayvan sürüsünün tren düdüğüyle sağa sola kaçışma toynak sesleri (`1.2 sn`).
38. `sfx_loose_coupler_rattle`: Gevşeyen arka vagon kancasının tehlikeli metal şangırtısı ve sarsıntısı (`0.9 sn`).
39. `sfx_rumble_strip`: Yavaşlatma ray şeridinden geçerken tekerleklerin hızlı "trrrrr" titreşim sesi (`1.0 sn`).
40. `sfx_crash_derail`: Raydan çıkma anında bükülen raylar, devrilen çelik vagonlar ve büyük enkaz çöküşü (`2.6 sn`).
41. `sfx_ramp_gravel`: 20. km son kum havuzu rampasına girildiğinde çakıl/kumun vagon altını sarıp frenlemesi (`2.1 sn`).
42. `sfx_safe_stop_win`: Trenin tam durması, son uzun buhar nefesi, kabin sessizliği ve zafer fanfarı (`2.4 sn`).
43. `sfx_boiler_explosion`: Kazan basıncı `%100`'de patladığında veya `Kimyasal / Mühimmat` zincir patlamasında ağır kazan ve şarapnel patlaması (`2.2 sn`).
44. `sfx_diesel_turbine_loop`: `Yolcu Ekspresi` ve `Nükleer Konvoy` için modern dizel-elektrik türbin motor uğultusu (`loop`).
45. `sfx_repair_resupply`: İstasyondan `+HP` onarım veya `+1 Kum/Su` ikmali alındığında olumlu tamir/sandık kapanma sesi (`1.0 sn`).
46. `sfx_radar_alert`: `3.5–4.5 sn` ön uyarı penceresi açıldığı anda oyuncunun dikkatini çeken kısa mekanik kabin uyarı tınısı (`0.5 sn`).

---

## 5. `50` OLAY & `10` MÜDAHALE -> SES YÖNLENDİRME HARİTASI (BOŞTA OLAY YOK)
- `Ray & Trafik (Olay 1–10)`: `1` -> `sfx_oncoming_horn` | `2, 8, 9` -> `sfx_rockslide_rumble` / `sfx_ram_smash` | `3` -> `sfx_switch_frozen` -> `sfx_heater_hiss` | `4, 7` -> `sfx_bridge_creak` (+ `sfx_fire_crackle` `7`'de) | `5, 6, 10` -> `sfx_switch_clunk` / `sfx_crash_derail` (çarpışmada).
- `Doğa & Eğim (Olay 11–20)`: `11` -> `sfx_rail_clack_loop` (tempo artışı) | `12` -> `sfx_brake_ice_slip` + `sfx_frost_creak_loop` | `13, 15, 18` -> `sfx_wind_howl` | `14` -> `sfx_rockslide_rumble` | `16` -> `sfx_sandstorm_howl` | `17` -> `sfx_hail_impact` | `19` -> `sfx_electric_spark` | `20` -> `sfx_desert_ambient_loop`.
- `Mekanik Arızalar (Olay 21–30)`: `21` -> `sfx_boiler_alarm` | `22` -> `sfx_fire_crackle` | `23` -> `sfx_loose_coupler_rattle` | `24` -> `sfx_steam_release` (kesik) | `25` -> `sfx_hose_burst` | `26, 30` -> `sfx_brake_screech` (hafif sürtünme) | `27, 28, 29` -> `sfx_radio_static`.
- `Kurtarma & Fırsat (Olay 31–40)`: `31` -> `sfx_rescue_horn` -> `sfx_rescue_hook` | `32, 33, 38, 39, 40` -> `sfx_station_bell` | `34` -> `sfx_water_tower_pour` | `35` -> `sfx_helicopter_supply` | `36, 37` -> `sfx_rumble_strip`.
- `Kavşak & Son Etap (Olay 41–50)`: `41` -> `sfx_tunnel_echo` | `42, 46` -> `sfx_switch_lever` + `sfx_switch_clunk` | `43, 47` -> `sfx_whistle_train` + `sfx_station_bell` | `44` -> `sfx_electric_spark` | `45` -> `sfx_whistle_train` + `sfx_cattle_scatter` | `48` -> `sfx_rockslide_rumble` | `49, 50` -> `sfx_ramp_gravel` -> `sfx_safe_stop_win` (veya `> 25 km/s` ise `sfx_crash_derail`).
- `10 Kabin Müdahalesi`: `Dinamik Fren` -> `sfx_brake_screech` (`Buz`da `sfx_brake_ice_slip`) | `Buhar Tahliye` -> `sfx_steam_release` | `Kum` -> `sfx_sand_spray` | `Isıtıcı` -> `sfx_heater_hiss` | `Vagon Koparma` -> `sfx_coupler_detach` | `Soğutma` -> `sfx_boiler_cool` | `Koçbaşı` -> `sfx_ram_smash` | `Kurtarma Kancası` -> `sfx_rescue_hook` | `Köpük` -> `sfx_foam_extinguish` | `Manyetik Çapa` -> `sfx_anchor_drop`.
