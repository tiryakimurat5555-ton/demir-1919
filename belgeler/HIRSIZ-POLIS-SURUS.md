# HIRSIZ POLİS — Gerçekçi Araba Sürüş & Ses Davranış Kuralları (AI Geliştirici Reçetesi)

> Not: şartnamedeki hazır ses dosyası listesi buradan çıkarıldı. O dosyalar başka bir oyunundur, uygulamada kullanılmaz; bütün sesler araclar/stable-audio/hirsiz.txt ve hirsizdongu.txt tariflerinden bizim ürettiklerimizdir.

> Bağlı Motor: `06_polis_kacis_motor.md` | `06c_ses_motoru_tasarim_ve_komutlar.md`
> Amaç: Oyunu kodlayacak yapay zekanın; araba durduğunda, hızlandığında, ani fren yaptığında, nitro topladığında/bastığında, dağlık/çayır arazide uçup yere düştüğünde veya polis aracı yıkıp yakalandığında birebir gerçekçi araba kullanma hissiyatı vermesi için kesin ses ve fizik kuralları.

---

## 1. DURUM MAKİNESİ & MOTOR DAVRANIŞI (`VehicleAudioState`)
Her araçta ses motoru `5` paralel katmandan oluşur:
1. `Katman 1 — Motor Sentezleyici`: Sürekli aktif (`Pitch-Locked`), `f_target` her `16 ms` karede yumuşatılarak güncellenir (`f_smooth += (f_target - f_smooth) × 0.08`).
2. `Katman 2 — Zemin Lastik Yuvarlanması`: Yalnızca yerdeyken (`airborne == false`) ve `speed_kmh > 8` iken çalar; ses seviyesi `clamp(speed_kmh / 260, 0.0, 0.65)`.
3. `Katman 3 — Rüzgar & Hava`: Hız `> 120 km/s` iken hafif artar; `airborne == true` (havada uçarken) belirginleşir.
4. `Katman 4 — Tek Seferlik Olay Efektleri (One-Shot)`: Fren, vites darbesi, nitro toplama, yere iniş, barikat/polis çarpışması.
5. `Katman 5 — Polis & Çevre`: Siren, helikopter ve telsiz anonsları (mesafeye göre dinamik ses ve stereo pan).

---

## 2. OLAY BAZLI KESİN SES & FİZİK KURALLARI (NE ZAMAN, KAÇ KERE, NASIL?)

### 2.1 Durma & Rölanti (`speed_kmh <= 5`)
- Davranış: Araç tamamen durduğunda motor kapanmaz; `f_target = 128 Hz` rölantiye iner (`gain = 0.48`).
- Zemin sesi (`Katman 2`) tamamen `0` olur.
- Tekrar gaza basıldığı an `f_target` ilk `0.8 sn` içinde `128 -> 165 Hz` aralığına hızlı tırmanarak kalkış torku hissi verir.

### 2.2 Hızlanma & Otomatik Vites Geçişleri (`1 -> 5. Vites`)
- Kural: Tek bir sürekli nota kullanılmaz; gerçek şanzıman gibi `5` vites bandı vardır (`0–55`, `55–105`, `105–160`, `160–220`, `220–295 km/s`).
- Vites Büyütme Anı:
  1. `f_target` üst limite ulaşınca (`~245–275 Hz`), `380 ms` boyunca kosinüs eğrisiyle `-22%` aşağı düşer (`örn. 255 -> 198 Hz`).

### 2.3 Ani Fren & Drift (`brake == 1` veya `drift_active == true`)
- Ani Fren:
  - Motor `f_target` hızla aşağı iner (motor freni hissi).
  - Zemine göre yalnızca `1` kez fren lastiği sesi tetiklenir (`cooldown: 1.2 sn`):
  - Hız `15 km/s` altına düşerse fren lastik sesi `150 ms` fade-out ile kesilir (durmuş arabadan lastik cayırtısı gelmez!).
- Drift (Keskin Viraj / Şerit Kayışı):

### 2.4 Yoldan Nitro Toplama vs Nitro Basma
- Yoldan Nitro / Hızlandırıcı Toplama (`Pickup` — `1` kez):
- Nitro Basma (`boost_active == true`):
  - Motor `f_target` değeri anında `+25 Hz` yukarı taşınır ve ses kazancı `+15%` artar.

### 2.5 Dağlık Bayır, Toprak, Çayır & Çakıl Zemin Geçişleri
- Zemin Değişimi Anı (`surface_changed`):

### 2.6 Rampa, Havada Uçma (`airborne`) & Yüksekten Yere Düşme (`landing`)
- Havalanma Anı (`airborne: false -> true`):
  3. Motor davranışı `RoomConfig.air_audio_mode` ayarına göre seçilir:
     - `realistic_rev`: Tekerlekler boşa çıktığı için motor devri (`f_target`) ilk `0.4 sn` içinde `+12%` serbest fırlar.
     - `cinematic_wind_focus`: Motor sesi `80 ms` içinde `%80` kısılır (`gain = 0.18`), tüm odak uçuş rüzgarına ve kopuş efektine verilir.
- Yere Düşme / İniş Anı (`airborne: true -> false`):
  1. Rüzgar sesi `120 ms` içinde kesilir, zemin lastik sesi geri döner; `cinematic_wind_focus` modunda motor `120 ms` içinde tam gücüne geri yükselir.
  2. Havada kalma süresine (`air_time_sec`) göre yalnızca `1` kez iniş darbesi çalar:

### 2.7 Polis Aracına Çarpıp Yıkma (`Takedown`) vs Yakalanma (`Busted`)
- Polis Aracına Çarpıp Yıkma (Hırsız polisi devre dışı bırakınca):
  2. Yıkılan polis aracının sireni `0.5 sn` içinde pitch düşerek (`1.0x -> 0.55x`) sönüp kapanır (aracın sustuğu hissedilir).
- Yakalanma (`Busted` — Polis `<= 12 m`'de `4.0 sn` tutununca veya `HP == 0`):
  1. Polis sireni tam merkezde (`pan = 0.0`) ve yüksek seviyede (`gain = 0.85`) sabitlenir.
  3. Motor `f_target` `1.2 sn` içinde `126 Hz` rölantiye iner, ardından `2.0 sn` fade-out ile kontak kapatılır.

### 2.8 Yakalanma & Kaçış Olasılıklarına Özel Ses Zincirleri (6 Senaryo)
Her bitiş veya yakalanma ihtimali kendi özel efekt zincirini çalar:
1. Yakalanma Tehlikesi Sayacı (`gap <= 12 m`, `0..4.0 sn` arası):
2. Durum A — Sıkıştırılarak Yakalanma (`Takedown 4.0 sn` doldu):
3. Durum B — Araç Parçalanarak Yakalanma (`Hırsız HP == 0`):
4. Durum C — Barikat / Çöken Köprü / Çığ ile Durdurulma:
5. Durum D — EMP + Çivili Kapan Kombo Yakalanması:
6. Durum E — Güvenli Bölgeye Kaçış (`6,000 m` Zafer):

---

## 3. TÜM POLİS MÜDAHALELERİ & HIRSIZ YETENEKLERİ — TAM SES/KOMUT BAĞLAMA TABLOSU
Tekrarı önlemek için çoklu havuzlarda (`01..05`) her tetiklemede rastgele farklı bir dosya seçilir ve `pitch` değeri `0.96 – 1.04` arası hafifçe çeşitlendirilir:

### 3.1 Polis Müdahaleleri (Ses Havuzu & Komut Kuralı)
1. Metal & Beton Barikat:
2. Çivili Kapan:
3. Trafik Yönlendirme:
4. Helikopter Spotu:
5. EMP Devre Kilidi:
6. Çift Ekip Pusu:
7. PIT Borda İtmesi (`<= 40 m`):
8. Yedek Polis Ekibi Dönüşü (`8 sn` sonra `220 m` geriden):

### 3.2 Hırsız Yetenekleri & Ekipmanları (Ses Havuzu & Komut Kuralı)
1. Duman Perdesi / Yağ Sızıntısı:
2. Sessiz Kaçış (Elektrikli Araç):
3. Barikat Kıran Tampon / Çarpışma Şok Tamponu:
4. Anlık Çift Şerit Kayışı (JDM Drift):
5. Sahte Telsiz Karıştırıcı:
6. Nitro Aşırı Yükleme & Acil Gövde Tamiri:
7. Kestirme Rampa:

### 3.3 7 Araç Profilinin Doğrulanmış Motor Frekans (`F0`) Aralıkları

---

## 4. SAĞA/SOLA MANEVRA, KOLA DÖNÜŞ (`FORK`) & YÖNLENDİRME SESLERİ
Görme engelli oyuncunun her manevrayı kulakla net hissetmesi için hız ve zemine göre şu sesler tetiklenir:
1. Normal Şerit Değiştirme (`Sol <-> Orta <-> Sağ`):
2. Yol Ayrımında Kola Dönüş (`Fork` Girişi):
3. Polis Araç & Trafik Yönlendirme Komutu:
