// Maskinmodulene: kretskort (2×2) som settes i modulplassen på en maskin. Én modul per maskin, så turbo og
// strømsparing kan aldri stå sammen. Tallene er per grad (Enkel, Utvidet, Fullutstyrt) og ment å være lette å justere.
import { FOLDER_BY_ID, FOLD_OUTPUT, ITEM_TYPES, MAKER_BY_ID, MODULE_BY_ID, PRODUCT_BY_ID, type Module, type ModuleEffect } from './products.ts';
import { cookPlan, knownRecipes } from './recipes.ts';
import type { Item } from './types.ts';

/** Hvilke maskiner en modul passer i. 'fold' = brettemaskinen, 'shred' = makuleringsmaskinen, 'kaster' = opp-kasteren. */
type MachineKind = 'kettle' | 'fold' | 'shred' | 'maker' | 'kaster';
export const MODULE_FITS: Record<ModuleEffect, MachineKind[]> = {
  turbo: ['kettle', 'fold', 'shred', 'maker', 'kaster'],
  sparing: ['kettle', 'fold', 'shred', 'maker', 'kaster'],
  langtid: ['maker'],
  termostat: ['kettle'],
  hvile: ['kettle', 'fold', 'shred', 'maker', 'kaster'],
  utmating: ['kettle', 'fold', 'maker'],
  autobretting: ['fold'],
  gripearm: ['kaster'],
};

/** Turbo: arbeidsfart, strøm og sjanse per time for at sikringen ryker (bare på nettstrøm). */
export const TURBO = { speed: [1.3, 1.5, 1.7], kw: [1.6, 1.5, 1.4], blow: [0.05, 0.03, 0.015] };
/** Strømsparing: strøm og arbeidsfart. */
export const SPARING = { kw: [0.65, 0.55, 0.45], speed: [0.75, 0.8, 0.85] };
/** Langtid: arbeidsfart og sjanse for én ekstra ferdig vare per omgang (hvis det er plass). */
export const LANGTID = { speed: [0.7, 0.75, 0.8], extra: [0.4, 0.55, 0.7] };
/** Termostat: sjanse for at den skrur ned varmen i tide når kjelen står for høyt. */
export const TERMOSTAT = { save: [0.6, 0.85, 1] };
/** Hvilemodus: andel av strømmen maskinen trekker mens den venter. */
export const HVILE = { idle: [0.3, 0.1, 0] };
/**
 * Utmating: Enkel legger det ferdige løst under disken; Utvidet også i esker og kasser under disken;
 * Fullutstyrt legger salgsvarer rett på bordet (og resten under disken).
 */
export const UTMATING_TEXT = ['under disken', 'under disken, også i esker og kasser', 'salgsvarer rett på bordet, resten under disken'];
/** Gripearm (opp-kasteren): hvor den kan hente varen i tillegg til det som ligger løst under disken. */
export const GRIPEARM_TEXT = ['også fra pappkartonger og handleposer under disken', 'også fra pappkartonger, handleposer og plastkasser', 'også fra pappkartonger, handleposer, plastkasser og safen (selv når den er låst)'];
/** Autobretting: Enkel henter løse poser under disken; Utvidet også fra esker under disken; Fullutstyrt bretter i tillegg to i timen. */
export const AUTOBRETTING_TEXT = ['henter løse tomme poser under disken', 'henter også fra esker og kasser under disken', 'henter fra esker også, og bretter to i timen'];

export function machineKind(typeId: string): MachineKind | null {
  const t = ITEM_TYPES[typeId];
  if (!t) return null;
  if (t.kind === 'kettle') return 'kettle';
  if (t.kind === 'maker') return 'maker';
  if (t.kind === 'folder') {
    const mode = FOLDER_BY_ID[typeId]?.mode;
    return mode === 'shred' ? 'shred' : mode === 'kaster' ? 'kaster' : 'fold';
  }
  return null;
}

/** Passer modulen i denne maskinen? */
export const moduleFits = (moduleId: string, machineTypeId: string): boolean => {
  const m = MODULE_BY_ID[moduleId];
  const k = machineKind(machineTypeId);
  return !!m && !!k && MODULE_FITS[m.effect].includes(k);
};

/** Modulen som står i modulplassen på en maskin (og passer i den). */
export function moduleIn(items: Item[], machine: Item): Module | undefined {
  const it = items.find((i) => i.place === 'module' && i.boxId === machine.id);
  const m = it && MODULE_BY_ID[it.typeId];
  return m && moduleFits(m.id, machine.typeId) ? m : undefined;
}

/** Arbeidsfart: 1 = som vanlig, 1.5 = halvannen gang så fort. Maskinklokka går ett steg per spillminutt. */
export function moduleSpeed(m: Module | undefined): number {
  if (!m) return 1;
  const g = m.grade - 1;
  if (m.effect === 'turbo') return TURBO.speed[g];
  if (m.effect === 'sparing') return SPARING.speed[g];
  if (m.effect === 'langtid') return LANGTID.speed[g];
  return 1;
}

/**
 * Hvor fort maskinen jobber, per spilltime: porsjoner (kjelen), poser (brettemaskinen), ting (makuleringsmaskinen),
 * eller programtimer (bake-, strikke-, dekormaskinen og frityrgryta). Brukes av maskinklokka og framdriftslinja.
 */
export function machineRate(items: Item[], m: Item): number {
  const mod = moduleIn(items, m);
  const k = machineKind(m.typeId);
  if (k === 'shred' || k === 'kaster') return FOLDER_BY_ID[m.typeId].perHour * moduleSpeed(mod);
  if (k === 'fold' && mod?.effect === 'autobretting' && mod.grade === 3) return 2; // bretter to i timen
  return moduleSpeed(mod);
}

/** Strømfaktor: turbo trekker mer, strømsparing mindre, hvilemodus nesten ingenting mens maskinen venter. */
export function moduleKwFactor(m: Module | undefined, waiting: boolean): number {
  if (!m) return 1;
  const g = m.grade - 1;
  if (m.effect === 'turbo') return TURBO.kw[g];
  if (m.effect === 'sparing') return SPARING.kw[g];
  if (m.effect === 'hvile' && waiting) return HVILE.idle[g];
  return 1;
}

/** Kort beskrivelse av det modulen gjør i akkurat denne graden (til butikken og verktøytipset). */
export function moduleEffectText(m: Module): string {
  const g = m.grade - 1;
  const pct = (x: number) => `${Math.round(x * 100)} %`;
  switch (m.effect) {
    case 'turbo':
      return `${pct(TURBO.speed[g] - 1)} raskere · ${pct(TURBO.kw[g] - 1)} mer strøm · ${pct(TURBO.blow[g])} sjanse per time for at sikringen ryker`;
    case 'sparing':
      return `${pct(1 - SPARING.kw[g])} mindre strøm · ${pct(1 - SPARING.speed[g])} saktere`;
    case 'langtid':
      return `${pct(LANGTID.extra[g])} sjanse for én ekstra vare · ${pct(1 - LANGTID.speed[g])} saktere`;
    case 'termostat':
      return `${pct(TERMOSTAT.save[g])} sjanse for å redde en kjele som står for høyt`;
    case 'hvile':
      return HVILE.idle[g] === 0 ? 'Trekker ingen strøm mens den venter' : `Trekker ${pct(HVILE.idle[g])} av strømmen mens den venter`;
    case 'utmating':
      return `Legger det ferdige ${UTMATING_TEXT[g]}`;
    case 'autobretting':
      return AUTOBRETTING_TEXT[g][0].toUpperCase() + AUTOBRETTING_TEXT[g].slice(1);
    case 'gripearm':
      return `Henter varen ${GRIPEARM_TEXT[g]}`;
  }
}

/** Hvilke maskiner modulen passer i, som tekst. */
export function moduleFitsText(m: Module): string {
  const names: Record<MachineKind, string> = { kettle: 'kjelen', fold: 'brettemaskinen', shred: 'makuleringsmaskinen', maker: 'bake-, strikke- og dekormaskinen', kaster: 'opp-kasteren' };
  const list = MODULE_FITS[m.effect].map((k) => names[k]);
  return list.length === 1 ? list[0] : `${list.slice(0, -1).join(', ')} og ${list[list.length - 1]}`;
}

/** Venter maskinen (har ingenting å gjøre)? Da trekker den nesten ingen strøm med hvilemodulen. */
export function machineWaiting(items: Item[], m: Item): boolean {
  const inside = items.filter((i) => i.place === 'pot_in' && i.boxId === m.id);
  const k = machineKind(m.typeId);
  if (k === 'maker') return makerWaiting(items, m);
  // Kjelen og posebretteren står fast med fullt ut-felt når framdriften har nådd 1 (maskinklokka): da venter de også.
  if ((m.kettle?.progress ?? 0) >= 1 || (m.folder?.progress ?? 0) >= 1) return true;
  if (k === 'shred') return inside.length === 0;
  if (k === 'kaster') return !kasterSource(items, m);
  if (k === 'fold')
    return !inside.some((i) => FOLD_OUTPUT[i.typeId] && !items.some((c) => c.boxId === i.id && c.place === 'box'));
  if (k === 'kettle') {
    const counts = new Map<string, number>();
    for (const i of inside) counts.set(i.typeId, (counts.get(i.typeId) ?? 0) + 1);
    return !cookPlan(counts, m.kettle?.level ?? 1, knownRecipes(items));
  }
  return false;
}

/**
 * Esker under disken som gripearmen (opp-kasteren) kan hente fra, etter grad: Enkel pappkartonger og
 * handleposer, Utvidet også plastkasser, Fullutstyrt også safen (selv låst). Aldri kakeboksen, dokumentmappa,
 * ryggsekken, bilen, premieeska eller en teipet kartong (Funnet).
 */
function gripBox(box: Item | undefined, grade: number): boolean {
  if (!box || box.place !== 'storage' || box.taped || box.listed) return false;
  const t = ITEM_TYPES[box.typeId];
  if (t?.kind !== 'container') return false;
  if (t.shopBag || box.typeId === 'kartong' || box.typeId === 'kartong_liten') return true;
  if (box.typeId === 'plastkasse') return grade >= 2;
  if (t.safe) return grade >= 3;
  return false;
}

/**
 * Opp-kasteren: alle varer den kan legge på bordet, i den rekkefølgen den tar dem. Løst under disken først,
 * så (med gripearmen) fra esker. Samme etikett som mønsteret først, så hjemmelaget og butikkjøpt ikke blandes
 * når det går an. Et pepperkakehus med navn på taket er bestilt av noen og tas ikke.
 */
export function kasterCandidates(items: Item[], m: Item): Item[] {
  const pattern = items.find((i) => i.place === 'pot_in' && i.boxId === m.id && PRODUCT_BY_ID[i.typeId]);
  if (!pattern) return [];
  const mod = moduleIn(items, m);
  const grip = mod?.effect === 'gripearm' ? mod.grade : 0;
  const ok = (i: Item) => i.typeId === pattern.typeId && !i.boxName;
  const loose = items.filter((i) => i.place === 'storage' && ok(i));
  const boxed = grip ? items.filter((i) => i.place === 'box' && ok(i) && gripBox(items.find((b) => b.id === i.boxId), grip)) : [];
  const same = (i: Item) => (i.label ?? null) === (pattern.label ?? null);
  const all = [...loose, ...boxed];
  return [...all.filter(same), ...all.filter((i) => !same(i))];
}

/** Den neste varen opp-kasteren tar (eller ingen). */
export const kasterSource = (items: Item[], m: Item): Item | undefined => kasterCandidates(items, m)[0];

/** Program-maskinen: venter den (ingen råvarer, eller ferdig men fullt i ferdig-feltet)? */
export function makerWaiting(items: Item[], m: Item): boolean {
  const def = MAKER_BY_ID[m.typeId];
  if (!def || !m.maker) return false;
  const prog = def.programs.find((p) => p.id === m.maker!.program) ?? def.programs[0];
  const oilId = def.oil?.ingredient;
  const inside = items.filter((i) => i.place === 'pot_in' && i.boxId === m.id);
  // Frityrgryta: venter også uten olje (verken i gryta eller en flaske i råvarefeltet).
  if (def.oil && (m.maker.oil ?? 0) <= 0 && !inside.some((i) => i.typeId === oilId)) return true;
  return !inside.some((i) => i.typeId !== oilId) || m.maker.progress >= prog.hours;
}
