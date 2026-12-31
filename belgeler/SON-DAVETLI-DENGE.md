# SON DAVETLİ — Denge, Bot Mantığı, Metinler & 55 Stereo Ses Haritası

> Bağlı Motor: `15_son_davetli_motor.md` | `15a` | `15b`

---

## 1. OYUNCU DAĞILIMI, DEDEKTFİF ZAMANLAMASI & `SOLO` AKILLI BOT DENGESİ
- `4–5` Oyuncu: `1` Katil + `1` `3.` Taraf (opsiyonel) + `2–3` Konuk.
- `6–7` Oyuncu: `1` Baş Katil + `1` Suç Ortağı (`Sahtekar / Sabotajcı`) + `1` `3.` Taraf + `3–4` Konuk.
- `8–10` Oyuncu: `2` Katil + `1` Suç Ortağı + `1` `3.` Taraf + `4–6` Konuk.
- `Gerçek Zamanlı Süreler`: Oda geçişi `2.5–4.0 sn` | Katil infaz beklemesi `20 sn` | Ceset ölüm zamanı damgası (`"12 sn önce indirildi!"`) | Oylama `45 sn`.
- `Solo` Mod (`1` Oyuncu + `5–7` Akıllı Bot): Botlar gerçek zamanlı olarak `8` odaya girip görev yapar, ses çıkarır, üstlerine `Çamur / Kül` bulaştırır ve ceset bildirildiğinde son gördükleri kişiyi/odayı söyler (`Katil Bot` tutarlı yalan/alibi kurar!).

---

## 2. TALKBACK METİNLERİ (`OLUMLU / OLUMSUZ / DENGELİ`)
- Konak Görevleri & Oda Fonksiyonları:
  - `Olumlu`: `Kütüphane kasası açıldı — katilin Barut/Zehir izi tespit edildi!` | `Koruma saldırıyı engelledi — odada boğuşma sesi duyuldu!` | `Gözcü Kış Bahçesinde son 20 sn'de 2 kişi ve Çamur izi gördü!`
  - `Olumsuz`: `MAHZEN ŞALTERİ KESİLDİ! Tüm konak 20 sn karanlığa gömüldü!` | `Çalışma Odası defteri yakıldı — kayıtlar silindi!` | `Kapı kilitli — Çilingir bu odayı 12 sn kapattı!`
  - `Dengeli`: `Kütüphane ve Mutfaktan yalnızca normal görev sesleri duyuldu.`
- Ceset Kanıtları, İnfaz & İzler:
  - `Olumlu`: `Adli Tabip sahte izi ayıkladı — gerçek kanıt [Acı Badem Kokusu / Barut]!` | `[Oyuncu]'nun üstünde taze Kış Bahçesi Çamuru bulundu!`
  - `Olumsuz`: `[Oyuncu] [Oda]'da ölü bulundu — yanında Sahte Parmak İzi var!` | `Susturucu [Oyuncu]'nun konuşma hakkını kilitledi!`
  - `Dengeli`: `Odada çamur izi var ama son 20 sn'de 3 kişi birden odaya girmiş.`
- Oylama, Hırsız & Oyun Sonu:
  - `Olumlu`: `DOĞRU KARAR! [Baş Katil] kilitlendi — Konuklar kazandı!` | `Polis çağrısı ve çıkış kilidi %100 tamamlandı — konaktan sağ çıkıldı!`
  - `Olumsuz`: `YANLIŞ KİŞİ ATILDI! [Kışkırtıcı] kahkahayla tek başına kazandı!` | `Kasa Hırsızı 3 mücevheri alıp karanlıkta kaçtı!` | `Katiller çoğunluğu ele geçirdi!`
  - `Dengeli`: `Oylar eşit çıktı — kimse mahzene kilitlenmedi; konakta keşif kaldığı yerden devam ediyor.`

---

## 3. TARAFSIZ `3` KATMANLI SES OPTİMİZASYONU & STEREO HARİTA (`55` SES ID)
- `Katman 1 — Oda Mesafe Filtresi`: Kendi odandaki sesler `%100` net çalar; komşu koridor/odadan gelen sesler `%45` ses + boğuk duvar filtresi ve `Sol/Sağ` stereo yönüyle duyulur; uzak odalardaki küçük sesler susturulur (yalnızca `Saat Kulesi Çanı`, `Kış Bahçesi Cam Kırılması` ve `Mahzen Şalter Kesintisi` tüm konakta yankılanır!).
- `Katman 2 — TalkBack Audio Ducking`: TalkBack metin okurken fırtına ve saat tik-tak sesi otomatik `%30`'a kısılır.
- `Katman 3 — Tarafsız İpucu İlkesi`: Sesler kimseyi doğrudan suçlamaz (`"Kütüphane'den kasa sesi geldi"` — bunu Konuk da, Hırsız da, Katil de yapmış olabilir!).
1. `sfx_storm_mansion_loop`: Konak dışındaki fırtına, rüzgar ve uzak gök gürültüsü (`loop`).
2. `sfx_clock_tick_loop`: Konağın içindeki ağır sarkacın gerilimli tik-tak sesi (`loop`).
3. `sfx_footstep_wood_1..3` / `sfx_footstep_mud_1..3` / `sfx_footstep_stone_1..3`: Ahşap, çamurlu (`Kış Bahçesi`) ve taş/mermer (`Mahzen / Saat Kulesi`) zeminler için `3`'er doğal adım varyantı (`0.55 sn`).
4. `sfx_door_creak` / `sfx_door_lock_bolt`: Ağır meşe kapı gıcırtısı ve Çilingir sürgü kilitleme sesi (`0.8 sn`).
5. `sfx_secret_passage`: Kütüphane gizli kitaplık geçidinin taş/tahta kayma sesi (`1.2 sn`).
6. `sfx_safe_dial_click` / `sfx_safe_open`: Şifreli kasa kadran tıkırtısı ve ağır kasa kapağı açılışı (`1.3 sn`).
7. `sfx_breaker_clunk` / `sfx_lights_restore`: Mahzen şalterinin sert düşüşü (elektrik kesintisi) ve geri açılma uğultusu (`1.0 sn`).
8. `sfx_paper_flip` / `sfx_paper_burn`: Ziyaretçi defteri sayfa çevirme ve şöminede/defterde yanma çıtırtısı (`1.1 sn`).
9. `sfx_glass_shatter`: Kış Bahçesi cam kırılma yankısı (`1.0 sn`, tüm konakta duyulur!).
10. `sfx_bell_tower_toll`: Saat Kulesi dev pirinç çanının derin yankısı (`2.2 sn`).
11. `sfx_gear_grind`: Saat Kulesi dişlilerinin onarılma ve dönme sesi (`1.1 sn`).
12. `sfx_fireplace_crackle` / `sfx_candle_light`: Şömine alevi çıtırtısı ve şamdan yakma kibrit sesi (`0.9 sn`).
13. `sfx_potion_pour` / `sfx_poison_bubble`: Mutfak şişe dökülmesi ve zehir kaynama fokurtusu (`1.0 sn`).
14. `sfx_soup_heal`: Şifa/çorba hazırlanma ve rahatlama akoru (`0.9 sn`).
15. `sfx_knife_slash` / `sfx_gunshot_muffled` / `sfx_poison_gasp`: Kesici darbe, boğuk tabanca ve zehirlenme nefesi (`0.9 sn`).
16. `sfx_scuffle_block`: Koruma ile Katil boğuşması ve devrilen eşya sesi (`1.2 sn`).
17. `sfx_clue_found` / `sfx_forensic_ping`: Kanıt bulma notası ve Adli Tabip doğrulama tınısı (`0.7 sn`).
18. `sfx_jewel_steal`: Kasa Hırsızı mücevher kesesi şıngırtısı (`0.8 sn`).
19. `sfx_silencer_gag`: Susturucu mühürleme tıslaması (`0.6 sn`).
20. `sfx_vote_bell` / `sfx_mahzen_slam`: Oylama başlangıç zili ve mahzen demir kapısının kapanması (`1.3 sn`).
21. `sfx_meeting_alert` / `sfx_siren_police`: Ceset bildirimi/oylama gerilim akoru ve Konuk zaferinde uzaktan yaklaşan polis sireni (`2.0 sn`).
22. `sfx_jester_laugh` / `sfx_killer_victory`: Kışkırtıcı kahkahası ve Katil zaferi karanlık gong (`2.0 sn`).
23. `sfx_basement_drip_loop`: `Mahzen` ve taş alt kat odalarında nemli oda ve su damlama ambiyansı (`loop`).
24. `sfx_telephone_ring` / `sfx_lockpick_force` / `sfx_plant_rustle`: `Çalışma Odası` eski telefon zili (`1.2 sn`), `Giriş Holü` kilit zorlama (`1.0 sn`) ve `Kış Bahçesi / Mahzen` bitki-fıçı hışırtısı (`0.7 sn`).
25. `sfx_library_ambience_loop` / `sfx_study_ambience_loop` / `sfx_kitchen_ambience_loop` / `sfx_conservatory_rain_loop` / `sfx_dining_hearth_loop`: `Kütüphane`, `Çalışma Odası`, `Mutfak`, `Kış Bahçesi` ve `Yemek Salonu` için odaya özel sürekli arka plan ambiyansları (`loop`).
26. `sfx_vote_cast` / `sfx_vote_tie` / `sfx_ghost_transition` / `sfx_ability_ready`: Oy verme tiki (`0.5 sn`), oylama berabere tonu (`1.0 sn`), hayalet moduna geçiş (`1.2 sn`) ve yetenek hazır bildirimi (`0.45 sn`).
