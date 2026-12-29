# TAKIMADA KUŞATMASI — Ses Verisi ID Haritası & Tüm Durum Metinleri

> Bağlı Motor: `KIYI-HAKIMIYETI.md` | `KIYI-HAKIMIYETI-OLAYLAR.md` | Tam Metin Kütüphanesi: `KIYI-HAKIMIYETI-METINLER.md`

---

## 1. SES MİKSİ & KANAL SIRALAMASI
- Kanal 1 (`UI & Odak — 0 dB`): Sekme geçişi (`Köyüm / Keşif / Takımada`), buton onayı, `Turu Sal` kilidi. TalkBack okurken ortam sesleri `-10 dB` kısılır.
- Kanal 2 (`Ada Ortam Dokusu — -14 dB`): Yalnızca oyuncunun kendi seçili adasına göre hafif arka plan (dalga, rüzgar, demirci örsü, orman kuşu).
- Kanal 3 (`Gece Çözümleme Sırası — 0.35 sn Ara İle`):
  1. `Sabah Üretim & İnşa` -> 2. `Vahşi Keşif & Eşya` -> 3. `Ticaret & Casus` -> 4. `Deniz Çarpışması & Çıkarma` -> 5. `Söylenti / Felaket / Efsanevi Birlik` -> 6. `Gece Raporu`.

---

## 2. SES VERİSİ ÜRETİM & EŞLEME TABLOSU (`36` SES ID)

### 2.1 UI, Tur & Çağ Atlama (`8` ID)

### 2.2 Köy, İnşa, Zanaat & Toplayıcılık (`8` ID)

### 2.3 5 Katmanlı Keşif, Eşya & Tuzaklar (`8` ID)

### 2.4 Deniz, Ticaret, Casusluk & Baskın (`6` ID)

### 2.5 Söylenti, Felaket Adaları & Efsanevi Tehditler (`6` ID)

---

## 3. TAM DURUM, ETKİLİ / ETKİSİZ & DİPLOMASİ METİNLERİ
- Çağ Atlama: `Kabilen [Çağ II/III/IV] seviyesine yükseldi! Seçilen Çağ Yolu: [Ekonomi/Savunma/Donanma/Anıt] — yeni binalar ve birimler açıldı.`
- Lider Terfisi: `Liderin [Lider Adı] Seviye [2/3] oldu! (+2 Güç, +4 Max HP)`
- Hazırlık Toplayıcılığı: `Köylüler doğadan +[X] Odun, +[Y] Taş, +[Z] Erzak topladı.`
- Erzak Eksikliği (Gece): `Erzak yetersiz! [1] köylü bu gece dinlenemediği için sonraki tur çalışamayacak.`
- Keşif — İyi / Dengeli / Kötü:
  - İyi: `[Ada/Katman] keşfi başarılı! [Olay Adı]: +[Ödül] çantaya eklendi.`
  - Dengeli: `[Olay Adı] ile karşılaştın: [Bedel] verirsen [Ödül] alacaksın. Kabul Et / Geç.`
  - Kötü (Eşya Korudu): `[Tuzak/Tehdit] tetiklendi ancak yanındaki [Eşya] seni korudu — hasar almadın!`
  - Kötü (Hazırlıksız): `[Tuzak/Tehdit] vurdu! -[X] HP kaybettin.`
  - Lider Düştü: `Liderin canı tükendi! Sırt çantasındaki ganimet vahşi bölgede kaldı; köy depon güvende (1 tur sonra 15 HP ile uyanacak).`
- Deniz & Kıyı Savaşı:
  - Deniz Kesmesi: `Savaş Gemin açık denizde [Hedef] filosunu kesti! (Kalan gemi hasarı / Yağma raporu)`
  - Kısmi Baskın: `Baskın sonrası Sur yıkıldı (0)! Depodaki ortak kaynakların yarısı yağmalandı; [Bina] 1 tur durdu.`
  - Tam İşgal: `KRİTİK KAYIP! Ana Ocak düştü — [Ada Adı] artık [İşgalci] sancağı altında; binalar Sv 1 olarak devredildi.`
- Diplomasi, Haraç & İhanet:
  - Haraç Teklifi: `[Ada], saldırıyı durdurmak için [2 Özel Kaynak] haraç ve 3 tur barış teklif ediyor. Kabul / Reddet.`
  - İhanet Duyurusu: `İHANET! [Ada] saldırmazlık paktını bozdu (-10 Refah Puanı ve 3 tur pazar yasağı)!`
- Felaket Adaları & Küresel Olaylar:
  - Yanardağ: `Kızıl Krater patladı — tüm adalarda Kor & Toz Yağmuru! (Krater Valfi'ni kapatan +15 Refah kazanır.)`
  - Girdap: `Uğuldayan Resif kabardı — Kıyı Taşkını (-5 Sur)! (Fener Kulesi'ni yakan taşkını durdurur.)`
  - Söylenti / Uyanış: `SÖYLENTİ: [Bölge] yönünden tehdit haberleri geliyor...` / `KÜRESEL TEHDİT UYANDI: [Efsanevi Birlik] harekete geçti!`
- Zafer & Maç Sonu:
  - Refah: `ZAFER! [150/250] Refah Puanına ulaşıldı — Takımada'nın en güçlü uygarlığı sensin!`
  - Dikilitaş: `UYARI: [Ada] Takımada Dikilitaşı Sv 3'ü dikti — 2 tur içinde yıkılmazsa kazanacak!` / `ZAFER! Takımada Dikilitaşı 2 tur ayakta kaldı!`
  - Fetih: `ZAFER! Rakip tüm ocaklar düştü — Takımada tek sancak altında toplandı!`
