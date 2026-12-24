// Uygulamanın kökü: altta dört sekme, solda üstte Menü. Sekme değişince ekran okuyucu sekmenin üstünde kalır
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg from 'react-native-svg';
import { IKON } from '../arayuz/ikon';
import { ARA, useTema } from '../arayuz/tema';
import { GIZLI, Logo, odakla, Sayfa, Yazi } from '../arayuz/bilesen';
import { cal } from '../ses/ses';
import { MenuDugmesi, UygulamaMenusu } from './Menu';
import AnaIci from './Ana';
import { ArkadasIci, ProfilIci } from './Kisiler';
import { MesajIci } from './Salon';

const SEKME = [['oyun', 'Oyunlar', 'oyun', AnaIci, 'Masabaşı'], ['mesaj', 'Mesajlar', 'mesaj', MesajIci], ['arkadas', 'Arkadaşlar', 'arkadas', ArkadasIci], ['profil', 'Profil', 'oyuncu', ProfilIci]];

export default function Sekmeler(p) {
  const { r } = useTema();
  const kenar = useSafeAreaInsets();
  const ref = useRef(null), kay = useRef(null);
  const [menu, setMenu] = useState(false);
  const { yer, setYer, say } = p, [k, ad, , Ic, baslik] = SEKME.find((x) => x[0] === yer.sekme);
  useEffect(() => { odakla(ref); }, []);
  const sayi = { mesaj: say.mesaj && `${say.mesaj} yeni`, arkadas: say.gelen && `${say.gelen} istek` };
  const sec = (x) => { cal('secildi'); setYer({ ...yer, sekme: x }); kay.current && kay.current.scrollTo({ y: 0, animated: false }); };
  return (
    <View style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.m, minHeight: 60, paddingHorizontal: ARA.l }}>
        <MenuDugmesi ac={() => setMenu(true)} />
        <Yazi ref={ref} boy="baslik" agirlik="agir" baslik numberOfLines={1} adjustsFontSizeToFit stil={{ flex: 1, minWidth: 0 }}>{baslik || ad}</Yazi>
        {k === 'oyun' ? <Logo boy={44} /> : null}
      </View>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView ref={kay} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: ARA.l, paddingTop: ARA.m, width: '100%', maxWidth: 620, alignSelf: 'center' }}>
          <Ic key={k} {...p} alt={yer[k]} setAlt={(a) => setYer({ ...yer, [k]: a })} />
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={{ flexDirection: 'row', borderTopWidth: 2, borderTopColor: r.kenar, backgroundColor: r.ortuKoyu, paddingBottom: kenar.bottom }}>
        {SEKME.map(([x, e, ikon]) => { const s = x === k, renk = s ? r.cini : r.soluk; return (
          <Pressable key={x} accessible accessibilityRole="button" accessibilityLabel={`${s ? 'Seçili, ' : ''}${e}${sayi[x] ? `, ${sayi[x]}` : ''}`} onPress={() => sec(x)} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 62, paddingVertical: 6, borderTopWidth: 4, borderTopColor: s ? r.cini : 'transparent' }}>
            <View {...GIZLI} style={{ alignItems: 'center' }}>
              <View><Svg width="26" height="26" viewBox="0 0 24 24">{IKON[ikon](renk)}</Svg>{sayi[x] ? <View style={{ position: 'absolute', right: -7, top: -4, width: 13, height: 13, borderRadius: 7, backgroundColor: r.safran }} /> : null}</View>
              <Yazi boy="kucuk" agirlik={s ? 'agir' : 'kalin'} renk={renk} numberOfLines={1} adjustsFontSizeToFit stil={{ marginTop: 2, fontSize: 13, lineHeight: 17 }}>{e}</Yazi>
            </View>
          </Pressable>); })}
      </View>
      <UygulamaMenusu acik={menu} kapat={() => setMenu(false)} git={p.git} say={say} />
    </View>
  );
}

// Masadan Menü ile açılan hâlleri: aynı içerik, geri taşıyla
const Ayri = (ad, k, Ic) => function AyriSayfa(p) { return <Sayfa ad={ad} geri={p.geri}><Ic {...p} alt={p.yer[k]} setAlt={(a) => p.setYer({ ...p.yer, [k]: a })} /></Sayfa>; };
export const Mesajlar = Ayri('Mesajlar', 'mesaj', MesajIci);
export const Arkadaslar = Ayri('Arkadaşlar', 'arkadas', ArkadasIci);
