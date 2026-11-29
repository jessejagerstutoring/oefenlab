/* Voorbeeldtentamen Wiskunde A, najaar 2018 (voorbeeldtentamen 2). Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T2 = {
  nr: 2,
  datum: 'najaar 2018, voorbeeld 2',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },
  puntentabel: { 1: 17, 2: 18, 3: 12, 4: 9, 5: 20, 6: 14 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche berekeningen',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p>`,
      intro: String.raw`<p>Los onderstaande vergelijkingen algebraïsch op en geef als er een wortel of een logaritme in uw antwoord staat, een benadering van uw antwoord afgerond op drie cijfers achter de decimale komma.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(9x^3 + 3x^2 = 2x\)</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
9x^3 + 3x^2 = 2x &\Leftrightarrow 9x^3 + 3x^2 - 2x = 0 \Leftrightarrow x(9x^2 + 3x - 2) = 0 \Leftrightarrow x = 0 \vee 9x^2 + 3x - 2 = 0 \\
9x^2 + 3x - 2 = 0 &\Leftrightarrow (3x + 2)(3x - 1) = 0 \Leftrightarrow x = -\tfrac{2}{3} \vee x = \tfrac{1}{3}
\end{aligned} \]
<p class="alt">Kan ook met de abc-formule:</p>
\[ x = \frac{-3 \pm \sqrt{81}}{18} \Leftrightarrow x = -\tfrac{2}{3} \vee x = \tfrac{1}{3} \]
<p>Oplossingen: \(x = 0\), \(x = -\tfrac{2}{3}\), \(x = \tfrac{1}{3}\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(3 \cdot 5^x + 14 = 10 \cdot 5^x\)</p>`,
          uitwerking: String.raw`\[ 3 \cdot 5^x + 14 = 10 \cdot 5^x \Leftrightarrow 7 \cdot 5^x = 14 \Leftrightarrow 5^x = 2 \Leftrightarrow x = {}^{5}\!\log(2) \approx 0{,}431 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door</p>
\[ f(x) = \frac{x^2}{x + 2} \]`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de grafiek van \(f\) in het punt \(\left(1, \tfrac{1}{3}\right)\).</p>`,
          uitwerking: String.raw`\[ f'(x) = \frac{2x \cdot (x + 2) - x^2 \cdot 1}{(x + 2)^2} = \frac{x^2 + 4x}{(x + 2)^2} \]
\[ \text{Helling} = f'(1) = \frac{1 + 4}{3^2} = \frac{5}{9} \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) snijpunt(en) van de grafiek van \(f\) met de lijn \(y = \tfrac{3}{4}x - \tfrac{1}{2}\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = y &\Leftrightarrow \frac{x^2}{x + 2} = \tfrac{3}{4}x - \tfrac{1}{2} \Leftrightarrow x^2 = (x + 2)\left(\tfrac{3}{4}x - \tfrac{1}{2}\right) \Leftrightarrow x^2 = \tfrac{3}{4}x^2 + x - 1 \\
&\Leftrightarrow \tfrac{1}{4}x^2 - x + 1 = 0 \Leftrightarrow x^2 - 4x + 4 = 0 \Leftrightarrow x = 2
\end{aligned} \]
<p>Snijpunt \((2, 1)\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Maximale winst',
      intro: String.raw`<p>Bert produceert en verkoopt souvenirs van de Utrechtse Domtoren. Het aantal souvenirs dat hij per dag produceert hangt alleen af van het geld dat hij investeert in het produceren van deze souvenirs. Dit aantal wordt gegeven door</p>
\[ Q(I) = \sqrt{5I - 10} \]
<p>met \(I\) het geïnvesteerde geld (de investering) in euro’s.</p>
<p>De prijs waarbij alle souvenirs verkocht worden hangt af van het aantal souvenirs dat hij produceert. Deze prijs (in euro’s) wordt gegeven door</p>
\[ P(Q) = 20 - \tfrac{1}{5}Q \]
<p>Bert besluit om deze formule te gebruiken om de verkoopprijs te bepalen.<br>De opbrengst uit de verkoop van deze souvenirs wordt dan gegeven door</p>
\[ R = QP = Q\left(20 - \tfrac{1}{5}Q\right) \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\dfrac{\text{d}R}{\text{d}Q}\) om algebraïsch het aantal souvenirs te berekenen waarbij de opbrengst maximaal is.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}R}{\text{d}Q} = 1 \cdot \left(20 - \tfrac{1}{5}Q\right) + Q \cdot \left(-\tfrac{1}{5}\right) \quad \text{of} \quad R = 20Q - \tfrac{1}{5}Q^2 \]
<p>Uit beide volgt \(\dfrac{\text{d}R}{\text{d}Q} = 20 - \tfrac{2}{5}Q\).</p>
\[ \frac{\text{d}R}{\text{d}Q} = 0 \Leftrightarrow 20 - \tfrac{2}{5}Q = 0 \Leftrightarrow \tfrac{2}{5}Q = 20 \]
<p>Dit geeft \(Q = 20 \cdot \tfrac{5}{2} = 50\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de investering van Bert als de verkoopprijs van de souvenirs 12 euro is.</p>`,
          uitwerking: String.raw`<p>Eerst \(P = 12\) invullen in \(P = 20 - \tfrac{1}{5}Q\).</p>
<p>Dit geeft \(12 = 20 - \tfrac{1}{5}Q \Leftrightarrow \tfrac{1}{5}Q = 8 \Leftrightarrow Q = 40\).</p>
<p>\(Q = 40\) invullen in \(Q = \sqrt{5I - 10}\) geeft dan \(5I - 10 = 40^2\).</p>
<p>Hieruit volgt \(5I = 1600 + 10 = 1610 \Leftrightarrow I = 322\).</p>
<p class="alt">Kan ook:</p>
<p>\(Q = \sqrt{5I - 10}\) substitueren in \(P = 20 - \tfrac{1}{5}Q\) geeft \(P = 20 - \tfrac{1}{5}\sqrt{5I - 10}\).</p>
<p>\(P = 12\) geeft dan \(12 = 20 - \tfrac{1}{5}\sqrt{5I - 10} \Leftrightarrow \sqrt{5I - 10} = 40\).</p>
<p>Hieruit volgt \(5I - 10 = 40^2 \Leftrightarrow 5I = 1600 + 10 = 1610 \Leftrightarrow I = 322\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Bovenstaande formules kunnen worden gecombineerd tot één formule die de winst (in euro’s) van Bert geeft als functie van zijn investering (in euro’s). Deze functie wordt gegeven door de formule</p>
\[ W(I) = 2 - 2I + 20\sqrt{5I - 10} \]`,
          tekst: String.raw`<p>Toon aan dat deze formule correct is door de daarboven gegeven formules te substitueren in de formule \(\textit{Winst} = \textit{Opbrengst} - \textit{Investering}\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
W = R - I &= Q\left(20 - \tfrac{1}{5}Q\right) - I \\
&= \sqrt{5I - 10}\left(20 - \tfrac{1}{5}\sqrt{5I - 10}\right) - I \quad \left(\text{of } 20Q - \tfrac{1}{5}Q^2 - I\right) \\
&= 20\sqrt{5I - 10} - \tfrac{1}{5}(5I - 10) - I \\
&= 20\sqrt{5I - 10} - I + 2 - I = 2 - 2I + 20\sqrt{5I - 10}
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Bereken de maximale winst algebraïsch.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}W}{\text{d}I} = -2 + 20 \cdot \frac{1}{2\sqrt{5I - 10}} \cdot 5 = -2 + \frac{50}{\sqrt{5I - 10}} \]
\[ \frac{\text{d}W}{\text{d}I} = 0 \Leftrightarrow \frac{50}{\sqrt{5I - 10}} = 2 \Leftrightarrow \sqrt{5I - 10} = \frac{50}{2} \Leftrightarrow 5I - 10 = 25^2 \Leftrightarrow 5I = 635 \Leftrightarrow I = 127 \]
<p>Dit geeft \(W_{\text{max}} = 2 - 254 + 20\sqrt{625} = -252 + 500 = 248\) euro.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Tonic',
      intro: String.raw`<p>Het bedrijf Royal Pub produceert literflessen tonic. Het volume van de inhoud van deze flessen is normaal verdeeld met gemiddelde \(\mu_V = 1040\) ml en standaardafwijking \(\sigma_V = 23\) ml.</p>
<p>De dichtheid van de tonic is 1,087 g/ml. Dat betekent dat het gewicht van de inhoud van de flessen normaal verdeeld is met gemiddelde \(\mu_G = 1130{,}5\) g en standaardafwijking \(\sigma_G = 25{,}0\) g.</p>
<p>De flessen zijn van plastic gemaakt. Het gewicht van lege flessen is normaal verdeeld met gemiddelde \(\mu_F = 90{,}5\) g en standaardafwijking \(\sigma_F = 3{,}0\) g.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van het totale gewicht van een gevulde fles tonic.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\mu_T &= \mu_G + \mu_F = 1130{,}5 + 90{,}5 = 1221{,}0 \text{ g} \\
\sigma_T^2 &= \sigma_G^2 + \sigma_F^2 = 25^2 + 3^2 = 634, \quad \text{dus} \quad \sigma_T = \sqrt{634} \approx 25{,}18 \text{ g}
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Regelmatig wordt er gecontroleerd of de gemiddelde vulinhoud van de flessen tonic nog steeds 1040 ml is. Dit wordt getoetst door de gemiddelde vulinhoud te bepalen bij een steekproef van 100 flessen. Daarbij neemt men aan dat de standaardafwijking nog steeds 23 ml bedraagt en men neemt als significantieniveau \(\alpha = 5\%\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 1040\); \(H_1\colon \mu \ne 1040\)</p>`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>De gemiddelde vulinhoud van de 100 flessen in de steekproef blijkt 1036 ml te zijn.<br>De bijbehorende overschrijdingskans is 0,041.</p>`,
          tekst: String.raw`<p>Geef de parameters van de toetsingsgrootheid waarmee deze overschrijdingskans is berekend.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\) is normaal verdeeld met \(\mu_T = 1040\) en \(\sigma_T = \dfrac{23}{\sqrt{100}} = 2{,}3\).</p>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Wat is de uitkomst van de toetsingsprocedure bij deze steekproefuitkomst? Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>Dit is een tweezijdige toets, dus moet de overschrijdingskans vergeleken worden met \(\tfrac{1}{2}\alpha = 0{,}025\).</p>
<p>\(0{,}041 > 0{,}025\), dus de nulhypothese moet niet verworpen worden.</p>
<p>Er is niet voldoende reden om aan te nemen dat de inhoud van de flessen niet gelijk is aan 1040 ml.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Getij in een haven',
      intro: String.raw`<p>Het getij is de periodieke wisseling van de waterstand, en de daarmee samenhangende getijstroom, die op Aarde optreedt als gevolg van de zwaartekracht van de Maan en, in mindere mate, die van de Zon.</p>
<p>Als gevolg van dit fenomeen varieert de diepte van de haven van Sinusstad in de loop van de tijd. Voor de eerste 25 uur van augustus 2018 wordt \(D\), de diepte van de haven in meters, als functie van \(t\), de tijd in uren, weergegeven in de figuur hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 520 292" role="img" aria-label="grafiek van de diepte D (in meter) tegen de tijd t (in uren) voor 0 ≤ t ≤ 25: een sinusgrafiek die op t = 0 bij D = 2,6 stijgend begint, met toppen van 4,8 en dalen van 0,4">
<defs><marker id="t2pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<path d="M48 20V284 M64 20V284 M72 20V284 M80 20V284 M88 20V284 M104 20V284 M112 20V284 M120 20V284 M128 20V284 M144 20V284 M152 20V284 M160 20V284 M168 20V284 M184 20V284 M192 20V284 M200 20V284 M208 20V284 M224 20V284 M232 20V284 M240 20V284 M248 20V284 M264 20V284 M272 20V284 M280 20V284 M288 20V284 M304 20V284 M312 20V284 M320 20V284 M328 20V284 M344 20V284 M352 20V284 M360 20V284 M368 20V284 M384 20V284 M392 20V284 M400 20V284 M408 20V284 M424 20V284 M432 20V284 M440 20V284 M448 20V284 M464 20V284 M472 20V284 M480 20V284 M488 20V284 M44 280H492 M44 264H492 M44 256H492 M44 248H492 M44 240H492 M44 224H492 M44 216H492 M44 208H492 M44 200H492 M44 184H492 M44 176H492 M44 168H492 M44 160H492 M44 144H492 M44 136H492 M44 128H492 M44 120H492 M44 104H492 M44 96H492 M44 88H492 M44 80H492 M44 64H492 M44 56H492 M44 48H492 M44 40H492 M44 24H492" stroke="#e4e6ee" stroke-width="0.6" fill="none"/>
<path d="M56 20V284 M96 20V284 M136 20V284 M176 20V284 M216 20V284 M256 20V284 M296 20V284 M336 20V284 M376 20V284 M416 20V284 M456 20V284 M496 20V284 M44 272H492 M44 232H492 M44 192H492 M44 152H492 M44 112H492 M44 72H492 M44 32H492" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6" fill="none"/>
<line x1="44" y1="232" x2="504" y2="232" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t2pijl)"/>
<line x1="56" y1="284" x2="56" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t2pijl)"/>
<text x="63" y="24" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="496" y="224" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<g font-size="13" fill="#4b4f63"><text x="48" y="249" text-anchor="middle">0</text><text x="96" y="249" text-anchor="middle">2,5</text><text x="136" y="249" text-anchor="middle">5</text><text x="176" y="249" text-anchor="middle">7,5</text><text x="216" y="249" text-anchor="middle">10</text><text x="256" y="249" text-anchor="middle">12,5</text><text x="296" y="249" text-anchor="middle">15</text><text x="336" y="249" text-anchor="middle">17,5</text><text x="376" y="249" text-anchor="middle">20</text><text x="416" y="249" text-anchor="middle">22,5</text><text x="456" y="249" text-anchor="middle">25</text><text x="50" y="276.5" text-anchor="end">−1</text><text x="50" y="196.5" text-anchor="end">1</text><text x="50" y="156.5" text-anchor="end">2</text><text x="50" y="116.5" text-anchor="end">3</text><text x="50" y="76.5" text-anchor="end">4</text><text x="50" y="36.5" text-anchor="end">5</text></g>
<path d="M56.0 128.0 L57.6 123.6 L59.2 119.2 L60.8 114.8 L62.4 110.4 L64.0 106.1 L65.6 101.9 L67.2 97.7 L68.8 93.6 L70.4 89.5 L72.0 85.6 L73.6 81.8 L75.2 78.1 L76.8 74.5 L78.4 71.1 L80.0 67.8 L81.6 64.6 L83.2 61.6 L84.8 58.8 L86.4 56.2 L88.0 53.7 L89.6 51.4 L91.2 49.3 L92.8 47.5 L94.4 45.8 L96.0 44.3 L97.6 43.0 L99.2 42.0 L100.8 41.2 L102.4 40.6 L104.0 40.2 L105.6 40.0 L107.2 40.1 L108.8 40.3 L110.4 40.8 L112.0 41.6 L113.6 42.5 L115.2 43.7 L116.8 45.0 L118.4 46.6 L120.0 48.4 L121.6 50.4 L123.2 52.5 L124.8 54.9 L126.4 57.5 L128.0 60.2 L129.6 63.1 L131.2 66.2 L132.8 69.4 L134.4 72.8 L136.0 76.3 L137.6 79.9 L139.2 83.7 L140.8 87.6 L142.4 91.5 L144.0 95.6 L145.6 99.8 L147.2 104.0 L148.8 108.3 L150.4 112.6 L152.0 117.0 L153.6 121.4 L155.2 125.8 L156.8 130.2 L158.4 134.6 L160.0 139.0 L161.6 143.4 L163.2 147.7 L164.8 152.0 L166.4 156.2 L168.0 160.4 L169.6 164.5 L171.2 168.4 L172.8 172.3 L174.4 176.1 L176.0 179.7 L177.6 183.2 L179.2 186.6 L180.8 189.8 L182.4 192.9 L184.0 195.8 L185.6 198.5 L187.2 201.1 L188.8 203.5 L190.4 205.6 L192.0 207.6 L193.6 209.4 L195.2 211.0 L196.8 212.3 L198.4 213.5 L200.0 214.4 L201.6 215.2 L203.2 215.7 L204.8 215.9 L206.4 216.0 L208.0 215.8 L209.6 215.4 L211.2 214.8 L212.8 214.0 L214.4 213.0 L216.0 211.7 L217.6 210.2 L219.2 208.5 L220.8 206.7 L222.4 204.6 L224.0 202.3 L225.6 199.8 L227.2 197.2 L228.8 194.4 L230.4 191.4 L232.0 188.2 L233.6 184.9 L235.2 181.5 L236.8 177.9 L238.4 174.2 L240.0 170.4 L241.6 166.5 L243.2 162.4 L244.8 158.3 L246.4 154.1 L248.0 149.9 L249.6 145.6 L251.2 141.2 L252.8 136.8 L254.4 132.4 L256.0 128.0 L257.6 123.6 L259.2 119.2 L260.8 114.8 L262.4 110.4 L264.0 106.1 L265.6 101.9 L267.2 97.7 L268.8 93.6 L270.4 89.5 L272.0 85.6 L273.6 81.8 L275.2 78.1 L276.8 74.5 L278.4 71.1 L280.0 67.8 L281.6 64.6 L283.2 61.6 L284.8 58.8 L286.4 56.2 L288.0 53.7 L289.6 51.4 L291.2 49.3 L292.8 47.5 L294.4 45.8 L296.0 44.3 L297.6 43.0 L299.2 42.0 L300.8 41.2 L302.4 40.6 L304.0 40.2 L305.6 40.0 L307.2 40.1 L308.8 40.3 L310.4 40.8 L312.0 41.6 L313.6 42.5 L315.2 43.7 L316.8 45.0 L318.4 46.6 L320.0 48.4 L321.6 50.4 L323.2 52.5 L324.8 54.9 L326.4 57.5 L328.0 60.2 L329.6 63.1 L331.2 66.2 L332.8 69.4 L334.4 72.8 L336.0 76.3 L337.6 79.9 L339.2 83.7 L340.8 87.6 L342.4 91.5 L344.0 95.6 L345.6 99.8 L347.2 104.0 L348.8 108.3 L350.4 112.6 L352.0 117.0 L353.6 121.4 L355.2 125.8 L356.8 130.2 L358.4 134.6 L360.0 139.0 L361.6 143.4 L363.2 147.7 L364.8 152.0 L366.4 156.2 L368.0 160.4 L369.6 164.5 L371.2 168.4 L372.8 172.3 L374.4 176.1 L376.0 179.7 L377.6 183.2 L379.2 186.6 L380.8 189.8 L382.4 192.9 L384.0 195.8 L385.6 198.5 L387.2 201.1 L388.8 203.5 L390.4 205.6 L392.0 207.6 L393.6 209.4 L395.2 211.0 L396.8 212.3 L398.4 213.5 L400.0 214.4 L401.6 215.2 L403.2 215.7 L404.8 215.9 L406.4 216.0 L408.0 215.8 L409.6 215.4 L411.2 214.8 L412.8 214.0 L414.4 213.0 L416.0 211.7 L417.6 210.2 L419.2 208.5 L420.8 206.7 L422.4 204.6 L424.0 202.3 L425.6 199.8 L427.2 197.2 L428.8 194.4 L430.4 191.4 L432.0 188.2 L433.6 184.9 L435.2 181.5 L436.8 177.9 L438.4 174.2 L440.0 170.4 L441.6 166.5 L443.2 162.4 L444.8 158.3 L446.4 154.1 L448.0 149.9 L449.6 145.6 L451.2 141.2 L452.8 136.8 L454.4 132.4 L456.0 128.0" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>De functie waarvan de grafiek in de figuur hierboven is weergegeven heeft een functievoorschrift van de vorm</p>
\[ D(t) = A + B\sin(Ct) \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bepaal waarden van \(A\), \(B\) en \(C\) die bij bovenstaande beschrijving passen.</p>`,
          uitwerking: String.raw`<p>Aflezen: maximum 4,8; minimum 0,4; evenwichtsstand 2,6.<br><i>Twee van de drie moeten afgelezen worden.</i></p>
\[ \begin{aligned}
A &= \text{evenwichtsstand} = 2{,}6 \\
B &= \text{amplitude} = 2{,}2
\end{aligned} \]
<p>De periode is 12,5 uur, dus \(C = \dfrac{2\pi}{12{,}5} = \dfrac{4}{25}\pi = 0{,}16\pi \approx 0{,}503\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Om middernacht in de nacht van 1 augustus op 2 augustus is de diepte van de haven 1,54 m.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de andere tijdstippen op 2 augustus waarop de diepte van de haven 1,54 m is. Neem daarbij aan dat de grafiek op dezelfde manier doorloopt voor de volgende dag.</p>`,
          uitwerking: String.raw`<p>De periode is 12,5 uur, dus om 12.30 uur is de diepte van de haven ook 1,54 m.</p>
<p>Middernacht in de nacht van 1 op 2 augustus ligt 1 uur voordat de grafiek stijgend door de evenwichtsstand gaat. De andere tijdstippen waarop de diepte ook 1,54 m is, liggen dus 1 uur nadat de grafiek dalend door de evenwichtsstand gaat. De tijd tussen stijgend en dalend door de evenwichtsstand is een halve periode.</p>
<p>Eerste tijdstip: 1 uur (\(t = 25\)) \(+\ 6\tfrac{1}{4}\) uur (halve periode) \(+\) 1 uur \(=\) 8.15 uur.</p>
<p>Laatste tijdstip: 12,5 uur na 8.15 \(=\) 20.45 uur.</p>
<p>De tijdstippen zijn dus 8.15 uur, 12.30 uur en 20.45 uur.</p>
<p><i>Je kunt het antwoord ook vinden door de vergelijking \(D(t) = 1{,}54\) op te lossen en na te gaan welke van de oplossingen aan de omschrijving voldoen. Dit valt echter buiten de leerstof wiskunde A.</i></p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Drie groeimodellen',
      intro: String.raw`<p>Op een grote universiteitscampus komen drie studenten samen terug van een buitenlandse reis. Op die reis hebben ze een zeer besmettelijke, maar verder ongevaarlijke ziekte opgelopen. Wie deze ziekte oploopt, heeft een paar dagen last van wat kleine ongemakken, maar heeft daarna geen ziekteverschijnselen meer. Maar hij of zij blijft wel zijn of haar hele leven drager van deze ziekte.<br>Twee dagen nadat de drie studenten zijn teruggekomen, zijn er 48 studenten drager van deze ziekte en vier dagen na hun terugkomst zijn dat er 768.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Is er een <b>lineair</b> groeimodel dat bij deze cijfers past?<br>Zo nee, leg uit waarom niet, zo ja, bereken het aantal studenten dat volgens dit model drie dagen nadat de drie studenten teruggekomen zijn drager is van deze ziekte.</p>`,
          uitwerking: String.raw`<p>Bij lineaire groei is de toename per tijdseenheid constant.</p>
<p>De toename over de eerste twee dagen is \(48 - 3 = 45\), de toename over de tweede twee dagen is \(768 - 48 = 720\).</p>
<p>Er is dus geen sprake van lineaire groei.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Is er een <b>exponentieel</b> groeimodel dat bij deze cijfers past?<br>Zo nee, leg uit waarom niet, zo ja, bereken het aantal studenten dat volgens dit model drie dagen nadat de drie studenten teruggekomen zijn drager is van deze ziekte.</p>`,
          uitwerking: String.raw`<p>De groeifactor over de eerste twee dagen is \(\dfrac{48}{3} = 16\), de groeifactor over de tweede twee dagen is ook \(\dfrac{768}{48} = 16\), dus past een exponentieel groeimodel.</p>
<p>De groeifactor over één dag is \(16^{\frac{1}{2}} = 4\).</p>
<p>Het aantal dragers op dag 3 wordt dus gegeven door \(3 \cdot 4^3 = 48 \cdot 4 = 192\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Zowel in een lineair als in een exponentieel groeimodel zal het aantal studenten dat drager is van de ziekte op den duur boven iedere grens uitstijgen. Daarom wordt een derde groeimodel bestudeerd. Volgens dit derde groeimodel wordt het aantal dragers van de ziekte vanaf vier dagen na de terugkeer van de drie studenten bij benadering gegeven door</p>
\[ N(t) = 5000 \cdot \left(3 - 4\mathrm{e}^{-0{,}085t}\right) \]
<p>In deze formule is \(t\) de tijd in dagen met \(t = 0\) op de dag dat de drie studenten op de campus teruggekeerd zijn en is \(N(t)\) het aantal studenten dat drager is van deze ziekte.</p>`,
          tekst: String.raw`<p>Bereken de groeisnelheid van het aantal studenten dat drager is van de ziekte volgens dit derde model op \(t = 4\). (groeisnelheid = afgeleide groeifunctie).</p>`,
          uitwerking: String.raw`\[ N'(t) = 5000 \cdot \left(-4\mathrm{e}^{-0{,}085t}\right) \cdot (-0{,}085) = 1700 \cdot \mathrm{e}^{-0{,}085t} \]
\[ N'(4) = 1700 \cdot \mathrm{e}^{-0{,}085 \cdot 4} \approx 1210 \text{ dragers per dag} \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop er volgens deze formule 10 000 studenten drager zijn van deze ziekte.<br>Geef het antwoord afgerond op hele uren.</p>`,
          uitwerking: String.raw`\[ N(t) = 10\,000 \Leftrightarrow 5000 \cdot \left(3 - 4 \cdot \mathrm{e}^{-0{,}085t}\right) = 10\,000 \Leftrightarrow 3 - 4 \cdot \mathrm{e}^{-0{,}085t} = 2 \Leftrightarrow \mathrm{e}^{-0{,}085t} = 0{,}25 \]
<p>Dit geeft \(-0{,}085t = \ln(0{,}25) \Leftrightarrow t = \dfrac{\ln(0{,}25)}{-0{,}085} \approx 16{,}31\) dagen \(=\) 16 dagen en 7 uur.</p>`,
        },
        {
          deel: 'e',
          punten: 3,
          voor: String.raw`<p>Er wonen 20 000 studenten op de campus.</p>`,
          tekst: String.raw`<p>Hoeveel van deze studenten zullen op den duur volgens deze formule geen drager zijn van deze ziekte?</p>`,
          uitwerking: String.raw`<p>Op den duur wordt de term \(\mathrm{e}^{-0{,}085t}\) vrijwel 0.</p>
<p>Het aantal dragers wordt dus \(5000 \cdot 3 = 15\,000\).</p>
<p>Er zijn zodoende op den duur 5000 niet-dragers.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Vakantiebungalows',
      intro: String.raw`<p>RJ is de eigenaar van een klein vakantiepark met 18 bungalows. In de laatste week van juli is de vraag naar deze bungalows zo groot, dat hij alle bungalows die hij aanbiedt ook verhuurt. Uit ervaring weet hij echter dat 10% van de huurders niet verschijnt. Daarom overweegt hij om 20 bungalows te verhuren. In dat geval moet hij, als er 19 of 20 huurders verschijnen, alternatieve huisvesting regelen voor één of twee huurders en hun gezin. In deze vraag nemen we aan dat de huurders onafhankelijk van elkaar verschijnen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat er precies 18 huurders verschijnen als hij 20 bungalows verhuurt.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal huurders dat verschijnt, is binomiaal verdeeld met \(n = 20\) en \(p = 0{,}9\).</p>
\[ P(X = 18) = \binom{20}{18} \cdot 0{,}9^{18} \cdot 0{,}1^2 \approx 0{,}2852 \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Toon aan dat de kans dat 19 van de 20 huurders verschijnen gelijk is aan 0,2702 en dat de kans dat alle 20 huurders verschijnen gelijk is aan 0,1216 (afgerond op vier decimalen).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(X = 19) &= \binom{20}{19} \cdot 0{,}9^{19} \cdot 0{,}1 \approx 0{,}27017 \\
P(X = 20) &= 0{,}9^{20} \approx 0{,}12158
\end{aligned} \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Iedere huurder moet de volledige huur van 2000 euro per week vooraf betalen. Dat betekent dat RJ een opbrengst van 40 000 euro heeft als hij 20 bungalows verhuurt.<br>Hij moet echter voor iedere huurder die hij niet kan huisvesten in zijn 18 bungalows 4000 euro betalen om alternatieve huisvesting te regelen.</p>`,
          tekst: String.raw`<p>Onderzoek wat naar verwachting meer opbrengt: 18 bungalows verhuren, waardoor hij extra inkomsten mist als er tenminste twee huurders niet komen opdagen, of 20 bungalows verhuren met het risico dat hij voor alternatieve huisvesting moet betalen als er 19 of 20 huurders verschijnen.</p>`,
          uitwerking: String.raw`<p>De verwachte netto inkomsten als hij 20 bungalows verhuurt zijn</p>
\[ 40\,000 - 4000 \cdot 0{,}2702 - 8000 \cdot 0{,}1216 = 37\,946{,}40 \text{ euro} \]
<p>De inkomsten als hij 18 bungalows verhuurt zijn \(18 \cdot 2000 = 36\,000\) euro.</p>
<p>De verwachte inkomsten zijn hoger als hij 20 bungalows verhuurt.</p>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: String.raw`<p>Een andere mogelijkheid is natuurlijk om 19 bungalows te verhuren.</p>`,
          tekst: String.raw`<p>Bereken de verwachte netto opbrengst voor RJ bij deze mogelijkheid.</p>`,
          uitwerking: String.raw`\[ 19 \cdot 2000 - 4000 \cdot P(\text{alle 19 verschijnen}) = 38\,000 - 4000 \cdot 0{,}9^{19} \approx 37\,459{,}66 \text{ euro} \]`,
        },
      ],
    },
  ],
};
