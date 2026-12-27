const S = 7, R = 6;
const LINES = [];
for (let r = 0; r < R; r++) for (let c = 0; c < S; c++) for (const [a, b] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map((i) => [r + a * i, c + b * i]); if (l.every(([x, y]) => x >= 0 && x < R && y >= 0 && y < S)) LINES.push(l.map(([x, y]) => x * S + y)); }
const dus = (t, c) => { for (let r = R - 1; r >= 0; r--) if (!t[r * S + c]) return r * S + c; return -1; };
const kazanan = (t) => { for (const l of LINES) { const v = t[l[0]]; if (v && t[l[1]] === v && t[l[2]] === v && t[l[3]] === v) return l; } return null; };
const cikarma = (b) => b.ayar.tur === 'cikar';
// Alttan taş çıkarınca sütun bir sıra aşağı kayar
const cikar = (t, c) => { const u = [...t]; for (let r = R - 1; r > 0; r--) u[r * S + c] = u[(r - 1) * S + c]; u[c] = 0; return u; };
// Hamleyi yapan r: önce kendi dörtlüsüne, sonra rakibinkine bakılır (çıkarma ikisini birden kurabilir)
const dortlu = (t, r) => { for (const v of [r, -r]) for (const l of LINES) if (l.every((x) => t[x] === v)) return v; return 0; };
const puan = (t) => { let p = 0; for (const l of LINES) { let a = 0, b = 0; for (const x of l) { if (t[x] === 1) a++; else if (t[x] === -1) b++; } if (a && !b) p += [0, 1, 6, 30][a] || 0; if (b && !a) p -= [0, 1, 6, 30][b] || 0; } return p; };
const ORTA = [3, 2, 4, 1, 5, 0, 6];
function ara(t, r, der, a, b, ck) {
  const w = dortlu(t, -r); if (w) return w === r ? 10000 + der : -10000 - der;
  if (!der) return puan(t) * r;
  let var_ = false;
  for (const c of ORTA) { const i = dus(t, c); if (i < 0) continue; var_ = true; t[i] = r; const p = -ara(t, -r, der - 1, -b, -a, ck); t[i] = 0; if (p > a) a = p; if (a >= b) return a; }
  if (ck) for (const c of ORTA) if (t[35 + c] === r) { var_ = true; const p = -ara(cikar(t, c), -r, der - 1, -b, -a, ck); if (p > a) a = p; if (a >= b) return a; }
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
  cesitler: [['Alttan çıkarmalı', 'Sıran gelince taş atmak yerine en alt sırada duran kendi taşını çıkarabilirsin; üstündekiler bir sıra iner. Dört taş kurulunca kazanılır; tek çıkarmayla iki tarafın da dörtlüsü kurulursa çıkaran kazanır.']],
  ayarlar: [{ id: 'tur', ad: 'Tür', v: 'klasik', secenekler: [['klasik', 'Klasik'], ['cikar', 'Alttan çıkarmalı']] }, { id: 'oyun', ad: 'Kaç oyun kazanan alır', v: '1', secenekler: [['1', '1 oyun'], ['2', '2 oyun'], ['3', '3 oyun']] }],
  kur(b) { Object.assign(b.d, { t: Array(42).fill(0), son: -1, sayi: [0, 0], sira: b.tam(2) }); b.yaz(`${b.ad(b.d.sira)} başlıyor.`, 'tas'); },
  hamleler: (d, k, b) => [...ORTA.filter((c) => dus(d.t, c) >= 0).map((c) => ({ k: 'at', c })), ...(cikarma(b) ? ORTA.filter((c) => d.t[35 + c] === (k ? -1 : 1)).map((c) => ({ k: 'cikar', c })) : [])],
  oyna(b, k, h) {
    const d = b.d, r = k ? -1 : 1;
    if (h.k === 'cikar') { d.t = cikar(d.t, h.c); d.son = -1; b.yap(k, `${h.c + 1}. sütunun altından taşını çıkardı`, 'dus', `${h.c + 1}. sütunun altından taşını çıkardın`); } else { const i = dus(d.t, h.c); d.t[i] = r; d.son = i; b.yap(k, `${h.c + 1}. sütuna oynadı`, 'dus'); }
    d.kac = (d.kac || 0) + 1;
    const w = dortlu(d.t, r), alan = w === r ? k : 1 - k;
    if (w || d.kac > 150 || !this.hamleler(d, 1 - k, b).length) {
      if (w) { d.sayi[alan]++; b.yap(alan, 'dört taşı yan yana getirdi', 'elbitti'); } else b.yaz(d.kac > 150 ? 'Oyun çok uzadı, bu oyun berabere.' : 'Tahta doldu, bu oyun berabere.');
      d.kac = 0;
      if (Math.max(...d.sayi) >= +b.ayar.oyun || (!w && +b.ayar.oyun === 1)) return b.bitir(d.sayi, { birim: 'oyun' });
      b.ara('oyun'); d.t = Array(42).fill(0); d.son = -1;
    }
    d.sira = 1 - k;
  },
  bot(b, k, z) {
    const t = [...b.d.t], r = k ? -1 : 1, l = ORTA.filter((c) => dus(t, c) >= 0);
    const hep = this.hamleler(b.d, k, b), ck = cikarma(b);
    if (z === 0 && b.r() < 0.3) return b.sec(hep);
    let en = -1e9, s = hep[0];
    for (const c of l) { const i = dus(t, c); t[i] = r; const p = -ara(t, -r, ck ? [1, 2, 4][z] : [1, 3, 5][z], -1e9, 1e9, ck) + b.r() * 2; t[i] = 0; if (p > en) { en = p; s = { k: 'at', c }; } }
    for (const h of hep) if (h.k === 'cikar') { const p = -ara(cikar(t, h.c), -r, [1, 2, 4][z], -1e9, 1e9, ck) + b.r() * 2 - 1; if (p > en) { en = p; s = h; } }
    return s;
  },
  gorunum(b, k) {
    const d = b.d, r = k ? -1 : 1, benim = d.sira === k;
    const sutun = (c) => { const l = []; for (let x = R - 1; x >= 0; x--) { const v = d.t[x * S + c]; if (v) l.push(v * r > 0 ? 'sen' : 'rakip'); } return l; };
    return {
      kisa: '',
      durum: d.son >= 0 ? `Son taş ${yer(d.son)}` : 'Tahta boş',
      oyuncuKisa: [0, 1].map((x) => (+b.ayar.oyun > 1 ? `${d.sayi[x]} oyun` : '')),
      oyuncular: [0, 1].map((x) => (+b.ayar.oyun > 1 ? `aldığı ${d.sayi[x]} oyun, ` : '') + `${d.t.filter((v) => v === (x ? -1 : 1)).length} taş`),
      bolgeler: [{ ad: 'Sütunlar', tur: 'dort', t: d.t.map((v) => v * r), kazanan: kazanan(d.t), sutunlar: Array.from({ length: S }, (_, c) => { const l = sutun(c); return { kisa: `${c + 1}. sütun`, e: `${c + 1}. sütun, ${l.length === R ? 'dolu, ' : ''}${l.length ? 'alttan üste ' + l.join(', ') : 'boş'}`, h: benim && l.length < R ? { k: 'at', c } : undefined, ...(benim && cikarma(b) && l[0] === 'sen' ? { yan: [{ e: 'Alttan taşını çıkar', h: { k: 'cikar', c } }] } : {}) }; }) }],
      eylemler: benim && cikarma(b) && this.hamleler(d, k, b).some((h) => h.k === 'cikar') ? [{ e: 'Alttan taş çıkar', soru: 'Hangi sütundan?', secenek: this.hamleler(d, k, b).filter((h) => h.k === 'cikar').sort((x, y) => x.c - y.c).map((h) => ({ e: `${h.c + 1}. sütun`, h })) }] : [],
    };
  },
};
