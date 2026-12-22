// Kazanınca bir kez dökülen renkli noktalar. Süstür: ekran okuyucu görmez, hareketi azalt açıksa çizilmez.
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, useWindowDimensions, View } from 'react-native';
import { TUR_RENK } from './tema';
import { GIZLI, hareketAz } from './bilesen';

const RENK = Object.values(TUR_RENK);
export default function Kutlama() {
  const { width, height } = useWindowDimensions();
  const v = useRef(new Animated.Value(0)).current;
  const l = useRef(Array.from({ length: 28 }, (_, i) => ({ x: (i * 37 + 11) % 100, g: (i * 13) % 40, b: 8 + (i * 7) % 10, r: RENK[i % RENK.length] }))).current;
  useEffect(() => { if (!hareketAz()) Animated.timing(v, { toValue: 1, duration: 2600, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web' }).start(); }, []);
  if (hareketAz()) return null;
  return (
    <View {...GIZLI} pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, zIndex: 2 }}>
      {l.map((p, i) => <Animated.View key={i} style={{ position: 'absolute', left: `${p.x}%`, top: 0, width: p.b, height: p.b, borderRadius: p.b, backgroundColor: p.r, opacity: v.interpolate({ inputRange: [0, 0.75, 1], outputRange: [1, 1, 0] }), transform: [{ translateY: v.interpolate({ inputRange: [0, p.g / 100, 1], outputRange: [-80, -80, Math.min(height, 700) * (width ? 1 : 1)] }) }] }} />)}
    </View>
  );
}
