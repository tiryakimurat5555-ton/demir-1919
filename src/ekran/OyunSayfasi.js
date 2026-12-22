// Kurallar ve masanın seçenekleri
import React, { useState } from 'react';
import { View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Panel, Sayfa, SecimSatiri, Satir, Tas, Yazi } from '../arayuz/bilesen';
import { oyunBul } from '../oyunlar';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';

export const ZORLUK = [[0, 'Kolay'], [1, 'Orta'], [2, 'Zor']];
const HIZ = [['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']];
const SURE = [[0, 'Süresiz'], [30, '30 saniye'], [60, '1 dakika'], [120, '2 dakika']];
export const kisi = (o) => (o.enAz === o.enCok ? `${o.enAz} kişi` : `${o.enAz} ile ${o.enCok} kişi`);
export const Kurallar = ({ o }) => <>{<Yazi agirlik="kalin" stil={{ marginBottom: ARA.m }}>{`${o.ozet} ${kisi(o)}, yaklaşık ${o.sure}.`}</Yazi>}{o.kurallar.map((k, i) => <Yazi key={i} stil={{ marginBottom: ARA.m }}>{k}</Yazi>)}</>;
export const ayarMetni = (o, ayar) => (o.ayarlar || []).map((s) => `${s.ad}: ${(s.secenekler.find((x) => x[0] === ayar[s.id]) || [])[1]}`).join('. ');

export function Secenekler({ masa, istek, kapat, hataSoyle, bildir, ana }) {
  const { r } = useTema();
  const o = oyunBul(masa.oyun);
  const a = useAyar();
  const [kural, setKural] = useState(false);
  const suruyor = masa.durum === 'oynaniyor';
  const kurallar = masa.kurucu && !suruyor;
  const yolla = async (v) => { const y = await istek('ayarDegis', v); if (!y.tamam) hataSoyle(y.hata); };
  const oyunAyar = (id, v) => { yolla({ ayar: { [id]: v } }); ayarYaz({ oyunAyar: { ...a.oyunAyar, [o.id]: { ...masa.ayar, [id]: v } } }); };
  const satir = (ad, v, sec, degistir, acik) => (acik ? <SecimSatiri key={ad} ad={ad} v={v} secenekler={sec} sec={degistir} /> : <Satir key={ad} e={ad} yan deger={(sec.find((x) => x[0] === v) || [])[1]} />);
  return (
    <Sayfa ad={`${o.ad} seçenekleri`} geri={kapat} geriAd="Masaya dön">
      {!masa.kurucu ? <Yazi renk={r.soluk}>{`Seçenekleri masayı kuran ${masa.kuran} değiştirebilir.`}</Yazi> : suruyor && (o.ayarlar || []).length ? <Yazi renk={r.soluk}>Oyunun kuralları oyun bitince değiştirilebilir.</Yazi> : null}
      {(o.ayarlar || []).length ? <Bolum ad="Oyun" stil={{ marginTop: ARA.s }}>{o.ayarlar.map((s) => satir(s.ad, masa.ayar[s.id], s.secenekler, (v) => oyunAyar(s.id, v), kurallar))}</Bolum> : null}
      <Bolum ad="Masa">
        {satir('Kimler oturabilir', masa.acik, [[true, 'Herkes'], [false, 'Yalnız numarayı bilenler']], (v) => yolla({ acik: v }), kurallar)}
        {satir('Sıra süresi', masa.sure, SURE, (v) => yolla({ sure: v }), masa.kurucu)}
        {satir('Bilgisayarın hızı', masa.hiz, HIZ, (v) => { yolla({ hiz: v }); ayarYaz({ hiz: v }); }, masa.kurucu)}
        {!suruyor ? satir('Eklenecek bilgisayarın gücü', a.zorluk, ZORLUK, (v) => ayarYaz({ zorluk: v }), masa.kurucu) : null}
      </Bolum>
      <View style={{ gap: ARA.s, marginTop: ARA.l }}>
        <Tas e="Kuralları oku" bas={() => setKural(true)} />
        {masa.kurucu && masa.durum !== 'bitti' ? <Tas e={suruyor ? 'Masayı kaydet ve çık' : 'Masayı kaydet'} bas={async () => { const y = await istek('masaKaydet'); if (!y.tamam) return hataSoyle(y.hata); bildir('Masa kaydedildi'); if (y.veri.suruyor) ana(); }} /> : null}
      </View>
      <Panel acik={kural} ad={`${o.ad} kuralları`} kapat={() => setKural(false)} kapatAd="Kapat"><Kurallar o={o} /></Panel>
    </Sayfa>
  );
}
