# Sunucu iletişimi

Uygulama yalnız `sunucu().istek(ad, veri)` ve `sunucu().dinle(f)` kullanır. Arkasında iki seçenek vardır:

- **YerelSunucu** (şimdiki): `src/cekirdek/sunucu.js` telefonun içinde çalışır, kayıt AsyncStorage'dadır.
- **UzakSunucu**: `src/sunucu/ayar.js` içindeki `SUNUCU_ADRESI` doldurulunca aynı istekler WebSocket ile gider.

İnternet sunucusu kurarken aynı `SunucuCekirdegi` sınıfı kullanılır: her bağlantıya bir oturum kimliği ver, gelen iletiyi `istek(oturum, ad, veri)` ile işle, `gonder(oturum, tur, veri)` çağrısını o bağlantıya yaz, bağlantı kapanınca `koptu(oturum)`.
Oyun motorları, hamle denetimi, bilgisayar rakipler ve gizli bilgi süzgeci (`masaGorunumu`) çekirdeğin içindedir; istemci başkasının elini hiçbir zaman almaz.

## İletiler (JSON)
Gidiş `{no, istek, veri}` · yanıt `{no, tamam:true, veri}` ya da `{no, tamam:false, hata}` · bildirim `{tur, veri}`

Giriş istemeyen istekler: `kayit {ad, parola}`, `giris {ad, parola}`, `surdur {belirtec}`.
Diğerleri: `cikis ben simge parola hesapSil masalar masam masaKur katil ayril botEkle kaldir baslat{doldur,zorluk} ayarDegis{ayar,sure,hiz,acik} masaKaydet kayitlar kayitAc{id} kayitSil{id} hamle sohbet arkadaslar arkadasEkle arkadasSil engelle engelKaldir sikayet davet siralama`.
Bildirimler: `masa` (oyuncuya özel masa görünümü), `profil`, `lobi`, `arkadas`, `davet`, `cikarildin`, `cikarildin_masa`, `baglanti`.

## Sunucu kurulurken eklenecekler
- Parola özeti sunucuda PBKDF2 ya da daha güçlüsüyle alınmalı (yerelde SHA-256 zinciri).
- Giriş ve kayıt denemelerine, sohbete hız sınırı.
- Kopan oyuncu için bekleme süresi (şimdi masada kalır; süre açıksa yerine bilgisayar oynar).
- Belirteçlere son kullanma tarihi; şikâyetler için yönetim ekranı.

## Kayıtlı masalar ve geri dönme
- `masaKaydet` yalnız kurana açıktır, hesap başına en çok 20 kayıt. Oyun sürüyorsa masa kapanır, diğerlerine `cikarildin_masa` gider; `kayitAc` oyunu aynen sürdürür ve kaydı siler. Bekleyen masanın kaydı hazır düzen olarak kalır.
- `kayitlar` özet döner, el ve deste içermez.
- Yarım oyunda koltuğu `ayrildi` olan oyuncu masayı `masalar` listesinde `yerin: true` ile görür ve `katil` ile yerine döner; o arada yerine bilgisayar oynar.
