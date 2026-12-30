// Operasyon raporu: olaylar sırayla, her biri kendi sesiyle ve sözüyle anlatılır; yeni tur başlasa da rapor bitene ya da düğmeye basılana dek ekranda kalır.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { odakla, Satir, Sabit, Tas, UstSerit, Yazi } from '../arayuz/bilesen';
import { etk } from '../dil';
import { oyunBul } from '../oyunlar';
import { calHazir } from '../ses/ses';
import { okuyucuAcik, soyle, soyleBekle } from '../ses/anlatici';
import { UygulamaMenusu } from './Menu';

const bekle = (ms) => new Promise((f) => setTimeout(f, ms));
export default function Operasyon({ masa, rapor, bitir, istek, git, ana, say, hataSoyle, bildir, Dugmeler, MasaSecenekleri }) {
  const { r } = useTema(), kenar = useSafeAreaInsets();
  const [n, setN] = useState(0), [tamam, setTamam] = useState(false), [panel, setPanel] = useState(null), [kalan, setKalan] = useState(0);
  const durum = useRef(null), kay = useRef(null), l = rapor.adimlar, ara = masa.durum === 'oynaniyor' ? masa.ara : null, hazir = !!(ara && ara.hazir);
  useEffect(() => {
    let dur = false; odakla(durum, 80);
    (async () => {
      await bekle(okuyucuAcik() ? 1300 : 300); // ekran okuyucu önce yeni ekrana yerleşsin
      for (let i = 0; i < l.length && !dur; i++) {
        setN(i + 1); const { sesler, m } = l[i];
        // Kalkış, vuruş ve ganimet ayrı ayrı duyulur; söz sonucun sesiyle başlar
        sesler.forEach((a, q) => setTimeout(() => { if (!dur) calHazir(a); }, q ? 850 + (q - 1) * 550 : 0));
        await bekle((sesler.length > 1 ? 1250 : 450) + (masa.oyun === 'halka' ? 350 : 0)); // Halka'nın sesleri uzundur, sözden önce duyulsun
         if (dur) return;
        await Promise.all([soyleBekle(m), bekle(850 + Math.max(0, sesler.length - 2) * 550)]);
      }
      if (!dur) setTamam(true);
    })();
    return () => { dur = true; };
  }, [rapor]);
  // Rapor bitti ve yeni tur (ya da sonuç) hazır: oyun ekranına dönülür. Sıra süresi işliyorsa oyuncunun süresi yenmez
  const sureli = !ara && !!masa.sonAn && masa.sira === masa.ben;
  useEffect(() => { if (hazir || (tamam && !ara)) bitir(); }, [tamam, !ara, hazir]);
  useEffect(() => { if (sureli && !tamam) { const k = l.slice(n).map((x) => x.m).join(' '); bitir(k); } }, [sureli]);
  const an = useMemo(() => (ara ? Date.now() + ara.kalan : 0), [masa]);
  useEffect(() => { if (!an || !tamam) return; const f = () => setKalan(Math.max(0, Math.ceil((an - Date.now()) / 1000))); f(); const t = setInterval(f, 1000); return () => clearInterval(t); }, [an, tamam]);
  const kiyi = masa.oyun === 'kiyi', halka = masa.oyun === 'halka', BAS = kiyi ? 'Gece' : halka ? 'Tur' : 'Operasyon', simdi = n ? l[n - 1].m : kiyi ? 'Gece oldu' : halka ? 'Tur çözülüyor' : 'Operasyon başlıyor', gec = async () => { if (!ara) return bitir(); const y = await istek('hamle', { h: { k: 'araGec' }, no: masa.hamleNo }); if (!y.tamam) bitir(); };
  return (
    <View onMagicTap={() => soyle(simdi, { kes: true })} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad={oyunBul(masa.oyun).ad} {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      <Sabit en={760} stil={{ paddingBottom: ARA.s }}>
        <Pressable ref={durum} accessible accessibilityRole="button" {...etk(n ? `${BAS}. ${simdi}` : BAS)} onPress={() => soyle(simdi, { kes: true })} style={{ marginTop: ARA.s, paddingVertical: 10, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: r.ortu, minHeight: 132, justifyContent: 'center' }}>
          <Yazi agirlik="agir" renk={r.safran}>{tamam && kalan ? `Yeni tur ${kalan} saniye sonra başlıyor` : BAS}</Yazi>
          <Yazi agirlik="kalin">{simdi}</Yazi>
        </Pressable>
      </Sabit>
      <ScrollView ref={kay} onContentSizeChange={() => kay.current && kay.current.scrollToEnd({ animated: false })} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: ARA.l, paddingBottom: ARA.m, width: '100%', maxWidth: 760, alignSelf: 'center' }}>
        {l.slice(0, Math.max(0, n - 1)).map((x, i) => <Satir key={x.no} e={x.m} son={i === n - 2} />)}
      </ScrollView>
      <View style={{ borderTopWidth: 1, borderTopColor: r.kenar, paddingTop: ARA.m, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, ARA.m) }}><Tas tur="ana" e={rapor.bitti ? 'Sonuca geç' : kiyi ? 'Sabaha geç' : halka ? 'Yeni tura geç' : 'Beklemeden başla'} bas={gec} /></View>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Oyuna dön" />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Oyuna dön" />
    </View>
  );
}
