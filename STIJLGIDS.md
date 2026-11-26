# Oefenlab-stijlgids en startprompt

Gebruik dit document als je een nieuwe app of een nieuw programma maakt dat er net zo uit moet zien en net zo moet
voelen als Oefenlab. Het eerste deel is een prompt die je naar Claude kopieert. Daarna volgt de stijlgids zelf, waar
de prompt naar verwijst.

De bron is altijd `website/assets/css/app.css`. Wijken dit document en de CSS van elkaar af, dan geldt de CSS. Werk dit
document dan bij.

---

## 1. Startprompt (kopieer dit blok)

Vul `<APP>` en `<DOEL>` in.

```
Maak <APP>: <DOEL>.

Het moet er precies zo uitzien en zo aanvoelen als Oefenlab. Lees eerst
website/STIJLGIDS.md helemaal en daarna website/assets/css/app.css. Neem de basis van die
CSS letterlijk over (tokens, knoppen, kaarten, schuifknop, animaties, feedbackbalk) en
verzin geen eigen variant.

Vaste eisen
- Taal: Nederlands, je-vorm, korte zinnen, B1-niveau. Geen jargon in de interface.
- Speels en duidelijk: Fredoka voor koppen, Nunito voor tekst, "indrukbare" knoppen en
  kaarten met een dikke onderrand, één kleur per onderwerp, groen = goed, rood = fout,
  oranje = bijna of tip.
- Alleen een licht thema. Wit als achtergrond, geen verlopen, geen glas, geen schaduwen
  behalve bij menu's en dialogen.
- Mobiel eerst: werkt vanaf 320 px breed, 16 px marge, geen horizontaal scrollen,
  knoppen minstens 44 px hoog.
- Toegankelijk: zichtbare focusring, aria-labels op iconknoppen, prefers-reduced-motion
  respecteren, kleur is nooit de enige drager van betekenis.
- Animaties zijn kort en veren (var(--spring)); ze helpen de leerling, ze leiden niet af.
- Inhoud en app gescheiden: de app-code weet niets van het vak; alle vakinhoud zit in
  aparte inhoudsbestanden met een vaste vorm.
- Elke som of vraag die automatisch wordt gemaakt, wordt in een test nagerekend.

Werkwijze
1. Schets eerst de schermen en de stroom (welk scherm, welke knop, wat gebeurt er) en
   leg die kort aan mij voor.
2. Bouw de basis met de Oefenlab-CSS, daarna de schermen.
3. Controleer op 375 px en 1280 px breed, met toetsenbord en met reduced motion.
4. Laat me zien wat je hebt gemaakt en wat ik zelf nog moet beslissen. Commit niet zonder
   te vragen.
```

---

## 2. Karakter in één alinea

Oefenlab is een vriendelijke oefenomgeving voor leerlingen van 15 tot 20 jaar. Het voelt als een spel, maar het blijft
rustig en serieus over de inhoud. Er staat veel wit op het scherm, de letters zijn rond en de knoppen geven echt mee als
je erop drukt. Kleur gebruiken we spaarzaam en altijd met een betekenis: per onderwerp één kleur, groen voor goed en
voortgang, rood voor fout, oranje voor bijna of een tip. Elke beloning is klein en snel (een pop, een stukje confetti)
en houdt het oefenen niet op.

**Wel:** groot en duidelijk, één ding tegelijk, direct feedback, vriendelijke korte teksten, kleur met betekenis.
**Niet:** donkere thema's, verlopen, glaseffecten, stockfoto's, emoji als iconen, lange uitleg vooraf, pop-ups die je
moet wegklikken.

---

## 3. Kleuren

Neem deze tokens letterlijk over. Gebruik in componenten altijd de variabele en nooit de hexwaarde.

| Token | Waarde | Gebruik |
|---|---|---|
| `--bg` | `#ffffff` | achtergrond, kaarten |
| `--ink` | `#1b1d2a` | hoofdtekst, donkere kaarten (`--dark`) |
| `--ink-2` | `#474c60` | lopende tekst, uitleg |
| `--muted` | `#646a7e` | labels, metadata, tellers |
| `--line` / `--line-2` | `#e4e6ee` / `#d3d6e2` | randen; `--line-2` bij hover en invoervelden |
| `--soft` | `#f5f6fa` | zachte vlakken, panelen, chips |
| `--green` / `--green-d` | `#1f9d55` / `#16803f` | goed, primaire knop, voortgang, links |
| `--green-soft` / `-line` / `-ink` | `#e8f8ef` / `#b4e8c9` / `#125a31` | goed-vlak, rand en tekst |
| `--red` / `-soft` / `-line` / `-ink` | `#e5484d` / `#fff1f1` / `#f8c6c8` / `#8f1d21` | fout |
| `--amber` / `-soft` / `-ink` | `#e08600` / `#fff4e2` / `#8a4b00` | bijna, tip, reeks (streak) |
| focusring | `#7aa7ff` | `outline: 3px solid`, ook als rand van een actief invoerveld |

**Kleur per onderwerp.** Elk onderwerp krijgt een paar: een `kleur` (verzadigd, leesbaar met witte tekst) en een
`zacht` (een heel lichte tint voor vlakken). Geef ze door als CSS-variabelen `--c` en `--s` op de kaart. De
bestaande reeks staat hieronder; nieuwe onderwerpen kiezen uit deze reeks, of een tint met dezelfde helderheid.

| kleur | zacht | | kleur | zacht |
|---|---|---|---|---|
| `#2563eb` blauw | `#e6f0ff` | | `#7c3aed` paars | `#efe7ff` |
| `#db2777` roze | `#ffe8f1` | | `#0891b2` cyaan | `#e0f4f9` |
| `#c26a00` oranje | `#fff4e2` | | `#0d9488` blauwgroen | `#e0f7f5` |

Groen en rood zijn niet beschikbaar als onderwerpkleur, want ze betekenen goed en fout.

**Contrast.** Tekst op wit is minstens `--muted` (contrast ≥ 4,5:1). Witte tekst alleen op de verzadigde kleuren.

---

## 4. Typografie

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap">
```

- **Fredoka** (`--display`) voor koppen, grote getallen, het logo en de vraag zelf. Gewicht 600, en 700 voor de
  grootste kop. `letter-spacing: -0.01em`, `line-height: 1.15`, `text-wrap: balance`.
- **Nunito** (`--body`) voor al het andere. De basis is 16 px, gewicht 500, `line-height: 1.55`. Labels en knoppen
  gebruiken 700–800. Nunito is nooit lichter dan 500.
- **Eyebrow** (een klein label boven een kop): 13 px, 800, hoofdletters, `letter-spacing: .07em`, `--muted`.
- **Getallen** in tellers en scores: `font-variant-numeric: tabular-nums`.
- **Wiskunde**: MathJax 3 (SVG) met `\( … \)` en `\[ … \]`, links uitgelijnd. Gebruik een decimale komma: `{,}` in TeX.

| Rol | Grootte |
|---|---|
| Hero-kop | `clamp(2.2rem, 5vw, 3.4rem)`, 700 |
| Paginakop | `clamp(2rem, 4.4vw, 2.8rem)`, 700 |
| Sectiekop | 22–28 px |
| Kaarttitel | 17–20 px |
| De vraag (prompt) | `clamp(1.45rem, 3.4vw, 2rem)` in Fredoka 500 |
| Lange vraag | `clamp(1.1rem, 2.4vw, 1.3rem)` in Nunito 600 |
| Inleidende alinea | 18–19 px, `--ink-2`, `max-width` 44–60ch |

---

## 5. Vorm, ruimte en indeling

- **Randen**: altijd 2 px, `--line`. Dingen die je kunt indrukken hebben een **dikke onderrand**: knop 4 px, kaart 6 px,
  antwoordoptie 5 px. Dat is het belangrijkste kenmerk van de stijl.
- **Hoekafronding**: 10 px voor kleine onderdelen, 14–16 px voor knoppen en velden, 18–22 px voor kaarten en panelen,
  999 px voor pillen en chips.
- **Ruimte**: gebruik alleen de schaal `--space-xs 8` · `sm 12` · `md 20` · `lg 32` · `xl clamp(40,5vw,56)` ·
  `2xl clamp(56,8vw,96)`. Zet een sectie `2xl` van de vorige af en houd de afstand in een raster op `md`.
- **Breedte**: de pagina heeft `.wrap` met een maximum van 1120 px, oefenschermen 800 px en leesteksten 720 px. De marge
  is `max(16px, env(safe-area-inset-*))`.
- **Rasters**: `repeat(auto-fill, minmax(min(100%, 230–330px), 1fr))`. Onder 560 px wordt het één kolom of een lijst.
- **Breekpunten**: 420 · 560 · 760 · 860 · 900 · 1180 px.
- **Bovenbalk**: sticky, 68 px hoog, wit op 94% met `backdrop-filter: blur(10px)`, en een onderrand van 2 px.
- **Schaduw** alleen bij menu's (`0 16px 40px rgba(20,22,40,.14)`) en dialogen (`0 24px 64px rgba(20,22,40,.2)`).
  Diepte maak je verder met `inset 0 -4px 0 rgba(0,0,0,.18)` op gekleurde vlakken.

---

## 6. Componenten

Neem de klassen over uit `app.css`. Hieronder staat wat elke component doet en hoe je hem gebruikt.

| Component | Klasse | Kenmerken |
|---|---|---|
| Knop | `.btn` | Min. 44 px hoog, 800, onderrand 4 px. Bij `:active` zakt hij 2 px in. |
| Primaire knop | `.btn.primary` | Groen met witte tekst en een inset-schaduw. Maximaal één per scherm. |
| Grote knop | `.btn.big` | 54 px, voor de hoofdactie ("Begin met oefenen"). |
| Stille knop / iconknop | `.btn.ghost`, `.iconbtn` | Altijd met `aria-label`. |
| Kaart | `.card` | Onderrand 6 px. Bij hover komt hij 3 px omhoog, bij `:active` zakt hij in. Komt binnen met `rise`, gespreid via `--i`. |
| Donkere kaart | `.card.dark` | Voor één bijzondere actie, bijvoorbeeld "Echte tentamenvragen". |
| Schuifknop | `.seg` | Keuze uit 2–3 opties (niveau, modus), met `role="radio"` / `aria-checked`. |
| Voortgangsbalk | `.bar > i` | `--w` voor de breedte, `--c` voor de kleur. |
| Status-pil | `.st-kan` / `-bijna` / `-lastig` / `-nieuw` | Groen / oranje / rood / grijs. |
| Chip | `.chip`, `.chip.g`, `.chip.a` | Kleine samenvatting, bijvoorbeeld van een score. |
| Antwoordoptie | `.opt` met `.k` (letter) | Goed: `.right` met `pop`. Fout: `.wrong` met `shake`. |
| Invoerveld | `.field input` | 54 px, 19 px tekst. Focus blauw, goed groen, fout schudt. |
| Paneel | `.panel`, `.panel.tip` | Uitleg of hint in een zacht vlak, met een `.kick`-label erboven. |
| Feedbackbalk | `.fbar.ok` / `.fbar.bad` | Veert van onderen in beeld, met een icoon, een korte kop, één zin en één knop. |
| Klaar-scherm | `.done`, `.badge`, `.bigscore`, `.confetti` | Klein feestje, daarna meteen de volgende stap. |
| Dialoog | `<dialog>` | 22 px afronding, `pop` bij openen. Kop sticky. |
| Onthulling | `.reveal-card .reveal` | Bij hover veert één korte zin omhoog in de onderwerpkleur. Op touch verborgen. |
| Uitklapper | `<details>` (`.faq`, `.ctx`) | Een `+` die bij openen 45° draait. |

**Iconen**: lijniconen in SVG, `viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-width` 2,2–2,6, ronde uiteinden.
Geen icoonbibliotheek en geen emoji.

**Illustraties**: kleine SVG's van 124 × 72 in de onderwerpkleur, met dikke ronde lijnen (3,5 px) en `vector-effect:
non-scaling-stroke`. Ze zijn **berekend** uit de echte inhoud, zodat een grafiek de juiste vorm en de juiste nulpunten
heeft. Gebruik geen stockfoto's.

**Logo**: een groen afgerond vierkant van 40 px met een witte letter in Fredoka, en een donkere onderkant als inset.
Het favicon is een groen vierkant met een witte ring.

---

## 7. Beweging

| Naam | Waarvoor |
|---|---|
| `--ease: cubic-bezier(.2,.8,.2,1)` | Gewone overgangen, 0,1–0,5 s |
| `--spring: cubic-bezier(.34,1.56,.64,1)` | Iets dat verschijnt of beloont, zodat het licht overschiet |
| `rise` | Elementen komen binnen (12 px omhoog en infaden), gespreid met `--i × 45–90 ms` |
| `pop` | Goed antwoord, badge, dialoog |
| `shake` | Fout antwoord of leeg veld |
| `bump` | Een teller die omhoog gaat (streak, score) |
| `leave` | Een stap die verdwijnt (0,18 s naar links) |
| `wobble` | Illustratie bij hover |

Elke animatie duurt korter dan 0,8 s en blokkeert de invoer niet. Onder `prefers-reduced-motion: reduce` gaan alle
animaties naar ~0 s. Dat blok neem je letterlijk over.

---

## 8. Schrijfwijzer: teksten en toon

De leerling moet het gevoel hebben dat er een vriendelijke docent naast zit: iemand die rustig uitlegt, ziet wat je
waarschijnlijk dacht, en je net genoeg helpt om zelf verder te kunnen. De begrippen (les, naslag, begeleiding,
tentamentaal, docententaal, begripsvaardigheid, handigheid) staan in `GLOSSARY.md`.

### 8.0 De toon in één zin (bijgesteld 26 november 2026)

Een mix van Duolingo en Brilliant: vriendelijk, beschrijvend en direct tegen de leerling, alsof iemand naast je zit en
met je meedenkt. Nooit betuttelend en nooit kinderachtig: het blijft een plek waar volwassenen serieus oefenen.

- **Praat tegen de leerling**, niet over de stof. "Je ziet het aan de afgeleide" in plaats van "De afgeleide toont".
- **Geen losse formules zonder woorden.** Elke stap in een voorbeeld krijgt een korte zin: wat doe je, en waarom.
  Wiskunde staat altijd in TeX, ook losse letters en getallen in een zin (\(t = 5\), niet "t = 5").
- **Kopjes zijn uitnodigend**, geen labels: "Kijk even mee" in plaats van "Zo gaat het", "Nu jij" in plaats van
  "Jouw beurt", "Laat de volgende stap zien" in plaats van "Volgende regel".
- **Begin met iets herkenbaars** (een app die gebruikers wint, een zaadje dat kiemt) en kom dan bij de wiskunde.

| Voor | Na |
|---|---|
| **Zo gaat het** · *Neemt \(B = t \cdot e^{-0{,}25t+6}\) op t = 5 nog toe?* · 1: \(B' = (1 - 0{,}25t)e^{-0{,}25t+6}\) · *Volgende regel* | **Kijk even mee** · *Neemt \(B\) op \(t = 5\) nog toe?* · "Of iets toeneemt, zie je aan de afgeleide. \(B\) is \(t\) keer een e-macht, dus je gebruikt de productregel." \(B' = …\) · *Laat de volgende stap zien* |

Technisch: een voorbeeld in `naslag.js` heeft naast `regels` een lijst `uitleg` (even lang). De les en de naslag tonen
die zin boven elke regel. De toon aanpassen is zo alleen tekst bewerken.

### 8.1 Wie praat er

- De docent zegt **je** tegen de leerling, en **we** als jullie samen een stap zetten ("We kijken eerst wat je telt").
  Nooit "ik", geen mascotte, geen naam.
- **Taalniveau B1.** Veel CCVX-leerlingen hebben een andere moedertaal, of doen na jaren weer wiskunde. Dus: korte zinnen,
  één gedachte per zin, gewone woorden. Een vakwoord leg je de eerste keer kort uit.
- **Warm en volwassen.** Niet kinderachtig, geen emoji, zuinig met uitroeptekens.

### 8.2 Twee soorten taal

| | Waar | Hoe |
|---|---|---|
| **Tentamentaal** | het verhaal en de eindvraag van een som | Zoals op het tentamen ("Bereken", "Toon aan", "Rond af op"), maar in goedlopend Nederlands. Zo oefent de leerling ook het lezen van tentamenvragen. |
| **Docententaal** | les, naslag, en alle begeleiding: de vraag per stap, hint, feedback, tussenzinnen | Zoals hierboven in 8.1. |

### 8.3 Feedback

- **Bij goed:** zeg wát er goed was. De kop is kort en rustig ("Klopt"); de zin eronder geeft de reden.
- **Bij fout:** de kop is "Nog niet". Daaronder benoem je wat de leerling waarschijnlijk dacht, en geef je een duwtje in
  plaats van het antwoord. Bij rekenstappen herkent de trainer bekende denkfouten (`fouten: [{ waarde, why }]`).
- **Maximaal twee korte zinnen.** Na de tweede fout mag de leerling het antwoord zien, met uitleg.
- **Geen losse lofwoorden** zoals "Netjes!" of "Sterk!". Warme zinnen komen alleen op vaste momenten: na drie goed op rij,
  als het na een fout toch lukt ("Zie je, zo lukt het wel"), en aan het eind van een som of reeks.

### 8.4 Uitleg tegenover oefenen

- **Begripsvaardigheid** (iets wat je moet snappen, waarbij vaak de verkeerde aanpak wordt gekozen): de les begint met een
  herkenbare situatie, dan het idee, de grafiek, en een valkuilvraag die precies de verkeerde aanpak uitlokt. In de som
  kleine stappen, met een tussenzin vóór de lastige stap.
- **Handigheid** (iets wat je door herhaling leert): een korte les ("zo werkt het", één voorbeeld met de valkuil eronder,
  meteen zelf proberen), daarna een **reeks van 5** korte sommen. In de som grote stappen; denkfouten vangt de
  feedback op in plaats van een aparte keuzevraag.
- Een som heeft hooguit ongeveer 4 stappen. Niveau en punten blijven gelijk aan het tentamen.

### 8.5 Voor en na

| Voor | Na |
|---|---|
| *De kans op dat de huurder komt opdagen is steeds 0,7. Bereken de kans op precies 2 keer dat de huurder komt opdagen.* | *Een vakantiepark heeft voor het weekend 10 bungalows verhuurd. De kans dat een huurder ook echt komt, is 0,7. Bereken de kans dat precies 6 huurders komen.* |
| Fout gekozen "Normaal verdeeld": *Je telt een aantal keer succes: dat is binomiaal.* | *De normale verdeling gebruik je voor dingen die je meet, zoals lengte of gewicht. Hier tel je hoe vaak iets gebeurt. Welke verdeling telt?* |
| Goed: *Netjes!* | *Klopt. Je doet 10 keer hetzelfde, met steeds dezelfde kans 0,7, en je telt hoe vaak het lukt.* |
| Fout getal: *Ik kan dit niet goed lezen* of alleen *Nog niet helemaal* | *Je bent (10 boven 6) vergeten. Dan reken je maar één volgorde uit, terwijl de 6 keer succes op veel plekken kunnen vallen.* |
| *n keer hetzelfde experiment met kans p: P(X = k) = (n boven k) · p^k · (1 − p)^(n − k).* | *Je doet iets n keer, met elke keer dezelfde kans p. Je telt hoe vaak het lukt. Dat aantal heet X, en X is binomiaal verdeeld.* |

### 8.6 Overige teksten

- **Knoppen** zeggen wat er gebeurt: "Begin met oefenen", "Volgende stap", "Bekijk je score". Geen "OK", "Verzenden" of
  "Klik hier".
- **Lege staat en invoerfouten:** zeg wat de leerling nu moet doen ("Vul eerst een antwoord in.").
- **Hover-teksten:** één zin van hooguit ongeveer 10 woorden.
- Decimale komma, Nederlandse notatie, en de termen van het tentamen.

---

## 9. Patronen voor een oefenomgeving

Dit zijn de vaste bouwstenen van de trainer. Hergebruik ze in een nieuwe app in plaats van nieuwe te verzinnen.

1. **Kiezen.** Een scherm met kaarten per onderwerp (kleur, illustratie, status en voortgangsbalk). Bovenaan staat één
   duidelijke hoofdactie: "Ga verder" of "Begin met de belangrijkste". Instellingen kies je met een `.seg`: niveau
   *Basis / Tentamen / Pittig* en modus *Stap voor stap / Helemaal zelf*.
2. **Oefenen.** Eén vraag per scherm, met een voortgangsbalk in de bovenbalk. De vraag is groot. Daaronder staat een
   stapkaart met één deelvraag tegelijk (meerkeuze of invoer). Hulpmiddelen zitten onder kleine knoppen: Tip, Theorie,
   Grafiek en Bekijk antwoord.
3. **Feedback.** Na elk antwoord veert de feedbackbalk van onderen in beeld. Enter gaat door naar de volgende stap. Bij
   een fout mag de leerling het opnieuw proberen; daarna volgt "Zo zit het" met de uitleg.
4. **Uitwerking.** Naast of onder de vraag groeit regel voor regel de uitwerking mee. Een nieuwe regel licht kort groen
   op.
5. **Afronden.** Een badge, een score of chips, een kort feestje en meteen twee knoppen: hetzelfde opnieuw of door.
6. **Voortgang.** Per vaardigheid houdt de app een status bij (*kan ik / bijna / lastig / nieuw*). Een onderwerp telt als
   "onder de knie" na 5 sommen zonder hulp. Voortgang staat lokaal, en in een account als de leerling is ingelogd.

### Opbouw van de code

- Platte HTML, één gedeelde `app.css` en losse JS-bestanden, zonder build-stap. Een pagina werkt door hem gewoon te
  openen.
- De **app** (`trainer.js`) weet niets van het vak. De **inhoud** levert generators aan met een vaste vorm (`topic`,
  `rand(niveau)` en `build(params)`, die stappen, antwoorden, uitleg en `verify` teruggeeft).
- Elke generator heeft een test die duizenden sommen maakt en controleert dat er precies één goed antwoord is, dat het
  antwoord klopt en dat de app het ook goedkeurt, als breuk én afgerond.

---

## 10. Voor later: oefenomgeving op maat met AI

Het idee is dat een leerling vertelt wat hij of zij moet kunnen, waarna er een oefenomgeving in Oefenlab-stijl
verschijnt. De volgende stijlafspraken passen bij dat idee.

**Intake (vragen stellen)**
- Eén vraag per scherm, als stapkaart. Voorkeur voor antwoordkaarten (`.opt`) of een `.seg` boven vrij typen, met één
  open veld voor "Waar wil je mee oefenen?".
- Ongeveer 3–5 vragen: vak en niveau, onderwerp of toets, wat al goed gaat, wat lastig is, en hoeveel tijd er is.
- De voortgangsbalk bovenin laat zien hoeveel vragen er nog komen. Er is altijd een knop "Terug".

**Laadscherm (terwijl de omgeving wordt gemaakt)**
- Geen lege spinner. Laat stappen zien die één voor één groen afvinken, zoals in de `.steps3`-lijst: "Je vragen
  lezen", "Onderwerpen kiezen", "Sommen maken", "Alles nakijken". Toon daarbij de illustratie van het onderwerp, met
  een rustige `wobble`.
- Een korte tip of een weetje in een `.panel.tip`, zodat het wachten iets oplevert.
- Als het langer duurt dan ~8 s, zeg dat eerlijk ("Nog even, we kijken alles na").

**Gegenereerde omgeving**
- De AI levert **inhoud** in de vaste vorm van paragraaf 9 (onderwerpen, vaardigheden, stappen, uitleg, antwoorden) en
  geen eigen HTML of CSS. De bestaande trainer toont die inhoud. Zo blijft de stijl altijd gelijk.
- Elke gegenereerde som wordt vóór het tonen gecontroleerd met een `verify`, waar dat kan in code en niet door de AI.
  Valt een som af, dan maakt de app een nieuwe.
- Kleuren komen uit de onderwerpreeks van paragraaf 3, en illustraties uit de berekende SVG-bibliotheek.

---

## 11. Checklist voor oplevering

- [ ] Fredoka en Nunito geladen, tokens overgenomen, geen losse hexwaarden in componenten
- [ ] Knoppen en kaarten hebben de dikke onderrand en zakken in bij indrukken
- [ ] Hooguit één primaire (groene) knop per scherm
- [ ] Groen, rood en oranje alleen met hun betekenis; elk onderwerp één kleur
- [ ] 320 px, 375 px en 1280 px getest: geen horizontaal scrollen, knoppen ≥ 44 px
- [ ] Met het toetsenbord bruikbaar, focusring zichtbaar, `aria-label` op iconknoppen
- [ ] Werkt met `prefers-reduced-motion`
- [ ] Teksten in je-vorm, kort en helpend; geen "fout", geen emoji
- [ ] Inhoud gescheiden van de app, en de tests rekenen alle gegenereerde sommen na
