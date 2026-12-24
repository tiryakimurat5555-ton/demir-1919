// Menü ikonları: 24 birimlik kare, tek renk
import React from 'react';
import { Circle, Path, Rect } from 'react-native-svg';

export const IKON = {
  oyun: (c) => <><Rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke={c} strokeWidth="2.400" /><Circle cx="8.500" cy="8.500" r="1.900" fill={c} /><Circle cx="12" cy="12" r="1.900" fill={c} /><Circle cx="15.500" cy="15.500" r="1.900" fill={c} /></>,
  sohbet: (c) => <Path d="M3 4h18v13H10l-5 4v-4H3Z" fill="none" stroke={c} strokeWidth="2.400" strokeLinejoin="round" />,
  mesaj: (c) => <><Rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke={c} strokeWidth="2.400" /><Path d="M3 7l9 7 9-7" fill="none" stroke={c} strokeWidth="2.400" /></>,
  oyuncu: (c) => <><Circle cx="12" cy="8" r="4.500" fill={c} /><Path d="M3 21c0-6 4-8 9-8s9 2 9 8Z" fill={c} /></>,
  kupa: (c) => <Path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3c0 4 2 5 4 5M17 5h4c0 4-2 5-4 5M12 14v4M7 21h10" fill="none" stroke={c} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />,
  sirala: (c) => <Path d="M5 21v-7M12 21V4M19 21V10" stroke={c} strokeWidth="4" strokeLinecap="round" />,
  yeni: (c) => <><Rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke={c} strokeWidth="2.400" /><Path d="M12 7.500v9M7.500 12h9" stroke={c} strokeWidth="2.800" strokeLinecap="round" /></>,
  gun: (c) => <><Circle cx="12" cy="12" r="5" fill={c} /><Path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2.100 2.100M17.700 17.700l2.100 2.100M4.200 19.800l2.100-2.100M17.700 6.300l2.100-2.100" stroke={c} strokeWidth="2.400" strokeLinecap="round" /></>,
  kurulu: (c) => <Path d="M2 9h20M5 9v11M19 9v11M8 9l1-5h6l1 5" fill="none" stroke={c} strokeWidth="2.600" strokeLinecap="round" />,
  kayitli: (c) => <Path d="M6 3h12v18l-6-5-6 5Z" fill="none" stroke={c} strokeWidth="2.600" strokeLinejoin="round" />,
  arkadas: (c) => <><Circle cx="8" cy="8" r="4" fill={c} /><Path d="M1 21c0-6 3-8 7-8s7 2 7 8Z" fill={c} /><Circle cx="17" cy="9" r="3" fill="none" stroke={c} strokeWidth="2.200" /><Path d="M17 14c4 0 6 2 6 6" fill="none" stroke={c} strokeWidth="2.200" /></>,
  ayar: (c) => <><Path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1" stroke={c} strokeWidth="2.600" strokeLinecap="round" /><Circle cx="15" cy="6" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /><Circle cx="9" cy="12" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /><Circle cx="17" cy="18" r="2.600" fill="none" stroke={c} strokeWidth="2.400" /></>,
};
