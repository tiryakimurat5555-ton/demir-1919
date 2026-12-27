// Olayları kullanıcıya söyler: ekran okuyucu açıksa onun sesiyle, kapalıysa istenirse uygulamanın kendi sesiyle.
import { useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import * as Speech from 'expo-speech';
import { ayarOku } from '../arayuz/ayarlar';
import { cv, sesDili } from '../dil';

let okuyucu = false;
const dinleyen = new Set();
AccessibilityInfo.isScreenReaderEnabled().then((v) => { okuyucu = !!v; dinleyen.forEach((f) => f()); }).catch(() => {});
AccessibilityInfo.addEventListener('screenReaderChanged', (v) => { okuyucu = !!v; if (v) Speech.stop(); dinleyen.forEach((f) => f()); });
export const okuyucuAcik = () => okuyucu;
export const okuyucuDinle = (f) => { dinleyen.add(f); return () => dinleyen.delete(f); };

// Ekran okuyucu açıkken hamle listeleri öne gelir, büyük tahtalar isteğe bağlı açılır
export const useOkuyucu = () => useSyncExternalStore(okuyucuDinle, () => (typeof window !== 'undefined' && window.__okuyucu !== undefined ? window.__okuyucu : okuyucu), () => false);

// Oyun olayları için: ekran değişince VoiceOver önce üstünde durduğu öğeyi okur ve araya giren sözü keser.
// Bu yüzden olaylar kısa bir süre bekletilir, sonra sırayla kuyruğa girer. 'bekle' yeni ekranda daha uzundur.
let acilis = 0;
export function olaySoyle(metin, bekle = 300) {
  if (!okuyucu || ayarOku().anlatim !== 'oto') return soyle(metin);
  acilis = Math.max(acilis, Date.now() + bekle);
  setTimeout(() => soyle(metin), acilis - Date.now());
}
export function soyle(metin, { kes = false } = {}) {
  if (!metin) return;
  metin = metin.replace(/(\d+) \/ \d+ puan/g, '$1 puan').replace(/(\d+) \/ (\d+)/g, '$1, hedef $2'); // eğik çizgi okunmasın
  metin = cv(metin);
  const a = ayarOku().anlatim;
  if (a === 'kapali') return;
  if (okuyucu && a === 'oto') {
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(metin, { queue: !kes });
    else AccessibilityInfo.announceForAccessibility(metin);
    return;
  }
  if (a !== 'kendi') return;
  if (kes) Speech.stop();
  Speech.speak(metin, { language: sesDili(), rate: ayarOku().konusma });
}
export const sus = () => { Speech.stop(); };
