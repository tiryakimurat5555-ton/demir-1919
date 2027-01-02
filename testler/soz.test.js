import { expect, test } from 'bun:test';
import { sozBekle } from '../src/cekirdek/sunucu';
test('bot, son olanların okunmasını bekler; aynı söz iki kez sayılmaz', () => {
  const m = { no: 3, hiz: 'normal', olaylar: [{ no: 1, m: 'Ada blöf dedi.' }, { no: 2, m: 'Açılan kartlar: Karo 7, Maça 8.' }, { no: 3, m: 'gizli ayrıntı', sus: true }] };
  expect(sozBekle(m)).toBe((14 + 31) * 60); expect(sozBekle(m)).toBe(0); m.olaylar.push({ no: 4, m: 'x'.repeat(400) }); m.no = 4; expect(sozBekle(m)).toBe(9000);
});
