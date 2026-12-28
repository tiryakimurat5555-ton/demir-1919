// Kıyamet Meydanı'nın süren sesleri: saldırı hazırlığı (yükselen uyarı), parry çınlaması, faz davulu, havada rüzgâr. Tek seferlikler ses.js `cal` ile çalar.
// Hazırlık dosyaları (qu + yükseklik + yan) doruğuna tam 2 saniyede varır; hazırlık süresi neyse o hızda çalınır, doruk darbenin indiği ana denk gelir. Bu yüzden darbenin anı sesten duyulur.
import { ac, adres, paketli } from './paket';
import { cal, yeniOynatici } from './ses';
import { birak } from './havuz';
import { dongu } from './surus';
import { telYani } from './arenasoz';
import { ayarOku } from '../arayuz/ayarlar';

const DORUK = 2;
export function arenaSesi() {
  const kalp = dongu('qmkalp'), ruzgar = dongu('qmruzgar'); let tel = null, ping = null, u = null;
  const sus = () => { if (u) { birak(u.p); u = null; } }, calDoruk = (ad, kalan) => {
    sus(); if (!paketli(ad)) return; const no = {}; u = { p: null, no };
    const an = Date.now(); ac(ad).then(() => { if (!u || u.no !== no || !adres(ad)) return; const k = kalan - (Date.now() - an) / 1000; if (k < 0.15) return; try { const p = yeniOynatici(ad); p.loop = false; try { p.shouldCorrectPitch = false; } catch (e) {} p.volume = 0.75 * ayarOku().ses; try { p.setPlaybackRate(Math.max(0.6, Math.min(2, DORUK / k))); } catch (e) {} p.play(); u.p = p; } catch (e) {} }, () => {});
  };
  return {
    // Bir sonraki darbenin telefonda duyulan anı (ms) ve kimliği; parry bu ana göre ölçülür
    darbe: () => tel,
    durum(s) {
      const t = s.tel, simdi = Date.now();
      if (!t) { if (tel && tel.an - simdi > 150) { sus(); clearTimeout(ping); } } else {
        const an = simdi + t.kalan * 1000, yan = telYani(t);
        if (!tel || tel.no !== t.no || tel.yan !== yan) { const yeni = !tel || tel.no !== t.no; tel = { no: t.no, an, yan, kuruldu: yeni ? 0 : tel.kuruldu }; calDoruk(`qu${t.y === 'ates' ? 'alcak' : t.y}${yan}`, t.kalan); }
        else if (an < tel.an || an - tel.an > 250) { if (Math.abs(an - tel.an) > 250) calDoruk(`qu${t.y === 'ates' ? 'alcak' : t.y}${yan}`, t.kalan); tel.an = an; tel.kuruldu = 0; }
        if (!s.rol && tel.kuruldu !== tel.an) { clearTimeout(ping); tel.kuruldu = tel.an; const no = tel.no; ping = setTimeout(() => { if (tel && tel.no === no) cal('qgping', 1); }, Math.max(0, tel.an - s.pen * 1000 - simdi)); }
      }
      kalp.ayarla([0, 0.85, 1.05, 1.3][s.b.faz], s.t < 0 ? 0 : [0, 0.08, 0.13, 0.2][s.b.faz]); ruzgar.ayarla(1, s.h.hava ? (s.rol ? 0.06 : 0.22) : 0);
    },
    kapat() { clearTimeout(ping); sus(); kalp.kapat(); ruzgar.kapat(); },
  };
}
