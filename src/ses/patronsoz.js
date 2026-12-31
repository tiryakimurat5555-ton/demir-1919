// Patron Avı'nda olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/patron.test.js dener
import { ALAN, ALANK, BINA, DUYURU, ESYA, hedefSoz, KUMAR, SILAH, YAKIT, yerSoz } from '../oyunlar/patronveri';
import { uzaklik } from '../oyunlar/patronsim';
const v = (x) => String(x).replace('.', ',');
export const olaySesi = (o) => { if (o.kod === 'ates') return `pv${o.p.s}`; const d = DUYURU[o.kod], a = o.ses || (d && d.ses); return a ? `pv${a}` : null; };
// Yürürken varana dek süren adım sesi: [döngü, hız]. Sokakta asfalt, varmaya yakın ve bina içinde o yerin zemini. Siperde, çatı kancasında ve arabada adım yoktur; ağır silah taşıyan yavaş basar.
// Sıra BINA ile aynı: ön cephe, çatı, salon, bodrum
export const ZEMIN = [['cakil', 'beton', 'ahsap', 'metal'], ['asfalt', 'beton', 'metal', 'beton'], ['asfalt', 'metal', 'beton', 'beton'], ['asfalt', 'cakil', 'hali', 'metal'], ['mermer', 'metal', 'hali', 'beton'],
  ['asfalt', 'metal', 'mermer', 'metal'], ['asfalt', 'metal', 'beton', 'su'], ['mermer', 'cakil', 'hali', 'mermer'], ['beton', 'metal', 'beton', 'ahsap'], ['beton', 'metal', 'su', 'su']];
export const adimSesi = (s, arac, tunel) => {
  const b = s.ben, y = b.yol; if (!y || arac || b.siper || b.can <= 0 || s.t < 0 || y[3] <= 1.5) return null;
  const sokak = y[4] !== y[0] && y[2] > 1.6, z = sokak ? (tunel ? 'su' : 'asfalt') : s.B[y[0]] && s.B[y[0]][2] ? 'enkaz' : ZEMIN[y[0]][y[1]];
  return [`pvad${z}`, SILAH[b.sil] && SILAH[b.sil].agir ? 0.86 : 1];
};
// Uzaktaki binadan gelen sıradan olay kısık duyulur ve söylenmez
export const olaySozu = (o, k, w) => { const d = DUYURU[o.kod], p = o.p || {}; if (!d) return ''; const x = p.k === k && d.b !== undefined ? d.b : d[w]; if (o.uz && p.k !== k && ['gaz', 'molotof', 'dronduss'].includes(o.kod)) return ''; return (typeof x === 'function' ? x(p) : x) || ''; };
export const seslik = (o, k) => (o.kod === 'ates' ? ((o.p || {}).k === k ? 0.85 : o.uz ? 0.18 : 0.6) : ['isabet', 'duvar', 'kalkanvur'].includes(o.kod) ? 0.6 : o.uz && !(o.p && o.p.k === k) ? (DUYURU[o.kod] && DUYURU[o.kod].on ? 0.75 : 0.3) : ['taretates', 'dronates'].includes(o.kod) ? 0.55 : 1);
export const sahne = (s) => { const { b, a, yol } = s.ben; if (b < 0 || (yol && yol[4] !== yol[0])) return 'patron'; if (s.B[b][2]) return 'patron:harabe'; if (b === YAKIT) return 'patron:yakit'; if (a < 2) return 'patron'; return b === KUMAR ? 'patron:kumar' : 'patron:ic'; };
export const duvarSoz = (y) => (y === 0 ? 'yıkık' : y >= 100 ? 'sağlam' : `yüzde ${y}`);
const UZ = ['burada', 'komşu', 'orta uzaklıkta', 'uzakta'], GIR = [5, 7.5, 10];
export const uzakSoz = (s, i) => { const b = s.ben.yol ? s.ben.yol[0] : s.ben.b; return b < 0 ? `${v(GIR[s.yer[i][0]])} saniye` : UZ[uzaklik(s, b, i)]; };
export const binaSoz = (s, i) => { const [d, el, har, ates] = s.B[i], e = s.w === 'e'; if (har) return 'Harabe, her yanı açık'; const yik = d.map((x, a) => (x ? null : ALANK[a])).filter(Boolean); return [el ? (e ? 'ekipte' : 'ekibin elinde') : 'mafyada', yik.length ? `yıkık: ${yik.join(', ')}` : d.every((x) => x === 100) ? 'duvarları sağlam' : 'duvarları hasarlı', ates.some(Boolean) && 'içinde yangın var'].filter(Boolean).join(', '); };
export function okunus(s) {
  const b = s.ben, e = s.w === 'e', B = b.b, yer = b.yol ? '' : yerSoz(B, B < 0 ? undefined : b.a), S = SILAH[b.sil];
  const silah = b.dol ? `${S.ad}, şarjör değişiyor` : S.yedek ? S.ad : `${S.ad}, ${b.mer} mermi, ${b.sar} şarjör`, esya = b.es ? `${ESYA[b.es[0]][0]}, ${b.es[1]} tane` : '';
  const cevre = s.hl.length ? s.hl.map((h) => `${hedefSoz(h.slice(1), B)}`).join('. ') : 'Çevrende hedef yok', dk = `${Math.floor(s.kalan / 60)} dakika ${s.kalan % 60} saniye kaldı`;
  const iz = e ? (s.pt ? `Patron ${s.pt[2]} saniye önce: ${yerSoz(s.pt[0], s.pt[1] < 0 ? undefined : s.pt[1])}` : 'Patronun izi yok') : s.ds.length ? s.ds.map((x) => `${x[5] ? `${x[5]}. operatör` : 'Operatör'}: ${yerSoz(x[3], x[4] < 0 ? undefined : x[4])}, ${x[2]} can`).join('. ') : 'Görünen operatör yok';
  const kendi = b.can <= 0 ? (e ? (b.hak ? `Yeni operatör ${Math.ceil(b.don)} saniye sonra` : 'Operatörlerin bitti') : 'Düştün, teknolojin açık') : `Canın ${b.can}${yer && `, ${yer}`}${b.siper ? ', siperde' : ''}${b.ks ? ', kalkan açık' : ''}${b.yol ? `. Yolda: ${yerSoz(b.yol[0], b.yol[1])}, ${Math.ceil(b.yol[2])} saniye` : ''}`;
  return { kendi, silah: [silah, esya].filter(Boolean).join('. '), cevre, iz, sure: `${dk}. ${e ? `Patronun canı ${s.pc}` : `Ekipte ${s.hak} hak var`}`, bina: B < 0 ? 'Şehir girişindesin' : `${BINA[B].ad}: ${binaSoz(s, B)}`, takim: s.es.map((x) => `${s.w === 'e' ? `${x[0]}. operatör` : x[1] ? 'Patron' : 'Koruma'}: ${yerSoz(x[3], x[4] < 0 ? undefined : x[4])}, ${x[2]} can`).join('. ') };
}
export const alanAd = (a) => ALAN[a];
