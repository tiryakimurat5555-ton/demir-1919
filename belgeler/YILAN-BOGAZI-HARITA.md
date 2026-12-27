# YILAN BOĞAZI — 35 Karelik Harita, Rastgele Cepler, Modüller & Görevler

> Bağlı Motor: `05_hava_operasyon_motor.md`
> Kapsam: Kare 1–35 Tam Haritası | 6 Rastgele Yan Cep | 3 Uçak Gemisi Modülü (+ Dron Menzili) | 10 Operasyon Görevi

---

## 1. 35 KARELİK TAM HARİTA TABLOSU (`Kare 1` <-> `Kare 35`)
`P1` `1 -> 35`, `P2` `35 -> 1` yönünde yürür. Ek olarak her maç başında `4` kareye rastgele yol engeli (`Batık Enkaz`, `Çelik Bariyer`, `Yoğun Sis`) düşer:

| Kare | Adı | Tür | Özel Etki / Kazanç |
|---|---|---|---|
| 1 | P1 Ana Limanı | Liman | P1 başlangıç karesi; geri dönülürse `+1 HP` tamir verir. |
| 2 | Sığ Körfez | Deniz | İlk geçen oyuncu `+1 CP` kazanır. |
| 3 | Kayalık Boğaz | Pusu | Burada `Mayın` veya `Bariyer` bırakmak `1 CP` daha ucuzdur. |
| 4 | Batı Deniz Feneri | Keşif | Duran/geçen oyuncu o tur `Radar Taramasını` ücretsiz yapar. |
| 5 | Batı Fırtına Geçidi | Hava | Tur sonu `%50` ihtimalle `+1` öne veya `-1` geri savurur. |
| 6 | Cep Girişi #1 (Sol) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 7 | Batı Gözetleme Kulesi | İstihbarat | İlk ulaşan `+1` Taktik Kart çeker. |
| 8 | Sıcak Akıntı | Akıntı | Buradan çıkan gemi sonraki tur ekstra `+1` adım hızlanır. |
| 9 | Batı Enkaz Alanı | Engel/Kaynak | `1 CP` ödeyip temizleyene `+2 Mühimmat` verir. |
| 10 | Terk Edilmiş Batarya | Savunma | `2 CP` ödeyen gemiye ücretsiz `1` `SAM` bataryası ekler. |
| 11 | Cep Girişi #2 (Sağ) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 12 | Batı Çatışma Sınırı | Savaş | Bu karedeki geminin `SAM` bataryası `+1` hedef daha vurabilir. |
| 13 | Sisli Resifler | Siper | Burada duran gemiye `12+` kareden atılan `Füzeler` `-2` eksik vurur. |
| 14 | Batı Devriye Suları | Keşif | Ücretsiz `Keşif Dronu` (`5` kare tarama) hakkı verir. |
| 15 | Cep Girişi #3 (Sol) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 16 | Kuzey Rüzgar Koridoru | Hava | Uçak saldırıları buradan `+1` menzil kazanır. |
| 17 | Mayınlı Akıntı (Batı) | Tehlike | Her tur `%30` ihtimalle buraya sahipsiz `1` gizli mayın düşer. |
| 18 | Merkez Hava Adası | Stratejik Üs | `12 HP` Orta Üs! Tutan `Savunan` olur (`+2 CP`, `+1 Müh`, `1` baskı hasarı). |
| 19 | Mayınlı Akıntı (Doğu) | Tehlike | Her tur `%30` ihtimalle buraya sahipsiz `1` gizli mayın düşer. |
| 20 | Güney Rüzgar Koridoru | Hava | Uçak saldırıları buradan `+1` menzil kazanır. |
| 21 | Cep Girişi #4 (Sağ) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 22 | Doğu Devriye Suları | Keşif | Ücretsiz `Keşif Dronu` (`5` kare tarama) hakkı verir. |
| 23 | Mercan Siperi | Siper | Burada duran gemiye `12+` kareden atılan `Füzeler` `-2` eksik vurur. |
| 24 | Doğu Çatışma Sınırı | Savaş | Bu karedeki geminin `SAM` bataryası `+1` hedef daha vurabilir. |
| 25 | Cep Girişi #5 (Sol) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 26 | Cephane Enkazı | İkmal | İlk geçen oyuncu `+2 Mühimmat` toplar. |
| 27 | Doğu Gözetleme Suları | İstihbarat | İlk ulaşan `+1` Taktik Kart çeker. |
| 28 | Ters Akıntı | Akıntı | Buradan ileri gitmek ekstra `1` adım yavaşlatır (`2` adım yerine `1`). |
| 29 | Doğu Enkaz Alanı | Engel/Kaynak | `1 CP` ödeyip temizleyene `+2 Mühimmat` verir. |
| 30 | Cep Girişi #6 (Sağ) | Rastgele Cep | `6` gizli cep içeriğinden `1`'i rastgele buradadır! |
| 31 | Doğu Fırtına Geçidi | Hava | Tur sonu `%50` ihtimalle `+1` öne veya `-1` geri savurur. |
| 32 | Doğu Deniz Feneri | Keşif | Duran/geçen oyuncu o tur `Radar Taramasını` ücretsiz yapar. |
| 33 | Mercan Boğazı | Pusu | Burada `Mayın` veya `Bariyer` bırakmak `1 CP` daha ucuzdur. |
| 34 | Derin Körfez | Deniz | İlk geçen oyuncu `+1 CP` kazanır. |
| 35 | P2 Ana Limanı | Liman | P2 başlangıç karesi; geri dönülürse `+1 HP` tamir verir. |

---

## 2. UÇAK GEMİSİ MODÜL GELİŞTİRME (`3` ALT SİSTEM x `3` SEVİYE)
Not (Tavan Kuralı): Tüm modüller zaten `Sv 3` olduysa kazanılan her ücretsiz Modül Yükseltmesi boşa gitmez; yerine otomatik olarak `+4 HP` Gemi Onarımı + `+3 CP` + `+2 Mühimmat` verilir (sınırsız yükseltme dengeyi bozmasın diye `Sv 3` tavanı korunur).

### 2.1 Motor & Güverte (`engine: 1 -> 2 -> 3`)
- Seviye 1: `1` adım ücretsiz, `2` adım `1 CP`; Dron bırakma menzili `0–1` kare.
- Seviye 2 (`4 CP`): `2` kare ilerleme ücretsiz + Dron ile `4` kare öteye Mayın/Bariyer/Şamandıra bırakma!
- Seviye 3 (`6 CP + 2 Müh`): Ücretsiz `-1` geri çekilme veya `+3` sprint + Dron ile `6` kare öteye (max sınır) bırakma!

### 2.2 Radar Kulesi (`radar: 1 -> 2 -> 3`)
- Seviye 1: `2 CP` ile `1` tarama; Dron bırakma menzili `0–1` kare.
- Seviye 2 (`3 CP`): `2` turda `1` ücretsiz tarama + önündeki `5` karedeki mayın/engelleri ve en yakın Cep içeriğini otomatik görür!
- Seviye 3 (`5 CP`): Rakibin Saldırı/Savunma eğilimini her tur görür + Dron ile `6` kare öteye tarama/mayın bırakma!

### 2.3 Silah Güvertesi (`weapons: 1 -> 2 -> 3`)
- Seviye 1: Standart birim menzilleri ve hasarları.
- Seviye 2 (`4 CP + 2 Müh`): Tüm saldırı birimlerinin menzili `+3` kare uzar!
- Seviye 3 (`6 CP + 3 Müh`): Tüm saldırı birimlerin `+1` ekstra hasar vurur!

---

## 3. 10 KOMUTAN OPERASYON GÖREVİ (MAÇ İÇİ YAN HEDEFLER)
Maç başında her oyuncuya gizli `2` görev sunulur, `1`'ini seçer (tamamlayınca ödül açılır ve yeni `1` görev çekilir):

1. Mayın Tuzağı: Rakibi `1` kez gizli Mayınına bastır -> Ödül: `+4 CP` ve `+2 XP`.
2. Cep Kaşifi: `2` farklı Rastgele Yan Cebe gir -> Ödül: `+1` ücretsiz Modül yükseltmesi (`Sv 1 -> Sv 2`).
3. Ada Hakimi: `Merkez Hava Adasını` (`Kare 18`) `2` tur boyunca elinde tut -> Ödül: `+5 HP` gemi onarımı ve `+3 Mühimmat`.
4. Göklerin Efendisi: Tek maçta rakibin `3` saldırı birimini düşür -> Ödül: `+3 XP` ve `+1` Taktik Kart.
5. Sessiz Sızma: `Hayalet Uçak` ile `SAM` olan bir gemiye hasar vur -> Ödül: `+3 CP` ve `+2 Mühimmat`.
6. Blöf Ustası: `Sahte Radar Yemi` ile rakibin `1` pahalı saldırısını boşa harcat -> Ödül: `+4 CP` ve `+1` Kart.
7. Tam Donanım: Geminin `3` modülünden en az `2`'sini `Seviye 2+` yap -> Ödül: Rakip gemiye `4` anlık füze hasarı!
8. Konvoy Avcısı: `Büyük İkmal Konvoyunu` veya `Dev Zeplini` düşür -> Ödül: `+4 XP` ve `+4 HP` onarım.
9. Yakın Çarpışma: Rakip gemiyle `4` kare veya daha yakın mesafeden `2` kez saldırı vur -> Ödül: `+4 Mühimmat`.
10. Şamandıra Ağı: Aynı anda `2` aktif `Yüzer İkmal Şamandırası` tut -> Ödül: `+5 HP` onarım ve `+3 CP`.
