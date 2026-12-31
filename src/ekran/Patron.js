// Patron Avı'nın ekranı. Düzen Canli.js ile aynıdır (TASARIM-DILI "Canlı oyun ekranı"): durum kutusu, doğrudan dokunma alanı, yeri değişmeyen düğmeler.
// Bina listeden seçilir, alan düğmeleri seçili binaya aittir: ekipte dokununca yürünür, mafyada alan seçilir, teknoloji ve "Git" o alana işler. Alanda dokunmak ateş, yana çekmek hedef, aşağı siper, yukarı kalkan (mafyada silah).
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { odakla, Panel, rotor, rotorOku, Satir, Tas, UstSerit, Yazi } from '../arayuz/bilesen';
import { useAyar } from '../arayuz/ayarlar';
import { cv, etk } from '../dil';
import { ALAN, BINA, DUYURU, ESYA, hedefSoz, SILAH, TEKNO, yerSoz } from '../oyunlar/patronveri';
import { adimSesi, binaSoz, duvarSoz, okunus, olaySesi, olaySozu, sahne, seslik, uzakSoz } from '../ses/patronsoz';
import { cal, ortam } from '../ses/ses';
import { dongu } from '../ses/surus';
import { soyle } from '../ses/anlatici';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import Sehir from './Sehir';

export default function Patron({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r, olcek } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700, ben = masa.ben;
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan'), [im, setIm] = useState([0, 0]);
  const d = useRef({ no: 0, onemli: 0, s: null, im: [0, 0], b: null }).current, alan = useRef(null);
  const imle = useCallback((b, a) => { d.im = [b, a]; setIm([b, a]); }, []), yolla = useCallback((g) => istek('canli', { g }), [istek]);

  useEffect(() => {
    const kapat = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return; const x = v.s, y = x.ben, su = y.yol ? y.yol[0] : y.b; d.s = x; setS(x); if (su !== d.b && su >= 0 && (x.w === 'e' || d.b === null)) imle(su, Math.max(0, y.yol ? y.yol[1] : y.a)); d.b = su;
      const yeni = v.o.filter((o) => o.no > d.no); if (!yeni.length) return; d.no = yeni[yeni.length - 1].no;
      yeni.forEach((o) => { if (o.p && o.p.k === ben && (o.kod === 'arac' || o.kod === 'tunel')) d[o.kod] = true; });
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o); if (a && !calan.has(a) && calan.size < 5) { calan.add(a); cal(a, seslik(o, ben)); } });
      const l = yeni.map((o) => ({ m: olaySozu(o, ben, x.w), on: DUYURU[o.kod] && DUYURU[o.kod].on })).filter((q) => q.m), on = l.filter((q) => q.on);
      if (on.length) { const m = [...new Set(on.map((q) => q.m))].join('. '); d.onemli = Date.now(); setSoz(m); soyle(m, { kes: true }); } else if (l.length && Date.now() - d.onemli > 1200) { const m = l.map((q) => q.m).join('. '); setSoz(m); soyle(m); }
    });
    odakla(alan, 700); return kapat;
  }, [masa.id, ben]);
  // Adımlar yol boyunca sürer, varınca ya da siper alınca susar
  if (s && !s.ben.yol) d.arac = d.tunel = false;
  const adim = s ? adimSesi(s, d.arac, d.tunel) : null, adimAd = adim && adim[0], adimHiz = adim ? adim[1] : 1;
  useEffect(() => { if (!adimAd) return; const p = dongu(adimAd, true); p.ayarla(adimHiz, 0.6); return () => p.kapat(); }, [adimAd, adimHiz]);
  const yer = s ? sahne(s) : 'patron'; useEffect(() => { ortam(yer); }, [yer, ayar.ortam]);

  const el = useMemo(() => {
    let oldu = false; const mafya = () => d.s && d.s.w === 'm';
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false, onPanResponderGrant: () => { oldu = false; },
      onPanResponderMove: (_, g) => { if (oldu || Math.max(Math.abs(g.dx), Math.abs(g.dy)) < 28) return; oldu = true; if (Math.abs(g.dx) > Math.abs(g.dy)) yolla({ k: 'hedef', y: g.dx < 0 ? -1 : 1 }); else yolla({ k: g.dy > 0 ? 'siper' : mafya() ? 'silah' : 'kalkan' }); },
      onPanResponderRelease: () => { if (!oldu) yolla({ k: 'ates' }); },
    });
  }, [yolla]);

  const o = s && okunus(s), tam = o ? [o.kendi, o.silah, o.cevre, o.iz].join('. ') : 'Hazırlan', oku = () => soyle(`${tam}.`, { kes: true });
  const okuma = o ? [['Çevrendekiler', o.cevre], [s.w === 'e' ? 'Patronun izi' : 'Ekibin yeri', o.iz], ['Bulunduğun bina', o.bina], ...(o.takim ? [['Takımın', o.takim]] : []), ['Kalan süre', o.sure]].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null;
  const ios = Platform.OS === 'ios', android = Platform.OS === 'android', en = Math.min(boyut.width, 760) - ARA.l * 2, b = s && s.ben, hazir = !!s && s.t >= 0, ayakta = hazir && b.can > 0, e = s && s.w === 'e', [ib, ia] = im;
  // l: [ad, işlev, basılır mı, alttaki yazı, etiket, tür, durum]
  // Yazılar tek satıra sığacak boyda, sıraların yüksekliği hep aynıdır; düğmeler oyun boyunca kıpırdamaz
  const YUK = kucuk ? 60 : Math.round(56 + 8 * Math.min(1.36, ayar.yazi)), boyu = (l, i, en_, kat) => { const x = (en - ARA.s * (l.length - 1)) / l.length - 14, n = Math.floor(Math.min(en_ * ayar.yazi, (YUK - 24) * (i ? 0.38 : 0.45), x / (Math.max(...l.map((q) => cv(String(q[i] || ' ')).length)) * kat))); return { fontSize: n, lineHeight: Math.round(n * 1.2) }; }, TEK = { numberOfLines: 1, maxFontSizeMultiplier: 1 };
  const sira = (k, l) => { const st = boyu(k === 'd' ? [...l.slice(1), ['Ateşi kes']] : l, 0, 17, 0.6), sa = l.map((q) => boyu(l.map((z) => (z === q ? q : ['', 0, 0, ''])), 3, 14, 0.56)); return <View key={k} style={{ flexDirection: 'row', gap: ARA.s, height: YUK }}>{l.map(([ad, f, on, altY, etiket, tur, durum], i) => <View key={i} style={{ flex: 1, opacity: on ? 1 : 0.5 }}><Tas dolgu dar={2} e={ad} etiket={etiket} ses={null} bas={f} alt={altY || ' '} tur={tur} secili={durum} yaziP={TEK} yaziStil={st} altP={TEK} altStil={sa[i]} /></View>)}</View>; };
  let alt = null;
  if (s) {
    const h = s.hl.find((x) => x[0] === b.h), hs = h ? hedefSoz(h.slice(1), b.b) : 'yok', B = s.B[ib], S = SILAH[b.sil], es = b.es ? `${ESYA[b.es[0]][0]} ${b.es[1]}` : 'yok', yol = b.yol;
    const alanlar = ALAN.map((ad, a) => { const burada = !yol && b.b === ib && b.a === a, gider = yol && yol[0] === ib && yol[1] === a, acik = B[6].includes(a), hal = burada ? 'buradasın' : gider ? `${Math.ceil(yol[2])} saniye` : !acik ? 'kapalı' : duvarSoz(B[0][a]);
      return [ad, () => (e ? yolla({ k: 'git', b: ib, a }) : (imle(ib, a), cal('pvhedef', 0.7), soyle(`${yerSoz(ib, a)}, ${duvarSoz(B[0][a])}${B[4] && B[4][a] ? ', mayınlı' : ''}`, { kes: true }))), hazir && (!e || (ayakta && acik && !burada)), hal, [!e && ia === a ? `Seçili, ${ad}` : ad, burada ? 'buradasın' : !acik ? `kapalı, duvar ${duvarSoz(B[0][a])}` : `duvar ${duvarSoz(B[0][a])}`, B[4] && B[4][a] ? 'mayınlı' : null].filter(Boolean).join(', '), undefined, !e && ia === a]; });
    const ust = sira('a', [['Bina', () => setPanel('binalar'), hazir, BINA[ib].ad, `Bina, ${BINA[ib].ad}`], ['Hedef', () => yolla({ k: 'hedef', y: 1 }), ayakta && s.hl.length > 0, hs, `Hedef, ${hs}`], ...(s.n > 2 ? [['Sinyal', () => yolla({ k: 'sinyal' }), ayakta, `${s.es.length + 1} kişi`, 'Takım sinyali']] : [])]);
    const ates = [b.ates ? 'Ateşi kes' : 'Ateş', () => yolla({ k: 'ates' }), ayakta && !yol && !b.ks, b.dol ? 'şarjör' : S.yedek ? 'yedek' : e ? `${S.ad} ${b.mer}` : `${b.mer} mermi`, b.ates ? 'Ateşi kes' : `Ateş, ${hs}`, 'ana'], siper = [b.siper ? 'Çık' : 'Siper', () => yolla({ k: 'siper' }), ayakta && !b.ks && (b.b >= 0 || !!yol), b.siper ? 'siperde' : 'açıkta', b.siper ? 'Siperden çık' : 'Siper al'];
    const silah = ['Silah', () => yolla({ k: 'silah' }), ayakta, S.yedek ? 'yedek' : `${b.sar} şarjör`, `Silah değiştir, ${S.ad}`], esya = ['Eşya', () => yolla({ k: 'esya' }), ayakta && !!b.es, es, `Eşya değiştir, ${es}`], at = ['At', () => yolla({ k: 'at', b: ib }), ayakta && !!b.es && b.es[1] > 0, es, b.es ? `Kullan, ${es}` : 'Eşyan yok'];
    if (e) alt = [ust, sira('b', alanlar), sira('c', [siper, ['Kalkan', () => yolla({ k: 'kalkan' }), ayakta && !b.kb && (b.kh > 0 || b.ks > 0), b.ks ? `${Math.ceil(b.ks)} saniye` : b.kb ? `${b.kb} saniye` : `${b.kh} hak`], silah, esya]), sira('d', [ates, at])];
    else { const uz = b.b === ib ? '2,5 saniye' : s.kacis && !b.kac ? `${s.kacis === 'tunel' ? 'Tünel' : 'Araç'}, 5,5 saniye` : b.b >= 0 ? 'yürüyerek' : ' ';
      alt = [ust, sira('b', alanlar), sira('c', [...s.tek.map(([id, bek, n], i) => [TEKNO[id][0], () => yolla({ k: 'tek', i, b: ib, a: ia }), hazir && !bek && (!TEKNO[id][2] || n > 0), bek ? `${bek} saniye` : TEKNO[id][2] ? `${n} tane` : 'hazır', `${TEKNO[id][0]}, ${bek ? `${bek} saniye sonra` : yerSoz(ib, ia)}`]), siper, ['Git', () => yolla({ k: 'git', b: ib, a: ia }), ayakta && !yol, uz, `Git, ${yerSoz(ib, ia)}, ${uz}`]]), sira('d', [ates, silah, esya, at])]; }
  }
  const sirali = s ? BINA.map((_, i) => i).sort((x, y) => s.yer[x][0] - s.yer[y][0] || s.yer[x][1] - s.yer[y][1]) : [];
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Patron Avı" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 8, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, height: 18 + Math.round(olcek * 88), justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.1}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.kendi}</Yazi> : null}
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.sure}</Yazi> : null}
      </Pressable>
      <View ref={alan} {...el.panHandlers} accessible {...etk('Çatışma alanı')} {...(ios ? { accessibilityRole: 'allowsDirectInteraction' } : android ? { accessibilityRole: 'adjustable', accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }], onAccessibilityAction: (x) => { const q = x.nativeEvent.actionName; yolla(q === 'increment' ? { k: 'hedef', y: 1 } : q === 'decrement' ? { k: 'hedef', y: -1 } : { k: 'ates' }); } } : null)} style={{ flex: 1, minHeight: 100, marginVertical: ARA.s, overflow: 'hidden' }}>
        {s ? <Sehir s={s} im={im} /> : null}
      </View>
      <View style={{ gap: kucuk ? 6 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>{alt}</View>
      <Panel acik={panel === 'binalar'} ad="Binalar" kapat={() => setPanel(null)} kapatAd="Oyuna dön">
        {s ? sirali.map((i) => <Satir key={i} e={ib === i ? `Seçili, ${BINA[i].ad}` : BINA[i].ad} deger={`${uzakSoz(s, i)}, ${binaSoz(s, i)}`} bas={() => { setPanel(null); imle(i, 0); setTimeout(() => soyle(`${BINA[i].ad} seçildi`, { kes: true }), 500); }} />) : null}
      </Panel>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
