// Ses paketleri: dosya sayısı Expo'nun sınırının altında, paketteki her ses asıl dosyayla bayt bayt aynı, açıcı doğru çalışır
import { test, expect } from 'bun:test';
import { existsSync, readFileSync, readdirSync } from 'fs';
import { acici } from '../src/ses/acici';
const oku = (y) => readFileSync(new URL(`../${y}`, import.meta.url)), L = oku('src/ses/liste.js').toString();
const P = Object.fromEntries([...L.matchAll(/^  (\w+): \[(\d+), (\d+), (\d+), '(\w+)'\]/gm)].map((x) => [x[1], [+x[2], +x[3], +x[4], x[5]]])), PK = [...L.matchAll(/^  \['(\w+)', '(\w+)', require/gm)].map((x) => [x[1], x[2], x[1]]);
test('bir güncellemedeki dosya sayısı 1000 sınırının altında, paketler asıl seslerle aynı', () => {
  expect([...L.matchAll(/require\(/g)].length).toBeLessThan(985); expect(Object.keys(P).length).toBeGreaterThan(500);
  const V = PK.map((p) => oku(`assets/paket/${p[0]}.db`)); for (const a in P) { const [n, b, u, t] = P[a]; if (PK[n][0] === 'pvgv') { const m = V[n].subarray(b, b + u).map((x) => x ^ 0x5a); expect(Buffer.from(m).subarray(4, 8).toString()).toBe('ftyp'); expect(existsSync(new URL(`../assets/ses/${a}.${t}`, import.meta.url))).toBe(false); continue; } expect(Buffer.compare(V[n].subarray(b, b + u), oku(`assets/ses/${a}.${t}`))).toBe(0); }
  expect(readdirSync(new URL('../assets/ses', import.meta.url)).filter((f) => !new RegExp(`^  ${f.split('.')[0]}: `, 'm').test(L))).toEqual([]);
});
test('açıcı: paket bir kez açılır, hata olursa yeniden denenir', async () => {
  let n = 0, boz = true; const A = acici({ P, PAKETLER: PK, coz: async (ad, o, m, l) => { n++; if (boz) throw new Error('yer yok'); return Object.fromEntries(l.map((x) => [x[0], `${ad}/${x[0]}`])); } });
  expect(A.adres('kd000')).toBe(null); await expect(A.ac('kd000')).rejects.toThrow(); boz = false; expect(await Promise.all([A.ac('kd000'), A.ac('kd001')])).toEqual(['kd00/kd000', 'kd00/kd001']); expect(n).toBe(2); expect(A.adres('kd019')).toBe('kd00/kd019'); expect(A.adres('kart')).toBe(null);
  await A.hazirla('v'); expect(A.adres('vk75')).toBeTruthy(); expect(A.adres('da01')).toBe(null);
});
test('paketteki her sesin yerine çalacak genel ses paketsizdir', () => { for (const a of ['vxat', 'vxseviye', 'vxgorev', 'kxkart', 'dxcek'].filter((x) => new RegExp(`^  ${x}: `, 'm').test(L))) expect(P[a]).toBeUndefined(); });
