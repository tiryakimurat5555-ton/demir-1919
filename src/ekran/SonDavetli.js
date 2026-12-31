// Son Davetli'nin ekranı. Canlı oyun ekranı düzenindedir (TASARIM-DILI): durum kutusu, konak planı, yeri değişmeyen düğmeler. Toplantıda oda düğmelerinin yerinde kişiler durur.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { GIZLI, odakla, Panel, rotor, rotorOku, Satir, UstSerit, Yazi } from '../arayuz/bilesen';
import { useAyar } from '../arayuz/ayarlar';
import { etk } from '../dil';
import { GOREV, ISLEV, IZ, KISA, ODA, ROL, YONTEM } from '../oyunlar/davetliveri';
import { durumu, kisiSoz, okunus, olaySesi, olaySozu, onemli, sahne, seslik } from '../ses/davetlisoz';
import { cal, ortam } from '../ses/ses';
import { soyle } from '../ses/anlatici';
import { sunucu } from '../sunucu';
import { UygulamaMenusu } from './Menu';
import { useSiralar } from './DugmeSirasi';
import Konak from './Konak';

export default function SonDavetli({ masa, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r, olcek } = useTema(), kenar = useSafeAreaInsets(), ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700, ben = masa.ben;
  const [s, setS] = useState(null), [panel, setPanel] = useState(null), [soz, setSoz] = useState('Hazırlan'), [sec, setSec] = useState(null);
  const d = useRef({ no: 0, onemli: 0, s: null }).current, kutu = useRef(null), yolla = useCallback((g) => istek('canli', { g }), [istek]), adlar = useRef(null); adlar.current = masa.koltuklar.map((q) => q.ad); const A = useCallback((k) => (k < 0 ? 'Biri' : k === ben ? 'Sen' : adlar.current[k]), [ben]);

  useEffect(() => {
    const kapat = sunucu().dinle((tur, v) => {
      if (tur !== 'canli' || !v || v.id !== masa.id) return; const x = v.s, once = d.s; d.s = x; setS(x); if (once && once.faz !== x.faz) setSec(null); if (!once && x.t > 9) setSoz(x.faz === 'toplanti' ? 'Toplantı sürüyor' : okunus(x, A).burada); // oyuna sonradan dönen
      const yeni = v.o.filter((o) => o.no > d.no); if (!yeni.length) return; d.no = yeni[yeni.length - 1].no;
      const calan = new Set(); yeni.forEach((o) => { const a = olaySesi(o); if (a && !calan.has(a) && calan.size < 5) { calan.add(a); cal(a, seslik(o, ben)); } });
      const l = yeni.map((o) => ({ m: olaySozu(o, A, ben), on: onemli(o) })).filter((q) => q.m); if (!l.length) return; const m = [...new Set(l.map((q) => q.m))].join('. '), on = l.some((q) => q.on), simdi = Date.now();
      // Önemli söz öbürünü keser; önemli iki söz art arda gelirse ikisi de okunur
      if (on) { const ard = simdi - d.onemli < 1500; d.onemli = simdi; setSoz(m); soyle(m, { kes: !ard }); } else { if (simdi - d.onemli > 1500) setSoz(m); soyle(m); }
    });
    odakla(kutu, 700); return kapat;
  }, [masa.id]);
  const yer = s ? sahne(s) : 'davetli'; useEffect(() => { ortam(yer); }, [yer, ayar.ortam]);

  const o = s && okunus(s, A), T = s && s.T, tam = !o ? 'Hazırlan' : T ? `Toplantı, ${o.toplanti}` : `${o.kendi}. ${o.burada}. Görev: ${o.gorev}`, oku = () => soyle(`${tam}.`, { kes: true }), { sira } = useSiralar(kucuk ? 0.86 : 0.92);
  const okuma = o ? [['Odadakiler', o.burada], ['Görevin', o.gorev], ['Üstündeki izler', o.iz], ['Konağın durumu', o.konak], ['Rolün', o.rol]].map(([e, m]) => ({ e, bas: () => rotorOku(m) })) : null, kapat = () => { setPanel(null); setSec(null); }; let alt = null;
  const yap = (g) => { kapat(); yolla(g); }, soyleS = (g) => yap({ k: 'soz', ...g });
  if (s) {
    const ac = s.faz === 'kesif' && s.can && !s.gec, R = ROL[s.r], kisi = Array.from({ length: 8 }, (_, j) => (j < s.n ? j : null)), bos = [' ', undefined, false, ' ', ' '];
    const od = (i) => { const bu = i === s.o, gor = s.g && GOREV[s.g][0] === i, y = bu ? 'buradasın' : s.gec && s.gec[0] === i ? 'yoldasın' : gor ? 'görev' : ' '; return [KISA[i], () => yolla({ k: 'git', o: i }), s.faz === 'kesif' && !bu && !s.gec, y, `${ODA[i].ad}${y !== ' ' ? `, ${y}` : ''}`, undefined, bu]; };
    const ki = (j) => { if (j === null) return bos; const du = durumu(s, j, A), oy = T.oyv.includes(j); return [j === ben ? 'Sen' : A(j), () => { setSec({ j }); setPanel('kisi'); }, s.can && !s.sus && !s.bil[j] && j !== ben, s.bil[j] ? du.split(',')[0] : T.oy === j ? 'oyun' : oy ? 'oy verdi' : ' ', `${j === ben ? 'Sen' : A(j)}${s.bil[j] ? `, ${du}` : T.oy === j ? ', oyun' : oy ? ', oy verdi' : ''}`, undefined, T.oy === j]; };
    const fo = (q, i) => { if (!q) return ['Yolda', undefined, false, ' ', 'Yolda']; const [f, bek, izin] = q, ad = ISLEV[f][0], y = s.is && s.is[0] === f ? 'sürüyor' : !izin ? 'yapamazsın' : bek ? `${bek} saniye` : 'hazır'; return [ad, () => yolla({ k: 'is', f }), ac && !!izin && !bek && !s.is, y, `${ad}, ${izin && bek ? 'bekliyor' : y}`]; };
    const gy = s.g ? (GOREV[s.g][0] === s.o ? (s.is ? 'sürüyor' : 'başlat') : KISA[GOREV[s.g][0]]) : s.gb > 0 ? `${s.gb} saniye` : 'bitti', gAd = 'Görev', yHaz = ac && !!R[2] && s.bek <= 0 && s.hak !== 0, hedefli = ['kisi', 'oda', 'odada', 'hedef'].includes(R[5]);
    alt = T ? [sira('a', kisi.slice(0, 4).map(ki), adlar.current), sira('b', kisi.slice(4).map(ki), adlar.current),
      sira('c', [['Neredeydim', () => setPanel('nerede'), s.can && !s.sus && T.say < 3, `${3 - T.say} söz`, `Neredeydim, ${3 - T.say} söz hakkın var`], ['Atmayalım', () => soyleS({ x: 'bos' }), s.can && !s.sus && T.say < 3, ' ', 'Kimseyi atmayalım de']]), sira('d', [['Boş oy', () => yolla({ k: 'oy', h: -1 }), s.can && !s.sus && T.oy === undefined, T.oy === -1 ? 'oyun' : ' ', T.oy === -1 ? 'Boş oy, oyun' : 'Boş oy ver', 'ana']]),
      sira('e', [['Konuşulanlar', () => setPanel('sozler'), true, `${T.soz.length} söz`, `Konuşulanlar, ${T.soz.length} söz`], ['Defterin', () => setPanel('defter'), true, `${s.not.length} not`, `Defterin, ${s.not.length} not`]])]
      : [sira('a', [0, 1, 2, 3].map(od), KISA), sira('b', [4, 5, 6, 7].map(od), KISA), sira('c', [0, 1, 2].map((i) => fo(s.F[i], i))),
        sira('d', [[gAd, () => yolla({ k: 'gorev' }), s.faz === 'kesif' && !!s.g && !s.gec && !s.is, gy, `Görev: ${s.g ? o.gorev : s.gb > 0 ? 'bekliyor' : gy}${s.g && s.is ? ', sürüyor' : ''}`, 'ana'], R[2] ? [R[2], () => (hedefli ? setPanel('yetenek') : yolla({ k: 'yet' })), yHaz, s.hak > 0 ? `${o.bek}, ${s.hak} hak` : o.bek, `${R[2]}, ${s.bek > 0 && s.hak !== 0 ? 'bekliyor' : o.bek}${s.hak > 0 ? `, ${s.hak} hakkın var` : ''}`, 'ana'] : ['Yetenek', undefined, false, 'yok', 'Yeteneğin yok'], ['Bildir', () => yolla({ k: 'bildir' }), ac && s.C.length > 0, s.C.length ? 'ceset var' : 'ceset yok', s.C.length ? 'Cesedi bildir' : 'Bildir, ceset yok', s.C.length ? 'ana' : undefined]]),
        sira('e', [['Kişiler', () => setPanel('kisiler'), true, s.kr > 0 ? 'karanlık' : `${s.sayi} kişi burada`, `Kişiler, ${s.kr > 0 ? 'karanlık' : `${s.sayi} kişi burada`}`], ['Defterin', () => setPanel('defter'), true, `${s.not.length} not`, `Defterin, ${s.not.length} not`]])];
  }
  const adi = sec && sec.j !== undefined ? A(sec.j) : '', kalan = s ? Array.from({ length: s.n }, (_, j) => j).filter((j) => j !== ben && !s.bil[j]) : [], R = s && ROL[s.r], yakin = s ? (s.kr > 0 ? [] : s.l.map((x) => x[0])) : [];
  const avlar = s && R[5] === 'hedef' ? yakin.filter((j) => j === s.hedef) : yakin.filter((j) => !s.ekip.some((x) => x[0] === j));
  return (
    <View onMagicTap={oku} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad="Son Davetli" {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Pressable ref={kutu} accessible accessibilityRole="button" {...etk(tam)} onPress={oku} {...rotor(okuma)} style={{ marginHorizontal: ARA.l, paddingVertical: 6, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, height: 14 + Math.round(olcek * 92), justifyContent: 'center' }}>
        <Yazi agirlik="agir" numberOfLines={2} maxFontSizeMultiplier={1.1}>{soz}</Yazi>
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{T ? `Toplantı, ${o.toplanti}` : o.kendi}</Yazi> : null}
        {o ? <Yazi boy="kucuk" numberOfLines={1} maxFontSizeMultiplier={1.1}>{T ? (s.sus ? 'Susturuldun' : !s.can ? 'Hayaletsin' : `${3 - T.say} söz hakkın var`) : s.zeh ? `Zehirlendin, ${s.zeh} saniye` : s.can || s.g ? `Görev: ${o.gorev}` : 'Görevlerin bitti'}</Yazi> : null}
      </Pressable>
      <View {...GIZLI} style={{ flex: 1, minHeight: 60, marginVertical: ARA.s, overflow: 'hidden' }}>{s ? <Konak s={s} A={(k) => adlar.current[k]} /> : null}</View>
      <View style={{ gap: kucuk ? 5 : ARA.s, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, kucuk ? 6 : ARA.m) }}>{alt}</View>

      <Panel acik={panel === 'kisiler' && !!s && !T} ad="Kişiler" kapat={kapat} kapatAd="Kapat">{s ? Array.from({ length: s.n }, (_, j) => j).map((j) => { const b = s.l.find((x) => x[0] === j); return <Satir key={j} e={j === ben ? 'Sen' : A(j)} deger={(b && !s.bil[j] ? kisiSoz(b, () => 'bu odada') : j === ben ? '' : durumu(s, j, A)) || undefined} />; }) : null}</Panel>
      <Panel acik={panel === 'defter' && !!s} ad="Defterin" kapat={kapat} kapatAd="Kapat">{s ? [<Satir key="rol" e="Rolün" deger={o.rol} />, <Satir key="konak" e="Konağın durumu" deger={o.konak} />, <Satir key="iz" e="Üstündeki izler" deger={o.iz} />, ...s.not.slice().reverse().map(([t, kod, p], i) => <Satir key={`${t}${kod}`} e={olaySozu({ kod, p }, A, ben)} deger={`${Math.max(0, s.t - t)} saniye önce`} />)] : null}</Panel>
      <Panel acik={panel === 'yetenek' && !!s && !T} ad={R ? R[2] : ''} kapat={kapat}>
        {!s ? null : R[5] === 'oda' ? ODA.map((q, i) => <Satir key={q.id} e={q.ad} bas={() => yap({ k: 'yet', h: i })} />) : R[5] === 'kisi' ? kalan.map((j) => <Satir key={j} e={A(j)} deger={durumu(s, j, A) || undefined} bas={() => yap({ k: 'yet', h: j })} />)
          : s.kr > 0 && s.sayi ? [<Satir key="kr" e="Karanlıktaki kişi" bas={() => yap({ k: 'yet', h: -1 })} />] : avlar.length ? avlar.flatMap((j) => (R[5] === 'hedef' ? [<Satir key={j} e={A(j)} bas={() => yap({ k: 'yet', h: j })} />] : Object.keys(YONTEM).filter((y) => y !== 'zehir' || s.zhaz).map((y) => <Satir key={`${j}${y}`} e={`${A(j)}, ${YONTEM[y].toLocaleLowerCase('tr')}`} bas={() => yap({ k: 'yet', h: j, y })} />))) : <Yazi>Bu odada kimse yok</Yazi>}
      </Panel>
      <Panel acik={panel === 'kisi' && !!T && !!sec} ad={sec && sec.x === 'gordum' ? `${adi}, hangi odada?` : sec && sec.x === 'iz' ? `${adi}, hangi iz?` : adi} kapat={kapat}>
        {!sec || !T ? null : sec.x === 'gordum' ? ODA.map((q, i) => <Satir key={q.id} e={q.ad} bas={() => soyleS({ x: 'gordum', j: sec.j, o: i })} />) : sec.x === 'iz' ? Object.keys(IZ).map((z) => <Satir key={z} e={IZ[z][0].toLocaleUpperCase('tr') + IZ[z].slice(1)} bas={() => soyleS({ x: 'iz', j: sec.j, z })} />)
          : [T.oy === undefined && <Satir key="oy" e="Oyunu ver" bas={() => yap({ k: 'oy', h: sec.j })} />, ...(T.say < 3 ? [['suphe', 'Şüphelim bu'], ['katil', 'Katil bu, gözümle gördüm'], ['temiz', 'Temiz']].map(([x, e]) => <Satir key={x} e={e} bas={() => soyleS({ x, j: sec.j })} />) : []), T.say < 3 && <Satir key="g" e="Bir odada gördüm" bas={() => setSec({ j: sec.j, x: 'gordum' })} />, T.say < 3 && <Satir key="i" e="Üstünde iz vardı" bas={() => setSec({ j: sec.j, x: 'iz' })} />]}
      </Panel>
      <Panel acik={panel === 'nerede' && !!T} ad="Neredeydin?" kapat={kapat}>{ODA.map((q, i) => <Satir key={q.id} e={q.ad} bas={() => soyleS({ x: 'oda', o: i })} />)}</Panel>
      <Panel acik={panel === 'sozler' && !!T} ad="Konuşulanlar" kapat={kapat} kapatAd="Kapat">{T ? [<Satir key="r" e={olaySozu({ kod: 'toplanti', p: T.r }, A, ben)} />, ...T.soz.map((q, i) => <Satir key={i} e={olaySozu({ kod: 'soz', p: q }, A, ben)} />), T.soz.length ? null : <Yazi key="y">Daha kimse konuşmadı</Yazi>] : null}</Panel>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
