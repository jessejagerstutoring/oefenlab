/*
 * Lesteksten (route Leren) voor Differentiëren: welke regel? (afg-macht, afg-product, opt-afgeleide, afg-ketting, afg-emacht).
 * Eén regel per les, zodat je de regel aan de formule leert herkennen (besluit 6 december 2026, LOGBOEK.md).
 * Zelfde opbouw en velden als voorbeeld.js (zie daar en STIJLGIDS.md 8.0). voorbeeldUitleg hoort bij het eerste voorbeeld in naslag.js.
 */
var LESTEKST = typeof LESTEKST !== 'undefined' ? LESTEKST : {};
Object.assign(LESTEKST, {
  'afg-macht': {
    intro: String.raw`<p>Denk aan een fietstocht door de heuvels. Soms is de weg steil, soms bijna vlak. Met een grafiek is het net zo. Hoe steil de grafiek op één punt is, heet de <b>helling</b>. De <b>afgeleide</b> \(f'(x)\) is een formule die je bij elke \(x\) die helling geeft.</p>
      <p>Hoe je de afgeleide vindt, hangt af van hoe de formule eruitziet. Staan er alleen losse machten van \(x\), zoals \(2x^3 - 5x + 7\)? Dan heb je genoeg aan de <b>machtsregel</b>:</p>
      <p class="nb">\((a \cdot x^n)' = n \cdot a \cdot x^{n-1}\)</p>
      <ul><li>De macht \(n\) komt als factor naar voren.</li>
        <li>De nieuwe macht is één lager.</li>
        <li>Een term met alleen \(x\) wordt een getal: \((5x)' = 5\).</li>
        <li>Een los getal valt weg. Het schuift de grafiek alleen omhoog, en maakt hem niet steiler.</li></ul>
      <p>Een voorbeeld: bij \(f(x) = 2x^3 - 5x + 7\) hoort \(f'(x) = 6x^2 - 5\).</p>`,
    herken: String.raw`Je ziet alleen losse machten van \(x\), zoals \(x^4 - 3x^2 + 2\). Ook \(\dfrac{4}{x}\) en \(3\sqrt{x}\) horen erbij: die schrijf je eerst als macht.`,
    idee: String.raw`<p>Een breuk of een wortel met alleen \(x\) erin kun je ook met de machtsregel differentiëren. Schrijf hem eerst als macht:</p>
      <ul><li>\(\dfrac{4}{x} = 4x^{-1}\), en dat wordt \(-4x^{-2} = -\dfrac{4}{x^2}\).</li>
        <li>\(\sqrt{x} = x^{\frac{1}{2}}\), en dat wordt \(\tfrac{1}{2}x^{-\frac{1}{2}} = \dfrac{1}{2\sqrt{x}}\).</li></ul>
      <p>Staat er iets ingewikkelders, zoals \(x\) keer een e-macht of een breuk met \(x^2 + 4\) in de noemer? Dan heb je een andere regel nodig. Die leer je in de volgende lessen.</p>`,
    voorbeeldVraag: String.raw`Bereken \(f'(2)\) voor \(f(x) = 2x^3 - 5x + 7\).`,
    voorbeeldUitleg: [
      String.raw`Er staan alleen losse machten van \(x\), dus je gebruikt de machtsregel. Bij \(2x^3\) komt de \(3\) naar voren en wordt de macht \(2\).`,
      String.raw`Reken \(3 \cdot 2 = 6\) uit. De \(-5x\) wordt \(-5\), en de \(7\) valt weg.`,
      String.raw`Vul nu \(x = 2\) in de afgeleide in. Dat is de helling van de grafiek in het punt met \(x = 2\).`,
    ],
    stappen: [
      String.raw`Kijk of er alleen losse machten van \(x\) staan. Dan heb je alleen de machtsregel nodig.`,
      String.raw`Schrijf breuken en wortels eerst als macht, zoals \(\dfrac{4}{x} = 4x^{-1}\).`,
      String.raw`Differentieer elke term apart: de macht komt naar voren en wordt één lager.`,
      String.raw`Een los getal valt weg. Moet je de helling in een punt weten? Vul dan in de afgeleide in.`,
    ],
    valkuil: String.raw`De macht niet verlagen. \(2x^3\) wordt \(6x^2\), en niet \(6x^3\).`,
  },

  'afg-product': {
    intro: String.raw`<p>Op het tentamen zie je vaak formules als \(x \cdot e^{-2x}\) of \(x^2 \cdot \sqrt{x + 5}\). Er worden twee stukken met elkaar vermenigvuldigd, en in allebei zit de variabele. Dan heb je de <b>productregel</b> nodig:</p>
      <p class="nb">\((f \cdot g)' = f' \cdot g + f \cdot g'\)</p>
      <p>Je differentieert om de beurt één stuk en laat het andere staan. Daarna tel je de twee uitkomsten op.</p>
      <p>Een voorbeeld: bij \(h(x) = x^2 \cdot (3x - 1)\) is \(f = x^2\) en \(g = 3x - 1\). Dan is \(f' = 2x\) en \(g' = 3\), dus \(h'(x) = 2x(3x - 1) + x^2 \cdot 3\).</p>`,
    herken: String.raw`Je ziet iets met \(x\) keer iets met \(x\), zoals \(5t \cdot e^{-0{,}2t}\) of \(x \cdot \sqrt{2x^2 + 7}\). Staat er alleen een getal voor, zoals \(400 \cdot e^{-0{,}5t}\)? Dan is het géén product in deze zin.`,
    idee: String.raw`<p>Schrijf altijd eerst de vier stukken op: \(f\), \(f'\), \(g\) en \(g'\). Dan vul je ze in de regel in. Zo raak je onderweg niets kwijt.</p>
      <p>Bij een product met een e-macht staat die e-macht daarna in allebei de termen. Haal hem buiten haakjes, dan wordt het verder rekenen veel makkelijker: \(5e^{-0{,}2t} - te^{-0{,}2t} = (5 - t)e^{-0{,}2t}\).</p>`,
    voorbeeldVraag: String.raw`Bepaal de afgeleide van \(f(x) = x^2 \cdot (3x - 1)\).`,
    voorbeeldUitleg: [
      String.raw`Er staat iets met \(x\) keer iets met \(x\), dus je gebruikt de productregel. Schrijf eerst de vier stukken op.`,
      String.raw`Vul ze in: \(f' \cdot g + f \cdot g'\). Eerst differentieer je \(x^2\) en laat je \(3x - 1\) staan, daarna andersom.`,
      String.raw`Werk de haakjes uit: \(6x^2 - 2x + 3x^2 = 9x^2 - 2x\). Hier had je ook eerst de haakjes kunnen uitwerken, maar bij een e-macht of wortel kan dat niet.`,
    ],
    stappen: [
      String.raw`Kijk of er iets met \(x\) keer iets met \(x\) staat. Dan is het de productregel.`,
      String.raw`Schrijf \(f\), \(f'\), \(g\) en \(g'\) apart op.`,
      String.raw`Vul in: \(f' \cdot g + f \cdot g'\). Let op het plusteken.`,
      String.raw`Vereenvoudig. Haal een factor die in allebei de termen staat buiten haakjes, vaak de e-macht.`,
    ],
    valkuil: String.raw`De twee afgeleiden met elkaar vermenigvuldigen. Bij \(x^2 \cdot (3x - 1)\) is \(2x \cdot 3 = 6x\) niet de afgeleide.`,
  },

  'opt-afgeleide': {
    intro: String.raw`<p>Een website heeft na \(t\) uur \(B = \dfrac{40t}{t^2 + 4}\) duizend bezoekers. Zo'n breuk kom je op het tentamen vaak tegen: bij bezoekers, zieken of een rendement. De variabele staat in de noemer, en dan heb je de <b>quotiëntregel</b> nodig:</p>
      <p class="nb">\(\left(\dfrac{t}{n}\right)' = \dfrac{t' \cdot n - t \cdot n'}{n^2}\)</p>
      <p>Hier staat \(t\) voor de teller en \(n\) voor de noemer, dus niet voor de tijd. De regel staat op de formulelijst. Het gaat erom dat je ziet wanneer je hem nodig hebt.</p>
      <p>Een voorbeeld: bij \(B = \dfrac{40t}{t^2 + 4}\) is de teller \(40t\) met afgeleide \(40\), en de noemer \(t^2 + 4\) met afgeleide \(2t\). Dus \(B' = \dfrac{40(t^2 + 4) - 40t \cdot 2t}{(t^2 + 4)^2}\).</p>`,
    herken: String.raw`Je ziet een breuk met de variabele in de noemer, zoals \(\dfrac{40t}{t^2 + 4}\) of \(\dfrac{x - 3}{2x + 1}\). Vaak staat erbij: "Toon aan dat de afgeleide gelijk is aan …".`,
    idee: String.raw`<p>Staat de variabele alleen in de teller, zoals \(\dfrac{x^2 + 3}{5}\)? Dan is het gewoon \(\tfrac{1}{5}(x^2 + 3)\), en heb je de quotiëntregel niet nodig.</p>
      <p>Staat hij in de noemer, schrijf dan eerst de vier stukken op: \(t\), \(t'\), \(n\) en \(n'\). Werk daarna alleen de teller uit. De noemer laat je als kwadraat staan, dat is netter en scheelt werk.</p>`,
    voorbeeldVraag: String.raw`Bereken de afgeleide van \(W = \dfrac{q^2 - 4}{q + 4}\).`,
    voorbeeldUitleg: [
      String.raw`\(W\) is een breuk met \(q\) in de noemer, dus je gebruikt de quotiëntregel. Schrijf eerst de teller, de noemer en hun afgeleiden apart op.`,
      String.raw`Vul de vier stukken in de regel in: \(t' \cdot n - t \cdot n'\) boven de streep, en de noemer in het kwadraat eronder. Zet haakjes om \(q^2 - 4\), want het minteken geldt voor dat hele stuk.`,
      String.raw`Werk alleen de teller uit: \(2q^2 + 8q - q^2 + 4 = q^2 + 8q + 4\). De noemer laat je als kwadraat staan.`,
    ],
    stappen: [
      String.raw`Kijk of er een breuk met de variabele in de noemer staat. Dan is het de quotiëntregel.`,
      String.raw`Schrijf \(t\), \(t'\), \(n\) en \(n'\) apart op.`,
      String.raw`Vul in: \(\dfrac{t' \cdot n - t \cdot n'}{n^2}\). Zet haakjes om elk stuk dat uit meer termen bestaat, vooral na het minteken.`,
      String.raw`Werk de teller uit en laat de noemer als kwadraat staan. Moet je iets aantonen? Schrijf dan elke tussenstap op.`,
    ],
    valkuil: String.raw`Teller en noemer los differentiëren. Bij \(\dfrac{q^2 - 4}{q + 4}\) geeft dat \(\dfrac{2q}{1} = 2q\), en dat is niet de afgeleide.`,
  },

  'afg-ketting': {
    intro: String.raw`<p>Bij \(f(x) = \sqrt{4x^2 + 9}\) staat er iets met \(x\) <b>ín</b> een wortel. De machtsregel werkt dan niet meer: je moet rekening houden met wat er binnen de wortel gebeurt. Daarvoor is de <b>kettingregel</b>: de afgeleide van de buitenkant, keer de afgeleide van de binnenkant.</p>
      <p>Voor een wortel geeft dat deze regel:</p>
      <p class="nb">\(\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}\)</p>
      <p>Hier is \(u\) de binnenkant. Een voorbeeld: bij \(\sqrt{4x^2 + 9}\) is \(u = 4x^2 + 9\) en \(u' = 8x\). De afgeleide is dus \(\dfrac{8x}{2\sqrt{4x^2 + 9}}\).</p>
      <p>Bij een macht van iets werkt het net zo: \(\left((3x + 2)^{-1}\right)' = -1 \cdot (3x + 2)^{-2} \cdot 3\).</p>`,
    herken: String.raw`Je ziet een wortel met meer dan alleen \(x\) erin, zoals \(\sqrt{2x^2 + 1}\), of een macht van iets tussen haakjes, zoals \((3x + 2)^{-2}\).`,
    idee: String.raw`<p>Zoek eerst de binnenkant: alles wat onder de wortel of tussen de haakjes staat. Schrijf \(u\) en \(u'\) op. Vul daarna in de regel in.</p>
      <p>Een wortel van alleen \(x\), zoals \(6\sqrt{x}\), kan ook zonder kettingregel. Dan is de binnenkant gewoon \(x\), met afgeleide \(1\). Schrijf hem dan als \(6x^{\frac{1}{2}}\) en gebruik de machtsregel.</p>`,
    voorbeeldVraag: String.raw`Bereken \(f'(2)\) voor \(f(x) = \sqrt{4x^2 + 9}\).`,
    voorbeeldUitleg: [
      String.raw`Onder de wortel staat meer dan alleen \(x\), dus je gebruikt de kettingregel. De binnenkant is \(4x^2 + 9\). Schrijf die en de afgeleide op.`,
      String.raw`Vul in: \(u'\) boven de streep, \(2\sqrt{u}\) eronder. Daarna kun je de \(8\) en de \(2\) tegen elkaar wegdelen.`,
      String.raw`Vul \(x = 2\) in: onder de wortel staat dan \(16 + 9 = 25\), en \(\sqrt{25} = 5\).`,
    ],
    stappen: [
      String.raw`Kijk of er iets met \(x\) ín een wortel of een macht staat. Dan is het de kettingregel.`,
      String.raw`Schrijf de binnenkant \(u\) en de afgeleide \(u'\) op.`,
      String.raw`Wortel: \(\dfrac{u'}{2\sqrt{u}}\). Macht: \(n \cdot u^{n-1} \cdot u'\).`,
      String.raw`Vereenvoudig en vul in als dat gevraagd wordt.`,
    ],
    valkuil: String.raw`De afgeleide van de binnenkant vergeten. \(\left(\sqrt{4x^2 + 9}\right)'\) is niet \(\dfrac{1}{2\sqrt{4x^2 + 9}}\): de \(8x\) hoort erbij.`,
  },

  'afg-emacht': {
    intro: String.raw`<p>Een nieuwe app heeft na \(t\) maanden \(N = 500 - 400e^{-0{,}5t}\) duizend gebruikers. Hoe snel groeit de app na twee maanden? Daarvoor moet je de e-macht differentiëren. Dat komt bijna in elk tentamen voor: in 21 van de 24 voorbeeldtentamens.</p>
      <p>Het mooie aan de e-macht: hij blijft zichzelf. Er komt alleen de afgeleide van de exponent als factor bij:</p>
      <p class="nb">\(\left(e^{kt}\right)' = k \cdot e^{kt} \qquad \left(e^{u}\right)' = u' \cdot e^{u}\)</p>
      <ul><li>\(\left(e^{-0{,}5t}\right)' = -0{,}5 \cdot e^{-0{,}5t}\)</li>
        <li>\(\left(400e^{-0{,}5t}\right)' = 400 \cdot -0{,}5 \cdot e^{-0{,}5t} = -200e^{-0{,}5t}\)</li>
        <li>\(\left(e^{-t^2 + 4t}\right)' = (-2t + 4) \cdot e^{-t^2 + 4t}\)</li></ul>
      <p>Bij de app is dus \(N' = -400 \cdot -0{,}5 \cdot e^{-0{,}5t} = 200e^{-0{,}5t}\). De \(500\) valt weg, want dat is een los getal.</p>`,
    herken: String.raw`Je ziet een \(e\) met de variabele in de exponent, zoals \(e^{-0{,}5t}\), \(3t \cdot e^{-0{,}4t}\) of \(e^{-t^2 + 4t - 2}\).`,
    idee: String.raw`<p>Op het tentamen komt de e-macht in drie vormen voor. Herken ze, dan weet je meteen wat je moet doen:</p>
      <ul><li><b>Een getal keer een e-macht</b>, zoals \(500 - 400e^{-0{,}5t}\): alleen de e-regel.</li>
        <li><b>Iets met \(t\) keer een e-macht</b>, zoals \(3t \cdot e^{-0{,}4t}\): eerst de productregel, met daarin de e-regel. Haal daarna de e-macht buiten haakjes.</li>
        <li><b>Een hele formule in de exponent</b>, zoals \(e^{-t^2 + 4t - 2}\): de afgeleide van die exponent komt ervoor, hier \(-2t + 4\).</li></ul>
      <p>Handig om te weten: een e-macht is altijd positief en nooit \(0\). Moet je \((1 - 0{,}25t)e^{\ldots} = 0\) oplossen? Dan kijk je alleen naar \(1 - 0{,}25t = 0\).</p>`,
    voorbeeldVraag: String.raw`Bereken de groeisnelheid op \(t = 2\) voor \(N(t) = 500 - 400e^{-0{,}5t}\).`,
    voorbeeldUitleg: [
      String.raw`Groeisnelheid betekent: de afgeleide. De \(500\) valt weg. De e-macht blijft staan, en de \(-0{,}5\) uit de exponent komt er als factor bij.`,
      String.raw`Reken \(-400 \cdot -0{,}5 = 200\) uit. Twee mintekens geven een plus.`,
      String.raw`Vul \(t = 2\) in. In de exponent staat dan \(-0{,}5 \cdot 2 = -1\). Met je rekenmachine is \(200e^{-1} \approx 73{,}6\) duizend gebruikers per maand.`,
    ],
    stappen: [
      String.raw`Kijk of er een e-macht met de variabele in de exponent staat. Dan heb je de e-regel nodig.`,
      String.raw`Staat er iets met \(t\) vóór de e-macht? Dan eerst de productregel.`,
      String.raw`Differentieer de e-macht: de e-macht blijft staan, keer de afgeleide van de exponent.`,
      String.raw`Haal de e-macht buiten haakjes en vul in als dat gevraagd wordt. Onthoud: een e-macht is nooit \(0\).`,
    ],
    valkuil: String.raw`De factor uit de exponent vergeten. \(\left(e^{-0{,}5t}\right)'\) is \(-0{,}5e^{-0{,}5t}\), niet \(e^{-0{,}5t}\). En gebruik geen machtsregel: de exponent komt er niet "naar voren".`,
  },
});
