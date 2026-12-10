// Musikk ved boden: kassettspilleren (under disken), kassettene og høyttaleranlegget (henger på boden).
// Musikk trekker kunder – mest nær jul, mindre når samme sang har gått for lenge, og naboene
// liker ikke høyttalerne til andre. Tallene er ment å være lette å justere.
import { ITEM_TYPES, SONGS, SPEAKERS, TAPE_BY_ID, type Tape } from './products.ts';
import { hash01 } from './hash.ts';
import type { Item } from './types.ts';

/** Ekstra kunder mens det spilles: bare kassettspilleren, eller med høyttaleranlegget. */
export const MUSIC_BOOST = { player: 0.08, speakers: 0.2 };
/** Piratkassett: dårlig lyd, halv effekt. Den spiser også båndet oftere. */
export const PIRATE_FACTOR = 0.5;
/** Sjanse per time for at kassettspilleren spiser båndet. */
export const EAT_CHANCE = { tape: 0.01, pirate: 0.05 };
/** Samme kassett hele dagen: full effekt de første timene, så går det nedover og blir til slutt irriterende. */
export const FATIGUE = { fresh: 4, zero: 8, worst: -0.5 };
/** Naboer (samme gate, plassen ved siden av) får færre kunder mens høyttalerne dine spiller, med mindre de spiller selv. */
export const NEIGHBOUR_HIT = 0.06;
/** Tilsynsmannen hører en piratkassett i spilleren: beslag, bot og omdømme. */
export const PIRATE_FINE = 250;
export const PIRATE_REP_HIT = 30;

export type TapeIn = { item: Item; tape: Tape };

/** Kassettspilleren eller boomboxen? */
export const isPlayer = (typeId: string) => ITEM_TYPES[typeId]?.kind === 'player';
/** Boomboxen (flere kassettplasser) bytter kassett hver hele time. */
export const rotates = (typeId: string) => {
  const t = ITEM_TYPES[typeId];
  return t?.kind === 'player' && t.input.cols * t.input.rows > 1;
};

/** Kassettene i spilleren, fra venstre (kassettplassene er inn-feltet). */
export function tapesIn(items: Item[], playerId: number): TapeIn[] {
  return items
    .filter((i) => i.place === 'pot_in' && i.boxId === playerId && TAPE_BY_ID[i.typeId])
    .sort((a, b) => a.y - b.y || a.x - b.x)
    .map((i) => ({ item: i, tape: TAPE_BY_ID[i.typeId] }));
}

/** Kassetten i kassettspilleren (den første, om det er en boombox). */
export const tapeIn = (items: Item[], playerId: number): TapeIn | null => tapesIn(items, playerId)[0] ?? null;

/** Kassetten som spilles denne timen: boomboxen bytter hver hele time mellom de hele kassettene. */
export function playingTape(items: Item[], p: Item, hourIndex: number): TapeIn | null {
  const whole = tapesIn(items, p.id).filter((t) => !t.tape.eaten);
  return whole.length ? whole[hourIndex % whole.length] : null;
}

/**
 * Hvor mange timer i dag kundene har hørt denne kassetten. Kassettspilleren: sammenhengende med samme kassett.
 * Boomboxen: per sang (kassettype), uansett rekkefølge, så to forskjellige sanger blir lei halvparten så fort.
 */
export function hoursToday(p: Item, t: TapeIn, day: number): number {
  const st = p.player;
  if (!st || st.day !== day) return 0;
  if (rotates(p.typeId)) return st.played?.[t.item.typeId] ?? 0;
  return st.tape === t.item.id ? (st.hours ?? 0) : 0;
}

/** Spillerens tilstand etter enda en time med denne kassetten. */
export function afterHour(p: Item, t: TapeIn, day: number): { state: NonNullable<Item['player']>; hours: number } {
  const hours = hoursToday(p, t, day) + 1;
  const on = !!p.player?.on;
  if (!rotates(p.typeId)) return { state: { on, tape: t.item.id, hours, day }, hours };
  const played = p.player?.day === day ? { ...p.player.played } : {};
  played[t.item.typeId] = hours;
  return { state: { on, tape: t.item.id, day, played }, hours };
}

/** Sangen en kassett spiller akkurat nå. Piratkassetten er et blandebånd: ny sang hver time. */
export function songOf(tape: Tape, stallId: number, hourIndex: number) {
  if (!tape.pirate) return SONGS.find((s) => s.file === tape.song) ?? SONGS[0];
  return SONGS[Math.floor(hash01('piratkassett', stallId, hourIndex) * SONGS.length)];
}

/** Hvor godt musikken virker etter så mange timer med samme kassett i dag (1 = fullt, under 0 = irriterende). */
export function fatigue(hours: number): number {
  if (hours <= FATIGUE.fresh) return 1;
  return Math.max(FATIGUE.worst, 1 - (hours - FATIGUE.fresh) / (FATIGUE.zero - FATIGUE.fresh));
}

/** Julesanger virker bedre jo nærmere jul det er (dag i desember, 1–24). */
export const christmasFactor = (decemberDay: number) => 0.6 + 0.4 * Math.min(1, Math.max(0, decemberDay) / 24);

/** Kundefaktoren for musikk ved én bod. */
export function musicBoost(m: { speakers: boolean; pirate: boolean; hours: number }, decemberDay: number): number {
  const base = (m.speakers ? MUSIC_BOOST.speakers : MUSIC_BOOST.player) * (m.pirate ? PIRATE_FACTOR : 1);
  return 1 + base * christmasFactor(decemberDay) * fatigue(m.hours);
}

/** Står kassettspilleren på med en hel kassett i? (Om den får strøm, sjekkes for seg.) */
export function playerReady(items: Item[], p: Item): boolean {
  if (!isPlayer(p.typeId) || !p.player?.on) return false;
  return tapesIn(items, p.id).some((t) => !t.tape.eaten);
}

/** Spiller noen av kassettspillerne (påslått med kassett)? Høyttaleranlegget trekker bare strøm da. */
export const anyPlayerReady = (items: Item[]) => items.some((p) => isPlayer(p.typeId) && p.place !== 'trash' && playerReady(items, p));

export const isSpeakers = (id: string) => id === SPEAKERS;
export const isTape = (typeId: string) => ITEM_TYPES[typeId]?.kind === 'tape';
