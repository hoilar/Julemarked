// Labserveren for de ansatte: http://localhost:5180 (spillersiden) og /admin (parametere og scenarioer).
// Start: npm run lab:ansatte
// Alt ligger i minnet. Parameterne lagres i lab/ansatte/params.json, så de overlever en omstart.
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HOUR, osloParts } from '../../shared/clock.ts';
import { PRODUCT_BY_ID } from '../../shared/products.ts';
import { SIGN_LABEL, type SignMode } from '../../shared/sign.ts';
import {
  AFTER_LABEL, DEFAULT_STAFF_PARAMS, MODE_LABEL, RELATION_LABEL, TRAITS, TRAIT_IDS, WEEKDAY_SHORT, addRota, addShift, applicantsAt, callBack, cleanParams, removeRota,
  clockText, dayKey, employeesOf, fire, hire, hoursOnDay, ownerCanGoBehind, personOf, presenceAt, relationKind, removeShift,
  report, sendOnBreak, setWage, warn, wageFor, setPlan, emptyPlan, complaints, praise, expectedFor, marketWage, STORE_CHOICES, MACHINE_BY_ID, SKILLS, SKILL_BY_ID, LEVEL_LABEL, LEVEL_STARS, skillLevel, nextLevelAt, sendToCourse, hoursWorked,
  type Plan, type AfterSign, type Person, type ShiftMode, type StaffParams, type TraitId, type StoreChoice, type Standing,
} from '../../shared/staff.ts';
import { STORES, STORE_BY_ID } from '../../shared/shop.ts';
import {
  DEFAULT_LAB_PARAMS, LAB_START, SLICE, advance, stepLab, cleanLabParams, counterUsed, createLab, offersFor, playerOf, programOf, randFor, servingNow, stallOf, temperature, worldFor,
  type Lab, type LabParams,
} from './world.ts';
import { faceFor, portraitSvg, type Face } from './portrait.ts';

const DIR = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(DIR, 'public');
const PARAMS_FILE = join(DIR, 'params.json');
const PORT = Number(process.env.PORT ?? 5180);

// ---------- Parametere ----------

let sp: StaffParams = { ...DEFAULT_STAFF_PARAMS };
let lp: LabParams = { ...DEFAULT_LAB_PARAMS };
if (existsSync(PARAMS_FILE)) {
  try {
    const raw = JSON.parse(readFileSync(PARAMS_FILE, 'utf8'));
    sp = cleanParams(raw.staff);
    lp = cleanLabParams(raw.lab);
  } catch {
    console.warn('Kunne ikke lese params.json – bruker standardverdiene.');
  }
}
const saveParams = () => writeFileSync(PARAMS_FILE, JSON.stringify({ staff: sp, lab: lp }, null, 2));

// ---------- Tilstanden ----------

let lab: Lab = createLab(1, lp, sp);
let auto: { timer: ReturnType<typeof setInterval>; minutesPerSecond: number } | null = null;

/** Lagerverdien (innkjøpspris): bordet, under disken og det som er på vei. */
const stockValue = (l: Lab, ownerId: number) =>
  l.stalls.filter((s) => s.ownerId === ownerId).reduce((sum, s) => sum + s.goods.reduce((a, g) => a + (g.counter + g.under) * (PRODUCT_BY_ID[g.pid]?.wholesale ?? 0), 0), 0) +
  l.deliveries.filter((d) => d.ownerId === ownerId).reduce((sum, d) => sum + d.lines.reduce((a, x) => a + x.qty * (PRODUCT_BY_ID[x.typeId]?.wholesale ?? 0), 0), 0);

// ---------- Visningen for én spiller ----------

function traitView(t: TraitId) {
  return { id: t, name: TRAITS[t].name, good: TRAITS[t].good, text: TRAITS[t].text };
}

function personCard(p: Person, viewer: number | 'admin') {
  const mine = viewer === 'admin' || p.ownerId === viewer;
  return {
    id: p.id,
    name: p.name,
    wage: p.wage,
    expectedWage: p.expectedWage,
    // Ferdighetene står i annonsen (CV), så de er synlige for alle.
    skills: skillsOf(p),
    mood: mine ? Math.round(p.mood) : null,
    face: faceFor(p.mood),
    ownerId: p.ownerId,
    ownerName: p.ownerId === null ? null : playerOf(lab, p.ownerId).name,
    known: (viewer === 'admin' ? p.traits : mine ? p.known : [p.traits[0]]).map(traitView),
    hidden: viewer === 'admin' ? 0 : mine ? p.traits.length - p.known.length : null,
    allTraits: viewer === 'admin' ? p.traits.map((t) => ({ ...traitView(t), known: p.known.includes(t) })) : undefined,
    warnings: mine ? p.warnings : undefined,
    owed: mine ? p.owed : undefined,
    pastOwners: p.pastOwners.map((id) => playerOf(lab, id).name),
  };
}

function graphView(viewer: number | 'admin') {
  const ids = new Set<number>();
  for (const r of lab.staff.relations) {
    ids.add(r.a);
    ids.add(r.b);
  }
  for (const p of lab.staff.people) if (p.ownerId !== null) ids.add(p.id);
  const nodes = [...ids].map((id) => {
    const p = personOf(lab.staff, id)!;
    const t = lab.t;
    const sh = lab.staff.shifts.find((x) => x.employeeId === id && !x.done && x.start <= t && t < x.end && x.leftAt === undefined);
    const pr = sh ? presenceAt(lab.staff, sh.stallId, t) : null;
    return {
      id,
      name: p.name,
      face: faceFor(p.mood),
      ownerId: p.ownerId,
      ownerName: p.ownerId === null ? 'Ledig' : playerOf(lab, p.ownerId).name,
      mine: viewer === 'admin' || p.ownerId === viewer,
      at: pr ? `${stallOf(lab, sh!.stallId).name}${pr.status === 'pause' ? ' (pause)' : pr.status === 'late' ? ' (forsinket)' : ''}` : null,
    };
  });
  const edges = lab.staff.relations.map((r) => ({
    a: r.a,
    b: r.b,
    score: r.score,
    kind: relationKind(r, sp),
    label: RELATION_LABEL[relationKind(r, sp)],
    history: r.history.map((h) => ({ when: `${dayKey(h.t).slice(5)} ${clockText(h.t)}`, delta: h.delta, why: h.why })),
  }));
  return { nodes, edges };
}

function shiftView(id: number) {
  const sh = lab.staff.shifts.find((x) => x.id === id)!;
  const pr = presenceAt(lab.staff, sh.stallId, lab.t);
  const now = pr && pr.shift.id === sh.id ? pr.status : null;
  return {
    id: sh.id,
    employeeId: sh.employeeId,
    name: personOf(lab.staff, sh.employeeId)?.name ?? '?',
    stallId: sh.stallId,
    stall: stallOf(lab, sh.stallId).name,
    day: dayKey(sh.start),
    from: clockText(sh.start),
    to: clockText(sh.end),
    mode: MODE_LABEL[sh.mode],
    after: AFTER_LABEL[sh.after],
    status: sh.done ? 'ferdig' : sh.start > lab.t ? 'planlagt' : now ?? 'pågår',
    fixed: sh.rotaId !== undefined,
    stats: sh.stats,
  };
}

/** Maskinen i boden, programmet, og hvem av dine ansatte som kan den (eller lærer den). */
function machineView(m: { id: string; program: string }, viewer: number) {
  const info = MACHINE_BY_ID[m.id];
  const prog = programOf(m);
  return {
    id: m.id,
    name: info?.name ?? m.id,
    emoji: info?.emoji ?? '⚙️',
    program: prog ? `${prog.name}: ${Object.entries(prog.outputs).map(([k, n]) => `${n} ${PRODUCT_BY_ID[k]?.name ?? k}`).join(', ')} per ${prog.hours} t` : '?',
    who: employeesOf(lab.staff, viewer).map((e) => {
      const level = skillLevel(e, m.id, sp);
      return { id: e.id, name: e.name, level, stars: LEVEL_STARS[level], xp: Math.floor(e.skills[m.id] ?? 0), next: nextLevelAt(level, sp) };
    }),
  };
}

/** Ferdighetene til en person: nivå, stjerner og timer (de med erfaring, sterkest først). */
function skillsOf(p: Person) {
  return Object.entries(p.skills)
    .filter(([, xp]) => xp > 0)
    .map(([id, xp]) => {
      const level = skillLevel(p, id, sp);
      return { id, name: SKILL_BY_ID[id]?.name ?? id, emoji: SKILL_BY_ID[id]?.emoji ?? '⚙️', level, stars: LEVEL_STARS[level], label: LEVEL_LABEL[level], xp: Math.floor(xp), next: nextLevelAt(level, sp) };
    })
    .sort((a, b) => b.xp - a.xp);
}

function stallView(id: number, viewer: number) {
  const st = stallOf(lab, id);
  const pr = presenceAt(lab.staff, st.id, lab.t);
  const serving = servingNow(lab, st);
  const mine = st.ownerId === viewer;
  return {
    id: st.id,
    name: st.name,
    ownerName: playerOf(lab, st.ownerId).name,
    mine,
    sign: st.sign,
    signLabel: SIGN_LABEL[st.sign],
    shows: serving === 'away' ? 'Straks tilbake' : SIGN_LABEL[st.sign],
    serving,
    // Andres boder: du ser bare at det står noen der.
    staff: pr ? (mine ? { employeeId: pr.employee.id, name: pr.employee.name, status: pr.status, until: clockText(pr.shift.end) } : pr.status === 'working' ? { name: 'En ansatt' } : null) : null,
    ownerBehind: st.ownerBehind,
    canGoBehind: ownerCanGoBehind(lab.staff, st.id, lab.t),
    heater: mine ? st.heater : undefined,
    fuseBlown: mine ? st.fuseBlown : undefined,
    machine: mine && st.machine ? machineView(st.machine, viewer) : undefined,
    goods: mine ? st.goods.map((g) => ({ pid: g.pid, name: PRODUCT_BY_ID[g.pid]?.name ?? g.pid, emoji: PRODUCT_BY_ID[g.pid]?.emoji ?? '', counter: g.counter, under: g.under, wholesale: PRODUCT_BY_ID[g.pid]?.wholesale })) : undefined,
    buy: mine ? st.buy : undefined,
    counterUsed: mine ? counterUsed(st) : undefined,
    counterCells: lp.counterCells,
    terminal: st.terminal,
    // Dagens priser i matbutikkene for varene i boden (det spilleren har igjen av lageret).
    prices: mine
      ? Object.fromEntries(st.goods.map((g) => [g.pid, Object.fromEntries(offersFor(lab, viewer).filter((o) => o.typeId === g.pid).map((o) => [o.storeId, { price: o.price, left: o.left }]))]))
      : undefined,
    deliveries: mine
      ? lab.deliveries.filter((d) => d.stallId === st.id).map((d) => ({
          store: STORE_BY_ID[d.storeId]?.name ?? d.storeId,
          arrives: clockText(d.arrives),
          bags: d.bags,
          outside: d.outside,
          what: d.lines.map((l) => `${l.qty} ${PRODUCT_BY_ID[l.typeId]?.name ?? l.typeId}`).join(', '),
        }))
      : undefined,
  };
}

function view(viewer: number) {
  const pl = playerOf(lab, viewer);
  const t = lab.t;
  const parts = osloParts(t);
  return {
    t,
    clock: clockText(t),
    day: dayKey(t),
    dayNo: parts.day,
    temp: temperature(lab, t, lp),
    running: auto?.minutesPerSecond ?? 0,
    seed: lab.seed,
    me: {
      id: pl.id, name: pl.name, bank: pl.bank, purchase: pl.purchase, money: pl.money, seen: clockText(pl.seen), seenDay: dayKey(pl.seen),
      standing: pl.standing, marketWage: Math.round(marketWage(pl.standing, sp)),
    },
    players: lab.players.map((p) => ({ id: p.id, name: p.name })),
    stalls: lab.stalls.map((s) => stallView(s.id, viewer)),
    stores: STORES.map((s) => ({ id: s.id, name: s.name, color: s.color, ink: s.ink })),
    storeChoices: STORE_CHOICES,
    shipping: { standard: worldFor(lab, lp).shipping(false), express: worldFor(lab, lp).shipping(true) },
    // Lønna jobbsøkerne ønsker hos deg (ulik for ulike spillere: omdømme og plassering).
    applicants: applicantsAt(lab.staff, t).map((p) => ({ ...personCard(p, viewer), expectedWage: expectedFor(p, pl.standing, sp), until: `${dayKey(p.listedUntil!).slice(5)} ${clockText(p.listedUntil!)}` })),
    employees: employeesOf(lab.staff, viewer).map((p) => {
      const sh = lab.staff.shifts.find((x) => x.employeeId === p.id && !x.done && x.start <= t && t < x.end && x.leftAt === undefined);
      const pr = sh ? presenceAt(lab.staff, sh.stallId, t) : null;
      const rel = lab.staff.relations
        .filter((r) => r.a === p.id || r.b === p.id)
        .map((r) => ({ other: personOf(lab.staff, r.a === p.id ? r.b : r.a)!, kind: relationKind(r, sp), score: r.score }))
        .sort((x, y) => Math.abs(y.score) - Math.abs(x.score))
        .map((r) => ({ id: r.other.id, name: r.other.name, owner: r.other.ownerId === null ? 'Ledig' : playerOf(lab, r.other.ownerId).name, kind: RELATION_LABEL[r.kind], score: r.score }));
      const last = report(lab.staff, worldFor(lab, lp), viewer, 0, t).filter((r) => r.employeeId === p.id && r.done).slice(-5).reverse();
      return {
        ...personCard(p, viewer),
        now: pr && sh ? { status: pr.status, stall: stallOf(lab, sh.stallId).name, until: clockText(sh.end) } : null,
        hoursToday: hoursOnDay(lab.staff, p.id, dayKey(t)),
        alert: p.alert,
        complaints: complaints(p, t).slice(0, 5),
        praise: praise(p, t).slice(0, 3),
        plan: p.plan ?? emptyPlan(),
        relations: rel,
        hours3d: Math.round(hoursWorked(lab.staff, p, t - 3 * 24 * HOUR, t) * 10) / 10,
        minHours3d: sp.minHours3d,
        // Kursene: salg og maskinene i dine boder (og de den ansatte kan fra før).
        courses: SKILLS.filter((x) => x.id === 'salg' || lab.stalls.some((st) => st.ownerId === viewer && st.machine?.id === x.id) || (p.skills[x.id] ?? 0) > 0).map((x) => {
          const level = skillLevel(p, x.id, sp);
          return { id: x.id, name: x.name, emoji: x.emoji, level, stars: LEVEL_STARS[level], xp: Math.floor(p.skills[x.id] ?? 0), next: nextLevelAt(level, sp) };
        }),
        courseCost: sp.courseCost,
        courseXp: sp.courseXp,
        courseReady: !p.lastCourse || t - p.lastCourse >= sp.courseCooldown * HOUR,
        lastShifts: last.map((r) => `${dayKey(r.start).slice(8)}.: ${r.text.slice(r.text.indexOf('(') )}`),
      };
    }),
    shifts: lab.staff.shifts.filter((s) => s.ownerId === viewer && (!s.done || s.end > t - 24 * HOUR)).map((s) => shiftView(s.id)),
    rotas: lab.staff.rotas.filter((r) => r.ownerId === viewer).map((r) => ({
      id: r.id,
      name: personOf(lab.staff, r.employeeId)?.name ?? '?',
      stall: stallOf(lab, r.stallId).name,
      from: r.from,
      to: r.to,
      days: r.weekdays.length === 7 ? 'Hver dag' : r.weekdays.join(',') === '1,2,3,4,5' ? 'Man–fre' : r.weekdays.map((d) => WEEKDAY_SHORT[d]).join(' '),
      mode: MODE_LABEL[r.mode],
      after: AFTER_LABEL[r.after],
    })),
    report: report(lab.staff, worldFor(lab, lp), viewer, pl.seen, t).map((r) => r.text),
    log: lab.staff.log.filter((l) => l.ownerIds.length === 0 || l.ownerIds.includes(viewer)).slice(-120).reverse()
      .map((l) => ({ when: `${dayKey(l.t).slice(5)} ${clockText(l.t)}`, kind: l.kind, text: l.text, since: l.t >= pl.seen })),
    graph: graphView(viewer),
    limits: { maxShiftHours: sp.maxShiftHours, maxDayHours: sp.maxDayHours },
    modes: MODE_LABEL,
    afters: AFTER_LABEL,
  };
}

function adminView() {
  return {
    t: lab.t,
    clock: `${dayKey(lab.t)} ${clockText(lab.t)}`,
    seed: lab.seed,
    staff: sp,
    lab: lp,
    staffDefaults: DEFAULT_STAFF_PARAMS,
    labDefaults: DEFAULT_LAB_PARAMS,
    people: lab.staff.people.map((p) => personCard(p, 'admin')),
    players: lab.players.map((p) => ({ name: p.name, bank: p.bank, purchase: p.purchase, money: p.money })),
    graph: graphView('admin'),
  };
}

// ---------- Handlinger ----------

/** «2026-12-03» + «08:15» → spilltid. Desember: norsk tid er UTC+1. */
const at = (day: string, hhmm: string) => Date.parse(`${day}T${hhmm}:00+01:00`);

function act(viewer: number, a: Record<string, unknown>): string | null {
  const t = lab.t;
  const n = (k: string) => Number(a[k]);
  const s = (k: string) => String(a[k] ?? '');
  const w = worldFor(lab, lp);
  const rand = randFor(lab);
  const myStall = (id: number) => {
    const st = lab.stalls.find((x) => x.id === id);
    return st && st.ownerId === viewer ? st : null;
  };
  switch (a.type) {
    case 'hire':
      return hire(lab.staff, n('personId'), viewer, t, sp, playerOf(lab, viewer).standing, a.offer === undefined ? undefined : n('offer'));
    case 'fire':
      return fire(lab.staff, w, viewer, n('employeeId'), t, sp, rand);
    case 'course':
      return sendToCourse(lab.staff, w, viewer, n('employeeId'), s('skill'), t, sp);
    case 'warn':
      return warn(lab.staff, viewer, n('employeeId'), t, sp);
    case 'wage':
      return setWage(lab.staff, viewer, n('employeeId'), n('wage'), t, sp);
    case 'break':
      return sendOnBreak(lab.staff, viewer, n('employeeId'), t);
    case 'callback':
      return callBack(lab.staff, viewer, n('employeeId'), t);
    case 'addShift': {
      const days = Math.max(1, Math.min(14, n('days') || 1));
      const errors: string[] = [];
      for (let d = 0; d < days; d++) {
        const day = dayKey(at(s('day'), '12:00') + d * 24 * HOUR);
        const start = at(day, s('from'));
        let end = at(day, s('to'));
        if (end <= start) end += 24 * HOUR; // over midnatt
        const err = addShift(lab.staff, w, viewer, { employeeId: n('employeeId'), stallId: n('stallId'), start, end, mode: s('mode') as ShiftMode, after: s('after') as AfterSign }, sp, t);
        if (err) errors.push(`${day.slice(5)}: ${err}`);
      }
      return errors.length ? errors.join(' ') : null;
    }
    case 'removeShift':
      return removeShift(lab.staff, viewer, n('shiftId'), t);
    case 'addRota': {
      const weekdays = Array.isArray(a.weekdays) ? a.weekdays.map(Number) : [];
      return addRota(lab.staff, w, viewer, { employeeId: n('employeeId'), stallId: n('stallId'), from: s('from'), to: s('to'), mode: s('mode') as ShiftMode, after: s('after') as AfterSign, weekdays }, sp, t);
    }
    case 'removeRota':
      return removeRota(lab.staff, viewer, n('rotaId'), t);
    case 'plan': {
      const plan = a.plan as Plan;
      if (!plan || typeof plan !== 'object') return 'Ugyldig timeplan.';
      const mode = (['sell', 'make', 'both'].includes(String(plan.mode)) ? plan.mode : 'sell') as ShiftMode;
      const after = (plan.after === 'closed' ? 'closed' : 'self') as AfterSign;
      return setPlan(lab.staff, w, viewer, n('employeeId'), { weekdays: (plan.weekdays ?? []).map(Number), cells: (plan.cells ?? []).map(Number), mode, after }, sp, t);
    }
    case 'sign': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      st.sign = s('sign') as SignMode;
      return null;
    }
    case 'behind': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      if (a.on && !ownerCanGoBehind(lab.staff, st.id, t)) return 'Det står en ansatt bak disken. Send den ansatte på pause først.';
      st.ownerBehind = !!a.on;
      return null;
    }
    case 'heater': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      st.heater = !!a.on;
      return null;
    }
    case 'fuse': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      st.fuseBlown = false;
      return null;
    }
    case 'transfer': {
      const pl = playerOf(lab, viewer);
      const amount = Math.round(n('amount'));
      if (!amount) return null;
      if (amount > 0 && pl.bank < amount) return 'Ikke nok på brukskontoen.';
      if (amount < 0 && pl.purchase < -amount) return 'Ikke nok på innkjøpskontoen.';
      pl.bank -= amount;
      pl.purchase += amount;
      return null;
    }
    case 'buyRule': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      const store = (STORE_CHOICES as readonly string[]).includes(s('store')) ? (s('store') as StoreChoice) : 'billigst';
      const rule = { pid: s('pid'), min: Math.max(0, n('min') || 0), batch: Math.max(0, n('batch') || 0), maxPrice: Math.max(0, n('maxPrice') || 0), store };
      if (!PRODUCT_BY_ID[rule.pid] || !st.goods.some((g) => g.pid === rule.pid)) return 'Boden selger ikke den varen.';
      const r = st.buy.rules.find((x) => x.pid === rule.pid);
      if (r) Object.assign(r, rule);
      else st.buy.rules.push(rule);
      return null;
    }
    case 'express': {
      const st = myStall(n('stallId'));
      if (!st) return 'Det er ikke din bod.';
      st.buy.expressWhenEmpty = !!a.on;
      return null;
    }
    case 'standing': {
      // Bare i labben: sett omdømme og plass på topplisten for hånd.
      const pl = playerOf(lab, viewer);
      pl.standing = { reputation: Math.max(0, Math.min(1000, n('reputation') || 0)), rank: Math.max(1, Math.round(n('rank') || 1)) };
      return null;
    }
    case 'seen':
      playerOf(lab, viewer).seen = t;
      return null;
    default:
      return 'Ukjent handling.';
  }
}

// ---------- Scenarioer (admin): hva er hvert trekk verdt? ----------

interface ScenarioRow {
  label: string;
  profit: number;
  sales: number;
  wages: number;
  missing: number;
  broken: number;
  shrink: number;
  purchases: number;
  shipping: number;
  receipt: number;
  stolen: number;
  fees: number;
  leads: number;
  rep: number;
  lateMin: number;
  forgot: number;
  fuses: number;
  leftEarly: number;
  made: number;
}

/**
 * null: ingen ansatt (selvbetjent hele døgnet). 'owner': du selv bak disken i skifttiden. 'visit': du er innom
 * 08:00–08:15 hver dag (fyller bordet og bestiller). Ellers: en ansatt med trekkene.
 */
type ScenarioWho = TraitId[] | null | 'owner' | 'visit';

function runScenario(label: string, traits: ScenarioWho, days: number, seed: number, shift: { from: string; to: string; mode: ShiftMode }, standing: Standing, knowsMachine: boolean): ScenarioRow {
  const l = createLab(seed, lp, sp);
  l.stalls = l.stalls.filter((s) => s.id === 1); // bare én bod, ingen naboer
  l.staff.people = [];
  const st = l.stalls[0];
  const pl = playerOf(l, 1);
  pl.standing = { ...standing };
  pl.purchase = 1_000_000; // et tomt budsjett skal ikke skjule forskjellene mellom trekkene (resultatet tar med alle kontoene)
  const start = pl.bank + pl.purchase + stockValue(l, 1);
  if (traits === 'owner' || traits === 'visit') {
    // Du selv bak disken i skifttiden (rekker `ownerLeadShare` av kundene dine), eller en kort tur hver morgen. Ellers selvbetjent.
    const mins = (x: string) => Number(x.slice(0, 2)) * 60 + Number(x.slice(3, 5));
    const [a, b] = traits === 'visit' ? [8 * 60, 8 * 60 + 15] : [mins(shift.from), mins(shift.to)];
    const inside = (m: number) => (a < b ? m >= a && m < b : m >= a || m < b);
    const n = (days * 24 * HOUR) / SLICE;
    for (let i = 0; i < n; i++) {
      const p = osloParts(l.t);
      st.ownerBehind = inside(p.hour * 60 + p.minute);
      st.sign = st.ownerBehind ? 'open' : 'self';
      stepLab(l, lp, sp);
    }
  } else if (traits) {
    // Kan maskinen: ★ (nivå 1). Ellers nybegynner ved den.
    const skills: Record<string, number> = knowsMachine && st.machine ? { [st.machine.id]: sp.learnHours } : {};
    const wage = wageFor(traits, standing, sp, 0, knowsMachine ? 1 : 0);
    const p: Person = { id: 999, name: 'Test Person', traits, ownerId: 1, listedUntil: null, known: [], wage, expectedWage: wage, wageBias: 0, skills, lastCourse: 0, hiredAt: l.t, mood: sp.moodStart, moodLog: [], alert: 0, alertAt: 0, warnings: 0, hits: {}, owed: 0, pastOwners: [1] };
    l.staff.people.push(p);
    const w = worldFor(l, lp);
    for (let d = 0; d < days; d++) {
      const day = dayKey(LAB_START + d * 24 * HOUR);
      const s0 = at(day, shift.from);
      let e0 = at(day, shift.to);
      if (e0 <= s0) e0 += 24 * HOUR;
      addShift(l.staff, w, 1, { employeeId: 999, stallId: 1, start: s0, end: e0, mode: shift.mode, after: 'self' }, sp, l.t);
    }
    st.sign = 'self';
  } else st.sign = 'self'; // ingen ansatt: selvbetjent hele tiden
  if (traits !== 'owner' && traits !== 'visit') advance(l, days * 24 * 60, lp, sp);
  const end = pl.bank + pl.purchase + stockValue(l, 1);
  const count = (k: string) => l.staff.log.filter((x) => x.kind === k).length;
  const shifts = l.staff.shifts;
  return {
    label,
    profit: end - start,
    sales: pl.money.sales,
    wages: pl.money.wages,
    missing: pl.money.missing,
    broken: pl.money.broken,
    shrink: pl.money.shrink,
    purchases: pl.money.purchases,
    shipping: pl.money.shipping,
    receipt: pl.money.receipt,
    stolen: pl.money.stolen,
    fees: pl.money.fees + pl.money.bipps,
    leads: pl.money.leads,
    rep: pl.standing.reputation,
    lateMin: shifts.reduce((a, s) => a + s.stats.lateMinutes, 0),
    forgot: count('sign'),
    fuses: count('fuse'),
    leftEarly: count('leave'),
    made: shifts.reduce((a, s) => a + s.stats.made, 0),
  };
}

function scenarios(days: number, runs: number, from: string, to: string, mode: ShiftMode, standing: Standing, knowsMachine: boolean) {
  const cases: [string, ScenarioWho][] = [
    ['Selvbetjent hele uka (ingen ser til boden)', null],
    ['Du innom 08:00–08:15 hver dag, ellers selvbetjent', 'visit'],
    [`Du selv ${from}–${to}, ellers selvbetjent`, 'owner'],
    ['Ansatt uten trekk', []],
    ...TRAIT_IDS.map((t): [string, TraitId[]] => [TRAITS[t].name, [t]]),
  ];
  return cases.map(([label, traits]) => {
    const rows = Array.from({ length: runs }, (_, i) => runScenario(label, traits, days, 1000 + i, { from, to, mode }, standing, knowsMachine));
    const avg = (k: keyof ScenarioRow) => Math.round(rows.reduce((a, r) => a + (r[k] as number), 0) / runs);
    return {
      label,
      kind: traits === null ? 'self' : traits === 'owner' ? 'owner' : traits === 'visit' ? 'visit' : 'staff',
      wage: Array.isArray(traits) ? wageFor(traits, standing, sp, 0, knowsMachine ? 1 : 0) : 0,
      fees: avg('fees'), leads: avg('leads'),
      rep: avg('rep'),
      profit: avg('profit'), sales: avg('sales'), wages: avg('wages'), missing: avg('missing'), broken: avg('broken'), shrink: avg('shrink'),
      purchases: avg('purchases'), shipping: avg('shipping'), receipt: avg('receipt'), stolen: avg('stolen'),
      lateMin: avg('lateMin'), forgot: avg('forgot'), fuses: avg('fuses'), leftEarly: avg('leftEarly'), made: avg('made'),
    };
  });
}

// ---------- HTTP ----------

const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

function send(res: ServerResponse, status: number, body: unknown, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

async function body(req: IncomingMessage): Promise<Record<string, unknown>> {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setAuto(minutesPerSecond: number) {
  if (auto) clearInterval(auto.timer);
  auto = null;
  if (minutesPerSecond > 0) auto = { minutesPerSecond, timer: setInterval(() => advance(lab, minutesPerSecond, lp, sp), 1000) };
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://x');
  const path = url.pathname;
  const viewer = Number(url.searchParams.get('as') ?? 1) === 2 ? 2 : 1;
  try {
    if (req.method === 'GET' && (path === '/' || path === '/admin' || /^\/[\w-]+\.(js|css|html)$/.test(path))) {
      const file = path === '/' ? 'index.html' : path === '/admin' ? 'admin.html' : path.slice(1);
      const full = join(PUBLIC, file);
      if (!existsSync(full)) return send(res, 404, 'Finnes ikke', 'text/plain');
      return send(res, 200, readFileSync(full, 'utf8'), TYPES[file.slice(file.lastIndexOf('.'))] ?? 'text/plain');
    }
    const portrait = path.match(/^\/portrait\/(\d+)\.svg$/);
    if (portrait) {
      const p = personOf(lab.staff, Number(portrait[1]));
      const face = (url.searchParams.get('face') as Face) ?? (p ? faceFor(p.mood) : 'noytral');
      return send(res, 200, portraitSvg(p?.name ?? portrait[1], face), 'image/svg+xml');
    }
    if (path === '/api/state') return send(res, 200, view(viewer));
    if (path === '/api/admin') return send(res, 200, adminView());
    if (req.method !== 'POST') return send(res, 404, { error: 'Finnes ikke' });
    const b = await body(req);
    switch (path) {
      case '/api/act': {
        const err = act(viewer, b);
        return send(res, err ? 400 : 200, err ? { error: err } : view(viewer));
      }
      case '/api/advance':
        advance(lab, Math.max(0, Math.min(14 * 24 * 60, Number(b.minutes) || 0)), lp, sp);
        return send(res, 200, view(viewer));
      case '/api/auto':
        setAuto(Math.max(0, Number(b.minutesPerSecond) || 0));
        return send(res, 200, view(viewer));
      case '/api/reset':
        setAuto(0);
        lab = createLab(Math.round(Number(b.seed)) || 1, lp, sp);
        return send(res, 200, { ok: true });
      case '/api/params':
        if (b.staff) sp = cleanParams({ ...sp, ...(b.staff as object) });
        if (b.lab) lp = cleanLabParams({ ...lp, ...(b.lab as object) });
        if (b.defaults) ((sp = { ...DEFAULT_STAFF_PARAMS }), (lp = { ...DEFAULT_LAB_PARAMS }));
        saveParams();
        return send(res, 200, adminView());
      case '/api/scenario': {
        const days = Math.max(1, Math.min(30, Number(b.days) || 7));
        const runs = Math.max(1, Math.min(20, Number(b.runs) || 5));
        const mode = (['sell', 'make', 'both'].includes(String(b.mode)) ? b.mode : 'sell') as ShiftMode;
        const standing = { reputation: Math.max(0, Math.min(1000, Number(b.reputation) || 500)), rank: Math.max(1, Math.round(Number(b.rank) || 5)) };
        const knows = b.knowsMachine !== false;
        return send(res, 200, { rows: scenarios(days, runs, String(b.from || '08:00'), String(b.to || '16:00'), mode, standing, knows), days, runs, standing, knowsMachine: knows, marketWage: Math.round(marketWage(standing, sp)) });
      }
    }
    return send(res, 404, { error: 'Finnes ikke' });
  } catch (e) {
    console.error(e);
    return send(res, 500, { error: String((e as Error).message ?? e) });
  }
}).listen(PORT, () => console.log(`Ansatte-labben: http://localhost:${PORT}  (admin: http://localhost:${PORT}/admin)`));
