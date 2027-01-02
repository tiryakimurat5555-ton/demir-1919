// Masabaşı internet sunucusu: Cloudflare Workers + tek bir Durable Object (oyun salonu).
// Bütün kurallar uygulamayla aynı dosyada: src/cekirdek/sunucu.js. Burada yalnız bağlantı, kayıt ve parola özeti var.
import { DurableObject } from 'cloudflare:workers';
import { SunucuCekirdegi } from '../src/cekirdek/sunucu';
import { bankaKoy } from '../src/oyunlar/bilgi';
import BANKA from './sorularTr';

bankaKoy(BANKA);

const onalti = (a) => [...new Uint8Array(a)].map((x) => x.toString(16).padStart(2, '0')).join('');
const rasgeleMetin = () => onalti(crypto.getRandomValues(new Uint8Array(16)));
async function ozet(parola, tuz) {
  const y = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', y.encode(parola), 'PBKDF2', false, ['deriveBits']);
  return onalti(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: y.encode(tuz), iterations: 100000 }, k, 256));
}
const PARCA = 60; // sikayetler ve salon tek kayıt; hesap, masa ve belirteç ayrı ayrı saklanır
const GIRIS = new Set(['giris', 'kayit', 'parola', 'hesapSil', 'parolaKodu', 'parolaSifirla', 'mailDegis']);

// Telefon bildirimleri Expo üzerinden gider (Android: Firebase, iPhone: Apple). Kapanmış jetonlar silinir
async function bildirimYolla(l, jetonSil) {
  try {
    const y = await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(l) });
    const v = await y.json(); (Array.isArray(v.data) ? v.data : []).forEach((x, i) => { if (x.status !== 'error') return; if (x.details && x.details.error === 'DeviceNotRegistered') jetonSil(l[i].to); else console.warn('bildirim', x.message); });
    if (v.errors) console.warn('bildirim', JSON.stringify(v.errors).slice(0, 300));
  } catch (e) { console.warn('bildirim', String(e)); }
}
const SES_OMRU = 30 * 24 * 3600 * 1000;
// Paylaşılan masa bağlantısı: /m/1234
const masaSayfasi = (no) => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Masabaşı, ${no} numaralı masa</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#2B1029;color:#FFF3DA;font:20px/1.5 system-ui,sans-serif}main{padding:24px;max-width:480px}h1{font-size:28px;margin:0 0 12px}a{display:block;margin:24px 0;padding:18px;border-radius:12px;background:#FFC145;color:#26101F;font-weight:700;text-align:center;text-decoration:none}</style></head><body><main><h1>Masabaşı’na davet edildin</h1><p>Seni ${no} numaralı masada bekliyorlar.</p><a href="masabasi://masa/${no}">Masaya katıl</a><p>Uygulama açılmazsa Masabaşı’nı aç, Kurulu masalar ekranında “Masa numarasıyla otur”u seç ve ${no} yaz.</p></main></body></html>`;

export class Salon extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.bag = new Map(); this.son = new Map(); this.deneme = new Map(); this.sayac = 0;
    // Sesli mesajlar ayrı tablodadır: açılışta belleğe yüklenmez, otuz gün durur
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS sesler (id TEXT PRIMARY KEY, an INTEGER, veri TEXT)');
    const sql = ctx.storage.sql, sesDeposu = {
      koy: async (id, v) => { const an = Date.now(); sql.exec('DELETE FROM sesler WHERE an < ?', an - SES_OMRU); sql.exec('INSERT INTO sesler (id, an, veri) VALUES (?, ?, ?)', id, an, v); },
      al: async (id) => { const y = sql.exec('SELECT veri FROM sesler WHERE id = ?', id).toArray(); return y.length ? y[0].veri : null; },
      sil: (l) => { for (const id of l) sql.exec('DELETE FROM sesler WHERE id = ?', id); },
    };
    ctx.blockConcurrencyWhile(async () => {
      const d = { hesaplar: {}, belirtecler: {}, masalar: {}, sikayetler: [], salon: [] };
      for (const [k, v] of await ctx.storage.list()) { this.son.set(k, v); const [t, ...r] = k.split(':'), id = r.join(':'); if (id) d[t][id] = JSON.parse(v); else d[t] = JSON.parse(v); }
      // Yükleme denemesinden (Deneme deposu, masabasi-sunucu.yml) yarım kalan sınama hesapları açılışta silinir
      for (const h in d.hesaplar) if (/^sinama_[abc][a-z0-9]{3,5}$/.test(h)) { delete d.hesaplar[h]; for (const b in d.belirtecler) if (d.belirtecler[b] === h) delete d.belirtecler[b]; for (const m in d.masalar) if (d.masalar[m].kuranH === h) delete d.masalar[m]; }
      this.c = new SunucuCekirdegi({ durum: d, ozet, rasgeleMetin, kopmaBekle: 45, turArasi: 10, sesDeposu, bildirimGonder: (l) => { ctx.waitUntil(bildirimYolla(l, (j) => this.c.jetonSil(j))); }, mailGonder: env.EMAIL ? ({ kime, konu, metin }) => env.EMAIL.send({ to: kime, from: { email: 'masabasi@galaktikimparatorluk.com', name: 'Masabaşı' }, subject: konu, text: metin }) : null, gonder: (o, tur, veri) => this.yolla(o, { tur, veri }), kaydet: (x) => { this.bekleyen = x; if (!this.saat) this.saat = setTimeout(() => this.yaz(), 500); } });
      this.c.uyan();
    });
  }
  yolla(o, v) { const ws = this.bag.get(o); if (ws) try { ws.send(JSON.stringify(v)); } catch (e) { this.kapat(o); } }
  // Yalnız değişen kayıtlar yazılır
  async yaz() {
    this.saat = null;
    const d = this.bekleyen, yeni = new Map();
    for (const t of ['hesaplar', 'belirtecler', 'masalar']) for (const id in d[t]) yeni.set(`${t}:${id}`, JSON.stringify(d[t][id]));
    for (const t of ['sikayetler', 'salon']) yeni.set(t, JSON.stringify(d[t]));
    const degisen = [...yeni].filter(([k, v]) => this.son.get(k) !== v), silinen = [...this.son.keys()].filter((k) => !yeni.has(k));
    this.son = yeni;
    for (let i = 0; i < degisen.length; i += PARCA) await this.ctx.storage.put(Object.fromEntries(degisen.slice(i, i + PARCA)));
    for (let i = 0; i < silinen.length; i += PARCA) await this.ctx.storage.delete(silinen.slice(i, i + PARCA));
  }
  // 35 saniyedir sesi çıkmayan bağlantı kopmuş sayılır (uygulama 10 saniyede bir ping yollar)
  yokla() { const an = Date.now(); for (const [o, ws] of this.bag) if (an - ws.sonSes > 35000) { try { ws.close(1001, 'sessiz'); } catch (e) {} this.kapat(o, 'sessiz'); } if (!this.bag.size) { clearInterval(this.nabiz); this.nabiz = null; } }
  kapat(o, nasil) { if (this.bag.delete(o)) this.c.koptu(o, nasil); }
  // Parola isteyen istekler: bir adresten dakikada en çok 10
  cokMu(ip) { const an = Date.now(), l = (this.deneme.get(ip) || []).filter((x) => an - x < 60000); l.push(an); this.deneme.set(ip, l); if (this.deneme.size > 5000) this.deneme.clear(); return l.length > 10; }
  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') { const m = /^\/m\/(\d{1,8})$/.exec(new URL(req.url).pathname); if (m) return new Response(masaSayfasi(m[1]), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }); return new Response('Masabaşı sunucusu çalışıyor.', { headers: { 'content-type': 'text/plain; charset=utf-8' } }); }
    const [ist, ws] = Object.values(new WebSocketPair());
    const o = String(++this.sayac), ip = req.headers.get('CF-Connecting-IP') || '-';
    ws.accept(); ws.sonSes = Date.now(); this.bag.set(o, ws);
    if (!this.nabiz) this.nabiz = setInterval(() => this.yokla(), 10000);
    let pencere = 0, sayi = 0;
    ws.addEventListener('message', async (e) => {
      ws.sonSes = Date.now();
      if (e.data === 'ping') return ws.send('pong');
      if (typeof e.data !== 'string' || e.data.length > (/^\{"no":\d+,"istek":"sesYolla"/.test(e.data) ? 201000 : 8000)) return;
      const s = Math.floor(Date.now() / 1000); if (s !== pencere) { pencere = s; sayi = 0; } if (++sayi > 40) return;
      let v; try { v = JSON.parse(e.data); } catch (h) { return; }
      if (!v || typeof v.istek !== 'string') return;
      if (GIRIS.has(v.istek) && this.cokMu(ip)) return this.yolla(o, { no: v.no, tamam: false, hata: 'Çok deneme yaptın, bir dakika sonra yeniden dene.' });
      const y = await this.c.istek(o, v.istek, v.veri);
      this.yolla(o, { no: v.no, ...y });
    });
    ws.addEventListener('close', () => { try { ws.close(1000); } catch (e) {} this.kapat(o); }); ws.addEventListener('error', () => this.kapat(o));
    return new Response(null, { status: 101, webSocket: ist });
  }
}
export default { fetch: (req, env) => env.SALON.get(env.SALON.idFromName('ana')).fetch(req) };
