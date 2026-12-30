// Paketteki sesler. Expo bir güncellemede en çok 1000 dosya kabul ettiği için oyunlara özgü kart sesleri paket dosyalardadır (araclar/stable-audio/listele.py).
// Telefon paketi ilk gerektiğinde önbelleğe tek tek ses dosyası olarak açar; açılmış paket sonraki girişlerde yeniden açılmaz. Açılamazsa çağıran genel sesi çalar (ses.js).
import { Platform } from 'react-native';
import { Asset } from 'expo-asset';
import { P, PAKETLER } from './liste';
import { acici } from './acici';

// pvgv: lisansı tek tek ses dosyası olarak dağıtmayı yasaklayan gerçek kayıtlar; pakette karıştırılmış durur (araclar/stable-audio/gercek.py)
const coz = (ad, v) => { if (ad === 'pvgv') for (let i = 0; i < v.length; i++) v[i] ^= 0x5a; return v; };
const web = async (ad, ozet, modul, icindekiler) => {
  const v = coz(ad, new Uint8Array(await (await fetch(Asset.fromModule(modul).uri)).arrayBuffer())), y = {};
  icindekiler.forEach(([a, bas, boy, tur]) => { y[a] = URL.createObjectURL(new Blob([v.slice(bas, bas + boy)], { type: tur === 'wav' ? 'audio/wav' : 'audio/mp4' })); });
  return y;
};
let temizlendi = false;
const telefon = async (ad, ozet, modul, icindekiler) => {
  const { File, Directory, Paths } = require('expo-file-system'), kok = new Directory(Paths.cache, 'sesler');
  if (!kok.exists) kok.create({ intermediates: true, idempotent: true });
  if (!temizlendi) { // eski sürümün paketleri yer tutmasın
    temizlendi = true; const gecerli = new Set(PAKETLER.map((p) => `${p[0]}-${p[1]}`));
    try { kok.list().forEach((d) => { if (!gecerli.has(d.name)) d.delete(); }); } catch (e) {}
  }
  const dizin = new Directory(kok, `${ad}-${ozet}`), dosya = (a, tur) => new File(dizin, `${a}.${tur}`), y = {}; let eksik = !dizin.exists;
  if (eksik) dizin.create({ intermediates: true, idempotent: true });
  icindekiler.forEach(([a, , boy, tur]) => { const f = dosya(a, tur); y[a] = f.uri; if (!eksik && (!f.exists || f.size !== boy)) eksik = true; }); // sistem önbelleği boşaltmış ya da yazma yarım kalmış olabilir
  if (!eksik) return y;
  const o = Asset.fromModule(modul); await o.downloadAsync(); const v = coz(ad, await new File(o.localUri || o.uri).bytes());
  for (const [a, bas, boy, tur] of icindekiler) { const f = dosya(a, tur); if (f.exists) f.delete(); f.create(); await f.write(v.slice(bas, bas + boy)); }
  return y;
};
export const { adres, ac, hazirla } = acici({ P, PAKETLER, coz: Platform.OS === 'web' ? web : telefon, ara: 250 });
export const paketli = (ad) => !!P[ad];
