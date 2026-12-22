// Efekt sesleri ve titreşim. Bütün sesler uygulamanın içindedir (araclar/sesler.py üretir).
import { Platform } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { ayarOku } from '../arayuz/ayarlar';

const K = {
  acilis: require('../../assets/ses/acilis.wav'),
  ayrildi: require('../../assets/ses/ayrildi.wav'),
  batti: require('../../assets/ses/batti.wav'),
  birakildi: require('../../assets/ses/birakildi.wav'),
  bitis: require('../../assets/ses/bitis.wav'),
  cek: require('../../assets/ses/cek.wav'),
  ceza: require('../../assets/ses/ceza.wav'),
  dagit: require('../../assets/ses/dagit.wav'),
  dugme: require('../../assets/ses/dugme.wav'),
  dus: require('../../assets/ses/dus.wav'),
  elbitti: require('../../assets/ses/elbitti.wav'),
  hata: require('../../assets/ses/hata.wav'),
  ihale: require('../../assets/ses/ihale.wav'),
  isabet: require('../../assets/ses/isabet.wav'),
  iska: require('../../assets/ses/iska.wav'),
  karistir: require('../../assets/ses/karistir.wav'),
  kart: require('../../assets/ses/kart.wav'),
  katildi: require('../../assets/ses/katildi.wav'),
  kaybettin: require('../../assets/ses/kaybettin.wav'),
  kazandin: require('../../assets/ses/kazandin.wav'),
  mesaj: require('../../assets/ses/mesaj.wav'),
  pas: require('../../assets/ses/pas.wav'),
  pisti: require('../../assets/ses/pisti.wav'),
  pul: require('../../assets/ses/pul.wav'),
  saldiri: require('../../assets/ses/saldiri.wav'),
  secildi: require('../../assets/ses/secildi.wav'),
  sessiz: require('../../assets/ses/sessiz.wav'),
  sira: require('../../assets/ses/sira.wav'),
  su: require('../../assets/ses/su.wav'),
  tas: require('../../assets/ses/tas.wav'),
  tascek: require('../../assets/ses/tascek.wav'),
  taskaristir: require('../../assets/ses/taskaristir.wav'),
  tekkart: require('../../assets/ses/tekkart.wav'),
  teklif: require('../../assets/ses/teklif.wav'),
  topla: require('../../assets/ses/topla.wav'),
  yol: require('../../assets/ses/yol.wav'),
  zar: require('../../assets/ses/zar.wav'),
  zil: require('../../assets/ses/zil.wav'),
};
const TITRE = { sira: 'orta', pisti: 'basari', kazandin: 'basari', kaybettin: 'uyari', ceza: 'uyari', hata: 'uyari', secildi: 'hafif', birakildi: 'hafif', saldiri: 'orta', isabet: 'orta', batti: 'uyari' };
const oynatici = {};
const sira = {}; // aynı ses üst üste gelince ikinci oynatıcı
let hazir = false;

const olustur = (ad, i) => {
  // keepAudioSessionActive: kısa ses bitince iPhone ses kanalını kapatıp konuşmayı kısmasın
  try { return (oynatici[ad + i] = createAudioPlayer(K[ad], Platform.OS === 'ios' ? { keepAudioSessionActive: true } : undefined)); } catch (e) { return null; }
};
export async function sesHazirla() {
  if (hazir) return;
  hazir = true;
  try { await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false }); } catch (e) {}
  if (Platform.OS === 'ios') {
    try { await setIsAudioActiveAsync(true); } catch (e) {}
    // Sürekli çalan sessiz döngü: iPhone'da art arda seslerin ve konuşmanın kısık başlamasını önler
    const p = olustur('sessiz', 0);
    try { p.loop = true; p.play(); } catch (e) {}
  }
}
function basaSar(p) {
  // iPhone'da seekTo eşzamansızdır: sarma bitmeden play() çağrılırsa ses çıkmayabilir
  let oldu = false;
  const oynat = () => { if (oldu) return; oldu = true; try { p.play(); } catch (e) {} };
  try {
    if (Platform.OS !== 'ios') { p.seekTo(0); return oynat(); }
    if (p.playing) p.pause();
    const s = p.seekTo(0);
    if (s && s.then) { s.then(oynat, oynat); setTimeout(oynat, 120); } else oynat();
  } catch (e) { oynat(); }
}
export function cal(ad, oran = 1) {
  const a = ayarOku();
  if (a.titresim && TITRE[ad] && Platform.OS !== 'web') {
    const t = TITRE[ad];
    try {
      (t === 'basari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success) : t === 'uyari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning) : t === 'hafif' ? Haptics.selectionAsync() : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)).catch(() => {});
    } catch (e) {}
  }
  if (!K[ad] || !a.ses) return;
  const i = (sira[ad] = ((sira[ad] || 0) + 1) % 2);
  const p = oynatici[ad + i] || olustur(ad, i);
  if (!p) return;
  try { p.volume = Math.min(1, a.ses * oran); } catch (e) {}
  basaSar(p);
}
