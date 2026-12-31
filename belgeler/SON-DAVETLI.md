# SON DAVETLİ — 8 Odalı Gizli Görev & Kanıt Çıkarım Motoru

> Tür: Gerçek Zamanlı Oda Geçişi, Kanıt Çıkarımı & Duraklamalı Oylama (`Solo+Bot` veya `4–10` Oyuncu)
> Bağlı Dosyalar: `15a_sekiz_oda_ve_fonksiyonlari.md` | `15b_ondort_rol_gorevler_ve_kanitlar.md` | `15c_denge_metinler_ve_ses_haritasi.md`

---

## 1. ANA KONSEPT & KAZANMA KOŞULLARI
- Fırtınalı bir gecede dev bir konakta mahsur kalan `4–10` davetli (veya `Solo` modda `1` oyuncu + `5–7` akıllı bot) arasında `Katil(ler)` ve `3. Taraf` gizli roller vardır!
- Her Oyuncunun `3` Gizli Görevi Vardır: Görevini yapan herkes odalarda doğal ses, ışık veya fiziksel iz bırakır (`"Kütüphane'den kasa sesi geldi"` veya üstüne `Kül / Çamur` bulaşması) — yani kimse kuru kuru beklemez, her hamle kanıt veya şüphe üretir.
- 3 Farklı Kazanma Yolu:
  1. `Konuklar Kazanır`: Tüm `Katiller` oylama veya özel rolle etkisiz hale getirilirse VEYA Konuklar toplam konak görev kotasını (`%100` kaçış/polis çağırma şartını) tamamlarsa!
  2. `Katil Ekibi Kazanır`: Hayatta kalan Konuk sayısı Katil sayısına eşitlenirse VEYA Katiller konağın `3` ana sabotajını (`Elektrik + Telefon + Çıkış Kapısı`) tamamlayıp karanlığı kurarsa!
  3. `3. Taraf (Bağımsızlar)`: `Kasa Hırsızı` (`3` mücevher çalarsa), `Kışkırtıcı` (oylamayla kendisini attırırsa) veya `İntikamcı` (gizli hedefini indirirse) tek başına kazanır!

---

## 2. GERÇEK ZAMANLI AKIŞ & DURAKLAMALI OYLAMA (`HYBRID`)
1. Faz 1 — Gerçek Zamanlı Konak Keşfi, Görev & İnfaz:
   - Oyuncular `8` odadan birine dokunduğunda `2.5–4.0 sn`'de koridordan yürür, odadaki `3` fonksiyondan birini veya `Rol Yeteneğini` gerçek zamanlı kullanır.
   - `Katil` aynı odada yakaladığı hedefe `İnfaz` atabilir (`20 sn` infaz bekleme — spam yok!); infaz anında odada gerçek `1` kanıt (`Barut`, `Zehir`, `Kırık Cam`, `Kesik Kumaş`) ve ölüm zamanı damgası oluşur.
   - Ölü Konuklar: Elenen masum konuklar sessiz hayalet olarak odalara girip kendi kalan görevlerinden en fazla `1` tanesini gizlice tamamlayabilir (oy ve ses çıkaramaz; son görevleri hayattakiler bitirmelidir!).
2. Faz 2 — Ceset Bildirme, Çan & Oylama (`45 sn` Duraklama):
   - Bir oyuncu ceset bulunan odaya girip `Cesedi Bildir` bastığında veya `Saat Kulesi` çanını çaldığında gerçek zaman durur.
   - Sistem cesedin bulunduğu odayı, ölüm zamanını (`kaç sn önce`), odada kalan gerçek/sahte kanıtları ve koridor geçişlerini TalkBack'e okur; ardından `45 sn` tartışma ve `Mahzen` oylaması yapılır!

---

## 3. DİKEY `TAP-ONLY` ERİŞİM MİMARİSİ (`3` BLOK)
1. Üst Blok (`Konak Durumu & Görev Çubuğu`): `Tur`, `Elektrik (Açık/Kesik)`, `Görev İlerlemesi (%)`, `Senin Bulunduğun Oda` ve `Üstündeki İzler (Örn. Çamurlu Ayakkabı!)`.
2. Orta Blok (`8 Oda Seçici & Oda Fonksiyonları`): Dokunduğun odanın `3` aktif fonksiyonu açılır (`Örn. Kütüphane -> Kasayı Aç | Kitap İpucu Ara | Gizlen`).
3. Alt Blok (`Rol Yeteneği + Kanıt Defteri + Oy Ver`): Kendi rol hamlen, topladığın kanıtları sesli okuma ve oylama tuşu.
