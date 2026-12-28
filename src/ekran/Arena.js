// Kıyamet Meydanı'nın dövüş ekranı. Düzen Canli.js ile aynıdır (TASARIM-DILI "Canlı oyun ekranı"): durum kutusu, doğrudan dokunma alanı, yeri değişmeyen düğmeler.
// Kahramanda alanın sol yarısı kalkan ve parry, sağ yarısı vuruş; parry dokunuşun başladığı ana göre ölçülür. Android'de alan ayarlanabilir öğedir, her iş düğmelerde de vardır.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { odakla, rotor, rotorOku, Tas, UstSerit, Yazi } from '../arayuz/bilesen';
import { cv, etk } from '../dil';
import { BOSS, DUYURU, ESYA, KAHRAMAN, SEKTOR } from '../oyunlar/kiyametveri';
import { okunus, olaySesi, olaySozu } from '../ses/arenasoz';
import { arenaSesi } from '../ses/arena';
import { cal, ortam } from '../ses/ses';
import { soyle } from '../ses/anlatici';
import { useAyar } from '../arayuz/ayarlar';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import Meydan from './Meydan';

const KISIK = { vurus: 0.8, hazirlik: 0.45, vurdu: 0.55, kacti: 0.7, kalkan: 0.5, aci: 0.7 };
export default function Arena({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar();
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan');
  const canli = useRef(null), son = useRef({ onemli: 0, no: 0 }), bekle = useRef(null), ses = useRef(null), alan = useRef(null), en_ = useRef(300), kalkanT = useRef(null);

  useEffect(() => {
    const b = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return;
      canli.current = v.s; if (bekle.current && (Date.now() > bekle.current.an || bekle.current.s === v.s.h.s)) bekle.current = null;
      if (!ses.current) ses.current = arenaSesi(); ses.current.durum(v.s); setS(v.s);
      const yeni = v.o.filter((o) => o.no > son.current.no); if (!yeni.length) return; son.current.no = yeni[yeni.length - 1].no;
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o); if (a && !calan.has(a) && calan.size < 5) { calan.add(a); cal(a, KISIK[o.kod] || 1); } });
      const l = yeni.map((o) => ({ m: olaySozu(o, v.s.rol), on: DUYURU[o.kod] && DUYURU[o.kod].on })).filter((x) => x.m), onemli = l.filter((x) => x.on);
      // Önemli söz o anki sözü keser; önemsizi, az önce önemli bir şey söylendiyse hiç söylenmez
      if (onemli.length) { const m = onemli.map((x) => x.m).join('. '); son.current.onemli = Date.now(); setSoz(m); soyle(m, { kes: true }); } else if (l.length && Date.now() - son.current.onemli > 1200) { const m = l.map((x) => x.m).join('. '); setSoz(m); soyle(m); }
    });
    odakla(alan, 700); return () => { b(); clearTimeout(kalkanT.current); if (ses.current) ses.current.kapat(); ses.current = null; };
  }, [masa.id]);
  const yer = s && s.arena; useEffect(() => { if (yer) ortam(`kiyamet:${yer}`); }, [yer, ayar.ortam]);

  const yolla = useCallback((g) => { istek('canli', { g }); }, [istek]);
  const adim = useCallback((yon) => {
    const x = canli.current; if (!x || x.t < 0) return; const su = bekle.current ? bekle.current.s : x.h.s, y = su + yon; if (y < 0 || y > 2) return cal('qgyok', 0.5);
    if (x.h.guc >= 12) { bekle.current = { s: y, an: Date.now() + 500 }; cal(`qgadim${yon < 0 ? 's' : 'g'}`); soyle(SEKTOR[y], { kes: true }); setS({ ...x, h: { ...x.h, s: y } }); } yolla({ k: yon < 0 ? 'sol' : 'sag' });
  }, [yolla]);
  // Kalkan: `an` dokunuşun başladığı an. Darbeye kalan süre telefonda duyulan sese göre ölçülür
  const kalkan = useCallback((v, an) => { const t = ses.current && ses.current.darbe(); if (!v) return yolla({ k: 'kalkan', v: 0 }); yolla({ k: 'kalkan', v: 1, ...(t && t.an - an > -200 ? { no: t.no, d: Math.round(t.an - an) / 1000 } : {}) }); }, [yolla]);
  const kisaKalkan = useCallback((an) => { kalkan(1, an); clearTimeout(kalkanT.current); kalkanT.current = setTimeout(() => kalkan(0), 900); }, [kalkan]);
  const saldir = useCallback((i, x) => yolla({ k: 'saldir', i, ...(x === undefined ? {} : { s: x }) }), [yolla]);

  // Hareket eşiği geçer geçmez işler. Dokunuş 170 milisaniyeden uzarsa basılı tutmadır: solda kalkan açık kalır, sağda vuruş sürer
  const el = useMemo(() => {
    let oldu = false, tut = null, an = 0, sol = false, vurT = null, sonDok = 0; const boss = () => canli.current && canli.current.rol;
    const birak = () => { clearTimeout(tut); clearInterval(vurT); vurT = null; };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => { oldu = false; an = Date.now(); sol = e.nativeEvent.pageX < en_.current / 2; birak(); if (!boss()) tut = setTimeout(() => { if (oldu) return; oldu = 'tut'; if (sol) kalkan(1, an); else { yolla({ k: 'vur' }); vurT = setInterval(() => yolla({ k: 'vur' }), 330); } }, 170); },
      onPanResponderMove: (_, g) => {
        if (oldu || Math.max(Math.abs(g.dx), Math.abs(g.dy)) < 26) return; oldu = true; clearTimeout(tut); const yan = Math.abs(g.dx) > Math.abs(g.dy);
        if (boss()) return yan ? saldir('savur', g.dx < 0 ? 0 : 2) : saldir(g.dy < 0 ? 'yuksek' : 'supur'); if (yan) adim(g.dx < 0 ? -1 : 1); else yolla({ k: g.dy < 0 ? 'zipla' : 'egil' });
      },
      onPanResponderRelease: () => { birak(); if (oldu === 'tut') { if (sol) kalkan(0); return; } if (oldu) return; if (boss()) { if (an - sonDok < 380) { sonDok = 0; return yolla({ k: 'vazgec' }); } sonDok = an; return saldir('savur', 1); } if (sol) kisaKalkan(an); else yolla({ k: 'vur' }); },
      onPanResponderTerminate: () => { birak(); if (oldu === 'tut' && sol) kalkan(0); },
    });
  }, [adim, kalkan, kisaKalkan, saldir, yolla]);

  const o = s && okunus(s), tam = o ? [o.ben, o.o, o.yer, o.arena].join('. ') : 'Hazırlan', oku = () => soyle(`${tam}.`, { kes: true });
  const okuma = o ? [['Can ve güç', `${o.ben}. ${o.o}`], ['Bossun parçaları', o.parca], ['Yer ve arena', `${o.yer}. ${o.arena}`]].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null;
  const ios = Platform.OS === 'ios', android = Platform.OS === 'android', rol = s ? s.rol : null, bas = !!s && s.t >= 0, kucuk = useWindowDimensions().height < 700;
  const en = Math.min(useWindowDimensions().width, 760) - ARA.l * 2, boyu = (l) => { const x = (en - ARA.s * (l.length - 1)) / l.length - 14, b = Math.floor(Math.min(17 * ayar.yazi, x / (Math.max(...l.flatMap((q) => cv(q[0]).split(' ')).map((q) => q.length)) * 0.6))); return { fontSize: b, lineHeight: Math.round(b * 1.2) }; };
  // l: [ad, işlev, hazır mı, alttaki yazı, etiket]
  const sira = (k, l) => { const st = boyu(l); return <View key={k} style={{ flexDirection: 'row', gap: ARA.s }}>{l.map(([e, f, hazir, alt, etiket, tur]) => <View key={e} style={{ flex: 1, opacity: hazir ? 1 : 0.5 }}><Tas dolgu dar={kucuk ? 2 : 4} e={e} etiket={etiket} ses={null} bas={f} alt={alt} tur={tur} yaziP={{ numberOfLines: 2, maxFontSizeMultiplier: 1 }} yaziStil={st} /></View>)}</View>; };
  let alt = null;
  if (s && rol) { const B = BOSS[s.b.kim].y, bk = (i, e) => (s.bek[i] > 0 ? `${s.bek[i]} sn` : e), bs = (i, ad, e, etiket) => [ad, () => saldir(i), bas && s.hazir[i] && !s.b.sersem, bk(i, `${e}`), etiket || `${ad}, ${e} enerji`];
    alt = [sira('a', [['Sola', () => saldir('savur', 0), bas], ['Ortaya', () => saldir('savur', 1), bas], ['Sağa', () => saldir('savur', 2), bas], ['Vazgeç', () => yolla({ k: 'vazgec' }), !!s.tel]]), sira('b', [bs('supur', 'Alçak süpürme', 12), bs('yuksek', 'Yüksek savurma', 12), bs('firlat', 'Fırlatma', 10)]), sira('c', [bs('a', B.a.ad, B.a.e), bs('b', B.b.ad, B.b.e), ['Öfke', () => saldir('ofke'), bas && s.hazir.ofke, `%${s.b.ofke}`, `Öfke, ${B[s.ofkeSec].ad}`, 'ana']])]; }
  else if (s) { const K = KAHRAMAN[s.h.kim].y, bk = (b, i) => (s.bek[b] > 0 ? `${s.bek[b]} sn` : i), ac = bas && !s.h.sus;
    alt = [sira('a', [['Sola', () => adim(-1), bas], ['Zıpla', () => yolla({ k: 'zipla' }), bas], ['Eğil', () => yolla({ k: 'egil' }), bas], ['Sağa', () => adim(1), bas]]), sira('b', [['Kalkan', () => kisaKalkan(Date.now()), bas], ['Vur', () => yolla({ k: 'vur' }), bas, undefined, undefined, 'ana'], ['Alan', () => yolla({ k: 'alan' }), bas && !s.bek.alan && s.h.guc >= 30, undefined, 'Alan vuruşu'], ['Mesafe', () => yolla({ k: s.h.uzak ? 'yaklas' : 'geri' }), bas, undefined, 'Yaklaş ya da geri çekil']]),
      sira('c', [[K[s.imza].ad, () => yolla({ k: 'imza', i: 1 }), ac && !s.bek.a, bk('a', 'hazır')], [K.c.ad, () => yolla({ k: 'imza', i: 2 }), ac && !s.bek.c, bk('c', 'hazır')], ['Ulti', () => yolla({ k: 'ulti' }), ac && s.h.ulti >= 100, `%${s.h.ulti}`, `Ulti, ${K[s.ulti].ad}`]]), sira('d', s.esya.map((e, i) => [ESYA[e][0], () => yolla({ k: 'esya', i }), bas && !s.bek[`e${i}`], kucuk ? undefined : bk(`e${i}`, 'hazır')]))]; }
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Kıyamet Meydanı" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 8, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, minHeight: 84, justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.2}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.2}>{o.ben}</Yazi> : null}
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.2}>{o.o}</Yazi> : null}
      </Pressable>
      <View ref={alan} onLayout={(e) => { en_.current = e.nativeEvent.layout.width; }} {...el.panHandlers} accessible {...etk('Dövüş alanı')} {...(ios ? { accessibilityRole: 'allowsDirectInteraction' } : android ? { accessibilityRole: 'adjustable', accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }], onAccessibilityAction: (x) => { const a = x.nativeEvent.actionName, b = canli.current && canli.current.rol; if (b) saldir('savur', a === 'increment' ? 2 : a === 'decrement' ? 0 : 1); else if (a === 'increment') adim(1); else if (a === 'decrement') adim(-1); else kisaKalkan(Date.now()); } } : null)} style={{ flex: 1, minHeight: 110, marginVertical: ARA.s, overflow: 'hidden' }}>
        {s ? <Meydan s={s} /> : null}
      </View>
      <View style={{ gap: kucuk ? 6 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>{alt}</View>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
