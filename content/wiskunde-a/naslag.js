/*
 * Naslag Wiskunde A: uitleg om terug te lezen, per onderwerp.
 *
 * Per onderwerp (zelfde sleutel als in vak.js):
 *   idee        waarom het werkt, in gewone woorden (html, formules met \( … \))
 *   stappen     de aanpak
 *   voorbeelden [{ vraag, regels: [formuleregels], uitleg? }]
 *   fouten      veelgemaakte fouten
 *   tentamen    hoe het op het tentamen gevraagd wordt
 * Onderwerpen die hier (nog) niet staan, tonen de korte uitleg uit vak.js.
 */
const NASLAG = {
  veelterm: {
    idee: `<p>Een veeltermvergelijking heeft alleen machten van \\(x\\), zoals \\(x^3\\), \\(x^2\\) en \\(x\\). Het slimme idee: zet alles aan één kant, zodat er <b>= 0</b> staat. Dan kun je de regel gebruiken:</p>
      <p class="nb">Als \\(A \\cdot B = 0\\), dan is \\(A = 0\\) of \\(B = 0\\).</p>
      <p>Een product is alleen nul als één van de factoren nul is. Daarom wil je de vergelijking schrijven als iets <i>keer</i> iets. Zit er in elke term een \\(x\\)? Dan haal je die buiten haakjes. Wat overblijft is vaak kwadratisch, en dat los je op met de abc-formule.</p>`,
    stappen: ['Snijpunten gevraagd? Stel de twee formules aan elkaar gelijk.', 'Breng alles naar links, zodat rechts 0 staat.', 'Zit \\(x\\) in elke term? Haal de kleinste macht buiten haakjes.', 'Splits: de factor buiten haakjes = 0, of het stuk tussen haakjes = 0.', 'Los het kwadratische stuk op met de abc-formule.', 'Coördinaten gevraagd? Vul elke \\(x\\) in om \\(y\\) te vinden.'],
    voorbeelden: [
      { vraag: 'Los algebraïsch op: \\(x^3 - 5x^2 + 6x = 0\\)', regels: ['x(x^2 - 5x + 6) = 0', 'x = 0 \\;\\vee\\; x^2 - 5x + 6 = 0', 'D = 25 - 24 = 1', 'x = \\dfrac{5 \\pm 1}{2}', 'x = 0 \\;\\vee\\; x = 2 \\;\\vee\\; x = 3'] },
      { vraag: 'Bereken de snijpunten van \\(f(x) = x^2 + 1\\) en \\(g(x) = 3x - 1\\).', regels: ['x^2 + 1 = 3x - 1', 'x^2 - 3x + 2 = 0', '(x - 1)(x - 2) = 0', 'x = 1 \\;\\vee\\; x = 2', '(1,\\ 2) \\text{ en } (2,\\ 5)'] },
    ],
    fouten: ['Delen door \\(x\\). Dan raak je de oplossing \\(x = 0\\) kwijt.', 'Vergeten dat rechts 0 moet staan voordat je gaat splitsen.', 'Bij snijpunten alleen de \\(x\\) geven terwijl naar de coördinaten wordt gevraagd.'],
    tentamen: 'Meestal de eerste deelvraag van opgave 1: "Los algebraïsch op". Soms als "Bereken de coördinaten van de snijpunten". Reken altijd zonder grafische rekenmachine.',
  },
  expo: {
    idee: `<p>Bij een exponentiële vergelijking staat de \\(x\\) <b>in de exponent</b>, het kleine getal rechtsboven: \\(2^x\\), \\(5^{x+1}\\). Je kunt zo'n \\(x\\) niet gewoon "wegdelen". De logaritme is precies de omgekeerde bewerking van een macht:</p>
      <p class="nb">\\(g^x = a\\) betekent \\(x = {}^{g}\\log(a) = \\dfrac{\\log(a)}{\\log(g)}\\).</p>
      <p>Het doel is dus altijd: werk de vergelijking om tot één macht aan één kant, \\(g^x = \\text{getal}\\). Is dat getal zelf een macht van \\(g\\), zoals \\(8 = 2^3\\)? Dan kun je de exponenten gelijkstellen en heb je geen rekenmachine nodig.</p>`,
    stappen: ['Zet de macht alleen: haal getallen ervoor en erachter weg.', 'Staan er twee machten met hetzelfde grondtal? Neem ze samen (bijvoorbeeld \\(5 \\cdot 2^x - 2^x = 4 \\cdot 2^x\\)).', 'Is het getal een macht van het grondtal? Stel de exponenten gelijk.', 'Anders: \\(x = \\log(\\text{getal}) / \\log(g)\\).', 'Rond pas op het laatst af, op het aantal decimalen dat gevraagd wordt.'],
    voorbeelden: [
      { vraag: 'Los algebraïsch op: \\(3 \\cdot 2^x + 5 = 53\\)', regels: ['3 \\cdot 2^x = 48', '2^x = 16 = 2^4', 'x = 4'] },
      { vraag: 'Los algebraïsch op: \\(4 \\cdot 3^x = 7 \\cdot 3^x - 18\\). Rond af op 3 decimalen.', regels: ['18 = 7 \\cdot 3^x - 4 \\cdot 3^x', '18 = 3 \\cdot 3^x', '3^x = 6', 'x = \\dfrac{\\log 6}{\\log 3} \\approx 1{,}631'] },
    ],
    fouten: ['\\(2^x + 3^x\\) samennemen tot \\(5^x\\). Dat mag niet: alleen machten met hetzelfde grondtal neem je samen.', '\\(3 \\cdot 2^x\\) schrijven als \\(6^x\\). De 3 hoort niet bij het grondtal.', 'Te vroeg afronden, waardoor het laatste cijfer niet meer klopt.'],
    tentamen: 'Vrijwel altijd een deelvraag in opgave 1, vaak met "Rond af op … decimalen". Soms met twee verschillende grondtallen: deel dan door elkaar, zodat je \\((\\tfrac{a}{b})^x\\) krijgt.',
  },
  wortel: {
    idee: `<p>Bij een wortelvergelijking staat de \\(x\\) onder een wortel. Om die wortel weg te krijgen, <b>kwadrateer</b> je beide kanten: \\((\\sqrt{u})^2 = u\\).</p>
      <p>Maar kwadrateren heeft een addertje. Uit \\(a^2 = b^2\\) volgt niet altijd \\(a = b\\): het kan ook \\(a = -b\\) zijn. Daardoor krijg je soms een oplossing erbij die in de oorspronkelijke vergelijking niet klopt. Een wortel is namelijk nooit negatief.</p>
      <p class="nb">Daarom: na kwadrateren altijd controleren door in te vullen.</p>`,
    stappen: ['Zet de wortel alleen aan één kant.', 'Kwadrateer beide kanten. Zet haakjes om de andere kant: \\((x + 1)^2\\).', 'Werk de haakjes uit en zet alles op 0.', 'Los op, meestal met de abc-formule.', 'Vul elke oplossing in de oorspronkelijke vergelijking in. Klopt hij niet, dan valt hij af.'],
    voorbeelden: [
      { vraag: 'Los algebraïsch op: \\(\\sqrt{x + 7} = x + 1\\)', regels: ['x + 7 = (x + 1)^2', 'x + 7 = x^2 + 2x + 1', 'x^2 + x - 6 = 0', 'x = 2 \\;\\vee\\; x = -3', '\\text{controle } x = -3:\\; \\sqrt{4} = 2 \\neq -2', 'x = 2'] },
      { vraag: 'Los algebraïsch op: \\(2\\sqrt{x} = x - 3\\)', regels: ['4x = (x - 3)^2 = x^2 - 6x + 9', 'x^2 - 10x + 9 = 0', 'x = 1 \\;\\vee\\; x = 9', '\\text{controle } x = 1:\\; 2 \\neq -2', 'x = 9'] },
    ],
    fouten: ['Niet controleren, waardoor je een oplossing te veel geeft.', '\\((x + 1)^2\\) uitwerken als \\(x^2 + 1\\). Het is \\(x^2 + 2x + 1\\).', 'Kwadrateren terwijl de wortel nog niet alleen staat: \\((\\sqrt{x} + 2)^2\\) is geen \\(x + 4\\).'],
    tentamen: 'Komt minder vaak voor dan veeltermen en exponenten, maar de controle levert vaak een apart punt op. Schrijf die controle dus altijd op.',
  },
  afgeleide: {
    idee: `<p>De afgeleide \\(f'(x)\\) vertelt hoe <b>steil</b> de grafiek van \\(f\\) is op elke plek. Positief: de grafiek stijgt. Negatief: hij daalt. Nul: de grafiek loopt even plat, en dat gebeurt precies in een top of een dal.</p>
      <p>Daarom vertaal je vragen zo:</p>
      <ul><li>"helling in \\(x = a\\)" → bereken \\(f'(a)\\)</li><li>"horizontale raaklijn", "top", "minimum" → los \\(f'(x) = 0\\) op</li><li>"raaklijn evenwijdig aan \\(y = 3x + 1\\)" → los \\(f'(x) = 3\\) op</li></ul>
      <p class="nb">Machtsregel: \\((a x^n)' = n \\cdot a \\cdot x^{n-1}\\). Een los getal wordt 0.</p>
      <p>Voor breuken, producten en "iets ín iets" gebruik je de quotiënt-, product- en kettingregel. Die staan op de formulelijst.</p>`,
    stappen: ['Vertaal de vraag: helling, \\(f\'(x) = 0\\) of \\(f\'(x) = \\text{getal}\\)?', 'Kies de regel: macht, keten, product of quotiënt.', 'Bepaal \\(f\'(x)\\) en vereenvoudig.', 'Vul in of los de vergelijking op.', 'Gevraagd naar de waarde van een top of de coördinaten? Vul in \\(f\\) in, niet in \\(f\'\\).'],
    voorbeelden: [
      { vraag: '\\(f(x) = x^3 - 12x + 5\\). Bereken de \\(x\\)-coördinaten van de toppen.', regels: ["f'(x) = 3x^2 - 12", '3x^2 - 12 = 0', 'x^2 = 4', 'x = 2 \\;\\vee\\; x = -2'] },
      { vraag: '\\(g(x) = \\sqrt{x^2 + 9}\\). Bereken de helling in \\(x = 4\\).', regels: ["g'(x) = \\dfrac{1}{2\\sqrt{x^2 + 9}} \\cdot 2x = \\dfrac{x}{\\sqrt{x^2 + 9}}", "g'(4) = \\dfrac{4}{\\sqrt{25}} = \\dfrac{4}{5}"] },
    ],
    fouten: ['De waarde van een top in \\(f\'\\) invullen in plaats van in \\(f\\).', 'Bij de kettingregel de afgeleide van de binnenkant vergeten.', 'Bij een breuk teller en noemer apart differentiëren.'],
    tentamen: 'In opgave 1 meestal één of twee deelvragen: helling, horizontale raaklijn, raaklijn evenwijdig aan een lijn, of een minimum. In de contextopgaven komt de afgeleide terug bij optimaliseren.',
  },
  formules: {
    idee: `<p>Soms is een verband gegeven met logaritmen, zoals \\(\\log(N) = 2 + 3\\log(t)\\), en wordt gevraagd om het te schrijven zonder log: \\(N = \\ldots\\). Het idee: <b>maak van beide kanten één log</b>. Als \\(\\log(A) = \\log(B)\\), dan is \\(A = B\\).</p>
      <p>Daarvoor heb je drie rekenregels nodig. Ze staan op de formulelijst:</p>
      <ul><li>\\(\\log a + \\log b = \\log(ab)\\)</li><li>\\(p \\cdot \\log a = \\log(a^p)\\)</li><li>een los getal \\(q\\) is \\(\\log(10^q)\\)</li></ul>`,
    stappen: ['Zet de log die je kwijt wilt alleen aan één kant.', 'Schrijf losse getallen als log: \\(2 = \\log(100)\\).', 'Schrijf een getal vóór een log als exponent: \\(3\\log t = \\log(t^3)\\).', 'Tel logs op tot één log: \\(\\log 100 + \\log t^3 = \\log(100t^3)\\).', '\\(\\log(A) = \\log(B)\\), dus \\(A = B\\).'],
    voorbeelden: [
      { vraag: 'Schrijf \\(\\log(N) = 2 + 3\\log(t)\\) in de vorm \\(N = a \\cdot t^b\\).', regels: ['\\log N = \\log 100 + \\log t^3', '\\log N = \\log(100t^3)', 'N = 100t^3'] },
      { vraag: 'Schrijf \\(\\log(R) = 0{,}5\\log(P) - 1\\) als \\(R = \\ldots\\)', regels: ['\\log R = \\log P^{0{,}5} - \\log 10', '\\log R = \\log\\left(\\dfrac{P^{0{,}5}}{10}\\right)', 'R = 0{,}1 \\cdot P^{0{,}5}'] },
    ],
    fouten: ['\\(\\log(a + b)\\) splitsen in \\(\\log a + \\log b\\). Dat mag niet.', 'Het losse getal vergeten om te zetten: \\(2\\) is \\(\\log 100\\), niet \\(\\log 2\\).', 'Een min voor een log vergeten: \\(-\\log 10\\) wordt delen door 10.'],
    tentamen: 'Een terugkerende deelvraag van opgave 1, vaak met de vraag om het antwoord in de vorm \\(a \\cdot t^b\\) te geven.',
  },
  lijnen: {
    idee: `<p>Een rechte lijn heeft de vorm \\(y = ax + b\\). Het getal \\(a\\) is de <b>richtingscoëfficiënt</b> (rc): zoveel gaat \\(y\\) omhoog als \\(x\\) één stap verder gaat. Het getal \\(b\\) is waar de lijn de \\(y\\)-as snijdt.</p>
      <p class="nb">Evenwijdige lijnen hebben dezelfde rc.</p>
      <p>Staat een lijn er als \\(px + qy = r\\)? Schrijf hem eerst om naar \\(y = \\ldots\\), dan zie je de rc meteen.</p>`,
    stappen: ['Schrijf elke lijn als \\(y = ax + b\\).', 'Evenwijdig? Neem dezelfde \\(a\\). Door de oorsprong? Dan is \\(b = 0\\).', 'Snijpunt? Stel de twee formules gelijk en los \\(x\\) op.', 'Vul \\(x\\) in om \\(y\\) te vinden.'],
    voorbeelden: [
      { vraag: 'Lijn \\(m\\) gaat door de oorsprong en is evenwijdig aan \\(2x + 4y = 7\\). Geef de formule van \\(m\\).', regels: ['4y = -2x + 7', 'y = -\\tfrac12 x + \\tfrac74', 'm:\\; y = -\\tfrac12 x'] },
    ],
    fouten: ['Bij \\(px + qy = r\\) vergeten om ook \\(p\\) en \\(r\\) door \\(q\\) te delen.', 'Een min-teken kwijtraken bij het omschrijven.'],
    tentamen: 'Komt soms voor in opgave 1, meestal gecombineerd met een snijpunt.',
  },
  rijen: {
    idee: `<p>Een <b>rekenkundige</b> rij gaat elke keer met hetzelfde getal omhoog: 3, 7, 11, 15, … (steeds +4). Een <b>meetkundige</b> rij gaat elke keer keer hetzelfde getal: 2, 6, 18, 54, … (steeds ×3).</p>
      <p>Wil je veel termen optellen, dan gebruik je de somformule in plaats van alles los op te tellen. Beide staan op de formulelijst.</p>
      <p class="nb">Rekenkundig: \\(\\text{som} = \\tfrac12 \\cdot \\text{aantal termen} \\cdot (\\text{eerste} + \\text{laatste})\\)</p>`,
    stappen: ['Kijk of er steeds hetzelfde bij komt (rekenkundig) of steeds keer hetzelfde (meetkundig).', 'Bepaal de eerste en de laatste term.', 'Tel het aantal termen: \\((\\text{laatste} - \\text{eerste}) / v + 1\\).', 'Vul de somformule in.'],
    voorbeelden: [
      { vraag: 'Bereken de som van alle oneven getallen van 11 tot en met 99.', regels: ['\\text{rekenkundig, } v = 2', '\\text{aantal} = \\dfrac{99 - 11}{2} + 1 = 45', '\\text{som} = \\tfrac12 \\cdot 45 \\cdot (11 + 99) = 2475'] },
    ],
    fouten: ['De +1 vergeten bij het tellen van het aantal termen.', 'De somformule voor rekenkundige rijen gebruiken bij een meetkundige rij.'],
    tentamen: 'Soms de laatste deelvraag van opgave 1, en in de contextopgaven bij groeimodellen (totale inkomsten, rente).',
  },
};

/* ---------- aanvulling november 2026: alle vaardigheden uit de inventarisatie ---------- */
Object.assign(NASLAG, {
  gebroken: {
    idee: `<p>Staat er een breuk met \\(x\\) in de noemer, dan wil je die breuk eerst kwijt. Dat lukt door <b>beide kanten met de noemer te vermenigvuldigen</b>. Links valt de noemer dan weg; rechts komt hij erbij, met haakjes.</p>
      <p class="nb">\\(\\dfrac{A}{B} = C\\) betekent \\(A = B \\cdot C\\) (als \\(B \\neq 0\\)).</p>
      <p>Wat overblijft is een gewone vergelijking, meestal tweedegraads. Die los je op met ontbinden of de abc-formule. Controleer aan het eind dat de noemer niet 0 wordt.</p>`,
    stappen: ['Schrijf de vergelijking als breuk = getal (of breuk = formule).', 'Vermenigvuldig beide kanten met de noemer. Zet haakjes om de hele andere kant.', 'Werk de haakjes uit en zet alles op nul.', 'Los op met ontbinden of de abc-formule.', 'Controleer: geen oplossing waarbij de noemer 0 wordt.'],
    voorbeelden: [
      { vraag: 'Los algebraïsch op: \\(\\dfrac{10x}{x^2 + 4} = 2\\)', regels: ['10x = 2(x^2 + 4)', '2x^2 - 10x + 8 = 0', 'x^2 - 5x + 4 = 0', '(x - 1)(x - 4) = 0', 'x = 1 \\;\\vee\\; x = 4'] },
      { vraag: 'Bereken de snijpunten van \\(f(x) = \\dfrac{6}{x + 1}\\) en \\(y = x + 2\\).', regels: ['\\dfrac{6}{x + 1} = x + 2', '6 = (x + 2)(x + 1)', 'x^2 + 3x - 4 = 0', '(x + 4)(x - 1) = 0', 'x = -4 \\;\\vee\\; x = 1'] },
    ],
    fouten: ['Alleen de teller met de noemer vermenigvuldigen, of de haakjes vergeten.', 'De noemer weglaten zonder iets met de andere kant te doen.', 'Niet controleren of een oplossing de noemer 0 maakt.'],
    tentamen: 'Vaak verstopt in een contextopgave: "bereken wanneer meer dan 2% ziek is" of "bereken in welke jaren er 4000 besmettingen zijn" bij een formule als \\(\\tfrac{30t}{t^2 + 36}\\). In opgave 1 als snijpunten van een breukfunctie en een lijn.',
  },
  machten: {
    idee: `<p>Een macht maak je ongedaan met de <b>omgekeerde macht</b>. Uit \\(x^3 = 27\\) volgt \\(x = 27^{1/3} = \\sqrt[3]{27} = 3\\). Wortels zijn gewoon machten:</p>
      <p class="nb">\\(\\sqrt{x} = x^{1/2}\\), \\(\\sqrt[3]{x} = x^{1/3}\\) en \\(\\left(x^{p/q}\\right)^{q/p} = x\\).</p>
      <p>Bij een oneven macht is er altijd precies één oplossing. Bij een even macht (zoals \\(x^2\\)) zijn er twee, een positieve en een negatieve, maar in een context is vaak alleen de positieve zinvol.</p>`,
    stappen: ['Maak de macht alleen: \\(x^n = \\text{getal}\\).', 'Neem van beide kanten de omgekeerde macht \\(1/n\\) (of draai een gebroken macht om).', 'Even macht? Denk aan ± en kijk welke oplossing past.', 'Reken pas aan het eind af met de rekenmachine.'],
    voorbeelden: [
      { vraag: 'Een kubusvormige doos heeft een inhoud van 4096 cm³. Bereken de lengte van een ribbe.', regels: ['r^3 = 4096', 'r = 4096^{1/3}', 'r = 16 \\text{ cm}'] },
      { vraag: 'Los op: \\(5 \\cdot x^{2/3} = 45\\)', regels: ['x^{2/3} = 9', 'x = 9^{3/2}', 'x = 27'] },
    ],
    fouten: ['Delen door de exponent in plaats van de omgekeerde macht nemen.', 'Bij een gebroken macht de breuk niet omdraaien.', 'Te vroeg afronden, waardoor het eindantwoord afwijkt.'],
    tentamen: 'Komt voor in contextopgaven: de straal uit het volume van een bol, of een formule met een macht als \\(t^{2/3}\\) die je moet invullen of oplossen. Ook bij het differentiëren van \\(\\sqrt[3]{x}\\) of \\(\\tfrac{16}{x}\\): schrijf die eerst als macht.',
  },
  procent: {
    idee: `<p>Als iets verandert, wil je vaak weten hoe groot die verandering is <b>in verhouding tot het begin</b>. Twintig euro erbij is veel op een broodje, maar weinig op een auto. Daarom reken je een verandering om naar procenten van de waarde waar je vandaan komt.</p>
      <p class="nb">\\(\\text{verandering in procenten} = \\dfrac{\\text{nieuw} - \\text{oud}}{\\text{oud}} \\cdot 100\\)</p>
      <p>Komt er een negatief getal uit? Dan is de waarde gedaald. Vergelijk je twee modellen ("hoeveel procent wijkt model B af van model A")? Dan deel je door het model achter het woordje <i>van</i>.</p>`,
    stappen: ['Zoek de oude en de nieuwe waarde. Vaak vul je daarvoor twee keer iets in een formule in.', 'Neem het verschil: nieuw − oud.', 'Deel door de oude waarde en doe keer 100.', 'Rond pas aan het eind af, zoals gevraagd.'],
    voorbeelden: [
      { vraag: 'Voor de temperatuur geldt \\(T = 4(5 - 3e^{-0{,}5t})\\). Met hoeveel procent neemt T toe tussen t = 0 en t = 2?', regels: ['T(0) = 4(5 - 3) = 8', 'T(2) = 4(5 - 3e^{-1}) \\approx 15{,}585', '\\dfrac{15{,}585 - 8}{8} \\cdot 100 \\approx 94{,}8\\%'],
        uitleg: ['Eerst heb je de beginwaarde nodig. Vul \\(t = 0\\) in; \\(e^0 = 1\\).', 'Dan de eindwaarde, op \\(t = 2\\). Hier mag de rekenmachine helpen.', 'Nieuw min oud, gedeeld door oud. Je deelt altijd door waar je vandaan komt.'] },
      { vraag: 'Model A voorspelt 240, model B voorspelt 228. Hoeveel procent wijkt model B af van model A?', regels: ['\\dfrac{228 - 240}{240} \\cdot 100', '= -5\\%', '\\text{model B ligt 5\\% lager}'] },
    ],
    fouten: ['Delen door de nieuwe waarde. Deel altijd door de waarde waar je vandaan komt.', 'Het verschil vergeten: nieuw / oud · 100 geeft 194,8% in plaats van een stijging van 94,8%.', 'Tussendoor al afronden. Dan schuift je antwoord net een beetje op.'],
    tentamen: 'Komt in bijna elk recent tentamen voor, meestal als "Bereken met hoeveel procent … toeneemt tussen t = … en t = …" bij een formule uit de opgave. Soms vergelijk je twee modellen.',
  },
  'opt-formule': {
    idee: `<p>In een contextopgave krijg je formules voor opbrengst, kosten of winst. Vaak moet je eerst laten zien hoe zo'n formule ontstaat, of er een getal in invullen. De verbanden die steeds terugkomen:</p>
      <p class="nb">opbrengst = prijs · aantal &nbsp;&nbsp; winst = opbrengst − kosten</p>
      <p>Bij "toon aan" of "laat zien" schrijf je elke stap op: begin bij de gegeven formules, vul in en werk uit tot je precies de gevraagde formule hebt.</p>`,
    stappen: ['Schrijf het verband in woorden op (bijvoorbeeld winst = opbrengst − kosten).', 'Vul de gegeven formules in, met haakjes.', 'Werk de haakjes uit en vereenvoudig.', 'Controleer dat je precies op de gevraagde formule uitkomt.', 'Invullen gevraagd? Let op de eenheden (duizenden, honderden kilo\'s).'],
    voorbeelden: [
      { vraag: 'De prijs is \\(P = 20 - 0{,}5q\\), de kosten zijn \\(K = 4q + 30\\). Toon aan dat \\(W = -0{,}5q^2 + 16q - 30\\).', regels: ['W = P \\cdot q - K', 'W = (20 - 0{,}5q)q - (4q + 30)', 'W = 20q - 0{,}5q^2 - 4q - 30', 'W = -0{,}5q^2 + 16q - 30'] },
      { vraag: 'Bereken de winst bij q = 10 (W in duizenden euro\'s).', regels: ['W = -0{,}5 \\cdot 100 + 160 - 30', 'W = 80', '\\text{winst } 80\\,000 \\text{ euro}'] },
    ],
    fouten: ['De haakjes om de kosten vergeten, zodat er + 30 blijft staan.', 'Bij "toon aan" de gegeven eindformule als begin gebruiken.', 'De eenheid vergeten: W in duizenden euro\'s.'],
    tentamen: 'Meestal deelvraag a van de optimaliseeropgave: "Laat zien hoe de formule voor W volgt uit de formules voor R en C" (2-3 punten), of een formule invullen.',
  },
  'afg-macht': {
    idee: `<p>Staan er alleen losse machten van \\(x\\) in de formule? Dan heb je genoeg aan de <b>machtsregel</b>:</p>
      <p class="nb">\\((a \\cdot x^n)' = n \\cdot a \\cdot x^{n-1}\\)</p>
      <p>De macht komt naar voren en wordt één lager. Een los getal valt weg. Een breuk als \\(\\dfrac{4}{x}\\) of een wortel als \\(\\sqrt{x}\\) schrijf je eerst als macht: \\(4x^{-1}\\) en \\(x^{\\frac{1}{2}}\\).</p>`,
    stappen: ['Kijk of er alleen losse machten van x staan.', 'Schrijf breuken en wortels eerst als macht.', 'Differentieer elke term apart: de macht naar voren, de macht één lager.', 'Een los getal valt weg. Vul daarna in als dat gevraagd wordt.'],
    voorbeelden: [
      { vraag: 'Bereken \\(f\'(2)\\) voor \\(f(x) = 2x^3 - 5x + 7\\).', regels: ["f'(x) = 3 \\cdot 2x^2 - 5", "f'(x) = 6x^2 - 5", "f'(2) = 6 \\cdot 4 - 5 = 19"] },
      { vraag: 'Bepaal de afgeleide van \\(g(x) = \\dfrac{16}{x} + 6\\sqrt{x}\\).', regels: ['g(x) = 16x^{-1} + 6x^{\\frac{1}{2}}', "g'(x) = -16x^{-2} + 3x^{-\\frac{1}{2}}", "g'(x) = -\\dfrac{16}{x^2} + \\dfrac{3}{\\sqrt{x}}"] },
    ],
    fouten: ['De macht niet verlagen: \\(2x^3\\) wordt \\(6x^2\\), niet \\(6x^3\\).', 'Een los getal laten staan. Het valt weg, want het maakt de grafiek niet steiler.', 'Bij \\(x^{-1}\\) de macht verhogen naar \\(x^0\\) in plaats van verlagen naar \\(x^{-2}\\).'],
    tentamen: 'In bijna elk tentamen, vooral in opgave 1: "Bereken algebraïsch de minimale waarde van f(x)" of "waar loopt de raaklijn evenwijdig aan …". Het differentiëren zelf is dan de eerste stap.',
  },
  'afg-product': {
    idee: `<p>Worden twee stukken die allebei de variabele bevatten met elkaar vermenigvuldigd? Dan gebruik je de <b>productregel</b>:</p>
      <p class="nb">\\((f \\cdot g)' = f' \\cdot g + f \\cdot g'\\)</p>
      <p>Je differentieert om de beurt één stuk en laat het andere staan. Op het tentamen is het tweede stuk vaak een e-macht of een wortel.</p>`,
    stappen: ['Kijk of er iets met x keer iets met x staat.', 'Schrijf f, f′, g en g′ apart op.', 'Vul in: f′ · g + f · g′.', 'Vereenvoudig: haal een gemeenschappelijke factor buiten haakjes.'],
    voorbeelden: [
      { vraag: 'Bepaal de afgeleide van \\(f(x) = x^2 \\cdot (3x - 1)\\).', regels: ["f = x^2,\\; f' = 2x,\\; g = 3x - 1,\\; g' = 3", "f'(x) = 2x(3x - 1) + x^2 \\cdot 3", "f'(x) = 9x^2 - 2x"] },
      { vraag: 'Bepaal de afgeleide van \\(N = 5t \\cdot e^{-0{,}2t}\\).', regels: ["f = 5t,\\; f' = 5,\\; g = e^{-0{,}2t},\\; g' = -0{,}2e^{-0{,}2t}", "N' = 5e^{-0{,}2t} - t e^{-0{,}2t}", "N' = (5 - t)e^{-0{,}2t}"] },
    ],
    fouten: ['De twee afgeleiden met elkaar vermenigvuldigen: \\(f\' \\cdot g\'\\) is niet de afgeleide.', 'Alleen het eerste deel opschrijven en de tweede term \\(f \\cdot g\'\\) vergeten.', 'Een min in plaats van een plus zetten (dat is de quotiëntregel).'],
    tentamen: '"Toon aan dat de afgeleide gelijk is aan …" bij een formule als t · e^(−0,4t) of x² · √(x + 5), en daarna "bereken het maximum".',
  },
  'opt-afgeleide': {
    idee: `<p>Staat er een breuk met de variabele in de noemer? Dan gebruik je de <b>quotiëntregel</b>:</p>
      <p class="nb">\\(\\left(\\dfrac{t}{n}\\right)' = \\dfrac{t' \\cdot n - t \\cdot n'}{n^2}\\)</p>
      <p>Hier staat \\(t\\) voor de teller en \\(n\\) voor de noemer. Bij "toon aan dat de afgeleide … is" werk je de teller netjes uit tot de gegeven vorm.</p>`,
    stappen: ['Kijk of er een breuk met x (of t) in de noemer staat.', 'Schrijf t, t′, n en n′ apart op.', 'Vul in: (t′ · n − t · n′) / n². Zet haakjes om stukken met meer termen.', 'Werk alleen de teller uit, laat de noemer als kwadraat staan.'],
    voorbeelden: [
      { vraag: 'Bereken de afgeleide van \\(W = \\dfrac{q^2 - 4}{q + 4}\\).', regels: ["t = q^2 - 4,\\; t' = 2q,\\; n = q + 4,\\; n' = 1", "W' = \\dfrac{2q(q + 4) - (q^2 - 4)}{(q + 4)^2}", "W' = \\dfrac{q^2 + 8q + 4}{(q + 4)^2}"] },
      { vraag: 'Bereken de afgeleide van \\(P = \\dfrac{30t}{t^2 + 36}\\).', regels: ["\\text{teller} = 30t,\\; \\text{teller}' = 30,\\; \\text{noemer} = t^2 + 36,\\; \\text{noemer}' = 2t", "P' = \\dfrac{30(t^2 + 36) - 30t \\cdot 2t}{(t^2 + 36)^2}", "P' = \\dfrac{1080 - 30t^2}{(t^2 + 36)^2}"] },
    ],
    fouten: ['Teller en noemer los differentiëren: \\(\\dfrac{t\'}{n\'}\\) is niet de afgeleide.', 'De volgorde in de teller omdraaien (dan klopt het teken niet).', 'De noemer in het kwadraat vergeten.'],
    tentamen: 'In bijna elk tentamen: een winst, aantal of percentage dat een breuk is, zoals 40t / (t² + 4). Eerst "toon aan dat de afgeleide … is", daarna "bereken het maximum".',
  },
  'afg-ketting': {
    idee: `<p>Staat er iets met \\(x\\) <b>ín</b> een wortel of een macht? Dan gebruik je de <b>kettingregel</b>: de afgeleide van de buitenkant keer de afgeleide van de binnenkant. Voor een wortel geeft dat:</p>
      <p class="nb">\\(\\left(\\sqrt{u}\\right)' = \\dfrac{u'}{2\\sqrt{u}}\\)</p>
      <p>En voor een macht: \\(\\left(u^n\\right)' = n \\cdot u^{n-1} \\cdot u'\\).</p>`,
    stappen: ['Kijk of er iets met x ín een wortel of een macht staat.', 'Schrijf de binnenkant u en de afgeleide u′ op.', 'Wortel: u′ / (2√u). Macht: n · uⁿ⁻¹ · u′.', 'Vereenvoudig en vul in.'],
    voorbeelden: [
      { vraag: 'Bereken \\(f\'(2)\\) voor \\(f(x) = \\sqrt{4x^2 + 9}\\).', regels: ["u = 4x^2 + 9,\\; u' = 8x", "f'(x) = \\dfrac{8x}{2\\sqrt{4x^2 + 9}} = \\dfrac{4x}{\\sqrt{4x^2 + 9}}", "f'(2) = \\dfrac{8}{\\sqrt{25}} = 1{,}6"] },
      { vraag: 'Bepaal de afgeleide van \\(W = \\dfrac{64}{3Q + 2}\\).', regels: ['W = 64(3Q + 2)^{-1}', "W' = -64(3Q + 2)^{-2} \\cdot 3", "W' = -\\dfrac{192}{(3Q + 2)^2}"] },
    ],
    fouten: ['De afgeleide van de binnenkant vergeten: \\(\\left(\\sqrt{4x^2 + 9}\\right)\'\\) is niet \\(\\dfrac{1}{2\\sqrt{4x^2 + 9}}\\).', 'De 2 in de noemer vergeten.', 'De wortel weglaten in de noemer.'],
    tentamen: 'Vaak in opgave 1: "Bereken algebraïsch de waarde van a waarvoor de raaklijn evenwijdig is aan …" bij een wortelfunctie, en in contextopgaven met een wortel in de kosten of winst.',
  },
  'afg-emacht': {
    idee: `<p>Bij een e-macht blijft de e-macht zelf staan. Daar komt de afgeleide van de exponent als factor bij:</p>
      <p class="nb">\\(\\left(e^{kt}\\right)' = k \\cdot e^{kt} \\qquad \\left(e^{u}\\right)' = u' \\cdot e^{u}\\)</p>
      <ul><li>Staat er een getal voor: \\(\\left(400e^{-0{,}5t}\\right)' = 400 \\cdot -0{,}5 \\cdot e^{-0{,}5t} = -200e^{-0{,}5t}\\).</li>
        <li>Staat er iets met \\(t\\) voor, zoals \\(3t \\cdot e^{-0{,}4t}\\)? Dan eerst de productregel.</li>
        <li>Een e-macht is altijd positief en nooit 0. Bij \\(N' = (1 - 0{,}25t)e^{\\ldots} = 0\\) kijk je dus alleen naar \\(1 - 0{,}25t\\).</li></ul>`,
    stappen: ['Kijk of er een e-macht met de variabele in de exponent staat.', 'Staat er iets met t vóór de e-macht? Dan eerst de productregel.', 'Differentieer de e-macht: de e-macht blijft staan, keer de afgeleide van de exponent.', 'Vereenvoudig: haal de e-macht buiten haakjes, en vul in als dat gevraagd wordt.'],
    voorbeelden: [
      { vraag: 'Bereken de groeisnelheid op \\(t = 2\\) voor \\(N(t) = 500 - 400e^{-0{,}5t}\\).', regels: ["N'(t) = -400 \\cdot -0{,}5 \\cdot e^{-0{,}5t}", "N'(t) = 200e^{-0{,}5t}", "N'(2) = 200e^{-1} \\approx 73{,}6"] },
      { vraag: 'Bepaal de afgeleide van \\(W = 3Q \\cdot e^{-0{,}4Q}\\).', regels: ["f = 3Q,\\; f' = 3,\\; g = e^{-0{,}4Q},\\; g' = -0{,}4e^{-0{,}4Q}", "W' = 3e^{-0{,}4Q} + 3Q \\cdot -0{,}4e^{-0{,}4Q}", "W' = (3 - 1{,}2Q)e^{-0{,}4Q}"] },
    ],
    fouten: ['De factor van de exponent vergeten: \\(\\left(e^{-0{,}5t}\\right)\'\\) is \\(-0{,}5e^{-0{,}5t}\\), niet \\(e^{-0{,}5t}\\).', 'De machtsregel gebruiken: de exponent naar voren halen en één lager maken. Dat geldt niet voor e-machten.', 'Proberen \\(e^{\\ldots} = 0\\) op te lossen. Een e-macht is nooit 0.'],
    tentamen: 'In 21 van de 24 voorbeeldtentamens: "bereken de groeisnelheid op t = 4", "toon aan dat de afgeleide gelijk is aan (3 − 1,2Q) · e^(−0,4Q)", "bereken het maximum" of "neemt het op t = 5 nog toe?".',
  },
  'opt-extreem': {
    idee: `<p>In een top van een grafiek loopt de raaklijn horizontaal: de helling is daar 0. Daarom vind je een maximum of minimum met</p>
      <p class="nb">\\(f'(x) = 0\\)</p>
      <p>Die vergelijking geeft de <i>plaats</i> van de top. De <i>waarde</i> (de maximale winst, het maximale percentage) vind je door die x in te vullen in de oorspronkelijke formule, niet in de afgeleide.</p>`,
    stappen: ['Bepaal de afgeleide (machts-, product-, quotiënt- of kettingregel).', 'Stel de afgeleide gelijk aan 0. Bij een breuk: de teller = 0.', 'Los op en kies de oplossing die in de context past.', 'Gevraagd naar de waarde? Vul x in de oorspronkelijke formule in.', 'Rond af zoals gevraagd en geef de eenheid.'],
    voorbeelden: [
      { vraag: 'Bereken algebraïsch het maximum van \\(P = \\dfrac{40t}{t^2 + 25}\\).', regels: ["P' = \\dfrac{40(t^2 + 25) - 40t \\cdot 2t}{(t^2 + 25)^2}", '40(25 - t^2) = 0', 't = 5 \\;(t > 0)', 'P(5) = \\dfrac{200}{50} = 4'] },
      { vraag: 'Bij welk aantal q is \\(W = -2q^2 + 48q - 100\\) maximaal?', regels: ["W' = -4q + 48 = 0", 'q = 12', 'W(12) = 188'] },
    ],
    fouten: ['De x-waarde geven terwijl de maximale waarde gevraagd wordt.', 'Invullen in de afgeleide in plaats van in de formule zelf.', 'Een negatieve oplossing houden die in de context niet kan.'],
    tentamen: 'De belangrijkste vaardigheid van het hele tentamen: in bijna elk tentamen 1 tot 3 keer, goed voor 7 punten per keer. "Bereken algebraïsch de maximale winst", "het tijdstip waarop … maximaal is", ook in opgave 1 als "de minimale waarde van f(x)".',
  },
  'opt-vergelijking': {
    idee: `<p>Veel vragen in een context gaan over een grens: "wanneer is de winst positief?", "hoeveel dagen is meer dan 2% ziek?". Je zoekt dan eerst <b>de momenten waarop de formule precies gelijk is aan de grens</b>. Tussen of buiten die momenten ligt het antwoord.</p>
      <p class="nb">meer dan 2%: los op \\(P = 2\\), kijk dan in de grafiek waar \\(P\\) boven 2 ligt.</p>`,
    stappen: ['Maak van de ongelijkheid een vergelijking: formule = grens.', 'Los de vergelijking algebraïsch op (breuk weg, op nul, abc-formule).', 'Kijk in de grafiek of met een testwaarde aan welke kant het "meer dan" geldt.', 'Geef het antwoord zoals gevraagd: een interval, een tijdsduur of een aantal dagen.'],
    voorbeelden: [
      { vraag: 'Hoeveel weken is \\(P = \\dfrac{30t}{t^2 + 36}\\) meer dan 2?', regels: ['\\dfrac{30t}{t^2 + 36} = 2', '2t^2 - 30t + 72 = 0', 't^2 - 15t + 36 = 0', 't = 3 \\;\\vee\\; t = 12', '\\text{tussen 3 en 12: 9 weken}'] },
      { vraag: 'Voor welke q is \\(W = -q^2 + 10q - 16\\) positief?', regels: ['-q^2 + 10q - 16 = 0', 'q^2 - 10q + 16 = 0', 'q = 2 \\;\\vee\\; q = 8', '2 < q < 8'] },
    ],
    fouten: ['Alleen de grenzen geven terwijl naar een tijdsduur wordt gevraagd (12 − 3 = 9).', 'Niet controleren aan welke kant van de grens het antwoord ligt.', 'De breuk niet goed wegwerken.'],
    tentamen: 'In bijna elk tentamen: "Bereken algebraïsch het aantal dagen waarop meer dan …", "de waarden van q waarvoor de winst positief is" of "het tijdstip waarop … onder de … zakt".',
  },
  'opt-helling': {
    idee: `<p>De afgeleide vertelt hoe snel iets verandert. Is de afgeleide op een moment <b>positief</b>, dan stijgt de grafiek daar; is hij <b>negatief</b>, dan daalt hij. Het getal zelf is de veranderingssnelheid, met als eenheid "eenheid van de formule per eenheid van de tijd".</p>
      <p class="nb">\\(f'(5) > 0\\): op t = 5 neemt f nog toe.</p>`,
    stappen: ['Bepaal de afgeleide.', 'Vul het gevraagde moment in de afgeleide in, niet in de formule zelf.', 'Positief betekent stijgen, negatief betekent dalen. Wordt er naar de snelheid gevraagd? Zet er dan de eenheid bij.', 'Sluit af met een zin over de situatie, zoals: "Op \\(t = 5\\) neemt het aantal al af."'],
    voorbeelden: [
      { vraag: 'Neemt \\(B = t \\cdot e^{-0{,}25t + 6}\\) op \\(t = 5\\) nog toe?', regels: ["B' = (1 - 0{,}25t)e^{-0{,}25t + 6}", "B'(5) = -0{,}25 \\cdot e^{4{,}75} < 0", '\\text{Nee, op } t = 5 \\text{ neemt } B \\text{ al af.}'],
        uitleg: ['Of iets toeneemt, zie je aan de afgeleide. \\(B\\) is \\(t\\) keer een e-macht, dus je gebruikt de productregel.', 'Nu vul je \\(t = 5\\) in de afgeleide in. Precies uitrekenen hoeft niet: \\(e^{4{,}75}\\) is altijd positief, en \\(1 - 0{,}25 \\cdot 5\\) is negatief. Dus het geheel is negatief.', 'Een negatieve afgeleide betekent: de grafiek gaat daar omlaag. Schrijf je conclusie altijd in een zin op, dat levert op het tentamen ook punten op.'] },
      { vraag: 'Hoe snel daalt \\(H = 1{,}8 - 0{,}002t^2\\) op \\(t = 10\\)? Hier is \\(H\\) in meter en \\(t\\) in minuten.', regels: ["H' = -0{,}004t", "H'(10) = -0{,}04", '\\text{Op } t = 10 \\text{ daalt } H \\text{ met 4 cm per minuut.}'],
        uitleg: ['"Hoe snel" vraagt om de afgeleide. De 1,8 valt weg, en \\(-0{,}002t^2\\) wordt \\(-0{,}004t\\).', 'Vul \\(t = 10\\) in. Het minteken vertelt je dat \\(H\\) daalt.', 'Let op de eenheid: 0,04 meter is 4 centimeter, en dat per minuut.'] },
    ],
    fouten: ['Je rekent de afgeleide netjes uit, maar vergeet de conclusie. Op het tentamen kost dat punten.', 'De eenheid vergeten, of verkeerd omrekenen van meter naar centimeter.', 'Het moment invullen in de formule zelf in plaats van in de afgeleide.'],
    tentamen: '"Gebruik de afgeleide om te onderzoeken of … op t = 5 nog toeneemt" (vaak 4-6 punten) of "bereken de snelheid waarmee … daalt".',
  },
  'opt-meetkunde': {
    idee: `<p>Bij een route-opgave (een kabel, een fietspad) bestaat de afstand uit een recht stuk en een schuin stuk. Het schuine stuk is de schuine zijde van een rechthoekige driehoek, dus gebruik je <b>Pythagoras</b>:</p>
      <p class="nb">\\(c = \\sqrt{a^2 + b^2}\\)</p>
      <p>Hangt een rechthoekszijde af van x, dan staat er een wortel met x in de formule. Die formule gebruik je daarna om de kosten te minimaliseren.</p>`,
    stappen: ['Teken of zoek de rechthoekige driehoek.', 'Schrijf de rechthoekszijden in x uit.', 'Gebruik Pythagoras en werk de haakjes onder de wortel uit.', 'Kosten: vermenigvuldig elk stuk met de prijs per km en tel op.'],
    voorbeelden: [
      { vraag: 'A en B liggen 8 km uit elkaar langs een rechte weg; C ligt 3 km van B af, loodrecht op de weg. P ligt op x km van A. Druk PC uit in x.', regels: ['PB = 8 - x', 'PC = \\sqrt{(8 - x)^2 + 3^2}', 'PC = \\sqrt{x^2 - 16x + 73}'] },
      { vraag: 'Langs de weg kost het 4, door het veld 5 (per km). Geef de kosten K.', regels: ['K = 4x + 5\\sqrt{x^2 - 16x + 73}'] },
    ],
    fouten: ['Het verkeerde stuk als schuine zijde nemen.', '\\((8 - x)^2\\) uitwerken als \\(64 - x^2\\).', 'Kosten per km vergeten bij een van de stukken.'],
    tentamen: 'Een routeopgave: eerst "bereken de kosten van de eerste twee routes" of "toon aan met Pythagoras", daarna "bereken algebraïsch de minimale kosten" (8 punten).',
  },
});

Object.assign(NASLAG, {
  'kans-tellen': {
    idee: `<p>Bij tellen gaat het om twee vragen: <b>doet de volgorde ertoe?</b> en <b>mag iets vaker voorkomen?</b></p>
      <ul><li>Volgorde telt, alles verschillend: \\(n!\\) rijtjes (of \\(n \\cdot (n-1) \\cdots\\) als je er maar een paar kiest).</li><li>Volgorde telt niet (een groepje kiezen): \\(\\binom{n}{k}\\) combinaties.</li><li>Elke plek heeft p mogelijkheden: \\(p^k\\).</li></ul>
      <p>Een kans bij "trekken zonder terugleggen" is dan: aantal gunstige combinaties gedeeld door het totaal aantal combinaties.</p>`,
    stappen: ['Bepaal wat je kiest en of de volgorde ertoe doet.', 'Totaal aantal mogelijkheden: \\(\\binom{n}{k}\\), \\(n!\\) of \\(p^k\\).', 'Gunstige mogelijkheden: kies per soort apart en vermenigvuldig.', 'Kans = gunstig / totaal.', '"Minstens één"? Reken 1 − P(geen).'],
    voorbeelden: [
      { vraag: 'In een zak zitten 5 rode en 4 blauwe knikkers. Je pakt er 3. Bereken de kans op precies 2 rode.', regels: ['\\text{totaal } \\binom{9}{3} = 84', '\\text{gunstig } \\binom{5}{2} \\cdot \\binom{4}{1} = 40', 'P = \\dfrac{40}{84} \\approx 0{,}476'] },
      { vraag: 'Op hoeveel manieren leg je 6 blokjes in een rij als er 3 precies gelijk zijn?', regels: ['\\dfrac{6!}{3!} = \\dfrac{720}{6}', '= 120'] },
    ],
    fouten: ['Volgorde meetellen terwijl het om een groepje gaat (of andersom).', 'Bij "per soort" de aantallen optellen in plaats van vermenigvuldigen.', 'Bij identieke voorwerpen niet delen door het aantal verwisselingen.'],
    tentamen: 'Bijna elk tentamen: "bereken de kans dat … precies één van iedere soort", "tenminste één gouden munt", of puur tellen: "hoeveel series zijn er met twee wisselingen".',
  },
  'kans-dobbel': {
    idee: `<p>Bij twee dobbelstenen (of twee rad-draaien) is een <b>rooster</b> het handigst: zet de uitkomsten van de ene langs de kant en die van de andere erboven. Elk vakje is even waarschijnlijk. Tel de vakjes die passen.</p>
      <p class="nb">\\(P = \\dfrac{\\text{aantal passende vakjes}}{\\text{aantal vakjes}}\\), bij twee gewone dobbelstenen gedeeld door 36.</p>`,
    stappen: ['Teken het rooster (6 × 6, of 6 × 4 bij een viervlaksdobbelsteen).', 'Vul de som (of het verschil, of het product) in.', 'Tel de vakjes die passen bij de vraag.', 'Deel door het totaal aantal vakjes.'],
    voorbeelden: [
      { vraag: 'Bereken de kans dat de som van twee dobbelstenen 7 is.', regels: ['(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)', 'P = \\dfrac{6}{36} = \\dfrac{1}{6}'] },
      { vraag: 'Een gewone en een viervlaksdobbelsteen: kans dat de som meer dan 8 is?', regels: ['\\text{9: } (5,4),(6,3) \\quad \\text{10: } (6,4)', 'P = \\dfrac{3}{24} = 0{,}125'] },
    ],
    fouten: ['(2,5) en (5,2) als één uitkomst tellen.', 'Delen door het aantal verschillende sommen (11) in plaats van door 36.', 'Bij ongelijke dobbelstenen toch 36 vakjes nemen.'],
    tentamen: 'Meestal de eerste deelvraag van een spelopgave (3-5 punten): "bereken de kans dat de som gelijk is aan 7" of "dat de gans verder komt".',
  },
  'kans-boom': {
    idee: `<p>Een kansboom laat zien welke routes er zijn. Langs een tak <b>vermenigvuldig</b> je de kansen (en dan …), en verschillende takken die allebei goed zijn <b>tel je op</b> (of …).</p>
      <p class="nb">"Minstens één" = 1 − P(geen enkele).</p>
      <p>Bij trekken zonder terugleggen verandert de kans na elke trekking: er zit er één minder in.</p>`,
    stappen: ['Bepaal de stappen en de kans per stap.', 'Welke routes zijn goed? Schrijf ze op (bijvoorbeeld RRB, RBR, BRR).', 'Per route: vermenigvuldig de kansen langs de tak.', 'Tel de routes op. "Minstens één": gebruik de complementregel.'],
    voorbeelden: [
      { vraag: 'De kans op een rotte peer is 0,1. Je koopt er 5. Kans op minstens één rotte?', regels: ['P(\\text{geen}) = 0{,}9^5 \\approx 0{,}5905', 'P = 1 - 0{,}5905 = 0{,}4095'] },
      { vraag: '3 rode en 2 groene knikkers, trek er 2 zonder terugleggen. Kans op twee rode?', regels: ['P = \\dfrac{3}{5} \\cdot \\dfrac{2}{4}', '= 0{,}3'] },
    ],
    fouten: ['Kansen van verschillende routes vermenigvuldigen in plaats van optellen.', 'Bij "zonder terugleggen" dezelfde kans blijven gebruiken.', 'Routes vergeten: RRB, RBR en BRR zijn drie routes.'],
    tentamen: 'Vaak "toon aan dat P(X = 2) gelijk is aan …" (3-7 punten) of "bereken de kans dat het spel in precies vier ronden is afgelopen".',
  },
  'kans-kruistabel': {
    idee: `<p>Heb je twee kenmerken tegelijk (bijvoorbeeld ziek of gezond, en een positieve of negatieve test), dan is een <b>kruistabel met aantallen</b> het overzichtelijkst. Neem een handig totaal, zoals 10 000.</p>
      <p class="nb">\\(P(\\text{ziek} \\mid \\text{positief}) = \\dfrac{\\text{ziek en positief}}{\\text{alle positieven}}\\)</p>
      <p>Bij een voorwaardelijke kans weet je al iets. Je deelt dan door het totaal van die groep, niet door alle mensen.</p>`,
    stappen: ['Kies een totaal, bijvoorbeeld 10 000.', 'Vul de randtotalen in met de gegeven percentages.', 'Vul de cellen in; controleer dat rijen en kolommen optellen tot het totaal.', 'Voorwaardelijke kans: deel door het totaal van de groep die je al kent.'],
    voorbeelden: [
      { vraag: '2% gebruikt doping. De test is bij 64% van hen positief en bij 1% van de rest. Kans op doping bij een positieve test?', regels: ['200 \\text{ doping, waarvan } 128 \\text{ positief}', '9800 \\text{ clean, waarvan } 98 \\text{ positief}', 'P = \\dfrac{128}{128 + 98} \\approx 0{,}566'] },
    ],
    fouten: ['Delen door alle 10 000 in plaats van door de groep die je kent.', 'De kans "positief als ziek" verwarren met "ziek als positief".', 'Vergeten de vals positieven mee te tellen.'],
    tentamen: '"Neem de kruistabel over en vul de ontbrekende getallen in" en daarna "bereken de kans dat een sporter die positief test inderdaad doping gebruikte".',
  },
  'kans-binom': {
    idee: `<p>Stel: je gooit tien keer met een dobbelsteen en telt hoe vaak je zes gooit. Elke worp heeft dezelfde kans op een zes, en de worpen hebben geen invloed op elkaar. Het aantal zessen noem je X. Zo'n X heet <b>binomiaal verdeeld</b>.</p>
      <p>Dat werkt altijd als er drie dingen kloppen: je doet iets een <b>vast aantal keer</b> (n), de kans op succes is <b>elke keer hetzelfde</b> (p), en de keren hebben <b>geen invloed op elkaar</b>.</p>
      <p class="nb">\\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n - k}\\)</p>
      <p>Het stuk \\(\\binom{n}{k}\\) telt op hoeveel manieren de k successen over de n keer verdeeld kunnen zijn. Bij "hoogstens" en "minstens" tel je een paar losse kansen op, of je rekent via 1 − P(X = 0). Verder geldt \\(E(X) = np\\) en \\(\\sigma(X) = \\sqrt{np(1-p)}\\).</p>`,
    stappen: ['Check de drie voorwaarden: vast aantal keer, steeds dezelfde kans, geen invloed op elkaar.', 'Schrijf op wat X telt, en wat n, p en k zijn.', 'Precies k keer: gebruik de formule, met nCr voor (n boven k).', 'Hoogstens of minstens: kies de kortste kant, eventueel via 1 − P(X = 0).', 'Gemiddelde of standaardafwijking gevraagd: np en \\(\\sqrt{np(1-p)}\\).'],
    voorbeelden: [
      { vraag: 'De kans dat een zaadje kiemt, is 0,2. Je zaait er 10. Hoe groot is de kans dat er precies 3 kiemen?', regels: ['P(X = 3) = \\binom{10}{3} \\cdot 0{,}2^3 \\cdot 0{,}8^7', '= 120 \\cdot 0{,}008 \\cdot 0{,}2097', '\\approx 0{,}2013'],
        uitleg: ['Je zaait een vast aantal zaadjes, en elk zaadje heeft dezelfde kans. Dat is binomiaal, met \\(n = 10\\) en \\(p = 0{,}2\\). Drie kiemen wel, dus zeven niet.', 'Reken de drie stukken apart uit. \\(\\binom{10}{3} = 120\\) is het aantal manieren om te kiezen welke drie zaadjes kiemen.', 'Vermenigvuldig ze. Rond pas aan het eind af.'] },
      { vraag: 'Hoe groot is de kans dat er minstens 2 kiemen (n = 10, p = 0,2)?', regels: ['1 - P(X = 0) - P(X = 1)', '= 1 - 0{,}8^{10} - 10 \\cdot 0{,}2 \\cdot 0{,}8^9', '\\approx 0{,}6242'],
        uitleg: ['"Minstens 2" zijn veel gevallen: 2, 3, 4, tot en met 10. Sneller is het omgekeerde: alles behalve 0 en 1.', 'Vul de formule twee keer in: één keer voor 0 kiemen, één keer voor 1.', 'Trek beide kansen af van 1, en je hebt je antwoord.'] },
    ],
    fouten: ['Het stuk \\(\\binom{n}{k}\\) vergeten. Dan reken je maar één volgorde uit.', 'Bij "minstens 2" alleen P(X = 0) van 1 aftrekken. Ook P(X = 1) telt niet mee.', 'p en 1 − p omdraaien. De kans op succes hoort bij het aantal keer succes.'],
    tentamen: 'Staat in bijna elk tentamen, vaak twee keer. Bijvoorbeeld "Bereken de kans dat precies 5 van de 10 …", en bij een toets "Bereken de kans dat precies 12 van de 16 …, als de bewering klopt".',
  },
  'kans-verwachting': {
    idee: `<p>De <b>verwachtingswaarde</b> is wat je gemiddeld per keer krijgt als je iets heel vaak doet. Maak eerst een kansverdeling: alle mogelijke uitkomsten met hun kans. Dan:</p>
      <p class="nb">\\(E(X) = \\sum x \\cdot P(X = x)\\)</p>
      <p>Bij een spel is de verwachte winst voor de organisator: inzet min de verwachte uitbetaling.</p>`,
    stappen: ['Zet alle uitkomsten in een tabel met hun kans.', 'Controleer dat de kansen samen 1 zijn.', 'Vermenigvuldig elke uitkomst met zijn kans en tel op.', 'Spel: verwachte winst = inzet − verwachte uitbetaling.'],
    voorbeelden: [
      { vraag: 'Uitbetaling €10 met kans 0,01, €2 met kans 0,25, anders €0. Inzet €1. Verwachte winst organisator?', regels: ['E(\\text{uitbetaling}) = 10 \\cdot 0{,}01 + 2 \\cdot 0{,}25 = 0{,}60', '\\text{winst} = 1 - 0{,}60 = 0{,}40 \\text{ euro per spel}'] },
    ],
    fouten: ['Uitkomsten vergeten (de kans op €0 telt wel mee in "samen 1").', 'Kansen optellen in plaats van uitkomst · kans.', 'Inzet en uitbetaling door elkaar halen bij de winst.'],
    tentamen: '"Maak een kansverdeling en bereken de verwachte uitbetaling per worp", "bereken E(X)" of "hoe groot moet de inzet minimaal zijn".',
  },
  'nv-vuistregels': {
    idee: `<p>Bij een normale verdeling liggen de waarnemingen symmetrisch rond het gemiddelde \\(\\mu\\). De vuistregels:</p>
      <ul><li>tussen \\(\\mu - \\sigma\\) en \\(\\mu + \\sigma\\): 68%</li><li>tussen \\(\\mu - 2\\sigma\\) en \\(\\mu + 2\\sigma\\): 95%</li></ul>
      <p>Door de symmetrie volgen er meer: boven \\(\\mu\\) ligt 50%, tussen \\(\\mu + \\sigma\\) en \\(\\mu + 2\\sigma\\) ligt (95 − 68)/2 = 13,5%, boven \\(\\mu + 2\\sigma\\) ligt 2,5%.</p>`,
    stappen: ['Schrijf de grenzen als μ ± een aantal keer σ.', 'Schets de klokvorm en arceer het gevraagde stuk.', 'Tel de stukjes op: 34% (μ tot μ+σ), 13,5% (σ tot 2σ), 2,5% (boven 2σ).', 'Aantal gevraagd? Vermenigvuldig met het totaal.'],
    voorbeelden: [
      { vraag: 'μ = 76,5 en σ = 2,2. Welk percentage ligt tussen 72,1 en 78,7?', regels: ['72{,}1 = \\mu - 2\\sigma,\\; 78{,}7 = \\mu + \\sigma', '47{,}5\\% + 34\\% = 81{,}5\\%'] },
      { vraag: '2,5% is minder dan 62,6 en 97,5% minder dan 69. Bepaal μ en σ.', regels: ['\\mu = \\dfrac{62{,}6 + 69}{2} = 65{,}8', '4\\sigma = 6{,}4 \\Rightarrow \\sigma = 1{,}6'] },
    ],
    fouten: ['68% gebruiken voor één kant (dat is 34%).', 'Vergeten dat het om een percentage van een aantal gaat (bijvoorbeeld 108 blokjes).', 'Grenzen verkeerd omrekenen naar μ ± kσ.'],
    tentamen: '"Gebruik de vuistregels om het percentage … te bepalen" of "hoeveel van de 108 blokjes …". Soms omgekeerd: μ en σ uit de 2,5%- en 97,5%-grens.',
  },
  'nv-figuur': {
    idee: `<p>Op het tentamen krijg je bij de normale verdeling een <b>figuur met oppervlakten</b>, zoals \\(P(\\mu + \\tfrac12\\sigma < X < \\mu + \\sigma) = 0{,}150\\). Daarmee en met de symmetrie reken je elke kans uit.</p>
      <p class="nb">Totaal 1, links en rechts van μ elk 0,5, en de figuur is gespiegeld rond μ.</p>`,
    stappen: ['Schrijf de grenzen als μ + een aantal keer σ (bijvoorbeeld μ − ½σ).', 'Arceer het gevraagde stuk in je schets.', 'Bouw het op uit de stukjes van de figuur, gebruik de symmetrie.', 'Percentage of aantal gevraagd? Omrekenen.'],
    voorbeelden: [
      { vraag: 'μ = 450, σ = 2. Kans op een inhoud tussen 448 en 451? (Figuur: tussen μ en μ + ½σ ligt 0,191, tussen μ en μ + σ ligt 0,341.)', regels: ['448 = \\mu - \\sigma,\\; 451 = \\mu + \\tfrac12\\sigma', 'P = 0{,}341 + 0{,}191 = 0{,}532'] },
    ],
    fouten: ['Vergeten dat de figuur maar één kant laat zien.', 'Een grens verkeerd uitdrukken in σ (bijvoorbeeld 1,5σ in plaats van ½σ).', 'Kans en percentage door elkaar halen.'],
    tentamen: 'Vaste eerste deelvraag van de normale-verdelingsopgave: "Gebruik de figuur om het percentage … te berekenen dat tussen … en … ligt" (4 punten).',
  },
  'nv-som': {
    idee: `<p>Tel je onafhankelijke toevalsvariabelen op (het gewicht van 36 peren plus het kistje), dan tellen de <b>gemiddelden op</b> en de <b>varianties op</b>:</p>
      <p class="nb">\\(\\mu_S = \\mu_1 + \\mu_2\\) en \\(\\sigma_S = \\sqrt{\\sigma_1^2 + \\sigma_2^2}\\)</p>
      <p>Bij n keer hetzelfde (n peren): \\(\\mu = n \\cdot \\mu_1\\) en \\(\\sigma = \\sqrt{n} \\cdot \\sigma_1\\), de √n-wet. Voor het gemiddelde van n stuks: \\(\\sigma = \\sigma_1 / \\sqrt{n}\\).</p>`,
    stappen: ['Bepaal wat er opgeteld wordt (n stuks + verpakking?).', 'Gemiddelde: tel de gemiddelden op (n · μ voor n stuks).', 'Standaardafwijking: n stuks geeft √n · σ; tel dan kwadraten op en neem de wortel.', 'Verschil (leeg = vol − inhoud)? De varianties tellen óók op.'],
    voorbeelden: [
      { vraag: '36 peren (μ = 190, σ = 7) in een kistje (μ = 500, σ = 20). Gemiddelde en σ van het totaal?', regels: ['\\mu = 36 \\cdot 190 + 500 = 7340', '\\sigma_{peren} = \\sqrt{36} \\cdot 7 = 42', '\\sigma = \\sqrt{42^2 + 20^2} \\approx 46{,}5'] },
    ],
    fouten: ['De standaardafwijkingen gewoon optellen.', 'n · σ in plaats van √n · σ.', 'Bij een verschil de varianties aftrekken.'],
    tentamen: '"Bereken het gemiddelde en de standaardafwijking van het totale gewicht" (3-5 punten) en daarna vaak een kans met de figuur.',
  },
  'nv-vergelijk': {
    idee: `<p>Twee normale verdelingen vergelijk je door de grenzen in elk van beide uit te drukken in hun eigen σ. De kans hangt alleen af van <b>hoeveel σ</b> een grens van het gemiddelde ligt.</p>
      <p class="nb">\\(z = \\dfrac{\\text{grens} - \\mu}{\\sigma}\\): hoe groter z, hoe kleiner de kans erboven.</p>`,
    stappen: ['Bereken voor elke verdeling hoeveel σ de grens van μ ligt.', 'Vergelijk die aantallen (of de kansen uit de figuur).', 'Trek een conclusie in de context, met een berekening of redenering.'],
    voorbeelden: [
      { vraag: 'A: μ = 60, σ = 12. B: μ = 62, σ = 8. Waar is het percentage onder 75 het hoogst?', regels: ['A: 75 = 60 + 1{,}25\\sigma', 'B: 75 = 62 + 1{,}625\\sigma', '\\text{B ligt verder van μ: daar is het percentage onder 75 hoger.}'] },
    ],
    fouten: ['Alleen naar de gemiddelden kijken en de spreiding vergeten.', 'Geen berekening of redenering bij het antwoord.'],
    tentamen: '"Is het percentage bij … hoger of lager dan bij …? Licht uw antwoord toe met een berekening" (3-4 punten).',
  },
  'nv-binom': {
    idee: `<p>Soms heb je eerst een normale verdeling nodig om een kans p te vinden, en gebruik je die p daarna <b>binomiaal</b>: "de kans dat precies 3 van de 6 blikjes minder dan 250 ml bevatten".</p>
      <p class="nb">Stap 1: p uit de normale verdeling (vaak 0,5 door symmetrie). Stap 2: \\(P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}\\).</p>`,
    stappen: ['Bepaal de kans p per stuk met de normale verdeling (figuur of symmetrie).', 'Herken het binomiale deel: n stuks, tel er k.', 'Bereken de binomiale kans.'],
    voorbeelden: [
      { vraag: 'μ = 250 ml. Kans dat precies 3 van 6 blikjes minder dan 250 ml bevatten?', regels: ['p = P(X < 250) = 0{,}5', 'P = \\binom{6}{3} \\cdot 0{,}5^6 = \\dfrac{20}{64} = 0{,}3125'] },
    ],
    fouten: ['Direct de normale kans geven en het binomiale deel vergeten.', 'Bij p = 0,5 de binomiaalcoëfficiënt vergeten.'],
    tentamen: 'Middenin een normale-verdelingsopgave: "bereken de kans dat precies … van de … meer dan … wegen".',
  },
  'toets-hyp': {
    idee: `<p>Bij een toets wil je weten of een bewering (de claim) nog klopt. De <b>nulhypothese H₀</b> is altijd de claim, met een =-teken. De <b>alternatieve hypothese H₁</b> is wat je vermoedt: kleiner (linkszijdig), groter (rechtszijdig) of anders (tweezijdig).</p>
      <p class="nb">H₀: μ = 190 &nbsp;&nbsp; H₁: μ &lt; 190</p>
      <p>Toets je een kans (een proportie), dan gebruik je p in plaats van μ.</p>`,
    stappen: ['Zoek de claim: welk getal wordt beweerd? Dat gaat in H₀ met =.', 'Gemiddelde (μ) of kans (p)?', 'Lees welke kant het vermoeden op gaat: kleiner, groter of "anders/klopt het nog".', 'Schrijf H₀ en H₁ op.'],
    voorbeelden: [
      { vraag: 'Een fabriek claimt 450 ml per fles. De keuring vermoedt minder.', regels: ['H_0: \\mu = 450', 'H_1: \\mu < 450'] },
      { vraag: 'De kans op een 1 met deze dobbelsteen lijkt groter dan 1/6.', regels: ['H_0: p = \\tfrac16', 'H_1: p > \\tfrac16'] },
    ],
    fouten: ['Het vermoeden in H₀ zetten.', '≤ of ≥ in H₀ gebruiken in plaats van =.', 'μ gebruiken bij een kans, of p bij een gemiddelde.'],
    tentamen: 'In elk tentamen, vaak twee keer: "Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure" (1-2 punten).',
  },
  'toets-param': {
    idee: `<p>De <b>toetsingsgrootheid</b> is wat je in de steekproef meet. Bij een gemiddelde van n stuks is dat het steekproefgemiddelde, en dat is normaal verdeeld met</p>
      <p class="nb">\\(\\mu = \\mu_0\\) (uit H₀) en \\(\\sigma = \\dfrac{\\sigma_1}{\\sqrt{n}}\\)</p>
      <p>Bij een aantal successen (binomiaal) is \\(E = np_0\\) en \\(\\sigma = \\sqrt{np_0(1 - p_0)}\\).</p>`,
    stappen: ['Wat is de toetsingsgrootheid: een gemiddelde of een aantal?', 'Gemiddelde: μ uit H₀, σ gedeeld door √n.', 'Aantal: np₀ en √(np₀(1 − p₀)).'],
    voorbeelden: [
      { vraag: 'H₀: μ = 5,8, σ = 0,3 per blokje, steekproef van 25. Parameters van de toetsingsgrootheid?', regels: ['\\mu = 5{,}8', '\\sigma = \\dfrac{0{,}3}{\\sqrt{25}} = 0{,}06'] },
    ],
    fouten: ['σ niet delen door √n.', 'Het steekproefgemiddelde als μ nemen in plaats van de waarde uit H₀.'],
    tentamen: '"Bereken de parameters μ en σ van de toetsingsgrootheid die is gebruikt om deze overschrijdingskans te berekenen" (3-4 punten).',
  },
  'toets-conclusie': {
    idee: `<p>De <b>overschrijdingskans</b> is de kans op een uitkomst die minstens zo ver van H₀ af ligt als wat je vond, als H₀ waar is. Is die kans kleiner dan het significantieniveau α, dan is je uitkomst te uitzonderlijk: je <b>verwerpt H₀</b>.</p>
      <p class="nb">overschrijdingskans &lt; α (bij tweezijdig: &lt; ½α) → H₀ verwerpen</p>
      <p>Let op: P(X = 12) is géén overschrijdingskans. Je hebt P(X ≥ 12) of P(X ≤ 12) nodig.</p>`,
    stappen: ['Bereken (of lees) de overschrijdingskans, in de richting van H₁.', 'Vergelijk met α; tweezijdig: met ½α.', 'Kleiner: H₀ verwerpen. Niet kleiner: H₀ niet verwerpen.', 'Schrijf de conclusie in de context.'],
    voorbeelden: [
      { vraag: 'H₀: μ = 450, H₁: μ ≠ 450, α = 0,05, n = 25, σ = 2. Gemiddelde 450,7. Conclusie?', regels: ['\\sigma_{\\bar x} = 2 / 5 = 0{,}4', 'z = \\dfrac{450{,}7 - 450}{0{,}4} = 1{,}75', 'P(\\bar x \\ge 450{,}7) \\approx 0{,}040 > 0{,}025', '\\text{H}_0 \\text{ niet verwerpen: de inhoud kan 450 ml zijn.}'] },
    ],
    fouten: ['Bij een tweezijdige toets met α vergelijken in plaats van ½α.', 'Een kans P(X = k) als overschrijdingskans gebruiken.', 'Zeggen dat H₀ "bewezen" is als je niet verwerpt.'],
    tentamen: 'In elk tentamen: "Wat is de conclusie van deze toetsingsprocedure als het gemiddelde … is?" (5-6 punten, zelf rekenen) of met een gegeven overschrijdingskans (2 punten).',
  },
});

Object.assign(NASLAG, {
  'sin-abcd': {
    idee: `<p>Een periodiek verschijnsel (eb en vloed, een reuzenrad, de temperatuur over een dag) beschrijf je met</p>
      <p class="nb">\\(y = a + b \\sin(c(t - d))\\)</p>
      <ul><li><b>a</b> evenwichtsstand: (max + min) / 2</li><li><b>b</b> amplitude: (max − min) / 2</li><li><b>c</b> = 2π / periode</li><li><b>d</b> beginpunt: een moment waarop de grafiek stijgend door de evenwichtsstand gaat</li></ul>`,
    stappen: ['Lees het maximum en minimum af (of haal ze uit de tekst).', 'a = (max + min) / 2 en b = (max − min) / 2.', 'Bepaal de periode en reken c = 2π / periode.', 'd: een moment waarop de grafiek stijgend door a gaat. Ligt het minimum op t₀, dan is d = t₀ + ¼·periode.'],
    voorbeelden: [
      { vraag: 'Minimum 0,4 op t = 0, maximum 7,0 op t = 6 (maanden). Bepaal a, b, c en d.', regels: ['a = \\dfrac{7{,}0 + 0{,}4}{2} = 3{,}7', 'b = \\dfrac{7{,}0 - 0{,}4}{2} = 3{,}3', '\\text{periode } 12 \\Rightarrow c = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}', 'd = 0 + 3 = 3'] },
    ],
    fouten: ['Voor b het verschil max − min nemen zonder te delen door 2.', 'c gelijk stellen aan de periode in plaats van 2π / periode.', 'd bij het maximum leggen (daar gaat de grafiek niet stijgend door a).'],
    tentamen: 'In elk tentamen: "Bepaal met behulp van de figuur waarden van a, b, c en d" (4-6 punten), soms uit een beschrijving zonder figuur, of "verklaar de factor 0,017214" (2π / 365).',
  },
  'sin-minmax': {
    idee: `<p>Uit de formule \\(y = a + b\\sin(c(t - d))\\) lees je direct af:</p>
      <ul><li>maximum = a + |b| en minimum = a − |b|</li><li>periode = 2π / c</li><li>evenwichtsstand = a (ook het gemiddelde over een hele periode)</li></ul>
      <p>Dat laatste is handig: het totaal over een hele periode is evenwichtsstand × lengte.</p>`,
    stappen: ['Zoek a, b en c in de formule.', 'Maximum a + b, minimum a − b.', 'Periode = 2π / c; let op de eenheid (uren, minuten).', 'Frequentie (hoe vaak per seconde) = 1 / periode.'],
    voorbeelden: [
      { vraag: 'H = 4 + 3,5 sin(0,5t). Geef het minimum, het maximum en de periode.', regels: ['\\max = 4 + 3{,}5 = 7{,}5', '\\min = 4 - 3{,}5 = 0{,}5', '\\text{periode} = \\dfrac{2\\pi}{0{,}5} \\approx 12{,}57 \\text{ uur}'] },
    ],
    fouten: ['De periode gelijk stellen aan c.', 'Bij een minteken voor b (−18 sin…) het maximum en minimum omdraaien.', 'Uren en minuten door elkaar halen.'],
    tentamen: '"Wat is de minimale en de maximale waterstand?" (2 punten), "laat met een berekening zien dat de periode 754 minuten is" of "bereken algebraïsch de periode".',
  },
  'sin-tijdstip': {
    idee: `<p>Wanneer heeft een sinusoïde een bepaalde waarde? Als je één tijdstip al kent, gebruik je de <b>symmetrie</b> en de <b>periode</b>:</p>
      <ul><li>de grafiek is symmetrisch rond elke top: een tijdstip vóór de top heeft een spiegelbeeld erna;</li><li>na een hele periode herhaalt alles zich.</li></ul>
      <p>Algebraïsch: zet de sinus alleen, \\(\\sin(\\ldots) = s\\), en gebruik dat \\(\\sin(\\alpha) = \\sin(\\pi - \\alpha)\\).</p>`,
    stappen: ['Bekend tijdstip gegeven? Bepaal de afstand tot de dichtstbijzijnde top.', 'Spiegel rond die top: dat geeft het tweede tijdstip.', 'Tel er hele periodes bij op voor de volgende tijdstippen.', 'Zelf oplossen: sin alleen, α = sin⁻¹(s) en π − α, dan t uitrekenen.'],
    voorbeelden: [
      { vraag: 'D = 13,5 + 4 sin((π/3)(t + 2)), en op t = 0,5 is D = 15,5. Geef de eerste drie tijdstippen na t = 0,5 met D = 15,5.', regels: ['\\text{periode} = \\dfrac{2\\pi}{\\pi/3} = 6', '\\text{top: } \\tfrac{\\pi}{3}(t + 2) = \\tfrac{\\pi}{2} \\Rightarrow t = -0{,}5', '\\text{0,5 ligt 1 na de top, het spiegelbeeld ligt 1 ervoor: } t = -1{,}5', '\\text{plus een periode: } t = 4{,}5,\\; 6{,}5 \\text{ en } 10{,}5'] },
    ],
    fouten: ['Alleen de oplossing van de rekenmachine (sin⁻¹) geven en de tweede vergeten.', 'Een halve periode optellen in plaats van spiegelen.', 'Tijd omrekenen vergeten (uur en minuten).'],
    tentamen: '"Bereken algebraïsch de eerste drie tijdstippen na t = 0 waarop …", "de andere tijdstippen op 2 augustus" of "gedurende hoeveel minuten is de intensiteit hoger dan 2700" (4-5 punten).',
  },
  'sin-top': {
    idee: `<p>Een sinus \\(\\sin(u)\\) is maximaal als \\(u = \\tfrac12\\pi\\) (plus hele rondes \\(2\\pi\\)) en minimaal als \\(u = 1\\tfrac12\\pi\\). Voor \\(y = a + b\\sin(c(t - d))\\) met b &gt; 0:</p>
      <p class="nb">maximum als \\(c(t - d) = \\tfrac12\\pi + k \\cdot 2\\pi\\)</p>
      <p>De toppen liggen dus steeds een hele periode uit elkaar, en het minimum ligt een halve periode na het maximum.</p>`,
    stappen: ['Stel het stuk binnen de sinus gelijk aan ½π (maximum) of 1½π (minimum).', 'Los t op.', 'Tel er hele periodes bij op voor de volgende toppen.', 'Staat er een minteken voor b? Dan zijn maximum en minimum omgedraaid.'],
    voorbeelden: [
      { vraag: 'H = 100 + 30 sin(½(t − ⅓π)). Eerste drie tijdstippen na t = 0 met een maximum?', regels: ['\\tfrac12(t - \\tfrac13\\pi) = \\tfrac12\\pi', 't = \\pi + \\tfrac13\\pi \\approx 4{,}19', '\\text{periode } 4\\pi \\approx 12{,}57: \\; t \\approx 16{,}76 \\text{ en } 29{,}32'] },
    ],
    fouten: ['De top zoeken waar het stuk binnen de sinus 0 is (dat is de evenwichtsstand).', 'Het minteken voor b over het hoofd zien.', 'Een halve periode optellen voor de volgende top.'],
    tentamen: '"Bereken algebraïsch de eerste drie tijdstippen na t = 0 waarop … maximaal is" of "het tijdstip waarop de temperatuur iedere dag maximaal is" (3-5 punten).',
  },
  'groei-factor': {
    idee: `<p>Bij exponentiële groei wordt een hoeveelheid elke tijdseenheid met dezelfde <b>groeifactor g</b> vermenigvuldigd. Een groei van p% per jaar betekent g = 1 + p/100.</p>
      <p class="nb">\\(N = b \\cdot g^t\\), groeifactor per k jaar = \\(g^k\\), per maand = \\(g^{1/12}\\)</p>
      <p>Van twee waarden naar een groeifactor: \\(g^{\\Delta t} = \\dfrac{\\text{eind}}{\\text{begin}}\\).</p>`,
    stappen: ['Percentage naar factor: 1 + p/100 (afname: 1 − p/100).', 'Andere tijdseenheid? Neem de macht: per 10 jaar g¹⁰, per maand g^(1/12).', 'Uit twee waarden: deel eind door begin en neem de macht 1/(aantal perioden).', 'Terug naar een percentage: (g − 1) · 100%.'],
    voorbeelden: [
      { vraag: 'Een groei van 1% per week. Met hoeveel procent per jaar (52 weken)?', regels: ['g_{jaar} = 1{,}01^{52} \\approx 1{,}678', '\\text{groei } 67{,}8\\% \\text{ per jaar}'] },
      { vraag: 'Van 2 naar 15 in 11 jaar. Groeipercentage per jaar?', regels: ['g^{11} = 7{,}5', 'g = 7{,}5^{1/11} \\approx 1{,}201', '\\text{ongeveer } 20{,}1\\% \\text{ per jaar}'] },
    ],
    fouten: ['Percentages vermenigvuldigen met het aantal perioden (1% · 52) in plaats van de factor tot de macht.', 'Bij een afname 1 + p/100 nemen.', 'Het verschil delen in plaats van de verhouding.'],
    tentamen: '"Met hoeveel procent per jaar …", "bereken algebraïsch het aantal op 1 januari 2022 bij exponentiële groei tussen 2020 en 2025".',
  },
  'groei-verdubbel': {
    idee: `<p>De <b>verdubbelingstijd</b> is hoe lang het duurt tot een hoeveelheid twee keer zo groot is. Bij exponentiële groei is dat altijd even lang, ongeacht waar je begint.</p>
      <p class="nb">\\(g^T = 2 \\Rightarrow T = \\dfrac{\\log 2}{\\log g}\\)</p>
      <p>Halveringstijd net zo, met \\(g^T = \\tfrac12\\).</p>`,
    stappen: ['Bepaal de groeifactor g per tijdseenheid.', 'Stel g^T = 2 (of ½).', 'T = log(2) / log(g).', 'Reken om naar de gevraagde eenheid (dagen, maanden, minuten).'],
    voorbeelden: [
      { vraag: 'Een groei van 4% per jaar. Verdubbelingstijd in maanden?', regels: ['1{,}04^T = 2', 'T = \\dfrac{\\log 2}{\\log 1{,}04} \\approx 17{,}67 \\text{ jaar}', '\\approx 212 \\text{ maanden}'] },
    ],
    fouten: ['70 / p als exact antwoord geven (dat is maar een vuistregel).', 'Vergeten om te rekenen naar de gevraagde eenheid.', 'De groeifactor per week gebruiken terwijl het antwoord in dagen moet.'],
    tentamen: '"Bereken algebraïsch de tijd waarin het aantal verdubbelt. Geef je antwoord in hele minuten / maanden" (4-5 punten).',
  },
  'groei-tijdstip': {
    idee: `<p>Wanneer bereikt een groeiformule een bepaalde waarde? Werk de formule om tot <b>één macht of e-macht alleen</b> en gebruik dan de logaritme.</p>
      <p class="nb">\\(e^{u} = a \\Rightarrow u = \\ln a\\) &nbsp;&nbsp; \\(g^t = a \\Rightarrow t = \\dfrac{\\log a}{\\log g}\\)</p>
      <p>Bij een breuk als \\(N = \\dfrac{200}{1 + 4e^{-0{,}15t}}\\) haal je eerst de noemer weg en zet je de e-macht alleen.</p>`,
    stappen: ['Vul de gevraagde waarde in voor N.', 'Werk stap voor stap terug: breuk weg, getallen ervoor/erachter weg, tot de e-macht alleen staat.', 'Neem ln (of log) van beide kanten.', 'Los t op en reken om naar het gevraagde (jaar en maand, minuten).'],
    voorbeelden: [
      { vraag: 'Wanneer is \\(N = \\dfrac{200}{1 + 4e^{-0{,}15t}}\\) gelijk aan 100?', regels: ['1 + 4e^{-0{,}15t} = 2', 'e^{-0{,}15t} = 0{,}25', '-0{,}15t = \\ln 0{,}25', 't \\approx 9{,}24 \\text{ jaar}'] },
      { vraag: 'Wanneer is \\(T = 4(5 - 3e^{-0{,}5t}) = 16\\)?', regels: ['5 - 3e^{-0{,}5t} = 4', 'e^{-0{,}5t} = \\tfrac13', 't = -2\\ln\\tfrac13 \\approx 2{,}20 \\text{ uur}'] },
    ],
    fouten: ['De volgorde van terugwerken omdraaien (eerst de ln nemen van een som).', '\\(\\ln(a + b)\\) splitsen als \\(\\ln a + \\ln b\\).', 'Jaar en maand verkeerd omrekenen: 9,24 jaar na 2021 is in april 2030.'],
    tentamen: 'Na optimaliseren de meest gevraagde vaardigheid: "Bereken algebraïsch het tijdstip (jaar en maand) waarop …" (5-6 punten), bij begrensde en logistische groei.',
  },
  'groei-model': {
    idee: `<p>Is groei <b>lineair</b> (elke stap er hetzelfde bij) of <b>exponentieel</b> (elke stap keer hetzelfde)? Kijk naar de verschillen en de verhoudingen:</p>
      <ul><li>gelijke stappen in de tijd, gelijke toename: lineair</li><li>gelijke stappen in de tijd, gelijke factor: exponentieel</li></ul>
      <p>Een exponentieel model door twee punten: bereken de factor per tijdseenheid en daarmee de beginwaarde.</p>`,
    stappen: ['Kijk of de tijdstappen even groot zijn.', 'Bereken de toenames (lineair) en de factoren (exponentieel).', 'Gelijke toename: lineair. Gelijke factor: exponentieel. Geen van beide? Zeg dat.', 'Model opstellen: factor per tijdseenheid, dan de beginwaarde.'],
    voorbeelden: [
      { vraag: '45 otters in 2010, 60 in 2015, 80 in 2020. Lineair of exponentieel?', regels: ['\\text{toenames: } 15 \\text{ en } 20 \\text{ (niet gelijk)}', '\\text{factoren: } \\dfrac{60}{45} \\approx 1{,}333,\\; \\dfrac{80}{60} \\approx 1{,}333', '\\text{gelijke factor: exponentieel}'] },
      { vraag: 'Exponentieel: 576 op t = 0 en 720 op t = 1. Geef \\(W = a \\cdot e^{bt}\\).', regels: ['a = 576', 'e^{b} = \\dfrac{720}{576} = 1{,}25', 'b = \\ln 1{,}25 \\approx 0{,}223'] },
    ],
    fouten: ['Alleen naar twee getallen kijken: je hebt er minstens drie nodig om te beslissen.', 'Toenames vergelijken als de tijdstappen ongelijk zijn.', 'Bij "een percentage" vergeten dat het niet boven 100% kan (model kan niet blijven gelden).'],
    tentamen: '"Wat voor groeimodel past het best bij deze data? Verklaar uw antwoord" (3-4 punten), "onderzoek of dit verband lineair of exponentieel kan zijn" of "bereken a en b".',
  },
  'groei-grens': {
    idee: `<p>Bij begrensde of logistische groei nadert de hoeveelheid een <b>grenswaarde</b>. Op den duur (t heel groot) wordt een e-macht met een negatieve exponent 0:</p>
      <p class="nb">\\(e^{-0{,}2t} \\to 0\\) als \\(t \\to \\infty\\)</p>
      <p>Vul dus 0 in voor de e-macht en reken uit wat er overblijft.</p>`,
    stappen: ['Zoek de e-macht (of macht) met een negatieve exponent.', 'Op den duur wordt die 0.', 'Vul 0 in en reken de rest uit.', 'Let op de eenheid: duizenden, procenten.'],
    voorbeelden: [
      { vraag: 'Grenswaarde van \\(N = \\dfrac{250\\,000}{4 + 21e^{-t}}\\)?', regels: ['e^{-t} \\to 0', 'N \\to \\dfrac{250\\,000}{4} = 62\\,500'] },
      { vraag: 'Grenswaarde van \\(T = 4(5 - 3e^{-0{,}5t})\\)?', regels: ['T \\to 4 \\cdot 5 = 20'] },
    ],
    fouten: ['t = 0 invullen in plaats van t heel groot.', 'De e-macht 1 maken in plaats van 0.', 'Vergeten dat de formule in duizenden is.'],
    tentamen: 'Vaak de laatste deelvraag (2 punten): "Hoe groot zal … op den duur worden?" of "bereken het maximale aantal volgens deze formule".',
  },
  'groei-snelheid': {
    idee: `<p>De <b>groeisnelheid</b> op een moment is de afgeleide van de groeiformule op dat moment: hoeveel er per tijdseenheid bij komt.</p>
      <p class="nb">\\((e^{kt})' = k \\cdot e^{kt}\\) &nbsp;&nbsp; \\((g^t)' = g^t \\cdot \\ln g\\)</p>
      <p>De eenheid is "eenheid van de formule per tijdseenheid", bijvoorbeeld kg/m³ per jaar.</p>`,
    stappen: ['Bepaal de afgeleide (kettingregel bij \\(e^{kt}\\), soms product- of quotiëntregel).', 'Vul het gegeven tijdstip in.', 'Geef het antwoord met eenheid; een negatief getal is een afname.'],
    voorbeelden: [
      { vraag: 'Groeisnelheid van \\(T = 4(5 - 3e^{-0{,}5t})\\) op t = 1?', regels: ["T' = 4 \\cdot (-3) \\cdot (-0{,}5)e^{-0{,}5t} = 6e^{-0{,}5t}", "T'(1) = 6e^{-0{,}5} \\approx 3{,}64 \\;°\\text{C per uur}"] },
    ],
    fouten: ['De factor k uit de exponent vergeten.', 'Het verschil over een heel jaar uitrekenen in plaats van de afgeleide.', 'De eenheid vergeten.'],
    tentamen: '"Bereken algebraïsch de snelheid in … per jaar waarmee … afnam op t = 2" of "bereken de groeisnelheid op t = 1 (groeisnelheid = afgeleide)" (3-5 punten).',
  },
  'groei-rij': {
    idee: `<p>Groei per stap kun je ook als <b>rij</b> zien. Elke stap hetzelfde erbij: rekenkundig. Elke stap keer hetzelfde: meetkundig. Vaak wordt het <b>totaal</b> gevraagd: dan gebruik je een somformule.</p>
      <ul><li>rekenkundig: \\(S = \\tfrac{n}{2}(u_1 + u_n)\\)</li><li>meetkundig: \\(S = u_1 \\cdot \\dfrac{r^n - 1}{r - 1}\\)</li></ul>`,
    stappen: ['Rekenkundig of meetkundig? Kijk naar de verschillen of de verhoudingen.', 'Bepaal de eerste term, het verschil of de reden, en het aantal termen.', 'Gebruik de directe formule voor één term, of de somformule voor het totaal.', 'Recursief naar direct: \\(u_n = u_1 + (n - 1)v\\) of \\(u_n = u_1 \\cdot r^{n-1}\\).'],
    voorbeelden: [
      { vraag: 'Week 1: 10 000 verkocht, daarna elke week 1% meer. Totaal in 52 weken?', regels: ['r = 1{,}01,\\; u_1 = 10\\,000,\\; n = 52', 'S = 10\\,000 \\cdot \\dfrac{1{,}01^{52} - 1}{0{,}01}', 'S \\approx 677\\,700'] },
      { vraag: 'a(n + 1) = a(n) + 4 met a(1) = 1. Geef de directe formule.', regels: ['a(n) = 1 + (n - 1) \\cdot 4', 'a(n) = 4n - 3'] },
    ],
    fouten: ['Het aantal termen fout tellen (52 weken is n = 52).', 'De somformule voor rekenkundig gebruiken bij een meetkundige rij.', 'Bij een lening de rente over de hele schuld nemen in plaats van over de restschuld.'],
    tentamen: '"Bereken, zonder elke maand apart uit te rekenen, het totale bedrag …", "laat zien hoe de directe formule volgt uit de recursieve" of een rentetabel aanvullen.',
  },
});
