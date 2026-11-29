// Bestemor Gunn – oppskriftsbyttet (konseptet 12.8). En one-shot: én figur, ett besøk per bod og sesong, ett valg.
// Hun har mistet den gamle oppskriften sin og vil ha en bestemt oppskriftslapp du har løs i boden (ikke de i heftene).
// Gir du den, er lappen borte (og dukker opp hos en annen bod), og hun gir deg noe tilbake:
// - oftest (GUNN.chance) sin hemmelige oppskrift på «Bestemors hostesaft» (lugubert, se `disguise` i products.ts);
// - ellers en trøstepremie: gullkuponger på bakevarer, gyldige til julaften.
// Dagen er den samme for hele markedet, så avisa kan varsle dagen før. Hun sier aldri hva sjansen er.
import { hash01 } from './hash.ts';

export const GUNN = {
  charId: 'bestemor-gunn',
  /** Den hemmelige oppskriften hun gir (shared/recipes.ts). */
  recipe: 'hostesaft',
  /** Sjansen for at hun finner hostesaft-oppskriften. Ellers trøstepremien. */
  chance: 0.75,
  /** Dagene (MMDD) hun kan komme, og timene hun går rundt (står 2 timer ved hver bod). */
  from: 1203,
  to: 1218,
  hours: [10, 15] as [number, number],
  stay: 2,
  /** Trøstepremien: én gullkupong per vare, så mange prosent, gyldig til julaften. */
  couponPct: 25,
  coupons: ['smor', 'mandler', 'safran'],
} as const;

/** Dagen Gunn er på markedet i år (ÅÅÅÅMMDD). */
export function gunnDay(marketId: number, year: number): number {
  const span = GUNN.to - GUNN.from + 1;
  return year * 10000 + GUNN.from + Math.floor(hash01('gunn-dag', marketId, year) * span);
}

/** Timen hun kommer til boden (står GUNN.stay timer). */
export function gunnHour(marketId: number, day: number, stallId: number): number {
  const span = GUNN.hours[1] - GUNN.hours[0] - GUNN.stay + 1;
  return GUNN.hours[0] + Math.floor(hash01('gunn-time', marketId, day, stallId) * span);
}

/** Finner hun hostesaft-oppskriften til denne boden? (fast per bod og år, så det ikke lønner seg å prøve igjen) */
export const gunnLucky = (marketId: number, stallId: number, year: number) => hash01('gunn-heldig', marketId, stallId, year) < GUNN.chance;
