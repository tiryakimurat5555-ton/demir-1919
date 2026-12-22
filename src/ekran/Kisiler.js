// Arkadaşlar ve Profil ekranları
import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { ARA, useTema } from '../arayuz/tema';
import { Bolum, GIZLI, Girdi, Panel, Satir, Sayfa, Tas, Yazi } from '../arayuz/bilesen';
import { KISI_AD, KisiSimge, OyunSimge } from '../arayuz/gorsel';
import { oyunBul } from '../oyunlar';
import { seviye, seviyePuani } from '../cekirdek/sunucu';
import { cevrimici } from '../sunucu';
import { cal } from '../ses/ses';

function ArkadasIci({ istek, git, tik, hataSoyle, bildir }) {
  const { r } = useTema();
  const [v, setV] = useState({ arkadas: [], engel: [] });
  const [ad, setAd] = useState('');
  const [secili, setSecili] = useState(null);
  const yukle = useCallback(() => istek('arkadaslar').then((y) => y.tamam && setV(y.veri)), []);
  useEffect(() => { yukle(); }, [tik]);
  const yap = async (i, veri, mesaj) => { const y = await istek(i, veri); if (!y.tamam) return hataSoyle(y.hata); setSecili(null); bildir(mesaj); yukle(); return true; };
  const katil = async (x) => { const y = await istek('katil', { id: x.masa }); if (!y.tamam) return hataSoyle(y.hata); setSecili(null); git('masa'); };
  return (
    <>
      <Girdi ad="Kullanıcı adıyla ekle" value={ad} onChangeText={setAd} maxLength={16} returnKeyType="done" />
      <Tas stil={{ marginTop: ARA.s }} e="Arkadaş ekle" bas={async () => { if (await yap('arkadasEkle', { ad }, `${ad.trim()} arkadaş listene eklendi`)) setAd(''); }} />
      <Bolum ad={`Arkadaşların, ${v.arkadas.length}`}>
        {v.arkadas.length ? v.arkadas.map((x, i) => <Satir key={x.ad} simge={<KisiSimge n={x.simge} />} e={x.ad} deger={`${x.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı'}${x.oyun ? `, ${oyunBul(x.oyun).ad} masasında` : ''}, ${x.seviye}. seviye`} son={i === v.arkadas.length - 1} bas={() => setSecili(x)} eylemler={[x.masa && { e: 'Masasına katıl', bas: () => katil(x) }, { e: 'Arkadaşlıktan çıkar', bas: () => yap('arkadasSil', { ad: x.ad }, `${x.ad} listenden çıkarıldı`) }, { e: 'Engelle', bas: () => yap('engelle', { ad: x.ad }, `${x.ad} engellendi`) }]} />) : <Yazi renk={r.soluk}>{cevrimici ? 'Listen boş. Tanıdığın oyuncunun kullanıcı adını yazıp ekle.' : 'Listen boş. Uygulama internet sunucusuna bağlanınca başka telefonlardaki oyuncuları da ekleyebileceksin.'}</Yazi>}
      </Bolum>
      {v.engel.length ? <Bolum ad="Engellediklerin">{v.engel.map((x) => <Satir key={x} e={x} deger="Engeli kaldır" bas={() => yap('engelKaldir', { ad: x }, `${x} için engel kaldırıldı`)} />)}</Bolum> : null}
      <Panel acik={!!secili} ad={secili ? secili.ad : ''} kapat={() => setSecili(null)}>
        {secili ? <>
          {secili.masa ? <Tas tur="ana" e="Masasına katıl" bas={() => katil(secili)} /> : null}
          <Tas e="Arkadaşlıktan çıkar" bas={() => yap('arkadasSil', { ad: secili.ad }, `${secili.ad} listenden çıkarıldı`)} />
          <Tas tehlike e="Engelle" bas={() => yap('engelle', { ad: secili.ad }, `${secili.ad} engellendi`)} />
        </> : null}
      </Panel>
    </>
  );
}

export const toplamlar = (p) => { const v = Object.values(p.istat); return { o: v.reduce((a, x) => a + x.o, 0), k: v.reduce((a, x) => a + x.k, 0), f: v.length }; };

function ProfilIci({ profil, istek, git, setProfil, bildir }) {
  const { r } = useTema();
  const [panel, setPanel] = useState(false);
  const t = toplamlar(profil), s = seviye(profil.puan);
  const alt = seviyePuani(s), ust = seviyePuani(s + 1);
  const oy = Object.entries(profil.istat).filter(([id]) => oyunBul(id)).sort((a, b) => b[1].o - a[1].o);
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
      <Tas stil={{ marginTop: ARA.l }} e="Simgeni değiştir" etiket={`Simgeni değiştir, şimdiki ${KISI_AD[profil.simge]}`} bas={() => setPanel(true)} />
      <Bolum ad="Oyunların"><Yazi>{`${t.o} oyun oynadın, ${t.k} oyun kazandın.`}</Yazi>
        {oy.map(([id, x], i) => <Satir key={id} simge={<OyunSimge o={oyunBul(id)} boy={36} />} e={oyunBul(id).ad} deger={`${x.o} oyun, ${x.k} galibiyet`} son={i === oy.length - 1} />)}
      </Bolum>
      <Panel acik={panel} ad="Simgeni seç" kapat={() => setPanel(false)}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.m }}>
          {KISI_AD.map((ad, i) => <Pressable key={ad} accessible accessibilityRole="button" accessibilityLabel={(profil.simge === i ? 'Seçili, ' : '') + ad} onPress={async () => { cal('secildi'); const y = await istek('simge', { simge: i }); if (y.tamam) { setProfil(y.veri); setPanel(false); bildir(`Simgen ${ad} oldu`); } }} style={{ padding: 4, borderRadius: 14, borderWidth: 4, borderColor: profil.simge === i ? r.cini : 'transparent' }}><KisiSimge n={i} boy={62} /></Pressable>)}
        </View>
      </Panel>
    </>
  );
}

export const Arkadaslar = (p) => <Sayfa ad="Arkadaşlar" geri={p.geri}><ArkadasIci {...p} /></Sayfa>;
export const Profil = (p) => <Sayfa ad="Profil" geri={p.geri}><ProfilIci {...p} /></Sayfa>;
