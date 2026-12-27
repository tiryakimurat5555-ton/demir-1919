// Botların ürettiği cümleleri çevirip örnek basar: bun araclar/dil/korpus.js; D=en N=8 bun araclar/dil/dene.js · P=1: çevrilemeyen parçalar
import { motorKur } from '../../src/dil/motor';
import { DILLER } from '../../src/dil/diller';
import { ANAHTAR, YUKLEM } from '../../src/dil/veri/anahtar';
const E = {}; const D = process.env.D || 'en'; const mod = await import(`../../src/dil/veri/${D}.js`), C = mod.default, K = JSON.parse(await Bun.file('/tmp/korpus.json').text());
const m = motorKur({ anahtar: ANAHTAR, ceviri: C, yuklem: [...YUKLEM].map(Number), dil: DILLER[D], ozel: mod.OZEL, eksik: (x) => { const g = x.replace(/\d+/g, '#'); E[g] = (E[g] || 0) + 1; } }); m.adEkle(['Defne','Yaman','Nehir','Selim','Aras','Ceren','Bora','Deniz']);
const o1 = {}, kotu = []; let i = 0, yok = 0, n = 0; const t0 = Date.now(), A = +(process.env.A || 7);
for (const [s, o] of K) { if (process.env.OYUN && o !== process.env.OYUN) continue; if (i++ % A) continue; n++; m.baglam(o); const c = m.tam(s); const g = o; if (!c.ok) { yok++; kotu.push(o + ' | ' + s.slice(0,150) + ' → ' + c.t.slice(0, 150)); } const tur = /[çğışöüÇĞİŞÖÜ]/.test(c.t.replace(/Pişti|Gülbahar|Okey/g, '')); (o1[g] = o1[g] || []).push([s, c.t, c.ok, tur]); }
console.log(n, 'çevrilemeyen', yok, Date.now() - t0, 'ms'); const N = +(process.env.N || 14);
if (process.env.KOTU) console.log(kotu.sort((a, b) => a.length - b.length).slice(0, +process.env.KOTU).join('\n'));
else for (const g in o1) { const l = o1[g].filter((x) => x[0].length < 170); console.log('== ' + g); for (let k = 0; k < N; k++) { const x = l[Math.floor((k + 0.37) * l.length / N)]; if (x) console.log(x[0], ' → ', x[1]); } }

if (process.env.E) console.log('EKSIK', Object.entries(E).sort((a, b) => b[1] - a[1]).slice(0, +process.env.E).map((x) => x[0]).join(' ¦ '));
if (process.env.P) { const S = {}; for (const [s, o] of K) { m.baglam(o); { if (m.tam(s).ok) continue; for (const p of s.split(/(?<=[.!?…]) (?=[\p{Lu}\d])/u)) { const c = m.tam(p); if (!c.ok) { const g = o + ' | ' + p.replace(/\d+/g, '#').replace(/Defne|Yaman|Nehir|Selim|Aras|Ceren|Bora/g, 'Defne'); S[g] = S[g] || [0, p, c.t]; S[g][0]++; } } } } for (const [g, v] of Object.entries(S).sort((a, b) => b[1][0] - a[1][0])) console.log(v[0], g.split(' | ')[0], '|', v[1].slice(0, 260), '→', v[2].slice(0, 260)); }
