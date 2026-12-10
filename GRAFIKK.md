# Grafikk – stilguide og prompter (ChatGPT)

## Skrapelodd, runde 2: helhetlige loddkort med tittel – bestilling (10.12.2026) – grafikk klar og i bruk

Runde 1 ble små ikoner limt langs en ensfarget kant, uten helhet. Nå skal hvert lodd være **én samlet illustrasjon**:
en rik scene i loddets tema, mer «eskalert» og festlig enn før (dyrere lodd = mer prakt), men i samme stil som resten av
spillet: varm pikselstil, mørk kontur, lys fra øvre venstre. **Navnet på loddet er nå en del av grafikken**, tegnet som en
logo i scenen. Filene legges i `client/public/art/skrapelodd/` med **nye navn** (`<lodd>-kort.png`), så de gamle står til
de nye er klare. Når et kort er levert, legges loddets navn i `SCRATCH_TITLE_ART` i `client/main.ts`; da skjules
overskriften i koden.

**Bruk malen** `GFX_assets/planlagte/skrapelodd/mal-kort.png` (**1280×800**, vises i 800×500):
- **Øverst** (den gule stiplede rammen): **tittel-logoen** til venstre, og en liten «Tre like vinner!» til høyre.
  Teksten skal stå nøyaktig slik (store og små bokstaver, ingen andre ord).
- **Spillefeltet** (det lyse feltet i midten) dekkes helt av rutene og skrapehinnen. Det skal være **lyst og rolig**
  (kremhvitt eller svakt mønstret papir), men gjerne med en innrammet «billettkant» som hører til scenen rundt.
- **Nederst** står knappene og en kort tekst i koden: midten holdes rolig, men scenen kan gå helt ut i kantene og hjørnene.
- Scenen fyller **hele resten** av kortet: ingen ensfarget bakgrunn med løse figurer, men et sammenhengende bilde
  med dybde (forgrunn, bakgrunn, lys). Takket «perforert» ytterkant som et ekte lodd.

| Fil | Tittel (tegnes inn) | Scene og stemning |
|---|---|---|
| `nisse-kort.png` | **Nisseloddet** | Nisseverkstedet en snøkveld: nisser som pakker gaver, stabler med pakker, sukkerstenger og glødende vinduer. Rødt, hvitt og varmt gull. Logo i rødt og hvitt, med nisselue på N-en |
| `grossist-kort.png` | **Grossisten** | Varemottaket på et stort lager: høye reoler med kartonger, paller med melsekker og garnnøster, en truck og en varebil som rygger inn i porten. Brunt, kartong og varmt lampelys. Logo som sjablongmalt skrift på en pappeske |
| `julegull-kort.png` | **Julegull** | Et skattkammer: hauger med gullmynter og sedler, et lite juletre av gull, gnister og glans overalt. Mørkegrønt og blankt gull. Logo i skinnende gull med glimt |
| `modul-kort.png` | **Modulloddet** | Inne i en maskin: kretskortet som en by sett ovenfra, lysende kobberbaner, brikker som hus, tannhjul og små blinkende lys. Blått og kobber, litt neon. Logo som opplyst kretskortskrift |
| `maskin-kort.png` | **Maskinloddet** | Det dyreste loddet, mest prakt: en festpyntet utstillingshall der de fire maskinene (bakemaskin, strikkemaskin, dekormaskin og frityrgryte) står på hver sin pidestall i lyskasterlys, med gullstjerner og konfetti. Lilla og gull. Logo med lyspærer rundt, som et gammelt teaterskilt |

**Knappen «Kjøp ett til»** blir et ikon som de andre knappeikonene (`client/public/art/ikoner/`, samme stil som
`bestill.png` og `legg-ut.png`): `kjop-ett-til.png`, **128×128**, transparent, ingen tekst. Motiv: et nytt skrapelodd
litt på skrå med et hjørne skrapet bort, og en gullmynt med et lite pluss foran. Prisen skrives under i koden. Når den
er levert, legges `kjop-ett-til` i `READY_ICONS`.

**Bonussymbolene** (i bonusfeltet til høyre på loddet, vises i 72 px): **128×128**, transparent, ingen tekst, ett tydelig
motiv med tykk mørk kontur, samme stil som knappeikonene. Felles for alle lodd, så de må passe på alle fargene.
Filene heter `bonus-<navn>.png` i `client/public/art/skrapelodd/`. Når et symbol er levert, legges navnet i
`SCRATCH_BONUS_ART` i `client/main.ts`.

| Fil | Betyr | Motiv |
|---|---|---|
| `bonus-ingen.png` | Ingen bonus (vanligst) | Et stille, blekt snøfnugg. Skal se «tomt» ut, ikke som en gevinst |
| `bonus-gave.png` | Gave: premien står under | En rød gaveeske med gullsløyfe, litt glans |
| `bonus-x2.png` | Dobbel premie | Et stort «×2» i blank gull med rød kant (eneste unntak fra «ingen tekst») |
| `bonus-stjerne.png` | Modulen blir Utvidet | Én stor gullstjerne |
| `bonus-stjerne2.png` | Modulen blir Fullutstyrt | To gullstjerner, den ene litt foran den andre, mer glans |
| `bonus-kartonger.png` | Grossisten: to kartonger | To stablede pappesker med tape |
| `bonus-pall.png` | Grossisten: en hel pall | En trepall med fire kartonger stablet og plastet inn |

**Prompt (kortene):** «Pixel art scratch card, 1280×800, one cohesive detailed scene filling the whole card, festive and
lavish, warm limited palette, dark outline, light from upper left, perforated ticket edges. The title text "…" is drawn as
a logo in the top-left band, and a small "Tre like vinner!" top right, exactly as written. The rectangular center area
(see the attached template) is left plain and light, like a paper window in the ticket. Theme: …»

## Skrapelodd – bestilling (10.12.2026) – grafikk klar og i bruk

Fem skrapelodd i Lotteri-appen (`shared/skrapelodd.ts`). Loddet åpnes i et stort vindu, og spilleren skraper bort
en sølvhinne med musa. Til grafikken kommer, tegnes loddene med fargene sine og hinnen med en sølvgradient.
Stil som resten av spillet: varm pikselstil, mørk kontur, lys fra øvre venstre, **ingen lesbar tekst**
(navn, beløp og «Tre like vinner!» tegnes i koden). Filene legges i `client/public/art/skrapelodd/`.
Når de er levert, legges loddets navn i `SCRATCH_ART` og `SCRATCH_FOIL_ART = true` i `client/main.ts`.

**Loddkortene** (bakgrunnen i vinduet, **1280×800**, vises i 800×500). **Bruk malen**
`GFX_assets/planlagte/skrapelodd/mal.png` (målt fra spillet): det hvite spillefeltet dekkes helt av rutene og
skrapehinnen, og stripene med navn øverst og gevinsttekst og knapper nederst må være rolige, for der står tekst.
Motivet ligger i kanten rundt, og gjerne litt i hjørnene. Kanten gjerne med takkede «perforerte» kanter som et ekte lodd.

Sølvflakene som drysser når man skraper, tegnes i koden og trenger ingen grafikk.

| Fil | Lodd | Farge og motiv langs kantene |
|---|---|---|
| `nisse.png` | Nisseloddet (10 kr) | Rødt. Små nisser som titter fram fra kantene, nisseluer og sukkerstenger |
| `grossist.png` | Grossisten (20 kr) | Brunt som kartong. Pappesker, en sekk mel, garnnøster og en liten varebil nederst |
| `julegull.png` | Julegull (25 kr) | Mørkegrønt. Gullmynter som triller, sedler og en pengesekk med glans |
| `modul.png` | Modulloddet (40 kr) | Blått som et kretskort. Kobberbaner, tannhjul og små kretskort |
| `maskin.png` | Maskinloddet (75 kr) | Lilla. Bakemaskin, strikkemaskin, dekormaskin og frityrgryte som små silhuetter, med gullstjerner |

**Ikonene i listen** (**128×128**, transparent): et lite, litt skrått skrapelodd i loddets farge, med ett tydelig
motiv: `nisse-ikon.png` (nisselue), `grossist-ikon.png` (pappeske), `julegull-ikon.png` (gullmynt),
`modul-ikon.png` (kretskort), `maskin-ikon.png` (tannhjul). Et hjørne er skrapet bort, så sølvet synes.

**Skrapehinnen og mynten**
| Fil | Størrelse | Motiv |
|---|---|---|
| `hinne.png` | 128×128, **sømløs** (flislegges) | Matt sølv med svake snøfnugg og litt glans. Skal se ut som skrapelakk |
| `mynt.png` | 32×32, transparent | En gullmynt sett litt på skrå, brukt som musepeker mens man skraper. Midten er der man skraper |

**Prompt:** «Pixel art scratch card background, 1280×800, warm limited palette, dark outline, light from upper left,
perforated ticket edges, no text. The center area is left plain and light (it is covered by the game). Theme: …»

## Fire nye oppskriftshefter – bestilling (10.12.2026) – grafikk klar og i bruk

Klas Olsen selger nå seks oppskriftshefter (`shared/products.ts`). Julebakst og Juleheftet har omslag fra før,
de fire nye vises med emoji til omslagene kommer. Samme stil som `verktoy/julebakst.png` og `verktoy/julehefte.png`:
**128×128**, transparent PNG, et tynt stiftet hefte litt på skrå, varm pikselstil, mørk kontur, lys fra øvre venstre,
litt bøyd hjørne og et bokmerkebånd som stikker ut. **Ingen lesbar tekst.** Hvert hefte har sin egen omslagsfarge,
så de er lette å skille fra hverandre under disken (Julebakst er rød/hvit rutete, Juleheftet grønt).
Filene legges i `client/public/art/verktoy/`. Når de er levert, settes `image` på heftet i `TOOLS`.

| Fil | Hefte | Motiv |
|---|---|---|
| `strikkeboka.png` | Strikkeboka (strikkemaskinen) | Lyseblått omslag med et hvitt kryssmønster langs kanten (som en lusekofte). På forsiden et rødt garnnøste med to strikkepinner gjennom |
| `pyntebrevet.png` | Pyntebrevet (dekormaskinen) | Mørkeblått omslag med små gullstjerner. På forsiden en rød julekule med gullkant og et lite trehjerte ved siden av |
| `varm-drikke.png` | Varm drikke (kjelen) | Burgunderrødt omslag. På forsiden en dampende krus med gløgg, en kanelstang og en appelsinskive |
| `godteri-og-grot.png` | Godteri og grøt (kjelen) | Kremgult omslag med rødt kantbånd. På forsiden en liten grøtskål med en smørøye og en rosa marsipangris ved siden av |

**Prompt:** «Pixel art item icon, 128×128, transparent background, same style as the attached recipe booklets: a thin
stapled recipe booklet seen slightly from above at an angle, warm limited palette, dark outline, light from upper left,
one corner slightly bent, a ribbon bookmark sticking out, no readable text. Cover: …»

## Knappeikoner til Funnet.no og butikkene – bestilling (10.12.2026)

Knappene viser emoji (eller bare tekst) til ikonene kommer. Samme stil som de andre knappeikonene i
`client/public/art/ikoner/` (`i-eske.png`, `pa-bordet.png`, `til-hylla.png`): **128×128**, transparent bakgrunn,
ett tydelig motiv, tykk mørk kontur, ingen tekst. De vises i 20 px ved siden av teksten, så de må være lesbare i den størrelsen.
Når en fil er levert, legges navnet (uten .png) i `READY_ICONS` i `client/main.ts`.

| Fil | Knapp | Motiv |
|---|---|---|
| `til-boden.png` | «Til boden» (Funnet.no og toppen av butikksidene) | Bodfronten sett forfra med et lite rødt tak og en pil inn mot den |
| `legg-ut.png` | «Legg ut» og «Legg ut gratis» (selg på Funnet.no) | En rød prislapp med snor og et hull |
| `kjopsordre.png` | «Legg ut» under «Ny kjøpsordre» | En liten utklippstavle med et ark med linjer og en grønn hake |
| `bestill.png` | «Bestill» (Funnet Pluss, og hos Klas, Dekoringen og de andre butikkene) | En pappeske med en liten lastebil eller fartsstreker |

**Prompt:** «Pixel art button icon, 128×128, transparent background, same style as the attached icons: chunky dark
outline, warm limited palette, one clear object centered, no text. Motif: …»

## Åtte hemmelige glansbilder til – bestilling (10.12.2026) – grafikk klar og i bruk

Åtte nye bakerst i Glansboka (`SECRETS` i `shared/hemmelige.ts`, 33 til sammen). De vises med emoji til
bildene kommer. Samme krav som de 25 første (se «Hemmelige glansbilder» under): **64×64**, transparent
bakgrunn, ett tydelig motiv i midten, lesbart i 52 px og som silhuett, ingen tekst, tall eller logoer.
Filene legges i `client/public/art/glansbok/hemmelig/`. Når de er levert, settes `image` på bildet i `SECRETS`.

| Fil | Navn | Motiv |
|---|---|---|
| `powerbank.png` | Powerbanksjef | Batteri med en håndskrevet lapp teipet på, og et lite lyn |
| `lykkehjulet.png` | Lykkehjulet | Lotterikule (trommel) med et gyllent lodd som stikker ut |
| `nattevakt.png` | Nattevakt | Rød, blinkende alarmlampe med lysstråler |
| `kransekake.png` | Kransekakemester | Liten kransekake med norsk flagg på toppen |
| `sondagstur.png` | Søndagstur | Liten, gammel bil sett fra siden, med en handlepose på taket |
| `svartebors.png` | Svartebørshaien | Haifinne som stikker opp av en søppelkasse |
| `stromtyv.png` | Strømtyv | Sikringsboks med en ledning som går rundt måleren, og en liten gnist |
| `kodeknekker.png` | Kodeknekker | Liten safe med døra på gløtt og et stetoskop |

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(glansbok/hemmelig/*.png): same pixel size, dark outline, warm Christmas palette, light from the upper left.
Transparent background. No readable text, numbers or logos (the flag on the kransekake is fine).
Canvas: 64×64, one clear object centered, readable at 52 px and recognisable as a silhouette.
Make: <motiv fra tabellen, på engelsk>.
```

**Kontroll:** alle åtte i Glansboka ved siden av de 25 første, både som bilde og som silhuett.

## Hemmelige glansbilder – grafikk klar og i bruk (10.12.2026)

25 hemmelige glansbilder bakerst i Glansboka (`SECRETS` i `shared/hemmelige.ts`). **✅ Alle 25 er levert og koblet inn** (sett i Glansboka 10.12.2026). Emojien er bare reserve hvis et bilde mangler. Før det ble de vist med emoji til
bildene kommer. Når et bilde er levert, settes `image: '/art/glansbok/hemmelig/<fil>.png'` på bildet i
`SECRETS`. Silhuetten (bildet du mangler) lages i koden med et filter, så den trengs ikke.

**Alle:** 64×64, transparent bakgrunn, ett tydelig motiv i midten, lesbart i 52 px. Samme stil som varebildene
(`goods/`): mørk kontur, varm julepalett, lys fra øvre venstre. Ingen tekst, tall eller logoer, heller ikke
butikknavn: KIWI, REMA og Extra skilles bare med fargen på posen. Motivet bør være tydelig også som silhuett.

| Fil | Navn | Motiv |
|---|---|---|
| `kiwi.png` | KIWI-kortet | Grønn handlepose med et kundekort som stikker opp |
| `rema.png` | Fast kunde på REMA | Blå handlepose med kvittering som henger ut |
| `extra.png` | Litt Extra | Rød handlepose med gul stripe |
| `klas.png` | Klas sin bestekunde | Skiftenøkkel og skrutrekker i kryss foran en pappeske |
| `dekoringen.png` | Pyntefeber | Stor rød sløyfe med gullkant |
| `poseberget.png` | Poseberget | En stabel med handleposer i grønt, blått og rødt |
| `pakkesel.png` | Pakkesel | Overfylt ryggsekk med ting som stikker ut |
| `funnet.png` | Funnet-gründer | Prislapp med snor, festet til en liten pappeske |
| `bokorm.png` | Bokormen | Oppslått bok med en liten, glad orm med briller |
| `avisleser.png` | Avisleseren | Sammenbrettet avis med en kaffekopp |
| `svidd.png` | Svidd igjen | Svart, rykende klump i en liten kjele |
| `kjokkensjef.png` | Kjøkkensjef | Hvit kokkelue med en sleiv |
| `samlebaand.png` | Samlebånd | Tre tannhjul som griper i hverandre |
| `juleglans.png` | Juleglans | Glitrende julekule med stjernegnist |
| `lysfest.png` | Lysfest | Lyslenke med varme pærer i en bue |
| `laerling.png` | Lærling | Rullet pergament med rødt bånd |
| `forteller.png` | Fortellerens venn | Stabel med tre gamle bøker og et lys |
| `bestemor.png` | Bestemors favoritt | Oppskriftslapp med et lite hjerte og en strikkepinne |
| `julestemning.png` | Julestemning | To musikknoter med en kristtornkvist |
| `bandsalat.png` | Båndsalat | Kassett med floket bånd som velter ut |
| `nokkelsmed.png` | Nøkkelsmed | Tre nøkler på en ring, en av dem blank og ny |
| `usynlig.png` | Usynlig | Svart finlandshette med øyehull |
| `kjent_ansikt.png` | Kjent ansikt | Utklippstavle med et stempel og en blyant |
| `i_morket.png` | I mørket | Stearinlys som brenner i mørket, med en sikring ved siden av |
| `madrass.png` | Madrassmillionær | Madrass med sedler som stikker ut under kanten |

Filene legges i `client/public/art/glansbok/hemmelig/`.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(goods/*.png, glansbok/merke-lage.png): same pixel size, dark outline, warm Christmas palette, light from the
upper left. Transparent background. No readable text, numbers or logos. Canvas: 64×64, one clear object
centered, readable at 52 px and recognisable as a silhouette. Make: <motiv fra tabellen, på engelsk>.
```

**Kontroll:** alle 25 i Glansboka, både som bilde og som silhuett.

## Boombox med to kassettplasser – grafikk klar og i bruk (10.12.2026)

Ny maskin hos Klas Olsen: **Boombox** (`BOOMBOX` i `shared/products.ts`), 999 kr, **4×2 ruter** under disken.
Den tar to kassetter og bytter mellom dem hver time.

**✅ Ferdig:** B1–B5 under, alle 256×128. Bildet på boden velges etter hvilke plasser som har piratkassett
(venstre = x 0, høyre = x 1), ikke etter hvilken kassett som spiller akkurat nå.
Originaler og kontrollark: `GFX_assets/planlagte/boombox/`.

| # | Fil | Lerret | Motiv |
|---|---|---|---|
| B1 | `client/public/art/maskiner/boombox-av.png` | 256×128 (4×2 ruter) | Bred, klassisk dobbel kassett-boombox i grafitt og kremgrå plast, to runde høyttalere ytterst, **to kassettluker** side om side i midten, bærehåndtak i krom på toppen, kort teleskopantenne. Lukene er lukket og mørke |
| B2 | `boombox-pa.png` | 256×128 | Samme, men spiller: vanlig kassett (kremetikett, rød stripe) synlig bak glasset i **begge** lukene, små grønne lys og høyttalermembranene litt «ute» |
| B3 | `boombox-pa-piratkassett.png` | 256×128 | Som B2, men den venstre kassetten er piratkassetten (slitt etikett med teip og lite piratsymbol) |
| B4 | `boombox-pa-piratkassett-hoyre.png` | 256×128 | Som B2, men den høyre kassetten er piratkassetten |
| B5 | `boombox-pa-piratkassetter.png` | 256×128 | Som B2, men begge kassettene er piratkassetter |

Samme materialer, konturer og lys som `maskiner/kassettspiller-*.png`, så de to ser ut som samme merke.
Ingen tekst eller logoer.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(maskiner/kassettspiller-av.png, maskiner/kassettspiller-pa.png, goods/kassett.png, goods/piratkassett.png):
same pixel size, dark outline, graphite and cream-grey plastic, light from the upper left. Transparent background.
No readable text or logos. Canvas: 256×128, front view, filling the canvas.
Make: a wide classic double-cassette boombox with a round speaker at each end, two cassette doors side by side
in the middle, a chrome carry handle on top and a short telescopic antenna.
Three versions with identical framing: (1) off, doors closed and dark; (2) playing, a cream-label cassette with a
red stripe visible behind both doors, small green lights on; (3) playing, the left cassette is the worn pirate tape.
```

**Kontroll:** boomboxen i 4×2 under disken ved siden av kassettspilleren (2×1), og i 40 px i Klas Olsen-lista.

## Premien «Glanssamler» – grafikk klar (10.12.2026)

Den som fyller hele Glansboka, får premien **Glanssamler** (`premie_glanssamler` i `shared/products.ts`,
`glanssamler` i `shared/prizes.ts`). Den kommer i premieeska som de andre premiene og settes på premiehylla.
Premien og bildet er koblet inn.

| # | Fil | Lerret | Motiv |
|---|---|---|---|
| P9 | `client/public/art/premier/glanssamler.png` | 128×128 (2×2 ruter) | Det **lukkede grønne albumet** fra `telefon/app-glansbok.png` stående litt på skrå på en liten treplate, med **gullkant og en gullstjerne** på forsiden. To–tre glansbilder (en julekule, en pepperkake, en stjerne) med hvit kant stikker litt ut mellom bladene, og en liten rød rosett med gullbånd henger på hjørnet |

Samme stil og størrelse som P1–P6 i «Premiene og de eksklusive tapetene»: lesbar i 40 px, transparent bakgrunn,
og den må skilles fra `handbok/historieforteller.png` (også en bok): bruk grønt bind, rosett og glansbilder, ikke en
gammel brun bok.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(premier/dagens-beste.png, premier/historieforteller.png, telefon/app-glansbok.png): same pixel size, dark outline,
warm Christmas palette, light from the upper left. Transparent background. No readable text.
Canvas: 128×128. Make: a closed green sticker album with gold trim and a gold star on the cover, standing slightly
tilted on a small wooden base, with two or three white-bordered stickers (a bauble, a gingerbread heart, a star)
peeking out between the pages, and a small red rosette with gold ribbons hanging from one corner.
```

**Kontroll:** premien i 128 og 40 px ved siden av P1–P6 på premiehylla og i premieeska.

## Glansboka – grafikk klar (10.12.2026)

Ny app på telefonen: **Glansboka** (`shared/glansbok.ts`, `glansbokView` i `client/main.ts`). Boka har ett
glansbilde for hver vare, 85 i alt. Den åpnes som en oppslått bok midt på skjermen, med seks bilder per side,
kategorinavn øverst på hver side og bla-piler under. Lars sin skisse er forbildet: grønt bind, kremhvite sider,
rødt bokmerke og banner i rødt og gull. Grafikken er levert og koblet inn.

**Glansbildene trenger ingen egne tegninger.** Motivet er vareikonet fra `goods/`. Spillet legger hvit kant,
skygge og glans rundt det, og tegner en beige silhuett av samme ikon for bildene du mangler. Hvordan du fikk
bildet, vises med et lite **merke** i hjørnet av glansbildet: lage eller salg (M1–M2). Det er to merker
i stedet for to tegninger per vare.

Spillet skriver all tekst selv: tittelen «Glansboka», kategorinavnene, varenavnene, «6 / 10», «Ny!» og
sidetallene. **Ingen lesbar tekst i bildene.**

| # | Fil i `client/public/art/` | Lerret | Motiv | Brukes |
|---|---|---|---|---|
| B1 | `glansbok/bok.png` | 880×480 | **Oppslått album sett rett forfra**: grønt stoffbind (samme grønn som julegrønt i paletten) med smal gullkant, to kremhvite sider med svak papirstruktur og litt mørkere skygge inn mot ryggen i midten, gullbeslag i de fire ytre hjørnene og et **rødt bokmerkebånd** som henger ut nederst fra ryggen. Sidene skal være **tomme** (ingen ruter, ingen tekst). Innerste del av hver side (ca. 380×400) må være jevn nok til at tekst og bilder kan ligge oppå | Bakgrunnen bak de to sidene |
| B2 | `glansbok/banner.png` | 400×64 | Avlangt **banner** i dyp julerød med gullkant og mørk kontur, små gullornamenter (en stjerne eller et snøkrystall) helt ytterst på hver side. Midtfeltet tomt, **ingen tekst** (spillet skriver «Glansboka» og «6 av 85 bilder» oppå i kremhvitt) | Tittelen over boka |
| B3 | `glansbok/skillelinje.png` | 240×12 | Tynn **gullstrek** med en liten stjerne eller et lite snøkrystall i midten, som en trykt pyntelinje i et gammelt album | Under kategorinavnet øverst på hver side |
| B4 | `glansbok/plass.png` | 96×112 | **Trykt ramme** på papiret der et glansbilde skal limes inn: avrundet rektangel med tynn, stiplet linje i blek brun og små hjørnebuer, nesten ikke synlig. Ellers gjennomsiktig | Under hvert glansbilde og hver silhuett |
| K1 | `glansbok/pil.png` | 48×48 | **Bla-knapp** som en liten kremhvit papplapp med gullkant og mørk kontur, med en tykk, mørk **pil som peker mot høyre**. Spillet speilvender den for «forrige» | Neste/forrige oppslag |
| K2 | `glansbok/pil-trykket.png` | 48×48 | Samme knapp trykket ned: 2 px lavere, litt mørkere, uten glans | Mens knappen holdes nede |
| K3 | `glansbok/pil-av.png` | 48×48 | Samme knapp grå og falmet (første og siste oppslag) | Når du ikke kan bla lenger |
| K4 | `glansbok/lukk.png` | 40×40 | **Lukk-knapp**: samme kremhvite papplapp med gullkant som K1, med en tykk, mørkerød **X** | Lukk boka |
| K5 | `glansbok/lukk-trykket.png` | 40×40 | Samme trykket ned, som K2 | Mens knappen holdes nede |
| M1 | `glansbok/merke-lage.png` | 32×32 | Lite **rundt merke** som et klistremerke-segl med mørk kontur: **kobberkjele med en visp** (eller en tresleiv) på grønn bunn | Hjørnet av bilder du fikk ved å lage varen |
| M2 | `glansbok/merke-salg.png` | 32×32 | Samme form: **gullmynt med en liten stjerne** på rød bunn | Hjørnet av bilder du fikk ved å selge varen |
| N1 | `glansbok/ny.png` | 44×22 | Liten **gullfarget merkelapp**, litt skjev, med et lite hull og en snor til venstre. Tom, **ingen tekst** (spillet skriver «Ny!») | Nye bilder siden sist boka var åpen |
| A1 | `telefon/app-glansbok.png` | 128×128 | **App-ikon** i samme sett som de andre (`app-bank.png`, `app-toppliste.png`): samme kremfargede, avrundede firkant og hjørneform. Symbol: et **lukket grønt album** med gullhjørner, et gullsnøkrystall på forsiden og et rødt bokmerkebånd. Et lite glansbilde (en rød julekule med hvit kant) stikker ut mellom sidene | Appen på telefonen |
| H1 | `handbok/glansboka.png` | 64×64 | **Håndboksikon** i samme stil som de andre lappene (`handbok/samlere.png`): et lite oppslått album med én rød julekule-glansbilde med hvit kant og en liten glimtstjerne | Den hemmelige siden «Glansboka» i Håndboka |

M1 og M2 må ha **nøyaktig samme ytre form og størrelse**, så bare bunnfargen og symbolet skiller dem. De skal være
lesbare i 24 px. K1–K3 og K4–K5 må også ha nøyaktig samme ytre form innenfor hvert par.

Samme pikselstørrelse, palett og mørke kontur som resten av grensesnittet (`lotteri/knapp-trekk.png`,
`toppliste/banner.png`, app-ikonene). Lys fra øvre venstre. Transparent bakgrunn utenfor motivet.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(Lars's Glansboka sketch, lotteri/knapp-trekk.png, toppliste/banner.png, telefon/app-bank.png, handbok/samlere.png):
same pixel size, dark outline, warm Christmas palette (deep red, gold, pine green, cream paper, snow white),
light from the upper left. Transparent background outside the motif. No readable text.
Canvas: [W]×[H]. Make: [motiv].
```

**Kontroll:** boka i 880×480 med seks vareikoner per side oppå (glansbilder og silhuetter), banneret med tekst
oppå, merkene i 24 og 32 px på hjørnet av et glansbilde, pilene og krysset i alle tilstander på den mørkebrune
bakgrunnen i vinduet, og app-ikonet i 128, 64 og 32 px ved siden av de andre app-ikonene. Originaler,
beskrivelser og kontrollark legges i `GFX_assets/planlagte/glansboka/`.

**Koblet inn (10.12.2026):** `client/style.css` (`.glans-*`) og `glansbokView` i `client/main.ts`. Lage-merket står på bilder for varer fra kjelen eller en maskin, salgsmerket på resten. Det blir ingen innkjøpsbilder (avgjort 10.12.2026).

## Skinnhansker fra Fyren – grafikk klar og i bruk (09.12.2026)

Nytt verktøy hos Fyren bak containeren: **skinnhansker** (179 kr, 2×1 ruter). Tas på i bilspeilet som
finlandshetta. Har du dem på når du snoker, er det mindre sjanse for å legge igjen spor.
Verktøyet og håndboksiden «Skinnhansker» har egne bilder.

| Fil i `client/public/art/` | Lerret | Motiv |
|---|---|---|
| `verktoy/skinnhansker.png` | 256×128 (2×1 ruter), bunnfeste | Et par **tynne, svarte skinnhansker** som ligger flatt ved siden av hverandre, litt overlappende, med fingrene pekende samme vei. Blank skinn med et par lyse glanspunkter, synlige sømmer langs fingrene og en liten trykknapp ved håndleddet. Ser litt mistenkelige ut, som noe en innbruddstyv i en gammel film ville brukt |
| `handbok/skinnhansker.png` | 64×64 | Håndboksikon i samme stil som de andre lappene (`handbok/finlandshette.png`, `handbok/spor.png`): én svart skinnhanske som holder et lite **forstørrelsesglass med et fingeravtrykk som er strøket over** |

Samme pikselstørrelse, palett og mørke kontur som resten av verktøyene (`verktoy/lupe.png`, `verktoy/blank-nokkel.png`).
Transparent bakgrunn, ingen skygge på bakken og ingen tekst.

Verktøybildet er koblet inn i `shared/products.ts`, og spillkopien er lagt inn. Håndboka henter ikonet fra den eksisterende bildestien.
Kontrollarket og originalene ligger i `GFX_assets/planlagte/skinnhansker/`.

```text
Make: SKINNHANSKER – a pair of thin black leather gloves lying flat side by side, slightly overlapping, fingers
pointing the same way. Glossy leather with a couple of light highlights, visible stitching along the fingers and
a small press stud at the wrist. A little suspicious, like something a burglar in an old film would wear.
Grid size: 2×1 cells (2 wide, 1 tall). No text, transparent background, no ground shadow.
```

```text
Make: HANDBOOK ICON SKINNHANSKER – 64×64 icon in the same style as the other handbook icons: a single black leather
glove holding a small magnifying glass; inside the lens a fingerprint crossed out. No text, transparent background.
```

## Innmatingsmodul – grafikk klar og i bruk (06.12.2026)

Ny maskinmodul: **innmatingsmodulen** henter råvarene til programmet fra under disken når råvarefeltet er tomt
(bake-, strikke-, dekormaskinen og frityrgryta). Den er motstykket til utmatingsmodulen.

| Fil i `client/public/art/moduler/` | Lerret | Motiv |
|---|---|---|
| `modul-innmating.png` | 256×256 (2×2) | Samme kretskort som de andre modulene i **Enkel**-grad (grønt kort, samme ramme og kontakt som `modul-utmating.png`). Symbolet er en **pil inn**: en liten trakt eller et inntak med en pil som peker *inn* i kortet, speilbildet av utmatingens pil ut |
| `modul-innmating-utvidet.png` | 256×256 | Samme i **Utvidet**-grad (blått kort, som `modul-utmating-utvidet.png`) |
| `modul-innmating-fullutstyrt.png` | 256×256 | Samme i **Fullutstyrt**-grad (lilla kort, som `modul-utmating-fullutstyrt.png`) |

Samme pikselstørrelse, palett og mørke kontur som de andre modulene. Transparent bakgrunn og ingen tekst.

De tre bildene er koblet til innmatingsmodulen i `shared/products.ts`, og de tre nedskalerte spillbildene er lagt inn.
Kontrollarket i `GFX_assets/planlagte/innmatingsmodul/` viser innmating og utmating i 128 og 40 px.

## Modulutvidelse, julespilledåse og powerbanker – grafikk klar og i bruk (06.12.2026)

De fem PNG-filene er levert og koblet til de eksisterende varene og modulutvidelsen.

- **Modulutvidelse** (Klas Olsen, 349 kr): en liten elektronikkboks som står rett inntil venstre eller høyre side av
  en maskin under disken og gir maskinen en modulplass til. Den har sin egen batteriplass.
- **Julespilledåse** (leketøy, lages i dekormaskinen av treemne, glassemne, glassmaling og et fulladet batteri).
- **Powerbank, Powerbank+ og Powerbank++**: et fulladet batteri som noen har skrevet «Powerbank» på med kulepenn.

| Fil i `client/public/art/` | Lerret | Motiv |
|---|---|---|
| `elektro/modulutvidelse.png` | 128×256 (1×2 ruter), bunnfeste | En **smal, stående elektronikkboks** i samme stil som maskinmodulene og sikringsboksen: mørkegrå/grønn metallkasse med skruer i hjørnene, en **kortplass** (en åpen spalte for et kretskort) på forsiden, en liten **batteriluke** nederst og en kort flatkabel med plugg som stikker ut på den ene siden (mot maskinen). Én liten grønn lysdiode. Generell, ikke knyttet til én maskin |
| `goods/julespilledase.png` | 256×256 (2×2 ruter), bunnfeste | En **hjemmelaget julespilledåse**: en liten treboks med malt rødt og grønt rosemønster, lokket oppe, og inni en **glasskuppel** med en bitte liten snødekt gran og en nisse på en dreieskive. En liten **messingsveiv** på siden. Skal se hjemmelaget og koselig ut, ikke som den antikke «Musikkboks med nisse» (`goods/musikkboks.png`) |
| `elektro/powerbank.png` | 128×128 | **Batteri** (`elektro/batteri.png`), men med ordet **POWERBANK** skrevet for hånd med blå kulepenn tvers over etiketten, litt skjevt. Ellers likt |
| `elektro/powerbank-pluss.png` | 128×128 | Samme på **Batteri+** (`elektro/batteri-pluss.png`) |
| `elektro/powerbank-pluss2.png` | 128×128 | Samme på **Batteri++** (`elektro/batteri-pluss2.png`) |

Unntak fra «ingen tekst»: powerbankene skal ha den håndskrevne teksten, i blått blekk som pennen (`verktoy/penn.png`).
Ellers samme pikselstørrelse, palett og mørke kontur som resten, transparent bakgrunn og ingen skygge på bakken.

Modulutvidelsen og julespilledåsa har egne nedskalerte spillbilder. Powerbankene bruker 128 px-bildene med
håndskrift. Bildestiene er oppdatert i `shared/products.ts`.

Kontrollarket viser utvidelsen ved siden av bakemaskinen, spilledåsa ved siden av den antikke musikkboksen og
alle tre powerbankene ved siden av batteriene. Det ligger sammen med originalene i
`GFX_assets/planlagte/modulutvidelse-spilledase-powerbank/`.

## Pyntepakkene «Flagg i snor» og «Strikket løper» som bunter – bestilling (06.12.2026)

**Problemet:** pakkebildene var flaggsnora og løperen snudd 90° (60×1160 og 110×1160). Varer på disken tegnes
med fast bredde og høyden fra bildet, så en pakke på disken ble en stang fra disken helt opp til taket.
Pakkene er nå **2×2** (var 2×6) i `shared/decor.ts`. Claude har tegnet midlertidige bunter som allerede ligger på
filene (commit `3522f56`). De skal erstattes av ordentlig grafikk.

| Fil i `client/public/art/bodfront/` | Lerret | Motiv |
|---|---|---|
| `d16-flagg-pakke.png` | 128×128, bunnfeste | En **bunt** med flaggsnor klar til salg: det gule, tvunnede tauet kveilet i en ryddig ring med en liten sløyfe, og noen små **norske papirflagg** (samme flagg som i `d16-flagg.png`) brettet og stablet sammen, med korsene godt synlige. Sett litt ovenfra og forfra, omtrent like bred som høy |
| `d15-strikket-loper-pakke.png` | 128×128, bunnfeste | En **sammenrullet strikket løper** som ligger på siden: en tykk, liggende rull med det samme lusekoftemønsteret og de samme fargene som i `d15-strikket-loper.png` (røde kanter med kremhvit sikksakk, beige midtfelt med røde åttebladsroser). Spiralen synes i høyre ende, og et tynt rødt bånd er knyttet rundt midten |

Samme pikselstørrelse (2×2-blokker i 128 px, som resten av pynten), palett og mørke kontur som resten.
Transparent bakgrunn, ingen skygge på bakken og ingen tekst. Flaggsnora og løperen på bodfronten
(`d16-flagg.png`, `d15-strikket-loper.png`) skal ikke endres.

**Ingen spillkopier og ingen kodeendringer:** 128 px er lite nok, så `tools/spillbilder.py` hopper over disse.
Kjører du skriptet likevel, lager det alle de andre kopiene på nytt med små forskjeller. Ta bare med endringene for
disse to filene. Bestillingen i maskinlesbar form ligger i `GFX_assets/planlagte/pakker-disk/bestilling.json`.

## Gaveeska og «Den femte kula» – grafikk klar (06.12.2026)

En tom premieeske kan få merkelappen klippet av med saks. Da blir den en **gaveeske** med fire plasser (alt kan ligge i den).
Stian Strev bestiller en slik eske til kjæresten sin (historien «Bedre før», `shared/stories.ts`). Fullfører du
historien, får du historiepynten **Den femte kula**. Gaveeska og historiepynten har nå egne bilder på
plassene under.

| Fil | Lerret | Motiv |
|---|---|---|
| `client/public/art/premier/gaveeske.png` | som `premieeske.png` | **Helt lik** premieeska (mørkerød kartong, gullbånd, lokket på), men **uten den hvite lappen**. Der lappen satt, kan det synes en svak, litt lysere flekk og en kort tråd der den var festet |
| `client/public/art/premier/gaveeske-apen.png` | som `premieeske-apen.png` | Samme eske med lokket av og silkepapir som stikker opp, også uten lapp |
| `client/public/art/bodfront/h13-strev-kule.png` | 120×220 (2×, vises 60×110) | **Én** stor antikk julekule som henger fra bjelken på et falmet rødt fløyelsbånd. Håndmalt glass i dempet gull og flaskegrønt, litt slitt forgylling og en liten skår i toppen. Den skal se gammel og dyr ut, ikke som de nye kulene i `d03-julekuler.png`. Opphenget treffer øvre bildekant midt på |

Samme pikselstørrelse, palett og mørk kontur som resten. Transparent bakgrunn. Eskene er kontrollert i 40 px:
premieeska *med* lapp og gaveeska *uten*.

Kontrollark og originaler ligger i `GFX_assets/planlagte/gaveeske-femte-kula/`. Spillbilder er oppdatert.

## Pynten som henger fra takbjelken – ny eksport levert (04.12.2026)

**Problemet:** pynten på plassene `bjelke-1` til `bjelke-5` ser strukket og uskarp ut, både på boden og i Dekoringen.
`tools/dekor-itemstil.py` presset originalene inn i omrisset til de gamle bildene, så forholdet mellom høyde og
bredde ble feil. Julekulene er for eksempel tegnet 1:2, men står i en ramme på 38×116 (1:3). Bildene er dessuten
bare 1×, men boden vises større enn 1536 px på de fleste skjermer.

**Bestilling:** lag de ti bildene på nytt fra originalene i `GFX_assets/planlagte/bodfront/ny-itemstil/originaler/`
(historiepynten fra sine egne originaler).

- **Behold forholdet** mellom høyde og bredde i originalen. Motivet skal ikke strekkes eller klemmes.
- **Lerret i 2×:** dobbel størrelse av det som står under. Spillet viser bildet i samme størrelse som før
  (`w`/`h` i `shared/decor.ts`), så 2× gir skarpere piksler uten å flytte noe. Får motivet ikke plass i lerretet
  med riktig forhold, gjør det smalere, ikke høyere.
- **Opphenget** (snora eller båndet) skal fortsatt treffe øvre bildekant midt på, som i dag.
- Samme pikselstørrelse og palett som resten av pynten, tydelig mørk kontur, transparent bakgrunn.

| Fil i `client/public/art/bodfront/` | Tidligere lerret | Nytt lerret (2×) | Motiv |
|---|---|---|---|
| `d03-julekuler.png` | 60×120 | 120×240 | Tre julekuler i snor (rød, grønn, gull) |
| `d04-pepperkakehjerter.png` | 50×110 | 100×220 | To pepperkakehjerter på rødt bånd |
| `d05-halmstjerne-1.png` | 50×100 | 100×200 | Liten halmstjerne på gullsnor |
| `d05-halmstjerne-2.png` | 50×100 | 100×200 | Mønstret halmstjerne |
| `d06-trehjerte.png` | 50×100 | 100×200 | Utskåret trehjerte med rød sløyfe |
| `d07-misteltein.png` | 70×90 | 140×180 | Misteltein med rød sløyfe |
| `d08-bjeller.png` | 40×90 | 80×180 | Messingbjeller i rødt bånd |
| `d09-adventsstjerne.png` + `d09b-adventsstjerne-lys.png` | 80×120 | 160×240 | Papirstjerne og lyslaget (samme lerret) |
| `h01-kvist-engel.png` | 60×110 | 120×220 | Fru Kvists heklede engel (historiepynt) |
| `h04-berg-hjerte.png` | 60×110 | 120×220 | Ungenes pepperkakehjerte (historiepynt) |

**Kontrollert:** Alle ti motivene er vist på Hovedgata i 100 og 150 %, og på kort etter Dekoringens bildestørrelse,
med grankransen som referanse. Opphengene treffer øvre bildekant midt på. Adventsstjernen og lyslaget bruker samme
160 × 240-lerret, og gløden ligger over stjernens sentrum. Spillbilder er oppdatert.

Kontrollark, hele bodbilder og eksportmål ligger i `GFX_assets/planlagte/bodfront/bjelke-2x/`.
Ny eksport kjøres med `py tools/dekor-bjelke.py --lever`.

## Premiene og de eksklusive tapetene – grafikk klar (04.12.2026)

Premiene (konseptet 12.10, «Premier») er **gjenstander** med eget ikon i lageret. De kommer i en **premieeske**,
og spilleren setter dem selv på plassene på **premiehylla** øverst på bakveggen. Der ser kundene dem gjennom boden.
Hver premie kan bare vinnes én gang, og man beholder den. Premieikonene og premieeska er koblet inn i spillet. Originaler,
beskrivelser og kontrollark ligger i `GFX_assets/planlagte/premier/`.

**Premiene** (128×128, 2×2 ruter, samme bilde i lageret og på hylla, transparent bakgrunn):

| # | Fil | Premie | Motiv |
|---|---|---|---|
| P1 | `client/public/art/premier/dagens-beste.png` | Dagens beste omsetning | Liten sølvpokal med en sol eller et «1»-merke uten tall: en enkel sirkel med stråler |
| P2 | `client/public/art/premier/sesongens-beste.png` | Sesongens beste omsetning | Stor gullpokal med to hanker, rød sløyfe og granbar rundt foten. Den gjeveste |
| P3 | `client/public/art/premier/lotterivinner.png` | Lotterivinneren | Glasskuppel med tre lotterikuler (som `lotteri/kule-treff.png`) på en treplate |
| P4 | `client/public/art/premier/nattens-konge.png` | Mest luguberte salg | Mørk, litt skummel pokal i sotsvart metall med en halvmåne og en finlandshette drapert over |
| P5 | `client/public/art/premier/historieforteller.png` | Flest fullførte historier | Oppslått, gammel bok med et gullbokmerke og en liten lykt ved siden av |
| P6 | `client/public/art/premier/beste-omdomme.png` | Beste omdømme | Rosett i rødt og gull med en stjerne i midten, på en liten holder |
| P7 | `client/public/art/premier/premieeske.png` | Premieeska (lageret) | Liten gavekartong i mørkerødt med gullbånd og en hvit lapp uten tekst. Lokket på |
| P8 | `client/public/art/premier/premieeske-apen.png` | Premieeska åpnet | Samme eske med lokket av og silkepapir som stikker opp |

Premiene må leses tydelig i 40 px og skilles fra vanlig pynt (`goods/julekule.png`, `bodfront/`).
P4 skal være morsom, ikke truende.

**Eksklusive tapeter** (som T1–T6 i «Tapet til bakveggen»: flis 256×256, rull 128×256 og ikon 128×128 per motiv):

| # | Id | Navn | Vinnes med | Motiv |
|---|---|---|---|---|
| T13 | `gull` | Gulltapet | Sesongens beste omsetning | Dyp vinrød bunn med et fint mønster av gullranker og små gullkroner. Skal se dyr ut |
| T14 | `lykke` | Lykketapet | Lotterivinneren | Mørk grønn bunn med små lotterikuler, firkløvere og gullstjerner spredt rundt |
| T15 | `natt` | Nattapet | Mest luguberte salg | Nesten svart, blålilla bunn med halvmåner, små øyne som kikker fram og et diskré kodemønster |

Rullene til T13–T15 får en liten gullkant på etiketten, så man ser at de er eksklusive.
Grafikken til de eksklusive tapetene er klar. Tapetene leveres i spillet når tapetfunksjonen er koblet inn (konseptet 12.10).

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(lotteri/kule-treff.png, goods/julekule.png, bodfront/d09-adventsstjerne.png): same pixel size, dark outline,
warm Christmas palette, light from the upper left. Transparent background. No readable text, no numbers.
Canvas: [W]×[H]. Make: [motiv].
```

**Kontroll:** de seks premiene på rad i 40 og 64 px på premiehylla (`bakvegg/premiehylle-*.png` når den finnes,
ellers mørkt tre), premieeska ved siden av pyntepakkene, og T13–T15 som 3×3 fliser. Spillbilder er oppdatert.

## Tapet til bakveggen – grafikk klar (04.12.2026)

Bakveggen (se «Bakveggen» under) kan få **tapet**, kjøpt i **Dekoringen**. Tapeten kommer som en **tapetrull** i
lageret, på samme måte som pynten kommer i en pakke. Trykker man på rullen, settes tapeten opp på bakveggen. Tapeten
ligger som et eget lag **mellom veggen og hyllene**: vegg → tapet → hyller og premiehylle. Den synes gjennom boden
forfra, bak premiehylla. Opplegget står i konseptet 12.10 («Tapet»). Grafikken er klar for innkobling. Originaler, beskrivelser og kontrollark ligger
i `GFX_assets/planlagte/tapet/`.

**Seks motiver** (fra skissen 04.12.2026):

| # | Id | Navn | Motiv |
|---|---|---|---|
| T1 | `klassisk` | Klassisk jul | Dyp julerød bunn med små gullprikker og noen få blinkende gullstjerner |
| T2 | `grangronn` | Grangrønn | Mørk grangrønn bunn med granbar, brune kongler og små hvite snøprikker |
| T3 | `vintermagi` | Vintermagi | Lys isblå bunn med hvite snøkrystaller i ulike størrelser |
| T4 | `pepperkake` | Pepperkakejul | Lys kremfarget bunn med pepperkaker: hus, hjerter, stjerner, mann, polkagris, med hvit glasur |
| T5 | `norsk` | Norsk jul | Lusekoftemønster i rødt og hvitt: border med juletrær, snøkrystaller og rosebånd i striper |
| T6 | `julenatt` | Julenatt | Nattblå bunn med gylne stjerner, noen store med stråler og mange små |

**For hvert motiv** (T1–T6) trengs tre filer:

| Fil | Størrelse | Hva |
|---|---|---|
| `client/public/art/tapet/<id>.png` | 256×256 | **Sømløs flis** som gjentas over hele veggen (4×4 ruter à 64 px). Må gå i ett i alle retninger uten synlige skjøter. Lite kontrast, så esker og maskiner på hyllene fortsatt synes godt |
| `client/public/art/tapet/<id>-rull.png` | 128×256 | **Tapetrull i lageret** (2×4 ruter, stående): en sammenrullet tapetrull med mønsteret synlig på utsiden og en liten papirbånd-etikett uten tekst. Samme rull i alle seks, bare med ulikt mønster |
| `client/public/art/tapet/<id>-ikon.png` | 128×128 | **Ikon i Dekoringen og varemenyen**: et kvadratisk utsnitt av mønsteret med avrundede hjørner og en lys kant, som en vareprøve |

**Til scenen** (tapeten forfra, gjennom boden):

| # | Fil | Størrelse | Hva |
|---|---|---|---|
| T7 | `client/public/art/tapet/maske-hovedgate.png` | 1536×1024 | Maske for åpningen i `bod/hovedgate-front.png`: hvitt der bakveggen synes gjennom boden, transparent ellers. Spillet legger flisa inn i masken |
| T8 | `client/public/art/tapet/maske-sidegate.png` | 1536×1024 | Samme for sidegata |
| T9 | `client/public/art/tapet/maske-bakgate.png` | 1536×1024 | Samme for bakgata |
| T10 | `client/public/art/tapet/skygge.png` | 256×256 | Svak, sømløs skygge og lysfall (mørkere i hjørnene og under premiehylla) som legges over tapeten, så den ser ut til å sitte på en vegg inne i boden. Transparent |

**Knapper:**

| # | Fil | Størrelse | Hva |
|---|---|---|---|
| T11 | `client/public/art/ikoner/tapet-opp.png` | 128×128 | Samme stil som `ikoner/i-eske.png`: en tapetrull som rulles ut med en liten pensel. «Sett opp tapeten» i vinduet til tapetrullen |
| T12 | `client/public/art/ikoner/tapet-fjern.png` | 128×128 | En sparkel som river en flik av tapet fra veggen, med en liten halvmåne (Fyren gjør det om natta) |

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(bod/hovedgate-front.png, bodfront/d15-strikket-loper-pakke.png, goods/julekule.png): same pixel size,
dark outline on objects (not on the seamless tiles), warm Christmas palette, light from the upper left.
Transparent background unless stated. No readable text.
Canvas: [W]×[H]. Make: [motiv]. Seamless tile: must repeat perfectly in both directions.
```

**Kontroll:** hver flis som 3×3 kopier (ingen synlige skjøter), på veggen i alle tre gatene med 1 og 9 hyller
og en plastkasse og kjelen på hyllene, rullene i 40 px ved siden av pynt-pakkene, og tapeten forfra gjennom
`bod/*-front.png` med masken. Spillbilder er oppdatert.

## Bakveggen: vegg, premiehylle og hyller – grafikk klar (04.12.2026)

Boden kan få en **bakvegg** (konseptet 12.10, `shared/wall.ts`, `wallPanel` i `client/main.ts`). Den kjøpes til boden.
Øverst står **premiehylla**, som følger med veggen og som kundene ser gjennom boden (premiene kommer senere).
Under den kan man kjøpe **hyller** i tre seksjoner, opptil tre hyller i hver. Hver hylle er 4 ruter høy, og der står
esker, kasser og maskiner. Seksjonene er 10 ruter brede i hovedgata, 9 i sidegata og 7 i bakgata.

**Alt er egne lag** (bestemt 04.12.2026): veggen, premiehylla og hver hylle for seg. Spillet tegner bare de hyllene
spilleren har kjøpt, oppå veggen. Grafikken er aktivert i vinduet med
`WALL_ART = true` i `client/main.ts`. Originaler, beskrivelser og kontrollark ligger i `GFX_assets/planlagte/bakvegg/`.

**I vinduet «Bakveggen»** (dette bruker koden nå)

| # | Fil | Størrelse | Motiv |
|---|---|---|---|
| W1 | `client/public/art/bakvegg/vegg-hovedgate.png` | 1984×768 (31×12 ruter à 64 px) | Bakvegg av stående, varme treplanker med mørke fuger. Ingen hyller, ingen tekst. Rolig flate, siden rutenettet tegnes over. Samme tre og farge som stolpene i `bod/hovedgate.png` |
| W2 | `client/public/art/bakvegg/vegg-sidegate.png` | 1728×768 (27×12) | Samme vegg, tre som i `bod/sidegate.png` |
| W3 | `client/public/art/bakvegg/vegg-bakgate.png` | 1472×768 (23×12) | Samme vegg, enklere og litt slitt, tre som i `bod/bakgate.png` |
| W4 | `client/public/art/bakvegg/hylle-10.png` | 640×256 (10×4) | Én hylle: ei tykk hyllehylle nederst (ca. 20 px) med to jernkonsoller, og ellers **transparent** over (der tingene står). Tegnes oppå veggen, nederst i hylla |
| W5 | `client/public/art/bakvegg/hylle-9.png` | 576×256 (9×4) | Samme hylle, 9 ruter bred |
| W6 | `client/public/art/bakvegg/hylle-7.png` | 448×256 (7×4) | Samme hylle, 7 ruter bred |
| W7 | `client/public/art/bakvegg/premiehylle-hovedgate.png` | 1984×224 | Premiehylla: ei pyntet hylle med granbar og en liten lyslenke langs kanten, tom oppå (premiene settes der senere). Transparent bakgrunn |
| W8 | `client/public/art/bakvegg/premiehylle-sidegate.png` | 1728×224 | Samme, sidegata |
| W9 | `client/public/art/bakvegg/premiehylle-bakgate.png` | 1472×224 | Samme, bakgata (enklere pynt) |
| W10 | `client/public/art/ikoner/bakvegg.png` | 128×128 | Rund knapp i samme stil som `ikoner/se-fronten.png`: en liten treplankevegg med to hyller og en eske på den ene. Brukes også i knappen «Kjøp bakvegg» |

**Knappene** (128×128, samme stil som `ikoner/under-disken.png`, `pa-bordet.png` og `i-eske.png` i eskevinduene, vises i 24–28 px)

| # | Fil | Motiv | Brukes |
|---|---|---|---|
| W14 | `client/public/art/ikoner/til-hylla.png` | En pappeske med en tydelig pil **opp** mot en hylleplate med konsoller | «Til hylla» i vinduet til en eske, kasse eller maskin under disken |
| W15 | `client/public/art/ikoner/fra-hylla.png` | Samme eske og hylle, men pila går **ned** fra hylla. Må ikke ligne `under-disken.png`, som betyr «tøm esken under disken» | «Under disken» når esken eller maskinen står på veggen |
| W16 | `client/public/art/ikoner/kjop-hylle.png` | Ei tom hylleplate med konsoller og et lite grønt pluss-tegn | «Hylle · pris» på den neste ledige hylleplassen |

W14 og W15 må være like, bare med motsatt pil. Kontroller dem i 24 px ved siden av de tre ikonene i eskevinduet.

**På scenen** (grafikken er levert, innkobling senere): veggen skal også ligge som et lag bak boden, så kundene ser
premiehylla gjennom åpningen mellom stolpene og under taket.

| # | Fil | Størrelse | Motiv |
|---|---|---|---|
| W11 | `client/public/art/bakvegg/scene-hovedgate.png` | 1536×1024 (samme lerret som `bod/hovedgate-front.png`) | Bakveggen og premiehylla slik de synes gjennom åpningen i boden forfra. Fyller bare innsiden av bodrammen. Alt utenfor er transparent |
| W12 | `client/public/art/bakvegg/scene-sidegate.png` | 1536×1024 | Samme for `bod/sidegate-front.png` |
| W13 | `client/public/art/bakvegg/scene-bakgate.png` | 1536×1024 | Samme for `bod/bakgate-front.png` |

W4–W6 må ha samme hylleplate og konsoller, bare ulik bredde. W1–W3 og W7–W9 må passe sammen i bredden.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(bod/hovedgate-front.png, bod/hovedgate.png and the item art in goods/): same pixel size, dark outline, warm
wood palette, light from the upper left. Transparent background unless stated. No readable text.
Canvas: [W]×[H]. Make: [motiv].
```

**Kontroll:** veggen med 1, 4 og 9 hyller oppå, og en plastkasse (4×4) og kjelen (4×4) på hylla, i alle tre gatene.
Scenelagene W11–W13 er kontrollert bak `bod/*-front.png`. Spillbilder er oppdatert.

## Lotteri-reveal: knapp, konfetti, stempel og trommel – grafikk klar og i bruk (03.12.2026)

Lotteri-appen har fått knappen **«🎲 Trekk vinner»** (konseptet 12.10, `lottoReveal` i `client/main.ts`). Den som har lodd,
ser ikke resultatet før hen trykker. Da åpner det seg et vindu midt på skjermen. Tre store lotterikuler spinner
gjennom tilfeldige tall og låser seg én og én. Loddene dine lyser opp der de treffer. Så kommer feiringen:

- **Jackpot:** pikselkonfetti over hele skjermen og et vindu som gløder i gull.
- **Andrepremie:** litt konfetti inne i vinduet.
- **Tredjepremie (gratis lodd):** et stempel slås i vinduet.
- **Ingen premie:** bare tekst.

Grafikken er slått på med REVEAL_ART i client/main.ts. Spillet legger knappeteksten og
«Gratis lodd!» til bildene. Konfettibitene vises i 16 × 16 px.
Kulene finnes fra før (`lotteri/kule.png`, `kule-treff.png`).

Originaler, beskrivelser og kontrollark ligger i `GFX_assets/planlagte/lotteri-reveal/`.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| L1 | `client/public/art/lotteri/knapp-trekk.png` | 240×64 | Bred, avlang knapp i julerødt med gullkant og mørk kontur, litt buet og blank i overkant. En liten lotterikule (som `kule-treff.png`) til venstre. Ellers tom midtflate, **ingen tekst** (spillet skriver «Trekk vinner» oppå med hvit tekst) | Knappen i appen og avisa |
| L2 | `client/public/art/lotteri/knapp-trekk-trykket.png` | 240×64 | Samme knapp trykket ned: 2–3 px lavere, mørkere rødt, ingen glans | Mens knappen holdes nede |
| L3 | `client/public/art/lotteri/konfetti.png` | 96×16 | Konfettiark: 12 små biter på 8×8 px i én rad, og under hver bit den samme biten vendt på kant (smalere) i rad to. Biter: røde, grønne, gull- og hvite papirstrimler og firkanter, en liten gullstjerne, et snøkrystall, en bitte liten gaveeske og en polkagrisbit. Transparent bakgrunn, ingen kontur på de minste bitene | Konfettien (tegnes i 16×16 px på skjermen) |
| L4 | `client/public/art/lotteri/stempel.png` | 96×96 | Rundt gummistempelavtrykk i rødt med ujevne, «blekkete» kanter og en stjerne eller et lite lodd i midten. Litt gjennomskinnelig blekk. **Ingen tekst** (spillet skriver «Gratis lodd!» under) | Tredjepremien |
| L5 | `client/public/art/lotteri/trommel.png` | 240×90 | To bilder side om side (120×90 hver): en lotteritrommel i messing og rødt på et lite stativ med sveiv, med gule og røde kuler inni. Rute 2 er samme trommel dreid en åttendedel rundt, med kulene flyttet | Øverst i vinduet. Veksler mens kulene spinner, og står stille etterpå |

L1 og L2 må ha nøyaktig samme ytre form. Bitene i L3 må stå midt i hver 8×8-rute, så de ikke hopper når de vender.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(lotteri/kule.png, lotteri/kule-treff.png, lotteri/banner.png and the app icon app-lotteri): same pixel size,
dark outline, warm Christmas palette (deep red, gold, pine green, snow white), light from the upper left.
Transparent background. No readable text.
Canvas: [W]×[H]. Make: [motiv].
```

**Kontroll:** knappen i 160×44 px på mørk telefonbakgrunn og på avispapir, konfettien i 16 px over mørk blå
bakgrunn, stempelet i 96 px over vinduet (mørk blå med gullkant), og trommelen i 120×90 med begge rutene.
Kontrollarket viser begge knappetilstandene, begge konfettiradene og de to trommelrutene. Spillbilder er oppdatert.

## Julekaffe og julete – grafikk klar og i bruk (03.12.2026)

To nye drikker fra kjelen og to nye råvarer fra matbutikkene. Alle fire har egne bilder
i spillet og varekatalogen. Opplegget står i `VAREPLAN.md` (☕ Drikke).

- **Julekaffe:** kjele på styrke 2 med 1 filterkaffe + 1 sirup + 1 fløte, gir 6 kopper.
- **Julete:** kjele på styrke 1 med 1 teposer + 1 sukker, gir 4 kopper.

Originaler, beskrivelser og kontrollark ligger i `GFX_assets/planlagte/julekaffe-julete/`.

**Varene** (128×128, som de andre i `goods/`, 2×2 ruter)

| # | Fil | Motiv | Brukes |
|---|---|---|---|
| D1 | `client/public/art/goods/julekaffe.png` | Kaffekopp med hank, mørk kaffe med en kremtopp av fløte og et lite drypp sirup, en kanelstang og litt damp. Rød kopp med hvite julemønstre (snøkrystaller), så den skiller seg fra kakaoen | Julekaffe |
| D2 | `client/public/art/goods/julete.png` | Glasskopp eller lys keramikkopp med gyllen-rød te, en tepose-snor med lapp hengende over kanten, en appelsinskive og litt damp. Grønn eller hvit kopp, så den skiller seg fra kaffen og kakaoen | Julete |

**Råvarene** (128×128, som de andre i `ravarer/`, 2×2 ruter)

| # | Fil | Motiv | Brukes |
|---|---|---|---|
| R1 | `client/public/art/ravarer/kaffe.png` | Vakuumpakket pose med filterkaffe, mørkebrun med en kremfarget etikett uten tekst og et par kaffebønner foran | Filterkaffe |
| R2 | `client/public/art/ravarer/te.png` | Liten pappeske med teposer, lokket åpent, to–tre teposer med snor og lapp synlige. Dempet grønn eske uten tekst | Teposer |

**Stil:** samme varme pikselstil som `goods/kakao.png` og `goods/eplemost-varm.png`, med mørk kontur, lys fra øvre venstre,
transparent bakgrunn og ingen tekst. De tre varme drikkene må kunne skilles fra hverandre i 40 px på bordet,
først og fremst på fargen på koppen. Kontrollarket viser alle drikkene i 40 px på lys og mørk bakgrunn.

**Lagt inn i spillet:** drikkene bruker standard bildesti og råvarene har egne bildestier i
`shared/products.ts`. Spillbilder, varelisten og HTML-katalogen er oppdatert.

## Brev fra Statistisk Lokal Byrå – grafikk klar (01.12.2026)

Levert til `client/public/art/verktoy/brev-slb.png` i 128 × 128 med transparent bakgrunn.
Originaler, beskrivelser, arbeidskopi i 256 px og kontrollark i 128/48 px ved siden av
notat og skjenkebevilling ligger i `GFX_assets/planlagte/brev-slb/`. Brevet har kjølig
papir, blått diagrammerke og et flatt rødt blekkstempel uten lesbar tekst. Varelisten
er oppdatert. `tools/spillbilder.py` er kjørt (208 laget, 80 allerede små nok,
0 mangler). Produktkoblingen er ikke endret.

Statistisk Lokal Byrå (konseptet 12.8, `shared/slb.ts`) sender et brev i postkassa når en spiller har svart feil: «På grunn av usanne opplysninger vil byrået ikke lenger besøke boden din.» Brevet er en gjenstand (2×2 ruter) som ligger i postkassa eller under disken. I dag låner det bildet av skjenkebevillingen.

- **Fil:** `client/public/art/verktoy/brev-slb.png`, **128 × 128 px** (som de andre dokumentene i `verktoy/`). Lages gjerne 256 × 256 og skaleres ned.
- **Motiv:** en åpnet, offisiell konvolutt med vindu, litt på skrå, med et brevark som stikker opp. Øverst på arket et lite blått logomerke (et søylediagram eller en tellestrek-rute). En rød «MOTTATT»-aktig stempelflekk uten lesbar tekst.
- Kjølig, byråkratisk palett: hvitt og lysegrått papir, blått logomerke, rødt stempel. Skal skille seg tydelig fra skjenkebevillingen (gult papir med segl).
- **Ingen lesbar tekst eller tall.** Linjer kan antydes med grå streker.
- Transparent bakgrunn, samme pikselstil og lysretning (oppe til venstre) som `notat.png` og `skjenkebevilling.png`. Myk skygge.
- Lever originaler og et kontrollark (i 128 px og 48 px ved siden av `notat.png` og `skjenkebevilling.png`) til `GFX_assets/planlagte/brev-slb/`.

**Lagt inn i spillet 01.12.2026:** `brev_slb` i `shared/products.ts` bruker `verktoy/brev-slb.png`.

## Varebil for pakker på vei – grafikk klar og i bruk (01.12.2026)

Ved boden står det i dag en liten svart pille med «🚚 1» når noe er på vei. Den skal byttes ut med en tegnet varebil.

- **Fil:** `client/public/art/ikoner/pakke-pa-vei.png`, **96 × 64 px** (lages gjerne 192 × 128 og skaleres ned).
- **Motiv:** en liten hvit/rød varebil sett litt fra siden, med en pappeske synlig i den åpne bakdøra. Fartsstriper bak den.
- Bilen vender mot høyre (mot boden). Spillet legger antallet i en liten rund merkelapp oppe til høyre, så **ingen tekst eller tall** i bildet.
- Transparent bakgrunn, samme pikselstil og lysretning (oppe til venstre) som posene og kartongene ved boden. Myk skygge under hjulene.
- Den skal leses tydelig på både dag- og nattbakgrunnen. Gi den en lys kontur (1–2 px) mot mørk himmel.
- Lever originaler og et kontrollark (på dag- og nattbakgrunn, i 96 × 64 og 48 × 32) til `GFX_assets/planlagte/pakke-pa-vei/`.

**Lagt inn i spillet 01.12.2026:** bildet erstatter «🚚»-pillen i `deliveriesView`, med antallet i en rød merkelapp oppe til høyre. Originaler og kontrollark ligger i `GFX_assets/planlagte/pakke-pa-vei/`.

## Håndboka: tre nye sideikoner – grafikk klar (30.11.2026)

Alle tre PNG-filer er levert til stiene under i 64 × 64 med transparent bakgrunn.
Originaler, beskrivelser, metadata og kontrollark ligger i `GFX_assets/planlagte/handbok-2/`.
Kontrollert i 24 px ved siden av de tidligere sideikonene. Varelisten og den samlede
håndbokoversikten er oppdatert. `tools/spillbilder.py` er kjørt (206 kopier, 80 allerede
små nok, 0 mangler). Spillkoden er ikke endret; filene følger det eksisterende bildeoppslaget.

Håndboka har fått tre nye sider (`shared/handbook.ts`). De nye ikonene er levert til det eksisterende bildeoppslaget (`onerror` i
`handbookPage` beholder emoji som reserve). Samme stil og regler som sideikonene i «Bodeierhåndboka» lenger ned (H4): 64 × 64, tydelig omriss
som leses i 24 px, varm pikselstil, mørk kontur, lys fra øvre venstre og ingen lesbar tekst. Lappen (svartebørsen)
har den mørkere, nattlige paletten som de andre lappene (H4.22–H4.30).

| # | Fil | Side | Motiv |
|---|---|---|---|
| H4.31 | `client/public/art/handbok/funnet.png` | Funnet.no – handel mellom bodene | Teipet pappkartong med en blå prislapp, og et lite forstørrelsesglass foran (samme motiv som `app-funnet.png`, forenklet) |
| H4.32 | `client/public/art/handbok/meldinger.png` | Meldinger og chat | To snakkebobler som overlapper, én blå og én hvit, med tre prikker i den hvite |
| H4.33 | `client/public/art/handbok/svartebors.png` | Svartebørsen (hemmelig lapp) | Mørk kartong i skygge med en blå lykt ved siden av, som Noras (h07). Skal se lyssky ut og skille seg tydelig fra H4.31 |

Til sammen 3 filer. Lever originaler og kontrollark (alle tre i 24 px ved siden av de andre sideikonene) til
`GFX_assets/planlagte/handbok-2/`.

**Når de er levert:** filnavnene er de samme som side-id-ene, så de vises av seg selv. Kjør `py tools/spillbilder.py`.

## Funnet.no og svartebørsen – grafikk klar (30.11.2026)

Alle ti PNG-filer er levert til stiene under i riktige størrelser. Originaler, beskrivelser,
metadata og kontrollark ligger i `GFX_assets/planlagte/funnet/`. Stor teipet kartong beholder
originalens lerret og alfalag. De små variantene har samme grunnlinje, og appikonene har
felles ytterform. Kontrollert i 64/32 px (apper), 40 px (teip) og på lys/mørk bakgrunn
(logoer og faner). Varelisten er oppdatert. `tools/spillbilder.py` er kjørt (205 kopier,
79 allerede små nok, 0 mangler). Markedssider og spillkoblinger er ikke bygd eller endret.

**Lagt inn i spillet 30.11.2026 (Funnet trinn 1):** teiprull, liten kartong, teipede kartonger (`TAPED_IMAGE` i `shared/funnet.ts`), `app-funnet.png` og `funnet-logo.png`. Svartebørsen (F6, F8) og `funnet-fane.png` venter på trinn 3.

Funnet.no er et marked mellom spillerne med ordrebok (konseptet 12.9). Svartebørsen er den mørke utgaven for nøkler og
luguberte varer, med tilgang hos Fyren. Varer som legges ut, må ligge i en **teipet kartong**. Det trengs teip,
teipede kartonger, en ny liten kartong, to app-ikoner og to logoer til markedssidene.

Lever originaler, prompter og kontrollark til `GFX_assets/planlagte/funnet/`.

**Gjenstander** – samme stil som `art/kartong.png` og verktøyene i `art/verktoy/`: varm pikselstil, mørk kontur,
lys fra øvre venstre, rett forfra og ingen lesbar tekst. 128 px per rute.

| # | Fil | Størrelse | Hva | Merknad |
|---|---|---|---|---|
| F1 | `client/public/art/verktoy/teiprull.png` | 128×128 | Brun pakketeip på rull, med en løs flik som henger litt ned og en liten tannet kant | Må leses i 40 px under disken. Skal ikke ligne sirup eller en ost |
| F2 | `client/public/art/kartong-teipet.png` | 384×384 | Samme pappkartong som `kartong.png`, lukket og teipet med en blank stripe over midten og ned langs sidene. En liten hvit Funnet-lapp med strekkode og blå kant er klistret på | Samme lerret, vinkel og plassering som `kartong.png`, så den kan byttes rett. Lappen har ingen lesbar tekst |
| F3 | `client/public/art/kartong-liten.png` | 256×256 | En mindre pappkartong (2×2 ruter), åpen og tom. Samme papp og stil som den store | Ny størrelse til små partier |
| F4 | `client/public/art/kartong-liten-teipet.png` | 256×256 | Samme lille kartong, teipet og med Funnet-lapp, som F2 | Samme lerret som F3 |

**App-ikoner** – samme sett som `art/telefon/app-*.png`: lys kremfarget, avrundet firkant med samme hjørneform og
mørk kontur, ett sentrert piktogram, ingen tekst. Gjennomsiktig utenfor ikonflaten. Kontroller dem i 64 og 32 px
ved siden av de andre.

| # | Fil | Størrelse | Symbol |
|---|---|---|---|
| F5 | `client/public/art/telefon/app-funnet.png` | 128×128 | En teipet pappkartong med en blå prislapp og et lite forstørrelsesglass foran |
| F6 | `client/public/art/telefon/app-svartebors.png` | 128×128 | Samme form, men **mørk**, nesten svart flate. En lukket kartong i skygge, med en blå lykt som Noras (h07) eller en hånd som holder en nøkkel. Skal skille seg tydelig fra F5 og se litt lyssky ut |

**Logoer** – ordbilder til toppen av markedssidene, i samme format som butikklogoene (`art/butikker/<id>-logo.png`
og `<id>-fane.png`). Parodi, ikke en kopi av en ekte annonseside.

| # | Fil | Størrelse | Hva |
|---|---|---|---|
| F7 | `client/public/art/butikker/funnet-logo.png` og `funnet-fane.png` | 480×120 og 160×40 | Ordbildet «Funnet.no» i en vennlig blå og hvit stil, med et lite forstørrelsesglass eller en kartong som i-prikk eller o |
| F8 | `client/public/art/butikker/svartebors-logo.png` og `svartebors-fane.png` | 480×120 og 160×40 | Ordbildet «Svartebørsen» i mørk grå og svart med en svak blå glød, som om det er skrevet med tusj på en container. Litt skjevt og skittent |

Til sammen 10 filer.

**Senere spillarbeid:** teip og kartonger kobles inn sammen med trinn 1 av Funnet. Ikonene og logoene kobles inn
med markedssidene (`appIcon('funnet')`, `appIcon('svartebors')` og `shopLogo`). Kjør `py tools/spillbilder.py`.

## Historiepynt og vare til nye historiefigurer – grafikk klar (29.11.2026)

Alle seks PNG-filer er levert til stiene under, med riktige størrelser og festekanter.
Originaler, beskrivelser, metadata og kontrollark ligger i `GFX_assets/planlagte/historiepynt-2/`.
Nye motiver er vist sammen med tidligere historiepynt på alle tre bodfrontene. Lucialyset har
fire lyspunkter justert til flammetuppene på samme 80 × 110-lerret som kransen. Hostesafta er
kontrollert i 40 px. Varelisten er oppdatert. `tools/spillbilder.py` er kjørt (200 kopier,
79 allerede små nok, 0 mangler). Nye historier og dekor-/produktkoblinger er ikke bygd i denne leveransen.

**Lagt inn i spillet 29.11.2026:** H10 (`brudepar_kort` i `shared/decor.ts`) sammen med historien til brudeparet, og H11 med lyslaget H11b (`lucia_krans`) sammen med Lucia-toget, og H12 og H12b (`vel_diplom`, `vel_pokal`) sammen med Kransekakekomiteen, og hostesafta (`goods/hostesaft.png`) sammen med Bestemor Gunn.

**Portrettet av brudeparet** er tegnet i koden i samme stil som DiceBear-figurene: to personer i ett portrett (`partner` i `shared/characters.ts`) og fire nye tilbehør i `shared/portrait.ts` (brudeslør med blomsterkrans, sløyfe, blomst på jakkeslaget og brudebukett). **Styrer Turid** (Lucia-toget) er tegnet på samme måte: refleksvest med navneskilt, og et mindre lucia-barn med lyskrone foran henne (`partner.scale`). **Fru Lund** (Kransekakekomiteen) har fått et formannskjede i gull med en kransekake i medaljongen. **Bestemor Gunn** har fått hårknute med strikkepinner og et rødt heklet sjal.

Fire nye historier er planlagt (konseptet 12.8, «Nye historiefigurer»): Bestemor Gunn, brudeparet, Lucia-toget og
Kransekakekomiteen. Portrettene lages med DiceBear i koden og trenger ingen bestilling. Det som trengs, er
historiepynten de gir og hostesafta til Bestemor Gunn.

**Historiepynt (H10–H12b):** samme stil, regler og prompt som «Historiepynt til bodfronten» lenger ned (H1–H8):
hjemmelaget eller personlig, liten gullstjerne eller gullbånd et sted på motivet, gjennomsiktig PNG, rett forfra,
uten skygge på bakken og uten lesbar tekst. Bruk H1–H8 i `client/public/art/bodfront/` som stilreferanse, i tillegg til
`d06-trehjerte.png` og `d13-krans-kongler.png`. (H9 er holdt av til en eventuell pynt fra Bestemor Gunn.)

| # | Fil | Hva | Plass | Størrelse | Feste | Merknad |
|---|---|---|---|---|---|---|
| H10 | `h10-brudepar-kort.png` | Takkekort fra brudeparet: et lite fotografi av et brudepar foran en høy kransekake, i kremhvit kortramme med gullkant, festet med en rød tegnestift | Sidepanel | 180×140 | Midtstilt | Brudeparet er små og enkle i bildet. Kransekaka med norske flagg skal synes. Ingen tekst |
| H11 | `h11-lucia-krans.png` | Luciakrans av grønt tyttebærlyng med fire hvite stearinlys, på en liten trefot | Bakken | 80×110 | Foten i nedre kant | Barnehagepreg: et rødt sløyfebånd og en papirstjerne festet til den |
| H11b | `h11b-lucia-krans-glod.png` | Gult lys fra de fire flammene | (samme) | 80×110 | Samme lerret som H11 | Eget lag, vises når det er mørkt (som `d25b`) |
| H12 | `h12-vel-diplom.png` | Innrammet diplom fra Velforeningen med rød segllakk og en tegnet kransekake øverst | Sidepanel | 180×150 | Midtstilt | Litt høytidelig og gammeldags. Ulesbare skrivestreker i stedet for tekst |
| H12b | `h12b-vel-pokal.png` | Liten vandrepokal i messing med en kransekake på toppen og et rødt bånd rundt hanken | Stolpe | 90×120 | Hengt i båndet i øvre kant | Hjemmesnekret, ikke sportspokal. Gullstjernen kan være på foten |

**Vare til Bestemor Gunn (V1):** samme stil som varene fra de hemmelige oppskriftene (se «Hemmelige oppskrifter»
lenger ned).

| # | Fil | Størrelse | Hva |
|---|---|---|---|
| V1 | `client/public/art/goods/hostesaft.png` | 128×128 | Brun medisinflaske med kork og håndskrevet papiretikett med et rødt kors, og en snor rundt halsen. Ser uskyldig ut, men væsken er litt for klar og gyllen. Ingen lesbar tekst |

Til sammen 6 filer: 4 motiver, 1 lyslag og 1 vare.

Lever originaler til `GFX_assets/planlagte/historiepynt-2/originaler/` og ferdige bilder til
`client/public/art/bodfront/` (H10–H12b) og `client/public/art/goods/` (V1). Lag gjerne et kontrollark med de nye
sammen med H1–H8 på en bodfront.

**Senere spillarbeid:** bygg historiene (`shared/stories.ts`, `shared/characters.ts`), sett `file` og `glow`
på historiepynten i `shared/decor.ts`, sett `image` på hostesafta og kjør `py tools/spillbilder.py`.

## Markedskart med 120 boder – valgt oppsett 1 med nye detaljer

Nyeste grafikkleveranse ligger i `GFX_assets/kart-120-boder-3x3-med-detaljer-v3/`, med butikkhusene under.
V4 er koblet inn i spillet (25.11.2026), bygget av `tools/kart-120-v4.py` fra v3: containeren med Fyren 40 %
mindre der det høyre lageret sto, villaen (Direktøren) dobbelt så stor, Fru Kvist og Line Berg i større
hjørnehus, Rolf Rask i Direktørens gamle hus (litt mindre), og Natt-Nora, Per Penn og Lille Emma (samme hus
som Rolf) 80 % større nede ved Leveringsveien. Rolf Rasks gamle hus og strøm/avfall øst er fjernet.
Det første, mer symmetriske kartoppsettet er beholdt, med samme 120 bodplasser
og fordeling 24/48/48. Nye husvarianter, bjørk, furu, gran, busker og benk/gjerde
brukes som miljødetaljer. Veikryssene har lokale åpninger i brøytekantene.
Samme 3 × 3 ruter, 4608 × 3072 samlet, og eget flyttbart lag for hver bod.
Zoomvisning og redigerbar OpenRaster-fil ligger i mappen.
Tidligere utgaver er beholdt i sine egne mapper.

**Lagt inn i spillet 25.11.2026:** `py tools/kart-til-spill.py` lager `client/public/art/kart/` (oversikt i
1/3 oppløsning + ni skarpe ruter, 2,5 MB i webp) og `shared/marketmap-slots.ts` fra v4-mappen. Kjør skriptet
på nytt når kartet endres. Husene på kartet har fått roller (`BUILDINGS` i `shared/marketmap.ts`):
butikkene under, juletreet, kirka, inngangen og åtte historiehus (der stamkundene med historier bor).
Garasjene venter.

## Juleheftet fra Klas Olsen – grafikk klar (29.11.2026)

Levert: `client/public/art/verktoy/julehefte.png`, transparent PNG i 128 × 128.
Original, beskrivelse, metadata og kontrollark ligger i `GFX_assets/planlagte/julehefte/`.
Kontrollert i 128 og 64 px mot Julebakst og Kundesalgsboka. Grønt omslag og pepperkakehus
skiller heftet tydelig fra det røde Julebakst-heftet. Varelisten er oppdatert og
`tools/spillbilder.py` er kjørt. Produktets `image`-felt og spillkoblingen er ikke endret.

Nytt oppskriftshefte hos Klas Olsen (`julehefte` i `shared/products.ts`, 599 kr, 2×2). Det kommer i butikken
15. desember og har alle oppskriftene historiene trenger: de sju småkakene til syv slag og pepperkakehuset
(`shared/julehefte.ts`). Det er for dem som ble med sent eller ikke rakk å skrive dem av fra avisa. Grafikken er nå klar for senere innkobling; foreløpig vises emojien 📗. Legg originaler og kontrollark i `GFX_assets/planlagte/julehefte/`.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| J1 | `client/public/art/verktoy/julehefte.png` | 128×128 | Et tynt, stiftet oppskriftshefte med grønt omslag og rød ryggstripe. På forsiden et lite pepperkakehus med hvit glasur og en kvist med to røde bær. Et hjørne er litt bøyd, og et rødt bokmerkebånd stikker ut nederst | Under disken, hos Klas Olsen og når heftet åpnes |

Samme stil som `julebakst.png`: varm pikselstil, mørk kontur, lys fra øvre venstre, ingen lesbar tekst.
Det må skilles tydelig fra Julebakst-heftet (som er rødt) i 64 px. Ved senere innkobling settes `image` på verktøyet.
Spillstørrelsene er allerede oppdatert med `py tools/spillbilder.py`.

## Frityrgryte, smultringer og glasur – grafikk klar (28.11.2026)

Alle 15 PNG-filer er levert til stiene under i de bestilte størrelsene. Originaler, beskrivelser,
metadata og kontrollark ligger i `GFX_assets/planlagte/frityrgryte/`. Maskinhuset er identisk i alle
tre tilstander. Smultringene har felles silhuett og brødskorpe; egne glasurlag ligger i `lag/`.
Glasurboksene har samme ytre silhuett. Varer og råvarer er kontrollert i 40 px. Innmatflatene
er tomme og heldekkende innenfor rammen. Varelisten er oppdatert. `tools/spillbilder.py` er kjørt
(192 kopier, 73 allerede små nok, 0 mangler). Spillkode og produkt-/maskinkoblinger er ikke endret.

Ny maskin: **frityrgryta** steker én porsjon om gangen (1 mel + 1 sukker gir 6 smultringer på 10 spillminutter).
Den fylles med **olje**, og én flaske holder til 5 porsjoner. Smultringene kan **glaseres**: trykk på smultringen,
velg en glasurboks (rød, grønn, hvit eller sjelden gull), så blir den en ny vare. Strøssel kommer senere og
bestilles da. Opplegget står i `julemarked_simulator_konsept.md`, 12.9 («Frityrgryte og smultringer»).

Tidligere grafikkforslag kan brukes som utgangspunkt: `GFX_assets/planlagte/originaler/frityrgryte.png`,
`smultringer.png` og `olje.png`, og tilstandene i `GFX_assets/planlagte/tilstander-originaler/`
(`frityrgryte-olje-pa.png`, `frityrgryte-steker.png`). Legg originaler, beskrivelser og kontrollark i
`GFX_assets/planlagte/frityrgryte/`.

**Maskinen**

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| F1 | `client/public/art/maskiner/frityrgryte.png` | 280×280 | Elektrisk frityrgryte på disken: rektangulært kar i børstet, varmgrå metall, grafittfargede håndtak, trådkurv hengt opp, hvit temperaturbryter. Kald, lokket av, ingen olje synlig | Under disken (3×3 ruter), avslått |
| F2 | `client/public/art/maskiner/frityrgryte-pa.png` | 280×280 | Samme gryte, slått på: gyllen olje i karet, liten rød lampe lyser, svak varmedis | På, men ingenting steker |
| F3 | `client/public/art/maskiner/frityrgryte-steker.png` | 280×280 | Samme gryte mens den steker: kurven senket, bobler og noen gyldne smultringer i oljen | Mens en porsjon steker |
| F4 | `client/public/art/innmat/frityrgryte-inn.png` | 512×512 | Ovenfra: røreskål eller deigbrett i lyst tre/metall, tom, med plass til mel og sukker. Rolig flate (rutenettet tegnes over) | Råvarefeltet i vinduet til gryta |
| F5 | `client/public/art/innmat/frityrgryte-ut.png` | 512×512 | Ovenfra: avrenningsrist over et brett med hvitt kjøkkenpapir, tom | Ferdig-feltet i vinduet |

F1–F3 må ha nøyaktig samme plassering og ytre form (de byttes ut med hverandre). Høyre side eller fronten
kan gjerne ha en liten oljemåler; nivået tegnes av spillet, så den skal være tom/nøytral.

**Varene og råvarene** (128×128, som de andre i `goods/` og `ravarer/`)

| # | Fil | Motiv | Brukes |
|---|---|---|---|
| V1 | `client/public/art/goods/smultring.png` | Én gyllenbrun norsk smultring (ring med hull), uten glasur, litt melis-glans | Smultring (1×1) |
| V2 | `client/public/art/goods/smultring-rod.png` | Samme smultring med blank, julerød glasur på toppen | Smultring med rød glasur |
| V3 | `client/public/art/goods/smultring-gronn.png` | Samme, grangrønn glasur | Smultring med grønn glasur |
| V4 | `client/public/art/goods/smultring-hvit.png` | Samme, hvit sukkerglasur | Smultring med hvit glasur |
| V5 | `client/public/art/goods/smultring-gull.png` | Samme, skinnende gullglasur med et par små glimt | Smultring med gullglasur (sjelden) |
| R1 | `client/public/art/ravarer/olje.png` | Stående flaske med gyllen matolje, mørkegrønn kork, liten kremfarget etikett uten tekst | Olje (2×2) |
| R2 | `client/public/art/ravarer/glasur-rod.png` | Liten rund boks/tube med glasur, lokket av, rød glasur synlig | Rød glasur (2×2) |
| R3 | `client/public/art/ravarer/glasur-gronn.png` | Samme boks, grønn glasur | Grønn glasur |
| R4 | `client/public/art/ravarer/glasur-hvit.png` | Samme boks, hvit glasur | Hvit glasur |
| R5 | `client/public/art/ravarer/glasur-gull.png` | Samme boks i gull, med glimt; ser litt eksklusiv ut | Gullglasur (sjelden) |

V1–V5 skal være **samme smultring** på samme sted, bare med ulik glasur (gjerne laget som grunnbilde + glasurlag),
så strøssel senere kan legges oppå. R2–R5 er også samme boks i fire farger.

**Stil:** Samme varme pikselstil som de andre varene og maskinene (`maskiner/bakemaskin.png`, `goods/lussekatt.png`),
mørk kontur, lys fra øvre venstre, transparent bakgrunn, ingen tekst. Varene må være lesbare i 40 px på bordet.
Maskinen må passe ved siden av kjelen og bakemaskinen under disken. Kjør `tools/spillbilder.py` etter levering.

## Sorteringsknappen på disken – grafikk lagt inn (27.11.2026)

Levert: `client/public/art/sorter-knapp.png`, transparent PNG i 32 × 32.
Motiv 28 × 28, kontrollert i 28 og 20 px, innenfor sargens cirka 34 px høyde.
Original, beskrivelse, metadata og kontrollark ligger i `GFX_assets/planlagte/sorter-knapp/`.

En liten knapp på bordkanten (sargen), rett til høyre for nøkkelkroken. Trykk åpner vinduet «Sorter bordet»
(`keyHookView` og `sortPanel` i `client/main.ts`). Koblet inn med `SORT_ART = true` i `client/main.ts`.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| S1 | `client/public/art/sorter-knapp.png` | 32×32 | En liten firkantet treknott eller messingplate skrudd fast i bordkanten, med to små piler (opp og ned) brent eller preget inn | Knappen på disken (vises i ca. 28 px) og ikonet i vinduets tittel (ca. 20 px) |

**Stil:** Samme varme pikselstil som nøkkelkroken ved siden av (`nokkel-krok.png`), mørk kontur, lys fra øvre venstre,
transparent bakgrunn, ingen tekst. Den skal se ut som en del av bordet: brunt tre eller mørk messing som passer
mot sargen, ikke en app-knapp. Den må være lesbar i 28 og 20 px. Høyden må ikke gå utenfor sargen (ca. 34 px høy i 1600 px bredde).

## Kontoer i banken – grafikk lagt inn (27.11.2026)

Alle sju PNG-filer er levert til stiene i tabellen i 64 × 64, med transparent bakgrunn.
Originaler, beskrivelser, metadata og kontrollark ligger i `GFX_assets/planlagte/bank-kontoer/`.
Kontrollert i 30 og 24 px. Begge madrassvariantene har samme plassering og ytre størrelse.

Bank-appen har fått seks kontoer (`shared/bank.ts`, `bankAccounts` i `client/main.ts`). Ikonene er koblet inn
med `BANK_ART = true` i `client/main.ts`. Håndboklappen **Madrassen** henter ikonet sitt automatisk.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| B1 | `client/public/art/bank/bruk.png` | 64×64 | Et bankkort i julerødt med en liten gullchip | Brukskonto (reserve; vises ikke i lista i dag) |
| B2 | `client/public/art/bank/regning.png` | 64×64 | En liten bunke regninger med binders og et grønt hake-stempel | Regningskonto |
| B3 | `client/public/art/bank/spare.png` | 64×64 | En rosa sparegris med nisselue og en mynt på vei ned i sprekken | Sparekonto |
| B4 | `client/public/art/bank/kreditt.png` | 64×64 | Et bankkort med en rød pil oppover og et lite lodd i kjetting | Kassekreditt (lån) |
| B5 | `client/public/art/bank/jul.png` | 64×64 | En julepakke med hengelås og et lite «24»-merke uten lesbar tekst (bare en rød sirkel) | Julesparing |
| B6 | `client/public/art/bank/madrass.png` | 64×64 | En stripete madrass med en sprekk der sedler stikker ut | Madrassen |
| H6 | `client/public/art/handbok/madrassen.png` | 64×64 | Samme madrass, i lappenes mørkere, nattlige palett | Lappen «Madrassen» i håndboka |

**Stil:** Ikonene vises i 30 px i Bank-appen, ved siden av saldoen. Samme varme pikselstil som app-ikonene, mørk kontur,
lys fra øvre venstre, transparent bakgrunn, ingen lesbar tekst. B1–B6 bør henge sammen som et sett (samme vinkel og størrelse).
Kontroller i 30 og 24 px.

## Kundesalgsboka – grafikk klar og lagt inn (27.11.2026)

Levert: `client/public/art/verktoy/kundesalgsboka.png`, transparent PNG i 128 × 128.
Original, beskrivelse, metadata, liten kopi og kontrollbilde ligger i
`GFX_assets/planlagte/kundesalgsboka/`. Kontrollert i 128 og 64 px ved siden av
oppskriften og Julebakst. Varelisten er oppdatert. Spillkoblingen er ikke endret.

Ny gjenstand hos Klas Olsen: **Kundesalgsboka** (`kundesalgsboka` i `shared/products.ts`, 499 kr, 2×2 ruter). Med boka i
boden blir du flinkere til å selge til kunder som «bare kikker litt». **Lagt inn i spillet 27.11.2026** (`image` på verktøyet).

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| K1 | `client/public/art/verktoy/kundesalgsboka.png` | 128×128 | En blå, litt slitt salgshåndbok med et smilende ansikt og en handlepose på omslaget, en gul post-it stikker ut | Lager, bord og nettbutikken til Klas Olsen |

Samme stil som `julebakst.png` (oppskriftsheftet): varm pikselstil, mørk kontur, lys fra øvre venstre, ingen lesbar tekst.

## Ny lapp i håndboka: «Samlerne» – grafikk klar og lagt inn (27.11.2026)

Levert: `client/public/art/handbok/samlere.png`, transparent PNG i 64 × 64, kontrollert i 24 px.
Original, beskrivelse, metadata og sammenligning ligger i `GFX_assets/planlagte/handbok-samlere/`.
Håndbokoversikten og varelisten er oppdatert. Spillkoden er ikke endret.

Håndboka har fått en ny hemmelig lapp, **Samlerne** (`samlere` i `shared/handbook.ts`). Den låses opp første gang en
samler kjøper en sjelden vare hos spilleren. Ikonet er levert til den forventede filstien; emojien 🧐 er fortsatt reservebilde i spillet.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| H5 | `client/public/art/handbok/samlere.png` | 64×64 | En monokkel med gullkjede foran en liten antikk julekule, i lappenes mørkere, nattlige palett | Lista og toppen av lappen |

Samme stil som de andre sideikonene (se «Bodeierhåndboka» under): tydelig omriss, varm pikselstil, mørk kontur,
lys fra øvre venstre, ingen lesbar tekst. Kontroller i 24 px.

## Oppskriftsheftet «Julebakst – seks slag» – grafikk klar og lagt inn (26.11.2026)

Levert: `client/public/art/verktoy/julebakst.png`, transparent PNG i 128 × 128.
Original, beskrivelse, metadata, liten kopi og kontrollbilde ligger i
`GFX_assets/planlagte/julebakst/`. Kontrollert ved siden av oppskrift, lupe og papirblokk
i 128 og 64 px. Varelisten er oppdatert. **Lagt inn i spillet 26.11.2026.**

Nytt verktøy hos Klas Olsen (`julebakst` i `shared/products.ts`, 499 kr). Heftet gir oppskriftene på seks slag
til bakemaskinen: pepperkaker (stjerner og hjerter), sandkaker, serinakaker, berlinerkranser, krumkaker og
sirupssnipper. Det ligger under disken som en 2 × 2-gjenstand. Bildet vises under disken, hos Klas Olsen og når du åpner heftet.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| J1 | `client/public/art/verktoy/julebakst.png` | 128×128 | Et tynt, stiftet oppskriftshefte med rødt og hvitt rutete omslag og et lite bilde av en kakeboks med småkaker. Litt bøyd hjørne, et bokmerke som stikker ut. Ingen lesbar tekst | Under disken, i Klas Olsens nettbutikk og øverst når du åpner heftet |

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached tool icons
(oppskrift.png, lupe.png, papirblokk.png): same pixel size, dark outline, warm palette, light from the upper left.
Transparent background. No readable text.
Make: a thin stapled recipe booklet with a red-and-white checkered cover showing a small tin of Christmas cookies,
one dog-eared corner and a ribbon bookmark.
```

**Lagt inn:** `image: '/art/verktoy/julebakst.png'` er satt på `julebakst` i `shared/products.ts`.

## Bodeierhåndboka – grafikk klar og lagt inn (26.11.2026)

Alle 33 PNG-filer er levert til stiene under: appikon, forside, låst lapp og 30 sideikoner.
Originaler, beskrivelser, metadata og kontrollark ligger i `GFX_assets/planlagte/handbok/`.
Appikonet er kontrollert i 128, 64 og 32 px sammen med de andre appene. Alle 31 småikoner
er kontrollert i 24 px. Forsikringsskjoldet er blått, safen har blankt tastatur uten tall,
og finlandshetta er avrundet. Varelisten er oppdatert. **Lagt inn i spillet 26.11.2026** med `HANDBOOK_ART = true`.

Telefonen har fått appen **Håndboka** (`handbookPage` i `client/main.ts`, tekstene i `shared/handbook.ts`).
- **De offisielle sidene** fra Markedsstyret er åpne fra start. Det er 21 sider om skiltet, kunder, regninger, strøm, avisa og resten.
- **«Det som ikke står i håndboka»:** 9 lapper som er stukket inn i boka. De låses opp første gang spilleren selv gjør det lyssky (Fyren, snoking, kopinøkkel og så videre). Låste lapper vises som «???» med et hint.

Grafikken er koblet inn med `HANDBOOK_ART = true` i `client/main.ts`. Forsiden vises i sitt eget format med teksten i det tomme feltet nederst, og «Utgitt av Markedsstyret» står under.

**Stil:**
- Appikonet følger de andre app-ikonene (`app-historier.png`, `app-lotteri.png`, `app-bank.png`).
- Sideikonene vises i 24 px i lista og øverst på hver side. Lag dem i 64 × 64 med tydelig omriss, så de leses i liten størrelse. Samme varme pikselstil, mørk kontur og lys fra øvre venstre.
- Lappene (H4.22–H4.30) kan gjerne ha en litt mørkere, nattlig fargepalett enn de offisielle sidene.
- Ingen lesbar tekst.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| H1 | `client/public/art/telefon/app-handbok.png` | 128×128 | Tykk rød håndbok med gullkant og et bokmerke, en gul lapp stikker ut mellom sidene | Ikonet på hjemskjermen og i tittellinja |
| H2 | `client/public/art/handbok/forside.png` | 640×200 | Forsiden av håndboka: rødt skinnomslag med gullornamenter og et lite markedsstyre-segl, granbar i hjørnet. Plass til tekst nederst (spillet skriver «Alt en bodeier trenger å vite» oppå) | Øverst i innholdsfortegnelsen |
| H3 | `client/public/art/handbok/last.png` | 64×64 | Sammenbrettet gul lapp med en liten hengelås | Låste lapper («???») |
| H4 | `client/public/art/handbok/<side>.png` | 64×64 hver | Ett ikon per side, se lista under | Lista og toppen av siden |

Til sammen 33 filer (H1, H2, H3 og 30 sideikoner).

| # | Fil | Side | Motiv |
|---|---|---|---|
| H4.1 | `client/public/art/handbok/start.png` | Velkommen til markedet | En liten julebod med åpen luke og en vinkende vott foran |
| H4.2 | `client/public/art/handbok/skiltet.png` | Skiltet og betjening | Det hengende bodskiltet i tre, snudd litt på skrå |
| H4.3 | `client/public/art/handbok/kunder.png` | Kunder og priser | Handlepose med en prislapp som henger ut |
| H4.4 | `client/public/art/handbok/stamkunder.png` | Stamkunder og historier | Sammenrullet pergament med rød sløyfe |
| H4.5 | `client/public/art/handbok/bestillinger.png` | Kundebestillinger | Bestillingslapp med blyant og et lite pakkebånd |
| H4.6 | `client/public/art/handbok/innkjop.png` | Innkjøp og levering | Pappeske med tape og en liten fartsstripe |
| H4.7 | `client/public/art/handbok/bilen.png` | Bilen og handleturer | Liten rød gammel bil sett fra siden (som bilen ved boden) |
| H4.8 | `client/public/art/handbok/produksjon.png` | Produksjon og oppskrifter | Kobberkjele med damp og en tresleiv |
| H4.9 | `client/public/art/handbok/pynt.png` | Pynt | Grankrans med rød sløyfe og to julekuler |
| H4.10 | `client/public/art/handbok/regninger.png` | Bodleie og regninger | Giro/regning med rød stempelkant |
| H4.11 | `client/public/art/handbok/bank.png` | Banken og konkurs | Sparegris med en mynt på vei ned |
| H4.12 | `client/public/art/handbok/strom.png` | Strøm og sikringer | Gammeldags skrusikring med et lite lyn |
| H4.13 | `client/public/art/handbok/forsikring.png` | Forsikring | Skjold med et lite hus i midten (blått) |
| H4.14 | `client/public/art/handbok/alkohol.png` | Alkohol og skjenkebevilling | Vinflaske og et stemplet dokument |
| H4.15 | `client/public/art/handbok/tilsynet.png` | Tilsynsmannen | Utklippstavle med avkrysningsliste |
| H4.16 | `client/public/art/handbok/soppel.png` | Søppelkassa | Grønn søppelkasse med lokket litt på gløtt |
| H4.17 | `client/public/art/handbok/safe.png` | Safe og koder | Liten grå safe med talllås |
| H4.18 | `client/public/art/handbok/avisa.png` | Avisa, kuponger og gavekort | Brettet avis med en kupong som stikker ut |
| H4.19 | `client/public/art/handbok/tyven.png` | Nattetyven og etterlysninger | Etterlysningsplakat med silhuett og rød kant |
| H4.20 | `client/public/art/handbok/lotteriet.png` | Julelotteriet | Lodd med en rød lotterikule (kan gjenbruke stilen fra app-lotteri) |
| H4.21 | `client/public/art/handbok/omdomme.png` | Omdømme, toppliste og vinneren | Gullpokal med en liten stjerne |
| H4.22 | `client/public/art/handbok/fyren.png` | Fyren bak containeren (lapp) | Mobiltelefon med en mørk SMS-boble og solbriller |
| H4.23 | `client/public/art/handbok/luguberte.png` | Luguberte varer (lapp) | Pappeske i mørket med noe som glimter oppi, halvmåne bak |
| H4.24 | `client/public/art/handbok/snoking.png` | Snoking bak disken (lapp) | Øyne som titter over en diskkant |
| H4.25 | `client/public/art/handbok/politiet.png` | Tyttebærpolitiet (lapp) | Politilue med et tyttebær som merke |
| H4.26 | `client/public/art/handbok/spor.png` | Spor og forstørrelsesglass (lapp) | Forstørrelsesglass over et lite fotavtrykk |
| H4.27 | `client/public/art/handbok/nokler.png` | Såpe og kopinøkkel (lapp) | Såpestykke med nøkkelavtrykk og en messingnøkkel ved siden av |
| H4.28 | `client/public/art/handbok/finlandshette.png` | Finlandshette (lapp) | Svart finlandshette med øyehull (samme som i spillet) |
| H4.29 | `client/public/art/handbok/pyntetyveri.png` | Pynt som forsvinner om natta (lapp) | En julekule på vei ut av bildet, stjernehimmel bak |
| H4.30 | `client/public/art/handbok/stromjuks.png` | Måleren og sikringsboksen (lapp) | Strømmåler med en skrutrekker og en brutt plombering |

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(app icons: app-historier, app-lotteri; toplist medals): same pixel size, dark outline, warm palette,
light from the upper left. Transparent background unless stated. No readable text.
Canvas: [W]×[H]. Make: [motiv]. It must read clearly when shown at 24 px.
```

Lever originaler til `GFX_assets/planlagte/handbok/originaler/` og ferdige bilder til stiene i tabellene.
Kontroller H1 i 64 og 32 px ved siden av de andre app-ikonene, og et utvalg sideikoner i 24 px.

## Julelotteriet – grafikk klar (26.11.2026)

Alle seks PNG-filer er levert til stiene i tabellen. Originaler, beskrivelser, metadata og
kontrollark ligger i `GFX_assets/planlagte/julelotteri/`. Appikonet er kontrollert i 128, 64 og
32 px ved siden av bank, toppliste og historier. Begge kuler er kontrollert med tall i 26 px.
Varelisten er oppdatert. Grafikken er koblet inn med `LOTTO_ART = true` (26.11.2026).

Telefonen har fått appen **Lotteri** (`lottoPage` i `client/main.ts`, regler i `shared/lottery.ts`), og avisa har fått
siden **Julelotteriet**.
- **Appen:** spilleren ser potten og velger tre tall fra 1 til 20 på et rutenett med kuler. Loddene til neste trekning og de siste trekningene står under.
- **Avisa:** viser trekningen samme dag (og morgenen etter), eller potten før kveldens trekning.

Grafikken er koblet inn med `LOTTO_ART = true` i `client/main.ts`. Uten den brukes 🎟️ og CSS-kuler.

**Stil:**
- Appikonet følger de andre app-ikonene (`app-historier.png`, `app-toppliste.png`, `app-bank.png`).
- Resten følger toppliste-grafikken (`GFX_assets/planlagte/toppliste/`): varm pikselstil, mørk kontur, lys fra øvre venstre og juledetaljer uten å bli rotete.
- Ingen lesbar tekst, bortsett fra der det står i tabellen.

| # | Fil | Størrelse | Motiv | Brukes |
|---|---|---|---|---|
| L1 | `client/public/art/telefon/app-lotteri.png` | 128×128 | Lodd med avrevet kant og en liten rød lotterikule foran, en gullstjerne i hjørnet | Ikonet på hjemskjermen og i tittellinja |
| L2 | `client/public/art/lotteri/banner.png` | 640×200 | Lotteritrommel i messing og glass på et lite bord med rød duk, full av gule og røde kuler. Én kule triller ut. Granbar og lys rundt, kveldsblå bakgrunn som går over i gjennomsiktig nederst | Toppen av Lotteri-appen, bak «Potten» |
| L3 | `client/public/art/lotteri/kule.png` + `kule-treff.png` | 64×64 hver | Én blank lotterikule uten tall: gul/gull (vanlig) og rød (trukket/treff). Midten av kula er lys og jevn, så spillet kan skrive tallet oppå | Kulene i tallvelgeren, på loddene og i trekningene |
| L4 | `client/public/art/lotteri/lodd.png` | 320×96 | Avlangt papirlodd i kremhvitt med rød kant, perforert venstreside og tre tomme runde felt der tallene står | Bakgrunn for hvert av «Dine lodd» |
| L5 | `client/public/art/avis/lotteri.png` | 320×200 | Avisvignett i svart-hvitt rasterstil (som en gammel avisillustrasjon): en glad bodeier som holder et stort lodd over hodet, konfetti rundt | Øverst på avissida «Julelotteriet» |

Til sammen 6 filer.

```text
Pixel art for "Julemarked Simulator", a cozy Norwegian Christmas market game. Match the attached references
(app icons: app-historier, app-toppliste; toplist banner and medals): same pixel size, dark outline, warm palette,
light from the upper left. Transparent background unless stated. No readable text.
Canvas: [W]×[H]. Make: [L-motiv].
```

For L5: `Black-and-white newspaper illustration in halftone/raster style, like a vintage newspaper drawing, same
masthead mood as art/avis.png. No text.`

Lever originaler til `GFX_assets/planlagte/julelotteri/originaler/` og ferdige bilder til stiene i tabellen.
Kontroller L1 i 64 og 32 px ved siden av de andre app-ikonene, og L3 med et tall skrevet oppå i 26 px.

## Fraktkupong – grafikk klar og lagt inn (25.11.2026)

Levert: `client/public/art/verktoy/fraktkupong.png`, transparent PNG i 128 × 128.
Samme kupongplassering som `kupong.png`, med krem-/gulltopp, varebil og pakke, uten tekst eller tall.
Original, beskrivelse, liten kopi og kontrollbilde ligger i `GFX_assets/planlagte/fraktkupong/`.
Vises i varelisten. **Lagt inn i spillet 25.11.2026:** `image` er satt på `fraktkupong` i `shared/products.ts`.

En kupong som dukker opp i postkassa nå og da og gjør én levering gratis (`fraktkupong`, `shared/shop.ts`).

| Fil | Hva | Størrelse | Merknad |
|---|---|---|---|
| `client/public/art/verktoy/fraktkupong.png` | Kupong som `kupong.png` (stiplet klippekant), men med en liten varebil og en pakke i stedet for saksikonet, og gull- eller kremfarget topp så den skiller seg fra rabattkupongen | 2×2 i spillet, lag den som `kupong.png` | Ingen tekst eller tall. Skal kjennes igjen i postkassa |


## Butikkhusene på markedskartet – grafikk klar og lagt inn (25.11.2026)

Alle sju PNG-filer er levert i v2- og v3-mappenes `elementer/`. Kart v3, ni ruter,
zoomvisning og OpenRaster med egne lag er klare. Alle 120 bodplassene er uendret
(24/48/48). Mobilgløden ligger også i et eget skjult nattlag. Se
`GFX_assets/kart-120-boder-3x3-med-detaljer-v3/LEVERANSE.md` og varelisten.
**Lagt inn i spillet 25.11.2026:** `tools/kart-til-spill.py` peker på v3. Mobillyset til Fyren er et eget lag
på kartet (`art/kart/fyren-glod.webp`, plassering i `MAP_GLOW`) som lyser om natta. Klikkområdet til containeren
er 220×200.

Seks bygninger som erstatter husene på disse plassene i kartet. Spillet åpner nettbutikken
(eller SMS-en til Fyren) når man trykker på dem, så de må kjennes igjen på avstand.

**Stil:** samme som miljøelementene i `GFX_assets/kart-120-boder-3x3-med-detaljer-v2/elementer/`
(f.eks. `trehus-rodt-380x285.png`, `langhus-420x280.png`, `kirke-510x285.png`): sett litt ovenfra,
snø på taket, mørk kontur, varm palett, lys fra øvre venstre. Gjennomsiktig PNG, uten skygge
utenfor fotavtrykket. Butikkene er norske småbyforretninger i tre eller mur, ikke kjøpesentre.

**Skiltet:** hver butikk har et skilt over døra med spillets egen logo fra
`client/public/art/butikker/<id>-logo.png` (spillets versjon, ikke kjedens ekte logo). Fargene i fasaden
kan spille på logoen: KIWI grønn, REMA 1000 blå, Extra rød og gul, Klas Olsen blå og hvit,
Dekoringen gull og rødt. Skiltet må kunne leses når kartet er zoomet ut (ca. 25 %), så det bør være stort.

| # | Fil | Hva | Midtpunkt i kartet | Størrelse | Merknad |
|---|---|---|---|---|---|
| K1 | `butikk-kiwi.png` | KIWI: lav dagligvarebutikk med grønt skilt, handlekurver ved døra, juletrær til salgs ute | (700, 160) | 380×285 | Erstatter det røde trehuset øverst til venstre |
| K2 | `butikk-extra.png` | Extra: rød og gul fasade, tilbudsplakater i vinduene | (1360, 160) | 350×270 | Erstatter hjørnehuset |
| K3 | `butikk-rema.png` | REMA 1000: hvit og blå fasade, enkel og firkantet | (3260, 160) | 380×285 | Erstatter det lille hvite huset |
| K4 | `butikk-klas.png` | Klas Olsen: jernvarehandel med verktøy, lyslenker og skjøteledninger i vinduet | (3950, 160) | 420×280 | Erstatter langhuset øverst til høyre |
| K5 | `butikk-dekoringen.png` | Dekoringen: pyntebutikk, full av lys, kranser og julekuler i vinduene | (450, 1570) | 330×250 | Erstatter hjørnehuset midt til venstre |
| K6 | `container-fyren.png` | Grønn avfallscontainer med en fyr i mørk hettegenser som står bak den og kikker frem | (4400, 1595) | 220×200 | Erstatter strøm- og avfallsområdet til høyre. Ansiktet skjult i hetta. Lyssky, men morsom, ikke skummel |
| K6b | `container-fyren-glod.png` | Gløden fra mobilskjermen hans | (samme) | 220×200 | Eget lag, samme lerret, vises om natta |

Til sammen 7 filer. Leveres som elementer (`GFX_assets/kart-120-boder-3x3-med-detaljer-v2/elementer/`)
og lagt inn i kartet med samme byggeskript, så kommer det en v3 av `kart-samlet.png`. Plasseringene
over er midtpunktene fra `tools/kart-120-3x3.py`. Bodplassene må ikke flyttes. V3 er nå klar som grafikkleveranse.
En senere spillkobling gjøres ved å peke `tools/kart-til-spill.py` på v3 og kjøre det.

```text
Map building for the top-down market map in "Julemarked Simulator". Match the attached map
elements (trehus-rodt, langhus, kirke) exactly: same slightly-from-above view, same pixel size,
snow on the roof, dark outline, warm palette, light from the upper left. Fully transparent PNG,
one building, no ground shadow outside its footprint.
A small-town Norwegian shop, not a mall. Large readable shop sign above the door using the
attached logo (it must be readable when the map is zoomed out to 25 %).
Fit inside [W]×[H] px. Make: [K-motiv].
```



## Stiltilpasning av ny grafikk (`tools/stilmatch.py`)

Generert grafikk glir ofte bort fra stilen (skarpere, mer kontrast og metning enn bodgrafikken). Paletten tvinges
ikke, siden heller ikke bodgrafikken har ekte pikselpalett. I stedet måles referansene i `tools/stilreferanser.json`
(finkornet detalj, lysspredning, metning), og hvert motiv gjøres passe grovt og dras delvis mot dem.

- Pynten til bodfronten er nå tegnet på nytt som ekte pikselgrafikk i itemstilen (`tools/dekor-itemstil.py`),
  og skal ikke stiltilpasses: `py tools/stilmatch.py bodfront` nekter når filene er pikselgrafikk.
- `py tools/stilmatch.py mappe <inn> <ut>` for andre leveranser.
- Kontrollark og liste over motiver som fortsatt avviker mye. Legg til flere referanser, eller overstyr
  `korn`/`styrke` per fil, i `stilreferanser.json`.

## App-ikon «Historier» på telefonen – grafikk klar og lagt inn (25.11.2026)

`app-historier.png` er levert i 128 × 128 med transparent ytterområde. Ikonet er
kontrollert ved siden av de andre i 128, 64 og 32 piksler. Original, prompter og
kontrollbilder ligger i `GFX_assets/planlagte/historier-ikon/`. Vises i varelisten.
**Lagt inn 25.11.2026:** `appIcon('historier')` på hjemskjermen og i tittellinja på Historier-siden.

Telefonen har fått appen **Historier** (stamkundenes historier, `storiesPage` i `client/main.ts`), som i dag
bruker emojien 📖. Det trengs ett ikon i samme sett som de andre appene.

| Fil | Størrelse | Symbol |
|---|---|---|
| `client/public/art/telefon/app-historier.png` | 128×128 | Oppslått, litt slitt bok med et rødt bokmerkebånd, og en liten gullstjerne over sidene |

Samme form som de andre app-ikonene (`app-bank.png`, `app-varsler.png`, `app-toppliste.png`): lys kremfarget,
avrundet firkant med samme hjørneform og mørk kontur, ett tydelig sentrert piktogram, ingen tekst eller tall.
Gjennomsiktig utenfor ikonflaten. Kontroller at det leses i 64 og 32 px ved siden av de andre.

```text
Phone app icon for "Julemarked Simulator". Match the attached app icons (app-bank, app-varsler,
app-toppliste) exactly: same cream rounded square, same corner radius, same dark outline, same pixel size,
one centered pictogram, no text. Transparent outside the icon.
Make: an open, slightly worn storybook with a red ribbon bookmark and a tiny gold star above the pages.
```

Når filen ligger der, byttes `'<span class="app-emoji">📖</span>'` med `appIcon('historier')` i `phoneWindow`.

## Historiepynt til bodfronten – grafikk klar og lagt inn (25.11.2026)

Alle åtte motiver og begge lyslag er levert i `client/public/art/bodfront/`.
Størrelser og festekanter følger tabellen under. Originaler, prompter, filoversikt,
leveransebeskrivelse og kontrollbilder ligger i `GFX_assets/planlagte/historiepynt/`.
De ti filene og forhåndsvisningene er lagt i `vareliste.html`.
**Lagt inn i spillet 25.11.2026:** `file` og `glow` er satt på linjene med `story:` i `shared/decor.ts`.
Lyslagene til lykta og ringlyset gløder når det er mørkt, som den vanlige pynten.
**Ikoner (26.11.2026):** samme bilder brukes som ikon på historiekortene i Dekoringen og i Historier-appen
(`decorIcon` i `client/main.ts`). Det trengs ingen egne ikonfiler.

Åtte pyntegjenstander som stamkundene gir deg når historien deres er fullført (`shared/stories.ts`).
De kan ikke kjøpes i Dekoringen, og de er de sterkeste pyntene i spillet.

**Stil:** samme som den ferdige pynten (`client/public/art/bodfront/`, se `GFX_assets/planlagte/bodfront/LEVERANSE.md`).
Bruk `goods/trenisse.png`, `d06-trehjerte.png` og `d13-krans-kongler.png` som referanse: tydelige pikselflater,
mørk kontur, varm felles palett og lys fra øvre venstre. Rett forfra, uten perspektiv. Gjennomsiktig PNG
med ett motiv, uten skygge på bakken (spillet lager den) og uten tekst, bortsett fra der det står under.

**Det skal synes at de er spesielle:** de er hjemmelaget eller personlige, ikke butikkvare.
Hver av dem har en liten gullstjerne eller et lite gullbånd et sted på motivet, gjerne i et hjørne,
så man kjenner igjen historiepynt på boden.

| # | Fil | Hva | Plass | Størrelse | Feste | Merknad |
|---|---|---|---|---|---|---|
| H1 | `h01-kvist-engel.png` | Heklet engel i hvitt garn med lite gullbånd. Fru Kvists | Takbjelken | 60×110 | Oppheng i øvre kant | Synlig heklemønster, litt skjev og håndlaget |
| H2 | `h02-emma-tegning.png` | Barnetegning med fargestifter av en julebod, en jente, en mamma og en snøkule, festet med tape i hjørnene | Sidepanel | 180×140 | Midtstilt | Ekte barnestrek, men pikselert som resten. Ingen bokstaver, eller bare «EMMA» med barneskrift |
| H3 | `h03-direktor-skilt.png` | Lite blankt messingskilt med gravert krone eller våpenskjold, i messingkjede | Stolpe | 90×120 | Kjedet i øvre kant | Fornemt og overdrevent. Ingen lesbar tekst, bare graverte linjer |
| H4 | `h04-berg-hjerte.png` | Stort pepperkakehjerte med hvit glasur, pyntet av barn (skjeve prikker, ett navnetrekk), i rødt bånd | Takbjelken | 60×110 | Bånd i øvre kant | Skal se barnepyntet ut, ikke som D4 |
| H5 | `h05-penn-forside.png` | Innrammet avisforside fra Markedsposten med stor overskrift og bilde av en bod, i enkel treramme | Sidepanel | 180×150 | Midtstilt | Samme avishode som `art/avis.png`. Overskriften kan være ulesbare streker |
| H6 | `h06-rask-skilt.png` | Håndskrevet pappskilt med en tegnet pappkrus og en tommel opp, i hyssing | Stolpe | 90×120 | Hyssing i øvre kant | Ingen tekst, eller bare «ROLF ✓». Litt sjusket, laget i farta |
| H7 | `h07-nora-lykt.png` | Gammel lykt av svart jern med blått glass | Bakken | 70×110 | Foten i nedre kant | Diskret og litt lyssky |
| H7b | `h07b-nora-lykt-glod.png` | Blått lysskjær fra lykta | (samme) | 70×110 | Samme lerret som H7 | Eget lag, vises når det er mørkt (som `d25b`) |
| H8 | `h08-vibe-ringlys.png` | Ringlys på et lite stativ, rosa og hvitt, klemt fast i stolpen | Stolpe | 90×120 | Klemme i øvre kant | Moderne ting, i samme pikselstil |
| H8b | `h08b-vibe-ringlys-glod.png` | Hvitt lys fra ringen | (samme) | 90×120 | Samme lerret som H8 | Eget lag, vises når det er mørkt |

Til sammen 10 filer: 8 motiver og 2 lyslag.

```text
Decoration layer for a Christmas market stall front in "Julemarked Simulator". Match the attached
decor pieces (trenisse, trehjerte, krans-kongler) exactly: same pixel size, clear pixel clusters, dark
outline, the same warm palette, light from the upper left. Straight-on front view, no perspective.
Fully transparent PNG, one object, no ground shadow, no readable text unless stated.
This is a special personal gift, not a shop item: handmade or personal, with a small gold star or
gold ribbon accent somewhere on it.
The object must fit inside [W]×[H] px and touch the edge it hangs from or stands on:
[top edge for hanging items | bottom edge for standing items | centered for panel items].
Make: [H-motiv].
```

Lys (H7b, H8b): samme lerret og koordinater som grunnbildet, bare lyset med myk alfa, slik som
`d25b-bakkelykt-glod.png`.

Lever originaler til `GFX_assets/planlagte/historiepynt/originaler/` og ferdige bilder til
`client/public/art/bodfront/`. Lag gjerne et kontrollark med alle åtte på en bodfront
(`GFX_assets/planlagte/historiepynt/kontroll/`), som `boder-med-dekor.png` for den vanlige pynten.

## Hemmelige oppskrifter, fem nye varer – grafikk klar og lagt inn (25.11.2026)

Alle fem varer er levert i `client/public/art/goods/` med de bestilte størrelsene.
Originaler, prompter, små kopier og kontrollbilder ligger i
`GFX_assets/planlagte/hemmelige-oppskrifter/`. Leveransen vises i `vareliste.html`.
**Lagt inn 25.11.2026:** `noArt` er fjernet, så varene bruker `art/goods/<id>.png`. `py tools/spillbilder.py` er kjørt.

Fem varer som bare kan lages med en hemmelig oppskrift. Oppskriften får man av en stamkunde når historien er
fullført (`shared/stories.ts`, `shared/recipes.ts` med `secret`). Varene står på bordet og under disken som
alle andre varer.

**Stil:** som de andre varene i `client/public/art/goods/`. Bruk `sirupssnipp.png`, `kakao.png`, `brente-mandler.png`
og `hjemmebrent.png` som referanse, med samme pikselstørrelse, kontur, varme palett og lys fra øvre venstre.
Varen sett litt ovenfra og forfra, som de andre. Gjennomsiktig bakgrunn, ingen skygge på bakken.

**Det skal synes at de er spesielle:** hver vare har en liten brun papirlapp med hyssing og en bitte liten
gullstjerne, som et hjemmelaget merke. Ingen lesbar tekst på lappen, bare et par streker. Ellers ser varen
hjemmelaget ut, ikke som butikkvare.

| # | Fil | Vare | Rute | Størrelse | Motiv |
|---|---|---|---|---|---|
| O1 | `fattigmann.png` | Fru Kvists fattigmann | 1×1 | 128×128 | Tre-fire fattigmannsbakkels (rombeformet, vridd gjennom en spalte, gyllenbrune, melis på) på en liten heklet duk |
| O2 | `bergs-knekk.png` | Bergs nøtteknekk | 1×1 | 128×128 | Biter av blank karamellknekk med hele mandler, i en liten cellofanpose med rødt bånd |
| O3 | `rolfs-kakao.png` | Rolfs pendlerkakao | 2×2 | 128×128 | Stor termoskopp med lokk og drikkehull, damp som stiger, en strek sirup nedover siden. Pendler i farta, ikke kosekopp |
| O4 | `direktorpunsj.png` | Direktørens julepunsj | 2×2 | 128×128 | Fin krystallkaraffel med mørkerød punsj, epleskiver og kanelstang inni, liten messingbrikke rundt halsen |
| O5 | `noras-snaps.png` | Noras nattsnaps | 1×2 | 128×256 | Høy, smal flaske i mørkeblått glass med korkpropp og voks, bær inni, uten etikett, bare papirlappen. Lyssky, som `hjemmebrent.png` |

Fem filer. 1×1 og 2×2 tegnes på 128×128 som de andre varene (spillet skalerer 2×2-varene opp på bordet).
Den høye flaska tegnes på 128×256.

```text
Pixel art item for "Julemarked Simulator". Match the attached item images (sirupssnipp, kakao,
brente-mandler, hjemmebrent) exactly: same pixel size, dark outline, warm palette, light from the
upper left, seen slightly from above and in front. Transparent background, no ground shadow, no text.
This is a homemade product from a secret family recipe: add a tiny brown paper tag on a string with a
very small gold star (no readable writing).
Canvas: [128×128 | 128×256]. Make: [O-motiv].
```

Lever originaler til `GFX_assets/planlagte/hemmelige-oppskrifter/originaler/` og ferdige bilder til
`client/public/art/goods/` (filnavnene i tabellen). Kjør så `py tools/spillbilder.py` for spillstørrelsen,
og `py tools/oppdater-varekatalog.py` for varelisten.

## Topplisten – grafikk klar og lagt inn (25.11.2026)

App-ikon, bakgrunn, banner, tre medaljer og en tom-illustrasjon til «Toppliste»-appen på telefonen:
`GFX_assets/planlagte/toppliste/BESTILLING.md`. **Lagt inn i spillet:** `TOPLIST_ART = true` i `client/main.ts`
(settes til false for å gå tilbake til emoji og CSS).

Alle syv filer er levert i de bestilte mappene og størrelsene. UI-bildene bruker
Julemarked-256 og telefonikonene som referanse. Bakgrunnen har myk kveldshimmel
og pyntet trepall nederst. Originaler, prompter, oversikt og leveransebeskrivelse
ligger i `GFX_assets/planlagte/toppliste/`. Leveransen vises i `vareliste.html`.

## Logoer til nettbutikkene – grafikk klar (24.11.2026)

Ordbilder til KIWI, REMA 1000, Extra, Klas Olsen, Dekoringen og Bilbutikken, til fanene og toppstripene i
«Innkjøp»: `GFX_assets/planlagte/logoer/BESTILLING.md`. De ekte kjedene får spillets egen versjon, ikke kopier.

Alle seks er laget i 480 × 120 og 160 × 40, totalt tolv transparente PNG-filer.
Ferdige filer ligger i `client/public/art/butikker/`, med navnene `<id>-logo.png`
og `<id>-fane.png`. Originaler, prompter, leveranseoversikt og kontrollbilder ligger i
`GFX_assets/planlagte/logoer/`. Se `LEVERANSE.md` i samme mappe.
Begge størrelsene vises på butikkfarge og mørk bakgrunn i `vareliste.html`.
Lagt inn i spillet: fanene (30 px høye, mørk bakgrunn, butikkfarge når valgt) og toppstripene i «Innkjøp»
(`shopLogo` i `client/main.ts`). Navnet ligger igjen som `alt` og `title`.

## Bodfronten – frontknapp og dekor, grafikk klar (24.11.2026)

To ikonknapper til «Se fronten» og «Gå bak disken», og 26 dekorelementer med faste plasser på fronten:
`GFX_assets/planlagte/bodfront/BESTILLING.md`.

Begge visningsknappene og alle 26 dekortyper er laget. To ekstra grunnvarianter,
separate lyslag og fire flammetrinn med samleark gir 38 ferdige PNG-filer.
Knappene ligger i `client/public/art/ikoner/`, dekoren i `client/public/art/bodfront/`.
Originaler, prompter, plasseringer og visuelle kontroller ligger i `GFX_assets/planlagte/bodfront/`.
Detaljer står i `LEVERANSE.md` i samme mappe. Leveransen vises også i `vareliste.html`.

**Stilretting 24.11.2026:** All dekor er tegnet på nytt med de tidligere julevarene
som referanse, med tydelige pikselflater, mørk kontur og felles varm palett.
Samme filnavn, størrelser og festepunkter er beholdt. Sammenligning ligger i
`GFX_assets/planlagte/bodfront/kontroll/for-og-etter.png`.
De tidligere dekorfilene er arkivert i `arkiv-for-ny-stil-2026-11-24/`.

**Lagt inn i spillet:** Ikonknappene står under lydknappen. Pynten selges i nettbutikken **Dekoringen**
(fane i «Innkjøp»), kommer innpakket i pappkartonger og henges opp ved å trykke på pakken.
Data og plasser: `shared/decor.ts`. 13 plasser: møne, fem på takbjelken, to stolper, to sidepaneler,
diskkanten og to på bakken til venstre. Til høyre står telefonen og søppelkassa.
Venstre stolpeplass er flyttet ned under «Åpent»-skiltet. Pynten tegnes i `decorView` i `client/main.ts`.
Lyslagene gløder når det ikke er dag, og fakkelflammen er animert. Trykk på pynten forfra for å ta den ned.
Pynten har virkning på salget (prosentene står i Dekoringen), og kan selges fra bordet når du står bak disken. Se konseptet 12.8.

## Himmel, skyer, måne, lykteglød og røyk – grafikk klar (24.11.2026)

Bakgrunnene kan få himmelen skåret bort med én felles maske, siden alle 16 markedsvariantene
har byen på samme sted. Bestillingslisten, plasseringer og hva som må avgjøres først:
`GFX_assets/planlagte/himmel/BESTILLING.md`. Maske: `py tools/himmelmaske.py`; prøvebilder:
`py tools/himmeltest.py` (`GFX_assets/planlagte/himmel/test/`).

Hele grafikkleveransen er laget. Ferdige lag, originaler, eksakte plasseringsdata,
prompter og kontroller ligger i `GFX_assets/planlagte/himmel/`.
Leveransebeskrivelsen er `GFX_assets/planlagte/himmel/LEVERANSE.md`.
De tolv værbakgrunnene uten fallende nedbør ligger i
`GFX_assets/planlagte/marked-vaer/uten-nedbor/`. Samleoversikt er `oversikt.png` i samme mappe.
Leveransen omfatter også de valgfrie månefasene og stjerneskuddet.
Samlet forskyvning av byen mot dagbildet er kontrollert til 0 piksler etter registrering.
Alle filene er levert i arbeidsmappene.

**Lagt inn i spillet:** `client/sky.ts` tegner himmel, stjerner, måne (fasen følger spilldatoen),
skyer, røyk og lykter på ett lerret over torgbildet. Klargjøring: `py tools/himmel-klargjor.py`.
Den gjør de nye værbakgrunnene om til JPG i `client/public/art/bg/`, lager én maske per vær
(snøværet har tykkere taksnø) og himmelfargene i `client/himmeldata.json`, og kopierer lagene
til `client/public/art/himmel/`. Lyktene er slukket på dagtid og gløder ellers. Lyskjeglene er
ikke brukt, fordi de allerede er tegnet inn i bakgrunnene om kvelden og natta.

## Nye idévarer – grafikkforslag (13.11.2026)

31 separate transparente PNG-er er laget til ideene i `VAREPLAN.md` (Idéer / Syv slag)
og varmeovn/terrassevarmer i konseptets 12.6. **Dette er ideer, ikke implementerte spillvarer.**
16 salgsvarer, 8 råvarer og 7 maskiner/utstyr. Maskiner har nøytral palett; varer har varm palett.
Eksisterende votter og gløggkopp er brukt som stilreferanser. Generert med innebygd bildegenerator.

- Originaler: `GFX_assets/planlagte/originaler/` (én PNG per motiv).
- Palettilpassede katalogbilder: `client/public/art/planlagt/` (128 px per rute).
- Små kopier: `client/public/art/planlagt/miniatyrer/` (64 px per rute).
- Samleoversikt: `GFX_assets/planlagte/oversikt.jpg`.
- Prompter og kilder: `GFX_assets/planlagte/prompter.json`; oppføringer: `tools/planlagte-varer.json`.
- Kontroll av størrelse, alfa og farger: `GFX_assets/planlagte/kontroll.json`.

Alle 31 er kontrollert for transparent bakgrunn og visuelt gjennomgått i samleoversikten.
`tools/planlagt-grafikk.py` bruker prosjektets `pixelify.py`, bevarer proporsjoner,
legger inn luft og lager begge katalogstørrelsene. Kopiene er foreløpig holdt utenfor
spillets assetregister (`spillbilder.json`), siden disse gjenstandene ikke finnes i spilldataene.

`vareliste.html` viser forslagene med «Idé – ikke bestemt». ID-er er arbeidsnavn.
Uavklarte størrelser (råvarer og flere apparater) er bare skisser; priser er ikke bestemt.
Etter endringer i varelisten eller idémanifestet: `py tools/oppdater-varekatalog.py`.

### Risengrynsgrøt – bolle uten mandel (14.11.2026)

Koppvarianten er erstattet med en lav, rød bolle med risengrynsgrøt, smørøye og kanel.
Ingen mandel eller hank. Samme fine pikselstil og varmt kremhvitt mønster på keramikken.
Fortsatt idévare, **2×2 ruter / 256×256 px**, transparent bakgrunn.
Katalogbilde: `client/public/art/planlagt/risengrynsgrot.png`; liten kopi: `miniatyrer/risengrynsgrot.png`.
Ny original: `GFX_assets/planlagte/originaler/risengrynsgrot-bolle-v2.png`; den gamle koppen er bevart som historikk.
Prompter fra innebygd image_gen: `tools/risengrynsgrot-bolle.json`.
Navn og beskrivelse er oppdatert i VAREPLAN.md og HTML-katalogen; mandelmekanikken er fjernet fra vareforslaget.

### Tilstandsvarianter til idéutstyret (13.11.2026)

23 tilstandsbilder fordelt på seks serier, fortsatt **grafikkforslag til ideer**:

| Gjenstand | Varianter |
|---|---|
| Frityrgryte | Tom/av, olje/på, olje med smultringer/på |
| Kakeboks | Tom + sju kumulative fyllingstrinn. Ett sentralt rom og seks ytre rom |
| Vaffeljern | Åpent/tomt/av, lukket med lys og røresøl, åpent med ferdig vaffel, åpent med brent vaffel |
| Gorojern | På koketopp som kjelens: åpent/tomt/av, lukket/steker, åpent med goro, åpent med brent goro |
| Varmeovn | Av og på, samme kremhvite ovn som før, glød bak risten og indikator |
| Terrassevarmer | Av og på, glød inne i varmerens bur |

Kakeboksens rekkefølge: pepperkake, krumkake, sirupssnipp, sandkake,
berlinerkrans, serinakake, fattigmann. Hvert trinn beholder de tidligere sortene.
Dette er en grafisk valgt rekkefølge, ikke en låst spillregel.

Tilstandsserier bruker ett felles lerret og samme transform fra original til katalogstørrelse;
de skal ikke beskjæres individuelt. Lukkede lokk gir derfor mer transparent luft øverst.
Maskinenes metall og matens varme farger remappes til en kombinasjon av prosjektets to
kanoniske paletter; kakeboksen bruker den varme paletten. Originalene er bevart.

- Oppsett, navn og eksakte prompter: `tools/planlagte-tilstander.json` (innebygd bildegenerator).
- Store originaler: `GFX_assets/planlagte/tilstander-originaler/`.
- Katalogbilder: `client/public/art/planlagt/tilstander/`, med små kopier i `miniatyrer/`.
- Samleoversikt: `GFX_assets/planlagte/tilstander-oversikt.jpg`, også en oversikt per gjenstand.
- Kontroll: `GFX_assets/planlagte/tilstander-kontroll.json`.
- Klargjør: `py tools/planlagt-tilstandsgrafikk.py`, deretter `py tools/oppdater-varekatalog.py`.

Katalogen viser tilstandene under hver gjenstand. De telles ikke som nye varer.

### Modulær kokeplate og løse påbygg (13.11.2026)

**Ny løsning:** Kokeplata tegnes for seg. Redskapet er et eget transparent lag oppå.
Gorojernets tidligere sammensatte bilder er bevart som historikk; katalogen bruker nå
de separate gorojernslagene og har en interaktiv lagdemonstrasjon.

- Kokeplate: av + nivå 1–4. Selve varmeflaten og kanten gløder, ikke bare knappene.
  Gløden øker fra mørkerødt via rødoransje til lyst guloransje. På-knappen er grønn,
  valgt styrke er guloransje.
- Gorojern: åpent/tomt, lukket med røresøl, ferdig goro, brent goro – uten kokeplate.
- Kjele med lokk: et separat påbygg som viser at samme plate kan gjenbrukes.
- Kjele uten lokk: seks separate påbygg med samme kropp og plassering – tom kjele,
  gløgg, grøt, karameller, drops og svidd innhold. De fem fylte variantene er avledet
  fra det samme tomme kjelebildet. Bare innholdet skifter; svidd har litt røyk.

**Avklart stil for kjeleinnhold:** Brukeren foretrekker den opprinnelige, fine
pikselstilen i «Før»-raden i sammenligningen. Den har små, tydelige pikselgrupper og
kan beholde detaljer i mat og væske. Ikke gjør innholdet til store, grove blokker.
De grove `kjele-*-lag-v2.png`-variantene er forkastet; katalogen bruker igjen de
opprinnelige `kjele-*-lag.png`-bildene. Behold metallkropp, håndtak og plassering.

Alle 16 lag bruker samme normaliserte kildekoordinater på **1254×1254 px** og samme
ferdige lerret på **384×384 px** (små kopier: 192×192). Tegn først kokeplata og deretter
påbygget med vanlig alfa-komposisjon, begge ved **x=0, y=0** og samme visningsstørrelse.
Ikke beskjær eller sentrer lagene hver for seg. Tomrommet er nødvendig for lagdelingen.
384×384 er grafikkformatet; størrelse, pris og effekt for en separat spillgjenstand er ikke bestemt.

- Oppsett, prompter og lagrekkefølge: `tools/kokeplate-lag.json` (innebygd bildegenerator).
- Originaler: `GFX_assets/planlagte/kokeplate-lag/originaler/`.
- Separate PNG-er: `client/public/art/planlagt/moduler/`.
- Samleoversikt: `GFX_assets/planlagte/kokeplate-lag/oversikt.jpg`.
- Åpne kjelevarianter, alene og på plate: `GFX_assets/planlagte/kokeplate-lag/kjele-oversikt.jpg`.
- Kontroll: `GFX_assets/planlagte/kokeplate-lag/kontroll.json`.
- Synlig glød med alle påbygg og alle fire varmenivåer: `samspill-kontroll.json` i samme mappe.
- Klargjør: `py tools/kokeplate-lag.py`; oppdater katalog: `py tools/oppdater-varekatalog.py`.

HTML-katalogen lar utvikleren velge varme og påbygg uavhengig. Visningen bruker to
faktiske PNG-lag, ikke ferdig sammensatte bilder. Dette er grafikkforslag; spillets
produksjonssystem og eksisterende kjeleimplementasjon er ikke endret.

Målet: alt nytt ser ut som det som allerede er i spillet. Det viktigste er **samme referansebilder
hver gang** og **én fast grunnprompt**.

## Fast oppsett

1. Lag et eget **prosjekt i ChatGPT** («Julemarked grafikk»).
2. Last opp som stilreferanser: `client/public/art/bod_selger.png` og et par gode varer
   (f.eks. `goods/votter.png`, `goods/glogg-kopp.png`).
3. Lim grunnprompten under inn i prosjektets instruksjoner.

### Grunnprompt (engelsk – bildemodellen følger stilord mer presist)

```text
Style guide for "Julemarked Simulator" – match the attached reference images exactly.

STYLE: Cozy pixel art, Norwegian Christmas market. Clean, readable pixel clusters,
1–2 px dark brown/near-black outline (#1d1a16), soft shading with 3–4 tones per color,
no dithering noise, no anti-aliased blur, no text unless asked.
PALETTE: warm and wintery – deep red (#c8102e), pine green (#2f7d4f), warm wood browns,
cream/off-white (#f4ecd2), gold (#e0b02c), cool snow blues/lilacs for shadows.
Saturated but not neon.
EXCEPTION: electrical equipment and tools are practical, neutral and non-festive.
Use graphite, warm grey, off-white and muted blue with restrained safety accents;
no Christmas motifs, snow, bows or knitted decoration on these objects.
LIGHT: warm light from the upper left, soft shadow on the lower right.
No cast shadow on the ground (the game adds shadows itself).
CAMERA: straight-on front view, slightly from above (about 15°), like seen across
a market counter. No perspective distortion, no dramatic angles.
ORIENTATION: align objects with the game grid. Keep their main axes horizontal or
vertical; avoid diagonal placement or rotation unless explicitly requested.
The screwdriver must lie horizontally, lengthwise, with its shaft parallel to the grid.
SCALE: the object fills its grid cells with ~8% margin and sits on the bottom edge
(as if standing on a shelf). Keep the pixel art chunky enough to survive being shrunk to
128 px per grid cell.
BACKGROUND: fully transparent PNG. Nothing else in the image: no floor, no table,
no frame, no extra props.
CONSISTENCY: same pixel size, outline thickness and palette as the references.
One object per image, centered.
```

### Per gjenstand

```text
Make: [navn], [hva det er / materiale / farger].
Grid size: [B]×[H] cells (aspect ratio [B]:[H]).
```

## Størrelser spillet bruker

**Retning i rutenettet:** Spillet opererer i et grid. Hold gjenstandenes hovedakser
vannrette eller loddrette, og bruk minst mulig grafisk skråstilling. Unngå diagonal
plassering eller rotasjon med mindre det er uttrykkelig ønsket. Skrutrekkeren skal
ligge vannrett på langs, med skaftet parallelt med rutenettet. Dette gjelder retningen
i bildet; kameravinkelen litt ovenfra beholdes.

| Type | Piksler | Eksempler |
|---|---|---|
| 1×1 rute | 128×128 | drops, julekule, batteri, Bipps-terminal |
| 1×2 (høy) | 128×256 (eller 128×192) | gløggflaske, sjokolade |
| 2×1 (bred) | 256×128 | grenuttak, skrutrekker, avis, skilt |
| 4×1 (lang) | 512×128 | ladestasjon |
| 2×2 | 256×256 | votter, sikringsboks, poser |
| 3×2 | 384×256 | bakemaskin, posebretter |
| 3×3 | 384×384 | kjele, dekormaskin, kartong |
| 4×3 | 512×384 | strikkemaskin |
| 4×4 | 512×512 | plastboks med lokk |
| Lag over hele boden | 1536×1024 | hovedforgreneren på høyre bordben, lyslenke, postkasse |

ChatGPT lager bare 1024×1024, 1536×1024 eller 1024×1536. Be om kvadrat for varer og skaler ned
selv med **nearest neighbor** (ikke bilinear/bicubic – da blir pikslene uskarpe).

**Originaler vs. spillfiler:** Ta vare på originalene i stor størrelse (minst 256 px per rute,
gjerne det ChatGPT leverer) i `GFX_assets`. Spillet bruker 128 px per rute – det er allerede mer
enn dobbelt så stort som en rute vises på skjermen, også på telefon, og holder filene små.
Skaler alltid ned med et helt tall (1024 → 256 → 128) med nearest neighbor.
Tabellen over er størrelsen på **spillfilene**.

> **Bruk helst `tools/pixelify.py` i stedet for ren nearest-neighbor-skalering** (se neste
> seksjon). Den gir et mer «ekte» pixel art-uttrykk og binder alle assets til samme palett.

## Spillstørrelse: `tools/spillbilder.py` (kjør etter nye bilder)

Rutenettene og bordet viser ikke originalene, men ferdig nedskalerte kopier i `art/spill/…`
(64 px per rute av tingens fotavtrykk, laget med pikselsnitt). Da blir alle like skarpe med
`image-rendering: pixelated`. **Etter at et bilde er lagt inn eller en størrelse er endret:**
`py tools/spillbilder.py` (oppdaterer også `client/spillbilder.json`). Bilder uten kopi vises som før.

## Ekte pixel art fra AI (`tools/pixelify.py`)

AI lager et *bilde av* pixel art, ikke ekte pixel art: tusenvis av farger, myke/anti-aliasede
kanter («smudge» når man skalerer) og ingen fast pikselrute. `tools/pixelify.py` fejker ekte
pixel art i fire steg:

1. **Area-nedskaler** til lav intern oppløsning (default 64 px/rute) – snitter bort blur i
   stedet for å plukke uskarpe piksler slik ren nearest-neighbor gjør ved nedskalering.
2. **Perseptuell palett-remap** (Lab/nærmeste) mot en kanonisk palett i `tools/palett.json`.
3. **Alfa-terskel** – binariserer gjennomsiktighet og fjerner myke kantpiksler.
4. **Nearest-opp** til spillstørrelse – harde, like store piksler.

Typisk faller en vare fra 10 000–20 000 farger til ~20–34, fra én felles palett.

### To paletter, valgt etter mappe

- **Varm** (`goods/`, `ravarer/`, poser, skilt, avis, …): festlige julefarger – rød, grangrønn,
  krem, gull, snøblått, pluss hudtoner og en kald blåaksent.
- **Nøytral** (`elektro/`, `verktoy/`, `maskiner/`, `power/`, `devices/`, `kjele/`,
  `posebretter/`, `innmat/`, samt kartong/plastboks/safe/nøkkelkrok/søppelkasse): grafitt,
  metall, messing og dempede sikkerhets-LED-er. Holder elektro/verktøy «praktisk, ikke julete».

Begge deler **samme konturfarge (`#1d1a16`) og nøytraler**, så alt føles som én verden.
Verktøyet velger palett automatisk fra stien; overstyr med `--palett varm|noytral`.
Referanse-swatcher: `tools/palett-varm.png` og `tools/palett-noytral.png`
(regenerer med `python tools/pixelify.py --swatches tools`).

### Bruk

```bash
# stor original -> spillfil (oppgi rutenett):
python tools/pixelify.py GFX_assets/ChatGPT/vare.png client/public/art/goods/vare.png --rute 2x2

# enkeltfil som allerede er spillstørrelse (128 px/rute):
python tools/pixelify.py inn.png ut.png

# hel mappe (speiler treet, auto-palett, hopper over bg/ og .jpg):
python tools/pixelify.py --batch GFX_assets/ChatGPT client/public/art

# grovere nivå (32 px/rute) – bare for enkle, store former, ALDRI tekst/finmønster:
python tools/pixelify.py inn.png ut.png --div 4
```

**Regler:** 64 px/rute (`--div 2`) er gulvet og trygt for alt, også tekst (KIWI) og fint
mønster (lusekofte). `--div 4` smuldrer tynne detaljer. Bakgrunner (`bg/`, `.jpg`) skal
**ikke** kjøres gjennom – de skal være myke. Krever `Pillow` + `numpy`.

**Bare små grid-varer – ikke store scene-/struktur-/UI-assets.** Batch hopper automatisk
over filer der største side er over `maks_dim` (600 px i `palett.json`). Store, myke flater
(boden `bod_selger.png`, telefonrammen, postkassa, lyslenkene, bilene, store ark) blir
«rustne» og får banding av den lille paletten, så de skal beholdes som originale, høyoppløste
bilder. Ekte grid-varer er ≤512 px og går fint gjennom. Kjører du en enkeltfil manuelt,
gjelder ikke grensa – da er det ditt ansvar å ikke pixelifisere et stort scene-asset.

## Gjenstående grafikk-ønsker

### ✅ I bruk (20.11.2026): prisliste på fronten av disken (grafikk klar 19.11.2026)

Kundene ser boden forfra (`art/bod/<gate>-front.png`). Midt på fronten, under bordplata, henger en
**prisliste** med varene som ligger på disken. Spillet skriver selve teksten (varenavn og pris), så
bildet skal ha en **tom skriveflate** – ingen tekst, tall eller bokstaver. Trykk på lista åpner hele
lista i eget vindu når ikke alt får plass. Nå tegnes den midlertidig med CSS (mørk tavle med brun ramme).

- **Én variant per gate**, i samme stil som fronten:
  - **Hovedgata** (`prisliste-hovedgate.png`): svart kritttavle med smal forgylt ramme, liten granbar-/stjernepynt øverst.
  - **Sidegata** (`prisliste-sidegate.png`): malt treplate (mørk blågrå) med brun treramme, to spiker øverst.
  - **Bakgata** (`prisliste-bakgate.png`): en bit pappkartong eller værbitt planke festet med tape/spiker, litt skjev.
- **Størrelse:** ca. **330 × 160 px** i bodbildets målestokk (1536×1024), dvs. ca. 21 % av bodbredden
  og 15 % av høyden. Gjerne laget dobbelt så stor (660 × 320) og skalert ned.
- **Skriveflate:** jevn og rolig, minst 85 % av bredden og 75 % av høyden, så 5 linjer tekst i
  hvit/kremfarget monospace får plass. Ingen mønster eller skygger i selve flaten.
- **Plassering:** sentrert på boden (x ≈ 830 – boden står ikke midt i bildet; stolpene ved x 294 og 1366), øverst ved y ≈ 660. Skal ikke dekke bordbena.
- Transparent bakgrunn, samme pikselstil og lysretning (oppe til venstre) som bodene. Ingen tekst.
- Filer: originaler i `GFX_assets/bodvarianter/prisliste/`, spillfiler i `client/public/art/bod/`.

De tre prislistene er laget med den innebygde bildegeneratoren og bodene som stilreferanser.
Store genererte originaler er bevart som `prisliste-<gate>-original.png`.
Ferdige 660×320-filer og `forhandsvisning.png` ligger i originalmappen.
330×160-filer ligger i `client/public/art/bod/` med navnene angitt over.
Alle har transparent ytterområde og en helt ensfarget, tom skriveflate på 87,9 % av
bredden og 76,9 % av høyden. Skrivefelt i spillfilene er x=20, y=22, bredde=290,
høyde=123 px. Størrelse, alfa og skriveflate er kontrollert, og samlebildet er visuelt gjennomgått.
Prompter og oppsett ligger i `GFX_assets/bodvarianter/prisliste/prompter-og-oppsett.json`.
Grafikkfilene er klare for bruk. Visningskoden bruker fortsatt CSS-tavlen.


### ✅ Grafikk klar: torget i snøvær, sludd og storm (14.11.2026)

**12 nye værbakgrunner:** snøvær, sludd og storm for hver av de fire døgnvariantene
morgen (07–10), dag (10–15), kveld (15–21) og natt (21–07).
Hvert bilde er redigert fra den tilsvarende eksisterende døgnbakgrunnen.
Samme utsnitt, perspektiv og motiv: hus, stabbur, kirke, juletre, lykter og boder beholder plasseringen.
Nattvariantene har fortsatt lukkede markedsboder. Ingen ny bod, bil eller bøtte i forgrunnen.

- **Snøvær:** fallende snø, frisk snø og overskyet vinterlys.
- **Sludd:** våt snø, regn/sludd, slaps og grunne vannpytter med lysreflekser.
- **Storm:** mørke skybånd og kraftig skrått snøfokk; bygningene står intakte.
- **Spillklare filer:** `client/public/art/bg/marked-{sno,sludd,storm}-{morgen,dag,kveld,natt}.jpg`.
- **Format:** ugjennomsiktig, 1672×941 px; fin pikselstil, uten grov varepalett eller `pixelify.py`.
- **Originaler:** `GFX_assets/planlagte/marked-vaer/originaler/`.
- **Sammenligning:** `GFX_assets/planlagte/marked-vaer/oversikt.jpg`, fire originaler + tolv værbilder.
- **Prompter:** `tools/marked-vaer.json` (innebygd image_gen). Klargjøring: `tools/marked-vaer.py`.
- **Kontroll:** `GFX_assets/planlagte/marked-vaer/kontroll.json`.

HTML-katalogen har en egen værforhåndsvisning med valg av vær og døgnvariant, ved siden av originalen.
**Grafikken er klar, men værsystemet er ikke implementert.** Dagens fire bakgrunner og spillets
valg av døgnbakgrunn er beholdt. Vær på bodtak, stormskader og våte varer er egne senere oppgaver.

### ✅ I bruk (12.11.2026): torget om morgenen, kvelden og natta

**I spillet:** `art/bg/marked-{morgen,dag,kveld,natt}.jpg`; fargelaget over kveld/natt er fjernet.

**✅ Ferdig i `GFX_assets/ChatGPT`:** `marked-morgen.png`, `marked-kveld.png`
og `marked-natt.png`, alle ugjennomsiktige PNG-er på **1672×941 px**.
Dagbildet er brukt direkte som redigeringsreferanse; utsnitt og plasseringer er
visuelt kontrollert mot dagversjonen. Morgen har rosa/ferskenlys, kveld har
blålilla skumring og varme lykter, natt har stjerner, måne og lukkede markedsboder.
Oversikt med dagbildet: `marked-dognvarianter-oversikt.jpg`.
Genererte originaler er bevart som `marked-{morgen,kveld,natt}-original.png`.
Prompter og oppsett: `marked-og-bilspor-prompter.json`.
Kontroll: `marked-og-bilspor-kontroll.json`. Ikke kjørt gjennom `pixelify.py`.
Klare for innlegging; spillfiler og Aseprite-fila er ikke endret.

Den nye layouten (`GFX_assets/ChatGPT/Ny Layout.aseprite`, lerret **1672×941 px**) bruker
laget «Background» som bakgrunn: `client/public/art/bg/marked-dag.jpg`. Det finnes bare i dagslys;
spillet legger i dag et blått fargelag over om kvelden og natta. Vi trenger tre versjoner til:

- `GFX_assets/ChatGPT/marked-morgen.png`: tidlig morgen (cirka kl. 07–09), lav, rosa-oransje sol
  fra venstre, lyseblå himmel som går mot fersken nederst. Gatelyktene er fortsatt tent, men svakt.
  Noen vinduer lyser.
- `GFX_assets/ChatGPT/marked-kveld.png`: skumring (cirka kl. 15–18, mørkt tidlig i desember),
  dyp blå-lilla himmel med litt oransje nede i horisonten. Alle gatelykter og de fleste vinduer
  lyser varmt gult. Markedsbodene i bakgrunnen har lysslynger som lyser.
- `GFX_assets/ChatGPT/marked-natt.png`: natt, mørk marineblå himmel med stjerner og gjerne månen.
  Gatelykter og noen vinduer lyser; snøen får kalde blå skygger med varme lysflekker under lyktene.
  Bodene i bakgrunnen er stengt (lysslyngene av eller svake).

**Krav, felles for alle tre:**
- Nøyaktig samme motiv, utsnitt og perspektiv som dagversjonen, piksel for piksel: hus,
  stabbur, juletre, kirke og boder står på samme sted. Bare lys, farger, himmel og vinduer endres.
  Legg dagversjonen ved som referanse og be om «same image, different time of day».
- Samme lerret: 1672×941 px, ugjennomsiktig. Ingen bod, bil, bøtte eller hjulspor i forgrunnen
  (de er egne lag i spillet).
- Snøplassen i forgrunnen (nederste 40 %) skal være rolig, som i dagversjonen.
- Fin pikselstil som dagversjonen, ikke gjennom `pixelify.py` (store flater blir grove).

Spillet bytter bakgrunn etter tid på døgnet (`body[data-daypart]` i `style.css`); når de tre er
levert, blir de `art/bg/marked-{morgen,kveld,natt}.jpg`, og fargelaget over kveld/natt fjernes.

### ✅ I bruk (12.11.2026): lengre hjulspor bak bilen som fader ut

**I spillet:** lagt sammen med slapsen i `art/bakke.png` (erstatter det korte sporet).

**✅ Ferdig i `GFX_assets/ChatGPT`:** `bilspor-lange.png`, transparent **1672×941 px**.
To loddrette dekkspor med gråblå/brun slaps og lyse snøkanter, sentrert ved
x=75 og x=265. Hvert spor er plassert i et 120×241-felt fra y=700, slik at
de dekker hjulplasseringene og blir litt bredere nedover. Alfa avtar gradvis;
de svakeste pikslene er ryddet bort og nederkanten er helt gjennomsiktig.
Forhåndsvisning på dagbakgrunnen: `bilspor-lange-forhandsvisning.png`.
Stor generert original: `bilspor-lange-original.png`.
Prompter/oppsett og kontroll: `marked-og-bilspor-{prompter,kontroll}.json`.
Ved innlegging: erstatt det gamle «Bil_spor»-laget, behold «Bakke_slaps»,
og legg sporene bak bilene og leveransene. Aseprite-fila og spillfiler er ikke endret.

Dagens hjulspor (laget «Bil_spor» i Ny Layout, 322×66 px ved x 15, y 701) er bare en kort
flekk under bakhjulene og ser ut som en grå klatt. Ønsket:

- To tydelige hjulspor fra bakhjulene som går **rett nedover mot nederste kant** av bildet
  (fra y ≈ 700 til y ≈ 941), litt bredere nederst (nærmere kameraet).
- Sporene **fader gradvis ut** nedover: tydelige under bilen, nesten borte nederst
  (gjennomsiktigheten øker jevnt).
- Sammentrykket, litt gråblå/brunlig slaps med mønster fra dekkene og små kremhvite snøkanter
  langs sidene; samme snøfarger som slapsen under boden («Bakke_slaps»).
- Hjulene står ulikt for de fire bilene, men omtrent ved **x 40–110** og **x 230–300**
  (se lagene «Bil_*» i Ny Layout). Lag sporene så brede at de dekker alle fire bilene.
- Vareposene som blir levert, står i snøen under bilen, så sporene skal ikke være for urolige der.
- Lever som gjennomsiktig PNG i **fullt lerret 1672×941 px**, med sporene på plass:
  `GFX_assets/ChatGPT/bilspor-lange.png` (gjerne også som laget «Bil_spor» i Aseprite-fila).
  Spillet legger det i `art/bakke.png` sammen med slapsen.

### Ferdig laget: ny søppelbøtte, tom og full, med snø og julevarer (versjon 2)

**✅ Ferdig i `GFX_assets/ChatGPT`:** `soppelkasse-tom.png` og `soppelkasse-full.png`,
begge **802×1264 px**, samme stående format som dagens søppelbøtte i spillet.
Galvanisert stål med loddrette ribber, sidehåndtak og svart pose brettet over kanten;
nøytral palett, fin pikselstil og tynn mørkebrun kontur som passer bodforslaget.
Begge har nå små snøansamlinger rundt bunnen, med kremhvite topper og blå/lilla
skygger som ved bodens bordben. Full versjon har rester av eksisterende julevarer:
skåret gløggkopp med snøkrystallmotiv, pepperkakerester, brukket polkagris, sprukket
rød julekule og en slitt kremhvit/rød vott, med varebildene som referanser. Ingen tekst.
Begge har transparent ytterområde, samme lerret, plassering og bunnlinje. Metallkropp
og håndtak er identiske, og snøen nederst er lik; bare poseåpning og innhold skifter.
Behold hele lerretet, eller bruk én felles beskjæring for paret, så bøtta ikke hopper
eller endrer størrelse ved tilstandsbytte. Store `*-original.png` er bevart.
Tidligere varianter uten snø/generisk avfall er bevart som `soppelkasse-tom-uten-sno-v1.png`
og `soppelkasse-full-generisk-v1.png`.
Oversikt: `soppelkasse-sno-julevarer-oversikt-v2.jpg`.
I bodscenen: `soppelkasse-sno-julevarer-ved-boden-v2.png`.
Prompter: `soppelkasse-sno-julevarer-prompter-v2.json`.
Kontroll: `soppelkasse-sno-julevarer-kontroll-v2.json`.
Klar til `art/soppelkasse-{tom,full}.png`; spillfilene er ikke endret i denne leveransen.

### Nye ønsker (13.11.2026): kuponger, grenuttak og ikoner i varemenyen

Kuponger, grenuttaksvarianter, varemenyikoner og boksinndeleren er nå laget.
Planen for spillet står i `VAREPLAN.md` («Varemeny, plastbokser og boksinndeler»).

**Rabattkupongen** (`art/verktoy/kupong.png`, 2×2 i spillet). I dag er det én felles kupong for alle butikkene.
Ingen tall eller tekst i bildet, som før (se «Spesifikasjon: rabattkupong og gavekort»).

- **Butikkfarge:** én kupong per butikk, i butikkens farge på toppbåndet (og gjerne en svak tone i papiret):
  KIWI `#1f8f3a`, REMA 1000 `#1d3f8f`, Extra `#e30613` (med gul `#ffe600`). Filnavn: `kupong-kiwi.png`,
  `kupong-rema.png`, `kupong-extra.png`.
- **Går ikke ut på dato:** noen kuponger varer hele sesongen. De får **gullkant langs den stiplede klippelinja**
  (gull, litt glans), ellers lik kupongen for butikken. Filnavn: `kupong-kiwi-gull.png` osv.
- **Utgått på dato:** en egen variant som tydelig er ugyldig: falmet, gulnet papir og et skjevt stempel eller en
  strek over (uten tekst). Én felles eller én per butikk. Filnavn: `kupong-utgatt.png` (eller `kupong-kiwi-utgatt.png` osv.).

**✅ Grafikk klar:** ni kuponger i `client/public/art/verktoy/`, én vanlig, én med gullkant og én utgått
per butikk. Samme kvadratiske lerret, 256×256 px, transparent bakgrunn og blank midte til rabatt/dato.
Utgåtte kuponger har falmet butikkfarge og et rødt kryss uten tekst. Den opprinnelige felleskupongen er bevart.
Bildene vises i `vareliste.html` under «Ny grafikk klar». **I spillet fra 17.11.2026:** kupongen under disken bruker butikkens bilde, gullkant for sesongkuponger (gyldige til julaften) og utgått-bildet når datoen er passert.
Originaler og bildeoversikt: `GFX_assets/planlagte/kuponger-papp/`. Prompter og filoversikt:
`tools/kuponger-papp.json`. Klargjøring med prosjektets pikselpalett: `tools/kuponger-papp.py`.

**Ekstra grenuttak** (`art/elektro/grenuttak.png`, 3×2). Når det ligger under disken, viser det ikke hva som er
plugget i. Lag **fire varianter til** med 1, 2, 3 og 4 støpsler i kontaktene (fra venstre), med ledningen bøyd
ut av bildet. Samme lerret og vinkel som originalen. Filnavn: `grenuttak-1.png` … `grenuttak-4.png`.

**✅ Grafikk klar:** `client/public/art/elektro/grenuttak-1.png` til `grenuttak-4.png`.
Støpslene fyller uttakene fra venstre, med separate mørke kabler bøyd opp og ut av bildet.
Kremfarget kropp, bryter og tilførselsledning følger originalen. Samme **256×128 px** transparente
lerret som originalbildet (grafikkformat 2:1; gjenstandens footprint i spillet er fortsatt 3×2).
Originalen og fire varianter vises samlet i `vareliste.html` under «Ny grafikk klar».
**I spillet fra 17.11.2026:** det ekstra grenuttaket under disken viser 1–4 støpsler etter hvor mange som er plugget inn. Store originaler og oversikt:
`GFX_assets/planlagte/grenuttak/`. Prompter: `tools/grenuttak-varianter.json`.
Klargjøring på felles lerret: `tools/grenuttak-varianter.py`.

**Ikoner i varemenyen** (små, ca. 1×1, for knapper): «Legg under disken» (en vare på vei ned under bordplata),
«Legg på bordet» (en vare på vei opp på bordplata) og gjerne «Legg i eske». Enkle, tydelige ikoner i samme stil
som app-ikonene. Filnavn: `art/ikoner/under-disken.png`, `art/ikoner/pa-bordet.png`, `art/ikoner/i-eske.png`.

**✅ Grafikk klar:** alle tre ikonene ligger i `client/public/art/ikoner/`, **128×128 px**,
med felles kremfarget, avrundet ikonplate, transparent ytterkant og tynn mørkebrun kontur.
En rød varepakke og en gyllen retningspil viser handlingen: under bordplata med pil ned,
på bordplata med pil opp, og ned i en åpen pappeske. Fin pikselstil etter telefonens app-ikoner.
Vises i en egen seksjon «Ikoner til varemenyen» i `vareliste.html`, også ved 32 og 48 px.
Brukt i varemenyen i spillet fra 17.11.2026 (vist i 32 px).
Originaler og oversikt: `GFX_assets/planlagte/varemeny-ikoner/`. Prompter og filoversikt:
`tools/varemeny-ikoner.json`. Klargjøring: `tools/varemeny-ikoner.py`.

**Boksinndeler** (ny gjenstand fra Klas Olsen, ca. 2×1): en skillevegg i hard plast til plastkassa, gjerne med
en liten etikettholder øverst. Filnavn: `art/boksinndeler.png`. **Plastkassa med faner:** plastkassa
(`art/plastboks.png`) kan få 1–2 inndelere; vurder små fane-/etikettlapper på kanten, som dokumentmappa.

### Åtte maskinmoduler – grafikk klar (14.11.2026)

**I spillet fra 17.11.2026:** sju av dem, alle tre grader. Tidsur-grafikken brukes til **Hvilemodul** (`modul_hvile`). Varslingsmodulen er ikke i bruk.

**✅ Ferdig:** åtte små kretskort etter modulidéene i `VAREPLAN.md`.
Alle er **256×256 px**, 2×2 ruter, transparent bakgrunn. Enkel har mørkegrønt kretskort,
gullkontakter nederst, monteringshull og nøytrale komponenter. Fin pikselstil etter
kassettspilleren og elektroutstyret; ingen tekst, tall, logoer eller juledekor i bildene.
Hver modul har en stor, lett gjenkjennelig komponent eller et funksjonssymbol.

| Modul | PNG under `client/public/art/moduler/` | Kjennetegn |
|---|---|---|
| Automatisk posebretting | `modul-autobretting.png` | Relé med posesymbol og små ruller |
| Strømsparemodul | `modul-stromsparing.png` | Kobberspole og grønt blad |
| Turbomodul | `modul-turbo.png` | Rød kjøleribbe og lyn |
| Langtidsmodul | `modul-langtid.png` | Gyllent timeglass |
| Termostatmodul | `modul-termostat.png` | Termometer og justeringsknott |
| Tidsurmodul | `modul-tidsur.png` | Klokke og kvartskrystall |
| Varslingsmodul | `modul-varsling.png` | Kommunikasjonsbrikke med konvolutt og antenne |
| Utmatingsmodul | `modul-utmating.png` | Eske med pil ut og oransje kontakt |

Alle har egne oppføringer i `vareliste.html`, kategori «Maskinmoduler», tydelig merket
«Planlagt – ikke implementert». Foreslått funksjon, kompatible maskiner og ulemper står
som egne felt. Prisene er ikke bestemt; effekter og balansering er fortsatt forslag.
Grafikkfilene er klare, men spilldata, modulplasser og mekanikk er ikke endret.
Originaler, oversikt og kontroll: `GFX_assets/planlagte/maskinmoduler/`.
Prompter og katalogdata: `tools/maskinmoduler.json`. Klargjøring: `tools/maskinmoduler.py`.

**✅ Tre visuelle grader per modul (14.11.2026): Enkel → Utvidet → Fullutstyrt.**
Flere små elektroniske komponenter fra lav til høy grad, med kortfarge etter grad:
**Enkel: grønn → Utvidet: blå → Fullutstyrt: lilla.** Selve kortflaten skifter farge;
komponenter, funksjonssymbol, gullkontakter, omriss og plassering beholdes.
Ingen nye graderammer, merker, glød eller større hovedkomponenter.
Alle åtte modultyper og alle tre grader opptar **2×2 ruter**, med **256×256 px** PNG.
Totalt **24 bilder**. De opprinnelige grønne kildene er bevart; nye blå/lilla kilder
har suffiks `-bla-v2` og `-lilla-v2`. Spillfilene heter fortsatt
`modul-<type>.png`, `modul-<type>-utvidet.png` og `modul-<type>-fullutstyrt.png`
i `client/public/art/moduler/`. Alle grader bruker samme utsnitt og plassering per modul.

Katalogen viser tre navngitte varianter og et sammenligningsbilde under hver av de åtte
modulene. Gradene er grafikkforslag; forskjeller i pris og effekt er ikke bestemt.
Samlet oversikt: `GFX_assets/planlagte/maskinmoduler/grader-oversikt.jpg`.
Sammenligning per modul: `<modul_id>-grader.jpg` i samme mappe.
Prompter og grader: `tools/maskinmoduler.json`. Fargeendringer med innebygd image_gen:
`tools/maskinmodul-farger.json`. Klargjøring: `tools/maskinmodul-grader.py`.
Kontroll: `grader-kontroll.json`. `enkel-sjekksummer.json` dokumenterer de tidligere
128×128-filene før oppskaleringen til 2×2. Spilldata og mekanikk er ikke endret.


### Kassettspiller – grafikk klar (14.11.2026)

**I spillet fra 17.11.2026** (se `VAREPLAN.md`): av-bildet når den står, på-bildet når den spiller, og piratbildet når en piratkassett spiller.

**✅ Ferdig:** `client/public/art/maskiner/kassettspiller-av.png`,
`kassettspiller-pa.png` og `kassettspiller-pa-piratkassett.png`, alle
**256×128 px**, 2×1 ruter, transparent bakgrunn.
Lav, bred spiller i grafitt og kremgrå plast, med lukket kassettluke, synlige spoler,
høyttalergrill, volumknott og fire mekaniske knapper. På-versjonen har gul indikator
og inntrykt spillknapp. På-bildene viser den innsatte kassetten bak glasset:
vanlig kassett med kremetikett og rød stripe eller piratkassett med slitt etikett,
teip og hodeskalle (oppdatert 17.11.2026). Samme lerret, utsnitt og skalering i alle tilstander.
Nøytral, fin pikselstil uten julepynt eller tekst. Ingen ledning i inventarbildet.

Lagt inn i `vareliste.html` under «Kassettspiller», tydelig merket «Planlagt – ikke implementert».
Planlagt hos Klas Olsen; pris ikke bestemt. Spiller én kassett, bruker lite strøm og kan spise båndet.
Spilldata og mekanikk er ikke endret. Vanlig kassett og piratkassett er også tegnet; se egen serie under.
Originaler og oversikt: `GFX_assets/planlagte/kassettspiller/`.
Prompter og katalogdata: `tools/kassettspiller.json`. Klargjøring: `tools/kassettspiller.py`.

### Vanlig kassett og piratkassett – grafikk klar (14.11.2026)

**I spillet fra 17.11.2026:** den vanlige kassetten brukes til alle åtte sangene (og båndsalaten), piratkassetten til blandebåndet fra Fyren.

**✅ Ferdig:** `client/public/art/goods/kassett.png` og `piratkassett.png`,
begge **128×128 px**, 1×1 rute, transparent bakgrunn. Kassettform, spoler, båndvindu,
konturer og nøytrale plastmaterialer følger kassettspilleren. Samme lerret, utsnitt og
skalering for begge kassettene; hovedaksen er vannrett.

- Vanlig kassett: ryddig kremfarget etikett med smal rød stripe, uten tekst.
- Piratkassett: slitt, skjev papiretikett med teip og et lite svart piratsymbol, uten tekst.

Begge har egne oppføringer i `vareliste.html` under «Musikk», tydelig merket
«Planlagt – ikke implementert». Vanlig kassett er planlagt hos Klas Olsen/nettbutikkene,
sjeldne hos Loppemarkedet. Piratkassetten kommer fra Fyren og er luguber. Prisene er ikke bestemt.
Spilldata og musikkavspilling er ikke endret.
Originaler og oversikt: `GFX_assets/planlagte/kassetter/`.
Prompter og katalogdata: `tools/kassetter.json`. Klargjøring: `tools/kassetter.py`.

### Høyttaleranlegg – grafikk klar (14.11.2026)

**I spillet fra 17.11.2026:** paret deles i to på boden (venstre og høyre halvdel av bildet), én på hver side av bodnavnskiltet under takbjelken på dagens bod. Av, på og de fem vibrasjonsbildene (fram og tilbake) brukes. Plasseringen fra forslaget på den nye boden må flyttes når den nye scenen kommer.

**✅ Ferdig:** `client/public/art/maskiner/hoyttaleranlegg-av.png` og
`hoyttaleranlegg-pa.png`, begge **256×256 px** på samme lerret, 2×2 som foreslått i vareplanen.
To små stående kabinetter i grafitt og kremgrå plast etter kassettspilleren, med diskant,
bass og fire hjørneskruer. Revidert etter brukerens innspill: én tykkere rød/hvit tolederkabel fra midten bak
hvert kabinett, med en liten naturlig S-bøy opp mot takbjelken. De to tynne hjørnewirene
er erstattet; tidligere originaler er bevart.
Opphengstråder er deretter lagt til igjen etter brukerens skisse: to tynne grå tråder
fra øvre sider som møtes i ett festepunkt over hvert kabinett, i tillegg til rød/hvit-kabelen. Høyre høyttaler har volumknott og en liten gul indikator i
på-versjonen. Venstre er uendret. Transparent bakgrunn, ingen tekst eller svevende lydsymboler.

**Plasseringsforslag etter brukerens innspill:** under takbjelken, på hver side av
bodnavnskiltet, nærmere midten. Stolpene skal holdes fri til postkassa og etterlysningsplakaten.
Høyttalerne er separate fra bodbildet, og selve spillplasseringen er ikke implementert.
Skissen bruker V12-forhåndsvisningens 2048×1152-lerret: venstre høyttaler x1080,y296,
høyre x1482,y296, begge 60×135 px inkludert kabler og trekantoppheng. Dette er skissekoordinater, ikke nye koordinater for
spillets eksisterende 1536×1024-bod.

Lagt inn i `vareliste.html` under «Høyttaleranlegg», med begge tilstander og plasseringsskisse.
Merket «Planlagt – ikke implementert». Kjøpes hos Klas Olsen; pris og mekanikk ikke ferdigstilt.
Originaler, oversikt og plasseringsbilder: `GFX_assets/planlagte/hoyttaleranlegg/`.
Prompter og plasseringsdata: `tools/hoyttaleranlegg.json`. Klargjøring: `tools/hoyttaleranlegg.py`.
Spillkode, bod og eksisterende apparater er bevart.

**✅ Fem ekstra vibrasjonsbilder:** `art/maskiner/hoyttaleranlegg-spiller-1.png` til
`hoyttaleranlegg-spiller-5.png`, alle 256×256 px på samme lerret og med samme utsnitt
som av/på. Membranene vises trukket inn, litt inn, i midtstilling, litt ut og skjøvet ut.
Kabinett, trekantoppheng, rød/hvit-kabel og gul indikator beholdes; kun elementenes
form og skygger varierer. Katalogen har nå sju bildefiler totalt og en animert forhåndsvisning.
Forhåndsvisning: `GFX_assets/planlagte/hoyttaleranlegg/vibrasjon.gif`. Fem bilder samlet:
`vibrasjonstrinn.jpg`. Løkka bruker rekkefølgen 3–4–5–4–3–2–1–2, 70 ms per bilde.
Dette er et grafikkforslag; avspilling i spillet er ikke implementert.


**Digitalklokke på boden** (14.11.2026, planen står i `VAREPLAN.md`). En liten digital LED-klokke som henger på
bodkanten **til venstre for alarmen** (alarmen sitter øverst på venstre stolpe), festet på samme måte. Tegnes som et
**lag i full bodstørrelse** (samme lerret og koordinater som `devices/alarm-av.png` / `alarm-pa.png`), så den legges
rett over boden. Ingen tall i bildet: spillet skriver klokkeslettet i displayet selv, så la LED-feltet være mørkt og tomt.

- `art/devices/klokke-av.png`: uten strøm, mørkt display.
- `art/devices/klokke-pa.png`: med strøm, displayet lyser svakt rødt (bakgrunnsglød uten sifre).
- `art/devices/ikon-klokke.png`: lite butikkikon til Klas Olsen, som `ikon-alarm.png`.

**✅ I spillet (17.11.2026):** lagene flyttes med samme `SHIFT.alarm` som alarmen, og sifrene skrives i `CLOCK_DISPLAY` (shared/products.ts).

**✅ Grafikk klar (14.11.2026):** alle tre bildefilene over er laget og lagt inn i
`vareliste.html` under «Digitalklokke på boden», merket «Planlagt – ikke implementert».
Av/på er transparente **1536×1024 px** lag i samme koordinatsystem som boden og alarmen.
Klokka ligger til venstre for alarmen: hele laget har synlig område omtrent
**x122–277, y326–378**, inkludert festebrakett og ledning.
**Rettet 14.11.2026:** ledningen går fra nedre høyre side og vannrett mot høyre,
ikke ned under klokka. Samme løsning brukes i av/på-bildene og butikkikonet. Av/på bruker ett felles
utsnitt og samme skalering fra generert original, uten individuell flytting.
Et konservativt tomt skrivefelt for spillets sifre er **x135, y340, bredde 74, høyde 24**.
Av er mørk burgunder/svart; på har svak rød bakgrunnsglød inni det samme feltet.
Ingen tall, kolon eller segmentplassholdere er tegnet. Butikkikonet er **128×128 px**.
Originaler, plasseringsbilder med bod/alarm og oversikt:
`GFX_assets/planlagte/digitalklokke/`. Prompter og plasseringsdata: `tools/digitalklokke.json`.
Klargjøring: `tools/digitalklokke.py`. Bod, alarm og spillkode er bevart.


**✅ Boksinndeler – grafikk klar:** `client/public/art/boksinndeler.png`, **256×128 px**,
transparent bakgrunn. En løs skillevegg i gråblå hardplast etter plastkassas materiale,
med avstivningsribber, sidefester og en liten etikettholder med blank kremfarget lapp øverst.
Planlagt gjenstand fra Klas Olsen, pris ikke bestemt. Én inndeler gir én fane; maks to
inndelere og tre faner per plastkasse. Ca. 2×1 er en skissestørrelse.
Lagt inn i `vareliste.html`, tydelig merket «Planlagt – ikke implementert».
Original: `GFX_assets/planlagte/originaler/boksinndeler.png`. Prompter: `tools/boksinndeler.json`.
Klargjøring: `tools/boksinndeler.py`. Grafikken til plastkassa og spilldata er bevart.

**✅ Plastkassa med faner – grafikk klar:** `client/public/art/plastboks-2-faner.png`
og `plastboks-3-faner.png`, begge **512×512 px**, transparent bakgrunn på samme lerret som
originalen. To og tre synlige faner totalt, med blanke kremfargede etikettholdere over
lokkets bakkant. To faner tilsvarer én boksinndeler; tre tilsvarer to inndelere.
Originalens gråblå kropp, kremfargede lokk, ribber, låseklips og bunnlinje følger med.
Originalbildet `plastboks.png` er bevart og har ingen synlige faner. De nye tilstandene
vises sammen med originalen i `vareliste.html` under «Ny grafikk klar», tydelig merket som
ikke tatt i bruk i spillet. Spilldata er bevart.
Originaler, oversikt og kontroll: `GFX_assets/planlagte/plastboks-faner/`.
Prompter og filoversikt: `tools/plastboks-faner.json`. Klargjøring: `tools/plastboks-faner.py`.

### Øvrige ønsker

Status for tidligere ønsker om ny/oppdatert grafikk:

- **✅ Flatpakket papp – grafikk klar** (`art/goods/flatpakket-papp.png`, 2×1, 256×128 px):
  en flat, sammenbrettet brun pappkartong med synlige brettekanter og brukt tape. Nøytral, uten julepynt.
  I spillet fra 17.11.2026 (id `flatpakket_papp`, det Brettemaskinen lager av en tom kartong).
- **✅ Knust pepperkakehus** (`art/goods/pepperkakehus-knust.png`, 2×2, 256×256 px): laget av
  `tools/knust-pepperkakehus.py` ved å kutte `goods/pepperkakehus.png` i biter og strø smuler rundt.
  Tyven etterlater det på bordet. Kan tegnes på nytt senere.
- **Brettemaskinen – dagens grafikk beholdes** (bekreftet 14.11.2026; tidligere «Posebretter», `art/posebretter/off.png` + `on.png`): samme
  maskin, men den bretter nå både poser og pappkartonger. Navnet er endret i spillet; grafikken
  er god nok foreløpig. Nytegning står ikke i den aktive grafikkøen.
- **Større maskiner – dagens grafikk beholdes** (bekreftet 14.11.2026): footprinten er økt – bakemaskin 3×2 → **4×3**, dekormaskin 3×3 → **3×4**,
  strikkemaskin 4×3 → **5×3**. Bildene er gode nok foreløpig; nytegning står ikke i den aktive grafikkøen.
  Gjeldende filer: `maskiner/bakemaskin{,-pa}.png`, `maskiner/dekormaskin{,-pa}.png`, `maskiner/strikkemaskin{,-pa}.png`.

## Bakgrunnen (markedet bak boden)

**Nyeste bodforslag, versjon 12 – under vurdering:** Boden er nytegnet bredere
og høyere med versjon 11 som stilreferanse, ikke strukket fra den gamle boden.
Ønsket var cirka 20 % bredere og 5 % høyere; synlig silhuett er målt til
18,1 % større bredde og 5,7 % større høyde. Takstolpene er høyere, mens
diskplatens overkant fortsatt ligger ved scene-y≈643,5. Fin pikselstil,
langt rødt skjørt og snø rundt bena er beholdt.
Fil: `GFX_assets/ChatGPT/bod-bredere20-hoyere5-v12.png` (transparent, 1844×1192 px).
Scene: `bod-bredere20-hoyere5-forhandsvisning-v12.png` (2048×1152 px).
Sammenligning ved lik diskhøyde: `bod-v11-v12-sammenligning.jpg`.
Boden tegnes ved x=481, y=27, størrelse 1660×1073; lokal diskoverkant y=685.
Maskinstørrelser og plasseringer er beholdt. Søppelbøtta er flyttet 55 px til
venstre for å gi plass til det bredere venstre benet. Bil og hjulspor står som før.
Generert original: `bod-bredere20-hoyere5-v12-malrettet-original.png`.
Prompter og oppsett: `bod-v12-oppsett-prompter.json`. Kontroll: `bod-v12-kontroll.json`.
Tidligere varianter er bevart. Spillkoden er ikke endret.

**Tidligere bodforslag, versjon 11:** Samme høye stolper og
proporsjoner som versjon 10, men mindre pikselgrupper og finere materialdetaljer
etter søppelbøtta og varene som stilreferanser. Treverk, granbar, snø og stoffolder
er bearbeidet med høyere detaljtetthet. Konturen er fortsatt tynn og mørkebrun.
Fil: `GFX_assets/ChatGPT/bod-finpiksel-v11.png` (1536×1120 px).
Scene: `bod-finpiksel-forhandsvisning-v11.png` (2048×1152 px).
Detaljer ved samme visningsstørrelse: `bod-v10-v11-detaljsammenligning.jpg`.
Boden tegnes ved x=620, y=72, størrelse 1382×1008; diskplatens overkant ligger
ved scene-y≈643,5, under én piksel fra tidligere høyde. Alt annet står som før.
Prompter og oppsett: `bod-v11-oppsett-prompter.json`. Kontroll: `bod-v11-kontroll.json`.
Stor generert original og tidligere varianter er bevart. Spillkoden er ikke endret.

**Tidligere bodforslag, versjon 10, med V8 som utgangspunkt:**
De loddrette stolpene mellom disken og taket er forlenget, så hele taket løftes.
V8-takets bredde og takvinkel er beholdt; dette er høyere stolper, ikke en brattere
takgavl. Treverket har litt flere årringer, kvister og detaljer, med tynnere mørkebrun
kontur og fortsatt tydelig pikselstil. Langt rødt skjørt og snø rundt bena er beholdt.
Fil: `GFX_assets/ChatGPT/bod-v8-hoyere-stolper-v10.png` (1536×1120 px).
Scene: `bod-hoyere-stolper-forhandsvisning-v10.png` (2048×1152 px).
Sammenligning med V8 ved lik diskhøyde: `bod-v8-v10-sammenligning.jpg`.
Boden tegnes ved x=620, y=75, størrelse 1382×1008. Diskplatens overkant ligger
ved lokal y=632, som gir uendret scene-y=643,8. Maskiner, bil og hjulspor står
som før; sceneprøven bruker nå den nye søppelbøtta med snø og julevarer.
Prompter og oppsett: `bod-v10-oppsett-prompter.json`. Kontroll: `bod-v10-kontroll.json`.
Original og tidligere forslag er bevart; spillkoden er ikke endret.

**Tidligere bodforslag, versjon 9:** Finere pikselgrupper og
tynnere mørkebrune konturer, litt bredere bod og høyere møne. Det lange røde
skjørtet og snøen rundt bena er beholdt. **Diskplatens høyde er uendret i scenen.**
Fil: `GFX_assets/ChatGPT/bod-finere-bredere-hoyere-tak-v9.png` (1536×1120 px).
Forhåndsvisning: `bod-finere-hoyere-tak-forhandsvisning-v9.png` (2048×1152 px).
Bakgrunn, hjulspor, bil, søppelbøtte og maskinplasseringer fra versjon 8 er beholdt.
Bodens lerret har mer plass over taket. Den tegnes ved x=620, y=84, størrelse
1382×1008 i scenen; diskplatens målte overkant ved lokal y=622 gir scene-y=643,8,
samme høyde som tidligere. Behold dette ankeret ved innlegging.
Prompter og oppsett: `bod-v9-oppsett-prompter.json`. Kontroll: `bod-v9-kontroll.json`.
Generert original og tidligere forslag er bevart. Spillkoden er ikke endret.

**Bakgrunn og sceneoppsett, versjon 8:** Bred scene på
**2048×1152 px (16:9)**, med tydelig pikselstil etter grunnprompten igjen:
rene pikselgrupper, mørk brun kontur og få avgrensede skyggetoner.
Ny bod: `GFX_assets/ChatGPT/bod-piksel-langtskjort-snofot-v8.png` (1536×1024 px),
med langt rødt skjørt og små snøansamlinger rundt bena. Ny bakgrunn med mer
bebyggelse, to stabbur, trehus og flere markedsboder, og langt færre trær:
`bakgrunn-bygg-stabbur-boder-v8.png` (2048×1152 px).
Samlet skisse: `bod-bygg-bilspor-forhandsvisning-v8.png`.
Boden står ved x=620, y=165, skala 0,9, altså **35 px lenger ned enn versjon 7**.
Maskinene følger samme skalering. Bil og bøtte ligger innenfor scenen.
Hjulspor er et separat transparent lag, `bilspor-under-varebil-v8.png`
(2048×1152 px), lagt rett under bakdekkene på den elektriske varebilen. De to
sporene starter ved x=153/440, y=1002, hver 58×140 px, og ligger bak bilen.
Store genererte originaler og tidligere versjoner er bevart. Forhåndsvisningen
bruker nearest neighbor for å bevare pikseluttrykket; store strukturer og
bakgrunn er ikke presset gjennom varepaletten i pixelify.py.
Prompter og oppsett: `bod-bygg-bilspor-v8-oppsett.json`.
Kontroll av transparente bilder: `bod-bilspor-v8-kontroll.json`.
Ved innlegging må boden være et eget indre lag med sitt eksisterende rutenett,
mens bil og bøtte plasseres i den brede hovedscenen. Dagens bil ligger delvis
utenfor 3:2-scenen; bare å bytte bakgrunn løser ikke den beskjæringen.
Dette er en plasseringsskisse, ikke en endring av spillkode.

**Tidligere designforslag 11.11.2026, versjon 6:** Ny høybeint bod i en
illustrert mellomstil mellom den grove pikselversjonen og den realistiske versjonen,
med langt rødt skjørt og små snøansamlinger rundt bena:
`GFX_assets/ChatGPT/bod-mellomstil-snofot-v6.png` (transparent, 1536×1024 px).
Roligere treverk og stoff uten realistisk mikrostruktur; transparent åpning over disken.
Ny markedsbakgrunn inspirert av eksisterende miljø:
`bakgrunn-markedsplass-tilpasset-v6.png` (ugjennomsiktig, 1536×1200 px), med roligere
åpen plass rundt boden, små boder i bakgrunnen, juletre og kirke. Snøovergangen er
beholdt: en lav, slitt slapsstripe foran boden går naturlig over i ren snø.
Snøen rundt bena ligger i selve bodfilen og møter snøfargene i den nye bakgrunnen.
Genererte originaler er bevart som `*-original.png`, også bakgrunnens opprinnelige
1536×1024-versjon. Tidligere skisser er beholdt.
`bod-mellomstil-markedsplass-forhandsvisning-v6.png` (1536×1200 px) viser boden plassert
ved x=0, y=0 i den utvidede scenen, med de sju eksisterende maskinbildene i samme
størrelse og posisjon som før. Behold denne innbyrdes plasseringen ved vurdering.
Prompter: `bod-bakgrunn-v6-prompter.json`. Kontroll av boden: `bod-v6-kontroll.json`.
Forslaget ligger i `GFX_assets/ChatGPT` og er ikke lagt inn som spillgrafikk.

Bakgrunnen er et eget lag bak boden (`art/bg-jm.jpg`). Den fyller hele vinduet («cover») og er
festet nederst, så **sidene kuttes på telefon på høykant** og **toppen kuttes på brede skjermer**.

**Den skal være litt uskarp** – det skiller bakgrunnen tydelig fra det man kan trykke på (boden,
varene, postkassa). Derfor trenger den ikke høy oppløsning, og den skal ikke tegnes med skarpe
piksler.

- **Format:** 3:2, samme som boden. Rundt 1536×1024 (dagens fil er 1672×941) som JPG eller WebP,
  ~80 % kvalitet. Ikke gjennomsiktig.
- **Ingen bod i bildet** – boden legges oppå. Midten nederst må være «tom» snødekt plass der
  boden står; viktige ting (andre boder, juletre, kirke) holdes innenfor midtre 60 % av bredden.
- **Samme øyehøyde som boden:** horisonten litt over midten (ca. 45 % fra toppen), bakken nederst
  er snø på samme nivå som bodens føtter.
- **Litt roligere enn forgrunnen:** litt mindre kontrast og detaljer, kjøligere farger, så boden
  og varene skiller seg ut.
- **Skumring/tidlig kveld**, ikke natt – spillet gjør det mørkere selv om kvelden.
- Ekstra himmel øverst og ekstra snø nederst gjør at den tåler både høykant og brede skjermer.

```text
Background for the game scene, 3:2 landscape, no text, not transparent.
A Norwegian Christmas market at dusk seen from street level: snowy square, rows of small
wooden market stalls with warm lights in the distance, a Christmas tree, a church spire,
snowy pine trees, soft pink/lilac winter sky. Same pixel art style and palette as the
references, but calmer: lower contrast, slightly cooler and less detailed than the
foreground, so a stall placed in front stands out.
Leave the bottom center empty (flat, snow-covered ground) – a market stall will be placed
there. Horizon at about 45% from the top. Keep important details within the middle 60% of
the width. Extra sky at the top and extra snow at the bottom so it can be cropped.
```

**I bruk nå:** fire bakgrunner for hovedgata (`GFX_assets/bg/bg_hovedgata_{morgentid,dagtid,kveldstid,natterstid}.png`)
som JPG i `art/bg/`. De byttes etter spillklokka: morgen 07–10, dag 10–15, kveld 15–21, natt 21–07.
Vil du ha egne bakgrunner for sidegata og bakgata, lag de samme fire og kall dem `bg_sidegata_*` / `bg_bakgata_*`.

## Ting med av og på (lys, maskiner, skilt)

1. Lag **av-versjonen** først.
2. Last den opp i samme samtale:

```text
Make the ON version of this exact image. Change ONLY: [lamps glow warm yellow /
heating plate glows orange / display lights up green]. Same canvas size, same position,
same outline – every other pixel identical. Transparent background.
```

3. Flere trinn (kjelens styrke 1–4): ett trinn om gangen fra forrige bilde – «same, but glow
   slightly stronger».
4. Lag over hele boden (1536×1024): last opp `bod_selger.png` og skriv «Draw ONLY the
   [lyslenke] in its exact position on this stall, everything else transparent.» Regn med å
   justere plasseringen litt selv.

## Gjennomsiktig bakgrunn

- Skriv alltid «transparent background PNG».
- Får du hvit eller rutete bakgrunn: be om «solid magenta background (#ff00ff)» og fjern fargen
  etterpå (Claude kan gjøre det med et skript).

## Ferdige assets og gjenstående arbeid

### Ferdig laget i `GFX_assets/ChatGPT`

Alle nye assets fra ChatGPT skal lagres i **`GFX_assets/ChatGPT`**. PNG-filene her er
originaler med gjennomsiktig bakgrunn. At et bilde er ferdig laget betyr ikke i seg selv
at det er skalert og tatt i bruk i spillet.

| Ferdig serie | Filer i `GFX_assets/ChatGPT` | Ruter |
|---|---|---|
| Alle ti råvarer | `baer.png`, `sukker.png`, `flote.png`, `mandler.png`, `svidd-klump.png`, `hvetemel.png`, `smor.png`, `garnnoste.png`, `glassemne.png`, `glassmaling.png` | 1×1 hver |
| Bakemaskin og strikkemaskin, av + på | `bakemaskin-{av,pa}.png`, `strikkemaskin-{av,pa}.png` | 3×2 og 4×3 |
| Dekormaskin, av + på | `dekormaskin-{av,pa}.png` | 3×3 |
| Grenuttak | `grenuttak.png` | 2×1 |
| Sikringsboks | `sikringsboks.png` | 2×2 |
| Bipps-terminal | `bipps-terminal.png` | 1×1 |
| Skrutrekker, rettet til vannrett på langs | `skrutrekker.png` | 2×1 |
| Penn, papirblokk, saks, oppskrift og etterlysning; gridrettet uten julepynt | `penn.png`, `papirblokk.png`, `saks.png`, `oppskrift.png`, `etterlysning.png` | 1×1 hver |
| Batterier: Standard, + og ++ | `batteri-standard.png`, `batteri-plus.png`, `batteri-plus-plus.png` | 1×1 hver |
| Kjele, av + styrke 1–4 (ny, nøytral) | `kjele-av.png`, `kjele-pa-1.png` … `kjele-pa-4.png` | 3×3 |
| Posebretter, av + på (ny, nøytral) | `posebretter-av.png`, `posebretter-pa.png` | 3×2 |
| Avis (Verdens Undergang) og VU-logo til avishodet | `avis.png`, `vu-logo.png` | 2×1 og logo |
| Rabattkupong og gavekort (KIWI, REMA 1000, Extra) | `kupong.png`, `gavekort-{kiwi,rema,extra}.png` | 1×1, midtstilt |
| Butikkposer KIWI, REMA 1000, Extra (nye, tøyposer) | `kiwi-pose.png`, `rema-pose.png`, `extra-pose.png` | 2×2 |
| Mislykket batch | `feilbatch.png` | 1×1 |
| Ladestasjon med 0–4 batterier | `ladestasjon-0-av.png`, `ladestasjon-1-pa.png`, `ladestasjon-2-pa.png`, `ladestasjon-3-pa.png`, `ladestasjon-4-pa.png` | 4×1 hver |
| Skilt: Åpent, Selvbetjent, Stengt og Straks tilbake | `skilt-apent.png`, `skilt-selvbetjent.png`, `skilt-stengt.png`, `skilt-straks-tilbake.png` | 2×1 (256×128) |

Oversiktsbilder: `oversikt.jpg` (råvarer), `maskiner-oversikt.jpg`, `elektro-oversikt.jpg`
og `ladestasjon-oversikt.jpg`, samt `verktoy-oversikt.jpg` (de fem øvrige verktøyene).
Promptene ligger i tilhørende JSON-filer i samme mappe, inkludert `verktoy-prompter.json`.
Skiltserien vises i `skilt-oversikt.jpg`; promptene ligger i `skilt-prompter.json`.
Alle fire skiltene har en felles vannrett treramme og kremfarget tekstflate, uten skråstilling.
Teksten er Åpent (grønn), Selvbetjent (mørk blå), Stengt (mørk rød) og Straks tilbake
(brun, fordelt på to linjer). Originalene er transparente PNG-er i stor størrelse.

### Faste regler for elektro, verktøy og batterier

- **Elektro og verktøy skal ikke være typisk julete.** Behold spillets pikselstil,
  konturer og lysretning, men bruk et nøytralt, praktisk uttrykk uten juledekor.
- Penn og lukket saks ligger vannrett på langs. Papirblokk, oppskrift og etterlysning
  har loddrette hovedkanter uten skråstilling. Oppskriften skilles fra den blanke blokken
  med håndskriftsstreker, og etterlysningen med et anonymt portrettfelt; ingen lesbar tekst.
- Batteriene Standard, + og ++ har **samme ytre størrelse, form, styrespor og kontakter**,
  slik at alle passer i den samme ladestasjonen. Kapasitetsnivåene skilles visuelt med
  merking og stripefarge: Standard = gul, + = turkis, ++ = fiolett.
- **Batterier som er tegnet inni ladestasjonen er universelle:** hvit stripe øverst,
  bare lynsymbolet på fronten, ingen tekst, plusstegn eller kapasitetsmerking.
  De samme fem ladebildene brukes uansett batteritype.
- Ladestasjonen har fire faste plasser som fylles **fra venstre mot høyre**.
  Ytre fotavtrykk er **4×1 ruter** (512×128 px i spillet), med fire batteriplasser.
  0 batterier = av, alle plasslampene mørke. 1–4 batterier = på, grønn lampe ved hver
  opptatt plass og lys i hovedbryteren. Tomme plassers lamper er mørke.
- Alle fem ladebildene har samme lerret (**1774×887 px**) og samme plassering av basen.
  Batteriene skal beholde samme størrelse og plassering når antallet endres.

**Alt i tabellen over er skalert og tatt i bruk i spillet** (`client/public/art/`). Batteriene er
blitt tre typer i spillet: Batteri (2 kWh), Batteri+ (4 kWh) og Batteri++ (8 kWh).

### Nye originaler: kjele/kokeplate og posebretter

Ferdig laget i `GFX_assets/ChatGPT`, kontrollert med gjennomsiktig bakgrunn.
Disse nye versjonene er ikke lagt inn i spillet i denne leveransen.

| Ferdig serie | Filer i `GFX_assets/ChatGPT` | Ruter |
|---|---|---|
| Kokeplate med kjele, av + på styrke 1–4 | `kjele-av.png`, `kjele-pa-1.png`, `kjele-pa-2.png`, `kjele-pa-3.png`, `kjele-pa-4.png` | 3×3 |
| Posebretter, av + på | `posebretter-av.png`, `posebretter-pa.png` | 3×2 |

Begge følger gridet og har et nøytralt, praktisk uttrykk uten julepynt. Kjelens fem
originaler er 1254×1254 px; posebretterens to er 1536×1024 px. Kjelens varmering er mørk
når den er av og går fra svak mørkerød ved styrke 1, via rød ved 2 og oransjerød ved 3,
til sterk guloransje ved 4. På-knappen lyser grønt, og bare valgt styrkeknapp er markert
i gult. Posebretterens statuslampe er mørk rød når den er av og lyser grønt når den er på.

Oversikt: `kjele-posebretter-oversikt.jpg`. Prompter: `kjele-posebretter-prompter.json`.

### Nye originaler: flat avis og VU-logo

- `GFX_assets/ChatGPT/avis.png`: lav, sammenbrettet avis som ligger vannrett etter gridet,
  med tydelig VU-logo på forsiden. Hvit VU-tekst i rød firkant, uten snor over logoen.
  Transparent original på 1774×887 px, beregnet på 2×1 ruter.
- `GFX_assets/ChatGPT/vu-logo.png`: selvstendig pikselert VU-logo til bruk i selve avisa,
  hvite blokkbokstaver i rød firkant, uten andre ord eller pynt. Transparent bakgrunn
  utenfor firkanten; kvadratisk original på 1254×1254 px.

Begge er ferdig laget; eksisterende spillfiler er ikke erstattet i denne leveransen.
Prompter: `avis-vu-prompter.json`. Oversikt: `avis-vu-oversikt.jpg`, i samme mappe.

### Nye originaler: rabattkupong og gavekort

Ferdig laget i `GFX_assets/ChatGPT`, som transparente PNG-originaler på 1254×1254 px.
Alle fire er beregnet på 1×1 ruter og ligger vannrett etter gridet.

| Ferdig asset | Fil |
|---|---|
| Rabattkupong med rød topp, stiplet klippekant og saksikon | `kupong.png` |
| Grønt KIWI-gavekort med hvitt butikknavn | `gavekort-kiwi.png` |
| Blått REMA 1000-gavekort med hvitt butikknavn | `gavekort-rema.png` |
| Rødt Extra-gavekort med gult butikknavn | `gavekort-extra.png` |

Kupongen er helt uten tekst og tall, med tomt midtfelt. Gavekortene har bare butikknavnet
og en liten gullsløyfe, med ledig felt til spillets beløp og datoer. Ingen påtrykte verdier,
prosenttegn eller utløpsdatoer; «1000» på REMA-kortet er en del av butikknavnet.
Kortene har felles form og plassering. Eksisterende spillfiler er ikke erstattet i denne
leveransen. Oversikt: `kupong-gavekort-oversikt.jpg`. Prompter: `kupong-gavekort-prompter.json`.

### Ny original: mislykket batch

**Ferdig laget:** `GFX_assets/ChatGPT/feilbatch.png`, transparent PNG på 1254×1254 px,
beregnet på 1×1 rute. En udefinerbar, sammenfalt klump av gråbeige deig med svidde flekker,
sammenfiltret rødt garn og innbakte blålige glassbiter. Litt trist og komisk, uten ansikt,
tekst eller julepynt. Samme pikselstil, konturer og lysretning som råvarene; vannrett base
etter gridet. Skiller seg fra den mørke, svidde klumpen (`svidd-klump.png`).

Prompt: `GFX_assets/ChatGPT/feilbatch-prompt.json`. Den nye originalen er ikke lagt inn
i spillet i denne leveransen; planlagt spillfil er `art/ravarer/feilbatch.png`.

### Nye originaler: mer lesbare butikkposer

**Ferdig laget:** `GFX_assets/ChatGPT/kiwi-pose.png`, `rema-pose.png` og `extra-pose.png`.
Alle er transparente PNG-originaler på 1254×1254 px, beregnet på 2×2 ruter. Felles,
gridrettet poseform med bred front, korte håndtak og vannrett base. Matte, dekkende flater,
få enkle folder og større, tykkere bokstaver erstatter blanke hvite folder og glassaktige
reflekser. KIWI har kremhvit pose og grønn tekst; REMA har kremhvit pose med mørk blå
«REMA» og «1000» på to linjer; Extra har rød pose og mørkegult navn (#d5a51b) uten ekstra symboler.

Kontrollert i både 128 og 64 px med nearest neighbor. Sammenligning med de tidligere
spillbildene: `butikkposer-sammenligning.jpg`. Prompter: `butikkposer-prompter.json`.
De nye originalene er lagret her; eksisterende spillfiler er ikke erstattet i leveransen.

### Nye originaler: sammenbrettede butikkposer

**Ferdig laget i `GFX_assets/ChatGPT`:**

| Variant | PNG-fil | Ruter |
|---|---|---|
| Sammenbrettet KIWI-pose | `kiwi-pose-brettet.png` | 1×1 |
| Sammenbrettet REMA-pose | `rema-pose-brettet.png` | 1×1 |
| Sammenbrettet Extra-pose | `extra-pose-brettet.png` | 1×1 |

Transparente originaler på 1254×1254 px. Flate, kompakte pakker med håndtakene stukket inn,
rette hovedkanter og få synlige brett. Samme matte uttrykk og butikkmerking som de nye,
utbrettede posene: grønn KIWI på kremhvitt, blå REMA 1000 på kremhvitt og mørkegul Extra
(#d5a51b) på rødt. `extra-pose.png` er også oppdatert til mørkegul tekst.
Kontrollert i 128 og 64 px med nearest neighbor. De nye originalene er ikke lagt inn
i spillet i denne leveransen.

Oversikt: `butikkposer-brettet-oversikt.jpg`. Prompter: `butikkposer-brettet-prompter.json`.

**I bruk nå:** de nye butikkposene (også Extra med mørkegul tekst) og de tre sammenbrettede
posene (`art/goods/{kiwi,rema,extra}-pose-brettet.png`, 1×1, midtstilt).

### Nye originaler: mindre, gridrettet postkasse

**Ferdig laget i `GFX_assets/ChatGPT`:** `postkasse-nede.png` og `postkasse-oppe.png`.
Begge er transparente lag på 1536×1024 px som passer over bodbildet. Varm trepostkasse
med enkel takform, vannrett brevåpning, kremfarget konvoluttmerke og rødt signalflagg.
Mer rettvendt og med enklere detaljer og roligere trestruktur, uten tekst eller julepynt.

Postkassa med flagget nede er omtrent 20 % mindre enn tidligere: synlig område ca.
120×174 px mot tidligere 156×211 px. Plassering ca. x176, y574, med bunnen av festet
på samme høyde som før. Flagg-oppe-versjonen er ca. x174, y572, 137×177 px inkludert flagget.
Forslag til nytt klikkfelt ved innlegging: x172, y570, bredde 142, høyde 180 i bodens
1536×1024-koordinater. Kontroller plassering og klikkfelt sammen når de tas i bruk.

Kontrollert lagt over bodbildet. Sammenligning: `postkasse-oversikt.jpg`.
Prompter: `postkasse-prompter.json`. Eksisterende spillfiler og klikkfelt er ikke endret
i denne leveransen.

### Nye originaler: makuleringsmaskin og mikroplast

**Ferdig laget i `GFX_assets/ChatGPT`:**

| Asset | PNG-fil | Ruter |
|---|---|---|
| Makuleringsmaskin, av | `makulator.png` | 2×2 |
| Makuleringsmaskin, på | `makulator-pa.png` | 2×2 |
| Mikroplast | `mikroplast.png` | 1×1 |

Transparente PNG-originaler på 1254×1254 px. Makuleringsmaskinen er nøytralt kontorutstyr
uten julepynt: grafittopp med vannrett papiråpning, lys grå beholder og et lite vindu med
papirstrimler. På-versjonen har grønn statuslampe; av-versjonen har mørk lampe. Samme
form, størrelse og plassering i begge bilder, kontrollert visuelt.

Mikroplasten er en lav haug med uregelmessige hvite, blå, røde og noen grønne plastflak
og små strimler, med enkelte lyse kanter. Samme pikselstil og lysretning som råvarene,
uten beholder eller ekstra rekvisitter. Begge assettypene følger gridet.

Kontrollert i stor og liten visning (64 px). Oversikt: `makulator-mikroplast-oversikt.jpg`.
Prompter: `makulator-mikroplast-prompter.json`. De nye originalene er ikke lagt inn i
spillet i denne leveransen.

### Ny original: oppreist smarttelefon

**Ferdig laget:** `GFX_assets/ChatGPT/telefon.png`, transparent PNG på 887×1774 px.
**1×2 ruter**, med skjermen rett mot oss, loddrette sidekanter og vannrette topp-/bunnkanter.
Telefonen står oppreist i bildet; den skal ikke ligge flatt eller på skrå. Nøytral grafittgrå
kropp, blå skjerm og seks enkle appfelt, uten lesbar tekst, merkevare eller julepynt.
Ingen bordplate, stativ, bakgrunn eller bakkeskygge. Spillet legger selv på varselmerker.

Kontrollert i 128×256 og 64×128 px med nearest neighbor. Oversikt: `telefon-oversikt.jpg`.
Prompt: `telefon-prompt.json`. Den nye originalen er ikke lagt inn i spillet i denne leveransen.

### Nye originaler: app-ikoner til telefonen

**Ferdig laget som matchende sett i `GFX_assets/ChatGPT`:**

| App | PNG-fil | Symbol |
|---|---|---|
| Nettbutikk | `app-nettbutikk.png` | Grønn handlepose |
| Markedet | `app-markedet.png` | Brettet kart med grønne felt og blå elv |
| Min bod | `app-minbod.png` | Liten markedsbod i tre med rød/kremfarget markise |
| Varsler | `app-varsler.png` | Blå snakkeboble med tre lyse prikker |
| Bank | `app-bank.png` | Bankbygning med søyler og blågrått tak |

Alle fem har en felles lys kremfarget, avrundet firkant med samme hjørneform og mørk
kontur. Ett tydelig sentrert piktogram, uten tekst, tall eller merkevarer, rett etter gridet.
Samme pikselstil og lysretning som telefonen. Gjennomsiktig utenfor ikonflaten;
originalene er 1254×1254 px, beregnet på 128×128 px i spillet.

Kontrollert samlet i 128, 64 og 32 px med nearest neighbor. Oversikt: `app-ikoner-oversikt.jpg`.
Prompter: `app-ikoner-prompter.json`. De nye originalene er ikke lagt inn i spillet i
denne leveransen.

### Ny original: bakgrunn til telefonskjermen

**Ferdig laget:** `GFX_assets/ChatGPT/telefon-bakgrunn.jpg`, **540×1080 px**, portrett 1:2.
Et rolig norsk julemarked i det fjerne ved skumring, med snø, små varme lys og blå/lilla
himmel. Bevisst mykt og litt uskarpt, med få detaljer og mørke, rolige felt øverst og
nederst for hvit tekst og ikoner. Ingen tekst, telefonramme eller brukergrensesnitt i bildet.
Bakgrunnen er heldekkende, ikke transparent.

Originalen er bevart som `telefon-bakgrunn-original.png` (887×1774 px). JPG-leveransen
er eksportert i 90 % kvalitet; myk skalering brukes her fordi dette er en uskarp bakgrunn,
ikke en skarp pikselgjenstand. Prompt: `telefon-bakgrunn-prompt.json`.
Filen er klar til `art/telefon/bakgrunn.jpg`; eksisterende spillfiler er ikke endret i leveransen.

### Nye originaler: skrusikring og tre sikringstilstander

**Ferdig laget i `GFX_assets/ChatGPT`:**

| Asset | PNG-fil | Beregnet spillstørrelse |
|---|---|---|
| Reservesikring, oppreist porselenskropp med metallgjenger og grønt indikatorøye | `skrusikring.png` | 1×1 (128×128 px) |
| Sikring inn, sett rett ovenfra med grønt øye | `sikring-inn.png` | 64×64 px |
| Sikring skrudd ut, grått øye, mørkere og litt hevet kant | `sikring-ut.png` | 64×64 px |
| Sikring røket, svart øye med litt sot | `sikring-roket.png` | 64×64 px |

Alle fire er transparente originaler på 1254×1254 px. Nøytralt elektrisk utstyr uten tekst,
tall eller julepynt, med samme porselensfarger, konturer og lysretning som resten av settet.
De tre tilstandene har samme runde grunnform, kameravinkel, størrelse og plassering;
forskjellen er øyet, samt litt høyde/mørkere skygge når sikringen er skrudd ut.

Kontrollert samlet i stor visning, 64 og 32 px med nearest neighbor.
Oversikt: `skrusikringer-oversikt.jpg`. Prompter: `skrusikringer-prompter.json`.
Originalene er klare; eksisterende spillfiler er ikke erstattet i denne leveransen.

### Nye originaler: kartong og plastboks

**Ferdig laget i `GFX_assets/ChatGPT`:**

| Beholder | PNG-fil | Ruter / beregnet spillstørrelse |
|---|---|---|
| Lukket pappkartong med tape | `kartong.png` | 3×3 / 384×384 px |
| Plastkasse med lokk og låseklips | `plastboks.png` | 4×4 / 512×512 px |

Begge er transparente originaler på 1254×1254 px, med en mer rettvendt kameravinkel,
vannrett front/bunn og loddrette hovedkanter etter gridet. Kartongen har matt kraftbrun
papp og lys pakketape. Plastboksen har en matt, dekkende blågrå kropp med kremfarget
lokk og mørke låseklips, uten glassaktige reflekser eller synlig innhold.
Enkle materialflater og få detaljer, uten tekst, etiketter, strekkoder eller julepynt.

Kontrollert i stor visning samt 128 og 64 px med nearest neighbor.
Oversikt og sammenligning: `kartong-plastboks-oversikt.jpg`.
Prompter: `kartong-plastboks-prompter.json`. Eksisterende spillfiler er ikke erstattet
i denne leveransen.

### Ny original: telefonramme med gjennomsiktig skjermfelt

**Ferdig laget:** `GFX_assets/ChatGPT/ramme.png`, **600×1200 px**, transparent PNG.
Matcher den oppreiste grafittgrå telefonen, med mørk skjermkant, blågrå sider, høyttaler
og lite kamera øverst. Rettvendt og gridjustert, uten tekst, skjerminnhold eller julepynt.
Hele skjermfeltet er et faktisk gjennomsiktig hull, og området utenfor telefonen er
også transparent. Bakgrunn og brukergrensesnitt skal vises under rammen.

Skjermåpningen er omtrent **x102, y223, bredde 397, høyde 805** i 600×1200-lerretet,
med svakt avrundede hjørner. Tilpass innhold og klikkfelt til denne åpningen ved innlegging.
Originalen er bevart som `telefonramme-original.png` (887×1774 px), og leveransen er
skalert med nearest neighbor. Kontrollert over rutemønster og telefonbakgrunn;
rutemønsteret i oversiktsbildet er bare en demonstrasjon og finnes ikke i selve PNG-filen.

Oversikt: `telefonramme-oversikt.jpg`. Prompt: `telefonramme-prompt.json`.
Klar til `art/telefon/ramme.png`; spillfiler og telefonvinduets utforming er ikke endret
i denne leveransen.

### Nye originaler: lyslenker og butikkikoner

**Pikselretting, versjon 2:** `lyslenke-stjerner-{av,pa}.png` og
`lyslenke-farger-{av,pa}.png` i `GFX_assets/ChatGPT` er oppdatert med tydeligere
pikselkanter, avgrensede skyggetoner og mindre lokal glød. Den vanlige gulhvite
lenken er beholdt som stilreferanse. Av/på-parene har samme grunnlag for ledning
og oppheng; bare områdene rundt pærene skifter. Lysgløden er begrenset til omtrent
5 px utenfor pæresilhuetten, med trinnvis alfa. Alle fire er transparente
1536×1024-PNG-er med samme takkurve som de tidligere originalene, kontrollert
på den eksisterende `bod_selger.png`. Dette er stilretting av dagens taklag;
den nye bodskissens endrede takform er ikke et nytt monteringsgrunnlag her.
Tidligere filer er bevart som `lyslenke-{stjerner,farger}-{av,pa}-forrige-v1.png`,
og genererte originaler som `*-piksel-v2-original.png`.
Oversikt med vanlig lenke som sammenligning: `lyslenker-piksel-v2-oversikt.jpg`.
Prompter: `lyslenker-piksel-v2-prompter.json`. Kontroll: `lyslenker-piksel-v2-kontroll.json`.
Butikkikonene er uendret. Nye lyslenkefiler er klare til innlegging i
`art/devices/lys-{stjerner,farger}-{av,pa}.png`; spillfilene er ikke endret her.

**Ferdig laget i `GFX_assets/ChatGPT`:** tre lyslenker med av/på-versjon og ett
matchende butikkikon per type til Klas Olsen. Alle ni filer er transparente PNG-er.

| Type | Av | På | Butikkikon |
|---|---|---|---|
| Standard gulhvit | `lyslenke-standard-av.png` | `lyslenke-standard-pa.png` | `ikon-lyslenke-standard.png` |
| Gulhvite stjerner | `lyslenke-stjerner-av.png` | `lyslenke-stjerner-pa.png` | `ikon-lyslenke-stjerner.png` |
| Flerfarget | `lyslenke-farger-av.png` | `lyslenke-farger-pa.png` | `ikon-lyslenke-farger.png` |

Lyslenkene er **1536×1024 px**, med samme lerret og plassering i av/på-parene.
Form og oppheng er kontrollert over `art/bod_selger.png`: ledningen følger de to
skrå takkantene, mens pærene henger loddrett. Takformen er her et bevisst unntak fra
regelen om å unngå skråstilte gjenstander. Taket er bare referanse og finnes ikke i
selve PNG-filene. Av-versjonene har dempede pærer uten lysglød; på-versjonene har
lysende pærer med lokal glød. Flerfarget bruker rødt, grønt, blått og gult.

Butikkikonene er **1254×1254 px**, uten tekst eller bakgrunnsrute, med fem tydelige
pærer på en kort ledning. Kontrollert ved 128 og 64 px med nearest neighbor.

Oversikt på bodtaket og i ikonstørrelse: `lyslenker-oversikt.jpg`.
Prompter: `lyslenker-prompter.json`. Klare for innlegging; eksisterende spillfiler
og butikkens varedefinisjoner er ikke endret i denne leveransen.

### Nye originaler: regningskonvolutter

**Ferdig laget i `GFX_assets/ChatGPT`:** fire matchende, transparente PNG-originaler
på **1536×1024 px (3:2)**, klare for spillstørrelsen 128×88 px.

| Status | PNG-fil | Kjennetegn |
|---|---|---|
| Forfaller i dag | `regning-due.png` | Grønt merke øverst til høyre, ren konvolutt |
| Purret | `regning-purret.png` | Gult purremerke, samme grunnform |
| Inkasso | `regning-inkasso.png` | Rødt merke og stort rødt stempel med utropstegn, svake skrukker |
| Namsmann | `regning-namsmann.png` | Svart merke og stempel med klubbesymbol, rødt vokssegl, kjøligere papirskygger |

Konvoluttene ligger vannrett etter gridet, med kremfarget papir, mørk kontur og samme
brettede klaff. Ingen ord, beløp, adresser eller datoer; spillet legger på nødvendig
tekst. Stemplene bruker enkle symboler. Ingen julepynt eller bakkeskygge.
Gjennomsiktigheten og lesbarheten er kontrollert over ensfarget bakgrunn, også ved
128×88 px med nearest neighbor.

Oversikt: `regninger-oversikt.jpg`. Prompter fra bildegeneratoren:
`regninger-prompter.json`. Originalene er levert; plassholderne i spillet er ikke
erstattet i denne leveransen.

### Ny originalserie: hovedforgrener nederst på høyre bordben

**Ferdig laget i `GFX_assets/ChatGPT`:** en større, loddrett hovedforgrener som matcher
det nye kremfargede `grenuttak.png`. Fire runde uttak, grå innfellinger, messingkontakter
og rød bryter øverst (mørk av / lysende rød på). Praktisk elektroutstyr, uten tekst eller julepynt.
Revidert etter plasseringsreferansen: mindre kropp, montert under disken på nedre høyre bordben.

| Lag | PNG-fil |
|---|---|
| Hele hovedforgreneren, av | `hovedforgrener-av.png` |
| Hele hovedforgreneren, på | `hovedforgrener-pa.png` |
| Separate bryterlag, av/på | `hovedforgrener-knapp-av.png`, `hovedforgrener-knapp-pa.png` |
| Ett separat støpsel per uttak, ovenfra og ned | `hovedforgrener-stikk-1.png` til `hovedforgrener-stikk-4.png` |

Alle åtte PNG-lag er transparente **1536×1024 px**, klare til å legges over
`art/bod_selger.png`. Kroppen ligger omtrent x1263–1315, y787–983 på nedre høyre bordben,
under benkeplaten. Tilførselskabelen går et kort stykke videre ned til omtrent y1011.
Uttakenes midtpunkter er **(1289,847), (1289,882), (1289,917), (1289,952)**.
Bryterfeltet er **x1275, y797, bredde 29, høyde 28**. Av/på har identisk kropp og
kabel; bare bryterfeltet endres. De separate bryterlagene er et alternativ til å
bytte hele bildet. Støpslene dekker uttakene og har korte kabler ut mot høyre.
Legg av- eller på-basen først, deretter støpsellagene for uttakene som er i bruk.

Kontrollert over boden med alle fire støpsler samtidig. Oversikt:
`hovedforgrener-oversikt.jpg`. Prompter og plasseringsdata:
`hovedforgrener-prompter.json`. Rød bryter: `hovedforgrener-rod-prompter.json`.
Store genererte kilder er bevart i `hovedforgrener-kilder/`; forrige plassering er
arkivert i undermappen `tidligere-plassering/`.

Klar til innlegging. De gamle `art/power/`-lagene og spillets klikkfelt er ikke
endret; klikkfeltene må flyttes til koordinatene over når denne serien tas i bruk.

### Ferdig laget: 32 nye varer og 11 nye råvarer

**✅ Alle 43 originaler er ferdig laget i `GFX_assets/ChatGPT`.** Én transparent
PNG per oppføring i tabellene under, med samme filnavn pluss `.png`. Samme grove
pikselstil, varme palett og mørke konturer som referansevarene. Hovedaksene følger
gridet; toget og blikkbilen ligger vannrett, høye varer står loddrett.

Kvadratiske originaler er 1254×1254 px. Tog og blikkbil er 1774×887 px; trenisse,
toppstjerne og julebrus er 887×1774 px; polkagris er 1024×1536 px og fenalår
724×2172 px. Dette er store originaler, klare for tilpasning til rutestørrelsene under.
Ingen tekst eller tall er bakt inn i bildene. Alpakkaskjerfet er ensfarget lys beige;
krumkaken har gyllent, preget vaffelmønster og sirupssnippen er uten glasur.

Alle 43 er kontrollert for gjennomsiktighet og hele silhuetter uten avkuttede kanter,
og visuelt kontrollert på ensfarget bakgrunn og nedskalert til en oversikt med
128 px visningsfelt. Svært svak alfa-støy utenfor motivene er fjernet; øvrig alfa er bevart.
Kontrolldata: `nye-varer-ravarer-kontroll.json`.

Samleoversikt: `nye-varer-ravarer-oversikt.jpg`. Større deloversikter:
`nye-varer-julepynt-oversikt.jpg`, `nye-varer-strikk-oversikt.jpg`,
`nye-varer-leker-oversikt.jpg`, `nye-varer-bakst-godteri-oversikt.jpg`,
`nye-varer-mat-drikke-oversikt.jpg` og `nye-ravarer-oversikt.jpg`.
Prompter fra bildegeneratoren: `nye-varer-ravarer-prompter.json` og
`nye-varer-rettelser-prompter.json`. Status gjelder originalene, ikke innlegging i spillet.

**✅ Lagt inn i spillet.** Bildene er beskåret til motivet og skalert til 128 px per rute
(stående på bunnkanten, 8 px luft) i mappene under. Varene bruker `vare(...)` i
`shared/products.ts`, der bildet heter som id-en med bindestrek. Fyllvatt heter `fyll.png`
i spillet (id `fyll`).

**Varer** → `client/public/art/goods/<fil>.png`

| Fil | Rutenett | Motiv |
|---|---|---|
| `antikk-julekule` | 1×1 | Antikk julekule: falmet, gammel glasskule med slitt gullmaling og bittelitt rust på hetta. Sjelden, dyr. |
| `snokule` | 1×1 | Snøkule med en liten norsk landsby med kirke inni, snøflak i vannet, trefot. |
| `musikkboks` | 2×2 | Musikkboks i tre med åpent lokk og en liten dansende nisse på toppen, messingsveiv på siden. |
| `glasshjerte` | 1×1 | Rødt glasshjerte med hvit malt dekor og hyssing til oppheng. |
| `trenisse` | 1×2 | Liten malt trenisse, rød lue og hvitt skjegg, stående, synlige trefibre. |
| `gullkule` | 1×1 | Julekule dekket av bladgull, glinsende, med små sprekker i gullet. |
| `toppstjerne` | 1×2 | Toppstjerne i glass med bladgull, på en spiss som settes på toppen av treet. |
| `skjerf` | 2×2 | Strikket skjerf i rødt og hvitt, sammenbrettet med frynser. |
| `pulsvarmere` | 1×1 | Et par strikkede pulsvarmere, grå med rødt mønster. |
| `alpakkaskjerf` | 2×2 | Mykt, lodent alpakkaskjerf i lys beige, sammenbrettet. Ser dyrt ut. |
| `julegenser` | 2×2 | Stygg julegenser: grønn med reinsdyr med rød nese, pompong og glitter. |
| `lusekofte` | 2×2 | Klassisk lusekofte i svart og hvitt med tinnspenner, sammenbrettet. |
| `snurrebass` | 1×1 | Malt snurrebass i tre, røde og grønne striper. |
| `tretog` | 2×1 | Lite tretog: lokomotiv og én vogn, malt rødt og blått, sett fra siden. |
| `bamse` | 2×2 | Strikket bamse med nisselue, sittende. |
| `puslespill` | 2×2 | Eske med julepuslespill, bilde av en vinterlandsby på lokket. |
| `blikkbil` | 2×1 | Gammel blikkbil fra 50-tallet, rød med kremhvitt tak, litt slitt lakk. |
| `krumkake` | 1×1 | Krumkake rullet til en kjegle, gyllen med mønster. |
| `sirupssnipp` | 1×1 | Sirupssnipp: rombeformet småkake med en mandel i midten. |
| `lussekatt` | 1×1 | Lussekatt, S-formet safranbolle med to rosiner. |
| `kransekake` | 2×2 | Kransekaketårn med hvit glasur i siksak og små norske flagg. |
| `marsipangris` | 1×1 | Rosa marsipangris med sjokoladeøyne. |
| `fudge` | 1×1 | Tre biter brun fudge i rutete papir. |
| `polkagris` | 1×2 | Polkagrisstang: lang, rød- og hvitstripet sukkerstang. |
| `kandisert-eple` | 1×1 | Kandisert eple: blankt rødt glasert eple på en trepinne. |
| `polse-lompe` | 1×1 | Pølse i lompe med sennep og ketchup, i en liten serviett. |
| `rommegrot` | 1×1 | Skål med rømmegrøt, smørøye, sukker og kanel på toppen. |
| `lefse` | 1×1 | Sammenbrettet lefse med smør og sukker, i bakepapir. |
| `fenalaar` | 1×3 | Fenalår: helt, tørket fårelår, mørkt og rustikt, med hyssing. Står loddrett. |
| `kakao` | 1×1 | Krus med varm kakao og krem på toppen, damp. |
| `julebrus` | 1×2 | Flaske rød julebrus med nissebilde på etiketten (oppfunnet merke). |
| `eplemost-varm` | 1×1 | Papirkopp med varm eplemost, en kanelstang og en epleskive. |

**Råvarer** (alle 1×1) → `client/public/art/ravarer/<fil>.png`

| Fil | Motiv |
|---|---|
| `treemne` | Treemne: en liten umalt, slipt trekloss. |
| `sirup` | Glass med mørk sirup og lokk. |
| `kakaopulver` | Liten boks kakaopulver. |
| `epler` | To røde epler. |
| `eplemost` | Kartong eplemost. |
| `polser` | Pakke grillpølser i plast. |
| `lomper` | Pakke lomper. |
| `fyllvatt` | Pose med hvitt fyllvatt. |
| `bladgull` | Liten mappe med tynne ark bladgull, ett ark stikker ut. Sjelden. |
| `safran` | Lite glass med røde safrantråder. Sjelden. |
| `alpakkagarn` | Nøste med mykt, lodent alpakkagarn i beige. Sjelden. |

**✅ Sjelden-merke ferdig laget:** `GFX_assets/ChatGPT/sjelden-merke.png`, transparent
**128×128 px / 1×1 rute**. Lite, rettvendt gullsegl med tagget kant og preget stjerne,
uten tekst, bånd eller bakgrunn. Samme grove pikselstil, mørkebrune kontur og varme
gulltoner som varene. Stor original: `sjelden-merke-original.png` (1254×1254 px).
Skalert med nearest neighbor og kontrollert ved 128, 64 og 32 px.
Oversikt: `sjelden-merke-oversikt.jpg`. Prompt: `sjelden-merke-prompt.json`.
✅ I bruk i spillet: `art/sjelden-merke.png`, som et lite segl med «Sjelden» på kortene i nettbutikken.

### Ferdig laget: alkohol og Kommunen-appen

**✅ Alle sju PNG-originaler er ferdige i `GFX_assets/ChatGPT`:** `vodka.png`,
`rodvin.png`, `eplecider.png`, `varm-cider.png`, `koseglogg.png`, `styrkeglogg.png`
og `app-kommunen.png`. Samme grove pikselstil og mørke konturer som de andre varene.
Én gjenstand per bilde, rettvendt etter gridet, gjennomsiktig bakgrunn, ingen ekte
merkenavn eller lesbar tekst. Flaskene er **887×1774 px / 1×2**, koppene og
app-ikonet er **1254×1254 px / 1×1** som store originaler.

Gløggvariantene bruker samme glasskrus, rosiner, mandler og damp. Styrkegløgg har
mørkere innhold og en liten flamme over koppen. Kommunen matcher de øvrige
kremfargede app-ikonene, med rådhus, rødt flagg og et oppfunnet grønt skjold med gulltre.

Alle sju er kontrollert for transparent ytterområde og hele silhuetter. Samleoversikt:
`alkohol-kommunen-oversikt.jpg`. Kopper og ikon er også kontrollert ved 128 og 64 px
på lys bakgrunn i `alkohol-kommunen-liten.jpg`. Prompter fra bildegeneratoren:
`alkohol-kommunen-prompter.json`. Kontrolldata: `alkohol-kommunen-kontroll.json`.
**✅ Lagt inn i spillet:** `art/goods/{vodka,rodvin,eplecider,varm-cider,koseglogg,styrkeglogg}.png`
(beskåret til motivet, 128 px per rute) og `art/telefon/app-kommunen.png` (som de andre app-ikonene).

**Varer** → `client/public/art/goods/<fil>.png`

| Fil | Rutenett | Motiv |
|---|---|---|
| `vodka` | 1×2 | Klar vodkaflaske med enkel, oppfunnet etikett (nordlys/fjell), skrukork. |
| `rodvin` | 1×2 | Mørk rødvinsflaske med kork og papiretikett med en vinranke. |
| `eplecider` | 1×2 | Gyllen ciderflaske med patentkork og et grønt eple på etiketten. |
| `varm-cider` | 1×1 | Glasskopp med varm, gyllen eplecider, damp og en kanelstang. |
| `koseglogg` | 1×1 | Glasskrus med mørkerød gløgg, rosiner og mandler, damp. |
| `styrkeglogg` | 1×1 | Som kosegløgg, men mørkere med en liten flamme/glød over koppen – ser «sterk» ut. |

**App-ikon** → `client/public/art/telefon/app-kommunen.png` (samme stil og størrelse som de andre
app-ikonene): et lite rådhus med flagg og kommunevåpen-aktig skjold. Original ferdig i
`GFX_assets/ChatGPT/app-kommunen.png`; i bruk på telefonen og i toppen av Kommunen-appen.


### Ferdig laget: safe, lapper og forstørrelsesglass

**✅ De sju bestilte bildene av safer, kodelapp, notat og lupe er ferdige i
`GFX_assets/ChatGPT`.** Samme nøytrale pikselstil som verktøyene, uten julepynt,
lesbar tekst eller tall. Hovedkantene følger gridet; lupen ligger vannrett med
messinginnfattet linse til venstre og treskaft til høyre.

`safe-liten.png` og `safe-liten-apen.png` er **1254×1254 px / 2×2**, i sort stål
med kodehjul og lite håndtak. `safe-stor.png` og `safe-stor-apen.png` er
**1086×1448 px / 3×4**, i matt grått stål med kodehjul, rattformet håndtak og nagler.
Den lille safen er tom inni; den store har to tomme hyller. Dørene åpnes mot venstre.
Hvert par har samme lerret, størrelse og plassering av safekroppen. Behold hele
lerretet eller bruk **samme felles beskjæring for begge bilder i paret**, inkludert
plassen for åpen dør, slik at safen ikke flytter seg når bildene byttes.

`kodelapp.png`, `notat.png` og `lupe.png` er **1254×1254 px / 1×1** som store
originaler. Kodelappen er gul med fire uleselige blyantmerker. Notatet har linjer,
revet toppkant og håndskriftkrusseduller. Alle sju er kontrollert for transparent
ytterområde og hele silhuetter; lapper og lupe er også kontrollert ved 128 og 64 px.

Oversikt: `safe-lapper-lupe-oversikt.jpg`. Liten visning på lys bakgrunn:
`safe-lapper-lupe-liten.jpg`. Prompter fra bildegeneratoren:
`safe-lapper-lupe-prompter.json`. Kontrolldata: `safe-lapper-lupe-kontroll.json`.
Originalene er klare til innlegging og nearest-neighbor-skalering til spillfilene
under; spillfiler og kode er ikke endret i denne leveransen.

**✅ Skjenkebevillingen er også ferdig:** `GFX_assets/ChatGPT/skjenkebevilling.png`,
transparent original **1254×1254 px / 1×1 rute**. Kremhvitt, rettvendt ark med
mørk kontur, uleselige tekstlinjer, rødt vokssegl og samme grønne skjold med gulltre
som i Kommunen-ikonet. Ingen lesbare ord eller tall. Kontrollert for gjennomsiktig
ytterområde, hel silhuett og lesbarhet ved 128 og 64 px.
Oversikt: `skjenkebevilling-oversikt.jpg`. Prompt fra bildegeneratoren:
`skjenkebevilling-prompt.json`. Kontrolldata: `skjenkebevilling-kontroll.json`.
Klar til `art/verktoy/skjenkebevilling.png`; spillfilene er ikke endret i denne leveransen.

| Fil i spillet | Rutenett | Motiv |
|---|---|---|
| `art/safe-liten.png` | 2×2 | Liten, tung safe i **sort stål** med kodehjul og et lite håndtak. Døra lukket. Rommer 4×4 inni. |
| `art/safe-liten-apen.png` | 2×2 | Samme lille sorte safe med døra åpen (samme beskjæring som den lukkede, så de kan byttes). |
| `art/safe-stor.png` | 3×4 (stående) | Stor, høy safe i **matt grått stål** med kodehjul, stort rattformet håndtak og nagler langs kanten. Døra lukket. Rommer 6×6 inni. |
| `art/safe-stor-apen.png` | 3×4 (stående) | Samme store grå safe med døra åpen og hyller inni (samme beskjæring som den lukkede). |
| `art/verktoy/kodelapp.png` | 1×1 | Liten gul lapp, litt krøllet, med fire uleselige blyant-«siffer» (ingen ekte tall). |
| `art/verktoy/notat.png` | 1×1 | Linjert notatark revet fra en blokk, med håndskrift-krusseduller (ingen lesbar tekst). |
| `art/verktoy/lupe.png` | 1×1 | Forstørrelsesglass med messingkant og treskaft, liggende vannrett langs gridet. |
| `art/verktoy/skjenkebevilling.png` | 1×1 | Offisielt dokument fra kommunen: kremhvitt ark med rødt voksesegl og et lite kommunevåpen-aktig skjold (samme som Kommunen-ikonet), uleselige tekstlinjer. Ligger i postkassa. |

### Ferdig laget: luguberte varer og Meldinger-appen

**✅ Alle ni PNG-originaler er ferdige i `GFX_assets/ChatGPT`:**
`smuglersigaretter.png`, `piratfilm.png`, `kinaputter.png`, `juletre-tyv.png`,
`hjemmebrent.png`, `merkevotter.png`, `gjaer.png`, `falsk-logo.png` og `app-meldinger.png`.
Samme grove pikselstil, varme palett og mørkebrune kontur som de andre varene,
med et litt slitt og shabby uttrykk. Ingen ekte merkenavn eller logoer, og ingen
lesbare ord eller tall. Hovedaksene følger gridet; grantreet og flasken står loddrett.

Kvadratiske originaler er **1254×1254 px**, grantreet **1024×1536 px / 2×3** og
hjemmebrentflasken **887×1774 px / 1×2**. Merkevottene er et 2×2-par, resten av
de kvadratiske bildene er 1×1. Falsk-logo og merkevotter deler samme oppfunne
motiv: to sammenlenkede gullfargede romber på lilla stoff med frynsete kanter.
Meldinger har grønn snakkeboble med solbriller på samme kremfargede ramme som appsettet.

Alle ni er kontrollert for transparent ytterområde og hele silhuetter, samt visuelt
over mørk bakgrunn og i en nedskalert oversikt med 128 px visningsfelt på lys bakgrunn.
Svært svak alfa-støy er fjernet; øvrig gjennomsiktighet er bevart.
Oversikter: `luguberte-meldinger-oversikt.jpg` og `luguberte-meldinger-liten.jpg`.
Prompter fra bildegeneratoren: `luguberte-meldinger-prompter.json`.
Kontrolldata: `luguberte-meldinger-kontroll.json`.
Originalene er klare til innlegging; spillfiler og kode er ikke endret i denne leveransen.
Ved innlegging skaleres bildene med nearest neighbor til mappene under, og `noArt`
fjernes fra varene i `shared/products.ts`.

**Varer** → `client/public/art/goods/<fil>.png`

| Fil | Rutenett | Motiv |
|---|---|---|
| `smuglersigaretter` | 1×1 | Sigarettkartong uten avgiftsmerke, utenlandsk-utseende emballasje med uleselig skrift. |
| `piratfilm` | 1×1 | Liten stabel DVD-er i tynne plastcovere med håndskrevne omslag (ingen lesbar tekst). |
| `kinaputter` | 1×1 | En rull røde kinaputter med lunte, i tynt papir med kinesisk-aktige mønstre (ikke ekte tegn). |
| `juletre-tyv` | 2×3 (stående) | Et grantre med litt for mye jord på rota, en avkuttet sperrebånd-bit og en julekule som henger skjevt. |
| `hjemmebrent` | 1×2 | Gammel glassflaske med klar væske, korket med en fille, håndskrevet tapelapp. |
| `merkevotter` | 2×2 | Strikkede votter med en stor, glinsende «luksuslogo» sydd skjevt på (oppfunnet logo). |

**Råvarer** → `client/public/art/ravarer/<fil>.png`

| Fil | Motiv |
|---|---|
| `gjaer` | Liten pakke tørrgjær / gjærterning i papir. |
| `falsk-logo` | Et lite stoffmerke med en glinsende, oppfunnet luksuslogo, litt frynsete kanter. |

**App-ikon** → `client/public/art/telefon/app-meldinger.png` (samme stil som de andre app-ikonene):
en grønn snakkeboble med et lite par solbriller i hjørnet. Original ferdig:
`GFX_assets/ChatGPT/app-meldinger.png`, klar til å erstatte 💬.

### Ferdig laget: såpe og nøkler (snoking)

**✅ Alle fem transparente PNG-originaler er ferdige i `GFX_assets/ChatGPT`:**
`sapestykke.png`, `sapeavtrykk.png`, `blank-nokkel.png`, `kopinokkel.png` og
`nokkelmaskin.png`. Alle er **1254×1254 px** som store originaler; såpe og nøkler
er 1×1-gjenstander og maskinen er 2×2. Samme grove pikselstil som verktøyene,
med mørk kontur, få materialtoner og uten lesbar tekst, tall eller julepynt.

Såpevariantene deler form, plassering og lerret. Avtrykket er en nøkkelformet
fordypning i den hvite oversiden. Nøkkelemnet har glatt skaft; kopinøkkelen har
grove, stiliserte tagger og ferske filemerker, med samme hode, lengde og plassering.
Begge nøklene ligger helt vannrett, med rundt nøkkelhode til venstre og skaft mot høyre.
Nøkkelmaskinen har en slitt blågrå kropp, skrustikke, sveiv og vannrett fil.

Alle fem er kontrollert for transparent ytterområde og hele silhuetter, samt
visuelt over mørk bakgrunn og nedskalert til 128 px visningsfelt på lys bakgrunn.
Svært svak alfa-støy er fjernet; øvrig gjennomsiktighet er bevart.
Oversikter: `sape-nokler-oversikt.jpg` og `sape-nokler-liten.jpg`.
Prompter fra bildegeneratoren: `sape-nokler-prompter.json`.
Kontrolldata: `sape-nokler-kontroll.json`. Originalene er klare til innlegging;
spillfilene og koden er ikke endret i denne leveransen. Skaler med nearest neighbor.

| Fil i spillet | Rutenett | Motiv |
|---|---|---|
| `art/verktoy/sapestykke.png` | 1×1 | Et hvitt, litt avrundet såpestykke. Ren og uskyldig. I dag 🧼. |
| `art/verktoy/sapeavtrykk.png` | 1×1 | Samme såpestykke med et tydelig nøkkelformet avtrykk trykket ned i. I dag 🧼. |
| `art/verktoy/blank-nokkel.png` | 1×1 | Et blankt messing-nøkkelemne uten tagger, liggende vannrett. I dag 🗝️. |
| `art/verktoy/kopinokkel.png` | 1×1 | En litt grovt filt messingnøkkel med ferske filemerker, liggende vannrett. I dag 🔑. |
| `art/verktoy/nokkelmaskin.png` | 2×2 | Liten, skitten nøkkelkopieringsmaskin med skrustikke, sveiv og fil – litt shabby, fra Fyren. I dag 🛠️. |

### Ferdig laget: bilene, ryggsekken og Bilbutikken (steg 6)

**✅ Alle ti transparente PNG-originaler er ferdige i `GFX_assets/ChatGPT`:**
`bil-tennis.png`, `bil-tennis-apen.png`, `bil-toforr.png`, `bil-toforr-apen.png`,
`bil-highass.png`, `bil-highass-apen.png`, `bil-fuzz.png`, `bil-fuzz-apen.png`,
`ryggsekk.png` og `app-bilbutikken.png`.
Samme grove pikselstil, mørkebrune kontur og varme materialtoner som de øvrige
varene, uten lesbar tekst, ekte bilmerker eller registreringsnummer.

Bilene sees **rett bakfra**, med vannrett støtfanger og hjulgrunnlinje, uten
skråstilt trekvartvinkel. Alle åtte bilbilder er **1448×1086 px / 4:3**.
Hvert bilpar har samme lerret og plassering av karosseriet, med plass over taket
til åpen bakluke. SUV-ens reservehjul følger bakluken. Bagasjerommene er tomme.
**ID Fuzz er en hvit elektrisk varebil**, med høyt tak, stor loddrett bakluke og
lysstripe bak; både lukket og åpen versjon er laget som varebil etter presiseringen.
Behold lerretet eller bruk samme felles beskjæring for begge bilder i hvert par,
inkludert plassen til åpen bakluke, så bilen ikke flytter seg ved bildebytte.

Ryggsekken er en slitt rød/grå tursekk, **1254×1254 px / 3×3** som stor original.
Bilbutikken-ikonet er **1254×1254 px**, med en liten blå bil på samme kremfargede
ramme som de øvrige appene; klart til nearest-neighbor-skalering til 128×128 px.
Alle ti er kontrollert for transparent ytterområde, hele silhuetter og lesbarhet
i nedskalert oversikt. Oversikter: `biler-ryggsekk-oversikt.jpg` og
`biler-ryggsekk-liten.jpg`. Prompter fra bildegeneratoren:
`biler-ryggsekk-prompter.json`. Kontrolldata: `biler-ryggsekk-kontroll.json`.
Originalene er klare til innlegging; spillfiler og kode er ikke endret i denne leveransen.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/biler/bil-tennis.png` + `bil-tennis-apen.png` | ca. 4:3 | WV Tennis 1995: liten, rusten kompaktbil i falmet rødt, bulkete støtfanger. I dag 🚗. |
| `art/biler/bil-toforr.png` + `bil-toforr-apen.png` | ca. 4:3 | Volvo Toførr 2004: lang, lav stasjonsvogn i mørkeblått, kantete baklys. I dag 🚙. |
| `art/biler/bil-highass.png` + `bil-highass-apen.png` | ca. 4:3 | Toyota HighAss 2014: høy, bred SUV i sølvgrått, reservehjul på bakluka. I dag 🚙. |
| `art/biler/bil-fuzz.png` + `bil-fuzz-apen.png` | ca. 4:3 | ID Fuzz: moderne elektrisk **varebil** i hvitt, høyt tak og stor loddrett bakluke, avrundede hjørner, lysstripe bak og ladeluke. Sett rett bakfra. |
| `art/ryggsekk.png` | 3×3 | Slitt tursekk i rødt og grått med lommer og stropper. I dag 🎒. |
| `art/telefon/app-bilbutikken.png` | 128×128 | App-ikon i samme stil som de andre: en liten bil på kremfarget ramme. **Brukes ikke lenger** – Bilbutikken ble en fane i nettbutikken. |

### Ferdig laget: alarmsystem

**✅ Alle tre PNG-er er ferdige i `GFX_assets/ChatGPT`:** `alarm-av.png` og
`alarm-pa.png` er transparente **1536×1024-lag over hele boden**, og `ikon-alarm.png`
er et transparent **128×128-ikon** til Klas Olsen og grenuttaket.

Liten hvit alarmboks med rund høyttalergrill, to festeskruer og rød blinklys-kuppel.
Nøytral elektro i samme grove pikselstil som grenuttaket, uten tekst eller julepynt.
Plassert **øverst på venstre stolpe, rett under taket og over skiltet**. Boksen ligger
omtrent **x246–299, y326–380**, blinklysets midtpunkt er omtrent **(273,317)**,
og en tynn grå ledning følger stolpen ved x272 ned til omtrent y615.

Av/på har samme lerret, plassering, boks og ledning; bare området rundt blinklyset
endres. Av har mørk rød kuppel uten lysglød; på har tent rødt lys og en liten lokal
glød. Ikonet viser samme boks med tent lys, uten den lange ledningen og uten ramme.
Kontrollert over `art/bod_selger.png` og dagens «Stengt»-skilt. Boden og skiltet er
bare med i oversikten, ikke i PNG-lagene. Ikonet er kontrollert ved 128 og 64 px.

Oversikt: `alarm-oversikt.jpg`. Prompter og plasseringsdata fra bildegeneratoren:
`alarm-prompter.json`. Kontrolldata: `alarm-kontroll.json`. Store genererte kilder
er bevart som `alarm-original-av.png`, `alarm-original-pa.png` og
`ikon-alarm-original.png`. Skalert og plassert med nearest neighbor.
Klar til innlegging i filene under; spillfiler, kode og klikkfelt er ikke endret i denne leveransen.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/devices/alarm-av.png` | 1536×1024 | En liten hvit alarmboks med rund sirene/blinklys på toppen, skrudd fast **øverst på venstre stolpe, rett under taket** (over «Stengt»-skiltet). Tynn grå ledning ned langs stolpen. Blinklyset er mørkt. |
| `art/devices/alarm-pa.png` | 1536×1024 | Samme alarm, plassert identisk, med blinklyset tent rødt og en svak rød glød rundt (det er dette tyven ser). |
| `art/devices/ikon-alarm.png` | 128×128 | Ikon til Klas Olsen og grenuttaket: alarmboksen med det røde lyset tent. |

### Ferdig laget: sikringsbokser og dokumentmappe

**✅ Alle åtte PNG-originaler er ferdige i `GFX_assets/ChatGPT`:**
`sikringsboks.png`, `sikringsboks-av.png`, `sikringsboks-smart.png`,
`sikringsboks-smart-av.png`, `sikringsboks-automat.png`, `sikringsboks-bypass.png`,
`dokumentmappe.png` og `dokumentmappe-apen.png`.
Samme nøytrale pikselstil som elektro og verktøy, med mørke konturer, få materialtoner,
rette hovedakser etter gridet og uten lesbar tekst, tall eller julepynt.

Alle seks sikringsboksbilder er **1254×1254 px / 2×2**. Den vanlige er en gammel
grå metallboks med åtte porselenssikringer i to rader og mekanisk måler med uleselige
tallhjulmerker. `sikringsboks.png` er på med rød lampe; av-varianten har mørk lampe.
Den smarte boksen er hvit med fire svarte vippebrytere, mørkt display av og grønt
display med enkle statusblokker på. Av/på-parene har samme lerret og plassering.
Automatboksen er ren grå med en rad åtte svarte vippebrytere. Bypassboksen har
slitt grått kabinett, skjevt lukket deksel, tape og tykk kobberfarget ledning langs utsiden.
Den forrige sikringsboksoriginalen er bevart som `sikringsboks-forrige.png`.

Lukket dokumentmappe er **1024×1536 px / 2×3**, brun med strikk og fire tomme faner:
rød, blå, grønn og gul fra venstre. Åpen mappe er **1280×1536 px / 5:6**, sett rett
ovenfra, med samme fanefarger og et stort kremhvitt innerfelt med svake rutelinjer.
Ingen navn eller innhold er tegnet inn; spillet legger dette over bakgrunnen.
Originalen før formattilpasning er bevart som `dokumentmappe-apen-original.png`.

Alle åtte er kontrollert for transparent ytterområde og hele silhuetter, samt på mørk
bakgrunn og i nedskalert oversikt med 128 px visningsfelt på lys bakgrunn.
Oversikter: `sikringsbokser-mappe-oversikt.jpg` og `sikringsbokser-mappe-liten.jpg`.
Prompter fra bildegeneratoren: `sikringsbokser-mappe-prompter.json`.
Kontrolldata: `sikringsbokser-mappe-kontroll.json`. Klar til innlegging med
nearest-neighbor-skalering; spillfiler og kode er ikke endret i denne leveransen.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/elektro/sikringsboks-automat.png` | 2×2 | Samme grå boks som den vanlige, men med en rad små svarte vippebrytere (automatsikringer) i stedet for skrusikringer. Ren og ny. |
| `art/elektro/sikringsboks.png` + `sikringsboks-av.png` | 2×2 | **Ny grafikk til den vanlige** (følger med boden): gammel, grå metallboks med åtte skrusikringer i porselen bak et lite vindu og en mekanisk måler med tallhjul. *På:* måleren lyser svakt / en liten rød lampe er tent. *Av:* samme boks, lampa er mørk (ingen strøm inn). |
| `art/elektro/sikringsboks-smart.png` + `sikringsboks-smart-av.png` | 2×2 | **Ny grafikk:** moderne hvit boks med vippebrytere og et lite display. *På:* displayet lyser grønt. *Av:* displayet er mørkt. Samme beskjæring på av og på. |
| `art/elektro/sikringsboks-bypass.png` | 2×2 | Den vanlige grå boksen med lokket på skakke, tape og en tykk kobberledning som går rett forbi – shabby og ulovlig, fra Fyren. |
| `art/verktoy/dokumentmappe.png` | 2×3 (stående) | Lukket dokumentmappe i brun papp/skinn med strikk rundt og fire fargede faner som stikker opp på toppen. |
| `art/verktoy/dokumentmappe-apen.png` | ca. 5×6 (bakgrunn til vinduet) | Den åpne mappa sett ovenfra: kremhvitt innerark med svake rutelinjer, fire faner langs toppen (tomme – navnene skrives av spillet). Brukes som bakgrunn i vinduet. |

### ✅ i bruk: små ting i grensesnittet

**✅ Alle seks PNG-er er ferdige i `GFX_assets/ChatGPT`:** `nokkel-krok.png`,
`nokkel-krok-tom.png`, `baere-hand.png`, `baere-sekk.png`, `parkering-tom.png`
og `spor.png`. Samme grove pikselstil og rette hovedakser etter gridet, uten tekst.
De fem små ikonene er **128×128 px**, parkeringsplassen **384×288 px / 4:3**.
Store genererte kilder er bevart med samme filnavn pluss `-original.png`.

Nøkkelkroken er i messing på en liten treplate, med en loddrett hengende nøkkel.
Tom-varianten beholder krok, treplate, plassering og lerret, med lukket hengelås
ved siden av. Bæreplassene er lyse hånd-/sekkomriss med transparent innside og
halvgjennomsiktige streker (maks omtrent 55 % alfa). Sporikonet er et lyst,
skittent støvelavtrykk med tydelige sålemønster og litt gjennomsiktighet (maks
omtrent 75 % alfa). Alfakanalene inneholder allerede dempingen.

Parkeringsbildet har nedtråkket snø, slaps og to hjulspor i nederste del, resten
av lerretet er gjennomsiktig. Plasseringen er kontrollert mot dagens bilbilde.
**Behold hele 4:3-lerretet ved innlegging**, slik at bakkelinjen beholdes; ikke
beskjær bildet tett rundt snøflekken. Bilen er bare med i kontrolloversikten,
ikke i selve `parkering-tom.png`.

Alle seks er kontrollert for transparent ytterområde og hele silhuetter. Småikonene
er visuelt kontrollert ved 128, 64, 32 og 24 px. Skalert med nearest neighbor.
Oversikt: `sma-grensesnitt-oversikt.jpg`. Prompter fra bildegeneratoren:
`sma-grensesnitt-prompter.json`. Kontrolldata: `sma-grensesnitt-kontroll.json`.
Lagt inn i spillet. Parkeringsplassen er skalert fra originalen til 1152×864 som bilene, så den er like skarp.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/nokkel-krok.png` | 128×128 | Nøkkelplassen ved «Under disken»: en liten messingkrok skrudd i treverk med bodens nøkkel hengende på. Vises når boden er Åpen eller Selvbetjent. I dag 🔑. |
| `art/nokkel-krok-tom.png` | 128×128 | Samme krok uten nøkkel, med en lukket hengelås ved siden av. Vises når boden er stengt. Samme beskjæring som over. I dag 🔒. |
| `art/baere-hand.png` | 128×128 | Tom bæreplass for hånda: et lyst, halvgjennomsiktig omriss av en åpen hånd (som en «plass her»-markering). I dag ✋. |
| `art/baere-sekk.png` | 128×128 | Tom plass på ryggen: lyst, halvgjennomsiktig omriss av en ryggsekk. I dag 🎒. |
| `art/biler/parkering-tom.png` | 384×288 (samme lerret som bilene, 4:3) | Tom parkeringsplass når bilen er ute og handler: nedtråkket snø med to tydelige hjulspor og litt slaps. Samme plassering og bakkelinje som bilbildene, ingen bil. I dag 💨. |
| `art/verktoy/spor.png` | 128×128 | Spor etter snoking, som vises i ruta der du finner det med lupa: et skittent fotavtrykk eller fingeravtrykk, litt gjennomsiktig. I dag en rød rute. |

### ✅ i bruk: maskininnmat, automatsikringer, notatblokk, Eivblå, avisa og etterlysningen

**✅ Ferdig 11.11.2026: alle 35 PNG-bildene ligger i `GFX_assets/ChatGPT`.** Samme grunnprompt og grove pikselstil som før,
med rette hovedakser etter gridet og **ingen tekst eller tall** (spillet skriver alt selv).
Maskiner, sikringer og elektro følger de faste reglene for nøytral elektro (ingen julepynt).

Leveransen har størrelsene angitt i tabellene under, ferdig skalert med nearest neighbor.
Store genererte kilder er bevart som `*-original.png`. Filnavnene følger tabellene, med
to navneunntak i leveransemappen: `ladestasjon-innmat.png` skal til
`art/innmat/ladestasjon.png`, og de sju `avis-*.png` skal til tilsvarende navn uten
`avis-` under `art/avis/`. Dette unngår kollisjon med eksisterende gjenstandsbilder.

Alle 35 er kontrollert for riktig størrelse, gjennomsiktig ytterområde og hele
silhuetter. Maskinflatene er tilpasset vinduets proporsjoner, uten rutelinjer.
Batteriomrisset har maks 55 % alfa og transparent midtflate. Sikringshus og terminaler
er identiske innen hvert tilstandssett; bare vippe og indikator byttes. Smart-sikringens
røde/oransje LED er ett statisk bilde til eventuell blinking i spillet.
Plakatparet har identisk bakgrunn, med rødt kryss som eneste forskjell.

Oversikt: `bestilling-11nov-oversikt.jpg`. Detaljer: `maskininnmat-oversikt.jpg` og
`avis-elektro-papir-oversikt.jpg`. Prompter fra den innebygde bildegeneratoren:
`bestilling-11nov-prompter.json`. Kontrolldata: `bestilling-11nov-kontroll.json`.
Filoversikt med størrelser: `ny-bestilling-manifest.json`. **Lagt inn i spillet 11.11.2026.** Plakatkrysset er i tillegg skilt ut som `etterlyst-kryss.png` (bare de røde pikslene), så det kan ligge over ansiktet.

**1. Innmaten i maskinene (bakgrunn bak rutenettene) og pluggstatus.**
Når du åpner en maskin, ser du to tomme, mørke rutenett («Råvarer» og «Ferdig»). De skal
erstattes av et bilde av innsiden av maskinen, sett **rett ovenfra**, som ligger bak rutene.
Bildet må være jevnt og rolig i midten (varene legges oppå), med detaljene langs kantene.
Rutelinjene tegnes av spillet, så de skal ikke være i bildet.
Hver maskin trenger **to bilder: inn og ut**. 4×4 ruter = **512×512 px**, 4×2 = **512×256 px**, 4×1 = **512×128 px**.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/innmat/kjele-inn.png` | 4×4 | Innsiden av kjelen ovenfra: blank stålbunn med svak rand, litt damp i kantene. |
| `art/innmat/kjele-ut.png` | 4×4 | Et stort, tomt serveringsbrett i tre eller stål ovenfra. |
| `art/innmat/bakemaskin-inn.png` | 4×4 | Bakebolle/deigtrau ovenfra med litt mel i kantene. |
| `art/innmat/bakemaskin-ut.png` | 4×4 | Tomt stekebrett med bakepapir ovenfra. |
| `art/innmat/strikkemaskin-inn.png` | 4×4 | Garnkurv/skuff ovenfra, tom bunn med noen trådrester langs kanten. |
| `art/innmat/strikkemaskin-ut.png` | 4×4 | Utmatingsbrett med nålerekke langs toppkanten. |
| `art/innmat/dekormaskin-inn.png` | 4×4 | Innmatingsbrett med små dyser/sprøyter langs kanten. |
| `art/innmat/dekormaskin-ut.png` | 4×4 | Tom ferdighylle med rist. |
| `art/innmat/posebretter-inn.png` | 4×4 | Innmatingsbord med førerskinner på sidene. |
| `art/innmat/posebretter-ut.png` | 4×4 | Utmatingsskuff i grå plast. |
| `art/innmat/makulator-inn.png` | 4×4 | Innkastsprekk/trakt ovenfra med skjæretenner i mørket langs midten av øvre kant. |
| `art/innmat/makulator-ut.png` | 4×2 | Oppsamlingsskuff, tom, grå plast. |
| `art/innmat/ladestasjon.png` | 4×1 | Fire tomme batterispor på rad med kontaktpinner (ingen batterier). |
| `art/elektro/plugget-inn.png` | 128×128 | Ikon: støpsel som står i en stikkontakt, liten grønn lampe. Erstatter teksten om strøm. |
| `art/elektro/ikke-plugget-inn.png` | 128×128 | Ikon: løst støpsel med ledning som henger ved siden av kontakten, liten rød lampe. |
| `art/elektro/batteriplass-tom.png` | 128×128 | Tom batteriplass: lyst, halvgjennomsiktig omriss av et batteri (som `baere-hand.png`), maks ca. 55 % alfa. Erstatter «Ingen batteri». |

**2. Automatsikringene inni sikringsboksen.** I vinduet til automat- og smartboksen står
sikringene i dag som en liste med vippeknapper. De skal bli tegnede sikringer på en DIN-skinne.
Én sikring = **64×128 px (1:2)**, stående, samme lerret i alle tilstander.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/elektro/automat-pa.png` | 64×128 | Hvit/lysegrå automatsikring, svart vippe **oppe**, liten grønn stripe synlig. |
| `art/elektro/automat-av.png` | 64×128 | Samme sikring, vippe **nede**, ingen farge. |
| `art/elektro/automat-gatt.png` | 64×128 | Samme sikring, vippe **nede**, rødt flagg i vinduet (har løst ut). |
| `art/elektro/smart-pa.png` / `-av.png` / `-gatt.png` | 64×128 | Som over, men moderne svart sikring med liten LED: grønn (på), mørk (av), blinkende rød/oransje (gått – slår seg på selv). |
| `art/elektro/din-skinne.png` | 512×160 | Bakgrunn: grå metallskinne inni boksen som sikringene står på, med tomt plastdeksel over og under. |

**3. Notatblokka.** Når du åpner et notat, en oppskrift eller en kodelapp, vises teksten på
et blått kort. Det skal se ut som et ekte ark. Stående, **640×800 px**, tomt i midten.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/papir/notatark.png` | 640×800 | Revet ark fra en spiralblokk: perforert/fliset toppkant, svake blå linjer, rød marglinje til venstre, litt gulnet. |
| `art/papir/kodelapp-ark.png` | 640×640 | Stor gul klistrelapp sett forfra, litt bøyd hjørne nede til høyre, ingen linjer (koden skrives stort i midten). |

**4. Eivblå Halvstrøm.** Byline-portrett til «Eivblås Halvstrøms hjørne» i avisa, ved
dagens oppskrift og sitatet. **512×512 px**, brystbilde, rund eller firkantet beskjæring
tåler begge. Selvsikker, litt kaotisk kjøkkensjef i 50-årene: kokkelue på snei, forkle med
flekker, tresleiv i hånda, et lurt smil. Har meninger om alt som koker («Brenner det seg,
kaller vi det karamellisert»). Varm, lun bakgrunn eller gjennomsiktig.
Fil: `art/avis/eivbla.png`.

**5. Grafikk i avisa.** Små illustrasjoner til sidene i Verdens Undergang. Svart-hvitt eller
dempet sepia som trykk i en avis (rasterpreg er greit), gjennomsiktig bakgrunn.

| Fil i spillet | Størrelse | Motiv |
|---|---|---|
| `art/avis/strom.png` | 256×256 | Strømmåler/lynbolt til strømprisen (Økonomi). |
| `art/avis/marked.png` | 384×256 | Liten markedsscene med boder og folk (Markedet i går). |
| `art/avis/kjele.png` | 256×256 | Kjele som koker over, til dagens oppskrift. |
| `art/avis/verksted.png` | 256×256 | Tannhjul og skiftenøkkel, til «Fra verkstedet». |
| `art/avis/politi.png` | 384×256 | Politibil med blålys i snøen (Kriminalitet / Politiloggen). |
| `art/avis/nattetyv.png` | 256×256 | Vaskebjørn med sekk som sniker seg forbi en bod om natta (Natt til i dag). |
| `art/avis/kupongramme.png` | 384×256 | Tom kupongramme med stiplet klippekant og saksesymbol i hjørnet. |

**6. Etterlysningsplakaten.** Bakgrunn bak ansiktet på etterlysningen, både i avisa og på
spikeren under grenuttaket. **384×512 px (3:4)**. Gulnet, litt krøllete plakat med en
tegnestift eller tapebit øverst, et tomt felt øverst til overskriften (spillet skriver «ETTERLYST»),
en tom, innrammet portrettrute i midten og et tomt felt nederst til navn og dusør.
Fil: `art/verktoy/etterlyst-plakat.png`. Lag også `etterlyst-plakat-tatt.png` med samme
lerret og et stort rødt stempel/kryss på skrå over (brukes når tyven er tatt; stempelet uten tekst).

### Status og innlegging

**Statuskontroll 11.11.2026:** Alle grafikkbestillingene i dette dokumentet er ferdig
laget, inkludert de 35 bildene bestilt 11.11.2026. Tabellen under skiller mellom
ferdige originaler og bilder som er markert som tatt i bruk i spillet.

| Hva | Størrelse | Mappe / fil i spillet |
|---|---|---|
| Markedsbakgrunn morgen, kveld og natt, samt lange hjulspor | 1672×941 hver | ✅ Originaler ferdige i `GFX_assets/ChatGPT/marked-{morgen,kveld,natt}.png` og `bilspor-lange.png`; klare for innlegging. Oversikt: `marked-dognvarianter-oversikt.jpg` |
| Maskininnmat, pluggikoner, automatsikringer, notatark, Eivblå, avisgrafikk og etterlysningsplakat | se «✅ i bruk: maskininnmat, automatsikringer, …» | ✅ i bruk: `art/innmat/*.png` (bak rutenettene i maskinene), `art/elektro/{plugget-inn,ikke-plugget-inn,batteriplass-tom,din-skinne}.png`, `art/elektro/{automat,smart}-{pa,av,gatt}.png` (sikringene på skinna), `art/papir/{notatark,kodelapp-ark}.png`, `art/avis/*.png`, `art/verktoy/etterlyst-plakat{,-tatt}.png` (+ `etterlyst-kryss.png`, krysset alene, lagt over ansiktet når tyven er tatt) |
| Nøkkelkrok (med/uten nøkkel), tomme bæreplasser (hånd, sekk), tom parkeringsplass og spor | se «✅ i bruk: små ting i grensesnittet» | ✅ i bruk |
| Ny vanlig og smart sikringsboks (av + på), automat- og forbikoblet boks, dokumentmappe (lukket + åpen) | se «Ferdig laget: sikringsbokser og dokumentmappe» | ✅ i bruk: `art/elektro/sikringsboks{,-av,-smart,-smart-av,-automat,-bypass}.png` (2×2, av-bildet når boden er uten strøm), `art/verktoy/dokumentmappe.png` (2×3) og `dokumentmappe-apen.png` (640×768, bakgrunn i vinduet; fanenavnene står på fargede knapper over) |
| Alarmsystem på boden (av + på) og butikkikon | se «Ferdig laget: alarmsystem» | ✅ i bruk: `art/devices/alarm-{av,pa}.png` (lag over boden) og `art/devices/ikon-alarm.png` |
| Fire kjøretøy (inkludert elektrisk varebil, lukket + åpent bagasjerom), ryggsekk og app-ikon til Bilbutikken | se «Ferdig laget: bilene, ryggsekken og Bilbutikken (steg 6)» | ✅ i bruk: `art/biler/bil-{tennis,toforr,highass,fuzz}{,-apen}.png` (384×288, felles beskjæring så størrelsen mellom bilene stemmer), `art/ryggsekk.png` (3×3), `art/telefon/app-bilbutikken.png` |
| Såpestykke, såpeavtrykk, blank nøkkel, kopinøkkel og nøkkelmaskin | se «Ferdig laget: såpe og nøkler (snoking)» | ✅ i bruk: `art/verktoy/{sapestykke,sapeavtrykk,blank-nokkel,kopinokkel}.png` (1×1), `art/verktoy/nokkelmaskin.png` (2×2) |
| 6 luguberte varer, gjær, falsk logo og app-ikon til Meldinger | se «Ferdig laget: luguberte varer og Meldinger-appen» | ✅ i bruk: `art/goods/{smuglersigaretter,piratfilm,kinaputter,juletre-tyv,hjemmebrent,merkevotter}.png`, `art/ravarer/{gjaer,falsk-logo}.png`, `art/telefon/app-meldinger.png` |
| To safer (liten sort 2×2 og stor grå 3×4, lukket + åpen), kodelapp, notat og forstørrelsesglass | se «Ferdig laget: safe, lapper og forstørrelsesglass» | ✅ i bruk: `art/safe-liten{,-apen}.png` (2×2), `art/safe-stor{,-apen}.png` (3×4, åpent bilde når safen er låst opp), `art/verktoy/{kodelapp,notat,lupe}.png` |
| Skjenkebevilling med vokssegl og kommuneskjold | 1×1 | ✅ i bruk: `art/verktoy/skjenkebevilling.png` |
| 6 alkoholvarer og app-ikon til Kommunen | se «Ferdig laget: alkohol og Kommunen-appen» | ✅ i bruk: `art/goods/` og `art/telefon/app-kommunen.png` (originaler i `GFX_assets/ChatGPT`) |
| 32 nye varer og 11 nye råvarer | se «Ferdig laget: 32 nye varer og 11 nye råvarer» | ✅ i bruk: `art/goods/` og `art/ravarer/` (originaler i `GFX_assets/ChatGPT`) |
| Regningskonvolutter: forfaller i dag, purret, inkasso, namsmann | 128×88 hver | ✅ Originaler ferdige i `GFX_assets/ChatGPT/regning-{due,purret,inkasso,namsmann}.png`; klare til å erstatte plassholderne i `art/post/` |
| Smarttelefon, makuleringsmaskin (av + på) og mikroplast | – | ✅ i bruk: `art/telefon/telefon.png` (1×2), `art/maskiner/makulator{,-pa}.png` (2×2), `art/ravarer/mikroplast.png` (1×1) |
| App-ikoner: Nettbutikk, Markedet, Min bod, Varsler, Bank | – | ✅ i bruk: `art/telefon/app-*.png` (Nettbutikk også i innkjøpsvinduet, Bank i bankappen) |
| Skrusikring og sikringene i boksen (inn, ut, røket) | – | ✅ i bruk: `art/elektro/skrusikring.png` (1×1), `art/elektro/sikring-{inn,ut,roket}.png` |
| Bakgrunn på telefonskjermen | 540×1080 | ✅ i bruk: `art/telefon/bakgrunn.jpg` |
| Pappkartong og plastkasse (nye, gridrettet) | – | ✅ i bruk: `art/kartong.png` (3×3), `art/plastboks.png` (4×4) |
| Telefonramme rundt telefonvinduet | 600×1200 | ✅ i bruk: `art/telefon/ramme.png` (skjermfeltet x 101–498, y 223–1027) |
| Tre lyslenker (gulhvit, stjerner, flerfarget), av + på, og butikkikoner | – | ✅ i bruk: `art/devices/lys-{standard,stjerner,farger}-{av,pa}.png` (lag over boden), `art/devices/ikon-lys-*.png` |
| Regningskonvolutter: forfaller i dag, purret, inkasso, namsmann | 3:2 | ✅ i bruk: `art/post/regning-{due,purret,inkasso,namsmann}.png` |
| Hovedforgrener på høyre bordben: av, på og støpsel 1–4 | – | ✅ i bruk: `art/power/{off,on,s1–s4}.png` (lag over boden, x 1264–1314, y 787–1007) |
| Ny postkasse (mindre), flagg oppe/nede | – | ✅ i bruk: `art/postkasse-{oppe,nede}.png` |

### Spesifikasjon: smarttelefonen

All informasjonen som før lå øverst på skjermen (klokke, hastighet, saldo, omdømme, knappene
og hendelseslinja), ligger nå i en smarttelefon. Den er en 1×2-gjenstand (1 bred, 2 høy) under disken i egen
bod; på kartet og i andres boder ligger den nederst i hjørnet. Trykk = telefonvinduet åpnes
(kan dras som avisa). Spillet legger på rødt varselmerke og vibrering selv.

```text
Make: SMARTTELEFON – a modern smartphone standing upright in portrait orientation, screen
facing directly forward, straight and grid-aligned (no diagonal tilt or perspective), no table or stand, dark
graphite body, the screen switched on with a soft blue glow and a few blurred app squares
(no readable text, no real brand or logo). Neutral equipment, no Christmas decoration.
Grid size: 1×2 cells (1 wide, 2 tall), standing upright, centered.
```

```text
Make: APP-IKON [NETTBUTIKK – shopping bag / MARKEDET – folded map / MIN BOD – small wooden
market stall / VARSLER – speech bubble / BANK – small bank building or coin stack] – a rounded-square app icon,
same rounded corner radius and soft light background for all five, one simple bold pictogram
in the middle, chunky pixel art matching the game, no text. Make all five in one session.
```

```text
Make: TELEFONBAKGRUNN – a calm portrait phone wallpaper, 1:2, a snowy Norwegian Christmas
market at dusk far away and softly blurred, deep blue/lilac sky, dark enough at the top and
bottom that white text and icons stay readable. No text, no UI.
```

### Spesifikasjon: regninger

Regningene ligger som konvolutter i postkassa (som nå er et inventarvindu med avisene). Beløp og
tekst skriver spillet selv – ingen tall eller ord i bildet utenom stempelet på inkasso/namsmann.

```text
Make: REGNING [FORFALLER I DAG / PURRET / INKASSO / NAMSMANN] – a closed paper envelope seen straight
from the front, grid-aligned, off-white paper (#f4ecd2), dark outline, a small window or stamp in the
top right. FORFALLER I DAG: plain with a green stamp. PURRET: same with a yellow "reminder" sticker.
INKASSO: red stamp across the front and slightly crumpled. NAMSMANN: black stamp, a red wax seal and
a grim look. No readable text except a simple stamp shape. Make the plain one first, then the others
as copies with only the stamps changed. Canvas 3:2 (wide).
```

### Spesifikasjon: skrusikringer

Sikringsboksen har én sikringsplass per apparat. Skrusikringene er gjenstander: dra en inn for strøm, ut for å kutte den. En røket sikring blir en «røket sikring»-gjenstand som dras ut og kastes.
Sikringer ryker bare ved strømbrudd (ikke tilfeldig ellers) og må byttes med en ny skrusikring fra Klas Olsen.
Uten sikringsboks går hovedsikringen, og hele boden mister strømmen.

```text
Make: SKRUSIKRING – a classic Scandinavian screw-in fuse (porcelain/ceramic body, metal screw
thread at the bottom, small coloured indicator "eye" on top), standing upright, front view slightly
from above, grid-aligned. Neutral equipment, no Christmas decoration. Grid size: 1×1 cells.
```

```text
Make: SIKRING SETT OVENFRA [INN / UT / RØKET] – the same screw fuse seen straight from above, round,
for a small 64×64 icon: INN = screwed in, green indicator eye; UT = loosened, slightly raised and
darker, grey eye; RØKET = blown, black scorched eye with a little soot. Make INN first, then the two
others as exact copies where only the eye/height changes. Transparent background.
```

### Spesifikasjon: makuleringsmaskin og mikroplast

```text
Make: MAKULERINGSMASKIN [AV / PÅ] – a small office paper shredder bin, front view slightly from
above, grid-aligned, graphite top with a paper slot, light grey bin with a small window showing
shredded paper strips, one status LED (OFF dark / ON green). Neutral office equipment, no
Christmas decoration. Grid size: 2×2 cells. Make OFF first, then ON as an exact copy where only
the LED changes.
```

```text
Make: MIKROPLAST – a small heap of tiny colourful plastic flakes and fragments (white, blue, red,
a little green), slightly glittery, looks like trash. Grid size: 1×1 cells.
```

Legg ferdige serier i `GFX_assets/ChatGPT`, så legger Claude dem inn og justerer størrelse og plassering.

### Spesifikasjon: rabattkupong og gavekort

Begge ligger under disken som 1×1-gjenstander og vises også stort når man trykker på dem.
Tallene (prosent, kronebeløp) og datoene skriver spillet selv – **ingen tall eller tekst i
bildet** utenom butikknavnet på gavekortene.

```text
Make: RABATTKUPONG – a small paper coupon cut out of a newspaper, grid-aligned rectangle
with slightly irregular cut edges, no diagonal tilt,
with a dashed cut line around the edge, off-white newsprint (#f7eed8) with a bold red (#c8102e)
header band and a small pair of scissors icon in one corner. Leave the middle blank (the game
writes the discount there). Grid size: 1×1 cells.
```

```text
Make: GAVEKORT [KIWI / REMA 1000 / Extra] – a plastic gift card with a small gold ribbon bow
in the top right corner, card color [KIWI #1f8f3a with white text / REMA 1000 #1d3f8f with white
text / Extra #e30613 with yellow #ffe600 text], the store name in simple bold letters, a subtle
shine on the plastic. These are parody shops in a game, so no real logos – just the name in a
plain bold font. Grid size: 1×1 cells. Make all three in one session so they match.
```

Gavekortselgerne (Kiwi-Kjell, Rema-Rita og Ekstra-Eva) tegnes av spillet med DiceBear, som de
andre kundene – de trenger ingen egen grafikk. Tilbudsmerket i nettbutikken er laget med CSS.

### Levert: Opp-kaster, tidsur og gripearmmoduler (05.12.2026)

Opp-kasteren bruker `maskiner/oppkaster.png` og `maskiner/oppkaster-pa.png` (384 × 512). Tidsuret bruker
`elektro/tidsur.png` (256 × 256). De tre gripearmmodulene er 256 × 256 og bruker samme komponenter og motiv på
grønt, blått og lilla kretskort. Bildestiene er koblet inn i `shared/products.ts`. Spillbilder er oppdatert.

```text
Make: OPP-KASTER [AV / PÅ] – a rickety homemade contraption that lifts goods up onto a market stall
counter: the work of an eccentric village inventor, built from scrap. Front view slightly from above,
grid-aligned, taller than wide. A small wooden crate at the bottom with a square dark loading tray in
front (the "pattern" slot), two slightly crooked metal posts with a lift platform between them, a
large cogwheel driving a rope-and-pulley hoist, a hand crank on the side, mismatched bolts, a patched
belt, and a small bulb lamp on a bent wire. Charming and a bit wobbly, but readable at small size.
No Christmas decoration, no text. Grid size: 3×4 cells (3 wide, 4 tall). Make OFF first (lamp dark,
platform down), then ON as an exact copy where only the lamp glows, the tray glows faintly warm, the
platform is raised and the cogwheel is turned slightly.
```

```text
Make: TIDSUR – a white mechanical plug-in timer for a power socket, front view, grid-aligned. Round
dial with a ring of small push-pins for the hours (some pressed in), a red pointer, and two sockets
at the bottom. Slightly worn plastic. Grid size: 2×2 cells.
```

```text
Make: MODUL GRIPEARM [ENKEL / UTVIDET / FULLUTSTYRT] – a machine module circuit board in the same style as
the other modules (same board shape and grade colours: green / blue / purple). The printed symbol is a small
robotic gripper claw holding a box. Grid size: 2×2 cells. Make ENKEL first, then the two other grades as
exact copies where only the board colour changes.
```

Ferdig serie, originaler og kontrollark ligger i `GFX_assets/ChatGPT/oppkaster-tidsur-gripearm/`.
