// Tasarım dilinin değerleri (belgeler/TASARIM-DILI.md). Renk ve ölçü yalnız buradan alınır.
import { createContext, useContext } from 'react';

const murdum = {
  zemin: '#2B1029', ortu: '#3F1B3C', ortuKoyu: '#1E0A1D', kenar: '#7E5579', fildisi: '#FFF3DA', fildisiKoyu: '#CDB58C', murekkep: '#26101F',
  soluk: '#DCC3D6', safran: '#FFC145', safranKoyu: '#B97A0B', cini: '#5FE0CF', ciniKoyu: '#1F8F82', nar: '#FF9285', narKoyu: '#B3402F',
  kirmizi: '#B3152C', siyah: '#26101F', kareAcik: '#EBD3A6', kareKoyu: '#A8708F', deniz: '#173A5E', denizCizgi: '#4A7BA8',
};
const karsit = {
  zemin: '#000000', ortu: '#161616', ortuKoyu: '#000000', kenar: '#FFFFFF', fildisi: '#FFFFFF', fildisiKoyu: '#9A9A9A', murekkep: '#000000',
  soluk: '#FFFFFF', safran: '#FFE100', safranKoyu: '#9C8A00', cini: '#5CFFFF', ciniKoyu: '#009C9C', nar: '#FF9C9C', narKoyu: '#C22020',
  kirmizi: '#C00000', siyah: '#000000', kareAcik: '#FFFFFF', kareKoyu: '#7A7A7A', deniz: '#000000', denizCizgi: '#FFFFFF',
};
// Mürdümün renk ailesi değişmiş kardeşleri: yalnız zemin tonları farklıdır
const lacivert = { ...murdum, zemin: '#0F1E38', ortu: '#1C3052', ortuKoyu: '#081226', kenar: '#5F7BA6', soluk: '#C9D6EA', kareKoyu: '#7A93BD' };
const orman = { ...murdum, zemin: '#10291E', ortu: '#1D3E2F', ortuKoyu: '#081A12', kenar: '#5E8A74', soluk: '#C6DCD0', kareKoyu: '#7FA68F' };
export const TEMALAR = { murdum, lacivert, orman, karsit };
export const TUR_RENK = { kart: '#FF9285', tas: '#FFC145', zar: '#5FE0CF', tahta: '#CBB0FF', zeka: '#B4E27C' };
export const YAZI = { duz: 'AHN400', kalin: 'AHN700', agir: 'AHN800' };
export const BOY = { kucuk: 15, metin: 17, orta: 20, baslik: 26, dev: 34 };
export const ARA = { s: 8, m: 12, l: 16, xl: 24 };
export const TemaBaglami = createContext(null);
export const useTema = () => useContext(TemaBaglami);
