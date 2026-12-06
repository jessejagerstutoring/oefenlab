/* Voorbeeldtentamen Wiskunde A, 17 april 2021. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T8 = {
  nr: 8,
  datum: '17 april 2021',
  duur: 140,
  cijfer: { deler: 8, plus: 1 },
  puntentabel: { 1: 20, 2: 11, 3: 12, 4: 12, 5: 10, 6: 7 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^3 + 4x^2 - 8x + 4\).<br>De functie \(g\) wordt gegeven door \(g(x) = (2x + 2)^2\).<br>De lijn \(\ell\) wordt gegeven door de vergelijking \(y = -5x + 7\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de snijpunten van de grafieken van \(f\) en \(g\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = g(x) &\Leftrightarrow x^3 + 4x^2 - 8x + 4 = 4x^2 + 8x + 4 \Leftrightarrow x^3 - 16x = 0 \Leftrightarrow x(x^2 - 16) = 0 \\
&\Leftrightarrow x = 0 \vee x^2 - 16 = 0 \Leftrightarrow x = 0 \vee x = 4 \vee x = -4
\end{aligned} \]
<p>De snijpunten zijn \((0, 4)\), \((4, 100)\) en \((-4, 36)\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) waarvoor de raaklijn aan de grafiek van \(f\) in het punt \(\bigl(a, f(a)\bigr)\) evenwijdig is aan lijn \(\ell\).</p>`,
          uitwerking: String.raw`\[ f'(x) = -5 \Leftrightarrow 3x^2 + 8x - 8 = -5 \Leftrightarrow 3x^2 + 8x - 3 = 0 \Leftrightarrow x = \frac{-8 \pm \sqrt{64 + 4 \cdot 3 \cdot 3}}{2 \cdot 3} \]
<p>Dit geeft \(x = \dfrac{-8 + 10}{6} = \dfrac{1}{3}\) of \(x = \dfrac{-8 - 10}{6} = -3\).</p>
<p>Dus \(a = \tfrac{1}{3}\) of \(a = -3\).</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = \sqrt{4x^2 + 3}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor \(h'(x) = 1\).</p>`,
          uitwerking: String.raw`\[ h'(x) = 1 \Leftrightarrow \frac{8x}{2\sqrt{4x^2 + 3}} = 1 \Leftrightarrow 8x = 2\sqrt{4x^2 + 3} \Leftrightarrow 4x = \sqrt{4x^2 + 3} \]
<p>Dit geeft \(16x^2 = 4x^2 + 3 \Leftrightarrow 12x^2 = 3 \Leftrightarrow x^2 = \tfrac{1}{4} \Leftrightarrow x = \tfrac{1}{2} \vee x = -\tfrac{1}{2}\).</p>
<p>\(x = -\tfrac{1}{2}\) voldoet niet, dus de enige oplossing is \(x = \tfrac{1}{2}\).</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>De functie \(k\) wordt gegeven door \(k(x) = x \cdot \mathrm{e}^{-2x + 2}\).<br>Punt P is het snijpunt van de grafiek \(k\) met de verticale lijn met vergelijking \(x = 1\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de grafiek van \(k\) in punt P.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
k'(x) &= 1 \cdot \mathrm{e}^{-2x + 2} + x \cdot \mathrm{e}^{-2x + 2} \cdot (-2) = (1 - 2x)\mathrm{e}^{-2x + 2} \\
k'(1) &= (1 - 2) \cdot \mathrm{e}^{-2 + 2} = -1 \cdot \mathrm{e}^0 = -1 \cdot 1 = -1
\end{aligned} \]`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'De winst op een product',
      intro: String.raw`<p>De winst op een product is het verschil tussen de opbrengsten en de kosten.<br>Voor een zeker product worden de kosten \(C\) gegeven door de formule</p>
\[ C = \frac{q^2 + 8q + 4}{q + 4} \]
<p>In deze formule is \(C\) in duizenden euro’s en is \(q\) gewicht van het product in tonnen (1 ton = 1000 kg, dus \(q\) hoeft geen geheel getal te zijn).<br>Dit product wordt op bestelling geproduceerd, dus wordt de gehele productie verkocht.</p>
<p>De prijs van dit product is 2 euro per kg, dus wordt de totale opbrengst van de verkoop van dit product gegeven door</p>
\[ R = 2q \]
<p>met \(R\) in duizenden euro’s.</p>
<p>De totale winst op dit product wordt zodoende gegeven door</p>
\[ P = \frac{q^2 - 4}{q + 4} \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Laat zien hoe deze formule voor \(P\) afgeleid wordt uit de hierboven gegeven formules voor \(C\) en \(R\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P = R - C &= 2q - \frac{q^2 + 8q + 4}{q + 4} = 2q \cdot \frac{q + 4}{q + 4} - \frac{q^2 + 8q + 4}{q + 4} = \frac{2q^2 + 8q}{q + 4} - \frac{q^2 + 8q + 4}{q + 4} \\
&= \frac{2q^2 + 8q - (q^2 + 8q + 4)}{q + 4} = \frac{2q^2 + 8q - q^2 - 8q - 4}{q + 4} = \frac{q^2 - 4}{q + 4}
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Toon algebraïsch aan dat de afgeleide van de winstfunctie gegeven wordt door</p>
\[ \frac{\text{d}P}{\text{d}q} = \frac{q^2 + 8q + 4}{q^2 + 8q + 16} \]`,
          uitwerking: String.raw`\[ \frac{\text{d}P}{\text{d}q} = \frac{2q \cdot (q + 4) - (q^2 - 4) \cdot 1}{(q + 4)^2} = \frac{2q^2 + 8q - q^2 + 4}{q^2 + 2 \cdot q \cdot 4 + 4^2} = \frac{q^2 + 8q + 4}{q^2 + 8q + 16} \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Gebruik deze afgeleide om algebraïsch aan te tonen dat de winstfunctie stijgend is voor alle waarden van \(q\) waar deze bestaat.</p>`,
          uitwerking: String.raw`<p>De functie bestaat voor \(q > 0\).</p>
<p>Voor \(q > 0\) zijn alle termen van de teller en de noemer van \(\dfrac{\text{d}P}{\text{d}q}\) positief.</p>
<p>Hieruit volgt \(\dfrac{\text{d}P}{\text{d}q} > 0\), dus is \(P\) een stijgende functie.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Griep weg?',
      intro: String.raw`<p>Het farmaceutisch bedrijf Pilfit brengt een nieuwe pil op de markt onder de naam Griepweg. Het bedrijf claimt dat bij 20% van de gebruikers de griep na één dag verdwenen is.</p>
<p>Ga er bij de beantwoording van vraag a van uit dat deze claim waar is.<br>Geef het antwoord van vraag a afgerond op vier decimalen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>10 grieppatiënten gebruiken de Griepweg pil.</p>`,
          tekst: String.raw`<p>Bereken de kans dat bij tenminste twee van deze 10 gebruikers de griep na één dag verdwenen is.</p>`,
          uitwerking: String.raw`<p>Het aantal genezen patiënten is een binomiaal verdeelde toevalsvariabele \(X\) met \(n = 10\) en \(p = 0{,}2\).</p>
\[ P(X \ge 2) = 1 - \bigl(P(X = 0) + P(X = 1)\bigr) = 1 - (0{,}8^{10} + 10 \cdot 0{,}2 \cdot 0{,}8^9) \approx 0{,}6242 \]`,
        },
        {
          deel: 'b',
          punten: 1,
          voor: String.raw`<p>Pilfit claimt ook dat bij 50% van de gebruikers van Griepweg de griep binnen twee dagen verdwenen is. De Gezondheidsraad heeft haar twijfels. Zij verwacht dat de griep bij minder dan 50% van de gebruikers verdwenen is en besluit dit te toetsen.</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = 0{,}5\); \(H_1\colon p &lt; 0{,}5\)</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>16 willekeurig gekozen patiënten krijgen Griepweg. Na twee dagen hebben 12 van deze patiënten nog steeds griep.</p>`,
          tekst: String.raw`<p>Bereken de kans dat 12 van de 16 patiënten na twee dagen nog steeds griep hebben als de claim van Pilfit waar is.</p>`,
          uitwerking: String.raw`<p>Als Pilfit gelijk heeft, zijn zowel het aantal genezen patiënten (\(X\)) als het aantal niet genezen patiënten (\(Y\)) binomiaal verdeeld met \(n = 16\) en \(p = 0{,}5\).</p>
\[ \begin{aligned}
P(X = 4) &= \binom{16}{4} \cdot 0{,}5^4 \cdot 0{,}5^{12} = 1820 \cdot 0{,}5^{16} \approx 0{,}0278 \\
P(Y = 12) &= \binom{16}{12} \cdot 0{,}5^{12} \cdot 0{,}5^4 = 1820 \cdot 0{,}5^{16} \approx 0{,}0278
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Kunt u een conclusie trekken voor deze toetsingsprocedure? Zo ja, formuleer en motiveer deze conclusie, zo nee, leg uit waarom niet.</p>`,
          uitwerking: String.raw`<p>Nee. Om een conclusie te kunnen trekken moet je ook de onbetrouwbaarheidsdrempel weten en moet je de overschrijdingskans (\(P(X \le 4)\) dan wel \(P(Y \ge 12)\)) weten.</p>
<p><i>Eén van beide redenen volstaat!</i></p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Pijnstillers',
      intro: String.raw`<p>Pilfit produceert ook pijnstillertabletten. De gewichten van deze tabletten zijn normaal verdeeld met een gemiddelde van 500 mg en een standaardafwijking van 10 mg.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="normale kromme met verticale lijnen bij μ − 2σ, μ − σ, μ − ½σ, μ, μ + ½σ, μ + σ en μ + 2σ en de oppervlaktes van de stukken; het stuk van μ + ½σ tot μ + σ is gekleurd">
<path d="M296.0 200.0 L296.0 58.8 L297.8 60.6 L299.6 62.5 L301.4 64.4 L303.2 66.4 L305.0 68.4 L306.8 70.5 L308.6 72.6 L310.4 74.8 L312.2 77.0 L314.0 79.2 L315.8 81.5 L317.6 83.8 L319.4 86.2 L321.2 88.5 L323.0 90.9 L324.8 93.3 L326.6 95.7 L328.4 98.1 L330.2 100.5 L332.0 103.0 L332.0 200.0 Z" fill="#c7d7fb" stroke="none"/>
<line x1="10" y1="200" x2="510" y2="200" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="116.0" y1="200" x2="116.0" y2="178.3" stroke="#4b4f63" stroke-width="1"/>
<line x1="188.0" y1="200" x2="188.0" y2="103.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="224.0" y1="214" x2="224.0" y2="58.8" stroke="#4b4f63" stroke-width="1"/>
<line x1="260.0" y1="200" x2="260.0" y2="40.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="296.0" y1="214" x2="296.0" y2="58.8" stroke="#4b4f63" stroke-width="1"/>
<line x1="332.0" y1="200" x2="332.0" y2="103.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="404.0" y1="200" x2="404.0" y2="178.3" stroke="#4b4f63" stroke-width="1"/>
<text x="116.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − 2σ</text>
<text x="188.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − σ</text>
<text x="260.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ</text>
<text x="332.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + σ</text>
<text x="404.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + 2σ</text>
<text x="224.0" y="244" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − ½σ</text>
<text x="296.0" y="244" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + ½σ</text>
<text x="58.4" y="188" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<text x="152.0" y="176" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="206.0" y="164" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text>
<text x="242.0" y="144" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text>
<text x="278.0" y="144" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text>
<text x="368.0" y="176" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="461.6" y="188" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<path d="M15.2 199.5 L18.8 199.4 L22.4 199.3 L26.0 199.2 L29.6 199.0 L33.2 198.9 L36.8 198.7 L40.4 198.5 L44.0 198.2 L47.6 197.9 L51.2 197.6 L54.8 197.2 L58.4 196.8 L62.0 196.4 L65.6 195.8 L69.2 195.2 L72.8 194.6 L76.4 193.8 L80.0 193.0 L83.6 192.0 L87.2 191.0 L90.8 189.9 L94.4 188.6 L98.0 187.3 L101.6 185.8 L105.2 184.1 L108.8 182.4 L112.4 180.4 L116.0 178.3 L119.6 176.1 L123.2 173.7 L126.8 171.1 L130.4 168.3 L134.0 165.4 L137.6 162.3 L141.2 159.0 L144.8 155.5 L148.4 151.9 L152.0 148.1 L155.6 144.1 L159.2 140.0 L162.8 135.7 L166.4 131.3 L170.0 126.7 L173.6 122.1 L177.2 117.4 L180.8 112.6 L184.4 107.8 L188.0 103.0 L191.6 98.1 L195.2 93.3 L198.8 88.5 L202.4 83.8 L206.0 79.2 L209.6 74.8 L213.2 70.5 L216.8 66.4 L220.4 62.5 L224.0 58.8 L227.6 55.4 L231.2 52.3 L234.8 49.5 L238.4 47.0 L242.0 44.9 L245.6 43.2 L249.2 41.8 L252.8 40.8 L256.4 40.2 L260.0 40.0 L263.6 40.2 L267.2 40.8 L270.8 41.8 L274.4 43.2 L278.0 44.9 L281.6 47.0 L285.2 49.5 L288.8 52.3 L292.4 55.4 L296.0 58.8 L299.6 62.5 L303.2 66.4 L306.8 70.5 L310.4 74.8 L314.0 79.2 L317.6 83.8 L321.2 88.5 L324.8 93.3 L328.4 98.1 L332.0 103.0 L335.6 107.8 L339.2 112.6 L342.8 117.4 L346.4 122.1 L350.0 126.7 L353.6 131.3 L357.2 135.7 L360.8 140.0 L364.4 144.1 L368.0 148.1 L371.6 151.9 L375.2 155.5 L378.8 159.0 L382.4 162.3 L386.0 165.4 L389.6 168.3 L393.2 171.1 L396.8 173.7 L400.4 176.1 L404.0 178.3 L407.6 180.4 L411.2 182.4 L414.8 184.1 L418.4 185.8 L422.0 187.3 L425.6 188.6 L429.2 189.9 L432.8 191.0 L436.4 192.0 L440.0 193.0 L443.6 193.8 L447.2 194.6 L450.8 195.2 L454.4 195.8 L458.0 196.4 L461.6 196.8 L465.2 197.2 L468.8 197.6 L472.4 197.9 L476.0 198.2 L479.6 198.5 L483.2 198.7 L486.8 198.9 L490.4 199.0 L494.0 199.2 L497.6 199.3 L501.2 199.4 L504.8 199.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>
<figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze tabletten te berekenen dat een gewicht heeft tussen 495 mg en 520 mg.</p>`,
          uitwerking: String.raw`<p>\(495 = 500 - 5 = \mu - \tfrac{1}{2}\sigma\); \(520 = 500 + 20 = \mu + 2\sigma\)</p>
<p>Hierbij horen de getallen \(0{,}191 + 0{,}191 + 0{,}150 + 0{,}136 = 0{,}668\), dus het antwoord is 66,8%.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Deze tabletten worden verkocht in doosjes van 50. De gewichten van deze doosjes zijn normaal verdeeld met een gemiddelde van 10 g en een standaardafwijking van 0,5 g. De 50 tabletten in een doosje worden willekeurig gekozen. Het totale gewicht van zo’n pakje (doosje + tabletten) is een toevalsvariabele \(Y\).</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van \(Y\).</p>`,
          uitwerking: String.raw`\[ \mu = 50 \times 500 \text{ mg} + 10 \text{ g} = 25\,000 \text{ mg} + 10\,000 \text{ mg} = 35\,000 \text{ mg} \]
<p>of \(\mu = 50 \times 0{,}5 \text{ g} + 10 \text{ g} = 25 \text{ g} + 10 \text{ g} = 35 \text{ g}\)</p>
\[ \sigma^2 = 50 \times 10^2 + 500^2 \quad (\text{in milligram}) \]
<p>of \(\sigma^2 = 50 \times 0{,}01^2 + 0{,}5^2\) (in gram)</p>
<p>Dit geeft \(\sigma = \sqrt{5000 + 250\,000} = \sqrt{255\,000} \approx 505 \text{ mg}\)</p>
<p>of \(\sigma = \sqrt{0{,}005 + 0{,}25} = \sqrt{0{,}255} \approx 0{,}505 \text{ g}\)</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Pilfit verkoopt verder nog pijnstillertabletten voor kinderen. Deze worden verkocht in doosjes die twee oranje, drie rode en vier blauwe tabletten bevatten. De drie kinderen van Joke hebben alle drie zo’n tablet nodig, dus pakt zij drie willekeurige tabletten uit zo’n doosje.</p>`,
          tekst: String.raw`<p>Bereken de kans dat de tabletten die zij pakt alle drie dezelfde kleur hebben.</p>`,
          uitwerking: String.raw`\[ P(3 \text{ rood}) = \frac{3}{9} \cdot \frac{2}{8} \cdot \frac{1}{7} \quad \left( = \frac{\binom{3}{3}}{\binom{9}{3}} \right); \qquad P(3 \text{ blauw}) = \frac{4}{9} \cdot \frac{3}{8} \cdot \frac{2}{7} \quad \left( = \frac{\binom{4}{3}}{\binom{9}{3}} \right) \]
\[ P(3 \text{ gelijke kleur}) = P(3 \text{ rood}) + P(3 \text{ blauw}) = \frac{1}{84} + \frac{4}{84} = \frac{5}{84} \quad (\approx 0{,}0595) \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Het R-getal',
      intro: String.raw`<p>Het basisreproductiegetal, ook bekend als de R of R0, is het gemiddelde aantal mensen dat één persoon met een infectieziekte in de toekomst waarschijnlijk zal infecteren.</p>
<p>Een R van 3,5 zou bijvoorbeeld betekenen dat 100 mensen met het nieuwe coronavirus waarschijnlijk 350 mensen zouden infecteren. Die 350 zouden het op hun beurt doorgeven aan 1225 mensen. Wanneer de R hoger is dan 1, zal het virus exponentieel groeien in een populatie zonder immuniteit. Bij 1 blijft het stabiel. Onder de 1 zal het virus geleidelijk minder mensen infecteren, totdat de epidemie opdroogt.</p>
<p><small>Bron: https://www.newscientist.com/definition/r-number/ (vertaald met Google Translate)</small></p>
<p>Bij het voorspellen van het aantal geïnfecteerde personen speelt ook de tijd waarin een geïnfecteerde persoon andere personen kan infecteren een belangrijke rol. Als \(R = 2\) en deze tijd 1 week is, zal het aantal nieuw geïnfecteerde personen in 1 week verdubbelen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de tijd in dagen waarin het aantal nieuw geïnfecteerde personen zal verdubbelen als \(R = 1{,}44\) en de tijd waarin een geïnfecteerde persoon anderen kan infecteren 2 dagen is.</p>`,
          uitwerking: String.raw`<p>Met twee dagen als tijdseenheid:</p>
<p>De groeifactor over twee dagen is \(1{,}44\), dus verdubbeling geeft \(1{,}44^t = 2\).</p>
<p>Dit geeft \(t = {}^{1{,}44}\!\log(2) \approx 1{,}90\), dat is \(1{,}90 \times 2 = 3{,}80\) dagen.</p>
<p class="alt">Kan ook:</p>
<p>Met één dag als tijdseenheid:</p>
<p>De groeifactor over één dag is \(\sqrt{1{,}44} = 1{,}2\), dus verdubbeling geeft \(1{,}2^t = 2\).</p>
<p>Dit geeft \(t = {}^{1{,}2}\!\log(2) \approx 3{,}80\) dagen.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Het werkelijke R-getal van een ziekte zal afnemen als personen die de ziekte al hadden minder kans hebben om de ziekte opnieuw op te lopen en door vaccinatie. Voor een bepaalde ziekte (niet corona) wordt dit effect gemodelleerd door de formule</p>
\[ R = \frac{4}{1 + 2\mathrm{e}^{0{,}1t}} \]
<p>(\(t\) in maanden, \(t = 0\) bij de start van de vaccinatiecampagne)</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de tijd in dagen waarin volgens deze formule het werkelijke R-getal gelijk zal zijn aan 1. Geef uw antwoord afgerond op hele dagen (1 maand = 30 dagen).</p>`,
          uitwerking: String.raw`\[ \frac{4}{1 + 2\mathrm{e}^{0{,}1t}} = 1 \Leftrightarrow 1 + 2\mathrm{e}^{0{,}1t} = 4 \Leftrightarrow 2\mathrm{e}^{0{,}1t} = 3 \Leftrightarrow \mathrm{e}^{0{,}1t} = \frac{3}{2} \Leftrightarrow 0{,}1t = \ln\left(\frac{3}{2}\right) \]
<p>Dus \(t = 10 \cdot \ln\left(\tfrac{3}{2}\right) \approx 4{,}0547\) maanden \(= 4{,}0547 \times 30 \approx 122\) dagen.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Op en neer',
      intro: String.raw`<p>Een kogel is door middel van een veer opgehangen aan het plafond. Aanvankelijk is de kogel in rust. Op een zeker moment wordt de kogel een stukje omlaag getrokken en vervolgens losgelaten. Hierdoor gaat de kogel op en neer bewegen. Een student bestudeert de beweging van de kogel. Uit nauwkeurige metingen blijkt dat de afstand van het middelpunt van de kogel en het plafond wordt weergegeven door de formule</p>
\[ D = 13{,}5 + 4{,}0\sin\left(\tfrac{1}{3}\pi\left(t + \tfrac{3}{2}\right)\right) \]
<p>In deze formule is \(t\) de tijd in seconden en is \(D\) de afstand van het midden van de kogel tot het plafond in centimeters.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de minimale en de maximale afstand van het middelpunt van de kogel tot het plafond gedurende de beweging?</p>`,
          uitwerking: String.raw`<p>De sinus is minimaal \(-1\) en maximaal 1.</p>
<p>Dit geeft minimum \(13{,}5 - 4{,}0 = 9{,}5\) cm en maximum \(13{,}5 + 4{,}0 = 17{,}5\) cm.</p>
<p class="alt">Kan ook:</p>
<p>Met evenwichtsstand \(= 13{,}5\) en amplitude \(= 4{,}0\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Op \(t = 1\) is de afstand tussen het middelpunt van de kogel en het plafond 15,5 cm.</p>`,
          tekst: String.raw`<p>Gebruik de periode van \(D\) om de eerste drie tijdstippen na \(t = 1\) te bepalen waarop \(D = 15{,}5\) cm.</p>`,
          uitwerking: String.raw`\[ \tfrac{1}{3}\pi = \frac{2\pi}{\text{periode}} \Rightarrow \text{periode} = \frac{2\pi}{\frac{1}{3}\pi} = 6 \]
<p>Het tweede tijdstip na \(t = 1\) is dus \(t = 1 + 6 = 7\).</p>
<p>De kogel begint op zijn laagste punt en is dus op \(t = 6\) weer op zijn laagste punt.<br>Dit betekent dat de kogel op \(t = 6 - 1 = 5\) weer op 15,5 cm is.</p>
<p>Het derde tijdstip is \(5 + 6 = 11\).</p>
<p>De eerste drie tijdstippen na \(t = 1\) zijn dus \(t = 5\), \(t = 7\) en \(t = 11\). Zie ook de grafiek hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 520 320" role="img" aria-label="grafiek van D tegen t van t = 0 tot t = 13,5 met een gestippelde lijn op D = 15,5; de grafiek snijdt die lijn bij t = 1, 5, 7 en 11; toppen bij t = 0, 6 en 12, dalen bij t = 3 en 9">
<defs><marker id="t8pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="28.0" y1="280" x2="28.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="60.0" y1="280" x2="60.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="92.0" y1="280" x2="92.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="124.0" y1="280" x2="124.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="156.0" y1="280" x2="156.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="188.0" y1="280" x2="188.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="220.0" y1="280" x2="220.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="252.0" y1="280" x2="252.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="284.0" y1="280" x2="284.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="316.0" y1="280" x2="316.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="348.0" y1="280" x2="348.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="380.0" y1="280" x2="380.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="412.0" y1="280" x2="412.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="444.0" y1="280" x2="444.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="476.0" y1="280" x2="476.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="268" x2="492.0" y2="268" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="256" x2="492.0" y2="256" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="244" x2="492.0" y2="244" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="232" x2="492.0" y2="232" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="220" x2="492.0" y2="220" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="208" x2="492.0" y2="208" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="196" x2="492.0" y2="196" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="184" x2="492.0" y2="184" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="172" x2="492.0" y2="172" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="160" x2="492.0" y2="160" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="148" x2="492.0" y2="148" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="136" x2="492.0" y2="136" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="124" x2="492.0" y2="124" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="112" x2="492.0" y2="112" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="100" x2="492.0" y2="100" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="88" x2="492.0" y2="88" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="76" x2="492.0" y2="76" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="64" x2="492.0" y2="64" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="52" x2="492.0" y2="52" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="40" x2="492.0" y2="40" stroke="#e4e6ee" stroke-width="1"/>
<line x1="28.0" y1="28" x2="492.0" y2="28" stroke="#e4e6ee" stroke-width="1"/>
<line x1="21.6" y1="280" x2="504.8" y2="280" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t8pijl)"/>
<line x1="60" y1="289.6" x2="60" y2="10.0" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t8pijl)"/>
<text x="28.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">−1</text>
<text x="92.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">1</text>
<text x="124.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">2</text>
<text x="156.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">3</text>
<text x="188.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">4</text>
<text x="220.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">5</text>
<text x="252.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">6</text>
<text x="284.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">7</text>
<text x="316.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">8</text>
<text x="348.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">9</text>
<text x="380.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">10</text>
<text x="412.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">11</text>
<text x="444.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">12</text>
<text x="476.0" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">13</text>
<text x="54" y="298" font-size="13" fill="#4b4f63" text-anchor="end">0</text>
<text x="54" y="224" font-size="13" fill="#4b4f63" text-anchor="end">5</text>
<text x="54" y="164" font-size="13" fill="#4b4f63" text-anchor="end">10</text>
<text x="54" y="104" font-size="13" fill="#4b4f63" text-anchor="end">15</text>
<text x="54" y="44" font-size="13" fill="#4b4f63" text-anchor="end">20</text>
<text x="68" y="20.0" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="498.8" y="272" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<line x1="60.0" y1="94.0" x2="492.0" y2="94.0" stroke="#e08600" stroke-width="2" stroke-dasharray="4 4"/>
<path d="M60.0 70.0 L61.6 70.1 L63.2 70.3 L64.8 70.6 L66.4 71.0 L68.0 71.6 L69.6 72.3 L71.2 73.2 L72.8 74.1 L74.4 75.2 L76.0 76.4 L77.6 77.7 L79.2 79.2 L80.8 80.7 L82.4 82.3 L84.0 84.1 L85.6 85.9 L87.2 87.8 L88.8 89.8 L90.4 91.9 L92.0 94.0 L93.6 96.2 L95.2 98.5 L96.8 100.8 L98.4 103.2 L100.0 105.6 L101.6 108.0 L103.2 110.5 L104.8 113.0 L106.4 115.5 L108.0 118.0 L109.6 120.5 L111.2 123.0 L112.8 125.5 L114.4 128.0 L116.0 130.4 L117.6 132.8 L119.2 135.2 L120.8 137.5 L122.4 139.8 L124.0 142.0 L125.6 144.1 L127.2 146.2 L128.8 148.2 L130.4 150.1 L132.0 151.9 L133.6 153.7 L135.2 155.3 L136.8 156.8 L138.4 158.3 L140.0 159.6 L141.6 160.8 L143.2 161.9 L144.8 162.8 L146.4 163.7 L148.0 164.4 L149.6 165.0 L151.2 165.4 L152.8 165.7 L154.4 165.9 L156.0 166.0 L157.6 165.9 L159.2 165.7 L160.8 165.4 L162.4 165.0 L164.0 164.4 L165.6 163.7 L167.2 162.8 L168.8 161.9 L170.4 160.8 L172.0 159.6 L173.6 158.3 L175.2 156.8 L176.8 155.3 L178.4 153.7 L180.0 151.9 L181.6 150.1 L183.2 148.2 L184.8 146.2 L186.4 144.1 L188.0 142.0 L189.6 139.8 L191.2 137.5 L192.8 135.2 L194.4 132.8 L196.0 130.4 L197.6 128.0 L199.2 125.5 L200.8 123.0 L202.4 120.5 L204.0 118.0 L205.6 115.5 L207.2 113.0 L208.8 110.5 L210.4 108.0 L212.0 105.6 L213.6 103.2 L215.2 100.8 L216.8 98.5 L218.4 96.2 L220.0 94.0 L221.6 91.9 L223.2 89.8 L224.8 87.8 L226.4 85.9 L228.0 84.1 L229.6 82.3 L231.2 80.7 L232.8 79.2 L234.4 77.7 L236.0 76.4 L237.6 75.2 L239.2 74.1 L240.8 73.2 L242.4 72.3 L244.0 71.6 L245.6 71.0 L247.2 70.6 L248.8 70.3 L250.4 70.1 L252.0 70.0 L253.6 70.1 L255.2 70.3 L256.8 70.6 L258.4 71.0 L260.0 71.6 L261.6 72.3 L263.2 73.2 L264.8 74.1 L266.4 75.2 L268.0 76.4 L269.6 77.7 L271.2 79.2 L272.8 80.7 L274.4 82.3 L276.0 84.1 L277.6 85.9 L279.2 87.8 L280.8 89.8 L282.4 91.9 L284.0 94.0 L285.6 96.2 L287.2 98.5 L288.8 100.8 L290.4 103.2 L292.0 105.6 L293.6 108.0 L295.2 110.5 L296.8 113.0 L298.4 115.5 L300.0 118.0 L301.6 120.5 L303.2 123.0 L304.8 125.5 L306.4 128.0 L308.0 130.4 L309.6 132.8 L311.2 135.2 L312.8 137.5 L314.4 139.8 L316.0 142.0 L317.6 144.1 L319.2 146.2 L320.8 148.2 L322.4 150.1 L324.0 151.9 L325.6 153.7 L327.2 155.3 L328.8 156.8 L330.4 158.3 L332.0 159.6 L333.6 160.8 L335.2 161.9 L336.8 162.8 L338.4 163.7 L340.0 164.4 L341.6 165.0 L343.2 165.4 L344.8 165.7 L346.4 165.9 L348.0 166.0 L349.6 165.9 L351.2 165.7 L352.8 165.4 L354.4 165.0 L356.0 164.4 L357.6 163.7 L359.2 162.8 L360.8 161.9 L362.4 160.8 L364.0 159.6 L365.6 158.3 L367.2 156.8 L368.8 155.3 L370.4 153.7 L372.0 151.9 L373.6 150.1 L375.2 148.2 L376.8 146.2 L378.4 144.1 L380.0 142.0 L381.6 139.8 L383.2 137.5 L384.8 135.2 L386.4 132.8 L388.0 130.4 L389.6 128.0 L391.2 125.5 L392.8 123.0 L394.4 120.5 L396.0 118.0 L397.6 115.5 L399.2 113.0 L400.8 110.5 L402.4 108.0 L404.0 105.6 L405.6 103.2 L407.2 100.8 L408.8 98.5 L410.4 96.2 L412.0 94.0 L413.6 91.9 L415.2 89.8 L416.8 87.8 L418.4 85.9 L420.0 84.1 L421.6 82.3 L423.2 80.7 L424.8 79.2 L426.4 77.7 L428.0 76.4 L429.6 75.2 L431.2 74.1 L432.8 73.2 L434.4 72.3 L436.0 71.6 L437.6 71.0 L439.2 70.6 L440.8 70.3 L442.4 70.1 L444.0 70.0 L445.6 70.1 L447.2 70.3 L448.8 70.6 L450.4 71.0 L452.0 71.6 L453.6 72.3 L455.2 73.2 L456.8 74.1 L458.4 75.2 L460.0 76.4 L461.6 77.7 L463.2 79.2 L464.8 80.7 L466.4 82.3 L468.0 84.1 L469.6 85.9 L471.2 87.8 L472.8 89.8 L474.4 91.9 L476.0 94.0 L477.6 96.2 L479.2 98.5 L480.8 100.8 L482.4 103.2 L484.0 105.6 L485.6 108.0 L487.2 110.5 L488.8 113.0 L490.4 115.5 L492.0 118.0" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
        },
      ],
    },
  ],
};
