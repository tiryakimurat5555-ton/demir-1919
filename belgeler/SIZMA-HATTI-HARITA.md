# SIZMA HATTI — Tek Geliş Hattı, 3×4 Geniş Bina & Olaylar

> Bağlı Motor: `08_kusatma_rotasi_motor.md`
> Yapı: Tek Yönlü Uzun Geliş Hattı (`12/16/20` kare) + `3` Kanat (`Sol / Merkez / Sağ`) × `3–4` Satır Geniş Bina Izgarası

---

## 1. TEK YÖNLÜ GELİŞ HATTI (`Kare 1 .. approach_tiles`)
- Saldıran `Kare 1`'den başlar ve tek hat boyunca binanın `Ön Cephesine` yürür.
- Hat dilimleri sade adlarla ayrılır: `Dış Çevre (İlk 1/4)`, `Servis Yolu (2/4)`, `Tel Örgü Hattı (3/4)`, `Ön Avlu (Son 1/4)`. Boş geçilen dış karelerde yalnızca kare adı okunur.
- Her `4` karede `1` Rastgele İkmal Cebi vardır (`+2 CP / +1 Kart / +4 HP / +1 Kimya Kartı`).
- `Son Dış Kare` (`Kare 16`): Saldıran buradan binanın `Ön Cephe` (`Sol`, `Merkez` veya `Sağ`) kanatlarından dilediğine giriş yapar veya uzaktan yoklama atar.

---

## 2. GENİŞ BİNA ALANI (`3` KANAT × `4` SATIR = `12` KARE)
Bina alanı yanlara doğru geniş `3×4` ızgara şeklindedir; tüm kareler maç başında boştur (`15` taban duvar):
- `Satır 1 — Ön Cephe`: `1A (Sol Ön)` | `1B (Merkez Ön)` | `1C (Sağ Ön)` — İlk giriş ve dış duvar/taret hattı.
- `Satır 2 — Orta Hat`: `2A (Sol Orta)` | `2B (Merkez Orta)` | `2C (Sağ Orta)` — `Güç Jeneratörü` ve `Malzeme Deposu` için ideal üretim bölgesi.
- `Satır 3 — İç Hat`: `3A (Sol İç)` | `3B (Merkez İç)` | `3C (Sağ İç)` — `Yakıt Tankı`, `Sahte Çekirdek` ve `Kripto/Termal` kilit hattı.
- `Satır 4 — Arka Çekirdek Hattı`: `4A (Sol Arka)` | `4B (Merkez Arka)` | `4C (Sağ Arka)` — Son savunma ve kaçış/kuşatma hattı.
- Çekirdek Yerleşim & Yedek Çekirdek Kuralı: Savunan maç başında `Ana Çekirdek`'i (`40 Direnç`) binanın `Son 2 Satırı`ndan (`building_depth=4` için `3A–4C`, `building_depth=3` için `2A–3C`) birine kendi seçimiyle yerleştirir; maç başladıktan sonra taşınamaz. Savunan maçta yalnızca `1` kez aynı bölgedeki farklı bir kareye `Yedek Çekirdek` (`20 Direnç`, max `30`) kurabilir; `Ana Çekirdek` düşerse sistem otomatik olarak ona devreder.
- Boş & Kurulu Kare Ayrımı: Yapı bulunmayan boş karelerde yalnızca kare/oda adı (`2B: Boş Orta Koridor`) okunur; bina içine bir yapı veya modül kurulduğunda o kare seçilen `14` komplekse uygun zemin ve ortam sesini kazanır.
- Hareket & Geçiş Kuralı: Saldıran bina içinde her tur bulunduğu kareden ileri, geri, sola veya sağa `1` komşu kareye (hızlı sızmayla `2` kareye) geçebilir. Bir duvar/oda `Direnç <= 10` seviyesine indirildiğinde veya bir gedik/kırma aracıyla açıldığında geçilebilir sayılır; böylece ön hat `Sv 3` duvarları Saldıranı kalıcı kilitleyemez.

---

## 3. ODA YÜKSELTME, KAYNAK BAĞIMLILIĞI & 10 SAHA OLAYI
- Enerji Kesilmesi: Aktif `Güç Jeneratörü` sayısı `0`'a düşerse binadaki tüm `Taret`, `Kamera` ve `Lazer` yapıları `1` tur sonra otomatik kapanır!
- Malzeme Kesilmesi: `Malzeme Deposu` yıkılırsa Savunan yeni `Sv 2/3` yükseltmesi ve `Çelik Kaplama` yapamaz (yalnızca `1` temel tamir/mayın oynar).
- `10` Rastgele Saha Olayı:
  1. Elektrik Kesintisi (`Jeneratörler 1 tur durur`).
  2. Nemli Gece (`Rastgele 3 bina karesi [ISLAK] olur`).
  3. Güçlü Rüzgar (`[KÖPÜKLÜ]` ve `[GAZLI]` odalar temizlenir).
  4. Statik Fırtına (`[ELEKTRİKLİ]` odada Kıvılcım/EMP `+10` vurur).
  5. Gece Devriyesi (`Dış hatta gizlenmeyen Saldıran +12 Tehdit yer`).
  6. Açık Hava İkmali (`Saldıran +1 CP + +1 kart`).
  7. Tahkimat Sevkiyatı (`Savunan +1 Malzeme + +1 duvar kartı`).
  8. Gevşek Zemin (`[AĞIR YÜK]` odaları `-10 Direnç` alır).
  9. Yüksek Alarm (`Tehdit artışları +5 fazla`).
  10. Düşük Görüş (`6+` kare uzaktan yoklamalar çalışmaz).
