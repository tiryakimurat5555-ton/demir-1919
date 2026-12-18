# Canavar Labirenti

Murat'ın çocukları (5 ve 8 yaş) için Android TV oyunu. 3B bir labirentte yürünür, peşinde bir canavar vardır.
Kapılar matematik sorusuyla kilitlidir; cevap kumandanın rakam tuşlarıyla yazılır. Çıkıştaki yıldızı bulan bölümü geçer.

- Kumanda: yukarı ok ileri, sağ/sol ok dön, aşağı ok arkanı dön, Tamam nerede olduğunu söyler, Geri oyunu durdurur.
- İki zorluk: Küçük kaşif (5 yaş: 10'a kadar toplama, sonra çıkarma, nokta resimleri) ve Büyük kaşif (8 yaş: toplama,
  çıkarma, çarpma, ileride bölme).
- Her şey sesli: sorular, menüler, canavarın yaklaşan hırıltısı, çıkış yıldızının yön veren çanı.

## Yükleme (iPhone'daki iSH ile)

```
apk add curl
curl -L -o /root/canavar.apk https://github.com/tiryakimurat5555-ton/demir-1919/releases/download/tv-son/canavar-labirenti.apk
adb connect 192.168.1.100:5555
adb install -r /root/canavar.apk
```

Bu depo eskiden Aethelis'i barındırıyordu; o oyun `aethelis-yedek` dalında duruyor.
