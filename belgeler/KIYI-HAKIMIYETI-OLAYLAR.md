# TAKIMADA KUŞATMASI — Olaylar, Erişilebilir Tasarım & Ses Yönergesi

> Bağlı Motor: `KIYI-HAKIMIYETI.md` | `KIYI-HAKIMIYETI-ADALAR.md` | `KIYI-HAKIMIYETI-BINALAR.md` | `KIYI-HAKIMIYETI-EFSANELER.md`

---

## 1. 20 KONTROLLÜ RASTGELE OLAY (DÜNYA, DENİZ & FELAKET TESTİ)
Her tur başında veya seferde tetiklenen olaylar şansla değil hazırlıkla aşılır:
1. `Kuzey Ayazı`: Tüm adalarda `Isı` düşer; `Kürk` veya `Kamp Ateşi` yoksa Lider `-5 HP` alır.
2. `Deniz Sisi`: Tüm `Keşif Tekneleri` bu tur çalışmaz; `Dürbün Evi` olan ada etkilenmez.
3. `Kıyıya Vuran Enkaz`: Rastgele `2` adaya `+2 Odun` ve `+1` rastgele özel kaynak vurur.
4. `Kuzey Kurt Sürüsü`: Gece köye saldırı gelir (`15` güç); `Sur + Nöbetçi` yoksa `3 Erzak` yağmalanır.
5. `Altın Rüzgar`: Bu tur yapılan tüm ticaret anlaşmaları ekstra `+4 Refah Puanı` verir.
6. `Fırtınalı Deniz`: Açık denizdeki gemiler `1` tur gecikir (`Hızlı Tersane` hariç).
7. `Bereketli Hasat`: Tüm `Tarla` ve `Avcı Kulübeleri` bu tur `+2` ekstra `Erzak` üretir.
8. `Kırağı & Zehir Yağmuru`: `Kehribar Mührü` olmayan sefer liderleri `-4 HP` alır.
9. `Kayıp Harabe Haritası`: En yakındaki boş adanın vahşi bölgesindeki ganimet `2×` görünür.
10. `Korsan Yağmacı Teknesi`: Tarafsız korsan teknesi en zayıf surlu adayı yoklar (`Sur < 20` ise `-2` kaynak çalar).
11. `Maden Damarı Açılması`: Tüm `Taş Ocağı` ve `Derin Kuyu` binaları bu tur `+2` ekstra ürün verir.
12. `Sessiz Gece`: Bu gece hiç yaratık baskını olmaz; tüm yaralı Liderler `+5 HP` dinlenir.
13. `Yanardağ — Kor & Toz Yağmuru`: `Kızıl Krater` patladı! Tüm adalarda `Tarlalar -1 Erzak` verir (`Krater Valfi` kapatılmadıysa).
14. `Yanardağ — Kor Fırtınası`: Kızgın taşlar düştü (`Sur/Yapılar -5 Dayanıklılık`, `Taş` binalar etkilenmez).
15. `Girdap — Kıyı Taşkını`: `Uğuldayan Resif` kabardı; tüm adalarda `Sur -5` (`Fener Kulesi` yakılmadıysa).
16. `Girdap — Deniz Girdabı`: Açık denizdeki gemiler `-10 HP` hasar alır (`Savaş Gemisi` dayanır).
17. `Ada İçi Baskın`: `Katman 3+` temizlenmemiş adalarda vahşi yaratıklar köy sınırına iner (`Sur < 15` ise `1` üretim binası `1` tur durur).
18. `Buz Dağı Sürüklenmesi`: Kuzey hattında `1` tur geçit kapanır (`Ateş Oku` veya `Buzul Adası` gemisi geçer).
19. `Kayıp Ticaret Kargosu`: Açık denizde sahipsiz sandık belirir; ilk ulaşan `Savaş/Ticaret` gemisi `+3` rastgele kaynak alır.
20. `Uygun Akıntı`: Tüm adalar arası gemi yolculukları bu tur `1` tur kısalır!

---

## 2. ERİŞİLEBİLİR TASARIM (AZ MENÜ, YÜKSEK DERİNLİK — TAP-ONLY)
Görme engelli oyuncuların `8–10` adalı büyük bir stratejide kaybolmaması için arayüz yalnızca `4` net bloktan oluşur (`48×48 dp`, sürükle-bırak yok):
1. Üst Özet Şeridi: `Tur 8/25 | Ada: Barut Koyu (Korsan) | Köylü: 5 | Odun: 6, Taş: 4, Erzak: 7, Barut: 3 | Lider HP: 26/30 | Puan: 64/150`.
2. Orta Seçim Alanı (`3` Sekme — Menü Boğması Yok):
   - `Köyüm`: Kurulu binalar, boş arsalar, işçi atama (`+` / `-` dokun).
   - `Keşif & Zanaat`: Kendi adanın vahşi bölgesi ve tek dokunuşla üretilebilir eşya listesi.
   - `Takımada & Ticaret`: Diğer `8–10` adanın özeti (`Keşfedildi / Sisli / Dost / Rakip`), ticaret teklifi veya gemi gönderme.
3. Alt Eylem Çubuğu: `AP: 2/3` göstergesi, `Seçili İşlemi Onayla`, `Turu Bitir (Geceye Geç)`.
4. Gece Raporu Paneli: Tur sonunda yalnızca gerçekleşen olayları sırayla ve anlaşılır Türkçe cümlelerle okur.

---

## 3. ÖRNEK OLAY, TİCARET & ELE GEÇİRME METİNLERİ
- Keşif (Hazırlıklı): `Yankılı Kule Harabesi'nde kapalı taş geçide girdin; Meşale yolu aydınlattı, +2 Çınlayan Kristal ve +1 Kurucu Yazıtı topladın!`
- Keşif (Hazırlıksız): `Donmuş Geçit'te tipi bastırdı; Kürk Pelerin olmadığı için -6 HP kaybettin ve çantadaki 1 taşı bırakıp geri döndün!`
- Ticaret Teklifi: `Altın İskele adasından takas teklifi geldi: 2 İpek karşılığında 3 Sert Çelik istiyor. Kabul (+3 Refah Puanı) / Reddet.`
- Ada Ele Geçirme: `Çıkarma başarılı! Bazalt Tapınağı'nın Taş Muhafızı yenildi — ada artık senin sancağın altında, Kurucu Yazıtı üretimi başladı!`
- Anıt Uyarısı: `DİKKAT! Büyücü Adası kendi topraklarında Takımada Dikilitaşı Seviye 2'yi tamamladı!`
- Deniz Savaşı: `Açık denizde çarpışma! Savaş Gemin düşman Çıkarma Gemisi'ni kıyıya varmadan ağır hasara uğrattı!`
- Casusluk Raporu (Başarılı / Yakalandı): `Casus Teknesi Barut Koyu'ndan döndü: Sur Sv 2, 1 Savaş Gemisi, Özel Kaynak: Yüksek.` / `Kıyında bir Casus Teknesi yakalandı — gözcülerin izi kesti!`

---

## 4. SES VERİSİ YÖNERGESİ (KATEGORİ & ORTAM)
- Sabah & Köy: Horoz/kuş sesi, odun kesme, örs çekiç darbesi, su/tarla tırmığı.
- Vahşi Keşif: Rüzgar, bataklık adımı, meşale alevlenmesi, kılıç/yay sesi, zindan kapısı gıcırtısı.
- Deniz & Ticaret: Martı sesi, halat/yelken açılışı, dalga ve gemi düdüğü, sikke/sandık şıngırtısı.
- Gece & Baskın: Kamp ateşi çıtırtısı, uluma, sur kapısına koçbaşı çarpması, savaş borusu ve anıt mühür çanı.
