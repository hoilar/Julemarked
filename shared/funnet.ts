// Funnet.no (konseptet 12.9): markedet mellom spillerne, med ordrebok og Funnet selv som NPC.
// Trinn 1 (bygd 30.11.2026): teip og teipede kartonger, Funnet kjøper og selger, og kjøpsordre.
// Trinn 2 (bygd 30.11.2026): salgsordre mellom spillerne, prisgraf, lenke per ordre og Funnet Pluss.
// Trinn 3 (bygd 30.11.2026): svartebørsen (nøkler og luguberte varer, tilgang hos Fyren, Fyren som NPC) og
// Funnet-indeksen i avisa. `black` = svartebørsen i alle funksjonene under.
//
// Alt som sendes, går i en teipet kartong. Teipen kjøpes hos Klas Olsen. En teipet kartong kan ikke åpnes
// (eller fylles) før teipen rives opp, men den kan flyttes rundt.
import { COUPON, DEVICES, DEVICE_BY_ID, ITEM_TYPES, LICENSE_DOC, PRODUCT_BY_ID, RECIPE_NOTE, isFusebox } from './products.ts';
import { BOOK_BY_ID } from './cookbook.ts';
import { RECIPES } from './recipes.ts';
import { isTrashed, isUndelivered } from './items.ts';
import { STORE_BY_ID } from './shop.ts';
import type { Item } from './types.ts';
import { BLANK_KEY, COPY_KEY, IMPRINT } from './snoop.ts';

export const TAPE = 'teiprull';
export const TAPE_USES = 5;
export const SMALL_BOX = 'kartong_liten';
/** Kartongene som kan teipes igjen og sendes. */
export const TAPEABLE = new Set(['kartong', SMALL_BOX]);
/** Bildene av teipede kartonger. */
export const TAPED_IMAGE: Record<string, string> = { kartong: '/art/kartong-teipet.png', [SMALL_BOX]: '/art/kartong-liten-teipet.png' };

export const FUNNET = {
  name: 'Funnet.no',
  /** Funnet kjøper alt (det som kan selges her) for så stor andel av veiledende pris … */
  buyShare: 0.25,
  /** … og selger vanlige varer for så mange ganger veiledende pris. */
  sellFactor: 2.5,
  /** Gebyr for å legge ut en ordre, og salgsgebyret som trekkes fra selgeren. */
  orderFee: 15,
  saleFee: 0.05,
  /** Høyst så mange åpne ordre (kjøp og salg til sammen, på Funnet og svartebørsen) per spiller … */
  maxOrders: 5,
  /** … og med Funnet Pluss, som koster så mye per dag (regning i postkassa). */
  plusOrders: 10,
  plusDaily: 25,
  /** Tilgang til svartebørsen hos Fyren: kontant, gjelder resten av sesongen. */
  blackAccess: 2000,
  /** Så mange dager en ordre ligger ute før den går ut (pengene kommer tilbake). */
  orderDays: 5,
  /** Høyst så mange stk per kjøp fra Funnet og per kjøpsordre. */
  maxQty: 999,
} as const;

/** Kan aldri selges på Funnet. */
const NEVER = new Set(['telefon', LICENSE_DOC]);
/**
 * Brukte maskiner som bare kan legges ut rett fra lageret (Funnet pakker dem), uten kartong og uten kjøpsordre.
 * Veiledende pris er butikkprisen hos Klas Olsen. Funnet selv kjøper og selger dem ikke.
 */
export const DIRECT_ONLY = new Set(DEVICES.flatMap((d) => (d.item ? [d.item] : [])));
/** Hører hjemme på svartebørsen (trinn 3): nøkler og luguberte varer. */
export const blackMarketOnly = (typeId: string) =>
  typeId === IMPRINT || typeId === COPY_KEY || typeId === BLANK_KEY || PRODUCT_BY_ID[typeId]?.category === 'lugubert';

/** Kan varen handles på Funnet (eller på svartebørsen)? */
export function funnetTradable(typeId: string, black = false): boolean {
  const t = ITEM_TYPES[typeId] as { kind?: string; shopBag?: boolean; car?: boolean } | undefined;
  if (!t || NEVER.has(typeId) || isFusebox(typeId) || blackMarketOnly(typeId) !== black) return false;
  if (t.kind === 'paper' || t.shopBag || t.car || typeId.startsWith('pynt_') || typeId.startsWith('gavekort_')) return false;
  return funnetValue(typeId) > 0;
}

/** Veiledende pris: salgsvarer etter vanlig utsalgspris, alt annet etter butikkprisen. */
export function funnetValue(typeId: string): number {
  const t = ITEM_TYPES[typeId] as { basePrice?: number; price?: number } | undefined;
  if (DIRECT_ONLY.has(typeId)) return DEVICE_BY_ID[typeId]?.price ?? 0;
  return t?.basePrice ?? t?.price ?? 0;
}

/** Det Funnet betaler per stk (minst 1 kr). */
export const funnetBuyPrice = (typeId: string) => Math.max(1, Math.round(funnetValue(typeId) * FUNNET.buyShare));

/**
 * Selger Funnet varen? Vanlige varer og råvarer, ikke sjeldne, hjemmelagde eller luguberte.
 * Svartebørsen (Fyren): luguberte varer som ikke er hjemmelaget, og blanke nøkler. Avtrykk og kopinøkler lager man selv.
 */
export function funnetSells(typeId: string, black = false): boolean {
  if (!funnetTradable(typeId, black)) return false;
  const t = ITEM_TYPES[typeId] as { kind?: string; craftedOnly?: boolean; rare?: number; dealerOnly?: boolean; price?: number };
  if (black) return typeId === BLANK_KEY || (t.kind === 'product' && !t.craftedOnly);
  if (t.kind === 'product') return !t.craftedOnly && t.rare === undefined;
  if (t.kind === 'ingredient') return (t.price ?? 0) > 0 && t.rare === undefined && !t.dealerOnly;
  return false;
}

/** Det Funnet tar per stk. */
export const funnetSellPrice = (typeId: string) => Math.round(funnetValue(typeId) * FUNNET.sellFactor);

/** En kjøpsordre slik nettleseren ser den. Kjøperen er anonym; `mine` er bare sann for dine egne. */
export interface BuyOrderView {
  id: number;
  typeId: string;
  qty: number; // bestilt
  filled: number; // levert så langt
  price: number; // kr per stk
  expiresAt: number; // spilltid
  mine: boolean;
  status: 'open' | 'done' | 'expired' | 'cancelled';
  black: boolean;
}

/** En salgsordre: en teipet kartong med én vare til fast pris for hele kartongen. Selgerens bod vises. */
export interface SaleView {
  id: number;
  typeId: string;
  qty: number;
  price: number; // hele kartongen
  stall: string;
  expiresAt: number;
  mine: boolean;
  itemId: number | null; // bare dine egne: kartongen
  status: 'open' | 'sold' | 'expired' | 'cancelled';
  black: boolean;
}

/** Handler mellom spillerne per vare og dag (prisgrafen): antall og snittpris per stk. */
export interface TradeDay {
  typeId: string;
  day: number; // ÅÅÅÅMMDD
  qty: number;
  avg: number;
}

export interface FunnetView {
  orders: BuyOrderView[];
  sales: SaleView[];
  history: TradeDay[]; // siste 7 dager
  plus: boolean; // Funnet Pluss
  black: boolean; // tilgang til svartebørsen
  maxOrders: number;
  openOrders: number; // dine åpne ordre (kjøp + salg)
}

/** Lenken til en ordre: k = kjøpsordre, s = salgsordre. */
export const orderLink = (kind: 'k' | 's', id: number) => `#funnet/${kind}${id}`;

// ---------- Varenøkler: én linje i ordreboka per vare, oppskrift og kupong ----------
// Vanlige varer har typeId som nøkkel. Oppskriftslapper, rabattkuponger, kopinøkler og såpeavtrykk har innhold, så hver
// av dem er sin egen linje: «oppskrift:<id>», «kupong:<butikk>:<vare>:<pst>:<fra>:<til>» og «kopinokkel:<bod-id>:<bodnavn>».
// Første del er alltid typeId. Nøkler og avtrykk handles bare på svartebørsen.

/** Varenøkkelen til en gjenstand. */
export function keyOf(i: {
  typeId: string;
  recipe?: string;
  coupon?: { store: string; productId: string; pct: number; from: number; to: number };
  key?: { stallId: number; stallName: string };
}): string {
  if (i.typeId === RECIPE_NOTE && i.recipe) return `${RECIPE_NOTE}:${i.recipe}`;
  if ((i.typeId === COPY_KEY || i.typeId === IMPRINT) && i.key) return `${i.typeId}:${i.key.stallId}:${i.key.stallName}`;
  if (i.typeId === COUPON && i.coupon) return `${COUPON}:${i.coupon.store}:${i.coupon.productId}:${i.coupon.pct}:${i.coupon.from}:${i.coupon.to}`;
  return i.typeId;
}

/** Oppskriften bak en nøkkel (maskinoppskrifter har selv kolon i id-en, f.eks. «bakemaskin:kransekake»). */
const keyRecipe = (key: string) => (key.startsWith(`${RECIPE_NOTE}:`) ? key.slice(RECIPE_NOTE.length + 1) : null);

/** Gjenstandstypen bak en nøkkel. */
export const keyType = (key: string) => key.split(':')[0];
/** Vanlig vare (ikke oppskrift eller kupong)? Bare disse handler Funnet og Fyren selv med. */
export const isPlainKey = (key: string) => !key.includes(':');

/** Kupongen bak en nøkkel. */
export function keyCoupon(key: string): { store: string; productId: string; pct: number; from: number; to: number } | null {
  const [t, store, productId, pct, from, to] = key.split(':');
  if (t !== COUPON || !store || !ITEM_TYPES[productId]) return null;
  return { store, productId, pct: Number(pct), from: Number(from), to: Number(to) };
}

/** Boden en kopinøkkel eller et avtrykk passer til (navnet kan selv inneholde kolon). */
function keyStall(key: string): { typeId: string; stallId: number; stallName: string } | null {
  const [t, id, ...name] = key.split(':');
  if ((t !== COPY_KEY && t !== IMPRINT) || !Number(id)) return null;
  return { typeId: t, stallId: Number(id), stallName: name.join(':') };
}

/** Navnet på linjen i ordreboka. */
export function keyName(key: string): string {
  if (isPlainKey(key)) return ITEM_TYPES[key]?.name ?? key;
  const ks = keyStall(key);
  if (ks) return `${ITEM_TYPES[ks.typeId].name} til «${ks.stallName}»`;
  const r = keyRecipe(key);
  if (r) return `Oppskrift: ${BOOK_BY_ID[r]?.name ?? r}`;
  const c = keyCoupon(key);
  if (!c) return key;
  const store = STORE_BY_ID[c.store]?.name ?? c.store;
  return `Kupong: ${c.pct} % ${ITEM_TYPES[c.productId].name.toLowerCase()} hos ${store}, til ${c.to % 100}.${Math.floor(c.to / 100) % 100}.`;
}

/** Kan linjen handles på Funnet (eller svartebørsen)? Oppskrifter og kuponger bare på Funnet. */
export function keyTradable(key: string, black = false): boolean {
  if (isPlainKey(key)) return funnetTradable(key, black);
  if (keyStall(key)) return black; // nøkler og avtrykk: bare svartebørsen
  if (black) return false;
  const r = keyRecipe(key);
  if (r) return !!BOOK_BY_ID[r];
  return !!keyCoupon(key);
}

/** Forslag til pris per stk når du legger ut (veiledende pris for varer, et rundt tall for lapper). */
export function keySuggest(key: string): number {
  if (isPlainKey(key)) return Math.max(1, Math.round(funnetValue(key) * 0.5));
  if (keyStall(key)) return 500;
  const c = keyCoupon(key);
  if (c) return Math.max(5, Math.round((funnetValue(c.productId) * c.pct) / 10)); // rundt ti bruk
  return RECIPES.find((x) => x.id === keyRecipe(key))?.secret ? 300 : 50;
}

/** Steder der en vare kan tas fra og legges ut (ikke i søpla, på vei, i maskiner eller teipede kartonger). */
const LOOSE_PLACES = new Set(['storage', 'counter', 'box', 'carry']);

/** Varene i boden med denne nøkkelen som kan selges rett fra lageret. */
export function looseFor(items: Item[], key: string): Item[] {
  return items.filter((i) => {
    if (keyOf(i) !== key || !LOOSE_PLACES.has(i.place) || isTrashed(items, i) || isUndelivered(items, i)) return false;
    if (i.place === 'box') {
      const parent = items.find((b) => b.id === i.boxId);
      if (!parent || parent.taped || !LOOSE_PLACES.has(parent.place)) return false;
    }
    // En eske med noe i selges ikke som vare, og en maskin selges tom (ingen varer, moduler, kassett eller batteri i).
    return !items.some((c) => c.boxId === i.id && (c.place === 'box' || DIRECT_ONLY.has(i.typeId)));
  });
}
