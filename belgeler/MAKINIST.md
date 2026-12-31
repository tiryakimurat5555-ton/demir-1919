# MAKİNİST — Gerçek Zamanlı Kaçak Tren & Ray Refleks Motoru

> Tür: Gerçek Zamanlı Ray Refleksi, Basınç Yönetimi & Kurtarma Gerilimi (`Temple Run` + Kaçak Tren)
> Oyuncu Modu: `Solo` (Tek Makinist) | `Co-op` (`2–3` Kişi Aynı Trende) | `Sonsuz Kaçak` (Rekor Modu)
> Bağlı Dosyalar: `14a_on_tren_ve_kabin_sistemleri.md` | `14b_otuz_ray_olayi_ve_etkilesimler.md` | `14c_denge_metinler_ve_ses_haritasi.md`

---

## 1. ANA KONSEPT & KAZANMA KOŞULLARI
- Frenleri boşalmış, kazanı kilitlenmiş dev bir tren `3` paralel ray hattı (`Sol Ray`, `Orta Ray`, `Sağ Ray`) üzerinde son sürat şehir merkezine doğru ilerlemektedir!
- Amaç (`Hedef Durdurma Modu — 20 km`):
  - `20 km` boyunca engelleri aş, basıncı düşür, hızı kontrol altına al ve son Güvenli Durdurma Rampası'na `0–25 km/s` hız aralığında girerek treni sağ salim durdur!
  - `Sonsuz Kaçak Modu`: Frenlerin hiç tutmadığı sonsuz hatta en uzak mesafeye (`km`) ulaşma yarışı.
- Kaybetme Koşulları:
  1. `Tren Sağlığı` `0%`'a düşerse (devrilme/patlama),
  2. `Kazan Basıncı` `100%`'de `4 sn` boyunca tahliye edilmezse (kazan patlar), VEYA
  3. `20. km`'deki son rampaya `25 km/s` üzerinde hızla girilirse tren istasyona çakılır!

---

## 2. DİKEY `TAP-ONLY` + ÇİFT PARMAK EKRAN MİMARİSİ
1. Üst Blok (`Kabin & Hat Göstergesi`):
   - `Hız (km/s)` | `Kazan Basıncı (%)` | `Tren Sağlığı (%)` | `Kalan Mesafe (km)` | `Bulunulan Ray (Sol / Orta / Sağ)`.
2. Orta Blok (`Yaklaşan Ray Radarı & Vagon 1..6`):
   - Önündeki engeller `3.5–4.5 sn` önceden yüksek sesli ve net uyarıyla gelir (`"3.8 sn sonra ORTA RAYDA KAYA ÇÖKÜNTÜSÜ!"`).
   - Altında `6` vagonun durumu görünür (`Vagon 4: Yanıyor — Koparılabilir!`).
3. Alt Blok (`4` Büyük Başparmak Tuşu + Çift Parmak Kaydırma):
   - `1. Makas Sola` | `2. Makas Sağa` (`0.6 sn` geçiş süresi; donmuş makasta önce `Isıtıcı` gerekir!).
   - `3. Fren / Tahliye / Kum` (seçili müdahale sistemi döngüsüyle tek dokunuş!).
   - `4. Özel Müdahale / Vagon Kopar` (ekipman veya yanan vagonun kancasını sökme).
   - Hızlı Çift Parmak Jestleri: `Çift Parmak Sola/Sağa` -> Anında Makas Değiştir | `Çift Parmak Aşağı` -> Dinamik Fren / Buhar Tahliye | `Çift Parmak Yukarı` -> Seçili Acil Müdahale (`Kum / Söndürücü / Kanca`).

---

## 3. CO-OP ROL PAYLAŞIMI (`2–3` KİŞİ AYNI TRENDE)
- `Ön Kabin Makinisti`: Makas değişimi, eğim dengesi ve koçbaşı/manyetik çapa kararları.
- `Kazan & Fren Teknisyeni`: Buhar tahliye, kazan soğutma, raya kum püskürtme ve donmuş makas ısıtma.
- `Vagon & Kanca Sorumlusu`: Vagon yangını söndürme, paralel yardım lokomotifine kanca atma ve hasarlı vagonları feda edip koparma!
- `2 Kişi Modu & Donanım`: `2` kişi oynandığında `Vagon & Kanca` sorumluluğu her iki oyuncuya da açık ortak panelde paylaşılır (veya opsiyonel bot destekler); maç başındaki `4` ek kabin donanımı ekibin ortak havuzuna yüklenir.

---

## 4. `4` KADEMELİ ZORLUK EĞRİSİ (OLAYLAR HER KOŞUDA RASTGELE SEÇİLİR)
Hangi olayların çıkacağı her koşuda `50` olaylık havuzdan tamamen rastgele seçilir; yalnızca mesafe ilerledikçe tempo ve baskı sertleşir:
1. `0–6 km` (İlk Kontrolden Çıkış): Tekil rastgele engeller (`4.5 sn` uyarı), temel makas/fren ısınması.
2. `6–13 km` (Kriz Başlangıcı): Uyarı `3.8 sn`'ye düşer; rastgele `1` doğa/arıza olayı + `1` ray engeli birlikte denk gelebilir.
3. `13–19 km` (Çifte Tehlike): Uyarı `3.2 sn`; `2` rayı kapatan engeller ve ardışık makaslar daha sık çıkar.
4. `19–20 km` (Son Rampa): Hızı `25 km/s` altına indirme baskısı + son dik eğim!
- `Sonsuz Kaçak Modu`: `20 km`'den sonra her `+5 km`'de uyarı `-0.2 sn` kısalır (en az `2.2 sn`) ve temel hız `+8 km/s` artar; ayrıca her `5 km` kontrol noktasında `+20 HP` onarım ve `+1` rastgele donanım ikmali verilir, olaylar yine tamamen rastgele gelir.
