// Masabaşı — görme engelli ve gören oyuncular için kart, taş, zar, tahta ve zekâ oyunları salonu.
// Tasarım kuralları: belgeler/TASARIM-DILI.md · Yapı: CLAUDE.md
import { arkadasIzleyici } from './src/sunucu/arkadas';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, BackHandler, Platform, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useKeepAwake } from 'expo-keep-awake';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ayarYaz, ayarYukle, ayarOku, useAyar } from './src/arayuz/ayarlar';
import { TemaBaglami, TEMALAR } from './src/arayuz/tema';
import { Bekle, GIZLI, Panel, Tas, Yazi } from './src/arayuz/bilesen';
import { useGuncelleme, yenidenAc } from './src/arayuz/guncelleme';
import { bildirimBagla, bildirimIzni, bildirimleriTemizle, dokunusDinle } from './src/arayuz/telefon';
import { cevrimici, sunucu } from './src/sunucu';
import { oyunBul } from './src/oyunlar';
import { cal, sesHazirla } from './src/ses/ses';
import { soyle } from './src/ses/anlatici';
import { dilOyunu, ham, useDil } from './src/dil';
import Giris from './src/ekran/Giris';
import { Kategori, Kayitli, Kurulu, YeniMasa } from './src/ekran/Ana';
import Sekmeler, { Arkadaslar, Mesajlar } from './src/ekran/Sekmeler';
import { Oyuncu, Oyuncular, ProfilDuzenle } from './src/ekran/Kisiler';
import { Siralama, Turnuva, Yazisma } from './src/ekran/Salon';
import Masa from './src/ekran/Masa';
import Ayarlar from './src/ekran/Ayarlar';

const istek = (ad, veri) => sunucu().istek(ad, veri);
const UyanikKal = () => { useKeepAwake(); return null; };

function Uygulama() {
  const [hazir, setHazir] = useState(false);
  const [profil, setProfil] = useState(null);
  const [masa, setMasa] = useState(null);
  const [tik, setTik] = useState(0);
  const [davet, setDavet] = useState(null);
  const [sekme, setSekme] = useState({ sekme: 'oyun', mesaj: 'ozel', arkadas: 'arkadas', profil: 'bilgi' });
  const [say, setSay] = useState({ mesaj: 0, gelen: 0, kisi: 0 }); // sekmelerdeki sayılar
  const [cagri, setCagri] = useState(null); // kayıtlı oyuna çağrı
  const [yigin, setYigin] = useState([{ e: 'ana' }]);
  const [serit, setSerit] = useState(null);
  const yeniSurum = useGuncelleme(), [sonra, setSonra] = useState(false);
  const [hedef, setHedef] = useState(null); // dokunulan bildirim ya da masa bağlantısı; giriş yapılınca açılır
  const [bildirimSor, setBildirimSor] = useState(false);
  const zaman = useRef(null);
  const yer = useRef({}); // dinleyicinin göreceği açık ekran
  yer.current = yigin[yigin.length - 1];

  const dil = useDil(); // dil değişince ekranlar baştan çizilir
  useMemo(() => dilOyunu(masa && masa.oyun), [dil, masa && masa.oyun]);

  const bildir = useCallback((m, hata) => {
    setSerit({ m, hata });
    clearTimeout(zaman.current);
    zaman.current = setTimeout(() => setSerit(null), hata ? 4500 : 2200);
    soyle(m);
  }, []);
  const hataSoyle = useCallback((m) => { cal('hata'); bildir(m, true); }, []);
  const git = useCallback((e, p = {}) => setYigin((y) => (e === 'masa' ? [{ e: 'ana' }, ...y.filter((x) => ['yeniMasa', 'kategori', 'turnuva'].includes(x.e)), { e: 'masa' }] : [...y, { e, p }])), []);
  const geri = useCallback(() => setYigin((y) => (y.length > 1 ? y.slice(0, -1) : y)), []);
  const ana = useCallback(() => { setYigin([{ e: 'ana' }]); setSekme((s) => ({ ...s, sekme: 'oyun' })); }, []);
  const cikildi = useCallback((m) => { ayarYaz({ belirtec: null }); setProfil(null); setMasa(null); ana(); if (m) bildir(m); }, []);
  const masaCek = useCallback(async () => { const y = await istek('masam'); if (y.tamam) setMasa(y.veri); return y.tamam && y.veri; }, []);
  const masaNo = useRef(null); masaNo.current = masa ? masa.id : null;
  const istekli = useCallback(async (ad, veri) => {
    const once = masaNo.current, y = await istek(ad, veri);
    // Girip çıkanı masadakiler sunucunun olayından duyar; giren ve çıkan kendi sesini buradan. İzlerken oturan zaten olaydan duyar
    if (y.tamam && (ad === 'arkadasEkle' || ad === 'istekCevap')) arkadas.current.degisti(); // yeni arkadaş hemen izlenir; sunucu 'arkadas' haberi yollamaz
    if (y.tamam && (ad === 'katil' || ad === 'izle') && once !== y.veri.id) cal('katildi');
    if (y.tamam && (ad === 'ayril' || ad === 'izleBirak')) cal('ayrildi');
    if (y.tamam && ['masaKur', 'katil', 'kayitAc', 'izle', 'turnuvaMac'].includes(ad) && !y.veri.cagri) setMasa(y.veri);
    if (y.tamam && ad === 'katil' && y.veri.izleyici) bildir('Oyunda boş yer yok, izliyorsun. Masayı kuran seni bir botun yerine geçirebilir.');
    if (y.tamam && (ad === 'ayril' || ad === 'izleBirak' || (ad === 'masaKaydet' && y.veri.suruyor))) setMasa(null);
    return y;
  }, []);

  // Arkadaş gelince ve gidince ses ve duyuru
  const arkadas = useRef(null);
  if (!arkadas.current) arkadas.current = arkadasIzleyici({ istek, geldi: (ad) => { cal('arkgeldi'); bildir(`${ad} çevrimiçi oldu`); }, gitti: (ad) => { cal('arkgitti'); bildir(`${ad} çevrimdışı oldu`); } });
  const benimAd = profil ? profil.ad : null;
  useEffect(() => { if (benimAd && cevrimici) arkadas.current.basla(); else arkadas.current.dur(); }, [benimAd]);

  useEffect(() => {
    sesHazirla();
    const birak = sunucu().dinle((tur, veri) => {
      if (tur === 'masa') setMasa(veri);
      else if (tur === 'profil') setProfil(veri);
      else if (tur === 'lobi' || tur === 'arkadas') { setTik((x) => x + 1); if (tur === 'arkadas') arkadas.current.degisti(); }
      else if (tur === 'mesaj') { setTik((x) => x + 1); const u = yer.current; if (!(u.e === 'yazisma' && u.p.ad === veri.ad)) { cal('ozelmesaj'); bildir(`${veri.ad} yazdı: ${ham(veri.m)}`); } }
      else if (tur === 'arkadasIstegi') { cal('mesaj'); setTik((x) => x + 1); bildir(`${veri} sana arkadaşlık isteği gönderdi`); }
      else if (tur === 'arkadasGeldi') arkadas.current.geldi(veri);
      else if (tur === 'duyuru') { arkadas.current.degisti(); cal('mesaj'); bildir(veri); setTik((x) => x + 1); }
      else if (tur === 'kayitCagri') { cal('davetzil'); setCagri(veri); } else if (tur === 'kayitCagriKapan') setCagri((x) => (x && x.id === veri ? null : x));
      else if (tur === 'masayaGit') { cal('katildi'); setCagri(null); setMasa(veri); git('masa'); }
      else if (tur === 'davet') { cal('davetzil'); setDavet(veri); } else if (tur === 'cikarildin') cikildi(veri);
      else if (tur === 'cikarildin_masa') { cal('ayrildi'); setMasa(null); ana(); bildir(veri); } else if (tur === 'baglanti') { if (veri) masaCek(); else bildir('Bağlantı koptu, yeniden bağlanılıyor'); }
      // Biz yokken masa kapandıysa masa ekranında kalınmaz
      else if (tur === 'surdu') { arkadas.current.basla(); if (AppState.currentState === 'background') istek('arkaplan', { v: true, p: Platform.OS }); istek('masam').then((y) => { if (!y.tamam) return; setMasa(y.veri); if (!y.veri && yer.current.e === 'masa') { ana(); bildir('Uzun süre bağlanamadığın için masan kapandı'); } }); }
    });
    (async () => {
      await ayarYukle();
      const b = ayarOku().belirtec;
      if (b) {
        // İnternet yokken hesaptan çıkılmaz, bağlanana dek denenir
        let y = await istek('surdur', { belirtec: b });
        if (y.ag) { setHazir('ag'); soyle('Sunucuya bağlanılamıyor. İnternetini kontrol et, denemeye devam ediyorum.'); }
        while (y.ag) { await new Promise((c) => setTimeout(c, 4000)); y = await istek('surdur', { belirtec: b }); }
        if (y.tamam) { setProfil(y.veri.profil); if (await masaCek()) git('masa'); } else ayarYaz({ belirtec: null });
      }
      setHazir(true);
      cal('acilis', 0.7);
    })();
    const dokun = dokunusDinle(setHedef);
    // Arka plandaki uygulamaya sunucu telefon bildirimi yollar; öne gelince yollamaz
    const ap = AppState.addEventListener('change', (s) => { if (cevrimici && (s === 'background' || s === 'active')) istek('arkaplan', { v: s === 'background', p: Platform.OS }); if (s !== 'active') return; bildirimleriTemizle(); if (sunucu().uyan) sunucu().uyan(); masaCek(); });
    return () => { birak(); ap.remove(); dokun(); };
  }, []);
  useEffect(() => {
    const b = BackHandler.addEventListener('hardwareBackPress', () => { if (yer.current.e === 'masa') return true; /* masadan yalnız Masadan ayrıl ile çıkılır */ if (yigin.length > 1) { geri(); return true; } return false; });
    return () => b.remove();
  }, [yigin]);

  useEffect(() => { if (profil) istek('sayilar').then((y) => y.tamam && setSay(y.veri)); }, [tik, yigin, !profil]);

  useEffect(() => { if (profil) istek('dil', { v: dil }); }, [profil && profil.ad, dil]);
  // Giriş yapılınca: cihaz bildirime bağlanır; izin hiç sorulmadıysa bir kez sorulur
  useEffect(() => { if (!profil || !cevrimici) return; bildirimBagla(istek, false); bildirimIzni().then((i) => { if (i === 'sor' && !ayarOku().bildirimSoruldu) setBildirimSor(true); }); }, [profil && profil.ad]);
  useEffect(() => {
    if (!hedef || !profil || hazir !== true) return;
    const h = hedef; setHedef(null);
    if (h.tur === 'mesaj' && h.ad) return git('yazisma', { ad: h.ad });
    if (h.tur === 'istek') { ana(); return setSekme((s) => ({ ...s, sekme: 'arkadas', arkadas: 'gelen' })); }
    if (h.tur === 'kayit') return git('kayitli');
    if (h.masa) (async () => {
      const su = await masaCek();
      if (su && String(su.id) === String(h.masa)) return git('masa');
      if (su) return hataSoyle('Zaten bir masadasın. Davete katılmak için önce o masadan ayrıl.');
      const y = await istekli('katil', { id: h.masa }); if (y.tamam) git('masa'); else hataSoyle(y.hata);
    })();
  }, [hedef, !profil, hazir]);

  if (hazir === 'ag') return <View style={{ flex: 1, justifyContent: 'center' }}><Bekle e="Sunucuya bağlanılamıyor, yeniden deneniyor" /></View>;
  if (!hazir) return <View style={{ flex: 1, justifyContent: 'center' }}><Bekle e="Masabaşı açılıyor" /></View>;
  if (!profil) return <><Giris key={dil} istek={istek} girildi={async (v, yeni) => { ayarYaz({ belirtec: v.belirtec }); setProfil(v.profil); if (await masaCek()) git('masa'); bildir(yeni ? `Hoş geldin ${v.profil.ad}` : `Yeniden hoş geldin ${v.profil.ad}`); }} /><Serit s={serit} /></>;

  const cevapla = async (cevap) => { const c = cagri; setCagri(null); const y = await istek('kayitCevap', { id: c.id, cevap }); if (!y.tamam) return hataSoyle(y.hata); if (cevap === 'ayril') { bildir('Kayıtlı oyundan ayrıldın, kayıt silindi'); setTik((x) => x + 1); } };
  const ust = yigin[yigin.length - 1];
  const p = { istek: istekli, git, geri, ana, hataSoyle, bildir, profil, setProfil, masa, tik, say, yer: sekme, setYer: setSekme, ...ust.p };
  const E = { ana: Sekmeler, yeniMasa: YeniMasa, kategori: Kategori, kurulu: Kurulu, kayitli: Kayitli, arkadaslar: Arkadaslar, mesajlar: Mesajlar, yazisma: Yazisma, oyuncular: Oyuncular, oyuncu: Oyuncu, profilDuzenle: ProfilDuzenle, masa: Masa, ayarlar: Ayarlar, siralama: Siralama, turnuva: Turnuva }[ust.e];
  return (
    <>
      <E key={`${dil}${yigin.length}${ust.e}${(ust.p && (ust.p.id || ust.p.ad)) || ''}`} {...p} cikildi={() => cikildi('Çıkış yapıldı')} />
      {ust.e === 'masa' ? <UyanikKal /> : null}
      <Serit s={serit} />
      {/* Oyunu ya da yazıyı kesmesin diye yalnız ana ekranda sorulur */}
      <Panel acik={yeniSurum && !sonra && !bildirimSor && !davet && !cagri && ust.e === 'ana'} ad="Yeni sürüm hazır" metin="Uygulama birkaç saniyede yeniden açılır." kapat={() => setSonra(true)} kapatAd="Sonra">
        <Tas tur="ana" e="Şimdi güncelle" bas={yenidenAc} />
      </Panel>
      <Panel acik={bildirimSor && !davet && !cagri && ust.e === 'ana'} ad="Bildirimler açılsın mı?" metin="Uygulama kapalıyken mesaj, masa daveti ve arkadaşlık isteği gelince telefonun haber verir. Ayarlar'dan değiştirebilirsin." kapat={() => { setBildirimSor(false); ayarYaz({ bildirimSoruldu: true }); }} kapatAd="Şimdi değil">
        <Tas tur="ana" e="Bildirimleri aç" bas={async () => { setBildirimSor(false); ayarYaz({ bildirimSoruldu: true }); const y = await bildirimBagla(istek, true); if (y === 'acik') bildir('Bildirimler açıldı'); else if (y === 'olmadi') hataSoyle('Bildirimler açılamadı, sonra yeniden dene'); }} />
      </Panel>
      <Panel acik={!!davet} ad={davet ? `${davet.kimden} seni ${oyunBul(davet.masa.oyun).ad} masasına çağırıyor` : ''} kapat={() => setDavet(null)} kapatAd="Şimdi değil">
        <Tas tur="ana" e="Masaya otur" bas={async () => { const y = await istekli('katil', { id: davet.masa.id }); setDavet(null); if (y.tamam) git('masa'); else hataSoyle(y.hata); }} />
      </Panel>
      <Panel acik={!!cagri} ad={cagri ? `${cagri.kimden} kayıtlı ${oyunBul(cagri.oyun).ad} oyununuza devam etmek istiyor` : ''} kapat={() => cevapla('simdiDegil')} kapatAd="Şimdi değil">
        <Tas tur="ana" e="Katıl" bas={() => cevapla('katil')} />
        <Tas tehlike e="Kayıtlı oyundan ayrıl" bas={() => cevapla('ayril')} />
      </Panel>
    </>
  );
}

function Serit({ s }) {
  const kenar = useSafeAreaInsets();
  const r = TEMALAR[useAyar().tema] || TEMALAR.murdum;
  if (!s) return null;
  return <View {...GIZLI} pointerEvents="none" style={{ position: 'absolute', left: 16, right: 16, top: kenar.top + 4, padding: 14, borderRadius: 10, backgroundColor: s.hata ? r.nar : r.cini, borderBottomWidth: 4, borderBottomColor: s.hata ? r.narKoyu : r.ciniKoyu }}><Yazi agirlik="kalin" renk="#000">{s.m}</Yazi></View>;
}

export default function App() {
  const a = useAyar();
  const [yazi, hata] = useFonts({
    AHN400: require('@expo-google-fonts/atkinson-hyperlegible-next/400Regular/AtkinsonHyperlegibleNext_400Regular.ttf'),
    AHN700: require('@expo-google-fonts/atkinson-hyperlegible-next/700Bold/AtkinsonHyperlegibleNext_700Bold.ttf'),
    AHN800: require('@expo-google-fonts/atkinson-hyperlegible-next/800ExtraBold/AtkinsonHyperlegibleNext_800ExtraBold.ttf'),
  });
  const r = TEMALAR[a.tema] || TEMALAR.murdum;
  const tema = useMemo(() => ({ r, olcek: a.yazi }), [r, a.yazi]);
  if (!yazi && !hata) return <View style={{ flex: 1, backgroundColor: r.zemin }} />;
  return <SafeAreaProvider><TemaBaglami.Provider value={tema}><View style={{ flex: 1, backgroundColor: r.zemin }}><StatusBar style="light" /><Uygulama /></View></TemaBaglami.Provider></SafeAreaProvider>;
}
