// Yıldız Akıncısı — Android TV için ileri akan 3B uzay atış oyunu.
// Space Impact ruhunda: gemi ilerler, düşmanlar karşıdan gelir, güç kutuları, bölüm sonu canavarları.
// Bu dosya bun ile tek bir klasik betiğe paketlenir (araclar/derle.sh) → assets/web/oyun.js
import * as THREE from './three.module.min.js';

// =====================================================================
// Kayıt ve ayarlar
// =====================================================================
const KAYIT = 'yildizAkincisi.v1';
const BOLUM_SAYISI = 5;
let kayit = {
  kucuk: { acik: 1, rekor: 0 },
  buyuk: { acik: 1, rekor: 0 },
  sonsuzRekor: 0,
  efekt: true, muzik: true, anlatim: true
};
try {
  const k = JSON.parse(localStorage.getItem(KAYIT) || 'null');
  if (k && k.kucuk && k.buyuk) kayit = Object.assign(kayit, k);
} catch (e) {}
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
function uygulamaya(v) { try { window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify(v)); } catch (e) {} }

// =====================================================================
// Ses motoru: önce ses/<ad>.mp3 dosyası, yoksa kodla üretilen yedek ses
// =====================================================================
const SES_DOSYALARI = [
  'lazer', 'lazer_guclu', 'fuze', 'patlama_kucuk', 'patlama_buyuk', 'patlama_boss', 'isabet', 'vuruldu',
  'kalkan', 'kalkan_vurus', 'guc', 'can', 'bomba', 'dusman_ates', 'siren', 'boss_kukreme', 'gelis',
  'kaya_kirilma', 'menu_sec', 'menu_tamam', 'bolum_bitti', 'oyun_bitti', 'motor', 'lazer_uyari', 'lazer_isin'
];
const MUZIKLER = ['muzik_menu', 'muzik_1', 'muzik_2', 'muzik_3', 'muzik_4', 'muzik_5', 'muzik_boss'];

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
  lazer_isin: (h, v) => { ton(h, 110, 1.0, 'sawtooth', 0.25 * v); gurultu(h, 1.0, 0.2 * v, 2000, 'bandpass'); }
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
const sahne = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 600);
let kalite = 1;
function boyutla() {
  const w = window.innerWidth || 960, h = window.innerHeight || 540;
  cizer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1) * kalite);
  cizer.setSize(w, h, false);
  kamera.aspect = w / h; kamera.updateProjectionMatrix();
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

// --- Uzak arka plan: gezegen ve bulutsular (her bölümde değişir) ---
const arkaPlan = new THREE.Group();
sahne.add(arkaPlan);
function arkaPlanKur(b) {
  while (arkaPlan.children.length) {
    const c = arkaPlan.children.pop();
    if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
    if (c.geometry) c.geometry.dispose();
  }
  const gez = new THREE.Mesh(
    new THREE.SphereGeometry(b.gezegen.boy, 32, 20),
    new THREE.MeshLambertMaterial({ map: gezegenDokusu(b.gezegen.renk, b.gezegen.serit), fog: false, emissive: new THREE.Color(b.gezegen.isik || 0x000000), emissiveIntensity: 0.25 })
  );
  gez.position.set(b.gezegen.x, b.gezegen.y, -380);
  arkaPlan.add(gez);
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: bulutDokusu(b.bulut[i % b.bulut.length]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.9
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

function oyuncuModeli() {
  const g = new THREE.Group();
  const govde = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.4, 6), malzeme(0xe8eeff, 0x2244aa, 0.25));
  govde.rotation.x = -Math.PI / 2; g.add(govde);
  const sirt = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 1.3), malzeme(0x9fb3ff));
  sirt.position.set(0, 0.12, 0.35); g.add(sirt);
  const kokpit = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8), malzeme(0x66e0ff, 0x22aaff, 0.9, false));
  kokpit.scale.set(1, 0.7, 1.6); kokpit.position.set(0, 0.28, -0.25); g.add(kokpit);
  const kanat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.9), malzeme(0x4f6dff, 0x1133aa, 0.3));
  kanat.position.set(0, -0.05, 0.45); g.add(kanat);
  [-1, 1].forEach((y) => {
    const uc = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.9), malzeme(0xff4466, 0xff2244, 0.8));
    uc.position.set(1.4 * y, 0.12, 0.5); g.add(uc);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.7, 8), malzeme(0x8899cc));
    motor.rotation.x = Math.PI / 2; motor.position.set(0.55 * y, -0.05, 0.95); g.add(motor);
    const alev = parilti(0x55ccff, 0.55); alev.position.set(0.55 * y, -0.05, 1.4); g.add(alev);
    g.userData['alev' + (y > 0 ? 'Sag' : 'Sol')] = alev;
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
  }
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
  kaya: { can: 4, hiz: 15, r: 1.5, puan: 50 }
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
  }
];

// =====================================================================
// Bölüm sonu canavarları
// =====================================================================
const BOSSLAR = {
  tas: { ad: 'Taş Muhafız', can: 60, renk: 0x8a7a6a, isik: 0xff7733, parca: 2, saldirilar: ['yayilim', 'kaya', 'yayilim'], hiz: 1.0 },
  buz: { ad: 'Buz Ejderi', can: 80, renk: 0x9fdcff, isik: 0x33ccff, parca: 3, saldirilar: ['halka', 'nisan', 'yayilim'], hiz: 1.1 },
  kovan: { ad: 'Kovan Kraliçesi', can: 95, renk: 0x6aa22a, isik: 0xffee33, parca: 4, saldirilar: ['cagir', 'yayilim', 'halka'], hiz: 1.0 },
  alev: { ad: 'Alev Çekirdeği', can: 110, renk: 0xcc4411, isik: 0xffcc22, parca: 4, saldirilar: ['lazer', 'halka', 'nisan'], hiz: 1.2 },
  goz: { ad: 'Karanlık Göz', can: 140, renk: 0x3a1a5a, isik: 0xff44ff, parca: 6, saldirilar: ['lazer', 'cagir', 'halka', 'nisan', 'yayilim'], hiz: 1.3 }
};

const BOSS_OLCEK = 1.7;
function bossModeli(tanim) {
  const g = new THREE.Group();
  const govde = new THREE.Group(); g.add(govde);
  const ana = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2, 1), malzeme(tanim.renk, tanim.isik, 0.15));
  govde.add(ana);
  const halka = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.35, 8, 28), malzeme(0x555566, tanim.isik, 0.3));
  govde.add(halka); g.userData.halka = halka;
  const cekirdek = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), malzeme(0xffffff, tanim.isik, 1.2, false));
  cekirdek.position.z = 2.6; g.add(cekirdek);
  const cp = parilti(tanim.isik, 5); cp.position.z = 2.8; g.add(cp);
  g.userData.cekirdek = cekirdek; g.userData.cekirdekParilti = cp;
  const parcalar = [];
  for (let i = 0; i < tanim.parca; i++) {
    const a = (i / tanim.parca) * Math.PI * 2 + Math.PI / tanim.parca;
    const p = new THREE.Group();
    const top = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 0), malzeme(tanim.renk, tanim.isik, 0.4));
    p.add(top);
    const nam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.4, 6), malzeme(0x444455));
    nam.rotation.x = Math.PI / 2; nam.position.z = 0.9; p.add(nam);
    const pp = parilti(tanim.isik, 1.8); pp.position.z = 1.4; p.add(pp);
    p.position.set(Math.cos(a) * 4.6, Math.sin(a) * 4.6, 0.8);
    g.add(p);
    parcalar.push({ grup: p, a });
  }
  return { grup: g, parcalar };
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
function patlama(x, y, z, boy, renk, parcacik = 40) {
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
const gemiModeli = oyuncuModeli();
gemiModeli.scale.setScalar(0.62);
gemiModeli.visible = false;
sahne.add(gemiModeli);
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
  oyun = {
    profil, z, sonsuz,
    bolumNo: sonsuz ? 1 : bolumNo,
    b: BOLUMLER[(sonsuz ? 0 : bolumNo - 1)],
    can: z.can, bomba: z.bomba, puan: 0, vurulma: 0,
    gemi: { x: 0, y: -0.5, vx: 0, vy: 0, dokunulmaz: 2.0, kalkan: 0 },
    silah: 'tek', silahSeviye: 1, fuze: 0,
    atesSayac: 0, fuzeSayac: 0,
    t: 0, dogmaSayac: 2.5, dizilisSayac: 9, kutuSayac: 18,
    dusmanlar: [], kutular: [], boss: null, bossGeldi: false,
    lazerler: [], bitti: false, durdu: false,
    sarsinti: 0, hiz: 1, sonsuzSeviye: 1, sonsuzBossSayac: 95,
    yakinUyari: 0, durumSayac: 0
  };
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
  soyle(ad + '. Yön tuşlarıyla gemiyi yönet, ateş kendiliğinden. Tamam tuşu bomba atar. ' + oyun.can + ' canın, ' + oyun.bomba + ' bomban var.', true, true);
}

function temizle() {
  for (const d of (oyun ? oyun.dusmanlar : [])) dunya.remove(d.grup);
  for (const k of (oyun ? oyun.kutular : [])) dunya.remove(k.grup);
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
  const can = Math.max(1, Math.round(t.can * oyun.z.dusmanCan * (ek.boy ? ek.boy : 1) * (oyun.sonsuz ? 1 + oyun.sonsuzSeviye * 0.15 : 1)));
  const d = {
    tur, grup, x, y, z, can, maxCan: can, r: t.r * (ek.boy || 1),
    hiz: t.hiz * (ek.hizCarpan || 1) * oyun.hiz,
    t: rastgele(0, 6), atesSayac: t.ates ? rastgele(1, t.ates / oyun.z.atesCarpan) : 0,
    ox: x, oy: y, dalgaGenlik: ek.genlik || 0, dalgaHiz: ek.dalgaHiz || 2,
    donus: new THREE.Vector3(rastgele(-1, 1), rastgele(-1, 1), rastgele(-1, 1)),
    hedefKilit: false, vurulduSayac: 0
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
    oyun.atesSayac = oyun.profil === 'kucuk' ? 0.15 : 0.17;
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
  if (oyun.fuze > 0) {
    oyun.fuze -= dt;
    oyun.fuzeSayac -= dt;
    if (oyun.fuzeSayac <= 0) {
      oyun.fuzeSayac = 0.9;
      for (const yan of [-1, 1]) {
        const f = fuzeler.al(); if (!f) break;
        f.x = g.x + yan * 1.3; f.y = g.y; f.z = -0.5; f.vx = yan * 6; f.vy = 4; f.vz = -20; f.hedef = null; f.omur = 4;
        f.nesne.position.set(f.x, f.y, f.z);
      }
      cal('fuze', { vol: 0.5 });
    }
    if (oyun.fuze <= 0) { soyle('Füzeler bitti.', false); hudGuncelle(); }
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
  d.can -= guc;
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
  const buyuk = d.tur === 'tank' || (d.tur === 'kaya' && d.r > 2);
  patlama(d.x, d.y, d.z, buyuk ? 5 : 3, renk, buyuk ? 70 : 40);
  cal(d.tur === 'kaya' ? 'kaya_kirilma' : buyuk ? 'patlama_buyuk' : 'patlama_kucuk', { vol: 0.8, konum: d, oran: rastgele(0.9, 1.1) });
  if (!puanli) return;
  oyun.puan += TURLER[d.tur].puan;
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
    if (d.z > 8) { oyun.dusmanlar.splice(i, 1); dunya.remove(d.grup); }
  }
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
      if (mesafe < oyun.z.cekim) { k.x += dx * 2.5 * dt; k.y += dy * 2.5 * dt; }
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
  else if (tur === 'fuze') oyun.fuze = Math.max(oyun.fuze, 0) + 14;
  else if (tur === 'kalkan') { oyun.gemi.kalkan = 12; cal('kalkan', { vol: 0.8 }); }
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
  if (oyun.silahSeviye > 1) oyun.silahSeviye = 1; else oyun.silah = 'tek';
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
    toplamMax: toplamCan, t: 0, saldiriSayac: 3, saldiriNo: 0, faz: 1, vurulduSayac: 0, soyleSayac: 0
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
  if (!oyun.sonsuz) muzikCal('muzik_boss');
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
    const acik = b.parcalar.every((p) => p.olu);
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
      if (kalan === 0) {
        b.faz = 2;
        cal('boss_kukreme', { vol: 1, oran: 1.2 });
        soyle('Bütün toplar yok! Şimdi ortadaki parlayan çekirdeği vur!', true, true);
        buyukMesaj('ÇEKİRDEK AÇIK!', '', 2);
      } else soyle(kalan + ' top kaldı.', true);
    }
  } else {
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
function lazerBaslat(b) {
  const hx = oyun.gemi.x, hy = oyun.gemi.y;
  const uzun = Math.abs(b.z) + 10;
  const geo = new THREE.CylinderGeometry(0.15, 0.15, uzun, 8, 1, true);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xff2244, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(hx, hy, b.z / 2 + 5);
  sahne.add(mesh);
  oyun.lazerler.push({ mesh, x: hx, y: hy, t: 0, uyari: oyun.profil === 'kucuk' ? 1.8 : 1.2, sure: 1.0, ses: false });
  cal('lazer_uyari', { vol: 0.9, konum: { x: hx, y: hy, z: -10 } });
  soyle('Lazer! Kaç!', true);
}
function lazerIlerle(dt) {
  for (let i = oyun.lazerler.length - 1; i >= 0; i--) {
    const l = oyun.lazerler[i];
    l.t += dt;
    if (l.t < l.uyari) {
      l.mesh.material.opacity = 0.25 + 0.25 * Math.sin(l.t * 30);
    } else if (l.t < l.uyari + l.sure) {
      if (!l.ses) { l.ses = true; cal('lazer_isin', { vol: 1, konum: { x: l.x, y: l.y, z: -10 } }); l.mesh.scale.set(7, 1, 7); l.mesh.material.opacity = 0.85; l.mesh.material.color.set(0xff88aa); }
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
  }
}
function sonsuzManzara() {
  const b = BOLUMLER[(oyun.sonsuzSeviye - 1) % BOLUMLER.length];
  oyun.b = Object.assign({}, b, { turler: { avci: 3, dalga: 3, tank: 1 + oyun.sonsuzSeviye * 0.3, kamikaze: 2, mayin: 2, kaya: 2 } });
  arkaPlanKur(oyun.b);
  muzikCal(b.muzik);
  hudGuncelle();
}

function bolumBitti() {
  if (!oyun || oyun.bitti) return;
  oyun.bitti = true;
  motorDurdur();
  muzikDurdur();
  cal('bolum_bitti', { vol: 1 });
  const p = kayit[oyun.profil];
  const sonraki = oyun.bolumNo + 1;
  if (sonraki > p.acik) p.acik = Math.min(sonraki, BOLUM_SAYISI + 1);
  if (oyun.puan > p.rekor) p.rekor = oyun.puan;
  kaydet();
  const yildiz = oyun.vurulma === 0 ? 3 : oyun.vurulma <= 2 ? 2 : 1;
  const yazi = '★'.repeat(yildiz) + '☆'.repeat(3 - yildiz);
  const son = oyun.bolumNo >= BOLUM_SAYISI;
  const puan = oyun.puan;
  if (son) {
    soyle('Tebrikler! Beş bölümün hepsini bitirdin ve Karanlık Göz\'ü yendin! Galaksi kurtuldu! Puanın ' + puan + '. Sonsuz mod açıldı.', true, true);
    menuAc('GALAKSİ KURTULDU! ' + yazi, 'Puan: ' + puan + ' · Sonsuz mod açıldı!', [
      { ad: 'Sonsuz moda başla', yap: () => oyunBaslat(oyun.profil, 1, true) },
      { ad: 'Ana menü', yap: anaMenu }
    ], anaMenu, true);
  } else {
    soyle('Bölüm tamamlandı! ' + yildiz + ' yıldız. Puanın ' + puan + '.', true, true);
    menuAc('BÖLÜM TAMAM! ' + yazi, oyun.b.ad + ' · Puan: ' + puan, [
      { ad: 'Sonraki bölüm: ' + BOLUMLER[sonraki - 1].ad, yap: () => oyunBaslat(oyun.profil, sonraki) },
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
  if (oyun.sonsuz && oyun.puan > kayit.sonsuzRekor) { kayit.sonsuzRekor = oyun.puan; kaydet(); }
  const p = kayit[oyun.profil];
  if (oyun.puan > p.rekor) { p.rekor = oyun.puan; kaydet(); }
  const profil = oyun.profil, bolumNo = oyun.bolumNo, sonsuz = oyun.sonsuz, puan = oyun.puan;
  setTimeout(() => {
    soyle('Oyun bitti. Puanın ' + puan + '. Korkma, tekrar deneyebilirsin!', true, true);
    menuAc('OYUN BİTTİ', 'Puan: ' + puan + (sonsuz ? ' · Rekor: ' + kayit.sonsuzRekor : ''), [
      { ad: 'Tekrar dene', yap: () => oyunBaslat(profil, bolumNo, sonsuz) },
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
  const ivme = 70, maks = oyun.profil === 'kucuk' ? 11 : 13, surtunme = 8;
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
  gemiModeli.userData.alevSag.scale.set(alevBoy, alevBoy, 1);
  gemiModeli.userData.alevSol.scale.set(alevBoy, alevBoy, 1);
  if (Math.random() < 0.8) {
    parcacikSac(g.x + 0.55, g.y - 0.05, 1.5, 1, 0x3fb6ff, 1, 0.35, 0.2);
    parcacikSac(g.x - 0.55, g.y - 0.05, 1.5, 1, 0x3fb6ff, 1, 0.35, 0.2);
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
  let t = oyun.can + ' can, ' + oyun.bomba + ' bomba, puan ' + oyun.puan + '. ';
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
  $('puan').textContent = oyun.puan.toLocaleString('tr-TR');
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
function menuCiz() {
  const l = $('menuListe'); l.innerHTML = '';
  menuOgeler.forEach((m, i) => {
    const d = document.createElement('div');
    d.className = 'secenek' + (i === menuNo ? ' secili' : '');
    d.textContent = menuAdi(m);
    l.appendChild(d);
  });
}
function menuKapat() { $('menu').classList.remove('goster'); }
function menuTasi(f) { menuNo = (menuNo + f + menuOgeler.length) % menuOgeler.length; cal('menu_sec', { vol: 0.6 }); menuCiz(); soyle(menuAdi(menuOgeler[menuNo]), true, true); }
function menuSec() { const m = menuOgeler[menuNo]; if (!m) return; cal('menu_tamam', { vol: 0.7 }); m.yap(); }

function anaMenu() {
  temizle();
  motorDurdur();
  oyun = null; ekran = 'menu';
  gemiModeli.visible = false;
  arkaPlanKur(BOLUMLER[4]);
  muzikCal('muzik_menu');
  const sonsuzAcik = kayit.kucuk.acik > BOLUM_SAYISI || kayit.buyuk.acik > BOLUM_SAYISI;
  const ogeler = [
    { ad: () => 'Küçük pilot · 5 yaş · ' + profilDurumu('kucuk'), yap: () => profilMenu('kucuk') },
    { ad: () => 'Büyük pilot · 8 yaş · ' + profilDurumu('buyuk'), yap: () => profilMenu('buyuk') }
  ];
  if (sonsuzAcik) ogeler.push({ ad: () => 'Sonsuz mod · Rekor ' + kayit.sonsuzRekor, yap: () => oyunBaslat(kayit.buyuk.acik > BOLUM_SAYISI ? 'buyuk' : 'kucuk', 1, true) });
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
  return a > BOLUM_SAYISI ? 'Hepsi bitti' : 'Bölüm ' + a;
}
function profilMenu(p) {
  const acik = Math.min(kayit[p].acik, BOLUM_SAYISI);
  const ogeler = [];
  ogeler.push({ ad: 'Devam: Bölüm ' + acik + ' · ' + BOLUMLER[acik - 1].ad, yap: () => oyunBaslat(p, acik) });
  for (let i = 1; i <= acik; i++) if (i !== acik) ogeler.push({ ad: 'Bölüm ' + i + ' · ' + BOLUMLER[i - 1].ad, yap: () => oyunBaslat(p, i) });
  ogeler.push({ ad: 'Geri', yap: anaMenu });
  menuAc(p === 'kucuk' ? 'KÜÇÜK PİLOT' : 'BÜYÜK PİLOT', 'Rekor: ' + kayit[p].rekor, ogeler, anaMenu);
}
function nasil() {
  menuAc('NASIL OYNANIR?',
    'Yön tuşlarıyla gemini yukarı, aşağı, sağa ve sola sür. Ateş kendiliğinden yapılır. ' +
    'Renkli kutuları topla: sarı çift atış, yeşil yayılan atış, kırmızı güdümlü füze, mavi kalkan, pembe ek can, beyaz bomba. ' +
    'Ortadaki Tamam tuşu bomba atar ve ekranı temizler. 1 tuşu durumunu söyler. Geri tuşu oyunu durdurur. ' +
    'Her bölümün sonunda dev bir düşman gelir: önce çevresindeki topları, sonra ortadaki parlayan çekirdeği vur.',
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
  if (fps < 38 && kalite > 0.55) { kalite = Math.max(0.55, kalite - 0.15); parcacikCarpani = Math.max(0.4, parcacikCarpani - 0.2); boyutla(); }
}
function dongu(simdi) {
  const dt = Math.min(0.05, Math.max(0, (simdi - onceki) / 1000));
  onceki = simdi;
  guncelle(dt);
  kaliteDenetle(dt);
  cizer.render(sahne, kamera);
  requestAnimationFrame(dongu);
}

// Testler için
window.__oyun = () => oyun;
window.__ekran = () => ekran;
window.__ilerle = (dt, ciz) => { guncelle(dt); if (ciz) cizer.render(sahne, kamera); };
window.__tus = tuslar;

$('yukleniyor').style.display = 'none';
anaMenu();
requestAnimationFrame(dongu);
