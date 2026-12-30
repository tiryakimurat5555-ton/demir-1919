// Küre Avcısı'nın çizimi: tahta, nişan çizgisi, fırlatıcı, süre çubuğu. Her rengin ayrı şekli vardır; yaratıklar kademesine göre renklenir, canı noktayla görünür. Ekran okuyucu görmez.
import React, { memo, useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { useTema } from '../arayuz/tema';
import { hareketAz } from '../arayuz/bilesen';
import { KOD, OZEL } from '../oyunlar/kureveri';
import { acTahta, elListe, kilitler, merkez, tara, YUK } from '../oyunlar/kuresim';

const K = '#1E0A1D', SEKIL = ['M0-.2.17.12H-.17Z', 'M-.15-.15H.15V.15H-.15Z', 'M-.05-.19H.05V-.05H.19V.05H.05V.19H-.05V.05H-.19V-.05H-.05Z', 'M0-.2.2 0 0 .2-.2 0Z', 'M0-.2.06-.06.2-.05.09.05.12.19 0 .11-.12.19-.09.05-.2-.05-.06-.06Z', 'M-.19-.06H.19V.06H-.19Z'];
const OZ = { bomba: 'M-.02-.3.12-.42M-.24.02a.24.24 0 1 0 .48 0 .24.24 0 1 0-.48 0', isin: 'M0-.36V.36M-.12-.2 0-.36.12-.2', boya: 'M0-.32.3.2H-.3Z', alev: 'M0-.34C.26-.08.26.3 0 .32-.26.3-.2.02-.06-.02-.1-.16-.06-.26 0-.34Z', cift: 'M-.3.3-.05-.05-.28-.2M.3.3.05-.05.28-.2' };
const GOVDE = ['#8E7F9C', '#B7B0C4', '#8FA3B8', '#C9896B', '#E4C35A'];
const Top = ({ x, y, h, kilit }) => h.y ? (() => { const t = h.y > 60 ? 0 : Math.ceil(h.y / 15), g = GOVDE[t]; return (
  <G transform={`translate(${x} ${y})`}>{h.y > 60 ? <Path d="M-.4.1-.28-.32.1-.42.4-.12.34.3-.1.42Z" fill={h.y === 61 ? '#77717F' : '#6E9A3A'} stroke={K} strokeWidth=".04" /> : <>
    {t > 2 ? <Path d="M-.36-.2-.44-.48-.14-.4ZM.36-.2.44-.48.14-.4Z" fill={g} stroke={K} strokeWidth=".035" /> : h.y % 2 ? <Path d="M-.2-.4-.28-.52M.2-.4.28-.52" stroke={K} strokeWidth=".05" strokeLinecap="round" /> : null}
    <Circle r=".44" fill={h.r >= 0 ? KOD[h.r] : g} stroke={K} strokeWidth=".05" /><Circle cx="-.15" cy="-.06" r=".11" fill="#fff" /><Circle cx=".15" cy="-.06" r=".11" fill="#fff" /><Circle cx="-.13" cy="-.04" r=".05" fill={K} /><Circle cx=".17" cy="-.04" r=".05" fill={K} />
    <Path d={h.kapali ? 'M-.44-.02H.44' : t > 2 ? 'M-.18.18-.09.12 0 .18.09.12.18.18' : 'M-.14.14Q0 .26.14.14'} stroke={K} strokeWidth=".05" fill="none" />{Array.from({ length: Math.min(3, h.c) }, (_, i) => <Circle key={i} cx={(i - (Math.min(3, h.c) - 1) / 2) * 0.15} cy=".33" r=".05" fill="#fff" stroke={K} strokeWidth=".02" />)}</>}</G>); })() : (
  <G transform={`translate(${x} ${y})`}><Circle r=".46" fill={h.g ? '#5B5563' : KOD[h.r]} stroke={K} strokeWidth=".05" />{h.g ? null : <Path d={SEKIL[h.r]} fill={K} fillOpacity=".75" transform="scale(1.15)" />}<Path d="M-.28-.18A.34.34 0 0 1-.1-.33" stroke="#fff" strokeOpacity=".8" strokeWidth=".06" strokeLinecap="round" fill="none" />
    {h.b ? <Circle r=".46" fill="#D9F3FF" fillOpacity=".55" stroke="#fff" strokeWidth=".05" /> : null}{h.i ? <Circle r=".36" fill="none" stroke="#fff" strokeWidth=".06" strokeDasharray=".12 .1" /> : null}{kilit ? <Path d="M-.32-.32.32.32M.32-.32-.32.32" stroke={K} strokeWidth=".09" /> : null}</G>);
const Tahta = memo(function Tahta({ T }) { const KL = kilitler(T); return T.s.flatMap((l, r) => l.map((h, c) => { if (!h) return null; const [x, y] = merkez(T, r, c); return <Top key={`${r}.${c}`} x={x} y={y} h={h} kilit={!h.y && KL.has(`${r},${c}`)} />; })); }, (p, q) => p.T === q.T);
const Kure = ({ x, y, k, s = 1 }) => typeof k === 'string' ? <G transform={`translate(${x} ${y}) scale(${s})`}><Circle r=".46" fill="#FFF3DA" stroke={K} strokeWidth=".05" /><Path d={OZ[k] || OZ[Object.keys(OZEL)[0]]} stroke={K} strokeWidth=".08" fill={k === 'alev' ? '#FF7A3D' : 'none'} strokeLinejoin="round" /></G> : <G transform={`translate(${x} ${y}) scale(${s})`}><Top x={0} y={0} h={{ r: k }} /></G>;
export default function Kureler({ T, s, a, i, atis }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), [uc, setUc] = useState(null), W = T.gen, H = T.derin * YUK + 2, L = elListe(T), n = tara(T, a, typeof L[i] === 'string' ? L[i] : undefined), x0 = W / 2, y0 = T.derin * YUK + 0.9;
  useEffect(() => { // atılan küre yolunu kısa sürede gider
    if (!atis || hareketAz()) return; const P = atis.p.yol, U = [0]; for (let j = 1; j < P.length; j++) U.push(U[j - 1] + Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1])); const bas = Date.now(), top = U[U.length - 1]; let kare = null;
    const f = () => { const u = ((Date.now() - bas) / 1000) * 26; if (u >= top) return setUc(null); const j = U.findIndex((q) => q > u), o = (u - U[j - 1]) / (U[j] - U[j - 1] || 1); setUc([P[j - 1][0] + (P[j][0] - P[j - 1][0]) * o, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * o, atis.p.kure]); kare = requestAnimationFrame(f); }; f(); return () => { if (kare) cancelAnimationFrame(kare); setUc(null); };
  }, [atis && atis.no]);
  const R = s.rak && acTahta({ ...s.rak, gen: W, derin: T.derin }), toplamW = R ? W * 1.32 : W, en = boy ? Math.min(boy.w - 8, ((boy.h - 4) * toplamW) / H) : 0;
  return (
    <View onLayout={(e) => setBoy({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })} pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {en > 40 ? <Svg width={en} height={(en * H) / toplamW} viewBox={`0 0 ${toplamW} ${H}`}>
        <Rect width={W} height={H} rx=".15" fill={r.ortuKoyu} /><Path d={`M0 ${T.derin * YUK + 0.25}H${W}`} stroke="#FF9285" strokeWidth=".07" strokeDasharray=".3 .2" />
        <Tahta T={T} />
        {s.dur ? null : <Path d={`M${n.yol.map((p) => p.map((q) => q.toFixed(2)).join(' ')).join('L')}`} stroke="#fff" strokeOpacity=".75" strokeWidth=".08" strokeDasharray=".18 .22" fill="none" />}{s.dur || uc ? null : <Circle cx={merkez(T, n.r, n.c)[0]} cy={merkez(T, n.r, n.c)[1]} r=".42" fill="none" stroke="#fff" strokeWidth=".07" strokeDasharray=".16 .12" />}
        <Path d={`M${x0 - 0.9} ${H}Q${x0} ${y0 - 0.9} ${x0 + 0.9} ${H}Z`} fill={r.ortu} stroke={r.safran} strokeWidth=".06" />{L.length ? <Kure x={x0} y={y0} k={L[i] ?? L[0]} /> : null}{L.filter((_, j) => j !== i).map((k, j) => <Kure key={j} x={x0 - 1.7 - j * 0.85} y={H - 0.55} k={k} s={0.75} />)}
        {s.sure ? <><Rect x={W - 2.6} y={H - 0.75} width="2.3" height=".4" rx=".1" fill={K} /><Rect x={W - 2.55} y={H - 0.7} width={2.2 * Math.max(0, Math.min(1, s.kalan / s.sure))} height=".3" rx=".08" fill={s.kalan < 3.1 ? '#FF9285' : r.safran} /></> : null}
        {uc ? <Kure x={uc[0]} y={uc[1]} k={uc[2]} /> : null}
        {R ? <G transform={`translate(${W * 1.03} 0) scale(.28)`}><Rect width={W} height={T.derin * YUK + 0.6} rx=".3" fill={r.ortuKoyu} /><Path d={`M0 ${T.derin * YUK + 0.25}H${W}`} stroke="#FF9285" strokeWidth=".15" /><Tahta T={R} /></G> : null}
      </Svg> : null}
    </View>
  );
}
