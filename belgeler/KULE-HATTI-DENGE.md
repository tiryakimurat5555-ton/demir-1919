# KULE HATTI — Sayısal Denge, TalkBack & 131 Benzersiz Ses Haritası

> Bağlı Motor: `KULE-HATTI.md` | `16a` | `16b`

---

## 1. SAYISAL DENGE TABLOSU
- Kule Canları: `Sol / Sağ Kule = 1000 HP` | `Ana Kale = 1800 HP` (Kule menzili: `Bölge 0–1`, saniyede `1` ok atışı, yer+hava).
- İksir Ekonomisi: Başlangıç `5 İksir`, Maksimum `10 İksir` | Normal `2.6 sn / +1`, Son `60 sn` (`2×`) `1.3 sn / +1`.
- Draft Süresi: `4` seçim x `4 sn` (`16 sn` hızlı hazırlık; süre dolarsa sistem en dengeli olanı otomatik seçer).
- Birim Hızları (`5` Bölge): `Hızlı (0.9 sn/bölge)` | `Orta (1.5 sn/bölge)` | `Yavaş (2.5 sn/bölge)` | `Uçan (Hava katmanı, yer engeline takılmaz)`.

---

## 2. KISA TALKBACK BİLDİRİMLERİ (GERÇEK ZAMANLI TEMPO DOSTU)
Gerçek zamanlı akışı boğmamak için uzun cümle okunmaz; yalnızca kritik olaylar kısa bildirilir:
- `Olumlu`: `Sol kule %50!` | `Sağ kule yıkıldı!` | `İksir 10!` | `2× İksir başladı!` | `Zafer — Ana Kale düştü!`
- `Olumsuz`: `Sol hatta Ejder!` | `Sağ kule %25!` | `Sol kule düştü!` | `Kalen saldırı altında!`
- `Dengeli`: `Köprüde çarpışma sürüyor.` | `Ani Ölüm — ilk kule kazanır!`

---

## 3. `54/54` KART İMZALI & PAYLAŞIMLI SES HARİTASI (`131` BENZERSİZ SES ID)
Her `54` kartın kendi benzersiz çıkış (`Spawn / Place / Cast`) sesine ek olarak, yürüyüş/uçuş, saldırı, darbe, ölüm ve arayüz için ortak materyal aileleri kullanılır (`Stereo Pan: Sol Hat = -0.85, Sağ Hat = +0.85`):

### 3.1 Genel Arena, İksir, Kule & Arayüz (`15` Ses)
1. `sfx_arena_crowd_loop`: Uzak stadyum uğultusu ve savaş davulu ambiyansı (`10.0 sn loop`).
2. `sfx_elixir_tick` / `sfx_elixir_full`: İksir dolum damlası (`0.35 sn`) ve `10` iksir kristal çınlaması (`0.6 sn`).
3. `sfx_double_elixir_horn`: Son `60 sn` `2× İksir` savaş borazanı (`1.6 sn`).
4. `sfx_tower_arrow` / `sfx_tower_hit`: Kule savunma ok atışı (`0.45 sn`) ve kule duvarına çarpan darbe (`0.6 sn`).
5. `sfx_tower_collapse` / `sfx_king_wake`: Kule yıkılma taş çöküşü (`2.2 sn`) ve Ana Kale uyanma zırh sesi (`1.5 sn`).
6. `sfx_match_win` / `sfx_match_lose`: Zafer fanfarı (`2.4 sn`) ve yenilgi davulu (`2.0 sn`).
7. `sfx_ui_card_select` / `sfx_ui_lane_deploy` / `sfx_draft_pick`: Kart seçme (`0.35 sn`), köprüye sürme (`0.45 sn`) ve Draft seçimi (`0.5 sn`).
8. `sfx_arena_modifier` / `sfx_sudden_death`: Maç başı rastgele arena kuralı anonsu (`1.2 sn`) ve `60 sn` Ani Ölüm alarmı (`1.8 sn`).

### 3.2 Yürüme, Uçuş, Saldırı, Darbe & Ölüm Aileleri (`42` Ses)
9. Yürüme & Uçuş (`15`): `sfx_move_scout_sprint` (`0.7 sn`, İzci), `sfx_move_mage_glide` (`0.8 sn`, Büyücü/Rahip), `sfx_move_march_squad` (`0.9 sn`, Piyade/Mızraklı), `sfx_move_skeleton_walk` (`0.8 sn`, İskelet), `sfx_move_beast_prowl` (`0.8 sn`, Kurt/Hydra), `sfx_move_steam_tank` (`1.2 sn`, Buharlı Tank), `sfx_move_light_foot` (`0.55 sn`), `sfx_move_heavy_armor` (`0.7 sn`), `sfx_move_giant_stomp` (`0.85 sn`), `sfx_move_hoof_gallop` (`0.65 sn`), `sfx_move_swarm_scurry` (`0.75 sn`), `sfx_move_wing_flap` (`2.5 sn` uçuş loop), `sfx_move_balloon_flight` (`3.5 sn` balon sıcak hava + sepet rüzgar loop), `sfx_move_bats_flutter` (`2.0 sn` uçan yarasa sürüsü loop), `sfx_move_wheels_creak` (`0.8 sn`).
10. Saldırı (`15`): `sfx_atk_sword`, `sfx_atk_spear`, `sfx_atk_dagger`, `sfx_atk_bow`, `sfx_atk_crossbow`, `sfx_atk_musket`, `sfx_atk_heavy_smash`, `sfx_atk_boulder`, `sfx_atk_fire`, `sfx_atk_ice`, `sfx_atk_lightning`, `sfx_atk_poison`, `sfx_atk_heal_wave`, `sfx_atk_wind_push`, `sfx_atk_balloon_bomb`, artı birimlere özel saldırılar: `sfx_atk_ejderha`, `sfx_atk_ates_koc`, `sfx_atk_buz_ankasi`, `sfx_atk_buz_buyucu`, `sfx_atk_minotor`, `sfx_atk_golem`, `sfx_atk_hydra`, `sfx_atk_sovalye`, `sfx_atk_piyade`, `sfx_atk_sentor`, `sfx_atk_isinlanma`, `sfx_atk_kurtlar`, `sfx_atk_suvari`, `sfx_atk_buharli_tank`, `sfx_atk_siren_lure`, `sfx_atk_yarasa`, `sfx_atk_kartal`, `sfx_atk_gargoyle` (`0.85–1.8 sn`).
11. Darbe (`3`), Ölüm (`7`: İnsan, İskelet, Canavar, Büyü, Zırhlı Şövalye/Çelik Dev, Trol/Balyoz Dev, Ejderha/Hidra), Parçalanma & Yapı Yıkım (`2`): `sfx_hit_armor`, `sfx_hit_flesh`, `sfx_hit_shield` | `sfx_die_human`, `sfx_die_skeleton`, `sfx_die_beast`, `sfx_die_magic`, `sfx_die_knight_armor`, `sfx_die_trol_giant`, `sfx_die_dragon_boss` | `sfx_split_spawn` (`0.9 sn`), `sfx_bldg_destroy` (`1.1 sn`).

### 3.3 Tüm `42` Birim Kartı İçin Benzersiz Çıkış (`Spawn`) İmza Sesleri (`42` Ses)
12. Askerler (`10`): `sfx_spawn_piyade`, `sfx_spawn_okcu`, `sfx_spawn_izci`, `sfx_spawn_mizrakli`, `sfx_spawn_suvari`, `sfx_spawn_arbaletci`, `sfx_spawn_tufekci`, `sfx_spawn_kocbasi`, `sfx_spawn_sifaci`, `sfx_spawn_sancaktar` (`0.8–1.4 sn`).
13. Ağır & Makineler (`8`): `sfx_spawn_sovalye`, `sfx_spawn_balyoz_dev`, `sfx_spawn_kusatma_kulesi`, `sfx_spawn_buharli_tank`, `sfx_spawn_tas_golem`, `sfx_spawn_celik_dev`, `sfx_spawn_ates_koc`, `sfx_spawn_kalkan_araba` (`1.4–2.4 sn`).
14. Uçanlar (`8`): `sfx_spawn_sahin`, `sfx_spawn_yarasa`, `sfx_spawn_ejderha`, `sfx_spawn_buz_ankasi`, `sfx_spawn_balon`, `sfx_spawn_kartal`, `sfx_spawn_melek`, `sfx_spawn_gargoyle` (`1.0–2.2 sn`).
15. Büyücüler (`8`): `sfx_spawn_ates_buyucu`, `sfx_spawn_buz_buyucu`, `sfx_spawn_elektrik_ustad`, `sfx_spawn_zehir_simyaci`, `sfx_spawn_cagirici_rahip`, `sfx_spawn_klon_ayna`, `sfx_spawn_isinlanma`, `sfx_spawn_ruzgar_buyucu` (`0.9–1.5 sn`).
16. Yaratık & Mitoloji (`8`): `sfx_spawn_kurtlar`, `sfx_spawn_iskeletler`, `sfx_spawn_minotor`, `sfx_spawn_hydra`, `sfx_spawn_sentor`, `sfx_spawn_kiklop`, `sfx_spawn_trol`, `sfx_spawn_siren` (`1.0–2.2 sn`).

### 3.4 Tüm `6` Yapı & `6` Büyü Kartı İçin Benzersiz Sesler (`14` Ses)
17. Yapı Kurulum (`2`) + `6` Yapı Fonksiyonu: `sfx_bldg_place_stone`, `sfx_bldg_place_wood` | `sfx_bldg_topcu_fire`, `sfx_bldg_zipkin_fire`, `sfx_bldg_havan_launch`, `sfx_bldg_ates_isini_beam`, `sfx_bldg_kisla_spawn`, `sfx_bldg_iksir_pump` (`0.8–1.5 sn`).
18. `6` Büyü: `sfx_spell_ok_saganagi`, `sfx_spell_alev_yagmuru`, `sfx_spell_buzul_dondurma`, `sfx_spell_yildirim`, `sfx_spell_ofke_iksiri`, `sfx_spell_sifa_cemberi` (`1.4–2.4 sn`).
