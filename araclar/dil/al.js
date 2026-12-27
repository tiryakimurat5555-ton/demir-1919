// Bölüm bölüm yazılmış çeviriyi (<dil>/NN.txt, "## dosya sayı" başlıkları, anahtar.json sırası) kalıcı sözlüğe alır: node araclar/dil/al.js en → en.tsv (Türkçe<sekme>çeviri)
const fs = require('fs'), d = process.argv[2], l = require('./anahtar.json'), D = `${__dirname}/${d}/`, T = `${__dirname}/${d}.tsv`, C = {}; let b = null;
for (const f of fs.readdirSync(D).sort()) for (const s of fs.readFileSync(D + f, 'utf8').split('\n')) { if (s.startsWith('## ')) { b = s.slice(3).split(' ')[0]; C[b] = C[b] || []; } else if (s !== '') C[b].push(s); }
const E = new Map(fs.existsSync(T) ? fs.readFileSync(T, 'utf8').split('\n').filter(Boolean).map((x) => x.split('\t')) : []), say = {};
for (const x of l) { const f = x.f.replace('src/', ''); say[f] = (say[f] || 0) + 1; const c = (C[f] || [])[say[f] - 1]; if (c) E.set(x.k.replace(/\n/g, '⏎'), c); }
fs.writeFileSync(T, [...E].map((x) => x.join('\t')).join('\n') + '\n'); console.log(d, E.size);
