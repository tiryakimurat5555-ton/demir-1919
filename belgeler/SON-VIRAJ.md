# SON VİRAJ — Kartlı Yarış & Modifiye RPG (Tam Tasarım ve Kodlama Şartnamesi)

> Hedef Platform: Mobil (Dokunmatik Ekran, Minimalist Arayüz)  
> Tür: Sıra Tabanlı, Şans + Hafif RPG + Sabotaj/Savunma/Güvence Kart Oyunu  
> Oyuncu Sayısı: 2–6 Oyuncu (Bireysel FFA) veya 2v2 / 3v3 (Takımlı Konvoy) + Bot Desteği  
> Pist Uzunluğu: 0 – 100 Mil  

---

## 1. TEMEL FİKİR VE OYUN DÖNGÜSÜ
Oyuncular başlangıçta bir Sürücü Sınıfı (Meslek) seçer ve 0. milden 100. mile uzanan 5 farklı ortama bölünmüş pistte sıra tabanlı yarışır.
- Sağlık (HP) yoktur: Araçlar Durma, Yavaşlama, Terse Gitme, Hızlanma, Kalkan, Ortam Koruması durumlarına girer.
- Değişken Ortamlar: Her 20 milde bir ortam değişir; pasif etkiler ve ortam olay destesi değişir.
- Yan Yana Mil (±2 Mil) Tetiklenmeleri: Araçlar rakip bir araçla ±2 mil yaklaştığında çarpışma, rüzgâr tüneli, omuz atma gibi özel olaylar tetiklenir; saldırı/savunma kartı çekme olasılıkları dinamik olarak artar.

---

## 2. OYUN MODLARI VE KAZANMA KOŞULLARI

### 2.1 Bireysel Mod (FFA: 2, 3, 4, 5 veya 6 Oyuncu)
- Sıra: `P1 -> P2 -> ... -> Pn` (oyun başı rastgele veya lobi sırası).
- Kazanma (Tur Eşitlemesi): Bir oyuncu 100. mile ulaştığında o tur son sıradaki oyuncuya (`Pn`) kadar tamamlanır. Birden fazla araç 100'e ulaşırsa `100`'ün üzerine taşan en yüksek sanal mile çıkan (`raw` fazlası dahil), eşitse daha az ceza durumuna sahip olan kazanır.

### 2.2 Takımlı Mod (2v2 veya 3v3 Konvoy Savaşı)
- Sıra takımlar arası dönüşümlü ilerler: `A1 -> B1 -> A2 -> B2` (3v3: `A1 -> B1 -> A2 -> B2 -> A3 -> B3`).
- Kazanma Koşulu: Bir takımdaki tüm araçlar 100. mile ulaştığında (tur sonu eşitlemesiyle) o takım kazanır.
- Bitiren Oyuncu Kuralı: Takımda 100. mile ulaşan oyuncu oyundan çıkmaz (Destekçi Moduna geçer):
  - Kendi turunda Hareket/Vites aşamasını atlar (`mile = 100` sabit kalır),
  - Ancak elinden Saldırı kartı oynayamaz; her tur en fazla 1 adet Destek veya Savunma kartı oynayabilir ve her tur 1 kart çeker.

---

## 3. VERİ MODELİ VE MATEMATİKSEL İŞLEM SIRASI

### 3.1 `PlayerState` Veri Yapısı
```json
{
  "id": "p1",
  "name": "Oyuncu 1",
  "team": "A",
  "is_bot": false,
  "bot_level": "medium",
  "class_id": "mekanik",
  "rank_level": 1,
  "mile": 0,
  "base_speed": 5,
  "hand": [],
  "motor_slot": null,
  "tire_slot": null,
  "quest": {
    "id": "QST_01",
    "progress": 0,
    "target": 3,
    "completed": false
  },
  "rerolls_left": 0,
  "stats": {
    "attacks_hit": 0,
    "blocks_done": 0,
    "events_resolved": 0
  },
  "statuses": {
    "shield": 0,
    "immobile_turns": 0,
    "slow_turns": 0,
    "reverse_turns": 0,
    "boost_turns": 0,
    "boost_amount": 0,
    "env_immune_turns": 0,
    "attack_lock_turns": 0,
    "mirror_active": false,
    "bumper_active": false
  },
  "env_override": null
}
```

### 3.2 Hareket Hesaplama Formülü (Kesin İşlem Sırası)
Bir oyuncunun Vites/Hareket aşamasında gideceği net mesafe tam olarak şu sırayla hesaplanır:
1. Durma Kontrolü: Eğer `immobile_turns > 0` ise `net_move = 0` (hareket etmez, Adım 2–6 atlanır).
2. Temel + Vites Mesafesi (`raw`):
   - Güvenli Sürüş: `raw = base_speed` (ayrıca +1 kart çeker).
   - Tam Gaz (Riskli): `d = roll_d6()`
     - `d >= 3` ise `raw = base_speed + 4`
     - `d <= 2` ise `raw = max(1, base_speed - 2)`
3. Ortam Hız Modifikatörü:
   - Çamurlu Orman (ve `env_immune_turns == 0`): `raw = max(1, raw - 1)`
   - Şehir İçi (ve `env_immune_turns == 0`): `raw = min(raw, 10)`
4. Hızlanma (`boost_turns > 0`): `raw += boost_amount`
5. Yavaşlama (`slow_turns > 0`): `raw = floor(raw / 2)`
6. Terse Gitme (`reverse_turns > 0`):
   - Eğer sınıf `driftci` ise ve `Geri Vites Drift` aktifse ileri gider; aksi halde:
   - `mile = max(0, mile - raw)` (0'ın altına düşmez).
   - Normal durumda (`reverse_turns == 0`): `mile = min(100, mile + raw)`.

### 3.3 Savunma Çakışma Önceliği (Saldırı Geldiğinde)
Bir oyuncuya `Saldırı` kartı atıldığında kontrol sırası:
1. `mirror_active == true` (Ayna Yansıtma): Saldırı iptal edilir ve saldıran oyuncuya uygulanır (`mirror_active = false`).
2. `shield > 0` (Çelik Kalkan): Saldırı iptal edilir (`shield -= 1`).
3. Takım Siperi (Takımlı modda): Takım arkadaşının `team_cover_active` durumu varsa saldırıyı kendi kalkanına çeker.
4. Hiçbiri yoksa saldırı hedefe uygulanır.

---

## 4. 8 SÜRÜCÜ SINIFI (MESLEKLER VE ÖZEL KARTLARI)

| Sınıf ID | Adı | Başlangıç Hızı | Pasif Yetenek | Özel Sınıf Kartları (Destesine +2'şer Kopya Eklenir) |
|---|---|---|---|---|
| `mekanik` | Mekanik | `5` | Tur başında `immobile_turns == 1` ise otomatik silinir (`2+` ise `1` azalır). | `CLS_MEK_1` (Acil Onarım), `CLS_MEK_2` (Sabotaj Anahtarı) |
| `kacakci` | Kaçakçı | `5` | `env_immune_turns` olmadan da olumsuz ortam olaylarının hasar/yavaşlatma etkisini %50 şansla yok sayar. | `CLS_KAC_1` (Sahte Plaka), `CLS_KAC_2` (Kaçak Kestirme) |
| `driftci` | Driftçi | `5` | `Buzlu Dağ` ve `Çamurlu Orman` ortamlarında yavaşlama cezası almaz ve bu iki ortamda `+1` mil bonus alır. | `CLS_DRF_1` (Keskin Viraj), `CLS_DRF_2` (Geri Vites Drift) |
| `hurdaci` | Hurdacı | `5` | Turda ilk kez `Savunma` veya `Saldırı` kartı oynadığında +1 ekstra kart çeker. | `CLS_HUR_1` (Hurda Barikat), `CLS_HUR_2` (Parça Sök) |
| `kaptan` | Kaptan | `5` | Takım arkadaşıyla ±4 mil içindeyken ikisi de tur başında `+2` mil alır (Bireysel modda her tur başı `+1` Kalkan şansı %25). | `CLS_KAP_1` (Konvoy Çekimi), `CLS_KAP_2` (Ortak Kalkan) |
| `kumarbaz` | Kumarbaz | `5` | Maç boyunca `rerolls_left = 3` hakka sahiptir; beğenmediği `1d6` zarını yeniden atabilir. | `CLS_KUM_1` (Çift ya da Hiç), `CLS_KUM_2` (Kader Çarkı) |
| `polis` | Polis | `5` | `Şehir İçi` ortamındaki olumsuz olaylardan etkilenmez; bir rakip ±2 mil içinde `Tam Gaz` veya `Saldırı` yaparsa %40 şansla `slow_turns = 1` yer. | `CLS_POL_1` (Polis Helikopteri), `CLS_POL_2` (Çekici & Barikat) |
| `kamyoncu` | Kamyoncu | `5` | Ağır Vasıta: Rakiple ±2 mil yakınlık çarpışmalarında (`Omuz Atma`, `Tampon Çarpışması`) ceza almaz; rakibi `2` mil geri iter. | `CLS_KAM_1` (Koruyucu Dorse), `CLS_KAM_2` (Yolu Kapat) |

### 4.1 Maç İçi Rütbe / Terfi Sistemi (Seviye 1 → 2 → 3)
Her oyuncu `rank_level = 1` ile başlar. Araç 35. mile ulaştığında otomatik `rank_level = 2` (Usta), 75. mile ulaştığında `rank_level = 3` (Efsane) olur (geriye düşse bile rütbe geri alınmaz; TalkBack'te "Terfi! Seviye 2" diye duyurulur):

| Sınıf | Seviye 1 (0–34 Mil) | Seviye 2 (35–74 Mil) | Seviye 3 (75–100 Mil) |
|---|---|---|---|
| Mekanik | `immobile == 1` tur başı silinir. | `immobile` silinir + `slow_turns` süresi `1` azalır. | Tur başında her türlü kötü durumdan 1 tanesini otomatik siler ve `+1` mil kazanır. |
| Kaçakçı | Olumsuz ortam etkisinden %50 korunma. | %75 korunma + her `Güvenli Sürüş`'te `+1` ekstra mil. | %100 ortam cezası bağışıklığı + tuzak/saldırı yedikten sonraki tur `+3` mil. |
| Driftçi | Buz/Çamur'da yavaşlama yok +1 mil. | Buz/Çamur'da `+2` mil + `Tam Gaz` `3-6` zarı `+5` mil verir (4 yerine). | Tüm ortamlarda `Tam Gaz` `5-6` gelirse ekstra `+4` mil ve `+1` kart çeker. |
| Hurdacı | Turda ilk Savunma/Saldırı'da +1 kart. | Turda ilk Savunma/Saldırı'da +1 kart + `Parça` bulma şansı x2. | `Motor` veya `Lastik` yuvası doluysa her yuva başına turda `+1` mil kazanır. |
| Kaptan | Takım arkadaşı ±4 milde: ikisine +2 mil. (1v1: %25 +1 Kalkan) | Menzil `±8` mile çıkar (+2 mil). (1v1: her tur %40 +1 Kalkan) | Kaptan `100`e ulaşmamışken mesafe farkı olmadan ikisine `+2` mil ve her 3 turda `+1` Kalkan. (1v1: her 2 turda +1 Kalkan) |
| Kumarbaz | Maç başı `3` zar yeniden atma hakkı. | Yeniden atma hakkı `+2` eklenir; `5-6` atan her zarda `+2` ekstra mil. | `rerolls_left += 2` eklenir ve `Tam Gaz` `1-2` gelirse ceza almaz (`base_speed` gider). |
| Polis | Şehir muaf + ±2 milde %40 radar (`slow=1`). | Radar menzili `±3` mil, şans `%60` olur. | Radar tutan her rakipten kendine `+2` mil çekiş ve `%75` şans. |
| Kamyoncu | ±2 mil çarpışmada muaf + rakibi 2 mil it. | Çarpışma itişi `3` mil olur + çarpışmadan `+1` Kalkan kazanır. | `±3` mildeki tüm rakiplerin `boost`'unu siler ve çarpışmada `4` mil geri iter. |

---

## 5. 5 DEĞİŞKEN ORTAM VE 25 ORTAM OLAY KARTI

Aktif oyuncunun bulunduğu `mile` değerine göre ortam seçilir. Her turun başında %45 ihtimalle o ortamın Olay Destesinden 1 olay açılır (veya tüm oyuncuların görebileceği şekilde uygulanır):

### 5.1 Şehir İçi (0 – 20 Mil)
- Pasif Kural: Tek turda en fazla `+10` mil gidilebilir. Kart çekişinde `Savunma/Güvence` ağırlığı x1.3.
- Olay Kartları:
  1. `EVT_SEH_1` Yeşil Dalga: `+3` mil ilerle.
  2. `EVT_SEH_2` Kırmızı Işık: `1d6` at → `1-2`: `immobile = 1`; `3-6`: sorunsuz geç.
  3. `EVT_SEH_3` Trafik Polisi: En öndeki (şehir içindeki) araç `slow = 1` alır.
  4. `EVT_SEH_4` Belediye Tamiri: Elindeki 1 kartı atarsan `+1` Kalkan kazanırsın.
  5. `EVT_SEH_5` Ara Sokak: `+2` mil git ve ekstra 1 kart çek.

### 5.2 Otoyol (21 – 40 Mil)
- Pasif Kural: Tüm `Hız` kartları `+2` ekstra mil verir. Yan yana (±2 mil) tetiklenme şansı x2.
- Olay Kartları:
  1. `EVT_OTO_1` Açık Şerit: Bu tur `boost_amount += 3`, `boost_turns = 1`.
  2. `EVT_OTO_2` Hız Radarı: Bu tur `10+` mil giden araç sonraki tur `slow = 1` alır.
  3. `EVT_OTO_3` Tır Konvoyu: Otoyoldaki tüm araçlar birbirine 2 mil yaklaşır (lider hariç `+2` mil).
  4. `EVT_OTO_4` Dinlenme Tesisi: Üzerindeki tüm `slow` ve `reverse` durumları temizlenir.
  5. `EVT_OTO_5` Asfalt Çukuru: `1d6` at → `1`: `immobile = 1`; `2-6`: `+1` mil.

### 5.3 Buzlu Dağ (41 – 60 Mil)
- Pasif Kural: Riskli viteste `1-2` zarı gelirse araç sadece yavaşlamakla kalmaz, `reverse_turns = 1` (Terse Gitme) alır. Zar `5-6` gelirse `+6` ekstra mil ödülü.
- Olay Kartları:
  1. `EVT_BUZ_1` Kara Buz: `1d6` at → `1-3`: `reverse = 1`; `4-6`: kayarak `+5` mil git.
  2. `EVT_BUZ_2` Çığ Uyarısı: Dağdaki tüm araçlar `slow = 1` alır (Kalkanı olanlar korunur).
  3. `EVT_BUZ_3` Buzul Yokuşu: Bu tur `base_speed` geçici `-2` düşer ama `+1` Kalkan kazanırsın.
  4. `EVT_BUZ_4` Dağ Kulübesi: Desteden rastgele 1 `Güvence` kartı eline gelir.
  5. `EVT_BUZ_5` Zincir Takviyesi: Elinde Saldırı kartı varsa gücünü harcayıp `+6` mil zıplayabilirsin.

### 5.4 Çamurlu Orman (61 – 80 Mil)
- Pasif Kural: `base_speed` geçici `-1` düşer. Kart çekişinde `Nadir/Özel` kart şansı x1.5.
- Olay Kartları:
  1. `EVT_ORM_1` Bataklık Çamuru: `immobile = 1` (Kaçakçı/Driftçi/Kalkanlılar muaf).
  2. `EVT_ORM_2` Gizli Orman Patikası: Zar at → `4-6`: doğrudan `+8` mil kestirme.
  3. `EVT_ORM_3` Düşen Ağaç: Önündeki en yakın araca ücretsiz `1` tur Durma atabilirsin.
  4. `EVT_ORM_4` Orman Hurdalığı: Elindeki en kötü 2 kartı değiştirip yerine 2 yeni kart çek.
  5. `EVT_ORM_5` Sis Çökmesi: Bu tur kimse `Saldırı` kartı oynayamaz.

### 5.5 Çöl Fırtınası (81 – 100 Mil)
- Pasif Kural: Her tur başı %25 ihtimalle kum fırtınası (`slow = 1`). Başarılı her saldırı veya savunma oyuncuya `+3` mil bonus verir.
- Olay Kartları:
  1. `EVT_COL_1` Serap: `1d6` at → `1-2`: `3` mil geri git; `3-6`: `+4` mil ileri.
  2. `EVT_COL_2` Kum Hortumu: Çöldeki tüm araçların konumları ±2 mil rastgele kayar.
  3. `EVT_COL_3` Vaha: Tüm kötü durumlar silinir ve `+1` Kalkan kazanırsın.
  4. `EVT_COL_4` Aşırı Sıcak: Eğer Kalkanın yoksa bu tur `Tam Gaz` seçemezsin.
  5. `EVT_COL_5` Son Düzlük Nitrosu: `100` mile `10` milden az kaldıysa doğrudan `+5` mil eklenir.

---

## 6. YAN YANA MİL (±2 MİL) TETİKLENME TABLOSU

Tur sonunda aktif oyuncunun yeni miline göre rakip bir araçla `abs(p1.mile - rakip.mile) <= 2` şartı sağlanıyorsa (Rakip Yakınlık Bölgesi; takım arkadaşları bu tetiklenmeye girmez):

### 6.1 Kart Çekme Olasılık Çarpanları
- Rakip ±2 mil içindeyse: Bir sonraki kart çekişinde Saldırı ve Savunma kartı ağırlığı x2.0 olur.

### 6.2 Yakınlık Olayları (Rakiple ±2 Mil'de %60 İhtimalle 1 Olay Tetiklenir)
1. Omuz Atma: İki oyuncu `1d6` atar. Kazanan `+4` mil fırlar, kaybeden `slow = 1` alır.
2. Rüzgâr Tüneli: Geride olan araç öndekinin rüzgârından yararlanıp `+3` mil kazanır.
3. Tampon Çarpışması: Kalkanı olmayan iki araç da `slow = 1` alır; Kalkanı olan rakibi `3` mil geri iter.
4. Hızlı Takas: İki araç ellerinden rastgele 1'er kartı değiş tokuş eder.
5. Kıvılcım Patlaması: İki araç da ekstra `1` kart çeker ama ikisinin de sonraki tur `base_speed`i `-1` olur.
6. Gölgeleme: Öndeki araç arkadakine sonraki tur için `attack_lock_turns = 1` (saldıramaz) uygular.

---

## 7. TAM KART KATALOGU (76 BENZERSİZ KART — MESLEK BAŞINA 48 ÇEŞİT)

> Deste Yapısı: Ortak deste (44 çeşit kart, nadirliğe göre `1–3` kopya) + her oyuncunun kendi sınıfına ait 4 özel sınıf kartından 2'şer kopya (`8` sınıf kartı) desteye eklenir; deste biterse atılanlar karıştırılır.

### 7.1 Saldırı Kartları (`ATTACK` — 16 Kart)
| ID | Kart Adı | Nadirlik (Ağırlık) | Hedef | Kesin Etki |
|---|---|---|---|---|
| `ATK_01` | Yola Çivi Dök | Yaygın (10) | Tek Rakip | `immobile_turns += 1` |
| `ATK_02` | Ters Şerit | Orta (7) | Tek Rakip | `reverse_turns += 1` |
| `ATK_03` | Çamur Sıçrat | Yaygın (10) | Tek Rakip | `slow_turns += 2` |
| `ATK_04` | Radar İhbarı | Orta (6) | En Öndeki Rakip | `immobile_turns += 1` ve hedef elinden 1 rastgele kart atar. |
| `ATK_05` | Şok Dalgası | Nadir (4) | ±3 Mildeki Rakipler | Hedefler `mile = max(0, mile - 3)` ve `slow_turns += 1`. |
| `ATK_06` | Motor Hararet | Orta (7) | Tek Rakip | Hedef sonraki tur `Hız` kartı oynayamaz (`attack_lock` yerine speed-lock). |
| `ATK_07` | Yakıt Hortumla | Orta (7) | ±5 Mildeki Rakip | Rakip `3` mil geri gider, sen `+3` mil ileri gidersin. |
| `ATK_08` | Buz Tuzağı | Orta (6) | Tek Rakip | Hedef `slow_turns += 1`; eğer `Buzlu Dağ`'daysa `reverse_turns += 1`. |
| `ATK_09` | Ağır Yük | Yaygın (9) | Tek Rakip | Hedef sonraki tur `Güvenli Sürüş` seçmek zorundadır (Tam Gaz kilitli). |
| `ATK_10` | Lastik Patlat | Nadir (4) | Tek Rakip | Hedef `immobile_turns += 1` ve `slow_turns += 1`. |
| `ATK_11` | Kör Far | Orta (6) | Tek Rakip | Hedefin elindeki 1 rastgele kart gizlenir/rastgele atılır. |
| `ATK_12` | Zincirleme Kaza | Efsanevi (2) | Tüm Rakipler (±6 Mil) | Menzildeki tüm rakipler `immobile_turns += 1` alır. |
| `ATK_13` | Gecikmeli Tuzak | Orta (6) | Tek Rakip | Hedefe `2` tur sonra patlayan mühür koyar (`2` tur sonra `immobile = 1` + `3` mil geri). |
| `ATK_14` | Yan Rüzgâr | Yaygın (9) | En Yakın Öndeki Rakip | Hedefin bu turki `base_speed` değeri `-2` düşer (`min 1`). |
| `ATK_15` | Karton Kutu Yağmuru | Nadir (4) | Tek Rakip | Hedef sonraki tur sonunda kart çekemez (`1` tur kart çekme kilidi; üst üste atılamaz ve eli `0` karta düşerse en az `2` kart çeker). |
| `ATK_16` | Yakıt Sızıntısı | Orta (6) | Tek Rakip | Hedef sonraki `2` tur boyunca `Tam Gaz` seçemez (`Güvenli Sürüş` zorunlu). |

### 7.2 Savunma & Güvence Kartları (`DEFENSE` — 14 Kart)
| ID | Kart Adı | Nadirlik (Ağırlık) | Hedef | Kesin Etki |
|---|---|---|---|---|
| `DEF_01` | Çelik Kalkan | Yaygın (10) | Kendisi | `shield += 1` |
| `DEF_02` | Çift Kat Zırh | Nadir (4) | Kendisi | `shield += 2` |
| `DEF_03` | Sigorta Poliçesi | Orta (7) | Kendisi | `env_immune_turns = 2` (Ortam cezalarından ve ters gitmeden korunur). |
| `DEF_04` | Ayna Yansıtma | Orta (6) | Kendisi (Pasif Tetik) | `mirror_active = true` (Gelen ilk saldırıyı saldıran kişiye yansıtır). |
| `DEF_05` | Acil Çekici | Yaygın (10) | Kendisi | Üzerindeki `immobile`, `slow`, `reverse` durumlarının tamamını siler. |
| `DEF_06` | Tampon Güvencesi | Orta (7) | Kendisi | `bumper_active = true` (Bir sonraki ±2 mil çarpışmasında otomatik kazanır `+3` mil). |
| `DEF_07` | Yedek Lastik | Yaygın (9) | Kendisi | `slow_turns = 0` ve `+2` mil ilerle. |
| `DEF_08` | Takım Siperi | Orta (7) | Takım Arkadaşı | Arkadaşının üzerindeki tüm kötü durumları siler +1 Kalkan verir. (Bireysel modda kendine +1 Kalkan +2 mil.) |
| `DEF_09` | Güvenli Çekim | Orta (6) | Kendisi | Bu tur hiçbir saldırı almazsın ve 2 kart çekersin. |
| `DEF_10` | Panik Freni | Orta (6) | Kendisi | Eğer `reverse_turns > 0` ise siler ve `+4` mil ileri gider. |
| `DEF_11` | Yedek Yakıt & Temizlik | Yaygın (9) | Kendisi | Üzerindeki `attack_lock` ve `slow` durumlarını siler, `+3` mil ilerler. |
| `DEF_12` | Gizli Kalkan | Nadir (4) | Kendisi | `2` tur boyunca her tur başında otomatik `shield = max(shield, 1)` yeniler. |
| `DEF_13` | Kurtarma Vinci | Orta (6) | Kendisi (Pasif) | `Terse Gitme` yediğin an otomatik tetiklenip seni ileri çevirir (`1` kez). |
| `DEF_14` | Ortam Adaptörü | Orta (6) | Kendisi | `env_immune_turns = 3` kazanır ve `1` kart çeker. |

### 7.3 Hız, Taktik & Şans Kartları (`SPEED_TACTIC` — 14 Kart)
| ID | Kart Adı | Nadirlik (Ağırlık) | Hedef | Kesin Etki |
|---|---|---|---|---|
| `SPD_01` | Nitro Patlaması | Yaygın (10) | Kendisi | Anında `+7` mil ilerle. |
| `SPD_02` | Hafif Gaz | Yaygın (12) | Kendisi | Anında `+4` mil ilerle, `1` kart çek. |
| `SPD_03` | Süper Şarj | Nadir (4) | Kendisi | `boost_amount = 5`, `boost_turns = 2`. |
| `SPD_04` | Kopyala & Geç | Orta (6) | Kendisi | Önündeki en yakın aracın `base_speed` + son hareketi kadar ilerle. |
| `SPD_05` | Şans Zarını Zorla | Orta (8) | Kendisi | `1d6` at → `1-2`: `0` mil, `3-4`: `+6` mil, `5-6`: `+12` mil. |
| `SPD_06` | Yanından Sıyrıl | Orta (7) | Kendisi | Eğer ±2 mil içinde rakip varsa `+8` mil ileri fırlarsın; yoksa `+3` mil. |
| `SPD_07` | Yer Değiştir | Efsanevi (2) | ±8 Mildeki Araç (`< 85` Mil) | Seçilen araçla mevcut `mile` değerini takas et! (85. mil ve üzerindeki araçlara ve Kalkanı olanlara işlemez.) |
| `SPD_08` | Ortamı Değiştir | Nadir (3) | Tüm Pist | 1 tur boyunca aktif ortamı seçtiğin ortama çevir. |
| `SPD_09` | Konvoy İtişi | Orta (7) | Takım Arkadaşı | Arkadaşın anında `+6` mil ilerler (Bireysel modda sen `+5` mil ilerlersin). |
| `SPD_10` | Çift Hamle | Efsanevi (2) | Kendisi | Bu tur kart oynama limitin `2` yerine `4` olur. |
| `SPD_11` | El Yenile | Yaygın (9) | Kendisi | Elindeki tüm kartları atıp aynı sayıda yeni kart çeker + `+2` mil ilerler. |
| `SPD_12` | Kör Atış | Orta (6) | Kendisi | Desteden rastgele `1` kart çeker ve limit dışı anında ücretsiz oynar (çekilen kart tekrar `Kör Atış` ise veya geçerli hedef/koşulu yoksa kart yakılır, `+3` mil verir). |
| `SPD_13` | Ortamdan Güç Al | Orta (6) | Kendisi | Bulunduğun ortamın kademesi kadar (`Şehir: 2`, `Otoyol: 4`, `Buz: 6`, `Orman: 8`, `Çöl: 10` mil) ilerler. |
| `SPD_14` | Son Nefes | Nadir (4) | Kendisi | Liderin `15+` mil gerisindeysen `+12` mil fırlar; değilsen `+4` mil ilerler. |

### 7.4 Özel Sınıf Kartları (32 Kart — Her Sınıfa 4 Benzersiz Kart)
- `CLS_MEK_1` Acil Onarım: Tüm kötü durumları sil `+3` mil.
- `CLS_MEK_2` Sabotaj Anahtarı: Hedef rakibe `immobile = 1` ve `slow = 1`.
- `CLS_MEK_3` Kriko & Parça Yenile: Dolu `motor_slot` veya `tire_slot` parçanı farklı rastgele bir kalıcı parçayla değiştir `+3` mil; iki yuva da boşsa `1` kalıcı parça tak.
- `CLS_MEK_4` Motor Freni Kilidi: Hedef rakibin `boost_turns` durumunu sil ve sonraki tur `base_speed`'ini `-2` düşür.
- `CLS_KAC_1` Sahte Plaka: `mirror_active = true` ve `+3` mil.
- `CLS_KAC_2` Kaçak Kestirme: `env_immune_turns = 1` ve `+8` mil.
- `CLS_KAC_3` Sis Bombası: `1` tur boyunca rakipler seni tekil hedefli saldırılarla hedef alamaz (alan etkili saldırılar işler; sen de bu tur `Saldırı` oynayamazsın) + `+3` mil.
- `CLS_KAC_4` Sınır Kapısı: Bulunduğun ortamı atlayıp bir sonraki ortamın ilk miline (`21/41/61/81`) en fazla `+10` mil sınırıyla geç (son düzlüktesen `+5` mil).
- `CLS_DRF_1` Keskin Viraj: ±3 mildeki tüm rakiplere `slow = 1`, sen `+5` mil.
- `CLS_DRF_2` Geri Vites Drift: `reverse_turns = 0`, `boost_amount += 4`, `boost_turns = 1` ve `+4` mil.
- `CLS_DRF_3` El Freni Dönüşü: Önündeki `±4 mil` içindeki rakibin önüne geçersen `+4` mil ekstra bonus ve o rakibe `slow = 1`.
- `CLS_DRF_4` Lastik Yakma: `±2 mil` yakınlık olayını kendi isteğinle en yakın rakiple anında tetikle ve zarına `+2` ekle.
- `CLS_HUR_1` Hurda Barikat: Kendine `shield += 2`, en öndeki rakibe `immobile = 1`.
- `CLS_HUR_2` Parça Sök: Hedef rakibin tüm Kalkanını sil (`shield = 0`) ve kendine `+6` mil ekle.
- `CLS_HUR_3` Mıknatıs Kancası: Hedef rakibin elinden rastgele `1` kart çalıp kendi eline ekle.
- `CLS_HUR_4` Geri Dönüşüm: Elinden en fazla `3` kart at; attığın her kart için `+2` mil ilerle ve `1` yeni kart çek.
- `CLS_KAP_1` Konvoy Çekimi: En fazla `15` mil mesafedeki takım arkadaşını kendi miline çek (veya sen en fazla `+12` mil ona doğru yaklaş) +1 Kalkan. (1v1/Bireysel modda: `+5` mil ilerle ve `+1` Kalkan.)
- `CLS_KAP_2` Ortak Kalkan: Kendine ve takım arkadaşına `shield += 1` ve `+3` mil. (1v1/Bireysel modda: `shield += 2` ve `+3` mil.)
- `CLS_KAP_3` Konvoy Öncüsü: Takım arkadaşına `boost_amount = 4, boost_turns = 2` ver. (1v1/Bireysel modda: kendine `boost_amount = 4, boost_turns = 2`.)
- `CLS_KAP_4` Telsiz Uyarısı: Tüm takımın üzerindeki `attack_lock` ve `slow` durumlarını temizle + `1` kart çek.
- `CLS_KUM_1` Çift ya da Hiç: `1d6` at → `4-6`: `+14` mil, `1-3`: `reverse_turns = 1`.
- `CLS_KUM_2` Kader Çarkı: Tüm oyuncular ellerindeki 2 rastgele kartı saat yönünde yanındakine verir.
- `CLS_KUM_3` Bahis Masası: Bir rakip seç, ikiniz de `1d6` atın; kazanan `+8` mil ileri gider, kaybeden `3` mil geri gider.
- `CLS_KUM_4` Hileli Zar: Bu tur atacağın ilk `1d6` zarının sonucunu doğrudan `5` say + `+2` mil.
- `CLS_POL_1` Polis Helikopteri: (Seçimli Destek) İster kendi/takım arkadaşının `immobile` + `slow` durumlarını silip `+6` mil hava taşıması yap (ortamı yok say), ister en öndeki rakibe `slow = 1` + elinden 1 rastgele kart düşür.
- `CLS_POL_2` Çekici & Barikat: Üzerindeki tüm kötü durumları temizle +1 Kalkan al ve ±4 mil içindeki bir rakibi `2` mil geri çekip `immobile = 1` uygula.
- `CLS_POL_3` Hız Cezası Makbuzu: Son tur `8+` mil giden bir rakibe atılır; `immobile = 1` ve elinden `1` kart atar.
- `CLS_POL_4` Yol Çevirmesi Kur: Bir sonraki ortam sınırına (`21/41/61/81`) görünmez barikat kur; o çizgiyi ilk geçen rakip `immobile = 1` yer.
- `CLS_KAM_1` Koruyucu Dorse: Kendine `shield += 2` ekle ve `boost_amount += 3`, `boost_turns = 1` kazan.
- `CLS_KAM_2` Yolu Kapat: Arkandaki `5` mil içindeki tüm rakiplere `slow_turns = 1` uygula ve sen `+3` mil ilerle.
- `CLS_KAM_3` Ağır Konvoy: Bu tur `Güvenli Sürüş` seçersen `Güvenli Sürüş` mesafesi iki katına çıkar (`+base_speed` bonus) ve `+1` Kalkan.
- `CLS_KAM_4` Korna Şoku: `±5 mil` içindeki tüm rakiplerin aktif `mirror_active` ve `boost_turns` durumlarını sil + `2` mil geri it.

---

## 8. UÇ DURUMLAR VE ANTİ-İSTİSMAR KURALLARI
1. Deste Biterse: Atılan kartlar (`discard_pile`) yeniden karıştırılıp ana desteye eklenir.
2. El Limiti: Bir oyuncunun elinde en fazla `6` kart olabilir. Fazla kart çekilirse oyuncu 1 kart atmak zorundadır.
3. 0. Mil Sınırı: `reverse_turns` nedeniyle geriye giden araç `0` milin altına düşemez (`max(0, ...)`).
4. 100. Mil Sınırı: 100. mili geçen araç `100`'de sabitlenir (`min(100, ...)`).
5. Eşzamanlı Yakınlık: Hareket sonrası birden fazla rakip ±2 mil içindeyse, Yakınlık Olayı en yakın / aynı mildeki tek bir rakiple (rastgele seçilir) tetiklenir ki tur sonsuz döngüye girmesin.
6. Sonsuz Kilit & Ters Gitme Sınırı: `immobile_turns` ve `reverse_turns` en fazla `1` olabilir (halihazırda duran/terse giden bir araca aynı durum tekrar atılamaz) ve Durma'dan çıkan araç 1 tur Durma Bağışıklığı kazanır.
7. Takım Destekçi Sınırı: Takımlı modda `100. mile` ulaşan oyuncu artık Saldırı kartı oynayamaz; her tur en fazla `1` adet Destek veya Savunma kartı oynayabilir.
8. Kart Döngüsü Sınırı: `SPD_10 (Çift Hamle)` turda en fazla 1 kez aktifleşir (limit max `4` kart); `DEF_09 (Güvenli Çekim)` oynanan turda `Saldırı` kartı oynanamaz.
9. Sunucu Otoritesi & AFK Sayacı: Online maçlarda tüm zarlar, kart çekişleri ve olaylar sunucuda üretilir; `35` saniyelik tur süresi dolarsa sistem otomatik `Güvenli Sürüş` uygular.

---

## 9. BOT YAPAY ZEKÂ KARAR MOTORU
- Kolay Bot: Tur başı geçerli rastgele `0–1` kart oynar, daima `Güvenli Sürüş` seçer.
- Orta Bot:
  1. Kötü durumu varsa (`immobile/slow/reverse`) önce `DEF_05` / `DEF_10` / `CLS_MEK_1` oynar.
  2. `shield == 0` ise ve elinde Kalkan varsa oynar.
  3. Liderle arası `10+` milse `Tam Gaz` ve `Hız` kartlarını seçer; aksi halde en öndeki rakibe `Saldırı` atar.
- Zor Bot:
  1. Takımlı modda arkadaşının `mile` ve `statuses` değerini kontrol eder (durmuşsa `DEF_08` / `CLS_KAP_1` saklar veya kullanır).
  2. ±2 milde rakip varsa `ATK_05` (`Şok Dalgası`), `SPD_06` (`Yanından Sıyrıl`), `DEF_06` (`Tampon Güvencesi`) kartlarına `+50` öncelik puanı verir.
  3. `Buzlu Dağ`'da `shield == 0` ise `Tam Gaz` riskini almaz (`Güvenli Sürüş` seçer).

---

## 10. SADE MOBİL EKRAN DÜZENİ VE KISAYOLLAR (SÜRÜKLE-BIRAK YOK)

Ekran karmaşayı önlemek için yukarıdan aşağıya 4 net bloktan oluşur (TalkBack / VoiceOver odak sırası da yukarıdan aşağıya tek çizgide akar):

1. Üst Bilgi Şeridi (3 Sade Buton):
   - `Konum: [Mil]. Mil — [Ortam] ([Hava])`: Dokunulduğunda tüm araçların milini, sınıfını, durumlarını ve `±2 mil` yakınlık uyarılarını sade liste halinde açar/okur.
   - `Görevim`: Gizli Yol Kontratı koşulunu ve ilerlemesini gösterir/okur.
   - `Günlük`: Son hamleleri ve olayları sesli/metin olarak listeler.
2. Kendi Aracın (Tek Sade Kutu):
   - `[Sınıf] (Sv. [1-3]) | Motor: [Parça/Yok] | Lastik: [Parça/Yok]`
   - Altında yalnızca o an aktif olan durumlar görünür (`Kalkan`, `Durur`, `Yavaş`, `Ters`, `Hız`); aktif olmayanlar gizlenir.
3. Orta Alan — Olay veya Vites (Ekranda Tek Odak):
   - Tur başında Ortam Olayı açıldıysa önce sadece Olay kutusu + `Zar At` / `Devam` butonu görünür.
   - Olay bitince ortada yalnızca 2 büyük dokunmatik buton durur: `Güvenli Sürüş` ve `Tam Gaz (1d6)`.
4. Alt Alan — Elindeki Kartlar (Düz Liste, Yelpaze Yok):
   - Kartlar büyük, yüksek kontrastlı dikey liste olarak dizilir (her satırda: `[Tür] — [Kart Adı]: [Kısa Etki]`).
   - Karta dokunulduğunda hemen altında `Kartı Oyna` butonu açılır (sürükle-bırak kesinlikle yoktur). Hedef gerektiren bir kartsa açık bir `Hedef Seç` listesi belirir ve hedefe dokunularak oynanır.

### 10.1 Hızlı Erişim Kısayolları (Görme Engelliler İçin Anında Bilgi)
Ekranı kalabalıklaştırmadan maç ortasında odak kaybetmeden bilgi almak için şu kısayollar tanımlanır:
- 2 Parmak Yukarı Kaydırma (veya `Pist Durumu`): Tüm oyuncuların/botların anlık milini, durumunu ve `±2 mil` yakınlık uyarısını tek seferde sesli okur.
- 2 Parmak Aşağı Kaydırma (veya `Kendi Durumum`): Kendi sınıfını, rütbeni, Motor/Lastik parçalarını, aktif durumlarını ve Yan Görev ilerlemeni sesli okur.
- 2 Parmak Sola Kaydırma (veya `Günlük`): Son 3 hamleyi / olayı sırayla sesli okur.
- 2 Parmak Sağa Kaydırma (veya `Ortam & Hava`): Mevcut ortamın ve hava durumunun aktif kurallarını tek cümlede sesli okur.
- (Kodlama Notu: TalkBack/VoiceOver açıkken sistem kaydırmalarıyla çakışmaması için bu 4 kısayol aynı zamanda `AccessibilityCustomAction` (Erişilebilirlik Özel Eylemleri) ve 3 parmak kaydırma / üst şerit butonları olarak da tanımlanmalıdır.)

---

## 11. ERİŞİLEBİLİRLİK VE GÖRME ENGELLİ DESTEĞİ (ZORUNLU)
Bu oyun görme engelli oyuncuların TalkBack (Android) ve VoiceOver (iOS) ile sıfır engelle oynayabilmesi için aşağıdaki kurallara göre kodlanmalıdır:

1. Sürükle-Bırak / İtme Jestleri Yasak: Tüm işlemler (kart seçme, kart oynama, hedef seçme, zar atma, menü geçişleri) yalnızca standart dokunma (tap / button) ile yapılmalıdır.
2. Tam Ekran Okuyucu Etiketleri:
   - Her kartın erişilebilirlik etiketi: `[Kategori] [Kart Adı]: [Kesin Etki]` formatında olmalıdır (ör. `"Saldırı Kartı: Yola Çivi Dök. Seçilen rakip 1 tur durur."`).
   - Her oyuncu/araç özeti: `"[İsim] ([Sınıf]), [Mil]. Mil, Ortam: [Ortam], Durumlar: [Durum listesi], Rakiple yakınlık: [Varsa ±2 mil uyarısı]"`.
3. Canlı Sesli Duyurular (`AccessibilityAnnouncement`):
   - Sıra değişimi, açılan ortam olayı, atılan zar sonucu, uygulanan saldırı/savunma ve ±2 mil yakınlık tetiklenmesi gerçekleştiği anda ekran okuyucuya canlı duyuru olarak gönderilmelidir.
4. Ses Efektleri & Titreşim (Haptic):
   - Kritik olaylar (saldırı yeme, kalkan kırılması, yakınlık uyarısı, ortam değişimi, zar sonucu) kısa ve ayırt edici ses efektleriyle + hafif titreşimle desteklenmelidir.
5. Salt Metin Desteği & Yüksek Kontrast:
   - Hiçbir bilgi yalnızca renk veya ikonla verilmez; her durumun ve ortamın yanında açık metin etiketi yer alır.
   - Ekranda tek dokunuşla okunabilen Son Hamleler (Oyun Günlüğü) penceresi her an erişilebilir olmalıdır.

---

## 12. 2 KALICI PARÇA YUVASI (`motor_slot` & `tire_slot`)
Her aracın 1 Motor ve 1 Lastik yuvası vardır. Parçalar ortam olaylarından (`Hurdalık`, `Dağ Kulübesi`), yan görev ödüllerinden veya deste içinden (`%10` şansla Parça Sandığı açıldığında) düşer. Aynı yuvaya yeni parça takılırsa eski parça silinir; eğer iki yuva da doluysa oyuncu ister eski parçayı değiştirir ister yeni parçayı eritip anında `+3` mil Hurda Bonusu alır.

### 12.1 Motor Parçaları (`motor_slot` — 5 Parça)
1. `MOD_ENG_01` Çift Turbolu V6: `base_speed` kalıcı `+1` artar.
2. `MOD_ENG_02` Sessiz Egzoz: `Polis` radar pasifine ve `Hız Radarı` olayına yakalanmazsın.
3. `MOD_ENG_03` Soğutma Sistemi: `Motor Hararet` (`ATK_06`) ve `Aşırı Sıcak` (`EVT_COL_4`) cezalarından tamamen muaf olursun.
4. `MOD_ENG_04` Hızlı Ateşleme: `Tam Gaz (1d6)` atışlarında `2` zarı da başarılı sayılır (`2-6` arası başarılı).
5. `MOD_ENG_05` Kriyojenik Motor: `boost_turns` her aktifleştiğinde süresi `+1` tur uzun sürer.

### 12.2 Lastik Parçaları (`tire_slot` — 5 Parça)
1. `MOD_TIR_01` Çivili Kış Lastiği: `Buzlu Dağ` ortamında `Terse Gitme` (`reverse`) yemezsin; zar `5-6` yerine `4-6`da `+6` mil ödülü alırsın.
2. `MOD_TIR_02` Paletli Çamur Lastiği: `Çamurlu Orman`'daki `-1` hız cezasından etkilenmezsin; `Bataklık Çamuru` işlemez.
3. `MOD_TIR_03` Patlamaz Run-Flat: `Lastik Patlat` (`ATK_10`) ve `Yola Çivi Dök` (`ATK_01`) sadece `slow = 1` verir, `immobile` vermez.
4. `MOD_TIR_04` Geniş Taban: `±2 mil` yakınlık çarpışmalarında zar atışlarına `+2` eklenir.
5. `MOD_TIR_05` Yumuşak Yarış Hamuru: `Şehir İçi` ve `Otoyol`'da `Güvenli Sürüş` seçtiğinde `+2` ekstra mil gidersin.

---

## 13. 16 GİZLİ YOL KONTRATI / YAN GÖREV
Maçın başında (Sınıf seçiminin hemen ardından) her oyuncuya kendi sınıfına veya genel havuza uygun 2 Kontrat sunulur, oyuncu 1'ini gizli hedef olarak seçer (Botlar rastgele uygun olanı seçer). Görev tamamlandığı an ödül otomatik verilir ve TalkBack'te "Yan Görev Tamamlandı!" duyurulur.

### 13.1 Ortak Yan Görevler (8 Görev — Her Sınıfa Çıkabilir)
| ID | Görev Adı | Koşul (`target`) | Anında Ödül |
|---|---|---|---|
| `QST_01` | Temiz Sürüş | Üst üste `3` tur hiç ceza durumu (`immobile/slow/reverse`) almadan ilerle. | `+6` Mil + `1` Kalkan |
| `QST_02` | Saldırgan Ruh | Maç boyunca rakiplere toplam `3` başarılı Saldırı kartı tuttur. | `+5` Mil + `1` Nadir/Efsanevi Kart |
| `QST_03` | Demir Duvar | Kalkan veya Ayna ile toplam `2` rakip saldırısını engelle/yansıt. | `+6` Mil + `1` Kalıcı Parça |
| `QST_04` | Buz Kıran | `Buzlu Dağ` (41–60 mil) bölgesini hiç `reverse` yemeden geç. | `+7` Mil |
| `QST_05` | Yakın Temas | Rakiplerle toplam `3` kez `±2 mil` yakınlık olayı tetikle. | `+5` Mil + `1` Kalkan |
| `QST_06` | Risk Sever | Toplam `3` kez `Tam Gaz` seçip başarılı (`3-6`) zar at. | `+6` Mil + `1` Hız Kartı |
| `QST_07` | Garantici | Üst üste `4` kez `Güvenli Sürüş` seç. | `1` Kalıcı Parça + `2` Kart |
| `QST_08` | Çöl Fatihi | `Çöl Fırtınası`'na (`81+` mil) en az `2` Kalkan veya Güvenceyle gir. | `+6` Mil |

### 13.2 Sınıfa Özel Yan Görevler (8 Görev — Sadece İlgili Sınıfa Çıkar)
| ID | Sınıf | Görev Adı | Koşul (`target`) | Anında Ödül |
|---|---|---|---|---|
| `QST_CLS_01` | `mekanik` | Kusursuz Tamir | Kendi veya arkadaşının üzerindeki toplam `3` kötü durumu sil. | `1` Motor Parçası + `+5` Mil |
| `QST_CLS_02` | `kacakci` | Radardan Kaçış | Ortam olaylarından toplam `2` kez pasif yeteneğinle sıyrıl. | `+7` Mil + `1` Kaçak Kestirme |
| `QST_CLS_03` | `driftci` | Kaygan Usta | `Buzlu Dağ` ve `Çamurlu Orman`'da toplam `4` tur geçir. | `1` Lastik Parçası + `+5` Mil |
| `QST_CLS_04` | `hurdaci` | Geri Dönüşüm | Pasifinle toplam `4` kez ekstra kart çek. | `+6` Mil + `1` Kalıcı Parça |
| `QST_CLS_05` | `kaptan` | Sadık Konvoy | Takım arkadaşına toplam `2` Destek/Kalkan kartı at (1v1: 3 Kalkan aç). | `+6` Mil (iki araca da) |
| `QST_CLS_06` | `kumarbaz` | Şans Tanrısı | Yeniden attığın zarların `2` tanesinde `5` veya `6` getir. | `+8` Mil + `+1` Reroll |
| `QST_CLS_07` | `polis` | Asayiş Sağlandı | Pasif radarınla veya Polis kartlarıyla rakipleri `3` kez yavaşlat/durdur. | `+7` Mil + `1` Kalkan |
| `QST_CLS_08` | `kamyoncu` | Yolun Hakimi | `Ağır Vasıta` pasifinle rakipleri toplam `2` kez geri it. | `1` Motor Parçası + `+5` Mil |

---

## 14. DİNAMİK HAVA DURUMU MODİFİKATÖRÜ (MAÇ BAŞI RASTGELE)
Her maçın başında pistin genel havası rastgele belirlenir ve maç boyu aktif kalır:
1. `WEATHER_CLEAR` (Açık Hava — %50 ihtimal): Tüm kurallar standart işler.
2. `WEATHER_RAIN` (Sağanak Yağış — %25 ihtimal): Tüm `slow_turns` cezaları `1` yerine `2` mil ekstra kayıp hissettirir (`floor(raw  0.4)`), ancak `Yola Çivi` / `Tam Gaz` riskinde başarı eşiği `4-6`ya çıkar (`3` yetmez; `MOD_ENG_04 Hızlı Ateşleme` takılıysa bu eşik `3-6`ya iner). `Çöl` ortamı yerine `Islak Çöl` olur (kum fırtınası yerine çamur).
3. `WEATHER_FOG` (Gece Sisi — %25 ihtimal): Rakip oyuncuların elindeki kart sayıları gizlenir (`"Bilinmiyor"`), `±2 mil` yakınlık olayı tetiklenme ihtimali `%60` yerine `%85` olur ve her yakınlık olayından sonra iki taraf da `1` ekstra kart çeker.

---

## 15. 10 KART KOMBO / SİNERJİ KURALI
Belirli bir durum aktifken ilgili kart oynanırsa Kombo tetiklenir (canlı duyuruda "Kombo Tetiklendi: [Adı]!" okunur):
1. `CMB_01` Zırhlı Darbe: `shield >= 1` iken `Şok Dalgası (ATK_05)` atılırsa menzil `±3` yerine `±5 mil` olur.
2. `CMB_02` Buzda Kaydır: Rakip zaten `slow_turns > 0` iken `Ters Şerit (ATK_02)` atılırsa rakip ayrıca `2` mil geri itilir.
3. `CMB_03` Nitro Patlama: `boost_turns > 0` iken `Nitro Patlaması (SPD_01)` oynanırsa `+7` yerine `+10 mil` gider.
4. `CMB_04` Çift Yansıma: `mirror_active` açıkken `Çelik Kalkan (DEF_01)` oynanırsa ekstra `1` kart çekilir.
5. `CMB_05` Takip Avı: Rakiple `±2 mil` içindeyken `Yakıt Hortumla (ATK_07)` oynanırsa `3` yerine `5 mil` çalınır.
6. `CMB_06` Temiz Çıkış: Üzerinde `2+` kötü durum varken `Acil Çekici (DEF_05)` oynanırsa tümünü silmenin yanında `+4` mil ileri zıplar.
7. `CMB_07` Polis Kıskacı: `Polis` sınıfı `CLS_POL_1` veya `CLS_POL_2`'yi `Şehir İçi`'nde oynarsa `+1` Kalkan eklenir.
8. `CMB_08` Hurda Patlaması: `Hurdacı` `Parça Sök (CLS_HUR_2)` ile en az `1` Kalkan kırarsa anında `1` Kalıcı Parça kazanır.
9. `CMB_09` Kaptan Emri: `Kaptan` `Ortak Kalkan` oynadığında takım arkadaşı `±5 mil` içindeyse ikisi de `+1` kart çeker.
10. `CMB_10` Kumarda Zafer: `Kumarbaz` `Şans Zarını Zorla (SPD_05)` ile `6` atarsa `+12` milin yanında `1` Kalkan kazanır.

---

## 16. MASA KURUCUSU AYARLARI (ODA KURALLARI)
Odayı kuran oyuncu maç başlamadan önce aşağıdaki kuralları özelleştirebilir. Varsayılan ayarlarda tüm kartlar ve sistemler açıktır.

### 16.1 `RoomConfig` Veri Yapısı (Varsayılanlar)
```json
{
  "target_miles": 100,
  "total_stages": 1,
  "win_by_points": null,
  "allow_class_change_per_stage": false,
  "weather_mode": "RANDOM",
  "enable_env_events": true,
  "enable_quests": true,
  "enable_mod_slots": true,
  "enable_proximity": true,
  "turn_timer_sec": 35,
  "banned_categories": [],
  "banned_cards": []
}
```

### 16.2 Etap & Puan Sistemi (`total_stages` / `win_by_points`)
- Tek Etap (Varsayılan: `total_stages = 1`): `target_miles` (100 mil) hedefine ilk ulaşan (Tur Eşitlemesiyle) oyunu kazanır.
- Çoklu Etap / Puanlı Maç (`3` veya `5` Etap, ya da Hedef Puan: `5 / 10` Puan):
  - `0 – target_miles` yarışı 1 Etap sayılır.
  - Her etap sonunda (Tur Eşitlemesi tamamlandığında):
    - Bireysel Modda: 1. olan `3` Puan, 2. olan `1` Puan alır (2 kişilik 1v1'de kazanan `1` Puan alır).
    - Takımlı Modda: Tüm araçları hedefi geçen kazanan takım `1` Puan alır.
  - Yeni etap başladığında tüm araçlar `0. mile`, başlangıç hızına ve `rank_level = 1`'e sıfırlanır; eller yeniden `5` kartla dağıtılır. (Masa kurucusu `allow_class_change_per_stage: true` seçtiyse oyuncular her etap başında yeni meslek seçebilir.)
  - Belirlenen etap sayısı bittiğinde (veya `win_by_points` puanına ilk ulaşan) en yüksek puanlı oyuncu/takım şampiyon olur; eşitlik varsa son etapta önde olan kazanır.

### 16.3 Kart & Kategori Yasaklama (`banned_cards` / `banned_categories`)
- Varsayılan: Her şey serbesttir (`banned_cards: []`, `banned_categories: []`).
- Kategori Yasaklama: Oda kurucusu tek dokunuşla belirli grupları kapatabilir:
  - Örn. `Efsanevi Kartları Kapat` (desteden nadirliği `Efsanevi` olan tüm kartlar çıkarılır),
  - `Saldırı Kartlarını Kapat` (saf yarış modu),
  - `Sınıf Özel Kartlarını Kapat` (herkes sadece ortak desteyle oynar).
- Tekil Kart Yasaklama: Oda kurucusu "Kart Kuralları" menüsünden 76 kartlık listeyi açıp istediği kartları (`ATK_02 Ters Şerit`, `SPD_07 Yer Değiştir`, `CLS_KAC_3 Sis Bombası` vb.) tek dokunuşlu Açık/Kapalı anahtarıyla devre dışı bırakabilir. Devre dışı bırakılan kartlar deste oluşturulurken desteye hiç konmaz.

### 16.4 Diğer Masa Kuralları
- Pist Uzunluğu (`target_miles`): `60` Mil (Hızlı — ortamlar 12'şer mil), `100` Mil (Standart — 20'şer mil), `150` Mil (Maraton — 30'ar mil).
- Hava Durumu (`weather_mode`): `RANDOM` (varsayılan), `WEATHER_CLEAR`, `WEATHER_RAIN`, `WEATHER_FOG`.
- Sistem Anahtarları: Masa kurucusu isterse `Ortam Olayları`, `Gizli Yan Görevler`, `Kalıcı Parça Yuvaları` veya `±2 Mil Yakınlık Tetiklemeleri`ni kapatarak daha sade/klasik bir masa açabilir.
- Tur Süresi (`turn_timer_sec`): `35 sn` (varsayılan), `60 sn` veya `0` (Sınırsız — arkadaş odaları için).
- (Erişilebilirlik Notu: Oda Ayarları ekranındaki her kural TalkBack/VoiceOver'da tek satır `Anahtar / Seçim` olarak okunur: ör. `"Kart: Yer Değiştir — Şu an Açık. Kapatmak için çift dokunun."`)
