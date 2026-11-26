/*
 * Lesteksten (route Leren): functies en grafieken. Lijnen, exponentiële groei en de sinus-onderwerpen naast sin-abcd
 * (dat staat in voorbeeld.js). Zelfde velden en opbouw als voorbeeld.js; zie STIJLGIDS.md 8.0.
 * Volgorde in het hoofdstuk: lijnen, groei-factor, groei-model, groei-verdubbel, groei-tijdstip, groei-grens,
 * sin-minmax (eerste kennismaking met de sinusoïde), sin-abcd, sin-top, sin-tijdstip.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'lijnen': {
    intro: String.raw`<p>Een taxirit kost 3 euro om in te stappen, en daarna 2 euro per kilometer. Elke kilometer komt er dus precies hetzelfde bedrag bij. Teken je dat, dan krijg je een rechte lijn. Zo'n verband heet <b>lineair</b>.</p>
      <p>Een rechte lijn schrijf je meestal zo:</p>
      <p class="nb">\(y = ax + b\)</p>
      <ul><li>\(a\) is de <b>richtingscoëfficiënt</b>, kort de rc. Die zegt hoeveel \(y\) verandert als \(x\) één stap groter wordt. Is \(a\) positief, dan gaat de lijn omhoog. Is \(a\) negatief, dan gaat hij omlaag.</li>
        <li>\(b\) is het <b>startgetal</b>: de waarde van \(y\) als \(x = 0\). Daar snijdt de lijn de \(y\)-as.</li></ul>
      <p>Soms staat een lijn er anders, bijvoorbeeld als \(2x + 4y = 7\). Dat is ook een rechte lijn, maar de rc zie je pas als je hem omschrijft naar \(y = \ldots\).</p>
      <p>Bij de taxi is \(a = 2\) en \(b = 3\), dus \(y = 2x + 3\). Een rit van 5 kilometer kost dan \(2 \cdot 5 + 3 = 13\) euro.</p>`,
    herken: String.raw`Je ziet een formule als \(y = ax + b\) of \(px + qy = r\). De vraag is dan vaak: "Geef de formule van de lijn die evenwijdig is aan …" of "Bereken het snijpunt."`,
    idee: String.raw`<p>Bijna elke vraag over twee lijnen draait om één van deze twee dingen:</p>
      <ul><li><b>Evenwijdig</b>: de lijnen lopen even schuin en raken elkaar nooit. Ze hebben dus dezelfde rc \(a\). Alleen het startgetal \(b\) is anders.</li>
        <li><b>Snijpunt</b>: op die plek hebben beide lijnen dezelfde \(x\) en dezelfde \(y\). Daarom stel je de twee formules aan elkaar gelijk.</li></ul>`,
    voorbeeldVraag: String.raw`Lijn \(m\) gaat door de oorsprong en is evenwijdig aan \(2x + 4y = 7\). Geef de formule van \(m\).`,
    voorbeeldUitleg: [
      String.raw`De lijn staat nog niet in de vorm \(y = ax + b\). Breng daarom eerst \(2x\) naar de andere kant, zodat \(4y\) alleen staat.`,
      String.raw`Deel nu alles door 4, ook de \(-2x\) en de 7. Dan zie je de rc: \(a = -\tfrac12\).`,
      String.raw`Lijn \(m\) is evenwijdig, dus hij krijgt dezelfde rc. Hij gaat door de oorsprong \((0, 0)\), dus het startgetal is \(0\).`,
    ],
    stappen: [
      String.raw`Schrijf elke lijn in de vorm \(y = ax + b\). Staat er \(px + qy = r\)? Zet dan \(qy\) alleen en deel alle termen door \(q\).`,
      String.raw`Lees de rc \(a\) en het startgetal \(b\) af. Zo zie je meteen of de lijn stijgt of daalt, en waar hij de \(y\)-as snijdt.`,
      String.raw`Wordt er een evenwijdige lijn gevraagd? Neem dezelfde \(a\). Zoek daarna \(b\) door een punt in te vullen dat op de nieuwe lijn ligt. Gaat de lijn door de oorsprong, dan is \(b = 0\).`,
      String.raw`Wordt er een snijpunt gevraagd? Stel de twee formules gelijk, want in het snijpunt hebben beide lijnen dezelfde \(y\). Los daarna \(x\) op.`,
      String.raw`Vul die \(x\) in een van de twee formules in om \(y\) te vinden. Schrijf het snijpunt op als \((x, y)\).`,
    ],
    valkuil: String.raw`Bij \(px + qy = r\) alleen de \(y\) door \(q\) delen. Je moet álle termen delen, anders klopt de rc niet: \(4y = -2x + 7\) wordt \(y = -\tfrac12 x + \tfrac74\), en niet \(y = -2x + \tfrac74\).`,
  },

  'groei-factor': {
    intro: String.raw`<p>Spaargeld krijgt elk jaar rente, en een stad groeit elk jaar met een paar procent. Daarbij komt er niet steeds hetzelfde bij, maar steeds een <b>deel van wat er al is</b>. Dat heet <b>exponentiële groei</b>.</p>
      <p>Rekenen met procenten is dan lastig. Daarom gebruik je de <b>groeifactor</b> \(g\): het getal waarmee je elke tijdseenheid vermenigvuldigt.</p>
      <ul><li>Groei van \(p\%\): \(g = 1 + \tfrac{p}{100}\). Bij \(4\%\) erbij is \(g = 1{,}04\).</li>
        <li>Afname van \(p\%\): \(g = 1 - \tfrac{p}{100}\). Bij \(3\%\) eraf is \(g = 0{,}97\).</li></ul>
      <p>De formule voor exponentiële groei is:</p>
      <p class="nb">\(N = b \cdot g^t\)</p>
      <p>Hierin is \(b\) de beginwaarde (de hoeveelheid op \(t = 0\)), \(g\) de groeifactor en \(t\) het aantal tijdseenheden.</p>
      <p>Een voorbeeld: je zet 500 euro op een rekening met \(3\%\) rente per jaar. Na één jaar heb je \(500 \cdot 1{,}03 = 515\) euro. Na twee jaar \(500 \cdot 1{,}03^2 = 530{,}45\) euro. Het tweede jaar krijg je dus iets meer dan 15 euro rente, omdat je rente krijgt over een groter bedrag.</p>`,
    herken: String.raw`Je leest "met hoeveel procent per jaar", "per maand in plaats van per jaar" of "bereken het aantal op 1 januari". Er gaat iets steeds met hetzelfde percentage omhoog of omlaag.`,
    idee: String.raw`<p>Wil je van de ene tijdseenheid naar de andere, dan deel of vermenigvuldig je het percentage niet. Je neemt een <b>macht</b> van de groeifactor.</p>
      <p>Twaalf maanden na elkaar keer \(g_{\text{maand}}\) is samen één jaar. Dus \(g_{\text{maand}}^{12} = g_{\text{jaar}}\), en andersom:</p>
      <p class="nb">\(g_{\text{maand}} = g_{\text{jaar}}^{1/12}\)</p>
      <p>Groeit iets \(20\%\) per jaar, dan is \(g_{\text{maand}} = 1{,}2^{1/12} \approx 1{,}0153\). Dat is ongeveer \(1{,}53\%\) per maand.</p>`,
    voorbeeldVraag: String.raw`Een hoeveelheid groeit met \(1\%\) per week. Met hoeveel procent groeit hij per jaar (\(52\) weken)?`,
    voorbeeldUitleg: [
      String.raw`Bij \(1\%\) erbij is de groeifactor \(1{,}01\) per week. Een jaar is 52 weken, dus je vermenigvuldigt 52 keer met \(1{,}01\).`,
      String.raw`Van groeifactor terug naar procent: haal er 1 af en vermenigvuldig met 100. Dat is veel meer dan \(52\%\), omdat de groei elke week over een groter getal gaat.`,
    ],
    stappen: [
      String.raw`Zet het percentage om in een groeifactor: \(g = 1 + \tfrac{p}{100}\) bij groei en \(g = 1 - \tfrac{p}{100}\) bij afname. Met de factor kun je vermenigvuldigen, met het percentage niet.`,
      String.raw`Kijk voor welke tijdseenheid die factor geldt, en in welke eenheid de vraag het antwoord wil.`,
      String.raw`Naar een grotere eenheid? Neem de macht van het aantal kleine stappen: van per maand naar per jaar is \(g^{12}\). Naar een kleinere eenheid? Dan \(g^{1/12}\).`,
      String.raw`Krijg je alleen twee waarden? Dan geldt \(g^{\text{aantal perioden}} = \dfrac{\text{eind}}{\text{begin}}\). Neem daarna de macht \(\tfrac{1}{\text{aantal perioden}}\) om \(g\) te vinden.`,
      String.raw`Zet de factor terug om in een percentage: \((g - 1) \cdot 100\%\). Ligt \(g\) onder 1, dan is het een afname.`,
    ],
    valkuil: String.raw`\(20\%\) per jaar delen door 12 en zeggen dat het \(1{,}67\%\) per maand is. De groei stapelt zich op: elke maand groeit het over een iets groter getal. Daarom is het \(1{,}2^{1/12} \approx 1{,}0153\), dus ongeveer \(1{,}53\%\) per maand.`,
  },

  'groei-model': {
    intro: String.raw`<p>Stel dat je de gegevens van een paar jaar hebt, bijvoorbeeld het aantal otters in een natuurgebied. Welke formule past daarbij? Op het tentamen kies je bijna altijd tussen twee soorten groei.</p>
      <ul><li><b>Lineair</b>: elke stap komt er <b>hetzelfde bij</b>. De formule is \(N = a \cdot t + b\), en de grafiek is een rechte lijn.</li>
        <li><b>Exponentieel</b>: elke stap gaat het <b>keer hetzelfde</b>. De formule is \(N = b \cdot g^t\), en de grafiek wordt steeds steiler.</li></ul>
      <p>Om dat te zien, reken je twee dingen uit. Het <b>verschil</b> is wat er van de ene waarde naar de volgende bijkomt. Het <b>quotiënt</b> is de uitkomst van een deling: de nieuwe waarde gedeeld door de vorige.</p>
      <p>Een voorbeeld. De rij 20, 30, 40, 50 gaat steeds \(+10\): dat is lineair. De rij 20, 30, 45, \(67{,}5\) gaat steeds \(\times 1{,}5\): dat is exponentieel. De eerste stap is bij allebei hetzelfde, maar daarna groeit de tweede rij steeds harder.</p>`,
    herken: String.raw`Je krijgt een tabel of een paar meetwaarden, met een vraag als "Past hier een lineair of een exponentieel model bij? Licht toe." of "Bereken \(a\) en \(b\)."`,
    idee: String.raw`<p>Je beslist niet op het oog, maar met getallen. Reken <b>allebei</b> uit: de verschillen en de quotiënten.</p>
      <ul><li>Zijn de verschillen gelijk? Dan is het lineair.</li>
        <li>Zijn de quotiënten gelijk? Dan is het exponentieel.</li></ul>
      <p>Dat werkt alleen als de tijdstappen even groot zijn. Ligt er tussen de eerste twee metingen 5 jaar en tussen de volgende twee 10 jaar? Dan kun je de stappen niet zomaar vergelijken.</p>`,
    voorbeeldVraag: String.raw`In 2010 zijn er \(45\) otters, in 2015 zijn er \(60\) en in 2020 zijn er \(80\). Is de groei lineair of exponentieel?`,
    voorbeeldUitleg: [
      String.raw`De jaren liggen steeds 5 uit elkaar, dus je mag de stappen vergelijken. Begin met de verschillen: wat komt er elke keer bij?`,
      String.raw`De verschillen zijn niet gelijk, dus lineair valt af. Deel nu elk aantal door het aantal ervoor.`,
      String.raw`Beide quotiënten zijn hetzelfde: elke 5 jaar wordt het aantal met hetzelfde getal vermenigvuldigd. Dat is precies exponentiële groei.`,
    ],
    stappen: [
      String.raw`Controleer of de tijdstappen even groot zijn. Alleen dan mag je de stappen met elkaar vergelijken.`,
      String.raw`Bereken de verschillen tussen opeenvolgende waarden. Zo zie je of er steeds hetzelfde bijkomt.`,
      String.raw`Bereken de quotiënten: elke waarde gedeeld door de vorige. Zo zie je of het steeds keer hetzelfde gaat.`,
      String.raw`Trek je conclusie: gelijke verschillen is lineair, gelijke quotiënten is exponentieel, en anders geen van beide. Schrijf de berekening erbij, want daar krijg je de punten voor.`,
      String.raw`Moet je ook de formule geven? Het quotiënt hoort bij de hele tijdstap. De groeifactor per jaar is \(g = \text{quotiënt}^{1/\text{stap}}\). Daarna zoek je de beginwaarde \(b\): de waarde op \(t = 0\).`,
    ],
    valkuil: String.raw`Het quotiënt over een stap van meerdere jaren gebruiken als groeifactor per jaar. Bij de otters is \(\tfrac{60}{45} \approx 1{,}333\) de factor per 5 jaar. Per jaar is het \(1{,}333^{1/5} \approx 1{,}059\).`,
  },

  'groei-verdubbel': {
    intro: String.raw`<p>Een groep bacteriën verdubbelt elk uur: van 100 naar 200, dan naar 400, dan naar 800. De tijd die het duurt tot iets twee keer zo groot is, heet de <b>verdubbelingstijd</b>.</p>
      <p>Bij exponentiële groei heeft die tijd een bijzondere eigenschap: hij is <b>altijd even lang</b>, waar je ook begint. Van 100 naar 200 duurt hier een uur, en van 400 naar 800 ook.</p>
      <p>Bij een afname werkt het net zo. Dan kijk je naar de <b>halveringstijd</b>: de tijd tot iets half zo groot is. Denk aan een medicijn dat langzaam uit je bloed verdwijnt.</p>
      <p>Meestal is de verdubbelingstijd geen mooi rond getal. Groeit iets met \(4\%\) per jaar, dan is het na 17 jaar nog net niet verdubbeld, en na 18 jaar net wel. Om het precies uit te rekenen, gebruik je de logaritme.</p>`,
    herken: String.raw`Je leest "bereken de tijd waarin het aantal verdubbelt" of "bereken de halveringstijd", vaak met "geef je antwoord in hele maanden" of "in minuten".`,
    idee: String.raw`<p>De beginwaarde doet er niet toe. Na \(T\) tijdseenheden is \(b \cdot g^T\) twee keer zo groot als \(b\). Deel je beide kanten door \(b\), dan valt \(b\) weg. Er blijft alleen dit over:</p>
      <p class="nb">\(g^T = 2 \quad\Rightarrow\quad T = \dfrac{\log 2}{\log g}\)</p>
      <p>Voor de halveringstijd neem je \(g^T = \tfrac12\). Omdat \(g\) dan kleiner is dan 1, zijn \(\log g\) en \(\log \tfrac12\) allebei negatief. \(T\) komt dus toch positief uit.</p>`,
    voorbeeldVraag: String.raw`Een hoeveelheid groeit met \(4\%\) per jaar. Bereken de verdubbelingstijd in maanden.`,
    voorbeeldUitleg: [
      String.raw`Bij \(4\%\) groei is de groeifactor \(1{,}04\) per jaar. Na \(T\) jaar is alles \(1{,}04^T\) keer zo groot, en dat moet 2 zijn.`,
      String.raw`De onbekende staat in de exponent, dus je gebruikt de log. Omdat \(g\) per jaar geldt, krijg je \(T\) ook in jaren.`,
      String.raw`De vraag wil maanden. Vermenigvuldig daarom met 12 en rond af op hele maanden.`,
    ],
    stappen: [
      String.raw`Bepaal de groeifactor \(g\) per tijdseenheid. Let goed op welke tijdseenheid dat is: per jaar, per week of per minuut.`,
      String.raw`Stel \(g^T = 2\), of \(g^T = \tfrac12\) bij halveren. De beginwaarde mag je weglaten, want die valt toch weg.`,
      String.raw`Los op met de log: \(T = \dfrac{\log 2}{\log g}\). Zet op je rekenmachine haakjes om elke log.`,
      String.raw`\(T\) staat in dezelfde eenheid als \(g\). Reken om naar de eenheid die gevraagd wordt, en rond af zoals de vraag zegt.`,
    ],
    valkuil: String.raw`Denken dat het bij \(4\%\) per jaar 25 jaar duurt, omdat \(25 \cdot 4\% = 100\%\). Dat klopt alleen als er elk jaar hetzelfde bijkomt. Bij exponentiële groei groeit de groei mee, dus gaat het sneller: ongeveer \(17{,}7\) jaar.`,
  },

  'groei-tijdstip': {
    intro: String.raw`<p>Vaak weet je niet hoeveel er op een bepaald moment is, maar wil je juist weten <b>wanneer</b> er een bepaald aantal is. Bijvoorbeeld: een stad heeft \(N = 12\,000 \cdot 1{,}08^t\) inwoners. Wanneer zijn het er \(20\,000\)?</p>
      <p>Dan ken je \(N\), en is \(t\) de onbekende. Die onbekende zit in de <b>exponent</b>, het kleine getal boven de macht. Om hem daar uit te halen, heb je de <b>logaritme</b> nodig. De log is de omgekeerde bewerking van een macht:</p>
      <p class="nb">\(g^t = a \quad\Rightarrow\quad t = \dfrac{\log a}{\log g}\)</p>
      <p>Staat er een e-macht, dan gebruik je \(\ln\), de logaritme die bij \(e\) hoort: uit \(e^u = a\) volgt \(u = \ln a\).</p>
      <p>Een klein voorbeeld: \(2^t = 8\). Je weet al dat \(t = 3\), want \(2 \cdot 2 \cdot 2 = 8\). De log geeft hetzelfde: \(\dfrac{\log 8}{\log 2} = 3\).</p>`,
    herken: String.raw`Je leest "bereken algebraïsch het tijdstip waarop …" of "in welk jaar en welke maand is het aantal voor het eerst …". Het aantal is gegeven en de tijd is gevraagd.`,
    idee: String.raw`<p>De log mag je pas gebruiken als de macht <b>helemaal alleen</b> staat. Daarom werk je eerst terug, in de omgekeerde volgorde van het uitrekenen. Wat het laatst gebeurt, haal je het eerst weg.</p>
      <p>Neem \(N = \dfrac{200}{1 + 4e^{-0{,}15t}}\). Daar haal je eerst de breuk weg, dan de \(1\), dan de \(4\). Pas als er alleen \(e^{-0{,}15t}\) over is, neem je de \(\ln\).</p>`,
    voorbeeldVraag: String.raw`Wanneer is \(N = \dfrac{200}{1 + 4e^{-0{,}15t}}\) gelijk aan \(100\)?`,
    voorbeeldUitleg: [
      String.raw`Vul \(N = 100\) in. De e-macht zit in de noemer, dus haal je eerst de breuk weg: \(200\) gedeeld door de noemer is \(100\), dus de noemer is \(2\).`,
      String.raw`Haal de 1 eraf en deel door 4. Nu staat de e-macht helemaal alleen.`,
      String.raw`De onbekende zit in de exponent. Neem van beide kanten de \(\ln\): \(\ln\) en \(e\) heffen elkaar op.`,
      String.raw`Deel \(\ln 0{,}25\) door \(-0{,}15\). Twee negatieve getallen gedeeld door elkaar geven een positief antwoord.`,
    ],
    stappen: [
      String.raw`Vul de gevraagde waarde in voor \(N\). Nu heb je een vergelijking met alleen \(t\) als onbekende.`,
      String.raw`Werk terug in de omgekeerde volgorde: eerst de breuk weg, dan wat er bij of af gaat, dan wat ervoor staat. Ga door tot de macht of e-macht alleen staat.`,
      String.raw`Neem van beide kanten de log (bij \(g^t\)) of de \(\ln\) (bij een e-macht). Zo komt \(t\) uit de exponent.`,
      String.raw`Los \(t\) op. Controleer even of het antwoord past: een tijd is bijna altijd positief.`,
      String.raw`Reken om naar wat er gevraagd wordt. Bij jaar en maand vermenigvuldig je het stuk achter de komma met 12. Bijvoorbeeld: \(t \approx 6{,}64\) vanaf 1 januari 2020 is 6 jaar en ruim 7 maanden later, dus in augustus 2026.`,
    ],
    valkuil: String.raw`De \(\ln\) nemen voordat de e-macht alleen staat, en dan \(\ln(1 + 4e^{-0{,}15t})\) splitsen in twee stukken. Dat mag niet: \(\ln(a + b)\) is niet hetzelfde als \(\ln a + \ln b\). Werk dus eerst terug.`,
  },

  'groei-grens': {
    intro: String.raw`<p>Niet alles groeit eindeloos door. Een kop thee koelt af, maar nooit verder dan de temperatuur van de kamer. Het aantal mensen met een nieuwe telefoon groeit, maar nooit boven het aantal mensen dat er is. De hoeveelheid komt steeds dichter bij een grens, maar komt er nooit overheen. Die grens heet de <b>grenswaarde</b>.</p>
      <p>Op het tentamen staat dat er vaak als "hoeveel wordt het <b>op den duur</b>?" Daarmee bedoelen ze: wat gebeurt er als \(t\) heel groot wordt?</p>
      <p>Je ziet dit bij formules met een macht die steeds kleiner wordt, zoals \(e^{-kt}\) of \(g^t\) met \(g\) tussen 0 en 1. Twee vormen kom je vaak tegen:</p>
      <ul><li><b>Begrensde groei</b>: \(N = G - c \cdot e^{-kt}\)</li>
        <li><b>Logistische groei</b>: \(N = \dfrac{G}{1 + c \cdot e^{-kt}}\)</li></ul>
      <p>Een voorbeeld: thee koelt af volgens \(T = 20 + 70 \cdot 0{,}9^t\). Op \(t = 0\) is de thee \(20 + 70 = 90\) graden. Na een tijd is \(0{,}9^t\) bijna 0, en dan blijft er \(20\) graden over: de temperatuur van de kamer.</p>`,
    herken: String.raw`Je leest "hoe groot wordt het aantal op den duur?" of "bereken het maximale aantal volgens deze formule". In de formule staat een macht als \(e^{-0{,}2t}\) of \(0{,}7^t\).`,
    idee: String.raw`<p>Een macht met een groeifactor tussen 0 en 1 wordt steeds kleiner, en komt heel dicht bij 0. Kijk maar: \(0{,}5^1 = 0{,}5\), \(0{,}5^2 = 0{,}25\), en \(0{,}5^{10}\) is nog maar ongeveer \(0{,}001\). Met \(e^{-kt}\) gaat het precies zo.</p>
      <p>Op den duur mag je die macht dus vervangen door 0. Wat er dan van de formule overblijft, is de grenswaarde.</p>`,
    voorbeeldVraag: String.raw`Wat is de grenswaarde van \(N = \dfrac{250\,000}{4 + 21e^{-t}}\)?`,
    voorbeeldUitleg: [
      String.raw`Als de tijd verder loopt, wordt de exponent \(-t\) steeds negatiever. Daardoor wordt \(e^{-t}\) steeds kleiner en komt hij heel dicht bij 0.`,
      String.raw`Vul 0 in voor de e-macht. Onder de streep staat dan \(4 + 21 \cdot 0 = 4\), en daarmee reken je de grens uit.`,
    ],
    stappen: [
      String.raw`Zoek in de formule de macht waar \(t\) in zit: \(g^t\) of een e-macht zoals \(e^{-kt}\).`,
      String.raw`Bedenk wat die macht doet als \(t\) heel groot wordt. Met \(g\) tussen 0 en 1, of met een min in de exponent, gaat hij naar 0.`,
      String.raw`Vervang de macht door 0 en reken uit wat er van de formule overblijft. Dat is de grenswaarde.`,
      String.raw`Let op de eenheid, bijvoorbeeld duizenden of procenten. Schrijf je antwoord in een zin over de situatie.`,
    ],
    valkuil: String.raw`\(t = 0\) invullen in plaats van \(t\) heel groot. Dan vind je de beginwaarde: in het voorbeeld \(\tfrac{250\,000}{25} = 10\,000\), terwijl het op den duur \(62\,500\) wordt.`,
  },

  'sin-minmax': {
    intro: String.raw`<p>Sommige dingen gaan steeds op en neer: het water in een haven, een stoeltje in een reuzenrad, de temperatuur over een dag. De grafiek is dan een golf die zich steeds herhaalt. Zo'n grafiek heet een <b>sinusoïde</b>.</p>
      <p>Je herkent de formule aan de \(\sin\) erin. Meestal heeft hij deze vorm:</p>
      <p class="nb">\(y = a + b \cdot \sin(c(t - d))\)</p>
      <p>In dit onderwerp lees je uit zo'n formule af hoe hoog en hoe laag de golf komt, en hoe lang één golf duurt. Daarvoor heb je drie letters nodig:</p>
      <ul><li>\(a\) is de <b>evenwichtsstand</b>: het midden, waar de golf omheen beweegt.</li>
        <li>\(b\) is de <b>amplitude</b>: hoe ver de golf boven en onder het midden uitkomt.</li>
        <li>\(c\) bepaalt de <b>periode</b>: de tijd van één hele golf. Hoe groter \(c\), hoe sneller de golf gaat en hoe korter de periode.</li></ul>
      <p>De vierde letter, \(d\), schuift de golf alleen naar links of rechts. Voor de hoogste en laagste stand maakt hij niet uit.</p>
      <p>Een voorbeeld: bij \(y = 5 + 2 \cdot \sin(t)\) ligt het midden op 5. De golf komt 2 hoger en 2 lager, dus hij gaat op en neer tussen 3 en 7.</p>`,
    herken: String.raw`Je krijgt een formule met \(\sin\) en een vraag als "Wat is de minimale en de maximale waterstand?", "Bereken de periode" of "Hoe vaak per seconde …?"`,
    idee: String.raw`<p>Alles volgt uit één feit: \(\sin\) zelf komt nooit hoger dan 1 en nooit lager dan \(-1\).</p>
      <ul><li>Is de sinus 1, dan is \(y = a + b\). Dat is het maximum.</li>
        <li>Is de sinus \(-1\), dan is \(y = a - b\). Dat is het minimum.</li></ul>
      <p>Na een ronde van \(2\pi\) begint de sinus opnieuw. Het stuk \(c \cdot t\) is bij \(t = \tfrac{2\pi}{c}\) precies één ronde verder. Daarom is de periode \(\dfrac{2\pi}{c}\).</p>`,
    voorbeeldVraag: String.raw`Gegeven is \(H = 4 + 3{,}5 \sin(0{,}5t)\), met \(t\) in uren. Geef het minimum, het maximum en de periode.`,
    voorbeeldUitleg: [
      String.raw`De sinus komt hoogstens op 1. Dan staat er \(4 + 3{,}5 \cdot 1\): het midden plus de amplitude.`,
      String.raw`De sinus komt laagstens op \(-1\). Dan krijg je het midden min de amplitude.`,
      String.raw`Hier is \(c = 0{,}5\). Eén hele golf duurt \(2\pi\) gedeeld door \(c\), in dezelfde eenheid als \(t\): uren.`,
    ],
    stappen: [
      String.raw`Leg de formule naast \(y = a + b \cdot \sin(c(t - d))\) en lees \(a\), \(b\) en \(c\) af. Staat er alleen \(\sin(ct)\), dan is \(d = 0\).`,
      String.raw`Het maximum is \(a + |b|\) en het minimum is \(a - |b|\). Staat er een min voor \(b\)? Dan blijft de amplitude toch positief, want het gaat om de afstand tot het midden.`,
      String.raw`De periode is \(\dfrac{2\pi}{c}\). Die heeft dezelfde eenheid als \(t\), bijvoorbeeld uren of minuten.`,
      String.raw`Wordt er gevraagd hoe vaak het per tijdseenheid gebeurt? Dat is \(\dfrac{1}{\text{periode}}\). Een periode van een halve seconde betekent 2 keer per seconde.`,
      String.raw`Het gemiddelde over een hele periode is \(a\), het midden. Dat is handig als er naar een gemiddelde of een totaal wordt gevraagd.`,
    ],
    valkuil: String.raw`De periode gelijk stellen aan \(c\). Maar \(c\) zegt hoe snel de golf gaat: hoe groter \(c\), hoe korter de periode. In het voorbeeld is \(c = 0{,}5\), maar de periode is ongeveer \(12{,}57\) uur.`,
  },

  'sin-top': {
    intro: String.raw`<p>Bij een golf wil je vaak weten wanneer hij op zijn hoogst of op zijn laagst is. Wanneer is het hoogwater? Op welk moment van de dag is het het warmst?</p>
      <p>Je werkt weer met de formule \(y = a + b \cdot \sin(c(t - d))\). Daarin is \(d\) het <b>beginpunt</b>: een moment waarop de golf stijgend door het midden gaat. Vanaf daar kun je de hele golf volgen. Eén periode bestaat uit vier gelijke stukken van een kwart periode:</p>
      <ul><li>van het midden omhoog naar de <b>top</b>;</li>
        <li>van de top omlaag terug naar het midden;</li>
        <li>verder omlaag naar het <b>dal</b>;</li>
        <li>en weer omhoog naar het midden. Dan begint alles opnieuw.</li></ul>
      <p>De eerste top ligt dus een kwart periode na \(d\). Het dal ligt drie kwart periode na \(d\). Dat geldt als \(b\) positief is.</p>
      <p>Een voorbeeld: \(d = 2\) en de periode is 12. Een kwart periode is 3. De eerste top ligt dan op \(t = 5\), het dal op \(t = 11\), en de volgende top op \(t = 17\).</p>`,
    herken: String.raw`Je leest "op welke tijdstippen is de temperatuur maximaal?" of "wanneer is de cabine op zijn hoogste punt?". Soms staat er "bereken algebraïsch".`,
    idee: String.raw`<p>Moet je het algebraïsch laten zien? Gebruik dan dat \(\sin\) zijn hoogste waarde 1 heeft bij \(\tfrac12\pi\), en zijn laagste waarde \(-1\) bij \(1\tfrac12\pi\). Stel dus het stuk binnen de sinus gelijk aan \(\tfrac12\pi\):</p>
      <p class="nb">\(c(t - d) = \tfrac12\pi\)</p>
      <p>Dat geeft \(t = d + \tfrac{\pi}{2c}\), en \(\tfrac{\pi}{2c}\) is precies een kwart van de periode \(\tfrac{2\pi}{c}\). Het is dus dezelfde top als met de vier stukken, maar nu met een berekening erbij.</p>`,
    voorbeeldVraag: String.raw`Gegeven is \(H = 100 + 30\sin(\tfrac12(t - \tfrac13\pi))\). Bereken de eerste drie tijdstippen na \(t = 0\) waarop \(H\) maximaal is.`,
    voorbeeldUitleg: [
      String.raw`De sinus is maximaal als wat erin staat gelijk is aan \(\tfrac12\pi\). Stel het stuk binnen de sinus daarom gelijk aan \(\tfrac12\pi\).`,
      String.raw`Vermenigvuldig beide kanten met 2 en tel er \(\tfrac13\pi\) bij op. Dat is de eerste top.`,
      String.raw`De periode is \(2\pi\) gedeeld door \(\tfrac12\), dus \(4\pi\). Tel die twee keer op voor de volgende twee toppen.`,
    ],
    stappen: [
      String.raw`Kijk of \(b\) positief of negatief is. Bij een min voor \(b\) wisselen top en dal van plaats.`,
      String.raw`Stel het stuk binnen de sinus gelijk aan \(\tfrac12\pi\) voor een maximum, of \(1\tfrac12\pi\) voor een minimum. Los daarna \(t\) op. Zonder berekening mag het ook kort: top op \(t = d + \tfrac14 \cdot \text{periode}\).`,
      String.raw`Bereken de periode met \(\dfrac{2\pi}{c}\).`,
      String.raw`Tel hele periodes op voor de volgende toppen. Ligt je eerste antwoord niet in het gevraagde gebied, trek er dan een periode af of tel er een bij.`,
      String.raw`Zet het antwoord om naar de situatie, bijvoorbeeld een kloktijd: \(t = 15\) betekent 15.00 uur.`,
    ],
    valkuil: String.raw`Het stuk binnen de sinus gelijk stellen aan 0. Dan vind je het moment waarop de golf stijgend door het midden gaat, en niet de top. De top ligt een kwart periode later.`,
  },

  'sin-tijdstip': {
    intro: String.raw`<p>Soms wil je weten wanneer een golf een bepaalde hoogte heeft. Wanneer staat het water precies op \(2{,}7\) meter? Hoe lang is de temperatuur boven de 20 graden?</p>
      <p>Teken in gedachten een horizontale lijn op die hoogte. Die lijn snijdt de golf in elke periode meestal <b>twee keer</b>: één keer als de golf stijgt en één keer als hij daalt. Je zoekt dus altijd twee tijdstippen per periode. Alleen precies op de top of in het dal raakt de lijn de golf één keer.</p>
      <p>Daarvoor zijn twee manieren:</p>
      <ul><li><b>Met symmetrie</b>: ken je al één tijdstip, dan spiegel je dat rond de top. Daarna tel je hele periodes op.</li>
        <li><b>Algebraïsch</b>: je zet de sinus alleen en gebruikt \(\sin^{-1}\). Die knop op je rekenmachine geeft bij een sinuswaarde de bijbehorende hoek.</li></ul>
      <p>Een klein voorbeeld: \(\sin(u) = 0{,}5\). De rekenmachine geeft \(u = \sin^{-1}(0{,}5) \approx 0{,}524\). Maar ook \(u = \pi - 0{,}524 \approx 2{,}618\) geeft een sinus van \(0{,}5\). Dat is de tweede oplossing.</p>`,
    herken: String.raw`Je leest "bereken algebraïsch de eerste drie tijdstippen waarop de hoogte … is" of "gedurende hoeveel minuten is … hoger dan …?". Je zoekt dus \(t\) bij een gegeven hoogte.`,
    idee: String.raw`<p>Een sinusoïde is <b>symmetrisch rond elke top</b>. Links en rechts van een top gaat de golf precies hetzelfde. Ligt een tijdstip 1 na de top, dan ligt er 1 vóór de top een tijdstip met dezelfde hoogte.</p>
      <p>De regel \(\sin(\alpha) = \sin(\pi - \alpha)\) zegt hetzelfde, maar dan in de taal van de hoeken. Daarom is \(\pi - \alpha\) altijd de tweede oplossing.</p>`,
    voorbeeldVraag: String.raw`Gegeven is \(D = 13{,}5 + 4\sin(\tfrac{\pi}{3}(t + 2))\). Op \(t = 0{,}5\) is \(D = 15{,}5\). Bereken de eerste drie tijdstippen na \(t = 0{,}5\) waarop \(D = 15{,}5\).`,
    voorbeeldUitleg: [
      String.raw`Eerst de periode: \(2\pi\) gedeeld door \(c = \tfrac{\pi}{3}\). Na elke 6 eenheden herhaalt de golf zich.`,
      String.raw`Zoek een top: daar is het stuk binnen de sinus gelijk aan \(\tfrac12\pi\). Dat geeft \(t + 2 = 1{,}5\).`,
      String.raw`Het bekende tijdstip \(t = 0{,}5\) ligt 1 na de top. Door de symmetrie heeft de golf 1 vóór de top dezelfde hoogte.`,
      String.raw`Tel bij beide tijdstippen steeds een periode op, en kies de eerste drie die na \(t = 0{,}5\) liggen.`,
    ],
    stappen: [
      String.raw`Zet de sinus alleen: \(\sin(c(t - d)) = s\). Het getal \(s\) moet tussen \(-1\) en \(1\) liggen, anders is er geen oplossing.`,
      String.raw`Bereken \(\alpha = \sin^{-1}(s)\). De tweede hoek is \(\pi - \alpha\). Zet je rekenmachine wel op radialen.`,
      String.raw`Stel \(c(t - d)\) gelijk aan elk van de twee hoeken en los \(t\) op. Zo heb je twee tijdstippen in één periode.`,
      String.raw`Tel er hele periodes bij op, of trek ze eraf, tot je de tijdstippen hebt die gevraagd worden.`,
      String.raw`Wordt er gevraagd "hoe lang"? Neem het verschil tussen twee tijdstippen die na elkaar komen. Kijk in de grafiek of de golf daartussen boven of onder de lijn zit.`,
    ],
    valkuil: String.raw`Alleen het antwoord van \(\sin^{-1}\) gebruiken. De lijn snijdt de golf per periode twee keer, dus dan mis je de helft van de tijdstippen. De tweede vind je met \(\pi - \alpha\) of door te spiegelen rond de top.`,
  },
});
