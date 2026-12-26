// Yüklü uygulamada (APK, mağaza) yeni sürümü arka planda indirir. İnince true döner; Expo Go ve web'de hiçbir şey yapmaz.
// Kullanıcı "Sonra" derse indirilen sürüm bir dahaki açılışta kendiliğinden gelir.
import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
import * as Updates from 'expo-updates';

const ARALIK = 10 * 60 * 1000; // öne her gelişte sorulmasın
export function useGuncelleme() {
  const [hazir, setHazir] = useState(false);
  useEffect(() => {
    if (__DEV__ || Platform.OS === 'web' || !Updates.isEnabled) return;
    let son = 0, suruyor = false, bitti = false;
    const bak = async () => {
      if (suruyor || bitti || Date.now() - son < ARALIK) return;
      suruyor = true; son = Date.now();
      try { if ((await Updates.checkForUpdateAsync()).isAvailable && (await Updates.fetchUpdateAsync()).isNew) { bitti = true; setHazir(true); } } catch (e) { son = 0; /* internet yok ya da Expo Go: sonra yeniden denenir */ }
      suruyor = false;
    };
    bak();
    const a = AppState.addEventListener('change', (s) => { if (s === 'active') bak(); });
    return () => a.remove();
  }, []);
  return hazir;
}
export const yenidenAc = () => Updates.reloadAsync().catch(() => {});
