# DEMİR TAHT: KUŞATMA — Hükümdarlar, Kartlar, Konsey Kararları ve Örnek Akış

> Bağlı Motor: `04_ortacag_kusatma_motor.md` (Tema: Düşük Fantezi Ortaçağ)
> İçerik: 12 Hükümdar & Komutan | 40 Kuşatma/Savunma/Diplomasi/Efsane Kartı | 14 Kraliyet Konseyi Kararı | 4 Turluk Örnek Senaryo

---

## 1. 12 HÜKÜMDAR & KOMUTAN KARAKTERİ
Oyuncular başlangıçta `1` Hükümdar seçer; haritada tek taş olarak hareket eder.

1. DEMİRHİSAR LORDU (`KRL_DEMIR`) — Sur & Savunma Ustası
   - Başlangıç: `200 Altın | 70 Taş | 44 Kale HP | 7 Piyade, 3 Okçu, 0 Süvari, 1 Kuşatma`
   - Pasif: Tüm Sur ve Kale inşaatları `%25` daha ucuz Altın/Taş ister; diktiği Surlar `+2 HP` fazla başlar.
   - Zayıflık: Kuşatma Makinesi (`siege`) üretimi `%25` daha pahalıdır.
   - Kraliyet Fermanı (3 Turda 1): Ana Kalesine anında `+5 castle_shield` ve ücretsiz `1` Ahşap Çit diker.
   - İmza Kartları: `Demirhisar Kalesi` (`45 Altın`: Tüm aktif Surlarına `+4 HP` ve `+4 castle_shield`), `Çelik Kapı Kapanı` (`35 Altın`: Rakibin önüne anında `1` Dikenli Sur dik).
2. SİYAH GÜL (`KLC_GOLGE`) — Casus & Sabotaj Ustası
   - Başlangıç: `240 Altın | 30 Taş | 36 Kale HP | 4 Piyade, 4 Okçu, 2 Süvari, 1 Kuşatma`
   - Pasif: Her `4` turda `1` kez rakip Sur'una çarpmadan altından Tünel ile geçebilir.
   - Zayıflık: Kırılgan kale — `castle_shield` tavanı `10` ile sınırlıdır.
   - Kraliyet Fermanı (3 Turda 1): Rakibin `1` Sur'una `4` sabotaj hasarı vurur veya `40 Altın` çalar.
   - İmza Kartları: `Siyah Gül Zehri` (`40 Altın`: Rakip ordusundan `3` Okçu/Süvari düşür + `20` Moral kır), `Karanlık Sabotaj` (`30 Altın`: Rakip binasını `1` seviye düşür veya `1` Suru anında yık).
3. KIZIL KOÇBAŞI (`KRL_KUSATMA`) — Yıkım & Ordu Ustası
   - Başlangıç: `220 Altın | 40 Taş | 40 Kale HP | 6 Piyade, 2 Okçu, 1 Süvari, 2 Kuşatma`
   - Pasif: Ordusundaki Kuşatma Makineleri (`siege`) Sur ve Kalelere `+1` ekstra hasar vurur.
   - Zayıflık: Savunmayı ihmal — Sur dikme maliyeti `%30` daha pahalıdır.
   - Kraliyet Fermanı (3 Turda 1): Ücretsiz `1` Kuşatma Makinesi kazanır ve önündeki `6` kare içindeki bir Sur'a anında `5` hasar atar.
   - İmza Kartları: `Kızıl Yıkım` (`60 Altın`: Önündeki tüm Surları yık + rakip Kaleye `5` hasar), `Demir Zincirli Koçbaşı` (`35 Altın`: `+1 Kuşatma` + bu tur Kuşatma atışları Kalkanı yok sayar).
4. HAZİNE DÜŞESİ (`KLC_ALTIN`) — Ekonomi & Diplomasi Ustası
   - Başlangıç: `360 Altın | 30 Taş | 38 Kale HP | 4 Piyade, 3 Okçu, 1 Süvari, 0 Kuşatma`
   - Pasif: Başkentten (`Kare 0`) ve Sahipsiz Kalelerden `%30` fazla Altın toplar; Barış Paktı ticaret geliri iki katıdır.
   - Zayıflık: Küçük ordu — toplam asker tavanı `25` yerine `20`dir.
   - Kraliyet Fermanı (3 Turda 1): `+90 Altın` ve `+20 Taş` üretir, Moral `+10` artar.
   - İmza Kartları: `Kraliyet Tahvili` (`0 Altın`: Mevcut Altınının `%25`i kadar ekstra Altın kazan, max `100`), `Paralı Tümen` (`65 Altın`: Anında `+5 Piyade` ve `+2 Süvari` kirala).
5. IŞIK AZİZESİ (`KLC_INANC`) — Kale Tamiri & Moral Ustası
   - Başlangıç: `250 Altın | 40 Taş | 42 Kale HP | 6 Piyade, 4 Okçu, 1 Süvari, 0 Kuşatma`
   - Pasif: Konsey kararlarından gelen tüm Moral kayıpları yarıya düşer; her tur başı Ana Kalesi `+1 HP` yeniler (`max_castle_hp` sınırına kadar).
   - Zayıflık: Barışçıl doktrin — Antlaşma Bozucu cezası `2` kat Moral kırar ve en fazla `2` Kuşatma Makinesi tutabilir.
   - Kraliyet Fermanı (3 Turda 1): Ana Kalesini `+6 HP` tamir eder ve Moral `+15` kazanır.
   - İmza Kartları: `Kutsal Sığınak` (`40 Altın`: `+7 Kale HP` tamiri + `+20 Moral`), `Arındıran Işık` (`30 Altın`: Üzerindeki tüm kötü etkileri ve Zindan cezasını sil + `+5 castle_shield`).
6. BORA ŞÖVALYESİ (`DUK_FIRTINA`) — Hız & Hareket Ustası
   - Başlangıç: `240 Altın | 35 Taş | 38 Kale HP | 5 Piyade, 2 Okçu, 3 Süvari, 1 Kuşatma`
   - Pasif: Zar atışından sonra isterse `1` adım ileri veya `1` adım geri kayabilir (`Kare` hedeflemesi için).
   - Zayıflık: Sabırsız hücum — Sur tamiri yapamaz ve Ana Kale Kalkanı (`castle_shield`) en fazla `8` olabilir.
   - Kraliyet Fermanı (3 Turda 1): Bu tur `2` kez zar atar ve hangisini isterse onu seçer.
   - İmza Kartları: `Yıldırım Akını` (`40 Altın`: Zarına `+3` adım ekle + geçtiğin ilk rakipten `35 Altın` yağmala), `Bora Mızrağı` (`35 Altın`: Meydan çarpışmasında Süvarilerin `2` kat güçlü sayılır).
7. KIZIL SİMYACI (`SMY_KIZIL`) — Dönüşüm & Ateş Yağı Ustası
   - Başlangıç: `230 Altın | 60 Taş | 38 Kale HP | 5 Piyade, 3 Okçu, 1 Süvari, 1 Kuşatma`
   - Pasif: Simyacı Kulesini (`Kare 19`) ücretsiz kullanır; Surları Yanan Sura yükseltme maliyeti yarıya iner.
   - Zayıflık: Kararsız deney — her Ferman kullanımında `%15` ihtimalle kendi Kalesi `1` hasar alır.
   - Kraliyet Fermanı (3 Turda 1): `25 Taş`ı `60 Altın`a veya `40 Altın`ı `+5 castle_shield`a dönüştürür.
   - İmza Kartları: `Kızıl İksir` (`35 Altın`: `25 Taş`ı `+75 Altın` ve `+4 castle_shield`a çevir), `Patlayıcı Şişe` (`45 Altın`: Seçilen Suru yok et ve yanındaki rakip ordusundan `3` asker düşür).
8. EJDERHA BEYİ (`EJDR_BEY`) — Hava Saldırısı & Gerçek Hasar Ustası
   - Başlangıç: `260 Altın | 30 Taş | 40 Kale HP | 5 Piyade, 3 Okçu, 2 Süvari, 0 Kuşatma`
   - Pasif: Her `4` turda `1` kez Surların üzerinden uçarak geçer (çarpmaz); Ejderha Geçidini (`Kare 9`) yarı bedele kullanır.
   - Zayıflık: `castle_shield` tavanı `10` ile sınırlıdır ve `siege` birimi satın alamaz (sadece kart/olayla alabilir).
   - Kraliyet Fermanı (3 Turda 1): Seçilen rakip Ana Kalesine Kalkanı delen `4` gerçek hasar vurur.
   - İmza Kartları: `Ejderha Pulu` (`40 Altın`: `+6 castle_shield` + bu tur rakip saldırılarından yarı hasar al), `Gökyüzü Ateşi` (`65 Altın`: Haritanın neresinde olursan ol rakip Kaleye `6` gerçek hasar vur).
9. DEMİR GARDİYAN (`GRD_ZINDAN`) — Hapsetme & Vergi Ustası
   - Başlangıç: `260 Altın | 50 Taş | 42 Kale HP | 7 Piyade, 3 Okçu, 0 Süvari, 1 Kuşatma`
   - Pasif: Rakiplerin Zindan (`Kare 10`) fidye bedeli `%50` artar (`90 Altın`); kendi karelerindeki geçiş haracı `+15 Altın` fazladır.
   - Zayıflık: Ağır zırh — zar atışından `6` gelirse `5` adım gider.
   - Kraliyet Fermanı (3 Turda 1): Önündeki `6` kare içinde duran `1` rakibi doğrudan Zindana (`Kare 10`) gönderir.
   - İmza Kartları: `Demir Kelepçe` (`40 Altın`: Hedef rakibin sonraki zarını `1–2` ile sınırla), `Zindan Haracı` (`25 Altın`: Zindanda veya senin karende duran rakipten `60 Altın` al).
10. KARA YELKEN AMİRALI (`AMR_YELKEN`) — Korsanlık & Kestirme Ustası
    - Başlangıç: `270 Altın | 25 Taş | 38 Kale HP | 5 Piyade, 4 Okçu, 1 Süvari, 1 Kuşatma`
    - Pasif: Kuşatma Kapısını (`Kare 30`) ücretsiz kullanır; Doğu Limanı (`11–19`) karelerinde ordu gücü `+2` sayılır.
    - Zayıflık: Kara acemisi — Kuzey Dağları (`1–9`) bölgesinde asker alımı ve Sur inşaatı `%25` daha pahalıdır.
    - Kraliyet Fermanı (3 Turda 1): En yakın rakipten `35 Altın` ve `10 Taş` yağmalar.
    - İmza Kartları: `Korsan Bordası` (`45 Altın`: Rakibin Sahipsiz Kalesine uzaktan `6` garnizon hasarı vur), `Kara Yelken Yağması` (`30 Altın`: Rakipten `50 Altın` ve `1` rastgele kart çal).
11. KUZGUN VEZİR (`VZR_KUZGUN`) — Entrika & Kart Hırsızı
    - Başlangıç: `280 Altın | 30 Taş | 36 Kale HP | 4 Piyade, 4 Okçu, 1 Süvari, 1 Kuşatma | Başlangıç Morali: 55`
    - Pasif: Barış Paktını bozduğunda `oathbreaker_turns` (Antlaşma Bozucu) cezası yemez; sadece rakip `30 Altın` alır.
    - Zayıflık: Güvensiz saray — Başlangıç Morali `55`tir ve Arazi binası inşaat maliyeti `%20` daha pahalıdır.
    - Kraliyet Fermanı (3 Turda 1): Rakibin elinden rastgele `1` kartın kopyasını kendi eline alır.
    - İmza Kartları: `Sahte Ferman` (`35 Altın`: Rakibin aktif Ferman bekleme süresini `+2` tur uzat + `1` kart çek), `Kuzgun İhaneti` (`45 Altın`: Rakibin `1` Sahipsiz Kalesinin `1` turluk gelirini kendine aktar).
12. ULU MİMAR (`MMR_ULU`) — Şehirleşme & Büyük Yapı Ustası
    - Başlangıç: `210 Altın | 80 Taş | 44 Kale HP | 6 Piyade, 3 Okçu, 0 Süvari, 1 Kuşatma`
    - Pasif: Tüm Arazi binalarını (Atölye, Okçu Kulesi, Kuşatma Atölyesi) `%30` daha ucuza yükseltir; binaları `+3 HP` garnizon bonusu alır.
    - Zayıflık: Meydan savaşından kaçınır — aynı karede Meydan Çarpışmasına girdiğinde gücü `-2` sayılır.
    - Kraliyet Fermanı (3 Turda 1): Sahip olduğun `1` Arazi binasını ücretsiz `1` seviye yükseltir.
    - İmza Kartları: `Şaheser Burç` (`50 Altın`: Mevcut bir Arazi binanı anında `1` seviye yükselt + `+5 castle_shield`), `Kraliyet İstihkamı` (`35 Altın`: Haritadaki tüm kendi binalarına `+4 HP` garnizon ve `+30 Altın`).

---

## 2. KRALLIK KARTLARI (40 BENZERSİZ KART)
Her oyuncu başlangıçta `2` kartla başlar, kart karelerinden ve Konsey olaylarından yeni kart çeker (El limiti: `6`).

### 2.1 Sur & Savunma Kartları (10 Kart)
| # | Kart Adı | Maliyet | Etki |
|---|---|---|---|
| 1 | Hızlı Ahşap Çit | `20 Altın` | Bulunduğun karenin `2` arkasına veya önüne Ahşap Çit (`4 HP`) dik. |
| 2 | Sağlam Taş Sur | `40 Altın` | Önündeki `4` kare içine Taş Sur (`8 HP`) dik. |
| 3 | Kızgın Yağ Kazanı | `50 Altın` | Mevcut bir Sur'unu Dikenli/Kızgın Yağlı Sur'a yükselt. |
| 4 | Kale Burcu Takviyesi | `35 Altın` | Ana Kalene `+6 castle_shield` ekle. |
| 5 | Taş Ustaları | `25 Altın` | Ana Kaleni `+5 HP` tamir et ve `+15 Taş` kazan. |
| 6 | Gizli Hendek | `30 Altın` | Bir kareye tuzak kur: Rakip geçerse `30 Altın` ve `1` Piyade kaybeder. |
| 7 | Okçu Mazgalı | `35 Altın` | Mevcut `1` Sur'una okçu ekle; çarpan rakip `+2` ekstra Piyade kaybeder. |
| 8 | Demir Kapı | `20 Altın` | Bir Sur'unun canını full'le (`+4 HP` bonus). |
| 9 | Kraliyet Muhafızları | `45 Altın` | `+4 Piyade` ve `+2 Okçu` kazan. |
| 10 | Acil Tahkimat | `0 Altın` | Hemen `+4 castle_shield` kazan (`1` kez kullanılır). |

### 2.2 Kuşatma & Saldırı Kartları (12 Kart)
| # | Kart Adı | Maliyet | Etki |
|---|---|---|---|
| 11 | Ağır Koçbaşı | `35 Altın` | Önündeki `6` kare içindeki bir Sur'u anında yık! |
| 12 | Mancınık Atışı | `50 Altın` | Seçilen rakip Ana Kalesine `6` hasar vur (önce Kalkandan düşer). |
| 13 | Alevli Ok Yağmuru | `40 Altın` | Rakip ordusundan `3` Piyade/Okçu düşür ve `3` Kale hasarı vur. |
| 14 | Tünel Kazma | `30 Altın` | Bu tur zar atışında önündeki `1` Sur'a çarpmadan altından geç! |
| 15 | Kuşatma Merdiveni | `35 Altın` | Sur'u aş ve üzerine `+2 Piyade` ile Sahipsiz/Rakip Kaleye saldır. |
| 16 | Lağımcı Patlaması | `45 Altın` | Rakibin `1` Sur'unu yok et ve hemen yanındaki rakibe `2` asker hasarı ver. |
| 17 | Kraliyet Kuşatması | `75 Altın` | Tüm Kuşatma Makinelerinle rakip Kaleye anında `2x siege` hasar vur. |
| 18 | İkmal Kervanını Bas | `25 Altın` | Rakipten `45 Altın` ve `15 Taş` yağmala. |
| 19 | Sınır Baskını | `30 Altın` | Rakibin elindeki `1` rastgele kartı yak ve `2` Kale hasarı vur. |
| 20 | Zehirli Kuyu | `35 Altın` | Rakibin ordusunun Moralini `-20` düşür (`1` tur maaş alamaz). |
| 21 | Çift Zar Hücumu | `40 Altın` | Bu tur ekstra zar at ve ilk ulaştığın kaleye `+3` hasar bonusuyla vur. |
| 22 | Şövalye Hücumu | `55 Altın` | Ordun `8+` ise rakip Kalesine `7` hasar vur ve `1` Sahipsiz Kaleyi ücretsiz kuşat. |

### 2.3 Taktik, Ekonomi & Diplomasi Kartları (14 Kart)
| # | Kart Adı | Maliyet | Etki |
|---|---|---|---|
| 23 | Vergi Fermanı | `0 Altın` | Sahip olduğun her Kale başına `+35 Altın` topla. |
| 24 | Zorunlu Askerlik | `15 Altın` | `+4 Piyade` al ama Moral `-10` düşer. |
| 25 | Zafer Şöleni | `35 Altın` | Moral `+25` artar ve `+1` kart çekersin. |
| 26 | Kervan Koruması | `20 Altın` | `+60 Altın` kazan ve `1` tur yağmaya karşı korun. |
| 27 | Sahte Barış Elçisi | `50 Altın` | Rakip sana `1` tur boyunca saldıramaz; sen ona saldırırsan Antlaşma Bozucu sayılmazsın! |
| 28 | Müttefik Takviyesi (`2v2` / Tekli) | `25 Altın` | Takım arkadaşına `+50 Altın` ve `+2 Piyade` gönder (Teklide kendine `+3 Piyade`). |
| 29 | Casus Ağı | `25 Altın` | Rakibin elindeki tüm kartları gör ve `1` kartının maliyetini `2x` artır. |
| 30 | Zorla Satış | `40 Altın` | Rakibin bir Kalkan/Burç karesindeki kalkanı `1` tur devre dışı bırak. |
| 31 | Taş Ocağı Açılışı | `25 Altın` | `+40 Taş` kazan ve sonraki Sur inşaatın ücretsiz olur. |
| 32 | Fidye Mektubu | `10 Altın` | Zindandaki rakibin çıkış bedelini `2` katına çıkar (veya kendin Zindandan bedava çık). |
| 33 | İhanet Rüşveti | `55 Altın` | Rakip ordusundan `2` askeri kendi tarafına çek. |
| 34 | Stratejik Geri Çekilme | `15 Altın` | Zar yerine istediğin `1–3` kare geriye git (Kale/Pazar tutmak için). |
| 35 | Kraliyet Affı | `30 Altın` | Üzerindeki `oathbreaker_turns` (Antlaşma Bozucu) cezasını tamamen sil ve `+15 Moral`. |
| 36 | Yüce Taç Töreni | `80 Altın` | `+10 HP` Kale tamiri, `+20 Moral` ve `+2` yeni kart çek. |

### 2.4 Düşük Fantezi & Efsane Kartları (4 Kart)
| # | Kart Adı | Maliyet | Etki |
|---|---|---|---|
| 37 | Ejderha Nefesi | `70 Altın` | Rakibin `1` Surunu anında erit ve Ana Kalesine `5` gerçek hasar vur (Kalkanı deler). |
| 38 | Simyacı Ateşi | `45 Altın` | Mevcut bir Surunu Yanan Sura yükselt (çarpan rakip `+3` Kale hasarı yer). |
| 39 | Lanetli Sis | `35 Altın` | Rakibin bir sonraki zar atışını yarıya düşür (`min 1`). |
| 40 | Kule Gözcüsü | `25 Altın` | Önündeki `8` karedeki tüm gizli tuzakları açığa çıkarıp temizle ve `+1` kart çek. |

---

## 3. KRALİYET KONSEYİ KARAR OLAYLARI (12 İKİLEM)
Konsey karelerine düşüldüğünde ekrana büyük butonlu `2–3` seçenek gelir:

1. Kıtlık Baş Gösterdi:
   - A) Vergiyi affet: `-40 Altın`, `+20 Moral`.
   - B) Zorla topla: `+70 Altın`, `-25 Moral` (Moral `30` altına inerse `2` asker firar eder).
2. Gezgin Şövalyeler Kapıda:
   - A) Kirala: `-50 Altın`, `+4 Piyade` + `+1 Kuşatma Makinesi`.
   - B) Sınır suruna gönder: Ücretsiz `1` Taş Sur dik.
3. Rakip Elçi Ateşkes İstiyor:
   - A) Kabul et: `2` tur Barış Paktı + anında `+50 Altın`.
   - B) Reddet: `+15 Moral` ve `+1` Kuşatma kartı çek.
4. Maden Çöktü:
   - A) Kurtarma ekibi gönder: `-35 Altın`, `+10 Moral`, `+25 Taş`.
   - B) Madeni kapat: Kayıp yok ama sonraki tur taş geliri `0`.
5. Korsan Baskını (Liman):
   - A) Donanma ile savaş: `2` Piyade kaybedersin ama `+90 Altın` ganimet.
   - B) Haraç öde: `-45 Altın`, kayıpsız geç.
6. Kale İhaneti Söylentisi:
   - A) Soruşturma aç: `-30 Altın`, sonraki rakip sabotaj kartını engelle.
   - B) Görmezden gel: `+1` rastgele kart çek (`%50` ihtimalle `-3` Kale HP).
7. Kraliyet Turnuvası:
   - A) Düzenle: `-40 Altın`, `+25 Moral` ve `+2 Okçu`.
   - B) Katıl: `1` zar at (`4–6` gelirse `+100 Altın`, `1–3` gelirse `-20 Altın`).
8. Salgın Hastalık:
   - A) Şifahane kur: `-50 Altın`, ordunu koru.
   - B) Karantina: `1` tur hareket etme, ordu kaybı yok.
9. Eski Savaş Haritası Bulundu:
   - A) Kestirmeyi kullan: İleriye ücretsiz `+4` kare zıpla.
   - B) Bilgiyi sat: `+65 Altın`.
10. Demirci Ustası Teklifi:
    - A) Kuşatma üret: `-45 Altın`, `+2 Kuşatma Makinesi`.
    - B) Zırh döv: `+5 castle_shield`.
11. Asi Köylü Lideri:
    - A) Toprak ver: En yakın sahipsiz/boş kareden gelir `1` tur düşer, `+20 Moral`.
    - B) Bastır: `-1` Piyade, `+40 Altın` ve Moral `-10`.
12. Kraliyet Evliliği / İttifak:
    - A) Ticaret kutlaması: `+80 Altın`, `+10 Moral`.
    - B) Savaş ittifakı: `+3 Piyade` ve `+1` kart çek.
13. Dağlarda Ejderha Görüldü:
    - A) Ejderhaya haraç ver: `-60 Altın`, rakip Kalesine `4` gerçek hasar.
    - B) Avcı birliği gönder: `-2 Piyade`, `+90 Altın` ve `+15 Moral`.
14. Simyacı Kulesinden Teklif:
    - A) Ateş iksiri al: `-40 Altın`, `+1` ücretsiz Yanan Sur yükseltmesi.
    - B) Taş dönüştür: `-25 Taş`, `+65 Altın`.

---

## 4. ÖRNEK 4 TURLUK SENARYO (`1v1`: Demirhisar Lordu vs Siyah Gül)
- Başlangıç: Her iki taraf `Kare 0`'da, `40 HP` Ana Kale, `250 Altın`, `40 Taş`, `6 Piyade / 3 Okçu / 1 Kuşatma` ve `2` kart ile başlar.
- 1. Tur: Demirhisar Lordu `5` atıp `Kare 5 — Kuzey Hisarı`na (Sahipsiz Kale) düşer, `80 Altın` ödeyip fetheder ve pasifi sayesinde ucuza `Kare 7`'ye bir Taş Sur diker. Siyah Gül `6` atıp `Kare 6`'da durur (önünde `Kare 7` Taş Sur'u var!).
- 2. Tur: Demirhisar Lordu `4` atar (`Kare 9`), Konsey veya kaynak toplar. Siyah Gül `5` atar — normalde `Kare 11`'e gidecekti ama `Kare 7`'deki Taş Sur'a çarpıp `Kare 6`'da durur (`1` Piyadesi düşer)!
- 3. Tur: Siyah Gül pasif Tünel yeteneğini kullanır; zar atıp `Kare 7` Taş Sur'unun altından geçer ve `Kare 12`'ye iner, ardından elindeki Mancınık Atışı kartıyla Demirhisar Lordu'nun Kalesine `6` hasar vurur.
- 4. Tur: Demirhisar Lordu Kraliyet Fermanı ile Kalesine `+5 Kalkan` çeker ve Kervansaray'a doğru ilerlerken `2` turluk Barış Paktı teklif ederek Kuzey Hisarı'ndan gelen altını güvenle biriktirmeyi seçer.

---

## 5. GİZLİ KRALİYET GÖREVLERİ (12 GÖREV)
Maç başında `2` seçenekten `1`'i gizli seçilir; tamamlandığında anında ödül verir:

1. Demir Kapan: Rakipleri kendi Surlarına toplam `2` kez çarptır -> Ödül: `+80 Altın` ve ücretsiz `1` Taş Sur.
2. Kale Fatihi: `2` farklı Sahipsiz Kaleyi aynı anda elinde tut -> Ödül: `+1 Kuşatma Makinesi` ve `+15 Moral`.
3. Kalkan Ustası: `2` Kalkan/Burç karesini aynı anda kontrol et -> Ödül: `+8 castle_shield` ve `+40 Altın`.
4. Büyük Ordu: Toplam asker sayını `15+` yap -> Ödül: Rakip Ana Kalesine `5` hasar ve `+1` kart çek.
5. Tüccar Barışı: Antlaşma bozmadan `1` Barış Paktını sonuna kadar tamamla -> Ödül: `+110 Altın` ve `+20 Moral`.
6. Zindan Avcısı: Rakibi `1` kez Zindana (`Kare 10`) düşür veya Zindan fidyesi ödet -> Ödül: `+70 Altın` ve `+2 Piyade`.
7. Kuşatma Ustası: Tek maçta rakip Surlarından `2` tanesini yık -> Ödül: `+2 Kuşatma Makinesi` (tavanı aşmazsa).
8. Efsane Gezgini: `Ejderha Geçidi`, `Simyacı Kulesi` veya `Lanetli Bataklık`tan `2` farklısını ziyaret et -> Ödül: `+2` rastgele Efsane/Saldırı kartı.
9. Moral Lideri: Moralini `95+` seviyesine çıkar -> Ödül: `+6 HP` Kale tamiri ve `+50 Altın`.
10. Şehir Kurucusu: `2` farklı Arazi binasını Seviye `2+` yap -> Ödül: `+90 Altın` ve `+30 Taş`.
11. İhanet Bıçağı: Bir Barış Paktını boz veya rakip karesini devral -> Ödül: Rakibin `1` kartını çal ve `+45 Altın`.
12. Tam Tur Hükümdarı: Başkent (`Kare 0`)'ten `3` kez geç -> Ödül: `+100 Altın` ve `+3 Okçu`.

---

## 6. KARAKTERLERE ÖZEL 3-AŞAMALI ŞANSA BAĞLI OLAY ZİNCİRLERİ
Konsey, Hazine veya Efsane karelerinde `%40` şansla tetiklenir (`Aşama 1 -> Aşama 2 -> Aşama 3`):

1. DEMİRHİSAR LORDU (`KRL_DEMIR`) — Kayıp Ocak Zinciri:
   - Aşama 1: Eski demir madeni bulundu: Riskli kaz (`%65` `+40 Taş`, `%35` `-1 Piyade`) / Güvenli kaz (`+15 Taş`).
   - Aşama 2: Madenden dev taş blok çıktı: Sura taşı (`+4 Sur HP`) / Sat (`+60 Altın`).
   - Aşama 3 (Final): Demirhisar'ın Kadim Kapısı dövüldü — tüm aktif Surların `+4 HP` kazanır ve Ana Kalene `+6 castle_shield`.
2. SİYAH GÜL (`KLC_GOLGE`) — Saray Casusluğu Zinciri:
   - Aşama 1: Rakip ulak yakalandı: Rüşvet ver (`-25 Altın`, kart gör) / Sorgula (`%50` `+40 Altın`, `%50` kaçar).
   - Aşama 2: Gizli geçit haritası: Tünel aç (`1` ücretsiz Tünel hakkı) / Tuzak kur (rakip karesine Gizli Hendek).
   - Aşama 3 (Final): Gölge Ağı tamamlandı — rakip Ana Kalesine Kalkan delen `5` sabotaj hasarı + `2` kart çek.
3. KIZIL KOÇBAŞI (`KRL_KUSATMA`) — Büyük Dökümhane Zinciri:
   - Aşama 1: Gezgin mühendis geldi: Yatırım yap (`-40 Altın`, `+1 Kuşatma`) / Geri çevir (`+10 Moral`).
   - Aşama 2: Barut karışımı deneyi: Test et (`%70` `+1` ücretsiz Mancınık Atışı, `%30` `-2 Kale HP`) / Vazgeç.
   - Aşama 3 (Final): Dev Koçbaşı hazır — rakibin `1` Surunu anında yık ve Kalesine `6` hasar vur!
4. HAZİNE DÜŞESİ (`KLC_ALTIN`) — Kraliyet Bankası Zinciri:
   - Aşama 1: Deniz ticareti fırsatı: Gemi gönder (`-50 Altın`, `%70` `+110 Altın` / `%30` batış) / Küçük kervan (`+25 Altın`).
   - Aşama 2: Vergi reformu: Tüccarı destekle (`+35 Altın`, `+10 Moral`) / Ek vergi (`+60 Altın`, `-10 Moral`).
   - Aşama 3 (Final): Altın Kasa doldu — `+120 Altın` ve sonraki `2` tur tüm alımlar `%25` indirimli!
5. IŞIK AZİZESİ (`KLC_INANC`) — Kutsal Emanet Zinciri:
   - Aşama 1: Yaralı hacılar geldi: Bakım yap (`-30 Altın`, `+20 Moral`) / Erzak paylaş (`+10 Moral`).
   - Aşama 2: Eski tapınak ışığı: Dua et (`%75` `+5 Kale HP`, `%25` etkisiz) / Şifacı eğit (`+2 Piyade`).
   - Aşama 3 (Final): Kutsal Kutsama — Ana Kalen `+8 HP` iyileşir, Moral `100` olur!
6. BORA ŞÖVALYESİ (`DUK_FIRTINA`) — Fırtına Atları Zinciri:
   - Aşama 1: Vahşi yılkı sürüsü: Yakalamaya çalış (`%65` `+2 Süvari`, `%35` `-20 Altın`) / İzle (`+10 Moral`).
   - Aşama 2: Rüzgarlı geçit yarışı: Hızlan (`+3` kare ileri zıpla) / Dinlen (`+15 Moral`).
   - Aşama 3 (Final): Bora Süvarisi unvanı — `+2 Süvari` ve sonraki `2` tur boyunca istediğin karede ekstra zar hakkı!
7. KIZIL SİMYACI (`SMY_KIZIL`) — Felsefe Taşı Zinciri:
   - Aşama 1: Kararsız iksir kaynıyor: Bekle (`%60` `+60 Altın`, `%40` `-20 Altın`) / Söndür (`+15 Taş`).
   - Aşama 2: Simya Loncası daveti: Ateş yağı formülü (`1` ücretsiz Yanan Sur) / Zırh formülü (`+5 castle_shield`).
   - Aşama 3 (Final): Kızıl Taş üretildi — `+80 Altın`, `+30 Taş` ve Ana Kalene `+6 HP` tamir!
8. EJDERHA BEYİ (`EJDR_BEY`) — Yavru Ejderha Zinciri:
   - Aşama 1: Kayıp ejderha yumurtası: Besle (`-45 Altın`, `+15 Moral`) / Sat (`+75 Altın`, zincir biter).
   - Aşama 2: Yavru ateş üflemeye başladı: Eğit (`%70` rakip Surunu yak, `%30` `-25 Altın`) / Koru (`+4 castle_shield`).
   - Aşama 3 (Final): Kanatlı Müttefik — rakip Ana Kalesine `7` gerçek hasar vur ve `2` tur boyunca Surlardan ücretsiz uç!
9. DEMİR GARDİYAN (`GRD_ZINDAN`) — Karanlık Zindan Zinciri:
   - Aşama 1: İsyan hazırlığı duyuldu: Baskın yap (`%70` `+50 Altın`, `%30` `-2 Piyade`) / Nöbet artır (`-20 Altın`).
   - Aşama 2: Yeni hücre kanadı: Genişlet (`-35 Altın`, Zindan fidyesi `+30 Altın` artar) / Kapat (`+20 Taş`).
   - Aşama 3 (Final): Demir Zincir — seçtiğin rakibi anında Zindana (`Kare 10`) at ve `50 Altın` haracını al!
10. KARA YELKEN AMİRALI (`AMR_YELKEN`) — Kayıp Donanma Zinciri:
    - Aşama 1: Sisli koyda batık gemi: Dalgıç yolla (`%65` `+80 Altın`, `%35` `-1 Piyade`) / Geç (`+15 Altın`).
    - Aşama 2: Korsan kaptan düellosu: Savaş (`2` Piyade riske at, kazanırsan `+2 Okçu + 40 Altın`) / Anlaş (`+1` kart).
    - Aşama 3 (Final): Büyük Armada — rakipten `65 Altın` yağmala ve ücretsiz `1` Kuşatma Kapısı ışınlanması kazan!
11. KUZGUN VEZİR (`VZR_KUZGUN`) — Gizli Konsey Zinciri:
    - Aşama 1: Sahte mühür bulundu: Kullan (`%70` ücretsiz `1` kart çal, `%30` `-15 Moral`) / Sakla (`+30 Altın`).
    - Aşama 2: İki rakip arası dedikodu: Kışkırt (`-25 Altın`, rakipler `2` tur barış yapamaz) / Bilgi sat (`+50 Altın`).
    - Aşama 3 (Final): Kuzgunun Gölgesi — rakibin elinden `2` kartın kopyasını al ve kasasından `50 Altın` çek!
12. ULU MİMAR (`MMR_ULU`) — Kadim Harikalar Zinciri:
    - Aşama 1: Antik mermer ocağı: İşlet (`-30 Altın`, `+45 Taş`) / Haritayı sat (`+55 Altın`).
    - Aşama 2: Kraliyet Köprüsü planı: İnşa et (`1` ücretsiz Taş Sur) / Tasarruf et (`+40 Altın`).
    - Aşama 3 (Final): Harika Tamamlandı — tüm Arazi binaların ekstra tur başı `+25 Altın` ve Ana Kalene `+7 castle_shield` verir!

---

## 7. MÜHÜRLÜ KADER SÜRPRİZ HAVUZU (15 BİLİNMEYEN ETKİ)
Oyuncu Mühürlü Kader karesine inene kadar hangi etkinin çıkacağı tamamen gizlidir:

### İyi Sürprizler (8 Adet)
1. Kadim Hazine Sandığı: Anında `+120 Altın` ve `+25 Taş` kazan.
2. Gizli Efsane Parşömeni: Eline ücretsiz `1` Efsane/Kuşatma kartı (`Ejderha Nefesi`, `Mancınık Atışı` veya `Kraliyet Kuşatması`) eklenir.
3. Kraliyet Muhafız Birliği: Ücretsiz `+3 Piyade` ve `+2 Okçu` orduna katılır.
4. Ücretsiz Kale Tahkimatı: Ana Kalen `+5 HP` tamir olur ve `+5 castle_shield` kazanır.
5. Gezgin Kuşatma Ustası: Ücretsiz `+1 Kuşatma Makinesi` (`siege`) ve `+15 Moral`.
6. İki Kat Hız Fermanı: Bir sonraki turunda `2` kez zar atıp ikisinin toplamı veya istediğin biri kadar ilerle.
7. Bedelsiz Taş Sur: Önündeki veya arkandaki `1` uygun kareye ücretsiz `1` Taş Sur (`8 HP`) dik.
8. Ganimet Yağması: En yüksek Altına sahip rakipten `55 Altın` alıp kendi hazinene ekle.

### Kötü / Riskli Sürprizler (4 Adet)
9. Sahte Sandık Pususu: Sandıktan tuzak çıkar — ordun `2` Piyade kaybeder (`infantry` yoksa `2` Kale hasarı).
10. Kraliyet Vergi Müfettişi: Hazine kontrolü — kasandan `50 Altın` kesilir (yetmezse tüm Altının sıfırlanır).
11. Zindan Muhafızı Baskını: Önündeki ilk adım engellenir, doğrudan `1` tur Zindana (`Kare 10`) gönderilirsin (fidye ödeyerek çıkılabilir).
12. Çürük Erzak: Ordunun Morali `-20` düşer ve `1` Okçu kaybedersin.

### Tüm Haritayı Etkileyen Kaotik Sürprizler (3 Adet)
13. Hafif Deprem: Haritadaki tüm oyuncuların diktiği bütün Surlar anında `3 HP` hasar alır (sıfırlananlar yıkılır).
14. Altın Bolluğu: Haritadaki tüm oyuncular `+40 Altın` alır; ancak `2` tur boyunca tüm bina/asker fiyatları `%25` zamlanır.
15. Zorunlu Ateşkes Borusu: Tüm oyuncular arasında otomatik `1` turluk geçici Barış Paktı ilan edilir (kimse saldıramaz, herkes `+20 Altın` alır).
