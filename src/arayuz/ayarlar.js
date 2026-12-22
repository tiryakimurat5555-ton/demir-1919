// Telefona özgü tercihler (hesaba bağlı değildir).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

const ANAHTAR = 'masabasi.ayarlar.v1';
export const VARSAYILAN = { tema: 'murdum', yazi: 1, ses: 0.8, titresim: true, anlatim: 'oto', konusma: 1, hiz: 'normal', zorluk: 1, durumOku: true, sonOyunlar: [], obek: 'iskambil', oyunAyar: {}, belirtec: null };
let ayar = VARSAYILAN;
const dinleyen = new Set();
export const ayarOku = () => ayar;
export async function ayarYukle() {
  try { ayar = { ...VARSAYILAN, ...JSON.parse(await AsyncStorage.getItem(ANAHTAR)) }; } catch (e) {}
  dinleyen.forEach((f) => f());
}
export function ayarYaz(p) {
  ayar = { ...ayar, ...p };
  dinleyen.forEach((f) => f());
  AsyncStorage.setItem(ANAHTAR, JSON.stringify(ayar)).catch(() => {});
}
const abone = (f) => { dinleyen.add(f); return () => dinleyen.delete(f); };
export const useAyar = () => useSyncExternalStore(abone, ayarOku, ayarOku);
