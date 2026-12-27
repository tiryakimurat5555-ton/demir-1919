import { test, expect } from 'bun:test';
import { arkadasIzleyici } from '../src/sunucu/arkadas';
const kur = async () => {
  let an = 1e6, no = 0; const is = {}, soz = [], l = [{ ad: 'Ada', cevrimici: false }, { ad: 'Bora', cevrimici: true }];
  const z = arkadasIzleyici({ istek: async () => ({ tamam: true, veri: { arkadas: l.map((x) => ({ ...x })) } }), geldi: (a) => soz.push('+' + a), gitti: (a) => soz.push('-' + a), simdi: () => an, sonra: (f, ms) => { is[++no] = [an + ms, f]; return no; }, iptal: (i) => delete is[i] });
  const git = async (sn) => { const son = an + sn * 1000; for (;;) { const e = Object.entries(is).filter(([, x]) => x[0] <= son).sort((a, b) => a[1][0] - b[1][0])[0]; if (!e) break; an = Math.max(an, e[1][0]); delete is[e[0]]; await e[1][1](); } an = son; };
  z.basla(); await git(60); const d = async (i, v) => { l[i].cevrimici = v; z.degisti(); await git(3); };
  return { z, git, d, soz, l };
};
test('açılışta kimse duyurulmaz, giden 30 saniye sonra bir kez duyurulur', async () => { const { d, git, soz } = await kur(); expect(soz).toEqual([]); await d(1, false); await git(20); expect(soz).toEqual([]); await git(15); expect(soz).toEqual(['-Bora']); await git(300); expect(soz.length).toBe(1); });
test('kısa kopma duyurulmaz', async () => { const { d, git, soz } = await kur(); await d(1, false); await git(10); await d(1, true); await git(100); expect(soz).toEqual([]); });
test('gelen bir kez duyurulur, sunucu da söylese', async () => { const { z, d, git, soz } = await kur(); z.geldi('Ada'); await d(0, true); await git(60); expect(soz).toEqual(['+Ada']); await d(1, false); await git(40); await d(1, true); z.geldi('Bora'); expect(soz).toEqual(['+Ada', '-Bora', '+Bora']); });
test('yeniden bağlanınca sessiz; silinen arkadaş duyurulmaz', async () => { const { z, d, git, soz, l } = await kur(); l[1].cevrimici = false; z.basla(); await git(5); await d(1, true); expect(soz).toEqual([]); l.splice(1, 1); z.degisti(); await git(100); expect(soz).toEqual([]); z.dur(); z.degisti(); await git(5); expect(soz).toEqual([]); });
