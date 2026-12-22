import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Girdi, Panel, Sayfa, Secim, Tas, Yazi } from '../arayuz/bilesen';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';
import { cal } from '../ses/ses';
import { soyle, sus } from '../ses/anlatici';

export const SURUM = '1.0';
export function OyunAyarlari() {
  const a = useAyar();
  return (
    <>
      <Secim ad="Efekt sesleri" v={a.ses} secenekler={[[0, 'Kapalı'], [0.35, 'Kısık'], [0.8, 'Normal'], [1, 'Yüksek']]} sec={(ses) => { ayarYaz({ ses }); cal('zar'); }} />
      <Secim ad="Titreşim" v={a.titresim} secenekler={[[true, 'Açık'], [false, 'Kapalı']]} sec={(titresim) => ayarYaz({ titresim })} />
      <Secim ad="Anlatım" v={a.anlatim} secenekler={[['oto', Platform.OS === 'ios' ? 'VoiceOver ile' : 'TalkBack ile'], ['kendi', 'Uygulamanın sesi'], ['kapali', 'Kapalı']]} sec={(anlatim) => { sus(); ayarYaz({ anlatim }); setTimeout(() => soyle('Oyun olayları böyle okunacak'), 400); }} />
      {a.anlatim === 'kendi' ? <Secim ad="Konuşma hızı" v={a.konusma} secenekler={[[0.8, 'Yavaş'], [1, 'Normal'], [1.25, 'Hızlı'], [1.6, 'Çok hızlı']]} sec={(konusma) => { ayarYaz({ konusma }); soyle('Konuşma hızı böyle olacak', { kes: true }); }} /> : null}
      <Secim ad="Bilgisayarın oynama hızı" v={a.hiz} secenekler={[['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']]} sec={(hiz) => ayarYaz({ hiz })} />
      <Yazi boy="kucuk" stil={{ marginTop: 6 }}>Oynama hızı, yeni kurulan masalarda geçerli olur.</Yazi>
      <Secim ad="Yazı boyu" v={a.yazi} secenekler={[[1, 'Normal'], [1.18, 'Büyük'], [1.36, 'Çok büyük']]} sec={(yazi) => ayarYaz({ yazi })} />
      <Secim ad="Görünüm" v={a.tema} secenekler={[['murdum', 'Mürdüm'], ['karsit', 'Yüksek karşıtlık']]} sec={(tema) => ayarYaz({ tema })} />
    </>
  );
}

export default function Ayarlar({ geri, istek, cikildi, hataSoyle, bildir }) {
  const { r } = useTema();
  const a = useAyar();
  const [panel, setPanel] = useState(null);
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [hata, setHata] = useState('');
  const ac = (x) => { setP1(''); setP2(''); setHata(''); setPanel(x); };
  const sorun = (h) => { setHata(h); cal('hata'); soyle(h); };
  return (
    <Sayfa ad="Ayarlar" geri={geri}>
      <OyunAyarlari />
      <Bolum ad="Hesap"><View style={{ gap: ARA.s }}>
        <Tas e="Parolanı değiştir" bas={() => ac('parola')} />
        <Tas e="Çıkış yap" bas={() => ac('cikis')} />
        <Tas tehlike e="Hesabını sil" bas={() => ac('sil')} />
      </View></Bolum>
      <Bolum ad="Hakkında"><Yazi>{`Masabaşı ${SURUM}. Yapımcı: Murat. Yazı tipi Atkinson Hyperlegible Next, Braille Institute.`}</Yazi></Bolum>
      <Panel acik={panel === 'parola'} ad="Parolanı değiştir" kapat={() => ac(null)}>
        <Girdi ad="Şu anki parola" parola value={p1} onChangeText={setP1} textContentType="password" />
        <Girdi ad="Yeni parola" parola value={p2} onChangeText={setP2} textContentType="newPassword" hata={hata} />
        <Tas tur="ana" e="Parolayı değiştir" bas={async () => { const y = await istek('parola', { eski: p1, yeni: p2 }); if (!y.tamam) return sorun(y.hata); ac(null); bildir('Parolan değişti'); }} />
      </Panel>
      <Panel acik={panel === 'cikis'} ad="Çıkış yapılsın mı?" metin="Açık bir masan varsa o masadan da ayrılırsın. Hesabın ve puanların kalır." kapat={() => ac(null)}>
        <Tas tur="ana" e="Çıkış yap" bas={async () => { await istek('cikis', { belirtec: a.belirtec }); ac(null); cikildi(); }} />
      </Panel>
      <Panel acik={panel === 'sil'} ad="Hesabını sil" metin="Hesabın, puanların ve arkadaş listen kalıcı olarak silinir, geri alınamaz. Onaylamak için parolanı yaz." kapat={() => ac(null)}>
        <Girdi ad="Parola" parola value={p1} onChangeText={setP1} textContentType="password" hata={hata} />
        <Tas tehlike e="Hesabı kalıcı olarak sil" bas={async () => { const y = await istek('hesapSil', { parola: p1 }); if (!y.tamam) return sorun(y.hata); ac(null); cikildi(); }} />
      </Panel>
    </Sayfa>
  );
}
