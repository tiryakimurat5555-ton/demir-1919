# OLAY UFKU — Uzay Simülasyonu & Genişletilmiş Kart Paketi (Ek Şartname)

> Bağlı Ana Dosya: [02_cift_yorunge_tasarim.md](02_cift_yorunge_tasarim.md)  
> Amaç: Olay Ufku'yi tam kapsamlı bir uzay simülasyonu tahta oyununa dönüştüren 5 Gemi Sınıfı, Drone Sistemi, Galaktik Döngüler, +32 Yeni Kart ve Masa Kurucusu Ayarları.

---

## 1. 5 UZAY GEMİSİ SINIFI (MAÇ BAŞI SEÇİM)
Her oyuncu maç başında 1 Uzay Gemisi seçer. Gemiler başlangıç `hull_energy`, `credits` ve pasif yetenekleriyle farklı oyun tarzları sunar:

| Gemi ID | Adı | Başlangıç Gövde / Kredi | Pasif Yetenek |
|---|---|---|---|
| `SHIP_CORVETTE` | Keşif Korveti | `10 Gövde / 5 Kredi` | `Solucan Deliği` ve `Geçiş Kapısı` kullanımlarında `+1` ekstra Çekirdek Puanı alır; ilk `Motor` yükseltmesi `1` Kredi ucuzdur. |
| `SHIP_CRUISER` | Ağır Kruvazör | `12 Gövde / 4 Kredi` | Maksimum Gövde sınırı `14` ile başlar; `Lazer Atışı` hasarı daima `+1` fazladır (`-3 Gövde`). |
| `SHIP_MINER` | Madenci Gemisi | `10 Gövde / 7 Kredi` | Sahip olduğu `SECTOR` karelerinden tur başında ekstra `+1 Kredi` (turda en fazla `+3` ekstra Kredi) alır; bölge ele geçirmesi `1` Kredi ucuzdur. |
| `SHIP_STEALTH` | Hayalet Fırkateyn | `9 Gövde / 5 Kredi` | Tahtadaki `İyon Mayını` ve `Çekim Çapası` engellerinden %60 şansla hasarsız geçer; `3` turda 1 kez tekil saldırıdan gizlenebilir. |
| `SHIP_CARRIER` | Komuta Gemisi | `10 Gövde / 5 Kredi` | Aynı anda `2` yerine `3` Drone taşıyabilir; Takımlı modda arkadaşının modül geliştirme maliyeti `1` Kredi düşer. |

### 1.1 Karakteristik Gemi Aktif Yetenekleri (Sırayla Tetiklenebilir — `4` Tur Bekleme Süresi)
Her geminin kendi sırasının Hazırlık aşamasında tek dokunuşla tetikleyebileceği 1 Aktif Süper Yeteneği vardır (kullanılınca `4` tur bekleme süresine girer):
- Keşif Korveti — Hiper Sıçrama Motoru: Zar atmadan kendi katmanında istediğin `1–8` kare ileri ışınlanırsın (aradaki mayınları atlarsın).
- Ağır Kruvazör — Tam Salvo Ateşi: Aynı katmandaki `±5` kare içindeki tüm rakiplere `-2 Gövde` hasarı vurur (Kalkanlar tekil atış gibi kırılır).
- Madenci Gemisi — Maden Patlaması: Sahip olduğun tüm `SECTOR` ve `Uzay Üssü` karelerinden anında `1` kez ekstra gelir toplarsın (`max +6 Kredi`).
- Hayalet Fırkateyn — Görünmezlik Perdesi: `1` tur boyunca hiçbir rakip seni hedef alamaz, sektör vergisi ödemezsin ve `İyon Mayını` tetiklemezsin.
- Komuta Gemisi — Drone Sürüsü: Üzerindeki tüm aktif Droneları bu turda ekstra `1` kez daha anında çalıştırırsın (`Çekirdek Dronu` dahil tüm çok-turlu droneların sayacını `1` ileri alır, doğrudan bedava puan üretmez)!

---

## 2. GENİŞLETİLMİŞ DRONE SİSTEMİ (8 ÇEŞİT DRONE — MAX 2 YUVA)
Gemiler kartlarla, keşiflerle veya Galaktik Açık Artırma'dan Drone edinebilir (varsayılan limit `2`, `Komuta Gemisi` için `3`). Aynı tip Drone'dan gemide en fazla `1` adet bulunabilir (yuvalar farklı tip dronelarla doldurulur). Her turun başında aktif dronelar otomatik çalışır:
1. `DRN_REPAIR` Tamir Dronu (Standart): Her tur başı gemiye `+1 Gövde` yeniler (maksimumu aşamaz).
2. `DRN_MINER` Maden Dronu (Standart): Her tur başı `+1 Uzay Kredisi` üretir.
3. `DRN_ATTACK` Saldırı Dronu (Standart): Kendi katmanında `±3` kare içinde rakip varsa her tur başı rastgele birine `-1 Gövde` atışı yapar (Kalkan tutabilir).
4. `DRN_SHIELD` Kalkan Dronu (Standart): Her `2` turda bir otomatik `shield_active = true` sağlar.
5. `DRN_STEALTH` Casus Dronu (Nadir): Aynı katmanda `±4` karede rakip varsa her `2` turda bir ondan `1` Kredi çalıp sana aktarır.
6. `DRN_SCOUT` Keşif Dronu (Nadir): Her `3` turda bir desteden ücretsiz `1` El Kartı çeker ve önündeki `3` karedeki gizli mayınları temizler!
7. `DRN_GRAVITY` Çekim Dronu (Nadir): Gezen Kara Delik `±2` kare yakınına geldiğinde otomatik `1` kare uzağa iter (Kara Delik koruması sağlar).
8. `DRN_CORE` Çekirdek Dronu (Efsanevi — İhale/Keşif Ödülü): Her `2` turda bir sahibine doğrudan `+1 Çekirdek Puanı` üretir!
- Not: Rakip `EMP` veya `Drone Bozucu` atarsa dronelar `1` tur uyur (yok olmaz); yuva doluysa yeni Drone alırken eskisiyle değiştirilebilir.

---

## 3. GALAKTİK DÖNGÜ (HER 4 TURDA BİR DEĞİŞEN UZAY KOŞULU)
Her `4` tam turda bir evrenin durumu değişir ve TalkBack ile duyurulur:
1. Sakin Uzay (Tur 1–4): Standart kurallar.
2. Güneş Rüzgârı (Tur 5–8): Dış Katman'daki tüm gemiler hareketine `+1` kare ekler; `Güneş Paneli Çiftliği` sahipleri `+2` ekstra Kredi alır.
3. İyon Fırtınası (Tur 9–12): Tüm `Kalkan` açma veya Lazer atışları `1` Kredi pahalılaşır; `COSMIC` karelerinden iyi kart çıkma şansı artar.
4. Meteor Kuşağı (Tur 13–16): Her tur sonu rastgele `1` boş kareye geçici Doğal Meteor Engeli düşer (üzerinden geçene `-1 Gövde`); sonra döngü başa sarar.

---

## 4. GENİŞLETİLMİŞ EL KARTLARI (+14 YENİ KART → TOPLAM 40 EL KARTI)

### 4.1 Yeni Saldırı & Engel Kartları (`SPC_ATK_13..18`)
- `SPC_ATK_13` Drone Bozucu: Hedef rakibin tüm aktif Dronelarını `2` tur devre dışı bırakır.
- `SPC_ATK_14` Antimadde Torpidosu: Aynı katmandaki `±5` kare içindeki rakibe `-3 Gövde` vurur (`3 Kredi` maliyetle oynanır).
- `SPC_ATK_15` Yörünge Kilidi: Hedef rakip `1` tur boyunca `Geçiş Kapısı`'nı kullanamaz.
- `SPC_ATK_16` Sahte Sinyal: Hedef rakip bir sonraki `SECTOR` karesine bastığında sahibi yoksa bile `2` Kredi vergi kaybeder.
- `SPC_ATK_17` Bölge Vergisi Artışı: Rakibin kendi bölgesine bastığında bu tur ödeyeceği vergi `2` katına çıkar!
- `SPC_ATK_18` Çoklu Mayın: Bulunduğun karenin `1` önündeki ve `1` arkasındaki karelere toplam `2` İyon Mayını bırak.

### 4.2 Yeni Savunma, Drone & Ekonomi Kartları (`SPC_DEF_09..13`)
- `SPC_DEF_09` Drone Konuşlandır: `Tamir`, `Maden`, `Saldırı` veya `Kalkan` Dronu'ndan seçtiğin `1` tanesini gemine ekle!
- `SPC_DEF_10` Acil Gövde Onarımı: Anında `+4 Gövde` yeniler ve `slow_turns = 0` yapar.
- `SPC_DEF_11` Kredi Borsası: Sahip olduğun her `2` Çekirdek Puanı için `1` Kredi (en fazla `+5 Kredi`) kazanırsın.
- `SPC_DEF_12` Kara Delik Kalkanı: `2` tur boyunca Gezen Kara Delik'ten hiçbir hasar/puan kaybı almazsın.
- `SPC_DEF_13` Yedek Reaktör: Bu tur tüm `Lazer` ve `Modül Geliştirme` harcamaların `%50` (aşağı yuvarlanır) indirimli olur.

### 4.3 Yeni Hareket & Uzay Taktik Kartları (`SPC_MOV_07..09`)
- `SPC_MOV_07` Işık Hızı Sıçraması: Bulunduğun katmanda `2d6` zar atıp doğrudan ileri git (yol üstündeki mayınları atlayarak sadece son kareye inersin!).
- `SPC_MOV_08` Çekim Sapanı: Kara Delik'in `±3` kare yakınındaysan Kara Delik'in çekimini kullanarak bedava `+6` kare fırla ve `+2 Puan` al!
- `SPC_MOV_09` Sektör Takası: Kendi sahip olduğun `1` bölgeyi rakibin sahip olduğu `1` bölgeyle (ikisi de aynı katmandaysa) takas et!

---

## 5. GENİŞLETİLMİŞ KOZMİK OLAY KARTLARI (+18 YENİ → TOPLAM 30 KOZMİK KART)
13. Terk Edilmiş Koloni (İyi): `+4 Kredi` ve `+1` rastgele Drone kazanırsın!
14. Radyasyon Sızıntısı (Kötü): İç Kat'taki tüm gemiler `-2 Gövde` kaybeder (Kalkan Sv.2+ korur).
15. Kaçak Yakıt Tüccarı (Seçimli): `3 Kredi` verip `+4 Gövde` alabilirsin veya `2 Gövde` verip `+4 Kredi` alabilirsin.
16. Süpernova Artçısı (Kötü): Herkes elinden rastgele `1` kart atar.
17. Antik Yıldız Haritası (İyi): Haritadaki tüm gizli engeller `2` tur boyunca açığa çıkar ve `+2 Puan` kazanırsın.
18. Uzay Enkazı Yağmuru (Nötr): En öndeki gemi `-2 Gövde` yer, en gerideki gemi `+3 Kredi` bulur.
19. Hologram Tuzağı (Kötü): Bir sonraki zar atışın `1-3` gelirse `1` tur `EMP` yersin.
20. Kuantum Şarjı (İyi): Tüm gemi modüllerin bu tur `+1` seviye yüksekmiş gibi çalışır!
21. Kara Delik Yutması (Kötü): Kara Delik'e en yakın olan gemi İç Kat'taysa `2` kare Kara Delik'e doğru çekilir!
22. Galaktik Vergi İadesi (İyi): Sahip olduğun her bölge başına `+1 Kredi` ve `+1 Gövde` alırsın.
23. Siber Virüs (Kötü): En yüksek modülü `Sv. 3+` olan oyuncunun o modülü `1` tur çalışmaz.
24. İyon Şelalesi (İyi): Kalkanın yoksa ücretsiz `shield_active = true` açılır; varsa `+2 Puan` alırsın.
25. Paralel Çatlak (Nötr): Karşı katmandaki paralel hizada bir rakip varsa ikiniz `1d6` atarsınız; kazanan diğerinin `2` Kredisini alır.
26. Acil Kurtarma Sinyali (İyi): En düşük `Gövde`li gemiye `+3 Gövde` ve `+2 Kredi` gelir.
27. Manyetik Terslenme (Kötü): İç Katman anında saat yönünün tersine `1` kare döner!
28. Altın Asteroit (İyi): `+5 Uzay Kredisi` ve `+1 Çekirdek Puanı`!
29. Gemi Aşırı Isınması (Kötü): `Sv. 4+` modülü olan her gemi `-2 Gövde` hasarı alır.
30. Kozmik Piyango (Şans): `1d6` at → `6` gelirse `+6 Puan`, `2-5` gelirse `+2 Kredi`, `1` gelirse `-2 Gövde`.

---

## 6. MASA KURUCUSU AYARLARI (ODA KURALLARI — `RoomConfig`)
Odayı kuran oyuncu maç başlamadan önce tüm kuralları özelleştirebilir. Varsayılan ayarlarda tüm sistemler ve 40 El Kartı serbesttir.

### 6.1 `RoomConfig` Veri Yapısı (Varsayılanlar)
```json
{
  "target_points": 30,
  "total_matches": 1,
  "elimination_enabled": true,
  "unlimited_upgrades": true,
  "black_hole_mode": "NORMAL",
  "enable_inner_rotation": true,
  "enable_galactic_cycle": true,
  "enable_auction": true,
  "enable_dogfight": true,
  "enable_explore_and_encounter": true,
  "rich_start": false,
  "turn_timer_sec": 35,
  "banned_categories": [],
  "banned_cards": []
}
```

### 6.2 Özelleştirilebilir Seçenekler
- Kazanma Puanı (`target_points`): `20` (Hızlı), `30` (Standart), `45` (Maraton) — Takımlı modda varsayılan `50`.
- Seri Maç (`total_matches`): `1` (Tek Maç, varsayılan), `3` veya `5` Maçlık Seri (en çok maç kazanan şampiyon olur).
- Elenme Kuralı (`elimination_enabled`): `true` (Varsayılan — Gövde `0`da elenir) / `false` (1 tur Tamir Bekle + `4` Gövde ile Dış Kapı `0`'da doğ).
- Sınırsız Modül (`unlimited_upgrades`): `true` (Varsayılan — `Motor/Kalkan/Sensör Sv. 4+` açık) / `false` (Tüm modüller `Sv. 3` sınırı).
- Gezen Kara Delik (`black_hole_mode`): `NORMAL` (Turda `1` kare, varsayılan) / `FAST` (Turda `2` kare — kaos modu!) / `OFF` (Kapalı).
- Sistem Anahtarları: `İç Kat Dönüşü`, `Galaktik Döngü`, `Galaktik Açık Artırma`, `Aynı Kare İt Dalaşı` ve `Derin Uzay / Çatışma Kareleri` tek dokunuşla açılıp kapatılabilir.
- Zengin Başlangıç (`rich_start`): `false` (Standart) / `true` (Herkes `+4` ekstra Kredi ve `5` El Kartıyla başlar — hızlı aksiyon modu).
- Kart & Kategori Yasaklama (`banned_cards` / `banned_categories`): 40 El Kartı listesinden istenen kartlar veya kategoriler (`Saldırı`, `Engel`, `Drone` vb.) tek dokunuşla kapatılabilir.
- Tur Süresi (`turn_timer_sec`): `35 sn` (Varsayılan), `60 sn` veya `0` (Sınırsız).
- (Erişilebilirlik Notu: Tüm oda ayarları TalkBack/VoiceOver'da tek satır `Anahtar / Seçim` olarak okunur.)

---

## 7. 10 UZAY ÜNİTESİ & ZAR SAVAŞI SİSTEMİ (`ENCOUNTER` KARELERİ)

Oyuncu haritadaki `ENCOUNTER` karelerinden birine (`Dış 8`, `Dış 20`, `İç 11`) bastığında, sistem aşağıdaki 10 Uzay Ünitesi havuzundan rastgele `1` ünite çıkarır (`İç 11` karesinde `ENC_06..10` çıkma şansı 2 katıdır).

### 7.1 Savaş Akışı (Tek Turda Çözülür)
1. Çıkan ünitenin Gücü (`difficulty`), Kaybedince Hasarı ve Zafer Ödülü ekranda gösterilir ve TalkBack ile okunur.
2. Oyuncu `Savaş Zarı At (1d6)` butonuna basar.
3. Toplam Güç Hesabı: `toplam = 1d6 + (laser_level - 1)` (Lazer en fazla `Sv. 3` olduğu için bonus max `+2`'dir; isterse elinden `1` adet `Saldırı` kartını yakarak `+2` ekstra savaş bonusu ekleyebilir.)
4. Sonuç:
   - `toplam >= ünite_gücü` → Zafer! Ünite yok edilir ve oyuncu anında Zafer Ödülü'nü alır.
   - `toplam < ünite_gücü` → Yenilgi! Ünitenin karşı saldırısı uygulanır (Kalkanı aktif olan gemide `Gövde` hasarı `1` azalır veya Kalkan hasarı tutar).

### 7.2 10 Uzay Ünitesi Kataloğu (`ENC_01..10`)
| ID | Ünite Adı | Güç | Kaybedince Ceza | Zafer Ödülü |
|---|---|---|---|---|
| `ENC_01` | Hurdacı Drone Sürüsü | `3` | `-1 Kredi` | `+2 Kredi` + `1` El Kartı |
| `ENC_02` | Korsan İzcisi | `4` | `-1 Gövde` | `+2 Kredi` + `+1 Puan` |
| `ENC_03` | Asit Uzay Solucanı | `4` | `slow_turns = 1` + `-1 Gövde` | `+2 Gövde` + `+2 Puan` |
| `ENC_04` | Hayalet Mayın Gemisi | `5` | `-2 Gövde` | `1` İyon Mayını Kartı + `+2 Puan` |
| `ENC_05` | İyon Sülüğü | `5` | `shield_active = false` + `-1 Gövde` | Ücretsiz `Kalkan` + `+2 Kredi` |
| `ENC_06` | Korsan Kaptanı | `6` | `-2 Gövde` + `-2 Kredi` | `+4 Kredi` + `+3 Puan` |
| `ENC_07` | Kristal Golem Uydusu | `6` | `-2 Gövde` | `+3 Puan` + `1` El Kartı |
| `ENC_08` | Antik Savunma Tareti | `7` | `-3 Gövde` | En düşük Gemi Modülüne ücretsiz `+1` Seviye! |
| `ENC_09` | Karanlık Madde Avcısı | `7` | `-2 Gövde` + `emp_turns = 1` | `+4 Puan` + `1` Rastgele Drone |
| `ENC_10` | Galaktik Leviathan (Boss) | `8` | `-3 Gövde` + `-2 Kredi` | `+5 Puan` + `+4 Kredi` + Ücretsiz `Kalkan` |

---

## 8. DERİN UZAY VE 18 GALAKSİ KEŞİF KARTI (`EXPLORE` KARELERİ)

Oyuncu `Derin Uzay` karelerinden birine (`Dış 16` veya `İç 5`) bastığında ekranda ve TalkBack'te "Keşif yapılıyor..." bildirimi çıkar ve aşağıdaki 18 Farklı Galaksi / Uzay Bölgesi kartından rastgele `1` tanesi açılır.

### 8.1 18 Galaksi Keşif Kartı (`EXP_01..18`)
| ID | Keşfedilen Galaksi / Bölge | Tür | Kesin Etki |
|---|---|---|---|
| `EXP_01` | Andromeda Galaksisi | Büyük Ödül | `+5 Çekirdek Puanı` ve `+1` El Kartı! |
| `EXP_02` | Üçgen Galaksisi (M33) | Büyük Ödül | Seçtiğin `1` Gemi Modülü ücretsiz `+1` Seviye yükselir! |
| `EXP_03` | M87 Kara Delik Galaksisi | Ceza + Ödül | Gemi `2` tur kilitli bekler (`emp_turns = 2`), ancak kilitten çıktığı tur `+4 Puan` kazanır! |
| `EXP_04` | Puro Galaksisi (M82) | Modül Kaybı | Aşırı yıldız patlaması: En yüksek seviyeli Gemi Modülün `1` seviye düşer (`Sv. 1`'in altına düşmez). |
| `EXP_05` | Girdap Galaksisi (M51) | Risk / Seçim | Çekim girdabı: Rastgele `1` modülün `1` seviye düşer VEYA `3 Kredi` ödeyerek kurtarırsın. |
| `EXP_06` | Kuğu X-1 Bölgesi | Tur Cezası | `1` tur hareket edemezsin (`emp_turns = 1`) ve `-1 Gövde` hasarı alırsın. |
| `EXP_07` | Büyük Macellan Bulutu | Ödül | Gemine ücretsiz `1` adet seçtiğin Drone eklenir (yuva doluysa `+4 Kredi`). |
| `EXP_08` | Sombrero Galaksisi | Ödül | `+6 Uzay Kredisi` ve `+2 Çekirdek Puanı` kazanırsın. |
| `EXP_09` | Yengeç Nebulası | Ağır Hasar | Kalkanın yoksa `-3 Gövde` hasarı yersin; varsa kalkan kırılır. |
| `EXP_10` | Siyah Göz Galaksisi | Seçimli Risk | İstersen `1` tur bekleyip `+5 Puan` alırsın; istemezsen pas geçip `+1 Kredi` alırsın. |
| `EXP_11` | Orion Bulutsusu | Koruma | `3` tur boyunca Gezen Kara Delik hasarından tamamen korunursun + `+2 Puan`. |
| `EXP_12` | Centaurus A Galaksisi | Zarlı Risk | `1d6` at → `4-6`: `+4 Puan` + `+3 Kredi`; `1-3`: `-2 Gövde`. |
| `EXP_13` | Kedi Gözü Nebulası | Ödül | Gövden tamamen dolar (`max`) ve `shield_active = true` açılır! |
| `EXP_14` | Fırıldak Galaksisi | Ekonomi Cezası | Sahip olduğun her bölge başına `1 Kredi` ödersin (Kredin yoksa `-1 Gövde`). |
| `EXP_15` | Küçük Macellan Bulutu | Hareket | Hemen bulunduğun katmandan diğer katmandaki istediğin bir `GATE` karesine ışınlanırsın! |
| `EXP_16` | Atbaşı Nebulası | Tur Cezası | Yoğun uzay tozu: `2` tur boyunca `Sensör` modülün devre dışı kalır ve `slow_turns = 1` alırsın. |
| `EXP_17` | Kartal Nebulası (Yaratılış Sütunları) | Ödül | Desteden `2` adet El Kartı çekersin ve `+2 Kredi` alırsın. |
| `EXP_18` | Helix Nebulası | Kaos / Şans | `1d6` at → `5-6`: `+6 Puan`; `3-4`: `+3 Kredi`; `1-2`: `2` tur kilit + `-2 Gövde`! |

---

## 9. SEKTÖR → UZAY ÜSSÜ GELİŞTİRME (`Sv. 2`)
Oyuncu kendi sahip olduğu bir `SECTOR` karesinin üzerine tekrar bastığında (veya kendi turunda Hazırlık aşamasında `4 Kredi` ödeyerek) o bölgeyi Uzay Üssü (Sv. 2) seviyesine yükseltebilir:
- Gelir Artışı: Tur başı bölgeden alınan Kredi/Puan geliri `+1` artar.
- Vergi Artışı: Rakip bu üsse basarsa ödeyeceği geçiş vergisi `+1` Kredi artar.
- Savunma: Rakibin bu üssü ele geçirme maliyeti `+3` Kredi zorlaşır (`5` yerine `8` Kredi, İç Kat Son Sınır Kalesi `10` Kredi). Ele geçirilen `Sv. 2` üs yeni sahibine `Sv. 1` (temel sektör) olarak geçer.

---

## 10. GALAKTİK AÇIK ARTIRMA (HER 4 TURDA BİR İHALE)
Her `4` tam turda bir (Galaktik Döngü değiştiği tur) sistem otomatik bir Galaktik Açık Artırma başlatır (TalkBack'te ödül okunur):
1. İhale Ödülü (Rastgele 1 Nadir Ödül):
   - `Çekirdek Dronu (DRN_CORE)`
   - `Nadir Drone Seçimi (DRN_STEALTH / DRN_SCOUT / DRN_GRAVITY)`
   - `Ücretsiz +1 Gemi Modülü`
   - `Büyük Çekirdek Kapsülü (+4 Çekirdek Puanı)`
   - `Antimadde Torpidosu + Acil Kalkan Paketi`
2. Gizli Teklif Turu (Adil & Hızlı — Son Oyuncu Avantajı Yok):
   - Açılış alt sınırı `2 Kredi`dir. Her oyuncu diğerlerinden gizli olarak tek dokunuşla bütçesinden bir Kredi teklifi (veya `Pas`) seçer.
   - En yüksek teklifi veren Krediyi ödeyip ödülü anında alır (eşitlik varsa Çekirdek Puanı daha düşük olan oyuncu kazanır; kimse teklif vermezse ödül iptal olur).
