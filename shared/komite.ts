// Kransekakekomiteen i Velforeningen (konseptet 12.8): én bestilling for hele markedet.
// Avisa lyser den ut 14. desember. De tre første bodene som leverer en hjemmelaget kransekake (i Historier-appen)
// innen 19. desember kl. 18, får dobbel pris og diplomet. Den første får vandrepokalen i tillegg.
// Sjansen er den samme for alle, uansett omsetning: en sen spiller med Juleheftet (fra 15.12) kan vinne.

export const KOMITE = {
  charId: 'fru-lund',
  storyId: 'vel-julebord',
  productId: 'kransekake',
  /** Første og siste avisdag (MMDD), og timen fristen går ut den siste dagen. */
  from: 1214,
  to: 1219,
  toHour: 18,
  /** Så mange kransekaker komiteen tar imot per marked. */
  slots: 3,
  /** Betaling: veiledende pris × dette. */
  payFactor: 2,
  /** Omdømme for levert kransekake. */
  rep: 50,
  /** Historiepynten (diplomet er historiens belønning, pokalen går til den første). */
  diploma: 'vel_diplom',
  trophy: 'vel_pokal',
} as const;

/** Tar komiteen imot kransekaker nå? (avisdag ÅÅÅÅMMDD og time) */
export function komiteOpen(dayKey: number, hour: number): boolean {
  const md = dayKey % 10000;
  return md >= KOMITE.from && (md < KOMITE.to || (md === KOMITE.to && hour < KOMITE.toHour));
}

/** Komiteen slik telefonen ser den: plassene som er igjen i markedet, og hvilken plass du fikk (null = ikke levert). */
export interface KomiteView {
  left: number;
  rank: number | null;
}
