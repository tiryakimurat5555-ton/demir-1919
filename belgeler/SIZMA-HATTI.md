# SIZMA HATTI — Tek Geliş Hattı, Geniş Bina & Kaynak Üniteli Kuşatma Motoru

> Tür: Sıra/Faz Tabanlı Eşzamanlı Gizli Tur (Kör Hazırlık -> Operasyon)
> Harita Mimarisi: Tek Yönlü Uzun Geliş Hattı (`12–20` kare) + Yanlara Geniş `3×3` / `3×4` (`Sol / Merkez / Sağ`) Bina Alanı
> Bağlı Dosyalar: `08a_timler_kartlar_ve_moduller.md` | `08b_harita_bina_sinirlari_ve_olaylar.md` | `08c_tasarim_ses_ve_metinler.md` | `08d_kompleks_insa_setleri.md` | `08e_tum_etkilesim_ve_durum_metinleri.md` | `08f_ses_verisi_ve_tasarim_yonergesi.md`

---

## 1. HARİTA ÖLÇEĞİ & GENİŞ BİNA ALANI (`RoomConfig`)
- Geliş Hattı (`approach_tiles`: `12 | 16 | 20` kare):
  - Tek şeritli uzun yaklaşma koridorudur (`Kare 1 -> Kare 16`). Saldıran en baştan yürürken uzaktan yoklama yapar, ceplerden malzeme toplar.
- Geniş Bina Alanı (`building_depth`: `3 | 4` satır × `3` kanat = `9` veya `12` oda karesi):
  - Geliş hattı bitince bina yanlara doğru `3` kanada (`Sol Kanat | Merkez | Sağ Kanat`) ve `3–4` derinlik satırına (`Ön Cephe -> Orta Hat -> İç Hat -> Arka Çekirdek Hattı`) açılır!
  - Saldıran bina önüne gelince istediği kanattan (`Sol / Merkez / Sağ`) sızabilir ve bina içinde komşu karelere (ileri, geri, sağa, sola) hareket edebilir.
  - `Ana Çekirdek`: Maç başında Savunan tarafından binanın `Son 2 Satırı` (`3×4`te `3A–4C`, `3×3`te `2A–3C`) içindeki karelerden birine yerleştirilir (`40 Direnç`); maç içinde yeri değiştirilemez. İsteğe bağlı olarak maçta `1` kez `Yedek Çekirdek` (`20 Direnç`) kurulabilir.
- `RoomConfig`: `complex_set` (`"random" | 14 Kompleks Setinden 1'i`), `approach_tiles` (`12 | 16 | 20`), `building_depth` (`3 | 4`), `core_placement` (`"defender_choice" | "random_back" | "4B"`), `max_turns` (`14 | 18 | 22` — önerilen eşleşme: `12->14`, `16->18`, `20->22`; `max_turns >= approach_tiles` şartı), `start_attacker_hp` (`25 | 30 | 35`), `synergy_chaos_level` (`"standard" | "high_chaos"`), `turn_timer_sec`, `verbosity`.

---

## 2. ZORUNLU KAYNAK ÜNİTELERİ & ÜRETİM SİSTEMİ (SAVUNAN EKONOMİSİ)
Savunan artık her tur otomatik yüksek `CP` almaz — bina içi Kaynak Üniteleri şarttır:
- Başlangıç Garantisi: Savunan maç başında elinde garanti `1` `Güç Jeneratörü` + `1` `Malzeme Deposu` kartıyla başlar (ekonomi kilidi yaşamaz; nereye kurup nasıl koruyacağı kendi kararıdır).
- Taban Gelir (Ünitesiz): Savunan her tur yalnızca `2 CP + 0 Malzeme` taban gelir alır (bu parayla sadece basit tamir veya mayın yapabilir).
- Zorunlu Kaynak Üniteleri (Bina Alanına Kurulur):
  1. `Güç Jeneratörü` (`2 CP | 22 Direnç`): Yıkılana kadar her tur `+2 CP` (Enerji) üretir (max `2` aktif). `Taret`, `Lazer Bariyer` ve `Radar` gibi yapılar en az `1` aktif Jeneratör olmadan çalışmaz!
  2. `Malzeme / Cephane Deposu` (`2 CP | 22 Direnç`): Her tur `+1 Malzeme` üretir (max `2` aktif). `Duvar Yükseltme (Sv 2/3)`, `Çelik Kaplama` ve `Havan` için `Malzeme` şarttır!
- Stratejik Sonuç: Saldıran kanattan dolaşıp Savunanın `Jeneratör` veya `Malzeme Deposu`'nu patlatırsa Savunanın tur başı üretimi ve elektronik savunması çöker!

---

## 3. EŞZAMANLI GİZLİ TUR AKIŞI & BİNA SINIRLARI
- Faz 1 — Kör Hazırlık:
  - Kart Çekme & Sıkı El Limiti (Taktiksel Kıtlık): Her iki taraf `4` kartla başlar, tur başında yalnızca `1` kart çeker (`El Limiti: max 4` — `5.` kart gelirse biri atılır; kart biriktirme yoktur). Standart kartlar `1–3 CP`, ağır/stratejik kartlar `3–4 CP + Malzeme` bandındadır.
  - Savunan (`Taban 2 CP + Ünite Üretimi`): Boş bina karelerine `Kaynak Üniteleri`, `Duvar/Modül` kurar, odaları yükseltir (`Sv 1 -> Sv 2 -> Sv 3`) veya geliş hattına pusu atar.
  - Saldıran (`5 CP + bank max 1`): Geliş hattında `0/1/2` kare ilerler (bina içinde komşu kanat/satıra geçer), uzaktan yoklama veya oda sabotajı/kimya kartı oynar.
- Faz 2 — Operasyon, Sesli Çözümleme & Karşılıklı Rapor:
  - İki taraf da `Operasyonu Başlat` deyince hareket, pusu, uzaktan yoklama ve aynı karedeki kart tepkimeleri (`[ISLAK]`, `[GAZLI]`, `[KÖPÜKLÜ]`, `[DONMUŞ]`, `[AĞIR YÜK]`) eşzamanlı çözülür.
  - Çözümleme sırasında olayların sırasına göre ses efektleri (`adım/kazı -> kesici/EMP -> sinerji patlaması -> taret/alarm`) çalar ve ardından her iki oyuncuya kendi perspektifinden Karşılıklı Tur Raporu sunulur; ardından yeni planlama turuna geçilir.
- Bina & Denge Sınırları:
  - Her bina karesinde max `1` Ana Yapı + `1` Duvar/Kilit + `1` Ortam Etiketi; toplam aktif `Ana Yapı` tavanı `7` (`3×4` binada `9`).
  - Tur Başı Tavanlar: Tek turda kazanılabilecek maksimum `Tehdit` artışı `+35`, Saldıranın tek turda alabileceği maksimum hasar `-10 HP`'dir (ani tek-tur bitişi önlenir).
- Kazanma: `Ana Çekirdek` (ve varsa `Yedek Çekirdek`) yıkılırsa veya `3` oda zincirleme çökerse Saldıran; `Tehdit 100` olursa, Saldıran `HP=0` olursa veya tur limiti dolarsa Savunan kazanır.
