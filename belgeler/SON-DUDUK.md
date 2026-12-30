# SON DÜDÜK — Eşzamanlı Gizli Pozisyon Futbol Motoru

> Tür: Eşzamanlı Gizli Pozisyonlu Taktik Futbol & Kupa Simülasyonu
> Oyuncu Modu: `1v1` Çevrimiçi | Tek Kişi vs Bot | `4` veya `8` Takımlı Eleme Kupası
> Bağlı Dosyalar: `SON-DUDUK-VURUSLAR.md` | `SON-DUDUK-OLAYLAR.md` | `SON-DUDUK-METINLER.md` | `SON-DUDUK-YUZDELER.md`

---

## 1. SAHA MİMARİSİ (`9` BÖLGE) & MAÇ KURULUMU (`RoomConfig`)
- Saha `3` hat × `3` koridordan (`9` bölge) ve iki kaleden oluşur:
  - `Savunma`: `Sol Bek` | `Stoper Merkez` | `Sağ Bek`
  - `Orta Saha`: `Sol Kanat` | `Merkez Orta Saha` | `Sağ Kanat`
  - `Hücum / Ceza Sahası`: `Sol Çapraz` | `Ceza Sahası Merkez` | `Sağ Çapraz`
- `RoomConfig`: `mode` (`"1v1" | "vs_bot" | "cup_4" | "cup_8"`), `match_pace` (`"fast_14" | "standard_20" | "final_26"`), `coin_toss_caller` (`"random" | "host" | "guest"`), `weather` (`"random" | "clear" | "rain" | "wind"`), `extra_time_penalties` (`true | false`), `turn_timer_sec`.
- Maç Öncesi Forma / Renk Seçimi & Yazı–Tura:
  - Oyuncular maç öncesinde takımı için tek renk (`Kırmızı`, `Lacivert`, `Yeşil`, `Siyah`, `Beyaz`, `Sarı`, `Bordo`, `Turuncu`) veya çift renk (`Sarı–Lacivert`, `Siyah–Beyaz`, `Sarı–Kırmızı`, `Bordo–Mavi`, `Yeşil–Beyaz`) seçer; spiker anlatımı seçilen forma rengini kullanır (aynı renk seçilirse rakip alternatif deplasman rengini giyer).
  - Ardından hakem Yazı–Tura atar: `Yazı` veya `Tura` tahminini kimin yapacağı `coin_toss_caller` ayarıyla (`Rastgele | Masa Sahibi | Rakip`) belirlenir; kazanan taraf ilk yarı `Santra` hakkını alır!
- Maç Öncesi & İçi Dizilişler (`5` Benzersiz Taktik — Avantaj, Dezavantaj & Karşıtlık):
  1. `4-4-2` (Klasik Çift Forvet):
     - Avantaj: Hatlar dengelidir; ceza sahasında `Kafa` ve `Duvar Pası` seçenekleri `+1`, `4-2-3-1`'in tek ön liberosuna karşı `+1` baskı kurar.
     - Dezavantaj: Merkez orta saha `3-5-2`'ye karşı sayıca ezilir (`Orta Saha -2`).
  2. `4-3-3` (Geniş Kanat & Yüksek Baskı):
     - Avantaj: `Sol/Sağ Çapraz` kanat hücumu ve `Rövaşata / Vole` ortaları `+2`; `3` stoperli `3-5-2`'nin kenarlarını ezer (`Kanat +2`).
     - Dezavantaj: `Orta Saha` savunması `-1` kalır; `5-3-2` duvarına çarpıp kontra yiyebilir (`Savunma Arkası -2`).
  3. `3-5-2` (Orta Saha Boğucusu):
     - Avantaj: `Orta Saha` pas/pres kontrolü `+2`, `4-4-2`'nin merkezini boğar (`+2`); korner ve kalabalık ceza sahası vuruşlarında güçlüdür.
     - Dezavantaj: Kanat bekleri ileri çıktığı için `4-3-3` kanat akınlarına karşı kenarları açık kalır (`Kanat Savunması -2`).
  4. `5-3-2` (Demir Kilit & Kontra):
     - Avantaj: `Savunma` bloğu `+2`, `4-3-3`'e karşı `+2` kontra atağa çıkar ve `Ofsayt Tuzağı` / `Blok` başarısı yüksektir.
     - Dezavantaj: Hücum üretimi `-1`; `4-2-3-1` gibi `Duvar Pası` ve `Uzaktan Şut / Trivela` oynayan takımlara karşı ceza sahası önünü kapatmakta zorlanır (`-2`).
  5. `4-2-3-1` (Teknik & Şutör):
     - Avantaj: `Ceza Sahası Önü` `Ara Pası`, `Duvar Pası` ve `Uzaktan Şut / Trivela` `+2`; `5-3-2` gibi katı savunmaları açar (`+2`).
     - Dezavantaj: `Yüksek Pres` kondisyonu biraz daha hızlı tüketir; `4-4-2` çift forvet baskısına karşı merkezi tutmakta zorlanır (`-1`).

---

## 2. EŞZAMANLI GİZLİ POZİSYON AKIŞI & DAKİKA SİSTEMİ
- İki taraf da birbirinin seçimini görmeden aynı anda karar verir; ikisi de onayladığında hakem düdüğü, ses efektleri ve spiker anlatımı akar:
  - Standart Pozisyon (Pas / Çalım / Pres): Maç saatini `+4` veya `+5` dakika ilerletir (`90` dakikada toplam `18–22` ana pozisyon).
  - Duran Top Mini-Pozisyonu (Frikik / Korner / Penaltı / Karambol): Maç saatini yalnızca `+1` veya `+2` dakika ilerletir (böylece duran toplar maç süresini eritmez).
- Uzatma Dakikaları (`45+` ve `90+`): Maç içinde yapılan fauller, `VAR` incelemeleri, oyuncu değişiklikleri ve `Zaman Geçirme` hamleleri devre sonuna `+1` ile `+5` dakika arası gerçekçi uzatma ekler.

---

## 3. TEMEL HÜCUM & SAVUNMA HAMLELERİ (ORTA SAHA & SAVUNMA)
- Hücumdaki Taraf (Top Sende):
  1. `Kısa Pas`: Güvenli ilerleme (`+1` hat ileri), top kaybı düşük.
  2. `Duvar Pası (Ver-Kaç)`: Hızlı iki pasla `Yüksek Pres`'i ve `Ofsayt Tuzağı`'nı deler (`Blok / Alan Kapat` yapılmışsa kesilir).
  3. `Kanada Aç`: Topu `Sol` veya `Sağ` kanada taşır; orta ve `Trivela` açısı hazırlar.
  4. `Ara Pası / Derin Top`: Riskli ama geçerse topu doğrudan `Ceza Sahası`'na indirir!
  5. `Çalım / Bire Bir`: Geçerse savunmayı eksiltir (`+2` şut bonusu) veya faul/kart aldırır.
  6. `Uzaktan Şut`: Orta/hücum sınırından kaleye sert vuruş (gol, direk veya korner şansı).
- Savunmadaki Taraf (Top Rakipte):
  1. `Yüksek Pres`: `Kısa Pas`'ı boğar ve top kapar, ancak `Ara Pası` ve `Duvar Pası`'na yakalanır!
  2. `Kanadı Kapat`: `Kanada Aç` ve kanat ortalarını keser.
  3. `Ofsayt Tuzağı`: `Ara Pası / Derin Top` hamlesini ofsayta düşürür; ancak rakip `Çalım` veya `Duvar Pası` seçtiyse savunma arkası açılır!
  4. `Ayakta / Omuz Müdahalesi`: Düşük faul riskiyle dengeli savunma (`Duvar Pası`'nı bozabilir, hızlı çalıma geçilebilir).
  5. `Yatarak Müdahale (Kayarak)`: `Çalım` ve `Şut` anını çok yüksek güçle keser ama ıslak zeminde veya geç kalınca faul, `Sarı/Kırmızı Kart` ve frikik/penaltı riski taşır!
  6. `Blok / Alan Kapat`: `Uzaktan Şut`'u ve `Duvar Pası`'nı engeller, korner veya hızlı çıkış arar.
- Kendi Savunma Hattından Çıkış (Top Senin Defansındayken):
  1. `Bek Bindirmesi (Kanattan Çık)`: Güvenle orta saha kanadına çıkar; rakip `Yüksek Pres` kurduysa arkada boşluk yakalar.
  2. `Uzun Top (Forvete Şişir)`: Baskıyı tamamen atlayıp doğrudan hücuma veya hava topu savaşına yollar (`5-3-2` ve `4-4-2` ile etkili).
  3. `Kaleciye Dön & Soğut`: Baskıyı kırıp oyunu rahatlatır (rakip çok sert `Yüksek Pres` yaptıysa korner/hata riski taşır).
- Kanat / Çapraz Hücumu (Top `Sol/Sağ Çapraz`da İken):
  1. `Havadan Orta`: Ceza sahasında `Kafa / Vole / Rövaşata` anı açar.
  2. `Yerden Geriye Çıkar (Cut-Back)`: Yayın önündeki boş arkadaşına yerden çıkarır (`Plase` veya `Sert Şut` için ideal).
  3. `İçe Kat Et`: Topu merkeze çekip doğrudan `Trivela` veya `Çalım` açısı yaratır.

---

## 4. KONDİSYON, KARTLAR & OYUNCU DEĞİŞİKLİĞİ
- Her takım maçta `100` Kondisyon ile başlar; `Yüksek Pres` ve `Çalım` kondisyonu daha hızlı düşürür (`60.` dakikadan sonra yorgun takımda şut ve pas isabeti azalır).
- `3` Oyuncu Değişikliği Hakkı: `45'` Devre Arası veya duran toplarda kullanılarak `+20` Kondisyon ve seçilen bölgeye (`Savunma / Orta / Hücum`) `+2` taze güç sağlar.
- `1` Kez Diziliş Değiştirme Hakkı: Maç içinde taktiki değiştirmek (`ör. 4-4-2 -> 4-3-3` veya `5-3-2`) özel bir hamledir; her maçta yalnızca `1` kez (`45'` Devre Arası veya `60'+` sonrasında) yapılabilir!
- `Sarı & Kırmızı Kart Kuralları`:
  - Aynı hatta veya oyuncuya `2.` Sarı Kart = `Kırmızı Kart`.
  - Her `Kırmızı Kart` kalan dakikalarda seçilen bir hatta `-2` kalıcı güç cezası verir. Kaleci kırmızı kart görürse `1` değişiklik hakkıyla yedek kaleci girer; değişiklik hakkı kalmadıysa saha oyuncusu kaleye geçer (`-2` kaleci kurtarış gücü).
  - Maksimum Kırmızı Kart Sınırı (Gerçek Futbol Kuralı): Bir takım maçta `5` Kırmızı Kart görürse (sahada `7` kişiden az kalırsa) maç anında biter ve `3-0` Hükmen Mağlubiyet ilan edilir!
- `Sakatlık Sınırı`: Maçta değişiklik hakkı varken sakatlık değişiklikle kapatılır; değişiklik bittiyse ilgili hat `-1` güç alır (toplam en fazla `2` sakatlık cezası birikir).
