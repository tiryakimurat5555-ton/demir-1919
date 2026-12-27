// Mesajlar sekmesi (özel mesajlar, genel sohbet), sıralama ve turnuva
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { KategoriListesi } from './OyunSayfasi';
import { ARA, useTema } from '../arayuz/tema';
import { AltSekmeler, Bolum, Girdi, Govde, Satir, Sayfa, SecimSatiri, Tas, Yazi } from '../arayuz/bilesen';
import { KisiSimge, OyunSimge } from '../arayuz/gorsel';
import { OYUNLAR, oyunBul } from '../oyunlar';
import { cevrimici, sunucu } from '../sunucu';
import { TURLAR, turnuvaOyunlari } from '../cekirdek/sunucu';
import { Bos, kisiEylemleri } from './Kisiler';
import { cal } from '../ses/ses';
import { mikrofonVar } from '../arayuz/telefon';
import { SesKaydi, dinle, dinlemeyiKes } from './SesliMesaj';
import { soyle } from '../ses/anlatici';
import { ham } from '../dil';

const saat = (an) => { const d = new Date(an), i = (x) => String(x).padStart(2, '0'); return `${i(d.getHours())}.${i(d.getMinutes())}`; };

function YaziKutusu({ gonder }) {
  const [m, setM] = useState('');
  const yolla = async () => { if (m.trim() && await gonder(m)) { setM(''); cal('mesaj'); } };
  return (
    <View>
      <Girdi ad="Mesaj" value={m} onChangeText={setM} maxLength={200} autoCapitalize="sentences" autoCorrect returnKeyType="send" submitBehavior="submit" onSubmitEditing={yolla} />
      <Tas stil={{ marginTop: ARA.s }} e="Gönder" ses={null} bas={yolla} />
    </View>
  );
}

// Mesajlar sekmesi: özel mesajlar ve genel sohbet
export function MesajIci(p) {
  const sekmeler = <AltSekmeler l={[['ozel', 'Özel mesajlar', p.say.mesaj], ['genel', 'Genel sohbet']]} v={p.alt} sec={p.setAlt} />, genel = p.alt === 'genel';
  return <Govde kayRef={p.kayRef} ust={<>{sekmeler}{genel && cevrimici ? <YaziKutusu gonder={async (m) => { const y = await p.istek('salonYaz', { m }); if (!y.tamam) p.hataSoyle(y.hata); return y.tamam; }} /> : null}</>}>{genel ? <GenelSohbet {...p} /> : <OzelMesajlar {...p} />}</Govde>;
}
function GenelSohbet(p) {
  const [l, setL] = useState(null);
  const yukle = () => p.istek('salon').then((y) => y.tamam && setL(y.veri));
  useEffect(() => {
    if (!cevrimici) return;
    yukle();
    return sunucu().dinle((tur, v) => { if (tur === 'surdu') yukle(); if (tur !== 'salon') return; setL((q) => [...(q || []), v].slice(-100)); if (!v.ben) { cal('mesaj'); soyle(`${v.ad}: ${ham(v.m)}`); } });
  }, []);
  if (!cevrimici) return <Bos ikon="sohbet" metin="Uygulama internet sunucusuna bağlanınca bütün oyuncularla burada yazışabileceksin." />;
  return (
    <>
      <Bolum ad="Yazılanlar, yeniden eskiye">
        {[...(l || [])].reverse().map((x) => <Satir key={x.no} e={`${x.ben ? 'Sen' : x.ad}: ${ham(x.m)}`} deger={saat(x.an)} bas={x.ben ? undefined : () => p.git('oyuncu', { ad: x.ad })} eylemler={x.ben ? null : kisiEylemleri(x, { ...p, bitti: yukle })} />)}
        {l && !l.length ? <Bos ikon="sohbet" metin="Henüz kimse bir şey yazmadı." /> : null}
      </Bolum>
    </>
  );
}
function OzelMesajlar({ git, istek, tik, hataSoyle, bildir }) {
  const [l, setL] = useState(null);
  const yukle = () => istek('mesajlar').then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); }, [tik]);
  const sil = async (x) => { const y = await istek('mesajSil', { ad: x.ad }); if (!y.tamam) return hataSoyle(y.hata); bildir('Yazışma silindi'); yukle(); };
  return (
    <>
      {(l || []).map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={x.yeni ? `${x.yeni} yeni, ${x.ad}` : x.ad} deger={`${x.benden ? 'Sen: ' : ''}${/^Sesli mesaj/.test(x.son) ? x.son : ham(x.son)}`} son={i === l.length - 1} bas={() => git('yazisma', { ad: x.ad })} eylemler={[{ e: 'Profilini gör', bas: () => git('oyuncu', { ad: x.ad }) }, { e: 'Yazışmayı sil', bas: () => sil(x) }]} />)}
      {l && !l.length ? <Bos ikon="mesaj" metin="Mesajın yok. Bir oyuncuya profilinden ya da adının üstündeki rotor eylemlerinden yazabilirsin." /> : null}
    </>
  );
}

export function Yazisma({ geri, istek, ad, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [l, setL] = useState([]);
  const yukle = () => istek('mesajOku', { ad }).then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); const b = sunucu().dinle((tur, v) => { if (tur === 'mesaj' && v.ad === ad) { cal('ozelmesaj'); soyle(ham(v.m)); yukle(); } }); return () => { b(); dinlemeyiKes(); }; }, []);
  const calSes = (s) => dinle(s.ses, async () => { const y = await istek('sesAl', { ad, id: s.ses }); if (!y.tamam) hataSoyle(y.hata); return y.tamam && y.veri; }, hataSoyle);
  return (
    <Sayfa ad={ad} geri={geri} ust={<>
      <YaziKutusu gonder={async (m) => { const y = await istek('mesajYaz', { ad, m }); if (!y.tamam) hataSoyle(y.hata); else yukle(); return y.tamam; }} />
      {cevrimici && mikrofonVar ? <SesKaydi hataSoyle={hataSoyle} bildir={bildir} gonder={async (v, sn) => { const y = await istek('sesYolla', { ad, v, sn }); if (!y.tamam) hataSoyle(y.hata); else yukle(); return y.tamam; }} /> : null}
    </>}>
      <Bolum ad="Yazışma, yeniden eskiye">
        {[...l].reverse().map((s, i) => <Satir key={l.length - i} e={`${s.ben ? 'Sen' : ad}: ${ham(s.m)}`} deger={saat(s.an)} ses={null} bas={s.ses ? () => calSes(s) : undefined} />)}
        {!l.length ? <Yazi renk={r.soluk}>Henüz yazışmadınız.</Yazi> : null}
      </Bolum>
      {l.length ? <Tas stil={{ marginTop: ARA.l }} tehlike e="Yazışmayı sil" bas={async () => { const y = await istek('mesajSil', { ad }); if (!y.tamam) return hataSoyle(y.hata); bildir('Yazışma silindi'); geri(); }} /> : null}
    </Sayfa>
  );
}

export function Siralama({ geri, git, istek, profil }) {
  const { r } = useTema();
  const [oyun, setOyun] = useState('');
  const [l, setL] = useState(null);
  useEffect(() => { istek('siralama', { oyun }).then((y) => y.tamam && setL(y.veri)); }, [oyun]);
  return (
    <Sayfa ad="Sıralama" geri={geri} ust={<SecimSatiri ad="Oyun" v={oyun} secenekler={[['', 'Hepsi, puana göre'], ...OYUNLAR.map((o) => [o.id, o.ad])]} sec={setOyun} son />}>
      {(l || []).map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={`${i + 1}. ${x.ad === profil.ad ? 'Sen' : x.ad}`} deger={oyun ? `${x.puan} galibiyet` : `${x.puan} puan, ${x.seviye}. seviye`} son={i === l.length - 1} bas={cevrimici && x.ad !== profil.ad ? () => git('oyuncu', { ad: x.ad }) : undefined} />)}
      {l && !l.length ? <Yazi renk={r.soluk} stil={{ marginTop: ARA.m }}>{oyun ? 'Bu oyunu henüz kazanan yok.' : 'Henüz puan alan yok.'}</Yazi> : null}
      {!cevrimici ? <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: ARA.l }}>Şimdilik yalnız bu telefondaki hesaplar.</Yazi> : null}
    </Sayfa>
  );
}

// Turnuva: üç tur, her turda daha güçlü bir bilgisayar
export function Turnuva({ geri, git, istek, masa, hataSoyle }) {
  const { r } = useTema();
  const [t, setT] = useState(undefined);
  const yukle = () => istek('turnuva').then((y) => y.tamam && setT(y.veri));
  useEffect(() => { yukle(); }, []);
  const mac = async () => { const y = await istek('turnuvaMac'); if (!y.tamam) return hataSoyle(y.hata); git('masa'); };
  if (t === undefined) return <Sayfa ad="Turnuva" geri={geri} />;
  const surer = t && t.durum === 'suruyor', baskaMasa = masa && !masa.turnuva;
  return (
    <Sayfa ad="Turnuva" geri={geri} alt={surer ? <Tas tur="ana" e={masa && masa.turnuva && masa.durum === 'oynaniyor' ? 'Maça dön' : 'Maça çık'} pasif={!!baskaMasa} bas={mac} /> : null}>
      {surer ? <>
        <View accessible style={{ flexDirection: 'row', gap: ARA.l, alignItems: 'center' }}><OyunSimge o={oyunBul(t.oyun)} boy={70} /><Yazi agirlik="agir" stil={{ flex: 1 }}>{`${oyunBul(t.oyun).ad} turnuvası, ${t.turAdi.toLocaleLowerCase('tr')}. Rakibin ${t.rakip}.`}</Yazi></View>
        {baskaMasa ? <Yazi renk={r.safran} stil={{ marginTop: ARA.m }}>Maça çıkmak için önce açık masandan ayrılman ya da onu kaydetmen gerekir.</Yazi> : null}
        <Bolum ad="Turlar">{TURLAR.map((ad, i) => <Satir key={ad} e={ad} yan deger={i < t.tur ? `${t.rakipler[i]} yenildi` : i === t.tur ? `Sırada ${t.rakipler[i]}` : 'Bekliyor'} son={i === 2} />)}</Bolum>
      </> : <>
        {t ? <Yazi agirlik="agir" stil={{ marginBottom: ARA.m }}>{t.durum === 'sampiyon' ? `${oyunBul(t.oyun).ad} turnuvasında şampiyon oldun.${t.kupa > 1 ? ` Toplam ${t.kupa} kupan var.` : ''}` : `${oyunBul(t.oyun).ad} turnuvasında ${t.turAdi.toLocaleLowerCase('tr')} turunda elendin.`}</Yazi> : null}
        <Yazi>Üç turda üç rakip, her turda daha güçlü. Kaybeden elenir, üçünü de yenen şampiyon olur ve 100 puan alır.</Yazi>
        <Bolum ad="Yeni turnuva, oyununu seç"><KategoriListesi uygun={(o) => turnuvaOyunlari().includes(o)} sec={(ad) => git('kategori', { ad, turnuva: true })} /></Bolum>
      </>}
    </Sayfa>
  );
}
