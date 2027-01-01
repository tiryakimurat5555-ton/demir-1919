// Canlı oyun ekranlarının düğme sırası (Makinist, Son Davetli): yükseklik hep aynı, yazılar tek satıra sığacak boyda, düğmeler oyun boyunca kıpırdamaz. Patron.js'teki `sira` ile aynı görünüm.
// Düğme: [ad, işlev, basılır mı, alttaki yazı, etiket, tür, seçili mi, rotor eylemleri, yuva mı]. Yuva: adı oyun sürerken değişen düğme (eldeki kart), her ad kendi görünümünde durur (20.5)
import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { ARA } from '../arayuz/tema';
import { Tas, Yuva } from '../arayuz/bilesen';
import { useAyar } from '../arayuz/ayarlar';
import { cv } from '../dil';
const TEK = { numberOfLines: 1, maxFontSizeMultiplier: 1 };
const sar = (yuva, x) => (yuva ? <Yuva>{x}</Yuva> : x);
export function useSiralar(oran = 1) {
  const ayar = useAyar(), boyut = useWindowDimensions(), kucuk = boyut.height < 700, en = Math.min(boyut.width, 760) - ARA.l * 2, YUK = Math.round((kucuk ? 60 : 56 + 8 * Math.min(1.36, ayar.yazi)) * oran);
  const boyu = (l, i, en_, kat, n) => { const x = (en - ARA.s * (n - 1)) / n - 14, b = Math.floor(Math.min(en_ * ayar.yazi, (YUK - 24) * (i ? 0.38 : 0.45), x / (Math.max(1, ...l.map((q) => cv(String(q[i] || ' ')).length)) * kat))); return { fontSize: b, lineHeight: Math.round(b * 1.2) }; };
  const sira = (k, l, enUzun) => { const n = l.length, st = boyu(enUzun ? [...l, ...enUzun.map((x) => [x])] : l, 0, 17, 0.6, n); return <View key={k} style={{ flexDirection: 'row', gap: ARA.s, height: YUK }}>{l.map(([ad, f, on, altY, etiket, tur, secili, eylemler, yuva], i) => <View key={i} style={{ flex: 1, opacity: on ? 1 : 0.5 }}>{!String(ad).trim() ? null : sar(yuva, <Tas dolgu dar={2} e={ad} etiket={etiket} ses={null} bas={f} alt={altY || ' '} tur={tur} secili={secili} yaziP={TEK} yaziStil={st} altP={TEK} altStil={boyu([l[i]], 3, 14, 0.56, n)} eylemler={eylemler} />)}</View>)}</View>; };
  return { sira, en, YUK, kucuk };
}
