import { SUNUCU_ADRESI } from './ayar';
import { YerelSunucu } from './yerel';
import { UzakSunucu } from './uzak';
import { ayarOku } from '../arayuz/ayarlar';

// Sınamada adres window.__sunucu ile verilir
const ADRES = (typeof window !== 'undefined' && window.__sunucu) || SUNUCU_ADRESI;
export const cevrimici = !!ADRES;
let s = null;
export const sunucu = () => s || (s = cevrimici ? new UzakSunucu(ADRES, { surdur: async () => ayarOku().belirtec }) : new YerelSunucu());
