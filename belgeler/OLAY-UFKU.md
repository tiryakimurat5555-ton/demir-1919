# OLAY UFKU — 2 Katlı Uzay Tahtası & Gemi Geliştirme Oyunu (Tam Tasarım ve Kodlama Şartnamesi)

> Hedef Platform: Mobil (Dokunmatik Ekran, Sade 4 Bloklu Arayüz, Sürükle-Bırak Yok)  
> Erişilebilirlik: %100 TalkBack (Android) & VoiceOver (iOS) Uyumlu  
> Tür: Sıra Tabanlı 2 Katlı Tahta Oyunu + Gemi Geliştirme (Hafif RPG) + Bölge Kontrolü & Şans Kartları  
> Oyuncu Sayısı: 1v1 (Bot/Oyuncu), 2–6 Kişi (Bireysel FFA) veya 2v2 / 3v3 (Takımlı)  
> Bağlı Ek Şartname (Uzay Simülasyonu & +32 Kart & Oda Kuralları): `02b_cift_yorunge_kartlar_ve_simulasyon.md`  

---

## 1. TEMEL FİKİR VE HARİTA YAPISI
Oyuncular kendi Uzay Gemisi ile iç içe 2 katlı eşmerkezli bir uzay haritasında tur atar. Amaç kira toplayıp Monopoly oynamak değil; geminin sistemlerini geliştirmek, bölgeleri ele geçirmek, rakipleri engellerle/katmanlar arası atışlarla yavaşlatmak ve hedef Çekirdek Puanına (varsayılan `30` Puan) ulaşmaktır.

### 1.1 İki Katlı Harita Düzeni (Toplam 40 Kare)
- Dış Katman (`OUTER` — 24 Kare, `0..23`): Geniş ve görece güvenli yörünge. Maden sektörleri, tamir istasyonları, tamir/kredi noktaları ve Sinyal (Olay) kareleri bulunur.
- İç Katman (`INNER` — 16 Kare, `0..15`): Küçük, tehlikeli ama 2 kat ödüllü çekirdek yörüngesi. Yüksek puanlı çekirdekler, Antik Teknoloji kareleri, Solucan Deliği ve Gezen Kara Delik burada bulunur.
- 4 Yörünge Geçiş Kapısı (Katman Bağlantıları):
  - Dış Katman kareleri `0, 6, 12, 18` ile İç Katman kareleri `0, 4, 8, 12` birbirine İyon Asansörü (Geçiş Kapısı) ile bağlıdır.
  - Bir gemi bu kapıların tam üstüne geldiğinde (veya üzerinden geçerken `1` Kredi ödeyerek) katman değiştirebilir (`OUTER <-> INNER`).
- Paralel Hizalama (Katmanlar Arası Ateş İçin):
  - Her dış kareye karşılık gelen bir iç kare vardır: `inner_index = floor((outer_index  16) / 24)`. Bu hizadaki gemiler birbirine Katmanlar Arası Lazer atabilir.

---

## 2. DİNAMİK TAHTA MEKANİKLERİ (MONOPOLY'DEN FARKLI)

### 2.1 Gezen Kara Delik (`black_hole_pos`)
- İç Katman'da (`INNER`, başlangıç `8. kare`) konumlanan hareketli bir tehlikedir.
- Hareket: Her turun sonunda (tüm oyuncular 1 kez oynadıktan sonra) Kara Delik saat yönünde `1` kare ilerler (`(pos + 1) % 16`). Kart veya kuleyle taşındığında anında çarpışma tetiklenir ancak aynı gemi bir turda Kara Delik'ten en fazla `1` kez hasar alabilir.
- Kara Delik Etkisi:
  - Bir gemi Kara Delik ile aynı kareye düşerse veya Kara Delik geminin üzerine gelirse:
    - Eğer geminin Kalkan Modülü Sv.2+ varsa ve Kalkanı açıksa Kara Deliği emer: hasar almaz, Dış Kat'a (`outer_index = 0`) atılır.
    - Kalkanı yoksa: `3` Gövde/Enerji kaybeder (`0`'a inerse elenir), `1` Çekirdek Puanı kaybeder ve Dış Katman'daki en yakın Geçiş Kapısına fırlatılır!
  - Kara Delik'e ±1 kare komşu olan İç Kat gemileri tur başında `1` Gövde/Enerji çekilir (Kalkan Sv.1+ korur).

### 2.2 İç Katman Dönüşü (Yörünge Kayması)
- Her `3` tam turda bir (sistem otomatik duyurur: "Yörünge Kayması! İç Katman 2 kare döndü!"), 4 Geçiş Kapısı (`0, 4, 8, 12`) sabit kalmak üzere, aralarındaki `12` geçit-dışı İç Katman karesi (sahiplikler ve engeller dahil) saat yönünde `2` sıra kayar; gemiler kendi bulundukları uzay koordinatında kalır. Böylece altındaki güvenli kare bir anda rakip engeline veya Kara Delik yanına dönüşebilir!

### 2.3 İki Kaynak, Kazanç ve Yenilgi Modeli
1. İki Ayrı Kaynak:
   - Geminin Tek Göstergesi — `Gövde / Enerji (hull_energy)` (`0 – 12`, başlangıç `10`): Geminin hayatta kalma ve dayanıklılık göstergesidir. Saldırılar, İyon Mayını, Lazer Atışı, Radyasyon ve Kara Delik buradan düşer; Tamir İstasyonları ve Savunma kartları burayı yeniler.
   - Genel Kaynak — `Uzay Kredisi (credits)` (başlangıç `5`, üst sınır yok): Bölge sahiplenme, ele geçirme, geçiş vergileri, tahtaya engel kurma ve gemi modülü geliştirme (`Motor/Lazer/Kalkan/Sensör`) Uzay Kredisi ile ödenir.
2. Kazanma Yolları:
   - Puan Zaferi: İlk `30` Çekirdek Puanına (Takımlı modda ortak `50` Puana) ulaşan oyuncu/takım (Tur Eşitlemesiyle) kazanır.
   - Hayatta Kalma Zaferi (Eliminasyon): Diğer tüm rakip gemilerin `hull_energy` değeri `0`'a inip elenirse ayakta kalan son gemi/takım anında kazanır.
3. Yenilgi (Elenme) Kuralı:
   - Bir geminin `hull_energy` değeri `0`'a düştüğünde gemi imha olur (`eliminated = true`): sahip olduğu tüm bölgeler boşa düşer ve oyuncu elenir (Takımlı modda elenen oyuncu kalan arkadaşıyla mücadeleye devam edemez; Masa Kurucusu ayarında isterse "Elenme Kapalı: 1 tur Tamir Bekle + 4 Gövde ile Dış Kapı 0'da doğ" seçeneği açılabilir).

---

## 3. VERİ MODELİ (`PlayerState` & `TileState`)

### 3.1 Oyuncu / Gemi Durumu (`PlayerState`)
```json
{
  "id": "p1",
  "name": "Oyuncu 1",
  "team": "A",
  "is_bot": false,
  "bot_level": "medium",
  "layer": "OUTER",
  "pos": 0,
  "hull_energy": 10,
  "credits": 5,
  "core_points": 0,
  "eliminated": false,
  "hand": [],
  "upgrades": {
    "engine": 1,
    "laser": 1,
    "shield_gen": 1,
    "sensor": 1
  },
  "statuses": {
    "shield_active": false,
    "emp_turns": 0,
    "slow_turns": 0,
    "overdrive_turns": 0
  }
}
```
- `hull_energy`: Geminin hayatta kalma göstergesi (`0 – 12`, başlangıç `10`). `0` olunca gemi elenir.
- `credits`: Genel ekonomi kaynağı (başlangıç `5`). Bölge, engel ve modül geliştirme için harcanır.
- `core_points`: Kazanma puanı (hedef varsayılan: `30` Puan).

### 3.2 Kare Durumu (`TileState`)
```json
{
  "layer": "OUTER",
  "index": 4,
  "type": "SECTOR",
  "owner_id": null,
  "obstacle": null,
  "obstacle_turns": 0
}
```

---

## 4. GEMİ GELİŞTİRME SİSTEMİ (4 MODÜL — SV. 1 → 2 → 3)
Oyuncu kendi turunda yeterli `Uzay Kredisi` harcayarak (veya geliştirme kartı oynayarak) gemisinin 4 modülünden birini yükseltebilir (Sv.1 → Sv.2 maliyet: `4 Kredi`, Sv.2 → Sv.3 maliyet: `6 Kredi`):

| Modül | Seviye 1 (Başlangıç) | Seviye 2 (`4` Kredi) | Seviye 3 (`6` Kredi) |
|---|---|---|---|
| Motor (`engine`) | `1d6` zarla ilerler. | Her zar atışına `+1` kare ekler; Geçiş Kapısı ücretsizdir. | Zar atışına `+2` ekler ve turda 1 kez ileri/geri `±1` kare ince ayar yapabilir. |
| Silah / Lazer (`laser`) | Saldırı kartları normal etki eder. | Kendi katmanında ±3 karedeki rakibe `2 Kredi` ödeyerek Lazer Atışı (`-2 Gövde` hasarı) yapabilir. | Katmanlar Arası Lazer: Karşı katmandaki paralel hizadaki rakibe de Lazer atabilir! |
| Kalkan (`shield_gen`) | `shield_active` 1 saldırıyı tutar. | Her `3` turda bir otomatik `shield_active = true` olur; Kara Delik ±1 çekiminden korunur. | Kara Delik'e yakalanınca puan/gövde kaybetmez; başarılı blokta saldıran rakibin `1` Kredisini çalar. |
| Sensör (`sensor`) | Standart kart çekimi. | Kötü Kozmik Kart açtığında turda 1 kez `2 Kredi` ödeyip kartı iptal/yenile yapabilir. | Her tur başı el limiti `6` yerine `7` olur ve haritada `4` kare ilerideki engeli önceden uyarır. |

### 4.1 Sınırsız Aşırı Yükleme (`Sv. 4+`) ve Ağır/Hafif Gemi Dengesi
`Sv. 3`'ten sonra `Motor`, `Kalkan` ve `Sensör` modülleri sınırsız şekilde yükseltilebilir (`Silah / Lazer` modülü en fazla `Sv. 3` olabilir, sınırsız gelişmez):
- Artan Yükseltme Maliyeti: `Sv. 3 -> 4: 8 Kredi`, `Sv. 4 -> 5: 10 Kredi`, `Sv. 5 -> 6: 12 Kredi` (her kademede `+2 Kredi` artar).
- Sv. 4+ Kademeli Getiriler:
  - `Motor Sv. 4+`: Her `2` seviyede bir (`Sv. 4, 6, 8...`) zar atışına `+1` kare eklenir.
  - `Silah / Lazer`: Maksimum `Sv. 3` ile sınırlıdır (sınırsız geliştirilemez).
  - `Kalkan Sv. 4+`: Maksimum `hull_energy` kapasitesi (`12`) her seviyede `+1` artar (`13, 14, 15...`) ve yükseltme anında `+1 Gövde` doldurur.
  - `Sensör Sv. 4+`: Tur başında `+1` ekstra Kredi bulma şansı her seviyede `%15` artar (max `%75`).
- Ağır Gemi Dezavantajı: `2` adet `Sv. 4+` modülü olan dev gemiler Geçiş Kapısı'nda `1` Kredi ekstra öder ve Gezen Kara Delik onları `±2` kareden çekmeye başlar.
- Hafif Gemi Çevikliği (Geliştiremeyenlere Avantaj): Hiç `Sv. 3+` modülü olmayan küçük gemiler İyon Mayını'ndan %50 şansla hasarsız sıyrılır.

---

## 5. TAHTA KARELERİ, BÖLGE SAHİPLİĞİ VE ENGELLEMELER

### 5.1 Kare Tipleri ve 40 Benzersiz Harita Karesi
- Genel Kurallar:
  - `GATE` (Geçiş Kapısı): Katman değiştirme izni + burada duran gemiye `+2 Kredi`.
  - `SECTOR` (Sahiplenilebilir Sektör): Boşsa `3 Kredi` (İç Kat'ta `4 Kredi`) ile sahiplen (`+2 Puan`, her tur `+1 Kredi`; İç Kat'ta `+2 Kredi` + `+1 Puan`). Rakibe aitse `2` (İç Kat `3`) Kredi vergi öde veya `5` Krediyle ele geçir. Ek olarak her sektörün kendine özgü Özel Sektör Etkisi vardır!
  - `COSMIC` (Kozmik Sinyal): Rastgele 1 İyi/Kötü Kozmik Olay Kartı açar ve `+1` rastgele El Kartı kazandırır.
  - `STATION` (Tamir & Reaktör İstasyonu): `+3 Gövde` yeniler, `EMP / Yavaşlama` temizler ve eli `2` karttan azsa `+1` El Kartı verir.
  - `WORMHOLE` (Solucan Deliği): İç Kat'taki diğer Solucan Deliği karesine ışınlar + `+2 Puan`.
  - `CORE` (Çekirdek Madeni): Doğrudan `+4 Çekirdek Puanı` verir.

#### Dış Katman Haritası (`OUTER` — 24 Benzersiz Kare: `0..23`)
| Kare | Adı | Tip | Özel Mekanik / Etki |
|---|---|---|---|
| `0` | Kuzey İyon Kapısı | `GATE` | İç Kat `0`'a geçiş kapısı (`+2 Kredi`). |
| `1` | Güneş Paneli Çiftliği | `SECTOR` | Sahibi buradayken veya tur başında ekstra `+1 Kredi` (toplam `+2`) alır. |
| `2` | Rastgele Sinyal Noktası | `COSMIC` | Kozmik Olay Kartı açar. |
| `3` | Buzul Asteroiti | `SECTOR` | Rakip buraya basarsa verginin yanında `slow_turns = 1` yer (Kalkan korur). |
| `4` | Yörünge Tamir İskelesi | `STATION` | `+3 Gövde` + `EMP/Yavaşlama` temizlenir. |
| `5` | Hurda Pazarı | `SECTOR` | Sahibi buradayken `1` El Kartı çekebilir (turda 1 kez, `1` Kredi karşılığı). |
| `6` | Doğu İyon Kapısı | `GATE` | İç Kat `4`'e geçiş kapısı (`+2 Kredi`). |
| `7` | Kaçakçı Limanı | `SECTOR` | Burada veya komşularına Engel kurmak `1` Kredi daha ucuzdur (`2` Enerji). |
| `8` | Korsan Pususu | `ENCOUNTER` | Rastgele `1` Uzay Ünitesi çıkar ve Zar Savaşı (`1d6 + Lazer`) başlar! |
| `9` | Mıknatıs Kuşağı | `SECTOR` | Sahibi olmayan gemi buradan geçerken `1` Kredi çekilir (sahibine gider). |
| `10` | Kargo Aktarma Üssü | `SECTOR` | Buraya duran oyuncu elinden `1` kartı değiştirip yenisini çekebilir. |
| `11` | Kızıl Nebula | `COSMIC` | Basan gemi `-2 Gövde` radyasyon yer (Kalkan korur) + Kozmik Olay Kartı & `+1` El Kartı açar. |
| `12` | Güney İyon Kapısı | `GATE` | İç Kat `8`'e geçiş kapısı (`+2 Kredi`). |
| `13` | Zırh Atölyesi | `SECTOR` | Sahibi burada durursa ücretsiz `shield_active = true` kazanır! |
| `14` | Reaktör İstasyonu | `STATION` | `+3 Gövde` + `EMP/Yavaşlama` temizlenir. |
| `15` | Terkedilmiş Uydu | `SECTOR` | İlk sahiplenen oyuncu anında `+1` ekstra El Kartı çeker. |
| `16` | Derin Uzay | `EXPLORE` | "Keşif yapılıyor..." bildirimiyle Galaksi Keşif Kartı (`EXP_01..18`) çeker! |
| `17` | Gümrük Noktası | `SECTOR` | Rakip buraya durursa vergi + `1` rastgele kartı düşer (Kalkanlılar muaf). |
| `18` | Batı İyon Kapısı | `GATE` | İç Kat `12`'ye geçiş kapısı (`+2 Kredi`). |
| `19` | Otomatik Topçu Kulesi | `SECTOR` | Buraya basan oyuncu (sahibi olmasa bile) aynı katmandaki en yakın rakibe bedava `-2 Gövde` ateşleyebilir! |
| `20` | Uzay Canavarı Yuvası | `ENCOUNTER` | Rastgele `1` Uzay Ünitesi çıkar ve Zar Savaşı (`1d6 + Lazer`) başlar! |
| `21` | Gözlem İstasyonu | `STATION` | `+3 Gövde` + `EMP/Yavaşlama` siler + `Sensör` 1 tur `+1` seviye sayılır. |
| `22` | Kristal Madeni | `SECTOR` | Sahibi tur başında `+1 Kredi` yerine `+1 Çekirdek Puanı` alır! |
| `23` | Hız Tüneli | `SECTOR` | Buradan geçen veya duran sahibi sonraki zar atışına `+2` bonus alır! |

#### İç Katman Haritası (`INNER` — 16 Benzersiz Kare: `0..15`)
| Kare | Adı | Tip | Özel Mekanik / Etki |
|---|---|---|---|
| `0` | İç Kuzey Kapısı | `GATE` | Dış Kat `0`'a çıkış kapısı (`+2 Kredi`). |
| `1` | Radyasyon Bölgesi | `SECTOR` | Kalkanı olmayan her rakip burada `3` Kredi vergisi + anında `-1 Gövde` hasarı yer. |
| `2` | Alfa Solucan Deliği | `WORMHOLE` | İç Kat `10`'a ışınlar + `+2 Puan`. |
| `3` | Antik Teknoloji Üssü | `SECTOR` | İlk sahiplenen oyuncunun en düşük Gemi Modülü ücretsiz `+1` seviye yükselir! |
| `4` | İç Doğu Kapısı | `GATE` | Dış Kat `6`'ya çıkış kapısı (`+2 Kredi`). |
| `5` | Derin Uzay (İç Kapı) | `EXPLORE` | "Keşif yapılıyor..." bildirimiyle Galaksi Keşif Kartı (`EXP_01..18`) çeker! |
| `6` | Kara Çekim Kulesi | `SECTOR` | Sahibi bu kareden Kara Deliği `1` kare ileri/geri itebilir (turda 1 kez). |
| `7` | Nanobot Tamir Havuzu | `STATION` | İç Kat'taki tek tamir noktası: basan gemiye `+4 Gövde` yeniler ve `EMP/Yavaşlama` siler. |
| `8` | İç Güney Kapısı | `GATE` | Dış Kat `12`'ye çıkış kapısı (`+2 Kredi`). (Kara Delik başlangıç noktası) |
| `9` | Yüksek Çekirdek Üssü | `SECTOR` | Sahibine her tur başı `+3 Kredi` + `+1 Puan` üretir! |
| `10` | Beta Solucan Deliği | `WORMHOLE` | İç Kat `2`'ye ışınlar + `+2 Puan`. |
| `11` | Antik Muhafız Bölgesi | `ENCOUNTER` | İç Kat'tan güçlü `1` Uzay Ünitesi (`ENC_06..10` ağırlıklı) çıkar ve Zar Savaşı başlar! |
| `12` | İç Batı Kapısı | `GATE` | Dış Kat `18`'e çıkış kapısı (`+2 Kredi`). |
| `13` | Kuantum Sığınağı | `SECTOR` | Sahibi buradayken Gezen Kara Delik çekiminden etkilenmez! |
| `14` | Büyük Çekirdek Madeni | `CORE` | Basan gemiye doğrudan `+4 Çekirdek Puanı` verir. |
| `15` | Son Sınır Kalesi | `SECTOR` | Ele geçirilmesi `5` yerine `7` Kredi ister; sahibine tur başı `+2 Puan` verir! |

### 5.2 Tahtaya Kurulan Engellemeler (Kartlarla veya `3` Krediyle)
Oyuncu elindeki engel kartıyla (veya kendi sahip olduğu kareye `3 Kredi` harcayarak) tahtaya şu 4 Engelden birini yerleştirebilir:
1. İyon Mayını: Üzerinden geçen veya duran ilk rakibin gemisinde `2` Gövde yakar ve hareketi o karede durdurur (sonra mayın silinir).
2. Çekim Çapası: Bu kareye giren rakip sonraki tur `slow_turns = 1` (zar sonucu yarıya iner) alır.
3. Gümrük Kilidi: Bu kareye giren rakip `2 Kredi` ödemeden (veya `1` kart atmadan) ilerleyemez.
4. Sinyal Bozucu: Bu karenin `±2` kare çevresindeki rakiplerin `Sensör` ve `Kalkan` modülleri `1` tur devre dışı kalır.

---

## 6. KOZMİK KART HAVUZU (36 İYİ / KÖTÜ / TAKTİKSEL KART)

Kartlar 2 şekilde gelir:
- El Kartları (`HAND` — 24 Kart): Oyuncunun elinde tuttuğu, kendi turunda istediği an oynadığı taktik, saldırı, savunma, engel ve geliştirme kartları.
- Rastgele Kozmik Olay Kartları (`COSMIC` — 12 Kart): `COSMIC` karelerine basınca anında açılan iyi/kötü dengeli sürpriz kartlar.

### 6.1 El Kartları (`HAND` — 26 Benzersiz Kart)
- Saldırı & Engel (12 Kart):
  1. `SPC_ATK_01` İyon Mayını Kur: Bulunduğun veya `±3` kare uzağındaki boş/kendi karene İyon Mayını koy.
  2. `SPC_ATK_02` EMP Darbesi: Hedef rakibin gemisi `1` tur kilitlenir (`emp_turns = 1`, zar atamaz; el kartı oynayabilir).
  3. `SPC_ATK_03` Çekim Çapası Kur: Seçtiğin bir kareye `2` turluk Çekim Çapası koy.
  4. `SPC_ATK_04` Kara Delik Çekimi: Kara Deliği anında `2` kare ileri veya `1` kare geri hareket ettir!
  5. `SPC_ATK_05` Enerji Sifonu: Aynı katmandaki `±4` kare içindeki rakibinden `3` Kredi çal.
  6. `SPC_ATK_06` Bölge Sabotajı: Hedef rakibin sahip olduğu `1` bölgenin üretimini `2` tur durdur.
  7. `SPC_ATK_07` Katman Fırlatması: İç Kat'taki bir rakibi Dış Kat'taki en yakın Geçiş Kapısına fırlat!
  8. `SPC_ATK_08` Sinyal Bozucu At: Seçilen kareye Sinyal Bozucu engeli kur.
  9. `SPC_ATK_09` Korsan Baskını: En çok Kredisi olan rakipten `2` Kredi ve `1` rastgele kart düşür.
  10. `SPC_ATK_10` Yörünge İtmesi: Hedef rakibi bulunduğu yönde `3` kare geri it.
  11. `SPC_ATK_11` Sistem Aşırı Yüklemesi: Hedef rakibin toplam modül seviyesi seninkinden kaç fazlaysa o kadar `Gövde` hasarı vurur (min `1`, Kalkan kırar; modül farkı kadar vurur).
  12. `SPC_ATK_12` Teknoloji Hırsızı: Senden yüksek seviyeli bir modülü olan rakibin o modülünü `1` seviye düşürüp kendi aynı modülünü `1` seviye yükseltirsin (`Sv. 1`'in altına düşmez).
- Savunma, Geliştirme & Ekonomi (8 Kart):
  11. `SPC_DEF_01` Acil Kalkan: `shield_active = true` (gelen ilk saldırıyı veya mayını yok sayar).
  12. `SPC_DEF_02` Reaktör Şarjı: Anında `+4` Gövde yenile.
  13. `SPC_DEF_03` Ücretsiz Modül: Seçtiğin `1` gemi modülünü (`Sv.1 -> Sv.2` veya `Sv.2 -> Sv.3`) Kredi ödemeden yükselt!
  14. `SPC_DEF_04` Sinyal Temizleyici: Üzerindeki `EMP` ve `Yavaşlama` durumlarını sil + `2` Gövde.
  15. `SPC_DEF_05` Bölge Tapusu: Üzerinde durduğun boş `SECTOR` karesini ücretsiz sahiplen (+2 Puan).
  16. `SPC_DEF_06` Zırhlı Gövde: `2` tur boyunca bölge vergisi ve mayın hasarı ödemezsin.
  17. `SPC_DEF_07` Takım Aktarımı: (Takımlı Mod) Arkadaşına `3` Kredi veya `1` Kalkan gönder (1v1: kendine `+2` Puan).
  18. `SPC_DEF_08` Acil Işınlanma: Hangi karede olursan ol en yakın Tamir İstasyonuna ışınlan.
- Hareket & Strateji (6 Kart):
  19. `SPC_MOV_01` Hiper Sıçrama: Zar atmadan doğrudan `+5` kare ilerle.
  20. `SPC_MOV_02` Katman Geçişi: Kapıda olmasan bile anında `OUTER <-> INNER` katman değiştir (paralel kareye geç).
  21. `SPC_MOV_03` Yörüngeyi Çevir: İç Katman'ı anında saat yönünde `2` kare döndür!
  22. `SPC_MOV_04` Çift Zar: Bu tur hareketinde `2d6` atıp büyük olanı seç.
  23. `SPC_MOV_05` Çekirdek Hasadı: Sahip olduğun her bölge başına `+1` Çekirdek Puanı kazan!
  24. `SPC_MOV_06` Ters İtiş: Bu tur zar sonucu kadar geriye gitmeyi seçebilirsin (engel/kara delikten kaçmak için).

### 6.2 Rastgele Kozmik Olay Kartları (`COSMIC` — 12 Dengeli İyi/Kötü Kart)
1. Antik Uzay Enkazı (İyi): `+3` Kredi ve `+2` Çekirdek Puanı!
2. Güneş Patlaması (Kötü): Tüm gemiler `1` Gövde kaybeder; Dış Kat'takiler `1` tur kalkan kaybeder.
3. Kaçak Kargo (İyi): Desteden `2` adet El Kartı çek.
4. Uzay Korsanları (Kötü): `3` Kredi öde veya rastgele `1` el kartını kaybet.
5. Kuantum Hızlanması (İyi): Hemen ekstra `1` kez zar atıp ilerle.
6. Mikro Meteor Yağmuru (Kötü): Kalkanın yoksa `slow_turns = 1` alırsın; varsa kalkan kırılır.
7. Kayıp Uydu (İyi): Haritadaki boş bir sektörü uzaktan ücretsiz sahiplen!
8. Yörünge Sapması (Nötr/Risk): `1d6` at → `4-6`: `+3` Puan; `1-3`: İç Katman'a rastgele bir kareye çekilirsin.
9. Enerji Fırtınası (İyi/Kötü): En az Kredisi olan `+4` Kredi alır, en çok Kredisi olan `2` Kredi kaybeder.
10. Solucan Çatlağı (Nötr): Bulunduğun yerden `4` kare ileri veya `4` kare geri sıçra (sen seçersin).
11. Teknoloji Kapsülü (İyi): En düşük seviyedeki modülün ücretsiz `+1` seviye yükselir!
12. Kara Delik Yankısı (Kötü): Gezen Kara Delik anında `2` kare ilerler!

---

## 7. TUR AKIŞI VE OYUN MODLARI
- Modlar: `1v1` (Oyuncu vs Bot/Oyuncu), `2–6 Kişi FFA`, `2v2 / 3v3 Takımlı` (Takımlı modda hedef `50` Ortak Çekirdek Puanı). Maç başında her oyuncu `3` rastgele El Kartı ile başlar.
- Bir Oyuncunun Sırası (4 Adım):
  1. Gelir & Durum: Sahip olduğun bölgelerden `Kredi / Puan` toplanır ve aktif Dronelar çalışır.
  2. Hazırlık (İsteğe Bağlı): Elinden kart oyna (max `2` kart), yeterli Kredin varsa Gemi Modülü Geliştir veya Sv.2+ ise Lazer Atışı yap.
  3. Hareket: `Zar At (1d6)` butonuna dokun → gemi ilerler (Geçiş Kapısı'na gelirse "İç/Dış Kat'a geçilsin mi?" sorulur).
  4. Kare Etkisi & Tur Sonu: Bastığın karenin etkisi uygulanır (`Bölge Satın Al / Vergi / Kozmik Kart / Engel / Kara Delik / Çarpışma`). El kartları her tur otomatik yenilenmez; yalnızca `COSMIC` karelerinden, `0` numaralı kapıdan tam tur geçişlerinden (`+1` kart) ve `Hurda Pazarı / Kargo Üssü / İstasyon` gibi belirli karelerden rastgele kazanılır. Tur herkesi dönünce Kara Delik `1` kare ilerler (ve her `3` turda İç Katman `2` kare döner).

### 7.1 Saldırı Zamanlaması ve Aynı Kare Çarpışması (İt Dalaşı)
Oyuncular birbirine iki şekilde saldırabilir:
1. Tur Başı Hazırlıkta (Kart / Lazer): Zar atmadan önce elindeki `Saldırı` kartlarını veya `Lazer Sv.2+` atışını kullanabilirsin.
2. Karelere Gelince Tetiklenen Saldırılar (Hareket Sonrası):
   - Aynı Kareye Düşme (İt Dalaşı): Hareketini bir rakibin bulunduğu karede bitirirsen otomatik çarpışma başlar. İki gemi de `1d6` atar (`Kalkan` aktifse gelen hasarı önler); kaybeden `-2 Gövde` yer ve `1` kare geri itilir, kazanan rakipten `1` Kredi alır! (Takımlı modda kendi arkadaşınla aynı kareye düşersen çarpışma olmaz, ikinize `+1 Gövde` tamir verilir.)
   - Silah / Tehlike Kareleri: `Otomatik Topçu Kulesi (Dış 19)`'ne basan oyuncu aynı katmandaki en yakın rakibe bedava `-2 Gövde` ateşler; `Kızıl Nebula (Dış 11)` ve `Radyasyon Bölgesi (İç 1)` kareleri ise doğrudan gemiye hasar verir.

---

## 8. BOT YAPAY ZEKÂ VE ANTİ-İSTİSMAR
- Bot Mantığı:
  - Kolay Bot: Zar atar, parası yettiğince rastgele boş sektör alır, 0–1 kart oynar.
  - Orta / Zor Bot: İç Kat'ta Kara Delik `1–2` kare arkasındaysa `Geçiş Kapısı`ndan Dış Kat'a kaçar veya `Katman Geçişi` oynar; `Kredi >= 4` olduğunda önce `Motor` ve `Kalkan` modüllerini Sv.2 yapar; liderin önündeki kareye `İyon Mayını` bırakır.
- Anti-İstismar:
  - Rakip Saldırısı EMP Sınırı: Rakip saldırılarından gelen `emp_turns` en fazla `1` tur olabilir (arka arkaya kilitlenemez). (İstisna: `Derin Uzay` keşif kartları olan `EXP_03` ve `EXP_18` özel olarak `2` tur kilit verebilir.)
  - Tek Turda Aynı Hedefe Hasar Sınırı (OTK Koruması): Tur başı Hazırlık aşamasında aynı rakibe doğrudan `Gövde` hasarı veren aksiyonlardan (`Tam Salvo`, `Lazer Atışı`, `Antimadde Torpidosu`) en fazla `1` tanesi aynı hedefe uygulanabilir.
  - Bir oyuncunun sahip olabileceği maksimum bölge sayısı `6` (böylece tek kişi tüm haritayı kilitleyemez; 7. bölgeyi alacaksa eskisini bırakır).
  - Online maçlarda tüm zar/kartlar sunucuda üretilir, `35 sn` tur sayacı vardır.

---

## 9. GÖRSEL TASARIM, SADE MOBİL EKRAN DÜZENİ VE ERİŞİLEBİLİRLİK (ZORUNLU)

### 9.1 Görsel Dil ve Renk Paleti (Minimalist Uzay — Yüksek Kontrast)
- Zemin ve Kartlar: Koyu uzay laciverti arka plan (`#0B1020`), koyu arduvaz panel/kart yüzeyleri (`#151D35`), keskin beyaz (`#F8FAFC`) ve açık gri (`#CBD5E1`) metinler (WCAG AAA yüksek kontrast).
- Katman ve Durum Renk Kodları:
  - Dış Katman: Soğuk camgöbeği/mavi vurgu (`#38BDF8`)
  - İç Katman: Sıcak altın/amber vurgu (`#F59E0B`)
  - Gezen Kara Delik: Mor/siyah halka ikonu (`#A855F7`)
  - Saldırı / Engel / Tehlike: Kırmızı (`#EF4444`)
  - Tamir / Kalkan / Ödül: Yeşil (`#22C55E`)
- Not: Hiçbir bilgi yalnızca renkle verilmez; her kare, kart ve durumun yanında açık metin etiketi ve sembol bulunur.

### 9.2 40 Karenin Ekranda Görünümü (Karmaşasız Odak Penceresi)
- Küçük telefon ekranında 40 kareyi birden çizip yazıları küçültmek yerine, ana ekranda yalnızca aktif geminin bulunduğu katmandaki `8` karelik çevre şeridi (geride `2` kare + bulunduğun kare + ileride `5` kare) büyük, okunaklı kutular halinde gösterilir.
- Her kare kutusunun içinde yalnızca şu 3 bilgi görünür: `[Kare No & Adı]`, `[Sahip Bayrağı / Tür İkonu]` ve üzerinde duran `[Gemi / Kara Delik / Engel Rozeti]`.
- İsteyen oyuncu üst bardaki `Harita Özeti` butonuna dokunarak 40 karenin tamamını (`Dış Kat` / `İç Kat` sekmeli liste veya sade iki halka görünümü olarak) tam ekranda açabilir.

### 9.3 4 Bloklu Ana Ekran Yerleşimi (Sadece Dokunma — Sürükleme Yok)
1. Üst Bar (%16): `Dış Kat 12. Kare | Gövde: 10/12 | Kredi: 5 | Puan: 14/30 | Kara Delik: İç 9` + `Harita` ve `Günlük` butonları.
2. Gemi & Drone Paneli (%22): Gemi sınıfı adı + `4` Modül rozeti (`Motor Sv.2 | Lazer Sv.1 | Kalkan Sv.2 | Sensör Sv.1`) — modüle dokununca yükseltme/lazer açılır + `Süper Yetenek` butonu (`Hazır` veya `3 Tur`) + aktif Drone rozetleri.
3. Harita Şeridi & Orta Aksiyon (%28): `8` karelik canlı şerit + hemen altında tek büyük `Zar At (1d6)` butonu (Geçiş Kapısı / Sektör Satın Alma geldiğinde net `Evet / Hayır` butonları belirir).
4. Alt Liste — Elindeki Kartlar (%34): Düz, büyük dikey kart listesi (yelpaze yok). Karta tek dokunuşta açıklama ve `Kartı Oyna` butonu açılır.
- Tek Odaklı Olay Pencereleri (Modal): `Zar Savaşı (ENCOUNTER)`, `Derin Uzay Keşfi` veya `Galaktik İhale` tetiklendiğinde arka plan karartılır ve ekranda sadece o olayın net başlığı, açıklaması ve aksiyon butonları (`Savaş Zarı At`, `Teklif Ver`) görünür.

### 9.4 Görme Engelli Erişilebilirliği (TalkBack / VoiceOver & Kısayollar)
- Tamamen Tek Dokunuş: Sürükle-bırak veya karmaşık jest yoktur; tüm hamleler standart butonlarla yapılır ve odak sırası yukarıdan aşağıya (`1 -> 2 -> 3 -> 4`) akar.
- Canlı Duyurular (`AccessibilityAnnouncement`): Kara Delik hareketi, İç Katman dönüşü, Döngü değişimi, İhale, Zar Savaşı ve Keşif sonuçları anında sesli duyurulur.
- 2 Parmak Kısayolları (+ `AccessibilityCustomAction`):
  - 2 Parmak Yukarı: Tüm gemilerin katman/kare/puanlarını + Kara Delik konumunu sesli okur.
  - 2 Parmak Aşağı: Kendi gemi modüllerini, gövde/kredi durumunu, dronelarını ve sahip olduğun bölgeleri okur.
  - 2 Parmak Sola: Son 3 hamleyi (Günlük) okur.
  - 2 Parmak Sağa: Bulunduğun karenin ve önündeki `4` karenin detayını (engel/sahip var mı) okur.
