// Kaynaktaki bütün Türkçe metinleri kalıp olarak çıkarır: node araclar/dil/cikar.js → araclar/dil/anahtar.json
// Kalıp: "{0} kart çekti". Koşullu parçalar açılır: `a${x ? ' b' : ''}` → "a b" ve "a". p: b.yap yüklemi (önüne oyuncu adı gelir)
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..') + '/';
const P = require(R + 'node_modules/@babel/parser'), T = require(R + 'node_modules/@babel/traverse').default;
const L = []; const yuru = (d) => fs.readdirSync(d).forEach((f) => { const p = path.join(d, f); if (/src\/(dil|ses\/tema\.js)$/.test(p)) return; fs.statSync(p).isDirectory() ? yuru(p) : /\.js$/.test(f) && L.push(p); }); yuru(R + 'src'); L.push(R + 'App.js');
const HARF = /[A-Za-zÇĞİÖŞÜçğıöşüâ]{2}/, H = '\u0001';
const lit = (n) => (n.type === 'StringLiteral' ? n.value : n.type === 'TemplateLiteral' && !n.expressions.length ? n.quasis[0].value.cooked : null);
// Bir ifadenin alabileceği metin kalıpları (en çok 12)
function kalip(n) {
  if (!n) return [H];
  const l = lit(n); if (l !== null) return [l];
  if (n.type === 'TemplateLiteral') { let a = [n.quasis[0].value.cooked]; n.expressions.forEach((e, i) => { let k = kalip(e); if (a.length * k.length > 12) k = [H]; a = a.flatMap((x) => k.map((y) => x + y + n.quasis[i + 1].value.cooked)); }); return a; }
  if (n.type === 'ConditionalExpression') { const a = [...kalip(n.consequent), ...kalip(n.alternate)]; return a.length > 6 || a.every((x) => x === H) ? [H] : [...new Set(a)]; }
  if (n.type === 'LogicalExpression' && n.operator === '||') { const a = [...new Set([H, ...kalip(n.right)])]; return a.length > 4 ? [H] : a; }
  if (n.type === 'BinaryExpression' && n.operator === '+') { const a = kalip(n.left), b = kalip(n.right); return a.length * b.length > 12 ? [H] : a.flatMap((x) => b.map((y) => x + y)); }
  if (n.type === 'ParenthesizedExpression') return kalip(n.expression);
  return [H];
}
const COP = /^(kh[a-z]*\{0\}(\{1\})?$|kulehatti:?[a-z]*$|grup:|mk[a-z]*\{0\}$|sn[a-z]*\{0\}$|pv[a-z]*\{0\}$|davetli:|makinist:|e\{0\}hazir$|sec\{0\}$|rh[a-z]*\{0\}$|pv\{0\}$|M-\d|z[ab]\d?\{0\}$|hp[a-z]?\{0\}$|hirsiz:|kiyamet:|q[a-z]*\{0\}$|faz\{0\}$|vahsi\{0\}$|soru\{0\}$|[Bso][BCFGsuiokg]{30,}$|i2 \[|translate|rotate|rgba|@expo|data:|aıou|fstkç|tr-TR|ExpoPush|ExpoClip|AbortError|ses-|el\{0\}$|son\{0\}$|p\{0\}$|DeviceNot)|\.m4a$/, BOTLAR = new Set('Defne Kerem Nehir Aras Zeynep Toprak Leyla Ozan İpek Deniz Selim Yaman'.split(' '));
const M = new Map(), aday = new Set(); // aday: tek sözcük; kimlik de olabilir, ancak ekranda görülürse (araclar/dil/sozcuk.txt) alınır
const gorulen = new Set(fs.existsSync(__dirname + '/sozcuk.txt') ? fs.readFileSync(__dirname + '/sozcuk.txt', 'utf8').split('\n').filter(Boolean) : []);
const metinMi = (m) => !/\|\d?.*\n|^[a-z]+[A-Z][A-Za-z]*$|^[*a-z0-9?:=>, ]*\d[*a-zA-Z0-9?:=>, ]*$|^\*/.test(m) && HARF.test(m.split(H).join(' ')) && !/^(?:[a-z]{3,} ){12,}[a-z]+$/.test(m) && !/^[a-z0-9_:.#/-]+$/.test(m) && !/^(#|https?:|\.\/|M\d|wss?:)/.test(m) && !/^[A-Z][A-Z0-9_]+$/.test(m);
const ek = (f, m, p) => { m = m.replace(/\{[np]\}/g, H).replace(/\u0001+/g, H).trim(); if (/^[\p{L}]{2,}$/u.test(m) && !metinMi(m)) { aday.add(m); if (!gorulen.has(m)) return; } else if (!metinMi(m)) return; let i = 0; const k = m.replace(/\u0001/g, () => `{${i++}}`); const e = M.get(k) || { k, f: path.relative(R, f), p: 0 }; if (p) e.p = 1; M.set(k, e); };
for (const f of L) {
  const s = fs.readFileSync(f, 'utf8'), a = P.parse(s, { sourceType: 'module', plugins: ['jsx'] }), gec = new Set();
  const al = (n, p) => { if (!n || gec.has(n)) return; const t = kalip(n); T(n, { noScope: true, enter(q) { if (['TemplateLiteral', 'StringLiteral', 'BinaryExpression', 'ConditionalExpression'].includes(q.type)) { /* çocuklar ayrıca gezilir */ } } }, undefined, {}); t.forEach((m) => ek(f, m, p)); isle(n); };
  // Kalıba tam giren dal yinelenmesin
  const isle = (n) => { const l = lit(n); if (l !== null || n.type === 'TemplateLiteral' || n.type === 'BinaryExpression') gec.add(n); if (n.type === 'TemplateLiteral') { let c = 1; n.expressions.forEach((e) => { const k = kalip(e).length; if (c * k <= 12) { c *= k; isle(e); } }); } else if (n.type === 'ConditionalExpression') { const k = kalip(n); if (!(k.length === 1 && k[0] === H)) { isle(n.consequent); isle(n.alternate); } } else if (n.type === 'BinaryExpression') { if (!(kalip(n).length === 1 && kalip(n)[0] === H)) { isle(n.left); isle(n.right); } } else if (n.type === 'LogicalExpression') isle(n.right); };
  T(a, {
    ImportDeclaration(q) { q.skip(); },
    CallExpression(q) { const c = q.node.callee; if (c.type === 'MemberExpression' && c.object.name === 'b' && c.property.name === 'yap') al(q.node.arguments[1], true); if (c.type === 'Identifier' && ['yp', 'de'].includes(c.name)) al(q.node.arguments[2], true); if (c.type === 'MemberExpression' && c.object.type === 'MemberExpression' && c.object.property.name === 'acikla' && q.node.arguments[0].elements) al(q.node.arguments[0].elements[0], true); if (c.type === 'MemberExpression' && ['test', 'match', 'includes', 'startsWith', 'replace', 'split', 'join'].includes(c.property.name)) q.node.arguments.forEach((x) => { if (lit(x) !== null) gec.add(x); }); },
    JSXElement(q) { const c = q.node.children, d = c.filter((x) => x.type === 'JSXText' ? x.value.trim() : x.type === 'JSXExpressionContainer' && x.expression.type !== 'JSXEmptyExpression'); if (d.some((x) => x.type === 'JSXText') && d.every((x) => x.type !== 'JSXElement') && !d.some((x) => x.type === 'JSXExpressionContainer' && /JSX/.test(JSON.stringify(x.expression.type)))) { let t = ['']; for (const x of c) { const k = x.type === 'JSXText' ? [x.value.replace(/\s*\n\s*/g, '')] : x.type === 'JSXExpressionContainer' ? kalip(x.expression) : ['']; t = t.flatMap((y) => k.map((z) => y + z)).slice(0, 12); } t.forEach((m) => ek(f, m)); } },
    ConditionalExpression(q) { if (!gec.has(q.node)) { gec.add(q.node); } },
    BinaryExpression(q) { if (q.node.operator === '+') al(q.node); },
    TemplateLiteral(q) { if (q.parent.type !== 'TaggedTemplateExpression') al(q.node); },
    StringLiteral(q) { const p = q.parent; if (p.type === 'JSXAttribute' && !['e', 'ad', 'metin', 'deger', 'accessibilityLabel', 'placeholder', 'geriAd', 'kapatAd', 'etiket', 'alt', 'soru'].includes(p.name.name)) return; if (p.type === 'ObjectProperty' && p.key === q.node) return; al(q.node); },
  });
}
for (const w of gorulen) if (!M.has(w)) M.set(w, { k: w, f: 'sozcuk', p: 0 });
// Kaos kart adları metin bloklarından okunur
const kv = fs.readFileSync(R + 'src/oyunlar/kaosveri.js', 'utf8'); for (const m of kv.matchAll(/(?:^|[`'])\s*([\p{Lu}][^|`'\n]+)\|\d+\|[A-Z]+\|/gmu)) ek(R + 'src/oyunlar/kaosveri.js', m[1]);
// Elle eklenen kalıplar (baştaki "P " yüklem)
for (const s of fs.readFileSync(__dirname + '/ek.txt', 'utf8').split('\n').filter(Boolean)) { const p = s.startsWith('P '), k = p ? s.slice(2) : s; M.set(k, { k, f: 'ek', p: p || (M.get(k) || {}).p ? 1 : 0 }); }
for (const s of fs.readFileSync(__dirname + '/ek2.txt', 'utf8').split('\n').filter(Boolean)) { const p = s.startsWith('P '), k = p ? s.slice(2) : s; if (!M.has(k)) M.set(k, { k, f: 'ek2', p: p ? 1 : 0 }); else if (p) M.get(k).p = 1; }
const l = [...M.values()]; fs.writeFileSync('/tmp/aday.json', JSON.stringify([...aday])); fs.writeFileSync(__dirname + '/anahtar.json', JSON.stringify(l.filter((x) => !['src/veri/ulkeler.js', 'src/veri/kelimeler.js'].includes(x.f) && !COP.test(x.k) && !(x.f === 'src/cekirdek/sunucu.js' && BOTLAR.has(x.k)))));
const say = {}; l.forEach((x) => { say[x.f] = (say[x.f] || 0) + 1; }); console.log(l.length, l.reduce((a, x) => a + x.k.length, 0), JSON.stringify(Object.entries(say).sort((a, b) => b[1] - a[1]).slice(0, 25)));
