// Emlak Turu: trenle Türkiye'yi dolaş, tapu al, rotanı tamamla, konaklama yeri kur, kira topla.
// Emlak alıp satma türünün bize özgü oyunu: tahta (36 durak, 7 rota), fiyatlar, kartlar, yapı basamakları ve kar kuralı bizim.
export const ROTA = ['Yayla yolu', 'Göl yolu', 'Taş evler yolu', 'Lezzet yolu', 'Tarih yolu', 'Deniz yolu', 'Büyük şehirler'];
export const YAPI = ['boş arsa', 'kamp', 'pansiyon', 'konak', 'saray']; // her basamak bir öncekinin yerine geçer
const YAPI_F = [60, 80, 110, 140, 170, 200, 240], KAT = [1, 5, 14, 28, 40];
const S = (ad, g, f) => ({ ad, tur: 'sehir', g, f, k: Math.round(f * 0.08) });
const U = (ad) => ({ ad, tur: 'ulasim', f: 220 });
const I = (ad) => ({ ad, tur: 'isletme', f: 170 });
const H = () => ({ ad: 'Yol haberi', tur: 'kart' });
export const DURAK = [
  { ad: 'Hareket garı', tur: 'bas' }, S('Kümbet', 0, 80), S('Uzungöl', 0, 90), H(), S('Ayder', 0, 110), U('Kars treni'), S('Eğirdir', 1, 130), S('Sapanca', 1, 130), S('Abant', 1, 150),
  { ad: 'Dağ geçidi', tur: 'gecit' }, S('Beypazarı', 2, 170), I('Rüzgâr santrali'), S('Safranbolu', 2, 180), S('Mardin', 2, 200), U('Van feribotu'), H(), S('Afyon', 3, 220), S('Gaziantep', 3, 240),
  { ad: 'Çay bahçesi', tur: 'cay' }, S('Hattuşa', 4, 260), S('Göbeklitepe', 4, 270), H(), S('Efes', 4, 290), U('Kapadokya balonu'), S('Amasra', 5, 310), S('Kaş', 5, 320), S('Bodrum', 5, 350),
  { ad: 'Kar fırtınası', tur: 'firtina' }, S('İzmir', 6, 380), I('Kaplıca'), H(), S('Ankara', 6, 400), U('Boğaz vapuru'), { ad: 'Köprü gişesi', tur: 'gise', f: 120 }, S('İstanbul', 6, 450), { ad: 'Seyir tepesi', tur: 'bos' },
];
const N = DURAK.length, GECIT = 9, KURTARMA = 75, YOL_PARASI = 200;
const satilik = (i) => DURAK[i].f && DURAK[i].tur !== 'gise';
const rotada = (g) => DURAK.map((_, i) => i).filter((i) => DURAK[i].g === g);
const tapular = (d, k) => DURAK.map((_, i) => i).filter((i) => d.sahip[i] === k);
const tamam = (d, i) => DURAK[i].tur === 'sehir' && rotada(DURAK[i].g).every((x) => d.sahip[x] === d.sahip[i]);
const yapili = (d, i) => DURAK[i].tur === 'sehir' && rotada(DURAK[i].g).some((x) => d.yapi[x]);
const ipotekF = (i) => DURAK[i].f / 2;
const faiz = (i) => Math.round(ipotekF(i) * 0.1);
const cozF = (i) => ipotekF(i) + faiz(i);
const turSay = (d, k, t) => tapular(d, k).filter((y) => DURAK[y].tur === t).length;
export function kira(d, i, zar) {
  const x = DURAK[i], s = d.sahip[i];
  if (x.tur === 'ulasim') return 30 * 2 ** (turSay(d, s, 'ulasim') - 1);
  if (x.tur === 'isletme') return zar * (turSay(d, s, 'isletme') === 2 ? 12 : 5);
  return x.k * (d.yapi[i] ? KAT[d.yapi[i]] : tamam(d, i) ? 2 : 1);
}
const servet = (d, k) => (d.batti[k] ? 0 : d.pul[k] + tapular(d, k).reduce((a, i) => a + (d.ipotek[i] ? ipotekF(i) : DURAK[i].f) + d.yapi[i] * (DURAK[i].tur === 'sehir' ? YAPI_F[DURAK[i].g] : 0), 0));
const oyunda = (d) => d.pul.map((_, i) => i).filter((i) => !d.batti[i]);
const para = (b, k, x) => { b.d.pul[k] += x; };
// Ödeme: kime < 0 → kasa. Para yetmezse eksiye düşer, borç kapanmadan oyun ilerlemez; alacaklı iflasta yalnız kalanı alır
function ode(b, k, x, kime = -1) { const d = b.d; d.pul[k] -= x; if (kime >= 0) d.pul[kime] += x; else if (b.ayar.cay === 'kumbara') d.kumbara += x; if (d.pul[k] < 0) d.alacak[k] = kime; }
function karda(b, k) { const d = b.d; d.yer[k] = GECIT; d.kar[k] = 3; d.tekrar = false; b.yap(k, 'kar fırtınasına yakalandı, Dağ geçidi durağında mahsur kaldı', 'ceza'); }
function ilerle(b, k, hedef) { const d = b.d; if (hedef < d.yer[k] || hedef === 0) { para(b, k, YOL_PARASI); b.yap(k, `Hareket garından ${YOL_PARASI} lira yol parası aldı`, 'pul'); } d.yer[k] = hedef; }
const digerleri = (d, k) => oyunda(d).filter((i) => i !== k);
// Yol haberi kartları: [metin, işlem]. Deste karışıktır, çekilen kart sona gider; Kar zinciri oyuncuda kalır
const KART = [
  ['Çektiğin gün batımı fotoğrafı takvime kapak oldu. 120 lira al', (b, k) => para(b, k, 120)],
  ['Trende unuttuğun şemsiyeyi getirene çikolata aldın. 30 lira öde', (b, k) => ode(b, k, 30)],
  ['Köy şenliğinde çuval yarışını kazandın. 60 lira al', (b, k) => para(b, k, 60)],
  ['Peynir festivaline katıldın, eve beş teker peynirle döndün. 90 lira öde', (b, k) => ode(b, k, 90)],
  ['Gezi günlüğün gazetede yayımlandı. 180 lira al', (b, k) => para(b, k, 180)],
  ['Termosun devrildi, vagonun koltuğunu temizlettin. 50 lira öde', (b, k) => ode(b, k, 50)],
  ['Yolculara saz çaldın, şapkana herkes 30 lira attı', (b, k) => digerleri(b.d, k).forEach((i) => ode(b, i, 30, k))],
  ['Vagondaki herkese simit ısmarladın. Oyunculara 20’şer lira öde', (b, k) => digerleri(b.d, k).forEach((i) => ode(b, k, 20, i))],
  ['Ekspres kalkıyor. Hareket garına git', (b, k) => { ilerle(b, k, 0); }],
  ['Yanlış perondan bindin. İki durak geri dön', (b, k) => { b.d.yer[k] = (b.d.yer[k] + N - 2) % N; return var_(b, k); }],
  ['Rehber seni en yakın ulaşım hattına götürüyor', (b, k) => { let i = b.d.yer[k]; do i = (i + 1) % N; while (DURAK[i].tur !== 'ulasim'); ilerle(b, k, i); return var_(b, k); }],
  ['Kuzenin Efes’te seni bekliyor. Oraya git', (b, k) => { ilerle(b, k, DURAK.findIndex((x) => x.ad === 'Efes')); return var_(b, k); }],
  ['Balıkçılar seni Amasra’ya çağırdı. Oraya git', (b, k) => { ilerle(b, k, DURAK.findIndex((x) => x.ad === 'Amasra')); return var_(b, k); }],
  ['Yollar kapandı', (b, k) => karda(b, k)],
  ['Kış hazırlığı: bütün konaklama yerlerinin çatısı elden geçti. Her basamak için 30 lira öde', (b, k) => { const n = tapular(b.d, k).reduce((a, i) => a + b.d.yapi[i], 0); if (n) ode(b, k, n * 30); }],
  ['Turizm ödülü sana verildi. Her tapun için 15 lira al', (b, k) => para(b, k, 15 * tapular(b.d, k).length)],
  ['Kayıp kediyi sahibine ulaştırdın. 80 lira al', (b, k) => para(b, k, 80)],
  ['Fazla bagaj ücreti çıktı. 70 lira öde', (b, k) => ode(b, k, 70)],
  ['Kar zinciri buldun. Mahsur kalınca kullanmak için sakla', (b, k) => { b.d.zincir[k]++; return 'kaldi'; }],
  ['Kamyoncu sana kar zincirini armağan etti. Mahsur kalınca kullanmak için sakla', (b, k) => { b.d.zincir[k]++; return 'kaldi'; }],
];
const ZINCIR = [18, 19];
// Durulan yerin işlemi. true dönerse oyuncunun kararı bekleniyor
function var_(b, k) {
  const d = b.d, i = d.yer[k], x = DURAK[i], zar = d.zar[0] + d.zar[1];
  if (satilik(i)) {
    const s = d.sahip[i];
    if (s === -1) {
      if (b.ayar.ilk === 'gez' && !d.tamTur[k]) { b.yap(k, `${x.ad} durağına geldi, ilk turda satış yok`, 'pul', `${x.ad} durağına geldin, ilk turda satış yok`); return false; }
      b.yap(k, `${x.ad} durağına geldi, satılık`, 'pul', `${x.ad} durağına geldin. Satılık, ${x.f} lira`); d.asama = 'al'; return true;
    }
    if (s === k) { b.yap(k, `kendi yeri olan ${x.ad} durağına geldi`, 'pul', `Kendi yerin olan ${x.ad} durağına geldin`); return false; }
    if (d.ipotek[i]) { b.yap(k, `${x.ad} durağına geldi, ipotekli olduğu için kira ödemedi`, 'pul'); return false; }
    if (d.kar[s] && b.ayar.karkira === 'yok') { b.yap(k, `${x.ad} durağına geldi, sahibi mahsur olduğu için kira ödemedi`, 'pul'); return false; }
    const t = kira(d, i, zar); b.yap(k, `${x.ad} durağında ${b.ad(s)} oyuncusuna ${t} lira kira ödedi`, 'teklif'); ode(b, k, t, s); return false;
  }
  if (x.tur === 'gise') { b.yap(k, `Köprü gişesinde ${x.f} lira ödedi`, 'yol'); ode(b, k, x.f); return false; }
  if (x.tur === 'firtina') { karda(b, k); return false; }
  if (x.tur === 'kart') { const n = d.deste.shift(), [m, f] = KART[n]; b.yap(k, 'yol haberi aldı', 'cek', undefined, 'diger'); b.yaz(`${m}.`); const y = f(b, k); if (y === 'kaldi') return false; d.deste.push(n); return y === true; }
  if (x.tur === 'cay' && d.kumbara) { b.yap(k, `Çay bahçesinde kumbaradaki ${d.kumbara} lirayı aldı`, 'pisti'); para(b, k, d.kumbara); d.kumbara = 0; return false; }
  if (x.tur === 'bas') { if (b.ayar.gar === 'cift') { para(b, k, YOL_PARASI); b.yap(k, `Hareket garında durup ${YOL_PARASI} lira daha aldı`, 'pul'); } else b.yap(k, 'Hareket garında durdu', 'pul'); return false; }
  b.yap(k, { gecit: 'Dağ geçidi durağında mola verdi', cay: 'Çay bahçesinde dinlendi', bos: 'Seyir tepesinde manzaraya baktı' }[x.tur], 'pul');
  return false;
}
const bitir = (b) => { const d = b.d; d.asama = 'at'; d.art = d.takas = null; b.bitir(d.pul.map((_, i) => servet(d, i)), { birim: 'lira', guc: d.pul.map((_, i) => (d.batti[i] ? d.cikis.indexOf(i) - b.n : servet(d, i))) }); };
// Durak işi bitti: önce borçlar, sonra iflastan kalan tapuların artırması, sonra sıradaki oyuncu
function kapat(b, k) {
  const d = b.d;
  for (let i = 0; i < b.n; i++) { const x = (k + i) % b.n; if (!d.batti[x] && d.pul[x] < 0) { d.asama = 'borc'; d.asil = k; d.sira = x; b.ozel(x, `${-d.pul[x]} lira borcun var.`, 'hata'); return; } }
  if (oyunda(d).length === 1) return bitir(b);
  while (d.kuyruk.length) if (artir(b, d.kuyruk.shift(), k)) return;
  d.asama = 'at'; d.takasHak = 3;
  if (d.tekrar && !d.batti[k] && !d.kar[k]) { d.sira = k; d.tekrar = false; return; }
  d.tekrar = false; d.cift = 0;
  let x = b.sonraki(k); while (d.batti[x]) x = b.sonraki(x);
  if (x <= k) { d.turu++; if (d.turu > (+b.ayar.tur || 200)) { b.yaz('Son tur da bitti, servetler sayılıyor.', 'elbitti'); return bitir(b); } }
  d.sira = x;
}
function artir(b, i, asil) {
  const d = b.d, l = oyunda(d).filter((y) => d.pul[y] >= 10); if (!l.length) return false;
  d.art = { i, x: 0, k: -1, kalan: l, asil }; d.asama = 'artirma';
  b.yaz(`${DURAK[i].ad} açık artırmada.`, 'ihale');
  d.sira = l.find((y) => y > asil) ?? l[0]; return true;
}
const tapuVer = (b, i, k) => { b.d.sahip[i] = k; };
const rotaSoz = (b, i) => { const d = b.d; if (tamam(d, i)) b.yap(d.sahip[i], `${ROTA[DURAK[i].g]} rotasını tamamladı`, 'pisti'); };
const yonetim = (d, k) => {
  const l = [];
  for (const i of tapular(d, k)) {
    const x = DURAK[i];
    if (tamam(d, i)) {
      const g = rotada(x.g), ev = g.map((y) => d.yapi[y]);
      if (!g.some((y) => d.ipotek[y]) && d.yapi[i] < 4 && d.yapi[i] === Math.min(...ev) && d.pul[k] >= YAPI_F[x.g]) l.push({ k: 'kur', i });
      if (d.yapi[i] && d.yapi[i] === Math.max(...ev)) l.push({ k: 'boz', i });
    }
    if (!d.ipotek[i] && !yapili(d, i)) l.push({ k: 'ipotek', i });
    if (d.ipotek[i] && d.pul[k] >= cozF(i)) l.push({ k: 'coz', i });
  }
  return l;
};
const paraYap = (d, k) => yonetim(d, k).filter((h) => h.k === 'boz' || h.k === 'ipotek');
// Takas: taslak d.takas = { a: öneren, b: karşısı, al: [], ver: [], para } ; para > 0 → öneren öder
const takasli = (d, k) => tapular(d, k).filter((i) => !yapili(d, i));
const faizler = (d, l) => l.reduce((a, i) => a + (d.ipotek[i] ? faiz(i) : 0), 0);
const takasOlur = (d, t) => (t.al.length || t.ver.length || t.zal || t.zver) && (t.al.length || t.zal || t.para < 0) && (t.ver.length || t.zver || t.para > 0) && d.pul[t.a] - t.para - faizler(d, t.al) >= 0 && d.pul[t.b] + t.para - faizler(d, t.ver) >= 0;
const ARTIS = [10, 50, 100, 500];
const say = (d, l, z) => [...l.map((i) => DURAK[i].ad + (d.ipotek[i] ? ' (ipotekli)' : '')), z && 'kar zinciri'].filter(Boolean);
const teklifMetni = (d, t, soran) => { // karşıdakinin gözünden: ne veriyor, ne alıyor
  const v = say(d, t.ver, t.zver), a = say(d, t.al, t.zal); if (t.para > 0) v.push(`${t.para} lira`); if (t.para < 0) a.push(`${-t.para} lira`);
  return soran ? [v, a] : `${v.join(', ')} karşılığında ${a.join(', ')}`;
};
const deger = (d, i, kim) => { const x = DURAK[i]; if (x.tur !== 'sehir') return x.f * (1 + 0.25 * turSay(d, kim, x.tur)); const g = rotada(x.g), n = g.filter((y) => y !== i && d.sahip[y] === kim).length; return x.f * (n === g.length - 1 ? 2.6 : n ? 1.4 : 1); };
const elDeger = (d, k, l) => { const s = d.sahip; const t = l.reduce((a, i) => a + deger({ ...d, sahip: s.map((y, j) => (l.includes(j) && j !== i ? k : y)) }, i, k) - (d.ipotek[i] ? cozF(i) : 0), 0); return t; };
export default {
  id: 'emlak', ad: 'Emlak Turu', tur: 'zar', ipucuYok: true, enAz: 2, enCok: 6, kisi: 4, sure: '45 dakika',
  ozet: 'Tapu al, rotanı tamamla, konaklama yeri kur, kira topla.',
  kurallar: [
    'Herkes aynı parayla başlar. İki zar atıp otuz altı duraklı yolda ilerlersin. Hareket garına her gelişinde ya da oradan geçişinde 200 lira yol parası alırsın.',
    'Çift atan durağının işini bitirince bir daha atar. Üst üste üçüncü çifti atan ilerlemez, karda mahsur kalır.',
    'Sahipsiz bir şehre, ulaşım hattına ya da işletmeye gelince fiyatını ödeyip tapusunu alabilirsin. Almazsan açık artırmaya çıkar; sen de katılabilirsin. En çok veren alır, kimse vermezse sahipsiz kalır.',
    'Başkasının yerine gelince kira ödersin. Yedi rota ve her rotada iki ya da üç şehir vardır. Rotanın bütün şehirleri aynı kişideyse boş arsaların kirası iki katına çıkar.',
    'Ulaşım hatlarının kirası sahibindeki hat sayısına göre 30, 60, 120, 240 liradır. İşletmede attığın zarın toplamının 5 katını, iki işletme de aynı kişideyse 12 katını ödersin.',
    'Rotası tamam olan sırası gelince, zar atmadan önce şehirlerini geliştirebilir: kamp, pansiyon, konak, saray. Her basamak kirayı artırır. Rota eşit gelişir: bir şehir ötekilerden en çok bir basamak önde olabilir. Bozulan basamak yarı fiyatına geri satılır.',
    'Yapısı olmayan rotadaki tapuyu ipotek edip fiyatının yarısını alabilirsin. İpotekli yerden kira alınmaz ve o rotaya yapı kurulmaz. Kaldırırken ipotek parasını yüzde onuyla geri ödersin.',
    'Zar atmadan önce başka bir oyuncuyla takas yapabilirsin: istediğin kadar tapu, para ve kar zinciri verip alabilirsin. Üstünde yapı olan rotanın tapuları takas edilmez. İpotekli tapuyu alan kasaya ipotek parasının yüzde onunu öder. Bir turda en çok üç teklif yapılır.',
    'Kar fırtınası durağına gelen ya da öyle bir haber alan Dağ geçidinde mahsur kalır. Çift atarak, 75 liraya yolu açtırarak ya da kar zinciriyle kurtulur. Üçüncü denemede de çift atamazsa 75 lirayı öder ve ilerler. Mahsur kalan kira almayı, artırmaya katılmayı sürdürür.',
    'Yol haberi durağında bir kart okunur ve hemen uygulanır. Kar zinciri kartı sende kalır, kullanılınca desteye döner.',
    'Borcunu ödeyemeyen önce yapı bozar ya da ipotek eder. Yine yetmezse iflas eder: borcu bir oyuncuyaysa her şeyi ona geçer, kasayaysa tapuları açık artırmaya çıkar.',
    'Son kalan kazanır. Tur sınırı dolunca serveti en yüksek olan kazanır; sınırsız oyunda bu 200. turdan sonra olur. Servet; para, tapuların fiyatı (ipotekliyse yarısı) ve yapıların kuruluş bedelidir.',
  ],
  cesitler: [
    ['Hazır tapular', 'Oyun başında herkese karışık iki ya da üç tapu bedava dağıtılır. Rotalar daha çabuk tamamlanır.'],
    ['Çay bahçesi kumbarası', 'Gişede, haberlerde ve kurtarmada kasaya ödenen paralar kumbarada birikir. Çay bahçesinde duran hepsini alır.'],
    ['İlk tur gezinti', 'Hareket garından bir kez geçmeyen oyuncu tapu alamaz.'],
    ['Artırmasız', 'Alınmayan yer satılmadan kalır.'],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Tur sınırı', v: '30', secenekler: [['15', '15 tur'], ['30', '30 tur'], ['50', '50 tur'], ['0', 'Yok']] },
    { id: 'para', ad: 'Başlangıç parası', v: '1800', secenekler: [['1200', '1200 lira'], ['1800', '1800 lira'], ['2500', '2500 lira']] },
    { id: 'hazir', ad: 'Hazır tapu', v: '0', secenekler: [['0', 'Yok'], ['2', 'Kişi başı 2'], ['3', 'Kişi başı 3']] },
    { id: 'art', ad: 'Açık artırma', v: 'var', secenekler: [['var', 'Var'], ['yok', 'Yok']] },
    { id: 'cay', ad: 'Çay bahçesi', v: 'mola', secenekler: [['mola', 'Yalnız mola'], ['kumbara', 'Kumbara']] },
    { id: 'gar', ad: 'Hareket garında durana', v: 'tek', secenekler: [['tek', '200 lira'], ['cift', '400 lira']] },
    { id: 'karkira', ad: 'Mahsur kalanın kirası', v: 'var', secenekler: [['var', 'Alır'], ['yok', 'Alamaz']] },
    { id: 'ilk', ad: 'İlk tur', v: 'serbest', secenekler: [['serbest', 'Satış serbest'], ['gez', 'Gezinti, satış yok']] },
  ],
  kur(b) {
    const s = () => b.m.koltuklar.map(() => 0), p = +b.ayar.para, d = b.d;
    Object.assign(d, { pul: s().map(() => p), yer: s(), kar: s(), zincir: s(), tamTur: s(), alacak: s().map(() => -1), batti: s().map(() => false), cikis: [], sahip: DURAK.map(() => -1), yapi: DURAK.map(() => 0), ipotek: DURAK.map(() => false), deste: b.karistir(KART.map((_, i) => i)), kuyruk: [], kumbara: 0, asama: 'at', cift: 0, tekrar: false, turu: 1, zar: [], takasHak: 3, sira: b.tam(b.n) });
    b.yaz(`Herkeste ${p} lira var. ${b.ad(d.sira)} başlıyor.`, 'dagit');
    if (+b.ayar.hazir) { const l = b.karistir(DURAK.map((_, i) => i).filter(satilik)); for (let k = 0; k < b.n; k++) { const x = l.splice(0, +b.ayar.hazir); x.forEach((i) => tapuVer(b, i, k)); b.yaz(`${b.ad(k)}: ${x.map((i) => DURAK[i].ad).join(', ')}.`, undefined, { [k]: `Hazır tapuların: ${x.map((i) => DURAK[i].ad).join(', ')}.` }); } }
  },
  hamleler(d, k, b) {
    if (d.asama === 'al') { const f = DURAK[d.yer[k]].f; return [...(d.pul[k] >= f ? [{ k: 'al' }] : paraYap(d, k)), { k: 'gec' }]; }
    if (d.asama === 'artirma') return [{ k: 'cekil' }, ...[10, 50, 100].map((x) => d.art.x + x).filter((x) => x <= d.pul[k]).map((x) => ({ k: 'ver', x }))];
    if (d.asama === 'cevap') return [{ k: 'kabul' }, { k: 'red' }, ...(d.takas.karsi ? [] : [{ k: 'karsi' }])];
    if (d.asama === 'borc') { const l = paraYap(d, k); return l.length ? l : [{ k: 'iflas' }]; }
    if (d.asama === 'takas') {
      const t = d.takas, l = [{ k: 'vazgec' }];
      if (takasOlur(d, t)) l.push({ k: 'sun' });
      for (const y of ['al', 'ver']) takasli(d, y === 'al' ? t.b : t.a).forEach((i) => l.push({ k: y + 'dir', i }));
      if (d.zincir[t.a]) l.push({ k: 'zver' }); if (d.zincir[t.b]) l.push({ k: 'zal' });
      ARTIS.forEach((x) => { if (t.para + x <= d.pul[t.a]) l.push({ k: 'para', x }); if (-(t.para - x) <= d.pul[t.b]) l.push({ k: 'para', x: -x }); });
      return l;
    }
    const l = [{ k: 'at' }];
    if (d.kar[k]) { if (d.pul[k] >= KURTARMA) l.push({ k: 'actir' }); if (d.zincir[k]) l.push({ k: 'zincir' }); }
    l.push(...yonetim(d, k));
    if (d.takasHak > 0) digerleri(d, k).forEach((kime) => { if (tapular(d, k).length || tapular(d, kime).length || d.zincir[k] || d.zincir[kime]) l.push({ k: 'takas', kime }); });
    return l;
  },
  // Bilgisayar takası tek adımda sunar; insan ekranda adım adım kurar
  dogrula(b, k, h) {
    const d = b.d; if (h.k !== 'hazirTakas') return undefined;
    const t = h.t; if (d.asama !== 'at' || d.takasHak < 1 || !t || t.a !== k || !digerleri(d, k).includes(t.b) || !Array.isArray(t.al) || !Array.isArray(t.ver) || !Number.isInteger(t.para) || t.zal || t.zver) return 'Bu takas yapılamaz.';
    const uy = (l, kim) => new Set(l).size === l.length && l.every((i) => takasli(d, kim).includes(i));
    return uy(t.al, t.b) && uy(t.ver, t.a) && takasOlur(d, t) ? '' : 'Bu takas yapılamaz.';
  },
  oyna(b, k, h) {
    const d = b.d;
    const sun = () => { const t = d.takas; if (!t.karsi) d.takasHak--; d.asama = 'cevap'; d.sira = t.b; b.yap(k, `${b.ad(t.b)} oyuncusuna takas önerdi: ${teklifMetni(d, t)}`, 'teklif', `${b.ad(t.b)} oyuncusuna takas önerdin: ${teklifMetni(d, t)}`); };
    switch (h.k) {
      case 'at': {
        const x = b.tam(6) + 1, y = b.tam(6) + 1; d.zar = [x, y];
        b.yap(k, x === y ? `${x} ${y}, çift attı` : `${x} ${y} attı`, 'zar');
        if (d.kar[k]) {
          if (x === y) { d.kar[k] = 0; b.yap(k, 'karı aştı, yola çıktı', 'topla'); } else if (--d.kar[k] === 0) { ode(b, k, KURTARMA); b.yap(k, `yolu açtırmak için ${KURTARMA} lira ödedi`, 'topla'); } else { b.yap(k, 'karda beklemeyi sürdürdü', 'pas'); return kapat(b, k); }
        } else if (x === y) { if (++d.cift === 3) { karda(b, k); return kapat(b, k); } d.tekrar = true; }
        const yeni = (d.yer[k] + x + y) % N; if (yeni < d.yer[k]) d.tamTur[k] = 1;
        ilerle(b, k, yeni);
        if (var_(b, k) !== true) kapat(b, k);
        return;
      }
      case 'actir': ode(b, k, KURTARMA); d.kar[k] = 0; b.yap(k, `${KURTARMA} liraya yolu açtırdı`, 'topla'); return;
      case 'zincir': { d.zincir[k]--; d.kar[k] = 0; const z = ZINCIR.find((i) => !d.deste.includes(i)); d.deste.push(z); b.yap(k, 'kar zinciriyle kurtuldu', 'topla'); return; }
      case 'al': { const i = d.yer[k]; d.pul[k] -= DURAK[i].f; tapuVer(b, i, k); b.yap(k, `${DURAK[i].ad} tapusunu ${DURAK[i].f} liraya aldı`, 'tas'); rotaSoz(b, i); return kapat(b, k); }
      case 'gec': if (b.ayar.art === 'yok') { b.yap(k, 'satın almadı', 'pas'); return kapat(b, k); } b.yap(k, 'satın almadı', 'pas', undefined, true); if (!artir(b, d.yer[k], k)) kapat(b, k); return;
      case 'ver': case 'cekil': {
        const a = d.art, yer = a.kalan.indexOf(k), sonra = a.kalan[(yer + 1) % a.kalan.length];
        if (h.k === 'ver') { a.x = h.x; a.k = k; b.yap(k, `${h.x} lira verdi`, 'tekkart'); } else { a.kalan.splice(yer, 1); b.yap(k, 'artırmadan çekildi', 'pas'); }
        a.kalan = a.kalan.filter((y) => y === a.k || d.pul[y] >= a.x + 10);
        if (!a.kalan.length || (a.kalan.length === 1 && a.k === a.kalan[0])) {
          if (a.k >= 0) { d.pul[a.k] -= a.x; tapuVer(b, a.i, a.k); b.yap(a.k, `${DURAK[a.i].ad} tapusunu ${a.x} liraya aldı`, 'ihale'); rotaSoz(b, a.i); } else b.yaz(`${DURAK[a.i].ad} satılmadı.`, 'pas');
          d.art = null; return kapat(b, a.asil);
        }
        d.sira = a.kalan.includes(sonra) ? sonra : a.kalan.find((y) => y > k) ?? a.kalan[0];
        if (d.sira === a.k) d.sira = a.kalan[(a.kalan.indexOf(a.k) + 1) % a.kalan.length];
        return;
      }
      case 'takas': d.takas = { a: k, b: h.kime, al: [], ver: [], para: 0, zal: 0, zver: 0, asil: k }; d.asama = 'takas'; return;
      case 'hazirTakas': d.takas = { ...h.t, zal: 0, zver: 0, asil: k }; return sun();
      case 'aldir': case 'verdir': { const l = d.takas[h.k === 'aldir' ? 'al' : 'ver'], y = l.indexOf(h.i); if (y < 0) l.push(h.i); else l.splice(y, 1); return; }
      case 'zal': case 'zver': d.takas[h.k] = d.takas[h.k] ? 0 : 1; return;
      case 'para': d.takas.para += h.x; return;
      case 'vazgec': { const t = d.takas; d.takas = null; d.asama = 'at'; d.sira = t.asil; if (t.karsi) b.yap(k, 'takastan vazgeçti', 'pas'); return; }
      case 'sun': return sun();
      case 'karsi': { const t = d.takas; d.takas = { a: k, b: t.a, al: [...t.ver], ver: [...t.al], para: -t.para, zal: t.zver, zver: t.zal, asil: t.asil, karsi: true }; d.asama = 'takas'; b.yap(k, 'karşı teklif hazırlamaya başladı', 'teklif'); return; }
      case 'red': { const t = d.takas; b.yap(k, 'takası kabul etmedi', 'pas'); d.takas = null; d.asama = 'at'; d.sira = t.asil; return; }
      case 'kabul': {
        const t = d.takas; b.yap(k, 'takası kabul etti', 'secildi');
        d.pul[t.a] -= t.para + faizler(d, t.al); d.pul[t.b] += t.para - faizler(d, t.ver);
        t.al.forEach((i) => tapuVer(b, i, t.a)); t.ver.forEach((i) => tapuVer(b, i, t.b));
        if (t.zal) { d.zincir[t.b]--; d.zincir[t.a]++; } if (t.zver) { d.zincir[t.a]--; d.zincir[t.b]++; }
        const g = new Set(); [...t.al, ...t.ver].forEach((i) => { if (!g.has(DURAK[i].g)) rotaSoz(b, i); g.add(DURAK[i].g); });
        d.takas = null; d.asama = 'at'; d.sira = t.asil; return;
      }
      case 'iflas': {
        const c = d.alacak[k], l = tapular(d, k); d.batti[k] = true; d.cikis.push(k); d.kar[k] = 0;
        if (c >= 0 && !d.batti[c]) { para(b, c, d.pul[k]); l.forEach((i) => tapuVer(b, i, c)); d.zincir[c] += d.zincir[k]; b.yap(k, `iflas etti, ${l.length ? 'tapuları' : 'kalan parası'} ${b.ad(c)} oyuncusuna geçti`, 'batti', `İflas ettin, ${l.length ? 'tapuların' : 'kalan paran'} ${b.ad(c)} oyuncusuna geçti`); } else {
          l.forEach((i) => { d.sahip[i] = -1; d.ipotek[i] = false; }); if (oyunda(d).length > 1 && b.ayar.art !== 'yok') d.kuyruk.push(...l);
          for (let z = 0; z < d.zincir[k]; z++) d.deste.push(ZINCIR.find((i) => !d.deste.includes(i))); b.yap(k, 'iflas etti', 'batti');
        }
        d.pul[k] = 0; d.zincir[k] = 0; return kapat(b, d.asil);
      }
      default:
    }
    const x = DURAK[h.i];
    if (h.k === 'kur') { d.pul[k] -= YAPI_F[x.g]; d.yapi[h.i]++; b.yap(k, `${x.ad} şehrine ${YAPI[d.yapi[h.i]]} kurdu`, 'dus'); }
    if (h.k === 'boz') { para(b, k, YAPI_F[x.g] / 2); d.yapi[h.i]--; b.yap(k, `${x.ad} şehrindeki ${YAPI[d.yapi[h.i] + 1]} yapısını bozup ${YAPI_F[x.g] / 2} lira aldı`, 'saldiri'); }
    if (h.k === 'ipotek') { para(b, k, ipotekF(h.i)); d.ipotek[h.i] = true; b.yap(k, `${x.ad} tapusunu ipotek edip ${ipotekF(h.i)} lira aldı`, 'kart'); }
    if (h.k === 'coz') { d.pul[k] -= cozF(h.i); d.ipotek[h.i] = false; b.yap(k, `${x.ad} ipoteğini kaldırdı`, 'kart'); }
    if (d.asama === 'borc' && d.pul[k] >= 0) kapat(b, d.asil);
  },
  bot(b, k, z) {
    const d = b.d, l = this.hamleler(d, k, b), bul = (a) => l.find((h) => h.k === a), acikYapi = z < 2 ? 0 : Math.max(0, ...digerleri(d, k).flatMap((r) => tapular(d, r).filter((i) => d.yapi[i]).map((i) => kira(d, i, 7)))), yedek = z < 2 ? [350, 220][z] : Math.min(420, 160 + acikYapi * 0.35);
    const paraBul = () => l.filter((h) => h.k === 'ipotek').sort((x, y) => tamam(d, x.i) - tamam(d, y.i) || DURAK[x.i].f - DURAK[y.i].f)[0] || l.find((h) => h.k === 'boz');
    if (d.asama === 'al') { const i = d.yer[k], f = DURAK[i].f, v = deger(d, i, k); if (bul('al')) return d.pul[k] - f >= yedek * (v > f * 2 ? 0 : 0.5) ? bul('al') : { k: 'gec' }; const p = z && v > f * 2 && paraYap(d, k).filter((h) => h.k === 'ipotek' && !tamam(d, h.i)); return p && p.length && d.pul[k] + p.reduce((a, h) => a + ipotekF(h.i), 0) >= f ? p[0] : { k: 'gec' }; }
    if (d.asama === 'artirma') { const ust = Math.max(deger(d, d.art.i, k) * [0.55, 0.8, 0.95][z], ...(z === 2 ? digerleri(d, k).map((r) => deger(d, d.art.i, r) * 0.55) : [])); const v = l.filter((h) => h.k === 'ver' && h.x <= ust && d.pul[k] - h.x >= 60); return v.length ? v[v.length > 1 && v[1].x < ust * 0.6 ? 1 : 0] : { k: 'cekil' }; }
    if (d.asama === 'cevap') { const t = d.takas, ver = [...t.al], al = [...t.ver], karli = elDeger(d, k, al) + t.para + (t.zver - t.zal) * 50, zarar = elDeger({ ...d, sahip: d.sahip.map((s, i) => (ver.includes(i) ? -1 : s)) }, k, ver), tehdit = elDeger(d, t.a, ver) - ver.reduce((a, i) => a + DURAK[i].f, 0); return { k: karli > zarar * [1, 1.08, 1.15][z] + Math.max(0, tehdit) * [0.1, 0.3, 0.4][z] ? 'kabul' : 'red' }; }
    if (d.asama === 'borc') return paraBul() || l[0];
    if (d.asama === 'takas') return { k: 'vazgec' };
    if (d.kar[k]) { const acik = DURAK.some((_, i) => satilik(i) && d.sahip[i] < 0); if (acik || z === 0) { if (bul('zincir')) return bul('zincir'); if (bul('actir') && d.pul[k] > yedek + 100) return bul('actir'); } }
    const kur = l.filter((h) => h.k === 'kur' && d.pul[k] - YAPI_F[DURAK[h.i].g] >= yedek).sort((x, y) => DURAK[y.i].f - DURAK[x.i].f); if (kur.length) return kur[0];
    const coz = l.filter((h) => h.k === 'coz' && d.pul[k] - cozF(h.i) >= yedek * 2)[0]; if (coz) return coz;
    if (z && d.takasHak === 3 && b.r() < 0.45) {
      for (const g of b.karistir([0, 1, 2, 3, 4, 5, 6])) {
        const e = rotada(g).filter((i) => d.sahip[i] !== k); if (e.length !== 1 || d.sahip[e[0]] < 0 || !takasli(d, d.sahip[e[0]]).includes(e[0])) continue;
        const i = e[0], s = d.sahip[i], ist = deger(d, i, k), pay = d.pul[k] - yedek;
        // Ona yarayan bir tapu artı fark, yoksa yalnız para
        const v = takasli(d, k).filter((y) => DURAK[y].g !== g && !d.ipotek[y]).sort((x, y) => deger(d, y, s) / deger(d, y, k) - deger(d, x, s) / deger(d, x, k))[0];
        const gerek = (deger(d, i, s) + (ist - DURAK[i].f) * 0.4) * 1.2, fark = Math.ceil((gerek - (v === undefined ? 0 : deger(d, v, s))) / 10) * 10;
        const t = { a: k, b: s, al: [i], ver: v === undefined ? [] : [v], para: v === undefined ? fark : Math.max(0, fark) };
        if (t.para <= pay && t.para + (v === undefined ? 0 : deger(d, v, k)) < ist * 1.15 && takasOlur(d, t) && !(v !== undefined && deger(d, v, s) > DURAK[v].f * 2 && z === 2 && b.r() < 0.5)) return { k: 'hazirTakas', t };
      }
    }
    return { k: 'at' };
  },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? this.hamleler(d, k, b) : [], bul = (a) => l.find((h) => h.k === a), i = d.yer[k], ey = [], bol = [];
    const tapuSoz = (y) => { const x = DURAK[y]; return [x.tur === 'sehir' ? ROTA[x.g] : x.tur === 'ulasim' ? 'ulaşım' : 'işletme', d.yapi[y] ? YAPI[d.yapi[y]] : tamam(d, y) ? 'rota tamam' : '', d.sahip[y] < 0 ? `satılık ${x.f}` : d.ipotek[y] ? 'ipotekli' : x.tur === 'isletme' ? `kira zarın ${turSay(d, d.sahip[y], 'isletme') === 2 ? 12 : 5} katı` : `kira ${kira(d, y, 7)}`].filter(Boolean).join(', '); };
    let durum = `${DURAK[i].ad}, ${d.pul[k]} liran var` + (d.kar[k] ? `. Karda mahsursun, ${d.kar[k]} deneme hakkın kaldı` : ''), kisa = `${DURAK[i].ad}, ${d.pul[k]} lira` + (d.kar[k] ? ', karda mahsursun' : '');
    if (d.batti[k]) durum = 'İflas ettin, oyunu izliyorsun';
    if (d.asama === 'al' && benim) { durum = `${DURAK[i].ad} satılık, ${DURAK[i].f} lira. ${rotaBilgi(d, i, k)}. ${d.pul[k]} liran var`; kisa = ''; }
    if (d.asama === 'artirma') { durum = `${DURAK[d.art.i].ad} artırmada, fiyatı ${DURAK[d.art.i].f}. ` + (d.art.k >= 0 ? `${d.art.k === k ? 'Sen' : b.ad(d.art.k)} ${d.art.x} lira verdi${d.art.k === k ? 'n' : ''}` : 'Henüz veren yok') + `. ${rotaBilgi(d, d.art.i, k)}. ${d.pul[k]} liran var`; kisa = d.art.k >= 0 ? `${DURAK[d.art.i].ad}, ${d.art.x} lira` : ''; }
    if (d.asama === 'cevap') { const [v, a] = teklifMetni(d, d.takas, true), t = d.takas; durum = t.b === k ? `${b.ad(t.a)} takas öneriyor. Alırsın: ${v.join(', ')}. Verirsin: ${a.join(', ')}` : `${b.ad(t.b)} takas teklifini düşünüyor`; kisa = ''; }
    if (d.asama === 'takas') { const [v, a] = teklifMetni(d, d.takas, true); durum = benim ? `Verirsin: ${v.join(', ') || 'yok'}. Alırsın: ${a.join(', ') || 'yok'}` : `${b.ad(d.takas.a)} takas hazırlıyor`; kisa = durum; }
    if (d.asama === 'borc') { durum = benim ? `${-d.pul[k]} lira borcun var. ${bul('iflas') ? 'Satacak bir şeyin kalmadı' : 'Yapı boz ya da ipotek et'}` : `${b.ad(d.sira)} borcunu ödemeye çalışıyor`; kisa = benim ? durum : ''; }
    const ekle = (a, e, o) => { const h = bul(a); if (h) ey.push({ e, h, ...o }); };
    ekle('gec', b.ayar.art === 'yok' ? 'Alma' : 'Artırmaya çıkar'); ekle('al', `Al, ${DURAK[i].f} lira`, { ana: true });
    ekle('cekil', 'Çekil'); l.filter((h) => h.k === 'ver').forEach((h) => ey.push({ e: `${h.x} lira ver`, h }));
    ekle('karsi', 'Karşı teklif'); ekle('red', 'Reddet'); ekle('kabul', 'Kabul et'); ekle('iflas', 'İflas et');
    ekle('vazgec', 'Takastan vazgeç');
    const pr = l.filter((h) => h.k === 'para'), tk = d.takas;
    if (pr.length) { const v = pr.filter((h) => h.x > 0), a = pr.filter((h) => h.x < 0); if (v.length) ey.push({ e: 'Para ekle', soru: 'Teklife ne kadar ekleyeceksin?', secenek: v.map((h) => ({ e: `${h.x} lira ${tk.para < 0 ? 'daha az iste' : 'ver'}`, h })) }); if (a.length) ey.push({ e: 'Para iste', soru: 'Ne kadar isteyeceksin?', secenek: a.map((h) => ({ e: `${-h.x} lira ${tk.para > 0 ? 'daha az ver' : 'iste'}`, h })) }); }
    ekle('sun', 'Teklifi sun', { ana: true });
    ekle('actir', `Yolu açtır, ${KURTARMA} lira`); ekle('zincir', 'Kar zinciri kullan');
    const ta = l.filter((h) => h.k === 'takas'); if (ta.length) ey.push({ e: 'Takas', soru: 'Kiminle takas?', secenek: ta.map((h) => ({ e: `${b.ad(h.kime)}, ${tapular(d, h.kime).length} tapu`, h })) });
    ekle('at', 'Zar at', { ana: true });
    const isim = { kur: (h) => `${YAPI[d.yapi[h.i] + 1]} kur, ${YAPI_F[DURAK[h.i].g]} lira`, boz: (h) => `${YAPI[d.yapi[h.i]]} yapısını boz, ${YAPI_F[DURAK[h.i].g] / 2} lira al`, ipotek: (h) => `İpotek et, ${ipotekF(h.i)} lira al`, coz: (h) => `İpoteği kaldır, ${cozF(h.i)} lira` };
    const buyuk = (s) => s[0].toLocaleUpperCase('tr') + s.slice(1), sirala = (a) => a.sort((x, y) => (DURAK[x].g ?? 9) - (DURAK[y].g ?? 9) || x - y);
    const satir = (y, x) => ({ id: y, e: DURAK[y].ad, grup: DURAK[y].g, ...x });
    if (d.asama === 'takas' && benim) {
      const t = tk, sec = (kim, yon) => [...sirala(takasli(d, kim)).map((y) => ({ ...satir(y), e: `${t[yon].includes(y) ? 'Seçili, ' : ''}${DURAK[y].ad}`, deger: tapuSoz(y), h: { k: yon + 'dir', i: y } })), ...(d.zincir[kim] ? [{ id: 'z', e: `${t['z' + yon] ? 'Seçili, ' : ''}Kar zinciri`, h: { k: 'z' + yon } }] : [])];
      bol.push({ ad: 'Senden', no: 'ver', tur: 'liste', bos: 'Verebileceğin tapu yok', ogeler: sec(t.a, 'ver') }, { ad: `Ondan: ${b.ad(t.b)}`, no: 'al', tur: 'liste', bos: 'Alabileceğin tapu yok', ogeler: sec(t.b, 'al') });
    } else {
      bol.push({ ad: 'Tahta', tur: 'emlak', masa: true, zar: d.zar, yazi: d.sira >= 0 ? DURAK[d.yer[d.sira]].ad : '', kareler: DURAK.map((x, y) => ({ g: x.g ?? -1, tur: x.tur, s: d.sahip[y], ev: d.yapi[y], ip: d.ipotek[y] })), yerler: d.yer.map((y, x) => (d.batti[x] ? -1 : y)), ben: k });
      const borc = d.asama === 'borc' && benim;
      bol.push({ ad: `Tapuların, ${tapular(d, k).length}`, no: borc ? 'borc' : 'benim', tur: 'liste', kapali: !borc, bos: 'Henüz tapun yok', ogeler: sirala(tapular(d, k)).map((y) => { const s = l.filter((h) => h.i === y && isim[h.k]).map((h) => ({ e: buyuk(isim[h.k](h)), h })); return satir(y, { deger: tapuSoz(y), secenek: s.length ? s : undefined, soru: `${DURAK[y].ad}. ${tapuKart(y)}` }); }) });
      bol.push({ ad: 'Bütün duraklar', no: 'yol', tur: 'liste', kapali: true, ogeler: DURAK.map((x, y) => ({ id: y, e: `${y + 1}. ${x.ad}`, grup: x.g, deger: [satilik(y) ? (d.sahip[y] < 0 ? `satılık ${x.f} lira. ${tapuKart(y)}` : tapuSoz(y)) : { bas: '200 lira yol parası', gecit: 'mola, mahsur kalanların yeri', cay: b.ayar.cay === 'kumbara' ? `kumbarada ${d.kumbara} lira` : 'mola', firtina: 'Dağ geçidine gönderir', gise: '120 lira ödenir', kart: 'kart okunur', bos: 'mola' }[x.tur], d.sahip[y] >= 0 ? (d.sahip[y] === k ? 'senin' : `sahibi ${b.ad(d.sahip[y])}`) : '', d.yer.map((q, o) => (q === y && !d.batti[o] ? (o === k ? 'sen buradasın' : `${b.ad(o)} burada`) : '')).filter(Boolean).join(', ')].filter(Boolean).join(', ') })) });
    }
    return {
      durum, kisa: d.batti[k] ? '' : kisa, eylemler: ey, bolgeler: bol,
      oyuncular: d.pul.map((p, x) => (d.batti[x] ? 'iflas etti' : `${p} lira, ${DURAK[d.yer[x]].ad}, ${tapular(d, x).length} tapu` + (d.kar[x] ? ', karda mahsur' : '') + (d.zincir[x] ? ', kar zinciri var' : ''))),
      bilgi: `${d.turu}. tur` + (+b.ayar.tur ? `, sınır ${b.ayar.tur}.` : '.'),
    };
  },
};
// Almaya değer mi: rotanın adı ve kimde ne kadarı olduğu
function rotaBilgi(d, i, k) {
  const x = DURAK[i], l = (x.tur === 'sehir' ? rotada(x.g) : DURAK.map((_, y) => y).filter((y) => DURAK[y].tur === x.tur)).filter((y) => y !== i), s = l.filter((y) => d.sahip[y] === k).length;
  return `${x.tur === 'sehir' ? `${ROTA[x.g]}, kira ${x.k}` : x.tur === 'ulasim' ? 'Ulaşım hattı' : 'İşletme'}` + (s ? `, öteki ${l.length} yerden ${s} tanesi sende` : '');
}
// Tapunun üstünde yazanlar: basamak basamak kira ve kuruluş bedeli
function tapuKart(i) {
  const x = DURAK[i];
  if (x.tur === 'ulasim') return 'Kira 30 lira, her yeni hat ikiye katlar';
  if (x.tur === 'isletme') return 'Kira zarın 5 katı, iki işletmeyle 12 katı';
  return `${ROTA[x.g]}, kira ${x.k}. ${KAT.slice(1).map((c, j) => `${YAPI[j + 1][0].toLocaleUpperCase('tr')}${YAPI[j + 1].slice(1)} ${x.k * c}`).join(', ')}. Basamağı ${YAPI_F[x.g]} lira`;
}
