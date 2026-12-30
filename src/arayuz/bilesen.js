// Ortak bileşenler: her ekran yalnız bunlardan kurulur.
import React, { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, BOY, useTema, YAZI } from './tema';
import { useAyar } from './ayarlar';
import { cal } from '../ses/ses';
import { isRunningInExpoGo } from 'expo';
import { soyle } from '../ses/anlatici';
import { cv, cvCocuk, etk, ham } from '../dil';

export const GIZLI = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants', 'aria-hidden': true };
export function odakla(ref, bekle = 350) {
  setTimeout(() => {
    if (typeof window !== 'undefined' && window.__odak) window.__odak(ref.current); // tarayıcıda sınama
    try { if (ref.current && AccessibilityInfo.sendAccessibilityEvent) AccessibilityInfo.sendAccessibilityEvent(ref.current, 'focus'); } catch (e) {}
  }, bekle);
}
// Rotor eylemleri: [{ e: 'Desteden çek', bas }]. Ekran okuyucuda öğenin üstünde yukarı ya da aşağı kaydırarak seçilir.
// iPhone eylemi adından bulur; bu yüzden ad hem anahtardır hem de aynı öğede yinelenmez.
export function rotor(l) {
  const v = [];
  (l || []).forEach((x) => { if (!x) return; const ad = cv(x.e); let e = ad, n = 1; while (v.some((q) => q.e === e)) e = `${ad}, ${++n}`; v.push({ e, bas: x.bas }); });
  if (!v.length) return null;
  const p = { accessibilityActions: v.map((x) => ({ name: x.e, label: x.e })), onAccessibilityAction: (o) => { const x = v.find((q) => q.e === o.nativeEvent.actionName); if (x) x.bas(); } };
  // Tarayıcıda rotor yok; sınama için son çizilen eylemler buradan okunur
  if (typeof window !== 'undefined' && window.__rotor) return { ...p, nativeID: window.__rotor(v) };
  return p;
}
// Rotor eyleminden sonra okunan metin: ekran okuyucu önce kendi sözünü bitirsin
export const rotorOku = (m) => setTimeout(() => soyle(m, { kes: true }), 250);
let azHareket = false;
AccessibilityInfo.isReduceMotionEnabled().then((v) => { azHareket = v; }).catch(() => {});
export const hareketAz = () => azHareket;

export const Yazi = React.forwardRef(function Yazi({ boy = 'metin', agirlik = 'duz', renk, stil, baslik, children, ...p }, ref) {
  const { r, olcek } = useTema();
  const b = BOY[boy] * olcek;
  return <Text ref={ref} accessibilityRole={baslik ? 'header' : undefined} maxFontSizeMultiplier={1.5} {...p} style={[{ color: renk || r.fildisi, fontSize: b, lineHeight: Math.round(b * (b > 24 ? 1.18 : 1.36)), fontFamily: YAZI[agirlik] }, stil]}>{cvCocuk(children)}</Text>;
});

// Altı nokta: braille hücresi. noktalar 1-6 (sol sütun 1 2 3, sağ sütun 4 5 6)
export const BRAILLE = { A: '1', B: '12', C: '14', Ç: '16', D: '145', E: '15', F: '124', G: '1245', Ğ: '126', H: '125', I: '35', İ: '24', J: '245', K: '13', L: '123', M: '134', N: '1345', O: '135', Ö: '246', P: '1234', R: '1235', S: '234', Ş: '146', T: '2345', U: '136', Ü: '1256', V: '1236', Y: '13456', Z: '1356', W: '2456', X: '1346', Q: '12345' };
export function AltiNokta({ harf, dolu = harf ? BRAILLE[harf] || '' : '123456', boy = 6, renk, bosRenk = 'transparent' }) {
  const { r } = useTema();
  const n = (i) => <View key={i} style={{ width: boy, height: boy, borderRadius: boy, margin: boy * 0.22, backgroundColor: dolu.includes(String(i)) ? renk || r.murekkep : bosRenk }} />;
  return <View {...GIZLI} style={{ flexDirection: 'row' }}><View>{[1, 2, 3].map(n)}</View><View>{[4, 5, 6].map(n)}</View></View>;
}
export function Logo({ boy = 72 }) {
  const { r } = useTema();
  return <View {...GIZLI} style={{ width: boy, height: boy * 1.14, borderRadius: boy * 0.16, backgroundColor: r.fildisi, borderBottomWidth: boy * 0.09, borderBottomColor: r.fildisiKoyu, alignItems: 'center', justifyContent: 'center' }}><AltiNokta boy={boy * 0.17} /></View>;
}
export function Bekle({ e = 'Bekleniyor' }) {
  const { r } = useTema();
  const [a, setA] = useState(1);
  useEffect(() => { const t = setInterval(() => setA((x) => (x % 6) + 1), 260); return () => clearInterval(t); }, []);
  return <View accessible {...etk(e)} style={{ padding: ARA.xl, alignItems: 'center' }}><AltiNokta boy={16} dolu={'123456'.slice(0, a)} renk={r.safran} bosRenk={r.ortu} /></View>;
}

// Taş: basılabilen her şey. tur: ana (safran), acik (fildişi), koyu (örtü)
export const Tas = React.forwardRef(function Tas({ e, etiket, tur = 'koyu', simge, alt, bas, pasif, secili, tehlike, stil, rol = 'button', ses = 'dugme', orta = true, dar, dik, dolgu, durum, eylemler, yaziP, yaziStil, altP, altStil, ...p }, ref) {
  const { r } = useTema();
  const y = useRef(new Animated.Value(0)).current;
  const git = (v) => { if (!hareketAz()) Animated.timing(y, { toValue: v, duration: 70, useNativeDriver: Platform.OS !== 'web' }).start(); };
  const [zemin, kenar, yazi] = secili ? [r.cini, r.ciniKoyu, r.murekkep] : tur === 'ana' ? [r.safran, r.safranKoyu, r.murekkep] : tur === 'acik' ? [r.fildisi, r.fildisiKoyu, r.murekkep] : [r.ortu, r.kenar, tehlike ? r.nar : r.fildisi];
  return (
    <Animated.View style={[{ transform: [{ translateY: y }] }, dolgu && { flexGrow: 1 }, stil]}>
      <Pressable ref={ref} accessible accessibilityRole={rol} {...etk(etiket || e)} accessibilityState={{ disabled: !!pasif, ...durum }} disabled={pasif}
        onPressIn={() => git(3)} onPressOut={() => git(0)} onPress={() => { if (ses) cal(ses); bas && bas(); }}
        style={[s.tas, { backgroundColor: zemin, borderBottomColor: kenar, justifyContent: orta ? 'center' : 'flex-start', opacity: pasif ? 0.5 : 1, borderWidth: tur === 'koyu' && !secili ? 1 : 0, borderColor: kenar, borderBottomWidth: 4, paddingHorizontal: dar === true ? 4 : dar || 16 }, dolgu && { flexGrow: 1 }, dik && { flexDirection: 'column', justifyContent: 'center', minHeight: 116, gap: 6 }]} {...rotor(eylemler)} {...p}>
        {simge}
        <View style={{ flexShrink: 1 }}>
          <Yazi agirlik="kalin" renk={yazi} {...yaziP} stil={[{ textAlign: orta ? 'center' : 'left' }, yaziStil]}>{e}</Yazi>
          {alt ? <Yazi boy="kucuk" renk={yazi} {...altP} stil={[{ textAlign: orta ? 'center' : 'left' }, altStil]}>{alt}</Yazi> : null}
        </View>
      </Pressable>
    </Animated.View>
  );
});

// Sekmenin üstündeki alt sekmeler: hep tek sırada, soldan sağa. l: [anahtar, ad, sayı]. İkiden çoksa iki sözlü adlar alt alta yazılır
export const AltSekmeler = ({ l, v, sec }) => {
  const cok = l.length > 2;
  return (
    <View style={{ flexDirection: 'row', gap: cok ? 6 : ARA.s }}>
      {l.map(([k, ad, n]) => { const e = cok ? ham(cv(ad)).replace(' ', '\n') + (n ? ` ${n}` : '') : n ? `${ad}, ${n}` : ad; return (
        <Tas key={k} dolgu dar={cok ? 3 : 8} stil={cok ? { flexShrink: 1 } : { flex: 1 }} e={e} etiket={`${k === v ? 'Seçili, ' : ''}${ad}${n ? `, ${n}` : ''}`} secili={k === v} ses="secildi" bas={() => sec(k)}
          yaziP={cok ? { numberOfLines: e.includes('\n') ? 2 : 1, adjustsFontSizeToFit: true, maxFontSizeMultiplier: 1 } : null} yaziStil={cok ? { fontSize: 13, lineHeight: 17 } : null} />); })}
    </View>
  );
};

// Liste satırı
export function Satir({ refi, e, etiket, deger, yan, tehlike, bas, simge, son, sag, pasif, durum, rol, ses = 'dugme', eylemler }) {
  const { r } = useTema();
  const ic = (
    <>
      {simge ? <View {...GIZLI} style={{ marginRight: ARA.m }}>{simge}</View> : null}
      <View style={{ flex: 1 }}>
        <Yazi agirlik={deger ? 'kalin' : bas ? 'kalin' : 'duz'} renk={tehlike ? r.nar : undefined}>{e}</Yazi>
        {deger && !yan ? <Yazi boy="kucuk" renk={r.soluk}>{deger}</Yazi> : null}
      </View>
      {deger && yan ? <Yazi agirlik="kalin" renk={bas ? r.cini : r.soluk}>{deger}</Yazi> : null}
      {sag}
    </>
  );
  const st = [s.satir, { borderBottomColor: r.kenar, borderBottomWidth: son ? 0 : StyleSheet.hairlineWidth, opacity: pasif ? 0.55 : 1 }];
  const ar = { ref: refi, accessible: true, ...etk(etiket || [e, deger].filter(Boolean).join(', ')), accessibilityState: durum };
  Object.assign(ar, rotor(eylemler));
  return bas ? <Pressable {...ar} accessibilityRole={rol || 'button'} onPress={() => { if (ses) cal(ses); bas(); }} style={({ pressed }) => [st, pressed && { backgroundColor: r.ortu }]}>{ic}</Pressable> : <View {...ar} style={st}>{ic}</View>;
}

// Tek satırlık ayar: adı ve değeri yazar, basınca seçenekleri açar
export function SecimSatiri({ ad, v, secenekler, sec, son }) {
  const [acik, setAcik] = useState(false);
  const d = (secenekler.find((x) => x[0] === v) || [])[1];
  return (
    <>
      <Satir e={ad} deger={d} yan son={son} bas={() => setAcik(true)} eylemler={secenekler.filter(([x]) => x !== v).map(([x, a]) => ({ e: a, bas: () => { cal('secildi'); sec(x); rotorOku(`${ad}, ${a}`); } }))} />
      <Panel acik={acik} ad={ad} kapat={() => setAcik(false)}>{secenekler.map(([x, a]) => <Tas key={String(x)} e={a} etiket={(x === v ? 'Seçili, ' : '') + a} secili={x === v} ses="secildi" bas={() => { sec(x); setAcik(false); }} />)}</Panel>
    </>
  );
}

// Eş genişlikte düğme sıraları: 'kol' bir sıraya en çok kaç düğme; sıralar dengeli bölünür (5 → 3 + 2), tek kalan sırayı doldurur
export function Izgara({ kol = 2, children, stil }) {
  const l = React.Children.toArray(children).filter(Boolean), sat = Math.ceil(l.length / kol) || 1, sira = [];
  for (let i = 0, k = 0; i < sat; i++) { const n = Math.ceil((l.length - k) / (sat - i)); sira.push(l.slice(k, k + n)); k += n; }
  return <View style={[{ gap: ARA.s }, stil]}>{sira.map((s, i) => <View key={i} style={{ flexDirection: 'row', gap: ARA.s }}>{s.map((x) => <View key={x.key} style={{ flex: 1 }}>{React.cloneElement(x, { dolgu: true })}</View>)}</View>)}</View>;
}
// Adı değişen düğmenin yuvası. iPhone silinen düğmenin görünümünü hemen yenisine verir, VoiceOver da o görünümün eski adını aklında tutabilir:
// "Zar at" okunur ama yeni düğme basılır. Bu yüzden her ad kendi düğmesinde kalır; o an geçerli olmayan silinmez, gizlenir (en çok 4 ad).
export function Yuva({ children: x, ...p }) {
  const l = useRef([]), sayac = useRef(0), ad = cv(x.props.etiket || x.props.e);
  let y = l.current.find((q) => q.ad === ad);
  if (!y) { l.current.push((y = { ad, no: ++sayac.current })); }
  y.x = x; y.son = ++sayac.current;
  if (l.current.length > 4) { const eski = l.current.reduce((a, b) => (a.son < b.son ? a : b)); l.current = l.current.filter((q) => q !== eski); }
  return <View style={{ flexGrow: 1 }}>{l.current.map((q) => <View key={q.no} collapsable={false} {...(q === y ? { accessibilityElementsHidden: false, importantForAccessibility: 'auto' } : GIZLI)} style={q === y ? { flexGrow: 1 } : { display: 'none' }}>
    {React.cloneElement(q.x, { ...p, ...(q === y ? null : { pasif: true }) })}</View>)}</View>;
}
// Boş ekran: ne olduğunu söyleyen yazı ve yapılacak iş
export function BosEkran({ simge, metin, children }) {
  const { r } = useTema();
  return <View style={{ alignItems: 'center', paddingVertical: ARA.xl, gap: ARA.l }}>{simge ? <View {...GIZLI}>{simge}</View> : null}<Yazi renk={r.soluk} stil={{ textAlign: 'center', maxWidth: 320 }}>{metin}</Yazi>{children ? <View style={{ alignSelf: 'stretch' }}>{children}</View> : null}</View>;
}

export function Bolum({ ad, children, stil }) {
  return <View style={[{ marginTop: ARA.xl }, stil]}>{ad ? <Yazi boy="orta" agirlik="agir" baslik stil={{ marginBottom: ARA.s }}>{ad}</Yazi> : null}{children}</View>;
}

// Seçenek öbeği: yan yana taşlar, biri seçili
export function Secim({ ad, v, secenekler, sec }) {
  return (
    <View style={{ marginTop: ARA.l }}>
      <Yazi agirlik="kalin" baslik stil={{ marginBottom: ARA.s }}>{ad}</Yazi>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.s }}>
        {secenekler.map(([d, a]) => <Tas key={String(d)} e={a} etiket={(v === d ? 'Seçili, ' : '') + a} secili={v === d} ses="secildi" bas={() => sec(d)} />)}
      </View>
    </View>
  );
}

// ---- Yazı kutuları ve klavye
// Bir ekrandaki kutular aynı kümededir. Biri yazılırken klavyenin hemen üstünde "Sonraki kutu" ve "Klavyeyi kapat" durur
// (sayı klavyesinde bitti tuşu yoktur, ekran okuyucuyla boşluğa dokunup klavye kapatılamaz).
const Kume = createContext(null);
const kumeYap = () => {
  const k = { alanlar: [], odak: null, kay: null, f: new Set() };
  k.haber = () => k.f.forEach((f) => f());
  k.sonraki = (a) => k.alanlar[k.alanlar.indexOf(a) + 1];
  k.ilerle = (a) => { const b = k.sonraki(a); if (!b || !b.current) return; b.current.focus(); odakla(b, 300); };
  k.kapat = () => { const a = k.odak; if (!a) return; k.odak = null; k.haber(); if (a.current) a.current.blur(); Keyboard.dismiss(); odakla(a, 400); };
  // Yazılan kutu klavyenin arkasında kalmasın, altındaki kutu da görünsün
  k.goster = (a) => setTimeout(() => { try { const ic = k.kay && k.kay.getInnerViewRef && k.kay.getInnerViewRef(); if (ic && k.odak === a) a.current.measureLayout(ic, (x, y) => k.kay.scrollTo({ y: Math.max(0, y - 60), animated: !hareketAz() }), () => {}); } catch (e) {} }, 350);
  return k;
};
const useKume = () => { const k = useContext(Kume), [, tazele] = useReducer((n) => n + 1, 0); useEffect(() => { if (!k) return; k.f.add(tazele); tazele(); return () => { k.f.delete(tazele); }; }, [k]); return k; };
// Önce klavyeyi kapatır, klavye kapalıysa asıl işi yapar: iki parmakla geri hareketi ve panelin dışına dokunma
const klavyeOnce = (f) => f && (() => { if (Keyboard.isVisible && Keyboard.isVisible()) Keyboard.dismiss(); else f(); });
const KlavyeCubugu = () => {
  const { r } = useTema(), k = useKume();
  if (!k || !k.odak) return null;
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: ARA.s, paddingHorizontal: ARA.s, paddingVertical: ARA.s, borderTopWidth: 1, borderTopColor: r.kenar, backgroundColor: r.ortuKoyu }}>
      {k.sonraki(k.odak) ? <Tas dolgu dar={8} stil={{ flex: 1 }} e="Sonraki kutu" bas={() => k.ilerle(k.odak)} /> : null}
      <Tas dolgu dar={8} stil={{ flex: 1.15 }} e="Klavyeyi kapat" bas={k.kapat} />
    </View>
  );
};
// Yazı kutusu olabilecek her ekranın gövdesi: klavye açılınca küçülür, çubuğu altına koyar
export function YaziAlani({ children, style, kacis, cubuk = true }) {
  const k = useRef(null); if (!k.current) k.current = kumeYap();
  return <Kume.Provider value={k.current}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={style} onAccessibilityEscape={klavyeOnce(kacis)}>{children}{cubuk ? <KlavyeCubugu /> : null}</KeyboardAvoidingView></Kume.Provider>;
}
export const Kaydir = React.forwardRef(function Kaydir(p, ref) {
  const k = useContext(Kume);
  return <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === 'web' ? 'none' : 'on-drag'} {...p} ref={(x) => { if (k) k.kay = x; if (typeof ref === 'function') ref(x); else if (ref) ref.current = x; }} />;
});

export const Girdi = React.forwardRef(function Girdi({ ad, hata, parola, gostersiz, onFocus, onBlur, ...p }, ref) {
  const { r, olcek } = useTema();
  const [goster, setGoster] = useState(false);
  const [odak, setOdak] = useState(false);
  // Klavye kendiliğinden kapanınca (güçlü parola doldurma, bitti tuşu) ekran okuyucu başlığa sıçramaz, yazılan kutuda kalır
  const ben = useRef(null), k = useKume();
  useEffect(() => { if (!k) return; k.alanlar.push(ben); k.haber(); return () => { k.alanlar = k.alanlar.filter((x) => x !== ben); if (k.odak === ben) k.odak = null; k.haber(); }; }, [k]);
  // Klavyenin bitti tuşu: altında kutu varsa ona geçer, son kutuda ekranın işini yapar ya da klavyeyi kapatır
  const devam = k && !p.onSubmitEditing && k.sonraki(ben);
  return (
    <View style={{ marginTop: ARA.l }}>
      <Yazi {...GIZLI} agirlik="kalin" stil={{ marginBottom: 6 }}>{ad}</Yazi>
      <TextInput ref={(x) => { ben.current = x; if (typeof ref === 'function') ref(x); else if (ref) ref.current = x; }} {...etk(ad)} autoCapitalize="none" autoCorrect={false} spellCheck={false} secureTextEntry={parola && !goster} selectionColor={r.safran} maxFontSizeMultiplier={1.5}
        returnKeyType={devam ? 'next' : 'done'} submitBehavior={devam ? 'submit' : undefined} onSubmitEditing={devam ? () => k.ilerle(ben) : undefined} {...p}
        onFocus={(e) => { setOdak(true); if (k) { k.odak = ben; k.haber(); k.goster(ben); } onFocus && onFocus(e); }}
        onBlur={(e) => { setOdak(false); if (k) setTimeout(() => { if (k.odak === ben && !(ben.current && ben.current.isFocused && ben.current.isFocused())) { k.odak = null; k.haber(); odakla(ben, 250); } }, 250); onBlur && onBlur(e); }}
        style={{ backgroundColor: r.fildisi, color: r.murekkep, fontFamily: YAZI.kalin, fontSize: BOY.orta * olcek, minHeight: 54, borderRadius: 10, paddingHorizontal: ARA.l, borderWidth: 3, borderColor: odak ? r.cini : r.fildisi }} />
      {parola && !gostersiz ? <Pressable accessibilityRole="switch" {...etk('Parolayı göster')} accessibilityState={{ checked: goster }} onPress={() => setGoster(!goster)} style={{ minHeight: 48, justifyContent: 'center' }}><Yazi renk={r.cini}>{goster ? 'Parolayı gizle' : 'Parolayı göster'}</Yazi></Pressable> : null}
      {hata ? <Yazi renk={r.nar} accessibilityLiveRegion="polite" stil={{ marginTop: 6 }}>{hata}</Yazi> : null}
    </View>
  );
});

// Expo Go sağ üste kendi yuvarlak düğmesini koyar; sağdaki düğmemiz altında kalmasın. Kurulan uygulamada bu boşluk yoktur
const EXPO_GO = Platform.OS === 'ios' && isRunningInExpoGo();
export function UstSerit({ sol, ad, geri, geriAd = 'Geri', sag, baslikRef, kucuk }) {
  const { r } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 60, paddingHorizontal: ARA.l, gap: sol && sag ? ARA.s : ARA.m }}>
      {sol}
      {geri && !sol ? (
        <Pressable accessibilityRole="button" {...etk(geriAd)} onPress={() => { cal('dugme'); geri(); }} style={{ width: 48, height: 48, borderRadius: 10, backgroundColor: r.ortu, alignItems: 'center', justifyContent: 'center' }}>
          <View {...GIZLI} style={{ width: 13, height: 13, borderLeftWidth: 4, borderBottomWidth: 4, borderColor: r.fildisi, transform: [{ rotate: '45deg' }], marginLeft: 5 }} />
        </Pressable>
      ) : null}
      <Yazi ref={baslikRef} boy={sol && sag && ad.length > 10 ? 'kucuk' : kucuk || (sol && sag) ? 'metin' : 'baslik'} agirlik="agir" baslik numberOfLines={2} adjustsFontSizeToFit={!!(sol && sag)} minimumFontScale={0.6} stil={{ flex: 1, minWidth: 0 }}>{ad}</Yazi>
      {sag}
      {sag && EXPO_GO ? <View style={{ width: 42 }} /> : null}
    </View>
  );
}

// Ekranın üstünde sabit duran bölüm: alt sekmeler, durum satırı, yazı kutusu. Liste onun altında kayar. Çok büyük yazıda yarıyı aşarsa kendi içinde kayar
export const Sabit = ({ children, en, stil }) => {
  const { r } = useTema();
  return <View style={{ maxHeight: '58%', flexShrink: 0, borderBottomWidth: 1, borderBottomColor: r.kenar }}><ScrollView keyboardShouldPersistTaps="handled" alwaysBounceVertical={false} overScrollMode="never" showsVerticalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: ARA.l, paddingBottom: ARA.m, width: '100%', maxWidth: en || 620, alignSelf: 'center', ...stil }}>{children}</ScrollView></View>;
};
// Kayan içerik ve üstündeki sabit bölüm (`ust`)
export const Govde = ({ ust, children, kayRef, stil }) => <>{ust ? <Sabit>{ust}</Sabit> : null}<Kaydir ref={kayRef} style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: ARA.l, paddingTop: ust ? ARA.s : 0, paddingBottom: ARA.xl, width: '100%', maxWidth: 620, alignSelf: 'center', ...stil }}>{children}</Kaydir></>;

// Ekran iskeleti: üst şerit, sabit bölüm (`ust`), kayan içerik, alttaki eylemler
export function Sayfa({ sol, ad, geri, geriAd, sag, alt, ust, children, kay = true, odaksiz }) {
  const { r } = useTema();
  const kenar = useSafeAreaInsets();
  const ref = useRef(null);
  useEffect(() => { if (!odaksiz) odakla(ref); }, []);
  const ic = kay ? <Govde ust={ust}>{children}</Govde> : children;
  return (
    <View onAccessibilityEscape={klavyeOnce(geri)} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit sol={sol} ad={ad} geri={geri} geriAd={geriAd} sag={sag} baslikRef={ref} />
      <YaziAlani style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>{ic}</View>
        {alt ? <View style={{ padding: ARA.l, paddingBottom: Math.max(kenar.bottom, ARA.l), gap: ARA.s, borderTopWidth: 1, borderTopColor: r.kenar }}>{alt}</View> : null}
      </YaziAlani>
    </View>
  );
}

// Panelin kapatma düğmesi hep görünür; klavye açıkken yer kalsın diye çekilir (o zaman Klavyeyi kapat vardır)
const PanelAlti = ({ children }) => { const k = useKume(); return k && k.odak ? null : <View style={{ paddingHorizontal: ARA.l, paddingTop: ARA.s }}>{children}</View>; };
// Alttan açılan panel: seçenekler, onay, geçmiş
export function Panel({ acik, ad, kapat, children, metin, kapatAd = 'Vazgeç' }) {
  const { r } = useTema();
  const kenar = useSafeAreaInsets();
  const ref = useRef(null);
  useEffect(() => { if (acik) odakla(ref, 450); }, [acik, ad]);
  return (
    <Modal visible={!!acik} transparent animationType={hareketAz() ? 'none' : 'slide'} onRequestClose={kapat}>
      <YaziAlani cubuk={false} style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' }}>
        <Pressable {...GIZLI} onPress={klavyeOnce(kapat)} style={{ flex: 1 }} />
        <View accessibilityViewIsModal onAccessibilityEscape={klavyeOnce(kapat)} style={{ maxHeight: '82%', backgroundColor: r.zemin, borderTopWidth: 4, borderTopColor: r.fildisi, paddingBottom: Math.max(kenar.bottom, ARA.l) }}>
          <View style={{ paddingHorizontal: ARA.l, paddingTop: ARA.l, paddingBottom: ARA.s }}><Yazi ref={ref} boy="orta" agirlik="agir" baslik>{ad}</Yazi></View>
          <Kaydir contentContainerStyle={{ paddingHorizontal: ARA.l, paddingBottom: ARA.s, gap: ARA.s }}>
            {metin ? <Yazi>{metin}</Yazi> : null}
            {children}
          </Kaydir>
          <PanelAlti><Tas e={kapatAd} bas={kapat} /></PanelAlti>
          <KlavyeCubugu />
        </View>
      </YaziAlani>
    </Modal>
  );
}

// Yere düşen nesnenin yerine oturması
export function Yerles({ anahtar, children, stil }) {
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => { if (hareketAz()) return; v.setValue(0); Animated.timing(v, { toValue: 1, duration: 190, easing: Easing.out(Easing.quad), useNativeDriver: Platform.OS !== 'web' }).start(); }, [anahtar]);
  return <Animated.View style={[{ transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [-26, 0] }) }, { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['-7deg', '0deg'] }) }] }, stil]}>{children}</Animated.View>;
}

const s = StyleSheet.create({
  tas: { minHeight: 52, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  satir: { minHeight: 56, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
});
