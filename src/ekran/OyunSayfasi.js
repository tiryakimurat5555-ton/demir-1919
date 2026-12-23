// Kurallar ve masanın seçenekleri
import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, GIZLI, rotor, Sayfa, SecimSatiri, Satir, Tas, Yazi } from '../arayuz/bilesen';
import { oyunBul } from '../oyunlar';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';
import { cevrimici } from '../sunucu';
import { cal } from '../ses/ses';
import { OyunSimge } from '../arayuz/gorsel';

export const ZORLUK = [[0, 'Kolay'], [1, 'Orta'], [2, 'Zor']];
const HIZ = [['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']];
const SURE = [[0, 'Süresiz'], [30, '30 saniye'], [60, '1 dakika'], [120, '2 dakika']];
// Oyun taşları: sütun sayısı oyun sayısına uyar, sıralar dolu kalır (4 → 2 + 2, 6 → 3 + 3, 8 → 4 + 4)
export function OyunIzgara({ oyunlar, sec, eylemler }) {
  const { width } = useWindowDimensions(), n = oyunlar.length, genis = width > 600;
  const kol = genis ? 6 : n === 4 ? 2 : n % 3 === 0 && n < 7 ? 3 : 4;
  const en = Math.floor((Math.min(width, 760) - ARA.l * 2 - 10 * (kol - 1)) / kol), boy = Math.min(kol === 2 ? 116 : 104, en - 4);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: ARA.m }}>
      {oyunlar.map((o) => (
        <Pressable key={o.id} accessible accessibilityRole="button" accessibilityLabel={o.ad} onPress={() => { cal('dugme'); sec(o); }} {...rotor(eylemler ? eylemler(o) : null)} style={({ pressed }) => ({ width: en, alignItems: 'center', transform: [{ translateY: pressed ? 3 : 0 }] })}>
          <View {...GIZLI} style={{ alignItems: 'center' }}><OyunSimge o={o} boy={boy} /><Yazi boy="kucuk" agirlik="kalin" numberOfLines={2} stil={{ textAlign: 'center', marginTop: 6, ...(kol > 3 ? { fontSize: 14, lineHeight: 17, minHeight: 34 } : {}) }}>{o.ad}</Yazi></View>
        </Pressable>
      ))}
    </View>
  );
}
export const kisi = (o) => (o.enAz === o.enCok ? `${o.enAz} kişi` : `${o.enAz} ile ${o.enCok} kişi`);
export const Kurallar = ({ o }) => <>{<Yazi agirlik="kalin" stil={{ marginBottom: ARA.m }}>{`${o.ozet} ${kisi(o)}, yaklaşık ${o.sure}.`}</Yazi>}{o.kurallar.map((k, i) => <Yazi key={i} stil={{ marginBottom: ARA.m }}>{k}</Yazi>)}{(o.cesitler || []).length ? <Bolum ad="Çeşitler" stil={{ marginTop: ARA.s }}>{o.cesitler.map(([ad, m]) => <Yazi key={ad} stil={{ marginBottom: ARA.m }}><Yazi agirlik="kalin">{ad}. </Yazi>{m}</Yazi>)}</Bolum> : null}</>;
// Seçilen türde işe yaramayan seçenekler gösterilmez
export const gorunenAyarlar = (o, ayar, n) => (o.ayarlar || []).filter((s) => !s.goster || s.goster(ayar, n));
// Özet: ilk seçenek (çoğunda tür) ve yalnız değiştirilmiş olanlar
export const ayarMetni = (o, ayar, n) => gorunenAyarlar(o, ayar, n).filter((s, i) => !i || ayar[s.id] !== s.v).map((s) => `${s.ad}: ${(s.secenekler.find((x) => x[0] === ayar[s.id]) || [])[1]}`).join('. ');

// Kaç kişi oynanacağı; oyun başına hatırlanır
export function KisiSayisi({ masa, istek, hataSoyle, son }) {
  const a = useAyar(), o = oyunBul(masa.oyun);
  const insan = masa.koltuklar.filter((k) => !k.bot).length;
  if (!masa.kurucu || masa.turnuva || o.enAz === o.enCok) return null;
  const l = []; for (let n = Math.max(o.enAz, insan); n <= o.enCok; n++) l.push([n, `${n} kişi`]);
  return <SecimSatiri ad="Kaç kişi oynasın" v={masa.koltuklar.length} secenekler={l} son={son} sec={async (n) => { const y = await istek('kisi', { n, zorluk: a.zorluk }); if (!y.tamam) return hataSoyle(y.hata); ayarYaz({ kisi: { ...a.kisi, [o.id]: n } }); }} />;
}

export function Secenekler({ masa, istek, kapat, hataSoyle, bildir }) {
  const { r } = useTema();
  const o = oyunBul(masa.oyun);
  const a = useAyar();
  const suruyor = masa.durum === 'oynaniyor';
  const kurallar = masa.kurucu && !suruyor;
  const yolla = async (v) => { const y = await istek('ayarDegis', v); if (!y.tamam) hataSoyle(y.hata); };
  const oyunAyar = (id, v) => { yolla({ ayar: { [id]: v } }); ayarYaz({ oyunAyar: { ...a.oyunAyar, [o.id]: { ...masa.ayar, [id]: v } } }); };
  const satir = (ad, v, sec, degistir, acik) => (acik ? <SecimSatiri key={ad} ad={ad} v={v} secenekler={sec} sec={degistir} /> : <Satir key={ad} e={ad} yan deger={(sec.find((x) => x[0] === v) || [])[1]} />);
  return (
    <Sayfa ad={`${o.ad} seçenekleri`} geri={kapat} geriAd="Masaya dön" alt={masa.kurucu && masa.durum === 'bekliyor' ? <Tas e="Masayı kaydet" bas={async () => { const y = await istek('masaKaydet'); if (!y.tamam) return hataSoyle(y.hata); bildir('Masa kaydedildi'); }} /> : null}>
      {!masa.kurucu ? <Yazi renk={r.soluk}>{`Seçenekleri masayı kuran ${masa.kuran} değiştirebilir.`}</Yazi> : masa.turnuva ? <Yazi renk={r.soluk}>Turnuva maçında kurallar değişmez.</Yazi> : suruyor && (o.ayarlar || []).length ? <Yazi renk={r.soluk}>Oyunun kuralları oyun bitince değiştirilebilir.</Yazi> : null}
      {(o.ayarlar || []).length ? <Bolum ad="Oyun" stil={{ marginTop: ARA.s }}>{gorunenAyarlar(o, masa.ayar, masa.koltuklar.length).map((s) => satir(s.ad, masa.ayar[s.id], s.secenekler, (v) => oyunAyar(s.id, v), kurallar))}</Bolum> : null}
      <Bolum ad="Masa">
        {!suruyor ? <KisiSayisi {...{ masa, istek, hataSoyle }} /> : null}
        {cevrimici && satir('Kimler oturabilir', masa.acik, [[true, 'Herkes'], [false, 'Yalnız numarayı bilenler']], (v) => yolla({ acik: v }), kurallar)}
        {cevrimici && satir('Sıra süresi', masa.sure, SURE, (v) => yolla({ sure: v }), masa.kurucu)}
        {satir('Bilgisayarın hızı', masa.hiz, HIZ, (v) => { yolla({ hiz: v }); ayarYaz({ hiz: v }); }, masa.kurucu)}
        {masa.kurucu && !masa.turnuva ? satir('Bilgisayarın gücü', a.zorluk, ZORLUK, (v) => { yolla({ zorluk: v }); ayarYaz({ zorluk: v }); }, true) : null}
      </Bolum>
    </Sayfa>
  );
}
