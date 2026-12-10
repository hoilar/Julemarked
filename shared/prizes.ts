// Premiene (konseptet 12.10). Hver spiller kan vinne hver premie én gang og beholder den til julaften.
// Premien kommer som en gjenstand i en premieeske (PRIZE_ITEMS og PRIZE_BOX i shared/products.ts) til boden
// spilleren er i, og settes på premiehylla på bakveggen. Premiene er bare pynt.
// Utdelingen skjer i server/game.ts: ved midnatt (dailyPrizes), kl. 08 (nightPrize) og når en lotterivinner
// trykker «Trekk vinner» (revealLotto).

export type PrizeId = 'dagens_beste' | 'sesongens_leder' | 'folkets_bod' | 'historieforteller' | 'lotterivinner' | 'nattens_konge' | 'glanssamler';

export interface PrizeDef {
  id: PrizeId;
  name: string;
  item: string; // gjenstanden i shared/products.ts
  how: string; // slik vinner du den (håndboka og hendelsene)
  /** Eksklusiv tapet som følger med (leveres når tapetene finnes). */
  tapet?: string;
  /** Kunngjøres for hele markedet. Nattens konge gjør det ikke (den røper det luguberte). */
  announce: boolean;
  stories?: number; // historieforteller: så mange fullførte historier
}

export const PRIZES: Record<PrizeId, PrizeDef> = {
  dagens_beste: { id: 'dagens_beste', name: 'Dagens beste', item: 'premie_dagens_beste', how: 'Høyest omsetning i markedet på ett spilldøgn (gjøres opp ved midnatt).', announce: true },
  sesongens_leder: { id: 'sesongens_leder', name: 'Sesongens leder', item: 'premie_sesongens_leder', how: 'Leder markedet i omsetning for hele sesongen ved midnatt.', tapet: 'gull', announce: true },
  folkets_bod: { id: 'folkets_bod', name: 'Folkets bod', item: 'premie_folkets_bod', how: 'Høyest omdømme i markedet ved midnatt.', announce: true },
  historieforteller: { id: 'historieforteller', name: 'Historieforteller', item: 'premie_historieforteller', how: 'Fullfør tre historier med stamkundene.', announce: true, stories: 3 },
  lotterivinner: { id: 'lotterivinner', name: 'Lotterivinner', item: 'premie_lotterivinner', how: 'Vinn jackpot eller andrepremie i julelotteriet (når du trykker «Trekk vinner»).', tapet: 'lykke', announce: true },
  glanssamler: { id: 'glanssamler', name: 'Glanssamler', item: 'premie_glanssamler', how: 'Fyll hele Glansboka.', announce: true },
  nattens_konge: { id: 'nattens_konge', name: 'Nattens konge', item: 'premie_nattens_konge', how: 'Selg mest av det som ikke tåler dagslys på én natt (gjøres opp kl. 08).', tapet: 'natt', announce: false },
};
