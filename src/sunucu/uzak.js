// İnternet sunucusuna WebSocket bağlantısı. YerelSunucu ile aynı arayüz: istek(), dinle().
// İleti biçimi: gidiş {no, istek, veri} · yanıt {no, tamam, veri|hata} · bildirim {tur, veri}
export class UzakSunucu {
  constructor(adres, { surdur } = {}) {
    this.adres = adres; this.surdur = surdur;
    this.no = 0; this.bekleyen = {}; this.dinleyen = new Set(); this.deneme = 0; this.kuyruk = [];
    this.baglan();
  }
  baglan() {
    const ws = (this.ws = new WebSocket(this.adres));
    ws.onopen = async () => {
      this.deneme = 0; this.sonSes = Date.now();
      // Yoklama: sessizce kopan bağlantıyı iki taraf da yarım dakikada fark etsin
      clearInterval(this.nabiz);
      this.nabiz = setInterval(() => { if (Date.now() - this.sonSes > 35000) return ws.close(); try { ws.send('ping'); } catch (e) {} }, 10000);
      this.haber('baglanti', true);
      // Kopup yeniden bağlanınca oturumu kendiliğinden sürdür
      const b = this.surdur && (await this.surdur());
      if (b && (await this.gonder('surdur', { belirtec: b })).tamam) this.haber('surdu', null);
      const k = this.kuyruk; this.kuyruk = [];
      k.forEach((f) => f());
    };
    ws.onmessage = (e) => {
      this.sonSes = Date.now();
      if (e.data === 'pong') return;
      let v; try { v = JSON.parse(e.data); } catch (h) { return; }
      if (v.no && this.bekleyen[v.no]) { this.bekleyen[v.no](v); delete this.bekleyen[v.no]; } else if (v.tur) this.haber(v.tur, v.veri);
    };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      clearInterval(this.nabiz);
      Object.values(this.bekleyen).forEach((f) => f({ tamam: false, hata: 'Bağlantı koptu, yeniden bağlanılıyor.' }));
      this.bekleyen = {};
      this.haber('baglanti', false);
      setTimeout(() => this.baglan(), Math.min(15000, 1000 * 2 ** this.deneme++));
    };
    ws.onerror = () => {};
  }
  gonder(istek, veri) {
    return new Promise((coz) => {
      const no = ++this.no;
      this.bekleyen[no] = coz;
      this.ws.send(JSON.stringify({ no, istek, veri }));
      setTimeout(() => { if (this.bekleyen[no]) { delete this.bekleyen[no]; coz({ tamam: false, hata: 'Sunucu yanıt vermedi, yeniden dene.' }); } }, 12000);
    });
  }
  istek(ad, veri) {
    if (this.ws.readyState === 1) return this.gonder(ad, veri);
    return new Promise((coz) => {
      const f = () => this.gonder(ad, veri).then(coz);
      this.kuyruk.push(f);
      setTimeout(() => { if (this.kuyruk.includes(f)) { this.kuyruk = this.kuyruk.filter((x) => x !== f); coz({ tamam: false, hata: 'İnternet bağlantısı yok.' }); } }, 8000);
    });
  }
  dinle(f) { this.dinleyen.add(f); return () => this.dinleyen.delete(f); }
  haber(tur, veri) { this.dinleyen.forEach((f) => f(tur, veri)); }
}
