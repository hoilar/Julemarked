// Glansboka: ett glansbilde per vare. Varer du kan lage (kjelen eller en maskin) får du bildet for etter
// madeGoal vellykkede omganger; de andre etter soldGoal solgte til kunder (sjeldne og hjemmelagde uten maskin: færre).
// Hvert bilde gir en bitteliten bonus på akkurat den varen. Du får bare ett av hvert, og de kan ikke byttes.
// Full kategori gir flere kunder på alt i kategorien; full bok gir flere kunder på alt og premien «Glanssamler».

import { CATEGORIES, type Category } from './categories.ts';
import { MAKERS, PRODUCTS, isPrizeItem } from './products.ts';
import { RECIPES } from './recipes.ts';

export const GLANSBOK = {
  /** Vellykkede omganger i kjelen eller en maskin før du får bildet for en vare du lager. */
  madeGoal: 10,
  /** Solgte til kunder før du får bildet for en innkjøpt vare. */
  soldGoal: 30,
  /** Varer du setter sammen selv uten maskin (kakeboksen, glaserte smultringer): færre salg holder. */
  soldGoalCrafted: 10,
  /** Sjeldne varer: så få finnes, at noen få salg holder. */
  soldGoalRare: 2,
  /** Laget-bildet: sjanse for én ekstra av varen hver omgang (legges til langtidsmodulen). */
  extraChance: 0.05,
  /** Solgt-bildet: litt flere kunder som vil ha varen (faktor på etterspørselen). */
  demandBoost: 1.03,
  /** Alle bildene i en kategori: flere kunder på alle varene i kategorien. */
  categoryBoost: 1.05,
  /** Hele boka: flere kunder på alle varer (i tillegg til kategoriene), og premien «Glanssamler». */
  bookBoost: 1.05,
};

export type StickerKind = 'made' | 'sold';

export interface StickerDef {
  id: string; // samme som varens id
  kind: StickerKind;
  goal: number;
  category: Category;
  /** Kommer fra en hemmelig oppskrift (historiene): navnet vises ikke i boka før du har begynt. */
  secret: boolean;
}

/** Varene som kommer ut av en oppskrift i kjelen eller et program i en maskin. */
const MADE_IDS: ReadonlySet<string> = new Set([
  ...RECIPES.flatMap((r) => Object.keys(r.outputs)),
  ...MAKERS.flatMap((m) => m.programs.flatMap((p) => Object.keys(p.outputs))),
]);

const SECRET_IDS: ReadonlySet<string> = new Set(RECIPES.filter((r) => r.secret).flatMap((r) => Object.keys(r.outputs)));

/** Ikke noe å samle på. */
const NOT_STICKERS: ReadonlySet<string> = new Set(['pepperkakehus_knust']);

const ORDER = new Map(CATEGORIES.map((c, i) => [c.id, i]));

/** Alle glansbildene, i bokas rekkefølge (kategori for kategori, som i nettbutikken). */
export const STICKERS: StickerDef[] = PRODUCTS.filter((p) => !isPrizeItem(p.id) && p.category !== 'verktoy' && !NOT_STICKERS.has(p.id))
  .map((p): StickerDef => {
    const made = MADE_IDS.has(p.id);
    return { id: p.id, kind: made ? 'made' : 'sold', goal: made ? GLANSBOK.madeGoal : p.rare ? GLANSBOK.soldGoalRare : p.craftedOnly ? GLANSBOK.soldGoalCrafted : GLANSBOK.soldGoal, category: p.category, secret: SECRET_IDS.has(p.id) };
  })
  .sort((a, b) => (ORDER.get(a.category) ?? 99) - (ORDER.get(b.category) ?? 99));

export const STICKER_BY_ID: Record<string, StickerDef> = Object.fromEntries(STICKERS.map((s) => [s.id, s]));

/** Det klienten får: bildene du har (id → spilltid), og hvor langt du har kommet på resten. */
export interface GlansbokView {
  got: Record<string, number>;
  progress: Record<string, number>; // omganger (laget) eller solgte (solgt)
}

/** Kategoriene som har glansbilder, med bildene i hver. */
export const STICKERS_BY_CATEGORY: ReadonlyMap<Category, readonly string[]> = STICKERS.reduce((m, s) => m.set(s.category, [...(m.get(s.category) ?? []), s.id]), new Map<Category, string[]>());

/** Kategoriene du har alle bildene i. */
export function fullCategories(got: ReadonlySet<string>): Set<Category> {
  return new Set([...STICKERS_BY_CATEGORY].filter(([, ids]) => ids.every((id) => got.has(id))).map(([c]) => c));
}

/** Har du alle bildene? */
export const bookFull = (got: ReadonlySet<string>) => STICKERS.every((s) => got.has(s.id));

/** Hvor mye flere kunder Glansboka gir for en vare (bildet, kategorien og hele boka ganget sammen). */
export function stickerDemand(got: ReadonlySet<string>, cats: ReadonlySet<Category>, full: boolean, productId: string, category: Category): number {
  const own = STICKER_BY_ID[productId]?.kind === 'sold' && got.has(productId) ? GLANSBOK.demandBoost : 1;
  return own * (cats.has(category) ? GLANSBOK.categoryBoost : 1) * (full ? GLANSBOK.bookBoost : 1);
}

export const pct = (factor: number) => Math.round((factor - 1) * 100);

/** Kort tekst om bonusen et bilde gir. */
export function stickerBonus(s: StickerDef, name: string): string {
  return s.kind === 'made'
    ? `${Math.round(GLANSBOK.extraChance * 100)} % sjanse for én ekstra ${name.toLowerCase()} hver omgang`
    : `${Math.round((GLANSBOK.demandBoost - 1) * 100)} % flere kunder som vil ha ${name.toLowerCase()}`;
}

/** Hva som skal til: «Lag 10 omganger» / «Selg 30». */
export function stickerGoal(s: StickerDef): string {
  return s.kind === 'made' ? `Lag ${s.goal} omganger` : `Selg ${s.goal}`;
}
