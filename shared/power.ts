// Strømnettet i boden: grenuttaket på stolpen, ekstra grenuttak (forgrenere) og sikringsboksen.
// Brukes av serveren (hva som trekker strøm) og klienten (hva som lyser og går).
//
// En kontakt-oppføring er en streng:
//   «lyslenke»            fast apparat (henger på boden)
//   «kjele:12»            apparat som er en gjenstand (kjele, posebretter …)
//   «grenuttak:7»         et ekstra grenuttak – bare i grenuttaket på stolpen, ikke i hverandre
//   «tidsur:9»            et tidsur – som et grenuttak, men kontaktene gir bare strøm mellom to klokkeslett
import { BATTERY_DEVICES, BLOWN_FUSE, FOLDER_BY_ID, capacityOf, isBattery, CHARGER, CHARGE_KW, DEVICES, FOLDER_KW, fuseboxKind, isFusebox, MAKER_BY_ID, ITEM_TYPES, KETTLE_KW_PER_LEVEL, STRIP, STRIP_SOCKETS, TIMER, TIMER_DEFAULT, TIMER_SOCKETS, isStripType, socketEntry } from './products.ts';
import { osloParts } from './clock.ts';
import { isTrashed, isUndelivered } from './items.ts';
import type { Item, Power } from './types.ts';
import { machineWaiting, modulesIn, modulesKwFactor } from './modules.ts';
import { anyPlayerReady } from './music.ts';

/** Gjenstanden er hos deg: ikke i søpla og ikke på vei med budet. */
export const usable = (items: Item[], i: Item) => !isTrashed(items, i) && !isUndelivered(items, i);

/** Kontakt-oppføringen for et ekstra grenuttak eller et tidsur. */
export const stripEntry = (s: { id: number; typeId: string }) => `${s.typeId}:${s.id}`;
export const isStripEntry = (e: string | null | undefined): e is string => !!e && (e.startsWith(`${STRIP.id}:`) || e.startsWith(`${TIMER.id}:`));

/** Ekstra grenuttaket (eller tidsuret) en oppføring peker på (hvis det finnes og er hos deg). */
export function stripOf(items: Item[], entry: string): Item | undefined {
  const id = Number(entry.split(':')[1]);
  const s = items.find((i) => i.id === id && isStripType(i.typeId));
  return s && usable(items, s) ? s : undefined;
}

export const stripSockets = (s: Item): (string | null)[] =>
  Array.from({ length: s.typeId === TIMER.id ? TIMER_SOCKETS : STRIP_SOCKETS }, (_, n) => s.strip?.sockets[n] ?? null);

// ---------- Tidsuret ----------

/** Klokka klienten bruker (spilltida). Serveren lar den stå tom og legger tida i Power.time. */
let powerClock: (() => number) | null = null;
export const setPowerClock = (fn: () => number) => {
  powerClock = fn;
};

/** Innstillingene på et tidsur (standard: markedets åpningstid). */
export const timerOf = (t: Item) => t.timer ?? TIMER_DEFAULT;

/** Gir tidsuret strøm på dette tidspunktet? Fra–til i minutter etter midnatt; til før fra = over midnatt. */
export function timerOpen(t: Item, time: number): boolean {
  const { from, to } = timerOf(t);
  if (from === to) return true;
  const p = osloParts(time);
  const m = p.hour * 60 + p.minute;
  return from < to ? m >= from && m < to : m >= from || m < to;
}

/** «08:00» fra minutter etter midnatt. */
export const timerClock = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/** Sikringsboksen boden har (den første som er hos deg). */
export function fuseboxOf(items: Item[]): Item | undefined {
  return items.find((i) => isFusebox(i.typeId) && usable(items, i));
}

/** Alt som står i en kontakt: på stolpen (via = null) eller i et ekstra grenuttak (via = grenuttakets id). */
export function pluggedEntries(power: Power, items: Item[]): { entry: string; via: number | null; index: number }[] {
  const out: { entry: string; via: number | null; index: number }[] = [];
  power.sockets.forEach((e, index) => e && out.push({ entry: e, via: null, index }));
  for (const s of items.filter((i) => isStripType(i.typeId)))
    stripSockets(s).forEach((e, index) => e && out.push({ entry: e, via: s.id, index }));
  return out;
}

/** Hvorfor en oppføring ikke får strøm, eller 'ok'. */
export type FeedStatus = 'ok' | 'unplugged' | 'grid-down' | 'main-off' | 'main-blown' | 'fuse-off' | 'fuse-blown' | 'strip-unplugged' | 'timer-off';

export function feedStatus(power: Power, items: Item[], entry: string): FeedStatus {
  const off = new Set<string>();
  const where = pluggedEntries(power, items).find((p) => p.entry === entry);
  if (!where) return 'unplugged';
  const strip = where.via === null ? undefined : items.find((i) => i.id === where.via);
  if (where.via !== null) {
    if (!strip || !usable(items, strip) || !power.sockets.includes(stripEntry(strip))) return 'strip-unplugged';
  }
  if (power.gridDown !== undefined) return 'grid-down'; // strømbrudd i gata
  if (power.blown) return 'main-blown';
  if (!power.on) return 'main-off';
  if (strip?.typeId === TIMER.id) {
    const now = powerClock?.() ?? power.time;
    if (now !== undefined && !timerOpen(strip, now)) return 'timer-off';
  }
  const box = fuseboxOf(items);
  const kind = box && fuseboxKind(box.typeId);
  if (box && kind === 'screw') {
    // Med skrusikringer trenger hvert apparat en hel skrusikring i plassen sin.
    const slot = (box.fuse?.slots ?? []).indexOf(entry);
    const fuse = slot < 0 ? undefined : items.find((i) => i.place === 'fuse' && i.boxId === box.id && i.y === slot);
    if (!fuse) return 'fuse-off';
    if (fuse.typeId === BLOWN_FUSE.id) return 'fuse-blown';
  } else if (box && (kind === 'auto' || kind === 'smart')) {
    // Automatsikringer: hver plass har sin bryter. Den kan være slått av, eller ha gått.
    if (!(box.fuse?.slots ?? []).includes(entry)) return 'fuse-off';
    if (box.fuse?.tripped?.includes(entry)) return 'fuse-blown';
    if (box.fuse?.off?.includes(entry)) return 'fuse-off';
  }
  // Forbikoblet (bypass): ingen sikringer i veien.
  if (off.has(entry)) return 'fuse-off';
  return 'ok';
}

/** Apparat-oppføringene som får strøm nå (ekstra grenuttak er ikke med – de trekker ingenting selv). */
export function poweredEntries(power: Power, items: Item[]): Set<string> {
  return new Set(
    pluggedEntries(power, items)
      .map((p) => p.entry)
      .filter((e) => !isStripEntry(e) && feedStatus(power, items, e) === 'ok'),
  );
}

/** Hva en oppføring trekker når den får strøm (kjeler etter styrke, maskiner bare når de er slått på). */
export function entryKw(entry: string, items: Item[]): number {
  const e = socketEntry(entry);
  if (!e) return 0;
  if (e.itemId === null) return e.device.speakers ? (anyPlayerReady(items) ? e.device.kw : 0.01) : e.device.kw; // høyttalerne står på vent til det spilles
  const m = items.find((i) => i.id === e.itemId);
  if (!m || !usable(items, m)) return 0;
  // Maskinmodulen kan endre hvor mye den trekker (turbo, strømsparing, hvilemodus).
  const mod = (kw: number) => Math.round(kw * modulesKwFactor(modulesIn(items, m), machineWaiting(items, m)) * 100) / 100;
  if (m.kettle) return m.kettle.on ? mod(m.kettle.level * KETTLE_KW_PER_LEVEL) : 0;
  if (m.folder) return m.folder.on ? mod(FOLDER_BY_ID[m.typeId]?.kw ?? FOLDER_KW) : 0;
  if (m.maker) return m.maker.on ? mod(MAKER_BY_ID[m.typeId]?.kw ?? 0) : 0;
  if (m.player) return m.player.on ? (DEVICES.find((d) => d.id === m.typeId)?.kw ?? 0) : 0;
  if (m.typeId === CHARGER.id) return chargingIn(items, m.id).length * CHARGE_KW;
  return 0;
}

/** Hvor mange kW boden trekker nå. */
export function totalKw(power: Power, items: Item[]): number {
  let kw = 0;
  for (const e of poweredEntries(power, items)) kw += entryKw(e, items);
  return Math.round(kw * 100) / 100;
}

/**
 * Det boden har som ikke står i noen kontakt: faste apparater, maskiner og (bare til stolpen)
 * ekstra grenuttak. Et grenuttak kan ikke plugges i et annet grenuttak.
 */
export function loosePlugs(power: Power, items: Item[], target: 'main' | 'strip'): string[] {
  const taken = new Set(pluggedEntries(power, items).map((p) => p.entry));
  const fixed = power.devices.filter((d) => !taken.has(d));
  const machines = items
    .filter((i) => DEVICES.some((d) => d.item === i.typeId) && usable(items, i))
    .map((i) => `${i.typeId}:${i.id}`);
  const strips = target === 'main' ? items.filter((i) => isStripType(i.typeId) && usable(items, i)).map((i) => stripEntry(i)) : [];
  return [...fixed, ...[...machines, ...strips].filter((e) => !taken.has(e))];
}

/** Navnet på det som står i en kontakt. Har man flere av samme sort, får de nummer (Kjele 2). */
export function entryName(entry: string, items: Item[]): { emoji: string; image?: string; name: string } {
  const [typeId, id] = entry.split(':');
  const t = ITEM_TYPES[typeId];
  const dev = DEVICES.find((d) => d.id === typeId);
  const emoji = dev?.emoji ?? t?.emoji ?? '🔌';
  const image = t?.image ?? dev?.image;
  const base = dev?.name ?? t?.name ?? typeId;
  if (!id) return { emoji, image, name: base };
  const same = items.filter((i) => i.typeId === typeId).sort((a, b) => a.id - b.id);
  const n = same.findIndex((i) => i.id === Number(id));
  return { emoji, image, name: same.length > 1 && n >= 0 ? `${base} ${n + 1}` : base };
}

/** Fjerner kontakt-oppføringer som peker på gjenstander som ikke finnes lenger. */
export function cleanEntry(entry: string | null, items: Item[]): string | null {
  if (!entry) return null;
  const id = entry.split(':')[1];
  if (id === undefined) return entry;
  return items.some((i) => i.id === Number(id)) ? entry : null;
}

// ---------- Batterier ----------

/** Batteriet som står i batteriplassen på en maskin. */
export function batteryIn(items: Item[], machineId: number): Item | undefined {
  return items.find((i) => i.place === 'cell' && i.boxId === machineId && isBattery(i.typeId));
}

/** Batteriet i batteriplassen til et apparat som henger på boden (klokka, høyttalerne). */
export function deviceBattery(items: Item[], deviceId: string): Item | undefined {
  const x = (BATTERY_DEVICES as readonly string[]).indexOf(deviceId);
  if (x < 0) return undefined;
  return items.find((i) => i.place === 'devcell' && i.x === x && isBattery(i.typeId));
}
/** Har apparatet et batteri med strøm igjen? */
export const deviceBatteryCharged = (items: Item[], deviceId: string) => (deviceBattery(items, deviceId)?.charge ?? 0) > 0.001;

/** Batteriene i en ladestasjon som ikke er fulle. */
export function chargingIn(items: Item[], chargerId: number): Item[] {
  return items.filter((i) => i.place === 'pot_in' && i.boxId === chargerId && isBattery(i.typeId) && (i.charge ?? 0) < capacityOf(i.typeId) - 0.001);
}

/** Hvor mye maskinen trekker når den er slått på (uansett om strømmen kommer fra nettet eller batteriet). */
export function machineKw(m: Item, items: Item[]): number {
  return entryKw(`${m.typeId}:${m.id}`, items);
}

/**
 * Hvor maskinen får strøm fra: nettet (grenuttaket), batteriet i batteriplassen, eller ingenting.
 * `gridDown` = strømbrudd i gata (da hjelper bare batteriet).
 */
export function machineSource(power: Power, items: Item[], m: Item, gridDown = false): 'grid' | 'battery' | null {
  const feed = feedStatus(power, items, `${m.typeId}:${m.id}`);
  if (feed === 'timer-off') return null; // tidsuret har slått av: da står maskinen, også med batteri
  if (!gridDown && feed === 'ok') return 'grid';
  const b = batteryIn(items, m.id);
  return b && (b.charge ?? 0) > 0.001 ? 'battery' : null;
}
