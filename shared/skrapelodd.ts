// Skrapelodd (konseptet 10.12.2026): kjøpes ett og ett i Lotteri-appen og skrapes med musa i et eget vindu.
// Tre like i rutenettet vinner det. Premien trekkes på serveren når loddet kjøpes (drawPrize), og så tegnes loddet
// slik at det passer med premien (layoutFor). Skrapingen er bare avsløringen.
// - Rundt 85 % av det som brukes på skrapelodd, kommer tilbake som premier. Fast 15 % av loddprisen går til potten
//   i julelotteriet. Premiene tas ikke av potten.
// - Bonusfeltet: 🎁 gir premien uansett rutenettet, ×2 dobler tre like, ★/★★ gjør modulen Utvidet/Fullutstyrt, og
//   📦/🚚 gjør råvarekartongen større. Det er bare måter å vise den trukne premien på; sjansene står i tabellene.
import { LOTTO_PRICE } from './lottery.ts';
import { DEVICES, INGREDIENTS, MAKERS, MODULES } from './products.ts';

export const SCRATCH_DAILY = 50; // lodd per spiller per dag
export const SCRATCH_POT_SHARE = 0.15; // av loddprisen, til potten i julelotteriet

export type ScratchKind = 'julegull' | 'maskin' | 'modul' | 'grossist' | 'nisse';

/** Symbolene i rutenettet: «kr:50», «item:bakemaskin», «mod:modul_turbo», «ing:mel», «lotto» og «alle» (alle maskinene). */
export type Sym = string;
/** Bonusfeltet: «none», «x2», «gift:<sym>», «star», «star2», «box», «pall». */
export type Bonus = string;

interface Tier {
  /** Symbolet som står tre ganger i rutenettet (eller i 🎁-feltet). */
  sym: Sym;
  /** Sjansen: 1 av så mange lodd. */
  odds: number;
  /** Bonusfeltet som hører til premien (★ for Utvidet osv.). */
  bonus?: Bonus;
  /** Premien: kroner, gjenstander (trekkes når loddet kjøpes) eller et gratislodd i julelotteriet. */
  prize: { kr: number } | { machine: string } | { allMachines: true } | { moduleGrade: 1 | 2 | 3 } | { ingredientQty: number } | { lotto: true };
}

export interface ScratchDef {
  kind: ScratchKind;
  name: string;
  emoji: string;
  price: number;
  /** Felt i rutenettet: 9 (3×3) eller 6 (3×2). */
  fields: 9 | 6;
  /** Kort tekst i appen. */
  blurb: string;
  /** Den største premien, til appen. */
  top: string;
  /** Farger til loddet før grafikken kommer. */
  color: string;
  ink: string;
  tiers: Tier[];
  /** Symboler som bare står på loddet for å fylle (aldri tre like). Tomt: bruk premiesymbolene. */
  fillers?: () => Sym[];
}

const machinePrice = (id: string) => DEVICES.find((d) => d.item === id)?.price ?? 0;
export const MODULE_BASES = MODULES.filter((m) => m.grade === 1).map((m) => m.id);
const gradeId = (base: string, grade: 1 | 2 | 3) => (grade === 1 ? base : `${base}${grade === 2 ? '_utvidet' : '_full'}`);
/** Råvarene Grossisten kan gi: det som selges vanlig (ikke Fyrens, ikke avfall). */
export const GROSSIST_INGREDIENTS = INGREDIENTS.filter((i) => i.price > 0 && !(i as { dealerOnly?: boolean }).dealerOnly).map((i) => i.id);

const kr = (n: number): Tier['prize'] => ({ kr: n });

export const SCRATCH: ScratchDef[] = [
  {
    kind: 'nisse',
    name: 'Nisseloddet',
    emoji: '🎅',
    price: 10,
    fields: 6,
    blurb: 'Lite og billig, og vinner ofte litt.',
    top: '500 kr',
    color: '#c8312b',
    ink: '#fff6e8',
    tiers: [
      { sym: 'kr:10', odds: 3, prize: kr(10) },
      { sym: 'kr:20', odds: 8, prize: kr(20) },
      { sym: 'lotto', odds: 25, prize: { lotto: true } },
      { sym: 'kr:50', odds: 50, prize: kr(50) },
      { sym: 'kr:500', odds: 2000, prize: kr(500) },
    ],
  },
  {
    kind: 'grossist',
    name: 'Grossisten',
    emoji: '📦',
    price: 20,
    fields: 9,
    blurb: 'Tre like råvarer gir en kartong av dem. 📦 i bonusfeltet gir to, 🚚 gir fire.',
    top: 'Fire kartonger råvarer',
    color: '#7a5634',
    ink: '#fff1dc',
    tiers: [
      { sym: 'kr:20', odds: 4, prize: kr(20) },
      { sym: 'kr:40', odds: 10, prize: kr(40) },
      { sym: 'ing', odds: 50, prize: { ingredientQty: 12 } },
      { sym: 'ing', odds: 150, bonus: 'box', prize: { ingredientQty: 24 } },
      { sym: 'ing', odds: 900, bonus: 'pall', prize: { ingredientQty: 48 } },
    ],
    fillers: () => GROSSIST_INGREDIENTS.map((id) => `ing:${id}`),
  },
  {
    kind: 'julegull',
    name: 'Julegull',
    emoji: '💰',
    price: 25,
    fields: 9,
    blurb: 'Tre like beløp vinner beløpet.',
    top: '25 000 kr',
    color: '#1f5a3a',
    ink: '#ffe9a8',
    tiers: [
      { sym: 'kr:25', odds: 4, prize: kr(25) },
      { sym: 'kr:50', odds: 9, prize: kr(50) },
      { sym: 'kr:100', odds: 30, prize: kr(100) },
      { sym: 'kr:250', odds: 100, prize: kr(250) },
      { sym: 'kr:500', odds: 250, prize: kr(500) },
      { sym: 'kr:1000', odds: 1000, prize: kr(1000) },
      { sym: 'kr:5000', odds: 10000, prize: kr(5000) },
      { sym: 'kr:25000', odds: 100000, prize: kr(25000) },
    ],
  },
  {
    kind: 'modul',
    name: 'Modulloddet',
    emoji: '⚙️',
    price: 40,
    fields: 9,
    blurb: 'Tre like moduler gir modulen. ★ i bonusfeltet gir Utvidet, ★★ gir Fullutstyrt.',
    top: 'Fullutstyrt modul',
    color: '#2d4f7c',
    ink: '#e6f1ff',
    tiers: [
      { sym: 'kr:40', odds: 4, prize: kr(40) },
      { sym: 'kr:80', odds: 12, prize: kr(80) },
      { sym: 'mod', odds: 25, prize: { moduleGrade: 1 } },
      { sym: 'mod', odds: 80, bonus: 'star', prize: { moduleGrade: 2 } },
      { sym: 'mod', odds: 400, bonus: 'star2', prize: { moduleGrade: 3 } },
    ],
    fillers: () => MODULE_BASES.map((id) => `mod:${id}`),
  },
  {
    kind: 'maskin',
    name: 'Maskinloddet',
    emoji: '🏭',
    price: 75,
    fields: 9,
    blurb: 'Tre like maskiner gir maskinen, levert i eske. Tre juletrær gir alle fire.',
    top: 'Alle fire maskinene',
    color: '#5b2a6e',
    ink: '#ffe3f6',
    tiers: [
      { sym: 'kr:75', odds: 4, prize: kr(75) },
      { sym: 'kr:150', odds: 12, prize: kr(150) },
      { sym: 'item:dekormaskin', odds: 60, prize: { machine: 'dekormaskin' } },
      { sym: 'item:bakemaskin', odds: 80, prize: { machine: 'bakemaskin' } },
      { sym: 'item:frityrgryte', odds: 100, prize: { machine: 'frityrgryte' } },
      { sym: 'item:strikkemaskin', odds: 150, prize: { machine: 'strikkemaskin' } },
      { sym: 'alle', odds: 5000, prize: { allMachines: true } },
    ],
  },
];
export const SCRATCH_BY_KIND = Object.fromEntries(SCRATCH.map((d) => [d.kind, d])) as Record<ScratchKind, ScratchDef>;
export const isScratchKind = (k: unknown): k is ScratchKind => typeof k === 'string' && k in SCRATCH_BY_KIND;

/** Den trukne premien, slik den lagres på loddet. */
export interface ScratchPrize {
  label: string; // «100 kr», «Bakemaskin», «Turbomodul (Utvidet)», «24 × Hvetemel», «Gratislodd i julelotteriet»
  kr: number;
  items: string[]; // typeId per stk
  lotto: boolean;
}

/** Hva en premie er verdt i kroner (for å regne tilbakebetalingen). Gjenstander regnes til butikkpris. */
export function tierValue(t: Tier): number {
  const p = t.prize;
  if ('kr' in p) return p.kr;
  if ('machine' in p) return machinePrice(p.machine);
  if ('allMachines' in p) return MAKERS.reduce((n, m) => n + machinePrice(m.id), 0);
  if ('moduleGrade' in p) {
    const ids = MODULE_BASES.map((b) => gradeId(b, p.moduleGrade));
    return ids.reduce((n, id) => n + (MODULES.find((m) => m.id === id)?.price ?? 0), 0) / ids.length;
  }
  if ('ingredientQty' in p) {
    const avg = GROSSIST_INGREDIENTS.reduce((n, id) => n + (INGREDIENTS.find((i) => i.id === id)?.price ?? 0), 0) / GROSSIST_INGREDIENTS.length;
    return avg * p.ingredientQty;
  }
  return LOTTO_PRICE;
}

/** Tilbakebetalingen (andel av prisen) og sjansen for å vinne noe, for hvert lodd. */
export function scratchStats(d: ScratchDef): { rtp: number; win: number } {
  const ev = d.tiers.reduce((n, t) => n + tierValue(t) / t.odds, 0);
  return { rtp: ev / d.price, win: d.tiers.reduce((n, t) => n + 1 / t.odds, 0) };
}

type Rng = () => number; // 0 ≤ u < 1
const pickOf = <T>(arr: readonly T[], rnd: Rng) => arr[Math.floor(rnd() * arr.length) % arr.length];
const krLabel = (n: number) => `${n.toLocaleString('nb-NO')} kr`;

/**
 * Trekk premien til et nytt lodd. Gir tieren (eller null for ingen premie) og premien med gjenstandene bestemt.
 * Itemnavn hentes med `nameOf`, så filen slipper å kjenne ITEM_TYPES.
 */
export function drawPrize(d: ScratchDef, rnd: Rng, nameOf: (typeId: string) => string): { tier: number; prize: ScratchPrize; sym: Sym } | null {
  let u = rnd();
  for (let i = 0; i < d.tiers.length; i++) {
    const t = d.tiers[i];
    u -= 1 / t.odds;
    if (u >= 0) continue;
    const p = t.prize;
    if ('kr' in p) return { tier: i, sym: t.sym, prize: { label: krLabel(p.kr), kr: p.kr, items: [], lotto: false } };
    if ('lotto' in p) return { tier: i, sym: t.sym, prize: { label: 'Gratislodd i julelotteriet', kr: 0, items: [], lotto: true } };
    if ('machine' in p) return { tier: i, sym: t.sym, prize: { label: nameOf(p.machine), kr: 0, items: [p.machine], lotto: false } };
    if ('allMachines' in p) return { tier: i, sym: t.sym, prize: { label: 'Alle fire maskinene', kr: 0, items: MAKERS.map((m) => m.id), lotto: false } };
    if ('moduleGrade' in p) {
      const base = pickOf(MODULE_BASES, rnd);
      const id = gradeId(base, p.moduleGrade);
      return { tier: i, sym: `mod:${base}`, prize: { label: nameOf(id), kr: 0, items: [id], lotto: false } };
    }
    const ing = pickOf(GROSSIST_INGREDIENTS, rnd);
    return { tier: i, sym: `ing:${ing}`, prize: { label: `${p.ingredientQty} × ${nameOf(ing)}`, kr: 0, items: Array(p.ingredientQty).fill(ing), lotto: false } };
  }
  return null;
}

/** Symbolene loddet kan ha i rutenettet (premiesymbolene og fyllet). */
function symbolsOf(d: ScratchDef): Sym[] {
  const own = d.tiers.map((t) => t.sym).filter((s) => s !== 'mod' && s !== 'ing');
  return [...new Set([...own, ...(d.fillers?.() ?? [])])];
}

function shuffle<T>(arr: T[], rnd: Rng): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Fyll `n` felt med symboler som høyst står to ganger hver (og aldri er `not`). Nesten-gevinster kommer av seg selv. */
function fill(pool: Sym[], n: number, rnd: Rng, not: Sym | null): Sym[] {
  const out: Sym[] = [];
  const count = new Map<Sym, number>();
  const usable = pool.filter((s) => s !== not);
  while (out.length < n) {
    const s = pickOf(usable, rnd);
    if ((count.get(s) ?? 0) >= 2) continue;
    count.set(s, (count.get(s) ?? 0) + 1);
    out.push(s);
  }
  return out;
}

/** Bonusfelt som ikke betyr noe (på tapende lodd, eller når gevinsten står i rutenettet). */
function idleBonus(d: ScratchDef, rnd: Rng): Bonus {
  // Litt erting: en stjerne eller kartong uten tre like gir ingenting.
  if (d.kind === 'modul' && rnd() < 0.25) return rnd() < 0.8 ? 'star' : 'star2';
  if (d.kind === 'grossist' && rnd() < 0.25) return rnd() < 0.8 ? 'box' : 'pall';
  return 'none';
}

/**
 * Tegn loddet slik at det passer med premien: tre like i rutenettet (eller 🎁 / ×2 i bonusfeltet for kronepremier),
 * og høyst to like av alt annet. Uten premie: høyst to like av hvert symbol.
 */
export function layoutFor(d: ScratchDef, won: { tier: number; sym: Sym } | null, rnd: Rng): { fields: Sym[]; bonus: Bonus } {
  const pool = symbolsOf(d);
  if (!won) return { fields: fill(pool, d.fields, rnd, null), bonus: idleBonus(d, rnd) };
  const t = d.tiers[won.tier];
  const p = t.prize;
  if ('kr' in p && d.kind !== 'nisse') {
    const half = `kr:${p.kr / 2}`;
    const r = rnd();
    // ×2: tre like av halve beløpet (når det finnes et slikt symbol på loddet).
    if (r < 0.15 && pool.includes(half)) return { fields: shuffle([half, half, half, ...fill(pool, d.fields - 3, rnd, half)], rnd), bonus: 'x2' };
    // 🎁: gevinsten står i bonusfeltet, rutenettet har ingen tre like.
    if (r < 0.3) return { fields: fill(pool, d.fields, rnd, null), bonus: `gift:${won.sym}` };
  }
  return { fields: shuffle([won.sym, won.sym, won.sym, ...fill(pool, d.fields - 3, rnd, won.sym)], rnd), bonus: t.bonus ?? 'none' };
}

/** Feltene som vant (tre like), for å fremheve dem når loddet er skrapet. */
export function winningFields(fields: Sym[], bonus: Bonus): number[] {
  if (bonus.startsWith('gift:')) return [];
  const count = new Map<Sym, number>();
  for (const f of fields) count.set(f, (count.get(f) ?? 0) + 1);
  const sym = [...count].find(([, n]) => n >= 3)?.[0];
  return sym ? fields.flatMap((f, i) => (f === sym ? [i] : [])) : [];
}
