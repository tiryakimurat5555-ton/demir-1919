# YILAN BOĞAZI — Birimler, Komutanlar, Kartlar, Olaylar & Senaryo

> Bağlı Motor: `05_hava_operasyon_motor.md`
> İçerik: 10 Birim & Mayın (Menzilli) | 6 Komutan (+ Sv 6 Ulti) | 10 Yol Olayı | 24 Taktik Kart | 3 Turluk Örnek Senaryo

---

## 1. BİRİMLER VE MENZİLLERİ (TEK MALİYETLE ÇIKAR)

### 1.1 Saldırı Birimleri (5 Birim — Mesafe Menziline Göre)
1. Gemi Savar Füze (`3 CP | 3 Müh` | `Menzil: 32 Kare`):
   - Haritanın neredeyse her yerinden ateşlenir (`5` hasar); Devriye Avcısı durduramaz ama `Jammer` veya `Sahte Yem` ile boşa gider.
2. Hayalet Uçak (`5 CP | 2 Müh` | `Menzil: 22 Kare`):
   - `SAM` bataryasına yakalanmaz! Yalnızca `Devriye Avcısı` düşürebilir; geçerse `5` hasar vurur.
3. Ağır Bombardıman (`4 CP | 2 Müh` | `Menzil: 12 Kare`):
   - Orta-yakın menzilde `6` ağır hasar vurur! (Devriye Avcısı ve SAM hedefidir.)
4. Avcı Filosu (`2 CP | 1 Müh` | `Menzil: 10 Kare`):
   - Hava-hava ustası: Rakibin `Devriye Avcısını` düşürür; savunma yoksa gemiye/adaya `2` hasar vurur.
5. Kamikaze İHA Sürüsü (`2 CP | 0 Müh` | `Menzil: 6 Kare`):
   - Yakın menzilde `3` hasar vurur (SAM vursa bile `1` delici hasar geçer; yakın menzilde çok ucuz baskı!).

### 1.2 Savunma, Aldatma & Tuzak Birimleri (5 Birim)
6. Devriye Avcısı (`2 CP | 1 Müh`): Gemiye gelen `1` düşman uçağını (`Avcı`, `Bombardıman`, `Hayalet`) havada düşürür.
7. SAM Hava Savunma Bataryası (`3 CP | 2 Müh`): `Bombardıman`, `Füze` ve `İHA`'yı vurur (`Hayalet Uçağı` göremez).
8. Elektronik Karıştırıcı — Jammer (`2 CP | 0 Müh`): Gelen tüm `Füzeleri` `%100` saptırır ve rakibin Radar taramasını bozar.
9. Sahte Radar Yemi (`1 CP | 0 Müh`): Gelen ilk tekil saldırıyı (`Füze` veya `Avcı`) üstüne çekip boşa harcatır.
10. Deniz/Hava Mayını (`2 CP | 0 Müh`): Modülüne göre `1` (Sv 1), `4` (Sv 2) veya `6` (Sv 3) kare öteye Dron ile gizli mayın bırakır; rakip basarsa `2` hasar yer ve `-1` kare geri itilir!
11. Yüzer İkmal Şamandırası (`2 CP | 0 Müh | 3 HP`): Geçtiğin/Dron menzilindeki kareye kurulur; yıkılana kadar her tur `+1 CP` veya `+1 Mühimmat` verir (max `2` aktif).
12. Keşif Dronu (`2 CP | 0 Müh`): Önündeki `5` karedeki engelleri/mayınları ve en yakın Yan Cebin gizli içeriğini açar.

---

## 2. 10 İKONİK KOMUTAN (GEMİ + DONANIM + PASİF + ZAYIFLIK + ULTİ + 2 İMZA KARTI)
Her Komutan maça elinde `1.` İmza Kartı ile başlar; `2.` İmza Kartı `Sv 3` olunca otomatik eline açılır:

1. AMİRAL DEMİREL (`CMD_AMIRAL`) — Sancak Uçak Gemisi:
   - Gemi & Başlangıç: `35 HP | Motor 1, Radar 1, Silah 1 | 5 CP, 4 Mühimmat`
   - Özel Donanım: `Güverte Katapultu` (`3` turda `1` kez `Avcı Filosu` ücretsiz `0 CP` kalkar).
   - Pasif: `Merkez Hava Adasını` (`Kare 18`) tutarken her tur `+1 HP` onarılır.
   - Zayıflık: Ağır gemi — `2` adım hızlanma her zaman `+1 CP` ekstra ister.
   - Ulti (Sv 6): `Filo Kalkanı` — Gemisini `+6 HP` onarır ve bu tur gelen tüm hasarları yarıya indirir.
   - İmza Kartları: `Amiral Sancağı` (`3 CP`: Modüller `2` tur `1` seviye üstte sayılır), `Sancak Onarımı` (`2 CP`: `+4 HP` tamir + `+2` Güvence Zırhı).
2. İHA KOMUTANI ARAS (`CMD_IHA`) — Hafif İHA Taşıyıcısı:
   - Gemi & Başlangıç: `29 HP | Motor 2, Radar 1, Silah 1 | 5 CP, 3 Mühimmat`
   - Özel Donanım: `Çoklu İHA Rampası` (Tek turda koridor/saldırı limiti `2` yerine `3` İHA çıkarabilir).
   - Pasif: `Kamikaze İHA Sürüsü` menzili `8` kareye çıkar ve `4` hasar vurur (SAM'a takılırsa `2` geçer).
   - Zayıflık: Ağır uçak eksikliği — `Ağır Bombardıman` çıkaramaz.
   - Ulti (Sv 6): `Sürü Kıyameti` — Mesafe ne olursa olsun rakip gemiye anında `3` adet ücretsiz `Kamikaze İHA` yollar!
   - İmza Kartları: `Otonom Sürü` (`2 CP`: İHA'lar `SAM` ateşinden etkilenmez), `Yedek Batarya` (`1 CP`: Patlayan her İHA başına `+1 CP` geri kazan).
3. HAYALET FİLO PİLOTU (`CMD_HAYALET`) — Hayalet Korvet:
   - Gemi & Başlangıç: `27 HP | Motor 1, Radar 2, Silah 1 | 6 CP, 4 Mühimmat`
   - Özel Donanım: `Termal Gizleme Kaplaması` (Maçtaki ilk gelen `Füze` hasarını yarıya düşürür).
   - Pasif: `Hayalet Uçak` `1 CP` ucuza çıkar (`4 CP`) ve menzili `22` karedir.
   - Zayıflık: İnce gövde — Gemisi `27 HP` ile başlar (`max_hp = 27`).
   - Ulti (Sv 6): `Görünmez Baskın` — Bu tur tüm saldırıların `SAM` ve `Devriye Avcısını` yok sayıp doğrudan gemiye vurur!
   - İmza Kartları: `Radar Körü` (`2 CP`: `2` tur boyunca rakip Radar/Mayın tespiti çalışmaz), `Gölge Sızması` (`3 CP`: Hayalet Uçağın bu tur `+2` ekstra hasar vurur).
4. SAVUNMA GENERALİ (`CMD_SAM`) — Yüzer Kale:
   - Gemi & Başlangıç: `33 HP | Motor 1, Radar 1, Silah 1 (+1 hazır SAM) | 4 CP, 5 Mühimmat`
   - Özel Donanım: `Otomatik Yakın Savunma (CIWS)` (Gelen her `İHA` saldırısından `1` hasarı otomatik siler).
   - Pasif: `SAM Bataryası` aynı turda `2` hedefe birden ateş edebilir; Mayınları `1 CP` tutar.
   - Zayıflık: Yavaş saldırı — Füze ve Bombardıman hasarları `1` eksiktir (`min 1`).
   - Ulti (Sv 6): `Demir Kubbe` — Bu tur gemine gelen bütün saldırıları (`Füze`, `Uçak`, `İHA`) tamamen sıfırlar!
   - İmza Kartları: `Çifte Batarya` (`3 CP | 1 Müh`: `2` tur kalıcı `1` ekstra `SAM`), `Kale Kilidi` (`2 CP`: Bu tur `0` kare durarak `+5` Güvence Zırhı kazan).
5. SİBER HARP UZMANI (`CMD_SIBER`) — Elektronik İstihbarat Gemisi:
   - Gemi & Başlangıç: `28 HP | Motor 1, Radar 2, Silah 1 | 6 CP, 3 Mühimmat`
   - Özel Donanım: `Sahte Sinyal Vericisi` (`1` kez rakibin Radar Taraması senin savunmanı yanlış okur).
   - Pasif: Her `2` turda `1` kez `1 CP` ödeyip rakibin savunmasını/hareketini tarar; her tur `1` ücretsiz `Sahte Yem` kurar.
   - Zayıflık: Az mühimmat — `Mühimmat` tavanı `12` yerine `9`'dur.
   - Ulti (Sv 6): `Tam Karartma` — Rakibin `1` tur boyunca `Jammer`, `Radar` ve `Taktik Kartlarını` kilitler.
   - İmza Kartları: `Sinyal Klonu` (`2 CP`: Rakibin `1` Taktik Kartının kopyasını al), `Veri Sızıntısı` (`2 CP`: Rakip bu tur `cp_bank` kullanamaz ve `-2 CP` kaybeder).
6. FÜZE KOMUTANI (`CMD_FUZE`) — Füze Kruvazörü:
   - Gemi & Başlangıç: `30 HP | Motor 1, Radar 1, Silah 2 | 4 CP, 6 Mühimmat`
   - Özel Donanım: `Dikey Fırlatma Silosu` (`1` turda `2` Füze aynı anda ateşleyebilir, menzil sınırı `35` karedir).
   - Pasif: Her tur `+1` ekstra Mühimmat alır ve `Gemi Savar Füzeler` `6` hasar vurur.
   - Zayıflık: Zayıf hava-hava — `Devriye Avcısı` ve `Avcı Filosu` `1 CP` daha pahalıdır.
   - Ulti (Sv 6): `Kıyamet Salvosu` — `Jammer`'ı yok sayan `8` ağır füze hasarı ateşler ve rakibi `-2` kare geri iter!
   - İmza Kartları: `Taktik Başlık` (`3 CP | 2 Müh`: `Füze` `Jammer`'ı deler ve `1` modülü susturur), `Cephe Doldurma` (`1 CP`: `+4 Mühimmat` kazan).
7. ABİSS KAPTANI (`CMD_DENIZALTI`) — Denizaltı Ana Gemisi:
   - Gemi & Başlangıç: `30 HP | Motor 1, Radar 1, Silah 1 (+1 hazır Mayın) | 5 CP, 4 Mühimmat`
   - Özel Donanım: `Sonar Gürültü Maskesi` (Su altı ilerlemesi yaparken rakibin `Radar Taramasına` yakalanmaz).
   - Pasif: `Mayınları` `2` kat hasar vurur (`4` hasar) ve her tur `1` kare su altından gizlice ilerleyebilir (`Sis/Fırtına` etkilemez).
   - Zayıflık: Hava desteği zayıf — `Ağır Bombardıman` `+1 Mühimmat` pahalıdır.
   - Ulti (Sv 6): `Derin Torpido` — Mesafe `15` kare içindeyse rakip gemiye tüm hava savunmasını atlayan `7` hasar vurur!
   - İmza Kartları: `Sessiz Mayın Ağı` (`2 CP`: Rakip önüne `2` görünmez mayın döşe), `Acil Dalış` (`2 CP`: Bu tur `Bombardıman` ve `Avcı` saldırılarından `0` hasar al).
8. FIRTINA METEOROLOĞU (`CMD_IKLIM`) — İklim Araştırma Gemisi:
   - Gemi & Başlangıç: `30 HP | Motor 2, Radar 1, Silah 1 | 5 CP, 4 Mühimmat`
   - Özel Donanım: `Paratoner Reaktörü` (`Şiddetli Fırtına` ikliminde her tur ekstra `+1 CP` üretir).
   - Pasif: İklim döngüsü cezalarından etkilenmez; her `3` turda `1` kez `2 CP` ile iklimi istediği mevsime çevirebilir.
   - Zayıflık: Teknoloji kısıtı — `Hayalet Uçak` çıkaramaz.
   - Ulti (Sv 6): `Süper Tayfun` — Rakibi `-3` kare geri savurur ve tüm aktif savunmalarını (`SAM/Jammer/Yem`) siler!
   - İmza Kartları: `Yıldırım Koridoru` (`2 CP`: Rakipten gelen uçaklar `-2` hasar vurur), `Fırtına İtkisi` (`2 CP`: Kendin `+2` adım, rakip `-1` adım oynar).
9. ZIRHLI KRUVAZÖR (`CMD_ZIRHLI`) — Dreadnought Zırhlısı:
   - Gemi & Başlangıç: `38 HP | Motor 1, Radar 1, Silah 1 | 4 CP, 5 Mühimmat`
   - Özel Donanım: `Reaktif Yan Zırh` (`1–6` kare yakın çatışmada ve Borda Çarpışmasında `+1` ekstra zırh).
   - Pasif: Her tur ilk aldığı `1` hasarı zırhıyla otomatik emer (`0` olur).
   - Zayıflık: Çok ağır — Motor Modülü en fazla `Sv 2` olabilir ve `+2` adım hızlanma her zaman `2 CP` ister.
   - Ulti (Sv 6): `Ana Top Ateşi` — `10` kare menzil içindeyse rakip gemiye engellenemeyen `9` topçu hasarı vurur!
   - İmza Kartları: `Çelik Gövde` (`2 CP`: Bu tur max `4` hasar al + `+3 HP` onarım), `Ağır Baraj` (`3 CP | 2 Müh`: `8` kare içindeyse `5` topçu hasarı vur).
10. KORSAN AMİRAL (`CMD_KORSAN`) — Hızlı Baskın Firkateyni:
    - Gemi & Başlangıç: `28 HP | Motor 2, Radar 1, Silah 1 | 6 CP, 4 Mühimmat`
    - Özel Donanım: `Kancalı Rampa` (Yan Cepten çıktıktan sonraki tur ücretsiz `+1` adım ileri zıplar).
    - Pasif: `6` Girintili Yan Cepten çift ödül alır (ekstra `+2 CP` veya `+2 Müh`) ve `XP` hızı `%25` hızlıdır.
    - Zayıflık: İsyankar — `Merkez Hava Adasını` (`Kare 18`) tutarken pasif `CP/Müh` geliri almaz, sadece baskı hasarı atar.
    - Ulti (Sv 6): `Büyük Yağma` — Rakipten `3 CP`, `3 Mühimmat` ve elinden `1` kart çalar!
    - İmza Kartları: `Korsan Kancası` (`2 CP`: `8` kare içindeyse rakibin `1` savunmasını çal), `Ganimet Payı` (`1 CP`: Rakip son turda `Yan Cepe` girdiyse `+3 CP` ve `+2 Müh` kopyala).

---

## 3. 10 YOL & DENİZ OLAYI (HAZIRLIK BAŞINDA ÇIKAR)
1. Yoğun Fırtına: Bu tur tüm gemiler en fazla `1` kare ilerleyebilir; `SAM` isabeti yarıya düşer.
2. Ters Akıntı: Önde giden (merkeze daha yakın) gemi `1` kare geri itilir!
3. Terk Edilmiş Yakıt Sandığı: Bu tur en az `2` kare ilerleyen oyuncu `+2 CP` kazanır.
4. Güneş Patlaması: Bu tur `Jammer` ve `Sahte Yem` devre dışı kalır!
5. Açık Gök: `Devriye Avcıları` bu tur `2` uçağı birden düşürebilir.
6. Kuyruk Rüzgarı: Tüm uçakların menzili bu tur `+3` kare uzar!
7. Kayıp Cephane: İki gemi de bu tur ekstra `+2 Mühimmat` bulur.
8. Sis Perdesi: `10+` kare mesafeden atılan Füzeler `2` eksik hasar vurur.
9. Acil Yardım Sinyali: Sağlığı düşük olan gemi `+3 HP` onarım alır.
10. Kararsız Mayın Bölgesi: Ortadaki `Kare 11–15` arasına otomatik `1` sahipsiz mayın düşer.

---

## 4. 24 RASTGELE TAKTİK / OPERASYON KARTI
1. Ani Tamir (`2 CP`): Uçak Gemisini `+4 HP` onar.
2. Turbo Motor (`1 CP`): Bu tur ekstra `+2` kare ileri sıçra!
3. Acil Geri Çekilme (`1 CP`): Bu tur `-2` kare geriye çekil ve `+2 CP` kazan.
4. Uzun Menzil Yakıtı (`2 CP`): Bu tur tüm uçak ve İHA menzillerini `+4` kare artır!
5. Eskort Koruması (`2 CP`): `Bombardıman` yanına ücretsiz `1 Avcı` ekle.
6. Yedek Yakıt (`0 CP`): `+2 CP` kazan.
7. Cephane İkmali (`1 CP`): `+3 Mühimmat` kazan.
8. Geri İtme Torpidosu (`2 CP`): Rakip gemiyi `-2` kare geri it (`menzilden çıkarmak için`!).
9. Siber Körlük (`2 CP`): Rakibin bu tur Radar taramasını kapat.
10. Güçlendirilmiş SAM (`2 CP | 1 Müh`): `SAM`'ın bu tur `2` hedefi vurur.
11. Çelik Güverte (`2 CP`): Gemine bu tur gelen ilk hasarı `3` azalt.
12. Şarapnel Geri Tepmesi (`2 CP`): `SAM`'ın düşürdüğü her düşman uçağı rakibe `2` hasar yansıtır.
13. Cep Baskını (`2 CP`): Rakip şu an bir `Yan Cepte` ise saldırın `+3` ekstra hasar vurur!
14. İkinci Dalga (`3 CP`): Düşen ilk saldırı biriminin yerine yakın menzilden `1` yedek `İHA` çıkar.
15. Termal Fişek (`1 CP`): Seçilen `1` uçağını `Devriye Avcısından` koru.
16. Çifte Yem (`1 CP`): Gemine aynı anda `2` adet `Sahte Yem` kur.
17. Aşırı Yükleme (`2 CP`): `Jammer` bu tur hem Füzeyi hem `İHA`'yı durdurur.
18. Mayın Tarlası (`3 CP`): Önündeki ve arkandaki `2` kareye aynı anda gizli `Mayın` bırak.
19. Mayın Temizleme (`1 CP`): Önündeki `4` karedeki tüm gizli mayınları temizle ve `+1` kart çek.
20. Sessiz Fırlatma (`3 CP`): Bu tur attığın `Füze` `Jammer`'ı yok sayar.
21. Yüksek İrtifa Keşfi (`2 CP`): Rakibin bu tur hangi kareye gideceğini ve savunmasını gör.
22. Hızlı İniş Cebi (`2 CP`): Mesafe ne olursa olsun boş bir `Yan Cebe` (`6, 11, 15, 21, 25, 30`) uzaktan destek atıp ödülü kap!
23. İntikam Ateşi (`3 CP`): Gemin `15 HP` altındaysa tüm saldırıların `+2` hasar vurur.
24. Tam Salvo (`4 CP | 2 Müh`): Menzil içindeki silahlardan aynı anda `+1` ekstra `Füze` daha ateşle!
25. Dron Sürüsü (`3 CP`): Dron menzilin içine aynı anda `2` adet `Gizli Mayın` veya `1` `Yüzer Bariyer` bırak.
26. Şamandıra Sabotajı (`2 CP`): Rakibin aktif `1` `İkmal Şamandırasını` patlat ve `+2 CP` çal.
27. Acil Modül Tamiri (`2 CP`): Susturulmuş/hasarlı modülünü aç ve `1` modül yükseltmesinde `2 CP` indirim al.
28. Enkaz Fırlatma (`2 CP`): Önündeki `Batık Enkaz` engelini kaldırıp rakip yöne fırlat (rakip `+1` adım yavaşlar).
29. Çift Dron Keşfi (`1 CP`): Önündeki `8` kareyi ve `2` Yan Cebin içeriğini anında açığa çıkar.
30. İkmal Hattı (`2 CP`): `2v2`'de takım arkadaşına `+3 CP` / `+2 Müh` gönder (Teklide kendine `+2 CP + +1 Müh`).
31. Geri Dönüş Akıntısı (`2 CP`): Rakibi `1` kare geriye, kendini `1` kare ileriye çek.
32. Kalkan Şarjı (`2 CP`): Gemine anında `+4` geçici Güvence Zırhı ekle (tavan `8`).
33. Hedef Kilitleme (`2 CP`): Bu tur `1` `Bombardıman` veya `Füze` vuruşun Güvence Zırhını yok sayar.
34. Yedek Radar (`1 CP`): Rakibin `Jammer`'ı olsa bile bu tur `1` koridor/cebi taramayı başar.
35. Fırtına Kalkanı (`2 CP`): İklim cezasından (`Yoğun Sis / Fırtına`) bu tur muaf ol.
36. Büyük Takviye (`4 CP`): `+3 CP` ve `+3 Mühimmat` aynı anda kazan (`1` kez).

---

## 4B. 5 PROTOTİP / SÜPER SİLAH (DEV ZEPLİN VEYA SV 5+ ÖDÜLÜ)
Sadece `Dev Zırhlı Zeplin` düşürülünce veya Komutan `Sv 5+` olunca ele gelir (`0 CP`, tek kullanımlık):
1. EMP Füzesi: Rakip geminin tüm Modüllerini (`Motor/Radar/Silah`) `1` tur boyunca `Sv 1`'e düşürür ve `3` hasar vurur.
2. Çift Kalkan Jeneratörü: Anında `+8` Güvence Zırhı ve `+4 HP` tamir verir.
3. Plazma Anaforu: Rakip gemiyi `-4` kare geri savurur, önündeki tüm engelleri/mayınları temizler ve `4` hasar vurur.
4. Yörünge Lazeri: Mesafe ve `SAM/Jammer` dinlemeden doğrudan rakip gemiye `7` gerçek hasar vurur!
5. Otonom Ana Gemi Dronu: `3` tur boyunca her tur rakip gemiye `2` hasar vuran yok edilemez destek dronu çıkarır.

---

## 4C. 10 AÇIK DENİZ S.O.S. & ENKAZ İKİLEM KARARI
İlerlerken rastgele açılan `2` seçenekli karar pencereleri:
1. Yanan Müttefik Muhribi S.O.S.: A) `-2 CP` harca, kurtar (`+3 XP`, `+1` Nadir Kart) | B) Enkazı yağmala (`+3 Mühimmat`).
2. Terk Edilmiş Bilim Gemisi: A) Modül verisi al (`1` modül `2 CP` ucuz) | B) Yakıtı çek (`+3 CP`).
3. Kaçakçı Konvoyu: A) Rüşvet al (`+4 CP`, `1` tur Radar kapalı) | B) Baskın yap (`-1` Avcı/2 HP riski, `+1` Prototip şansı).
4. Fırtınada Kaybolan Filo: A) Işıkları yak (`+2` Kart, rakip konumunu görür) | B) Sessiz kal (`+2` Kalkan).
5. Çökmüş Denizaltı: A) Mürettebatı kurtar (`+3 XP`, `+2 HP`) | B) Torpido al (`+4 Mühimmat`).
6. Gizemli Siyah Kutu: A) Şifreyi kır (`-1 CP`, rakibin tüm elini gör) | B) Denize at (`+2 HP` tamir).
7. Korsan Pazarlığı: A) `3 CP` öde (`+5 Mühimmat`) | B) Reddet (`+2 XP`).
8. Arızalı Hava Balonu: A) Tamir et (`-2 Müh`, `2` tur `Radar` ücretsiz) | B) Düşür (`+2 CP`).
9. Eski Cephane Adacığı: A) Dikkatli taşı (`+2 Müh`) | B) Hızlı yükle (`%65` `+5 Müh` / `%35` `-3 HP`).
10. Kutup Işıkları / Manyetik Fırtına: A) Enerji topla (`+3 CP`) | B) Kalkan yükle (`+4` Güvence Zırhı).

---

## 5. ÖRNEK 3 TURLUK SENARYO (`Amiral Demirel` vs `Füze Komutanı`)
- 1. Tur (Kare `1` vs Kare `35` — Mesafe `34`):
  - Amiral: `1 CP` ile `+2` kare ilerler (`Kare 3`) ve `2 CP` ile `Yüzer İkmal Şamandırası` kurar, kalan `2 CP`'yi yedeğe atar.
  - Füze Komutanı: `3 CP, 3 Müh` ile `32` kare menzilli `Gemi Savar Füze` ateşlemeye çalışır ama mesafe `34` olduğu için `1` kare yaklaşır (`Kare 34`) ve `Keşif Dronu` atar!
- 2. Tur (Kare `3` vs Kare `34` — Mesafe `31`):
  - Amiral `Kare 5` → `Kare 6-Cep (Rastgele Cep)` kapısına yürür; Füze Komutanı artık `31` kare menzilden `Füze` ateşler!
- 3. Tur (Kare `6-Cep` vs Kare `32` — Mesafe `26`):
  - Amiral rastgele cebin içinden Terk Edilmiş Yakıt Tankeri (`+3 CP + 1 Kart`) çıkarır; `Motor Sv 2` açıp `4` kare öteye Dronla mayın döşeyerek `Kare 18 Merkez Hava Adası`na doğru yürür!
