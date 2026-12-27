# YILAN BOĞAZI — Tasarım, Görme Engelli Erişilebilirliği & Eylem/Karşıt Metinleri

> Bağlı Motor: `05_hava_operasyon_motor.md`
> Bağlı İçerik: `05a_hava_birimler_kartlar_senaryo.md` | `05b_hava_harita_ve_moduller.md`
> Amaç: Tek dokunuşlu (Tap-Only) erişilebilir arayüz tasarımı ve her eylem/kart/olay sonrası okunan Oyuncu + Karşıt (Rakip) metinleri.

---

## 1. TASARIMSAL AYARLAMALAR & GÖRME ENGELLİ ERİŞİLEBİLİRLİĞİ

### 1.1 Temel Etkileşim Kuralları (Tap-Only)
- Sürükle-bırak (drag-and-drop), zamanlı refleks mini oyunu veya küçük harita pini kesinlikle yoktur. Tüm eylemler tek dokunuş (tap) ile seçilir ve alt barda tek butonla onaylanır.
- Her kart, birim ve kare butonu en az `48x48 dp` dokunma alanına sahiptir; butonlar arası boşluk en az `8 dp` tutulur.
- Renk tek başına bilgi taşımaz: her durum hem renk, hem ikon, hem yazılı etiketle verilir (`[TEHLİKE]`, `[HAZIR]`, `[KİLİTLİ]`, `[MENZİL DIŞI]`).

### 1.2 5 Ana Ekran Akışı
1. Ana Lobi & Masa Başlatıcı (`RoomConfig`):
   - Mod (`1v1 / 2v2`), Harita (`35 / 41`), Tur Limiti (`12 / 16 / 22 / Sınırsız`), Başlangıç `HP/CP/Mühimmat`, İklim ve Küresel Hedef anahtarları, Komutan Seçim/Yasaklama, Kart Yasaklama (max 4), Bot Zorluğu & Kişiliği, Tur Süresi ve Ekran Okuyucu Ek Süresi (`+15 / +30 sn`), Anlatım Detayı (`Kısa / Detaylı`) buradan ayarlanır.
2. Komutan & Görev Seçim Ekranı:
   - 10 Komutan dikey kart listesi halinde sunulur; odaklanınca `Gemi Sınıfı, Başlangıç HP/CP/Müh, Donanım, Pasif, Zayıflık, Sv 6 Ulti, 1. İmza Kartı` sırayla okunur.
   - Seçim sonrası gizli `2` Operasyon Görevi kartı açılır; oyuncu `1` tanesini seçip maça girer.
3. Hazırlık Fazı Ekranı (4 Bloklu TalkBack/VoiceOver Düzeni):
   - Üst Durum Şeridi (Odak 1): `Tur 4 | İklim: Yoğun Sis | Konum: Kare 14 | Rakip: Kare 21 | Mesafe: 7 Kare | Gemi: 26/30 HP | 6 CP | 4 Mühimmat | Sv 3 (12/15 XP)`.
   - Orta Taktik & Çevre Paneli (Odak 2): Yakındaki `Yan Cepler` (`Kare 15 Sol Cep: Açık/Gizli`), aktif `Engeller/Mayınlar`, `Merkez Hava Adası (Kare 18)` sahibi ve HP'si, `Menzilin Yeten Silahlar` listesi.
   - Alt Komut Çubuğu (Odak 3): 4 sabit büyük sekme — `Hareket Seç`, `Saldırı & Savunma`, `Taktik & İmza Kartları`, `Modül & Ada Yükselt`.
   - Onay Çubuğu (Odak 4): Sepetteki harcanan `CP/Müh` özetini okur ve `Operasyonu Başlat` butonuyla fazı kilitler (`Onay` çift dokunuşu).
4. Operasyon Fazı Ekranı (Canlı Sıralı Çözümleme):
   - Harita üzerindeki gemi hareketleri, uçak/füze çarpışmaları, mayın patlamaları ve küresel hedef vuruşları adım adım seslendirilir; `Atla` butonu ile doğrudan `Tur Özeti` kartına geçilebilir.
5. Maç Sonu & İstatistik Ekranı:
   - Kazanan, bitiş sebebi (`HP Sıfırlandı / Tur Sonu Liderliği`), verilen toplam hasar, düşürülen uçak, ele geçirilen `Yan Cep` sayısı ve `Tekrar Oyna / Lobiye Dön` butonları.

### 1.3 TalkBack / VoiceOver Odak Sırası, Kısayollar ve Anlatım Modları
- 2 Parmak Kaydırma Kısayolları (Herhangi bir yerden):
  - 2 Parmak Yukarı: `Mesafe, menzildeki saldırı birimleri ve en yakın Yan Cep bilgisi`.
  - 2 Parmak Aşağı: `Gemi HP, Güvence Zırhı, CP, Mühimmat, Seviye/XP ve Ulti durumu`.
  - 2 Parmak Sola: `Son Operasyon Fazının tam özeti`.
  - 2 Parmak Sağa: `Merkez Hava Adası sahibi/HP'si, aktif İklim ve Komutan Donanımı hazır mı`.
- Anlatım Detayı (`verbosity`):
  - `Kısa Mod`: Sadece sayısal sonuç (`"Füze vurdu: -5 HP. Rakip 21 HP."`).
  - `Detaylı Mod`: Telsiz atmosferi + sayısal sonuç (`"Gemi Savar Füze hedefine kilitlendi ve gövdeyi yardı! Rakip 5 hasar aldı, kalan canı 21 HP."`).
- Ses İpuçları (`AudioCue`) & Dokunsal Titreşim (`Haptic`):
  - `Radar Taraması`: Çift kısa sonar bip + hafif tek titreşim.
  - `Saldırı İsabeti`: Metal patlama efekti + uzun çift titreşim.
  - `SAM / Avcı Engellemesi`: Kilitlenme uyarısı + havada patlama sesi + kısa kesik titreşim.
  - `Mayın Patlaması`: Su altı patlama bası + güçlü üçlü titreşim.
  - `Ada Ele Geçirme / Ulti`: Telsiz anons zili + zafer akoru.

---

## 2. ÇEKİRDEK EYLEM, HARİTA, ADA, MODÜL VE İKLİM METİNLERİ

### 2.1 Birim & Savunma Çözümleme Metinleri (Operasyon Fazı)
1. Gemi Savar Füze:
   - İsabet (Oyuncu): `Füzen savunmayı aştı! Rakip gemiye 5 hasar verdin.`
   - İsabet (Karşıt): `Uyarı! Rakibin Gemi Savar Füzesi gövdeye çarptı, -5 HP hasar aldın.`
   - Jammer/Yem Engeli (Oyuncu): `Füzen elektronik karıştırmaya veya sahte yeme takılıp denize düştü!`
   - Jammer/Yem Engeli (Karşıt): `Savunman başarılı! Gelen düşman füzesini saptırdın, hasar yok.`
2. Hayalet Uçak:
   - İsabet (Oyuncu): `Hayalet Uçak SAM radarını atlatıp hedefi vurdu: 5 hasar!`
   - İsabet (Karşıt): `Hayalet Uçak savunmanı deldi! -5 HP hasar aldın.`
   - Devriye Avcısı Engeli (Oyuncu): `Hayalet Uçağın rakip Devriye Avcısı tarafından düşürüldü.`
   - Devriye Avcısı Engeli (Karşıt): `Devriye Avcın düşman Hayalet Uçağını havada yakalayıp düşürdü!`
3. Ağır Bombardıman:
   - İsabet (Oyuncu): `Ağır Bombardıman filosu hedefi bombaladı: 6 ağır hasar!`
   - İsabet (Karşıt): `Ağır Bombardıman saldırısı! Güverte ağır hasar aldı: -6 HP.`
   - Engelleme (Oyuncu): `Ağır Bombardıman birimin düşman hava savunması tarafından düşürüldü.`
   - Engelleme (Karşıt): `Hava savunman düşman Ağır Bombardımanını düşürdü!`
4. Avcı Filosu:
   - Avcı Çarpışması (Oyuncu): `Avcı Filon rakibin Devriye Avcısını havada düşürdü.`
   - Avcı Çarpışması (Karşıt): `Devriye Avcın düşman Avcı Filosuyla çarpışıp düştü!`
   - Gemiye İsabet (Oyuncu): `Avcı Filon açık hava sahasından geçip 2 hasar vurdu.`
   - Gemiye İsabet (Karşıt): `Düşman Avcı Filosu güverteyi taradı: -2 HP.`
5. Kamikaze İHA Sürüsü:
   - Tam İsabet (Oyuncu): `Kamikaze İHA sürüsü hedefe daldı: 3 hasar!`
   - Tam İsabet (Karşıt): `Yakın menzilden İHA sürüsü çarptı: -3 HP.`
   - SAM Delici Hasar (Oyuncu): `SAM İHA sürünü vurdu ancak parçalar yine de 1 delici hasar verdi.`
   - SAM Delici Hasar (Karşıt): `SAM bataryan İHA sürüsünü vurdu ama 1 delici hasar gövdeye geçti.`
6. Deniz/Hava Mayını:
   - Döşeme (Oyuncu): `Dron ile hedef kareye gizli Mayın bırakıldı.`
   - Döşeme (Karşıt - Gizli): `Yakın sularda kısa bir mekanik ses duyuldu; rakip bir tuzak bırakmış olabilir.`
   - Patlama (Oyuncu): `Rakip gizli Mayınına bastı! 2 hasar aldı ve 1 kare geri savruldu.`
   - Patlama (Karşıt): `Dikkat! Gizli Mayına çarptın! -2 HP hasar aldın ve 1 kare geri itildin.`
7. Yüzer İkmal Şamandırası:
   - Kurulum (Oyuncu): `Yüzer İkmal Şamandırası kuruldu (3 HP). Her tur +1 CP veya +1 Mühimmat sağlayacak.`
   - Kurulum (Karşıt): `Rakip kendi hattında bir Yüzer İkmal Şamandırası konuşlandırdı.`
   - Yıkılma (Oyuncu): `Rakibin İkmal Şamandırasını batırdın! (+1 CP / +1 Mühimmat ikmali kesildi.)`
   - Yıkılma (Karşıt): `Bir Yüzer İkmal Şamandıran düşman ateşiyle batırıldı.`
8. Keşif Dronu:
   - Tarama (Oyuncu): `Keşif Dronu önündeki 5 kareyi ve en yakın Yan Cebi taradı; tespit edilenler haritana işlendi.`
   - Tarama (Karşıt): `Üzerinden yüksek irtifa Keşif Dronu geçti.`
9. Borda Çarpışması (`Mesafe = 0`):
   - Genel (Oyuncu / Karşıt): `Borda Çarpışması! İki gemi aynı karede kafa kafaya çarpıştı; her iki gemi 2 hasar aldı (Zırhlı Kruvazör 1 alır, 3 vurur) ve 1'er kare geri sekti.`

### 2.2 Merkez Hava Adası (`Kare 18`), Küresel Hedefler & Modül Yükseltmeleri
- Merkez Hava Adası Hasarı (Oyuncu / Karşıt): `Merkez Hava Adasına X hasar verildi. Adanın kalan savunma canı: Y HP.`
- Merkez Hava Adası Ele Geçirme (Oyuncu): `Merkez Hava Adası ele geçirildi! Artık Savunansın (Ada 8 HP ile yenilendi, +3 XP kazandın; her tur +2 CP, +1 Müh ve rakibe 1 baskı hasarı).`
- Merkez Hava Adası Ele Geçirme (Karşıt): `Kritik Uyarı! Rakip Merkez Hava Adasını ele geçirdi ve Savunan konumuna geçti.`
- Ada Savunma Yükseltmesi 1 (`Uçaksavar Kulesi - 2 CP`):
  - Oyuncu: `Merkez Adaya Uçaksavar Kulesi kuruldu; ilk gelen uçak saldırısını otomatik düşürecek.`
  - Karşıt: `Rakip Merkez Adaya Uçaksavar Kulesi inşa etti.`
- Ada Savunma Yükseltmesi 2 (`Zırhlı Hangar - 3 CP`):
  - Oyuncu: `Adadaki Zırhlı Hangar tamamlandı (+4 Maksimum Ada HP).`
  - Karşıt: `Merkez Adanın zırhı güçlendirildi (+4 HP).`
- Ada Savunma Yükseltmesi 3 (`Otomatik Mayın Ağı - 2 CP`):
  - Oyuncu: `Kare 17 ve 19 üzerine otomatik Ada Mayın Ağı döşendi.`
  - Karşıt: `Merkez Ada çevresine yeni mayın sinyalleri yayıldı.`
- Büyük İkmal Konvoyu Çıkışı (`5. Tur`):
  - Herkese: `Küresel Hedef! Kare X Yan Cebinde Büyük İkmal Konvoyu (8 HP) belirdi!`
- Büyük İkmal Konvoyu Yıkımı:
  - Oyuncu: `Büyük İkmal Konvoyunu vurdun! +1 Ücretsiz Modül, +1 Taktik Kart, 2 tur +3 CP/+2 Müh ve +3 kare ücretsiz dönüş kazandın.`
  - Karşıt: `Rakip Büyük İkmal Konvoyunu ele geçirdi ve ağır ikmal bonusu kazandı!`
- Dev Zırhlı Zeplin Çıkışı (`9. Tur`):
  - Herkese: `Küresel Hedef! Kare X Yan Cebinde Dev Zırhlı Zeplin (12 HP) gökyüzüne çıktı!`
- Dev Zırhlı Zeplin Yıkımı:
  - Oyuncu: `Dev Zırhlı Zeplini düşürdün! 3 tur +2 Saldırı Hasarı, 1 Süper Prototip ve +3 kare ücretsiz dönüş kazandın.`
  - Karşıt: `Rakip Dev Zırhlı Zeplini düşürdü! Bir Prototip silah ele geçirdi, dikkatli ol.`
- Modül Yükseltmeleri (`Motor / Radar / Silah`):
  - Normal Yükseltme (Oyuncu): `[Modül Adı] Seviye X'e yükseltildi!`
  - Normal Yükseltme (Karşıt): `İstihbarat: Rakip bir gemi modülünü Seviye X'e yükseltti.`
  - Sv 3 Tavan Ödülü (Oyuncu): `Tüm modüllerin zaten Sv 3! Tavan bonusu devreye girdi: +4 HP Onarım, +3 CP ve +2 Mühimmat.`
- İklim Döngüsü Geçişleri:
  - `Açık Gökyüzü`: `İklim Değişti: Açık Gökyüzü! Tüm uçak saldırıları +1 ekstra hasar vurur.`
  - `Yoğun Sis`: `İklim Değişti: Yoğun Sis! Tüm saldırı menzilleri 3 kare kısaldı (min 4).`
  - `Şiddetli Fırtına`: `İklim Değişti: Şiddetli Fırtına! 2 kare hızlanma 2 CP ister ve gizli mayınlar 1 kare sürüklenir.`
  - `Sakin Deniz`: `İklim Değişti: Sakin Deniz! Tüm Gemi Modülü yükseltmeleri 1 CP ucuzladı.`

---

## 3. TÜM 36 TAKTİK KART METİNLERİ (OYUNCU & KARŞIT)

1. Ani Tamir:
   - Oyuncu: `Ani Tamir kullanıldı: Gemin +4 HP onarıldı.`
   - Karşıt: `Rakip gemi güvertede acil onarım yaptı (+4 HP).`
2. Turbo Motor:
   - Oyuncu: `Turbo Motor ateşlendi: Bu tur ekstra +2 kare ileri sıçradın.`
   - Karşıt: `Rakip gemi yüksek hızla beklenmedik şekilde +2 kare yaklaştı.`
3. Acil Geri Çekilme:
   - Oyuncu: `Acil Geri Çekilme: -2 kare geri çekildin ve +2 CP kazandın.`
   - Karşıt: `Rakip gemi manevra yapıp 2 kare geriye çekildi.`
4. Uzun Menzil Yakıtı:
   - Oyuncu: `Uzun Menzil Yakıtı yüklendi: Bu tur tüm uçak ve İHA menzillerin +4 kare uzadı.`
   - Karşıt: `Dikkat! Rakip uçakları ek yakıt tankıyla daha uzağa uçabilir (+4 menzil).`
5. Eskort Koruması:
   - Oyuncu: `Eskort Koruması: Bombardıman filonun yanına ücretsiz 1 Avcı eklendi.`
   - Karşıt: `Rakip Bombardıman filosuna eskort Avcı eşlik ediyor.`
6. Yedek Yakıt:
   - Oyuncu: `Yedek Yakıt aktarıldı: +2 CP kazandın.`
   - Karşıt: `Rakip ek enerji rezervi açtı (+2 CP).`
7. Cephane İkmali:
   - Oyuncu: `Cephane İkmali tamamlandı: +3 Mühimmat kazandın.`
   - Karşıt: `Rakip mühimmat depolarını doldurdu (+3 Mühimmat).`
8. Geri İtme Torpidosu:
   - Oyuncu: `Geri İtme Torpidosu isabet etti: Rakip gemi -2 kare geri itildi.`
   - Karşıt: `Şiddetli torpido şoku! Gemin 2 kare geriye savruldu.`
9. Siber Körlük:
   - Oyuncu: `Siber Körlük uygulandı: Rakibin bu tur Radar taraması kilitlendi.`
   - Karşıt: `Sistem hatası! Radar ekranın bu tur siber saldırıyla kör edildi.`
10. Güçlendirilmiş SAM:
    - Oyuncu: `Güçlendirilmiş SAM aktif: Bataryan bu tur 2 hedefi birden vuracak.`
    - Karşıt: `Rakip SAM bataryası çoklu kilitlenme moduna geçti.`
11. Çelik Güverte:
    - Oyuncu: `Çelik Güverte açıldı: Bu tur gelen ilk hasar 3 azaltılacak.`
    - Karşıt: `Rakip geminin güvertesi kalın zırh plakalarıyla kapatıldı.`
12. Şarapnel Geri Tepmesi:
    - Oyuncu: `Şarapnel Geri Tepmesi hazır: SAM'ın düşürdüğü her uçak rakibe 2 hasar yansıtacak.`
    - Karşıt: `Uyarı: Rakip hava savunması patlayıcı şarapnel başlığına geçti.`
13. Cep Baskını:
    - Oyuncu: `Cep Baskını tetiklendi! Rakip Yan Cepte olduğu için saldırın +3 ekstra hasar vurdu.`
    - Karşıt: `Yan Cepte pusuya düştün! Rakip saldırısı +3 ekstra hasar vurdu.`
14. İkinci Dalga:
    - Oyuncu: `İkinci Dalga hazır: Düşen ilk saldırı biriminin yerine yakın menzilden 1 yedek İHA kalktı.`
    - Karşıt: `İlk saldırıyı düşürdün ama rakip hemen ikinci dalga İHA kaldırdı!`
15. Termal Fişek:
    - Oyuncu: `Termal Fişek ateşlendi: Seçilen uçağın Devriye Avcısından korundu.`
    - Karşıt: `Devriye Avcın termal fişeklere kandı, düşman uçağı hedefe sızdı!`
16. Çifte Yem:
    - Oyuncu: `Çifte Yem konuşlandırıldı: Geminin etrafına 2 adet Sahte Yem kuruldu.`
    - Karşıt (Gizli): `Radarında birden fazla sahte yankı oluşmaya başladı.`
17. Aşırı Yükleme:
    - Oyuncu: `Jammer Aşırı Yüklemesi: Bu tur Jammer hem Füzeyi hem İHA'yı durduracak.`
    - Karşıt: `Rakip elektronik karıştırıcısı tam güçte çalışıyor.`
18. Mayın Tarlası:
    - Oyuncu: `Mayın Tarlası döşendi: Önündeki ve arkandaki 2 kareye gizli Mayın bırakıldı.`
    - Karşıt (Gizli): `Rakip gemi çevresindeki sulara yoğun mayın döşeme sinyali verdi.`
19. Mayın Temizleme:
    - Oyuncu: `Mayın Temizleme başarılı: Önündeki 4 karedeki mayınlar temizlendi ve +1 kart çektin.`
    - Karşıt: `Rakip önündeki sularda mayın taraması yapıp yolu açtı.`
20. Sessiz Fırlatma:
    - Oyuncu: `Sessiz Fırlatma aktif: Bu tur attığın Füze Jammer'ı yok sayacak.`
    - Karşıt: `Dikkat! Jammer kalkanın yaklaşan düşük sinyalli bir füzeyi kilitleyemiyor.`
21. Yüksek İrtifa Keşfi:
    - Oyuncu: `Yüksek İrtifa Keşfi: Rakibin bu tur gideceği kare ve savunması ekrana işlendi.`
    - Karşıt: `Yüksek irtifadan gözetlendin! Rakip bu tur hamleni gördü.`
22. Hızlı İniş Cebi:
    - Oyuncu: `Hızlı İniş Cebi: Uzaktan boş Yan Cebe destek indirip ödülü aldın!`
    - Karşıt: `Rakip uzaktaki boş bir Yan Cebin ödülünü hava ikmaliyle topladı.`
23. İntikam Ateşi:
    - Oyuncu: `İntikam Ateşi devrede! Düşük HP nedeniyle tüm saldırıların +2 hasar vuruyor.`
    - Karşıt: `Yaralı rakip tüm gücüyle saldırıyor (+2 ekstra hasar)!`
24. Tam Salvo:
    - Oyuncu: `Tam Salvo! Menzildeki silahlardan +1 ekstra Füze daha ateşlendi.`
    - Karşıt: `Tam Salvo uyarısı! Rakip ek bir füze daha fırlattı.`
25. Dron Sürüsü:
    - Oyuncu: `Dron Sürüsü gönderildi: Menzilin içine 2 Gizli Mayın veya 1 Yüzer Bariyer bırakıldı.`
    - Karşıt (Gizli): `Düşman dronları orta hatta tuzak bıraktı.`
26. Şamandıra Sabotajı:
    - Oyuncu: `Şamandıra Sabotajı: Rakibin 1 İkmal Şamandırası patlatıldı ve +2 CP çaldın!`
    - Karşıt: `Sabotaj! İkmal Şamandıran patlatıldı ve rakip 2 CP çaldı.`
27. Acil Modül Tamiri:
    - Oyuncu: `Acil Modül Tamiri: Susturulan modül açıldı ve sonraki modül yükseltmesi 2 CP ucuzladı.`
    - Karşıt: `Rakip hasarlı gemi sistemlerini hızla onardı.`
28. Enkaz Fırlatma:
    - Oyuncu: `Enkaz Fırlatma: Önündeki Batık Enkaz kaldırılıp rakip yöne atıldı (rakip +1 adım yavaşlar).`
    - Karşıt: `Önüne sürüklenen enkaz nedeniyle hareketin 1 adım yavaşladı!`
29. Çift Dron Keşfi:
    - Oyuncu: `Çift Dron Keşfi: Önündeki 8 kare ve 2 Yan Cebin içeriği açığa çıktı.`
    - Karşıt: `Rakip keşif dronları haritanın geniş bir bölümünü taradı.`
30. İkmal Hattı:
    - Oyuncu: `İkmal Hattı kuruldu: Takım arkadaşına +3 CP/+2 Müh (Teklide kendine +2 CP/+1 Müh) aktarıldı.`
    - Karşıt: `Rakip filo lojistik ikmal desteği aldı.`
31. Geri Dönüş Akıntısı:
    - Oyuncu: `Geri Dönüş Akıntısı: Rakip 1 kare geriye çekilirken sen 1 kare ileri kaydın.`
    - Karşıt: `Akıntı yönü değişti: 1 kare geriye sürüklendin, rakip 1 kare yaklaştı.`
32. Kalkan Şarjı:
    - Oyuncu: `Kalkan Şarjı: Gemine anında +4 geçici Güvence Zırhı eklendi.`
    - Karşıt: `Rakip geminin etrafında enerji kalkanı (+4 Zırh) parladı.`
33. Hedef Kilitleme:
    - Oyuncu: `Hedef Kilitleme: Bu tur Bombardıman veya Füze vuruşun Güvence Zırhını yok sayacak.`
    - Karşıt: `Lazer hedefleme tespit edildi! Kalkanların bu vuruşu durduramayabilir.`
34. Yedek Radar:
    - Oyuncu: `Yedek Radar çalıştı: Jammer engeline rağmen hedef bölge tarandı.`
    - Karşıt: `Jammer'ın aşıldı; rakip yedek radarla sinyal aldı.`
35. Fırtına Kalkanı:
    - Oyuncu: `Fırtına Kalkanı: Bu tur iklim cezasından tamamen muafsın.`
    - Karşıt: `Rakip gemi kötü hava koşullarından etkilenmeden ilerliyor.`
36. Büyük Takviye:
    - Oyuncu: `Büyük Takviye geldi: +3 CP ve +3 Mühimmat kazandın!`
    - Karşıt: `Rakibe büyük ikmal konvoyundan acil +3 CP ve +3 Mühimmat ulaştı.`

---

## 4. KOMUTAN DONANIMLARI (10), ULTİLER (10) & İMZA KARTLARI (20)

### 4.1 10 Özel Donanım Tetiklenme Metinleri
1. Güverte Katapultu (Amiral): `Güverte Katapultu hazır! Bu tur 1 Avcı Filosu ücretsiz (0 CP) kalktı.` / Karşıt: `Rakip katapulttan ücretsiz ek Avcı kaldırdı.`
2. Çoklu İHA Rampası (Aras): `Çoklu İHA Rampası aktif: Bu tur 3 adet İHA sürüsü aynı anda havalandı.` / Karşıt: `Gökyüzü İHA dolu! Rakip tek turda 3 sürü birden yolladı.`
3. Termal Gizleme Kaplaması (Hayalet): `Termal Gizleme Kaplaması ilk füze darbesini yarıya düşürdü.` / Karşıt: `Füzen termal kaplamaya çarptı ve sadece yarı hasar verebildi.`
4. Otomatik Yakın Savunma CIWS (SAM Generali): `CIWS devreye girdi: Gelen İHA saldırısından 1 hasar otomatik silindi.` / Karşıt: `Rakibin yakın savunma topu İHA hasarını 1 azalttı.`
5. Sahte Sinyal Vericisi (Siber): `Sahte Sinyal Vericisi rakibin Radar Taramasını yanılttı!` / Karşıt: `Radar verin manipüle edilmiş olabilir; sahte savunma okundu.`
6. Dikey Fırlatma Silosu (Füze): `Dikey Fırlatma Silosu açıldı: Aynı turda 2 Füze birden ateşlendi.` / Karşıt: `Çift füze fırlatma uyarısı! Rakip aynı anda iki füze ateşledi.`
7. Sonar Gürültü Maskesi (Abiss): `Sonar Gürültü Maskesi aktif: Su altı ilerlemen rakip radarına yakalanmadı.` / Karşıt: `Su altında sessiz bir hareketlilik var ama radar yakalayamıyor.`
8. Paratoner Reaktörü (İklim): `Paratoner Reaktörü Şiddetli Fırtınadan +1 ekstra CP üretti.` / Karşıt: `Rakip gemi fırtına enerjisini toplayıp +1 CP kazandı.`
9. Reaktif Yan Zırh (Zırhlı): `Reaktif Yan Zırh yakın menzil darbesinden +1 hasarı emdi.` / Karşıt: `Rakibin reaktif zırhı yakın vuruşunun etkisini azalttı.`
10. Kancalı Rampa (Korsan): `Kancalı Rampa ateşlendi: Yan Cepten çıkarken ücretsiz +1 kare ileri zıpladın!` / Karşıt: `Korsan gemisi Yan Cepten fırlayıp ekstra +1 kare yaklaştı.`

### 4.2 10 Sv 6 Ulti Metinleri
1. Filo Kalkanı (Amiral): `ULTİ — Filo Kalkanı! +6 HP onarıldı ve bu tur tüm gelen hasar yarıya indi.` / Karşıt: `Rakip Amiral Filo Kalkanını açtı (+6 HP ve yarı hasar)!`
2. Sürü Kıyameti (Aras): `ULTİ — Sürü Kıyameti! Haritanın her yerinden 3 ücretsiz Kamikaze İHA hedefe daldı!` / Karşıt: `Sürü Kıyameti! Üzerine 3 dalga Kamikaze İHA yağıyor!`
3. Görünmez Baskın (Hayalet): `ULTİ — Görünmez Baskın! Bu tur tüm saldırıların SAM ve Avcıları yok sayıyor.` / Karşıt: `Görünmez Baskın uyarısı! Hava savunman bu tur hedefleri göremiyor!`
4. Demir Kubbe (SAM Generali): `ULTİ — Demir Kubbe! Bu tur gemine gelen tüm saldırılar sıfırlandı.` / Karşıt: `Rakip Demir Kubbeyi kapattı; bu tur tüm saldırıların boşa gitti!`
5. Tam Karartma (Siber): `ULTİ — Tam Karartma! Rakibin Jammer, Radar ve Taktik Kartları 1 tur kilitlendi.` / Karşıt: `Tam Karartma! Tüm elektronik sistemlerin ve kartların 1 tur kilitlendi!`
6. Kıyamet Salvosu (Füze): `ULTİ — Kıyamet Salvosu! Jammer'ı delen 8 ağır füze hasarı vuruldu ve rakip -2 kare itildi!` / Karşıt: `Kıyamet Salvosu isabet etti! -8 HP hasar ve 2 kare geri savrulma!`
7. Derin Torpido (Abiss): `ULTİ — Derin Torpido! Hava savunmasını atlayan 7 su altı hasarı vuruldu!` / Karşıt: `Su altından Derin Torpido vurdu! Hava savunman işe yaramadı: -7 HP.`
8. Süper Tayfun (İklim): `ULTİ — Süper Tayfun! Rakip -3 kare geri savruldu ve tüm aktif savunmaları silindi!` / Karşıt: `Süper Tayfun koptu! 3 kare geri savruldun ve tüm savunmaların dağıldı!`
9. Ana Top Ateşi (Zırhlı): `ULTİ — Ana Top Ateşi! Engellenemeyen 9 topçu hasarı rakip gövdeyi yardı!` / Karşıt: `Ana Top Ateşi! Engellenemeyen 9 ağır topçu hasarı aldın!`
10. Büyük Yağma (Korsan): `ULTİ — Büyük Yağma! Rakipten 3 CP, 3 Mühimmat ve 1 kart çaldın!` / Karşıt: `Büyük Yağma! Korsanlar 3 CP, 3 Mühimmat ve elinden 1 kartını çaldı!`

### 4.3 20 Komutan İmza Kartı Metinleri
1. Amiral Sancağı: `Amiral Sancağı çekildi: Modüllerin 2 tur boyunca 1 seviye üstte sayılır.` / Karşıt: `Rakip Amiral Sancağını açtı; gemi sistemleri geçici olarak güçlendi.`
2. Sancak Onarımı: `Sancak Onarımı: +4 HP tamir ve +2 Güvence Zırhı kazandın.` / Karşıt: `Rakip gövdeyi +4 HP onarıp +2 zırh ekledi.`
3. Otonom Sürü: `Otonom Sürü aktif: İHA'ların bu tur SAM ateşinden etkilenmeyecek.` / Karşıt: `Uyarı: Düşman İHA'ları SAM radarından kaçacak şekilde programlandı.`
4. Yedek Batarya: `Yedek Batarya: Patlayan her İHA başına +1 CP geri kazandın.` / Karşıt: `Rakip düşen İHA enkazlarından enerji geri kazanıyor.`
5. Radar Körü: `Radar Körü: 2 tur boyunca rakibin Radar ve Mayın tespiti çalışmayacak.` / Karşıt: `Radar ve mayın sensörlerin 2 tur boyunca kör edildi!`
6. Gölge Sızması: `Gölge Sızması: Hayalet Uçağın bu tur +2 ekstra hasar vurdu.` / Karşıt: `Hayalet Uçak kritik noktaya sızdı (+2 ekstra hasar)!`
7. Çifte Batarya: `Çifte Batarya kuruldu: 2 tur boyunca kalıcı 1 ekstra SAM bataryan aktif.` / Karşıt: `Rakip güvertesinde ekstra kalıcı SAM bataryası yükseldi.`
8. Kale Kilidi: `Kale Kilidi: Bu tur sabit durarak +5 Güvence Zırhı kazandın.` / Karşıt: `Rakip gemi demir atıp +5 Güvence Zırhıyla savunmaya kapandı.`
9. Sinyal Klonu: `Sinyal Klonu: Rakibin 1 Taktik Kartının kopyası eline eklendi.` / Karşıt: `Veri kopyalama tespit edildi: Rakip bir kartını klonladı.`
10. Veri Sızıntısı: `Veri Sızıntısı: Rakip bu tur cp_bank kullanamaz ve -2 CP kaybetti.` / Karşıt: `Veri Sızıntısı! Banka rezervin kilitlendi ve -2 CP kaybettin.`
11. Taktik Başlık: `Taktik Başlık: Füzen Jammer'ı deldi ve rakibin 1 modülünü susturdu!` / Karşıt: `Taktik Başlık Jammer'ı deldi! Bir modülün geçici olarak susturuldu.`
12. Cephe Doldurma: `Cephe Doldurma: +4 Mühimmat kazandın.` / Karşıt: `Rakip cephane asansörlerini doldurdu (+4 Mühimmat).`
13. Sessiz Mayın Ağı: `Sessiz Mayın Ağı: Rakip önüne 2 görünmez mayın döşendi.` / Karşıt (Gizli): `Önündeki sularda hafif akustik dalgalanma hissedildi.`
14. Acil Dalış: `Acil Dalış: Gemin suya gömüldü; Bombardıman ve Avcı saldırılarından 0 hasar aldın.` / Karşıt: `Rakip gemi acil dalışa geçti; uçak saldırıların suya çarptı (0 hasar)!`
15. Yıldırım Koridoru: `Yıldırım Koridoru: Rakipten gelen uçaklar -2 eksik hasar vurdu.` / Karşıt: `Uçakların elektrik yüklü fırtınada sarsıldı (-2 hasar).`
16. Fırtına İtkisi: `Fırtına İtkisi: Sen +2 adım ilerlerken rakip -1 adım geriye itildi.` / Karşıt: `Ters rüzgar dalgası seni 1 kare geri itti, rakip 2 kare ilerledi.`
17. Çelik Gövde: `Çelik Gövde: Bu tur en fazla 4 hasar alırsın ve +3 HP onarım kazandın.` / Karşıt: `Zırhlı Kruvazör kalın gövde kilidini kapattı (+3 HP).`
18. Ağır Baraj: `Ağır Baraj ateşlendi: Yakın menzilden 5 topçu hasarı vurdun!` / Karşıt: `Ağır topçu barajı isabet etti: -5 HP.`
19. Korsan Kancası: `Korsan Kancası atıldı: Rakibin 1 aktif savunmasını çaldın!` / Karşıt: `Korsan Kancası güverteye takıldı! Bir savunma birimin çalındı.`
20. Ganimet Payı: `Ganimet Payı: Rakip son turda Yan Cepe girdiği için +3 CP ve +2 Mühimmat kopyaladın.` / Karşıt: `Korsan gözcüleri Yan Cep ganimetini kopyaladı (+3 CP/+2 Müh).`

---

## 5. 5 PROTOTİP, 10 YOL OLAYI, 10 S.O.S. İKİLEMİ & 10 GÖREV METİNLERİ

### 5.1 5 Prototip / Süper Silah Metinleri
1. EMP Füzesi: `Prototip — EMP Füzesi vurdu! Rakip tüm modüller 1 tur Sv 1'e düştü ve 3 hasar aldı.` / Karşıt: `EMP Füzesi patladı! Tüm modüllerin 1 tur Sv 1'e düştü ve -3 HP.`
2. Çift Kalkan Jeneratörü: `Prototip — Çift Kalkan Jeneratörü aktif: +8 Güvence Zırhı ve +4 HP tamir.` / Karşıt: `Rakip Prototip Kalkan Jeneratörünü açtı (+8 Zırh, +4 HP)!`
3. Plazma Anaforu: `Prototip — Plazma Anaforu! Rakip -4 kare geri savruldu, engeller temizlendi, 4 hasar!` / Karşıt: `Plazma Anaforu! 4 kare geri savruldun ve -4 HP hasar aldın.`
4. Yörünge Lazeri: `Prototip — Yörünge Lazeri ateşlendi! Savunma tanımayan 7 gerçek hasar vurdun!` / Karşıt: `Uzaydan Yörünge Lazeri indi! Savunmasız 7 gerçek hasar aldın!`
5. Otonom Ana Gemi Dronu: `Prototip — Otonom Ana Gemi Dronu kalktı: 3 tur boyunca her tur 2 hasar vuracak.` / Karşıt: `Yok edilemez Otonom Ana Gemi Dronu üzerinde uçuyor (-2 HP/tur).`

### 5.2 10 Yol & Deniz Olayı Metinleri (Ortak Anons)
1. Yoğun Fırtına: `Yol Olayı — Yoğun Fırtına: Bu tur tüm gemiler en fazla 1 kare ilerleyebilir; SAM isabeti yarıya düştü.`
2. Ters Akıntı: `Yol Olayı — Ters Akıntı: Merkeze daha yakın olan öndeki gemi 1 kare geri itildi.`
3. Terk Edilmiş Yakıt Sandığı: `Yol Olayı — Terk Edilmiş Yakıt Sandığı: Bu tur en az 2 kare ilerleyen oyuncu +2 CP kazanır.`
4. Güneş Patlaması: `Yol Olayı — Güneş Patlaması: Bu tur Jammer ve Sahte Yem devre dışı kaldı.`
5. Açık Gök: `Yol Olayı — Açık Gök: Devriye Avcıları bu tur 2 uçağı birden düşürebilir.`
6. Kuyruk Rüzgarı: `Yol Olayı — Kuyruk Rüzgarı: Tüm uçakların menzili bu tur +3 kare uzadı.`
7. Kayıp Cephane: `Yol Olayı — Kayıp Cephane: İki gemi de bu tur ekstra +2 Mühimmat buldu.`
8. Sis Perdesi: `Yol Olayı — Sis Perdesi: 10+ kare mesafeden atılan Füzeler 2 eksik hasar vurur.`
9. Acil Yardım Sinyali: `Yol Olayı — Acil Yardım Sinyali: Sağlığı düşük olan gemi +3 HP onarım aldı.`
10. Kararsız Mayın Bölgesi: `Yol Olayı — Kararsız Mayın Bölgesi: Kare 11–15 arasına otomatik 1 sahipsiz mayın düştü.`

### 5.3 10 Açık Deniz S.O.S. & Enkaz İkilemi Sonuç Metinleri
1. Yanan Müttefik Muhribi:
   - A (Kurtar): `Muhribi kurtardın (-2 CP): +3 XP ve +1 Nadir Kart kazandın.` / Karşıt (Gizli): `Rakip açık denizde bir S.O.S. sinyaline yanıt verdi.`
   - B (Yağmala): `Enkaz yağmalandı: +3 Mühimmat aldın.`
2. Terk Edilmiş Bilim Gemisi:
   - A (Modül Verisi): `Bilim verisi indirildi: Sonraki modül yükseltmen 2 CP ucuz.`
   - B (Yakıt Çek): `Yakıt tankları boşaltıldı: +3 CP kazandın.`
3. Kaçakçı Konvoyu:
   - A (Rüşvet): `Kaçakçılarla anlaştın: +4 CP kazandın ama 1 tur Radarın kapalı.`
   - B (Baskın): `Konvoya baskın yaptın: Risk sonrası ganimet ve Prototip şansı açıldı.`
4. Fırtınada Kaybolan Filo:
   - A (Işıkları Yak): `Işıklar yakıldı: +2 Kart çektin ama rakip bu tur konumunu gördü.` / Karşıt (A): `Ufukta sinyal ışığı parladı: Rakibin tam konumu Kare X olarak görüldü!`
   - B (Sessiz Kal): `Sessiz geçiş: +2 Güvence Zırhı kazandın.`
5. Çökmüş Denizaltı:
   - A (Kurtar): `Mürettebat kurtarıldı: +3 XP ve +2 HP onarım.`
   - B (Torpido): `Torpido deposu alındı: +4 Mühimmat.`
6. Gizemli Siyah Kutu:
   - A (Şifre Kır): `Siyah kutu kırıldı (-1 CP): Rakibin elindeki tüm kartlar açığa çıktı.` / Karşıt (A): `Şifreli telsiz sinyallerin dinlendi!`
   - B (Denize At): `Tehlikeli kutu imha edildi: +2 HP onarım.`
7. Korsan Pazarlığı:
   - A (Öde): `Korsanlara 3 CP ödendi: +5 Mühimmat teslim alındı.`
   - B (Reddet): `Pazarlık reddedildi, mürettebat morali arttı: +2 XP.`
8. Arızalı Hava Balonu:
   - A (Tamir Et): `Balon tamir edildi (-2 Müh): 2 tur ücretsiz Radar taraması aktif.`
   - B (Düşür): `Balon parçalandı: +2 CP geri dönüşüm.`
9. Eski Cephane Adacığı:
   - A (Dikkatli Taşı): `Güvenli yükleme: +2 Mühimmat.`
   - B (Hızlı Yükle): `Hızlı yükleme sonucu: Ya +5 Mühimmat kazandın ya da patlamadan -3 HP aldın.`
10. Kutup Işıkları / Manyetik Fırtına:
    - A (Enerji): `Manyetik enerji toplandı: +3 CP.`
    - B (Kalkan): `Manyetik kalkan yüklendi: +4 Güvence Zırhı.`

### 5.4 10 Komutan Operasyon Görevi Tamamlanma Metinleri
1. Mayın Tuzağı: `Görev Tamamlandı — Mayın Tuzağı! +4 CP ve +2 XP kazandın.` / Karşıt: `Rakip bir Operasyon Görevini tamamladı (+4 CP).`
2. Cep Kaşifi: `Görev Tamamlandı — Cep Kaşifi! +1 Ücretsiz Modül Yükseltmesi kazandın.` / Karşıt: `Rakip Yan Cep görevini tamamlayıp gemisini yükseltti.`
3. Ada Hakimi: `Görev Tamamlandı — Ada Hakimi! +5 HP onarım ve +3 Mühimmat kazandın.` / Karşıt: `Rakip Ada Hakimi görevini bitirip +5 HP onarıldı.`
4. Göklerin Efendisi: `Görev Tamamlandı — Göklerin Efendisi! +3 XP ve +1 Taktik Kart kazandın.` / Karşıt: `Rakip hava savunma görevini tamamladı.`
5. Sessiz Sızma: `Görev Tamamlandı — Sessiz Sızma! +3 CP ve +2 Mühimmat kazandın.` / Karşıt: `Rakip Hayalet sızma görevini tamamladı.`
6. Blöf Ustası: `Görev Tamamlandı — Blöf Ustası! +4 CP ve +1 Kart kazandın.` / Karşıt: `Rakip aldatma görevini tamamlayıp ek kaynak aldı.`
7. Tam Donanım: `Görev Tamamlandı — Tam Donanım! Rakip gemiye anlık 4 füze hasarı vuruldu!` / Karşıt: `Rakip Tam Donanım görevini bitirdi ve sana anlık 4 füze hasarı vurdu!`
8. Konvoy Avcısı: `Görev Tamamlandı — Konvoy Avcısı! +4 XP ve +4 HP onarım kazandın.` / Karşıt: `Rakip Konvoy Avcısı görevini tamamladı.`
9. Yakın Çarpışma: `Görev Tamamlandı — Yakın Çarpışma! +4 Mühimmat kazandın.` / Karşıt: `Rakip yakın menzil görevini tamamlayıp cephane aldı.`
10. Şamandıra Ağı: `Görev Tamamlandı — Şamandıra Ağı! +5 HP onarım ve +3 CP kazandın.` / Karşıt: `Rakip Şamandıra Ağı görevini tamamladı.`
