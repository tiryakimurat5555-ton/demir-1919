// Yıldız Akıncısı — Android TV için ileri akan 3B uzay atış oyunu.
// Space Impact ruhunda: gemi ilerler, düşmanlar karşıdan gelir, güç kutuları, bölüm sonu canavarları.
// Bu dosya bun ile tek bir klasik betiğe paketlenir (araclar/derle.sh) → assets/web/oyun.js
import * as THREE from './three.module.min.js';
import { EffectComposer } from './ekler/EffectComposer.js';
import { RenderPass } from './ekler/RenderPass.js';
import { UnrealBloomPass } from './ekler/UnrealBloomPass.js';
import { OutputPass } from './ekler/OutputPass.js';

// =====================================================================
// Kayıt ve ayarlar
// =====================================================================
const KAYIT = 'yildizAkincisi.v1';
const BOLUM_SAYISI = 30;
const SONSUZ_ESIK = 10; // sonsuz mod 10. bölümden sonra açılır (eski kayıtlarda açık kalsın)
function yeniProfil() {
  return {
    acik: 1, rekor: 0, altin: 0, yildiz: {},
    gelisim: { lazer: 0, atis: 0, zirh: 0, bomba: 0, kalkan: 0, miknatis: 0, fuze: 0 },
    gemiler: ['akinci'], gemi: 'akinci'
  };
}
let kayit = {
  kucuk: yeniProfil(),
  buyuk: yeniProfil(),
  sonsuzRekor: 0,
  efekt: true, muzik: true, anlatim: true
};
try {
  const k = JSON.parse(localStorage.getItem(KAYIT) || 'null');
  if (k && k.kucuk && k.buyuk) {
    for (const p of ['kucuk', 'buyuk']) {
      const v = yeniProfil();
      k[p] = Object.assign(v, k[p]);
      k[p].gelisim = Object.assign(yeniProfil().gelisim, k[p].gelisim || {});
    }
    kayit = Object.assign(kayit, k);
  }
} catch (e) {}

// =====================================================================
// Hangar: gemiler ve geliştirmeler (altınla satın alınır, her çocuğun kendi hangarı)
// =====================================================================
const GEMILER = {
  akinci: { ad: 'Akıncı', fiyat: 0, can: 0, hiz: 1, atesHiz: 1, silah: 'tek', kalkan: 0, renk: 0x4f6dff, uc: 0xff4466,
    aciklama: 'Dengeli başlangıç gemisi.' },
  simsek: { ad: 'Şimşek', fiyat: 1500, can: -1, hiz: 1.3, atesHiz: 1.25, silah: 'tek', kalkan: 0, renk: 0xffc21a, uc: 0xffffff,
    aciklama: 'Çok hızlı uçar ve hızlı ateş eder, ama bir canı eksiktir.' },
  kale: { ad: 'Kale', fiyat: 2500, can: 2, hiz: 0.85, atesHiz: 0.9, silah: 'cift', kalkan: 8, renk: 0x34c776, uc: 0x9cffc8,
    aciklama: 'Ağır zırhlı. İki can fazladır, çift atış ve kalkanla başlar, ama yavaştır.' },
  yildiz: { ad: 'Yıldız', fiyat: 4000, can: 1, hiz: 1.15, atesHiz: 1.15, silah: 'yayilim', kalkan: 4, renk: 0xff5fc8, uc: 0xffe066,
    aciklama: 'Efsane gemi. Yayılan atışla başlar, hızlıdır, bir can fazladır.' }
};
const GEMI_SIRASI = ['akinci', 'simsek', 'kale', 'yildiz'];
const GELISIMLER = [
  { id: 'lazer', ad: 'Lazer gücü', fiyat: [200, 400, 700, 1100, 1600], aciklama: 'Her seviye lazerleri yüzde 20 güçlendirir.' },
  { id: 'atis', ad: 'Atış hızı', fiyat: [200, 400, 700, 1100, 1600], aciklama: 'Her seviye daha sık ateş eder.' },
  { id: 'zirh', ad: 'Zırh', fiyat: [500, 1000, 1800], aciklama: 'Her seviye bir ek canla başlarsın.' },
  { id: 'bomba', ad: 'Bomba deposu', fiyat: [300, 600, 1000], aciklama: 'Her seviye bir bomba fazla taşırsın.' },
  { id: 'kalkan', ad: 'Kalkan üreteci', fiyat: [400, 800, 1400], aciklama: 'Kalkanlar 4 saniye daha uzun sürer. Son seviyede her bölüme kalkanla başlarsın.' },
  { id: 'miknatis', ad: 'Mıknatıs', fiyat: [250, 500, 900], aciklama: 'Altınları ve kutuları daha uzaktan çeker.' },
  { id: 'fuze', ad: 'Füze rampası', fiyat: [600, 1200, 2000], aciklama: 'Füzeler uzun sürer ve sık atılır. Son seviyede gemin her zaman füze atar.' }
];
function gelisimSeviye(profil, id) { return kayit[profil].gelisim[id] || 0; }
function kaydet() { try { localStorage.setItem(KAYIT, JSON.stringify(kayit)); } catch (e) {} }

window.onerror = (m) => {
  try { document.body.setAttribute('data-hata', (document.body.getAttribute('data-hata') || '') + m + ' | '); } catch (e) {}
};

const $ = (id) => document.getElementById(id);
const rastgele = (a, b) => a + Math.random() * (b - a);
const tamSayi = (a, b) => Math.floor(rastgele(a, b + 1));
const sinirla = (v, a, b) => Math.max(a, Math.min(b, v));
function agirlikliSec(tablo) {
  let top = 0; for (const k in tablo) top += tablo[k];
  let r = Math.random() * top;
  for (const k in tablo) { r -= tablo[k]; if (r <= 0) return k; }
  return Object.keys(tablo)[0];
}

// =====================================================================
// Sesli anlatım (uygulamada Android konuşma motoru)
// =====================================================================
let sonSoz = 0;
function soyle(t, kesme = true, oncelikli = false) {
  if (!kayit.anlatim || !t) return;
  const simdi = performance.now();
  if (!oncelikli && !kesme && simdi - sonSoz < 900) return;
  sonSoz = simdi;
  try {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({ soyle: t, kes: kesme }));
    else if (window.speechSynthesis) {
      if (kesme) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t); u.lang = 'tr-TR'; speechSynthesis.speak(u);
    }
  } catch (e) {}
}
// Kumandanın 0 tuşu: oyunun kendi sesli anlatımını aç/kapat (menüde de, oyun içinde de çalışır; ayar kaydedilir)
function anlatimDegistir() {
  if (kayit.anlatim) {
    soyle('Sesli anlatım kapalı. Açmak için sıfıra bas.', true, true);
    kayit.anlatim = false;
    cal('menu_sec', { vol: 0.8 });
  } else {
    kayit.anlatim = true;
    cal('menu_tamam', { vol: 0.8 });
    soyle('Sesli anlatım açık.', true, true);
  }
  kaydet();
  if (menuAcik()) menuCiz();
}
function uygulamaya(v) { try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify(v)); } catch (e) {} }

// =====================================================================
// Ses motoru: önce ses/<ad>.mp3 dosyası, yoksa kodla üretilen yedek ses
// =====================================================================
const SES_DOSYALARI = [
  'lazer', 'lazer_guclu', 'fuze', 'patlama_kucuk', 'patlama_buyuk', 'patlama_boss', 'isabet', 'vuruldu',
  'kalkan', 'kalkan_vurus', 'guc', 'can', 'bomba', 'dusman_ates', 'siren', 'boss_kukreme', 'gelis',
  'kaya_kirilma', 'menu_sec', 'menu_tamam', 'bolum_bitti', 'oyun_bitti', 'motor', 'lazer_uyari', 'lazer_isin',
  'altin', 'satin_al', 'yetersiz', 'duvar_uyari', 'duvar_gecti', 'isinlanma', 'simsek', 'bolunme', 'keskin_sarj',
  'sinek', 'yildiz', 'halka_yenilenme'
];
const MUZIKLER = ['muzik_menu', 'muzik_hangar', 'muzik_1', 'muzik_2', 'muzik_3', 'muzik_4', 'muzik_5', 'muzik_6', 'muzik_7',
  'muzik_8', 'muzik_9', 'muzik_10', 'muzik_boss', 'muzik_son_boss'];

const Ses = { ac: null, ana: null, efekt: null, muzik: null, tampon: {}, aktif: 0, muzikAd: null, muzikKaynak: null, muzikKazanc: null, motor: null };

function sesBaslat() {
  if (Ses.ac) { if (Ses.ac.state === 'suspended') Ses.ac.resume().catch(() => {}); return; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    Ses.ac = new AC();
    Ses.ana = Ses.ac.createGain(); Ses.ana.gain.value = 0.9;
    const sik = Ses.ac.createDynamicsCompressor();
    sik.threshold.value = -14; sik.ratio.value = 4;
    Ses.ana.connect(sik); sik.connect(Ses.ac.destination);
    Ses.efekt = Ses.ac.createGain(); Ses.efekt.gain.value = kayit.efekt ? 1 : 0; Ses.efekt.connect(Ses.ana);
    Ses.muzik = Ses.ac.createGain(); Ses.muzik.gain.value = kayit.muzik ? 0.55 : 0; Ses.muzik.connect(Ses.ana);
    for (const ad of SES_DOSYALARI.concat(MUZIKLER)) dosyaYukle(ad);
  } catch (e) { Ses.ac = null; }
}
function dosyaYukle(ad) {
  try {
    const x = new XMLHttpRequest();
    x.open('GET', 'ses/' + ad + '.mp3');
    x.responseType = 'arraybuffer';
    x.onload = () => {
      if ((x.status === 200 || x.status === 0) && x.response && x.response.byteLength > 100) {
        Ses.ac.decodeAudioData(x.response, (b) => {
          Ses.tampon[ad] = b;
          if (ad === Ses.bekleyenMuzik) muzikCal(ad, true);
          if (ad === 'motor' && Ses.motorIstek) motorBaslat();
        }, () => {});
      }
    };
    x.onerror = () => {};
    x.send();
  } catch (e) {}
}
function sesAyarla() {
  if (!Ses.ac) return;
  Ses.efekt.gain.value = kayit.efekt ? 1 : 0;
  Ses.muzik.gain.value = kayit.muzik ? 0.55 : 0;
}
// Konumlu çıkış: oyuncuya göre (x, y, z) — dinleyici oyuncunun gemisinde
function konumluCikis(konum) {
  const p = Ses.ac.createPanner();
  p.panningModel = 'HRTF'; p.distanceModel = 'inverse';
  p.refDistance = 6; p.rolloffFactor = 0.9; p.maxDistance = 200;
  const x = (konum.x - (oyun ? oyun.gemi.x : 0)), y = (konum.y - (oyun ? oyun.gemi.y : 0)), z = konum.z;
  if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; }
  else p.setPosition(x, y, z);
  p.connect(Ses.efekt);
  return p;
}
function cal(ad, secenek = {}) {
  if (!Ses.ac || !kayit.efekt) return;
  if (Ses.aktif > 28) return;
  const vol = secenek.vol === undefined ? 1 : secenek.vol;
  const hedef = secenek.konum ? konumluCikis(secenek.konum) : Ses.efekt;
  const b = Ses.tampon[ad];
  if (b) {
    const s = Ses.ac.createBufferSource(); s.buffer = b;
    s.playbackRate.value = secenek.oran || 1;
    const g = Ses.ac.createGain(); g.gain.value = vol;
    s.connect(g); g.connect(hedef);
    Ses.aktif++; s.onended = () => { Ses.aktif--; };
    s.start();
  } else if (SENTEZ[ad]) {
    SENTEZ[ad](hedef, vol);
  }
}
// --- Kodla üretilen yedek sesler (dosya yüklenemezse ya da daha üretilmediyse) ---
let gurultuTampon = null;
function ton(hedef, f, sure, tip, vol, gecikme = 0, f2 = 0) {
  const ac = Ses.ac, t = ac.currentTime + gecikme;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = tip; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(g); g.connect(hedef); o.start(t); o.stop(t + sure + 0.05);
}
function gurultu(hedef, sure, vol, frek, tip = 'lowpass', gecikme = 0, frek2 = 0) {
  const ac = Ses.ac;
  if (!gurultuTampon) {
    gurultuTampon = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const v = gurultuTampon.getChannelData(0);
    for (let i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
  }
  const t = ac.currentTime + gecikme;
  const s = ac.createBufferSource(); s.buffer = gurultuTampon;
  const f = ac.createBiquadFilter(); f.type = tip; f.frequency.setValueAtTime(frek, t);
  if (frek2) f.frequency.exponentialRampToValueAtTime(frek2, t + sure);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  s.connect(f); f.connect(g); g.connect(hedef);
  s.start(t, Math.random()); s.stop(t + sure + 0.05);
}
const SENTEZ = {
  lazer: (h, v) => ton(h, 1400, 0.09, 'square', 0.05 * v, 0, 500),
  lazer_guclu: (h, v) => { ton(h, 900, 0.14, 'sawtooth', 0.07 * v, 0, 300); },
  fuze: (h, v) => gurultu(h, 0.5, 0.15 * v, 400, 'bandpass', 0, 2400),
  patlama_kucuk: (h, v) => { gurultu(h, 0.45, 0.4 * v, 1800, 'lowpass', 0, 200); ton(h, 120, 0.3, 'sine', 0.3 * v, 0, 40); },
  patlama_buyuk: (h, v) => { gurultu(h, 1.0, 0.55 * v, 1200, 'lowpass', 0, 90); ton(h, 80, 0.8, 'sine', 0.5 * v, 0, 30); },
  patlama_boss: (h, v) => { gurultu(h, 2.2, 0.6 * v, 1500, 'lowpass', 0, 60); ton(h, 60, 2, 'sine', 0.6 * v, 0, 25); },
  isabet: (h, v) => ton(h, 700, 0.06, 'triangle', 0.12 * v, 0, 350),
  vuruldu: (h, v) => { gurultu(h, 0.6, 0.5 * v, 900); ton(h, 300, 0.5, 'sawtooth', 0.2 * v, 0, 60); },
  kalkan: (h, v) => { ton(h, 300, 0.5, 'sine', 0.2 * v, 0, 900); ton(h, 600, 0.6, 'sine', 0.1 * v, 0.1, 1500); },
  kalkan_vurus: (h, v) => ton(h, 500, 0.2, 'sine', 0.25 * v, 0, 250),
  guc: (h, v) => [660, 880, 1320].forEach((f, i) => ton(h, f, 0.18, 'triangle', 0.15 * v, i * 0.07)),
  can: (h, v) => [523, 659, 784, 1047].forEach((f, i) => ton(h, f, 0.25, 'sine', 0.18 * v, i * 0.08)),
  bomba: (h, v) => { gurultu(h, 1.6, 0.7 * v, 3000, 'lowpass', 0, 80); ton(h, 50, 1.5, 'sine', 0.6 * v, 0, 20); },
  dusman_ates: (h, v) => ton(h, 500, 0.15, 'sawtooth', 0.06 * v, 0, 180),
  siren: (h, v) => { for (let i = 0; i < 3; i++) { ton(h, 440, 0.4, 'square', 0.1 * v, i * 0.8, 880); ton(h, 880, 0.4, 'square', 0.1 * v, i * 0.8 + 0.4, 440); } },
  boss_kukreme: (h, v) => { ton(h, 90, 1.4, 'sawtooth', 0.35 * v, 0, 45); gurultu(h, 1.2, 0.3 * v, 500); },
  gelis: (h, v) => gurultu(h, 0.35, 0.12 * v, 300, 'bandpass', 0, 3000),
  kaya_kirilma: (h, v) => { gurultu(h, 0.35, 0.35 * v, 900); ton(h, 160, 0.2, 'triangle', 0.15 * v, 0, 70); },
  menu_sec: (h, v) => ton(h, 880, 0.06, 'triangle', 0.15 * v),
  menu_tamam: (h, v) => { ton(h, 660, 0.08, 'triangle', 0.18 * v); ton(h, 990, 0.14, 'triangle', 0.18 * v, 0.07); },
  bolum_bitti: (h, v) => [523, 659, 784, 1047, 1319].forEach((f, i) => ton(h, f, 0.35, 'triangle', 0.2 * v, i * 0.13)),
  oyun_bitti: (h, v) => [392, 330, 262, 196].forEach((f, i) => ton(h, f, 0.45, 'triangle', 0.2 * v, i * 0.25)),
  lazer_uyari: (h, v) => ton(h, 1200, 0.9, 'sine', 0.12 * v, 0, 2400),
  lazer_isin: (h, v) => { ton(h, 110, 1.0, 'sawtooth', 0.25 * v); gurultu(h, 1.0, 0.2 * v, 2000, 'bandpass'); },
  altin: (h, v) => { ton(h, 1568, 0.08, 'square', 0.06 * v); ton(h, 2093, 0.18, 'square', 0.06 * v, 0.06); },
  satin_al: (h, v) => [784, 988, 1175, 1568].forEach((f, i) => ton(h, f, 0.2, 'triangle', 0.18 * v, i * 0.06)),
  yetersiz: (h, v) => { ton(h, 180, 0.15, 'square', 0.12 * v); ton(h, 150, 0.2, 'square', 0.12 * v, 0.18); },
  duvar_uyari: (h, v) => { gurultu(h, 1.0, 0.3 * v, 200); [0, 0.25].forEach((g) => ton(h, 660, 0.12, 'square', 0.1 * v, g)); },
  duvar_gecti: (h, v) => gurultu(h, 0.5, 0.3 * v, 600, 'bandpass', 0, 3000),
  isinlanma: (h, v) => ton(h, 300, 0.25, 'sine', 0.15 * v, 0, 1800),
  simsek: (h, v) => { gurultu(h, 0.15, 0.6 * v, 6000, 'highpass'); gurultu(h, 1.2, 0.5 * v, 400, 'lowpass', 0.05, 60); },
  bolunme: (h, v) => { ton(h, 400, 0.12, 'sine', 0.2 * v, 0, 120); ton(h, 600, 0.1, 'sine', 0.15 * v, 0.08, 200); },
  keskin_sarj: (h, v) => ton(h, 400, 1.2, 'sawtooth', 0.06 * v, 0, 2400),
  sinek: (h, v) => ton(h, 900, 0.4, 'sawtooth', 0.04 * v, 0, 1100),
  yildiz: (h, v) => [1319, 1760, 2637].forEach((f, i) => ton(h, f, 0.3, 'sine', 0.15 * v, i * 0.09)),
  halka_yenilenme: (h, v) => { ton(h, 100, 1.8, 'sawtooth', 0.15 * v, 0, 600); gurultu(h, 1.8, 0.15 * v, 300, 'bandpass', 0, 2000); }
};
function muzikCal(ad, hemen) {
  if (!Ses.ac) return;
  if (Ses.muzikAd === ad && Ses.muzikKaynak) return;
  Ses.bekleyenMuzik = ad;
  const eski = Ses.muzikKaynak, eskiG = Ses.muzikKazanc, t = Ses.ac.currentTime;
  if (eski) {
    eskiG.gain.setValueAtTime(eskiG.gain.value, t);
    eskiG.gain.linearRampToValueAtTime(0, t + 1.2);
    setTimeout(() => { try { eski.stop(); } catch (e) {} }, 1400);
    Ses.muzikKaynak = null;
  }
  Ses.muzikAd = ad;
  const b = Ses.tampon[ad];
  if (!b) return; // dosya gelince dosyaYukle tekrar çağırır
  const s = Ses.ac.createBufferSource(); s.buffer = b; s.loop = true;
  const g = Ses.ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (hemen ? 0.3 : 1.5));
  s.connect(g); g.connect(Ses.muzik); s.start();
  Ses.muzikKaynak = s; Ses.muzikKazanc = g;
}
function muzikDurdur() {
  if (!Ses.ac || !Ses.muzikKaynak) { Ses.muzikAd = null; return; }
  const s = Ses.muzikKaynak, g = Ses.muzikKazanc, t = Ses.ac.currentTime;
  g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.8);
  setTimeout(() => { try { s.stop(); } catch (e) {} }, 900);
  Ses.muzikKaynak = null; Ses.muzikAd = null;
}
function motorBaslat() {
  Ses.motorIstek = true;
  if (!Ses.ac || Ses.motor) return;
  const g = Ses.ac.createGain(); g.gain.value = 0.18; g.connect(Ses.efekt);
  let kaynak;
  if (Ses.tampon.motor) {
    kaynak = Ses.ac.createBufferSource(); kaynak.buffer = Ses.tampon.motor; kaynak.loop = true;
    kaynak.connect(g); kaynak.start();
  } else {
    // yedek: derin uğultu
    const o1 = Ses.ac.createOscillator(), o2 = Ses.ac.createOscillator(), f = Ses.ac.createBiquadFilter();
    o1.type = 'sawtooth'; o1.frequency.value = 55; o2.type = 'sawtooth'; o2.frequency.value = 55.8;
    f.type = 'lowpass'; f.frequency.value = 260;
    o1.connect(f); o2.connect(f); f.connect(g); o1.start(); o2.start();
    kaynak = { stop: () => { o1.stop(); o2.stop(); }, playbackRate: null };
  }
  Ses.motor = { kaynak, g };
}
function motorDurdur() {
  Ses.motorIstek = false;
  if (!Ses.motor) return;
  try { Ses.motor.kaynak.stop(); } catch (e) {}
  Ses.motor = null;
}

// =====================================================================
// Sahne
// =====================================================================
const tuval = $('sahne');
const cizer = new THREE.WebGLRenderer({ canvas: tuval, antialias: false, powerPreference: 'high-performance' });
cizer.outputColorSpace = THREE.SRGBColorSpace;
cizer.toneMapping = THREE.NoToneMapping; // 3.0 gibi: nesneler kendi renginde, net
cizer.toneMappingExposure = 1.0;
const sahne = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 1200);
let kalite = 1;
// Parlama (bloom): ışıklı şeylerin etrafında hale. Yarım çözünürlükte hesaplanır; televizyon yavaşlarsa kendiliğinden kapanır.
let parlamaAcik = false, birlestirici = null, parlamaGecisi = null; // çocuklar 'çok ışık var, göremiyoruz' dedi: varsayılan kapalı
try {
  birlestirici = new EffectComposer(cizer);
  birlestirici.addPass(new RenderPass(sahne, kamera));
  parlamaGecisi = new UnrealBloomPass(new THREE.Vector2(480, 270), 0.35, 0.3, 0.85);
  birlestirici.addPass(parlamaGecisi);
  birlestirici.addPass(new OutputPass());
} catch (e) { parlamaAcik = false; birlestirici = null; }
function boyutla() {
  const w = window.innerWidth || 960, h = window.innerHeight || 540;
  const oran = Math.min(window.devicePixelRatio || 1, 1) * kalite;
  cizer.setPixelRatio(oran);
  cizer.setSize(w, h, false);
  if (birlestirici) {
    birlestirici.setPixelRatio(oran);
    birlestirici.setSize(w, h);
    parlamaGecisi.setSize(Math.max(160, Math.round(w * oran * 0.5)), Math.max(90, Math.round(h * oran * 0.5)));
  }
  kamera.aspect = w / h; kamera.updateProjectionMatrix();
}
function ciz(dt) {
  if (parlamaAcik && birlestirici) {
    try { birlestirici.render(dt); return; } catch (e) { parlamaAcik = false; }
  }
  cizer.render(sahne, kamera);
}
window.addEventListener('resize', boyutla);
boyutla();

const ortamIsik = new THREE.HemisphereLight(0x8899ff, 0x221133, 1.1);
sahne.add(ortamIsik);
const gunes = new THREE.DirectionalLight(0xffffff, 2.2);
gunes.position.set(4, 6, 5);
sahne.add(gunes);
sahne.fog = new THREE.Fog(0x000008, 90, 230);

// --- Dokular (kodla çizilir) ---
function tuvalDoku(w, h, ciz) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  ciz(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const parlamaDoku = tuvalDoku(64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.8)');
  r.addColorStop(0.6, 'rgba(255,255,255,0.15)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
function gezegenDokusu(renkler, seritli) {
  return tuvalDoku(256, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    renkler.forEach((r, i) => gr.addColorStop(i / (renkler.length - 1), r));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < (seritli ? 40 : 160); i++) {
      g.fillStyle = 'rgba(' + (Math.random() > 0.5 ? '255,255,255' : '0,0,0') + ',' + rastgele(0.03, 0.12) + ')';
      if (seritli) g.fillRect(0, rastgele(0, h), w, rastgele(2, 9));
      else { g.beginPath(); g.arc(rastgele(0, w), rastgele(0, h), rastgele(2, 14), 0, Math.PI * 2); g.fill(); }
    }
  });
}
function bulutDokusu(renk) {
  return tuvalDoku(128, 128, (g) => {
    for (let i = 0; i < 26; i++) {
      const x = rastgele(44, 84), y = rastgele(44, 84), r = rastgele(10, 30);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, renk.replace('A', '0.22')); gr.addColorStop(1, renk.replace('A', '0'));
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    }
    const maske = g.createRadialGradient(64, 64, 20, 64, 64, 64);
    maske.addColorStop(0, 'rgba(0,0,0,1)'); maske.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = maske; g.fillRect(0, 0, 128, 128);
    g.globalCompositeOperation = 'source-over';
  });
}

const atmosferDoku = tuvalDoku(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 22, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.66, 'rgba(255,255,255,0.0)');
  r.addColorStop(0.72, 'rgba(255,255,255,0.7)'); r.addColorStop(0.84, 'rgba(255,255,255,0.2)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
function halkaDokusu(renkler) {
  // RingGeometry düzlemsel UV kullanır: ortadan dışa doğru renkli bantlar çiz
  return tuvalDoku(512, 512, (g) => {
    const ic = 512 * 0.5 * (1.3 / 2.15), dis = 256;
    for (let r = ic; r < dis; r += 2) {
      const u = (r - ic) / (dis - ic);
      const kenar = Math.min(1, u * 6) * Math.min(1, (1 - u) * 5);
      const a = (0.25 + 0.5 * Math.abs(Math.sin(u * 23) * Math.sin(u * 7.3))) * kenar * (Math.sin(u * 40) > 0.85 ? 0.3 : 1);
      g.strokeStyle = renkler[Math.floor(u * 2.99) % renkler.length];
      g.globalAlpha = a; g.lineWidth = 2.2;
      g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke();
    }
    g.globalAlpha = 1;
  });
}
function renkRgba(c, a) { const k = new THREE.Color(c); return 'rgba(' + Math.round(k.r * 255) + ',' + Math.round(k.g * 255) + ',' + Math.round(k.b * 255) + ',' + a + ')'; }
function gokyuzuDokusu(b) {
  // Eşdikdörtgen doku: kameranın baktığı yön (-z) dokuda u=0,75'e düşer, bulutsular oraya yoğunlaşır
  return tuvalDoku(2048, 1024, (g, w, h) => {
    const taban = new THREE.Color(b.sis);
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, renkRgba(taban.clone().multiplyScalar(0.6), 1));
    gr.addColorStop(0.5, renkRgba(taban.clone().multiplyScalar(1.1), 1));
    gr.addColorStop(1, renkRgba(taban.clone().multiplyScalar(0.6), 1));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const merkezX = w * 0.75, merkezY = h * 0.5;
    const renkler = b.bulut.map((r) => r.replace('A', '1'));
    // çapraz bir galaksi kolu boyunca yumuşak bulut kümeleri
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 260; i++) {
      const t = rastgele(-1, 1);
      const x = merkezX + t * w * 0.32 + rastgele(-90, 90);
      const y = merkezY + t * h * 0.22 + rastgele(-110, 110) * (1 - Math.abs(t) * 0.5);
      const r = rastgele(30, 150) * (1 - Math.abs(t) * 0.45);
      const k = renkler[i % renkler.length].replace(',1)', ',' + rastgele(0.01, 0.035).toFixed(3) + ')');
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, k); rg.addColorStop(1, k.replace(/,[0-9.]+\)$/, ',0)'));
      g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    g.globalCompositeOperation = 'source-over';
    // koyu toz şeritleri
    for (let i = 0; i < 40; i++) {
      const t = rastgele(-0.8, 0.8);
      const x = merkezX + t * w * 0.3 + rastgele(-40, 40), y = merkezY + t * h * 0.21 + rastgele(-30, 30), r = rastgele(20, 70);
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, 'rgba(0,0,0,0.28)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // uzak yıldızlar: çok sayıda sönük, birkaç parlak ve renkli
    for (let i = 0; i < 4200; i++) {
      const x = rastgele(0, w), y = h * (0.5 + 0.5 * Math.sin(rastgele(-1.4, 1.4)));
      const p = Math.random();
      const a = p < 0.85 ? rastgele(0.08, 0.3) : rastgele(0.3, 0.6);
      const sicak = Math.random();
      g.fillStyle = sicak < 0.15 ? 'rgba(255,210,170,' + a + ')' : sicak < 0.35 ? 'rgba(170,200,255,' + a + ')' : 'rgba(255,255,255,' + a + ')';
      const boy = p < 0.92 ? 1 : p < 0.985 ? 1.6 : 2.4;
      g.fillRect(x, y, boy, boy);
    }
    for (let i = 0; i < 6; i++) { // parlak yıldızlarda çapraz ışık
      const x = merkezX + rastgele(-w * 0.35, w * 0.35), y = rastgele(h * 0.15, h * 0.85), l = rastgele(6, 16);
      const rg = g.createRadialGradient(x, y, 0, x, y, l);
      rg.addColorStop(0, 'rgba(255,255,255,0.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(x - l, y - l, l * 2, l * 2);
      g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(x - l * 1.6, y - 0.5, l * 3.2, 1); g.fillRect(x - 0.5, y - l * 1.6, 1, l * 3.2);
    }
  });
}

// --- Yıldız alanı (hızla akan) ---
const YILDIZ_SAYI = 700;
const yildizGeo = new THREE.BufferGeometry();
const yildizKonum = new Float32Array(YILDIZ_SAYI * 3);
for (let i = 0; i < YILDIZ_SAYI; i++) {
  yildizKonum[i * 3] = rastgele(-70, 70);
  yildizKonum[i * 3 + 1] = rastgele(-45, 45);
  yildizKonum[i * 3 + 2] = rastgele(-220, 10);
}
yildizGeo.setAttribute('position', new THREE.BufferAttribute(yildizKonum, 3));
const yildizlar = new THREE.Points(yildizGeo, new THREE.PointsMaterial({
  size: 0.55, map: parlamaDoku, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xcfe6ff, fog: false
}));
sahne.add(yildizlar);
// Hız çizgileri: hızlandıkça uzayan ışık çizgileri (geminin tam önünü boş bırakır)
const CIZGI_SAYI = 0; // 3.1.1: kaldırıldı (çocuklar kalabalık buldu); istenirse sayı artırılır
const cizgiKonum = new Float32Array(CIZGI_SAYI * 6), cizgiRenk = new Float32Array(CIZGI_SAYI * 6);
const cizgiGeo = new THREE.BufferGeometry();
cizgiGeo.setAttribute('position', new THREE.BufferAttribute(cizgiKonum, 3));
cizgiGeo.setAttribute('color', new THREE.BufferAttribute(cizgiRenk, 3));
function cizgiYerlestir(i, z) {
  let x, y;
  do { x = rastgele(-60, 60); y = rastgele(-36, 36); } while (Math.abs(x) < 16 && Math.abs(y) < 10);
  cizgiKonum[i * 6] = cizgiKonum[i * 6 + 3] = x;
  cizgiKonum[i * 6 + 1] = cizgiKonum[i * 6 + 4] = y;
  cizgiKonum[i * 6 + 2] = z;
  const c = Math.random() < 0.25 ? [0.55, 0.75, 1] : [0.85, 0.9, 1];
  const a = rastgele(0.1, 0.3);
  cizgiRenk[i * 6] = c[0] * a; cizgiRenk[i * 6 + 1] = c[1] * a; cizgiRenk[i * 6 + 2] = c[2] * a; // baş parlak
  cizgiRenk[i * 6 + 3] = cizgiRenk[i * 6 + 4] = cizgiRenk[i * 6 + 5] = 0; // kuyruk sönük
}
for (let i = 0; i < CIZGI_SAYI; i++) cizgiYerlestir(i, rastgele(-200, 0));
const hizCizgileri = new THREE.LineSegments(cizgiGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
hizCizgileri.frustumCulled = false;
sahne.add(hizCizgileri);

// --- Uzak arka plan: gezegen ve bulutsular (her bölümde değişir) ---
const arkaPlan = new THREE.Group();
sahne.add(arkaPlan);
function arkaPlanKur(b) {
  while (arkaPlan.children.length) {
    const c = arkaPlan.children.pop();
    if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
    if (c.geometry) c.geometry.dispose();
  }
  // Bölüme özel boyanmış bulutsu gökyüzü (tek bir küre, kameranın etrafında)
  const gok = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24),
    new THREE.MeshBasicMaterial({ map: gokyuzuDokusu(b), side: THREE.BackSide, fog: false, depthWrite: false }));
  gok.renderOrder = -10;
  arkaPlan.add(gok);
  const gez = new THREE.Mesh(
    new THREE.SphereGeometry(b.gezegen.boy, 48, 28),
    new THREE.MeshLambertMaterial({ map: gezegenDokusu(b.gezegen.renk, b.gezegen.serit), fog: false, emissive: new THREE.Color(b.gezegen.isik || 0x000000), emissiveIntensity: 0.12, color: 0xb0b0b0 })
  );
  gez.position.set(b.gezegen.x, b.gezegen.y, -380);
  arkaPlan.add(gez);
  // atmosfer parıltısı: gezegenin arkasında, kenarlarından taşan yumuşak hale
  const atmRenk = new THREE.Color(b.gezegen.renk[1]).lerp(new THREE.Color(0xffffff), 0.25);
  const atm = new THREE.Sprite(new THREE.SpriteMaterial({ map: atmosferDoku, color: atmRenk, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.35 }));
  atm.scale.set(b.gezegen.boy * 2.75, b.gezegen.boy * 2.75, 1);
  atm.position.set(b.gezegen.x, b.gezegen.y, -390);
  arkaPlan.add(atm);
  if (b.gezegen.serit) { // şeritli dev gezegenlere halka
    const halka = new THREE.Mesh(new THREE.RingGeometry(b.gezegen.boy * 1.3, b.gezegen.boy * 2.15, 96),
      new THREE.MeshBasicMaterial({ map: halkaDokusu(b.gezegen.renk), transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, opacity: 0.18 }));
    halka.position.copy(gez.position);
    halka.rotation.set(-1.25, 0.25, 0.35);
    arkaPlan.add(halka);
  }
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: bulutDokusu(b.bulut[i % b.bulut.length]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.25
    }));
    s.position.set(rastgele(-220, 220), rastgele(-110, 110), rastgele(-420, -330));
    const o = rastgele(140, 260); s.scale.set(o, o, 1);
    arkaPlan.add(s);
  }
  sahne.fog.color.set(b.sis);
  cizer.setClearColor(b.sis);
  ortamIsik.color.set(b.isik1); ortamIsik.groundColor.set(b.isik2);
}

// =====================================================================
// Modeller
// =====================================================================
function malzeme(renk, isik = 0x000000, siddet = 0, duz = true) {
  return new THREE.MeshLambertMaterial({ color: renk, emissive: isik, emissiveIntensity: siddet, flatShading: duz });
}
function parilti(renk, boy) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: parlamaDoku, color: renk, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(boy, boy, 1);
  return s;
}

function oyuncuModeli(tip = 'akinci') {
  const t = GEMILER[tip] || GEMILER.akinci;
  const g = new THREE.Group();
  const govdeUzun = tip === 'simsek' ? 2.9 : tip === 'kale' ? 2.2 : 2.4;
  const govdeEn = tip === 'kale' ? 0.6 : tip === 'simsek' ? 0.34 : 0.42;
  const govde = new THREE.Mesh(new THREE.ConeGeometry(govdeEn, govdeUzun, 6), malzeme(0xe8eeff, t.renk, 0.2));
  govde.rotation.x = -Math.PI / 2; g.add(govde);
  const sirt = new THREE.Mesh(new THREE.BoxGeometry(govdeEn * 1.2, 0.35, 1.3), malzeme(0x9fb3ff));
  sirt.position.set(0, 0.12, 0.35); g.add(sirt);
  const kokpit = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8), malzeme(0x66e0ff, 0x22aaff, 0.9, false));
  kokpit.scale.set(1, 0.7, 1.6); kokpit.position.set(0, 0.28, -0.25); g.add(kokpit);
  const kanatMal = malzeme(t.renk, t.renk, 0.3), ucMal = malzeme(t.uc, t.uc, 0.8);
  let motorX = [0.55];
  if (tip === 'simsek') {
    // geriye ok gibi süpürülmüş ince kanatlar
    [-1, 1].forEach((y) => {
      const k = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.5), kanatMal);
      k.position.set(0.75 * y, -0.05, 0.7); k.rotation.y = -0.55 * y; g.add(k);
      const uc = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.35, 0.7), ucMal); uc.position.set(1.45 * y, 0.05, 1.1); g.add(uc);
    });
  } else if (tip === 'kale') {
    // geniş, kutu gibi zırhlı kanatlar ve iki yan top
    const k = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.22, 1.3), kanatMal); k.position.set(0, -0.05, 0.4); g.add(k);
    [-1, 1].forEach((y) => {
      const kule = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 1.6), malzeme(0x5a6b7a)); kule.position.set(1.5 * y, 0.05, 0.2); g.add(kule);
      const nam = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 6), ucMal); nam.rotation.x = Math.PI / 2; nam.position.set(1.5 * y, 0.1, -0.9); g.add(nam);
    });
    motorX = [0.45, 1.0];
  } else if (tip === 'yildiz') {
    // dört kanatlı yıldız
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      const k = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.07, 0.55), kanatMal);
      k.position.set(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0.5); k.rotation.z = a; g.add(k);
      const uc = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), ucMal); uc.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.5); g.add(uc);
    }
  } else {
    const kanat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.9), kanatMal);
    kanat.position.set(0, -0.05, 0.45); g.add(kanat);
    [-1, 1].forEach((y) => { const uc = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.9), ucMal); uc.position.set(1.4 * y, 0.12, 0.5); g.add(uc); });
  }
  g.userData.alevler = [];
  for (const mx of motorX) [-1, 1].forEach((y) => {
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.7, 8), malzeme(0x8899cc));
    motor.rotation.x = Math.PI / 2; motor.position.set(mx * y, -0.05, 0.95); g.add(motor);
    const alev = parilti(tip === 'simsek' ? 0xffdd55 : 0x55ccff, 0.55); alev.position.set(mx * y, -0.05, 1.4); g.add(alev);
    g.userData.izRenk = tip === 'simsek' ? 0xffc844 : tip === 'yildiz' ? 0xc58bff : tip === 'kale' ? 0x66ffbb : 0x3fb6ff;
    g.userData.alevler.push(alev);
  });
  const kalkan = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 1),
    new THREE.MeshBasicMaterial({ color: 0x55aaff, transparent: true, opacity: 0.25, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  kalkan.visible = false; g.add(kalkan);
  g.userData.kalkan = kalkan;
  return g;
}

// Düşman modelleri — her bölümün renk ayarıyla boyanır
function dusmanModeli(tur, renk) {
  const g = new THREE.Group();
  const ana = renk.ana, isik = renk.isik;
  if (tur === 'avci') {
    const g1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.8, 0), malzeme(ana, isik, 0.25));
    g1.scale.set(1, 0.45, 1.4); g.add(g1);
    [-1, 1].forEach((y) => {
      const k = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.5), malzeme(ana));
      k.position.set(0.75 * y, 0, 0.1); k.rotation.z = 0.35 * y; g.add(k);
    });
    const goz = parilti(isik, 0.9); goz.position.set(0, 0.15, 0.6); g.add(goz);
  } else if (tur === 'dalga') {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.18, 6, 12), malzeme(ana, isik, 0.35));
    g.add(t);
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), malzeme(0xffffff, isik, 1.0, false));
    g.add(c);
  } else if (tur === 'tank') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 2.0), malzeme(ana, isik, 0.15));
    g.add(b);
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.6, 8), malzeme(0x555566));
    k.rotation.x = Math.PI / 2; k.position.set(0, 0.2, 1.1); g.add(k);
    [-1, 1].forEach((y) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 2.4), malzeme(ana)); p.position.x = 1.3 * y; g.add(p); });
    const goz = parilti(isik, 1.4); goz.position.set(0, 0.6, 0.9); g.add(goz);
  } else if (tur === 'kamikaze') {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 5), malzeme(ana, isik, 0.5));
    c.rotation.x = Math.PI / 2; g.add(c);
    const al = parilti(0xffaa33, 1.2); al.position.z = -1.0; g.add(al);
  } else if (tur === 'mayin') {
    const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 0), malzeme(0x444455, isik, 0.2));
    g.add(c);
    for (let i = 0; i < 8; i++) {
      const d = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.6, 4), malzeme(0x888899));
      const yon = new THREE.Vector3(rastgele(-1, 1), rastgele(-1, 1), rastgele(-1, 1)).normalize();
      d.position.copy(yon.clone().multiplyScalar(0.8));
      d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), yon);
      g.add(d);
    }
    const isk = parilti(0xff3333, 1.3); g.add(isk); g.userData.yanip = isk;
  } else if (tur === 'kaya') {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i);
      v.multiplyScalar(rastgele(0.75, 1.2)); p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, malzeme(renk.kaya || 0x7a6a5a, renk.kayaIsik || 0x000000, 0.2)));
  } else if (tur === 'bolucu') {
    const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 0), malzeme(0xb05cff, 0xd08cff, 0.45));
    g.add(c);
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2;
      const t = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), malzeme(0xffffff, 0xd08cff, 0.9, false));
      t.position.set(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0.2); g.add(t);
    }
  } else if (tur === 'sinek') {
    const c = new THREE.Mesh(new THREE.TetrahedronGeometry(0.45, 0), malzeme(0xffee55, 0xffaa00, 0.7));
    g.add(c);
    const p = parilti(0xffcc33, 0.9); g.add(p);
  } else if (tur === 'yuva') {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 0.9, 10), malzeme(0x55606e, isik, 0.15));
    b.rotation.x = Math.PI / 2; g.add(b);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      const kapi = parilti(0xffbb33, 0.9); kapi.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0.6); g.add(kapi);
    }
    const cek = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8), malzeme(0xffffff, isik, 1, false));
    cek.position.z = 0.6; g.add(cek);
  } else if (tur === 'keskin') {
    const b = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), malzeme(0x30343c, 0xff2244, 0.3));
    b.scale.set(0.8, 0.8, 1.6); g.add(b);
    const nam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.2, 6), malzeme(0x888899));
    nam.rotation.x = Math.PI / 2; nam.position.z = 1.4; g.add(nam);
    const goz = parilti(0xff2233, 1.1); goz.position.z = 2.5; g.add(goz); g.userData.goz = goz;
  } else if (tur === 'isinlanan') {
    const c = new THREE.Mesh(new THREE.TorusKnotGeometry(0.5, 0.16, 40, 6), malzeme(0x33ddff, 0x22aaff, 0.6));
    g.add(c);
    const p = parilti(0x66eeff, 1.6); g.add(p);
  }
  return g;
}

const duvarDokusu = (() => {
  const t = tuvalDoku(128, 128, (g) => {
    g.fillStyle = '#6a6a72'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#4a4a52'; g.fillRect(4, 4, 56, 56); g.fillRect(68, 4, 56, 56); g.fillRect(4, 68, 56, 56); g.fillRect(68, 68, 56, 56);
    g.fillStyle = '#9a9aa2'; for (const [x, y] of [[10, 10], [54, 10], [10, 54], [54, 54], [74, 74], [118, 74], [74, 118], [118, 118]]) g.fillRect(x - 2, y - 2, 4, 4);
    g.fillStyle = 'rgba(255,200,60,0.5)'; g.fillRect(68, 30, 56, 4); g.fillRect(4, 94, 56, 4);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
})();
// Delikli duvar: kalın bir duvar, ortasında geçilecek bir boşluk
function duvarModeli(hx, hy, w, h, renk) {
  const g = new THREE.Group();
  const D = 22, Y = 14, kal = 0.8;
  const parca = (x1, x2, y1, y2) => {
    if (x2 - x1 < 0.05 || y2 - y1 < 0.05) return;
    const doku = duvarDokusu.clone(); doku.needsUpdate = true;
    doku.repeat.set((x2 - x1) / 6, (y2 - y1) / 6);
    const mal = new THREE.MeshLambertMaterial({ map: doku, color: renk.duvar || 0x3a4250, emissive: renk.isik, emissiveIntensity: 0.05 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, y2 - y1, kal), mal);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0); g.add(m);
  };
  parca(-D, hx - w / 2, -Y, Y);
  parca(hx + w / 2, D, -Y, Y);
  parca(hx - w / 2, hx + w / 2, hy + h / 2, Y);
  parca(hx - w / 2, hx + w / 2, -Y, hy - h / 2);
  // boşluğun parlayan çerçevesi
  const cer = new THREE.MeshBasicMaterial({ color: 0x66ffcc });
  [[w + 0.4, 0.2, 0, h / 2], [w + 0.4, 0.2, 0, -h / 2], [0.2, h, -w / 2, 0], [0.2, h, w / 2, 0]].forEach(([a, b, x, y]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, kal + 0.1), cer);
    m.position.set(hx + x, hy + y, 0); g.add(m);
  });
  const isk = parilti(0x66ffcc, Math.max(w, h) * 1.4); isk.position.set(hx, hy, 0.6); isk.material.opacity = 0.35; g.add(isk);
  return g;
}

function gucModeli(tur) {
  const g = new THREE.Group();
  const renk = GUCLER[tur].renk;
  const k = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), malzeme(renk, renk, 0.9));
  g.add(k);
  const h = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 6, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  g.add(h); g.userData.halka = h;
  const p = parilti(renk, 3.2); g.add(p);
  return g;
}

// =====================================================================
// Güç kutuları
// =====================================================================
const GUCLER = {
  cift: { ad: 'Çift atış', renk: 0xffd23a },
  yayilim: { ad: 'Yayılan atış', renk: 0x44ff77 },
  fuze: { ad: 'Güdümlü füze', renk: 0xff4a4a },
  kalkan: { ad: 'Kalkan', renk: 0x4aa8ff },
  can: { ad: 'Ek can', renk: 0xff66cc },
  bomba: { ad: 'Bomba', renk: 0xffffff }
};

// =====================================================================
// Düşman türleri
// =====================================================================
const TURLER = {
  avci: { can: 2, hiz: 18, r: 1.1, puan: 100, ates: 2.4 },
  dalga: { can: 1, hiz: 22, r: 1.0, puan: 80 },
  tank: { can: 9, hiz: 10, r: 1.9, puan: 300, ates: 1.7, yayilim: 3 },
  kamikaze: { can: 2, hiz: 30, r: 1.0, puan: 150 },
  mayin: { can: 3, hiz: 13, r: 1.2, puan: 120 },
  kaya: { can: 4, hiz: 15, r: 1.5, puan: 50 },
  bolucu: { can: 5, hiz: 14, r: 1.2, puan: 160 },
  sinek: { can: 1, hiz: 20, r: 0.75, puan: 40 },
  yuva: { can: 16, hiz: 6, r: 2.5, puan: 450, ates: 2.6 },
  keskin: { can: 4, hiz: 16, r: 1.1, puan: 250 },
  isinlanan: { can: 3, hiz: 15, r: 1.0, puan: 200, ates: 2.2 }
};

// =====================================================================
// Bölümler
// =====================================================================
const BOLUMLER = [
  {
    ad: 'Göktaşı Kuşağı', muzik: 'muzik_1', sure: 105,
    sis: 0x070512, isik1: 0x99aaff, isik2: 0x332211,
    gezegen: { renk: ['#c98a4a', '#8a5a33', '#5a3a22'], boy: 90, x: 150, y: 40, serit: true },
    bulut: ['rgba(255,160,90,A)', 'rgba(140,90,255,A)'],
    renk: { ana: 0xd04040, isik: 0xff6644, kaya: 0x8a7560 },
    turler: { kaya: 6, avci: 3, dalga: 2 }, siklik: 1.25, boss: 'tas'
  },
  {
    ad: 'Buz Gezegeni Yörüngesi', muzik: 'muzik_2', sure: 115,
    sis: 0x04101c, isik1: 0xaee8ff, isik2: 0x113355,
    gezegen: { renk: ['#e8fbff', '#8fd3ff', '#3a7fbf'], boy: 110, x: -160, y: 30, serit: false, isik: 0x113355 },
    bulut: ['rgba(120,220,255,A)', 'rgba(180,200,255,A)'],
    renk: { ana: 0x3a8fe0, isik: 0x66eeff, kaya: 0xbfe8ff, kayaIsik: 0x2266aa },
    turler: { avci: 3, dalga: 3, mayin: 2, kaya: 2 }, siklik: 1.15, boss: 'buz'
  },
  {
    ad: 'Uzaylı Kovanı', muzik: 'muzik_3', sure: 120,
    sis: 0x061208, isik1: 0xb6ff9a, isik2: 0x223311,
    gezegen: { renk: ['#a6ff5a', '#4a9a2a', '#1a3a12'], boy: 100, x: 120, y: -50, serit: false, isik: 0x113300 },
    bulut: ['rgba(140,255,90,A)', 'rgba(255,230,80,A)'],
    renk: { ana: 0x6acb2a, isik: 0xffee44, kaya: 0x5a6a3a },
    turler: { dalga: 4, kamikaze: 3, avci: 2 }, siklik: 1.05, boss: 'kovan'
  },
  {
    ad: 'Ateş Bulutsusu', muzik: 'muzik_4', sure: 125,
    sis: 0x160604, isik1: 0xffb07a, isik2: 0x441100,
    gezegen: { renk: ['#fff2a0', '#ff8a2a', '#a01a0a'], boy: 120, x: -140, y: -30, serit: true, isik: 0x661100 },
    bulut: ['rgba(255,120,40,A)', 'rgba(255,60,90,A)'],
    renk: { ana: 0xff6a1a, isik: 0xffdd33, kaya: 0x6a2a1a, kayaIsik: 0xff3300 },
    turler: { tank: 2, avci: 3, kamikaze: 2, mayin: 2, kaya: 1 }, siklik: 1.0, boss: 'alev'
  },
  {
    ad: 'Kara Delik', muzik: 'muzik_5', sure: 130,
    sis: 0x080214, isik1: 0xd0a0ff, isik2: 0x220033,
    gezegen: { renk: ['#000000', '#2a0a4a', '#000000'], boy: 95, x: 0, y: 55, serit: true, isik: 0x6611aa },
    bulut: ['rgba(180,80,255,A)', 'rgba(80,120,255,A)', 'rgba(255,80,200,A)'],
    renk: { ana: 0x9a3aff, isik: 0xff66ff, kaya: 0x3a2a4a, kayaIsik: 0x7722cc },
    turler: { avci: 3, dalga: 3, tank: 2, kamikaze: 3, mayin: 2, kaya: 1 }, siklik: 0.9, boss: 'goz'
  },
  {
    ad: 'Gemi Mezarlığı', muzik: 'muzik_6', sure: 125,
    sis: 0x0c0a08, isik1: 0xffd2a0, isik2: 0x2a1a10,
    gezegen: { renk: ['#8a8a8a', '#4a4440', '#1a1816'], boy: 105, x: 140, y: 45, serit: false, isik: 0x221100 },
    bulut: ['rgba(255,170,90,A)', 'rgba(120,120,140,A)'],
    renk: { ana: 0x8a6a4a, isik: 0xffaa44, kaya: 0x5a5560, kayaIsik: 0x331a00, duvar: 0xb0a898 },
    turler: { avci: 3, tank: 2, bolucu: 3, kaya: 2, mayin: 1 }, siklik: 1.0, duvar: 15, boss: 'hurda',
    ipucu: 'Bu bölümde dev duvarlar var. Duvardaki boşluğu bul ve içinden geç. Boşluğun yeri sesli söylenir ve oradan zil sesi gelir.'
  },
  {
    ad: 'Elektrik Fırtınası', muzik: 'muzik_7', sure: 125,
    sis: 0x040818, isik1: 0x9ac8ff, isik2: 0x101a44,
    gezegen: { renk: ['#c8e0ff', '#4a6aff', '#101a55'], boy: 115, x: -150, y: 40, serit: true, isik: 0x112266 },
    bulut: ['rgba(90,150,255,A)', 'rgba(200,220,255,A)'],
    renk: { ana: 0x3a6aff, isik: 0x88ddff, kaya: 0x3a4466, kayaIsik: 0x2244aa },
    turler: { dalga: 3, isinlanan: 3, avci: 2, sinek: 2 }, siklik: 0.95, simsek: 6, boss: 'firtina',
    ipucu: 'Fırtınada şimşekler çakar. İnce mavi çizgiyi ve uyarı sesini duyunca hemen yer değiştir.'
  },
  {
    ad: 'Kristal Kuşağı', muzik: 'muzik_8', sure: 130,
    sis: 0x0c0418, isik1: 0xe0b8ff, isik2: 0x2a1044,
    gezegen: { renk: ['#ffd8ff', '#b05cff', '#3a1060'], boy: 100, x: 130, y: -45, serit: false, isik: 0x441166 },
    bulut: ['rgba(220,120,255,A)', 'rgba(120,220,255,A)'],
    renk: { ana: 0xb05cff, isik: 0xff88ff, kaya: 0xc8a0ff, kayaIsik: 0x7733cc, duvar: 0xb89ae0 },
    turler: { keskin: 2, kaya: 3, bolucu: 2, avci: 2, mayin: 1 }, siklik: 0.95, duvar: 13, boss: 'kristal',
    ipucu: 'Keskin nişancılar seni hedef alır. Kırmızı çizgi ve yükselen ses gelince yerinden çekil.'
  },
  {
    ad: 'Robot Fabrikası', muzik: 'muzik_9', sure: 130,
    sis: 0x0a0c0e, isik1: 0xc8d8e8, isik2: 0x1a2028,
    gezegen: { renk: ['#d0d8e0', '#6a7a8a', '#202830'], boy: 110, x: -120, y: -40, serit: true, isik: 0x222a33 },
    bulut: ['rgba(255,80,80,A)', 'rgba(150,170,190,A)'],
    renk: { ana: 0x7a8a99, isik: 0xff3344, kaya: 0x55606a, kayaIsik: 0x220000, duvar: 0xa8b4c0 },
    turler: { yuva: 1.5, tank: 2, keskin: 2, kamikaze: 2, avci: 2, sinek: 1 }, siklik: 0.9, duvar: 17, boss: 'robot',
    ipucu: 'Büyük yuva gemileri sürekli küçük sinek robotlar çıkarır. Önce yuvayı vur.'
  },
  {
    ad: 'Galaksi Merkezi', muzik: 'muzik_10', sure: 140,
    sis: 0x0e0806, isik1: 0xffe6a0, isik2: 0x331a08,
    gezegen: { renk: ['#fff8d0', '#ffb040', '#401000'], boy: 140, x: 0, y: 60, serit: true, isik: 0x663300 },
    bulut: ['rgba(255,200,90,A)', 'rgba(255,90,160,A)', 'rgba(120,90,255,A)'],
    renk: { ana: 0xffb040, isik: 0xffee88, kaya: 0x6a4a2a, kayaIsik: 0xff6600, duvar: 0xc0a888 },
    turler: { avci: 2, dalga: 2, tank: 2, kamikaze: 2, mayin: 1, bolucu: 2, keskin: 1.5, isinlanan: 1.5, yuva: 0.8 },
    siklik: 0.85, duvar: 16, simsek: 10, boss: 'imparator', bossMuzik: 'muzik_son_boss',
    ipucu: 'Birinci galaksinin son bölümü! Bütün düşmanlar, duvarlar ve şimşekler burada. Karanlık İmparator seni bekliyor.'
  },
  // ===================== 2. GALAKSİ (11-20) =====================
  {
    ad: 'Meteor Yağmuru', muzik: 'muzik_1', sure: 135,
    sis: 0x0a0604, isik1: 0xffc89a, isik2: 0x2a1408,
    gezegen: { renk: ['#e0b080', '#9a6a40', '#3a2410'], boy: 100, x: -150, y: 45, serit: false, isik: 0x221000 },
    bulut: ['rgba(255,170,100,A)', 'rgba(255,110,60,A)'],
    renk: { ana: 0xcc5522, isik: 0xffaa44, kaya: 0x9a7a5a, kayaIsik: 0x552200 },
    turler: { kaya: 7, mayin: 2, avci: 3, kamikaze: 2 }, siklik: 0.9, boss: 'gokkral',
    ipucu: 'İkinci galaksiye hoş geldin! Gökten taş yağıyor. Büyük taşlar ikiye bölünür, dikkat et.'
  },
  {
    ad: 'Donmuş Ay', muzik: 'muzik_2', sure: 135,
    sis: 0x060e18, isik1: 0xd8f4ff, isik2: 0x18304a,
    gezegen: { renk: ['#ffffff', '#b8e8ff', '#5a9ad0'], boy: 95, x: 140, y: -40, serit: false, isik: 0x224466 },
    bulut: ['rgba(160,230,255,A)', 'rgba(220,240,255,A)'],
    renk: { ana: 0x5ab0ff, isik: 0xaaffff, kaya: 0xd8f4ff, kayaIsik: 0x3388cc },
    turler: { mayin: 3, dalga: 3, avci: 2, kaya: 3, bolucu: 1 }, siklik: 0.9, boss: 'karcanavari'
  },
  {
    ad: 'Mantar Gezegeni', muzik: 'muzik_3', sure: 140,
    sis: 0x0a0612, isik1: 0xe0a0ff, isik2: 0x2a1030,
    gezegen: { renk: ['#ff9ae0', '#a04ab0', '#3a1040'], boy: 110, x: -130, y: -45, serit: true, isik: 0x330a33 },
    bulut: ['rgba(255,120,220,A)', 'rgba(140,255,160,A)'],
    renk: { ana: 0xd055c0, isik: 0x88ff99, kaya: 0x6a3a5a, kayaIsik: 0x33ff66 },
    turler: { bolucu: 3, sinek: 3, dalga: 2, kamikaze: 2 }, siklik: 0.88, boss: 'sporana',
    ipucu: 'Mantar gezegeninde bölünen yaratıklar çok. Vurduğunda üç küçük sineğe ayrılırlar.'
  },
  {
    ad: 'Volkan Ayı', muzik: 'muzik_4', sure: 140,
    sis: 0x140402, isik1: 0xff9a6a, isik2: 0x3a0800,
    gezegen: { renk: ['#ffcc55', '#e0400a', '#300400'], boy: 115, x: 150, y: 35, serit: false, isik: 0x881100 },
    bulut: ['rgba(255,90,30,A)', 'rgba(255,200,60,A)'],
    renk: { ana: 0xff4411, isik: 0xffee33, kaya: 0x4a1a0a, kayaIsik: 0xff4400 },
    turler: { tank: 3, kamikaze: 3, kaya: 2, mayin: 2, avci: 2 }, siklik: 0.88, boss: 'magma'
  },
  {
    ad: 'Solucan Deliği', muzik: 'muzik_5', sure: 145,
    sis: 0x04020e, isik1: 0xa0b0ff, isik2: 0x100a33,
    gezegen: { renk: ['#000000', '#1a2a6a', '#000000'], boy: 100, x: 0, y: 55, serit: true, isik: 0x2244cc },
    bulut: ['rgba(90,120,255,A)', 'rgba(200,90,255,A)'],
    renk: { ana: 0x4a5aff, isik: 0xcc88ff, kaya: 0x2a2a4a, kayaIsik: 0x4433cc },
    turler: { isinlanan: 4, avci: 2, dalga: 2, kamikaze: 2, mayin: 1 }, siklik: 0.86, boss: 'bosluk',
    ipucu: 'Solucan deliğinde düşmanlar ışınlanıp aniden yer değiştirir. Sesi duyunca hazır ol.'
  },
  {
    ad: 'İstasyon Harabesi', muzik: 'muzik_6', sure: 140,
    sis: 0x0a0a0c, isik1: 0xc8d0e0, isik2: 0x1a1c22,
    gezegen: { renk: ['#a0a8b0', '#50585e', '#181a1e'], boy: 100, x: -140, y: 40, serit: true, isik: 0x111418 },
    bulut: ['rgba(140,160,190,A)', 'rgba(255,150,80,A)'],
    renk: { ana: 0x8a8f99, isik: 0xff8833, kaya: 0x55585e, kayaIsik: 0x332200, duvar: 0xa0a4ac },
    turler: { tank: 2, bolucu: 2, avci: 3, kaya: 2, mayin: 2 }, siklik: 0.88, duvar: 13, boss: 'pasli'
  },
  {
    ad: 'Plazma Kasırgası', muzik: 'muzik_7', sure: 140,
    sis: 0x0a0418, isik1: 0xd0a0ff, isik2: 0x1a0a40,
    gezegen: { renk: ['#f0c8ff', '#9a4aff', '#200a50'], boy: 110, x: 140, y: 40, serit: true, isik: 0x331166 },
    bulut: ['rgba(190,90,255,A)', 'rgba(90,200,255,A)'],
    renk: { ana: 0x8a3aff, isik: 0x66eeff, kaya: 0x3a2a66, kayaIsik: 0x5522cc },
    turler: { isinlanan: 3, dalga: 3, sinek: 3, avci: 2 }, siklik: 0.86, simsek: 7, boss: 'yildirimejder'
  },
  {
    ad: 'Elmas Mağarası', muzik: 'muzik_8', sure: 145,
    sis: 0x041014, isik1: 0xa0fff0, isik2: 0x0a2a2a,
    gezegen: { renk: ['#e0fff8', '#4adcc8', '#0a4a44'], boy: 105, x: -130, y: -40, serit: false, isik: 0x115544 },
    bulut: ['rgba(90,255,220,A)', 'rgba(200,255,255,A)'],
    renk: { ana: 0x2ad0c0, isik: 0xccffff, kaya: 0xa0fff0, kayaIsik: 0x22aa99, duvar: 0x88d8d0 },
    turler: { keskin: 3, kaya: 3, bolucu: 2, avci: 2 }, siklik: 0.86, duvar: 12, boss: 'elmasakrep'
  },
  {
    ad: 'Mekanik Ay', muzik: 'muzik_9', sure: 145,
    sis: 0x0c0a06, isik1: 0xffe0a0, isik2: 0x2a2010,
    gezegen: { renk: ['#ffe8a0', '#a08040', '#302410'], boy: 105, x: 130, y: -40, serit: true, isik: 0x332200 },
    bulut: ['rgba(255,210,90,A)', 'rgba(255,90,60,A)'],
    renk: { ana: 0xb09040, isik: 0xff5533, kaya: 0x6a5a3a, kayaIsik: 0x331100, duvar: 0xc8b088 },
    turler: { yuva: 1.5, tank: 2, keskin: 2, kamikaze: 2, sinek: 2 }, siklik: 0.85, duvar: 14, boss: 'demirkral'
  },
  {
    ad: 'Süpernova', muzik: 'muzik_10', sure: 150,
    sis: 0x100808, isik1: 0xffd0c0, isik2: 0x331010,
    gezegen: { renk: ['#ffffff', '#ff8a6a', '#6a0a1a'], boy: 150, x: 0, y: 60, serit: false, isik: 0x881a22 },
    bulut: ['rgba(255,120,90,A)', 'rgba(255,220,120,A)', 'rgba(160,90,255,A)'],
    renk: { ana: 0xff6a5a, isik: 0xffee99, kaya: 0x6a3a2a, kayaIsik: 0xff5500, duvar: 0xd0a898 },
    turler: { avci: 2, dalga: 2, tank: 2, kamikaze: 2, mayin: 1, bolucu: 2, keskin: 1.5, isinlanan: 1.5, yuva: 0.8 },
    siklik: 0.82, duvar: 15, simsek: 9, boss: 'golgekralice', bossMuzik: 'muzik_son_boss',
    ipucu: 'İkinci galaksinin son bölümü! Bir yıldız patlıyor. Gölge Kraliçe seni bekliyor.'
  },
  // ===================== 3. GALAKSİ (21-30) =====================
  {
    ad: 'Asit Bulutları', muzik: 'muzik_3', sure: 145,
    sis: 0x061006, isik1: 0xccff88, isik2: 0x1a2a08,
    gezegen: { renk: ['#eaff88', '#7acc22', '#1a3a08'], boy: 110, x: 140, y: 45, serit: true, isik: 0x224400 },
    bulut: ['rgba(180,255,60,A)', 'rgba(255,255,90,A)'],
    renk: { ana: 0x88dd22, isik: 0xeeff44, kaya: 0x4a5a2a, kayaIsik: 0x88ff00 },
    turler: { yuva: 1, sinek: 3, dalga: 3, kamikaze: 2, mayin: 2 }, siklik: 0.84, boss: 'zehirkovan',
    ipucu: 'Üçüncü galaksiye hoş geldin! Burası en zor yer. Asit bulutlarında sinek robotlar çok.'
  },
  {
    ad: 'Kuyruklu Yıldız Yolu', muzik: 'muzik_2', sure: 145,
    sis: 0x040a14, isik1: 0xb0e0ff, isik2: 0x0a2040,
    gezegen: { renk: ['#ffffff', '#7ac8ff', '#10305a'], boy: 90, x: -150, y: -45, serit: false, isik: 0x113366 },
    bulut: ['rgba(120,200,255,A)', 'rgba(255,255,255,A)'],
    renk: { ana: 0x44aaff, isik: 0xffffff, kaya: 0xc0e4ff, kayaIsik: 0x4499dd },
    turler: { kaya: 5, kamikaze: 3, avci: 3, mayin: 2, keskin: 1 }, siklik: 0.84, boss: 'kuyrukluyildiz'
  },
  {
    ad: 'Pulsar Fırtınası', muzik: 'muzik_7', sure: 145,
    sis: 0x020814, isik1: 0x90d8ff, isik2: 0x082040,
    gezegen: { renk: ['#ffffff', '#44c8ff', '#062a55'], boy: 80, x: 150, y: 50, serit: true, isik: 0x1166aa },
    bulut: ['rgba(60,200,255,A)', 'rgba(255,255,160,A)'],
    renk: { ana: 0x22aaff, isik: 0xffff88, kaya: 0x2a4a66, kayaIsik: 0x2288ff },
    turler: { isinlanan: 3, dalga: 3, avci: 3, sinek: 2, keskin: 1 }, siklik: 0.83, simsek: 5, boss: 'pulsarkus',
    ipucu: 'Pulsar fırtınasında şimşekler çok sık çakar. Uyarı sesini duyar duymaz kaç.'
  },
  {
    ad: 'Lav Kuşağı', muzik: 'muzik_4', sure: 150,
    sis: 0x120402, isik1: 0xffa070, isik2: 0x3a0a00,
    gezegen: { renk: ['#ffe080', '#ff5a10', '#400800'], boy: 125, x: -140, y: 35, serit: true, isik: 0xaa2200 },
    bulut: ['rgba(255,80,20,A)', 'rgba(255,170,40,A)'],
    renk: { ana: 0xff5511, isik: 0xffdd22, kaya: 0x5a1a08, kayaIsik: 0xff5500 },
    turler: { tank: 3, kaya: 3, kamikaze: 3, mayin: 2, bolucu: 2 }, siklik: 0.83, boss: 'atesyilani'
  },
  {
    ad: 'Korsan Üssü', muzik: 'muzik_6', sure: 150,
    sis: 0x0c0806, isik1: 0xffcc90, isik2: 0x2a1808,
    gezegen: { renk: ['#c09060', '#6a4a2a', '#1a1008'], boy: 100, x: 140, y: -45, serit: false, isik: 0x221100 },
    bulut: ['rgba(255,150,70,A)', 'rgba(255,60,60,A)'],
    renk: { ana: 0x9a6a3a, isik: 0xff4433, kaya: 0x5a4a3a, kayaIsik: 0x330a00, duvar: 0xb09878 },
    turler: { avci: 3, tank: 2, keskin: 2, kamikaze: 2, bolucu: 2 }, siklik: 0.82, duvar: 12, boss: 'korsan',
    ipucu: 'Korsanların üssü dev duvarlarla korunuyor. Boşluğu bul, içinden geç.'
  },
  {
    ad: 'Yansıma Kristalleri', muzik: 'muzik_8', sure: 150,
    sis: 0x0e0614, isik1: 0xffc0f0, isik2: 0x2a0a30,
    gezegen: { renk: ['#ffe0ff', '#ff6ad8', '#4a0a40'], boy: 105, x: -130, y: 45, serit: true, isik: 0x550a44 },
    bulut: ['rgba(255,110,220,A)', 'rgba(150,220,255,A)'],
    renk: { ana: 0xff55cc, isik: 0xaaffff, kaya: 0xffc0f0, kayaIsik: 0xcc3399, duvar: 0xe0a8d8 },
    turler: { keskin: 3, kaya: 3, isinlanan: 2, bolucu: 2, avci: 1 }, siklik: 0.82, duvar: 12, boss: 'aynaorumcek'
  },
  {
    ad: 'Siber Kovan', muzik: 'muzik_9', sure: 150,
    sis: 0x060a0a, isik1: 0xa0ffe0, isik2: 0x0a2420,
    gezegen: { renk: ['#c8fff0', '#3aa890', '#0a2a24'], boy: 110, x: 130, y: 40, serit: true, isik: 0x0a3a30 },
    bulut: ['rgba(60,255,200,A)', 'rgba(255,60,120,A)'],
    renk: { ana: 0x33bb99, isik: 0xff3388, kaya: 0x3a5a54, kayaIsik: 0x00ffaa, duvar: 0x88c8b8 },
    turler: { yuva: 2, sinek: 2, tank: 2, keskin: 2, kamikaze: 2 }, siklik: 0.8, duvar: 14, boss: 'makinekovan'
  },
  {
    ad: 'Karanlık Bulutsu', muzik: 'muzik_5', sure: 150,
    sis: 0x060208, isik1: 0xc090ff, isik2: 0x18062a,
    gezegen: { renk: ['#1a0a2a', '#4a1a6a', '#000000'], boy: 110, x: -120, y: -45, serit: true, isik: 0x7722cc },
    bulut: ['rgba(150,60,255,A)', 'rgba(255,60,160,A)'],
    renk: { ana: 0x8833ff, isik: 0xff55aa, kaya: 0x2a1a3a, kayaIsik: 0x6622aa },
    turler: { isinlanan: 3, avci: 2, tank: 2, kamikaze: 2, mayin: 2, sinek: 2 }, siklik: 0.8, simsek: 9, boss: 'karagoz'
  },
  {
    ad: 'Galaksi Kapısı', muzik: 'muzik_1', sure: 155,
    sis: 0x0a0a10, isik1: 0xe0e0ff, isik2: 0x202040,
    gezegen: { renk: ['#ffffff', '#a0a0ff', '#20205a'], boy: 120, x: 140, y: 50, serit: true, isik: 0x333388 },
    bulut: ['rgba(170,170,255,A)', 'rgba(255,200,120,A)'],
    renk: { ana: 0x8888ee, isik: 0xffdd66, kaya: 0x5a5a7a, kayaIsik: 0x4444aa, duvar: 0xb0b0d8 },
    turler: { avci: 2, dalga: 2, tank: 2, kamikaze: 2, bolucu: 2, keskin: 2, isinlanan: 2, kaya: 2 },
    siklik: 0.8, duvar: 13, simsek: 10, boss: 'kapibekcisi',
    ipucu: 'Evrenin kalbine açılan kapıdasın. Kapı Bekçisi seni geçirmek istemiyor.'
  },
  {
    ad: 'Evrenin Kalbi', muzik: 'muzik_10', sure: 160,
    sis: 0x0c0604, isik1: 0xfff0c0, isik2: 0x331a08,
    gezegen: { renk: ['#ffffff', '#ffd060', '#602000'], boy: 160, x: 0, y: 60, serit: true, isik: 0x884400 },
    bulut: ['rgba(255,220,120,A)', 'rgba(255,100,200,A)', 'rgba(100,200,255,A)'],
    renk: { ana: 0xffc040, isik: 0xffffff, kaya: 0x6a4a2a, kayaIsik: 0xff8800, duvar: 0xd8c098 },
    turler: { avci: 2, dalga: 2, tank: 2, kamikaze: 2, mayin: 1, bolucu: 2, keskin: 2, isinlanan: 2, yuva: 1 },
    siklik: 0.78, duvar: 14, simsek: 9, boss: 'kozmikimparator', bossMuzik: 'muzik_son_boss',
    ipucu: 'Son bölüm! Evrenin kalbindesin. Kozmik İmparator en güçlü düşman. Bütün gücünle savaş!'
  }

];

// =====================================================================
// Bölüm sonu canavarları
// =====================================================================
const BOSSLAR = {
  tas: { ad: 'Taş Muhafız', can: 60, renk: 0x8a7a6a, isik: 0xff7733, parca: 2, saldirilar: ['yayilim', 'kaya', 'yayilim'], hiz: 1.0, govde: 'kaya' },
  buz: { ad: 'Buz Ejderi', can: 80, renk: 0x9fdcff, isik: 0x33ccff, parca: 3, saldirilar: ['halka', 'nisan', 'yayilim'], hiz: 1.1, govde: 'buz' },
  kovan: { ad: 'Kovan Kraliçesi', can: 95, renk: 0x6aa22a, isik: 0xffee33, parca: 4, saldirilar: ['cagir', 'yayilim', 'halka'], hiz: 1.0, govde: 'kovan' },
  alev: { ad: 'Alev Çekirdeği', can: 110, renk: 0xcc4411, isik: 0xffcc22, parca: 4, saldirilar: ['lazer', 'halka', 'nisan'], hiz: 1.2, govde: 'alev' },
  goz: { ad: 'Karanlık Göz', can: 140, renk: 0x3a1a5a, isik: 0xff44ff, parca: 6, saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim'], hiz: 1.3, govde: 'goz' },
  hurda: { ad: 'Hurda Devi', can: 165, renk: 0x6b5a48, isik: 0xff9933, parca: 4, saldirilar: ['kaya', 'yayilim', 'cagir', 'nisan'], hiz: 1.0, govde: 'hurda' },
  firtina: { ad: 'Fırtına Kuşu', can: 180, renk: 0x2a3a8a, isik: 0x66ccff, parca: 4, saldirilar: ['lazer', 'halka', 'nisan', 'lazer', 'yayilim'], hiz: 1.4, govde: 'firtina' },
  kristal: { ad: 'Kristal Örümcek', can: 200, renk: 0x9a5cff, isik: 0xff88ff, parca: 6, saldirilar: ['halka', 'yayilim', 'nisan', 'kaya'], hiz: 1.2, govde: 'kristal' },
  robot: { ad: 'Robot Komutan', can: 220, renk: 0x7a8a99, isik: 0xff3344, parca: 4, saldirilar: ['cagir', 'lazer', 'yayilim', 'nisan', 'halka'], hiz: 1.15, govde: 'robot' },
  imparator: { ad: 'Karanlık İmparator', can: 280, renk: 0x1a0f2a, isik: 0xffd23a, parca: 6, ikinciHalka: true,
    saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim', 'kaya', 'lazer'], hiz: 1.35, govde: 'imparator' },
  // 2. galaksi
  gokkral: { ad: 'Göktaşı Kralı', can: 240, renk: 0x9a6a4a, isik: 0xffaa33, parca: 4, saldirilar: ['kaya', 'yayilim', 'kaya', 'halka'], hiz: 1.1, govde: 'kaya' },
  karcanavari: { ad: 'Kar Canavarı', can: 250, renk: 0xe0f6ff, isik: 0x66ddff, parca: 4, saldirilar: ['halka', 'nisan', 'yayilim', 'halka'], hiz: 1.2, govde: 'buz' },
  sporana: { ad: 'Spor Ana', can: 260, renk: 0xb04ab0, isik: 0x88ff99, parca: 5, saldirilar: ['cagir', 'yayilim', 'halka', 'cagir'], hiz: 1.1, govde: 'kovan' },
  magma: { ad: 'Magma Devi', can: 275, renk: 0xaa2a0a, isik: 0xffee33, parca: 5, saldirilar: ['lazer', 'halka', 'kaya', 'nisan'], hiz: 1.25, govde: 'alev' },
  bosluk: { ad: 'Boşluk Gözü', can: 290, renk: 0x1a2a6a, isik: 0x88aaff, parca: 6, saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim'], hiz: 1.35, govde: 'goz' },
  pasli: { ad: 'Paslı Dev', can: 300, renk: 0x7a5a3a, isik: 0xff7722, parca: 5, saldirilar: ['kaya', 'yayilim', 'cagir', 'nisan', 'halka'], hiz: 1.1, govde: 'hurda' },
  yildirimejder: { ad: 'Yıldırım Ejderi', can: 310, renk: 0x5a2aaa, isik: 0x66eeff, parca: 5, saldirilar: ['lazer', 'halka', 'nisan', 'lazer', 'yayilim'], hiz: 1.45, govde: 'firtina' },
  elmasakrep: { ad: 'Elmas Akrep', can: 320, renk: 0x2ab0a0, isik: 0xccffff, parca: 6, saldirilar: ['halka', 'yayilim', 'nisan', 'kaya', 'nisan'], hiz: 1.25, govde: 'kristal' },
  demirkral: { ad: 'Demir Kral', can: 335, renk: 0x9a8050, isik: 0xff5533, parca: 5, saldirilar: ['cagir', 'lazer', 'yayilim', 'nisan', 'halka'], hiz: 1.2, govde: 'robot' },
  golgekralice: { ad: 'Gölge Kraliçe', can: 380, renk: 0x2a0a2a, isik: 0xff6a8a, parca: 6, ikinciHalka: true,
    saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim', 'kaya', 'lazer'], hiz: 1.4, govde: 'imparator' },
  // 3. galaksi
  zehirkovan: { ad: 'Zehir Kovanı', can: 360, renk: 0x6aaa1a, isik: 0xeeff44, parca: 6, saldirilar: ['cagir', 'yayilim', 'halka', 'cagir', 'nisan'], hiz: 1.2, govde: 'kovan' },
  kuyrukluyildiz: { ad: 'Buz Kuyrukluyıldız', can: 370, renk: 0xc0e8ff, isik: 0xffffff, parca: 5, saldirilar: ['kaya', 'halka', 'nisan', 'yayilim', 'kaya'], hiz: 1.35, govde: 'buz' },
  pulsarkus: { ad: 'Pulsar Kuşu', can: 380, renk: 0x1a6aaa, isik: 0xffff88, parca: 5, saldirilar: ['lazer', 'halka', 'lazer', 'nisan', 'yayilim'], hiz: 1.5, govde: 'firtina' },
  atesyilani: { ad: 'Ateş Yılanı', can: 390, renk: 0xcc3a0a, isik: 0xffdd22, parca: 6, saldirilar: ['lazer', 'halka', 'kaya', 'nisan', 'yayilim'], hiz: 1.35, govde: 'alev' },
  korsan: { ad: 'Korsan Kaptan', can: 400, renk: 0x6a4a2a, isik: 0xff4433, parca: 6, saldirilar: ['kaya', 'yayilim', 'cagir', 'nisan', 'lazer'], hiz: 1.2, govde: 'hurda' },
  aynaorumcek: { ad: 'Ayna Örümcek', can: 410, renk: 0xdd44bb, isik: 0xaaffff, parca: 6, saldirilar: ['halka', 'yayilim', 'nisan', 'kaya', 'lazer'], hiz: 1.3, govde: 'kristal' },
  makinekovan: { ad: 'Makine Kovanı', can: 420, renk: 0x2a9a80, isik: 0xff3388, parca: 6, saldirilar: ['cagir', 'lazer', 'yayilim', 'nisan', 'halka', 'cagir'], hiz: 1.25, govde: 'robot' },
  karagoz: { ad: 'Kara Göz', can: 430, renk: 0x220a3a, isik: 0xff55aa, parca: 6, saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim', 'lazer'], hiz: 1.45, govde: 'goz' },
  kapibekcisi: { ad: 'Kapı Bekçisi', can: 450, renk: 0x6a6a9a, isik: 0xffdd66, parca: 6, saldirilar: ['kaya', 'yayilim', 'halka', 'lazer', 'nisan', 'cagir'], hiz: 1.3, govde: 'kaya' },
  kozmikimparator: { ad: 'Kozmik İmparator', can: 520, renk: 0x3a2a0a, isik: 0xffffff, parca: 6, ikinciHalka: true,
    saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim', 'kaya', 'lazer', 'halka'], hiz: 1.5, govde: 'imparator' }
};

const BOSS_OLCEK = 1.7;
function bossGovdesi(tanim, govde) {
  const r = tanim.renk, i = tanim.isik;
  const ekle = (geo, mal, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mal); m.position.set(x, y, z); govde.add(m); return m; };
  switch (tanim.govde) {
    case 'buz': {
      ekle(new THREE.OctahedronGeometry(3.0, 0), malzeme(r, i, 0.25));
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        const d = ekle(new THREE.ConeGeometry(0.45, 2.6, 4), malzeme(0xe8fbff, i, 0.4), Math.cos(a) * 2.8, Math.sin(a) * 2.8, -0.4);
        d.rotation.z = a - Math.PI / 2;
      }
      return;
    }
    case 'kovan': {
      const k = ekle(new THREE.SphereGeometry(3.0, 14, 10), malzeme(r, i, 0.15)); k.scale.set(1, 0.85, 1);
      for (let n = 0; n < 14; n++) {
        const v = new THREE.Vector3(rastgele(-1, 1), rastgele(-1, 1), rastgele(0, 1)).normalize().multiplyScalar(2.7);
        ekle(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 6), malzeme(0xffdd33, i, 0.6), v.x, v.y * 0.85, v.z);
      }
      return;
    }
    case 'alev': {
      ekle(new THREE.SphereGeometry(3.0, 18, 12), malzeme(0xff7722, 0xff5500, 0.8, false));
      for (let n = 0; n < 10; n++) {
        const a = n / 10 * Math.PI * 2;
        const f = ekle(new THREE.ConeGeometry(0.6, 2.2, 6), malzeme(0xffcc33, 0xffaa00, 1.0), Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0);
        f.rotation.z = a - Math.PI / 2;
      }
      const p = parilti(0xff8833, 14); govde.add(p);
      return;
    }
    case 'goz': {
      ekle(new THREE.SphereGeometry(3.0, 20, 14), malzeme(0xf2e8ff, 0x442266, 0.2, false));
      const iris = ekle(new THREE.CircleGeometry(1.7, 24), new THREE.MeshBasicMaterial({ color: i }), 0, 0, 2.95);
      ekle(new THREE.CircleGeometry(0.8, 20), new THREE.MeshBasicMaterial({ color: 0x000000 }), 0, 0, 3.0);
      return;
    }
    case 'hurda': {
      for (let n = 0; n < 12; n++) {
        const m = ekle(new THREE.BoxGeometry(rastgele(1, 2.4), rastgele(1, 2.4), rastgele(1, 2.4)),
          malzeme([0x6b5a48, 0x556066, 0x7a4a30][n % 3], i, 0.08), rastgele(-2, 2), rastgele(-2, 2), rastgele(-1.2, 1.2));
        m.rotation.set(rastgele(0, 3), rastgele(0, 3), rastgele(0, 3));
      }
      return;
    }
    case 'firtina': {
      ekle(new THREE.TorusKnotGeometry(2.2, 0.55, 80, 10), malzeme(r, i, 0.5));
      [-1, 1].forEach((y) => {
        const k = ekle(new THREE.BoxGeometry(5.5, 0.15, 1.8), malzeme(0x4a6aff, i, 0.5), y * 4.2, 0.6, 0);
        k.rotation.z = -0.3 * y;
      });
      return;
    }
    case 'kristal': {
      ekle(new THREE.OctahedronGeometry(2.2, 0), malzeme(r, i, 0.5));
      for (let n = 0; n < 8; n++) {
        const a = n / 8 * Math.PI * 2;
        const b = ekle(new THREE.CylinderGeometry(0.18, 0.08, 4.2, 5), malzeme(0xd9b8ff, i, 0.3), Math.cos(a) * 2.6, Math.sin(a) * 2.6, -0.8);
        b.rotation.z = a - Math.PI / 2; b.rotation.x = 0.4;
      }
      return;
    }
    case 'robot': {
      ekle(new THREE.BoxGeometry(4.6, 3.6, 2.6), malzeme(r, i, 0.1));
      ekle(new THREE.BoxGeometry(2.0, 1.4, 1.6), malzeme(0x9aa8b6), 0, 2.6, 0);
      [-0.5, 0.5].forEach((x) => { const p = parilti(i, 1.2); p.position.set(x, 2.6, 0.9); govde.add(p); });
      [-1, 1].forEach((y) => ekle(new THREE.BoxGeometry(1.2, 3.4, 1.2), malzeme(0x5a6670), y * 3.0, -0.2, 0));
      return;
    }
    case 'imparator': {
      ekle(new THREE.DodecahedronGeometry(3.0, 0), malzeme(r, i, 0.2));
      const tac = ekle(new THREE.TorusGeometry(2.4, 0.3, 6, 24), malzeme(0xffd23a, 0xffaa00, 0.7), 0, 2.6, 0);
      tac.rotation.x = Math.PI / 2;
      for (let n = 0; n < 7; n++) {
        const a = n / 7 * Math.PI * 2;
        ekle(new THREE.ConeGeometry(0.3, 1.2, 4), malzeme(0xffd23a, 0xffaa00, 0.7), Math.cos(a) * 2.4, 3.2, Math.sin(a) * 2.4);
      }
      return;
    }
    default: { // kaya
      const geo = new THREE.IcosahedronGeometry(3.2, 1);
      const p = geo.attributes.position;
      for (let n = 0; n < p.count; n++) { const v = new THREE.Vector3().fromBufferAttribute(p, n); v.multiplyScalar(rastgele(0.85, 1.12)); p.setXYZ(n, v.x, v.y, v.z); }
      geo.computeVertexNormals();
      ekle(geo, malzeme(r, i, 0.15));
    }
  }
}
function bossParcasi(tanim) {
  const p = new THREE.Group();
  const t = tanim.govde;
  const geo = t === 'buz' || t === 'kristal' ? new THREE.OctahedronGeometry(1.0, 0)
    : t === 'robot' || t === 'hurda' ? new THREE.BoxGeometry(1.5, 1.5, 1.5)
    : t === 'kovan' ? new THREE.SphereGeometry(0.95, 10, 8)
    : t === 'goz' || t === 'imparator' ? new THREE.SphereGeometry(0.9, 14, 10)
    : new THREE.DodecahedronGeometry(1.0, 0);
  p.add(new THREE.Mesh(geo, malzeme(t === 'goz' ? 0xffffff : tanim.renk, tanim.isik, 0.4)));
  const nam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.4, 6), malzeme(0x444455));
  nam.rotation.x = Math.PI / 2; nam.position.z = 0.9; p.add(nam);
  const pp = parilti(tanim.isik, 1.8); pp.position.z = 1.4; p.add(pp);
  return p;
}
function bossParcalariKur(g, tanim, yaricap, aciEk) {
  const parcalar = [];
  for (let i = 0; i < tanim.parca; i++) {
    const a = (i / tanim.parca) * Math.PI * 2 + Math.PI / tanim.parca + aciEk;
    const p = bossParcasi(tanim);
    p.position.set(Math.cos(a) * yaricap, Math.sin(a) * yaricap, 0.8);
    g.add(p);
    parcalar.push({ grup: p, a });
  }
  return parcalar;
}
function bossModeli(tanim) {
  const g = new THREE.Group();
  const govde = new THREE.Group(); g.add(govde);
  bossGovdesi(tanim, govde);
  const halka = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.3, 8, 28), malzeme(0x555566, tanim.isik, 0.3));
  govde.add(halka); g.userData.halka = halka;
  const cekirdek = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), malzeme(0xffffff, tanim.isik, 1.2, false));
  cekirdek.position.z = 3.2; g.add(cekirdek);
  const cp = parilti(tanim.isik, 5); cp.position.z = 3.4; g.add(cp);
  g.userData.cekirdek = cekirdek; g.userData.cekirdekParilti = cp;
  return { grup: g, parcalar: bossParcalariKur(g, tanim, 3.9, 0) };
}

// =====================================================================
// Havuzlar: mermiler, parçacıklar, patlama parıltıları
// =====================================================================
const lazerGeo = new THREE.BoxGeometry(0.12, 0.12, 2.2);
const lazerMal = new THREE.MeshBasicMaterial({ color: 0x8ff4ff });
const lazerGucluMal = new THREE.MeshBasicMaterial({ color: 0xfff27a });
const fuzeGeo = new THREE.ConeGeometry(0.15, 0.8, 6);
const fuzeMal = new THREE.MeshBasicMaterial({ color: 0xff7755 });

function havuz(uret, sayi) {
  const liste = [];
  for (let i = 0; i < sayi; i++) { const n = uret(); n.aktif = false; n.nesne.visible = false; sahne.add(n.nesne); liste.push(n); }
  return {
    liste,
    al() { for (const n of liste) if (!n.aktif) { n.aktif = true; n.nesne.visible = true; return n; } return null; },
    birak(n) { n.aktif = false; n.nesne.visible = false; },
    hepsiniBirak() { for (const n of liste) { n.aktif = false; n.nesne.visible = false; } }
  };
}
const oyuncuMermileri = havuz(() => {
  const g = new THREE.Group();
  const m = new THREE.Mesh(lazerGeo, lazerMal); g.add(m);
  const p = parilti(0x55ddff, 0.9); g.add(p);
  return { nesne: g, govde: m, par: p };
}, 90);
const fuzeler = havuz(() => {
  const g = new THREE.Group();
  const m = new THREE.Mesh(fuzeGeo, fuzeMal); m.rotation.x = -Math.PI / 2; g.add(m);
  const p = parilti(0xff8844, 1.3); p.position.z = 0.5; g.add(p);
  return { nesne: g };
}, 16);
const dusmanMermileri = havuz(() => {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  g.add(c);
  const p = parilti(0xff5577, 1.6); g.add(p);
  return { nesne: g, par: p };
}, 140);

// Parçacıklar: tek bir nokta bulutu, renk siyaha sönerek kaybolur (toplamalı karışım)
const PARCACIK = 900;
const parGeo = new THREE.BufferGeometry();
const parKonum = new Float32Array(PARCACIK * 3), parRenk = new Float32Array(PARCACIK * 3);
parGeo.setAttribute('position', new THREE.BufferAttribute(parKonum, 3));
parGeo.setAttribute('color', new THREE.BufferAttribute(parRenk, 3));
const parcaciklar = new THREE.Points(parGeo, new THREE.PointsMaterial({
  size: 0.9, map: parlamaDoku, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
}));
parcaciklar.frustumCulled = false;
sahne.add(parcaciklar);
const parVeri = [];
for (let i = 0; i < PARCACIK; i++) { parVeri.push({ omur: 0, ilk: 1, vx: 0, vy: 0, vz: 0, r: 0, g: 0, b: 0 }); parKonum[i * 3 + 2] = 9999; }
let parSira = 0, parcacikCarpani = 1;
function parcacikSac(x, y, z, sayi, renk, hiz, omur = 0.8, yayilma = 1) {
  const c = new THREE.Color(renk);
  sayi = Math.round(sayi * parcacikCarpani);
  for (let k = 0; k < sayi; k++) {
    const i = parSira; parSira = (parSira + 1) % PARCACIK;
    const p = parVeri[i];
    const yon = new THREE.Vector3(rastgele(-1, 1), rastgele(-1, 1), rastgele(-1, 1) * yayilma).normalize().multiplyScalar(hiz * rastgele(0.3, 1));
    p.vx = yon.x; p.vy = yon.y; p.vz = yon.z;
    p.omur = p.ilk = omur * rastgele(0.6, 1.2);
    p.r = c.r; p.g = c.g; p.b = c.b;
    parKonum[i * 3] = x; parKonum[i * 3 + 1] = y; parKonum[i * 3 + 2] = z;
  }
}
const izKonum = new THREE.Vector3();
const izRenkTmp = new THREE.Color();
function motorIzi(x, y, z, renk) {
  if (parcacikCarpani < 0.7 && Math.random() < 0.5) return;
  const i = parSira; parSira = (parSira + 1) % PARCACIK;
  const p = parVeri[i];
  p.vx = rastgele(-0.25, 0.25); p.vy = rastgele(-0.25, 0.25); p.vz = rastgele(7, 10);
  p.omur = p.ilk = rastgele(0.2, 0.3);
  izRenkTmp.set(renk); p.r = izRenkTmp.r; p.g = izRenkTmp.g; p.b = izRenkTmp.b;
  parKonum[i * 3] = x + rastgele(-0.06, 0.06); parKonum[i * 3 + 1] = y + rastgele(-0.06, 0.06); parKonum[i * 3 + 2] = z;
}
function parcacikIlerle(dt) {
  for (let i = 0; i < PARCACIK; i++) {
    const p = parVeri[i];
    if (p.omur <= 0) continue;
    p.omur -= dt;
    const o = Math.max(0, p.omur / p.ilk);
    parKonum[i * 3] += p.vx * dt; parKonum[i * 3 + 1] += p.vy * dt; parKonum[i * 3 + 2] += p.vz * dt;
    p.vx *= 0.97; p.vy *= 0.97; p.vz *= 0.97;
    parRenk[i * 3] = p.r * o; parRenk[i * 3 + 1] = p.g * o; parRenk[i * 3 + 2] = p.b * o;
    if (p.omur <= 0) parKonum[i * 3 + 2] = 9999;
  }
  parGeo.attributes.position.needsUpdate = true;
  parGeo.attributes.color.needsUpdate = true;
}
const patlamalar = havuz(() => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: parlamaDoku, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  return { nesne: s, t: 0, sure: 0.5, boy: 4 };
}, 20);
const halkaDoku = tuvalDoku(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 30, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.72, 'rgba(255,255,255,0.0)');
  r.addColorStop(0.86, 'rgba(255,255,255,0.9)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
const sokDalgalari = havuz(() => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halkaDoku, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  return { nesne: s, t: 0, sure: 0.5, boy: 4 };
}, 14);
function sokDalgasi(x, y, z, boy, renk) {
  const p = sokDalgalari.al(); if (!p) return;
  p.nesne.position.set(x, y, z); p.t = 0; p.sure = 0.45 + boy * 0.05; p.boy = boy;
  p.nesne.material.color.set(renk).lerp(new THREE.Color(0xffffff), 0.4); p.nesne.material.opacity = 1; p.nesne.scale.set(0.1, 0.1, 1);
}
function patlama(x, y, z, boy, renk, parcacik = 40) {
  if (boy >= 2.5) sokDalgasi(x, y, z, boy, renk);
  const p = patlamalar.al();
  if (p) {
    p.nesne.position.set(x, y, z); p.t = 0; p.sure = 0.35 + boy * 0.06; p.boy = boy;
    p.nesne.material.color.set(renk); p.nesne.material.opacity = 1; p.nesne.scale.set(0.1, 0.1, 1);
  }
  parcacikSac(x, y, z, parcacik, renk, 6 + boy * 2.5, 0.7 + boy * 0.06);
  parcacikSac(x, y, z, parcacik * 0.5, 0xffffff, 3 + boy, 0.4);
}

// =====================================================================
// Oyun durumu
// =====================================================================
let ekran = 'menu';
let oyun = null;
let gemiModeli = oyuncuModeli();
gemiModeli.scale.setScalar(0.62);
gemiModeli.visible = false;
sahne.add(gemiModeli);
function gemiKur(tip) {
  sahne.remove(gemiModeli);
  gemiModeli.traverse((n) => { if (n.geometry) n.geometry.dispose(); });
  gemiModeli = oyuncuModeli(tip);
  gemiModeli.scale.setScalar(0.62);
  sahne.add(gemiModeli);
}
const dunya = new THREE.Group(); // düşmanlar, kutular, boss bu grupta
sahne.add(dunya);

function zorlukAyari(profil) {
  return profil === 'kucuk'
    ? { can: 7, bomba: 4, mermiHiz: 15, atesCarpan: 0.55, dusmanCan: 0.7, siklik: 1.45, kutuIhtimal: 0.2, nisan: true, bossCan: 0.6, saldiriBekle: 1.5, cekim: 9, yaricapEk: 0.5, dokunulmaz: 3.0 }
    : { can: 4, bomba: 3, mermiHiz: 24, atesCarpan: 1.0, dusmanCan: 1.0, siklik: 1.0, kutuIhtimal: 0.12, nisan: false, bossCan: 1.0, saldiriBekle: 1.0, cekim: 5, yaricapEk: 0.15, dokunulmaz: 2.2 };
}

function oyunBaslat(profil, bolumNo, sonsuz = false) {
  temizle();
  const z = zorlukAyari(profil);
  const pr = kayit[profil];
  const gemiTip = GEMILER[pr.gemi] ? pr.gemi : 'akinci';
  const gt = GEMILER[gemiTip];
  const lv = (id) => gelisimSeviye(profil, id);
  const no = sonsuz ? 1 : bolumNo;
  oyun = {
    profil, z, sonsuz, gemiTip,
    bolumNo: no,
    b: BOLUMLER[no - 1],
    can: Math.max(1, z.can + gt.can + lv('zirh')), bomba: z.bomba + lv('bomba'), puan: 0, vurulma: 0,
    gemi: { x: 0, y: -0.5, vx: 0, vy: 0, dokunulmaz: 2.0, kalkan: Math.max(gt.kalkan, lv('kalkan') >= 3 ? 6 : 0) },
    silah: gt.silah, silahSeviye: 1, fuze: 0, baslangicSilah: gt.silah,
    hasar: 1 + 0.2 * lv('lazer'),
    atesAraligi: (profil === 'kucuk' ? 0.15 : 0.17) / (gt.atesHiz * (1 + 0.12 * lv('atis'))),
    gemiHiz: gt.hiz,
    kalkanSure: 12 + 4 * lv('kalkan'),
    fuzeSure: lv('fuze') >= 1 ? 24 : 14,
    fuzeAralik: lv('fuze') >= 2 ? 0.6 : 0.9,
    kaliciFuze: lv('fuze') >= 3,
    cekim: z.cekim + 3 * lv('miknatis'),
    atesSayac: 0, fuzeSayac: 0,
    t: 0, dogmaSayac: 2.5, dizilisSayac: 9, kutuSayac: 18,
    duvarSayac: 10, simsekSayac: 8,
    dusmanlar: [], kutular: [], altinlar: [], duvarlar: [], boss: null, bossGeldi: false,
    lazerler: [], bitti: false, durdu: false,
    sarsinti: 0, hiz: 1, sonsuzSeviye: 1, sonsuzBossSayac: 95,
    yakinUyari: 0, durumSayac: 0, kazanilan: 0, oldurulen: 0, altinSesSayac: 0
  };
  gemiKur(gemiTip);
  arkaPlanKur(oyun.b);
  gemiModeli.visible = true;
  gemiModeli.position.set(0, -0.5, 0);
  ekran = 'oyun';
  menuKapat();
  $('hud').style.display = 'flex'; $('ilerleme').style.display = sonsuz ? 'none' : 'block';
  hudGuncelle();
  muzikCal(oyun.b.muzik);
  motorBaslat();
  const ad = sonsuz ? 'Sonsuz mod' : 'Bölüm ' + oyun.bolumNo + ': ' + oyun.b.ad;
  buyukMesaj(sonsuz ? 'SONSUZ MOD' : 'BÖLÜM ' + oyun.bolumNo, sonsuz ? 'Ne kadar dayanabilirsin?' : oyun.b.ad, 3);
  let soz = ad + '. ' + gt.ad + ' gemisiyle. ' + oyun.can + ' canın, ' + oyun.bomba + ' bomban var.';
  if (!sonsuz && oyun.b.ipucu) soz += ' ' + oyun.b.ipucu;
  else if (!sonsuz && no === 1) soz += ' Yön tuşlarıyla gemiyi yönet, ateş kendiliğinden. Tamam tuşu bomba atar. Düşmanlardan düşen altınları topla, hangarda gemini geliştir.';
  soyle(soz, true, true);
}

function temizle() {
  for (const d of (oyun ? oyun.dusmanlar : [])) { dunya.remove(d.grup); if (d.nisanCizgi) sahne.remove(d.nisanCizgi); }
  for (const k of (oyun ? oyun.kutular : [])) dunya.remove(k.grup);
  for (const k of (oyun ? oyun.altinlar : [])) dunya.remove(k.grup);
  for (const k of (oyun ? oyun.duvarlar : [])) { dunya.remove(k.grup); k.grup.traverse((n) => { if (n.geometry) n.geometry.dispose(); }); }
  if (oyun && oyun.boss) dunya.remove(oyun.boss.grup);
  if (oyun) for (const l of oyun.lazerler) sahne.remove(l.mesh);
  while (dunya.children.length) dunya.remove(dunya.children[0]);
  oyuncuMermileri.hepsiniBirak(); dusmanMermileri.hepsiniBirak(); fuzeler.hepsiniBirak(); patlamalar.hepsiniBirak();
  for (let i = 0; i < PARCACIK; i++) { parVeri[i].omur = 0; parKonum[i * 3 + 2] = 9999; }
  $('bossBar').style.display = 'none';
}

// --- Düşman doğurma ---
function dusmanEkle(tur, x, y, z, ek = {}) {
  const t = TURLER[tur];
  const b = oyun.b;
  const grup = dusmanModeli(tur, b.renk);
  if (tur === 'kaya') { const s = ek.boy || rastgele(0.9, 1.7); grup.scale.setScalar(s); ek.boy = s; }
  grup.position.set(x, y, z);
  dunya.add(grup);
  const bolumCarpan = oyun.sonsuz ? 1 + oyun.sonsuzSeviye * 0.15 : (oyun.bolumNo <= 10 ? 1 + (oyun.bolumNo - 1) * 0.1 : 1.9 + (oyun.bolumNo - 10) * 0.04);
  const can = Math.max(1, Math.round(t.can * oyun.z.dusmanCan * (ek.boy ? ek.boy : 1) * bolumCarpan));
  const d = {
    tur, grup, x, y, z, can, maxCan: can, r: t.r * (ek.boy || 1),
    hiz: t.hiz * (ek.hizCarpan || 1) * oyun.hiz,
    t: rastgele(0, 6), atesSayac: t.ates ? rastgele(1, t.ates / oyun.z.atesCarpan) : 0,
    ox: x, oy: y, dalgaGenlik: ek.genlik || 0, dalgaHiz: ek.dalgaHiz || 2,
    donus: new THREE.Vector3(rastgele(-1, 1), rastgele(-1, 1), rastgele(-1, 1)),
    hedefKilit: false, vurulduSayac: 0,
    durum: 'gel', durumT: 0, isinSayac: rastgele(1, 2), yavruSayac: 2
  };
  oyun.dusmanlar.push(d);
  if (oyun.dusmanlar.length < 6 || Math.random() < 0.3) cal('gelis', { vol: 0.6, konum: { x, y, z: Math.max(z, -60) } });
  return d;
}
function rastgeleDusman() {
  const tur = agirlikliSec(oyun.b.turler);
  const x = rastgele(-7, 7), y = rastgele(-4, 4);
  dusmanEkle(tur, x, y, -170);
}
function dizilis() {
  const tur = Math.random() < 0.6 ? 'dalga' : 'avci';
  const tip = tamSayi(0, 3);
  const z0 = -170;
  if (tip === 0) { // yatay sıra
    for (let i = 0; i < 5; i++) dusmanEkle(tur, -6 + i * 3, rastgele(-2, 2), z0 - i * 4);
  } else if (tip === 1) { // V
    for (let i = 0; i < 5; i++) dusmanEkle(tur, (i - 2) * 2.6, Math.abs(i - 2) * 1.4 - 1, z0 - Math.abs(i - 2) * 5);
  } else if (tip === 2) { // yılan
    const y = rastgele(-2, 2);
    for (let i = 0; i < 6; i++) dusmanEkle('dalga', 0, y, z0 - i * 6, { genlik: 5, dalgaHiz: 1.6 });
  } else { // çember
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; dusmanEkle(tur, Math.cos(a) * 4, Math.sin(a) * 2.6, z0); }
  }
}
function kutuEkle(x, y, z, tur) {
  if (!tur) {
    const tablo = { cift: 3, yayilim: 2, fuze: 2, kalkan: 2, bomba: 1.5, can: oyun.can < 3 ? 2 : 0.8 };
    if (oyun.silah === 'yayilim') tablo.yayilim = 0.6;
    tur = agirlikliSec(tablo);
  }
  const grup = gucModeli(tur);
  grup.position.set(x, y, z);
  dunya.add(grup);
  oyun.kutular.push({ tur, grup, x, y, z });
}

// --- Oyuncu atışı ---
function ates(dt) {
  const g = oyun.gemi;
  oyun.atesSayac -= dt;
  if (oyun.atesSayac <= 0) {
    oyun.atesSayac = oyun.atesAraligi;
    const desen = oyun.silah === 'tek' ? [[0, 0]] : oyun.silah === 'cift' ? [[-0.55, 0], [0.55, 0]] :
      oyun.silahSeviye >= 2 ? [[0, 0], [-0.3, -0.12], [0.3, 0.12], [-0.6, -0.24], [0.6, 0.24]] : [[0, 0], [-0.3, -0.12], [0.3, 0.12]];
    for (const [dx, aci] of desen) {
      const m = oyuncuMermileri.al();
      if (!m) break;
      m.x = g.x + dx; m.y = g.y; m.z = -1.4; m.vx = aci * 30; m.vy = 0;
      m.guclu = oyun.silah !== 'tek';
      m.govde.material = m.guclu ? lazerGucluMal : lazerMal;
      m.par.material.color.set(m.guclu ? 0xffe066 : 0x55ddff);
      m.nesne.position.set(m.x, m.y, m.z);
    }
    cal(oyun.silah === 'tek' ? 'lazer' : 'lazer_guclu', { vol: 0.35, oran: rastgele(0.95, 1.05) });
  }
  if (oyun.fuze > 0 || oyun.kaliciFuze) {
    const vardi = oyun.fuze > 0;
    if (vardi) oyun.fuze -= dt;
    oyun.fuzeSayac -= dt;
    if (oyun.fuzeSayac <= 0) {
      oyun.fuzeSayac = vardi ? oyun.fuzeAralik : 1.6;
      for (const yan of [-1, 1]) {
        const f = fuzeler.al(); if (!f) break;
        f.x = g.x + yan * 1.3; f.y = g.y; f.z = -0.5; f.vx = yan * 6; f.vy = 4; f.vz = -20; f.hedef = null; f.omur = 4;
        f.nesne.position.set(f.x, f.y, f.z);
      }
      cal('fuze', { vol: 0.5 });
    }
    if (vardi && oyun.fuze <= 0) { soyle('Füze takviyesi bitti.', false); hudGuncelle(); }
  }
}

function enYakinHedef(x, y, z, menzilXY) {
  let en = null, ed = Infinity;
  for (const d of oyun.dusmanlar) {
    if (d.z > z || d.z < -150) continue;
    const dx = d.x - x, dy = d.y - y, dd = dx * dx + dy * dy;
    if (menzilXY && dd > menzilXY * menzilXY) continue;
    const skor = dd + (z - d.z) * 0.2;
    if (skor < ed) { ed = skor; en = d; }
  }
  if (oyun.boss && oyun.boss.hazir) {
    const hb = bossHedefi();
    if (hb) {
      const dx = hb.x - x, dy = hb.y - y, dd = dx * dx + dy * dy;
      if (!menzilXY || dd < menzilXY * menzilXY * 4) { const skor = dd + 4; if (skor < ed) { en = hb; } }
    }
  }
  return en;
}

function mermiIlerle(dt) {
  for (const m of oyuncuMermileri.liste) {
    if (!m.aktif) continue;
    const zEski = m.z;
    m.z -= 95 * dt;
    if (oyun.z.nisan) {
      const h = enYakinHedef(m.x, m.y, m.z, 3.2);
      if (h) { m.x += sinirla(h.x - m.x, -1, 1) * 9 * dt; m.y += sinirla(h.y - m.y, -1, 1) * 9 * dt; }
    }
    m.x += m.vx * dt; m.y += m.vy * dt;
    m.nesne.position.set(m.x, m.y, m.z);
    if (m.z < -175) { oyuncuMermileri.birak(m); continue; }
    if (oyun.duvarlar.length && duvardaDurur(m.x, m.y, m.z, zEski)) { parcacikSac(m.x, m.y, m.z, 4, 0xffaa66, 4, 0.2); oyuncuMermileri.birak(m); continue; }
    // düşmanlara çarpma (bu karedeki yol boyunca)
    let vurdu = false;
    for (const d of oyun.dusmanlar) {
      if (d.z > zEski + 1 || d.z < m.z - 1.5) continue;
      const dx = d.x - m.x, dy = d.y - m.y, r = d.r + 0.25 + oyun.z.yaricapEk;
      if (dx * dx + dy * dy < r * r) { dusmanVur(d, m.guclu ? 1.4 : 1); vurdu = true; break; }
    }
    if (!vurdu && oyun.boss) vurdu = bossMermiDenetle(m.x, m.y, m.z, zEski, m.guclu ? 1.4 : 1);
    if (vurdu) { parcacikSac(m.x, m.y, m.z, 5, 0xaaffff, 5, 0.25); oyuncuMermileri.birak(m); }
  }
  for (const f of fuzeler.liste) {
    if (!f.aktif) continue;
    f.omur -= dt;
    if (!f.hedef || (f.hedef.can !== undefined && f.hedef.can <= 0)) f.hedef = enYakinHedef(f.x, f.y, f.z, 0);
    if (f.hedef) {
      const hx = f.hedef.x, hy = f.hedef.y, hz = f.hedef.z;
      const v = new THREE.Vector3(hx - f.x, hy - f.y, hz - f.z).normalize().multiplyScalar(48);
      f.vx += (v.x - f.vx) * 4 * dt; f.vy += (v.y - f.vy) * 4 * dt; f.vz += (v.z - f.vz) * 4 * dt;
    } else { f.vz -= 30 * dt; }
    f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt;
    f.nesne.position.set(f.x, f.y, f.z);
    f.nesne.lookAt(f.x + f.vx, f.y + f.vy, f.z + f.vz);
    if (Math.random() < 0.6) parcacikSac(f.x, f.y, f.z, 1, 0xff9955, 1, 0.35);
    let vurdu = false;
    for (const d of oyun.dusmanlar) {
      const dx = d.x - f.x, dy = d.y - f.y, dz = d.z - f.z, r = d.r + 0.6;
      if (dx * dx + dy * dy + dz * dz < r * r) { dusmanVur(d, 3); vurdu = true; break; }
    }
    if (!vurdu && oyun.boss) vurdu = bossMermiDenetle(f.x, f.y, f.z, f.z + 1, 3);
    if (vurdu) { patlama(f.x, f.y, f.z, 2, 0xff8844, 18); cal('patlama_kucuk', { vol: 0.6, konum: f }); }
    if (vurdu || f.omur <= 0 || f.z < -180) fuzeler.birak(f);
  }
  // düşman mermileri
  const g = oyun.gemi;
  for (const m of dusmanMermileri.liste) {
    if (!m.aktif) continue;
    const zEski = m.z;
    m.x += m.vx * dt; m.y += m.vy * dt; m.z += m.vz * dt;
    m.nesne.position.set(m.x, m.y, m.z);
    if (m.z > 8 || Math.abs(m.x) > 40 || Math.abs(m.y) > 30) { dusmanMermileri.birak(m); continue; }
    if (zEski < 0.6 && m.z >= -0.6 || (zEski <= 0 && m.z >= 0)) {
      const dx = m.x - g.x, dy = m.y - g.y;
      if (dx * dx + dy * dy < 0.75 * 0.75) { dusmanMermileri.birak(m); oyuncuVuruldu(); continue; }
      if (dx * dx + dy * dy < 2.2 * 2.2 && !m.yakinSes) { m.yakinSes = true; }
    }
  }
}

function dusmanAtes(d, hedefX, hedefY, hiz, renk = 0xff5577, adet = 1, yayilim = 0) {
  const g = oyun.gemi;
  for (let i = 0; i < adet; i++) {
    const m = dusmanMermileri.al(); if (!m) return;
    m.x = d.x; m.y = d.y; m.z = d.z + 1;
    const ofs = adet > 1 ? (i - (adet - 1) / 2) * yayilim : 0;
    const v = new THREE.Vector3((hedefX === undefined ? g.x : hedefX) + ofs - m.x, (hedefY === undefined ? g.y : hedefY) - m.y, -m.z).normalize().multiplyScalar(hiz);
    m.vx = v.x; m.vy = v.y; m.vz = v.z; m.yakinSes = false;
    m.par.material.color.set(renk);
    m.nesne.position.set(m.x, m.y, m.z);
  }
}

function dusmanVur(d, guc) {
  d.can -= guc * oyun.hasar;
  d.vurulduSayac = 0.08;
  if (d.can <= 0) dusmanOldu(d, true);
  else cal('isabet', { vol: 0.35, konum: d });
}
function dusmanOldu(d, puanli) {
  const i = oyun.dusmanlar.indexOf(d);
  if (i < 0) return;
  oyun.dusmanlar.splice(i, 1);
  dunya.remove(d.grup);
  const renk = d.tur === 'kaya' ? (oyun.b.renk.kaya || 0xaa8866) : oyun.b.renk.isik;
  const buyuk = d.tur === 'tank' || d.tur === 'yuva' || (d.tur === 'kaya' && d.r > 2);
  if (d.nisanCizgi) { sahne.remove(d.nisanCizgi); d.nisanCizgi.geometry.dispose(); d.nisanCizgi = null; }
  patlama(d.x, d.y, d.z, buyuk ? 5 : 3, renk, buyuk ? 70 : 40);
  cal(d.tur === 'kaya' ? 'kaya_kirilma' : buyuk ? 'patlama_buyuk' : 'patlama_kucuk', { vol: 0.8, konum: d, oran: rastgele(0.9, 1.1) });
  if (!puanli) return;
  oyun.puan += TURLER[d.tur].puan;
  oyun.oldurulen++;
  altinDusur(d.x, d.y, d.z, Math.max(5, Math.round(TURLER[d.tur].puan / 10)));
  if (d.tur === 'bolucu') { // üç küçük sineğe bölünür
    cal('bolunme', { vol: 0.9, konum: d });
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; dusmanEkle('sinek', d.x + Math.cos(a) * 1.2, d.y + Math.sin(a) * 1.2, d.z - 1); }
  }
  if (d.tur === 'mayin') { // mayın patlayınca çevresine saçılır
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; dusmanMermiYon(d, Math.cos(a) * 6, Math.sin(a) * 6, 10); }
  }
  if (d.tur === 'kaya' && d.r > 1.9) { // büyük kaya ikiye bölünür
    for (let k = 0; k < 2; k++) dusmanEkle('kaya', d.x + (k ? 1 : -1), d.y + rastgele(-0.5, 0.5), d.z, { boy: 0.8 });
  }
  if (Math.random() < oyun.z.kutuIhtimal * (d.tur === 'tank' ? 3 : 1)) kutuEkle(d.x, d.y, d.z);
  hudGuncelle();
}
function dusmanMermiYon(d, vx, vy, vz) {
  const m = dusmanMermileri.al(); if (!m) return;
  m.x = d.x; m.y = d.y; m.z = d.z; m.vx = vx; m.vy = vy; m.vz = vz;
  m.par.material.color.set(0xff3333); m.nesne.position.set(m.x, m.y, m.z);
}

function dusmanIlerle(dt) {
  const g = oyun.gemi;
  for (let i = oyun.dusmanlar.length - 1; i >= 0; i--) {
    const d = oyun.dusmanlar[i];
    d.t += dt;
    d.z += d.hiz * dt;
    if (d.tur === 'dalga') {
      const gen = d.dalgaGenlik || 2.5;
      d.x = d.ox + Math.sin(d.t * d.dalgaHiz) * gen;
      d.y = d.oy + Math.cos(d.t * d.dalgaHiz * 0.7) * 1.2;
      d.grup.rotation.z += dt * 4;
    } else if (d.tur === 'avci') {
      d.x = d.ox + Math.sin(d.t * 1.3) * 1.5;
      d.grup.rotation.z = Math.sin(d.t * 1.3) * 0.5;
    } else if (d.tur === 'kamikaze') {
      if (d.z > -70 && !d.hedefKilit) { d.hedefKilit = true; d.hx = g.x; d.hy = g.y; cal('gelis', { vol: 0.9, konum: d, oran: 1.4 }); }
      if (d.hedefKilit) { d.x += (d.hx - d.x) * 1.6 * dt; d.y += (d.hy - d.y) * 1.6 * dt; d.hiz = Math.min(d.hiz + 30 * dt, 55 * oyun.hiz); }
      d.grup.rotation.z += dt * 6;
    } else if (d.tur === 'mayin') {
      d.grup.rotation.y += dt; d.grup.rotation.x += dt * 0.6;
      if (d.grup.userData.yanip) d.grup.userData.yanip.material.opacity = 0.4 + 0.6 * (Math.sin(d.t * 8) > 0 ? 1 : 0);
      // yakına gelince patlar
      if (d.z > -3 && d.z < 3) { const dx = d.x - g.x, dy = d.y - g.y; if (dx * dx + dy * dy < 9) { dusmanOldu(d, false); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; dusmanMermiYon(d, Math.cos(a) * 5, Math.sin(a) * 5, 6); } continue; } }
    } else if (d.tur === 'kaya') {
      d.grup.rotation.x += d.donus.x * dt; d.grup.rotation.y += d.donus.y * dt;
    } else if (d.tur === 'tank') {
      d.x += (g.x - d.x) * 0.15 * dt;
    } else if (d.tur === 'bolucu') {
      d.x = d.ox + Math.sin(d.t * 0.9) * 2; d.grup.rotation.z += dt * 1.5; d.grup.rotation.y += dt;
    } else if (d.tur === 'sinek') {
      if (d.z > -80) { const ck = oyun.profil === 'kucuk' ? 0.4 : 0.6; d.x += (g.x - d.x) * ck * dt + Math.sin(d.t * 9) * 3 * dt; d.y += (g.y - d.y) * ck * dt + Math.cos(d.t * 7) * 3 * dt; }
      d.grup.rotation.y += dt * 10;
      if (!d.sesli && d.z > -40) { d.sesli = true; if (Math.random() < 0.4) cal('sinek', { vol: 0.5, konum: d }); }
    } else if (d.tur === 'yuva') {
      d.grup.rotation.z += dt * 0.4;
      d.x += (g.x * 0.5 - d.x) * 0.1 * dt;
      if (d.z > -150 && d.z < -25) {
        d.yavruSayac -= dt;
        if (d.yavruSayac <= 0) {
          d.yavruSayac = oyun.profil === 'kucuk' ? 4.2 : 3.0;
          if (oyun.dusmanlar.filter((e) => e.tur === 'sinek').length < 8) {
            const a = rastgele(0, Math.PI * 2);
            dusmanEkle('sinek', d.x + Math.cos(a) * 2, d.y + Math.sin(a) * 2, d.z + 1);
          }
        }
      }
    } else if (d.tur === 'keskin') {
      const sarj = oyun.profil === 'kucuk' ? 2.2 : 1.5;
      if (d.durum === 'gel' && d.z > -65) {
        d.durum = 'nisan'; d.durumT = 0; d.hiz = 0; d.hx = g.x; d.hy = g.y;
        cal('keskin_sarj', { vol: 0.9, konum: d });
        const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        d.nisanCizgi = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xff2233, transparent: true, opacity: 0.8 }));
        d.nisanCizgi.frustumCulled = false;
        sahne.add(d.nisanCizgi);
      } else if (d.durum === 'nisan') {
        d.durumT += dt;
        if (d.durumT < sarj * 0.7) { d.hx += (g.x - d.hx) * 4 * dt; d.hy += (g.y - d.hy) * 4 * dt; }
        const pos = d.nisanCizgi.geometry.attributes.position;
        pos.setXYZ(0, d.x, d.y, d.z + 2.5); pos.setXYZ(1, d.hx, d.hy, 6); pos.needsUpdate = true;
        d.nisanCizgi.material.opacity = 0.3 + 0.6 * Math.abs(Math.sin(d.durumT * (d.durumT > sarj * 0.7 ? 30 : 8)));
        if (d.grup.userData.goz) { const s2 = 1 + d.durumT * 1.2; d.grup.userData.goz.scale.set(s2, s2, 1); }
        if (d.durumT >= sarj) {
          dusmanAtes({ x: d.x, y: d.y, z: d.z + 2 }, d.hx, d.hy, oyun.z.mermiHiz * 2.2, 0xff2233);
          cal('lazer_guclu', { vol: 0.9, konum: d, oran: 0.7 });
          sahne.remove(d.nisanCizgi); d.nisanCizgi.geometry.dispose(); d.nisanCizgi = null;
          d.durum = 'git'; d.hiz = 32 * oyun.hiz;
        }
      }
    } else if (d.tur === 'isinlanan') {
      d.grup.rotation.x += dt * 2; d.grup.rotation.y += dt * 3;
      if (d.z > -120 && d.z < -15) {
        d.isinSayac -= dt;
        if (d.isinSayac <= 0) {
          d.isinSayac = rastgele(1.3, 2.0);
          parcacikSac(d.x, d.y, d.z, 20, 0x66eeff, 5, 0.4);
          d.x = rastgele(-7, 7); d.y = rastgele(-4, 4);
          parcacikSac(d.x, d.y, d.z, 20, 0x66eeff, 5, 0.4);
          cal('isinlanma', { vol: 0.6, konum: d });
        }
      }
    }
    d.grup.position.set(d.x, d.y, d.z);
    // vurulunca kısa parlama
    if (d.vurulduSayac > 0) { d.vurulduSayac -= dt; d.grup.scale.setScalar((d.tur === 'kaya' ? 1 : 1) * (1 + d.vurulduSayac * 1.5) * (d.tur === 'kaya' ? d.r / TURLER.kaya.r : 1)); }
    else if (d.tur !== 'kaya') d.grup.scale.setScalar(1);
    // ateş
    const tt = TURLER[d.tur];
    if (tt.ates && d.z > -110 && d.z < -18) {
      d.atesSayac -= dt;
      if (d.atesSayac <= 0) {
        d.atesSayac = tt.ates / oyun.z.atesCarpan * rastgele(0.8, 1.3);
        dusmanAtes(d, undefined, undefined, oyun.z.mermiHiz * (oyun.sonsuz ? 1 + oyun.sonsuzSeviye * 0.05 : 1), oyun.b.renk.isik, tt.yayilim || 1, 1.6);
        cal('dusman_ates', { vol: 0.5, konum: d });
      }
    }
    // gemiye çarpma
    if (d.z > -1.2 && d.z < 1.2) {
      const dx = d.x - g.x, dy = d.y - g.y, r = d.r * 0.8 + 0.7;
      if (dx * dx + dy * dy < r * r) { dusmanOldu(d, false); oyuncuVuruldu(); continue; }
    }
    if (d.z > 8) {
      oyun.dusmanlar.splice(i, 1); dunya.remove(d.grup);
      if (d.nisanCizgi) { sahne.remove(d.nisanCizgi); d.nisanCizgi.geometry.dispose(); d.nisanCizgi = null; }
    }
  }
}

// --- Altınlar ---
const altinGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.12, 14);
const altinMal = new THREE.MeshLambertMaterial({ color: 0xffcc33, emissive: 0xaa7700, emissiveIntensity: 0.6 });
function altinDusur(x, y, z, deger) {
  if (!oyun || oyun.altinlar.length > 40) return;
  const g = new THREE.Group();
  const m = new THREE.Mesh(altinGeo, altinMal); m.rotation.x = Math.PI / 2; g.add(m);
  const p = parilti(0xffcc33, 1.4); g.add(p);
  g.position.set(x, y, z);
  dunya.add(g);
  oyun.altinlar.push({ grup: g, x, y, z, deger: Math.round(deger * (oyun.profil === 'kucuk' ? 1.25 : 1)) });
}
function altinIlerle(dt) {
  const g = oyun.gemi;
  oyun.altinSesSayac -= dt;
  for (let i = oyun.altinlar.length - 1; i >= 0; i--) {
    const a = oyun.altinlar[i];
    a.z += 16 * dt * oyun.hiz;
    const dx = g.x - a.x, dy = g.y - a.y;
    if (a.z > -35 && Math.sqrt(dx * dx + dy * dy) < oyun.cekim + 2) {
      a.x += dx * 3.5 * dt; a.y += dy * 3.5 * dt;
      if (a.z > -8) a.z += 30 * dt;
    }
    a.grup.position.set(a.x, a.y, a.z);
    a.grup.rotation.y += dt * 5;
    if (a.z > -1.5 && a.z < 1.5 && dx * dx + dy * dy < 2.6 * 2.6) {
      oyun.kazanilan += a.deger;
      if (oyun.altinSesSayac <= 0) { cal('altin', { vol: 0.45, oran: rastgele(0.95, 1.1) }); oyun.altinSesSayac = 0.07; }
      oyun.altinlar.splice(i, 1); dunya.remove(a.grup);
      hudGuncelle();
      continue;
    }
    if (a.z > 8) { oyun.altinlar.splice(i, 1); dunya.remove(a.grup); }
  }
}

// --- Delikli duvarlar ---
function yonAdi(dx, dy) {
  const yatay = dx > 1.2 ? 'sağda' : dx < -1.2 ? 'solda' : '';
  const dikey = dy > 1.0 ? 'yukarıda' : dy < -1.0 ? 'aşağıda' : '';
  if (!yatay && !dikey) return 'tam önünde';
  return [yatay, dikey].filter(Boolean).join(' ');
}
function duvarEkle() {
  const kucuk = oyun.profil === 'kucuk';
  const w = kucuk ? 6.2 : 4.8, h = kucuk ? 4.8 : 3.8;
  const hx = rastgele(-5.5, 5.5), hy = rastgele(-2.6, 2.6);
  const grup = duvarModeli(hx, hy, w, h, oyun.b.renk);
  const z = -175;
  grup.position.z = z;
  dunya.add(grup);
  oyun.duvarlar.push({ grup, z, hx, hy, w, h, ping: 0, gecildi: false, soylendi: false });
  cal('duvar_uyari', { vol: 0.9 });
  buyukMesaj('DUVAR!', 'Boşluktan geç', 2, true);
}
function duvarIcinde(d, x, y, pay = 0) {
  return Math.abs(x - d.hx) < d.w / 2 - pay && Math.abs(y - d.hy) < d.h / 2 - pay;
}
function duvarIlerle(dt) {
  const g = oyun.gemi;
  for (let i = oyun.duvarlar.length - 1; i >= 0; i--) {
    const d = oyun.duvarlar[i];
    const zEski = d.z;
    d.z += 20 * dt * oyun.hiz;
    d.grup.position.z = d.z;
    if (!d.soylendi && d.z > -150) { d.soylendi = true; soyle('Duvar geliyor! Boşluk ' + yonAdi(d.hx - g.x, d.hy - g.y) + '.', true, true); }
    // boşluktan gelen yön sesi: içindeysen çift ince zil
    d.ping -= dt;
    if (d.z < -2 && d.ping <= 0 && Ses.ac && kayit.efekt) {
      const icinde = duvarIcinde(d, g.x, g.y, 0.6);
      const yakin = d.z > -60;
      d.ping = icinde ? 0.55 : yakin ? 0.28 : 0.45;
      const h = konumluCikis({ x: d.hx, y: d.hy, z: Math.max(d.z, -30) });
      ton(h, icinde ? 1760 : 1046, 0.07, 'sine', 0.22);
      if (icinde) ton(h, 2349, 0.07, 'sine', 0.18, 0.08);
    }
    // ortadan geçiş anı
    if (!d.gecildi && zEski < 0 && d.z >= 0) {
      d.gecildi = true;
      if (duvarIcinde(d, g.x, g.y, 0.55)) {
        cal('duvar_gecti', { vol: 0.9 }); oyun.duvarGecis = (oyun.duvarGecis || 0) + 1;
        oyun.puan += 200; altinDusur(g.x, g.y, -3, 20);
        soyle('Harika geçtin!', true);
      } else {
        oyun.duvarCarpma = (oyun.duvarCarpma || 0) + 1;
        oyuncuVuruldu();
        oyun.sarsinti = Math.max(oyun.sarsinti, 0.8);
        g.x = d.hx; g.y = d.hy; g.vx = 0; g.vy = 0;
      }
    }
    if (d.z > 10) { oyun.duvarlar.splice(i, 1); dunya.remove(d.grup); d.grup.traverse((n) => { if (n.geometry) n.geometry.dispose(); }); }
  }
}
function duvardaDurur(x, y, z, zEski) {
  for (const d of oyun.duvarlar) if (zEski >= d.z && z <= d.z && !duvarIcinde(d, x, y)) return true;
  return false;
}

function kutuIlerle(dt) {
  const g = oyun.gemi;
  for (let i = oyun.kutular.length - 1; i >= 0; i--) {
    const k = oyun.kutular[i];
    k.z += 14 * dt * oyun.hiz;
    // yaklaşınca gemiye doğru çekilir
    if (k.z > -25) {
      const dx = g.x - k.x, dy = g.y - k.y;
      const mesafe = Math.sqrt(dx * dx + dy * dy);
      if (mesafe < oyun.cekim) { k.x += dx * 2.5 * dt; k.y += dy * 2.5 * dt; }
    }
    k.grup.position.set(k.x, k.y, k.z);
    k.grup.rotation.y += dt * 2;
    if (k.grup.userData.halka) k.grup.userData.halka.rotation.x += dt * 3;
    if (k.z > -1.5 && k.z < 1.5) {
      const dx = k.x - g.x, dy = k.y - g.y;
      if (dx * dx + dy * dy < 2.4 * 2.4) { gucAl(k.tur); oyun.kutular.splice(i, 1); dunya.remove(k.grup); continue; }
    }
    if (k.z > 8) { oyun.kutular.splice(i, 1); dunya.remove(k.grup); }
  }
}

function gucAl(tur) {
  const ad = GUCLER[tur].ad;
  if (tur === 'cift') { if (oyun.silah === 'cift' || oyun.silah === 'yayilim') oyun.silahSeviye = 2; if (oyun.silah !== 'yayilim') oyun.silah = 'cift'; }
  else if (tur === 'yayilim') { if (oyun.silah === 'yayilim') oyun.silahSeviye = 2; oyun.silah = 'yayilim'; }
  else if (tur === 'fuze') oyun.fuze = Math.max(oyun.fuze, 0) + oyun.fuzeSure;
  else if (tur === 'kalkan') { oyun.gemi.kalkan = oyun.kalkanSure; cal('kalkan', { vol: 0.8 }); }
  else if (tur === 'can') { oyun.can++; cal('can', { vol: 0.9 }); }
  else if (tur === 'bomba') oyun.bomba++;
  if (tur !== 'can' && tur !== 'kalkan') cal('guc', { vol: 0.9 });
  oyun.puan += 50;
  parcacikSac(oyun.gemi.x, oyun.gemi.y, 0, 30, GUCLER[tur].renk, 6, 0.6);
  buyukMesaj(ad.toUpperCase() + '!', '', 1.3, true);
  soyle(ad + (tur === 'can' ? '. ' + oyun.can + ' canın var.' : '!'), true);
  hudGuncelle();
}

function oyuncuVuruldu() {
  const g = oyun.gemi;
  if (g.dokunulmaz > 0) return;
  if (g.kalkan > 0) {
    g.kalkan = Math.max(0, g.kalkan - 4);
    cal('kalkan_vurus', { vol: 0.9 });
    parcacikSac(g.x, g.y, 0, 25, 0x66bbff, 7, 0.5);
    g.dokunulmaz = 0.6;
    if (g.kalkan <= 0) soyle('Kalkan kırıldı!', true);
    return;
  }
  oyun.can--; oyun.vurulma++;
  oyun.sarsinti = 0.6;
  flas('#ff3355', 0.55);
  patlama(g.x, g.y, 0, 4, 0xff6644, 60);
  cal('vuruldu', { vol: 1 });
  g.dokunulmaz = oyun.z.dokunulmaz;
  // silah bir kademe düşer
  if (oyun.silahSeviye > 1) oyun.silahSeviye = 1; else oyun.silah = oyun.baslangicSilah;
  if (oyun.can <= 0) { hudGuncelle(); oyunBitti(); return; }
  soyle('Vuruldun! ' + (oyun.can === 1 ? 'Son canın kaldı, dikkat!' : oyun.can + ' can kaldı.'), true);
  hudGuncelle();
}

function bombaAt() {
  if (!oyun || oyun.bomba <= 0) { if (oyun) soyle('Bomba kalmadı.', true); cal('menu_sec'); return; }
  oyun.bomba--;
  flas('#ffffff', 0.8);
  oyun.sarsinti = 0.8;
  cal('bomba', { vol: 1 });
  for (const m of dusmanMermileri.liste) if (m.aktif) { parcacikSac(m.x, m.y, m.z, 3, 0xffffaa, 3, 0.4); dusmanMermileri.birak(m); }
  for (const d of oyun.dusmanlar.slice()) if (d.z > -150) dusmanVur(d, 12);
  if (oyun.boss && oyun.boss.hazir) bossHasar(oyun.z.nisan ? 10 : 6, null);
  for (const l of oyun.lazerler) l.t = 99;
  soyle('Bomba! ' + oyun.bomba + ' bomba kaldı.', true);
  hudGuncelle();
}

// =====================================================================
// Boss
// =====================================================================
function bossBaslat(anahtar) {
  const tanim = BOSSLAR[anahtar];
  const m = bossModeli(tanim);
  const toplamCan = Math.round(tanim.can * oyun.z.bossCan * (oyun.sonsuz ? 1 + oyun.sonsuzSeviye * 0.25 : 1));
  const parcaCan = Math.max(3, Math.round(toplamCan * 0.12));
  const boss = {
    anahtar, tanim, grup: m.grup, x: 0, y: 1.5, z: -190, hazir: false,
    cekirdekCan: toplamCan - parcaCan * tanim.parca, cekirdekMax: toplamCan - parcaCan * tanim.parca,
    parcalar: m.parcalar.map((p) => ({ ...p, can: parcaCan, max: parcaCan, olu: false })),
    toplamMax: toplamCan + (tanim.ikinciHalka ? parcaCan * tanim.parca : 0), parcaCan, ikinciKuruldu: false,
    t: 0, saldiriSayac: 3, saldiriNo: 0, faz: 1, vurulduSayac: 0, soyleSayac: 0
  };
  m.grup.position.set(boss.x, boss.y, boss.z);
  m.grup.scale.setScalar(BOSS_OLCEK);
  dunya.add(m.grup);
  oyun.boss = boss;
  $('bossBar').style.display = 'block';
  $('bossAd').textContent = tanim.ad;
  $('ilerleme').style.display = 'none';
  cal('siren', { vol: 0.9 });
  setTimeout(() => cal('boss_kukreme', { vol: 1 }), 1800);
  if (!oyun.sonsuz) muzikCal(oyun.b.bossMuzik || 'muzik_boss');
  buyukMesaj('DİKKAT!', tanim.ad + ' geliyor!', 3);
  soyle('Dikkat! ' + tanim.ad + ' geliyor! Önce çevresindeki ' + tanim.parca + ' topu vur, sonra ortadaki parlayan çekirdeği.', true, true);
  bossCubukGuncelle();
}
function bossToplamCan(b) { return Math.max(0, b.cekirdekCan) + b.parcalar.reduce((s, p) => s + Math.max(0, p.can), 0); }
function bossCubukGuncelle() {
  const b = oyun.boss; if (!b) return;
  $('bossDolu').style.width = (100 * bossToplamCan(b) / b.toplamMax).toFixed(1) + '%';
}
function parcaDunyaKonum(b, p) {
  const v = new THREE.Vector3();
  p.grup.getWorldPosition(v);
  return v;
}
function bossHedefi() {
  const b = oyun.boss; if (!b || !b.hazir) return null;
  const canli = b.parcalar.filter((p) => !p.olu);
  if (canli.length) {
    // gemiye en yakın canlı parça
    let en = null, ed = Infinity;
    for (const p of canli) { const v = parcaDunyaKonum(b, p); const d = (v.x - oyun.gemi.x) ** 2 + (v.y - oyun.gemi.y) ** 2; if (d < ed) { ed = d; en = v; } }
    return en ? { x: en.x, y: en.y, z: en.z } : null;
  }
  const c = new THREE.Vector3(); b.grup.userData.cekirdek.getWorldPosition(c);
  return { x: c.x, y: c.y, z: c.z };
}
function bossMermiDenetle(x, y, z, zEski, guc) {
  const b = oyun.boss; if (!b || !b.hazir) return false;
  guc *= oyun.hasar;
  const bz = b.z;
  if (z > bz + 4 || zEski < bz - 4) return false;
  let vurdu = false;
  for (const p of b.parcalar) {
    if (p.olu) continue;
    const v = parcaDunyaKonum(b, p);
    const r = 1.6 * BOSS_OLCEK + oyun.z.yaricapEk;
    if ((v.x - x) ** 2 + (v.y - y) ** 2 < r * r) { bossHasar(guc, p); vurdu = true; break; }
  }
  if (!vurdu) {
    const c = new THREE.Vector3(); b.grup.userData.cekirdek.getWorldPosition(c);
    const acik = b.parcalar.every((p) => p.olu) && !b.yenileniyor;
    const r = 1.8 * BOSS_OLCEK + oyun.z.yaricapEk;
    if ((c.x - x) ** 2 + (c.y - y) ** 2 < r * r) {
      if (acik) { bossHasar(guc, null); } else { cal('kalkan_vurus', { vol: 0.25, konum: c, oran: 1.5 }); }
      vurdu = true;
    } else if ((b.x - x) ** 2 + (b.y - y) ** 2 < 16 * BOSS_OLCEK * BOSS_OLCEK) { cal('isabet', { vol: 0.15, konum: b, oran: 0.6 }); vurdu = true; }
  }
  return vurdu;
}
function bossHasar(guc, parca) {
  const b = oyun.boss;
  if (parca) {
    parca.can -= guc;
    cal('isabet', { vol: 0.4, konum: b });
    if (parca.can <= 0 && !parca.olu) {
      parca.olu = true;
      const v = parcaDunyaKonum(b, parca);
      patlama(v.x, v.y, v.z, 6, b.tanim.isik, 80);
      cal('patlama_buyuk', { vol: 1, konum: v });
      parca.grup.visible = false;
      oyun.puan += 500; oyun.sarsinti = 0.4;
      const kalan = b.parcalar.filter((p) => !p.olu).length;
      if (kalan === 0 && b.tanim.ikinciHalka && !b.ikinciKuruldu) {
        b.ikinciKuruldu = true; b.yenileniyor = true;
        cal('halka_yenilenme', { vol: 1 });
        soyle('Dikkat! ' + b.tanim.ad + ' yeni bir zırh halkası kuruyor! Yeni topları da vur!', true, true);
        buyukMesaj('YENİ ZIRH!', '', 2);
        b.yenilenmeSayac = 1.8;
      } else if (kalan === 0) {
        b.faz = 2;
        cal('boss_kukreme', { vol: 1, oran: 1.2 });
        soyle('Bütün toplar yok! Şimdi ortadaki parlayan çekirdeği vur!', true, true);
        buyukMesaj('ÇEKİRDEK AÇIK!', '', 2);
      } else soyle(kalan + ' top kaldı.', true);
    }
  } else {
    if (b.yenileniyor) return;
    const hepsi = b.parcalar.every((p) => p.olu);
    if (!hepsi) { // bomba: canlı parçalara dağıt
      for (const p of b.parcalar) if (!p.olu) { bossHasar(guc / 2, p); }
      return;
    }
    b.cekirdekCan -= guc;
    b.vurulduSayac = 0.08;
    cal('isabet', { vol: 0.5, konum: b, oran: 0.8 });
    if (b.cekirdekCan <= 0) bossOldu();
  }
  bossCubukGuncelle();
  hudGuncelle();
}
function bossOldu() {
  const b = oyun.boss;
  oyun.puan += 5000;
  const odul = 150 + 50 * (oyun.sonsuz ? oyun.sonsuzSeviye : oyun.bolumNo);
  for (let i = 0; i < 10; i++) altinDusur(b.x * 0.3 + rastgele(-3, 3), b.y * 0.3 + rastgele(-2, 2), -20 - i * 3, odul / 10);
  for (let i = 0; i < 8; i++) {
    setTimeout(() => { if (!oyun) return; patlama(b.x + rastgele(-5, 5), b.y + rastgele(-4, 4), b.z + rastgele(-2, 2), 7, i % 2 ? b.tanim.isik : 0xffffff, 90); cal('patlama_buyuk', { vol: 0.8, konum: b }); }, i * 180);
  }
  setTimeout(() => { if (!oyun) return; flas('#ffffff', 1); cal('patlama_boss', { vol: 1 }); oyun.sarsinti = 1.2; dunya.remove(b.grup); }, 1500);
  for (const m of dusmanMermileri.liste) if (m.aktif) dusmanMermileri.birak(m);
  for (const l of oyun.lazerler) l.t = 99;
  oyun.boss = null;
  $('bossBar').style.display = 'none';
  soyle(b.tanim.ad + ' yok edildi!', true, true);
  if (oyun.sonsuz) {
    setTimeout(() => { if (!oyun) return; oyun.sonsuzSeviye++; oyun.hiz = Math.min(1.8, 1 + oyun.sonsuzSeviye * 0.08); oyun.sonsuzBossSayac = 95; sonsuzManzara(); buyukMesaj('SEVİYE ' + oyun.sonsuzSeviye, 'Daha hızlı!', 2.5); soyle('Sonsuz mod seviye ' + oyun.sonsuzSeviye + '. Daha hızlı!', true); }, 3200);
  } else {
    setTimeout(() => bolumBitti(), 3600);
  }
}
function bossIlerle(dt) {
  const b = oyun.boss; if (!b) return;
  b.t += dt;
  if (b.yenileniyor) {
    b.yenilenmeSayac -= dt;
    if (b.yenilenmeSayac <= 0) {
      for (const p of b.parcalar) b.grup.remove(p.grup);
      b.parcalar = bossParcalariKur(b.grup, b.tanim, 5.0, Math.PI / b.tanim.parca).map((p) => ({ ...p, can: b.parcaCan, max: b.parcaCan, olu: false }));
      b.tanim = Object.assign({}, b.tanim, { hiz: b.tanim.hiz * 1.15 });
      b.yenileniyor = false;
      patlama(b.x, b.y, b.z + 3, 6, b.tanim.isik, 50);
      bossCubukGuncelle();
    }
  }
  const g = b.grup;
  if (!b.hazir) {
    b.z += 28 * dt;
    if (b.z >= -42) { b.z = -42; b.hazir = true; }
  } else {
    const h = b.tanim.hiz * (b.faz === 2 ? 1.4 : 1);
    b.x = Math.sin(b.t * 0.45 * h) * 4.5;
    b.y = 1.0 + Math.sin(b.t * 0.7 * h) * 2.0;
  }
  g.position.set(b.x, b.y, b.z);
  g.rotation.z += dt * (b.faz === 2 ? 0.9 : 0.35);
  if (g.userData.halka) g.userData.halka.rotation.x = Math.sin(b.t) * 0.4;
  const cp = g.userData.cekirdekParilti;
  if (cp) { const acik = b.parcalar.every((p) => p.olu); const s = acik ? 6 + Math.sin(b.t * 10) * 1.5 : 3; cp.scale.set(s, s, 1); }
  if (b.vurulduSayac > 0) { b.vurulduSayac -= dt; g.scale.setScalar(BOSS_OLCEK * (1 + b.vurulduSayac * 0.4)); } else g.scale.setScalar(BOSS_OLCEK);
  // gemiye çok yaklaşmaz; çarpma yok (uzakta)
  if (!b.hazir) return;
  b.saldiriSayac -= dt;
  if (b.saldiriSayac <= 0) {
    const liste = b.tanim.saldirilar;
    const s = liste[b.saldiriNo % liste.length]; b.saldiriNo++;
    bossSaldir(b, s);
    b.saldiriSayac = (b.faz === 2 ? 2.2 : 3.0) * oyun.z.saldiriBekle;
  }
}
function bossSaldir(b, s) {
  const hiz = oyun.z.mermiHiz * 0.9;
  const renk = b.tanim.isik;
  const kaynaklar = b.parcalar.filter((p) => !p.olu).map((p) => parcaDunyaKonum(b, p));
  if (!kaynaklar.length) { const c = new THREE.Vector3(); b.grup.userData.cekirdek.getWorldPosition(c); kaynaklar.push(c); }
  const kucuk = oyun.profil === 'kucuk';
  if (s === 'yayilim') {
    for (const k of kaynaklar.slice(0, kucuk ? 2 : 4)) dusmanAtes({ x: k.x, y: k.y, z: k.z }, undefined, undefined, hiz, renk, kucuk ? 3 : 5, 1.8);
    cal('dusman_ates', { vol: 0.9, konum: b, oran: 0.7 });
  } else if (s === 'nisan') {
    for (let i = 0; i < (kucuk ? 2 : 4); i++) setTimeout(() => { if (oyun && oyun.boss === b) { dusmanAtes({ x: b.x, y: b.y, z: b.z + 3 }, undefined, undefined, hiz * 1.3, 0xffffff); cal('dusman_ates', { vol: 0.8, konum: b, oran: 1.3 }); } }, i * 260);
  } else if (s === 'halka') {
    const n = kucuk ? 10 : 16;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + b.t; dusmanMermiYon({ x: b.x, y: b.y, z: b.z + 2 }, Math.cos(a) * 4, Math.sin(a) * 4, hiz * 0.75); }
    cal('dusman_ates', { vol: 1, konum: b, oran: 0.5 });
  } else if (s === 'kaya') {
    for (let i = 0; i < (kucuk ? 3 : 5); i++) dusmanEkle('kaya', b.x + rastgele(-6, 6), b.y + rastgele(-3, 3), b.z + 3, { boy: rastgele(0.8, 1.3), hizCarpan: 1.5 });
  } else if (s === 'cagir') {
    for (let i = 0; i < (kucuk ? 3 : 5); i++) dusmanEkle(i % 2 ? 'dalga' : 'avci', b.x + rastgele(-5, 5), b.y + rastgele(-3, 3), b.z + 3);
    cal('boss_kukreme', { vol: 0.6, oran: 1.4 });
  } else if (s === 'lazer') {
    lazerBaslat(b);
  }
}
// Lazer ışını: önce ince kırmızı uyarı çizgisi, sonra kalın ışın (uyarı yerinden kaç)
function lazerBaslat(b, simsek = false) {
  const hx = oyun.gemi.x, hy = oyun.gemi.y;
  const uzun = Math.abs(b.z) + 10;
  const geo = new THREE.CylinderGeometry(0.15, 0.15, uzun, 8, 1, true);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: simsek ? 0x55aaff : 0xff2244, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(hx, hy, b.z / 2 + 5);
  sahne.add(mesh);
  const uyari = (oyun.profil === 'kucuk' ? 1.8 : 1.2) + (simsek ? 0.2 : 0);
  oyun.lazerler.push({ mesh, x: hx, y: hy, t: 0, uyari, sure: simsek ? 0.35 : 1.0, ses: false, simsek });
  cal('lazer_uyari', { vol: 0.9, konum: { x: hx, y: hy, z: -10 }, oran: simsek ? 1.3 : 1 });
  soyle(simsek ? 'Şimşek! Kaç!' : 'Lazer! Kaç!', true);
}
function lazerIlerle(dt) {
  for (let i = oyun.lazerler.length - 1; i >= 0; i--) {
    const l = oyun.lazerler[i];
    l.t += dt;
    if (l.t < l.uyari) {
      l.mesh.material.opacity = 0.25 + 0.25 * Math.sin(l.t * 30);
    } else if (l.t < l.uyari + l.sure) {
      if (!l.ses) {
        l.ses = true;
        cal(l.simsek ? 'simsek' : 'lazer_isin', { vol: 1, konum: { x: l.x, y: l.y, z: -10 } });
        l.mesh.scale.set(7, 1, 7); l.mesh.material.opacity = 0.85; l.mesh.material.color.set(l.simsek ? 0xddeeff : 0xff88aa);
        if (l.simsek) flas('#aaccff', 0.35);
      }
      const dx = l.x - oyun.gemi.x, dy = l.y - oyun.gemi.y;
      if (dx * dx + dy * dy < 1.25 * 1.25) oyuncuVuruldu();
      if (Math.random() < 0.5) parcacikSac(l.x + rastgele(-0.5, 0.5), l.y + rastgele(-0.5, 0.5), rastgele(-40, 0), 2, 0xff6688, 4, 0.3);
    } else {
      sahne.remove(l.mesh); l.mesh.geometry.dispose(); l.mesh.material.dispose();
      oyun.lazerler.splice(i, 1);
    }
  }
}

// =====================================================================
// Bölüm akışı
// =====================================================================
function bolumIlerle(dt) {
  const o = oyun;
  o.t += dt;
  if (o.sonsuz) {
    o.sonsuzBossSayac -= dt;
    if (!o.boss && o.sonsuzBossSayac <= 0) { const anahtarlar = Object.keys(BOSSLAR); bossBaslat(anahtarlar[(o.sonsuzSeviye - 1) % anahtarlar.length]); }
  } else {
    $('ilerlemeDolu').style.width = Math.min(100, 100 * o.t / o.b.sure).toFixed(1) + '%';
    if (!o.bossGeldi && o.t >= o.b.sure) { o.bossGeldi = true; bossBaslat(o.b.boss); }
  }
  const bossVar = !!o.boss;
  const siklik = o.b.siklik * o.z.siklik * (o.sonsuz ? Math.max(0.45, 1 - o.sonsuzSeviye * 0.07) : 1);
  if (!bossVar) {
    o.dogmaSayac -= dt;
    if (o.dogmaSayac <= 0) { o.dogmaSayac = siklik * rastgele(0.7, 1.3); rastgeleDusman(); }
    o.dizilisSayac -= dt;
    if (o.dizilisSayac <= 0) { o.dizilisSayac = rastgele(11, 16) * o.z.siklik; dizilis(); }
    o.kutuSayac -= dt;
    if (o.kutuSayac <= 0) { o.kutuSayac = rastgele(20, 28); kutuEkle(rastgele(-5, 5), rastgele(-3, 3), -170); }
    const bossaYakin = !o.sonsuz && o.t > o.b.sure - 9;
    if (o.b.duvar && !bossaYakin) {
      o.duvarSayac -= dt;
      if (o.duvarSayac <= 0) { o.duvarSayac = o.b.duvar * rastgele(0.85, 1.2) * (o.profil === 'kucuk' ? 1.3 : 1); duvarEkle(); }
    }
    if (o.b.simsek && !bossaYakin) {
      o.simsekSayac -= dt;
      if (o.simsekSayac <= 0) { o.simsekSayac = o.b.simsek * rastgele(0.8, 1.3) * (o.profil === 'kucuk' ? 1.4 : 1); lazerBaslat({ z: -120 }, true); }
    }
  }
}
function sonsuzManzara() {
  const b = BOLUMLER[(oyun.sonsuzSeviye - 1) % BOLUMLER.length];
  const sv = oyun.sonsuzSeviye;
  const turler = { avci: 3, dalga: 3, tank: 1 + sv * 0.3, kamikaze: 2, mayin: 2, kaya: 2 };
  if (sv >= 2) Object.assign(turler, { bolucu: 2, isinlanan: 1.5 });
  if (sv >= 3) Object.assign(turler, { keskin: 1.5, yuva: 0.8 });
  oyun.b = Object.assign({}, b, { turler, duvar: sv >= 2 ? 18 : 0, simsek: sv >= 3 ? 11 : 0, ipucu: '' });
  arkaPlanKur(oyun.b);
  muzikCal(b.muzik);
  hudGuncelle();
}

function altinlariTopla() {
  for (const a of oyun.altinlar) { oyun.kazanilan += a.deger; dunya.remove(a.grup); }
  oyun.altinlar = [];
}
function bolumBitti() {
  if (!oyun || oyun.bitti) return;
  oyun.bitti = true;
  motorDurdur();
  muzikDurdur();
  cal('bolum_bitti', { vol: 1 });
  altinlariTopla();
  const p = kayit[oyun.profil];
  const no = oyun.bolumNo;
  const sonraki = no + 1;
  if (sonraki > p.acik) p.acik = Math.min(sonraki, BOLUM_SAYISI + 1);
  if (oyun.puan > p.rekor) p.rekor = oyun.puan;
  const yildiz = oyun.vurulma === 0 ? 3 : oyun.vurulma <= 2 ? 2 : 1;
  const eskiYildiz = p.yildiz[no] || 0;
  if (yildiz > eskiYildiz) p.yildiz[no] = yildiz;
  const bonus = 100 * no + 50 * yildiz;
  const toplam = oyun.kazanilan + bonus;
  p.altin += toplam;
  kaydet();
  setTimeout(() => cal('yildiz', { vol: 0.9 }), 1200);
  const yazi = '★'.repeat(yildiz) + '☆'.repeat(3 - yildiz);
  const son = no >= BOLUM_SAYISI;
  const puan = oyun.puan, profil = oyun.profil;
  const ozet = 'Puan ' + puan + ' · Düşman ' + oyun.oldurulen + ' · Altın +' + toplam + ' (toplam ' + p.altin + ')';
  const altinSoz = 'Bu bölümde ' + oyun.kazanilan + ' altın topladın, ' + bonus + ' altın da ödül kazandın. Toplam ' + p.altin + ' altının var.';
  if (son) {
    soyle('Tebrikler! Otuz bölümün hepsini bitirdin ve Kozmik İmparator\'u yendin! Bütün evren kurtuldu! ' + yildiz + ' yıldız. ' + altinSoz + ' Sonsuz mod açıldı.', true, true);
    menuAc('EVREN KURTULDU! ' + yazi, ozet, [
      { ad: 'Sonsuz moda başla', yap: () => oyunBaslat(profil, 1, true) },
      { ad: () => 'Hangar · ' + kayit[profil].altin + ' altın', yap: () => hangarMenu(profil) },
      { ad: 'Ana menü', yap: anaMenu }
    ], anaMenu, true);
  } else {
    const yarim = no === 10 ? ' Birinci galaksi kurtuldu! Karanlık İmparator yenildi. Sonsuz mod açıldı. Şimdi ikinci galaksiye gidiyoruz!'
      : no === 20 ? ' İkinci galaksi de kurtuldu! Gölge Kraliçe yenildi. Şimdi son galaksiye, evrenin kalbine gidiyoruz!'
      : no === 5 || no === 15 || no === 25 ? ' Bu galaksinin yarısına geldin!' : '';
    soyle('Bölüm tamamlandı! ' + yildiz + ' yıldız.' + yarim + ' ' + altinSoz, true, true);
    menuAc('BÖLÜM TAMAM! ' + yazi, oyun.b.ad + ' · ' + ozet, [
      { ad: 'Sonraki bölüm: ' + BOLUMLER[sonraki - 1].ad, yap: () => oyunBaslat(profil, sonraki) },
      { ad: () => 'Hangar · ' + kayit[profil].altin + ' altın', yap: () => hangarMenu(profil, () => oyunBaslat(profil, sonraki), 'Sonraki bölüme başla') },
      { ad: 'Ana menü', yap: anaMenu }
    ], anaMenu, true);
  }
}
function oyunBitti() {
  oyun.bitti = true;
  motorDurdur();
  muzikDurdur();
  gemiModeli.visible = false;
  oyun.sarsinti = 1;
  setTimeout(() => cal('oyun_bitti', { vol: 1 }), 700);
  altinlariTopla();
  if (oyun.sonsuz && oyun.puan > kayit.sonsuzRekor) kayit.sonsuzRekor = oyun.puan;
  const p = kayit[oyun.profil];
  if (oyun.puan > p.rekor) p.rekor = oyun.puan;
  p.altin += oyun.kazanilan; // toplanan altınlar kaybolmaz
  kaydet();
  const profil = oyun.profil, bolumNo = oyun.bolumNo, sonsuz = oyun.sonsuz, puan = oyun.puan, kazanilan = oyun.kazanilan;
  setTimeout(() => {
    soyle('Oyun bitti. Puanın ' + puan + '. Topladığın ' + kazanilan + ' altın kasana kondu, toplam ' + kayit[profil].altin + ' altının var. Hangarda gemini güçlendirip tekrar deneyebilirsin!', true, true);
    menuAc('OYUN BİTTİ', 'Puan: ' + puan + ' · Altın +' + kazanilan + (sonsuz ? ' · Rekor: ' + kayit.sonsuzRekor : ''), [
      { ad: 'Tekrar dene', yap: () => oyunBaslat(profil, bolumNo, sonsuz) },
      { ad: () => 'Hangar · ' + kayit[profil].altin + ' altın', yap: () => hangarMenu(profil, () => oyunBaslat(profil, bolumNo, sonsuz), 'Tekrar dene') },
      { ad: 'Ana menü', yap: anaMenu }
    ], anaMenu, true);
  }, 1800);
}

// =====================================================================
// Gemi hareketi
// =====================================================================
const SINIR_X = 8, SINIR_Y = 4.6;
function gemiIlerle(dt) {
  const g = oyun.gemi;
  const ivme = 70 * oyun.gemiHiz, maks = (oyun.profil === 'kucuk' ? 11 : 13) * oyun.gemiHiz, surtunme = 8;
  let ax = 0, ay = 0;
  if (tuslar.sol) ax -= 1; if (tuslar.sag) ax += 1;
  if (tuslar.yukari) ay += 1; if (tuslar.asagi) ay -= 1;
  g.vx += ax * ivme * dt; g.vy += ay * ivme * dt;
  if (!ax) g.vx -= g.vx * Math.min(1, surtunme * dt);
  if (!ay) g.vy -= g.vy * Math.min(1, surtunme * dt);
  g.vx = sinirla(g.vx, -maks, maks); g.vy = sinirla(g.vy, -maks, maks);
  g.x += g.vx * dt; g.y += g.vy * dt;
  if (g.x < -SINIR_X || g.x > SINIR_X) { g.x = sinirla(g.x, -SINIR_X, SINIR_X); g.vx = 0; }
  if (g.y < -SINIR_Y || g.y > SINIR_Y) { g.y = sinirla(g.y, -SINIR_Y, SINIR_Y); g.vy = 0; }
  gemiModeli.position.set(g.x, g.y, 0);
  gemiModeli.rotation.z = -g.vx * 0.045;
  gemiModeli.rotation.x = g.vy * 0.03;
  if (g.dokunulmaz > 0) { g.dokunulmaz -= dt; gemiModeli.visible = Math.floor(g.dokunulmaz * 12) % 2 === 0; }
  else gemiModeli.visible = true;
  if (g.kalkan > 0) { g.kalkan -= dt; if (g.kalkan <= 0) { soyle('Kalkan bitti.', false); } }
  const k = gemiModeli.userData.kalkan;
  k.visible = g.kalkan > 0;
  if (k.visible) { k.rotation.y += dt * 1.5; k.material.opacity = 0.2 + 0.12 * Math.sin(performance.now() / 120) + (g.kalkan < 3 ? 0.15 * Math.sin(performance.now() / 50) : 0); }
  // motor izi
  const alevBoy = 0.45 + Math.random() * 0.25;
  for (const al of gemiModeli.userData.alevler) al.scale.set(alevBoy, alevBoy, 1);
  if (gemiModeli.visible) {
    const izRenk = gemiModeli.userData.izRenk || 0x3fb6ff;
    for (const al of gemiModeli.userData.alevler) {
      al.getWorldPosition(izKonum);
      motorIzi(izKonum.x, izKonum.y, izKonum.z + 0.15, izRenk);
      if (Math.random() < 0.5) motorIzi(izKonum.x, izKonum.y, izKonum.z + 0.35, izRenk);
    }
  }
  // motor sesi hıza göre
  if (Ses.motor && Ses.motor.kaynak.playbackRate) Ses.motor.kaynak.playbackRate.value = 1 + Math.hypot(g.vx, g.vy) * 0.015;
}

function kameraIlerle(dt) {
  const g = oyun ? oyun.gemi : { x: 0, y: 0 };
  const hedefX = g.x * 0.6, hedefY = g.y * 0.5 + 2.2;
  kamera.position.x += (hedefX - kamera.position.x) * Math.min(1, 4 * dt);
  kamera.position.y += (hedefY - kamera.position.y) * Math.min(1, 4 * dt);
  kamera.position.z = 9.5;
  let sx = 0, sy = 0;
  if (oyun && oyun.sarsinti > 0) { oyun.sarsinti -= dt; const s = oyun.sarsinti * 0.6; sx = rastgele(-s, s); sy = rastgele(-s, s); }
  kamera.position.x += sx; kamera.position.y += sy;
  kamera.lookAt(g.x * 0.35, g.y * 0.3, -30);
}

function yildizIlerle(dt, hiz) {
  for (let i = 0; i < YILDIZ_SAYI; i++) {
    yildizKonum[i * 3 + 2] += hiz * dt;
    if (yildizKonum[i * 3 + 2] > 10) { yildizKonum[i * 3 + 2] -= 230; yildizKonum[i * 3] = rastgele(-70, 70); yildizKonum[i * 3 + 1] = rastgele(-45, 45); }
  }
  yildizGeo.attributes.position.needsUpdate = true;
  const boy = Math.min(6, hiz * 0.06);
  for (let i = 0; i < CIZGI_SAYI; i++) {
    const z = cizgiKonum[i * 6 + 2] + hiz * 1.6 * dt;
    if (z > 0) { cizgiYerlestir(i, rastgele(-200, -150)); continue; } // kameraya yaklaşmadan yenile (yoksa ekranı kesen uzun çizgi olur)
    cizgiKonum[i * 6 + 2] = z;
    cizgiKonum[i * 6 + 5] = z - boy;
  }
  cizgiGeo.attributes.position.needsUpdate = true;
  arkaPlan.rotation.z += dt * 0.005;
}

// =====================================================================
// Uyarılar ve sesle oynama yardımı
// =====================================================================
function yakinTehditler(dt) {
  // Yaklaşan mermi gemiye yakınsa kısa uyarı tıkırtısı (sesle oynayanlar için)
  oyun.yakinUyari -= dt;
  if (oyun.yakinUyari > 0) return;
  const g = oyun.gemi;
  for (const m of dusmanMermileri.liste) {
    if (!m.aktif || m.z < -14 || m.z > -2) continue;
    const dx = m.x - g.x, dy = m.y - g.y;
    if (dx * dx + dy * dy < 2.0) {
      oyun.yakinUyari = 0.35;
      if (!Ses.ac || !kayit.efekt) return;
      const h = konumluCikis({ x: m.x, y: m.y, z: -3 });
      ton(h, 1800, 0.05, 'square', 0.12);
      return;
    }
  }
}
function durumSoyle() {
  if (!oyun) return;
  let t = oyun.can + ' can, ' + oyun.bomba + ' bomba, puan ' + oyun.puan + ', ' + oyun.kazanilan + ' altın. ';
  const duvar = oyun.duvarlar.find((d) => d.z < 0);
  if (duvar) t += 'Duvar boşluğu ' + yonAdi(duvar.hx - oyun.gemi.x, duvar.hy - oyun.gemi.y) + '. ';
  t += 'Silah: ' + (oyun.silah === 'tek' ? 'tek atış' : GUCLER[oyun.silah].ad) + (oyun.silahSeviye > 1 ? ', güçlü' : '') + '. ';
  if (oyun.fuze > 0) t += 'Füze ' + Math.ceil(oyun.fuze) + ' saniye. ';
  if (oyun.gemi.kalkan > 0) t += 'Kalkan ' + Math.ceil(oyun.gemi.kalkan) + ' saniye. ';
  if (oyun.boss) t += oyun.boss.tanim.ad + ' canı yüzde ' + Math.round(100 * bossToplamCan(oyun.boss) / oyun.boss.toplamMax) + '.';
  else if (!oyun.sonsuz) t += 'Bölümün yüzde ' + Math.min(100, Math.round(100 * oyun.t / oyun.b.sure)) + ' kadarı geçildi.';
  soyle(t, true, true);
}

// =====================================================================
// Ekran yazıları
// =====================================================================
let mesajZaman = null;
function buyukMesaj(ust, alt, sn = 2, kucukMu = false) {
  const m = $('mesaj'), a = $('altMesaj');
  m.textContent = ust; m.style.display = 'block'; m.style.fontSize = kucukMu ? '6vh' : '8vh';
  a.textContent = alt || ''; a.style.display = alt ? 'block' : 'none';
  clearTimeout(mesajZaman);
  mesajZaman = setTimeout(() => { m.style.display = 'none'; a.style.display = 'none'; }, sn * 1000);
}
let flasDeger = 0;
function flas(renk, guc) { const f = $('flas'); f.style.background = renk; flasDeger = guc; f.style.opacity = guc; }
function hudGuncelle() {
  if (!oyun) return;
  $('canlar').textContent = '♥'.repeat(Math.max(0, Math.min(oyun.can, 10))) + (oyun.can > 10 ? ' ×' + oyun.can : '');
  $('bombalar').textContent = 'Bomba ' + '●'.repeat(Math.min(oyun.bomba, 9));
  let silah = oyun.silah === 'tek' ? 'Tek atış' : GUCLER[oyun.silah].ad + (oyun.silahSeviye > 1 ? ' +' : '');
  if (oyun.fuze > 0) silah += ' · Füze';
  if (oyun.gemi.kalkan > 0) silah += ' · Kalkan';
  $('silah').textContent = silah;
  $('puan').textContent = oyun.puan.toLocaleString('tr-TR') + ' · ' + oyun.kazanilan + ' altın';
  $('bolumAd').textContent = oyun.sonsuz ? 'Sonsuz · Seviye ' + oyun.sonsuzSeviye : 'Bölüm ' + oyun.bolumNo + ' · ' + oyun.b.ad;
}

// =====================================================================
// Menüler
// =====================================================================
let menuOgeler = [], menuNo = 0, menuGeri = null;
function menuAcik() { return $('menu').classList.contains('goster'); }
function menuAdi(m) { return typeof m.ad === 'function' ? m.ad() : m.ad; }
function menuAc(baslik, alt, ogeler, geri, sessiz) {
  menuOgeler = ogeler; menuNo = 0; menuGeri = geri || null;
  $('menuBaslik').textContent = baslik;
  $('menuAlt').textContent = alt || '';
  menuCiz();
  $('menu').classList.add('goster');
  $('hud').style.display = 'none'; $('ilerleme').style.display = 'none'; $('bossBar').style.display = 'none';
  if (!sessiz) soyle(baslik + '. ' + (alt ? alt + '. ' : '') + menuAdi(menuOgeler[0]), true, true);
  else setTimeout(() => soyle(menuAdi(menuOgeler[0]), false, true), 2600);
}
const MENU_PENCERE = 6; // ekrana en çok bu kadar seçenek sığar; fazlası kaydırılır
function menuCiz() {
  const l = $('menuListe'); l.innerHTML = '';
  const n = menuOgeler.length;
  let bas = 0, son = n;
  if (n > MENU_PENCERE) {
    bas = Math.max(0, Math.min(n - MENU_PENCERE, menuNo - Math.floor(MENU_PENCERE / 2)));
    son = bas + MENU_PENCERE;
  }
  const ok = (yazi) => { const d = document.createElement('div'); d.className = 'menuOk'; d.textContent = yazi; l.appendChild(d); };
  if (n > MENU_PENCERE) ok(bas > 0 ? '▲ ' + bas + ' seçenek daha' : ' ');
  for (let i = bas; i < son; i++) {
    const d = document.createElement('div');
    d.className = 'secenek' + (i === menuNo ? ' secili' : '');
    d.textContent = menuAdi(menuOgeler[i]);
    l.appendChild(d);
  }
  if (n > MENU_PENCERE) ok(son < n ? '▼ ' + (n - son) + ' seçenek daha' : ' ');
}
function menuKapat() { $('menu').classList.remove('goster'); }
function menuTasi(f) {
  menuNo = (menuNo + f + menuOgeler.length) % menuOgeler.length;
  cal('menu_sec', { vol: 0.6 }); menuCiz();
  const m = menuOgeler[menuNo];
  soyle(menuAdi(m) + (m.aciklama ? '. ' + m.aciklama : ''), true, true);
}
function menuSec() { const m = menuOgeler[menuNo]; if (!m) return; cal('menu_tamam', { vol: 0.7 }); m.yap(); }

function anaMenu() {
  temizle();
  motorDurdur();
  oyun = null; ekran = 'menu';
  gemiModeli.visible = false;
  arkaPlanKur(BOLUMLER[4]);
  muzikCal('muzik_menu');
  const sonsuzAcik = kayit.kucuk.acik > SONSUZ_ESIK || kayit.buyuk.acik > SONSUZ_ESIK;
  const ogeler = [
    { ad: () => 'Küçük pilot · 5 yaş · ' + profilDurumu('kucuk'), yap: () => profilMenu('kucuk') },
    { ad: () => 'Büyük pilot · 8 yaş · ' + profilDurumu('buyuk'), yap: () => profilMenu('buyuk') }
  ];
  if (sonsuzAcik) ogeler.push({ ad: () => 'Sonsuz mod · Rekor ' + kayit.sonsuzRekor, yap: () => oyunBaslat(kayit.buyuk.acik > SONSUZ_ESIK ? 'buyuk' : 'kucuk', 1, true) });
  ogeler.push(
    { ad: 'Nasıl oynanır?', yap: nasil },
    { ad: () => 'Sesli anlatım: ' + (kayit.anlatim ? 'Açık' : 'Kapalı'), yap: () => { kayit.anlatim = !kayit.anlatim; kaydet(); menuCiz(); soyle('Sesli anlatım ' + (kayit.anlatim ? 'açık' : 'kapalı'), true, true); } },
    { ad: () => 'Ses efektleri: ' + (kayit.efekt ? 'Açık' : 'Kapalı'), yap: () => { kayit.efekt = !kayit.efekt; kaydet(); sesAyarla(); menuCiz(); soyle('Ses efektleri ' + (kayit.efekt ? 'açık' : 'kapalı'), true, true); } },
    { ad: () => 'Müzik: ' + (kayit.muzik ? 'Açık' : 'Kapalı'), yap: () => { kayit.muzik = !kayit.muzik; kaydet(); sesAyarla(); menuCiz(); soyle('Müzik ' + (kayit.muzik ? 'açık' : 'kapalı'), true, true); } }
  );
  menuAc('YILDIZ AKINCISI', 'Galaksiyi istilacılardan kurtar!', ogeler, () => uygulamaya({ cik: true }));
}
function profilDurumu(p) {
  const a = kayit[p].acik;
  return (a > BOLUM_SAYISI ? 'Hepsi bitti' : 'Bölüm ' + a) + ' · ' + kayit[p].altin + ' altın';
}
function yildizYazi(n) { return n ? '★'.repeat(n) + '☆'.repeat(3 - n) : 'yıldız yok'; }
function toplamYildiz(p) { return Object.values(kayit[p].yildiz).reduce((t, v) => t + v, 0); }
function profilMenu(p) {
  muzikCal('muzik_menu');
  const pr = kayit[p];
  const acik = Math.min(pr.acik, BOLUM_SAYISI);
  const ogeler = [];
  ogeler.push({ ad: 'Devam: Bölüm ' + acik + ' · ' + BOLUMLER[acik - 1].ad, yap: () => oyunBaslat(p, acik) });
  ogeler.push({ ad: () => 'Hangar · ' + kayit[p].altin + ' altın', aciklama: 'Altınlarla gemini geliştir ve yeni gemiler al.', yap: () => hangarMenu(p) });
  for (let i = acik; i >= 1; i--) {
    if (i === acik && pr.acik <= BOLUM_SAYISI) continue;
    ogeler.push({ ad: 'Bölüm ' + i + ' · ' + BOLUMLER[i - 1].ad + ' · ' + yildizYazi(pr.yildiz[i] || 0), yap: () => oyunBaslat(p, i) });
  }
  ogeler.push({ ad: 'Geri', yap: anaMenu });
  menuAc(p === 'kucuk' ? 'KÜÇÜK PİLOT' : 'BÜYÜK PİLOT',
    'Gemi: ' + GEMILER[pr.gemi].ad + ' · Yıldız ' + toplamYildiz(p) + '/' + (BOLUM_SAYISI * 3) + ' · Rekor ' + pr.rekor, ogeler, anaMenu);
}

// --- Hangar ---
function hangarAlt(p) { return 'Kasada ' + kayit[p].altin + ' altın · Gemi: ' + GEMILER[kayit[p].gemi].ad; }
function hangarMenu(p, devamYap, devamAd) {
  muzikCal('muzik_hangar');
  const geri = () => profilMenu(p);
  const ogeler = [];
  if (devamYap) ogeler.push({ ad: devamAd, yap: devamYap });
  for (const g of GELISIMLER) {
    ogeler.push({
      ad: () => {
        const lv = gelisimSeviye(p, g.id), maks = g.fiyat.length;
        return g.ad + ' · seviye ' + lv + '/' + maks + ' · ' + (lv >= maks ? 'en üst seviye' : g.fiyat[lv] + ' altın');
      },
      aciklama: g.aciklama,
      yap: () => gelisimAl(p, g)
    });
  }
  ogeler.push({ ad: 'Gemiler', aciklama: 'Yeni gemi satın al ya da sahip olduğun gemiyi seç.', yap: () => gemilerMenu(p, devamYap, devamAd) });
  ogeler.push({ ad: 'Geri', yap: geri });
  menuAc('HANGAR · ' + (p === 'kucuk' ? 'KÜÇÜK PİLOT' : 'BÜYÜK PİLOT'), hangarAlt(p), ogeler, geri);
}
function gelisimAl(p, g) {
  const pr = kayit[p];
  const lv = gelisimSeviye(p, g.id), maks = g.fiyat.length;
  if (lv >= maks) { cal('yetersiz', { vol: 0.7 }); soyle(g.ad + ' zaten en üst seviyede.', true, true); return; }
  const fiyat = g.fiyat[lv];
  if (pr.altin < fiyat) {
    cal('yetersiz', { vol: 0.8 });
    soyle('Yeterli altın yok. ' + (fiyat - pr.altin) + ' altın daha gerekli.', true, true);
    return;
  }
  pr.altin -= fiyat; pr.gelisim[g.id] = lv + 1; kaydet();
  cal('satin_al', { vol: 0.9 });
  flas('#ffd23a', 0.3);
  $('menuAlt').textContent = hangarAlt(p);
  menuCiz();
  soyle(g.ad + ' seviye ' + (lv + 1) + ' oldu! Kalan altın ' + pr.altin + '.', true, true);
}
function gemilerMenu(p, devamYap, devamAd) {
  const geri = () => hangarMenu(p, devamYap, devamAd);
  const ogeler = GEMI_SIRASI.map((id) => {
    const t = GEMILER[id];
    return {
      ad: () => {
        const pr = kayit[p];
        const durum = pr.gemi === id ? 'seçili' : pr.gemiler.includes(id) ? 'sende var, seçmek için Tamam' : t.fiyat + ' altın';
        return t.ad + ' · ' + durum;
      },
      aciklama: t.aciklama,
      yap: () => gemiSec(p, id)
    };
  });
  ogeler.push({ ad: 'Geri', yap: geri });
  menuAc('GEMİLER', hangarAlt(p), ogeler, geri);
}
function gemiSec(p, id) {
  const pr = kayit[p], t = GEMILER[id];
  if (!pr.gemiler.includes(id)) {
    if (pr.altin < t.fiyat) {
      cal('yetersiz', { vol: 0.8 });
      soyle('Yeterli altın yok. ' + (t.fiyat - pr.altin) + ' altın daha gerekli.', true, true);
      return;
    }
    pr.altin -= t.fiyat; pr.gemiler.push(id);
    cal('satin_al', { vol: 0.9 }); flas('#ffd23a', 0.3);
    pr.gemi = id; kaydet();
    soyle(t.ad + ' gemisini aldın ve seçtin! Kalan altın ' + pr.altin + '.', true, true);
  } else {
    pr.gemi = id; kaydet();
    cal('menu_tamam', { vol: 0.7 });
    soyle(t.ad + ' seçildi.', true, true);
  }
  $('menuAlt').textContent = hangarAlt(p);
  menuCiz();
}
function nasil() {
  menuAc('NASIL OYNANIR?',
    'Yön tuşlarıyla gemini yukarı, aşağı, sağa ve sola sür. Ateş kendiliğinden yapılır. ' +
    'Renkli kutuları topla: sarı çift atış, yeşil yayılan atış, kırmızı güdümlü füze, mavi kalkan, pembe ek can, beyaz bomba. ' +
    'Düşmanlardan altın düşer; altınlarla hangarda gemini geliştir ve yeni gemiler al. Ölsen bile topladığın altınlar kaybolmaz. ' +
    'Ortadaki Tamam tuşu bomba atar ve ekranı temizler. 1 tuşu durumunu söyler. 0 tuşu sesli anlatımı kapatır ya da açar. Geri tuşu oyunu durdurur. ' +
    'Bazı bölümlerde dev duvarlar gelir: boşluğun yeri söylenir, boşluktan zil sesi gelir; boşluğun içindeyken zil inceleşir. ' +
    'Her bölümün sonunda dev bir düşman gelir: önce çevresindeki topları, sonra ortadaki parlayan çekirdeği vur. Üç galakside otuz bölüm var.',
    [{ ad: 'Anladım', yap: anaMenu }], anaMenu);
}
function duraklat() {
  if (!oyun || oyun.bitti) return;
  oyun.durdu = true;
  motorDurdur();
  menuAc('DURAKLATILDI', (oyun.sonsuz ? 'Sonsuz mod' : 'Bölüm ' + oyun.bolumNo) + ' · Puan ' + oyun.puan, [
    { ad: 'Devam et', yap: devam },
    { ad: 'Bölümü baştan başlat', yap: () => oyunBaslat(oyun.profil, oyun.bolumNo, oyun.sonsuz) },
    { ad: 'Ana menü', yap: anaMenu }
  ], devam);
}
function devam() {
  if (!oyun) return;
  menuKapat(); oyun.durdu = false;
  $('hud').style.display = 'flex';
  if (oyun.boss) $('bossBar').style.display = 'block'; else if (!oyun.sonsuz) $('ilerleme').style.display = 'block';
  motorBaslat();
  soyle('Devam', true, true);
}

window.geri = () => {
  sesBaslat();
  if (menuAcik()) { if (menuGeri) { cal('menu_sec'); menuGeri(); } return; }
  if (ekran === 'oyun') duraklat();
};
document.addEventListener('visibilitychange', () => { if (document.hidden && oyun && !oyun.bitti && !oyun.durdu && !menuAcik()) duraklat(); });

// =====================================================================
// Kumanda
// =====================================================================
const tuslar = { sol: false, sag: false, yukari: false, asagi: false };
const tusZaman = { sol: 0, sag: 0, yukari: 0, asagi: 0 };
function tusAdi(e) {
  const k = e.key, c = e.keyCode;
  if (k === 'ArrowUp' || c === 38 || c === 19) return 'yukari';
  if (k === 'ArrowDown' || c === 40 || c === 20) return 'asagi';
  if (k === 'ArrowLeft' || c === 37 || c === 21) return 'sol';
  if (k === 'ArrowRight' || c === 39 || c === 22) return 'sag';
  if (k === 'Enter' || k === ' ' || c === 13 || c === 23 || c === 66) return 'tamam';
  if (k === 'Escape' || k === 'Backspace' || k === 'GoBack' || c === 27 || c === 8) return 'geri';
  if (/^[0-9]$/.test(k)) return 'r' + k;
  if (c >= 48 && c <= 57) return 'r' + (c - 48);
  if (c >= 96 && c <= 105) return 'r' + (c - 96);
  return null;
}
document.addEventListener('keydown', (e) => {
  const t = tusAdi(e);
  if (!t) return;
  e.preventDefault();
  sesBaslat();
  if (t === 'geri') { if (!e.repeat) window.geri(); return; }
  if (t === 'r0') { if (!e.repeat) anlatimDegistir(); return; }
  if (menuAcik()) {
    if (e.repeat && t === 'tamam') return;
    if (t === 'yukari' || t === 'sol') menuTasi(-1);
    else if (t === 'asagi' || t === 'sag') menuTasi(1);
    else if (t === 'tamam') menuSec();
    return;
  }
  if (ekran !== 'oyun' || !oyun || oyun.bitti) return;
  if (t in tuslar) { tuslar[t] = true; tusZaman[t] = performance.now(); return; }
  if (t === 'tamam') { if (!e.repeat) bombaAt(); return; }
  if (t === 'r1') durumSoyle();
}, true);
document.addEventListener('keyup', (e) => { const t = tusAdi(e); if (t && t in tuslar) tuslar[t] = false; }, true);
function tusGuvenligi() {
  // Bazı kumandalar bırakma bildirmeyebilir: uzun süre tekrar gelmezse bırakılmış say
  const simdi = performance.now();
  for (const k in tuslar) if (tuslar[k] && simdi - tusZaman[k] > 900) tuslar[k] = false;
}

// =====================================================================
// Ana döngü
// =====================================================================
let onceki = performance.now();
let fpsToplam = 0, fpsSayi = 0, fpsZaman = 0;
function guncelle(dt) {
  if (oyun && ekran === 'oyun' && !oyun.durdu && !menuAcik()) {
    if (!oyun.bitti) {
      tusGuvenligi();
      gemiIlerle(dt);
      ates(dt);
      bolumIlerle(dt);
      dusmanIlerle(dt);
      kutuIlerle(dt);
      altinIlerle(dt);
      duvarIlerle(dt);
      bossIlerle(dt);
      lazerIlerle(dt);
      yakinTehditler(dt);
    }
    if (oyun) mermiIlerle(dt);
    yildizIlerle(dt, oyun ? 60 * oyun.hiz : 30);
  } else {
    yildizIlerle(dt, 18);
  }
  parcacikIlerle(dt);
  for (const p of patlamalar.liste) {
    if (!p.aktif) continue;
    p.t += dt;
    const u = p.t / p.sure;
    const s = p.boy * (0.3 + u * 1.4);
    p.nesne.scale.set(s, s, 1);
    p.nesne.material.opacity = Math.max(0, 1 - u);
    if (u >= 1) patlamalar.birak(p);
  }
  for (const p of sokDalgalari.liste) {
    if (!p.aktif) continue;
    p.t += dt;
    const u = p.t / p.sure;
    const s = p.boy * (0.4 + Math.sqrt(u) * 2.6);
    p.nesne.scale.set(s, s, 1);
    p.nesne.material.opacity = Math.max(0, 1 - u) * 0.45;
    if (u >= 1) sokDalgalari.birak(p);
  }
  if (flasDeger > 0) { flasDeger = Math.max(0, flasDeger - dt * 2.5); $('flas').style.opacity = flasDeger; }
  kameraIlerle(dt);
}
function kaliteDenetle(dt) {
  if (!oyun) return;
  fpsToplam += dt; fpsSayi++;
  fpsZaman += dt;
  if (fpsZaman < 4) return;
  const fps = fpsSayi / fpsToplam;
  fpsToplam = 0; fpsSayi = 0; fpsZaman = 0;
  if (fps < 42 && parlamaAcik) { parlamaAcik = false; return; }
  if (fps < 38 && kalite > 0.55) { kalite = Math.max(0.55, kalite - 0.15); parcacikCarpani = Math.max(0.4, parcacikCarpani - 0.2); boyutla(); }
}
function dongu(simdi) {
  const dt = Math.min(0.05, Math.max(0, (simdi - onceki) / 1000));
  onceki = simdi;
  guncelle(dt);
  kaliteDenetle(dt);
  ciz(dt);
  requestAnimationFrame(dongu);
}

// Testler için
window.__oyun = () => oyun;
window.__ekran = () => ekran;
window.__ilerle = (dt, cizilsin) => { guncelle(dt); if (cizilsin) ciz(dt); };
window.__parlama = (v) => { if (v !== undefined) parlamaAcik = v; return parlamaAcik; };
window.__tus = tuslar;
window.__baslat = (p, b, s) => oyunBaslat(p, b, s);
window.__kayit = () => kayit;
window.__bossHedefi = () => bossHedefi();
window.__menu = () => ({ baslik: $('menuBaslik').textContent, alt: $('menuAlt').textContent, ogeler: menuOgeler.map(menuAdi), no: menuNo, acik: menuAcik() });

$('yukleniyor').style.display = 'none';
anaMenu();
requestAnimationFrame(dongu);
