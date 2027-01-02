# KULE HATTI — Ana Oyun Ses Güncelleme & Eşleştirme Yönergesi (`125` Dosya)

> Bağlı Motor: `16_kule_hatti_motor.md` | `16a_ellidort_kart_havuzu.md` | `16c_denge_metinler_ve_ses_haritasi.md`
> Bu paket mevcut `kule_hatti/` ses klasöründeki eski dosyaların üzerine yazılacak iyileştirmeleri, birimlere özel yeni yürüyüş/uçuş seslerini ve özel saldırı varyantlarını içerir.

---

## 1. MEVCUT SESLERİN ÜZERİNE YAZILACAKLAR (`3` Dosya)
1. `sfx_spawn_ates_koc.ogg`: `17. Ateş Püskürten Koç` çıkış (`Spawn`) sesi olarak eski dosyanın üzerine yazılır (`1.80 sn`).
2. `sfx_spawn_balon.ogg`: `23. Zırhlı Balon` çıkış (`Spawn`) sesi olarak eski dosyanın üzerine yazılır (`1.60 sn`, deniz/kürek ambiyansından arındırılmış).
3. `sfx_spawn_buz_buyucu.ogg`: `28. Buz Büyücüsü` çıkış (`Spawn`) sesi olarak eski dosyanın üzerine yazılır (`1.35 sn`, yıldırımsız saf buz/ayaz).

---

## 2. İKİ PARÇALI `START + LOOP` KURALI (`14` Dosya — KRİTİK: BAŞA SARMA YAPMA)
Aşağıdaki `7` birimde hareket sesi iki parçaya ayrılmıştır. `sfx_spawn_...` (sahaya iniş/çıkış sesi) ile `sfx_move_..._start` (yürüyüş başlangıç parçası) birbirinden tamamen ayrıdır; `sfx_spawn_...` sahaya inerken çalınır, birim yürümeye başladığında ise önce `_start` dosyasını `1` kez çal, `_start` bittiği milisaniyede kesintisiz (gapless) şekilde `_loop` dosyasını `loop=true` olarak başlat ve birim saldırıya geçene/durana/ölene kadar döndür (en baştan `_loop` veya `_start` tek başına `loop=true` yapılmaz):

1. `18. Kalkan Duvarı Arabası`:
   - `sfx_move_kalkan_araba_start.ogg` (`1.18 sn`, `1` kez) -> bittiği an `sfx_move_kalkan_araba_loop.ogg` (`0.58 sn`, `loop=true`).
2. `13. Yürüyen Kuşatma Kulesi`:
   - `sfx_move_kusatma_kulesi_start.ogg` (`1.22 sn`, `1` kez) -> bittiği an `sfx_move_kusatma_kulesi_loop.ogg` (`0.47 sn`, `loop=true`).
3. `37. Minotor`:
   - `sfx_move_minotor_start.ogg` (`1.04 sn`, `1` kez) -> bittiği an `sfx_move_minotor_loop.ogg` (`1.10 sn`, `loop=true`).
4. `41. Trol`:
   - `sfx_move_trol_start.ogg` (`1.18 sn`, `1` kez) -> bittiği an `sfx_move_trol_loop.ogg` (`1.26 sn`, `loop=true`).
5. `12. Balyozlu Dev`:
   - `sfx_move_balyoz_dev_start.ogg` (`1.18 sn`, `1` kez) -> bittiği an `sfx_move_balyoz_dev_loop.ogg` (`1.34 sn`, `loop=true`).
6. `40. Kiklop`:
   - `sfx_move_kiklop_start.ogg` (`1.14 sn`, `1` kez) -> bittiği an `sfx_move_kiklop_loop.ogg` (`1.24 sn`, `loop=true`).
7. `8. Kuşatma Koçbaşısı`:
   - `sfx_move_kocbasi_start.ogg` (`0.56 sn`, `1` kez) -> bittiği an `sfx_move_kocbasi_loop.ogg` (`0.61 sn`, `loop=true`).

---

## 3. TEK DOSYA HAZIR LOOP & ÖZEL YÜRÜYÜŞ / UÇUŞ SESLERİ (`37` Dosya)
1. `5. Süvari Akıncısı`: `sfx_move_suvari.ogg` (`0.63 sn`, adımlar arası `160 ms` doğal boşlukla tam döngü; doğrudan `loop=true`, yavaşlatma uygulama, hücumda `playbackRate = 1.15` yapılabilir).
2. `3. Çift Hançerli İzci`: `sfx_move_izci.ogg` (`1.10 sn`, `sfx_move_scout_sprint` yerine `loop=true`).
3. `17. Ateş Püskürten Koç`: `sfx_move_ates_koc.ogg` (`1.35 sn`, `sfx_move_wheels_creak` yerine `loop=true`).
4. `25. Fırtına Meleği`: `sfx_move_melek.ogg` (`1.35 sn`, `sfx_move_wing_flap` yerine `loop=true`).
5. `38. Hydra Yavrusu`: `sfx_move_hydra.ogg` (`1.25 sn`, `sfx_move_beast_prowl` yerine `loop=true`).
6. `35. Kurt Sürüsü` (`2` Rastgele/Dönüşümlü Varyant): `sfx_move_kurtlar.ogg` ve `sfx_move_kurtlar2.ogg` (`1.25 sn`, `sfx_move_beast_prowl` yerine dönüşümlü/rastgele `loop=true`).
7. `21. Alev Ejderhası`: `sfx_move_ejderha.ogg` (`1.45 sn`, `sfx_move_wing_flap` yerine `loop=true`).
8. `22. Buz Ankası`: `sfx_move_buz_ankasi.ogg` (`1.35 sn`, `sfx_move_wing_flap` yerine `loop=true`).
9. `19. Şahin Binicisi`: `sfx_move_sahin.ogg` (`1.20 sn`, `sfx_move_wing_flap` yerine `loop=true`).
10. `24. Kraliyet Kartalı`: `sfx_move_kartal.ogg` (`1.25 sn`, `sfx_move_wing_flap` yerine `loop=true`).
11. `26. Gargoyle`: `sfx_move_gargoyle.ogg` (`1.25 sn`, `sfx_move_wing_flap` yerine `loop=true`).
12. `39. Sentor`: `sfx_move_sentor.ogg` (`1.10 sn`, `sfx_move_hoof_gallop` yerine `loop=true`).
13. `15. Taş Golem`: `sfx_move_tas_golem.ogg` (`1.45 sn`, `sfx_move_giant_stomp` yerine `loop=true`).
14. `16. Çelik Dev`: `sfx_move_celik_dev.ogg` (`1.40 sn`, `sfx_move_giant_stomp` yerine `loop=true`).
15. `11. Demir Zırhlı Şövalye`: `sfx_move_sovalye.ogg` (`1.25 sn`, `sfx_move_heavy_armor` yerine `loop=true`).
16. `42. Siren`: `sfx_move_siren.ogg` (`1.30 sn`, `sfx_move_mage_glide` yerine `loop=true`).
17. `27. Ateş Büyücüsü`: `sfx_move_ates_buyucu.ogg` (`1.25 sn`, `sfx_move_mage_glide` yerine `loop=true`).
18. `28. Buz Büyücüsü`: `sfx_move_buz_buyucu.ogg` (`1.25 sn`, `sfx_move_mage_glide` yerine `loop=true`).
19. `29. Elektrik Üstadı`: `sfx_move_elektrik_ustad.ogg` (`1.25 sn`, `sfx_move_mage_glide` yerine `loop=true`).
20. `30. Zehir Simyacısı`: `sfx_move_zehir_simyaci.ogg` (`1.25 sn`, `sfx_move_mage_glide` yerine `loop=true`).
21. `34. Rüzgar Büyücüsü`: `sfx_move_ruzgar_buyucu.ogg` (`1.25 sn`, `sfx_move_mage_glide` yerine `loop=true`).
22. `31. Çağırıcı Rahip` (`2` Rastgele/Dönüşümlü Varyant): `sfx_move_cagirici_rahip.ogg` ve `sfx_move_cagirici_rahip2.ogg` (`1.25 sn`, yürüyüş boyunca dönüşümlü/rastgele `loop=true`).
23. `9. Sıhhiye Şifacısı` (`2` Rastgele/Dönüşümlü Varyant): `sfx_move_sifaci.ogg` ve `sfx_move_sifaci2.ogg` (`1.25 sn`, yürüyüş boyunca dönüşümlü/rastgele `loop=true`).
24. `10. Sancaktar`: `sfx_move_sancaktar.ogg` (`1.25 sn`, `sfx_move_march_squad` yerine `loop=true`).
25. `1. Kalkanlı Piyade` (`2` Rastgele/Dönüşümlü Varyant): `sfx_move_piyade.ogg` ve `sfx_move_piyade2.ogg` (`1.25 sn`, yürüyüş boyunca dönüşümlü/rastgele `loop=true`).
26. `2. Uzun Yaylı Okçu`: `sfx_move_okcu.ogg` (`1.25 sn`, `sfx_move_light_foot` yerine `loop=true`).
27. `4. Mızraklı Muhafız`: `sfx_move_mizrakli.ogg` (`1.25 sn`, `sfx_move_march_squad` yerine `loop=true`).
28. `6. Ağır Arbaletçi`: `sfx_move_arbaletci.ogg` (`1.25 sn`, `sfx_move_light_foot` yerine `loop=true`).
29. `7. Barut Tüfekçisi`: `sfx_move_tufekci.ogg` (`0.97 sn`, `sfx_move_light_foot` yerine `loop=true`).
30. `32. Klon Aynacısı` (`2` Rastgele/Dönüşümlü Varyant): `sfx_move_klon_aynacisi.ogg` ve `sfx_move_klon_aynacisi2.ogg` (`1.10 sn`, `sfx_move_mage_glide` yerine yürüyüş boyunca dönüşümlü/rastgele `loop=true`).
31. `33. Işınlanma Ustası` (`2` Özel `2+1 / 3+1` Tetiklenme Varyantı): `sfx_move_isinlanma_ustasi.ogg` ve `sfx_move_isinlanma_ustasi2.ogg` (`1.10 sn`, `sfx_move_mage_glide` yerine özel kural: `sfx_move_isinlanma_ustasi.ogg` üst üste `2` veya `3` kez çaldıktan sonra `sfx_move_isinlanma_ustasi2.ogg` `1` kez tetiklenir; yürüyüş boyunca bu `2+1` veya `3+1` döngüyle çalınır).

---

## 4. ÖZEL SALDIRI VARYANTLARI (`29` Dosya)
1. `27. Ateş Büyücüsü` (`3` Dönüşümlü/Rastgele Varyant — `sfx_atk_fire` yerine):
   - `sfx_atk_ates_buyucu.ogg`, `sfx_atk_ates_buyucu2.ogg`, `sfx_atk_ates_buyucu3.ogg` (`1.20 sn`, her saldırıda dönüşümlü veya rastgele biri çalınır).
2. `2. Uzun Yaylı Okçu` (`2` Dönüşümlü/Rastgele Varyant — `sfx_atk_bow` yerine):
   - `sfx_atk_okcu.ogg`, `sfx_atk_okcu2.ogg` (`1.05 sn`, her saldırıda dönüşümlü veya rastgele biri çalınır).
3. `4. Mızraklı Muhafız` (`2` Dönüşümlü/Rastgele Varyant — `sfx_atk_spear` yerine):
   - `sfx_atk_mizrakli.ogg`, `sfx_atk_mizrakli2.ogg` (`1.05 sn`, her saldırıda dönüşümlü veya rastgele biri çalınır).
4. `7. Barut Tüfekçisi` (`sfx_atk_musket` yerine):
   - `sfx_atk_tufekci.ogg` (`1.01 sn`).
5. `8. Kuşatma Koçbaşısı` (`sfx_atk_heavy_smash` / `sfx_atk_boulder` yerine):
   - `sfx_atk_kocbasi.ogg` (`1.09 sn`).
6. `32. Klon Aynacısı` (özel saldırı):
   - `sfx_atk_klon_ayna.ogg` (`1.05 sn`).
7. `3. Çift Hançerli İzci` (`3` Dönüşümlü/Seri Varyant — `sfx_atk_dagger` yerine):
   - `sfx_atk_izci.ogg`, `sfx_atk_izci2.ogg`, `sfx_atk_izci3.ogg` (`0.57–0.75 sn`, her saldırıda dönüşümlü ve seri şekilde üst üste çalınır).
8. `9. Sıhhiye Şifacısı` (`sfx_atk_heal_wave` yerine):
   - `sfx_atk_sifaci.ogg` (`1.10 sn`).
9. `10. Sancaktar` (genel kılıç/mızrak yerine):
   - `sfx_atk_sancaktar.ogg` (`0.92 sn`).
10. `12. Balyozlu Dev` (`sfx_atk_heavy_smash` yerine):
   - `sfx_atk_balyoz_dev.ogg` (`1.20 sn`).
11. `13. Yürüyen Kuşatma Kulesi` (`sfx_atk_boulder` / `sfx_atk_heavy_smash` yerine):
   - `sfx_atk_kusatma_kulesi.ogg` (`1.15 sn`).
12. `16. Çelik Dev` (`sfx_atk_heavy_smash` yerine):
   - `sfx_atk_celik_dev.ogg` (`1.15 sn`).
13. `18. Kalkan Duvarı Arabası` (`sfx_atk_heavy_smash` yerine):
   - `sfx_atk_kalkan_araba.ogg` (`1.05 sn`).
14. `19. Şahin Binicisi` (`2` Özel `2+1 / 3+1` Tetiklenme Varyantı — genel mızrak/kılıç yerine):
   - `sfx_atk_sahin.ogg` ve `sfx_atk_sahin2.ogg` (`1.05 sn / 0.91 sn`, özel kural: `sfx_atk_sahin.ogg` üst üste `2` veya `3` kez çaldıktan sonra `sfx_atk_sahin2.ogg` `1` kez tetiklenir; saldırılar boyunca bu `2+1` veya `3+1` rastgele döngüyle çalınır).
15. `25. Fırtına Meleği` (`sfx_atk_heal_wave` / genel kılıç yerine):
   - `sfx_atk_melek.ogg` (`1.10 sn`).
16. `31. Çağırıcı Rahip` (genel büyü/asa vuruşu yerine):
   - `sfx_atk_cagirici_rahip.ogg` (`1.07 sn`).
17. `36. İskelet Ordusu` (`3` Dönüşümlü ve Rastgele Varyant — `sfx_atk_sword` / `sfx_atk_dagger` yerine):
   - `sfx_atk_iskelet_ordusu.ogg`, `sfx_atk_iskelet_ordusu2.ogg`, `sfx_atk_iskelet_ordusu3.ogg` (`0.82 sn`, her saldırıda dönüşümlü ve rastgele şekilde tetiklenir).
18. `40. Tek Gözlü Kiklop` (`sfx_atk_boulder` yerine):
   - `sfx_atk_kiklop.ogg` (`1.20 sn`).
19. `41. Kaya Trolü` (`2` Döngüsel ve Rastgele Varyant — `sfx_atk_heavy_smash` yerine):
   - `sfx_atk_trol.ogg` ve `sfx_atk_trol2.ogg` (`1.10 sn`, her saldırıda döngüsel ve rastgele şekilde işlenir).

---

## 5. BİRİME ÖZEL ÖLÜM & YIKILMA SESLERİ (`42` Dosya)
Ortak ölüm/yıkım aileleri (`sfx_die_...` / `sfx_bldg_destroy`) yerine aşağıdaki birimlerde doğrudan kendi materyaliyle tutarlı özel ölüm/yıkılma sesi çalınır:

1. `1. Kalkanlı Piyade`: `sfx_die_piyade.ogg` (`0.95 sn`).
2. `2. Uzun Yaylı Okçu`: `sfx_die_okcu.ogg` (`0.90 sn`).
3. `3. Çift Hançerli İzci`: `sfx_die_izci.ogg` (`0.85 sn`).
4. `4. Mızraklı Muhafız`: `sfx_die_mizrakli.ogg` (`0.95 sn`).
5. `5. Süvari Akıncısı`: `sfx_die_suvari.ogg` (`1.05 sn`).
6. `6. Tatar Arbaletçisi`: `sfx_die_arbaletci.ogg` (`0.95 sn`).
7. `7. Barut Tüfekçisi`: `sfx_die_tufekci.ogg` (`0.92 sn`).
8. `8. Kuşatma Koçbaşısı`: `sfx_die_kocbasi.ogg` (`1.15 sn`).
9. `9. Sıhhiye Şifacısı`: `sfx_die_sifaci.ogg` (`1.00 sn`).
10. `10. Sancaktar`: `sfx_die_sancaktar.ogg` (`0.95 sn`).
11. `11. Demir Zırhlı Şövalye`: `sfx_die_sovalye.ogg` (`1.05 sn`).
12. `12. Balyozlu Dev`: `sfx_die_balyoz_dev.ogg` (`1.20 sn`).
13. `13. Yürüyen Kuşatma Kulesi`: `sfx_die_kusatma_kulesi.ogg` (`1.25 sn`).
14. `14. Buharlı Zırhlı Tank`: `sfx_die_buharli_tank.ogg` (`1.20 sn`).
15. `15. Taş Golem`: `sfx_die_tas_golem.ogg` (`1.25 sn`).
16. `16. Çelik Dev`: `sfx_die_celik_dev.ogg` (`1.20 sn`).
17. `17. Ateş Püskürten Koç`: `sfx_die_ates_koc.ogg` (`1.15 sn`).
18. `18. Kalkan Duvarı Arabası`: `sfx_die_kalkan_araba.ogg` (`1.10 sn`).
19. `19. Şahin Binicisi`: `sfx_die_sahin.ogg` (`1.05 sn`).
20. `20. Yarasa Sürüsü`: `sfx_die_yarasa.ogg` (`0.95 sn`).
21. `21. Alev Ejderhası`: `sfx_die_ejderha.ogg` (`1.25 sn`).
22. `22. Buz Ankası`: `sfx_die_buz_ankasi.ogg` (`1.15 sn`).
23. `23. Zırhlı Balon`: `sfx_die_balon.ogg` (`1.20 sn`).
24. `24. Gök Kartalı`: `sfx_die_kartal.ogg` (`1.05 sn`).
25. `25. Fırtına Meleği`: `sfx_die_melek.ogg` (`1.10 sn`).
26. `26. Taş Gargoyle`: `sfx_die_gargoyle.ogg` (`1.10 sn`).
27. `27. Ateş Büyücüsü`: `sfx_die_ates_buyucu.ogg` (`1.05 sn`).
28. `28. Buz Büyücüsü`: `sfx_die_buz_buyucu.ogg` (`1.05 sn`).
29. `29. Elektrik Üstadı`: `sfx_die_elektrik_ustad.ogg` (`1.05 sn`).
30. `30. Zehir Simyacısı`: `sfx_die_zehir_simyaci.ogg` (`1.05 sn`).
31. `31. Çağırıcı Rahip`: `sfx_die_cagirici_rahip.ogg` (`1.05 sn`).
32. `32. Klon Aynacısı`: `sfx_die_klon_aynacisi.ogg` (`1.05 sn`).
33. `33. Işınlanma Ustası`: `sfx_die_isinlanma_ustasi.ogg` (`1.05 sn`).
34. `34. Rüzgar Büyücüsü`: `sfx_die_ruzgar_buyucu.ogg` (`1.05 sn`).
35. `35. Kurt Sürüsü`: `sfx_die_kurtlar.ogg` (`1.00 sn`).
36. `36. İskelet Ordusu`: `sfx_die_iskelet_ordusu.ogg` (`0.95 sn`).
37. `37. Minotor`: `sfx_die_minotor.ogg` (`1.15 sn`).
38. `38. Hydra Yavrusu`: `sfx_die_hydra.ogg` (`1.15 sn`).
39. `39. Sentor Okçusu`: `sfx_die_sentor.ogg` (`1.05 sn`).
40. `40. Tek Gözlü Kiklop`: `sfx_die_kiklop.ogg` (`1.20 sn`).
41. `41. Kaya Trolü`: `sfx_die_trol.ogg` (`1.15 sn`).
42. `42. Siren`: `sfx_die_siren.ogg` (`1.10 sn`).
