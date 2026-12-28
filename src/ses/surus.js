// Canlı sürüşün sesi (Hırsız Polis): hıza göre perdesi değişen motor, uzaklığa göre yükselen siren, helikopter, yol. Tek seferlik sesler ses.js `cal` ile çalar.
// Kesintisiz döngü: telefonun döngüsü dosya başa dönerken kısa bir boşluk bırakır. Dosyanın başı ve sonu yumuşar, aynı dosya yarım boy arayla iki oynatıcıda çalar;
// birinin sustuğu yerde öbürü tam sestedir (araclar/stable-audio/hirsizses.py dosyaları böyle hazırlar). Siren tek oynatıcıdır, üst üste binince iki siren gibi duyulur.
import { ac, adres, paketli } from './paket';
import { yeniOynatici } from './ses';
import { birak } from './havuz';
import { ayarOku } from '../arayuz/ayarlar';

const BOY = 6; // saniye
export function dongu(ad, tek) {
  const l = []; let bitti = false, hiz = 1, ses = 0, zaman = null;
  const ekle = () => { if (bitti) return; try { const p = yeniOynatici(ad); p.loop = true; try { p.shouldCorrectPitch = false; } catch (e) {} p.volume = ses; try { p.setPlaybackRate(hiz); } catch (e) {} p.play(); l.push(p); } catch (e) {} };
  if (paketli(ad)) ac(ad).then(() => { if (bitti || !adres(ad)) return; ekle(); if (!tek) zaman = setTimeout(ekle, (BOY / 2 / hiz) * 1000); }, () => {});
  return {
    ayarla(h, s) { const v = Math.max(0, Math.min(1, s * ayarOku().ses)); if (Math.abs(h - hiz) > 0.004) { hiz = h; l.forEach((p) => { try { p.setPlaybackRate(h); } catch (e) {} }); } if (Math.abs(v - ses) > 0.008 || (!v && ses)) { ses = v; l.forEach((p) => { try { p.volume = v; } catch (e) {} }); } },
    kapat() { bitti = true; clearTimeout(zaman); l.forEach(birak); l.length = 0; },
  };
}
// Vites hissi: her viteste devir yükselir, vites büyüyünce düşer. Elektriklide vites yoktur
const VITES = [0, 62, 108, 158, 214, 340];
export function perde(hiz, motor) {
  if (motor === 'elektrik') return 0.62 + (0.85 * hiz) / 300;
  let i = 0; while (i < 4 && hiz >= VITES[i + 1]) i++;
  return 0.72 + 0.44 * ((hiz - VITES[i]) / (VITES[i + 1] - VITES[i])) + 0.04 * i;
}
export function surusSesi(motor) {
  const D = { motor: dongu(`hpm${motor}`), yol: dongu('hpmyol'), siren: null, heli: null }; let h = { motor: [0.75, 0], yol: [1, 0], siren: 0, heli: 0 }, su = 0.75, bos = { siren: 0, heli: 0 };
  const t = setInterval(() => {
    su += (h.motor[0] - su) * 0.4; D.motor.ayarla(su, h.motor[1]); D.yol.ayarla(h.yol[0], h.yol[1]);
    for (const a of ['siren', 'heli']) { if (h[a] > 0.01) { bos[a] = 0; if (!D[a]) D[a] = dongu(`hpm${a}`, a === 'siren'); D[a].ayarla(1, h[a]); } else if (D[a]) { D[a].ayarla(1, 0); if (++bos[a] > 30) { D[a].kapat(); D[a] = null; } } } // uzun süre susan döngü ses kanalını bırakır
  }, 100);
  return {
    // s: sunucudan gelen durum
    durum(s) {
      const g = s.hava ? 0.12 : 0, n = s.nitroT > 0 ? 0.1 : 0;
      h = { motor: [perde(s.hiz, motor) + g + n, s.t < 0 ? 0.2 : s.yok ? 0 : 0.2 + 0.1 * (s.gaz / 2) + n], yol: [0.8 + s.hiz / 700, 0.03 + 0.13 * Math.min(1, s.hiz / 300)],
        siren: s.t < 0 ? 0 : s.rol ? (s.yok ? 0 : 0.07) : s.yanyol || s.oteki.serit < 0 ? 0.02 : Math.max(0, 0.34 * (1 - s.f / 260)), heli: s.heli ? 0.2 : 0 };
    },
    kapat() { clearInterval(t); Object.values(D).forEach((d) => d && d.kapat()); },
  };
}
