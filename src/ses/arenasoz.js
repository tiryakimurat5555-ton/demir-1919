// Kıyamet Meydanı'nda olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/kiyamet.test.js dener
import { ARENA, BOSS, DUYURU, SEKTOR, TEH } from '../oyunlar/kiyametveri';
// Yandan gelen sesler: sonunda s (sol) ya da g (sağ) olan dosyalar
export const YANLI = new Set(['zlav', 'zasit', 'zag', 'zcizirti', 'zmantar', 'ztitreme', 'adim']);
export const olaySesi = (o) => { const d = DUYURU[o.kod], a = o.ses || (d && d.ses ? `qg${d.ses}` : null); return a && a.startsWith('qg') && YANLI.has(a.slice(2)) && o.p && o.p.s !== undefined ? `${a}${['s', '', 'g'][o.p.s]}` : a; };
export const olaySozu = (o, rol) => { const d = DUYURU[o.kod], x = d && d[rol ? 'b' : 'h']; return (typeof x === 'function' ? x(o.p || {}) : x) || ''; };
// Hazırlık sesinin yanı: tek yan ya da iki komşu bölge
export const telYani = (t) => (t.gizli || t.k.length === 3 || (t.k.includes(0) && t.k.includes(2)) || (t.k.length === 1 && t.k[0] === 1) ? '' : t.k.includes(0) ? 's' : 'g');
const yer = (s) => ['Solda', 'Ortada', 'Sağda'][s];
export function okunus(s) {
  const { h, b } = s, B = BOSS[b.kim], parca = B.parca.map((p, i) => (b.parca[i] ? `${p[0]} ${b.parca[i]}` : `${p[0]} kırık`)).join(', ');
  return {
    ben: s.rol ? `Canın ${b.can}, enerji ${b.en}, faz ${b.faz}` : `Canın ${h.can}, güç ${h.guc}, ulti ${h.ulti}`,
    o: s.rol ? `Kahramanın canı ${h.can}, ulti ${h.ulti}` : `Bossun canı ${b.can}, faz ${b.faz}`,
    yer: s.rol ? `Kahraman ${['solda', 'ortada', 'sağda'][h.s]}, ${h.uzak ? 'uzakta' : 'yakında'}` : `${yer(h.s)}, boss ${h.uzak ? 'uzakta' : 'yakında'}`,
    parca, arena: [ARENA[s.arena][0], ...s.teh.map((x) => `${TEH[x[1]]} ${SEKTOR[x[0]]} yanda`), s.min && `${s.min} minyon var`, s.kalan && `${s.kalan} saniye kaldı`].filter(Boolean).join('. '),
  };
}
