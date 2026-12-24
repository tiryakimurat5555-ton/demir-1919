// 11.1: mail adresi ve parola yenileme
import { test, expect } from 'bun:test';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
const iyi = (y) => { expect(y.hata).toBe(undefined); return y.veri; };
const kotu = (y) => { expect(y.tamam).toBe(false); return y.hata; };
const kur = (ek = {}) => { const m = []; let n = 5, an = 1e9, d; const s = new SunucuCekirdegi({ ozet: async (p, t) => 'o:' + [...(p + t)].reverse().join(''), kaydet: (x) => { d = JSON.stringify(x); }, gonder: () => {}, rasgeleMetin: () => (n = (n * 48271) % 2147483647).toString(16).padStart(16, '0'), simdi: () => an, sonra: () => 1, iptal: () => {}, mailGonder: async (x) => { m.push(x); }, ...ek }); s.i = s.istek.bind(s); s.m = m; s.ilerle = (dk) => { an += dk * 60000; }; s.kod = () => /kodun: (\d{6})/.exec(m[m.length - 1].konu)[1]; s.dok2 = () => d; return s; };

test('mail isteğe bağlı, gizli, parolayla değişir', async () => {
  const s = kur(); kotu(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12', mail: 'bozuk' })); expect(iyi(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12', mail: ' Murat@Ornek.COM ' })).profil.mail).toBe('murat@ornek.com');
  expect(iyi(await s.i('b', 'kayit', { ad: 'Bahar', parola: 'gizli12', mail: '' })).profil.mail).toBe(null); for (const i of ['oyuncular', 'arkadaslar', 'siralama']) expect(JSON.stringify(iyi(await s.i('b', i, {})))).not.toContain('ornek'); expect(JSON.stringify(iyi(await s.i('b', 'oyuncu', { ad: 'Murat' })))).not.toContain('ornek');
  kotu(await s.i('b', 'mailDegis', { mail: 'b@ornek.com', parola: 'x' })); expect(iyi(await s.i('b', 'mailDegis', { mail: 'b@ornek.com', parola: 'gizli12' })).mail).toBe('b@ornek.com'); expect(iyi(await s.i('b', 'mailDegis', { mail: '', parola: 'gizli12' })).mail).toBe(null);
  expect(kotu(await s.i('c', 'parolaKodu', { kim: 'Bahar' }))).toContain('eklenmemiş'); expect(s.m.length).toBe(0);
});
test('kodla yenileme: eski parola ve oturumlar düşer, kod bir kez geçer', async () => {
  const s = kur(), eski = iyi(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12', mail: 'm@ornek.com' })).belirtec, { talep } = iyi(await s.i('b', 'parolaKodu', { kim: 'murat' })), kod = s.kod();
  expect(s.m[0].kime).toBe('m@ornek.com'); expect(s.dok2()).not.toContain(`"${kod}"`); kotu(await s.i('b', 'parolaSifirla', { talep, kod, yeni: '123' })); kotu(await s.i('b', 'parolaSifirla', { talep: undefined, kod, yeni: 'yeni123' })); expect(kotu(await s.i('b', 'parolaSifirla', { talep, kod: '1', yeni: 'yeni123' }))).toContain('yanlış');
  expect(iyi(await s.i('b', 'parolaSifirla', { talep, kod: ` ${kod} `, yeni: 'yeni123' })).profil.ad).toBe('Murat'); kotu(await s.i('c', 'surdur', { belirtec: eski })); kotu(await s.i('c', 'giris', { ad: 'Murat', parola: 'gizli12' })); iyi(await s.i('c', 'giris', { ad: 'Murat', parola: 'yeni123' })); kotu(await s.i('c', 'parolaSifirla', { talep, kod, yeni: 'baska12' }));
});
test('süre, deneme ve gönderim sınırı', async () => {
  const s = kur(); iyi(await s.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12', mail: 'm@ornek.com' })); let t = iyi(await s.i('b', 'parolaKodu', { kim: 'Murat' })).talep; s.ilerle(16); expect(kotu(await s.i('b', 'parolaSifirla', { talep: t, kod: s.kod(), yeni: 'yeni123' }))).toContain('süresi');
  t = iyi(await s.i('b', 'parolaKodu', { kim: 'Murat' })).talep; const y = await Promise.all(Array.from({ length: 8 }, () => s.i('b', 'parolaSifirla', { talep: t, kod: 'x', yeni: 'yeni123' }))); expect(y.filter((q) => q.hata.includes('yanlış')).length).toBe(5); kotu(await s.i('b', 'parolaSifirla', { talep: t, kod: s.kod(), yeni: 'yeni123' }));
  iyi(await s.i('b', 'parolaKodu', { kim: 'Murat' })); expect(kotu(await s.i('b', 'parolaKodu', { kim: 'Murat' }))).toContain('üç kod'); s.ilerle(61); iyi(await s.i('b', 'parolaKodu', { kim: 'Murat' }));
});
test('mail adresiyle istek: iki hesap, bilinmeyen adres belli edilmez; gönderim hatası', async () => {
  const s = kur(); for (const [o, ad] of [['a', 'Murat'], ['b', 'Bahar']]) iyi(await s.i(o, 'kayit', { ad, parola: 'gizli12', mail: 'ev@ornek.com' })); const { talep } = iyi(await s.i('c', 'parolaKodu', { kim: 'EV@ornek.com' })); expect(s.m.length).toBe(2); expect(s.m[1].metin).toContain('Bahar');
  expect(iyi(await s.i('c', 'parolaSifirla', { talep, kod: s.kod(), yeni: 'yeni123' })).profil.ad).toBe('Bahar'); expect(iyi(await s.i('d', 'parolaKodu', { kim: 'yok@ornek.com' })).talep).toBeTruthy(); expect(s.m.length).toBe(2);
  const h = kur({ mailGonder: async () => { throw new Error('x'); } }); iyi(await h.i('a', 'kayit', { ad: 'Murat', parola: 'gizli12', mail: 'm@ornek.com' })); expect(kotu(await h.i('b', 'parolaKodu', { kim: 'Murat' }))).toContain('gönderilemedi');
});
test('kullanıcı adında tire serbest', async () => {
  const s = kur(); expect(iyi(await s.i('a', 'kayit', { ad: 'Murat-Tiryaki', parola: 'gizli12' })).profil.ad).toBe('Murat-Tiryaki'); iyi(await s.i('b', 'giris', { ad: 'murat-tiryaki', parola: 'gizli12' }));
  for (const ad of ['---', '_-_', 'a b', 'ab', 'Murat.T', 'x'.repeat(17)]) kotu(await s.i('c', 'kayit', { ad, parola: 'gizli12' }));
});
