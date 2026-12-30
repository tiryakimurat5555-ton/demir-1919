// Oyun motorlarının ürettiği "görünüm" bölgelerini çizer. 24 oyun yalnız buradaki bölge türlerini kullanır.
import { etk } from '../dil';
import React, { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ARA, TUR_RENK, useTema } from './tema';
import { GIZLI, odakla, rotor, rotorOku, Satir, Tas, Yazi, Yerles } from './bilesen';
import { DamaTas, Domino, Gorsel, OkeyTas, SatrancTas, Zar } from './gorsel';
import { cal } from '../ses/ses';
import { kartParca } from './derli';
import { soyle, useOkuyucu } from '../ses/anlatici';

// Kullanılabilir ekran: çentik ve alt çizgi payı düşülmüş yükseklik
const useEkran = () => { const { width, height } = useWindowDimensions(), k = useSafeAreaInsets(); return { width, height: height - k.top - k.bottom }; };

const PIYON = ['#C2263C', '#2B62C9', '#E0A200', '#1E8A55'];

export function BolgeAdi({ b, refi }) { return b.ad ? <Yazi ref={refi} agirlik="kalin" baslik stil={{ marginBottom: 6 }}>{b.ad}</Yazi> : null; }

// VoiceOver üstünde durduğu öğenin adını aklında tutar: aynı öğenin adı değişirse dokununca eskisini okur. Bu yüzden adı değişen öğe
// yeni öğe olur (anahtar = yeri + adı). Basılan öğe yenilenince odak onda kalsın diye son basılan yer burada tutulur; hamle işlenince silinir.
let sonBas = null;
// Ekranda duran liste satırları: basılan satır kaybolduysa odak durum satırına taşınır (Masa.js), duruyorsa yerinde kalır
const duran = new Map();
export const satirDuruyor = (yer) => (duran.get(yer) || 0) > 0;
export const basilanAl = () => { const x = sonBas; sonBas = null; return x; };
function Dokun({ yer, onPress, ...p }) {
  const ref = useRef(null);
  useEffect(() => { if (sonBas && sonBas.yer === yer) { const x = basilanAl(); odakla(ref, x.panel ? 450 : 60); } }, []);
  return <Pressable ref={ref} {...p} onPress={onPress && (() => { sonBas = { yer }; onPress(); })} />;
}

// Seçeneği olan kartın yolları rotorda da durur: panel açmadan oynanır
const yollar = (o, yap, sor) => (o.h && o.yan ? o.yan.map((s) => ({ e: s.e, bas: () => yap(s.h) })) : o.h || !o.secenek ? [] : o.secenek.map((s) => ({ e: s.e, bas: () => (s.secenek ? sor({ ad: s.soru || s.e, metin: s.metin, secenek: s.secenek }) : yap(s.h)) })));

// Elindeki öğenin değişmeyen adı: sıraya göre gelip giden sözler ("Oynanmaz", "toplam 31 olur", "Maça 10 alır") anahtara girmez.
// Girerse her sıra değişiminde bütün el silinip yeniden kurulur ve ekran okuyucu yerini yitirir.
export const kokAd = (e) => String(e).replace(/^Oynanmaz, /, '').split(', ').filter((x, i) => !i || !/^toplam |(alır|olur)$/.test(x)).join(', ');
// Elindeki öğe yalnız kendisi değişince çizilir; başkalarının hamlesi ve saniye sayacı eli yeniden çizdirmez. İşlevler hep güncel kalsın diye `canli` kutusundan okunur
const ayniVeri = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);

// Bölgenin tek cümlelik okunuşu ("Yer: Karo 4, Maça As")
export function bolgeOku(b) {
  const l = b.tekOge ? [b.tekOge] : b.satirlar ? b.satirlar.map((x) => x.e) : b.perler ? b.perler.map((x) => x.e) : b.tur === 'tahta' && b.stil !== 'deniz' ? [true, false].map((ben) => { const t = b.hucreler.filter((h) => h.p && !!h.benim === ben).map((h) => h.kisa); return t.length ? `${ben ? 'Senin' : 'Rakibin'}: ${t.join(', ')}` : ''; }) : b.tur === 'tavla' ? b.noktalar.filter((h) => h.adet).map((h) => h.e) : b.tur === 'mangala' ? [...b.benim.map((x) => x.e), ...b.rakip.map((x) => `Rakibin ${x.e.replace("kuyu,", "kuyusu,")}`)] : b.tur === 'dort' ? b.sutunlar.map((h) => h.e) : b.tur === 'tahta' || b.tur === 'harfler' || b.kapali ? [] : b.ogeler ? b.ogeler.map((x) => [x.e, x.deger].filter(Boolean).join(' ')) : b.e ? [b.e] : [];
  const m = l.filter(Boolean).join(b.tur && b.tur !== 'sira' ? '. ' : ', ') || (b.ogeler && !b.kapali && !b.gizleBos ? b.bos || '' : '');
  return m ? `${b.ad ? b.ad + ': ' : ''}${m}.` : '';
}

// Öğe her durumda aynı Pressable kalır: tür değişirse ekran okuyucu onu yeni öğe sanıp baştan okur ve o sırada söylenen sözü keser
const Oge = memo(function Oge({ o, en, secili, coklu, canli, i, don, ekAd, elde, pasifSoz }) {
  const ben = useRef(null), c = canli.current, yer = c.yer(i), oyna = (h) => canli.current.yap(h), ac = (x) => canli.current.sor(x), sec = (x) => canli.current.sec(x), kutu = (x) => { canli.current.kutular[i] = x; };
  const ek = ekAd.map((e, q) => ({ e, bas: () => { const y = (canli.current.ek || [])[q]; if (y) y.bas(); } }));
  useEffect(() => { if (typeof yer === 'string' && sonBas && sonBas.yer === yer) { basilanAl(); odakla(ben, 60); } }, []);
  const yap = (h) => { sonBas = { yer: canli.current.yer(i), onde: canli.current.onceden(i) }; oyna(h); }, sor = (x) => { sonBas = { yer: canli.current.yer(i), panel: true }; ac(x); };
  const { r } = useTema();
  if (typeof window !== 'undefined' && window.__cizim) window.__cizim(o.e); // sınama: hangi öğe kaç kez çizildi
  const basilir = coklu || o.h || o.secenek;
  const etiket = [secili && 'Seçili', o.pasif && !coklu && !o.sade && 'Oynanmaz', o.e, o.not].filter(Boolean).join(', ');
  const ic = (
    <View {...GIZLI} style={{ alignItems: 'center', opacity: o.pasif && !coklu ? 0.45 : 1, transform: [{ translateY: secili ? -8 : 0 }] }}>
      <View style={{ borderRadius: 12, borderWidth: 3, borderColor: secili ? r.cini : 'transparent' }}><Gorsel g={o.g} en={en} don={don} /></View>
      {o.yigin && o.alt ? <View style={{ position: 'absolute', right: -4, top: -6, minWidth: 28, height: 28, borderRadius: 14, paddingHorizontal: 6, backgroundColor: r.cini, borderWidth: 2, borderColor: r.zemin, alignItems: 'center', justifyContent: 'center' }}><Yazi allowFontScaling={false} agirlik="agir" renk={r.murekkep} stil={{ fontSize: 16, lineHeight: 20 }}>{o.yigin + 1}</Yazi></View> : o.alt ? <Yazi boy="kucuk" numberOfLines={1}>{o.alt}</Yazi> : null}
      {o.not || o.isaret ? <View style={{ width: 9, height: 9, borderRadius: 9, backgroundColor: r.cini, marginTop: 2 }} /> : null}
    </View>
  );
  const rt = rotor([...yollar(o, yap, sor), o.metin && { e: 'Ne işe yarar', bas: () => rotorOku(o.metin) }, ...ek]);
  if (o.gizli) return <View {...GIZLI}>{ic}</View>;
  return (
    <Pressable ref={(x) => { ben.current = x; kutu(x); }} accessible accessibilityRole={basilir || elde ? 'button' : undefined} {...etk(etiket)} accessibilityState={{ selected: !!secili }} hitSlop={3} {...rt}
      onPress={() => { if (!basilir) { if (elde) { cal('hata'); soyle(o.pasif || pasifSoz ? 'Bu şimdi oynanmaz' : 'Sıra sende değil', { kes: true }); } } else if (coklu) sec(o.id); else if (o.h) yap(o.h); else { cal('dugme'); sor({ ad: o.soru || o.e, metin: o.metin, secenek: o.secenek }); } }}>{ic}</Pressable>
  );
}, (a, b) => a.en === b.en && a.secili === b.secili && a.coklu === b.coklu && a.i === b.i && a.don === b.don && a.elde === b.elde && a.pasifSoz === b.pasifSoz && ayniVeri(a.ekAd, b.ekAd) && ayniVeri(a.o, b.o));

function Sira({ b, secim, setSecim, elSay, ...p }) {
  const { r } = useTema();
  const { width, height } = useEkran();
  const okey = b.ogeler[0] && b.ogeler[0].g && b.ogeler[0].g.t === 'okey';
  const n = b.ogeler.length;
  // Kart eni: elde satıra 6-7 kart sığacak biçimde
  const alan = Math.min(width, 700) - ARA.l * 2 - (b.masa || b.istaka ? 24 : 0);
  const okuyucu = useOkuyucu();
  const sigdir = (kac, bosluk) => Math.floor((alan + bosluk) / kac) - bosluk - 7;
  const tur = n && b.ogeler[0].g ? b.ogeler[0].g.t : '';
  // Elin: kartlar ekrana sığan en büyük ölçüde; az kart iri, çok kart küçük
  // Ölçü en kalabalık hâline göre kalır; el yarıya inince büyür. Her kart gidişinde bütün el yeniden boyutlanmaz
  const kalabalik = useRef(0); if (n > kalabalik.current || n <= kalabalik.current / 2) kalabalik.current = n;
  const elEni = (n = Math.max(1, kalabalik.current)) => {
    const [oran, enk] = tur === 'okey' ? [0.76 * 1.36, 0.76] : tur === 'domino' ? [0.7 * 1.94, 0.7] : tur === 'zar' ? [1, 1] : [1.42, 1];
    const bas = tur === 'okey' ? 7 : tur === 'domino' || tur === 'zar' ? 5 : b.buyuk ? 3 : 4, pay = height - (tur === 'okey' ? 520 : 425);
    let e = 40;
    for (let kol = bas; kol <= 9; kol++) { e = Math.min(b.buyuk ? 116 : 92, sigdir(kol, 4) / enk); if (Math.ceil(n / kol) * (e * oran + 14) <= pay) break; }
    return e;
  };
  const en = b.kolon ? Math.min(b.kolon > 4 ? 56 : 82, sigdir(b.kolon, 6), (height - 380) / Math.ceil(n / b.kolon) / 1.1 - 12) : b.masa ? Math.min(...(elSay > 8 || height < 700 ? [okey ? (b.kucuk ? 48 : 60) : tur === 'zar' ? 56 : 76] : [okey ? (b.kucuk ? 48 : 60) : tur === 'zar' ? 68 : elSay > 4 ? 88 : 104]), sigdir(Math.max(elSay > 4 ? 3.5 : 3, n), 8)) : elEni();
  // Elin kartları ortalanır ve sıralara dengeli bölünür (5 kart: 3 + 2)
  const hucre = en * (tur === 'okey' ? 0.76 : tur === 'domino' ? 0.7 : 1) + 11 + (b.ogeler.some((o) => o.yigin) ? 4 : 0), sigan = Math.max(1, Math.floor((alan + 4) / hucre));
  const elde = !b.masa && !b.istaka && !b.kolon && n, enCokEn = elde ? Math.ceil(n / Math.ceil(n / sigan)) * hucre + hucre * 0.4 : undefined;
  // Elin: kart gidince yanındakiler kendi öğesiyle kayar, odak aynı sıradaki karta geçer. Elden başka yerde yer sabittir, içindeki değişince öğe yenilenir.
  const elin = b.ad === 'Elin', el = !!(b.el || b.istaka || elin), elAd = b.el || elin ? 'el' : 'per', kutular = useRef([]), imza = b.ogeler.map((o) => kokAd(o.e)).join('|'), gorulen = {};
  // Yalnız gösteren masada (dokunulmayan yer kartları) kart yerinden kayınca da aynı öğe kalır
  const kayar = b.masa && !b.coklu && !b.ogeler.some((o) => o.h || o.secenek);
  const canli = useRef({}); canli.current = { yap: p.yap, sor: p.sor, sec: setSecim, ek: p.ek, kutular: kutular.current, yer: (i) => (el ? { el: elAd, i, imza } : `o${i}`) };
  const ekAd = (p.ek || []).filter(Boolean).map((x) => x.e); canli.current.ek = (p.ek || []).filter(Boolean);
  // Atılan kart silinince VoiceOver yeni yerini ancak bir saniyede bulur ve o anki sözü keser. Bu yüzden odak kart daha silinmeden, basıldığı an yanındaki karta geçer
  canli.current.onceden = (i) => {
    if (!el || b.coklu || n < 2 || /\d+ tane$/.test(b.ogeler[i].e)) return false;
    const j = i + 1 < n ? i + 1 : i - 1, y = kutular.current[j]; if (!y || kokAd(b.ogeler[j].e) !== b.ogeler[j].e) return false; // "toplam 31 olur" gibi söz atılan kartla değişecek, eskisi okunmasın
    odakla({ current: y }, 0); return true;
  };
  useEffect(() => {
    if (!el || !sonBas || !sonBas.yer || sonBas.yer.el !== elAd) return;
    if (sonBas.yer.imza !== imza && !n) return;
    const x = basilanAl(); if (x.yer.imza === imza || x.onde) return;
    odakla({ current: kutular.current[Math.min(x.yer.i, n - 1)] }, x.panel ? 450 : 250); // yeni dağıtılan elde VoiceOver önce kendi seçtiği karta gider, ondan sonra
  }, [p.hamleNo]);
  const ic = b.ogeler.map((o, i) => {
    const kok = el ? kokAd(o.e) : o.e, kac = (gorulen[kok] = (gorulen[kok] || 0) + 1), ortak = { canli, i, ekAd, elde: el, pasifSoz: elin && !b.el };
    const y = o.yigin ? <View style={{ paddingRight: 4 }}><Oge {...ortak} o={o} en={en} /></View> : <Oge {...ortak} o={o} en={en} secili={!!secim && secim.includes(o.id)} coklu={!!b.coklu} don={o.g && o.g.t === 'zar' ? p.hamleNo : undefined} />;
    return <View key={el || (kayar && !(o.g && o.g.t === 'zar')) ? `${kok}#${kac}` : o.g && o.g.t === 'zar' ? i : `${i}:${o.e}`}>{b.masa && o.g && o.g.t !== 'zar' ? <Yerles anahtar={o.id + o.e}>{y}</Yerles> : y}</View>;
  });
  // Tek öğe: ekran okuyucuda bütün bölge bir cümleyle okunur (yalnız bilgi veren bölgeler)
  if (b.tekOge && okuyucu) return <View key={b.tekOge} accessible {...etk(b.tekOge)}><View {...GIZLI} style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>{ic}</View></View>;
  if (b.kolon && n) return <View style={{ alignSelf: 'center', gap: 6 }}>{Array.from({ length: Math.ceil(n / b.kolon) }, (_, y) => <View key={y} style={{ flexDirection: 'row', gap: 6 }}>{ic.slice(y * b.kolon, (y + 1) * b.kolon)}</View>)}</View>;
  // Perler satır sonunda bölünmesin
  const gruplu = n && b.ogeler[0].grup !== undefined ? b.ogeler.reduce((a, o, i) => { (a[o.grup] = a[o.grup] || []).push(ic[i]); return a; }, []) : null;
  return (
    <View style={b.masa ? { backgroundColor: r.ortu, padding: 8, borderRadius: 4, minHeight: 56, justifyContent: 'center' } : b.istaka ? { borderBottomWidth: 8, borderBottomColor: '#8B5A2B', paddingBottom: 4 } : null}>
      {n ? <View style={{ ...(elde ? { alignSelf: 'center', maxWidth: enCokEn } : {}), flexDirection: 'row', flexWrap: 'wrap', columnGap: gruplu ? 14 : b.masa ? 8 : 4, rowGap: b.masa ? 8 : 4, alignItems: b.masa ? 'center' : 'flex-start', justifyContent: b.masa || elde ? 'center' : 'flex-start' }}>{gruplu ? gruplu.map((g, i) => <View key={i} style={{ flexDirection: 'row', gap: 1 }}>{g}</View>) : ic}</View> : b.masa ? <View style={{ alignSelf: 'center', margin: 3, width: en, height: okey || b.kare ? en : en * 1.42, borderRadius: en * 0.14, borderWidth: 2, borderStyle: 'dashed', borderColor: r.kenar }} /> : <Yazi renk={r.soluk}>{b.bos || 'Boş'}</Yazi>}
    </View>
  );
}

// Adı değişen satır yeniden kurulur; basılan satırsa odak onda kalır
const OdakSatir = memo(function OdakSatir({ yer, bas, panel, imza, ...p }) {
  const ref = useRef(null);
  useEffect(() => { if (sonBas && sonBas.yer === yer) { const x = basilanAl(); odakla(ref, x.panel ? 450 : 60); } }, []);
  useLayoutEffect(() => { duran.set(yer, (duran.get(yer) || 0) + 1); return () => { duran.set(yer, duran.get(yer) - 1); }; }, [yer]);
  return <Satir refi={ref} {...p} bas={bas && (() => { sonBas = { yer, panel, liste: true }; bas(); })} />;
}, (a, b) => a.imza === b.imza);
// Kart kutusu: üstte türünün rengi ve adı, yanında bedeli, altında kısa açıklaması. Ekran okuyucu kartın adını ve açıklamanın tamamını okur
const KART_RENK = { Saldırı: '#FF9285', Engel: '#FF9285', Kontrol: '#CBB0FF', Tuzak: '#CBB0FF', Birim: '#B4E27C', Savunma: '#5FE0CF', Destek: '#5FE0CF', Drone: '#B4E27C' };
const kartBoy = (n, olcek) => (n > 2 ? 2 : 3) * 17 + Math.round(15 * olcek * 1.4) + 18;
// Çizime kalan boy: kart kutuları yerleştikten sonra artan alan
const cizimBoy = (alan, elSay, olcek) => (alan ? alan - Math.ceil(elSay / 2) * (kartBoy(elSay, olcek) + 6) - 74 : 400);
const Kart = memo(function Kart({ yer, bas, panel, o, satir, en, imza, eylemler, ses }) {
  const { r, olcek } = useTema(), ref = useRef(null), k = kartParca(o), fs = Math.max(12, Math.min(15 * olcek, (en - 22 - (k.mana ? 28 : 0) - (k.adet > 1 ? 26 : 0)) / (k.ad.length * 0.61)));
  useEffect(() => { if (sonBas && sonBas.yer === yer) { const x = basilanAl(); odakla(ref, x.panel ? 450 : 60); } }, []);
  useLayoutEffect(() => { duran.set(yer, (duran.get(yer) || 0) + 1); return () => { duran.set(yer, duran.get(yer) - 1); }; }, [yer]);
  const rozet = (t, z, f) => <View style={{ minWidth: 24, height: 24, borderRadius: 12, paddingHorizontal: 5, backgroundColor: z, alignItems: 'center', justifyContent: 'center' }}><Yazi allowFontScaling={false} agirlik="agir" renk={f} stil={{ fontSize: 14, lineHeight: 18 }}>{t}</Yazi></View>;
  return (
    <Pressable ref={ref} accessible accessibilityRole="button" {...etk([o.e, o.deger].filter(Boolean).join(', '))} {...rotor(eylemler)} onPress={() => { if (ses) cal(ses); sonBas = { yer, panel, liste: true }; bas(); }}
      style={({ pressed }) => ({ width: en, minHeight: kartBoy(satir === 2 ? 5 : 1, olcek), borderRadius: 8, borderTopWidth: 5, borderTopColor: KART_RENK[k.tur] || r.safran, backgroundColor: pressed ? r.kenar : r.ortu, paddingHorizontal: 10, paddingTop: 5, paddingBottom: 6 })}>
      <View {...GIZLI} style={{ opacity: k.pasif ? 0.55 : 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 24 }}><Yazi numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} maxFontSizeMultiplier={1.1} agirlik="agir" stil={{ flex: 1, fontSize: fs, lineHeight: Math.round(fs * 1.35) }}>{k.ad}</Yazi>{k.adet > 1 ? rozet(`×${k.adet}`, r.kenar, '#fff') : null}{k.mana ? rozet(k.mana, r.cini, r.murekkep) : null}</View>
        <Yazi numberOfLines={satir} renk={r.soluk} maxFontSizeMultiplier={1.1} stil={{ fontSize: 14, lineHeight: 17 }}>{k.metin}</Yazi>
      </View>
    </Pressable>
  );
}, (a, b) => a.imza === b.imza && a.en === b.en && a.satir === b.satir);
function Liste({ b, yap, sor }) {
  const { r } = useTema(), { width } = useEkran();
  if (b.kartlar && b.ogeler.length) {
    const en = Math.floor((Math.min(width, 760) - ARA.l * 2 - 6) / 2);
    return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>{b.ogeler.map((o, i) => <Kart key={`${o.id ?? i}:${kokAd(o.e)}`} o={o} en={en} satir={b.ogeler.length > 2 ? 2 : 3} panel={!o.h} imza={JSON.stringify(o)} yer={`${b.no || 'l'}${o.id ?? i}`} ses={o.secenek && !o.h ? 'dugme' : null} eylemler={yollar(o, yap, sor)}
      bas={o.h ? () => yap(o.h) : o.secenek ? () => sor({ ad: o.soru || o.e, metin: o.deger, secenek: o.secenek }) : () => { basilanAl(); cal('hata'); soyle(/^Oynanmaz/.test(o.e) ? 'Bu şimdi oynanmaz' : 'Sıra sende değil', { kes: true }); }} />)}</View>;
  }
  if (!b.ogeler.length) return <Yazi renk={r.soluk}>{b.bos}</Yazi>;
  if (b.sik) return <View style={{ gap: 10 }}>{b.ogeler.map((o, i) => (<Dokun key={`${i}:${o.e}`} yer={`s${i}`} accessible accessibilityRole={o.h ? 'button' : undefined} {...etk([o.dolu && 'Yanıtın', o.e].filter(Boolean).join(', '))} onPress={() => { if (o.h) yap(o.h); }} style={({ pressed }) => ({ minHeight: 52, justifyContent: 'center', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 4, borderBottomColor: o.h ? r.fildisiKoyu : 'transparent', backgroundColor: o.h ? r.fildisi : o.dolu ? r.cini : r.ortu, transform: [{ translateY: pressed && o.h ? 3 : 0 }] })}><Yazi {...GIZLI} agirlik="kalin" renk={o.h || o.dolu ? r.murekkep : r.fildisi}>{o.e}</Yazi></Dokun>))}</View>;
  if (b.izgara) return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {b.ogeler.map((o, i) => {
        const ic = <View {...GIZLI} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>{o.renk !== undefined ? <View style={{ width: 10, height: 26, borderRadius: 3, backgroundColor: PIYON[o.renk], borderWidth: 1, borderColor: r.fildisi }} /> : null}<View style={{ flex: 1 }}><Yazi boy="kucuk" agirlik="kalin" renk={o.h ? r.murekkep : r.fildisi}>{o.e}</Yazi><Yazi boy="kucuk" renk={o.h ? r.murekkep : r.soluk} stil={{ fontSize: 13, lineHeight: 17 }}>{o.deger}</Yazi></View></View>;
        const st = { width: '48.8%', flexGrow: 1, minHeight: 48, justifyContent: 'center', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: o.h ? r.fildisi : o.dolu ? r.zemin : r.ortu, borderBottomWidth: o.h ? 4 : 1, borderBottomColor: o.h ? r.fildisiKoyu : r.kenar };
        return <Dokun key={`${i}:${o.e}, ${o.deger}`} yer={`l${i}`} accessible accessibilityRole={o.h ? 'button' : undefined} {...etk(`${o.e}, ${o.deger}`)} onPress={() => { if (o.h) yap(o.h); }} style={st}>{ic}</Dokun>;
      })}
    </View>
  );
  return b.ogeler.map((o, i) => {
    const isaret = o.renk !== undefined || o.grup !== undefined ? <View style={{ width: 14, height: 34, borderRadius: 3, backgroundColor: o.renk !== undefined ? PIYON[o.renk] : (EMLAK[b.tema] ? EMLAK[b.tema].rota : ROTA_RENK)[o.grup], borderWidth: 1, borderColor: r.fildisi }} /> : null;
    return <OdakSatir panel={!o.h} key={b.el ? `${o.id ?? i}:${kokAd(o.e)}` : `${o.id ?? i}:${o.e}, ${o.deger}`} imza={JSON.stringify([o, i === b.ogeler.length - 1, b.tema])} e={o.e} deger={o.deger} yan={!!o.deger && o.deger.length < 22 && String(o.e).length + o.deger.length < 32} simge={isaret} yer={`${b.no || 'l'}${o.id ?? i}`} son={i === b.ogeler.length - 1} pasif={false} bas={o.h ? () => yap(o.h) : o.secenek ? () => sor({ ad: o.soru || o.e, secenek: o.secenek }) : b.el ? () => { basilanAl(); cal('hata'); soyle(/^Oynanmaz/.test(o.e) ? 'Bu şimdi oynanmaz' : 'Sıra sende değil', { kes: true }); } : undefined} ses={o.secenek && !o.h ? 'dugme' : null} eylemler={yollar(o, yap, sor)} />;
  });
}

// Kaynak seç, sonra hedef seç (satranç, dama, tavla)
function useIkiAdim(b, yap, sor, adlar) {
  const [kaynak, setKaynak] = useState(null);
  const g = b.gidis || [];
  const imza = JSON.stringify(g.map((x) => [x.a, x.b]));
  useEffect(() => setKaynak(null), [imza]);
  const hedef = kaynak === null ? [] : g.filter((x) => x.a === kaynak);
  const secK = (a) => {
    if (kaynak === a) { cal('birakildi'); setKaynak(null); soyle('Seçim kaldırıldı', { kes: true }); return; }
    cal('secildi');
    setKaynak(a);
    rotorOku(`Seçildi. Gider: ${g.filter((x) => x.a === a).map((x) => x.e).join('; ')}`);
  };
  // Taşın gidebileceği yerler rotorda: taşı seçmeden, tek adımda oynanır
  const rot = (a) => g.filter((x) => x.a === a).map((x) => ({ e: x.e, bas: () => git(x) }));
  const git = (x) => { setKaynak(null); sonBas = { yer: `k${x.b}`, panel: !x.h }; if (x.h) yap(x.h); else sor({ ad: x.soru, secenek: x.secenek }); };
  const kaynaklar = [...new Set(g.map((x) => x.a))];
  // Tahta hep ekrandadır, hamle tahtadan yapılır; liste yalnız taş seçilince ya da kırık pul varken altında çıkar
  const panel = g.length && (kaynak !== null || kaynaklar.includes(25)) ? (
    <View style={{ marginVertical: ARA.s }}>
      <Yazi agirlik="kalin" baslik stil={{ marginBottom: ARA.s }}>{kaynak === null ? 'Oynayabileceklerin' : `${adlar(kaynak)} nereye?`}</Yazi>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ARA.s }}>
        {kaynak === null ? kaynaklar.map((a, i) => <Tas key={i} e={adlar(a)} ses={null} eylemler={rot(a)} bas={() => secK(a)} />) : <>
          {hedef.map((x, i) => <Tas key={i} tur="acik" e={x.e} ses={null} bas={() => git(x)} />)}
          <Tas key="v" e="Vazgeç" ses={null} bas={() => { cal('birakildi'); setKaynak(null); }} />
        </>}
      </View>
    </View>
  ) : null;
  return { kaynak, hedef, secK, git, rot, panel, kaynaklar };
}

const kare = (id) => 'abcdefgh'[id & 7] + (8 - (id >> 3));
function Tahta({ b, yap, sor }) {
  const { r } = useTema();
  const { width, height } = useEkran();
  const deniz = b.stil === 'deniz';
  // Tahta kaydırmadan tümüyle görünsün: enine ve boyuna sığan ölçü
  const en = Math.floor(Math.min((Math.min(width, 520) - ARA.l * 2 - 8) / b.sutun, Math.max(200, height - (deniz ? 430 : 340)) / b.satir));
  const kisa = (id) => (b.hucreler.find((h) => h.id === id) || {}).kisa || '';
  const iki = useIkiAdim(b, yap, sor, kisa);
  const satirlar = [];
  for (let y = 0; y < b.satir; y++) satirlar.push(b.hucreler.slice(y * b.sutun, (y + 1) * b.sutun));
  return (
    <>
      <View style={{ alignSelf: 'center', borderWidth: 4, borderColor: r.fildisi, borderRadius: 4 }}>
        {satirlar.map((s, y) => (
          <View key={y} style={{ flexDirection: 'row' }}>
            {s.map((h) => {
              const hd = iki.hedef.find((x) => x.b === h.id), secili = iki.kaynak === h.id, kay = iki.kaynaklar.includes(h.id);
              const son = b.son && (b.son.a === h.id || b.son.b === h.id);
              const zemin = deniz ? (h.p === 'gemi' ? r.deniz : h.p === 'yara' ? r.safran : h.p === 'batik' ? r.narKoyu : r.deniz) : secili ? r.cini : son ? r.safran : b.stil === 'reversi' ? '#1E8A55' : h.koyu && b.stil !== 'dama' ? r.kareKoyu : r.kareAcik;
              // Kenar kareleri koordinatı da yazar: satrançta sol sütun ve alt sıra, denizde sol sütun ve üst sıra
              const x = s.indexOf(h), i0 = deniz ? (x === 0 ? 'ABCDEFGHIJ'[y] + (y ? '' : '1') : y === 0 ? String(x + 1) : '') : x === 0 && y === b.satir - 1 ? kare(h.id) : x === 0 ? kare(h.id)[1] : y === b.satir - 1 ? kare(h.id)[0] : '';
              const bas = h.h ? () => yap(h.h) : hd ? () => iki.git(hd) : kay ? () => iki.secK(h.id) : undefined;
              if (h.yok) return <View key={h.id} {...GIZLI} style={{ width: en, height: en, backgroundColor: zemin }}>{i0 ? <Yazi allowFontScaling={false} agirlik="kalin" renk="#26101F" stil={{ position: 'absolute', left: 2, top: 0, fontSize: 9, lineHeight: 12 }}>{i0}</Yazi> : null}</View>;
              return (
                <Dokun key={`${h.id}:${h.e}`} yer={`k${h.id}`} accessible {...etk([secili && 'Seçili', hd && 'Gidilebilir', h.e].filter(Boolean).join(', '))} accessibilityRole={bas ? 'button' : undefined} onPress={bas} disabled={!bas} {...(kay ? rotor(iki.rot(h.id)) : null)}
                  style={{ width: en, height: en, backgroundColor: zemin, borderWidth: deniz || b.stil !== 'satranc' ? 0.5 : 0, borderColor: deniz ? r.denizCizgi : r.kareKoyu, alignItems: 'center', justifyContent: 'center' }}>
                  <View {...GIZLI} style={{ width: en, height: en, alignItems: 'center', justifyContent: 'center' }}>
                    {deniz ? h.p === 'gemi' ? <Govde h={h} l={b.hucreler} en={en} /> : <DenizIsaret p={h.p} en={en} /> : h.p ? (b.stil !== 'satranc' ? <DamaTas v={h.p} boy={en * 0.94} /> : <SatrancTas v={h.p} boy={en * 0.94} />) : null}
                    {i0 ? <Yazi allowFontScaling={false} agirlik="kalin" renk={deniz && h.p !== 'gemi' && h.p !== 'yara' ? '#fff' : '#26101F'} stil={{ position: 'absolute', left: 2, top: 0, fontSize: 9, lineHeight: 12, ...(h.p === 'gemi' ? { color: '#fff', textShadowColor: '#000', textShadowRadius: 3 } : null) }}>{i0}</Yazi> : null}
                    {hd || (b.stil === 'reversi' && h.h) ? <View style={{ position: 'absolute', width: en * 0.34, height: en * 0.34, borderRadius: en, backgroundColor: r.ciniKoyu, borderWidth: 2, borderColor: '#fff' }} /> : null}
                  </View>
                </Dokun>
              );
            })}
          </View>
        ))}
      </View>
      {iki.panel}
    </>
  );
}
// Geminin gövdesi: komşu kareyle birleşir, uçları yuvarlaktır
function Govde({ h, l, en }) {
  const { r } = useTema();
  const ad = (i) => (l[i] ? l[i].e.split(', ')[1].split(' ')[0] : ''), ben = ad(h.id), x = h.id % 10;
  const sol = x > 0 && ad(h.id - 1) === ben, sag = x < 9 && ad(h.id + 1) === ben, ust = ad(h.id - 10) === ben, alt = ad(h.id + 10) === ben, y = en / 2, b = 4;
  return <View style={{ position: 'absolute', left: sol ? 0 : b, right: sag ? 0 : b, top: ust ? 0 : b, bottom: alt ? 0 : b, backgroundColor: r.fildisi, borderTopLeftRadius: sol || ust ? 0 : y, borderBottomLeftRadius: sol || alt ? 0 : y, borderTopRightRadius: sag || ust ? 0 : y, borderBottomRightRadius: sag || alt ? 0 : y, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: en * 0.3, height: en * 0.3, borderRadius: en, backgroundColor: r.murekkep }} /></View>;
}
function DenizIsaret({ p, en }) {
  const { r } = useTema();
  const m = r.murekkep;
  return <Svg width={en * 0.7} height={en * 0.7} viewBox="0 0 24 24">{p === 'iska' ? <Circle cx="12" cy="12" r="4.500" fill="#fff" /> : p === 'yara' ? <Path d="M4 4 20 20M20 4 4 20" stroke={m} strokeWidth="5" /> : p === 'batik' ? <Path d="M4 4 20 20M20 4 4 20" stroke="#fff" strokeWidth="5" /> : null}</Svg>;
}
function Tavla({ b, yap, sor, don }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const ad = (n) => (n === 25 ? 'Kırık pul' : `${n}. hane`);
  const iki = useIkiAdim(b, yap, sor, ad);
  const en = Math.floor((Math.min(width, 560) - ARA.l * 2 - 26) / 12);
  const uz = en * 4.6;
  const nok = (n) => b.noktalar.find((x) => x.n === n);
  const satir = (l, ust) => (
    <View style={{ flexDirection: 'row' }}>
      {l.map((n, i) => {
        const x = nok(n), hd = iki.hedef.find((q) => q.b === n), sec = iki.kaynak === n, kay = iki.kaynaklar.includes(n);
        const bas = hd ? () => iki.git(hd) : kay ? () => iki.secK(n) : undefined;
        const gos = Math.min(5, x.adet);
        return (
          <Dokun key={`${n}:${x.e}`} yer={`k${n}`} accessible accessibilityRole={bas ? 'button' : undefined} {...etk([sec && 'Seçili', hd && 'Gidilebilir', x.e].filter(Boolean).join(', '))} onPress={bas} disabled={!bas} {...(kay ? rotor(iki.rot(n)) : null)} style={{ width: en, height: uz, marginLeft: i === 6 ? 14 : 0, backgroundColor: sec ? r.ciniKoyu : 'transparent' }}>
            <Svg {...GIZLI} width={en} height={uz} viewBox={`0 0 ${en} ${uz}`}>
              <Path d={ust ? `M1 0H${en - 1}L${en / 2} ${uz * 0.94}Z` : `M1 ${uz}H${en - 1}L${en / 2} ${uz * 0.06}Z`} fill={hd ? r.cini : n % 2 ? r.kareKoyu : r.kareAcik} />
              {Array.from({ length: gos }, (_, q) => { const cy = ust ? en * 0.46 + q * en * 0.84 : uz - en * 0.46 - q * en * 0.84, bz = x.kim === 0; return <G key={q}><Circle cx={en / 2} cy={cy} r={en * 0.43} fill={bz ? '#FFFFFF' : r.siyah} stroke={bz ? r.siyah : '#FFFFFF'} strokeWidth="2" /><Circle cx={en / 2} cy={cy} r={en * 0.24} fill="none" stroke={bz ? '#C9B79A' : '#8F7C8A'} strokeWidth="2" />{x.esir && q === 0 ? <Circle cx={en / 2} cy={cy} r={en * 0.17} fill={bz ? r.siyah : '#FFFFFF'} stroke={r.nar} strokeWidth="2" /> : null}</G>; })}
              {x.adet > 5 ? <SayiYaz x={en / 2} y={(ust ? en * 0.46 : uz - en * 0.46) + en * 0.18} t={x.adet} f={x.kim === 0 ? '#000' : '#fff'} b={en * 0.5} /> : null}
            </Svg>
          </Dokun>
        );
      })}
    </View>
  );
  const ust = Array.from({ length: 12 }, (_, i) => 13 + i), alt = Array.from({ length: 12 }, (_, i) => 12 - i);
  return (
    <>
      <View style={{ alignSelf: 'center', backgroundColor: r.ortuKoyu, borderWidth: 5, borderColor: '#8B5A2B', borderRadius: 6 }}>
        {satir(ust, true)}
        <View {...GIZLI} style={{ height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#8B5A2B' }}>
          {Array.from({ length: b.kirik[1] }, (_, i) => <Pul key={'r' + i} kim={1} en={en} />)}
          {b.zar.map((d, i) => <Zar key={i} d={d} en={40} don={b.zar.length % 2 ? undefined : don} />)}
          {Array.from({ length: b.kirik[0] }, (_, i) => <Pul key={'b' + i} kim={0} en={en} />)}
        </View>
        {satir(alt, false)}
      </View>
      {b.cik[0] || b.cik[1] ? <Yazi boy="kucuk" renk={r.soluk} stil={{ marginTop: 6 }}>{`Toplanan: sen ${b.cik[0]}, rakip ${b.cik[1]}`}</Yazi> : null}
      {iki.panel}
    </>
  );
}
const Pul = ({ kim, en }) => <View style={{ width: en, height: en, borderRadius: en, borderWidth: 2, backgroundColor: kim ? '#26101F' : '#fff', borderColor: kim ? '#fff' : '#26101F' }} />;
const SayiYaz = ({ x, y, t, f, b }) => <SvgText x={x} y={y} fontSize={b} fontWeight="800" textAnchor="middle" fill={f}>{t}</SvgText>;

function Dort({ b, yap }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const en = Math.floor((Math.min(width, 460) - ARA.l * 2 - 8) / 7);
  return (
    <View style={{ alignSelf: 'center' }}>
    <View {...GIZLI} style={{ flexDirection: 'row', paddingHorizontal: 4 }}>{b.sutunlar.map((_, c) => <Yazi key={c} boy="kucuk" renk={r.soluk} stil={{ width: en, textAlign: 'center' }}>{c + 1}</Yazi>)}</View>
    <View style={{ flexDirection: 'row', backgroundColor: '#2B62C9', borderRadius: 8, padding: 4 }}>
      {b.sutunlar.map((s, c) => (
        <Dokun key={`${c}:${s.e}`} yer={`d${c}`} accessible accessibilityRole={s.h ? 'button' : undefined} {...etk(s.e)} disabled={!s.h} onPress={() => yap(s.h)} {...rotor((s.yan || []).map((x) => ({ e: x.e, bas: () => yap(x.h) })))} style={({ pressed }) => ({ backgroundColor: pressed ? '#5C8CE6' : 'transparent', borderRadius: 6 })}>
          <Svg {...GIZLI} width={en} height={en * 6}>
            {Array.from({ length: 6 }, (_, y) => { const i = y * 7 + c, v = b.t[i]; const k = b.kazanan && b.kazanan.includes(i); return <G key={y}><Circle cx={en / 2} cy={en * (y + 0.5)} r={en * 0.41} fill={v > 0 ? r.safran : v < 0 ? '#C2263C' : r.zemin} stroke={k ? '#fff' : 'none'} strokeWidth="4" />{v < 0 ? <Circle cx={en / 2} cy={en * (y + 0.5)} r={en * 0.17} fill="#fff" /> : null}</G>; })}
          </Svg>
        </Dokun>
      ))}
    </View>
    </View>
  );
}

function Zincir({ b }) {
  const { r } = useTema();
  const kay = useRef(null);
  if (!b.taslar.length) return <View style={{ backgroundColor: r.ortu, padding: 20, borderRadius: 4 }}><Yazi renk={r.soluk} stil={{ textAlign: 'center' }}>{b.bos}</Yazi></View>;
  return (
    <View accessible {...etk(`Baştan sona: ${b.e}`)} style={{ backgroundColor: r.ortu, paddingVertical: 14, borderRadius: 4 }}>
      <ScrollView {...GIZLI} ref={kay} horizontal onContentSizeChange={() => kay.current && kay.current.scrollToEnd({ animated: false })} contentContainerStyle={{ alignItems: 'center', gap: 3, paddingHorizontal: 12 }}>
        {b.taslar.map(([x, y], i) => <Domino key={i} a={x} b={y} yatay={x !== y} en={30} />)}
      </ScrollView>
    </View>
  );
}

// Üst üste sıralar: Altıncı Alır sıraları, trenler, şehirler
function Siralar({ b, yap }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const alan = Math.min(width, 760) - ARA.l * 2 - 16 - 78 - 44;
  return (
    <View style={{ backgroundColor: r.ortu, borderRadius: 4, paddingHorizontal: 8 }}>
      {b.satirlar.map((s, i) => {
        const n = s.ogeler.length, yatay = n && s.ogeler[0].yatay;
        const en = yatay ? Math.min(34, alan / 3 / 1.4 - 4) : Math.min(44, alan / Math.max(5, n) - 3);
        const ic = (
          <View {...GIZLI} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 48, paddingVertical: 4 }}>
            <Yazi boy="kucuk" agirlik="agir" numberOfLines={1} stil={{ width: 74 }}>{s.ad}</Yazi>
            <View style={{ flex: 1, flexDirection: 'row', gap: 3, alignItems: 'center' }}>{n ? s.ogeler.map((g, j) => <Gorsel key={j} g={g} en={yatay ? en / 0.7 * 0.94 : en} />) : <Yazi boy="kucuk" renk={r.soluk}>{s.bos}</Yazi>}</View>
            {s.isaret ? <View style={{ width: 10, height: 10, borderRadius: 10, backgroundColor: r.cini, marginRight: 6 }} /> : null}
            <Yazi agirlik="agir" renk={s.uyari ? r.safran : r.fildisi} stil={{ minWidth: 30, textAlign: 'right' }}>{s.sag}</Yazi>
          </View>
        );
        const st = { borderBottomWidth: i < b.satirlar.length - 1 ? 1 : 0, borderBottomColor: r.kenar };
        return s.h ? <Dokun key={`${i}:${s.e}`} yer={`t${i}`} accessible accessibilityRole="button" {...etk(`Al, ${s.e}`)} onPress={() => yap(s.h)} style={({ pressed }) => [st, { backgroundColor: pressed ? r.kenar : 'transparent', borderLeftWidth: 5, borderLeftColor: r.cini, paddingLeft: 6 }]}>{ic}</Dokun> : <View key={`${i}:${s.e}`} accessible {...etk(s.e)} style={st}>{ic}</View>;
      })}
    </View>
  );
}

// Mangala: üstte rakibin kuyuları (sağdan sola), altta seninkiler; yanlarda hazineler
function Mangala({ b, yap }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const en = Math.floor((Math.min(width, 620) - ARA.l * 2 - 24) / 8);
  const taslar = (n) => <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: en * 0.7, gap: 1 }}>{Array.from({ length: Math.min(n, 9) }, (_, i) => <View key={i} style={{ width: en * 0.18, height: en * 0.18, borderRadius: en, backgroundColor: '#FFC145' }} />)}</View>;
  const kuyu = (x, no, benim) => {
    const ic = <View {...GIZLI} style={{ alignItems: 'center', justifyContent: 'space-between', width: en - 4, height: en * 2.7, borderRadius: en / 2, paddingVertical: 10, backgroundColor: '#5A3516', borderWidth: 3, borderColor: x.son ? r.cini : x.h ? r.safran : '#5A3516' }}>{taslar(x.n)}<Yazi allowFontScaling={false} agirlik="agir" renk="#fff" stil={{ fontSize: en * 0.4, lineHeight: en * 0.46 }}>{x.n}</Yazi></View>;
    return <Dokun key={`${no}:${x.e}`} yer={benim ? `m${no}` : undefined} accessible accessibilityRole={x.h ? 'button' : undefined} {...etk(benim ? x.e : `Rakibin ${x.e.replace("kuyu,", "kuyusu,")}`)} onPress={() => { if (x.h) yap(x.h); }}>{ic}</Dokun>;
  };
  const okuyucu = useOkuyucu();
  // Hazineler durum satırında okunur; rakibin kuyuları tek cümledir
  const hazine = (n) => <View {...GIZLI} style={{ width: en - 2, alignSelf: 'stretch', borderRadius: en / 2, backgroundColor: '#5A3516', alignItems: 'center', justifyContent: 'center' }}><Yazi {...GIZLI} allowFontScaling={false} agirlik="agir" renk="#FFC145" stil={{ fontSize: en * 0.55 }}>{n}</Yazi></View>;
  return (
    <View style={{ alignSelf: 'center', flexDirection: 'row', gap: 4, padding: 8, borderRadius: 18, backgroundColor: '#8B5A2B' }}>
      {hazine(b.hz[1])}
      <View style={{ gap: 10 }}>
        <View key={b.rakip.map((x) => x.n).join()} {...(okuyucu ? { accessible: true, ...etk(`Rakibin kuyuları, birden altıya: ${b.rakip.map((x) => x.n).join(', ')}`) } : null)}><View {...(okuyucu ? GIZLI : null)} style={{ flexDirection: 'row', gap: 2 }}>{[...b.rakip].reverse().map((x, i) => kuyu(x, i))}</View></View>
        <View style={{ flexDirection: 'row', gap: 2 }}>{b.benim.map((x, i) => kuyu(x, i, true))}</View>
      </View>
      {hazine(b.hz[0])}
    </View>
  );
}

function Perler({ b }) {
  const { r } = useTema();
  return <View style={{ backgroundColor: r.ortu, padding: 10, borderRadius: 4, flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>{b.perler.map((p, i) => <View key={i} accessible {...etk(p.e)}><View {...GIZLI} style={{ flexDirection: 'row', gap: 2 }}>{p.taslar.map((g, j) => (g.t === 'okey' ? <OkeyTas key={j} g={g} en={27} /> : <Gorsel key={j} g={g} en={30} />))}</View></View>)}</View>;
}

function TombalaKart({ b }) {
  const { r } = useTema();
  return <View style={{ backgroundColor: r.fildisi, borderRadius: 8, padding: 5 }}>{b.satirlar.map((s, i) => <View key={`${i}:${s.e}`} accessible {...etk(s.e)} style={{ flexDirection: 'row' }}>{s.s.map((x, j) => <View {...GIZLI} key={j} style={{ flex: 1, height: b.kac > 2 ? 28 : b.kac > 1 ? 36 : 44, margin: 1.5, borderRadius: 5, alignItems: 'center', justifyContent: 'center', backgroundColor: !x.s ? r.kareAcik : x.acik ? r.murekkep : '#fff' }}>{x.s ? <Yazi allowFontScaling={false} agirlik="agir" renk={x.acik ? r.safran : r.murekkep} stil={{ fontSize: 17, textDecorationLine: x.acik ? 'line-through' : 'none' }}>{x.s}</Yazi> : null}</View>)}</View>)}</View>;
}

function Yol({ b }) {
  const { r } = useTema(), sik = b.seritler.length > 2; // kalabalıkta ad şeridin yanında durur, mil üstteki oyuncularda yazar
  return (
    <View {...GIZLI} style={{ backgroundColor: r.ortu, padding: 12, borderRadius: 4, gap: sik ? 8 : 10 }}>
      {b.seritler.map((s, i) => (
        <View key={i} style={sik ? { flexDirection: 'row', alignItems: 'center' } : null}>
          <View style={sik ? { width: 76 } : { flexDirection: 'row', justifyContent: 'space-between' }}><Yazi boy="kucuk" agirlik="kalin" numberOfLines={1}>{s.ben ? 'Sen' : s.ad}</Yazi>{sik ? null : <Yazi boy="kucuk">{s.km} mil</Yazi>}</View>
          <View style={{ height: 26, ...(sik ? { flex: 1 } : {}), backgroundColor: r.ortuKoyu, borderRadius: 3, justifyContent: 'center', borderRightWidth: 6, borderRightColor: r.fildisi }}>
            <View style={{ position: 'absolute', left: 6, right: 6, borderTopWidth: 2, borderStyle: 'dashed', borderColor: r.kenar }} />
            <View style={{ width: `${(s.km / b.son) * 88 + 11}%`, alignItems: 'flex-end' }}>
              <Svg width="34" height="20" viewBox="0 0 34 20"><Path d="M1 14V9l6-1 5-6h11l5 6 5 1v5Z" fill={s.ben ? r.safran : r.fildisi} /><Circle cx="9" cy="15" r="4.500" fill="#000" stroke={r.fildisi} strokeWidth="1.500" /><Circle cx="25" cy="15" r="4.500" fill="#000" stroke={r.fildisi} strokeWidth="1.500" />{s.dur ? <Rect x="14" y="3" width="6" height="6" fill="#C2263C" /> : null}</Svg>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

// Kızma Birader yolu: 11x11 haç, 40 kare
const KYOL = (() => { const l = []; const git = (x, y, dx, dy, n) => { for (let i = 0; i < n; i++) l.push([x + dx * i, y + dy * i]); }; git(0, 4, 1, 0, 5); git(4, 3, 0, -1, 4); git(5, 0, 1, 0, 1); git(6, 0, 0, 1, 5); git(7, 4, 1, 0, 4); git(10, 5, 0, 1, 1); git(10, 6, -1, 0, 5); git(6, 7, 0, 1, 4); git(5, 10, -1, 0, 1); git(4, 10, 0, -1, 5); git(3, 6, -1, 0, 4); git(0, 5, 0, 1, 1); return l; })();
const KHEDEF = [[1, 5, 1, 0], [5, 1, 0, 1], [9, 5, -1, 0], [5, 9, 0, -1]];
const KEV = [[1, 1], [8, 1], [8, 8], [1, 8]];
function Kizma({ b, don }) {
  const { r } = useTema();
  const { width, height } = useEkran();
  const boy = Math.min(width - ARA.l * 2, 420, Math.max(210, height - 426));
  const piyon = (x, y, f, k) => <G key={k}><Path d={`M${x - 0.3} ${y + 0.38}h.6l-.18-.5h-.24Z`} fill={f} stroke="#000" strokeWidth=".06" /><Circle cx={x} cy={y - 0.14} r=".25" fill={f} stroke="#000" strokeWidth=".06" /></G>;
  return (
    <View {...GIZLI} style={{ alignItems: 'center' }}>
      <Svg width={boy} height={boy} viewBox="-0.200 -0.200 11.400 11.400">
        <Rect x="-0.200" y="-0.200" width="11.400" height="11.400" rx=".5" fill={r.ortu} />
        {KEV.map(([x, y], c) => <Rect key={c} x={x - 0.6} y={y - 0.6} width="3.200" height="3.200" rx=".6" fill={PIYON[c]} opacity=".85" />)}
        {KYOL.map(([x, y], i) => <Circle key={i} cx={x + 0.5} cy={y + 0.5} r=".42" fill={i % 10 === 0 ? PIYON[i / 10] : r.fildisi} stroke={r.fildisi} strokeWidth=".08" />)}
        {KHEDEF.map(([x, y, dx, dy], c) => [0, 1, 2, 3].map((i) => <Circle key={`${c}${i}`} cx={x + dx * i + 0.5} cy={y + dy * i + 0.5} r=".4" fill={r.zemin} stroke={PIYON[c]} strokeWidth=".14" />))}
        {b.piyonlar.map((p) => p.yerler.map((q, i) => { let x, y; if (q.ev) { x = KEV[p.renk][0] + (i % 2) * 1.3; y = KEV[p.renk][1] + Math.floor(i / 2) * 1.3; } else if (q.hedef !== undefined) { const h = KHEDEF[p.renk]; x = h[0] + h[2] * q.hedef; y = h[1] + h[3] * q.hedef; } else [x, y] = KYOL[q.yol]; const f = q.ev ? '#fff' : PIYON[p.renk]; return piyon(x + 0.5, y + 0.5, f, `${p.renk}${i}`); }))}
      </Svg>
      {b.zar ? <View style={{ position: 'absolute', top: boy / 2 - 21 }}><Zar d={b.zar} en={42} don={don} /></View> : null}
    </View>
  );
}

// Emlak Turu'nun tahtaları: her birinin yolu kendi biçiminde kıvrılır, durakları yol boyunca eşit aralıklıdır
const hat = (us, d1, k1, d2, k2) => {
  const f = (t) => { const a = t * Math.PI * 2 + Math.PI * 0.75, c = Math.cos(a), s = Math.sin(a), u = (v) => Math.sign(v) * Math.abs(v) ** us, q = 1 - d1 * Math.cos(k1 * a + Math.PI) ** 2 - d2 * Math.sin(k2 * a); return [60 + 52 * u(c) * q, 50 + 43 * u(s) * q]; };
  const n = 1440, L = [0]; let o = f(0); for (let i = 1; i <= n; i++) { const p = f(i / n); L.push(L[i - 1] + Math.hypot(p[0] - o[0], p[1] - o[1])); o = p; }
  let j = 0; const d = Array.from({ length: 36 }, (_, i) => { while (L[j] < (L[n] * i) / 36) j++; return f(j / n); });
  return { d, yol: `M${Array.from({ length: 180 }, (_, i) => f(i / 180).map((x) => x.toFixed(1)).join(' ')).join('L')}Z` };
};
// rota: yedi rotanın rengi; ray: yolun kesik çizgisi; sus: ortadaki süs [çizim, renk, kalınlık (0 → dolu)]
const EMLAK = {
  anadolu: { ...hat(0.62, 0.07, 4, 0.05, 6), rota: ['#3FA35B', '#2E8FD0', '#A56B3F', '#E0562F', '#B79A2E', '#12A5A0', '#8B62D6'], ray: '.7 1.500', tuzak: '#9CC4DC', sus: [] },
  italya: { ...hat(0.8, 0.04, 3, 0.06, 4), rota: ['#E8B93C', '#C9774A', '#3E9AD0', '#8FA84B', '#4F9465', '#9A6FC9', '#C8374A'], ray: '2 1.500', tuzak: '#8A7A6E', sus: [['M48 80v-10a5 5 0 0 1 10 0v10M58 80v-10a5 5 0 0 1 10 0v10M38 80v-10a5 5 0 0 1 10 0v10M36 80h34M36 62h34', '#D8B48A', 1.6]] },
  ingiltere: { ...hat(0.6, 0.05, 2, 0.04, 5), rota: ['#6FB3D9', '#3F8F7F', '#A8894F', '#5E9E4C', '#8C7BC0', '#7F8894', '#C23B4B'], ray: '1.200 1.200', tuzak: '#9AA5AD', sus: [['M85 80V54l4-8 4 8v26ZM40 34q4-3 8 0t8 0M34 40q4-3 8 0t8 0', '#8FA0B3', 1.4], ['M89 57a2.600 2.600 0 1 0 .1 0M89 58v2h1.600', '#F3E3C0', 0.9]] },
  almanya: { ...hat(0.7, 0.08, 4, 0.03, 3), rota: ['#5BA7C9', '#C98A3C', '#3C8250', '#D0567A', '#7C74C4', '#A8763E', '#D9A520'], ray: '3 1.400', tuzak: '#E07B2E', sus: [['M36 82l5-9h-3l5-8h-3l5-8 5 8h-3l5 8h-3l5 9ZM74 82l4-8h-2.500l4-7h-2l4-7 4 7h-2l4 7h-2.500l4 8Z', '#3C6E4A', 0]] },
  japonya: { ...hat(0.95, 0.03, 2, 0.035, 3), rota: ['#7FC4DA', '#5E9E7A', '#E0862E', '#4A7BC0', '#8C8F5A', '#B07BC0', '#D8435A'], ray: '.1 2.600', tuzak: '#7E8C99', sus: [['M42 82V66M62 82V66M38 66h28M41 71h22', '#D8435A', 2], ['M78 30a2 2 0 1 0 .1 0M84 34a1.500 1.500 0 1 0 .1 0M74 35a1.300 1.300 0 1 0 .1 0', '#F2A7BD', 1.6]] },
  misir: { ...hat(0.72, 0.05, 2, 0.045, 5), rota: ['#D9A04A', '#6FA65A', '#3FA0A0', '#4A8AD0', '#D0567A', '#A56BB8', '#C24A2E'], ray: '2.500 2', tuzak: '#D9B679', sus: [['M34 80 50 58 66 80Z', '#A97B3F', 0], ['M58 80 70 64 82 80Z', '#8A6231', 0]] },
  amerika: { ...hat(0.62, 0.06, 3, 0.05, 5), rota: ['#D9812E', '#C9B24A', '#4F9465', '#4A8AD0', '#5FA8A0', '#E0604C', '#8B62D6'], ray: '4 2', tuzak: '#7C7F8A', sus: [['M42 82V60M42 74h-6v-7M42 71h6v-7', '#5E9E5A', 3], ['M66 82V66h5v16M71 82V58h6v24M77 82V69h6v13', '#6E7FA8', 1.4]] },
};
const ROTA_RENK = EMLAK.anadolu.rota;
function Emlak({ b, don, alan }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const en = Math.min(width - ARA.l * 2, 380, alan ? Math.max(200, (alan - 24) * 1.2) : 380), OY = [r.safran, '#5FE0CF', '#FF9285', '#CBB0FF', '#B4E27C', '#FFFFFF'], E = EMLAK[b.tema] || EMLAK.anadolu;
  const ZEM = { ulasim: '#54606E', isletme: '#54606E', kart: '#7A3A74', gise: '#7A2E2E', bas: r.ciniKoyu, firtina: E.tuzak, gecit: E.tuzak, cay: '#7A3F1D', bos: r.kenar, ozel: r.safran };
  return (
    <View {...GIZLI} style={{ alignItems: 'center' }}>
      <Svg width={en} height={en / 1.2} viewBox="0 0 120 100">
        {E.sus.map(([d, c, k], i) => <Path key={`s${i}`} d={d} fill={k ? 'none' : c} stroke={k ? c : 'none'} strokeWidth={k || 0} strokeLinecap="round" opacity=".75" />)}
        <Path d={E.yol} fill="none" stroke={r.kenar} strokeWidth="3.400" /><Path d={E.yol} fill="none" stroke={r.fildisi} strokeWidth="2.200" strokeDasharray={E.ray} strokeLinecap={b.tema === 'japonya' ? 'round' : 'butt'} opacity=".7" />
        {b.kareler.map((k, i) => { const [x, y] = E.d[i]; return <G key={i} opacity={k.ip ? 0.5 : 1}><Circle cx={x} cy={y} r="3.700" fill={k.tur === 'sehir' ? E.rota[k.g] : ZEM[k.tur]} stroke={k.s >= 0 ? OY[k.s] : r.zemin} strokeWidth={k.s >= 0 ? 1.3 : 0.6} />{Array.from({ length: k.ev || 0 }, (_, e) => <Path key={e} d={`M${x - 2.4 + (e % 2) * 2.6} ${y - 0.2 + Math.floor(e / 2) * 2.5}v-1.300l1.100-1 1.100 1v1.300Z`} fill="#fff" />)}</G>; })}
        {b.yerler.map((i, k) => { if (i < 0) return null; const [x, y] = E.d[i], ic = [60 - x, 50 - y], u = Math.hypot(...ic), ayni = b.yerler.slice(0, k).filter((q) => q === i).length, m = 6.4 + ayni * 3.6; return <Circle key={k} cx={x + (ic[0] / u) * m} cy={y + (ic[1] / u) * m} r={k === b.ben ? 2.5 : 1.9} fill={OY[k]} stroke="#000" strokeWidth=".6" />; })}
      </Svg>
      <View style={{ position: 'absolute', top: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', gap: 8 }}>{b.zar.length ? <View style={{ flexDirection: 'row', gap: 10 }}>{b.zar.map((d, i) => <Zar key={i} d={d} en={42} don={don} />)}</View> : null}<Yazi agirlik="kalin" allowFontScaling={false}>{b.yazi}</Yazi></View>
    </View>
  );
}

// Son Viraj pisti: beş ortam boyunca kıvrılan yol. Yol beş düz şerit ve dört virajdır, konum milden hesaplanır
const PIST_RENK = ['#8C93A8', '#4E86C6', '#BFE6F2', '#4F8A4B', '#E0A94A'], PY = [10, 25, 40, 55, 70];
const pistYer = (t) => { const s = Math.min(4, Math.floor(t * 5)), u = t * 5 - s, x = 16 + u * 88; return [s % 2 ? 120 - x : x, PY[s]]; };
function Pist({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useWindowDimensions(), en = Math.min(width - ARA.l * 2, 420, Math.max(150, cizimBoy(alan, elSay, olcek) / 0.68)), OY = [r.safran, '#5FE0CF', '#FF9285', '#CBB0FF', '#B4E27C', '#FFFFFF'];
  const serit = (s) => (b.zorla >= 0 ? b.zorla : s), yol = 'M12 10H108a7.500 7.500 0 0 1 0 15H12a7.500 7.500 0 0 0 0 15H108a7.500 7.500 0 0 1 0 15H12a7.500 7.500 0 0 0 0 15H108';
  const SUS = [
    <Path d="M14 6V-1h5v7M22 6V1h6v5M34 6v-9h5v9M72 6V0h6v6M82 6v-4h7v4" fill="#6D748C" />, <Path d="M20 22h8M34 22h8M76 22h8M90 22h8" stroke="#DCE6F2" strokeWidth="1.500" />,
    <Path d="M18 44l6-8 6 8ZM30 44l5-6 5 6ZM78 44l7-9 7 9Z" fill="#EAF7FC" />, <Path d="M20 63l4-8 4 8ZM30 63l4-7 4 7ZM74 63l4-8 4 8ZM84 63l4-7 4 7ZM94 63l3-6 3 6Z" fill="#2F6B35" />, <Path d="M16 82q10-9 20 0ZM66 82q13-10 26 0Z" fill="#C98B35" />,
  ];
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={en * 0.68} viewBox="-1 -2 122 83">
        {PY.map((y, s) => <G key={s}><Rect x="0" y={y - 7.5} width="120" height="15" fill={PIST_RENK[serit(s)]} opacity=".34" /><G transform={`translate(0 ${y - 3.8}) scale(1 .62) translate(0 ${-(6 + serit(s) * 19)})`}>{SUS[serit(s)]}</G></G>)}
        <Path d={yol} fill="none" stroke={r.fildisi} strokeWidth="8.200" strokeLinecap="round" /><Path d={yol} fill="none" stroke="#23202B" strokeWidth="7" strokeLinecap="round" /><Path d={yol} fill="none" stroke={r.safran} strokeWidth=".7" strokeDasharray="3 3" />
        {[0, 1, 2, 3].map((i) => [0, 1].map((j) => <Rect key={`${i}${j}`} x={104 + j * 1.75} y={66.5 + i * 1.75} width="1.750" height="1.750" fill={(i + j) % 2 ? '#fff' : '#000'} />))}
        {b.hava === 'yagis' ? <Path d="M20 2l-2 5M44 18l-2 5M70 4l-2 5M96 20l-2 5M30 36l-2 5M60 50l-2 5M90 40l-2 5M16 62l-2 5M50 68l-2 5M104 60l-2 5" stroke="#BFE1FF" strokeWidth="1" strokeLinecap="round" /> : null}
        {b.araclar.map((a, i) => { const t = a.mil / b.hedef, [x, y] = pistYer(t), n = b.araclar.slice(0, i).filter((q) => Math.abs(q.mil - a.mil) < b.hedef * 0.035).length, sol = Math.min(4, Math.floor(t * 5)) % 2; return <G key={i} transform={`translate(${x} ${y - (n % 3) * 5.4 - 0.4}) scale(${sol ? -1 : 1} 1)`}><Path d="M-6 2.600V-.4l2.400-.6 2-2.600H3l2.400 2.600L7-.3v2.900Z" fill={OY[i]} stroke={i === b.ben ? '#fff' : '#000'} strokeWidth=".7" /><Circle cx="-3" cy="2.700" r="1.500" fill="#000" stroke="#fff" strokeWidth=".5" /><Circle cx="3.800" cy="2.700" r="1.500" fill="#000" stroke="#fff" strokeWidth=".5" />{a.durum === 'dur' ? <Rect x="-1.500" y="-6.600" width="3" height="2.400" fill="#E0304A" /> : a.durum === 'kalkan' ? <Path d="M-1.800-7h3.600v1.800L0-3.800l-1.800-1.400Z" fill="#5FE0CF" /> : null}</G>; })}
      </Svg>
    </View>
  );
}

// Olay Ufku haritası: dışta 24, içte 16 karelik iki halka. Bilgi listede ve rotorda okunur, çizim yalnız görenler içindir
const UZAY_SIMGE = { kapi: 'M0-2.700 2.700 0 0 2.700-2.700 0Z', kozmik: 'M0-2.800.7-.7 2.800 0 .7.7 0 2.800-.7.7-2.800 0-.7-.7Z', tamir: 'M-.8-2.400H.8V-.8H2.400V.8H.8V2.400H-.8V.8H-2.400V-.8H-.8Z', solucan: 'M0-2.400a2.400 2.400 0 1 0 2.400 2.400M0-1a1 1 0 1 0 1 1', cekirdek: 'M0-2.800 2.400-1.300V1.300L0 2.800-2.400 1.300V-1.300Z', dusman: 'M-2.200-2.200 2.200 2.200M2.200-2.200-2.200 2.200', kesif: 'M0-2.500a2.500 2.500 0 1 0 .1 0M1.800 1.800 3 3' };
function Uzay({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), en = Math.min(width - ARA.l * 2, 340, Math.max(125, cizimBoy(alan, elSay, olcek))), SAHIP = [null, r.safran, '#5FE0CF', '#FF9285'], kn = (kat, i, d = 0) => { const n = kat ? 16 : 24, a = (i / n) * Math.PI * 2 - Math.PI / 2, y = (kat ? 31 : 52) + d; return [60 + Math.cos(a) * y, 60 + Math.sin(a) * y]; };
  const kare = (q, kat, i) => { const [x, y] = kn(kat, i), [t, s, e, sv] = q, cizgi = t === 'solucan' || t === 'dusman' || t === 'kesif', rk = kat ? '#FFC145' : '#7FC8F0'; return (
    <G key={`${kat}${i}`} transform={`translate(${x} ${y})`}><Circle r="5" fill={SAHIP[s] || '#17213D'} stroke={e ? '#FF5A4D' : rk} strokeWidth={e ? 1.6 : 0.8} />{UZAY_SIMGE[t] ? <Path d={UZAY_SIMGE[t]} fill={cizgi ? 'none' : '#FFFFFF'} stroke={cizgi ? '#FFFFFF' : 'none'} strokeWidth="1" strokeLinecap="round" /> : s ? <Circle r={sv > 1 ? 2.6 : 1.5} fill="#17213D" /> : null}</G>); };
  const say = {};
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={en} viewBox="0 0 120 120">
        <Rect width="120" height="120" rx="6" fill="#0B1020" />{Array.from({ length: 46 }, (_, i) => <Circle key={i} cx={(i * 37.7) % 120} cy={(i * 71.3 + i * i) % 120} r={i % 5 ? 0.35 : 0.7} fill="#FFFFFF" opacity={0.35 + (i % 4) * 0.18} />)}
        <Circle cx="60" cy="60" r="52" fill="none" stroke="#38BDF8" strokeWidth=".7" opacity=".7" /><Circle cx="60" cy="60" r="31" fill="none" stroke="#F59E0B" strokeWidth=".7" opacity=".7" />
        {[0, 1, 2, 3].map((i) => { const [x, y] = kn(0, i * 6), [u, v] = kn(1, i * 4); return <Path key={i} d={`M${x} ${y}L${u} ${v}`} stroke="#DCC3D6" strokeWidth="1" strokeDasharray="1.500 1.500" />; })}
        <Circle cx="60" cy="60" r="13" fill="#F59E0B" opacity=".18" /><Circle cx="60" cy="60" r="8.500" fill="#FFC145" /><Circle cx="57.500" cy="57.500" r="3" fill="#FFF3DA" />
        {b.dis.map((q, i) => kare(q, 0, i))}{b.ic.map((q, i) => kare(q, 1, i))}
        {b.kd >= 0 ? (() => { const [x, y] = kn(1, b.kd); return <G transform={`translate(${x} ${y})`}><Circle r="7" fill="#000" stroke="#C084FC" strokeWidth="1.600" /><Path d="M-10 2.500Q0-4.500 10-2.500Q0 5-10 2.500" fill="none" stroke="#C084FC" strokeWidth="1.300" /></G>; })() : null}
        {b.gemiler.map((g, i) => { const a = `${g.kat}${g.yer}`, n = (say[a] = (say[a] || 0) + 1) - 1, [x, y] = kn(g.kat, g.yer, (g.kat ? -9 : 0) + (g.kat ? -1 : 0) * n * 5 - (g.kat ? 0 : n * 5)), aci = (g.yer / (g.kat ? 16 : 24)) * 360 + 90; return <G key={i} transform={`translate(${x} ${y}) rotate(${aci})`}><Path d="M0-5.200 3.600 4 0 2.200-3.600 4Z" fill={SAHIP[g.r]} stroke="#000" strokeWidth=".9" /></G>; })}
      </Svg>
    </View>
  );
}

// Demir Taht haritası: dört bölgeden (dağ, deniz, ova, orman) geçen kapalı yol, 40 kare. Bilgi listede ve rotorda okunur, çizim yalnız görenler içindir
const KR_YER = (() => { const f = (t) => { const a = t * Math.PI * 2 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), u = (v) => Math.sign(v) * Math.abs(v) ** 0.55, q = 1 - 0.05 * Math.cos(8 * a); return [70 + 62 * u(c) * q, 52 + 44 * u(s) * q]; }, n = 1600, L = [0]; let o = f(0); for (let i = 1; i <= n; i++) { const p = f(i / n); L.push(L[i - 1] + Math.hypot(p[0] - o[0], p[1] - o[1])); o = p; } let j = 0; return { d: Array.from({ length: 40 }, (_, i) => { while (L[j] < (L[n] * i) / 40) j++; return f(j / n); }), yol: `M${Array.from({ length: 200 }, (_, i) => f(i / 200).map((x) => x.toFixed(1)).join(' ')).join('L')}Z` }; })();
const KR_SIMGE = { konsey: 'M0-1.800 0 1.800M-1.800-1.800 1.800-1.800 1.800 1.800-1.800 1.800Z', cephane: 'M-2.200 1.800 1.800-2.200M-.6-2.200h2.400v2.400', kart: 'M-1.500-2.100h3v4.200h-3Z', kisla: 'M0-2.600V2.600M-1.700.9h3.400', sifa: 'M0-2.200V2.200M-2.200 0H2.200', efsane: 'M0-2.500.8-.8 2.500 0 .8.8 0 2.500-.8.8-2.500 0-.8-.8Z', gecit: 'M-2.300 1.800 0-2 2.300 1.800' };
function Krallik({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), bos = b.ust ? (alan || 500) - 78 - b.ust.reduce((a, n) => a + (n < 14 ? 58 : 40 + 21 * Math.ceil((n * olcek) / (width * 0.13))) * (olcek > 1.2 ? 1.15 : 1), 0) : cizimBoy(alan, elSay, olcek), en = Math.min(width - ARA.l * 2, 420, Math.max(118, bos / 0.745)), SAHIP = [null, r.safran, '#5FE0CF', '#FF9285'], { d, yol } = KR_YER, say = {}, kis = b.mevsim === 3, guz = b.mevsim === 2, ZEMIN = kis ? ['#93A5B8', '#4C7FA6', '#B9C6CC', '#7E9A94'] : guz ? ['#6F6A72', '#2F6690', '#A8803A', '#8A5426'] : ['#6B7486', '#2F79A8', '#93A544', '#3F7A46'];
  if (b.ust && bos < 105) return null; // seçenekler ekranı doldurduysa çizim çekilir
  const ic = ([x, y], m) => { const u = Math.hypot(70 - x, 52 - y); return [x + ((70 - x) / u) * m, y + ((52 - y) / u) * m]; };
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={en * 0.745} viewBox="0 0 140 104">
        <Rect width="140" height="104" rx="4" fill="#2A2231" /><Path d="M70 0H140V52H70Z" fill={ZEMIN[0]} opacity=".8" /><Path d="M140 52V104H70V52Z" fill={ZEMIN[1]} opacity=".8" /><Path d="M70 104H0V52H70Z" fill={ZEMIN[2]} opacity=".8" /><Path d="M0 52V0H70V52Z" fill={ZEMIN[3]} opacity=".8" />
        <Path d="M84 40l9-15 6 9 5-7 10 13Z" fill="#4A5265" /><Path d="M90.500 29.200 93 25l2.600 4-1.600 1.400-1.500-1Z" fill="#fff" /><Path d="M82 66q4-3 8 0t8 0 8 0 8 0M82 74q4-3 8 0t8 0 8 0 8 0" fill="none" stroke="#BFE1F5" strokeWidth="1.200" /><Path d="M28 76q8-5 16 0t16 0M28 82q8-5 16 0t16 0" fill="none" stroke={kis ? '#fff' : '#5F6E24'} strokeWidth="1.200" /><Path d="M28 40l5-11 5 11ZM39 40l5-13 5 13ZM50 40l4-9 4 9Z" fill={guz ? '#B5651D' : '#22512A'} />
        {b.ejder >= 0 ? <Path d={['M70 0H140V52H70Z', 'M140 52V104H70V52Z', 'M70 104H0V52H70Z', 'M0 52V0H70V52Z'][b.ejder]} fill="#E0304A" opacity=".45" /> : null}
        <Path d="M58 62V46h4v3h4v-3h8v3h4v-3h4v16Z" fill={r.fildisi} stroke="#1E0A1D" strokeWidth="1" /><Path d="M67 62v-6a3 3 0 0 1 6 0v6Z" fill="#1E0A1D" /><Path d="M70 46V36l7 3-7 3" fill="#C2263C" stroke="#1E0A1D" strokeWidth=".8" />
        <Path d={yol} fill="none" stroke="#1E0A1D" strokeWidth="8.400" strokeLinejoin="round" /><Path d={yol} fill="none" stroke="#D9C096" strokeWidth="7" strokeLinejoin="round" />
        {b.kareler.map(([t, s, sv], i) => { const [x, y] = d[i]; return <G key={i} transform={`translate(${x} ${y})`}>{t === 'kale' ? <Path d="M-3.600 3.400V-3.400h1.700v1.500h1.100v-1.500h1.600v1.500h1.100v-1.500h1.700v6.800Z" fill={SAHIP[s] || '#8D8595'} stroke="#1E0A1D" strokeWidth=".8" /> : t === 'burc' ? <Path d="M0-3.800 3.200-2.600V.6C3.200 2.400 1.500 3.500 0 4 -1.500 3.500-3.200 2.400-3.200.6V-2.600Z" fill={SAHIP[s] || '#8D8595'} stroke="#1E0A1D" strokeWidth=".8" /> : t === 'kose' ? <Rect x="-3.400" y="-3.400" width="6.800" height="6.800" rx="1" fill="#6B2E66" stroke={r.fildisi} strokeWidth=".9" /> : <Circle r="3.100" fill={t === 'arazi' ? SAHIP[s] || '#FFF3DA' : '#3F1B3C'} stroke="#1E0A1D" strokeWidth=".7" />}{KR_SIMGE[t] ? <Path d={KR_SIMGE[t]} transform="scale(.8)" fill="none" stroke="#fff" strokeWidth="1.100" strokeLinecap="round" /> : null}{t === 'arazi' && sv ? Array.from({ length: sv }, (_, e) => <Rect key={e} x={-2.3 + e * 1.65} y="-.9" width="1.300" height="1.900" fill="#1E0A1D" />) : null}</G>; })}
        {b.kader >= 0 ? <G transform={`translate(${d[b.kader][0]} ${d[b.kader][1]})`}><Circle r="4.400" fill="#8B3FD6" stroke="#fff" strokeWidth="1" /><Path d="M0-2.600.8-.8 2.600 0 .8.8 0 2.600-.8.8-2.600 0-.8-.8Z" fill="#fff" /></G> : null}
        {b.surlar.map(([y, s, t]) => { const a = d[y], o = d[(y + 39) % 40], x = (a[0] + o[0]) / 2, v = (a[1] + o[1]) / 2, aci = (Math.atan2(a[1] - o[1], a[0] - o[0]) * 180) / Math.PI; return <G key={`s${y}`} transform={`translate(${x} ${v}) rotate(${aci})`}><Rect x="-1.500" y="-6" width="3" height="12" fill={['#8A5A2B', '#B9BCC6', '#5A5F6E'][t]} stroke={SAHIP[s]} strokeWidth="1.300" />{t === 2 ? <Path d="M-1.500-4-3.600-3-1.500-2M-1.500-1-3.600 0-1.500 1M-1.500 2-3.600 3-1.500 4" fill="#FF5A4D" /> : null}</G>; })}
        {b.piyonlar.map((p, i) => { const n = (say[p.y] = (say[p.y] || 0) + 1) - 1, [x, y] = ic(d[p.y], 8 + n * 5); return <G key={`p${i}`} transform={`translate(${x} ${y})`}><Path d="M-2.700 3.400C-2.700.6-1.300.2-1.100-.8A2.100 2.100 0 1 1 1.100-.8C1.300.2 2.700.6 2.700 3.400Z" fill={SAHIP[p.r]} stroke="#1E0A1D" strokeWidth=".9" /></G>; })}
      </Svg>
    </View>
  );
}

// Yılan Boğazı: üç sıra kıvrılan deniz yolu, adası ve yan cepleriyle. Sen sol üstten ya da sağ alttan gelirsin; bilgi listede ve rotorda okunur
const BG_YER = (n) => { const R = 16, L = [96, Math.PI * R, 96, Math.PI * R, 96], T = L.reduce((a, x) => a + x, 0); return Array.from({ length: n }, (_, i) => { let u = (T * i) / (n - 1), p = 0; while (p < 4 && u > L[p]) { u -= L[p]; p++; } if (p === 0) return [22 + u, 20, 0]; if (p === 2) return [118 - u, 52, 180]; if (p === 4) return [22 + u, 84, 0]; const a = u / R; return p === 1 ? [118 + R * Math.sin(a), 36 - R * Math.cos(a), (a * 180) / Math.PI] : [22 - R * Math.sin(a), 68 - R * Math.cos(a), 180 - (a * 180) / Math.PI]; }); };
const BG = { 35: BG_YER(35), 41: BG_YER(41) }, BG_YOL = 'M22 20H118A16 16 0 0 1 118 52H22A16 16 0 0 0 22 84H118';
function Bogaz({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), bos = b.ust ? (alan || 500) - 60 - b.ust.reduce((a, n) => a + (n < 14 ? 58 : 40 + 21 * Math.ceil((n * olcek) / (width * 0.13))) * (olcek > 1.2 ? 1.15 : 1), 0) : cizimBoy(alan, elSay, olcek), en = Math.min(width - ARA.l * 2, 420, Math.max(118, bos / 0.745)), d = BG[b.kareler.length], SAHIP = ['#E9E2D0', r.safran, '#5FE0CF', '#FF9285'], say = {}, D = ['#1F6F9E', '#5E7786', '#24425E', '#2B86A8'][Math.max(0, b.iklim)];
  if (b.ust && bos < 105) return null;
  const ck = b.kareler.map((t, i) => (t === 'cep' ? i : -1)).filter((i) => i >= 0), yan = (i, m) => { const [x, y, a] = d[i], q = ((a - 90) * Math.PI) / 180; return [x + Math.cos(q) * m, y + Math.sin(q) * m]; }, cepYer = (j) => { const q = yan(ck[j], j % 2 ? 10 : -10); return q[0] < 6 || q[0] > 134 ? yan(ck[j], j % 2 ? -10 : 10) : q; };
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={en * 0.745} viewBox="0 0 140 104">
        <Rect width="140" height="104" rx="4" fill={D} /><Path d="M0 0H140V5Q120 10 100 6T60 7 20 6 0 9ZM0 104V96Q30 100 50 97T100 98 140 95V104Z" fill="#B99A5B" /><Path d="M0 32Q50 40 104 34T104 40Q50 44 0 41ZM140 64Q90 72 36 66T36 72Q90 76 140 73Z" fill="#B99A5B" /><Path d="M0 34Q50 41 98 36 50 43 0 39ZM140 66Q90 73 42 68 90 75 140 71Z" fill="#6E8B4A" />
        <Path d={BG_YOL} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="11" strokeLinecap="round" />
        {b.iklim === 1 ? <Path d="M0 14q35-8 70 0t70 0v10q-35 8-70 0t-70 0ZM0 78q35-8 70 0t70 0v10q-35 8-70 0t-70 0Z" fill="#DDE6EA" opacity=".38" /> : b.iklim === 2 ? <Path d="M30 8l-5 9h4l-3 9M112 40l-5 9h4l-3 9M60 72l-5 9h4l-3 9" fill="none" stroke="#FFE27A" strokeWidth="1.600" /> : null}
        {ck.map((i, j) => { const [x, y] = cepYer(j), c = b.cepler[j]; return <G key={`c${i}`}><Path d={`M${d[i][0]} ${d[i][1]}L${x} ${y}`} stroke="#fff" strokeOpacity=".5" strokeWidth="5" /><Circle cx={x} cy={y} r="4.600" fill={c === 0 ? '#3C4A55' : c === 2 ? r.safran : '#6B2E66'} stroke="#fff" strokeWidth="1" />{c === 1 ? <Path d={`M${x - 1.6} ${y - 1.2}a1.700 1.700 0 1 1 2.300 1.600q-.7.3-.7 1.300M${x} ${y + 2.9}v.1`} fill="none" stroke="#fff" strokeWidth="1.100" strokeLinecap="round" /> : c === 2 ? <Path d={`M${x} ${y - 2.8}l.9 1.900 1.900.9-1.900.9-.9 1.900-.9-1.900-1.900-.9 1.900-.9Z`} fill="#1E0A1D" /> : null}</G>; })}
        {b.kareler.map((t, i) => { const [x, y] = d[i]; return t === 'ada' ? <G key={i} transform={`translate(${x} ${y})`}><Path d="M-9 4C-10-4-4-7 1-6S10-3 9 3 -7 9-9 4Z" fill="#C9AE6B" stroke="#1E0A1D" strokeWidth=".9" /><Rect x="-5" y="-1.500" width="10" height="3" fill="#4B5563" /><Path d="M0-2V-10" stroke="#1E0A1D" strokeWidth="1" /><Path d="M.3-10 6-8 .3-6Z" fill={SAHIP[b.ada]} stroke="#1E0A1D" strokeWidth=".6" /></G> : t === 'liman' ? <Rect key={i} x={x - 4} y={y - 4} width="8" height="8" rx="1.500" fill="#4B5563" stroke="#fff" strokeWidth="1" /> : <Circle key={i} cx={x} cy={y} r="2.900" fill={t === 'deniz' ? '#CFE6F2' : t === 'cep' ? '#E3C6F0' : r.fildisi} stroke="#1E0A1D" strokeWidth=".7" />; })}
        {b.engeller.map(([y, t]) => { const [x, v, a] = d[y - 1]; return t === 'sis' ? <Path key={`e${y}`} d={`M${x - 6} ${v + 2}a3 3 0 0 1 2-5 4 4 0 0 1 7 0 3 3 0 0 1 2 5Z`} fill="#fff" stroke="#5E7786" strokeWidth=".7" /> : t === 'bariyer' ? <Rect key={`e${y}`} x={x - 1.6} y={v - 6} width="3.200" height="12" fill="#5A5F6E" stroke="#fff" strokeWidth=".8" transform={`rotate(${a} ${x} ${v})`} /> : <Path key={`e${y}`} d={`M${x - 5} ${v + 2}l2-6 3 3 2-5 3 8Z`} fill="#6B4A2B" stroke="#1E0A1D" strokeWidth=".8" />; })}
        {b.mayinlar.map(([y, s]) => { const [x, v] = d[y - 1]; return <G key={`m${y}`} transform={`translate(${x} ${v})`}><Path d="M0-4.800V4.800M-4.800 0H4.800M-3.400-3.400 3.400 3.400M3.400-3.400-3.400 3.400" stroke="#1E0A1D" strokeWidth="1.300" /><Circle r="3" fill="#1E0A1D" stroke={SAHIP[s]} strokeWidth="1.200" /></G>; })}
        {b.samlar.map(([y, s]) => { const [x, v] = d[y - 1]; return <Path key={`s${y}`} transform={`translate(${x} ${v})`} d="M-3.500 3h7l-2-4h-3ZM0-1v-5" fill={SAHIP[s]} stroke="#1E0A1D" strokeWidth="1" />; })}
        {b.gemiler.map((g, i) => { const n = (say[g.y] = (say[g.y] || 0) + 1) - 1, j = ck.indexOf(g.y - 1), [x, y] = g.c && j >= 0 ? cepYer(j) : yan(g.y - 1, n * 7), a = d[g.y - 1][2] + (g.r === 1 || g.r === 2 ? (b.ters ? 180 : 0) : b.ters ? 0 : 180); return <G key={`g${i}`} transform={`translate(${x} ${y}) rotate(${a})`}><Path d="M-8-3.600H4L9 0 4 3.600H-8Z" fill={SAHIP[g.r]} stroke="#1E0A1D" strokeWidth="1.100" strokeLinejoin="round" /><Path d="M-6 0H5" stroke="#1E0A1D" strokeWidth=".9" strokeDasharray="2 1.200" /><Rect x="-2" y="-3" width="4" height="1.700" fill="#1E0A1D" /></G>; })}
      </Svg>
    </View>
  );
}

// Sızma Hattı: altta dış hat, üstte bina (ön satır altta). Görülmeyen oda soru işaretlidir; odadaki sayı direncidir
const SZ_ET = [null, '#3FA7E0', '#B4D63C', '#F2E6EC', '#BFEFFF'];
function Sizma({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), bos = b.ust ? (alan || 500) - 60 - b.ust.reduce((a, n) => a + (n < 14 ? 58 : 40 + 21 * Math.ceil((n * olcek) / (width * 0.13))) * (olcek > 1.2 ? 1.15 : 1), 0) : cizimBoy(alan, elSay, olcek), H = 20 + b.R * 25 + 6, en = Math.min(width - ARA.l * 2, 420, Math.max(118, bos / (H / 140)));
  if (b.ust && bos < 105) return null;
  const rw = 34, rh = 23, ox = 19, oy = (s) => 4 + (b.R - 1 - s) * 25, kare = 132 / b.N, kx = (h) => 4 + (h - 0.5) * kare, ky = H - 9, oda = (o) => [ox + (o % 3) * rw, oy((o / 3) | 0)], sira = (x, y, f, solgun) => <G transform={`translate(${x} ${y})`} opacity={solgun ? 0.55 : 1}><Circle r="5.400" fill={f} stroke="#1E0A1D" strokeWidth="1.100" /><Circle cy="-1.600" r="1.700" fill="#1E0A1D" /><Path d="M-3 3.200a3 3 0 0 1 6 0Z" fill="#1E0A1D" /></G>;
  const nok = (t, f, s) => (t ? sira(t[1] >= 0 ? oda(t[1])[0] + 27 : kx(t[0]), t[1] >= 0 ? oda(t[1])[1] + 7 : ky, f, s) : null);
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={(en * H) / 140} viewBox={`0 0 140 ${H}`}>
        <Rect width="140" height={H} rx="4" fill="#22303A" /><Path d={`M0 ${H - 20}H140V${H}H0Z`} fill="#3B4A33" /><Path d={`M4 ${ky}H136`} stroke="#8A7A58" strokeWidth="8" strokeLinecap="round" /><Rect x={ox - 3} y="1" width={rw * 3 + 6} height={b.R * 25 + 3} rx="2" fill="#6E7480" stroke="#11181E" strokeWidth="1" />
        {b.ikmal.map((c, i) => (c ? <Rect key={`i${i}`} x={kx(i * 4 + 4) - 3} y={ky - 8} width="6" height="4.500" rx=".8" fill="#5FE0CF" stroke="#1E0A1D" strokeWidth=".7" /> : null))}
        {Array.from({ length: b.N }, (_, i) => <Circle key={i} cx={kx(i + 1)} cy={ky} r="2" fill={r.fildisi} stroke="#1E0A1D" strokeWidth=".6" />)}
        {b.mayin.map((h) => <G key={`m${h}`} transform={`translate(${kx(h)} ${ky})`}><Path d="M0-4.400V4.400M-4.400 0H4.400" stroke="#1E0A1D" strokeWidth="1.300" /><Circle r="2.700" fill="#C2263C" stroke="#1E0A1D" strokeWidth=".8" /></G>)}{b.devriye ? <G transform={`translate(${(kx(b.devriye) + kx(b.devriye + 1)) / 2} ${ky + 4})`}><Rect x="-6" y="-4" width="12" height="5" rx="1" fill="#7FA6C9" stroke="#1E0A1D" strokeWidth=".8" /><Path d="M0-4V-6H7" stroke="#1E0A1D" strokeWidth="1.200" fill="none" /></G> : null}
        {b.odalar.map((q, o) => { const [x, y] = oda(o), f = !q ? '#39434D' : q[0] === 3 ? r.safran : q[0] === 2 ? '#5FA9A0' : '#CFC6B4', yik = q && q[1] <= 0; return <G key={`o${o}`}><Rect x={x + 1} y={y + 1} width={rw - 2} height={rh - 1} rx="1.500" fill={yik ? '#1A1F24' : f} stroke={b.hedef === o ? '#fff' : '#11181E'} strokeWidth={b.hedef === o ? 1.8 : 0.9} />
          {!q ? <SayiYaz x={x + rw / 2} y={y + 15.5} t="?" f="#AEB8C2" b={11} /> : yik ? <Path d={`M${x + 5} ${y + 18}l4-6 4 3 5-7 5 8 5-4 2 6Z`} fill="#6E7480" /> : <><SayiYaz x={x + 9} y={y + 16} t={q[1]} f="#1E0A1D" b={11} />{q[0] === 3 ? <Path transform={`translate(${x + 25} ${y + 13.5})`} d="M0-5.500 1.600-1.900 5.500-1.700 2.500.8 3.500 4.600 0 2.500-3.500 4.600-2.500.8-5.500-1.700-1.600-1.900Z" fill="#8E1B2E" /> : null}</>}
          {q && q[2] ? <G transform={`translate(${x + 20} ${y + 7})`}><Path d="M-2 0V-1.500a2 2 0 0 1 4 0V0" fill="none" stroke="#1E0A1D" strokeWidth="1.100" /><Rect x="-3" width="6" height="4.500" rx=".8" fill="#1E0A1D" /></G> : null}{q && SZ_ET[q[3]] ? <Circle cx={x + 5} cy={y + 5} r="2.400" fill={SZ_ET[q[3]]} stroke="#1E0A1D" strokeWidth=".7" /> : null}{q && q[4] ? <Path d={`M${x + 11} ${y + 3}l-2.500 4h2l-1.500 3M${x + 6.5} ${y + 3}l6 7`} fill="none" stroke="#8E1B2E" strokeWidth="1" /> : null}{q && q[5] ? <Path d={`M${x + 20} ${y + 21}v-4a2 2 0 0 1 4 0v4Z`} fill="#24425E" stroke="#fff" strokeWidth=".5" /> : null}</G>; })}
        {nok(b.iz, '#FF9285', true)}{nok(b.tim, '#FF9285')}
      </Svg>
    </View>
  );
}

// Kıyı Hakimiyeti: çember dizili adalar (safran senin, nar rakibin, camgöbeği dostun, açık renk boş), ortada köyün: ocak, kamplar, sur, iskele, dikilitaş
const KY_RENK = ['#D8C9A3', '#F4B63F', '#E4657A', '#5FC7BA'], KY_ZEMIN = ['#B5533C', '#8C7BD6', '#5B6B7A', '#4E9A57', '#9A7B4F', '#E6F1F7', '#D9A441', '#6E7F4A', '#B08D57', '#3B3540'];
// Halka İmparatorluğu: ortada taht, çevresinde üç dönen halka, dışında boşluk. Saat 1 tepeden başlar
const HALKA_R = [[44, 60], [28, 44], [12.5, 28]], HALKA_N = [12, 8, 4], HALKA_F = ['#8D95A8', '#C2A15F', '#C77F63'], KULE_F = ['#FFFFFF', '#FFC145', '#9BD0FF', '#FF7A3D', '#D9F3FF', '#5FD0E0', '#7FA6C9', '#FFF08A'];
function Halka({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), bos = b.ust ? (alan || 500) - 60 - b.ust.reduce((a, n) => a + (n < 14 ? 58 : 40 + 21 * Math.ceil((n * olcek) / (width * 0.13))) * (olcek > 1.2 ? 1.15 : 1), 0) : cizimBoy(alan, Math.max(6, elSay || 0), olcek), H = 154, en = Math.min(width - ARA.l * 2, 400, Math.max(110, bos / (H / 160)));
  if (b.ust && bos < 105) return null; const K = '#1E0A1D', nk = (rr, a) => [80 + Math.sin((a * Math.PI) / 180) * rr, 77 - Math.cos((a * Math.PI) / 180) * rr], f = (x) => x.map((q) => q.toFixed(1)).join(' ');
  const dilim = (h, p) => { const [i, o] = HALKA_R[h], w = 360 / HALKA_N[h], a = p * w + 0.6, z = (p + 1) * w - 0.6, g = w > 180 ? 1 : 0; return `M${f(nk(o, a))}A${o} ${o} 0 ${g} 1 ${f(nk(o, z))}L${f(nk(i, z))}A${i} ${i} 0 ${g} 0 ${f(nk(i, a))}Z`; }, yer = (h, p, kay = 0, d = 0) => (h < 0 ? nk(67 + d, p * 30 + 15 + kay) : nk((HALKA_R[h][0] + HALKA_R[h][1]) / 2 + d, (p + 0.5) * (360 / HALKA_N[h]) + kay));
  const say = {}, sira = (h, p) => { const a = `${h}.${p}`; say[a] = (say[a] || 0) + 1; return say[a] - 1; };
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 4 }}>
      <Svg width={en} height={(en * H) / 160} viewBox={`0 0 160 ${H}`}>
        <Rect width="160" height={H} rx="4" fill={r.ortuKoyu} /><Circle cx="80" cy="77" r="74" fill="none" stroke={r.kenar} strokeWidth=".6" strokeDasharray="1.500 3" />
        {b.R.map((R, h) => R.map(([, y, kule, sov, hav, giz], p) => { const w = 360 / HALKA_N[h], [kx, ky] = yer(h, p, sov.length ? -w * 0.2 : 0); return <G key={`${h}.${p}`}><Path d={dilim(h, p)} fill={y ? HALKA_F[h] : '#000'} fillOpacity={y ? 0.35 + (y / 100) * 0.65 : 0.55} stroke={b.son === h ? r.safran : K} strokeWidth={b.son === h ? 0.9 : 0.8} strokeDasharray={y ? undefined : '2 1.500'} />
          {y && y < 60 ? <Path d={`M${f(yer(h, p, -w * 0.3, 4))}L${f(yer(h, p, -w * 0.08, 0))}L${f(yer(h, p, -w * 0.24, -4))}`} stroke={K} strokeWidth="1" fill="none" /> : null}{hav ? <Path d={dilim(h, p)} fill="none" stroke="#9BD0FF" strokeWidth="1.800" /> : null}{giz ? <Circle cx={yer(h, p, w * 0.36)[0]} cy={yer(h, p, w * 0.36)[1]} r="1.700" fill="none" stroke="#fff" strokeWidth=".8" /> : null}
          {kule ? <G transform={`translate(${kx.toFixed(1)} ${ky.toFixed(1)})`} opacity={kule[1] ? 0.5 : 1}><Path d="M-3.600 4.500V-2.500H-4.500V-5.500H-2.400V-4.200H-1V-5.500H1V-4.200H2.400V-5.500H4.500V-2.500H3.600V4.500Z" fill={KULE_F[kule[0]]} stroke={K} strokeWidth=".9" /></G> : null}
          {sov.map((t, i) => { const [x, z] = yer(h, p, kule ? w * 0.18 + (i * 150) / HALKA_R[h][1] : ((i - (sov.length - 1) / 2) * 330) / HALKA_R[h][1]); return <G key={i} transform={`translate(${x.toFixed(1)} ${z.toFixed(1)})`}><Path d="M-2.800-3H2.800V.500Q2.800 3 0 4-2.800 3-2.800.500Z" fill={t === 3 ? r.safran : '#3E8EF0'} stroke={K} strokeWidth=".8" /></G>; })}</G>; }))}
        <Circle cx="80" cy="77" r="11.500" fill={b.kal ? '#9BD0FF' : '#5B1F3B'} stroke={r.safran} strokeWidth="1.200" /><Path d="M74 80.500 73 72 77 75 80 70 83 75 87 72 86 80.500Z" fill={r.safran} stroke={K} strokeWidth=".8" strokeLinejoin="round" /><Rect x="73" y="82" width="14" height="2.200" rx="1" fill={K} /><Rect x="73" y="82" width={(14 * b.taht) / 220} height="2.200" rx="1" fill={b.taht < 70 ? '#FF9285' : '#7ED492'} />
        {b.top.map(([p, t], i) => { const n = sira(-1, p), [x, y] = yer(-1, p, n * 8); return <G key={`t${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${p * 30 + 15})`}><Rect x="-3" y="-2" width="6" height="5" rx="1" fill={t ? '#9BD0FF' : '#B78B5A'} stroke={K} strokeWidth=".8" /><Path d="M0-1V5" stroke={K} strokeWidth="1.800" /></G>; })}
        {b.rit.map(([p, , n], i) => { const [x, y] = yer(-1, p, sira(-1, p) * 8); return <G key={`r${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}><Circle r="4.600" fill="#6B3FA0" stroke="#fff" strokeWidth=".9" />{Array.from({ length: n }, (_, j) => <Circle key={j} cx={(j - (n - 1) / 2) * 2.4} r="1" fill="#fff" />)}</G>; })}
        {b.B.map(([h, p, t, ev, bin, ben], i) => { const n = sira(h, p), [x, y] = yer(h, p, h < 0 ? n * 8 : (n * 260) / HALKA_R[h][1], h < 0 ? 0 : 3.500), uc = t[0] === 'e' || ['d1', 'd4', 'd5', 'd9', 'd10'].includes(t), iri = t[0] !== 'b'; return <G key={`u${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${iri ? 1.25 : 0.9})`}><Path d={uc ? 'M0-3.500 1.200-1 4.500-2.500 3 1.500 1 1 0 3.500-1 1-3 1.500-4.500-2.500-1.200-1Z' : t[0] === 'l' ? 'M-3 3-3.500-2.500-1.400-.8 0-3.600 1.400-.8 3.500-2.500 3 3Z' : 'M-3 3V-1L0-3.500 3-1V3Z'} fill={ev ? '#3FA796' : ben ? r.safran : '#E5484D'} stroke={bin ? '#fff' : K} strokeWidth="1" strokeLinejoin="round" /></G>; })}
      </Svg>
    </View>
  );
}
function Kiyi({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useEkran(), bos = b.ust ? (alan || 500) - 60 - b.ust.reduce((a, n) => a + (n < 14 ? 58 : 40 + 21 * Math.ceil((n * olcek) / (width * 0.13))) * (olcek > 1.2 ? 1.15 : 1), 0) : cizimBoy(alan, elSay, olcek), H = 104, en = Math.min(width - ARA.l * 2, 420, Math.max(130, bos / (H / 160)));
  if (b.ust && bos < 90) return null;
  const n = b.adalar.length, yer = (i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [80 + Math.cos(a) * 64, 52 + Math.sin(a) * 39]; }, [bina, ozel, sur, surTam, ocak, ocakTam, dik, tip] = b.koy, K = '#1E0A1D';
  const ev = (x, y, s, f) => <G transform={`translate(${x} ${y}) scale(${s})`}><Rect x="-5" y="-4" width="10" height="8" fill="#F2E3C2" stroke={K} strokeWidth="1" /><Path d="M-7-4 0-11 7-4Z" fill={f} stroke={K} strokeWidth="1" /><Rect x="-1.500" y="-1" width="3" height="5" fill={K} /></G>;
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={(en * H) / 160} viewBox={`0 0 160 ${H}`}>
        <Rect width="160" height={H} rx="5" fill={b.gece ? '#142A46' : '#1D5C86'} />{[[14, 20], [40, 96], [118, 98], [146, 16], [30, 58], [131, 56]].map(([x, y], i) => <Path key={`d${i}`} d={`M${x} ${y}q3-3 6 0t6 0`} stroke="#fff" strokeOpacity=".28" strokeWidth="1.100" fill="none" />)}
        <Ellipse cx="80" cy="54" rx="41" ry="25" fill="#E9D8A6" /><Ellipse cx="80" cy="53" rx="37" ry="21.500" fill={KY_ZEMIN[tip]} stroke={K} strokeWidth="1" />
        {bina[7] ? <Ellipse cx="80" cy="53" rx="33" ry="18.500" fill="none" stroke={sur > 0 ? '#DDE3EA' : '#8A8F98'} strokeWidth={1 + bina[7]} strokeDasharray={sur < surTam * 0.5 ? '4 3' : undefined} /> : null}
        {bina[1] ? ev(60, 50, 0.7, '#6E8B3D') : null}{bina[2] ? ev(100, 50, 0.7, '#7C8794') : null}{bina[3] ? <G transform="translate(66 61)"><Rect x="-7" y="-3" width="14" height="6" fill="#E7C04A" stroke={K} strokeWidth=".8" /><Path d="M-4-3V3M0-3V3M4-3V3" stroke="#8A6A1E" strokeWidth=".8" /></G> : null}
        {bina[4] ? ev(94, 62, 0.65, '#B5533C') : null}{bina[5] ? <G transform="translate(66 42)"><Path d="M-5 4 0-5 5 4Z" fill="#C2263C" stroke={K} strokeWidth=".8" /><Path d="M0-5V-9L4-7.500 0-6" fill="#C2263C" stroke={K} strokeWidth=".7" /></G> : null}{ozel ? ev(94, 43, 0.65, '#8C7BD6') : null}
        {bina[6] ? <Path d="M80 72V80M76 76H84M76 72V80M84 72V80" stroke="#7A5230" strokeWidth="1.800" /> : null}{b.gemiler[0] || b.gemiler[1] ? <G transform="translate(94 80)"><Path d="M-6 0H6L4 4H-4Z" fill="#7A5230" stroke={K} strokeWidth=".7" /><Path d="M0-1V-9L5-2Z" fill={b.gemiler[0] ? '#C2263C' : '#fff'} stroke={K} strokeWidth=".7" /></G> : null}
        {ev(80, 57, 1.05 + bina[0] * 0.12, '#C8552B')}{dik ? <G transform="translate(80 44)"><Path d={`M-3 4 -2 ${-2 - dik * 4} 0 ${-5 - dik * 4} 2 ${-2 - dik * 4} 3 4Z`} fill="#3B3540" stroke={r.safran} strokeWidth="1" /></G> : null}
        <Rect x="60" y="66.500" width="40" height="4.500" rx="1.500" fill={K} /><Rect x="60.700" y="67.200" width={Math.max(0, 38.6 * Math.min(1, ocak / Math.max(1, ocakTam)))} height="3.100" rx="1" fill={ocak > ocakTam * 0.4 ? '#5FC777' : '#E4657A'} />
        {b.adalar.map(([t, d, koy], i) => { const [x, y] = yer(i); return <G key={i} transform={`translate(${x} ${y})`}><Ellipse rx="11" ry="7.500" cy="1" fill="#E9D8A6" stroke={K} strokeWidth=".8" /><Ellipse rx="9" ry="5.800" cy=".5" fill={KY_ZEMIN[t]} /><Path d="M0 3V-9" stroke={K} strokeWidth="1.200" /><Path d={d ? 'M0-9H9L6.500-6.300 9-3.500H0Z' : 'M0-9H5V-6H0Z'} fill={KY_RENK[d]} stroke={K} strokeWidth=".8" />{koy ? <Path d="M-7 3V0L-4.500-2.500-2 0V3Z" fill="#F2E3C2" stroke={K} strokeWidth=".7" /> : null}{t === 9 ? <Path d="M-6 3-5-3H-3L-2 3Z" fill="#8C7BD6" stroke={K} strokeWidth=".6" /> : null}</G>; })}
        {b.sefer.map(([h, kal], i) => { const ev0 = b.adalar.findIndex((a) => a[1] === 1), [x1, y1] = yer(Math.max(0, ev0)), [x2, y2] = h < 0 ? [h === -1 ? 14 : 146, 94] : yer(h), o = kal > 1 ? 0.35 : 0.65; return <G key={`s${i}`} transform={`translate(${x1 + (x2 - x1) * o} ${y1 + (y2 - y1) * o})`}><Path d="M-6 0H6L4 4H-4Z" fill="#7A5230" stroke={K} strokeWidth=".7" /><Path d="M0-1V-9L6-2Z" fill={r.safran} stroke={K} strokeWidth=".7" /></G>; })}
        {b.felaket[0] ? null : <G transform="translate(10 94)"><Path d="M-7 5-2-4H2L7 5Z" fill="#5A3A3A" stroke={K} strokeWidth=".8" /><Path d="M-2-4 0-9 2-4Z" fill="#FF7A3D" /></G>}{b.felaket[1] ? null : <Path transform="translate(150 94)" d="M0 0a2 2 0 1 1 2 2a4 4 0 1 1-4-4a6 6 0 1 1 6 6" stroke="#BFEFFF" strokeWidth="1.300" fill="none" />}
        {b.efs >= 0 ? <G transform="translate(148 11)"><Circle r="8" fill={['#DDF3FF', '#2A2A33', '#6B4FA0', '#7FA83A'][b.efs]} stroke="#fff" strokeWidth="1" /><Path d="M-4 1C-4-6 4-6 4 1V4H-4Z" fill={['#3FA7E0', '#fff', '#1E0A1D', '#1E0A1D'][b.efs]} /><Circle cx="-1.700" cy="-.5" r=".9" fill="#E4657A" /><Circle cx="1.700" cy="-.5" r=".9" fill="#E4657A" /></G> : null}
      </Svg>
    </View>
  );
}

// Son Düdük: üstte skor tabelası, altta saha. Senin kalen solda; oyuncular dizilişe göre dizilir, top bulunduğu bölgede durur
const DD_DIZ = [[4, 4, 2], [4, 3, 3], [3, 5, 2], [5, 3, 2], [4, 5, 1]], DD_FORMA = 'M-6-4-3-6H3L6-4 4.500-1 3-2V6H-3V-2L-4.500-1Z';
function Saha({ b, alan }) { // kart sayısı pozisyona göre değişse de saha hep altı karta göre ölçülür, yeri ve boyu oynamaz
  const { r, olcek } = useTema(), { width } = useEkran(), H = 112, en = Math.min(width - ARA.l * 2, 420, Math.max(130, cizimBoy(alan, 6, olcek) / (H / 160))), K = '#1E0A1D', o = 1 - b.ben;
  const X = [22, 80, 138], Y = [38, 66, 94], [h, k] = b.top === b.ben ? b.yer : [2 - b.yer[0], 2 - b.yer[1]], saga = b.top === b.ben, on = ['bire', 'penalti', 'karambol', 'hava'].includes(b.poz);
  let tx = X[h], ty = Y[k]; if (on) tx = saga ? 143 : 17; if (b.poz === 'korner') { tx = saga ? 154 : 6; ty = 26; } if (b.poz === 'degaj') tx = saga ? 11 : 149; if (b.poz === 'tac') ty = k ? 103 : 25; if (b.poz === 'yay' || b.poz === 'frikik') tx = saga ? 127 : 33;
  const forma = (i, x, y, s) => { const [c1, c2] = b.renk[i]; return <G transform={`translate(${x} ${y}) scale(${s})`}><Path d={DD_FORMA} fill={c1} stroke="#fff" strokeWidth="2" /><Path d={DD_FORMA} fill={c1} stroke={K} strokeWidth=".8" />{c2 !== c1 ? <Path d="M-1-6H3L6-4 4.500-1 3-2V6H-1Z" fill={c2} /> : null}</G>; };
  const takim = (i, ben) => [[1], ...DD_DIZ[b.diz[i]].map((n) => [n])].flatMap(([n], s) => Array.from({ length: n }, (_, j) => { const x0 = s === 0 ? 8 : 24 + (s - 1) * 27 + (saga === ben ? 9 : -3), x = ben ? x0 : 160 - x0, y = 66 + (n === 1 ? 0 : (j / (n - 1) - 0.5) * (n > 3 ? 62 : 44)); return <G key={`${i}${s}${j}`}>{forma(i, x, y + (s === 3 ? 6 : 2) * (ben ? -1 : 1), 0.62)}</G>; }));
  return (
    <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}>
      <Svg width={en} height={(en * H) / 160} viewBox={`0 0 160 ${H}`}>
        <Rect width="160" height="18" rx="3" fill={r.ortuKoyu} />{forma(b.ben, 14, 9.500, 1)}{forma(o, 146, 9.500, 1)}
        <SvgText x="52" y="14" fontSize="13" fontWeight="800" fill="#FFF3DA" textAnchor="middle">{b.skor[b.ben]}</SvgText><SvgText x="108" y="14" fontSize="13" fontWeight="800" fill="#FFF3DA" textAnchor="middle">{b.skor[o]}</SvgText><SvgText x="80" y="12.500" fontSize="9" fontWeight="700" fill={r.safran} textAnchor="middle">{`${b.dk}${/P/.test(b.dk) ? '' : "'"}`}</SvgText>
        {[b.ben, o].map((i, q) => { const [s, kr] = b.kart[i], l = [...Array(Math.min(4, s)).fill('#FFC928'), ...Array(Math.min(3, kr)).fill('#D7263D')]; return l.map((f, j) => <Rect key={`${q}${j}`} x={q ? 134 - j * 5 : 23 + j * 5} y="5.500" width="3.600" height="6" rx=".6" fill={f} stroke={K} strokeWidth=".4" />); })}
        <Rect y="20" width="160" height="92" rx="3" fill="#2F7D43" />{[0, 2, 4, 6].map((i) => <Rect key={i} x={i * 20 + 10} y="20" width="20" height="92" fill="#37904E" />)}
        <G stroke="#F3FFF0" strokeWidth=".9" fill="none"><Rect x="4" y="24" width="152" height="84" /><Path d="M80 24V108M4 44H26V88H4M156 44H134V88H156M4 56H12V76H4M156 56H148V76H156M26 58a10 10 0 0 1 0 16M134 58a10 10 0 0 0 0 16" /><Circle cx="80" cy="66" r="12" /></G><Path d="M4 59H1V73H4M156 59H159V73H156" stroke="#fff" strokeWidth="1.400" fill="none" />
        {takim(b.ben, true)}{takim(o, false)}
        <Circle cx={tx} cy={ty} r="7" fill="none" stroke={saga ? r.safran : '#FF9285'} strokeWidth="1.600" /><Circle cx={tx} cy={ty} r="4" fill="#fff" stroke={K} strokeWidth=".9" /><Path d={`M${tx} ${ty - 1.8}l1.700 1.300-.7 2h-2l-.7-2Z`} fill={K} />
        {b.hava === 1 ? Array.from({ length: 16 }, (_, i) => <Path key={`y${i}`} d={`M${6 + i * 10} ${26 + ((i * 29) % 74)}l-2 6`} stroke="#CDE8FF" strokeOpacity=".7" strokeWidth=".9" />) : b.hava === 2 ? [32, 62, 98].map((y, i) => <Path key={`r${i}`} d={`M${20 + i * 34} ${y}h26a4 4 0 1 0-4-4`} stroke="#fff" strokeOpacity=".45" strokeWidth="1.200" fill="none" />) : null}
      </Svg>
    </View>
  );
}

// Kaos Düellosu: karşı karşıya iki kalkan, ailenin simgesi, can çubuğu, zırh, birim ve tuzak sayısı
const AILE_RENK = ['#FF7A3D', '#7FA6C9', '#8CCB3F', '#FFD869', '#B78CFF'], AILE_SIMGE = ['M4-16-10 2H-1L-5 16 10-3H1Z', 'M0-16 13-11V1C13 9 6 14 0 17-6 14-13 9-13 1V-11Z', 'M0-16C8-5 12 0 12 6A12 11 0 0 1-12 6C-12 0-8-5 0-16Z', 'M-5-15H5V-5H15V5H5V15H-5V5H-15V-5H-5Z', 'M0-17 4.500-5 17-4 7 4 11 16 0 9-11 16-7 4-17-4-4.500-5Z'];
function Duello({ b, alan, elSay }) {
  const { r, olcek } = useTema(), { width } = useWindowDimensions(), en = Math.min(width - ARA.l * 2, 420, Math.max(220, cizimBoy(alan, elSay, olcek) / 0.42));
  const taraf = (t, x, ben) => { const oran = Math.max(0, Math.min(1, t.can / t.tam)), cx = x + 48; return (
    <G key={x}><Rect x={x + 2} y="2" width="92" height="84" rx="6" fill={r.ortuKoyu} stroke={ben ? r.safran : r.kenar} strokeWidth="2" /><Circle cx={cx} cy="30" r="22" fill={AILE_RENK[t.aile]} /><Path d={AILE_SIMGE[t.aile]} transform={`translate(${cx} 30)`} fill="#1E0A1D" />
      {t.zirh ? <G transform={`translate(${x + 82} 16)`}><Path d="M0-10 9-7V2C9 7 4 10 0 12-4 10-9 7-9 2V-7Z" fill="#DCE6F2" stroke="#1E0A1D" strokeWidth="1.500" /><SayiYaz x={0} y={5} t={t.zirh} f="#1E0A1D" b={11} /></G> : null}
      {t.zehir ? <Path d="M0-8C4-2 6 0 6 3A6 5.500 0 0 1-6 3C-6 0-4-2 0-8Z" transform={`translate(${x + 14} 16)`} fill="#8CCB3F" stroke="#fff" strokeWidth="1" /> : null}{t.yanma ? <Path d="M0-9C5-3 7 1 5 5 3 9-3 9-5 5-7 1-2-1 0-9Z" transform={`translate(${x + 14} 40)`} fill="#FF7A3D" stroke="#fff" strokeWidth="1" /> : null}
      <Rect x={x + 8} y="58" width="80" height="14" rx="3" fill="#000" stroke={r.fildisi} strokeWidth="1" /><Rect x={x + 9} y="59" width={78 * oran} height="12" rx="2" fill={oran > 0.5 ? '#1E8A55' : oran > 0.25 ? '#B97A0B' : '#C2263C'} /><SayiYaz x={cx} y={69} t={t.can} f="#fff" b={11} />
      {Array.from({ length: t.birim }, (_, i) => <Rect key={`b${i}`} x={x + 10 + i * 12} y="76" width="9" height="7" rx="1.500" fill={r.cini} />)}{Array.from({ length: t.tuzak }, (_, i) => <Path key={`t${i}`} d={`M${x + 74 + i * 11} 83l4.500-8 4.500 8Z`} fill={r.nar} />)}
    </G>); };
  return <View {...GIZLI} style={{ alignItems: 'center', paddingVertical: 6 }}><Svg width={en} height={en * 0.42} viewBox="0 0 212 88">{taraf(b.taraflar[1], 0, true)}{taraf(b.taraflar[0], 116, false)}<Path d="M99 30 113 58M113 30 99 58" stroke={r.fildisi} strokeWidth="4" strokeLinecap="round" /></Svg></View>;
}

function Kelime({ b }) {
  const { r } = useTema();
  const { width } = useWindowDimensions();
  const en = Math.min(46, (Math.min(width, 700) - ARA.l * 2 - 24) / b.harfler.length - 4);
  return <View key={b.e} accessible {...etk(b.e)} style={{ backgroundColor: r.ortu, padding: 12, borderRadius: 4, flexDirection: 'row', justifyContent: 'center', gap: 4 }}>{b.harfler.map((h, i) => <View {...GIZLI} key={i} style={{ width: en, height: en * 1.35, borderRadius: en * 0.15, backgroundColor: h === '_' ? r.zemin : r.fildisi, borderWidth: h === '_' ? 2 : 0, borderColor: r.kenar, borderBottomWidth: 4, borderBottomColor: h === '_' ? r.kenar : r.fildisiKoyu, alignItems: 'center', justifyContent: 'center' }}><Yazi allowFontScaling={false} agirlik="agir" renk={r.murekkep} stil={{ fontSize: en * 0.62, lineHeight: en * 0.8 }}>{h === '_' ? '' : h}</Yazi></View>)}</View>;
}
function Harfler({ b, yap }) {
  const { r } = useTema();
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 5 }}>{b.ogeler.map((o) => { const v = o.v; return <Dokun key={o.id + o.e} yer={`h${o.id}`} accessible accessibilityRole={o.h ? 'button' : undefined} {...etk(o.e)} disabled={!o.h} onPress={() => yap(o.h)} style={({ pressed }) => ({ width: '12.7%', height: 48, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: v === 'var' ? r.cini : v === 'yok' ? r.zemin : r.fildisi, borderWidth: v === 'yok' ? 1 : 0, borderColor: r.kenar, borderBottomWidth: v === 'yok' ? 1 : 4, borderBottomColor: v === 'var' ? r.ciniKoyu : v === 'yok' ? r.kenar : r.fildisiKoyu, transform: [{ translateY: pressed ? 3 : 0 }] })}><Yazi {...GIZLI} allowFontScaling={false} agirlik="agir" renk={v === 'yok' ? r.soluk : r.murekkep} stil={{ fontSize: 21, textDecorationLine: v === 'yok' ? 'line-through' : 'none' }}>{o.harf}</Yazi></Dokun>; })}</View>;
}
const Soru = ({ b }) => { const { r } = useTema(); return <View style={{ backgroundColor: r.ortu, padding: ARA.l, borderRadius: 4, borderLeftWidth: 6, borderLeftColor: TUR_RENK.zeka }}><Yazi boy="orta" agirlik="kalin">{b.e}</Yazi></View>; };

// Ekran okuyucunun atladığı bölge: yalnız gösteren masa (yerdeki kart, zar, dizi). İçindeki bilgi durum satırında okunur.
const basilirMi = (x) => x.h || x.secenek;
export const sessizMi = (b) => !!b.masa && !b.coklu && (b.tur === 'zincir' || (b.tur === 'sira' && !b.ogeler.some(basilirMi)));

// Masa ekranın ortasını doldurur: kart ve taş oyunlarında örtü uzar, tahtalar boşluğun ortasında durur; elin hep alttadır
const ORTU = ['zincir', 'yol', 'kelime'], TAHTA = ['tahta', 'tavla', 'dort', 'mangala', 'kizma'];
export default function Bolge({ b, elSay, yap, sor, secim, setSecim, hamleNo, ek, tekBolge, izleyici, alan }) {
  const [acik, setAcik] = useState(!b.kapali);
  const okuyucu = useOkuyucu();
  const sessiz = !izleyici && sessizMi(b);
  const adsiz = tekBolge || sessiz || b.adsiz || ['yol', 'kizma', 'emlak', 'pist', 'uzay', 'duello', 'krallik', 'bogaz', 'sizma', 'kiyi', 'saha', 'halka'].includes(b.tur);
  if (b.gizleBos && !(b.ogeler || b.taslar).length) return null;
  const { olcek } = useTema();
  if (['uzay', 'duello', 'pist', 'krallik', 'bogaz', 'sizma', 'kiyi', 'saha', 'halka'].includes(b.tur) && alan && cizimBoy(alan, elSay || 0, olcek) < 30) return null; // küçük telefon, büyük yazı: yer kartlara kalır
  const T = { liste: Liste, tahta: Tahta, tavla: Tavla, dort: Dort, zincir: Zincir, perler: Perler, siralar: Siralar, mangala: Mangala, tombala: TombalaKart, yol: Yol, kizma: Kizma, emlak: Emlak, pist: Pist, uzay: Uzay, krallik: Krallik, bogaz: Bogaz, sizma: Sizma, kiyi: Kiyi, saha: Saha, halka: Halka, duello: Duello, kelime: Kelime, harfler: Harfler, soru: Soru }[b.tur];
  const { r } = useTema(), ortu = !izleyici && ((b.masa && !TAHTA.includes(b.tur)) || ORTU.includes(b.tur)), buyur = ortu || (!izleyici && !b.kapali && (TAHTA.includes(b.tur) || b.kolon));
  return (
    <View {...(sessiz ? GIZLI : null)} style={{ marginTop: ARA.m, ...(buyur ? { flexGrow: 1, justifyContent: 'center' } : {}), ...(ortu ? { backgroundColor: r.ortu, borderRadius: 4 } : {}) }}>
      {b.kapali ? <Tas e={b.ad} etiket={`${b.ad}, ${acik ? 'açık' : 'kapalı'}`} orta={false} bas={() => setAcik(!acik)} durum={{ expanded: acik }} stil={{ marginBottom: acik ? ARA.s : 0 }} /> : adsiz ? null : ortu ? <View style={{ position: 'absolute', left: ARA.m, top: ARA.s }}><BolgeAdi b={b} /></View> : <BolgeAdi b={b} />}
      {ortu && !adsiz ? <View style={{ height: 34 }} /> : null}
      {!acik ? null : T ? <T b={b} yap={yap} sor={sor} don={hamleNo} alan={alan} elSay={elSay || 0} /> : <Sira b={b} yap={yap} sor={sor} secim={secim} setSecim={setSecim} hamleNo={hamleNo} ek={ek} elSay={elSay || 0} />}
    </View>
  );
}
