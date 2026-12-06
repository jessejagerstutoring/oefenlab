/* Voorbeeldtentamen Wiskunde A, 17 april 2025. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T20 = {
  nr: 20,
  datum: '17 april 2025',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 10, 3: 15, 4: 9, 5: 13, 6: 17 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>De functies \(f\) en \(g\) worden gegeven door \(f(x) = 3x^2 + 7x\) en \(g(x) = x^2 + 3x + 5\).<br>De grafieken van \(f\) en \(g\) hebben twee snijpunten.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het verschil tussen de x-coördinaten van deze twee snijpunten. Geef een benadering van je antwoord afgerond op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ f(x) = g(x) \Leftrightarrow 3x^2 + 7x = x^2 + 3x + 5 \Leftrightarrow 2x^2 + 4x - 5 = 0 \Leftrightarrow x = \frac{-4 \pm \sqrt{16 - 4 \cdot 2 \cdot -5}}{2 \cdot 2} = \frac{-4 \pm \sqrt{56}}{4} \]</p>
<p>Het verschil van de x-coördinaten van de snijpunten is</p>
<p>\[ \frac{-4 + \sqrt{56}}{4} - \frac{-4 - \sqrt{56}}{4} = -\frac{4}{4} + \frac{\sqrt{56}}{4} - \left(-\frac{4}{4} - \frac{\sqrt{56}}{4}\right) = -1 + \frac{\sqrt{56}}{4} + 1 + \frac{\sqrt{56}}{4} = \frac{\sqrt{56}}{2} \;\left(= \sqrt{14}\right) \approx 3{,}7417 \]</p>`,
        },
        {
          deel: 'b',
          punten: 7,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door</p>
<p>\[ h(x) = \frac{x - 3}{2x - 1} \]</p>
<p>Er zijn twee punten op de grafiek van \(h\) waarvoor geldt dat de helling van de raaklijn aan de grafiek van \(h\) in dit punt gelijk is aan 5.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het verschil tussen de y-coördinaten van deze twee punten.</p>`,
          uitwerking: String.raw`<p>\[ h'(x) = \frac{1 \cdot (2x - 1) - (x - 3) \cdot 2}{(2x - 1)^2} = \frac{2x - 1 - 2x + 6}{(2x - 1)^2} = \frac{5}{(2x - 1)^2} \]</p>
<p>\[ h'(x) = 5 \Leftrightarrow (2x - 1)^2 = 1 \]</p>
<p>Dit geeft \(2x - 1 = 1 \Leftrightarrow 2x = 2 \Leftrightarrow x = 1\) of \(2x - 1 = -1 \Leftrightarrow 2x = 0 \Leftrightarrow x = 0\)</p>
<p class="alt">Kan ook:</p>
<p>\[ (2x - 1)^2 = 1 \Leftrightarrow 4x^2 - 4x + 1 = 1 \Leftrightarrow 4x^2 - 4x = 0 \Leftrightarrow 4x(x - 1) = 0 \Leftrightarrow x = 0 \vee x = 1 \]</p>
<p>\(h(0) = \frac{-3}{-1} = 3\), \(h(1) = \frac{-2}{1} = -2\), het verschil tussen de y-waarden is dus \(3 - (-2) = 5\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Los algebraïsch op: \(32^x = 8^{x-1}\)</p>`,
          uitwerking: String.raw`<p>\[ \begin{aligned} 32^x = 8^{x-1} &\Leftrightarrow 32^x = 8^x \cdot 8^{-1} \Leftrightarrow 32^x = \tfrac{1}{8} \cdot 8^x \Leftrightarrow \left(\frac{32^x}{8^x}\right) = \frac{1}{8} \Leftrightarrow \left(\frac{32}{8}\right)^x = \frac{1}{8} \Leftrightarrow 4^x = \frac{1}{8} \\ &\Leftrightarrow \left(2^2\right)^x = \left(\tfrac{1}{2}\right)^3 \Leftrightarrow 2^{2x} = 2^{-3} \Leftrightarrow 2x = -3 \Leftrightarrow x = -\tfrac{3}{2} \end{aligned} \]</p>
<p>of \(x = {}^{4}\!\log\left(\frac{1}{8}\right) = -\frac{3}{2}\)</p>
<p class="alt">Kan ook:</p>
<p>\[ 32^x = 8^{x-1} \Leftrightarrow \left(2^5\right)^x = \left(2^3\right)^{x-1} \Leftrightarrow 2^{5x} = 2^{3x-3} \Leftrightarrow 5x = 3x - 3 \Leftrightarrow 2x = -3 \Leftrightarrow x = -\tfrac{3}{2} \]</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Stroomvoorziening voor een eiland',
      intro: String.raw`<p>In de figuur hieronder geeft de lijn door de punten \(A\), \(P\) en \(B\) een rechte kustlijn weer.<br>Op punt \(A\) bevindt zich een elektriciteitscentrale.<br>Op punt \(C\) ligt een eiland in de zee, op 3 km uit de kust, recht voor punt \(B\).<br>De afstand tussen de elektriciteitscentrale in punt \(A\) en punt \(B\) is 6 km.</p>
<figure class="tfig"><svg viewBox="0 0 520 210" role="img" aria-label="Rechte kustlijn met de punten A, P en B; AB = 6 km, AP = x en PB = 6 − x. Het eiland C ligt 3 km recht voor B. De lijnstukken AC (lengte a), PC en BC zijn getekend."><line x1="50" y1="175" x2="480" y2="175" stroke="#9aa0b4" stroke-width="1.5"/><line x1="100" y1="175" x2="412" y2="19" stroke="#2563eb" stroke-width="2.5"/><line x1="282" y1="175" x2="412" y2="19" stroke="#2563eb" stroke-width="2.5"/><line x1="412" y1="175" x2="412" y2="19" stroke="#2563eb" stroke-width="2.5"/><circle cx="100" cy="175" r="4.5" fill="#2563eb"/><circle cx="282" cy="175" r="4.5" fill="#2563eb"/><circle cx="412" cy="175" r="4.5" fill="#2563eb"/><circle cx="412" cy="19" r="4.5" fill="#2563eb"/><text x="100" y="197" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">A</text><text x="282" y="197" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">P</text><text x="412" y="197" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">B</text><text x="412" y="9" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">C</text><text x="234.4" y="94.8" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">a</text><text x="422" y="102" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="start">3</text><text x="191" y="197" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">x</text><text x="347" y="197" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">6 − x</text></svg></figure>
<p>Er moet een kabel aangelegd worden van \(A\) naar \(C\) om het eiland te voorzien van elektriciteit. Hiervoor worden drie trajecten onderzocht:</p>
<ul>
<li>direct van \(A\) naar \(C\) onder de zee</li>
<li>van \(A\) eerst langs de kust naar \(B\) en dan onder de zee naar \(C\)</li>
<li>van \(A\) eerst langs de kust naar een punt \(P\) ergens tussen \(A\) en \(B\) en dan onder de zee naar \(C\).</li>
</ul>
<p>De kosten voor het leggen van de kabel langs de kust zijn 40.000 euro per kilometer.<br>De kosten voor het leggen van de kabel onder zee zijn 50.000 euro per kilometer.</p>
<p>Volgens de stelling van Pythagoras geldt dat \(a\), de afstand in km tussen \(A\) en \(C\), gelijk is aan \(\sqrt{6^2 + 3^2} = \sqrt{45}\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken voor welk van de eerste twee trajecten de kosten van de aanleg van de kabel het laagst zijn.</p>`,
          uitwerking: String.raw`<p>De kosten in euro's voor het traject van \(A\) direct naar \(C\) zijn \(\sqrt{45} \times 50\,000 \approx 335\,410\).</p>
<p>De kosten in euro's voor het traject van \(A\) via \(B\) naar \(C\) zijn \(6 \times 40\,000 + 3 \times 50\,000 = 390\,000\).</p>
<p>Het directe traject heeft dus de laagste kosten.</p>`,
        },
        {
          deel: 'b',
          punten: 8,
          voor: String.raw`<p>De afstand in km tussen \(A\) en \(P\) noemen we \(x\). De kosten (in tienduizenden euro's) voor de aanleg van de kabel langs het derde traject worden dan gegeven door</p>
<p>\[ K = 4x + 5\sqrt{x^2 - 12x + 45} \]</p>
<p>Dit hoeft u niet aan te tonen.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale kosten als de kabel langs het derde traject wordt aangelegd.</p>`,
          uitwerking: String.raw`<p>\[ \frac{\text{d}K}{\text{d}x} = 4 + 5 \cdot \frac{2x - 12}{2\sqrt{x^2 - 12x + 45}} = 4 + 5 \cdot \frac{x - 6}{\sqrt{x^2 - 12x + 45}} = 4 + \frac{5x - 30}{\sqrt{x^2 - 12x + 45}} \]</p>
<p>\[ \frac{\text{d}K}{\text{d}x} = 0 \Leftrightarrow \frac{5x - 30}{\sqrt{x^2 - 12x + 45}} = -4 \Leftrightarrow 5x - 30 = -4\sqrt{x^2 - 12x + 45} \]</p>
<p>Kwadrateren geeft</p>
<p>\[ \begin{aligned} (5x - 30)^2 = 16\left(x^2 - 12x + 45\right) &\Leftrightarrow 25x^2 - 300x + 900 = 16x^2 - 192x + 720 \\ &\Leftrightarrow 9x^2 - 108x + 180 = 0 \Leftrightarrow x^2 - 12x + 20 = 0 \Leftrightarrow (x - 2)(x - 10) = 0 \Leftrightarrow x = 2 \vee x = 10 \end{aligned} \]</p>
<p>Mag uiteraard ook met de abc-formule.</p>
<p>\(x = 10\) geeft \(\frac{\text{d}K}{\text{d}x} = 4 + \frac{20}{\sqrt{25}} = 8\), de enige oplossing die voldoet is \(x = 2\).</p>
<p class="alt">Kan ook:</p>
<p>\(x = 10\) geeft duidelijk een omweg met hogere kosten, of: \(P\) ligt tussen \(A\) en \(B\), dus de formule geldt alleen voor \(0 &lt; x &lt; 6\).</p>
<p>\(x = 2\) geeft \(K = 4 \cdot 2 + 5 \cdot \sqrt{4 - 24 + 45} = 8 + 5\sqrt{25} = 33\), de kosten zijn dan 330 000 euro.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Kostelijke desserts',
      intro: String.raw`<p>De eigenaresse van een klein hotel serveert haar gasten 's avonds maaltijden voor een vaste prijs, inclusief een dessert of een koffie als afsluiting.<br>Uit ervaring weet ze dat de kans dat een gast een dessert neemt, voor iedere gast gelijk is aan 0,8.</p>
<p>Op een bepaalde dag verblijven er 10 gasten in het hotel.<br>Het aantal gasten dat een dessert bestelt, is een toevalsvariabele \(X\).<br>Uit de bovenstaande gegevens volgt dat \(P(X = 10) \approx 0{,}11\) en \(P(X = 9) \approx 0{,}27\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Toon dit aan door deze kansen afgerond op 4 cijfers achter de komma te berekenen.</p>`,
          uitwerking: String.raw`<p>\[ P(X = 10) = 0{,}8^{10} \approx 0{,}1074; \quad P(X = 9) = \binom{10}{1} \cdot 0{,}8^9 \cdot 0{,}2^1 = 10 \cdot 0{,}8^9 \cdot 0{,}2 \approx 0{,}2684 \]</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat minder dan 9 van deze 10 gasten een dessert bestellen. Geef uw antwoord afgerond op 2 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ \begin{aligned} P(X &lt; 9) &= P(X \le 8) = 1 - \big(P(X = 9) + P(X = 10)\big) \\ &\approx 1 - (0{,}2684 + 0{,}1074) = 1 - 0{,}3758 = 0{,}6242 \approx 0{,}62 \end{aligned} \]</p>
<p class="alt">Kan ook:</p>
<p>\[ 1 - \big(P(X = 9) + P(X = 10)\big) \approx 1 - (0{,}27 + 0{,}11) = 1 - 0{,}38 = 0{,}62 \]</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Als de hoteleigenaar de desserts van tevoren klaarmaakt, kost dit haar 5 euro per dessert. Als ze de desserts klaarmaakt nadat de gasten deze hebben besteld, kost dit haar 9 euro per dessert. Omdat ze altijd een grote kan koffie klaarmaakt voor later op de avond, kost het haar niets extra om koffie te serveren.</p>
<p>Als de hoteleigenaar 8 desserts van tevoren klaarmaakt, kunnen de kosten voor de desserts 40 euro, 49 euro of 58 euro bedragen, afhankelijk van het aantal gasten dat een dessert bestelt.</p>`,
          tekst: String.raw`<p>Bereken de verwachte kosten voor de desserts als de hoteleigenaar 8 desserts van tevoren bereidt.</p>`,
          uitwerking: String.raw`<p>De kosten voor de desserts noteren we met \(K\).</p>
<p>\(X \le 8\) geeft \(K = 8 \times 5 = 40\); \(X = 9\) geeft \(K = 40 + 9 = 49\); \(X = 10\) geeft \(K = 40 + 2 \cdot 9 = 58\)</p>
<p>\[ \begin{aligned} E(K) &= 40 \cdot P(K = 40) + 49 \cdot P(K = 49) + 58 \cdot P(K = 58) \\ &= 40 \cdot P(X \le 8) + 49 \cdot P(X = 9) + 58 \cdot P(X = 10) \\ &\approx 40 \cdot 0{,}6242 + 49 \cdot 0{,}2684 + 58 \cdot 0{,}1074 = 44{,}3488 \end{aligned} \]</p>
<p class="alt">Kan ook:</p>
<p>\[ 40 \cdot 0{,}62 + 49 \cdot 0{,}27 + 58 \cdot 0{,}11 = 44{,}41 \]</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Op een andere dag bereidt de hoteleigenaar 10 desserts van tevoren, 5 met aardbeien en 5 met bananen. Helaas nemen slechts 7 gasten een dessert, dus blijven er 3 desserts over.</p>`,
          tekst: String.raw`<p>Bereken de kans dat er precies één dessert met bananen overblijft, ervan uitgaande dat deze 7 gasten hun desserts willekeurig kiezen.</p>`,
          uitwerking: String.raw`<p>Voor de drie overgebleven desserts geldt:</p>
<p>\[ P(\text{eerste banaan, tweede aardbei, derde aardbei}) = \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} \]</p>
<p>Bij deze manier van rekenen kunnen ook het tweede en het derde dessert met banaan zijn.</p>
<p>De kans dat één van de overgebleven desserts met banaan en de andere twee met aardbei zijn, is dus</p>
<p>\[ \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} + \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} + \frac{5}{10} \cdot \frac{4}{9} \cdot \frac{5}{8} = 3 \cdot \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{5}{12} \approx 0{,}4167 \]</p>
<p class="alt">Kan ook:</p>
<p>\[ \frac{\binom{5}{1} \cdot \binom{5}{2}}{\binom{10}{3}} = \frac{5 \cdot 10}{120} = \frac{5}{12} \]</p>
<p class="alt">Kan ook:</p>
<p>Als er precies één dessert met banaan overblijft, worden er 4 desserts met banaan en 3 desserts met aardbei gekozen. De kans hierop is</p>
<p>\[ \frac{\binom{5}{4} \cdot \binom{5}{3}}{\binom{10}{7}} = \frac{5 \cdot 10}{120} = \frac{5}{12} \]</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Eb en vloed in een waterloopkundig laboratorium',
      intro: String.raw`<p>In een waterloopkundig laboratorium wordt het effect van eb en vloed in een zeearm onderzocht. Daarvoor wordt een grote waterbak gemaakt waarin de getijdestromen in de zeearm worden gesimuleerd. De figuur hieronder geeft het verband weer tussen de hoogte van het water in centimeters (\(H\)) en de tijd in minuten (\(t\)) voor één van de meetpunten in de waterbak.</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Grafiek van de waterhoogte H (cm) tegen de tijd t (min): een sinusgrafiek tussen 30 en 120 met toppen bij t = 3, 15 en 27 en dalen bij t = 9 en 21"><line x1="50" y1="276" x2="50" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="63.3" y1="276" x2="63.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="76.5" y1="276" x2="76.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="89.8" y1="276" x2="89.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="103" y1="276" x2="103" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="116.3" y1="276" x2="116.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="129.5" y1="276" x2="129.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="142.8" y1="276" x2="142.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="156" y1="276" x2="156" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="169.3" y1="276" x2="169.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="182.5" y1="276" x2="182.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="195.8" y1="276" x2="195.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="209" y1="276" x2="209" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="222.3" y1="276" x2="222.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="235.5" y1="276" x2="235.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="248.8" y1="276" x2="248.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="262" y1="276" x2="262" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="275.3" y1="276" x2="275.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="288.5" y1="276" x2="288.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="301.8" y1="276" x2="301.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="315" y1="276" x2="315" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="328.3" y1="276" x2="328.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="341.5" y1="276" x2="341.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="354.8" y1="276" x2="354.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="368" y1="276" x2="368" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="381.3" y1="276" x2="381.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="394.5" y1="276" x2="394.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="407.8" y1="276" x2="407.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="421" y1="276" x2="421" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="434.3" y1="276" x2="434.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="447.5" y1="276" x2="447.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="460.8" y1="276" x2="460.8" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="474" y1="276" x2="474" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="487.3" y1="276" x2="487.3" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="500.5" y1="276" x2="500.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="276" x2="500.5" y2="276" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="260" x2="500.5" y2="260" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="244" x2="500.5" y2="244" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="228" x2="500.5" y2="228" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="212" x2="500.5" y2="212" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="196" x2="500.5" y2="196" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="180" x2="500.5" y2="180" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="164" x2="500.5" y2="164" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="148" x2="500.5" y2="148" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="132" x2="500.5" y2="132" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="116" x2="500.5" y2="116" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="100" x2="500.5" y2="100" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="84" x2="500.5" y2="84" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="68" x2="500.5" y2="68" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="52" x2="500.5" y2="52" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="36" x2="500.5" y2="36" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="20" x2="500.5" y2="20" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="260" x2="508.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="76.5" y1="276" x2="76.5" y2="10" stroke="#9aa0b4" stroke-width="1.5"/><path d="M508.5 260 l-7 -4 v8 z" fill="#9aa0b4"/><path d="M76.5 6 l-4 7 h8 z" fill="#9aa0b4"/><text x="69.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">0</text><text x="103" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">2</text><text x="129.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">4</text><text x="156" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">6</text><text x="182.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">8</text><text x="209" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">10</text><text x="235.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">12</text><text x="262" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">14</text><text x="288.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">16</text><text x="315" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">18</text><text x="341.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">20</text><text x="368" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">22</text><text x="394.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">24</text><text x="421" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">26</text><text x="447.5" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">28</text><text x="474" y="276" font-size="13" fill="#4b4f63" text-anchor="middle">30</text><text x="71.5" y="232.5" font-size="13" fill="#4b4f63" text-anchor="end">20</text><text x="71.5" y="200.5" font-size="13" fill="#4b4f63" text-anchor="end">40</text><text x="71.5" y="168.5" font-size="13" fill="#4b4f63" text-anchor="end">60</text><text x="71.5" y="136.5" font-size="13" fill="#4b4f63" text-anchor="end">80</text><text x="71.5" y="104.5" font-size="13" fill="#4b4f63" text-anchor="end">100</text><text x="71.5" y="72.5" font-size="13" fill="#4b4f63" text-anchor="end">120</text><text x="71.5" y="40.5" font-size="13" fill="#4b4f63" text-anchor="end">140</text><text x="84.5" y="22" font-size="14" font-weight="700" fill="#4b4f63">H</text><text x="505.8" y="252" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">t</text><path d="M52.7 198.2L53.8 196.3L54.9 194.3L56 192.2L57.1 189.9L58.2 187.6L59.3 185.2L60.4 182.7L61.6 180.1L62.7 177.4L63.8 174.7L64.9 171.9L66 169L67.1 166.1L68.2 163.1L69.3 160.1L70.5 157L71.6 153.9L72.7 150.8L73.8 147.7L74.9 144.5L76 141.4L77.1 138.2L78.2 135L79.4 131.9L80.5 128.7L81.6 125.6L82.7 122.5L83.8 119.5L84.9 116.5L86 113.5L87.2 110.6L88.3 107.7L89.4 104.9L90.5 102.2L91.6 99.5L92.7 97L93.8 94.5L94.9 92L96.1 89.7L97.2 87.5L98.3 85.4L99.4 83.4L100.5 81.5L101.6 79.7L102.7 78L103.8 76.5L105 75L106.1 73.7L107.2 72.6L108.3 71.5L109.4 70.6L110.5 69.8L111.6 69.2L112.8 68.7L113.9 68.3L115 68.1L116.1 68L117.2 68.1L118.3 68.2L119.4 68.6L120.5 69L121.7 69.6L122.8 70.4L123.9 71.2L125 72.3L126.1 73.4L127.2 74.7L128.3 76.1L129.4 77.6L130.6 79.2L131.7 81L132.8 82.8L133.9 84.8L135 86.9L136.1 89.1L137.2 91.4L138.4 93.8L139.5 96.2L140.6 98.8L141.7 101.4L142.8 104.1L143.9 106.9L145 109.8L146.1 112.7L147.3 115.6L148.4 118.6L149.5 121.7L150.6 124.7L151.7 127.8L152.8 131L153.9 134.1L155 137.3L156.2 140.5L157.3 143.6L158.4 146.8L159.5 149.9L160.6 153L161.7 156.1L162.8 159.2L164 162.2L165.1 165.2L166.2 168.2L167.3 171.1L168.4 173.9L169.5 176.7L170.6 179.3L171.7 182L172.9 184.5L174 186.9L175.1 189.3L176.2 191.5L177.3 193.7L178.4 195.8L179.5 197.7L180.6 199.5L181.8 201.3L182.9 202.9L184 204.4L185.1 205.7L186.2 206.9L187.3 208L188.4 209L189.5 209.8L190.7 210.5L191.8 211.1L192.9 211.5L194 211.8L195.1 212L196.2 212L197.3 211.9L198.5 211.6L199.6 211.2L200.7 210.6L201.8 210L202.9 209.1L204 208.2L205.1 207.1L206.2 205.9L207.4 204.6L208.5 203.1L209.6 201.5L210.7 199.8L211.8 198L212.9 196L214 194L215.1 191.9L216.3 189.6L217.4 187.3L218.5 184.8L219.6 182.3L220.7 179.7L221.8 177L222.9 174.3L224.1 171.5L225.2 168.6L226.3 165.7L227.4 162.7L228.5 159.7L229.6 156.6L230.7 153.5L231.8 150.4L233 147.2L234.1 144.1L235.2 140.9L236.3 137.7L237.4 134.6L238.5 131.4L239.6 128.3L240.7 125.2L241.9 122.1L243 119L244.1 116L245.2 113.1L246.3 110.2L247.4 107.3L248.5 104.5L249.7 101.8L250.8 99.2L251.9 96.6L253 94.1L254.1 91.7L255.2 89.4L256.3 87.2L257.4 85.1L258.6 83.1L259.7 81.2L260.8 79.5L261.9 77.8L263 76.3L264.1 74.9L265.2 73.6L266.3 72.4L267.5 71.4L268.6 70.5L269.7 69.7L270.8 69.1L271.9 68.6L273 68.3L274.1 68.1L275.3 68L276.4 68.1L277.5 68.3L278.6 68.6L279.7 69.1L280.8 69.7L281.9 70.5L283 71.4L284.2 72.4L285.3 73.6L286.4 74.9L287.5 76.3L288.6 77.8L289.7 79.5L290.8 81.2L291.9 83.1L293.1 85.1L294.2 87.2L295.3 89.4L296.4 91.7L297.5 94.1L298.6 96.6L299.7 99.2L300.8 101.8L302 104.5L303.1 107.3L304.2 110.2L305.3 113.1L306.4 116L307.5 119L308.6 122.1L309.8 125.2L310.9 128.3L312 131.4L313.1 134.6L314.2 137.7L315.3 140.9L316.4 144.1L317.5 147.2L318.7 150.4L319.8 153.5L320.9 156.6L322 159.7L323.1 162.7L324.2 165.7L325.3 168.6L326.4 171.5L327.6 174.3L328.7 177L329.8 179.7L330.9 182.3L332 184.8L333.1 187.3L334.2 189.6L335.4 191.9L336.5 194L337.6 196L338.7 198L339.8 199.8L340.9 201.5L342 203.1L343.1 204.6L344.3 205.9L345.4 207.1L346.5 208.2L347.6 209.1L348.7 210L349.8 210.6L350.9 211.2L352 211.6L353.2 211.9L354.3 212L355.4 212L356.5 211.8L357.6 211.5L358.7 211.1L359.8 210.5L361 209.8L362.1 209L363.2 208L364.3 206.9L365.4 205.7L366.5 204.4L367.6 202.9L368.7 201.3L369.9 199.5L371 197.7L372.1 195.8L373.2 193.7L374.3 191.5L375.4 189.3L376.5 186.9L377.6 184.5L378.8 182L379.9 179.3L381 176.7L382.1 173.9L383.2 171.1L384.3 168.2L385.4 165.2L386.5 162.2L387.7 159.2L388.8 156.1L389.9 153L391 149.9L392.1 146.8L393.2 143.6L394.3 140.5L395.5 137.3L396.6 134.1L397.7 131L398.8 127.8L399.9 124.7L401 121.7L402.1 118.6L403.2 115.6L404.4 112.7L405.5 109.8L406.6 106.9L407.7 104.1L408.8 101.4L409.9 98.8L411 96.2L412.1 93.8L413.3 91.4L414.4 89.1L415.5 86.9L416.6 84.8L417.7 82.8L418.8 81L419.9 79.2L421.1 77.6L422.2 76.1L423.3 74.7L424.4 73.4L425.5 72.3L426.6 71.2L427.7 70.4L428.8 69.6L430 69L431.1 68.6L432.2 68.2L433.3 68.1L434.4 68L435.5 68.1L436.6 68.3L437.7 68.7L438.9 69.2L440 69.8L441.1 70.6L442.2 71.5L443.3 72.6L444.4 73.7L445.5 75L446.7 76.5L447.8 78L448.9 79.7L450 81.5L451.1 83.4L452.2 85.4L453.3 87.5L454.4 89.7L455.6 92L456.7 94.5L457.8 97L458.9 99.5L460 102.2L461.1 104.9L462.2 107.7L463.3 110.6L464.5 113.5L465.6 116.5L466.7 119.5L467.8 122.5L468.9 125.6L470 128.7L471.1 131.9L472.3 135L473.4 138.2L474.5 141.4L475.6 144.5L476.7 147.7L477.8 150.8L478.9 153.9L480 157L481.2 160.1L482.3 163.1L483.4 166.1L484.5 169L485.6 171.9L486.7 174.7L487.8 177.4L488.9 180.1L490.1 182.7L491.2 185.2L492.3 187.6L493.4 189.9L494.5 192.2L495.6 194.3L496.7 196.3L497.9 198.2" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/></svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>Bij deze figuur hoort een formule van de vorm \(H = a + b\sin\big(c(t - d)\big)\).</p>`,
          tekst: String.raw`<p>Bepaal met behulp van de figuur waarden van \(a\), \(b\), \(c\) en \(d\) die in deze formule passen.</p>`,
          uitwerking: String.raw`<p>Aflezen uit de figuur: de maximumwaarde van \(H\) is 120 cm en de minimale waarde van \(H\) is 30 cm.</p>
<p>Dit geeft \(a = \text{evenwichtsstand} = \frac{120 + 30}{2} = 75\)</p>
<p>\(b = \text{amplitude} = 120 - 75 = 45\) \(\left(= \frac{120 - 30}{2} = 75 - 30\right)\)</p>
<p>De periode is 12 minuten (bijvoorbeeld de afstand tussen twee opeenvolgende maxima).</p>
<p>\[ \text{periode} = \frac{2\pi}{c} \Leftrightarrow c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{12} = \frac{1}{6}\pi \]</p>
<p>De grafiek gaat op \(t = 0\) stijgend door de evenwichtsstand, dus \(d = 0\).</p>
<p>Ook: de grafiek gaat op \(t = 12\) stijgend door de evenwichtsstand, dus \(d = 12\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Bij een ander onderzoek wordt het verband tussen de hoogte van het water en de tijd op dit meetpunt gegeven door de formule \(H = 100 + 30\sin\left(\frac{1}{2}\left(t - \frac{1}{3}\pi\right)\right)\).<br>In deze formule is \(H\) weer de hoogte van het water in centimeters en is \(t\) weer de tijd in minuten.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de eerste drie tijdstippen na \(t = 0\) waarop de hoogte van het water maximaal is.</p>`,
          uitwerking: String.raw`<p>De periode is \(\dfrac{2\pi}{\frac{1}{2}} = 2\pi \cdot 2 = 4\pi\).</p>
<p>\(H\) is voor het eerst maximaal op \(\frac{1}{4}\) periode nadat \(H\) voor het eerst door de evenwichtsstand gaat, dat is als \(t = \frac{1}{3}\pi + \frac{1}{4} \cdot 4\pi = 1\tfrac{1}{3}\pi\).</p>
<p>De eerste drie tijdstippen na \(t = 0\) waarop \(H\) maximaal is, zijn dus</p>
<p>\[ t = 1\tfrac{1}{3}\pi, \quad t = 1\tfrac{1}{3}\pi + 4\pi = 5\tfrac{1}{3}\pi \quad \text{en} \quad t = 5\tfrac{1}{3}\pi + 4\pi = 9\tfrac{1}{3}\pi \]</p>
<p class="alt">Kan ook:</p>
<p>\(H\) is maximaal als</p>
<p>\[ \begin{aligned} \sin\left(\tfrac{1}{2}\left(t - \tfrac{1}{3}\pi\right)\right) = 1 &\Leftrightarrow \sin\left(\tfrac{1}{2}\left(t - \tfrac{1}{3}\pi\right)\right) = \sin\left(\tfrac{1}{2}\pi\right) \\ \tfrac{1}{2}\left(t - \tfrac{1}{3}\pi\right) = \tfrac{1}{2}\pi &\Leftrightarrow t - \tfrac{1}{3}\pi = \pi \Leftrightarrow t = \tfrac{4}{3}\pi \end{aligned} \]</p>
<p>De periode is \(\dfrac{2\pi}{\frac{1}{2}} = 2\pi \cdot 2 = 4\pi\).</p>
<p>De eerste drie tijdstippen na \(t = 0\) waarop \(H\) maximaal is, zijn dus</p>
<p>\[ t = \tfrac{4}{3}\pi = 1\tfrac{1}{3}\pi, \quad t = 1\tfrac{1}{3}\pi + 4\pi = 5\tfrac{1}{3}\pi \quad \text{en} \quad t = 5\tfrac{1}{3}\pi + 4\pi = 9\tfrac{1}{3}\pi \]</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Het gewicht van de 20-jarigen',
      intro: String.raw`<p>In het jaar 2000 werd in land L een landelijk onderzoek uitgevoerd naar de gezondheid van 20-jarigen. In dit onderzoek werd vastgesteld dat het gewicht van de 20-jarige mannen normaal verdeeld was met een gemiddelde van \(\mu = 82\) kg en een standaardafwijking van \(\sigma = 8\) kg. Het gewicht van de 20-jarige vrouwen was normaal verdeeld met een gemiddelde van \(\mu = 73\) kg en een standaarddeviatie van \(\sigma = 6\) kg.</p>
<p>Na een aantal jaar worden de dossiers onderzocht van één willekeurig geselecteerde man en één willekeurig geselecteerde vrouw die aan dit onderzoek hebben deelgenomen.</p>
<figure class="tfig"><svg viewBox="0 0 520 245" role="img" aria-label="Normale verdeling met de oppervlakten 0,023, 0,136, 0,150, 0,191, 0,191, 0,150 (gearceerd), 0,136 en 0,023 tussen de grenzen μ − 2σ, μ − σ, μ − ½σ, μ, μ + ½σ, μ + σ en μ + 2σ"><defs><pattern id="t20-arcering" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#c7d7fb"/><line x1="0" y1="0" x2="0" y2="8" stroke="#2563eb" stroke-width="3"/></pattern></defs><path d="M296 48.8L296.7 49.5L297.4 50.2L298.2 51L298.9 51.7L299.6 52.5L300.3 53.2L301 54L301.8 54.8L302.5 55.6L303.2 56.4L303.9 57.2L304.6 58L305.4 58.8L306.1 59.6L306.8 60.5L307.5 61.3L308.2 62.2L309 63L309.7 63.9L310.4 64.8L311.1 65.6L311.8 66.5L312.6 67.4L313.3 68.3L314 69.2L314.7 70.1L315.4 71L316.2 72L316.9 72.9L317.6 73.8L318.3 74.7L319 75.7L319.8 76.6L320.5 77.6L321.2 78.5L321.9 79.5L322.6 80.4L323.4 81.4L324.1 82.3L324.8 83.3L325.5 84.2L326.2 85.2L327 86.2L327.7 87.1L328.4 88.1L329.1 89.1L329.8 90L330.6 91L331.3 92L332 93L332 190L296 190Z" fill="url(#t20-arcering)"/><line x1="116" y1="196" x2="116" y2="168.3" stroke="#4b4f63" stroke-width="1"/><line x1="188" y1="196" x2="188" y2="93" stroke="#4b4f63" stroke-width="1"/><line x1="224" y1="204" x2="224" y2="48.8" stroke="#4b4f63" stroke-width="1"/><line x1="260" y1="196" x2="260" y2="30" stroke="#4b4f63" stroke-width="1"/><line x1="296" y1="204" x2="296" y2="48.8" stroke="#4b4f63" stroke-width="1"/><line x1="332" y1="196" x2="332" y2="93" stroke="#4b4f63" stroke-width="1"/><line x1="404" y1="196" x2="404" y2="168.3" stroke="#4b4f63" stroke-width="1"/><line x1="10" y1="190" x2="510" y2="190" stroke="#9aa0b4" stroke-width="1.5"/><path d="M11.6 189.6L13.3 189.5L14.9 189.5L16.6 189.5L18.2 189.4L19.9 189.4L21.5 189.3L23.2 189.3L24.8 189.2L26.5 189.2L28.2 189.1L29.8 189L31.5 189L33.1 188.9L34.8 188.8L36.4 188.7L38.1 188.6L39.8 188.5L41.4 188.4L43.1 188.3L44.7 188.2L46.4 188L48 187.9L49.7 187.8L51.3 187.6L53 187.4L54.7 187.3L56.3 187.1L58 186.9L59.6 186.7L61.3 186.5L62.9 186.2L64.6 186L66.2 185.7L67.9 185.4L69.6 185.2L71.2 184.9L72.9 184.5L74.5 184.2L76.2 183.9L77.8 183.5L79.5 183.1L81.2 182.7L82.8 182.3L84.5 181.8L86.1 181.3L87.8 180.8L89.4 180.3L91.1 179.8L92.7 179.2L94.4 178.6L96.1 178L97.7 177.4L99.4 176.7L101 176L102.7 175.3L104.3 174.5L106 173.8L107.6 172.9L109.3 172.1L111 171.2L112.6 170.3L114.3 169.4L115.9 168.4L117.6 167.4L119.2 166.3L120.9 165.2L122.6 164.1L124.2 163L125.9 161.8L127.5 160.6L129.2 159.3L130.8 158L132.5 156.7L134.1 155.3L135.8 153.9L137.5 152.4L139.1 150.9L140.8 149.4L142.4 147.8L144.1 146.2L145.7 144.6L147.4 142.9L149 141.2L150.7 139.4L152.4 137.7L154 135.8L155.7 134L157.3 132.1L159 130.2L160.6 128.3L162.3 126.3L164 124.3L165.6 122.3L167.3 120.2L168.9 118.1L170.6 116L172.2 113.9L173.9 111.7L175.5 109.6L177.2 107.4L178.9 105.2L180.5 103L182.2 100.8L183.8 98.6L185.5 96.4L187.1 94.1L188.8 91.9L190.4 89.7L192.1 87.4L193.8 85.2L195.4 83L197.1 80.8L198.7 78.6L200.4 76.4L202 74.3L203.7 72.2L205.4 70L207 68L208.7 65.9L210.3 63.9L212 61.9L213.6 60L215.3 58.1L216.9 56.2L218.6 54.4L220.3 52.6L221.9 50.9L223.6 49.2L225.2 47.6L226.9 46.1L228.5 44.6L230.2 43.1L231.8 41.8L233.5 40.5L235.2 39.2L236.8 38.1L238.5 37L240.1 36L241.8 35L243.4 34.2L245.1 33.4L246.8 32.7L248.4 32.1L250.1 31.5L251.7 31.1L253.4 30.7L255 30.4L256.7 30.2L258.3 30L260 30L261.7 30L263.3 30.2L265 30.4L266.6 30.7L268.3 31.1L269.9 31.5L271.6 32.1L273.2 32.7L274.9 33.4L276.6 34.2L278.2 35L279.9 36L281.5 37L283.2 38.1L284.8 39.2L286.5 40.5L288.2 41.8L289.8 43.1L291.5 44.6L293.1 46.1L294.8 47.6L296.4 49.2L298.1 50.9L299.7 52.6L301.4 54.4L303.1 56.2L304.7 58.1L306.4 60L308 61.9L309.7 63.9L311.3 65.9L313 68L314.6 70L316.3 72.2L318 74.3L319.6 76.4L321.3 78.6L322.9 80.8L324.6 83L326.2 85.2L327.9 87.4L329.6 89.7L331.2 91.9L332.9 94.1L334.5 96.4L336.2 98.6L337.8 100.8L339.5 103L341.1 105.2L342.8 107.4L344.5 109.6L346.1 111.7L347.8 113.9L349.4 116L351.1 118.1L352.7 120.2L354.4 122.3L356 124.3L357.7 126.3L359.4 128.3L361 130.2L362.7 132.1L364.3 134L366 135.8L367.6 137.7L369.3 139.4L371 141.2L372.6 142.9L374.3 144.6L375.9 146.2L377.6 147.8L379.2 149.4L380.9 150.9L382.5 152.4L384.2 153.9L385.9 155.3L387.5 156.7L389.2 158L390.8 159.3L392.5 160.6L394.1 161.8L395.8 163L397.4 164.1L399.1 165.2L400.8 166.3L402.4 167.4L404.1 168.4L405.7 169.4L407.4 170.3L409 171.2L410.7 172.1L412.4 172.9L414 173.8L415.7 174.5L417.3 175.3L419 176L420.6 176.7L422.3 177.4L423.9 178L425.6 178.6L427.3 179.2L428.9 179.8L430.6 180.3L432.2 180.8L433.9 181.3L435.5 181.8L437.2 182.3L438.8 182.7L440.5 183.1L442.2 183.5L443.8 183.9L445.5 184.2L447.1 184.5L448.8 184.9L450.4 185.2L452.1 185.4L453.8 185.7L455.4 186L457.1 186.2L458.7 186.5L460.4 186.7L462 186.9L463.7 187.1L465.3 187.3L467 187.4L468.7 187.6L470.3 187.8L472 187.9L473.6 188L475.3 188.2L476.9 188.3L478.6 188.4L480.2 188.5L481.9 188.6L483.6 188.7L485.2 188.8L486.9 188.9L488.5 189L490.2 189L491.8 189.1L493.5 189.2L495.2 189.2L496.8 189.3L498.5 189.3L500.1 189.4L501.8 189.4L503.4 189.5L505.1 189.5L506.7 189.5L508.4 189.6" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="69.2" y="182" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="152" y="160" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="206" y="140" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="242" y="116" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="278" y="116" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="368" y="160" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="450.8" y="182" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="116" y="212" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − 2σ</text><text x="188" y="212" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − σ</text><text x="260" y="212" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ</text><text x="332" y="212" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + σ</text><text x="404" y="212" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + 2σ</text><text x="224" y="232" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − ½σ</text><text x="296" y="232" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + ½σ</text></svg>
  <figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gearceerde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Gebruik de figuur om de kans te berekenen dat het totale gewicht van deze twee deelnemers in 2000 groter was dan 160 kg.</p>`,
          uitwerking: String.raw`<p>\(T\), het totale gewicht van deze twee personen, is normaal verdeeld met \(\mu_T = 82 + 73 = 155\) en \(\sigma_T = \sqrt{8^2 + 6^2} = \sqrt{100} = 10\), dus \(160 = \mu_T + \frac{1}{2}\sigma_T\).</p>
<p>In de figuur ligt \(0{,}150 + 0{,}136 + 0{,}023 = 0{,}309\) deel van de verdeling boven \(\mu + \frac{1}{2}\sigma\).</p>
<p>De kans dat deze twee personen samen meer dan 160 kg wegen is dus 0,309.</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>De regering van land L wil toetsen of het gemiddelde gewicht van de 20-jarige mannen in 2025 nog steeds 82 kg is. Voor deze toetsingsprocedure wordt het gewicht van 100 willekeurig geselecteerde 20-jarige mannen gemeten.<br>In deze toetsingsprocedure wordt aangenomen dat het gewicht van de 20-jarige mannen in 2025 normaal verdeeld is met een standaarddeviatie van \(\sigma = 8\) kg.<br>De onbetrouwbaarheidsdrempel van deze toetsingsprocedure is \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\[ H_0\colon \mu = 82; \quad H_1\colon \mu \ne 82 \]</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als het gemiddelde gewicht van deze 100 mannen 83,5 kg is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 82\) en \(\sigma_G = \frac{8}{\sqrt{100}} = 0{,}8\).</p>
<p>Bij deze tweezijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de rechtergrenswaarde van het kritieke gebied \(g = \mu_G + 1{,}96\sigma_G = 82 + 1{,}96 \cdot 0{,}8 = 83{,}568\).</p>
<p>De steekproefuitkomst 83,5 is kleiner dan deze grenswaarde.</p>
<p>De nulhypothese wordt daarom niet verworpen.</p>
<p class="alt">Kan ook:</p>
<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 82\) en \(\sigma_G = \frac{8}{\sqrt{100}} = 0{,}8\).</p>
<p>De steekproefuitkomst 83,5 ligt 1,5 kg boven \(\mu_G\), dat is \(\frac{1{,}5}{0{,}8}\sigma_G = 1{,}875\sigma_G\).</p>
<p>Bij een tweezijdige toets met \(\alpha = 0{,}05\) wordt de nulhypothese niet verworpen als de steekproefuitkomst minder dan \(1{,}96\sigma_G\) van \(\mu_G\) ligt en dat is hier het geval.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Kunstmatige Intelligentie',
      intro: String.raw`<p>In 2019 introduceerde softwareontwikkelaar BREF het softwarepakket BUTLER dat zijn gebruikers (bedrijven en overheidsinstellingen) ondersteunt bij de toepassing van Kunstmatige Intelligentie.<br>Op 1 januari 2020 telde dit pakket 3.125 gebruikers.<br>Op 1 januari 2025 telde dit pakket 32.768 gebruikers.<br>Het aantal gebruikers van dit pakket groeide exponentieel tussen 2020 en 2025.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal gebruikers van dit pakket op 1 januari 2022.</p>`,
          uitwerking: String.raw`<p>De groeifactor over vijf jaar is \(\frac{32768}{3125} = 10{,}48576\).</p>
<p>De groeifactor over één jaar is dus \(10{,}48576^{\frac{1}{5}} = 1{,}6\).</p>
<p>Het aantal gebruikers 2 jaar na 1-1-2020 is dus \(3125 \cdot 1{,}6^2 = 8000\).</p>
<p class="alt">Kan ook:</p>
<p>In één keer: \(3125 \cdot \left(\frac{32768}{3125}\right)^{\frac{2}{5}} = 8000\)</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het jaar en de maand waarin het aantal gebruikers van dit pakket gelijk was aan 20.000.</p>`,
          uitwerking: String.raw`<p>Het aantal gebruikers wordt gegeven door \(N = 3125 \cdot 1{,}6^t\) met \(t\) in jaren en \(t = 0\) op 1-1-2020.</p>
<p>\[ N = 20000 \Leftrightarrow 3125 \cdot 1{,}6^t = 20000 \Leftrightarrow 1{,}6^t = 6{,}4 \Leftrightarrow t = {}^{1{,}6}\!\log(6{,}4) \approx 3{,}95 \]</p>
<p>3,95 jaar na 1 januari 2020 is in december 2023.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>In 2024 introduceerde BREF een nieuw softwarepakket, genaamd JAMES, dat op termijn BUTLER moet vervangen. BREF heeft onderzoek laten doen naar de effecten van deze introductie op het aantal gebruikers van beide pakketten.<br>Volgens de onderzoekers zal het aantal gebruikers van BUTLER in eerste instantie blijven toenemen, maar later afnemen. Het voorspelde aantal gebruikers wordt gegeven door</p>
<p>\[ N_B = (t + 1) \cdot \text{e}^{3{,}5 - 0{,}4t} \]</p>
<p>In deze formule is \(N_B\) het voorspelde aantal gebruikers van BUTLER in duizenden en is \(t\) de tijd in jaren, met \(t = 0\) op 1 januari 2025.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop het voorspelde aantal gebruikers van BUTLER maximaal is.</p>`,
          uitwerking: String.raw`<p>\[ \frac{\text{d}N_B}{\text{d}t} = 1 \cdot \text{e}^{3{,}5 - 0{,}4t} + (t + 1) \cdot \left[\text{e}^{3{,}5 - 0{,}4t}\right]' = 1 \cdot \text{e}^{3{,}5 - 0{,}4t} + (t + 1) \cdot -0{,}4\text{e}^{3{,}5 - 0{,}4t} = (0{,}6 - 0{,}4t) \cdot \text{e}^{3{,}5 - 0{,}4t} \]</p>
<p>\(\text{e}^{3{,}5 - 0{,}4t} \ne 0\), dus \(\frac{\text{d}N_B}{\text{d}t} = 0 \Leftrightarrow 0{,}6 - 0{,}4t = 0 \Leftrightarrow 0{,}4t = 0{,}6 \Leftrightarrow t = \frac{6}{4} = 1{,}5\)</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Volgens de onderzoekers wordt het voorspelde aantal gebruikers van JAMES gegeven door</p>
<p>\[ N_J = 5\left(10 - 9 \cdot \text{e}^{-0{,}1t}\right) \]</p>
<p>In deze formule is \(N_J\) het voorspelde aantal gebruikers van JAMES in duizenden en is \(t\) weer de tijd in jaren, met \(t = 0\) op 1 januari 2025.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop het voorspelde aantal gebruikers van JAMES gelijk is aan 20.000.</p>`,
          uitwerking: String.raw`<p>Merk op dat \(N_J\) in duizenden is, dus op te lossen is \(N_J = 20\).</p>
<p>\[ 5\left(10 - 9 \cdot \text{e}^{-0{,}1t}\right) = 20 \Leftrightarrow 10 - 9 \cdot \text{e}^{-0{,}1t} = 4 \Leftrightarrow -9\text{e}^{-0{,}1t} = -6 \Leftrightarrow \text{e}^{-0{,}1t} = \frac{2}{3} \]</p>
<p>Dit geeft \(-0{,}1t = \ln\left(\frac{2}{3}\right) \Leftrightarrow t = \dfrac{\ln\left(\frac{2}{3}\right)}{-0{,}1} \approx 4{,}0547\)</p>`,
        },
      ],
    },
  ],
};
