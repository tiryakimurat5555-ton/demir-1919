# PATRON AVI — Gerçek Zamanlı Dikey Mafya & Baskın Motoru

> Tür: Gerçek Zamanlı Asimetrik Kuşatma, Sızma & Açık Çatışma
> Oyuncu Modu: `1v1` (Patron vs Baskın Timi) | `vs_bot` | `2v2 / 3v3` (Çoklu Ekip)
> Bağlı Dosyalar: `13a_on_bina_ve_alanlar.md` | `13b_ekip_silahlar_patlayicilar_ve_teknoloji.md` | `13c_denge_metinler_ve_ses_haritasi.md`

---

## 1. ANA KONSEPT & KAZANMA KOŞULLARI
- İki Asimetrik Taraf:
  - `Büyük Mafya (Savunan)`: `10` binalı şehir bölgesini `Otomatik Taretler`, `Keşif/Saldırı Dronları`, `Predator İHA`, `Zırhlı Kapılar` ve tuzaklarla uzaktan korur; bizzat ise `1` binada `Patron` olarak saklanır (tehlike anında `Yeraltı Tüneli` veya `Zırhlı Araç` ile başka sağlam binaya kaçabilir).
  - `Gözü Kara Ekip (Saldıran)`: Sınırlı cephane, fırlatılabilir patlayıcılar, `Siper` ve süreli `Taktik Kalkan` ile binaları parçalayıp `Patron`'u açık çatışmaya zorlar.
- Kazanma & Kaybetme:
  - `Gözü Kara Ekip Kazanır`: `Patron` (`240 HP`, `Yelek` ile `320`) indirildiğinde veya `2v2 / 3v3`'te tüm Mafya ekibi (`Patron + Korumalar`) ortadan kalktığında oyun biter! (Ana Malikane yıkılsa bile `Patron` hayattaysa oyun devam eder.)
  - `Büyük Mafya Kazanır`: Belirlenen süre (`8 / 10 / 12 dakika`) boyunca `Patron` hayatta kalırsa VEYA saldıran ekibin tamamı ortadan kalkarsa (`1v1`'de Baskın Timi `3` operatör hakkına sahiptir; `3`'ü de düşerse Mafya kazanır).
  - `2v2 / 3v3` Savunma Ekibi: `1 Patron` (`240 HP`) + `1–2 Mafya Koruması` (`160 HP`); korumalar düşse bile `Patron` yaşadıkça maç devam eder.

---

## 2. DİKEY EKRAN ERİŞİLEBİLİRLİK MODELİ (`TAP-ONLY`, BASILI TUTMA YOK)
Dikey (portrait) ekranda TalkBack jestleriyle (`iki parmak dokun/kaydır`) çakışmaması için çift parmak basılı tutma veya küçük nişan tuşları yoktur. Ekran `3` sabit bloktan oluşur:
1. Üst Blok — `10 Bina & 4 Alan Seçici` (Tek Dokunuşla Otomatik Hareket):
   - `10` binadan birine dokunulduğunda o binanın `4` alanı açılır: `Ön Cephe`, `Çatı`, `İç Salon`, `Bodrum`.
   - Hedef alana tek kez dokunulduğunda karakter otomatik yürümeye başlar (`2.5–10.0 sn` geçiş; kulaklıkta ayak sesi akar). Yürürken `Taktik Kalkan` açılabilir, `Siper Al` ile yürüyüş duraklatılabilir veya yarı yolda başka alana dokunup rota iptal/değişimi yapılabilir! Mafya oyuncusu ise `10` binaya yürümeden uzaktan `Taret / Drone / Predator` yollar; yalnızca `Patron` kaçış/pusu için geçiş yapar (`Tünel / Zırhlı Araç` kaçışı `18 sn` bekleme sürelidir — sonsuz ping-pong yok!).
2. Orta Blok — `Anlık Tehdit & Sabit Hedef Kilidi` (`Sticky Target-Lock`, Piksel Nişanı Yok):
   - Yalnızca bulunulan alandaki (ve `Otel Çatısı / Uzun Tüfek` menzilindeki) aktif hedefler (`Saldırı Dronu`, `Otomatik Taret`, `Zırhlı Kapı`, `Yıkılabilir Duvar`, `Patron / Tetikçi`) listelenir; tek dokunuşla kilitlenir.
   - Yeni tehdit alana girdiğinde mevcut liste sırası kaymaz (en alta eklenir + sesli bildirim verir); kilitli hedef düştüğünde sistem sonraki en yakın tehdide geçer.
3. Alt Blok — `4` Büyük Başparmak Aksiyon Tuşu (`>= 56 dp`) + `1` Döngü Tuşu:
   - `1. Siper Al / Çık` (tek dokunuşla aç-kapa; açıkken mermi hasarını `%65` keser ama hareket durur).
   - `2. Taktik Kalkan` (`3 sn` aktif | `14 sn` bekleme | `120` Can | Operatör başına maçta max `5` kez — açıkken ateş/patlayıcı atılmaz!).
   - `3. Ateş Et` (seçili silaha göre anlık atış; cephane sınırlıdır!).
   - `4. Patlayıcı / Eşya At` (elindeki aktif `Molotof`, `C4`, `Flaş`, `Roket`, `EMP`).
   - `Silah / Eşya Değiştir` tuşuyla tek dokunuşla cephane/eşya döngüsü yapılır (`20` tuş ekrana yığılmaz).
4. Hızlı Çift Parmak Kaydırma Jestleri (`Oyun İçi Doğrudan Dokunma Alanı` — `4` Büyük Tuşla Yedekli):
   - `Çift Parmak Sağa / Sola`: `4` yuva (`Silah 1–2 / Eşya 1–2`) arasında anında geçiş yapar.
   - `Çift Parmak Aşağı`: Ekranın neresinde olursan ol anında `Siper Al` tetikler.
   - `Çift Parmak Yukarı`: Anında `Taktik Kalkan` açar (beklemedeyse `Siperden Çık` / `Şarjör Yenile` yapar).
   - `Çift Parmak Çift Dokunuş` (`2v2 / 3v3` Takım Sinyali): Tüm takıma anlık konum, can ve destek sinyali yollar.

---

## 3. YIKILABİLİR ALANLAR, CEPHANE SINIRI & AÇIK ÇATIŞMA
- Yıkım vs Sağlam Ele Geçirme (`5 sn` Merkez Kontrolü — Asimetrik Denge): Saldıran ekip ister binayı dışarıdan (`C4 / Roket / LMG`) tamamen yıkıp kalıcı harabe bırakır, ister savunmaları temizleyip merkezini `5 sn` tutarak sağlam ele geçirir. Ele geçirilen binada Mafya'nın teknolojisi kapanır ve saldıran tarafa yalnızca anlık ikmal/boost bonusu verilir (ek şarjör, zırh/kalkan tamiri, tek seferlik tarama pingsi — Mafya'nın `Predator` veya kalıcı drone sistemi saldırana geçmez!). Savunan Mafya merkezi geri temizleyip `5 sn` tutarsa bina eski işlevine döner.
- Savunan İnfaz Ödülü (Denge Kilidi): Büyük Mafya bir saldıran operatörü etkisiz hale getirdiğinde (`1v1`'de `3` haktan `1`'i veya `2v2/3v3`'te `1` üye düştüğünde) tüm teknoloji beklemeleri `-6 sn` kısalır, Patron maksimum canına (`240 / 320 HP` tavan) kadar `+40 HP` iyileşir ve hasarlı bir bina `+60` acil onarım kazanır!
- Duvar Zırh Katsayısı: Her binadaki `Ön Cephe / Çatı / İç Salon / Bodrum` alanlarının kendi duvar dayanıklılığı vardır (`Sağlam -> Hasarlı -> Yıkık/Açık`). Normal mermiler beton duvarlara `%25` hasar vurur (`LMG` ve `Zırh Delici` `%50`, `C4` ve `Roket` `%100` tam yıkım vurur); böylece binalar tek şarjörde kırılmaz. Duvar yıkıldığında içerde gizlenen taret, drone istasyonu veya saklanan `Patron` açıkta kalır!
- Harita Yerleşimi & Başlangıç Noktaları (Rastgele Şehir Düzeni): `Patron Malikanesi` (`Arka Hat` merkez) dışında kalan diğer `9` bina her maç başında `Ön Sokak`, `Orta Meydan` ve `Arka Hat` noktalarına rastgele dağılır! `Patron` her zaman `Patron Malikanesi`'nden başlar; `Gözü Kara Ekip` ise her maç başında `Malikane`'ye en uzak rastgele bir dış giriş noktasından (`7.5–10.0 sn` mesafe) oyuna girer.
- Mesafe & Genişletilmiş Şehir Ölçeği (`10` Bina + `3` Açık Cadde Hattı: `Ön Sokak`, `Orta Meydan`, `Arka Hat`): Bina içi alan geçişi `2.5 sn` (`Çatı Kancası` `1.5 sn`), komşu bina geçişi `5.0 sn`, çapraz/orta bina geçişi `7.5 sn`, uzak uç bina geçişi `10.0 sn` sürer (`Zırhlı Araç` veya `Yeraltı Tüneli` `5.5 sn`). Uzun cadde geçişlerinde (`5.0–10.0 sn`) saldıran ekip açıkta sayılır ve `Predator / Uzun Tüfek / Saldırı Dronu` tehdidine karşı `Taktik Kalkan` veya yakın sokak siperi kullanır!
- Sonsuz Mermi Yok (`Cephane Disiplini` & Şarjör Yenileme): Saldıran ekip her silah ve patlayıcıda sınırlı cephaneyle başlar. Şarjör değiştirme `1.4–3.2 sn` sürer (değiştirirken ateş edilmez); tüm şarjörler bittiğinde `Cephanelik` sandığından veya `Liman Antreposu` kasasından ikmal gerekir.
- Açık Çatışma Fazı: `Patron`'un bulunduğu alanın duvarları yıkıldığında veya iki taraf aynı alana girdiğinde doğrudan Açık Çatışma başlar (`Yakın Mesafe Pompalı / Taramalı / Kalkan Kırma / Flaş Bombası` zamanlaması).
