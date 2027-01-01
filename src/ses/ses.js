// Efekt sesleri ve titreşim. Bütün sesler uygulamanın içindedir (Stable Audio 3 ile üretildi, araclar/stable-audio).
import { AppState, Platform } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { K } from './liste';
import { ortamAdi, sesBul } from './tema';
import { ayarOku } from '../arayuz/ayarlar';
import { birak, havuzKur } from './havuz';
import { ac, adres, hazirla, paketli } from './paket';

const TITRE = { sira: 'orta', pisti: 'basari', kazandin: 'basari', kaybettin: 'uyari', ceza: 'uyari', hata: 'uyari', secildi: 'hafif', birakildi: 'hafif', saldiri: 'orta', isabet: 'orta', batti: 'uyari' };
const sira = {}; // aynı ses üst üste gelince ikinci oynatıcı
let hazir = false;

// keepAudioSessionActive: kısa ses bitince iPhone ses kanalını kapatıp konuşmayı kısmasın
export const yeniOynatici = (ad) => createAudioPlayer(K[ad] || { uri: adres(ad) }, Platform.OS === 'ios' ? { keepAudioSessionActive: true } : undefined);
const havuz = havuzKur({ yarat: (a) => yeniOynatici(a.split('|')[0]), sinir: Platform.OS === 'android' ? 12 : 60, bekleme: Platform.OS === 'ios' ? 1500 : 0 });
// Sessiz döngünün oynatıcısı burada tutulur: tutulmazsa bellekten silinir, döngü susar ve VoiceOver konuşurken sesler kısılıp kesilir (19.3'te böyle bozuldu)
let sessizP = null;
export const SES_KIPI = { playsInSilentMode: true, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false, allowsRecording: false };
export async function sesHazirla() {
  if (hazir) return;
  hazir = true;
  try { await setAudioModeAsync(SES_KIPI); } catch (e) {}
  if (Platform.OS === 'ios') {
    try { await setIsAudioActiveAsync(true); } catch (e) {}
    // Sürekli çalan sessiz döngü: iPhone'da art arda seslerin ve konuşmanın kısık başlamasını önler
    try { sessizP = yeniOynatici('sessiz'); sessizP.loop = true; sessizP.play(); } catch (e) {}
  }
}
const calinmis = new WeakSet();
function basaSar(p) {
  // Yeni açılan oynatıcı zaten baştadır. Sarma istenirse ses çalmaya başladıktan sonra uygulanır, ses başa dönüp takılır
  if (!calinmis.has(p)) { calinmis.add(p); try { p.play(); } catch (e) {} return; }
  // iPhone'da seekTo eşzamansızdır: sarma bitmeden play() çağrılırsa ses çıkmayabilir
  let oldu = false;
  const oynat = () => { if (oldu) return; oldu = true; try { p.play(); } catch (e) {} };
  try {
    if (Platform.OS !== 'ios') { p.seekTo(0); return oynat(); }
    if (p.playing) p.pause();
    const s = p.seekTo(0, 0, 0); // tam başa: payı verilmezse yakın bir yerden başlayabilir
    if (s && s.then) { s.then(oynat, oynat); setTimeout(oynat, 500); } else oynat();
  } catch (e) { oynat(); }
}
// Sık duyulan seslerin kart_2, kart_3 gibi çeşitleri vardır: üst üste aynısı çalmaz
const cesit = {};
const secCesit = (ad) => { let n = 1; while (K[`${ad}_${n + 1}`] || adres(`${ad}_${n + 1}`)) n++; if (n === 1) return ad; const c = (cesit[ad] = ((cesit[ad] || 0) + 1 + Math.floor(Math.random() * (n - 1))) % n); return c ? `${ad}_${c + 1}` : ad; };
export function cal(ad, oran = 1, oyun, soz) {
  const a = ayarOku();
  if (a.titresim && TITRE[ad] && Platform.OS !== 'web') {
    const t = TITRE[ad];
    try {
      (t === 'basari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success) : t === 'uyari' ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning) : t === 'hafif' ? Haptics.selectionAsync() : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)).catch(() => {});
    } catch (e) {}
  }
  const asil = ad; ad = sesBul(ad, oyun, soz);
  if (!a.ses) return;
  if (paketli(ad) && !adres(ad)) { // paketi daha açılmamış: açılınca çalar, çok gecikirse ya da açılamazsa oyunun genel sesi duyulur
    const genel = () => { const g = sesBul(asil, oyun); calan(paketli(g) && !adres(g) ? asil : g, a.ses * oran); };
    let oldu = false; const bekle = setTimeout(() => { if (!oldu) { oldu = true; genel(); } }, 1200);
    ac(ad).then(() => { if (oldu) return; oldu = true; clearTimeout(bekle); calan(ad, a.ses * oran); }, () => { if (oldu) return; oldu = true; clearTimeout(bekle); genel(); });
    return;
  }
  calan(ad, a.ses * oran);
}
// Adı önceden bulunmuş ses (operasyon raporu)
export function calHazir(ad) { const a = ayarOku(); if (!a.ses) return; if (paketli(ad) && !adres(ad)) return void ac(ad).then(() => calan(ad, a.ses), () => {}); calan(ad, a.ses); }
function calan(ad, ses) {
  if (!K[ad] && !adres(ad)) return;
  if (globalThis.__calinan) globalThis.__calinan.push(ad); // sınama için
  ad = secCesit(ad);
  const i = (sira[ad] = ((sira[ad] || 0) + 1) % 2);
  const p = havuz.al(`${ad}|${i}`);
  if (!p) return;
  try { p.volume = Math.min(1, ses); } catch (e) {}
  basaSar(p);
}

// Ortam sesi: masadayken oyunun mekânı arka planda kısık çalar. Konuşmayı örtmesin diye dosyalar kısıktır; ayarı `ortam`.
let ortamP = null, giden = null, ortamAd = null, ortamSes = 0, ortamZaman = null;
function yurut(p, hedef, bitince) {
  clearInterval(ortamZaman); let v = p.volume || 0; const adim = (hedef - v) / 12; let n = 0;
  ortamZaman = setInterval(() => { try { v += adim; p.volume = Math.max(0, Math.min(1, v)); } catch (e) {} if (++n >= 12) { clearInterval(ortamZaman); if (bitince) bitince(); } }, 60);
}
const sil = birak;
const PAKET_ON = { kaos: 'k', sonviraj: 'v', demirtaht: 'd', olayufku: 'u', bogaz: 'y', hirsiz: 'h', kiyamet: 'q', sizma: 'w', kiyi: 'j', duduk: 'x', kure: 'z', patron: 'pv', halka: 'rh', makinist: 'mk', davetli: 'sn', kulehatti: 'kh' };
export function ortam(oyun) {
  const on = oyun && PAKET_ON[oyun.split(':')[0]]; if (on && ayarOku().ses) hazirla(on);
  const ad = oyun ? ortamAdi(oyun) : null, v = ayarOku().ortam || 0, yeni = ad && (K[ad] || paketli(ad)) && v ? ad : null;
  if (yeni === ortamAd) { if (ortamP && v !== ortamSes) { ortamSes = v; yurut(ortamP, v); } return; }
  if (giden) { sil(giden); giden = null; } // sönmekte olan eski ortam yarıda kalıp çalmayı sürdürmesin
  const eski = ortamP; ortamP = null; ortamAd = yeni; ortamSes = v; clearInterval(ortamZaman);
  if (eski) { if (yeni) sil(eski); else { giden = eski; yurut(eski, 0, () => { sil(eski); giden = null; }); } }
  if (!yeni) return;
  if (!K[yeni] && !adres(yeni)) { ac(yeni).then(() => { if (ortamAd === yeni && !ortamP) { ortamAd = null; ortam(oyun); } }, () => {}); return; } // paketteki ortam: açılınca başlar
  try { const p = yeniOynatici(yeni); p.loop = true; p.volume = 0; p.play(); ortamP = p; yurut(p, v); } catch (e) { ortamP = null; }
}
AppState.addEventListener('change', (s) => { if (!ortamP) return; try { if (s === 'active') ortamP.play(); else if (s === 'background') ortamP.pause(); } catch (e) {} });
