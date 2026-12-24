// Ana menü, yeni masa, kurulu masalar ve kayıtlı masalar
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg from 'react-native-svg';
import { IKON } from '../arayuz/ikon';
import { ARA, useTema } from '../arayuz/tema';
import { BosEkran, GIZLI, Girdi, Logo, odakla, Panel, Satir, Sayfa, Tas, Yazi } from '../arayuz/bilesen';
import { OyunSimge } from '../arayuz/gorsel';
import { OBEKLER, oyunBul } from '../oyunlar';
import { ayarYaz, masaIstegi, useAyar } from '../arayuz/ayarlar';
import { KategoriListesi, Kurallar, OyunListesi } from './OyunSayfasi';
import { cevrimici } from '../sunucu';
import { turnuvaOyunlari } from '../cekirdek/sunucu';

const durumAdi = (d) => (d === 'oynaniyor' ? 'oyun sürüyor' : d === 'bitti' ? 'oyun bitti' : 'oyuncu bekliyor');

export default function Ana({ masa, git, istek, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const a = useAyar();
  const kenar = useSafeAreaInsets();
  const ref = useRef(null);
  const [say, setSay] = useState({ kurulu: 0, kayitli: 0, kisi: 0, yeni: 0, gun: null });
  useEffect(() => { odakla(ref); }, []);
  useEffect(() => { Promise.all([istek('masalar'), istek('kayitlar'), istek('oyuncular'), istek('mesajlar'), istek('gunluk')]).then(([a, b, c, d, e]) => setSay({ gun: e.tamam ? e.veri : null, kisi: c.tamam ? c.veri.length : 0, yeni: d.tamam ? d.veri.reduce((t, x) => t + x.yeni, 0) : 0, kurulu: a.tamam ? a.veri.filter((m) => !masa || m.id !== masa.id).length + (masa && !masa.izleyici ? 1 : 0) : 0, kayitli: b.tamam ? b.veri.length : 0 })); }, [tik, masa && masa.id]);
  // Rotorda son oynanan oyunlar: ana ekrandan çıkmadan masa kurulur
  const hizliKur = masa ? null : a.sonOyunlar.filter(oyunBul).map((id) => ({ e: `${oyunBul(id).ad} masası kur`, bas: async () => { const y = await istek('masaKur', masaIstegi(a, oyunBul(id))); if (!y.tamam) return hataSoyle(y.hata); git('masa'); } }));
  const gunBas = async () => {
    if (masa && !masa.izleyici) return hataSoyle(`Önce ${oyunBul(masa.oyun).ad} masanı bitir, kaydet ya da ondan ayrıl.`);
    const y = await istek('masaKur', masaIstegi(a, oyunBul(say.gun.oyun))); if (!y.tamam) return hataSoyle(y.hata); git('masa');
  };
  const kaydet = async () => { const y = await istek('masaKaydet'); if (!y.tamam) return hataSoyle(y.hata); bildir('Masa kaydedildi'); };
  // Ana ekran tek sütun listedir: her satır bir iş; sayı yalnız varsa yazılır
  const satir = (ikon, e, bas, p = {}) => <Satir key={ikon} e={e} bas={bas} simge={<View style={{ width: 34, alignItems: 'center' }}><Svg width="30" height="30" viewBox="0 0 24 24">{IKON[ikon](p.on ? r.safran : r.fildisi)}</Svg></View>} deger={p.ek || undefined} yan={p.yan} eylemler={p.eylemler} son={p.son} />;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: r.zemin }} contentContainerStyle={{ flexGrow: 1, paddingTop: kenar.top + ARA.l, paddingBottom: kenar.bottom + ARA.l, paddingHorizontal: ARA.l, width: '100%', maxWidth: 620, alignSelf: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.m, marginBottom: ARA.xl }}>
        <Logo boy={52} />
        <Yazi ref={ref} boy="dev" agirlik="agir" baslik stil={{ flex: 1 }}>Masabaşı</Yazi>
      </View>
      <View>
        {masa ? <Satir e={`${oyunBul(masa.oyun).ad} ${masa.izleyici ? 'izlemeye' : 'masana'} dön`} deger={durumAdi(masa.durum)} simge={<OyunSimge o={oyunBul(masa.oyun)} boy={34} />} bas={() => git('masa')} eylemler={masa.kurucu && !masa.turnuva && masa.durum === 'oynaniyor' ? [{ e: 'Masayı kaydet', bas: kaydet }] : null} /> : null}
        {satir('yeni', 'Yeni masa kur', () => git('yeniMasa'), { on: true, eylemler: hizliKur })}
        {say.gun && oyunBul(say.gun.oyun) ? satir('gun', `Günün oyunu: ${oyunBul(say.gun.oyun).ad}`, gunBas, { ek: (say.gun.tamam ? 'bugün kazandın' : 'kazanırsan 50 puan') + (say.gun.seri > 1 ? `, ${say.gun.seri} gün üst üste` : '') }) : null}
        {satir('kurulu', 'Kurulu masalar', () => git('kurulu'), { yan: true, ek: say.kurulu ? `${say.kurulu} masa` : null })}
        {satir('kayitli', 'Kayıtlı masalar', () => git('kayitli'), { yan: true, ek: say.kayitli ? `${say.kayitli} masa` : null })}
        {satir('arkadas', 'Oyun salonu', () => git('salon'), { ek: !cevrimici ? null : say.yeni ? `${say.yeni} yeni mesaj` : `${say.kisi} kişi çevrimiçi` })}
        {satir('ayar', 'Ayarlar', () => git('ayarlar'), { son: true })}
      </View>
    </ScrollView>
  );
}

// Oyuna dokununca masa kurulur; seçenekler masada ayarlanır
export function YeniMasa({ geri, git }) {
  return <Sayfa ad="Yeni masa" geri={geri}><KategoriListesi sec={(ad) => git('kategori', { ad })} /></Sayfa>;
}

// Bir kategorinin oyunları; turnuva için açıldıysa seçilen oyunla turnuva kurulur
export function Kategori({ ad, turnuva, geri, git, istek, masa, hataSoyle, bildir }) {
  const a = useAyar();
  const [soru, setSoru] = useState(null);
  const [kural, setKural] = useState(null);
  const mesgul = useRef(false);
  const oyunlar = OBEKLER.find((x) => x[0] === ad)[1].filter((o) => !turnuva || turnuvaOyunlari().includes(o));
  const kur = async (id, basla) => {
    if (mesgul.current) return;
    mesgul.current = true;
    const y = await istek('masaKur', masaIstegi(a, oyunBul(id)));
    mesgul.current = false;
    if (!y.tamam) return hataSoyle(y.hata);
    if (basla) {
      const z = await istek('baslat', { doldur: true });
      if (!z.tamam) hataSoyle(z.hata); else ayarYaz({ sonOyunlar: [id, ...a.sonOyunlar.filter((x) => x !== id)].slice(0, 6) });
    }
    git('masa');
  };
  // Bu oyunda oyuncu bekleyen masa varsa önce o önerilir
  const [acikMasa, setAcikMasa] = useState(null);
  const sec = async (o) => {
    if (turnuva) { const y = await istek('turnuvaKur', { oyun: o.id }); if (!y.tamam) return hataSoyle(y.hata); return geri(); }
    if (masa && !masa.izleyici) return setSoru(o);
    if (cevrimici) { const y = await istek('masalar'); const l = y.tamam ? y.veri.filter((m) => m.oyun === o.id && m.durum === 'bekliyor' && m.dolu < m.enCok) : []; if (l.length) return setAcikMasa({ o, l }); }
    kur(o.id);
  };
  const otur = async (id) => { const y = await istek('katil', { id }); setAcikMasa(null); if (!y.tamam) return hataSoyle(y.hata); git('masa'); };
  const once = async (i, m) => { const y = await istek(i); if (!y.tamam) return hataSoyle(y.hata); if (m) bildir(m); const o = soru; setSoru(null); kur(o.id); };
  return (
    <Sayfa ad={ad} geri={geri}>
      <OyunListesi oyunlar={oyunlar} sec={sec} eylemler={(o) => [!turnuva && { e: 'Botla hemen oyna', bas: () => (masa && !masa.izleyici ? setSoru(o) : kur(o.id, true)) }, { e: 'Kurallarını oku', bas: () => setKural(o) }]} />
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
  const suren = (m) => m.durum === 'oynaniyor' && !m.yerin, izlenir = (m) => suren(m) || (!m.yerin && m.dolu >= m.enCok);
  const diger = l.filter((m) => !masa || m.id !== masa.id).sort((x, y) => suren(x) - suren(y));
  return (
    <Sayfa ad="Kurulu masalar" geri={geri} alt={cevrimici ? <Tas e="Masa numarasıyla otur" bas={() => setPanel(true)} /> : null}>
      {masa ? <Satir simge={<OyunSimge o={oyunBul(masa.oyun)} boy={42} />} e={`${oyunBul(masa.oyun).ad}, ${masa.izleyici ? 'izliyorsun' : 'senin masan'}`} deger={`${masa.acik ? '' : 'Gizli, '}${durumAdi(masa.durum)}, ${masa.koltuklar.length} / ${oyunBul(masa.oyun).enCok} kişi`} bas={() => git('masa')} /> : null}
      {diger.map((m, i) => <Satir key={m.id} simge={<OyunSimge o={oyunBul(m.oyun)} boy={42} />} e={oyunBul(m.oyun).ad} deger={m.yerin ? `Yerin duruyor, ${durumAdi(m.durum)}. Masada ${m.adlar.join(', ')}` : izlenir(m) ? `İzle, ${suren(m) ? 'oyun sürüyor' : 'masa dolu'}. Masada ${m.adlar.join(', ')}` : `${m.kuran} kurdu, ${m.dolu} / ${m.enCok} kişi`} son={i === diger.length - 1} bas={() => (izlenir(m) ? izle(m.id) : katil(m.id))} />)}
      {!diger.length ? <BosEkran simge={<Svg width="64" height="64" viewBox="0 0 24 24">{IKON.kurulu(r.kenar)}</Svg>} metin={cevrimici ? 'Başka kurulu masa yok. Yeni masa kurarsan başkaları burada görüp katılabilir.' : 'Başka kurulu masa yok. Uygulama internet sunucusuna bağlanınca diğer oyuncuların masaları burada görünecek.'}>{masa ? null : <Tas tur="ana" e="Yeni masa kur" bas={() => git('yeniMasa')} />}</BosEkran> : null}
      <Panel acik={panel} ad="Masa numarası" kapat={() => setPanel(false)}>
        <Girdi ad="Numara" value={no} onChangeText={setNo} keyboardType="number-pad" maxLength={4} />
        <Tas tur="ana" e="Masaya otur" bas={() => katil(no)} />
      </Panel>
    </Sayfa>
  );
}

const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = (an) => { const d = new Date(an), i = (x) => String(x).padStart(2, '0'); return `${d.getDate()} ${AY[d.getMonth()]} ${i(d.getHours())}.${i(d.getMinutes())}`; };
// Dokununca oyun kaldığı yerden sürer. Kayıtta başka gerçek oyuncu varsa önce ona sorulur (kayitCagri)
export function Kayitli({ geri, git, istek, masa, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [l, setL] = useState(null);
  const [sil, setSil] = useState(null); // 'liste' ya da silinecek kayıt
  const yukle = () => istek('kayitlar').then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); }, [tik]);
  const silAd = (k) => (k.ortak.length ? 'Kayıtlı oyundan ayrıl' : 'Kaydı sil');
  const kaldir = async (k) => { const y = await istek('kayitSil', { id: k.id }); setSil(null); if (!y.tamam) return hataSoyle(y.hata); bildir(k.ortak.length ? 'Kayıtlı oyundan ayrıldın, kayıt silindi' : 'Kayıt silindi'); yukle(); };
  const ac = async (k) => { const y = await istek('kayitAc', { id: k.id }); if (!y.tamam) return hataSoyle(y.hata); if (y.veri.cagri) return bildir(`${y.veri.sorulan.join(' ve ')} oyuncusuna soruldu. Katılınca masa açılacak.`); git('masa'); };
  const alt = (k) => `${k.adlar.length ? k.adlar.join(', ') + ' ile, ' : ''}${tarih(k.an)}`;
  return (
    <Sayfa ad="Kayıtlı masalar" geri={geri} alt={l && l.length ? <Tas e="Kayıt sil" bas={() => setSil('liste')} /> : null}>
      {(l || []).map((k, i) => <Satir key={k.id} simge={<OyunSimge o={oyunBul(k.oyun)} boy={42} />} e={oyunBul(k.oyun).ad} deger={alt(k)} son={i === l.length - 1} bas={() => ac(k)} eylemler={[{ e: silAd(k), bas: () => setSil(k) }]} />)}
      {l && !l.length ? <BosEkran simge={<Svg width="64" height="64" viewBox="0 0 24 24">{IKON.kayitli(r.kenar)}</Svg>} metin="Kayıtlı masan yok. Oyun sürerken Seçenekler'den masayı kaydedebilirsin; oyun kaldığı yerden sürer.">{masa ? null : <Tas tur="ana" e="Yeni masa kur" bas={() => git('yeniMasa')} />}</BosEkran> : null}
      <Panel acik={sil === 'liste'} ad="Hangi kayıt silinsin?" kapat={() => setSil(null)}><View>{(l || []).map((k) => <Satir key={k.id} tehlike e={oyunBul(k.oyun).ad} deger={alt(k)} bas={() => setSil(k)} />)}</View></Panel>
      <Panel acik={!!sil && sil !== 'liste'} ad={sil && sil.id ? `${oyunBul(sil.oyun).ad} kaydı silinsin mi?` : ''} metin={sil && sil.id && sil.ortak.length ? `Kayıt ${sil.ortak.join(' ve ')} için de silinir, ona haber gider.` : undefined} kapat={() => setSil(null)}>
        <Tas tehlike e={sil && sil.id ? silAd(sil) : ''} bas={() => kaldir(sil)} />
      </Panel>
    </Sayfa>
  );
}
