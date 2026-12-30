# KÜRE AVCISI — Detaylı Ses Verisi & 60 Yaratık Ses Tasarım Yönergesi

> Bağlı Motor: `11_kure_avcisi_motor.md` | `11a_altmis_yaratik_ve_engeller.md` | `11b_tasarim_ses_ve_metinler.md`
> Amaç: Balon/küre hareketlerinden tekil-çoğul düşüşlere, sıra kaymasından `60` yaratığın belirme, vurulma ve düşme seslerine kadar her olayın gerçekçi ses karşılığını tanımlar.

---

## 1. BALON / KÜRE ATIŞI, PATLAMA (TEKİL vs ÇOĞUL), DÜŞME & SIRA KAYMASI
1. `Nişan & Stereo Tarama`:
   - `sfx_aim_tick`: Açı değişiminde hafif dişli çark tıkı (`0.1 sn`).
   - `sfx_aim_match_ping`: Eşleşen hedefte kulaklık yönüne göre yumuşak parlak zil (`0.25 sn`).
   - `sfx_aim_bank_ricochet`: Duvar sekmesi açısında önce kısa duvar tıkı ardından hedef yön zili (`0.3 sn`).
   - `sfx_aim_locked_warn`: Kilitli/kırılmaz hedefte tok taş/tahta sesi (`0.25 sn`).
   - `sfx_orb_swap`: Aktif ve sıradaki küre değişiminde hızlı hava kayma sesi (`0.2 sn`).
2. `Atış, Sekme & Boşa Gitme`:
   - `sfx_shoot_launch`: Elastik yay gerilimi + hızlı hava yarma "fiuuv" sesi (`0.35 sn`).
   - `sfx_wall_bounce`: Yan duvara çarpmada sol/sağ stereo yönlü sert cam/plastik sekme (`0.25 sn`).
   - `sfx_miss_stick`: Eşleşme olmadan tavana yapışmada tok, sönük "pıt" sesi (`0.25 sn`).
3. `Tekil vs Çoğul Patlama & Aşağı Düşme`:
   - `sfx_pop_match` (`Tekil 3'lü Patlama`): Arka arkaya `3` temiz cam/balon patlama "pop-pop-pop" sesi (`0.45 sn`).
   - `sfx_pop_multi` (`Çoğul 4–7'li Patlama`): Hızlanan ve yükselen `5–7` katmanlı seri patlama + hafif kristal çınlaması (`0.8 sn`).
   - `sfx_cascade_drop` (`Zincirleme Aşağı Düşme`): Kökü kesilip aşağı dökülen kürelerin şakır şakır düşüşü ve yere çarpıp patlama yağmuru (`1.3 sn`).
   - `sfx_combo_cheer`: `6+` koparma ardından parlak yükselen başarı akoru (`0.9 sn`).
4. `Sıra Kayması (Tavan İnmesi / Yükselmesi) & Süre`:
   - `sfx_ceiling_drop` (`Sıra Kayması — Aşağı İniş`): Ağır taş/zincir gıcırtısı ve tüm sıraların bir kademe aşağı oturma gümbürtüsü (`0.9 sn`).
   - `sfx_ceiling_push_up` (`Sıra Kayması — Yukarı İtiş`): Basınçlı hava ile tavanın bir sıra yukarı kalkma sesi (`0.8 sn`).
   - `sfx_timer_tick`: Son `3` saniyede hızlanan mekanik tik-tak (`0.2 sn`).
   - `sfx_critical_heartbeat`: Tavan son `2` sıraya inince başlayan hafif nabız/alarm döngüsü (`Loop`, `-12 dB`).

---

## 2. ÖZEL KÜRELER & GEÇİCİ GÜÇLENDİRMELER
1. `sfx_orb_bomb`: Derin baslı patlama + çevredeki cam/küre dağılması (`1.0 sn`, `Bomba Küresi`).
2. `sfx_orb_laser`: Yüksek enerjili delici ışın vızıltısı ve seri patlama (`0.8 sn`, `Delici Işın`).
3. `sfx_orb_prism`: Çoklu kristal renk değişim çınlaması (`0.8 sn`, `Boya / Prizma`).
4. `sfx_orb_fire`: Alev parlaması + çıtırdayan yanma sesi (`0.9 sn`, `Alev Küresi`).
5. `sfx_orb_double_bounce`: Çift duvar sekmesinde iki hızlı "boing-boing" yankısı (`0.6 sn`, `Çift Sekme`).
6. `sfx_powerup_drop`: Güçlendirme düştüğünde yükselen parlak melodi (`0.6 sn`).
7. `sfx_powerup_time_freeze`: Zamanın yavaşlayıp durduğu soğuk yankı (`0.7 sn`, `Zaman Dondurucu`).
8. `sfx_powerup_hook`: Metal kancanın tavana kenetlenme "klang" sesi (`0.6 sn`, `Tavan Kancası`).
9. `sfx_1v1_garbage_send`: Rakip tavana engel sırası atılırken hızlı rüzgar savurması (`0.7 sn`).
10. `sfx_game_over` / `sfx_victory_win`: Tavan çöküşü (`1.8 sn`) / `1v1` zafer fanfarı (`2.0 sn`).

---

## 3. 60 YARATIK & ENGELİN GERÇEKÇİ SES HARİTASI (BELİRME / VURULMA / DÜŞME)

### 3.1 Kademe 1 (`1–15`, Hafif Tutucular)
- `1. Yapışkan Salyangoz`: Belirme: ıslak sürünme | Vurulma: vıcık ses | Düşme: hafif şapırtı.
- `2. Köpük Kozası`: Belirme: köpük kabarcığı | Vurulma: yumuşak patlama | Düşme: köpük sönmesi.
- `3. Tüy Yumağı`: Belirme: hafif hışırtı | Vurulma: pofuduk sekme | Düşme: tüy uçuşu.
- `4. Küçük Yengeç`: Belirme: kıskaç tıkırtısı | Vurulma: ince kabuk tıkı | Düşme: kıskaç bırakıp düşme.
- `5. Sığ Buz Kabuğu`: Belirme: buz donma çıtırtısı | Vurulma: ince buz çatlağı | Düşme: cam gibi kırılma.
- `6. Toprak Topağı`: Belirme: kuru toprak dökülmesi | Vurulma: tok toprak sesi | Düşme: dağılan toprak.
- `7. Yosun Çemberi`: Belirme: ıslak yaprak sürtünmesi | Vurulma: nemli sıçrama | Düşme: kopan yosun.
- `8. Kuru Dal Tutucu`: Belirme: ince dal gıcırtısı | Vurulma: ahşap tıkı | Düşme: kuru dal kırılması.
- `9. Minik Örümcek`: Belirme: hızlı ince ayak tıkırtısı | Vurulma: ağ gerilme sesi | Düşme: ağ kopup düşme.
- `10. Cam Boncuk`: Belirme: ince cam çınlaması | Vurulma: cam tıkı | Düşme: kırılan cam şıngırtısı.
- `11–14. Toz / Su / Kor / Yaprak Böcekleri`: Belirme: kanat vızıltısı | Vurulma: kabuk sesi | Düşme: renk püskürtme (toz/su damlası/kıvılcım/hışırtı).
- `15. Zıplayan Çekirge`: Belirme: yaylı sıçrama | Vurulma: "zııp!" başka yuvaya sıçrama | Düşme: ince düşüş sesi.

### 3.2 Kademe 2 (`16–30`, Orta Engeller)
- `16. Kancalı Yengeç`: Belirme: metalik kıskaç kilidi | Vurulma (Alttan): sert kilit sekmesi | Kökten Düşme: ağır kıskaç düşüşü.
- `17. Çift Katlı Taş`: Belirme: ağır taş oturması | `1.` Vurulma: taş çatlama | `2.` Düşme: taş parçalanması.
- `18. Bukalemun Kertenkele`: Belirme: hızlı dil şapırtısı | Renk Değişimi: pırıltılı ton kayması | Düşme: yaprak hışırtısı.
- `19. Dikenli Kirpi`: Belirme: diken hışırtısı | Küre Yutma: "hüp!" keskin yutma | Düşme: yuvarlanıp düşme.
- `20. Sisli Midye`: Belirme: kabuk kapanma "tak" | Kapalı Vuruş: sert kabuk sekmesi | Açık Düşme: su sıçraması.
- `21. Tuzakçı Akrep`: Belirme: kuyruk tıslaması | Vurulma: sert kabuk | Düşme: taş sertleşme tıkırtısı.
- `22. Yankı Yarasası`: Belirme: yüksek frekanslı yarasa çığlığı | Duvar Sekmesi Vuruşu: parlak yankı çınlaması! | Düşme: kanat çırpışı.
- `23. Sarmaşık Düğümü`: Belirme: sıkı sarılan bitki sesi | Vurulma: lif gerilmesi | Kökten Düşme: halat/sarmaşık kopuşu.
- `24. Ağır Kurşun Küre`: Belirme: derin metal gümbürtüsü | Vurulma: tok kurşun çınlaması | Düşme: alt sırayı ezen ağır düşüş!
- `25. Mıknatıslı Böcek`: Belirme: düşük manyetik vızıltı | Çekim: hafif manyetik "vın" | Düşme: metal düşüşü.
- `26. Buzul Yengeci`: Belirme: soğuk rüzgar + kıskaç | Vurulma: buzlu kabuk | Düşme: donmuş parçalanma.
- `27. Renk Hırsızı Saksağan`: Belirme: keskin kuş ötüşü | Küre Gizleme: kanat hışırtısı | Düşme: uzaklaşan kuş çığlığı.
- `28. Kör Mürekkep Balığı`: Belirme: su altı fışkırtısı | Vurulma: ıslak mürekkep püskürmesi | Düşme: su şapırtısı.
- `29. Hızlı Karınca`: Belirme: hızlı kıtır ayak sesi | Sıra İnişi: küçük tırmanma tıkırtısı | Düşme: ezilme/düşüş.
- `30. Sinyal Ateşböceği`: Belirme: ince elektrikli vızıltı | Vurulma: parlak zil çınlaması | Düşme: ışıltılı sönüm.

### 3.3 Kademe 3 (`31–45`, Sert Engeller)
- `31. Zırhlı Kaplumbağa`: Belirme: ağır zırh oturması | Alttan Vuruş: metal/kemik sekme "çın!" | Üstten Düşme: ağır kabuk düşüşü.
- `32. Zehirli Koza`: Belirme: fokurtulu zehir sesi | Dönüşüm: asit tıslaması | Düşme: koza patlaması.
- `33. Çift Çekirdekli İstiridye`: Belirme: çift kabuk sesi | `1.` Eşleşme: ilk kilit açılışı | `2.` Düşme: inci çınlaması.
- `34. Girdap Ahtapotu`: Belirme: çoklu vantuz şapırtısı | Vurulma: ıslak esneme | Düşme: büyük su/vantuz kopuşu.
- `35. Kıvılcım Çıyanı`: Belirme: çıtırdayan kıvılcım | Vurulma: alev alma | Düşme: seri patlama zinciri!
- `36. Demir Çene Timsah`: Belirme: ağır çene kapama "KÜT!" | Normal Küre Yutma: çene yutma sesi | Özel Küreyle Düşme: ağır düşüş.
- `37. Sürekli Üreyen Küf`: Belirme: spor püskürtme | Yeni Küre Doğurma: yumuşak şişme sesi | Düşme: kuru dağılma.
- `38. Kalkanlı Böcek`: Belirme: kalkan kuşanma | `1.` Vuruş: kalkan kırılma "çat!" | `2.` Düşme: böcek düşüşü.
- `39. Fırtına Martısı`: Belirme: sert deniz martısı çığlığı | Vurulma: rüzgar kesme | Düşme: hafif kanat sesi.
- `40. Kara Kömür Kayası`: Belirme: ağır kaya sürtünmesi | Normal Vuruş: sağır taş sekmesi | Bomba/Alevle Düşme: kaya parçalanması.
- `41. Ayna Balığı`: Belirme: parlak cam/su yankısı | Yansıtma: ayna sekme çınlaması | Düşme: cam kırılması.
- `42. Kilitli Zincir Halkası`: Belirme: ağır demir zincir şakırtısı | Kilitli Vuruş: zincir tıkı | Kırılma: zincir kopması!
- `43. Titreyen Köstebek`: Belirme: hızlı kazı tıkırtısı | Yana Kaçma: toprak eşeleme | Düşme: yakalanma sesi.
- `44. Asit Kurbağası`: Belirme: kalın kurbağa vıraklaması | Vurulma: fokurtu | Düşme: asit erime tıslaması!
- `45. Saatli Böcek`: Belirme: mekanik saat kurma | Geri Sayım: her atışta belirgin tik | Patlama/Düşme: güçlü saat alarmı + patlama!

### 3.4 Kademe 4 (`46–60`, Elit & Patron Engeller)
- `46. Dev Kaya Golemi`: Belirme: yer sarsan taş adımı | Vurulma: ağır çekiç taşa vurma | Düşme: dev taş göçüğü!
- `47. Kızıl Ateş Kuşu`: Belirme: görkemli kanat + alev sesi | Vurulma: ateş harlanması | Düşme: tüm satırı süpüren alev dalgası!
- `48. Buzul Mamutu`: Belirme: derin mamut böğürtüsü | Tavan İtme: buz çatırtısı | Alevle Düşme: eriyen buz ve ağır düşüş.
- `49. Çelik Kafes Örümceği`: Belirme: metal tel gerilme sesi | Alttan Vuruş: çelik tel çınlaması | Kök Kesimi: dev kafes kopuşu!
- `50. Çift Başlı Yılan`: Belirme: çift tıslama | `1.` Baş Kırılma: öfkeli tıslama | `2.` Düşme: çift sönümleme.
- `51. Mühürlü Taş Sandık`: Belirme: taş kapak sesi | Vurulma: kilit zorlama | Açılma: sandık kapağı + özel küre pırıltısı!
- `52. Derin Deniz Ahtapotu`: Belirme: derin su uğultusu | Küre Karıştırma: su girdabı | Düşme: ağır su patlaması.
- `53. Altın Böcek Kralı`: Belirme: parlak altın çan sesi | Kaçış/Süre: hızlı kanat | Yakalanma: dev sikke/hazine yağmuru!
- `54. Lav Yengeci`: Belirme: kaynayan lav fokurtusu | Isınma: buhar tıslaması | İnfilak: volkanik patlama!
- `55. Fırtına Kartalı`: Belirme: keskin kartal çığlığı + fırtına | Vurulma: kanat çarpması | Düşme: gök gürültüsü kesilip sakinleşme.
- `56. Büyük Mercan Duvarı`: Belirme: dev taş/mercan blok sesi | Vurulma: sert taş sekmesi | Çöküş: geniş duvar yıkımı!
- `57. Zehirli Dev Akrep`: Belirme: kalın kıskaç + zehir tıslaması | Yuva Kilitleme: kilit şaklaması | Düşme: ağır kabuk kırılması.
- `58. Kristal Muhafız`: Belirme: yüksek kristal akoru | Yanlış Vuruş: kristal sekme çınlaması | Doğru Küreyle Düşme: dev kristal parçalanması!
- `59. Büyük Kök Ağacı`: Belirme: kalın ahşap gıcırtısı | Vurulma: balta/kök sesi | Kesilme: dev ağaç devrilmesi + toplu koparma yağmuru!
- `60. Takımada Ejderi (Nihai Patron)`: Belirme: yeri göğü inleten ejder kükremesi | Can Kaybı (`1/2`): öfkeli alev püskürtme | Nihai Yenilgi: dev patlama + ekran temizleyen zafer yankısı!
