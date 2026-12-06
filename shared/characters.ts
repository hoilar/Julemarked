// Faste figurer på markedet: de som allerede er i spillet (Tilsynsmannen, forsikringsselgeren, gavekortselgerne)
// og stamkunder med navn, personlighet og en historie gjennom sesongen (konseptet 12.8).
// Utseendet er låst (ikke tilfeldig), så man kjenner dem igjen: faste DiceBear «Micah»-valg pluss eget
// tilbehør (hodeplagg, skjerf, smykker) som tegnes oppå i shared/portrait.ts.
// Ingen DiceBear-import her, så serveren også kan bruke lista.
import type { Category } from './categories.ts';

/** Tilbehør som tegnes over figuren (se ACCESSORIES i shared/portrait.ts). */
export type AccessoryId =
  | 'nisselue'
  | 'strikkelue'
  | 'hatt'
  | 'sixpence'
  | 'caps'
  | 'politilue'
  | 'kokkelue'
  | 'oreklokker'
  | 'skjerf'
  | 'perlekjede'
  | 'slips'
  | 'brudeslor'
  | 'sloyfe'
  | 'butonniere'
  | 'brudebukett'
  | 'refleksvest'
  | 'lysekrone'
  | 'formannskjede'
  | 'harknute'
  | 'heklesjal'
  | 'skriveplate'
  | 'adgangskort';

export interface Accessory {
  id: AccessoryId;
  color?: string; // hovedfarge (hex uten #)
  color2?: string; // andrefarge (dusk, striper, bånd)
}

export type CharacterRole = 'stamkunde' | 'myndighet' | 'selger' | 'presse' | 'natt';

export interface Character {
  id: string;
  name: string;
  title: string; // kort: «Pensjonist fra Løkka»
  role: CharacterRole;
  /** Er figuren allerede i spillet (og hvor)? Ellers er den planlagt. */
  inGame?: string;
  personality: string;
  /** Faste DiceBear «Micah»-valg (samme navn som i biblioteket). */
  micah: Record<string, unknown>;
  accessories: Accessory[];
  /** En til i portrettet (f.eks. brudeparet): tegnes bak og til venstre for hovedfiguren. */
  partner?: { micah: Record<string, unknown>; accessories: Accessory[]; scale?: number };
  likes?: Category[];
  dislikes?: string[]; // fritekst: «alkohol», «butikkjøpt» …
  budget?: [number, number]; // kr per besøk
  haggle?: 'aldri' | 'litt' | 'mye';
  visits?: string; // når hen kommer
  quote: string; // typisk replikk
  /** Historien gjennom sesongen, i rekkefølge (forslag). */
  story?: string[];
  /**
   * Når figuren kommer til disken (shared/regulars.ts): timene [from, to) i spilltid (to kan gå over midnatt, f.eks. 26 = kl. 02),
   * sjansen per bod per dag, og ev. ukedager (0 = søndag) med høyere sjanse eller som eneste dager.
   */
  visit?: { from: number; to: number; chance: number; peakDays?: number[]; peakChance?: number; onlyDays?: number[] };
  /**
   * Hvordan figuren handler: sjansen for ja til din pris (base) og hvor mye den faller per 100 % påslag (slope).
   * homemadeOnly = kjøper bare hjemmelaget; noDiscount = tar avslag som en fornærmelse.
   */
  buy?: { base: number; slope: number; homemadeOnly?: boolean; noDiscount?: boolean };
  /** Varen hen helst vil ha: velges først hvis den står på bordet. */
  favorite?: string;
  /** Replikker når handelen går bra eller dårlig. */
  lines?: { yes: string; no: string };
  /**
   * Bestilling (shared/orders.ts): `qty` stk av varen figuren ber om (sjansen `chance` per besøk) når det ikke står nok på
   * bordet. Hentes om `days` dager i timene `hours` (ellers besøkstimene) til veiledende pris + `markup`.
   * `deposit` = andelen hen betaler i forskudd (og krever tilbake hvis varen ikke er klar).
   * Replikkene: når hen spør, takker for ja, henter og blir skuffet. `news` = rosen i avisa dagen etter ({stall} = boden).
   */
  order?: {
    productId: string;
    qty?: number;
    chance: number;
    days: number;
    hours?: [number, number];
    markup: number;
    /** Fast pris for hele bestillingen (i stedet for veiledende pris + påslag), f.eks. gaveeska til Stian Strev. */
    price?: number;
    deposit?: number;
    ask: string;
    thanks: string;
    happy: string;
    sad: string;
    news?: string;
    /** Bare hjemmelaget (også når figuren ellers kjøper butikkjøpt). */
    homemade?: boolean;
    /** Fast hentedag (MMDD, f.eks. 1213 = luciadagen) i stedet for `days`. Hen spør tidligst `askFrom` (MMDD). */
    fixedDue?: number;
    askFrom?: number;
    /** Navnet som skal stå på varen (skrives med penn). Godtas når navnet inneholder siste ord, f.eks. «Berg». */
    name?: string;
    /** Sjansen per omskrevet etikett for at figuren ser jukset (forstørrelsesglass). */
    inspect?: number;
    /** Replikken og avisoppslaget når jukset blir avslørt ({stall} = boden). */
    caught?: string;
    exposed?: string;
  };
}

/** Felles for alle: bare de valgte delene, ingen tilfeldige briller, skjegg eller øredobber. */
const base = { size: 256, glassesProbability: 0, facialHairProbability: 0, earringsProbability: 0 };

export const CHARACTERS: Character[] = [
  // ---------- Stamkunder ----------
  {
    id: 'fru-kvist',
    name: 'Fru Kvist',
    title: 'Pensjonist og kakedommer',
    role: 'stamkunde',
    personality:
      'Har bakt syv slag hver jul i femti år, men i år er hendene for stive. Streng, men rettferdig: hun smaker, rynker på nesen og betaler godt for det som er ekte hjemmelaget. Merker butikkjøpt på lukta.',
    micah: {
      ...base,
      seed: 'Fru Kvist',
      hair: ['pixie'],
      hairColor: ['d6d6d6'],
      baseColor: ['f9c9b6'],
      glasses: ['round'],
      glassesProbability: 100,
      glassesColor: ['5b2a6e'],
      shirt: ['collared'],
      shirtColor: ['5b2a6e'],
      mouth: ['smirk'],
      eyes: ['eyes'],
      eyebrows: ['eyelashesDown'],
      nose: ['pointed'],
    },
    accessories: [
      { id: 'hatt', color: '5b2a6e', color2: 'c9a227' },
      { id: 'perlekjede' },
    ],
    likes: ['kaker', 'mat'],
    dislikes: ['butikkjøpt', 'alkohol'],
    budget: [150, 450],
    haggle: 'aldri',
    visits: 'Formiddager, særlig tirsdag og lørdag',
    favorite: 'syv_slag',
    visit: { from: 9, to: 13, chance: 0.25, peakDays: [2, 6], peakChance: 0.6 },
    buy: { base: 0.85, slope: 1.2, homemadeOnly: true },
    lines: { yes: '«Hm. Den får duge. Mamma ville ha godkjent den.»', no: '«Nei, takk. Så mye betalte vi ikke for kaker i min tid.»' },
    order: {
      productId: 'syv_slag',
      chance: 0.7,
      days: 3,
      markup: 0.35,
      deposit: 0.2,
      news: '«Akkurat som mine egne.» Fru Kvist (82) gir {stall} toppkarakter for kakeboksen med syv slag.',
      ask: '«Barnebarna kommer, og hendene mine vil ikke lenger. Kan du lage en kakeboks med syv slag til meg? Hjemmelaget, selvfølgelig.»',
      thanks: '«Fint. Da kommer jeg og henter den. Ikke skuff meg nå.»',
      happy: '«Alle sju! Akkurat som jeg lagde dem selv. Takk, kjære deg.»',
      sad: '«Ingen kakeboks? Jeg som hadde lovet barnebarna … Nei, nei.»',
    },
    quote: '«Er disse virkelig hjemmelaget? Jeg merker det, vet du.»',
    story: [
      'Første uke: kommer innom, smaker på en krumkake og sier at «den var nesten god».',
      'Bestiller en kakeboks med syv slag til barnebarna når det ikke står en på bordet, og henter den om tre dager (kundebestilling, 12.4: i spillet).',
      'Tredje uke: forteller at barnebarnet i Bergen kanskje ikke kommer hjem til jul i år.',
      'Lille julaften: kommer for siste kakeboks, med barnebarnet på slep. Leverer du, får boden et pent oppslag i avisa.',
      'Skriver du om etiketten og hun avslører det, forteller hun det til alle i gata.',
    ],
  },
  {
    id: 'haakon-hagen',
    name: 'Direktør Haakon Hagen-Haugli',
    title: 'Pensjonert direktør med god råd',
    role: 'stamkunde',
    personality:
      'Kjøper bare det fineste og det sjeldne. Spør aldri om prisen, men blir fornærmet av masseprodusert skrap. Forteller gjerne om hytta på Geilo.',
    micah: {
      ...base,
      seed: 'Haakon Hagen-Haugli',
      hair: ['mrClean'],
      hairColor: ['d6d6d6'],
      baseColor: ['eab08e'],
      facialHair: ['beard'],
      facialHairProbability: 100,
      facialHairColor: ['d6d6d6'],
      glasses: ['square'],
      glassesProbability: 100,
      glassesColor: ['000000'],
      shirt: ['collared'],
      shirtColor: ['1f3a5f'],
      mouth: ['pucker'],
      eyes: ['eyes'],
      eyebrows: ['down'],
    },
    accessories: [
      { id: 'hatt', color: '2b2b2b', color2: '7a1f1f' },
      { id: 'slips', color: '7a1f1f' },
    ],
    likes: ['dekor', 'alkohol', 'klaer'],
    dislikes: ['masseprodusert', 'avslag («Jeg er ingen gnier»)'],
    budget: [400, 3000],
    haggle: 'aldri',
    visits: 'Ettermiddager i helgene',
    favorite: 'lusekofte',
    visit: { from: 13, to: 17, chance: 0.15, peakDays: [0, 6], peakChance: 0.45 },
    buy: { base: 0.9, slope: 0.7, noDiscount: true },
    lines: { yes: '«Utmerket. Behold vekslepengene.»', no: '«Avslag? Ser jeg ut som en som trenger avslag?»' },
    order: {
      productId: 'lusekofte',
      chance: 0.5,
      days: 3,
      markup: 0.2,
      deposit: 0.25,
      ask: '«Svigermor fyller åtti. Skaff meg en ekte lusekofte innen tre dager, så skal De ikke angre. Her er et forskudd.»',
      thanks: '«Utmerket. Jeg stoler på Dem.»',
      happy: '«Strålende! Svigermor kommer til å gråte. Behold vekslepengene.»',
      sad: '«Ingen kofte? Da får jeg kjøpe et gavekort. Forskuddet, takk.»',
      news: 'Direktør Hagen-Haugli fant årets julegave hos {stall}: «Endelig en bod med kvalitet.»',
    },
    quote: '«Er dette den eneste? Utmerket. Pakk den inn.»',
    story: [
      'Leter etter en ekte lusekofte og en antikk julekule. Den som har sjeldne varer på bordet, får ham som stamkunde.',
      'Bestiller en lusekofte «til svigermor» (12.4: i spillet), betaler forskudd og godt over prisen.',
      'Tilbyr du avslag, blir han fornærmet og går.',
    ],
  },
  {
    id: 'lille-emma',
    name: 'Lille Emma (8 år)',
    title: 'Sparer til julegave til mamma',
    role: 'stamkunde',
    personality:
      'Har spart på en sparegris hele høsten og teller myntene på disken. Vil ha snøkula med landsbyen til mamma, men har aldri helt nok. Sjarmerer alle.',
    micah: {
      ...base,
      seed: 'Lille Emma',
      hair: ['full'],
      hairColor: ['f4d150'],
      baseColor: ['f9c9b6'],
      shirt: ['crew'],
      shirtColor: ['e8b923'],
      mouth: ['laughing'],
      eyes: ['smiling'],
      eyebrows: ['eyelashesUp'],
      nose: ['curve'],
    },
    accessories: [{ id: 'oreklokker', color: 'e85d9a', color2: 'ffffff' }],
    likes: ['godteri', 'leketoy', 'dekor'],
    dislikes: ['alkohol', 'lugubert'],
    budget: [20, 63],
    haggle: 'mye',
    visits: 'Etter skolen, kl. 14–16',
    favorite: 'snokule',
    visit: { from: 14, to: 16, chance: 0.35, onlyDays: [1, 2, 3, 4, 5] },
    buy: { base: 0.9, slope: 1.0 },
    lines: { yes: '«Tusen takk! Mamma kommer til å bli SÅ glad!»', no: '«Åh … da må jeg spare litt til.»' },
    quote: '«Hvor mye koster snøkula? … Har du en litt billigere snøkule?»',
    story: [
      'Kommer innom flere ganger og ser på snøkula med landsby (179 kr). Hun har 63 kr.',
      'Gir du henne snøkula for det hun har, får du mye omdømme, og mamma hennes skriver et takkebrev i avisa.',
      'Selger du snøkula til noen andre, kommer hun gråtende tilbake neste dag.',
    ],
  },
  {
    id: 'rolf-rask',
    name: 'Rolf Rask',
    title: 'Pendler med dårlig tid',
    role: 'stamkunde',
    personality:
      'Haster forbi på vei til bussen og kjøper noe varmt i farta. Betaler uten å se på prisen hvis det går fort, men venter ikke lenge.',
    micah: {
      ...base,
      seed: 'Rolf Rask',
      hair: ['fonze'],
      hairColor: ['2c1b18'],
      baseColor: ['d08b5b'],
      facialHair: ['scruff'],
      facialHairProbability: 100,
      facialHairColor: ['2c1b18'],
      shirt: ['open'],
      shirtColor: ['8a8a8a'],
      mouth: ['nervous'],
      eyes: ['round'],
      eyebrows: ['up'],
    },
    accessories: [
      { id: 'strikkelue', color: '4a5560', color2: 'e8dcc8' },
      { id: 'skjerf', color: '2f6b4f', color2: 'e8dcc8' },
    ],
    likes: ['drikke', 'mat'],
    dislikes: ['å vente'],
    budget: [40, 150],
    haggle: 'litt',
    visits: 'Hverdager kl. 15–18',
    favorite: 'glogg',
    visit: { from: 15, to: 18, chance: 0.4, onlyDays: [1, 2, 3, 4, 5] },
    buy: { base: 0.92, slope: 1.2 },
    lines: { yes: '«Perfekt, takk – må løpe!»', no: '«Glem det, bussen går!»' },
    order: {
      productId: 'glogg',
      qty: 6,
      chance: 0.25,
      days: 1,
      hours: [16, 18],
      markup: 0.25,
      ask: '«Julebord på jobben i morgen! Kan du ha seks kopper gløgg klare til meg mellom fire og seks? Jeg har ikke tid til å vente.»',
      thanks: '«Supert! Står det klart, så er det klart. Må løpe!»',
      happy: '«Seks kopper, rykende varme. Du redder julebordet!»',
      sad: '«Ingen gløgg? Nå kommer jeg for sent med tomme hender også.»',
      news: 'Julebordet på Bussdepotet ble reddet av gløgg fra {stall}, melder pendler Rolf Rask.',
    },
    quote: '«En kopp gløgg, takk – bussen går om fire minutter!»',
    story: [
      'Går fra boden hvis han må vente, men blir stamkunde hvis det alltid står noe varmt klart.',
      'Kaldt vær: kjøper to kopper, én til kollegaen.',
      'Bestiller seks kopper gløgg til julebordet dagen etter (12.4: i spillet). Står de ikke klare, går han.',
    ],
  },
  {
    id: 'line-berg',
    name: 'Line Berg',
    title: 'Småbarnsmor med stram julebudsjett',
    role: 'stamkunde',
    personality:
      'Har tre unger, ett budsjett og en liste. Prutter på alt, men er lojal mot boder som er greie. Forteller alle i barnehagen hvor det er billigst.',
    micah: {
      ...base,
      seed: 'Line Berg',
      hair: ['turban'],
      hairColor: ['77311d'],
      baseColor: ['ac6651'],
      earrings: ['stud'],
      earringsProbability: 100,
      earringColor: ['c9a227'],
      shirt: ['crew'],
      shirtColor: ['b3262d'],
      mouth: ['smile'],
      eyes: ['eyes'],
      eyebrows: ['eyelashesUp'],
    },
    accessories: [
      { id: 'strikkelue', color: 'b3262d', color2: 'ffffff' },
      { id: 'skjerf', color: 'e8dcc8', color2: 'b3262d' },
    ],
    likes: ['leketoy', 'kaker', 'godteri'],
    dislikes: ['dyrt', 'alkohol'],
    budget: [60, 250],
    haggle: 'mye',
    visits: 'Lørdager og etter barnehagen',
    favorite: 'pepperkakepose',
    visit: { from: 10, to: 17, chance: 0.2, peakDays: [6], peakChance: 0.5 },
    buy: { base: 0.6, slope: 1.8 },
    lines: { yes: '«Så hyggelig! Jeg skal si det til de andre i barnehagen.»', no: '«Det blir for dyrt for oss i år, dessverre.»' },
    order: {
      productId: 'pepperkakehus',
      chance: 0.5,
      days: 3,
      markup: 0.2,
      deposit: 0.2,
      name: 'Familien Berg',
      ask: '«Ungene ønsker seg et ekte pepperkakehus. Kan du bake et med «Familien Berg» på? Da ser de at det er vårt. Her er litt i forskudd.»',
      thanks: '«Å, de kommer til å bli så glade! Husk navnet, da.»',
      happy: '«Familien Berg! De kommer til å hoppe i taket. Tusen takk!»',
      sad: '«Ikke noe hus? Og jeg som hadde lovet ungene … Forskuddet vil jeg ha tilbake.»',
      news: 'Ungene til Line Berg jublet for pepperkakehuset fra {stall}: «Navnet vårt sto på taket!»',
    },
    quote: '«Får jeg tre for to hvis jeg tar én til?»',
    story: [
      'Gir du henne avslag, kommer hun tilbake med flere foreldre (flere kunder neste dag).',
      'Bestiller pepperkakehus med navnet til ungene på (12.4, med penn).',
    ],
  },
  {
    id: 'vilde-vibe',
    name: 'Vilde Vibe',
    title: 'Influenser (@vildevibe)',
    role: 'presse',
    personality:
      'Filmer alt. Vil ha noe gratis «for eksponering» og lover en story til 40 000 følgere. Sier du nei, kan storyen bli mindre hyggelig.',
    micah: {
      ...base,
      seed: 'Vilde Vibe',
      hair: ['full'],
      hairColor: ['e8dcc8'],
      baseColor: ['eab08e'],
      glasses: ['round'],
      glassesProbability: 100,
      glassesColor: ['e85d9a'],
      earrings: ['hoop'],
      earringsProbability: 100,
      earringColor: ['c9a227'],
      shirt: ['open'],
      shirtColor: ['e85d9a'],
      mouth: ['smirk'],
      eyes: ['smilingShadow'],
      eyebrows: ['eyelashesUp'],
    },
    accessories: [{ id: 'oreklokker', color: 'ffffff', color2: 'e85d9a' }],
    likes: ['dekor', 'drikke', 'klaer'],
    dislikes: ['stygg boddekor', 'å betale'],
    budget: [0, 120],
    haggle: 'mye',
    visits: 'Når det snør (fint lys)',
    favorite: 'julestjerne',
    visit: { from: 11, to: 15, chance: 0.12 },
    buy: { base: 0.4, slope: 1.8 },
    lines: { yes: '«Så fint! Det blir story i kveld, lov!»', no: '«Ok. Jeg tagger deg ikke, da.»' },
    quote: '«Hvis jeg får den gratis, tagger jeg boden din!»',
    story: [
      'Gratis vare: flere kunder dagen etter (storyen går viralt i markedet).',
      'Nei: hun legger ut en story om «den sure boden» (litt lavere omdømme).',
      'Pent pyntet bod med lyslenke gir bedre story.',
    ],
  },
  {
    id: 'per-penn',
    name: 'Per Penn',
    title: 'Journalist i Markedsposten',
    role: 'presse',
    personality:
      'Skriver avisa som ligger i postkassa hver morgen. Nysgjerrig, litt sladrete og alltid på jakt etter neste forside. Ærlige boder får pene ord, juksere får overskrifter.',
    micah: {
      ...base,
      seed: 'Per Penn',
      hair: ['fonze'],
      hairColor: ['77311d'],
      baseColor: ['f9c9b6'],
      glasses: ['square'],
      glassesProbability: 100,
      glassesColor: ['6b4224'],
      shirt: ['collared'],
      shirtColor: ['e8dcc8'],
      mouth: ['smirk'],
      eyes: ['eyes'],
      eyebrows: ['up'],
    },
    accessories: [
      { id: 'sixpence', color: '6b4224', color2: '4a3220' },
      { id: 'slips', color: '1f3a5f' },
    ],
    likes: ['drikke', 'kaker'],
    dislikes: ['juks'],
    budget: [30, 120],
    haggle: 'litt',
    visits: 'Tilfeldig, særlig etter et tyveri eller et tilsyn',
    favorite: 'kakao',
    visit: { from: 10, to: 16, chance: 0.12 },
    buy: { base: 0.8, slope: 1.2 },
    lines: { yes: '«Takk! Kanskje du havner i avisa en dag.»', no: '«Det får jeg skrive om …»' },
    order: {
      productId: 'syltetoy',
      qty: 3,
      chance: 0.8,
      days: 2,
      markup: 0.3,
      homemade: true,
      inspect: 0.5,
      ask: '«Jeg tester julesyltetøy for Markedsposten. Kan du ha tre glass hjemmelaget klare til meg i overmorgen? Ikke butikkjøpt, altså. Jeg sjekker etikettene.»',
      thanks: '«Avtale. Jeg tar med forstørrelsesglasset.»',
      happy: '«Ekte vare, det kjenner jeg. Dette blir en fin sak.»',
      sad: '«Ingen syltetøy? Det blir en kort sak, da.»',
      news: 'Markedsposten tester julesyltetøy: hjemmelaget fra {stall} får terningkast seks.',
      caught: '«Står det ikke Mills under lappen her? Dette blir en sak, gitt.»',
      exposed: 'AVSLØRT: {stall} solgte butikkjøpt syltetøy som «hjemmelaget». Markedsposten så det gjennom forstørrelsesglasset.',
    },
    quote: '«Har du en kommentar til Markedsposten?»',
    story: [
      'Intervjuer boden etter et tyveri: ærlig svar gir sympati (flere kunder), løgn kan avsløres.',
      'Skriver om den beste boden på julaften (årsrapporten).',
      'Bestiller tre glass hjemmelaget syltetøy til en test (12.4: i spillet). Skriver du «hjemmelaget» på butikkjøpt, kan han se det gjennom forstørrelsesglasset.',
    ],
  },
  {
    id: 'natt-nora',
    name: 'Natt-Nora',
    title: 'Kjenning av Fyren',
    role: 'natt',
    personality:
      'Dukker opp etter at gatelysene er tent. Betaler kontant, stiller ingen spørsmål og forventer det samme tilbake.',
    micah: {
      ...base,
      seed: 'Natt-Nora',
      hair: ['dannyPhantom'],
      hairColor: ['000000'],
      baseColor: ['77311d'],
      earrings: ['stud'],
      earringsProbability: 100,
      earringColor: ['8a8a8a'],
      shirt: ['open'],
      shirtColor: ['2b2b2b'],
      mouth: ['smirk'],
      eyes: ['eyesShadow'],
      eyebrows: ['eyelashesDown'],
    },
    accessories: [
      { id: 'caps', color: '2b2b2b', color2: '4a4a4a' },
      { id: 'skjerf', color: '2b2b2b', color2: '5b2a6e' },
    ],
    likes: ['lugubert', 'alkohol'],
    dislikes: ['Bipps', 'Tilsynsmannen'],
    budget: [100, 600],
    haggle: 'litt',
    visits: 'Om natta (kl. 21–02)',
    favorite: 'smuglersigaretter',
    visit: { from: 21, to: 26, chance: 0.25 },
    buy: { base: 0.9, slope: 0.9 },
    lines: { yes: '«Hyggelig å handle med deg. Vi har aldri møttes.»', no: '«Fyren hadde det billigere.»' },
    order: {
      productId: 'kinaputter',
      qty: 5,
      chance: 0.3,
      days: 2,
      hours: [21, 24],
      markup: 0.3,
      deposit: 0.5,
      ask: '«Jeg trenger fem pakker kinaputter. Til nyttårsaften, sånn i tilfelle. Halvparten nå, resten når jeg henter i overmorgen.»',
      thanks: '«Avtale. Vi har aldri snakket sammen.»',
      happy: '«Fem pakker. Du er grei, du.»',
      sad: '«Ingenting? Da vil jeg ha pengene mine tilbake. Nå.»',
    },
    quote: '«Fyren sa du hadde … varer.»',
    story: [
      'Kjøper luguberte varer om natta. Tipser du politiet om henne, slutter Fyren å svare på SMS.',
      'Bestiller fem pakker kinaputter med halvparten i forskudd (12.4: i spillet). Ingen avisoppslag, naturligvis.',
    ],
  },

  {
    id: 'brudeparet',
    name: 'Sara og Jonas',
    title: 'Brudeparet som gifter seg rett før jul',
    role: 'stamkunde',
    personality:
      'Skal gifte seg om få dager og har alt under kontroll, bortsett fra kransekaka. Sara har lister, Jonas har magefølelse. De smaker seg gjennom markedet for å finne den som kan bake til den store dagen.',
    micah: {
      ...base,
      seed: 'Sara',
      hair: ['full'],
      hairColor: ['77311d'],
      baseColor: ['f9c9b6'],
      earrings: ['stud'],
      earringsProbability: 100,
      earringColor: ['f6f1e7'],
      shirt: ['open'],
      shirtColor: ['f6f1e7'],
      mouth: ['laughing'],
      eyes: ['smiling'],
      eyebrows: ['eyelashesUp'],
      nose: ['tound'],
    },
    accessories: [
      { id: 'brudeslor', color: 'f6f1e7', color2: 'e8a0b4' },
      { id: 'brudebukett', color: 'f6f1e7', color2: 'e8a0b4' },
    ],
    partner: {
      micah: {
        ...base,
        seed: 'Jonas',
        hair: ['fonze'],
        hairColor: ['362c47'],
        baseColor: ['eab08e'],
        facialHair: ['scruff'],
        facialHairProbability: 100,
        facialHairColor: ['362c47'],
        shirt: ['collared'],
        shirtColor: ['1a1a1a'],
        mouth: ['smile'],
        eyes: ['eyes'],
        eyebrows: ['up'],
      },
      accessories: [
        { id: 'sloyfe', color: '1a1a1a' },
        { id: 'butonniere', color: 'f6f1e7', color2: '3f7a4f' },
      ],
    },
    likes: ['kaker', 'drikke', 'dekor'],
    dislikes: ['butikkjøpt', 'stress'],
    budget: [150, 600],
    haggle: 'litt',
    visits: 'Ettermiddager etter jobb, særlig fredag og lørdag',
    visit: { from: 15, to: 19, chance: 0.15, peakDays: [5, 6], peakChance: 0.4 },
    buy: { base: 0.7, slope: 1.2, homemadeOnly: true },
    lines: { yes: '«Den smaker bryllup! Ikke sant, Jonas?»', no: '«Vi må holde budsjettet. Bryllupet, vet du.»' },
    order: {
      productId: 'kransekake',
      chance: 0.6,
      days: 3,
      markup: 0.4,
      deposit: 0.3,
      homemade: true,
      name: 'Sara og Jonas',
      ask: '«Vi gifter oss på lørdag, og vi har ingen kransekake! Kan du bake en til oss, hjemmelaget, med «Sara og Jonas» på? Her er litt i forskudd.»',
      thanks: '«Du redder bryllupet vårt. Bokstavelig talt.»',
      happy: '«Sara og Jonas! Den er perfekt. Kom gjerne innom på dansen.»',
      sad: '«Ingen kransekake? Til bryllupet vårt? … Forskuddet, takk.»',
      news: 'Kransekaka fra {stall} sto til tolv i bryllupet til Sara og Jonas: «Gjestene spurte hvor vi hadde den fra.»',
    },
    quote: '«Smaker dette bryllup, synes du?»',
    story: [
      'Smaker seg gjennom markedet. Liker de det hjemmelagede ditt, får du bestillingen.',
      'Bestiller en kransekake med «Sara og Jonas» på (penn), med forskudd og godt påslag.',
    ],
  },

  {
    id: 'styrer-turid',
    name: 'Styrer Turid',
    title: 'Styrer i Tyttebærhaugen barnehage',
    role: 'stamkunde',
    personality:
      'Har styrt Tyttebærhaugen i tjue år og har alltid refleksvesten på. Varm, praktisk og litt stresset i desember. Luciatoget er årets høydepunkt, og i år skal det være ekte lussekatter, ikke fra butikken.',
    micah: {
      ...base,
      seed: 'Styrer Turid',
      hair: ['pixie'],
      hairColor: ['c9a227'],
      baseColor: ['f9c9b6'],
      glasses: ['round'],
      glassesProbability: 100,
      glassesColor: ['2f6b4f'],
      shirt: ['crew'],
      shirtColor: ['2f6b4f'],
      mouth: ['smile'],
      eyes: ['smiling'],
      eyebrows: ['up'],
    },
    accessories: [{ id: 'refleksvest' }],
    partner: {
      scale: 0.72,
      micah: {
        ...base,
        seed: 'Lucia',
        hair: ['full'],
        hairColor: ['e8dcc8'],
        baseColor: ['eab08e'],
        shirt: ['crew'],
        shirtColor: ['fbf6e9'],
        mouth: ['smirk'],
        eyes: ['eyes'],
        eyebrows: ['eyelashesUp'],
      },
      accessories: [{ id: 'lysekrone' }],
    },
    likes: ['kaker', 'mat', 'drikke'],
    dislikes: ['butikkjøpt', 'nøtter («allergivennlig barnehage»)'],
    budget: [50, 300],
    haggle: 'litt',
    visits: 'Morgener på hverdager, før barnehagen fylles opp',
    favorite: 'lussekatt',
    visit: { from: 7, to: 10, chance: 0.15, peakDays: [1, 2, 3, 4, 5], peakChance: 0.3 },
    buy: { base: 0.7, slope: 1.4 },
    lines: { yes: '«Den tar jeg med til personalrommet. De fortjener det.»', no: '«Barnehagebudsjettet, vet du. Kanskje neste gang.»' },
    order: {
      productId: 'lussekatt',
      qty: 24,
      chance: 0.7,
      days: 0, // fast dag
      fixedDue: 1213,
      askFrom: 1206,
      hours: [7, 9],
      markup: 0.25,
      deposit: 0.25,
      homemade: true,
      ask: '«Luciatoget vårt går den trettende, og barna skal ha lussekatter etterpå. Kan du bake tjuefire, hjemmelagede? En til hvert barn. Jeg henter dem tidlig, mellom sju og ni. Her er litt i forskudd.»',
      thanks: '«Å, så fint! Jeg skriver det på tavla i garderoben.»',
      happy: '«Tjuefire lussekatter! Og de lukter safran helt ut i bilen. Barna kommer til å synge ekstra høyt.»',
      sad: '«Ingen lussekatter? Barna sang for tomme fat i dag … Forskuddet vil jeg ha tilbake.»',
      news: 'Luciatoget fra Tyttebærhaugen barnehage stoppet ved {stall} med lussekatter til alle: «Det luktet safran over hele markedet.»',
    },
    quote: '«Har du noe som tåler å bli spist av tjue treåringer?»',
    story: [
      'Kommer innom på morgenen på vei til barnehagen. Liker hun det du selger, spør hun om luciadagen.',
      'Bestiller tjuefire hjemmelagede lussekatter til 13. desember, hentes kl. 7–9. Fast dato.',
      'Går dagen tapt, kan du gjøre det godt igjen med lussekatter til foreldrekaffen før jul.',
    ],
  },

  {
    id: 'fru-lund',
    name: 'Fru Lund',
    title: 'Leder av Kransekakekomiteen i Velforeningen',
    role: 'stamkunde',
    personality:
      'Har ledet Kransekakekomiteen i Velforeningen siden 1987 og bærer formannskjedet til alle anledninger. Skriver protokoll over alt, også over hvem som leverte kransekake i fjor. Kommer ikke til disken: komiteen lyser ut oppdraget i avisa.',
    micah: {
      ...base,
      seed: 'Fru Lund',
      hair: ['pixie'],
      hairColor: ['b8b8c8'],
      baseColor: ['eab08e'],
      glasses: ['square'],
      glassesProbability: 100,
      glassesColor: ['7a1f1f'],
      earrings: ['stud'],
      earringsProbability: 100,
      earringColor: ['c9a227'],
      shirt: ['collared'],
      shirtColor: ['7a1f1f'],
      mouth: ['smirk'],
      eyes: ['eyes'],
      eyebrows: ['down'],
    },
    accessories: [
      { id: 'hatt', color: '2b2b2b', color2: 'c9a227' },
      { id: 'formannskjede', color: 'c9a227' },
    ],
    likes: ['kaker'],
    dislikes: ['butikkjøpt', 'for sent levert'],
    visits: 'Aldri ved disken: oppdraget står i avisa fra 14. desember',
    quote: '«Komiteen har bestemt: tre kransekaker, og ikke én mer.»',
    story: [
      'Avisa 14. desember: Velforeningen søker kransekake til julebordet 20. desember.',
      'De tre første bodene i markedet som leverer en hjemmelaget kransekake før 19. desember kl. 18, får dobbel pris og diplom. Den første får vandrepokalen.',
    ],
  },

  {
    id: 'bestemor-gunn',
    name: 'Bestemor Gunn (82)',
    title: 'Har mistet den gamle julebaksten sin',
    role: 'stamkunde',
    personality:
      'Har bakt til hele bygda i seksti år, men nå er den gamle oppskriftsboka borte. Kommer én gang, ser på lappene dine og spør pent om å få en. Hun har noe å gi tilbake, tror hun. «Den er god for halsen, vennen.»',
    micah: {
      ...base,
      seed: 'Bestemor Gunn',
      hair: ['pixie'],
      hairColor: ['e8e8e8'],
      baseColor: ['f9c9b6'],
      glasses: ['round'],
      glassesProbability: 100,
      glassesColor: ['6b4224'],
      shirt: ['collared'],
      shirtColor: ['6b8f71'],
      mouth: ['smile'],
      eyes: ['smiling'],
      eyebrows: ['eyelashesDown'],
      nose: ['curve'],
    },
    accessories: [
      { id: 'harknute', color: 'e8e8e8' },
      { id: 'heklesjal', color: 'b3262d', color2: 'f6f1e7' },
    ],
    likes: ['kaker'],
    dislikes: ['oppskrifter i bok («de er ikke ekte»)'],
    visits: 'Én gang i desember, mellom kl. 10 og 15. Avisa varsler dagen før.',
    quote: '«Kan jeg få den? Jeg tror jeg har en gammel oppskrift til deg et sted …»',
    story: [
      'Vil ha én bestemt oppskriftslapp du har løs i boden. Heftene er trygge.',
      'Ja: lappen er borte (den havner hos en annen bod), og hun gir deg oftest sin hemmelige hostesaft-oppskrift. Ellers gullkuponger på bakevarer.',
      'Nei: hun takker og går.',
    ],
  },

  {
    id: 'slb',
    name: 'Tove Telle',
    title: 'Statistisk Lokal Byrå',
    role: 'stamkunde',
    personality:
      'Teller alt som kan telles på markedet, og noe som ikke kan det. Har skjema i tre eksemplarer og en rød penn. Spør om ting som sto i avisa for noen dager siden, og liker ikke å bli løyet til.',
    micah: {
      ...base,
      seed: 'Tove Telle SLB',
      hair: ['full'],
      hairColor: ['3b2a20'],
      baseColor: ['f9c9b6'],
      glasses: ['square'],
      glassesProbability: 100,
      glassesColor: ['2b5d8a'],
      shirt: ['collared'],
      shirtColor: ['4a5560'],
      mouth: ['smirk'],
      eyes: ['eyes'],
      eyebrows: ['up'],
      nose: ['pointed'],
    },
    accessories: [
      { id: 'adgangskort', color: '2b5d8a', color2: 'f6f1e7' },
      { id: 'skriveplate', color: 'a87a4a', color2: 'fbf6e9' },
    ],
    likes: [],
    dislikes: ['usanne opplysninger'],
    visits: 'Tre ganger i desember, mellom kl. 10 og 16, med minst to dager imellom.',
    quote: '«Bare et par spørsmål til statistikken. Det tar ikke lang tid.»',
    story: [
      'Første besøk: spør om temperaturen eller strømprisen en dag for 2–5 dager siden. 1000 kr for innsatsen uansett.',
      'Andre besøk: riktig svar gir en varmeovn.',
      'Tredje besøk: riktig svar gir en terrassevarmer.',
      'Feil svar: et brev i postkassa neste morgen, og byrået kommer aldri igjen.',
    ],
  },
  {
    id: 'stian-strev',
    name: 'Stian Strev',
    title: 'Kjæreste på prøve',
    role: 'stamkunde',
    personality:
      'Nervøs, velkledd og fast bestemt på å imponere Vivian, som ikke er lett å imponere. Betaler hva som helst for at det skal bli riktig, men vet ikke helt hva riktig er. Får han feil, kommer han tilbake. Hver dag.',
    micah: {
      ...base,
      seed: 'Stian Strev',
      hair: ['dannyPhantom'],
      hairColor: ['e0b36a'],
      baseColor: ['f9c9b6'],
      shirt: ['collared'],
      shirtColor: ['1f3a5f'],
      mouth: ['nervous'],
      eyes: ['eyes'],
      eyebrows: ['up'],
      nose: ['tound'],
    },
    accessories: [{ id: 'skjerf', color: 'a3262a', color2: 'f2e6d0' }],
    likes: ['dekor'],
    dislikes: ['billig skrap'],
    budget: [100, 600],
    haggle: 'aldri',
    visits: 'Når som helst mellom kl. 8 og 23, oftest fredag og lørdag',
    visit: { from: 8, to: 23, chance: 0.2, peakDays: [5, 6], peakChance: 0.5 },
    buy: { base: 0.85, slope: 1 },
    lines: { yes: '«Tror du hun liker den? Jeg tar den uansett.»', no: '«Nei … hun ville sagt at den var for enkel.»' },
    order: {
      productId: 'gaveeske', // gaveeska med julekuler (GIFT_BOX i shared/products.ts)
      chance: 0.6,
      days: 5,
      hours: [8, 23], // hele hentedagen: også de som bare er innom morgen og kveld
      markup: 0,
      price: 5000,
      ask: '«Vivian fyller år. Jeg trenger fire julekuler i en ordentlig gaveeske, ikke en pose. Hun sier alltid at det var bedre før. Fem tusen kontant, hvis du klarer det.»',
      thanks: '«Takk. Takk! Ikke si noe til henne hvis du ser henne.»',
      happy: '«Perfekt. Hun kommer til å elske dem. Tror jeg.»',
      sad: '«Ingen eske? Nå må jeg kjøpe blomster på bensinstasjonen igjen.»',
    },
    quote: '«Hva ville du gitt en som har alt, og som ikke liker noe av det?»',
    story: [
      'Bestiller fire julekuler i en gaveeske til kjæresten Vivian, og betaler 5000 kr. Gaveeska får du ved å klippe merkelappen av en tom premieeske med saks.',
      'Hun vil ha fire antikke julekuler, men det sier han ikke. Han hinter bare: «Hun sier alltid at det var bedre før.»',
      'Er det en eneste vanlig kule i eska, kommer han tilbake dagen etter, flere ganger om dagen, og krever pengene tilbake. Han går ikke før han har fått dem, og omdømmet faller hver dag.',
      'Han leverer bare eska tilbake: «Hun kastet kulene.» Historien er tapt, og den kan ikke prøves igjen.',
    ],
  },

  // ---------- Myndigheter ----------
  {
    id: 'tyttebaerpolitiet',
    name: 'Betjent Tore Tyttebær',
    title: 'Tyttebærpolitiet',
    role: 'myndighet',
    personality:
      'Markedets eget politi, med en tyttebærkvist i luemerket. Tar imot tips om dagens etterlyste og henter tyven før natta. Svært glad i tyttebærsyltetøy.',
    micah: {
      ...base,
      seed: 'Tore Tyttebær',
      hair: ['fonze'],
      hairColor: ['ac6651'],
      baseColor: ['eab08e'],
      facialHair: ['scruff'],
      facialHairProbability: 100,
      facialHairColor: ['77311d'],
      shirt: ['collared'],
      shirtColor: ['1f2f4f'],
      mouth: ['smile'],
      eyes: ['eyes'],
      eyebrows: ['up'],
    },
    accessories: [{ id: 'politilue', color: '1f2f4f', color2: 'c8102e' }],
    likes: ['mat'],
    dislikes: ['falske tips'],
    visits: 'Når noen melder fra om den etterlyste',
    quote: '«Takk for tipset! Vi tar en titt.»',
    story: [
      'Meld til Tyttebærpolitiet er en liten knapp i kundevinduet.',
      'Riktig tips: Tore henter tyven og kommer med dusøren.',
      'Mange feil tips: han begynner å sukke når du ringer.',
    ],
  },
  {
    id: 'tilsynsmannen',
    name: 'Tilsynsmannen',
    title: 'Markedstilsynet',
    role: 'myndighet',
    inGame: 'Kommer på tilsyn til boden (avslører falske «hjemmelaget»-etiketter og alkohol før kl. 18).',
    personality: 'Streng, grundig og humørløs. Skriver på en blokk og ser lenge på etikettene.',
    micah: {
      seed: 'Tilsynsmannen',
      size: 256,
      glassesProbability: 100,
      facialHairProbability: 100,
      earringsProbability: 0,
      glasses: ['square'],
      facialHair: ['scruff'],
      hair: ['mrClean'],
      mouth: ['nervous'],
      eyes: ['eyes'],
      eyebrows: ['down'],
      shirt: ['collared'],
      shirtColor: ['4a5560'],
      baseColor: ['ac6651'],
      hairColor: ['77311d'],
      facialHairColor: ['2c1b18'],
      glassesColor: ['000000'],
    },
    accessories: [],
    quote: '«Bare fortsett som normalt. Jeg skal bare se litt.»',
  },

  // ---------- Selgere ----------
  {
    id: 'forsikringsselgeren',
    name: 'Frida fra Trygg & Tryggere',
    title: 'Forsikringsselger',
    role: 'selger',
    inGame: 'Kommer innom to ganger om dagen og selger forsikringer.',
    personality: 'Alltid blid, alltid i nisselue, og alltid med en forsikring du ikke visste du trengte.',
    micah: {
      seed: 'Felix',
      size: 256,
      earringsProbability: 100,
      glassesProbability: 0,
      facialHairProbability: 0,
      shirt: ['crew'],
      earrings: ['hoop'],
      hair: ['full'],
      mouth: ['pucker'],
      eyes: ['smilingShadow'],
      eyebrows: ['eyelashesUp'],
      earringColor: ['c31d1d'],
      eyesColor: ['0c7297'],
      eyeShadowColor: ['e0ddff', 'ffeba4', 'ffedef', 'ffffff'],
      mouthColor: ['c50233'],
      shirtColor: ['ba1717'],
      baseColor: ['f9c9b6'],
    },
    accessories: [{ id: 'nisselue' }],
    quote: '«Hva om det begynner å regne inn i bodene? Hva da?»',
  },
  {
    id: 'kiwi-kjell',
    name: 'Kiwi-Kjell',
    title: 'Gavekortselger fra KIWI',
    role: 'selger',
    inGame: 'Bytter varer mot gavekort til KIWI.',
    personality: 'Grønn til fingerspissene. Snakker om priser som andre snakker om været.',
    micah: { ...base, seed: 'kiwi-kjell', hair: ['fonze'], hairColor: ['2c1b18'], baseColor: ['eab08e'], shirt: ['crew'], shirtColor: ['1f8f3a'], mouth: ['smile'], eyes: ['eyes'], eyebrows: ['up'] },
    accessories: [{ id: 'caps', color: '1f8f3a', color2: 'ffffff' }],
    quote: '«Grønne priser, grønne gavekort!»',
  },
  {
    id: 'rema-rita',
    name: 'Rema-Rita',
    title: 'Gavekortselger fra REMA 1000',
    role: 'selger',
    inGame: 'Bytter varer mot gavekort til REMA 1000.',
    personality: 'Enkel og ærlig. Stort sett.',
    micah: { ...base, seed: 'rema-rita', hair: ['pixie'], hairColor: ['000000'], baseColor: ['ac6651'], shirt: ['collared'], shirtColor: ['1d3f8f'], mouth: ['smile'], eyes: ['eyes'], eyebrows: ['eyelashesUp'] },
    accessories: [{ id: 'strikkelue', color: '1d3f8f', color2: 'c8102e' }],
    quote: '«Enkelt og ærlig: du gir meg varer, jeg gir deg et gavekort.»',
  },
  {
    id: 'ekstra-eva',
    name: 'Ekstra-Eva',
    title: 'Gavekortselger fra Extra',
    role: 'selger',
    inGame: 'Bytter varer mot gavekort til Extra.',
    personality: 'Litt dyrere. Mye mer rødt.',
    micah: { ...base, seed: 'ekstra-eva', hair: ['full'], hairColor: ['ac6651'], baseColor: ['f9c9b6'], shirt: ['crew'], shirtColor: ['e30613'], mouth: ['laughing'], eyes: ['smiling'], eyebrows: ['eyelashesUp'] },
    accessories: [{ id: 'oreklokker', color: 'ffe600', color2: 'e30613' }],
    quote: '«Litt dyrere gavekort. Mye mer rødt. Vil du bytte?»',
  },
  {
    id: 'klas-olsen',
    name: 'Klas Olsen',
    title: 'Jernvarehandler',
    role: 'selger',
    inGame: 'Nettbutikken for esker, verktøy og elektrisk (bare navnet vises i dag).',
    personality: 'Har alt, finner alt, og har en mening om hvilken skrutrekker du egentlig trenger.',
    micah: {
      ...base,
      seed: 'Klas Olsen',
      hair: ['mrClean'],
      hairColor: ['8a8a8a'],
      baseColor: ['eab08e'],
      facialHair: ['beard'],
      facialHairProbability: 100,
      facialHairColor: ['8a8a8a'],
      shirt: ['collared'],
      shirtColor: ['1f3a5f'],
      mouth: ['smile'],
      eyes: ['eyes'],
      eyebrows: ['down'],
    },
    accessories: [{ id: 'caps', color: '1f3a5f', color2: 'e8b923' }],
    quote: '«Den skrutrekkeren? Nei, nei. Du trenger denne.»',
  },
  {
    id: 'eivbla',
    name: 'Eivblå Halvstrøm',
    title: 'Kokk og spaltist i Markedsposten',
    role: 'presse',
    inGame: 'Skriver dagens oppskrift i avisa («Eivblås Halvstrøms hjørne»; bare navnet vises i dag).',
    personality: 'Dramatisk kjøkkensjef som mener alt blir bedre med mer smør. Siterer seg selv.',
    micah: {
      ...base,
      seed: 'Eivbla Halvstrom',
      hair: ['full'],
      hairColor: ['f4d150'],
      baseColor: ['f9c9b6'],
      earrings: ['hoop'],
      earringsProbability: 100,
      earringColor: ['1f3a5f'],
      shirt: ['crew'],
      shirtColor: ['ffffff'],
      mouth: ['laughing'],
      eyes: ['smiling'],
      eyebrows: ['eyelashesUp'],
    },
    accessories: [{ id: 'kokkelue' }],
    quote: '«Smør er ikke en ingrediens. Smør er en holdning.»',
  },
];

export const CHARACTER_BY_ID: Record<string, Character> = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

export const ROLE_LABEL: Record<CharacterRole, string> = {
  stamkunde: 'Stamkunder',
  myndighet: 'Myndigheter',
  selger: 'Selgere',
  presse: 'Presse og media',
  natt: 'Nattens folk',
};
