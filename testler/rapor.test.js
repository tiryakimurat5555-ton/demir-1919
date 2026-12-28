// Operasyon raporu: sunucunun toplu yolladığı olaylar adımlara bölünür, hiçbir ses ve söz kaybolmaz (ses/rapor.js)
import { test, expect } from 'bun:test';
import { readFileSync } from 'fs';
import { yeniMasa, baslat, botHamlesi, masaGorunumu } from '../src/cekirdek/masa';
import { adimlar, operasyonAl, raporKutusu, sonOperasyon } from '../src/ses/rapor';
import { sesBul } from '../src/ses/tema';
const var_ = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+): (?:require|\[)/gm)].map((x) => x[1]));
const o = (no, m, ses, sus) => ({ no, m, ses, sus });
test('saldırının kalkışı ile sonucu tek adımdır, ganimet ona eklenir', () => {
  const l = [o(1, 'Hareket: yerinde dur.', 'ybhareket'), o(2, 'Planlar kilitlendi, operasyon başladı.', 'ybop'), o(3, '1. karede kaldın.'), o(4, 'Avcı filosu yolladın, hedef zırhlı zeplin.', 'ybatavci', true), o(5, 'Avcı filosu ile zırhlı zepline 3 hasar verdin, kalan can 11.', 'ybhasar'), o(6, 'Gemi savar füze yolladın, hedef zırhlı zeplin.', 'ybatfuze', true), o(7, 'Gemi savar füze ile zırhlı zepline son darbeyi vurdun.', 'yq02'), o(8, 'EMP Füzesi geldi.', 'ybcek'), o(9, 'İHA sürüsü yollayamadın, hedef 9 kare uzakta.', 'ybsil'), o(10, '5. tur.', 'ybtur'), o(11, 'İklim: Sis.', 'yk01')];
  const a = adimlar(operasyonAl(l, 0), 'bogaz'); expect(a.map((x) => x.sesler)).toEqual([['ybop'], ['yt07'], ['ybatavci', 'yt00'], ['ybatfuze', 'yt01', 'ybcek'], ['yt06']]); expect(a[2].m).toBe('Avcı filosu ile zırhlı zepline 3 hasar verdin, kalan can 11.'); expect(a[3].m).toContain('EMP Füzesi geldi.');
  expect(operasyonAl(l, 2)).toBe(null); expect(sonOperasyon(l).length).toBe(8); expect(raporKutusu(l).bolgeler[0].ogeler.length).toBe(4); expect(raporKutusu([]).bolgeler[0].ogeler[0].e).toBe('Henüz operasyon yapılmadı');
});
test('neyin vurulduğu sesten anlaşılır', () => { for (const [m, s, a] of [['Hayalet uçak ile ikmal konvoyuna 5 hasar verdin, kalan can 5.', 'ybhasar', 'yt02'], ['Bora hayalet uçak ile adaya 5 hasar verdi, adada kalan can 7.', 'ybhasar', 'yt04'], ['İHA sürüsü ile 9. karedeki şamandıraya 2 hasar verdin, kalan can 1.', 'ybhasar', 'yt05'], ['12. karedeki cepte Dev Zırhlı Zeplin buldun.', 'yq02', 'yq02']]) expect(sesBul(s, 'bogaz:sis', m)).toBe(a); });
test('gerçek maçlarda her adımın sesi ve sözü vardır, hiçbir olay raporun dışında kalmaz', () => {
  let n = 0; for (let t = 1; t <= 10; t++) { const m = yeniMasa({ id: 'x', oyun: 'bogaz', kuran: 'Ali', tohum: t * 31 }); m.koltuklar = [{ ad: 'Ali', bot: true, zorluk: 1 }, { ad: 'Bora', bot: true, zorluk: 1 }]; baslat(m); let i = 0, no = m.no;
    while (m.durum === 'oynaniyor' && i++ < 900) { botHamlesi(m); const l = operasyonAl(masaGorunumu(m, 0).olaylar, no); no = m.no; if (!l) continue; n++; const a = adimlar(l, 'bogaz'), hepsi = a.map((x) => x.m).join(' '); for (const x of a) { expect(x.sesler.length).toBeGreaterThan(0); x.sesler.forEach((q) => expect(var_.has(q)).toBe(true)); expect(x.m).not.toMatch(/undefined|NaN/); } for (const x of l) if (!/^ybat/.test(x.ses || '')) expect(hepsi).toContain(x.m); expect(a.length).toBeLessThan(28); } }
  expect(n).toBeGreaterThan(60);
});
