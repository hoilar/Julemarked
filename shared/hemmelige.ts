// De hemmelige glansbildene: bakerst i Glansboka. Du ser bare en silhuett, «???» og et lite hint til du har fått dem.
// De gis for ting du gjør i spillet (handle, lese, svi, snoke …), ikke for varer. Noen gir en bitteliten bonus,
// andre bare æren. De teller ikke mot full bok og premien «Glanssamler».
// Tellingen: «antall» (legges til), «dager» (én gang per dag), «på rad» (dager etter hverandre) eller «høyeste»
// (det beste du har hatt, f.eks. saldoen på madrassen). Det som står i databasen fra før, regnes med (se server).

export type SecretCount = 'antall' | 'dager' | 'rad' | 'hoyeste';

export interface SecretDef {
  id: string;
  name: string;
  emoji: string; // reserve hvis glansbildet mangler
  image?: string;
  /** Vises før du har fått bildet. */
  hint: string;
  /** Hva du gjorde (vises når du har fått det). */
  how: string;
  goal: number;
  count: SecretCount;
  /** Bonusen, eller null: bare æren. */
  bonus: string | null;
}

/** Bonusene, samlet så de er lette å justere. */
export const SECRET_BONUS = {
  /** Rabatt på varene hos KIWI, REMA 1000 og Extra (hver for seg). */
  grocery: 0.02,
  /** Rabatt hos Klas Olsen og i Dekoringen. */
  klas: 0.03,
  dekoringen: 0.03,
  /** Kr av frakten (standard og ekspress) når frakten ikke er gratis. */
  shippingOff: 5,
  /** Prosentpoeng mindre i salgsgebyr på Funnet.no. */
  funnetFee: 0.02,
  /** Prosentpoeng ekstra på rabattkupongene fra avisa. */
  couponExtra: 2,
  /** Sjanse for at kjelen ikke svir seg likevel (som en svak termostat). */
  burnSave: 0.25,
  /** Ekstra sjanse for én vare til i kjelen. */
  kettleExtra: 0.01,
  /** Pynten virker så mye sterkere. */
  decor: 1.05,
  /** Stamkundene sier oftere ja (lagt til sjansen). */
  regularYes: 0.03,
  /** Stamkundene gir så mye i tips når de kjøper. */
  regularTip: 0.03,
  /** Musikken virker så mye sterkere. */
  music: 1.1,
  /** Sjansen for båndsalat ganges med dette. */
  tapeEat: 0.7,
  /** Blanke nøkler fra Fyren koster så mye av prisen. */
  keys: 0.5,
  /** Sjansen for at en sikring ryker (strømbrudd, turbo) ganges med dette. */
  fuse: 0.5,
  /** Rente per dag på madrassen (kl. 08). Halvparten av sparekontoen. */
  madrass: 0.0025,
  /** Fyren bak containeren: rabatt på alt. */
  fyren: 0.05,
  /** Kundene betaler så mye mer for powerbanker. */
  powerbank: 1.05,
  /** Bensinen på en handletur koster så mye av prisen. */
  fuel: 0.85,
};

const pctTxt = (x: number) => `${Math.round(x * 100)} %`;

export const SECRETS: SecretDef[] = [
  // Handel
  { id: 'h_kiwi', name: 'KIWI-kortet', emoji: '💚', image: '/art/glansbok/hemmelig/kiwi.png', hint: 'Noe med grønne poser …', how: 'Handlet 25 ganger hos KIWI', goal: 25, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.grocery)} billigere hos KIWI` },
  { id: 'h_rema', name: 'Fast kunde på REMA', emoji: '💙', image: '/art/glansbok/hemmelig/rema.png', hint: 'Noe med blå poser …', how: 'Handlet 25 ganger hos REMA 1000', goal: 25, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.grocery)} billigere hos REMA 1000` },
  { id: 'h_extra', name: 'Litt Extra', emoji: '❤️', image: '/art/glansbok/hemmelig/extra.png', hint: 'Noe med røde poser …', how: 'Handlet 25 ganger hos Extra', goal: 25, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.grocery)} billigere hos Extra` },
  { id: 'h_klas', name: 'Klas sin bestekunde', emoji: '🔧', image: '/art/glansbok/hemmelig/klas.png', hint: 'Klas Olsen kjenner deg igjen …', how: 'Handlet 20 ganger hos Klas Olsen', goal: 20, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.klas)} billigere hos Klas Olsen` },
  { id: 'h_dekoringen', name: 'Pyntefeber', emoji: '🎀', image: '/art/glansbok/hemmelig/dekoringen.png', hint: 'Litt for glad i pynt …', how: 'Handlet 10 ganger i Dekoringen', goal: 10, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.dekoringen)} billigere i Dekoringen` },
  { id: 'h_poseberget', name: 'Poseberget', emoji: '🛍️', image: '/art/glansbok/hemmelig/poseberget.png', hint: 'Det hoper seg opp ved boden …', how: 'Hatt over 10 handleposer ved boden samtidig', goal: 11, count: 'hoyeste', bonus: `Frakten koster ${SECRET_BONUS.shippingOff} kr mindre` },
  { id: 'h_pakkesel', name: 'Pakkesel', emoji: '🎒', image: '/art/glansbok/hemmelig/pakkesel.png', hint: 'Tungt på ryggen …', how: 'Fylt ryggsekken nesten helt (90 %)', goal: 1, count: 'hoyeste', bonus: null },
  { id: 'h_funnet', name: 'Funnet-gründer', emoji: '🏷️', image: '/art/glansbok/hemmelig/funnet.png', hint: 'Handel mellom bodene …', how: 'Solgt 10 ganger på Funnet.no', goal: 10, count: 'antall', bonus: `Funnet.no tar ${Math.round(SECRET_BONUS.funnetFee * 100)} prosentpoeng mindre i gebyr` },
  // Lese og lære
  { id: 'h_bokorm', name: 'Bokormen', emoji: '📖', image: '/art/glansbok/hemmelig/bokorm.png', hint: 'Står det noe om det i håndboka?', how: 'Lest alle sidene i Bodeierhåndboka', goal: 1, count: 'hoyeste', bonus: null },
  { id: 'h_avisleser', name: 'Avisleseren', emoji: '📰', image: '/art/glansbok/hemmelig/avisleser.png', hint: 'Postkassa hver morgen …', how: 'Hentet avisa 10 forskjellige dager', goal: 10, count: 'dager', bonus: `Rabattkupongene gir ${SECRET_BONUS.couponExtra} prosentpoeng mer` },
  // Kjelen og maskinene
  { id: 'h_svidd', name: 'Svidd igjen', emoji: '🔥', image: '/art/glansbok/hemmelig/svidd.png', hint: 'Det lukter svidd …', how: 'Svidd 20 porsjoner i kjelen', goal: 20, count: 'antall', bonus: `${pctTxt(SECRET_BONUS.burnSave)} sjanse for at kjelen ikke svir seg likevel` },
  { id: 'h_kjokkensjef', name: 'Kjøkkensjef', emoji: '🍲', image: '/art/glansbok/hemmelig/kjokkensjef.png', hint: 'Mange, mange omganger …', how: 'Laget 100 omganger i kjelen', goal: 100, count: 'antall', bonus: `${pctTxt(SECRET_BONUS.kettleExtra)} ekstra sjanse for én vare til i kjelen` },
  { id: 'h_samlebaand', name: 'Samlebånd', emoji: '⚙️', image: '/art/glansbok/hemmelig/samlebaand.png', hint: 'Alt går på en gang …', how: 'Hatt fire maskiner i gang samtidig', goal: 4, count: 'hoyeste', bonus: null },
  // Pynt og bod
  { id: 'h_juleglans', name: 'Juleglans', emoji: '✨', image: '/art/glansbok/hemmelig/juleglans.png', hint: 'Ikke en ledig krok …', how: 'Pyntet hver eneste pynteplass på boden', goal: 1, count: 'hoyeste', bonus: `Pynten virker ${pctTxt(SECRET_BONUS.decor - 1)} sterkere` },
  { id: 'h_lysfest', name: 'Lysfest', emoji: '💡', image: '/art/glansbok/hemmelig/lysfest.png', hint: 'Lys i mørket, kveld etter kveld …', how: 'Hatt lys på boden 5 kvelder', goal: 5, count: 'dager', bonus: null },
  // Historier
  { id: 'h_laerling', name: 'Lærling', emoji: '📜', image: '/art/glansbok/hemmelig/laerling.png', hint: 'Stamkundene har mye å fortelle …', how: 'Fullført 3 historier', goal: 3, count: 'hoyeste', bonus: `Stamkundene sier oftere ja (+${pctTxt(SECRET_BONUS.regularYes)})` },
  { id: 'h_forteller', name: 'Fortellerens venn', emoji: '📚', image: '/art/glansbok/hemmelig/forteller.png', hint: '… og enda mer å fortelle', how: 'Fullført 5 historier', goal: 5, count: 'hoyeste', bonus: `Stamkundene gir ${pctTxt(SECRET_BONUS.regularTip)} i tips` },
  { id: 'h_bestemor', name: 'Bestemors favoritt', emoji: '👵', image: '/art/glansbok/hemmelig/bestemor.png', hint: 'En gammel dame leter etter noe …', how: 'Ga Bestemor Gunn oppskriften hun lette etter', goal: 1, count: 'antall', bonus: null },
  // Musikk
  { id: 'h_julestemning', name: 'Julestemning', emoji: '🎶', image: '/art/glansbok/hemmelig/julestemning.png', hint: 'Musikk, dag etter dag …', how: 'Spilt julemusikk 5 dager på rad', goal: 5, count: 'rad', bonus: `Musikken virker ${pctTxt(SECRET_BONUS.music - 1)} sterkere` },
  { id: 'h_bandsalat', name: 'Båndsalat', emoji: '🍝', image: '/art/glansbok/hemmelig/bandsalat.png', hint: 'Spilleren er sulten …', how: 'Kassettspilleren har spist båndet 3 ganger', goal: 3, count: 'antall', bonus: `${pctTxt(1 - SECRET_BONUS.tapeEat)} mindre sjanse for båndsalat` },
  // Lyssky
  { id: 'h_nokkelsmed', name: 'Nøkkelsmed', emoji: '🗝️', image: '/art/glansbok/hemmelig/nokkelsmed.png', hint: 'Såpe kan brukes til mer enn vasking …', how: 'Kopiert 3 nøkler', goal: 3, count: 'antall', bonus: 'Blanke nøkler er halv pris hos Fyren bak containeren' },
  { id: 'h_usynlig', name: 'Usynlig', emoji: '🥷', image: '/art/glansbok/hemmelig/usynlig.png', hint: 'Ingen vet hvem du er …', how: 'Snoket bak disken med finlandshette 3 ganger uten å bli tatt', goal: 3, count: 'antall', bonus: null },
  { id: 'h_kjent_ansikt', name: 'Kjent ansikt', emoji: '📋', image: '/art/glansbok/hemmelig/kjent_ansikt.png', hint: 'Tilsynsmannen kjenner deg igjen …', how: 'Fått bot av Tilsynsmannen 3 ganger', goal: 3, count: 'antall', bonus: 'Ett frikort: neste gang ser Tilsynsmannen en annen vei' },
  // Strøm og penger
  { id: 'h_i_morket', name: 'I mørket', emoji: '🕯️', image: '/art/glansbok/hemmelig/i_morket.png', hint: 'Når lyset går …', how: 'Vært gjennom 3 strømbrudd', goal: 3, count: 'antall', bonus: `${pctTxt(1 - SECRET_BONUS.fuse)} mindre sjanse for at en sikring ryker` },
  { id: 'h_madrass', name: 'Madrassmillionær', emoji: '🛏️', image: '/art/glansbok/hemmelig/madrass.png', hint: 'Noe ligger under madrassen …', how: 'Hatt 10 000 kr på madrassen', goal: 10000, count: 'hoyeste', bonus: `Madrassen gir ${(SECRET_BONUS.madrass * 100).toLocaleString('nb-NO')} % rente hver morgen` },
  { id: 'h_powerbank', name: 'Powerbanksjef', emoji: '🔋', image: '/art/glansbok/hemmelig/powerbank.png', hint: 'Batterier med ny tekst …', how: 'Solgt 10 powerbanker', goal: 10, count: 'hoyeste', bonus: `Kundene betaler ${pctTxt(SECRET_BONUS.powerbank - 1)} mer for powerbanker` },
  // Markedet rundt
  { id: 'h_lykkehjulet', name: 'Lykkehjulet', emoji: '🎰', image: '/art/glansbok/hemmelig/lykkehjulet.png', hint: 'Tallene var med deg …', how: 'Vunnet i julelotteriet', goal: 1, count: 'hoyeste', bonus: null },
  { id: 'h_nattevakt', name: 'Nattevakt', emoji: '🚨', image: '/art/glansbok/hemmelig/nattevakt.png', hint: 'Noe hylte i natt …', how: 'Alarmen skremte bort nattetyven', goal: 1, count: 'antall', bonus: null },
  { id: 'h_kransekake', name: 'Kransekakemester', emoji: '🎂', image: '/art/glansbok/hemmelig/kransekake.png', hint: 'Velforeningen trenger noe til julebordet …', how: 'Levert kransekake til Kransekakekomiteen', goal: 1, count: 'hoyeste', bonus: null },
  { id: 'h_sondagstur', name: 'Søndagstur', emoji: '🚗', image: '/art/glansbok/hemmelig/sondagstur.png', hint: 'Ut og kjøre …', how: 'Kjørt 10 turer med bilen', goal: 10, count: 'antall', bonus: `Bensinen koster ${pctTxt(1 - SECRET_BONUS.fuel)} mindre` },
  // Lyssky
  { id: 'h_svartebors', name: 'Svartebørshaien', emoji: '🦈', image: '/art/glansbok/hemmelig/svartebors.png', hint: 'Bak containeren …', how: 'Handlet 10 ganger hos Fyren bak containeren', goal: 10, count: 'hoyeste', bonus: `${pctTxt(SECRET_BONUS.fyren)} billigere hos Fyren bak containeren` },
  { id: 'h_stromtyv', name: 'Strømtyv', emoji: '🔌', image: '/art/glansbok/hemmelig/stromtyv.png', hint: 'Måleren går så sakte …', how: 'Hatt sikringsboksen koblet forbi måleren i 3 dager uten å bli tatt', goal: 3, count: 'dager', bonus: null },
  { id: 'h_kodeknekker', name: 'Kodeknekker', emoji: '🔐', image: '/art/glansbok/hemmelig/kodeknekker.png', hint: 'Fire siffer …', how: 'Åpnet safen til en annen bod', goal: 1, count: 'antall', bonus: null },
];

/** Powerbankene (for «Powerbanksjef»). */
export const POWERBANKS: ReadonlySet<string> = new Set(['powerbank', 'powerbank_pluss', 'powerbank_pluss2']);

export const SECRET_BY_ID: Record<string, SecretDef> = Object.fromEntries(SECRETS.map((s) => [s.id, s]));
export const isSecret = (id: string) => id in SECRET_BY_ID;

/** Butikk-id → det hemmelige bildet som gir rabatt der. */
export const STORE_SECRET: Record<string, string> = { kiwi: 'h_kiwi', rema: 'h_rema', extra: 'h_extra', klas: 'h_klas', dekoringen: 'h_dekoringen' };

/** Hvor stor del av ryggsekken som må være full for «Pakkesel». */
export const BACKPACK_FULL = 0.9;

/** Løpende dagnummer for en dato (til «dager» og «på rad»). */
export const dayNumber = (year: number, month: number, day: number) => Math.round(Date.UTC(year, month - 1, day) / 86_400_000);
