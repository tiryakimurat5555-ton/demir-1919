# KIYAMET MEYDANI — Gerçek Zamanlı Sesli Boss & Kahraman Arena Simülasyonu (Ana Motor)

> Tür: Gerçek Zamanlı 3D Sesli Arena Düellosu (Koşu Yok, Kart Yok, Zar Yok)
> Amaç: İyi Kahraman ve Kötü Boss'un kapalı bir arenada yönlü saldırılar, kusursuz blok (`Parry`), parça kırma ve arena olaylarıyla gerçek zamanlı kapışması.
> Bağlı Dosyalar: `07a_iyiler_kotuler_ve_yetenekler.md` | `07b_biyomlar_engeller_ve_olaylar.md` | `07c_tasarim_ses_ve_metinler.md`

---

## 1. TEMEL ARENA SİMÜLASYONU (`20 Hz` Savaş Döngüsü)
Oyun düz bir koşu parkuru değil, `360` dereceye açık `4` ana yönlü (`Sol`, `Orta/Ön`, `Sağ`, `Arka`) ve `2` mesafeli (`Yakın: 0–3 m`, `Uzak: 4–10 m`) kapalı bir savaş arenasıdır:
- Başlangıç Kurulumu: Kahraman (`160–220 HP`) ve Boss (`900–1,200 HP`) arenanın iki ucunda (`6 m` mesafe) başlar.
- Kazanma Koşulları:
  1. Kötü Taraf (Boss) Kazanır: Kahramanın `HP`'si `0`'a inerse.
  2. İyi Taraf (Kahraman) Kazanır: Boss'un `HP`'si `0`'a inerse!
- Boss Fazları (Otomatik Gerilim Artışı):
  - `Faz 1 (100% – 61% HP)`: Standart yönlü saldırılar (`2.4 sn` sesli hazırlık uyarısı).
  - `Faz 2 (60% – 26% HP)`: Çift yönlü kombo saldırılar + arena zemini tehlikeleri açılır (`2.0 sn` hazırlık).
  - `Faz 3 — Öfke (25% – 0% HP)`: Hızlı saldırılar (`1.6 sn` hazırlık) + `Ulti` sıklığı artar.

---

## 2. SAVAŞ MEKANİKLERİ: KAÇINMA, PARRY & PARÇA KIRMA
1. Yönlü Kaçınma (`Sol / Sağ / Geri / Zıpla / Eğil`):
   - Boss saldırısı `Sol` kulaktan geliyorsa `Sağa Kaç` veya `Ortaya Dön`; `Alçak Süpürme` sesi geliyorsa `Zıpla`; `Yüksek Savurma` geliyorsa `Eğil`.
2. Kusursuz Blok (`Parry` — `0.38 sn` Pencere):
   - Boss saldırısının tam çarpma anında `Kalkan / Parry` butonuna basılırsa:
     - Gelen hasar `0` olur,
     - Boss `2.5 sn` sersemler (`Stagger`),
     - Kahramanın bir sonraki vuruşu `2.2×` kritik hasar vurur ve Boss'un aktif parçasına hasar işler!
3. Boss Parça Kırma (`3` Kırılabilir Sistem):
   - Her Boss'un `3` ayrı gücü vardır (`Zırh`, `Saldırı Uzvu`, `Enerji Çekirdeği` — her biri `250 HP` iç direnç).
   - Kahraman `Parry` ve ağır yeteneklerle bir parçayı kırdığında (`0` olduğunda), Boss o parçaya bağlı saldırısını maç sonuna kadar kaybeder ve kalıcı `15%` savunma açığı alır!

---

## 3. MANEVRALAR, HAVADA KALMA & ALAN ETKİLİ VURUŞ (`AoE`)
- Sola Adım / Sağa Adım (`12 Stamina | 0.20 sn`): Hızlı yan adım ile tek yönlü saldırılardan (`Sol / Orta / Sağ`) anlık sıyrılır.
- Zıpla & Havada Kalma (`18 Stamina`): Yerdeki şok dalgalarından ve lav/buz zemininden kaçar; `Zıpla` tuşuna basılı tutulursa (veya `2.` kez basılırsa) karakterin kendi `Havada Kalma (Hang-Time)` süresi boyunca (`0.7 – 2.0 sn`, havadayken saniyede `12 Stamina` harcar) yukarıda asılı kalıp havadan saldırabilir! (Not: Yüksek savurma, yıldırım ve sarkıt saldırıları havadaki hedefleri de vurur.)
- Boss Anti-Kilit & Menzil Dengesi:
  - Kontrol Direnci (`5 sn`): Boss her `Stagger / Donma / Körlük` etkisinden çıktıktan sonra `5 sn` boyunca ikinci bir sert kilide karşı bağışıklık kazanır (hasarı alır ama kilitlenmez).
  - Uzak Mesafe Tepkisi: Kahraman `4–10 m` uzakta `3 sn`'den fazla kalırsa, her Boss otomatik olarak menzilli fırlatma veya atılma saldırısına geçer.
- Eğil / Geri Çekil (`10 Stamina`): Yüksek savurmaların altından geçer veya yakın mesafeden `5 m` uzağa açılır.
- Hızlı Vuruş (`0 Stamina`): Yakında anlık darbe, uzakta menzilli atış.
- Alan Etkili Vuruş — `AoE` (`30 Stamina | 6 sn` bekleme): Arenadaki `3 m` yarıçapı tarar; hem Boss'a hem çağırdığı minyonlara hem de Boss'un `2` parçasına birden hasar vurur!
- Kalkan / Parry (`0.38 sn` kusursuz blok): Basılı tutulursa normal blok (`%50` hasar azaltır).
- Maç Öncesi Seçilebilir Özellikler (`3` Slot): `1` Dövüş Tarzı (`Parry Ustası | Hava Akrobatı | Alan Yıkıcı | Dayanıklı Zırh`) + `2` Ortak Arena Ekipmanı seçilir.

---

## 4. GERÇEK ZAMANLI DURUM MODELİ (`ArenaState`) & ODA AYARLARI (`RoomConfig`)
- `ArenaState`:
  - `tick_hz: 20`, `elapsed_sec`, `arena_biome`, `phase: 1|2|3`
  - `hero: { sector: "left"|"center"|"right", dist_m, posture: "stand"|"jump"|"crouch"|"parry", hp, max_hp, stamina, ult: 0..100 }`
  - `boss: { facing: "left"|"center"|"right", hp, max_hp, parts: { armor, limb, core }, stagger_timer, energy: 0..100, telegraph: { dir, height, remaining_sec } }`
- `RoomConfig`:
  - `mode`: `"hero_vs_ai_boss" | "boss_vs_ai_hero" | "pvp_online" | "wave_survival"`
  - `arena_biome`: `"random" | "normal" | "platforms" | "obsidian" | "frost" | "storm" | "jungle" | "ruins"`
  - `difficulty`: `"easy" | "normal" | "hard"`
  - `parry_window_ms`: `280 | 380 | 500` (Görme engelli erişilebilirlik için varsayılan `380 ms`)
  - `telegraph_speed_mult`: `0.75 | 1.0 | 1.25` (Boss saldırı hazırlık süresini yavaşlatma veya hızlandırma çarpanı)
  - `match_timer_sec`: `180 | 240 | 300 | 0` (Maç süre sınırı: `3 / 4 / 5 dk` veya `0 = Sınırsız`)
  - `verbosity`: `"short" | "detailed"`
