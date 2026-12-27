// 18.7: uygulamadan çıkmak ile başka uygulamaya geçmek ayrı şeylerdir
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { arkadasIzleyici } from '../src/sunucu/arkadas';
const kur = async () => {
  let an = 1e6, no = 0, n = 0; const is = {}, soz = []; let z;
  const sonra = (f, ms) => { is[++no] = [an + ms, f]; return no; }, iptal = (i) => delete is[i], simdi = () => an;
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, kopmaBekle: 45, simdi, sonra, iptal, rasgeleMetin: () => (++n * 7919 + 4096).toString(16).padStart(8, '0') + 'abcdef0123456789',
    gonder: (o, t, v) => { if (o === 'a' && z) { if (t === 'arkadas') z.degisti(); if (t === 'arkadasGeldi') z.geldi(v); } } });
  const iyi = async (o, ad, v) => { const y = await s.istek(o, ad, v); expect(y.hata).toBe(undefined); return y.veri; };
  const git = async (sn) => { const son = an + sn * 1000; for (;;) { const e = Object.entries(is).filter(([, x]) => x[0] <= son).sort((a, b) => a[1][0] - b[1][0])[0]; if (!e) break; an = Math.max(an, e[1][0]); delete is[e[0]]; await e[1][1](); } an = son; };
  await iyi('a', 'kayit', { ad: 'Ada', parola: 'gizli12' }); await iyi('b', 'kayit', { ad: 'Bora', parola: 'gizli12' }); await iyi('a', 'arkadasEkle', { ad: 'Bora' }); await iyi('b', 'istekCevap', { ad: 'Ada', kabul: true });
  z = arkadasIzleyici({ istek: (ad, v) => s.istek('a', ad, v), geldi: (x) => soz.push('+' + x), gitti: (x) => soz.push('-' + x), simdi, sonra, iptal }); z.basla(); await git(60);
  return { s, git, soz, iyi, don: () => iyi('b2', 'giris', { ad: 'Bora', parola: 'gizli12' }), hal: async () => (await iyi('a', 'arkadaslar')).arkadas[0], arka: (p) => iyi('b', 'arkaplan', { v: true, p }) };
};
test('başka uygulamaya geçip dönen: ses yok, listede Başka uygulamada', async () => {
  const { s, git, soz, don, hal, arka } = await kur(); await arka('ios'); expect(await hal()).toMatchObject({ cevrimici: true, uzakta: true }); await git(35); s.koptu('b', 'sessiz'); await git(500);
  expect(soz).toEqual([]); expect(await hal()).toMatchObject({ cevrimici: false, uzakta: true, gitti: false }); await don(); await git(60); expect(soz).toEqual([]); expect(await hal()).toMatchObject({ cevrimici: true, uzakta: false });
});
test('iPhone uyutulan uygulamanın bağlantısını kendisi kapatırsa da ses yok', async () => { const { s, git, soz, arka } = await kur(); await arka('ios'); await git(8); s.koptu('b'); await git(300); expect(soz).toEqual([]); });
test('uygulama kapatılınca birkaç saniyede duyurulur, dönünce geldi denir', async () => { const { s, git, soz, don, arka } = await kur(); await arka('ios'); await git(1); s.koptu('b'); await git(6); expect(soz).toEqual(['-Bora']); await git(20); await don(); await git(5); expect(soz).toEqual(['-Bora', '+Bora']); });
test('Android’de arka plandayken sonradan kapatılınca da duyurulur', async () => { const { s, git, soz, arka } = await kur(); await arka('android'); await git(200); s.koptu('b'); await git(6); expect(soz).toEqual(['-Bora']); });
test('hesaptan çıkınca hemen; 10 dakika dönmeyen de çıkmış sayılır', async () => {
  let q = await kur(); await q.iyi('b', 'cikis', {}); await q.git(3); expect(q.soz).toEqual(['-Bora']);
  q = await kur(); await q.arka('ios'); await q.git(35); q.s.koptu('b', 'sessiz'); await q.git(599); expect(q.soz).toEqual([]); await q.git(5); expect(q.soz).toEqual(['-Bora']);
});
test('internet kısa süre gidip gelince ses yok', async () => { const { s, git, soz, don } = await kur(); s.koptu('b'); await git(8); await don(); await git(60); expect(soz).toEqual([]); });
