import { DECOR, decorOfPack, decorPackOf } from './decor.ts';
import { WALLPAPER_ROLLS } from './wallpaper.ts';
import { FRYER_ID, OIL, OIL_PORTIONS, SMULTRING } from './fryer.ts';
import { BALACLAVA_ICON, BALACLAVA_ID } from './balaclava.ts';
import type { Category } from './categories.ts';
import type { GridSize } from './grid.ts';
import { INSURANCES, policyItemId, type InsuranceKind } from './insurance.ts';

export interface Size {
  w: number;
  h: number;
}

/** En vare. Hver enhet er en egen gjenstand som tar `size` ruter, både under disken og på bordet. */
export interface Product {
  kind: 'product';
  id: string;
  name: string;
  emoji: string;
  wholesale: number; // innkjøpspris per enhet
  basePrice: number; // «normal» utsalgspris kundene forventer
  baseDemand: number; // forventet salg per spilltime på en middels plass
  image?: string; // eget bilde i stedet for emoji (fra client/public)
  size: Size;
  sprite: number; // hvor stor varen tegnes på bordet (1 = én rute)
  craftedOnly?: boolean; // kan ikke kjøpes i nettbutikken – må lages i kjelen eller en maskin
  rare?: number; // sjelden: sjansen (0–1) for at en butikk har den en gitt dag, og da bare 1–2 stk
  brand: string; // produsenten på etiketten når varen er kjøpt i butikk
  category: Category; // se shared/categories.ts
  shady?: { exposeChance: number; reputationHit: number; lines: string[] };
  /**
   * Kamuflert luguber vare (Bestemors hostesaft): Tilsynsmannen ser bare en uskyldig flaske og tar den ikke, og
   * ingen sladrer om den. Men står den på bordet om dagen, kjøper noen den som vanlig hostesaft (`dayShare` av
   * etterspørselen), og hvert slikt salg koster `repHit` omdømme og en offentlig hendelse.
   */
  disguise?: { dayShare: number; repHit: number; lines: string[] };
  divisive?: Divisive;
  /** Varer i samme familie (f.eks. smultringer med ulik glasur) deler etterspørselen: flere varianter gir ikke flere kunder. */
  family?: string;
  /** Lovlig vare som selges både på dagmarkedet og nattmarkedet (powerbanken). */
  allHours?: boolean;
}

/**
 * Delte meninger (anisdrops, lutefisk): noen elsker varen, andre tåler den ikke.
 * Mens den står på bordet (og boden er åpen), kommer `avoid` færre kunder til resten av varene,
 * og hver time er det `hateChance` for at noen klager høylytt (omdømme −rep, offentlig hendelse).
 * Hver solgte enhet har `loveChance` for at en fan skryter (omdømme +rep, offentlig hendelse).
 * Linjene bruker {stall} for bodnavnet.
 */
export interface Divisive {
  avoid: number;
  hateChance: number;
  loveChance: number;
  rep: number;
  hate: string[];
  love: string[];
}

/**
 * Hva etiketten på en vare sier. `store` = butikkjøpt (merket), `home` = laget i kjelen din,
 * `forged` = butikkvare der du har skrevet «Hjemmelaget» med penn. Kundene ser ikke forskjell
 * på `home` og `forged` – det gjør Tilsynsmannen.
 */
export type Label = 'store' | 'home' | 'forged';
export const isHomemade = (label: Label | undefined) => label === 'home' || label === 'forged';
/** Nøkkelen i prislista for hjemmelaget (og «Hjemmelaget» skrevet med penn): egen pris ved siden av den butikkjøpte. */
export const homePriceKey = (productId: string) => `${productId}#home`;
/**
 * Prisen boden tar for varen. Hjemmelaget har egen pris; er den ikke satt, gjelder den vanlige prisen
 * (som før det fantes egen pris), og ellers grunnprisen.
 */
export function priceIn(prices: Record<string, number>, productId: string, homemade = false): number {
  return (homemade ? prices[homePriceKey(productId)] : undefined) ?? prices[productId] ?? PRODUCT_BY_ID[productId].basePrice;
}

/** Verktøy fra Klas Olsen (1×1). Ligger under disken; hva de kan brukes til, finner man ut selv. */
export interface Tool {
  kind: 'tool';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  price: number;
  size: Size;
  blurb: string; // butikkteksten – sier med vilje ikke hva verktøyet er til
  sheets?: number; // papirblokka: antall ark når den er ny
  dealerOnly?: boolean; // selges ikke hos Klas Olsen – bare hos Fyren bak containeren
  decor?: string; // innpakket pynt fra Dekoringen (shared/decor.ts): trykk for å henge den opp på fronten
  tapet?: string; // tapetrull (shared/wallpaper.ts): trykk for å sette tapeten opp på bakveggen
  recipes?: string[]; // oppskriftshefte: oppskriftene (BOOK-id) som står i heftet, som om du hadde lapp på hver
  tabs?: { title: string; recipes: string[] }[]; // oppskriftshefte: fanene når du blar i heftet
  fromDay?: number; // selges hos Klas Olsen først fra denne datoen (måned × 100 + dag), f.eks. Juleheftet
}

/** Et ark du har laget selv: avskrevet oppskrift eller utklipt etterlysning (1×1). */
export interface Doc {
  kind: 'doc';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  size: Size;
}

/** En oppbevaringseske. Tar `size` ruter under disken, men rommer et eget rutenett inni. */
export interface Container {
  kind: 'container';
  id: string;
  name: string;
  emoji: string;
  image?: string; // eget bilde i stedet for emoji (fra client/public)
  price: number;
  size: Size;
  inner: GridSize;
  shopBag?: boolean; // butikkpose: kommer med leveranser, selges ikke hos Klas Olsen
  safe?: boolean; // safe: låst med en firesifret kode (kodelappen følger med)
  imageOpen?: string; // bilde når safen er låst opp (bilen: bagasjerommet åpent)
  backpack?: boolean; // ryggsekk: bæres på ryggen
  car?: boolean; // bilen: står parkert ved boden, inner = bagasjerommet
  docFolder?: { tabs: number; tabGrid: GridSize }; // dokumentmappe: faner over hverandre i inner (hver fane er tabGrid)
}

/** Avisa fra postkassa. Kan ikke kjøpes eller selges; hver gjenstand er én utgave. */
export interface Newspaper {
  kind: 'paper';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  size: Size;
}

/** Råvare til kjelen. Kan kjøpes hos grossisten, men kundene vil ikke ha den. */
export interface Ingredient {
  kind: 'ingredient';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  price: number; // 0 = kan ikke kjøpes (f.eks. svidd klump)
  size: Size;
  rare?: number; // sjelden: sjansen (0–1) for at en butikk har den en gitt dag, og da bare 2–4 stk
  dealerOnly?: boolean; // finnes ikke i nettbutikkene – bare hos Fyren bak containeren
}

/** Kokeplate med kjele: to rutenett (råvarer inn, ferdig ut), av/på og styrke 1–4. */
export interface Kettle {
  kind: 'kettle';
  id: string;
  name: string;
  emoji: string;
  image: string; // bilde når den er av; påslått: images[styrke - 1]
  images: string[];
  size: Size;
  input: GridSize;
  output: GridSize;
  sprite: number;
}

/** Posebretter: en maskin (som kjelen) med to rutenett – poser inn, sammenbretta poser ut. */
export interface Folder {
  kind: 'folder';
  id: string;
  name: string;
  emoji: string;
  image: string; // av
  imageOn: string; // på
  size: Size;
  input: GridSize;
  output: GridSize;
  sprite: number;
  kw: number; // mens den står på
  mode: 'fold' | 'shred' | 'kaster'; // posebretter: bretter poser · makuleringsmaskin: makulerer papir og poser · opp-kaster: legger varer på bordet
  perHour: number; // så mange ting den tar per time
}

/** En sammenbrettet handlepose (1×1). Kan brettes ut igjen til den fulle posen (`bag`) uten maskin. */
export interface FoldedBag {
  kind: 'folded';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  size: Size;
  bag: string; // hvilken butikkpose den bretter ut til (tom = kan ikke brettes ut, f.eks. flatpakket papp)
}

/** Forsikringsbevis (1×1). Gjelder så lenge det ligger hos deg og ikke i søpla. */
export interface Policy {
  kind: 'policy';
  id: string;
  name: string;
  emoji: string;
  image: string;
  size: Size;
  insurance: InsuranceKind;
}

/**
 * Elektrisk utstyr fra Klas Olsen som står under disken: ekstra grenuttak (forgrenere som plugges
 * i grenuttaket på stolpen) og sikringsboksen (vippebrytere per apparat og strømmåleren).
 */
export interface Electric {
  kind: 'electric';
  id: string;
  name: string;
  emoji: string;
  image: string;
  price: number;
  size: Size;
  blurb: string;
  max?: number; // hvor mange man kan eie
  fusebox?: FuseboxKind; // sikringsbokser: hva slags sikringer den har
  imageOff?: string; // bilde når boden er uten strøm (grenuttaket av eller hovedsikringen gått)
  dealerOnly?: boolean; // selges ikke hos Klas Olsen – bare hos Fyren bak containeren
  hangs?: string; // innpakket apparat fra Klas Olsen (lyslenke, alarm …): trykk på det, så henges det opp på boden
}

/**
 * Sikringsboksene. screw = skrusikringer (ryker, byttes). auto = automatsikringer (vippes opp igjen).
 * smart = automatsikringer som slår seg på igjen av seg selv. bypass = forbikoblet: ingen sikringer, og måleren står stille.
 */
export type FuseboxKind = 'screw' | 'auto' | 'smart' | 'bypass';

/**
 * En maskin med programmer (bakemaskin, strikkemaskin, dekormaskin): råvarer inn, ferdige varer ut.
 * Velg program, slå den på; den bruker `hours` timer per omgang og lager hjemmelagde varer.
 */
export interface Maker {
  kind: 'maker';
  id: string;
  name: string;
  emoji: string;
  image: string;
  imageOn: string; // når den går
  /** Når den faktisk lager noe (frityrgryta: smultringer i oljen). Uten: imageOn. */
  imageBusy?: string;
  size: Size;
  input: GridSize;
  output: GridSize;
  sprite: number;
  kw: number; // mens den står på
  verb: string; // «Baker», «Strikker» …
  programs: MakerProgram[];
  /** Går i salgsrundene (hvert 5. minutt) i stedet for hver time: frityrgryta (shared/fryer.ts). */
  fast?: boolean;
  /** Olje som fylles på: råvaren, og hvor mange porsjoner én holder til. Ligger i råvarefeltet til den trengs. */
  oil?: { ingredient: string; portions: number };
}
export interface MakerProgram {
  id: string;
  name: string;
  inputs: Record<string, number>;
  outputs: Record<string, number>;
  hours: number; // kan være en brøk (frityrgryta: 10 minutter = 1/6)
  /** Maskinen kan den fra før: trenger ingen lapp, og står ikke i avisa. */
  builtin?: boolean;
}

/** Oppladbart batteri (1×1). Settes i batteriplassen på en maskin, eller i ladestasjonen. */
export interface Battery {
  kind: 'battery';
  id: string;
  name: string;
  emoji: string;
  image: string;
  price: number;
  size: Size;
  capacity: number; // kWh
}

/** Ladestasjon: et lite rutenett med plass til batterier som lades mens den har strøm. */
export interface Charger {
  kind: 'charger';
  id: string;
  name: string;
  emoji: string;
  image: string;
  size: Size;
  input: GridSize;
  output: GridSize; // ubrukt (samme form som de andre maskinene)
  sprite: number;
}

/**
 * Maskinmodul (2×2 kretskort) fra Klas Olsen. Settes i modulplassen på en maskin (én per maskin), kan flyttes
 * mellom maskiner. Tre grader: Enkel (grønt kort), Utvidet (blått) og Fullutstyrt (lilla). Effektene: shared/modules.ts.
 */
export interface Module {
  kind: 'module';
  id: string;
  name: string;
  emoji: string;
  image: string;
  price: number;
  size: Size;
  effect: ModuleEffect;
  grade: 1 | 2 | 3;
  blurb: string;
}
export type ModuleEffect = 'turbo' | 'sparing' | 'langtid' | 'termostat' | 'hvile' | 'utmating' | 'innmating' | 'autobretting' | 'gripearm';

/** Kassettspilleren: står under disken, plugges i grenuttaket og har en kassettplass (inn-feltet, 1×1). */
export interface Player {
  kind: 'player';
  id: string;
  name: string;
  emoji: string;
  image: string; // av
  imageOn: string; // spiller
  imageOnPirate: string; // spiller med piratkassett i første luke
  imageOnPirateRight?: string;
  imageOnPirates?: string;
  size: Size;
  input: GridSize;
  output: GridSize; // ubrukt (samme form som de andre maskinene)
  sprite: number;
  kw: number;
}
/** En kassett (1×1). `song` = lydfila i client/public/musikk (uten .mp3). Piratkassetten er et blandebånd. */
export interface Tape {
  kind: 'tape';
  id: string;
  name: string;
  emoji: string;
  image: string;
  price: number;
  size: Size;
  song: string;
  title: string;
  blurb: string;
  pirate?: boolean;
  eaten?: boolean; // båndsalat: spiller ikke lenger
  dealerOnly?: boolean;
}

/**
 * Modulutvidelse (1×2) fra Klas Olsen: står rett inntil venstre eller høyre side av en maskin (under disken eller
 * på bordet) og gir maskinen en modulplass til på den siden. Den har sin egen batteriplass og virker bare med
 * strøm på batteriet. Se shared/modules.ts.
 */
export interface Extension {
  kind: 'extension';
  id: string;
  name: string;
  emoji: string;
  image?: string;
  price: number;
  size: Size;
  kw: number; // det utvidelsen tapper fra batteriet sitt per time mens maskinen jobber
  blurb: string;
}

export type ItemType = Battery | Charger | Product | Container | Newspaper | Ingredient | Kettle | Folder | FoldedBag | Policy | Tool | Doc | Electric | Maker | Module | Player | Tape | Extension;

// Kontorrekvisita hos Klas Olsen.
// Oppskriftsheftene: til sammen står alle vanlige oppskrifter (ikke hemmelige eller lugubre) i nøyaktig ett hefte.
// Prisen er 120 kr per oppskrift minus 1 krone, så det lønner seg å kjøpe heftet framfor å vente på avisa.
const recipeBookPrice = (tabs: { recipes: string[] }[]) => 120 * tabs.reduce((n, t) => n + t.recipes.length, 0) - 1;

/** Fanene i «Julebakst». Heftet gir alle oppskriftene i fanene. */
const JULEBAKST_TABS = [
  { title: 'Pepperkaker', recipes: ['bakemaskin:stjerner', 'bakemaskin:hjerter', 'bakemaskin:pose'] },
  { title: 'Småkaker', recipes: ['bakemaskin:sandkaker', 'bakemaskin:serinakaker', 'bakemaskin:berlinerkranser'] },
  { title: 'Krumkaker og snipper', recipes: ['bakemaskin:krumkaker', 'bakemaskin:snipper'] },
];

const JULEHEFTE_TABS = [
  { title: 'Pepperkakehus', recipes: ['bakemaskin:pepperkakehus'] },
  { title: 'Kransekake', recipes: ['bakemaskin:kransekake'] },
  { title: 'Lussekatter', recipes: ['bakemaskin:lussekatter'] },
  { title: 'Til julebordet', recipes: ['bakemaskin:lefser'] },
];

const STRIKKEBOKA_TABS = [
  { title: 'Hender og hals', recipes: ['strikkemaskin:votter', 'strikkemaskin:skjerf', 'strikkemaskin:pulsvarmere', 'strikkemaskin:alpakkaskjerf'] },
  { title: 'Hode og føtter', recipes: ['strikkemaskin:nisselue', 'strikkemaskin:julestrompe'] },
  { title: 'Kosedyr', recipes: ['strikkemaskin:bamse'] },
];

const PYNTEBREVET_TABS = [
  { title: 'Til treet', recipes: ['dekormaskin:julekuler', 'dekormaskin:glasshjerter', 'dekormaskin:gullkuler', 'dekormaskin:toppstjerne'] },
  { title: 'Til veggen og døra', recipes: ['dekormaskin:julekrans', 'dekormaskin:trenisser'] },
  { title: 'Leketøy', recipes: ['dekormaskin:snurrebasser', 'dekormaskin:tretog', 'dekormaskin:spilledaser'] },
];

const VARM_DRIKKE_TABS = [
  { title: 'Uten alkohol', recipes: ['glogg', 'eplemost', 'julekaffe', 'kakao', 'julete'] },
  { title: 'Med alkohol', recipes: ['koseglogg', 'styrkeglogg', 'cider'] },
];

const GODTERI_GROT_TABS = [
  { title: 'Godteri', recipes: ['mandler', 'marsipan', 'fudge', 'karamell', 'kandisert'] },
  { title: 'Grøt og mat', recipes: ['grot', 'risengrynsgrot', 'polse', 'syltetoy'] },
];

export const TOOLS: Tool[] = [
  { kind: 'tool', id: BALACLAVA_ID, name: 'Finlandshette', emoji: '🥷', image: BALACLAVA_ICON, price: 149, size: { w: 2, h: 2 }, blurb: 'Svart strikk med én sprekk til øynene. Tas på i speilet på bilen.', dealerOnly: true },
  { kind: 'tool', id: 'skinnhansker', name: 'Skinnhansker', emoji: '🧤', image: '/art/verktoy/skinnhansker.png', price: 179, size: { w: 2, h: 1 }, blurb: 'Tynne, svarte skinnhansker. Tas på i speilet på bilen.', dealerOnly: true },
  { kind: 'tool', id: 'penn', name: 'Penn', emoji: '🖊️', image: '/art/verktoy/penn.png', price: 29, size: { w: 2, h: 1 }, blurb: 'En helt vanlig kulepenn. Blått blekk.' },
  { kind: 'tool', id: 'papirblokk', name: 'Papirblokk', emoji: '📒', image: '/art/verktoy/papirblokk.png', price: 49, size: { w: 2, h: 2 }, blurb: 'Ti blanke ark. Linjerte.', sheets: 10 },
  { kind: 'tool', id: 'skrutrekker', name: 'Skrutrekker', emoji: '🪛', image: '/art/elektro/skrutrekker.png', price: 89, size: { w: 2, h: 1 }, blurb: 'Stjerne og flat. Passer til det meste med skruer i.' },
  { kind: 'tool', id: 'telefon', name: 'Smarttelefon', emoji: '📱', image: '/art/telefon/telefon.png', price: 499, size: { w: 2, h: 3 }, blurb: 'Klokke, bank, nettbutikk og varsler. Du fikk en da du åpnet boden.' },
  { kind: 'tool', id: 'teiprull', name: 'Pakketeip', emoji: '🧻', image: '/art/verktoy/teiprull.png', price: 39, size: { w: 2, h: 2 }, blurb: 'Brun pakketeip. Rekker til fem kartonger. Teipede kartonger kan sendes og selges på Funnet.no.' },
  { kind: 'tool', id: 'lupe', name: 'Forstørrelsesglass', emoji: '🔍', image: '/art/verktoy/lupe.png', price: 129, size: { w: 2, h: 2 }, blurb: 'Gjør små ting store. Nyttig for den som vil se nøyere etter.' },
  { kind: 'tool', id: 'saks', name: 'Saks', emoji: '✂️', image: '/art/verktoy/saks.png', price: 79, size: { w: 2, h: 2 }, blurb: 'Skarp. Pass på fingrene.' },
  { kind: 'tool', id: 'boksinndeler', name: 'Boksinndeler', emoji: '🧱', image: '/art/boksinndeler.png', price: 249, size: { w: 2, h: 1 }, blurb: 'Skillevegg i hard plast med etikettholder. Passer i plastkassa med lokk.' },
  // Oppskriftshefte: maskinen viser programmene i heftet, akkurat som med avskrevne lapper.
  {
    kind: 'tool',
    id: 'julebakst',
    name: 'Julebakst',
    emoji: '📕',
    image: '/art/verktoy/julebakst.png',
    price: recipeBookPrice(JULEBAKST_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Oppskriftshefte til bakemaskinen: pepperkaker (stjerner, hjerter og pose), sandkaker, serinakaker, berlinerkranser, krumkaker og sirupssnipper.',
    tabs: JULEBAKST_TABS,
    recipes: JULEBAKST_TABS.flatMap((t) => t.recipes),
  },
  // Juleheftet: resten av bakemaskinen – de store julenummerne og lefser. Ingen overlapp med Julebakst;
  // julehefte.ts sjekker at de to heftene til sammen dekker historieoppskriftene (STORY_RECIPES; den kan ikke
  // importeres hit uten en importsirkel).
  {
    kind: 'tool',
    id: 'julehefte',
    name: 'Juleheftet',
    emoji: '📗',
    image: '/art/verktoy/julehefte.png',
    price: recipeBookPrice(JULEHEFTE_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Klas Olsens eget julehefte til bakemaskinen. De store julenummerne: pepperkakehus, kransekake og lussekatter, og lefser til julebordet. Småkakene står i Julebakst.',
    tabs: JULEHEFTE_TABS,
    recipes: JULEHEFTE_TABS.flatMap((t) => t.recipes),
  },
  {
    kind: 'tool',
    id: 'strikkeboka',
    name: 'Strikkeboka',
    emoji: '🧶',
    image: '/art/verktoy/strikkeboka.png',
    price: recipeBookPrice(STRIKKEBOKA_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Oppskriftshefte til strikkemaskinen: votter, skjerf, pulsvarmere, alpakkaskjerf, nisselue, julestrømpe og strikket bamse.',
    tabs: STRIKKEBOKA_TABS,
    recipes: STRIKKEBOKA_TABS.flatMap((t) => t.recipes),
  },
  {
    kind: 'tool',
    id: 'pyntebrevet',
    name: 'Pyntebrevet',
    emoji: '🎨',
    image: '/art/verktoy/pyntebrevet.png',
    price: recipeBookPrice(PYNTEBREVET_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Oppskriftshefte til dekormaskinen: julekuler, glasshjerter, gullkuler, toppstjerne, julekrans, malte trenisser, snurrebasser, tretog og julespilledåse.',
    tabs: PYNTEBREVET_TABS,
    recipes: PYNTEBREVET_TABS.flatMap((t) => t.recipes),
  },
  {
    kind: 'tool',
    id: 'varm-drikke',
    name: 'Varm drikke',
    emoji: '☕',
    image: '/art/verktoy/varm-drikke.png',
    price: recipeBookPrice(VARM_DRIKKE_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Oppskriftshefte til kjelen: alt det varme å drikke, med og uten alkohol. Hva som skal i, og hvilken styrke.',
    tabs: VARM_DRIKKE_TABS,
    recipes: VARM_DRIKKE_TABS.flatMap((t) => t.recipes),
  },
  {
    kind: 'tool',
    id: 'godteri-og-grot',
    name: 'Godteri og grøt',
    emoji: '🍬',
    image: '/art/verktoy/godteri-og-grot.png',
    price: recipeBookPrice(GODTERI_GROT_TABS),
    size: { w: 2, h: 2 },
    blurb: 'Oppskriftshefte til kjelen: brente mandler, marsipangriser, fudge, fløtekarameller, kandiserte epler, grøt, pølse i lompe og syltetøy.',
    tabs: GODTERI_GROT_TABS,
    recipes: GODTERI_GROT_TABS.flatMap((t) => t.recipes),
  },
  // Kundesalgsboka: ligger den i boden, selger du lettere til dem som «bare kikker», og du lærer av hver kunde (shared/leads.ts).
  {
    kind: 'tool',
    id: 'kundesalgsboka',
    name: 'Kundesalgsboka',
    emoji: '📘',
    image: '/art/verktoy/kundesalgsboka.png',
    price: 499,
    size: { w: 2, h: 2 },
    blurb: '«Se kunden, still spørsmål, pek på varen.» Med boka i boden blir du flinkere for hver kunde som bare kikker.',
  },
  { kind: 'tool', id: 'sapestykke', name: 'Såpestykke', emoji: '🧼', image: '/art/verktoy/sapestykke.png', price: 19, size: { w: 2, h: 2 }, blurb: 'Myk, hvit såpe i en blokk. Lukter rent.' },
  // Fra Fyren bak containeren (selges ikke hos Klas Olsen):
  { kind: 'tool', id: 'nokkelmaskin', name: 'Nøkkelmaskin', emoji: '🛠️', image: '/art/verktoy/nokkelmaskin.png', price: 900, size: { w: 3, h: 3 }, blurb: 'Fil, klemme og sveiv. Lager en nøkkel etter et avtrykk.', dealerOnly: true },
  { kind: 'tool', id: 'blank_nokkel', name: 'Blank nøkkel', emoji: '🗝️', image: '/art/verktoy/blank-nokkel.png', price: 30, size: { w: 2, h: 2 }, blurb: 'Et nøkkelemne uten tagger.', dealerOnly: true },
];
export const PEN = 'penn';
export const PAD = 'papirblokk';
/** Plastkassa kan deles i faner med boksinndelere: én ny fane per inndeler, høyst tre faner. */
export const PLASTIC_BOX = 'plastkasse';
export const DIVIDER = 'boksinndeler';
export const MAX_BOX_TABS = 3;
/** Kakeboksen: én av hver av de sju småkakene. Den første ligger i midten på bildet (tools/syv-slag.py). */
export const COOKIE_BOX = 'kakeboks';
export const COOKIE_BOX_FULL = 'syv_slag';
/** Pepperkakehuset: kan få et navn skrevet på med penn (bestillinger), og et hus med navn selges ikke til andre. */
export const GINGER_HOUSE = 'pepperkakehus';
/** Det tyven etterlater når han knuser et pepperkakehus på bordet: biter som kan selges billig. */
export const GINGER_RUBBLE = 'pepperkakehus_knust';
export const COOKIE_SORTS = ['krumkake', 'pepperkake_stjerne', 'pepperkake_hjerte', 'sirupssnipp', 'sandkake', 'serinakake', 'berlinerkrans'];
export const SCISSORS = 'saks';
export const LOUPE = 'lupe';
/** Er dette en safe (liten eller stor)? */
export const isSafe = (typeId: string) => {
  const t = ITEM_TYPES[typeId];
  return t?.kind === 'container' && !!t.safe;
};
export const CODE_NOTE = 'kodelapp';
/** Brevet fra Statistisk Lokal Byrå om feil svar (shared/slb.ts). */
export const SLB_LETTER = 'brev_slb';
export const LICENSE_DOC = 'skjenkebevilling'; // dokumentet fra kommunen – bevillingen gjelder så lenge du har det
export const TEXT_NOTE = 'notat';
export const NOTE_MAX = 140; // tegn på et notat
export const SCREWDRIVER = 'skrutrekker';
export const PHONE = 'telefon';

export const DOCS: Doc[] = [
  { kind: 'doc', id: 'oppskrift', name: 'Avskrevet oppskrift', emoji: '📝', image: '/art/verktoy/oppskrift.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'skjenkebevilling', name: 'Skjenkebevilling', emoji: '📜', image: '/art/verktoy/skjenkebevilling.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'brev_slb', name: 'Brev fra Statistisk Lokal Byrå', emoji: '✉️', image: '/art/verktoy/brev-slb.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'kodelapp', name: 'Kodelapp', emoji: '🔢', image: '/art/verktoy/kodelapp.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'notat', name: 'Notat', emoji: '🗒️', image: '/art/verktoy/notat.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'sapeavtrykk', name: 'Såpeavtrykk', emoji: '🧼', image: '/art/verktoy/sapeavtrykk.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'kopinokkel', name: 'Kopinøkkel', emoji: '🔑', image: '/art/verktoy/kopinokkel.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'etterlysning', name: 'Etterlysning', emoji: '🧾', image: '/art/verktoy/etterlysning.png', size: { w: 2, h: 2 } },
];
// Rabattkupong (klippet ut av avisa) og gavekort fra butikkenes selgere.
DOCS.push(
  { kind: 'doc', id: 'kupong', name: 'Rabattkupong', emoji: '🎟️', image: '/art/verktoy/kupong.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'gavekort_kiwi', name: 'KIWI-gavekort', emoji: '🎁', image: '/art/verktoy/gavekort-kiwi.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'gavekort_rema', name: 'REMA 1000-gavekort', emoji: '🎁', image: '/art/verktoy/gavekort-rema.png', size: { w: 2, h: 2 } },
  { kind: 'doc', id: 'gavekort_extra', name: 'Extra-gavekort', emoji: '🎁', image: '/art/verktoy/gavekort-extra.png', size: { w: 2, h: 2 } },
  // Kommer av og til i postkassa: én gratis levering (shared/shop.ts, SHIP_COUPON).
  { kind: 'doc', id: 'fraktkupong', name: 'Fraktkupong (gratis levering)', emoji: '🚚', image: '/art/verktoy/fraktkupong.png', size: { w: 2, h: 2 } },
);
export const COUPON = 'kupong';
export const RECIPE_NOTE = 'oppskrift';
/** Oppskriftene i et oppskriftshefte (tom liste for alt annet). */
export const bookRecipes = (typeId: string): string[] => (ITEM_TYPES[typeId] as { recipes?: string[] } | undefined)?.recipes ?? [];
/** Gir denne gjenstanden oppskriften: en avskrevet lapp med den, eller et hefte der den står? */
export const hasRecipe = (i: { typeId: string; recipe?: string }, id: string) => (i.typeId === RECIPE_NOTE && i.recipe === id) || bookRecipes(i.typeId).includes(id);
/** Alle oppskriftene en gjenstand gir (lapp eller hefte). */
export const recipesOf = (i: { typeId: string; recipe?: string }): string[] => (i.typeId === RECIPE_NOTE ? (i.recipe ? [i.recipe] : []) : bookRecipes(i.typeId));
export const WANTED = 'etterlysning';

// Plassholdere med emoji til de får tegning.
export const INGREDIENTS: Ingredient[] = [
  { kind: 'ingredient', id: 'baer', name: 'Tyttebær', emoji: '🍒', image: '/art/ravarer/baer.png', price: 10, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'sukker', name: 'Sukker', emoji: '🧊', image: '/art/ravarer/sukker.png', price: 5, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'flote', name: 'Fløte', emoji: '🥛', image: '/art/ravarer/flote.png', price: 12, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'mandler', name: 'Mandler', emoji: '🌰', image: '/art/ravarer/mandler.png', price: 18, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'mel', name: 'Hvetemel', emoji: '🌾', image: '/art/ravarer/mel.png', price: 6, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'ris', name: 'Grøtris', emoji: '🍚', image: '/art/ravarer/ris.png', price: 15, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'egg', name: 'Egg', emoji: '🥚', image: '/art/ravarer/egg.png', price: 25, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'melk', name: 'Helmelk', emoji: '🥛', image: '/art/ravarer/melk.png', price: 10, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'smor', name: 'Smør', emoji: '🧈', image: '/art/ravarer/smor.png', price: 15, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'garn', name: 'Garnnøste', emoji: '🧶', image: '/art/ravarer/garn.png', price: 25, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'glassemne', name: 'Glassemne', emoji: '🔮', image: '/art/ravarer/glassemne.png', price: 8, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'maling', name: 'Glassmaling', emoji: '🎨', image: '/art/ravarer/maling.png', price: 6, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'treemne', name: 'Treemne', emoji: '🪵', image: '/art/ravarer/treemne.png', price: 7, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'sirup', name: 'Sirup', emoji: '🍯', image: '/art/ravarer/sirup.png', price: 8, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'kakaopulver', name: 'Kakaopulver', emoji: '🟤', image: '/art/ravarer/kakaopulver.png', price: 10, size: { w: 2, h: 2 } },
  // Råvarer til julekaffe og julete.
  { kind: 'ingredient', id: 'kaffe', name: 'Filterkaffe', emoji: '🫘', image: '/art/ravarer/kaffe.png', price: 20, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'te', name: 'Teposer', emoji: '🍃', image: '/art/ravarer/te.png', price: 15, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'epler', name: 'Epler', emoji: '🍏', image: '/art/ravarer/epler.png', price: 4, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'eplemost', name: 'Eplemost', emoji: '🧃', image: '/art/ravarer/eplemost.png', price: 15, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'polser', name: 'Pølser (pakke)', emoji: '🌭', image: '/art/ravarer/polser.png', price: 35, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'lomper', name: 'Lomper (pakke)', emoji: '🫓', image: '/art/ravarer/lomper.png', price: 12, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'granbar', name: 'Granbar', emoji: '🌲', image: '/art/ravarer/granbar.png', price: 9, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'kongler', name: 'Kongler', emoji: '🌰', image: '/art/ravarer/kongler.png', price: 6, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'fyll', name: 'Fyllvatt', emoji: '☁️', image: '/art/ravarer/fyll.png', price: 5, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'bladgull', name: 'Bladgull', emoji: '✨', image: '/art/ravarer/bladgull.png', price: 40, size: { w: 2, h: 2 }, rare: 0.15 },
  { kind: 'ingredient', id: 'safran', name: 'Safran', emoji: '🌼', image: '/art/ravarer/safran.png', price: 35, size: { w: 2, h: 2 }, rare: 0.2 },
  { kind: 'ingredient', id: 'alpakkagarn', name: 'Alpakkagarn', emoji: '🦙', image: '/art/ravarer/alpakkagarn.png', price: 60, size: { w: 2, h: 2 }, rare: 0.15 },
  // Frityrgryta (shared/fryer.ts): olje fylles på gryta, glasur strykes på smultringene. Grafikken er bestilt (GRAFIKK.md).
  { kind: 'ingredient', id: 'olje', name: 'Matolje', emoji: '🫗', image: '/art/ravarer/olje.png', price: 29, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'glasur_rod', image: '/art/ravarer/glasur-rod.png', name: 'Rød glasur', emoji: '🔴', price: 19, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'glasur_gronn', image: '/art/ravarer/glasur-gronn.png', name: 'Grønn glasur', emoji: '🟢', price: 19, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'glasur_hvit', image: '/art/ravarer/glasur-hvit.png', name: 'Hvit glasur', emoji: '⚪', price: 15, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'glasur_gull', image: '/art/ravarer/glasur-gull.png', name: 'Gullglasur', emoji: '🟡', price: 59, size: { w: 2, h: 2 }, rare: 0.15 },
  { kind: 'ingredient', id: 'gjaer', name: 'Gjær', emoji: '🧫', image: '/art/ravarer/gjaer.png', price: 6, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'falsk_logo', name: 'Falsk logo', emoji: '🏷️', image: '/art/ravarer/falsk-logo.png', price: 45, size: { w: 2, h: 2 }, dealerOnly: true },
  { kind: 'ingredient', id: 'mikroplast', name: 'Mikroplast', emoji: '🫧', image: '/art/ravarer/mikroplast.png', price: 0, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'feilbatch', name: 'Mislykket batch', emoji: '🫠', image: '/art/ravarer/feilbatch.png', price: 0, size: { w: 2, h: 2 } },
  { kind: 'ingredient', id: 'svidd', name: 'Svidd klump', emoji: '🪨', image: '/art/ravarer/svidd.png', price: 0, size: { w: 2, h: 2 } },
];

export const KETTLE: Kettle = {
  kind: 'kettle',
  id: 'kjele',
  name: 'Kokeplate med kjele',
  emoji: '🍲',
  image: '/art/kjele/off.png',
  images: [1, 2, 3, 4].map((n) => `/art/kjele/on${n}.png`),
  size: { w: 4, h: 4 },
  input: { cols: 8, rows: 8 },
  output: { cols: 6, rows: 6 },
  sprite: 3.4,
};
export const KETTLE_KW_PER_LEVEL = 0.5;

// Brettemaskinen: bretter sammen tomme handleposer (1×1-klumper) og tomme pappkartonger
// (flatpakket papp), én per time mens den står på. Flatpakket papp kan ikke brettes ut igjen.
export const POSEBRETTER: Folder = {
  kind: 'folder',
  id: 'posebretter',
  name: 'Brettemaskin',
  emoji: '🗜️',
  image: '/art/posebretter/off.png',
  imageOn: '/art/posebretter/on.png',
  size: { w: 3, h: 2 },
  input: { cols: 6, rows: 6 }, // tomme poser (2×2) inn
  output: { cols: 6, rows: 6 }, // sammenbretta poser (1×1) ut
  sprite: 3,
  kw: 0.3,
  mode: 'fold',
  perHour: 1,
};
export const FOLDER_KW = POSEBRETTER.kw;

// Makuleringsmaskinen: papir (aviser, lapper, kuponger, gavekort, forsikringsbevis) forsvinner helt.
// Plastposer kan bli til mikroplast – og mikroplast i søpla liker ikke Tilsynsmannen.
export const SHREDDER: Folder = {
  kind: 'folder',
  id: 'makulator',
  name: 'Makuleringsmaskin',
  emoji: '🧻',
  image: '/art/maskiner/makulator.png',
  imageOn: '/art/maskiner/makulator-pa.png',
  size: { w: 3, h: 3 },
  input: { cols: 8, rows: 8 },
  output: { cols: 8, rows: 4 }, // bare mikroplast kommer ut
  sprite: 2,
  kw: 0.2,
  mode: 'shred',
  perHour: 2,
};
// Opp-kasteren: én salgsvare i mønsterplassen. Den henter samme vare under disken og legger den på bordet
// når det er plass, fire i timen. En hjemmesnekret, skranglete oppfinnelse (3×4: løftearm, tannhjul, snorheis).
// Trekker mye strøm. Tar bare turbo-, sparings-, hvile- og gripearmmodulen.
export const KASTER: Folder = {
  kind: 'folder',
  id: 'oppkaster',
  name: 'Opp-kaster',
  emoji: '🦾',
  image: '/art/maskiner/oppkaster.png',
  imageOn: '/art/maskiner/oppkaster-pa.png',
  size: { w: 3, h: 4 },
  input: { cols: 3, rows: 3 }, // mønsterplassen: én salgsvare (den største er 3×3)
  output: { cols: 1, rows: 1 }, // ubrukt: varene går rett på bordet
  sprite: 2.6,
  kw: 1.8,
  mode: 'kaster',
  perHour: 4,
};
export const FOLDERS: Folder[] = [POSEBRETTER, SHREDDER, KASTER];
export const FOLDER_BY_ID: Record<string, Folder> = Object.fromEntries(FOLDERS.map((f) => [f.id, f]));
export const MICROPLASTIC = 'mikroplast';
export const MICROPLASTIC_CHANCE = 0.5; // sjanse per makulert plastpose
export const MICROPLASTIC_FEE = 1; // kr per dag til byråkratifondet, resten av spillet, per mikroplast Tilsynsmannen finner i søpla

// Maskiner med programmer. Plassholder-tegninger til de får ekte grafikk.
export const MAKERS: Maker[] = [
  {
    kind: 'maker',
    id: 'bakemaskin',
    name: 'Bakemaskin',
    emoji: '🥮',
    image: '/art/maskiner/bakemaskin.png',
    imageOn: '/art/maskiner/bakemaskin-pa.png',
    size: { w: 4, h: 3 },
    input: { cols: 8, rows: 8 },
    output: { cols: 6, rows: 6 },
    sprite: 4, // størrelse på bordet (× 2,3cqw bredde)
    kw: 1.5,
    verb: 'Baker',
    programs: [
      { id: 'stjerner', name: 'Pepperkakestjerner', inputs: { mel: 1, smor: 1, sukker: 1 }, outputs: { pepperkake_stjerne: 4 }, hours: 2 },
      { id: 'hjerter', name: 'Pepperkakehjerter', inputs: { mel: 1, smor: 1, sukker: 1 }, outputs: { pepperkake_hjerte: 3 }, hours: 2 },
      { id: 'pose', name: 'Pose med pepperkaker', inputs: { mel: 2, smor: 1, sukker: 1 }, outputs: { pepperkakepose: 1 }, hours: 3 },
      { id: 'krumkaker', name: 'Krumkaker', inputs: { mel: 1, smor: 1, sukker: 1, flote: 1 }, outputs: { krumkake: 4 }, hours: 2 },
      { id: 'snipper', name: 'Sirupssnipper', inputs: { mel: 1, smor: 1, sirup: 1 }, outputs: { sirupssnipp: 5 }, hours: 2 },
      { id: 'lussekatter', name: 'Lussekatter', inputs: { mel: 1, smor: 1, safran: 1 }, outputs: { lussekatt: 4 }, hours: 2 },
      { id: 'kransekake', name: 'Kransekake', inputs: { mandler: 2, sukker: 2 }, outputs: { kransekake: 1 }, hours: 4 },
      { id: 'lefser', name: 'Lefser', inputs: { mel: 1, smor: 1, flote: 1 }, outputs: { lefse: 4 }, hours: 2 },
      { id: 'sandkaker', name: 'Sandkaker', inputs: { mel: 1, smor: 1, sukker: 1, mandler: 1 }, outputs: { sandkake: 5 }, hours: 2 },
      { id: 'serinakaker', name: 'Serinakaker', inputs: { mel: 1, smor: 2, sukker: 1 }, outputs: { serinakake: 6 }, hours: 2 },
      { id: 'berlinerkranser', name: 'Berlinerkranser', inputs: { mel: 1, smor: 1, sukker: 1, egg: 1 }, outputs: { berlinerkrans: 5 }, hours: 2 },
      { id: 'pepperkakehus', name: 'Pepperkakehus', inputs: { mel: 3, smor: 2, sukker: 2, sirup: 1 }, outputs: { pepperkakehus: 1 }, hours: 6 },
    ],
  },
  {
    kind: 'maker',
    id: 'strikkemaskin',
    name: 'Strikkemaskin',
    emoji: '🧶',
    image: '/art/maskiner/strikkemaskin.png',
    imageOn: '/art/maskiner/strikkemaskin-pa.png',
    size: { w: 5, h: 3 },
    input: { cols: 8, rows: 8 },
    output: { cols: 6, rows: 6 },
    sprite: 5.4, // størrelse på bordet (× 2,3cqw bredde)
    kw: 0.4,
    verb: 'Strikker',
    programs: [
      { id: 'votter', name: 'Votter', inputs: { garn: 3 }, outputs: { votter: 1 }, hours: 4 },
      { id: 'nisselue', name: 'Nisselue', inputs: { garn: 2 }, outputs: { nisselue: 1 }, hours: 3 },
      { id: 'julestrompe', name: 'Julestrømpe', inputs: { garn: 2 }, outputs: { julestrompe: 1 }, hours: 3 },
      { id: 'skjerf', name: 'Skjerf', inputs: { garn: 2 }, outputs: { skjerf: 1 }, hours: 3 },
      { id: 'pulsvarmere', name: 'Pulsvarmere', inputs: { garn: 1 }, outputs: { pulsvarmere: 2 }, hours: 2 },
      { id: 'alpakkaskjerf', name: 'Alpakkaskjerf', inputs: { alpakkagarn: 2 }, outputs: { alpakkaskjerf: 1 }, hours: 4 },
      { id: 'bamse', name: 'Strikket bamse', inputs: { garn: 2, fyll: 1 }, outputs: { bamse: 1 }, hours: 3 },
      { id: 'merkevotter', name: '«Merkevotter»', inputs: { garn: 2, falsk_logo: 1 }, outputs: { merkevotter: 1 }, hours: 3 },
    ],
  },
  {
    kind: 'maker',
    id: 'dekormaskin',
    name: 'Dekormaskin',
    emoji: '🎨',
    image: '/art/maskiner/dekormaskin.png',
    imageOn: '/art/maskiner/dekormaskin-pa.png',
    size: { w: 3, h: 4 },
    input: { cols: 8, rows: 8 },
    output: { cols: 6, rows: 6 },
    sprite: 3.8, // størrelse på bordet (× 2,3cqw bredde)
    kw: 0.8,
    verb: 'Maler',
    programs: [
      { id: 'julekuler', name: 'Julekuler', inputs: { glassemne: 1, maling: 1 }, outputs: { julekule: 2 }, hours: 1 },
      { id: 'glasshjerter', name: 'Glasshjerter', inputs: { glassemne: 1, maling: 1 }, outputs: { glasshjerte: 3 }, hours: 1 },
      { id: 'trenisser', name: 'Malte trenisser', inputs: { treemne: 1, maling: 1 }, outputs: { trenisse: 2 }, hours: 2 },
      { id: 'gullkuler', name: 'Gullkuler', inputs: { glassemne: 1, bladgull: 1 }, outputs: { gullkule: 2 }, hours: 2 },
      { id: 'toppstjerne', name: 'Toppstjerne', inputs: { glassemne: 1, bladgull: 1, maling: 1 }, outputs: { toppstjerne: 1 }, hours: 2 },
      { id: 'snurrebasser', name: 'Snurrebasser', inputs: { treemne: 1, maling: 1 }, outputs: { snurrebass: 3 }, hours: 1 },
      { id: 'tretog', name: 'Tretog', inputs: { treemne: 3, maling: 1 }, outputs: { tretog: 1 }, hours: 3 },
      { id: 'julekrans', name: 'Julekrans', inputs: { granbar: 2, kongler: 1 }, outputs: { julekrans: 1 }, hours: 2 },
      // Batteriet må være fulladet (shared/modules.ts: batteryInputsReady); det går med i spilledåsen.
      { id: 'spilledaser', name: 'Julespilledåse', inputs: { treemne: 1, glassemne: 1, maling: 1, batteri: 1 }, outputs: { julespilledase: 1 }, hours: 3 },
    ],
  },
  {
    // Steker én porsjon om gangen (shared/fryer.ts).
    kind: 'maker',
    id: FRYER_ID,
    name: 'Frityrgryte',
    emoji: '🍩',
    image: '/art/maskiner/frityrgryte.png',
    imageOn: '/art/maskiner/frityrgryte-pa.png',
    imageBusy: '/art/maskiner/frityrgryte-steker.png',
    size: { w: 3, h: 3 },
    input: { cols: 6, rows: 2 }, // én porsjon: mel, sukker og en flaske olje
    output: { cols: 6, rows: 3 },
    sprite: 3,
    kw: 2,
    verb: 'Steker',
    fast: true,
    oil: { ingredient: OIL, portions: OIL_PORTIONS },
    programs: [{ id: 'smultringer', name: 'Smultringer', inputs: { mel: 1, sukker: 1 }, outputs: { [SMULTRING]: 6 }, hours: 1 / 6, builtin: true }],
  },
];
export const BATTERIES: Battery[] = [
  { kind: 'battery', id: 'batteri', name: 'Batteri', emoji: '🔋', image: '/art/elektro/batteri.png', price: 149, size: { w: 1, h: 1 }, capacity: 2 },
  { kind: 'battery', id: 'batteri_pluss', name: 'Batteri+', emoji: '🔋', image: '/art/elektro/batteri-pluss.png', price: 279, size: { w: 1, h: 1 }, capacity: 4 },
  { kind: 'battery', id: 'batteri_pluss2', name: 'Batteri++', emoji: '🔋', image: '/art/elektro/batteri-pluss2.png', price: 499, size: { w: 1, h: 1 }, capacity: 8 },
];
export const BATTERY = BATTERIES[0];
export const BATTERY_BY_ID: Record<string, Battery> = Object.fromEntries(BATTERIES.map((b) => [b.id, b]));
export const isBattery = (typeId: string) => !!BATTERY_BY_ID[typeId];
/** Fulladet batteri → powerbanken det blir når du skriver på det med penn. */
export const POWERBANK_OF: Record<string, string> = { batteri: 'powerbank', batteri_pluss: 'powerbank_pluss', batteri_pluss2: 'powerbank_pluss2' };
/** Hvor mye et batteri rommer (kWh). */
export const capacityOf = (typeId: string) => BATTERY_BY_ID[typeId]?.capacity ?? 0;
export const CHARGER: Charger = {
  kind: 'charger',
  id: 'ladestasjon',
  name: 'Ladestasjon',
  emoji: '🔌',
  image: '/art/elektro/ladestasjon-0.png', // ladestasjon-1…4.png: med så mange batterier i
  size: { w: 3, h: 1 },
  input: { cols: 4, rows: 1 }, // fire batterier på rad
  output: { cols: 0, rows: 0 },
  sprite: 2,
};
/** Ladestasjonen trekker så mye per batteri som ikke er fullt. Litt går tapt som varme. */
export const CHARGE_KW = 0.5;
export const CHARGE_EFFICIENCY = 0.8;
/** Batteriplassen i en maskin. */
export const CELL_GRID: GridSize = { cols: 1, rows: 1 };
/**
 * Apparater som henger på boden og kan gå på batteri når de ikke får strøm (strømbrudd, sikring, ikke i kontakten).
 * Batteriet ligger på plassen «devcell», x = indeksen her.
 */
export const BATTERY_DEVICES = ['klokke', 'hoyttaleranlegg'] as const;
export const DEVCELL_GRID: GridSize = { cols: BATTERY_DEVICES.length, rows: 1 };
export const CASSETTE_PLAYER: Player = {
  kind: 'player',
  id: 'kassettspiller',
  name: 'Kassettspiller',
  emoji: '📻',
  image: '/art/maskiner/kassettspiller-av.png',
  imageOn: '/art/maskiner/kassettspiller-pa.png',
  imageOnPirate: '/art/maskiner/kassettspiller-pa-piratkassett.png',
  size: { w: 2, h: 1 },
  input: { cols: 1, rows: 1 },
  output: { cols: 0, rows: 0 },
  sprite: 0,
  kw: 0.05,
};
/**
 * Boomboxen: to kassettplasser, og den bytter kassett hver hele time. Da blir kundene ikke lei like fort,
 * for hver sang teller bare de timene den selv har gått.
 */
export const BOOMBOX: Player = {
  kind: 'player',
  id: 'boombox',
  name: 'Boombox',
  emoji: '📻',
  image: '/art/maskiner/boombox-av.png',
  imageOn: '/art/maskiner/boombox-pa.png',
  imageOnPirate: '/art/maskiner/boombox-pa-piratkassett.png',
  imageOnPirateRight: '/art/maskiner/boombox-pa-piratkassett-hoyre.png',
  imageOnPirates: '/art/maskiner/boombox-pa-piratkassetter.png',
  size: { w: 4, h: 2 },
  input: { cols: 2, rows: 1 },
  output: { cols: 0, rows: 0 },
  sprite: 0,
  kw: 0.08,
};
export const PLAYERS: Player[] = [CASSETTE_PLAYER, BOOMBOX];
/** Høyttaleranlegget henger på boden (et apparat, som alarmen) og kobles til kassettspilleren. */
export const SPEAKERS = 'hoyttaleranlegg';
/** Julemusikken (egne arrangementer, CC0; se musikk/lyd/LES-MEG.txt). Lydfilene ligger i client/public/musikk. */
export const SONGS = [
  { file: '01-glade-jul', title: 'Glade jul' },
  { file: '02-jingle-bells', title: 'Jingle Bells' },
  { file: '03-o-tannenbaum', title: 'O Tannenbaum' },
  { file: '04-deck-the-halls', title: 'Deck the Halls' },
  { file: '05-a-kom-na-med-lovsang', title: 'Å kom nå med lovsang' },
  { file: '06-joy-to-the-world', title: 'Joy to the World' },
  { file: '07-hark-the-herald-angels-sing', title: 'Hark! The Herald Angels Sing' },
  { file: '08-god-rest-ye-merry-gentlemen', title: 'God Rest Ye Merry, Gentlemen' },
];
export const TAPES: Tape[] = [
  ...SONGS.map((s) => ({
    kind: 'tape' as const,
    id: 'kassett_' + s.file.slice(3).replace(/-/g, '_'),
    name: `Kassett: ${s.title}`,
    emoji: '📼',
    image: '/art/goods/kassett.png',
    price: 79,
    size: { w: 1, h: 1 },
    song: s.file,
    title: s.title,
    blurb: `«${s.title}» på kassett. Sett den i kassettspilleren.`,
  })),
  { kind: 'tape', id: 'piratkassett', name: 'Piratkassett', emoji: '🏴‍☠️', image: '/art/goods/piratkassett.png', price: 25, size: { w: 1, h: 1 }, song: '', title: 'Blandebånd', blurb: 'Julemusikk tatt opp fra radioen. Skurrete, spiser båndet, og Tilsynsmannen liker den ikke.', pirate: true, dealerOnly: true },
  { kind: 'tape', id: 'bandsalat', name: 'Kassett med båndsalat', emoji: '🍝', image: '/art/goods/kassett.png', price: 0, size: { w: 1, h: 1 }, song: '', title: '', blurb: 'Kassettspilleren spiste båndet. Den spiller ikke mer.', eaten: true },
];
export const TAPE_BY_ID: Record<string, Tape> = Object.fromEntries(TAPES.map((t) => [t.id, t]));
export const TAPE_SALAD = 'bandsalat';

/**
 * Modulplassene i en maskin: tre plasser à 2×2 ved siden av hverandre (x = 0, 2, 4). Den midterste er maskinens
 * egen; den venstre og den høyre virker bare med en modulutvidelse inntil den siden av maskinen (shared/modules.ts).
 */
export const MODULE_GRID: GridSize = { cols: 6, rows: 2 };
export const MODULE_SLOT_W = 2;
/** Plassene etter x / 2: venstre utvidelse, maskinens egen, høyre utvidelse. */
export const MODULE_SLOTS = ['left', 'main', 'right'] as const;
export type ModuleSlot = (typeof MODULE_SLOTS)[number];
export const moduleSlotOf = (x: number): ModuleSlot => MODULE_SLOTS[Math.max(0, Math.min(2, Math.floor(x / MODULE_SLOT_W)))];
export const EXTENSION: Extension = {
  kind: 'extension',
  id: 'modulutvidelse',
  name: 'Modulutvidelse',
  emoji: '🧩',
  image: '/art/elektro/modulutvidelse.png',
  price: 349,
  size: { w: 1, h: 2 },
  kw: 0.1,
  blurb: 'Sett den rett inntil venstre eller høyre side av en maskin, så får maskinen en modulplass til. Trenger et batteri i sin egen batteriplass.',
};
export const isExtension = (typeId: string) => typeId === EXTENSION.id;

/** Gradene til maskinmodulene: navn, filendelse på bildet og prisfaktor. */
export const MODULE_GRADES = [
  { grade: 1, label: 'Enkel', suffix: '', file: '', price: 1 },
  { grade: 2, label: 'Utvidet', suffix: '_utvidet', file: '-utvidet', price: 2 },
  { grade: 3, label: 'Fullutstyrt', suffix: '_full', file: '-fullutstyrt', price: 3.4 },
] as const;
/** De åtte modulene. `art` = bildefila (Tidsur-grafikken brukes til hvilemodus). Varslingsmodulen er droppet: telefonen varsler allerede. */
const MODULE_BASES: { id: string; art: string; name: string; emoji: string; effect: ModuleEffect; price: number; blurb: string }[] = [
  { id: 'modul_turbo', art: 'modul-turbo', name: 'Turbomodul', emoji: '⚡', effect: 'turbo', price: 299, blurb: 'Raskere omganger, men trekker mye mer strøm og kan få sikringen til å ryke.' },
  { id: 'modul_stromsparing', art: 'modul-stromsparing', name: 'Strømsparemodul', emoji: '🍃', effect: 'sparing', price: 249, blurb: 'Bruker mindre strøm, men arbeider litt saktere.' },
  { id: 'modul_langtid', art: 'modul-langtid', name: 'Langtidsmodul', emoji: '⏳', effect: 'langtid', price: 299, blurb: 'Omgangen tar lengre tid, men gir sjanse for én ekstra ferdig vare. Bake-, strikke- og dekormaskin.' },
  { id: 'modul_termostat', art: 'modul-termostat', name: 'Termostatmodul', emoji: '🌡️', effect: 'termostat', price: 199, blurb: 'Skrur ned varmen før det svir seg i kjelen. Bare kjelen.' },
  { id: 'modul_hvile', art: 'modul-tidsur', name: 'Hvilemodul', emoji: '💤', effect: 'hvile', price: 149, blurb: 'Maskinen trekker nesten ikke strøm mens den står og venter: tomt inn-felt eller fullt ferdig-felt.' },
  { id: 'modul_utmating', art: 'modul-utmating', name: 'Utmatingsmodul', emoji: '📤', effect: 'utmating', price: 249, blurb: 'Legger det ferdige rett under disken i stedet for i ferdig-feltet.' },
  { id: 'modul_innmating', art: 'modul-innmating', name: 'Innmatingsmodul', emoji: '📥', effect: 'innmating', price: 249, blurb: 'Henter råvarene til programmet fra under disken når råvarefeltet er tomt. Bake-, strikke- og dekormaskinen og frityrgryta.' },
  { id: 'modul_autobretting', art: 'modul-autobretting', name: 'Automatisk posebretting', emoji: '🛍️', effect: 'autobretting', price: 199, blurb: 'Henter tomme poser fra under disken selv og bretter dem. Bare brettemaskinen.' },
  { id: 'modul_gripearm', art: 'modul-gripearm', name: 'Gripearm', emoji: '🦾', effect: 'gripearm', price: 249, blurb: 'Opp-kasteren henter varen også fra esker under disken, ikke bare det som ligger løst. Bare opp-kasteren.' },
];
export const MODULES: Module[] = MODULE_BASES.flatMap((b) =>
  MODULE_GRADES.map((g) => ({
    kind: 'module' as const,
    id: b.id + g.suffix,
    name: g.grade === 1 ? b.name : `${b.name} (${g.label})`,
    emoji: b.emoji,
    image: `/art/moduler/${b.art}${g.file}.png`,
    price: Math.round((b.price * g.price) / 10) * 10 - 1,
    size: { w: 2, h: 2 },
    effect: b.effect,
    grade: g.grade,
    blurb: b.blurb,
  })),
);
export const MODULE_BY_ID: Record<string, Module> = Object.fromEntries(MODULES.map((m) => [m.id, m]));
export const isModule = (typeId: string) => !!MODULE_BY_ID[typeId];

export const MAKER_BY_ID: Record<string, Maker> = Object.fromEntries(MAKERS.map((m) => [m.id, m]));

export const STRIP: Electric = {
  kind: 'electric',
  id: 'grenuttak',
  name: 'Ekstra grenuttak',
  emoji: '🔌',
  image: '/art/elektro/grenuttak.png',
  price: 99,
  size: { w: 3, h: 2 },
  blurb: 'Fire kontakter til. Plugges i grenuttaket på stolpen.',
};
export const FUSEBOX: Electric = {
  kind: 'electric',
  id: 'sikringsboks',
  name: 'Sikringsboks',
  emoji: '🎛️',
  image: '/art/elektro/sikringsboks.png',
  price: 449,
  size: { w: 3, h: 3 },
  blurb: 'En skrusikring for hvert apparat, og en måler som viser hvor mye strøm boden har brukt.',
  imageOff: '/art/elektro/sikringsboks-av.png',
  max: 1,
  fusebox: 'screw',
};
export const FUSEBOX_AUTO: Electric = {
  kind: 'electric',
  id: 'sikringsboks_automat',
  name: 'Sikringsboks med automatsikringer',
  emoji: '🎛️',
  image: '/art/elektro/sikringsboks-automat.png',
  price: 1499,
  size: { w: 3, h: 3 },
  blurb: 'Går en sikring, vipper du den bare opp igjen. Ingen skrusikringer å kjøpe.',
  max: 1,
  fusebox: 'auto',
};
export const FUSEBOX_SMART: Electric = {
  kind: 'electric',
  id: 'sikringsboks_smart',
  name: 'Smart sikringsboks',
  emoji: '🎛️',
  image: '/art/elektro/sikringsboks-smart.png',
  imageOff: '/art/elektro/sikringsboks-smart-av.png',
  price: 2499,
  size: { w: 3, h: 3 },
  blurb: 'Automatsikringer som slår seg på igjen av seg selv når strømmen er tilbake.',
  max: 1,
  fusebox: 'smart',
};
/** Forbikoblet sikringsboks fra Fyren: ingen sikringer som ryker, og måleren står stille. Ulovlig. */
export const FUSEBOX_BYPASS: Electric = {
  kind: 'electric',
  id: 'sikringsboks_bypass',
  name: 'Sikringsboks, forbikoblet',
  emoji: '🎛️',
  image: '/art/elektro/sikringsboks-bypass.png',
  price: 700,
  size: { w: 3, h: 3 },
  blurb: 'Koblet forbi både sikringene og måleren. Gratis strøm, ingenting ryker – helt til Tilsynsmannen ser den.',
  max: 1,
  fusebox: 'bypass',
  dealerOnly: true,
};
export const FUSEBOXES = [FUSEBOX, FUSEBOX_AUTO, FUSEBOX_SMART, FUSEBOX_BYPASS];
export const isFusebox = (typeId: string) => FUSEBOXES.some((b) => b.id === typeId);
export const fuseboxKind = (typeId: string): FuseboxKind | undefined => FUSEBOXES.find((b) => b.id === typeId)?.fusebox;
export const TERMINAL: Electric = {
  kind: 'electric',
  id: 'bippsterminal',
  name: 'Bipps-terminal',
  emoji: '💳',
  image: '/art/elektro/bippsterminal.png',
  price: 199,
  size: { w: 2, h: 2 },
  blurb: 'Kundene betaler selv med kort når du ikke er der. Gir «Selvbetjent» på skiltet. 25 kr/dag i avtale.',
  max: 1,
};
export const FUSE: Electric = {
  kind: 'electric',
  id: 'skrusikring',
  name: 'Skrusikring',
  emoji: '🔩',
  image: '/art/elektro/skrusikring.png',
  price: 29,
  size: { w: 1, h: 1 },
  blurb: 'Reservesikring. Ryker en sikring, skrur du inn en ny.',
};
/** Tidsuret: to kontakter som bare gir strøm mellom to klokkeslett (stilles i halvtimer). Plugges i stolpen, som et grenuttak. */
export const TIMER: Electric = {
  kind: 'electric',
  id: 'tidsur',
  name: 'Tidsur',
  emoji: '⏲️',
  image: '/art/elektro/tidsur.png',
  price: 149,
  size: { w: 2, h: 2 },
  blurb: 'To kontakter som bare gir strøm mellom klokkeslettene du stiller inn. Plugges i grenuttaket på stolpen.',
};
export const TIMER_SOCKETS = 2;
/** Standardtida på et nytt tidsur: markedets åpningstid (minutter etter midnatt). */
export const TIMER_DEFAULT = { from: 8 * 60, to: 21 * 60 };
/** Ting med egne kontakter som plugges i stolpen: det ekstra grenuttaket og tidsuret. */
export const isStripType = (typeId: string) => typeId === STRIP.id || typeId === TIMER.id;
export const ELECTRICS: Electric[] = [STRIP, TIMER, FUSEBOX, FUSEBOX_AUTO, FUSEBOX_SMART, FUSEBOX_BYPASS, TERMINAL, FUSE];
/** En sikring som har røket. Dra den ut av sikringsboksen og kast den. */
export const BLOWN_FUSE: Electric = {
  kind: 'electric',
  id: 'sikring_roket',
  name: 'Røket sikring',
  emoji: '💥',
  image: '/art/elektro/sikring-roket.png',
  price: 0,
  size: { w: 1, h: 1 },
  blurb: 'Svidd. Hører hjemme i søpla.',
};
/** Sikringsplasser i sikringsboksen (én per apparat). */
export const FUSE_SLOTS = 8;
/** Automat- og smartsikringsboksen: 16 automatsikringer (fire skinner à fire, to kolonner). */
export const BREAKER_SLOTS = 16;
export const fuseSlotCount = (typeId: string) => (fuseboxKind(typeId) === 'screw' ? FUSE_SLOTS : BREAKER_SLOTS);
export const FUSE_GRID: GridSize = { cols: 1, rows: FUSE_SLOTS };
/** Postkassa: plass til aviser (2×1 hver). Regningene ligger som konvolutter ved siden av. */
export const MAIL_GRID: GridSize = { cols: 8, rows: 4 };
/** Ved strømbrudd: sjanse for at sikringen til hvert apparat som går, ryker (bare da). */
export const FUSE_OUTAGE_CHANCE = 0.5;
export const STRIP_SOCKETS = 4;
/** Skrutrekker i sikringsboksen: så mange kWh kan måleren skrus tilbake per dag. */
export const METER_ROLLBACK_KWH = 15;

// Sammenbretta poser – én variant per butikkpose, alle med samme hvite «klump»-grafikk.
export const FOLDED_BAGS: FoldedBag[] = [
  { kind: 'folded', id: 'kiwipose_brettet', name: 'Sammenbretta KIWI-pose', emoji: '📦', image: '/art/goods/kiwi-pose-brettet.png', size: { w: 1, h: 1 }, bag: 'kiwipose' },
  { kind: 'folded', id: 'extrapose_brettet', name: 'Sammenbretta Extra-pose', emoji: '📦', image: '/art/goods/extra-pose-brettet.png', size: { w: 1, h: 1 }, bag: 'extrapose' },
  { kind: 'folded', id: 'remapose_brettet', name: 'Sammenbretta REMA-pose', emoji: '📦', image: '/art/goods/rema-pose-brettet.png', size: { w: 1, h: 1 }, bag: 'remapose' },
];
/** Butikkpose-id → sammenbretta variant, og motsatt. */
export const FOLDED_BY_BAG: Record<string, string> = Object.fromEntries(FOLDED_BAGS.map((f) => [f.bag, f.id]));
export const BAG_BY_FOLDED: Record<string, string> = Object.fromEntries(FOLDED_BAGS.map((f) => [f.id, f.bag]));

// Flatpakket papp: det Brettemaskinen lager av en tom pappkartong. Kan ikke brettes ut igjen
// (bag: '' → ikke i BAG_BY_FOLDED). Emoji til ekte grafikk er klar (se GRAFIKK.md).
export const FLATPACK: FoldedBag = { kind: 'folded', id: 'flatpakket_papp', name: 'Flatpakket papp', emoji: '📦', image: '/art/goods/flatpakket-papp.png', size: { w: 2, h: 1 }, bag: '' };
/** Hva Brettemaskinen lager av en gitt tom beholder: butikkposer → sammenbretta pose, kartong → flatpakket papp. */
export const FOLD_OUTPUT: Record<string, string> = { ...FOLDED_BY_BAG, kartong: FLATPACK.id, kartong_liten: FLATPACK.id };

// Forsikringsbevis: ett dokument per forsikring, i forsikringens farge.
export const POLICIES: Policy[] = INSURANCES.map((d) => ({
  kind: 'policy',
  id: policyItemId(d.kind),
  name: `Forsikringsbevis: ${d.label}`,
  emoji: '📄',
  image: `/art/forsikring/${d.kind}.svg`,
  size: { w: 2, h: 2 },
  insurance: d.kind,
}));

// Avisrullen ligger på skrå og er bred, så den tar 2×1 (liggende).
export const NEWSPAPER: Newspaper = {
  kind: 'paper',
  id: 'avis',
  name: 'Verdens Undergang',
  emoji: '📰',
  image: '/art/avis.png',
  size: { w: 2, h: 1 },
};

// Kortform for varer med eget bilde i client/public/art/goods/.
// sprite = bredden på bordet i ruter (1 rute ≈ 2,3 cqw); 2×2-varer tegnes dobbelt så brede.
const good = (
  id: string,
  name: string,
  emoji: string,
  file: string,
  w: number,
  h: number,
  wholesale: number,
  basePrice: number,
  baseDemand: number,
  brand: string,
  category: Category,
): Product => ({
  kind: 'product',
  id,
  name,
  emoji,
  image: `/art/goods/${file}.png`,
  wholesale,
  basePrice,
  baseDemand,
  brand,
  category,
  size: { w, h },
  sprite: w === 2 ? 2.3 : 1.15,
});

// Kortform for de nyere varene: bildet heter som id-en med bindestrek (art/goods/antikk-julekule.png).
const vare = (
  id: string,
  name: string,
  emoji: string,
  w: number,
  h: number,
  wholesale: number,
  basePrice: number,
  baseDemand: number,
  brand: string,
  category: Category,
  extra: Partial<Product> = {},
): Product => ({
  kind: 'product',
  id,
  name,
  emoji,
  image: `/art/goods/${id.replace(/_/g, '-')}.png`,
  wholesale,
  basePrice,
  baseDemand,
  brand,
  category,
  size: { w, h },
  sprite: w === 2 ? 2.3 : 1.15,
  ...extra,
});
const crafted = { craftedOnly: true } as const;
/** Luguber vare: høy margin, men kundene sladrer av og til (se `shady` over). */
const shady = (lines: string[], exposeChance = 0.03, reputationHit = 30) => ({ shady: { exposeChance, reputationHit, lines } });
/** Sjelden vare: butikkene har den bare noen dager. Kundene vet det, så basisprisen har et sjeldenhetstillegg
 *  (ca. 0,3 / sjansen, mellom 1,5× og 2,5× det en vanlig vare ville kostet), og en samler kommer hver dag (shared/basket.ts). */
const rare = (chance: number) => ({ rare: chance });

export const PRODUCTS: Product[] = [
  // --- Med egne tegninger ---
  //   id                  navn                      emoji fil                  w  h  inn  pris  etterspørsel  produsent  kategori
  { ...good('glogg', 'Gløgg (kopp)', '🍷', 'glogg-kopp', 1, 1, 12, 45, 2.2, 'Glødeverket', 'drikke'), craftedOnly: true }, // varmes av flaske i kjelen
  good('pepperkake_stjerne', 'Pepperkakestjerne', '⭐', 'pepperkake-stjerne', 1, 1, 6, 25, 2.0, 'Kakefabrikken', 'kaker'),
  good('pepperkake_hjerte', 'Pepperkakehjerte', '❤️', 'pepperkake-hjerte', 1, 1, 8, 35, 1.6, 'Kakefabrikken', 'kaker'),
  good('drops', 'Polkadrops', '🍬', 'drops', 1, 1, 4, 15, 2.2, 'Søtt & Co', 'godteri'),
  good('karamell', 'Fløtekaramell', '🍬', 'karamell', 1, 1, 3, 12, 2.4, 'Søtt & Co', 'godteri'),
  good('julekule', 'Håndmalt julekule', '🔴', 'julekule', 1, 1, 25, 79, 0.8, 'Pynt Import AS', 'dekor'),
  good('sjokolade', 'Julesjokolade', '🍫', 'sjokolade', 1, 2, 15, 49, 1.3, 'Kakaokompaniet', 'godteri'),
  { ...good('konfekt', 'Konfekteske', '🍫', 'konfekt', 2, 2, 45, 149, 0.7, 'Kakaokompaniet', 'godteri'), sprite: 1.15 }, // bildet på bordet som før
  { ...good('gloggflaske', 'Gløgg (flaske)', '🍷', 'glogg-flaske', 2, 3, 50, 169, 0.6, 'Glødeverket', 'drikke'), sprite: 1.15 }, // bildet på bordet som før
  good('brente_mandler', 'Brente mandler', '🥜', 'brente-mandler', 2, 2, 30, 89, 1.5, 'Mills', 'godteri'),
  good('pepperkakepose', 'Pepperkaker (pose)', '🍪', 'pepperkaker-pose', 2, 2, 35, 99, 0.9, 'Kakefabrikken', 'kaker'),
  good('syltetoy', 'Syltetøy', '🍓', 'syltetoy', 2, 2, 35, 119, 0.7, 'Mills', 'mat'),
  good('nisselue', 'Nisselue', '🎅', 'nisselue', 2, 2, 45, 149, 0.6, 'Pynt Import AS', 'klaer'),
  good('julestrompe', 'Julestrømpe', '🧦', 'julestrompe', 2, 2, 60, 199, 0.5, 'Pynt Import AS', 'dekor'),
  good('votter', 'Strikkede votter', '🧤', 'votter', 2, 2, 120, 399, 0.3, 'Strikkefabrikken', 'klaer'),
  // --- Nyere varer ---
  //   id                 navn                       emoji w  h  inn  pris  ettersp.  produsent           kategori
  // Dekor
  vare('antikk_julekule', 'Antikk julekule', '🏺', 1, 1, 90, 599, 0.25, 'Loppemarkedet', 'dekor', rare(0.12)),
  vare('snokule', 'Snøkule med landsby', '❄️', 2, 2, 60, 279, 0.35, 'Pynt Import AS', 'dekor', rare(0.2)),
  vare('musikkboks', 'Musikkboks med nisse', '🎶', 2, 2, 220, 1490, 0.15, 'Spilledåsen', 'dekor', rare(0.08)),
  vare('glasshjerte', 'Glasshjerte', '💖', 1, 1, 5, 49, 0.9, 'Hjemmelaget', 'dekor', crafted),
  vare('trenisse', 'Malt trenisse', '🎅', 1, 2, 8, 69, 0.7, 'Hjemmelaget', 'dekor', crafted),
  vare('gullkule', 'Gullkule', '🟡', 1, 1, 25, 199, 0.35, 'Hjemmelaget', 'dekor', crafted),
  vare('toppstjerne', 'Toppstjerne', '🌟', 1, 2, 55, 249, 0.3, 'Hjemmelaget', 'dekor', crafted),
  vare('julestjerne', 'Julestjerne i potte', '🌺', 2, 2, 60, 179, 0.45, 'Gartneriet', 'dekor'),
  // Klær
  vare('skjerf', 'Strikket skjerf', '🧣', 2, 2, 50, 249, 0.4, 'Hjemmelaget', 'klaer', crafted),
  vare('pulsvarmere', 'Pulsvarmere', '🧶', 1, 1, 13, 99, 0.6, 'Hjemmelaget', 'klaer', crafted),
  vare('alpakkaskjerf', 'Alpakkaskjerf', '🦙', 2, 2, 140, 699, 0.2, 'Hjemmelaget', 'klaer', crafted),
  vare('julegenser', 'Stygg julegenser', '👕', 2, 2, 150, 449, 0.3, 'Festlig AS', 'klaer'),
  vare('lusekofte', 'Lusekofte', '🧥', 2, 2, 900, 4990, 0.06, 'Husfliden', 'klaer', rare(0.08)),
  // Leketøy
  vare('snurrebass', 'Snurrebass', '🌀', 1, 1, 5, 39, 1.0, 'Hjemmelaget', 'leketoy', crafted),
  vare('tretog', 'Tretog', '🚂', 2, 1, 27, 249, 0.35, 'Hjemmelaget', 'leketoy', crafted),
  // Dekormaskinen: treemne, glassemne, glassmaling og et fulladet batteri (bildet kommer, emojien vises til da).
  vare('julespilledase', 'Julespilledåse', '🎶', 2, 2, 175, 599, 0.3, 'Hjemmelaget', 'leketoy', crafted),
  // Powerbank: et fulladet batteri du har skrevet «Powerbank» på med penn. Lovlig, selges dag og natt.
  vare('powerbank', 'Powerbank', '🔋', 1, 1, 149, 379, 0.5, 'Omskrevet batteri', 'verktoy', { ...crafted, allHours: true, image: '/art/elektro/powerbank.png', sprite: 1.15 }),
  vare('powerbank_pluss', 'Powerbank+', '🔋', 1, 1, 279, 699, 0.35, 'Omskrevet batteri', 'verktoy', { ...crafted, allHours: true, image: '/art/elektro/powerbank-pluss.png', sprite: 1.15 }),
  vare('powerbank_pluss2', 'Powerbank++', '🔋', 1, 1, 499, 1249, 0.2, 'Omskrevet batteri', 'verktoy', { ...crafted, allHours: true, image: '/art/elektro/powerbank-pluss2.png', sprite: 1.15 }),
  vare('bamse', 'Strikket bamse', '🧸', 2, 2, 55, 229, 0.45, 'Hjemmelaget', 'leketoy', crafted),
  vare('puslespill', 'Julepuslespill', '🧩', 2, 2, 55, 169, 0.5, 'Spillfabrikken', 'leketoy'),
  vare('blikkbil', 'Blikkbil fra 50-tallet', '🚗', 2, 1, 180, 1290, 0.12, 'Loppemarkedet', 'leketoy', rare(0.1)),
  // Kaker
  vare('krumkake', 'Krumkake', '🍦', 1, 1, 10, 29, 1.6, 'Hjemmelaget', 'kaker', crafted),
  vare('sirupssnipp', 'Sirupssnipp', '🍪', 1, 1, 6, 15, 2.0, 'Hjemmelaget', 'kaker', crafted),
  vare('lussekatt', 'Lussekatt', '🥯', 1, 1, 14, 45, 1.4, 'Hjemmelaget', 'kaker', crafted),
  vare('kransekake', 'Kransekake', '🎂', 2, 2, 46, 449, 0.25, 'Hjemmelaget', 'kaker', crafted),
  vare('sandkake', 'Sandkake', '🥧', 1, 1, 8, 25, 1.6, 'Hjemmelaget', 'kaker', crafted),
  vare('serinakake', 'Serinakake', '🍪', 1, 1, 6, 19, 1.8, 'Hjemmelaget', 'kaker', crafted),
  vare('berlinerkrans', 'Berlinerkrans', '🥨', 1, 1, 9, 25, 1.6, 'Hjemmelaget', 'kaker', crafted),
  // Full kakeboks (lukkes i eskevinduet). Kundene betaler mer enn for kakene hver for seg.
  vare('syv_slag', 'Kakeboks med syv slag', '🎁', 3, 3, 120, 329, 0.35, 'Hjemmelaget', 'kaker', crafted),
  vare('pepperkakehus', 'Pepperkakehus', '🏠', 3, 3, 110, 449, 0.25, 'Hjemmelaget', 'kaker', crafted), // bakemaskinen, 6 timer
  vare('pepperkakehus_knust', 'Knust pepperkakehus', '🧱', 2, 2, 0, 59, 0.3, 'Hjemmelaget', 'kaker', crafted), // tyven knuste det (bilde: tools/knust-pepperkakehus.py)
  // Godteri
  vare('marsipangris', 'Marsipangris', '🐷', 1, 1, 8, 35, 1.5, 'Hjemmelaget', 'godteri', crafted),
  vare('fudge', 'Fudge', '🟫', 1, 1, 6, 15, 2.0, 'Hjemmelaget', 'godteri', crafted),
  vare('polkagris', 'Polkagrisstang', '🍭', 1, 2, 9, 35, 1.4, 'Søtt & Co', 'godteri'),
  vare('kandisert_eple', 'Kandisert eple', '🍎', 1, 1, 5, 39, 1.2, 'Hjemmelaget', 'godteri', crafted),
  vare('anisdrops', 'Anisdrops', '🍬', 1, 1, 4, 15, 1.8, 'Søtt & Co', 'godteri', {
    divisive: {
      avoid: 0.03,
      hateChance: 0.05,
      loveChance: 0.03,
      rep: 5,
      hate: ['En kunde spyttet ut en anisdrops foran {stall}: «Det smaker hostesaft!»', 'Et barn begynte å gråte av anisdropsen fra {stall}.'],
      love: ['En pensjonist kjøpte anisdrops hos {stall}: «Endelig noen som selger ordentlig godteri!»'],
    },
  }),
  vare('julekrans', 'Julekrans', '🌿', 2, 2, 28, 199, 0.6, 'Hjemmelaget', 'dekor', crafted), // dekormaskinen: granbar + kongler
  vare('julekalender', 'Julekalender (24 luker)', '📅', 2, 2, 45, 129, 0.5, 'Kakaokompaniet', 'godteri'),
  // Mat
  vare('polse_lompe', 'Pølse i lompe', '🌭', 1, 1, 12, 45, 2.0, 'Hjemmelaget', 'mat', crafted),
  vare('rommegrot', 'Rømmegrøt', '🥣', 1, 1, 6, 59, 0.9, 'Hjemmelaget', 'mat', crafted),
  vare('risengrynsgrot', 'Risengrynsgrøt', '🍚', 2, 2, 12, 69, 1.1, 'Hjemmelaget', 'mat', crafted), // i bolle med smør og kanel
  vare('lefse', 'Lefse', '🫓', 1, 1, 10, 35, 1.2, 'Hjemmelaget', 'mat', crafted),
  vare('fenalaar', 'Fenalår', '🍖', 1, 3, 300, 1490, 0.1, 'Fjellspekeriet', 'mat', rare(0.1)),
  vare('lutefisk', 'Lutefisk', '🐟', 1, 2, 70, 349, 0.25, 'Fiskemottaket', 'mat', {
    ...rare(0.15),
    divisive: {
      avoid: 0.12,
      hateChance: 0.15,
      loveChance: 0.2,
      rep: 10,
      hate: ['Det lukter lutefisk lang vei fra {stall}. Folk holder seg for nesen.', 'En kunde gikk en stor omvei rundt {stall}: «Lutefisk? Nei takk.»'],
      love: ['En kunde ble rørt til tårer av lutefisken hos {stall}: «Akkurat som mor lagde den!»', 'Lutefiskklubben har funnet {stall}. De kommer igjen neste år.'],
    },
  }),
  // Drikke
  vare('kakao', 'Varm kakao', '☕', 1, 1, 6, 39, 2.0, 'Hjemmelaget', 'drikke', crafted),
  // Drikker fra kjelen (shared/recipes.ts).
  vare('julekaffe', 'Julekaffe', '☕', 1, 1, 7, 45, 1.6, 'Hjemmelaget', 'drikke', crafted),
  vare('julete', 'Julete', '🍵', 1, 1, 5, 35, 1.4, 'Hjemmelaget', 'drikke', crafted),
  vare('julebrus', 'Julebrus', '🥤', 1, 2, 12, 35, 1.6, 'Bryggeriet', 'drikke'),
  // Alkohol (krever skjenkebevilling, se shared/liquor.ts). Vodka og rødvin er også råvarer i kjelen.
  vare('vodka', 'Vodka', '🍸', 2, 3, 180, 499, 0.3, 'Nordlys Brenneri', 'alkohol', { sprite: 1.15 }), // bildet på bordet som før (1 rute bred)
  vare('rodvin', 'Rødvin', '🍷', 2, 3, 90, 289, 0.45, 'Vinkjelleren', 'alkohol', { sprite: 1.15 }), // bildet på bordet som før (1 rute bred)
  vare('eplecider', 'Eplecider', '🍏', 2, 3, 25, 89, 1.0, 'Fjordsideriet', 'alkohol', { sprite: 1.15 }), // bildet på bordet som før (1 rute bred)
  vare('varm_cider', 'Varm eplecider', '🍯', 1, 1, 7, 65, 1.4, 'Hjemmelaget', 'alkohol', crafted),
  vare('koseglogg', 'Kosegløgg', '🍷', 1, 1, 24, 89, 1.6, 'Hjemmelaget', 'alkohol', crafted),
  vare('styrkeglogg', 'Styrkegløgg', '🔥', 1, 1, 40, 119, 1.3, 'Hjemmelaget', 'alkohol', crafted),
  // Lugubert: selges bare om natta, skaffes av Fyren bak containeren (se shared/dealer.ts).
  vare('smuglersigaretter', 'Smuglersigaretter', '🚬', 1, 1, 40, 129, 1.2, 'Uten avgiftsmerke', 'lugubert', {
    ...shady(['Noen la merke til at sigarettene hos {stall} mangler avgiftsmerke.', 'Det går rykter om billige sigaretter fra {stall}.']),
  }),
  vare('piratfilm', 'Piratkopierte julefilmer', '📀', 1, 1, 15, 79, 0.9, 'Kopisentralen', 'lugubert', {
    ...shady(['En kunde klager: julefilmen fra {stall} stopper midt i «Tre nøtter».', 'Noen kjente igjen håndskriften på DVD-omslagene fra {stall}.']),
  }),
  vare('kinaputter', 'Kinaputter', '🧨', 1, 1, 60, 249, 0.8, 'Ukjent', 'lugubert', {
    ...shady(['Noen smalt av kinaputter bak bodene – de var kjøpt hos {stall}.'], 0.05, 40),
  }),
  vare('juletre_tyv', 'Juletre uten kvittering', '🎄', 2, 3, 120, 599, 0.25, 'Torget', 'lugubert', {
    ...shady(['Det mangler et tre på torget. Et påfallende likt tre står hos {stall}.'], 0.08, 50),
  }),
  // Skrives selv med penn på papirblokka (1 ark gir 2 billetter). Konserten er ekte, billettene er det ikke.
  vare('konsertbillett', '«Billetter til julekonserten»', '🎟️', 1, 1, 0, 149, 0.7, 'Hjemmelaget', 'lugubert', {
    ...crafted,
    ...shady(['Noen ble avvist i døra på julekonserten med billetter fra {stall}.', 'Kirkevergen spør etter den som selger «billetter» ved {stall}.'], 0.06, 40),
  }),
  vare('hjemmebrent', 'Hjemmebrent', '🫙', 2, 3, 20, 299, 0.5, 'Hjemmelaget', 'lugubert', {
    sprite: 1.15, // bildet på bordet som før
    ...crafted,
    ...shady(['En kunde ble dårlig av «eplesaften» fra {stall}.', 'Det lukter destilleri bak {stall}.'], 0.04, 40),
  }),
  vare('merkevotter', '«Merkevotter»', '🧤', 2, 2, 80, 799, 0.2, 'Hjemmelaget', 'lugubert', {
    ...crafted,
    ...shady(['Logoen på «merkevottene» fra {stall} er sydd på opp-ned.'], 0.05, 40),
  }),
  vare('eplemost_varm', 'Varm eplemost', '🍵', 1, 1, 4, 35, 1.6, 'Hjemmelaget', 'drikke', crafted),
  // Smultringer fra frityrgryta (shared/fryer.ts). Alle hører til samme familie og deler etterspørselen; glasuren gir høyere pris.
  vare(SMULTRING, 'Smultring', '🍩', 1, 1, 4, 25, 1.8, 'Hjemmelaget', 'kaker', { ...crafted, family: SMULTRING, image: '/art/goods/smultring.png', sprite: 1 }),
  vare('smultring_rod', 'Smultring med rød glasur', '🍩', 1, 1, 6, 39, 1.8, 'Hjemmelaget', 'kaker', { ...crafted, family: SMULTRING, sprite: 1 }),
  vare('smultring_gronn', 'Smultring med grønn glasur', '🍩', 1, 1, 6, 39, 1.8, 'Hjemmelaget', 'kaker', { ...crafted, family: SMULTRING, sprite: 1 }),
  vare('smultring_hvit', 'Smultring med hvit glasur', '🍩', 1, 1, 6, 39, 1.8, 'Hjemmelaget', 'kaker', { ...crafted, family: SMULTRING, sprite: 1 }),
  vare('smultring_gull', 'Smultring med gullglasur', '🍩', 1, 1, 14, 69, 1.8, 'Hjemmelaget', 'kaker', { ...crafted, family: SMULTRING, sprite: 1 }),
  // Hemmelige oppskrifter fra historiene (shared/stories.ts): bare den som har lappen, kan lage dem.
  // Grafikk: GFX_assets/planlagte/hemmelige-oppskrifter/LEVERANSE.md.
  vare('fattigmann', 'Fru Kvists fattigmann', '🥨', 1, 1, 5, 39, 1.6, 'Hjemmelaget', 'kaker', crafted),
  vare('bergs_knekk', 'Bergs nøtteknekk', '🥜', 1, 1, 8, 49, 1.4, 'Hjemmelaget', 'godteri', crafted),
  vare('rolfs_kakao', 'Rolfs pendlerkakao', '☕', 1, 1, 6, 55, 1.8, 'Hjemmelaget', 'drikke', crafted),
  vare('direktorpunsj', 'Direktørens julepunsj', '🥃', 2, 2, 40, 169, 1.0, 'Hjemmelaget', 'alkohol', crafted),
  // Bestemor Gunns hemmelige oppskrift (shared/gunn.ts). Hjemmebrent i medisinflaske: «Den er god for halsen, vennen.»
  vare('hostesaft', 'Bestemors hostesaft', '🧴', 1, 2, 60, 329, 0.8, 'Hjemmelaget', 'lugubert', {
    ...crafted,
    disguise: {
      dayShare: 0.15,
      repHit: 80,
      lines: [
        'En mor kjøpte «hostesaft» hos {stall} til en hostende sjuåring. Legevakta har spørsmål.',
        'En bestefar tok en skje «hostesaft» fra {stall} og sang hele «Glade jul» i bussen. Tre ganger.',
        'Hostesafta fra {stall} kurerte ingen hoste, men en hel barnehagetur ble avlyst.',
      ],
    },
  }),
  vare('noras_snaps', 'Noras nattsnaps', '🌙', 1, 2, 30, 349, 0.5, 'Hjemmelaget', 'lugubert', {
    ...crafted,
    ...shady(['Noen våknet med hodepine etter «bærsaften» fra {stall}.'], 0.04, 40),
  }),
  // Risikovarer: legg til `shady: { exposeChance, reputationHit, lines }` på en vare
  // (se Product over) for høy margin med fare for avsløring. Ingen varer bruker det nå.
];
// Fjernede varetyper ryddes automatisk bort fra databasen ved oppstart (migrate() i server/game.ts).

export const CONTAINERS: Container[] = [
  { kind: 'container', id: 'kiwipose', name: 'KIWI-pose', emoji: '🛍️', image: '/art/kiwi-pose.png', price: 1, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 6 }, shopBag: true },
  { kind: 'container', id: 'extrapose', name: 'Extra-pose', emoji: '🛍️', image: '/art/extra-pose.png', price: 1, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 6 }, shopBag: true },
  { kind: 'container', id: 'remapose', name: 'REMA-pose', emoji: '🛍️', image: '/art/rema-pose.png', price: 1, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 6 }, shopBag: true },
  { kind: 'container', id: 'kartong', name: 'Pappkartong', emoji: '📦', image: '/art/kartong.png', price: 49, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 9 } },
  { kind: 'container', id: 'kartong_liten', name: 'Liten pappkartong', emoji: '📦', image: '/art/kartong-liten.png', price: 29, size: { w: 2, h: 2 }, inner: { cols: 4, rows: 6 } },
  // Safer: låst med en firesifret kode (kodelappen følger med). Id-en «safe» er den lille.
  { kind: 'container', id: 'safe', name: 'Safe, liten', emoji: '🔐', image: '/art/safe-liten.png', imageOpen: '/art/safe-liten-apen.png', price: 599, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 6 }, safe: true },
  { kind: 'container', id: 'safe_stor', name: 'Safe, stor', emoji: '🗄️', image: '/art/safe-stor.png', imageOpen: '/art/safe-stor-apen.png', price: 1499, size: { w: 3, h: 4 }, inner: { cols: 9, rows: 9 }, safe: true },
  { kind: 'container', id: 'plastkasse', name: 'Plastkasse med lokk', emoji: '🗃️', image: '/art/plastboks.png', price: 149, size: { w: 4, h: 4 }, inner: { cols: 9, rows: 12 } },
  // Kakeboksen: sju rom, én småkake av hver sort. Full boks lukkes og blir varen «Kakeboks med syv slag».
  { kind: 'container', id: 'kakeboks', name: 'Kakeboks', emoji: '🍪', image: '/art/kakeboks.png', price: 59, size: { w: 3, h: 3 }, inner: { cols: 7, rows: 1 } },
  // Dokumentmappa: bare papirer. Fire faner du kan gi navn, 5×5 i hver (inner er fanene stablet: 5×20).
  { kind: 'container', id: 'dokumentmappe', name: 'Dokumentmappe', emoji: '🗂️', image: '/art/verktoy/dokumentmappe.png', price: 129, size: { w: 2, h: 3 }, inner: { cols: 10, rows: 40 }, docFolder: { tabs: 4, tabGrid: { cols: 10, rows: 10 } } },
  // Ryggsekken bæres på ryggen og rommer like mye som en pappkartong.
  { kind: 'container', id: 'ryggsekk', name: 'Ryggsekk', emoji: '🎒', image: '/art/ryggsekk.png', price: 249, size: { w: 3, h: 3 }, inner: { cols: 6, rows: 9 }, backpack: true },
  // Bilene (shared/car.ts): bagasjerommet er rutenettet inni. Kjøpes i Bilbutikken, ikke hos Klas Olsen.
  { kind: 'container', id: 'bil_tennis', image: '/art/biler/bil-tennis.png', imageOpen: '/art/biler/bil-tennis-apen.png', name: 'WV Tennis 1995', emoji: '🚗', price: 0, size: { w: 4, h: 4 }, inner: { cols: 6, rows: 6 }, car: true },
  { kind: 'container', id: 'bil_toforr', image: '/art/biler/bil-toforr.png', imageOpen: '/art/biler/bil-toforr-apen.png', name: 'Volvo Toførr 2004', emoji: '🚙', price: 0, size: { w: 4, h: 4 }, inner: { cols: 9, rows: 5 }, car: true },
  { kind: 'container', id: 'bil_highass', image: '/art/biler/bil-highass.png', imageOpen: '/art/biler/bil-highass-apen.png', name: 'Toyota HighAss 2014', emoji: '🚙', price: 0, size: { w: 4, h: 4 }, inner: { cols: 12, rows: 6 }, car: true },
  { kind: 'container', id: 'bil_fuzz', image: '/art/biler/bil-fuzz.png', imageOpen: '/art/biler/bil-fuzz-apen.png', name: 'ID Fuzz', emoji: '🚘', price: 0, size: { w: 4, h: 4 }, inner: { cols: 12, rows: 6 }, car: true },
];

/**
 * Apparater som plugges i grenuttaket. De trekker `kw` kilowatt så lenge de står i en kontakt
 * og bryteren er på; strømregningen (kW × timer × dagens pris i avisa) trekkes kl. 08.
 * Lagene er i full bodstørrelse (1536×1024) og legges over boden.
 */
export interface Device {
  id: string;
  name: string;
  emoji: string;
  price: number;
  kw: number;
  effect: string; // kort forklaring i innkjøpslisten
  layers?: { off: string; on: string }; // lag over boden (kjelen er en gjenstand i stedet)
  item?: string; // apparatet er en fysisk gjenstand (kjelen)
  image?: string; // bilde i butikken (faste apparater som lyslenkene)
  light?: boolean; // en lyslenke: flere kunder når det er mørkt. Man kan bare ha én (en ny bytter ut den gamle).
  speakers?: boolean; // høyttaleranlegget: tegnes ved bodnavnskiltet, trekker bare strøm når kassettspilleren spiller
  /** Kan ikke kjøpes: belønning fra Statistisk Lokal Byrå (shared/slb.ts). Tegnes på et fast sted (`spot`). */
  reward?: boolean;
  spot?: { x: number; y: number; w: number; front: boolean; back: boolean }; // bodpiksler (1536×1024): øvre venstre hjørne og bredde
  sprites?: { off: string; on: string }; // bilde på `spot`
}

export const DEVICES: Device[] = [
  {
    id: 'lyslenke',
    name: 'Lyslenke, gulhvit',
    emoji: '💡',
    price: 249,
    kw: 0.4,
    effect: '+30 % kunder når det er mørkt (fra kl. 15)',
    layers: { off: '/art/devices/lys-standard-av.png', on: '/art/devices/lys-standard-pa.png' },
    image: '/art/devices/ikon-lys-standard.png',
    light: true,
  },
  {
    id: 'lyslenke_stjerner',
    name: 'Lyslenke, stjerner',
    emoji: '⭐',
    price: 299,
    kw: 0.4,
    effect: '+30 % kunder når det er mørkt (fra kl. 15). Gulhvite stjerner',
    layers: { off: '/art/devices/lys-stjerner-av.png', on: '/art/devices/lys-stjerner-pa.png' },
    image: '/art/devices/ikon-lys-stjerner.png',
    light: true,
  },
  {
    id: 'lyslenke_farger',
    name: 'Lyslenke, flerfarget',
    emoji: '🌈',
    price: 349,
    kw: 0.4,
    effect: '+30 % kunder når det er mørkt (fra kl. 15). Rødt, grønt, blått og gult',
    layers: { off: '/art/devices/lys-farger-av.png', on: '/art/devices/lys-farger-pa.png' },
    image: '/art/devices/ikon-lys-farger.png',
    light: true,
  },
  {
    id: 'kjele',
    name: 'Kokeplate med kjele',
    emoji: '🍲',
    price: 399,
    kw: 2, // på styrke 4; 0,5 kW per styrke
    effect: 'Kok gløgg, karameller, brente mandler og syltetøy (oppskrifter i avisa). 0,5 kW per styrke',
    item: 'kjele',
  },
  {
    id: 'posebretter',
    name: 'Brettemaskin',
    emoji: '🗜️',
    price: 299,
    kw: FOLDER_KW,
    effect: 'Bretter sammen tomme handleposer og pappkartonger – én per time. Flatpakket papp kan ikke brettes ut igjen.',
    item: 'posebretter',
  },
  {
    id: 'makulator',
    name: 'Makuleringsmaskin',
    emoji: '🧻',
    price: 249,
    kw: 0.2,
    effect: 'Makulerer aviser, lapper og plastposer, så de ikke havner i søpla. Plast kan bli mikroplast…',
    item: 'makulator',
  },
  {
    id: 'oppkaster',
    name: 'Opp-kaster',
    emoji: '🦾',
    price: 799,
    kw: 1.8,
    effect: 'Legg én salgsvare i mønsterplassen: den henter samme vare under disken og legger den på bordet når det er plass, fire i timen. Trekker mye strøm.',
    item: 'oppkaster',
  },
  ...MAKERS.map((m, n): Device => ({
    id: m.id,
    name: m.name,
    emoji: m.emoji,
    price: [699, 899, 549, 799][n],
    kw: m.kw,
    effect: m.programs.map((p) => p.name).join(', ') + ' – hjemmelaget',
    item: m.id,
  })),
  {
    id: 'kassettspiller',
    name: 'Kassettspiller',
    emoji: '📻',
    price: 199,
    kw: 0.05,
    effect: 'Spiller én kassett. Litt flere kunder, mest nær jul. Samme sang hele dagen blir slitsomt. Kan spise båndet. Har batteriplass',
    item: 'kassettspiller',
  },
  {
    id: 'boombox',
    name: 'Boombox',
    emoji: '📻',
    price: 999,
    kw: 0.08,
    effect: 'Tar to kassetter og bytter mellom dem hver time, så kundene ikke blir lei julemusikken like fort. Kan spise båndet. Har batteriplass',
    item: 'boombox',
  },
  {
    id: 'ladestasjon',
    name: 'Ladestasjon',
    emoji: '🔌',
    price: 299,
    kw: CHARGE_KW * 4,
    effect: 'Lader fire batterier. Maskiner med batteri går videre når strømmen går',
    item: 'ladestasjon',
  },
  {
    id: 'alarm',
    name: 'Alarmsystem',
    emoji: '🚨',
    price: 349,
    kw: 0.1,
    effect: 'Skremmer bort nattetyven – men bare når det har strøm',
    layers: { off: '/art/devices/alarm-av.png', on: '/art/devices/alarm-pa.png' }, // øverst på venstre stolpe; lyser rødt med strøm
    image: '/art/devices/ikon-alarm.png',
  },
  {
    id: 'hoyttaleranlegg',
    name: 'Høyttaleranlegg',
    emoji: '🔊',
    price: 899,
    kw: 0.3,
    effect: 'Kobles til kassettspilleren: høy lyd og flere kunder. Naboene hører det også – og liker det ikke. Har batteriplass',
    image: '/art/maskiner/hoyttaleranlegg-av.png',
    speakers: true,
  },
  {
    id: 'klokke',
    name: 'Digitalklokke',
    emoji: '🕰️',
    price: 149,
    kw: 0.01,
    effect: 'Viser spilltida på boden. Mister den strømmen, blinker den «00:00» til du stiller den. Har batteriplass',
    layers: { off: '/art/devices/klokke-av.png', on: '/art/devices/klokke-pa.png' }, // til venstre for alarmen
    image: '/art/devices/ikon-klokke.png',
  },
  // Belønningene fra Statistisk Lokal Byrå (shared/slb.ts). Kan ikke kjøpes.
  {
    id: 'varmeovn',
    name: 'Varmeovn',
    emoji: '♨️',
    price: 0,
    kw: 2,
    effect: 'Holder deg varm bak disken: står den på, regnes du som til stede i 15 minutter etter at du gikk fra boden',
    image: '/art/devices/varmeovn-av.png',
    reward: true,
    spot: { x: 232, y: 790, w: 116, front: false, back: true }, // midt på venstre stolpe, med beina på bakken
    sprites: { off: '/art/devices/varmeovn-av.png', on: '/art/devices/varmeovn-pa.png' },
  },
  {
    id: 'terrassevarmer',
    name: 'Terrassevarmer',
    emoji: '🔥',
    price: 0,
    kw: 3,
    effect: '+15 % kunder når det er kaldt eller snør (står foran boden, til høyre)',
    image: '/art/devices/terrassevarmer-av.png',
    reward: true,
    spot: { x: 1385, y: 605, w: 109, front: true, back: true }, // foran boden, mellom boden og telefonen
    sprites: { off: '/art/devices/terrassevarmer-av.png', on: '/art/devices/terrassevarmer-pa.png' },
  },
];
/** Alarmen: så mye mindre sjanse har tyven per vare når den er på. */
export const ALARM_STEAL_FACTOR = 0.15;
/** Displayet på digitalklokka i bodpiksler (1536×1024, før flyttingen i SHIFT.alarm). */
export const CLOCK_DISPLAY = { x: 135, y: 340, w: 74, h: 24 };
export const DEVICE_BY_ID: Record<string, Device> = Object.fromEntries(DEVICES.map((d) => [d.id, d]));

/**
 * Apparatene som henger på boden (lyslenker, alarm, klokke, høyttaleranlegg) kommer innpakket i pappkartongen
 * fra Klas Olsen som egne gjenstander. Trykk på en, så henges den opp. Selges ikke løst – bare som «device:<id>».
 */
const HANG_SIZE: Record<string, { w: number; h: number }> = { hoyttaleranlegg: { w: 2, h: 2 }, alarm: { w: 1, h: 1 }, klokke: { w: 1, h: 1 }, varmeovn: { w: 2, h: 2 }, terrassevarmer: { w: 1, h: 3 } };
export const HANG_PACKS: Electric[] = DEVICES.filter((d) => !d.item).map((d) => ({
  kind: 'electric',
  id: `apparat_${d.id}`,
  name: d.name,
  emoji: d.emoji,
  image: d.image ?? '/art/kartong.png',
  price: d.price,
  size: HANG_SIZE[d.id] ?? { w: 2, h: 1 },
  blurb: 'Trykk på den for å henge den opp på boden.',
  hangs: d.id,
}));
/** Den innpakkede gjenstanden for et apparat som henger på boden. */
export const hangPackOf = (deviceId: string) => `apparat_${deviceId}`;

/**
 * Hva står i en kontakt? Faste apparater lagres som id-en sin («lyslenke»); apparater som er
 * gjenstander (kjeler – man kan ha flere) lagres som «kjele:<gjenstand-id>».
 */
export function socketEntry(entry: string | null): { device: Device; itemId: number | null } | null {
  if (!entry) return null;
  const [id, item] = entry.split(':');
  const device = DEVICE_BY_ID[id];
  return device ? { device, itemId: item ? Number(item) : null } : null;
}
export const itemSocket = (deviceId: string, itemId: number) => `${deviceId}:${itemId}`;
export const SOCKETS = 4;
export const DARK_FROM = 15; // desember: mørkt fra ca. kl. 15
export const LIGHT_BOOST = 1.3;

/**
 * Pynt fra Dekoringen kan også selges: legg pakken på bordet, så kan kundene kjøpe den (kategori dekor).
 * Bare når du står bak disken, ikke selvbetjent (se isDecorGood). Kundene forventer litt over Dekoringens pris,
 * og dyr pynt selges sjeldnere. Historiepynt kan også selges, med en egen høy pris (STORY_DECOR_PRICE); da kan
 * historien spilles på nytt for å få den tilbake. Gjenstanden er fortsatt pakken (ITEM_TYPES: tool), så den kan
 * henges opp; denne varen finnes bare i PRODUCT_BY_ID, ikke i PRODUCTS (ikke i nettbutikkene).
 */
export const STORY_DECOR_PRICE = 1200; // kr kundene forventer å betale for historiepynt (unik, kan ikke kjøpes)
export const STORY_DECOR_DEMAND = 0.15;
export const DECOR_GOODS: Product[] = DECOR.map((d) => ({
  kind: 'product',
  id: decorPackOf(d.id),
  name: d.name,
  emoji: d.emoji,
  wholesale: d.price,
  basePrice: d.story ? STORY_DECOR_PRICE : Math.round(d.price * 1.6),
  baseDemand: d.story ? STORY_DECOR_DEMAND : Math.max(0.12, Math.min(0.6, 30 / d.price)),
  image: d.packFile || d.file ? `/art/bodfront/${d.packFile ?? d.file}` : undefined,
  size: d.pack,
  sprite: 1,
  brand: 'Dekoringen',
  category: 'dekor',
}));

/** Er varen pynt fra Dekoringen (selges bare når du står bak disken)? */
export const isDecorGood = (id: string) => !!decorOfPack(id);

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries([...PRODUCTS, ...DECOR_GOODS].map((p) => [p.id, p]));
/** Pynt fra Dekoringen kommer innpakket (pynt_<id>) i pappkartongen. Trykk på en, så henges den opp på bodfronten. */
export const DECOR_PACKS: Tool[] = DECOR.map((d) => ({
  kind: 'tool',
  id: decorPackOf(d.id),
  name: d.name,
  emoji: d.emoji,
  image: d.packFile || d.file ? `/art/bodfront/${d.packFile ?? d.file}` : undefined,
  price: d.price,
  size: d.pack,
  blurb: d.story ? 'Historiepynt. Trykk på den for å henge den opp på fronten av boden.' : 'Trykk på den for å henge den opp på fronten av boden.',
  decor: d.id,
}));

// ---------- Premiene (konseptet 12.10, shared/prizes.ts) ----------
// Premiene er gjenstander (verktøy: ikke til salgs, pris 0 så Funnet ikke tar dem). De kommer i en premieeske
// og settes på premiehylla på bakveggen (stedet 'prize').
const prize = (id: string, name: string, emoji: string, art: string, blurb: string): Tool => ({
  kind: 'tool', id, name, emoji, image: `/art/premier/${art}.png`, price: 0, size: { w: 2, h: 2 }, blurb,
});
export const PRIZE_ITEMS: Tool[] = [
  prize('premie_dagens_beste', 'Premie: Dagens beste', '🥈', 'dagens-beste', 'Høyest omsetning i markedet på ett spilldøgn.'),
  prize('premie_sesongens_leder', 'Premie: Sesongens leder', '🏆', 'sesongens-beste', 'Ledet hele markedet i omsetning denne sesongen.'),
  prize('premie_folkets_bod', 'Premie: Folkets bod', '⭐', 'beste-omdomme', 'Høyest omdømme i markedet.'),
  prize('premie_historieforteller', 'Premie: Historieforteller', '📖', 'historieforteller', 'Fullførte tre historier med stamkundene.'),
  prize('premie_lotterivinner', 'Premie: Lotterivinner', '🎱', 'lotterivinner', 'Vant i julelotteriet.'),
  prize('premie_nattens_konge', 'Premie: Nattens konge', '🌙', 'nattens-konge', 'Solgte mest om natta av det som ikke tåler dagslys.'),
  prize('premie_glanssamler', 'Premie: Glanssamler', '🌟', 'glanssamler', 'Fylte hele Glansboka.'),
];
export const PRIZE_ITEM_IDS: ReadonlySet<string> = new Set(PRIZE_ITEMS.map((p) => p.id));
export const isPrizeItem = (typeId: string) => PRIZE_ITEM_IDS.has(typeId);
/** Premieeska: premien kommer i den. Kan ikke kjøpes. */
export const PRIZE_BOX: Container = {
  kind: 'container', id: 'premieeske', name: 'Premieeske', emoji: '🎁',
  image: '/art/premier/premieeske.png', imageOpen: '/art/premier/premieeske-apen.png',
  price: 0, size: { w: 3, h: 3 }, inner: { cols: 2, rows: 2 },
};
/**
 * Gaveeska: en tom premieeske som har fått merkelappen klippet av med saks (cutPrizeBox i server/game.ts).
 * Fire plasser, og alt som får plass, kan ligge i den. Stian Strev bestiller den med julekuler (shared/stories.ts,
 * «Bedre før») og tar bare imot en eske med julekuler og ingenting annet. Kan ikke kjøpes.
 */
export const GIFT_BOX: Container = {
  kind: 'container', id: 'gaveeske', name: 'Gaveeske', emoji: '🎁',
  image: '/art/premier/gaveeske.png', imageOpen: '/art/premier/gaveeske-apen.png',
  price: 0, size: { w: 3, h: 3 }, inner: { cols: 2, rows: 2 },
};
/** Julekulene Stian tar imot i gaveeska, og kula kjæresten egentlig vil ha. */
export const GIFT_BOX_BAUBLES: ReadonlySet<string> = new Set(['julekule', 'antikk_julekule']);
export const ANTIQUE_BAUBLE = 'antikk_julekule';
/** Premiehylla øverst på bakveggen: 6 plasser à 2×2. */
export const PRIZE_GRID: GridSize = { cols: 12, rows: 2 };

export const ITEM_TYPES: Record<string, ItemType> = Object.fromEntries(
  [...PRODUCTS, ...CONTAINERS, NEWSPAPER, ...INGREDIENTS, KETTLE, ...FOLDERS, ...FOLDED_BAGS, FLATPACK, ...POLICIES, ...TOOLS, ...DECOR_PACKS, ...DOCS, ...ELECTRICS, ...HANG_PACKS, BLOWN_FUSE, ...MAKERS, ...BATTERIES, CHARGER, ...MODULES, EXTENSION, ...PLAYERS, ...TAPES, ...PRIZE_ITEMS, PRIZE_BOX, GIFT_BOX, ...WALLPAPER_ROLLS].map((t) => [t.id, t]),
);

/**
 * Bildeskala per vare (id → faktor). Endrer bare hvor stort bildet tegnes – ikke hvor mange ruter
 * varen tar. 1 = som nå; 1,5 = 50 % større (kan stikke litt utenfor ruta); 0,8 = mindre.
 * Gjelder under disken, i esker/maskiner og på bordet. Eksempel: `votter: 1.2`.
 */
export const ART_SCALE: Record<string, number> = {
  // Varm drikke i kopp tar én rute (som varm eplecider), men tegnes litt større enn ruta: en mellomting mellom
  // den gamle 2×2-koppen og den lille cideren (04.12.2026). Gløggkoppen er tegnet bredere, så den skaleres mindre.
  glogg: 1.25,
  varm_cider: 1.35,
  kakao: 1.35,
  julekaffe: 1.3,
  julete: 1.3,
  koseglogg: 1.35,
  styrkeglogg: 1.35,
  rolfs_kakao: 1.35,
  // Syltetøyglasset fyller hele bildet og ble like stort som genseren på disken (06.12.2026).
  syltetoy: 0.7,
};
export const artScale = (typeId: string) => ART_SCALE[typeId] ?? 1;

/** Bordet: 31 kolonner × 6 rader (rad 0 = bakerst). Kolonnene er like brede som rutene under disken. */
export const COUNTER_GRID: GridSize = { cols: 31, rows: 6 };
/** Lageret under disken. */
export const STORAGE_GRID: GridSize = { cols: 34, rows: 9 };

/** Søppelkassa er et eget rutenett. Alt i den forsvinner når søppelbilen kommer om natta. */
export const TRASH_GRID: GridSize = { cols: 6, rows: 6 };
export const TRASH_EMPTY_HOUR = 3;

/** Spikeren under grenuttaket: plass til én etterlysning. */
export const NAIL_GRID: GridSize = { cols: 2, rows: 2 };

/** Nattetyver: varer som står ute på bordet mellom kl. 23 og 06 kan bli stjålet. */
export const THEFT_FROM = 23;
export const THEFT_TO = 6;
export const THEFT_CHANCE = 0.04; // per vare per time (≈ 22 % for én vare som står ute hele natta)

export const START_CASH = 20000; // testverdi (var 2000)
export const PAYMENT_FEE = 0.0175; // «Bipps»
