// Canlı sürüşte (Hırsız Polis) olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/hirsiz.test.js dener
import { DUYURU, SERIT } from '../oyunlar/hirsizveri';
// Uyarının sesi engelin bulunduğu yandan gelir: sonunda s (sol) ya da g (sağ) olan dosyalar
const YANLI = new Set(['barikat', 'kapan', 'kamyon', 'araba', 'koni', 'kapi', 'vinc', 'kaya', 'hangar', 'trafo', 'cokme', 'gayzer', 'cali', 'yag', 'iyi', 'gecis']);
const yan = (p) => { if (!p) return ''; const s = p.s !== undefined ? p.s : p.k && p.k.length === 1 ? p.k[0] : p.a && p.a.length === 1 ? 2 - p.a[0] : 1; return ['s', '', 'g'][s] || ''; };
export const olaySesi = (o) => { const d = DUYURU[o.kod]; if (o.kod === 'carpti') return `hpc${o.p.t}`; if (o.kod === 'olay') return `hpo${o.p.id}`; if (!d || !d.ses) return null; return `hp${d.ses}${YANLI.has(d.ses) ? yan(o.p) : ''}`; };
export const olaySozu = (o, rol) => { const d = DUYURU[o.kod], x = d && d[rol ? 'p' : 'h']; return (typeof x === 'function' ? x(o.p || {}) : x) || ''; };
const km = (m) => `${(Math.round(Math.max(0, m) / 100) / 10).toString().replace('.', ',')}`;
export function okunus(s) {
  const o = s.oteki;
  return { yol: `Bitişe ${km(s.hedef - s.m)} kilometre`, ara: `${s.rol ? 'Hırsız' : 'Polis'} ${s.f} metre ${s.rol ? 'önde' : 'geride'}${o.serit >= 0 ? `, ${SERIT[o.serit]} şeritte` : ''}`, can: s.rol ? `Canın ${s.can}, hırsızın canı ${o.can}` : `Canın ${s.can}`, guc: s.rol ? `Enerji ${s.enerji}` : `Nitro ${s.nitro}`, araba: `${['Sol', 'Orta', 'Sağ'][s.serit]} şerit, ${['fren', 'orta hız', 'tam gaz'][s.gaz]}`,
    yer: `${s.bolge}${s.kol ? `, ${s.kol}` : ''}${s.kollar.length && s.ayrim < 1500 ? `. Yol ayrımına ${s.ayrim} metre: ${s.kollar.map((x, i) => `${SERIT[i]}: ${x}`).join(', ')}` : ''}` };
}
