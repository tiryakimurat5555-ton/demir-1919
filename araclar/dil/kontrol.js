// Çeviri dosyalarını denetler: node araclar/dil/kontrol.js en  — bölüm satır sayısı ve {0} delikleri tutmalı
const fs = require('fs'), d = process.argv[2], l = require('./anahtar.json'), o = {}; l.forEach((x) => (o[x.f.replace('src/', '')] = o[x.f.replace('src/', '')] || []).push(x));
const D = `${__dirname}/${d}/`, C = {}; let b = null; for (const f of fs.readdirSync(D).sort()) for (const s of fs.readFileSync(D + f, 'utf8').split('\n')) { if (s.startsWith('## ')) { b = s.slice(3).split(' ')[0]; C[b] = C[b] || []; } else if (s !== '') C[b].push(s); }
let h = 0, n = 0; const del = (s) => [...new Set(s.match(/\{\d/g) || [])].sort().join();
for (const f in C) { const a = o[f]; if (!a) { console.log('bölüm yok', f); h++; continue; } if (a.length !== C[f].length) { console.log('SAYI', f, a.length, C[f].length); h++; }
  a.forEach((x, i) => { const c = C[f][i]; if (c === undefined) return; n++; if (del(x.k) !== del(c.split(' ¦ ')[0].replace(/\[([^\][|]*)\|([^\][|]*)\]/g, '$1'))) { if (h++ < 25) console.log(f, i + 1, x.k.slice(0, 80), '→', c.slice(0, 80)); } }); }
console.log(d, 'çevrilen', n, 'toplam', l.length, 'sorun', h, 'eksik bölümler', Object.keys(o).filter((f) => !C[f]).map((f) => `${f}:${o[f].length}`).join(' '));
