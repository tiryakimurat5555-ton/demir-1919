// Oyun salonu: genel sohbet, çevrimiçi oyuncular, özel mesajlar, sıralama
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg from 'react-native-svg';
import { IKON } from '../arayuz/ikon';
import { OyunIzgara } from './OyunSayfasi';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, Girdi, Panel, Satir, Sayfa, SecimSatiri, Tas, Yazi } from '../arayuz/bilesen';
import { KisiSimge, OyunSimge } from '../arayuz/gorsel';
import { OYUNLAR, oyunBul } from '../oyunlar';
import { cevrimici, sunucu } from '../sunucu';
import { TURLAR, turnuvaOyunlari } from '../cekirdek/sunucu';
import { cal } from '../ses/ses';
import { soyle } from '../ses/anlatici';

const saat = (an) => { const d = new Date(an), i = (x) => String(x).padStart(2, '0'); return `${i(d.getHours())}.${i(d.getMinutes())}`; };

export function Salon({ geri, git, istek, tik }) {
  const { r } = useTema();
  const [say, setSay] = useState({ kisi: 0, yeni: 0 });
  useEffect(() => { if (cevrimici) Promise.all([istek('oyuncular'), istek('mesajlar')]).then(([a, b]) => setSay({ kisi: a.tamam ? a.veri.length : 0, yeni: b.tamam ? b.veri.reduce((t, x) => t + x.yeni, 0) : 0 })); }, [tik]);
  const ikon = (a) => <Svg width="30" height="30" viewBox="0 0 24 24">{IKON[a](r.fildisi)}</Svg>;
  return (
    <Sayfa ad="Oyun salonu" geri={geri}>
      {cevrimici ? <>
        <Satir simge={ikon('sohbet')} e="Genel sohbet" bas={() => git('salonSohbet')} />
        <Satir simge={ikon('oyuncu')} e="Çevrimiçi oyuncular" yan deger={String(say.kisi)} bas={() => git('oyuncular')} />
        <Satir simge={ikon('mesaj')} e="Mesajlar" yan deger={say.yeni ? `${say.yeni} yeni` : 'yeni yok'} bas={() => git('mesajlar')} />
        <Satir simge={ikon('arkadas')} e="Arkadaşlar" bas={() => git('arkadaslar')} />
      </> : null}
      <Satir simge={ikon('kupa')} e="Turnuva" deger="Üç rakibi yen, 100 puan al" bas={() => git('turnuva')} />
      <Satir simge={ikon('sirala')} e="Sıralama" deger="Puanlar ve galibiyetler" son bas={() => git('siralama')} />
      {cevrimici ? null : <Yazi renk={r.soluk} stil={{ marginTop: ARA.l }}>Genel sohbet, çevrimiçi oyuncular, özel mesajlar ve arkadaşlar uygulama internet sunucusuna bağlanınca burada açılacak.</Yazi>}
    </Sayfa>
  );
}

// Bir oyuncuyla yapılabilecekler: hem rotorda hem panelde aynı liste
export function kisiEylemleri(x, { istek, git, masa, hataSoyle, bildir, bitti }) {
  const yap = async (i, v, m) => { const y = await istek(i, v); if (!y.tamam) return hataSoyle(y.hata); if (m) bildir(m); bitti && bitti(); return true; };
  const masamda = masa && !masa.izleyici && masa.durum === 'bekliyor';
  return [
    x.masa && !masa && { e: 'Masasına otur', bas: async () => { if (await yap('katil', { id: x.masa })) git('masa'); } },
    x.izle && !masa && { e: 'Oyununu izle', bas: async () => { if (await yap('izle', { id: x.izle })) git('masa'); } },
    masamda && { e: 'Masama davet et', bas: () => yap('davet', { ad: x.ad }, `${x.ad} davet edildi`) },
    { e: 'Mesaj yaz', bas: () => { bitti && bitti(); git('yazisma', { ad: x.ad }); } },
    { e: 'Profiline bak', bas: () => { bitti && bitti(); git('oyuncu', { ad: x.ad }); } },
    x.arkadas ? { e: 'Arkadaşlıktan çıkar', bas: () => yap('arkadasSil', { ad: x.ad }, `${x.ad} listenden çıkarıldı`) } : { e: 'Arkadaş ekle', bas: () => yap('arkadasEkle', { ad: x.ad }, `${x.ad} arkadaş listene eklendi`) },
    { e: 'Şikâyet et', bas: () => yap('sikayet', { ad: x.ad, neden: 'salon' }, 'Şikâyetin kaydedildi') },
    { e: 'Engelle', tehlike: true, bas: () => yap('engelle', { ad: x.ad }, `${x.ad} engellendi`) },
  ].filter(Boolean);
}
export const KisiPanel = ({ kisi, kapat, eylemler }) => <Panel acik={!!kisi} ad={kisi ? kisi.ad : ''} kapat={kapat}>{kisi ? eylemler(kisi).map((x) => <Tas key={x.e} e={x.e} tehlike={x.tehlike} bas={x.bas} />) : null}</Panel>;

export function Oyuncular(p) {
  const { r } = useTema();
  const [l, setL] = useState(null);
  const [kisi, setKisi] = useState(null);
  const yukle = useCallback(() => p.istek('oyuncular').then((y) => y.tamam && setL(y.veri)), []);
  useEffect(() => { yukle(); }, [p.tik]);
  const eylem = (x) => kisiEylemleri(x, { ...p, bitti: () => { setKisi(null); yukle(); } });
  return (
    <Sayfa ad="Çevrimiçi oyuncular" geri={p.geri}>
      {(l || []).map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={x.ad} deger={[x.arkadas && 'Arkadaşın', x.oyun ? `${oyunBul(x.oyun).ad} masasında${x.masa ? ', oyuncu bekliyor' : ''}` : 'Boşta', `${x.seviye}. seviye`].filter(Boolean).join(', ')} son={i === l.length - 1} bas={() => setKisi(x)} eylemler={eylem(x)} />)}
      {l && !l.length ? <Yazi renk={r.soluk}>Şu anda salonda senden başka kimse yok.</Yazi> : null}
      <KisiPanel kisi={kisi} kapat={() => setKisi(null)} eylemler={eylem} />
    </Sayfa>
  );
}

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

export function SalonSohbet(p) {
  const { r } = useTema();
  const [l, setL] = useState([]);
  const [kisi, setKisi] = useState(null);
  const yukle = () => p.istek('salon').then((y) => y.tamam && setL(y.veri));
  useEffect(() => {
    yukle();
    return sunucu().dinle((tur, v) => { if (tur === 'baglanti' && v) yukle(); if (tur !== 'salon') return; setL((q) => [...q, v].slice(-100)); if (!v.ben) { cal('mesaj'); soyle(`${v.ad}: ${v.m}`); } });
  }, []);
  const eylem = (x) => kisiEylemleri(x, { ...p, bitti: () => { setKisi(null); yukle(); } });
  return (
    <Sayfa ad="Genel sohbet" geri={p.geri}>
      <YaziKutusu gonder={async (m) => { const y = await p.istek('salonYaz', { m }); if (!y.tamam) p.hataSoyle(y.hata); return y.tamam; }} />
      <Bolum ad="Yazılanlar, yeniden eskiye">
        {[...l].reverse().map((s) => <Satir key={s.no} e={`${s.ben ? 'Sen' : s.ad}: ${s.m}`} deger={saat(s.an)} bas={s.ben ? undefined : () => setKisi({ ad: s.ad })} eylemler={s.ben ? null : eylem({ ad: s.ad })} />)}
        {!l.length ? <Yazi renk={r.soluk}>Henüz kimse bir şey yazmadı.</Yazi> : null}
      </Bolum>
      <KisiPanel kisi={kisi} kapat={() => setKisi(null)} eylemler={eylem} />
    </Sayfa>
  );
}

export function Mesajlar({ geri, git, istek, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [l, setL] = useState(null);
  const yukle = () => istek('mesajlar').then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); }, [tik]);
  const sil = async (x) => { const y = await istek('mesajSil', { ad: x.ad }); if (!y.tamam) return hataSoyle(y.hata); bildir('Yazışma silindi'); yukle(); };
  return (
    <Sayfa ad="Mesajlar" geri={geri}>
      {(l || []).map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={x.yeni ? `${x.yeni} yeni, ${x.ad}` : x.ad} deger={`${x.benden ? 'Sen: ' : ''}${x.son}`} son={i === l.length - 1} bas={() => git('yazisma', { ad: x.ad })} eylemler={[{ e: 'Yazışmayı sil', bas: () => sil(x) }]} />)}
      {l && !l.length ? <Yazi renk={r.soluk}>Mesajın yok. Bir oyuncuya Çevrimiçi oyuncular ya da Arkadaşlar ekranından yazabilirsin.</Yazi> : null}
    </Sayfa>
  );
}

export function Yazisma({ geri, istek, ad, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [l, setL] = useState([]);
  const yukle = () => istek('mesajOku', { ad }).then((y) => y.tamam && setL(y.veri));
  useEffect(() => { yukle(); return sunucu().dinle((tur, v) => { if (tur === 'mesaj' && v.ad === ad) { cal('mesaj'); soyle(v.m); yukle(); } }); }, []);
  return (
    <Sayfa ad={ad} geri={geri}>
      <YaziKutusu gonder={async (m) => { const y = await istek('mesajYaz', { ad, m }); if (!y.tamam) hataSoyle(y.hata); else yukle(); return y.tamam; }} />
      <Bolum ad="Yazışma, yeniden eskiye">
        {[...l].reverse().map((s, i) => <Satir key={l.length - i} e={`${s.ben ? 'Sen' : ad}: ${s.m}`} deger={saat(s.an)} />)}
        {!l.length ? <Yazi renk={r.soluk}>Henüz yazışmadınız.</Yazi> : null}
      </Bolum>
      {l.length ? <Tas stil={{ marginTop: ARA.l }} tehlike e="Yazışmayı sil" bas={async () => { const y = await istek('mesajSil', { ad }); if (!y.tamam) return hataSoyle(y.hata); bildir('Yazışma silindi'); geri(); }} /> : null}
    </Sayfa>
  );
}

// Başladığı oyunların kaçını sonuna kadar oynadığı
export const tamamlama = (x) => { const o = Object.values(x.istat).reduce((a, q) => a + q.o, 0); return o + x.yarim ? Math.round((o / (o + x.yarim)) * 100) : null; };
export function Oyuncu(p) {
  const { r } = useTema();
  const [x, setX] = useState(null);
  const yukle = () => p.istek('oyuncu', { ad: p.ad }).then((y) => (y.tamam ? setX(y.veri) : (p.hataSoyle(y.hata), p.geri())));
  useEffect(() => { yukle(); }, []);
  if (!x) return <Sayfa ad={p.ad} geri={p.geri} />;
  const v = Object.values(x.istat), t = tamamlama(x);
  const oy = Object.entries(x.istat).filter(([id]) => oyunBul(id)).sort((a, b) => b[1].o - a[1].o).slice(0, 5);
  return (
    <Sayfa ad={x.ad} geri={p.geri}>
      <View accessible style={{ flexDirection: 'row', gap: ARA.l, alignItems: 'center' }}>
        <KisiSimge n={x.simge} boy={72} />
        <View style={{ flex: 1 }}>
          <Yazi agirlik="agir">{`${x.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı'}, ${x.seviye}. seviye, ${x.puan} puan.`}</Yazi>
          <Yazi>{`${v.reduce((a, q) => a + q.o, 0)} oyun oynadı, ${v.reduce((a, q) => a + q.k, 0)} oyun kazandı.${t === null ? '' : ` Oyunlarının yüzde ${t} kadarını tamamladı.`}`}</Yazi>
        </View>
      </View>
      {oy.length ? <Bolum ad="En çok oynadıkları">{oy.map(([id, q], i) => <Satir key={id} simge={<OyunSimge o={oyunBul(id)} boy={36} />} e={oyunBul(id).ad} deger={`${q.o} oyun, ${q.k} galibiyet`} son={i === oy.length - 1} />)}</Bolum> : <Yazi renk={r.soluk} stil={{ marginTop: ARA.m }}>Henüz bitirdiği oyun yok.</Yazi>}
      <View style={{ gap: ARA.s, marginTop: ARA.l }}>{x.engel ? <Tas e="Engeli kaldır" bas={async () => { await p.istek('engelKaldir', { ad: x.ad }); p.bildir(`${x.ad} için engel kaldırıldı`); yukle(); }} /> : kisiEylemleri(x, { ...p, bitti: yukle }).filter((q) => q.e !== 'Profiline bak').map((q) => <Tas key={q.e} e={q.e} tehlike={q.tehlike} bas={q.bas} />)}</View>
    </Sayfa>
  );
}

export function Siralama({ geri, git, istek, profil }) {
  const { r } = useTema();
  const [oyun, setOyun] = useState('');
  const [l, setL] = useState(null);
  useEffect(() => { istek('siralama', { oyun }).then((y) => y.tamam && setL(y.veri)); }, [oyun]);
  return (
    <Sayfa ad="Sıralama" geri={geri}>
      <SecimSatiri ad="Oyun" v={oyun} secenekler={[['', 'Hepsi, puana göre'], ...OYUNLAR.map((o) => [o.id, o.ad])]} sec={setOyun} son />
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
  const kur = async (oyun) => { const y = await istek('turnuvaKur', { oyun }); if (!y.tamam) return hataSoyle(y.hata); await yukle(); };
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
        <Bolum ad="Yeni turnuva, oyununu seç"><OyunIzgara oyunlar={turnuvaOyunlari()} sec={(o) => kur(o.id)} /></Bolum>
      </>}
    </Sayfa>
  );
}
