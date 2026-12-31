// Son Davetli'de olayın sesi ve sözü, durumun okunuşu. Telefondan bağımsızdır, testler/davetli.test.js dener
import { DUYURU, EKIS, GOREV, ISLEV, IZ, KISA, ODA, ROL, TARAF, YONTEM, isSoz } from '../oyunlar/davetliveri';
// İş sesleri: snis + iş (aynı oda), snu + iş (yan oda, duvardan boğuk). Adım: snadim + zemin. Öldürme: snsal + yöntem
export const isler = [...Object.keys(ISLEV), ...Object.keys(EKIS)];
export const olaySesi = (o) => { const p = o.p || {}; if (o.kod === 'is' || o.kod === 'yapiyor') return `snis${p.f}`; if (o.kod === 'duydun') return `snu${p.f}`; if (o.kod === 'yuru') return `snadim${p.z}`; const d = DUYURU[o.kod]; if (!d) return null; const s = d.sesF ? d.sesF(p) : d.ses; return s ? `sn${['bicak', 'barut', 'zehir'].includes(s) && d.sesF ? `sal${s}` : s}` : null; };
export const olaySozu = (o, A, ben) => { const d = DUYURU[o.kod], x = d && d.m; return (typeof x === 'function' ? x(o.p || {}, A, ben) : x) || ''; };
export const onemli = (o) => { const d = DUYURU[o.kod]; return !!d && !!(d.on || (d.onF && d.onF(o.p || {}))); };
export const seslik = (o, ben) => (o.kod === 'yapiyor' ? 0.7 : o.kod === 'duydun' ? 0.55 : o.kod === 'soz' && o.p.k === ben ? 0.6 : ['girdi', 'cikti', 'yuru', 'oyverdi', 'olmaz'].includes(o.kod) ? 0.65 : 1);
export const sahne = (s) => (s.faz === 'toplanti' ? 'davetli:toplanti' : s.kr > 0 ? 'davetli:karanlik' : s.o >= 0 ? `davetli:${ODA[s.o].id}` : 'davetli');
export const izli = (l) => l.map((x) => IZ[x]).join(' ve ');
export const kisiSoz = ([j, z, f], A) => `${A(j)}${z.length ? `, üstünde ${izli(z)}` : ''}${f ? `, ${isSoz(f)}` : ''}`;
export function okunus(s, A) {
  const R = ROL[s.r], bek = s.hak === 0 ? 'hakkın bitti' : s.bek > 0 ? `${s.bek} saniye` : 'hazır', G = s.g && GOREV[s.g];
  const yer = !s.can ? 'Hayaletsin' : s.gec ? `${ODA[s.gec[0]].ad} yolundasın` : ODA[s.o].ad, burada = s.gec ? 'Yoldasın' : s.kr > 0 ? (s.sayi ? `Karanlık, burada ${s.sayi} kişi daha var` : 'Karanlık, kimse yok') : s.l.length ? s.l.map((x) => kisiSoz(x, A)).join('. ') : 'Odada yalnızsın';
  return {
    yer, kendi: `${R[0]}, ${yer}`, burada: `${burada}${s.C.length ? `. Yerde ceset var: ${s.C.map(A).join(', ')}` : ''}${s.samdan ? `. Şamdanlar ${s.samdan} saniye yanacak` : ''}${s.kilit ? `. Oda ${s.kilit} saniye kilitli` : ''}`,
    gorev: G ? `${G[1]}, ${ODA[G[0]].ad}` : s.gb > 0 ? `Yeni görev ${s.gb} saniye sonra` : 'Görevlerin bitti', iz: s.iz.length ? s.iz.map(([x, sn]) => `${IZ[x]}, ${sn} saniye`).join('. ') : 'Üstünde iz yok',
    konak: `Görevler ${s.yap}, hedef ${s.kota}. ${s.kr > 0 ? `Karanlık, ${s.kr} saniye` : 'Işıklar açık'}. ${s.tel ? 'Telefon çalışıyor' : 'Telefon kesik'}. ${s.kapi ? 'Çıkış kapısı açık' : 'Çıkış kapısı mühürlü'}. ${s.can1 ? 'Çan daha çalınmadı' : 'Çan çalındı'}`,
    rol: `${R[0]}, ${TARAF[R[1]].toLocaleLowerCase('tr')}. ${R[4]}${R[2] ? `. ${R[2]}, ${bek}` : ''}${s.hedef !== undefined ? `. Hedefin ${A(s.hedef)}` : ''}${s.ekip.length ? `. Ekibin: ${s.ekip.map(([j, r]) => `${A(j)}, ${ROL[r][0]}`).join('. ')}` : ''}${s.r === 'hirsiz' ? `. Mücevher ${s.muc}` : ''}`, bek,
    toplanti: s.T ? `${s.kalan} saniye, ${s.T.oyv.length} kişi oy verdi` : '',
  };
}
export const durumu = (s, j, A) => (s.bil[j] === 'olu' ? 'öldü' : s.bil[j] ? `atıldı, ${ROL[s.bil[j]][0].toLocaleLowerCase('tr')}` : j === s.k ? 'sen' : s.ekip.some((x) => x[0] === j) ? 'ekibinden' : s.l.some((x) => x[0] === j) ? 'bu odada' : s.hedef === j ? 'hedefin' : '');
export { KISA, YONTEM };
