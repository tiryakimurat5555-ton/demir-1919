import React, { useEffect, useState } from 'react';
import { Linking, Platform } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Girdi, Panel, Sayfa, Satir, SecimSatiri, Tas, Yazi } from '../arayuz/bilesen';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';
import { cal, ortam } from '../ses/ses';
import { DIL_LISTESI, ham, useDil } from '../dil';
const ortamSus = {};
import { soyle, sus } from '../ses/anlatici';
import { cevrimici } from '../sunucu';
import { bildirimBagla, bildirimIzni, bildirimVar, cihazJetonu } from '../arayuz/telefon';

export const SURUM = '28.2';
const TURLER = [['mesaj', 'Özel mesajlar'], ['davet', 'Masa davetleri'], ['istek', 'Arkadaşlık istekleri'], ['kayit', 'Kayıtlı oyuna çağrılar']];
// Uygulama kapalıyken gelen bildirimler. İzin yoksa tek satır, varsa türler
function Bildirimler({ profil, setProfil, istek, hataSoyle, bildir }) {
  const [izin, setIzin] = useState(null);
  useEffect(() => { bildirimIzni().then(setIzin); }, []);
  if (!cevrimici || !bildirimVar || !izin || izin === 'yok') return null;
  const ac = async () => {
    if (izin === 'kapali') return Linking.openSettings().catch(() => {});
    const y = await bildirimBagla(istek, true); setIzin(await bildirimIzni());
    if (y === 'acik') bildir('Bildirimler açıldı'); else hataSoyle(y === 'kapali' ? 'Bildirimlere izin verilmedi' : 'Bildirimler açılamadı, sonra yeniden dene');
  };
  return (
    <Bolum ad="Bildirimler" stil={{ marginTop: ARA.l }}>
      {izin !== 'acik' ? <Satir son e={izin === 'kapali' ? 'Telefon ayarlarından izin ver' : 'Bildirimleri aç'} yan deger="Kapalı" bas={ac} />
        : TURLER.map(([t, ad], i) => <SecimSatiri key={t} son={i === 3} ad={ad} v={!(profil.bildirimKapali || []).includes(t)} secenekler={[[true, 'Açık'], [false, 'Kapalı']]} sec={async (acik) => { const y = await istek('bildirimAyar', { tur: t, acik }); if (!y.tamam) return hataSoyle(y.hata); setProfil(y.veri); }} />)}
    </Bolum>
  );
}
// Dil adları her dilde kendi yazılışıyla durur, çevrilmez
export function DilSatiri() {
  return <SecimSatiri son ad="Dil" v={useDil()} secenekler={DIL_LISTESI.map(([k, ad]) => [k, ham(ad)])} sec={(dil) => { ayarYaz({ dil }); setTimeout(() => soyle('Dil değişti'), 900); }} />;
}
function OyunAyarlari({ istek }) {
  const a = useAyar();
  return (
    <>
      <Bolum stil={{ marginTop: ARA.s }}><DilSatiri /></Bolum>
      <Bolum ad="Ses ve anlatım" stil={{ marginTop: ARA.s }}>
      <SecimSatiri ad="Efekt sesleri" v={a.ses} secenekler={[[0, 'Kapalı'], [0.35, 'Kısık'], [0.8, 'Normal'], [1, 'Yüksek']]} sec={(ses) => { ayarYaz({ ses }); cal('zar'); }} />
      <SecimSatiri ad="Ortam sesi" v={a.ortam} secenekler={[[0, 'Kapalı'], [0.5, 'Kısık'], [1, 'Normal']]} sec={(o) => { ayarYaz({ ortam: o }); clearTimeout(ortamSus.t); ortam('pisti'); ortamSus.t = setTimeout(() => ortam(null), 5000); }} />
      <SecimSatiri ad="Titreşim" v={a.titresim} secenekler={[[true, 'Açık'], [false, 'Kapalı']]} sec={(titresim) => ayarYaz({ titresim })} />
      <SecimSatiri ad="Oyun hızı" v={a.hiz} secenekler={[['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']]} sec={(hiz) => { ayarYaz({ hiz }); istek('ayarDegis', { hiz }); }} />
      <SecimSatiri son={a.anlatim !== 'kendi'} ad="Anlatım" v={a.anlatim} secenekler={[['oto', Platform.OS === 'ios' ? 'VoiceOver ile' : 'TalkBack ile'], ['kendi', 'Uygulamanın sesi'], ['kapali', 'Kapalı']]} sec={(anlatim) => { sus(); ayarYaz({ anlatim }); setTimeout(() => soyle('Oyun olayları böyle okunacak'), 400); }} />
      {a.anlatim === 'kendi' ? <SecimSatiri son ad="Konuşma hızı" v={a.konusma} secenekler={[[0.8, 'Yavaş'], [1, 'Normal'], [1.25, 'Hızlı'], [1.6, 'Çok hızlı']]} sec={(konusma) => { ayarYaz({ konusma }); soyle('Konuşma hızı böyle olacak', { kes: true }); }} /> : null}
      </Bolum>
      <Bolum ad="Görünüm" stil={{ marginTop: ARA.l }}>
      <SecimSatiri ad="Yazı boyu" v={a.yazi} secenekler={[[1, 'Normal'], [1.18, 'Büyük'], [1.36, 'Çok büyük']]} sec={(yazi) => ayarYaz({ yazi })} />
      <SecimSatiri son ad="Renkler" v={a.tema} secenekler={[['murdum', 'Mürdüm'], ['lacivert', 'Lacivert'], ['orman', 'Orman yeşili'], ['karsit', 'Yüksek karşıtlık']]} sec={(tema) => ayarYaz({ tema })} />
      </Bolum>
    </>
  );
}

export default function Ayarlar({ profil, setProfil, git, geri, istek, cikildi, hataSoyle, bildir }) {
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
      <OyunAyarlari istek={istek} />
      <Bildirimler {...{ profil, setProfil, istek, hataSoyle, bildir }} />
      <Bolum ad="Hesap" stil={{ marginTop: ARA.l }}>
        {cevrimici ? <SecimSatiri ad="Kimler yazabilir ve davet edebilir" v={profil.kimden} secenekler={[['herkes', 'Herkes'], ['arkadas', 'Yalnız arkadaşlarım'], ['kimse', 'Kimse']]} sec={async (kimden) => { const y = await istek('kimden', { kimden }); if (!y.tamam) return hataSoyle(y.hata); setProfil(y.veri); }} /> : null}
        <Satir e="Mail adresi" yan deger={profil.mail || 'Eklenmedi'} bas={() => { ac('mail'); setP2(profil.mail || ''); }} />
        <Satir e="Parolanı değiştir" bas={() => ac('parola')} />
        <Satir e="Çıkış yap" bas={() => ac('cikis')} />
        <Satir tehlike e="Hesabını sil" son bas={() => ac('sil')} />
      </Bolum>
      <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: ARA.m }}>{`Masabaşı ${SURUM}. Yapımcı: Murat. Yazı tipi Atkinson Hyperlegible Next, Braille Institute.`}</Yazi>
      <Panel acik={panel === 'mail'} ad="Mail adresi" metin="Parolanı unutursan yenileme kodu bu adrese gelir. Kimseye gösterilmez." kapat={() => ac(null)}>
        <Girdi ad="Mail adresi" value={p2} onChangeText={setP2} keyboardType="email-address" textContentType="emailAddress" autoComplete="email" maxLength={100} />
        <Girdi ad="Parolan" parola value={p1} onChangeText={setP1} textContentType="password" hata={hata} />
        <Tas tur="ana" e="Kaydet" bas={async () => { const y = await istek('mailDegis', { mail: p2, parola: p1 }); if (!y.tamam) return sorun(y.hata); setProfil(y.veri); ac(null); bildir(y.veri.mail ? 'Mail adresin kaydedildi' : 'Mail adresin silindi'); }} />
      </Panel>
      <Panel acik={panel === 'parola'} ad="Parolanı değiştir" kapat={() => ac(null)}>
        <Girdi ad="Şu anki parola" parola value={p1} onChangeText={setP1} textContentType="password" />
        <Girdi ad="Yeni parola" parola value={p2} onChangeText={setP2} textContentType="newPassword" hata={hata} />
        <Tas tur="ana" e="Parolayı değiştir" bas={async () => { const y = await istek('parola', { eski: p1, yeni: p2 }); if (!y.tamam) return sorun(y.hata); ac(null); bildir('Parolan değişti'); }} />
      </Panel>
      <Panel acik={panel === 'cikis'} ad="Çıkış yapılsın mı?" metin="Açık bir masan varsa o masadan da ayrılırsın. Hesabın ve puanların kalır." kapat={() => ac(null)}>
        <Tas tur="ana" e="Çıkış yap" bas={async () => { await istek('cikis', { belirtec: a.belirtec, jeton: cihazJetonu() }); ac(null); cikildi(); }} />
      </Panel>
      <Panel acik={panel === 'sil'} ad="Hesabını sil" metin="Hesabın, puanların ve arkadaş listen kalıcı olarak silinir, geri alınamaz. Onaylamak için parolanı yaz." kapat={() => ac(null)}>
        <Girdi ad="Parola" parola value={p1} onChangeText={setP1} textContentType="password" hata={hata} />
        <Tas tehlike e="Hesabı kalıcı olarak sil" bas={async () => { const y = await istek('hesapSil', { parola: p1 }); if (!y.tamam) return sorun(y.hata); ac(null); cikildi(); }} />
      </Panel>
    </Sayfa>
  );
}
