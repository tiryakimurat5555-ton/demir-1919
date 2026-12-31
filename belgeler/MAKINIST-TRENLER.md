# MAKİNİST — 10 Kaçak Tren & 10 Kabin Müdahale Sistemi

> Bağlı Motor: `14_makinist_motor.md`

---

## 1. `10` BENZERSİZ KAÇAK TREN (FARKLI AĞIRLIK, HIZ, MAKAS & ZAYIFLIK)
Her maç başında oyuncu `10` trenden birini seçer (`5–7` vagon | `90–125 km/s` başlangıç hızı):
1. `Yolcu Ekspresi` (`140 HP | 105 km/s | 0.4 sn makas | 5 Vagon`): Makaslara çok hızlı girer, ancak çarpışma hasarı yüksektir.
2. `Ağır Kömür Devi` (`240 HP | 95 km/s | 0.8 sn makas | 7 Vagon`): Küçük ray barikatlarını koçbaşıyla ezer, fakat fren mesafesi çok uzundur.
3. `Kimyasal Tanker` (`160 HP | 100 km/s | 0.7 sn makas | 6 Vagon`): Keskin virajlarda veya `85%+` ısıda sarsılırsa patlama riski taşır!
4. `Askeri Mühimmat Treni` (`220 HP | 105 km/s | 0.7 sn makas | 6 Vagon`): Dış taş/rüzgar hasarına dayanıklıdır; ancak vagon yangını `4 sn` içinde söndürülmezse zincir patlar.
5. `Buzkıran Lokomotif` (`210 HP | 95 km/s | 0.6 sn makas | 6 Vagon`): Donmuş makas ve buzlanmadan yarı etkilenir; sıcak tünelde kazanı hızlı ısınır.
6. `Altın Zırhlısı` (`260 HP | 90 km/s | 0.9 sn makas | 6 Vagon`): En yüksek dayanıklılık (`260 HP`), fakat en yavaş makas dönüşüne sahiptir.
7. `Manyetik Hızlı Ekspres` (`150 HP | 125 km/s | 0.4 sn makas | 5 Vagon`): En hızlı trendir; yalnızca `Manyetik Çapa` ve `Dinamik Fren` ile dizginlenir.
8. `Eski Buharlı Posta Treni` (`170 HP | 92 km/s | 0.6 sn makas | 5 Vagon`): Buhar tahliyesi çok etkilidir (`-25%` basınç), ancak valfleri sık tıkanır.
9. `Nükleer Atık Konvoyu` (`200 HP | 100 km/s | 0.7 sn makas | 6 Vagon`): Vagon koparma yapıldığında arkada kalan tehlike yüzünden puan düşer ama hızı korumak zorunludur!
10. `Çelik Döküm Yük Treni` (`230 HP | 98 km/s | 0.8 sn makas | 7 Vagon`): Sıcaklığa ve eğime dayanıklıdır; ağır yükü yüzünden vagon feda etme burada çok etkilidir (`+16%` fren).

---

## 2. `10` KABİN MÜDAHALE & FREN SİSTEMİ
Temel `4` kontrol (`Makas Sol/Sağ`, `Dinamik Fren`, `Buhar Tahliye`, `Vagon Koparma`) her trende açıktır; maç başında oyuncu ek olarak `4` özel kabin donanımı seçer (`spam yok`, stok ve bekleme sürelidir):
1. `Dinamik Fren` (`10 sn` bekleme): Hızı `-18 km/s` düşürür (`Buzlanma` varsa işe yaramaz, balatayı ısıtır!).
2. `Buhar Tahliye Valfi` (`8 sn` bekleme): Kazan basıncını `-22%` düşürür ve `-10 km/s` yavaşlatır.
3. `Raya Kum Püskürtme` (`4` Kullanım): `5 sn` boyunca buzlanmayı ve kaymayı tamamen keser!
4. `Buharlı Makas Isıtıcı` (`12 sn` bekleme): Donmuş ray makasını `1.2 sn`'de çözer.
5. `Vagon Kancası Koparma` (`6` Vagon -> En fazla `4` vagon feda edilebilir): Ağır/yanan arka vagonu bırakır; tren ağırlığı `-15%` hafifler ve fren gücü kalıcı `+12%` artar!
6. `Kazan Soğutma Suyu` (`3` Kullanım): Aşırı ısınmış kazanı anında `-35%` soğutur.
7. `Ön Koçbaşı Kilidi` (`16 sn` bekleme): Tek bir kaya/barikatı `15 HP` hasarla yarıp geçer (karşıdan gelen trene işlemez!).
8. `Paralel Kurtarma Kancası` (`2` Kullanım): Yan raya yanaşan yardım lokomotifine kenetlenip hızı `-35 km/s` birden düşürür!
9. `Acil Köpük Söndürücü` (`3` Kullanım): Balata veya vagon yangınını anında söndürür.
10. `Manyetik Ray Çapası` (`2` Kullanım): Yere tutunup hızı `-30 km/s` keser (son `2 km` durdurma rampası için altın değerindedir!).
