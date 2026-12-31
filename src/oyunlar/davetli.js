// Son Davetli: gerçek zamanlı gizli rol oyunu, 4 ile 8 kişi. Motor davetlisim.js, veriler ve sözler davetliveri.js, şartname belgeler/SON-DAVETLI*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Oyuncuya yalnız kendi gördüğü gider (goster); izleyici hiçbir gizli şey duymaz. Benim yorumlarım davetlisim.js başında; zorluk ayarı yok (botun gücü gizlidir).
import { DUYURU, GOREV, HIRSIZG, ISLEV, IZ, KARAG, KONUKG, ODA, ROL, TARAF } from './davetliveri';
import { adim, bot as botOyna, DT, girdi, goster, kur, taraf } from './davetlisim';
const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const SON = { temiz: 'Katil ekibi konaktan temizlendi', gorev: 'Görevler bitti, çıkış açıldı, polis yolda', gun: 'Gün ağardı, polis konağa ulaştı', cogunluk: 'Konak katillerin eline geçti', sabotaj: 'Elektrik, telefon ve kapı aynı anda kesildi, konak katillerin oldu', atildi: 'Kışkırtıcı kendini attırdı', kacti: 'Kasa Hırsızı mücevherlerle kaçtı', intikam: 'İntikamcı hedefine ulaştı' };
const IZLE = new Set(['toplanti', 'soz', 'atildi', 'berabere', 'devam', 'elektrik', 'isik', 'camkirildi', 'telkesik', 'telacik', 'kapikapali', 'kapiacik', 'guclu', 'mucevher']);
function bitti(b) {
  const d = b.d, c = d.c, { w, neden, kim } = c.bitti, ka = c.O.map((o, k) => (w === 'u' ? k === kim : taraf(o) === w));
  b.yaz(`${SON[neden]}. ${sure(c.t)} sürdü, ${c.ist.top} toplantı, ${c.ist.olu} ölü.`, w === 'k' ? 'snkazank' : w === 'c' ? 'snkazanc' : 'snkazanu'); d.asama = 'bitti'; delete d.c;
  b.bitir(ka.map((x) => (x ? 1 : 0)), { takim: true, notlar: c.O.map((o) => { const a = ROL[o.ilkRol][0].toLocaleLowerCase('tr'), z = ROL[o.r][0].toLocaleLowerCase('tr'); return a === z ? z : `${a}, sonra ${z}`; }) });
}
const isler = (l) => l.map((g) => `${GOREV[g][1]}, ${ODA[GOREV[g][0]].ad}`).join('. ');
export default {
  id: 'davetli', ad: 'Son Davetli', surum: 29, tur: 'zar', ipucuYok: true, enAz: 4, enCok: 8, kisi: 6, sure: '5 dakika', canliAra: 200,
  ozet: 'Gerçek zamanlı gizli rol oyunu. Fırtınalı konakta görevlerini yap, sesleri ve izleri topla, katili oylamayla bul. Katil sensen yakalanma.',
  kurallar: [
    'Herkese gizli bir rol gelir: konuk, katil ekibi ya da bağımsız. Dört ile altı kişide bir katil, yedi ve sekiz kişide bir katil ve bir suç ortağı vardır. Katil ekibi birbirini bilir.',
    'Konuklar ortak görevleri bitirince ya da katil ekibini oylamayla atınca kazanır. Katiller sayıca konaktakilerin yarısına ulaşınca ya da elektrik, telefon ve kapı aynı anda kesikken kazanır. Bağımsızın kendi hedefi vardır, tek başına kazanır.',
    'Konakta 8 oda var. Odalar arası yürümek 3 ile 4 saniye sürer. Her odada üç işlev, üstünde de sırayla gelen gizli görevlerin var. Görev düğmesi seni görevin odasına götürür, oradaysan işi başlatır.',
    'Bir odadakiler birbirini, üstlerindeki izleri ve ne yaptıklarını görür. Girene ve çıkana dikkat et: yan odadan gelen ses hangi işin yapıldığını söyler ama kimin yaptığını söylemez.',
    'Karanlıkta kimse tanınmaz, yalnız kaç kişi olduğu bilinir. Elektrik Mahzen\'den kesilir ve oradan açılır, kendiliğinden 20 saniyede gelir.',
    `İzler: ${IZ.camur} Kış Bahçesi'nden geçende, ${IZ.kul} şömineyi ya da yanan defteri kullananda, ${IZ.badem} zehir hazırlayanda, ${IZ.barut} tabanca kullananda 40 saniye kalır.`,
    'Baş Katil aynı odadaki kişiyi bıçakla, tabancayla ya da zehirle öldürür. Bıçak sessizdir, tabanca yan odalardan duyulur, zehir 12 saniye sonra öldürür. Odadaki öbür kişiler katili görür.',
    'Cesedi bulan bildirirse toplantı başlar. Saat Kulesi\'nin çanı da oyunda bir kez herkesi toplar. Toplantı en çok 45 saniyedir, herkes oy verince biter.',
    'Toplantıda en çok üç söz söyleyebilirsin: nerede olduğun, kimi nerede gördüğün, kimde iz gördüğün, kimden şüphelendiğin. Boş oy en çoksa ya da oylar eşitse kimse atılmaz. Atılanın rolü açıklanır.',
    'Ölen ve atılan konuk hayalet olur, bir görevini daha bitirebilir ama konuşamaz ve oy veremez.',
    'Baş Katil atılırsa suç ortağı onun yerine geçer. İntikamcının hedefi başkasının elinden ölürse intikamcı Kışkırtıcı olur.',
    'Bağlantısı kopan ya da uygulamadan çıkan oyuncunun yerine dönene kadar bot oynar.',
  ],
  cesitler: [...Object.values(ROL).map((r) => [`${r[0]}, ${TARAF[r[1]].toLocaleLowerCase('tr')}`, `${r[2] ? `${r[2]}: ` : ''}${r[4]}${r[3] > 5 ? `. ${r[3]} saniyede bir` : ''}.`]), ...ODA.map((o) => [o.ad, `${o.f.map((f) => `${ISLEV[f][0]}: ${ISLEV[f][4]}`).join('. ')}.`]), ['Konuk görevleri', `${isler(KONUKG)}.`], ['Katil ve bağımsız görevleri', `${isler(KARAG)}.`], ['Kasa Hırsızı görevleri', `${isler(HIRSIZG)}.`]],
  ayarlar: [{ id: 'ucuncu', ad: 'Bağımsız roller', v: 'evet', secenekler: [['evet', 'Var'], ['hayir', 'Yok']] }],
  kur(b) { Object.assign(b.d, { asama: 'oyun', sira: -1 }); b.d.c = kur({ tohum: Math.floor(b.r() * 4294967296), n: b.n, ucuncu: b.ayar.ucuncu !== 'hayir' }); b.yaz('Fırtına kapıları kapattı. Roller dağıtıldı.', 'dagit'); },
  hamleler: () => [], oyna() {}, bot: () => null,
  gorunum(b) {
    const d = b.d, c = d.c, oyuncular = Array(b.n).fill(''); if (d.asama !== 'oyun') return { durum: '', oyuncular, bilgi: '', eylemler: [], bolgeler: [] };
    return { surus: 'davetli', durum: c.faz === 'toplanti' ? 'Toplantı sürüyor' : 'Konakta keşif sürüyor', oyuncular: c.bil.map((x) => (x === 'olu' ? 'öldü' : x ? `atıldı, ${ROL[x][0].toLocaleLowerCase('tr')}` : '')), bilgi: '', eylemler: [], bolgeler: [{ ad: 'Konak', tur: 'liste', adsiz: true, ogeler: [{ id: 1, e: 'Görevler', deger: `${c.yapilan}, hedef ${c.kota}` }, { id: 2, e: 'Işıklar', deger: c.kr > 0 ? 'kesik' : 'açık' }, { id: 3, e: 'Telefon', deger: c.tel ? 'çalışıyor' : 'kesik' }, { id: 4, e: 'Çıkış kapısı', deger: c.kapi ? 'açık' : 'mühürlü' }] }] };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'oyun',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bl = c.O.map((_, k) => k).filter((k) => botMu(k)); let ol = c.ol; c.ol = []; c.art = (c.art || 0) + sn;
    while (c.art >= DT - 1e-9 && !c.bitti) { c.art -= DT; bl.forEach((k) => botOyna(c, k, b.m.koltuklar[k].zorluk ?? 1)); adim(c); if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; } }
    const A = (k) => b.ad(k); for (const o of ol) if (o.k === undefined && IZLE.has(o.kod)) { const m = DUYURU[o.kod].m; b.izle(`${typeof m === 'function' ? m(o.p || {}, A) : m}.`, 'dagit'); }
    if (c.bitti) bitti(b); return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k, g); }, canliGoster(d, k) { return goster(d.c, k); },
  canliOlay: (d, k, l) => l.filter((o) => o.k === undefined || o.k === k).map(({ no, kod, p }) => ({ no, kod, ...(p ? { p } : {}) })),
  canliDevam(d) { d.c.dur = 2; d.c.ol = []; },
};
