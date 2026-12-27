// Oyuncular: arkadaşlar, istekler, engellenenler, çevrimiçi liste, profiller ve profil düzenleme
import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg from 'react-native-svg';
import { IKON } from '../arayuz/ikon';
import { ARA, useTema } from '../arayuz/tema';
import { AltSekmeler, BosEkran, Bolum, Girdi, Govde, Panel, Satir, Sayfa, SecimSatiri, Tas, Yazi } from '../arayuz/bilesen';
import { KISI_AD, KisiSimge, OyunSimge } from '../arayuz/gorsel';
import { oyunBul } from '../oyunlar';
import { seviye, seviyePuani } from '../cekirdek/sunucu';
import { kucukHarf } from '../cekirdek/dil';
import { cevrimici } from '../sunucu';
import { cal } from '../ses/ses';
import { cv, dilKodu, etk } from '../dil';
import { ULKELER, ulkeAdi } from '../veri/ulkeler';

export const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const gunYaz = (an) => { const d = new Date(an); return `${d.getDate()} ${AY[d.getMonth()]} ${d.getFullYear()}`; };
const dogumYaz = (s) => { const [y, a, g] = s.split('-').map(Number); return `${g} ${AY[a - 1]} ${y}`; };
const CINSIYET = [[null, 'Belirtilmedi'], ['kadin', 'Kadın'], ['erkek', 'Erkek']];
const cinsiyetAdi = (v) => CINSIYET.find((x) => x[0] === v)[1];
export const Bos = ({ ikon, metin }) => { const { r } = useTema(); return <BosEkran simge={<Svg width="64" height="64" viewBox="0 0 24 24">{IKON[ikon](r.kenar)}</Svg>} metin={metin} />; };

// Bir oyuncuyla yapılabilecekler: rotorda ve profil sayfasında aynı liste. x: {ad, arkadas, gelen, giden, engel, masa, izle}
export function kisiEylemleri(x, { istek, git, masa, hataSoyle, bildir, bitti }) {
  const yap = async (i, v, m) => { const y = await istek(i, v); if (!y.tamam) return hataSoyle(y.hata); if (m) bildir(typeof m === 'function' ? m(y.veri) : m); bitti && bitti(); return true; };
  const ad = x.ad, masamda = masa && !masa.izleyici && !masa.turnuva;
  if (x.engel) return [{ e: 'Engeli kaldır', bas: () => yap('engelKaldir', { ad }, `${ad} için engel kaldırıldı`) }, { e: 'Profilini gör', bas: () => git('oyuncu', { ad }) }];
  return [
    { e: 'Mesaj gönder', bas: () => git('yazisma', { ad }) },
    x.gelen && { e: 'İsteğini kabul et', bas: () => yap('istekCevap', { ad, kabul: true }, `${ad} artık arkadaşın`) },
    x.gelen && { e: 'İsteğini reddet', bas: () => yap('istekCevap', { ad, kabul: false }, 'İstek reddedildi') },
    x.giden && { e: 'İsteği geri çek', bas: () => yap('istekGeri', { ad }, 'İstek geri çekildi') },
    !x.arkadas && !x.gelen && !x.giden && { e: 'Arkadaş olarak ekle', bas: () => yap('arkadasEkle', { ad }, (v) => (v.arkadas ? `${ad} artık arkadaşın` : `${ad} oyuncusuna istek gönderildi`)) },
    masamda && { e: 'Masaya davet et', bas: () => yap('davet', { ad }, `${ad} davet edildi`) },
    x.masa && !masa && { e: 'Masasına otur', bas: async () => { if (await yap('katil', { id: x.masa })) git('masa'); } },
    x.izle && !masa && { e: 'Oyununu izle', bas: async () => { if (await yap('izle', { id: x.izle })) git('masa'); } },
    { e: 'Profilini gör', bas: () => git('oyuncu', { ad }) },
    x.arkadas && { e: 'Arkadaşlıktan çıkar', tehlike: true, bas: () => yap('arkadasSil', { ad }, `${ad} arkadaşlıktan çıkarıldı`) },
    { e: 'Şikâyet et', tehlike: true, bas: () => yap('sikayet', { ad, neden: 'profil' }, 'Şikâyetin kaydedildi') },
    { e: 'Engelle', tehlike: true, bas: () => yap('engelle', { ad }, `${ad} engellendi. Sana yazamaz, masana gelemez`) },
  ].filter(Boolean);
}
const nerede = (x) => (x.oyun && oyunBul(x.oyun) ? `${oyunBul(x.oyun).ad} masasında${x.masa ? ', oyuncu bekliyor' : ''}` : null);
const KisiSatiri = ({ x, alt, son, p, bitti }) => <Satir simge={<KisiSimge n={x.simge} />} e={x.ad} deger={alt} son={son} bas={() => p.git('oyuncu', { ad: x.ad })} eylemler={kisiEylemleri(x, { ...p, bitti })} />;

// Çevrimiçi oyuncular, alfabetik; Menü'den her yerden açılır
export function Oyuncular(p) {
  const [l, setL] = useState(null);
  const yukle = useCallback(() => p.istek('oyuncular').then((y) => y.tamam && setL(y.veri)), []);
  useEffect(() => { yukle(); }, [p.tik]);
  return (
    <Sayfa ad={l && l.length ? `Online oyuncular, ${l.length}` : 'Online oyuncular'} geri={p.geri}>
      {(l || []).map((x, i) => <KisiSatiri key={x.ad} x={x} p={p} bitti={yukle} son={i === l.length - 1} alt={[x.arkadas && 'Arkadaşın', nerede(x) || 'Boşta', `${x.seviye}. seviye`].filter(Boolean).join(', ')} />)}
      {l && !l.length ? <Bos ikon="oyuncu" metin={cevrimici ? 'Şu anda senden başka kimse yok.' : 'Uygulama internet sunucusuna bağlanınca o an açık olan bütün oyuncular burada görünecek.'} /> : null}
    </Sayfa>
  );
}

const BOLUM = [['arkadas', 'Arkadaşlarım'], ['giden', 'Gönderilen istekler'], ['gelen', 'Gelen istekler'], ['engel', 'Engellenenler']];
const BOS = { arkadas: 'Arkadaş listen boş. Tanıdığın oyuncunun kullanıcı adını yukarıya yazıp istek gönderebilirsin.', gelen: 'Bekleyen istek yok.', giden: 'Cevap bekleyen isteğin yok.', engel: 'Engellediğin kimse yok.' };
const halSoz = (x) => (x.uzakta ? 'Başka uygulamada' : x.cevrimici ? 'Çevrimiçi' : 'Çevrimdışı');
export function ArkadasIci(p) {
  const { istek, tik, alt, setAlt, hataSoyle, bildir } = p;
  const [v, setV] = useState(null);
  const [ad, setAd] = useState('');
  const yukle = useCallback(() => istek('arkadaslar').then((y) => y.tamam && setV(y.veri)), []);
  useEffect(() => { yukle(); }, [tik]);
  const ekle = async () => { const y = await istek('arkadasEkle', { ad }); if (!y.tamam) return hataSoyle(y.hata); bildir(y.veri.arkadas ? `${ad.trim()} artık arkadaşın` : `${ad.trim()} oyuncusuna istek gönderildi`); setAd(''); yukle(); };
  const l = v ? (alt === 'engel' ? v.engel.map((q) => ({ ad: q, engel: true })) : v[alt].map((x) => ({ ...x, [alt]: true }))) : [];
  return (
    <Govde kayRef={p.kayRef} ust={<AltSekmeler l={BOLUM.map(([k, a]) => [k, a, v && k !== 'engel' && v[k].length])} v={alt} sec={setAlt} />}>
      {alt === 'arkadas' ? <><Girdi ad="Kullanıcı adıyla ekle" value={ad} onChangeText={setAd} maxLength={16} /><Tas stil={{ marginTop: ARA.s, marginBottom: ARA.m }} e="Arkadaşlık isteği gönder" bas={ekle} /></> : null}
      {l.map((x, i) => (x.engel ? <Satir key={x.ad} e={x.ad} son={i === l.length - 1} yan deger="Engeli kaldır" bas={async () => { const y = await istek('engelKaldir', { ad: x.ad }); if (!y.tamam) return hataSoyle(y.hata); bildir(`${x.ad} için engel kaldırıldı`); yukle(); }} />
        : <KisiSatiri key={x.ad} x={x} p={p} bitti={yukle} son={i === l.length - 1} alt={alt === 'arkadas' ? [halSoz(x), nerede(x)].filter(Boolean).join(', ') : `${x.seviye}. seviye`} />))}
      {v && !l.length ? <Bos ikon="arkadas" metin={BOS[alt]} /> : null}
    </Govde>
  );
}

export const toplamlar = (p) => { const v = Object.values(p.istat); return { o: v.reduce((a, x) => a + x.o, 0), k: v.reduce((a, x) => a + x.k, 0) }; };
// Başladığı oyunların kaçını sonuna kadar oynadığı
const tamamlama = (x) => { const { o } = toplamlar(x); return o + (x.yarim || 0) ? Math.round((o / (o + (x.yarim || 0))) * 100) : null; };
const oyunlari = (x) => Object.entries(x.istat).filter(([id]) => oyunBul(id)).sort((a, b) => b[1].o - a[1].o);
const Oyunlari = ({ l }) => l.map(([id, q], i) => <Satir key={id} simge={<OyunSimge o={oyunBul(id)} boy={36} />} e={oyunBul(id).ad} deger={`${q.o} oyun, ${q.k} galibiyet`} son={i === l.length - 1} />);

// Kendi profili: sekmenin içi
export function ProfilIci({ kayRef, profil, git, alt, setAlt }) {
  const { r } = useTema();
  const t = toplamlar(profil), s = seviye(profil.puan), a = seviyePuani(s), u = seviyePuani(s + 1), oy = oyunlari(profil), b = profil.bilgi;
  return (
    <Govde kayRef={kayRef} ust={<AltSekmeler l={[['bilgi', 'Bilgilerim'], ['oyun', 'Oyunlarım']]} v={alt} sec={setAlt} />}>
      {alt === 'bilgi' ? <>
        <View accessible {...etk(`${profil.ad}, ${s}. seviye, ${profil.puan} puan, sonraki seviyeye ${u - profil.puan} puan`)} style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.l, marginBottom: ARA.m }}>
          <KisiSimge n={profil.simge} boy={84} />
          <View style={{ flex: 1 }}>
            <Yazi boy="baslik" agirlik="agir">{profil.ad}</Yazi>
            <Yazi>{`${s}. seviye, ${profil.puan} puan`}</Yazi>
            <View style={{ height: 10, backgroundColor: r.ortu, borderRadius: 3, marginTop: 8 }}><View style={{ height: 10, borderRadius: 3, backgroundColor: r.cini, width: `${Math.round(((profil.puan - a) / (u - a)) * 100)}%` }} /></View>
          </View>
        </View>
        <Satir e="Kayıt tarihi" yan deger={gunYaz(profil.kayit)} />
        <Satir e="Doğum tarihi" yan deger={b.dogum ? dogumYaz(b.dogum) : 'Eklenmedi'} />
        <Satir e="Cinsiyet" yan deger={cinsiyetAdi(b.cinsiyet)} />
        <Satir e="Ülke" yan deger={ulkeAdi(b.ulke) || 'Eklenmedi'} son />
        <Tas stil={{ marginTop: ARA.m }} e="Profilini düzenle" bas={() => git('profilDuzenle')} />
      </> : <>
        <Yazi stil={{ marginBottom: ARA.s }}>{t.o ? `${t.o} oyun oynadın, ${t.k} oyun kazandın, yüzde ${Math.round((t.k / t.o) * 100)}.${profil.kupa ? ` ${profil.kupa} turnuva kupan var.` : ''}${profil.yarim ? ` Oyunlarının yüzde ${tamamlama(profil)} kadarını tamamladın.` : ''}` : 'Henüz bitirdiğin oyun yok.'}</Yazi>
        <Oyunlari l={oy} />
      </>}
    </Govde>
  );
}

export function ProfilDuzenle({ geri, profil, setProfil, istek, hataSoyle, bildir }) {
  const { r } = useTema();
  const [panel, setPanel] = useState(null);
  const [d, setD] = useState(['', '', '']);
  const [ara, setAra] = useState('');
  const b = profil.bilgi;
  const kaydet = async (v, soz) => { const y = await istek('profilDuzenle', v); if (!y.tamam) return hataSoyle(y.hata); setProfil(y.veri); setPanel(null); bildir(soz); };
  const iki = (x) => String(x).padStart(2, '0'), alan = (i) => (x) => setD((q) => q.map((e, n) => (n === i ? x.replace(/\D/g, '') : e)));
  const q = kucukHarf(ara.trim()), l = (dilKodu() === 'tr' ? ULKELER : ULKELER.map((x) => [x[0], x[1], cv(x[1])]).sort((a, b) => a[2].localeCompare(b[2], dilKodu()))).filter((x) => !q || kucukHarf(x[1]).includes(q) || (x[2] && x[2].toLowerCase().includes(q)));
  if (!q) l.sort((x, y) => (y[0] === 'TR') - (x[0] === 'TR'));
  return (
    <Sayfa ad="Profilini düzenle" geri={geri}>
      <Satir simge={<KisiSimge n={profil.simge} />} e="Simge" yan deger={KISI_AD[profil.simge]} bas={() => setPanel('simge')} />
      <Satir e="Doğum tarihi" yan deger={b.dogum ? dogumYaz(b.dogum) : 'Eklenmedi'} bas={() => { setD(b.dogum ? b.dogum.split('-').reverse().map((x) => String(+x)) : ['', '', '']); setPanel('dogum'); }} />
      <SecimSatiri ad="Cinsiyet" v={b.cinsiyet} secenekler={CINSIYET} sec={(cinsiyet) => kaydet({ cinsiyet }, `Cinsiyet, ${kucukHarf(cinsiyetAdi(cinsiyet))}`)} />
      <Satir e="Ülke" yan deger={ulkeAdi(b.ulke) || 'Eklenmedi'} son bas={() => { setAra(''); setPanel('ulke'); }} />
      <Yazi renk={r.soluk} stil={{ marginTop: ARA.m }}>Bunların hiçbiri zorunlu değil. Cinsiyetini ve ülkeni profiline bakan herkes, yaşını yalnız arkadaşların görür. Doğum tarihin kimseye gösterilmez. 18 yaşından küçüksen yaşın da gösterilmez.</Yazi>
      <Panel acik={panel === 'dogum'} ad="Doğum tarihi" kapat={() => setPanel(null)}>
        <Girdi ad="Gün" value={d[0]} onChangeText={alan(0)} keyboardType="number-pad" maxLength={2} />
        <Girdi ad="Ay, sayıyla" value={d[1]} onChangeText={alan(1)} keyboardType="number-pad" maxLength={2} />
        <Girdi ad="Yıl" value={d[2]} onChangeText={alan(2)} keyboardType="number-pad" maxLength={4} />
        <Tas tur="ana" e="Kaydet" bas={() => kaydet({ dogum: `${d[2]}-${iki(d[1])}-${iki(d[0])}` }, 'Doğum tarihin kaydedildi')} />
        {b.dogum ? <Tas tehlike e="Doğum tarihini sil" bas={() => kaydet({ dogum: null }, 'Doğum tarihin silindi')} /> : null}
      </Panel>
      <Panel acik={panel === 'ulke'} ad="Ülke" kapat={() => setPanel(null)}>
        <Girdi ad="Ülke ara" value={ara} onChangeText={setAra} />
        <View>{b.ulke && !q ? <Satir tehlike e="Ülkeyi sil" bas={() => kaydet({ ulke: null }, 'Ülken silindi')} /> : null}{l.map(([k, a], i) => <Satir key={k} e={a} etiket={k === b.ulke ? `Seçili, ${a}` : a} son={i === l.length - 1} bas={() => kaydet({ ulke: k }, `Ülken ${a}`)} />)}</View>
        {!l.length ? <Yazi>Bu adda ülke bulunamadı.</Yazi> : null}
      </Panel>
      <Panel acik={panel === 'simge'} ad="Simgeni seç" kapat={() => setPanel(null)}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.m }}>
          {KISI_AD.map((ad, i) => <Pressable key={ad} accessible accessibilityRole="button" {...etk((profil.simge === i ? 'Seçili, ' : '') + ad)} onPress={async () => { cal('secildi'); const y = await istek('simge', { simge: i }); if (!y.tamam) return hataSoyle(y.hata); setProfil(y.veri); setPanel(null); bildir(`Simgen ${ad} oldu`); }} style={{ padding: 4, borderRadius: 14, borderWidth: 4, borderColor: profil.simge === i ? r.cini : 'transparent' }}><KisiSimge n={i} boy={62} /></Pressable>)}
        </View>
      </Panel>
    </Sayfa>
  );
}

// Başka oyuncunun profili: bilgileri ve onunla yapılabilecekler
export function Oyuncu(p) {
  const { r } = useTema();
  const [x, setX] = useState(null);
  const yukle = () => p.istek('oyuncu', { ad: p.ad }).then((y) => (y.tamam ? setX(y.veri) : (p.hataSoyle(y.hata), p.geri())));
  useEffect(() => { yukle(); }, [p.tik]);
  if (!x) return <Sayfa ad={p.ad} geri={p.geri} />;
  const t = toplamlar(x), tam = tamamlama(x), oy = oyunlari(x).slice(0, 5), ey = kisiEylemleri(x, { ...p, bitti: yukle }).filter((q) => q.e !== 'Profilini gör');
  const bilgi = [['Kayıt tarihi', gunYaz(x.kayit)], x.yas !== null && ['Yaş', String(x.yas)], x.cinsiyet && ['Cinsiyet', cinsiyetAdi(x.cinsiyet)], x.ulke && ['Ülke', ulkeAdi(x.ulke)], ['Oyun', t.o ? `${t.o} oyun, ${t.k} galibiyet` : 'Henüz yok'], tam !== null && ['Tamamladığı', `yüzde ${tam}`]].filter(Boolean);
  return (
    <Sayfa ad={x.ad} geri={p.geri}>
      <View accessible style={{ flexDirection: 'row', gap: ARA.l, alignItems: 'center', marginBottom: ARA.m }}>
        <KisiSimge n={x.simge} boy={72} />
        <View style={{ flex: 1 }}>
          <Yazi agirlik="agir">{[x.engel ? 'Engelledin' : x.arkadas ? 'Arkadaşın' : null, halSoz(x)].filter(Boolean).join(', ')}</Yazi>
          <Yazi renk={r.soluk}>{`${x.seviye}. seviye, ${x.puan} puan`}</Yazi>
        </View>
      </View>
      {bilgi.map(([a, d], i) => <Satir key={a} e={a} yan deger={d} son={i === bilgi.length - 1} />)}
      <Bolum ad="Yapabileceklerin">{ey.map((q, i) => <Satir key={q.e} e={q.e} tehlike={q.tehlike} bas={q.bas} son={i === ey.length - 1} />)}</Bolum>
      {oy.length ? <Bolum ad="En çok oynadıkları"><Oyunlari l={oy} /></Bolum> : null}
    </Sayfa>
  );
}
