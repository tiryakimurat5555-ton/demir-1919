// Ana menü, yeni masa, kurulu masalar ve kayıtlı masalar
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { ARA, useTema } from '../arayuz/tema';
import { GIZLI, Girdi, Logo, odakla, Panel, rotor, Satir, Sayfa, Tas, Yazi } from '../arayuz/bilesen';
import { OyunSimge } from '../arayuz/gorsel';
import { OBEKLER, oyunBul } from '../oyunlar';
import { ayarYaz, masaIstegi, useAyar } from '../arayuz/ayarlar';
import { Kurallar } from './OyunSayfasi';
import { cevrimici } from '../sunucu';
import { cal } from '../ses/ses';

const IKON = {
  yeni: (c) => <><Rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke={c} strokeWidth="2.400" /><Path d="M12 7.500v9M7.500 12h9" stroke={c} strokeWidth="2.800" strokeLinecap="round" /></>,
  gun: (c) => <><Circle cx="12" cy="12" r="5" fill={c} /><Path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2.100 2.100M17.700 17.700l2.100 2.100M4.200 19.800l2.100-2.100M17.700 6.300l2.100-2.100" stroke={c} strokeWidth="2.400" strokeLinecap="round" /></>,
  kurulu: (c) => <Path d="M2 9h20M5 9v11M19 9v11M8 9l1-5h6l1 5" fill="none" stroke={c} strokeWidth="2.600" strokeLinecap="round" />,
  kayitli: (c) => <Path d="M6 3h12v18l-6-5-6 5Z" fill="none" stroke={c} strokeWidth="2.600" strokeLinejoin="round" />,
  arkadas: (c) => <><Circle cx="8" cy="8" r="4" fill={c} /><Path d="M1 21c0-6 3-8 7-8s7 2 7 8Z" fill={c} /><Circle cx="17" cy="9" r="3" fill="none" stroke={c} strokeWidth="2.200" /><Path d="M17 14c4 0 6 2 6 6" fill="none" stroke={c} strokeWidth="2.200" /></>,
  ayar: (c) => <><Path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1" stroke={c} strokeWidth="2.600" strokeLinecap="round" /><Circle cx="15" cy="6" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /><Circle cx="9" cy="12" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /><Circle cx="17" cy="18" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /></>,
};
const durumAdi = (d) => (d === 'oynaniyor' ? 'oyun sürüyor' : d === 'bitti' ? 'oyun bitti' : 'oyuncu bekliyor');

export default function Ana({ masa, git, istek, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const a = useAyar();
  const kenar = useSafeAreaInsets();
  const ref = useRef(null);
  const [say, setSay] = useState({ kurulu: 0, kayitli: 0, kisi: 0, yeni: 0, gun: null });
  useEffect(() => { odakla(ref); }, []);
  useEffect(() => { Promise.all([istek('masalar'), istek('kayitlar'), istek('oyuncular'), istek('mesajlar'), istek('gunluk')]).then(([a, b, c, d, e]) => setSay({ gun: e.tamam ? e.veri : null, kisi: c.tamam ? c.veri.length : 0, yeni: d.tamam ? d.veri.reduce((t, x) => t + x.yeni, 0) : 0, kurulu: a.tamam ? a.veri.filter((m) => !masa || m.id !== masa.id).length : 0, kayitli: b.tamam ? b.veri.length : 0 })); }, [tik, masa && masa.id]);
  // Rotorda son oynanan oyunlar: ana ekrandan çıkmadan masa kurulur
  const hizliKur = masa ? null : a.sonOyunlar.filter(oyunBul).map((id) => ({ e: `${oyunBul(id).ad} masası kur`, bas: async () => { const y = await istek('masaKur', masaIstegi(a, oyunBul(id), cevrimici)); if (!y.tamam) return hataSoyle(y.hata); git('masa'); } }));
  const gunBas = async () => {
    if (masa && !masa.izleyici) return hataSoyle(`Önce ${oyunBul(masa.oyun).ad} masanı bitir, kaydet ya da ondan ayrıl.`);
    const y = await istek('masaKur', masaIstegi(a, oyunBul(say.gun.oyun), cevrimici)); if (!y.tamam) return hataSoyle(y.hata); git('masa');
  };
  const kaydet = async () => { const y = await istek('masaKaydet'); if (!y.tamam) return hataSoyle(y.hata); bildir('Masa kaydedildi'); };
  const Dugme = ({ ikon, e, ek, bas, ana, eylemler }) => <Tas eylemler={eylemler} tur={ana ? 'ana' : 'koyu'} orta={false} e={e} alt={ek} etiket={ek ? `${e}, ${ek}` : e} bas={bas} simge={<View {...GIZLI} style={{ width: 34, alignItems: 'center' }}><Svg width="28" height="28" viewBox="0 0 24 24">{IKON[ikon](ana ? r.murekkep : r.fildisi)}</Svg></View>} />;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: r.zemin }} contentContainerStyle={{ flexGrow: 1, paddingTop: kenar.top + ARA.l, paddingBottom: kenar.bottom + ARA.l, paddingHorizontal: ARA.l, width: '100%', maxWidth: 620, alignSelf: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.m, marginBottom: ARA.xl }}>
        <Logo boy={52} />
        <Yazi ref={ref} boy="dev" agirlik="agir" baslik stil={{ flex: 1 }}>Masabaşı</Yazi>
      </View>
      <View style={{ gap: ARA.m }}>
        {masa ? <Tas tur="ana" orta={false} e={`${oyunBul(masa.oyun).ad} ${masa.izleyici ? 'izlemeye' : 'masana'} dön`} alt={durumAdi(masa.durum)} etiket={`${oyunBul(masa.oyun).ad} ${masa.izleyici ? 'izlemeye' : 'masana'} dön, ${durumAdi(masa.durum)}`} simge={<View {...GIZLI}><OyunSimge o={oyunBul(masa.oyun)} boy={34} /></View>} bas={() => git('masa')} eylemler={masa.kurucu && masa.durum !== 'bitti' ? [{ e: masa.durum === 'oynaniyor' ? 'Kaydet ve kapat' : 'Masayı kaydet', bas: kaydet }] : null} /> : null}
        <Dugme ana={!masa} ikon="yeni" e="Yeni masa kur" eylemler={hizliKur} bas={() => git('yeniMasa')} />
        {say.gun && oyunBul(say.gun.oyun) ? <Dugme ikon="gun" e={`Günün oyunu: ${oyunBul(say.gun.oyun).ad}`} ek={(say.gun.tamam ? 'bugün kazandın' : 'kazanırsan 50 puan') + (say.gun.seri > 1 ? `, ${say.gun.seri} gün üst üste` : '')} bas={gunBas} /> : null}
        <Dugme ikon="kurulu" e="Kurulu masalar" ek={say.kurulu ? `${say.kurulu} masa` : 'masa yok'} bas={() => git('kurulu')} />
        <Dugme ikon="kayitli" e="Kayıtlı masalar" ek={say.kayitli ? `${say.kayitli} masa` : 'kayıt yok'} bas={() => git('kayitli')} />
        <Dugme ikon="arkadas" e="Oyun salonu" ek={!cevrimici ? null : say.yeni ? `${say.yeni} yeni mesaj` : `${say.kisi} kişi çevrimiçi`} bas={() => git('salon')} />
        <Dugme ikon="ayar" e="Ayarlar" bas={() => git('ayarlar')} />
      </View>
    </ScrollView>
  );
}

// Oyuna dokununca masa kurulur; seçenekler masada ayarlanır
export function YeniMasa({ geri, git, istek, masa, hataSoyle, bildir }) {
  const { width } = useWindowDimensions();
  const a = useAyar();
  const [soru, setSoru] = useState(null);
  const [kural, setKural] = useState(null);
  const mesgul = useRef(false);
  const kol = width > 600 ? 6 : 4;
  const en = Math.floor((Math.min(width, 760) - ARA.l * 2 - 10 * (kol - 1)) / kol);
  const obek = OBEKLER.find((x) => x[0] === a.obek) || OBEKLER[0];
  const kur = async (id, basla) => {
    if (mesgul.current) return;
    mesgul.current = true;
    const y = await istek('masaKur', masaIstegi(a, oyunBul(id), cevrimici));
    mesgul.current = false;
    if (!y.tamam) return hataSoyle(y.hata);
    if (basla) {
      const z = await istek('baslat', { doldur: true, zorluk: a.zorluk });
      if (!z.tamam) hataSoyle(z.hata); else ayarYaz({ sonOyunlar: [id, ...a.sonOyunlar.filter((x) => x !== id)].slice(0, 6) });
    }
    git('masa');
  };
  // Bu oyunda oyuncu bekleyen masa varsa önce o önerilir
  const [acikMasa, setAcikMasa] = useState(null);
  const sec = async (o) => {
    if (masa && !masa.izleyici) return setSoru(o);
    if (cevrimici) { const y = await istek('masalar'); const l = y.tamam ? y.veri.filter((m) => m.oyun === o.id && m.durum === 'bekliyor' && m.dolu < m.enCok) : []; if (l.length) return setAcikMasa({ o, l }); }
    kur(o.id);
  };
  const otur = async (id) => { const y = await istek('katil', { id }); setAcikMasa(null); if (!y.tamam) return hataSoyle(y.hata); git('masa'); };
  const once = async (i, m) => { const y = await istek(i); if (!y.tamam) return hataSoyle(y.hata); if (m) bildir(m); const o = soru; setSoru(null); kur(o.id); };
  return (
    <Sayfa ad="Yeni masa" geri={geri}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: ARA.l }}>
        {OBEKLER.map(([ad, l]) => <Tas key={ad} e={ad} etiket={`${ad === obek[0] ? 'Seçili, ' : ''}${ad}, ${l.length} oyun`} secili={ad === obek[0]} ses="secildi" dar stil={{ flexGrow: 1, flexBasis: '30%' }} bas={() => ayarYaz({ obek: ad })} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: 10 }}>
        {obek[1].map((o) => (
          <Pressable key={o.id} accessible accessibilityRole="button" accessibilityLabel={o.ad} onPress={() => { cal('dugme'); sec(o); }} {...rotor([{ e: 'Bilgisayarla hemen oyna', bas: () => (masa && !masa.izleyici ? setSoru(o) : kur(o.id, true)) }, { e: 'Kurallarını oku', bas: () => setKural(o) }])} style={({ pressed }) => ({ width: en, alignItems: 'center', transform: [{ translateY: pressed ? 3 : 0 }] })}>
            <View {...GIZLI} style={{ alignItems: 'center' }}><OyunSimge o={o} boy={en - 6} /><Yazi boy="kucuk" agirlik="kalin" numberOfLines={2} stil={{ textAlign: 'center', marginTop: 4, fontSize: 14, lineHeight: 17 }}>{o.ad}</Yazi></View>
          </Pressable>
        ))}
      </View>
      <Panel acik={!!kural} ad={kural ? `${kural.ad} kuralları` : ''} kapat={() => setKural(null)} kapatAd="Kapat">{kural ? <Kurallar o={kural} /> : null}</Panel>
      <Panel acik={!!acikMasa} ad={acikMasa ? `Oyuncu bekleyen ${acikMasa.o.ad} masası var` : ''} kapat={() => setAcikMasa(null)}>
        {acikMasa ? acikMasa.l.slice(0, 5).map((m, i) => <Tas key={m.id} tur={i ? 'koyu' : 'ana'} e={`${m.kuran} masasına otur, ${m.dolu} / ${m.enCok} kişi`} bas={() => otur(m.id)} />) : null}
        <Tas e="Yeni masa kur" bas={() => { const o = acikMasa.o; setAcikMasa(null); kur(o.id); }} />
      </Panel>
      <Panel acik={!!soru} ad="Zaten bir masan var" metin={masa ? `${oyunBul(masa.oyun).ad} masan açık, ${durumAdi(masa.durum)}.` : ''} kapat={() => setSoru(null)}>
        <Tas tur="ana" e="O masaya dön" bas={() => { setSoru(null); git('masa'); }} />
        {masa && masa.kurucu && masa.durum === 'oynaniyor' ? <Tas e="Onu kaydet, yeni masa kur" bas={() => once('masaKaydet', 'Masa kaydedildi')} /> : null}
        <Tas tehlike e="Ondan ayrıl, yeni masa kur" bas={() => once('ayril')} />
      </Panel>
    </Sayfa>
  );
}

export function Kurulu({ geri, git, istek, masa, tik, hataSoyle }) {
  const { r } = useTema();
  const [l, setL] = useState([]);
  const [no, setNo] = useState('');
  const [panel, setPanel] = useState(false);
  useEffect(() => { istek('masalar').then((y) => y.tamam && setL(y.veri)); }, [tik, masa && masa.id]);
  const katil = async (id) => { const y = await istek('katil', { id }); if (!y.tamam) return hataSoyle(y.hata); setPanel(false); git('masa'); };
  const izle = async (id) => { const y = await istek('izle', { id }); if (!y.tamam) return hataSoyle(y.hata); git('masa'); };
  const suren = (m) => m.durum === 'oynaniyor' && !m.yerin;
  const diger = l.filter((m) => !masa || m.id !== masa.id).sort((x, y) => suren(x) - suren(y));
  return (
    <Sayfa ad="Kurulu masalar" geri={geri} alt={cevrimici ? <Tas e="Masa numarasıyla otur" bas={() => setPanel(true)} /> : null}>
      {masa ? <Satir simge={<OyunSimge o={oyunBul(masa.oyun)} boy={42} />} e={`${oyunBul(masa.oyun).ad}, ${masa.izleyici ? 'izliyorsun' : 'senin masan'}`} deger={durumAdi(masa.durum)} bas={() => git('masa')} /> : null}
      {diger.map((m, i) => <Satir key={m.id} simge={<OyunSimge o={oyunBul(m.oyun)} boy={42} />} e={oyunBul(m.oyun).ad} deger={m.yerin ? `Yerin duruyor, ${durumAdi(m.durum)}. Masada ${m.adlar.join(', ')}` : suren(m) ? `İzle, oyun sürüyor. Masada ${m.adlar.join(', ')}` : `${m.kuran} kurdu, ${m.dolu} / ${m.enCok} kişi`} son={i === diger.length - 1} bas={() => (suren(m) ? izle(m.id) : katil(m.id))} />)}
      {!diger.length ? <Yazi renk={r.soluk} stil={{ marginTop: ARA.l }}>{cevrimici ? 'Başka kurulu masa yok. Yeni masa kurarsan başkaları burada görüp katılabilir.' : 'Başka kurulu masa yok. Uygulama internet sunucusuna bağlanınca diğer oyuncuların masaları burada görünecek.'}</Yazi> : null}
      <Panel acik={panel} ad="Masa numarası" kapat={() => setPanel(false)}>
        <Girdi ad="Numara" value={no} onChangeText={setNo} keyboardType="number-pad" maxLength={4} />
        <Tas tur="ana" e="Masaya otur" bas={() => katil(no)} />
      </Panel>
    </Sayfa>
  );
}

const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = (an) => { const d = new Date(an), i = (x) => String(x).padStart(2, '0'); return `${d.getDate()} ${AY[d.getMonth()]} ${i(d.getHours())}.${i(d.getMinutes())}`; };
export function Kayitli({ geri, git, istek, masa, hataSoyle, bildir }) {
  const { r } = useTema();
  const [l, setL] = useState(null);
  const [sec, setSec] = useState(null);
  const yukle = () => istek('kayitlar').then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); }, []);
  const sil = async (k) => { const y = await istek('kayitSil', { id: k.id }); setSec(null); if (!y.tamam) return hataSoyle(y.hata); bildir('Kayıt silindi'); yukle(); };
  const ac = async (k) => { const y = await istek('kayitAc', { id: k.id }); setSec(null); if (!y.tamam) return hataSoyle(y.hata); git('masa'); };
  return (
    <Sayfa ad="Kayıtlı masalar" geri={geri}>
      {(l || []).map((k, i) => <Satir key={k.id} simge={<OyunSimge o={oyunBul(k.oyun)} boy={42} />} e={oyunBul(k.oyun).ad} deger={`${k.durum === 'oynaniyor' ? 'Yarım oyun' : 'Hazır masa'}, ${k.adlar.length ? k.adlar.join(', ') + ' ile, ' : ''}${tarih(k.an)}`} son={i === l.length - 1} bas={() => setSec(k)} eylemler={[{ e: k.durum === 'oynaniyor' ? 'Oyuna devam et' : 'Masayı aç', bas: () => ac(k) }, { e: 'Kaydı sil', bas: () => sil(k) }]} />)}
      {l && !l.length ? <Yazi renk={r.soluk}>Kayıtlı masan yok. Bir masadayken Menü ya da Seçenekler içinden kaydedebilirsin; yarım kalan oyun kaldığı yerden sürer.</Yazi> : null}
      <Panel acik={!!sec} ad={sec ? oyunBul(sec.oyun).ad : ''} metin={sec ? (masa ? 'Açmak için önce şimdiki masandan ayrılman gerekir.' : sec.durum === 'oynaniyor' ? 'Oyun kaldığı yerden sürecek.' : 'Masa aynı seçeneklerle kurulacak.') : ''} kapat={() => setSec(null)}>
        <Tas tur="ana" e={sec && sec.durum === 'oynaniyor' ? 'Oyuna devam et' : 'Masayı aç'} pasif={!!masa} bas={() => ac(sec)} />
        <Tas tehlike e="Kaydı sil" bas={() => sil(sec)} />
      </Panel>
    </Sayfa>
  );
}
