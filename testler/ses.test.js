// Ses temaları: çevrilen her adın dosyası var mı, her oyunun mekânı var mı
import { test, expect } from 'bun:test';
import { readFileSync, readdirSync } from 'fs';
import { MEKANLAR, OYUN_SESLERI, sesBul, ortamAdi } from '../src/ses/tema';
import { OYUNLAR } from '../src/oyunlar';
const var_ = new Set([...readFileSync(new URL('../src/ses/liste.js', import.meta.url), 'utf8').matchAll(/^  (\w+):/gm)].map((x) => x[1]));
test('her sesin dosyası var', () => {
  const yok = new Set(); const bak = (a) => { if (!var_.has(a)) yok.add(a); };
  Object.values(MEKANLAR).forEach((m) => Object.values(m).forEach(bak));
  Object.values(OYUN_SESLERI).forEach((o) => { Object.values(o[1]).forEach(bak); (o[2] || []).forEach((x) => bak(x[1])); });
  OYUNLAR.forEach((o) => { expect(ortamAdi(o.id)).toBeTruthy(); const s = readFileSync(new URL(`../src/oyunlar/${o.id}.js`, import.meta.url), 'utf8'); });
  readdirSync(new URL('../src/oyunlar', import.meta.url)).forEach((f) => { const id = f.slice(0, -3); if (!OYUN_SESLERI[id]) return; for (const x of readFileSync(new URL('../src/oyunlar/' + f, import.meta.url), 'utf8').matchAll(/'(kart|cek|karistir|dagit|topla|tas|tascek|taskaristir|zar|pul|dus|saldiri|ceza|iska|su|isabet|batti|yol|zil|teklif|ihale|tekkart|pisti|elbitti)'/g)) bak(sesBul(x[1], id)); });
  expect([...yok]).toEqual([]);
});
test('cümleye göre ses', () => {
  expect(sesBul('saldiri', 'binkm', 'Ada Boz oyuncusuna Kaza attı.')).toBe('kaza'); expect(sesBul('topla', 'binkm', 'Ada Benzin kartını oynadı.')).toBe('benzin');
  expect(sesBul('topla', 'tkm', 'Ada turu aldı, makas kâğıdı keser.')).toBe('makas'); expect(sesBul('kart', 'binkm', 'Ada Kaza kartını attı.')).toBe('kart'); expect(sesBul('sira', 'tavla')).toBe('caykasik');
});
