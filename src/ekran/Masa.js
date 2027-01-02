import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, useTema } from '../arayuz/tema';
import { AltiNokta, Bolum, GIZLI, Girdi, Izgara, odakla, Panel, rotor, rotorOku, Sabit, Satir, Sayfa, SecimSatiri, Tas, UstSerit, Yazi, Yuva } from '../arayuz/bilesen';
import { KisiSimge, OyunSimge } from '../arayuz/gorsel';
import Kutlama from '../arayuz/kutlama';
import Bolge, { basilanAl, bolgeOku, satirDuruyor, sessizMi } from '../arayuz/bolgeler';
import { oyunBul } from '../oyunlar';
import { cal, ortam } from '../ses/ses';
import { cv, dilKodu, etk, ham } from '../dil';
import { sade } from '../arayuz/sade';
import { derli } from '../arayuz/derli';
import { yerinde } from '../arayuz/yerinde';
import { sesAnahtari, sesBul, sessizSes, ekSes, kahramanli } from '../ses/tema';
import { hemenSoyle, okuyucuAcik, olaySoyle, soyle } from '../ses/anlatici';
import Canli from './Canli';
import Arena from './Arena';
import Operasyon from './Operasyon';
import Kure from './Kure';
import Patron from './Patron'; import Makinist from './Makinist'; import SonDavetli from './SonDavetli';
import KuleHatti from './KuleHatti';
import { adimlar, operasyonAl, raporKutusu, RAPORLU } from '../ses/rapor';
import { ayarMetni, Kurallar, Secenekler } from './OyunSayfasi';
import { MenuDugmesi, UygulamaMenusu } from './Menu';
import { cevrimici } from '../sunucu';
import { masaPaylas, panoVar, panoyaKopyala } from '../arayuz/telefon';
import { ayarOku, ayarYaz, useAyar } from '../arayuz/ayarlar';

const HAZIR = ['Merhaba', 'Bol şans', 'Güzel hamle', 'Bir dakika', 'Tebrikler', 'Teşekkürler', 'Bir el daha?', 'Görüşürüz'];

// Basılan düğme hamleden sonra kaybolduysa odak durum satırına taşınır; ekran okuyucunun orada okuyacağı metin
let tasinan = null;
// Son hamlemizin anı: sonucu beklemeden okunur (ses/anlatici.js hemenSoyle)
let hamleAn = 0;
const hamlemden = () => Date.now() - hamleAn < 3000;

// Yüksekliği içindeki yazıya göre değişen yer yalnız büyür, küçülmez: altındakiler oyun boyunca kaymasın. Ekran dönerse yeniden ölçülür
function useEnBuyuk(en) {
  const [b, ayarla] = useState({ en, v: 0 }), v = b.en === en ? b.v : 0;
  return [v, (x) => { const y = Math.round(x.nativeEvent.layout.height); if (y > v + 1) ayarla({ en, v: y }); }];
}
// Sabit düğme sırası: uzun ad iki satıra sarınca sıra büyür ve öyle kalır
function SabitSira({ en, children }) {
  const [boy, olc] = useEnBuyuk(en);
  return <View onLayout={olc} style={{ flexDirection: 'row', gap: ARA.s, minHeight: boy }}>{React.Children.map(children, (x) => <View style={{ flex: 1 }}>{React.cloneElement(x, { dolgu: true })}</View>)}</View>;
}
// Bir operasyonun olayları topluca gelince anlatılacak rapor (ses/rapor.js). Çizim sırasında bakılır: olaylar aynı anda ayrıca söylenmesin
// Üç sütunlu bilgi düğmelerinde uzun sözcük ortadan bölünmesin: yazı en uzun sözcüğe göre küçülür
const kutuYazi = (l, en, olcek) => { if (l.length < 5) return null; const x = (Math.min(en, 760) - ARA.l * 2 - ARA.s * 2) / 3 - 12, n = Math.floor(Math.min(17 * olcek, x / (Math.max(...l.flatMap((k) => cv(k.e).split(' ')).map((q) => q.length)) * 0.61))); return { yaziP: { maxFontSizeMultiplier: 1 }, yaziStil: { fontSize: n, lineHeight: Math.round(n * 1.25) } }; };
function useRapor(masa) {
  const g = useRef({}).current, [, yenile] = useState(0);
  if (masa && RAPORLU.has(masa.oyun) && !masa.izleyici) {
    if (g.id !== masa.id) Object.assign(g, { id: masa.id, no: masa.no, rapor: null, atla: null });
    else if (masa.no > g.no) { const l = operasyonAl(masa.olaylar, g.no); g.no = masa.no; if (l && (masa.oyun !== 'kiyi' || l.length > 1)) { g.atla = [l[0].no, l[l.length - 1].no]; g.rapor = { adimlar: adimlar(l, sesAnahtari(masa.oyun, masa.ayar, masa.g)), bitti: masa.durum === 'bitti' }; } }
  } else if (g.rapor) g.rapor = null;
  return { rapor: g.rapor, atla: g.atla, bitir: (kalan) => { g.rapor = null; g.kalan = kalan; yenile((x) => x + 1); if (kalan) olaySoyle(kalan, 1000); } };
}
// Yeni olayları seslendirir ve okur. `dur`: operasyon raporu sürüyor, öbür olaylar bitince söylenir; `atla`: raporda anlatılan olaylar
function useOlaylar(masa, dur, atla) {
  const son = useRef(null), sohbetSon = useRef(null), siraSon = useRef(null), durumSon = useRef(null), raporda = useRef(false);
  useEffect(() => {
    if (!masa) return;
    if (dur) { raporda.current = true; siraSon.current = false; return; }
    const rapordan = raporda.current; raporda.current = false;
    const ilk = son.current === null || son.current.id !== masa.id;
    const yeni = ilk ? [] : masa.olaylar.filter((o) => o.no > son.current.no && !(atla && o.no >= atla[0] && o.no <= atla[1]));
    const mesaj = ilk ? [] : masa.sohbet.filter((s) => s.no > sohbetSon.current && !s.ben);
    // Bekleyen ya da oyunu biten masadan çıkan için sunucu olay yollamaz: adı listeden düşünce burada söylenir
    const adlar = masa.koltuklar.filter((k) => !k.ayrildi).map((k) => k.ad), giden = !ilk && masa.durum !== 'oynaniyor' && !yeni.some((o) => o.ses === 'ayrildi') ? son.current.adlar.filter((a) => !adlar.includes(a)) : [];
    son.current = { id: masa.id, no: masa.no, adlar };
    sohbetSon.current = masa.sohbet.length ? masa.sohbet[masa.sohbet.length - 1].no : 0;
    // Durum satırında zaten okunacak söz yinelenmez, gerisi onun arkasından söylenir
    const okunan = okuyucuAcik() && ayarOku().anlatim === 'oto' ? tasinan : null;
    tasinan = null;
    const parca = yeni.filter((o) => !o.sus && !(okunan && okunan.includes(o.m.replace(/\.$/, '')))).map((o) => o.m);
    giden.forEach((a) => parca.push(`${a} masadan ayrıldı.`));
    mesaj.forEach((s) => parca.push(`${s.ad} yazdı: ${ham(s.m)}`));
    // Aynı anda çok ses çıkmasın: farklı sesler kısa aralıkla, en çok dört
    const anahtar = sesAnahtari(masa.oyun, masa.ayar, masa.g), duyulan = new Set(), sesler = yeni.flatMap((o) => { const ek = o.ses && ekSes(anahtar, o.m); return [{ ad: o.ses === 'bitis' ? null : o.ses || sessizSes(anahtar, o.m), m: kahramanli(o.m, masa) }, ...(ek ? [{ ad: ek }] : [])]; })
      .filter((x) => { const a = x.ad && sesBul(x.ad, anahtar, x.m); if (!a || duyulan.has(a)) return false; duyulan.add(a); return true; }).slice(-4);
    if (giden.length) sesler.push({ ad: 'ayrildi' });
    if (mesaj.length) sesler.push({ ad: 'mesaj' });
    const bitti = masa.durum === 'bitti' && durumSon.current === 'oynaniyor';
    const benim = masa.durum === 'oynaniyor' && masa.sira === masa.ben;
    const siraGeldi = benim && siraSon.current !== true;
    // Oyun yeni başladıysa basılan düğme kaybolmuştur: ekran okuyucu yerleşsin, açılış ondan sonra anlatılsın
    const basladi = !ilk && masa.durum === 'oynaniyor' && durumSon.current !== 'oynaniyor';
    siraSon.current = benim;
    durumSon.current = masa.durum;
    if (bitti && masa.sonuc) { const s = masa.sonuc.siralama.find((x) => x.k === masa.ben); sesler.push({ ad: masa.sonuc.berabere || masa.sonuc.ortak === 'puan' || !s || (masa.koltuklar.length < 2 && !masa.sonuc.ortak) ? 'bitis' : s.yer === 1 ? 'kazandin' : 'kaybettin' }); }
    const aralik = masa.oyun === 'duduk' ? 650 : ['kaos', 'sonviraj', 'demirtaht', 'bogaz', 'sizma', 'kiyi', 'halka'].includes(masa.oyun) ? 420 : 230; // kartın kendi sesi vuruştan önce duyulsun
    sesler.forEach((a, i) => setTimeout(() => cal(a.ad, 1, anahtar, a.m), i * aralik));
    if (siraGeldi && masa.koltuklar.length > 1) { setTimeout(() => cal('sira', 1, sesAnahtari(masa.oyun, masa.ayar, masa.g)), sesler.length * aralik); { const k = yeni.length && masa.g.kisa !== undefined ? masa.g.kisa : masa.g.durum; if (!okunan) parca.push(k ? `Sıra sende. ${k}.` : 'Sıra sende.'); } } else if (ilk && masa.g) parca.push(`${masa.g.durum}.`);
    if (parca.length && yeni.length && !okunan && !basladi && !rapordan && hamlemden()) { const l = yeni.filter((o) => !o.sus).map((o) => o.m); let n = 0; while (n < l.length && l.slice(0, n + 1).join(' ').length <= 90) n++; if (n && hemenSoyle(l.slice(0, n).join(' '))) parca.splice(0, n); }
    const hamlemdi = hamlemden(); if (yeni.length) hamleAn = 0;
    if (parca.length) olaySoyle(parca.join(' ').replace(/\.\./g, '.'), basladi || ilk || rapordan ? 1000 : okunan ? 700 : siraGeldi || hamlemdi ? 300 : 0, siraGeldi && !basladi && !ilk && !rapordan && !okunan); // rakibin hamlesinde ekranda okunacak bir şey değişmez, beklemeye gerek yok
  }, [masa, !!dur]);
}

export default function Masa({ masa, istek, git, geri, ana, say, hataSoyle, bildir }) {
  const { r } = useTema();
  const { rapor, atla, bitir } = useRapor(masa);
  useOlaylar(masa, rapor, atla);
  const ortamV = useAyar().ortam, oyunId = masa && sesAnahtari(masa.oyun, masa.ayar, masa.g);
  const surus = !!(masa && masa.durum === 'oynaniyor' && !masa.izleyici && masa.g && masa.g.surus); // canlı sürüşte ortamı Canli.js değiştirir
  useEffect(() => { if (!surus) ortam(oyunId); }, [oyunId, ortamV, surus]);
  useEffect(() => () => ortam(null), []);
  if (!masa) return <Sayfa ad="Masa" geri={ana}><Yazi>Şu anda bir masada değilsin.</Yazi><Tas tur="ana" stil={{ marginTop: ARA.l }} e="Oyunlara dön" bas={ana} /></Sayfa>;
  const p = { masa, istek, git, geri, ana, say, hataSoyle, bildir };
  if (masa.izleyici) return <Izleme {...p} />;
  if (surus) { const Ekran = masa.g.surus === 'arena' ? Arena : masa.g.surus === 'kure' ? Kure : masa.g.surus === 'patron' ? Patron : masa.g.surus === 'makinist' ? Makinist : masa.g.surus === 'davetli' ? SonDavetli : masa.g.surus === 'kulehatti' ? KuleHatti : Canli; return <Ekran {...p} Dugmeler={Dugmeler} MasaSecenekleri={MasaSecenekleri} />; }
  if (rapor) return <Operasyon key={rapor.adimlar[0].no} {...p} rapor={rapor} bitir={bitir} Dugmeler={Dugmeler} MasaSecenekleri={MasaSecenekleri} />;
  return masa.durum === 'bekliyor' ? <Bekleme {...p} /> : <Oynanis {...p} />;
}

// İzleyici ekranı: olanlar, oyuncular ve herkese açık bölgeler; hamle ve sohbet yok
function Izleme({ masa, istek, git, ana, say, hataSoyle, bildir }) {
  const { r } = useTema();
  const [panel, setPanel] = useState(null), izler = izleyiciEylem({ masa, istek, hataSoyle, bildir });
  const o = oyunBul(masa.oyun), g = masa.g || { oyuncular: [], bolgeler: [] };
  const metin = masa.ara && masa.durum === 'oynaniyor' ? `Yeni ${masa.ara.ad} birazdan başlıyor` : masa.durum === 'oynaniyor' && masa.sira >= 0 ? `Sıra ${masa.koltuklar[masa.sira].ad} oyuncusunda` : masa.durum === 'bitti' ? 'Oyun bitti' : 'Yeni oyun bekleniyor';
  return (
    <Sayfa ad={`${o.ad}, izliyorsun`} geri={() => setPanel('ayril')} sol={<MenuDugmesi ac={() => setPanel('menu')} />} sag={<Tas dar={10} e="Seçenekler" bas={() => setPanel('masa')} eylemler={[izler, { e: 'Masadan ayrıl', bas: () => setPanel('ayril') }]} />} alt={masa.durum === 'bekliyor' && masa.koltuklar.length < o.enCok ? <Tas tur="ana" e="Masaya otur" bas={async () => { const y = await istek('katil', { id: masa.id }); if (!y.tamam) hataSoyle(y.hata); }} /> : null}
      ust={<View accessible style={{ padding: ARA.m, borderRadius: 4, backgroundColor: r.ortu }}><Yazi agirlik="agir">{metin}</Yazi>{g.durum && !masa.ara ? <Yazi>{g.durum}</Yazi> : null}</View>}>
      <Bolum ad="Oyuncular" stil={{ marginTop: ARA.m }}>{masa.koltuklar.map((k, i) => <Satir key={i} simge={<KisiSimge n={k.simge} boy={36} sirada={masa.sira === i} />} e={k.ad} deger={g.oyuncular[i]} son={i === masa.koltuklar.length - 1} />)}</Bolum>
      {g.bolgeler.map((b, i) => <Bolge key={b.tur + i} izleyici b={b} yap={() => {}} sor={() => {}} secim={[]} setSecim={() => {}} hamleNo={masa.hamleNo} />)}
      <Bolum ad="Olan bitenler">{masa.olaylar.slice(-15).reverse().map((x) => <Satir key={x.no} e={x.m} />)}</Bolum>
      <Panel acik={panel === 'masa'} ad="Seçenekler" kapat={() => setPanel(null)} kapatAd="Masaya dön"><View>
        <IzleyiciSatiri {...{ masa, istek, hataSoyle, bildir, setPanel }} />
        <Satir e="Kurallar" bas={() => setPanel('kural')} />
        <Satir tehlike son e="Masadan ayrıl" bas={() => setPanel('ayril')} />
      </View></Panel>
      <Panel acik={panel === 'kural'} ad={`${o.ad} kuralları`} kapat={() => setPanel(null)} kapatAd="Kapat"><Kurallar o={o} /></Panel>
      <Panel acik={panel === 'ayril'} ad="Masadan ayrıl" kapat={() => setPanel(null)}><Tas tehlike e="Ayrıl" bas={async () => { setPanel(null); await istek('izleBirak'); ana(); }} /></Panel>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Masaya dön" />
    </Sayfa>
  );
}

function Sohbet({ masa, istek, hataSoyle, bildir }) {
  const { r } = useTema();
  const [m, setM] = useState('');
  const [kisi, setKisi] = useState(null);
  const yolla = async (x) => { const y = await istek('sohbet', { m: x }); if (!y.tamam) return hataSoyle(y.hata); setM(''); cal('mesaj'); };
  const is = async (i, v, m) => { const y = await istek(i, v); y.tamam ? bildir(m) : hataSoyle(y.hata); setKisi(null); };
  const kisiEylem = (ad) => [
    { e: 'Arkadaş olarak ekle', bas: () => is('arkadasEkle', { ad }, `${ad} oyuncusuna istek gönderildi`) },
    { e: 'Şikâyet et', bas: () => is('sikayet', { ad, neden: 'sohbet' }, 'Şikâyetin kaydedildi') },
    { e: 'Engelle, mesajlarını gösterme', bas: () => is('engelle', { ad }, `${ad} engellendi`) },
  ];
  if (kisi) return (
    <>
      <Yazi agirlik="kalin" baslik>{kisi}</Yazi>
      {kisiEylem(kisi).map((x, i) => <Tas key={x.e} tehlike={i === 2} e={x.e} bas={x.bas} />)}
      <Tas e="Sohbete dön" bas={() => setKisi(null)} />
    </>
  );
  return (
    <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.s }}>{HAZIR.map((x) => <Tas key={x} e={x} ses={null} bas={() => yolla(x)} />)}</View>
      <Girdi ad="Mesaj" value={m} onChangeText={setM} maxLength={200} autoCapitalize="sentences" autoCorrect returnKeyType="send" onSubmitEditing={() => m.trim() && yolla(m)} />
      <Tas e="Gönder" ses={null} bas={() => yolla(m)} />
      {masa.sohbet.slice(-20).reverse().map((s) => <Satir key={s.no} e={`${s.ben ? 'Sen' : s.ad}: ${ham(s.m)}`} bas={s.ben ? undefined : () => setKisi(s.ad)} eylemler={s.ben ? null : kisiEylem(s.ad)} />)}
    </>
  );
}

// Masada başka insan var mı? Yoksa sohbet, davet gibi düğmeler hiç çıkmaz
const insanVar = (m) => m.koltuklar.some((k, i) => !k.bot && i !== m.ben);

// Botun gücü söylenmez, yalnız bot olduğu
const koltukAdi = (m, i) => { const k = m.koltuklar[i]; return i === m.ben ? 'Sen' : k.bot ? `Bot ${k.ad}` : k.ad; };

// Masanın iki düğmesi. Masadan çıkmanın tek yolu Seçenekler içindeki Masadan ayrıl'dır; en sık işler düğmenin rotorunda da vardır
const Dugmeler = ({ masa, istek, hataSoyle, bildir, setPanel }) => {
  const yonet = masa.kurucu && !masa.turnuva;
  return {
    sol: <MenuDugmesi ac={() => setPanel('menu')} />,
    sag: <Tas dar={10} e="Seçenekler" bas={() => setPanel('masa')} eylemler={[
      yonet && masa.durum !== 'oynaniyor' && masa.koltuklar.length < oyunBul(masa.oyun).enCok && { e: 'Bot ekle', bas: async () => { const y = await istek('botEkle'); if (!y.tamam) hataSoyle(y.hata); } },
      yonet && { e: masa.acik ? 'Masayı gizli yap' : 'Masayı açık yap', bas: () => gizle({ masa, istek, hataSoyle, bildir }) },
      izleyiciOlur(masa) && izleyiciEylem({ masa, istek, hataSoyle, bildir }),
      { e: 'Masadan ayrıl', bas: () => setPanel('ayril') },
    ]} />,
  };
};
const gizle = async ({ masa, istek, hataSoyle, bildir }) => { const y = await istek('ayarDegis', { acik: !masa.acik }); if (!y.tamam) return hataSoyle(y.hata); bildir(masa.acik ? 'Masa gizli. Listede görünmez.' : 'Masa açık. Herkes listede görür.'); };

// İzleyici ol, açık ya da kapalı: oyun başlamadan ya da bitince koltuğunu bırakıp masayı izler. Oyun sürerken kapatan, oyun bitince boş yere oturur
const izleyiciOlur = (m) => !m.turnuva && (m.izleyici || m.durum !== 'oynaniyor');
const izleyiciEylem = ({ masa, istek, hataSoyle, bildir }) => {
  const acik = !!masa.izleyici && !masa.oturacak;
  return { e: acik ? 'İzleyici olmayı kapat' : 'İzleyici olmayı aç', bas: async () => {
    const y = await istek('izleyici', { v: !masa.izleyici }); if (!y.tamam) return hataSoyle(y.hata);
    bildir(!masa.izleyici ? 'İzleyici oldun. Oyuna katılmazsın, masayı izlersin.' : masa.durum === 'bekliyor' ? 'Masaya oturdun.' : acik ? 'Bu oyunu izliyorsun. Yeni oyun başlarken yer varsa oturursun.' : 'İzlemeyi sürdürüyorsun.');
  } };
};
const IzleyiciSatiri = (p) => <Satir e="İzleyici ol" yan deger={!p.masa.izleyici ? 'Kapalı' : p.masa.oturacak ? 'Kapalı, yeni oyunda oturacaksın' : 'Açık'} bas={() => { p.setPanel(null); izleyiciEylem(p).bas(); }} />;

// Sağ üstteki Seçenekler: oyunla ve masayla ilgili her iş burada, alt alta. `ust` oyunun kendi satırları
function MasaSecenekleri({ masa, istek, ana, hataSoyle, bildir, panel, setPanel, ust, oyunEylem, kapatAd }) {
  const o = oyunBul(masa.oyun), n = masa.koltuklar.length;
  const [ark, setArk] = useState([]);
  const [yer, setYer] = useState(null); // yer değiştirecek koltuk
  const suruyor = masa.durum === 'oynaniyor', bitti = masa.durum === 'bitti', insan = insanVar(masa), tek = n === 1;
  const yonet = masa.kurucu && !masa.turnuva, izleyen = masa.izleyen || [];
  const yap = async (i, v, soz) => { const y = await istek(i, v); if (!y.tamam) hataSoyle(y.hata); else if (soz) bildir(soz); return y.tamam; };
  const ac = (p) => { setYer(null); setPanel(p); };
  const diger = masa.koltuklar.map((k, i) => ({ ...k, i })).filter((k) => k.i !== masa.ben);
  // Oyun sürerken bot çıkarılmaz, yalnız yerine gerçek oyuncu geçer
  const atilir = [...diger.filter((k) => !suruyor || !k.bot).map((k) => ({ e: koltukAdi(masa, k.i), v: { k: k.i } })), ...izleyen.map((ad) => ({ e: `${ad}, izliyor`, v: { ad } }))];
  const botlar = diger.filter((k) => k.bot || k.ayrildi);
  // İki kişilik masada yer değiştirmenin anlamı yok; izleyen varsa yalnız botun yerine geçebilir
  const yalnizBot = suruyor || n < 3;
  const yerli = yalnizBot ? (izleyen.length ? botlar : []) : masa.koltuklar.map((k, i) => ({ ...k, i }));
  const kim = yer === null || !masa.koltuklar[yer] ? null : [...(masa.koltuklar[yer].bot || masa.koltuklar[yer].ayrildi ? izleyen.map((ad) => ({ e: ad, v: { k: yer, ad } })) : []), ...(yalnizBot ? [] : masa.koltuklar.map((k, i) => ({ e: koltukAdi(masa, i), v: { k: yer, k2: i } })).filter((x) => x.v.k2 !== yer))];
  return (
    <>
      <Panel acik={panel === 'masa'} ad="Seçenekler" kapat={() => ac(null)} kapatAd={kapatAd}>
        <View>
          {ust}
          {yonet && !suruyor ? <Satir e="Bot ekle" yan deger={n < o.enCok ? `Masada ${n}, en çok ${o.enCok}` : 'Masa dolu'} ses={null} bas={() => yap('botEkle')} /> : null}
          {yonet && yerli.length ? <Satir e={yalnizBot ? 'Botun yerine oyuncu geçir' : 'Oyuncu yerlerini değiştir'} bas={() => ac('yer')} /> : null}
          {yonet && atilir.length ? <Satir e="Oyuncuyu masadan at" bas={() => ac('at')} /> : null}
          {yonet ? <Satir e={masa.acik ? 'Masayı gizli yap' : 'Masayı açık yap'} yan deger={masa.acik ? 'Şimdi açık' : 'Şimdi gizli'} bas={() => gizle({ masa, istek, hataSoyle, bildir })} /> : null}
          {izleyiciOlur(masa) ? <IzleyiciSatiri {...{ masa, istek, hataSoyle, bildir, setPanel: ac }} /> : null}
          {cevrimici && !masa.turnuva ? <Satir e="Arkadaş davet et" bas={async () => { const y = await istek('arkadaslar'); setArk(y.tamam ? y.veri.arkadas : []); ac('davet'); }} /> : null}
          {insan ? <Satir e="Sohbet" bas={() => ac('sohbet')} /> : null}
          {(o.ayarlar || []).length || cevrimici ? <Satir e="Oyun ayarları" bas={() => ac('secenek')} /> : null}
          <Satir e="Kurallar" bas={() => ac('kural')} />
          {yonet && suruyor ? <Satir e="Masayı kaydet" bas={async () => { const y = await istek('masaKaydet'); if (!y.tamam) return hataSoyle(y.hata); ac(null); bildir('Masa kaydedildi. Kayıtlı masalardan sürdürebilirsin.'); ana(); }} /> : null}
          {oyunEylem ? <Satir tehlike e={oyunEylem.e} bas={() => ac('birak')} /> : null}
          <Satir tehlike son e="Masadan ayrıl" bas={() => ac('ayril')} />
        </View>
      </Panel>
      <Panel acik={panel === 'at'} ad="Kim masadan atılsın?" metin={suruyor ? 'Oyundaki birini atarsan yerine bot oturur.' : undefined} kapat={() => ac(null)}>
        <View>{atilir.map((x, i) => <Satir key={x.e} tehlike e={x.e} son={i === atilir.length - 1} bas={() => { ac(null); yap('kaldir', x.v); }} />)}</View>
      </Panel>
      <Panel acik={panel === 'yer'} ad={kim ? (yalnizBot ? `${koltukAdi(masa, yer)} yerine kim geçsin?` : `${koltukAdi(masa, yer)} kiminle yer değiştirsin?`) : yalnizBot ? 'Hangi botun yerine geçsin?' : 'Kimin yeri değişsin?'} kapat={() => ac(null)}>
        <View>{kim ? kim.map((x, i) => <Satir key={x.e} e={x.e} son={i === kim.length - 1} bas={() => { ac(null); yap('yerDegis', x.v); }} />) : yerli.map((k, i) => <Satir key={k.i} e={yalnizBot ? koltukAdi(masa, k.i) : `${k.i + 1}. ${koltukAdi(masa, k.i)}`} son={i === yerli.length - 1} bas={() => setYer(k.i)} />)}</View>
      </Panel>
      <Panel acik={panel === 'davet'} ad="Arkadaş davet et" metin={suruyor ? 'Gelen arkadaşın önce izler. Seçenekler\'den onu bir botun yerine geçirebilirsin.' : undefined} kapat={() => ac(null)} kapatAd="Kapat">
        <View>
          {ark.filter((x) => x.cevrimici || x.bildirim).map((x) => <Satir key={x.ad} e={x.ad} yan deger={x.cevrimici ? 'Çevrimiçi' : 'Bildirim gider'} bas={() => yap('davet', { ad: x.ad }, x.cevrimici ? `${x.ad} davet edildi` : `${x.ad} için telefonuna bildirim gönderildi`)} />)}
          <Satir e="Bağlantıyı paylaş" bas={async () => { if (!(await masaPaylas(masa))) hataSoyle('Paylaşılamadı'); }} />
          {panoVar ? <Satir e="Masa numarasını kopyala" yan deger={masa.id} bas={async () => { if (await panoyaKopyala(String(masa.id))) bildir('Masa numarası kopyalandı'); else hataSoyle('Kopyalanamadı'); }} /> : <Satir e="Masa numarası" yan deger={masa.id} />}
        </View>
      </Panel>
      <Panel acik={panel === 'birak'} ad="Oyunu bırak" metin="Oyunu bırakırsan rakibin kazanır." kapat={() => ac(null)}>
        <Tas tehlike e="Oyunu bırak" bas={() => { ac(null); if (oyunEylem) oyunEylem.bas(); else hataSoyle('Oyunu ancak sıran gelince bırakabilirsin.'); }} />
      </Panel>
      <Panel acik={panel === 'kural'} ad={`${o.ad} kuralları`} kapat={() => ac(null)} kapatAd="Kapat"><Kurallar o={o} /></Panel>
      <Panel acik={panel === 'sohbet'} ad="Sohbet" kapat={() => ac(null)} kapatAd="Kapat"><Sohbet {...{ masa, istek, hataSoyle, bildir }} /></Panel>
      <Panel acik={panel === 'ayril'} ad="Masadan ayrıl" metin={bitti ? undefined : !insan ? 'Masa kapanır.' : !suruyor ? (masa.kurucu ? 'Masa öteki oyuncuya kalır.' : undefined) : masa.turnuva ? 'Maçı bırakırsan turnuvadan elenirsin.' : 'Oyun yarım kalır ve sana puan yazılmaz.'} kapat={() => ac(null)}>
        <Tas tehlike e="Ayrıl" bas={async () => { ac(null); await istek('ayril'); ana(); }} />
      </Panel>
    </>
  );
}

function Bekleme({ masa, istek, git, ana, say, hataSoyle, bildir }) {
  const { r } = useTema();
  const a = useAyar();
  const o = oyunBul(masa.oyun);
  const [panel, setPanel] = useState(null);
  const n = masa.koltuklar.length;
  const uygun = n >= o.enAz && (!o.sayilar || o.sayilar.includes(n));
  const yap = async (i, v) => { const y = await istek(i, v); if (!y.tamam) hataSoyle(y.hata); return y.tamam; };
  const baslat = async () => { if (await yap('baslat')) ayarYaz({ sonOyunlar: [o.id, ...a.sonOyunlar.filter((x) => x !== o.id)].slice(0, 6) }); };
  if (panel === 'secenek') return <Secenekler {...{ masa, istek, hataSoyle }} kapat={() => setPanel(null)} />;
  const eksik = o.enAz - n;
  return (
    <Sayfa ad={o.ad} geri={() => setPanel('ayril')} {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} alt={masa.kurucu ? <>
      {uygun ? null : <Yazi>{eksik > 0 ? `Başlamak için ${eksik} oyuncu daha gerek. Birinin katılmasını bekle ya da Seçenekler'den bot ekle.` : 'Bu oyun bu kadar kişiyle oynanmaz.'}</Yazi>}
      <Tas tur="ana" e="Oyunu başlat" pasif={!uygun} bas={baslat} />
    </> : <Yazi>Oyunu {masa.kuran} başlatacak.</Yazi>} ust={
      <View style={{ flexDirection: 'row', gap: ARA.l, alignItems: 'center' }}>
        <OyunSimge o={o} boy={70} />
        <View accessible style={{ flex: 1 }}><Yazi agirlik="agir">{`${masa.acik ? 'Açık masa' : 'Gizli masa'}, numarası ${masa.id}`}</Yazi><Yazi>{ayarMetni(o, masa.ayar, n) || o.ozet}</Yazi></View>
      </View>
    }>
      <Bolum ad={`Oturanlar, ${n}, en çok ${o.enCok}`} stil={{ marginTop: ARA.l }}>
        {masa.koltuklar.map((k, i) => <Satir key={i} simge={<KisiSimge n={k.simge} boy={38} />} e={k.ad} yan deger={i === masa.ben ? 'Sen' : k.bot ? 'Bot' : k.kopuk ? 'Bağlantısı koptu' : 'Oyuncu'} son={i === n - 1} bas={k.bot || i === masa.ben ? undefined : () => git('oyuncu', { ad: k.ad })} eylemler={i === masa.ben ? null : [masa.kurucu && { e: 'Masadan at', bas: () => yap('kaldir', { k: i }) }, !k.bot && { e: 'Mesaj gönder', bas: () => git('yazisma', { ad: k.ad }) }, !k.bot && { e: 'Arkadaş olarak ekle', bas: async () => { if (await yap('arkadasEkle', { ad: k.ad })) bildir(`${k.ad} oyuncusuna istek gönderildi`); } }, !k.bot && { e: 'Profilini gör', bas: () => git('oyuncu', { ad: k.ad }) }]} />)}
      </Bolum>
      {masa.izleyen && masa.izleyen.length ? <Yazi renk={r.soluk} stil={{ marginTop: ARA.m }}>{`İzleyen: ${masa.izleyen.join(', ')}`}</Yazi> : null}
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd="Masaya dön" />
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd="Masaya dön" />
    </Sayfa>
  );
}

function Oynanis({ masa, istek, git, ana, say, hataSoyle, bildir }) {
  const { r, olcek } = useTema();
  const kenar = useSafeAreaInsets();
  const o = oyunBul(masa.oyun);
  const g = useMemo(() => {
    const x0 = masa.ara ? masa.g : derli(sade(masa.g, masa.koltuklar.length), masa.oyun), x = RAPORLU.has(masa.oyun) && x0.kutular ? { ...x0, kutular: [...x0.kutular, raporKutusu(masa.olaylar, ['kiyi', 'halka'].includes(masa.oyun) ? masa.oyun : 'bogaz')] } : x0, s = x.oyuncular && x.oyuncular[masa.ben];
    return s && dilKodu() === 'tr' && /^(seçiyor|seçti)(,|$)/.test(s) ? { ...x, oyuncular: x.oyuncular.map((y, i) => (i !== masa.ben ? y : y.startsWith('seçti') ? `seçtin${y.slice(5)}` : `seçiyorsun${y.slice(7)}`)) } : x; // "Sen seçiyor" denmesin
  }, [masa]);
  const [kutu, setKutu] = useState(null), [alan, setAlan] = useState(0); // kutu: açık bilgi paneli (Gemin, Harita…); alan: çizim ile elin payı
  const [panel, setPanel] = useState(null);
  const [soru, setSoru] = useState(null);
  const [girdi, setGirdi] = useState('');
  const [secim, setSecim] = useState([]);
  const [kalan, setKalan] = useState(0);
  const bas = useRef(null), durumRef = useRef(null), basilan = useRef(null);
  const ara = masa.durum === 'oynaniyor' ? masa.ara : null; // iki tur arası: sonuç ekranda, yenisi birazdan
  const benim = masa.durum === 'oynaniyor' && !ara && masa.sira === masa.ben;
  // Oyuncuya listeden yeni bir şey sorulunca (karakter, ihale, atılacak kart) sayfa başa döner; yoksa seçenekler yukarıda, ekran dışında kalır
  const kay = useRef(null), basa = benim ? masa.g.basa : undefined;
  const onceBasa = useRef(basa);
  useEffect(() => { if ((basa || onceBasa.current) && kay.current) kay.current.scrollTo({ y: 0, animated: false }); onceBasa.current = basa; }, [basa]); // seçim bitince de: harita ve el baştan görünsün
  const bitti = masa.durum === 'bitti';
  const tek = masa.koltuklar.length === 1, insan = insanVar(masa);

  // Çoklu seçim, seçilebilir bölge değişince sıfırlanır
  const coklu = g.bolgeler.find((b) => b.coklu);
  const cImza = coklu ? (coklu.secAnahtar !== undefined ? String(coklu.secAnahtar) : coklu.ogeler.map((x) => x.id).join()) : '';
  useEffect(() => setSecim([]), [cImza]);
  // Panel açıkken oyun ilerlediyse (süre doldu, oyun bitti) eski seçenekler kapanır
  useEffect(() => setSoru(null), [masa.hamleNo]);
  useEffect(() => { if (masa.hamleNo) odakla(durumRef, 500); }, []); // yarım kalan oyuna dönünce; yeni oyunda açılış anlatımı yeter
  useEffect(() => { if (bitti) odakla(bas, 900); }, [bitti]);
  const bitis = useMemo(() => (ara ? Date.now() + ara.kalan : masa.sonAn), [masa]);
  useEffect(() => { if (!bitis) { setKalan(0); return; } const f = () => setKalan(Math.max(0, Math.ceil((bitis - Date.now()) / 1000))); f(); const t = setInterval(f, 1000); return () => clearInterval(t); }, [bitis]);

  const yap = useCallback(async (h) => { hamleAn = Date.now(); const y = await istek('hamle', { h, no: masa.hamleNo }); if (!y.tamam) { basilan.current = null; basilanAl(); hataSoyle(y.hata); } }, [masa.hamleNo]);
  // Bölgelere giden işlevler hiç değişmez, en son hâli çağırır: böylece elin her olayda yeniden çizilmez
  const son = useRef({}); son.current = { yap, secDegis: (id) => secDegis(id) };
  const bYap = useCallback((h) => { basilan.current = null; son.current.yap(h); }, []), bSor = useCallback((x) => { basilan.current = null; setSoru(x); }, []), bSec = useCallback((id) => son.current.secDegis(id), []);
  // Bilgi panelindeki satırdan oynanınca panel kapanır, odak durum satırına döner
  const kYap = (h) => { basilanAl(); setKutu(null); son.current.yap(h); basilan.current = { e: '', panel: true }; };
  const kSor = (x) => { basilanAl(); setKutu(null); setTimeout(() => setSoru({ ...x, kutudan: true }), 400); };
  const eylem = (x) => {
    basilanAl();
    basilan.current = { e: eylemAdi(x), panel: !!(x.onay || x.secenek || x.girdi) };
    if (x.onay) return setSoru({ ad: x.e, metin: x.onay, secenek: [{ e: x.e, h: x.h }] });
    if (x.secenek) return setSoru({ ad: x.soru || x.e, secenek: x.secenek });
    if (x.girdi) { setGirdi(''); return setSoru({ ad: x.e, girdi: x }); }
    if (x.secimli) { if (!secim.length && !x.bosOlur) return hataSoyle('Önce elinden seçim yap.'); return yap({ ...x.h, sec: secim }); }
    yap(x.h);
  };
  // Seçilenlere göre düğmenin adı: "3 kartı As diye at"
  const eylemAdi = (x) => (x.secimli && secim.length && x.eSay ? x.eSay.replace('{n}', secim.length) : x.e);
  const secDegis = (id) => {
    const var_ = secim.includes(id), y = var_ ? secim.filter((x) => x !== id) : [...secim, id];
    if (coklu.enCok && y.length > coklu.enCok) return hataSoyle(`En çok ${coklu.enCok} tane seçebilirsin.`);
    cal(var_ ? 'birakildi' : 'secildi'); setSecim(y);
    rotorOku(`${var_ ? 'Bırakıldı' : 'Seçildi'}, ${y.length ? `${y.length} seçili` : 'seçili yok'}`);
  };
  const siradaki = !ara && masa.sira >= 0 ? masa.koltuklar[masa.sira] : null;
  const siraMetni = bitti ? 'Oyun bitti' : ara ? `Yeni ${ara.ad} ${kalan ? `${kalan} saniye sonra` : 'birazdan'} başlıyor` : tek ? '' : benim ? 'Sıra sende' : `${siradaki.ad} oynuyor`;
  const durumMetni = [siraMetni, ara ? (ara.hazir ? 'Diğer oyuncular bekleniyor' : '') : g.durum].filter(Boolean).join('. ') + (kalan && !ara ? `. ${kalan} saniye` : '');
  const tamDurum = () => soyle([durumMetni + '.', ...masa.koltuklar.map((k, i) => `${i === masa.ben ? 'Sen' : k.ad}: ${g.oyuncular[i]}.`), g.bilgi].filter(Boolean).join(' '), { kes: true });
  // Oyuncunun tek sözlük durumu: oyunun verdiği kısa söz ya da ilk bilgi
  const kisaDurum = (i) => (g.oyuncuKisa ? g.oyuncuKisa[i] : g.oyuncular[i].split(', ')[0]).replace(/^-(\d)/, 'eksi $1');
  // Tek bölüm varsa başlığı yazılmaz
  const tekBolge = g.bolgeler.filter((b) => b.ad && !b.kapali && !b.gizleBos && !sessizMi(b) && !['yol', 'kizma', 'emlak', 'pist'].includes(b.tur)).length < 2;
  const sonuc = bitti && masa.sonuc;
  const benimSonuc = sonuc && sonuc.siralama.find((s) => s.k === masa.ben);
  const ortak = sonuc && sonuc.ortak, sonucAdi = !sonuc ? '' : ortak ? (ortak === 'evet' ? (tek ? 'Kazandın' : 'Kazandınız') : ortak === 'hayir' ? (tek ? 'Kaybettin' : 'Kaybettiniz') : tek ? 'Tamamladın' : 'Tamamladınız') : tek ? 'Tamamladın' : sonuc.berabere ? 'Berabere' : benimSonuc.yer === 1 ? 'Kazandın' : masa.koltuklar.length === 2 || sonuc.takim ? 'Kaybettin' : `${benimSonuc.yer}. oldun`;
  const tumu = bitti ? [] : g.eylemler || [];
  // Ana eylem hep en altta, en sonda durur
  const eylemler = tumu.filter((x) => !x.menude).sort((x, y) => !!x.ana - !!y.ana);
  // `yan` düğmesi (puanı al) ana eylemle en alt sırayı paylaşır, ikisinin yeri hiç değişmez
  const sonda = eylemler.length > 2 && eylemler[eylemler.length - 1].ana ? (eylemler[eylemler.length - 2].yan ? 2 : 1) : 0;
  const alttaki = sonda ? eylemler.slice(0, -sonda) : eylemler, enUzun = Math.max(0, ...alttaki.map((x) => x.e.length));
  const dugme = (x, i) => <Yuva key={i}><Tas e={eylemAdi(x)} etiket={x.etiket} dar={enUzun < 9} tur={x.ana && eylemler[eylemler.length - 1] === x ? 'ana' : 'koyu'} ses={x.secenek || x.girdi || x.onay ? 'dugme' : null} bas={() => eylem(x)} /></Yuva>;
  // Sabit düğmeler: basılamayan soluk durur, yeri değişmez (yerinde.js). Öbür oyunlarda sıra başkasındayken düğmelerin alanı kapanmaz, taşlar kaymaz
  const yerli = bitti ? null : yerinde(masa.oyun, eylemler, { ayar: masa.ayar || {}, izler: !(masa.ben >= 0), kutular: !!g.kutular });
  const sabitDugme = (x, i) => <Yuva key={i}><Tas e={x.soluk ? x.e : eylemAdi(x)} etiket={x.etiket} pasif={x.soluk} tur={(x.soluk ? x.ana : x.renkli) ? 'ana' : 'koyu'} ses={x.secenek || x.girdi || x.onay ? 'dugme' : null} bas={() => eylem(x)} /></Yuva>;
  const boyut = useWindowDimensions(), yaziBoyu = useAyar().yazi, [ekBoy, ekOlc] = useEnBuyuk(boyut.width), [durumBoy, durumOlc] = useEnBuyuk(boyut.width), [oyuncuBoy, oyuncuOlc] = useEnBuyuk(boyut.width);
  // Küçük ekranda en büyük yazıda yer çok azdır: boş yer ayrılmaz, tahta ve taşlar görünsün
  const dar = boyut.height / (yaziBoyu || 1) < 520;
  const altBoy = useRef(0), tutulan = !yerli && !benim && !bitti ? altBoy.current : 0;
  if (benim && !eylemler.length && !g.kutular) altBoy.current = 0;
  // Hamlenin sonucu ayrı duyuru olursa taşınan odağın okunuşu onu yutuyor (18.3 kaydı): sonuç, odağın gideceği durum satırının başına yazılır, kesin okunur
  const [olan, setOlan] = useState(''), gorulen = useRef(bitti && o.canli && masa.olaylar.length > 1 ? masa.olaylar[masa.olaylar.length - 2].no - 1 : masa.no); // canlı oyunun ekranı ayrıdır: bu ekran sonuçla açılır, son söz burada okunur
  const olanAl = () => { const l = masa.olaylar.filter((q) => q.no > gorulen.current && !q.sus).map((q) => q.m); return { l, m: l.filter((q) => !/^Oyun bitti/.test(q)).join(' ') }; };
  // Sonuç az önce hemen okunduysa (hemenSoyle) odak satıra gelince yinelenmez; birkaç saniye sonra yine satırın başındadır
  const [okundu, setOkundu] = useState(false), okunduZ = useRef(null), hemen = (m) => { const v = hamlemden() && hemenSoyle(m); clearTimeout(okunduZ.current); setOkundu(!!v); if (v) okunduZ.current = setTimeout(() => setOkundu(false), 3500); };
  useEffect(() => () => clearTimeout(okunduZ.current), []);
  const satirda = olan && !bitti && !okundu ? `${olan} ${benim ? durumMetni : siraMetni}` : durumMetni;
  const araNo = !ara ? 0 : ara.hazir ? 2 : 1, onceAra = useRef(araNo);
  const tasi = (panel) => { const { m } = olanAl(); hemen(m); setOlan(m); tasinan = `${m} ${durumMetni}`; odakla(durumRef, panel ? 450 : 80); };
  // Basılan düğme artık yoksa VoiceOver "Geri"ye sıçrayıp o anki sözü keserdi: odağı durum satırına biz taşırız
  useEffect(() => {
    setOlan('');
    // Oyun bitince son hamlede olanlar sonuç ekranında yazar ve başlıkla birlikte okunur
    if (bitti) { const { l, m } = olanAl(); basilanAl(); basilan.current = null; if (l.length) { hemen(m); setOlan(m); tasinan = l.join(' '); } return; }
    // Tur bitti: sonuç durum satırının başında okunur. Ara bitince yeni turun açılışı aynı yerde okunur
    const araDegisti = onceAra.current !== araNo; onceAra.current = araNo;
    if (araDegisti) { basilanAl(); basilan.current = null; setKutu(null); return tasi(); }
    // Elden son kart gitti ya da bölge kapandı: odak durum satırına (kart kaldıysa odağı bölge kendisi taşıdı)
    const k = basilanAl(); if (k && k.yer && (k.yer.el || (k.liste && !satirDuruyor(k.yer))) && !basilan.current && !bitti) tasi(k.panel);
    const x = basilan.current; basilan.current = null;
    if (!x || bitti || eylemler.some((q) => eylemAdi(q) === x.e)) return;
    tasi(x.panel);
  }, [masa.hamleNo, bitti, araNo]);
  useEffect(() => { gorulen.current = masa.no; }, [masa.no]);
  // Oyuncular eşit sütunlarda: 2 ve 4 kişi ikişer, 3, 5 ve 6 kişi üçer (bilgisi adının altında), kalabalıkta dörder
  const kisiSay = masa.koltuklar.length, kisiKol = kisiSay > 6 ? 4 : kisiSay === 2 || kisiSay === 4 ? 2 : 3, altli = kisiKol > 2;
  const elSay = g.bolgeler.filter((b) => b.el && b.ogeler).reduce((a, b) => a + b.ogeler.length, 0);

  // Rotor eylemleri: oyunun düğmeleri ve okuma durum satırında; kartta yalnız kendi yolları ve seçimle ilgili olanlar
  const elMi = (b) => b.el || b.coklu || b.istaka;
  const oku = (l) => l.map(bolgeOku).filter(Boolean).join(' ');
  const masaMetni = oku(g.bolgeler.filter((b) => !elMi(b))), elMetni = oku(g.bolgeler.filter(elMi));
  const oynar = eylemler.filter((x) => !x.secimli || x.bosOlur || secim.length).map((x) => ({ e: eylemAdi(x), bas: () => eylem(x) }));
  const kartta = [...(secim.length ? eylemler.filter((x) => x.secimli).map((x) => ({ e: eylemAdi(x), bas: () => eylem(x) })) : []), secim.length ? { e: 'Seçimi temizle', bas: () => { cal('birakildi'); setSecim([]); rotorOku('Seçim temizlendi'); } } : null];
  const geriAl = async () => { const y = await istek('geriAl'); if (!y.tamam) hataSoyle(y.hata); };
  const yardim = [masa.geriVar && { e: 'Hamleni geri al', bas: geriAl }].filter(Boolean);
  const okumalar = bitti ? [] : (g.okumalar || []).map(([e, m]) => ({ e, bas: () => rotorOku(m) }));
  const durumda = [...oynar, ...yardim, ...okumalar, elMetni ? { e: 'Elini oku', bas: () => rotorOku(elMetni) } : null, masaMetni && (!okumalar.length || g.masaOku) ? { e: 'Masayı oku', bas: () => rotorOku(masaMetni) } : null,
    ...(g.duzen && !bitti ? g.duzen.secenekler.filter((x) => x[0] !== g.duzen.v).map(([v, a]) => ({ e: `Diziliş: ${a}`, bas: () => yap({ k: 'duzen', v }) })) : [])];

  const birakma = insan && tumu.find((x) => x.menude), birak = birakma ? { e: birakma.e, bas: () => yap(birakma.h) } : null;
  if (panel === 'secenek') return <Secenekler {...{ masa, istek, hataSoyle }} kapat={() => setPanel(null)} />;
  return (
    <View onMagicTap={tamDurum} onAccessibilityEscape={() => setPanel('ayril')} style={{ flex: 1, backgroundColor: r.zemin, paddingTop: kenar.top }}>
      <UstSerit kucuk ad={masa.turnuva ? `${o.ad}, ${masa.turnuva.ad.toLocaleLowerCase('tr')}` : o.ad} {...Dugmeler({ masa, istek, hataSoyle, bildir, setPanel })} />
      {sonuc ? <Sabit en={760} stil={{ paddingBottom: ARA.s }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: ARA.l, marginVertical: ARA.s }}>
              <View style={{ width: 56, height: 64, borderRadius: 9, backgroundColor: r.fildisi, borderBottomWidth: 5, borderBottomColor: r.safranKoyu, alignItems: 'center', justifyContent: 'center' }}><AltiNokta boy={9} /></View>
              <View ref={bas} accessible accessibilityRole="header" {...etk(`${sonucAdi}${olan && !okundu ? `. ${olan}` : ''}`)} style={{ flex: 1 }}><Yazi {...GIZLI} boy="dev" agirlik="agir">{sonucAdi}</Yazi></View>
            </View>
      </Sabit> : bitti ? null : <Sabit en={760} stil={{ paddingBottom: ARA.s }}>
        {/* Oyuncular tek satır ve tek duraktır; dokununca ayrıntılarıyla okunur */}
        {tek ? null : <Pressable {...(g.oyuncuKisa && g.oyuncuKisa.every((x) => !x) ? GIZLI : null)} accessible accessibilityRole="button" {...etk(masa.koltuklar.map((k, i) => `${i === masa.ben ? 'Sen' : k.ad} ${g.kutular ? g.oyuncular[i] : kisaDurum(i)}`.trim()).join('. '))} onPress={tamDurum} onLayout={oyuncuOlc} style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 6, marginTop: 4, minHeight: Math.max(44, oyuncuBoy), alignItems: 'center' }}>
          {masa.koltuklar.map((k, i) => <View key={i} {...GIZLI} style={{ width: `${100 / kisiKol}%`, paddingRight: 6, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            {kisiKol > 3 ? null : <KisiSimge n={k.simge} boy={28} sirada={!ara && masa.sira === i} />}
            <Yazi boy="kucuk" numberOfLines={altli ? 3 : 2} renk={!ara && masa.sira === i ? r.safran : r.fildisi} stil={{ flex: 1, ...(altli ? { fontSize: 14, lineHeight: 17 } : {}) }}><Yazi boy="kucuk" agirlik="agir" renk={!ara && masa.sira === i ? r.safran : r.fildisi}>{i === masa.ben ? 'Sen' : k.ad}</Yazi>{`${altli ? '\n' : ' '}${kisaDurum(i)}`}</Yazi>
          </View>)}
        </Pressable>}
        <Pressable ref={durumRef} accessible accessibilityRole="button" {...etk(satirda)} onPress={tamDurum} onLayout={durumOlc} {...rotor(durumda)} style={{ marginTop: ARA.s, paddingVertical: 10, paddingHorizontal: ARA.m, borderRadius: 4, backgroundColor: benim ? r.safran : r.ortu, minHeight: Math.max(58, dar ? 0 : durumBoy), justifyContent: 'center' }}>
          {siraMetni ? <Yazi agirlik="agir" numberOfLines={olan && RAPORLU.has(masa.oyun) ? 2 : undefined} renk={benim ? r.murekkep : r.fildisi}>{olan && RAPORLU.has(masa.oyun) ? olan : siraMetni}{kalan && !ara ? `, ${kalan} saniye` : ''}</Yazi> : null}
          {ara && !ara.hazir ? null : <Yazi renk={benim ? r.murekkep : r.fildisi}>{ara ? 'Diğer oyuncular bekleniyor' : g.durum}</Yazi>}
        </Pressable>
      </Sabit>}
      <ScrollView ref={kay} onLayout={(x) => setAlan(Math.round(x.nativeEvent.layout.height))} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingHorizontal: ARA.l, paddingBottom: ARA.m, width: '100%', maxWidth: 760, alignSelf: 'center' }}>
        {sonuc ? (
          <View>
            {benimSonuc && benimSonuc.yer === 1 && !sonuc.berabere && ortak !== 'puan' ? <Kutlama /> : null}
            {sonuc.siralama.map((s, i) => <Satir key={i} simge={<KisiSimge n={masa.koltuklar[s.k].simge} />} e={`${ortak ? '' : `${s.yer}. `}${s.k === masa.ben ? 'Sen' : masa.koltuklar[s.k].ad}`} deger={o.id === 'satranc' || o.id === 'dama' || (sonuc.birim === 'oyun' && Math.max(...sonuc.siralama.map((x) => x.p)) < 2) ? undefined : s.not || `${s.p < 0 ? 'eksi ' + -s.p : s.p} ${sonuc.birim}`} son={i === sonuc.siralama.length - 1} />)}
            {olan ? <Yazi {...GIZLI} stil={{ marginTop: ARA.m }}>{olan}</Yazi> : null}
            {masa.kazanc ? <Yazi agirlik="kalin" renk={r.safran} stil={{ marginTop: ARA.m }}>{`Sıralamada ${masa.kazanc} puan aldın`}</Yazi> : null}
          </View>
        ) : null}
        {bitti ? null : <>
        {masa.izleyen && masa.izleyen.length ? <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: ARA.s }}>{`İzleyen: ${masa.izleyen.join(', ')}`}</Yazi> : null}
        {g.bolgeler.map((b, i) => <Bolge key={b.el || b.ad === "Elin" ? `el${b.no || ""}` : b.masa ? "masa" : b.istaka ? "per" : b.tur + (b.no || (b.kapali ? "k" : ""))} b={b} yap={bYap} sor={bSor} secim={secim} setSecim={bSec} hamleNo={masa.hamleNo} ek={b.coklu ? kartta : null} tekBolge={tekBolge} elSay={elSay} alan={alan} />)}
        </>}
      </ScrollView>
      {sonuc ? (
        <View style={{ gap: ARA.s, padding: ARA.l, paddingBottom: Math.max(kenar.bottom, ARA.l), borderTopWidth: 1, borderTopColor: r.kenar }}>
          {masa.turnuva ? null : <Tas e="Masadan ayrıl" bas={async () => { await istek('ayril'); ana(); }} />}
          {masa.turnuva && !sonuc.berabere ? <Tas tur="ana" e="Turnuvaya dön" bas={async () => { await istek('ayril'); ana(); git('turnuva'); }} /> : masa.kurucu ? <Tas tur="ana" e="Yeniden oyna" bas={async () => { const y = await istek('baslat'); if (!y.tamam) hataSoyle(y.hata); }} /> : <Yazi>Yeni oyunu {masa.kuran} başlatabilir.</Yazi>}
        </View>
      ) : eylemler.length || g.kutular || yerli || tutulan ? (
        <View onLayout={(x) => { if (benim && eylemler.length) altBoy.current = x.nativeEvent.layout.height; }} style={{ minHeight: tutulan, maxHeight: '38%', borderTopWidth: 1, borderTopColor: r.kenar }}>
          <ScrollView contentContainerStyle={{ gap: ARA.s, paddingVertical: ARA.m, paddingHorizontal: ARA.l, paddingBottom: Math.max(kenar.bottom, ARA.m) }}>
            {g.kutular && !g.yuzbir ? <Izgara kol={g.kutular.length > 4 ? 3 : 2}>{g.kutular.map((k) => <Tas key={k.e} e={k.e} dar={g.kutular.length > 4} bas={() => setKutu(k.e)} {...kutuYazi(g.kutular, boyut.width, olcek)} />)}</Izgara> : null}
            {yerli ? <>
              {yerli.ek.length || yerli.ekSira ? <View onLayout={ekOlc} style={{ minHeight: dar && masa.oyun === 'emlak' ? 0 : Math.max(ekBoy, yerli.ekSira * 54 + Math.max(0, yerli.ekSira - 1) * ARA.s), justifyContent: 'flex-end' }}>
                {yerli.ek.length ? <Izgara kol={g.eylemKol || (Math.max(...yerli.ek.map((x) => x.e.length)) < 9 ? 4 : 2)}>{yerli.ek.map(dugme)}</Izgara> : null}
              </View> : null}
              {yerli.siralar.map((s, i) => <SabitSira key={i} en={boyut.width}>{g.yuzbir && !i ? [<Tas key="kutu" e={g.kutular[0].e} bas={() => setKutu(g.kutular[0].e)} />, ...s.map(sabitDugme)] : s.map(sabitDugme)}</SabitSira>)}
            </> : <>
            <Izgara kol={g.eylemKol && (sonda || !eylemler.some((x) => x.ana)) ? g.eylemKol : enUzun < 9 ? 4 : 2}>{alttaki.map(dugme)}</Izgara>
            {sonda ? <Izgara>{eylemler.slice(-sonda).map((x, i) => dugme(x, `son${i}`))}</Izgara> : null}
            </>}
          </ScrollView>
        </View>
      ) : <View style={{ height: kenar.bottom }} />}

      <Panel acik={!!kutu && !bitti} ad={kutu || ''} kapat={() => setKutu(null)} kapatAd="Kapat"><View>{((g.kutular || []).find((k) => k.e === kutu) || { bolgeler: [] }).bolgeler.map((b, i, l) => <Bolge key={b.no} b={b} yap={kYap} sor={kSor} tekBolge={l.length < 2} />)}</View></Panel>
      <Panel acik={!!soru} ad={soru ? soru.ad : ''} metin={soru && soru.metin} kapat={() => { basilan.current = null; setSoru(null); }}>
        {soru && soru.girdi ? <>
          <Girdi ad={soru.girdi.girdi} value={girdi} onChangeText={setGirdi} autoFocus returnKeyType="go" onSubmitEditing={() => { setSoru(null); yap({ ...soru.girdi.h, [soru.girdi.alan]: girdi }); }} />
          <Tas tur="ana" e="Söyle" ses={null} bas={() => { setSoru(null); yap({ ...soru.girdi.h, [soru.girdi.alan]: girdi }); }} />
        </> : soru ? soru.secenek.map((s, i) => <Tas key={`${i}:${s.e}`} tur="acik" e={s.e} ses={s.secenek ? 'dugme' : null} bas={() => { if (s.secenek) return setSoru({ ad: s.soru || s.e, metin: s.metin, secenek: s.secenek, kutudan: soru.kutudan }); setSoru(null); yap(s.h); if (soru.kutudan) basilan.current = { e: '', panel: true }; /* sonuç durum satırında yazsın ve okunsun, kapanan panelin odağı onu yutmasın */ }} />) : null}
      </Panel>
      <UygulamaMenusu acik={panel === 'menu'} kapat={() => setPanel(null)} git={git} masada say={say} kapatAd={bitti ? 'Kapat' : 'Oyuna dön'} />
      <MasaSecenekleri {...{ masa, istek, ana, hataSoyle, bildir, panel, setPanel }} kapatAd={bitti ? 'Kapat' : 'Oyuna dön'} oyunEylem={birak} ust={<>
        {g.duzen && !bitti ? <SecimSatiri ad="Taşların dizilişi" v={g.duzen.v} secenekler={g.duzen.secenekler} sec={(v) => yap({ k: 'duzen', v })} /> : null}
        {yardim.map((x) => <Satir key={x.e} e={x.e} bas={() => { setPanel(null); setTimeout(x.bas, 400); }} />)}
        <Satir e="Olan bitenler" bas={() => setPanel('gecmis')} />
      </>} />
      <Panel acik={panel === 'gecmis'} ad="Olan bitenler" kapat={() => setPanel(null)} kapatAd="Kapat">{masa.olaylar.slice(-40).reverse().map((x) => <Satir key={x.no} e={x.m} />)}</Panel>
    </View>
  );
}
