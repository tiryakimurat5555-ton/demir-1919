// Makinist'in ekranı. Düzen Patron.js ile aynıdır (TASARIM-DILI "Canlı oyun ekranı"): durum kutusu, doğrudan dokunma alanı, yeri değişmeyen düğmeler.
// Alanda sola ve sağa çekmek makas, aşağı fren ya da tahliye, yukarı o an işe yarayan donanım, dokunmak düdük.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { odakla, rotor, rotorOku, UstSerit, Yazi } from '../arayuz/bilesen';
import { useAyar } from '../arayuz/ayarlar';
import { etk } from '../dil';
import { DUYURU, gorev, ROL, SISTEM } from '../oyunlar/makinistveri';
import { donguler, okunus, olaySesi, olaySozu, sahne, seslik } from '../ses/makinistsoz';
import { cal, ortam } from '../ses/ses';
import { dongu } from '../ses/surus';
import { soyle } from '../ses/anlatici';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import { useSiralar } from './DugmeSirasi';
import Hat from './Hat';

export default function Makinist({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r, olcek } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700, ben = masa.ben;
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan');
  const d = useRef({ no: 0, onemli: 0, s: null, D: {} }).current, alan = useRef(null), yolla = useCallback((g) => istek('canli', { g }), [istek]);

  useEffect(() => {
    const kapat = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return; const x = v.s; d.s = x; setS(x);
      const su = donguler(x), ad = new Set(su.filter((q) => q[2] > 0.01).map((q) => q[0])); // susan döngü kapanır, ses kanalını bırakır
      su.forEach(([a, h, g]) => { if (g > 0.01) { if (!d.D[a]) d.D[a] = dongu(a); d.D[a].ayarla(h, g); } }); Object.keys(d.D).forEach((a) => { if (!ad.has(a)) { d.D[a].kapat(); delete d.D[a]; } });
      const yeni = v.o.filter((o) => o.no > d.no); if (!yeni.length) return; d.no = yeni[yeni.length - 1].no;
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o); if (a && !calan.has(a) && calan.size < 5) { calan.add(a); cal(a, seslik(o)); } });
      const l = yeni.map((o) => ({ m: olaySozu(o), on: DUYURU[o.kod] && DUYURU[o.kod].on })).filter((q) => q.m), on = l.filter((q) => q.on);
      if (on.length) { const m = [...new Set(on.map((q) => q.m))].join('. '); d.onemli = Date.now(); setSoz(m); soyle(m, { kes: true }); } else if (l.length && Date.now() - d.onemli > 1200) { const m = l.map((q) => q.m).join('. '); setSoz(m); soyle(m); }
    });
    odakla(alan, 700); return () => { kapat(); Object.values(d.D).forEach((q) => q.kapat()); d.D = {}; };
  }, [masa.id]);
  const yer = s ? sahne(s) : 'makinist'; useEffect(() => { ortam(yer); }, [yer, ayar.ortam]);

  const frenle = useCallback(() => { const S = d.s ? Object.fromEntries(d.s.S.map((x) => [x[0], x[1]])) : {}; yolla({ k: S.fren === 0 && !(d.s.hal.some((x) => x[0] === 'kumfirtina') && S.tahliye === 0) ? 'fren' : 'tahliye' }); }, [yolla]);
  const el = useMemo(() => {
    let oldu = false;
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false, onPanResponderGrant: () => { oldu = false; },
      onPanResponderMove: (_, g) => { if (oldu || Math.max(Math.abs(g.dx), Math.abs(g.dy)) < 28) return; oldu = true; if (Math.abs(g.dx) > Math.abs(g.dy)) yolla({ k: g.dx < 0 ? 'sol' : 'sag' }); else if (g.dy > 0) frenle(); else yolla({ k: 'acil' }); },
      onPanResponderRelease: () => { if (!oldu) yolla({ k: 'duduk' }); },
    });
  }, [yolla, frenle]);

  const o = s && okunus(s), tam = o ? `${o.kendi}. ${o.yol}. ${o.ileri}` : 'Hazırlan', oku = () => soyle(`${tam}.`, { kes: true }), { sira, en } = useSiralar();
  const okuma = o ? [['Önündekiler', o.ileri], ['Kabin donanımı', o.kabin], ['Arızalar ve hava', o.hal], ['Vagonlar', o.vagon], ['Puan', o.puan]].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null;
  const ios = Platform.OS === 'ios', android = Platform.OS === 'android'; let alt = null;
  if (s) {
    const hazir = s.t >= 0, n = s.n, bu = s.gec ? s.gec[0] : s.ray, G = (x) => gorev(n, s.k, x), kim = (x) => ROL[x === 'makas' || x === 'duduk' ? 0 : SISTEM[x][4]];
    const dug = (x) => { const [, b, t] = s.S.find((q) => q[0] === x), ad = SISTEM[x][0], hal = !G(x) ? kim(x) : t === 0 ? 'bitti' : b ? `${b} saniye` : t > 0 ? `${t} tane` : 'hazır'; return [ad, () => yolla({ k: x }), hazir && G(x) && t !== 0 && !b, hal, `${ad}, ${G(x) && t !== 0 && b ? 'bekliyor' : hal}`]; };
    alt = [
      sira('a', [['Sola', () => yolla({ k: 'sol' }), hazir && G('makas') && bu > 0, G('makas') ? (bu > 0 ? `${['sol', 'orta'][bu - 1]} ray` : 'ray yok') : kim('makas'), `Makas sola, ${bu > 0 ? `${['sol', 'orta'][bu - 1]} ray` : 'ray yok'}`, 'ana'], ['Düdük', () => yolla({ k: 'duduk' }), hazir && G('duduk'), ' ', 'Düdük'], ['Sağa', () => yolla({ k: 'sag' }), hazir && G('makas') && bu < 2, G('makas') ? (bu < 2 ? `${['orta', 'sağ'][bu]} ray` : 'ray yok') : kim('makas'), `Makas sağa, ${bu < 2 ? `${['orta', 'sağ'][bu]} ray` : 'ray yok'}`, 'ana']]),
      sira('b', ['fren', 'tahliye', 'vagon'].map(dug)), sira('c', s.S.slice(3).map((x) => dug(x[0]))),
    ];
  }
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Makinist" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 8, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, height: 18 + Math.round(olcek * 88), justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.1}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.kendi}</Yazi> : null}
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.yol}</Yazi> : null}
      </Pressable>
      <View ref={alan} {...el.panHandlers} accessible {...etk('Kumanda alanı')} {...(ios ? { accessibilityRole: 'allowsDirectInteraction' } : android ? { accessibilityRole: 'adjustable', accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }], onAccessibilityAction: (x) => { const q = x.nativeEvent.actionName; yolla({ k: q === 'increment' ? 'sag' : q === 'decrement' ? 'sol' : 'acil' }); } } : null)} style={{ flex: 1, minHeight: 100, marginVertical: ARA.s, overflow: 'hidden' }}>
        {s ? <Hat s={s} /> : null}
      </View>
      <View style={{ gap: kucuk ? 6 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>{alt}</View>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
