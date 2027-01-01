// Çizimler: kart, taş, zar, domino, satranç taşı, oyun ve kişi simgeleri. Hepsi kodla (SVG) çizilir.
import { cv, dilKarti } from '../dil';
import { buyukHarf } from '../cekirdek/dil';
import React, { useEffect, useRef } from 'react';
import { Animated, Platform, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { TUR_RENK, useTema, YAZI } from './tema';
import { AltiNokta, hareketAz, Yazi } from './bilesen';

// Dört kart türü (24x24)
const TUR_YOL = [
  'M12 2.2a4.6 4.6 0 0 0-3.9 7A4.6 4.6 0 1 0 10.8 15c-.2 2.6-1.3 4.6-3 6h8.4c-1.7-1.4-2.8-3.4-3-6a4.6 4.6 0 1 0 2.7-5.8A4.6 4.6 0 0 0 12 2.2Z',
  'M12 1.5 20 12l-8 10.5L4 12Z',
  'M12 21.5C5.5 16 2 12.4 2 8.2 2 5.200 4.300 3 7 3c2.100 0 3.900 1.100 5 3 1.100-1.900 2.900-3 5-3 2.700 0 5 2.200 5 5.200 0 4.200-3.500 7.800-10 13.300Z',
  'M12 1.800C15 6.500 21 9.600 21 14a4.600 4.600 0 0 1-7.700 3.300c.3 1.800 1.200 3.300 2.700 4.400H8c1.500-1.100 2.400-2.600 2.700-4.400A4.600 4.600 0 0 1 3 14C3 9.600 9 6.500 12 1.800Z',
];
export const TurSimge = ({ s, boy = 20 }) => { const { r } = useTema(); return <Svg width={boy} height={boy} viewBox="0 0 24 24"><Path d={TUR_YOL[s]} fill={s === 1 || s === 2 ? r.kirmizi : r.siyah} /></Svg>; };
const KISA = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'K', 'P'];

const kutu = (r, en, boy, ek) => ({ width: en, height: boy, borderRadius: en * 0.14, backgroundColor: r.fildisi, borderBottomWidth: Math.max(3, en * 0.06), borderBottomColor: r.fildisiKoyu, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', ...ek });
const T = ({ children, renk, boy, stil }) => <Yazi allowFontScaling={false} agirlik="agir" renk={renk} stil={[{ fontSize: boy, lineHeight: boy * 1.12 }, stil]}>{children}</Yazi>;

// Papaz, Kız, Vale: kendi çizimimiz, sade büstler
const RESIMLI = {
  13: (f) => <><Path d="M6 72c0-17 10-24 24-24s24 7 24 24Z" fill={f} /><Path d="M24 48h12v24H24Z" fill="#fff" /><Circle cx="30" cy="31" r="12" fill="#F0C8A0" /><Path d="M18 31c0 17 5 22 12 22s12-5 12-22c-3 6-7 7-12 7s-9-1-12-7Z" fill="#fff" stroke="#26101F" strokeWidth="1.500" /><Path d="M15 21V6l8 7 7-10 7 10 8-7v15Z" fill="#FFC145" stroke="#26101F" strokeWidth="2" strokeLinejoin="round" /><Circle cx="25.500" cy="29" r="1.700" fill="#26101F" /><Circle cx="34.500" cy="29" r="1.700" fill="#26101F" /></>,
  12: (f) => <><Path d="M14 56V30c0-12 7-18 16-18s16 6 16 18v26Z" fill="#6B3A1E" /><Path d="M6 72c0-17 10-22 24-22s24 5 24 22Z" fill={f} /><Path d="M22 50l8 10 8-10-8-3Z" fill="#fff" /><Circle cx="30" cy="33" r="11.500" fill="#F0C8A0" /><Path d="M17 20 15 9l8 5 7-10 7 10 8-5-2 11c-8-3-18-3-26 0Z" fill="#FFC145" stroke="#26101F" strokeWidth="2" strokeLinejoin="round" /><Circle cx="25.500" cy="32" r="1.700" fill="#26101F" /><Circle cx="34.500" cy="32" r="1.700" fill="#26101F" /><Path d="M26 38.500c2.500 2 5.500 2 8 0" stroke="#B3152C" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
  11: (f) => <><Path d="M6 72c0-17 10-23 24-23s24 6 24 23Z" fill={f} /><Path d="M20 50h20l-10 12Z" fill="#fff" /><Path d="M17 40V26h26v14c-2-6-4-8-6-9H23c-2 1-4 3-6 9Z" fill="#8A5A2B" /><Circle cx="30" cy="34" r="11.500" fill="#F0C8A0" /><Path d="M15 25c0-12 7-17 16-17 9 0 14 6 14 14 0 2-1 3-2 3Z" fill={f} stroke="#26101F" strokeWidth="2" strokeLinejoin="round" /><Path d="M41 14C45 5 51 3 55 4c0 6-5 11-13 13Z" fill="#FFC145" stroke="#26101F" strokeWidth="1.500" /><Circle cx="25.500" cy="33" r="1.700" fill="#26101F" /><Circle cx="34.500" cy="33" r="1.700" fill="#26101F" /><Path d="M27 40h6" stroke="#26101F" strokeWidth="2" strokeLinecap="round" /></>,
};
export function Kart({ g, en = 58 }) {
  const { r } = useTema();
  const boy = en * 1.42;
  if (g.ters) return <View style={kutu(r, en, boy, { backgroundColor: '#6B2E66', borderBottomColor: r.kenar, borderWidth: 3, borderColor: r.fildisi })}><AltiNokta boy={en * 0.12} renk={r.fildisi} /></View>;
  const renk = g.s === 1 || g.s === 2 ? r.kirmizi : r.siyah, resimli = g.d > 10;
  return (
    <View style={kutu(r, en, boy)}>
      <T renk={renk} boy={en * 0.5} stil={{ position: 'absolute', left: en * 0.1, top: en * 0.04, letterSpacing: g.d === 10 ? -2 : 0 }}>{dilKarti()[g.d] || KISA[g.d]}</T>
      {resimli ? <>
        <View style={{ position: 'absolute', left: en * 0.09, top: en * 0.62 }}><TurSimge s={g.s} boy={en * 0.36} /></View>
        <View style={{ position: 'absolute', right: en * 0.05, bottom: 0, overflow: 'hidden', borderBottomRightRadius: en * 0.1 }}><Svg width={en * 0.66} height={en * 0.8} viewBox="0 0 60 72">{RESIMLI[g.d](renk)}</Svg></View>
      </> : <View style={{ position: 'absolute', right: en * 0.1, bottom: en * 0.1 }}><TurSimge s={g.s} boy={en * (g.d === 1 ? 0.74 : 0.56)} /></View>}
    </View>
  );
}

const RK = ['#C2263C', '#E0A200', '#1E8A55', '#2B62C9'];
const RS = [<Path key="0" d="M12 2 22 21H2Z" />, <Circle key="1" cx="12" cy="12" r="10" />, <Rect key="2" x="3" y="3" width="18" height="18" />, <Path key="3" d="M12 1 23 12 12 23 1 12Z" />];
export function RenkKart({ g, en = 58 }) {
  const { r } = useTema();
  const joker = g.r === 4, z = joker ? r.murekkep : RK[g.r];
  const y = { pas: 'PAS', yon: 'YÖN', renk: joker ? 'RENK' : '' }[g.d] ?? String(g.d);
  return (
    <View style={kutu(r, en, en * 1.42, { padding: en * 0.07, justifyContent: 'flex-start' })}>
      <View style={{ alignSelf: 'stretch', flex: 1, borderRadius: en * 0.09, backgroundColor: z, alignItems: 'center', justifyContent: 'center' }}>
        {joker ? <Svg width={en * 0.56} height={en * 0.56} viewBox="0 0 52 52">{RS.map((s, i) => <G key={i} x={(i % 2) * 27} y={Math.floor(i / 2) * 27} fill={RK[i]} stroke={g.sec === i ? '#fff' : 'none'} strokeWidth={5}>{s}</G>)}</Svg>
          : <Svg width={en * 0.3} height={en * 0.3} viewBox="0 0 24 24"><G fill="#fff">{RS[g.r]}</G></Svg>}
        {y ? <T renk="#fff" boy={y.length > 2 ? en * 0.29 : en * 0.5}>{y}</T> : null}
      </View>
    </View>
  );
}

const OK_RENK = ['#A86F00', '#1F57B8', '#26101F', '#B3152C'];
export function OkeyTas({ g, en = 44 }) {
  const { r } = useTema();
  const sahte = g.r === 4;
  return (
    <View style={kutu(r, en, en * 1.36, { borderRadius: en * 0.13, borderWidth: g.ok ? 3 : 0, borderColor: r.ciniKoyu, borderBottomColor: g.ok ? r.ciniKoyu : r.fildisiKoyu })}>
      {sahte ? <AltiNokta boy={en * 0.15} renk={r.narKoyu} /> : <>
        <T renk={OK_RENK[g.r]} boy={en * 0.6} stil={{ letterSpacing: g.d > 9 ? -2 : 0 }}>{g.d}</T>
        <Svg width={en * 0.26} height={en * 0.26} viewBox="0 0 24 24"><G fill={OK_RENK[g.r]}>{[RS[1], RS[2], RS[3], RS[0]][g.r]}</G></Svg>
      </>}
    </View>
  );
}

const PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]], 0: [] };
const pipler = (d, x, y, k, renk, rr = k * 0.36) => PIP[d].map(([a, b], i) => <Circle key={`${x}${i}`} cx={x + a * k} cy={y + b * k} r={rr} fill={renk} />);
export function Zar({ d, en = 58, don }) {
  const { r } = useTema();
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => { if (!don || hareketAz()) return; v.setValue(0); Animated.spring(v, { toValue: 1, friction: 6, tension: 70, useNativeDriver: Platform.OS !== 'web' }).start(); }, [don]);
  return (
    <Animated.View style={{ transform: [{ rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['-160deg', '0deg'] }) }, { scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }}>
      <View style={kutu(r, en, en, { borderRadius: en * 0.2 })}><Svg width={en * 0.8} height={en * 0.8} viewBox="0 0 60 60">{pipler(d, 13, 13, 17, d === 1 ? r.kirmizi : r.murekkep, d === 1 ? 9 : 6.4)}</Svg></View>
    </Animated.View>
  );
}
export function Domino({ a, b, en = 40, yatay, rakam }) {
  const { r } = useTema();
  if (rakam) return (
    <View style={kutu(r, yatay ? en * 1.94 : en, yatay ? en : en * 1.94, { borderRadius: en * 0.16, flexDirection: yatay ? 'row' : 'column' })}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><T renk={DRENK[a]} boy={en * 0.6} stil={{ letterSpacing: a > 9 ? -1 : 0 }}>{a}</T></View>
      <View style={yatay ? { width: 2, height: '76%', backgroundColor: r.murekkep } : { height: 2, width: '76%', backgroundColor: r.murekkep }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><T renk={DRENK[b]} boy={en * 0.6} stil={{ letterSpacing: b > 9 ? -1 : 0 }}>{b}</T></View>
    </View>
  );
  return (
    <View style={[kutu(r, yatay ? en * 1.94 : en, yatay ? en : en * 1.94, { borderRadius: en * 0.16 })]}>
      <Svg width={yatay ? en * 1.86 : en * 0.9} height={yatay ? en * 0.86 : en * 1.8} viewBox={yatay ? '0 0 124 60' : '0 0 60 124'}>
        {yatay ? <>{pipler(a, 13, 13, 17, r.murekkep)}<Line x1="62" y1="6" x2="62" y2="54" stroke={r.murekkep} strokeWidth="2.500" />{pipler(b, 77, 13, 17, r.murekkep)}</>
          : <>{pipler(a, 13, 13, 17, r.murekkep)}<Line x1="6" y1="62" x2="54" y2="62" stroke={r.murekkep} strokeWidth="2.500" />{pipler(b, 13, 77, 17, r.murekkep)}</>}
      </Svg>
    </View>
  );
}
const DRENK = ['#26101F', '#1F57B8', '#1B7A4B', '#B3152C', '#8A5A00', '#6B2E9E', '#A33D00', '#0F6C74', '#26101F', '#1F57B8', '#1B7A4B', '#B3152C', '#8A5A00'];
// Altıncı Alır kartı: sayı ve altında ceza noktaları
export function SayiKart({ d, c, en = 58 }) {
  const { r } = useTema();
  const z = c > 4 ? r.kirmizi : c > 1 ? '#8A5A00' : r.murekkep;
  return <View style={kutu(r, en, en * 1.3)}><T renk={z} boy={en * (d > 99 ? 0.42 : 0.52)} stil={{ letterSpacing: -1 }}>{d}</T><View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: en * 0.74, gap: en * 0.05, marginTop: 2 }}>{Array.from({ length: c }, (_, i) => <View key={i} style={{ width: en * 0.11, height: en * 0.11, borderRadius: en, backgroundColor: z }} />)}</View></View>;
}
export function NumaraKart({ d, en = 58 }) {
  const { r } = useTema();
  return <View style={kutu(r, en, en, { borderRadius: en * 0.2, backgroundColor: '#6B2E66', borderBottomColor: r.ortuKoyu })}><T renk="#fff" boy={en * 0.46}>{d}</T></View>;
}
export function JokerKart({ en = 58 }) {
  const { r } = useTema();
  return <View style={kutu(r, en, en * 1.42)}><Svg width={en * 0.66} height={en * 0.6} viewBox="0 0 48 44"><Path d="M8 34 2 12l12 9L24 4l10 17 12-9-6 22Z" fill="#6B2E66" /><Rect x="8" y="36" width="32" height="6" rx="2" fill="#FFC145" /><Circle cx="3" cy="10" r="3" fill="#C2263C" /><Circle cx="24" cy="4" r="3.500" fill="#1E8A55" /><Circle cx="45" cy="10" r="3" fill="#1F57B8" /></Svg><T renk={r.murekkep} boy={en * 0.24}>Joker</T></View>;
}
export function Kutucuk({ d, k, en = 58 }) {
  const { r } = useTema();
  return <View style={kutu(r, en, en * 1.2, k ? { backgroundColor: r.zemin, borderBottomColor: r.kenar, borderWidth: 1, borderColor: r.kenar } : null)}><T renk={k ? r.kenar : r.murekkep} boy={en * 0.6} stil={{ textDecorationLine: k ? 'line-through' : 'none' }}>{d}</T></View>;
}
// Adı yazan özel kart: üstte renkli bant ve simge, altta ad
const OZ_RENK = ['#A86F00', '#2B62C9', '#1E8A55', '#C2263C', '#6B2E66', '#6A5A66'];
const OZ = {
  bina0: <Path d="M4 40V16l8 6 12-14 12 14 8-6v24Z" fill="#fff" />, bina1: <Path d="M8 42V22L24 6l16 16v20H28V30h-8v12Z" fill="#fff" />, bina2: <Path d="M6 20 10 8h28l4 12v4H6Zm4 8h28v14H10Z" fill="#fff" />, bina3: <Path d="M8 42V8h7v6h5V8h8v6h5V8h7v34Z" fill="#fff" />, bina4: <Path d="M24 3l6 14 15 1-11 10 3 15-13-8-13 8 3-15L3 18l15-1Z" fill="#fff" />,
  fici: <><Circle cx="21" cy="29" r="15" fill="#fff" /><Path d="M31 18l5-6c3-3 6-2 8 1" stroke="#fff" strokeWidth="4" fill="none" /></>, su: <><Path d="M16 30 38 6M32 30 10 6" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><Circle cx="12" cy="36" r="6" fill="none" stroke="#fff" strokeWidth="4" /><Circle cx="36" cy="36" r="6" fill="none" stroke="#fff" strokeWidth="4" /></>, dur: <Path d="M16 4h16l12 12v16L32 44H16L4 32V16Z" fill="#fff" />,
  tas: <Path d="M10 38 5 24 15 9l17-3 11 13-3 17-12 7Z" fill="#fff" />, kagit: <><Path d="M10 4h20l9 9v31H10Z" fill="#fff" /><Path d="M16 20h17M16 28h17M16 36h11" stroke="#2B62C9" strokeWidth="3" /></>,
  saldir: <Path d="M26 2 8 27h12l-4 19 22-27H25Z" fill="#fff" />, hedef: <><Circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="5" /><Circle cx="24" cy="24" r="6" fill="#fff" /></>, atla: <Path d="M6 8l16 16L6 40Zm20 0 16 16-16 16Z" fill="#fff" />, ters: <Path d="M14 6 4 17h8v18h6V17h8Zm20 36 10-11h-8V13h-6v18h-8Z" fill="#fff" />,
  rica: <Path d="M24 42C8 30 4 24 4 16 4 6 18 4 24 14 30 4 44 6 44 16c0 8-4 14-20 26Z" fill="#fff" />, karis: <Path d="M4 14h10l20 20h10M4 34h10l20-20h10" stroke="#fff" strokeWidth="6" fill="none" />, gor: <><Path d="M2 24c10-18 34-18 44 0-10 18-34 18-44 0Z" fill="#fff" /><Circle cx="24" cy="24" r="7" fill="#26101F" /></>, alttan: <Path d="M10 6h28v20H10Zm14 24v10M16 34l8 10 8-10" fill="#fff" stroke="#fff" strokeWidth="4" />,
};
Object.assign(OZ, {
  kuyu: <><Path d="M8 24h32v18H8Z" fill="#fff" /><Path d="M8 32h32M20 24v8M30 32v10M16 32v10" stroke="#A86F00" strokeWidth="2" /><Path d="M12 24V10M36 24V10M6 11 24 3l18 8" stroke="#fff" strokeWidth="4" fill="none" /></>,
  kertenkele: <><Path d="M40 8c-6-4-12 0-12 6v14c0 6-4 9-9 9-6 0-9-4-9-8" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" /><Path d="M28 16l-9-5M29 27l-10-4M30 16l9 4M30 28l9 4" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" /><Circle cx="38" cy="8" r="1.800" fill="#26101F" /></>,
  selam: <Path d="M14 44V30L7 22c-2-3 1-5 4-3l5 4-3-15c0-3 4-3 5 0l3 13 1-15c1-3 5-3 5 0v15l5-13c1-3 5-2 4 1l-3 14 6-9c2-2 5 0 4 2L36 34l-3 10Z" fill="#fff" />,
});
const kedi = (f) => <><Path d="M8 6l9 8h14l9-8v24c0 9-7 14-16 14S8 39 8 30Z" fill="#fff" /><Circle cx="18" cy="25" r="3" fill="#26101F" /><Circle cx="30" cy="25" r="3" fill="#26101F" />{f}</>;
Object.assign(OZ, { k5: kedi(<><Circle cx="16" cy="40" r="2.500" fill="#2B62C9" /><Circle cx="24" cy="42" r="2.500" fill="#2B62C9" /><Circle cx="32" cy="40" r="2.500" fill="#2B62C9" /></>), k1: kedi(<Path d="M20 14v7M24 14v9M28 14v7" stroke="#26101F" strokeWidth="2.500" />), k2: kedi(<Path d="M8 34h8M8 39h8M40 34h-8M40 39h-8" stroke="#26101F" strokeWidth="2" />), k3: kedi(<Path d="M20 33q4 5 8 0" stroke="#26101F" strokeWidth="3" fill="none" />), k4: kedi(<Rect x="13" y="20" width="22" height="9" fill="#26101F" opacity=".35" />) });
export function OzelKart({ g, en = 62 }) {
  const { r } = useTema();
  return (
    <View style={kutu(r, en, en * 1.42, { justifyContent: 'flex-start', padding: en * 0.06 })}>
      <View style={{ alignSelf: 'stretch', height: en * 0.76, borderRadius: en * 0.09, backgroundColor: OZ_RENK[g.renk], alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={en * 0.5} height={en * 0.5} viewBox="0 0 48 48">{OZ[g.s]}</Svg>
        {g.f !== undefined ? <View style={{ position: 'absolute', left: 2, top: 1, minWidth: en * 0.27, borderRadius: 5, backgroundColor: r.fildisi, alignItems: 'center' }}><T renk={r.murekkep} boy={en * 0.27}>{g.f}</T></View> : null}
      </View>
      <View style={{ flex: 1, justifyContent: 'center' }}><Yazi allowFontScaling={false} agirlik="agir" renk={r.murekkep} numberOfLines={2} stil={{ fontSize: Math.max(8.5, en * 0.17), lineHeight: Math.max(9.5, en * 0.19), textAlign: 'center' }}>{g.ad}</Yazi></View>
    </View>
  );
}
export function SayiPulu({ d, en = 52 }) { const { r } = useTema(); return <View style={kutu(r, en, en, { borderRadius: en })}><T renk={r.murekkep} boy={en * 0.46}>{d}</T></View>; }

const KM = { yol: '#1E8A55', engel: '#C2263C', care: '#2B62C9', koruma: '#8A5A00' };
const KM_CIZ = {
  ln: <><Circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="7" /><Path d="M4 40 44 8" stroke="#fff" strokeWidth="5" /></>,
  bz: <><Path d="M10 6h18v36H10Z M28 16l10 6v14" fill="none" stroke="#fff" strokeWidth="5" /><Path d="M14 14h10" stroke="#fff" strokeWidth="5" /></>,
  kz: <Path d="M24 3 30 17l15-3-9 11 9 12-15-3-6 12-6-12-15 3 9-12L3 14l15 3Z" fill="#fff" />,
  hs: <><Circle cx="24" cy="24" r="19" fill="none" stroke="#fff" strokeWidth="6" /><SvgText x="24" y="32" fontSize="21" fontWeight="800" fill="#fff" textAnchor="middle">50</SvgText></>,
  kr: <><Rect x="13" y="3" width="22" height="42" rx="6" fill="none" stroke="#fff" strokeWidth="4" /><Circle cx="24" cy="14" r="6" fill="#fff" /></>,
  yl: <><Circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="7" /><Circle cx="24" cy="24" r="5" fill="#fff" /></>,
  by: <><Path d="M10 6h18v36H10Z M28 16l10 6v14" fill="#fff" stroke="#fff" strokeWidth="5" /></>,
  tm: <Path d="M34 5a12 12 0 0 0-13 16L5 37l7 7 16-16A12 12 0 0 0 43 14l-8 6-6-6Z" fill="#fff" />,
  ss: <><Circle cx="24" cy="24" r="19" fill="none" stroke="#fff" strokeWidth="5" /><Path d="M11 37 37 11" stroke="#fff" strokeWidth="6" /></>,
  ys: <><Rect x="13" y="3" width="22" height="42" rx="6" fill="none" stroke="#fff" strokeWidth="4" /><Circle cx="24" cy="34" r="6" fill="#fff" /></>,
};
export function KmKart({ g, en = 58 }) {
  const { r } = useTema();
  const cz = KM_CIZ[g.c] || KM_CIZ[{ pl: 'yl', dp: 'by', us: 'tm', on: 'ys' }[g.c]];
  return (
    <View style={kutu(r, en, en * 1.42, { padding: en * 0.07 })}>
      <View style={{ alignSelf: 'stretch', flex: 1, borderRadius: en * 0.09, backgroundColor: KM[g.s], alignItems: 'center', justifyContent: 'center', borderWidth: g.s === 'koruma' ? 3 : 0, borderColor: '#FFC145' }}>
        {g.s === 'yol' ? <><T renk="#fff" boy={en * 0.4}>{g.c}</T><T renk="#fff" boy={en * 0.24}>mil</T></> : <Svg width={en * 0.6} height={en * 0.6} viewBox="0 0 48 48">{cz}</Svg>}
      </View>
    </View>
  );
}

// Satranç taşları (45x45), kendi çizimimiz: sade, iri siluetler
const SAT = {
  1: 'M22.500 9a6 6 0 0 1 4 10.500c3 1.500 4 4 1.500 5.500 1 5 3 8 6.500 11v3h-24v-3c3.500-3 5.500-6 6.500-11-2.500-1.500-1.500-4 1.500-5.500a6 6 0 0 1 4-10.500Z',
  2: 'M12 39c0-9 8-11 8-18-3 3-7 3-9 6l-4-3c1-7 7-13 13-15l1-4 4 4c9 3 13 13 11 30Z',
  3: 'M22.500 4a3 3 0 0 1 2 5c5 4 8 9 5.500 15l-3 3c1 3 2 5 5 7l3 2v3H10v-3l3-2c3-2 4-4 5-7l-3-3c-2.500-6 .5-11 5.500-15a3 3 0 0 1 2-5Zm-1.500 10v4h-3v3h3v4h3v-4h3v-3h-3v-4Z',
  4: 'M10 7h6v4h4V7h5v4h4V7h6v10l-4 3v12l4 3v4H10v-4l4-3V20l-4-3Z',
  5: 'M6 12l6 9 2-13 6 12 2.500-15L25 20l6-12 2 13 6-9-4 20 1 7H9l1-7Z',
  6: 'M20.500 3h4v4h4v4h-4v4c9-4 16 1 13 9-1 3-3 5-4 8l1 7h-24l1-7c-1-3-3-5-4-8-3-8 4-13 13-9v-4h-4V7h4Z',
};
export function SatrancTas({ v, boy }) {
  const { r } = useTema();
  const b = v > 0;
  return <Svg width={boy} height={boy} viewBox="0 0 45 45"><Path d={SAT[Math.abs(v)]} fill={b ? '#FFFFFF' : r.siyah} stroke={b ? r.siyah : '#FFFFFF'} strokeWidth={b ? 2.4 : 1.6} strokeLinejoin="round" fillRule="evenodd" /></Svg>;
}
export function DamaTas({ v, boy }) {
  const { r } = useTema();
  const b = v > 0;
  return <Svg width={boy} height={boy} viewBox="0 0 45 45"><Circle cx="22.500" cy="24" r="17" fill={b ? '#C9B79A' : '#000'} /><Circle cx="22.500" cy="21" r="17" fill={b ? '#FFFFFF' : r.siyah} stroke={b ? r.siyah : '#FFFFFF'} strokeWidth="2" />{Math.abs(v) === 2 ? <Path d="M11 28V15l6 5 5.500-9 5.500 9 6-5v13Z" fill={r.safran} stroke={r.siyah} strokeWidth="1.500" /> : <><Circle cx="22.500" cy="21" r="12" fill="none" stroke={b ? '#C9B79A' : '#7E6A78'} strokeWidth="2" /><Circle cx="22.500" cy="21" r="6" fill={b ? '#E9DCC3' : '#4A3644'} /></>}</Svg>;
}

export function Gorsel({ g, en, don }) {
  if (!g) return null;
  if (g.t === 'kart') return <Kart g={g} en={en} />;
  if (g.t === 'resim') return <KisiSimge n={g.n} boy={en} />;
  if (g.t === 'numara') return <NumaraKart d={g.d} en={en} />;
  if (g.t === 'joker') return <JokerKart en={en} />;
  if (g.t === 'renk') return <RenkKart g={g} en={en} />;
  if (g.t === 'okey') return <OkeyTas g={g} en={en && en * 0.76} />;
  if (g.t === 'zar') return <Zar d={g.d} en={en} don={don} />;
  if (g.t === 'domino') return <Domino a={g.a} b={g.b} yatay={g.yatay} rakam={g.rakam} en={en && en * 0.7} />;
  if (g.t === 'sayi') return <SayiKart d={g.d} c={g.c} en={en} />;
  if (g.t === 'kutu') return <Kutucuk d={g.d} k={g.k} en={en} />;
  if (g.t === 'ozel') return <OzelKart g={g} en={en} />;
  if (g.t === 'pul') return <SayiPulu d={g.d} en={en} />;
  if (g.t === 'km') return <KmKart g={g} en={en} />;
  return null;
}

// Oyun simgeleri: fildişi taş üzerinde 100x100 çizim
const M = '#26101F', K = '#B3152C';
const mini = (x, y, a, c, i) => <G key={i} transform={`translate(${x} ${y}) rotate(${a})`}><Rect x="-19" y="-27" width="38" height="54" rx="5" fill="#fff" stroke={M} strokeWidth="3.500" />{c}</G>;
const tur = (s, o = 1) => <G transform={`translate(${-12 * o} ${-12 * o}) scale(${o})`}><Path d={TUR_YOL[s]} fill={s === 1 || s === 2 ? K : M} /></G>;
const yz = (x, y, b, t, f = M) => <SvgText x={x} y={y} fontSize={b} fontWeight="800" fontFamily={YAZI.agir} textAnchor="middle" fill={f}>{t}</SvgText>;
const okT = (x, y, n, f, a = 0) => <G transform={`translate(${x} ${y}) rotate(${a})`}><Rect x="-14" y="-20" width="28" height="40" rx="5" fill="#fff" stroke={M} strokeWidth="3.500" />{yz(0, 6, 19, n, f)}<Circle cx="0" cy="13" r="3" fill={f} /></G>;
const zr = (x, y, d, a, b = 34) => <G transform={`translate(${x} ${y}) rotate(${a})`}><Rect x={-b / 2} y={-b / 2} width={b} height={b} rx={b * 0.2} fill="#fff" stroke={M} strokeWidth="3.500" />{pipler(d, -b * 0.27, -b * 0.27, b * 0.27, M, b * 0.095)}</G>;
const CIZ = {
  pisti: <>{mini(36, 50, -14, tur(0, 1.3))}{mini(63, 50, 10, <>{tur(2, 1.3)}</>)}</>,
  batak: <>{[-30, -10, 10, 30].map((a, i) => <G key={i} transform={`rotate(${a} 50 100)`}>{mini(50, 50, 0, tur(3 - i, 1.1), i)}</G>)}</>,
  renk: <>{RS.map((s, i) => <G key={i} transform={`translate(${i % 2 ? 53 : 17} ${i > 1 ? 53 : 17}) scale(1.250)`} fill={RK[i]} stroke={M} strokeWidth="2.500">{s}</G>)}</>,
  papaz: <>{mini(50, 50, 0, null)}<Path d="M36 58V42l8 7 6-13 6 13 8-7v16Z" fill={K} /><Path d="M80 22l8-8M84 34l11-2M70 14l2-10" stroke={M} strokeWidth="4" strokeLinecap="round" /></>,
  blof: <>{mini(34, 54, -16, <Rect x="-12" y="-20" width="24" height="40" fill="#6B2E66" />)}{mini(56, 54, 6, <Rect x="-12" y="-20" width="24" height="40" fill="#6B2E66" />)}<Path d="M66 6h26v22H80l-8 8v-8h-6Z" fill={K} />{yz(79, 24, 19, '!', '#fff')}</>,
  yirmibir: <>{mini(35, 50, -10, <G transform="translate(-6 0)">{yz(0, 9, 25, 'A')}</G>)}{mini(63, 50, 8, yz(0, 9, 25, '10', K))}</>,
  poker: <>{mini(34, 42, -12, tur(3, 1.1))}{mini(56, 42, 8, tur(1, 1.1))}<Circle cx="74" cy="72" r="19" fill={K} stroke={M} strokeWidth="3.500" /><Circle cx="74" cy="72" r="10" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="6 4" /></>,
  sonviraj: <><Path d="M14 92C14 60 78 66 78 40S40 22 40 6" fill="none" stroke={M} strokeWidth="24" strokeLinecap="round" /><Path d="M14 92C14 60 78 66 78 40S40 22 40 6" fill="none" stroke="#FFC145" strokeWidth="3" strokeDasharray="8 7" /><Path d="M34 66v-9l9-2 8-10h18l9 10 8 2v9Z" fill="#C2263C" stroke="#FFF3DA" strokeWidth="3" /><Circle cx="47" cy="67" r="6" fill="#000" stroke="#FFF3DA" strokeWidth="3" /><Circle cx="74" cy="67" r="6" fill="#000" stroke="#FFF3DA" strokeWidth="3" /></>,
  kaos: <><Path d="M18 14 74 74M82 14 26 74" stroke={M} strokeWidth="15" strokeLinecap="round" /><Path d="M18 14 74 74M82 14 26 74" stroke="#FFF3DA" strokeWidth="8" strokeLinecap="round" /><Path d="M62 82 82 62M38 82 18 62" stroke="#C2263C" strokeWidth="8" strokeLinecap="round" /><Path d="M76 76 88 88M24 76 12 88" stroke={M} strokeWidth="9" strokeLinecap="round" /><Path d="M50 20l5 13 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z" fill="#FFC145" stroke={M} strokeWidth="3" /></>,
  kulehatti: <><Path d="M6 92 14 60H40L34 92ZM94 92 86 60H60L66 92Z" fill="#7E9A5C" stroke={M} strokeWidth="3.5" strokeLinejoin="round" /><Path d="M22 60V40H78V60" fill="none" stroke="#C08A4A" strokeWidth="7" /><Path d="M12 62V24H18V30H25V24H32V30H38V24H44V62Z" fill="#3FA796" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M56 62V24H62V30H68V24H75V30H82V24H88V62Z" fill="#C8443A" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M23 62V50Q23 44 28 44 33 44 33 50V62ZM67 62V50Q67 44 72 44 77 44 77 50V62Z" fill={M} /><Path d="M28 24V8L40 12 28 17M72 24V8L60 12 72 17" fill="#FFC145" stroke={M} strokeWidth="3" strokeLinejoin="round" /></>,
  makinist: <><Path d="M16 94 40 40H60L84 94" fill="none" stroke="#C9A56B" strokeWidth="5" /><Path d="M12 86H88M20 72H80" stroke="#7A4B35" strokeWidth="6" /><Path d="M28 72V32Q28 12 50 12 72 12 72 32V72Z" fill="#C8443A" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M36 38V30Q36 22 50 22 64 22 64 30V38Z" fill="#9FD0EA" stroke={M} strokeWidth="3" /><Circle cx="50" cy="54" r="8" fill="#FFF3C4" stroke={M} strokeWidth="3.500" /><Path d="M24 72H76L68 84H32Z" fill="#8D95A8" stroke={M} strokeWidth="4" strokeLinejoin="round" /></>,
  davetli: <><Path d="M10 92V48L32 30 50 44 68 30 90 48V92Z" fill="#4A3A63" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M38 92V22L50 6 62 22V92Z" fill="#6B5488" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Circle cx="50" cy="32" r="7" fill="#FFF3C4" stroke={M} strokeWidth="3" /><Path d="M50 28V32H53" stroke={M} strokeWidth="2" fill="none" /><Path d="M43 92V74Q43 66 50 66 57 66 57 74V92Z" fill="#241A26" stroke={M} strokeWidth="3" /><Path d="M19 58H29V70H19ZM71 58H81V70H71Z" fill="#FFC145" stroke={M} strokeWidth="3" /><Path d="M84 6 76 20H84L74 34" stroke="#FFC145" strokeWidth="4" fill="none" strokeLinejoin="round" /></>,
  patron: <><Path d="M8 92V46H30V92ZM70 92V38H94V92Z" fill="#8D95A8" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M30 92V22H70V92Z" fill="#C8443A" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M38 34H46V43H38ZM54 34H62V43H54ZM14 56H23V64H14ZM78 50H87V58H78Z" fill="#FFC145" stroke={M} strokeWidth="2.500" /><Path d="M42 92V76H58V92Z" fill={M} /><Circle cx="50" cy="59" r="13" fill="none" stroke="#FFF3DA" strokeWidth="4" /><Path d="M50 40V52M50 66V78M31 59H43M57 59H69" stroke="#FFF3DA" strokeWidth="4" strokeLinecap="round" /></>,
  halka: <><Circle cx="50" cy="50" r="44" fill="#8D95A8" stroke={M} strokeWidth="4" /><Path d="M50 6V24M88 28 73 37M88 72 73 63M50 94V76M12 72 27 63M12 28 27 37" stroke={M} strokeWidth="3.500" /><Circle cx="50" cy="50" r="29" fill="#C2A15F" stroke={M} strokeWidth="4" /><Path d="M30 30 38 38M70 30 62 38M30 70 38 62M70 70 62 62" stroke={M} strokeWidth="3.500" /><Circle cx="50" cy="50" r="17" fill="#5B1F3B" stroke={M} strokeWidth="3.500" /><Path d="M41 57 39 43 46 48 50 40 54 48 61 43 59 57Z" fill="#FFC145" stroke={M} strokeWidth="2" strokeLinejoin="round" /></>,
  kiyamet: <><Path d="M50 4L62 14L88 10L80 34L68 46H32L20 34L12 10L38 14Z" fill="#C8443A" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M36 24L46 29L38 33ZM64 24L54 29L62 33Z" fill="#FFC145" /><Path d="M40 40H60" stroke={M} strokeWidth="4" /><Path d="M28 94L62 58" stroke={M} strokeWidth="10" strokeLinecap="round" /><Path d="M28 94L62 58" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><Path d="M52 58H82V74Q80 90 67 96Q54 90 52 74Z" fill="#2F6FD0" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M67 62V90" stroke="#fff" strokeWidth="4" /></>,
  hirsiz: <><Path d="M30 96L42 4M70 96L58 4" stroke={M} strokeWidth="3" strokeDasharray="10 8" /><Path d="M35 8Q44 2 53 8L56 24V40Q44 46 32 40V24Z" fill="#FFC145" stroke={M} strokeWidth="3.500" /><Path d="M36 20Q44 16 52 20L53 28H35Z" fill={M} /><Path d="M44 58Q58 50 72 58L77 78V94H39V78Z" fill="#fff" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M45 72Q58 66 71 72L73 82H43Z" fill={M} /><Rect x="45" y="54" width="13" height="8" rx="2" fill={K} stroke={M} strokeWidth="2.500" /><Rect x="58" y="54" width="13" height="8" rx="2" fill="#2F6FD0" stroke={M} strokeWidth="2.500" /></>,
  sizma: <><Rect x="22" y="14" width="66" height="56" rx="3" fill="#8D95A8" stroke={M} strokeWidth="4" /><Path d="M44 14V70M66 14V70M22 32H88M22 51H88" stroke={M} strokeWidth="3" /><Path d="M55 22l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" transform="translate(0 -8)" fill="#F2B632" stroke={M} strokeWidth="2" strokeLinejoin="round" /><Path d="M44 70V53H66V70Z" fill="#3A2A20" stroke={M} strokeWidth="3" /><Path d="M6 88H40Q55 88 55 72" fill="none" stroke="#C2263C" strokeWidth="6" strokeLinecap="round" strokeDasharray="9 8" /><Path d="M47 74 55 60 63 74Z" fill="#C2263C" stroke={M} strokeWidth="2" strokeLinejoin="round" /></>,
  kure: <><Circle cx="26" cy="26" r="17" fill="#E5484D" stroke={M} strokeWidth="4" /><Circle cx="60" cy="26" r="17" fill="#3E8EF0" stroke={M} strokeWidth="4" /><Circle cx="43" cy="54" r="17" fill="#FFC928" stroke={M} strokeWidth="4" /><Path d="M36 50a4 4 0 1 0 .1 0M50 50a4 4 0 1 0 .1 0" fill={M} /><Path d="M80 92V50" stroke={M} strokeWidth="5" strokeDasharray="7 6" /><Path d="M70 52 80 38 90 52Z" fill={M} /><Path d="M66 94Q80 70 94 94Z" fill="#3FB565" stroke={M} strokeWidth="4" /></>,
  duduk: <><Rect x="6" y="58" width="88" height="34" rx="4" fill="#3E9A57" stroke={M} strokeWidth="4" /><Path d="M50 58V92M6 68H18V84H6M94 68H82V84H94" stroke="#F3FFF0" strokeWidth="3" fill="none" /><Circle cx="38" cy="34" r="20" fill="#FFC145" stroke={M} strokeWidth="4" /><Path d="M40 14H86V28H57Z" fill="#FFC145" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Circle cx="38" cy="34" r="8" fill={M} /><Path d="M20 24 10 16" stroke="#C2263C" strokeWidth="5" strokeLinecap="round" /><Circle cx="50" cy="76" r="8" fill="#fff" stroke={M} strokeWidth="3" /><Path d="M50 72l3.500 2.600-1.300 4h-4.400l-1.300-4Z" fill={M} /></>,
  kiyi: <><Ellipse cx="50" cy="66" rx="42" ry="20" fill="#E9D8A6" stroke={M} strokeWidth="4" /><Ellipse cx="50" cy="62" rx="33" ry="13" fill="#4E9A57" /><Path d="M28 62V44H56V62Z" fill="#FFF3DA" stroke={M} strokeWidth="3.500" /><Path d="M22 46 42 26 62 46Z" fill="#C2263C" stroke={M} strokeWidth="3.500" strokeLinejoin="round" /><Path d="M38 62V52h8V62Z" fill={M} /><Path d="M72 64V14" stroke={M} strokeWidth="4.500" strokeLinecap="round" /><Path d="M74 15 94 23 74 33Z" fill="#FFC145" stroke={M} strokeWidth="3" strokeLinejoin="round" /><Path d="M6 88q8-6 15 0t15 0 15 0 15 0 15 0 13 0" stroke="#3FA7E0" strokeWidth="5" fill="none" strokeLinecap="round" /></>,
  bogaz: <><Path d="M6 22Q50 4 94 24M6 88Q50 70 94 90" fill="none" stroke="#B99A5B" strokeWidth="11" strokeLinecap="round" /><Path d="M8 48H76L94 58 82 72H20Z" fill="#8D95A8" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M16 56H76" stroke="#FFF3DA" strokeWidth="3" strokeDasharray="8 5" /><Path d="M46 48V36h14v12Z" fill={M} /><Path d="M22 40l14-8-4-6 6-1 5 6 11-1-9 7-5 9-4-1 1-7Z" fill="#C2263C" stroke={M} strokeWidth="2" strokeLinejoin="round" /></>,
  demirtaht: <><Path d="M12 88V40h14v9h9v-9h12v9h9v-9h12v9h9v-9h11v48Z" fill="#8D95A8" stroke={M} strokeWidth="4" strokeLinejoin="round" /><Path d="M40 88V72a10 10 0 0 1 20 0v16Z" fill={M} /><Path d="M50 38V8" stroke={M} strokeWidth="4" /><Path d="M52 8 78 16 52 25Z" fill="#C2263C" stroke={M} strokeWidth="2.500" /><Path d="M20 60h10M70 60h10M26 72h8M68 74h9" stroke={M} strokeWidth="3.500" /></>,
  olayufku: <><Circle cx="50" cy="50" r="44" fill="#0B1020" /><Path d="M4 58Q50 8 96 42Q50 92 4 58Z" fill="none" stroke="#FFC145" strokeWidth="6" /><Path d="M14 56Q50 22 86 44" fill="none" stroke="#C084FC" strokeWidth="4" /><Circle cx="50" cy="50" r="19" fill="#000" stroke="#C084FC" strokeWidth="5" /><Path d="M80 10 90 34 80 29 70 34Z" fill="#FFF3DA" stroke="#C2263C" strokeWidth="3" /></>,
  binkm: <><Path d="M38 12h24l22 76H16Z" fill={M} /><Path d="M50 18v12M50 40v14M50 64v18" stroke="#FFC145" strokeWidth="6" /><Rect x="6" y="16" width="26" height="17" rx="3" fill="#1E8A55" /></>,
  okey: <>{okT(27, 50, '4', '#1F57B8', -8)}{okT(50, 47, '5', '#1F57B8')}{okT(73, 50, '6', '#1F57B8', 8)}</>,
  okey101: <><G transform="translate(0 -14)">{okT(24, 48, '9', K)}{okT(50, 48, '9', M)}{okT(76, 48, '9', '#A86F00')}</G>{yz(50, 88, 31, '101')}</>,
  domino: <G transform="rotate(20 50 50)"><Rect x="31" y="11" width="38" height="78" rx="6" fill="#fff" stroke={M} strokeWidth="4" /><Line x1="34" y1="50" x2="66" y2="50" stroke={M} strokeWidth="3.500" />{pipler(5, 40, 20, 10, M, 3.6)}{pipler(3, 40, 60, 10, M, 3.6)}</G>,
  tombala: <><Path d="M22 40c0-8 10-12 28-12s28 4 28 12l8 40c1 8-10 12-36 12S13 88 14 80Z" fill="#6B2E66" /><Path d="M28 34q22 10 44 0" stroke="#FFC145" strokeWidth="5" fill="none" /><Circle cx="50" cy="20" r="16" fill="#fff" stroke={M} strokeWidth="3.500" />{yz(50, 27, 19, '90')}</>,
  tavla: <><Rect x="8" y="12" width="84" height="76" rx="5" fill="none" stroke={M} strokeWidth="5" />{[14, 32, 54, 72].map((x, i) => <G key={x}><Path d={`M${x} 15h14l-7 30Z`} fill={i % 2 ? K : M} /><Path d={`M${x} 85h14l-7-30Z`} fill={i % 2 ? M : K} /></G>)}<Line x1="50" y1="12" x2="50" y2="88" stroke={M} strokeWidth="4" /><Circle cx="39" cy="24" r="8" fill="#fff" stroke={M} strokeWidth="3" /><Circle cx="61" cy="76" r="8" fill="#FFC145" stroke={M} strokeWidth="3" /></>,
  beszar: <>{zr(27, 28, 5, -8, 32)}{zr(70, 26, 5, 10, 32)}{zr(49, 52, 5, 0, 32)}{zr(24, 77, 5, 9, 32)}{zr(74, 76, 5, -10, 32)}</>,
  acgozlu: <>{zr(34, 36, 1, -12, 44)}{zr(66, 66, 5, 10, 44)}</>,
  yalanci: <><Path d="M26 14h48l10 56H16Z" fill="#6B2E66" stroke={M} strokeWidth="4" /><Path d="M24 26h52" stroke="#FFC145" strokeWidth="5" />{zr(36, 82, 3, 6, 25)}{zr(66, 82, 6, -8, 25)}</>,
  kizma: <>{[[24, 34, RK[0]], [76, 34, RK[3]], [24, 84, RK[1]], [76, 84, RK[2]]].map(([x, y, f]) => <G key={f} transform={`translate(${x} ${y})`}><Path d="M-13 12h26L5-6h-10Z" fill={f} stroke={M} strokeWidth="3" /><Circle cx="0" cy="-12" r="9" fill={f} stroke={M} strokeWidth="3" /></G>)}<Path d="M50 14v72M14 52h72" stroke={M} strokeWidth="4" strokeDasharray="3 7" strokeLinecap="round" /></>,
  emlak: <><Path d="M10 46 34 24l24 22v42H10Z" fill="#FFC145" stroke={M} strokeWidth="4" /><Rect x="27" y="62" width="14" height="26" fill={M} /><Rect x="58" y="14" width="32" height="74" fill={K} stroke={M} strokeWidth="4" />{[24, 40, 56, 72].map((y) => <Path key={y} d={`M66 ${y}h6M77 ${y}h6`} stroke="#fff" strokeWidth="6" />)}</>,
  amiral: <><Path d="M8 58h84L80 80H22Z" fill={M} /><Path d="M28 58V42h34v16M42 42V24M54 34h22" stroke={M} strokeWidth="7" fill="none" /><Path d="M6 90q11-9 22 0t22 0 22 0 22 0" stroke="#2B62C9" strokeWidth="5" fill="none" /></>,
  satranc: <G transform="translate(4 4) scale(2.050)"><Path d={SAT[2]} fill={M} /><Circle cx="21" cy="16" r="1.600" fill="#fff" /></G>,
  dama: <><Ellipse cx="50" cy="72" rx="32" ry="15" fill={M} /><Ellipse cx="50" cy="62" rx="32" ry="15" fill="#fff" stroke={M} strokeWidth="3.500" /><Ellipse cx="50" cy="48" rx="32" ry="15" fill={M} /><Ellipse cx="50" cy="38" rx="32" ry="15" fill="#fff" stroke={M} strokeWidth="3.500" /><Path d="M36 42V26l7 6 7-11 7 11 7-6v16Z" fill="#FFC145" stroke={M} strokeWidth="2.500" /></>,
  dorttas: <><Rect x="8" y="8" width="84" height="84" rx="8" fill="#2B62C9" />{[0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => <Circle key={`${x}${y}`} cx={20 + x * 20} cy={20 + y * 20} r="8" fill={x === 3 - y ? '#FFC145' : (x + y) % 3 === 1 && y > 1 ? '#C2263C' : '#FFF3DA'} />))}</>,
  king: <>{mini(50, 50, 0, null)}<Path d="M33 62V38l9 9 8-16 8 16 9-9v24Z" fill="#FFC145" stroke={M} strokeWidth="4" strokeLinejoin="round" /></>,
  maca: <G transform="translate(50 50) scale(3.300) translate(-12 -12)"><Path d={TUR_YOL[3]} fill={M} /></G>,
  kupa: <><G transform="translate(42 54) scale(2.900) translate(-12 -12)"><Path d={TUR_YOL[2]} fill={K} /></G><Path d="M78 20h16M74 36h20M80 52h14" stroke={M} strokeWidth="5" strokeLinecap="round" /></>,
  remi: <>{mini(27, 52, -10, yz(0, 9, 24, '7', K))}{mini(50, 48, 0, yz(0, 9, 24, '8', K))}{mini(73, 52, 10, yz(0, 9, 24, '9', K))}</>,
  doksandokuz: <><Circle cx="50" cy="50" r="42" fill="#6B2E66" stroke={M} strokeWidth="4" />{yz(50, 66, 46, '99', '#fff')}</>,
  scopa: <><Path d="M66 6 44 50" stroke="#8B5A2B" strokeWidth="7" strokeLinecap="round" /><Path d="M34 44l22 11-8 36q-22 4-36-10Z" fill="#FFC145" stroke={M} strokeWidth="4" strokeLinejoin="round" />{mini(78, 70, 14, tur(1, 1.1))}</>,
  golf: <>{[0, 1].map((y) => [0, 1, 2].map((x) => <Rect key={`${x}${y}`} x={10 + x * 28} y={12 + y * 40} width="24" height="35" rx="4" fill={(x + y) % 2 ? '#6B2E66' : '#fff'} stroke={M} strokeWidth="3.500" />))}{yz(22, 38, 22, 'P', K)}{yz(78, 38, 22, '3')}{yz(50, 78, 22, 'P')}</>,
  altinci: <>{[0, 1, 2, 3].map((y) => <G key={y}>{Array.from({ length: [5, 3, 4, 2][y] }, (_, x) => <Rect key={x} x={6 + x * 17} y={10 + y * 21} width="14" height="17" rx="3" fill="#fff" stroke={M} strokeWidth="3" />)}</G>)}<Path d="M92 12v14M85 19h14" stroke={K} strokeWidth="5" /></>,
  barut: <><Circle cx="42" cy="60" r="31" fill={M} /><Path d="M27 50c2-7 7-11 13-12" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" /><Path d="M62 36l7-9c4-4 8-4 11-3" stroke="#8B5A2B" strokeWidth="6" fill="none" /><Path d="M84 6l3 8 8-2-5 7 6 6-8 0-2 9-5-7-8 3 4-8-6-6 9 0Z" fill="#FFC145" stroke={M} strokeWidth="2" /></>,
  sehir: <><Path d="M8 88V44h9v8h8v-8h9v44Z" fill="#6B2E66" stroke={M} strokeWidth="3.500" /><Path d="M36 88V32l14-20 14 20v56Z" fill="#FFC145" stroke={M} strokeWidth="3.500" /><Path d="M66 88V52h26v36Z" fill="#1E8A55" stroke={M} strokeWidth="3.500" /><Rect x="45" y="66" width="10" height="22" fill={M} /></>,
  tren: <><Path d="M10 34h42v34H10Z M52 22h34v46H52Z" fill={K} stroke={M} strokeWidth="4" /><Rect x="60" y="30" width="18" height="14" fill="#fff" stroke={M} strokeWidth="3" /><Path d="M18 34V18h12v16" fill={M} />{[22, 42, 66, 80].map((x) => <Circle key={x} cx={x} cy="74" r="10" fill="#fff" stroke={M} strokeWidth="4" />)}</>,
  kutu: <>{[1, 2, 3].map((n, i) => <G key={n}><Rect x={8 + i * 29} y={i === 1 ? 34 : 12} width="26" height="38" rx="4" fill={i === 1 ? '#6B2E66' : '#fff'} stroke={M} strokeWidth="3.500" />{yz(21 + i * 29, i === 1 ? 62 : 40, 26, n, i === 1 ? '#fff' : M)}</G>)}<Rect x="4" y="76" width="92" height="9" rx="4" fill="#8B5A2B" /></>,
  reversi: <><Rect x="8" y="8" width="84" height="84" rx="4" fill="#1E8A55" stroke={M} strokeWidth="4" /><Path d="M50 8v84M8 50h84" stroke={M} strokeWidth="3" />{[[29, 29, M], [71, 29, '#fff'], [29, 71, '#fff'], [71, 71, M]].map(([x, y, f]) => <Circle key={`${x}${y}`} cx={x} cy={y} r="15" fill={f} stroke={M} strokeWidth="3" />)}</>,
  mangala: <><Rect x="6" y="28" width="88" height="46" rx="12" fill="#8B5A2B" stroke={M} strokeWidth="4" />{[0, 1, 2].map((x) => [0, 1].map((y) => <Circle key={`${x}${y}`} cx={30 + x * 20} cy={41 + y * 20} r="8" fill="#5A3516" />))}{[[28, 39], [33, 43], [50, 61], [68, 40], [73, 42], [70, 60]].map(([x, y]) => <Circle key={x + y} cx={x} cy={y} r="3.500" fill="#FFC145" />)}</>,
  hafiza: <>{[0, 1].map((y) => [0, 1].map((x) => <Rect key={`${x}${y}`} x={14 + x * 38} y={10 + y * 42} width="33" height="37" rx="5" fill={x === y ? '#FFC145' : '#6B2E66'} stroke={M} strokeWidth="4" />))}<Circle cx="30.500" cy="28.500" r="8" fill={K} /><Circle cx="68.500" cy="70.500" r="8" fill={K} /></>,
  tkm: <><Circle cx="26" cy="30" r="18" fill="#6A5A66" stroke={M} strokeWidth="4" /><Path d="M58 10h28v36H58Z" fill="#fff" stroke={M} strokeWidth="4" /><Path d="M64 22h16M64 32h16" stroke="#2B62C9" strokeWidth="4" /><Path d="M38 88 62 52M62 88 38 52" stroke={K} strokeWidth="6" strokeLinecap="round" /></>,
  kelime: <>{['K', '', 'L'].map((h, i) => <G key={i}><Rect x={8 + i * 29} y="24" width="26" height="34" rx="4" fill="#fff" stroke={M} strokeWidth="3.500" />{h ? yz(21 + i * 29, 50, 24, h) : null}</G>)}<Path d="M20 78h60" stroke={K} strokeWidth="6" strokeLinecap="round" strokeDasharray="14 10" /></>,
  bilgi: <><Circle cx="50" cy="50" r="40" fill="none" stroke={M} strokeWidth="7" />{yz(50, 72, 62, '?', K)}</>,
};
const BUYUT = { pisti: 1.28, papaz: 1.12, yirmibir: 1.28, renk: 1.2, batak: 0.84, blof: 1.12, okey: 1.15 };
export function OyunSimge({ o, boy = 76 }) {
  const { r } = useTema();
  const ad = cv(o.ad), harf = ad[0] === '1' ? 'O' : buyukHarf(ad[0]);
  return (
    <View style={{ width: boy, height: boy * 1.2, borderRadius: boy * 0.13, backgroundColor: r.fildisi, borderBottomWidth: boy * 0.08, borderBottomColor: TUR_RENK[o.tur], alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={boy * 0.8} height={boy * 0.8} viewBox="0 0 100 100" style={{ marginBottom: boy * 0.08 }}><G transform={BUYUT[o.id] ? `translate(50 50) scale(${BUYUT[o.id]}) translate(-50 -50)` : undefined}>{CIZ[o.id]}</G></Svg>
      <View style={{ position: 'absolute', right: boy * 0.05, bottom: boy * 0.03 }}><AltiNokta harf={harf} boy={boy * 0.055} /></View>
    </View>
  );
}

// Kişi simgeleri
export const KISI_AD = ['Çay', 'Lale', 'Kedi', 'Balık', 'Nota', 'Ay', 'Anahtar', 'Kuş', 'Nar', 'Yelkenli', 'Dağ', 'Yıldız'];
const KISI = [
  <><Path d="M34 22h32c0 14-8 16-8 26s8 12 8 24a16 12 0 0 1-32 0c0-12 8-14 8-24s-8-12-8-26Z" fill={K} /><Ellipse cx="50" cy="88" rx="30" ry="6" fill={M} /></>,
  <><Path d="M30 20c4 8 8 8 10 2 3-6 7-10 10-12 3 2 7 6 10 12 2 6 6 6 10-2 6 22-2 38-20 38S24 42 30 20Z" fill={K} /><Path d="M50 58v34M50 88c-14 0-20-8-22-20 12 2 20 8 22 20M50 88c14 0 20-8 22-20-12 2-20 8-22 20" stroke="#1E8A55" strokeWidth="5" fill="#1E8A55" /></>,
  <><Path d="M20 14l18 14h24l18-14v44c0 18-13 30-30 30S20 76 20 58Z" fill={M} /><Circle cx="38" cy="50" r="5" fill="#FFC145" /><Circle cx="62" cy="50" r="5" fill="#FFC145" /><Path d="M44 64h12l-6 7Z" fill="#FF9285" /></>,
  <><Path d="M12 50c12-22 44-26 60-4l18-16v40L72 54c-16 22-48 18-60-4Z" fill="#2B62C9" /><Circle cx="30" cy="46" r="5" fill="#fff" /></>,
  <><Path d="M38 74V22l42-10v50" stroke={M} strokeWidth="8" fill="none" /><Ellipse cx="27" cy="76" rx="14" ry="11" fill={M} /><Ellipse cx="69" cy="64" rx="14" ry="11" fill={M} /></>,
  <Path key="a" d="M62 12a40 40 0 1 0 24 60A34 34 0 0 1 62 12Z" fill="#A86F00" />,
  <><Circle cx="32" cy="34" r="19" fill="none" stroke="#A86F00" strokeWidth="10" /><Path d="M46 48l38 38M72 74l10-10M62 64l8-8" stroke="#A86F00" strokeWidth="10" /></>,
  <><Path d="M12 60c22 4 26-32 50-32l10-10 2 12 16 4-16 6c0 28-24 40-46 34Z" fill="#1E8A55" /><Circle cx="70" cy="32" r="3.500" fill="#fff" /><Path d="M44 74v16M56 72v18" stroke={M} strokeWidth="5" /></>,
  <><Path d="M36 8l8 8 6-10 6 10 8-8-3 18H39Z" fill={K} /><Circle cx="50" cy="58" r="33" fill={K} /><Path d="M34 48c10-10 24-8 32 0-2 14-8 24-16 28-8-4-14-14-16-28Z" fill="#FFF3DA" />{[[42, 50], [52, 48], [60, 54], [47, 60], [55, 64], [50, 71]].map(([x, y]) => <Circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={K} />)}</>,
  <><Path d="M46 10v54H16Z" fill={K} /><Path d="M54 22v42h30Z" fill="#FFC145" stroke={M} strokeWidth="2" /><Path d="M10 70h80L78 88H22Z" fill={M} /></>,
  <><Path d="M6 84 38 24l16 28 10-14 30 46Z" fill="#6B2E66" /><Path d="M38 24 26 47l8-4 6 8 7-10Z" fill="#fff" /></>,
  <Path key="y" d="M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3Z" fill="#FFC145" stroke={M} strokeWidth="4" strokeLinejoin="round" />,
];
export function KisiSimge({ n = 0, boy = 44, sirada }) {
  const { r } = useTema();
  return <View style={{ width: boy, height: boy, borderRadius: boy * 0.2, backgroundColor: r.fildisi, borderBottomWidth: 4, borderBottomColor: sirada ? r.safranKoyu : r.fildisiKoyu, alignItems: 'center', justifyContent: 'center' }}><Svg width={boy * 0.72} height={boy * 0.72} viewBox="0 0 100 100">{KISI[n] || KISI[0]}</Svg></View>;
}
