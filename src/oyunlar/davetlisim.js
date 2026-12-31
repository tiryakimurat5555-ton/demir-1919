// Son Davetli'nin motoru: zamanla ilerler (saniyede 10 adım), saf ve tohumludur; telefon da sunucu da bilmez. Veriler davetliveri.js, şartname belgeler/SON-DAVETLI*.md
// Benim yorumlarım: rolü yalnız sahibi bilir, katil ekibi birbirini bilir. Herkes odasındakini görür; karanlıkta yalnız kaç kişi olduğunu duyar. Üç sabotaj (elektrik, telefon, kapı) aynı anda sürerse katiller kazanır.
// Şartnamenin yüzdeleri yerine konukların ortak görev sayısı var (PAY.kota); mühür bir görev götürür. Zehir 12 saniyede öldürür, toplantıda durur. İntikamcı ilk 125 saniye saldıramaz. Baş Katil atılırsa suç ortağı onun yerine geçer. 13. dakikada gün ağarır, konuklar kazanır.
import { GOREV, HIRSIZG, ISLEV, KARAG, KONUKG, ODA, ROL } from './davetliveri';
export const DT = 0.1, ROLSN = 7, TOPSN = 45;
export const PAY = { gorevN: 6, kota: 0.76, gorevAra: 26, gorevSn: 7, ilk: 1.1, OLDUR: { 4: 46, 5: 34, 6: 23, 7: 40, 8: 28 }, son: 15, intikam: 125, muc: 76, esik: 32, yer: 19, gun: 780 };
const R = (c) => { c.tohum = (c.tohum + 0x6d2b79f5) >>> 0; let x = c.tohum; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const sec = (c, l) => l[Math.floor(R(c) * l.length)], kar = (c, l) => { const y = l.slice(); for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(R(c) * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; } return y; };
const de = (c, k, kod, p) => { c.no++; c.ol.push({ no: c.no, k, kod, ...(p ? { p } : {}) }); }, hep = (c, kod, p) => de(c, undefined, kod, p);
export const komsu = (a, b) => a !== b && Math.abs(ODA[a].x - ODA[b].x) + Math.abs(ODA[a].y - ODA[b].y) === 1, uzak = (a, b) => 2.2 + 0.45 * (Math.abs(ODA[a].x - ODA[b].x) + Math.abs(ODA[a].y - ODA[b].y));
export const taraf = (o) => ROL[o.r][1], sag = (c, j) => c.O[j].can, ekip = (c, k) => (taraf(c.O[k]) === 'c' ? c.O.map((o, j) => (j !== k && taraf(o) === 'c' ? j : -1)).filter((j) => j >= 0) : []);
const icinde = (c, o) => c.O.map((q, j) => (q.can && q.o === o ? j : -1)).filter((j) => j >= 0), izleri = (c, j) => Object.keys(c.O[j].iz).filter((x) => c.O[j].iz[x] > 0);
export const karanlik = (c) => c.kr > 0;
export function kur({ tohum, n, ucuncu = true }) {
  const c = { tohum: tohum >>> 0, n, t: 0, faz: 'rol', fz: ROLSN, no: 0, ol: [], kr: 0, guclu: 0, dok: 0, tel: true, kapi: true, yapilan: 0, can1: true, C: [], oda: ODA.map(() => ({ kilit: 0, samdan: 0, log: [], izi: null })), bil: Array(n).fill(null), ist: { gorev: 0, olu: 0, top: 0 } };
  const rol = ['baskatil']; if (n >= 7) rol.push(sec(c, ['sahtekar', 'sabotajci', 'susturucu'])); if (ucuncu && (n >= 6 || R(c) < 0.5)) rol.push(sec(c, ['hirsiz', 'kiskirtici', 'intikamci'])); rol.push(...kar(c, ['dedektif', 'adli', 'gozcu', 'koruma', 'cilingir', 'sifaci', 'mirasci'])); const l = kar(c, rol.slice(0, n)), basla = kar(c, ODA.map((_, i) => i));
  c.O = l.map((r, k) => { const G = r === 'hirsiz' ? HIRSIZG.slice() : ROL[r][1] === 'k' ? kar(c, KONUKG).slice(0, PAY.gorevN) : kar(c, KARAG).slice(0, 3); return { r, ilkRol: r, o: basla[k % 8], gec: null, can: true, iz: {}, is: null, b: {}, bek: r === 'baskatil' ? PAY.ilk * PAY.OLDUR[n] : r === 'intikamci' ? PAY.intikam : ROL[r][3] ? 8 : 0, hazirDendi: false, hak: r === 'sifaci' || r === 'susturucu' ? 2 : r === 'intikamci' ? 1 : -1, g: G, gt: 0, son: 0, kor: 0, gizli: 0, zeh: 0, zk: -1, zhaz: false, sus: false, muc: 0, not: [] }; });
  c.kota = Math.max(3, Math.round(c.O.filter((o) => taraf(o) === 'k').length * PAY.gorevN * PAY.kota));
  c.O.forEach((o, k) => { if (o.r === 'intikamci') o.hedef = sec(c, c.O.map((_, j) => j).filter((j) => j !== k)); de(c, k, 'basla', { r: o.r }); if (o.hedef !== undefined) de(c, k, 'hedef', { k: o.hedef }); }); return c;
}
const notla = (c, k, kod, p) => { de(c, k, kod, p); const o = c.O[k]; o.not.push([Math.round(c.t), kod, p]); if (o.not.length > 12) o.not.shift(); };
// O odadakilere; karanlıkta kimlik gitmez
const odada = (c, oda, kod, p, haric = []) => c.O.forEach((o, j) => { if (o.o === oda && !haric.includes(j)) de(c, j, kod, karanlik(c) && p.k !== undefined ? { ...p, k: -1, z: undefined } : p); });
const yandan = (c, oda, kod, p) => c.O.forEach((o, j) => { if (o.o >= 0 && komsu(o.o, oda)) de(c, j, kod, p); });
export const gorevi = (c, k) => { const o = c.O[k]; return o.g.length && c.t >= o.gt && (o.can || o.son > 0) ? o.g[0] : null; };
const isBozul = (o) => { o.is = null; };
function git(c, k, h) {
  const o = c.O[k]; if (o.gec || h === o.o || !ODA[h]) return false; if (o.can && (c.oda[h].kilit > 0 || c.oda[o.o].kilit > 0)) { de(c, k, 'kilitli', { o: c.oda[o.o].kilit > 0 ? o.o : h }); return false; }
  const a = o.o; isBozul(o); o.gizli = 0; o.gec = [h, uzak(a, h), a]; o.o = -1; if (o.can) odada(c, a, 'cikti', { k, h }); de(c, k, 'yuru', { z: ODA[a].z }); if (a === 5 && o.can && !(o.iz.camur > 0)) { o.iz.camur = 40; de(c, k, 'ayak'); } return true;
}
function var_(c, k, gizlice) {
  const o = c.O[k], h = o.gec[0]; o.gec = null; if (o.can && !gizlice) { odada(c, h, 'girdi', { k, z: izleri(c, k) }); c.oda[h].log.push([c.t, k, izleri(c, k)]); if (c.oda[h].log.length > 60) c.oda[h].log.shift(); } o.o = h;
  const kr = karanlik(c), l = icinde(c, h).filter((j) => j !== k); de(c, k, 'vardin', { o: h, l: kr ? [] : l.map((j) => [j, izleri(c, j)]), ...(kr ? { kr: l.length + 1 } : {}), c: c.C.filter((x) => x.o === h).map((x) => x.k) });
}
const surer = (o, x) => (o.r === 'mirasci' ? x * 0.5 : o.r === 'sabotajci' ? x * 0.5 : x);
export const izinli = (o, f) => { const q = ISLEV[f][3]; return q === 'h' || (q === 'c' ? taraf(o) !== 'k' && o.r !== 'hirsiz' : o.r === 'hirsiz'); };
function basla(c, k, f, gorev) {
  const o = c.O[k]; if (o.gec || o.is || o.o < 0) return false; if (!o.can && !gorev) return false;
  if (!gorev) {
    if (!ODA[o.o].f.includes(f) || !izinli(o, f)) return false; if (o.b[f] > 0) { de(c, k, 'olmaz', { x: 'bek', s: Math.ceil(o.b[f]) }); return false; }
    const n = f === 'can' && !c.can1 ? 'can' : f === 'kes' && (c.guclu > 0 || c.kr > 0) ? (c.guclu > 0 ? 'guclu' : 'bos') : f === 'ac' && !c.kr ? 'bos' : f === 'telefon' && c.tel && !(gorevi(c, k) === 'telefon') ? 'bos' : f === 'kapi' && c.kapi && !(gorevi(c, k) === 'kapi') ? 'bos' : f === 'muhurle' && !c.kapi ? 'bos' : f === 'zehir' && c.dok > 0 ? 'dokuk' : f === 'mucevher' && o.g[0] !== 'mucevher1' ? 'bos' : f === 'somine' && !izleri(c, k).length ? 'iz' : null; if (n) { de(c, k, 'olmaz', { x: n }); return false; }
  }
  const G = gorevi(c, k), bu = G && GOREV[G][0] === o.o && (gorev || GOREV[G][2] === f) ? G : null; if (gorev && !bu) return false; const F = GOREV[bu] ? GOREV[bu][2] : f, sn = surer(o, bu ? Math.max(PAY.gorevSn, ISLEV[F] ? ISLEV[F][1] : 0) : ISLEV[F][1]);
  o.is = { f: F, t: sn, top: sn, g: bu }; de(c, k, 'is', { f: F }); if (o.can) { odada(c, o.o, 'yapiyor', { k, f: F }, [k]); if (ses(F)) yandan(c, o.o, 'duydun', { o: o.o, f: F }); } return true;
}
const SESSIZ = new Set(['paspas', 'gecit', 'defter', 'fici', 'zemin', 'gozetle', 'masaalti', 'eldiven', 'ayakizi', 'cam', 'can']), ses = (f) => !SESSIZ.has(f);
const sonra = (c, sn, oda) => c.oda[oda].log.filter((x) => c.t - x[0] <= sn), say = (l) => new Set(l.map((x) => x[1])).size, izs = (l) => [...new Set(l.flatMap((x) => x[2]))];
function sabotaj(c, tur) { if (tur === 'kr') { c.kr = 20; hep(c, 'elektrik'); } if (tur === 'tel') { c.tel = false; hep(c, 'telkesik'); } if (tur === 'kapi') { c.kapi = false; c.yapilan = Math.max(0, c.yapilan - 1); hep(c, 'kapikapali'); } if (c.kr > 0 && !c.tel && !c.kapi) bitir(c, 'c', 'sabotaj'); }
function bitti_is(c, k) {
  const o = c.O[k], { f, g } = o.is, oda = c.oda[o.o]; o.is = null; if (ISLEV[f]) o.b[f] = ISLEV[f][2];
  if (g) { o.g.shift(); o.gt = c.t + (o.r === 'hirsiz' ? PAY.muc : PAY.gorevAra); if (!o.can) o.son--; if (taraf(o) === 'k') { c.yapilan++; c.ist.gorev++; } if (o.r === 'hirsiz') { o.muc++; hep(c, 'mucevher', { o: o.o }); } de(c, k, 'gorevtamam', { g, n: o.g.length }); }
  if (o.can || g) switch (f) {
    case 'kapi': if (!c.kapi) { c.kapi = true; hep(c, 'kapiacik'); } break; case 'muhurle': if (c.kapi) sabotaj(c, 'kapi'); break; case 'telefon': if (!c.tel) { c.tel = true; hep(c, 'telacik'); } break;
    case 'yak': c.oda[2].log = []; oda.izi = c.t; o.iz.kul = 40; if (c.tel) sabotaj(c, 'tel'); break; case 'kes': if (!c.guclu && !c.kr) sabotaj(c, 'kr'); break; case 'ac': if (c.kr > 0) { c.kr = 0; hep(c, 'isik'); } break;
    case 'paspas': notla(c, k, 'paspas', { l: c.O.map((q, j) => (q.can && j !== k && q.iz.camur > 0 && c.oda[0].log.some((x) => x[1] === j && c.t - x[0] < 60) ? j : -1)).filter((j) => j >= 0) }); break;
    case 'defter': { const l = sonra(c, 20, 2); notla(c, k, 'defter', { kr: karanlik(c) ? 1 : 0, y: c.tel ? 0 : 1, n: say(l), z: izs(l) }); break; } case 'zemin': notla(c, k, 'zemin', { n: say(sonra(c, 30, 5)) }); break; case 'gozetle': notla(c, k, 'gozetle', { a: say(sonra(c, 15, 0)), b: say(sonra(c, 15, 5)) }); break;
    case 'kasa': notla(c, k, 'kasa', { y: c.sonC || null }); break; case 'gecit': o.gec = [2, 1.5, 1]; o.o = -1; o.gizlice = true; break; case 'fici': o.gizli = 8; de(c, k, 'gizlendin'); break; case 'dok': c.dok = 20; de(c, k, 'dokuldu'); break; case 'zehir': o.zhaz = true; o.iz.badem = 40; de(c, k, 'zehirhazir'); break;
    case 'corba': de(c, k, 'corba', { z: o.zeh > 0 ? 1 : 0 }); o.zeh = 0; break; case 'cam': hep(c, 'camkirildi'); break; case 'bitki': o.iz.camur = 40; if (o.r === 'sifaci' && o.hak < 3) o.hak++; de(c, k, 'bitki'); break; case 'disli': c.guclu = 35; if (c.kr > 0) c.kr = 0; hep(c, 'guclu'); break;
    case 'somine': o.iz = { kul: 40 }; de(c, k, 'temizlendin'); break; case 'samdan': oda.samdan = 30; odada(c, o.o, 'samdanyandi', {}); break; case 'masaalti': notla(c, k, 'bulundu', { x: R(c) < 0.6 ? Math.floor(R(c) * 8) : -1 }); break; case 'ayakizi': c.oda[5].log.push([c.t, 90, ['camur']], [c.t, 91, ['camur']]); break; case 'can': if (c.can1 && o.can) { c.can1 = false; toplanti(c, k); } break;
  }
  if (!c.bitti && c.yapilan >= c.kota) bitir(c, 'k', 'gorev');
}
function oldu(c, v, kat, y, sessiz) {
  const o = c.O[v], oda = o.o >= 0 ? o.o : o.gec[0]; o.can = false; o.is = null; o.son = o.g.length && taraf(o) === 'k' ? 1 : 0; o.zeh = 0; if (o.gec) { o.gec = null; o.o = oda; } c.C.push({ k: v, o: oda, t: c.t, y, s: c.O.some((q) => q.r === 'sahtekar' && q.can), kat }); c.sonC = y; c.ist.olu++; de(c, v, 'oldun', { y });
  if (sessiz) odada(c, oda, 'yigildi', { k: v }, [v]);
  c.O.forEach((q, j) => { if (q.r === 'intikamci' && q.can && q.hedef === v && j !== kat) { q.r = 'kiskirtici'; q.bek = 8; q.hak = -1; de(c, j, 'kiskir'); } }); devret(c); denge(c);
}
function devret(c) { if (c.O.some((o) => o.r === 'baskatil' && o.can)) return; const j = c.O.findIndex((o) => o.can && taraf(o) === 'c'); if (j >= 0) { c.O[j].r = 'baskatil'; c.O[j].bek = PAY.OLDUR[c.n]; c.O[j].hak = -1; de(c, j, 'yenikatil'); } }
function denge(c) { if (c.bitti) return; const s = c.O.filter((o) => o.can), k = s.filter((o) => taraf(o) === 'c').length; if (!k) { if (!s.some((o) => o.r === 'intikamci')) bitir(c, 'k', 'temiz'); else if (s.length <= 2) bitir(c, 'u', 'intikam', c.O.findIndex((o) => o.can && o.r === 'intikamci')); else bitir(c, 'k', 'temiz'); } else if (k >= s.length - k) bitir(c, 'c', 'cogunluk'); }
function bitir(c, w, neden, kim) { if (c.bitti) return; c.bitti = { w, neden, kim }; c.faz = 'bitti'; }
function saldir(c, k, v, y) {
  const o = c.O[k], q = c.O[v]; if (!q || !q.can || v === k || q.o !== o.o || o.o < 0) { de(c, k, 'olmaz', { x: o.r === 'intikamci' ? 'hedef' : 'yok' }); return false; } if (ekip(c, k).includes(v)) return false; if (c.oda[o.o].samdan > 0) { de(c, k, 'olmaz', { x: 'samdan' }); return false; }
  if (y === 'zehir') { if (!o.zhaz) { de(c, k, 'olmaz', { x: 'zehir' }); return false; } o.zhaz = false; }
  isBozul(o); o.bek = PAY.OLDUR[c.n]; o.hazirDendi = false; const oda = o.o;
  if (q.gizli > 0 || q.kor > 0) { q.kor = 0; de(c, k, 'tuttu', { k: v }); de(c, v, 'saldiri'); odada(c, oda, 'bogusma', { o: oda }, [k, v]); yandan(c, oda, 'bogusma', { o: oda }); o.bek = PAY.OLDUR[c.n] * 0.6; if (o.r === 'intikamci') o.bek = 30; return true; }
  if (o.r === 'intikamci') o.hak = 0;
  if (y === 'zehir') { q.zeh = 12; q.zk = k; de(c, k, 'zehirledin', { k: v }); de(c, v, 'zehirlendin'); return true; }
  if (y === 'barut') { o.iz.barut = 40; yandan(c, oda, 'silah', { o: oda }); } de(c, k, 'oldurdun', { k: v, y });
  c.O.forEach((w, j) => { if (j !== k && j !== v && w.o === oda) { de(c, j, 'tanik', { k: karanlik(c) ? -1 : k, h: v, y }); if (w.can && !karanlik(c)) w.tan = k; } });
  if (o.r === 'intikamci') { o.can = true; q.can = false; bitir(c, 'u', 'intikam', k); return true; } oldu(c, v, k, y); return true;
}
function yetenek(c, k, h, y) {
  const o = c.O[k]; if (!o.can || o.o < 0 || !ROL[o.r][2]) return false; if (o.hak === 0) { de(c, k, 'olmaz', { x: 'hak' }); return false; } if (o.bek > 0) { de(c, k, 'olmaz', { x: 'bek', s: Math.ceil(o.bek) }); return false; }
  const q = c.O[h], bek = () => { o.bek = ROL[o.r][3]; o.hazirDendi = false; }, yok = (x) => { de(c, k, 'olmaz', { x }); return false; }, kisi = q && h !== k && !c.bil[h]; if (o.r !== 'hirsiz') o.is = null;
  switch (o.r) {
    case 'baskatil': if (h < 0 && karanlik(c)) h = sec(c, icinde(c, o.o).filter((j) => j !== k && !ekip(c, k).includes(j))) ?? -1; return saldir(c, k, h, ['barut', 'zehir'].includes(y) ? y : 'bicak'); case 'intikamci': if (h < 0 && karanlik(c) && c.O[o.hedef].o === o.o) h = o.hedef; return h === o.hedef ? saldir(c, k, h, 'bicak') : yok('hedef');
    case 'dedektif': if (!kisi) return yok('kisi'); bek(); notla(c, k, 'sorgu', { k: h, o: q.r === 'sahtekar' ? Math.floor(R(c) * 8) : q.o >= 0 ? q.o : q.gec[2] }); return true;
    case 'gozcu': { if (!ODA[h]) return false; bek(); const l = sonra(c, 20, h); notla(c, k, 'dinle', { o: h, n: say(l), z: karanlik(c) ? [] : izs(l) }); return true; } case 'cilingir': if (!ODA[h]) return false; bek(); c.oda[h].kilit = 12; de(c, k, 'kitledi', { o: h }); odada(c, h, 'kilitlendi', {}, [k]); return true;
    case 'adli': { const x = c.C.find((z) => z.o === o.o); if (!x) return yok('ceset'); bek(); notla(c, k, 'adli', { y: x.y, s: x.s ? 1 : 0 }); return true; }
    case 'koruma': if (!kisi) return yok('kisi'); bek(); q.kor = 15; de(c, k, 'koruyor', { k: h }); return true; case 'sifaci': { const v = c.O.findIndex((z) => z.can && z.o === o.o && z.zeh > 0); if (v < 0) return yok('zehirli'); bek(); o.hak--; c.O[v].zeh = 0; if (v !== k) de(c, k, 'sifa', { k: v }); de(c, v, 'iyilestin'); return true; }
    case 'sahtekar': { if (!kisi) return yok('kisi'); const l = izleri(c, k); if (!l.length) return yok('iz'); bek(); l.forEach((x) => { q.iz[x] = 30; }); o.iz = {}; de(c, k, 'aktardi', { k: h }); return true; }
    case 'sabotajci': if (c.guclu > 0) return yok('guclu'); if (c.kr > 0) return yok('bos'); bek(); sabotaj(c, 'kr'); return true; case 'susturucu': if (!kisi) return yok('kisi'); bek(); o.hak--; q.sus = true; de(c, k, 'susturdu', { k: h }); return true;
    case 'hirsiz': if (o.muc < 3 || o.o !== 0) return yok('kac'); if (!c.kapi) return yok('kapi'); bitir(c, 'u', 'kacti', k); return true; case 'kiskirtici': bek(); { const f = sec(c, ['kasa', 'dok', 'kes', 'yak', 'disli']); de(c, k, 'gurultu'); odada(c, o.o, 'duydun', { o: o.o, f }, [k]); yandan(c, o.o, 'duydun', { o: o.o, f }); } return true;
  }
  return false;
}
function toplanti(c, k, x) {
  c.O.forEach((o) => { o.is = null; if (o.gec) { o.o = o.gec[0]; o.gec = null; o.gizlice = false; } }); const d = x ? c.C.filter((z) => z !== x).map((z) => z.k) : [];
  c.faz = 'toplanti'; c.fz = TOPSN; c.ist.top++; c.T = { kim: k, c: x ? x.k : undefined, o: x ? x.o : undefined, ot: x ? x.t : c.t, oy: {}, soz: [], say: {}, son: false }; c.T.r = x ? { k, c: x.k, o: x.o, t: Math.max(1, Math.round(c.t - x.t)), y: x.y, s: x.s ? 1 : 0, n: say(c.oda[x.o].log.filter((z) => Math.abs(z[0] - x.t) < 12 && z[1] !== x.k)), d } : { k, d: [] }; hep(c, 'toplanti', c.T.r);
  if (x) { c.C.forEach((z) => { c.bil[z.k] = 'olu'; }); c.C = []; } c.O.forEach((o, j) => { if (o.sus && o.can) de(c, j, 'sustun'); o.bp = null; });
}
const secmen = (c) => c.O.map((o, j) => (o.can && !o.sus ? j : -1)).filter((j) => j >= 0);
function sonuc(c) {
  const T = c.T, P = {}; let bos = 0; Object.entries(T.oy).forEach(([j, h]) => { const a = c.O[j].r === 'mirasci' ? 2 : 1; if (h < 0) bos += a; else P[h] = (P[h] || 0) + a; }); const l = Object.entries(P).sort((a, b) => b[1] - a[1]), at = l.length && (l.length < 2 || l[0][1] > l[1][1]) && l[0][1] > bos ? +l[0][0] : -1; c.sonOy = { at, oy: { ...T.oy }, soz: T.soz };
  c.O.forEach((o) => { o.sus = false; if (o.bek < PAY.son && o.r === 'baskatil') o.bek = PAY.son; o.hazirDendi = o.bek <= 0; o.b = {}; }); c.T = null; c.faz = 'kesif'; c.kr = 0;
  if (at < 0) { hep(c, 'berabere', { b: l.length && l[0][1] > bos ? 0 : 1 }); } else {
    const o = c.O[at]; hep(c, 'atildi', { k: at, n: l[0][1], r: o.r }); c.bil[at] = o.r; o.can = false; o.son = taraf(o) === 'k' && o.g.length ? 1 : 0; o.zeh = 0; if (o.r === 'kiskirtici') return bitir(c, 'u', 'atildi', at);
    c.O.forEach((q, j) => { if (q.r === 'intikamci' && q.can && q.hedef === at) { q.r = 'kiskirtici'; q.bek = 8; q.hak = -1; de(c, j, 'kiskir'); } if (q.sup) { q.sup[at] = 0; const kotu = taraf(o) !== 'k'; c.sonOy.soz.forEach((s) => { if (['suphe', 'katil', 'iz'].includes(s.x) && s.j === at && s.k !== j) q.sup[s.k] = Math.max(0, (q.sup[s.k] || 0) + (kotu ? -18 : s.x === 'katil' ? 22 : 7)); }); } }); devret(c); denge(c);
  }
  if (!c.bitti) hep(c, 'devam');
}
export function girdi(c, k, g) {
  const o = c.O[k]; if (!g || !o || c.bitti || c.faz === 'rol') return false;
  if (c.faz === 'toplanti') {
    const T = c.T; if (!o.can || o.sus) return false; if (g.k === 'oy') { if (T.oy[k] !== undefined || !(g.h === -1 || (c.O[g.h] && !c.bil[g.h]))) return false; T.oy[k] = g.h; hep(c, 'oyverdi', { k }); return true; }
    if (g.k === 'soz') { if ((T.say[k] || 0) >= 3 || !['oda', 'gordum', 'suphe', 'temiz', 'iz', 'katil', 'bos'].includes(g.x)) return false; const s = { k, x: g.x }; if (['oda', 'gordum'].includes(g.x)) { if (!ODA[g.o]) return false; s.o = g.o; } if (['gordum', 'suphe', 'temiz', 'iz', 'katil'].includes(g.x)) { if (!c.O[g.j] || c.bil[g.j] || g.j === k) return false; s.j = g.j; } if (g.x === 'iz') { if (!['camur', 'kul', 'badem', 'barut'].includes(g.z)) return false; s.z = g.z; } T.say[k] = (T.say[k] || 0) + 1; T.soz.push(s); hep(c, 'soz', s); return true; }
    return false;
  }
  if (g.k === 'git') return git(c, k, +g.o); if (g.k === 'is') return !!ISLEV[g.f] && basla(c, k, g.f); if (g.k === 'gorev') { const G = gorevi(c, k); if (!G) return false; return o.o === GOREV[G][0] ? basla(c, k, null, true) : git(c, k, GOREV[G][0]); } if (g.k === 'yet') return yetenek(c, k, g.h, g.y);
  if (g.k === 'bildir') { if (!o.can || o.o < 0) return false; const x = c.C.find((z) => z.o === o.o); if (!x) { de(c, k, 'olmaz', { x: 'ceset' }); return false; } toplanti(c, k, x); return true; } return false;
}
export function adim(c) {
  if (c.bitti) return; if (c.dur > 0) { c.dur -= DT; return; } c.t += DT;
  if (c.faz === 'rol') { c.fz -= DT; if (c.fz <= 0) { c.faz = 'kesif'; c.O.forEach((o, k) => { de(c, k, 'vardin', { o: o.o, l: [], c: [] }); }); } return; }
  if (c.faz === 'toplanti') { c.fz -= DT; if (!c.T.son && c.fz <= 10) { c.T.son = true; hep(c, 'son10'); } if (c.fz <= 0 || secmen(c).every((j) => c.T.oy[j] !== undefined)) sonuc(c); return; }
  if (c.t > PAY.gun) return bitir(c, 'k', 'gun'); if (c.kr > 0 && (c.kr -= DT) <= 0) { c.kr = 0; hep(c, 'isik'); } c.guclu = Math.max(0, c.guclu - DT); c.dok = Math.max(0, c.dok - DT); c.oda.forEach((q) => { q.kilit = Math.max(0, q.kilit - DT); q.samdan = Math.max(0, q.samdan - DT); });
  for (let k = 0; k < c.n; k++) {
    const o = c.O[k]; if (c.bitti || c.faz !== 'kesif') return; for (const x in o.b) if ((o.b[x] -= DT) <= 0) delete o.b[x]; for (const x in o.iz) if ((o.iz[x] -= DT) <= 0) delete o.iz[x]; o.kor = Math.max(0, o.kor - DT); o.gizli = Math.max(0, o.gizli - DT);
    if (o.can && o.bek > 0 && (o.bek -= DT) <= 0) { o.bek = 0; if (!o.hazirDendi && o.hak !== 0 && ROL[o.r][2] && o.r !== 'hirsiz') { o.hazirDendi = true; de(c, k, 'hazir', { r: ROL[o.r][2] }); } }
    const G = gorevi(c, k); if (G && o.dendi !== G) { o.dendi = G; de(c, k, 'yenigorev', { g: G }); }
    if (o.gec && (o.gec[1] -= DT) <= 0) { const s = o.gizlice; o.gizlice = false; var_(c, k, s); } if (o.is && (o.is.t -= DT) <= 0) bitti_is(c, k); if (o.zeh > 0 && (o.zeh -= DT) <= 0) oldu(c, k, o.zk, 'zehir', true);
  }
}
// ---- Bot: yalnız kendi gördüğü ve duyduğuyla karar verir. z: 0 dalgın, 2 dikkatli
const KARA = new Set(['muhurle', 'yak', 'kes', 'zehir', 'cam', 'somine', 'mucevher', 'gumus', 'muhurcal', 'canboz', 'ayakizi']);
export function bot(c, k, z = 1) {
  const o = c.O[k]; if (c.bitti || c.faz === 'rol') return; if (!o.sup) { o.sup = Array(c.n).fill(0); o.gor = {}; o.dus = c.t + 1 + R(c) * 2; } const T = taraf(o), benden = (j) => j === k || ekip(c, k).includes(j);
  if (c.faz === 'toplanti') return konus(c, k, z, benden); if (c.t < o.dus) return; o.dus = c.t + 0.5 + R(c) * (1.1 - z * 0.25);
  if (o.o >= 0 && !karanlik(c)) for (const j of icinde(c, o.o)) if (j !== k) { const g = o.gor[j] || (o.gor[j] = { iz: {} }); g.o = o.o; g.t = c.t; for (const x of izleri(c, j)) if (!(c.t - g.iz[x] < 45)) { g.iz[x] = c.t; o.sup[j] += { barut: 32, badem: 18, kul: 9, camur: 1 }[x]; } const q = c.O[j].is; if (q && KARA.has(q.f) && g.is !== q) { g.is = q; o.sup[j] += q.f === 'cam' || q.f === 'somine' ? 12 : 20; } }
  if (!o.can) { if (!o.is && !o.gec && gorevi(c, k) && R(c) < 0.2) girdi(c, k, { k: 'gorev' }); return; } if (o.gec) return; const oda = o.o, l = icinde(c, oda).filter((j) => j !== k), ceset = c.C.find((x) => x.o === oda), gez = () => git(c, k, sec(c, ODA.map((_, i) => i).filter((i) => i !== oda && !c.oda[i].kilit)));
  if (c.oda[oda].kilit > 0 && !o.is && !l.length) return;
  if (ceset && T === 'k') { if (R(c) < 0.55 + z * 0.15) return void girdi(c, k, { k: 'bildir' }); return; } if (o.zeh > 0) { if (R(c) > 0.35 + z * 0.25) return; if (oda === 4) { if (!o.is || o.is.f !== 'corba') { o.is = null; delete o.b.corba; basla(c, k, 'corba'); } } else git(c, k, 4); return; }
  if (o.r === 'baskatil') {
    const av = l.filter((j) => !benden(j)); if (o.bek <= 0 && av.length && !c.oda[oda].samdan) { const tanik = av.length - 1, kr = karanlik(c); if (tanik === 0 ? R(c) < 0.45 + z * 0.2 : kr && tanik < 3 ? R(c) < 0.5 : tanik === 1 && R(c) < 0.03) { const y = o.zhaz && R(c) < 0.6 ? 'zehir' : R(c) < 0.25 ? 'barut' : 'bicak'; saldir(c, k, sec(c, av), y); o.kacar = true; return; } }
    if (o.kacar && !o.is) { o.kacar = false; if (ceset && R(c) < 0.12) return void girdi(c, k, { k: 'bildir' }); return void (o.iz.barut > 0 && R(c) < 0.4 + z * 0.2 && oda !== 7 ? git(c, k, 7) : gez()); }
    if (oda === 7 && (o.iz.barut > 0 || o.iz.badem > 0) && !o.is && !l.length && !o.b.somine) return void basla(c, k, 'somine'); if (oda === 4 && !o.zhaz && !l.length && !o.is && !o.b.zehir && !c.dok && R(c) < 0.25) return void basla(c, k, 'zehir'); if (o.bek <= 2 && !o.is && !av.length && R(c) < 0.6) return void gez();
  }
  if (o.r === 'intikamci' && o.bek <= 0) { if (l.includes(o.hedef) && !c.oda[oda].samdan) { if (R(c) < 0.18 + z * 0.06) yetenek(c, k, o.hedef); return; } if (!o.is && R(c) < 0.22) return void (o.gor[o.hedef] && c.t - o.gor[o.hedef].t < 15 && o.gor[o.hedef].o !== oda ? git(c, k, o.gor[o.hedef].o) : gez()); }
  if (o.is) return; if (o.r === 'hirsiz' && o.muc >= 3) { if (oda !== 0) return void git(c, k, 0); if (!c.kapi) return void basla(c, k, 'kapi'); return void yetenek(c, k); }
  if (o.bek <= 0 && o.hak !== 0 && R(c) < 0.25) { const di = c.O.map((_, j) => j).filter((j) => j !== k && !c.bil[j]), en = di.slice().sort((a, b) => o.sup[b] - o.sup[a])[0], az = sec(c, di); if (o.r === 'dedektif') { yetenek(c, k, en); const s = o.not[o.not.length - 1]; if (s && s[1] === 'sorgu' && c.C.some((x) => x.o === s[2].o)) o.sup[en] += 15; } else if (o.r === 'gozcu') yetenek(c, k, Math.floor(R(c) * 8)); else if (o.r === 'koruma') yetenek(c, k, di.slice().sort((a, b) => o.sup[a] - o.sup[b])[Math.floor(R(c) * 2)]); else if (o.r === 'cilingir' && R(c) < 0.3) yetenek(c, k, Math.floor(R(c) * 8)); else if (o.r === 'sahtekar' && izleri(c, k).length) yetenek(c, k, sec(c, di.filter((j) => !benden(j)))); else if (o.r === 'sabotajci' && !c.guclu && !c.kr && R(c) < 0.3) yetenek(c, k); else if (o.r === 'susturucu' && R(c) < 0.2) yetenek(c, k, sec(c, di.filter((j) => !benden(j)))); else if (o.r === 'kiskirtici' && R(c) < 0.5) yetenek(c, k); else if (o.r === 'sifaci' && l.concat(k).some((j) => c.O[j].zeh > 0)) yetenek(c, k); void az; }
  if (o.gec || o.is || !o.can || c.bitti || c.faz !== 'kesif') return;
  if (T === 'k') { if (c.can1 && (Math.max(...o.sup) > 80 || o.tan !== undefined)) { if (oda === 6) return void basla(c, k, 'can'); return void git(c, k, 6); } if (c.kr > 6 && R(c) < 0.05) return void (oda === 3 ? basla(c, k, 'ac') : git(c, k, 3)); if (!c.tel && R(c) < 0.05 + z * 0.02) return void (oda === 2 ? basla(c, k, 'telefon') : git(c, k, 2)); if (!c.kapi && R(c) < 0.05 + z * 0.02) return void (oda === 0 ? basla(c, k, 'kapi') : git(c, k, 0)); if (oda === 2 && !c.tel && R(c) < 0.5) return void basla(c, k, 'telefon'); if (oda === 0 && !c.kapi && R(c) < 0.5) return void basla(c, k, 'kapi'); }
  const G = gorevi(c, k); if (G) { if (R(c) < 0.55) { if (o.r === 'hirsiz' && oda === GOREV[G][0] && l.length > 1 && R(c) < 0.7) return; girdi(c, k, { k: 'gorev' }); } return; }
  if (R(c) < 0.16) return void gez(); if (T === 'k' && R(c) < 0.12) { const f = sec(c, ODA[oda].f.filter((x) => ISLEV[x][3] === 'h' && !o.b[x] && !['can', 'gecit', 'fici', 'ac', 'kapi', 'telefon', 'corba'].includes(x))); if (f) basla(c, k, f); }
}
function konus(c, k, z, benden) {
  const o = c.O[k], T = c.T; if (!o.can || o.sus) return; const tr = taraf(o), aday = c.O.map((_, j) => j).filter((j) => j !== k && !c.bil[j]);
  if (!o.bp) { // toplantı başı: gördüklerini tartar
    o.bp = { dinle: 0, soz: R(c) < 0.45 || o.tan !== undefined || tr === 'c' ? [3 + R(c) * 12, 14 + R(c) * 12] : [3 + R(c) * 14], oy: 24 + R(c) * 12 }; aday.forEach((j) => { const g = o.gor[j]; if (T.o === undefined || !g || g.t === undefined) return; const f = Math.abs(g.t - T.ot); if (g.o === T.o && f < 9) o.sup[j] += PAY.yer; else if (f < 5 && g.o !== T.o) o.sup[j] -= 22; }); if (T.c !== undefined && T.kim !== k) o.sup[T.kim] += 4; aday.forEach((j) => { o.sup[j] = Math.max(0, o.sup[j] * 0.92 + R(c) * (9 - z * 3)); }); if (o.tan !== undefined && !c.bil[o.tan]) o.sup[o.tan] = 200;
  }
  while (o.bp.dinle < T.soz.length) { const s = T.soz[o.bp.dinle++]; if (s.k === k) continue; const gv = Math.max(0.2, 1 - o.sup[s.k] / 60); if (s.j === k) { if (['suphe', 'katil', 'iz'].includes(s.x)) { o.sup[s.k] += tr === 'k' ? (s.x === 'katil' ? 45 : 8) : 0; o.suclandi = s.k; } continue; } if (s.x === 'katil') o.sup[s.j] += 42 * gv; else if (s.x === 'suphe') o.sup[s.j] += 7 * gv; else if (s.x === 'iz') o.sup[s.j] += ({ barut: 20, badem: 12, kul: 5, camur: 1 }[s.z]) * gv; else if (s.x === 'temiz') o.sup[s.j] -= 7 * gv; else if (s.x === 'gordum' && s.o === T.o) o.sup[s.j] += 11 * gv; else if (s.x === 'oda') { const g = o.gor[s.k]; if (s.o === T.o) o.sup[s.k] += 7; else if (g && Math.abs(g.t - T.ot) < 5 && g.o !== s.o) o.sup[s.k] += 16; } }
  const gec = TOPSN - c.fz, en = aday.slice().sort((a, b) => o.sup[b] - o.sup[a])[0], dis = aday.filter((j) => !benden(j)), enD = dis.slice().sort((a, b) => puanla(c, b) - puanla(c, a) || o.sup[b] - o.sup[a])[0];
  if (o.bp.soz.length && gec > o.bp.soz[0]) {
    const ikinci = o.bp.kac === 1; o.bp.kac = 1; o.bp.soz.shift(); const g = (x) => girdi(c, k, { k: 'soz', ...x }), nerede = o.o >= 0 ? o.o : 0;
    if (tr === 'k') { const iz = aday.map((j) => [j, o.gor[j] && ['barut', 'badem', 'kul'].find((x) => c.t - o.gor[j].iz[x] < 60)]).find((x) => x[1]); if (o.sup[en] >= 150) g({ x: 'katil', j: en }); else if (iz && R(c) < 0.7) g({ x: 'iz', j: iz[0], z: iz[1] }); else if (o.sup[en] >= 24) g({ x: 'suphe', j: en }); else if (ikinci && R(c) < 0.5) { const t = aday.find((j) => o.gor[j] && o.gor[j].o !== T.o && Math.abs(o.gor[j].t - T.ot) < 5); if (t !== undefined) g({ x: 'temiz', j: t }); else g({ x: 'bos' }); } else g({ x: 'oda', o: nerede }); }
    else if (o.r === 'kiskirtici') { if (!ikinci) g({ x: 'oda', o: T.o === undefined ? nerede : T.o }); else if (R(c) < 0.5) g({ x: 'katil', j: sec(c, aday) }); } else if (o.suclandi !== undefined && tr === 'c' && !c.bil[o.suclandi] && R(c) < 0.6) g({ x: R(c) < 0.35 ? 'katil' : 'suphe', j: o.suclandi }); else if (tr === 'c' && ikinci && enD !== undefined && R(c) < 0.6) g({ x: 'suphe', j: enD }); else g({ x: 'oda', o: nerede === T.o ? (nerede + 1 + Math.floor(R(c) * 7)) % 8 : nerede }); o.suclandi = undefined;
  }
  if (T.oy[k] === undefined && gec > o.bp.oy) girdi(c, k, { k: 'oy', h: tr === 'k' ? (o.sup[en] >= PAY.esik ? en : -1) : tr === 'c' ? (enD !== undefined && puanla(c, enD) >= 1 ? enD : -1) : R(c) < 0.5 && en !== undefined && o.r !== 'intikamci' ? en : -1 });
}
const puanla = (c, j) => c.T.soz.reduce((a, s) => a + (s.j === j ? { katil: 3, suphe: 1, iz: 1.5, gordum: 0.3, temiz: -1 }[s.x] || 0 : 0), 0);
// Oyuncuya giden durum: başkasının rolü, yeri, izi ve gizli ölüm hiç gitmez
export function goster(c, k) {
  const o = c.O[k], kr = karanlik(c), l = o.o >= 0 ? icinde(c, o.o).filter((j) => j !== k) : [], G = gorevi(c, k), ek = ekip(c, k), T = c.T, x = (v) => Math.ceil(v);
  return { t: Math.round(c.t), faz: c.faz, kalan: x(c.fz), k, n: c.n, r: o.r, can: o.can, o: o.o, gec: o.gec ? [o.gec[0], Math.round(o.gec[1] * 10) / 10, o.gec[2]] : null, is: o.is ? [o.is.f, Math.round(o.is.t * 10) / 10, o.is.top] : null, iz: izleri(c, k).map((q) => [q, x(o.iz[q])]), bek: x(o.bek), hak: o.hak, zeh: x(o.zeh), sus: o.sus && c.faz === 'toplanti', zhaz: o.zhaz, gizli: x(o.gizli), muc: o.muc, ...(o.hedef !== undefined && o.r === 'intikamci' ? { hedef: o.hedef } : {}), ekip: ek.map((j) => [j, c.O[j].r]),
    l: o.o < 0 ? [] : kr ? [] : l.map((j) => [j, izleri(c, j), c.O[j].is ? c.O[j].is.f : null]), sayi: l.length, C: o.o < 0 ? [] : c.C.filter((q) => q.o === o.o).map((q) => q.k), F: o.o < 0 ? [] : ODA[o.o].f.map((f) => [f, x(o.b[f] || 0), izinli(o, f) && o.can ? 1 : 0]), g: G, gn: o.g.length, gb: !G && o.g.length && (o.can || o.son > 0) ? x(o.gt - c.t) : 0, yap: c.yapilan, kota: c.kota, kr: x(c.kr), guclu: x(c.guclu), tel: c.tel, kapi: c.kapi, can1: c.can1, samdan: o.o >= 0 ? x(c.oda[o.o].samdan) : 0, kilit: o.o >= 0 ? x(c.oda[o.o].kilit) : 0, bil: c.bil, not: o.not,
    ...(T ? { T: { r: T.r, soz: T.soz, oyv: Object.keys(T.oy).map(Number), oy: T.oy[k], say: T.say[k] || 0 } } : {}) };
}
