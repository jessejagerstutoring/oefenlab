/*
 * Lesteksten (route Leren) voor het onderdeel kansrekening: kans-dobbel, kans-boom, kans-kruistabel, kans-verwachting
 * en kans-binom. Zelfde velden en opbouw als voorbeeld.js; zie STIJLGIDS.md 8.0.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'kans-dobbel': {
    intro: String.raw`<p>Bij veel kansvragen zijn alle uitkomsten even waarschijnlijk. Denk aan een eerlijke dobbelsteen: elk getal van \(1\) tot en met \(6\) heeft dezelfde kans. Een kans uitrekenen is dan gewoon tellen:</p>
      <p class="nb">\(P = \dfrac{\text{aantal gunstige uitkomsten}}{\text{aantal mogelijke uitkomsten}}\)</p>
      <p>Een <b>gunstige</b> uitkomst is een uitkomst die past bij de vraag. De kans op een even getal met één dobbelsteen is dus \(\dfrac{3}{6} = \dfrac{1}{2}\), want \(2\), \(4\) en \(6\) zijn gunstig.</p>
      <p>Met twee dobbelstenen wordt tellen lastiger. Daarom maak je een <b>rooster</b>: een tabel van \(6\) bij \(6\). Langs de zijkant staan de ogen van de eerste dobbelsteen, bovenaan die van de tweede. In elk vakje schrijf je bijvoorbeeld de som. Zo zie je alle \(6 \cdot 6 = 36\) uitkomsten in één keer.</p>
      <p>Een voorbeeld: de som is \(4\) bij \((1,3)\), \((2,2)\) en \((3,1)\). Dat zijn \(3\) van de \(36\) vakjes, dus de kans op som \(4\) is \(\dfrac{3}{36} = \dfrac{1}{12}\).</p>`,
    herken: String.raw`Je gooit met twee dobbelstenen, of je draait twee keer aan een rad. De vraag gaat over de som, het verschil of het product van de ogen. Ook vragen als "alle vier dezelfde uitkomst" horen hierbij.`,
    idee: String.raw`<p>Het rooster werkt omdat elk vakje even waarschijnlijk is. De sommen zelf zijn dat niet. Er zijn \(11\) mogelijke sommen, van \(2\) tot en met \(12\), maar je deelt toch niet door \(11\).</p>
      <p>Denk je de dobbelstenen als een rode en een blauwe. Rood \(2\) en blauw \(5\) is een andere worp dan rood \(5\) en blauw \(2\). Daarom staan \((2,5)\) en \((5,2)\) in twee aparte vakjes, en tellen ze allebei mee.</p>
      <p>Som \(2\) kan maar op één manier: \((1,1)\). Som \(3\) kan al op twee manieren: \((1,2)\) en \((2,1)\). Hoe meer vakjes, hoe groter de kans.</p>`,
    voorbeeldVraag: String.raw`Bereken de kans dat de som van twee dobbelstenen \(7\) is.`,
    voorbeeldUitleg: [
      String.raw`Schrijf alle vakjes met som \(7\) op, in een vaste volgorde, zodat je er geen vergeet. \((1,6)\) en \((6,1)\) zijn twee verschillende worpen, dus ze tellen allebei.`,
      String.raw`Deel de \(6\) gunstige vakjes door alle \(36\) vakjes, en maak de breuk zo eenvoudig mogelijk.`,
    ],
    stappen: [
      String.raw`Bepaal hoeveel uitkomsten er in totaal zijn. Bij twee gewone dobbelstenen is dat \(6 \cdot 6 = 36\), bij een gewone en een viervlaksdobbelsteen \(6 \cdot 4 = 24\).`,
      String.raw`Teken het rooster en schrijf in elk vakje wat de vraag noemt: de som, het verschil of het product. Dan hoef je niets uit je hoofd te tellen.`,
      String.raw`Tel de vakjes die passen bij de vraag. Let op de woorden: bij "meer dan \(8\)" telt \(8\) zelf niet mee, bij "minstens \(8\)" wel.`,
      String.raw`Deel het aantal passende vakjes door het totaal. Maak de breuk zo eenvoudig mogelijk, of schrijf hem als decimaal getal.`,
      String.raw`Meer dan twee dobbelstenen? Dan past het niet meer in een rooster. Bij \(n\) dobbelstenen zijn er \(6^n\) uitkomsten, en je schrijft de gunstige uitkomsten netjes op een rij.`,
    ],
    valkuil: String.raw`\((2,5)\) en \((5,2)\) als één uitkomst tellen, of delen door de \(11\) mogelijke sommen. De sommen zijn niet even waarschijnlijk; alleen de \(36\) vakjes zijn dat.`,
  },

  'kans-boom': {
    intro: String.raw`<p>Veel kansvragen gaan over iets wat een paar keer achter elkaar gebeurt. Je trekt twee knikkers, je koopt drie peren, of je doet twee keer een test. Om overzicht te houden teken je een <b>kansboom</b>.</p>
      <p>Een kansboom begint in één punt. Bij elke stap splitst hij zich in takken: één tak voor elke mogelijke uitkomst, met de kans erbij. Een <b>route</b> is een pad van het begin tot het eind, zoals "eerst rood, dan groen".</p>
      <p>Met twee regels reken je alles uit:</p>
      <ul><li><b>Langs een route vermenigvuldig je</b> de kansen. Alle stappen moeten gebeuren: eerst dit <i>en</i> dan dat.</li>
        <li><b>Verschillende routes tel je op.</b> Zijn meerdere routes goed, dan mag het de ene <i>of</i> de andere zijn.</li></ul>
      <p>Een voorbeeld: in een zak zitten \(3\) rode en \(2\) groene knikkers. Je trekt er een, legt hem terug en trekt er nog een. De kans op eerst rood en dan groen is \(\dfrac{3}{5} \cdot \dfrac{2}{5} = \dfrac{6}{25}\).</p>
      <p>De kans op één rode en één groene is groter. Dat kan namelijk op twee manieren: rood-groen of groen-rood. Je telt de twee routes op: \(\dfrac{6}{25} + \dfrac{6}{25} = \dfrac{12}{25}\).</p>`,
    herken: String.raw`Iets gebeurt een paar keer achter elkaar, zoals twee keer trekken of drie peren kopen. De vraag gebruikt woorden als "alle drie", "precies twee", "minstens één" of "de tweede ook groen".`,
    idee: String.raw`<p>Bij "minstens één" zijn er vaak veel goede routes. Koop je drie peren, dan kan er één rot zijn, of twee, of alle drie. Dat zijn samen zeven routes, en die wil je niet allemaal uitrekenen.</p>
      <p>Kijk daarom naar het <b>tegenovergestelde</b>, ook wel het complement. Het tegenovergestelde van "minstens één" is "geen enkele". Dat is maar één route. Alle kansen samen zijn \(1\), dus:</p>
      <p class="nb">\(P(\text{minstens één}) = 1 - P(\text{geen enkele})\)</p>`,
    voorbeeldVraag: String.raw`De kans op een rotte peer is \(0{,}1\). Je koopt er \(5\). Hoe groot is de kans dat er minstens één rot is?`,
    voorbeeldUitleg: [
      String.raw`Minstens één rotte peer kan op heel veel manieren, dus je rekent eerst het tegenovergestelde uit: geen enkele is rot. Elke peer is dan goed, met kans \(0{,}9\), en dat vijf keer achter elkaar.`,
      String.raw`Trek die kans af van \(1\). Wat overblijft, is de kans op minstens één rotte peer.`,
    ],
    stappen: [
      String.raw`Bepaal uit welke stappen het geheel bestaat, en wat bij elke stap de kans is. Trek je zonder terugleggen, dan pas je de kans na elke trekking aan, want er zit er één minder in.`,
      String.raw`Teken de boom, of schrijf alleen de routes op die bij de vraag passen, zoals RRG, RGR en GRR. Zo vergeet je geen volgorde.`,
      String.raw`Vermenigvuldig per route de kansen langs de takken. Alle stappen van die route moeten immers gebeuren.`,
      String.raw`Tel de kansen van de goede routes bij elkaar op. Het mag de ene of de andere route zijn.`,
      String.raw`Gaat de vraag over "minstens één"? Reken dan de kans op "geen enkele" uit en trek die af van \(1\). Dat is één route in plaats van veel.`,
    ],
    valkuil: String.raw`Kansen van verschillende routes vermenigvuldigen in plaats van optellen. Vermenigvuldigen doe je alleen langs één route; tussen routes tel je op. En bij zonder terugleggen: na elke trekking zit er één minder in de zak, dus de kans verandert.`,
  },

  'kans-kruistabel': {
    intro: String.raw`<p>Soms gaat een vraag over twee kenmerken tegelijk. Iemand is ziek of gezond, en zijn test is positief of negatief. Of een leerling is jongen of meisje, en sport wel of niet. Om dat overzichtelijk te maken gebruik je een <b>kruistabel</b>.</p>
      <p>In een kruistabel staat het ene kenmerk in de rijen en het andere in de kolommen. In elke cel staat hoeveel mensen allebei hebben, bijvoorbeeld "ziek en positief". Rechts en onderaan staan de <b>randtotalen</b>: het totaal van elke rij en elke kolom.</p>
      <p>Vaak krijg je percentages in plaats van aantallen. Reken die dan om naar aantallen. Neem een handig totaal, bijvoorbeeld \(10\,000\) mensen. Met hele aantallen rekent het veel makkelijker dan met percentages van percentages.</p>
      <p>Een voorbeeld: van \(10\,000\) mensen is \(5\%\) ziek. Dat zijn \(500\) zieken en \(9500\) gezonden. Bij \(90\%\) van de zieken is de test positief: \(0{,}9 \cdot 500 = 450\). Bij \(2\%\) van de gezonden is de test toch positief: \(0{,}02 \cdot 9500 = 190\). Zo vul je de tabel stap voor stap.</p>`,
    herken: String.raw`Er spelen twee kenmerken tegelijk, zoals ziek of gezond en positief of negatief. Of de vraag zegt: "de kans dat …, als je weet dat …". Vaak moet je ook eerst een kruistabel invullen.`,
    idee: String.raw`<p>Bij een <b>voorwaardelijke kans</b> weet je al iets, bijvoorbeeld dat de test positief is. Dat maakt je groep kleiner: je kijkt alleen nog naar de positieven.</p>
      <p class="nb">\(P(\text{ziek} \mid \text{positief}) = \dfrac{\text{ziek en positief}}{\text{alle positieven}}\)</p>
      <p>Het streepje \(\mid\) spreek je uit als "als je weet dat". In het voorbeeld van net zijn er \(450 + 190 = 640\) positieven, en daarvan zijn er \(450\) ziek. De kans is dus \(\dfrac{450}{640} \approx 0{,}70\), en niet \(\dfrac{450}{10\,000}\).</p>
      <p>Let ook op de volgorde. \(P(\text{positief} \mid \text{ziek})\) is iets anders: dat is \(\dfrac{450}{500} = 0{,}90\).</p>`,
    voorbeeldVraag: String.raw`\(2\%\) gebruikt doping. De test is bij \(64\%\) van hen positief en bij \(1\%\) van de rest. Hoe groot is de kans op doping bij een positieve test?`,
    voorbeeldUitleg: [
      String.raw`Neem \(10\,000\) sporters. \(2\%\) daarvan zijn \(200\) dopinggebruikers, en \(64\%\) van die \(200\) test positief: dat zijn er \(128\).`,
      String.raw`De andere \(9800\) sporters zijn clean, maar bij \(1\%\) van hen is de test toch positief. Dat zijn \(98\) vals positieven: een positieve test bij iemand zonder doping.`,
      String.raw`Je weet dat de test positief is, dus je kijkt alleen naar de \(128 + 98 = 226\) positieven. Daarvan gebruiken er \(128\) doping.`,
    ],
    stappen: [
      String.raw`Kies een handig totaal, zoals \(10\,000\). Dan worden alle aantallen hele getallen, en hoef je niet met percentages van percentages te rekenen.`,
      String.raw`Vul eerst de randtotalen in met het percentage dat over iedereen gaat, bijvoorbeeld hoeveel mensen ziek zijn. De rest is gezond.`,
      String.raw`Vul daarna de cellen in met de percentages die over één groep gaan, zoals "positief bij \(90\%\) van de zieken". Let goed op van welke groep het percentage is.`,
      String.raw`Controleer of elke rij en elke kolom optelt tot het randtotaal. Zo vang je een rekenfout meteen.`,
      String.raw`Bij een voorwaardelijke kans deel je het gevraagde aantal door het totaal van de groep die je al kent. Bij "als de test positief is" is dat het totaal van alle positieven.`,
    ],
    valkuil: String.raw`Delen door alle \(10\,000\) mensen in plaats van door de groep die je al kent. Bij "als de test positief is" weet je dat de persoon bij de positieven hoort, dus die groep is je totaal.`,
  },

  'kans-verwachting': {
    intro: String.raw`<p>Bij een spel of een loterij wil je vaak weten: wat levert het gemiddeld op? Daarvoor heb je twee dingen nodig: een kansverdeling en de verwachtingswaarde.</p>
      <p>Een <b>kansverdeling</b> is een tabel met alle waarden die \(X\) kan hebben, en bij elke waarde de kans. \(X\) is een getal dat van het toeval afhangt, zoals het aantal ogen of het bedrag dat je krijgt. Alle kansen samen zijn altijd \(1\).</p>
      <p>De <b>verwachtingswaarde</b> \(E(X)\) is wat je gemiddeld per keer krijgt als je het heel vaak doet. Je vermenigvuldigt elke waarde met zijn kans, en telt alles op:</p>
      <p class="nb">\(E(X) = \sum x \cdot P(X = x)\)</p>
      <p>Het teken \(\sum\) betekent "tel alles op". Een voorbeeld: je gooit met een dobbelsteen. Bij een zes krijg je € \(3\), bij een vier of vijf € \(1\), en anders niets. Dan is \(E(X) = 3 \cdot \tfrac{1}{6} + 1 \cdot \tfrac{2}{6} + 0 \cdot \tfrac{3}{6} = \tfrac{5}{6} \approx 0{,}83\).</p>
      <p>Je krijgt nooit precies € \(0{,}83\). Maar speel je \(600\) keer, dan krijg je samen ongeveer € \(500\): gemiddeld € \(0{,}83\) per keer.</p>`,
    idee: String.raw`<p>Bij een spel betaal je meestal eerst een <b>inzet</b>. Wat je echt overhoudt, is je <b>winst</b>:</p>
      <p class="nb">\(\text{winst} = \text{uitbetaling} - \text{inzet}\)</p>
      <p>De winst kan dus ook negatief zijn: dan verlies je. Je verwachte winst is de verwachte uitbetaling min de inzet. Is die precies \(0\), dan heet het spel <b>eerlijk</b>.</p>
      <p>Voor de organisator is het andersom. Die krijgt de inzet en betaalt de uitbetaling. Neem het dobbelspel van net met een inzet van € \(1\). Jouw verwachte winst is \(\tfrac{5}{6} - 1 \approx -0{,}17\) euro per spel. De organisator verdient dus gemiddeld € \(0{,}17\) per spel.</p>`,
    voorbeeldVraag: String.raw`Je krijgt € \(10\) uitbetaald met kans \(0{,}01\), € \(2\) met kans \(0{,}25\), en anders € \(0\). De inzet is € \(1\). Hoe groot is de verwachte winst van de organisator?`,
    voorbeeldUitleg: [
      String.raw`Vermenigvuldig elke uitbetaling met zijn kans en tel op. De uitbetaling € \(0\), met kans \(0{,}74\), mag je weglaten, want \(0 \cdot 0{,}74 = 0\).`,
      String.raw`De organisator krijgt de inzet van € \(1\) en betaalt gemiddeld € \(0{,}60\) uit. Wat hij gemiddeld overhoudt, is het verschil.`,
    ],
    stappen: [
      String.raw`Bepaal wat \(X\) is en welke waarden het kan hebben. Vergeet de uitkomst "niets" niet: ook \(0\) is een waarde.`,
      String.raw`Bereken bij elke waarde de kans en zet alles in een tabel. Controleer dat de kansen samen \(1\) zijn; dan weet je dat je niets vergeten bent.`,
      String.raw`Vermenigvuldig elke waarde met zijn kans en tel alles op. Dat is \(E(X)\): het gemiddelde per keer, als je het heel vaak doet.`,
      String.raw`Gaat het om winst? Trek dan de inzet af van de verwachte uitbetaling. Gaat het om de organisator, dan reken je andersom: inzet min verwachte uitbetaling.`,
      String.raw`Hoe hoog moet de inzet minimaal zijn? Minstens zo hoog als de verwachte uitbetaling, anders verliest de organisator gemiddeld geld. Wil hij er ook iets aan verdienen, dan tel je dat bedrag erbij op.`,
    ],
    valkuil: String.raw`De inzet vergeten bij de winst. De verwachte uitbetaling is wat je gemiddeld terugkrijgt. Je winst is dat bedrag min wat je eerst hebt betaald.`,
  },

  'kans-binom': {
    intro: String.raw`<p>Veel kansvragen hebben dezelfde vorm. Je doet iets een aantal keer, en je telt hoe vaak het lukt. Hoeveel van de \(10\) huurders komen echt? Hoeveel van de \(20\) vrije worpen gaan erin? Hoeveel van de \(50\) lampjes zijn kapot?</p>
      <p>Voor zulke vragen gebruik je vaste letters:</p>
      <ul><li>\(n\) is het <b>aantal keer</b> dat je het doet, bijvoorbeeld \(10\) huurders.</li>
        <li>\(p\) is de <b>kans op succes</b> bij één keer. "Succes" is gewoon het ding dat je telt. Dat mag ook iets vervelends zijn, zoals een kapot lampje.</li>
        <li>\(X\) is het <b>aantal keer succes</b>. Dat weet je vooraf niet: het hangt af van het toeval.</li>
        <li>\(k\) is het aantal waar de vraag over gaat.</li></ul>
      <p>Let goed op de woorden in de vraag. Ze vertellen welke waarden van \(X\) je nodig hebt:</p>
      <ul><li>"precies \(6\)": \(X = 6\)</li>
        <li>"hoogstens \(2\)": \(X \le 2\), dus \(0\), \(1\) of \(2\)</li>
        <li>"minder dan \(2\)": \(X < 2\), dus \(0\) of \(1\)</li>
        <li>"minstens \(2\)": \(X \ge 2\), dus \(2\) of meer</li>
        <li>"meer dan \(2\)": \(X > 2\), dus \(3\) of meer</li></ul>
      <p>Een voorbeeld: een vakantiepark heeft \(10\) bungalows verhuurd, en elke huurder komt met kans \(0{,}7\). Dan is \(n = 10\) en \(p = 0{,}7\). "De kans dat hoogstens \(8\) huurders komen" schrijf je als \(P(X \le 8)\).</p>`,
    voorbeeldVraag: String.raw`De kans dat een zaadje kiemt, is \(0{,}2\). Je zaait er \(10\). Hoe groot is de kans dat er precies \(3\) kiemen?`,
    voorbeeldUitleg: [
      String.raw`Je zaait een vast aantal zaadjes en elk zaadje heeft dezelfde kans, dus dit is binomiaal met \(n = 10\), \(p = 0{,}2\) en \(k = 3\). Drie zaadjes kiemen wel en zeven niet: vandaar \(0{,}8^7\).`,
      String.raw`Reken de drie stukken apart uit. \(\binom{10}{3} = 120\) is het aantal manieren om te kiezen welke drie zaadjes kiemen.`,
      String.raw`Vermenigvuldig de drie getallen. Rond pas aan het eind af, anders wordt je antwoord onnauwkeurig.`,
    ],
    stappen: [
      String.raw`Controleer de drie voorwaarden: een vast aantal keer, elke keer dezelfde kans, en de keren hebben geen invloed op elkaar. Trek je zonder terugleggen, dan verandert de kans en is het niet binomiaal.`,
      String.raw`Schrijf op wat \(X\) telt, en wat \(n\) en \(p\) zijn. Dan zie je meteen of \(p\) echt de kans is op het ding dat je telt.`,
      String.raw`Vertaal de woorden in de vraag naar waarden van \(X\), zoals "hoogstens \(2\)" wordt \(X \le 2\). Zo weet je welke kansen je nodig hebt.`,
      String.raw`Voor precies \(k\) keer vul je de formule in: \(P(X = k) = \binom{n}{k} \cdot p^k \cdot (1 - p)^{n - k}\). Het getal \(\binom{n}{k}\) vind je op je rekenmachine met nCr.`,
      String.raw`Bij "hoogstens" of "minstens" tel je losse kansen op. Kies de kant met de minste kansen: \(P(X \ge k) = 1 - P(X \le k - 1)\). Bij "minstens \(1\)" is dat \(1 - P(X = 0)\).`,
      String.raw`Wordt het gemiddelde aantal of de standaardafwijking gevraagd? Gebruik dan \(E(X) = np\) en \(\sigma(X) = \sqrt{np(1 - p)}\).`,
    ],
    valkuil: String.raw`Bij "minstens \(2\)" alleen \(P(X = 0)\) van \(1\) aftrekken. Het tegenovergestelde van minstens \(2\) is \(0\) of \(1\), dus ook \(P(X = 1)\) moet eraf.`,
  },
});
