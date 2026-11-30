// Funnet.no (konseptet 12.9): markedet mellom spillerne, med ordrebok og Funnet selv som NPC.
// Trinn 1 (bygd 30.11.2026): teip og teipede kartonger, Funnet kjøper og selger, og kjøpsordre.
// Trinn 2 (bygd 30.11.2026): salgsordre mellom spillerne, prisgraf, lenke per ordre og Funnet Pluss.
// Trinn 3 (bygd 30.11.2026): svartebørsen (nøkler og luguberte varer, tilgang hos Fyren, Fyren som NPC) og
// Funnet-indeksen i avisa. `black` = svartebørsen i alle funksjonene under.
//
// Alt som sendes, går i en teipet kartong. Teipen kjøpes hos Klas Olsen. En teipet kartong kan ikke åpnes
// (eller fylles) før teipen rives opp, men den kan flyttes rundt.
import { ITEM_TYPES, LICENSE_DOC, PRODUCT_BY_ID, isFusebox } from './products.ts';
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
