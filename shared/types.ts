import type { StoryView } from './stories.ts';
import type { Weather } from './weather.ts';
import type { CustomerOrder } from './orders.ts';
import type { Phase } from './clock.ts';
import type { BillKind, BillStage } from './bills.ts';
import type { Label } from './products.ts';

/** En ubetalt regning i postkassa, slik klienten ser den. */
export interface BillView {
  id: number;
  kind: BillKind;
  label: string;
  emoji: string;
  amount: number; // opprinnelig beløp
  surcharge: number; // påløpt purring/inkasso
  total: number; // amount + surcharge
  stage: BillStage; // 0 forfaller i dag, 1 purret, 2 inkasso, 3 namsmann
  daysOverdue: number;
  dueLabel: string; // «Forfaller i dag» / «Purret» / «Inkasso» / «Namsmann»
}

/** Hvor en gjenstand ligger: under disken, på bordet eller inni en eske. */
// box = i en eske/pose; pot_in / pot_out = i kjelens råvare- eller ferdig-rutenett (boxId = kjelen).
// transit = poser på vei fra nettbutikken; ground = levert, står ved siden av boden.
// nail = hengt opp på spikeren under grenuttaket (bare etterlysninger).
// carry = det du bærer (x 0/1 = hendene, 2 = ryggen); car = bilen som står parkert (bagasjerommet er place 'box' i den).
// wall = på en hylle på bakveggen (shared/wall.ts); prize = på premiehylla øverst på bakveggen.
export type Place = 'storage' | 'counter' | 'box' | 'trash' | 'pot_in' | 'pot_out' | 'transit' | 'ground' | 'nail' | 'cell' | 'module' | 'fuse' | 'mail' | 'carry' | 'car' | 'funnet' | 'wall' | 'prize' | 'devcell';

/** Dagens tilbud i en nettbutikk, med hvor mange du kan kjøpe til (lageret er per spiller). */
export interface ShopView {
  id: string;
  /**
   * left = hvor mange du kan kjøpe nå. price = prisen på den neste (tilbudspris så lenge du har dealLeft, ellers vanlig).
   * Tilbud: dealLeft = til tilbudspris til deg nå, dealMarket = igjen av kvoten i markedet, dealCap = maks per spiller.
   * Sjelden (felles lager): marketLeft = igjen i markedet, cap = maks per spiller, got = det du har kjøpt.
   */
  items: {
    typeId: string;
    price: number;
    left: number;
    was?: number;
    deal?: number;
    dealLeft?: number;
    dealMarket?: number;
    dealCap?: number;
    marketLeft?: number;
    cap?: number;
    got?: number; // sjelden: hvor mange du selv har kjøpt i dag
  }[];
}

/** Innstillingene på en kjele. */
export interface KettleState {
  on: boolean;
  level: number; // 1–4
  progress?: number; // hvor langt den er kommet på neste porsjon (0–1), regnet av maskinklokka
}

/** Én fysisk gjenstand: én vareenhet eller én eske. */
import type { Serving, SignMode } from './sign.ts';
import type { Lead } from './leads.ts';

export interface Item {
  id: number;
  typeId: string;
  place: Place;
  edition?: number; // bare aviser: hvilken utgave (ÅÅÅÅMMDD)
  kettle?: KettleState; // bare kjeler
  folder?: { on: boolean; progress?: number }; // bare posebrettere (progress: hvor langt den er kommet på neste ting, 0–1)
  player?: { on: boolean; tape?: number; hours?: number; day?: number; played?: Record<string, number> }; // kassettspilleren: av/på, og hvor lenge samme kassett har gått i dag (boomboxen: timer per sang i dag i `played`)
  strip?: { sockets: (string | null)[] }; // ekstra grenuttak og tidsur: hva som står i kontaktene
  timer?: { from: number; to: number }; // bare tidsur: gir strøm fra–til (minutter etter midnatt; to < from = over midnatt)
  maker?: { on: boolean; program: string; progress: number; oil?: number }; // bare maskiner med programmer (timer gjort på omgangen; oil = porsjoner olje igjen i frityrgryta)
  uses?: number; // glasurbokser: smultringer den rekker til
  fuse?: { slots: (string | null)[]; tripped?: string[]; off?: string[] }; // sikringsboksen: hvilket apparat hver plass gir strøm til; automatsikringer som har gått / er slått av
  charge?: number; // bare batterier: kWh igjen
  coupon?: { store: string; productId: string; pct: number; from: number; to: number }; // bare rabattkuponger
  giftcard?: { store: string; value: number }; // bare gavekort: kr igjen
  cutCoupons?: number[]; // bare aviser: kupongene som er klippet ut // bare sikringsboksen: kontakt-oppføringer med vippebryteren av
  arrives?: number; // bare poser på vei (transit): spilltid de leveres
  device?: string; // bare pappkartonger fra Klas Olsen: lyslenka/alarmen som ligger i den og skal henges på boden
  boxName?: string; // bare pappkartonger: navnet som er skrevet på med penn
  taped?: boolean; // bare pappkartonger: teipet igjen (Funnet.no) – kan ikke åpnes eller fylles før teipen rives opp
  listed?: boolean; // bare teipede kartonger: ligger ute til salgs på Funnet/svartebørsen (kan flyttes, ikke kastes eller legges på bordet)
  label?: Label; // bare salgsvarer: hva etiketten sier (andres boder ser aldri «forged»)
  sheets?: number; // bare papirblokka: ark igjen
  recipe?: string; // bare avskrevne oppskrifter: oppskriftens id
  wanted?: { seed: string; alias: string; edition: number }; // bare utklipte etterlysninger
  /** Lagt i søppelkassa di av en annen bod (bare i din egen søpla). reported = du har tystet. */
  dumpedBy?: { name: string; at: number; reported: boolean };
  cut?: boolean; // bare aviser: etterlysningen er klippet ut
  safe?: { locked: boolean }; // bare safer (koden sendes aldri til nettleseren)
  note?: { kind: 'code' | 'text'; text: string }; // bare kodelapper og notater
  slbLetter?: { kind: 'temp' | 'power'; asked: number; answer: number; truth: number }; // brevet fra Statistisk Lokal Byrå
  key?: { stallId: number; stallName: string }; // bare såpeavtrykk og kopinøkler: hvilken bod de passer til
  keyJob?: { stallName: string; until: number };
  /**
   * Noen har tuklet med gjenstanden mens de snoket. Bare eieren får vite det (når de trykker på den).
   * looksLike: etiketten er byttet – den ser ut som denne varen (typeId er da det den ser ut som, real det den egentlig er).
   * forged: noen har skrevet «Hjemmelaget» på den. planted: den lå ikke her før – noen har lagt den her.
   */
  tamper?: { looksLike?: string; real?: string; forged?: boolean; planted?: boolean };
  tabs?: string[]; // dokumentmapper og plastkasser med boksinndelere: navnene på fanene // bare nøkkelmaskinen: kopien den holder på med (ferdig da)
  boxId: number | null; // eskens id når place = 'box'
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Grenuttaket på boden. Synlig for alle (lysene ser man jo). */
export interface Power {
  on: boolean;
  sockets: (string | null)[]; // apparat-id i hver av de fire kontaktene
  devices: string[]; // apparater boden eier (i en kontakt eller ikke)
  blown: boolean; // hovedsikringen har gått (bare uten sikringsboks): ingen strøm før den byttes
  clockBlink: boolean; // digitalklokka har mistet strømmen og blinker «00:00» til den stilles
  time?: number; // spilltida strømmen gjelder for (tidsuret); klienten bruker sin egen klokke (setPowerClock)
  gridDown?: number; // strømbrudd i gata nå: timen strømmen kommer tilbake (bare i det klienten får)
}

/** Det du ser når du snoker bak disken hos en annen. */
export interface SnoopItem {
  id: number;
  typeId: string; // det den ser ut som (en byttet etikett viser den vanlige varen)
  place: 'storage' | 'box' | 'wall'; // wall = på en hylle på bakveggen
  boxId: number | null;
  x: number;
  y: number;
  w: number;
  h: number;
  cantTake?: string; // hvorfor du ikke kan ta den med
  locked?: boolean; // safer: låst
  note?: string; // lapper og notater: det som står på dem
  label?: 'store' | 'home'; // salgsvarer: hva etiketten sier
  tabs?: string[]; // dokumentmappa: fanene
  yours?: string; // du har tuklet med den: hva du gjorde
}

export interface SnoopView {
  stallId: number;
  stallName: string;
  key: boolean; // nøkkelen henger på plassen sin (boden er ikke stengt)
  keyed: boolean; // du låste deg inn med kopinøkkel: ingen risiko når du går, bare sporet
  /** Du hadde skinnhansker på da du gikk inn: sjansen for spor hvis du går nå (0–1). */
  gloves?: number;
  since: number; // ekte ms da du gikk inn bak disken
  big: number; // store ting du har tatt
  alarm: boolean; // alarmsystemet er på
  items: SnoopItem[];
  wall: import('./wall.ts').WallState; // bakveggen deres (hyllene)
}

/** Svar fra snoke-handlinger: ny utsikt, eller at Tyttebærpolitiet tok deg. */
export interface SnoopResult {
  view?: SnoopView;
  caught?: string;
  left?: string; // du gikk ut uten å bli tatt
}

export interface StallPublic {
  power: Power;
  sign: SignMode; // det som står på skiltet
  serving: Serving; // det boden faktisk gjør nå (away = Åpent, men ingen bak disken)
  id: number;
  name: string;
  ownerName: string;
  ownerId: number;
  ownerLook: import('./look.ts').Look; // figuren bak disken (tomt = laget av navnet)
  reputation: number;
  counter: Item[]; // varene på bordet
  trash: Item[]; // det som ligger i søppelkassa (den er åpen for alle)
  prices: Record<string, number>; // pris per vare
  music: { song: string; title: string; pirate: boolean; speakers: boolean } | null; // det som spilles ved boden nå
  decor: Record<string, string>; // pynten på fronten: plass-id → pynt-id (shared/decor.ts)
  wall: import('./wall.ts').WallState; // bakveggen (shared/wall.ts)
  prizes: { typeId: string; x: number }[]; // premiene på premiehylla (synes forfra gjennom boden)
}

export interface MarketSlot {
  index: number;
  code: string; // H01–H24, S01–S48, B01–B48 (som på kartet)
  street: 'hovedgate' | 'sidegate' | 'bakgate';
  x: number; // midtpunktet på kartet (kartpiksler, shared/marketmap.ts)
  y: number;
  traffic: number;
  rent: number; // fast leie per dag
  price: number; // engangspris for å ta plassen
  risk: number; // andel av risikotillegget (1 = fullt, 0 = ingen)
  stall: StallPublic | null;
  /** En enkel NPC-bod (bare i bakgata, shared/marketmap.ts) når ingen spiller har plassen. */
  npc: { name: string; owner: string; open: boolean; goods: { productId: string; price: number }[]; claimable: boolean } | null;
}

export interface InventoryRow {
  productId: string;
  qty: number; // totalt
  onCounter: number;
  avgCost: number;
}

export interface GameEvent {
  id: number;
  gameTime: number;
  text: string;
  private: boolean;
}

/** Én linje i en oppskrift: så mange av en vare eller råvare. */
export interface RecipeLine {
  id: string;
  n: number;
}

/** Morgenavisa «Verdens Undergang» (ny utgave kl. 07 hver dag). */
export interface Paper {
  edition: number; // ÅÅÅÅMMDD
  coupons: { index: number; store: string; productId: string; pct: number; from: number; to: number }[]; // klipp ut med saks
  date: string; // «Fredag 4. desember»
  price: number; // strømpris i dag, kr/kWh
  /** Dagens vær og varselet for i morgen (varselet kan ta feil). */
  weather: { today: Weather; tomorrow: Weather };
  headline: string;
  notices: string[];
  recipe: { id: string; name: string; inputs: RecipeLine[]; outputs: RecipeLine[]; level: number; quote: string }; // «Eivblås Halvstrøms hjørne»
  /** «Fra verkstedet»: dagens oppskrift for en av maskinene (bake-, strikke-, dekormaskin). */
  machineRecipe: { id: string; name: string; machine: string; machineName: string; inputs: RecipeLine[]; outputs: RecipeLine[]; hours: number };
  /** Dagens etterlyste tyv (ansiktet tegnes fra seed). `caught` = noen har angitt ham. */
  wanted: { seed: string; alias: string; reward: number; caught: boolean };
  /** Kriminalitet: boder som mistet varer fra bordet i natt (23–06), og en notis fra politiloggen. */
  /** Ros fra kunder som fikk bestillingen sin levert dagen før (konseptet 12.4). */
  praise?: { stall: string; mine: boolean; text: string; bad?: boolean }[];
  /** «Søppelsaker»: boder som kastet søppel i andres søppelkasse og ble tystet på dagen før. */
  dumps?: { offender: string; victim: string; what: string; mine: boolean; fine: number }[];
  /** Julelotteriet: trekningen i dag (eller i går kveld), og om det er trekning i kveld. */
  lotto?: { draw: LottoDrawView | null; tonight: { label: string; pot: number } | null };
  crime: {
    thefts: { stall: string; mine: boolean; lines: string[]; value: number }[];
    log: string;
  };
  yesterday: {
    total: number; // alt NPC-salg i markedet i går
    best: { name: string; amount: number } | null; // boden som solgte mest
    mine: number | null; // ditt salg i går (null uten bod)
  } | null;
  unread: boolean; // ikke hentet ennå: flagget på postkassa er oppe
}

/** Én trekning i julelotteriet (appen og avisa). */
export interface LottoDrawView {
  key: number; // ÅÅÅÅMMDD
  label: string; // «Lørdag 28. november kl. 18.00»
  nums: number[];
  pot: number; // potten før trekningen
  jackpot: { names: string[]; each: number }; // bodene som fikk 3 riktige, og hva hvert lodd fikk
  second: number; // lodd med 2 riktige (andrepremie)
  third: number; // lodd med 1 riktig (gratis lodd)
  carried: number; // overført til neste trekning
  donated: number; // julaften uten jackpot: til veldedighet
  final: boolean;
  /** Du har lodd i trekningen, men har ikke trykket «Trekk vinner» ennå: tallene og vinnerne er skjult. */
  hidden?: boolean;
  /** Dine lodd i trekningen. `lodd` er hvert lodd med tallene og treffene (tom når trekningen er skjult). */
  mine?: { tickets: number; won: number; free: number; best: number; lodd: { nums: number[]; hits: number; prize: number }[] };
}

/** Julelotteriet på telefonen (shared/lottery.ts). */
export interface LottoView {
  pot: number;
  next: { key: number; label: string; at: number } | null; // null: sesongens siste trekning er over
  open: boolean; // kan kjøpe lodd nå (til next)
  opensAt: number | null; // når salget åpner igjen
  mine: { nums: number[]; free: boolean }[]; // dine lodd til neste trekning
  draws: LottoDrawView[]; // de siste trekningene, nyeste først
  /** Skrapelodd (shared/skrapelodd.ts): hvor mange du har kjøpt i dag, og loddet du ikke har skrapet ferdig. */
  scratch?: { today: number; pending: ScratchTicketView | null };
}

/** Et skrapelodd slik klienten tegner det. Premien sendes først når loddet er skrapet. */
export interface ScratchTicketView {
  id: number;
  kind: string;
  fields: string[];
  bonus: string;
}

export interface GameState {
  lotto: LottoView;
  handbook?: string[]; // hemmelige sider i Bodeierhåndboka du har låst opp (mangler hos en eldre server)
  glansbok?: import('./glansbok.ts').GlansbokView; // glansbildene dine (shared/glansbok.ts; mangler hos en eldre server)
  paper: Paper | null; // dagens utgave (null før første)
  papers: Record<number, Paper>; // innholdet i avisene spilleren har (etter utgave)
  shops: ShopView[]; // dagens nettbutikker
  clock: { gameTime: number; phase: Phase; speed: number; label: string; ended: boolean }; // ended: julaften kl. 12, markedet er stengt
  market: { id: number; name: string };
  /** De siste salgene til NPC-kunder i hele markedet (nyeste først). Klienten viser dem som kunder som betaler. */
  sales: { id: number; stallId: number; productId: string; qty: number; amount: number }[];
  slots: MarketSlot[];
  me: {
    playerId: number;
    name: string;
    hasPassword: boolean; // false: spilleren ble med før passordene og bør velge ett
    stallId: number | null; // boden du er i nå
    stalls: number[]; // alle bodene du eier (du er i én om gangen)
    cash: number;
    reputation: number;
    /** Kikkere du har hjulpet med Kundesalgsboka i boden (shared/leads.ts). */
    salesXp: number;
    /** Kontoene i banken utenom brukskontoen (cash). kreditt = det du skylder. */
    bank: {
      regning: number;
      spare: number;
      kreditt: number;
      jul: number;
      madrass: number;
      creditLimit: number; // hvor mye du kan låne totalt (etter omdømmet)
      xmasOpen: boolean; // julesparingen tar imot innskudd
      madrassKnown: boolean; // madrassen vises (lappen om luguberte varer er låst opp)
    };
    /** Kikkerne du har hjulpet: feil vare, riktig vare uten salg, salg, og hva de kjøpte for (kr). */
    browse: { miss: number; near: number; sold: number; kr: number };
    inventory: InventoryRow[];
    items: Item[]; // alle egne gjenstander (lager, esker, bord og søppelkasse)
    bills: BillView[]; // ubetalte regninger i postkassa
    /** Hvem som står ved boden din nå utenom vanlige kunder. thief = ansiktet (seed), uten å si at det er tyven. */
    visitors: { thief: string | null; inspector: boolean };
    /** Stamkunden som står ved disken nå (shared/regulars.ts), eller null. */
    regular: {
      id: string;
      visitId: string;
      /** Hen vil bestille noe (shared/orders.ts): varen, avtalt pris og hentedagen. */
      ask?: { productId: string; qty: number; price: number; deposit: number; dueDay: number };
      /** Hen er her for å hente bestillingen. */
      pickup?: { orderId: number; productId: string; qty: number; price: number; deposit: number };
      /** Hen vil ha pengene tilbake (Stian Strev og gaveeska): beløpet, dag n etter leveringen og replikken. */
      refund?: { orderId: number; amount: number; day: number; line: string };
      /** Bestemor Gunn (shared/gunn.ts): oppskriftslappen hun vil ha (BOOK-id). */
      gunn?: { recipe: string };
      /** Statistisk Lokal Byrå (shared/slb.ts): besøk n (1–3), hva hen spør om, og avisdagen (ÅÅÅÅMMDD). */
      slb?: { n: number; kind: 'temp' | 'power'; day: number };
    } | null;
    /** Åpne bestillinger fra kunder, og de som ble avgjort de siste dagene. */
    orders: CustomerOrder[];
    /** Gratis ekspress til denne spilltida (de første 24 spilltimene etter første bod), ellers null. */
    freeExpressUntil: number | null;
    /** Figuren din (speilet på bilen). Kan endres før du har bod. */
    look: import('./look.ts').Look;
    /** Du har en finlandshette (kan tas på i speilet). */
    hasBalaclava: boolean;
    /** Du har skinnhansker (kan tas på i speilet). */
    hasGloves: boolean;
    /** Konkurs: namsmannen har ingenting å ta, og gjelda står igjen. null = alt i orden. */
    bankrupt: { debt: number; revenue: number; days: number } | null;
    /** Historiene til stamkundene (shared/stories.ts): trinnet, pauser og om de er fullført. */
    stories: StoryView[];
    /** Kransekakekomiteen (shared/komite.ts): plassene som er igjen i markedet, og din plass. */
    komite: import('./komite.ts').KomiteView | null;
    /** Chatten (shared/chat.ts): felleskanalen og dine samtaler. */
    chat: import('./chat.ts').ChatView;
    /** Funnet.no (shared/funnet.ts): åpne kjøpsordre i markedet (anonyme) og dine egne. */
    funnet: import('./funnet.ts').FunnetView;
    /** Andelen kunder i dag etter feil tips til politiet i går (1 = som vanlig). */
    crowd: number;
    /** Strømmåleren (vises i sikringsboksen). kwh = målerstanden, sinceBill/cost = siden forrige regning. */
    /** Kunder du kan selge til selv denne timen (tom når du ikke står bak disken). */
    leads: Lead[];
    /** AvtaleGiro: regningene betales automatisk kl. 08 når det er dekning. */
    autogiro: boolean;
    /** Skjenkebevillingen. bannedUntil = spilltid da du kan kjøpe ny etter at den ble inndratt. */
    license: { has: boolean; pending: boolean; bannedUntil: number | null };
    /** Fyren bak containeren: dagens tilbud (left = hvor mange han har igjen til deg) og bestillinger på vei. */
    dealer: {
      offer: { typeId: string; price: number; left: number }[];
      orders: { deliverAt: number; lines: { typeId: string; qty: number }[] }[];
      /** Det Fyren kjøper, hvor mange du har (utenom søpla), og avtalene om henting i søppelkassa. */
      buys: { typeId: string; price: number; have: number }[];
      sales: { typeId: string; qty: number; price: number; pickupAt: number }[];
    };
    /** Det ligger en avis i postkassa (flagget er oppe). */
    mailPaper: boolean;
    /** Gavekortselgeren ved disken (null når ingen står der). offer = null: du har ingenting hen vil ha. */
    gift: { store: string; name: string; seed: string; pitch: string; offer: { productId: string; qty: number; value: number } | null } | null;
    meter: { kwh: number; sinceBill: number; cost: number; rolledToday: boolean } | null;
    /** Bilen: dagens bensinpris, og handleturen du er på (null når bilen står parkert). */
    car: { fuelPrice: number; fuelExpensive: boolean; trip: { store: string; until: number; to?: string } | null }; // to: navnet på boden du kjører til
  };
  events: GameEvent[];
  /** Topplisten: alle spillere med bod, med omsetning i dag (spilldøgnet) og hele sesongen. Usortert. */
  leaderboard: LeaderRow[];
}

/** Én rad i topplisten. Omsetning = salg til kunder og stamkunder, salg til andre boder og til Fyren. */
export interface LeaderRow {
  playerId: number;
  name: string;
  stalls: string[]; // navnene på bodene spilleren eier
  today: number;
  total: number;
}
