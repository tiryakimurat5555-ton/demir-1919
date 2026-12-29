# SIZMA HATTI — Tasarım, Erişilebilirlik & Sinerji Anons Metinleri

> Bağlı Motor: `08_kusatma_rotasi_motor.md` | Tam Metin: `08e_tum_etkilesim_ve_durum_metinleri.md` | Ses & UI Yönergesi: `08f_ses_verisi_ve_tasarim_yonergesi.md`

---

## 1. TASARIM & GÖRME ENGELLİ ERİŞİLEBİLİRLİĞİ (TAP-ONLY)
- Sürükle-bırak yok; tüm butonlar en az `48×48 dp`. Renk tek başına bilgi taşımaz; her odanın durumu metin etiketiyle okunur (`Oda 3: Taret Sv 2 | Duvar 30 | [ISLAK]`).
- 4 Bloklu TalkBack/VoiceOver Ekranı:
  1. Üst Durum Şeridi (Odak 1): `Tur 6/18 | Konum: Bina 2A (Sol Orta) | Saldıran HP: 26/30 | Tehdit: 35/100 | Çekirdek: 40 | Savunan: 4 CP, 2 Malzeme`.
  2. Orta Izgara & Etiket Paneli (Odak 2): Yaklaşma durumu ve `3×4` binadaki açık kareler (`1B: Kripto Kapı Sv 2 | 2A: Güç Jeneratörü [ISLAK] | 4B: Ana Çekirdek`).
  3. Alt Komut Çubuğu (Odak 3): `Hareket Seç (İleri/Geri/Sol/Sağ)`, `Kart Oyna (İnşa/Kaynak/Yükselt veya Yoklama/Sabotaj)`, `Operasyonu Başlat`.
  4. Onay & Sesli Operasyon Raporu (Odak 4): Seçilen hamleyi kilitler; iki taraf da onaylayınca ses efektleri (`adım/kazı -> sabotaj/EMP -> sinerji tepkimesi -> taret/alarm`) sırayla çalar ve ardından Karşılıklı Tur Raporu (`Tur X Özeti`, gizli hamleleri ifşa etmeden sadece duyulan/tetiklenen sonuçları okuyarak) sunulup yeni tura geçilir.
- 2 Parmak Kısayolları:
  - 2 Parmak Yukarı: `Konumun, bina girişine mesafe ve açık oda etiketleri`.
  - 2 Parmak Aşağı: `HP, Tehdit, CP ve Çekirdek durumu`.
  - 2 Parmak Sola: `Son Operasyon Fazı ve tetiklenen kart kimyası raporu`.
  - 2 Parmak Sağa: `Tim / Komutan pasifi ve aktif Saha Olayı`.

---

## 2. İNŞA, YÜKSELTME & 12 TUHAF SİNERJİ ANONS METİNLERİ

### 2.1 Oda İnşa, Kaynak Ünitesi & Yükseltme Metinleri
- Kaynak Ünitesi Kuruldu: `Kare [2A/2C]'ye [Güç Jeneratörü / Malzeme Deposu] kuruldu (+2 CP / +1 Malzeme üretimi başladı)!` / Saldıran: `Bina kanadından jeneratör/vinç çalışma sesi geliyor.`
- Kaynak Ünitesi Yıkıldı: `Jeneratör/Depo patlatıldı! Savunanın tur başı üretimi düştü — elektronik savunmalar risk altında!` / Savunan: `KRİTİK KAYIP! Kaynak üniten yıkıldı, üretim düştü!`
- Oda İnşa (`Sv 1`): `Kare [X]'e [Modül Adı] inşa edildi!` / Saldıran (Gizli): `Bina içinden yeni inşaat sesi geldi.`
- Modül / Duvar Yükseltme (`Sv 2 / Sv 3`): `Kare [X] Seviye [2/3]'e yükseltildi (+15 Direnç)!` / Saldıran: `Kare [X] tarafında zırh kaynak sesleri duyuluyor.`
- Yedek Çekirdek Kuruldu & Devreye Girdi: Savunan: `Kare [X]'e Yedek Çekirdek (20 Direnç) bağlandı!` / Saldıran (Ana Çekirdek yıkıldığında): `Ana Çekirdek çöktü ancak bina içinden yedek çekirdek akımı devreye girdi!`

### 2.2 12 "İşlevsizden Çılgın Sinerjiye" Tepkime Metinleri
1. `Su Sızıntısı + Elektronik (Kısa Devre)`:
   - Saldıran: `SİNERJİ — KISA DEVRE! İşlevsiz su sızıntısı elektrikli odayı patlattı (-25 Direnç, tüm sistemler felç)!`
   - Savunan: `KRİTİK ARIZA! Odadaki su sızıntısı taret/lazerleri kısa devre yaptı (-25 Direnç)!`
2. `Gürültü Köpüğü + Termal Duvar`:
   - Saldıran: `SİNERJİ — TERMAL ÇATLAK! Köpük ısıyı emdi, termal duvar kırılganlaştı (sonraki kesim 2x)!`
   - Savunan: `Köpük termal duvarın zırhını zayıflattı!`
3. `Gürültü Köpüğü + Havalandırma Fanı (İşlevsiz Kalma)`:
   - Saldıran: `BOŞA GİTTİ! Savunanın fanı köpüğü dağıttı — köpük işlevsiz kaldı!`
   - Savunan: `Havalandırma fanı Saldıranın köpüğünü anında dağıttı!`
4. `Hurda Mıknatısı + Otomatik Taret (Dost Ateşi)`:
   - Saldıran: `SİNERJİ — DOST ATEŞİ! Mıknatıs namluyu çevirdi, taret Savunanın yan odasını vuruyor!`
   - Savunan: `UYARI! Mıknatıs yüzünden kendi taretin yan odana ateş ediyor!`
5. `Paslı Vana + Basınçlı Yakıt Tankı`:
   - Herkese: `SİNERJİ — ZİNCİRLEME PATLAMA! Sıkışan vana yakıt tankını patlattı (-35 Direnç + yan odaya -15)!`
6. `Kıvılcım Fişeği + Gaz Sızıntısı`:
   - Herkese: `SİNERJİ — ALEV TOPU! Zararsız fişek gazlı odayı tutuşturdu (-30 Direnç)!`
7. `Sahte Sinyal + Sahte Çekirdek`:
   - Savunan: `SİNERJİ — ÇİFTE BLÖF! Gerçek ve sahte çekirdek Saldıranın radarında 2 tur yer değiştirdi!`
   - Saldıran (Tarama): `Çekirdek konumu Oda [X] olarak tarandı (yanıltma ihtimali!).`
8. `Akım Yüklemesi + Siber Sızma`:
   - Saldıran: `SİNERJİ — ENERJİ HIRSIZLIĞI! Fazla akım senin havuzuna aktı (+3 CP çaldın)!`
   - Savunan: `Siber sızma yüksek akımı çaldı — Saldıran +3 CP kazandı!`
9. `Ses Bombası + Yankılı Çelik Oda`:
   - Saldıran: `SİNERJİ — AKUSTİK KÖRLÜK! Çelik odada yankılanan ses sensörleri 2 tur sağır etti!`
   - Savunan: `Çelik odadaki yankı sensörleri ve devriyeyi 2 tur kör etti!`
10. `Sv 3 Ağır Zırh + Denge Takozu Eksikliği`:
    - Herkese: `SİNERJİ — KENDİ AĞIRLIĞIYLA ÇÖKÜŞ! Aşırı yüklenen oda takoz kesilince çöktü!`
11. `Sıvı Nitrojen + Takviye Çelik Kapı`:
    - Saldıran: `SİNERJİ — CAM GİBİ ÇELİK! Donmuş kapı tek darbede kırılmaya hazır!`
    - Savunan: `Sıvı nitrojen çelik kapıyı dondurup kırılganlaştırdı!`
12. `Tuzak Yemi + Mayın Tarayıcı`:
    - Savunan: `SİNERJİ — YEM PATLADI! Saldıranın tarayıcısı boşa gitti (-4 HP)!`
    - Saldıran: `Mayın tararken Tuzak Yemine bastın (-4 HP)!`
13. `Birim & Oda 2'li/3'lü Etkileşimleri`:
    - `Çift Kısa Devre` (`Su + Kablo Botu + EMP`): `3'LÜ KOMBO! Kablo botu akımı suya iletti, ana oda -22, yan oda -12 Direnç aldı ve 2 tur felç oldu!`
    - `Beton + K9 + Nöbetçi Pusu`: `3'LÜ PUSU! Beton tabana çarpan tünelciyi K9 duydu, Nöbetçi yakaladı (-8 HP, +28 Tehdit)!`
    - `Saplanan Kalkan Taşıyıcı`: `KÖTÜ ETKİLEŞİM! Kalkan Taşıyıcı ıslak/gevşek zemine saplandı (1 tur hareketsiz)!`
    - `Gazlı Odada K9`: `KÖTÜ ETKİLEŞİM! K9 birimi gaz/asitli odada devre dışı kaldı!`
    - `Devriye Dost Patlaması`: `GERİ TEPTİ! Devriye ateş açınca yakıt tankı patladı (-8 HP araç, -20 Direnç oda)!`
14. `4+4 Benzersiz Tim & Komutan Mekanik Metinleri`:
    - `Havalandırma Atlayışı`: `Sessiz Sızma Timi havalandırmadan sızıp ön odayı atladı!`
    - `Çift Yükleme`: `İstihkam Timi iki patlayıcıyı birleştirip duvarı yardı!`
    - `Sistem Devralma`: `Siber Tim odadaki kilidi/tareti hackleyip kendi lehine çevirdi!`
    - `Uzak Kimya Kapsülü`: `Kimya Timi uzaktan odaya [ISLAK/GAZLI] kapsül fırlattı!`
    - `Çapraz Kilit Taraması`: `Gözetim Subayı iki odayı birden taradı, Saldıranın yeri açığa çıktı (sonraki hedef kartı %50 ekstra)!`
    - `Acil Bölme Duvarı`: `Tahkimat Mühendisi oda önüne 15 Direnç geçici çelik bölme çekti!`
    - `Ters Tepki Aşısı`: `Kimya Uzmanı atılan kapsülü ters çevirdi!`
    - `Hızlı Karşı Baskın`: `Acil Müdahale Komutanı kanat baskısı başlattı (1 kare geri çekilme veya -5 HP)!`

### 2.3 Genel Saha Olayları & Maç Sonu
- `10` Saha Olayı: `Saha Olayı — [Elektrik Kesintisi / Nemli Gece / Güçlü Rüzgar / Statik Fırtına / Gece Devriyesi / Açık Hava İkmali / Tahkimat / Gevşek Zemin / Yüksek Alarm / Düşük Görüş]!`
- Maç Sonu: `SESSİZ ÇÖKERTME` / `ÜS ÇÖKERTİLDİ` (Saldıran Zaferi) | `TEHDİT 100 — BÖLGE KUŞATILDI` / `ÜS SAVUNULDU` (Savunan Zaferi).

### 2.4 Kare Seslendirme Kuralları (Boş vs. Yapı Kurulu Kare)
- Boş Kareler (Sadece İsim): Üzerinde yapı veya tuzak bulunmayan karelerde ekstra ortam sesi çalmaz; TalkBack yalnızca net kare adını okur (`Kare 5 — Servis Yolu`, `2B — Boş Orta Koridor`, `3A — Boş İç Geçit`).
- Yapı Kurulmuş Bina Kareleri (Tam Seslendirme): Bir yapı, kaynak ünitesi veya savunma modülü kurulan kareler hem kompleks dokusuna göre zemin adım sesi hem de yapıya özel ortam sesi çalar:
  - Enerji & Siber Yapılar (`Güç Jeneratörü`, `Kripto Kapı`, `Radar`): Trafo uğultusu, röle tıkırtısı ve metal ızgara adımı.
  - Depo & Tahkimat Yapıları (`Malzeme Deposu`, `Çelik Kaplama`, `Bölme Duvarı`): Ağır beton yankısı, vinç/zincir sesi ve çelik kapı kilidi.
  - Kimya & Basınç Yapıları (`Yakıt Tankı`, `Havalandırma Fanı`, `Gaz/Su Modülü`): Boru tıslaması, fan pervanesi uğultusu ve nemli zemin adımı.
  - Kompleks Zemin Dokusu: Seçilen komplekse göre (`Liman`da ıslak ahşap iskele, `Maden`de çakıl/ray, `Kule`de cam/çelik kat, `Kale`de taş zemin) yalnızca kurulu karelerde aktifleşir.
