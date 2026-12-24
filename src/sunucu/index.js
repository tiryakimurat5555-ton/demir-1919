import { SUNUCU_ADRESI } from './ayar';
import { YerelSunucu } from './yerel';
import { UzakSunucu } from './uzak';
import { ayarOku } from '../arayuz/ayarlar';

// Sınamada adres window.__sunucu ile verilir; 'yerel' telefon içi sunucuyu açar
const SINAMA = typeof window !== 'undefined' && window.__sunucu;
const ADRES = SINAMA === 'yerel' ? [] : [].concat(SINAMA || SUNUCU_ADRESI);
export const cevrimici = ADRES.length > 0;
let s = null;
export const sunucu = () => s || (s = cevrimici ? new UzakSunucu(ADRES, { surdur: async () => ayarOku().belirtec }) : new YerelSunucu());
