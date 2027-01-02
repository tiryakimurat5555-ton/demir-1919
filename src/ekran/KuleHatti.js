// Kule Hattı'nın ekranı. Canlı oyun ekranı düzenindedir (TASARIM-DILI): durum kutusu, köprüler, yeri değişmeyen düğmeler. Önce karta sonra köprüye dokunulur; kart seçili değilken köprü kendini okur.
// Kart seçiminde ve deste kurmada çizimin yerinde liste durur.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { GIZLI, odakla, Panel, rotor, rotorOku, Satir, UstSerit, Yazi } from '../arayuz/bilesen';
import { ayarOku, ayarYaz, useAyar } from '../arayuz/ayarlar';
import { etk } from '../dil';
import { HAZIR, KART, NO, SAYI, SINIF, YON } from '../oyunlar/kulehattiveri';
import { kartSoz } from '../oyunlar/kulehatti';
import { kopru, okunus, olaySesi, olaySozu, onemli, sahne, sayi } from '../ses/kulehattisoz';
import { yuruyusSesi } from '../ses/kuleyuru';
import { cal, ortam } from '../ses/ses';
import { soyle } from '../ses/anlatici';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import { useSiralar } from './DugmeSirasi';
import Kopruler from './Kopruler';
const gecerliDeste = (l) => Array.isArray(l) && l.length === 8 && new Set(l).size === 8 && l.every((i) => Number.isInteger(i) && i >= 0 && i < SAYI);

export default function KuleHatti({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r, olcek } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700, ben = masa.ben;
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan'), [sec, setSec] = useState(null), [kurulan, setKurulan] = useState(() => (gecerliDeste(ayarOku().kuleDeste) ? ayarOku().kuleDeste : []));
  const d = useRef({ no: 0, onemli: 0, s: null, sec: null, yuru: null }).current, kutu = useRef(null), yolla = useCallback((g) => istek('canli', { g }), [istek]); d.sec = sec;

  useEffect(() => {
    d.yuru = yuruyusSesi(); const kapat = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return; const x = v.s, once = d.s; d.s = x; setS(x); d.yuru.durum(x); if (!once && x.faz === 'savas' && !x.bas) setSoz('Savaş sürüyor'); if (d.sec !== null && x.el && !x.el.some((q) => q[0] === d.sec)) setSec(null);
      const yeni = v.o.filter((o) => o.no > d.no); if (!yeni.length) return; d.no = yeni[yeni.length - 1].no;
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o, ben, x, once); if (a && !calan.has(a[0]) && calan.size < 6) { calan.add(a[0]); cal(a[0], a[1]); } });
      const l = yeni.map((o) => ({ m: olaySozu(o), on: onemli(o) })).filter((q) => q.m); if (!l.length) return; const m = [...new Set(l.map((q) => q.m))].join('. '), on = l.some((q) => q.on), simdi = Date.now();
      // Önemli söz öbürünü keser; art arda gelen iki önemli söz de okunur
      if (on) { const ard = simdi - d.onemli < 1400; d.onemli = simdi; setSoz(m); soyle(m, { kes: !ard }); } else { if (simdi - d.onemli > 1400) setSoz(m); soyle(m); }
    });
    odakla(kutu, 700); return () => { kapat(); d.yuru.kapat(); };
  }, [masa.id]);
  const yer = s ? sahne(s) : 'kulehatti'; useEffect(() => { ortam(yer); }, [yer, ayar.ortam]);

  const savas = !!s && s.faz === 'savas', o = s && okunus(s), tam = !o ? 'Hazırlan' : savas ? `${o.kendi}. ${o.sol}. ${o.sag}` : `${o.kendi}. ${o.deste}`, oku = () => soyle(`${tam}.`, { kes: true }), { sira } = useSiralar(kucuk ? 0.95 : 1.05);
  const okuma = !o ? null : (savas ? [['Kulelerin', o.sen], ['Rakibin kuleleri', o.rakip], ['Sol köprü', o.sol], ['Sağ köprü', o.sag], ['Elin', o.el], ['Arena kuralı', o.kural]] : [['Desten', o.deste]]).map(([e, m]) => ({ e, bas: () => rotorOku(m) }));
  const oyna = (i, l) => { const x = d.s && d.s.el ? d.s.el.findIndex((q) => q[0] === i) : -1; if (x < 0) return; setSec(null); yolla({ k: 'oyna', i: x, c: i, l }); }, secti = (i) => { const y = d.sec === i ? null : i; setSec(y); if (y !== null) cal('khsec', 0.5); };
  const yazi = (q) => (q[0] > 0 ? q[0] : 'yıkık'); let alt = null, orta = null;
  if (savas) {
    const acik = !s.bas, kop = (l) => { const a = sayi(s, 0, l), b = sayi(s, 1, l); return [`${YON.Y[l]} köprü`, () => (d.sec !== null ? oyna(d.sec, l) : soyle(`${kopru(d.s, l)}.`, { kes: true })), true, a || b ? `rakip ${a}, sen ${b}` : 'boş', `${YON.Y[l]} köprü`, sec !== null ? 'ana' : undefined]; };
    const el = s.el.map(([i, b]) => { const q = KART[i]; return [q.kisa, () => secti(i), acik && s.ix >= b, `${b} iksir`, `${q.ad}, ${b} iksir`, 'acik', sec === i, [{ e: 'Sola sür', bas: () => oyna(i, 0) }, { e: 'Sağa sür', bas: () => oyna(i, 1) }, { e: 'Ne yapar', bas: () => rotorOku(kartSoz(q)) }], true]; }), kisa = KART.slice(0, SAYI).map((q) => q.kisa).sort((a, b) => b.length - a.length).slice(0, 1);
    alt = [sira('a', [kop(0), kop(1)]), sira('b', el.slice(0, 2), kisa), sira('c', el.slice(2), kisa)];
    orta = <View {...GIZLI} style={{ flex: 1, minHeight: 60, marginVertical: ARA.s, overflow: 'hidden' }}><Kopruler s={s} secili={sec !== null} /></View>;
  } else if (s) {
    const kart = (i, bas) => <Satir key={i} e={KART[i].ad} deger={kartSoz(KART[i])} bas={bas} />, kur = (l) => { ayarYaz({ kuleDeste: l }); yolla({ k: 'deste', l }); }, bitti = s.deste.length === 8, son = ayar.kuleDeste;
    orta = <ScrollView style={{ flex: 1, marginTop: ARA.s }} contentContainerStyle={{ paddingHorizontal: ARA.l, paddingBottom: kenar.bottom + ARA.l }}>
      {s.faz === 'secim' ? (s.sec ? s.sec.map((c, i) => kart(c, () => yolla({ k: 'sec', i }))) : <Yazi>Rakibin seçiyor</Yazi>) : bitti ? <Yazi>Desten hazır, rakip bekleniyor</Yazi>
        : [gecerliDeste(son) ? <Satir key="son" e="Son desten" deger={son.map((c) => KART[c].kisa).join(', ')} bas={() => kur(son)} /> : null, <Satir key="kur" e="Kendin kur" deger={`${kurulan.length} kart seçili`} bas={() => setPanel('kur')} />, ...HAZIR.map(([ad, l]) => <Satir key={ad} e={ad} deger={l.map((x) => KART[NO[x]].kisa).join(', ')} bas={() => kur(l.map((x) => NO[x]))} />)]}
    </ScrollView>;
  }
  const grup = panel && panel.startsWith('grup:') ? panel.slice(5) : null, koy = (i) => setKurulan((l) => (l.includes(i) ? l.filter((x) => x !== i) : l.length < 8 ? [...l, i] : (hataSoyle('Destede 8 kart var, önce birini çıkar'), l)));
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Kule Hattı" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable ref={kutu} accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 6, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, height: 14 + Math.round(olcek * 92), justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.1}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{o.kendi}</Yazi> : null}
        {savas ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{`Kulelerin ${yazi(s.B[0])}, ${yazi(s.B[2])}, ${yazi(s.B[1])}`}</Yazi> : null}
      </Pressable>
      {orta || <View style={{ flex: 1 }} />}
      {alt ? <View style={{ gap: kucuk ? 5 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>{alt}</View> : null}

      <Panel acik={panel === 'kur' && !!s && s.faz === 'deste'} ad={`Deste, ${kurulan.length} kart`} kapat={() => setPanel(null)} kapatAd="Geri">
        {[<Satir key="tamam" e="Bu desteyle başla" deger={kurulan.length === 8 ? kurulan.map((c) => KART[c].kisa).join(', ') : `${8 - kurulan.length} kart daha seç`} bas={kurulan.length === 8 ? () => { setPanel(null); ayarYaz({ kuleDeste: kurulan }); yolla({ k: 'deste', l: kurulan }); } : undefined} />,
          ...Object.keys(SINIF).map((x) => <Satir key={x} e={SINIF[x]} deger={`${kurulan.filter((c) => KART[c].sinif === x).length} seçili`} bas={() => setPanel(`grup:${x}`)} />), <Satir key="bosalt" e="Hepsini çıkar" bas={() => setKurulan([])} />]}
      </Panel>
      <Panel acik={!!grup && !!s && s.faz === 'deste'} ad={grup ? SINIF[grup] : ''} kapat={() => setPanel('kur')} kapatAd="Geri">{grup ? KART.slice(0, SAYI).map((q, i) => (q.sinif === grup ? <Satir key={q.id} e={q.ad} etiket={`${kurulan.includes(i) ? 'Seçili, ' : ''}${q.ad}. ${kartSoz(q)}`} deger={`${kurulan.includes(i) ? 'Seçili. ' : ''}${kartSoz(q)}`} bas={() => koy(i)} /> : null)) : null}</Panel>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
