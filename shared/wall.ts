// Bakveggen i boden (konseptet 12.10). Den kjøpes til boden og blir stående når boden selges.
// Nederst er det tre hylleseksjoner med opptil tre hyller hver (4 ruter høye) til esker, kasser, poser og maskiner.
// Veggen er like bred som fronten (bordet): 31 ruter i hovedgata, 27 i sidegata og 23 i bakgata, så seksjonene
// er 10, 9 og 7 ruter brede. Premiene på toppen kommer senere (del 2).
//
// Rutenettet («wall») har samme koordinater som bordet i bredden (0–30) og 12 rader i høyden (0 øverst).
// Hver hylle er et eget felt; en ting må stå helt på én hylle.
import type { Rect } from './grid.ts';
import { COUNTER_GRID } from './products.ts';
import type { Street } from './items.ts';

export const WALL_SECTIONS = 3;
export const WALL_SHELVES = 3; // hyller i høyden per seksjon
export const SHELF_ROWS = 4;
export const WALL_GRID = { cols: COUNTER_GRID.cols, rows: WALL_SHELVES * SHELF_ROWS };

/** Bakveggen i en bod. shelves[s] = hvor mange hyller seksjon s har, nedenfra. */
export interface WallState {
  built: boolean;
  shelves: number[];
  /** Tapeten på veggen (shared/wallpaper.ts), eller ingen. */
  tapet?: string;
}
export const NO_WALL: WallState = { built: false, shelves: [0, 0, 0] };

/** Prisen på selve veggen (bestemt 04.12.2026). */
export const WALL_COST: Record<Street, number> = { bakgate: 3000, sidegate: 5000, hovedgate: 10000 };
/** Prisen på første hylle. Hver hylle etter det koster 1,5 ganger så mye som den forrige. */
export const WALL_BASE: Record<Street, number> = { bakgate: 3000, sidegate: 6000, hovedgate: 12000 };
export const SHELF_GROWTH = 1.5;

/** Ting som kan stå på hyllene: esker, kasser, poser, safer, maskinene og modulutvidelsene (ikke løse varer, bil eller apparater). */
export const WALL_KINDS: ReadonlySet<string> = new Set(['container', 'kettle', 'maker', 'folder', 'extension']);

const round50 = (n: number) => Math.round(n / 50) * 50;

export function wallPrice(street: Street): number {
  return WALL_COST[street];
}
/** Hva neste hylle koster, når boden har `bought` hyller fra før. */
export function shelfPrice(street: Street, bought: number): number {
  return round50(WALL_BASE[street] * SHELF_GROWTH ** bought);
}
export const shelvesBought = (w: WallState) => w.shelves.reduce((n, k) => n + k, 0);

/** Seksjonene i en bod med denne bordbredden (`area` = bordet i gata). */
export function sections(area: Rect): { x: number; w: number }[] {
  const w = Math.floor(area.w / WALL_SECTIONS);
  const gap = Math.floor((area.w - WALL_SECTIONS * w) / (WALL_SECTIONS - 1));
  const left = area.x + Math.floor((area.w - WALL_SECTIONS * w - gap * (WALL_SECTIONS - 1)) / 2);
  return Array.from({ length: WALL_SECTIONS }, (_, s) => ({ x: left + s * (w + gap), w }));
}

/** Hylle k (0 = nederst) i seksjon s. */
export function shelfRect(area: Rect, s: number, k: number): Rect {
  const sec = sections(area)[s];
  return { x: sec.x, y: WALL_GRID.rows - (k + 1) * SHELF_ROWS, w: sec.w, h: SHELF_ROWS };
}

/** Alle hyllene boden har kjøpt. */
export function shelfRects(area: Rect, wall: WallState): Rect[] {
  if (!wall.built) return [];
  return wall.shelves.flatMap((n, s) => Array.from({ length: Math.min(n, WALL_SHELVES) }, (_, k) => shelfRect(area, s, k)));
}

/** Står `r` helt på én kjøpt hylle? */
export function onShelf(area: Rect, wall: WallState, r: Rect): boolean {
  return shelfRects(area, wall).some((h) => r.x >= h.x && r.y >= h.y && r.x + r.w <= h.x + h.w && r.y + r.h <= h.y + h.h);
}

export function parseWall(raw: string | null | undefined): WallState {
  try {
    const w = JSON.parse(raw || 'null') as Partial<WallState> | null;
    if (!w) return NO_WALL;
    const shelves = Array.from({ length: WALL_SECTIONS }, (_, s) => Math.max(0, Math.min(WALL_SHELVES, Math.floor(Number(w.shelves?.[s] ?? 0)))));
    return { built: !!w.built, shelves, ...(w.built && typeof w.tapet === 'string' && w.tapet ? { tapet: w.tapet } : {}) };
  } catch {
    return NO_WALL;
  }
}
