# HALKA İMPARATORLUĞU — 3 Dönen Halkalı Fantastik Kuşatma Motoru

> Tür: Eşzamanlı Gizli Tur Tabanlı Fantastik Strateji & Kuşatma
> Oyuncu Modu: `1v1` (Kral vs Dış Krallık) | Tek Kişi vs Bot | `1v2 / 1v3` (1 İç Kral vs 2–3 Dış Kuşatmacı)
> Bağlı Dosyalar: `12a_kral_buyucu_kuleler_ve_sovalyeler.md` | `12b_dis_krallik_ejderhalar_rituel_ve_yaratiklar.md` | `12c_kartlar_olaylar_tasarim_ve_ses.md` | `12d_denge_ve_istatistik_tablosu.md` | `12e_olaylar_ve_etkilesimler.md` | `12f_tum_metinler_ve_ses_haritasi.md`

---

## 1. HARİTA MİMARİSİ (`BOŞLUK -> 3 DÖNEN HALKA -> TAHT SARAYI`)
- En Dışta — `Boşluk & Ana Kara İskeleleri` (`4` Ana Yön: `Kuzey`, `Doğu`, `Güney`, `Batı`):
  - Halkaların etrafı dipsiz boşluktur; ana karalardan bu krallığa yüzen köprü/iskelelerle bağlanılır. Dışarıdaki Kral/Kraliçe burada kamp kurar, mana toplar, ritüel başlatır, top/mancınık dizer ve ejderha kaldırır.
- `3. Dış Halka` (`12` Dilim — En Büyük, `30°` dilim, her maç rastgele dağılır; tüm dilimlerde kule yuvası vardır):
  - `2` `Dış Köprü Kapısı` (yıkılınca dış tarafa `+2 Mana` ve `1` Sürpriz Kart ganimeti verir) | `2` `Mana Kristal Tarlası` (`+1 Mana/tur` her biri; kırıldıkça Kral manası `+2 -> +1 -> 0` daralır) | `2` `Sarp Kaya Suru` (`+25` sur dayanıklılığı = `100`) | `2` `Çatlak Zemin` (`Yere Delik/Deprem -1 Mana`, yürüyenler `1` tur yavaşlar — ancak burada başlatılan `Ritüel` `2` turda patlar!) | `2` `Rüzgarlı Burç` (uçanlar inişte `-10 HP` alır) | `2` `Açık Sur` (`75` dayanıklılık).
- `2. Orta Halka` (`8` Dilim — Ortanca, `45°` dilim, her maç rastgele dağılır):
  - `1` `Şövalye Kışlası` (`2` turda `+1` şövalye; yıkılırsa `4` tura düşer) | `1` `Büyü Atölyesi` (buradaki büyü kulesi `+15%` etki alır; yıkılırsa Baş Büyücü beklemesi `+1` uzar) | `2` `Büyü Damarı` (Baş Büyücü `-1 Mana` harcar; kırılırsa dış `Kıvılcım Topu` ve `Dış Kraliçe` büyüleri `+10` ekstra hasar alır) | `2` `Demir Kapı` (`+20` dayanıklılık = `120`) | `2` `Açık Saray Avlusu` (`100` dayanıklılık).
- `1. İç Saray Halkası` (`4` Dilim — En Küçük, `90°` dilim, her maç rastgele dağılır) & Merkez `Taht Sarayı`:
  - `1` `Baş Büyücü Kürsüsü` (`Ehlileştirme +15%`) | `1` `Muhafız Garnizonu` (İç şövalyeler & `Yüzük Muhafızı +8` savunma) | `1` `Taht Kristal Odası` (`Taht Kalkanı` yansıma verir) | `1` `İç Geçit Kapısı` (`130` dayanıklılık).
- `12 - 8 - 4` Kesin Hizalanma Kuralı: Dış Boşluk ve `4` Ana Kara İskelesi sabittir; yalnızca içteki `3` halka (`12 / 8 / 4`) döner. Üç halka farklı boyutta olduğu için geçişler `360°` merkez açısına göre hesaplanır (ör. Dış Dilim `1–3` -> İç Dilim `1` hizasına, Orta Dilim `1–2` -> İç Dilim `1` hizasına bakar). Herhangi bir halka döndürüldüğünde sistem o anki karşılığını otomatik hesaplayıp TalkBack'e doğrudan söyler (`"Dış Dilim 2 -> Karşısı: Orta Dilim 8"`).
- `RoomConfig`: `mode` (`"1v1" | "vs_bot" | "1v2" | "1v3"`), `max_turns` (`16 | 20 | 24`), `start_mana` (`5`), `final_duel` (`true | false`), `turn_timer_sec`, `verbosity`.

---

## 2. TEK KAZANMA & KAYBETME KOŞULU (KESKİN KURAL)
- Saldıran(lar) Kazanır: Merkezdeki `Taht Sarayı` (`220 Dayanıklılık`) ele geçirilirse oyun biter (`final_duel: true` ise son anda `Son Düello` açılır; İç Kral kazanırsa Taht `+45 Dayanıklılık` ile kurtulur, kaybederse oyun biter — `1v2 / 1v3`'te tahta ilk giren taraf düelloya çıkar).
- İçerideki Kral / Kraliçe Kazanır:
  1. Belirlenen tur limiti (`16 | 20 | 24`) boyunca `Taht Sarayı` ayakta kalırsa, VEYA
  2. Dışarıdaki `Kral / Kraliçe` doğrudan birliğinin başında sahaya inmişken savaşta/tuzakta ölürse oyun anında biter ve içerideki Kral kazanır!

---

## 3. HALKA DÖNDÜRME & EŞZAMANLI GİZLİ TUR AKIŞI
1. Faz 1 — Gizli Planlama (`Mana + Kart`):
   - İçerideki Kral/Kraliçe: `Halka Çevir` (`1 Mana`, `Dış`, `Orta` veya `İç` halkalardan istediği `1` tanesini saat yönünde ya da tersine `1` dilim döndürür — `1` turda `1` kez ve aynı halka art arda `2` tur dönemez!), Baş Büyücü hamlesi oynar, şövalye/kule kaydırır.
   - Dışarıdaki Kral/Kraliçe: Kart oynar, `Ritüel` başlatır/sürdürür, `Çağırıcı`'dan dev yaratık getirir, mancınık ateşler, ejderha uçurur veya bizzat birliğinin başına geçer!
2. Faz 2 — Eşzamanlı Çözümleme & Sesli Rapor:
   - İki taraf da onayladığında olaylar şu sırayla çözülür: `1. Baş Büyücü Tuzak/Zemin Büyüleri -> 2. Halka Döndürme -> 3. Top/Mancınık & Ritüel -> 4. Uçan Yaratık & Ehlileştirme -> 5. Şövalye/Birim Çarpışması -> 6. Tur Raporu`.
- Halka Kilidi: Dışarıdaki taraf özel bir `Çark Kilidi / Ağır Çapa` büyüsüyle bir halkayı `1` tur döndürülemez yapabilir (`Kral` kendi yeteneğiyle kilidi kırabilir).
- Kule Limiti, Hiza Bonusu & Birim Hareket Hızı: Her halka diliminde en fazla `1` Kule bulunabilir (`toplam max 8 aktif kule`); `Dış / Orta / İç` halkalarda aynı `360°` açıda hizalanan her `2` kule otomatik `+15%` etki/hasar `Hiza Bonusu` alır. Yürüyen birimler açılan gedikten turda `1` halka içeri ilerler (`Dış -> Orta -> İç -> Taht`); uçan yaratıklar ve ejderhalar `Dış Boşluk`'tan ilk inişte en fazla `Orta Halka`'ya inebilir (`İç Saray`'a geçmek için `Orta`'da `1` tur uçuş veya açılmış gedik gerekir, `Gök Ağı` yoksa!).
