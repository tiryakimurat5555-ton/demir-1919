import { SUNUCU_ADRESI } from './ayar';
import { YerelSunucu } from './yerel';
import { UzakSunucu } from './uzak';
import { ayarOku } from '../arayuz/ayarlar';

export const cevrimici = !!SUNUCU_ADRESI;
let s = null;
export const sunucu = () => s || (s = cevrimici ? new UzakSunucu(SUNUCU_ADRESI, { surdur: async () => ayarOku().belirtec }) : new YerelSunucu());
