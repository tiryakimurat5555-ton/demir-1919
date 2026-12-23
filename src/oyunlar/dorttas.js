const S = 7, R = 6;
const LINES = [];
for (let r = 0; r < R; r++) for (let c = 0; c < S; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map((i) => [r + a * i, c + b * i]); if (l.every(([x, y]) => x >= 0 && x < R && y >= 0 && y < S)) LINES.push(l.map(([x, y]) => x * S + y)); }
const dus = (t, c) => { for (let r = R - 1; r >= 0; r--) if (!t[r * S + c]) return r * S + c; return -1; };
const kazanan = (t) => { for (const l of LINES) { const v = t[l[0]]; if (v && t[l[1]] === v && t[l[2]] === v && t[l[3]] === v) return l; } return null; };
const puan = (t) => { let p = 0; for (const l of LINES) { let a = 0, b = 0; for (const x of l) { if (t[x] === 1) a++; else if (t[x] === -1) b++; } if (a && !b) p += [0, 1, 6, 30][a] || 0; if (b && !a) p -= [0, 1, 6, 30][b] || 0; } return p; };
const ORTA = [3, 2, 4, 1, 5, 0, 6];
function ara(t, r, der, a, b) {
  if (kazanan(t)) return -10000 - der;
  if (!der) return puan(t) * r;
  let var_ = false;
  for (const c of ORTA) { const i = dus(t, c); if (i < 0) continue; var_ = true; t[i] = r; const p = -ara(t, -r, der - 1, -b, -a); t[i] = 0; if (p > a) a = p; if (a >= b) break; }
  return var_ ? a : 0;
}
const yer = (i) => `${(i % S) + 1}. sütun ${R - Math.floor(i / S)}. sıra`;
export default {
  id: 'dorttas', ad: 'Connect 4', tur: 'tahta', geriAl: true, enAz: 2, enCok: 2, sure: '5 dakika',
  ozet: 'Taşlarını düşür, dördünü yan yana getir.',
  kurallar: [
    'Yedi sütunlu, altı sıralı dik bir tahtada oynanır. Bir sütun seçersin, taşın en alttaki boş yere düşer.',
    'Yatay, dikey ya da çapraz dört taşını yan yana getiren kazanır.',
    'Tahta dolarsa oyun berabere biter.',
  ],
  ayarlar: [{ id: 'oyun', ad: 'Kaç oyun kazanan alır', v: '1', secenekler: [['1', '1 oyun'], ['2', '2 oyun'], ['3', '3 oyun']] }],
  kur(b) { Object.assign(b.d, { t: Array(42).fill(0), son: -1, sayi: [0, 0], sira: b.tam(2) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'tas'); },
  hamleler: (d) => ORTA.filter((c) => dus(d.t, c) >= 0).map((c) => ({ k: 'at', c })),
  oyna(b, k, h) {
    const d = b.d, i = dus(d.t, h.c);
    d.t[i] = k ? -1 : 1; d.son = i;
    b.yap(k, `${h.c + 1}. sütuna oynadı, ${R - Math.floor(i / S)}. sıraya düşürdü`, 'dus', `${h.c + 1}. sütuna oynadın, taş ${R - Math.floor(i / S)}. sıraya düştü`);
    const w = kazanan(d.t);
    if (w || d.t.every((x) => x)) {
      if (w) { d.sayi[k]++; b.yap(k, 'dört taşı yan yana getirdi', 'elbitti'); } else b.yaz('Tahta doldu, bu oyun berabere.');
      if (d.sayi[k] >= +b.ayar.oyun || (!w && +b.ayar.oyun === 1)) return b.bitir(d.sayi, { birim: 'oyun' });
      d.t = Array(42).fill(0); d.son = -1;
    }
    d.sira = 1 - k;
  },
  bot(b, k, z) {
    const t = [...b.d.t], r = k ? -1 : 1, l = ORTA.filter((c) => dus(t, c) >= 0);
    if (z === 0 && b.r() < 0.3) return { k: 'at', c: b.sec(l) };
    let en = -1e9, s = l[0];
    for (const c of l) { const i = dus(t, c); t[i] = r; const p = -ara(t, -r, [1, 3, 5][z], -1e9, 1e9) + b.r() * 2; t[i] = 0; if (p > en) { en = p; s = c; } }
    return { k: 'at', c: s };
  },
  gorunum(b, k) {
    const d = b.d, r = k ? -1 : 1, benim = d.sira === k;
    const sutun = (c) => { const l = []; for (let x = R - 1; x >= 0; x--) { const v = d.t[x * S + c]; if (v) l.push(v * r > 0 ? 'sen' : 'rakip'); } return l; };
    return {
      kisa: '',
      durum: d.son >= 0 ? `Son taş ${yer(d.son)}` : 'Tahta boş',
      oyuncuKisa: [0, 1].map((x) => (+b.ayar.oyun > 1 ? `${d.sayi[x]} oyun` : '')),
      oyuncular: [0, 1].map((x) => (+b.ayar.oyun > 1 ? `aldığı ${d.sayi[x]} oyun, ` : '') + `${d.t.filter((v) => v === (x ? -1 : 1)).length} taş`),
      bolgeler: [{ ad: 'Sütunlar', tur: 'dort', t: d.t.map((v) => v * r), kazanan: kazanan(d.t), sutunlar: Array.from({ length: S }, (_, c) => { const l = sutun(c); return { kisa: `${c + 1}. sütun`, e: `${c + 1}. sütun, ${l.length === R ? 'dolu, ' : ''}${l.length ? 'alttan üste ' + l.join(', ') : 'boş'}`, h: benim && l.length < R ? { k: 'at', c } : undefined }; }) }],
    };
  },
};
