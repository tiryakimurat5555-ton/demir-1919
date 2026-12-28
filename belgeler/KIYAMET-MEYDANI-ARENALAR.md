# KIYAMET MEYDANI — 5 Arena Zemini, Faz Olayları & Kırılabilir Parçalar

> Bağlı Motor: `07_tapinak_takibi_motor.md`
> Kapsam: 7 Dinamik Arena (Normal + Platform + 5 Özel Mekan) | 8 Arena Çevre Olayı | Parça Kırma Etkileri

---

## 1. 7 ARENA ZEMİNİ VE DETAYLI MEKAN ÖZELLİKLERİ

1. Çatlak Sütunlar Arenası (Klasik Taş Arena):
   - Zemin & Fizik: Dengeli taş zemin (`0` kayma, standart `Stamina` yenilenmesi).
   - Etkileşimli Nesneler: Arenada `3` adet kırılabilir taş sütun (`Sol`, `Orta`, `Sağ`) bulunur. Kahraman `Sola/Sağa Adım` ile sütunun arkasına geçerse Boss'un düz menzilli saldırılarını sütun emer (`2` darbede sütun yıkılır ve etrafa `20 AoE` taş hasarı saçar!).
   - Karakter Etkisi: `Bazalt Yıkıcı` yıkılan sütun taşlarını toplayıp `+15` Karanlık Enerji kazanır; `Güneş Muhafızı` sütun arasında `Parry` yapınca yankı nedeniyle `+50 ms` ekstra pencere alır.
   - 3D Ses İmzası: Uzun taş salon yankısı (`reverb`), sütun çatırtısı ve yıkılış gümbürtüsü.

2. Kızgın Ocak (Lavlı Mağara Arenası):
   - Zemin & Fizik: Sıcak zemin nedeniyle `Stamina` dolumu `%15` yavaştır, ancak yükselen sıcak hava akımı tüm karakterlerin `Havada Kalma (Hang-Time)` süresini `+0.3 sn` uzatır!
   - Etkileşimli Nesneler: `Faz 2`'den itibaren rastgele bir sektör (`Sol / Orta / Sağ`) `5 sn` lavla kaplanır (`saniyede 8 hasar`); ek olarak arenada `2` adet Lav Gayzeri vardır — Kahraman `Zıpla` ile gayzerin üstüne çıkarsa anında `2.0 sn` yükseğe fırlar.
   - Karakter Etkisi: `Kül Kanatlı` burada `+10%` ateş hasarı alır; `Kök Bilgesi` pasifi sayesinde lav zemininden hasar yemez.
   - 3D Ses İmzası: Sürekli alçak lav fokurdama bası + gayzer püskürme ıslığı (stereo pan ile hangi tarafın lavlandığı duyulur).

3. Camlaşmış Sırt (Buzul & Kaygan Arena):
   - Zemin & Fizik: Kaygan buz zemini! `Sola/Sağa Adım` mesafesi `%30` daha uzun kayar (geniş alan saldırılarından kaçmak kolaylaşır), ancak durup yön değiştirme `0.15 sn` gecikir; `Kırağı Nişancısı` saldırıları `+15%` ekstra yavaşlatır.
   - Etkileşimli Nesneler: Tavandan `3` adet Buz Sarkıtı sarkar; Kahraman veya Boss `AoE` Alan Etkili Vuruş yaptığında sarkıtlar düşer (`Boss`'un altındaysa `45` hasar ve `1.5 sn` sersemletme!).
   - Karakter Etkisi: `Ayaz Pençesi` buzda ekstra enerji kazanır; havada süzülen karakterler (`Çark Ustası`, `Kum Saati Kâhini`) buz kaymasından hiç etkilenmez.
   - 3D Ses İmzası: Kristal buz çatırtısı, kayma sürtünme sesi ve soğuk rüzgar uğultusu.

4. Yıldırım Düzlüğü (Fırtına Arenası):
   - Zemin & Fizik: Islak taş zemin + yüksek statik enerji — hem `Ulti` hem `Karanlık Enerji` dolumu `%20` daha hızlıdır!
   - Etkileşimli Nesneler: Arenanın `Sol` ve `Sağ` köşesinde `2` adet Paratoner Sütunu bulunur; her `16 sn`'de bir yıldırım düşmeden `1.8 sn` önce o bölgede elektrik cızırtısı çalar. Boss'u paratoner yakınına çekip yıldırım yemesini sağlarsan Boss `-55 HP` alır ve `Zırh` parçası hasar görür!
   - Karakter Etkisi: `Bulut Yırtan` fırtınada `+10%` hızlı saldırır; `Çark Ustası` yıldırımdan `+25 Stamina` şarj olur.
   - 3D Ses İmzası: Yağmur perdesi, uzaktan gök gürültüsü ve düşüş öncesi keskin elektrik cızırtısı.

5. Fısıldayan Sıkılık (Büyülü Orman Arenası):
   - Zemin & Fizik: Yumuşak toprak ve kökler — `Eğil / Geri Çekil` manevrası `+15%` hızlıdır ve düşüş/iniş hasarını azaltır.
   - Etkileşimli Nesneler: Arenanın kenarlarında her `15 sn`'de bir rastgele `Şifa Mantarı` (`+25 HP`) veya `Güç Çiçeği` (`+30 Ulti` / `+30 Enerji`) açar ve parlak zil sesiyle yerini belli eder; ayrıca `1` adet `Asılı Sarmaşık` üzerinden geçerek `1.2 sn` havada sallanılabilir!
   - Karakter Etkisi: `Kök Bilgesi` ve `Gece Yürüyeni` burada `+10%` ekstra bekleme süresi hızı kazanır; `Kül Kanatlı` ateş saldırılarıyla sarmaşıkları yakabilir.
   - 3D Ses İmzası: Yaprak hışırtısı, rüzgar, kuş/böcek ambiyansı ve mantar/çiçek parıltı çanı.

6. Normal Arena (Saf Turnuva & Düello Alanı):
   - Zemin & Fizik: Tamamen düz taş meydan — kayma, yavaşlama veya ekstra hava akımı yoktur; tüm statlar birebir taban değerinde çalışır.
   - Etkileşimli Nesneler: Yok (lav, yıldırım, sütun veya yerden şifa mantarı çıkmaz).
   - Amaç: Çevre şansı olmadan %100 saf karakter, `Parry`, adım manevrası ve parça kırma becerisini test etmek isteyenler için standart arena.
   - 3D Ses İmzası: Temiz açık alan akustiği (`0` çevre gürültüsü — tüm odak Boss'un saldırı yönü ve `Parry` parlama sesindedir).

7. Yüzen Platformlar Arenası (2 Katlı Platform Haritası):
   - Zemin & Katman Yapısı: Alt ana zemine ek olarak `Sol` ve `Sağ` bölgede `2` adet yüksek taş platform bulunur (`Zıpla` ile çıkılır, `Eğil` ile aşağı inilir). Platform üstündeyken yerden gelen alçak süpürme ve zemin şok dalgaları sana işlemez!
   - Etkileşimli Risk & Mekanik: Boss platforma `2` kez vurursa veya aynı platformda `10 sn` kesintisiz durulursa platform titremeye başlar ve `3 sn` sonra çöküp `4 sn` sonra tekrar yükselir.
   - Karakter Etkisi: `Havada Kalma` süresi `>= 1.3 sn` olanlar (`Çark Ustası`, `Kum Saati Kâhini`, `Kırağı Nişancısı`, `Gece Yürüyeni`) iki platform arasında yere inmeden havadan süzülerek geçebilir!
   - 3D Ses İmzası: Platformdayken adım sesi daha tiz ve rüzgarlı duyulur; platform çökmeden `3 sn` önce o taraftan keskin taş gıcırtısı uyarısı gelir.

---

## 2. 8 RASTGELE ARENA OLAYI (`Faz 2` VE `Faz 3` TETİKLERİ)
1. Tavan Çökmesi: Arenanın orta bölgesine kaya düşer (`Sol` veya `Sağ`'a kaç).
2. Ses Yankısı Patlaması: `6 sn` boyunca tüm `Parry` pencereleri `+100 ms` uzar ve kritik hasar artar!
3. Karanlık Sis: Boss `4 sn` gizlenir, sadece nefes ve ayak sesiyle yeri takip edilir.
4. Şok Dalgası Fırtınası: Arka arkaya `2` kez `Zıpla` gerektiren yer dalgası gelir.
5. Enerji Taşkını: İki tarafın da `Ulti / Enerji` dolumu `8 sn` boyunca `2×` hızlanır.
6. Yer Sarsıntısı: Zemin `3 sn` titrer, dengesini kaybeden tarafın sonraki saldırısı `-20%` vurur.
7. Kutsal Işık Sütunu: Arenada `1` güvenli nokta parlar; içinde duran Kahraman `4 sn` boyunca `+8 HP/sn` yeniler.
8. Kırık Zemin: Yakın mesafe `3 sn` tehlikeli hale gelir, uzak mesafeye çekilmek gerekir.

---

## 3. PARÇA KIRMA SİSTEMİ ETKİLERİ
- `Zırh` Parçası Kırılırsa: Boss kalıcı olarak `+25%` fazla hasar alır (`metal/taş kırılma sesi`).
- `Saldırı Uzvu` Kırılırsa: Boss'un en ağır süpürme saldırısı maç sonuna kadar kapanır (`kükreme + çatırtı`).
- `Enerji Çekirdeği` Kırılırsa: Boss'un `Öfke Ultisi` bekleme süresi `2×` uzar!
