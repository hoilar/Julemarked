// Maskinmodulene: kretskort (2×2) som settes i modulplassene på en maskin. Maskinen har én plass selv, og én til
// på hver side der en modulutvidelse (med strøm på batteriet) står inntil den. Hver effekt teller bare én gang, og
// turbo og strømsparing kan ikke stå sammen. Tallene er per grad (Enkel, Utvidet, Fullutstyrt) og lette å justere.
import { EXTENSION, FOLDER_BY_ID, FOLD_OUTPUT, ITEM_TYPES, MAKER_BY_ID, MODULE_BY_ID, PRODUCT_BY_ID, capacityOf, isBattery, moduleSlotOf, type Module, type ModuleEffect, type ModuleSlot } from './products.ts';
import { cookPlan, knownRecipes } from './recipes.ts';
import { findFree } from './grid.ts';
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
  innmating: ['maker'],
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
/** Innmating: hvor den henter råvarene fra (Enkel løst under disken, Utvidet også esker og kasser, Fullutstyrt også safen). */
export const INNMATING_TEXT = ['løst under disken', 'under disken, også fra esker og kasser', 'under disken, fra esker og kasser og fra safen (selv låst)'];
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

/** Modulutvidelsen som står rett inntil venstre eller høyre side av maskinen (samme sted, radene overlapper). */
export function extensionAt(items: Item[], machine: Item, side: 'left' | 'right'): Item | undefined {
  if (machine.place !== 'storage' && machine.place !== 'counter' && machine.place !== 'wall') return undefined; // samme hylle: onShelf holder dem på én
  return items.find(
    (e) =>
      e.typeId === EXTENSION.id &&
      e.place === machine.place &&
      e.y < machine.y + machine.h &&
      machine.y < e.y + e.h &&
      (side === 'left' ? e.x + e.w === machine.x : e.x === machine.x + machine.w),
  );
}

/** Batteriet i batteriplassen på en modulutvidelse. */
export const extensionBattery = (items: Item[], ext: Item): Item | undefined =>
  items.find((i) => i.place === 'cell' && i.boxId === ext.id && isBattery(i.typeId));

/** Har utvidelsen strøm (et batteri som ikke er tomt)? */
export const extensionPowered = (items: Item[], ext: Item): boolean => (extensionBattery(items, ext)?.charge ?? 0) > 0.001;

/** Hvordan det står til med en modulplass: maskinens egen virker alltid; en side trenger en utvidelse med strøm. */
export function slotState(items: Item[], machine: Item, slot: ModuleSlot): 'ok' | 'no-extension' | 'no-power' {
  if (slot === 'main') return 'ok';
  const ext = extensionAt(items, machine, slot);
  if (!ext) return 'no-extension';
  return extensionPowered(items, ext) ? 'ok' : 'no-power';
}

/** Kretskortene i modulplassene på en maskin (også de som ikke virker), med plassen de står i. */
export function moduleItems(items: Item[], machine: Item): { item: Item; slot: ModuleSlot }[] {
  return items.filter((i) => i.place === 'module' && i.boxId === machine.id).map((item) => ({ item, slot: moduleSlotOf(item.x) }));
}

const SLOT_ORDER: ModuleSlot[] = ['main', 'left', 'right'];
const clash = (a: ModuleEffect, b: ModuleEffect) => (a === 'turbo' && b === 'sparing') || (a === 'sparing' && b === 'turbo');

/**
 * Hvorfor en modul i maskinen ikke virker (eller null når den virker): feil maskin, ingen utvidelse eller tomt
 * batteri på den siden, samme effekt i en plass som går før, eller turbo sammen med strømsparing. Maskinens egen
 * plass går først, så venstre og høyre.
 */
export function moduleProblem(items: Item[], machine: Item, it: Item): string | null {
  const m = MODULE_BY_ID[it.typeId];
  if (!m) return 'Ikke en modul';
  if (!moduleFits(m.id, machine.typeId)) return 'Passer ikke i denne maskinen';
  const slot = moduleSlotOf(it.x);
  const st = slotState(items, machine, slot);
  if (st === 'no-extension') return 'Ingen utvidelse inntil maskinen på denne siden';
  if (st === 'no-power') return 'Utvidelsen har ikke strøm (sett et ladet batteri i den)';
  const before = moduleItems(items, machine)
    .filter((o) => o.item.id !== it.id && SLOT_ORDER.indexOf(o.slot) < SLOT_ORDER.indexOf(slot))
    .filter((o) => !!MODULE_BY_ID[o.item.typeId] && moduleFits(o.item.typeId, machine.typeId) && slotState(items, machine, o.slot) === 'ok')
    .map((o) => MODULE_BY_ID[o.item.typeId]);
  if (before.some((o) => o.effect === m.effect)) return 'Samme effekt står allerede i en annen plass';
  if (before.some((o) => clash(o.effect, m.effect))) return 'Turbo og strømsparing kan ikke stå sammen';
  return null;
}

/** Modulene som virker i maskinen nå. */
export function modulesIn(items: Item[], machine: Item): Module[] {
  return moduleItems(items, machine)
    .filter((o) => !moduleProblem(items, machine, o.item))
    .map((o) => MODULE_BY_ID[o.item.typeId]);
}

/** Modulen med denne effekten som virker i maskinen (hver effekt teller bare én gang). */
export const moduleWith = (items: Item[], machine: Item, effect: ModuleEffect): Module | undefined =>
  modulesIn(items, machine).find((m) => m.effect === effect);

/** Modulutvidelsene inntil maskinen som har strøm og en modul som virker: de tappes mens maskinen jobber. */
export function drainingExtensions(items: Item[], machine: Item): { ext: Item; battery: Item }[] {
  const used = new Set(
    moduleItems(items, machine)
      .filter((o) => o.slot !== 'main' && !moduleProblem(items, machine, o.item))
      .map((o) => o.slot),
  );
  return (['left', 'right'] as const).flatMap((side) => {
    if (!used.has(side)) return [];
    const ext = extensionAt(items, machine, side);
    const battery = ext && extensionBattery(items, ext);
    return ext && battery ? [{ ext, battery }] : [];
  });
}

/** Er batteriene i råvarefeltet fulladet (julespilledåsen tar bare et fulladet batteri)? */
export const batteryInputsReady = (inside: Item[]): boolean =>
  inside.filter((i) => isBattery(i.typeId)).every((b) => (b.charge ?? 0) >= capacityOf(b.typeId) - 0.001);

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
  const mods = modulesIn(items, m);
  const speed = mods.reduce((n, mod) => n * moduleSpeed(mod), 1);
  const k = machineKind(m.typeId);
  if (k === 'shred' || k === 'kaster') return FOLDER_BY_ID[m.typeId].perHour * speed;
  if (k === 'fold' && mods.some((mod) => mod.effect === 'autobretting' && mod.grade === 3)) return 2 * speed; // bretter to i timen
  return speed;
}

/** Strømfaktoren for alle modulene som virker i maskinen. */
export const modulesKwFactor = (mods: Module[], waiting: boolean): number => mods.reduce((n, m) => n * moduleKwFactor(m, waiting), 1);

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
    case 'innmating':
      return `Henter råvarene til programmet ${INNMATING_TEXT[g]} når råvarefeltet er tomt`;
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
 * Esker under disken eller på hyllene på bakveggen som gripearmen (opp-kasteren) og innmatingen kan hente fra, etter grad: Enkel pappkartonger og
 * handleposer, Utvidet også plastkasser, Fullutstyrt også safen (selv låst). Aldri kakeboksen, dokumentmappa,
 * ryggsekken, bilen, premieeska eller en teipet kartong (Funnet).
 */
function gripBox(box: Item | undefined, grade: number): boolean {
  if (!box || (box.place !== 'storage' && box.place !== 'wall') || box.taped || box.listed) return false;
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
  const grip = moduleWith(items, m, 'gripearm')?.grade ?? 0;
  const ok = (i: Item) => i.typeId === pattern.typeId && !i.boxName;
  const loose = items.filter((i) => i.place === 'storage' && ok(i));
  const boxed = grip ? items.filter((i) => i.place === 'box' && ok(i) && gripBox(items.find((b) => b.id === i.boxId), grip)) : [];
  const same = (i: Item) => (i.label ?? null) === (pattern.label ?? null);
  const all = [...loose, ...boxed];
  return [...all.filter(same), ...all.filter((i) => !same(i))];
}

/**
 * Innmatingsmodulen: hva maskinen skal hente til råvarefeltet nå, med plassen i feltet. Bare når feltet er tomt
 * (frityrgryta: ingen mat i det), og bare en hel porsjon til programmet som er valgt; mangler noe, hentes ingenting.
 * Frityrgryta henter også en oljeflaske når oljen er tom. Batterier hentes bare fulladet. Løst under disken først.
 */
export function innmatingPlan(items: Item[], m: Item): { item: Item; x: number; y: number }[] | null {
  const mod = moduleWith(items, m, 'innmating');
  const def = MAKER_BY_ID[m.typeId];
  if (!mod || !def || !m.maker) return null;
  const prog = def.programs.find((p) => p.id === m.maker!.program) ?? def.programs[0];
  const oilId = def.oil?.ingredient;
  const inside = items.filter((i) => i.place === 'pot_in' && i.boxId === m.id);
  if (inside.some((i) => i.typeId !== oilId)) return null;
  const want: [string, number][] = Object.entries(prog.inputs);
  if (def.oil && oilId && (m.maker.oil ?? 0) <= 0 && !inside.some((i) => i.typeId === oilId)) want.push([oilId, 1]);
  const boxGrade = mod.grade === 1 ? 0 : mod.grade; // Utvidet: kartonger, poser og plastkasser; Fullutstyrt: også safen
  const usable = (i: Item) =>
    !i.boxName &&
    (!isBattery(i.typeId) || (i.charge ?? 0) >= capacityOf(i.typeId) - 0.001) &&
    (i.place === 'storage' || (boxGrade > 0 && i.place === 'box' && gripBox(items.find((b) => b.id === i.boxId), boxGrade)));
  const taken = new Set<number>();
  const placed: Item[] = [...inside];
  const plan: { item: Item; x: number; y: number }[] = [];
  for (const [id, n] of want) {
    const pool = items.filter((i) => i.typeId === id && !taken.has(i.id) && usable(i)).sort((a, b) => Number(a.place !== 'storage') - Number(b.place !== 'storage'));
    if (pool.length < n) return null;
    for (const item of pool.slice(0, n)) {
      const spot = findFree(item.w, item.h, placed, def.input);
      if (!spot) return null;
      taken.add(item.id);
      placed.push({ ...item, ...spot });
      plan.push({ item, ...spot });
    }
  }
  return plan.length ? plan : null;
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
  if (!batteryInputsReady(inside)) return true; // et batteri som ikke er fulladet: starter ikke
  return !inside.some((i) => i.typeId !== oilId) || m.maker.progress >= prog.hours;
}
