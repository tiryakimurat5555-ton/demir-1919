import pisti from './pisti'; import batak from './batak'; import blof from './blof'; import papaz from './papaz';
import renk from './renk'; import doksandokuz from './doksandokuz'; import scopa from './scopa'; import binkm from './binkm'; import barut from './barut'; import sonviraj from './sonviraj'; import kaos from './kaos';
import okey from './okey'; import domino from './domino'; import tombala from './tombala';
import tavla from './tavla'; import kizma from './kizma'; import yalanci from './yalanci'; import acgozlu from './acgozlu'; import emlak from './emlak'; import olayufku from './olayufku'; import demirtaht from './demirtaht'; import bogaz from './bogaz'; import hirsiz from './hirsiz'; import kiyamet from './kiyamet'; import sizma from './sizma'; import kiyi from './kiyi'; import duduk from './duduk'; import kure from './kure'; import patron from './patron'; import halka from './halka'; import makinist from './makinist'; import davetli from './davetli'; import kulehatti from './kulehatti';
import satranc from './satranc'; import dama from './dama'; import dorttas from './dorttas'; import amiral from './amiral';
import mangala from './mangala'; import hafiza from './hafiza'; import tkm from './tkm';
import kelime from './kelime'; import bilgi from './bilgi';

// Yeni masa ekranındaki kategoriler ve içlerindeki sıra: [ad, oyunlar]
// Yalnız kuralı kısa, karşılıklı ve eğlenceli oyunlar. Çıkarılan 15 oyun `oyunlar-37-yedek` dalında.
export const OBEKLER = [
  ['İskambil', [pisti, batak, scopa, doksandokuz, blof, papaz]],
  ['Özel kartlar', [renk, binkm, barut, sonviraj, kaos, bogaz, sizma]],
  ['Taş', [okey, mangala, domino, tombala]],
  ['Zar', [tavla, kizma, yalanci, acgozlu, emlak, olayufku, demirtaht]],
  ['Gerçek zamanlı', [kulehatti, kure, patron, makinist, davetli, hirsiz, kiyamet]],
  ['Tahta ve zekâ', [satranc, dama, dorttas, amiral, kiyi, halka, duduk, bilgi, kelime, hafiza, tkm]],
];
export const OYUNLAR = OBEKLER.flatMap((o) => o[1]);
const H = Object.fromEntries(OYUNLAR.map((o) => [o.id, o]));
export const oyunBul = (id) => H[id];
