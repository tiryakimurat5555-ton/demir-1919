import pisti from './pisti'; import batak from './batak'; import renk from './renk'; import papaz from './papaz'; import blof from './blof';
import yirmibir from './yirmibir'; import poker from './poker'; import binkm from './binkm'; import king from './king'; import kupa from './kupa'; import maca from './maca';
import doksandokuz from './doksandokuz'; import scopa from './scopa'; import altinci from './altinci'; import remi from './remi'; import golf from './golf'; import barut from './barut'; import sehir from './sehir';
import okey from './okey'; import okey101 from './okey101'; import domino from './domino'; import tren from './tren'; import tombala from './tombala';
import tavla from './tavla'; import beszar from './beszar'; import acgozlu from './acgozlu'; import yalanci from './yalanci'; import kutu from './kutu'; import kizma from './kizma'; import emlak from './emlak';
import amiral from './amiral'; import satranc from './satranc'; import dama from './dama'; import reversi from './reversi'; import dorttas from './dorttas';
import kelime from './kelime'; import bilgi from './bilgi';

// Yeni masa ekranındaki öbekler ve içlerindeki sıra: [kimlik, ad, oyunlar]
export const OBEKLER = [
  ['iskambil', 'İskambil', [batak, king, pisti, maca, kupa, remi, poker, doksandokuz, scopa, yirmibir, golf, blof, papaz]],
  ['ozel', 'Özel kartlar', [renk, binkm, altinci, barut, sehir]],
  ['tas', 'Taş', [okey101, okey, tren, domino, tombala]],
  ['zar', 'Zar', [tavla, emlak, beszar, acgozlu, kutu, yalanci, kizma]],
  ['tahta', 'Tahta ve zekâ', [satranc, dama, reversi, amiral, dorttas, kelime, bilgi]],
];
export const OYUNLAR = OBEKLER.flatMap((o) => o[2]);
const H = Object.fromEntries(OYUNLAR.map((o) => [o.id, o]));
export const oyunBul = (id) => H[id];
export const obekOyunlari = (id) => OBEKLER.find((x) => x[0] === id)[2];
