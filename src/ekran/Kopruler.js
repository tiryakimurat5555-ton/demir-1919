// Kule Hattı'nın çizimi: iki köprü yan yana, rakip yukarıda sen aşağıda. Kuleler canlarıyla, birimler sınıfının biçimiyle; safran senin, kırmızı rakibin. Ekran okuyucu görmez.
import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { G, Path, Rect, Text } from 'react-native-svg';
import { useTema, YAZI } from '../arayuz/tema';
import { KART } from '../oyunlar/kulehattiveri';
const K = '#1E0A1D', W = 340, H = 300, LX = [88, 252], Y = (x) => 244 - x * 47;
// Sınıfın biçimi: asker kalkan, ağır kare zırh, uçan kanat, büyücü külah, yaratık boynuz, yapı burç
const SEKIL = { a: 'M-8-8H8V1Q8 8 0 11-8 8-8 1Z', g: 'M-10-10H10V10H-10ZM-10-2H10', u: 'M0 7-4 1-15-6-5-7 0-10 5-7 15-6 4 1Z', b: 'M0-13 8 9H-8ZM-11 9H11', m: 'M-8 9Q-11-2-6-5L-11-12-3-8H3L11-12 6-5Q11-2 8 9Z', y: 'M-10 10V-9H-6V-5H-2V-9H2V-5H6V-9H10V10Z' };
const Kule = ({ x, y, q, buyuk, renk, ters }) => { const b = buyuk ? 21 : 16, oran = q[0] / q[1], d = ters ? b + 3 : -b - 10; return <G transform={`translate(${x} ${y})`} opacity={q[0] > 0 ? 1 : 0.35}>
  <Path d={`M${-b} ${b}V${-b}H${-b * 0.55}V${-b * 0.6}H${-b * 0.2}V${-b}H${b * 0.2}V${-b * 0.6}H${b * 0.55}V${-b}H${b}V${b}Z`} fill={q[0] > 0 ? (q[3] ? '#9FD0EA' : renk) : '#6B6172'} stroke={K} strokeWidth="2.4" strokeLinejoin="round" /><Path d={`M-4 ${b}V${b * 0.35}Q0 ${b * 0.05} 4 ${b * 0.35}V${b}Z`} fill={K} />
  {q[0] > 0 ? <><Rect x={-b - 4} y={d} width={b * 2 + 8} height="7" rx="3" fill={K} /><Rect x={-b - 3} y={d + 1} width={(b * 2 + 6) * oran} height="5" rx="2" fill={oran > 0.5 ? '#3FA796' : oran > 0.25 ? '#FFC145' : '#FF6B5A'} /></> : null}</G>; };
export default function Kopruler({ s, secili }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), k = boy ? Math.min((boy.w - 8) / W, (boy.h - 4) / H, 2) : 0; if (!s.B) return null;
  const say = {}, renk = (b) => (b ? r.safran : '#E0574A');
  return (
    <View onLayout={(x) => setBoy({ w: x.nativeEvent.layout.width, h: x.nativeEvent.layout.height })} pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {k > 0.2 ? <Svg width={W * k} height={H * k} viewBox={`0 0 ${W} ${H}`}>
        <Rect width={W} height={H} rx="8" fill="#7E9A5C" /><Path d="M0 132Q85 124 170 134T340 132V170Q255 178 170 168T0 170Z" fill="#4F8FB5" /><Path d="M20 144H48M130 158H158M196 146H216M296 160H322" stroke="#9FD0EA" strokeWidth="2.4" strokeLinecap="round" />
        {LX.map((x, l) => <G key={l}><Path d={`M${x - 26} 46V254H${x + 26}V46Z`} fill="#C9B27A" /><Rect x={x - 32} y="122" width="64" height="58" rx="3" fill={secili ? '#D9A05B' : '#B07A44'} stroke={secili ? '#fff' : K} strokeWidth={secili ? 3 : 2} /><Path d={`M${x - 30} 134H${x + 30}M${x - 30} 146H${x + 30}M${x - 30} 158H${x + 30}M${x - 30} 170H${x + 30}`} stroke={K} strokeOpacity=".35" strokeWidth="1.6" /></G>)}
        <Kule x={LX[0]} y={42} q={s.Ra[0]} renk="#E0574A" /><Kule x={LX[1]} y={42} q={s.Ra[1]} renk="#E0574A" /><Kule x={170} y={34} q={s.Ra[2]} buyuk renk="#E0574A" />
        <Kule x={LX[0]} y={256} q={s.B[0]} renk={r.safran} ters /><Kule x={LX[1]} y={256} q={s.B[1]} renk={r.safran} ters /><Kule x={170} y={262} q={s.B[2]} buyuk renk={r.safran} ters />
        {s.U.map(([b, c, l, x, h, d, i, , z]) => { const q = KART[c], a = `${b}${l}${Math.round(x * 2.2)}`, n = (say[a] = (say[a] || 0) + 1) - 1, kc = q.can <= 120 ? 0.62 : q.can >= 600 ? 1.15 : 0.9, dx = (b ? 9 : -9) + ((n % 4) - 1.5) * (n || say[a] > 1 ? 9 : 0) * (b ? 1 : -1), dy = Math.floor(n / 4) * 8 * (b ? 1 : -1); return <G key={i} transform={`translate(${LX[l] + dx} ${Y(Math.max(0.05, Math.min(3.95, x))) + dy - (q.oz.uc && z !== 1 ? 6 : 0)})`}>{q.oz.uc && z !== 1 ? <Path d="M-8 17H8" stroke={K} strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" /> : null}<G scale={kc}><Path d={SEKIL[q.sinif]} fill={d ? '#9FD0EA' : renk(b)} stroke={K} strokeWidth="2.2" strokeLinejoin="round" /></G>{z ? <Path d={z === 1 ? 'M-11 11H11' : 'M-10-8 10 8M10-8-10 8M0-11V11M-12 0H12'} stroke="#FFF3DC" strokeWidth="2" /> : null}{q.can > 120 && h < 100 ? <><Rect x="-10" y="-18" width="20" height="4" fill={K} /><Rect x="-10" y="-18" width={20 * (h / 100)} height="4" fill={h > 50 ? '#3FA796' : '#FF6B5A'} /></> : null}</G>; })}
        <G><Path d="M170 206Q157 190 157 182A13 13 0 0 1 183 182Q183 190 170 206Z" transform="translate(0 -34) rotate(180 170 190)" fill="#B65BD6" stroke={K} strokeWidth="2.4" /><Text x="170" y="163" fontSize="15" fontFamily={YAZI.agir} fill="#fff" textAnchor="middle">{Math.floor(s.ix)}</Text></G>
      </Svg> : null}
    </View>
  );
}
