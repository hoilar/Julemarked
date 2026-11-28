// Frityrgryta og smultringene (konseptet 12.9, «Frityrgryte og smultringer»).
// Gryta er en maskin med program (products.ts, MAKERS), men den steker én porsjon om gangen på 10 spillminutter
// og går derfor i salgsrundene (hvert 5. minutt), ikke i timetikken. Oppskriften kan den fra før (builtin).
// Olje fylles på: legg en flaske i råvarefeltet, så holder den til OIL_PORTIONS porsjoner.
// Glasur: trykk på en smultring og velg glasur. Hver farge blir en egen vare, men alle smultringene deler
// etterspørselen (Product.family), så glasuren gir høyere pris, ikke flere kunder.
// Ingen import her (products.ts importerer fra denne fila).

export const FRYER_ID = 'frityrgryte';
export const OIL = 'olje';
/** Porsjoner én flaske olje holder til. */
export const OIL_PORTIONS = 5;
/** Smultringen uten glasur, og familien alle smultringene hører til (felles etterspørsel). */
export const SMULTRING = 'smultring';
/** Smultringer én boks glasur rekker til. */
export const GLAZE_PER_BOX = 6;

export interface Glaze {
  id: string;
  name: string; // «rød»
  ingredient: string; // glasurboksen (råvare)
  product: string; // smultringen med denne glasuren
  emoji: string;
}

export const GLAZES: Glaze[] = [
  { id: 'rod', name: 'rød', ingredient: 'glasur_rod', product: 'smultring_rod', emoji: '🔴' },
  { id: 'gronn', name: 'grønn', ingredient: 'glasur_gronn', product: 'smultring_gronn', emoji: '🟢' },
  { id: 'hvit', name: 'hvit', ingredient: 'glasur_hvit', product: 'smultring_hvit', emoji: '⚪' },
  { id: 'gull', name: 'gull', ingredient: 'glasur_gull', product: 'smultring_gull', emoji: '🟡' },
];
export const GLAZE_BY_ID: Record<string, Glaze> = Object.fromEntries(GLAZES.map((g) => [g.id, g]));
export const GLAZE_BY_INGREDIENT: Record<string, Glaze> = Object.fromEntries(GLAZES.map((g) => [g.ingredient, g]));
export const isGlaze = (typeId: string) => !!GLAZE_BY_INGREDIENT[typeId];
