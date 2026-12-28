# HIRSIZ POLİS — Araç Sınıfları, Ekipmanlar & Yol Olayları

> Not: şartnamedeki hazır ses dosyası listesi buradan çıkarıldı. O dosyalar başka bir oyunundur, uygulamada kullanılmaz; bütün sesler araclar/stable-audio/hirsiz.txt ve hirsizdongu.txt tariflerinden bizim ürettiklerimizdir.

> Bağlı Motor: `06_polis_kacis_motor.md`
> Kapsam: 4 Hırsız Aracı (Farklı Motor Sesleri) | 4 Polis Aracı | 6 Hırsız Ekipmanı | 6 Polis Durdurma Girişimi | 10 Dinamik Yol Olayı

---

## 1. 4 HIRSIZ (KAÇAN) ARACI & MOTOR KARAKTERİ

1. KARA ŞİMŞEK (`THIEF_V8` — Spor Coupe):
   - İstatistik: `120 HP | Max Hız: 285 km/s | Hızlanma: Dengeli | Nitro Kapasite: 100`.
   - Özel Yetenek: `Duman Perdesi` (`14 sn` bekleme) — Arkaya yoğun duman bırakır, Polis `2.5 sn` şerit takibini kaybeder.
2. SESSİZ HAYALET (`THIEF_ELEC` — Elektrikli Hiper Araç):
   - İstatistik: `105 HP | Max Hız: 295 km/s | Hızlanma: Çok Yüksek | Nitro Kapasite: 90`.
   - Özel Yetenek: `Sessiz Kaçış` (`16 sn` bekleme) — `4 sn` boyunca motor sesi sıfıra yakın düşer, Polis helikopter spotundan ve mesafe takibinden kurtulur.
3. DEMİR BOĞA (`THIEF_MUSCLE` — Zırhlı Muscle):
   - İstatistik: `160 HP | Max Hız: 265 km/s | Hızlanma: Orta | Nitro Kapasite: 110`.
   - Özel Yetenek: `Barikat Kıran Tampon` (`15 sn` bekleme) — Önündeki metal barikata `0` hasarla ve hız kaybetmeden çarpıp geçer!
4. SOKAK TİLKİSİ (`THIEF_DRIFT` — Hafif JDM Drift):
   - İstatistik: `110 HP | Max Hız: 278 km/s | Hızlanma: Yüksek | Nitro Kapasite: 120`.
   - Özel Yetenek: `Anlık Çift Şerit Kayışı` (`10 sn` bekleme) — Drift ile `Sol`'dan `Sağ`'a tek hamlede geçer ve `+25 Nitro` doldurur.

---

## 2. 4 POLİS (KOVALAYAN) ARACI & DURDURMA TARZI
1. DEVRİYE INTERCEPTOR (`COP_INTERCEPTOR` — Dengeli Polis Sedan):
   - `140 HP | Max Hız: 280 km/s | Operasyon Enerjisi: +8/sn`.
   - Bonus: `Barikat Kur` maliyeti `35` yerine `28 Enerji` tutar.
2. OTOBAN TAKİP (`COP_HIGHWAY` — Süper Spor Polis):
   - `115 HP | Max Hız: 305 km/s | Operasyon Enerjisi: +7/sn`.
   - Bonus: `12 m` yakalama süresi `4.0 sn` yerine `3.0 sn`'dir.
3. ZIRHLI SWAT SUV (`COP_SUV` — Ağır Müdahale):
   - `190 HP | Max Hız: 260 km/s | Operasyon Enerjisi: +9/sn`.
   - Bonus: Hırsıza yan yana çarpınca `2x` (`25 HP`) itme hasarı vurur.
4. SİBER KRUVAZÖR (`COP_CYBER` — Elektrikli Komuta Aracı):
   - `125 HP | Max Hız: 288 km/s | Operasyon Enerjisi: +10/sn`.
   - Bonus: `EMP Kilidi` maliyeti `%25` ucuzdur ve `Helikopter` süresi `+4 sn` uzundur.

---

## 3. POLİS DURDURMA & YOL KESME GİRİŞİMLERİ (6 AKSİYON — ENERJİ + BEKLEME SÜRESİ)
1. Metal & Beton Barikat (`35 Enerji | 12 sn bekleme`): `400 m` ileride `2` şeridi kapatır; `1` şerit açık kalır (sesli yön ipucuyla belli edilir).
2. Çivili Kapan (`30 Enerji | 10 sn bekleme`): `300 m` ileride `1` şeride atılır; basan Hırsız `-15 HP` yer ve `4 sn` yavaşlar.
6. Bölge Anonsu & Çift Ekip Pusu (`60 Enerji | 25 sn bekleme`): Bir sonraki yol ayrımının `Orta` veya `Sağ` kolunun çıkışına otomatik barikat + sirenli pusu kurar.

---

## 4. HIRSIZ KAÇIŞ & KARŞI HAMLE EKİPMANLARI (3 SEÇİM SLOTU)
1. Yağ Sızıntısı (`14 sn` bekleme): Arkadaki `1` şeridi kayganlaştırır; takip eden Polis şeridi değiştirmezse `2.5 sn` savrulup hız kaybeder.
2. Sahte Telsiz Karıştırıcı (`18 sn` bekleme): Polisin önündeki `Barikat/Kapan` yerleştirmesini `5 sn` geciktirir ve yanlış kol sinyali verir.
3. Nitro Aşırı Yükleme (`16 sn` bekleme): Anında `+45 Nitro` doldurur ve motor devrini tavana çıkarır.
4. Acil Gövde Tamiri (`24 sn` bekleme): `+20 HP` onarım sağlar (hız `1.5 sn` `%15` düşer).
5. Çarpışma Şok Tamponu (`15 sn` bekleme): `3 sn` boyunca trafik ve barikat hasarını yarıya indirir.
6. Kestirme Rampa (`20 sn` bekleme): Önündeki engelin üstünden atlayıp `1` şeritlik barikatı hasarsız geçer.

---

## 5. 10 DİNAMİK YOL & TAKİP OLAYI (RASTGELE TETİKLENİR)
4. Şehir İçi Çalışma Bölgesi: `1` şerit tamamen kapalı kalır, yanından geçerken koni ve tabela sesleri duyulur.
5. Polis Helikopter Devriyesi: Harita ortasında `10 sn` ücretsiz spot ışığı taraması açılır.
6. Nitro Yakıt İstasyonu (Sadece Yol Kenarı): Sağ şeritten geçen araç anında `+35 Nitro` ve `+10 HP` alır.
9. Açık Otoyol Düzlüğü: `10 sn` boyunca hız tavanı `+20 km/s` yükselir.
10. Acil Telsiz Takviyesi: Polis `8 sn` boyunca `+50%` hızlı `Operasyon Enerjisi` toplar.
