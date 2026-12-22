import { buyukHarf } from '../cekirdek/dil';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { ARA, TUR_RENK, useTema } from '../arayuz/tema';
import { AltiNokta, Bolum, GIZLI, Girdi, Logo, odakla, Panel, Satir, Tas, Yazi } from '../arayuz/bilesen';
import { KISI_AD, KisiSimge, OyunSimge } from '../arayuz/gorsel';
import { OBEKLER, obekOyunlari, OYUNLAR, oyunBul } from '../oyunlar';
import { seviye, seviyePuani } from '../cekirdek/sunucu';
import { ayarYaz, useAyar } from '../arayuz/ayarlar';
import { cevrimici } from '../sunucu';
import { cal } from '../ses/ses';
import { soyle } from '../ses/anlatici';

const SEKME = [['oyunlar', 'Oyunlar'], ['masalar', 'Masalar'], ['arkadaslar', 'Arkadaşlar'], ['profil', 'Profil']];
const IKON = {
  oyunlar: (c) => <><Rect x="4" y="2" width="16" height="20" rx="3" fill="none" stroke={c} strokeWidth="2.400" />{[7, 12, 17].map((y) => [9, 15].map((x) => <Circle key={`${x}${y}`} cx={x} cy={y} r="1.700" fill={c} />))}</>,
  masalar: (c) => <><Path d="M2 9h20M5 9v11M19 9v11M8 9l1-5h6l1 5" fill="none" stroke={c} strokeWidth="2.600" strokeLinecap="round" /></>,
  arkadaslar: (c) => <><Circle cx="8" cy="8" r="4" fill={c} /><Path d="M1 21c0-6 3-8 7-8s7 2 7 8Z" fill={c} /><Circle cx="17" cy="9" r="3" fill="none" stroke={c} strokeWidth="2.200" /><Path d="M17 14c4 0 6 2 6 6" fill="none" stroke={c} strokeWidth="2.200" /></>,
  profil: (c) => <><Circle cx="12" cy="7.500" r="5" fill={c} /><Path d="M2 23c0-7 4-9 10-9s10 2 10 9Z" fill={c} /></>,
};

function OyunTasi({ o, bas, en }) {
  return (
    <Pressable accessible accessibilityRole="button" accessibilityLabel={o.ad} onPress={() => { cal('dugme'); bas(); }} style={({ pressed }) => ({ width: en, alignItems: 'center', transform: [{ translateY: pressed ? 3 : 0 }] })}>
      <View {...GIZLI} style={{ alignItems: 'center' }}><OyunSimge o={o} boy={en - 8} /><Yazi boy="kucuk" agirlik="kalin" numberOfLines={2} stil={{ textAlign: 'center', marginTop: 6 }}>{o.ad}</Yazi></View>
    </Pressable>
  );
}

function Oyunlar({ masa, git }) {
  const { width } = useWindowDimensions();
  const a = useAyar();
  const kol = width > 600 ? 6 : 3;
  const en = Math.floor((Math.min(width, 760) - ARA.l * 2 - ARA.m * (kol - 1)) / kol);
  const son = oyunBul(a.sonOyunlar[0]);
  const obek = OBEKLER.find((x) => x[0] === a.obek) || OBEKLER[0];
  const l = obekOyunlari(obek[0]);
  return (
    <>
      {masa ? <Tas tur="ana" stil={{ marginTop: ARA.s }} e={`${oyunBul(masa.oyun).ad} masana dön`} etiket={`${oyunBul(masa.oyun).ad} masana dön, ${masa.durum === 'oynaniyor' ? 'oyun sürüyor' : 'masa bekliyor'}`} bas={() => git('masa')} />
        : son ? <Tas stil={{ marginTop: ARA.s }} e={`Son oynadığın: ${son.ad}`} bas={() => git('oyun', { id: son.id })} /> : null}
      <View style={{ flexDirection: 'row', gap: 6, marginTop: ARA.m }}>
        {OBEKLER.map(([id, ad]) => <Tas key={id} e={ad} etiket={`${id === obek[0] ? 'Seçili, ' : ''}${ad}, ${obekOyunlari(id).length} oyun`} secili={id === obek[0]} ses="secildi" dar stil={{ flexGrow: 1 }} bas={() => ayarYaz({ obek: id })} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: ARA.m, rowGap: ARA.m, marginTop: ARA.l }}>{l.map((o) => <OyunTasi key={o.id} o={o} en={en} bas={() => git('oyun', { id: o.id })} />)}</View>
    </>
  );
}

function Masalar({ istek, git, masa, tik, hataSoyle }) {
  const { r } = useTema();
  const [l, setL] = useState([]);
  const [no, setNo] = useState('');
  const [panel, setPanel] = useState(false);
  useEffect(() => { istek('masalar').then((y) => y.tamam && setL(y.veri)); }, [tik, masa]);
  const katil = async (id) => { const y = await istek('katil', { id }); if (!y.tamam) return hataSoyle(y.hata); setPanel(false); git('masa'); };
  const diger = l.filter((m) => !masa || m.id !== masa.id);
  return (
    <>
      <View style={{ gap: ARA.s, marginTop: ARA.m }}>
        {masa ? <Tas tur="ana" e={`${oyunBul(masa.oyun).ad} masana dön`} bas={() => git('masa')} /> : <Tas tur="ana" e="Masa kur" bas={() => git('oyunSec')} />}
        <Tas e="Numarayla katıl" bas={() => setPanel(true)} />
      </View>
      <Bolum ad="Oyuncu bekleyen masalar">
        {diger.length ? diger.map((m, i) => <Satir key={m.id} simge={<OyunSimge o={oyunBul(m.oyun)} boy={42} />} e={oyunBul(m.oyun).ad} deger={`${m.kuran} kurdu, ${m.dolu} / ${m.enCok} kişi`} son={i === diger.length - 1} bas={() => katil(m.id)} />) : <Yazi renk={r.soluk}>{cevrimici ? 'Şu anda bekleyen masa yok. Masa kurarsan burada görünür, başkaları katılabilir.' : 'Bekleyen masa yok. Masa kurup bilgisayar oyuncularıyla oynayabilirsin.'}</Yazi>}
      </Bolum>
      <Panel acik={panel} ad="Masa numarası" kapat={() => setPanel(false)}>
        <Girdi ad="Numara" value={no} onChangeText={setNo} keyboardType="number-pad" maxLength={4} />
        <Tas tur="ana" e="Masaya otur" bas={() => katil(no)} />
      </Panel>
    </>
  );
}

function Arkadaslar({ istek, git, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [v, setV] = useState({ arkadas: [], engel: [] });
  const [ad, setAd] = useState('');
  const [secili, setSecili] = useState(null);
  const yukle = useCallback(() => istek('arkadaslar').then((y) => y.tamam && setV(y.veri)), []);
  useEffect(() => { yukle(); }, [tik]);
  const yap = async (i, veri, mesaj) => { const y = await istek(i, veri); if (!y.tamam) return hataSoyle(y.hata); setSecili(null); bildir(mesaj); yukle(); return true; };
  return (
    <>
      <Girdi ad="Kullanıcı adıyla ekle" value={ad} onChangeText={setAd} maxLength={16} returnKeyType="done" />
      <Tas stil={{ marginTop: ARA.s }} e="Arkadaş ekle" bas={async () => { if (await yap('arkadasEkle', { ad }, `${ad.trim()} arkadaş listene eklendi`)) setAd(''); }} />
      <Bolum ad={`Arkadaşların, ${v.arkadas.length}`}>
        {v.arkadas.length ? v.arkadas.map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={x.ad} deger={`${x.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı'}${x.oyun ? `, ${oyunBul(x.oyun).ad} masasında` : ''}, ${x.seviye}. seviye`} son={i === v.arkadas.length - 1} bas={() => setSecili(x)} />) : <Yazi renk={r.soluk}>{cevrimici ? 'Listen boş. Tanıdığın oyuncunun kullanıcı adını yazıp ekle.' : 'Listen boş. Uygulama internet sunucusuna bağlanınca başka telefonlardaki oyuncuları da ekleyebileceksin.'}</Yazi>}
      </Bolum>
      {v.engel.length ? <Bolum ad="Engellediklerin">{v.engel.map((x) => <Satir key={x} e={x} deger="Engeli kaldır" bas={() => yap('engelKaldir', { ad: x }, `${x} için engel kaldırıldı`)} />)}</Bolum> : null}
      <Panel acik={!!secili} ad={secili ? secili.ad : ''} kapat={() => setSecili(null)}>
        {secili ? <>
          {secili.masa ? <Tas tur="ana" e="Masasına katıl" bas={async () => { const y = await istek('katil', { id: secili.masa }); if (!y.tamam) return hataSoyle(y.hata); setSecili(null); git('masa'); }} /> : null}
          <Tas e="Arkadaşlıktan çıkar" bas={() => yap('arkadasSil', { ad: secili.ad }, `${secili.ad} listenden çıkarıldı`)} />
          <Tas tehlike e="Engelle" bas={() => yap('engelle', { ad: secili.ad }, `${secili.ad} engellendi`)} />
        </> : null}
      </Panel>
    </>
  );
}

export const ROZET = [
  ['İlk adım', 'Bir oyunu bitir', (p, t) => t.o >= 1], ['İlk zafer', 'Bir oyun kazan', (p, t) => t.k >= 1], ['Meraklı', '5 farklı oyun oyna', (p, t) => t.f >= 5], ['Usta', '25 oyun kazan', (p, t) => t.k >= 25],
  ['Üçte üç', 'Art arda 3 oyun kazan', (p) => p.enSeri >= 3], ['Gezgin', '12 farklı oyun oyna', (p, t) => t.f >= 12], ['Müdavim', '100 oyun bitir', (p, t) => t.o >= 100], ['Hepsinden', 'Bütün oyunları oyna', (p, t) => t.f >= OYUNLAR.length],
];
export const toplamlar = (p) => { const v = Object.values(p.istat); return { o: v.reduce((a, x) => a + x.o, 0), k: v.reduce((a, x) => a + x.k, 0), f: v.length }; };

function Profil({ profil, istek, git, setProfil, bildir }) {
  const { r } = useTema();
  const [panel, setPanel] = useState(false);
  const t = toplamlar(profil), s = seviye(profil.puan);
  const alt = seviyePuani(s), ust = seviyePuani(s + 1);
  const kazanilan = ROZET.filter((x) => x[2](profil, t));
  const oy = Object.entries(profil.istat).sort((a, b) => b[1].o - a[1].o);
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.l, marginTop: ARA.m }}>
        <KisiSimge n={profil.simge} boy={84} />
        <View style={{ flex: 1 }} accessible accessibilityLabel={`${profil.ad}, ${s}. seviye, ${profil.puan} puan, sonraki seviyeye ${ust - profil.puan} puan`}>
          <Yazi boy="baslik" agirlik="agir">{profil.ad}</Yazi>
          <Yazi>{`${s}. seviye, ${profil.puan} puan`}</Yazi>
          <View style={{ height: 10, backgroundColor: r.ortu, borderRadius: 3, marginTop: 8 }}><View style={{ height: 10, borderRadius: 3, backgroundColor: r.cini, width: `${Math.round(((profil.puan - alt) / (ust - alt)) * 100)}%` }} /></View>
        </View>
      </View>
      <View style={{ gap: ARA.s, marginTop: ARA.l }}>
        <Tas e="Simgeni değiştir" etiket={`Simgeni değiştir, şimdiki ${KISI_AD[profil.simge]}`} bas={() => setPanel(true)} />
        <Tas e="Ayarlar" bas={() => git('ayarlar')} />
      </View>
      <Bolum ad="Oyunların"><Yazi>{`${t.o} oyun oynadın, ${t.k} oyun kazandın. En uzun galibiyet serin ${profil.enSeri}.`}</Yazi>
        {oy.map(([id, x], i) => <Satir key={id} simge={<OyunSimge o={oyunBul(id)} boy={36} />} e={oyunBul(id).ad} deger={`${x.o} oyun, ${x.k} galibiyet`} son={i === oy.length - 1} />)}
      </Bolum>
      <Bolum ad={`Rozetler, ${kazanilan.length} / ${ROZET.length}`}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.s }}>
          {ROZET.map(([ad, ne, f]) => { const v = f(profil, t); return <View key={ad} accessible accessibilityLabel={`${v ? 'Kazanıldı' : 'Kilitli'}, ${ad}, ${ne}`} style={{ width: '48%', padding: 10, borderRadius: 10, backgroundColor: v ? r.fildisi : r.ortu, borderBottomWidth: 4, borderBottomColor: v ? r.safranKoyu : r.kenar }}><View {...GIZLI}><AltiNokta harf={buyukHarf(ad[0])} boy={7} renk={v ? r.murekkep : r.soluk} /><Yazi agirlik="kalin" renk={v ? r.murekkep : r.fildisi} stil={{ marginTop: 6 }}>{ad}</Yazi><Yazi boy="kucuk" renk={v ? r.murekkep : r.soluk}>{ne}</Yazi></View></View>; })}
        </View>
      </Bolum>
      {profil.gecmis.length ? <Bolum ad="Son oyunların">{profil.gecmis.slice(0, 10).map((x, i) => <Satir key={i} e={`${oyunBul(x.oyun).ad}: ${x.berabere ? 'berabere' : x.n === 1 ? 'tamamlandı' : `${x.yer}. oldun`}`} deger={`${x.rakip.length ? x.rakip.join(', ') + ' ile, ' : ''}${x.puan} puan`} son={i === Math.min(9, profil.gecmis.length - 1)} />)}</Bolum> : null}
      <Panel acik={panel} ad="Simgeni seç" kapat={() => setPanel(false)}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.m }}>
          {KISI_AD.map((ad, i) => <Pressable key={ad} accessible accessibilityRole="button" accessibilityLabel={(profil.simge === i ? 'Seçili, ' : '') + ad} onPress={async () => { cal('secildi'); const y = await istek('simge', { simge: i }); if (y.tamam) { setProfil(y.veri); setPanel(false); bildir(`Simgen ${ad} oldu`); } }} style={{ padding: 4, borderRadius: 14, borderWidth: 4, borderColor: profil.simge === i ? r.cini : 'transparent' }}><KisiSimge n={i} boy={62} /></Pressable>)}
        </View>
      </Panel>
    </>
  );
}

export default function Ana(p) {
  const { r } = useTema();
  const kenar = useSafeAreaInsets();
  const [sekme, setSekme] = useState(p.sekme || 'oyunlar');
  const ref = useRef(null), kay = useRef(null);
  const T = { oyunlar: Oyunlar, masalar: Masalar, arkadaslar: Arkadaslar, profil: Profil }[sekme];
  useEffect(() => { odakla(ref); }, []);
  return (
    <View style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.m, paddingHorizontal: ARA.l, minHeight: 60 }}>
        <Logo boy={34} />
        <Yazi ref={ref} boy="baslik" agirlik="agir" baslik stil={{ flex: 1 }}>{sekme === 'oyunlar' ? 'Masabaşı' : SEKME.find((x) => x[0] === sekme)[1]}</Yazi>
      </View>
      <ScrollView ref={kay} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: ARA.l, paddingBottom: 32, width: '100%', maxWidth: 760, alignSelf: 'center' }}><T {...p} /></ScrollView>
      <View accessibilityRole="tablist" style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: r.kenar, backgroundColor: r.zemin, paddingBottom: kenar.bottom }}>
        {SEKME.map(([id, ad], i) => { const v = id === sekme, c = v ? r.murekkep : r.soluk; return (
          <Pressable key={id} accessible accessibilityRole="button" accessibilityLabel={`${ad}${v ? ', seçili' : ''}, sekme ${i + 1} / ${SEKME.length}`} onPress={() => { cal('dugme'); setSekme(id); p.sekmeSakla(id); if (kay.current) kay.current.scrollTo({ y: 0, animated: false }); }} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, minHeight: 64 }}>
            <View {...GIZLI} style={{ alignItems: 'center' }}><View style={{ width: 52, height: 32, borderRadius: 8, backgroundColor: v ? r.fildisi : 'transparent', alignItems: 'center', justifyContent: 'center' }}><Svg width="24" height="24" viewBox="0 0 24 24">{IKON[id](c)}</Svg></View><Yazi allowFontScaling={false} boy="kucuk" agirlik={v ? 'agir' : 'duz'} renk={v ? r.fildisi : r.soluk} stil={{ fontSize: 13, lineHeight: 18 }}>{ad}</Yazi></View>
          </Pressable>
        ); })}
      </View>
    </View>
  );
}
