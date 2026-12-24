// Sol üstteki Menü: uygulamanın kendi işleri. Geri taşı olmayan her ekranda (ana ekran, masa) aynı yerde durur
import React from 'react';
import { View } from 'react-native';
import { Panel, Satir, Tas } from '../arayuz/bilesen';

export const MenuDugmesi = ({ ac }) => <Tas dar={10} e="Menü" bas={ac} />;
export function UygulamaMenusu({ acik, kapat, git, kapatAd = 'Kapat' }) {
  const gec = (e) => () => { kapat(); git(e); };
  return (
    <Panel acik={acik} ad="Menü" kapat={kapat} kapatAd={kapatAd}>
      <View>
        <Satir e="Oyun salonu" bas={gec('salon')} />
        <Satir e="Ayarlar" son bas={gec('ayarlar')} />
      </View>
    </Panel>
  );
}
