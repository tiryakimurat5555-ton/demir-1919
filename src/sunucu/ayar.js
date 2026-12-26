// İnternet sunucusunun adresleri; ilkine ulaşılamazsa sıradaki denenir (bazı mobil operatörler workers.dev'i engelliyor).
// Liste boşken uygulama aynı sunucu çekirdeğini telefonun içinde çalıştırır. Murat ileride ayrı alan adı alınca başa eklenir.
// Paylaşılan masa bağlantısı (sunucu/worker.js masaSayfasi)
export const masaBaglantisi = (no) => `https://masabasi.galaktikimparatorluk.com/m/${no}`;
export const SUNUCU_ADRESI = ['wss://masabasi.galaktikimparatorluk.com/baglan', 'wss://masabasi.tiryakimurat5555.workers.dev/baglan'];
