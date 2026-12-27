// Sesli mesaj: kaydet (en çok 30 saniye), gönder, dinle. Kayıt ve çalma sırasında ses kipini değiştirip geri alır.
import React, { useEffect, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import { AudioModule, AudioQuality, IOSOutputFormat, createAudioPlayer, setAudioModeAsync, useAudioRecorder } from 'expo-audio';
import { ARA } from '../arayuz/tema';
import { Tas } from '../arayuz/bilesen';
import { cal, SES_KIPI } from '../ses/ses';
import { sus } from '../ses/anlatici';
import { birak } from '../ses/havuz';

const WEB = Platform.OS === 'web', EN_COK = 30;
// Konuşma için küçük dosya: 30 saniye yaklaşık 90 KB
const KAYIT = { extension: '.m4a', sampleRate: 16000, numberOfChannels: 1, bitRate: 24000, android: { outputFormat: 'mpeg4', audioEncoder: 'aac' }, ios: { outputFormat: IOSOutputFormat.MPEG4AAC, audioQuality: AudioQuality.MEDIUM, linearPCMBitDepth: 16, linearPCMIsBigEndian: false, linearPCMIsFloat: false }, web: { mimeType: 'audio/webm', bitsPerSecond: 24000 } };
const dosya = () => require('expo-file-system');
async function oku64(uri) {
  if (!WEB) { const f = new (dosya().File)(uri), v = await f.base64(); try { f.delete(); } catch (e) {} return v; }
  const b = await (await fetch(uri)).blob();
  return new Promise((c, h) => { const o = new FileReader(); o.onload = () => c(String(o.result).split(',')[1]); o.onerror = h; o.readAsDataURL(b); });
}

export function SesKaydi({ gonder, hataSoyle, bildir }) {
  const k = useAudioRecorder(KAYIT);
  const [hal, setHal] = useState('bos'); // bos | hazirlik | kayit | gidiyor
  const bas = useRef(0), saat = useRef(null), halR = useRef('bos'), canli = useRef(true);
  const gec = (h) => { halR.current = h; if (canli.current) setHal(h); };
  const kipDon = () => setAudioModeAsync(SES_KIPI).catch(() => {});
  const birak = async () => { clearTimeout(saat.current); try { await k.stop(); } catch (e) {} await kipDon(); };
  useEffect(() => () => { canli.current = false; clearTimeout(saat.current); if (halR.current === 'kayit' || halR.current === 'hazirlik') { halR.current = 'bos'; try { k.stop().catch(() => {}); } catch (e) {} kipDon(); } }, []);
  const basla = async () => {
    try {
      const i = await AudioModule.requestRecordingPermissionsAsync();
      if (!i.granted) return hataSoyle('Mikrofon izni kapalı. Telefonunun ayarlarından Masabaşı için açabilirsin.');
      gec('hazirlik'); dinlemeyiKes();
      await setAudioModeAsync({ ...SES_KIPI, allowsRecording: true });
      await k.prepareToRecordAsync();
      // Ekran okuyucu düğmenin yeni adını söylesin, sesi kayda girmesin
      saat.current = setTimeout(() => {
        if (halR.current !== 'hazirlik') return;
        sus(); try { k.record(); } catch (e) { gec('bos'); kipDon(); return hataSoyle('Kayıt başlatılamadı'); }
        bas.current = Date.now(); gec('kayit'); cal('secildi');
        saat.current = setTimeout(() => bitir(), EN_COK * 1000);
      }, 1600);
    } catch (e) { gec('bos'); kipDon(); hataSoyle('Kayıt başlatılamadı'); }
  };
  const vazgec = async () => { gec('bos'); await birak(); cal('birakildi'); bildir('Kayıt silindi'); };
  const bitir = async () => {
    if (halR.current !== 'kayit') return vazgec();
    const sn = (Date.now() - bas.current) / 1000; gec('gidiyor'); await birak();
    if (sn < 0.8) { gec('bos'); return hataSoyle('Kayıt çok kısa'); }
    let v; try { v = await oku64(k.uri); } catch (e) { gec('bos'); return hataSoyle('Kayıt okunamadı, yeniden dene'); }
    const oldu = await gonder(v, Math.min(EN_COK, sn)); gec('bos');
    if (oldu) { cal('mesaj'); bildir('Sesli mesaj gönderildi'); }
  };
  const surer = hal === 'kayit' || hal === 'hazirlik';
  return (
    <View style={{ marginTop: ARA.s, gap: ARA.s }}>
      <Tas tur={surer ? 'ana' : 'koyu'} ses={null} pasif={hal === 'gidiyor'} e={surer ? 'Kaydı bitir ve gönder' : hal === 'gidiyor' ? 'Gönderiliyor' : 'Sesli mesaj kaydet'} bas={surer ? bitir : basla} />
      {surer ? <Tas e="Kaydı sil" ses={null} bas={vazgec} /> : null}
    </View>
  );
}

// ---- dinleme: aynı anda tek mesaj çalar, yeniden dokununca durur
let calan = null;
export function dinlemeyiKes() { const c = calan; calan = null; if (!c) return; try { c.d && c.d.remove(); birak(c.p); } catch (e) {} if (c.f) try { c.f.delete(); } catch (e) {} }
const onbellek = {}; // kimlik → base64, bu oturumda yeniden indirilmesin
export async function dinle(id, getir, hataSoyle) {
  const ayni = calan && calan.id === id; dinlemeyiKes(); if (ayni) return;
  const nob = (calan = { id, p: { pause() {}, remove() {} } });
  const v = onbellek[id] || (await getir()); if (!v || calan !== nob) return;
  onbellek[id] = v;
  try {
    let uri = `data:audio/webm;base64,${v}`, f = null;
    if (!WEB) { const { File, Paths } = dosya(); f = new File(Paths.cache, `ses-${id}.m4a`); if (!f.exists) f.create(); f.write(v, { encoding: 'base64' }); uri = f.uri; }
    sus();
    const p = createAudioPlayer({ uri }, Platform.OS === 'ios' ? { keepAudioSessionActive: true } : undefined), bu = (calan = { id, p, f });
    bu.d = p.addListener('playbackStatusUpdate', (s) => { if (s.didJustFinish && calan === bu) setTimeout(() => { if (calan === bu) dinlemeyiKes(); }, 0); });
    p.volume = 1; p.play();
  } catch (e) { dinlemeyiKes(); hataSoyle('Sesli mesaj çalınamadı'); }
}
