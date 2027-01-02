// Kule Hattı: ek paketteki dört birimin kesintisiz yürüyüşü (khb…). Başlangıç ve ardından süren döngü TEK dosyadadır (kulehattiek.py), ek yeri bu yüzden kusursuzdur.
// Birim yürümeye başlayınca baştan çalar; durduğu, vurduğu ya da öldüğü anda susar, vuruş sesi yerini alır. Yeniden yürürse yeniden başlar.
// Öteki yürüyüşler gibi yalnız köprüde sana en yakın düşman duyulur. Hangi köprüde ne duyulacağı kulehattisoz.js `yuruyusDuzeni`.
import { ac, adres, paketli } from './paket';
import { yeniOynatici } from './ses';
import { birak } from './havuz';
import { ayarOku } from '../arayuz/ayarlar';
import { yuruyusDuzeni } from './kulehattisoz';
function yurut(ad, ses) {
  let bitti = false, p = null, v = ses; const seste = () => Math.max(0, Math.min(1, v * ayarOku().ses));
  if (paketli(ad)) ac(ad).then(() => { if (bitti || !adres(ad)) return; try { p = yeniOynatici(ad); p.loop = true; p.volume = seste(); p.play(); if (typeof window !== 'undefined' && window.__calinan) window.__calinan.push(ad); } catch (e) {} }, () => {});
  return { ses(s) { v = s; if (p) try { p.volume = seste(); } catch (e) {} }, kapat() { bitti = true; if (p) { try { p.volume = 0; } catch (e) {} birak(p); } } };
}
export const yuruyusSesi = () => yuruyusDuzeni(yurut);
