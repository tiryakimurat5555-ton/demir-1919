# SON DÜDÜK — Garip Futbol Olayları, Hakem, Takım Profilleri & Kupa

> Bağlı Motor: `SON-DUDUK.md` | `SON-DUDUK-VURUSLAR.md`

---

## 1. FUTBOLUN İNCE OYUNLARI, GARİP OLAYLAR & HAKEM (`17` DURUM)
1. Zaman Geçirme / Dakika Oyalama (`%50` Sarı Kart Riski):
   - Önde olan takım (`70'+` dakikalarda) `Zaman Geçir` seçebilir: Maç saatinden ekstra `+3` dakika eritir (ve `90+` uzatmasına yalnızca `+1` eklenir), ancak %50 ihtimalle hakem `Zaman Geçirmeden Sarı Kart` gösterir (ikinci sarıysa kırmızı kart!).
2. Penaltı Aldatma (Simülasyon):
   - Ceza sahası içinde `Çalım` yerine gizlice `Kendini Bırak` seçilebilir: %30 ihtimalle hakem kanar ve Penaltı verir; %70 ihtimalle yakalanırsın (`Sarı Kart + Top Rakibe Geçer`)!
3. VAR İncelemesi:
   - Şüpheli gol, milimetrik ofsayt veya ceza sahası müdahalesinde `%25` ihtimalle hakem `VAR`'a gider (`Gol İptal / Ofsayt Yok Gol Geçerli / Penaltı Verildi / Karar Değişmedi`).
4. Direkten Dönen Top & Karambol:
   - Şut direkten döndüğünde top hemen çıkmaz — `1` turluk `Ceza Sahası Karambolü` açılır (`Tamamla / Vole` vs `Uzaklaştır / Üstüne Yat`).
5. Kaleciye Geri Pas Baskısı:
   - Savunma/orta sahada sıkışan takım topu korumak için kaleciye döner; ancak rakip `Yüksek Pres` seçtiyse kaleci topu taca/kornere atmak zorunda kalır (veya hata riski doğar).
6. Son Dakika Kalecinin Korneye Çıkması (`88'+` Gerideyken):
   - Geride olan takım son dakikalardaki kornerde `Kaleciyi İleri Çıkar` seçebilir: Kafa vuruşu gücü `+4` artar, ama top kapılırsa rakip boş kaleye uzaktan gol atabilir!
7. Sakatlık & Zorunlu Değişiklik:
   - Ağır müdahale sonrası oyuncuda geçici sakatlık çıkabilir (`Değişiklik hakkın varsa taze oyuncu sok, yoksa o hat -1 güç oynar`).
8. Hava & Zemin Koşulları:
   - `Yağmurlu Zemin`: Kayarak müdahale mesafesi uzar (faul riski artar), yerden sert şutlar kaleciden sekebilir!
   - `Rüzgarlı Hava`: Uzun degaj ve trivela falsoları rastgele sapma yaşayabilir.
9. Top Toplayıcı & Hızlı Taç Sürprizi:
   - Savunma yerleşmeden hızlı taç kullanılırsa rakip bir hat boyunca `-1` eksik yakalanır.
10. Hakeme Sert İtiraz:
    - Aleyhte kararda itiraz eden kaptan sarı kart görebilir veya hakem üzerinde baskı kurup sonraki sınır kararını lehine çekebilir.
11. Çift Sarı / Kırmızı Kart:
    - İkinci sarıdan atılan oyuncu sonrası takım seçilen hatta `-2` kalıcı güç kaybeder.
12. Barajda Görüş Kapanması:
    - Çok kalabalık baraj (`Zıplayan + Yatık`) kalecinin ilk çıkış hızını `1` kademe düşürür.
13. Taraftar İtişi (`75'+`):
    - Ev sahibi veya `1` farkla geride olan takım son `15` dakikada `+1` tempo kazanır.
14. Uzatmalar & Seri Penaltılar:
    - Kupa/final maçlarında `90'` berabere biterse `2×15` dakika (`6` hızlı pozisyon) uzatma, yine eşitse `5`'li Seri Penaltı Atışları oynanır!
15. Çizgiden Top Çıkarma (Son Anda Kurtarış):
    - Kaleci geçildikten sonra `%15` ihtimalle (özellikle `5-3-2` veya `Demir Savunma` varken) savunmacı topu çizgiden çıkarır — pozisyon `Korner` veya `Karambol` olarak devam eder!
16. Elle Oynama (`Frikik` veya `VAR + Penaltı`):
    - Sert şut veya ortada düşük ihtimalle savunmanın eline çarpabilir: ceza sahası dışındaysa `Frikik`, içindeyse `VAR` incelemesi ardından `Penaltı` verilir.
17. Ters Dokunuş (Kendi Kalesine Gol):
    - Özellikle `Yağmurlu Zemin` veya sert kanat ortasında çok nadir (`%5`) savunma ters dokunup kendi ağlarını sarsabilir.

---

## 2. 8 FARKLI TAKIM PROFİLİ (TARZ SEÇİMİ)
Oyuncular (ve botlar) maç başında kendi oyun tarzını seçer:
1. `Kanat Fırtınası`: Kanada aç ve orta isabeti `+2`.
2. `Demir Savunma`: Blok, ofsayt tuzağı ve sur direnci `+2`.
3. `Pas Makinesi`: Kısa pas ve ara pasında top kaybı yarıya iner.
4. `Duran Top Ustası`: Korner, frikik ve uzun taçlarda `+2` isabet.
5. `Yüksek Pres Ekibi`: Yüksek pres gücü `+2` (kondisyon biraz hızlı düşer).
6. `Uzaktan Şutörler`: Trivela ve uzaktan şut gücü `+2`.
7. `Kontra Şimşeği`: Topu kaptığı ilk hamlede `+2` hız bonusu.
8. `Sert & İnatçı`: İkili mücadele ve kondisyon dayanıklılığı `+2`.

---

## 3. 4 / 8 TAKIMLI ELEME KUPASI (`cup_4` | `cup_8`)
- Tek maç dışında `4` veya `8` takımlı eleme turnuvası açılabilir (`Çeyrek Final -> Yarı Final -> Final`).
- Önceki maçta `Kırmızı Kart` gören takım bir sonraki turda `-1` güç eksik başlar; oyuncular arası yorgunluk kupa atmosferini canlı tutar.
