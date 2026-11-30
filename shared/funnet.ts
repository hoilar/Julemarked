// Funnet.no (konseptet 12.9): markedet mellom spillerne, med ordrebok og Funnet selv som NPC.
// Trinn 1 (bygd 30.11.2026): teip og teipede kartonger, Funnet kjøper og selger, og kjøpsordre.
// Trinn 2 (salgsordre mellom spillerne, prisgraf) og trinn 3 (svartebørsen, indeksen i avisa) kommer senere.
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
  /** Høyst så mange åpne kjøpsordre per spiller (Funnet Pluss kommer i trinn 2). */
  maxOrders: 5,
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

/** Kan varen handles på Funnet? */
export function funnetTradable(typeId: string): boolean {
  const t = ITEM_TYPES[typeId] as { kind?: string; shopBag?: boolean; car?: boolean } | undefined;
  if (!t || NEVER.has(typeId) || isFusebox(typeId) || blackMarketOnly(typeId)) return false;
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

/** Selger Funnet varen? Vanlige varer og råvarer, ikke sjeldne, hjemmelagde eller luguberte. */
export function funnetSells(typeId: string): boolean {
  if (!funnetTradable(typeId)) return false;
  const t = ITEM_TYPES[typeId] as { kind?: string; craftedOnly?: boolean; rare?: number; dealerOnly?: boolean; price?: number };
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
}
