// Oppskriftene historiene trenger (maskinoppskrifter til varene stamkundene bestiller eller vil kjøpe).
// - Avisa: hver av dem står garantert i Markedsposten minst én gang mellom 30. november og 15. desember
//   (server/paper.ts), i tillegg til at de kan komme tilfeldig som før.
// - Klas Olsen: fra 15. desember selger han «Juleheftet» med dem Julebakst-heftet ikke har (pluss kransekake
//   og lussekatter), for dem som ble med sent eller ikke rakk å skrive dem av. Heftene overlapper ikke.
// Regnes ut fra historiene, så nye historier med nye varer kommer med av seg selv.
import { CHARACTER_BY_ID } from './characters.ts';
import { MACHINE_BOOK } from './cookbook.ts';
import { COOKIE_BOX_FULL, COOKIE_SORTS, ITEM_TYPES } from './products.ts';
import { KOMITE } from './komite.ts';
import { STORIES } from './stories.ts';

export const JULEHEFTE = 'julehefte';
/** Avisa: vinduet der historieoppskriftene garantert kommer (måned × 100 + dag, samme år som utgaven). */
export const STORY_RECIPE_WINDOW = { from: 1130, to: 1215 };

function storyProducts(): Set<string> {
  const out = new Set<string>();
  for (const s of STORIES) {
    const order = CHARACTER_BY_ID[s.charId]?.order;
    if (order && s.steps.some((st) => st.on.kind === 'levert')) out.add(order.productId);
    for (const st of [...s.steps, ...(s.late ? [s.late.step] : [])]) {
      if (st.on.kind === 'kjop' && st.on.productId) out.add(st.on.productId);
      if (st.on.kind === 'komite') out.add(KOMITE.productId);
    }
  }
  // Kakeboksen med syv slag lages av de sju småkakene.
  if (out.has(COOKIE_BOX_FULL)) for (const c of COOKIE_SORTS) out.add(c);
  return out;
}

/** Maskinoppskriftene (BOOK-id) historiene trenger, i fast rekkefølge. */
export const STORY_RECIPES: string[] = (() => {
  const wanted = storyProducts();
  return MACHINE_BOOK.filter((b) => Object.keys(b.outputs).some((id) => wanted.has(id))).map((b) => b.id);
})();

// Heftene i products.ts har listene skrevet inn for hånd: si fra hvis de til sammen ikke dekker historiene
// (ny historie med ny vare).
{
  const recipesOf = (id: string) => (ITEM_TYPES[id] as { recipes?: string[] } | undefined)?.recipes ?? [];
  const inBook = new Set([...recipesOf(JULEHEFTE), ...recipesOf('julebakst')]);
  const missing = STORY_RECIPES.filter((id) => !inBook.has(id));
  if (missing.length) console.warn(`Juleheftet mangler historieoppskrifter: ${missing.join(', ')} (Julebakst + Juleheftet, shared/products.ts)`);
}
