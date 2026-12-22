import React, { useState } from 'react';
import { View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Panel, Satir, Sayfa, SecimSatiri, Tas, Yazi } from '../arayuz/bilesen';
import { OyunSimge } from '../arayuz/gorsel';
import { OBEKLER, obekOyunlari, oyunBul } from '../oyunlar';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';

export const ZORLUK = [[0, 'Kolay'], [1, 'Orta'], [2, 'Zor']];
export const kisi = (o) => (o.enAz === o.enCok ? `${o.enAz} kişi` : `${o.enAz} ile ${o.enCok} kişi`);
export const Kurallar = ({ o }) => o.kurallar.map((k, i) => <Yazi key={i} stil={{ marginBottom: ARA.m }}>{k}</Yazi>);

// Oyun tanıtımı ve hızlı başlatma
export function OyunSayfasi({ id, geri, git, istek, hataSoyle, masa }) {
  const { r } = useTema();
  const o = oyunBul(id);
  const a = useAyar();
  const sayilar = o.sayilar || Array.from({ length: o.enCok - o.enAz + 1 }, (_, i) => o.enAz + i);
  const [n, setN] = useState(sayilar.includes(2) ? 2 : sayilar.includes(4) ? 4 : sayilar[0]);
  const [ayar, setAyar] = useState(() => Object.fromEntries((o.ayarlar || []).map((s) => [s.id, s.v])));
  const [mesgul, setMesgul] = useState(false);
  const [kural, setKural] = useState(false);
  const kur = async (hizli) => {
    if (mesgul) return;
    setMesgul(true);
    const y = await istek('masaKur', { oyun: id, ayar, hiz: a.hiz, ...(hizli ? { bot: n - 1, zorluk: a.zorluk, acik: false } : { acik: true }) });
    setMesgul(false);
    if (!y.tamam) return hataSoyle(y.hata);
    ayarYaz({ sonOyunlar: [id, ...a.sonOyunlar.filter((x) => x !== id)].slice(0, 6) });
    git('masa');
  };
  return (
    <Sayfa ad={o.ad} geri={geri} alt={masa ? <Tas tur="ana" e={`${oyunBul(masa.oyun).ad} masana dön`} bas={() => git('masa')} /> : <>
      <Tas tur="ana" e={n === 1 ? 'Tek başına başla' : 'Bilgisayara karşı başla'} pasif={mesgul} bas={() => kur(true)} />
      <Tas e="Masa kur, oyuncu bekle" pasif={mesgul} bas={() => kur(false)} />
    </>}>
      <View style={{ flexDirection: 'row', gap: ARA.l, alignItems: 'center' }}>
        <OyunSimge o={o} boy={96} />
        <View accessible style={{ flex: 1 }}><Yazi agirlik="kalin">{o.ozet}</Yazi><Yazi renk={r.soluk} stil={{ marginTop: 4 }}>{`${kisi(o)}, yaklaşık ${o.sure}`}</Yazi></View>
      </View>
      <View style={{ marginTop: ARA.l }}>
      {sayilar.length > 1 ? <SecimSatiri ad="Kişi sayısı" v={n} secenekler={sayilar.map((x) => [x, x === 1 ? 'Tek başına' : `${x} kişi`])} sec={setN} /> : null}
      {n > 1 ? <SecimSatiri ad="Bilgisayarın gücü" v={a.zorluk} secenekler={ZORLUK} sec={(zorluk) => ayarYaz({ zorluk })} /> : null}
      {(o.ayarlar || []).map((s) => <SecimSatiri key={s.id} ad={s.ad} v={ayar[s.id]} secenekler={s.secenekler} sec={(v) => setAyar({ ...ayar, [s.id]: v })} />)}
      </View>
      <Tas stil={{ marginTop: ARA.l }} e="Nasıl oynanır" bas={() => setKural(true)} />
      <Panel acik={kural} ad={`${o.ad} nasıl oynanır`} kapat={() => setKural(false)} kapatAd="Kapat"><Kurallar o={o} /></Panel>
    </Sayfa>
  );
}

export function OyunSec({ geri, git }) {
  return <Sayfa ad="Hangi oyun?" geri={geri}>{OBEKLER.map(([id, ad]) => <Bolum key={id} ad={ad}>{obekOyunlari(id).map((o, i, l) => <Satir key={o.id} simge={<OyunSimge o={o} boy={36} />} e={o.ad} son={i === l.length - 1} bas={() => git('oyun', { id: o.id })} />)}</Bolum>)}</Sayfa>;
}
