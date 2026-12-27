// Çeviri dosyalarından uygulamanın okuyacağı dosyaları üretir: node araclar/dil/cikar.js && node araclar/dil/derle.js
// src/dil/veri/anahtar.js (Türkçe kalıplar, yüklem işareti) ve her dil için src/dil/veri/<dil>.js (aynı sırada çeviriler). Ülke adları cihazın dil verisinden değil burada yazılır.
const fs = require('fs'), R = __dirname + '/../../'; const l = require('./anahtar.json');
let yaz = 0; const diller = fs.readdirSync(__dirname).filter((d) => /^[a-z]{2}\.tsv$/.test(d)).map((d) => d.slice(0, 2)), cik = R + 'src/dil/veri/'; fs.mkdirSync(cik, { recursive: true });
const uk = {}; for (const m of fs.readFileSync(R + 'src/veri/ulkeler.js', 'utf8').matchAll(/\["([A-Z]{2})","([^"]+)"\]/g)) uk[m[2]] = m[1];
const bilinen = new Set(l.map((x) => x.k)), U = Object.keys(uk).filter((x) => !bilinen.has(x));
const js = (x) => JSON.stringify(x);
fs.writeFileSync(cik + 'anahtar.js', `// araclar/dil/derle.js yazar, elle değiştirme\nexport const ANAHTAR = [\n${[...l.map((x) => x.k), ...U].map((x) => js(x) + ',').join('\n')}\n];\n// 1: yüklem (önüne oyuncu adı gelir)\nexport const YUKLEM = '${l.map((x) => x.p).join('')}';\n`);
for (const d of diller) {
  const E = new Map(fs.readFileSync(`${__dirname}/${d}.tsv`, 'utf8').split('\n').filter(Boolean).map((x) => x.split('\t')));
  const dn = new Intl.DisplayNames(d, { type: 'region' }); const del = (q) => [...new Set(q.match(/\{\d/g) || [])].sort().join(); const c = l.map((x) => { const q = E.get(x.k.replace(/\n/g, '⏎')) || ''; if (!q) { if (yaz++ < 60) console.log(d, 'EKSİK', x.f, (x.p ? 'P ' : '') + x.k); } else if (del(x.k) !== del(q.split(' ¦ ')[0].replace(/\[(?:\d:)?([^\][|]*)\|([^\][|]*)\]/g, '$1'))) console.log(d, 'DELİK', x.k, '→', q); return q.replace(/⏎/g, '\n'); });
  const O = {}; for (const s of fs.existsSync(`${__dirname}/${d}-oyun.tsv`) ? fs.readFileSync(`${__dirname}/${d}-oyun.tsv`, 'utf8').split('\n').filter(Boolean) : []) { const [o, k, t] = s.split('\t'), p = k.startsWith('P '); (O[o] = O[o] || []).push(p ? [k.slice(2), t, 1] : [k, t]); }
  fs.writeFileSync(cik + d + '.js', `// araclar/dil/derle.js yazar, elle değiştirme; kaynak araclar/dil/${d}.tsv\nexport const OZEL = ${JSON.stringify(O)};\nexport default [\n${[...c, ...U.map((x) => dn.of(uk[x]))].map((x) => js(x) + ',').join('\n')}\n];\n`);
  console.log(d, c.filter(Boolean).length, '/', l.length, '+', U.length, 'ülke');
}
