// 52'lik deste. Kart = 0..51 tam sayı; tür = kart / 13, değer 1..13 (1 As, 11 Vale, 12 Kız, 13 Papaz).
export const TURLER = ['Sinek', 'Karo', 'Kupa', 'Maça'];
export const DEGERLER = ['', 'As', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Vale', 'Kız', 'Papaz'];
export const tur = (c) => Math.floor(c / 13);
export const deger = (c) => (c % 13) + 1;
export const kart = (t, d) => t * 13 + d - 1;
export const kartAdi = (c) => `${TURLER[tur(c)]} ${DEGERLER[deger(c)]}`;
export const deste = () => Array.from({ length: 52 }, (_, i) => i);
// As en büyük sayılan oyunlarda güç
export const guc = (c) => (deger(c) === 1 ? 14 : deger(c));
export const kartG = (c) => ({ t: 'kart', s: tur(c), d: deger(c) });
export const kapali = { t: 'kart', ters: true };
export const diz = (el, g = guc) => [...el].sort((a, b) => tur(a) - tur(b) || g(a) - g(b));
export const kartOge = (c, h, ek) => ({ id: c, e: kartAdi(c) + (ek ? ', ' + ek : ''), g: kartG(c), h });
