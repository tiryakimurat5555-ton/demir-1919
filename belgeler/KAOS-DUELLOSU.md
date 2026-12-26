# KAOS DÜELLOSU — 20 Karakterli 1v1 Anti-Counter Kart Savaşı (Ana Motor Şartnamesi)

> Hedef Platform: Mobil (Dokunmatik Ekran, Sade 4 Bloklu Arayüz, Sürükle-Bırak Yok)  
> Erişilebilirlik: %100 TalkBack (Android) & VoiceOver (iOS) Uyumlu  
> Tür: 1v1 Sıra Tabanlı Kart Düellosu (Oyuncu vs Bot veya Oyuncu vs Oyuncu)  
> Kadro: 5 Aile x 4 Karakter = 20 Benzersiz Karakter | Her Karakterde 20 Benzersiz Kart (Toplam 400 Kart)  

---

## 1. TEMEL FİKİR VE 5'Lİ COUNTER (ANTİ) ÇEMBERİ
Her oyuncu 20 karakterden birini seçer ve yalnızca o karaktere özel 20 kartlık benzersiz deste ile 1v1 düelloya çıkar. 20 karakter 5 ana aileye ayrılır:

1. HIZLI / SALDIRGAN (`03a_aile_hizli.md`): Erken turlarda Kombo/Kontrol ailelerini ezer; Zırh/Tank ailelerine takılır.
2. ZIRH / TANK (`03b_aile_zirh.md`): Yüksek zırhıyla Hızlı/Saldırgan aileleri durdurur; Zehir/Yıkıcı ailelerine erir.
3. ZEHİR / YIKICI (`03c_aile_zehir.md`): Zırhı yok sayıp doğrudan Can (`HP`) eritir; Şifacı/Temizleyici ailelerine yenilir.
4. ŞİFACI / TEMİZLEYİCİ (`03d_aile_sifaci.md`): Zehri/kötü durumları temizleyip hayatta kalır; Kombo/Kontrol ailelerinin tek-tur patlamasına dayanamaz.
5. KOMBO / KONTROL (`03e_aile_kombo.md`): Oyunu kilitleyip tek turda yüksek büyü hasarı vurur; Hızlı/Saldırgan ailelere yetişemeden düşer.

Not: Counter sadece kağıt üstünde kalmaz; her karakterin 20 kartlık destesinde doğrudan belirli stratejileri bozan 3 adet Anti/Counter kartı (ör. Kalkan Kıran, Zehir Söndüren, Susturan, Maliyet Artıran) bulunur.

---

## 2. VERİ MODELİ (`DuelPlayerState`)
```json
{
  "id": "p1",
  "is_bot": false,
  "bot_level": "medium",
  "hero_id": "HIZ_01",
  "hp": 30,
  "max_hp": 30,
  "armor": 0,
  "mana": 1,
  "max_mana": 1,
  "deck": [],
  "hand": [],
  "discard": [],
  "board_units": [],
  "traps": [],
  "statuses": {
    "poison": 0,
    "burn": 0,
    "bleed": 0,
    "stun_turns": 0,
    "silence_turns": 0,
    "mana_tax": 0,
    "thorns": 0,
    "dodge_charges": 0,
    "combo_count": 0
  },
  "fatigue": 0
}
```

---

## 3. TEMEL SAVAŞ KURALLARI

### 3.1 Başlangıç Kurulumu
- Her iki oyuncu `30 HP` (`max_hp = 30`), `0` Zırh ve kendi 20 kartlık destesi karıştırılmış şekilde başlar.
- İlk başlayan oyuncu (`P1`) rastgele seçilir; `P1` 3 kart, `P2` ise 4 kart + `1` adet tek kullanımlık `+1 Geçici Mana` (Denge Taşı) alır.

### 3.2 Kaynak (Mana) ve Tur Akışı
- Tur Başına Mana: Her turun başında oyuncunun `max_mana` değeri `1` artar (maksimum `8` Mana) ve `mana = max_mana - mana_tax` olarak dolar (`mana_tax` sıfırlanır).
- Bir Turun 4 Adımı:
  1. Tur Başı Etkileri: Aktif `board_units` (en fazla `2` Yoldaş/Totem yuvası) ve `poison / burn` etkileri çalışır.
  2. Kart Çekme: Desteden `1` kart çekilir. (Deste biterse yorgunluk başlar: her boş çekişte artan `1, 2, 3...` doğrudan HP hasarı yenir.)
  3. Kart Oynama & Kahraman Gücü: `mana` yettiği sürece elinden kart oynar; ayrıca her tur `1` kez `2 Mana` ödeyip karakterinin İmza Kahraman Gücünü kullanabilir!
  4. Tur Bitir: Sıra rakibe geçer (`combo_count = 0`, süre dolan durumlar azalır).

### 3.3 Hasar, Zırh ve Durum Kuralları
- Standart Hasar: Önce `armor` (Zırh)'tan düşer, kalanı `hp`'den düşer.
- Zırh Delici / Gerçek Hasar (`true_dmg`) ve Zehir (`poison`): `armor`'u tamamen yok sayıp doğrudan `hp` düşürür!
- Durum Efektleri:
  - `poison` (Zehir): Tur başında `poison` kadar doğrudan HP hasarı vurur (Zırhı deler, her tur `1` azalır).
  - `burn` (Yanma): Tur başında `burn` kadar normal hasar vurur (önce Zırh'tan düşer, her tur `1` azalır).
  - `bleed` (Kanama): Oyuncu her kart oynadığında `bleed` kadar HP kaybeder (tur sonunda sıfırlanır).
  - `stun_turns` (Sersemletme): Kahraman Gücü kullanılamaz ve ilk oynanan kart maliyeti `+2` artar (en fazla `1` tur olabilir, arka arkaya atılamaz).
  - `silence_turns` (Susturma): `board_units` pasifleri ve `combo` etkileri `1` tur çalışmaz.
  - `thorns` (Diken): Sana doğrudan saldırı hasarı vuran rakibe `thorns` kadar geri hasar döner.
  - `dodge_charges` (Kaçınma): Gelen bir sonraki tekil saldırı hasarını `0`'a indirir.
- Yardımcı Birim / Totem (`board_units`): Masada aynı anda en fazla `2` birim/totem durabilir. Her birimin `Can`ı vardır (`attack` veya `passive` üretir); rakip saldırılarıyla veya kartlarla yok edilebilir. `2` yuva doluyken yeni birim kartı oynanamaz (kart elde kalır ve sesli/görsel uyarı verir).
- Gizli Tuzak (`traps`): En fazla `2` aktif tuzak kurulabilir; rakip koşulu tetiklediğinde (ör. Saldırı kartı oynadığında) otomatik patlar. `2` tuzak yuvası doluyken yeni tuzak kartı oynanamaz.
- Tekil Saldırı Hedefleme: Rakibin sahasında birim yoksa tekil saldırı kartı doğrudan rakip karaktere vurur. Rakip sahasında birim varsa kart seçildiğinde tek dokunuşluk hedef menüsü (`Rakip Karakter` veya `Birim 1 / Birim 2`) açılır.
- Eşzamanlı `0 HP` (Beraberlik): Diken (`thorns`) veya tuzak geri tepmesiyle iki oyuncu da aynı anda `0 HP` olursa maç Berabere biter (`Bo3` Turnuva modunda puan verilmez, el tekrarlanır).

---

## 4. ANTI-İSTİSMAR VE DENGE KURALLARI
1. Stun Sınırı: `stun_turns` arka arkaya 2 tur atılamaz (sersemlemeden çıkan oyuncu 1 tur bağışıklık alır).
2. El Limiti: Maksimum `7` kart (fazlası yanar).
3. Zırh Tavanı: Birikimli Zırh en fazla `25` olabilir.
4. Savunma & Durum Tavanları: `dodge_charges` en fazla `2`, `thorns` en fazla `6`, `poison` ve `burn` en fazla `12` yük birikebilir.
5. Tur Süresi & AFK: Online maçta `35 sn` tur sayacı vardır; süre dolarsa otomatik Tur Bitir yapılır.

---

## 5. ODA KURALLARI VE MODLAR
- Hızlı Düello (1v1): Tek maç, her iki taraf 1 karakter seçer.
- Turnuva / Ban-Pick (1v1): İki oyuncu sırayla `3`'er karakter seçer, rakibin `1` karakterini yasaklar (`Ban`), kalanlarla `2` galibiyetlik (`Bo3`) seri oynar! (Counter stratejisi burada öne çıkar.)
- Masa Kurucusu Ayarları (`RoomConfig`): `start_hp` (`25 / 30 / 40`), `max_mana_cap` (`6 / 8 / 10`), `turn_timer_sec` (`35 / 60 / 0`), `ban_pick_mode` (`true/false`).

---

## 6. SADE MOBİL EKRAN DÜZENİ & GÖRME ENGELLİ ERİŞİLEBİLİRLİĞİ
- 4 Bloklu Tek Dokunuş Ekran (Sürükle-Bırak Yok):
  1. Üst Blok (Rakip): `Rakip Adı (Aile) | HP: 24/30 | Zırh: 4 | Durumlar | 2 Birim Yuvası | Tuzak Sayısı`.
  2. Orta Blok (Senin Durumun & Gücün): `HP | Zırh | Mana: 4/4 | Birim Yuvaların` + `Kahraman Gücü (2 Mana)` + `Turu Bitir` butonu.
  3. Alt Blok (Elindeki Kartlar): Dikey büyük kart listesi (`[Maliyet] [Tür] [Adı]: [Etki]`). Dokununca `Kartı Oyna` açılır.
- 2 Parmak Kısayolları (+ `AccessibilityCustomAction`):
  - 2 Parmak Yukarı: Rakibin HP, Zırh, Mana, Birim ve Durumlarını okur.
  - 2 Parmak Aşağı: Kendi HP, Zırh, Mana, Birim ve Tuzaklarını okur.
  - 2 Parmak Sola: Son 3 hamleyi (Günlük) okur.
  - 2 Parmak Sağa: İki karakterin Aile/Counter ilişkisini ve Kahraman Gücünü okur.
- Canlı Duyuru & Ayırt Edici Ses İpuçları (Audio Cues):
  - Rakip hamleleri, tuzak tetiklenmeleri, tur başı zehir/yanma ve birim ölümleri `AccessibilityAnnouncement` ile anında okunur.
  - Her hasar ve durum tipi için farklı kısa ses efektleri (Zırha vurma tok sesi, Gerçek hasar delme sesi, Zehir fısıltısı, Şifa çanı, Tuzak tetiklenme sesi) çalınır.
- Ekran Okuyucu Süre Desteği: Oda ayarlarında `screen_reader_bonus_sec: 15` seçeneği açıldığında tur sayacına otomatik `+15 sn` eklenir (veya Sınırsız seçilebilir).

---

## 7. KARAKTER AİLE DOSYALARI (20 KARAKTER x 20 KART = 400 KART)
- 1. Aile (Hızlı / Saldırgan): `03a_aile_hizli.md`
- 2. Aile (Zırh / Tank): `03b_aile_zirh.md`
- 3. Aile (Zehir / Yıkıcı): `03c_aile_zehir.md`
- 4. Aile (Şifacı / Temizleyici): `03d_aile_sifaci.md`
- 5. Aile (Kombo / Kontrol): `03e_aile_kombo.md`
# 1. AİLE: HIZLI / SALDIRGAN (4 KARAKTER x 20 KART = 80 KART)

> Aile Özelliği: Erken turlarda düşük maliyetli saldırılar ve kombolarla Kombo/Kontrol ailelerini ezerler; yüksek Zırh/Tank ailelerine karşı zorlanırlar.

---

## KARAKTER 1: GÖLGE SUİKASTÇISI (`HIZ_01` | Tür: Savaşçı)
- Kahraman Gücü (2 Mana): Rakibe `2` hasar vur; eğer bu tur başka kart oynadıysan `3` hasar vur.
- Güçlü Olduğu: Kombo/Kontrol (`3e`) | Zayıf Olduğu: Zırh/Tank (`3b`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Hızlı Çizik | 1 | Saldırı | `3` hasar vur. |
| 2 | Çift Hançer | 2 | Saldırı | `2` kez `2` hasar vur (her vuruş Diken/Kalkan'ı ayrı tetikler). |
| 3 | Gölge Adımı | 1 | Savunma | `dodge_charges += 1` + `1` kart çek. |
| 4 | Zayıf Nokta | 2 | Anti-Zırh | Rakibin Zırhı varsa `4` hasar vur ve Zırhını `3` azalt. |
| 5 | Kanlı Kesik | 2 | Saldırı | `3` hasar vur + rakibe `bleed = 1` uygula. |
| 6 | Sırtından Vur | 3 | Saldırı | `5` hasar vur; rakibin `hp <= 15` ise `7` hasar vur. |
| 7 | Bıçak Yağmuru | 3 | Saldırı | Rakibe `4` hasar + rakibin tüm `board_units` birimlerine `2` hasar. |
| 8 | Gölge Klonu | 2 | Birim | `2 HP`li Gölge Klonu indir (her tur başı rakibe `2` hasar vurur). |
| 9 | Sis Perdesi | 1 | Tuzak | Rakip Saldırı kartı oynadığında hasarı yarıya düşür + `2` geri vur. |
| 10 | Kombo Kıvılcımı | 0 | Taktik | Bu tur `combo_count += 1` ve `+1 Geçici Mana`. |
| 11 | Büyü Kesici | 2 | Anti-Kombo | Rakibe `3` hasar + sonraki tur `mana_tax = 1` uygula. |
| 12 | Adrenalin | 1 | Taktik | `+2` hasar bonusu bu tur + `1` kart çek. |
| 13 | Zehirli Uç | 2 | Saldırı | `2` hasar + `poison = 2`. |
| 14 | Seri Saldırı | 4 | Saldırı | Bu tur oynadığın her kart başına `2` hasar vur (min `4`, max `10`). |
| 15 | Kalkan Delici | 3 | Anti-Zırh | `3` gerçek hasar (`true_dmg`, Zırhı yok sayar). |
| 16 | Çevik Kaçış | 2 | Savunma | `dodge_charges += 1` + `2 HP` iyileş. |
| 17 | Hedef İşareti | 1 | Taktik | Rakip sonraki tur aldığı ilk hasardan `+3` fazla yer. |
| 18 | Suikastçı İzi | 3 | Birim | `3 HP`li Suikastçı Gözcüsü (her kart oynadığında `1` hasar vurur). |
| 19 | Ölümcül Darbe | 5 | Saldırı | `9` hasar vur; rakibin Kalkanı yoksa `11` vur. |
| 20 | Son Gölge | 4 | Saldırı | `6` hasar + `dodge_charges += 1`. |

---

## KARAKTER 2: ALEV ELEMENTALİ (`HIZ_02` | Tür: Element)
- Kahraman Gücü (2 Mana): Rakibe `1` hasar vur ve `burn = 2` uygula.
- Güçlü Olduğu: Şifacı/Kombo | Zayıf Olduğu: Temizleyici/Zırh

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Kıvılcım | 1 | Saldırı | `2` hasar + `burn = 1`. |
| 2 | Alev Dalgası | 2 | Saldırı | `3` hasar + `burn = 2`. |
| 3 | Kor Patlaması | 3 | Saldırı | Rakibin mevcut `burn` değeri kadar anında hasar vur (`+3`). |
| 4 | Ateş Ruhu | 2 | Birim | `3 HP`li Ateş Ruhu (tur başı rakibe `burn = 1`). |
| 5 | Yakıcı Öfke | 1 | Taktik | Kendi `2 HP`'ni feda et, `+2 Geçici Mana` al. |
| 6 | Kül Bariyeri | 2 | Savunma | `4` Zırh kazan; Zırhın kırılırsa rakibe `burn = 2`. |
| 7 | Cehennem Çemberi | 4 | Saldırı | `6` hasar + tüm rakip birimlere `3` hasar. |
| 8 | Şifa Yakıcı | 2 | Anti-Şifacı | Rakibe `3` hasar; rakip sonraki tur iyileşirse yarısı kadar yanar. |
| 9 | Alev Tuzağı | 2 | Tuzak | Rakip birim indirdiğinde o birime `3` hasar + `burn = 2`. |
| 10 | Hızlı Alev | 0 | Saldırı | `1` hasar + `burn = 1`. |
| 11 | Magma Mızrağı | 3 | Saldırı | `5` hasar; rakip zaten yanıyorsa `7` vur. |
| 12 | Kömürleştir | 3 | Anti-Zırh | Rakibin Zırhını `4` azalt ve `burn = 2` ekle. |
| 13 | Ateş Fırtınası | 5 | Saldırı | `8` hasar + `burn = 3`. |
| 14 | Sıcaklık Artışı | 2 | Taktik | `2` kart çek; `2 HP` hasar al. |
| 15 | Lav Totemi | 3 | Birim | `4 HP`li Lav Totemi (her tur rakibe `2` normal hasar). |
| 16 | Kıvılcım Yağmuru | 2 | Saldırı | Rastgele `3` kez `2` hasar vur (birimler veya kahraman). |
| 17 | Küllerden Doğ | 3 | Savunma | `4 HP` iyileş + `2` Zırh. |
| 18 | Yakıt Dök | 1 | Taktik | Rakibin `burn` değerini `2` artır. |
| 19 | Patlayıcı Çekirdek | 4 | Saldırı | `6` hasar; rakip birimi yok edersen `+2 Geçici Mana`. |
| 20 | Süpernova | 6 | Saldırı | `11` hasar + `burn = 2` (kendi `2 HP` yanar). |

---

## KARAKTER 3: KURT SAVAŞÇISI (`HIZ_03` | Tür: Savaşçı)
- Kahraman Gücü (2 Mana): `2 HP`li Kurt Yavrusu çağır (tur başı `2` hasar vurur; yuva doluysa mevcut birimlerinin tur başı hasarını `+1` artır).
- Güçlü Olduğu: Kombo/Kontrol | Zayıf Olduğu: Alan Hasarlı Tanklar

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Kurt Isırığı | 1 | Saldırı | `3` hasar vur. |
| 2 | Alfa Kurdu | 3 | Birim | `4 HP`li Alfa Kurt (tur başı `3` hasar vurur). |
| 3 | Sürü Saldırısı | 2 | Saldırı | Masadaki her birimin için rakibe `3` hasar vur (`+2` taban). |
| 4 | Vahşi Uluma | 1 | Taktik | Masadaki tüm dost birimlere `+2` geçici saldırı ve `+1 HP`. |
| 5 | Kürk Zırhı | 2 | Savunma | `4` Zırh + `1` kart çek. |
| 6 | Avcı Kapanı | 2 | Tuzak | Rakip `4+` Manalık kart oynarsa `3` hasar + `bleed = 2` yer. |
| 7 | Çifte Pençe | 2 | Saldırı | `4` hasar; masada birimin varsa `bleed = 1` ekle. |
| 8 | Hızlı İz Sürme | 1 | Taktik | Desteden `1` Birim kartı ara/çek. |
| 9 | Parçalayıcı Atılış | 3 | Saldırı | `5` hasar; rakibin birimini yok edersen `3` Zırh kazan. |
| 10 | Yaban Domuzu | 2 | Birim | `3 HP`li Domuz (tur başı `2` hasar + `1` Zırh verir). |
| 11 | Büyü Kokusu | 2 | Anti-Kombo | Rakip sonraki tur ilk büyüsüne `+2` fazla Mana öder. |
| 12 | Kan Kokusu | 1 | Saldırı | Rakibin `bleed`i varsa `4` hasar; yoksa `2` hasar. |
| 13 | Zırh Kemir | 3 | Anti-Zırh | Rakibin Zırhını yarıya indir + `3` hasar vur. |
| 14 | Sürü Desteği | 2 | Savunma | `3 HP` iyileş; masada birimin varsa `5 HP` iyileş. |
| 15 | Vahşi Pusuda | 3 | Saldırı | `5` hasar + `1` kart çek. |
| 16 | Kıyamet Kurdu | 5 | Birim | `6 HP`li Kıyamet Kurdu (tur başı `4` hasar vurur). |
| 17 | Kısasa Kısas | 2 | Savunma | Bu tur `thorns = 3` kazan + `2` Zırh. |
| 18 | Hızlı Takip | 0 | Taktik | `+1 Geçici Mana`. |
| 19 | Sürünün Gazabı | 4 | Saldırı | `7` hasar; masada `2` birimin varsa `9` hasar. |
| 20 | Son Av | 5 | Saldırı | `8` hasar + `bleed = 2`. |

---

## KARAKTER 4: FIRTINA ELEMENTALİ (`HIZ_04` | Tür: Element)
- Kahraman Gücü (2 Mana): Rakibe `2` hasar vur (rakibin Zırhı yoksa `3` hasar vur).
- Güçlü Olduğu: Şifacı/Kombo | Zayıf Olduğu: Yüksek Canlı Tank

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Rüzgar Oku | 1 | Saldırı | `3` hasar vur. |
| 2 | Seri Atış | 2 | Saldırı | `3` kez `1` hasar vur + `1` kart çek. |
| 3 | Yıldırım Oku | 3 | Saldırı | `5` hasar + hedef Susturulur (`silence_turns = 1`). |
| 4 | Rüzgar Kalkanı | 2 | Savunma | `dodge_charges += 1` + `2` Zırh. |
| 5 | Şahin Gözcüsü | 2 | Birim | `2 HP`li Şahin (tur başı `2` hasar vurur). |
| 6 | Delici Ok | 3 | Anti-Zırh | `4` gerçek hasar (`true_dmg`, Zırh yok sayar). |
| 7 | Yaylım Ateşi | 4 | Saldırı | Rakibe ve tüm birimlerine `4` hasar. |
| 8 | Fırtına Tuzağı | 2 | Tuzak | Rakip Kahraman Gücü kullanırsa `4` hasar yer. |
| 9 | Hızlı Sadak | 1 | Taktik | `2` kart çek, elinden `1` kart at. |
| 10 | Şok Oku | 2 | Anti-Kombo | `3` hasar + `stun_turns = 1`. |
| 11 | Çift Ok | 2 | Saldırı | `4` hasar. |
| 12 | Elektrik Totemi | 3 | Birim | `4 HP`li Totem (rakip kart oynadığında `1` hasar vurur). |
| 13 | Zehirli Ok | 2 | Saldırı | `2` hasar + `poison = 2`. |
| 14 | Geri Çekilme | 1 | Savunma | `3` Zırh + `1` kart çek. |
| 15 | Keskin Nişan | 4 | Saldırı | `7` hasar + `1` kart çek. |
| 16 | Fırtına Çağırma | 3 | Taktik | Bu tur oynadığın Saldırı kartları `+2` hasar vurur. |
| 17 | Kasırga | 3 | Kontrol | Rakibin `1` birimini eline geri gönder + `2` hasar. |
| 18 | Hedef Kilit | 1 | Taktik | Rakibin `dodge_charges` değerini sil + `2` hasar. |
| 19 | Gök Gürültüsü | 5 | Saldırı | `8` hasar + `mana_tax = 1`. |
| 20 | Son Ok | 6 | Saldırı | `10` hasar + `mana_tax = 1`. |
# 2. AİLE: ZIRH / TANK (4 KARAKTER x 20 KART = 80 KART)

> Aile Özelliği: Yüksek Zırh, Diken (`thorns`) ve birim koruma ile Hızlı/Saldırgan aileleri tüketirler; Zehir/Zırh Delici ailelerine karşı zayıftırlar.

---

## KARAKTER 5: DEMİR ŞÖVALYE (`ZIRH_01` | Tür: Savaşçı)
- Kahraman Gücü (2 Mana): `+4` Zırh kazan.
- Güçlü Olduğu: Hızlı/Saldırgan (`3a`) | Zayıf Olduğu: Zehir/Yıkıcı (`3c`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Çelik Kalkan | 1 | Savunma | `+4` Zırh. |
| 2 | Kalkan Vuruşu | 2 | Saldırı | Mevcut Zırhının yarısı (yukarı yuvarla) kadar hasar vur (`+2`). |
| 3 | Demir Duvar | 3 | Savunma | `+8` Zırh. |
| 4 | Kule Muhafızı | 3 | Birim | `6 HP`li Muhafız (tur başı `+2` Zırh verir). |
| 5 | Dikenli Zırh | 2 | Savunma | `thorns = 2` (bu tur + sonraki tur) ve `+3` Zırh. |
| 6 | Ağır Çekiç | 3 | Saldırı | `5` hasar + `stun_turns = 1`. |
| 7 | Hız Kesen | 2 | Anti-Hızlı | Rakibin sonraki tur oynayacağı ilk kart `+2` Mana pahalılaşır. |
| 8 | Kale Kapısı | 2 | Tuzak | Rakip Saldırı kartı oynadığında anında `+5` Zırh kazanırsın. |
| 9 | Zırh Tamiri | 1 | Savunma | `+3` Zırh + `1` kart çek. |
| 10 | Ezici Kalkan | 4 | Saldırı | Mevcut Zırhın kadar hasar vur (max `10` hasar). |
| 11 | Taş Golem | 4 | Birim | `7 HP`li Golem (tur başı `3` hasar vurur). |
| 12 | Savunma Duruşu | 2 | Savunma | `+4` Zırh + `2 HP` iyileş. |
| 13 | Zehir Filtresi | 2 | Anti-Zehir | Üzerindeki `poison` değerini `2` azalt + `+2` Zırh. |
| 14 | Şok Dalgası | 3 | Saldırı | Rakibe ve tüm birimlerine `3` hasar. |
| 15 | Çift Zırhlama | 3 | Taktik | Mevcut Zırhını `1.5` katına çıkar (max `+8` ekler). |
| 16 | Demir Zincir | 2 | Kontrol | Rakibin `1` birimini Sustur (`silence_turns = 1`) + `2` hasar. |
| 17 | Dayanıklı Gövde | 2 | Savunma | `4 HP` iyileş + `+2` Zırh. |
| 18 | Ağır Darbe | 5 | Saldırı | `8` hasar + `+4` Zırh. |
| 19 | Kırılmaz Kale | 5 | Savunma | `+12` Zırh. |
| 20 | Son Savunma | 6 | Saldırı | `7` hasar + `+7` Zırh. |

---

## KARAKTER 6: DİKENLİ SAVAŞÇI (`ZIRH_02` | Tür: Savaşçı)
- Kahraman Gücü (2 Mana): `+2` Zırh ve bu tur için `thorns = 2` kazan.
- Güçlü Olduğu: Hızlı/Saldırgan (`3a`) | Zayıf Olduğu: Büyü/Zehir (`3c`, `3e`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Diken Kabuğu | 1 | Savunma | `+3` Zırh + `thorns = 1`. |
| 2 | Diken Fırlat | 2 | Saldırı | `3` hasar + `thorns = 2`. |
| 3 | Demir Çalı | 3 | Birim | `5 HP`li Diken Çalısı (her tur `thorns += 1` ve `2` hasar). |
| 4 | Geri Tepme | 2 | Tuzak | Rakip sana hasar verdiğinde aynı anda `4` hasar geri yer. |
| 5 | Zırhlı Hücum | 3 | Saldırı | `4` hasar + `+4` Zırh. |
| 6 | Kanayan Diken | 2 | Saldırı | `2` hasar + `bleed = 2`. |
| 7 | Hızlı Kırıcı | 2 | Anti-Hızlı | Rakibin tüm birimlerine `2` hasar + `+2` Zırh. |
| 8 | Kök Salma | 3 | Savunma | `5 HP` iyileş + `+3` Zırh. |
| 9 | Çelik Gül | 1 | Taktik | `thorns` değerin kadar (min `2`) `1` hasar/zırh al + `1` kart çek. |
| 10 | Ağır Mızrak | 4 | Saldırı | `6` hasar; `thorns > 0` ise `8` vur. |
| 11 | Diken Duvarı | 4 | Savunma | `+7` Zırh + `thorns = 3`. |
| 12 | Toksin Temizliği | 2 | Anti-Zehir | `burn` ve `bleed`'i sil, `poison`'ı `2` azalt. |
| 13 | Zırhlı Yaban | 3 | Birim | `5 HP`li Zırhlı Muhafız (tur başı `+2` Zırh). |
| 14 | Karşı Darbe | 2 | Saldırı | Son tur aldığın hasarın yarısı kadar (max `6`) vur. |
| 15 | Ezici Zırh | 3 | Saldırı | `5` hasar. |
| 16 | Kalkan Yenile | 1 | Savunma | `+3` Zırh. |
| 17 | Diken Yağmuru | 5 | Saldırı | `7` hasar + tüm rakip birimlere `4` hasar. |
| 18 | Büyü Kalkanı | 2 | Anti-Kombo | Sonraki tur `dodge_charges += 1` + `+2` Zırh. |
| 19 | Şövalye Yemini | 4 | Savunma | `+6` Zırh + `1` kart çek. |
| 20 | Dikenli Kıyamet | 6 | Saldırı | `9` hasar + `thorns = 4` + `+5` Zırh. |

---

## KARAKTER 7: BUZ ELEMENTALİ (`ZIRH_03` | Tür: Element)
- Kahraman Gücü (2 Mana): `+2` Zırh ve rakibin bir sonraki kartına `mana_tax = 1`.
- Güçlü Olduğu: Hızlı/Kombo (`3a`, `3e`) | Zayıf Olduğu: Zehir/Şifacı

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Buz Zırhı | 1 | Savunma | `+4` Zırh. |
| 2 | Donduran Dokunuş | 2 | Saldırı | `2` hasar + `stun_turns = 1`. |
| 3 | Buzul Kalesi | 3 | Birim | `6 HP`li Buzul (tur başı `+3` Zırh). |
| 4 | Soğuk Zincir | 2 | Anti-Hızlı | Rakibe `mana_tax = 2` uygula (sonraki tur manası `2` eksik dolar). |
| 5 | Buz Mızrağı | 3 | Saldırı | `5` hasar; rakip sersemlemişse `8` vur. |
| 6 | Don Tuzağı | 2 | Tuzak | Rakip `2.` kartını oynadığında `4` hasar ve `mana_tax = 2` yer. |
| 7 | Buz Kalkanı | 2 | Savunma | `+5` Zırh + `1` kart çek. |
| 8 | Ayaz Patlaması | 4 | Saldırı | `5` hasar + tüm rakip birimlere `3` hasar + `silence_turns = 1`. |
| 9 | Derin Dondurucu | 3 | Kontrol | Rakibin `1` birimini yok et (Canı `<= 4` ise). |
| 10 | Kar Fırtınası | 4 | Savunma | `+6` Zırh + rakibe `3` hasar. |
| 11 | Soğuk Şifa | 2 | Savunma | `4 HP` iyileş + `+2` Zırh. |
| 12 | Buz Totemi | 2 | Birim | `4 HP`li Totem (tur başı rakibe `1` hasar + `+1` Zırh). |
| 13 | Zehir Dondur | 2 | Anti-Zehir | `poison` ve `burn` yarıya iner + `+2` Zırh. |
| 14 | Kristal Parçası | 1 | Saldırı | `3` hasar. |
| 15 | Kışın Hükmü | 5 | Saldırı | `7` hasar + `mana_tax = 2`. |
| 16 | Buzdan Duvar | 4 | Savunma | `+10` Zırh. |
| 17 | Çatlatan Soğuk | 3 | Saldırı | `4` gerçek hasar (`true_dmg`). |
| 18 | Donmuş Kalp | 1 | Taktik | `2` kart çek, `+2` Zırh. |
| 19 | Buzul Çarpışması | 5 | Saldırı | Zırhın kadar hasar vur (max `9`) + `stun_turns = 1`. |
| 20 | Ebedi Kış | 6 | Saldırı | `8` hasar + `+8` Zırh + `mana_tax = 2`. |

---

## KARAKTER 8: TİTAN (`ZIRH_04` | Tür: Robot)
- Kahraman Gücü (2 Mana): `4 HP`li Zırhlı Küçük Robot indir (tur başı `1` hasar + `+1` Zırh; yuva doluysa `+3` Zırh kazan).
- Güçlü Olduğu: Hızlı/Saldırgan (`3a`) | Zayıf Olduğu: Zehir/Büyü Delici

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Çelik Plaka | 1 | Savunma | `+4` Zırh. |
| 2 | Lazer Kaynağı | 2 | Savunma | `3 HP` iyileş + `+3` Zırh. |
| 3 | Savunma Tareti | 3 | Birim | `5 HP`li Taret (tur başı `2` hasar + `+1` Zırh). |
| 4 | Mıknatıs Kalkanı | 2 | Anti-Hızlı | `+5` Zırh + rakip saldırı hasarları sonraki tur `-1` azalır. |
| 5 | Hidrolik Yumruk | 3 | Saldırı | `6` hasar. |
| 6 | Elektro Şok | 2 | Saldırı | `3` hasar + `silence_turns = 1`. |
| 7 | Otomatik Tamir | 2 | Tuzak | Canın `15`'in altına inerse anında `+6` Zırh + `3 HP`. |
| 8 | Metal Fırtınası | 4 | Saldırı | Masadaki her birimin için `+4` Zırh + `4` hasar. |
| 9 | Aşırı Şarj | 2 | Taktik | `1` kart çek + tüm birimlerine `+2 HP`. |
| 10 | Kısa Devre | 3 | Anti-Kombo | Rakibin elinden rastgele `1` kart düşür + `2` hasar. |
| 11 | Ağır Top | 4 | Saldırı | `7` hasar. |
| 12 | Zırhlı Drone | 2 | Birim | `4 HP`li Drone (tur başı `+2` Zırh). |
| 13 | Zehir Tahliyesi | 2 | Anti-Zehir | `poison` ve `burn` `2` azalır + `+2` Zırh. |
| 14 | Perçin Atışı | 1 | Saldırı | `3` hasar. |
| 15 | Dev Kalkan | 4 | Savunma | `+9` Zırh. |
| 16 | Kıvılcım Topu | 3 | Saldırı | `4` hasar + `burn = 2`. |
| 17 | Çelik Ezici | 5 | Saldırı | `9` hasar. |
| 18 | Yedek Parça | 1 | Taktik | `2` kart çek. |
| 19 | Kale Protokolü | 5 | Savunma | `+8` Zırh + `4 HP` iyileş. |
| 20 | Kıyamet Makinesi | 6 | Saldırı | `10` hasar + `+6` Zırh. |
# 3. AİLE: ZEHİR / YIKICI (4 KARAKTER x 20 KART = 80 KART)

> Aile Özelliği: Zırhı yok sayan `poison` ve `true_dmg` ile Zırh/Tank ailelerini eritirler; Şifacı/Temizleyici ailelerine karşı zayıftırlar.

---

## KARAKTER 9: VENOM BİYONİK (`ZEH_01` | Tür: Biyonik)
- Kahraman Gücü (2 Mana): Rakibe `poison = 2` uygula (Zırhı deler).
- Güçlü Olduğu: Zırh/Tank (`3b`) | Zayıf Olduğu: Şifacı/Temizleyici (`3d`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Zehir Damlası | 1 | Saldırı | `poison = 2`. |
| 2 | Asit Şişesi | 2 | Anti-Zırh | Rakibin Zırhını `6` azalt + `poison = 2`. |
| 3 | Zehir Patlaması | 3 | Saldırı | Rakibin mevcut `poison` değeri kadar doğrudan HP vur (`+2`). |
| 4 | Veba Sıçanı | 2 | Birim | `3 HP`li Sıçan (tur başı rakibe `poison = 1`). |
| 5 | Zehirli Sis | 3 | Saldırı | Rakibe `poison = 3` + tüm rakip birimlere `2` gerçek hasar. |
| 6 | Toksik Kalkan | 2 | Savunma | `+3` Zırh + sana vuran rakip `poison = 2` alır. |
| 7 | Kimyasal Tuzak | 2 | Tuzak | Rakip iyileşme kartı oynarsa iyileşme yerine `poison = 3` yer. |
| 8 | Kan Zehri | 2 | Saldırı | `bleed = 2` + `poison = 1`. |
| 9 | Şifa Çürütme | 2 | Anti-Şifacı | Rakip sonraki tur `HP` iyileşemez (`0` iyileşme) + `poison = 1`. |
| 10 | Çifte Doz | 3 | Taktik | Rakibin mevcut `poison` değerini `2` artır + `1` kart çek. |
| 11 | Yılan Isırığı | 1 | Saldırı | `2` gerçek hasar (`true_dmg`). |
| 12 | Asit Yağmuru | 4 | Saldırı | `3` gerçek hasar + `poison = 3`. |
| 13 | Zehir Totemi | 3 | Birim | `4 HP`li Totem (her kart oynadığında `poison += 1`). |
| 14 | Panik İksiri | 1 | Savunma | `3 HP` iyileş + `1` kart çek. |
| 15 | Korozyon | 3 | Anti-Zırh | Rakibin tüm Zırhını sil (`0`) ve silinen her `3` Zırh için `1` gerçek hasar vur. |
| 16 | Ölümcül İksir | 4 | Saldırı | `5` gerçek hasar + `poison = 2`. |
| 17 | Hız Kesen Zehir | 2 | Anti-Hızlı | Rakibe `poison = 2` + `mana_tax = 1`. |
| 18 | Simyacı Çantası | 1 | Taktik | `2` kart çek. |
| 19 | Veba Salgını | 5 | Saldırı | `poison = 5` + rakibin `1` birimini yok et. |
| 20 | Son Toksin | 6 | Saldırı | `8` gerçek hasar + `poison = 4`. |

---

## KARAKTER 10: NEKROMANSER (`ZEH_02` | Tür: Nekrotik)
- Kahraman Gücü (2 Mana — Ölü Kaldır): Masaya `2 HP`li İskelet çağır (her tur `1` gerçek hasar vurur); eğer Mezarlıkta (`discard`) ölmüş bir birimin varsa `3 HP`li Dirilmiş Zombi çağır (her tur `2` gerçek hasar vurur). Yuva doluysa rakibe `2` gerçek hasar vur ve `1 HP` iyileş.
- Güçlü Olduğu: Zırh/Tank (`3b`) | Zayıf Olduğu: Şifacı/Alan Hasarlı Hızlılar

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | İskelet Çağır | 1 | Birim | `2 HP`li İskelet indir (tur başı `2` normal hasar vurur). |
| 2 | Veba Zombisi | 2 | Birim | `3 HP`li Zombi indir (tur başı `1` gerçek hasar; öldüğünde rakibe `poison = 2` bırakır). |
| 3 | İskelet Sürüsü | 3 | Birim | Boş olan tüm birim yuvalarını (en fazla `2` yuva) `2 HP`li İskeletle doldur. |
| 4 | Mezarlıktan Dirilt | 2 | Taktik | Mezarlıktan (`discard`) ölmüş son `1` birimini tam canla masaya geri kaldır. |
| 5 | Ceset Patlaması | 2 | Saldırı | Kendi `1` birimini feda et, rakibe `5` gerçek hasar (`true_dmg`) vur! |
| 6 | Kemik Zırhı | 2 | Savunma | `+4` Zırh + masada birimin varsa `+6` Zırh. |
| 7 | Ruh Hasadı | 2 | Tuzak | Masada herhangi bir birim öldüğünde `3 HP` iyileş ve `1` kart çek! |
| 8 | Kemik Golemi | 4 | Birim | `6 HP`li Kemik Golemi (tur başı `2` gerçek hasar + `+1` Zırh). |
| 9 | Zırh Çürümesi | 2 | Anti-Zırh | Rakibin Zırhını `5` azalt + `poison = 2`. |
| 10 | Ölüm Çağrısı | 1 | Taktik | Desteden rastgele `1` Birim kartı çek ve maliyetini `1` azalt. |
| 11 | Kanlı Kurban | 1 | Taktik | Kendi `1` birimini feda et, `+2 Geçici Mana` ve `2` kart çek. |
| 12 | Lanetli Ruh | 3 | Birim | `4 HP`li Ruh (tur başı rakibe `2` gerçek hasar vurur). |
| 13 | Şifa Laneti | 2 | Anti-Şifacı | Rakip sonraki tur iyileşirse o kadar gerçek hasar yer! |
| 14 | Mezar Yağması | 2 | Taktik | Mezarlıktaki her birim için `1` gerçek hasar vur (min `2`, max `6`). |
| 15 | Kemik Mızrağı | 3 | Saldırı | `4` gerçek hasar (`true_dmg`) + birimin varsa `+2` hasar. |
| 16 | Ölümsüz Ordu | 4 | Taktik | Masadaki tüm dost birimlere `+2 HP` ve `+1` saldırı ver. |
| 17 | Susturan Çığlık | 2 | Anti-Kombo | `silence_turns = 1` + `2` gerçek hasar. |
| 18 | Ölüm Dokunuşu | 3 | Saldırı | Rakibin `1` birimini yok et ve yerine kendi tarafına `2 HP`li İskelet çağır! |
| 19 | Karanlık Diriliş | 5 | Taktik | Mezarlıktan en fazla `2` birimi masaya geri kaldır + `+3` Zırh. |
| 20 | Lich'in Hükmü | 6 | Saldırı | `8` gerçek hasar + `poison = 3` + `1` Zombi çağır. |

---

## KARAKTER 11: ASİT ROBOTU (`ZEH_03` | Tür: Robot)
- Kahraman Gücü (2 Mana): Rakibin Zırhını `3` azalt (Zırhı yoksa `2` gerçek hasar vur).
- Güçlü Olduğu: Zırh/Tank (`3b`) | Zayıf Olduğu: Şifacı/Hızlı

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Asit Püskürt | 1 | Anti-Zırh | Rakip Zırhı `4` azalır + `1` gerçek hasar. |
| 2 | Pas Bombası | 2 | Anti-Zırh | Rakibin tüm Zırhını sil (`0`) ve `poison = 2` uygula. |
| 3 | Kimyasal Püskürtücü | 3 | Birim | `5 HP`li Püskürtücü (tur başı `2` gerçek hasar). |
| 4 | Erime Tuzağı | 2 | Tuzak | Rakip Zırh kazandığında o Zırhın yarısı kadar `HP` hasarı yer. |
| 5 | Yanıcı Gaz | 2 | Saldırı | `burn = 2` + `poison = 2`. |
| 6 | Zırh Eritme | 3 | Saldırı | `4` gerçek hasar + `bleed = 1`. |
| 7 | Koruyucu Cam | 2 | Savunma | `+5` Zırh. |
| 8 | Büyü Çözer | 2 | Anti-Kombo | Rakibin `traps` tuzaklarından `1` tanesini yok et + `2` hasar. |
| 9 | Asit Havuzu | 4 | Saldırı | `5` gerçek hasar + tüm rakip birimlere `4` hasar. |
| 10 | Toksik Duman | 1 | Taktik | Rakibe `poison = 1` + `1` kart çek. |
| 11 | Hurda Asit | 2 | Saldırı | `3` gerçek hasar. |
| 12 | Asit Drone | 2 | Birim | `3 HP`li Drone (tur başı rakip Zırhını `2` azaltır + `1` hasar). |
| 13 | Nötrleştirici | 1 | Savunma | `3 HP` iyileş + `burn` sil. |
| 14 | Şifa Sabotajı | 3 | Anti-Şifacı | `4` gerçek hasar + rakibin iyileşme etkileri 2 tur yarıya iner. |
| 15 | Basınçlı Tank | 3 | Saldırı | `5` normal hasar + `poison = 2`. |
| 16 | Karışım Hazırla | 2 | Taktik | `2` kart çek + `+1 Geçici Mana`. |
| 17 | Çift Reaksiyon | 4 | Saldırı | Rakibin `poison + burn` toplamı kadar gerçek hasar vur (max `10`). |
| 18 | Ağır Asit | 5 | Saldırı | `7` gerçek hasar + `poison = 3`. |
| 19 | Tamir Kalkanı | 3 | Savunma | `4 HP` iyileş + `+4` Zırh. |
| 20 | Asit Tufanı | 6 | Saldırı | `10` gerçek hasar + rakip Zırh `0`. |

---

## KARAKTER 12: SİBER PARAZİT (`ZEH_04` | Tür: Biyonik)
- Kahraman Gücü (2 Mana): Rakibe `bleed = 2` ve `1` gerçek hasar vur.
- Güçlü Olduğu: Zırh/Tank (`3b`) | Zayıf Olduğu: Şifacı/Hızlı

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Kan İğnesi | 1 | Saldırı | `2` hasar + `bleed = 2`. |
| 2 | Gölge Zehir | 2 | Saldırı | `poison = 3`. |
| 3 | Karanlık Totem | 3 | Birim | `4 HP`li Totem (rakip kart oynayınca `1` hasar). |
| 4 | Kan Tuzağı | 2 | Tuzak | Rakip `2` kart oynadığında `5` hasar yer. |
| 5 | Zırh Delen | 2 | Anti-Zırh | `3` gerçek hasar + rakip Zırhı `3` azalt. |
| 6 | Gece Örtüsü | 2 | Savunma | `dodge_charges += 1` + `1` kart çek. |
| 7 | Yavaşlatan Lanet | 2 | Anti-Hızlı | `mana_tax = 1` + `poison = 2`. |
| 8 | Ruh Çal | 3 | Saldırı | `4` gerçek hasar + `3 HP` iyileş. |
| 9 | Şifa Zehirle | 2 | Anti-Şifacı | Rakibe `poison = 2`; eğer rakip `hp >= 20` ise `poison = 4`. |
| 10 | Karanlık Patlama | 4 | Saldırı | `7` hasar. |
| 11 | Gölge Yarasa | 2 | Birim | `3 HP`li Yarasa (tur başı `1` gerçek hasar + sana `1 HP` şifa). |
| 12 | Kanlı Ayin | 1 | Taktik | `2 HP` feda et, `2` kart çek. |
| 13 | Çifte Kanama | 2 | Saldırı | `bleed = 3` + `2` hasar. |
| 14 | Karanlık Kalkan | 2 | Savunma | `+4` Zırh + `2` hasar. |
| 15 | Veba Dalgası | 4 | Saldırı | Rakip ve birimlerine `3` gerçek hasar + `poison = 2`. |
| 16 | Güç Emici | 3 | Kontrol | Rakibin `1` birimini Sustur (`silence_turns = 1`) + `4` hasar. |
| 17 | Gizli Hançer | 0 | Saldırı | `2` gerçek hasar. |
| 18 | Yıkım Büyüsü | 5 | Saldırı | `9` hasar + `bleed = 2`. |
| 19 | Ebedi Gece | 4 | Savunma | `5 HP` iyileş + `dodge_charges += 1`. |
| 20 | Kara Delik Büyüsü | 6 | Saldırı | `10` gerçek hasar + `poison = 3`. |
# 4. AİLE: ŞİFACI / TEMİZLEYİCİ (4 KARAKTER x 20 KART = 80 KART)

> Aile Özelliği: Zehri, yanmayı ve kanamayı silip yüksek `HP` yenileyerek Zehir/Yıkıcı ailelerini yenerler; Kombo/Kontrol ailelerinin tek turdaki yüksek patlama hasarına karşı zayıftırlar.

---

## KARAKTER 13: IŞIK RAHİBİ (`SIF_01` | Tür: Büyücü)
- Kahraman Gücü (2 Mana): `3 HP` iyileş ve üzerindeki `poison / burn / bleed`'i `1` azalt.
- Güçlü Olduğu: Zehir/Yıkıcı (`3c`) | Zayıf Olduğu: Kombo/Kontrol (`3e`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Işık Dokunuşu | 1 | Savunma | `4 HP` iyileş. |
| 2 | Arınma | 1 | Anti-Zehir | Üzerindeki tüm `poison`, `burn`, `bleed` durumlarını tamamen sil + `2 HP`. |
| 3 | Kutsal Işın | 2 | Saldırı | `4` hasar; üzerindekileri son tur temizlediysen `6` hasar. |
| 4 | Şifa Meleği | 3 | Birim | `5 HP`li Melek (tur başı `2 HP` iyileştirir). |
| 5 | Işık Kalkanı | 2 | Savunma | `4 HP` iyileş + `+3` Zırh. |
| 6 | Koruma Tuzağı | 2 | Tuzak | Rakip tek vuruşta `5+` hasar atarsa hasarı yarıya düşür + `3 HP` iyileş. |
| 7 | Büyük Şifa | 3 | Savunma | `8 HP` iyileş. |
| 8 | Büyü Yansıtma | 2 | Anti-Kombo | Sonraki tur `dodge_charges += 1` + `2 HP` iyileş. |
| 9 | Güneş Çarpması | 3 | Saldırı | `5` hasar + rakibe `burn = 1`. |
| 10 | Saf Kalp | 1 | Taktik | `2` kart çek + `2 HP` iyileş. |
| 11 | Işık Totemi | 2 | Birim | `4 HP`li Totem (tur başı `1` `poison/burn` siler + `1 HP`). |
| 12 | Zırh Parçala | 2 | Anti-Zırh | Rakip Zırhını `4` azalt + `3` hasar. |
| 13 | İlahi Ceza | 4 | Saldırı | Son tur iyileştiğin miktar kadar (min `5`, max `10`) hasar vur. |
| 14 | Yeniden Doğuş | 4 | Savunma | `10 HP` iyileş + tüm kötü durumları sil. |
| 15 | Huzur Dalgası | 3 | Kontrol | Rakibe `silence_turns = 1` + `3 HP` iyileş. |
| 16 | Kutsal Zincir | 2 | Anti-Hızlı | `3` hasar + `stun_turns = 1`. |
| 17 | Parlak Patlama | 4 | Saldırı | `6` hasar + tüm rakip birimlere `3` hasar. |
| 18 | Ruhsal Denge | 1 | Taktik | `+1 Geçici Mana` + `2 HP` iyileş. |
| 19 | Güneş Kalkanı | 5 | Savunma | `7 HP` iyileş + `+7` Zırh. |
| 20 | Işık Kıyameti | 6 | Saldırı | `9` hasar + `6 HP` iyileş. |

---

## KARAKTER 14: TOPRAK ELEMENTALİ (`SIF_02` | Tür: Element)
- Kahraman Gücü (2 Mana): `2 HP` iyileş ve `3 HP`li Şifa Fidanı çağır (tur başı `1 HP` verir; yuva doluysa toplam `3 HP` iyileş).
- Güçlü Olduğu: Zehir/Yıkıcı (`3c`) | Zayıf Olduğu: Kombo/Alan Büyüsü (`3e`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Şifa Otu | 1 | Anti-Zehir | `poison` ve `burn` sil + `3 HP` iyileş. |
| 2 | Doğanın Gücü | 2 | Saldırı | `3` hasar; masada birimin varsa `5` hasar. |
| 3 | Kadim Ağaç | 4 | Birim | `7 HP`li Ağaç (tur başı `2 HP` şifa + `+2` Zırh). |
| 4 | Kök Tuzağı | 2 | Tuzak | Rakip birim indirdiğinde o birime `4` hasar + sana `3 HP`. |
| 5 | Rejenerasyon | 3 | Savunma | `6 HP` iyileş + sonraki tur başı `3 HP` daha iyileş. |
| 6 | Sarmaşık Kırbacı | 2 | Saldırı | `4` hasar + `mana_tax = 1`. |
| 7 | Orman Ruhu | 2 | Birim | `4 HP`li Ruh (tur başı `2 HP` iyileştirir). |
| 8 | Zehir Emici | 2 | Anti-Zehir | Üzerindeki `poison` kadar `HP` iyileş (`+3`) ve `poison = 0` yap. |
| 9 | Yaprak Kalkanı | 2 | Savunma | `+5` Zırh + `2 HP` iyileş. |
| 10 | Fırtına Susturucu | 2 | Anti-Kombo | Rakibe `silence_turns = 1` + `2` hasar. |
| 11 | Yabani Çiçek | 1 | Taktik | `1` kart çek + tüm dost birimlere `+2 HP`. |
| 12 | Doğa İntikamı | 3 | Saldırı | `5` hasar + rakip birimlerine `2` hasar. |
| 13 | Yaşam Pınarı | 4 | Savunma | `9 HP` iyileş + `1` kart çek. |
| 14 | Hız Kesen Kök | 2 | Anti-Hızlı | Rakibe `3` hasar + `bleed = 1`. |
| 15 | Güneş Yağmuru | 3 | Taktik | `2` kart çek + `3 HP` iyileş. |
| 16 | Taş Cilt | 3 | Savunma | `+6` Zırh + `thorns = 2`. |
| 17 | Ormanın Öfkesi | 5 | Saldırı | `8` hasar + `4 HP` iyileş. |
| 18 | Canlı Tohum | 1 | Savunma | `3 HP` iyileş + `+1` Zırh. |
| 19 | Doğa Mucizesi | 5 | Savunma | `11 HP` iyileş + tüm kötü durumları sil. |
| 20 | Yaşam Ağacı | 6 | Saldırı | `8` hasar + `8 HP` iyileş. |

---

## KARAKTER 15: BİYO-SİMYACI (`SIF_03` | Tür: Biyonik)
- Kahraman Gücü (2 Mana): `2 HP` iyileş ve `1` kart çek (el `<= 5` ise).
- Güçlü Olduğu: Zehir/Tank (`3c`) | Zayıf Olduğu: Kombo/Kontrol (`3e`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Panzehir | 1 | Anti-Zehir | `poison = 0`, `burn = 0`, `bleed = 0` + `2 HP`. |
| 2 | Can İksiri | 2 | Savunma | `6 HP` iyileş. |
| 3 | İksir Tezgahı | 3 | Birim | `4 HP`li Tezgah (tur başı `2 HP` iyileştirir). |
| 4 | Şişe Patlaması | 2 | Saldırı | `4` hasar. |
| 5 | Altın İksir | 3 | Savunma | `5 HP` iyileş + `+4` Zırh. |
| 6 | İksir Tuzağı | 2 | Tuzak | Rakip Saldırı kartı oynarsa anında `5 HP` iyileşirsin. |
| 7 | Asit Nötrleştirici | 2 | Anti-Zehir | `poison`'ı sil ve silinen miktar kadar rakibe hasar vur (`+2`). |
| 8 | Enerji İksiri | 0 | Taktik | `+1 Geçici Mana` + `1 HP`. |
| 9 | Büyü Kesen İksir | 2 | Anti-Kombo | Rakibe `mana_tax = 2` + `2` hasar. |
| 10 | Şifa Bombası | 3 | Saldırı | `4` hasar + `4 HP` iyileş. |
| 11 | Yedek Şişe | 1 | Taktik | `2` kart çek. |
| 12 | Zırh İksiri | 2 | Savunma | `+6` Zırh. |
| 13 | Büyük Panzehir | 3 | Anti-Zehir | Kötü durumları sil + `7 HP` iyileş. |
| 14 | Kristal İksir | 3 | Birim | `4 HP`li Kristal (her kart oynadığında `1 HP` iyileş). |
| 15 | Alev İksiri | 3 | Saldırı | `5` hasar + `burn = 2`. |
| 16 | Tam Yenilenme | 5 | Savunma | `12 HP` iyileş. |
| 17 | Kalkan Kırıcı İksir | 3 | Anti-Zırh | Rakip Zırhını `5` azalt + `3` hasar. |
| 18 | Hızlı Karışım | 2 | Taktik | `2` kart çek + `2 HP` iyileş. |
| 19 | Şifalı Fırtına | 4 | Saldırı | `6` hasar + `5 HP` iyileş. |
| 20 | Ölümsüzlük İksiri | 6 | Savunma | `10 HP` iyileş + `dodge_charges += 1` + `+4` Zırh. |

---

## KARAKTER 16: KRONO-MEK (`SIF_04` | Tür: Robot)
- Kahraman Gücü (2 Mana): Geçen tur aldığın hasarın `2` katı değil, yarısı (`min 2, max 4`) kadar `HP` geri sar!
- Güçlü Olduğu: Zehir/Aggro (`3c`) | Zayıf Olduğu: Kombo/Kontrol (`3e`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Zaman Sarmalı | 1 | Savunma | `4 HP` iyileş. |
| 2 | Durumu Geri Al | 2 | Anti-Zehir | Tüm kötü durumları (`poison/burn/bleed/tax`) sil + `3 HP`. |
| 3 | Kum Saati | 3 | Birim | `5 HP`li Kum Saati (tur başı `2 HP` + `+1` Zırh). |
| 4 | Zaman Darbesi | 2 | Saldırı | `4` hasar + `1` kart çek. |
| 5 | Gecikmeli Kalkan | 2 | Tuzak | Rakip `4+` hasar vurduğunda `4 HP` geri sar + `dodge_charges += 1`. |
| 6 | Krono Şifa | 3 | Savunma | `7 HP` iyileş. |
| 7 | Zaman Çökmesi | 3 | Saldırı | `5` hasar + `stun_turns = 1`. |
| 8 | Büyü Yavaşlat | 2 | Anti-Kombo | Rakibe `mana_tax = 2` uygula. |
| 9 | Geleceği Gör | 1 | Taktik | `2` kart çek, `1` kart at. |
| 10 | Zaman Balonu | 2 | Savunma | `+5` Zırh + `2 HP`. |
| 11 | Yansıma Alanı | 3 | Savunma | `dodge_charges += 1` + `4 HP` iyileş. |
| 12 | Zaman Totemi | 2 | Birim | `3 HP`li Totem (her tur `1` kötü durumu siler + `2 HP`). |
| 13 | Zırh Çözülmesi | 2 | Anti-Zırh | `3` gerçek hasar (`true_dmg`). |
| 14 | Sonsuz Döngü | 4 | Savunma | `8 HP` iyileş + desteye rastgele `2` kart kopyala. |
| 15 | Hızlı Geri Sarma | 1 | Taktik | `+1 Geçici Mana` + `2 HP`. |
| 16 | Zaman Patlaması | 4 | Saldırı | `7` hasar. |
| 17 | Yaşlandırma | 3 | Saldırı | `4` hasar + `bleed = 2`. |
| 18 | Tam Zaman | 5 | Savunma | `11 HP` iyileş + `+3` Zırh. |
| 19 | Zaman Kilidi | 4 | Kontrol | Rakibe `silence_turns = 1` + `5` hasar. |
| 20 | Zamanın Sonu | 6 | Saldırı | `9` hasar + `7 HP` iyileş. |
# 5. AİLE: KOMBO / KONTROL (4 KARAKTER x 20 KART = 80 KART)

> Aile Özelliği: Erken turlarda oyunu yavaşlatıp mana/el biriktirirler, geç turlarda tek turda yüksek patlama hasarıyla Şifacı/Temizleyici ailelerini yıkarlar; Hızlı/Saldırgan ailelere karşı zayıftırlar.

---

## KARAKTER 17: RÜN BÜYÜCÜSÜ (`KMB_01` | Tür: Büyücü)
- Kahraman Gücü (2 Mana): `1` kart çek ve elindeki rastgele `1` büyünün maliyetini `1` azalt (`min 0`).
- Güçlü Olduğu: Şifacı/Temizleyici (`3d`) | Zayıf Olduğu: Hızlı/Saldırgan (`3a`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Rün Kıvılcımı | 1 | Saldırı | `2` hasar; bu tur `2+` kart oynadıysan `4` hasar. |
| 2 | Mana Kristali | 1 | Taktik | `+2 Geçici Mana` (yalnızca bu tur). |
| 3 | Rün Patlaması | 4 | Saldırı | `7` hasar; bu tur `3+` kart oynadıysan `11` hasar! |
| 4 | Büyü Kütüphanesi | 3 | Birim | `4 HP`li Kütüphane (tur başı `1` ekstra kart çeker). |
| 5 | Rün Bariyeri | 2 | Savunma | `+5` Zırh + `1` kart çek. |
| 6 | Karşı Büyü | 2 | Tuzak | Rakip `3+` Manalık kart oynadığında etkisini yarıya düşür + `3` hasar. |
| 7 | Şifa Kilidi | 3 | Anti-Şifacı | `5` hasar + rakibin bir sonraki iyileşmesi `0` olur. |
| 8 | Rün Zinciri | 2 | Taktik | `2` kart çek. |
| 9 | Zaman Dondur | 3 | Kontrol | `stun_turns = 1` + `3` hasar. |
| 10 | Kozmik Işın | 5 | Saldırı | `9` hasar (`combo_count >= 2` ise `12` hasar). |
| 11 | Enerji Bariyeri | 2 | Savunma | `dodge_charges += 1` + `+2` Zırh. |
| 12 | Rün Totemi | 2 | Birim | `3 HP`li Totem (her büyü oynadığında `1` hasar vurur). |
| 13 | Zırh Kıran Rün | 3 | Anti-Zırh | `4` gerçek hasar (`true_dmg`). |
| 14 | Hız Kesen Rün | 2 | Anti-Hızlı | Rakibin tüm birimlerine `2` hasar + `+3` Zırh. |
| 15 | Büyü Çoğaltma | 3 | Taktik | Bu tur oynayacağın bir sonraki Saldırı kartı `2` kez çalışır! |
| 16 | Yıldız Çöküşü | 6 | Saldırı | `12` hasar + rakip birimlerine `5` hasar. |
| 17 | Bilgi Akışı | 0 | Taktik | `1` kart çek (`combo_count += 1`). |
| 18 | Susturan Rün | 2 | Kontrol | `silence_turns = 1` + `2` hasar. |
| 19 | Rün Yenilenmesi | 3 | Savunma | `5 HP` iyileş + `1` kart çek. |
| 20 | Son Rün | 6 | Saldırı | Elindeki her kart başına `2` hasar vur (min `6`, max `14`). |

---

## KARAKTER 18: İLLÜZYONİST (`KMB_02` | Tür: Büyücü)
- Kahraman Gücü (2 Mana): Rakibin bir sonraki kartının maliyetini `1` artır (`mana_tax = 1`) ve `1` hasar vur.
- Güçlü Olduğu: Şifacı/Tank (`3d`) | Zayıf Olduğu: Hızlı/Saldırgan (`3a`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Ayna Görüntü | 1 | Savunma | `dodge_charges += 1`. |
| 2 | Zihin Şoku | 2 | Saldırı | `3` hasar + rakibin elinden rastgele `1` kartı destesine geri karıştır. |
| 3 | İllüzyon Klonu | 3 | Birim | `4 HP`li Klon (rakip kart oynayınca `2` hasar vurur). |
| 4 | Yanılsama Tuzağı | 2 | Tuzak | Rakip Saldırı oynadığında saldırıyı kendi birimine (yoksa kendine `3` hasar) yönelt! |
| 5 | Büyük Patlama | 5 | Saldırı | `10` hasar. |
| 6 | Şifa Çal | 3 | Anti-Şifacı | `4` hasar + rakibin bir sonraki iyileşmesinin yarısını sen al! |
| 7 | Zihin Zinciri | 2 | Kontrol | `stun_turns = 1` + `mana_tax = 1`. |
| 8 | İllüzyon Kalkanı | 2 | Savunma | `+5` Zırh + `dodge_charges += 1`. |
| 9 | Kart Kopyala | 2 | Taktik | Rakibin elinden rastgele `1` kartı kopyalayıp eline al. |
| 10 | Kabus | 4 | Saldırı | `6` hasar + `silence_turns = 1`. |
| 11 | Serap Totemi | 2 | Birim | `3 HP`li Totem (tur başı rakibe `mana_tax = 1` uygular). |
| 12 | Gölge İtmesi | 3 | Kontrol | Rakibin `1` birimini yok et (Canı `<= 5` ise). |
| 13 | Zırh Yanılsaması | 3 | Anti-Zırh | `4` gerçek hasar (`true_dmg`). |
| 14 | Hız Kesen Sis | 2 | Anti-Hızlı | Rakibin tüm birimlerine `3` hasar. |
| 15 | Zihin Fırtınası | 4 | Saldırı | `7` hasar + `2` kart çek. |
| 16 | Sahte Güç | 1 | Taktik | `+2 Geçici Mana`. |
| 17 | Gerçeklik Çatlağı | 5 | Saldırı | `9` hasar + `bleed = 2`. |
| 18 | Akıl Dengeleme | 2 | Savunma | `4 HP` iyileş + `1` kart çek. |
| 19 | Çift İllüzyon | 3 | Taktik | `2` kart çek + `dodge_charges += 1`. |
| 20 | Son Yanılsama | 6 | Saldırı | `12` hasar + `stun_turns = 1`. |

---

## KARAKTER 19: YILDIZ KAHİNİ (`KMB_03` | Tür: Büyücü)
- Kahraman Gücü (2 Mana): `1` kart çek; eğer kartın maliyeti `4+` ise `2` hasar vur.
- Güçlü Olduğu: Şifacı/Tank (`3d`) | Zayıf Olduğu: Hızlı/Saldırgan (`3a`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Yıldız Kıvılcımı | 1 | Saldırı | `3` hasar. |
| 2 | Kader Çizgisi | 1 | Taktik | `2` kart çek, `1` kartı destenin altına koy. |
| 3 | Güneş Patlaması | 4 | Saldırı | `8` hasar + `burn = 2`. |
| 4 | Yıldız Totemi | 3 | Birim | `4 HP`li Totem (tur başı `2` hasar + `1` Zırh). |
| 5 | Kozmik Kalkan | 2 | Savunma | `+6` Zırh. |
| 6 | Kader Tuzağı | 2 | Tuzak | Rakip `2` kart oynadığında `5` hasar yer ve sen `1` kart çekersin. |
| 7 | Şifa Söndüren | 3 | Anti-Şifacı | `5` hasar + rakibin üzerindeki `regen/heal` etkilerini boz. |
| 8 | Ay Işığı | 2 | Savunma | `5 HP` iyileş. |
| 9 | Meteor Yağmuru | 5 | Saldırı | `9` hasar + tüm rakip birimlere `4` hasar. |
| 10 | Yıldız Hizası | 2 | Taktik | Elindeki tüm kartların maliyeti bu tur `1` azalır (`min 1`). |
| 11 | Işık İkizi | 3 | Birim | `4 HP`li İkiz (her `combo_count >= 2` turunda `3` hasar vurur). |
| 12 | Kara Delik Çekimi | 3 | Kontrol | Rakip birimini yok et + `2` hasar. |
| 13 | Zırh Delen Işın | 3 | Anti-Zırh | `4` gerçek hasar (`true_dmg`). |
| 14 | Hız Kesen Çekim | 2 | Anti-Hızlı | `+4` Zırh + `stun_turns = 1`. |
| 15 | Süpernova Dalgaları | 4 | Saldırı | `7` hasar + `1` kart çek. |
| 16 | Yıldız Enerjisi | 0 | Taktik | `+1 Geçici Mana` + `1` kart çek (`4+` kartın varsa). |
| 17 | Kozmik Fırtına | 6 | Saldırı | `13` hasar. |
| 18 | Ruhsal Kalkan | 2 | Savunma | `dodge_charges += 1` + `2 HP` iyileş. |
| 19 | Galaktik Hüküm | 5 | Saldırı | `10` hasar + `mana_tax = 2`. |
| 20 | Evrenin Sonu | 7 | Saldırı | `15` hasar! |

---

## KARAKTER 20: BOYUT YAPAY ZEKÂSI (`KMB_04` | Tür: Robot)
- Kahraman Gücü (2 Mana): `1` rastgele boyuttan kart çek (`mana` `<= 3` ise maliyeti `0` olur; turda 1 kez).
- Güçlü Olduğu: Şifacı/Temizleyici (`3d`) | Zayıf Olduğu: Hızlı/Saldırgan (`3a`)

| # | Kart Adı | Mana | Tür | Kesin Etki |
|---|---|---|---|---|
| 1 | Boyut Kesiti | 1 | Saldırı | `2` gerçek hasar (`true_dmg`). |
| 2 | Paralel Mana | 1 | Taktik | `+2 Geçici Mana`. |
| 3 | Boyut Yırtığı | 4 | Saldırı | `8` hasar (`combo_count >= 2` ise `11` hasar). |
| 4 | Portal Kapısı | 3 | Birim | `4 HP`li Portal (tur başı `1` kart çek + `+1` Zırh). |
| 5 | Boyut Kalkanı | 2 | Savunma | `+5` Zırh + `dodge_charges += 1`. |
| 6 | Geçiş Tuzağı | 2 | Tuzak | Rakip Birim veya Tuzak oynadığında iptal et ve `4` hasar vur! |
| 7 | Şifa Kilitleme | 3 | Anti-Şifacı | `5` hasar + rakip sonraki tur iyileşemez. |
| 8 | Gerçeklik Bükümü | 3 | Kontrol | Rakibin `1` birimini eline gönder + `mana_tax = 1`. |
| 9 | Boyut Bombası | 5 | Saldırı | `10` hasar. |
| 10 | Zaman Kayması | 2 | Taktik | `2` kart çek. |
| 11 | Yankı Totemi | 2 | Birim | `3 HP`li Totem (her tur `2` hasar vurur). |
| 12 | Zırh Sökücü | 3 | Anti-Zırh | Rakibin Zırhını `6` azalt + `3` hasar. |
| 13 | Hız Kesen Portal | 2 | Anti-Hızlı | Rakibe `stun_turns = 1` + `+3` Zırh. |
| 14 | Enerji Sızıntısı | 2 | Savunma | `4 HP` iyileş + `+2` Zırh. |
| 15 | Çift Boyut | 3 | Taktik | Bu tur oynayacağın bir sonraki kart `2` kez tetiklenir! |
| 16 | Kıyamet Yarığı | 6 | Saldırı | `12` hasar + `silence_turns = 1`. |
| 17 | Sıfır Noktası | 0 | Taktik | `combo_count += 1` + `1` hasar. |
| 18 | Boyut Sürgünü | 4 | Saldırı | `7` hasar + rakibin elinden `1` kart düşür. |
| 19 | Kalkan Duvarı | 4 | Savunma | `+9` Zırh. |
| 20 | Çoklu Evren Patlaması | 7 | Saldırı | `14` gerçek hasar (`true_dmg`)! |
