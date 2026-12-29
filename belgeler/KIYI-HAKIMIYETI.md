# TAKIMADA KUŞATMASI (Çalışma Adı) — Tur Tabanlı Ada, Zanaat & Hayatta Kalma Motoru

> Tür: Tur Tabanlı Strateji, Köy Kurma, Keşif, Ticaret & Hayatta Kalma
> Oyuncu Modu: Tek Kişi + Botlar | 2–6 Oyuncu Solo | Takımlı (`2v2`, `3v3` — aynı takımdakiler aynı adada yan yana başlar)
> Bağlı Dosyalar: `KIYI-HAKIMIYETI-ADALAR.md` | `KIYI-HAKIMIYETI-BINALAR.md` | `KIYI-HAKIMIYETI-OLAYLAR.md` | `KIYI-HAKIMIYETI-EFSANELER.md` | `KIYI-HAKIMIYETI-KESIF.md` | `KIYI-HAKIMIYETI-HAVUZ.md` | `KIYI-HAKIMIYETI-DURUMLAR.md` | `KIYI-HAKIMIYETI-METINLER.md`

---

## 1. SADE GÖSTERGELER & OYUN KURULUMU (`RoomConfig`)
Ekran okuyucu yorgunluğunu önlemek için `Moral` ve `Yorgunluk` göstergeleri oyunda YOKTUR. Yalnızca şu net göstergeler takip edilir:
- Başlangıç Durumu (Sıfır Kaynak & Hazırlık Turları): Tüm oyuncular `0 Odun, 0 Taş, 0 Erzak` ve `0 Özel Kaynak` ile başlar (`3` Köylü, `Ana Ocak 50 Dayanıklılık`, `0` kurulu üretim binası). İlk `2–3` hazırlık turunda köylüler bina olmadan doğadan el ile toplayıcılık yapabilir (köylü başı `+2 Odun`, `+2 Taş` veya `+2 Erzak`), böylece oyuncu ilk kaynaklarını toplayıp hangi binayı kuracağına kendi karar verir.
- Lider / Sefer: Doğduğun konsept adaya göre belirlenen `10` özgün Lider sınıfından biriyle başlarsın (`Can HP` `28–34`, `Kamp Isısı / Koruma` `0–100`).
- `RoomConfig`: `island_count` (`8 | 10` ada), `mode` (`"solo_bots" | "ffa" | "teams"`), `max_turns` (`20 | 25 | 30`), `ai_difficulty` (`"standard" | "hard"`), `victory_target_points` (`150`), `turn_timer_sec`.
- Bot Kişilikleri (`solo_bots` / Karma Oda): Her bot maç başında adasına uygun `3` kişilikten `1`'ini alır (`Tüccar`: takas ve ittifak teklif eder, haraç öder; `Yağmacı`: `Savaş Gemisi` ve baskın kurar, blöf yapar; `Kâşif`: `K3–K5` derinliğine ve `Dikilitaş`a oynar). `Casus` yakalanınca bot karşılık verir.
- Başlangıç Dağılımı: `8` veya `10` konsept adadan oyunculara rastgele adalar atanır (takım arkadaşları aynı adaya yerleşir, kalan adalar tarafsız/vahşi ve ele geçirilebilir olur).

---

## 1.5. 4 ÇAĞ ATLAMA SİSTEMİ (HER ÇAĞDA 2 YOLDAN 1 SEÇİM)
1. `Çağ I — Kamp Çağı` (Başlangıç): `0` kaynak toplayıcılık, `6` ortak temel bina, `Katman 1` keşfi (`3 AP`).
2. `Çağ II — Yerleşke Çağı` (`6 Odun + 4 Taş + 4 Erzak`): `2` çağ bonusundan `1`'i seçilir (`Üretim +1` veya `Sur +15`). `Kışla` (`Piyade / Okçu`), `Kıyı İskelesi` (`Ticaret / Casus` teknesi), `1. Ada Özel Binası` ve `Katman 2` açılır.
3. `Çağ III — Donanma & Demir Çağı` (`8 Odun + 8 Taş + 6 Erzak + 2 Özel Kaynak`): `2` çağ bonusundan `1`'i seçilir (`Donanma Hızı` veya `Kuşatma +4`). `Savaş Gemisi`, `Çıkarma Gemisi`, `Kuşatma Birimi`, `2. Ada Özel Binası`, `4 AP` ve `Katman 3` açılır.
4. `Çağ IV — Hâkimiyet Çağı` (`12 Odun + 12 Taş + 8 Erzak + 4 Özel Kaynak`): `2` çağ bonusundan `1`'i seçilir (`Anıt İndirimi` veya `Elit Ordu`). `3. Ada Özel Binası` ve `Takımada Dikilitaşı Sv 3` açılır.

---

## 2. EŞZAMANLI TUR AKIŞI (`PLANLA -> TURU SAL -> ÇÖZÜMLENSİN`)
Her tur `1` günü temsil eder; tüm oyuncular ve botlar kendi planlarını gizlice yapıp `Turu Sal` butonuna basınca olaylar aynı anda akar:
1. Faz 1 — Sabah (Üretim, İşçi Atama & İnşa):
   - Kurulu binalar (veya hazırlık turlarında el ile toplayıcılık yapan köylüler) kaynak üretir.
   - Oyuncu `Gün Işığı Puanı` (`3 AP` başlangıç, `Çağ III`'te `4 AP`) harcar — her standart eylem (inşa/yükseltme, keşif/zanaat, gemi/ticaret/casusluk/söylenti) net `1 AP` bedelindedir.
2. Faz 2 — Gündüz (Zanaat, 5 Katmanlı Keşif, Casusluk, Ticaret & Deniz):
   - Lider kendi adasındaki `5` katmanlı vahşi bölgede (`Katman 1 -> Katman 5`, `09e`) ilerler, ada içi toplama noktalarından (`09e §1`) kaynak toplar veya zanaat yapar.
   - `İskele` kurulunca diğer adalara: `Ticaret Gemisi`, `Keşif / Casus Teknesi` (gizli bina ve sur bilgisi toplar) veya `Çıkarma Gemisi` gönderilir.
3. Faz 3 — Gece (Tüketim, Bilgi Akışı & Çözümleme):
   - Her `1` köylü `1 Erzak` tüketir (ilk `1.` hazırlık turu hariç — erzak yetmezse `1` köylü sonraki tur çalışamaz).
   - Tüm gizli planlar, ticaretler, casusluklar, gemi çıkarmaları ve gece yoklamaları çözülür.
   - Bilgi Gizliliği Kuralı: Diğer adalardaki bina, stok ve sur bilgileri evrene duyurulmaz; yalnızca `Casus / Keşif Teknesi / Gözetleme Kulesi` ile öğrenilir. Evrene yalnızca `3` büyük dönüm noktası duyurulur: `Takımada Dikilitaşı` yükselişi, `Efsanevi Küresel Birlik` uyanışı ve `Ada Ele Geçirme` (ayrıca kaynağı gizli `Söylenti` dalgası).

---

## 3. TAKIM & İŞ BİRLİĞİ KURALLARI
- Aynı adada başlayan takım arkadaşları adanın iki kıyısında kendi yerleşkesini yönetir ancak:
  - Adanın vahşi bölgelerini, `İskele`'yi ve `Ada Özel Kaynağı`'nı paylaşırlar.
  - Aralarında sıfır komisyonla `Kaynak`, `Ekipman` ve `Savunma Desteği` aktarabilirler.
  - Adanın gece savunmasında `Sur` güçleri toplanır; düşman adaya çıkarsa iki oyuncu da adayı birlikte savunur.

---

## 4. 3 FARKLI KAZANMA YOLU (SAVAŞMAK ZORUNLU DEĞİL)
1. Refah & Ticaret Puanı Zaferi (`150 Puan` Solo | `250 Puan` Takımlı | veya Tur Limiti):
   - Net Puan Tablosu: Her `Çağ Atlama (+10)`, her `Bina Seviyesi (+3)`, her `Ele Geçirilen Ada (+15)`, her `Kurucu Yazıtı (+8)`, `Oyuncu–Oyuncu Ticaret (+3)`, `Efsanevi Birlik / Felaket Durdurma (+15–20)`, `Pakt İhaneti (-10)`.
   - Hedefe ilk ulaşan (veya `max_turns` sonunda en yüksek puana sahip) taraf kazanır. Eşitlikte sırayla `Ele Geçirilen Ada -> Kurucu Yazıtı -> Toplam Kaynak` kazananı belirler.
2. Takımada Dikilitaşı Zaferi (`3` Aşama + `2` Tur Koruma Sayacı):
   - En az `3` farklı adadan toplanan özel kaynak ve yazıtlarla kendi adanda `Takımada Dikilitaşı`'nı `Sv 3` yapmak (her aşama tüm adalara duyurulur).
   - `Sv 3` tamamlandığında tüm haritaya son alarm gider; dikilitaş `2` tur yıkılmadan ayakta kalırsa anında zafer ilan edilir (`Sv 3` saldırıyla yıkılırsa `Sv 2`'ye düşer).
3. Fetih Zaferi: Tüm rakip kabilelerin `Ana Ocak`'larını düşürmek veya haritadaki adaların yarıdan fazlasını (`8` adada `5`, `10` adada `6`) ele geçirmek.
- Aynı Tur Çakışması: Aynı gecede iki taraf birden kazanma şartını tamamlarsa öncelik sırası `Fetih -> Dikilitaş -> En Yüksek Refah Puanı` şeklindedir.
