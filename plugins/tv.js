// Android TV desteği: uygulama televizyonun uygulama listesinde (Leanback başlatıcı)
// görünsün, dokunmatik ekran şart olmasın, televizyon afişi (banner) eklensin,
// oyunun web dosyaları (assets/web) APK'nın içine konsun.
const fs = require('fs');
const path = require('path');
const { withAndroidManifest, withDangerousMod, AndroidConfig } = require('expo/config-plugins');

function ozellikEkle(manifest, ad) {
  manifest['uses-feature'] = manifest['uses-feature'] || [];
  if (!manifest['uses-feature'].some((f) => f.$['android:name'] === ad)) {
    manifest['uses-feature'].push({ $: { 'android:name': ad, 'android:required': 'false' } });
  }
}

function withTv(config) {
  config = withAndroidManifest(config, (c) => {
    const manifest = c.modResults.manifest;
    ozellikEkle(manifest, 'android.hardware.touchscreen');
    ozellikEkle(manifest, 'android.software.leanback');

    const uygulama = AndroidConfig.Manifest.getMainApplicationOrThrow(c.modResults);
    uygulama.$['android:banner'] = '@drawable/tv_afis';

    const etkinlik = AndroidConfig.Manifest.getMainActivityOrThrow(c.modResults);
    etkinlik['intent-filter'] = etkinlik['intent-filter'] || [];
    const anaSuzgec = etkinlik['intent-filter'].find((f) =>
      (f.action || []).some((a) => a.$['android:name'] === 'android.intent.action.MAIN')
    );
    if (anaSuzgec) {
      anaSuzgec.category = anaSuzgec.category || [];
      const ad = 'android.intent.category.LEANBACK_LAUNCHER';
      if (!anaSuzgec.category.some((k) => k.$['android:name'] === ad)) {
        anaSuzgec.category.push({ $: { 'android:name': ad } });
      }
    }
    return c;
  });

  config = withDangerousMod(config, [
    'android',
    async (c) => {
      const hedef = path.join(c.modRequest.platformProjectRoot, 'app', 'src', 'main', 'res', 'drawable');
      fs.mkdirSync(hedef, { recursive: true });
      fs.copyFileSync(
        path.join(c.modRequest.projectRoot, 'assets', 'simge', 'tv_afis.png'),
        path.join(hedef, 'tv_afis.png')
      );
      // Oyunun web dosyaları (index.html, oyun.js, ses/) → Android varlıkları
      const kaynak = path.join(c.modRequest.projectRoot, 'assets', 'web');
      const varlik = path.join(c.modRequest.platformProjectRoot, 'app', 'src', 'main', 'assets', 'web');
      fs.mkdirSync(varlik, { recursive: true });
      fs.cpSync(kaynak, varlik, { recursive: true });
      return c;
    },
  ]);

  return config;
}

module.exports = withTv;
