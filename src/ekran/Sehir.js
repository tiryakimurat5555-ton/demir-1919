// Patron Avı'nın çizimi: solda on binalı şehir (üç hat), sağda seçili binanın kesiti (çatı, ön cephe, iç salon, bodrum). Ekran okuyucu görmez.
import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { useTema } from '../arayuz/tema';

const K = '#1E0A1D', MAF = '#C8443A', EKIP = '#3FA796', HAR = '#6B6472';
const IKON = ['M-7 5V-3L0-8 7-3V5Z', 'M-8 5Q0-9 8 5Z', 'M-7-4H7V5H-7ZM-7 0H7', 'M0 6V-2M-6-6Q0 2 6-6', 'M-6 0 0-7 6 0 0 7Z', 'M-5 6V-6H2V6ZM2-2H6V4', 'M-8 3H8L5-3H-4Z', 'M-5 6V-7H5V6M-2-4H2M-2 0H2', 'M-7 5V-5M-7-5H6V0', 'M-7 5A7 7 0 0 1 7 5Z'];
const nokta = (s, b) => { const [h, x] = s.yer[b]; return [16 + x * 41 + 8, 22 + (2 - h) * 46]; };
const Kisi = ({ x, y, renk, ic }) => <G transform={`translate(${x} ${y})`}><Circle cy="-7" r="4" fill={renk} stroke={K} strokeWidth="1.2" /><Path d="M-5 5V0Q0-6 5 0V5Z" fill={renk} stroke={K} strokeWidth="1.2" />{ic ? <Path d="M-7 5H7V9H-7Z" fill="#B7B0C4" stroke={K} strokeWidth="1" /> : null}</G>;
export default function Sehir({ s, im }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), W = 350, H = 150, k = boy ? Math.min((boy.w - 8) / W, (boy.h - 4) / H, 2.2) : 0, [ib, ia] = im, B = s.B[ib], b = s.ben, e = s.w === 'e', yol = b.yol;
  const benY = yol && yol[4] !== yol[0] ? (() => { const [x2, y2] = nokta(s, yol[0]), [x1, y1] = yol[4] < 0 ? [88, 146] : nokta(s, yol[4]), t = 1 - yol[2] / yol[3]; return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]; })() : b.b < 0 ? [88, 142] : nokta(s, b.b);
  // Kesitteki alanların kutusu: ön cephe solda, çatı üstte, salon ortada, bodrum altta
  const KUTU = [[196, 52, 34, 56], [232, 22, 106, 26], [232, 50, 106, 58], [232, 110, 106, 34]], orta = (a) => [KUTU[a][0] + KUTU[a][2] / 2, KUTU[a][1] + KUTU[a][3] - 8];
  const icerde = (l) => l.filter((x) => x[0] === ib), renk = (y) => (y === 0 ? 'none' : y > 60 ? '#CFC6D8' : y > 25 ? '#E4B45A' : '#FF9285');
  return (
    <View onLayout={(x) => setBoy({ w: x.nativeEvent.layout.width, h: x.nativeEvent.layout.height })} pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {k > 0.2 ? <Svg width={W * k} height={H * k} viewBox={`0 0 ${W} ${H}`}>
        <Rect width="178" height={H} rx="4" fill={r.ortuKoyu} /><Path d="M6 45H172M6 91H172M6 137H172" stroke={r.kenar} strokeOpacity=".25" strokeWidth="5" />
        {s.yer.map((_, i) => { const [x, y] = nokta(s, i), q = s.B[i], ev = q[0].reduce((t, z) => t + z, 0) / 400; return <G key={i} transform={`translate(${x} ${y})`}>
          <Rect x="-13" y="-14" width="26" height="27" rx="2" fill={q[2] ? HAR : q[1] ? EKIP : MAF} fillOpacity={0.45 + ev * 0.55} stroke={i === ib ? '#FFF3DA' : K} strokeWidth={i === ib ? 2.6 : 1.4} />
          <Path d={q[2] ? 'M-10 9-4 0 0 7 6-3 10 9Z' : IKON[i]} fill="none" stroke={q[2] ? '#fff' : '#FFF3DA'} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
          {q[3].some(Boolean) ? <Path d="M7-14Q14-20 10-26 18-20 15-12Z" fill="#FF7A3D" /> : null}</G>; })}
        {s.pt ? (() => { const [x, y] = nokta(s, s.pt[0]); return <Circle cx={x} cy={y} r="18" fill="none" stroke={r.safran} strokeWidth="2" strokeDasharray="4 3" strokeOpacity={Math.max(0.3, 1 - s.pt[2] / 40)} />; })() : null}
        {s.P.map((p, i) => { const [x, y] = nokta(s, p[0]); return <Path key={i} d={`M${x - 16} ${y}H${x + 16}M${x} ${y - 16}V${y + 16}`} stroke="#FF9285" strokeWidth="3" />; })}
        {s.D.map((p, i) => { const [x, y] = nokta(s, p[0]); return <Path key={i} d={`M${x - 8} ${y - 18}H${x + 8}M${x} ${y - 18}V${y - 13}`} stroke="#fff" strokeWidth="2.4" />; })}
        {s.ds.map((q, i) => { if (q[3] < 0) return null; const [x, y] = nokta(s, q[3]); return <Circle key={i} cx={x - 10 + i * 7} cy={y + 15} r="4.5" fill={e ? MAF : EKIP} stroke="#fff" strokeWidth="1.6" />; })}
        {s.es.map((q, i) => { if (q[3] < 0) return null; const [x, y] = nokta(s, q[3]); return <Circle key={i} cx={x + 12} cy={y + 13 - i * 8} r="4" fill={e ? EKIP : MAF} stroke={K} strokeWidth="1.4" />; })}
        <Circle cx={benY[0]} cy={benY[1]} r="6" fill={r.safran} stroke={K} strokeWidth="2" />
        <G>
          <Rect x="186" width="164" height={H} rx="4" fill={r.ortuKoyu} /><Path d="M190 108H232M338 108H346" stroke={r.kenar} strokeOpacity=".4" strokeWidth="3" />
          {KUTU.map(([x, y, w, h], a) => { const t = B[0][a], ates = B[3][a]; return <G key={a}><Rect x={x} y={y} width={w} height={h} fill={a === 0 || a === 1 ? 'none' : B[1] ? EKIP : MAF} fillOpacity={t === 0 ? 0.12 : 0.32} />
            {a === ia ? <Rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} fill="none" stroke={r.safran} strokeWidth="1.6" /> : null}{ates ? <Path d={`M${x + w - 22} ${y + h}q-4-12 6-20 0 8 6 10 4 6-2 10Z`} fill="#FF7A3D" stroke={K} strokeWidth="1" /> : null}{B[4] && B[4][a] ? <Circle cx={x + w - 8} cy={y + h - 5} r="3.4" fill="#FF9285" stroke={K} strokeWidth="1" /> : null}</G>; })}
          {[['M232 52V106', 0], ['M234 49H336', 1], ['M338 52V106', 2], ['M234 109H336', 3]].map(([p, a]) => <Path key={a} d={p} stroke={renk(B[0][a])} strokeWidth="5" strokeLinecap="round" />)}
          {icerde(s.T.map((t) => t)).map((t, i) => { const [x, y] = orta(t[1]); return <G key={i} transform={`translate(${x + (t[1] === 0 ? 8 : 34)} ${y})`}><Path d="M-7 8 0-1 7 8M-8-5H8M8-5H14" stroke={t[3] ? HAR : '#fff'} strokeWidth="3" strokeLinecap="round" /></G>; })}
          {icerde(s.D).map((t, i) => { const [x, y] = orta(Math.min(2, t[1])); return <Path key={i} d={`M${x - 26} ${y - 14}H${x - 10}M${x - 18} ${y - 14}V${y - 8}M${x - 22} ${y - 8}H${x - 14}`} stroke="#fff" strokeWidth="2.4" />; })}
          {s.ds.filter((q) => q[3] === ib && q[4] >= 0).map((q, i) => { const [x, y] = orta(q[4]); return <Kisi key={i} x={x + (q[4] === 0 ? 6 : 14 - i * 12)} y={y} renk={e ? MAF : EKIP} />; })}
          {s.es.filter((q) => q[3] === ib && q[4] >= 0 && !q[5]).map((q, i) => { const [x, y] = orta(q[4]); return <Kisi key={i} x={x - (q[4] === 0 ? 8 : 32 + i * 12)} y={y} renk={e ? EKIP : MAF} />; })}
          {b.b === ib && b.a >= 0 && b.can > 0 && !(yol && yol[4] !== yol[0]) ? <Kisi x={orta(b.a)[0] - (b.a === 0 ? 4 : 16)} y={orta(b.a)[1]} renk={r.safran} ic={b.siper} /> : null}
        </G>
      </Svg> : null}
    </View>
  );
}
