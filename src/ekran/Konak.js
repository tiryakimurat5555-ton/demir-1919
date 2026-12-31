// Son Davetli'nin çizimi: konağın üstten planı, sekiz oda, kendi yerin, odandaki kişiler ve ceset. Ekran okuyucu görmez.
import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text } from 'react-native-svg';
import { useTema, YAZI } from '../arayuz/tema';
import { cv } from '../dil';
import { GOREV, KISA, ODA } from '../oyunlar/davetliveri';
const K = '#1E0A1D', W = 330, H = 216, EN = 104, BOY = 66, X = (o) => 5 + ODA[o].x * 108, Y = (o) => 5 + ODA[o].y * 70;
const ZEMIN = ['#6B4A5E', '#7A4B35', '#4E5B46', '#4A4F5E', '#8A6B4A', '#4F7A55', '#5C5470', '#7E3F45'];
const SIMGE = ['M-9 10V-10H9V10M4 0V2', 'M-10 9V-9H-4V9ZM-3 9V-7H3V9ZM4 9V-10H10V9Z', 'M-10 8V-4H10V8M-6-4V-9H6V-4', 'M-8-8H8Q12 0 8 8H-8Q-12 0-8-8ZM-10-3H10M-10 3H10', 'M-10 9H10L7-3H-7ZM-3-3V-9H3V-3', 'M0 10V-2M0-2Q-10-3-9-10 0-9 0-2 1-9 9-10 10-3 0-2', 'M-9 0A9 9 0 1 1 9 0 9 9 0 1 1-9 0M0-6V0L4 3', 'M-11 0H11M-8 0V9M8 0V9M0 0V-8M-5-3V-8M5-3V-8'];
export default function Konak({ s, A }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), k = boy ? Math.min((boy.w - 8) / W, (boy.h - 4) / H, 2.2) : 0, kr = s.kr > 0, t = s.faz === 'toplanti', g = s.g ? GOREV[s.g][0] : -1;
  const yer = s.gec ? [X(s.gec[2]) + EN / 2 + (X(s.gec[0]) - X(s.gec[2])) * (1 - Math.min(1, s.gec[1] / 3.2)), Y(s.gec[2]) + 50 + (Y(s.gec[0]) - Y(s.gec[2])) * (1 - Math.min(1, s.gec[1] / 3.2))] : [X(s.o) + 16, Y(s.o) + 51];
  const kisi = (x, y, f, ad, i, ben) => <G key={i} transform={`translate(${x} ${y})`}><Path d="M-8 9Q-8 0 0 0 8 0 8 9Z" fill={f} stroke={K} strokeWidth="1.4" /><Circle cy="-4" r="5" fill={f} stroke={ben ? '#fff' : K} strokeWidth="1.4" />{ad ? <Text x="0" y="8" fontSize="7.5" fontFamily={YAZI.agir} fill={K} textAnchor="middle">{ad}</Text> : null}</G>;
  return (
    <View onLayout={(x) => setBoy({ w: x.nativeEvent.layout.width, h: x.nativeEvent.layout.height })} pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {k > 0.2 ? <Svg width={W * k} height={H * k} viewBox={`0 0 ${W} ${H}`}>
        {t ? <><Rect width={W} height={H} rx="8" fill="#241A26" /><Path d="M0 176H330V208Q330 216 322 216H8Q0 216 0 208Z" fill="#3A2A30" /><Path d="M26 14H76V70H26ZM254 14H304V70H254Z" fill="#1A2233" stroke="#C9A56B" strokeWidth="3" /><Path d="M51 14V70M279 14V70M34 24 42 40M60 30 68 46M262 26 270 42M288 22 296 38" stroke="#9FD0EA" strokeWidth="1.6" strokeOpacity=".7" /><Path d="M145 12H185M150 12V24M165 12V28M180 12V24" stroke="#FFC145" strokeWidth="3" strokeLinecap="round" />
          <G transform="translate(165 118)"><Rect x="-96" y="-44" width="192" height="88" rx="44" fill="#7E3F45" stroke="#FFE7B8" strokeWidth="3" />{s.bil.map((b, i) => { const a = (i / s.n) * Math.PI * 2 - Math.PI / 2; return b ? null : <G key={i} transform={`translate(${Math.cos(a) * 118} ${Math.sin(a) * 66}) scale(1.7)`}>{kisi(0, 0, i === s.k ? r.safran : s.T && s.T.oyv.includes(i) ? '#3FA796' : '#E8E4EE', A(i).slice(0, 1), i, i === s.k)}</G>; })}<Text y="11" fontSize="32" fontFamily={YAZI.agir} fill="#fff" textAnchor="middle">{s.kalan}</Text></G></> : <>
        <Rect width={W} height={H} rx="8" fill="#241A26" /><Path d="M57 71V140M165 71V145M273 71V145M109 38H113M217 38H221M109 108H113M217 108H221M217 178H221" stroke="#C9A56B" strokeWidth="12" />
        {ODA.map((o, i) => <G key={o.id}><Rect x={X(i)} y={Y(i)} width={EN} height={BOY} rx="5" fill={kr ? '#2E2836' : ZEMIN[i]} stroke={i === s.o ? '#fff' : i === g ? r.safran : '#C9A56B'} strokeWidth={i === s.o || i === g ? 3 : 1.6} />
          <Path d={SIMGE[i]} transform={`translate(${X(i) + 18} ${Y(i) + 19})`} fill="none" stroke="#FFE7B8" strokeWidth="1.8" /><Text x={X(i) + 34} y={Y(i) + 23} fontSize={i === 1 && cv(KISA[1]).length > 8 ? 11 : 12.5} fontFamily={YAZI.agir} fill="#fff">{cv(KISA[i])}</Text></G>)}
        <G transform="translate(57 180)"><Path d="M-44 28V-10L0-34 44-10V28Z" fill="none" stroke="#C9A56B" strokeWidth="1.4" strokeOpacity=".6" /><Rect x="-36" y="14" width="72" height="8" rx="4" fill="#4A3A4C" /><Rect x="-36" y="14" width={72 * Math.min(1, s.yap / s.kota)} height="8" rx="4" fill={r.safran} /><Text y="6" fontFamily={YAZI.agir} fontSize="14" fill="#fff" textAnchor="middle">{`${s.yap} / ${s.kota}`}</Text></G>
        <G>
          {s.C.map((c, i) => <Path key={`c${c}`} transform={`translate(${X(s.o) + 82} ${Y(s.o) + 46 - i * 8})`} d="M-14 3H4M4 3 13-1M-8 3-13-3" stroke="#FF6B5A" strokeWidth="5" strokeLinecap="round" />)}
          {(kr ? Array.from({ length: s.o < 0 ? 0 : s.sayi }, () => null) : s.l).slice(0, 5).map((q, i) => kisi(X(s.o) + 36 + i * 14, Y(s.o) + 51, kr ? '#777' : ['#9FD0EA', '#F2A7B5', '#B7E08A', '#D9C2F0', '#F2C14E', '#8AD6C8', '#F0B27A', '#C9CED8'][q[0] % 8], q ? A(q[0]).slice(0, 1) : '', i))}
          {kisi(yer[0], yer[1], s.can ? r.safran : '#E8E4EE', '', 'ben', true)}</G></>}
      </Svg> : null}
    </View>
  );
}
