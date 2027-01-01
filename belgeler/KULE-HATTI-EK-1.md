# KULE HATTI — Ek Kart Paketi 1 (14 Yeni Kart & 66 Özel Ses Dosyası)

> Bağlı Motor: `16_kule_hatti_motor.md` | `16a_ellidort_kart_havuzu.md` | `16c_denge_metinler_ve_ses_haritasi.md`
> Kural: Her kart `İksir (1–8) | Hedef | Hız | Can (HP) | Hasar & Vuruş Aralığı` değerleriyle tanımlıdır (`Kuleler: 1000 / 1800 HP`). Toplam kart havuzu bu paketle `54 + 14 = 68` karta çıkar.

---

## 1. YENİ KART HAVUZU (`55`–`68`)

### Askerler (`2` Kart)
55. `Kementli Avcı` (`3 İksir | Yer+Hava | Orta | 220 HP | 60 Hasar / 1.3 sn`): Uçan birime kement atarak `2 sn` yere çeker (yer birimleri de vurabilsin diye) ve hızını yarıya düşürür.
56. `Lağım Kazıcı` (`3 İksir | Yer | Hızlı | 310 HP | 65 Hasar / 1.1 sn`): Yer altından ilerleyip köprüyü geçer, doğrudan seçilen `Bölge 3` veya `4`'te yüzeye çıkar!

### Ağır & Makineler (`2` Kart)
57. `Ağır Topçu Kızağı` (`5 İksir | Yer+Hava | Yavaş | 410 HP | 135 Uzun Alan / 2.4 sn`): `2` bölge öteden ağır gülle atar, dar alan hasarı verir.
58. `Çivili Silindir` (`4 İksir | Yer | Orta | 520 HP | 75 Ezme / 1.0 sn`): Önündeki yolu döne döne ezer, temas ettiği yerdeki sürüyü biçer.

### Uçanlar (`2` Kart)
59. `Fırtına Albatrosu` (`4 İksir | Yer+Hava | Uçan Orta | 330 HP | 70 Zincir / 1.4 sn`): Saldırısı yakındaki `2` hedefe elektrik gibi seker.
60. `Barut Zeplini` (`6 İksir | Bina | Uçan Yavaş | 780 HP | 140 Hasar / 1.9 sn`): Doğrudan kuleye süzülür; düşerse yere `160` alan patlaması bırakır.

### Büyücüler & Kontrol (`2` Kart)
61. `Ayna Yanılsamacısı` (`3 İksir | Yer+Hava | Orta | 200 HP | 48 Hasar / 1.2 sn`): İnişte yanında `1` adet `1 HP`'lik sahte kopya çıkarır; rakibin ilk vuruşunu boşa harcatır.
62. `Mıknatıs Ustası` (`4 İksir | Yer | Orta | 340 HP | 45 Hasar / 1.4 sn`): Zırhlı ve mekanik düşmanları her `3 sn`'de `1` bölge geri çeker ve yavaşlatır.

### Yaratıklar (`2` Kart)
63. `Kristal Akrep` (`4 İksir | Yer | Hızlı | 350 HP | 75 + 25 Zehir / 1.1 sn`): Hızlı sokar, hedefi `3 sn` zehirler.
64. `Lav Semenderi` (`5 İksir | Yer | Orta | 560 HP | 90 Hasar / 1.4 sn`): Ölürken bastığı bölgede `3 sn` süren sıcak lav izi (`40/sn`) bırakır.

### Kurulabilen Yapılar (`2` Kart)
65. `Sismik Davul Kulesi` (`4 İksir | Yer | 35 sn | 480 HP | 55 Alan / 1.8 sn`): Her vuruşta etrafındaki yer birimlerini `0.4 sn` sarsıp yavaşlatır.
66. `Ağ Tuzak Atölyesi` (`3 İksir | Yer+Hava | 30 sn | 320 HP | 25 Hasar / 2.5 sn`): Yaklaşan ilk düşmanı `2.5 sn` ağa yakalayıp sabitler.

### Taktiksel Büyüler (`2` Kart)
67. `Ters Rüzgar` (`2 İksir | Yer+Hava | Anında | 35 Hasar + Geri İtme`): Seçilen bölgedeki tüm düşmanları `1` bölge geriye iter!
68. `Çift Yönlü Geçit` (`4 İksir | Yer | Anında | Özel`): Bir hattaki kendi `1` birimini anında diğer köprünün aynı bölgesine ışınlar (`Split Push` sürprizi).

---

## 2. SES MOTORU & KESİNTİSİZ LOOP ENTEGRASYON KURALLARI

Bu paketteki `66` `.ogg` dosyası `kule_hatti_ek/` klasöründedir (`Stereo Pan` motor tarafından `Sol = -0.85`, `Sağ = +0.85` olarak uygulanır; tüm ham dosyalar merkezlenmiştir):

1. İki Parçalı `Start + Loop` Yürüyüş/Uçuş Kuralı (KRİTİK — Başa Sarma Hatası Yapma):
   - Aşağıdaki `4` birimin yürüyüş/uçuş sesini tek dosyadan baştan loop yapma; daima önce `_start` dosyasını `1` kez çal, `_start` bittiği milisaniyede kesintisiz (gapless) şekilde `_loop` dosyasını `loop=true` olarak başlat ve birim saldırıya geçene/durana/ölene kadar döndür:
     - `Çivili Silindir`: `sfx_move_civili_silindir_start` (`1` kez) -> `sfx_move_civili_silindir_loop` (`loop=true`)
     - `Barut Zeplini`: `sfx_move_barut_zeplini_start` (`1` kez) -> `sfx_move_barut_zeplini_loop` (`loop=true`)
     - `Kristal Akrep`: `sfx_move_kristal_akrep_start` (`1` kez) -> `sfx_move_kristal_akrep_loop` (`loop=true`)
     - `Lav Semenderi`: `sfx_move_lav_semenderi_start` (`1` kez) -> `sfx_move_lav_semenderi_loop` (`loop=true`)
2. Saldırı Hazırlığı & Çarpma Ayrımı:
   - `Fırtına Albatrosu`: Uçuşta `sfx_move_firtina_albatrosu` çalar; saldırı öncesi kısa hazırlık/kanat yükselmesinde `sfx_charge_firtina_albatrosu`, ardından vuruş anında `sfx_atk_firtina_albatrosu` çalar.
   - `Ağır Topçu Kızağı`: Top ateşlendiği an `sfx_atk_topcu_kizagi` (fırlatma), gülle `2` bölge ötedeki hedefe vardığı an `sfx_hit_topcu_kizagi` (patlama) çalar; mesafe farkında senkron bozulmaz.
3. Özel Çekme Efektleri:
   - `Kementli Avcı` uçanı yere çektiğinde `sfx_pull_kementli_avci` çalar.
   - `Mıknatıs Ustası` zırhlı/mekanik düşmanı geri çektiğinde `sfx_pull_miknatis_ustasi` çalar.
4. Çoklu Varyant Seçimi:
   - Aynı olay için birden fazla dosya verilenlerde (`sfx_atk` + `sfx_atk2` + `sfx_atk3`, `sfx_spawn` + `sfx_spawn2` + `sfx_spawn3`, `sfx_die` + `sfx_die2`) her tetiklemede rastgele (`random`) biri çalınır. `Ayna Yanılsamacısı` için ana birim `sfx_atk_ayna_yanilsamaci`, `1 HP` sahte kopya `sfx_atk2_ayna_yanilsamaci` kullanabilir.
5. Ortak Ölüm Ailesi Kullanımı:
   - İnsan birimler olan `Kementli Avcı` ve `Lağım Kazıcı` öldüğünde ana oyundaki `sfx_die_human` sesini kullanır; diğer `10` birim ve yapının tamamının kendi benzersiz ölüm/yıkılış sesi bu pakettedir.

---

## 3. KART BAZLI TAM SES HARİTASI (`66 / 66` DOSYA)

1. `Kementli Avcı` (`4` ses): `sfx_spawn_kementli_avci` | `sfx_move_kementli_avci` | `sfx_atk_kementli_avci` | `sfx_pull_kementli_avci` (+ Ölüm: `sfx_die_human`)
2. `Lağım Kazıcı` (`3` ses): `sfx_spawn_lagim_kazici` | `sfx_move_lagim_kazici` | `sfx_atk_lagim_kazici` (+ Ölüm: `sfx_die_human`)
3. `Ağır Topçu Kızağı` (`5` ses): `sfx_spawn_topcu_kizagi` | `sfx_move_topcu_kizagi` | `sfx_atk_topcu_kizagi` | `sfx_hit_topcu_kizagi` | `sfx_die_topcu_kizagi`
4. `Çivili Silindir` (`5` ses): `sfx_spawn_civili_silindir` | `sfx_move_civili_silindir_start` + `sfx_move_civili_silindir_loop` | `sfx_atk_civili_silindir` | `sfx_die_civili_silindir`
5. `Fırtına Albatrosu` (`5` ses): `sfx_spawn_firtina_albatrosu` | `sfx_move_firtina_albatrosu` | `sfx_charge_firtina_albatrosu` | `sfx_atk_firtina_albatrosu` | `sfx_die_firtina_albatrosu`
6. `Barut Zeplini` (`5` ses): `sfx_spawn_barut_zeplini` | `sfx_move_barut_zeplini_start` + `sfx_move_barut_zeplini_loop` | `sfx_atk_barut_zeplini` | `sfx_die_barut_zeplini`
7. `Ayna Yanılsamacısı` (`5` ses): `sfx_spawn_ayna_yanilsamaci` | `sfx_move_ayna_yanilsamaci` | `sfx_atk_ayna_yanilsamaci` + `sfx_atk2_ayna_yanilsamaci` | `sfx_die_ayna_yanilsamaci`
8. `Mıknatıs Ustası` (`5` ses): `sfx_spawn_miknatis_ustasi` | `sfx_move_miknatis_ustasi` | `sfx_atk_miknatis_ustasi` | `sfx_pull_miknatis_ustasi` | `sfx_die_miknatis_ustasi`
9. `Kristal Akrep` (`10` ses): `sfx_spawn_kristal_akrep`, `sfx_spawn_kristal_akrep2`, `sfx_spawn_kristal_akrep3` | `sfx_move_kristal_akrep_start` + `sfx_move_kristal_akrep_loop` | `sfx_atk_kristal_akrep`, `sfx_atk_kristal_akrep2`, `sfx_atk_kristal_akrep3` | `sfx_die_kristal_akrep`, `sfx_die_kristal_akrep2`
10. `Lav Semenderi` (`7` ses): `sfx_spawn_lav_semenderi` | `sfx_move_lav_semenderi_start` + `sfx_move_lav_semenderi_loop` | `sfx_atk_lav_semenderi`, `sfx_atk_lav_semenderi2`, `sfx_atk_lav_semenderi3` | `sfx_die_lav_semenderi`
11. `Sismik Davul Kulesi` (`5` ses): `sfx_spawn_sismik_davul` | `sfx_atk_sismik_davul`, `sfx_atk_sismik_davul2` | `sfx_die_sismik_davul`, `sfx_die_sismik_davul2`
12. `Ağ Tuzak Atölyesi` (`4` ses): `sfx_spawn_ag_tuzak` | `sfx_atk_ag_tuzak`, `sfx_atk_ag_tuzak2` | `sfx_die_ag_tuzak`
13. `Ters Rüzgar` (`1` ses): `sfx_spell_ters_ruzgar`
14. `Çift Yönlü Geçit` (`2` ses): `sfx_spell_cift_yonlu_gecit`, `sfx_spell_cift_yonlu_gecit2`
