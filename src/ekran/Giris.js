import React, { useRef, useState } from 'react';
import { ScrollView, View, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { Girdi, Logo, odakla, Tas, Yazi } from '../arayuz/bilesen';
import { cal } from '../ses/ses';
import { soyle } from '../ses/anlatici';

export default function Giris({ istek, girildi }) {
  const { r } = useTema();
  const kenar = useSafeAreaInsets();
  const [kip, setKip] = useState('sec'); // sec | kayit | giris | unuttum | kod
  const [ad, setAd] = useState('');
  const [p, setP] = useState('');
  const [p2, setP2] = useState('');
  const [mail, setMail] = useState('');
  const [talep, setTalep] = useState(null);
  const [kod, setKod] = useState('');
  const [hata, setHata] = useState('');
  const [mesgul, setMesgul] = useState(false);
  const bas = useRef(null), pr = useRef(null), pr2 = useRef(null);
  const git = (k) => { setKip(k); setHata(''); setP(''); setP2(''); setKod(''); odakla(bas); };
  const sorun = (h) => { setHata(h); cal('hata'); soyle(h); };
  const gonder = async () => {
    if (mesgul) return;
    if (kip === 'kayit' && p !== p2) return sorun('İki parola aynı değil.');
    setMesgul(true);
    if (kip === 'unuttum') {
      const y = await istek('parolaKodu', { kim: ad.trim() });
      setMesgul(false);
      if (!y.tamam) return sorun(y.hata);
      setTalep(y.veri.talep); return git('kod');
    }
    const y = kip === 'kod' ? await istek('parolaSifirla', { talep, kod, yeni: p }) : await istek(kip, { ad: ad.trim(), parola: p, mail: kip === 'kayit' ? mail : undefined });
    setMesgul(false);
    if (!y.tamam) return sorun(y.hata);
    girildi(y.veri, kip === 'kayit');
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: r.zemin }} onAccessibilityEscape={kip === 'sec' ? undefined : () => git(kip === 'kod' ? 'unuttum' : kip === 'unuttum' ? 'giris' : 'sec')}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, justifyContent: kip === 'sec' ? 'space-between' : 'flex-start', paddingTop: kenar.top + ARA.xl, paddingBottom: kenar.bottom + ARA.xl, paddingHorizontal: ARA.xl }}>
        {kip === 'sec' ? <>
          <View style={{ paddingTop: 40 }}>
            <Logo boy={116} />
            <Yazi ref={bas} boy="dev" agirlik="agir" baslik stil={{ marginTop: ARA.xl }}>Masabaşı</Yazi>
            <Yazi boy="orta" stil={{ marginTop: ARA.s }}>Kart, taş, zar ve tahta oyunları. Otur, dinle, oyna.</Yazi>
          </View>
          <View style={{ gap: ARA.m, marginTop: 40 }}>
            <Tas tur="ana" e="Hesap oluştur" bas={() => git('kayit')} />
            <Tas e="Giriş yap" bas={() => git('giris')} />
          </View>
        </> : kip === 'unuttum' || kip === 'kod' ? <>
          <Yazi ref={bas} boy="dev" agirlik="agir" baslik>{kip === 'kod' ? 'Kodu yaz' : 'Parolanı yenile'}</Yazi>
          <Yazi stil={{ marginTop: ARA.m }}>{kip === 'kod' ? 'Hesabında kayıtlı mail adresine altı rakamlı bir kod gönderdik. Gelmediyse gereksiz posta klasörüne de bak. Kod 15 dakika geçerli.' : 'Hesabına mail adresi eklediysen oraya bir kod göndeririz.'}</Yazi>
          {kip === 'unuttum' ? <Girdi key="kim" ad="Kullanıcı adı ya da mail adresi" value={ad} onChangeText={setAd} keyboardType="email-address" maxLength={100} returnKeyType="send" onSubmitEditing={gonder} /> : <>
            <Girdi key="kod" ad="Maildeki kod" value={kod} onChangeText={setKod} keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="one-time-code" maxLength={8} />
            <Girdi key="yeni" ad="Yeni parola" parola value={p} onChangeText={setP} textContentType="newPassword" autoComplete="new-password" returnKeyType="go" onSubmitEditing={gonder} />
          </>}
          {hata ? <Yazi renk={r.nar} agirlik="kalin" stil={{ marginTop: ARA.l }}>{hata}</Yazi> : null}
          <View style={{ gap: ARA.m, marginTop: ARA.xl }}>
            <Tas tur="ana" e={kip === 'kod' ? 'Parolayı değiştir ve gir' : 'Kod gönder'} pasif={mesgul} bas={gonder} />
            <Tas e="Geri" bas={() => git(kip === 'kod' ? 'unuttum' : 'giris')} />
          </View>
        </> : <>
          <Yazi ref={bas} boy="dev" agirlik="agir" baslik>{kip === 'kayit' ? 'Hesap oluştur' : 'Giriş yap'}</Yazi>
          <Girdi ad="Kullanıcı adı" value={ad} onChangeText={setAd} textContentType="username" autoComplete="username" returnKeyType="next" maxLength={16} submitBehavior="submit" onSubmitEditing={() => pr.current && pr.current.focus()} />
          {kip === 'kayit' ? <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: 6 }}>3 ile 16 karakter. Harf, rakam, tire ve alt çizgi.</Yazi> : null}
          <Girdi ref={pr} ad="Parola" parola value={p} onChangeText={setP} textContentType={kip === 'kayit' ? 'newPassword' : 'password'} autoComplete={kip === 'kayit' ? 'new-password' : 'current-password'} returnKeyType={kip === 'kayit' ? 'next' : 'go'} submitBehavior="submit" onSubmitEditing={() => (kip === 'kayit' ? pr2.current && pr2.current.focus() : gonder())} />
          {kip === 'kayit' ? <>
            <Yazi boy="kucuk" renk={r.soluk}>En az 6 karakter.</Yazi>
            <Girdi ref={pr2} ad="Parola, yeniden" parola gostersiz value={p2} onChangeText={setP2} textContentType="newPassword" returnKeyType="done" />
            <Girdi ad="Mail adresi, isteğe bağlı" value={mail} onChangeText={setMail} keyboardType="email-address" textContentType="emailAddress" autoComplete="email" maxLength={100} returnKeyType="go" onSubmitEditing={gonder} />
            <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: 6 }}>Parolanı unutursan mail adresin gerekli. Yazmazsan unutulan parola kurtarılamaz. Kimseye gösterilmez.</Yazi>
          </> : null}
          {hata ? <Yazi renk={r.nar} agirlik="kalin" stil={{ marginTop: ARA.l }}>{hata}</Yazi> : null}
          <View style={{ gap: ARA.m, marginTop: ARA.xl }}>
            <Tas tur="ana" e={kip === 'kayit' ? 'Hesabı oluştur' : 'Giriş yap'} pasif={mesgul} bas={gonder} />
            {kip === 'giris' ? <Tas e="Parolamı unuttum" bas={() => git('unuttum')} /> : null}
            <Tas e="Geri" bas={() => git('sec')} />
          </View>
        </>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
