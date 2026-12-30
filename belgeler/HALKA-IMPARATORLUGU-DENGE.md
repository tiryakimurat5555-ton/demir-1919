# HALKA İMPARATORLUĞU — Sayısal İstatistik & Denge Tablosu

> Bağlı Motor: `12_halka_imparatorlugu_motor.md` | `12a` | `12b` | `12c`

---

## 1. MANA EKONOMİSİ, EL LİMİTİ & ÇOKLU OYUNCU ÖLÇEĞİ (`1v1 / 1v2 / 1v3`)
- Mana Tavanı & El Limiti: Her oyuncuda en fazla `10 Mana` birikebilir ve elde en fazla `4` sürpriz taktik kartı tutulabilir (her tur `1` kart çekilir).
- İç Kral / Kraliçe: Başlangıç `5 Mana` | Tur başı `+3 Mana` (Taht) + `2` `Dış Halka Kristal Tarlası` (her biri `+1 Mana/tur`, yıkıldıkça `+2 -> +1 -> 0` düşer).
- Dış Taraf Dengesi (Çoklu Kuşatmada Kral Ezilmesin Diye):
  - `1v1` / `vs_bot`: Dış Kral tur başı `+5 Mana` (`4` Üs + `1` Yüzen Köprü).
  - `1v2`: Her Dış Kral tur başı `+3 Mana` (İç Kral `+6 Mana/tur`; dış taraflar iki ayrı elde olup birbirini sabote edebilir!).
  - `1v3`: Her Dış Kral tur başı `+3 Mana` (İç Kral `+7 Mana/tur` ve her `3` turda ücretsiz `+15 Kule Onarımı` alır).

---

## 2. HALKA DİLİM DAYANIKLILIKLARI & KULE İSTATİSTİKLERİ
- Dilim Dayanıklılıkları (özel zeminlerle değişebilir — `12`):
  - `3. Dış Halka Dilimi`: `75 Dayanıklılık` (`Sarp Kaya Suru: 100`)
  - `2. Orta Halka Dilimi`: `100 Dayanıklılık` (`Demir Kapı: 120`)
  - `1. İç Saray Dilimi`: `130 Dayanıklılık`
  - `Merkez Taht Sarayı`: `220 Dayanıklılık` (`0` olursa Dış taraf kazanır!).
- `8` Kule İstatistikleri (`2–4 Mana`):
  - `Gök Ağı Kulesi` (`70 HP | 3 Mana`): Uçan yaratığı `1` tur yere indirir (`Ehlileştirme` şansını `%85`'e çıkarır).
  - `Yıldırım Zıpkını` (`70 HP | 18 Hasar | 3 Mana`): Uçan ejderhalara `35` (`2×`) vurur.
  - `Büyü Paratoneri` (`75 HP | 3 Mana`): Büyülü top ve ritüel enerjisini emer.
  - `Ateş & Lav Burcu` (`75 HP | 18 Hasar | 3 Mana`): Yürüyen birimlere her tur yanıcı hasar verir.
  - `Ayna Kalkan Kulesi` (`70 HP | 4 Mana`): Gelen ilk ağır gülle/büyüyü dışa yansıtır.
  - `Buz Kristal Kulesi` (`70 HP | 12 Hasar | 2 Mana`): Hedefi `1` tur yavaşlatır.
  - `Şövalye Burcu` (`90 HP | 4 Mana`): Her `3` turda ücretsiz `1` `Kraliyet Zırhlısı` üretir.
  - `Gözcü Feneri` (`65 HP | 2 Mana`): Dışarıdaki `1` gizli hamleyi/ritüeli açığa çıkarır.

---

## 3. İÇ BİRİMLER & BAŞ BÜYÜCÜ MALİYETLERİ
- `Yüzük Muhafızı` (`1` Adet, `90 HP | 28 Güç`, başlangıçta hazır): Kılıç ve zihin koruyucusu (`Yüzük Gücü`: `2 Mana | 3 tur`, `Yüzük Siperi`: `2 Mana | 3 tur`, binicili bineğe `+15` ekstra hasar, manevra kilidi ve binek devirince `28 Güç` takip darbesi).
- Kral / Kraliçe Yetenekleri: `İç Kral` (`120 HP | 26 Güç`), `İç Kraliçe` (`100 HP | 24 Büyü Gücü`) | `Halka Çevir` (`1 Mana | 1 kez/tur`), `Kraliyet Fermanı` (`2 Mana | 2 tur bekleme`), `Taht Kalkanı` (`3 Mana | Maçta 2 kez`) | `Son Düello` (`3` hamle, iç taraf kazanırsa Taht `+45 Dayanıklılık`).
- `Kraliyet Zırhlısı` (`50 HP | 18 Güç | 2 Mana`) | `Kargıcı Süvari` (`38 HP | 15 Güç | 2 Mana`) | `Kraliyet Muhafızı` (`65 HP | 22 Güç | 3 Mana`).
- Baş Büyücü Yetenek Maliyetleri: `Ehlileştirme` (`4 Mana | 3 tur`), `Yere Delik` (`3 Mana | 2 tur`), `Havaya Kaldırma` (`3 Mana | 3 tur`), `Deprem & Durdur` (`3 Mana | 3 tur`), `Görünmez Duvar` (`2 Mana`), `Element Büyüleri` (`2–3 Mana`), `Karşı Büyü` (`3 Mana`).

---

## 4. DIŞ BİRİMLER, EJDERHALAR, TOPLAR & 12 DEV YARATIK
- `Dış Lider (Sahaya İndiğinde)`: `Dış Kral` (`120 HP | +22 Güç`), `Dış Kraliçe` (`100 HP | +18 Büyü Gücü`, ölürse oyun biter).
- `Kraliyet Biniciliği (Akıllı Birim)` (`2 Mana | 2 tur bekleme`): Aktif `4` Ejderha veya `12` Dev Yaratık sırtına biner (`Kral: +14 Güç`, `Kraliçe: +12 Kalkan Delme & +1 Mana/tur`, `Ehlileştirme: %0`, her bineğin kendine özel `1` bonusu aktifleşir — `12b`; binek ölürse lider kendi HP'siyle yere düşer).
- `3` Temel Dış Birim: `Demir Akıncı` (`45 HP | 16 Güç | 2 Mana`), `Çevik Atlayıcı` (`38 HP | 14 Güç | 2 Mana`), `Siper Taşıyıcı` (`60 HP | 14 Güç | 3 Mana`).
- `4` Ejderha (`4–5 Mana`): `Kızıl Ateş` (`85 HP | 24 Güç`), `Buzul` (`85 HP | 22 Güç`), `Yıldırım` (`80 HP | 28 Güç`), `Kaya Zırhlı` (`110 HP | 22 Güç`).
- `Ritüel Büyücüsü` (`45 HP | 3 Mana`): `3` tur dokunulmazsa hedef halka dilimini (`75/100/130` dayanıklılık) tek seferde parçalar!
- `Ağır Toplar`: `Demir Mancınık` (`65 HP | 28 Sur Hasarı | 3 Mana`), `Kıvılcım Topu` (`65 HP | 34 Hasar | 4 Mana`).
- `Çağırıcı` (`50 HP | 3 Mana`) & `12` Dev Yaratık (`4 Mana | 3 tur sahada kalır | 4 tur bekleme`):
  1. `Demir Golem` (`115 HP | 30 Güç`, sura `+15`, `Yere Delik`te `-45 HP` alıp `1` tur sıkışır).
  2. `Altın Grifon` (`90 HP | 25 Güç`, uçan, şövalyeye `+8`, `Ehlileştirilebilir`).
  3. `Çok Başlı Hidra` (`105 HP | 28 Güç`, `2` koldan vurur, `Ateş` yoksa `+15 HP/tur`).
  4. `Yeleli Savaş Aslanı` (`95 HP | 28 Güç`, şövalyeye `2×` vurur).
  5. `Taş Kanatlı` (`95 HP | 25 Güç`, uçan, `Yıldırım Zıpkını`na yarı hasar, `Ehlileştirilebilir`).
  6. `Fırtına Kartalı` (`90 HP | 25 Güç`, uçan, `İç Halka` kulelerini `1` tur susturur).
  7. `Taşlaştıran Kobra` (`92 HP | 25 Güç`, savunma kulesini `1` tur felç eder).
  8. `Obsidyen Devi` (`140 HP | 34 Güç`, ağır zırh, `Havaya Kaldırma`dan geçemez).
  9. `Ateş Semenderi` (`90 HP | 28 Güç`, `Gök Ağı` ve tahta kapıyı yakar).
  10. `Buz Kanatlı` (`95 HP | 25 Güç`, uçan, `Ateş Burcu`'nu `2` tur dondurur, `Ehlileştirilebilir`).
  11. `İğneli Kanat` (`92 HP | 25 Güç`, uçan, havadan şövalyeleri zayıflatır).
  12. `Kum Solucanı` (`105 HP | 28 Güç`, `Görünmez Duvar` altından geçer, `Deprem` `2×` vurur).
