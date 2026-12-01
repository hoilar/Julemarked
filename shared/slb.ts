// Statistisk Lokal Byrå (SLB): en tellende byråkrat som kommer innom boden tre ganger i desember og spør hva
// temperaturen eller strømprisen var en tidligere dag. Svaret står i avisa fra den dagen, så det lønner seg å ta
// vare på avisene (eller å huske godt).
// - Besøk 1: 1000 kr for innsatsen, uansett svar.
// - Besøk 2: riktig svar gir en varmeovn (du regnes som til stede bak disken i 15 minutter etter at du gikk).
// - Besøk 3: riktig svar gir en terrassevarmer (flere kunder når det er kaldt eller snør).
// - Feil svar, uansett besøk: et brev i postkassa neste morgen. Byrået kommer aldri igjen.
// Begge ovnene er apparater som trekker strøm (shared/products.ts, DEVICES) og kan ikke kjøpes.
import { hash01 } from './hash.ts';
import { addDays } from './deals.ts';

export const SLB = {
  charId: 'slb',
  name: 'Statistisk Lokal Byrå',
  /** Første dag (MMDD) byrået kan komme. */
  from: 1202,
  /** Så mange dager det går minst mellom besøkene. */
  gap: 2,
  /** Sjansen for at byrået kommer en dag det kan komme (fast per bod og dag). */
  chance: 0.5,
  /** Timene byrået går rundt, og hvor lenge det står ved boden. */
  hours: [10, 16] as [number, number],
  stay: 2,
  /** Spørsmålet gjelder en dag så mange dager tilbake. */
  back: [2, 5] as [number, number],
  /** Godtatt slingring: ±1 grad, ±5 øre. */
  tempSlack: 1,
  priceSlack: 0.05,
  /** Belønningen for første besøk (uansett svar). */
  firstPay: 1000,
  /** Apparatene for andre og tredje riktige svar. */
  rewards: { 2: 'varmeovn', 3: 'terrassevarmer' } as Record<number, string>,
} as const;

/** Varmeovnen: så lenge regnes du som til stede bak disken etter siste livstegn (når den står på). */
export const HEATER_PRESENCE_MS = 15 * 60_000;
/** Terrassevarmeren: så mange flere kunder i kaldt vær og snøvær (når den står på). */
export const PATIO_BOOST = 1.15;
export const PATIO_WEATHER = ['kaldt', 'sno'] as const;

export type SlbKind = 'temp' | 'power';

/** Spørsmålet ved besøk n: hva og hvilken avisdag. `startKey` = første avisdag boden har hatt. Null = for tidlig. */
export function slbQuestion(marketId: number, stallId: number, n: number, today: number, startKey: number): { kind: SlbKind; day: number } | null {
  const [lo, hi] = SLB.back;
  const options: number[] = [];
  for (let b = lo; b <= hi; b++) if (addDays(today, -b) >= startKey) options.push(addDays(today, -b));
  if (!options.length) return null;
  const day = options[Math.floor(hash01('slb-dag', marketId, stallId, n, today) * options.length)];
  const kind: SlbKind = hash01('slb-hva', marketId, stallId, n, today) < 0.5 ? 'temp' : 'power';
  return { kind, day };
}

/** Kommer byrået til boden denne dagen (gitt at det er lov), og i hvilken time? */
export function slbHour(marketId: number, stallId: number, day: number): number | null {
  if (hash01('slb-kommer', marketId, stallId, day) >= SLB.chance) return null;
  const span = SLB.hours[1] - SLB.hours[0] - SLB.stay + 1;
  return SLB.hours[0] + Math.floor(hash01('slb-time', marketId, stallId, day) * span);
}

/** Er svaret riktig nok? */
export function slbCorrect(kind: SlbKind, answer: number, truth: number): boolean {
  if (!Number.isFinite(answer)) return false;
  return Math.abs(answer - truth) <= (kind === 'temp' ? SLB.tempSlack : SLB.priceSlack) + 1e-9;
}

const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
/** «28. november» */
export const slbDayText = (key: number) => `${key % 100}. ${MONTHS[(Math.floor(key / 100) % 100) - 1]}`;

/** Spørsmålet slik byråkraten stiller det. */
export function slbAsk(kind: SlbKind, day: number): string {
  return kind === 'temp'
    ? `«Hvor mange grader var det ${slbDayText(day)}? Slik det sto i avisa, takk.»`
    : `«Hva kostet strømmen ${slbDayText(day)}? Kroner per kilowattime, slik det sto i avisa.»`;
}
