# Çeviri
Kod ve sunucu Türkçe konuşur. Uygulama metni ekrana (Yazi), etikete (etk) ya da sese (soyle) giderken `src/dil/motor.js` ile çevirir; aynı masada herkes kendi dilini duyar, sunucu değişmez.
1. Türkçe metin eklenince ya da değişince: `node araclar/dil/cikar.js` (anahtar.json), sonra `node araclar/dil/derle.js` → "EKSİK" yazdıkları çevrilir.
2. Çeviri eklemek: `printf 'Türkçe\tçeviri\n' | python3 araclar/dil/ekle.py en` (yüklemde başa "P "). Kaynak dosya `en.tsv`; oyuna özel anlam `en-oyun.tsv` (oyun, anahtar, çeviri). Sonra 1 yeniden.
3. Koddan çıkarılamayan birleşik sözler `ek.txt` ve `ek2.txt`te.
4. Sınama: `bun araclar/dil/korpus.js; P=1 D=en bun araclar/dil/dene.js` (botların cümleleri), `bun test testler/dil.test.js`, tarayıcıda `python3 araclar/dil/gez.py en` (çevrilmemiş kalanları yazar).
Yeni dil: `<dil>.tsv`, `src/dil/diller.js` girdisi (zamir, sen, son), `src/dil/index.js` VERI satırı.
Yazım: `{0}` delik · `{0:d}` `{0:a}` `{0:s}` oyuncunun kendisi için datif, akuzatif, iyelik · `[a|b]` başkası|kendisi · `<a|b>` sayı (zar)|kart · ` ¦ ` 3. kişi ¦ 2. kişi · `{0:h}` çevrilmeden · `-` bu dilde kullanma.
