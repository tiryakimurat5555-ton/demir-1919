// Yılan Boğazı'nın ve Sızma Hattı'nın operasyonu tek seferde çözülür ve bir turda on beşe varan olay birden gelir. Hepsi birden söylenince söz yeni turda yarıda kalıyor, seslerin çoğu hiç çalmıyordu.
// Burada olaylar adımlara bölünür: saldırının kalkışı ile sonucu tek adımdır, ardından gelen ganimet o adıma eklenir. Ekranı src/ekran/Operasyon.js. Telefondan bağımsızdır, testler/rapor.test.js dener
import { sesBul, sessizSes } from './tema';
const BAS = new Set(['ybop', 'wg04', 'jg01', 'rhrapor']), SON = new Set(['ybtur', 'wtur', 'jg00', 'rhtur', 'rhduel']), EK = new Set(['wg10', 'wg26', 'wg02', 'ybal', 'ybcek', 'ybseviye', 'ybultihazir', 'ybgorev']);
export const RAPORLU = new Set(['bogaz', 'sizma', 'kiyi', 'halka']);
const sonBas = (l) => { for (let i = l.length - 1; i >= 0; i--) if (BAS.has(l[i].ses)) return i; return -1; };
const kes = (l, i) => { const j = l.findIndex((x, q) => q > i && (SON.has(x.ses) || x.ses === 'bitis')); return l.slice(i, j < 0 ? undefined : j); };
// `no`dan sonra gelen olaylarda bir operasyon varsa olayları
export function operasyonAl(olaylar, no) { const l = olaylar.filter((x) => x.no > no), i = sonBas(l); return i < 0 ? null : kes(l, i); }
export function sonOperasyon(olaylar) { const i = sonBas(olaylar); return i < 0 ? [] : kes(olaylar, i); }
export function adimlar(l, anahtar) {
  const y = [];
  for (const o of l) {
    const a = o.ses ? sesBul(o.ses, anahtar, o.m) : sessizSes(anahtar, o.m), p = y[y.length - 1], kalkis = /^ybat/.test(o.ses || '');
    if (p && p.kalkis && !kalkis) { p.kalkis = false; p.m = o.m; if (a) p.sesler.push(a); continue; } // sonuç silahın adını zaten söyler
    if (p && y.length > 1 && !kalkis && (EK.has(o.ses) || (!o.ses && (!a || /hasar al/.test(o.m))))) { p.m += ` ${o.m}`; if (a && !p.sesler.includes(a)) p.sesler.push(a); continue; }
    y.push({ no: o.no, m: o.m, sesler: a ? [a] : [], kalkis });
  }
  return y;
}
export const raporKutusu = (olaylar, oyun = 'bogaz') => { const kiyi = oyun === 'kiyi', halka = oyun === 'halka', l = adimlar(sonOperasyon(olaylar), oyun).slice(kiyi ? 0 : 1); return { e: 'Rapor', bolgeler: [{ ad: kiyi ? 'Son gece' : halka ? 'Son tur' : 'Son operasyon', no: 'rapor', tur: 'liste', adsiz: true, ogeler: l.length ? l.map((x) => ({ id: x.no, e: x.m })) : [{ id: 0, e: kiyi ? 'Henüz gece olmadı' : halka ? 'Henüz tur çözülmedi' : 'Henüz operasyon yapılmadı' }] }] }; };
