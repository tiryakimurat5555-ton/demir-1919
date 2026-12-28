// Gerçek zamanlı oyunun ekranı (Hırsız Polis). Sunucu saniyede beş kez 'canli' haberi yollar: s durum, o olaylar.
// Sürüş alanı iPhone'da VoiceOver'ın doğrudan dokunma alanıdır: parmak hareketi okuyucuya takılmadan oyuna gider. Android'de TalkBack bunu vermez;
// orada alan ayarlanabilir öğedir (yukarı ve aşağı kaydırmak şerit değiştirir), her iş düğmelerde de vardır. Düğmelerin adı ve yeri hiç değişmez.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { G, Path, Rect, Svg, Text as SvgYazi } from 'react-native-svg';
import { ARA, useTema, YAZI } from '../arayuz/tema';
import { GIZLI, hareketAz, odakla, rotor, rotorOku, Tas, UstSerit, Yazi } from '../arayuz/bilesen';
import { cv, etk } from '../dil';
import { DUYURU, EKIPMAN, ENGEL, HIRSIZ, MUDAHALE, POLIS, SERIT } from '../oyunlar/hirsizveri';
import { okunus, olaySesi, olaySozu } from '../ses/surussoz';
import { cal, ortam } from '../ses/ses';
import { surusSesi } from '../ses/surus';
import { okuyucuAcik, soyle } from '../ses/anlatici';
import { useAyar } from '../arayuz/ayarlar';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';

export default function Canli({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar();
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan');
  const canli = useRef(null), son = useRef({ onemli: 0, no: 0 }), bekle = useRef(null), ses = useRef(null), alan = useRef(null);

  useEffect(() => {
    const ana_ = (tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return;
      canli.current = v.s; if (bekle.current && (Date.now() > bekle.current.an || bekle.current.serit === v.s.serit)) bekle.current = null;
      if (!ses.current) ses.current = surusSesi((v.s.rol ? POLIS : HIRSIZ)[v.s.arac].motor);
      ses.current.durum(v.s); setS(v.s);
      const yeni = v.o.filter((o) => o.no > son.current.no); if (!yeni.length) return; son.current.no = yeni[yeni.length - 1].no;
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o); if (a && !calan.has(a) && calan.size < 5) { calan.add(a); cal(a, ['gectin', 'nitro', 'tik'].includes(o.kod) ? 0.6 : 1); } });
      const l = yeni.map((o) => ({ m: olaySozu(o, v.s.rol), on: DUYURU[o.kod] && DUYURU[o.kod].on })).filter((x) => x.m), onemli = l.filter((x) => x.on);
      // Önemli söz o anki sözü keser; önemsizi, az önce önemli bir şey söylendiyse hiç söylenmez
      if (onemli.length) { const m = onemli.map((x) => x.m).join('. '); son.current.onemli = Date.now(); setSoz(m); soyle(m, { kes: true }); } else if (l.length && Date.now() - son.current.onemli > 1400) { const m = l.map((x) => x.m).join('. '); setSoz(m); soyle(m); }
    };
    const b = sunucu().dinle(ana_); odakla(alan, 700);
    return () => { b(); if (ses.current) ses.current.kapat(); ses.current = null; };
  }, [masa.id]);
  const yer = s && s.ortam; useEffect(() => { if (yer) ortam(`hirsiz:${yer}`); }, [yer, ayar.ortam]);

  const yolla = useCallback((g) => { istek('canli', { g }); }, [istek]);
  const serit = useCallback((yon) => {
    const x = canli.current; if (!x || x.t < 0) return; const su = bekle.current ? bekle.current.serit : x.serit, y = su + yon;
    if (y < 0 || y > 2 || x.hava || x.savrul || x.yok) return cal('hpnitroyok', 0.5);
    bekle.current = { serit: y, an: Date.now() + 700 }; cal(`hpserit${yon < 0 ? 's' : 'g'}`); soyle(SERIT[y], { kes: true }); setS({ ...x, serit: y }); yolla({ k: yon < 0 ? 'sol' : 'sag' });
  }, [yolla]);
  const gaz = useCallback((yon) => {
    const x = canli.current; if (!x || x.t < 0) return; const v = x.gaz + yon; if (v < 0 || v > 2) return soyle(olaySozu({ kod: 'gaz', p: { v: x.gaz } }, 0), { kes: true });
    canli.current = { ...x, gaz: v }; cal(yon < 0 ? 'hpfren' : 'hpgaz', 0.8); soyle(olaySozu({ kod: 'gaz', p: { v } }, 0), { kes: true }); setS(canli.current); yolla({ k: 'gaz', v });
  }, [yolla]);
  const cift = useCallback(() => { const x = canli.current; if (x) yolla(x.rol ? { k: 'kes', i: 'barikat' } : { k: 'nitro' }); }, [yolla]);

  // Parmak hareketi eşiği geçer geçmez işler, parmağın kalkması beklenmez; bir dokunuş tek iş yapar
  const el = useMemo(() => {
    let oldu = false, sonDokunus = 0;
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => { oldu = false; },
      onPanResponderMove: (_, g) => { if (oldu || Math.max(Math.abs(g.dx), Math.abs(g.dy)) < 26) return; oldu = true; if (Math.abs(g.dx) > Math.abs(g.dy)) serit(g.dx < 0 ? -1 : 1); else gaz(g.dy < 0 ? 1 : -1); },
      onPanResponderRelease: () => { if (oldu) return; const t = Date.now(); if (t - sonDokunus < 380) { sonDokunus = 0; cift(); } else sonDokunus = t; },
    });
  }, [serit, gaz, cift]);

  const o = s && okunus(s), tam = o ? [o.yol, o.ara, o.can, o.guc, o.araba, o.yer].join('. ') : 'Hazırlan', oku = () => soyle(`${tam}.`, { kes: true });
  const okuma = o ? [['Aradaki uzaklık', o.ara], ['Can ve güç', `${o.can}. ${o.guc}`], ['Bölge ve yol ayrımı', o.yer]].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null;
  const ios = Platform.OS === 'ios', android = Platform.OS === 'android';
  // Aynı öbekteki düğmelerin yazısı eştir, en uzun sözcük bölünmeyecek kadar küçülür; yol hep görünsün
  const en = Math.min(useWindowDimensions().width, 760) - ARA.l * 2, yaziBoy = (e, kol) => { const ayni = kol === 4 ? ['Sola', 'Yavaşla', 'Hızlan', 'Sağa'] : kol === 3 ? (s && s.rol ? Object.values(MUDAHALE) : (s && s.ekip || []).map((x) => EKIPMAN[x])).map((x) => x[0]) : [e]; const x = (en - ARA.s * (kol - 1)) / kol - 14, b = Math.floor(Math.min(17 * ayar.yazi, x / (Math.max(...ayni.flatMap((x) => cv(x).split(' ')).map((q) => q.length)) * 0.6))); return { fontSize: b, lineHeight: Math.round(b * 1.2) }; };
  const dug = (kol, e, etiket, hazir, bas, ek) => <View key={e} style={{ flex: 1, opacity: hazir ? 1 : 0.5 }}><Tas dolgu dar={4} e={e} etiket={etiket} ses={null} bas={bas} {...ek} yaziP={{ numberOfLines: 2, maxFontSizeMultiplier: 1 }} yaziStil={yaziBoy(e, kol)} /></View>;
  const sira = (l, k) => <View key={k} style={{ flexDirection: 'row', gap: ARA.s }}>{l}</View>;
  const bas = !!s && s.t >= 0, rol = s ? s.rol : null;
  const alt = !s ? null : rol ? [0, 3].map((n) => sira(Object.keys(MUDAHALE).slice(n, n + 3).map((i) => dug(3, MUDAHALE[i][0], `${MUDAHALE[i][0]}, ${s.bedel[i]} enerji`, bas && !s.bek[i] && s.enerji >= s.bedel[i] && (i === 'emp' || !s.kilit) && !s.yok, () => yolla({ k: 'kes', i }), { alt: s.bek[i] ? `${s.bek[i]} sn` : `${s.bedel[i]}` })), n))
    : [sira([dug(2, HIRSIZ[s.arac].ozelAd, null, bas && !s.bek.ozel && !s.kilit, () => yolla({ k: 'ozel' }), { alt: s.bek.ozel ? `${s.bek.ozel} sn` : undefined }), dug(2, 'Nitro', null, bas && s.nitro >= 40 && !s.kilit, () => yolla({ k: 'nitro' }), { tur: 'ana', alt: `${s.nitro}` })], 'a'), sira(s.ekip.map((e, i) => dug(3, EKIPMAN[e][0], null, bas && !s.bek[`e${i}`] && !s.kilit, () => yolla({ k: 'ekip', i }), { alt: s.bek[`e${i}`] ? `${s.bek[`e${i}`]} sn` : 'hazır' })), 'b')];
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Hırsız Polis" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 8, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, minHeight: 84, justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.2}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.2}>{`${(Math.round(Math.max(0, s.hedef - s.m) / 100) / 10).toString().replace('.', ',')} km, ${s.rol ? 'hırsız' : 'polis'} ${s.f} m`}</Yazi> : null}
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.2}>{`${s.hiz} km/s, can ${s.can}, ${s.rol ? `enerji ${s.enerji}` : `nitro ${s.nitro}`}`}</Yazi> : null}
      </Pressable>
      <View ref={alan} {...el.panHandlers} accessible {...etk('Sürüş alanı')} {...(ios ? { accessibilityRole: 'allowsDirectInteraction' } : android ? { accessibilityRole: 'adjustable', accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }], onAccessibilityAction: (x) => { const a = x.nativeEvent.actionName; if (a === 'increment') serit(1); else if (a === 'decrement') serit(-1); else cift(); } } : null)} style={{ flex: 1, minHeight: 130, marginVertical: ARA.s, overflow: 'hidden' }}>
        {s ? <Yol s={s} /> : null}
      </View>
      <View style={{ gap: ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, ARA.m) }}>
        {sira([dug(4, 'Sola', null, 1, () => serit(-1)), dug(4, 'Yavaşla', null, 1, () => gaz(-1)), dug(4, 'Hızlan', null, 1, () => gaz(1)), dug(4, 'Sağa', null, 1, () => serit(1))], 'yon')}
        {alt}
      </View>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}

// ---- Yol çizimi: üstten, uzaklaştıkça daralan üç şerit. Ekran okuyucu açıkken yalnız haber geldikçe, kapalıyken arada da çizilir
const UZAK = 420;
function Yol({ s }) {
  const { r } = useTema(), [boy, setBoy] = useState(null), an = useRef(0), [, tazele] = useState(0), x0 = useRef(s.serit);
  useMemo(() => { an.current = Date.now(); }, [s]);
  useEffect(() => { if (okuyucuAcik() || hareketAz()) return; const t = setInterval(() => tazele((n) => n + 1), 50); return () => clearInterval(t); }, []);
  const olc = (e) => { const { width: w, height: h } = e.nativeEvent.layout; setBoy([Math.round(w), Math.round(h)]); };
  if (!boy) return <View {...GIZLI} onLayout={olc} style={{ flex: 1 }} />;
  const [W, H] = boy, gec = Math.min(0.35, (Date.now() - an.current) / 1000), git = (s.hiz / 3.6) * gec;
  x0.current += (s.serit - x0.current) * (okuyucuAcik() ? 1 : 0.35);
  const yolEn = Math.min(W * 0.86, 460), ben = H - Math.min(H * 0.3, yolEn * 0.16);
  // uzaklık (metre) → ekranda y ve ölçek
  const p = (d) => { const f = (d / (d + 95)) * ((UZAK + 95) / UZAK); return [ben - f * (ben - 8), 1 - 0.72 * Math.max(-0.1, f)]; }, X = (l, o) => W / 2 + (l - 1) * (yolEn / 3) * o;
  const kenarlar = (l) => { const [y1, o1] = p(-14), [y2, o2] = p(UZAK); return [X(l, o1), y1, X(l, o2), y2]; }, [a1, b1, a2, b2] = kenarlar(-0.5), [c1, , c2] = kenarlar(2.5), kay = (s.m + git) % 40;
  const RENK = s.rol ? r.cini : r.safran, OTEKI = s.rol ? r.safran : r.cini, buz = s.hava ? 1.25 : 1;
  const araba = (l, d, renk, k, kat = 1) => { const [y, o] = p(d), e = (yolEn / 3) * 0.46 * o * kat; return <G key={k} transform={`translate(${X(l, o)} ${y}) scale(${e / 40})`}><Rect x="-24" y="-27" width="10" height="18" rx="3" fill={r.ortuKoyu} /><Rect x="14" y="-27" width="10" height="18" rx="3" fill={r.ortuKoyu} /><Rect x="-24" y="8" width="10" height="18" rx="3" fill={r.ortuKoyu} /><Rect x="14" y="8" width="10" height="18" rx="3" fill={r.ortuKoyu} /><Path d="M-15 -34Q0 -42 15 -34L20 -6V28Q0 36 -20 28V-6Z" fill={renk} stroke={r.murekkep} strokeWidth="3" /><Path d="M-13 -12Q0 -18 13 -12L15 2H-15Z" fill={r.murekkep} /></G>; };
  const engeller = s.engel.map((e) => ({ ...e, d: e.d - git + (e.v || 0) * gec })).filter((e) => e.d > -12 && e.d < UZAK).sort((a, b) => b.d - a.d);
  return (
    <View {...GIZLI} onLayout={olc} style={{ flex: 1 }}>
      <Svg width={W} height={H}>
        <Path d={`M${a1} ${b1}L${a2} ${b2}H${c2}L${c1} ${b1}Z`} fill={r.ortuKoyu} stroke={r.fildisi} strokeWidth="3" />
        {[0.5, 1.5].map((l) => Array.from({ length: 11 }, (_, i) => { const d = i * 40 - kay; if (d < -14) return null; const [y1, o1] = p(d), [y2, o2] = p(d + 16); return <Path key={`${l}${i}`} d={`M${X(l, o1)} ${y1}L${X(l, o2)} ${y2}`} stroke={r.soluk} strokeWidth={4 * o1} />; }))}
        {engeller.map((e) => {
          const [y, o] = p(Math.max(-10, e.d)), g = yolEn / 3, k = e.t === 'viraj' || e.t === 'tren' ? [0, 1, 2] : e.k, iyi = e.t === 'nitro' || e.t === 'can';
          if (e.t === 'araba' || e.t === 'kamyon') return <G key={e.no}>{k.map((l) => araba(l, e.d, e.t === 'kamyon' ? r.nar : r.fildisi, l, e.t === 'kamyon' ? 1.35 : 1))}</G>;
          return <G key={e.no}>{k.map((l) => iyi ? <G key={l} transform={`translate(${X(l, o)} ${y}) scale(${o})`}><Rect x="-20" y="-20" width="40" height="40" rx="10" fill={r.cini} stroke={r.murekkep} strokeWidth="3" /><Path d={e.t === 'can' ? 'M-11 0H11M0 -11V11' : 'M3 -14L-8 3H0L-3 14 8 -3H0Z'} fill={e.t === 'can' ? 'none' : r.murekkep} stroke={r.murekkep} strokeWidth={e.t === 'can' ? 7 : 1} /></G>
            : <G key={l}><Rect x={X(l, o) - g * 0.46 * o} y={y - 22 * o} width={g * 0.92 * o} height={26 * o} rx={4} fill={r.nar} stroke={r.murekkep} strokeWidth="2" /><Path d={`M${X(l, o) - g * 0.28 * o} ${y + 2 * o}l${14 * o} ${-22 * o}M${X(l, o) + g * 0.02 * o} ${y + 2 * o}l${14 * o} ${-22 * o}`} stroke={r.murekkep} strokeWidth={5 * o} /></G>)}
            {o > 0.42 && !iyi ? <SvgYazi x={X(k.length === 1 ? k[0] : k.length === 2 ? (k[0] + k[1]) / 2 : 1, o)} y={y - 28 * o} fontSize={Math.max(11, 19 * o)} fontFamily={YAZI.kalin} fill={r.fildisi} textAnchor="middle">{cv(ENGEL[e.t] ? ENGEL[e.t][0] : '')}</SvgYazi> : null}</G>;
        })}
        {s.rol && s.oteki.serit >= 0 && s.f < UZAK && !s.yanyol ? araba(s.oteki.serit, Math.max(16, s.f), OTEKI, 'o') : null}
        {!s.rol && s.oteki.serit >= 0 && !s.yanyol && s.f < 60 ? <G transform={`translate(${X(s.oteki.serit, 1)} ${H - 6})`}><Path d="M-22 0L0 -16 22 0Z" fill={OTEKI} stroke={r.murekkep} strokeWidth="2" /></G> : null}
        {s.yok ? null : <G>{araba(x0.current, 0, RENK, 'ben', buz)}{s.nitroT > 0 ? <Path d={`M${X(x0.current, 1) - 9} ${ben + 24}L${X(x0.current, 1)} ${H} ${X(x0.current, 1) + 9} ${ben + 24}Z`} fill={r.nar} /> : null}</G>}
      </Svg>
    </View>
  );
}
