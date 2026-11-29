/* Voorbeeldtentamen Wiskunde A, 15 december 2020. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T7 = {
  nr: 7,
  datum: '15 december 2020',
  duur: 140,
  cijfer: { deler: 70 / 9, plus: 1 },   // voorblad: punten / 10 × 9/7 + 1 = punten / (70/9) + 1
  puntentabel: { 1: 18, 2: 11, 3: 8, 4: 16, 5: 7, 6: 10 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^3 - 3x^2\).<br>De lijn \(\ell\) wordt gegeven door de vergelijking \(y = 4x\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de snijpunten van de grafiek van \(f\) met lijn \(\ell\).</p>`,
          uitwerking: String.raw`\[ f(x) = 4x \Leftrightarrow x^3 - 3x^2 = 4x \Leftrightarrow x^3 - 3x^2 - 4x = 0 \Leftrightarrow x(x^2 - 3x - 4) = 0 \]
<p>Dit geeft \(x = 0\) of \(x^2 - 3x - 4 = 0\).</p>
\[ x^2 - 3x - 4 = 0 \Leftrightarrow (x + 1)(x - 4) = 0 \Leftrightarrow x = -1 \vee x = 4 \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
<p>De coördinaten van de snijpunten zijn \((0, 0)\), \((-1, -4)\) en \((4, 16)\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) waarvoor de raaklijn aan de grafiek van \(f\) in het punt \(\bigl(a, f(a)\bigr)\) evenwijdig is aan lijn \(\ell\). Geef uw antwoorden afgerond op twee cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>Op te lossen: \(f'(a) = 4\).</p>
\[ f'(x) = 3x^2 - 6x \]
\[ 3x^2 - 6x = 4 \Leftrightarrow 3x^2 - 6x - 4 = 0 \Leftrightarrow x = \frac{6 \pm \sqrt{36 + 48}}{6} \Leftrightarrow x = \frac{6 + \sqrt{84}}{6} \approx 2{,}53 \ \text{ of } \ x = \frac{6 - \sqrt{84}}{6} \approx -0{,}53 \]
<p>De gevraagde waarden zijn dus \(a \approx 2{,}53\) en \(a \approx -0{,}53\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = \dfrac{3x^2 + 12}{2x}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) waarvoor de raaklijn aan de grafiek van \(g\) in het punt \(\bigl(a, g(a)\bigr)\) horizontaal loopt.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{6x \cdot 2x - (3x^2 + 12) \cdot 2}{(2x)^2} \]
<p>\(g'(a) = 0\) geeft dus</p>
\[ 12a^2 - (3a^2 + 12) \cdot 2 = 0 \Leftrightarrow 6a^2 - 24 = 0 \Leftrightarrow a^2 = 4 \Leftrightarrow a = 2 \vee a = -2 \]
<p class="alt">Kan ook:</p>
<p>\(g(x) = \tfrac{3}{2}x + \dfrac{6}{x}\), dus \(g'(x) = \tfrac{3}{2} - \dfrac{6}{x^2}\).</p>
\[ g'(a) = 0 \Leftrightarrow \frac{3}{2} - \frac{6}{a^2} = 0 \Leftrightarrow \frac{3}{2}a^2 - 6 = 0 \Leftrightarrow a^2 = 4 \Leftrightarrow a = 2 \vee a = -2 \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = x^2 \cdot \mathrm{e}^{-x}\).<br>Punt P is het snijpunt van de grafiek van \(h\) met de verticale lijn met vergelijking \(x = 1\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de grafiek van \(h\) in punt P.</p>`,
          uitwerking: String.raw`\[ h'(x) = 2x \cdot \mathrm{e}^{-x} + x^2 \cdot \bigl[\mathrm{e}^{-x}\bigr]' = 2x \cdot \mathrm{e}^{-x} - x^2 \cdot \mathrm{e}^{-x} \]
<p>Dit geeft \(h'(1) = 2 \cdot \mathrm{e}^{-1} - 1 \cdot \mathrm{e}^{-1} = \mathrm{e}^{-1} \ (\approx 0{,}368)\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Winst (of niet)',
      intro: String.raw`<p>De winst op een product is het verschil tussen de opbrengsten en de kosten.<br>Voor een zeker product worden de kosten per eenheid \(C\) voor de productie \(Q\) gegeven door de formule</p>
\[ C = 3 + \frac{11}{Q} \]
<p>In deze formule is \(C\) in duizenden euro’s en is \(Q\) gewicht van het product in tonnen (1 ton = 1000 kg, dus \(Q\) hoeft geen geheel getal te zijn). Dit product wordt op bestelling geproduceerd, dus de gehele productie wordt verkocht.</p>
<p>De totale opbrengst van de verkoop van dit artikel wordt gegeven door</p>
\[ R = 4 + 10\sqrt{Q} \]
<p>met \(R\) in duizenden euro’s.</p>
<p>De totale winst op dit product wordt zodoende gegeven door</p>
\[ P = -3Q + 10\sqrt{Q} - 7 \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Laat zien hoe deze laatste formule afgeleid wordt uit de hierboven gegeven formules voor \(C\) en \(R\).</p>`,
          uitwerking: String.raw`\[ P = R - QC = 4 + 10\sqrt{Q} - Q\left(3 + \frac{11}{Q}\right) = 4 + 10\sqrt{Q} - (3Q + 11) \]
\[ = 4 + 10\sqrt{Q} - 3Q - 11 = -3Q + 10\sqrt{Q} + 4 - 11 = -3Q + 10\sqrt{Q} - 7 \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>In de figuur hieronder ziet u de grafiek die bij de formule van \(P\) hoort.</p>
<figure class="tfig"><svg viewBox="0 0 440 310" role="img" aria-label="grafiek van P tegen Q: begint op P = -7 bij Q = 0, stijgt steil, snijdt de Q-as, bereikt een top net boven de Q-as, snijdt de Q-as opnieuw en daalt daarna">
<defs><marker id="t7pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="20" y1="70" x2="428" y2="70" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t7pijl2)"/>
<line x1="50" y1="311" x2="50" y2="11" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t7pijl2)"/>
<text x="58" y="21" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">P</text>
<text x="417" y="60" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">Q</text>
<path d="M50.0 266.0 L50.0 263.6 L50.0 261.2 L50.0 258.9 L50.0 256.5 L50.1 254.2 L50.1 251.9 L50.1 249.5 L50.1 247.2 L50.2 244.9 L50.2 242.7 L50.2 240.4 L50.3 238.2 L50.3 235.9 L50.4 233.7 L50.5 231.5 L50.5 229.3 L50.6 227.1 L50.7 224.9 L50.7 222.7 L50.8 220.6 L50.9 218.4 L51.0 216.3 L51.1 214.2 L51.2 212.1 L51.3 210.0 L51.4 207.9 L51.5 205.8 L51.6 203.8 L51.7 201.7 L51.8 199.7 L52.0 197.7 L52.1 195.7 L52.2 193.7 L52.4 191.7 L52.5 189.7 L52.7 187.8 L52.8 185.8 L53.0 183.9 L53.1 182.0 L53.3 180.1 L53.4 178.2 L53.6 176.3 L53.8 174.4 L54.0 172.5 L54.1 170.7 L54.3 168.9 L54.5 167.0 L54.7 165.2 L54.9 163.4 L55.1 161.6 L55.3 159.9 L55.5 158.1 L55.8 156.4 L56.0 154.6 L56.2 152.9 L56.4 151.2 L56.7 149.5 L56.9 147.8 L57.1 146.1 L57.4 144.5 L57.6 142.8 L57.9 141.2 L58.1 139.5 L58.4 137.9 L58.7 136.3 L58.9 134.7 L59.2 133.2 L59.5 131.6 L59.7 130.0 L60.0 128.5 L60.3 127.0 L60.6 125.4 L60.9 123.9 L61.2 122.5 L61.5 121.0 L61.8 119.5 L62.1 118.1 L62.5 116.6 L62.8 115.2 L63.1 113.8 L63.4 112.4 L63.8 111.0 L64.1 109.6 L64.4 108.2 L64.8 106.9 L65.1 105.5 L65.5 104.2 L65.9 102.9 L66.2 101.6 L66.6 100.3 L67.0 99.0 L67.3 97.7 L67.7 96.5 L68.1 95.2 L68.5 94.0 L68.9 92.7 L69.3 91.5 L69.7 90.3 L70.1 89.2 L70.5 88.0 L70.9 86.8 L71.3 85.7 L71.7 84.5 L72.1 83.4 L72.6 82.3 L73.0 81.2 L73.4 80.1 L73.9 79.1 L74.3 78.0 L74.8 76.9 L75.2 75.9 L75.7 74.9 L76.1 73.9 L76.6 72.9 L77.1 71.9 L77.6 70.9 L78.0 69.9 L78.5 69.0 L79.0 68.1 L79.5 67.1 L80.0 66.2 L80.5 65.3 L81.0 64.4 L81.5 63.5 L82.0 62.7 L82.5 61.8 L83.0 61.0 L83.5 60.2 L84.1 59.3 L84.6 58.5 L85.1 57.7 L85.7 57.0 L86.2 56.2 L86.8 55.4 L87.3 54.7 L87.9 54.0 L88.4 53.3 L89.0 52.6 L89.6 51.9 L90.1 51.2 L90.7 50.5 L91.3 49.9 L91.9 49.2 L92.5 48.6 L93.0 48.0 L93.6 47.4 L94.2 46.8 L94.8 46.2 L95.5 45.6 L96.1 45.1 L96.7 44.5 L97.3 44.0 L97.9 43.5 L98.6 42.9 L99.2 42.4 L99.8 42.0 L100.5 41.5 L101.1 41.0 L101.8 40.6 L102.4 40.1 L103.1 39.7 L103.7 39.3 L104.4 38.9 L105.1 38.5 L105.7 38.2 L106.4 37.8 L107.1 37.4 L107.8 37.1 L108.5 36.8 L109.2 36.5 L109.9 36.2 L110.6 35.9 L111.3 35.6 L112.0 35.4 L112.7 35.1 L113.4 34.9 L114.1 34.6 L114.9 34.4 L115.6 34.2 L116.3 34.0 L117.1 33.9 L117.8 33.7 L118.6 33.5 L119.3 33.4 L120.1 33.3 L120.8 33.2 L121.6 33.1 L122.4 33.0 L123.1 32.9 L123.9 32.8 L124.7 32.8 L125.5 32.7 L126.3 32.7 L127.1 32.7 L127.9 32.7 L128.7 32.7 L129.5 32.7 L130.3 32.7 L131.1 32.8 L131.9 32.8 L132.7 32.9 L133.5 33.0 L134.4 33.1 L135.2 33.2 L136.0 33.3 L136.9 33.4 L137.7 33.6 L138.6 33.7 L139.4 33.9 L140.3 34.1 L141.2 34.3 L142.0 34.5 L142.9 34.7 L143.8 34.9 L144.6 35.1 L145.5 35.4 L146.4 35.7 L147.3 35.9 L148.2 36.2 L149.1 36.5 L150.0 36.9 L150.9 37.2 L151.8 37.5 L152.7 37.9 L153.7 38.2 L154.6 38.6 L155.5 39.0 L156.4 39.4 L157.4 39.8 L158.3 40.2 L159.3 40.7 L160.2 41.1 L161.2 41.6 L162.1 42.1 L163.1 42.5 L164.0 43.0 L165.0 43.6 L166.0 44.1 L167.0 44.6 L167.9 45.2 L168.9 45.7 L169.9 46.3 L170.9 46.9 L171.9 47.5 L172.9 48.1 L173.9 48.7 L174.9 49.3 L175.9 50.0 L176.9 50.6 L178.0 51.3 L179.0 52.0 L180.0 52.7 L181.1 53.4 L182.1 54.1 L183.1 54.9 L184.2 55.6 L185.2 56.4 L186.3 57.1 L187.3 57.9 L188.4 58.7 L189.5 59.5 L190.5 60.3 L191.6 61.2 L192.7 62.0 L193.8 62.8 L194.9 63.7 L196.0 64.6 L197.1 65.5 L198.2 66.4 L199.3 67.3 L200.4 68.2 L201.5 69.2 L202.6 70.1 L203.7 71.1 L204.8 72.1 L206.0 73.1 L207.1 74.1 L208.2 75.1 L209.4 76.1 L210.5 77.1 L211.7 78.2 L212.8 79.3 L214.0 80.3 L215.1 81.4 L216.3 82.5 L217.5 83.6 L218.7 84.8 L219.8 85.9 L221.0 87.1 L222.2 88.2 L223.4 89.4 L224.6 90.6 L225.8 91.8 L227.0 93.0 L228.2 94.2 L229.4 95.4 L230.6 96.7 L231.8 98.0 L233.0 99.2 L234.3 100.5 L235.5 101.8 L236.7 103.1 L238.0 104.4 L239.2 105.8 L240.5 107.1 L241.7 108.5 L243.0 109.9 L244.2 111.2 L245.5 112.6 L246.8 114.0 L248.0 115.5 L249.3 116.9 L250.6 118.3 L251.9 119.8 L253.2 121.3 L254.5 122.7 L255.8 124.2 L257.1 125.7 L258.4 127.3 L259.7 128.8 L261.0 130.3 L262.3 131.9 L263.6 133.5 L264.9 135.0 L266.3 136.6 L267.6 138.2 L268.9 139.9 L270.3 141.5 L271.6 143.1 L273.0 144.8 L274.3 146.4 L275.7 148.1 L277.0 149.8 L278.4 151.5 L279.8 153.2 L281.2 155.0 L282.5 156.7 L283.9 158.4 L285.3 160.2 L286.7 162.0 L288.1 163.8 L289.5 165.6 L290.9 167.4 L292.3 169.2 L293.7 171.1 L295.1 172.9 L296.5 174.8 L298.0 176.6 L299.4 178.5 L300.8 180.4 L302.3 182.3 L303.7 184.3 L305.1 186.2 L306.6 188.1 L308.0 190.1 L309.5 192.1 L311.0 194.1 L312.4 196.1 L313.9 198.1 L315.4 200.1 L316.8 202.1 L318.3 204.2 L319.8 206.2 L321.3 208.3 L322.8 210.4 L324.3 212.5 L325.8 214.6 L327.3 216.7 L328.8 218.8 L330.3 221.0 L331.8 223.1 L333.3 225.3 L334.9 227.5 L336.4 229.7 L337.9 231.9 L339.5 234.1 L341.0 236.4 L342.6 238.6 L344.1 240.8 L345.7 243.1 L347.2 245.4 L348.8 247.7 L350.3 250.0 L351.9 252.3 L353.5 254.6 L355.1 257.0 L356.7 259.3 L358.2 261.7 L359.8 264.1 L361.4 266.5 L363.0 268.9 L364.6 271.3 L366.2 273.7 L367.8 276.2 L369.5 278.6 L371.1 281.1 L372.7 283.5 L374.3 286.0 L376.0 288.5 L377.6 291.1" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(Q\) waarvoor de winst positief is.</p>`,
          uitwerking: String.raw`<p>\(P = 0 \Leftrightarrow -3Q + 10\sqrt{Q} - 7 = 0\) kun je oplossen met de substitutie \(y = \sqrt{Q}\).</p>
<p>Dit geeft</p>
\[ -3y^2 + 10y - 7 = 0 \Leftrightarrow y = \frac{-10 \pm \sqrt{100 - 84}}{-6} \Leftrightarrow y = 1 \vee y = \frac{7}{3} \Rightarrow Q = 1 \vee Q = \frac{49}{9} \]
<p>De winst is positief voor \(1 < Q < \frac{49}{9}\).</p>
<p class="alt">Kan ook (andere oplossing van de vergelijking \(P = 0\)):</p>
<p>\(P = 0 \Leftrightarrow -3Q + 10\sqrt{Q} - 7 = 0 \Leftrightarrow 10\sqrt{Q} = 3Q + 7\) kun je oplossen door links en rechts te kwadrateren.</p>
\[ \bigl(10\sqrt{Q}\bigr)^2 = (3Q + 7)^2 \Leftrightarrow 100Q = 9Q^2 + 42Q + 49 \]
\[ \Leftrightarrow 9Q^2 - 58Q + 49 = 0 \Leftrightarrow Q = \frac{58 + \sqrt{58^2 - 4 \cdot 9 \cdot 49}}{2 \cdot 9} = \frac{58 + 40}{18} = \frac{49}{9} \ \vee \ Q = \frac{58 - 40}{18} = 1 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarde van \(Q\) waarvoor \(P\) maximaal is.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}P}{\text{d}Q} = -3 + \frac{10}{2\sqrt{Q}} = -3 + \frac{5}{\sqrt{Q}} \]
\[ \frac{\text{d}P}{\text{d}Q} = 0 \Leftrightarrow 3 = \frac{5}{\sqrt{Q}} \Leftrightarrow 3\sqrt{Q} = 5 \Leftrightarrow \sqrt{Q} = \frac{5}{3} \Rightarrow Q = \frac{25}{9} \]`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een windmolen',
      intro: String.raw`<p>Boer Bert heeft een windmolen op zijn land staan. Op één van de wieken van deze windmolen is een sensor gemonteerd, die onder meer de windsnelheid meet.</p>
<p>Op een gunstige dag waait de wind constant en draaien de wieken van deze molen met een constante snelheid. In de figuur hieronder ziet u de grafiek die het verband geeft tussen \(H\), de hoogte van de sensor boven de grond in meters, en \(t\), de tijd in seconden.</p>
<figure class="tfig"><svg viewBox="0 0 520 310" role="img" aria-label="grafiek van H tegen t voor t van 0 tot 24: een sinusoïde tussen H = 40 en H = 70 met evenwichtsstand 55 en periode 5; op t = 0 is H = 55 en stijgend, toppen bij t = 1,25, 6,25, 11,25, 16,25 en 21,25">
<defs><marker id="t7pijl3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="68" y1="280" x2="68" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="86" y1="280" x2="86" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="104" y1="280" x2="104" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="122" y1="280" x2="122" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="140" y1="280" x2="140" y2="25" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="158" y1="280" x2="158" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="176" y1="280" x2="176" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="194" y1="280" x2="194" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="212" y1="280" x2="212" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="230" y1="280" x2="230" y2="25" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="248" y1="280" x2="248" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="266" y1="280" x2="266" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="284" y1="280" x2="284" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="302" y1="280" x2="302" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="320" y1="280" x2="320" y2="25" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="338" y1="280" x2="338" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="356" y1="280" x2="356" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="374" y1="280" x2="374" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="392" y1="280" x2="392" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="410" y1="280" x2="410" y2="25" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="428" y1="280" x2="428" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="446" y1="280" x2="446" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="464" y1="280" x2="464" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="482" y1="280" x2="482" y2="25" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="274" x2="482" y2="274" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="268" x2="482" y2="268" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="262" x2="482" y2="262" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="256" x2="482" y2="256" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="250" x2="482" y2="250" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="244" x2="482" y2="244" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="238" x2="482" y2="238" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="232" x2="482" y2="232" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="226" x2="482" y2="226" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="220" x2="482" y2="220" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="214" x2="482" y2="214" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="208" x2="482" y2="208" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="202" x2="482" y2="202" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="196" x2="482" y2="196" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="190" x2="482" y2="190" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="184" x2="482" y2="184" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="178" x2="482" y2="178" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="172" x2="482" y2="172" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="166" x2="482" y2="166" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="160" x2="482" y2="160" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="154" x2="482" y2="154" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="148" x2="482" y2="148" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="142" x2="482" y2="142" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="136" x2="482" y2="136" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="130" x2="482" y2="130" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="124" x2="482" y2="124" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="118" x2="482" y2="118" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="112" x2="482" y2="112" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="106" x2="482" y2="106" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="100" x2="482" y2="100" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="94" x2="482" y2="94" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="88" x2="482" y2="88" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="82" x2="482" y2="82" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="76" x2="482" y2="76" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="70" x2="482" y2="70" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="64" x2="482" y2="64" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="58" x2="482" y2="58" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="52" x2="482" y2="52" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="46" x2="482" y2="46" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="40" x2="482" y2="40" stroke="#9aa0b4" stroke-width="0.8"/>
<line x1="50" y1="34" x2="482" y2="34" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="28" x2="482" y2="28" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="280" x2="509" y2="280" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t7pijl3)"/>
<line x1="50" y1="280" x2="50" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t7pijl3)"/>
<text x="42" y="254" font-size="13" fill="#4b4f63" text-anchor="end">10</text>
<text x="42" y="224" font-size="13" fill="#4b4f63" text-anchor="end">20</text>
<text x="42" y="194" font-size="13" fill="#4b4f63" text-anchor="end">30</text>
<text x="42" y="164" font-size="13" fill="#4b4f63" text-anchor="end">40</text>
<text x="42" y="134" font-size="13" fill="#4b4f63" text-anchor="end">50</text>
<text x="42" y="104" font-size="13" fill="#4b4f63" text-anchor="end">60</text>
<text x="42" y="74" font-size="13" fill="#4b4f63" text-anchor="end">70</text>
<text x="42" y="44" font-size="13" fill="#4b4f63" text-anchor="end">80</text>
<text x="50" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">0</text>
<text x="140" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">5</text>
<text x="230" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">10</text>
<text x="320" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">15</text>
<text x="410" y="298" font-size="13" fill="#4b4f63" text-anchor="middle">20</text>
<text x="58" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">H</text>
<text x="500" y="272" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M50.0 115.0 L50.9 112.2 L51.8 109.4 L52.7 106.6 L53.6 103.8 L54.5 101.1 L55.4 98.4 L56.3 95.8 L57.2 93.3 L58.1 90.9 L59.0 88.5 L59.9 86.3 L60.8 84.2 L61.7 82.2 L62.6 80.3 L63.5 78.6 L64.4 77.0 L65.3 75.6 L66.2 74.3 L67.1 73.2 L68.0 72.2 L68.9 71.4 L69.8 70.8 L70.7 70.4 L71.6 70.1 L72.5 70.0 L73.4 70.1 L74.3 70.4 L75.2 70.8 L76.1 71.4 L77.0 72.2 L77.9 73.2 L78.8 74.3 L79.7 75.6 L80.6 77.0 L81.5 78.6 L82.4 80.3 L83.3 82.2 L84.2 84.2 L85.1 86.3 L86.0 88.5 L86.9 90.9 L87.8 93.3 L88.7 95.8 L89.6 98.4 L90.5 101.1 L91.4 103.8 L92.3 106.6 L93.2 109.4 L94.1 112.2 L95.0 115.0 L95.9 117.8 L96.8 120.6 L97.7 123.4 L98.6 126.2 L99.5 128.9 L100.4 131.6 L101.3 134.2 L102.2 136.7 L103.1 139.1 L104.0 141.5 L104.9 143.7 L105.8 145.8 L106.7 147.8 L107.6 149.7 L108.5 151.4 L109.4 153.0 L110.3 154.4 L111.2 155.7 L112.1 156.8 L113.0 157.8 L113.9 158.6 L114.8 159.2 L115.7 159.6 L116.6 159.9 L117.5 160.0 L118.4 159.9 L119.3 159.6 L120.2 159.2 L121.1 158.6 L122.0 157.8 L122.9 156.8 L123.8 155.7 L124.7 154.4 L125.6 153.0 L126.5 151.4 L127.4 149.7 L128.3 147.8 L129.2 145.8 L130.1 143.7 L131.0 141.5 L131.9 139.1 L132.8 136.7 L133.7 134.2 L134.6 131.6 L135.5 128.9 L136.4 126.2 L137.3 123.4 L138.2 120.6 L139.1 117.8 L140.0 115.0 L140.9 112.2 L141.8 109.4 L142.7 106.6 L143.6 103.8 L144.5 101.1 L145.4 98.4 L146.3 95.8 L147.2 93.3 L148.1 90.9 L149.0 88.5 L149.9 86.3 L150.8 84.2 L151.7 82.2 L152.6 80.3 L153.5 78.6 L154.4 77.0 L155.3 75.6 L156.2 74.3 L157.1 73.2 L158.0 72.2 L158.9 71.4 L159.8 70.8 L160.7 70.4 L161.6 70.1 L162.5 70.0 L163.4 70.1 L164.3 70.4 L165.2 70.8 L166.1 71.4 L167.0 72.2 L167.9 73.2 L168.8 74.3 L169.7 75.6 L170.6 77.0 L171.5 78.6 L172.4 80.3 L173.3 82.2 L174.2 84.2 L175.1 86.3 L176.0 88.5 L176.9 90.9 L177.8 93.3 L178.7 95.8 L179.6 98.4 L180.5 101.1 L181.4 103.8 L182.3 106.6 L183.2 109.4 L184.1 112.2 L185.0 115.0 L185.9 117.8 L186.8 120.6 L187.7 123.4 L188.6 126.2 L189.5 128.9 L190.4 131.6 L191.3 134.2 L192.2 136.7 L193.1 139.1 L194.0 141.5 L194.9 143.7 L195.8 145.8 L196.7 147.8 L197.6 149.7 L198.5 151.4 L199.4 153.0 L200.3 154.4 L201.2 155.7 L202.1 156.8 L203.0 157.8 L203.9 158.6 L204.8 159.2 L205.7 159.6 L206.6 159.9 L207.5 160.0 L208.4 159.9 L209.3 159.6 L210.2 159.2 L211.1 158.6 L212.0 157.8 L212.9 156.8 L213.8 155.7 L214.7 154.4 L215.6 153.0 L216.5 151.4 L217.4 149.7 L218.3 147.8 L219.2 145.8 L220.1 143.7 L221.0 141.5 L221.9 139.1 L222.8 136.7 L223.7 134.2 L224.6 131.6 L225.5 128.9 L226.4 126.2 L227.3 123.4 L228.2 120.6 L229.1 117.8 L230.0 115.0 L230.9 112.2 L231.8 109.4 L232.7 106.6 L233.6 103.8 L234.5 101.1 L235.4 98.4 L236.3 95.8 L237.2 93.3 L238.1 90.9 L239.0 88.5 L239.9 86.3 L240.8 84.2 L241.7 82.2 L242.6 80.3 L243.5 78.6 L244.4 77.0 L245.3 75.6 L246.2 74.3 L247.1 73.2 L248.0 72.2 L248.9 71.4 L249.8 70.8 L250.7 70.4 L251.6 70.1 L252.5 70.0 L253.4 70.1 L254.3 70.4 L255.2 70.8 L256.1 71.4 L257.0 72.2 L257.9 73.2 L258.8 74.3 L259.7 75.6 L260.6 77.0 L261.5 78.6 L262.4 80.3 L263.3 82.2 L264.2 84.2 L265.1 86.3 L266.0 88.5 L266.9 90.9 L267.8 93.3 L268.7 95.8 L269.6 98.4 L270.5 101.1 L271.4 103.8 L272.3 106.6 L273.2 109.4 L274.1 112.2 L275.0 115.0 L275.9 117.8 L276.8 120.6 L277.7 123.4 L278.6 126.2 L279.5 128.9 L280.4 131.6 L281.3 134.2 L282.2 136.7 L283.1 139.1 L284.0 141.5 L284.9 143.7 L285.8 145.8 L286.7 147.8 L287.6 149.7 L288.5 151.4 L289.4 153.0 L290.3 154.4 L291.2 155.7 L292.1 156.8 L293.0 157.8 L293.9 158.6 L294.8 159.2 L295.7 159.6 L296.6 159.9 L297.5 160.0 L298.4 159.9 L299.3 159.6 L300.2 159.2 L301.1 158.6 L302.0 157.8 L302.9 156.8 L303.8 155.7 L304.7 154.4 L305.6 153.0 L306.5 151.4 L307.4 149.7 L308.3 147.8 L309.2 145.8 L310.1 143.7 L311.0 141.5 L311.9 139.1 L312.8 136.7 L313.7 134.2 L314.6 131.6 L315.5 128.9 L316.4 126.2 L317.3 123.4 L318.2 120.6 L319.1 117.8 L320.0 115.0 L320.9 112.2 L321.8 109.4 L322.7 106.6 L323.6 103.8 L324.5 101.1 L325.4 98.4 L326.3 95.8 L327.2 93.3 L328.1 90.9 L329.0 88.5 L329.9 86.3 L330.8 84.2 L331.7 82.2 L332.6 80.3 L333.5 78.6 L334.4 77.0 L335.3 75.6 L336.2 74.3 L337.1 73.2 L338.0 72.2 L338.9 71.4 L339.8 70.8 L340.7 70.4 L341.6 70.1 L342.5 70.0 L343.4 70.1 L344.3 70.4 L345.2 70.8 L346.1 71.4 L347.0 72.2 L347.9 73.2 L348.8 74.3 L349.7 75.6 L350.6 77.0 L351.5 78.6 L352.4 80.3 L353.3 82.2 L354.2 84.2 L355.1 86.3 L356.0 88.5 L356.9 90.9 L357.8 93.3 L358.7 95.8 L359.6 98.4 L360.5 101.1 L361.4 103.8 L362.3 106.6 L363.2 109.4 L364.1 112.2 L365.0 115.0 L365.9 117.8 L366.8 120.6 L367.7 123.4 L368.6 126.2 L369.5 128.9 L370.4 131.6 L371.3 134.2 L372.2 136.7 L373.1 139.1 L374.0 141.5 L374.9 143.7 L375.8 145.8 L376.7 147.8 L377.6 149.7 L378.5 151.4 L379.4 153.0 L380.3 154.4 L381.2 155.7 L382.1 156.8 L383.0 157.8 L383.9 158.6 L384.8 159.2 L385.7 159.6 L386.6 159.9 L387.5 160.0 L388.4 159.9 L389.3 159.6 L390.2 159.2 L391.1 158.6 L392.0 157.8 L392.9 156.8 L393.8 155.7 L394.7 154.4 L395.6 153.0 L396.5 151.4 L397.4 149.7 L398.3 147.8 L399.2 145.8 L400.1 143.7 L401.0 141.5 L401.9 139.1 L402.8 136.7 L403.7 134.2 L404.6 131.6 L405.5 128.9 L406.4 126.2 L407.3 123.4 L408.2 120.6 L409.1 117.8 L410.0 115.0 L410.9 112.2 L411.8 109.4 L412.7 106.6 L413.6 103.8 L414.5 101.1 L415.4 98.4 L416.3 95.8 L417.2 93.3 L418.1 90.9 L419.0 88.5 L419.9 86.3 L420.8 84.2 L421.7 82.2 L422.6 80.3 L423.5 78.6 L424.4 77.0 L425.3 75.6 L426.2 74.3 L427.1 73.2 L428.0 72.2 L428.9 71.4 L429.8 70.8 L430.7 70.4 L431.6 70.1 L432.5 70.0 L433.4 70.1 L434.3 70.4 L435.2 70.8 L436.1 71.4 L437.0 72.2 L437.9 73.2 L438.8 74.3 L439.7 75.6 L440.6 77.0 L441.5 78.6 L442.4 80.3 L443.3 82.2 L444.2 84.2 L445.1 86.3 L446.0 88.5 L446.9 90.9 L447.8 93.3 L448.7 95.8 L449.6 98.4 L450.5 101.1 L451.4 103.8 L452.3 106.6 L453.2 109.4 L454.1 112.2 L455.0 115.0 L455.9 117.8 L456.8 120.6 L457.7 123.4 L458.6 126.2 L459.5 128.9 L460.4 131.6 L461.3 134.2 L462.2 136.7 L463.1 139.1 L464.0 141.5 L464.9 143.7 L465.8 145.8 L466.7 147.8 L467.6 149.7 L468.5 151.4 L469.4 153.0 L470.3 154.4 L471.2 155.7 L472.1 156.8 L473.0 157.8 L473.9 158.6 L474.8 159.2 L475.7 159.6 L476.6 159.9 L477.5 160.0 L478.4 159.9 L479.3 159.6 L480.2 159.2 L481.1 158.6 L482.0 157.8" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Bij deze figuur past een formule van de vorm \(H = A + B\sin(Ct)\).</p>`,
          tekst: String.raw`<p>Gebruik de figuur om A, B en C te bepalen.</p>`,
          uitwerking: String.raw`\[ A = \frac{70 + 40}{2} = 55; \quad B = 70 - 55 = 55 - 40 = \frac{70 - 40}{2} = 15; \quad C = \frac{2\pi}{\text{periode}} = \frac{2\pi}{5} = \frac{2}{5}\pi \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Op \(t = 0{,}58\) seconde is de sensor op een hoogte van 64,99 meter boven de grond.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de eerstvolgende drie tijdstippen waarop de sensor op een hoogte van 64,99 meter boven de grond is.</p>`,
          uitwerking: String.raw`<p>Op \(t = 0{,}58 + 5\) is de sensor weer op dezelfde hoogte, dat is op \(t = 5{,}58\).</p>
<p>Op \(t = 2{,}50 - 0{,}58 = 1{,}92\) is de sensor ook op dezelfde hoogte.</p>
<p>Het derde tijdstip is \(t = 1{,}92 + 5 = 6{,}92\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Qwirkle',
      intro: String.raw`<p>Qwirkle is een strategisch gezelschapsspel dat gespeeld kan worden met 2 tot 6 personen. Het spelmateriaal bestaat uit vierkante houten blokjes, met daarop afbeeldingen van 6 figuren (klaver, vierpuntige ster, achtpuntige ster, vierkant, cirkel en ruit) in 6 kleuren (geel, rood, groen, blauw, paars en oranje). Het spel wordt gespeeld met 3 sets van de 36 blokjes in de figuur hieronder, in totaal zijn er dus 108 blokjes.</p>
<figure class="tfig"><svg viewBox="0 0 294 294" style="max-width:300px" role="img" aria-label="de 36 verschillende Qwirkle-blokjes: 6 figuren (achtpuntige ster, vierpuntige ster, cirkel, ruit, klaver, vierkant) in 6 kleuren (geel, rood, groen, blauw, paars, oranje)">
<rect x="10" y="10" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 16.0 L34.1 23.6 L41.6 20.4 L38.4 27.9 L46.0 31.0 L38.4 34.1 L41.6 41.6 L34.1 38.4 L31.0 46.0 L27.9 38.4 L20.4 41.6 L23.6 34.1 L16.0 31.0 L23.6 27.9 L20.4 20.4 L27.9 23.6 Z" fill="#f5d000"/><rect x="56" y="10" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 19.0 L82.0 31.0 L89.0 43.0 L77.0 36.0 L65.0 43.0 L72.0 31.0 L65.0 19.0 L77.0 26.0 Z" fill="#f5d000"/><rect x="102" y="10" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="31" r="13" fill="#f5d000"/><rect x="148" y="10" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 16 L184 31 L169 46 L154 31 Z" fill="#f5d000"/><rect x="194" y="10" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="24" r="6.5" fill="#f5d000"/><circle cx="222" cy="31" r="6.5" fill="#f5d000"/><circle cx="215" cy="38" r="6.5" fill="#f5d000"/><circle cx="208" cy="31" r="6.5" fill="#f5d000"/><circle cx="215" cy="31" r="5" fill="#f5d000"/><rect x="240" y="10" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="19" width="24" height="24" fill="#f5d000"/><rect x="10" y="56" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 62.0 L34.1 69.6 L41.6 66.4 L38.4 73.9 L46.0 77.0 L38.4 80.1 L41.6 87.6 L34.1 84.4 L31.0 92.0 L27.9 84.4 L20.4 87.6 L23.6 80.1 L16.0 77.0 L23.6 73.9 L20.4 66.4 L27.9 69.6 Z" fill="#e2231a"/><rect x="56" y="56" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 65.0 L82.0 77.0 L89.0 89.0 L77.0 82.0 L65.0 89.0 L72.0 77.0 L65.0 65.0 L77.0 72.0 Z" fill="#e2231a"/><rect x="102" y="56" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="77" r="13" fill="#e2231a"/><rect x="148" y="56" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 62 L184 77 L169 92 L154 77 Z" fill="#e2231a"/><rect x="194" y="56" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="70" r="6.5" fill="#e2231a"/><circle cx="222" cy="77" r="6.5" fill="#e2231a"/><circle cx="215" cy="84" r="6.5" fill="#e2231a"/><circle cx="208" cy="77" r="6.5" fill="#e2231a"/><circle cx="215" cy="77" r="5" fill="#e2231a"/><rect x="240" y="56" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="65" width="24" height="24" fill="#e2231a"/><rect x="10" y="102" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 108.0 L34.1 115.6 L41.6 112.4 L38.4 119.9 L46.0 123.0 L38.4 126.1 L41.6 133.6 L34.1 130.4 L31.0 138.0 L27.9 130.4 L20.4 133.6 L23.6 126.1 L16.0 123.0 L23.6 119.9 L20.4 112.4 L27.9 115.6 Z" fill="#2fa84f"/><rect x="56" y="102" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 111.0 L82.0 123.0 L89.0 135.0 L77.0 128.0 L65.0 135.0 L72.0 123.0 L65.0 111.0 L77.0 118.0 Z" fill="#2fa84f"/><rect x="102" y="102" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="123" r="13" fill="#2fa84f"/><rect x="148" y="102" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 108 L184 123 L169 138 L154 123 Z" fill="#2fa84f"/><rect x="194" y="102" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="116" r="6.5" fill="#2fa84f"/><circle cx="222" cy="123" r="6.5" fill="#2fa84f"/><circle cx="215" cy="130" r="6.5" fill="#2fa84f"/><circle cx="208" cy="123" r="6.5" fill="#2fa84f"/><circle cx="215" cy="123" r="5" fill="#2fa84f"/><rect x="240" y="102" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="111" width="24" height="24" fill="#2fa84f"/><rect x="10" y="148" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 154.0 L34.1 161.6 L41.6 158.4 L38.4 165.9 L46.0 169.0 L38.4 172.1 L41.6 179.6 L34.1 176.4 L31.0 184.0 L27.9 176.4 L20.4 179.6 L23.6 172.1 L16.0 169.0 L23.6 165.9 L20.4 158.4 L27.9 161.6 Z" fill="#1e88e5"/><rect x="56" y="148" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 157.0 L82.0 169.0 L89.0 181.0 L77.0 174.0 L65.0 181.0 L72.0 169.0 L65.0 157.0 L77.0 164.0 Z" fill="#1e88e5"/><rect x="102" y="148" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="169" r="13" fill="#1e88e5"/><rect x="148" y="148" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 154 L184 169 L169 184 L154 169 Z" fill="#1e88e5"/><rect x="194" y="148" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="162" r="6.5" fill="#1e88e5"/><circle cx="222" cy="169" r="6.5" fill="#1e88e5"/><circle cx="215" cy="176" r="6.5" fill="#1e88e5"/><circle cx="208" cy="169" r="6.5" fill="#1e88e5"/><circle cx="215" cy="169" r="5" fill="#1e88e5"/><rect x="240" y="148" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="157" width="24" height="24" fill="#1e88e5"/><rect x="10" y="194" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 200.0 L34.1 207.6 L41.6 204.4 L38.4 211.9 L46.0 215.0 L38.4 218.1 L41.6 225.6 L34.1 222.4 L31.0 230.0 L27.9 222.4 L20.4 225.6 L23.6 218.1 L16.0 215.0 L23.6 211.9 L20.4 204.4 L27.9 207.6 Z" fill="#8e44ad"/><rect x="56" y="194" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 203.0 L82.0 215.0 L89.0 227.0 L77.0 220.0 L65.0 227.0 L72.0 215.0 L65.0 203.0 L77.0 210.0 Z" fill="#8e44ad"/><rect x="102" y="194" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="215" r="13" fill="#8e44ad"/><rect x="148" y="194" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 200 L184 215 L169 230 L154 215 Z" fill="#8e44ad"/><rect x="194" y="194" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="208" r="6.5" fill="#8e44ad"/><circle cx="222" cy="215" r="6.5" fill="#8e44ad"/><circle cx="215" cy="222" r="6.5" fill="#8e44ad"/><circle cx="208" cy="215" r="6.5" fill="#8e44ad"/><circle cx="215" cy="215" r="5" fill="#8e44ad"/><rect x="240" y="194" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="203" width="24" height="24" fill="#8e44ad"/><rect x="10" y="240" width="42" height="42" rx="5" fill="#1f2230"/><path d="M31.0 246.0 L34.1 253.6 L41.6 250.4 L38.4 257.9 L46.0 261.0 L38.4 264.1 L41.6 271.6 L34.1 268.4 L31.0 276.0 L27.9 268.4 L20.4 271.6 L23.6 264.1 L16.0 261.0 L23.6 257.9 L20.4 250.4 L27.9 253.6 Z" fill="#f39200"/><rect x="56" y="240" width="42" height="42" rx="5" fill="#1f2230"/><path d="M89.0 249.0 L82.0 261.0 L89.0 273.0 L77.0 266.0 L65.0 273.0 L72.0 261.0 L65.0 249.0 L77.0 256.0 Z" fill="#f39200"/><rect x="102" y="240" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="123" cy="261" r="13" fill="#f39200"/><rect x="148" y="240" width="42" height="42" rx="5" fill="#1f2230"/><path d="M169 246 L184 261 L169 276 L154 261 Z" fill="#f39200"/><rect x="194" y="240" width="42" height="42" rx="5" fill="#1f2230"/><circle cx="215" cy="254" r="6.5" fill="#f39200"/><circle cx="222" cy="261" r="6.5" fill="#f39200"/><circle cx="215" cy="268" r="6.5" fill="#f39200"/><circle cx="208" cy="261" r="6.5" fill="#f39200"/><circle cx="215" cy="261" r="5" fill="#f39200"/><rect x="240" y="240" width="42" height="42" rx="5" fill="#1f2230"/><rect x="249" y="249" width="24" height="24" fill="#f39200"/>
</svg></figure>
<p>Bij het begin van het spel worden alle 108 blokjes in een zakje gedaan en pakt iedere speler blindelings 6 blokjes uit deze zak.<br>(Bron: Wikipedia)</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>Sietse en Hielke spelen dit spel een aantal keer. Bij de start van het eerste spel zijn drie van de blokjes die Sietse gepakt heeft identiek (zelfde figuur en kleur) en zijn de andere drie allemaal uniek (verschillende figuren of kleuren).</p>`,
          tekst: String.raw`<p>Bereken het aantal verschillende manieren waarop Sietse zijn blokjes in een rij kan leggen.</p>`,
          uitwerking: String.raw`<p>Er zijn \(6! = 720\) mogelijkheden om zes blokjes neer te leggen.</p>
<p>Daarvan zijn er telkens \(3! = 6\) identiek.</p>
<p>Sietse kan zijn blokjes dus op \(6!/3! = 720/6 = 120\) manieren neerleggen.</p>
<p class="alt">Kan ook:</p>
<p>Leg eerst de drie blokjes neer die uniek zijn, dit kan op \(6 \cdot 5 \cdot 4\) manieren.<br>De overige drie plaatsen zijn voor de drie identieke blokjes.<br>Het aantal verschillende volgordes is dus \(6 \cdot 5 \cdot 4 \cdot 1 = 120\).</p>
<p class="alt">Kan ook:</p>
<p>De identieke blokjes kunnen op \(\binom{6}{3} = 20\) manieren neergelegd worden.<br>De unieke blokjes kunnen daarna op \(3! = 6\) manieren neergelegd worden.<br>De zes blokjes kunnen dus op \(\binom{6}{3} \cdot 3! = 20 \cdot 6 = 120\) manieren worden neergelegd.</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Bij de start van het tweede spel is het eerste blokje dat Hielke uit de zak pakt groen.</p>`,
          tekst: String.raw`<p>Bereken de kans het tweede blokje dat Hielke uit de zak pakt ook groen is.</p>`,
          uitwerking: String.raw`<p>Er zijn in totaal 108 blokjes in 6 kleuren, dus er zijn \(108/6 = 18\) groene blokjes.<br>Ook: er zijn groene blokjes in 6 verschillende vormen, elk van deze blokjes komt 3 keer voor.</p>
<p>Als het eerste blokje groen is, zijn er dus nog 17 groene blokjes over en in totaal zijn er dan nog 107 blokjes over.</p>
<p>De gevraagde kans is dus \(\dfrac{17}{107} \ (\approx 0{,}159)\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>De blokjes worden machinaal geproduceerd en het gewicht van de blokjes is normaal verdeeld met gemiddelde \(\mu = 5{,}8\) g en standaardafwijking \(\sigma = 0{,}3\) g. Wat betreft het gewicht kunnen de 108 blokjes in één spel beschouwd worden als een willekeurige steekproef uit deze productie.</p>`,
          tekst: String.raw`<p>Bereken hoeveel van de blokjes in een spel van 108 blokjes volgens de vuistregels van de normale verdeling een gewicht zullen hebben dat tussen 5,2 g en 6,1 g ligt.</p>`,
          uitwerking: String.raw`<p>Volgens de vuistregels heeft 68% een gewicht tussen \(\mu - \sigma\) en \(\mu + \sigma\) en heeft 95% een gewicht tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\).</p>
\[ 5{,}2 = 5{,}8 - 0{,}6 = \mu - 2\sigma; \quad 6{,}1 = 5{,}8 + 0{,}3 = \mu + \sigma \]
<p>De verdeling is symmetrisch, dus \((100\% - 68\%)/2 = 16\%\) heeft een gewicht boven 6,1 g en \((100\% - 95\%)/2 = 2{,}5\%\) heeft een gewicht onder 5,2 g.</p>
<p>Dit betekent dat \(100\% - 16\% - 2{,}5\% = 81{,}5\%\) een gewicht heeft tussen 5,2 g en 6,1 g.</p>
<p><i>Andere redeneringen mogelijk.</i></p>
<p>Dat zijn \(0{,}815 \cdot 108 = 88{,}02\) blokjes, dus ongeveer 88 blokjes.</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat 4 van de 6 blokjes die Sietse aan het begin van een spel uit de zak pakt meer dan 5,8 g wegen.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal blokjes dat meer dan 5,8 g weegt, is binomiaal verdeeld met \(n = 6\) en \(p = 0{,}5\).</p>
\[ P(X = 4) = \binom{6}{4} \cdot 0{,}5^4 \cdot 0{,}5^2 = \frac{15}{64} = 0{,}234375 \quad \left( = \binom{6}{4} \cdot 0{,}5^6 \right) \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Qwirkle blokjes',
      intro: String.raw`<p>Bij een kwaliteitscontrole van de machine die de Qwirkle blokjes produceert, wordt getoetst of het gemiddelde gewicht van de blokjes nog steeds 5,8 g is. Hiervoor wordt het gewicht van 25 door deze machine geproduceerde blokjes gemeten. In deze toetsingsprocedure wordt aangenomen dat de standaardafwijking van het gewicht van de blokjes nog steeds 0,3 g is en neemt men een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 5{,}8\); \(H_1\colon \mu \ne 5{,}8\)</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Het gemiddelde gewicht van de 25 blokjes is 5,9 g. Dit geeft een overschrijdingskans van 0,048.</p>`,
          tekst: String.raw`<p>Bereken de parameters \(\mu\) en \(\sigma\) van de toetsingsgrootheid die is gebruikt om deze overschrijdingskans te berekenen.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\) is normaal verdeeld met \(\mu_T = 5{,}8\) en \(\sigma_T = 0{,}3/\sqrt{25} = 0{,}06\).</p>
<p class="alt">Kan ook:</p>
<p>Met de som van de gewichten, dan geldt \(\mu_T = 5{,}8 \cdot 25 = 145\) en \(\sigma_T = 0{,}3 \cdot \sqrt{25} = 1{,}5\).</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure?<br>Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>\(0{,}048 > \tfrac{1}{2}\alpha = 0{,}025\), dus wordt de nulhypothese niet verworpen.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'De verspreiding van het coronavirus',
      intro: String.raw`<p>Bij de start van de tweede coronagolf nam het aantal nieuwe besmettingen in Nederland exponentieel toe. In de week van 30 september tot 6 oktober waren er 27 485 nieuwe besmettingen, in de week daarna (7 – 13 oktober) waren er 43 903 nieuwe besmettingen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de tijd in dagen waarin het aantal nieuwe besmettingen verdubbeld zou zijn als dit aantal in de volgende weken exponentieel zou zijn blijven groeien. Rond uw antwoord af op 2 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 1 week is \(g = 43\,903/27\,485 \approx 1{,}597344\).</p>
<p>\(g^t = 2 \Leftrightarrow t = {}^{g}\!\log(2)\) of \(t = \log(2)/\log(g)\).</p>
<p>De verdubbelingstijd in weken is dus \(1{,}4800\), dat is \(1{,}48 \cdot 7 = 10{,}36\) dagen.</p>
<p class="alt">Kan ook:</p>
<p>De groeifactor over 1 dag is \(g = (43\,903/27\,485)^{\frac{1}{7}} \approx 1{,}069195\).</p>
<p>\(g^t = 2 \Leftrightarrow t = {}^{g}\!\log(2)\) of \(t = \log(2)/\log(g)\).</p>
<p>De verdubbelingstijd is dus 10,36 dagen.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Op 14 oktober werd een gedeeltelijke lockdown van kracht in Nederland. Wetenschappers hebben verschillende modellen ontwikkeld om het effect van deze gedeeltelijke lockdown te voorspellen. In één van die modellen wordt het aantal nieuwe besmettingen per dag gegeven door de formule</p>
\[ N = \frac{30\,000}{1 + 2\mathrm{e}^{0{,}1t}} \]
<p>(\(t\) in dagen, \(t = 0\) op 1 november 2020)</p>`,
          tekst: String.raw`<p>Bereken algebraïsch op welke datum er volgens dit model 100 nieuwe besmettingen zullen zijn in Nederland.</p>`,
          uitwerking: String.raw`\[ N = 100 \Leftrightarrow \frac{30\,000}{1 + 2\mathrm{e}^{0{,}1t}} = 100 \Leftrightarrow 30\,000 = 100\bigl(1 + 2\mathrm{e}^{0{,}1t}\bigr) \Leftrightarrow 1 + 2\mathrm{e}^{0{,}1t} = 300 \]
\[ \Leftrightarrow 2\mathrm{e}^{0{,}1t} = 299 \Leftrightarrow \mathrm{e}^{0{,}1t} = 149{,}5 \]
<p>Dit geeft \(0{,}1t = \ln(149{,}5) \Leftrightarrow t = \ln(149{,}5)/0{,}1 \approx 50{,}07\) dagen.</p>
<p>50 dagen na 1 november is 21 december.</p>`,
        },
      ],
    },
  ],
};
