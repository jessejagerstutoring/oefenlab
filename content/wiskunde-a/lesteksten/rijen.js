/*
 * Lesteksten (route Leren) voor het hoofdstuk 'Rijen en telproblemen': rijen, groei-rij en kans-tellen.
 * Zelfde opbouw en velden als voorbeeld.js; zie STIJLGIDS.md 8.0.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'rijen': {
    intro: String.raw`<p>Een <b>rij</b> is een lijstje getallen dat volgens een vaste regel verdergaat. Denk aan een stapel stoelen die met elke stoel even veel hoger wordt, of aan geld op de bank dat elk jaar groeit. Elk getal in de rij heet een <b>term</b>.</p>
      <p>Om de termen uit elkaar te houden, geef je ze een nummer. \(u_1\) is de eerste term, \(u_2\) de tweede, en \(u_n\) is de term op plek \(n\).</p>
      <p>Op het tentamen kom je twee soorten rijen tegen:</p>
      <ul><li>Een <b>rekenkundige rij</b>: er komt elke keer hetzelfde getal bij. Dat getal heet het <b>verschil</b> \(v\). Bijvoorbeeld \(5, 8, 11, 14, \ldots\) met \(v = 3\).</li>
        <li>Een <b>meetkundige rij</b>: je vermenigvuldigt elke keer met hetzelfde getal. Dat getal heet de <b>reden</b> \(r\). Bijvoorbeeld \(2, 6, 18, 54, \ldots\) met \(r = 3\).</li></ul>
      <p>Een rij kun je op twee manieren beschrijven. Een <b>recursieve formule</b> zegt hoe je van de ene term naar de volgende gaat, zoals \(u_{n+1} = u_n + 3\). Een <b>directe formule</b> geeft meteen elke term, zonder dat je de vorige hoeft te kennen:</p>
      <p class="nb">rekenkundig: \(u_n = u_1 + (n - 1) \cdot v \qquad\) meetkundig: \(u_n = u_1 \cdot r^{n-1}\)</p>
      <p>Waarom \(n - 1\)? Van \(u_1\) naar \(u_n\) zet je \(n - 1\) stappen. Een voorbeeld: in de rij \(5, 8, 11, 14, \ldots\) is \(u_{10} = 5 + 9 \cdot 3 = 32\). Je hoeft dus geen tien termen uit te schrijven.</p>`,
    herken: String.raw`Je ziet een rijtje getallen met puntjes erin, zoals \(3 + 7 + 11 + \ldots + 99\), of een formule met \(u_n\). De vraag is dan een term ver in de rij, of de som van alle termen.`,
    idee: String.raw`<p>Veel termen optellen hoeft niet één voor één. Kijk naar \(3 + 7 + 11 + 15\). De buitenste twee: \(3 + 15 = 18\). De middelste twee: \(7 + 11 = 18\). Elk paar is even groot, dus de som is \(2 \cdot 18 = 36\).</p>
      <p>Zo werkt de somformule voor een rekenkundige rij:</p>
      <p class="nb">\(\text{som} = \tfrac12 \cdot \text{aantal termen} \cdot (\text{eerste} + \text{laatste})\)</p>
      <p>Voor een meetkundige rij staat op de formulelijst \(\text{som} = \dfrac{u_{l+1} - u_e}{r - 1}\). Hierin is \(u_e\) de eerste term en \(u_{l+1}\) de term ná de laatste die je optelt. Met \(n\) termen kun je ook \(u_1 \cdot \dfrac{r^n - 1}{r - 1}\) gebruiken. Dat geeft hetzelfde.</p>`,
    voorbeeldVraag: String.raw`Bereken de som van alle oneven getallen van \(11\) tot en met \(99\).`,
    voorbeeldUitleg: [
      String.raw`De oneven getallen gaan steeds \(2\) omhoog: \(11\), \(13\), \(15\), enzovoort. Er komt elke keer hetzelfde bij, dus de rij is rekenkundig met \(v = 2\).`,
      String.raw`Van \(11\) naar \(99\) zet je \(\tfrac{99 - 11}{2} = 44\) stappen van \(2\). De eerste term telt ook mee, dus je hebt \(45\) termen.`,
      String.raw`Nu vul je de somformule in: de helft van het aantal termen, keer de eerste plus de laatste term.`,
    ],
    stappen: [
      String.raw`Schrijf de eerste paar termen op en kijk wat er tussen twee buren gebeurt. Komt er steeds hetzelfde bij, dan is de rij rekenkundig. Vermenigvuldig je steeds met hetzelfde getal, dan is hij meetkundig.`,
      String.raw`Bepaal het verschil \(v\) (een term min de vorige) of de reden \(r\) (een term gedeeld door de vorige).`,
      String.raw`Bepaal de eerste term en het aantal termen. Bij een rekenkundige rij is het aantal \(\dfrac{\text{laatste} - \text{eerste}}{v} + 1\). De \(+1\) staat er omdat je de eerste term ook meetelt.`,
      String.raw`Wordt er naar één term gevraagd? Gebruik dan de directe formule: \(u_n = u_1 + (n - 1) \cdot v\) of \(u_n = u_1 \cdot r^{n-1}\).`,
      String.raw`Wordt er naar een totaal gevraagd? Gebruik dan de somformule die bij jouw soort rij hoort. Ze staan allebei op de formulelijst.`,
    ],
    valkuil: String.raw`Bij het aantal termen de \(+1\) vergeten. Denk aan een hek van \(10\) meter met om de meter een paal: dat zijn \(10\) stukken hek, maar \(11\) palen, want de eerste paal telt ook mee.`,
  },

  'groei-rij': {
    intro: String.raw`<p>In veel tentamenopgaven verandert iets per maand of per jaar: een salaris, de inkomsten van een app, het bedrag op een spaarrekening. Zet je die bedragen achter elkaar, dan krijg je een rij. Het bedrag in de eerste maand is \(u_1\), in de tweede maand \(u_2\), enzovoort.</p>
      <p>De tekst vertelt je welke soort rij het is. Let op deze woorden:</p>
      <ul><li><b>Elke keer een vast bedrag erbij</b>, zoals "elk jaar € \(200\) meer". Dat is een rekenkundige rij. Het verschil \(v\) is dat vaste bedrag, hier \(v = 200\).</li>
        <li><b>Elke keer een vast percentage erbij of eraf</b>, zoals "elke maand \(3\%\) meer". Dat is een meetkundige rij. De reden \(r\) is dan de groeifactor: \(3\%\) meer geeft \(r = 1{,}03\), en \(5\%\) minder geeft \(r = 0{,}95\).</li></ul>
      <p>Wil je het bedrag in één bepaalde maand weten, dan gebruik je de directe formule, zoals \(u_n = u_1 \cdot r^{n-1}\). Vaak wordt het <b>totaal</b> gevraagd, met de zin "zonder elke maand apart uit te rekenen". Dan tel je alle termen op met een somformule.</p>
      <p>Een voorbeeld: een app verdient in maand \(1\) € \(500\), en daarna elke maand \(3\%\) meer. Dan is \(r = 1{,}03\). In maand \(4\) verdient de app \(u_4 = 500 \cdot 1{,}03^3 \approx 546{,}36\) euro. De macht is \(3\) en niet \(4\): van maand \(1\) naar maand \(4\) groeit het bedrag maar drie keer.</p>`,
    herken: String.raw`Een bedrag of aantal verandert per maand of per jaar, met een vast bedrag of een vast percentage. De vraag is vaak: "Bereken, zonder elke maand apart uit te rekenen, het totaal."`,
    idee: String.raw`<p>Voor een totaal heb je drie dingen nodig: de <b>eerste term</b>, het <b>verschil</b> of de <b>reden</b>, en het <b>aantal termen</b> \(n\). Daarna is het invullen:</p>
      <ul><li>rekenkundig: \(S = \tfrac{n}{2} \cdot (u_1 + u_n)\)</li>
        <li>meetkundig: \(S = \dfrac{u_{n+1} - u_1}{r - 1} = u_1 \cdot \dfrac{r^n - 1}{r - 1}\)</li></ul>
      <p>Op de formulelijst staat de meetkundige formule als \(\dfrac{u_{l+1} - u_e}{r - 1}\). Daarin is \(u_e\) de eerste term en \(u_{l+1}\) de term ná de laatste. Tel je \(24\) maanden op, dan heb je dus \(u_{25}\) nodig.</p>`,
    voorbeeldVraag: String.raw`In week \(1\) worden \(10\,000\) stuks verkocht, daarna elke week \(1\%\) meer. Hoeveel stuks zijn dat in totaal in \(52\) weken?`,
    voorbeeldUitleg: [
      String.raw`Elke week \(1\%\) meer betekent elke week keer \(1{,}01\). De rij is dus meetkundig, begint bij \(10\,000\) en heeft \(52\) termen: week \(1\) tot en met week \(52\).`,
      String.raw`Je vult de somformule voor een meetkundige rij in. Met de formule van de formulelijst kom je op hetzelfde uit: daar staat \(u_{53} - u_1\) in de teller, en \(u_{53} = 10\,000 \cdot 1{,}01^{52}\).`,
      String.raw`Reken het uit met je rekenmachine en rond pas aan het eind af. In totaal zijn het ongeveer \(677\,700\) stuks.`,
    ],
    stappen: [
      String.raw`Schrijf de eerste twee of drie termen op. Zo zie je wat er elke stap gebeurt, en heb je meteen \(u_1\).`,
      String.raw`Bepaal de soort rij. Een vast bedrag erbij is rekenkundig, een vast percentage is meetkundig. Reken een percentage om naar een groeifactor: \(p\%\) meer geeft \(r = 1 + \tfrac{p}{100}\). Staat er een recursieve formule, zoals \(u_{n+1} = 1{,}05 \cdot u_n\), dan lees je \(r\) daar meteen uit af.`,
      String.raw`Tel het aantal termen. Van maand \(1\) tot en met maand \(24\) zijn dat er \(24\). Loopt de telling van maand \(0\) tot en met maand \(24\), dan zijn het er \(25\).`,
      String.raw`Wordt er naar één term gevraagd? Gebruik dan de directe formule. Wordt het totaal gevraagd? Gebruik dan de somformule die bij de soort rij hoort.`,
      String.raw`Rond pas aan het eind af en zet de eenheid erbij, zoals euro of stuks. Bij een macht als \(1{,}01^{52}\) kan tussendoor afronden een flink verschil geven.`,
    ],
    valkuil: String.raw`De macht of het aantal termen één te hoog of te laag nemen. Het bedrag in maand \(24\) is \(u_1 \cdot r^{23}\), want in de eerste maand is er nog niets gegroeid. Maar het totaal van maand \(1\) tot en met \(24\) heeft \(24\) termen, dus in de somformule staat \(r^{24}\).`,
  },

  'kans-tellen': {
    intro: String.raw`<p>Hoeveel pincodes van vier cijfers zijn er? Op hoeveel manieren kies je een team van drie uit tien collega's? Bij zulke vragen ga je <b>tellen</b>, maar slim: zonder alle mogelijkheden op te schrijven.</p>
      <p>De basis is de <b>vermenigvuldigregel</b>: maak je een paar keuzes na elkaar, dan vermenigvuldig je de aantallen per keuze. Een pincode heeft vier plekken met elk \(10\) cijfers. Er zijn dus \(10 \cdot 10 \cdot 10 \cdot 10 = 10^4 = 10\,000\) codes.</p>
      <p>Daarna stel je jezelf steeds één vraag: <b>telt de volgorde?</b></p>
      <ul><li><b>Ja</b>, zoals bij een podium met goud, zilver en brons. Na elke keuze is er één kandidaat minder. Met \(10\) lopers zijn er \(10 \cdot 9 \cdot 8 = 720\) podia. Zet je alle \(n\) dingen op een rij, dan heb je \(n!\) mogelijkheden (spreek uit: \(n\) faculteit). Dat is \(n \cdot (n - 1) \cdots 2 \cdot 1\).</li>
        <li><b>Nee</b>, zoals bij een team. Dan gebruik je \(\binom{n}{k}\) (spreek uit: \(n\) boven \(k\)), op je rekenmachine nCr. Dat telt op hoeveel manieren je \(k\) dingen kiest uit \(n\), zonder op de volgorde te letten.</li></ul>
      <p>Vergelijk die twee eens. Een podium van drie uit \(10\) lopers kan op \(720\) manieren. Een team van drie uit \(10\) collega's op \(\binom{10}{3} = 120\) manieren. Dat is zes keer zo weinig, want elk groepje van drie kun je op \(3 \cdot 2 \cdot 1 = 6\) manieren op een podium zetten.</p>`,
    herken: String.raw`Vragen als "hoeveel verschillende volgordes", "op hoeveel manieren" of "hoeveel codes zijn er". Of een kans bij het pakken van een paar dingen tegelijk, zoals knikkers uit een zak.`,
    idee: String.raw`<p>Met tellen kun je ook een kans uitrekenen. Is elke uitkomst even waarschijnlijk, dan geldt:</p>
      <p class="nb">\(P = \dfrac{\text{aantal gunstige mogelijkheden}}{\text{totaal aantal mogelijkheden}}\)</p>
      <p>Het lastige is meestal het gunstige deel. Stel, je kiest een team van \(3\) uit \(6\) vrouwen en \(4\) mannen, en je wilt precies één man in het team. Kies dan <b>per soort apart</b>: \(\binom{6}{2} = 15\) manieren voor de vrouwen en \(\binom{4}{1} = 4\) voor de man. Elk tweetal vrouwen past bij elke man, dus je <b>vermenigvuldigt</b>: \(15 \cdot 4 = 60\) gunstige teams. Deel dat door het totaal, \(\binom{10}{3}\), en je hebt de kans.</p>`,
    voorbeeldVraag: String.raw`In een zak zitten \(5\) rode en \(4\) blauwe knikkers. Je pakt er \(3\). Bereken de kans op precies \(2\) rode.`,
    voorbeeldUitleg: [
      String.raw`Je pakt een handje van \(3\) knikkers, en de volgorde doet er niet toe. Het totaal aantal handjes is dus \(\binom{9}{3}\): \(3\) uit alle \(9\) knikkers.`,
      String.raw`Gunstig is: \(2\) van de \(5\) rode en \(1\) van de \(4\) blauwe. Je kiest per kleur apart en vermenigvuldigt, want elk tweetal rode past bij elke blauwe.`,
      String.raw`De kans is het aantal gunstige handjes gedeeld door het totaal aantal handjes.`,
    ],
    stappen: [
      String.raw`Bepaal wat je kiest of op een rij zet, en vraag je af: telt de volgorde? Bij een rij, een code of een podium wel. Bij een groepje of een handje niet.`,
      String.raw`Telt de volgorde, vermenigvuldig dan het aantal keuzes per plek, zoals \(10 \cdot 9 \cdot 8\). Mag iets vaker voorkomen, zoals een cijfer in een code, dan blijft het aantal per plek gelijk: \(10^4\).`,
      String.raw`Telt de volgorde niet, gebruik dan \(\binom{n}{k}\), op je rekenmachine nCr. Dat werkt ook bij twee soorten op een rij, zoals \(4\) keer A en \(2\) keer B: je kiest welke \(2\) van de \(6\) plekken een B krijgen, dus \(\binom{6}{2}\).`,
      String.raw`Gaat het om een kans? Tel dan het totaal en het gunstige aantal op dezelfde manier. Kies voor het gunstige aantal per soort apart en vermenigvuldig. De kans is gunstig gedeeld door totaal.`,
      String.raw`Staat er "minstens één"? Reken dan eerst de kans op geen enkele uit en neem \(1 - P(\text{geen})\). Dat is meestal veel minder werk.`,
    ],
    valkuil: String.raw`Bij een groepje toch \(10 \cdot 9 \cdot 8\) rekenen. Dan tel je hetzelfde team van Anna, Bram en Cees zes keer: als ABC, ACB, BAC, enzovoort. Een team heeft geen volgorde, dus je gebruikt \(\binom{10}{3}\).`,
  },
});
