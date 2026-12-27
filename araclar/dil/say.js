// Sayı uyumu denetimi: "1 Karten", "3 Karte" gibi yerleri korpusta arar. D=de bun say.js
import { motorKur } from '../../src/dil/motor';
import { DILLER, SAYILI } from '../../src/dil/diller';
import { ANAHTAR, YUKLEM } from '../../src/dil/veri/anahtar';
const D = process.env.D, mod = await import(`../../src/dil/veri/${D}.js`), K = JSON.parse(await Bun.file('/tmp/korpus.json').text()), C = SAYILI[D];
const m = motorKur({ anahtar: ANAHTAR, ceviri: mod.default, yuklem: [...YUKLEM].map(Number), dil: DILLER[D], ozel: mod.OZEL }); m.adEkle(['Defne', 'Yaman', 'Nehir', 'Selim', 'Aras', 'Ceren', 'Bora', 'Deniz']);
const tek = new Set(Object.values(C).filter((x) => !(x in C))), S = {}; let i = 0;
for (const [s, o] of K) { if (i++ % 3) continue; m.baglam(o); const t = m.tam(s).t; for (const x of t.matchAll(/(?<![\d.,:/-])(\d+) ([\wà-ÿßœ]+)/g)) { const k = x[1] === '1' ? (C[x[2]] && C[x[2]] !== x[2] ? 1 : /(s|en|e)$/.test(x[2]) && !tek.has(x[2]) && D !== 'de' && /s$/.test(x[2]) ? 1 : 0) : tek.has(x[2]) && !(D === 'fr' && x[1] === '0'); if (k) { const g = `${x[1] === '1' ? 1 : 'n'} ${x[2]}`; (S[g] = S[g] || [0, o, s.slice(0, 110), t.slice(0, 160)])[0]++; } } }
for (const [g, v] of Object.entries(S).sort((a, b) => b[1][0] - a[1][0]).slice(0, 60)) console.log(g, v.join(' | '));
