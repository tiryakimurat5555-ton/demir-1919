// Son Viraj: kartlı yarış. Tasarım Murat'ın şartnamesi (belgeler/SON-VIRAJ.md), veriler sonvirajveri.js.
// Şartnamede açık kalan yerlerde alınan kararlar: tur sonunda herkes bir kart çeker, elde en çok altı kart kalır; herkesin destesi ayrıdır;
// etkiler tur sonunda azalır, tur sonunda gelen etki bir sonraki tura kalır; bitiren araca hiçbir şey işlemez.
import { KART, SINIF_KART, SINIF_KARTI, KOPYA, TUR, SINIF, ORTAM, ORTAM_KISA, HAVA, PARCA, GOREV } from './sonvirajveri';

const EL = 6, KURMA = 5, TUR_SINIRI = 60;
const buyuk = (s) => s[0].toLocaleUpperCase('tr') + s.slice(1);
const ad = (c) => KART[c][0], tur = (c) => KART[c][1];
// Bitiren oyuncu yalnız arkadaşına yarayan kartı oynar; elinde öylesi yoksa sırası kendiliğinden geçer
const YARDIM = new Set(['D8', 'H9', 'M1', 'L1', 'P1', 'P2', 'P3', 'P4']);
const dilim = (d) => d.hedef / 5;
const bolge = (d, mil) => Math.max(0, Math.min(4, Math.ceil(mil / dilim(d)) - 1));
const ortam = (d, k) => (d.zorla ? d.zorla.o : bolge(d, d.s[k].mil));
const hepsi = (d) => d.s.map((_, i) => i);
const ayni = (d, a, b) => d.takimli && a % 2 === b % 2;
const arkadas = (d, k) => hepsi(d).filter((i) => i !== k && ayni(d, i, k));
const rakip = (d, k) => hepsi(d).filter((i) => i !== k && !ayni(d, i, k) && !d.s[i].bitti);
const uzak = (d, a, b) => Math.abs(d.s[a].mil - d.s[b].mil);
const yakinRakip = (d, k, m) => rakip(d, k).filter((i) => uzak(d, k, i) <= m).sort((a, b) => uzak(d, k, a) - uzak(d, k, b));
const onde = (d, k) => rakip(d, k).filter((i) => d.s[i].mil > d.s[k].mil).sort((a, b) => d.s[a].mil - d.s[b].mil);
const lider = (d, l) => [...l].sort((a, b) => d.s[b].mil - d.s[a].mil)[0];
const vurulur = (d, k) => rakip(d, k).filter((i) => !d.s[i].sis && !d.s[i].guvende);
const hizi = (s) => Math.max(1, 5 + (s.motor === 'm1' ? 1 : 0) + s.hizEk);
const kotuler = (s) => (s.dur ? 1 : 0) + (s.yavas ? 1 : 0) + (s.ters ? 1 : 0);
const kaygan = (d, k) => d.s[k].sinif === 'driftci' && [2, 3].includes(ortam(d, k));
const ortamKorur = (s) => s.ortB > 0 || (s.sinif === 'kacakci' && s.sv === 3);
const acik = (b, a) => b.ayar[a] !== 'kapali';

// ---- görev ve parça
const gorevHedef = (d, id) => (id === 's5' && !d.takimli ? 3 : GOREV[id][2]);
function gorev(b, k, id, n = 1) {
  const d = b.d, g = d.s[k].gorev; if (!g || g.id !== id || g.ok) return;
  g.n = n === 0 ? 0 : g.n + n; if (g.n < gorevHedef(d, id)) return;
  g.ok = true; b.yap(k, `gizli görevini tamamladı: ${GOREV[id][0]}, ödülü ${GOREV[id][3]}`, 'pisti', `Gizli görevin tamamlandı: ${GOREV[id][0]}. Ödülün ${GOREV[id][3]}`);
  const m = { g1: 6, g2: 5, g3: 6, g4: 7, g5: 5, g6: 6, g8: 6, s1: 5, s2: 7, s3: 5, s4: 6, s5: 6, s6: 8, s7: 7, s8: 5 }[id];
  if (['g1', 'g5', 's7'].includes(id)) d.s[k].kalkan = Math.min(5, d.s[k].kalkan + 1);
  if (id === 'g2') elineVer(b, k, (c) => ['N', 'E'].includes(KART[c][2])); if (id === 'g6') elineVer(b, k, (c) => tur(c) === 'H'); if (id === 's2') elineVer(b, k, (c) => c === 'K2');
  if (['g3', 'g7', 's4'].includes(id)) parcaVer(b, k); if (['s1', 's8'].includes(id)) parcaVer(b, k, 'motor'); if (id === 's3') parcaVer(b, k, 'lastik');
  if (id === 'g7') cek(b, k, 2); if (id === 's6') d.s[k].hak++;
  if (m) ileri(b, k, m); if (id === 's5') arkadas(d, k).forEach((i) => ileri(b, i, m));
}
// Oynanabilen kartlardan uygun birini ele koyar; hepsi yasaksa bir şey vermez
function elineVer(b, k, uygun) { const s = b.d.s[k], l = Object.keys({ ...s.deste, ...s.atik }).filter(uygun); if (!l.length) return; const c = b.sec(l); s.el.push(c); b.ozel(k, `Eline ${ad(c)} geldi.`); }
function parcaVer(b, k, yuva, degis) {
  const d = b.d, s = d.s[k]; if (!acik(b, 'parca')) return;
  const l = Object.keys(PARCA).filter((p) => (!yuva || PARCA[p][1] === yuva) && s.motor !== p && s.lastik !== p), p = b.sec(l), y = PARCA[p][1];
  if (!s[y] || degis) { s[y] = p; b.yap(k, `${PARCA[p][0]} taktı`, 'bijon', `${PARCA[p][0]} taktın. ${PARCA[p][2]}`); return; }
  // Yuva dolu: sırası olan oyuncu seçer, ötekinin yeni parçası hurdaya gider
  if (d.sira === k && d.tur) d.parcalar.push(p); else { b.yap(k, `bulduğu ${PARCA[p][0]} parçasını hurdaya verdi, 3 mil aldı`, 'tamir'); ileri(b, k, 3); }
}

// ---- kart çekme: destede kalanlardan, ortama ve yakınlığa göre ağırlıklı
function birCek(b, k) {
  const d = b.d, s = d.s[k]; if (!Object.keys(s.deste).length) { s.deste = s.atik; s.atik = {}; }
  const o = ortam(d, k), y = !s.bitti && yakinRakip(d, k, 2).length > 0, l = Object.entries(s.deste).map(([c, n]) => [c, n * (o === 0 && tur(c) === 'D' ? 1.3 : 1) * (y && tur(c) !== 'H' ? 2 : 1) * (o === 3 && ['N', 'E', 'X'].includes(KART[c][2]) ? 1.5 : 1)]);
  if (!l.length) return null;
  let x = b.r() * l.reduce((a, q) => a + q[1], 0), c = l[l.length - 1][0]; for (const [q, w] of l) { x -= w; if (x < 0) { c = q; break; } }
  if (!--s.deste[c]) delete s.deste[c];
  return c;
}
function cek(b, k, n = 1, sessiz) { const s = b.d.s[k], l = []; for (let i = 0; i < n; i++) { const c = birCek(b, k); if (c) { s.el.push(c); l.push(c); } } if (l.length && !sessiz) b.ozel(k, `${l.map(ad).join(', ')} çektin.`, 'cek'); return l; }
const atiga = (s, c) => { s.atik[c] = (s.atik[c] || 0) + 1; };
function elden(s, c) { const i = s.el.indexOf(c); if (i >= 0) { s.el.splice(i, 1); atiga(s, c); } }
function rastgeleAt(b, k) { const s = b.d.s[k]; if (!s.el.length) return; const c = b.sec(s.el); elden(s, c); b.yap(k, 'bir kartını düşürdü', undefined, `${ad(c)} kartını düşürdün`); }

// ---- konum
function ileri(b, k, x) {
  const d = b.d, s = d.s[k]; if (s.bitti || x <= 0) return;
  const eski = s.mil; let y = eski + x;
  const br = d.barikat.findIndex((q) => q.kim !== k && !ayni(d, q.kim, k) && eski <= q.mil && y > q.mil);
  if (y >= d.hedef) { s.asim = y; s.mil = d.hedef; s.bitti = true; Object.assign(s, { dur: 0, yavas: 0, ters: 0, muhur: 0 }); b.yap(k, 'bitiş çizgisini geçti', 'yarishey'); } else s.mil = y;
  gecis(b, k, eski);
  if (br >= 0) { const q = d.barikat.splice(br, 1)[0]; b.yap(k, `${b.ad(q.kim)} oyuncusunun yol çevirmesine takıldı`, 'siren'); if (d.sira === k && d.tur.adim === 'git') { d.tur.durSonra = true; gorev(b, q.kim, 's7'); } else if (dur(b, k)) gorev(b, q.kim, 's7'); }
}
function geri(b, k, x) { const s = b.d.s[k]; if (s.bitti) return; const e = s.mil; s.mil = Math.max(0, e - x); gecis(b, k, e); }
function gecis(b, k, eski) {
  const d = b.d, s = d.s[k], a = bolge(d, eski), y = bolge(d, s.mil);
  const sv = s.mil >= d.hedef * 0.75 ? 3 : s.mil >= d.hedef * 0.35 ? 2 : 1;
  while (s.sv < sv) { s.sv++; if (s.sinif === 'kumarbaz') s.hak += 2; if (!s.bitti) b.yap(k, `${s.sv}. seviyeye yükseldi`, 'pisti', `${s.sv}. seviyeye yükseldin: ${SINIF[s.sinif][1][s.sv - 1]}`); }
  if (y > a && !s.bitti) b.yap(k, `${ORTAM[y][0]} bölgesine girdi`, 'yol', undefined, 'diger');
  if (a <= 2 && y > 2 && !s.buzTers) gorev(b, k, 'g4');
  if (a < 4 && y === 4 && s.kalkan + (s.ortB > 0) + (s.ayna > 0) + (s.tampon > 0) + (s.vinc > 0) >= 2) gorev(b, k, 'g8');
}
const milSoz = (d, k) => (d.s[k].bitti ? 'bitişte' : `${d.s[k].mil}. milde`);

// ---- kötü durumlar: true → işledi
const ceza = (s) => { s.ceza = true; s.cezaSay++; };
function dur(b, k) { const s = b.d.s[k]; if (s.bitti || s.dur || s.durBag) return false; s.dur = 1; ceza(s); b.yap(k, 'bir tur duracak', 'fren', 'Bir tur duracaksın'); return true; }
function yavaslat(b, k, n = 1) { const s = b.d.s[k]; if (s.bitti || s.yavas >= 3) return false; s.yavas = Math.min(3, s.yavas + n); ceza(s); b.yap(k, 'yavaşladı', undefined, s.yavas > 1 ? `${s.yavas} tur yavaşsın` : 'Yavaşladın'); return true; }
function tersle(b, k) {
  const d = b.d, s = d.s[k]; if (s.bitti || s.ters || s.ortB > 0 || (s.lastik === 'l1' && ortam(d, k) === 2)) return false;
  if (s.vinc) { s.vinc = 0; b.yap(k, 'kurtarma vinciyle düzeldi', 'svvinc'); return false; }
  s.ters = 1; ceza(s); if (ortam(d, k) === 2) s.buzTers = true; b.yap(k, 'ters yöne döndü', 'patinaj', 'Ters yöne döndün, sonraki hareketin geriye'); return true;
}
function temizle(b, k, hangi = ['dur', 'yavas', 'ters'], kim = k) { const s = b.d.s[k]; let n = 0; for (const x of hangi) if (s[x]) { if (x === 'dur') s.durBag = 1; s[x] = 0; n++; } if (n) gorev(b, kim, 's1', n); return n; }
function kalkan(b, k, n = 1) { const s = b.d.s[k]; if (s.bitti) return; s.kalkan = Math.min(5, s.kalkan + n); b.yap(k, n > 1 ? `${n} kalkan aldı` : 'bir kalkan aldı', 'zirh'); if (!b.d.takimli) gorev(b, k, 's5', n); }
function hizlan(s, m, t, ekle) { s.gazM = Math.min(12, s.gaz && ekle ? s.gazM + m : Math.max(m, s.gaz ? s.gazM : 0)); s.gaz = Math.max(s.gaz, t + (s.motor === 'm5' ? 1 : 0)); }
const col = (b, k) => { if (ortam(b.d, k) === 4 && !b.d.s[k].bitti) { ileri(b, k, 3); } };

// Saldırı: ayna, kalkan, arkadaşın siperi, sonra etki. f(hedef) etkiyi uygular
function saldir(b, k, t, f) {
  const d = b.d, s = d.s[t]; if (s.bitti) return false;
  if (s.guvende) { b.yap(t, 'güvendeydi, saldırı boşa gitti', 'zirh', 'Güvendesin, saldırı boşa gitti'); return false; }
  const engel = (i) => { gorev(b, i, 'g3'); col(b, i); };
  if (s.ayna) { s.ayna = 0; b.yap(t, 'saldırıyı aynayla geri yansıttı', 'zirhkir'); engel(t); if (!d.s[k].bitti) f(k); return false; }
  if (s.kalkan) { s.kalkan--; b.yap(t, 'saldırıyı kalkanıyla durdurdu', 'zirhkir'); engel(t); return false; }
  const siper = arkadas(d, t).find((i) => d.s[i].siper && d.s[i].kalkan); if (siper !== undefined) { d.s[siper].kalkan--; b.yap(siper, `${b.ad(t)} oyuncusunu kalkanıyla korudu`, 'zirhkir'); engel(siper); return false; }
  f(t); s.vuruldu = true; d.tur.tuttu = true; return true;
}
function saldiri(b, k, l, f) { let n = 0; for (const t of l) if (saldir(b, k, t, f)) n++; if (n) { gorev(b, k, 'g2'); col(b, k); } return n; }

// ---- polis radarı: yakınında Tam Gaz ya da saldırı yapanı yavaşlatır
function radar(b, k) {
  const d = b.d, s = d.s[k]; if (s.bitti || s.motor === 'm2') return;
  for (const p of rakip(d, k)) { const q = d.s[p]; if (q.sinif !== 'polis' || uzak(d, p, k) > (q.sv > 1 ? 3 : 2) || b.r() >= [0.4, 0.6, 0.75][q.sv - 1]) continue; b.yap(k, `${b.ad(p)} oyuncusunun radarına yakalandı`, 'siren'); if (yavaslat(b, k)) gorev(b, p, 's7'); if (q.sv === 3) ileri(b, p, 2); return; }
}

// ---- yakınlık olayı
function yakinlik(b, k, t, ek = 0) {
  const d = b.d, x = d.s[k], y = d.s[t], ob = b.ad(t), n = b.tam(6);
  gorev(b, k, 'g5'); gorev(b, t, 'g5');
  const it = (a, c) => { const s = d.s[a]; if (s.sinif !== 'kamyoncu' || d.s[c].bitti) return; geri(b, c, s.sv + 1); b.yap(a, `${b.ad(c)} oyuncusunu ${s.sv + 1} mil geri itti`, undefined); if (s.sv > 1) kalkan(b, a); gorev(b, a, 's8'); };
  const yer = (c) => { if (d.s[c].sinif !== 'kamyoncu') yavaslat(b, c); };
  if (n === 0) {
    const za = b.tam(6) + 1 + ek + (x.lastik === 'l4' ? 2 : 0), zb = b.tam(6) + 1 + (y.lastik === 'l4' ? 2 : 0);
    const kz = x.tampon ? k : y.tampon ? t : za === zb ? -1 : za > zb ? k : t, tamp = kz >= 0 && d.s[kz].tampon; if (tamp) d.s[kz].tampon = 0;
    b.yap(k, `${ob} oyuncusuyla omuz omuza geldi, ${za} ve ${zb}`, 'omuzat');
    if (kz < 0) b.yaz('Kimse üstün gelemedi.'); else { const o = kz === k ? t : k; ileri(b, kz, tamp ? 7 : 4); b.yap(kz, `öne fırladı, ${milSoz(d, kz)}`, undefined, `Öne fırladın, ${milSoz(d, kz)}`.replace(/de$/, 'desin').replace(/te$/, 'tesin')); yer(o); }
    it(k, t); it(t, k);
  } else if (n === 1) { const a = x.mil <= y.mil ? k : t; ileri(b, a, 3); b.yap(a, 'öndekinin rüzgârına girdi, 3 mil aldı', 'ruzgartunel'); } else if (n === 2) {
    b.yap(k, `${ob} oyuncusuyla tampon tampona çarpıştı`, 'omuzat');
    for (const [a, c] of [[k, t], [t, k]]) { const s = d.s[a]; if (s.tampon) { s.tampon = 0; ileri(b, a, 3); b.yap(a, 'tampon güvencesiyle 3 mil aldı'); } else if (s.kalkan) { if (!d.s[c].kalkan) { geri(b, c, 3); b.yap(a, `kalkanıyla ${b.ad(c)} oyuncusunu 3 mil geri itti`); } } else yer(a); }
    it(k, t); it(t, k);
  } else if (n === 3) {
    if (!x.el.length || !y.el.length) b.yap(k, `${ob} oyuncusuna selam verdi, takas olmadı`, 'korna'); else { const i = b.tam(x.el.length), j = b.tam(y.el.length), p = x.el[i], q = y.el[j]; x.el[i] = q; y.el[j] = p; b.yap(k, `${ob} oyuncusuyla bir kart değiştirdi`, 'kart'); b.ozel(k, `${ad(p)} gitti, ${ad(q)} geldi.`); b.ozel(t, `${ad(q)} gitti, ${ad(p)} geldi.`); }
  } else if (n === 4) { b.yap(k, `${ob} oyuncusuyla sürtündü, kıvılcımlar çıktı`, 'omuzat', `${ob} oyuncusuyla sürtündün, kıvılcımlar çıktı`); for (const a of [k, t]) { cek(b, a); d.s[a].hizEk -= 1; } } else { const a = x.mil <= y.mil ? k : t, o = a === k ? t : k; d.s[a].kilit = Math.max(1, d.s[a].kilit); b.yap(o, `${b.ad(a)} oyuncusunu gölgeledi, bir tur saldıramaz`, 'ruzgartunel', `${b.ad(a)} oyuncusunu gölgeledin, bir tur saldıramaz`); }
  if (d.hava === 'sis') { cek(b, k); cek(b, t); }
}

// ---- zar: Kumarbaz beğenmezse yeniden atar
function zarAt(b, k, is) {
  const d = b.d, s = d.s[k]; let z = b.tam(6) + 1; if (s.hile) { s.hile = 0; z = 5; }
  b.yap(k, `${z} attı`, 'zar');
  if (s.sinif === 'kumarbaz' && s.hak > 0 && z < 6) { d.zarB = { is, z }; return; }
  zarCoz(b, k, is, z);
}
function zarCoz(b, k, is, z) {
  const d = b.d, s = d.s[k];
  if (s.sinif === 'kumarbaz' && s.sv > 1 && z >= 5) ileri(b, k, 2);
  switch (is) {
    case 'gaz': return hareket(b, k, z);
    case 'kirmizi': if (z <= 2 && !kacar(b, k)) dur(b, k); else if (z > 2) b.yaz('Yol açık.'); return;
    case 'cukur': if (z === 1) { if (!kacar(b, k)) dur(b, k); } else git(b, k, 1); return;
    case 'karabuz': if (z <= 3) { if (!kacar(b, k)) tersle(b, k); } else git(b, k, 5); return;
    case 'patika': if (z >= 4) git(b, k, 8); else b.yaz('Patika kapalı.'); return;
    case 'serap': if (z <= 2) { if (!kacar(b, k)) { geri(b, k, 3); b.yap(k, 'seraba aldandı, 3 mil geri gitti'); } } else git(b, k, 4); return;
    case 'H5': if (z <= 2) return void b.yaz('Şans gülmedi.'); git(b, k, hm(d, k, z <= 4 ? 6 : 12)); if (z === 6 && s.sinif === 'kumarbaz') { kombo(b, 'Kumarda Zafer'); kalkan(b, k); } return;
    case 'B1': if (z >= 4) git(b, k, hm(d, k, 14)); else d.tur.tersSonra = true; return;
    default:
  }
}
const git = (b, k, x) => { ileri(b, k, x); if (!b.d.s[k].bitti) b.yap(k, `${x} mil aldı, ${b.d.s[k].mil}. mile geldi`, undefined, `${x} mil aldın, ${b.d.s[k].mil}. mildesin`); };
const hm = (d, k, x) => x + (ortam(d, k) === 1 ? 2 : 0); // otoyolda hız kartları 2 mil fazla
const kombo = (b, a) => b.yaz(`Kombo: ${a}!`, 'pisti');

// Kötü ortam olayından kaçış
function kacar(b, k, o = ortam(b.d, k)) {
  const s = b.d.s[k];
  if (s.ortB > 0) { b.yap(k, 'ortamdan korundu', 'zirh'); return true; }
  if (s.sinif === 'polis' && o === 0) { b.yap(k, 'polis olduğu için etkilenmedi'); return true; }
  if (s.sinif === 'kacakci' && b.r() < [0.5, 0.75, 1][s.sv - 1]) { b.yap(k, 'kaçakçı ustalığıyla sıyrıldı'); gorev(b, k, 's2'); return true; }
  return false;
}

// ---- 25 ortam olayı
const OLAY = [
  [['Yeşil Dalga', (b, k) => git(b, k, 3)], ['Kırmızı Işık', (b, k) => zarAt(b, k, 'kirmizi')], ['Trafik Polisi', (b, k) => { const l = hepsi(b.d).filter((i) => !b.d.s[i].bitti && ortam(b.d, i) === 0), t = lider(b.d, l); if (t !== undefined && !kacar(b, t, 0)) yavaslat(b, t); }], ['Belediye Tamiri', (b, k) => { if (b.d.s[k].el.length) b.d.olay = 'tamir'; }], ['Ara Sokak', (b, k) => { git(b, k, 2); cek(b, k); }]],
  [['Açık Şerit', (b, k) => { hizlan(b.d.s[k], 3, 1, true); b.yap(k, 'bu tur 3 mil fazla gidecek', undefined, 'Bu tur 3 mil fazla gidersin'); }], ['Hız Radarı', (b) => { b.d.tur.radar = true; b.yaz('Bu tur 10 mil ve üstü giden yavaşlar.'); }], ['Tır Konvoyu', (b) => { const d = b.d, l = hepsi(d).filter((i) => !d.s[i].bitti && ortam(d, i) === 1), o = lider(d, l); l.filter((i) => i !== o).forEach((i) => git(b, i, 2)); }], ['Dinlenme Tesisi', (b, k) => { if (temizle(b, k, ['yavas', 'ters'])) b.yap(k, 'toparlandı', 'tamir'); }], ['Asfalt Çukuru', (b, k) => zarAt(b, k, 'cukur')]],
  [['Kara Buz', (b, k) => zarAt(b, k, 'karabuz')], ['Çığ Uyarısı', (b) => { const d = b.d; hepsi(d).filter((i) => !d.s[i].bitti && ortam(d, i) === 2 && !d.s[i].kalkan).forEach((i) => { if (!kacar(b, i, 2)) yavaslat(b, i); }); }], ['Buzul Yokuşu', (b, k) => { b.d.s[k].hizEk -= 2; kalkan(b, k); }], ['Dağ Kulübesi', (b, k) => { elineVer(b, k, (c) => tur(c) === 'D'); if (b.r() < 0.5) parcaVer(b, k); }], ['Zincir Takviyesi', (b, k) => { if (b.d.s[k].el.some((c) => tur(c) === 'S')) b.d.olay = 'takviye'; }]],
  [['Bataklık', (b, k) => { const s = b.d.s[k]; if (['driftci', 'kacakci'].includes(s.sinif) || s.kalkan || s.lastik === 'l2') return void b.yap(k, 'bataklıktan geçti'); if (!kacar(b, k)) dur(b, k); }], ['Gizli Patika', (b, k) => zarAt(b, k, 'patika')], ['Düşen Ağaç', (b, k) => { const t = onde(b.d, k)[0]; if (t !== undefined && acik(b, 'saldiri')) b.d.olay = 'agac'; }], ['Orman Hurdalığı', (b, k) => { const s = b.d.s[k], l = enZayif(s.el, 2); l.forEach((c) => elden(s, c)); if (l.length) b.ozel(k, `${l.map(ad).join(', ')} gitti.`); cek(b, k, Math.max(1, l.length)); if (b.r() < 0.5) parcaVer(b, k); }], ['Sis Çökmesi', (b) => { b.d.sisTur = b.d.s.length; b.yaz('Bir tur boyunca kimse saldıramaz.'); }]],
  [['Serap', (b, k) => zarAt(b, k, 'serap')], ['Kum Hortumu', (b) => { const d = b.d; hepsi(d).filter((i) => !d.s[i].bitti && ortam(d, i) === 4).forEach((i) => { const x = b.tam(5) - 2; if (x > 0) git(b, i, x); else if (x < 0) { geri(b, i, -x); b.yap(i, `${-x} mil geri savruldu`); } }); }], ['Vaha', (b, k) => { temizle(b, k); kalkan(b, k); }], ['Aşırı Sıcak', (b, k) => { const s = b.d.s[k]; if (!s.kalkan && s.motor !== 'm3' && !kacar(b, k)) { b.d.tur.gazYok = true; b.yap(k, 'bu tur Tam Gaz seçemez', undefined, 'Bu tur Tam Gaz seçemezsin'); } }], ['Son Düzlük Nitrosu', (b, k) => { if (b.d.hedef - b.d.s[k].mil < 10) git(b, k, 5); else b.yaz('Bitişe daha var.'); }]],
];
const OLAY_SES = [['korna', 'fren', 'siren', 'tamir', 'motorac'], ['motorac', 'siren', 'kamyongec', 'tamir', 'fren'], ['svbuz', 'svcig', 'svbuz', 'tamir', 'motorac'], ['camursic', 'motorac', 'svagac', 'tamir', 'ruzgartunel'], ['kumtipi', 'kumtipi', 'suicme', 'motorsus', 'svnitro']];
const deger = (c) => ({ S: 4, D: 4, H: 5 }[tur(c)] + { Y: 0, O: 1, N: 3, E: 4, X: 2 }[KART[c][2]]);
const enZayif = (el, n) => [...el].sort((x, y) => deger(x) - deger(y)).slice(0, n);

// ---- tur akışı
function basla(b, k) {
  const d = b.d, s = d.s[k];
  d.sira = k; Object.assign(d, { tur: { oynanan: 0, limit: s.bitti ? 1 : 2, adim: 'oyna' }, zarB: null, olay: null, parcalar: [] });
  Object.assign(s, { guvende: 0, sis: 0, siper: 0 });
  if (s.bitti) return devam(b, k);
  if (s.gizli) { s.gizli--; if (!s.kalkan) kalkan(b, k); }
  if (s.muhur && --s.muhur === 0) { b.yaz(`${b.ad(k)} oyuncusunun altındaki tuzak patladı.`, 'patlama'); geri(b, k, 3); dur(b, k); }
  yetenek(b, k);
  if (ortam(d, k) === 4 && b.r() < 0.25 && !ortamKorur(s)) { b.yaz(d.hava === 'yagis' ? 'Islak çölde çamura saplanıldı.' : 'Kum fırtınası çıktı.', 'kumtipi'); if (!kacar(b, k)) yavaslat(b, k); }
  if (!s.bitti && acik(b, 'olay') && b.r() < 0.45) { const o = ortam(d, k), i = b.tam(5), [a, f] = OLAY[o][i]; b.yaz(`Ortam olayı: ${a}.`, OLAY_SES[o][i]); f(b, k); }
  devam(b, k);
}
function yetenek(b, k) {
  const d = b.d, s = d.s[k], sv = s.sv;
  if (s.sinif === 'mekanik') { if (sv === 3) { const x = ['dur', 'ters', 'yavas'].find((q) => s[q]); if (x) { temizle(b, k, [x]); b.yap(k, 'aracını toparladı', 'tamir'); } ileri(b, k, 1); } else { let n = 0; if (s.dur) n = temizle(b, k, ['dur']); if (sv === 2 && s.yavas) { s.yavas--; n++; if (!s.yavas) gorev(b, k, 's1'); } if (n) b.yap(k, 'aracını tamir etti', 'tamir'); } }
  if (s.sinif === 'kacakci' && sv === 3 && s.vuruldu) git(b, k, 3);
  s.vuruldu = false;
  if (s.sinif === 'hurdaci' && sv === 3) ileri(b, k, (s.motor ? 1 : 0) + (s.lastik ? 1 : 0));
  if (s.sinif === 'kaptan') {
    s.kaptan++;
    if (d.takimli) { const a = arkadas(d, k).filter((i) => !d.s[i].bitti && (sv === 3 || uzak(d, k, i) <= sv * 4)).sort((x, y) => uzak(d, k, x) - uzak(d, k, y))[0]; if (a !== undefined) { ileri(b, k, 2); ileri(b, a, 2); b.yap(k, `${b.ad(a)} oyuncusuyla konvoy kurdu, ikisi de 2 mil aldı`, 'korna', `${b.ad(a)} oyuncusuyla konvoy kurdun, ikiniz de 2 mil aldınız`); } if (sv === 3 && s.kaptan % 3 === 0) kalkan(b, k); } else if (sv === 3 ? s.kaptan % 2 === 0 : b.r() < [0.25, 0.4][sv - 1]) kalkan(b, k);
  }
}
// Bekleyen karar varsa ona, yoksa kart aşamasına ya da sıradaki oyuncuya geçer
function devam(b, k) {
  const d = b.d, s = d.s[k]; if (b.m.durum !== 'oynaniyor') return;
  if (d.zarB) { d.asama = 'zar'; return; }
  if (d.parcalar.length) { d.asama = 'parca'; return; }
  if (d.olay) { d.asama = 'olay'; return; }
  if (d.tur.adim === 'oyna') { if (s.bitti && !(d.takimli && s.el.some((c) => oynanir(b, k, c).length))) return d.takimli ? turSonu(b, k) : sonraki(b, k); d.asama = 'oyna'; return; }
  if (s.el.length > EL && !s.bitti) { d.asama = 'at'; return; }
  sonraki(b, k);
}
function hareket(b, k, z) {
  const d = b.d, s = d.s[k], t = d.tur, o = ortam(d, k), gaz = z !== undefined, kay = kaygan(d, k), h = hizi(s); let raw, tuttu = false; t.adim = 'git';
  if (gaz) {
    tuttu = z >= 3 + (d.hava === 'yagis' ? 1 : 0) - (s.motor === 'm4' ? 1 : 0);
    raw = tuttu ? h + 4 + (s.sinif === 'driftci' && s.sv > 1 ? 1 : 0) : s.sinif === 'kumarbaz' && s.sv === 3 ? h : Math.max(1, h - 2);
    if (o === 2) { if (tuttu && z >= (s.lastik === 'l1' ? 4 : 5)) raw += 6; if (z <= 2 && !ortamKorur(s)) t.tersSonra = true; }
    if (s.sinif === 'driftci' && s.sv === 3 && z >= 5) { raw += 4; cek(b, k); }
    s.seri = 0;
  } else { raw = h + (s.sinif === 'kacakci' && s.sv > 1 ? 1 : 0) + (s.lastik === 'l5' && o < 2 ? 2 : 0) + (t.konvoy ? h : 0); s.seri++; }
  if (kay) raw += s.sv > 1 ? 2 : 1;
  if (o === 3 && !kay && !ortamKorur(s) && s.lastik !== 'l2') raw = Math.max(1, raw - 1);
  if (o === 0 && !ortamKorur(s)) raw = Math.min(raw, 10);
  if (s.gaz) raw += s.gazM;
  if (s.yavas && !kay) raw = Math.floor(raw * (d.hava === 'yagis' ? 0.4 : 0.5));
  const ters = s.ters && !s.ortB, ses = gaz ? 'gazkok' : 'kalkis', nasil = gaz ? (tuttu ? 'Tam Gaz tuttu' : 'Tam Gaz tutmadı') : 'Güvenli Sürüş';
  if (ters) { geri(b, k, raw); s.son = 0; b.yap(k, `ters yönde ${raw} mil geri gitti, ${s.mil}. mile düştü`, 'patinaj', `Ters yönde ${raw} mil geri gittin, ${s.mil}. mildesin`); } else {
    const y = Math.min(d.hedef, s.mil + raw); b.yap(k, `${raw} mil gitti, ${y}. mile geldi`, ses, `${nasil}, ${raw} mil gittin, ${y}. mildesin`); ileri(b, k, raw); s.son = raw;
  }
  if (gaz && tuttu) gorev(b, k, 'g6'); if (!gaz) { gorev(b, k, 'g7', 0); gorev(b, k, 'g7', Math.min(4, s.seri)); } else gorev(b, k, 'g7', 0);
  turSonu(b, k, { gaz, raw: ters ? 0 : raw, guvenli: !gaz });
}
function turSonu(b, k, { gaz, raw = 0, guvenli } = {}) {
  const d = b.d, s = d.s[k], t = d.tur, bolgesi = ortam(d, k); t.adim = 'son';
  if (!s.bitti) {
    gorev(b, k, 'g1', 0); s.temiz = s.ceza ? 0 : s.temiz + 1; s.ceza = false; gorev(b, k, 'g1', s.temiz); if ([2, 3].includes(bolgesi)) gorev(b, k, 's3');
    for (const x of ['kilit', 'hizKilit', 'gazKilit', 'yavas', 'ortB', 'durBag']) if (s[x]) s[x]--;
    if (s.gaz && !--s.gaz) s.gazM = 0; if (s.dur) { s.dur = 0; s.durBag = 1; } s.ters = 0; s.hizEk = 0;
    if (t.tersSonra && !(s.sinif === 'driftci' && s.sv === 3)) tersle(b, k);
    if (t.durSonra) { s.durBag = 0; dur(b, k); }
    if (t.radar && raw >= 10 && s.motor !== 'm2' && !kacar(b, k)) { b.yaz('Hız radarı flaş patlattı.', 'siren'); yavaslat(b, k); }
    if (gaz) radar(b, k);
    if (s.sinif === 'kamyoncu' && s.sv === 3) yakinRakip(d, k, 3).forEach((i) => { d.s[i].gaz = d.s[i].gazM = 0; });
    const l = acik(b, 'yakin') && !s.bitti ? yakinRakip(d, k, 2) : [];
    if (l.length && b.r() < Math.min(1, (d.hava === 'sis' ? 0.85 : 0.6) * (bolgesi === 1 ? 2 : 1))) { const m = uzak(d, k, l[0]); yakinlik(b, k, b.sec(l.filter((i) => uzak(d, k, i) === m))); }
  }
  // Kart: turda bir, Güvenli Sürüş'te bir daha. Kilitliyken yalnız eli boşsa iki
  let n = 1 + (guvenli ? 1 : 0); if (s.cekKilit) { s.cekKilit = 0; n = s.el.length ? 0 : 2; if (!n) b.ozel(k, 'Kutular yolu kapattı, kart çekemedin.'); }
  if (n && !(s.bitti && !d.takimli)) { if (!s.bitti && acik(b, 'parca') && b.r() < (s.sinif === 'hurdaci' && s.sv > 1 ? 0.2 : 0.1)) { b.yap(k, 'parça sandığı buldu'); parcaVer(b, k); n--; } if (n) cek(b, k, n); }
  devam(b, k);
}
const anahtar = (d, i) => (d.s[i].bitti ? 10000 + d.s[i].asim : d.s[i].mil) - Math.min(900, d.s[i].cezaSay) / 1000;
function sonraki(b, k) {
  const d = b.d; if (d.zorla && --d.zorla.kalan <= 0) { d.zorla = null; b.yaz('Pist kendi ortamına döndü.'); } if (d.sisTur) d.sisTur--;
  const x = b.sonraki(k);
  if (x === d.ilk) { d.turNo++; const bitti = d.takimli ? [0, 1].some((t) => d.s.every((s, i) => i % 2 !== t || s.bitti)) : d.s.some((s) => s.bitti); if (bitti || d.turNo > TUR_SINIRI) return etapBitti(b); }
  basla(b, x);
}
function etapBitti(b) {
  const d = b.d, n = b.n; let g = hepsi(d).map((i) => anahtar(d, i));
  if (d.takimli) { const t = [0, 1].map((q) => hepsi(d).filter((i) => i % 2 === q).reduce((a, i) => a + anahtar(d, i), 0)); g = g.map((_, i) => t[i % 2]); }
  const enIyi = Math.max(...g), kz = hepsi(d).filter((i) => g[i] === enIyi);
  if (b.ayar.etap === '1') return b.bitir(hepsi(d).map((i) => (d.s[i].bitti ? d.s[i].asim : d.s[i].mil)), { birim: 'mil', guc: g, takim: d.takimli });
  if (d.takimli || n === 2) kz.forEach((i) => { d.puan[i] += 1; }); else { kz.forEach((i) => { d.puan[i] += 3; }); if (kz.length === 1) { const iki = Math.max(...g.filter((x) => x !== enIyi)); hepsi(d).filter((i) => g[i] === iki).forEach((i) => { d.puan[i] += 1; }); } }
  b.yaz(`${d.etap}. etap bitti. ${kz.map((i) => b.ad(i)).join(' ve ')} kazandı.`, 'yarishey', Object.fromEntries(kz.map((i) => [i, `${d.etap}. etap bitti. Etabı kazandın.`])));
  const puanli = b.ayar.etap[0] === 'p', son = puanli ? Math.max(...d.puan) >= +b.ayar.etap.slice(1) || d.etap >= 15 : d.etap >= +b.ayar.etap;
  if (son) return b.bitir([...d.puan], { guc: d.puan.map((p, i) => p * 100000 + g[i]), takim: d.takimli });
  d.etap++; b.yaz(`Puanlar: ${hepsi(d).map((i) => `${b.ad(i)} ${d.puan[i]}`).join(', ')}.`); b.ara('etap'); etapKur(b, d.s.map((s) => (b.ayar.sinifDegis === 'acik' ? null : s.sinif)));
}

// ---- kuruluş
const yasak = (b, c) => b.ayar[`y_${c}`] === 'kapali' || (tur(c) === 'S' && !acik(b, 'saldiri')) || (KART[c][2] === 'E' && !acik(b, 'efsane')) || (SINIF_KARTI[c] && !acik(b, 'sinifkart'));
function etapKur(b, siniflar) {
  const d = b.d;
  d.s = b.m.koltuklar.map((_, i) => ({ sinif: siniflar[i], sv: 1, mil: 0, asim: 0, bitti: false, el: [], deste: {}, atik: {}, motor: null, lastik: null, gorev: null, teklif: null, hak: 0, kalkan: 0, dur: 0, durBag: 0, yavas: 0, ters: 0, gaz: 0, gazM: 0, ortB: 0, kilit: 0, ayna: 0, tampon: 0, vinc: 0, gizli: 0, hizKilit: 0, gazKilit: 0, cekKilit: 0, muhur: 0, hizEk: 0, guvende: 0, sis: 0, siper: 0, hile: 0, son: 0, seri: 0, temiz: 0, kaptan: 0, cezaSay: 0, ceza: false, buzTers: false, vuruldu: false }));
  const h = b.r(); Object.assign(d, { hava: HAVA[b.ayar.hava] ? b.ayar.hava : h < 0.5 ? 'acik' : h < 0.75 ? 'yagis' : 'sis', zorla: null, sisTur: 0, barikat: [], turNo: 1, tur: null, zarB: null, olay: null, parcalar: [] });
  b.yaz(`Hava: ${HAVA[d.hava][0]}. ${HAVA[d.hava][1]}.`, d.hava === 'acik' ? 'motorac' : 'ruzgartunel');
  secim(b, 0);
}
// Sırayla sınıf ve görev seçilir; botlar beklemeden seçer
function secim(b, k) {
  const d = b.d;
  for (; k < b.n; k++) {
    const s = d.s[k], bot = b.m.koltuklar[k].bot;
    if (!s.sinif) { if (!bot) { d.asama = 'sinif'; d.sira = k; return; } sinifSec(b, k, b.sec(Object.keys(SINIF))); }
    if (acik(b, 'gorev') && !s.gorev) {
      if (!s.teklif) { const l = b.karistir(Object.keys(GOREV).filter((g) => (!GOREV[g][4] || GOREV[g][4] === s.sinif) && gorevOlur(b, g))); const o = l.find((g) => GOREV[g][4]); s.teklif = [...new Set([o && b.r() < 0.5 ? o : l[0], ...l])].slice(0, 2); }
      if (!bot) { d.asama = 'gorev'; d.sira = k; return; } s.gorev = { id: b.sec(s.teklif), n: 0, ok: false };
    }
  }
  for (k = 0; k < b.n; k++) { const s = d.s[k]; for (const c in KART) if ((!SINIF_KARTI[c] || SINIF_KARTI[c] === s.sinif) && !yasak(b, c)) s.deste[c] = KOPYA[KART[c][2]]; const l = cek(b, k, KURMA, true); if (l.length) b.ozel(k, `Elin: ${l.map(ad).join(', ')}.`, 'dagit'); if (s.sinif === 'kumarbaz') s.hak = 3; }
  d.ilk = b.tam(b.n); b.yaz(`${b.ad(d.ilk)} başlıyor.`); basla(b, d.ilk);
}
const gorevOlur = (b, g) => !((g === 'g2' && !acik(b, 'saldiri')) || (g === 'g3' && !acik(b, 'saldiri')) || (['g5', 's8'].includes(g) && !acik(b, 'yakin')) || (g === 's2' && !acik(b, 'olay')));
function sinifSec(b, k, x) { b.d.s[k].sinif = x; b.yap(k, `sınıfını seçti: ${SINIF[x][0]}`, 'marsbas', `${SINIF[x][0]} oldun. ${SINIF[x][1][0]}`); }

// ---- kartların hedefi ve seçenekleri; boş liste → şimdi oynanamaz
function secenekler(b, k, c) {
  const d = b.d, s = d.s[k], v = vurulur(d, k), h = (l) => l.map((t) => ({ h: t })), var_ = (l) => (l.length ? [{}] : []), ark = arkadas(d, k), arkY = ark.filter((i) => !d.s[i].bitti);
  switch (c) {
    case 'A4': case 'R1': return c === 'R1' ? [{}] : var_(rakip(d, k)); case 'A5': return var_(yakinRakip(d, k, s.kalkan ? 5 : 3)); case 'A12': return var_(yakinRakip(d, k, 6)); case 'A7': return h(v.filter((i) => uzak(d, k, i) <= 5)); case 'A14': return var_(onde(d, k)); case 'A15': return h(v.filter((i) => !d.s[i].cekKilit)); case 'A13': return h(v.filter((i) => !d.s[i].muhur)); case 'A1': case 'A10': case 'M2': return h(v.filter((i) => !d.s[i].dur));
    case 'A2': return h(v.filter((i) => !d.s[i].ters)); case 'A3': case 'A6': case 'A8': case 'A9': case 'A11': case 'A16': case 'M4': case 'R2': case 'B3': return h(v); case 'R3': return h(v.filter((i) => d.s[i].el.length));
    case 'D8': return ark.length ? h(arkY) : [{}]; case 'D5': return kotuler(s) || (s.bitti ? 0 : 1) ? [{}] : [];
    case 'H4': return var_(hepsi(d).filter((i) => i !== k && !d.s[i].bitti && d.s[i].mil > s.mil)); case 'H7': return h(hepsi(d).filter((i) => i !== k && !d.s[i].bitti && !d.s[i].kalkan && uzak(d, k, i) <= 8 && d.s[i].mil < d.hedef * 0.85 && d.s[i].mil !== s.mil)); case 'H8': return [0, 1, 2, 3, 4].filter((o) => o !== ortam(d, k)).map((o) => ({ o })); case 'H9': return ark.length ? h(arkY) : [{}]; case 'H10': return d.tur.limit > 2 ? [] : [{}]; case 'H11': return s.el.length > 1 ? [{}] : [];
    case 'M3': return acik(b, 'parca') ? (s.motor && s.lastik ? [{ o: 'motor' }, { o: 'lastik' }] : [{}]) : []; case 'F1': return [{}]; case 'F3': return h(onde(d, k).filter((i) => uzak(d, k, i) <= 4)); case 'F4': return var_(yakinRakip(d, k, 2)); case 'R4': return [1, 2, 3].filter((n) => s.el.length > n).map((n) => ({ o: n }));
    case 'P1': return ark.length ? arkY.flatMap((i) => (d.s[i].mil === s.mil ? [] : s.bitti ? [] : [...(uzak(d, k, i) <= 15 ? [{ h: i, o: 'cek' }] : []), ...(d.s[i].mil > s.mil ? [{ h: i, o: 'git' }] : [])])) : [{}]; case 'P3': return ark.length ? h(arkY) : [{}]; case 'B2': return [{}];
    case 'L1': return [...(s.bitti ? [] : [{ o: 'ben' }]), ...arkY.map((h1) => ({ h: h1, o: 'ark' })), ...(rakip(d, k).length && !s.bitti ? [{ o: 'lider' }] : [])]; case 'L2': { const l = v.filter((i) => uzak(d, k, i) <= 4); return l.length && !s.bitti ? h(l) : [{}]; } case 'L3': return h(v.filter((i) => d.s[i].son >= 8 && !d.s[i].dur)); case 'L4': return bolge(d, s.mil) < 4 ? [{}] : []; case 'G2': return [{}]; case 'G4': return var_(yakinRakip(d, k, 5));
    default: return [{}];
  }
}
const SALDIRGAN = new Set(['R1', 'F1', 'G2']); // saldırı sayılır ama hedefsiz de oynanır
function oynanir(b, k, c) {
  const d = b.d, s = d.s[k], t = tur(c);
  if (d.tur.oynanan >= d.tur.limit) return [];
  if (s.bitti) return YARDIM.has(c) && arkadas(d, k).some((i) => !d.s[i].bitti && (c !== 'M1' && c !== 'P4' || kotuler(d.s[i]))) ? secenekler(b, k, c) : [];
  if (t === 'S' && (s.kilit || d.tur.saldirmaz || d.sisTur)) return [];
  if (t === 'H' && s.hizKilit && s.motor !== 'm3') return [];
  return secenekler(b, k, c);
}
const KART_SES = { A1: 'civisac', A2: 'patinaj', A3: 'camursic', A4: 'siren', A5: 'patlama', A6: 'motorbogul', A7: 'benzin', A8: 'svbuz', A10: 'lastikpat', A12: 'kaza', A13: 'civisac', A14: 'ruzgartunel', A16: 'benzin', D5: 'svvinc', D7: 'bijon', D11: 'benzin', D13: 'svvinc', H1: 'svnitro', H2: 'motorac', H3: 'svnitro', H4: 'gazkok', H6: 'gazkok', H7: 'patinaj', H9: 'korna', H13: 'svnitro', H14: 'gazkok', M1: 'tamir', M2: 'tamir', M3: 'bijon', K2: 'gazkok', K3: 'svnitro', F1: 'patinaj', F2: 'patinaj', F3: 'patinaj', F4: 'patinaj', R1: 'yikim', R3: 'svvinc', P1: 'korna', P4: 'siren', L1: 'svheli', L2: 'svvinc', L3: 'siren', L4: 'siren', G2: 'kamyongec', G4: 'korna' };

function etki(b, k, c, { h, o }) {
  const d = b.d, s = d.s[k], g = (x) => git(b, k, x), v = (l, f) => saldiri(b, k, l, f), tek = [h], H = (x) => g(hm(d, k, x)), T = (i) => d.s[i], ark = arkadas(d, k), of = lider(d, rakip(d, k)), polis = (t) => { if (t && s.sinif === 'polis') gorev(b, k, 's7'); };
  const patlamaz = (t) => T(t).lastik === 'l3';
  switch (c) {
    case 'A1': v(tek, (t) => (patlamaz(t) ? yavaslat(b, t) : dur(b, t))); break;
    case 'A2': { const y = T(h).yavas > 0; v(tek, (t) => { tersle(b, t); if (y && t === h) { kombo(b, 'Buzda Kaydır'); geri(b, t, 2); } }); break; }
    case 'A3': v(tek, (t) => yavaslat(b, t, 2)); break;
    case 'A4': v([of], (t) => { dur(b, t); rastgeleAt(b, t); }); break;
    case 'A5': { const m = s.kalkan ? 5 : 3; if (m === 5) kombo(b, 'Zırhlı Darbe'); v(yakinRakip(d, k, m), (t) => { geri(b, t, 3); yavaslat(b, t); }); break; }
    case 'A6': v(tek, (t) => { if (T(t).motor === 'm3') return void b.yap(t, 'soğutma sistemiyle etkilenmedi'); T(t).hizKilit = 1; b.yap(t, 'bir tur hız kartı oynayamaz', undefined, 'Bir tur hız kartı oynayamazsın'); }); break;
    case 'A7': { const x = uzak(d, k, h) <= 2 ? 5 : 3; if (x === 5) kombo(b, 'Takip Avı'); if (v(tek, (t) => { geri(b, t, x); b.yap(t, `${x} mil geri düştü`); })) g(x); break; }
    case 'A8': v(tek, (t) => { yavaslat(b, t); if (ortam(d, t) === 2) tersle(b, t); }); break;
    case 'A9': case 'A16': v(tek, (t) => { const n = c === 'A9' ? 1 : 2; T(t).gazKilit = Math.max(T(t).gazKilit, n); b.yap(t, `${n === 1 ? 'bir' : 'iki'} tur Tam Gaz seçemez`, undefined, `${n === 1 ? 'Bir' : 'İki'} tur Tam Gaz seçemezsin`); }); break;
    case 'A10': v(tek, (t) => { if (!patlamaz(t)) dur(b, t); yavaslat(b, t); }); break;
    case 'A11': v(tek, (t) => rastgeleAt(b, t)); break;
    case 'A12': v(yakinRakip(d, k, 6), (t) => dur(b, t)); break;
    case 'A13': v(tek, (t) => { T(t).muhur = 2; b.yap(t, 'altına gecikmeli tuzak aldı', undefined, 'Altına tuzak kondu, iki tur sonra patlayacak'); }); break;
    case 'A14': v([onde(d, k)[0]], (t) => { T(t).hizEk -= 2; b.yap(t, 'rüzgâra karşı kaldı, hızı 2 azaldı', undefined, 'Rüzgâra karşı kaldın, hızın 2 azaldı'); }); break;
    case 'A15': v(tek, (t) => { T(t).cekKilit = 1; b.yap(t, 'bir tur kart çekemez', undefined, 'Bir tur kart çekemezsin'); }); break;
    case 'D1': kalkan(b, k); if (s.ayna) { kombo(b, 'Çift Yansıma'); cek(b, k); } break;
    case 'D2': kalkan(b, k, 2); break;
    case 'D3': s.ortB = Math.max(s.ortB, 2); break;
    case 'D4': s.ayna = 1; break;
    case 'D5': if (temizle(b, k) >= 2) { kombo(b, 'Temiz Çıkış'); g(4); } break;
    case 'D6': s.tampon = 1; break;
    case 'D7': temizle(b, k, ['yavas']); g(2); break;
    case 'D8': if (h === undefined) { kalkan(b, k); g(2); } else { temizle(b, h, undefined, k); kalkan(b, h); s.siper = 1; gorev(b, k, 's5'); } break;
    case 'D9': s.guvende = 1; d.tur.saldirmaz = true; cek(b, k, 2); break;
    case 'D10': if (temizle(b, k, ['ters'])) b.yap(k, 'yönünü düzeltti', 'fren'); g(4); break;
    case 'D11': s.kilit = 0; temizle(b, k, ['yavas']); g(3); break;
    case 'D12': s.gizli = 2; break;
    case 'D13': s.vinc = 1; break;
    case 'D14': s.ortB = Math.max(s.ortB, 3); cek(b, k); break;
    case 'H1': if (s.gaz) { kombo(b, 'Nitro Patlama'); H(10); } else H(7); break;
    case 'H2': H(4); cek(b, k); break;
    case 'H3': hizlan(s, 5, 2); break;
    case 'H4': { const t = hepsi(d).filter((i) => i !== k && !T(i).bitti && T(i).mil > s.mil).sort((x, y) => T(x).mil - T(y).mil)[0]; H(hizi(T(t)) + T(t).son); break; }
    case 'H5': zarAt(b, k, 'H5'); break;
    case 'H6': H(yakinRakip(d, k, 2).length ? 8 : 3); break;
    case 'H7': { const x = s.mil, y = T(h).mil; s.mil = y; T(h).mil = x; gecis(b, k, x); gecis(b, h, y); b.yap(k, `${b.ad(h)} oyuncusuyla yer değiştirdi, ${s.mil}. mile geldi`, undefined, `${b.ad(h)} oyuncusuyla yer değiştirdin, ${s.mil}. mildesin`); break; }
    case 'H8': d.zorla = { o, kalan: b.n }; b.yaz(`Bütün pist bir tur ${ORTAM[o][0]} oldu.`, 'yol'); break;
    case 'H9': if (h === undefined) H(5); else { git(b, h, 6); gorev(b, k, 's5'); } break;
    case 'H10': d.tur.limit = 4; break;
    case 'H11': { const n = s.el.length; s.el.forEach((x) => atiga(s, x)); s.el = []; cek(b, k, n); H(2); break; }
    case 'H12': { const x = birCek(b, k), l = x && x !== 'H12' ? secenekler(b, k, x).filter(() => !(tur(x) === 'S' && (s.kilit || d.tur.saldirmaz || d.sisTur))) : []; if (x) atiga(s, x); if (!l.length) { b.yaz(x ? `${ad(x)} çıktı, oynanamadı.` : 'Kart çıkmadı.'); g(3); } else oynat(b, k, x, b.sec(l), true); break; }
    case 'H13': H((ortam(d, k) + 1) * 2); break;
    case 'H14': H(of !== undefined && T(of).mil - s.mil >= 15 ? 12 : 4); break;
    case 'M1': if (s.bitti) { ark.forEach((i) => temizle(b, i, undefined, k)); } else { temizle(b, k); g(3); } break;
    case 'M2': v(tek, (t) => { dur(b, t); yavaslat(b, t); }); break;
    case 'M3': if (!s.motor && !s.lastik) parcaVer(b, k); else { parcaVer(b, k, o || (s.motor ? 'motor' : 'lastik'), true); g(3); } break;
    case 'M4': v(tek, (t) => { T(t).gaz = T(t).gazM = 0; T(t).hizEk -= 2; b.yap(t, 'frene bastı, hızı 2 azaldı', 'fren', 'Motorun kilitlendi, hızın 2 azaldı'); }); break;
    case 'K1': s.ayna = 1; g(3); break;
    case 'K2': s.ortB = Math.max(s.ortB, 1); H(8); break;
    case 'K3': s.sis = 1; d.tur.saldirmaz = true; g(3); break;
    case 'K4': { const q = bolge(d, s.mil); H(q === 4 ? 5 : Math.min(10, dilim(d) * (q + 1) + 1 - s.mil)); break; }
    case 'F1': v(yakinRakip(d, k, 3), (t) => yavaslat(b, t)); g(5); break;
    case 'F2': s.ters = 0; hizlan(s, 4, 1, true); H(4); break;
    case 'F3': { const m = T(h).mil - s.mil + 5; v(tek, (t) => yavaslat(b, t)); H(m); break; }
    case 'F4': yakinlik(b, k, yakinRakip(d, k, 2)[0], 2); break;
    case 'R1': kalkan(b, k, 2); if (of !== undefined) v([of], (t) => dur(b, t)); break;
    case 'R2': { const n = T(h).kalkan; T(h).kalkan = 0; b.yap(h, n ? `${n} kalkanını yitirdi` : 'kalkansız yakalandı', 'zirhkir'); if (n) { kombo(b, 'Hurda Patlaması'); parcaVer(b, k); } gorev(b, k, 'g2'); g(6); break; }
    case 'R3': v(tek, (t) => { const q = t === h ? k : h, l = T(t).el; if (!l.length) return; const [x] = l.splice(b.tam(l.length), 1); T(q).el.push(x); b.yap(t, 'bir kartını kaptırdı', undefined, `${ad(x)} kartını kaptırdın`); b.ozel(q, `${ad(x)} aldın.`); }); break;
    case 'R4': { const l = enZayif(s.el, o); l.forEach((x) => elden(s, x)); b.ozel(k, `Attıkların: ${l.map(ad).join(', ')}.`); cek(b, k, l.length); H(l.length * 2); break; }
    case 'P1': if (h === undefined) g(5); else if (o === 'cek') { const x = s.mil - T(h).mil; if (x > 0) git(b, h, x); else { geri(b, h, -x); b.yap(h, 'yanına çekildi', undefined, 'Kaptanın yanına çekildin'); } gorev(b, k, 's5'); } else g(Math.min(12, T(h).mil - s.mil)); kalkan(b, k); break;
    case 'P2': if (!ark.length) { kalkan(b, k, 2); g(3); } else { const y = ark.filter((i) => !T(i).bitti), km = !s.bitti && y.some((i) => uzak(d, k, i) <= 5); [k, ...y].forEach((i) => { kalkan(b, i); git3(b, i); }); gorev(b, k, 's5'); if (km) { kombo(b, 'Kaptan Emri'); [k, ...y].forEach((i) => cek(b, i)); } } break;
    case 'P3': hizlan(h === undefined ? s : T(h), 4, 2); if (h !== undefined) gorev(b, k, 's5'); break;
    case 'P4': [k, ...ark].forEach((i) => { T(i).kilit = 0; temizle(b, i, ['yavas'], k); }); if (ark.length) gorev(b, k, 's5'); cek(b, k); break;
    case 'B1': zarAt(b, k, 'B1'); break;
    case 'B2': { const l = hepsi(d).map((i) => { const e = T(i).el, y = []; for (let n = 0; n < 2 && e.length; n++) y.push(...e.splice(b.tam(e.length), 1)); return y; }); l.forEach((y, i) => { const q = b.sonraki(i); T(q).el.push(...y); if (y.length) b.ozel(q, `Çarktan ${y.map(ad).join(', ')} geldi.`); }); b.yaz('Herkes iki kartını yanındakine verdi.', 'karistir'); break; }
    case 'B3': v(tek, (t) => { if (t !== h) return; let x, y; do { x = b.tam(6) + 1; y = b.tam(6) + 1; } while (x === y); b.yaz(`Bahis zarları: ${b.ad(k)} ${x}, ${b.ad(h)} ${y}.`, 'zar'); const kz = x > y ? k : h, ky = x > y ? h : k; git(b, kz, 8); geri(b, ky, 3); b.yap(ky, '3 mil geri düştü'); }); break;
    case 'B4': s.hile = 1; g(2); break;
    case 'L1': if (o === 'lider') polis(v([of], (t) => { yavaslat(b, t); rastgeleAt(b, t); })); else { const i = o === 'ark' ? h : k; temizle(b, i, ['dur', 'yavas'], k); git(b, i, 6); } if (o !== 'lider' && ortam(d, k) === 0 && !s.bitti) { kombo(b, 'Polis Kıskacı'); kalkan(b, k); } break;
    case 'L2': temizle(b, k); kalkan(b, k); if (h !== undefined) polis(v(tek, (t) => { geri(b, t, 2); dur(b, t); })); if (ortam(d, k) === 0 && !s.bitti) { kombo(b, 'Polis Kıskacı'); kalkan(b, k); } break;
    case 'L3': polis(v(tek, (t) => { dur(b, t); rastgeleAt(b, t); })); break;
    case 'L4': d.barikat.push({ mil: dilim(d) * (bolge(d, s.mil) + 1), kim: k }); break;
    case 'G1': kalkan(b, k, 2); hizlan(s, 3, 1, true); break;
    case 'G2': v(rakip(d, k).filter((i) => s.mil >= T(i).mil && s.mil - T(i).mil <= 5), (t) => yavaslat(b, t)); g(3); break;
    case 'G3': d.tur.konvoy = true; kalkan(b, k); break;
    case 'G4': v(yakinRakip(d, k, 5), (t) => { T(t).ayna = 0; T(t).gaz = T(t).gazM = 0; geri(b, t, 2); b.yap(t, 'kornadan ürktü, 2 mil geri düştü'); }); break;
    default:
  }
}
const git3 = (b, i) => { if (!b.d.s[i].bitti) git(b, i, 3); };
function oynat(b, k, c, sec, kor) {
  const d = b.d, s = d.s[k], t = tur(c);
  const hedef = sec.h !== undefined && t !== 'D' ? `${b.ad(sec.h)} oyuncusuna ` : '';
  b.yap(k, `${kor ? 'desteden ' : ''}${hedef}${ad(c)} oynadı`, KART_SES[c] || (t === 'D' ? 'zirh' : 'kart'));
  etki(b, k, c, sec);
  if (s.sinif === 'hurdaci' && t !== 'H' && !d.tur.hurda && !s.bitti) { d.tur.hurda = true; if (cek(b, k).length) gorev(b, k, 's4'); }
  if (t === 'S' && b.m.durum === 'oynaniyor') radar(b, k);
}

const A = (id, a, v = 'acik') => ({ id, ad: a, v, secenekler: [['acik', 'Açık'], ['kapali', 'Kapalı']] });
export default {
  id: 'sonviraj', ad: 'Son Viraj', surum: 17, tur: 'kart', ipucuYok: true, enAz: 2, enCok: 6, kisi: 3, sure: '25 dakika',
  ozet: 'Sürücünü seç, vitesini ayarla, kartlarınla rakiplerini durdur. Bitişe ilk varan kazanır.',
  kurallar: [
    'Her oyuncu bir sürücü sınıfı ve gizli bir görev seçer. Yarış 0. milden bitişe kadardır; pist beş ortama bölünür: Şehir İçi, Otoyol, Buzlu Dağ, Çamurlu Orman, Çöl.',
    'Sıran gelince önce ortam olayı çıkabilir. Sonra en çok iki kart oynar ve vites seçersin. Güvenli Sürüş hızın kadar, yani 5 mil götürür ve bir kart fazla çektirir. Tam Gaz\'da zar atılır: 3 ve üstünde 9 mil, altında 3 mil gidersin.',
    'Her tur sonunda bir kart çekersin. Elinde altıdan çok kart kalırsa fazlasını atarsın.',
    'Durmuş araç o tur gitmez, yavaşlamış araç yarım gider, ters dönmüş araç geri gider. Durmaktan kurtulan araç bir tur yeniden durdurulamaz.',
    'Saldırı gelince önce ayna, sonra kalkan, sonra arkadaşının siperi bakılır. Ayna saldırıyı saldırana çevirir, kalkan bir saldırıyı durdurur.',
    'Turunun sonunda bir rakiple aranda en çok 2 mil varsa yakınlık olayı çıkabilir: omuz atma, rüzgâr tüneli, tampon çarpışması, kart takası, kıvılcım, gölgeleme.',
    ...ORTAM.map(([a, m]) => `${a}: ${m}.`),
    'Pistin yüzde otuz beşinde ikinci, yüzde yetmiş beşinde üçüncü seviyeye çıkarsın; sınıfının yeteneği güçlenir. Geri düşsen de seviyen kalır.',
    'Aracında bir motor bir lastik yuvası vardır. Parça bulunca boş yuvaya takılır, yuva doluysa değiştirir ya da hurdaya verip 3 mil alırsın.',
    'Hava maçın başında belirlenir. Sağanak yağışta yavaşlayan daha az gider ve Tam Gaz 4 ve üstünde tutar. Gece sisinde rakiplerin kart sayısı gizlenir, yakınlık olayı sıklaşır.',
    'Biri bitişi geçince tur son oyuncuya kadar tamamlanır. Birden çok geçen varsa bitişi en çok aşan kazanır. Takımlı oyunda takımın bütün araçları geçmelidir; bitiren oyuncu her tur bir destek ya da savunma kartı oynar.',
  ],
  cesitler: [
    ...Object.values(SINIF).map(([a, l]) => [`Sınıf: ${a}`, l.map((x, i) => `${i + 1}. seviye: ${x}.`).join(' ')]),
    ['Takımlı konvoy', 'Dört ya da altı kişiyle. Birer atlayarak oturanlar aynı takımdadır. Takım arkadaşına saldırılmaz.'],
    ['Etaplı maç', 'Üç ya da beş yarış, ya da puan hedefi. Kalabalık masada birinci 3, ikinci 1 puan alır; iki kişide ve takımda kazanan 1 puan.'],
    ['Kombolar', 'Bazı kartlar uygun anda güçlenir: hızlanmışken Nitro 10 mil, kalkanlıyken Şok Dalgası 5 mil menzil, yavaşlamış rakibe Ters Şerit 2 mil geri iter.'],
  ],
  ayarlar: [
    { id: 'mod', ad: 'Mod', v: 'tek', secenekler: [['tek', 'Herkes tek başına'], ['takim', 'Takımlı konvoy']], goster: (a, n) => n === 4 || n === 6 },
    { id: 'mil', ad: 'Pist', v: '100', secenekler: [['60', '60 mil, hızlı'], ['100', '100 mil'], ['150', '150 mil, uzun']] },
    { id: 'etap', ad: 'Maç', v: '1', secenekler: [['1', 'Tek yarış'], ['3', '3 etap'], ['5', '5 etap'], ['p5', '5 puana kadar'], ['p10', '10 puana kadar']] },
    { ...A('sinifDegis', 'Her etapta yeni sınıf', 'kapali'), goster: (a) => a.etap !== '1' },
    { id: 'hava', ad: 'Hava', v: 'rastgele', secenekler: [['rastgele', 'Rastgele'], ['acik', 'Açık'], ['yagis', 'Sağanak'], ['sis', 'Gece sisi']] },
    A('olay', 'Ortam olayları'), A('gorev', 'Gizli görevler'), A('parca', 'Araç parçaları'), A('yakin', 'Yakınlık olayları'),
    A('saldiri', 'Saldırı kartları'), A('efsane', 'Efsanevi kartlar'), A('sinifkart', 'Sınıf kartları'),
    ...Object.keys(KART).map((c) => ({ ...A(`y_${c}`, `${SINIF_KARTI[c] ? SINIF[SINIF_KARTI[c]][0] : TUR[tur(c)]}: ${ad(c)}`), grup: 'Kart kuralları' })),
  ],
  kur(b) { Object.assign(b.d, { hedef: +b.ayar.mil || 100, takimli: b.ayar.mod === 'takim' && (b.n === 4 || b.n === 6), puan: b.m.koltuklar.map(() => 0), etap: 1 }); etapKur(b, b.m.koltuklar.map(() => null)); },
  hamleler(d, k, b) {
    const s = d.s[k];
    switch (d.asama) {
      case 'sinif': return Object.keys(SINIF).map((x) => ({ k: 'sinif', x }));
      case 'gorev': return s.teklif.map((x) => ({ k: 'gorev', x }));
      case 'zar': return [{ k: 'kalsin' }, { k: 'yeniden' }];
      case 'parca': return [{ k: 'tak' }, { k: 'erit' }];
      case 'at': return [...new Set(s.el)].map((c) => ({ k: 'at', c }));
      case 'olay': return d.olay === 'agac' ? [{ k: 'evet' }, { k: 'gec' }] : [...[...new Set(s.el)].filter((c) => d.olay === 'tamir' || tur(c) === 'S').map((c) => ({ k: 'ver', c })), { k: 'gec' }];
      default: return [...(s.bitti || s.dur ? [{ k: 'bekle' }] : [{ k: 'guvenli' }, ...(gazVar(d, k) ? [{ k: 'gaz' }] : [])]), ...[...new Set(s.el)].flatMap((c) => oynanir(b, k, c).map((x) => ({ k: 'kart', c, ...x })))];
    }
  },
  oyna(b, k, h) {
    const d = b.d, s = d.s[k];
    switch (h.k) {
      case 'sinif': sinifSec(b, k, h.x); return secim(b, k);
      case 'gorev': s.gorev = { id: h.x, n: 0, ok: false }; b.ozel(k, `Gizli görevin ${GOREV[h.x][0]}: ${GOREV[h.x][1]}.`, 'secildi'); return secim(b, k);
      case 'kalsin': { const z = d.zarB; d.zarB = null; zarCoz(b, k, z.is, z.z); if (z.is === 'gaz') return; break; }
      case 'yeniden': { const z = d.zarB; s.hak--; z.z = b.tam(6) + 1; b.yap(k, `yeniden attı, ${z.z} geldi`, 'zar', `Yeniden attın, ${z.z} geldi`); if (z.z >= 5) gorev(b, k, 's6'); if (!s.hak) { d.zarB = null; zarCoz(b, k, z.is, z.z); if (z.is === 'gaz') return; } break; }
      case 'tak': { const p = d.parcalar.shift(); s[PARCA[p][1]] = p; b.yap(k, `${PARCA[p][0]} taktı`, 'bijon'); break; }
      case 'erit': d.parcalar.shift(); b.yap(k, 'parçayı hurdaya verdi', 'tamir'); git(b, k, 3); break;
      case 'at': elden(s, h.c); b.yap(k, 'fazla kartını attı', 'kart', `${ad(h.c)} attın`); break;
      case 'ver': { const o = d.olay; d.olay = null; elden(s, h.c); b.yap(k, 'bir kartını verdi', 'kart', `${ad(h.c)} verdin`); if (o === 'tamir') kalkan(b, k); else git(b, k, 6); break; }
      case 'evet': { d.olay = null; const t = onde(d, k)[0]; if (t !== undefined) { b.yap(k, `ağacı ${b.ad(t)} oyuncusunun önüne devirdi`, 'svagac'); saldiri(b, k, [t], (x) => dur(b, x)); } break; }
      case 'gec': d.olay = null; break;
      case 'kart': d.tur.oynanan++; elden(s, h.c); oynat(b, k, h.c, { h: h.h, o: h.o }); break;
      case 'guvenli': return hareket(b, k);
      case 'gaz': zarAt(b, k, 'gaz'); if (!d.zarB) return; break;
      case 'bekle': if (!s.bitti) { b.yap(k, 'durdu, bu turu bekleyerek geçti', 'motorsus'); s.son = 0; s.seri = 0; } return turSonu(b, k);
      default:
    }
    devam(b, k);
  },
  bot(b, k, z) {
    const d = b.d, s = d.s[k], l = this.hamleler(d, k, b);
    if (d.asama === 'sinif' || d.asama === 'gorev') return b.sec(l);
    if (d.asama === 'zar') { const q = d.zarB, kotu = q.is === 'cukur' ? 1 : ['kirmizi', 'serap', 'H5', 'gaz'].includes(q.is) ? 2 : 3; return { k: q.z <= kotu && z > 0 ? 'yeniden' : 'kalsin' }; }
    if (d.asama === 'parca') return { k: z && b.r() < 0.4 ? 'tak' : 'erit' };
    if (d.asama === 'at') return { k: 'at', c: enZayif(s.el, 1)[0] };
    if (d.asama === 'olay') { if (d.olay === 'agac') return { k: 'evet' }; const c = enZayif(l.filter((h) => h.c).map((h) => h.c), 1)[0]; return z ? { k: 'ver', c } : { k: 'gec' }; }
    const kart = l.filter((h) => h.k === 'kart'), r = rakip(d, k), ld = lider(d, r), fark = ld === undefined ? 0 : d.s[ld].mil - s.mil, yakin = yakinRakip(d, k, 2).length > 0, kotu = kotuler(s);
    const vites = () => { const g = l.find((h) => h.k === 'gaz'); if (!g) return l[0]; if (z === 0) return l[0]; if (z === 2 && ortam(d, k) === 2 && !s.kalkan) return l[0]; return fark >= (z === 2 ? 2 : 10) || (z === 2 && s.el.length >= 4) || b.r() < 0.35 ? g : l[0]; };
    if (!kart.length) return vites();
    if (z === 0) return d.tur.oynanan < 1 && b.r() < 0.5 ? b.sec(kart) : vites();
    const puan = (h) => {
      const c = h.c, t = tur(c), x = h.h, q = x !== undefined && r.includes(x) ? d.s[x] : null; let p = 0;
      if (['D5', 'M1', 'L2'].includes(c)) p = kotu * 9 - 3; else if (c === 'D10') p = s.ters ? 16 : 4; else if (c === 'D7' || c === 'D11') p = 3 + (s.yavas ? 5 : 0); else if (['D1', 'D2', 'D12', 'G1', 'P2', 'R1'].includes(c)) p = s.kalkan ? 1 : 7; else if (['D4', 'K1'].includes(c)) p = s.ayna ? -1 : 6; else if (c === 'D13') p = s.vinc ? -1 : 2; else if (['D3', 'D14'].includes(c)) p = s.ortB ? 0 : 4; else if (c === 'D6') p = s.tampon ? -1 : yakin ? 9 : 3; else if (c === 'D9') p = 5; else if (c === 'D8') p = x === undefined ? 5 : kotuler(d.s[x]) * 7 + 2; else if (c === 'K3') p = 5;
      else if (t === 'S') { p = 6 + (q ? (x === ld ? 3 : 0) - (q.kalkan || q.ayna ? 5 : 0) + (q.mil - s.mil) / 12 : fark > 0 ? 3 : 0) + (KART[c][2] === 'N' || KART[c][2] === 'E' ? 3 : 0); if (z === 2 && yakin && c === 'A5') p += 6; if (z === 2 && c === 'R2' && q && q.kalkan) p += 6; } else {
        p = { H1: 8, H2: 7, H3: 9, H4: 9, H5: 7, H6: yakin ? 11 : 3, H7: q && q.mil > s.mil ? 9 + q.mil - s.mil : x !== undefined && d.s[x].mil > s.mil && !q ? 0 : -9, H8: 0, H9: 6, H10: s.el.length > 4 ? 5 : 0, H11: s.el.length < 3 ? 4 : 1, H12: 4, H13: (ortam(d, k) + 1) * 2, H14: fark >= 15 ? 13 : 4, M3: 4, K2: 10, K4: 8, F2: 9, F3: 10, F4: 3, R4: 4 + (h.o || 0), B1: 7, B2: 0, B4: 4, L4: 4, G3: 8 }[c] ?? 4;
        if (s.dur && ['H3', 'F2', 'G3'].includes(c)) p = -1; if (s.dur && c === 'G3') p = -1;
      }
      if (c === 'P1' || c === 'P3' || c === 'P4' || c === 'L1') p = c === 'L1' ? (h.o === 'lider' ? (fark > 0 ? 7 : 3) : 7 + (h.o === 'ben' ? kotu * 3 : 0)) : 6;
      return p + b.r() * (z === 2 ? 1 : 3);
    };
    const e = kart.map((h) => [puan(h), h]).sort((x, y) => y[0] - x[0])[0];
    return e[0] >= (d.tur.oynanan && s.el.length <= 3 ? 6 : 4) ? e[1] : vites();
  },
  gorunum(b, k) {
    const d = b.d, s = d.s[k], benim = d.sira === k && b.m.durum === 'oynaniyor', l = benim ? this.hamleler(d, k, b) : [], bul = (a) => l.find((h) => h.k === a), ey = [], bol = [];
    const durumlar = (i, ben) => { const q = d.s[i]; return [q.kalkan && `${q.kalkan} kalkan`, q.ayna && 'ayna', q.dur && 'duruyor', q.yavas && `${q.yavas} tur yavaş`, q.ters && 'ters', q.gaz && `${q.gaz} tur hızlı`, q.ortB && 'ortam koruması', q.tampon && 'tampon güvencesi', q.vinc && 'vinç hazır', q.gizli && 'gizli kalkan', q.sis && 'sis içinde', q.guvende && 'güvende', q.muhur && 'altında tuzak', q.kilit && 'saldıramaz', q.gazKilit && 'Tam Gaz kilitli', q.hizKilit && 'hız kartı kilitli', q.cekKilit && 'kart çekemez', ben && q.sinif === 'kumarbaz' && q.hak && `${q.hak} yeniden atma`].filter(Boolean); };
    const yer = (i) => (d.s[i].bitti ? 'bitişte' : `${d.s[i].mil}. mil, ${ORTAM[bolge(d, d.s[i].mil)][0]}`);
    const secimde = ['sinif', 'gorev'].includes(d.asama);
    let durum = [yer(k), ...durumlar(k, true)].join(', '), kisa = durum;
    if (secimde) { durum = kisa = benim ? (d.asama === 'sinif' ? 'Sürücü sınıfını seç' : 'Gizli görevini seç') : `${b.ad(d.sira)} seçim yapıyor`; }
    if (benim && d.asama === 'oyna') { const kalan = d.tur.limit - d.tur.oynanan; durum += s.bitti ? '. Bir destek kartı oynayabilirsin' : s.dur ? '. Bu tur gidemezsin' : ''; durum += kalan ? `. ${kalan} kart hakkın var` : '. Kart hakkın bitti'; }
    if (benim && d.asama === 'zar') durum = kisa = `${d.zarB.z} attın. ${s.hak} yeniden atma hakkın var`;
    if (benim && d.asama === 'parca') { const p = PARCA[d.parcalar[0]], e = PARCA[s[p[1]]]; durum = kisa = `${p[0]} buldun: ${p[2]}. Takılı olan ${e[0]}: ${e[2]}`; }
    if (benim && d.asama === 'at') durum = kisa = `Elinde ${s.el.length} kart var, ${s.el.length - EL} tanesini at`;
    if (benim && d.asama === 'olay') durum = kisa = { tamir: 'Belediye Tamiri: bir kart ver, bir kalkan al', takviye: 'Zincir Takviyesi: bir saldırı kartı ver, 6 mil al', agac: `Düşen Ağaç: öndeki ${d.olay === 'agac' ? b.ad(onde(d, k)[0] ?? k) : ''} durabilir` }[d.olay];
    const ekle = (a, e, o) => { const h = bul(a); if (h) ey.push({ e, h, ...o }); };
    ekle('yeniden', 'Yeniden at'); ekle('kalsin', 'Kalsın', { ana: true }); ekle('erit', 'Hurdaya ver, 3 mil'); ekle('tak', 'Tak', { ana: true }); ekle('gec', 'Geç'); ekle('evet', 'Ağacı devir', { ana: true });
    ekle('guvenli', 'Güvenli Sürüş'); ekle('gaz', 'Tam Gaz'); ekle('bekle', s.bitti ? 'Turu bitir' : 'Bekle', { ana: true });
    const hedefSoz = (c, h) => { if (h.h === undefined) return { ben: 'Kendi aracım', lider: 'Lideri yavaşlat', motor: 'Motoru değiştir', lastik: 'Lastiği değiştir' }[h.o] || (c === 'H8' ? ORTAM[h.o][0] : c === 'R4' ? `${h.o} kart at` : 'Kartı oyna'); const q = d.s[h.h]; return `${b.ad(h.h)}${h.o === 'cek' ? ', yanıma çek' : h.o === 'git' ? ', yanına git' : ''}, ${q.bitti ? 'bitişte' : `${q.mil}. mil`}${durumlar(h.h).length ? `, ${durumlar(h.h).join(', ')}` : ''}`; };
    if (secimde && benim) bol.push({ ad: d.asama === 'sinif' ? 'Sınıflar' : 'Görevler', no: d.asama, tur: 'liste', el: true, ogeler: l.map((h) => (d.asama === 'sinif' ? { id: h.x, e: SINIF[h.x][0], deger: SINIF[h.x][1][0], h } : { id: h.x, e: GOREV[h.x][0], deger: `${GOREV[h.x][1]}. Ödülü ${GOREV[h.x][3]}`, h })) });
    else {
      bol.push({ ad: 'Pist', tur: 'pist', ben: k, hedef: d.hedef, hava: d.hava, zorla: d.zorla ? d.zorla.o : -1, araclar: d.s.map((q, i) => ({ mil: q.mil, takim: d.takimli ? i % 2 : -1, durum: q.dur ? 'dur' : q.kalkan ? 'kalkan' : '' })) });
      if (s.sinif && !secimde) {
        const say = {}; s.el.forEach((c) => { say[c] = (say[c] || 0) + 1; });
        bol.push({ ad: `Elin, ${s.el.length} kart`, no: 'el', tur: 'liste', el: true, bos: 'Elinde kart yok', ogeler: Object.keys(say).sort((x, y) => 'SDH'.indexOf(tur(x)) - 'SDH'.indexOf(tur(y)) || x.localeCompare(y)).map((c) => {
          const at = l.find((h) => (h.k === 'at' || h.k === 'ver') && h.c === c), o = l.filter((h) => h.k === 'kart' && h.c === c), cok = o.length > 1 || (o[0] && (o[0].h !== undefined || o[0].o !== undefined));
          return { id: c, e: `${benim && !at && !o.length ? 'Oynanmaz, ' : ''}${TUR[tur(c)]}, ${ad(c)}${say[c] > 1 ? `, ${say[c]} tane` : ''}`, deger: KART[c][3], kart: tur(c), h: at || (o.length && !cok ? o[0] : undefined), secenek: cok ? o.map((h) => ({ e: hedefSoz(c, h), h })) : undefined, soru: ad(c) };
        }) });
        bol.push({ ad: 'Araçlar', no: 'arac', tur: 'liste', kapali: true, ogeler: [...hepsi(d)].sort((x, y) => anahtar(d, y) - anahtar(d, x)).map((i) => ({ id: i, e: `${i === k ? 'Sen' : b.ad(i)}, ${SINIF[d.s[i].sinif][0]} ${d.s[i].sv}. seviye`, deger: [yer(i), ...durumlar(i), i !== k && !d.s[i].bitti && !s.bitti && uzak(d, i, k) <= 2 && !ayni(d, i, k) ? 'sana çok yakın' : '', d.takimli && i !== k ? (ayni(d, i, k) ? 'takım arkadaşın' : 'rakip') : '', d.hava === 'sis' && i !== k && !ayni(d, i, k) ? '' : `${d.s[i].el.length} kart`].filter(Boolean).join(', ') })) });
        bol.push({ ad: 'Aracın ve görevin', no: 'ben', tur: 'liste', kapali: true, ogeler: aracim(d, s) });
      }
    }
    const son = b.m.olaylar.filter((x) => x.m || (x.ozel && x.ozel[k])).slice(-3).map((x) => (x.ozel && x.ozel[k]) || x.m).join(' ');
    return {
      durum, kisa: benim && d.asama !== 'oyna' ? kisa : [yer(k), ...durumlar(k)].join(', '), sahne: secimde ? undefined : ORTAM_KISA[ortam(d, k)], eylemler: ey, bolgeler: bol,
      okumalar: secimde || !s.sinif ? undefined : [['Pist durumu', [...hepsi(d)].sort((x, y) => anahtar(d, y) - anahtar(d, x)).map((i) => `${i === k ? 'Sen' : b.ad(i)}: ${[yer(i), ...durumlar(i)].join(', ')}${i !== k && !d.s[i].bitti && !s.bitti && !ayni(d, i, k) && uzak(d, i, k) <= 2 ? ', sana çok yakın' : ''}`).join('. ') + '.'], ['Kendi durumum', aracim(d, s).map((x) => `${x.e}: ${x.deger}`).join('. ') + '.'], ['Son üç olay', son], ['Ortam ve hava', `${ORTAM[ortam(d, k)].join(': ')}. ${HAVA[d.hava].join(': ')}.`]],
      oyuncular: d.s.map((q, i) => (q.sinif ? [secimde ? SINIF[q.sinif][0] : yer(i), secimde ? '' : `${SINIF[q.sinif][0]} ${q.sv}. seviye`, ...durumlar(i)].filter(Boolean).join(', ') : 'seçiyor') + (b.ayar.etap !== '1' ? `, ${d.puan[i]} puan` : '')),
      bilgi: `${b.ayar.etap !== '1' ? `${d.etap}. etap, ` : ''}${d.turNo}. tur. Hava: ${HAVA[d.hava][0]}.`,
    };
  },
};
const gazVar = (d, k) => !d.s[k].gazKilit && !d.tur.gazYok;
const aracim = (d, s) => [
  { id: 's', e: `${SINIF[s.sinif][0]}, ${s.sv}. seviye`, deger: SINIF[s.sinif][1][s.sv - 1] },
  { id: 'm', e: 'Motor', deger: s.motor ? `${PARCA[s.motor][0]}, ${PARCA[s.motor][2]}` : 'Boş' }, { id: 'l', e: 'Lastik', deger: s.lastik ? `${PARCA[s.lastik][0]}, ${PARCA[s.lastik][2]}` : 'Boş' },
  ...(s.gorev ? [{ id: 'g', e: `Gizli görev, ${GOREV[s.gorev.id][0]}`, deger: s.gorev.ok ? 'Tamamlandı' : `${GOREV[s.gorev.id][1]}. ${s.gorev.n} / ${gorevHedef(d, s.gorev.id)}. Ödülü ${GOREV[s.gorev.id][3]}` }] : []),
];
export { SINIF_KART };
