// Küre Avcısı'nın ekranı. Düzen Canli.js ile aynıdır (TASARIM-DILI "Canlı oyun ekranı"): durum kutusu, doğrudan dokunma alanı, yeri değişmeyen düğmeler.
// Nişan telefonda hesaplanır (kuresim.js), açı değişince beklemeden okunur. Alanda yana çekmek açıyı çevirir, dokunmak atar, yukarı çekmek küreyi değiştirir. Aynı işler düğmelerde de vardır.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { odakla, rotor, rotorOku, Tas, UstSerit, Yazi } from '../arayuz/bilesen';
import { useAyar } from '../arayuz/ayarlar';
import { etk } from '../dil';
import { acTahta, elListe, enAlt } from '../oyunlar/kuresim';
import { atisSesleri, atisSozu, gelenSoz, inenSes, kureAdi, nisan, okunus } from '../ses/kuresoz';
import { cal, ortam } from '../ses/ses';
import { soyle } from '../ses/anlatici';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import Kureler from './Kureler';

export default function Kure({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r, olcek } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700;
  const [s, setS] = useState(null), [a, setA] = useState(6), [i, setI] = useState(0), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan'), [atis, setAtis] = useState(null);
  const d = useRef({ s: null, T: null, a: 6, i: 0, no: 0, v: -1, atti: 0, tik: 0, nisT: null, saat: [], kalp: 0 }).current, alan = useRef(null);

  const nisanla = useCallback((na, ni, kisa) => {
    if (!d.T) return; d.a = na; d.i = ni; setA(na); setI(ni); const x = nisan(d.T, na, ni, kisa); x.ses.forEach((q, j) => setTimeout(() => cal(q, 0.9), j * 90)); const m = kisa ? `${kureAdi(elListe(d.T)[ni])}. ${x.m}` : x.m; setSoz(m); soyle(m, { kes: true });
    clearTimeout(d.nisT); d.nisT = setTimeout(() => istek('canli', { g: { k: 'nisan', a: d.a, i: d.i } }), 250);
  }, [istek]);
  const cevir = useCallback((y) => { const na = d.a + y; if (!d.s || d.s.dur) return; if (na < 0 || na > 12) return cal('za3', 0.5); nisanla(na, d.i); }, [nisanla]);
  const degis = useCallback(() => { if (!d.T || d.s.dur) return; cal('za4', 0.9); nisanla(d.a, (d.i + 1) % elListe(d.T).length, true); }, [nisanla]);
  const ates = useCallback(() => { const x = d.s; if (!x || x.dur || x.bitti || d.atti === x.v) return; d.atti = x.v; clearTimeout(d.nisT); istek('canli', { g: { k: 'at', a: d.a, i: d.i, v: x.v } }); }, [istek]);

  useEffect(() => {
    const kapat = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return; const x = v.s; if (x.v !== d.v) { d.v = x.v; d.T = acTahta(x); } d.s = x; setS(x);
      if (x.sure && x.kalan > 0 && x.kalan <= 3.05) { const t = Math.ceil(x.kalan); if (t !== d.tik) { d.tik = t; cal('zo22', 0.8); } } else d.tik = 0;
      if (!x.dur && enAlt(d.T) > x.derin - 2 && Date.now() - d.kalp > 2600) { d.kalp = Date.now(); cal('zo21', 0.45); }
      const yeni = v.o.filter((o) => o.no > d.no); if (!yeni.length) return; d.no = yeni[yeni.length - 1].no; const l = []; let sure = false, bas = 0;
      const zaman = (t, ad, y) => { d.saat.push(setTimeout(() => cal(ad, y), t * 1000)); };
      for (const o of yeni) {
        if (o.kod === 'surebitti') sure = true;
        if (o.kod === 'basla') { const L = elListe(d.T); l.push(`Başla. Küren ${kureAdi(L[0])}, sıradaki ${kureAdi(L[1])}`, nisan(d.T, 6, 0).m); }
        if (o.kod === 'atis') { d.saat.forEach(clearTimeout); d.saat = []; const S = atisSesleri(o.p); S.forEach((q) => zaman(...q)); bas = S[S.length - 1][0]; l.push(atisSozu(o.p, sure)); d.a = 6; d.i = 0; setA(6); setI(0); setAtis({ no: o.no, p: o.p }); if (!x.bitti) l.push(`Küren ${kureAdi(elListe(d.T)[0])}`, nisan(d.T, 6, 0).m); }
        if (o.kod === 'yolladi') { zaman(bas + 0.3, 'zo23', 1); l.push('Rakibine bir sıra yolladın'); }
        if (o.kod === 'geldi') { inenSes(o.p.L).forEach((q, j) => zaman(j * 0.5, q, 1)); l.push(gelenSoz(o.p.L)); }
      }
      if (l.length) { const m = l.join('. '); setSoz(m); setTimeout(() => soyle(m, { kes: true }), yeni.some((o) => o.kod === 'atis') ? 350 : 0); }
    });
    odakla(alan, 700); return () => { kapat(); clearTimeout(d.nisT); d.saat.forEach(clearTimeout); };
  }, [masa.id]);
  useEffect(() => { ortam('kure'); }, [ayar.ortam]);

  const el = useMemo(() => {
    let x0 = 0, oldu = false; const ADIM = 24;
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false, onPanResponderGrant: () => { x0 = 0; oldu = false; },
      onPanResponderMove: (_, g) => { if (oldu === 'dik') return; if (!oldu && Math.abs(g.dy) > 34 && Math.abs(g.dy) > Math.abs(g.dx) * 1.5) { oldu = 'dik'; if (g.dy < 0) degis(); return; } const n = Math.trunc((g.dx - x0) / ADIM); if (n) { oldu = true; x0 += n * ADIM; cevir(n > 0 ? 1 : -1); } },
      onPanResponderRelease: () => { if (!oldu) ates(); },
    });
  }, [ates, cevir, degis]);

  const T = d.T, o = s && T ? okunus(T, s, i) : null, tam = o ? [o.skor, o.tavan, o.kure, o.ek, o.rakip].filter(Boolean).join('. ') : 'Hazırlan', oku = () => soyle(`${tam}.`, { kes: true });
  const okuma = o ? [['Skor ve tavan', `${o.skor}. ${o.tavan}`], ['Kürelerin', o.kure], ['Tahtayı oku', o.tahta], ...(o.rakip ? [['Rakibin', o.rakip]] : [])].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null;
  const ios = Platform.OS === 'ios', android = Platform.OS === 'android', L = T ? elListe(T) : [], hazir = !!s && !s.dur && !s.bitti;
  const dugme = (e, bas, on, alt, etiket, tur) => <View key={e} style={{ flex: 1, opacity: on ? 1 : 0.5 }}><Tas dolgu dar={kucuk ? 2 : 4} e={e} etiket={etiket} ses={null} bas={bas} alt={alt} tur={tur} yaziP={{ numberOfLines: 1, maxFontSizeMultiplier: 1.1 }} /></View>;
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Küre Avcısı" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 8, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, height: 18 + Math.round(olcek * (48 + 20 * (o && o.rakip ? 2 : 1))), justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.1}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.skor}</Yazi> : null}
        {o && o.rakip ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.rakip}</Yazi> : null}
      </Pressable>
      <View ref={alan} {...el.panHandlers} accessible {...etk('Nişan alanı')} {...(ios ? { accessibilityRole: 'allowsDirectInteraction' } : android ? { accessibilityRole: 'adjustable', accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }], onAccessibilityAction: (x) => { const q = x.nativeEvent.actionName; if (q === 'increment') cevir(1); else if (q === 'decrement') cevir(-1); else ates(); } } : null)} style={{ flex: 1, minHeight: 110, marginVertical: ARA.s, overflow: 'hidden' }}>
        {T ? <Kureler T={T} s={s} a={a} i={i} atis={atis} /> : null}
      </View>
      <View style={{ gap: kucuk ? 6 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>
        <View style={{ flexDirection: 'row', gap: ARA.s }}>{dugme('Sola', () => cevir(-1), hazir && a > 0)}{dugme('Sağa', () => cevir(1), hazir && a < 12)}</View>
        <View style={{ flexDirection: 'row', gap: ARA.s }}>{dugme('Küre değiştir', degis, hazir, L.length ? L.filter((_, j) => j !== i).map(kureAdi).join(', ') : ' ', 'Küre değiştir')}{dugme('Ateş', ates, hazir, L.length ? kureAdi(L[i] ?? L[0]) : ' ', 'Ateş', 'ana')}</View>
      </View>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
