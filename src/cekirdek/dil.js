// Türkçe yardımcılar: ekler, büyük harf, birleştirme.
// Cihazın dil ayarından bağımsız Türkçe büyük/küçük harf (telefon ve sunucu aynı sonucu verir)
export const buyukHarf = (s) => String(s).replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
export const kucukHarf = (s) => String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
const UNLU = 'aıoueiöü';
function sonUnlu(s) {
  const k = kucukHarf(String(s));
  for (let i = k.length - 1; i >= 0; i--) if (UNLU.includes(k[i])) return k[i];
  return 'e';
}
const unluBiter = (s) => UNLU.includes(kucukHarf(String(s)).slice(-1));
const dar = (u) => ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' })[u];
const genis = (u) => ('aıou'.includes(u) ? 'a' : 'e');
// Murat'ın, Ayşe'nin
export const nin = (ad) => `${ad}'${unluBiter(ad) ? 'n' : ''}${dar(sonUnlu(ad))}n`;
// Murat'a, Ayşe'ye
export const e = (ad) => `${ad}'${unluBiter(ad) ? 'y' : ''}${genis(sonUnlu(ad))}`;
// Murat'ı, Ayşe'yi
export const i = (ad) => `${ad}'${unluBiter(ad) ? 'y' : ''}${dar(sonUnlu(ad))}`;
// Murat'tan, Ayşe'den
export const den = (ad) => `${ad}'${'fstkçşhp'.includes(kucukHarf(String(ad)).slice(-1)) ? 't' : 'd'}${genis(sonUnlu(ad))}n`;
export const buyuk = (s) => (s ? buyukHarf(s[0]) + s.slice(1) : s);
export const ve = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ve ' + a[a.length - 1]);
