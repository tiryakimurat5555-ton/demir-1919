import { SUNUCU_ADRESI } from './ayar';
import { YerelSunucu } from './yerel';
import { UzakSunucu } from './uzak';
import { ayarOku } from '../arayuz/ayarlar';
import { adEkle, adlariTopla } from '../dil';
import { BOT_ADLARI } from '../cekirdek/sunucu';

// Sınamada adres window.__sunucu ile verilir; 'yerel' telefon içi sunucuyu açar
const SINAMA = typeof window !== 'undefined' && window.__sunucu;
const ADRES = SINAMA === 'yerel' ? [] : [].concat(SINAMA || SUNUCU_ADRESI);
export const cevrimici = ADRES.length > 0;
let s = null;
export const sunucu = () => {
  if (s) return s;
  s = cevrimici ? new UzakSunucu(ADRES, { surdur: async () => ayarOku().belirtec }) : new YerelSunucu();
  // Gelen her şeydeki oyuncu adları çeviriden korunur; ekranlardan önce burada toplanır
  adEkle(BOT_ADLARI);
  const istek = s.istek.bind(s); s.istek = (ad, veri) => istek(ad, veri).then((y) => { adlariTopla(y.veri); return y; });
  s.dinle((tur, veri) => { if (tur === 'arkadasIstegi' || tur === 'arkadasGeldi') adEkle([typeof veri === 'string' ? veri : veri && veri.ad]); adlariTopla(veri); });
  return s;
};
