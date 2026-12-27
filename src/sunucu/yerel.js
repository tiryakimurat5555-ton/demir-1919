// Sunucu çekirdeğini telefonun içinde, tek oturumla çalıştırır.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { SunucuCekirdegi } from '../cekirdek/sunucu';

const ANAHTAR = 'masabasi.sunucu.v1';
const onalti = (a) => Array.from(a, (x) => x.toString(16).padStart(2, '0')).join('');
async function ozet(parola, tuz) {
  let h = tuz + ':' + parola;
  for (let i = 0; i < 60; i++) h = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, tuz + h);
  return h;
}
export class YerelSunucu {
  constructor() {
    this.dinleyen = new Set();
    this.hazir = this.yukle();
  }
  async yukle() {
    let durum = null;
    try { durum = JSON.parse(await AsyncStorage.getItem(ANAHTAR)); } catch (e) {}
    let sirada = null, saat = null;
    this.c = new SunucuCekirdegi({
      durum, ozet, turArasi: 10,
      rasgeleMetin: () => onalti(Crypto.getRandomBytes(16)),
      gonder: (_, tur, veri) => setTimeout(() => this.dinleyen.forEach((f) => f(tur, veri)), 0),
      // Art arda kayıtları birleştir
      kaydet: (d) => { sirada = d; if (!saat) saat = setTimeout(() => { saat = null; AsyncStorage.setItem(ANAHTAR, JSON.stringify(sirada)).catch(() => {}); }, 400); },
    });
    this.c.uyan();
  }
  async istek(ad, veri) { await this.hazir; return this.c.istek('telefon', ad, veri); }
  dinle(f) { this.dinleyen.add(f); return () => this.dinleyen.delete(f); }
}
