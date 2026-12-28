// Kıyamet Meydanı: gerçek zamanlı arena dövüşü, bir kahraman bir bossa karşı. Seçimler sırayla (olağan masa akışı), dövüş canlıdır (kiyametsim.js). Şartname: belgeler/KIYAMET-MEYDANI*.md
// Canlı oyun sözleşmesi hirsiz.js'in başında. Benim yorumlarım: önce boss sonra kahraman seçilir; "Hazır kurulum" yedi seçimi ikiye indirir (benim ekim); zorluk ayarı yok, botun gücü rastgele ve gizli (9.0 kuralı);
// tek kişilik kipler botla oynanır; Dalga türünde üç boss art arda gelir.
import { ARENA, BOSS, ESYA, KAHRAMAN, OLAY, RUN, saldiriSoz, TARZ, TEMEL, yetenekSoz } from './kiyametveri';
import { adim, botDovus, CANKAT, DT, girdi, goster, kur } from './kiyametsim';

const isim = (d, k) => (k === d.h ? 'Kahraman' : 'Boss'), VERI = (d, k) => (k === d.h ? KAHRAMAN : BOSS);
const sure = (sn) => { const t = Math.round(sn), dk = Math.floor(t / 60), s = t % 60; return [dk && `${dk} dakika`, s && `${s} saniye`].filter(Boolean).join(' '); };
const bcan = (x) => Math.round((x.can * CANKAT) / 10) * 10;
// Kahramana yakışan hazır kurulum: imza, ulti, tarz, iki eşya, rün
const HAZIR = { okcu: ['a', 'd', 'akrobat', 'sifa', 'bileme', 'buz'], sovalye: ['a', 'd', 'parry', 'enerji', 'bileme', 'sarj'], suikastci: ['b', 'e', 'zirh', 'sifa', 'cizme', 'calma'], saman: ['b', 'd', 'alan', 'enerji', 'muhur', 'kivilcim'], muhendis: ['a', 'd', 'parry', 'sifa', 'muhur', 'sarj'], buyucu: ['a', 'd', 'zirh', 'sifa', 'enerji', 'buz'], kesis: ['b', 'd', 'parry', 'sifa', 'pusula', 'sarj'], mizrak: ['a', 'd', 'akrobat', 'sifa', 'enerji', 'kanama'], simyaci: ['a', 'd', 'alan', 'sifa', 'muhur', 'kivilcim'], cekic: ['a', 'd', 'zirh', 'bileme', 'enerji', 'calma'] };
const kurulum = (l) => ({ imza: l[0], ulti: l[1], tarz: l[2], esya: [l[3], l[4]], run: l[5] });
const kurSoz = (kim, l) => { const k = KAHRAMAN[kim]; return [k.y[l[0]].ad, k.y[l[1]].ad, TARZ[l[2]][0], ESYA[l[3]][0], ESYA[l[4]][0], RUN[l[5]][0]].join(', '); };
// Kahramanın sıradaki seçimi
const adimi = (d) => { const s = d.sec; if (!s.kim) return 'kim'; if (!s.imza) return 'imza'; if (!s.ulti) return 'ulti'; if (!s.tarz) return 'tarz'; if (s.esya.length < 2) return 'esya'; return 'run'; };
const IZLE = {
  basla: () => 'Dövüş başladı', parry: () => 'Kahraman parry yaptı, boss sersemledi', isabet: (p) => `Kahraman ${p.v} hasar aldı`, blok: (p) => `Kahraman blok yaptı, ${p.v} hasar`, kritik: (p) => `Bossa kritik, ${p.v} hasar`, yetenek: (p) => (p.v ? `${p.ad}, bossa ${p.v} hasar` : p.ad), ofke: (p) => `Boss öfkesi: ${p.ad}`,
  zirh: () => 'Bossun zırhı kırıldı', uzuv: () => 'Bossun uzvu kırıldı', cekirdek: () => 'Bossun çekirdeği kırıldı', faz2: () => 'Boss ikinci fazda', faz3: () => 'Boss son fazda', azcan: () => 'Kahramanın canı azaldı', olay: (p) => OLAY[p.id], dalga: (p) => `${p.v}. dalga: ${p.ad}`,
};
function dovusBaslat(b) {
  const d = b.d, y = b.ayar, s = d.sec; d.asama = 'dovus'; d.sira = -1;
  d.c = kur({ tohum: Math.floor(b.r() * 4294967296), kahraman: s.kim, imza: s.imza, ulti: s.ulti, tarz: s.tarz, esya: s.esya, run: s.run, boss: d.boss[0], ofke: d.boss[1], arena: y.arena || 'rastgele', sure: +(y.sure ?? 240), parry: +y.parry || 0.38, haz: +y.haz || 1, mod: y.tur || 'duello' });
}
function bitti(b) {
  const d = b.d, c = d.c, h = d.h, p = 1 - h, H = b.ad(h), P = b.ad(p), kz = c.bitti.w === 'H' ? h : p, s = sure(c.t), n = c.bitti.neden, ek = `Parry ${c.ist.parry}, kırılan parça ${c.ist.parca}.`, w = kz === h;
  if (n === 'sure') b.yaz(`Süre doldu. ${b.ad(kz)} canı daha çok kalarak kazandı. ${ek}`, w ? 'bossoldu' : 'yenildi', { [kz]: `Süre doldu, canın daha çok kaldı. ${ek}`, [1 - kz]: `Süre doldu, rakibinin canı daha çok kaldı. ${ek}` });
  else if (w) b.yaz(`${H} bossu ${s} içinde yendi. ${ek}`, 'bossoldu', { [h]: `Bossu ${s} içinde yendin. ${ek}`, [p]: `Kahraman seni ${s} içinde yendi. ${ek}` });
  else b.yaz(`${P} kahramanı ${s} içinde yendi. ${ek}`, 'yenildi', { [p]: `Kahramanı ${s} içinde yendin. ${ek}`, [h]: `Boss seni ${s} içinde yendi, canı ${Math.ceil(c.B.can)} kalmıştı. ${ek}` });
  d.asama = 'bitti'; delete d.c; b.bitir([0, 1].map((k) => (k === kz ? 1 : 0)), { notlar: [0, 1].map((k) => (k === kz ? 'ayakta kaldı' : 'yenildi')) });
}
export default {
  id: 'kiyamet', ad: 'Kıyamet Meydanı', surum: 24, tur: 'zar', ipucuYok: true, enAz: 2, enCok: 2, kisi: 2, sure: '3 dakika', canliAra: 100,
  ozet: 'Gerçek zamanlı arena dövüşü. Biriniz kahraman, öbürü dev boss olur. Saldırının yönü ve yüksekliği sesten duyulur.',
  kurallar: [
    'Sıra yoktur, iki taraf aynı anda dövüşür. Canı biten kaybeder. Süre dolarsa canının daha büyük bölümü kalan kazanır.',
    'Kahraman üç yerden birinde durur: sol, orta, sağ. Boss saldırmadan önce hazırlanır; hazırlık sesi hangi yandan geliyorsa saldırı oraya iner. Ses yükseldikçe darbe yaklaşır.',
    'Kaçış saldırıya göredir. Soldan, ortadan ya da sağdan denirse o bölgeden çık. Zıpla denirse zıpla. Eğil denirse eğil. Yakından yapılan süpürmeler geri çekilene değmez.',
    'Parry: darbeden hemen önce ince bir çınlama duyulur. O anda kalkanı kaldırırsan hasar almazsın, boss 2,5 saniye sersemler ve sonraki vuruşun 2,2 kat olur. Kalkanı erkenden kaldırıp tutmak hasarı yarıya indirir ama güç harcar.',
    'Ekran okuyucuyla kahraman için dövüş alanı ikiye bölünür: sol yarıya dokunmak kalkan ve parrydir, basılı tutmak kalkanı açık tutar. Sağ yarıya dokunmak vurur, basılı tutmak vurmayı sürdürür. Sola ve sağa çekmek yan adım, yukarı çekmek zıplama, aşağı çekmek eğilmedir. Havadayken yeniden yukarı çekersen asılı kalırsın.',
    'Ekran okuyucuyla boss için: sola ya da sağa çekmek o yana savurma, dokunmak ortaya savurma, yukarı çekmek yüksek savurma, aşağı çekmek alçak süpürmedir. İki kez dokunmak hazırlanan saldırıdan vazgeçer. Aynı işler alttaki düğmelerde de vardır.',
    'Güç: yan adım 12, geri çekilme ve eğilme 10, zıplama 18, alan vuruşu 30 güç ister. Güç kendiliğinden dolar, kalkan açıkken dolmaz.',
    'Bossun üç parçası vardır. Zırhı kırılırsa yüzde 25 fazla hasar alır. Uzvu kırılırsa alçak ve yüksek savuramaz. Çekirdeği kırılırsa öfkesi geç hazırlanır. Parçalara en çok boss sersemken ve alan vuruşuyla işlersin.',
    'Bossun canı yüzde 60 ve yüzde 25 altına inince faz değişir: hazırlıkları kısalır, savurması bazen çift gelir, arenada olaylar başlar.',
    'Boss kilitlendikten sonra 5 saniye yeniden kilitlenemez. Uzakta 3 saniyeden fazla kalan kahramana boss yaklaşır.',
    ...Object.values(TEMEL).map((x) => `Boss, ${x.ad}: ${x.e ? `${x.e} enerji, ` : ''}${saldiriSoz(x, 28)}.`),
    'Dalga türünde kahraman üç bossu art arda yenmelidir. Bossların canı yarımdır, kahraman aralarda can toplar. Süre biterse boss kazanır.',
    'Bağlantısı kopan ya da uygulamadan çıkan oyuncunun yerine dönene kadar bot dövüşür.',
  ],
  cesitler: [
    ...Object.values(KAHRAMAN).map((k) => [`Kahraman: ${k.ad}`, `${k.can} can, ${k.vur} vuruş, adımı ${k.adim}. ${k.pasif}. ${['a', 'b', 'c'].map((i) => `${k.y[i].ad}: ${yetenekSoz(k.y[i])}, ${k.y[i].bek} saniyede bir`).join('. ')}. ${['d', 'e'].map((i) => `Ulti, ${k.y[i].ad}: ${yetenekSoz(k.y[i])}`).join('. ')}.`]),
    ...Object.values(BOSS).map((x) => [`Boss: ${x.ad}`, `${bcan(x)} can, parçaları ${x.parca.map((p) => p[0]).join(', ')}. ${['a', 'b'].map((i) => `${x.y[i].ad}: ${saldiriSoz(x.y[i], x.darbe)}, ${x.y[i].e} enerji`).join('. ')}. ${['c', 'd'].map((i) => `Öfke, ${x.y[i].ad}: ${saldiriSoz(x.y[i], x.darbe)}`).join('. ')}.`]),
    ...Object.values(ARENA).map((x) => [`Arena: ${x[0]}`, `${x[1]}.`]),
    ['Dövüş tarzları', `${Object.values(TARZ).map((x) => x.join(': ')).join('. ')}.`], ['Eşyalar', `${Object.values(ESYA).map((x) => `${x[0]}: ${x[2]}, ${x[1]} saniyede bir`).join('. ')}.`], ['Rünler', `${Object.values(RUN).map((x) => x.join(': ')).join('. ')}.`],
  ],
  ayarlar: [
    { id: 'tur', ad: 'Oyun türü', v: 'duello', secenekler: [['duello', 'Düello'], ['dalga', 'Dalga, üç boss']] },
    { id: 'rol', ad: 'Kim kahraman', v: 'sira', secenekler: [['sira', 'Her oyunda değişir'], ['kuran', 'Masayı kuran'], ['diger', 'Öbür oyuncu']] },
    { id: 'arena', ad: 'Arena', v: 'rastgele', secenekler: [['rastgele', 'Rastgele'], ...Object.entries(ARENA).map(([k, x]) => [k, x[0]])] },
    { id: 'sure', ad: 'Süre', v: '240', secenekler: [['180', '3 dakika'], ['240', '4 dakika'], ['300', '5 dakika'], ['0', 'Sınırsız']] },
    { id: 'parry', ad: 'Parry süresi', v: '0.38', secenekler: [['0.28', '0,28 saniye'], ['0.38', '0,38 saniye'], ['0.5', '0,5 saniye']] },
    { id: 'haz', ad: 'Boss hazırlığı', v: '1', secenekler: [['0.75', 'Kısa'], ['1', 'Olağan'], ['1.25', 'Uzun']] },
  ],
  kur(b) {
    const m = b.m, kuran = Math.max(0, m.koltuklar.findIndex((x) => x.ad === m.kuran)), r = b.ayar.rol;
    const h = r === 'kuran' ? kuran : r === 'diger' ? 1 - kuran : m.sonKahraman === undefined ? kuran : 1 - m.sonKahraman; m.sonKahraman = h;
    Object.assign(b.d, { asama: 'sec', h, boss: [], sec: { esya: [] }, sira: 1 - h });
    b.yaz(`${b.ad(h)} kahraman, ${b.ad(1 - h)} boss.`, 'dagit', { [h]: 'Sen kahramansın.', [1 - h]: 'Sen bosssun.' });
  },
  hamleler(d, k) {
    if (d.asama !== 'sec' || k !== d.sira) return []; const L = (a, l) => l.map((x) => ({ k: a, x }));
    if (k !== d.h) return d.boss.length ? L('ofke', ['c', 'd']) : L('boss', Object.keys(BOSS));
    const a = adimi(d); return { kim: () => L('kim', Object.keys(KAHRAMAN)), imza: () => [{ k: 'hazir' }, ...L('imza', ['a', 'b'])], ulti: () => L('ulti', ['d', 'e']), tarz: () => L('tarz', Object.keys(TARZ)), esya: () => L('esya', Object.keys(ESYA).filter((x) => !d.sec.esya.includes(x))), run: () => L('run', Object.keys(RUN)) }[a]();
  },
  oyna(b, k, h) {
    const d = b.d, s = d.sec;
    if (h.k === 'boss') { d.boss[0] = h.x; return b.yap(k, `bossunu seçti: ${BOSS[h.x].ad}`, 'dagit', `Bossunu seçtin: ${BOSS[h.x].ad}`); }
    if (h.k === 'ofke') { d.boss[1] = h.x; d.sira = d.h; return b.ozel(k, `Öfken: ${BOSS[d.boss[0]].y[h.x].ad}.`, 'dagit'); }
    if (h.k === 'kim') { s.kim = h.x; return b.yap(k, `kahramanını seçti: ${KAHRAMAN[h.x].ad}`, 'dagit', `Kahramanını seçtin: ${KAHRAMAN[h.x].ad}`); }
    if (h.k === 'hazir') { Object.assign(s, kurulum(HAZIR[s.kim])); b.ozel(k, 'Hazır kurulum seçildi.', 'dagit'); return dovusBaslat(b); }
    if (h.k === 'esya') s.esya.push(h.x); else s[h.k] = h.x; b.ozel(k, `${h.k === 'esya' ? ESYA[h.x][0] : h.k === 'tarz' ? TARZ[h.x][0] : h.k === 'run' ? RUN[h.x][0] : KAHRAMAN[s.kim].y[h.x].ad} seçildi.`, 'dagit'); if (h.k === 'run') dovusBaslat(b);
  },
  bot(b, k) { const l = this.hamleler(b.d, k); return l[0].k === 'hazir' && b.r() < 0.4 ? l[0] : b.sec(l.filter((h) => h.k !== 'hazir')); },
  gorunum(b, k) {
    const d = b.d, benim = d.sira === k && b.m.durum === 'oynaniyor', c = d.c, kim = (i) => (i === d.h ? d.sec.kim && KAHRAMAN[d.sec.kim].ad : d.boss[0] && BOSS[d.boss[0]].ad), oyuncular = [0, 1].map((i) => [isim(d, i).toLocaleLowerCase('tr'), kim(i)].filter(Boolean).join(', '));
    if (d.asama === 'dovus') return { surus: 'arena', durum: `${BOSS[c.B.kim].ad}, faz ${c.B.faz}`, oyuncular, bilgi: '', eylemler: [], bolgeler: [{ ad: 'Dövüş', tur: 'liste', adsiz: true, ogeler: [{ id: 1, e: 'Kahramanın canı', deger: `${Math.ceil(c.H.can)}` }, { id: 2, e: 'Bossun canı', deger: `${Math.ceil(c.B.can)}` }, { id: 3, e: 'Arena', deger: ARENA[c.arena][0] }] }] };
    const l = benim ? this.hamleler(d, k) : [], s = d.sec, a = k === d.h ? adimi(d) : d.boss.length ? 'ofke' : 'boss', kh = s.kim && KAHRAMAN[s.kim], bs = d.boss[0] && BOSS[d.boss[0]];
    const og = l.map((h) => {
      const x = h.x, [e, deger] = h.k === 'hazir' ? ['Hazır kurulum', kurSoz(s.kim, HAZIR[s.kim])] : h.k === 'boss' ? [BOSS[x].ad, `${bcan(BOSS[x])} can, ${BOSS[x].y.a.ad}, ${BOSS[x].y.b.ad}`] : h.k === 'ofke' ? [bs.y[x].ad, saldiriSoz(bs.y[x], bs.darbe)] : h.k === 'kim' ? [KAHRAMAN[x].ad, `${KAHRAMAN[x].can} can, ${KAHRAMAN[x].vur} vuruş. ${KAHRAMAN[x].pasif}`] : h.k === 'tarz' ? TARZ[x] : h.k === 'run' ? RUN[x] : h.k === 'esya' ? [ESYA[x][0], `${ESYA[x][2]}, ${ESYA[x][1]} saniyede bir`] : [kh.y[x].ad, yetenekSoz(kh.y[x])];
      return { id: h.k === 'hazir' ? 'hazir' : `${h.k}${x}`, e, deger, h };
    });
    const SOR = { boss: 'Bossunu seç', ofke: 'Öfkeni seç', kim: 'Kahramanını seç', imza: 'Birinci yeteneğini seç', ulti: 'Ultini seç', tarz: 'Dövüş tarzını seç', esya: s.esya.length ? 'İkinci eşyanı seç' : 'İlk eşyanı seç', run: 'Rününü seç' };
    return { durum: d.asama === 'bitti' ? '' : benim ? SOR[a] : `${isim(d, Math.max(0, d.sira))} seçiliyor`, oyuncular, bilgi: '', eylemler: [], bolgeler: og.length ? [{ ad: 'Seçenekler', tur: 'liste', adsiz: true, ogeler: og }] : [], basa: benim ? `${d.asama}${a}${s.esya.length}` : undefined };
  },
  // ---- canlı bölüm
  canli: (d) => !!d && d.asama === 'dovus',
  canliAdim(b, sn, botMu) {
    const d = b.d, c = d.c, bh = botMu(d.h), bb = botMu(1 - d.h), z = (k) => b.m.koltuklar[k].zorluk ?? 1; let ol = []; c.art = (c.art || 0) + sn;
    while (c.art >= DT - 1e-9 && !c.bitti) { c.art -= DT; if (bh) botDovus(c, 'H', z(d.h)); if (bb) botDovus(c, 'B', z(1 - d.h)); adim(c); if (c.ol.length) { ol = ol.concat(c.ol); c.ol = []; } }
    for (const o of ol) if (IZLE[o.kod] && o.kime === undefined) b.izle(`${IZLE[o.kod](o.p || {})}.`, o.ses || o.kod);
    if (c.bitti) bitti(b); return ol;
  },
  canliGirdi(d, k, g) { return girdi(d.c, k === d.h ? 'H' : 'B', g); },
  canliGoster(d, k) { return goster(d.c, k === d.h ? 0 : 1); },
  canliOlay: (d, k, l) => { const w = k === d.h ? 0 : 1; return l.filter((o) => o.kime === undefined || o.kime === w).map(({ no, kod, p, ses }) => ({ no, kod, ...(p ? { p } : {}), ...(ses ? { ses } : {}) })); },
  canliDevam(d) { d.c.dur = 3.2; d.c.ol = []; d.c.H.kalkan = 0; },
};
