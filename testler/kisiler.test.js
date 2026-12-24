// 10.0: arkadaşlık istekleri, engel, profil bilgileri, çevrimiçi liste
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';

const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const kur = async () => {
  const gelen = {}; let n = 1, an = Date.UTC(2026, 11, 24, 9);
  const s = new SunucuCekirdegi({ ozet: async (p, t) => p + t, kaydet: () => {}, gonder: (o, t, v) => (gelen[o] = gelen[o] || []).push([t, v]), rasgeleMetin: () => (n = (n * 48271) % 2147483647).toString(16).padStart(8, '0') + 'abcdef', simdi: () => (an += 9000), sonra: () => 1, iptal: () => {} });
  s.i = s.istek.bind(s); s.son = (o, t) => (gelen[o] || []).filter((x) => x[0] === t).map((x) => x[1]).pop();
  for (const [o, ad] of [['a', 'Murat'], ['b', 'Çiğdem'], ['c', 'Cenk'], ['d', 'Şule']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12' }));
  s.ark = async (o) => { const v = iyi(await s.i(o, 'arkadaslar')); return [v.arkadas, v.gelen, v.giden].map((l) => l.map((x) => x.ad)); };
  return s;
};
test('istek, kabul, ret, geri çekme, karşılıklı istek, çıkarma', async () => {
  const s = await kur(); expect(iyi(await s.i('a', 'arkadasEkle', { ad: 'çiğdem' })).arkadas).toBe(false); expect(s.son('b', 'arkadasIstegi')).toBe('Murat'); kotu(await s.i('a', 'arkadasEkle', { ad: 'Çiğdem' }));
  expect(await s.ark('a')).toEqual([[], [], ['Çiğdem']]); expect(await s.ark('b')).toEqual([[], ['Murat'], []]); expect(iyi(await s.i('b', 'sayilar'))).toMatchObject({ gelen: 1, mesaj: 0, kisi: 3 });
  iyi(await s.i('b', 'istekCevap', { ad: 'Murat', kabul: true })); expect(s.son('a', 'duyuru')).toContain('kabul'); expect(await s.ark('a')).toEqual([['Çiğdem'], [], []]); expect(await s.ark('b')).toEqual([['Murat'], [], []]); kotu(await s.i('b', 'istekCevap', { ad: 'Murat', kabul: true }));
  iyi(await s.i('b', 'arkadasSil', { ad: 'Murat' })); expect(await s.ark('a')).toEqual([[], [], []]);
  iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); iyi(await s.i('c', 'istekCevap', { ad: 'Murat', kabul: false })); expect(await s.ark('a')).toEqual([[], [], []]);
  iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); iyi(await s.i('a', 'istekGeri', { ad: 'Cenk' })); expect(await s.ark('c')).toEqual([[], [], []]); kotu(await s.i('a', 'istekGeri', { ad: 'Cenk' }));
  iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); expect(iyi(await s.i('c', 'arkadasEkle', { ad: 'Murat' })).arkadas).toBe(true); expect(await s.ark('a')).toEqual([['Cenk'], [], []]);
});
test('engel arkadaşlığı ve istekleri siler; engelleyene istek gitmez', async () => {
  const s = await kur(); iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); iyi(await s.i('c', 'engelle', { ad: 'Murat' })); expect(await s.ark('a')).toEqual([[], [], []]); kotu(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); kotu(await s.i('c', 'arkadasEkle', { ad: 'Murat' })); kotu(await s.i('a', 'mesajYaz', { ad: 'Cenk', m: 'x' })); kotu(await s.i('a', 'oyuncu', { ad: 'Cenk' }));
  iyi(await s.i('c', 'engelKaldir', { ad: 'Murat' })); iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); iyi(await s.i('d', 'kimden', { kimden: 'kimse' })); kotu(await s.i('a', 'arkadasEkle', { ad: 'Şule' }));
  iyi(await s.i('c', 'hesapSil', { parola: 'gizli12' })); expect(await s.ark('a')).toEqual([[], [], []]);
});
test('çevrimiçi oyuncular alfabetik ve ilişkili', async () => {
  const s = await kur(); iyi(await s.i('a', 'arkadasEkle', { ad: 'Cenk' })); const l = iyi(await s.i('a', 'oyuncular')); expect(l.map((x) => x.ad)).toEqual(['Cenk', 'Çiğdem', 'Şule']); expect(l[0]).toMatchObject({ arkadas: false, giden: true, gelen: false });
});
test('profil bilgileri: geçerlilik, yaş gizliliği', async () => {
  const s = await kur(); for (const d of ['1990-02-30', '2030-01-01', '1899-01-01', 'dün', '1990-13-01']) kotu(await s.i('b', 'profilDuzenle', { dogum: d })); kotu(await s.i('b', 'profilDuzenle', { ulke: 'ZZ' })); kotu(await s.i('b', 'profilDuzenle', { cinsiyet: 'x' }));
  const p = iyi(await s.i('b', 'profilDuzenle', { dogum: '1990-12-25', ulke: 'TR' })); expect(p.bilgi).toEqual({ dogum: '1990-12-25', cinsiyet: null, ulke: 'TR' }); iyi(await s.i('b', 'profilDuzenle', { cinsiyet: 'kadin' }));
  const bak = async () => iyi(await s.i('a', 'oyuncu', { ad: 'Çiğdem' })); let x = await bak(); expect(x).toMatchObject({ yas: null, ulke: 'TR', cinsiyet: 'kadin' }); expect(x.kayit).toBeGreaterThan(0); expect(JSON.stringify(x)).not.toContain('1990');
  iyi(await s.i('a', 'arkadasEkle', { ad: 'Çiğdem' })); iyi(await s.i('b', 'istekCevap', { ad: 'Murat', kabul: true })); expect((await bak()).yas).toBe(35);
  iyi(await s.i('b', 'profilDuzenle', { dogum: '2015-01-01' })); expect((await bak()).yas).toBe(null); iyi(await s.i('b', 'profilDuzenle', { dogum: null, ulke: null })); expect((await bak()).ulke).toBe(null);
});
