# KÜRE AVCISI — Erişilebilir Tasarım, Stereo Duvar Sekmesi, Ses & Metinler

> Bağlı Motor: `11_kure_avcisi_motor.md` | `11a_altmis_yaratik_ve_engeller.md` | Detaylı Ses Yönergesi: `11c_detayli_ses_yonergesi.md`

---

## 1. ERİŞİLEBİLİR GERÇEK ZAMANLI ARAYÜZ (`TAP-ONLY + STEREO + TALKBACK`)
- Her hamlede ekranda yalnızca `4` net alan bulunur (`48×48 dp`, sürükle-bırak yok; renk tek başına bilgi taşımaz):
  1. Üst Skor & Kademe Şeridi: `Puan: 3.450 | Kademe 2 | Tavan: 4/10 | Iskalama: 1/4 | Süre: 9 sn`.
  2. Canlı Nişan & Duvar Sekmesi Tarayıcısı: Açı değiştikçe anında konuşur (`"Sol Duvar Sekmesi -> 3. Sıra Yeşil, Kancalı Yengeç Altı, 6 küre kopar!"`) ve stereo kulaklıkta hedefin yönünden eşleşme tonu verir.
  3. Alt Kontrol Çubuğu (`4` Büyük Buton): `Sola Çevir` | `Sağa Çevir` | `ATEŞ ET` | `Küre Değiştir (Aktif: Kırmızı | Sonraki: Mavi)`.
  4. Anlık Olay & Kombo Akışı: Patlama, zincirleme kopuş, özel küre kazanımı ve yaratık tepkilerini kısa cümlelerle okur.

---

## 2. TÜM DURUM, NİŞAN, YARATIK & KOMBO METİNLERİ
- Nişan Okumaları:
  - Düz Eşleşme: `[Yön]: [Renk] ([X]'li grup — patlar!)`.
  - Düz Eşleşmesiz: `[Yön]: [Renk] (Eşleşme yok — tavana yapışır)`.
  - Duvar Sekmesi (`Bank Shot`): `[Sol/Sağ] Duvar Sekmesi -> [Sıra/Konum] [Renk] ([Yaratık/Alt Bağ], çarparsa [X] küre kopar!)`.
  - Kilitli / Engelli: `Dikkat! Alttan kilitli [Yaratık Adı] — duvar sekmesiyle üst kökünü vur!`
- Patlama, Koparma & Tavan:
  - Normal Patlama: `PATLADI! [X] küre temizlendi (+[Puan]).`
  - Zincirleme Koparma: `KOPARMA KOMBO! [X] bağlı küre ve etrafı boşalan [Y] yaratık birden aşağı döküldü (+[Puan])!`
  - Büyük Kombo (`10+`): `DEV KOPARMA! Tavan 1 sıra yukarı itildi!`
  - Iskalama & Tavan İnişi: `Eşleşme yok (Iskalama [3/4]).` / `DİKKAT! 4. ıskalama — Tavan 1 sıra aşağı indi!` / `KRİTİK: Tavan tehlike çizgisine son 2 sırada!`
  - Süre Doldu: `Süre doldu — küre otomatik ateşlendi!`
- Özel Küreler: `ÖZEL KÜRE KAZANILDI: [Bomba / Delici Işın / Prizma / Alev / Çift Sekme]!` | `[Özel Küre] kullanıldı — [X] yuva temizlendi!`
- Geçici Güçlendirmeler: `GÜÇLENDİRME AKTİF: [Zaman Dondurucu / Çift Puan (3 atış) / Üçlü Küre Seçimi / Tavan Kancası]!` | `Tavan Kancası tavan inişini engelledi!`
- Kademe & Yaratık Olayları:
  - `KADEME [2/3/4] AÇILDI! Yeni güçlü yaratıklar ve engeller sahaya iniyor!`
  - `Yaratık Etkisi`: `[Yaratık Adı] kırıldı (+[Puan])!` / `[Yaratık Adı] kalkanı düştü (1 vuruş kaldı)!` / `[Dikenli Kirpi] eşleşmeyen küreyi yuttu!` / `[Bukalemun] renk değiştirdi: [Yeni Renk]!`
- `1v1` / Bot & Maç Sonu:
  - `RAKİBE SALDIRI! Büyük koparma rakibin tavanına +1 sıra ekledi!` / `UYARI! Rakip sana +1 engel sırası gönderdi!`
  - `OYUN BİTTİ! Tavan sınır çizgisine indi — Toplam Skor: [Puan] (Kademe [X]).` / `ZAFER! Rakibin tavanı çöktü!`

---

## 3. SES VERİSİ YÖNERGESİ (`28` SES ID + STEREO TARİF)
- Nişan & Stereo Sekme:
  1. `sfx_aim_tick`: Açı değişiminde kısa mekanik çark tıkı (`0.1 sn`).
  2. `sfx_aim_match_ping`: Eşleşen hedef varsa yumuşak parlak zil (sol/sağ stereo yönlü, `0.25 sn`).
  3. `sfx_aim_bank_ricochet`: Duvar sekmesi olan açıda önce kısa duvar tıkı + yön pini (`0.3 sn`).
  4. `sfx_aim_locked_warn`: Kilitli/kırılmaz engele denk gelince tok tahta/taş sesi (`0.25 sn`).
  5. `sfx_orb_swap`: İki küre yer değiştirirken hızlı kayma sesi (`0.2 sn`).
- Atış, Duvar Sekmesi & Patlama:
  6. `sfx_shoot_launch`: Yaylı fırlatma "fiuuv" sesi (`0.35 sn`).
  7. `sfx_wall_bounce`: Kürenin yan duvara sert plastik/cam sekme sesi (`0.25 sn`, sol/sağ stereo!).
  8. `sfx_pop_match`: Temiz `3`'lü balon patlama "pop-pop-pop" sesi (`0.5 sn`).
  9. `sfx_cascade_drop`: Kopan balonların şakır şakır aşağı düşüp patlama yağmuru (`1.2 sn`).
  10. `sfx_combo_cheer`: `6+` koparmada yükselen parlak akor (`0.9 sn`).
  11. `sfx_miss_stick`: Eşleşmeyince yapışma "pıt" sesi (`0.25 sn`).
- Tavan, Süre & Özel Küreler:
  12. `sfx_timer_tick`: Son `3` saniyede hızlanan tik-tak (`0.2 sn`).
  13. `sfx_ceiling_drop`: Ağır taş/zincir gıcırtısıyla tavanın `1` sıra inmesi (`0.9 sn`).
  14. `sfx_ceiling_push_up`: Tavanı `1` sıra yukarı iten hafif kaldırma sesi (`0.8 sn`).
  15. `sfx_orb_bomb`: Derin baslı bomba patlaması (`1.0 sn`).
  16. `sfx_orb_laser`: Keskin delici ışın vızıltısı (`0.8 sn`).
  17. `sfx_orb_prism`: Çoklu kristal renk değişim çınlaması (`0.8 sn`).
  18. `sfx_orb_fire`: Alev küresi tutuşma uğultusu (`0.9 sn`).
  19. `sfx_orb_double_bounce`: Çift duvar sekmesi çift "boing-boing" sesi (`0.6 sn`).
- Yaratık & Kademe Efektleri:
  20. `sfx_creature_crack`: Kabuk/taş çatlama sesi (`0.5 sn`).
  21. `sfx_creature_shield_hit`: Zırh/kalkan sekme "çın" sesi (`0.4 sn`).
  22. `sfx_creature_defeat`: Yaratık yenilgi/düşüş sesi (`0.8 sn`).
  23. `sfx_creature_steal_eat`: Kirpi/timsahın küreyi yutma "hüp" sesi (`0.4 sn`).
  24. `sfx_tier_up`: Yeni kademe açılış borusu (`1.4 sn`).
  25. `sfx_boss_appear`: Kademe 4 patron yaratık kükremesi (`1.5 sn`).
  26. `sfx_1v1_garbage_send`: Rakibe sıra gönderme rüzgar sesi (`0.7 sn`).
  27. `sfx_game_over`: Tavan çöküşü + alçalan ton (`1.8 sn`).
  28. `sfx_victory_win`: `1v1` zafer fanfarı (`2.0 sn`).
  29. `sfx_powerup_drop`: Parlak yükselip parlayan güçlendirme kazanım sesi (`0.6 sn`).
  30. `sfx_critical_heartbeat`: Tavan son `2` sıraya inince başlayan hafif nabız/tehlike uyarısı (`Loop`, `-12 dB`).
