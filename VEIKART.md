# Veikart – planen for planene

Lagt inn 03.12.2026. Én side som viser hvilke idéer som finnes, hvor detaljene står, hva de henger sammen med, og hva som bør gjøres først.

## Hvor ting står

| Dokument | Hva hører hjemme der | Hva hører ikke hjemme der |
|---|---|---|
| `VEIKART.md` (denne) | Lista over alle åpne idéer: status, mål, avhengigheter, rekkefølge | Selve reglene og tallene |
| `julemarked_simulator_konsept.md` | Visjonen og reglene per system (12.1, 12.2 …). Idéer, avklaringer og hva som er bygd | Enkeltvarer, grafikkprompter |
| `TESTPLAN.md` | Hva som er med i desembertesten, og hva som ikke er det | Detaljer (lenk til konseptet) |
| `VAREPLAN.md` | Nye varer, råvarer og oppskrifter | Store systemer |
| `VARELISTE.md` / `vareliste.html` | Lista over varene slik de er i koden | Planer |
| `GRAFIKK.md` | Grafikkbestillinger og prompter | Spillregler |
| `DRIFT.md` | Server, tunnel, sikkerhetskopi | – |

## Hvordan en idé går gjennom dokumentene

1. **Idé:** én linje i tabellen under, og et eget avsnitt i konseptet (12.x) med forslag og åpne spørsmål. Nye varer går i VAREPLAN.
2. **Avklart:** svarene skrives inn i avsnittet med dato («Bestemt 03.12.2026»). De åpne spørsmålene strykes eller flyttes.
3. **Grafikk:** bestillingen skrives i GRAFIKK.md, og avsnittet lenker dit.
4. **Bygd:** ✅ og dato i avsnittet og i tabellen under, med filene i koden. Er den med i desembertesten, føres den i TESTPLAN.

Én idé har bare ett hjem for detaljene. De andre dokumentene lenker dit.

## Alle åpne idéer

Status: 💡 idé · 🗣️ avklares · ✅ bygd. Størrelse: S (en kveld), M (noen kvelder), L (en uke+), XL (flere uker).

| Idé | Hjem | Status | Mål | Størrelse | Henger sammen med |
|---|---|---|---|---|---|
| Julekaffe og julete | VAREPLAN, ☕ Drikke | ✅ 03.12.2026 (grafikk i bruk) | Des 2026 | S | Kjelen, været (kaldt gir mer drikke), ansatte (kaffe) |
| Lotteri: «Trekk vinner» med spinner og konfetti | Konsept 12.10 | ✅ 03.12.2026 (grafikk bestilt) | Des 2026 | S–M | 12.2, hendelsesloggen, avisa |
| Premier (gjenstander i premieeske, bare pynt) | Konsept 12.10 | ✅ 04.12.2026 (grafikk bestilt) | Des 2026 (del 2 av bakveggen) | M | Krever bakvegg. Topplisten, lotteriet, det luguberte |
| Bakvegg med hyller | Konsept 12.10 | ✅ Del 1 04.12.2026 (grafikk bestilt) | Des 2026 | L | 12.3 bodtyper, fronten (samme bredde), leie av lager (12.9), strøm, snoking, Tilsynsmannen, ny grafikk |
| Tapet på bakveggen (Dekoringen, Fyren fjerner) | Konsept 12.10 | ✅ 04.12.2026 (grafikk i bruk) | Des 2026 | M | Bakveggen, Dekoringen, Fyren |
| Gaveeska og Stian Strev («Bedre før») | Konsept 12.4 | ✅ 06.12.2026 (grafikk i bruk) | Des 2026 | M | Premiene (premieeska), saks, antikke julekuler, historiene |
| Bestillingen ligger klar på disken (hentes uten at du er der) | Konsept 12.4 | 💡 | Des 2026 eller 2027 | M | Alle bestillinger, penn (navn), tyven, snoking, spillrytmen (morgen og kveld) |
| Ansatte | Konsept 12.11 | 💡 | 2027 | XL | 12.1, 12.5, 12.7, snoking, det luguberte, julekaffe |
| Plassere pynt selv | Konsept 12.9 | 🗣️ | Usikkert | M | Fronten, historiepynt |
| MF-appen | Konsept 12.9 | 🗣️ | Usikkert | M | Kundene |
| Brekkjern | Konsept 12.9 | 🗣️ | Usikkert | S–M | Alarm, finlandshette |
| Leie av lager | Konsept 12.9 | 🗣️ | Usikkert | M | Bakveggen (overlapper) |
| Nattavtale | TESTPLAN | 💡 | 2027 | M | Funnet.no |
| Flere boder, bodsalg, grense per gate | Konsept 12.1 | Delvis ✅ | 2027 | L | Lotteripotten (videresalgsskatt) |
| Bodtyper med ulik plass og strøm | Konsept 12.3 | 🗣️ | 2027 | L | Bakveggen, ny grafikk |
| Raskere spilltid og ukesleie | Konsept 12.7 | 🗣️ | 2027 | L | Nesten alt |

## Forslag til rekkefølge

**Resten av desember 2026** (testen går, så bare små ting som ikke krever ny bodgrafikk):

1. ✅ **Julekaffe og julete** (bygd 03.12.2026). To nye drikker i kjelen.
2. ✅ **Lotteri-reveal** (bygd 03.12.2026), klar til trekningen lørdag 5.12 kl. 18.
3. ✅ **Bakveggen, del 1** (bygd 04.12.2026): veggen, hyllene og flytting til og fra hyllene. Bordet var alt ulikt per gate, så den trengte ikke vente på 12.3. Grafikken er bestilt.
4. ✅ **Bakveggen, del 2: premiene** (bygd 04.12.2026). Seks premier på premiehylla.
5. ✅ **Tapet på bakveggen** (bygd 04.12.2026), med de eksklusive tapetene til premiene.
6. ✅ **Gaveeska og Stian Strev** (bygd 06.12.2026). Ny stamkunde og historie som gjenbruker premieeska.
7. 💡 **Bestillingen klar på disken** (12.4): kunden henter selv, så morgen- og kveldsspillere kan fullføre bestillinger.

**2027:**

1. **Bodtyper (12.3):** resten (strøm per gate).
2. **Ansatte**, trinn for trinn (se 12.11).

## Samsvar med det som står fra før (sjekket 03.12.2026)

- **Ansatte** er i dag «bevisst utelatt» fra testen (TESTPLAN) og beskrevet kort i 12.1. Den nye planen (12.11) bygger videre på 12.1 og bryter ikke med noe. Merk at 12.5 sier at ansatte ikke får kundedialog, og 12.7 at påfylling fra under disken kan være jobben deres.
- **Bakveggen** overlapper med **leie av lager** (12.9). Begge gir mer plass. Lageret bør da enten bli billigere per rute for store mengder, eller droppes.
- **Bakveggens bredde** er den samme som fronten, og bordet er alt ulikt per gate (31/27/23 ruter). Det som sto om at alle bodene har samme rutenett, var feil (rettet 04.12.2026).
- **Bakveggen er ny grafikk i et eget lag.** Det passer med regelen om at dynamiske ting skal være egne lag. Den er ikke den nye scenelayouten, som fortsatt venter.
- **Lotteriet** trekkes i dag på serveren kl. 18, og vinnerne står med en gang i hendelsesloggen og avisa. Knappen «Trekk vinner» må derfor vise en trekning som allerede har skjedd, og loggen må ikke røpe ditt eget resultat før du har trykket (se 12.10).
- **Premien for mest luguberte salg** røper hvem som selger lugubert. Det kolliderer med det skjulte (avsnitt 8) og med Tilsynsmannen (se 12.10).
- **Utdatert i TESTPLAN, rettet 03.12.2026:** Chat og Funnet.no sto som ikke bygd. Begge ble bygd 30.11.2026.
- **Utdatert i konseptet (12, «Senere utvidelser»):** julelotteriet og Funnet.no står fortsatt som senere utvidelser, men er bygd. Ikke rettet ennå.
- **Konseptet 12.9** er blitt langt, og det meste er bygd. Forslag: flytt de bygde delene (Funnet.no, chat, frityrgryta, framdriftslinja) til egne avsnitt 12.x, så 12.9 bare har idéer som venter.
