// Küre Avcısı'nın sözleri ve sesleri: nişan okuması, atışın sonucu, ses sırası. Telefondan bağımsızdır, testler/kure.test.js dener
import { GUC, OZEL, RENK, RENK1, yar } from '../oyunlar/kureveri';
import { ACI, dene, elListe, enAlt } from '../oyunlar/kuresim';
const iki = (n) => String(n).padStart(2, '0'), tamSoz = (l) => l.filter(Boolean).join('. ');
export const yonSoz = (a) => (ACI[a] < 0 ? `Sol ${-ACI[a]}` : ACI[a] > 0 ? `Sağ ${ACI[a]}` : 'Tam orta');
export const kureAdi = (k) => (typeof k === 'string' ? OZEL[k][0] : RENK[k]);
const hedefSoz = (T, n) => { const h = n.h; if (!h) return 'Tavana yapışır'; const r = `${n.v[0] + 1}. sıra`; if (h.y === 27 && h.r === T.el[1]) return `${r}, görünmeyen bir şey`; if (h.y) return `${r}, ${yar(h.y)[0]}${h.y === 18 ? `, ${RENK1[h.r]}` : h.y === 20 && h.kapali ? ', kapalı' : ''}`; return `${r}, ${h.g ? 'rengi gizli' : RENK1[h.r]}${h.b ? ', buzlu' : ''}`; };
const sonucSoz = (T, n, k) => { if (n.yutar) return 'Yutulur'; if (!n.pat && typeof k !== 'string' && n.r >= T.derin) return 'Sınırı geçer, oyun biter'; if (n.pat) return n.kop + n.yar ? `${n.pat} patlar, ${n.kop + n.yar} düşer` : `${n.pat} patlar`; if (typeof k === 'string') return 'Boşa gider'; if (n.kilit) return `${yar(n.kilit)[0]} kilitliyor`; return n.grup === 2 ? 'İkili olur' : 'Eşleşmez'; };
// → { n: denemenin sonucu, m: söz, ses: nişan sesleri }
export function nisan(T, a, i, kisa) {
  const k = elListe(T)[i], n = dene(T, a, k), yan = n.c === undefined ? '' : n.c < T.gen / 3 ? 's' : n.c >= (T.gen * 2) / 3 ? 'g' : '', duvar = n.sek.length ? (n.sek.length > 1 ? 'İki duvardan' : n.sek[0] ? 'Sağ duvardan' : 'Sol duvardan') : '';
  return { n, m: tamSoz(kisa ? [hedefSoz(T, n), sonucSoz(T, n, k)] : [yonSoz(a), duvar, hedefSoz(T, n), sonucSoz(T, n, k)]), ses: [...n.sek.slice(0, 2).map((x) => `za2${x ? 'g' : 's'}`), n.pat ? `za1${yan}` : n.kilit || n.yutar || (n.h && n.h.y && /[ko]/.test(yar(n.h.y)[3])) ? `za3${yan}` : 'za0'] };
}
const ETKI = { 7: 'Yosun Çemberi bir küreyi boyadı', 29: 'Hızlı Karınca bir sıra indi', 32: 'Zehirli Koza komşusunu zehirledi', 37: 'Üreyen Küf yeni küre çıkardı', 45: 'Saatli Böcek taşlaştı', 48: 'Buzul Mamutu tavanı itti', 52: 'Derin Ahtapot küreleri karıştırdı', 53: 'Altın Böcek Kralı kaçtı', 57: 'Zehirli Dev Akrep bir yuvayı kapattı' };
export function atisSozu(o, sure) {
  const l = [], son = [], ad = (y) => yar(y)[0]; if (sure) l.push('Süre doldu');
  for (const x of o.L) switch (x[0]) {
    case 'pat': l.push(`${x[1]} patladı`); break; case 'kir': l.push(x[1] ? `${x[1]} yuva temizlendi` : 'Boşa gitti'); break; case 'kop': if (x[1]) l.push(`${x[1]} küre düştü`); if (x[2].length > 2) l.push(`${x[2].length} yaratık düştü`); else x[2].forEach((y) => l.push(`${ad(y)} düştü`)); break;
    case 'oldu': l.push(`${ad(x[1])} yenildi`); break; case 'vur': l.push(`${ad(x[1])} ${x[2]} canla kaldı`); break; case 'sek': l.push(`${ad(x[1])} etkilenmedi`); break; case 'yut': l.push(`${ad(x[1])} küreyi yuttu`); break; case 'kac': l.push(`${ad(x[1])} yer değiştirdi`); break; case 'ac': l.push(`Köpük Kozası açıldı, ${RENK1[x[2]]}`); break; case 'ayna': l.push('Ayna Balığı atışı yansıttı'); break; case 'ejder': l.push('Ejder yenildi, ekran temizlendi'); break;
    case 'seri': if (x[1] > 1) son.push(`${x[1]}. isabet üst üste`); break; case 'iska': l.push(`Iska ${x[1]}, sınır ${x[2]}`); break; case 'etki': son.push(ETKI[x[1]]); break; case 'ozel': son.push(`Özel küre: ${OZEL[x[1]][0]}`); break; case 'guc': son.push(`Güçlendirme: ${GUC[x[1]][0]}`); break; case 'yukari': son.push('Tavan bir sıra yukarı çıktı'); break; case 'kanca': son.push('Tavan Kancası inişi engelledi'); break; case 'indi': son.push('Tavan bir sıra indi'); break;
    case 'kademe': son.push(`${x[1]}. kademe açıldı`); break; case 'temiz': son.push('Tahta boşaldı, 500 puan'); break; case 'kritik': son.push('Tavan sınıra çok yakın'); break; default:
  }
  return tamSoz([...new Set([...l, o.puan > 0 && `${o.puan} puan`, ...son])]);
}
export const gelenSoz = (L) => (L.some((x) => x[0] === 'kanca') ? 'Rakibin sıra yolladı, Tavan Kancası engelledi' : `Rakibin sana bir sıra yolladı${L.some((x) => x[0] === 'kritik') ? '. Tavan sınıra çok yakın' : ''}`);
export const inenSes = (L) => { const x = L.find((q) => q[0] === 'indi'); return x ? ['zo14', ...x[1].slice(0, 1).map((y) => `zb${iki(Math.min(60, y))}`)] : ['zo17']; };
// Atışın ses sırası: [saniye, ad, yükseklik]. Küre yol aldıkça duvar sesleri, çarpınca patlama ve yaratıklar
export function atisSesleri(o) {
  const l = [[0, 'zo01', 0.8]], P = [...o.yol, ...(o.yol2 || [])]; let u = 0; const HIZ = 26; P.forEach((p, i) => { if (!i) return; u += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); if (i < o.yol.length - 1) l.push([u / HIZ, `zo02${p[0] > 3 ? 'g' : 's'}`, 0.8]); });
  let t = Math.min(1.1, u / HIZ); const son = [], y = (h, i) => i <= 60 && `z${h}${iki(i)}`, koy = (a, v = 1, ara = 0.28) => { if (a && l.length < 13) { l.push([t, a, v]); t += ara; } };
  for (const x of o.L) switch (x[0]) {
    case 'kullan': koy({ bomba: 'zo08', isin: 'zo09', boya: 'zo10', alev: 'zo11', cift: 'zo12' }[x[1]], 1, 0.45); break; case 'pat': koy(x[1] > 3 ? 'zo04' : 'zo03', 1, 0.35); break; case 'kop': koy('zo05', 1, 0.4); x[2].slice(0, 2).forEach((q) => koy(y('d', q), 0.9)); break; case 'oldu': koy(y('d', x[1])); break; case 'ac': koy('zd02'); break;
    case 'vur': case 'sek': case 'kac': koy(y('v', x[1])); break; case 'yut': koy(y('v', x[1]), 1, 0.4); break; case 'ayna': koy('zv41'); break; case 'iska': koy('zo07', 0.9); break; case 'ejder': koy('zd60'); break; case 'etki': son.push([y('v', x[1]), 0.7]); break; case 'tik': son.push(['zv45', 0.5]); break;
    case 'ozel': son.push(['zo15', 1]); break; case 'guc': son.push([{ don: 'zo16', kanca: 'zo17' }[x[1]] || 'zo18', 0.9]); break; case 'yukari': son.push(['zo13', 1]); break; case 'kanca': son.push(['zo17', 1]); break; case 'indi': son.push(['zo14', 1]); x[1].slice(0, 1).forEach((q) => son.push([y('b', q), 0.8])); break; case 'kademe': son.push(['zo19', 1]); break; case 'temiz': son.push(['zo06', 1]); break; default:
  }
  if (o.kopan >= 6) son.unshift(['zo06', 0.9]); son.slice(0, 5).forEach(([a, v]) => koy(a, v, 0.4)); return l;
}
export const tavanSoz = (T) => `Tavan ${enAlt(T)}. sıraya indi, sınır ${T.derin}`;
export function okunus(T, s, i) {
  const L = elListe(T), k = L[i]; return {
    skor: `${s.puan} puan, ${s.kad}. kademe${s.seri > 1 ? `, seri ${s.seri}` : ''}`, tavan: `${tavanSoz(T)}. Iska ${s.iska}, sınır ${s.lim}`, kure: `Küren ${kureAdi(k)}. Elindekiler: ${L.map(kureAdi).join(', ')}`, rakip: s.rak ? `Rakip ${s.rak.puan} puan, tavanı ${s.rak.tavan}. sırada` : '',
    ek: tamSoz([s.cp > 0 && `Çift puan ${s.cp} atış`, s.uc > 0 && `Üçlü seçim ${s.uc} atış`, s.kanca && 'Tavan kancası hazır']),
    tahta: T.s.map((l, r) => { const S = {}; l.forEach((h) => { if (!h) return; const a = h.y ? yar(h.y)[0] : h.g ? 'gizli' : RENK1[h.r]; S[a] = (S[a] || 0) + 1; }); const x = Object.entries(S).map(([a, n]) => `${n} ${a}`).join(', '); return x && `${r + 1}. sıra: ${x}`; }).filter(Boolean).reverse().join('. '),
  };
}
