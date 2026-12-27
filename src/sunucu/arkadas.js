// Arkadaşların çevrimiçi ve çevrimdışı olduğunu duyurur. Sunucu gelişi kendisi söyler ('arkadasGeldi'); gidişi liste değişince buradan anlaşılır.
// Kısa kopmalar (uygulama değiştirme, ağ değişimi) duyurulmaz: BEKLE dolmadan dönen gitmemiş sayılır.
export const BEKLE = 30000;
export function arkadasIzleyici({ istek, geldi, gitti, simdi = () => Date.now(), sonra = (f, ms) => setTimeout(f, ms), iptal = (i) => clearTimeout(i) }) {
  let b = null, saat = null, sessiz = 0, tur = 0;
  const kur = (ms) => { iptal(saat); saat = sonra(yokla, ms); };
  async function yokla() {
    saat = null;
    const t = tur, y = await istek('arkadaslar');
    if (t !== tur || !y || !y.tamam) return;
    const an = simdi(), ilk = !b, l = y.veri.arkadas; let kalan = 0;
    if (ilk) b = {};
    for (const ad in b) if (!l.some((x) => x.ad === ad)) delete b[ad]; // arkadaşlıktan çıkan
    for (const x of l) {
      const e = b[x.ad];
      if (!e) b[x.ad] = { acik: x.cevrimici, gitAn: 0 };
      else if (x.cevrimici) { e.gitAn = 0; if (!e.acik) { e.acik = true; if (an > sessiz) geldi(x.ad); } } else if (e.acik) {
        if (!e.gitAn) e.gitAn = an;
        const k = e.gitAn + BEKLE - an;
        if (k <= 0) { e.acik = false; e.gitAn = 0; gitti(x.ad); } else kalan = kalan ? Math.min(kalan, k) : k;
      }
    }
    if (kalan && !saat) kur(kalan);
  }
  return {
    // Giriş yapılınca ve bağlantı yeniden kurulunca: liste sessizce baştan öğrenilir
    basla() { tur++; b = null; sessiz = simdi() + BEKLE; kur(0); },
    dur() { tur++; b = null; iptal(saat); saat = null; },
    degisti() { if (b) kur(1500); },
    geldi(ad) { const e = b && b[ad]; if (e && e.acik && !e.gitAn) return; if (e) Object.assign(e, { acik: true, gitAn: 0 }); geldi(ad); },
  };
}
