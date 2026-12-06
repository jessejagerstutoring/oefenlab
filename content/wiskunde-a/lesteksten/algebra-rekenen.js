/*
 * Lesteksten (route Leren) voor Wiskunde A, blok 'Rekenen en vergelijkingen':
 * procent, machten, veelterm, gebroken, wortel, expo, formules, opt-formule, opt-vergelijking, opt-meetkunde.
 * Zelfde opbouw en velden als voorbeeld.js; zie daar en STIJLGIDS.md 8.0.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'procent': {
    intro: String.raw`<p>Prijzen gaan omhoog, een stad krijgt meer inwoners, een aandeel zakt in waarde. Vaak wil je dan niet alleen weten <i>hoeveel</i> er bij of af gaat, maar ook hoe groot die verandering is <b>in procenten</b>.</p>
      <p>Daarvoor heb je twee getallen nodig: de <b>oude waarde</b> (waar je begint) en de <b>nieuwe waarde</b> (waar je uitkomt). Daarmee reken je zo:</p>
      <p class="nb">\(\text{verandering} = \dfrac{\text{nieuw} - \text{oud}}{\text{oud}} \cdot 100\)</p>
      <ul><li>\(\text{nieuw} - \text{oud}\) is het <b>verschil</b>: hoeveel erbij of eraf.</li>
        <li>Delen door \(\text{oud}\) zet dat verschil af tegen het begin.</li>
        <li>Keer \(100\) maakt er een percentage van. Komt er een negatief getal uit? Dan is het een daling.</li></ul>
      <p>Een voorbeeld: een abonnement gaat van \(40\) naar \(50\) euro per maand. Het verschil is \(10\) euro. Dan \(\tfrac{10}{40} = 0{,}25\), dus de prijs stijgt met \(25\%\).</p>`,
    herken: String.raw`Je ziet vragen als "Met hoeveel procent neemt … toe?", "Hoeveel procent hoger is …?" of "Hoeveel procent wijkt model B af van model A?". Vaak moet je de oude en de nieuwe waarde eerst zelf uitrekenen met een formule.`,
    idee: String.raw`<p>Procent betekent "per honderd". Met de formule vraag je eigenlijk: <b>hoeveel komt erbij voor elke \(100\) waar je mee begon?</b></p>
      <p>Daarom deel je altijd door de waarde waar je vandaan komt. Gaat iets van \(50\) naar \(60\), dan komt er \(10\) bij op \(50\). Dat is \(20\) bij op elke \(100\), dus \(20\%\). Ga je terug van \(60\) naar \(50\), dan is het begin \(60\). Dezelfde \(10\) is dan maar \(16{,}7\%\) daling.</p>`,
    voorbeeldVraag: String.raw`Voor de temperatuur geldt \(T = 4(5 - 3e^{-0{,}5t})\). Met hoeveel procent neemt \(T\) toe tussen \(t = 0\) en \(t = 2\)?`,
    voorbeeldUitleg: [
      String.raw`Eerst heb je de beginwaarde nodig, dus vul je \(t = 0\) in. Omdat \(e^0 = 1\), staat er \(4(5 - 3) = 8\).`,
      String.raw`Dan de eindwaarde: vul \(t = 2\) in. Hier mag de rekenmachine helpen, en je rondt nog niet af.`,
      String.raw`Nu nieuw min oud, gedeeld door oud, keer \(100\). Je deelt door \(8\), want daar kom je vandaan.`,
    ],
    stappen: [
      String.raw`Zoek de oude en de nieuwe waarde. Staat er een formule? Vul dan twee keer iets in, bijvoorbeeld het begin- en het eindtijdstip.`,
      String.raw`Bepaal welke waarde het begin is. Bij "van model A" of "ten opzichte van" is dat het getal waarmee je vergelijkt.`,
      String.raw`Neem het verschil: \(\text{nieuw} - \text{oud}\). Zo weet je hoeveel er bij of af gaat.`,
      String.raw`Deel door de oude waarde en doe keer \(100\). Een negatief antwoord betekent een daling.`,
      String.raw`Rond pas aan het eind af, op zoveel decimalen als gevraagd. Tussendoor afronden kan je laatste cijfer laten verschuiven.`,
    ],
    valkuil: String.raw`Nieuw delen door oud en er meteen een procentteken achter zetten. In het voorbeeld krijg je dan \(\tfrac{15{,}585}{8} \cdot 100 \approx 194{,}8\%\). Dat is de nieuwe waarde als percentage van de oude; de stijging zelf is \(94{,}8\%\).`,
  },

  'machten': {
    intro: String.raw`<p>Machten kom je overal tegen waar iets in twee of drie richtingen tegelijk groeit. De oppervlakte van een vierkant is \(z^2\), de inhoud van een kubus is \(r^3\), en in de formule voor een bol staat ook \(r^3\).</p>
      <p>Een macht \(x^n\) betekent: \(x\) een aantal keer met zichzelf vermenigvuldigen. Het getal onderaan, \(x\), heet het <b>grondtal</b>. Het kleine getal rechtsboven, \(n\), heet de <b>exponent</b>. Zo is \(2^3 = 2 \cdot 2 \cdot 2 = 8\).</p>
      <p>Een wortel is ook een macht, alleen met een breuk als exponent:</p>
      <p class="nb">\(\sqrt{x} = x^{1/2} \qquad \sqrt[3]{x} = x^{1/3} \qquad x^{2/3} = \left(\sqrt[3]{x}\right)^2\)</p>
      <p>Een voorbeeld: \(8^{1/3}\) is het getal dat tot de derde \(8\) geeft. Dat is \(2\). En \(8^{2/3}\) is dan \(2^2 = 4\).</p>`,
    herken: String.raw`Je ziet een macht of een wortel, zoals \(r^3 = 33{,}5\), \(x^{2/3}\) of \(\sqrt[3]{x}\). Je moet de letter vrijmaken, of een getal invullen in zo'n formule.`,
    idee: String.raw`<p>Een macht maak je ongedaan met de <b>omgekeerde macht</b>. Staat er \(x^n = \text{getal}\), dan neem je van beide kanten de macht \(\tfrac{1}{n}\). Bij een gebroken macht draai je de breuk om: uit \(x^{3/2} = 8\) volgt \(x = 8^{2/3} = 4\).</p>
      <p>Dat werkt omdat je exponenten vermenigvuldigt als je een macht nog eens tot een macht doet: \(\left(x^{3/2}\right)^{2/3} = x^1 = x\).</p>
      <p>Let op bij een even macht, zoals \(x^2 = 25\). Dan zijn er twee oplossingen: \(x = 5\) en \(x = -5\). In een context, zoals een lengte, past vaak alleen de positieve.</p>`,
    voorbeeldVraag: String.raw`Een kubusvormige doos heeft een inhoud van \(4096\ \text{cm}^3\). Bereken de lengte van een ribbe.`,
    voorbeeldUitleg: [
      String.raw`De inhoud van een kubus is ribbe keer ribbe keer ribbe, dus \(r^3\). De macht staat al alleen.`,
      String.raw`De omgekeerde van "tot de derde" is de macht \(\tfrac{1}{3}\), oftewel de derdemachtswortel. Die neem je van beide kanten.`,
      String.raw`Reken dit uit met de rekenmachine. Controle: \(16 \cdot 16 \cdot 16 = 4096\), dus de ribbe is \(16\) cm.`,
    ],
    stappen: [
      String.raw`Maak de macht alleen: \(x^n = \text{getal}\). Deel of trek eerst de getallen eromheen weg.`,
      String.raw`Neem van beide kanten de omgekeerde macht \(\tfrac{1}{n}\). Is de exponent een breuk, draai die breuk dan om.`,
      String.raw`Is \(n\) even? Dan is er ook een negatieve oplossing. Kijk of die in de context kan.`,
      String.raw`Schrijf wortels als machten als dat handiger is, bijvoorbeeld \(\sqrt[3]{x} = x^{1/3}\). Dan heb je maar één soort rekenregel nodig.`,
      String.raw`Reken pas aan het eind uit met de rekenmachine. Zo voorkom je afrondfouten.`,
    ],
    valkuil: String.raw`Delen door de exponent: uit \(r^3 = 4096\) volgt niet \(r = \tfrac{4096}{3}\). Een macht is herhaald vermenigvuldigen, dus haal je hem weg met de omgekeerde macht \(\tfrac{1}{3}\).`,
  },

  'veelterm': {
    intro: String.raw`<p>Een bal die je omhoog gooit, de winst van een bedrijf, de vorm van een brug: vaak past daar een formule bij als \(x^2 - 5x + 6\) of \(2x^3 - 8x\). Zo'n formule heet een <b>veelterm</b>: een som van machten van \(x\), met getallen ervoor.</p>
      <p>De hoogste macht heet de <b>graad</b>. Bij \(x^2\) is de vergelijking tweedegraads, bij \(x^3\) derdegraads. Op het tentamen moet je zo'n vergelijking <b>algebraïsch</b> oplossen: met de hand, zonder de grafische rekenmachine.</p>
      <p>Voor het tweedegraadse stuk gebruik je vaak de <b>abc-formule</b>. Staat er \(ax^2 + bx + c = 0\), dan:</p>
      <p class="nb">\(D = b^2 - 4ac \qquad x = \dfrac{-b \pm \sqrt{D}}{2a}\)</p>
      <ul><li>\(a\), \(b\) en \(c\) zijn de getallen voor \(x^2\), voor \(x\) en het losse getal.</li>
        <li>\(D\) heet de <b>discriminant</b>. Is \(D > 0\), dan zijn er twee oplossingen. Bij \(D = 0\) is er één, bij \(D < 0\) geen.</li></ul>
      <p>Een voorbeeld: \(x^2 - 6x + 8 = 0\). Hier is \(a = 1\), \(b = -6\) en \(c = 8\). Dan \(D = 36 - 32 = 4\), en \(x = \tfrac{6 \pm 2}{2}\), dus \(x = 4\) of \(x = 2\).</p>`,
    herken: String.raw`Je ziet alleen machten van \(x\), zoals \(x^2\) of \(x^3\), en de vraag "Los algebraïsch op". Of je moet de snijpunten van twee grafieken berekenen.`,
    idee: String.raw`<p>Alles draait om één regel:</p>
      <p class="nb">Als \(A \cdot B = 0\), dan is \(A = 0\) of \(B = 0\).</p>
      <p>Een product is alleen nul als minstens één van de factoren nul is. Daarom zet je eerst alles op nul, en schrijf je de vergelijking daarna als iets <i>keer</i> iets. Bijvoorbeeld \(x(x - 3) = 0\): dan is \(x = 0\) of \(x - 3 = 0\), dus \(x = 0\) of \(x = 3\).</p>`,
    voorbeeldVraag: String.raw`Los algebraïsch op: \(x^3 - 5x^2 + 6x = 0\)`,
    voorbeeldUitleg: [
      String.raw`Rechts staat al \(0\), en in elke term zit een \(x\). Die haal je buiten haakjes.`,
      String.raw`Nu staat er iets keer iets is nul. Dus de factor \(x\) is nul, of het stuk tussen haakjes is nul.`,
      String.raw`Het stuk tussen haakjes los je op met de abc-formule. Met \(a = 1\), \(b = -5\) en \(c = 6\) bereken je eerst de discriminant \(D = b^2 - 4ac\).`,
      String.raw`Vul in: \(x = \tfrac{-b \pm \sqrt{D}}{2a}\). Dat geeft \(\tfrac{5 + 1}{2} = 3\) en \(\tfrac{5 - 1}{2} = 2\).`,
      String.raw`Vergeet \(x = 0\) uit de eerste factor niet. Samen zijn het drie oplossingen.`,
    ],
    stappen: [
      String.raw`Snijpunten gevraagd? Stel de twee formules aan elkaar gelijk. Op een snijpunt hebben ze dezelfde \(y\).`,
      String.raw`Breng alles naar één kant, zodat er \(= 0\) staat. Alleen dan kun je de regel \(A \cdot B = 0\) gebruiken.`,
      String.raw`Zit \(x\) in elke term? Haal de kleinste macht van \(x\) buiten haakjes. Zo wordt het een product.`,
      String.raw`Splits: de factor buiten haakjes is \(0\), of het stuk tussen haakjes is \(0\).`,
      String.raw`Los het tweedegraadse stuk op door te ontbinden of met de abc-formule.`,
      String.raw`Worden coördinaten gevraagd? Vul elke \(x\) in een van de formules in om \(y\) te vinden.`,
    ],
    valkuil: String.raw`Delen door \(x\) om van een macht af te komen. Dan verdwijnt de oplossing \(x = 0\) zonder dat je het merkt. Haal \(x\) liever buiten haakjes.`,
  },

  'gebroken': {
    intro: String.raw`<p>Stel dat bij een griepgolf het percentage zieken in een stad past bij de formule \(P = \dfrac{30t}{t^2 + 36}\), met \(t\) in weken. Eerst stijgt \(P\), daarna zakt het weer. Een logische vraag is dan: wanneer is precies \(2\%\) ziek?</p>
      <p>Dan moet je een vergelijking met een <b>breuk</b> oplossen, waarbij de onbekende in de noemer staat. Even de woorden op een rij:</p>
      <ul><li>De <b>teller</b> is wat boven de streep staat, hier \(30t\).</li>
        <li>De <b>noemer</b> is wat eronder staat, hier \(t^2 + 36\). De noemer mag nooit \(0\) worden, want delen door \(0\) kan niet.</li></ul>
      <p>Een eenvoudig voorbeeld: \(\dfrac{12}{x + 1} = 3\) vraagt eigenlijk: door welk getal moet je \(12\) delen om \(3\) te krijgen? Door \(4\). Dus \(x + 1 = 4\) en \(x = 3\).</p>
      <p>Meestal is het niet zo makkelijk te zien. Daarom heb je een vaste aanpak nodig, die op het volgende scherm staat.</p>`,
    herken: String.raw`Er staat een breuk met \(x\) in de noemer, zoals \(\dfrac{6x}{x^2 + 9}\). Die breuk moet gelijk zijn aan een getal of aan een andere formule.`,
    voorbeeldVraag: String.raw`Los algebraïsch op: \(\dfrac{10x}{x^2 + 4} = 2\)`,
    voorbeeldUitleg: [
      String.raw`Vermenigvuldig beide kanten met de noemer \(x^2 + 4\). Links valt de breuk weg, rechts komt de noemer erbij, met haakjes.`,
      String.raw`Werk de haakjes uit en breng alles naar één kant, zodat er \(= 0\) staat.`,
      String.raw`Alle getallen zijn deelbaar door \(2\). Deel erdoor, dan wordt het rekenwerk kleiner.`,
      String.raw`Zoek twee getallen die keer elkaar \(4\) zijn en samen \(-5\): dat zijn \(-1\) en \(-4\). Zo ontbind je in factoren.`,
      String.raw`Elke factor kan nul zijn, dus \(x = 1\) of \(x = 4\). De noemer \(x^2 + 4\) wordt nooit \(0\), dus beide oplossingen tellen.`,
    ],
    stappen: [
      String.raw`Schrijf de vergelijking als breuk is getal, of breuk is formule. Staat er nog iets naast de breuk, haal dat dan eerst weg.`,
      String.raw`Vermenigvuldig beide kanten met de noemer. Zet haakjes om de hele andere kant, want alles daar gaat keer de noemer.`,
      String.raw`Werk de haakjes uit en zet alles op nul. Nu heb je een gewone vergelijking zonder breuk.`,
      String.raw`Los op door te ontbinden of met de abc-formule. Deel eerst door een gemeenschappelijk getal als dat kan.`,
      String.raw`Controleer dat geen oplossing de noemer \(0\) maakt. Zo'n oplossing valt af.`,
    ],
    valkuil: String.raw`Alleen een deel van de andere kant met de noemer vermenigvuldigen, bijvoorbeeld \(2 \cdot x^2 + 4\) in plaats van \(2(x^2 + 4)\). De noemer moet keer de héle andere kant, dus zet er haakjes om.`,
  },

  'wortel': {
    intro: String.raw`<p>Wortels kom je tegen bij afstanden (de stelling van Pythagoras) en in natuurkundige formules, zoals de tijd die een steen nodig heeft om te vallen. De wortel \(\sqrt{9}\) is het getal dat keer zichzelf \(9\) geeft. Dat is \(3\).</p>
      <p>Twee dingen moet je over een wortel weten:</p>
      <ul><li>Een wortel is <b>nooit negatief</b>. \(\sqrt{9}\) is \(3\), niet \(-3\).</li>
        <li>Onder het wortelteken mag geen negatief getal staan.</li></ul>
      <p>In een <b>wortelvergelijking</b> staat de onbekende onder de wortel, zoals in \(\sqrt{x + 7} = x + 1\). Om de wortel weg te krijgen, <b>kwadrateer</b> je beide kanten: je doet ze allebei in het kwadraat. Want \(\left(\sqrt{u}\right)^2 = u\).</p>
      <p>Een klein voorbeeld: \(\sqrt{x} = 5\). Kwadrateer beide kanten, dan staat er \(x = 25\). Controle: \(\sqrt{25} = 5\). Klopt.</p>`,
    herken: String.raw`De \(x\) staat onder een wortelteken, zoals in \(\sqrt{x + 7} = x + 1\) of \(2\sqrt{x} = x - 3\).`,
    idee: String.raw`<p>Kwadrateren heeft een addertje: het kan een oplossing toevoegen die niet klopt.</p>
      <p>Kijk naar \(\sqrt{x} = -3\). Die vergelijking heeft geen oplossing, want een wortel is nooit negatief. Toch geeft kwadrateren \(x = 9\). Vul je dat in, dan krijg je \(\sqrt{9} = 3\), en dat is geen \(-3\).</p>
      <p class="nb">Daarom: na kwadrateren vul je elke oplossing in de oorspronkelijke vergelijking in.</p>`,
    voorbeeldVraag: String.raw`Los algebraïsch op: \(\sqrt{x + 7} = x + 1\)`,
    voorbeeldUitleg: [
      String.raw`De wortel staat al alleen. Kwadrateer beide kanten: links verdwijnt de wortel, rechts zet je haakjes om \(x + 1\).`,
      String.raw`Werk \((x + 1)^2\) uit als \((x + 1)(x + 1)\). Dat is \(x^2 + 2x + 1\), niet \(x^2 + 1\).`,
      String.raw`Breng \(x + 7\) naar de andere kant, zodat er \(= 0\) staat.`,
      String.raw`Ontbind in \((x + 3)(x - 2) = 0\), of gebruik de abc-formule. Je vindt twee mogelijke oplossingen.`,
      String.raw`Vul \(x = -3\) in de oorspronkelijke vergelijking in. Links staat \(\sqrt{4} = 2\), rechts \(-2\). Dat klopt niet, dus deze valt af.`,
      String.raw`Ook \(x = 2\) controleer je: \(\sqrt{9} = 3\) en \(2 + 1 = 3\). Die klopt, dus dit is de enige oplossing.`,
    ],
    stappen: [
      String.raw`Zet de wortel alleen aan één kant. Pas dan verdwijnt hij helemaal bij het kwadrateren.`,
      String.raw`Kwadrateer beide kanten. Zet haakjes om de andere kant, bijvoorbeeld \((x + 1)^2\).`,
      String.raw`Werk de haakjes uit en zet alles op \(0\).`,
      String.raw`Los op door te ontbinden of met de abc-formule.`,
      String.raw`Vul elke oplossing in de oorspronkelijke vergelijking in. Klopt hij niet, dan valt hij af. Schrijf deze controle altijd op.`,
    ],
    valkuil: String.raw`Na het kwadrateren stoppen en beide oplossingen opschrijven. Kwadrateren kan een oplossing toevoegen die niet klopt, omdat een wortel nooit negatief is. Op het tentamen levert de controle vaak een eigen punt op.`,
  },

  'expo': {
    intro: String.raw`<p>Bacteriën die zich elk uur verdubbelen, geld op een spaarrekening met rente, een medicijn dat langzaam uit je bloed verdwijnt: daar wordt het elke stap <b>keer hetzelfde getal</b>. Dat heet exponentiële groei. De formule ziet er zo uit:</p>
      <p class="nb">\(N = b \cdot g^t\)</p>
      <ul><li>\(b\) is de <b>beginwaarde</b>: hoeveel er is op \(t = 0\).</li>
        <li>\(g\) is de <b>groeifactor</b>: waarmee je elke tijdstap vermenigvuldigt.</li>
        <li>\(t\) is de tijd. Die staat in de <b>exponent</b>, het kleine getal rechtsboven.</li></ul>
      <p>Wil je weten wanneer \(N\) een bepaalde waarde bereikt, dan zoek je dus een onbekende in de exponent. Dat is een exponentiële vergelijking.</p>
      <p>Een voorbeeld: \(N = 5 \cdot 2^t\). Wanneer is \(N = 40\)? Dan moet \(2^t = 8\) zijn. Omdat \(2 \cdot 2 \cdot 2 = 8\), is \(t = 3\).</p>`,
    herken: String.raw`De onbekende staat in de exponent, zoals in \(3 \cdot 2^x = 48\), of er staat een \(\log\) in de vergelijking.`,
    idee: String.raw`<p>Lukt het niet om het getal als macht te herkennen, dan heb je de <b>logaritme</b> nodig. Dat is de omgekeerde bewerking van een macht. \({}^{2}\log(8)\) vraagt: tot welke macht moet je \(2\) doen om \(8\) te krijgen? Het antwoord is \(3\).</p>
      <p class="nb">\(g^x = a\) betekent \(x = {}^{g}\log(a) = \dfrac{\log(a)}{\log(g)}\)</p>
      <p>Zo los je bijvoorbeeld \(2^x = 10\) op: \(x = \tfrac{\log(10)}{\log(2)} \approx 3{,}32\). Het doel is dus altijd eerst één macht alleen te krijgen: \(g^x = \text{getal}\).</p>`,
    voorbeeldVraag: String.raw`Los algebraïsch op: \(3 \cdot 2^x + 5 = 53\)`,
    voorbeeldUitleg: [
      String.raw`Je wilt de macht alleen hebben. Haal daarom eerst de \(5\) aan beide kanten weg.`,
      String.raw`Deel nu door \(3\). Dan zie je dat \(16\) zelf een macht van \(2\) is: \(2 \cdot 2 \cdot 2 \cdot 2 = 16\).`,
      String.raw`Twee machten met hetzelfde grondtal zijn gelijk als de exponenten gelijk zijn. Dus \(x = 4\), zonder rekenmachine.`,
    ],
    stappen: [
      String.raw`Zet de macht alleen: haal de getallen ervoor en erachter weg. Je wilt \(g^x = \text{getal}\) overhouden.`,
      String.raw`Staan er twee machten met hetzelfde grondtal? Neem ze samen, zoals \(7 \cdot 3^x - 4 \cdot 3^x = 3 \cdot 3^x\).`,
      String.raw`Is het getal een macht van het grondtal, zoals \(16 = 2^4\)? Stel dan de exponenten gelijk.`,
      String.raw`Anders gebruik je de logaritme: \(x = \tfrac{\log(\text{getal})}{\log(g)}\).`,
      String.raw`Rond pas op het laatst af, op het aantal decimalen dat gevraagd wordt.`,
    ],
    valkuil: String.raw`\(3 \cdot 2^x\) samenvoegen tot \(6^x\). De exponent hoort alleen bij de \(2\); de \(3\) staat ervoor. Deel dus eerst door \(3\).`,
  },

  'formules': {
    intro: String.raw`<p>In onderzoek worden verbanden soms met logaritmen beschreven, bijvoorbeeld tussen de lengte van een dier en zijn gewicht. Op het tentamen krijg je dan een formule als \(\log(N) = 2 + 3\log(t)\), en moet je die schrijven zonder log: \(N = a \cdot t^b\).</p>
      <p>Eerst wat \(\log\) betekent: \(\log(a)\) is de exponent waarmee je \(10\) tot \(a\) maakt. Zo is \(\log(100) = 2\), want \(10^2 = 100\).</p>
      <p>Met logs reken je met drie vaste regels. Ze staan op de formulelijst:</p>
      <ul><li>\(\log(a) + \log(b) = \log(ab)\): optellen wordt vermenigvuldigen.</li>
        <li>\(p \cdot \log(a) = \log(a^p)\): een getal vóór de log wordt een exponent.</li>
        <li>Een los getal \(q\) is \(\log(10^q)\). Zo is \(2 = \log(100)\).</li></ul>
      <p>Een voorbeeld om de eerste regel te controleren: \(\log(2) + \log(5) = \log(10) = 1\). Op de rekenmachine is dat \(0{,}301 + 0{,}699 = 1\).</p>`,
    herken: String.raw`Je krijgt een formule met \(\log\), zoals \(\log(N) = 2 + 3\log(t)\), en de vraag om die te schrijven als \(N = \ldots\) of in de vorm \(N = a \cdot t^b\).`,
    idee: String.raw`<p>Het idee: maak aan beide kanten precies <b>één log</b>. Gebruik de rekenregels tot er links één log staat en rechts ook.</p>
      <p class="nb">Als \(\log(A) = \log(B)\), dan is \(A = B\).</p>
      <p>Staat er bijvoorbeeld \(\log(N) = \log(4t^2)\), dan kun je de logs aan beide kanten weglaten: \(N = 4t^2\).</p>`,
    voorbeeldVraag: String.raw`Schrijf \(\log(N) = 2 + 3\log(t)\) in de vorm \(N = a \cdot t^b\).`,
    voorbeeldUitleg: [
      String.raw`Maak van elk stuk rechts een log. Het losse getal \(2\) is \(\log 100\), en de \(3\) vóór de log wordt een exponent: \(3\log t = \log t^3\).`,
      String.raw`Twee logs die je optelt, worden één log van het product: \(\log 100 + \log t^3 = \log(100t^3)\).`,
      String.raw`Links en rechts staat nu één log, dus wat erin staat is gelijk. Je hebt \(a = 100\) en \(b = 3\).`,
    ],
    stappen: [
      String.raw`Zet de log die je kwijt wilt alleen aan één kant.`,
      String.raw`Schrijf losse getallen als log: \(2 = \log(100)\), en \(1 = \log(10)\).`,
      String.raw`Schrijf een getal vóór een log als exponent: \(3\log(t) = \log(t^3)\).`,
      String.raw`Voeg de logs samen tot één log. Optellen wordt vermenigvuldigen, aftrekken wordt delen.`,
      String.raw`Nu staat er \(\log(A) = \log(B)\), dus \(A = B\). Schrijf het antwoord in de gevraagde vorm.`,
    ],
    valkuil: String.raw`Het losse getal \(2\) omzetten in \(\log(2)\). Dat is fout, want \(\log(2) \approx 0{,}30\). Je zoekt de log die \(2\) oplevert, en dat is \(\log(100)\).`,
  },

  'opt-formule': {
    intro: String.raw`<p>Een bedrijf maakt en verkoopt producten. Het wil weten hoeveel het verdient, en bij welk aantal dat het meest is. Daarvoor gebruik je drie formules, allemaal met \(q\) als het aantal stuks:</p>
      <ul><li>De <b>opbrengst</b> \(R\): het geld dat binnenkomt door de verkoop. Dat is prijs keer aantal.</li>
        <li>De <b>kosten</b> \(K\): wat het maken kost, vaak een vast bedrag plus een bedrag per stuk.</li>
        <li>De <b>winst</b> \(W\): wat er overblijft, dus opbrengst min kosten.</li></ul>
      <p class="nb">\(R = \text{prijs} \cdot q \qquad W = R - K\)</p>
      <p>Een voorbeeld: je verkoopt \(50\) stuks voor \(12\) euro, en de kosten zijn \(400\) euro. De opbrengst is \(50 \cdot 12 = 600\) euro, dus de winst is \(600 - 400 = 200\) euro.</p>
      <p>Op het tentamen staan er formules in plaats van getallen. Dan moet je vaak laten zien hoe de winstformule ontstaat.</p>`,
    herken: String.raw`Je ziet "Laat zien dat …" of "Toon aan dat de formule voor de winst …", of formules voor opbrengst en kosten die je moet combineren of invullen.`,
    idee: String.raw`<p>Bij een formule die je aftrekt, zet je <b>haakjes</b>. De min geldt dan voor alles wat erin staat.</p>
      <p class="nb">\(-(4q + 30) = -4q - 30\)</p>
      <p>Dat zie je ook met getallen: bij \(q = 5\) zijn de kosten \(4 \cdot 5 + 30 = 50\). Je moet dus \(50\) aftrekken, en dat is \(20\) én \(30\) eraf, niet \(20\) eraf en \(30\) erbij.</p>
      <p>Bij "toon aan" begin je altijd bij de gegeven formules en werk je toe naar de gevraagde formule, met elke stap op papier.</p>`,
    voorbeeldVraag: String.raw`De prijs is \(P = 20 - 0{,}5q\), de kosten zijn \(K = 4q + 30\). Toon aan dat \(W = -0{,}5q^2 + 16q - 30\).`,
    voorbeeldUitleg: [
      String.raw`Begin met het verband in woorden: winst is opbrengst min kosten, en de opbrengst is prijs keer aantal.`,
      String.raw`Vul de formules in, met haakjes om de prijs én om de kosten. Je vermenigvuldigt de hele prijs en trekt de hele kosten af.`,
      String.raw`Werk de haakjes weg: elke term van de prijs gaat keer \(q\), en bij de kosten wisselen beide termen van teken.`,
      String.raw`Neem \(20q\) en \(-4q\) samen tot \(16q\) en zet de termen op volgorde. Dit is precies de formule die je moest laten zien.`,
    ],
    stappen: [
      String.raw`Schrijf het verband in woorden op, bijvoorbeeld winst is opbrengst min kosten. Zo weet je wat je moet invullen.`,
      String.raw`Vul de gegeven formules in, met haakjes eromheen. Vooral om een formule die je aftrekt.`,
      String.raw`Werk de haakjes uit en neem gelijke termen samen, zoals \(20q - 4q = 16q\).`,
      String.raw`Controleer dat je precies op de gevraagde formule uitkomt. Bij "toon aan" telt de weg, dus schrijf elke stap op.`,
      String.raw`Moet je een getal invullen? Let op de eenheden, zoals winst in duizenden euro's.`,
    ],
    valkuil: String.raw`De haakjes om de kosten vergeten. Dan staat er \(-4q + 30\) in plaats van \(-4q - 30\), en kom je niet op de gevraagde formule uit. Bij een berekening gaat het zo ongemerkt fout.`,
  },

  'opt-vergelijking': {
    intro: String.raw`<p>Een bedrijf wil weten bij welke aantallen het winst maakt. Een ziekenhuis wil weten hoeveel weken meer dan \(2\%\) van de mensen ziek is. Het gaat dan niet om één moment, maar om een <b>stuk</b>: alle waarden waarbij iets boven of onder een grens ligt.</p>
      <p>Zo'n vraag heet een <b>ongelijkheid</b>. Je schrijft hem met een teken in plaats van een is-gelijkteken:</p>
      <ul><li>\(W > 0\) betekent: de winst is groter dan \(0\).</li>
        <li>\(P < 2\) betekent: het percentage is kleiner dan \(2\).</li></ul>
      <p>Het antwoord is daarom ook een stuk. Bijvoorbeeld \(2 < q < 8\): alle aantallen tussen \(2\) en \(8\). Of een tijdsduur, zoals "gedurende \(9\) weken".</p>
      <p>Een eenvoudig voorbeeld: \(W = 5q - 100\). Bij \(q = 20\) is de winst precies \(0\). Bij meer stuks is hij positief, dus \(W > 0\) als \(q > 20\).</p>`,
    herken: String.raw`Je ziet vragen als "Bereken voor welke \(q\) de winst positief is", "Hoeveel dagen is meer dan \(2\%\) ziek?" of "Wanneer zakt … onder de …?".`,
    idee: String.raw`<p>De slimste route: los eerst de vergelijking op met een is-gelijkteken. Zo vind je de <b>grenzen</b>, de momenten waarop de formule precies op de grens zit. Tussen twee grenzen blijft de formule steeds aan dezelfde kant.</p>
      <p>Neem \(W = -q^2 + 12q - 20\). Uit \(W = 0\) volgt \(q = 2\) of \(q = 10\). Test één waarde ertussen: \(W(5) = -25 + 60 - 20 = 15\). Dat is positief, dus \(W > 0\) voor \(2 < q < 10\).</p>`,
    voorbeeldVraag: String.raw`Hoeveel weken is \(P = \dfrac{30t}{t^2 + 36}\) meer dan \(2\)? Hier is \(t\) de tijd in weken.`,
    voorbeeldUitleg: [
      String.raw`Maak van "meer dan \(2\)" eerst een vergelijking: wanneer is \(P\) precies \(2\)? Die momenten zijn de grenzen.`,
      String.raw`Vermenigvuldig beide kanten met de noemer: \(30t = 2t^2 + 72\). Breng \(30t\) naar de andere kant, zodat er \(= 0\) staat.`,
      String.raw`Deel alles door \(2\). Met kleinere getallen is ontbinden makkelijker.`,
      String.raw`Ontbind in \((t - 3)(t - 12) = 0\). Dus \(P\) is precies \(2\) na \(3\) weken en na \(12\) weken.`,
      String.raw`Test een tijd ertussen: \(P(6) = \tfrac{180}{72} = 2{,}5\), en dat is meer dan \(2\). Het geldt dus tussen de grenzen, en dat duurt \(12 - 3 = 9\) weken.`,
    ],
    stappen: [
      String.raw`Maak van de ongelijkheid een vergelijking: formule is grens. Zo vind je waar het omslaat.`,
      String.raw`Los de vergelijking algebraïsch op: breuk weg, alles op nul, ontbinden of de abc-formule.`,
      String.raw`Kijk aan welke kant het antwoord ligt. Test een waarde tussen de grenzen, of gebruik de vorm van de grafiek, zoals een bergparabool.`,
      String.raw`Lees goed wat er gevraagd wordt: een interval, een tijdsduur of een aantal hele stuks.`,
      String.raw`Geef het antwoord in de context, bijvoorbeeld "\(9\) weken" of "van \(9\) tot en met \(271\) stuks".`,
    ],
    valkuil: String.raw`Alleen de grenzen \(t = 3\) en \(t = 12\) opschrijven. De vraag is hoeveel weken, en dat is het verschil: \(9\) weken. Kijk dus altijd of er een interval, een duur of een aantal wordt gevraagd.`,
  },

  'opt-meetkunde': {
    intro: String.raw`<p>Een energiebedrijf legt een kabel van de kust naar een eiland. Een stuk gaat goedkoop over land langs de kust, en daarna gaat de kabel schuin door het water. Waar moet de kabel het water in om zo goedkoop mogelijk uit te komen? Bij zulke route-opgaven heb je de lengte van dat schuine stuk nodig.</p>
      <p>Het schuine stuk is de langste zijde van een <b>rechthoekige driehoek</b>: een driehoek met een hoek van \(90^\circ\). Dan geldt de <b>stelling van Pythagoras</b>:</p>
      <p class="nb">\(a^2 + b^2 = c^2 \quad\text{dus}\quad c = \sqrt{a^2 + b^2}\)</p>
      <ul><li>\(a\) en \(b\) zijn de <b>rechthoekszijden</b>: de twee zijden die samen de rechte hoek maken.</li>
        <li>\(c\) is de <b>schuine zijde</b>: de zijde tegenover de rechte hoek.</li></ul>
      <p>Een voorbeeld: zijn de rechthoekszijden \(3\) en \(4\) km, dan is de schuine zijde \(\sqrt{9 + 16} = \sqrt{25} = 5\) km.</p>`,
    herken: String.raw`Je ziet een kabel, fietsroute of weg met een recht stuk en een schuin stuk, en vragen als "Druk de lengte uit in \(x\)" of "Bereken de minimale kosten".`,
    idee: String.raw`<p>In een route-opgave ligt één rechthoekszijde vast, en hangt de andere af van \(x\): het punt waar het schuine stuk begint. Dan staat er een wortel met \(x\) erin.</p>
      <p>Bijvoorbeeld: de weg is \(10\) km en het eindpunt ligt \(2\) km van de weg af. Ga je eerst \(x\) km over de weg, dan is er nog \(10 - x\) over. Het schuine stuk is dan \(\sqrt{(10 - x)^2 + 2^2}\). Bij \(x = 4\) is dat \(\sqrt{36 + 4} = \sqrt{40} \approx 6{,}32\) km.</p>
      <p>Met die formule maak je daarna de kosten, en daarvan zoek je met de afgeleide het minimum.</p>`,
    voorbeeldVraag: String.raw`\(A\) en \(B\) liggen \(8\) km uit elkaar langs een rechte weg. \(C\) ligt \(3\) km van \(B\) af, loodrecht op de weg. \(P\) ligt op de weg, op \(x\) km van \(A\). Druk \(PC\) uit in \(x\).`,
    voorbeeldUitleg: [
      String.raw`\(P\) ligt tussen \(A\) en \(B\). Van \(A\) naar \(P\) is \(x\) km, dus van \(P\) naar \(B\) is de rest van de \(8\) km.`,
      String.raw`Driehoek \(PBC\) heeft een rechte hoek bij \(B\), en \(PC\) is de schuine zijde. Pythagoras geeft de wortel uit de som van de twee rechthoekszijden in het kwadraat.`,
      String.raw`Werk het kwadraat uit: \((8 - x)^2 = 64 - 16x + x^2\). Tel daar \(9\) bij op, dan staat er \(x^2 - 16x + 73\) onder de wortel.`,
    ],
    stappen: [
      String.raw`Teken de situatie en zoek de rechthoekige driehoek. De schuine zijde is het stuk dat je zoekt.`,
      String.raw`Schrijf beide rechthoekszijden op, zo nodig met \(x\) erin, zoals \(8 - x\).`,
      String.raw`Gebruik Pythagoras: schuine zijde is \(\sqrt{a^2 + b^2}\).`,
      String.raw`Werk de haakjes onder de wortel uit, met \((8 - x)^2 = (8 - x)(8 - x)\).`,
      String.raw`Maak de kosten: elk stuk keer de prijs per km, en tel de stukken op.`,
      String.raw`Wordt het minimum gevraagd? Differentieer met de kettingregel, stel de afgeleide gelijk aan \(0\) en los op.`,
    ],
    valkuil: String.raw`\((8 - x)^2\) uitwerken als \(64 - x^2\). Je vergeet dan het middelste stuk: \((8 - x)(8 - x) = 64 - 16x + x^2\).`,
  },
});
