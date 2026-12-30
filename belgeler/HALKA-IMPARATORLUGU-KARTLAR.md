# HALKA İMPARATORLUĞU — Kart Havuzu, Erişilebilir Tasarım, Metinler & Ses

> Bağlı Motor: `12_halka_imparatorlugu_motor.md` | `12a` | `12b`

---

## 1. SABİT YETENEKLER vs RASTGELE TAKTİK KART HAVUZU (`10` İÇ + `10` DIŞ)
- Sabit Yetenekler & Birimler (`12a`, `12b`, `12d`): Kral/Kraliçe yetenekleri, Baş Büyücü'nün `7` yeteneği, `8` Kule, `3` Şövalye, `Yüzük Muhafızı`, `3` Temel Dış Birim, `4` Ejderha, `Ritüel`, `2` Top ve `Çağırıcı` her zaman açıktır (mana ve bekleme süresiyle oynanır).
- Rastgele Gelen Sürpriz Taktik Kartları (`El Limiti: 4` Kart, her tur `1` kart çekilir):
  - İç Krallık (`10` Sürpriz Kart):
    1. `Görünmez Geçilmez Duvar` (`2 Mana`): Seçili dilimin önüne gizli bariyer örer; çarpan birim durur (`-28 HP`).
    2. `Halka Çift Dönüş` (`2 Mana`): Aynı turda seçilen `1` halkayı `2` dilim birden döndürür.
    3. `Acil Taş Onarımı` (`2 Mana`): Hasarlı bir halka dilimini `+40 Dayanıklılık` onarır.
    4. `Sahte Kule İllüzyonu` (`2 Mana`): Boş dilimde sahte kule gösterir; düşman gülle/büyüsünü boşa çeker.
    5. `Kule Aşırı Yükleme` (`2 Mana`): Seçili kulenin bu tur hasarını `2×` yapar.
    6. `Yüzük Parlaması` (`1 Mana`): `Yüzük Muhafızı`'nın beklemesini sıfırlar ve `+15 HP` verir.
    7. `Fırtına Kalkanı` (`2 Mana`): Bir dilimi bu tur tüm uçan saldırılara kapatır.
    8. `Kraliyet Pususu` (`2 Mana`): Yıkılan bir gedikten içeri giren ilk dış birime `-28 HP` pusu vurur.
    9. `Zaman Kilidi` (`3 Mana`): Dışarıdaki `Çağırıcı` veya `Ritüel` sayacını `1` tur dondurur.
    10. `Mana Patlaması` (`2 Mana`): Seçili dilimdeki tüm düşman birimlerine `-18 HP` alan hasarı vurur.
  - Dış Krallık (`10` Sürpriz Kart):
    1. `Çark Kilidi` (`2 Mana`): Seçili halkayı `1` tur döndürülemez şekilde kilitler.
    2. `Boz Duman` (`2 Mana`): `Gözcü Feneri`'ni `2` tur kör eder; bu dilimdeki hamle gizlenir.
    3. `Hızlı 2 Turluk Ritüel` (`3 Mana`): Mevcut veya yeni ritüelin süresini `1` tur kısaltır.
    4. `Çift Yönlü Yanıltma` (`2 Mana`): İki farklı dilimde sahte saldırı izi çıkarır.
    5. `Yedek Gülle Yağmuru` (`2 Mana`): Tüm aktif toplar bu tur `+14` ek sur hasarı vurur.
    6. `Mana Emme` (`2 Mana`): Kral'ın bir kristal tarlasından `2 Mana` çalar.
    7. `Ejderha Öfkesi` (`2 Mana`): Sahadaki uçan ejderhaya bu tur `+14 Güç` ve kalkan delme verir.
    8. `Köprü Takviyesi` (`2 Mana`): Yıpranmış veya yakılmış `Yüzen Köprü`'yü anında onarır.
    9. `Kalkan Delici Ok` (`2 Mana`): `Taht Kalkanı` veya `Ayna Kalkan`'ı delip geçer.
    10. `Gece Sızması` (`2 Mana`): `1` temel dış birimi gözcülere görünmeden sonraki halkaya geçirir.

---

## 2. ERİŞİLEBİLİR TASARIM (`TAP-ONLY + SAAT DİLİMLİ TALKBACK`)
- Tüm halkalar saat yönüyle okunur (`Dış 1..12 | Orta 1..8 | İç 1..4`): `Tur 7/20 | Mana: 5 | Dış Saat 3: Ritüel (2/3) | Orta Saat 3: Gök Ağı Kulesi | Taht: 220/220`.
- `4` Net Blok (`48×48 dp`, sürükle-bırak yok): `Üst Durum & Taht Şeridi`, `3 Halka Seçici (Dış / Orta / İç + Saat Dilimi)`, `Kart & Yetenek Çubuğu`, `Eşzamanlı Sesli Tur Raporu`.

---

## 3. OLAY, YETENEK & DURUM METİNLERİ
- Halka Çevirme: `Kral mekanizmayı çevirdi — [Orta/İç] Halka saat yönünde/tersine 1 dilim döndü!` | Kilitli: `Çark Kilidi yüzünden bu halka bu tur dönemedi!`
- Uçan Yaratık Ehlileştirme: `EHLİLEŞTİRİLDİ! Baş Büyücü [Ejderha/Grifon]'u kendi safına çevirdi — şimdi dışarıdaki düşmana saldırıyor!` | Başarısız: `Yaratık ehlileştirmeden kurtuldu ve kuleye daldı!`
- Baş Büyücü Manipülasyonları:
  - `Yere Delik`: `Zemin çöktü! Yürüyen [Golem/Aslan] dev çukura düşüp yok oldu!`
  - `Bölgeyi Havaya Kaldır`: `Saat [X] dilimi 2 tur havaya kalktı — karadan geçiş tamamen kesildi!`
  - `Deprem`: `Şiddetli deprem! [Saat X]'teki birimler ve Ritüel Büyücüsü 1 tur donup kaldı!`
  - `Görünmez Duvar`: `GİZLİ ENGEL! Düşman birimi görünmez geçilmez duvara çarpıp durdu (-28 HP)!`
- Çağırıcı & `12` Dev Yaratık: `ÇAĞRI! Dış Çağırıcı [Hidra / Grifon / Golem]'u 3 turluğuna sahaya indirdi (Bekleme: 4 tur)!`
- Ritüel & Toplar: `UYARI! Dış Saat [X]'te Yıkım Ritüeli başladı (1/3)!` / `RİTÜEL TAMAMLANDI! Halka dilimi parçalandı, doğrudan içe dev delik açıldı!` | `Demir Gülle büyü paratonerini aşıp suru dövdü (-28)!`
- Dış Kral / Taht Sonu:
  - `DİKKAT! Dışarıdaki [Kral/Kraliçe] bizzat birliğinin başına indi (+22 Güç)!`
  - `Yüzük Muhafızı` & Karşı-Baskın: `Yüzük Muhafızı yüzük gücüyle görünmez sızdı — zihin büyüsü işlemedi ve dış köprüde -2 Mana hasarı verdi!`
  - `DIŞ KRAL DÜŞTÜ! Birliğinin başındaki Kral/Kraliçe öldü — Taht İmparatorluğu kazandı!`
  - `TAHT ELE GEÇİRİLDİ! Saldıranlar Taht Sarayı'na girdi — Halka İmparatorluğu düştü!`

---

## 4. SES VERİSİ YÖNERGESİ (`48` SES ID — TAM LİSTE & YÖNLENDİRME: `12f`)
- `sfx_wheel_turn_heavy`: Dev taş/demir halkanın sürtünerek `1` dilim dönme gümbürtüsü (`1.4 sn`).
- `sfx_wheel_locked`: Çark kilidi takıldığında tok zincir kilitlenme sesi (`0.7 sn`).
- `sfx_wizard_tame_charm`: Ehlileştirme sırasında gizemli flüt/kristal akoru + ejderha uluması (`1.5 sn`).
- `sfx_wizard_pit_open`: Zemin yarılması ve derin çukura düşüş sesi (`1.2 sn`).
- `sfx_wizard_levitate`: Ağır taşların havaya yükselme uğultusu (`1.2 sn`).
- `sfx_wizard_earthquake`: Derin baslı yer sarsıntısı (`1.4 sn`).
- `sfx_wizard_invisible_wall`: Görünmez enerji bariyerine çarpma "boing-çın!" sesi (`0.8 sn`).
- `sfx_dragon_roar_fire` / `sfx_dragon_ice` / `sfx_dragon_lightning`: Ejderha kanat çırpışı ve nefesleri (`1.4 sn`).
- `sfx_sky_net_trap` / `sfx_harpoon_fire`: Gök ağı fırlatma ve zıpkın atışı (`0.9 sn`).
- `sfx_ritual_chant` / `sfx_ritual_breach`: Ritüel uğultusu (`1.0 sn`) ve duvarın patlayıp delinmesi (`1.8 sn`).
- `sfx_catapult_iron` / `sfx_cannon_ether`: Mancınık fırlatma + taş darbesi (`1.2 sn`) ve büyülü top patlaması (`1.2 sn`).
- `sfx_knight_charge` / `sfx_summon_beast` / `sfx_crown_victory` / `sfx_throne_fall`: Şövalye kılıç/at hücumu, dev yaratık çağırma borusu ve taht zafer/çöküş tonları.
