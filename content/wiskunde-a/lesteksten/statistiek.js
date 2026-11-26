/*
 * Lesteksten (route Leren): normale verdeling en hypothesetoetsen. Velden en opbouw: zie voorbeeld.js en STIJLGIDS.md 8.0.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'nv-vuistregels': {
    intro: String.raw`<p>Meet je de lengte van heel veel volwassen mannen, dan zie je een vast patroon. De meeste mannen zitten dicht bij het gemiddelde. Hoe verder je van het gemiddelde af gaat, hoe minder mannen je tegenkomt. Teken je dat, dan krijg je een grafiek in de vorm van een klok. Zo'n verdeling heet een <b>normale verdeling</b>.</p>
      <p>Je komt hem tegen bij dingen die je <b>meet</b>: lengte, gewicht, de inhoud van een fles, de tijd van een rit. Twee getallen bepalen hoe de klok eruitziet:</p>
      <ul><li>\(\mu\) (spreek uit: mu) is het <b>gemiddelde</b>. Daar ligt de top van de klok, precies in het midden.</li>
        <li>\(\sigma\) (spreek uit: sigma) is de <b>standaardafwijking</b>. Die zegt hoe breed de klok is: hoe ver de metingen gewoonlijk van het gemiddelde af liggen.</li></ul>
      <p>Voor elke normale verdeling gelden twee <b>vuistregels</b>:</p>
      <ul><li>tussen \(\mu - \sigma\) en \(\mu + \sigma\) ligt ongeveer \(68\%\) van alle metingen;</li>
        <li>tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\) ligt ongeveer \(95\%\).</li></ul>
      <p>Een voorbeeld: de lengte van mannen heeft \(\mu = 180\) cm en \(\sigma = 10\) cm. Dan is \(68\%\) van de mannen tussen \(170\) en \(190\) cm lang, en \(95\%\) tussen \(160\) en \(200\) cm.</p>`,
    herken: String.raw`Er staat "gebruik de vuistregels", of de grenzen in de vraag liggen precies \(1\) of \(2\) keer \(\sigma\) van het gemiddelde af.`,
    idee: String.raw`<p>Met alleen \(68\%\) en \(95\%\) kom je niet ver. De truc is: knip de klok in <b>zes losse stukjes</b>. De klok is symmetrisch, dus links en rechts van \(\mu\) zijn de stukjes even groot.</p>
      <ul><li>Van \(\mu\) tot \(\mu + \sigma\): de helft van \(68\%\), dus \(34\%\).</li>
        <li>Van \(\mu + \sigma\) tot \(\mu + 2\sigma\): de helft van \(95\% - 68\% = 27\%\), dus \(13{,}5\%\).</li>
        <li>Boven \(\mu + 2\sigma\): de helft van \(100\% - 95\% = 5\%\), dus \(2{,}5\%\).</li></ul>
      <p class="nb">\(2{,}5 \quad 13{,}5 \quad 34 \quad 34 \quad 13{,}5 \quad 2{,}5\)</p>
      <p>Elk gevraagd percentage bouw je op uit deze stukjes.</p>`,
    voorbeeldVraag: String.raw`\(\mu = 76{,}5\) en \(\sigma = 2{,}2\). Welk percentage ligt tussen \(72{,}1\) en \(78{,}7\)?`,
    voorbeeldUitleg: [
      String.raw`Kijk eerst hoe ver elke grens van het gemiddelde af ligt. \(76{,}5 - 72{,}1 = 4{,}4\), dat is \(2\) keer \(\sigma\). En \(78{,}7 - 76{,}5 = 2{,}2\), dat is precies één keer \(\sigma\).`,
      String.raw`Tel nu de stukjes op. Van \(\mu - 2\sigma\) tot \(\mu\) is \(13{,}5\% + 34\% = 47{,}5\%\). Van \(\mu\) tot \(\mu + \sigma\) komt er nog \(34\%\) bij.`,
    ],
    stappen: [
      String.raw`Schrijf elke grens als \(\mu\) plus of min een aantal keer \(\sigma\). Reken daarvoor uit hoe ver de grens van \(\mu\) af ligt, en deel door \(\sigma\).`,
      String.raw`Maak een schets van de klok met de stukjes \(2{,}5\), \(13{,}5\), \(34\), \(34\), \(13{,}5\) en \(2{,}5\) procent. Zo zie je meteen welke stukjes je nodig hebt.`,
      String.raw`Arceer het gevraagde gebied en tel de stukjes daarin op. Boven of onder \(\mu\) ligt telkens precies \(50\%\), dat scheelt soms rekenwerk.`,
      String.raw`Wordt er naar een aantal gevraagd? Reken dan het percentage van het totaal uit, bijvoorbeeld \(81{,}5\%\) van \(200\) is \(163\).`,
      String.raw`Krijg je juist de grenzen en moet je \(\mu\) en \(\sigma\) vinden? Het midden tussen de \(2{,}5\%\)-grens en de \(97{,}5\%\)-grens is \(\mu\), en de afstand tussen die twee is \(4\sigma\).`,
    ],
    valkuil: String.raw`Voor één kant van de klok \(68\%\) nemen. Die \(68\%\) gaat over beide kanten samen, van \(\mu - \sigma\) tot \(\mu + \sigma\). Aan één kant ligt maar \(34\%\).`,
  },

  'nv-figuur': {
    intro: String.raw`<p>De vuistregels werken alleen als een grens precies \(1\) of \(2\) keer \(\sigma\) van het gemiddelde af ligt. Op het tentamen ligt een grens vaak ergens anders, bijvoorbeeld op een halve \(\sigma\). Daarom krijg je bij de normale verdeling een <b>figuur</b>: een klok waarin bij een paar stukken staat hoe groot ze zijn.</p>
      <p>Zo'n figuur lees je zo:</p>
      <ul><li>De oppervlakte onder de klok is een <b>kans</b>. De hele klok samen is \(1\), dus \(100\%\).</li>
        <li>Op de as staan geen gewone getallen, maar stappen van \(\sigma\): \(\mu + \tfrac12\sigma\) betekent een halve standaardafwijking boven het gemiddelde.</li>
        <li>Bij een stuk staat een kans, bijvoorbeeld: tussen \(\mu\) en \(\mu + \tfrac12\sigma\) ligt \(0{,}191\).</li></ul>
      <p>Je eerste klus is dus altijd: de grenzen uit de vraag omzetten naar zulke \(\sigma\)-stappen. Een voorbeeld: flessen bevatten gemiddeld \(\mu = 450\) ml, met \(\sigma = 2\) ml. Een fles met \(451\) ml zit \(1\) ml boven het gemiddelde. Dat is een halve \(\sigma\), dus \(451 = \mu + \tfrac12\sigma\).</p>`,
    herken: String.raw`Bij de vraag staat een klokvorm met kansen erin, en er staat "gebruik de figuur". Vaak is dat de eerste vraag van de opgave over de normale verdeling.`,
    idee: String.raw`<p>De figuur geeft maar een paar stukken, en meestal alleen aan één kant. De rest puzzel je erbij met twee trucs:</p>
      <ul><li><b>Spiegelen.</b> De klok is symmetrisch. Tussen \(\mu - \tfrac12\sigma\) en \(\mu\) ligt dus net zoveel als tussen \(\mu\) en \(\mu + \tfrac12\sigma\).</li>
        <li><b>Aanvullen tot de helft.</b> Boven \(\mu\) ligt precies \(0{,}5\). Ligt er tussen \(\mu\) en \(\mu + \sigma\) een kans van \(0{,}341\), dan ligt erboven \(0{,}5 - 0{,}341 = 0{,}159\).</li></ul>`,
    voorbeeldVraag: String.raw`\(\mu = 450\) en \(\sigma = 2\). Hoe groot is de kans op een inhoud tussen \(448\) en \(451\)? (Figuur: tussen \(\mu\) en \(\mu + \tfrac12\sigma\) ligt \(0{,}191\), tussen \(\mu\) en \(\mu + \sigma\) ligt \(0{,}341\).)`,
    voorbeeldUitleg: [
      String.raw`Zet de grenzen om naar \(\sigma\)-stappen. \(448\) ligt \(2\) ml onder het gemiddelde, dat is één \(\sigma\). \(451\) ligt \(1\) ml erboven, dat is een halve \(\sigma\).`,
      String.raw`Het stuk van \(\mu - \sigma\) tot \(\mu\) staat niet in de figuur, maar door spiegelen is het even groot als van \(\mu\) tot \(\mu + \sigma\): \(0{,}341\). Daar tel je het stuk tot \(\mu + \tfrac12\sigma\) bij op.`,
    ],
    stappen: [
      String.raw`Schrijf elke grens als \(\mu\) plus of min een aantal keer \(\sigma\), bijvoorbeeld \(\mu - \tfrac12\sigma\). Deel daarvoor de afstand tot \(\mu\) door \(\sigma\).`,
      String.raw`Maak een schets van de klok en arceer het gevraagde stuk. Dan zie je welke stukken je nodig hebt.`,
      String.raw`Zoek die stukken in de figuur. Staat een stuk alleen aan de andere kant van \(\mu\)? Spiegel het dan.`,
      String.raw`Tel de stukken op, of trek ze af van \(0{,}5\) als je iets boven of onder een grens zoekt.`,
      String.raw`Lees nog een keer wat er gevraagd wordt. Een percentage? Keer \(100\). Een aantal? Keer het totaal.`,
    ],
    valkuil: String.raw`Vergeten dat de figuur vaak maar één kant van de klok laat zien. Het stuk links van \(\mu\) staat er dan niet bij, maar het is er wel. Door de symmetrie is het even groot als het gespiegelde stuk rechts.`,
  },

  'nv-vergelijk': {
    intro: String.raw`<p>Soms heb je twee groepen die allebei normaal verdeeld zijn, maar met een ander gemiddelde en een andere spreiding. Denk aan twee machines die zakken chips vullen. De vraag is dan bijvoorbeeld: bij welke machine zitten er meer zakken onder het minimumgewicht?</p>
      <p>Alleen naar het gemiddelde kijken is niet genoeg. Een machine die gemiddeld wat meer vult, maar heel onregelmatig, kan toch meer te lichte zakken maken.</p>
      <p>Daarom reken je bij allebei uit hoeveel keer \(\sigma\) de grens van het gemiddelde af ligt. Dat getal heet de \(z\)-waarde:</p>
      <p class="nb">\(z = \dfrac{\text{grens} - \mu}{\sigma}\)</p>
      <p>Een voorbeeld met een minimum van \(496\) gram. Machine A heeft \(\mu = 500\) en \(\sigma = 2\): \(z = \dfrac{496 - 500}{2} = -2\). Daar valt dus maar \(2{,}5\%\) onder de grens. Machine B heeft \(\mu = 503\) en \(\sigma = 6\): \(z = \dfrac{496 - 503}{6} \approx -1{,}17\). De grens ligt bij B dichter bij het midden, dus daar zitten méér zakken onder de \(496\) gram, ook al vult B gemiddeld meer.</p>`,
    herken: String.raw`De vraag noemt twee groepen met elk een eigen \(\mu\) en \(\sigma\), en vraagt bij welke het percentage boven of onder een grens hoger is. Vaak staat er "licht toe met een berekening".`,
    idee: String.raw`<p>Elke normale verdeling heeft precies dezelfde klokvorm. Alleen de schaal verschilt. Daarom hangt het percentage alleen af van het aantal \(\sigma\)-stappen, en niet van de gewone getallen.</p>
      <p>Hoe lees je de uitkomst? Ligt de grens bij B <b>meer</b> \(\sigma\)-stappen boven \(\mu\) dan bij A, dan zit er bij B meer onder de grens en minder erboven.</p>`,
    voorbeeldVraag: String.raw`A: \(\mu = 60\), \(\sigma = 12\). B: \(\mu = 62\), \(\sigma = 8\). Bij welke groep is het percentage onder \(75\) het hoogst?`,
    voorbeeldUitleg: [
      String.raw`Bij A ligt \(75\) op \(75 - 60 = 15\) boven het gemiddelde. Deel door \(\sigma = 12\): dat is \(1{,}25\) keer \(\sigma\).`,
      String.raw`Bij B ligt \(75\) op \(75 - 62 = 13\) boven het gemiddelde. Deel door \(\sigma = 8\): dat is \(1{,}625\) keer \(\sigma\).`,
      String.raw`Bij B ligt de grens meer \(\sigma\)-stappen boven het midden, dus daar valt een groter deel van de klok onder \(75\). Schrijf de vergelijking er altijd bij, dat is je motivering.`,
    ],
    stappen: [
      String.raw`Schrijf voor elke groep \(\mu\), \(\sigma\) en de grens op. Zo haal je de getallen niet door elkaar.`,
      String.raw`Reken voor elke groep \(z = \dfrac{\text{grens} - \mu}{\sigma}\) uit. Dat is het aantal \(\sigma\)-stappen van het midden tot de grens.`,
      String.raw`Vergelijk de twee \(z\)-waarden. Een grotere \(z\) betekent: meer onder de grens en minder erboven.`,
      String.raw`Schrijf je conclusie in een zin, met de berekening erbij. Zonder berekening krijg je op het tentamen geen punten.`,
    ],
    valkuil: String.raw`Alleen naar de gemiddelden kijken. Een groep met een hoger gemiddelde kan toch meer onder een grens hebben, als de spreiding groot is. Je hebt dus altijd \(\sigma\) nodig.`,
  },

  'nv-binom': {
    intro: String.raw`<p>Sommige vragen gebruiken twee verdelingen achter elkaar. Een voorbeeld: "Hoe groot is de kans dat precies \(3\) van de \(6\) blikjes minder dan \(250\) ml bevatten?"</p>
      <p>Daar zitten twee vragen in:</p>
      <ul><li><b>Eén blikje:</b> hoe groot is de kans dat het minder dan \(250\) ml bevat? De inhoud meet je, dus dat haal je uit de <b>normale verdeling</b>. Die kans noem je \(p\).</li>
        <li><b>Zes blikjes:</b> hoe groot is de kans dat er precies \(3\) zo zijn? Nu tel je, dus dat is de <b>binomiale verdeling</b>.</li></ul>
      <p>Voor het tweede deel gebruik je de formule van de binomiale verdeling:</p>
      <p class="nb">\(P(X = k) = \dbinom{n}{k} \cdot p^k \cdot (1 - p)^{n - k}\)</p>
      <p>Hierin is \(n\) het aantal stuks, \(k\) het aantal dat je telt, en \(p\) de kans per stuk uit het eerste deel.</p>
      <p>Een klein voorbeeld: de kans dat een appel zwaarder is dan \(\mu + \sigma\) is \(0{,}16\) (dat volgt uit de vuistregels). Je pakt \(3\) appels. De kans dat er precies \(1\) zo zwaar is, is \(\dbinom{3}{1} \cdot 0{,}16 \cdot 0{,}84^2 \approx 0{,}339\).</p>`,
    herken: String.raw`Er staat iets als "precies \(3\) van de \(6\)" of "hoogstens \(2\) van de \(10\)", en de kans per stuk moet je zelf eerst uit een normale verdeling halen.`,
    idee: String.raw`<p>De kans die je uit de normale verdeling haalt, is nog <b>geen antwoord</b>. Het is de kans per stuk, de \(p\) die je in de binomiale formule stopt.</p>
      <p>Let daarbij op wat \(1 - p\) betekent: de kans dat één stuk juist <b>niet</b> aan de eis voldoet. Bij de blikjes is dat de kans op \(250\) ml of meer.</p>`,
    voorbeeldVraag: String.raw`\(\mu = 250\) ml. Hoe groot is de kans dat precies \(3\) van de \(6\) blikjes minder dan \(250\) ml bevatten?`,
    voorbeeldUitleg: [
      String.raw`Eerst de kans voor één blikje. De grens \(250\) is precies het gemiddelde, en de klok is symmetrisch. Onder het gemiddelde ligt dus de helft.`,
      String.raw`Nu tel je: \(n = 6\), \(k = 3\) en \(p = 0{,}5\). Omdat \(p\) en \(1 - p\) allebei \(0{,}5\) zijn, wordt \(0{,}5^3 \cdot 0{,}5^3\) samen \(0{,}5^6\). En \(\dbinom{6}{3} = 20\).`,
    ],
    stappen: [
      String.raw`Lees goed wat er per stuk gevraagd wordt, bijvoorbeeld "minder dan \(250\) ml". Dat is de gebeurtenis die je gaat tellen.`,
      String.raw`Bereken de kans op die gebeurtenis voor één stuk, met de vuistregels, de figuur of de symmetrie. Dat is je \(p\).`,
      String.raw`Zoek \(n\) (hoeveel stuks) en \(k\) (hoeveel daarvan aan de eis voldoen).`,
      String.raw`Vul alles in \(P(X = k) = \dbinom{n}{k} \cdot p^k \cdot (1 - p)^{n - k}\) in. Het getal \(\dbinom{n}{k}\) vind je op je rekenmachine met nCr.`,
    ],
    valkuil: String.raw`De kans uit de normale verdeling meteen als antwoord geven. Die kans gaat over één blikje, terwijl de vraag over een aantal van de zes gaat. De binomiale stap hoort er dus altijd nog bij.`,
  },

  'nv-som': {
    intro: String.raw`<p>Vaak tel je dingen op die elk een beetje toevallig zijn. Het gewicht van een doos eieren is het gewicht van alle eieren samen. Het gewicht van een gevulde fles is de fles plus de inhoud. Zo'n optelling heet een <b>som</b>, en die is zelf ook weer toevallig.</p>
      <p>Voor het gemiddelde van een som geldt een simpele regel: de gemiddelden tellen gewoon op. Voor de standaardafwijking geldt dat <b>niet</b>. Op de formulelijst staat:</p>
      <ul><li>Twee losse delen \(X\) en \(Y\) die <b>onafhankelijk</b> zijn (de ene heeft geen invloed op de andere): \(E(X + Y) = E(X) + E(Y)\) en \(\sigma(X + Y) = \sqrt{\sigma^2(X) + \sigma^2(Y)}\).</li>
        <li>\(n\) keer hetzelfde (de \(\sqrt{n}\)-wet): voor de som \(S\) is \(E(S) = n \cdot E(X)\) en \(\sigma(S) = \sqrt{n} \cdot \sigma(X)\).</li>
        <li>Het gemiddelde \(\overline{X}\) van \(n\) stuks: \(E(\overline{X}) = E(X)\) en \(\sigma(\overline{X}) = \dfrac{\sigma(X)}{\sqrt{n}}\).</li></ul>
      <p>Hierin is \(E\) de verwachting (het gemiddelde) en \(\sigma^2\) het kwadraat van de standaardafwijking. Dat kwadraat heet de <b>variantie</b>.</p>
      <p>Een voorbeeld: een ei weegt gemiddeld \(60\) gram, met \(\sigma = 5\) gram. Een doosje van \(4\) eieren weegt dan gemiddeld \(4 \cdot 60 = 240\) gram. De standaardafwijking is \(\sqrt{4} \cdot 5 = 10\) gram, en dus niet \(4 \cdot 5 = 20\) gram.</p>`,
    herken: String.raw`Je ziet "het totale gewicht van", "een kist met \(36\) peren" of "een gevulde fles". Er wordt gevraagd naar het gemiddelde en de standaardafwijking van het totaal.`,
    idee: String.raw`<p>Waarom groeit de spreiding minder hard dan het aantal? Omdat afwijkingen elkaar deels opheffen. In een doos zit een iets te zwaar ei vaak naast een iets te licht ei. Dat alle eieren tegelijk aan de zware kant zitten, gebeurt zelden.</p>
      <p>Daarom tel je niet de standaardafwijkingen op, maar hun <b>kwadraten</b>. Pas aan het eind neem je de wortel.</p>`,
    voorbeeldVraag: String.raw`\(36\) peren (\(\mu = 190\) g, \(\sigma = 7\) g) liggen in een kistje (\(\mu = 500\) g, \(\sigma = 20\) g). Bereken het gemiddelde en de standaardafwijking van het totale gewicht.`,
    voorbeeldUitleg: [
      String.raw`Gemiddelden tellen gewoon op. \(36\) peren van gemiddeld \(190\) gram, plus het kistje van gemiddeld \(500\) gram.`,
      String.raw`Eerst alleen de peren. Dat is \(36\) keer hetzelfde, dus de \(\sqrt{n}\)-wet: \(\sqrt{36} = 6\), keer \(\sigma = 7\).`,
      String.raw`Nu peren en kistje samen. Dat zijn twee losse delen, dus tel je de kwadraten op en neem je daarna de wortel.`,
    ],
    stappen: [
      String.raw`Bepaal wat er precies wordt opgeteld: \(n\) keer hetzelfde, twee verschillende delen, of allebei (zoals peren plus een kistje).`,
      String.raw`Het gemiddelde is makkelijk: tel de gemiddelden op. Bij \(n\) dezelfde stuks is dat \(n \cdot \mu\).`,
      String.raw`Bij \(n\) dezelfde stuks is de standaardafwijking \(\sqrt{n} \cdot \sigma\). Werk dit stuk eerst uit voordat je er iets anders bij optelt.`,
      String.raw`Komt er een ander deel bij? Tel de kwadraten van de standaardafwijkingen op en neem de wortel: \(\sigma = \sqrt{\sigma_1^2 + \sigma_2^2}\).`,
      String.raw`Gaat het om een verschil, zoals vol min leeg? Dan trek je de gemiddelden af, maar de kwadraten tel je nog steeds op. Een verschil maakt de onzekerheid niet kleiner.`,
    ],
    valkuil: String.raw`De standaardafwijkingen gewoon optellen, of \(n \cdot \sigma\) nemen in plaats van \(\sqrt{n} \cdot \sigma\). Dan doe je alsof alle afwijkingen dezelfde kant op gaan, en wordt je spreiding veel te groot.`,
  },

  'toets-hyp': {
    intro: String.raw`<p>Een fabrikant zet op een zak chips: \(200\) gram. Een consumentenclub denkt dat er minder in zit. Wie heeft gelijk? Om dat uit te zoeken weeg je een aantal zakken: een <b>steekproef</b>. Daarna kijk je of de uitkomst nog past bij wat de fabrikant zegt. Zo'n onderzoek heet een <b>hypothesetoets</b>.</p>
      <p>Elke toets begint met twee uitspraken, de <b>hypothesen</b>:</p>
      <ul><li>De <b>nulhypothese</b> \(H_0\) is de bewering die er nu ligt, de claim. Die schrijf je altijd met een is-teken: \(H_0: \mu = 200\).</li>
        <li>De <b>alternatieve hypothese</b> \(H_1\) is wat de onderzoeker vermoedt. Die schrijf je met \(<\), \(>\) of \(\neq\): \(H_1: \mu < 200\).</li></ul>
      <p>Het teken in \(H_1\) bepaalt het soort toets. Bij \(<\) heet de toets <b>linkszijdig</b>, bij \(>\) <b>rechtszijdig</b> en bij \(\neq\) (anders dan) <b>tweezijdig</b>.</p>
      <p>Let ook op de letter. Gaat het om een gemiddelde, zoals een gewicht? Dan gebruik je \(\mu\). Gaat het om een kans of een deel van een groep, zoals "\(30\%\) van de klanten"? Dan gebruik je \(p\).</p>`,
    herken: String.raw`De vraag zegt: "Formuleer de nulhypothese en de alternatieve hypothese." In de tekst staat iemand die iets beweert, en iemand die daaraan twijfelt.`,
    idee: String.raw`<p>Waarom staat de claim in \(H_0\), en niet het vermoeden? Bij een toets <b>reken je altijd vanuit \(H_0\)</b>. Je doet even alsof de claim klopt, en kijkt of je meting daar nog bij past.</p>
      <p>Om zo te kunnen rekenen heb je één vast getal nodig, zoals \(\mu = 200\). Een uitspraak als "minder dan \(200\)" geeft je geen getal om mee te rekenen. Daarom heeft \(H_0\) altijd een is-teken.</p>`,
    voorbeeldVraag: String.raw`Een fabriek claimt \(450\) ml per fles. De keuring vermoedt dat er minder in zit.`,
    voorbeeldUitleg: [
      String.raw`De claim van de fabriek is \(450\) ml. Het gaat om een gemiddelde inhoud, dus je schrijft \(\mu\) met een is-teken.`,
      String.raw`De keuring vermoedt minder, dus het teken is \(<\). Dit is een linkszijdige toets.`,
    ],
    stappen: [
      String.raw`Zoek de claim: welk getal wordt er beweerd? Dat getal komt in \(H_0\), met een is-teken.`,
      String.raw`Kijk waar het over gaat. Een gemiddelde, zoals een gewicht of een tijd, geeft \(\mu\). Een kans of een percentage geeft \(p\).`,
      String.raw`Lees welke kant het vermoeden op gaat. "Minder" geeft \(<\), "meer" geeft \(>\), en "anders" of "klopt het nog?" geeft \(\neq\).`,
      String.raw`Schrijf beide hypothesen op met hetzelfde getal, bijvoorbeeld \(H_0: \mu = 450\) en \(H_1: \mu < 450\).`,
    ],
    valkuil: String.raw`Het vermoeden in \(H_0\) zetten, of in \(H_0\) een teken als \(\leq\) gebruiken. \(H_0\) is altijd de claim met een is-teken, want alleen met één vast getal kun je verder rekenen.`,
  },

  'toets-param': {
    intro: String.raw`<p>Je weegt bij een toets niet één zak chips, maar bijvoorbeeld \(25\). Van die \(25\) metingen neem je het gemiddelde. Dat getal gebruik je om te beslissen, en het heet de <b>toetsingsgrootheid</b>. Vaak noem je hem \(T\), of \(\overline{X}\) als het een gemiddelde is.</p>
      <p>Om later kansen te kunnen berekenen, moet je weten hoe \(T\) verdeeld is. Bij een gemiddelde van \(n\) metingen is \(T\) normaal verdeeld, met twee <b>parameters</b>:</p>
      <ul><li>\(\mu_T\): het gemiddelde van \(T\). Dat is het getal uit \(H_0\).</li>
        <li>\(\sigma_T\): de standaardafwijking van \(T\). Die is kleiner dan bij één meting: \(\sigma_T = \dfrac{\sigma}{\sqrt{n}}\). Dat is de \(\sqrt{n}\)-wet van de formulelijst.</li></ul>
      <p>Tel je juist hoe vaak iets gebeurt, zoals het aantal klanten dat ja zegt? Dan is \(T\) binomiaal verdeeld, met \(n\) en de \(p\) uit \(H_0\).</p>
      <p>Een voorbeeld: \(H_0: \mu = 500\), de standaardafwijking van één pak is \(\sigma = 10\) gram, en je weegt \(n = 25\) pakken. Dan is \(\mu_T = 500\) en \(\sigma_T = \dfrac{10}{\sqrt{25}} = \dfrac{10}{5} = 2\) gram.</p>`,
    herken: String.raw`De vraag zegt: "Bereken de parameters van de toetsingsgrootheid", of vraagt naar \(\mu_T\) en \(\sigma_T\). Er staat ook altijd bij hoe groot de steekproef is.`,
    idee: String.raw`<p>De toetsingsgrootheid beschrijft wat je zou verwachten <b>als \(H_0\) klopt</b>. Daarom komt \(\mu_T\) uit \(H_0\), en niet uit je steekproef. De uitkomst van je steekproef gebruik je pas in de volgende stap, om te kijken of hij daar nog bij past.</p>
      <p>En waarom is \(\sigma_T\) kleiner? Eén pak kan best een flink eind afwijken. Maar bij het gemiddelde van \(25\) pakken middelen de afwijkingen grotendeels weg.</p>`,
    voorbeeldVraag: String.raw`\(H_0: \mu = 5{,}8\), \(\sigma = 0{,}3\) per blokje, steekproef van \(25\). Wat zijn de parameters van de toetsingsgrootheid?`,
    voorbeeldUitleg: [
      String.raw`Het gemiddelde van de toetsingsgrootheid is het getal uit \(H_0\), want je rekent alsof \(H_0\) klopt.`,
      String.raw`De toetsingsgrootheid is het gemiddelde van \(25\) blokjes, dus deel je \(\sigma\) door \(\sqrt{25} = 5\).`,
    ],
    stappen: [
      String.raw`Bepaal wat de toetsingsgrootheid is: het gemiddelde van \(n\) metingen, of een aantal keer dat iets gebeurt.`,
      String.raw`Bij een gemiddelde: neem \(\mu_T\) uit \(H_0\). Het steekproefgemiddelde heb je pas nodig bij de conclusie.`,
      String.raw`Bij een gemiddelde: \(\sigma_T = \dfrac{\sigma}{\sqrt{n}}\). Hier is \(\sigma\) de standaardafwijking van één meting.`,
      String.raw`Bij een aantal: \(T\) is binomiaal verdeeld met \(n\) en de \(p\) uit \(H_0\). Dan is \(E(T) = n \cdot p\) en \(\sigma_T = \sqrt{n \cdot p \cdot (1 - p)}\).`,
    ],
    valkuil: String.raw`\(\sigma_T\) gelijk nemen aan \(\sigma\) van één meting. De toetsingsgrootheid is een gemiddelde van \(n\) metingen, en dat spreidt veel minder. Je moet dus nog delen door \(\sqrt{n}\).`,
  },

  'toets-conclusie': {
    intro: String.raw`<p>Je hebt de hypothesen opgesteld en de toetsingsgrootheid bepaald. Nu komt de laatste vraag: past je meting nog bij \(H_0\), of is hij zo vreemd dat je \(H_0\) niet meer gelooft?</p>
      <p>Wat "te vreemd" is, ligt van tevoren vast in het <b>significantieniveau</b> \(\alpha\), meestal \(0{,}05\) of \(0{,}01\). Dat is de kans die je accepteert om \(H_0\) ten onrechte te verwerpen.</p>
      <p>Je kunt op twee manieren beslissen:</p>
      <ul><li><b>Met een grens.</b> De formulelijst geeft de grens \(g\). Linkszijdig met \(\alpha = 0{,}05\) is dat \(g = \mu_T - 1{,}645\sigma_T\). Alles voorbij de grens heet het <b>verwerpingsgebied</b>. Ligt je meting daarin, dan verwerp je \(H_0\).</li>
        <li><b>Met de overschrijdingskans.</b> Dat is de kans op een uitkomst die minstens zo ver van \(H_0\) af ligt als jouw meting, als \(H_0\) klopt. Is die kans kleiner dan \(\alpha\), dan verwerp je \(H_0\).</li></ul>
      <p>Een voorbeeld: \(H_0: \mu = 500\), \(H_1: \mu < 500\), met \(\mu_T = 500\), \(\sigma_T = 2\) en \(\alpha = 0{,}05\). De grens is \(500 - 1{,}645 \cdot 2 = 496{,}71\). Is het gemiddelde van je steekproef \(496\)? Dat ligt onder de grens, dus je verwerpt \(H_0\).</p>`,
    herken: String.raw`De vraag zegt: "Wat is de conclusie van deze toetsingsprocedure? Motiveer uw antwoord." Soms is de overschrijdingskans al gegeven, soms moet je hem zelf uitrekenen.`,
    idee: String.raw`<p>Verwerpen en niet verwerpen zijn niet even sterk. Verwerp je \(H_0\), dan zeg je: deze uitkomst is zo onwaarschijnlijk dat de claim waarschijnlijk niet klopt.</p>
      <p>Verwerp je \(H_0\) niet, dan heb je de claim <b>niet bewezen</b>. Je hebt alleen geen goede reden gevonden om eraan te twijfelen. Daarom schrijf je dan: "Er is geen reden om aan te nemen dat …"</p>`,
    voorbeeldVraag: String.raw`\(H_0: \mu = 450\), \(H_1: \mu \neq 450\), \(\alpha = 0{,}05\), \(n = 25\), \(\sigma = 2\). Het gemiddelde van de steekproef is \(450{,}7\). Wat is de conclusie?`,
    voorbeeldUitleg: [
      String.raw`Eerst de toetsingsgrootheid. Het is een gemiddelde van \(25\) flessen, dus deel je \(\sigma\) door \(\sqrt{25} = 5\).`,
      String.raw`Kijk hoeveel keer \(\sigma_T\) de meting boven het gemiddelde uit \(H_0\) ligt. Dat is de \(z\)-waarde.`,
      String.raw`De overschrijdingskans is de kans op \(450{,}7\) of meer als \(H_0\) klopt, dus \(P(Z \geq 1{,}75)\). De toets is tweezijdig, dus vergelijk je met \(\tfrac12\alpha = 0{,}025\). Met de grens kan het ook: \(g_r = 450 + 1{,}96 \cdot 0{,}4 \approx 450{,}78\), en daar blijft \(450{,}7\) onder.`,
      String.raw`De overschrijdingskans is niet kleiner dan \(0{,}025\), dus je verwerpt \(H_0\) niet. Zeg dat in de taal van de opgave: er is geen reden om aan te nemen dat de gemiddelde inhoud anders is dan \(450\) ml.`,
    ],
    stappen: [
      String.raw`Kijk naar het teken in \(H_1\): linkszijdig (\(<\)), rechtszijdig (\(>\)) of tweezijdig (\(\neq\)). Dat bepaalt aan welke kant het verwerpingsgebied ligt.`,
      String.raw`Kies je aanpak. Met de grens: zoek \(g\) op de formulelijst, bijvoorbeeld \(g = \mu_T + 1{,}645\sigma_T\) bij rechtszijdig en \(\alpha = 0{,}05\). Met de overschrijdingskans: bereken de kans op je meting of verder, in de richting van \(H_1\).`,
      String.raw`Vergelijk. Ligt je meting in het verwerpingsgebied, of is de overschrijdingskans kleiner dan \(\alpha\)? Bij een tweezijdige toets vergelijk je met \(\tfrac12\alpha\), want \(\alpha\) wordt over twee kanten verdeeld.`,
      String.raw`Zeg of je \(H_0\) verwerpt of niet.`,
      String.raw`Sluit af met een zin in de context, zoals "Er is reden om aan te nemen dat er minder dan \(450\) ml in de flessen zit." Die zin levert op het tentamen ook punten op.`,
    ],
    valkuil: String.raw`Bij een tweezijdige toets de overschrijdingskans met \(\alpha\) vergelijken in plaats van met \(\tfrac12\alpha\). Bij een tweezijdige toets is \(\alpha\) over twee kanten verdeeld, dus aan elke kant hoort maar de helft.`,
  },
});
