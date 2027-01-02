# Sunucu iletişimi

Uygulama yalnız `sunucu().istek(ad, veri)` ve `sunucu().dinle(f)` kullanır. Arkasında iki seçenek vardır:

- **YerelSunucu** (sınama, `window.__sunucu='yerel'`): `src/cekirdek/sunucu.js` telefonun içinde çalışır, kayıt AsyncStorage'dadır.
- **UzakSunucu**: `src/sunucu/ayar.js` içindeki `SUNUCU_ADRESI` listesindeki adrese aynı istekler WebSocket ile gider (yayındaki hâl).

İnternet sunucusu kurarken aynı `SunucuCekirdegi` sınıfı kullanılır: her bağlantıya bir oturum kimliği ver, gelen iletiyi `istek(oturum, ad, veri)` ile işle, `gonder(oturum, tur, veri)` çağrısını o bağlantıya yaz, bağlantı kapanınca `koptu(oturum)`.
Oyun motorları, hamle denetimi, bilgisayar rakipler ve gizli bilgi süzgeci (`masaGorunumu`) çekirdeğin içindedir; istemci başkasının elini hiçbir zaman almaz.

## İletiler (JSON)
Gidiş `{no, istek, veri}` · yanıt `{no, tamam:true, veri}` ya da `{no, tamam:false, hata}` · bildirim `{tur, veri}`

Giriş istemeyen istekler: `kayit {ad, parola}`, `giris {ad, parola}`, `surdur {belirtec}`.
Diğerleri: `cikis ben simge parola hesapSil masalar masam masaKur katil ayril botEkle kaldir{k|ad} yerDegis{k,ad|k2} baslat{doldur} ayarDegis{ayar,sure,hiz,acik} masaKaydet kayitlar kayitAc{id} kayitCevap{id,cevap} kayitSil{id} hamle sohbet arkadaslar arkadasEkle arkadasSil istekCevap{ad,kabul} istekGeri{ad} engelle engelKaldir sayilar profilDuzenle{dogum,cinsiyet,ulke} sikayet davet siralama{oyun} oyuncular oyuncu{ad} salon salonYaz{m} mesajlar mesajYaz{ad,m} mesajOku{ad} mesajSil{ad} kimden{kimden} izle{id} izleBirak ipucu geriAl gunluk turnuva turnuvaKur{oyun} turnuvaMac`.
Bildirimler: `masa` (oyuncuya özel masa görünümü), `profil`, `lobi`, `arkadas`, `davet`, `cikarildin`, `cikarildin_masa`, `baglanti`, `salon` (genel sohbet satırı), `mesaj` (özel mesaj), `arkadasGeldi`, `duyuru` (söylenecek metin), `kayitCagri` {id, kimden, oyun}, `kayitCagriKapan` id, `masayaGit` (masa görünümü).

## İnternet sunucusu (sunucu/worker.js)
Cloudflare Workers + tek Durable Object. 24 Aralık 2026'dan beri yayında (CLAUDE.md "Sunucu").
Hazır olanlar: PBKDF2 parola özeti, giriş denemesi sınırı (dakikada 10), sohbet sınırı (10 saniyede 6), kopan oyuncu (aşağıda).
Eksikler: belirteçlere son kullanma tarihi (hesap başına son 5 geçerli), şikâyetler için yönetim ekranı, telefon bildirimi, turnuva, sesli sohbet.

## İzleyici
`izleyiciGorunumu` (masa.js) yalnız herkese açık olayları ve bütün koltuklarda aynı görünen bölgeleri verir. Yeni oyunda gizli bilgi, koltuğa göre değişen bölgede kalmalı.

## Kayıtlı masalar ve geri dönme
- `ipucu` (metin döner) ve `geriAl` yalnız tek insanlı, turnuva olmayan masada; oyunda `ipucuYok` ya da `geriAl` bayrağına bakılır.
- `gunluk` → {oyun, tamam, seri}; gün Türkiye saatiyle değişir, ilk galibiyet 50 puan. `turnuva` → {oyun, tur, rakipler, durum: suruyor|elendi|sampiyon, turAdi, rakip, kupa} ya da null; maç sürerken ayrılan elenir, berabere yinelenir, kaydedilmez.
- `masaKaydet` yalnız kurana ve süren oyuna açıktır, hesap başına en çok 20 kayıt. Masa kapanır, diğerlerine `cikarildin_masa` gider. Kayıt kuranın hesabında durur, oyundaki gerçek oyuncuların hepsi `kayitlar`da görür (`ortak`: öteki gerçek oyuncular).
- `kayitAc`: ortak yoksa masayı açar. Varsa ötekiler çevrimiçi ve boşta (masada değil, izlemiyor) olmalı; onlara `kayitCagri` gider, isteyene {cagri, sorulan} döner. `kayitCevap` katil → herkes katılınca `masayaGit`; simdiDegil → isteyene `duyuru`; ayril → kayıt silinir, `duyuru`. 60 saniyede cevap gelmezse düşer.
- Masa yönetimi (yalnız kuran): `botEkle` (güç rastgele, görünüme hiç yazılmaz), `kaldir` (oyun sürerken yerine bot oturur, atılan davet edilmeden dönemez), `yerDegis` (izleyen bir botun yerine geçer; oyun sürmüyorsa iki koltuk yer değiştirir), `ayarDegis{acik}` (gizli masa listede çıkmaz, izlenmez; numarayla girilir).
- `katil`: yer yoksa ya da oyun sürüyorsa oyuncu izleyici olur (dönen görünümde `izleyici: true`).
- `kayitlar` özet döner, el ve deste içermez.

## Bağlantısı kopan oyuncu (`kopanlar`)
- Masa bağlı oyuncusu kalmayınca listeden hemen kalkar.
- Oyun beklerken ya da bitince: 10 dakika dönmeyen masadan kalkar, boş kalan masa silinir, kuran gittiyse masa bağlı oyuncuya geçer.
- Süren oyundan isteyerek ayrılanın koltuğuna gerçek bir bot oturur. Dönerse izleyici olur, masayı kuran onu `yerDegis` ile botun yerine geçirebilir.
- Oyun sürerken, masada bağlı başka oyuncu varsa: 45 saniye sonra yerine bot oynar (`vekil`), dönünce yerini geri alır. Kimse bağlı değilse oyun bekler, 10 dakika sonra kayıtlı masalara taşınır; dönünce `duyuru` gider. Turnuva maçı bekler.
- Kopma anı koltukta (`kopAn`) saklanır, sunucu yeniden başlasa da süre işler. Telefon içi sunucuda (kopmaBekle 0) bunların hiçbiri yoktur.
- Yoklama: uygulama 10 saniyede bir `ping` yollar, sunucu `pong` döner; 35 saniye ses çıkmazsa bağlantı kopmuş sayılır, 45 saniye bundan sonra işler. Yeniden bağlanınca uygulama içi `surdu` bildirimi masayı tazeler.

## Arkadaşlık ve profil
- Arkadaşlık karşılıklıdır: `arkadasEkle` istek yollar (karşıya `arkadasIstegi`), `istekCevap` kabul edince iki listeye yazılır. Karşı taraf zaten istemişse hemen arkadaş olunur (`{arkadas: true}`). Çıkarma ve engelleme iki taraftan da siler.
- `arkadaslar` → {arkadas, gelen, giden, engel}; `sayilar` → {mesaj, gelen, kisi}; `oyuncular` alfabetiktir.
- Profil bilgisi isteğe bağlıdır (`hesap.bilgi`). Doğum tarihi hiç kimseye gitmez; `oyuncu` yanıtında `yas` yalnız arkadaşa ve yalnız 18 yaş ve üstü için döner.

## Mail ve parola yenileme
- `kayit` isteğe bağlı `mail` alır, `mailDegis {mail, parola}` değiştirir (boş siler). Adres yalnız sahibinin `profil` görünümündedir, doğrulanmaz.
- `parolaKodu {kim}` (ad ya da mail) → `{talep}`; altı rakamlı kod maile gider, saatte 3 kod. Mail ile sorulunca hesap olup olmadığı söylenmez. `parolaSifirla {talep, kod, yeni}`: 15 dakika, 5 deneme; başarılıysa bütün eski oturumlar düşer, yeni oturum açılır. Kodun yalnız özeti saklanır.
- Gönderim: worker.js `env.EMAIL` (Cloudflare Email Sending, planda ayda 3000 mail). Alan adı değişince wrangler.toml ve worker.js'teki gönderen adresi de değişir.

## 16.0 ve 17.0 ekleri
- `masalar{surum}`: oyunun `surum` alanı istemcininkinden büyükse masa listeye girmez (Son Viraj 17, Kaos Düellosu ve Olay Ufku 18). Özetteki `ayar`da tekil kart yasakları (`y_…`) yoktur, masanın kendisinde vardır.
- `sesYolla{ad, v, sn}`: v base64 m4a, en çok 30 saniye; kayıt `sesler` tablosunda 30 gün durur, yazışmada yalnız `ses` kimliği ve `sn`. `sesAl{ad, id}` → base64.
- `bildirimKayit`, `bildirimAyar`, `arkaplan`: telefon bildirimi; Expo push ile gider, kapanmış jeton silinir. `davet` çevrimdışı arkadaşa bildirim yollar.
- `dil` {v}: uygulamanın dili. Oyun başlarken masadaki herkes `tr` ise Bilgi Yarışması Türkçe soru bankasını da kullanır.
- `/m/1234`: paylaşılan masa bağlantısının sayfası, uygulamayı `masabasi://` ile açar.

## Turlar arası (18.5)
`masa.ara` = {ad: 'el' | 'tur' | …, kalan: milisaniye, hazir?}. Bu sürede `g` yalnız biten turun özetidir. `hamle` isteği {k: 'araGec'} beklemeyi geçer; bağlı bütün oyuncular geçince yeni tur başlar. Eski sürümler `ara`yı bilmez: `sira` başkasını gösterir, özet ve düğme yine görünür.

## Çıktı mı, başka uygulamada mı (18.7)
`arkadaslar` satırında `uzakta` (başka uygulamada) ve `gitti` (gerçekten çıktı). `gitti` değişince `arkadas` haberi gider. Süreler sunucu.js `ayrilis` içinde.

## İzleyici ol (22.0)
`izleyici` {v}. v true: oturan koltuğunu bırakır, aynı masayı izler (bekleyen ya da biten masada; turnuvada olmaz). Masayı kuransa masa öteki gerçek oyuncuya geçer, yoksa istek reddedilir.
v false: bekleyen masada boş yere oturur. Oyun sürüyorsa ya da bittiyse sıraya yazılır (`masa.oturacak`, izleyene `g.oturacak`), yeni oyun kurulurken yer varsa oturur; ikinci istek sıradan çıkarır.

## Canlı oyun (23.0, Hırsız Polis)
Oyun modülünde `canli(d)` doğruysa masa sırayla değil zamanla yürür (sunucu.js `canliSur`): 200 milisaniyede bir geçen süre kadar ilerletilir, her oyuncuya yalnız kendisine ait durum gider.
`canli` bildirimi {id, s: durum, o: [{no, kod, p}]}; sözleri uygulama yazar (hirsizveri.js DUYURU), böylece çevrilir. `canli` isteği {g: {k: 'sol' | 'sag' | 'gaz' (v 0-2) | 'nitro' | 'ozel' | 'ekip' (i) | 'kes' (i)}} hemen işler.
Oyun `canliAra` verirse adım aralığı odur (Kıyamet Meydanı: 100 ms). Orada `g`: kahraman 'sol', 'sag', 'zipla', 'egil', 'geri', 'yaklas', 'kalkan' (v 0-1; no: saldırının numarası, d: dokunma anında darbeye kalan saniye, telefonun saatiyle), 'vur', 'alan', 'imza' (i 1-2), 'ulti', 'esya' (i 0-1);
boss 'saldir' (i, s), 'vazgec'. Sunucu d'ye en çok 0,9 saniye güvenir. Darbeden 0,35 saniye sonra karar verir, ağ gecikmesinde kalan kaçış sayılır.
Küre Avcısı'nda `g`: 'nisan' (a açı 0-12, i eldeki küre; yalnız süre dolunca kullanılır) ve 'at' (a, i, v: durumun numarası; eskiyse atış sayılmaz). Durum tahtanın tamamını sıkıştırılmış taşır (`s`, `p`), telefon nişanı aynı motorla (kuresim.js) kendisi hesaplar.
Patron Avı'nda `g`: 'git' (b bina 0-9, a alan 0-3), 'siper', 'kalkan', 'silah', 'esya', 'hedef' (y: 1 ya da -1; ya da id), 'ates' (aç kapa), 'at' (sahte telsiz için b), 'tek' (i yuva, b, a; yalnız mafya), 'sinyal'. Durum kişiye özeldir: patronun yeri ekibe, görünmeyen operatörün yeri mafyaya hiç gönderilmez (patronsim.js `goster`). Seçimler eşzamanlıdır, sonra oyun canlıya döner.

Kule Hattı'nda `g`: 'sec' (i 0-2, kart seçimi), 'deste' (l sekiz kart numarası), 'oyna' (i eldeki sıra, c kart numarası, l köprü 0 sol 1 sağ). Birim satırı U: [senin mi, kart, köprü, yer, can yüzdesi, donmuş, kimlik, yürüyor, 1 yere inmiş 2 ağda]. Sahte kopya ayırt edilmez; yer altındaki kazıcı satırda yoktur. Rakibin eli, destesi ve iksiri gönderilmez (kulehattisim.js `goster`). Köprüler iki oyuncu için de aynı yandadır.

Makinist'te `g`: 'sol', 'sag', 'duduk', 'acil' (o an işe yarayan donanım) ya da donanımın kimliği (makinistveri.js SISTEM). Sonuç `sonuc.ortak` taşır: 'evet' (herkes kazandı), 'hayir' (herkes kaybetti), 'puan' (sonsuz kaçak, kazanan yok).

Son Davetli'de `g`: 'git' (o oda 0-7), 'is' (f işlev), 'gorev' (görevin odasına gider ya da işe başlar), 'yet' (h kişi ya da oda, karanlıkta -1; y bicak, barut, zehir), 'bildir'; toplantıda 'soz' (x oda, gordum, suphe, temiz, iz, katil, bos; j kişi, o oda, z iz) ve 'oy' (h kişi ya da -1). Başkasının rolü, başka odadakiler, karanlıkta kimlik ve bildirilmemiş ölüm hiç gönderilmez (davetlisim.js `goster`).
İzleyene 2 saniyede bir olağan `masa` görünümü gider; duyacağı olaylar `b.izle` ile yazılır, oyunculara gitmez. Bağlı olmayan oyuncunun arabasını hemen bot sürer (45 saniye beklenmez, koltuk kuralı aynıdır). Kimse bağlı değilse durur, dönünce üçten sayılıp sürer. Durum 15 saniyede bir saklanır.

## Eşzamanlı oyun (26.0, Kıyı Hakimiyeti)
- Modülde `eszaman(d, k)` varsa herkes aynı turu aynı anda oynar. `masa.sira` her oyuncuya, turunu bitirmediyse kendi koltuğu olarak gider; bitirdiyse daha oynamakta olan birininki.
- `hamleNo` kişiye özeldir (`d.hn`): başkasının hamlesi oyuncunun açık panelini kapatmaz, dokunuşunu gecikmiş saydırmaz. Sunucu da `hamle` isteğindeki `no`yu oyuncunun kendi sayacıyla karşılaştırır.
- Botlar beklemeden oynar. Sıra süresi her oyuncu için ayrı işler, yalnız kendi hamlesiyle yenilenir; `sonAn` oyuncunun kendi süresidir, turunu bitirenin süresi yoktur.
- Tur, son oyuncu bitirince çözülür; gecenin olayları `jg01` ile başlar, `jg00` ile yeni tur gelir (ses/rapor.js).
