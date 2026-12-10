// Ansatte (konseptet 12.11 og USERPLAN.MD). Ren logikk uten database og nettverk: alt som ligger utenfor de
// ansatte (skiltet, banken, strømmen, været) nås gjennom `StaffWorld`. Labben (lab/ansatte) og spillet
// implementerer hver sin StaffWorld og bruker denne fila uendret.
//
// Reglene:
// - Personene er felles for hele serveren. En person har høyst én arbeidsgiver; to spillere kan aldri ha
//   samme ansatt. Uten arbeidsgiver kan personen stå som jobbsøker på Funnet.no.
// - Én ansatt per bod av gangen, men du kan ha flere ansatte, og de kan jobbe i ulike boder (bytte bod mellom skift).
// - Et skift er høyst 8 timer, og en ansatt jobber høyst 8 timer per dag (regnet på dagen skiftet starter).
// - Skift starter og slutter på hele kvarter.
// - Står den ansatte i boden, kommer du ikke bak disken. Da må du sende den ansatte på pause.
// - Pausen er betalt og flytter ikke skiftet. «Ring tilbake»: den ansatte kommer ved neste hele kvarter.
// - Når skiftet starter, snus skiltet til Åpent. Når det slutter, til Selvbetjent eller Stengt (valgt per skift),
//   med mindre neste skift i samme bod starter med en gang eller du står i boden selv.
// - Bare ett trekk er synlig når du ansetter. Resten oppdager du etter hvert (se `hit`).
// - Relasjonene mellom de ansatte (venner, rivaler) utvikler seg når de jobber samtidig og ved overlevering.
// - Ingen språkmodell: alle tekster er maler.
import { HOUR, osloParts } from './clock.ts';
import { hash01 } from './hash.ts';
import { ITEM_TYPES, KETTLE, MAKERS, PRODUCT_BY_ID } from './products.ts';
import { STORE_BY_ID, arrivesAt } from './shop.ts';
import type { Serving, SignMode } from './sign.ts';

export const QUARTER = HOUR / 4;
const DAY = 24 * HOUR;

// ---------- Parametere (justeres i admin-siden i labben) ----------

export interface StaffParams {
  /** Lengste skift og lengste arbeidsdag (timer). */
  maxShiftHours: number;
  maxDayHours: number;
  /**
   * Markedslønna hos en arbeidsgiver: grunnlønn + omdømme / (delefaktor × (1 + plassering / plasseringsdeler)).
   * Plass 1 på topplisten betaler mest. Positive trekk gjør den ansatte dyrere, negative billigere.
   */
  baseWage: number;
  repDivisor: number;
  rankDivisor: number;
  wagePerGood: number;
  wagePerBad: number;
  /** Ansatte flytter lønnsforventningen så stor andel mot markedslønna hver morgen kl. 07. */
  wageDrift: number;
  /** Lønnstillegg per ferdighetsnivå (stjerne) den ansatte har (andel). */
  wagePerMachine: number;
  /** Jobbsøkere: sjansen for at en kan en maskin (og igjen for to). */
  machineChance: number;
  /** Timer erfaring for å nå nivå ★ (kan), ★★ (dyktig) og ★★★ (mester). */
  learnHours: number;
  proHours: number;
  masterHours: number;
  /** Fart ved en maskin den ansatte ikke kan ennå (☆), og for ★★ og ★★★ (★ = 1). */
  learnRate: number;
  proSpeed: number;
  masterSpeed: number;
  /** Mer ut av hver porsjon for ★★ og ★★★ (andel). */
  proYield: number;
  masterYield: number;
  /** Salg: så mye større andel av «dine» kunder per stjerne. */
  salesLeadPerLevel: number;
  /** Kurs: pris, erfaring (timer) og hvor lenge til neste kurs for samme ansatt (timer). Kurset tar én time. */
  courseCost: number;
  courseXp: number;
  courseCooldown: number;
  /** For få timer: under så mange timer de siste 3 dagene blir den ansatte misfornøyd … */
  minHours3d: number;
  /** … så mye (humør, sjekkes kl. 07). */
  fewHoursMood: number;
  /** Omdømme per time når et skift er bemannet på papiret, men ingen er der (forsinket eller gått hjem). */
  absentRepHit: number;
  /** Jobbsøkere på Funnet: nye per dag, høyst så mange samtidig, og hvor mange dager en annonse står. */
  applicantsPerDay: number;
  applicantsMax: number;
  applicantDays: number;
  /** Hvor godt en ansatt selger mot deg selv (1 = like godt). */
  serviceFactor: number;
  /**
   * Kundene du ellers selger til selv (ivrige og interesserte, shared/leads.ts): så stor andel tar den ansatte
   * automatisk. Ivrige betaler vanlig pris (ikke påslaget de gir deg), interesserte sier ja sjeldnere. Kikkere tar
   * bare du.
   */
  leadShare: number;
  selgerLeadShare: number; // Selger: så mye større andel
  staffCuriousYes: number; // så ofte en interessert kunde sier ja til den ansatte (til deg: CURIOUS_YES)
  /** «Selge og produsere»: andel av salget og andel av produksjonen. */
  bothSell: number;
  bothMake: number;
  /** Ganger et trekk må slå ut før du oppdager det. */
  revealAfter: number;

  // Trekkene
  seinChance: number; // per skift
  seinMinMinutes: number;
  seinMaxMinutes: number;
  glemsomChance: number; // per skiftslutt: glemmer å snu skiltet
  frossenBelow: number; // grader: kaldere enn dette uten varmeovn …
  frossenAfterHours: number; // … så går den ansatte hjem etter så mange timer
  stromslukChance: number; // per time: kokeplate og vannkoker, sikringen går
  tvilsomChance: number; // per time med salg
  tvilsomShare: number; // andel av omsetningen som forsvinner
  uforsiktigChance: number; // per solgt skjør vare: knuser én til
  selgerBoost: number;
  hendigFactor: number; // produksjon ganges med dette
  nattugleBoost: number; // salg 21–08
  morgenfuglBoost: number; // salg før 12

  // Humør (0–100)
  moodStart: number;
  moodPaidShift: number; // + etter et betalt skift
  moodUnpaid: number; // − når lønna ikke kan betales
  moodCold: number; // − per time i kulde uten varmeovn
  moodWarning: number; // − ved advarsel
  lowMood: number; // under dette slår negative trekk oftere ut …
  lowMoodFactor: number; // … så mye oftere
  quitMood: number; // på eller under dette slutter den ansatte
  /** En advarsel ganger sjansen for Tvilsom med dette. */
  warningEffect: number;
  grumbleMood: number; // under dette: «misfornøyd» (varsel til arbeidsgiveren)
  quitWarnMood: number; // under dette: «vurderer å slutte» (varsel). Ingen slutter uten dette varselet først.
  underpaidMood: number; // − humør per skift ved 100 % for lav lønn (10 % for lav = en tidel av dette)
  overpaidMood: number; // + humør per skift når lønna er minst 10 % over forventet

  // Lønnsforventning (står i annonsen)
  wageNoise: number; // forventningen varierer så mye (andel) rundt det trekkene tilsier
  hireTolerance: number; // bud mer enn så mye under forventningen (andel), takkes det nei til

  // Innkjøp (matbutikkene, med frakt)
  pruterDiscount: number; // Pruter godt: så mye billigere (andel)
  glemsomOrderChance: number; // Glemsom: glemmer samlebestillingen ved skiftstart
  tvilsomReceiptShare: number; // Tvilsom: så mye ekstra (andel av varene) forsvinner fra innkjøpskontoen …
  tvilsomReceiptChance: number; // … med denne sjansen per bestilling

  // Relasjoner (poeng −100 til 100)
  friendAt: number; // venner fra så mange poeng
  rivalAt: number; // rivaler fra så mange minuspoeng
  meetChance: number; // per time, per par som jobber samtidig
  colleagueDelta: number; // samme arbeidsgiver: + når de prater
  neighbourDelta: number; // ulike arbeidsgivere: + når de prater over disken
  jealousGap: number; // selger den ene så mye mindre (andel), blir den misunnelig …
  jealousDelta: number; // … og mister så mange poeng
  handoverDelta: number; // + ved overlevering i tide
  lateHandoverDelta: number; // − når neste kommer for sent
  chemistry: number; // personkjemi: fast tillegg per par, mellom −x og +x
  friendMood: number; // + humør per time sammen med en venn
  rivalMood: number; // − humør per time sammen med en rival
}

export const DEFAULT_STAFF_PARAMS: StaffParams = {
  maxShiftHours: 8,
  maxDayHours: 8,
  baseWage: 50,
  repDivisor: 10,
  rankDivisor: 10,
  wageDrift: 0.3,
  wagePerMachine: 0.05,
  machineChance: 0.6,
  learnHours: 16,
  proHours: 60,
  masterHours: 150,
  learnRate: 0.5,
  proSpeed: 1.25,
  masterSpeed: 1.5,
  proYield: 0.1,
  masterYield: 0.2,
  salesLeadPerLevel: 0.1,
  courseCost: 300,
  courseXp: 8,
  courseCooldown: 24,
  minHours3d: 12,
  fewHoursMood: 8,
  absentRepHit: 10,
  wagePerGood: 0.1,
  wagePerBad: 0.05,
  applicantsPerDay: 3,
  applicantsMax: 8,
  applicantDays: 2,
  serviceFactor: 0.9,
  leadShare: 0.5,
  selgerLeadShare: 0.25,
  staffCuriousYes: 0.5,
  bothSell: 0.7,
  bothMake: 0.5,
  revealAfter: 3,

  seinChance: 0.35,
  seinMinMinutes: 45,
  seinMaxMinutes: 120,
  glemsomChance: 0.4,
  frossenBelow: -5,
  frossenAfterHours: 3,
  stromslukChance: 0.08,
  tvilsomChance: 0.2,
  tvilsomShare: 0.15,
  uforsiktigChance: 0.15,
  selgerBoost: 0.25,
  hendigFactor: 2,
  nattugleBoost: 0.4,
  morgenfuglBoost: 0.3,

  moodStart: 70,
  moodPaidShift: 3,
  moodUnpaid: 20,
  moodCold: 4,
  moodWarning: 15,
  lowMood: 35,
  lowMoodFactor: 1.5,
  quitMood: 10,
  warningEffect: 0.5,
  grumbleMood: 45,
  quitWarnMood: 25,
  underpaidMood: 30,
  overpaidMood: 1,

  wageNoise: 0.15,
  hireTolerance: 0.15,

  pruterDiscount: 0.12,
  glemsomOrderChance: 0.3,
  tvilsomReceiptShare: 0.1,
  tvilsomReceiptChance: 0.35,

  friendAt: 20,
  rivalAt: 20,
  meetChance: 0.6,
  colleagueDelta: 4,
  neighbourDelta: 3,
  jealousGap: 0.4,
  jealousDelta: 5,
  handoverDelta: 6,
  lateHandoverDelta: 6,
  chemistry: 4,
  friendMood: 1,
  rivalMood: 2,
};

/** Parametere fra admin-siden: ukjente nøkler og ugyldige tall ignoreres, resten fylles fra standardverdiene. */
export function cleanParams(raw: unknown): StaffParams {
  const out = { ...DEFAULT_STAFF_PARAMS };
  if (raw && typeof raw === 'object')
    for (const k of Object.keys(out) as (keyof StaffParams)[]) {
      const v = (raw as Record<string, unknown>)[k];
      if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    }
  return out;
}

// ---------- Trekkene ----------

export type TraitId = 'sein' | 'glemsom' | 'frossen' | 'stromsluk' | 'tvilsom' | 'uforsiktig' | 'selger' | 'hendig' | 'nattugle' | 'morgenfugl' | 'pruter';

export interface Trait {
  name: string;
  good: boolean;
  /** Det du får vite når trekket er oppdaget. */
  text: string;
}

export const TRAITS: Record<TraitId, Trait> = {
  sein: { name: 'Sein', good: false, text: 'Kommer ofte 1–2 timer for sent. Boden står som den sto til den ansatte kommer.' },
  glemsom: { name: 'Glemsom', good: false, text: 'Glemmer å snu skiltet når skiftet er ferdig (da står det «Straks tilbake»), og glemmer av og til å bestille varer.' },
  frossen: { name: 'Frossen', good: false, text: 'Går hjem tidlig når det er kaldt og det ikke står en varmeovn i boden.' },
  stromsluk: { name: 'Strømsluk', good: false, text: 'Setter på vannkokeren og kokeplata. Av og til går sikringen.' },
  tvilsom: { name: 'Tvilsom', good: false, text: 'Litt av kassa forsvinner, og kvitteringene fra innkjøp stemmer ikke helt. Det synes i skiftrapporten.' },
  uforsiktig: { name: 'Uforsiktig', good: false, text: 'Knuser skjøre varer i farten når de selges.' },
  selger: { name: 'Selger', good: true, text: 'Får kundene til å kjøpe en ting til, og tar seg av flere av kundene som ellers bare kjøper av deg.' },
  hendig: { name: 'Hendig', good: true, text: 'Lager varer dobbelt så fort.' },
  nattugle: { name: 'Nattugle', good: true, text: 'Selger godt om natta (21–08).' },
  morgenfugl: { name: 'Morgenfugl', good: true, text: 'Selger godt før lunsj.' },
  pruter: { name: 'Pruter godt', good: true, text: 'Får varene billigere når det handles inn i matbutikkene.' },
};

export const TRAIT_IDS = Object.keys(TRAITS) as TraitId[];
/** Trekk som ikke kan stå sammen. */
const EXCLUSIVE: [TraitId, TraitId][] = [['nattugle', 'morgenfugl']];

// ---------- Tilstanden ----------

export type ShiftMode = 'sell' | 'make' | 'both';
export type AfterSign = Extract<SignMode, 'self' | 'closed'>;

export const MODE_LABEL: Record<ShiftMode, string> = { sell: 'Bare selge', make: 'Bare produsere', both: 'Selge og produsere' };
export const AFTER_LABEL: Record<AfterSign, string> = { self: 'Selvbetjent', closed: 'Stengt' };

/** En person på serveren: jobbsøker, ansatt eller ingen av delene (men relasjonene og historien består). */
export interface Person {
  id: number;
  name: string;
  traits: TraitId[];
  /** Arbeidsgiveren (spiller-ID), eller null. */
  ownerId: number | null;
  /** Står som jobbsøker på Funnet til da (spilltid), eller null. */
  listedUntil: number | null;
  /** Trekk arbeidsgiveren kjenner til (det første er synlig fra annonsen). Nullstilles ved ny arbeidsgiver. */
  known: TraitId[];
  /** Timelønn (kr). */
  wage: number;
  /** Lønna personen ønsker hos arbeidsgiveren (kr/t). For jobbsøkere regnes den ut per spiller (expectedFor). */
  expectedWage: number;
  /** Personens faste avvik fra markedslønna (−wageNoise til +wageNoise). */
  wageBias: number;
  /**
   * Ferdighetene: timer erfaring per maskin (maskin-ID) og for salg ('salg'). Nivået (☆ ★ ★★ ★★★) regnes ut av
   * timene (skillLevel). Følger personen: står i annonsen som en CV når personen søker ny jobb.
   */
  skills: Record<string, number>;
  /** Siste kurs (spilltid), for å begrense til ett kurs per døgn. */
  lastCourse: number;
  /** Ansatt hos nåværende arbeidsgiver siden (spilltid). */
  hiredAt: number;
  mood: number;
  /** Hvorfor humøret har endret seg (samme årsak samme dag slås sammen), nyeste sist. */
  moodLog: { t: number; day: string; delta: number; why: string }[];
  /** Varslet arbeidsgiveren har fått: 0 ingen, 1 misfornøyd, 2 vurderer å slutte (og når). */
  alert: 0 | 1 | 2;
  alertAt: number;
  warnings: number;
  /** Hvor mange ganger hvert trekk har slått ut hos denne arbeidsgiveren (for å oppdage det). */
  hits: Partial<Record<TraitId, number>>;
  /** Lønn den ansatte har til gode (kunne ikke betales). */
  owed: number;
  /** Arbeidsgivere personen har hatt (spiller-ID-er). */
  pastOwners: number[];
  /** Den faste timeplanen hos arbeidsgiveren (rutenettet i BodApp). Nullstilles ved ny arbeidsgiver. */
  plan?: Plan;
}

/**
 * Fast timeplan for én ansatt: et døgn i kvarter (96 ruter, bod-ID eller 0 = fri) som gjelder de valgte ukedagene.
 * Lagres som faste skift (Rota), ett per sammenhengende blokk.
 */
export interface Plan {
  weekdays: number[];
  cells: number[];
  mode: ShiftMode;
  after: AfterSign;
}

export const PLAN_CELLS = 96;
export const emptyPlan = (): Plan => ({ weekdays: [1, 2, 3, 4, 5, 6, 7], cells: Array(PLAN_CELLS).fill(0), mode: 'sell', after: 'self' });
const cellTime = (i: number) => `${String(Math.floor((i % PLAN_CELLS) / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`;

/** Sammenhengende blokker i planen: [bod, fra rute, til rute (eksklusiv)]. */
export function planBlocks(cells: number[]): { stallId: number; from: number; to: number }[] {
  const out: { stallId: number; from: number; to: number }[] = [];
  for (let i = 0; i < cells.length; i++) {
    if (!cells[i]) continue;
    const last = out[out.length - 1];
    if (last && last.stallId === cells[i] && last.to === i) last.to = i + 1;
    else out.push({ stallId: cells[i], from: i, to: i + 1 });
  }
  return out;
}

export interface ShiftStats {
  sold: number;
  revenue: number;
  broken: number;
  missing: number; // kroner som forsvant fra kassa
  made: number; // produserte enheter
  lateMinutes: number;
  paid: number; // lønn utbetalt for skiftet
  bought: number; // varer kjøpt inn (kr)
  shipping: number; // frakt (kr)
  receipt: number; // forsvant fra innkjøpskontoen uten varer (Tvilsom)
}

export interface Shift {
  id: number;
  employeeId: number;
  ownerId: number;
  stallId: number;
  start: number;
  end: number;
  mode: ShiftMode;
  after: AfterSign;
  /** Satt når skiftet starter: når den ansatte faktisk kommer (senere enn start ved forsinkelse). */
  arrives?: number;
  /** Satt hvis den ansatte går før tiden (frossen, sagt opp, sluttet). */
  leftAt?: number;
  /** Ferdig behandlet (skiltet snudd, lønn betalt). */
  done?: boolean;
  /** Lagt inn fra et fast skift. */
  rotaId?: number;
  /** Sist den ansatte bestilte varer i dette skiftet. */
  lastOrderAt?: number;
  /** Arbeidsgiveren har fått beskjed om at boden står ubemannet i dette skiftet. */
  absentNoted?: boolean;
  stats: ShiftStats;
}

/** Et fast skift: legges inn som vanlige skift av seg selv, `ROTA_DAYS_AHEAD` døgn fram i tid. */
export interface Rota {
  id: number;
  ownerId: number;
  employeeId: number;
  stallId: number;
  from: string; // «08:00»
  to: string; // «16:00» (før `from`: over midnatt)
  mode: ShiftMode;
  after: AfterSign;
  /** Ukedagene: 1 = mandag … 7 = søndag. */
  weekdays: number[];
  /** Dager («2026-12-03») der skiftet er fjernet for hånd eller ikke kunne legges inn (legges ikke inn igjen). */
  skip: string[];
}

export const ROTA_DAYS_AHEAD = 2;
export const WEEKDAY_SHORT = ['', 'Ma', 'Ti', 'On', 'To', 'Fr', 'Lø', 'Sø'];

export interface Pause {
  employeeId: number;
  shiftId: number;
  since: number;
  /** Når den ansatte kommer tilbake (null: ikke ringt ennå). */
  returnAt: number | null;
}

export type RelationKind = 'kjenner' | 'venner' | 'rivaler';
export const RELATION_LABEL: Record<RelationKind, string> = { kjenner: 'Kjenner hverandre', venner: 'Venner', rivaler: 'Rivaler' };

/** Relasjonen mellom to personer (a < b). Gjensidig i denne første utgaven. */
export interface Relation {
  a: number;
  b: number;
  score: number;
  since: number;
  /** De siste hendelsene, nyeste sist. */
  history: { t: number; delta: number; why: string }[];
}

export type LogKind =
  | 'info' | 'hire' | 'fire' | 'quit' | 'late' | 'arrive' | 'sign' | 'leave' | 'fuse' | 'missing'
  | 'broken' | 'reveal' | 'pay' | 'unpaid' | 'pause' | 'warning' | 'relation';

export interface LogEntry {
  t: number;
  kind: LogKind;
  text: string;
  /** Hvem som ser linja (arbeidsgiveren). Tom: alle. */
  ownerIds: number[];
  employeeId?: number;
  stallId?: number;
  amount?: number;
}

export interface StaffState {
  seq: number;
  people: Person[];
  shifts: Shift[];
  rotas: Rota[];
  pauses: Pause[];
  relations: Relation[];
  log: LogEntry[];
  /** Siste dag (Oslo, «2026-12-03») det kom nye jobbsøkere. */
  applicantDay: string;
}

export const emptyStaff = (): StaffState => ({ seq: 1, people: [], shifts: [], rotas: [], pauses: [], relations: [], log: [], applicantDay: '' });

/** Det de ansatte trenger fra verden rundt. Labben og spillet implementerer hver sin. */
export interface StaffWorld {
  stallName(stallId: number): string;
  /** Hvem som eier boden (spiller-ID). */
  stallOwner(stallId: number): number;
  getSign(stallId: number): SignMode;
  setSign(stallId: number, sign: SignMode): void;
  /** Står eieren bak disken? */
  ownerBehind(stallId: number): boolean;
  /** Eieren må ut fra bak disken (den ansatte kommer). */
  ownerOut(stallId: number): void;
  /** Temperaturen ved boden nå (grader). */
  temperature(stallId: number): number;
  heaterOn(stallId: number): boolean;
  /** Sikringen går i boden. */
  tripFuse(stallId: number): void;
  /** Trekk lønn fra spillerens konto. Returnerer false hvis det ikke er dekning (da trekkes ingenting). */
  pay(ownerId: number, amount: number, text: string): boolean;
  /** Trekk omdømme fra boden. */
  repHit(stallId: number, amount: number, why: string): void;
  /** Trekk en utgift fra spillerens brukskonto (kurs). Returnerer false uten dekning. */
  charge(ownerId: number, amount: number, text: string): boolean;

  /** Omdømmet og plassen på topplisten (1 = først) til arbeidsgiveren, for lønnsforventningen. */
  standing(ownerId: number): Standing;

  // Innkjøp (matbutikkene). Ansatte bruker aldri bilen og handler ikke hos Klas Olsen eller Dekoringen.
  /** Handlelista for boden. */
  buyList(stallId: number): BuyList;
  /** Varer i boden: på bordet + under disken + på vei med budet. */
  stockOf(stallId: number, typeId: string): number;
  /** Dagens tilbud i matbutikkene for spilleren (pris og hvor mange spilleren kan kjøpe nå). */
  offers(ownerId: number): Offer[];
  /** Saldoen på innkjøpskontoen. */
  purchaseBalance(ownerId: number): number;
  /** Legg inn en bestilling (betales fra innkjøpskontoen, inkludert frakt og eventuelt `extra`). */
  placeOrder(ownerId: number, stallId: number, order: PurchaseOrder, extra: number): void;
  /** Frakt per bestilling. */
  shipping(express: boolean): number;
}

export interface Standing {
  reputation: number;
  rank: number;
}

export const STORE_CHOICES = ['billigst', 'kiwi', 'rema', 'extra'] as const;
export type StoreChoice = (typeof STORE_CHOICES)[number];

export interface BuyRule {
  pid: string;
  /** Bestill når det er færre enn dette (bordet + under disken + på vei) … */
  min: number;
  /** … så mange om gangen … */
  batch: number;
  /** … til høyst denne prisen per stk (0 = ingen grense). */
  maxPrice: number;
  store: StoreChoice;
}

export interface BuyList {
  rules: BuyRule[];
  /** Ekspress (dyrere frakt) når en vare er helt tom. */
  expressWhenEmpty: boolean;
}

export interface Offer {
  storeId: string;
  typeId: string;
  price: number;
  /** Hvor mange spilleren kan kjøpe nå. */
  left: number;
}

export interface PurchaseOrder {
  storeId: string;
  express: boolean;
  lines: { typeId: string; qty: number; price: number }[];
  goods: number;
  shipping: number;
}

// ---------- Små hjelpere ----------

export const ceilQuarter = (t: number) => Math.ceil(t / QUARTER) * QUARTER;
export const isQuarter = (t: number) => t % QUARTER === 0;
export const dayKey = (t: number) => {
  const p = osloParts(t);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
};
export const clockText = (t: number) => {
  const p = osloParts(t);
  return `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
};
/** Norsk klokkeslett på en dag («2026-12-03», «08:15») → tidspunkt (ms). Tåler sommertid. */
export function osloTime(day: string, hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  let t = Date.parse(`${day}T00:00:00Z`) + (h * 60 + m) * 60000 - HOUR; // vintertid først (UTC+1)
  const p = osloParts(t);
  const diff = h * 60 + m - (p.hour * 60 + p.minute);
  if (diff) t += ((((diff + 720) % 1440) + 1440) % 1440 - 720) * 60000;
  return t;
}
/** Ukedagen for en dag: 1 = mandag … 7 = søndag. */
export const weekdayOf = (day: string) => ((new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7) + 1;
const kr = (n: number) => `${Math.round(n).toLocaleString('nb-NO')} kr`;
const hours = (ms: number) => ms / HOUR;
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

const freshStats = (): ShiftStats => ({ sold: 0, revenue: 0, broken: 0, missing: 0, made: 0, lateMinutes: 0, paid: 0, bought: 0, shipping: 0, receipt: 0 });

export const personOf = (s: StaffState, id: number) => s.people.find((e) => e.id === id);
/** Spillerens ansatte. */
export const employeesOf = (s: StaffState, ownerId: number) => s.people.filter((e) => e.ownerId === ownerId);
/** Jobbsøkerne på Funnet nå (felles for alle spillerne). */
export const applicantsAt = (s: StaffState, t: number) => s.people.filter((e) => e.ownerId === null && e.listedUntil !== null && e.listedUntil > t);
const has = (e: Person, t: TraitId) => e.traits.includes(t);

function log(s: StaffState, t: number, kind: LogKind, text: string, ownerIds: (number | null | undefined)[], extra: Omit<LogEntry, 't' | 'kind' | 'text' | 'ownerIds'> = {}) {
  s.log.push({ t, kind, text, ownerIds: [...new Set(ownerIds.filter((x): x is number => typeof x === 'number'))], ...extra });
}

/** Sjansen for et negativt trekk, justert for humøret. */
function badChance(e: Person, base: number, p: StaffParams) {
  return clamp(base * (e.mood < p.lowMood ? p.lowMoodFactor : 1), 0, 1);
}

/** Trekket slo ut. Etter `revealAfter` ganger vet arbeidsgiveren hva det er. */
export function hit(s: StaffState, e: Person, trait: TraitId, t: number, p: StaffParams) {
  e.hits[trait] = (e.hits[trait] ?? 0) + 1;
  if (e.known.includes(trait) || e.hits[trait]! < p.revealAfter) return;
  e.known.push(trait);
  log(s, t, 'reveal', `🔍 Nå vet du det: ${e.name} er ${TRAITS[trait].name.toLowerCase()}. ${TRAITS[trait].text}`, [e.ownerId], { employeeId: e.id });
}

// ---------- Humøret og varslene ----------

const MOOD_DAYS = 3; // klagene i varslene og på kortet gjelder de siste dagene

/** Endre humøret, med årsak. Varsler arbeidsgiveren når den ansatte blir misfornøyd og når den vurderer å slutte. */
export function moodChange(s: StaffState, e: Person, delta: number, why: string, t: number, p: StaffParams) {
  if (!delta) return;
  e.mood = clamp(e.mood + delta, 0, 100);
  const day = dayKey(t);
  const same = e.moodLog.find((m) => m.day === day && m.why === why);
  if (same) {
    same.delta += delta;
    same.t = t;
  } else e.moodLog.push({ t, day, delta, why });
  if (e.moodLog.length > 30) e.moodLog.shift();
  if (e.ownerId === null) return;
  // Varslene (bare nedover; når humøret er godt igjen, kan de komme på nytt).
  const reasons = complaints(e, t).slice(0, 3).map((c) => c.why).join(', ');
  if (e.mood < p.quitWarnMood && e.alert < 2) {
    e.alert = 2;
    e.alertAt = t;
    log(s, t, 'warning', `⚠️ ${e.name} vurderer å slutte${reasons ? `: ${reasons}` : ''}.`, [e.ownerId], { employeeId: e.id });
  } else if (e.mood < p.grumbleMood && e.alert < 1) {
    e.alert = 1;
    e.alertAt = t;
    log(s, t, 'warning', `😒 ${e.name} er misfornøyd${reasons ? `: ${reasons}` : ''}.`, [e.ownerId], { employeeId: e.id });
  } else if (e.mood >= p.grumbleMood + 10 && e.alert > 0) {
    e.alert = 0;
    log(s, t, 'info', `🙂 ${e.name} er i godt humør igjen.`, [e.ownerId], { employeeId: e.id });
  } else if (e.mood >= p.quitWarnMood + 10 && e.alert === 2) e.alert = 1;
}

/** Det den ansatte er misfornøyd med de siste dagene, verst først. */
export function complaints(e: Person, t: number): { why: string; delta: number }[] {
  const since = t - MOOD_DAYS * DAY;
  const sum = new Map<string, number>();
  for (const m of e.moodLog) if (m.t >= since) sum.set(m.why, (sum.get(m.why) ?? 0) + m.delta);
  return [...sum].filter(([, d]) => d < 0).sort((a, b) => a[1] - b[1]).map(([why, delta]) => ({ why, delta }));
}

/** Det den ansatte er fornøyd med de siste dagene, best først. */
export function praise(e: Person, t: number): { why: string; delta: number }[] {
  const since = t - MOOD_DAYS * DAY;
  const sum = new Map<string, number>();
  for (const m of e.moodLog) if (m.t >= since) sum.set(m.why, (sum.get(m.why) ?? 0) + m.delta);
  return [...sum].filter(([, d]) => d > 0).sort((a, b) => b[1] - a[1]).map(([why, delta]) => ({ why, delta }));
}

/** Lønna mot forventningen, etter hvert skift. */
function wageMood(s: StaffState, e: Person, t: number, p: StaffParams) {
  const gap = (e.expectedWage - e.wage) / e.expectedWage;
  if (gap > 0) moodChange(s, e, -Math.max(1, Math.round(gap * p.underpaidMood)), `synes lønna er for lav (ønsker ${kr(e.expectedWage)}/t)`, t, p);
  else if (gap <= -0.1) moodChange(s, e, p.overpaidMood, 'fornøyd med lønna', t, p);
}

// ---------- Maskiner ----------

/** Maskinene i spillet som ansatte kan produsere med (kjelen og maskinene med programmer). */
export const MACHINES: { id: string; name: string; emoji: string }[] = [
  { id: KETTLE.id, name: 'Kjelen', emoji: KETTLE.emoji },
  ...MAKERS.map((m) => ({ id: m.id, name: m.name, emoji: m.emoji })),
];
export const MACHINE_BY_ID = Object.fromEntries(MACHINES.map((m) => [m.id, m]));

// ---------- Ferdigheter (maskinene og salg) ----------

export const SALES_SKILL = 'salg';
/** Alt en ansatt kan bli flinkere til: salg og hver maskin. */
export const SKILLS: { id: string; name: string; emoji: string }[] = [{ id: SALES_SKILL, name: 'Salg', emoji: '🗣️' }, ...MACHINES];
export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((x) => [x.id, x]));
export const LEVEL_LABEL = ['Nybegynner', 'Kan', 'Dyktig', 'Mester'];
export const LEVEL_STARS = ['☆', '★', '★★', '★★★'];

/** Nivå 0–3 ut fra timene: ☆ nybegynner, ★ kan, ★★ dyktig, ★★★ mester. */
export function skillLevel(e: Person, skillId: string, p: StaffParams): number {
  const xp = e.skills[skillId] ?? 0;
  return xp >= p.masterHours ? 3 : xp >= p.proHours ? 2 : xp >= p.learnHours ? 1 : 0;
}

/** Timer til neste nivå (null på mester). */
export function nextLevelAt(level: number, p: StaffParams): number | null {
  return [p.learnHours, p.proHours, p.masterHours][level] ?? null;
}

/** Summen av stjernene (for lønnsønsket). */
export const totalStars = (e: Person, p: StaffParams) => Object.keys(e.skills).reduce((a, id) => a + skillLevel(e, id, p), 0);

/** Farten ved en maskin: ☆ halv fart, ★ full, ★★ og ★★★ raskere. */
export const speedFor = (level: number, p: StaffParams) => [p.learnRate, 1, p.proSpeed, p.masterSpeed][level] ?? 1;
/** Mer ut av hver porsjon: ★★ og ★★★. */
export const yieldFor = (e: Person, machineId: string, p: StaffParams) => [0, 0, p.proYield, p.masterYield][skillLevel(e, machineId, p)] ?? 0;

/**
 * Arbeidstimer med produksjon per time på skift, ved en bestemt maskin, ut fra nivået ved maskinen.
 */
export function makeRate(e: Person, mode: ShiftMode, p: StaffParams, machineId?: string) {
  const base = mode === 'make' ? 1 : mode === 'both' ? p.bothMake : 0;
  const skill = machineId ? speedFor(skillLevel(e, machineId, p), p) : 1;
  return base * skill * (has(e, 'hendig') ? p.hendigFactor : 1);
}

/** Erfaring: timer ved en maskin eller bak disken (eller på kurs). Gir beskjed når den ansatte når et nytt nivå. */
export function gainXp(s: StaffState, e: Person, skillId: string, hours: number, t: number, p: StaffParams) {
  if (hours <= 0) return;
  const before = skillLevel(e, skillId, p);
  e.skills[skillId] = (e.skills[skillId] ?? 0) + hours;
  const after = skillLevel(e, skillId, p);
  if (after <= before) return;
  const name = (SKILL_BY_ID[skillId]?.name ?? skillId).toLowerCase();
  const text =
    after === 1 ? `🎓 ${e.name} kan nå ${name} og jobber i full fart.`
    : after === 2 ? `🎓 ${e.name} er blitt dyktig på ${name} ${LEVEL_STARS[2]}: raskere og får mer ut av det.`
    : `🏅 ${e.name} er mester på ${name} ${LEVEL_STARS[3]}.`;
  log(s, t, 'info', text, [e.ownerId], { employeeId: e.id });
  moodChange(s, e, 5, `ble flinkere på ${name}`, t, p);
}

/** Tid ved en maskin (labben/spillet kaller dette fra produksjonen). */
export function practice(s: StaffState, pr: StaffPresence, machineId: string, hoursSpent: number, t: number, p: StaffParams) {
  gainXp(s, pr.employee, machineId, hoursSpent, t, p);
}

/**
 * Send den ansatte på kurs (én time, `courseCost` kr, `courseXp` timer erfaring). Er den ansatte på jobb, går
 * den ansatte fra boden i den timen (som en betalt pause) og kommer tilbake av seg selv. Ett kurs per døgn.
 */
export function sendToCourse(s: StaffState, w: StaffWorld, ownerId: number, employeeId: number, skillId: string, t: number, p: StaffParams): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  if (!SKILL_BY_ID[skillId]) return 'Det finnes ikke noe slikt kurs.';
  if (skillLevel(e, skillId, p) >= 3) return `${e.name} er allerede mester.`;
  if (e.lastCourse && t - e.lastCourse < p.courseCooldown * HOUR) {
    const next = e.lastCourse + p.courseCooldown * HOUR;
    return `${e.name} har nettopp vært på kurs. Neste kan tas ${Number(dayKey(next).slice(8))}. des kl. ${clockText(next)}.`;
  }
  if (s.pauses.some((x) => x.employeeId === e.id)) return `${e.name} har pause nå.`;
  if (!w.charge(ownerId, p.courseCost, `Kurs for ${e.name}`)) return `Ikke nok på brukskontoen (kurset koster ${kr(p.courseCost)}).`;
  e.lastCourse = t;
  const back = t + HOUR;
  // På jobb: borte fra boden i en time (en pause som slutter av seg selv).
  const sh = s.shifts.find((x) => x.employeeId === e.id && !x.done && x.start <= t && t < x.end && x.leftAt === undefined && x.arrives !== undefined && x.arrives <= t);
  if (sh) s.pauses.push({ employeeId: e.id, shiftId: sh.id, since: t, returnAt: back });
  const name = SKILL_BY_ID[skillId].name.toLowerCase();
  gainXp(s, e, skillId, p.courseXp, t, p);
  log(s, t, 'info', `📚 ${e.name} er på kurs i ${name} til ${clockText(back)} (${kr(p.courseCost)}).`, [ownerId], { employeeId: e.id, amount: p.courseCost });
  moodChange(s, e, 4, 'fikk gå på kurs', t, p);
  return null;
}

/** Timer den ansatte har jobbet (oppmøte til slutt) hos arbeidsgiveren i tidsrommet. */
export function hoursWorked(s: StaffState, e: Person, from: number, to: number) {
  let ms = 0;
  for (const sh of s.shifts) {
    if (sh.employeeId !== e.id || sh.ownerId !== e.ownerId || sh.arrives === undefined) continue;
    const a = Math.max(from, sh.arrives);
    const b = Math.min(to, sh.leftAt ?? sh.end);
    if (b > a) ms += b - a;
  }
  return hours(ms);
}

// ---------- Jobbsøkere (Funnet.no) ----------

const FIRST = ['Kari', 'Tora', 'Egil', 'Ronja', 'Per', 'Sigrid', 'Ola', 'Hedda', 'Jon', 'Ingrid', 'Knut', 'Mona', 'Arne', 'Lise', 'Odd', 'Siri', 'Trond', 'Ella', 'Bjørn', 'Vilde'];
const LAST = ['Kanel', 'Krumkake', 'Bjelle', 'Riskrem', 'Pepperkake', 'Sukkertøy', 'Lutefisk', 'Hasselnøtt', 'Julestjerne', 'Ingefær', 'Kakao', 'Marsipan', 'Appelsin', 'Lussekatt', 'Oblat', 'Stjerne', 'Tranebær', 'Eplekake', 'Brunost', 'Vaniljekrans'];

/** Markedslønna hos en arbeidsgiver (Lars sin formel): grunnlønn + omdømme / (delefaktor × (1 + plassering / 10)). */
export const marketWage = (st: Standing, p: StaffParams) => p.baseWage + st.reputation / (p.repDivisor * (1 + Math.max(1, st.rank) / p.rankDivisor));

/** Trekkene: positive gjør den ansatte dyrere, negative billigere. */
export function traitFactor(traits: TraitId[], p: StaffParams) {
  const good = traits.filter((t) => TRAITS[t].good).length;
  return 1 + good * p.wagePerGood - (traits.length - good) * p.wagePerBad;
}

export const wageFor = (traits: TraitId[], st: Standing, p: StaffParams, bias = 0, machines = 0) =>
  Math.max(5, Math.round(marketWage(st, p) * traitFactor(traits, p) * (1 + machines * p.wagePerMachine) * (1 + bias)));

/** Lønna personen ønsker hos denne arbeidsgiveren (står i annonsen; ulik for ulike spillere). */
export const expectedFor = (e: Person, st: Standing, p: StaffParams) => wageFor(e.traits, st, p, e.wageBias, totalStars(e, p));

/** Hver morgen: de ansatte flytter forventningen mot markedslønna hos arbeidsgiveren. Går det godt, vil de ha mer. */
export function driftWages(s: StaffState, w: StaffWorld, t: number, p: StaffParams) {
  for (const e of s.people) {
    if (e.ownerId === null) continue;
    const target = expectedFor(e, w.standing(e.ownerId), p);
    const next = Math.round(e.expectedWage + (target - e.expectedWage) * p.wageDrift);
    if (next >= e.expectedWage + 3)
      log(s, t, 'info', `📈 ${e.name} ser hva hen er verdt og ønsker nå ${kr(next)}/t (har ${kr(e.wage)}/t).`, [e.ownerId], { employeeId: e.id });
    e.expectedWage = next;
    // For få timer: har den ansatte vært ansatt i minst 3 dager, men jobbet lite, blir hen misfornøyd.
    if (t - e.hiredAt >= 3 * DAY) {
      const worked = hoursWorked(s, e, t - 3 * DAY, t);
      if (worked < p.minHours3d) moodChange(s, e, -p.fewHoursMood, `får for få timer (${Math.round(worked)} t de siste 3 dagene)`, t, p);
    }
  }
}

/** En ny person som søker jobb: 1–3 trekk, og det første er synlig i annonsen. Navnet er unikt på serveren. */
export function makeApplicant(s: StaffState, t: number, rand: () => number, p: StaffParams): Person {
  const pick = <T,>(xs: readonly T[]) => xs[Math.floor(rand() * xs.length)];
  const n = 1 + Math.floor(rand() * 3);
  const traits: TraitId[] = [];
  while (traits.length < n) {
    const c = pick(TRAIT_IDS);
    if (traits.includes(c) || EXCLUSIVE.some(([a, b]) => (c === a && traits.includes(b)) || (c === b && traits.includes(a)))) continue;
    traits.push(c);
  }
  const taken = new Set(s.people.map((x) => x.name));
  let name = `${pick(FIRST)} ${pick(LAST)}`;
  for (let i = 0; taken.has(name) && i < 50; i++) name = `${pick(FIRST)} ${pick(LAST)}`;
  if (taken.has(name)) name = `${name} ${s.seq}`;
  // Forventningen følger trekkene, med støy: den er et hint om de skjulte trekkene, ikke en fasit. Selve tallet
  // regnes ut per spiller (expectedFor); dette er bare utgangspunktet ved et middels omdømme.
  const wageBias = (rand() * 2 - 1) * p.wageNoise;
  // Ferdigheter (synlige i annonsen): 0–2 maskiner på ★ eller ★★, og litt salgserfaring.
  const skills: Record<string, number> = { [SALES_SKILL]: Math.round(rand() * p.proHours) };
  for (let k = 0; k < 2 && rand() < p.machineChance; k++) {
    const m = pick(MACHINES).id;
    skills[m] = Math.round(p.learnHours + rand() * (p.proHours - p.learnHours) * 1.3);
  }
  const person = { traits, skills, wageBias } as Person;
  const expectedWage = wageFor(traits, { reputation: 500, rank: 5 }, p, wageBias, totalStars(person, p));
  return {
    id: s.seq++,
    name,
    traits,
    ownerId: null,
    listedUntil: t + p.applicantDays * DAY,
    known: [traits[0]],
    wage: expectedWage,
    expectedWage,
    wageBias,
    skills,
    lastCourse: 0,
    hiredAt: 0,
    mood: p.moodStart,
    moodLog: [],
    alert: 0,
    alertAt: 0,
    warnings: 0,
    hits: {},
    owed: 0,
    pastOwners: [],
  };
}

/** Én gang per dag: nye jobbsøkere (felles for hele serveren). Utløpte annonser forsvinner av seg selv. */
export function refreshApplicants(s: StaffState, t: number, rand: () => number, p: StaffParams) {
  const day = dayKey(t);
  if (s.applicantDay === day) return;
  s.applicantDay = day;
  const room = Math.max(0, p.applicantsMax - applicantsAt(s, t).length);
  for (let i = 0; i < Math.min(p.applicantsPerDay, room); i++) s.people.push(makeApplicant(s, t, rand, p));
}

/**
 * Ansett en jobbsøker for `offer` kr/t (standard: det personen ønsker). Første spiller som ansetter, får personen;
 * annonsen er borte for de andre. Er budet for lavt, takker personen nei. Litt under: ja, men blir sur etter hvert.
 */
export function hire(s: StaffState, personId: number, ownerId: number, t: number, p: StaffParams, standing: Standing, offer?: number): string | null {
  const e = personOf(s, personId);
  if (!e || e.ownerId !== null || e.listedUntil === null || e.listedUntil <= t) return 'Annonsen er borte. Noen andre kan ha ansatt personen.';
  const expected = expectedFor(e, standing, p);
  const wage = offer === undefined || !Number.isFinite(offer) ? expected : Math.round(offer);
  if (wage < expected * (1 - p.hireTolerance)) return `${e.name} takker nei til ${kr(wage)}/t. Ønsker ${kr(expected)}/t.`;
  e.expectedWage = expected;
  e.wage = wage;
  e.mood = p.moodStart;
  e.moodLog = [];
  e.alert = 0;
  e.plan = undefined;
  e.hiredAt = t;
  e.ownerId = ownerId;
  e.listedUntil = null;
  e.known = [e.traits[0]];
  e.hits = {};
  e.warnings = 0;
  if (!e.pastOwners.includes(ownerId)) e.pastOwners.push(ownerId);
  log(s, t, 'hire', `🤝 ${e.name} er ansatt for ${kr(e.wage)} timen.`, [ownerId], { employeeId: e.id });
  return null;
}

// ---------- Vaktplanen ----------

/** Timer den ansatte allerede har på dagen (utenom skiftet `exceptId`). */
export function hoursOnDay(s: StaffState, employeeId: number, day: string, exceptId = 0) {
  let ms = 0;
  for (const sh of s.shifts) if (sh.employeeId === employeeId && sh.id !== exceptId && dayKey(sh.start) === day) ms += (sh.leftAt ?? sh.end) - sh.start;
  return hours(ms);
}

const overlaps = (a: { start: number; end: number }, b: { start: number; end: number }) => a.start < b.end && b.start < a.end;

export type ShiftInput = Pick<Shift, 'employeeId' | 'stallId' | 'start' | 'end' | 'mode' | 'after'>;

export function validateShift(s: StaffState, w: Pick<StaffWorld, 'stallOwner'>, ownerId: number, sh: ShiftInput, p: StaffParams, now: number): string | null {
  const e = personOf(s, sh.employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  if (w.stallOwner(sh.stallId) !== ownerId) return 'Det er ikke din bod.';
  if (!isQuarter(sh.start) || !isQuarter(sh.end)) return 'Skiftet må starte og slutte på et helt kvarter.';
  if (sh.end <= sh.start) return 'Skiftet må slutte etter at det starter.';
  if (sh.start < now) return 'Skiftet kan ikke starte før nå.';
  if (hours(sh.end - sh.start) > p.maxShiftHours) return `Et skift kan være høyst ${p.maxShiftHours} timer.`;
  if (hoursOnDay(s, e.id, dayKey(sh.start)) + hours(sh.end - sh.start) > p.maxDayHours) return `${e.name} kan jobbe høyst ${p.maxDayHours} timer per dag.`;
  for (const o of s.shifts) {
    if (o.done) continue;
    if (o.employeeId === e.id && overlaps(o, sh)) return `${e.name} har allerede et skift da.`;
    if (o.stallId === sh.stallId && overlaps(o, sh)) return 'Det står allerede en ansatt i boden da.';
  }
  return null;
}

export function addShift(s: StaffState, w: Pick<StaffWorld, 'stallOwner'>, ownerId: number, sh: ShiftInput, p: StaffParams, now: number): string | null {
  const err = validateShift(s, w, ownerId, sh, p, now);
  if (err) return err;
  s.shifts.push({ ...sh, ownerId, id: s.seq++, stats: freshStats() });
  s.shifts.sort((a, b) => a.start - b.start);
  return null;
}

/** Fjerner et skift som ikke har startet. Er det fra et fast skift, gjelder det bare den dagen. */
export function removeShift(s: StaffState, ownerId: number, shiftId: number, now: number): string | null {
  const sh = s.shifts.find((x) => x.id === shiftId && x.ownerId === ownerId);
  if (!sh) return 'Finner ikke skiftet.';
  if (sh.start <= now) return 'Skiftet har allerede startet.';
  s.shifts = s.shifts.filter((x) => x !== sh);
  const r = s.rotas.find((x) => x.id === sh.rotaId);
  if (r) r.skip.push(dayKey(sh.start));
  return null;
}

// ---------- Faste skift ----------

const HHMM = /^([01]\d|2[0-3]):(00|15|30|45)$/;

export type RotaInput = Pick<Rota, 'employeeId' | 'stallId' | 'from' | 'to' | 'mode' | 'after' | 'weekdays'>;

export function addRota(s: StaffState, w: StaffWorld, ownerId: number, r: RotaInput, p: StaffParams, now: number): string | null {
  const e = personOf(s, r.employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  if (w.stallOwner(r.stallId) !== ownerId) return 'Det er ikke din bod.';
  if (!HHMM.test(r.from) || !HHMM.test(r.to)) return 'Skiftet må starte og slutte på et helt kvarter.';
  const mins = (x: string) => Number(x.slice(0, 2)) * 60 + Number(x.slice(3));
  const len = (mins(r.to) - mins(r.from) + 1440) % 1440;
  if (len === 0) return 'Skiftet må slutte etter at det starter.';
  if (len > p.maxShiftHours * 60) return `Et skift kan være høyst ${p.maxShiftHours} timer.`;
  const weekdays = [...new Set(r.weekdays)].filter((d) => d >= 1 && d <= 7).sort();
  if (!weekdays.length) return 'Velg minst én ukedag.';
  const rota: Rota = { ...r, weekdays, id: s.seq++, ownerId, skip: [] };
  s.rotas.push(rota);
  log(s, now, 'info', `🔁 Fast skift: ${e.name} i ${w.stallName(r.stallId)} ${r.from}–${r.to} (${weekdays.map((d) => WEEKDAY_SHORT[d]).join(' ')}).`, [ownerId], { employeeId: e.id });
  fillRotas(s, w, now, p);
  return null;
}

/**
 * Lagre timeplanen for en ansatt: sjekker 8-timersgrensen og at ingen av dine andre ansatte står i samme bod samtidig
 * (de samme ukedagene), og erstatter den ansattes faste skift med blokkene i planen.
 */
export function setPlan(s: StaffState, w: StaffWorld, ownerId: number, employeeId: number, plan: Plan, p: StaffParams, now: number): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  if (!Array.isArray(plan.cells) || plan.cells.length !== PLAN_CELLS) return 'Ugyldig timeplan.';
  const cells = plan.cells.map((c) => (Number.isInteger(c) && c > 0 ? c : 0));
  for (const id of new Set(cells.filter(Boolean))) if (w.stallOwner(id) !== ownerId) return 'Det er ikke din bod.';
  const weekdays = [...new Set(plan.weekdays)].filter((d) => d >= 1 && d <= 7).sort();
  const quarters = cells.filter(Boolean).length;
  if (quarters / 4 > p.maxDayHours) return `${e.name} kan jobbe høyst ${p.maxDayHours} timer per dag (planen har ${quarters / 4}).`;
  if (quarters && !weekdays.length) return 'Velg minst én ukedag.';
  for (const o of employeesOf(s, ownerId)) {
    if (o.id === e.id || !o.plan || !o.plan.weekdays.some((d) => weekdays.includes(d))) continue;
    const i = cells.findIndex((c, k) => c && o.plan!.cells[k] === c);
    if (i >= 0) return `Krasjer med ${o.name} i ${w.stallName(cells[i])} kl. ${cellTime(i)}. Én ansatt per bod av gangen.`;
  }
  for (const r of s.rotas.filter((x) => x.employeeId === e.id)) removeRota(s, ownerId, r.id, now);
  e.plan = { weekdays, cells, mode: plan.mode, after: plan.after };
  for (const b of planBlocks(cells))
    s.rotas.push({ id: s.seq++, ownerId, employeeId: e.id, stallId: b.stallId, from: cellTime(b.from), to: cellTime(b.to), mode: plan.mode, after: plan.after, weekdays, skip: [] });
  const total = quarters / 4;
  log(s, now, 'info', total ? `🗓️ Ny timeplan for ${e.name}: ${total} t (${weekdays.map((d) => WEEKDAY_SHORT[d]).join(' ')}).` : `🗓️ ${e.name} har ingen fast timeplan lenger.`, [ownerId], { employeeId: e.id });
  fillRotas(s, w, now, p);
  return null;
}

/** Fjerner et fast skift og de kommende skiftene det har lagt inn (et skift som pågår, fullføres). */
export function removeRota(s: StaffState, ownerId: number, rotaId: number, now: number): string | null {
  const r = s.rotas.find((x) => x.id === rotaId && x.ownerId === ownerId);
  if (!r) return 'Finner ikke det faste skiftet.';
  s.rotas = s.rotas.filter((x) => x !== r);
  s.shifts = s.shifts.filter((x) => !(x.rotaId === r.id && x.start > now));
  return null;
}

/**
 * Legger inn skiftene fra de faste skiftene for i dag og `ROTA_DAYS_AHEAD` døgn fram. Et skift som kolliderer
 * med noe annet (eller bryter 8-timersgrensen), legges ikke inn; arbeidsgiveren får beskjed én gang.
 */
export function fillRotas(s: StaffState, w: StaffWorld, now: number, p: StaffParams) {
  for (const r of s.rotas) {
    for (let d = 0; d <= ROTA_DAYS_AHEAD; d++) {
      const day = dayKey(now + d * DAY);
      if (!r.weekdays.includes(weekdayOf(day)) || r.skip.includes(day)) continue;
      if (s.shifts.some((x) => x.rotaId === r.id && dayKey(x.start) === day)) continue;
      const start = osloTime(day, r.from);
      let end = osloTime(day, r.to);
      if (end <= start) end = osloTime(dayKey(start + DAY), r.to);
      if (start < now) continue;
      const input: ShiftInput = { employeeId: r.employeeId, stallId: r.stallId, start, end, mode: r.mode, after: r.after };
      const err = validateShift(s, w, r.ownerId, input, p, now);
      if (err) {
        r.skip.push(day);
        log(s, now, 'info', `🔁 Det faste skiftet ${day.slice(8)}.${day.slice(5, 7)} ${r.from}–${r.to} ble ikke lagt inn: ${err}`, [r.ownerId], { employeeId: r.employeeId });
        continue;
      }
      s.shifts.push({ ...input, ownerId: r.ownerId, id: s.seq++, rotaId: r.id, stats: freshStats() });
    }
    // Gamle hoppe-over-dager trengs ikke lenger.
    const today = dayKey(now);
    r.skip = r.skip.filter((x) => x >= today);
  }
  s.shifts.sort((a, b) => a.start - b.start);
}

// ---------- Hvem står i boden ----------

export type StaffStatus = 'working' | 'late' | 'pause';

export interface StaffPresence {
  shift: Shift;
  employee: Person;
  status: StaffStatus;
}

/** Skiftet som pågår i boden nå (startet, ikke ferdig, og den ansatte har ikke gått). */
export function currentShift(s: StaffState, stallId: number, t: number): Shift | undefined {
  return s.shifts.find((sh) => sh.stallId === stallId && !sh.done && sh.start <= t && t < sh.end && !(sh.leftAt !== undefined && sh.leftAt <= t));
}

export function presenceAt(s: StaffState, stallId: number, t: number): StaffPresence | null {
  const shift = currentShift(s, stallId, t);
  if (!shift || shift.arrives === undefined) return null;
  const employee = personOf(s, shift.employeeId);
  if (!employee) return null;
  if (t < shift.arrives) return { shift, employee, status: 'late' };
  const pause = s.pauses.find((x) => x.shiftId === shift.id);
  if (pause && (pause.returnAt === null || t < pause.returnAt)) return { shift, employee, status: 'pause' };
  return { shift, employee, status: 'working' };
}

/** Du kommer ikke bak disken når en ansatt står der. */
export const ownerCanGoBehind = (s: StaffState, stallId: number, t: number) => presenceAt(s, stallId, t)?.status !== 'working';

/**
 * Hva boden gjør nå, med de ansatte. `ownerServing` er det boden ville gjort uten dem (spillets servingOf).
 * Står den ansatte og produserer, er boden selvbetjent foran disken.
 */
export function staffServing(sign: SignMode, ownerServing: Serving, presence: StaffPresence | null): Serving {
  if (sign === 'closed') return 'closed';
  if (presence?.status === 'working') return presence.shift.mode === 'make' ? 'self' : 'open';
  return ownerServing;
}

// ---------- Pause ----------

export function sendOnBreak(s: StaffState, ownerId: number, employeeId: number, t: number): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  const sh = s.shifts.find((x) => x.employeeId === employeeId && !x.done && x.start <= t && t < x.end && x.leftAt === undefined);
  if (!sh) return `${e.name} er ikke på jobb nå.`;
  const pr = presenceAt(s, sh.stallId, t);
  if (pr?.status === 'late') return `${e.name} har ikke kommet ennå.`;
  if (pr?.status === 'pause') return `${e.name} har allerede pause.`;
  s.pauses.push({ employeeId, shiftId: sh.id, since: t, returnAt: null });
  log(s, t, 'pause', `☕ ${e.name} gikk på pause.`, [ownerId], { employeeId, stallId: sh.stallId });
  return null;
}

/** Ring den ansatte tilbake: kommer ved neste hele kvarter. */
export function callBack(s: StaffState, ownerId: number, employeeId: number, t: number): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  const pause = s.pauses.find((x) => x.employeeId === employeeId && x.returnAt === null);
  if (!pause) return `${e.name} har ikke pause.`;
  pause.returnAt = ceilQuarter(t);
  log(s, t, 'pause', `📞 Du ringte ${e.name}, som er tilbake ${clockText(pause.returnAt)}.`, [ownerId], { employeeId });
  return null;
}

// ---------- Lønn, advarsel og oppsigelse ----------

export function setWage(s: StaffState, ownerId: number, employeeId: number, wage: number, t: number, p: StaffParams): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  if (!Number.isFinite(wage) || wage < 0) return 'Ugyldig lønn.';
  const before = e.wage;
  e.wage = Math.round(wage);
  log(s, t, 'info', `💰 ${e.name} har nå ${kr(e.wage)} timen (før ${kr(before)}).`, [ownerId], { employeeId });
  // Lønnsøkning gir godt humør med en gang, lønnskutt dårlig (1 humør per krone, høyst 20). Senere teller
  // lønna mot forventningen etter hvert skift (wageMood).
  const d = clamp(e.wage - before, -20, 20);
  moodChange(s, e, d, d > 0 ? 'fikk lønnsøkning' : 'fikk lønnskutt', t, p);
  return null;
}

export function warn(s: StaffState, ownerId: number, employeeId: number, t: number, p: StaffParams): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  e.warnings++;
  log(s, t, 'warning', `📝 ${e.name} fikk en advarsel (nr. ${e.warnings}).`, [ownerId], { employeeId });
  moodChange(s, e, -p.moodWarning, 'fikk advarsel', t, p);
  return null;
}

/** Den ansatte går nå (sagt opp eller sluttet): pågående skift avsluttes, kommende fjernes, og personen søker ny jobb. */
function leave(s: StaffState, w: StaffWorld, e: Person, t: number, p: StaffParams, rand: () => number) {
  e.ownerId = null; // først, så endShift under ikke tror at den ansatte slutter en gang til
  for (const sh of s.shifts)
    if (sh.employeeId === e.id && !sh.done && sh.start <= t && sh.leftAt === undefined) {
      sh.leftAt = t;
      endShift(s, w, sh, t, p, rand);
    }
  s.shifts = s.shifts.filter((sh) => !(sh.employeeId === e.id && sh.start > t));
  s.rotas = s.rotas.filter((r) => r.employeeId !== e.id);
  e.plan = undefined;
  s.pauses = s.pauses.filter((x) => x.employeeId !== e.id);
  e.owed = 0;
  e.listedUntil = t + p.applicantDays * DAY; // tilbake på Funnet, med de samme trekkene
}

export function fire(s: StaffState, w: StaffWorld, ownerId: number, employeeId: number, t: number, p: StaffParams, rand: () => number): string | null {
  const e = personOf(s, employeeId);
  if (!e || e.ownerId !== ownerId) return 'Det er ikke din ansatt.';
  log(s, t, 'fire', `📦 Du sa opp ${e.name}.`, [ownerId], { employeeId });
  leave(s, w, e, t, p, rand);
  moodChange(s, e, -20, 'ble sagt opp', t, p);
  return null;
}

// ---------- Salg og produksjon (kalles fra salgsløkka) ----------

/**
 * Kundene du ellers selger til selv: så stor andel tar den ansatte (0–1), og hvor ofte de interesserte sier ja.
 * Bare når den ansatte selger (ikke «Bare produsere»).
 */
export function staffLeads(e: Person, mode: ShiftMode, p: StaffParams): { share: number; curiousYes: number } {
  if (mode === 'make') return { share: 0, curiousYes: 0 };
  const sales = skillLevel(e, SALES_SKILL, p) * p.salesLeadPerLevel;
  const share = Math.min(1, p.leadShare + sales + (has(e, 'selger') ? p.selgerLeadShare : 0)) * (mode === 'both' ? p.bothSell : 1);
  return { share, curiousYes: p.staffCuriousYes };
}

/** Varer Uforsiktig kan knuse. */
export const FRAGILE: ReadonlySet<string> = new Set(['julekule', 'antikk_julekule', 'gloggflaske']);

/** Hvor mye boden selger med den ansatte bak disken, mot deg selv (1 = like mye). */
export function saleFactor(e: Person, mode: ShiftMode, hour: number, p: StaffParams) {
  let f = p.serviceFactor * (mode === 'both' ? p.bothSell : 1);
  if (has(e, 'selger')) f *= 1 + p.selgerBoost;
  const night = hour >= 21 || hour < 8;
  if (night && has(e, 'nattugle')) f *= 1 + p.nattugleBoost;
  if (!night && hour < 12 && has(e, 'morgenfugl')) f *= 1 + p.morgenfuglBoost;
  return f;
}

/**
 * Etter en salgsrunde med den ansatte bak disken: tellingen i skiftet, og det Uforsiktig og Tvilsom gjør.
 * `fragileSold`: solgte skjøre varer. `share`: rundens andel av en time (5 min = 1/12).
 * Returnerer hvor mange ekstra skjøre varer som ble knust (salgsløkka fjerner dem fra bordet) og hvor mye
 * som forsvant fra kassa (trekkes fra omsetningen).
 */
export function afterSales(
  s: StaffState,
  pr: StaffPresence,
  sale: { sold: number; revenue: number; fragileSold: number; share: number },
  t: number,
  rand: () => number,
  p: StaffParams,
): { broken: number; missing: number } {
  const { employee: e, shift } = pr;
  shift.stats.sold += sale.sold;
  shift.stats.revenue += sale.revenue;
  let broken = 0;
  if (has(e, 'uforsiktig'))
    for (let i = 0; i < sale.fragileSold; i++)
      if (rand() < badChance(e, p.uforsiktigChance, p)) broken++;
  if (broken) {
    shift.stats.broken += broken;
    hit(s, e, 'uforsiktig', t, p);
  }
  let missing = 0;
  if (has(e, 'tvilsom') && sale.revenue > 0) {
    const chance = badChance(e, p.tvilsomChance, p) * Math.pow(p.warningEffect, e.warnings) * sale.share;
    if (rand() < chance) {
      // Andel av omsetningen per time (rundens omsetning skalert opp), men aldri mer enn det som er i kassa fra skiftet.
      const hourly = sale.revenue / Math.max(sale.share, 1e-6);
      missing = Math.min(shift.stats.revenue - shift.stats.missing, Math.round(hourly * p.tvilsomShare * (0.5 + rand())));
      shift.stats.missing += missing;
      hit(s, e, 'tvilsom', t, p);
    }
  }
  return { broken, missing };
}

/** Produserte enheter i skiftet (labben eller spillet regner ut hvor mange). */
export function addMade(pr: StaffPresence, n: number) {
  pr.shift.stats.made += n;
}

// ---------- Innkjøp (matbutikkene, med frakt) ----------

const nameOf = (pid: string) => PRODUCT_BY_ID[pid]?.name ?? ITEM_TYPES[pid]?.name ?? pid;

/**
 * Hva som skal bestilles hvor. Ren funksjon: for hver vare under minimum velges butikken med lavest pris (under
 * maksprisen), og varene samles til én bestilling per butikk, fordi frakten er per bestilling. Bestillinger som
 * ikke er dekket av budsjettet, krympes eller droppes.
 */
export function planPurchase(
  list: BuyList,
  stock: (pid: string) => number,
  offers: Offer[],
  budget: number,
  shipping: (express: boolean) => number,
  discount = 0,
): { orders: PurchaseOrder[]; notes: string[] } {
  const byStore = new Map<string, { lines: PurchaseOrder['lines']; express: boolean }>();
  const notes: string[] = [];
  for (const r of list.rules) {
    const have = stock(r.pid);
    if (r.batch <= 0 || have >= r.min) continue;
    const cands = offers
      .filter((o) => o.typeId === r.pid && o.left > 0 && (r.store === 'billigst' || o.storeId === r.store))
      .map((o) => ({ ...o, price: Math.max(1, Math.round(o.price * (1 - discount))) }))
      .filter((o) => !r.maxPrice || o.price <= r.maxPrice)
      // Billigst først; ved lik pris den butikken det allerede bestilles fra (sparer frakt).
      .sort((a, b) => a.price - b.price || Number(byStore.has(b.storeId)) - Number(byStore.has(a.storeId)));
    const best = cands[0];
    if (!best) {
      const where = r.store === 'billigst' ? 'i matbutikkene' : `hos ${r.store.toUpperCase()}`;
      notes.push(`Fant ikke ${nameOf(r.pid).toLowerCase()} ${where}${r.maxPrice ? ` til ${kr(r.maxPrice)} eller mindre` : ''}.`);
      continue;
    }
    const o = byStore.get(best.storeId) ?? { lines: [], express: false };
    o.lines.push({ typeId: r.pid, qty: Math.min(r.batch, best.left), price: best.price });
    if (have === 0 && list.expressWhenEmpty) o.express = true;
    byStore.set(best.storeId, o);
  }
  const orders: PurchaseOrder[] = [];
  let left = budget;
  for (const [storeId, o] of byStore) {
    const ship = shipping(o.express);
    // Krymp til det er råd til (de siste linjene først).
    const lines = o.lines.map((l) => ({ ...l }));
    const cost = () => lines.reduce((a, l) => a + l.qty * l.price, 0);
    while (lines.length && cost() + ship > left) {
      const last = lines[lines.length - 1];
      const room = Math.floor((left - ship - (cost() - last.qty * last.price)) / last.price);
      if (room > 0 && room < last.qty) last.qty = room;
      else lines.pop();
    }
    if (!lines.length) {
      notes.push(`Ikke nok på innkjøpskontoen til bestillingen hos ${storeId.toUpperCase()}.`);
      continue;
    }
    if (lines.length < o.lines.length || lines.some((l, i) => l.qty < o.lines[i].qty)) notes.push(`Innkjøpskontoen rakk ikke til alt hos ${storeId.toUpperCase()}.`);
    const goods = cost();
    orders.push({ storeId, express: o.express, lines, goods, shipping: ship });
    left -= goods + ship;
  }
  return { orders, notes };
}

/** Den ansatte bestiller (ved skiftstart, eller når en vare er helt tom). */
function staffOrders(s: StaffState, w: StaffWorld, pr: StaffPresence, t: number, rand: () => number, p: StaffParams, why: 'start' | 'empty') {
  const { employee: e, shift: sh } = pr;
  const list = w.buyList(sh.stallId);
  if (!list.rules.length) return;
  sh.lastOrderAt = t;
  if (why === 'start' && has(e, 'glemsom') && rand() < badChance(e, p.glemsomOrderChance, p)) {
    if (list.rules.some((r) => w.stockOf(sh.stallId, r.pid) < r.min)) {
      log(s, t, 'info', `🛒 ${e.name} glemte samlebestillingen i ${w.stallName(sh.stallId)}.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
      hit(s, e, 'glemsom', t, p);
    }
    return;
  }
  const discount = has(e, 'pruter') ? p.pruterDiscount : 0;
  const plan = planPurchase(list, (pid) => w.stockOf(sh.stallId, pid), w.offers(sh.ownerId), w.purchaseBalance(sh.ownerId), (x) => w.shipping(x), discount);
  for (const o of plan.orders) {
    // Tvilsom: kvitteringen stemmer ikke helt (det trekkes litt mer enn varene kostet).
    let extra = 0;
    if (has(e, 'tvilsom') && rand() < badChance(e, p.tvilsomReceiptChance, p) * Math.pow(p.warningEffect, e.warnings)) {
      extra = Math.min(Math.max(0, w.purchaseBalance(sh.ownerId) - o.goods - o.shipping), Math.round(o.goods * p.tvilsomReceiptShare * (0.5 + rand())));
      if (extra > 0) hit(s, e, 'tvilsom', t, p);
    }
    w.placeOrder(sh.ownerId, sh.stallId, o, extra);
    sh.stats.bought += o.goods;
    sh.stats.shipping += o.shipping;
    sh.stats.receipt += extra;
    if (discount) hit(s, e, 'pruter', t, p);
    const what = o.lines.map((l) => `${l.qty} ${nameOf(l.typeId).toLowerCase()}`).join(', ');
    const store = STORE_BY_ID[o.storeId]?.name ?? o.storeId;
    log(s, t, 'info', `🛒 ${e.name} bestilte ${what} fra ${store} (${kr(o.goods)} + ${kr(o.shipping)} ${o.express ? 'ekspress' : 'frakt'}), kommer ${clockText(arrivesAt(t, o.express))}.${why === 'empty' ? ' Noe var tomt.' : ''}`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId, amount: o.goods + o.shipping });
  }
  for (const n of plan.notes) log(s, t, 'info', `🛒 ${e.name}: ${n}`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
}

// ---------- Relasjoner ----------

const pairKey = (x: number, y: number): [number, number] => (x < y ? [x, y] : [y, x]);

export function relationOf(s: StaffState, x: number, y: number): Relation | undefined {
  const [a, b] = pairKey(x, y);
  return s.relations.find((r) => r.a === a && r.b === b);
}

export function relationKind(r: Relation, p: StaffParams): RelationKind {
  if (r.score >= p.friendAt) return 'venner';
  if (r.score <= -p.rivalAt) return 'rivaler';
  return 'kjenner';
}

/** Fast personkjemi for et par: noen går bare bedre overens enn andre (−chemistry til +chemistry). */
export const chemistry = (x: number, y: number, p: StaffParams) => {
  const [a, b] = pairKey(x, y);
  return Math.round((hash01('kjemi', a, b) * 2 - 1) * p.chemistry);
};

/** Endre relasjonen. Logger når den skifter type (blir venner, blir rivaler). */
export function bump(s: StaffState, x: Person, y: Person, delta: number, why: string, t: number, p: StaffParams) {
  if (x.id === y.id || delta === 0) return;
  const [a, b] = pairKey(x.id, y.id);
  let r = relationOf(s, a, b);
  if (!r) {
    r = { a, b, score: 0, since: t, history: [] };
    s.relations.push(r);
  }
  const before = relationKind(r, p);
  r.score = clamp(r.score + delta, -100, 100);
  r.history.push({ t, delta, why });
  if (r.history.length > 10) r.history.shift();
  const after = relationKind(r, p);
  if (after === before) return;
  const text =
    after === 'venner' ? `🤝 ${x.name} og ${y.name} er blitt venner.`
    : after === 'rivaler' ? `😠 ${x.name} og ${y.name} tåler ikke hverandre lenger.`
    : `${x.name} og ${y.name} er ikke lenger ${before}.`;
  log(s, t, 'relation', text, [x.ownerId, y.ownerId], { employeeId: x.id });
}

/** Hver hele time: de som jobber samtidig, påvirker hverandre. */
function relationsHour(s: StaffState, working: StaffPresence[], t: number, rand: () => number, p: StaffParams) {
  for (let i = 0; i < working.length; i++)
    for (let j = i + 1; j < working.length; j++) {
      const x = working[i];
      const y = working[j];
      const r = relationOf(s, x.employee.id, y.employee.id);
      // Humøret: en venn i nærheten løfter, en rival trekker ned.
      if (r) {
        const kind = relationKind(r, p);
        if (kind === 'venner') {
          moodChange(s, x.employee, p.friendMood, `jobber samtidig som vennen ${y.employee.name}`, t, p);
          moodChange(s, y.employee, p.friendMood, `jobber samtidig som vennen ${x.employee.name}`, t, p);
        } else if (kind === 'rivaler') {
          moodChange(s, x.employee, -p.rivalMood, `tåler ikke ${y.employee.name}`, t, p);
          moodChange(s, y.employee, -p.rivalMood, `tåler ikke ${x.employee.name}`, t, p);
        }
      }
      if (rand() >= p.meetChance) continue;
      const chem = chemistry(x.employee.id, y.employee.id, p);
      if (x.shift.ownerId === y.shift.ownerId) {
        bump(s, x.employee, y.employee, p.colleagueDelta + chem, 'pratet i pausen', t, p);
        continue;
      }
      // Ulike arbeidsgivere: selger den ene mye mindre per time i dette skiftet, blir den misunnelig.
      // Begge må ha stått minst én time, ellers er det ingenting å sammenligne.
      const worked = (z: StaffPresence) => hours(t - (z.shift.arrives ?? z.shift.start));
      const rate = (z: StaffPresence) => z.shift.stats.revenue / Math.max(1, worked(z));
      const [lo, hi] = rate(x) <= rate(y) ? [x, y] : [y, x];
      if (worked(x) >= 1 && worked(y) >= 1 && rate(hi) > 0 && rate(lo) < rate(hi) * (1 - p.jealousGap))
        bump(s, lo.employee, hi.employee, -p.jealousDelta + chem, `${lo.employee.name} ble misunnelig på salget`, t, p);
      else bump(s, x.employee, y.employee, p.neighbourDelta + chem, 'slo av en prat over disken', t, p);
    }
}

// ---------- Tiden går ----------

/** Skiftet starter: avgjør om den ansatte er sein, og snu skiltet ved oppmøte i tide. */
function startShift(s: StaffState, w: StaffWorld, sh: Shift, rand: () => number, p: StaffParams) {
  const e = personOf(s, sh.employeeId)!;
  let late = 0;
  if (has(e, 'sein') && rand() < badChance(e, p.seinChance, p)) {
    late = Math.round((p.seinMinMinutes + rand() * (p.seinMaxMinutes - p.seinMinMinutes)) / 5) * 5;
    late = Math.min(late, Math.floor((sh.end - sh.start) / 60000));
  }
  sh.arrives = sh.start + late * 60000;
  sh.stats.lateMinutes = late;
  if (late) hit(s, e, 'sein', sh.arrives, p);
  else arrive(s, w, sh, sh.start, p, rand);
}

function arrive(s: StaffState, w: StaffWorld, sh: Shift, t: number, p: StaffParams, rand: () => number) {
  const e = personOf(s, sh.employeeId)!;
  const name = w.stallName(sh.stallId);
  if (sh.stats.lateMinutes) log(s, t, 'late', `⏰ ${e.name} kom ${sh.stats.lateMinutes} minutter for sent til ${name}.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
  else log(s, t, 'arrive', `👋 ${e.name} begynte skiftet i ${name}.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
  // Overlevering: forrige skift i samme bod sluttet da dette skulle starte.
  const prev = s.shifts.find((o) => o !== sh && o.stallId === sh.stallId && o.end === sh.start && o.leftAt === undefined);
  const prevPerson = prev && personOf(s, prev.employeeId);
  if (prevPerson && prevPerson.id !== e.id) {
    if (sh.stats.lateMinutes) bump(s, prevPerson, e, -p.lateHandoverDelta, `${e.name} kom for sent til overleveringen`, t, p);
    else bump(s, prevPerson, e, p.handoverDelta, 'grei overlevering', t, p);
  }
  if (w.ownerBehind(sh.stallId)) {
    w.ownerOut(sh.stallId);
    log(s, t, 'info', `${e.name} tok over bak disken i ${name}.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
  }
  if (w.getSign(sh.stallId) !== 'open') w.setSign(sh.stallId, 'open');
  // Samlebestillingen ved skiftstart.
  staffOrders(s, w, { shift: sh, employee: e, status: 'working' }, t, rand, p, 'start');
}

/** Skiftet slutter (eller den ansatte går før tiden): snu skiltet og betal lønn. */
function endShift(s: StaffState, w: StaffWorld, sh: Shift, t: number, p: StaffParams, rand: () => number) {
  if (sh.done) return;
  sh.done = true;
  s.pauses = s.pauses.filter((x) => x.shiftId !== sh.id);
  const e = personOf(s, sh.employeeId);
  const name = w.stallName(sh.stallId);
  // Skiltet: står neste skift klart, eller står du der selv, blir det stående. Kom den ansatte aldri, rører ingen det.
  const next = s.shifts.some((o) => o !== sh && !o.done && o.stallId === sh.stallId && o.start === t);
  if (!next && !w.ownerBehind(sh.stallId) && e && sh.arrives !== undefined && sh.arrives <= t) {
    if (has(e, 'glemsom') && w.getSign(sh.stallId) === 'open' && rand() < badChance(e, p.glemsomChance, p)) {
      log(s, t, 'sign', `🪧 ${e.name} glemte å snu skiltet i ${name}. Det står «Straks tilbake».`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
      hit(s, e, 'glemsom', t, p);
    } else if (w.getSign(sh.stallId) !== sh.after) w.setSign(sh.stallId, sh.after);
  }
  if (!e) return;
  // Lønn: fra oppmøte til den ansatte gikk (pausene er betalt).
  const from = sh.arrives ?? sh.start;
  const to = Math.max(from, sh.leftAt ?? sh.end);
  const due = Math.round(hours(to - from) * e.wage) + e.owed;
  if (due > 0) {
    if (w.pay(sh.ownerId, due, `Lønn ${e.name}`)) {
      sh.stats.paid = due;
      e.owed = 0;
      log(s, t, 'pay', `💸 ${e.name} fikk ${kr(due)} i lønn.`, [sh.ownerId], { employeeId: e.id, amount: due });
      moodChange(s, e, p.moodPaidShift, 'fikk lønna', t, p);
      wageMood(s, e, t, p);
    } else {
      e.owed = due;
      log(s, t, 'unpaid', `❗ Det var ikke dekning for lønna til ${e.name} (${kr(due)}).`, [sh.ownerId], { employeeId: e.id, amount: due });
      moodChange(s, e, -p.moodUnpaid, 'fikk ikke lønna', t, p);
    }
  }
  // Slutter bare etter at arbeidsgiveren har fått varselet «vurderer å slutte» (i en tidligere runde).
  if (e.ownerId !== null && e.mood <= p.quitMood && e.alert === 2 && e.alertAt < t) {
    log(s, t, 'quit', `🚪 ${e.name} har fått nok og slutter.`, [e.ownerId], { employeeId: e.id });
    leave(s, w, e, t, p, rand);
  }
}

/** Hver hele time den ansatte står i boden: Frossen, Strømsluk, humøret og oppdagelse av positive trekk. */
function hourly(s: StaffState, w: StaffWorld, pr: StaffPresence, t: number, rand: () => number, p: StaffParams) {
  const { employee: e, shift: sh } = pr;
  const cold = w.temperature(sh.stallId) < p.frossenBelow && !w.heaterOn(sh.stallId);
  if (cold) moodChange(s, e, -p.moodCold, `fryser i ${w.stallName(sh.stallId)} (ingen varmeovn)`, t, p);
  if (cold && has(e, 'frossen') && hours(t - (sh.arrives ?? sh.start)) >= p.frossenAfterHours && t < sh.end) {
    sh.leftAt = t;
    log(s, t, 'leave', `🥶 ${e.name} frøs og gikk hjem fra ${w.stallName(sh.stallId)} ${clockText(t)}.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
    hit(s, e, 'frossen', t, p);
    endShift(s, w, sh, t, p, rand);
    return;
  }
  if (has(e, 'stromsluk') && rand() < badChance(e, p.stromslukChance, p)) {
    w.tripFuse(sh.stallId);
    log(s, t, 'fuse', `⚡ Sikringen gikk i ${w.stallName(sh.stallId)}. ${e.name} hadde vannkokeren og kokeplata på samtidig.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
    hit(s, e, 'stromsluk', t, p);
  }
  // Positive trekk oppdages ved at den ansatte jobber.
  for (const tr of ['selger', 'hendig', 'nattugle', 'morgenfugl'] as TraitId[]) if (has(e, tr) && rand() < 0.15) hit(s, e, tr, t, p);
  // Erfaring i salg: hver time bak disken (mindre når den ansatte også produserer).
  if (sh.mode !== 'make') gainXp(s, e, SALES_SKILL, sh.mode === 'both' ? p.bothSell : 1, t, p);
  // Er en vare helt tom, bestiller den ansatte med en gang (høyst én gang i timen).
  const empty = w.buyList(sh.stallId).rules.some((r) => r.batch > 0 && w.stockOf(sh.stallId, r.pid) === 0);
  if (empty && (sh.lastOrderAt === undefined || t - sh.lastOrderAt >= HOUR)) staffOrders(s, w, pr, t, rand, p, 'empty');
}

/**
 * Hver hele time: skift som er bemannet på papiret, men der ingen er (forsinket eller gått hjem), koster omdømme.
 * Kundene venter en betjent bod. Pause er ditt valg og teller ikke.
 */
function absentHour(s: StaffState, w: StaffWorld, t: number, p: StaffParams) {
  for (const sh of s.shifts) {
    if (sh.start > t || t >= sh.end || sh.arrives === undefined) continue;
    const late = t < sh.arrives;
    const gone = sh.leftAt !== undefined && sh.leftAt <= t;
    if (!late && !gone) continue;
    // Står du der selv, eller tok neste skift over, merkes det ikke.
    const other = currentShift(s, sh.stallId, t);
    if (w.ownerBehind(sh.stallId) || (other && other !== sh)) continue;
    const e = personOf(s, sh.employeeId);
    const name = e?.name ?? 'Den ansatte';
    w.repHit(sh.stallId, p.absentRepHit, late ? `${name} er ikke kommet` : `${name} har gått hjem`);
    if (!sh.absentNoted) {
      sh.absentNoted = true;
      log(s, t, 'warning', `😕 Kundene står ved en tom ${w.stallName(sh.stallId)}: ${late ? `${name} er ikke kommet` : `${name} har gått hjem`}. Det koster omdømme hver time.`, [sh.ownerId], { employeeId: sh.employeeId, stallId: sh.stallId });
    }
  }
}

/**
 * Flytt tiden fra `from` til `to` (helst kort, f.eks. 5 minutter). Behandler skiftslutt, skiftstart, oppmøte,
 * pausene og timesjekkene i riktig rekkefølge.
 */
export function stepStaff(s: StaffState, w: StaffWorld, from: number, to: number, rand: () => number, p: StaffParams) {
  // Faste skift: fyll på vaktplanen hver hele time.
  if (Math.floor(from / HOUR) !== Math.floor(to / HOUR) || from % HOUR === 0) fillRotas(s, w, from, p);
  // Kl. 07 (når butikkene bytter priser): lønnsforventningene flytter seg mot markedslønna.
  for (let h = Math.ceil(from / HOUR) * HOUR; h < to; h += HOUR) if (osloParts(h).hour === 7) driftWages(s, w, h, p);
  const times = new Set<number>();
  for (const sh of s.shifts) {
    if (sh.done) continue;
    for (const x of [sh.start, sh.arrives, sh.end]) if (x !== undefined && x >= from && x < to) times.add(x);
  }
  for (const pa of s.pauses) if (pa.returnAt !== null && pa.returnAt >= from && pa.returnAt < to) times.add(pa.returnAt);
  for (let h = Math.ceil(from / HOUR) * HOUR; h < to; h += HOUR) times.add(h);

  for (const t of [...times].sort((a, b) => a - b)) {
    // Skift som slutter først (så neste kan ta over), så de som starter.
    for (const sh of s.shifts) if (!sh.done && sh.end <= t) endShift(s, w, sh, sh.end, p, rand);
    for (const sh of s.shifts) {
      if (sh.done) continue;
      if (sh.start <= t && sh.arrives === undefined) startShift(s, w, sh, rand, p);
      else if (sh.arrives === t && sh.stats.lateMinutes) arrive(s, w, sh, t, p, rand);
    }
    for (const pa of [...s.pauses])
      if (pa.returnAt !== null && pa.returnAt <= t) {
        s.pauses = s.pauses.filter((x) => x !== pa);
        const sh = s.shifts.find((x) => x.id === pa.shiftId);
        const e = personOf(s, pa.employeeId);
        if (!sh || sh.done || !e) continue;
        log(s, t, 'pause', `👋 ${e.name} er tilbake fra pause.`, [sh.ownerId], { employeeId: e.id, stallId: sh.stallId });
        if (w.ownerBehind(sh.stallId)) w.ownerOut(sh.stallId);
        if (w.getSign(sh.stallId) !== 'open') w.setSign(sh.stallId, 'open');
      }
    if (t % HOUR === 0) {
      absentHour(s, w, t, p);
      const working: StaffPresence[] = [];
      for (const sh of [...s.shifts]) {
        if (sh.done) continue;
        const pr = presenceAt(s, sh.stallId, t);
        if (pr && pr.shift === sh && pr.status === 'working') {
          hourly(s, w, pr, t, rand, p);
          if (!sh.done) working.push(pr);
        }
      }
      relationsHour(s, working, t, rand, p);
    }
  }
}

// ---------- Skiftrapporten («Siden sist») ----------

export interface ReportLine {
  shiftId: number;
  employeeId: number;
  name: string;
  stallId: number;
  start: number;
  end: number;
  stats: ShiftStats;
  done: boolean;
  text: string;
}

/** Spillerens skift som har pågått etter `since`, med en kort tekst hver. */
export function report(s: StaffState, w: Pick<StaffWorld, 'stallName'>, ownerId: number, since: number, now: number): ReportLine[] {
  const out: ReportLine[] = [];
  for (const sh of s.shifts) {
    if (sh.ownerId !== ownerId || sh.start > now || (sh.leftAt ?? sh.end) <= since) continue;
    const name = personOf(s, sh.employeeId)?.name ?? 'En tidligere ansatt';
    const st = sh.stats;
    const parts = [`solgte ${st.sold} for ${kr(st.revenue)}`];
    if (st.made) parts.push(`lagde ${st.made}`);
    if (st.broken) parts.push(`knuste ${st.broken}`);
    if (st.missing) parts.push(`kassa mangler ${kr(st.missing)}`);
    if (st.bought) parts.push(`handlet inn for ${kr(st.bought)} + ${kr(st.shipping)} frakt`);
    if (st.receipt) parts.push(`kvitteringene mangler ${kr(st.receipt)}`);
    if (st.lateMinutes) parts.push(`kom ${st.lateMinutes} min for sent`);
    if (sh.leftAt !== undefined && sh.leftAt < sh.end) parts.push(`gikk ${clockText(sh.leftAt)}`);
    out.push({
      shiftId: sh.id,
      employeeId: sh.employeeId,
      name,
      stallId: sh.stallId,
      start: sh.start,
      end: sh.end,
      stats: { ...st },
      done: !!sh.done,
      text: `${name} (${w.stallName(sh.stallId)}, ${clockText(sh.start)}–${clockText(sh.end)}): ${parts.join(', ')}.`,
    });
  }
  return out;
}
