import pisti from './pisti'; import batak from './batak'; import renk from './renk'; import papaz from './papaz'; import blof from './blof';
import yirmibir from './yirmibir'; import poker from './poker'; import binkm from './binkm';
import okey from './okey'; import okey101 from './okey101'; import domino from './domino'; import tombala from './tombala';
import tavla from './tavla'; import beszar from './beszar'; import acgozlu from './acgozlu'; import yalanci from './yalanci'; import kizma from './kizma'; import emlak from './emlak';
import amiral from './amiral'; import satranc from './satranc'; import dama from './dama'; import dorttas from './dorttas';
import kelime from './kelime'; import bilgi from './bilgi';

export const OYUNLAR = [okey101, okey, batak, pisti, tavla, renk, emlak, poker, binkm, yirmibir, blof, papaz, domino, tombala, beszar, acgozlu, yalanci, kizma, satranc, dama, amiral, dorttas, kelime, bilgi];
const H = Object.fromEntries(OYUNLAR.map((o) => [o.id, o]));
export const oyunBul = (id) => H[id];
// Oyunlar sekmesindeki öbekler: [kimlik, ad, içindeki türler]
export const OBEKLER = [['kart', 'Kart', ['kart']], ['tas', 'Taş', ['tas']], ['zar', 'Zar', ['zar']], ['tahta', 'Tahta ve zekâ', ['tahta', 'zeka']]];
export const obekOyunlari = (id) => { const t = OBEKLER.find((x) => x[0] === id)[2]; return OYUNLAR.filter((o) => t.includes(o.tur)); };
