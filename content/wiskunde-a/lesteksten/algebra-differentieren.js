/*
 * Lesteksten (route Leren) voor Differentiëren: afgeleide, opt-afgeleide, opt-extreem en groei-snelheid.
 * Zelfde opbouw en velden als voorbeeld.js (zie daar en STIJLGIDS.md 8.0). opt-helling staat in voorbeeld.js.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'afgeleide': {
    intro: String.raw`<p>Denk aan een fietstocht door de heuvels. Soms is de weg steil, soms bijna vlak. Met een grafiek is het net zo: op de ene plek loopt hij steil omhoog, op een andere plek bijna plat. Hoe steil de grafiek op één punt is, heet de <b>helling</b>.</p>
      <p>Die helling is de helling van de <b>raaklijn</b>: de rechte lijn die de grafiek op dat punt net raakt. De <b>afgeleide</b> \(f'(x)\) is een nieuwe formule die je bij elke \(x\) die helling geeft. Je spreekt het uit als "f-accent van \(x\)". Op het tentamen kom je de afgeleide steeds tegen: bij een helling, een raaklijn of een top.</p>
      <p>Bestaat de formule uit machten van \(x\)? Dan gebruik je de <b>machtsregel</b>:</p>
      <p class="nb">\((a \cdot x^n)' = n \cdot a \cdot x^{n-1}\)</p>
      <ul><li>De macht \(n\) komt als factor naar voren.</li>
        <li>De nieuwe macht is één lager: \(n - 1\).</li>
        <li>Een term met alleen \(x\) wordt een getal: \((5x)' = 5\).</li>
        <li>Een los getal, zoals \(-7\), wordt \(0\). Het schuift de grafiek alleen omhoog of omlaag, en maakt hem niet steiler.</li></ul>
      <p>Een voorbeeld: bij \(f(x) = 2x^3 + 5x - 7\) hoort \(f'(x) = 6x^2 + 5\). De helling in \(x = 1\) is dan \(f'(1) = 6 + 5 = 11\). Voor breuken, producten en "iets ín iets" zijn er extra regels. Die leer je bij de rekenregels voor differentiëren.</p>`,
    herken: String.raw`Je ziet een formule met \(x\) en een vraag over de helling, de raaklijn of een top. Bijvoorbeeld: "Waar loopt de raaklijn horizontaal?" of "Bereken de \(x\)-coördinaten van de toppen."`,
    idee: String.raw`<p>Op het tentamen staat bijna nooit "bereken de afgeleide". Er staat een woord dat je eerst vertaalt. De afgeleide is de helling, dus:</p>
      <ul><li>"de helling in \(x = 4\)": reken \(f'(4)\) uit.</li>
        <li>"horizontale raaklijn", "top", "maximum" of "minimum": daar loopt de grafiek even plat, dus los je \(f'(x) = 0\) op.</li>
        <li>"raaklijn evenwijdig aan \(y = 3x + 1\)": evenwijdige lijnen zijn even steil, dus los je \(f'(x) = 3\) op.</li></ul>
      <p>Heb je de vraag zo vertaald, dan is de rest gewoon rekenen.</p>`,
    voorbeeldVraag: String.raw`\(f(x) = x^3 - 12x + 5\). Bereken de \(x\)-coördinaten van de toppen.`,
    voorbeeldUitleg: [
      String.raw`Een top is een plek waar de grafiek even plat loopt. Daarvoor heb je eerst de afgeleide nodig: \(x^3\) wordt \(3x^2\), \(-12x\) wordt \(-12\) en de \(5\) valt weg.`,
      String.raw`In een top is de helling \(0\). Daarom stel je de afgeleide gelijk aan \(0\).`,
      String.raw`Tel aan beide kanten \(12\) op en deel door \(3\). Dan staat \(x^2\) alleen.`,
      String.raw`Je krijgt \(4\) met \(2^2\), maar ook met \((-2)^2\). Vergeet de negatieve oplossing dus niet: de grafiek heeft twee toppen.`,
    ],
    stappen: [
      String.raw`Vertaal de vraag. Helling in een punt: reken \(f'(a)\) uit. Top of horizontale raaklijn: los \(f'(x) = 0\) op. Evenwijdig aan een lijn: los op dat \(f'(x)\) gelijk is aan de richtingscoëfficiënt van die lijn.`,
      String.raw`Kies de regel. Alleen machten van \(x\)? Dan de machtsregel. Een product, een breuk, of iets in een wortel of e-macht? Dan de product-, quotiënt- of kettingregel.`,
      String.raw`Bepaal \(f'(x)\) en maak hem zo eenvoudig mogelijk. Met een nette afgeleide gaat de volgende stap veel makkelijker.`,
      String.raw`Vul in, of los de vergelijking op. Staat er een kwadraat, denk dan aan twee oplossingen: een positieve en een negatieve.`,
      String.raw`Wordt er naar de \(y\)-coördinaat of de waarde van een top gevraagd? Vul de \(x\) dan in \(f\) in, niet in \(f'\). De afgeleide geeft alleen de helling, en die is in een top altijd \(0\).`,
    ],
    valkuil: String.raw`Je vindt \(x = 2\) en vult dat in \(f'\) in om te zien hoe hoog de top is. Dan krijg je altijd \(0\), want dat was juist de helling. De hoogte van de top vind je in \(f\) zelf: \(f(2) = 8 - 24 + 5 = -11\).`,
  },

  'opt-afgeleide': {
    intro: String.raw`<p>In contextopgaven zijn de formules vaak ingewikkelder dan een paar machten van \(x\). Denk aan een winst die een breuk is, of een aantal dat gelijk is aan \(t\) keer een e-macht. Met alleen de machtsregel kom je er dan niet. Op het tentamen staat bijvoorbeeld: "Toon aan dat de afgeleide gelijk is aan …". In de volgende vraag gebruik je die afgeleide dan weer.</p>
      <p>Voor zulke formules zijn er drie extra regels. Ze staan op de formulelijst. Het gaat er vooral om dat je ziet wanneer je welke nodig hebt:</p>
      <ul><li><b>Productregel</b>, voor iets keer iets, zoals \(5t \cdot e^{-0{,}2t}\): \((f \cdot g)' = f' \cdot g + f \cdot g'\). Je differentieert om de beurt één van de twee stukken en laat het andere staan.</li>
        <li><b>Quotiëntregel</b>, voor een breuk met de variabele in de noemer: \(\left(\dfrac{t}{n}\right)' = \dfrac{t' \cdot n - t \cdot n'}{n^2}\). Hier staat \(t\) voor de teller en \(n\) voor de noemer, dus niet voor de tijd.</li>
        <li><b>Kettingregel</b>, voor iets ín iets, zoals \(\sqrt{x^2 + 9}\) of \(e^{-0{,}2t}\): je neemt de afgeleide van de buitenkant, en doet die keer de afgeleide van de binnenkant.</li></ul>
      <p>Een klein voorbeeld van de kettingregel: bij \(N = e^{-0{,}2t}\) is de buitenkant de e-macht en de binnenkant \(-0{,}2t\). De e-macht blijft zichzelf, en de binnenkant geeft \(-0{,}2\). Dus \(N' = -0{,}2 \cdot e^{-0{,}2t}\).</p>`,
    herken: String.raw`Je ziet een formule met een breuk, een product of een e-macht, zoals \(\dfrac{40t}{t^2 + 4}\) of \(5t \cdot e^{-0{,}2t}\). Vaak staat erbij: "Toon aan dat de afgeleide gelijk is aan …".`,
    idee: String.raw`<p>Het lastigste is niet de regel zelf, maar zien welke regel je nodig hebt. Kijk daarom naar de buitenste vorm: wat zou je als <b>laatste</b> doen als je de formule met een getal uitrekent?</p>
      <ul><li>Als laatste deel je: de quotiëntregel.</li>
        <li>Als laatste vermenigvuldig je twee stukken die allebei de variabele bevatten: de productregel.</li>
        <li>Als laatste neem je een wortel, een macht of een e-macht van iets met de variabele: de kettingregel.</li></ul>
      <p>Schrijf daarna eerst de losse stukken en hun afgeleiden op. Pas dan vul je ze in de regel in. Zo raak je onderweg niets kwijt.</p>`,
    voorbeeldVraag: String.raw`Bereken de afgeleide van \(W = \dfrac{q^2 - 4}{q + 4}\).`,
    voorbeeldUitleg: [
      String.raw`\(W\) is een breuk met \(q\) in de noemer, dus je gebruikt de quotiëntregel. Schrijf eerst de teller, de noemer en hun afgeleiden apart op.`,
      String.raw`Vul de vier stukken in de regel in: \(t' \cdot n - t \cdot n'\) boven de streep, en de noemer in het kwadraat eronder. Zet haakjes om \(q^2 - 4\), want het minteken geldt voor dat hele stuk.`,
      String.raw`Werk alleen de teller uit: \(2q^2 + 8q - q^2 + 4 = q^2 + 8q + 4\). De noemer laat je als kwadraat staan, dat is netter en scheelt werk.`,
    ],
    stappen: [
      String.raw`Kijk naar de vorm: een breuk, een product, of iets ín een wortel of e-macht. De vorm bepaalt welke regel je nodig hebt.`,
      String.raw`Schrijf de losse stukken op met hun afgeleiden, bijvoorbeeld \(t\), \(t'\), \(n\) en \(n'\). Zo houd je overzicht en maak je minder fouten.`,
      String.raw`Vul de stukken in de regel in. Zet haakjes om elk stuk dat uit meer termen bestaat, vooral na een minteken.`,
      String.raw`Vereenvoudig: werk de haakjes in de teller uit, neem gelijke termen samen, of haal een e-macht buiten haakjes. De noemer laat je als kwadraat staan.`,
      String.raw`Moet je iets aantonen? Werk dan door tot je precies de gegeven vorm hebt, en schrijf elke tussenstap op. Bij "toon aan" telt de weg, niet alleen de uitkomst.`,
    ],
    valkuil: String.raw`Teller en noemer los differentiëren. Bij \(\dfrac{q^2 - 4}{q + 4}\) geeft dat \(\dfrac{2q}{1} = 2q\), en dat is niet de afgeleide. Een breuk vraagt altijd om de hele quotiëntregel.`,
  },

  'opt-extreem': {
    intro: String.raw`<p>Een bedrijf verkoopt meer als het de prijs verlaagt, maar verdient dan minder per stuk. Ergens ligt een prijs waarbij de winst het grootst is. Of denk aan een medicijn in het bloed: de hoeveelheid stijgt eerst en zakt daarna weer. Ergens is die het hoogst.</p>
      <p>Het hoogste punt van een grafiek heet een <b>maximum</b>, het laagste punt een <b>minimum</b>. Samen heten ze <b>extreme waarden</b>. Op het tentamen is dit de belangrijkste vaardigheid. Je krijgt een formule en een vraag als "Bereken algebraïsch de maximale winst". Algebraïsch betekent: met de formule rekenen, niet getallen proberen of aflezen.</p>
      <p>Bij elke top horen twee dingen, en die moet je goed uit elkaar houden:</p>
      <ul><li>de <b>plaats</b>: bij welke \(q\), of op welk tijdstip \(t\), de top ligt;</li>
        <li>de <b>waarde</b>: hoe hoog de top is, dus de maximale winst of de grootste hoeveelheid.</li></ul>
      <p>Een voorbeeld: voor de winst geldt \(W = -2q^2 + 48q - 100\). De top ligt bij \(q = 12\): dat is de plaats. De maximale winst is \(W(12) = -288 + 576 - 100 = 188\): dat is de waarde. Hoe je die \(q = 12\) vindt? Dat heeft met de helling te maken, en dat zie je op de volgende kaart.</p>`,
    herken: String.raw`Je herkent het aan woorden als "maximaal", "minimaal", "het grootst", "de piek" of "het laagste punt". Vaak staat er ook "bereken algebraïsch" bij.`,
    voorbeeldVraag: String.raw`Bereken algebraïsch het maximum van \(P = \dfrac{40t}{t^2 + 25}\).`,
    voorbeeldUitleg: [
      String.raw`In de top is de helling \(0\), dus je hebt eerst de afgeleide nodig. \(P\) is een breuk, daarom gebruik je de quotiëntregel.`,
      String.raw`Een breuk is alleen \(0\) als de teller \(0\) is. Werk de teller uit: \(40t^2 + 1000 - 80t^2 = 1000 - 40t^2\), en dat is \(40(25 - t^2)\).`,
      String.raw`Dus \(t^2 = 25\), en dat geeft \(t = 5\) of \(t = -5\). In de context is \(t\) positief, dus je houdt \(t = 5\) over.`,
      String.raw`Er wordt naar het maximum zelf gevraagd, dus naar de waarde. Vul \(t = 5\) daarom in de formule \(P\) in, niet in de afgeleide.`,
    ],
    stappen: [
      String.raw`Bepaal de afgeleide. Gebruik de machtsregel, of de product-, quotiënt- of kettingregel als de formule daarom vraagt.`,
      String.raw`Stel de afgeleide gelijk aan \(0\), want in een top loopt de grafiek even plat. Is de afgeleide een breuk? Dan is het genoeg dat de teller \(0\) is.`,
      String.raw`Los de vergelijking op en kijk welke oplossing in de context past. Een negatieve tijd of een negatief aantal valt af.`,
      String.raw`Lees de vraag nog eens. Gaat het om de plaats, dus welke \(q\) of welk tijdstip? Dan ben je klaar. Gaat het om de waarde, zoals de maximale winst? Vul je oplossing dan in de oorspronkelijke formule in.`,
      String.raw`Rond af zoals gevraagd en zet de eenheid erbij, bijvoorbeeld euro of procent. Let op formules die in duizenden rekenen.`,
    ],
    valkuil: String.raw`Je vindt de plaats van de top, terwijl er naar de waarde werd gevraagd, of andersom. Bij "de maximale winst" is \(q = 12\) dus niet het antwoord, maar \(W(12) = 188\). Lees daarom aan het eind de vraag nog een keer.`,
  },

  'groei-snelheid': {
    intro: String.raw`<p>Een bevolking groeit elk jaar met \(20\%\). Het aantal neemt dus steeds toe, maar hoe snel? Dat is niet elk jaar hetzelfde: hoe meer mensen er al zijn, hoe meer er bij komen. Hoe snel een hoeveelheid op één moment groeit, heet de <b>groeisnelheid</b>.</p>
      <p>Misschien ken je het al van stijgen en dalen: de afgeleide geeft de snelheid. Dat geldt hier ook, dus de groeisnelheid is de afgeleide. Nieuw is alleen hoe je een e-macht of een macht als \(1{,}2^t\) differentieert. Daar zijn twee regels voor:</p>
      <p class="nb">\((e^{kt})' = k \cdot e^{kt} \qquad (g^t)' = g^t \cdot \ln(g)\)</p>
      <ul><li>Bij een e-macht blijft de e-macht staan. Het getal \(k\) uit de exponent komt er als factor voor. Dat is de kettingregel.</li>
        <li>Bij een macht \(g^t\) blijft de macht ook staan, en komt er een factor \(\ln(g)\) bij. \(\ln\) is de natuurlijke logaritme, een knop op je rekenmachine.</li>
        <li>Een getal ervoor, zoals de \(400\) in \(400 \cdot 1{,}2^t\), blijft gewoon staan.</li></ul>
      <p>De eenheid is "eenheid van de formule per tijdseenheid", bijvoorbeeld inwoners per jaar. Een negatieve groeisnelheid betekent dat de hoeveelheid op dat moment afneemt.</p>
      <p>Een voorbeeld: \(N = 400 \cdot 1{,}2^t\), met \(t\) in jaren. Dan is \(N' = 400 \cdot 1{,}2^t \cdot \ln(1{,}2)\). Op \(t = 3\) geeft dat \(N'(3) = 400 \cdot 1{,}2^3 \cdot \ln(1{,}2) \approx 126\) per jaar.</p>`,
    herken: String.raw`Je ziet een groeiformule met een e-macht of een macht als \(1{,}2^t\), en een vraag als "Bereken de groeisnelheid op \(t = 1\)" of "Met hoeveel per jaar nam het aantal af op \(t = 2\)?"`,
    idee: String.raw`<p>De groeisnelheid zegt hoe snel het gaat <b>op dat ene moment</b>. Het is niet hoeveel er in een heel jaar bij komt.</p>
      <p>Neem weer \(N = 400 \cdot 1{,}2^t\). Tussen \(t = 3\) en \(t = 4\) komen er \(400 \cdot 1{,}2^4 - 400 \cdot 1{,}2^3 \approx 138\) bij. Maar de groeisnelheid op \(t = 3\) is \(126\) per jaar. Tijdens dat jaar groeit het aantal steeds sneller, en daarom komt er uiteindelijk meer bij dan \(126\).</p>
      <p>Vraagt het tentamen naar de groeisnelheid, dan wil het dus de afgeleide, en niet het verschil tussen twee jaren.</p>`,
    voorbeeldVraag: String.raw`Bereken de groeisnelheid van \(T = 4(5 - 3e^{-0{,}5t})\) op \(t = 1\). Hier is \(T\) de temperatuur in °C en \(t\) de tijd in uren.`,
    voorbeeldUitleg: [
      String.raw`Werk je de haakjes in gedachten uit, dan krijg je een los getal \(4 \cdot 5 = 20\), en dat valt weg. De factoren \(4\) en \(-3\) blijven staan, en de e-macht levert met de kettingregel een factor \(-0{,}5\) op. Samen geeft dat \(4 \cdot (-3) \cdot (-0{,}5) = 6\).`,
      String.raw`Vul \(t = 1\) in de afgeleide in en reken het uit met je rekenmachine. De uitkomst is positief, dus op dat moment stijgt de temperatuur met ongeveer \(3{,}64\) graden per uur.`,
    ],
    stappen: [
      String.raw`Herken dat er naar de afgeleide gevraagd wordt. Woorden als "groeisnelheid", "hoe snel" of "met hoeveel per jaar op \(t = 2\)" vragen allemaal om de afgeleide.`,
      String.raw`Bepaal de afgeleide. Bij \(e^{kt}\) komt de factor \(k\) ervoor, bij \(g^t\) de factor \(\ln(g)\). Staat er een breuk of een product, gebruik dan ook de quotiënt- of productregel.`,
      String.raw`Vul het gevraagde tijdstip in de afgeleide in, niet in de formule zelf. De formule geeft de hoeveelheid, de afgeleide geeft de snelheid.`,
      String.raw`Geef het antwoord met de eenheid erbij, zoals "°C per uur" of "inwoners per jaar". Is het getal negatief, dan neemt de hoeveelheid op dat moment af.`,
    ],
    valkuil: String.raw`De factor \(k\) uit de exponent vergeten. Bij \(e^{-0{,}5t}\) hoort de afgeleide \(-0{,}5 \cdot e^{-0{,}5t}\), niet \(e^{-0{,}5t}\). Zonder die factor klopt de snelheid niet, en vaak ook het teken niet.`,
  },
});
