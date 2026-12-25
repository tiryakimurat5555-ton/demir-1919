// Efekt sesleri ve titreşim. Bütün sesler uygulamanın içindedir (Stable Audio 3 ile üretildi, araclar/stable-audio).
import { Platform } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { K } from './liste';
import { ayarOku } from '../arayuz/ayarlar';

// Aynı olayın sesi oyuna göre değişir: satrançta tahta taş, mangalada kuyuya düşen bilye. Sunucunun gönderdiği ad değişmez.
const TAHTA = { tas: 'tahta', topla: 'tahtaal' };
const OYUNA = {
  satranc: TAHTA, dama: TAHTA, mangala: { tas: 'kuyu', topla: 'kuyutopla', taskaristir: 'kuyutopla' }, tavla: { topla: 'pul' }, amiral: { iska: 'su' },
  barut: { batti: 'patlama' }, binkm: { ceza: 'fren' }, bilgi: { topla: 'ihale' }, tkm: { topla: 'ihale' }, kelime: { topla: 'ihale' },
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
// Sık duyulan seslerin kart_2, kart_3 gibi çeşitleri vardır: üst üste aynısı çalmaz
const cesit = {};
const secCesit = (ad) => { let n = 1; while (K[`${ad}_${n + 1}`]) n++; if (n === 1) return ad; const c = (cesit[ad] = ((cesit[ad] || 0) + 1 + Math.floor(Math.random() * (n - 1))) % n); return c ? `${ad}_${c + 1}` : ad; };
export function cal(ad, oran = 1, oyun) {
  const a = ayarOku();
  if (a.titresim && TITRE[ad] && Platform.OS !== 'web') {
    const t = TITRE[ad];
    try {
      (t === 'basari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success) : t === 'uyari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning) : t === 'hafif' ? Haptics.selectionAsync() : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)).catch(() => {});
    } catch (e) {}
  }
  ad = (OYUNA[oyun] && OYUNA[oyun][ad]) || ad;
  if (!K[ad] || !a.ses) return;
  ad = secCesit(ad);
  const i = (sira[ad] = ((sira[ad] || 0) + 1) % 2);
  const p = oynatici[ad + i] || olustur(ad, i);
  if (!p) return;
  try { p.volume = Math.min(1, a.ses * oran); } catch (e) {}
  basaSar(p);
}
