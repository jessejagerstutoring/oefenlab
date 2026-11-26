/*
 * Lesteksten (route Leren): de uitleggende tekst van een les, per onderwerp. Dit bestand is het VOORBEELD voor alle
 * andere lesteksten-bestanden (sinusoïde en stijgen/dalen); niet overschrijven. Zie STIJLGIDS.md 8.0.
 *
 * Velden per onderwerp (alles HTML, wiskunde in \( \) of \[ \]):
 *   intro            de eerste kaart: neemt de leerling mee (wat is het, waarom, de vorm, wat elk deel betekent, een voorbeeld)
 *   herken           (optioneel) 'Zo herken je het' onder de intro
 *   idee             (optioneel) vervangt 'Het idee' als de bestaande tekst de intro zou herhalen
 *   voorbeeldVraag   (optioneel) de vraag van het voorbeeld, met de wiskunde in TeX
 *   voorbeeldUitleg  per regel van het eerste voorbeeld (naslag.js) één zin: wat doe je en waarom; even lang als regels
 *   stappen          'Alles op een rij': de aanpak, elke stap met een zin uitleg
 *   valkuil          waar het vaak misgaat, en waarom
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'sin-abcd': {
    intro: String.raw`<p>Sommige dingen gaan steeds op en neer: het water bij eb en vloed, een stoeltje in een reuzenrad, de temperatuur over een dag. De grafiek daarvan is een golf die zich telkens herhaalt. Zo'n grafiek heet een <b>sinusoïde</b>.</p>
      <p>Wat een sinusoïde anders maakt dan andere functies, is de \(\sin\) in de formule. Die zorgt voor het op en neer gaan. Bijna altijd heeft de formule deze vorm:</p>
      <p class="nb">\(y = a + b \cdot \sin(c(t - d))\)</p>
      <p>Elke letter vertelt je iets over de golf:</p>
      <ul><li>\(a\) is de <b>evenwichtsstand</b>: de hoogte van het midden, waar de golf omheen beweegt.</li>
        <li>\(b\) is de <b>amplitude</b>: hoe ver de golf boven en onder dat midden uitkomt.</li>
        <li>\(c\) hoort bij de <b>periode</b>, de tijd van één hele golf.</li>
        <li>\(d\) is het <b>beginpunt</b>: een moment waarop de golf stijgend door het midden gaat.</li></ul>
      <p>Een voorbeeld: het water in een haven staat op zijn hoogst op 3 meter en op zijn laagst op 1 meter. Het midden ligt dan op 2 meter, dus \(a = 2\). Het water komt 1 meter boven en 1 meter onder dat midden uit, dus \(b = 1\).</p>`,
    herken: String.raw`Je ziet een grafiek die steeds op en neer gaat, of een formule van de vorm \(a + b \cdot \sin(c(t - d))\). De vraag is dan vaak: "Bepaal waarden voor \(a\), \(b\), \(c\) en \(d\)."`,
    idee: String.raw`<p>Om de hele formule op te stellen heb je maar drie dingen nodig: het <b>hoogste</b> punt, het <b>laagste</b> punt en de <b>tijd van één hele golf</b>.</p>
      <p class="nb">\(a = \dfrac{\max + \min}{2} \qquad b = \dfrac{\max - \min}{2} \qquad c = \dfrac{2\pi}{\text{periode}}\)</p>
      <p>Voor \(d\) zoek je het moment waarop de golf stijgend door het midden gaat. Dat ligt altijd een kwart periode vóór een top, en een kwart periode na een dal.</p>`,
    voorbeeldVraag: String.raw`Het minimum is \(0{,}4\) op \(t = 0\) en het maximum is \(7{,}0\) op \(t = 6\), met \(t\) in maanden. Bepaal \(a\), \(b\), \(c\) en \(d\).`,
    voorbeeldUitleg: [
      String.raw`Het midden ligt precies tussen het hoogste en het laagste punt. Tel ze op en deel door 2.`,
      String.raw`De amplitude is de afstand van het midden tot de top. Dat is de helft van het verschil tussen top en dal.`,
      String.raw`Van het dal op \(t = 0\) tot de top op \(t = 6\) is een halve golf. Een hele golf duurt dus 12 maanden.`,
      String.raw`Na het dal gaat de grafiek omhoog. Een kwart periode later, op \(t = 3\), gaat hij stijgend door het midden.`,
    ],
    stappen: [
      String.raw`Zoek het hoogste en het laagste punt. Staan ze niet in de tekst, lees ze dan af uit de grafiek.`,
      String.raw`Het midden ligt precies tussen die twee in: \(a = \dfrac{\max + \min}{2}\).`,
      String.raw`De amplitude is de afstand van het midden tot de top: \(b = \dfrac{\max - \min}{2}\).`,
      String.raw`Bepaal hoe lang één hele golf duurt, bijvoorbeeld van top tot top. Dan is \(c = \dfrac{2\pi}{\text{periode}}\).`,
      String.raw`Zoek een moment waarop de grafiek stijgend door het midden gaat. Dat is \(d\), het beginpunt. Weet je alleen waar een top ligt? Neem dan de top min een kwart periode.`,
    ],
    valkuil: String.raw`Voor \(b\) het hele verschil \(\max - \min\) nemen. Dat is de afstand van dal tot top, en dat is twee keer te veel. De amplitude meet je vanaf het midden.`,
  },

  'opt-helling': {
    intro: String.raw`<p>In dit onderwerp leer je de afgeleide lezen als een soort snelheidsmeter. Je ziet er niet aan hoeveel iets is, maar wel of het op een bepaald moment groeit of krimpt, en hoe snel dat gaat.</p>
      <p>Dat komt op het tentamen vaak terug, in vragen als "Neemt het aantal op \(t = 5\) nog toe?" of "Met hoeveel centimeter per minuut daalt het water?".</p>`,
    voorbeeldVraag: String.raw`Neemt \(B = t \cdot e^{-0{,}25t + 6}\) op \(t = 5\) nog toe?`,
    voorbeeldUitleg: [
      String.raw`Of iets toeneemt, zie je aan de afgeleide. \(B\) is \(t\) keer een e-macht, dus je gebruikt de productregel.`,
      String.raw`Nu vul je \(t = 5\) in de afgeleide in. Precies uitrekenen hoeft niet: \(e^{4{,}75}\) is altijd positief, en \(1 - 0{,}25 \cdot 5\) is negatief. Dus het geheel is negatief.`,
      String.raw`Een negatieve afgeleide betekent: de grafiek gaat daar omlaag. Schrijf je conclusie altijd in een zin op, dat levert op het tentamen ook punten op.`,
    ],
    stappen: [
      String.raw`Bepaal de afgeleide van de formule. Gebruik zo nodig de productregel, de quotiëntregel of de kettingregel.`,
      String.raw`Vul het moment dat gevraagd wordt in de afgeleide in, niet in de formule zelf. De formule vertelt hoeveel, de afgeleide vertelt hoe het verandert.`,
      String.raw`Kijk naar het teken: positief betekent stijgen, negatief betekent dalen. Wordt er naar de snelheid gevraagd? Dan is het getal zelf je antwoord, met de eenheid erbij, bijvoorbeeld "cm per minuut".`,
      String.raw`Sluit af met een zin over de situatie, zoals: "Op \(t = 5\) neemt het aantal al af."`,
    ],
    valkuil: String.raw`Je rekent de afgeleide netjes uit, maar schrijft er geen conclusie bij. Op het tentamen staat er bijna altijd een punt voor die laatste zin, dus die wil je niet laten liggen.`,
  },
});
