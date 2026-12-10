// Labverdenen for de ansatte: to spillere, noen boder, en enkel kundestrøm, banken og matbutikkene. Alt om de
// ansatte ligger i shared/staff.ts. Det denne fila gjør, må spillet (server/game.ts) gjøre selv når modulen flyttes
// inn: implementere StaffWorld og kalle saleFactor/afterSales i salgsløkka og stepStaff når tiden går.
//
// Kundestrømmen er en forenklet utgave av spillets (server/game.ts, salgsløkka): baseDemand × timekurve ×
// betjening × omdømme, Poisson-fordelt per runde på 5 minutter. Pris, pynt, musikk og konkurranse er utelatt.
// Matbutikkene er de ekte (shared/shop.ts: dagens priser, utvalg og lager), med frakt og poser.
import { HOUR, osloParts } from '../../shared/clock.ts';
import { ITEM_TYPES, MAKER_BY_ID, PAYMENT_FEE, PRODUCT_BY_ID, isDecorGood } from '../../shared/products.ts';
import { BIPPS_DAILY, CASH_SHARE, EMPTY_LIMIT, EMPTY_REP_HIT, EMPTY_REP_HIT_SELF, SELF_CROWD, SELF_SHRINK, SERVICE_BOOST, type Serving, type SignMode } from '../../shared/sign.ts';
import { BROWSE_BASE, BROWSE_PER_HOUR, CURIOUS_DISCOUNT, CURIOUS_RATE, CURIOUS_YES, EAGER_MARKUP, EAGER_RATE } from '../../shared/leads.ts';
import { NIGHT_HOUR_CURVE } from '../../shared/dealer.ts';
import { REP_DRIFT, REP_SALE, REP_SALES_HOUR_CAP, START_REPUTATION, reputationCrowd, withRep } from '../../shared/mood.ts';
import { RECIPES } from '../../shared/recipes.ts';
import { SHIPPING, STORES, STORE_BY_ID, arrivesAt, catalog, isRare, packBags } from '../../shared/shop.ts';
import {
  FRAGILE, afterSales, addMade, applicantsAt, dayKey, emptyStaff, makeRate, planPurchase, practice, yieldFor, presenceAt, refreshApplicants, saleFactor, staffLeads,
  staffServing, stepStaff, type BuyList, type Offer, type PurchaseOrder, type StaffParams, type StaffState, type StaffWorld, type Standing,
} from '../../shared/staff.ts';

// ---------- Parametere for labben (ikke for de ansatte) ----------

export interface LabParams {
  demandScale: number; // gang all etterspørsel med dette
  nightDemand: number; // andel av dagsetterspørselen om natta (i spillet selges bare luguberte varer da)
  startBank: number;
  startPurchase: number; // innkjøpskontoen
  counterCells: number; // ruter på bordet (spillet: 31 × 6 i hovedgata, minus det som går tapt i pakkingen)
  ownerLeadShare: number; // når du står bak disken: så stor andel av «dine» kunder (ivrige og interesserte) rekker du
  ownerBrowse: number; // … og kikkerne (1 = med, 0 = uten)
  ownerAutoBuy: number; // 1: når du står bak disken, bestiller labben for deg etter handlelista (som om du brukte Nettbutikk)
  tempMin: number; // dagens temperatur trekkes mellom disse
  tempMax: number;
  fuseDarkFactor: number; // salg etter mørket når sikringen har gått (lysene er av)
  rawCostFactor: number; // råvarene til produksjon koster så mange ganger butikkprisen (betales fra innkjøpskontoen)
  bagTheftChance: number; // per time, per pose som står utenfor en tom bod
  awayRepHit: number; // omdømme per time når skiltet viser «Straks tilbake» på dagtid (forslag til spillet)
  trackReputation: number; // 1: omdømmet endrer seg (salg, tomt bord, fravær, natt-sig). 0: står fast.
}

export const DEFAULT_LAB_PARAMS: LabParams = {
  demandScale: 1,
  nightDemand: 0.15,
  startBank: 5000,
  startPurchase: 3000,
  counterCells: 150,
  ownerLeadShare: 1,
  ownerBrowse: 1,
  ownerAutoBuy: 1,
  tempMin: -12,
  tempMax: 2,
  fuseDarkFactor: 0.6,
  rawCostFactor: 1,
  bagTheftChance: 0.08,
  awayRepHit: 8,
  trackReputation: 1,
};

export function cleanLabParams(raw: unknown): LabParams {
  const out = { ...DEFAULT_LAB_PARAMS };
  if (raw && typeof raw === 'object')
    for (const k of Object.keys(out) as (keyof LabParams)[]) {
      const v = (raw as Record<string, unknown>)[k];
      if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    }
  return out;
}

// ---------- Tilstanden ----------

export interface Money {
  sales: number;
  wages: number;
  purchases: number; // varer (og råvarer til produksjon)
  shipping: number;
  receipt: number; // forsvant fra innkjøpskontoen uten varer (Tvilsom)
  missing: number;
  broken: number; // verdien av knuste varer (innkjøpspris)
  shrink: number; // selvbetjent: tatt uten å betale (innkjøpspris)
  stolen: number; // poser som forsvant utenfor boden (innkjøpspris)
  fees: number; // Bipps-gebyr på kortbetalinger
  bipps: number; // Bipps-terminalen per dag
  leads: number; // salg til «dine» kunder (ivrige, interesserte, kikkere), kr
  courses: number; // kurs for de ansatte
}

export interface Player {
  id: number;
  name: string;
  bank: number;
  purchase: number; // innkjøpskontoen
  money: Money;
  /** Omdømme og plass på topplisten (settes for hånd i labben). */
  standing: Standing;
  /** Sist spilleren «logget inn» (for «Siden sist»). */
  seen: number;
}

export interface Good {
  pid: string;
  counter: number;
  under: number;
}

export interface Delivery {
  id: number;
  ownerId: number;
  stallId: number;
  storeId: string;
  arrives: number;
  lines: { typeId: string; qty: number }[];
  bags: number;
  /** Kommet fram, men ingen i boden: posene står utenfor. */
  outside: boolean;
}

export interface Stall {
  id: number;
  ownerId: number;
  name: string;
  sign: SignMode;
  ownerBehind: boolean;
  heater: boolean;
  fuseBlown: boolean;
  /** Bipps-terminal: kreves for Selvbetjent (25 kr/dag). */
  terminal: boolean;
  goods: Good[];
  /** Maskinen i boden og programmet de ansatte kjører på den (null: ingen produksjon). */
  machine: { id: string; program: string } | null;
  makeProgress: number; // arbeidstimer på neste porsjon
  /** Omdømme fra salg denne timen (tak per time, som i spillet). */
  repHour: { hour: number; gained: number };
  buy: BuyList;
}

export interface Lab {
  t: number;
  seed: number;
  rng: number;
  players: Player[];
  stalls: Stall[];
  staff: StaffState;
  temps: Record<string, number>;
  deliveries: Delivery[];
  /** Kjøpt i matbutikkene: «spiller|avisdag|butikk|vare» → antall (lageret er per spiller per dag). */
  bought: Record<string, number>;
  seq: number;
}

export const LAB_START = Date.parse('2026-12-01T08:00:00+01:00');
export const SLICE = HOUR / 12;

// ---------- Tilfeldige tall (med frø, så samme frø gir samme forløp) ----------

export function randFor(lab: Lab): () => number {
  return () => {
    lab.rng = (lab.rng + 0x6d2b79f5) | 0;
    let x = lab.rng;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function poisson(lambda: number, rand: () => number): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= rand();
  } while (p > L);
  return k - 1;
}

const HOUR_CURVE: Record<number, number> = { 8: 0.5, 9: 0.7, 10: 0.9, 11: 1.0, 12: 1.2, 13: 1.1, 14: 1.0, 15: 1.1, 16: 1.3, 17: 1.4, 18: 1.3, 19: 1.0, 20: 0.7 };

/** Avisdagen (ÅÅÅÅMMDD) som butikkene bruker: byttes kl. 07. */
export function paperDay(t: number): number {
  const p = osloParts(t - 7 * HOUR);
  return p.year * 10000 + p.month * 100 + p.day;
}

// ---------- Oppstart ----------

const good = (pid: string, counter: number, under: number): Good => ({ pid, counter, under });
const rule = (pid: string, min: number, batch: number, maxPrice = 0) => ({ pid, min, batch, maxPrice, store: 'billigst' as const });

export function createLab(seed: number, lp: LabParams, sp: StaffParams): Lab {
  const lab: Lab = {
    t: LAB_START,
    seed,
    rng: seed,
    players: [
      { id: 1, name: 'Du', bank: lp.startBank, purchase: lp.startPurchase, money: freshMoney(), standing: { reputation: 500, rank: 3 }, seen: LAB_START },
      { id: 2, name: 'Naboen', bank: lp.startBank, purchase: lp.startPurchase, money: freshMoney(), standing: { reputation: 650, rank: 1 }, seen: LAB_START },
    ],
    stalls: [
      {
        id: 1, ownerId: 1, name: 'Glitter & Glass', sign: 'closed', ownerBehind: false, heater: false, fuseBlown: false, terminal: true,
        goods: [good('julekule', 0, 80), good('gloggflaske', 0, 20), good('pynt_julekuler', 0, 12)], machine: { id: 'dekormaskin', program: 'julekuler' }, makeProgress: 0, repHour: { hour: -1, gained: 0 },
        buy: { rules: [rule('julekule', 40, 30, 35), rule('gloggflaske', 10, 10, 70)], expressWhenEmpty: false },
      },
      {
        id: 2, ownerId: 1, name: 'Strikkestua', sign: 'closed', ownerBehind: false, heater: true, fuseBlown: false, terminal: true,
        goods: [good('votter', 0, 12), good('nisselue', 0, 25)], machine: { id: 'strikkemaskin', program: 'votter' }, makeProgress: 0, repHour: { hour: -1, gained: 0 },
        buy: { rules: [rule('nisselue', 12, 10, 60)], expressWhenEmpty: false },
      },
      {
        id: 3, ownerId: 2, name: 'Naboens Bakst', sign: 'closed', ownerBehind: false, heater: false, fuseBlown: false, terminal: true,
        goods: [good('krumkake', 0, 60), good('syltetoy', 0, 25)], machine: { id: 'bakemaskin', program: 'krumkaker' }, makeProgress: 0, repHour: { hour: -1, gained: 0 },
        buy: { rules: [rule('syltetoy', 12, 10, 50)], expressWhenEmpty: false },
      },
    ],
    staff: emptyStaff(),
    temps: {},
    deliveries: [],
    bought: {},
    seq: 1,
  };
  // Du har fylt bordene før du gikk (som i spillet).
  for (const st of lab.stalls) refill(st, lp);
  refreshApplicants(lab.staff, lab.t, randFor(lab), sp);
  return lab;
}

function freshMoney(): Money {
  return { sales: 0, wages: 0, purchases: 0, shipping: 0, receipt: 0, missing: 0, broken: 0, shrink: 0, stolen: 0, fees: 0, bipps: 0, leads: 0, courses: 0 };
}

const cellsOf = (pid: string) => {
  const s = ITEM_TYPES[pid]?.size ?? { w: 1, h: 1 };
  return s.w * s.h;
};

/** Ruter brukt på bordet. */
export const counterUsed = (st: Stall) => st.goods.reduce((a, g) => a + g.counter * cellsOf(g.pid), 0);

/**
 * Fyll bordet fra under disken: én og én vare, alltid den det står færrest av, så lenge den får plass.
 * Bordet har `counterCells` ruter (spillet: 31 × 6), og store varer tar mer plass.
 */
export function refill(st: Stall, lp: LabParams) {
  let used = counterUsed(st);
  for (;;) {
    const next = st.goods.filter((g) => g.under > 0 && used + cellsOf(g.pid) <= lp.counterCells).sort((a, b) => a.counter - b.counter)[0];
    if (!next) return;
    next.under--;
    next.counter++;
    used += cellsOf(next.pid);
  }
}

export const playerOf = (lab: Lab, id: number) => lab.players.find((p) => p.id === id)!;
export const stallOf = (lab: Lab, id: number) => lab.stalls.find((s) => s.id === id)!;

export function temperature(lab: Lab, t: number, lp: LabParams): number {
  const key = dayKey(t);
  if (lab.temps[key] === undefined) {
    // Fast per dag (ut fra frøet), litt kaldere om natta.
    let h = lab.seed ^ 0x9e3779b9;
    for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const r = ((h >>> 0) % 10000) / 10000;
    lab.temps[key] = Math.round(lp.tempMin + r * (lp.tempMax - lp.tempMin));
  }
  const hour = osloParts(t).hour;
  return lab.temps[key] - (hour >= 21 || hour < 7 ? 4 : 0);
}

// ---------- Maskinene ----------

/** Programmet på maskinen (bakemaskin, strikkemaskin …) eller oppskriften i kjelen (én porsjon = én time). */
export function programOf(machine: { id: string; program: string }) {
  const maker = MAKER_BY_ID[machine.id];
  if (maker) return maker.programs.find((x) => x.id === machine.program) ?? null;
  const r = RECIPES.find((x) => x.id === machine.program);
  return r ? { id: r.id, name: r.name, inputs: r.inputs, outputs: r.outputs, hours: 1 } : null;
}

/** Råvarene til én porsjon (butikkpris × rawCostFactor). */
const rawCost = (inputs: Record<string, number>, lp: LabParams) =>
  Math.round(Object.entries(inputs).reduce((a, [id, n]) => a + n * ((ITEM_TYPES[id] as { price?: number; wholesale?: number })?.price ?? (ITEM_TYPES[id] as { wholesale?: number })?.wholesale ?? 0), 0) * lp.rawCostFactor);

// ---------- Omdømmet ----------

/** Endre omdømmet (labben: ett omdømme per spiller). Gevinster krymper mot toppen, som i spillet. */
export function changeRep(lab: Lab, lp: LabParams, ownerId: number, delta: number) {
  if (!lp.trackReputation) return;
  const st = playerOf(lab, ownerId).standing;
  st.reputation = Math.round(withRep(st.reputation, delta) * 100) / 100;
}

// ---------- Matbutikkene ----------

const boughtKey = (ownerId: number, day: number, storeId: string, pid: string) => `${ownerId}|${day}|${storeId}|${pid}`;

/** Dagens ferdigvarer i KIWI, REMA og Extra for spilleren (ikke sjeldne varer), med det spilleren har igjen. */
export function offersFor(lab: Lab, ownerId: number): Offer[] {
  const day = paperDay(lab.t);
  const out: Offer[] = [];
  for (const st of STORES)
    for (const it of catalog(1, st.id, day)) {
      if (!PRODUCT_BY_ID[it.typeId] || isRare(it.typeId)) continue;
      const left = it.stock - (lab.bought[boughtKey(ownerId, day, st.id, it.typeId)] ?? 0);
      out.push({ storeId: st.id, typeId: it.typeId, price: it.price, left: Math.max(0, left) });
    }
  return out;
}

const inTransit = (lab: Lab, stallId: number, pid: string) =>
  lab.deliveries.filter((d) => d.stallId === stallId).reduce((a, d) => a + d.lines.filter((l) => l.typeId === pid).reduce((b, l) => b + l.qty, 0), 0);

export function stockOf(lab: Lab, stallId: number, pid: string) {
  const g = stallOf(lab, stallId).goods.find((x) => x.pid === pid);
  return (g ? g.counter + g.under : 0) + inTransit(lab, stallId, pid);
}

function staffLog(lab: Lab, ownerId: number, stallId: number, text: string) {
  lab.staff.log.push({ t: lab.t, kind: 'info', text, ownerIds: [ownerId], stallId });
}

// ---------- StaffWorld for labben ----------

export function worldFor(lab: Lab, lp: LabParams): StaffWorld {
  return {
    stallName: (id) => stallOf(lab, id)?.name ?? `Bod ${id}`,
    stallOwner: (id) => stallOf(lab, id)?.ownerId ?? -1,
    getSign: (id) => stallOf(lab, id).sign,
    setSign: (id, sign) => {
      stallOf(lab, id).sign = sign;
    },
    ownerBehind: (id) => stallOf(lab, id).ownerBehind,
    ownerOut: (id) => {
      stallOf(lab, id).ownerBehind = false;
    },
    temperature: (id) => (stallOf(lab, id) ? temperature(lab, lab.t, lp) : 0),
    heaterOn: (id) => stallOf(lab, id).heater,
    tripFuse: (id) => {
      stallOf(lab, id).fuseBlown = true;
    },
    pay: (ownerId, amount) => {
      const pl = playerOf(lab, ownerId);
      if (pl.bank < amount) return false;
      pl.bank -= amount;
      pl.money.wages += amount;
      return true;
    },
    repHit: (id, amount) => changeRep(lab, lp, stallOf(lab, id).ownerId, -amount),
    charge: (ownerId, amount) => {
      const pl = playerOf(lab, ownerId);
      if (pl.bank < amount) return false;
      pl.bank -= amount;
      pl.money.courses += amount;
      return true;
    },
    standing: (ownerId) => playerOf(lab, ownerId).standing,
    buyList: (id) => stallOf(lab, id).buy,
    stockOf: (id, pid) => stockOf(lab, id, pid),
    offers: (ownerId) => offersFor(lab, ownerId),
    purchaseBalance: (ownerId) => playerOf(lab, ownerId).purchase,
    shipping: (express) => (express ? SHIPPING.express : SHIPPING.standard),
    placeOrder: (ownerId, stallId, order: PurchaseOrder, extra) => {
      const pl = playerOf(lab, ownerId);
      pl.purchase -= order.goods + order.shipping + extra;
      pl.money.purchases += order.goods;
      pl.money.shipping += order.shipping;
      pl.money.receipt += extra;
      const day = paperDay(lab.t);
      for (const l of order.lines) {
        const k = boughtKey(ownerId, day, order.storeId, l.typeId);
        lab.bought[k] = (lab.bought[k] ?? 0) + l.qty;
      }
      const lines = order.lines.map((l) => ({ typeId: l.typeId, qty: l.qty }));
      lab.deliveries.push({ id: lab.seq++, ownerId, stallId, storeId: order.storeId, arrives: arrivesAt(lab.t, order.express), lines, bags: packBags(lines).length, outside: false });
    },
  };
}

/** Hva boden gjør nå. Uten ansatte: eieren bak disken gir Åpent, ellers «Straks tilbake» (away). */
export function servingNow(lab: Lab, st: Stall): Serving {
  // Som i spillet: Selvbetjent krever Bipps-terminal; uten den er boden «Straks tilbake».
  const own: Serving = st.sign === 'closed' ? 'closed' : st.ownerBehind ? 'open' : st.sign === 'self' && st.terminal ? 'self' : 'away';
  return staffServing(st.sign, own, presenceAt(lab.staff, st.id, lab.t));
}

// ---------- Levering ----------

/** Posene kommer fram. Er noen i boden, pakkes de ut under disken; ellers står de utenfor og kan bli stjålet. */
function deliveries(lab: Lab, lp: LabParams, rand: () => number) {
  const wholeHour = lab.t % HOUR === 0;
  for (const d of [...lab.deliveries]) {
    if (d.arrives > lab.t) continue;
    const st = stallOf(lab, d.stallId);
    const someone = st.ownerBehind || presenceAt(lab.staff, st.id, lab.t)?.status === 'working';
    const store = STORE_BY_ID[d.storeId]?.name ?? d.storeId;
    const pl = playerOf(lab, d.ownerId);
    if (someone) {
      for (const l of d.lines) {
        let g = st.goods.find((x) => x.pid === l.typeId);
        if (!g) st.goods.push((g = good(l.typeId, 0, 0)));
        g.under += l.qty;
      }
      lab.deliveries = lab.deliveries.filter((x) => x !== d);
      staffLog(lab, d.ownerId, st.id, `📦 ${d.bags} ${d.bags === 1 ? 'pose' : 'poser'} fra ${store} er pakket ut i ${st.name}${d.outside ? ' (de sto utenfor)' : ''}.`);
      continue;
    }
    if (!d.outside) {
      d.outside = true;
      staffLog(lab, d.ownerId, st.id, `📦 ${d.bags} ${d.bags === 1 ? 'pose' : 'poser'} fra ${store} står utenfor ${st.name}. Ingen er i boden.`);
    }
    // Hver hele time: en pose kan forsvinne.
    if (wholeHour && d.bags > 0 && rand() < Math.min(1, lp.bagTheftChance * d.bags)) {
      const share = 1 / d.bags;
      let value = 0;
      for (const l of d.lines) {
        const gone = Math.ceil(l.qty * share);
        l.qty -= gone;
        value += gone * (PRODUCT_BY_ID[l.typeId]?.wholesale ?? 0);
      }
      d.lines = d.lines.filter((l) => l.qty > 0);
      d.bags--;
      pl.money.stolen += value;
      staffLog(lab, d.ownerId, st.id, `🕵️ En ${store}-pose forsvant fra utenfor ${st.name}.`);
      if (!d.lines.length || d.bags <= 0) lab.deliveries = lab.deliveries.filter((x) => x !== d);
    }
  }
}

// ---------- Tiden går ----------

/** Én runde på 5 minutter: de ansatte, levering, påfylling, produksjon og salg. */
export function stepLab(lab: Lab, lp: LabParams, sp: StaffParams) {
  const rand = randFor(lab);
  const w = worldFor(lab, lp);
  const from = lab.t;
  const to = from + SLICE;
  stepStaff(lab.staff, w, from, to, rand, sp);
  const hour = osloParts(from).hour;
  if (hour === 8 && osloParts(from).minute === 0) refreshApplicants(lab.staff, from, rand, sp);
  deliveries(lab, lp, rand);
  const night = hour >= 21 || hour < 8;
  const share = SLICE / HOUR;

  for (const st of lab.stalls) {
    const pr = presenceAt(lab.staff, st.id, from);
    const working = pr?.status === 'working' ? pr : null;
    const owner = playerOf(lab, st.ownerId);

    // Du bak disken bestiller selv (i spillet: Nettbutikk-appen) etter den samme handlelista, én gang i timen.
    if (st.ownerBehind && !working && lp.ownerAutoBuy && from % HOUR === 0) {
      const plan = planPurchase(st.buy, (pid) => w.stockOf(st.id, pid), w.offers(st.ownerId), w.purchaseBalance(st.ownerId), (x) => w.shipping(x));
      for (const o of plan.orders) w.placeOrder(st.ownerId, st.id, o, 0);
    }

    // Den ansatte (eller eieren) fyller bordet fra under disken.
    if ((working && working.shift.mode !== 'make') || st.ownerBehind) refill(st, lp);

    // Produksjon på bodens maskin (bare ansatte i labben), med programmet fra spillet. Råvarene betales fra
    // innkjøpskontoen når porsjonen er ferdig. En maskin den ansatte ikke kan, går i halv fart mens den læres.
    const program = st.machine && programOf(st.machine);
    if (working && st.machine && program) {
      const rate = makeRate(working.employee, working.shift.mode, sp, st.machine.id);
      if (rate > 0) {
        st.makeProgress += rate * share;
        practice(lab.staff, working, st.machine.id, share * (working.shift.mode === 'both' ? sp.bothMake : 1), from, sp);
      }
      while (st.makeProgress >= program.hours) {
        const cost = rawCost(program.inputs, lp);
        if (owner.purchase < cost) break;
        owner.purchase -= cost;
        owner.money.purchases += cost;
        st.makeProgress -= program.hours;
        // ★★ og ★★★ får mer ut av hver porsjon (en brøkdel rundes opp eller ned tilfeldig).
        const bonus = yieldFor(working.employee, st.machine.id, sp);
        for (const [pid, n] of Object.entries(program.outputs)) {
          const extra = n * bonus;
          const out = n + Math.floor(extra) + (rand() < extra - Math.floor(extra) ? 1 : 0);
          let g = st.goods.find((x) => x.pid === pid);
          if (!g) st.goods.push((g = good(pid, 0, 0)));
          g.under += out;
          addMade(working, out);
        }
      }
    }

    // Omdømmet: «Straks tilbake» på dagtid koster (forslag til spillet; i dag gir det bare tapt salg).
    const serving = servingNow(lab, st);
    if (serving === 'away' && !night) changeRep(lab, lp, st.ownerId, -lp.awayRepHit * share);
    // Åpen bod med (nesten) tomt bord: kundene blir skuffet (som i spillet).
    if ((serving === 'open' || serving === 'self') && !night && st.goods.reduce((a, g) => a + g.counter, 0) <= EMPTY_LIMIT)
      changeRep(lab, lp, st.ownerId, -(serving === 'self' ? EMPTY_REP_HIT_SELF : EMPTY_REP_HIT) * share);

    // Salg.
    if (serving === 'closed' || serving === 'away') continue;
    let mode = serving === 'self' ? SELF_CROWD : SERVICE_BOOST;
    if (serving === 'open' && working) mode *= saleFactor(working.employee, working.shift.mode, hour, sp);
    const curve = night ? (NIGHT_HOUR_CURVE[hour] ?? 0.5) * lp.nightDemand : (HOUR_CURVE[hour] ?? 1);
    const dark = hour >= 16 || hour < 8;
    const lights = st.fuseBlown && dark ? lp.fuseDarkFactor : 1;
    const crowd = reputationCrowd(owner.standing.reputation);
    let sold = 0;
    let revenue = 0;
    let fragileSold = 0;
    let leadRevenue = 0;
    const sell = (g: Good, units: number, price: number) => {
      const n = Math.min(g.counter, units);
      if (n <= 0) return 0;
      g.counter -= n;
      sold += n;
      revenue += n * price;
      if (FRAGILE.has(g.pid)) fragileSold += n;
      return n;
    };
    for (const g of st.goods) {
      const p = PRODUCT_BY_ID[g.pid];
      if (!p || g.counter <= 0) continue;
      // Pynt selges bare når noen står bak disken (som i spillet).
      if (serving === 'self' && isDecorGood(g.pid)) continue;
      const units = sell(g, poisson(p.baseDemand * lp.demandScale * curve * mode * lights * crowd * share, rand), p.basePrice);
      // Selvbetjent: noen tar med seg en til uten å betale.
      if (serving === 'self')
        for (let i = 0; i < units && g.counter > 0; i++)
          if (rand() < SELF_SHRINK) {
            g.counter--;
            owner.money.shrink += p.wholesale;
          }
    }

    // «Dine» kunder (shared/leads.ts), bare på dagtid med noen bak disken: ivrige og interesserte. I spillet
    // trykker du på dem selv; i labben antar vi at du rekker `ownerLeadShare` av dem. Den ansatte tar en
    // andel automatisk (staffLeads): ivrige til vanlig pris, interesserte sier ja sjeldnere.
    if (serving === 'open' && !night) {
      const staffL = working && !st.ownerBehind ? staffLeads(working.employee, working.shift.mode, sp) : null;
      const leadShare = staffL ? staffL.share : st.ownerBehind ? lp.ownerLeadShare : 0;
      const markup = staffL ? 1 : EAGER_MARKUP;
      const yes = staffL ? staffL.curiousYes : CURIOUS_YES;
      if (leadShare > 0)
        for (const g of st.goods) {
          const p = PRODUCT_BY_ID[g.pid];
          if (!p || g.counter <= 0) continue;
          const base = p.baseDemand * lp.demandScale * (HOUR_CURVE[hour] ?? 1) * crowd * lights * leadShare * share;
          const before = revenue;
          sell(g, poisson(base * EAGER_RATE, rand), Math.round(p.basePrice * markup));
          let curious = poisson(base * CURIOUS_RATE, rand);
          let buys = 0;
          while (curious-- > 0) if (rand() < yes) buys++;
          sell(g, buys, Math.round(p.basePrice * CURIOUS_DISCOUNT));
          leadRevenue += revenue - before;
        }
      // Kikkere: bare du (rundt 30 % blir salg når du peker på riktig vare).
      if (!staffL && st.ownerBehind && lp.ownerBrowse) {
        const n = poisson(BROWSE_PER_HOUR * BROWSE_BASE * share, rand);
        for (let i = 0; i < n; i++) {
          const g = st.goods.filter((x) => x.counter > 0)[Math.floor(rand() * st.goods.filter((x) => x.counter > 0).length)];
          if (!g) break;
          const before = revenue;
          sell(g, 1, PRODUCT_BY_ID[g.pid]?.basePrice ?? 0);
          leadRevenue += revenue - before;
        }
      }
    }
    owner.money.leads += leadRevenue;
    let missing = 0;
    if (working && serving === 'open') {
      const res = afterSales(lab.staff, working, { sold, revenue, fragileSold, share }, from, rand, sp);
      missing = res.missing;
      // Knuste varer forsvinner fra bordet (de skjøre først).
      let left = res.broken;
      for (const g of st.goods) {
        if (!FRAGILE.has(g.pid)) continue;
        const k = Math.min(left, g.counter);
        g.counter -= k;
        left -= k;
        owner.money.broken += k * PRODUCT_BY_ID[g.pid].wholesale;
      }
    } else if (working) {
      // Produserer bak: boden er selvbetjent, men salget teller i skiftet.
      working.shift.stats.sold += sold;
      working.shift.stats.revenue += revenue;
    }
    // Betaling: betjent betaler 40 % kontant (uten gebyr), resten med Bipps (1,75 %). Selvbetjent: alt med Bipps.
    const cash = serving === 'open' ? Math.round((revenue - missing) * CASH_SHARE) : 0;
    const fee = Math.round((revenue - missing - cash) * PAYMENT_FEE);
    owner.bank += revenue - missing - fee;
    owner.money.sales += revenue;
    owner.money.missing += missing;
    owner.money.fees += fee;
    // Omdømme fra salg (alle prisene i labben er «greie»), med tak per time og bod som i spillet.
    if (sold) {
      const h = Math.floor(from / HOUR);
      if (st.repHour.hour !== h) st.repHour = { hour: h, gained: 0 };
      const gain = Math.min(sold * REP_SALE, REP_SALES_HOUR_CAP - st.repHour.gained);
      if (gain > 0) {
        st.repHour.gained += gain;
        changeRep(lab, lp, st.ownerId, gain);
      }
    }
  }
  // Kl. 07: Bipps-terminalen koster per dag.
  if (hour === 7 && osloParts(from).minute === 0)
    for (const st of lab.stalls)
      if (st.terminal) {
        const pl = playerOf(lab, st.ownerId);
        pl.bank -= BIPPS_DAILY;
        pl.money.bipps += BIPPS_DAILY;
      }
  // Kl. 04: omdømmet siger litt tilbake mot 500 (REP_DRIFT), som i spillet.
  if (lp.trackReputation && hour === 4 && osloParts(from).minute === 0)
    for (const pl of lab.players) pl.standing.reputation += (START_REPUTATION - pl.standing.reputation) * REP_DRIFT;
  lab.t = to;
}

/** Spol fram så mange minutter (rundet opp til hele runder). */
export function advance(lab: Lab, minutes: number, lp: LabParams, sp: StaffParams) {
  const n = Math.ceil((minutes * 60000) / SLICE);
  for (let i = 0; i < n; i++) stepLab(lab, lp, sp);
}

export { applicantsAt };
