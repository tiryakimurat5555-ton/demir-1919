// İnternet sunucusuna WebSocket bağlantısı. YerelSunucu ile aynı arayüz: istek(), dinle().
// İleti biçimi: gidiş {no, istek, veri} · yanıt {no, tamam, veri|hata} · bildirim {tur, veri}
export class UzakSunucu {
  constructor(adres, { surdur } = {}) {
    this.adresler = [].concat(adres); this.sira = 0; this.surdur = surdur; // ilk adrese ulaşılamazsa sıradaki denenir
    this.no = 0; this.bekleyen = {}; this.dinleyen = new Set(); this.deneme = 0; this.kuyruk = [];
    this.baglan();
  }
  baglan() {
    const ws = (this.ws = new WebSocket(this.adresler[this.sira % this.adresler.length]));
    ws.onopen = async () => {
      ws.acildi = true;
      this.deneme = 0; this.sonSes = Date.now();
      // Yoklama: sessizce kopan bağlantıyı iki taraf da yarım dakikada fark etsin
      clearInterval(this.nabiz);
      this.nabiz = setInterval(() => { if (Date.now() - this.sonSes > 35000) return ws.kes(); try { ws.send('ping'); } catch (e) {} }, 10000);
      this.haber('baglanti', true);
      // Kopup yeniden bağlanınca oturumu kendiliğinden sürdür
      const b = this.surdur && (await this.surdur());
      if (b && (await this.gonder('surdur', { belirtec: b })).tamam) this.haber('surdu', null);
      const k = this.kuyruk; this.kuyruk = [];
      k.forEach((f) => f());
    };
    ws.onmessage = (e) => {
      if (bitti) return;
      this.sonSes = Date.now();
      if (e.data === 'pong') return;
      let v; try { v = JSON.parse(e.data); } catch (h) { return; }
      if (v.no && this.bekleyen[v.no]) { this.bekleyen[v.no](v); delete this.bekleyen[v.no]; } else if (v.tur) this.haber(v.tur, v.veri);
    };
    // Kapanış cevabı gecikebilir; bir kez çalışır, kendimiz kapatınca beklenmez (ws.kes)
    let bitti = false;
    ws.kes = () => { ws.onclose(); try { ws.close(); } catch (e) {} };
    ws.onclose = () => {
      if (bitti) return;
      bitti = true;
      clearInterval(this.nabiz);
      Object.values(this.bekleyen).forEach((f) => f({ tamam: false, ag: true, hata: 'Bağlantı koptu, yeniden bağlanılıyor.' }));
      this.bekleyen = {};
      // Aynı kopma bir kez duyurulur, sonraki başarısız denemeler sessizdir
      if (ws.acildi) this.haber('baglanti', false); else this.sira++;
      setTimeout(() => this.baglan(), Math.min(15000, 1000 * 2 ** this.deneme++));
    };
    ws.onerror = () => {};
  }
  gonder(istek, veri) {
    return new Promise((coz) => {
      const no = ++this.no;
      this.bekleyen[no] = coz;
      this.ws.send(JSON.stringify({ no, istek, veri }));
      // Ses kaydı yavaş internette uzun sürebilir
      setTimeout(() => { if (this.bekleyen[no]) { delete this.bekleyen[no]; coz({ tamam: false, ag: true, hata: 'Sunucu yanıt vermedi, yeniden dene.' }); } }, istek === 'sesYolla' || istek === 'sesAl' ? 45000 : 12000);
    });
  }
  istek(ad, veri) {
    if (this.ws.readyState === 1) return this.gonder(ad, veri);
    return new Promise((coz) => {
      const f = () => this.gonder(ad, veri).then(coz);
      this.kuyruk.push(f);
      setTimeout(() => { if (this.kuyruk.includes(f)) { this.kuyruk = this.kuyruk.filter((x) => x !== f); coz({ tamam: false, ag: true, hata: 'İnternet bağlantısı yok.' }); } }, 8000);
    });
  }
  // Uygulama öne gelince: arka planda kopmuş bağlantı beklenmeden yenilenir
  uyan() { if (this.ws.readyState === 1 && Date.now() - this.sonSes > 15000) this.ws.kes(); }
  dinle(f) { this.dinleyen.add(f); return () => this.dinleyen.delete(f); }
  haber(tur, veri) { this.dinleyen.forEach((f) => f(tur, veri)); }
}
