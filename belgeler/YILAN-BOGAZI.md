# YILAN BOĞAZI — Birbirine İlerleyen Uçak Gemileri (Ana Motor)

> Hedef Platform: Mobil (Dokunmatik Ekran, Sade 4 Bloklu Arayüz, Sürükle-Bırak Yok)
> Erişilebilirlik: %100 TalkBack (Android) & VoiceOver (iOS) Uyumlu
> Tür: 1v1 (Bot veya Oyuncu) 2 Fazlı Kör Hazırlık & Menzilli Deniz-Hava Savaşı
> Alan: 35 Karelik Uzun Yılan Rota (`Kare 1–35`) + 6 Rastgele Dağılımlı Girintili Yan Cep

---

## 1. TEMEL FİKİR
İki oyuncu kendi Uçak Gemisi (`30 HP`) ile `35` karelik uzun bir yılan rotasının iki ucundan (`Kare 1` ve `Kare 35`) birbirine doğru yürür:
1. Tek Çizgi Harita + 6 Rastgele Yan Cep: Üç ayrı koridor sayma karmaşası yoktur. Sağda solda `6` adet `1` karelik Girinti Cep vardır ve içlerindeki ödüller/tehlikeler her maç başında rastgele dağılır — keşif yapmadan içi görünmez!
2. Hazırlık Sistemleri, Engeller & Dronlar: İlk turlarda gemiler uzaktır; oyuncular geçtiği karelere `Yüzer İkmal Şamandırası` kurar, `Keşif Dronu` ile yol/cep tarar, yol engellerini aşar ve gemi modüllerini yükselterek `4–6` kare ötesine Dron ile mayın/engel bırakabilir.
3. Menzile Bağlı Operasyon Çarpışması: İki gemi arasındaki `mesafe = |pos1 - pos2|` azaldıkça farklı silahlar menzile girer (`Hayalet / Füze` uzaktan, `Bombardıman / İHA / Avcı` orta-yakın menzilden vurur). Ortadaki `Merkez Hava Adası` (`Kare 18`)'nı ilk alan Savunan avantajına geçer!

---

## 2. YILAN ROTA (`35` KARE), `6` RASTGELE CEP VE YOL ENGELLERİ

### 2.1 Ana Hat Kareleri (`Kare 1` <-> `Kare 35`)
- `Kare 1` & `Kare 35`: P1 ve P2 Başlangıç Limanları (Geri dönülürse `+1 HP` tamir).
- `Kare 2–17` & `Kare 19–34`: Açık Deniz, Fırtına Geçitleri, Deniz Fenerleri, Akıntılar ve Batarya kareleri (tam liste `05b` dosyasındadır).
- `Kare 18 — Merkez Hava Adası (Stratejik Orta Nokta — `12 HP`):
  - Buraya ilk ulaşıp ele geçiren oyuncu Adanın Savunanı olur! Her tur `+2 CP` + `+1 Mühimmat` alır ve karşı gemiye otomatik `1` baskı hasarı atar.
  - Ele Geçirme & El Değiştirme: Rakip gemisi Ada düşmandayken `Kare 18`'e girerse Ada garnizonundan `2` savunma hasarı yer (`Tahkimat` varsa `4`). Saldırıyla Adanın canı `0`'a inerse Ada anında el değiştirir (`8 HP` ile yeni sahibine geçer, varsa eski `Ada SAM` ve `Tahkimat` sıfırlanır; ele geçiren `+3 XP` kazanır).
  - Ada Savunma Geliştirmeleri (Sadece Adanın Savunanı Hazırlıkta Yapabilir):
    1. Ada Onarımı (`2 CP`): Adanın canını `+4 HP` tamir et (`max_hp` sınırına kadar).
    2. Ada SAM Kulesi (`3 CP + 1 Müh`): Adaya gelen bir sonraki `Bombardıman` veya `Füze` saldırısını durdurur (`1` yük).
    3. Ada Tahkimatı (`4 CP + 1 Müh`): Ada `max_hp` değerini `12 -> 16 HP` yapar ve `Kare 18`'e basan düşmana vurulan garnizon hasarını `2 -> 4`'e çıkarır (`1` kez).

### 2.2 Sağda Solda `6` Girintili Yan Cep (`Kare 6, 11, 15, 21, 25, 30` — Rastgele Dağılım!)
Her maç başında aşağıdaki `6` cep içeriği bu `6` girintiye rastgele dağıtılır; oyuncu cebe girmeden veya `Keşif Dronu` / `Radar` ile taramadan hangi cepte ne olduğunu bilemez:
1. Terk Edilmiş Yakıt Tankeri: İlk giren `+3 CP` ve `+1` Taktik Kart alır.
2. Büyük İkmal Konvoyu (`10 HP`, `5.` turdan sonra yalnızca orta kuşak cepleri `11, 15, 21, 25`'ten birinde çıkar): Cebe giren veya menzili yeten silahla uzaktan vurup düşüren oyuncu `2` tur boyunca `+3 CP`, `+2 Mühimmat` + anında `1` ücretsiz Modül Yükseltmesi + `1` Taktik Kart alır (yok edilince cep kalıcı olarak kapanır ve kazanan isterse ücretsiz `+3` kare Hızlı Dönüş yapabilir).
3. Dev Zırhlı Zeplin (`14 HP`, `9.` turdan sonra yalnızca orta kuşak cepleri `11, 15, 21, 25`'ten birinde çıkar): Cebe giren veya menzili yeten silahla uzaktan vurup düşüren oyuncu `3` tur boyunca tüm saldırılara `+2` hasar + `1` Prototip Silah alır (yok edilince cep kalıcı olarak kapanır ve kazanan isterse ücretsiz `+3` kare Hızlı Dönüş yapabilir).
4. Gizli Tersane & Tamir Koyu: `+5 HP` gemi onarımı ve `+2 Mühimmat`.
5. Eski Radar Üssü: Tüm haritadaki `6` cebin ve önündeki `8` karenin içeriğini anında açar + `+1` Kart.
6. Fırtına Mayın Pususu (Riskli Cep!): Giren gemi `2` hasar yer ama enkazdan `+4 CP` ve `1` ücretsiz `Mayın` kurtarır!

### 2.3 Yol Engelleri (İlerlemeyi Oyalayan Unsurlar)
- Maç başında rastgele `4` ana hat karesine (ve oyuncuların kurduğu yerlere) engel düşer: `Batık Enkaz` (durup `1 CP` ile temizlemezsen geçilmez), `Yüzer Çelik Bariyer` (çarpan durur, `2` hasarla kırılır) ve `Yoğun Sis` (`+1` adım yavaşlatır).

---

## 3. VERİ MODELİ (`SnakeCarrierState`)
```json
{
  "id": "p1",
  "is_bot": false,
  "commander_id": "CMD_AMIRAL",
  "pos": 1,
  "in_pocket": null,
  "carrier_hp": 30,
  "max_carrier_hp": 30,
  "cp": 5,
  "max_cp": 5,
  "cp_bank": 0,
  "ammo": 4,
  "max_ammo": 12,
  "level": 1,
  "xp": 0,
  "modules": {
    "engine": 1,
    "radar": 1,
    "weapons": 1
  },
  "hand": [],
  "orders": {
    "move": 1,
    "attack": [],
    "defense": [],
    "mines_placed": []
  }
}
```

---

## 4. KAYNAK YÖNETİMİ & GEMİ HAREKET KURALLARI
- Kaynaklar (`CP` + `Mühimmat`):
  - `CP`: `5`'ten başlar, tur başına `+1` artar (max `10`, en fazla `2 CP` devreder).
  - `Mühimmat`: `4` başlangıç, tur başına `+3` gelir (max `12`).
- Gemi Hareketi (İleri / Geri / Cep):
  - Her tur `1` kare ilerleme ücretsizdir (`0 CP`).
  - `1 CP` ödeyerek `2` kare ileri hızlanabilirsin (veya `0` kare yerinden kıpırdamayıp savunmada kalabilirsin).
  - `1 CP` ödeyerek `1` kare geri çekilebilirsin (rakibin menzilinden çıkmak için).
  - Cep girişindeki karedeysen (`6, 11, 15, 21, 25, 30`) ücretsiz olarak o Cebe girebilirsin (`in_pocket`).
- Hazırlık Kaynak Sistemleri, Güvence & Dron Menzili:
  - Yüzer İkmal Şamandırası (`2 CP | 3 HP`): Bulunduğun (veya Dron menzilindeki) kareye bırakırsın; her tur `+1 CP` veya `+1 Mühimmat` üretir (max `2` aktif). Rakip gemi üzerinden geçerek ezer veya menzilli saldırıyla `3 HP`'sini sıfırlayıp patlatabilir.
  - Keşif Dronu (`2 CP`): Önündeki `5` karedeki Mayınları/Engelleri ve en yakın Yan Cebin gizli içeriğini açığa çıkarır.
  - Gemi Güvence Zırhı (`2 CP`): Gemine `+3` geçici kalkan verir (max `8`).
  - Gelişime Bağlı Dron Bırakma Menzili (Max `6` Kare): Başlangıçta (`Sv 1`) Mayın/Bariyer sadece bulunduğun (`0–1` kare) noktaya bırakılır. `Motor` veya `Radar` modülü `Sv 2` olunca `4` kare öteye, `Sv 3` olunca `6` kare öteye (maksimum sınır) Dron ile uzaktan Mayın, Yüzer Bariyer veya Şamandıra bırakabilirsin!
- Olayların İleri / Geri İtme Etkisi:
  - Hava / Denizaltı Mayını: Geçtiğin kareye gizlice mayın bırakabilirsin; rakip basarsa `2` hasar yer ve `-1` kare geri itilir!
  - Fırtına Boğazı / Ters Akıntı: Rakip kart veya olayla gemiyi `-1` kare geri itebilir ya da `+1` kare öne savurabilir.

---

## 5. İKİ FAZLI KÖR AKIŞ & MENZİL SİSTEMİ

### 5.1 Faz 1 — Gizli Hazırlık (Kör Evre)
1. Tur başında kaynaklar yenilenir, `1` Taktik Kart çekilir ve gemilerin bulunduğu/önündeki karede rastgele `1` Olay çıkabilir.
2. Oyuncular rakibin ne yaptığını görmeden şunları seçer:
   - Hareket emri (`0`, `+1`, `+2`, `-1` veya `Cebe Gir`).
   - Savunma emri (Gemiye `SAM`, `Devriye Avcısı`, `Jammer` veya `Sahte Yem` kur — max `2` aktif savunma).
   - Saldırı emri (Menzili yeten birimleri ateşle/kaldır — max `2` saldırı) ve Kart kullanımı.

### 5.2 Faz 2 — Operasyon (Perde Kalkar!)
İki taraf da kilitleyince perde kalkar ve sırayla şu `4` adım çözülür:
1. Hareket & Mayın Kontrolü: Gemiler yeni karelerine ilerler; mayına basan durur ve `-1` kare geri itilir.
2. Menzil Hesabı (`mesafe = |pos1 - pos2|`):
   - `15+` kare: Uzun menzil — yalnızca Gemi Savar Füze (`Menzil: 32`) ve Hayalet Uçak (`Menzil: 22`) ulaşır!
   - `7–14` kare: Orta menzil — Ağır Bombardıman (`Menzil: 12`) ve Avcı Filosu (`Menzil: 10`) devreye girer!
   - `1–6` kare: Yakın menzil — Kamikaze İHA Sürüsü (`Menzil: 6`) dahil tüm silahlar ateşlenir ve ekstra `+1` yakın vuruş bonusu alır!
3. Savunma Karşılaması (`Jammer / Yem` -> `Devriye Avcısı` -> `SAM`):
   - Karşı geminin kurduğu savunmalar gelen saldırıları karşılar.
4. Hasar & XP: Geçen saldırılar karşı Uçak Gemisine (`30 HP`) (veya tutulan `Merkez Hava Adası`'na) vurur; düşürülen her birim `+1 XP` verir (`Sv 3`'te Komutanın `2.` İmza Kartı açılır, `Sv 6`'da Ulti açılır).

---

## 5B. DENİZ & HAVA İKLİM DÖNGÜSÜ (`3` TURDA `1` DEĞİŞİR)
- `1–3.` Turlar (Açık Gökyüzü): Tüm uçak saldırıları (`Avcı`, `Bombardıman`, `Hayalet`) `+1` ekstra hasar vurur.
- `4–6.` Turlar (Yoğun Sis): Tüm saldırı menzilleri `3` kare kısalır (`min 4` kare).
- `7–9.` Turlar (Şiddetli Fırtına): `2` kare hızlanma `2 CP` ister (Motor Sv 2'de `1 CP`); haritadaki gizli Mayınlar `1` kare sürüklenir!
- `10–12.` Turlar (Sakin Deniz): Tüm Gemi Modülü yükseltmeleri `1 CP` ucuzlar (`13.` turda tekrar Açık Gökyüzü'ne döner).

---

## 6. TAKIMLI (`2v2`) FİLO MODU, ANTI-İSTİSMAR & ODA AYARLARI (`RoomConfig`)
- Takımlı `2v2` Filo Modu:
  - İki ortak gemi aynı uçtan başlar: biri önden yürüyüp `Yan Cep` ve `Merkez Ada`'yı tutarken, diğeri geriden `Füze`, `Radar` ve `İkmal Şamandırası` desteği verebilir.
  - Takım arkadaşının mayınlarına basmazsın ve aynı karede çarpışma olmaz; bir ortak düşerse diğer ortak onun kalan `Mühimmat`'ını devralır.
- Anti-İstismar: `cp_bank` max `2`, aynı tur max `2` saldırı + `2` savunma, aktif mayın max `3`. Rakip gemiler aynı karede çarpışırsa (`mesafe = 0`) Borda Çarpışması olur: her iki gemi `2` hasar alır (Zırhlı Kruvazör `1` alır, karşıya `3` vurur) ve `1`'er kare geri sekerler (`2v2`'de dost gemiler çarpışmaz).
- RoomConfig (Masa Başlatıcı Ayarları):
  - Temel Kurallar: `mode` (`"1v1" | "team_2v2"`), `board_length` (`35 | 41`), `max_turns` (`12 | 16 | 22 | 0`), `start_hp` (`25 | 30 | 40`), `start_cp` (`6 | 8 | 10`), `start_ammo` (`2 | 4`), `island_capture_hp` (`12 | 16`).
  - Harita ve Olay Anahtarları: `climate_enabled` (`true | false`), `global_targets_enabled` (`true | false`), `random_pockets_enabled` (`true | false`), `prototypes_enabled` (`true | false`), `sos_dilemmas_enabled` (`true | false`), `borda_collision_enabled` (`true | false`).
  - Yasaklama ve Seçim: `commander_draft` (`"free" | "ban_1_each" | "random_mirror"`), `banned_cards` (`CardId[]`, max 4), `banned_prototypes` (`PrototypeId[]`).
  - Bot ve Süre Ayarları: `bot_difficulty` (`"easy" | "medium" | "hard"`), `bot_personality` (`"balanced" | "rusher" | "fortress" | "hunter"`), `turn_timer_sec` (`45 | 60 | 90 | 0`), `screen_reader_bonus_sec` (`0 | 15 | 30`).
  - Erişilebilirlik ve Ses Varsayılanı: `screen_reader_mode` (`"auto" | "always_on"`), `verbosity` (`"short" | "detailed"`), `audio_cue_pack` (`"tactical" | "minimal" | "off"`), `haptic_feedback` (`true | false`).
- 4 Bloklu TalkBack/VoiceOver Ekranı:
  - Üst Blok: `Tur | Konumun: Kare 8 | Rakip: Kare 18 | Aradaki Mesafe: 10 Kare | Gemi HP | CP & Mühimmat`.
  - Orta Blok: Yakınındaki Cepler, Mayın/Adanın durumu ve `Menzilin Yeten Silahlar`.
  - Alt Blok: `Hareket Seç`, `Saldırı/Savunma Ekle`, `Taktik Kartlar (Max 5)`, `Operasyonu Başlat`.
- 2 Parmak Kısayolları: Yukarı (`Mesafe, menzildeki silahlar ve yakın cepler`), Aşağı (`Gemi HP, CP, Mühimmat, XP/Ulti`), Sola (`Son operasyon raporu`), Sağa (`Merkez Ada sahibi ve Komutan yeteneği`).
