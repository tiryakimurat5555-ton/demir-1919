// Sol üstteki Menü: uygulamanın kendi işleri. Geri taşı olmayan her ekranda (sekmeler, masa) aynı yerde durur
import React from 'react';
import { View } from 'react-native';
import { Panel, Satir, Tas } from '../arayuz/bilesen';

export const MenuDugmesi = ({ ac }) => <Tas dar={10} e="Menü" bas={ac} />;
// Masada alt sekmeler yoktur; Mesajlar ve Arkadaşlar'a oradan Menü ile gidilir
export function UygulamaMenusu({ acik, kapat, git, masada, say, kapatAd = 'Kapat' }) {
  const gec = (e) => () => { kapat(); git(e); }, s = say || {};
  return (
    <Panel acik={acik} ad="Menü" kapat={kapat} kapatAd={kapatAd}>
      <View>
        <Satir e="Online oyuncular" yan deger={s.kisi ? String(s.kisi) : undefined} bas={gec('oyuncular')} />
        {masada ? <Satir e="Mesajlar" yan deger={s.mesaj ? `${s.mesaj} yeni` : undefined} bas={gec('mesajlar')} /> : null}
        {masada ? <Satir e="Arkadaşlar" yan deger={s.gelen ? `${s.gelen} istek` : undefined} bas={gec('arkadaslar')} /> : null}
        <Satir e="Ayarlar" son bas={gec('ayarlar')} />
      </View>
    </Panel>
  );
}
