// Kurallar ve masanın seçenekleri
import React, { useState } from 'react';
import { View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Sayfa, SecimSatiri, Satir, Tas, Yazi } from '../arayuz/bilesen';
import { OBEKLER, oyunBul } from '../oyunlar';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';
import { cevrimici } from '../sunucu';
import { dilKodu } from '../dil';
import { OyunSimge } from '../arayuz/gorsel';

const SURE = [[0, 'Süresiz'], [30, '30 saniye'], [60, '1 dakika'], [120, '2 dakika']];
// Kategoriler ve oyunlar her yerde alt alta listedir: önce kategori, dokununca oyunları ayrı ekranda
export function KategoriListesi({ uygun = () => true, sec }) {
  const l = OBEKLER.map(([ad, o]) => [ad, o.filter(uygun)]).filter((x) => x[1].length);
  return <View>{l.map(([ad, o], i) => <Satir key={ad} e={ad} yan deger={`${o.length} oyun`} simge={<OyunSimge o={o[0]} boy={44} />} bas={() => sec(ad)} son={i === l.length - 1} />)}</View>;
}
export function OyunListesi({ oyunlar, sec, eylemler }) {
  return <View>{oyunlar.map((o, i) => <Satir key={o.id} e={o.ad} simge={<OyunSimge o={o} boy={44} />} bas={() => sec(o)} eylemler={eylemler ? eylemler(o) : null} son={i === oyunlar.length - 1} />)}</View>;
}
export const kisi = (o) => (o.enAz === o.enCok ? `${o.enAz} kişi` : `${o.enAz} ile ${o.enCok} kişi`);
export const Kurallar = ({ o }) => <>{<Yazi agirlik="kalin" stil={{ marginBottom: ARA.m }}>{`${o.ozet} ${kisi(o)}, yaklaşık ${o.sure}.`}</Yazi>}{o.kurallar.map((k, i) => <Yazi key={i} stil={{ marginBottom: ARA.m }}>{k}</Yazi>)}{(o.cesitler || []).length ? <Bolum ad="Çeşitler" stil={{ marginTop: ARA.s }}>{o.cesitler.map(([ad, m]) => <Yazi key={ad} stil={{ marginBottom: ARA.m }}><Yazi agirlik="kalin">{ad}. </Yazi>{m}</Yazi>)}</Bolum> : null}</>;
// Seçilen türde işe yaramayan seçenekler gösterilmez
export const gorunenAyarlar = (o, ayar, n) => (o.ayarlar || []).filter((s) => !s.goster || s.goster(ayar, n, dilKodu()));
// Özet: ilk seçenek (çoğunda tür) ve yalnız değiştirilmiş olanlar
export const ayarMetni = (o, ayar, n) => { const l = gorunenAyarlar(o, ayar, n), y = kapaliSay(l, ayar); return [...l.filter((s, i) => !s.grup && (!i || ayar[s.id] !== s.v)).map((s) => `${s.ad}: ${(s.secenekler.find((x) => x[0] === ayar[s.id]) || [])[1]}`), y ? `${y} kart kapalı` : ''].filter(Boolean).join('. '); };
const kapaliSay = (l, ayar) => l.filter((s) => s.grup && ayar[s.id] === 'kapali').length;

export function Secenekler({ masa, istek, kapat, hataSoyle }) {
  const { r } = useTema();
  const o = oyunBul(masa.oyun);
  const a = useAyar();
  const suruyor = masa.durum === 'oynaniyor';
  const kurallar = masa.kurucu && !suruyor;
  const yolla = async (v) => { const y = await istek('ayarDegis', v); if (!y.tamam) hataSoyle(y.hata); };
  const oyunAyar = (id, v) => { yolla({ ayar: { [id]: v } }); ayarYaz({ oyunAyar: { ...a.oyunAyar, [o.id]: { ...masa.ayar, [id]: v } } }); };
  // Uzun ayar öbekleri (`grup`) kendi sayfasında açılır
  const [grup, setGrup] = useState(null), hepsi = gorunenAyarlar(o, masa.ayar, masa.koltuklar.length), gruplar = [...new Set(hepsi.map((s) => s.grup).filter(Boolean))];
  const satir = (ad, v, sec, degistir, acik) => (acik ? <SecimSatiri key={ad} ad={ad} v={v} secenekler={sec} sec={degistir} /> : <Satir key={ad} e={ad} yan deger={(sec.find((x) => x[0] === v) || [])[1]} />);
  const ayarlar = (l) => l.map((s) => satir(s.ad, masa.ayar[s.id], s.secenekler, (v) => oyunAyar(s.id, v), kurallar));
  if (grup) return <Sayfa key={grup} ad={grup} geri={() => setGrup(null)} geriAd="Ayarlara dön">{ayarlar(hepsi.filter((s) => s.grup === grup))}</Sayfa>;
  return (
    <Sayfa ad={`${o.ad} ayarları`} geri={kapat} geriAd="Masaya dön">
      {!masa.kurucu ? <Yazi renk={r.soluk}>{`Seçenekleri masayı kuran ${masa.kuran} değiştirebilir.`}</Yazi> : masa.turnuva ? <Yazi renk={r.soluk}>Turnuva maçında kurallar değişmez.</Yazi> : suruyor && (o.ayarlar || []).length ? <Yazi renk={r.soluk}>Oyunun kuralları oyun bitince değiştirilebilir.</Yazi> : null}
      {(o.ayarlar || []).length ? <Bolum ad="Oyun" stil={{ marginTop: ARA.s }}>{ayarlar(hepsi.filter((s) => !s.grup))}{gruplar.map((x) => { const l = hepsi.filter((s) => s.grup === x), n = kapaliSay(l, masa.ayar); return <Satir key={x} e={x} yan deger={n ? `${n} kart kapalı` : `${l.length} kart açık`} bas={() => setGrup(x)} />; })}</Bolum> : null}
      {cevrimici ? <Bolum ad="Masa">{satir('Sıra süresi', masa.sure, SURE, (v) => yolla({ sure: v }), masa.kurucu)}</Bolum> : null}
    </Sayfa>
  );
}
