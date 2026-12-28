// Kıyamet Meydanı'nın çizimi: üstte boss, önde üç bölge, bölgelerden birinde kahraman. Saldırının ineceği bölge kızarır ve yazıyla ne yapılacağı söylenir
import React, { useState } from 'react';
import { View } from 'react-native';
import { Circle, G, Path, Rect, Svg, Text as SvgYazi } from 'react-native-svg';
import { useTema, YAZI } from '../arayuz/tema';
import { GIZLI } from '../arayuz/bilesen';
import { cv } from '../dil';
import { TEH } from '../oyunlar/kiyametveri';

// Boss gövdeleri: 100 genişlik, 80 boy. g gövde, p parlak ayrıntı, r tema rengi
const BICIM = {
  ejderha: { r: 'nar', g: 'M50 78L30 62V44L4 58L12 26L36 30L40 14L34 4L46 10H54L66 4L60 14L64 30L88 26L96 58L70 44V62Z', p: 'M43 22H48V27H43ZM52 22H57V27H52ZM42 50H58L50 62Z' },
  golem: { r: 'soluk', g: 'M34 6H66L70 24H90L94 60H78L74 42L70 78H30L26 42L22 60H6L10 24H30Z', p: 'M40 13H47V18H40ZM53 13H60V18H53ZM42 40L50 32 58 40 50 50Z' },
  iblis: { r: 'cini', g: 'M50 78L24 70L30 40L14 48L22 24L34 28L28 2L42 14H58L72 2L66 28L78 24L86 48L70 40L76 70Z', p: 'M38 20L48 25L40 28ZM62 20L52 25L60 28ZM40 34H60L50 40Z' },
  buz: { r: 'cini', g: 'M50 2L62 12L60 24L84 20L74 34L92 46L72 50L76 78H24L28 50L8 46L26 34L16 20L40 24L38 12Z', p: 'M43 14H48V19H43ZM52 14H57V19H52ZM50 36L58 48 50 62 42 48Z' },
  nekro: { r: 'fildisi', g: 'M50 2Q72 6 70 26L82 78H18L30 26Q28 6 50 2Z', p: 'M39 16H47V25H39ZM53 16H61V25H53ZM44 30H56V33H44ZM48 44H52V70H48Z' },
  titan: { r: 'safran', g: 'M38 2H62V20L88 24L82 52L70 46V78H30V46L18 52L12 24L38 20Z', p: 'M42 9H48V13H42ZM52 9H58V13H52ZM54 28L42 48H50L46 66 60 42H52Z' },
  akrep: { r: 'nar', g: 'M50 78L28 66L20 74L14 60L26 52L10 46L4 26L18 38L32 40L40 28Q36 6 58 2L70 14L56 12Q48 18 54 28L68 40L82 38L96 26L90 46L74 52L86 60L80 74L72 66Z', p: 'M42 46H47V51H42ZM53 46H58V51H53Z' },
  kiyici: { r: 'soluk', g: 'M32 8H68V28H76L80 14L96 24L90 44L74 42V78H60V66H40V78H26V42L10 44L4 24L20 14L24 28H32Z', p: 'M38 14H62V20H38ZM42 38H58V54H42Z' },
  yarasa: { r: 'nar', g: 'M50 78L40 58L22 66L20 48L2 52L10 16L34 24L36 6L46 14H54L64 6L66 24L90 16L98 52L80 48L78 66L60 58Z', p: 'M42 22H47V26H42ZM53 22H58V26H53ZM45 32L47 39 49 32ZM51 32L53 39 55 32Z' },
  orumcek: { r: 'cini', g: 'M50 8Q68 8 68 26L92 6L82 34L98 50L78 48L88 76L66 60Q50 74 34 60L12 76L22 48L2 50L18 34L8 6L32 26Q32 8 50 8Z', p: 'M40 22H45V26H40ZM55 22H60V26H55ZM46 17H49V20H46ZM51 17H54V20H51ZM50 40L56 50 50 58 44 50Z' },
};
export default function Meydan({ s }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), olc = (e) => { const { width: w, height: h } = e.nativeEvent.layout; setBoy([Math.round(w), Math.round(h)]); };
  if (!boy) return <View {...GIZLI} onLayout={olc} style={{ flex: 1 }} />;
  const [W, H] = boy, en = Math.min(W * 0.92, 520), x0 = (W - en) / 2, taban = H - 6, zem = H * 0.52, g = en / 3, b = BICIM[s.b.kim], h = s.h, t = s.tel;
  // Bölgeler arkada dar, önde geniş
  const ust = en * 0.62, ux = (W - ust) / 2, dortgen = (i) => `M${ux + (ust / 3) * i} ${zem}H${ux + (ust / 3) * (i + 1)}L${x0 + g * (i + 1)} ${taban}H${x0 + g * i}Z`;
  const olcek = Math.min((H * 0.5) / 82, en / 190), bx = W / 2, byy = h.uzak ? H * 0.02 : H * 0.05, hx = x0 + g * (h.s + 0.5), hy = taban - (h.plat ? H * 0.13 : 6) - (h.hava ? H * 0.13 : 0), ho = Math.min(H * 0.3 / 60, g / 70) * (h.uzak ? 0.88 : 1);
  const teh = Object.fromEntries(s.teh.map((q) => [q[0], q[1]])), et = t && (t.gizli ? '?' : { alcak: 'Zıpla', yuksek: 'Eğil', ates: 'Zıpla ya da eğil' }[t.y]), cubuk = (x, y, w, oran, renk, k) => <G key={k}><Rect x={x} y={y} width={w} height="9" rx="2" fill={r.ortuKoyu} stroke={r.fildisi} strokeWidth="1.5" /><Rect x={x + 1.5} y={y + 1.5} width={Math.max(0, (w - 3) * oran)} height="6" fill={renk} /></G>;
  return (
    <View {...GIZLI} pointerEvents="none" onLayout={olc} style={{ flex: 1 }}>
      <Svg width={W} height={H}>
        {[0, 1, 2].map((i) => { const vur = t && !t.gizli && t.k.includes(i); return <G key={i}><Path d={dortgen(i)} fill={vur ? r.nar : teh[i] ? r.safran : r.ortuKoyu} stroke={r.fildisi} strokeWidth="2" />
          {vur ? <Path d={`M${x0 + g * (i + 0.2)} ${taban - 8}l${g * 0.18} ${-(taban - zem) * 0.6}M${x0 + g * (i + 0.55)} ${taban - 8}l${g * 0.14} ${-(taban - zem) * 0.6}`} stroke={r.murekkep} strokeWidth="5" /> : null}
          {teh[i] ? <SvgYazi x={x0 + g * (i + 0.5)} y={taban - 10} fontSize="17" fontFamily={YAZI.kalin} fill={vur ? r.fildisi : r.murekkep} textAnchor="middle">{cv(TEH[teh[i]])}</SvgYazi> : null}
          {s.sutun && s.sutun[i] > 0 ? <Path d={`M${x0 + g * i + 6} ${taban - 4}v-${H * 0.24}h12v${H * 0.24}Z`} fill={r.soluk} stroke={r.murekkep} strokeWidth="2" /> : null}
          {s.arena === 'platform' && i !== 1 ? <Path d={`M${x0 + g * i + 8} ${taban - H * 0.12}h${g - 16}v8h-${g - 16}Z`} fill={r.soluk} stroke={r.murekkep} strokeWidth="2" /> : null}
          {s.mantar && s.mantar[0] === i ? <Circle cx={x0 + g * (i + 0.8)} cy={taban - 18} r="9" fill={s.mantar[1] === 'can' ? r.cini : r.safran} stroke={r.murekkep} strokeWidth="2" /> : null}
          {s.isik === i ? <Path d={`M${x0 + g * (i + 0.2)} ${taban}L${x0 + g * (i + 0.35)} 0H${x0 + g * (i + 0.65)}L${x0 + g * (i + 0.8)} ${taban}Z`} fill={r.fildisi} opacity="0.28" /> : null}</G>; })}
        <G transform={`translate(${bx - 50 * olcek} ${byy + (s.b.sersem ? 12 : 0)}) scale(${olcek})${s.b.sersem ? ' rotate(8 50 40)' : ''}`}><Path d={b.g} fill={r[b.r]} stroke={r.murekkep} strokeWidth="3" strokeLinejoin="round" /><Path d={b.p} fill={s.b.faz === 3 ? r.safran : r.murekkep} />{s.b.parca.map((p, i) => (p ? null : <Path key={i} d={['M28 40L40 50 34 58 48 68', 'M78 30L70 42 80 48', 'M50 34L46 44 55 50 49 60'][i]} stroke={r.murekkep} strokeWidth="4" fill="none" />))}</G>
        {Array.from({ length: s.min }, (_, i) => <G key={`m${i}`} transform={`translate(${W / 2 + (i - (s.min - 1) / 2) * 34} ${zem + 14})`}><Circle r="11" fill={r.nar} stroke={r.murekkep} strokeWidth="2.500" /><Path d="M-5 -2H-1M1 -2H5M-4 4H4" stroke={r.murekkep} strokeWidth="2.500" /></G>)}
        <G transform={`translate(${hx} ${hy}) scale(${ho} ${ho * (h.egil ? 0.6 : 1)})`}><Path d="M-13 0V-26Q-13 -36 0 -36T13 -26V0H4V-14H-4V0Z" fill={s.rol ? r.fildisi : r.safran} stroke={r.murekkep} strokeWidth="3" strokeLinejoin="round" /><Circle cy="-45" r="10" fill={s.rol ? r.fildisi : r.safran} stroke={r.murekkep} strokeWidth="3" /><Path d="M15 -14L24 -50" stroke={r.murekkep} strokeWidth="6" strokeLinecap="round" /><Path d="M15 -14L24 -50" stroke={r.fildisi} strokeWidth="2.500" strokeLinecap="round" />{h.kalkan ? <Path d="M-30 -40Q-8 -48 14 -40V-22Q8 -4 -8 2Q-24 -4 -30 -22Z" fill={r.cini} stroke={r.murekkep} strokeWidth="3" /> : null}</G>
        {cubuk(x0, 4, en * 0.27, s.b.can / s.b.tam, r.nar, 'b')}{cubuk(x0 + en * 0.73, 4, en * 0.27, h.can / h.tam, r.cini, 'h')}
        <SvgYazi x={x0} y="30" fontSize="14" fontFamily={YAZI.kalin} fill={r.fildisi}>{cv('Boss')}</SvgYazi><SvgYazi x={x0 + en} y="30" fontSize="14" fontFamily={YAZI.kalin} fill={r.fildisi} textAnchor="end">{cv('Kahraman')}</SvgYazi>
        {et ? <G><Rect x={W / 2 - 95} y={zem - 13} width="190" height="30" rx="4" fill={r.nar} stroke={r.murekkep} strokeWidth="2" /><SvgYazi x={W / 2} y={zem + 8} fontSize="18" fontFamily={YAZI.kalin} fill={r.fildisi} textAnchor="middle">{et === '?' ? et : cv(et)}</SvgYazi></G> : null}
      </Svg>
    </View>
  );
}
