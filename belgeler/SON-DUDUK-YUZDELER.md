# SON DÜDÜK — Arka Plan Çözümleme Formülü, Kondisyon & Karşıtlık Yüzde Matrisi

> Bağlı Motor: `SON-DUDUK.md` | `SON-DUDUK-VURUSLAR.md`
> Amaç: Oyuncu ekranda yalnızca sade futbol hamleleri görür; arka plandaki motor tüm sonuçları bu net yüzde ve formüllere göre hesaplar.

---

## 1. ARKA PLAN ÇÖZÜMLEME FORMÜLÜ (`6` DEĞİŞKEN)
Her pozisyonda başarı ihtimali şu formülle hesaplanır (alt sınır `%10`, üst sınır `%95`):
`Net Başarı (%) = Baz Hamle Uyumu (%) + Diziliş & Tarz Farkı (her +1 = +%4) + Kondisyon Etkisi + Kart/Hava Etkisi`

---

## 2. KONDİSYON SİSTEMİ (`0–100` TÜKENME & DEĞİŞİKLİK ETKİSİ)
- Başlangıç: Her iki takım maça `100` Kondisyon ile başlar.
- Pozisyon Başı Tüketim:
  - Standart hamle (`Kısa Pas`, `Blok`, `Ofsayt Tuzağı`, `Ayakta Müdahale`): `-3` Kondisyon.
  - Yoğun hamle (`Yüksek Pres`, `Çalım`, `Duvar Pası`, `Bek Bindirmesi`, `Yatarak Müdahale`): `-5` Kondisyon.
  - Duran top / `Kaleciye Dön`: `-1` Kondisyon (`45'` Devre Arası tüm takıma otomatik `+8` nefes verir).
- Kondisyon Etkileri:
  - `%70–100`: Ceza yok (`%0`).
  - `%40–69` (Yorgun): Pas/şut başarısı `-%8`, faul riski `+%5`.
  - `%0–39` (Tükenmiş): Pas/şut başarısı `-%18`, faul/sakatlık riski `+%12`.
- Değişiklik (`3/3`): Her değişiklik anında `+20` Kondisyon (max `100`) ve seçilen hatta `+2` güç verir.

---

## 3. ORTA SAHA & HÜCUM vs SAVUNMA KARŞILIK YÜZDE MATRİSİ (BAZ BAŞARI %)
Hücum hamlesinin (satır) savunma hamlesine (sütun) karşı baz başarı ve yan olay yüzdeleri:

- `Kısa Pas` vs:
  - `Yüksek Pres`: `%35` (Top kaybı `%65`) | `Kanadı Kapat`: `%80` | `Ofsayt Tuzağı`: `%85` | `Ayakta/Omuz`: `%65` | `Yatarak`: `%70` (`%20` faul) | `Blok`: `%75`.
- `Duvar Pası (Ver-Kaç)` vs:
  - `Yüksek Pres`: `%80` (Presi deler!) | `Kanadı Kapat`: `%70` | `Ofsayt Tuzağı`: `%82` | `Ayakta/Omuz`: `%55` | `Yatarak`: `%60` (`%25` faul) | `Blok / Alan Kapat`: `%35` (Kesilir).
- `Kanada Aç` vs:
  - `Yüksek Pres`: `%75` | `Kanadı Kapat`: `%35` (Korner `%15`) | `Ofsayt Tuzağı`: `%80` | `Ayakta/Omuz`: `%68` | `Yatarak`: `%65` (`%20` faul) | `Blok`: `%75`.
- `Ara Pası / Derin Top` vs:
  - `Yüksek Pres`: `%78` (Ceza sahasına iner!) | `Kanadı Kapat`: `%68` | `Ofsayt Tuzağı`: `%25` (`%65` Ofsayt!) | `Ayakta/Omuz`: `%60` | `Yatarak`: `%55` (`%25` faul) | `Blok`: `%50`.
- `Çalım / Bire Bir` vs:
  - `Yüksek Pres`: `%65` | `Kanadı Kapat`: `%60` | `Ofsayt Tuzağı`: `%80` | `Ayakta/Omuz`: `%55` | `Yatarak`: `%35` (`%40` faul / kart!) | `Blok`: `%65`.
- `Uzaktan Şut` vs:
  - `Yüksek Pres`: `%22` gol/isabet (`%20` korner) | `Blok / Alan Kapat`: `%10` isabet (`%35` korner/sekme) | Diğerleri: `%18` isabet (`%15` direk/korner).

### 3.1 Geriden Çıkış & Kanat Çapraz Yüzdeleri
- `Bek Bindirmesi`: `Yüksek Pres`e karşı `%75`, `Kanadı Kapat`a karşı `%40`.
- `Uzun Top`: `Yüksek Pres`i atlar (`%62` kontrol), `5-3-2` savunmaya karşı `%45`.
- `Kaleciye Dön`: Güvenli `%88`, ancak `Yüksek Pres`e karşı `%18` hata/korner riski.
- `Havadan Orta` / `Cut-Back` / `İçe Kat Et`: `Kanadı Kapat`a karşı `%42`, diğerlerine karşı `%72–78` ceza sahasına iner.

---

## 4. CEZA SAHASI, ŞUT & DURAN TOP ÇÖZÜMLEME YÜZDELERİ
- `Kafa Vuruşu` (`%75` isabet) | `Gelişine Vole` (`%55` isabet) | `Rövaşata` (`%35` isabet, tutarsa Kaleci kurtarışı `-%30`).
- `Yakın Hava Markajı`: Yukarıdaki hava vuruşlarının isabetini `-%22` düşürür.
- `Şuta Blok / Vücut Koy`: `Yerden Sert` ve `Plase` şut gücünü `-%25` düşürür (`%30` Korner).
- `Pas Açısını Kapat`: `Topuk Pası / Rabona` başarısını `%75 -> %30`'a düşürür; `Aşırtma`ya karşı `+%15` açık verir.
- `Son Adam Müdahalesi`: Bire birde `%60` topu keser, ama `%35` ihtimalle `Penaltı + Kart` verir!
- Kaleci Köşe Eşleşmesi:
  - Kaleci doğru köşeyi bilirse kurtarış baz `%72`; yanlış köşede `%18` (yalnızca direk/aut veya çok zayıf vuruşta kurtarır).
  - `Çık ve Açıyı Kapat`: `Yerden Sert/Plase`'ye `%68` kurtarış, ama `Aşırtma`ya karşı `%15` (neredeyse kesin gol!).
  - `Ortada Kal`: `Panenka`'yı `%85` yakalar, köşe şutlarında `%12`!
- `Frikik & Baraj`:
  - `Barajı Zıplat` vs `Baraj Üstü`: `%70` keser | vs `Baraj Altı Yerden`: `%10` keser (geçer!).
  - `Baraj Altı Yatan Oyuncu` vs `Baraj Altı Yerden`: `%90` keser | vs `Baraj Üstü`: `%40` keser.
- `Zaman Geçirme` (`70'+`): `+3` dakika eritir (`90+` uzatmasına `+1` ekler), `%50` Sarı Kart riski.
- `Penaltı Aldatma (Simülasyon)`: `%30` Penaltı, `%70` Sarı Kart + Top Rakibe.
- `Hava Koşulları`: `Yağmur` (`Yatarak Müdahale` faulü `+%12`, yerden şut sekmesi `+%15`), `Rüzgar` (`Trivela` ve `Uzun Degaj` sapması `-%12`).
