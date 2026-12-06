# Julemarked Simulator – konsept og game design-notater

**Arbeidstittel:** Julemarked Simulator / «24 dager til konkurs»  
**Sjanger:** Nettbasert multiplayer, shopkeeper simulator, sosial strategi, økonomi og sosial deduksjon  
**Tone:** Koselig norsk julemarked på overflaten; absurd smålighet, nabokrangler, tvilsomme varer og maktspill under.  
**Inspirasjoner:** *Probably Stolen* (bodhandel og inspeksjon), *Travian* / klassiske mafia-nettspill (vedvarende verden, økonomi og allianser), *Among Us* (mistanke, skjulte motiver og sosial deduksjon).

> **Kjernepitch:** Lei en bod på et norsk julemarked fra 1. til 24. desember. Selg varer, dekorer boden, besøk naboene, bygg allianser og konkurrer om kundene. Når markedet går inn i nattmodus etter kl. 21, dukker mer lyssky muligheter opp. Alle kan være hederlige – og alle kan jukse. Ingen vet helt hvem de kan stole på.

## 1. Premiss og designpilarer

1. **24 dager – én sesong:** Spillet følger faktisk dato, fra **1. desember til 24. desember**. Alle starter på samme sesongkalender. Sesongen avsluttes på julaften.
2. **Ekte tid:** Markedet følger norsk klokkeslett (f.eks. tidssonen `Europe/Oslo`), også når spillere er offline.
3. **Et fysisk, felles marked:** Spillere leier en bod på et konkret kart og blir naboer med bestemte andre spillere.
4. **To sider av samme bod:** Eieren spiller fra **bak disken**, inspirert av *Probably Stolen*. Besøkende ser den samme boden **forfra**, fra kundens perspektiv.
5. **Sosialt spill fremfor bare tall:** Økonomi, samarbeid, konkurranse, rykter, mistanke og småkonflikter påvirker hverandre.
6. **Systemdrevet humor:** Spillet bør legge til rette for uventede historier, ikke bare vise ferdigskrevne vitser.
7. **Lav terskel, høy dybde:** En spiller skal kunne gjøre nyttige ting på noen minutter, men ha mange strategiske valg.

## 2. Verden, kart og servere

### Fysisk markedskart

- Et visuelt julemarked med **faste bodplasser** og begrenset kapasitet, for eksempel 30 boder per marked i en første versjon (tallet er foreløpig).
- Kartet har hovedgate, mindre attraktive sidegater, fellesområder, juletrær, innganger, parkerings-/leveringssoner, søppelkasser, strømuttak og eventuelt bakgater.
- **Plassering har gameplay-konsekvenser:** kundetrafikk, leiepris, synlighet, strømtilgang, logistikk, naboskap og muligheter for samarbeid eller sabotasje.
- Spillere kan **besøke andre boder** ved å navigere på kartet og åpne kjøpervisningen.
- En senere versjon kan ha avatarer som beveger seg rundt; dette er ikke avklart. Et klikkbart kart er enklere for første versjon.

### Markedsinstanser («servere»)

- Når ett marked er fullt, opprettes **Marked #2**, så #3 osv.
- «Server» betyr her først og fremst en **logisk markedsinstans**, ikke nødvendigvis en egen fysisk server.
- Hvert marked har egne boder, lokale relasjoner, nabokonflikter, priser og hendelser.
- Håndter delvis tomme nye markeder med eventuelle NPC-boder eller andre mekanismer, slik at markedet ikke føles forlatt.
- Venners mulighet til å leie boder i samme marked (og gjerne ved siden av hverandre) bør prioriteres.
- **Mulig senere utvidelse:** Besøk og handel mellom markeder, transportkostnader og nasjonal toppliste. Dette er ikke et krav for MVP.

## 3. Spillernes bod: to perspektiver på én faktisk butikk

### Selgervisning: bak disken

Bodeieren styrer og opplever boden omtrent som i *Probably Stolen*:

- Plasser og fyll på varer.
- Sett salgspriser og prut med besøkende.
- Undersøk varer, kvalitet og opprinnelse.
- Organiser lager og visningsområde.
- Kjøp oppgraderinger, pynt, skilt, varme og belysning.
- Håndter betalinger, avgifter, emballasje, strøm, avfall og svinn.
- Velg om du skal være helt hederlig, pynte litt på sannheten eller ta større risikoer.

### Kjøpervisning: foran disken

En annen bodeier kan besøke boden **som kunde** og se den fra motsatt side:

- Se akkurat de varene og dekorasjonene som eieren har plassert ut.
- Inspisere, kjøpe og eventuelt prute på varer.
- Observere prisnivå, troverdighet, emballasje og utstilling.
- Kontakte eieren om en vanlig handel eller en større bod-til-bod-avtale.
- Oppdage mistenkelige detaljer, for eksempel rester av en opprinnelig etikett under et nytt «gårdsprodukt»-merke.

**Viktig teknisk prinsipp:** Selger- og kjøpervisningene bruker **samme lagrede bodtilstand**. En vare eller dekorasjon som flyttes av eieren, skal også flyttes for den besøkende.

### Når eieren er offline

Foreløpig idé om tre driftstilstander:

- **Betjent bod:** Eieren er pålogget og kan forhandle live.
- **Selvbetjent bod:** Andre kan handle til faste priser mens eieren er borte; tilbud og meldinger kan vente i innboksen.
- **Nattmodus:** Ordinært kundesalg kan falle bort eller bli begrenset, mens hemmelige handler og egne nattinteraksjoner åpnes.

Spillet bør ikke kreve at eieren er online hele dagen for å ha inntekter.

## 4. Døgnrytme – ekte tid

| Klokkeslett | Fase | Typisk aktivitet |
|---|---|---|
| **08:00–21:00** | Dagsmarked | Vanlige kunder, varepåfylling, prising, handel, nabobesøk, leveranser og kontroller |
| **21:00–08:00** | Nattmarked | Hemmelige leveranser, svartebørs, diskrete møter, risikable avtaler, forhandling og nattlige hendelser |

- Et julemarked er teknisk aktivt **24 timer i døgnet**.
- Dag og natt skal ha ulik atmosfære, visuell utforming, lyd og muligheter.
- **Ikke belønn søvnmangel:** Spillere må kunne planlegge nattlige aktiviteter og tilbud før de logger av. Å være online om natten kan gi fleksibilitet og spontane muligheter, men bør ikke være nødvendig for å vinne.
- Mulig døgnsløyfe: Planlegg → kjøp inn → selg → følg med på naboene → gjør nattavtaler → se resultat og reaksjoner neste morgen.

## 5. Økonomi og butikkdrift

Spilleren har en begrenset startkapital og må prioritere mellom:

- **Bodleie:** Bedre beliggenhet er dyrere og kan gi flere kunder.
- **Strøm:** Lys, varme, fryser og annet utstyr bruker strøm; feil eller tvilsom tilkobling kan skape konflikt.
- **Innkjøp:** Kjøp varer fra grossist, fiktive kjeder, lokale leverandører eller andre spillere.
- **Pris og margin:** Høy margin kan gi færre kunder og mer mistanke.
- **Emballasje:** Billige, brukte handleposer kan spare penger, men skade premiumfølelsen.
- **Betaling:** Parodi på kjent norsk mobilbetaling, med små gebyrer, praktiske fordeler og morsomme begrensninger.
- **Avfall:** Søppel bygger seg opp, krever håndtering og kan ramme naboene.
- **Omdømme:** Kundetillit og rykte påvirker etterspørselen. **Skala 0–1000 fra 29.11.2026** (`withRep` i `shared/mood.ts`). Før var det 0–100, og tre boder nådde taket på fire dager, så en god start ga en varig fordel.
  - Alle starter på 500. Virkningen er den samme som før: ved 0, 500 og 1000 gir det 0,5×, 1× og 1,5× kunder, og 0,85×, 1× og 1,15× prisforventning. Alle straffer og belønninger er ganget med 10.
  - **Gevinster krymper over 500:** full gevinst opp til 500, 36 % ved 700, 16 % ved 800 og 4 % ved 900. Straffer trekkes fullt.
  - **Tak på timesalget:** +3 per vare solgt til grei pris, men høyst +8 i timen, uansett hvor mange varer som står ute.
  - **Glemsel hver natt (kl. 04):** omdømmet siger 1 % av avstanden mot 500.
  - Utregnet:
    - En aktiv bod går fra 500 til rundt 760 på fem dager og nærmer seg 900 etter tre uker.
    - En bod på 218 tar igjen de andre og når rundt 800 på ti dager.
    - En dag borte koster rundt 3 poeng.
  - Omregning av de eksisterende bodene, én gang: `500 + (gammelt − 50) × 6`. Da ble 100 til 800 og 3 til 218 (`migrations` i `server/db.ts`).
- **Risiko:** Tvilsomme valg kan gi bedre fortjeneste, men også kontroller, bøter, returer og sosiale konsekvenser.

### Eksempelprodukter

Gløgg, vafler, smultringer, honning, egg, julelys, marsipan, håndlagde lys, nisser, strikkeprodukter, julepynt og «lokalproduserte» varer med varierende troverdighet.

## 6. Shady deals, småsvindel og risiko

**Dette er satiriske spillmekanikker i en fiktiv verden, ikke råd om virkelig svindel.**

Mulige handlinger:

| Spillhandling | Mulig gevinst | Mulig risiko / motspill |
|---|---|---|
| Kjøpe vanlige butikkegg og markedsføre dem som «ekte gårdsegg» | Høyere margin | Avsløring, kontroll, refusjoner, omdømmetap |
| Ompakke vanlig honning som eksklusiv lokal honning | Premiumpris | Observante kunder eller tips fra nabo |
| Bruke gjenbrukte handleposer fra KIWI/REMA/Extra | Lavere kostnad | Lavere premiuminntrykk, komiske kundereaksjoner |
| Bruke naboens søppelkasse | Gratis avfallskapasitet | Nabo setter på lokk, flytter kassen eller krever betaling |
| Koble seg på naboens strøm | Lavere kostnader | Strømbrudd, inspeksjon, konflikt |
| Plassere pynt eller skilt som tar oppmerksomhet fra naboen | Flere kunder | Klager, mottiltak, dårlig relasjon |
| Gi naboen gratis gløgg | Bedre relasjon eller distraksjon | Naboen gjennomskuer motivet |
| Inngå hemmelig B2B-avtale | Billig innkjøp eller eksklusive varer | Sviktende leveranser, lekkede avtaler, mistanke |

**Designregel:** Risikable handlinger må være synlige i konsekvensene og kunne motvirkes. Ingen skal kunne sabotere en annen spiller så hardt at hele vedkommendes 24-dagerssesong blir ødelagt uten rimelig motspill.

## 7. Naboskap og sosialt samarbeid

Naboboder betyr noe i praksis:

- Deling av strøm, søppelkasse, lager, leveranser eller kampanjer.
- Handelsavtaler og prisforhandlinger.
- Kjøp av varer fra en konkurrent som trenger likviditet.
- Mistenkeliggjøring, informasjonsdeling, anmeldelser og ryktespredning.
- Konkurranse om oppmerksomhet gjennom skilt, dekor og plassering.
- Samarbeid om å tiltrekke kunder – eller smålig kamp om hvem som får kundene.

**Eksempel på fremvoksende historie:** Naboen flytter søppelkassen etter gjentatt misbruk. Du klager til markedskontoret. En tredje bod tilbyr «avfallshåndtering» mot betaling. Det utvikler seg til et lokalt renovasjonskartell.

## 8. Sosial deduksjon: Among Us uten en egen Among Us-modus

**Grunntanke:** Alle driver tilsynelatende vanlige boder. Alle kan velge å jukse. Alle kan mistenke andre. Spillere skal ikke automatisk vite hvem som er hederlig, hvem som er opportunist og hvem som har skjulte hensikter.

### Skjult informasjon

- Alle ser bodnavn, synlige varer, prisene i utstillingen og offentlig omdømme.
- Eieren ser sine egne innkjøpspriser, marginer, lager og økonomi.
- Hemmelige avtaler er bare kjent for partene, med mindre de lekkes eller avsløres.
- Opplysninger om juks kan komme fra faktiske spor, vitneobservasjoner, inspeksjoner eller rykter.

### Mulige skjulte roller eller oppdrag (åpen idé)

- **Undercover-kontrollør:** Oppdager tvilsomme varer og samler bevis.
- **Smugler:** Har tilgang til spesielle nattvarer og diskrete leveranser.
- **Sabotør:** Belønnes for bestemte konflikter og forstyrrelser.
- **Markedssjefens venn:** Har innsideinformasjon, men risikerer avsløring.

Roller bør vurderes nøye: De kan være morsomme, men **det viktigste er sosial usikkerhet som oppstår naturlig fra økonomi og spillerhandlinger**. Skjulte oppdrag kan fungere som et ekstra krydder, ikke en erstatning for butikkspillet.

### Markedsmøter og avstemninger

Ved større konflikter kan spillere innkalle til møte i markedslaget. Eksempler:

- Hvem har brukt naboens strøm?
- Skal en mistenkelig bod kontrolleres?
- Skal det innføres renovasjonsavgift?
- Skal en bod få bot, eller skal saken henlegges?

Forslag, debatt og avstemning kan skape sosial deduksjon, anklager, allianser og komiske situasjoner. Unngå mekanikker som bare lar flertallet permanent kaste tilfeldige spillere ut av sesongen.

## 9. Hendelser og humor

### Eksempler på meldinger

- «En kunde vil vite hvor hønene dine bor. Du har akkurat solgt 14 pakker gårdsegg.»
- «Bod #18 har flyttet søppelkassen. Du må nå gå 14 meter ekstra for å kaste emballasje.»
- «Det har dukket opp en skjøteledning mellom bod #8 og bod #12. Begge nekter kjennskap til den.»
- «Honning-Hans hevder summingen i boden hans kommer fra biene.»
- «37 kilo marsipan forsvant i natt. Naboboden lanserte i morges 'håndlaget marsipan fra Telemark'.»
- «Vipps-gebyrene spiste opp fortjenesten på tre vafler og en nisse.»

### Stilen

- Varm, koselig og gjenkjennelig **norsk julemarked-estetikk**.
- Underfundig, ironisk dialog, absurd byråkrati og smålige konflikter.
- Et voksent lag med satirisk økonomi, men uten behov for brutal vold eller grov humor.
- Humor kommer særlig fra kontrasten mellom idyllisk utside og hensynsløs mikrokapitalisme.

## 10. Sesongprogresjon – 1. til 24. desember

**Foreslått rytme, ikke endelig bestemt:**

| Periode | Følelse | Mulige dynamikker |
|---|---|---|
| 1.–5. desember | Etablering | Leie bod, velge varer, bli kjent med naboer, bygge omdømme |
| 6.–12. desember | Konkurranse | Økende etterspørsel, priskrig, første avtaler og avsløringer |
| 13.–19. desember | Intriger | Allianser, mangelvarer, større kontroller, konflikt om ressurser |
| 20.–23. desember | Julerush | Høy trafikk, logistikkpress, utsolgte varer, desperat restlagerstrategi |
| 24. desember | Finale | Sluttsalg, regnskap, kåringer og avsløring av sesongens hemmeligheter |

Mulig fast stengetid på julaften: kl. 16:00 (må avgjøres).

### Sesongavslutning

Hver spiller får en humoristisk **årsrapport**:

- Nettofortjeneste og restlager.
- Antall kunder og beste vare.
- Bodens omdømme og antall klager.
- Antall inngåtte samarbeid, nabokonflikter og avslørte lurerier.
- Hemmelige avtaler og hvem som faktisk anga hvem, der dette passer spilldesignet.

Mulige kåringer: Årets kremmer, Årets lokalskatt, Årets svindler, Årets nabokrangel, Årets konkurs og Norges mest tvilsomme julemarked.

## 11. Viktige designutfordringer

1. **Ekte tid vs. rettferdighet:** Nattinnhold må ikke kreve at spillere holder seg våkne. Planlagte handlinger og asynkrone tilbud er avgjørende.
2. **Fravær:** Automatisert basisdrift når spilleren er offline; tydelige regler for inaktive boder.
3. **Spillertetthet:** Nye markeder må fortsatt føles levende om bare noen få ekte spillere har ankommet.
4. **Griefing:** Sabotasje må ha begrensninger, kostnader, spor og mottiltak.
5. **Økonomibalanse:** Ærlig handel må være en reell vinnende strategi; svindel bør være et fristende alternativ med risiko, ikke en obligatorisk optimal løsning.
6. **Markedsmakt:** Unngå at en dominerende allianse kan stenge ute alle andre.
7. **Nye og sene spillere:** En spiller som kommer 10. desember bør kunne ha det morsomt uten å ta igjen alle på en urealistisk måte.
8. **Sesongslutt:** 24 dager gir sterk dramaturgi, men kan kreve en lettversjon, testmarked eller sandbox utenom desember.
9. **Immaterielle rettigheter:** Bruk eventuelt parodiske/oppdiktede kjedenavn, betalingstjenester og merker dersom ekte varemerker skaper juridiske eller kommersielle spørsmål.
10. **Chat og moderering:** Multiplayer med svindel og anklager som spillmekanikk krever tydelig skille mellom rollespill og reell trakassering.

## 12. Foreslått MVP

**Målet:** Teste om det er morsomt å drive bod, besøke naboen og ta små økonomiske/sosiale valg over flere dager.

### MVP (første spillbare versjon)

- Én markedsinstans med et lite klikkbart 2D-kart og et begrenset antall boder.
- Registrering, valg/leie av bod og enkel startkapital.
- Selgervisning bak disken og kjøpervisning foran disken.
- Noen få varer med innkjøpspris, utsalgspris, lager og kundetterspørsel.
- NPC-kunder som gir grunnleggende salg også når eieren er offline.
- Besøk mellom spillere, kjøp og enkle handelstilbud.
- Bodleie, strøm og renovasjon som løpende kostnader.
- Ekte dag-/nattklokke, med minst én planleggbar nattavtale.
- Én konkret nabokonflikt med motspill: **søppelkassen** (bruk → irritasjon → lås/flytt/avtale).
- Grunnleggende hendelseslogg, rykte og en enkel høyrisikovare.
- Kort testsesong, for eksempel 3–7 dager, før en full 24-dagerssesong.

### Senere utvidelser

- Flere markeder, venneregistrering og serveroverganger.
- Full boddekorasjon og detaljert vareinspeksjon.
- Avanserte leverandører, svart marked og flere typer tvilsomme varer.
- Skjulte roller/oppdrag, markedsmøter og avstemninger.
- Avanserte NPC-er, ryktenettverk og inspeksjoner.
- Turistbesøk eller handel mellom markeder.
- Avatarer som fysisk beveger seg rundt.
- Sesongrapport og nasjonale kåringer.
- Flere boder per spiller og bodsalg mellom spillere (se 12.1).
- Julelotteri med jackpot (se 12.2).
- Bodtyper med ulik plass og strømgrense, der sikringene ryker ved overbelastning (se 12.3).
- Kundebestillinger som hentes om noen dager, for eksempel syv slag (se 12.4).
- Kundevindu med pruting, mersalg og bestillinger når man trykker på kunden (se 12.5).
- Vær og temperatur, med værmelding i avisa (se 12.6).
- Raskere spilltid (4× dag, 16× natt), ukesleie, Lemu.no (se 12.7) og Funnet.no (12.9, erstatter Fantdet.no).

### 12.1 Flere boder per spiller (planlagt for sesongen 2027)

**Bestemt (12.11.2026):** Man skal ikke måtte flytte når man vil ha en bedre bod. Man kan i stedet *kjøpe flere boder* og bygge opp en liten markedsbedrift.

**Kart og kapasitet per server:**

| Gate | Plasser | Maks per spiller |
|---|---|---|
| Hovedgate | 24 | 1 |
| Sidegate | 48 | 2 |
| Bakgate | 48 | 3 |

- En server har plass til 24 spillere. Alle kan få én hovedgatebod og to sidegateboder, men bakgata blir knapp: 24 × 3 = 72 ønskede plasser mot 48 ledige. Den knappheten er bevisst.
- **Grensen gjelder alltid**, både for ledige (tomme) plasser som kjøpes av julemarkedet og for boder som kjøpes av en annen spiller. Ingen kan bli større ved å kjøpe opp andre. Når en plass er tatt, må man kjøpe den av spilleren som har den, men bare hvis man er under grensen for den gata.
- Flytting finnes fortsatt som eget valg, for eksempel til en bedre plass i samme gate.
- **Lagt inn (25.11.2026):** Markedssiden er det tegnede kartet med alle 120 plassene (H01–H24, S01–S48, B01–B48). Man zoomer med rullehjul eller knip og drar for å flytte. Hold musa over en bod for å se koden (ledig) eller navn og eier. Trykk for å leie en ledig plass, gå inn i din egen bod eller kikke i andres. Utleide boder har grønn prikk, dine egne gull. Sidepanelet har en liste over leide og ledige boder gate for gate. Ledige plasser bare står tomme; markedet vokser ikke.
- **NPC-boder:** fem enkle boder i bakgata (B05, B14, B29, B38, B47) selger 1–3 billige varer av gangen kl. 10–18 og tar ingen kunder fra spillerne. Er alle de andre bakgateplassene tatt, kan en spiller leie plassen til en NPC, som da pakker sammen og går.
- **Husene på kartet:** butikkene (KIWI, Extra, REMA 1000, Klas Olsen, Dekoringen) og containeren med Fyren åpner nettbutikken eller SMS-en. De gamle husene er historiehus der stamkundene bor. Juletreet forklarer hvorfor hovedgata har mest folk. Grensen per spiller i tabellen over er ikke håndhevet ennå.

**Bodsalg mellom spillere:**

- En spiller kan selge en bod til en annen spiller.
- Kjøperen betaler **videresalgsskatt + selgerens prisønske**:
  - *Videresalgsskatten* går til julemarkedet (til lotteripotten, se 12.2). Den betales hver gang en bod skifter eier.
  - *Prisønsket* går til selgeren og kan være 0.
- **Videresalgsskatt (bestemt 12.11.2026):**

| Gate | Videresalgsskatt | Eksempel: selgeren vil ha 20 000 kr |
|---|---|---|
| Hovedgate | bodpris (50 000) + 10 % av prisønsket | 50 000 + 2 000 = 52 000 kr skatt, 72 000 kr totalt |
| Sidegate | bodpris (10 000) + 10 % av prisønsket | 10 000 + 2 000 = 12 000 kr skatt, 32 000 kr totalt |
| Bakgate | fast 7 500 kr | 7 500 kr skatt, 27 500 kr totalt |

  Skatten for hovedgata og sidegata er original bodpris + 10 % av det selgeren ber om (bekreftet 12.11.2026).

**Ubemannet bod og ansatte (begge skal med):**

- **Ubemannet:** Boden selger bare det som ligger på disken, med lavere salgsrate. Den er lettere å snoke i og stjele fra, fordi ingen står bak disken.
- **Ansatt:** Spilleren ansetter en selger med dagslønn. Da selger boden nesten som når eieren står der selv, og det er vanskeligere å snoke. Idé: Ansatte kan ha egenskaper (flink, lat, uærlig) og selv bli en kilde til intriger.
- Spilleren står i én bod om gangen og bytter mellom sine boder.

**Økonomi:**

- Forslag: Én felles lommebok per spiller, men omsetning og regnskap per bod, slik at man ser hvilken bod som lønner seg.
- Hver bod har egen **ukesleie** (se 12.7). Varer flyttes mellom egne boder (med bil eller bæring, som i dag).

**Åpne spørsmål:**

- Hva følger med når en bod selges: tom bod, eller lager, disk, lås og safe slik de står? (Delvis avklart 03.12.2026: bakveggen og hyllene blir med boden. Selges den med innholdet, blir det også. Premiene blir med spilleren, se 12.10.)
- Kan man selge boden mens det er gjeld eller ubetalte regninger på den?
- Kan man legge ut en bod for salg til alle, eller bare tilby den til én bestemt spiller?

### 12.2 Julelotteri (bygd 26.11.2026)

**Bygd for desembertesten** (`shared/lottery.ts`, `buyLotto` og `runLotto` i `server/game.ts`). Telefonen har appen Lotteri, og avisa har siden Julelotteriet.

Med 1× tid gjelder dette:
- **Trekninger:** hver tirsdag og lørdag kl. 18.00 fra 28. november, og en siste julaftentrekning kl. 11.00 før markedet stenger.
- **Salg:** stengt kl. 17–20 på trekningsdagene.
- **Potten:** alle lodd som er kjøpt, pluss alle bøter som er betalt i markedet (regningstypen «bot»). Den regnes ut fra transaksjonene.
- **Tredjepremie:** et gratis kvikklodd til neste trekning.
- **Når vinnerne vises:** i hendelsesloggen med en gang. I avisa samme dag (siden er levende) og morgenen etter.
- **Videresalgsskatt:** fra bodsalg finnes ikke ennå.

Reglene under gjelder.

**Bestemt (12.11.2026):** Spillere kan kjøpe lodd. Jackpotten er summen av:

- alt folk har kjøpt lodd for,
- bøter i markedet (bøter fra Tyttebærpolitiet, avslørt falsk merking, snoking og lignende),
- skatt (blant annet original bodpris ved bodsalg mellom spillere, se 12.1).

Julemarkedet tar ikke noe av potten.

**Regler (bestemt 12.11.2026):**

- **Loddpris:** 35 kr.
- **Maks 20 lodd per spiller per trekning.**
- **Kjøp:** på telefonen, når som helst mellom trekningene, men loddsalget er stengt fra kl. 17:00 til 20:00 på trekningsdagene.
- **Trekning:** **hver tirsdag og lørdag kl. 18:00** i spillet (endret 14.11.2026 fra hver dag, fordi et spilldøgn bare varer 4,5 ekte timer, se 12.7).
- **Loddet:** Spilleren velger 3 ulike tall fra 1 til 20. Det trekkes 3 ulike tall.
  - 3 riktige gir **jackpot**.
  - 2 riktige gir **andrepremie**.
  - 1 riktig gir **tredjepremie**.

**Sannsynlighet per lodd** (3 av 20, rekkefølgen spiller ingen rolle, 1 140 mulige trekninger):

| Treff | Sjanse | Omtrent |
|---|---|---|
| 3 riktige (jackpot) | 1 av 1 140 | 0,09 % |
| 2 riktige | 51 av 1 140 | 4,5 % (1 av 22) |
| 1 riktig | 408 av 1 140 | 36 % (1 av 3) |
| 0 riktige | 680 av 1 140 | 60 % |

Med 24 spillere som kjøper rundt 5 lodd hver per trekning (120 lodd) blir det omtrent én jackpot per 10 trekninger, altså rundt 5 spilluker. Med fulle 20 lodd hver (480 lodd) blir det omtrent én jackpot per 2–3 trekninger. Potten vokser altså over flere trekninger, og det gir spenning. (Tallene må sjekkes på nytt med 12.7: sesongen har bare rundt 15 trekninger.)

**Premier (bestemt 12.11.2026):**

- **Tredjepremie:** et gratis lodd til neste trekning (verdi 35 kr). Over en tredjedel vinner noe, men ingen penger går ut av potten.
- **Andrepremie:** fast beløp på 250 kr, betalt fra potten. Det koster i snitt rundt 11 kr per solgte lodd, så resten (rundt 24 kr) blir i jackpotten.
- **Jackpot:** hele potten når andrepremiene er betalt. Har flere spillere jackpot samme dag, deles den likt.
- **Ingen jackpotvinner:** potten overføres til neste dag.
- **Ingen jackpotvinner på julaften (bestemt):** hele potten går til «Foreningen for de foreningsløse». Det kunngjøres i hendelsesloggen og i årsrapporten.

**Åpne spørsmål:**

- Mulighet for juks: falske lodd, kjøpt trekning eller en loddselger som stikker av med kassa?

### 12.3 Bodtyper: plass og strøm (planlagt for sesongen 2027)

**Bestemt (13.11.2026):** De tre bodtypene (hovedgate, sidegate og bakgate) skal være forskjellige, ikke bare ha ulik trafikk og leie:

- **Rutenett:** ulik kapasitet på bordet og under disken. En dyrere bod har plass til mer.
- **Strøm:** ulik maks strøm (ampere / kW) per bod. **Trekker apparatene mer enn boden tåler, ryker sikringene.**

**Forslag til tall** (ikke bestemt, må balanseres):

| Bod | Bordet | Under disken | Maks strøm | Omtrent |
|---|---|---|---|---|
| Hovedgate | 31×6 (som i dag) | 34×9 (som i dag) | 16 A | 3,7 kW |
| Sidegate | 25×5 | 28×8 | 10 A | 2,3 kW |
| Bakgate | 20×4 | 22×7 | 6 A | 1,4 kW |

Til sammenligning: kjelen trekker opptil 2 kW (0,5 kW per styrke), strikkemaskinen 0,4 kW, lyslenka 0,4 kW og ladestasjonen 0,5 kW. I bakgata kan man altså ikke koke på full styrke med lyslenka på. Man må velge, eller ta sjansen.

**Når sikringene ryker:**

- Summen av alt som trekker strøm akkurat nå (apparater i kontaktene med bryteren på) sammenlignes med grensen for boden.
- Over grensen: **hovedsikringen ryker** (den finnes allerede i spillet, `main_blown`), og alt i boden blir mørkt til den er byttet eller slått på igjen.
  - Skrusikringsboks: sikringen må byttes (en reservesikring under disken, eller kjøpe ny).
  - Automatsikringsboks: vippes opp igjen.
- I dag ryker sikringer bare tilfeldig ved strømbrudd (`FUSE_OUTAGE_CHANCE`). Overbelastning blir en ny, forutsigbar grunn.
- Strømmen bør vises tydelig, for eksempel med en måler ved grenuttaket (brukt / maks), så det er spillerens valg å gå over.

**Grafikk:** Mindre rutenett krever egne bodbilder (eller tilpasset plassering av rutene) for sidegate og bakgate. Se også ventende arbeid med ny bod og bakgrunn.

**Åpne spørsmål:**

- Hva skjer med tingene når man flytter til en mindre bod: det som ikke får plass, legges ved boden, i søpla eller blir liggende til man rydder?
- Kan man kjøpe en større hovedsikring (mer strøm mot høyere fastpris eller nettleie)?
- Forbikoblet sikringsboks fra Fyren: ingen grense i det hele tatt, eller brannfare når den overbelastes?
- Skal ryker-sikringen gi et kort strømbrudd også hos naboene (samme kurs)? Det gir naboskapet noe å krangle om.

### 12.4 Kundebestillinger (idé, 13.11.2026)

Noen kunder vil ha noe du ikke har akkurat nå, og **kommer tilbake om noen dager** for å hente det. Det gir planlegging over flere dager og en grunn til å logge inn igjen.

**✅ Første versjon bygd (17.11.2026):** Fru Kvist kan be om en kakeboks med syv slag når hun står ved disken og det ikke står en på bordet. Du svarer ja eller nei i kundevinduet. Ja gir en avtale på telefonens hjemskjerm med hentedag (om 3 dager, kl. 9–13) og avtalt pris (veiledende + 35 %, 440 kr). På hentedagen står hun ved disken med 🎁 og tar bare imot en hjemmelaget kakeboks. Levert: kontant betaling og +3 i omdømme. Ikke klar innen kl. 13: −4 i omdømme og en skuffet replikk. Én åpen bestilling per figur, ingen henting etter lille julaften (`shared/orders.ts`, tabellen `customer_orders`). **✅ Utvidet samme dag:** fire figurer bestiller nå, hver med sin sjanse per besøk (`order` i `shared/characters.ts`):

| Figur | Bestilling | Henting | Pris | Forskudd |
|---|---|---|---|---|
| Fru Kvist | Kakeboks med syv slag (bare hjemmelaget) | om 3 dager, kl. 9–13 | +35 % (440 kr) | 20 % |
| Direktør Hagen-Haugli | Lusekofte «til svigermor» | om 3 dager, kl. 13–17 | +20 % (2 990 kr) | 25 % |
| Rolf Rask | 6 kopper gløgg til julebordet | i morgen, kl. 16–18 | +25 % (340 kr) | ingen |
| Natt-Nora | 5 pakker kinaputter | i overmorgen, kl. 21–24 | +30 % (1 620 kr) | 50 % |

Forskuddet kommer i kassa når du sier ja, og resten ved henting. Er varen ikke klar, krever kunden forskuddet tilbake. Leverte bestillinger gir ros under «Fornøyde kunder» på forsiden av avisa dagen etter (ikke for Natt-Nora). **✅ Pepperkakehus og syltetøy (17.11.2026):**

- **Line Berg** bestiller et pepperkakehus med «Familien Berg» på (om 3 dager, 540 kr, 110 kr i forskudd). Pepperkakehuset er en ny vare (3×3) fra bakemaskinen. Trykk på huset under disken, og skriv navnet med penn. Hun godtar alt der «Berg» står, og et hus med navn selges ikke til andre kunder.
- **Per Penn** vil ha tre glass hjemmelaget syltetøy til en test i Markedsposten (om 2 dager, 460 kr). Fristelsen er å skrive «hjemmelaget» på butikkjøpt syltetøy. Han har med forstørrelsesglass og ser hver omskrevne etikett med 50 % sjanse; kundevinduet viser sjansen før du leverer. Avslørt: han går uten syltetøyet, etikettene blir rettet, omdømmet faller 8, og avisa skriver «AVSLØRT: …» dagen etter. Ekte hjemmelaget brukes alltid først.

**✅ Gaveeska og Stian Strev (06.12.2026):** En tom premieeske får merkelappen klippet av med saks og blir en gaveeske med fire plasser (alt kan ligge i den). Stian Strev bestiller fire julekuler i gaveeske til kjæresten Vivian (om 5 dager, fast pris 5 000 kr). Han tar bare imot en eske med julekuler og ingenting annet, men alle slags. Hintet er svakt: «Hun sier alltid at det var bedre før.» Fire antikke fullfører historien «Bedre før» (historiepynten «Den femte kula»). Er det en eneste vanlig kule i eska, kommer han tilbake fra dagen etter, flere ganger om dagen, med verre replikker for hver dag, og omdømmet faller 40 per dag til du betaler tilbake. Han leverer bare eska: «Hun kastet kulene.» Da er historien tapt for godt. Grafikken er i bruk (GRAFIKK.md). Koden: `deliverGiftBox`, `returnAt`, `settleReturn` og `cutPrizeBox` i `server/game.ts`, `RETURN_*` i `shared/orders.ts`.

**💡 Bestillingen ligger klar på disken (idé, 06.12.2026):** Testerne åpner PC-en for å «fikse litt» før de legger seg og om morgenen, men figurene henter i faste timer midt på dagen, og spilleren må stå bak disken. Idé: legg bestillingen klar på disken (med navnet på, som pepperkakehuset), så henter kunden den selv i sin time, også når du ikke er der. Varen og navnet sjekkes som nå, pengene havner i kassa, og du får en melding. Det passer rytmen: jobben gjøres om kvelden, og kunden henter neste dag.

Åpne spørsmål:

- Skal den ligge på bordet sammen med varene, og hvordan hindrer vi at en vanlig kunde kjøper den? (Pepperkakehus med navn selges allerede ikke til andre.)
- Hva med en vare uten navn (seks kopper gløgg, fem pakker kinaputter)? Må alt som skal hentes, merkes med navn med penn?
- Forstørrelsesglasset (Per Penn) og jukset: ser han det også når du ikke er der? Da får du vite det først i meldingen.
- Kan en tyv eller en snoker ta en bestilling som ligger framme?
- Stian Strev og returen: han kan gjerne hente eska fra disken, men pengene vil han ha tilbake ansikt til ansikt.

**Eksempel:** «Fru Kvist kommer tilbake om 3 dager. Hun skal ha syv slag kakeboks.» Da må boden ha sju ulike småkaker i en kakeboks når hun kommer (krever flere kakesorter, se VAREPLAN.md, «Syv slag»).

**Slik kan det virke:**

- En bestillingskunde dukker opp ved disken som de andre kundene (en tredje type ved siden av «!» og «?» i `shared/leads.ts`), med en kort ønskeliste og en hentedato.
- Spilleren kan si **ja** eller **nei**. Et ja blir en avtale i telefonen (Meldinger eller en egen liste) med nedtelling.
- **Levert i tide:** god pris (for eksempel 30–50 % over vanlig pris), mer omdømme og kanskje et pent avisoppslag.
- **Ikke klar:** kunden går skuffet, omdømmet faller, og hen kan nevne det for andre («Kommer aldri tilbake til …»).
- Bestillingen kan bare hentes når du står i boden. Står du ikke der, går kunden etter en stund (som de andre kundene).

**Andre bestillinger enn kaker:**

- «10 kopper gløgg til firmafesten i morgen kl. 18» (tidspunkt, varm vare, kjelen må være klar).
- «En lusekofte til svigermor før lørdag» (sjelden vare: følg med i nettbutikkene).
- «Pepperkakehus med navnet vårt på» (med penn: personlig vare, kan ikke selges til andre).
- «Hjemmelaget syltetøy, ikke butikkjøpt!» (fristelse til å skrive om etiketten, med risiko hvis kunden har forstørrelsesglass).
- Fyren kan også ha bestillinger om natta («trenger 5 kinaputter til nyttårsaften»).

**Åpne spørsmål:**

- Hvor mange bestillinger kan man ha på en gang?
- Skal kunden betale forskudd (og kreve det tilbake hvis du ikke leverer)?
- Kan en annen spiller «stjele» bestillingen ved å levere først, eller snoke og ødelegge kakeboksen?

### 12.5 Kundedialog: pruting, mersalg og bestillinger (idé, 13.11.2026)

**Slik er det i dag:** Snakkeboblen over kunden («!» ivrig, «?» nølende) selger med én gang du trykker på den: «!» betaler 25 % over prisen, «?» vil ha 15 % avslag og sier ja i 65 % av tilfellene. Trykker du på selve kunden, kommer bare politivinduet (tipse om den etterlyste).

**✅ Første versjon bygd (17.11.2026):** trykk på en kunde (eller snakkeboblen) åpner kundevinduet. Det viser kundetypen (turist, pensjonist, småbarnsforelder, pendler, student eller juleentusiast) med hva hen liker og ikke vil ha, varen hen ser på og hva hen synes om prisen. Kunder med «!» eller «?» kan få varen til din pris, med avslag (−25 / −10 %) eller påslag (+10 / +25 / +50 %); sjansen for ja står på knappen (`shared/haggle.ts`). Kunden venter mens vinduet er åpent. Politiet er nå bare en liten knapp nederst: «🫐 Meld til Tyttebærpolitiet». Mersalg, lure, bestillinger og dagens kategorier gjenstår.

**Ønsket:** Snakkeboblene beholdes som et *signal* (hvem vil noe), men **man trykker på kunden** for å åpne et kundevindu. Der skjer handelen, og politiet er bare én av flere ting i vinduet.

**Kundevinduet** (inspirasjon: handelsvindu med kundekort til venstre og forhandling til høyre):

- **Kundekort:** hvem det er (type, for eksempel «Turist», «Pensjonist», «Småbarnsfamilie», «Kjenning av Fyren»), **budsjett**, hva hen **liker** (kategorier, «hjemmelaget») og hva hen **ikke vil ha** (alkohol, luguberte varer, butikkjøpt).
- **Handlekurv:** varene kunden vil kjøpe fra bordet ditt, med pris per vare og total mot budsjettet.
- **Forhandling:**
  - *Gi avslag* (−10 / −25 / −50 %): nesten sikkert ja, mer omdømme.
  - *Legg på* (+10 / +25 / +50 %): mer penger, men større sjanse for nei, og kunden kan gå. Sjansen avhenger av omdømmet ditt og kundetypen.
  - *Mersalg:* foreslå én vare til fra bordet («Vil du ha en kopp gløgg til?»). Kunden sier ja hvis den passer det hen liker og budsjettet holder.
  - *Lure* (for de frekke): selge butikkjøpt som «hjemmelaget» med et blunk, eller kreve «kontantrabatt» uten Bipps. Kan gi sladder og avisoppslag.
- **Bestilling** (se 12.4): kunden kan be om noe som ikke finnes på bordet, og du kan si ja med hentedato.
- **Politi:** «Tipse politiet» blir en knapp i vinduet når kunden ligner den etterlyste, ikke hele vinduet.
- **Omdømmeeffekt** vises tydelig: hvor mye ja eller nei påvirker omdømmet, og hvordan omdømmet påvirker sjansene.

**Grensesnittet generelt:** Kundevinduet (og vinduene ved disken generelt) trenger en opprydding: tydelige seksjoner, faste knapper nederst, mindre tekst og mer ikoner, og samme stil som telefonen og avisa. Det bør tegnes som en skisse først.

**Bestemt (13.11.2026):**

- **Alle kunder kan åpnes**, også de uten snakkeboble.
- **Kunden venter omtrent 5 ekte minutter** i kundevinduet (20 spillminutter på dagtid med 4× fart, se 12.7). Har du ikke gjort handelen ferdig da, går hen. (Endret 14.11.2026 fra 5 spillminutter, som bare ville vært 75 ekte sekunder.)
- **Maks én slik kunde om gangen:** du forhandler med én kunde av gangen. De andre står i kø eller går forbi.
- **Ansatte og ubemannede boder (12.1) får ikke slike kunder.** Der selges det etter enkle, faste regler uten forhandling.
- **Kundetypene henger sammen med tid på døgnet**, for eksempel turister og barnefamilier på dagtid, folk på vei hjem fra jobb på ettermiddagen og nattkunder (Fyrens kjenninger) om natta.
- **Kunder foretrekker kategorier:** hver kunde har én eller flere kategorier hen liker (for eksempel «godteri» eller «klær») og betaler mer for dem.
- **Dagens kategorier:** noen kategorier er mer populære på bestemte dager (for eksempel kaker i helgene, dekor tidlig i desember, mat på kalde dager). **Det står i avisa**, så det lønner seg å lese den og fylle bordet deretter.

### 12.6 Vær og temperatur (idé, 13.11.2026)

**Bestemt:** Spillet skal ha vær og temperatur. I dag finnes det ikke (bare slaps i torgbildet og en avis som kan være «for våt»).

**✅ Første versjon bygd (17.11.2026, `shared/weather.ts`):** fem værtyper (pent 35 %, snø 25 %, sludd 17 %, kaldt 15 %, storm 8 %) med temperatur, likt for hele markedet og bestemt per avisdag. Avisa har dagens vær og et varsel for i morgen som tar feil omtrent hver femte dag. Torget bruker snø-, sludd- og stormbildene. Salget ganges med en kundefaktor (storm 0,5, sludd 0,8, snø 0,85, kaldt 0,9, pent 1,1) og kategoriløft (kaldt: drikke, gløgg og klær; snø: drikke, gløgg og dekor; sludd: færre klær). Storm gir dobbelt så ofte strømbrudd. Ikke bygd ennå: bil som streiker, våte varer, ting som blåser ned og leveringer som blir forsinket. Varmeovn og terrassevarmer finnes som belønning fra Statistisk Lokal Byrå (12.8).

**Værmelding i avisa:** dagens vær og temperatur, og et varsel for i morgen, så man kan planlegge innkjøp og produksjon. Varselet kan av og til ta feil.

**Hva været kan påvirke:**

| Vær | Kunder | Etterspørsel | Annet |
|---|---|---|---|
| Kaldt og klart (under −10) | Litt færre, men blir lenger | Gløgg, kakao, varm cider, votter, skjerf og luer går godt | Bilen kan streike om morgenen (særlig WV Tennis). Batterier lades dårligere. |
| Snøvær | Færre | Varme drikker og julestemning: dekor | Snø legger seg på torget og bodtaket. Leveringer kan bli forsinket. |
| Mildvær og sludd | Færre og sure | Mindre av alt, minst klær | Slaps på torget. Papirvarer og esker på bordet kan bli våte og ødelagte. |
| Pent vintervær (−2 til −8) | Flest | Normalt, litt mer av alt | Den beste markedsdagen. |
| Storm | Svært få | Nesten ingenting | Lyslenka og skiltet kan blåse ned. Søppelkassa velter. Strømbrudd oftere. |

**Koblinger til andre systemer:**

- **Dagens kategorier (12.5):** været blir en av grunnene til at noen kategorier er populære en bestemt dag.
- **Strøm (12.3):** en varmeovn eller terrassevarmer i boden gir flere kunder når det er kaldt, men trekker mye strøm og kan få sikringene til å ryke.
- **Strømprisen** kan stige på kalde dager (står allerede i avisa).
- **Grafikk klar (14.11.2026):** torget i snøvær, sludd og storm for alle fire tider: morgen, dag, kveld og natt (12 bilder, samme utsnitt). Se GRAFIKK.md og værforhåndsvisningen i HTML-katalogen.
- **Forsikring:** stormskader og vannskader på varer kan dekkes, eller ikke.

**Åpne spørsmål:**

- Skal været være likt for alle markedene, eller eget for hver server?
- Hvor stor skal effekten på salget være, slik at det merkes, men ikke ødelegger en hel dag for noen?

### 12.7 Tidsmodell, fravær, Lemu.no og Fantdet.no (forslag, 14.11.2026)

**Tidsforhold:** spilltida går raskere enn ekte tid, og ekstra raskt om natta, så ingen trenger å være våken for nattinnholdet.

| Tid i spillet | Fart | Varighet i virkeligheten |
|---|---|---|
| 06–10 | 4× | 60 minutter |
| 10–15 | 4× | 75 minutter |
| 15–22 | 4× | 105 minutter |
| 22–06 | 16× | 30 minutter |
| **Ett spilldøgn** | | **4,5 timer** |

- Hele sesongen på **54 spilldøgn** varer **243 ekte timer** (10 døgn og 3 timer). Ett ekte døgn er omtrent 5⅓ spilldøgn.
- Teknisk: i dag er farten et fast tall per marked (`shared/clock.ts`). Den må bli ulik per tidsrom (4× dag, 16× natt). All tid går gjennom `gameNow`, så det er ett sted å endre.
- Vennetesten i desember er i dag planlagt i ekte tid (`TESTPLAN.md`). Den må oppdateres hvis denne modellen brukes.

**Bestemt (14.11.2026) som følge av den raske tida:**

- **Ukesleie** i stedet for dagsleie (leie, Bipps-terminal og andre faste avgifter regnes per spilluke).
- **Lotteri hver tirsdag og lørdag** kl. 18 i spillet (12.2).
- **Kunden i kundevinduet venter omtrent 5 ekte minutter** (12.5).
- Alt annet som skjer «per dag» (avisa og levering kl. 07, strømpris, regninger) skjer over 5 ganger per ekte døgn og må balanseres på nytt.

**Fravær: lavere fortjeneste, ikke full stans.** Spilleren skal kunne komme tilbake til salg og opptjente penger, og så fylle på lageret og bygge videre.

- Selvbetjening og Bipps lar kundene handle når spilleren er logget ut (dette finnes allerede: skiltet «Selvbetjent» med Bipps-terminal).
- Egne varer selges så lenge boden har dem. NB: i dag selges bare det som står **på bordet**, ikke det som ligger under disken. Automatisk påfylling fra under disken kan være jobben til en ansatt (12.1).

**Lemu.no – direktesalg med provisjon** (parodi på en billig nettbutikk):

- Billige, masseproduserte importvarer. Spilleren velger et sortiment som kundene kan bestille gjennom boden.
- Varene kommer aldri til boden: Lemu sender rett til kunden, og spilleren får en liten provisjon uten lager eller påfylling.
- Gir et gulv for inntekten mens man er borte. Egne varer og handel på Funnet skal gi klart bedre fortjeneste.
- Forslag: provisjonen må være liten og ha et tak (ellers blir «velg sortiment og logg av» beste strategi). Lemu-varer kan gi litt lavere omdømme («masseprodusert juleskrot») og konkurrere med egne varer i samme kategori.

**Fantdet.no – markedsplassen mellom spillerne** (parodi på en kjent annonseside), en nettside som åpnes fra spilltelefonen. Samme som Fant-appen i 12.9 (slått sammen 28.11.2026). **Erstattet 30.11.2026 av Funnet.no** (12.9), med ordrebok, NPC og svartebørs. Reglene under er historikk.

- Spillerne handler med hverandre: varer, råvarer, utstyr og restpartier.
- Gir rom for spesialisering: noen produserer, andre kjøper inn og driver bod.

**Fantdet: regler (bestemt 14.11.2026):**

- **Annonse:** det koster **2 kr per rute** varen tar (en 2×2-vare koster 8 kr å legge ut). Gebyret betales når annonsen legges ut.
- **Låst vare:** en vare som ligger ute på Fantdet, er **låst**: den kan ikke selges fra bordet, brukes eller kastes, men den **kan flyttes rundt under disken**.
- **Maks antall annonser** per spiller (tall ikke bestemt), men grensen **kan oppgraderes**.
- **Handelen skjer samtidig:** når noen kjøper, bytter Fantdet penger og vare i samme øyeblikk. Ingen kan stikke av med pengene eller varen.
- **Levering:** varen sendes i en **pappkartong med posten**, på samme måte som nettbutikkene: standard ved neste hele time, ekspress på 5 minutter, eller hent selv med bilen.

**Kalenderen (bestemt 14.11.2026):** sesongen starter **1. november** i spillet. 1. november til 24. desember er nøyaktig 54 spilldøgn. (Starter den 31. oktober, blir det 55 døgn til og med julaften.)

- Sesongrytmen i avsnitt 10 (1.–24. desember) må skrives om til november og desember: for eksempel etablering i november og julerush de siste dagene før jul.
- Ekte tid: 243 timer (rundt 10 døgn). Skal julaften i spillet falle på en bestemt ekte dag, må sesongen startes rundt 10 døgn før.

**Åpne spørsmål:**

- ~~**Fantdet:** hvor mange annonser fra start, og hva koster en oppgradering? Skal det være NPC-annonser så markedet ikke er tomt med bare 24 spillere? Skal en del av gebyret gå til lotteripotten?~~ Avklart i Funnet.no (12.9).
- **Lemu:** hvor stor provisjon, og hvor høyt tak? (Vi kommer tilbake til dette senere.)

### 12.8 Karakterer og stamkunder (17.11.2026)

**Mål:** markedet skal ha faste figurer man kjenner igjen og får et forhold til, ikke bare tilfeldige ansikter. Hver figur har navn, personlighet, en replikk, hva hen liker og ikke liker, budsjett, hvor mye hen pruter, når hen kommer, og en liten historie gjennom sesongen.

**Utseende:** låst, ikke tilfeldig. Faste DiceBear «Micah»-valg pluss eget tilbehør tegnet oppå (hatter, luer, øreklokker, skjerf, perlekjede, slips, politilue og kokkelue) i `shared/portrait.ts`. Tilbehøret kan senere byttes ut med tegnet pikselgrafikk.

**Data:** `shared/characters.ts` (16 figurer). Portrettene og karaktersiden i `vareliste.html` («Karakterer» øverst) lages med `node tools/karakterer.ts` og `py tools/oppdater-varekatalog.py`.

**I spillet i dag** (samme utseende som før, nå fra rollelista): Tilsynsmannen, Frida fra Trygg & Tryggere, Kiwi-Kjell, Rema-Rita og Ekstra-Eva. Gavekortselgerne har fått caps, strikkelue og øreklokker i butikkfargene.

**Nye figurer (planlagt):**

| Figur | Hvem | Historie (kort) |
|---|---|---|
| Fru Kvist | Pensjonist og kakedommer | Bestiller kakeboks med syv slag til barnebarna og avslører butikkjøpt. Lille julaften kommer hun med barnebarnet. |
| Direktør Haakon Hagen-Haugli | Rik og snobbete | Vil ha sjeldne varer, betaler godt og blir fornærmet av avslag. |
| Lille Emma (8 år) | Sparer til gave til mamma | Har 63 kr og vil ha snøkula til 179 kr. Gir du den bort, får du mye omdømme og et takkebrev i avisa. |
| Rolf Rask | Pendler | Kjøper noe varmt i farta og venter ikke. |
| Line Berg | Småbarnsmor | Pruter på alt og tar med flere foreldre hvis du er grei. |
| Vilde Vibe | Influenser | Vil ha ting gratis «for eksponering»: ja gir flere kunder, nei gir en sur story. |
| Per Penn | Journalist i Markedsposten | Intervjuer boder etter tyveri og tilsyn, og skriver om den beste boden på julaften. |
| Natt-Nora | Fyrens kjenning | Kjøper luguberte varer om natta, kontant. |
| Betjent Tore Tyttebær | Tyttebærpolitiet | Tar imot tips om den etterlyste og sukker etter mange feil tips. |
| Klas Olsen, Eivblå Halvstrøm | Butikk og avis | Finnes i dag bare som navn, men har nå fått ansikt. |

**Neste steg:**

- ✅ Bygd 17.11.2026 (`shared/regulars.ts`): stamkundene kommer til disken i sine egne tidsrom, bestemt av serveren per dag og bod (omtrent 3–8 besøk per bod gjennom desember per figur). Trykk åpner kundevinduet: favorittvaren eller den dyreste varen de liker på bordet, forhandling etter personligheten (Fru Kvist bare hjemmelaget, direktøren tåler ikke avslag) og «Gi den for det hen har» når varen er dyrere enn budsjettet (Lille Emma og snøkula). Fornøyde stamkunder gir omdømme, mer jo rausere du er.
- ✅ Fru Kvists bestilling av syv slag er den første kundebestillingen (12.4, bygd 17.11.2026).
- Tyttebærpolitiet kommer og henter tyven når tipset er riktig.
- ✅ Bygd 25.11.2026: **pynt med virkning** (`shared/decor.ts`). Hver pynt gir én eller to multiplikatorer: flere kunder, mer salg i en kategori eller høyere forventet pris i en kategori, noen bare i mørket eller i kulde/snø. Prosentene vises i Dekoringen og når man holder over pynten. Samme pynt to ganger teller én gang. Vanlig pynt har et tak på +25 % kunder, +25 % salg og +15 % pris per kategori. Pynt kan også selges: legg pakken på bordet, så kjøper kundene den (kategori dekor, forventet pris 1,6 × prisen i Dekoringen). Bare når du står bak disken, ikke selvbetjent. Bare vanlige kunder kjøper pynt: ikke stamkunder, andre boder eller gavekortselgerne. Historiepynt selges ikke.
- ✅ Bygd 25.11.2026: **pyntetyveri om natta** (`stealDecor`, tall i `shared/crime.ts`). Andre spillere kan stjele pynten foran boden din (ikke historiepynt). 25 % sjanse for at Tyttebærpolitiet tar tyven, 60 % med alarm på boden. Tatt: bot på 2 × prisen, pynten blir hengende, og tyven må holde seg unna boden i 12 timer. Ellers havner pynten innpakket ved tyvens bod.
- ✅ Bygd 25.11.2026: **finlandshette** fra Fyren (`shared/balaclava.ts`). Tas på og av i speilet på bilen, og tegnes som SVG over figuren, på samme måte som tilbehøret til figurene. Med hetta på halveres risikoen ved snoking og pyntetyveri, og blir du tatt, står det «en person i finlandshette» i stedet for bodnavnet. Bak din egen disk skremmer den kundene (×0,5).
- ✅ Bygd 25.11.2026: **konkurs**. Har namsmannen vært der, kassa er tom og det ikke finnes varer igjen, får spilleren konkurssiden med «Start på nytt». Bodene og alt i dem forsvinner, gjelda slettes, og du velger ny plass med startkapital. Figuren blir med.
- ✅ Bygd 25.11.2026: **speilet før første bod**. Figuren hører til spilleren og ikke boden, så den kan lages på velkomstsiden før du leier plass.
- ✅ Bygd 25.11.2026: **felles og eget butikklager** (`shared/shop.ts`). Råvarer og vanlige ferdigvarer har eget lager per spiller. **Sjeldne varer** har felles lager for hele markedet: 1–3 stk (sjeldne råvarer 3–6), maks 1 (råvarer 2) per spiller. De kommer inn på et tilfeldig tidspunkt mellom kl. 9 og 19, og avisas «Ryktebørsen» hinter om når. **Dagens tilbud** har en felles kvote til tilbudspris (3 × det vanlige lageret), maks halvparten av ditt vanlige lager per spiller. Etterpå koster varen vanlig pris fra ditt eget lager. **Gratis ekspress** gjelder de første 24 spilltimene etter spillerens første bod.
- ✅ Endret 25.11.2026: **levering og kjøring.** Standard levering kommer ved neste hele time og koster 100 kr. Ekspress kommer etter 5 spillminutter og koster 500 kr (gratis den første spilledagen for en ny spiller). En **fraktkupong** dukker opp i postkassa av og til (ca. annenhver dag, bare når du ikke har en fra før) og gjør én levering gratis, standard eller ekspress. Handleturer med bilen tar 15 min (WV Tennis, Toyota HighAss), 12 min (ID Fuzz) og 10 min (Volvo Toførr).
- ✅ Bygd 26.11.2026: **egen pris for hjemmelaget.** Står både butikkjøpt og hjemmelaget av samme vare i boden, får varevinduet to prisfelt (🏪 butikkjøpt og 🏠 hjemmelaget). Prisen lagres under `<vare>#home` i pristabellen. Er den ikke satt, gjelder den vanlige prisen. «Hjemmelaget» skrevet med penn får hjemmelaget-prisen, siden både kunden og eieren tror den er hjemmelaget. Hver variant har sin egen prislapp på bordet. Har de ulik pris, får hjemmelaget også en egen linje i prislista. Kunder og stamkunder tar en hjemmelaget først når det finnes, og betaler prisen for den. Spillere som handler hos andre, kjøper den varianten de trykker på.
- ✅ Bygd 25.11.2026: **natta**. Nattkunder (mørke, lyssky, høyst to om gangen) kommer bare når det står noe lugubert på disken og du står bak den. Nattkurven følger døgnet: travelt kl. 21–23, dødt kl. 03–06. Kveldstrafikk kl. 21–23: drikke og mat selges med 25 % av vanlig etterspørsel.
- ✅ Bygd 25.11.2026: **felles tyv**. Samme etterlyste tyv for hele markedet til noen tar ham. Førstemann som tipser riktig får dusøren: 300 kr + 100 kr per dag han har vært på frifot. Den som tipser etterpå, er bare for sent ute og straffes ikke. Dagen etter kommer en ny tyv. Står du bak disken om natta, stjeler han halvparten så mye.
- ✅ Bygd 25.11.2026: **søppel i andres søppelkasse**. Det du bærer, kan kastes i andres søppelkasse. Eieren ser hvem det var (trykk på tingen i søpla) og kan tyste: bot på 200 kr og omtale under «Søppelsaker» i avisa dagen etter.
- ✅ Bygd 25.11.2026: **ryggsekken** tar også tomme pappkartonger. Sammenbrettede poser og flatpakket papp kunne den allerede ta.
- ✅ Bygd 25.11.2026: **historier** (`shared/stories.ts`, telefonen → Historier). Åtte historier, én per stamkunde, med ett eller to trinn: salg ved disken og bestillinger som leveres. Fullført historie gir **historiepynt**. Den kan ikke kjøpes, er sterkere (+12–25 %) og kommer i tillegg til taket. Ingen historie låser seg: nei betyr at figuren kommer igjen, og feil gir to dagers pause og så en ny sjanse på samme trinn. Spilleren kan utsette en historie og ta den opp igjen, og kaster man historiepynten, kan historien spilles på nytt. Historiepynten har egne tegninger (`art/bodfront/h01–h08`), også som ikon i Dekoringen og i Historier-appen (26.11.2026). **Hemmelige oppskrifter** (bygd 25.11.2026): fem av historiene gir også en oppskriftslapp: Fru Kvists fattigmann, Bergs nøtteknekk, Rolfs pendlerkakao, Direktørens julepunsj og Noras nattsnaps (lugubert). De står aldri i avisa, og kjelen lager dem bare når lappen ligger i boden. Lappen kan stjeles når noen snoker. Avisa er fortsatt lik for alle.

**Åpne spørsmål:** Skal stamkundene huske hvordan du har behandlet dem (et forhold per bod)? ~~Skal historiene følge kalenderen (samme for alle) eller hver bod for seg?~~ Avklart: hver bod for seg.

**Oppskriftene historiene trenger (bygd 29.11.2026, `shared/julehefte.ts`).** Maskinoppskriftene til varene stamkundene bestiller eller kjøper i historiene er i dag de sju småkakene til syv slag og pepperkakehuset. Lista regnes ut fra historiene.
- **Avisa:** hver av dem står garantert i Markedsposten minst én gang mellom 30. november og 15. desember. Dagen er fast, men spredd tilfeldig per marked. Utenom det kommer de tilfeldig som før.
- **Juleheftet:** fra 15. desember selger Klas Olsen Juleheftet (599 kr) med pepperkakehus, kransekake og lussekatter, for dem som ble med sent eller ikke rakk å skrive dem av. Småkakene til syv slag står i Julebakst (499 kr), så heftene overlapper ikke, og en sen spiller kjøper begge for å ha alt. Før 15.12 står det «Kommer 15. desember» i butikken. Grafikken er levert.

**Bestemor Gunn – oppskriftsbyttet (✅ bygd 29.11.2026, `shared/gunn.ts`).** En one-shot: én figur, ett besøk, ett valg.

- **Slik det ble bygd:**
  - **Besøket:** Gunn kommer én dag mellom 3. og 18. desember. Dagen er den samme for hele markedet, og avisa varsler dagen før. Hun står ved hver bod i 2 timer mellom kl. 10 og 15.
  - **Hva hun vil ha:** en tilfeldig løs oppskriftslapp. Heftene er trygge, og hun kommer ikke hvis du ikke har noen lapp.
  - **Ja:** lappen går videre til en tilfeldig annen bod med en hilsen fra Gunn.
    - Med 75 % sjanse får du «Bestemors hostesaft». Sjansen er fast per bod, så den kan ikke prøves på nytt.
    - Ellers får du trøstepremien: tre gullkuponger på 25 % på smør, mandler og safran, gyldige til julaften.
  - **Nei:** hun takker og går. Uansett svar kommer hun ikke igjen samme år.
  - **Hostesafta** (kjelen, styrke 3) lages av hjemmebrent, smuglersigaretter og sirup.
    - Hostesafta selges som en luguber vare om natta. Tilsynsmannen tar den ikke, og ingen sladrer om den.
    - **Ulempe:** står den på bordet om dagen, kjøper noen den som vanlig hostesaft, med 15 % av den vanlige etterspørselen. Hvert slikt salg koster 80 i omdømme og gir en offentlig hendelse («En mor kjøpte «hostesaft» … Legevakta har spørsmål.»).
  - **Portrettet** er tegnet i koden: hårknute med strikkepinner og heklet sjal.
- Under står idéen slik den ble skrevet først.

- **Hvem:** Bestemor Gunn (82) har mistet den gamle pepperkakeoppskriften sin. Hun kommer innom én gang per bod per sesong.
- **Hva hun vil ha:** én bestemt oppskriftslapp du har løs i boden. Helst en du har brukt den siste uka, ellers en tilfeldig løs lapp. Har du ingen løse lapper, kommer hun ikke. Oppskriftene i heftet er trygge, så heftet blir en forsikring.
- **Valget:** «Kan jeg få den? Jeg tror jeg har en gammel oppskrift til deg et sted …»
  - **Ja:** lappen er borte, og du kan ikke lage den varen før du får tak i oppskriften igjen.
    - En oppskrift fra avisa kommer tilfeldig tilbake, i snitt etter rundt tre uker, og kanskje ikke før jul.
    - En hemmelig historieoppskrift får du bare tilbake ved å spille historien på nytt.
    - Mister du en av kakene til syv slag, ryker syv slag til du har den igjen.
  - **Nei:** hun takker og går. Kanskje skriver avisa at hun fikk den hos en annen bod.
- **Det du får (en gamble):**
  - **Høy sjanse, rundt 75 %:** Gunns hemmelige oppskrift på **«Bestemors hostesaft»** (se under). Den står aldri i avisa.
  - **Ellers:** «Å nei, jeg finner den ikke!» Du får en trøstepremie, men ikke noe som veier opp for oppskriften (se under).
  - Hun sier aldri sjansen, bare «jeg tror …».
- **Bestemors hostesaft:** en lugubert vare, i praksis hjemmebrent i medisinflaske. «Den er god for halsen, vennen.» Den gir nattsiden mer å jobbe med.
  - **Om natta:** selges som en lugubert vare, med god pris og høy etterspørsel hos nattkundene.
  - **Kamuflert:** Tilsynsmannen ser bare hostesaft og beslaglegger den aldri, og den kan ikke tystes på. Den er den eneste luguberte varen som er trygg under disken.
  - **Om dagen:** på disken selges den sakte som vanlig hostesaft, til lav pris. Ingen fare, men du kaster bort gevinsten.
  - **Ulempe (forslag):**
    - **Per Penn kan avsløre den:** selger du mye, kan han skrive en sak om «hostesaft med sjokkinnhold». Ingen beslag, men du mister omdømme.
    - **Begrensede råvarer:** den trenger noe sjeldent, for eksempel tyttebær fra Fyren eller en råvare som bare finnes noen dager. Da kan den ikke masseproduseres.
    - Mengden holdes altså nede av råvarene, ikke av straff.
  - **Andre mulige ulemper:**
    - **Nattkundene sladrer:** en liten sjanse per salg for at hostesafta havner i politiloggen. Mange salg gir et besøk av Tyttebærpolitiet.
    - **Tilsynsmannen gir advarsel:** «Det lukter rart her.» En advarsel uten straff.
- **Trøstepremien (ikke bestemt):**
  - **En boks med Gunns kaker:** 6 hjemmelagede pepperkaker til salgs.
  - **Et heklet grytekluteppe:** pynt med svak virkning, morsom men nesten verdiløs.
  - **Et tips om nattsiden,** for eksempel «Fyren bak containeren har gode priser på tirsdager».
  - **«Nei, men jeg kan få laget en kopi»:** du får oppskriften du ga, tilbake etter tre dager. Da betyr bom «nesten gratis», og veddemålet handler om å vinne eller ikke, ikke om å tape.
- **Oppskriften går videre:** lappen du ga, dukker opp hos en tilfeldig annen bod etter et par dager: «Gunn delte oppskriften med en venninne …». Du har ikke bare mistet den, du har gitt den til markedet.
- **Hint:** dagen før står det i avisa: «Bestemor Gunn (82) leter etter den gamle julebaksten sin.»
- **Bygges med:**
  - et nytt historietrinn, «gi en oppskrift», med et ja/nei-valg ved disken som viser hvilken lapp hun vil ha;
  - hostesafta, som en hemmelig lugubert oppskrift (`secret`), med et unntak for tilsyn og tysting;
  - trøstepremien;
  - flyttingen av lappen til en annen bod.
- **Avklart (29.11.2026):** ulempen er salg på dagtid (se over). Hostesafta lages i kjelen av hjemmebrent, smuglersigaretter og sirup. Trøstepremien er gullkuponger.

**Nye historiefigurer (idé, 29.11.2026).** Neste runde etter de åtte første historiene. Rekkefølgen er forslaget til hva som bygges først. Grafikken er bestilt i GRAFIKK.md («Historiepynt og vare til nye historiefigurer»). Portrettene lages som før med DiceBear i `shared/characters.ts`, med tilbehør oppå.

*Først (går med trinnene som finnes i dag):*

- ✅ Bygd 29.11.2026: **Bestemor Gunn – oppskriftsbyttet.** Se over.
- ✅ Bygd 29.11.2026: **Brudeparet Sara og Jonas – «Den store dagen».** Et ungt par som skal gifte seg midt i julestria («på lørdag», altså om tre dager når de bestiller). De kommer etter jobb, oftest fredag og lørdag, og kjøper bare hjemmelaget. Portrettet viser dem begge, med eget tilbehør (slør, blomsterkrans, sløyfe, bukett). Kransekaka er dermed en historieoppskrift: den får en fast dag i avisa før 15. desember og står i Juleheftet.
  - *Trinn 1 (kjop):* selg dem noe hjemmelaget. De smaker og vurderer deg: «Hvis dette er godt, er kransekaka i gode hender.»
  - *Trinn 2 (levert):* de bestiller én kransekake med 30 % forskudd og navnene deres på (penn, som Familien Berg). Godt påslag, rundt 40 %.
  - *Belønning:* historiepynt H10, takkekortet med bryllupsbildet. Avisa skriver «Kransekaka fra {stall} sto til tolv i bryllupet».
  - *Feiler du:* et sint leserinnlegg i avisa («Bryllupet uten kransekake»), litt omdømme borte, og ny sjanse etter pausen som ellers. I fortellingen «fant de en ny anledning», så historien låser seg ikke.
  - Kransekaka finnes i Juleheftet og i avisa. Den tar 4 timer i bakemaskinen, så bestillingen tester planlegging.
- ✅ Bygd 29.11.2026: **Lucia-toget fra Tyttebærhaugen barnehage – «Lussekatter til luciadagen».** Styrer Turid (refleksvest, med et lucia-barn i portrettet) kommer om morgenen kl. 7–10, oftest på hverdager.
  - *Trinn 1 (kjop):* selg henne noe. «Barna synger hos oss den trettende. Har du ovn?»
  - *Trinn 2 (levert):* fra 6. desember spør hun om **24 hjemmelagede lussekatter** (redusert fra 40: det er 6 omganger i bakemaskinen og 24 ruter i boden). De hentes **13. desember kl. 7–9**. Ny regel: `fixedDue` og `askFrom` på bestillingen gir en fast hentedag i stedet for «om tre dager».
  - *Belønning:* historiepynt H11, luciakransen med lyslag. +12 % kunder i mørket og +10 % salg av kaker. Avisa skriver om toget som stoppet ved boden.
  - *Feiler du, eller rekker du det ikke:* etter 13. desember byttes bestillingstrinnet ut med en trøsteoppgave (`late` i `shared/stories.ts`): selg henne lussekatter til foreldrekaffen to ganger før jul. Da får du samme krans, med en litt annen replikk. Historien låser seg dermed ikke.
  - Lussekattene finnes i Juleheftet og i avisa (nå en historieoppskrift med fast avisdag). De trenger safran.

*Deretter (trenger en ny regel):*

- ✅ Bygd 29.11.2026: **Kransekakekomiteen i Velforeningen – «Velforeningens julebord»** (`shared/komite.ts`). Gir den som ligger bakpå en sjanse, i tråd med at en god start ikke skal gjøre deg trygg.
  - Fru Lund (formannskjede i portrettet) kommer aldri til disken. Avisa lyser ut oppdraget 14. desember, og minner om fristen hver dag til 19. desember med hvor mange plasser som er igjen.
  - Ny regel: **én bestilling for hele markedet.** Du leverer en hjemmelaget kransekake med en knapp i Historier-appen. Det er ikke noe eget «være med»-steg, så den som har kaka først, vinner. Fristen er 19. desember kl. 18.
  - De tre første bodene i markedet får **900 kr** (2 × prisen), +5 omdømme, diplomet (H12) og en takk i avisa dagen etter. Den første får også **vandrepokalen** (H12b). Den fjerde blir avvist: «Kanskje neste år!»
  - Diplomet: +12 % pris på kaker og +6 % kunder. Pokalen: +10 % kunder og +10 % salg av kaker.
  - En sen spiller kan vinne med Juleheftet (fra 15. desember). Vinnersjansen er lik for alle, uansett omsetning.
  - Ikke bygd ennå: at pokalen går videre til vinneren neste sesong.

- ✅ Bygd 01.12.2026: **Statistisk Lokal Byrå – Tove Telle** (`shared/slb.ts`). En byråkrat med skriveplate og adgangskort som kommer innom boden tre ganger i desember (fra 2. desember, kl. 10–16, minst to dager imellom). Hun spør hva **temperaturen** eller **strømprisen** var en dag for 2–5 dager siden, slik det sto i avisa. Det lønner seg altså å ta vare på avisene. Svaret godtas innenfor ±1 °C eller ±5 øre.
  - *Besøk 1:* 1000 kr for bryet, uansett svar.
  - *Besøk 2:* riktig svar gir en **varmeovn** (2 kW). Den henger på venstre bordben under nøkkelen. Står den på, regnes du som til stede bak disken i 15 minutter etter at du gikk (ellers 90 sekunder).
  - *Besøk 3:* riktig svar gir en **terrassevarmer** (3 kW). Den står foran boden, mellom boden og telefonen. Står den på, kommer det 15 % flere kunder når det er kaldt eller snør.
  - *Feil svar, uansett besøk:* hun sier bare «Takk. Det er notert.» Neste morgen ligger et brev i postkassa med det riktige svaret: på grunn av usanne opplysninger vil byrået ikke lenger besøke boden. Serien er over.
  - Ovnene er apparater: de kommer pakket ved boden, henges opp med et trykk og må plugges inn (strøm og sikringer som alt annet). De kan ikke kjøpes.
  - Står Bestemor Gunn eller en henting ved disken samme time, går de foran. Byrået kommer da en annen dag.

*Idébank (ikke prioritert):*

| Figur | Kort | Trenger |
|---|---|---|
| Russen | Bestiller 20 nisseluer med russenavnet på. Unge kunder liker det, Fru Kvist ikke. | Bestillingstrinnet, navn virker allerede |
| Turisten Hiroshi | Vil ha «noe ekte norsk» og betaler 50 % ekstra for tre forskjellige hjemmelagede varer. Bilde i avisa. | Salgstrinnet |
| Bestefar Bjarne | Kjøper én vare fra hver kategori på bordet. Minst fire kategorier gir et gammelt fotografi som pynt. | Sjekk av kategorier på bordet |
| Den hemmelige anmelderen | Handler anonymt. Terningkastet kommer i avisa dagen etter, ut fra pris, omdømme og pynt. | Skjult salg |
| Snødama som tiner | Kommer bare i mildvær og vil ha noe kaldt. Gir en gulrotnese som pynt som virker i mildvær. | Trinn som avhenger av været |
| «Fiskern» | Natt-Noras fetter bytter en lukket kasse mot en lugubert vare. Innholdet er tilfeldig, fra kull til noe sjeldent. | Byttetrinn |
| Tyven som angrer | Kommer med noe som ble stjålet fra en annen bod. Lever tilbake (omdømme) eller selg til Natt-Nora (penger, risiko for Tyttebærpolitiet). | Byttetrinn, kobling til tyverier |
| Rema-Rita og prissamarbeidet | Vil «avtale» priser. Bonus i noen dager, men risiko for at «Konkurransetilsynet» skriver om det og gir bot. Bygges sammen med parodien på prissamarbeid. | Ny regel |
| Juleølbryggeren Arne | Smaker hjemmebrygget ditt, så bestilling til «gutta på hytta». Hemmelig oppskrift «Arnes julebokk». Kobles til skjenketid og tysting. | Bestillingstrinnet |
| Postmannen med feil pakke | Pakke til en annen bod: lever riktig (liten belønning) eller åpne den (noe tilfeldig, risiko for avisa). | Byttetrinn |

**Åpent:** Skal one-shots (Gunn, Hiroshi, Bjarne) gi svakere pynt enn historiepynten, eller bare penger og avisomtale? Skal de nye figurene ha egne hus på markedskartet, som de åtte første?

### 12.9 Nye idéer (26.11.2026)

Ingen av disse er bestemt for desembertesten ennå. Tallene er forslag.

**Framdriftslinje på alle maskiner (lagt inn 26.11.2026, bygd 27.11.2026)**

- I dag har bare maskinene med programmer (bakemaskin, strikkemaskin, dekormaskin) en framdriftslinje (`maker-bar` i `makerPanel`).
- Mangler: **kjelen** (én time per porsjon), **posebretteren**, **laderen** (hvor langt batteriet har kommet, og når det er fullt) og **nøkkelmaskinen** (viser bare «Ferdig kl. …» som tekst).
- Bruk samme linje overalt, gjerne med «ferdig kl. …» under.
- Maskinenes framdrift telles i hele timer, så linja hopper én gang i timen. Den kan glide jevnt hvis den regnes ut fra klokka i stedet for timetelleren.
- **Bygd:** `workBar` i `client/main.ts` regner linja ut fra spillklokka (oppdateres i `tickClock`). Kjelen og posebretteren viser «neste kl. …», maskinene med programmer «ferdig ca. kl. …», ladestasjonen én linje per batteri («fullt ca. kl. …») og nøkkelmaskinen «ferdig kl. …». Står maskinen stille, står linja stille. Turbo og strømsparing gjør tidene omtrentlige.

**Salg i runder på 5 minutter (bygd 26.11.2026)**

- Før gikk salget til kundene én gang i timen, på hel time. Nå er timen delt i 12 runder, og hver runde har 1/12 av timens etterspørsel (`sellSlice` i `server/game.ts`). Resten av timeutregningen (regninger, strøm, kjelen, stamkunder, tyven, Tilsynsmannen) går fortsatt én gang i timen.
- Det som skjedde én gang i timen, er skalert så snittet blir det samme: omdømme for tomt bord, klager på varer som deler folk, og omdømmet for prisen (`sliceRepFactor`).
- Salgsmeldingen er én linje per time som oppdateres («Solgte … siden kl. 10.00»).
- Testet med A/B mot den gamle koden på kopi av prod: samme forventede etterspørsel per døgn (ca. 579 mot 573) og samme endring i omdømmet.

**Bodeierhåndboka (bygd 26.11.2026)**

- Håndboka-appen på telefonen. Tekstene står i `shared/handbook.ts`, og tallene hentes fra reglene.
- 21 offisielle sider fra Markedsstyret er åpne fra start. De forklarer det nye spillere trenger: skiltet, kunder, regninger, strøm, avisa og resten.
- 9 hemmelige lapper («Det som ikke står i håndboka») låses opp første gang spilleren selv får en hendelse om det lyssky, for eksempel første SMS til Fyren, første snoking eller første gang hen blir tatt. Lappene er vage og har ingen prosenter.
- Låste lapper vises som «???» med et hint. Nye lapper merkes på appen. Ved oppstart får spillerne lappene for det de gjorde før håndboka fantes.
- Grafikken er bestilt i GRAFIKK.md («Bodeierhåndboka»).

**Plassere pynten selv**

- I dag henges pynten opp på første ledige plass av riktig slag når man trykker på pakken. Er plassene fulle, tas den eldste ned. Siden 27.11.2026 kan pynten også legges på disken eller under disken fra varekortet.
- Ønsket: man åpner pakken og velger selv hvor på fronten pynten skal stå. Man kan også legge den **på disken**, **under disken** eller **i en eske**.
- **All pynt skal kunne selges**, også historiepynt. I dag kan bare vanlig pynt selges, og bare innpakket på disken.
- **Bestemt 28.11.2026:**
  - Historiepynt får en egen, høy forventet pris.
  - Historien kan spilles på nytt når historiepynten er solgt, slik den kan når pynten kastes i dag.

**Funnet.no – markedet mellom spillerne (bestemt 30.11.2026, erstatter Fantdet)**

Parodi på en kjent annonseside, med ordrebok som markedet i Eve Online. Appen ligger på telefonen, men åpner en egen fullside, slik kartet gjør, så det blir plass på skjermen.

- **Skjermen:**
  - **Venstre:** kategorier og søk.
  - **Midten:** valgt vare. Salgsordre står øverst (billigst først) og kjøpsordre under (høyest bud først). Under dem kommer en prisgraf for de siste dagene, med volum per dag.
  - **Høyre:** dine ordre, knapper for å legge ut og kjøpe, og varsler.
- **Salgsordre:** du legger ut en **teipet kartong** med varer til en fast pris.
  - Kjøperen kjøper hele kartongen.
  - Kartongen er låst under disken mens ordren ligger ute. Den kan flyttes, men ikke åpnes, selges fra bordet eller kastes.
  - Bodnavnet vises på salgsordre, så prisdumping blir personlig.
- **Kjøpsordre:** for eksempel «Jeg kjøper 10 smør à 14 kr».
  - Pengene settes av med en gang.
  - Selgerne fyller ordren med teipede kartonger med riktige varer. **Den kan fylles delvis**, for eksempel av en kartong med 6 og en med 4.
  - Kjøpsordre er anonyme, så oppkjøp skjer i det skjulte.
  - Handelen går selv om ingen av dere er pålogget samtidig.
- **Varighet:** ordrene ligger ute i **5 dager**. Salgsordre låser kartongen og kjøpsordre låser pengene så lenge. Etterpå går kartongen eller pengene tilbake.
- **Levering:** bare med posten, standard eller ekspress, som fra nettbutikkene. Kartongen kommer i postkassa eller ved boden.
- **Funnet selv (NPC):** gjør at markedet aldri er tomt, men prisene er ekstremt dårlige.
  - Funnet kjøper **alt** for rundt 25 % av veiledende pris. Det er et gulv: du blir aldri sittende med noe du ikke får solgt.
  - Funnet selger vanlige varer for rundt 250 %. Det er et tak, for den som har det travelt.
  - Sjeldne råvarer selger Funnet ikke. Dem må spillerne handle seg imellom.
- **Kan ikke selges:** telefon, bevillinger og sikringsskap.
- **Svartebørsen:** nøkler og luguberte varer handles bare på svartebørsen.
  - Den ser ut som Funnet, men er mørk.
  - Tilgang kjøpes hos Fyren bak containeren for **2000 kr**, og gjelder resten av sesongen.
  - Verken Tilsynsmannen eller Tyttebærpolitiet slår ned på svartebørsen. Å selge til NPC-en er uansett tap.
  - Også her er det en NPC (Fyren) med dårlige priser.
- **«Hjemmelaget»-juks:** det går an å selge butikkjøpt med «Hjemmelaget» skrevet med penn. Kjøperen må selv sjekke med forstørrelsesglass **etter** kjøpet. Det blir ingen tomme esker: innholdet er alltid det kartongen sier.
- **Kostnader:**
  - Fast gebyr per ordre (forslag 10–20 kr) pluss litt per dag den ligger ute.
  - 5 % salgsgebyr, som kan gå til lotteripotten.
  - Ubegrenset antall varer, men høyst 5 aktive ordre til sammen.
  - **Funnet Pluss:** 10 aktive ordre i stedet for 5, for **25 kr per dag**. Det trekkes som en vanlig regning i postkassa, så det merkes, men lønner seg for den som handler mye. Det kan sies opp når som helst.
- **Teip og kartonger:**
  - En teiprull fra Klas Olsen, med for eksempel 5 bruk.
  - Kartongen kan være åpen, lukket eller teipet. Bare teipede kartonger kan legges ut eller fylle en kjøpsordre.
  - Det kan komme flere størrelser (liten, middels, stor). Det trengs ny grafikk for teipede kartonger, gjerne med en Funnet-lapp.
- **Varsler på telefonen:** for eksempel «Kartongen din med 6 smør ble solgt for 96 kr.»
- **Funnet-indeksen i avisa:** prisendringer siste uke, for eksempel «Smør +12 %». Avisa får mer innhold, og spillerne får et grunnlag for å spekulere.
- **Egen lenke per ordre:** for eksempel `julemarked.bagel.no/#funnet/123`. Lenken åpner spillet rett på ordren, så den kan markedsføres i jobbchatten, og senere i chat-appen som et lite kort.
- **Bygges i tre trinn:**
  1. ✅ **Bygd 30.11.2026** (`shared/funnet.ts`): teip og teipede kartonger, Funnet som NPC og kjøpsordre.
     - **Teip og kartong:** pakketeip (39 kr, 5 bruk) og en liten pappkartong (2×2, 29 kr) hos Klas Olsen. «📦 Teip igjen» står i kartongvinduet. En teipet kartong får eget bilde og kan flyttes, men ingenting kan legges inn eller tas ut før «✂️ Riv opp teipen».
     - **Funnet-siden:** en egen fullside fra Funnet-appen, med varelista og søk til venstre, valgt vare i midten og dine ordre og kartonger til høyre.
     - **Funnet som NPC:**
       - Funnet kjøper en teipet kartong for 25 %.
       - Funnet selger vanlige varer og råvarer for 250 %, pluss frakt (standard 100 kr, ekspress 500 kr). Varene kommer i en teipet kartong, liten hvis de får plass.
     - **Kjøpsordre:**
       - Gebyret er 15 kr, og det kan være høyst 5 åpne ordre per spiller.
       - Pengene settes av, og ordren gjelder i 5 dager. Det som ikke er levert, kommer tilbake når den avbrytes eller går ut. Gebyret kommer ikke tilbake.
       - Selgeren fyller ordren med en teipet kartong som inneholder bare den varen. Selgeren får prisen minus 5 %.
       - Kartongen går med posten til kjøperen ved neste hele time, med etikettene som de var. Kjøperen er anonym.
     - Salgsgebyret (5 %) går til potten i julelotteriet (transaksjonstypen `funnet_gebyr`).
  2. ✅ **Bygd 30.11.2026:** salgsordre mellom spillerne, prisgraf, varsler, lenker og Funnet Pluss.
     - **Salgsordre:**
       - En teipet kartong med én vare legges ut for en fast pris for hele kartongen. Det koster 15 kr i gebyr og gjelder i 5 dager.
       - Kartongen er låst så lenge. Den kan flyttes, men ikke åpnes, kastes, legges på bordet eller selges til Funnet.
       - Kjøperen betaler prisen. Standard frakt er med, ekspress koster 500 kr ekstra. Selgeren får prisen minus 5 %, og gebyret går til lotteripotten.
       - Er kartongen borte hos selgeren (stjålet), fjernes salgsordren når noen prøver å kjøpe.
     - **Ordregrensen:** kjøps- og salgsordre teller sammen, også på svartebørsen. Grensen er 5, eller 10 med Funnet Pluss (25 kr per dag som regning i postkassa). Pluss kan ikke sies opp med mer enn 5 åpne ordre.
     - **Prisgraf:** søyler for antall handlet per dag siste uke, med snittpris per stk. Bare handler mellom spillerne teller (`funnet_trades`).
     - **Lenke per ordre** (`#funnet/k12` eller `#funnet/s5`, med 🔗-knappen): åpner riktig marked og vare, og markerer ordren.
  - ✅ **Endret 30.11.2026 (etter de første testene):**
    - **Kartongen er valgfri.**
      - Varer legges ut rett fra lageret og forsvinner derfra mens de ligger ute. Det koster 15 kr i gebyr.
      - En ferdig teipet kartong legges ut uten gebyr.
      - Funnet holder varene til de er solgt (`place = 'funnet'`, tabellen `funnet_held`).
      - Kjøperen får varene i en teipet kartong med posten. Kommer de i retur, kommer de også i teipet kartong.
    - **Kjøpsordre** kan fylles rett fra lageret.
    - **Teipen** virker bare når alt i kartongen er likt.
    - **Varenøkler** (`keyOf`): oppskriftslapper og rabattkuponger, også de man har klippet selv, kan selges mellom spillerne, med én linje per oppskrift og kupong. Kopinøkler og såpeavtrykk handles på svartebørsen, med én linje per bod.
    - **Lista** har filteret «Bare med spillerordre» og grupper som kan lukkes.
  3. ✅ **Bygd 30.11.2026:** svartebørsen og Funnet-indeksen i avisa.
     - **Tilgang:** 2000 kr kontant via SMS til Fyren, og gjelder resten av sesongen. Da kommer appen Svartebørs på telefonen.
     - **Siden:** samme som Funnet, men mørk. Her handles bare nøkler og luguberte varer, og bare de med tilgang ser ordrene.
     - **Fyren som NPC:** kjøper alt for 25 % og selger luguberte varer som ikke er hjemmelaget, og blanke nøkler, for 250 %.
     - **Funnet-indeksen:** står i notisene i avisa. Den viser de tre varene med størst prisendring siste uke mot uka før, eller de mest handlede hvis ingen priser har endret seg. Svartebørsen er ikke med.
- **Avklart 30.11.2026:** svartebørsen koster 2000 kr for hele sesongen, og ingen slår ned på den. Funnet Pluss koster 25 kr per dag for 10 ordre.
- **Grafikk:** bestilt 30.11.2026 (GRAFIKK.md, «Funnet.no og svartebørsen»).

**MF-appen (markedsføring)**

Appen har to varianter:

| | DM-stikk | SOME-annonse |
|---|---|---|
| Hva | Postkassestikk som når bredt | Annonse på sosiale medier |
| Gjelder | Dagen etter | Samme dag |
| Varer | Promoterer 2 varer | Promoterer 1 vare |
| Grense | – | Én per dag per spiller |
| Konkurranse | Annonserer flere spillere samme vare, deles effekten mellom dem | Hver vare har én «slot». Har flere brukt samme slot i dag, blir den dyrere neste dag |

- Effekten er flere kunder som spør etter varen hos deg. Kanskje gjelder den bare boder som har varen på disken.
- Avklar: hva koster det, hvor stor er effekten, og hvor mye dyrere blir SOME-sloten per konkurrent?

**Chat-appen**

- Spillerne kan chatte med hverandre fra telefonen. **Bestemt 28.11.2026:** både én til én og en felles kanal for hele markedet.
- Den erstatter «tilbud og meldinger mellom boder» fra den opprinnelige testplanen.
- Se designutfordring 10 (chat og moderering): admin må kunne se og slette meldinger. (Ikke i første omgang)
- ✅ **Bygd 30.11.2026** (`shared/chat.ts`):
  - Meldinger-appen har nå en liste over samtaler: **#Markedet** (alle i markedet), samtaler én til én med de andre spillerne, og Fyren som før. Under lista står «Ny samtale», med de spillerne du ikke har snakket med ennå.
  - Meldingene kommer med en gang over WebSocket.
  - Uleste meldinger gir et tall på app-ikonet og et varsel nederst på skjermen når du ikke ser på samtalen. Det som er lest, huskes på serveren, så det stemmer på alle enhetene dine.
  - Skjermen oppdateres mens du skriver, uten at du mister teksten.
  - #Markedet er gratis. En melding én til én er en SMS og koster 1 kr fra kassa (krever bod).
  - Grenser: høyst 300 tegn per melding og minst 1,5 sekunder mellom meldinger.
  - Alt lagres i `chat_messages`, så admin kan se og slette i databasen. Ingen moderering i appen ennå.
  - Senere: lenker til Funnet-ordre vises som et kort i chatten.

**Julelotteri**

- Står beskrevet i 12.2. Det er ønsket, og kan tas inn tidligere enn 2027.
- Med ekte tid (1×) passer trekning hver tirsdag og lørdag kl. 18.00 fint.
- Potten kan fylles av bøtene som allerede finnes: Tyttebærpolitiet, Tilsynsmannen og søppeltysting.

**Brekkjern fra Fyren bak containeren**

- Fyren selger et brekkjern. Med det kan man bryte seg inn i en **stengt** bod om natta, uten kopinøkkel.
- Har boden alarm, er det en sjanse for at **alarmen går**. Da blir innbruddet avbrutt, Tyttebærpolitiet kommer, og det står i hendelsesloggen.
- **Finlandshetta** senker risikoen noe og skjuler hvem det var, som ved snoking.
- Brekkjernet etterlater tydelige spor (brukket hengelås). Eieren ser at det har vært innbrudd og må kanskje kjøpe ny lås.
- Avklar: sjansen for at alarmen går med og uten hette. Kan brekkjernet også brukes på safen? I dag kan safer ikke brytes opp.

**Leie av lager**

- Spilleren kan leie et lager med et eget rutenett, for ting som ikke får plass under disken.
- Dagsleien er forholdsvis dyr. Forslag: 150–300 kr per dag etter størrelse.
- Tingene hentes med bilen eller ved å bære dem, på samme måte som mellom egne boder.
- Avklar: kan andre snoke eller bryte seg inn i lageret? Ser Tilsynsmannen etter luguberte varer der? Hva skjer med innholdet hvis leia ikke betales?

**Frityrgryte og smultringer (bestemt og bygd 28.11.2026, grafikken er bestilt)**

- **Frityrgryta** er en maskin under disken (3×3) som steker **én porsjon om gangen**: 1 mel + 1 sukker gir 6 smultringer på **10 spillminutter**.
  Den sjekkes i salgsrundene (hvert 5. minutt), ikke i timetikken, og har et ferdig-tidspunkt som nøkkelmaskinen. Framdriftslinja viser «ferdig kl. …».
- **Olje** fylles på gryta: én flaske holder til **5 porsjoner**. Uten olje steker den ikke. Oljenivået vises i vinduet.
- Høyt strømforbruk (forslag 2 kW).
- **Moduler** virker som på de andre maskinene: turbo (raskere, mer strøm), strømsparing, langtid, hvile og utmating (rett under disken). Termostaten får en jobb når brannfaren lages (senere).
- **Bygd:** `shared/fryer.ts`, gryta i `MAKERS` (`fast`, `oil`, programmet er `builtin` og står ikke i avisa), `fastMakersSlice`/`fryOne` og `glazeDoughnuts` i `server/game.ts`, familien (`Product.family`) i `sellSlice` og `leadsFor`. Råvarefeltet er 6×2 (plass til én porsjon og en oljeflaske), ferdig-feltet 6×3. Gryta koster 799 kr hos Klas Olsen. Til grafikken er klar brukes grafikkforslagene i `art/planlagt/` og emoji for glasuren.
- **Glasur** er råvarer i matbutikkene: rød, grønn og hvit, og **gull** som sjelden vare. Trykk på smultringen og velg glasur, så blir den en ny vare
  («Smultring med rød glasur» osv.). Én boks glaserer flere smultringer (forslag 6). Hjemmelaget følger med.
- **Fargene deler etterspørsel:** alle smultringene trekker fra samme kundestrøm. Glasur og gull gir høyere pris, ikke flere kunder.
- Prisforslag (kundene forventer): smultring ~25 kr, glasert ~39 kr, gull ~69 kr.
- **Strøssel** kommer etterpå og krever glasur.

### 12.10 Nye idéer (03.12.2026): lotteri-reveal, bakvegg og premier

Ingenting her er bestemt. Oversikten og rekkefølgen står i `VEIKART.md`. Julekaffe og julete står i VAREPLAN (☕ Drikke).

**Lotteriet: «Trekk vinner» med spinner og konfetti**

- I dag trekkes tallene på serveren kl. 18 (`runLotto` i `server/game.ts`), og resultatet står med en gang i Lotteri-appen, hendelsesloggen og avisa.
- Ønsket: en knapp **«🎲 Trekk vinner»** i Lotteri-appen. Masse tilfeldige tall spinner rundt, og de tre tallene låser seg ett og ett. Loddene dine lyser opp når de treffer.
- **Feiringen etter premien:**
  - **Jackpot (1. premie):** konfetti over hele skjermen, ikke bare telefonen, og en stor tekst med beløpet.
  - **Andrepremie:** litt konfetti inne i telefonen og «+250 kr».
  - **Tredjepremie:** et stempel «Gratis lodd!» på loddet, uten konfetti.
  - **Ingen premie:** tallene blir stående, og et lite «Bedre lykke neste gang».
- **✅ Bygd 03.12.2026** (`revealLotto` i `server/game.ts`, `lottoReveal` og `confetti` i `client/main.ts`, tabellen `lotto_reveals`):
  - Trekningen skjer fortsatt på serveren kl. 18, likt for alle, så ingen kan trekke på nytt. Knappen spiller bare av den trekningen som allerede har skjedd. Pengene og gratisloddene kommer kl. 18 som før, så den som er borte, taper ingenting.
  - **Hendelsesloggen** sier bare at lotteriet er trukket og hvor stor potten var, uten tall og vinnere. Den som har lodd, får «Trekningen er klar! Åpne Lotteri-appen og trykk ‹Trekk vinner›». Resultatet kommer i loggen når du har trukket.
  - **Jackpot** kunngjøres for hele markedet i det vinneren trykker «Trekk vinner».
  - **Har du lodd du ikke har trukket**, skjuler både appen og avisa tall og vinnere for deg, og viser knappen i stedet. Appikonet viser hvor mange trekninger som venter. Den som ikke hadde lodd, ser resultatet som før.
  - **Knappen** står til du har trykket. Trekninger fra før knappen fantes, regnes som trukket.
  - **Banken** viser bare saldoen, ikke transaksjonene, så den røper bare at pengene har økt.
  - Grafikk er bestilt (GRAFIKK.md, «Lotteri-reveal»). Til den er klar, brukes CSS og tegnede firkanter som konfetti.

**Bakvegg i boden**

En vegg man kan kjøpe til boden, med hyller oppå. Den fyller bare bodrammen og ligger som et lag bak boden, så kundene ser den gjennom boden fra forsiden.

- **Knapp:** egen knapp under «Se boden din slik kundene ser den» (`front-toggle` i `client/main.ts`).
- **Kjøp i to steg:**
  1. Selve bakveggen må kjøpes.
  2. Hylleseksjonene må kjøpes hver for seg.
- **Pris etter gate (bestemt 04.12.2026):** billigst i bakgata, dyrest i hovedgata.
  - **Selve veggen:** 3 000 kr i bakgata, 5 000 i sidegata og 10 000 i hovedgata.
  - **Hyllene:** første hylle koster 3 000 / 6 000 / 12 000 kr, og hver neste koster 1,5 ganger så mye som den forrige (rundet til nærmeste 50 kr). I bakgata: 3 000, 4 500, 6 750, 10 150 … og den niende 76 900. Alle ni koster rundt 228 000 kr i bakgata. Prisene er satt høyt fordi flere hadde nær 100 000 kr i omsetning allerede 3. desember.
- **To seksjoner:**
  - **Øverst** (det som synes over boden): hyller for premier (se under). De er ferdig montert og kan ikke brukes til noe annet.
  - **Nederst:** hyller for bokser, esker, poser eller råvaremaskiner. Høyst 3 hyller i høyden, og hver hylle er 4 ruter høy (avklart 03.12.2026). Alt i spillet er høyst 4 ruter høyt (kjelen og plastkassa er 4×4).
- **Bredden** er den samme som fronten av boden (avklart 03.12.2026). Bordet er alt ulikt per gate (`STALL_AREA` i `shared/items.ts`): 31 ruter i hovedgata, 27 i sidegata og 23 i bakgata.
- **Tre seksjoner overalt (bestemt 04.12.2026):** 10 ruter brede i hovedgata, 9 i sidegata og 7 i bakgata. Med 3 hyller i hver blir det 9 hyller å kjøpe i alle gatene. Hyllene i en seksjon kjøpes nedenfra.
- **Premiehylla** øverst følger med veggen (bestemt 04.12.2026).
- **Grafikken** lages i egne lag: veggen, premiehylla og hver hylle for seg, så bare de kjøpte hyllene tegnes (bestemt 04.12.2026).
- **Samsvar og avhengigheter:**
  - **12.3 Bodtyper:** bordet har alt ulik bredde per gate, så bakveggen trenger ikke vente på resten av 12.3.
  - **Leie av lager (12.9)** gir også mer plass. Én av dem bør bli billigere per rute, eller lageret droppes.
  - **Grafikk:** bakveggen og hyllene trengs som egne lag i bodrammen. Den nye scenelayouten trengs ikke.
- **Avklart 03.12.2026:**
  - **Maskiner på hylla** får strøm fra grenuttaket i boden, som de andre maskinene.
  - **Snokere** kan ta ting fra bakveggen.
  - **Tilsynsmannen** ser luguberte ting på bakveggen. Bakveggen er altså et dårlig gjemmested.
  - **Bakveggen hører til boden.** Den blir stående når man flytter eller selger boden. Selger man boden med innholdet, blir hyllene og det som står på dem, med på kjøpet.
  - **Premiene hører til spilleren**, ikke boden. De står i alle bodene spilleren har bakvegg i. Selger man en bod, forsvinner premiene fra den.
  - **Kundene** kjøper ikke fra bakveggen, bare det som står på bordet (som før). Fra forsiden ser de gjennom boden, men bare premiene på den øverste delen. De nederste hyllene og det som står der, synes ikke.
- **✅ Del 1 bygd 04.12.2026** (`shared/wall.ts`, `buyWall`, `buyShelf` og `shelveItem` i `server/game.ts`, `wallPanel` i `client/main.ts`, kolonnen `stalls.wall`, stedet `wall` for gjenstander):
  - Knappen 🪵 under «Se fronten» åpner vinduet «Bakveggen». Der kjøpes veggen og hyllene, og hver kjøpte hylle er et rutenett. Esker, kasser, poser, safer og maskiner kan dras dit, men ikke løse varer, apparater eller bilen. En ting må stå helt på én hylle.
  - Vinduet til en eske, kasse eller maskin har knappen **⬆️ Til hylla** (første ledige plass, nederste hylle først) eller **⬇️ Under disken** hvis den står på veggen.
  - Varemenyen («Legg i …») og «legg alt på bordet» regner esker og maskiner på veggen som en del av boden.
  - Snokere ser raden «På bakveggen» og kan ta med det som står der, eller dra det ned under disken. Tilsynsmannen finner luguberte ting der som overalt ellers.
  - Premiehylla vises øverst i vinduet. Premiene kommer i del 2.
  - **Ikke bygd ennå:** veggen bak boden på scenen (fra forsiden og bak disken). Den kommer med grafikken, se GRAFIKK.md («Bakveggen»).

**Tapet på bakveggen (✅ bygd 04.12.2026, grafikken er i bruk)**

- **Kjøpes i Dekoringen** og kommer som en **tapetrull** i lageret, slik pynten kommer i en pakke. Trykk på rullen for å sette tapeten opp på bakveggen. Det krever at boden har bakvegg.
- **Seks motiver:** Klassisk jul, Grangrønn, Vintermagi, Pepperkakejul, Norsk jul og Julenatt.
- **Lagene:** vegg → tapet → hyller og premiehylle. Tapeten synes forfra gjennom boden, bak premiehylla.
- Grafikk: GRAFIKK.md («Tapet til bakveggen»): en sømløs flis, en rull og et ikon per motiv, masker til scenen og to knapper.
- **Avklart 04.12.2026:**
  - **Bytte:** setter du opp ny tapet, får du den gamle tilbake som rull i lageret. Du trenger ikke fjerne den først.
  - **Fjerne tapet:** bestilles hos **Fyren bak containeren** og gjelder boden du står i når du bestiller. Han gjør det med en gang, uansett tid på døgnet. *Forslag:* han tar 200 kr kontant, og rullen kommer tilbake i lageret som ved bytte.
  - **Virkning:** bare pynt i første omgang.
  - **Pris:** 499–999 kr per rull.
  - **Eksklusive tapeter** kan bare vinnes, sammen med en premie (se under).
- **Bygd 04.12.2026** (`shared/wallpaper.ts`):
  - Seks ruller i Dekoringen (egen seksjon nederst): Klassisk jul 499, Grangrønn 599, Vintermagi 699, Pepperkakejul 799, Norsk jul 899 og Julenatt 999 kr. Rullen er 2×4 ruter og kommer i pappkartongen.
  - Trykk på rullen åpner et kort med «Sett opp tapeten». Krever bakvegg. Den gamle tapeten kommer tilbake som rull under disken (eller ved boden når det er fullt).
  - Fyren river den ned i Meldinger for 200 kr kontant, med en gang. Rullen kommer tilbake.
  - Tapeten lagres i bakveggen (`stalls.wall`, feltet `tapet`) og følger boden når den selges.
  - Synes i vinduet «Bakveggen» (mellom veggen og hyllene) og forfra gjennom boden (scenelaget `bakvegg/scene-*.png`, så tapeten med masken, så premiene).
  - Gulltapet, Lykketapet og Nattapet kommer som rull sammen med premien.

**Premier (vandrepokaler)**

Premiene står på premiehylla øverst på bakveggen, som følger med veggen.

- **Forslag til premier:**

| Premie | Hvem får den | Data finnes? |
|---|---|---|
| Dagens beste omsetning | Høyest i dag på topplisten, flyttes ved midnatt | Ja (topplisten) |
| Sesongens beste omsetning | Høyest hele sesongen, flyttes med en gang | Ja (topplisten) |
| Lotterivinneren | Vant jackpot (eller andrepremie) i forrige trekning. Flere kan ha den samtidig hvis de delte potten, fram til neste trekning. Den vises først når vinneren har åpnet Lotteri-appen | Ja (lotteriet) |
| Mest luguberte salg | Mest solgt av luguberte varer | Må telles |
| Flest fullførte historier | Flest stamkundehistorier | Trolig |
| Beste omdømme | Høyest omdømme | Ja |

- **Det luguberte trofeet røper hvem som selger lugubert**, og det kolliderer med det skjulte (avsnitt 8). Forslag: det vises bare om natta, eller bare for dem med tilgang til svartebørsen, og Tilsynsmannen kan ikke bruke det som bevis. Han kan likevel komme oftere.
- **Avklart 03.12.2026:**
  - Premiene er **bare pynt**. De gir ikke omdømme eller kunder.
  - **Uten bakvegg får man ikke premier.** Premiene kommer derfor ikke før bakveggen (2027).
  - Leder en spiller uten bakvegg, **står premieplassen tom**. Premien går ikke videre til nestemann.
  - **Premiene forsvinner etter julaften.** Ingen beholder dem til vinnersiden eller neste sesong.
- **Avklart 04.12.2026:**
  - **Premiene er gjenstander** med eget ikon i lageret. Du setter dem selv på plassene på premiehylla.
  - **De kommer i en eske** (premieeske) når du har vunnet.
  - **Du beholder premien** selv om noen andre tar over førsteplassen. Premiene er altså ikke lenger vandrepokaler.
  - **Du kan ikke få to av samme premie.**
  - **Eksklusive tapeter** kan vinnes sammen med noen av premiene.
  - **Én bod om gangen:** premiene står i én bod. Premieeska kommer til boden du er i.
  - **Premiehylla har 6 plasser** til å begynne med.
  - **Eksklusiv tapet:** sesongens beste omsetning gir Gulltapet, jackpot i lotteriet gir Lykketapet og mest luguberte salg gir Nattapet.
  - **Uten bakvegg** kommer premieeska likevel, og premien kan settes opp når veggen er kjøpt. Dette erstatter «uten bakvegg får man ikke premier» og «plassen står tom» over.
- **✅ Bygd 04.12.2026 (del 2 av bakveggen)** (`shared/prizes.ts`, `PRIZE_ITEMS` og `PRIZE_BOX` i `shared/products.ts`, `awardPrize`, `dailyPrizes` og `nightPrize` i `server/game.ts`, tabellen `prizes`, stedet `prize`):

  | Premie | Får du når | Tapet |
  |---|---|---|
  | Dagens beste | Høyest omsetning i spilldøgnet (gjøres opp ved midnatt) | – |
  | Sesongens leder | Leder sesongen i omsetning ved midnatt | Gulltapet |
  | Folkets bod | Høyest omdømme i markedet ved midnatt | – |
  | Historieforteller | Har fullført 3 historier med stamkundene (sjekkes ved midnatt) | – |
  | Lotterivinner | Jackpot eller andrepremie, når du trykker «Trekk vinner» | Lykketapet |
  | Nattens konge | Mest luguberte salg i natt (kl. 21–08, gjøres opp kl. 08) | Nattapet |

  - Ved likt får alle premien. Premien gis bare når verdien er over null.
  - Premieeska kommer under disken i boden du er i, eller ved boden hvis det er fullt. Premien kan ikke kastes eller selges.
  - Premiehylla i vinduet «Bakveggen» har 6 plasser. Forfra ser kundene premiene gjennom boden, under taket.
  - Hele markedet får vite om premiene, unntatt Nattens konge.
  - De eksklusive tapetene kommer som rull sammen med premieeska (bygd 04.12.2026).
  - Snokere tar ikke premier fra premiehylla.

### 12.11 Ansatte (idé, 03.12.2026, mål 2027)

Bygger videre på 12.1 («Ubemannet bod og ansatte»). Ansatte er ute av desembertesten (TESTPLAN, «Bevisst utelatt»). Kilden er et innspill med et ansattkartotek i koselig pikselstil, og en blanding av Sims, Stardew Valley og tycoon. Forslagene er ikke regler.

**Hva en ansatt har:**

- **Ferdigheter (1–5 stjerner):** salg, småprat, kasse, matlaging, rydding og stresståling.
- **Personlighet:** én positiv og én negativ egenskap. Eksempler: *Kaffedrevet* (+15 % arbeidsfart etter pause), *Godt humør* (+5 humør til kollegaene), *Konkurranseinstinkt* (raskere når hun er best i boden).
- **Behov:** mat, kaffe, hvile, varme og sosial kontakt.
- **Lønn:** dagslønn, rundt 220–250 kr (må balanseres). Lønnskrav og forhandlinger.
- **Ansettelse:** sesongarbeider, fast eller tilkalling.
- **Utvikling:** ferdighetene blir bedre med erfaring.
- **Relasjoner:** venner, rivaler og sjalusi.

**Eksempler på kartotekkort:** Tora Krumkake (245 kr/dag, matlaging ★★★★★, salg ★★★★☆, kaffedrevet), Egil Bjelle (220 kr/dag, salg ★★★★☆, småprat ★★★☆☆, godt humør), Ronja Riskrem (235 kr/dag, matlaging ★★★★★, salg ★★☆☆☆, konkurranseinstinkt).

**Hvordan de passer inn i spillet:**

| Mekanikk | I spillet |
|---|---|
| Bemanning | Boden selger nesten som når du står der selv, også når du er logget ut (12.1). Mer enn Selvbetjent |
| Påfylling | Fyller bordet fra under disken (12.7) |
| Snoking | Vanskeligere å snoke i en bemannet bod (12.1). En sladrete ansatt kan lekke koden til safen |
| Det luguberte | Noen nekter å selge lugubert om natta. Andre har tvilsomme kontakter |
| Rekruttering | Andre boder kan lokke over de gode ansatte dine med høyere lønn |
| Sladder | Ansatte sprer rykter (Ryktebørsen i avisa) |
| Julekaffe | Ansatte med kaffebehov kan drikke julekaffen du lager selv |

**Drama:** hendelser med valg, for eksempel: «Tora har oppdaget at Ronja tjener mer per time. Hun krever lønnsøkning og nekter å steke flere krumkaker.» Valg: gi lønnsøkning, tilby ekstra kaffepause, eller avslå. Eller: «Naboboden tilbyr Tora 50 kr mer og ubegrenset kaffe. Samtidig vet hun hvor du egentlig kjøper den ‹lokalproduserte› honningen din.»

**Må passe med spillrytmen:** spillet skal tåle fravær. Hver hendelse må ha et standardsvar som skjer av seg selv hvis du ikke svarer innen en frist (for eksempel at hun stryker en dag, ikke at hun slutter). Behovene må være enkle, så ingen trenger å passe på de ansatte hver time.

**Forslag til trinn:**

1. **Grunnmuren:** et kartotek (app på telefonen) med noen få ansatte, dagslønn, bemanning og påfylling. To ferdigheter og én egenskap per ansatt.
2. **Hendelser og lønnskrav** med valg og standardsvar. Enkle behov (kaffe og varme).
3. **Det sosiale mellom spillerne:** rekruttering fra andre boder, lekkasjer og sladder, og at noen nekter det lyssky.
4. **Langtid:** erfaring, relasjoner mellom ansatte, forfremmelse til bodsjef, ansatte som kommer tilbake neste sesong, og sjeldne, legendariske sesongarbeidere.

**Grafikk:** portretter og kartotekkort i pikselstil (trepanel, varme farger, julepynt). Karakterene i 12.8 er laget med DiceBear, og ansatte kan bruke samme løsning til tegnet grafikk finnes.

**Åpne spørsmål:**

- Hvor mange ansatte per bod? Står den ansatte i boden, eller er det bare en verdi i regnskapet?
- Kan en ansatt stå i boden mens du selv er der (to i boden)?
- Hva skjer med de ansatte når du går konkurs?
- Kan ansatte finne opp nye varer eller oppskrifter?

## 13. Teknisk retning (foreløpig forslag)

Nettbasert flerspillerspill med én felles backend. Markedene er logiske instanser.

- **Klient:** Web, responsiv for mobil/desktop; 2D eller 2.5D-visning med delt bodtilstand.
- **Backend:** Spilltilstand, regler, tidsstyrte hendelser, handler og tilgangskontroll.
- **Database:** Spillere, markeder, bodplasser, varer, lager, priser, kontrakter, relasjoner, transaksjoner og hendelseslogg.
- **Realtime:** WebSocket eller lignende for livebesøk, handel, chat og markedsoppdateringer.
- **Asynkron drift:** Kølagte kommandoer/tidsstyrte jobber, slik at spillet utvikler seg også når spillere er offline.
- **Instansmodell:** `market_id` skiller markedene. Ingen grunn til å kreve én fysisk server per marked i starten.
- **Sikkerhet:** Backend er autoritativ for økonomi, lager, tid og transaksjoner. Klienten må ikke kunne bestemme egne saldoer eller lage varer.

Eksempel på sentrale objekter: `Player`, `Market`, `Stall`, `StallSlot`, `InventoryItem`, `ProductListing`, `Transaction`, `TradeOffer`, `Relationship`, `ReputationEvent`, `Incident`, `ScheduledAction`.

## 14. Åpne designbeslutninger

- Endelig spillnavn og grafisk stil: pixel art, håndtegnet 2D eller 2.5D?
- Klikkbart kart eller fysisk bevegelse med figur?
- ~~Hvor mange boder per instans (20, 30, 40, 60)?~~ Avklart: 120 plasser (24 i hovedgata, 48 i sidegata og 48 i bakgata) for 24 spillere, se 12.1.
- Skal kjøpere hovedsakelig være NPC-er, eller skal andre spillere kunne utgjøre en stor andel av salget?
- Hvor direkte skal livehandel være – chat, dialogvalg eller begge deler?
- Hvor realistisk skal økonomien være, og hvor mye skal være komisk forenklet?
- Hvordan håndteres nattens aktivitet for spillere som sover?
- Skal det finnes faste skjulte roller, bare hemmelige mål, eller ingen roller?
- Hvordan opprettes kontroller/inspeksjoner, og hvilke bevis kreves?
- Hvor lenge kan en inaktiv spiller beholde en attraktiv bod?
- Hva skjer når en spiller går konkurs før julaften?
- Kan man besøke andre markeder, eller skal hver instans være helt isolert i sesong 1?
- Skal man kunne spille utenfor desember i en trenings-/sandboxmodus?

## 15. Kort designmanifest

**Julemarked Simulator** skal ikke først og fremst være et spill om å selge flest mulig julelys. Det skal være et spill om hvordan et lite samfunn oppstår rundt et julemarked: samarbeid, misunnelse, kreativ handel, tillit, mistenksomhet og fullstendig absurde konflikter over trivielle ressurser.

**Det som skjer mellom bodene, er like viktig som det som skjer inne i dem.**

Og alt må være ferdig før julaften.
