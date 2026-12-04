// Tapet på bakveggen (konseptet 12.10, «Tapet»). Kjøpes i Dekoringen og kommer som en tapetrull (tapet_<id>) i
// lageret. Trykk på rullen for å sette tapeten opp. Bytter du, kommer den gamle tilbake som rull. Fyren bak
// containeren river den ned (TAPET_REMOVE kr kontant). Bare pynt. De eksklusive tapetene kan bare vinnes, sammen
// med en premie (shared/prizes.ts). Tapeten står i WallState.tapet og følger bakveggen (og boden).
// Grafikk: GRAFIKK.md («Tapet til bakveggen»), client/public/art/tapet/.

import type { Tool } from './products.ts';

export interface Wallpaper {
  id: string;
  name: string;
  price: number; // 0 = eksklusiv, kan ikke kjøpes
  blurb: string;
  exclusive?: boolean;
}

export const WALLPAPERS: Wallpaper[] = [
  { id: 'klassisk', name: 'Klassisk jul', price: 499, blurb: 'Dyp julerød med små gullprikker og noen blinkende stjerner.' },
  { id: 'grangronn', name: 'Grangrønn', price: 599, blurb: 'Mørk grangrønn med granbar, kongler og snøprikker.' },
  { id: 'vintermagi', name: 'Vintermagi', price: 699, blurb: 'Lys isblå med snøkrystaller i alle størrelser.' },
  { id: 'pepperkake', name: 'Pepperkakejul', price: 799, blurb: 'Kremfarget med pepperkakehus, hjerter og polkagris.' },
  { id: 'norsk', name: 'Norsk jul', price: 899, blurb: 'Lusekoftemønster i rødt og hvitt.' },
  { id: 'julenatt', name: 'Julenatt', price: 999, blurb: 'Nattblå med gylne stjerner.' },
  { id: 'gull', name: 'Gulltapet', price: 0, exclusive: true, blurb: 'Bare for den som har ledet sesongen.' },
  { id: 'lykke', name: 'Lykketapet', price: 0, exclusive: true, blurb: 'Bare for lotterivinnere.' },
  { id: 'natt', name: 'Nattapet', price: 0, exclusive: true, blurb: 'Bare for nattens konge. Noe kikker fram.' },
];
export const WALLPAPER_BY_ID: Record<string, Wallpaper> = Object.fromEntries(WALLPAPERS.map((w) => [w.id, w]));
export const WALLPAPERS_FOR_SALE = WALLPAPERS.filter((w) => !w.exclusive);

/** Fyren river ned tapeten for så mye kontant. */
export const TAPET_REMOVE = 200;

export const rollOf = (id: string) => `tapet_${id}`;
export const wallpaperOfRoll = (typeId: string): Wallpaper | undefined =>
  typeId.startsWith('tapet_') ? WALLPAPER_BY_ID[typeId.slice(6)] : undefined;

export const tileOf = (id: string) => `/art/tapet/${id}.png`;
export const iconOf = (id: string) => `/art/tapet/${id}-ikon.png`;

/** Tapetrullene i lageret (2×4 ruter, stående). Verktøy: kan ikke selges på bordet. */
export const WALLPAPER_ROLLS: Tool[] = WALLPAPERS.map((w) => ({
  kind: 'tool',
  id: rollOf(w.id),
  name: `Tapetrull: ${w.name}`,
  emoji: '🧻',
  image: `/art/tapet/${w.id}-rull.png`,
  price: w.price,
  size: { w: 2, h: 4 },
  blurb: `${w.blurb} Trykk på rullen for å sette tapeten opp på bakveggen.`,
  tapet: w.id,
}));
