# SIZMA HATTI — 14 Kompleks İnşa Seti & Geliştirme Ağaçları

> Bağlı Motor: `08_kusatma_rotasi_motor.md`
> Tasarım İlkesi: Her komplekste `5` benzersiz yapı ve `Sv 1 -> Sv 2 -> Sv 3` geliştirmeleri vardır. Maç başına sınırlı tur ve `CP/Malzeme` nedeniyle tek maçta tüm yapıları kurup `Sv 3`'e çıkarmak imkânsızdır — aynı komplekste bile her maç farklı inşa yolu seçilir!

---

## 1. 14 KOMPLEKS İNŞA SETİ (`RoomConfig.complex_set`)

1. ASKERİ LİMAN & TERSANE (`SET_LIMAN`):
   - `Kıyı Vinci` (`Sv 1->3`: Saldıranı `1–2` kare geri taşır / yol tıkar).
   - `Torpido Rampası` (`Sv 1->3`: Dış hatta `4/6/8 HP` hasar atar).
   - `Deniz Radarı` (`Sv 1->3`: Sis/duman içinde bile Saldıranı görür).
   - `Yakıt İskelesi` (`Sv 1->3`: `+2/+3/+4 CP`, ancak `[ISLAK]` veya `[GAZLI]` sinerjiye açık!).
   - `Kargo Konteyner Duvarı` (`Sv 1->3`: `25/40/55 Direnç` ucuz siper).

2. İSTİHBARAT & SİNYAL MERKEZİ (`SET_ISTIHBARAT`):
   - `Dinleme Kulesi` (`Sv 1->3`: Saldıranın elinden `1/2` kartı görür).
   - `Kripto Sunucu` (`Sv 1->3`: Her tur `+1/+2 CP` ve kilit yeniler).
   - `Sahte Sinyal Vericisi` (`Sv 1->3`: Saldıranın keşfini `1/2/3` tur ters çevirir).
   - `Biyometrik Kapı` (`Sv 1->3`: `Kripto Çözücü` olmadan geçilmez; yakalanana `+20/+25/+30 Tehdit`).
   - `Arşiv İmhacı` (`Sv 1->3`: Tehdit `>= 70` olunca Saldıranın `1` kartını yakar).

3. PETROL RAFİNERİSİ & KAZAN TESİSİ (`SET_RAFINERI`):
   - `Yüksek Basınçlı Tank` (`Sv 1->3`: `+2/+3 CP`, patlarsa `30/40` hasar saçar).
   - `Buhar Vanası` (`Sv 1->3`: Odayı `[ISLAK]` veya `[BUHARLI]` yapıp kesicileri yavaşlatır).
   - `Köpük Söndürücü` (`Sv 1->3`: Kıvılcım ve termal saldırıları söndürür).
   - `Ham Petrol Hattı` (`Sv 1->3`: Yan odalara yakıt taşır, yüksek sinerji riski).
   - `Acil Tahliye Bacası` (`Sv 1->3`: Patlama basıncını dışarı atıp kendi hasarını önler).

4. ZIRHLI KALE & SIĞINAK (`SET_KALE`):
   - `Çelik Burç` (`Sv 1->3`: `35/50/65 Direnç` ağır kale duvarı).
   - `Ağır Havan Bataryası` (`Sv 1->3`: Yaklaşma hattına `5/7/9 HP` atış).
   - `Çift Kilitli Kapı` (`Sv 1->3`: Açmak için `2` ayrı hamle ister).
   - `Yedek Siper` (`Sv 1->3`: Yıkılan ön yapının yerini anında alır).
   - `Mühimmat Mahzeni` (`Sv 1->3`: Her tur `+1/+2 Malzeme` üretir).

5. YASAK BÖLGE & DENEY TESİSİ (`SET_YASAK`):
   - `EMP Kulesi` (`Sv 1->3`: Saldıranın elektronik kartlarını `1/2` tur kilitler).
   - `Lazer Kafesi` (`Sv 1->3`: Odaya girene `4/6/8 HP` vurur).
   - `Radyasyon Kilidi` (`Sv 1->3`: Odada bekleyen Saldıran her tur `-3/-5 HP` yer).
   - `Kriyojenik Soğutucu` (`Sv 1->3`: Odayı `[DONMUŞ]` yapıp hareketi keser).
   - `Deney Çekirdeği` (`Sv 1->3`: Yaklaştıkça rastgele garip sinerji tetikler).

6. SİVİL ALAN & ŞEHİR BLOĞU (`SET_SIVIL`):
   - `Sivil Tahliye Bariyeri` (`Sv 1->3`: Saldıran ağır patlayıcı kullanırsa `+20/+25 Tehdit` cezası!).
   - `Trafik Kamerası Ağı` (`Sv 1->3`: Dış hattaki `3` kareyi birden izler).
   - `Doğalgaz Vanası` (`Sv 1->3`: Saldıranı yavaşlatır ama kıvılcımla patlayabilir).
   - `Çatı Gözcüsü` (`Sv 1->3`: Her tur `+8/+12 Tehdit` ve konum bilgisi).
   - `Şehir Trafo Odası` (`Sv 1->3`: `+2/+3 CP` üretir, `[ISLAK]` olunca çöker).

7. YERALTI CEPHANE TREN GARI (`SET_TREN`):
   - `Ray Makası` (`Sv 1->3`: Saldıranın girdiği odayı başka kanada kaydırır!).
   - `Zırhlı Vagon Siperi` (`Sv 1->3`: Hareket ettirilebilen `30/45 Direnç` duvar).
   - `Tünel Havalandırması` (`Sv 1->3`: Duman ve köpüğü anında temizler).
   - `Tren Sinyal Kilidi` (`Sv 1->3`: Dış hattı `1/2` tur kilitler).
   - `Dinamit Deposu` (`Sv 1->3`: `+2 Malzeme`, vurulursa dev zincirleme patlama).

8. HAVA SAVUNMA & İHA ÜSSÜ (`SET_IHA`):
   - `İHA Hangarı` (`Sv 1->3`: Her `2` turda ücretsiz gözcü dron çıkarır).
   - `Uçaksavar Kulesi` (`Sv 1->3`: Saldıranın `Keşif Dronu` ve `Hava İkmal`ini düşürür).
   - `Pist Aydınlatması` (`Sv 1->3`: Kurulduğu satır ve komşu `1` karede `Sessiz Sızma` timinin gizlilik pasifini bozar).
   - `Yakıt Tankeri` (`Sv 1->3`: `+2 CP`, yüksek patlama riski).
   - `Uçuş Kontrol Kulesi` (`Sv 1->3`: Tüm taret menzillerini `+2` kare uzatır).

9. NÜKLEER REAKTÖR & ENERJİ SANTRALİ (`SET_NUKLEER`):
   - `Soğutma Kulesi` (`Sv 1->3`: Termal kesicileri `%50` zayıflatır).
   - `Yüksek Voltaj Hattı` (`Sv 1->3`: Su ile temas ederse tüm kanadı yakar!).
   - `Kurşun Zırh Duvarı` (`Sv 1->3`: `40/55/70 Direnç`, çok ağır `[AĞIR YÜK]`).
   - `Acil Durdurma Çubuğu` (`Sv 1->3`: Zincirleme patlamayı `1` kez durdurur).
   - `Yüksek Kapasite Türbin` (`Sv 1->3`: `+3/+4 CP` dev enerji üretimi).

10. FİNANS KULESİ & KASA DAİRESİ (`SET_FINANS`):
    - `Lazer Kasa Kapısı` (`Sv 1->3`: `Kripto` + `EMP` ikilisiyle anında açılır; ikisi yoksa `55 Direnç` zırh gibi patlayıcıyla da kırılır, `+15 Tehdit`).
    - `Ses Dedektörü` (`Sv 1->3`: `Gürültü Köpüğü` yoksa her kesimde `+15 Tehdit`).
    - `Asansör Kilidi` (`Sv 1->3`: Saldıranın `Satır 2 -> 3` geçişini kapatır).
    - `Zırhlı Güvenlik Odası` (`Sv 1->3`: Her tur ücretsiz `Devriye` çıkarır).
    - `Sahte Kasa` (`Sv 1->3`: Saldıranı oyalayan yüksek dirençli tuzak oda).

11. KİMYA & BİYO-GÜVENLİK LABORATUVARI (`SET_KIMYA`):
    - `Asit Püskürtücü` (`Sv 1->3`: Giren Saldırana `3/5/7 HP` asit hasarı).
    - `Hava Kilidi` (`Sv 1->3`: Odayı `1/2` tur tamamen mühürler).
    - `Basınçlı Gaz Odası` (`Sv 1->3`: `[GAZLI]` tuzak — kıvılcımda ikisi de patlar!).
    - `Karantina Kapısı` (`Sv 1->3`: Saldıranı `1` tur odada hapseder).
    - `Nötrleştirici Duş` (`Sv 1->3`: Saldıranın kimya kartlarını etkisiz kılar).

12. DAĞ RADAR & FÜZE ÜSSÜ (`SET_FUZE`):
    - `Uzun Menzil Radarı` (`Sv 1->3`: `Kare 1`'den itibaren Saldıranı izler).
    - `Füze Silosu` (`Sv 1->3`: `3` turda bir `7/10 HP` ağır füze atar).
    - `Kaya Sığınağı` (`Sv 1->3`: Patlayıcılara dayanıklı `45 Direnç` doğal duvar).
    - `Paratoner Direği` (`Sv 1->3`: Saldıranın `EMP` kartını üstüne çekip boşa çıkarır).
    - `Çığ Tetikleyici` (`Sv 1->3`: Dış hattaki `3` kareyi kayayla kapatır).

13. SİBER VERİ MERKEZİ (`SET_SIBER`):
    - `Güvenlik Duvarı Sunucusu` (`Sv 1->3`: `Kripto Çözücü` maliyetini `+2 CP` artırır).
    - `Sıvı Nitrojen Soğutma` (`Sv 1->3`: `[DONMUŞ]` koruma — yanlış vurulursa kırılganlaşır!).
    - `Yedek Güç Bankası` (`Sv 1->3`: Jeneratör yıkılsa bile `2` tur sistemleri açık tutar).
    - `Veri Tuzak Ağı` (`Sv 1->3`: Tarama yapan Saldırana sahte harita verir).
    - `Otonom Dron Şarjı` (`Sv 1->3`: Her tur `+1` savunma dronu).

14. MADEN & YERALTI TÜNEL AĞI (`SET_MADEN`):
    - `Çelik Payanda` (`Sv 1->3`: Tavan çökmesini engeller, kesilirse oda çöker!).
    - `Dinamit Hattı` (`Sv 1->3`: Saldıran yaklaşınca Savunanın seçtiği odayı patlatır).
    - `Maden Vagonu` (`Sv 1->3`: Odalar arası hızlı malzeme ve devriye taşır).
    - `Metan Gazı Sensörü` (`Sv 1->3`: `[GAZLI]` odada erken patlama alarmı).
    - `Çökertme Düğmesi` (`Sv 1->3`: Ön odayı bilerek çökertip Saldıranın yolunu keser).
