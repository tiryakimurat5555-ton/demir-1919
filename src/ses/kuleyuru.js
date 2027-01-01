// Kule Hattı: ek paketteki dört birimin kesintisiz yürüyüşü. Önce başlangıç sesi bir kez (khb…, sonu döngünün sönen ilk yarısıdır), bittiği anda döngü (khd…). Birim durunca, vuruşunca ya da ölünce susar.
// Öteki yürüyüşler gibi yalnız köprüde sana en yakın düşman duyulur. Hangi köprüde ne duyulacağı kulehattisoz.js `yuruyen`.
import { ac, adres, paketli } from './paket';
import { yeniOynatici } from './ses';
import { birak } from './havuz';
import { dongu } from './surus';
import { ayarOku } from '../arayuz/ayarlar';
import { yuruyen } from './kulehattisoz';
export const BAS = { silindir: 0.53, zeplin: 0.661, akrep: 0.481, semender: 0.636 }; // başlangıç sesinin boyu (kulehattiek.py yazar)
function yurut(id, y, ses) {
  let bitti = false, bas = null, don = null, zaman = null, v = ses; const ad = `khb${id}${y}`, seste = () => Math.max(0, Math.min(1, v * ayarOku().ses));
  if (paketli(ad)) ac(ad).then(() => { if (bitti || !adres(ad)) return; try { bas = yeniOynatici(ad); bas.volume = seste(); bas.play(); if (typeof window !== 'undefined' && window.__calinan) window.__calinan.push(ad); } catch (e) {} zaman = setTimeout(() => { don = dongu(`khd${id}${y}`); don.ayarla(1, v); if (typeof window !== 'undefined' && window.__calinan) window.__calinan.push(`khd${id}${y}`); }, BAS[id] * 1000); }, () => {});
  return { ses(s) { v = s; if (bas) try { bas.volume = seste(); } catch (e) {} if (don) don.ayarla(1, v); }, kapat() { bitti = true; clearTimeout(zaman); if (bas) birak(bas); if (don) don.kapat(); } };
}
export function yuruyusSesi() {
  const A = [null, null], kes = (l) => { if (A[l]) { A[l].o.kapat(); A[l] = null; } };
  return {
    durum(s) { for (const l of [0, 1]) { const q = yuruyen(s, l), a = A[l], an = Date.now(); if (q) { if (a && a.i === q.i) { a.an = an; a.o.ses(q.ses); } else { kes(l); A[l] = { i: q.i, an, o: yurut(q.id, 'sg'[l], q.ses) }; } } else if (a && an - a.an > 250) kes(l); } },
    kapat() { kes(0); kes(1); },
  };
}
