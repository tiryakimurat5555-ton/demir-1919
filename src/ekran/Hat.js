// Makinist'in çizimi: ufka daralan üç ray, yaklaşan engeller, önde lokomotif ve vagonlar; iki yanda hız ve basınç göstergesi. Ekran okuyucu görmez.
import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { useTema } from '../arayuz/tema';
const K = '#1E0A1D', W = 350, H = 190, UX = 175, UY = 34, X = (l, y) => UX + (l - 1) * (6 + (y - UY) * 0.52), B = (y) => 0.16 + 0.84 * ((y - UY) / (H - UY));
const SEKIL = { karsi: ['M-13 9V-8Q-13-15 0-15 13-15 13-8V9ZM-8-7H8V-1H-8Z', '#C8443A'], kaya: ['M-15 9-10-6-1-12 8-7 15 9Z', '#8A7F92'], kopru: ['M-15 6H-6L-9 1M15 6H6L10 0M-15-4H-8M15-4H8', '#C08A4A'], bosvagon: ['M-13 8V-10H13V8ZM-13-2H13', '#8D95A8'], agac: ['M-16 7 14-5 16-1-14 9ZM-4 2-8-9M4-1 3-12', '#5E8A4E'], tel: ['M-14-12 2-2-6 0 12 10', '#F2C14E'], suru: ['M-13 6V-3H-1V6M1 8V-2H13V8', '#D9C7A8'], kamyon: ['M-14 8V-8H4V8ZM4 8V-3H13V8Z', '#3E7CB1'], cig: ['M-16 9Q-14-9 0-10 14-9 16 9Z', '#E9EEF5'], yanankopru: ['M-14 8Q-10-4-12-10-2-6-2 0 2-8 0-14 12-6 13 8Z', '#FF7A3D'] };
const sekil = (id) => SEKIL[id] || SEKIL[{ ciftkaya: 'kaya', serseri: 'bosvagon', tuzak: 'kopru', ekyeri: 'kopru', ciftmakas: 'kaya' }[id]] || SEKIL.kaya;
const Gosterge = ({ x, oran, renk, sinir, r }) => <G transform={`translate(${x} 0)`}><Rect y="20" width="14" height="150" rx="4" fill={r.ortuKoyu} stroke={r.kenar} strokeOpacity=".5" /><Rect x="2" y={168 - 146 * Math.min(1, oran)} width="10" height={146 * Math.min(1, oran)} rx="2" fill={renk} /><Path d={`M-3 ${168 - 146 * sinir}H17`} stroke="#fff" strokeWidth="2" /></G>;
export default function Hat({ s }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), k = boy ? Math.min((boy.w - 8) / W, (boy.h - 4) / H, 2.2) : 0, h = new Set(s.hal.map((x) => x[0])), gece = h.has('tunel') || h.has('far'), yer = s.gec ? s.ray + (s.gec[0] - s.ray) * s.gec[1] : s.ray, tx = X(yer, 158);
  const zemin = h.has('buz') || h.has('kar') || h.has('donuk') ? '#C9DCE8' : h.has('col') || h.has('kumfirtina') ? '#D8AE6C' : gece ? '#2A2333' : '#7E9A5C', gok = gece ? '#120C18' : h.has('sis') ? '#B9BDC6' : h.has('kumfirtina') ? '#C99B5A' : h.has('simsek') ? '#3B3658' : '#8FB8D6';
  return (
    <View onLayout={(x) => setBoy({ w: x.nativeEvent.layout.width, h: x.nativeEvent.layout.height })} pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {k > 0.2 ? <Svg width={W * k} height={H * k} viewBox={`0 0 ${W} ${H}`}>
        <Rect width={W} height={H} rx="6" fill={gok} /><Path d={`M0 ${UY}H${W}V${H - 6}Q${W} ${H} ${W - 6} ${H}H6Q0 ${H} 0 ${H - 6}Z`} fill={zemin} />{gece ? null : <Path d={`M22 ${UY} 70 12 112 ${UY}ZM236 ${UY} 284 6 334 ${UY}Z`} fill="#6E7F92" fillOpacity=".7" />}
        {[0, 1, 2].map((l) => <G key={l}><Path d={`M${UX + (l - 1) * 6} ${UY}L${X(l, H)} ${H}`} stroke="#5A4636" strokeOpacity=".55" strokeWidth="26" /><Path d={`M${UX + (l - 1) * 6 - 1} ${UY}L${X(l, H) - 15} ${H}M${UX + (l - 1) * 6 + 1} ${UY}L${X(l, H) + 15} ${H}`} stroke="#E8E4EE" strokeWidth="2.4" /></G>)}
        {s.F.map(([id, q, T], i) => { const y = Math.max(UY + 6, 128 - T * 15); return q < 0 ? <Path key={i} d={`M30 ${y}V${y - 26}H50V${y - 14}H30`} fill={r.safran} stroke={K} strokeWidth="2" /> : <Circle key={i} cx={X(q, y)} cy={y} r={14 * B(y)} fill="#3FA796" stroke="#fff" strokeWidth="2.4" />; })}
        {s.E.map(([id, l, T, T0], i) => { const y = UY + 8 + (120 - 8) * (1 - T / Math.max(T, T0)) ** 1.5, [p, f] = sekil(id); return l.map((q) => <G key={`${i}${q}`} transform={`translate(${X(q, y)} ${y}) scale(${0.5 + 1.2 * B(y)})`}><Path d={p} fill={id === 'tel' || id === 'kopru' || id === 'tuzak' ? 'none' : f} stroke={id === 'tel' || id === 'kopru' || id === 'tuzak' ? f : K} strokeWidth={id === 'tel' || id === 'kopru' || id === 'tuzak' ? 3.4 : 1.6} strokeLinejoin="round" /></G>); })}
        {s.yard >= 0 ? <G transform={`translate(${X(s.yard, 150) + (s.yard === s.ray ? 24 : 0)} 140)`}><Rect x="-13" y="-22" width="26" height="42" rx="5" fill="#3E7CB1" stroke={K} strokeWidth="2" /></G> : null}
        <G transform={`translate(${tx} 150)`}>
          <Path d="M-20 34V-14Q-20-30 0-30 20-30 20-14V34Z" fill={r.safran} stroke={K} strokeWidth="2.4" /><Path d="M-13-10Q-13-21 0-21 13-21 13-10V-2H-13Z" fill="#F7E3B4" stroke={K} strokeWidth="1.6" /><Path d="M-20 10H20M-20 20H20" stroke={K} strokeWidth="1.6" />
          {s.koc ? <Path d="M-24-24 0-42 24-24 0-32Z" fill="#E9EEF5" stroke={K} strokeWidth="2" /> : null}{h.has('far') ? null : <Path d="M-9-31-16-64H16L9-31Z" fill="#FFF3C4" fillOpacity=".35" />}{s.bas > 60 ? <Path d="M-5-28Q-16-40-6-50 0-60 10-50 16-40 5-28Z" fill="#fff" fillOpacity=".6" /> : null}
        </G>
        {Array.from({ length: s.vt }, (_, i) => <Rect key={i} x={UX - s.vt * 11 + i * 22 + 1} y="4" width="19" height="10" rx="2" fill={i < s.vagon ? (s.yv === i + 1 ? '#FF7A3D' : i === s.vagon - 1 && s.gev ? '#F2C14E' : '#8D95A8') : 'none'} stroke={i < s.vagon ? K : '#fff'} strokeOpacity={i < s.vagon ? 1 : 0.4} strokeWidth="1.4" />)}
        <Gosterge x={8} oran={s.hiz / 180} renk={s.hiz <= 25 ? '#3FA796' : s.hiz > 110 ? '#FF6B5A' : r.safran} sinir={25 / 180} r={r} /><Gosterge x={W - 22} oran={s.bas / 100} renk={s.bas >= 85 ? '#FF6B5A' : '#9FD0EA'} sinir={0.85} r={r} />
      </Svg> : null}
    </View>
  );
}
