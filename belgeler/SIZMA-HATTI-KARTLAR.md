# SIZMA HATTI — Timler, Kartlar & Tuhaf Sinerji Matrisi

> Bağlı Motor: `08_kusatma_rotasi_motor.md`
> Ana Mekanik: Tek başına zayıf veya işlevsiz görünen kartların başka kartlarla birleşip beklenmedik sonuçlar üretmesi!

---

## 1. 4 SALDIRAN TİMİ & 4 SAVUNAN KOMUTANI
- Saldıran Timleri:
  1. `Sessiz Sızma Timi` (`28 HP | 5 CP`): Tehdit artışı `%25` az; `Gürültü Köpüğü` ve `Sessiz Fünye` ile başlar.
     - Benzersiz Mekanik (`Havalandırma Atlayışı`): Maçta `2` kez önündeki sağlam duvarı veya mayınlı kareyi pas geçip doğrudan bir sonraki satıra atlar; aktif `Havalandırma Fanı` varsa `3 HP` hasar alır.
  2. `İstihkam Yıkım Timi` (`34 HP | 5 CP`): Yapılara `+5` ekstra `Direnç` hasarı; `Termal Kesici` ile başlar (ağır patlamalar `+5 Tehdit`).
     - Benzersiz Mekanik (`Çift Yükleme`): `2` tur bekleme ile elindeki `2` yıkım/kesici kartını aynı odaya tek hamlede bağlar; `+10` ekstra `Direnç` vurur ve odayı `1` seviye düşürür (`+10 Tehdit`).
  3. `Siber Kırıcı Tim` (`28 HP | 6 CP`): Her `3` turda `1` odayı ücretsiz tarar; `Kısa Devre` ve `Hurda Mıknatısı` ile başlar.
     - Benzersiz Mekanik (`Sistem Devralma`): `3` turda `1` kez bir odadaki elektronik sistemi (taret/kamera/lazer) veya mekanik/sinyal kilidini (`Çift Kilit`, `Ray Makası`, `Dinamit Hattı` dahil) `2` tur devre dışı bırakır ya da kendi lehine çevirir.
  4. `Kimya & Basınç Timi` (`30 HP | 5 CP`): Kendi tetiklediği patlamalardan `0` hasar alır; `Su Sızıntısı` ve `Basınç Valfi` ile başlar.
     - Benzersiz Mekanik (`Uzak Kimya Kapsülü`): Her tur `1` kare ileriden hedef odaya su, gaz veya pas sıçratabilir; odaya girmeden `[ISLAK]` ya da `[GAZLI]` etiketi bırakıp sinerji tetikler.
- Savunan Komutanları:
  1. `Gözetim Subayı`: `+1` ücretsiz `Optik Kamera` ile başlar; yakalanan hamleler `+10` ekstra `Tehdit` verir.
     - Benzersiz Mekanik (`Çapraz Kilit Taraması`): Her `3` turda `1` kez aynı satırdaki `2` odayı birden tarar; Saldıran oradaysa konumu açığa çıkar ve sonraki tur hedef kartı `%50` ekstra vurur.
  2. `Tahkimat Mühendisi`: Tüm duvar yükseltmeleri (`Sv 1 -> Sv 2 -> Sv 3`) `1 CP` ucuzdur; `Ana Çekirdek` `48 Direnç`.
     - Benzersiz Mekanik (`Acil Bölme Duvarı`): Maçta `2` kez yıkılan veya `Direnç <= 10` kalan bir odaya tek turda `15 Direnç` geçici çelik perde örer (aynı kareye art arda `2` tur örülemez).
  3. `Tuzak & Kimya Uzmanı`: `Basınçlı Yakıt Tankı` ve `Havalandırma Fanı` ile başlar; sinerji tuzakları kurar.
     - Benzersiz Mekanik (`Ters Tepki Aşısı`): `2` tur bekleme ile kurduğu gaz/yakıt/basınç tuzağının tepkisini tersine çevirir; Saldıran kimya kartı atsa bile patlama Saldıranın karesine seker.
  4. `Acil Müdahale Komutanı`: `6 CP` ile başlar; `Tehdit >= 50` olunca her tur `+1 CP` ekstra kazanır.
     - Benzersiz Mekanik (`Hızlı Karşı Baskın`): `Tehdit >= 40` olunca aktifleşir; `3` turda `1` kez Saldıranın kanadına baskı uygular (Saldıran ya `1` kare geri çekilir ya `5 HP` kaybeder).

---

## 2. KART KİMYASI: "İŞLEVSİZDEN ÇILGIN SİNERJİYE" (`12` TUHAF ETKİLEŞİM)
Oyuncuların eline gelen rastgele kartlar odalardaki etiketlerle (`[ISLAK]`, `[GAZLI]`, `[KÖPÜKLÜ]`, `[ZIRHLI]`, `[ELEKTRİKLİ]`) birleşince şu sonuçlar doğar:

1. `Su Sızıntısı` (Tek başına `0` hasar!) + `Lazer / Taret / EMP`:
   - Tek başına işe yaramayan su sızıntısı, elektrikli bir odaya atılırsa kısa devre patlaması yaratır: o odadaki tüm elektronikler kalıcı patlar ve odaya `-25 Direnç` vurur!
2. `Gürültü Köpüğü` (`Tehdit` azaltır) + `Termal Duvar` veya `Alevli Tuzak`:
   - Köpük yüksek ısıyı anında soğutup duvarı kırılganlaştırır (sonraki kesici `2×` vurur!).
3. `Gürültü Köpüğü` + `Havalandırma Fanı` (Savunan kartı):
   - Savunan odaya fan kurduysa köpük anında dağılır — Saldıranın köpük kartı tamamen işlevsiz kalır!
4. `Hurda Mıknatısı` (Tek başına `0` hasar!) + `Otomatik Taret` veya `Kırık Devre`:
   - Mıknatıs taretin namlusunu saptırır: taret 2 tur boyunca Savunanın kendi yan odasına ateş eder (`Dost Ateşi`)!
5. `Paslı Vana` (Tek başına sadece `5` hasar!) + `Basınçlı Yakıt Tankı`:
   - Vana sıkışıp tankı aşırı şişirir; sonraki tur Savunan odaya girerse veya Saldıran tek bir `Kıvılcım` atarsa dev zincirleme patlama (`-35 Direnç` + komşu odaya `-15`) olur!
6. `Kıvılcım Fişeği` (Tek başına sadece `+5 Tehdit` veren zayıf ışık!) + `Gaz Sızıntısı` veya `Kuru Ot/Kablo`:
   - Normalde hiçbir hasarı olmayan fişek, gazlı odada ani alev topuna dönüşüp odayı `30 Direnç` eritir!
7. `Sahte Sinyal` + `Sahte Çekirdek` (Savunan ikilisi):
   - İki kart ayrı ayrı orta düzey blöftür; aynı anda oynanırsa Saldıranın taramasında `2` tur boyunca gerçek ve sahte çekirdek yer değiştirmiş gibi görünür!
8. `Akım Yüklemesi` (Savunan jeneratör kartı) + Saldıranın `Siber Sızma`:
   - Jeneratörü hızlandırmak isterken Saldıran siber sızma atarsa fazla akım Saldıranın `CP` havuzuna akar (Saldıran `+3 CP` çalar)!
9. `Ses Bombası` (Normalde `Tehdit +15`!) + `Yankılı Çelik Oda`:
   - Savunan odayı çelikle güçlendirdiyse ses içeride yankılanıp Savunanın `Kamera / Devriye` ekibini `2` tur sağır eder (sensör çalışmaz)!
10. `Ağır Zırh Plakası` (`+20 Direnç`) + `Gevşek Zemin` / `Denge Takozu` Eksikliği:
    - Savunan aynı odayı `Sv 3` aşırı ağırlaştırırsa zemin taşıyamaz — Saldıran bir `Takoz / Payanda` kesince oda kendi ağırlığından çöker!
11. `Sıvı Nitrojen` (`0` hasar!) + `Takviye Çelik Kapı`:
    - Çeliği dondurup cam gibi kırılgan yapar; sıradan `1 CP`lik `Çekiç / Kesici` bile kapıyı tek vuruşta kırar!
12. `Tuzak Yemi` (Tek başına `0` etki!) + `Mayın Tarayıcı`:
    - Saldıran mayın temizlemeye çalışırken yeme basarsa temizleyici patlar (`Saldıran -4 HP`, tüm temizleme boşa gider)!

---

## 3. RASTGELE SALDIRAN & SAVUNAN KART HAVUZU (`26` SALDIRAN + `37` SAVUNAN)
- Saldıran (`22` Kart — Yaklaşma, Kimya, Siber & Yıkım):
  - Yaklaşma/Yoklama: `Keşif Dronu`, `Uzaktan EMP`, `Sinyal Karıştırıcı`, `Duman Atışı`, `Hızlı Sızma`, `Sahte İhbar`, `Mayın Tarayıcı`, `Gizli Tünel`.
  - Kimya/Tuhaf Tetikleyiciler: `Su Sızıntısı`, `Gürültü Köpüğü`, `Hurda Mıknatısı`, `Kıvılcım Fişeği`, `Sıvı Nitrojen`, `Ses Bombası`.
  - Doğrudan Sabotaj: `Kamera Körleyici`, `Kripto Çözücü`, `Termal Kesici`, `Sessiz Fünye`, `Ağır Fünye`, `Basınç Valfi`, `Denge Takozu`, `Son Darbe Patlayıcısı`.
  - Saha Birim Arketipleri (`4` Kart): `Öncü Kırıcı Bot`, `Sahte Yem Dronu`, `Kablo Sızma Botu`, `Kalkan Taşıyıcı`.
- Savunan (`37` Kartlık Geniş Sabit Havuz — Rastgele Gelir, Tüm Komplekslerle Entegre Olur):
  - Zorunlu Kaynak Üniteleri (`2`): `Güç Jeneratörü (+2 CP/tur, elektronikleri besler)`, `Malzeme Deposu (+1 Malzeme/tur, Sv 2/3 & araçları besler)`.
  - Oda İnşa & Duvar Yükseltme (`10`): `Optik Kamera`, `Kripto Kapı`, `Termal Duvar`, `Otomatik Taret`, `Yakıt Tankı`, `Radar Çanağı`, `Sahte Çekirdek`, `Duvar Güçlendirme (+15 Direnç, 1 Malzeme)`, `Sv 2/3 Modül Yükseltmesi (1 Malzeme)`, `Çelik Kaplama (1 Malzeme)`.
  - Yeraltı & Kazı Önlemleri (`3`): `Sismik Kazı Sensörü` (tünel kazısını `2` kare öteden yakalar, `+20 Tehdit`), `Beton Taban Plakası` (odanın altından tünel kazılmasını tamamen engeller), `Yeraltı Basınç Mayını` (alttan çıkan Saldırana `-7 HP` patlar).
  - Hava & Uzak Tarama Önlemleri (`3`): `Hava Savunma Bataryası` (Saldıranın `Keşif Dronu` ve `Hava İkmal`'ini düşürür), `Savunma Jammer'ı` (uzaktan `EMP` ve taramaları saptırır), `Gözcü Dron Ağı` (dış hattı sürekli tarayan savunma dronu).
  - İzleyiciler, Nöbetçiler & Askeri Araçlar (`5`): `Zırhlı Devriye Aracı` (dış hatta `2` kareyi gezer, `-6 HP + +18 Tehdit`), `Gece Nöbetçi Timi` (bina içi komşu `2` odayı aynı anda gözler), `Akustik / K9 İzleyici` (`Duman` ve `Sessiz Fünye` içindeki Saldıranı yakalar!), `Keskin Nişancı Kulesi` (açık karedeki Saldırana `-5 HP`), `Mobil Zırhlı Taşıyıcı — APC` (yıkılan yapının önüne geçip `25 Direnç` siper olur, `1 Malzeme`).
  - Yapı Koruma & Sinerji Önlemleri (`8`): `Yalıtım Zırhı` (`[ISLAK]` kısa devreyi engeller), `Acil Köpük Söndürücü` (kıvılcım/patlama sinerjisini `1` kez iptal eder), `Takviye Payanda` (`[AĞIR YÜK]` çöküşünü engeller), `Kalkan Jeneratörü` (`1` Kaynak Ünitesini veya Çekirdeği `2` tur korur), `Yedek Çekirdek` (`4 CP + 2 Malzeme`, maçta `1` kez `20 Direnç` ikincil çekirdek kurar; `Ana Çekirdek` yıkılınca devreye girer), `Havalandırma Fanı`, `Gaz Sızıntısı Tuzağı`, `Akım Yüklemesi`.
  - Anlık Pusu & Tepki (`6`): `Yol Mayını`, `Devriye Kaydır`, `Acil Kilit`, `Sahte Sinyal`, `Havan Atışı (1 Malzeme)`, `Tuzak Yemi`.

---

## 4. BİRİM ARKETİPLERİ (`4` SALDIRAN + `6` SAVUNAN) & 2'Lİ / 3'LÜ ETKİLEŞİMLER

### 4.1 Saldıran Saha Birim Arketipleri (Max `2` Aktif Birim)
1. `Öncü Kırıcı Bot` (`10 HP | 3 CP`): Ana timin `1–2` kare önünde yürür; yol mayınlarını üstüne çekip temizler ve kapılara `+12` ön darbe vurur.
2. `Sahte Yem Dronu` (`6 HP | 2 CP`): Farklı kanattan ilerler; Savunanın `Radar` ve `Keskin Nişancı` atışlarını üstüne çeker.
3. `Kablo Sızma Botu` (`8 HP | 2 CP`): Elektronik modüllere (`Jeneratör`, `Sunucu`, `Taret`) yapışıp `2` tur verimini yarıya düşürür.
4. `Kalkan Taşıyıcı` (`14 HP | 3 CP`): Ana timle aynı karede yürür; `Havan` ve `Taret` hasarını kendi üstüne alır (`1` kare hız sınırı).

### 4.2 Savunan Birim & Araç Arketipleri
- `Zırhlı Devriye Aracı` (`16 HP`), `Gece Nöbetçi Timi` (`10 HP`), `Akustik / K9 İzleyici` (`8 HP`), `Keskin Nişancı Kulesi` (`12 Direnç`), `Mobil Zırhlı Taşıyıcı — APC` (`25 Direnç`), `Gözcü Dron Ağı` (`6 HP`).

### 4.3 2'li ve 3'lü Birim–Oda–Kart Etkileşimleri (İyi / Kötü / Nötr)
- 3'lü İyi Kombo (`Saldıran`): `Su Sızıntısı` + `Kablo Sızma Botu` + `Uzaktan EMP` -> Bot elektriği suya iletir; hedef oda ve komşu `1` oda birden çift kısa devre yer (`-22 Direnç` ana oda, `-12 Direnç` yan oda + `2` tur felç).
- 3'lü İyi Kombo (`Savunan`): `Beton Taban Plakası` + `Akustik / K9 İzleyici` + `Gece Nöbetçi Timi` -> Tünel kazısı betona çarpınca ses verir, K9 yakalar, Nöbetçi pusu atar (`-8 HP + +28 Tehdit`).
- 2'li Kötü Etkileşim (`Saldıran Hatası`): `Kalkan Taşıyıcı` + `[ISLAK]` veya `Gevşek Zemin` odası -> Ağır bot çamura/zemine saplanıp `1` tur kımıldayamaz!
- 2'li Kötü Etkileşim (`Savunan Hatası`): `Akustik / K9 İzleyici` + `[GAZLI]` veya `Asit Püskürtücü` odası -> K9 birimi gaz/asitli odaya giremez, girerse devre dışı kalır.
- 3'lü Geri Tepen Etkileşim (`Savunan`): `Zırhlı Devriye Aracı` + `Yakıt Tankı` + `Kıvılcım` -> Devriye yakıt sızıntılı odada ateş ederse tankı patlatır (araç `-8 HP`, oda `-20 Direnç`).
- Nötr (Etkileşimsiz): `Nötrleştirici Duş` odasında `Su Sızıntısı` ve `Hurda Mıknatısı` hiçbir ekstra tepkime üretmez, düz çalışır.
