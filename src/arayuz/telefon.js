// Telefonun sonradan eklenen özellikleri: bildirim, pano, mikrofon, masa bağlantısı.
// Eski APK'da bu yerel parçalar yoktur; paketler ancak varsa yüklenir, yoksa ilgili düğmeler hiç görünmez.
import { Linking, Platform, Share } from 'react-native';
import { requireOptionalNativeModule } from 'expo';
import { masaBaglantisi } from '../sunucu/ayar';
import { oyunBul } from '../oyunlar';
import { cv } from '../dil';

const WEB = Platform.OS === 'web';
const PROJE = 'c16f7fc6-b024-4e29-b55c-b0a304381807';
const varMi = (ad) => { try { return !WEB && !!requireOptionalNativeModule(ad); } catch (e) { return false; } };
export const bildirimVar = varMi('ExpoPushTokenManager');
const panoYerel = varMi('ExpoClipboard');
export const panoVar = WEB ? typeof navigator !== 'undefined' && !!navigator.clipboard : panoYerel;
// Mikrofon izni eski Android APK'sında yazılı değil; yeni APK panodan tanınır
export const mikrofonVar = WEB ? typeof navigator !== 'undefined' && !!navigator.mediaDevices : Platform.OS === 'ios' || panoYerel;

export async function panoyaKopyala(m) { try { if (WEB) await navigator.clipboard.writeText(m); else await require('expo-clipboard').setStringAsync(m); return true; } catch (e) { return false; } }
export async function masaPaylas(masa) {
  const m = `${cv(`Masabaşı'nda ${oyunBul(masa.oyun).ad} oynuyoruz, sen de gel. Masa numarası ${masa.id}.`)} ${masaBaglantisi(masa.id)}`;
  try { await Share.share({ message: m }); return true; } catch (e) { return e && e.name === 'AbortError'; }
}

// ---- masa bağlantısı: masabasi://masa/1234 ya da https://…/m/1234
export const baglantidan = (u) => { const m = /(?:\/\/masa\/|\/m\/)(\d{1,8})(?:[/?#]|$)/.exec(u || ''); return m ? { tur: 'davet', masa: m[1] } : null; };

// ---- bildirimler
const B = () => require('expo-notifications');
export async function bildirimIzni() { if (!bildirimVar) return 'yok'; try { const i = await B().getPermissionsAsync(); return i.granted ? 'acik' : i.canAskAgain ? 'sor' : 'kapali'; } catch (e) { return 'yok'; } }
let jeton = null;
export const cihazJetonu = () => jeton;
// İzin varsa cihazı hesaba yazar; sor: true ise izin ister. Dönen: 'acik' | 'kapali' | 'olmadi'
export async function bildirimBagla(istek, sor) {
  if (!bildirimVar) return 'olmadi';
  try {
    if (Platform.OS === 'android') await B().setNotificationChannelAsync('genel', { name: 'Mesajlar ve davetler', importance: B().AndroidImportance.HIGH });
    let i = await B().getPermissionsAsync();
    if (!i.granted && sor) i = await B().requestPermissionsAsync();
    if (!i.granted) return 'kapali';
    jeton = (await B().getExpoPushTokenAsync({ projectId: PROJE })).data;
    return (await istek('bildirimKayit', { jeton })).tamam ? 'acik' : 'olmadi';
  } catch (e) { return 'olmadi'; }
}
// Bildirime ya da bağlantıya dokununca f({tur, ad?, masa?}) çağrılır; uygulama kapalıyken dokunulan da gelir
export function dokunusDinle(f) {
  const birak = [], u = (x) => { const v = baglantidan(x); if (v) f(v); };
  Linking.getInitialURL().then(u).catch(() => {});
  const l = Linking.addEventListener('url', (e) => u(e.url)); birak.push(() => l.remove());
  if (bildirimVar) try {
    // Uygulama açıkken bildirim gösterilmez, uygulama zaten kendisi okur
    B().setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }) });
    let son = null;
    const al = (y) => { if (!y || y.notification.request.identifier === son) return; son = y.notification.request.identifier; const v = y.notification.request.content.data; if (v && v.tur) f(v); try { B().clearLastNotificationResponse(); } catch (e) {} };
    al(B().getLastNotificationResponse());
    const d = B().addNotificationResponseReceivedListener(al); birak.push(() => d.remove());
  } catch (e) {}
  return () => birak.forEach((x) => x());
}
// Uygulama açılınca okunmuş sayılan bildirimler merkezden kalkar
export const bildirimleriTemizle = () => { if (bildirimVar) try { B().dismissAllNotificationsAsync().catch(() => {}); } catch (e) {} };
