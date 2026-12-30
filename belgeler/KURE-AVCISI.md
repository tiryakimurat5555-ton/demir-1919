# KÜRE AVCISI (Çalışma Adı) — Gerçek Zamanlı Asimetrik Balon & Yaratık Motoru

> Kategori: Gerçek Zamanlı Oyunlar | Tür: Sesli Nişan, Duvar Sekmeli (Bank Shot) Balon Koparma & Kademeli Hayatta Kalma
> Oyuncu Modu: Tek Kişi Sonsuz Skor | `1v1` Rakip Tavanına Sıra Atmalı Yarış | Bota Karşı
> Bağlı Dosyalar: `11a_altmis_yaratik_ve_engeller.md` | `11b_tasarim_ses_ve_metinler.md` | `11c_detayli_ses_yonergesi.md`

---

## 1. ASİMETRİK ALTİGEN IZGARA & OYUN KURULUMU (`RoomConfig`)
- Altıgen (`Hex`) Izgara Ölçeği:
  - `Standart (9 / 8 Sütun)`: Tek satırda `9`, kaydırılmış çift satırda `8` yuva; `10` satır derinlik (`En hızlı TalkBack taraması`).
  - `Geniş (11 / 10 Sütun — Klasik Genişlik)`: Tek satırda `11`, kaydırılmış satırda `10` yuva; `12` satır derinlik.
- Asimetrik Prosedürel Üretim (Bölüm Yok!):
  - Sabit "1. Bölüm, 2. Bölüm" haritaları yoktur. Hem başlangıçtaki ilk `5` satır hem de sonradan yukarıdan inen yeni satırlar asimetrik boşluklar, renk kümeleri ve duvar sekmesi koridorları bırakacak şekilde rastgele örülür.
- `RoomConfig`: `mode` (`"solo_endless" | "vs_1v1" | "vs_bots"`), `grid_width` (`"9_8" | "11_10"`), `shot_timer_sec` (`10 | 12 | 15 | 0`), `miss_drop_limit` (`3 | 4 | 5`), `color_count` (`5 | 6` renk), `verbosity`.

---

## 2. EKRAN OKUYUCU UYUMLU NİŞAN & DUVAR SEKMESİ (`BANK SHOT`) SİSTEMİ
Görme engelli oyuncunun sağ/sol duvardan sektirip üst iç kısımlardaki kökleri vurabilmesi için şu ışın tarama sistemi çalışır:
- Fırlatıcı Konumu & İlk Pozisyon: Fırlatıcı en alt orta noktada sabit durur ve her atış sonrası (veya maç başında) `0°` (tam orta dikey) açıda hazırdır; başlangıçta üst `5` satır asimetrik doludur, alt kısım boştur.
- `13` Net Nişan Açısı (`-60°` ... `0°` ... `+60°`, Sola / Sağa dokunarak veya ok tuşlarıyla değişir).
- Açı her değiştiğinde motor ışını (`raycast`) gerçek zamanlı hesaplar ve stereo ses + TalkBack ile anında okur:
  - Düz Atış: `"Merkez Sağ: Mavi (2'li grup — patlar)"` veya `"Sol: Kırmızı (Eşleşme yok)"`.
  - Duvar Sekmesi (`Bank Shot`): `"Sol Duvar Sekmesi -> Üst İç 3. Sıra Yeşil (Kancalı Yengeç altı — çarparsa 7 küre kopar!)"`.
- Stereo Ses İpucu: Duvar sekmesi olan açıda önce kısa bir `"duvar sekme tıkı"` çalar, ardından hedefin konumuna göre (sol/sağ kulaklık panlaması) eşleşme tonu duyulur!
- Ateş & Küre Değiştirme: Alt kısımda aktif küre + `1` adet `Sıradaki Küre` bulunur; oyuncu `Değiştir` tuşuyla ikisi arasında geçiş yapabilir.
- Rastgele Küre Üretimi & Spam/İstismar Önleme: Yeni küreler sahada o an mevcut olan renklerden rastgele çekilir (o an sahada hiç bulunmayan renk fırlatıcıya gelmez; ancak tavan yeni sırayla o rengi tekrar indirirse yeniden aktif olur). Oyuncunun hiç nişan almadan sürekli aynı sabit açıya basarak istismar yapmasını önlemek için üst üste `3` atış aynı açıya yapılırsa gelen yeni küre o hedefteki renkten farklı üretilir!

---

## 3. TAVAN BASKISI, SKOR & 4 KADEMELİ İLERLEME
- Tavan İnme Kuralı (`Ayarlanabilir`):
  1. `Iskalama Sayacı`: Eşleştirme yapamayan her `4` (`miss_drop_limit`) boşa atışta tavan asimetrik `1` yeni sıra indirir.
  2. `Gerçek Zamanlı Atış Süresi`: Her atış için `12` (`shot_timer_sec`) saniyelik sayaç işler (son `3` sn tik-tak uyarısı); süre dolarsa o anki açıyla ateşlenir veya tavan `1` sıra iner. Tavan tehlike çizgisine son `2` sıraya yaklaştığında kritik nabız/uyarı sesi başlar!
- Koparma & Zincirleme Düşüş (Havada Asılı Kalma Yok!):
  - `3+` aynı renk eşleştiğinde patlar (`+10` puan/küre).
  - Tavana bağlı yolu kesilen — yani üstü/etrafı boşaltılan — hem tüm normal küreler hem de tüm yaratıklar ve engeller (en zırhlı ve patron yaratıklar dahil!) yerçekimiyle aşağı kopup düşer! Kopan normal küreler `+25` puan, etrafı boşaltılarak düşürülen yaratıklar ise kendi puanına ek olarak `2×` Kök Koparma Bonusu verir.
  - Seri Kombo Çarpanı: Arka arkaya isabetli patlatmalarda `2.` seri `1.5×`, `3+` seri `2×` puan çarpanı uygulanır (ıskalamada sıfırlanır).
  - Tek atışta `6+` küre koparılırsa tavan baskı sayacı sıfırlanır (ve `10+` koparmada tavan `1` sıra yukarı itilir!).
- `4` Kademeli İlerleme (`60` Yaratık Havuzu):
  - `Kademe 1 (0 – 1.999 Puan)`: Havuzdaki `1–15` numaralı hafif yaratık/engellerden rastgele gelir.
  - `Kademe 2 (2.000 – 4.999 Puan)`: `16–30` numaralı orta engeller açılır (duvar sekmesiyle üstten koparma gerektirir!).
  - `Kademe 3 (5.000 – 8.999 Puan)`: `31–45` numaralı sert engeller açılır.
  - `Kademe 4 (9.000+ Puan)`: `46–60` numaralı elit/patron engeller devreye girer!
- `1v1` / Bot Modu: Tek atışta `7+` küre koparan oyuncu rakibin tavanına `+1` asimetrik engel sırası gönderir; tavanı alt çizgiye inen kaybeder.

---

## 4. 5 ÖZEL KÜRE (KOMBO & YARATIK KIRMA ÖDÜLÜ)
Arka arkaya `3` isabetli patlatmada veya kademe geçişinde rastgele `1` özel küre kazanılır:
1. `Bomba Küresi`: Çarptığı yerin etrafındaki `7` yuvayı renge bakmaksızın patlatır.
2. `Delici Işın Küresi`: Seçilen açı boyunca tek çizgideki tüm normal küreleri delip geçer.
3. `Boya / Prizma Küresi`: Çarptığı her renkle eşleşir ve dokunduğu komşu küreleri kendi rengine boyar.
4. `Alev Küresi`: Zehirli, donmuş ve sarmaşık yaratıkları tek vuruşta yakıp açar.
5. `Çift Sekme Küresi`: Çapraz duvardan `2` kez sekerek en derindeki kilitli köklere ulaşır!
- `4` Geçici Güçlendirme (`K2+` yaratıklardan `%15` ihtimalle veya `6+` koparmadan düşer):
  1. `Zaman Dondurucu`: Bir sonraki atışta süre sayacını durdurur.
  2. `Çift Puan Aurası`: Sonraki `3` atışta tüm puanlar `2×` yazılır.
  3. `Üçlü Küre Seçimi`: Sonraki `3` atışta sıradaki `3` küreden istediğini seçersin.
  4. `Tavan Kancası`: Tavanın bir sonraki inişini `1` kez tamamen engeller.
