/* Voorbeeldtentamen Wiskunde A, 19 april 2024. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T17 = {
  nr: 17,
  datum: '19 april 2024',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 17, 3: 15, 4: 14, 5: 10, 6: 8 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = (x^2 - 2)(x^2 - 4)\).<br>De functie \(g\) wordt gegeven door \(g(x) = x^3 + 8\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) snijpunt(en) van de grafieken van de functies \(f\) en \(g\).</p>`,
          uitwerking: String.raw`<p>Haakjes wegwerken geeft \(f(x) = (x^2)^2 - 2x^2 - 4x^2 + 2 \cdot 4 = x^4 - 6x^2 + 8\).</p>
\[ \begin{aligned}
f(x) = g(x) &\Leftrightarrow x^4 - 6x^2 + 8 = x^3 + 8 \Leftrightarrow x^4 - x^3 - 6x^2 = 0 \\
&\Leftrightarrow x^2(x^2 - x - 6) = 0 \Leftrightarrow x^2 = 0 \vee x^2 - x - 6 = 0
\end{aligned} \]
<p>\(x^2 = 0\) geeft \(x = 0\) en \(y = f(0) = g(0) = 8\), dus snijpunt \((0, 8)\).</p>
\[ x^2 - x - 6 = 0 \Leftrightarrow (x + 2)(x - 3) = 0 \Leftrightarrow x = -2 \vee x = 3 \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
<p>\(x = -2\) geeft \(y = f(-2) = g(-2) = 0\), dus snijpunt \((-2, 0)\).<br>\(x = 3\) geeft \(y = f(3) = g(3) = 35\), dus snijpunt \((3, 35)\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door</p>
\[ h(x) = \sqrt[3]{x} - \frac{16}{x} \]
<p>Het punt \(H(8, 0)\) ligt op de grafiek van \(h\).<br>U hoeft dit niet aan te tonen.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de raaklijn aan de grafiek van \(h\) in punt \(H\).</p>`,
          uitwerking: String.raw`\[ h(x) = x^{\frac{1}{3}} - 16x^{-1}, \quad \text{dus} \quad h'(x) = \tfrac{1}{3}x^{-\frac{2}{3}} + 16x^{-2} \]
<p>Dit geeft</p>
\[ h'(8) = \tfrac{1}{3} \cdot 8^{-\frac{2}{3}} + 16 \cdot 8^{-2} = \tfrac{1}{3} \cdot \tfrac{1}{4} + 16 \cdot \tfrac{1}{64} = \tfrac{1}{12} + \tfrac{1}{4} = \tfrac{1}{3} \]`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>De functie \(k\) wordt gegeven door \(k(x) = \sqrt{3x^2 + 24}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(a\) waarvoor de raaklijn aan de grafiek van \(k\) in het punt \(A(a, k(a))\) evenwijdig loopt aan de lijn \(y = -x\).</p>`,
          uitwerking: String.raw`\[ k'(x) = \frac{6x}{2\sqrt{3x^2 + 24}} = \frac{3x}{\sqrt{3x^2 + 24}} \]
\[ k'(a) = -1 \Leftrightarrow 3a = -\sqrt{3a^2 + 24} \Rightarrow 9a^2 = 3a^2 + 24 \Leftrightarrow 6a^2 = 24 \Leftrightarrow a^2 = 4 \Leftrightarrow a = 2 \vee a = -2 \]
<p>Alleen \(a = -2\) voldoet, want \(k'(2) = 1 \ne -1\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Pizza!',
      intro: String.raw`<p>Een grote pizzaverkoper introduceert een nieuwe pizza: de San Francisco Special. Na de introductie stijgt de vraag naar de San Francisco Special snel, maar na een tijdje neemt de vraag af. Dit ziet u in de grafiek hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van D tegen t: stijgt snel vanaf t = 0 tot een top en daalt daarna langzaam">
<defs><marker id="t17pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60" y1="195" x2="520" y2="195" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t17pijl2)"/>
<line x1="60" y1="195" x2="60" y2="12" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t17pijl2)"/>
<text x="68" y="24" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="506" y="185" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60 195 L62.2 185 L64.4 175.1 L66.6 165.3 L68.8 155.7 L71 146.4 L73.2 137.3 L75.4 128.6 L77.6 120.3 L79.8 112.4 L82 105 L84.2 98 L86.4 91.6 L88.6 85.6 L90.8 80 L93 75 L95.2 70.4 L97.4 66.3 L99.6 62.6 L101.8 59.4 L104 56.5 L106.2 54.1 L108.4 51.9 L110.6 50.1 L112.8 48.7 L115 47.5 L117.2 46.5 L119.4 45.8 L121.6 45.4 L123.8 45.1 L126 45 L128.2 45.1 L130.4 45.3 L132.6 45.7 L134.8 46.2 L137 46.8 L139.2 47.5 L141.4 48.2 L143.6 49.1 L145.8 50 L148 51 L150.2 52 L152.4 53.1 L154.6 54.2 L156.8 55.4 L159 56.5 L161.2 57.7 L163.4 58.9 L165.6 60.2 L167.8 61.4 L170 62.6 L172.2 63.9 L174.4 65.1 L176.6 66.4 L178.8 67.6 L181 68.9 L183.2 70.1 L185.4 71.4 L187.6 72.6 L189.8 73.8 L192 75 L194.2 76.2 L196.4 77.4 L198.6 78.5 L200.8 79.7 L203 80.9 L205.2 82 L207.4 83.1 L209.6 84.2 L211.8 85.3 L214 86.4 L216.2 87.4 L218.4 88.5 L220.6 89.5 L222.8 90.5 L225 91.6 L227.2 92.5 L229.4 93.5 L231.6 94.5 L233.8 95.4 L236 96.4 L238.2 97.3 L240.4 98.2 L242.6 99.1 L244.8 100 L247 100.8 L249.2 101.7 L251.4 102.5 L253.6 103.4 L255.8 104.2 L258 105 L260.2 105.8 L262.4 106.6 L264.6 107.3 L266.8 108.1 L269 108.9 L271.2 109.6 L273.4 110.3 L275.6 111 L277.8 111.7 L280 112.4 L282.2 113.1 L284.4 113.8 L286.6 114.5 L288.8 115.1 L291 115.8 L293.2 116.4 L295.4 117 L297.6 117.6 L299.8 118.2 L302 118.8 L304.2 119.4 L306.4 120 L308.6 120.6 L310.8 121.2 L313 121.7 L315.2 122.3 L317.4 122.8 L319.6 123.4 L321.8 123.9 L324 124.4 L326.2 124.9 L328.4 125.4 L330.6 125.9 L332.8 126.4 L335 126.9 L337.2 127.4 L339.4 127.9 L341.6 128.3 L343.8 128.8 L346 129.3 L348.2 129.7 L350.4 130.2 L352.6 130.6 L354.8 131 L357 131.5 L359.2 131.9 L361.4 132.3 L363.6 132.7 L365.8 133.1 L368 133.5 L370.2 133.9 L372.4 134.3 L374.6 134.7 L376.8 135.1 L379 135.5 L381.2 135.9 L383.4 136.2 L385.6 136.6 L387.8 137 L390 137.3 L392.2 137.7 L394.4 138 L396.6 138.4 L398.8 138.7 L401 139 L403.2 139.4 L405.4 139.7 L407.6 140 L409.8 140.3 L412 140.7 L414.2 141 L416.4 141.3 L418.6 141.6 L420.8 141.9 L423 142.2 L425.2 142.5 L427.4 142.8 L429.6 143.1 L431.8 143.4 L434 143.7 L436.2 143.9 L438.4 144.2 L440.6 144.5 L442.8 144.8 L445 145 L447.2 145.3 L449.4 145.6 L451.6 145.8 L453.8 146.1 L456 146.4 L458.2 146.6 L460.4 146.9 L462.6 147.1 L464.8 147.4 L467 147.6 L469.2 147.8 L471.4 148.1 L473.6 148.3 L475.8 148.6 L478 148.8 L480.2 149 L482.4 149.2 L484.6 149.5 L486.8 149.7 L489 149.9 L491.2 150.1 L493.4 150.4 L495.6 150.6 L497.8 150.8 L500 151" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg></figure>
<p>Het verband tussen \(D\), de vraag in miljoenen per dag (wereldwijd!), en \(t\), de tijd in weken met \(t = 0\) bij de introductie van de San Francisco Special, kan worden benaderd door de formule</p>
\[ D = \frac{165t}{2t^2 + 450} \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\frac{dD}{dt}\) om algebraïsch de maximale vraag per dag naar de San Francisco Special te berekenen volgens deze formule.</p>`,
          uitwerking: String.raw`\[ \frac{dD}{dt} = \frac{165 \cdot (2t^2 + 450) - 165t \cdot 4t}{(2t^2 + 450)^2} = \frac{165(2t^2 + 450 - 4t^2)}{(2t^2 + 450)^2} = \frac{165(450 - 2t^2)}{(2t^2 + 450)^2} \]
\[ \frac{dD}{dt} = 0 \Leftrightarrow 450 - 2t^2 = 0 \Leftrightarrow 2t^2 = 450 \Leftrightarrow t^2 = 225 \Rightarrow t = 15 \]
<p>\(t = 15\) geeft \(D = \frac{165 \cdot 15}{450 + 450} = 2{,}75\) (miljoen pizza's).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Als de vraag afneemt tot onder de 1 miljoen per dag, wordt de San Francisco Special niet meer verkocht en wordt een nieuwe pizza geïntroduceerd: de Los Angeles Delight.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop de San Francisco Special niet meer verkocht wordt volgens de formule hierboven.<br>Geef uw antwoord afgerond op hele dagen.</p>`,
          uitwerking: String.raw`\[ D = 1 \Leftrightarrow 165t = 2t^2 + 450 \Leftrightarrow 2t^2 - 165t + 450 = 0 \Leftrightarrow t = \frac{165 \pm \sqrt{165^2 - 4 \cdot 2 \cdot 450}}{4} = \frac{165 \pm \sqrt{23625}}{4} \]
<p>\(D\) zakt onder de 1 miljoen bij de grootste van deze twee oplossingen (zie de grafiek).</p>
<p>Hieruit volgt \(t = \frac{165 + \sqrt{23625}}{4} \approx 79{,}676\) weken \(\approx 558\) dagen.</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>De verwachte vraag naar de Los Angeles Delight wordt gegeven door de formule</p>
\[ E = 0{,}4t \cdot \mathrm{e}^{-0{,}05t} \]
<p>In deze formule is \(E\) de verwachte vraag voor de Los Angeles Delight in miljoenen per dag en is \(t\) de tijd in weken met \(t = 0\) bij de introductie van deze pizza.</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide \(\frac{dE}{dt}\) om algebraïsch de maximale verwachte vraag per dag naar de Los Angeles Delight te berekenen volgens deze formule.</p>`,
          uitwerking: String.raw`\[ \frac{dE}{dt} = 0{,}4 \cdot \mathrm{e}^{-0{,}05t} + 0{,}4t \cdot \mathrm{e}^{-0{,}05t} \cdot -0{,}05 = 0{,}4\mathrm{e}^{-0{,}05t}(1 - 0{,}05t) \]
\[ \frac{dE}{dt} = 0 \Leftrightarrow 1 - 0{,}05t = 0 \Leftrightarrow 0{,}05t = 1 \Leftrightarrow t = 20 \]
<p>\(t = 20\) geeft \(E = 0{,}4 \cdot 20 \cdot \mathrm{e}^{-0{,}05 \cdot 20} = 8\mathrm{e}^{-1} \approx 2{,}943\) (miljoen pizza's).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een speciaal spel met een gewone dobbelsteen',
      intro: String.raw`<p>Joe en Donald spelen een speciaal spel met een gewone dobbelsteen.</p>
<p>Bij iedere beurt werpen beide spelers met de dobbelsteen. Als de uitkomst van zijn worp even is, krijgt de speler net zoveel punten als de uitkomst. Maar als de uitkomst van de worp oneven is, krijgt de speler twee keer zoveel punten als de uitkomst.</p>
<p>Het aantal punten dat een speler in één beurt krijgt is een toevalsvariabele \(X\).<br>De kansen voor \(X\) staan in de tabel hieronder.</p>
<table class="ttab"><thead><tr><th>Punten \(x\)</th><th>2</th><th>4</th><th>6</th><th>10</th></tr></thead><tbody><tr><td>Kans \(P(X = x)\)</td><td>\(\frac{1}{3}\)</td><td>\(\frac{1}{6}\)</td><td>\(\frac{1}{3}\)</td><td>\(\frac{1}{6}\)</td></tr></tbody></table>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken \(E(X)\), het verwachte aantal punten dat een speler in iedere beurt krijgt.</p>`,
          uitwerking: String.raw`\[ E(X) = 2 \cdot \tfrac{1}{3} + 4 \cdot \tfrac{1}{6} + 6 \cdot \tfrac{1}{3} + 10 \cdot \tfrac{1}{6} = \tfrac{2}{3} + \tfrac{2}{3} + \tfrac{6}{3} + \tfrac{5}{3} = \tfrac{15}{3} = 5 \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de som van de punten die Joe en Donald in een beurt krijgen precies 8 is.</p>`,
          uitwerking: String.raw`<p>De som is 8 als</p>
<ul>
<li>Joe 2 punten krijgt en Donald 6 (kans \(\frac{1}{3} \cdot \frac{1}{3} = \frac{1}{9}\))</li>
<li>Joe 6 punten krijgt en Donald 2 (kans \(\frac{1}{3} \cdot \frac{1}{3} = \frac{1}{9}\))</li>
<li>beide 4 punten krijgen (kans \(\frac{1}{6} \cdot \frac{1}{6} = \frac{1}{36}\))</li>
</ul>
<p>De gevraagde kans is dus</p>
\[ \tfrac{1}{9} + \tfrac{1}{9} + \tfrac{1}{36} = \tfrac{4}{36} + \tfrac{4}{36} + \tfrac{1}{36} = \tfrac{9}{36} = \tfrac{1}{4} \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>De kans dat Joe en Donald in een beurt hetzelfde aantal punten krijgen is \(\frac{5}{18}\).</p>`,
          tekst: String.raw`<p>Toon dit aan.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(\text{beide 2 punten}) &= \tfrac{1}{3} \cdot \tfrac{1}{3} = \tfrac{1}{9}; \quad P(\text{beide 4 punten}) = \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{1}{36} \\
P(\text{beide 6 punten}) &= \tfrac{1}{3} \cdot \tfrac{1}{3} = \tfrac{1}{9}; \quad P(\text{beide 10 punten}) = \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{1}{36} \\
P(\text{beide gelijk}) &= \tfrac{1}{9} + \tfrac{1}{36} + \tfrac{1}{9} + \tfrac{1}{36} = \tfrac{4}{36} + \tfrac{1}{36} + \tfrac{4}{36} + \tfrac{1}{36} = \tfrac{10}{36} = \tfrac{5}{18}
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat Joe in precies vier van de eerste tien beurten meer punten krijgt dan Donald.</p>`,
          uitwerking: String.raw`<p>Bij iedere beurt is de kans dat één van beiden wint \(1 - \frac{5}{18} = \frac{13}{18}\).</p>
<p>De kans dat Joe in een beurt meer punten krijgt dan Donald is dus \(\frac{13}{18} : 2 = \frac{13}{36}\).<br>Beide spelers hebben immers gelijke kansen!</p>
<p class="alt">Kan ook met:</p>
\[ P(\text{J } 10, \text{D geen } 10) + P(\text{J } 6, \text{D } 2 \text{ of } 4) + P(\text{J } 4, \text{D } 2) = \tfrac{1}{6} \cdot \tfrac{5}{6} + \tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{1}{6} \cdot \tfrac{1}{3} = \tfrac{13}{36} \]
<p>De kans dat Joe in precies 4 van de eerste 10 beurten meer punten krijgt dan Donald is dus</p>
\[ \binom{10}{4} \cdot \left(\tfrac{13}{36}\right)^4 \cdot \left(\tfrac{23}{36}\right)^6 \approx 0{,}242848 \]`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Pindakaas',
      intro: String.raw`<p>De Vecal fabriek verkoopt pindakaas in potten.<br>Het gewicht van de pindakaas in deze potten is normaal verdeeld met een gemiddelde van \(\mu = 450\) g en een standaardafwijking van \(\sigma = 4\) g.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling met de kansen per gebied: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min 1,5 sigma 0,044; het gekleurde gebied tussen mu min 1,5 sigma en mu min sigma; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus sigma 0,341; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023."><polygon points="147.5,230 147.5,174.8 148.3,174 149,173.1 149.8,172.3 150.5,171.4 151.3,170.6 152,169.7 152.8,168.8 153.5,168 154.3,167.1 155,166.2 155.8,165.3 156.5,164.4 157.3,163.5 158,162.6 158.8,161.7 159.5,160.7 160.3,159.8 161,158.9 161.8,157.9 162.5,157 163.3,156 164,155.1 164.8,154.1 165.5,153.1 166.3,152.2 167,151.2 167.8,150.2 168.5,149.2 169.3,148.2 170,147.3 170.8,146.3 171.5,145.3 172.3,144.3 173,143.3 173.8,142.2 174.5,141.2 175.3,140.2 176,139.2 176.8,138.2 177.5,137.2 178.3,136.1 179,135.1 179.8,134.1 180.5,133.1 181.3,132 182,131 182.8,130 183.5,129 184.3,127.9 185,126.9 185,230" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><line x1="110" y1="207" x2="110" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="147.5" y1="174.8" x2="147.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="185" y1="126.9" x2="185" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="222.5" y1="80" x2="222.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="60" x2="260" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="335" y1="126.9" x2="335" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="410" y1="207" x2="410" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="15" y1="230" x2="505" y2="230" stroke="#9aa0b4" stroke-width="1.5"/><polyline points="20,229 21.5,228.9 23,228.8 24.5,228.8 26,228.7 27.5,228.6 29,228.5 30.5,228.4 32,228.3 33.5,228.2 35,228.1 36.5,228 38,227.9 39.5,227.7 41,227.6 42.5,227.5 44,227.3 45.5,227.2 47,227 48.5,226.8 50,226.6 51.5,226.4 53,226.2 54.5,226 56,225.8 57.5,225.6 59,225.3 60.5,225.1 62,224.8 63.5,224.5 65,224.2 66.5,223.9 68,223.6 69.5,223.2 71,222.9 72.5,222.5 74,222.1 75.5,221.8 77,221.3 78.5,220.9 80,220.5 81.5,220 83,219.5 84.5,219 86,218.5 87.5,217.9 89,217.4 90.5,216.8 92,216.2 93.5,215.5 95,214.9 96.5,214.2 98,213.5 99.5,212.8 101,212 102.5,211.3 104,210.5 105.5,209.6 107,208.8 108.5,207.9 110,207 111.5,206.1 113,205.1 114.5,204.1 116,203.1 117.5,202 119,201 120.5,199.9 122,198.7 123.5,197.6 125,196.4 126.5,195.1 128,193.9 129.5,192.6 131,191.3 132.5,189.9 134,188.5 135.5,187.1 137,185.7 138.5,184.2 140,182.7 141.5,181.2 143,179.7 144.5,178.1 146,176.5 147.5,174.8 149,173.1 150.5,171.4 152,169.7 153.5,168 155,166.2 156.5,164.4 158,162.6 159.5,160.7 161,158.9 162.5,157 164,155.1 165.5,153.1 167,151.2 168.5,149.2 170,147.3 171.5,145.3 173,143.3 174.5,141.2 176,139.2 177.5,137.2 179,135.1 180.5,133.1 182,131 183.5,129 185,126.9 186.5,124.8 188,122.8 189.5,120.7 191,118.7 192.5,116.6 194,114.6 195.5,112.6 197,110.5 198.5,108.5 200,106.6 201.5,104.6 203,102.6 204.5,100.7 206,98.8 207.5,96.9 209,95.1 210.5,93.3 212,91.5 213.5,89.7 215,88 216.5,86.3 218,84.7 219.5,83.1 221,81.5 222.5,80 224,78.5 225.5,77.1 227,75.7 228.5,74.4 230,73.1 231.5,71.8 233,70.7 234.5,69.5 236,68.5 237.5,67.5 239,66.5 240.5,65.6 242,64.8 243.5,64.1 245,63.4 246.5,62.7 248,62.2 249.5,61.7 251,61.2 252.5,60.8 254,60.5 255.5,60.3 257,60.1 258.5,60 260,60 261.5,60 263,60.1 264.5,60.3 266,60.5 267.5,60.8 269,61.2 270.5,61.7 272,62.2 273.5,62.7 275,63.4 276.5,64.1 278,64.8 279.5,65.6 281,66.5 282.5,67.5 284,68.5 285.5,69.5 287,70.7 288.5,71.8 290,73.1 291.5,74.4 293,75.7 294.5,77.1 296,78.5 297.5,80 299,81.5 300.5,83.1 302,84.7 303.5,86.3 305,88 306.5,89.7 308,91.5 309.5,93.3 311,95.1 312.5,96.9 314,98.8 315.5,100.7 317,102.6 318.5,104.6 320,106.6 321.5,108.5 323,110.5 324.5,112.6 326,114.6 327.5,116.6 329,118.7 330.5,120.7 332,122.8 333.5,124.8 335,126.9 336.5,129 338,131 339.5,133.1 341,135.1 342.5,137.2 344,139.2 345.5,141.2 347,143.3 348.5,145.3 350,147.3 351.5,149.2 353,151.2 354.5,153.1 356,155.1 357.5,157 359,158.9 360.5,160.7 362,162.6 363.5,164.4 365,166.2 366.5,168 368,169.7 369.5,171.4 371,173.1 372.5,174.8 374,176.5 375.5,178.1 377,179.7 378.5,181.2 380,182.7 381.5,184.2 383,185.7 384.5,187.1 386,188.5 387.5,189.9 389,191.3 390.5,192.6 392,193.9 393.5,195.1 395,196.4 396.5,197.6 398,198.7 399.5,199.9 401,201 402.5,202 404,203.1 405.5,204.1 407,205.1 408.5,206.1 410,207 411.5,207.9 413,208.8 414.5,209.6 416,210.5 417.5,211.3 419,212 420.5,212.8 422,213.5 423.5,214.2 425,214.9 426.5,215.5 428,216.2 429.5,216.8 431,217.4 432.5,217.9 434,218.5 435.5,219 437,219.5 438.5,220 440,220.5 441.5,220.9 443,221.3 444.5,221.8 446,222.1 447.5,222.5 449,222.9 450.5,223.2 452,223.6 453.5,223.9 455,224.2 456.5,224.5 458,224.8 459.5,225.1 461,225.3 462.5,225.6 464,225.8 465.5,226 467,226.2 468.5,226.4 470,226.6 471.5,226.8 473,227 474.5,227.2 476,227.3 477.5,227.5 479,227.6 480.5,227.7 482,227.9 483.5,228 485,228.1 486.5,228.2 488,228.3 489.5,228.4 491,228.5 492.5,228.6 494,228.7 495.5,228.8 497,228.8 498.5,228.9 500,229" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="65" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="128.8" y="224" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,044</text><text x="203.8" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="241.3" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="297.5" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,341</text><text x="372.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="455" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="110" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 2σ</text><text x="185" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − σ</text><text x="260" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ</text><text x="335" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + σ</text><text x="410" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + 2σ</text><text x="147.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 1½σ</text><text x="222.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − ½σ</text></svg><figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma &lt; X &lt; \mu - \sigma\right) = 0{,}092\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze potten te berekenen dat tussen de 442 en 452 g pindakaas bevat.</p>`,
          uitwerking: String.raw`\[ 442 = 450 - 2 \cdot 4 = \mu - 2\sigma; \quad 452 = 450 + \tfrac{1}{2} \cdot 4 = \mu + \tfrac{1}{2}\sigma \]
<p>De figuur geeft dat \(0{,}044 + 0{,}092 + 0{,}150 + 0{,}191 = 0{,}5 - 0{,}023 = 0{,}477\) deel van de potten een inhoud heeft tussen \(\mu - 2\sigma\) en \(\mu\).</p>
<p>De figuur geeft dat \(0{,}191\) deel van de potten een inhoud heeft tussen \(\mu - \frac{1}{2}\sigma\) en \(\mu\).<br>Vanwege de symmetrie heeft dan ook \(0{,}191\) deel van de potten een inhoud tussen \(\mu\) en \(\mu + \frac{1}{2}\sigma\).</p>
<p>Hieruit volgt dat \(0{,}477 + 0{,}191 = 0{,}668\) deel (= 66,8%) een inhoud heeft tussen \(\mu - 2\sigma\) en \(\mu + \frac{1}{2}\sigma\).</p>
<p class="alt">Kan ook:</p>
<p>Vanwege de symmetrie van de figuur komt dit percentage overeen met het percentage tussen \(\mu - \frac{1}{2}\sigma\) en \(\mu + 2\sigma\), dat is 19,1% + 34,1% + 13,6% = 66,8%.</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Het gewicht van de lege potten is normaal verdeeld met een gemiddelde van \(\mu = 100\) g en een standaardafwijking van \(\sigma = 1\) g.</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van het totale gewicht van een met pindakaas gevulde pot.</p>`,
          uitwerking: String.raw`\[ \mu_{\text{totaal}} = \mu_{\text{pindakaas}} + \mu_{\text{pot}} = 450 + 100 = 550 \]
\[ \sigma_{\text{totaal}} = \sqrt{\sigma_{\text{pindakaas}}^2 + \sigma_{\text{pot}}^2} = \sqrt{4^2 + 1^2} = \sqrt{17} \; (\approx 4{,}1231) \]`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Bij een kwaliteitscontrole wil de Vecal fabriek toetsen of het gemiddelde gewicht van de pindakaas in een pot inderdaad 450 g is. Voor deze toetsingsprocedure wordt het gewicht gemeten van de pindakaas in 100 potten die onafhankelijk van elkaar gevuld zijn. Men neemt aan dat het gewicht normaal verdeeld is met een standaardafwijking van \(\sigma = 4\) g en men neemt een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0\colon\ \mu = 450; \quad H_1\colon\ \mu \ne 450 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als het gemiddelde gewicht van de pindakaas in de 100 potten gelijk is aan 450,7 g?</p>`,
          uitwerking: String.raw`<p>Voor \(G\), het gemiddelde gewicht van de pindakaas in de 100 potten in de steekproef, geldt</p>
\[ \mu_G = \mu = 450 \quad \text{en} \quad \sigma_G = \frac{\sigma}{\sqrt{100}} = \frac{4}{10} = 0{,}4 \]
<p>Omdat de gevonden steekproefuitkomst groter is dan \(\mu\), moet deze vergeleken worden met</p>
\[ g_r = \mu_G + 1{,}96\sigma_G = 450 + 1{,}96 \cdot 0{,}4 = 450{,}784 \]
<p>De steekproefuitkomst ligt onder deze grenswaarde, dus wordt de nulhypothese niet verworpen.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Twee golfslagbaden',
      intro: String.raw`<p>Een golfslagbad is een zwembad waarin golven worden gegenereerd door kleppen. Als deze kleppen in beweging zijn, is de diepte van het water op een bepaald punt een periodieke functie. Voor een bepaald golfslagbad wordt deze functie gegeven door</p>
\[ D = 3 + 0{,}5\sin\left(\tfrac{1}{18}\pi \cdot (4t + 3)\right) \]
<p>In deze formule is \(D\) de diepte van het water in meters (dat is de hoogte van het water ten opzichte van de bodem van het zwembad) en is \(t\) de tijd in seconden.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de eerste drie tijdstippen na \(t = 0\) waarop de diepte van het water volgens deze formule 3,5 meter is.</p>`,
          uitwerking: String.raw`<p>\(D = 3{,}5 = 3 + 0{,}5\) is de maximale waarde van \(D\), dus \(\sin\left(\frac{1}{18}\pi(4t + 3)\right) = 1\).</p>
<p>Dit geeft voor het eerste tijdstip</p>
\[ \tfrac{1}{18}\pi(4t + 3) = \tfrac{1}{2}\pi \Leftrightarrow 4t + 3 = 9 \Leftrightarrow t = 1\tfrac{1}{2} \]
<p>De periode van \(D\) is \(2\pi / \frac{4}{18}\pi = 2 \cdot \frac{18}{4} = 9\).</p>
<p>De volgende twee tijdstippen zijn dus \(t = 1\frac{1}{2} + 9 = 10\frac{1}{2}\) en \(t = 10\frac{1}{2} + 9 = 19\frac{1}{2}\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>Voor een ander golfslagbad wordt de diepte in meters op een bepaald punt als functie van de tijd in seconden getoond in de grafiek hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 537 266" role="img" aria-label="grafiek van de diepte D tegen de tijd t: sinusvormig tussen 2 en 3,5 met toppen bij t = −1,5, t = 4,5 en t = 10,5 en dalen bij t = 1,5 en t = 7,5">
<defs><marker id="t17pijl5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<g stroke="#e4e6ee" stroke-width="1"><line x1="30.8" y1="12" x2="30.8" y2="253.2"/><line x1="48.8" y1="12" x2="48.8" y2="253.2"/><line x1="66.8" y1="12" x2="66.8" y2="253.2"/><line x1="84.8" y1="12" x2="84.8" y2="253.2"/><line x1="102.8" y1="12" x2="102.8" y2="253.2"/><line x1="120.8" y1="12" x2="120.8" y2="253.2"/><line x1="138.8" y1="12" x2="138.8" y2="253.2"/><line x1="156.8" y1="12" x2="156.8" y2="253.2"/><line x1="174.8" y1="12" x2="174.8" y2="253.2"/><line x1="192.8" y1="12" x2="192.8" y2="253.2"/><line x1="210.8" y1="12" x2="210.8" y2="253.2"/><line x1="228.8" y1="12" x2="228.8" y2="253.2"/><line x1="246.8" y1="12" x2="246.8" y2="253.2"/><line x1="264.8" y1="12" x2="264.8" y2="253.2"/><line x1="282.8" y1="12" x2="282.8" y2="253.2"/><line x1="300.8" y1="12" x2="300.8" y2="253.2"/><line x1="318.8" y1="12" x2="318.8" y2="253.2"/><line x1="336.8" y1="12" x2="336.8" y2="253.2"/><line x1="354.8" y1="12" x2="354.8" y2="253.2"/><line x1="372.8" y1="12" x2="372.8" y2="253.2"/><line x1="390.8" y1="12" x2="390.8" y2="253.2"/><line x1="408.8" y1="12" x2="408.8" y2="253.2"/><line x1="426.8" y1="12" x2="426.8" y2="253.2"/><line x1="444.8" y1="12" x2="444.8" y2="253.2"/><line x1="462.8" y1="12" x2="462.8" y2="253.2"/><line x1="480.8" y1="12" x2="480.8" y2="253.2"/><line x1="498.8" y1="12" x2="498.8" y2="253.2"/><line x1="516.8" y1="12" x2="516.8" y2="253.2"/><line x1="20" y1="242.4" x2="516.8" y2="242.4"/><line x1="20" y1="224.4" x2="516.8" y2="224.4"/><line x1="20" y1="206.4" x2="516.8" y2="206.4"/><line x1="20" y1="188.4" x2="516.8" y2="188.4"/><line x1="20" y1="170.4" x2="516.8" y2="170.4"/><line x1="20" y1="152.4" x2="516.8" y2="152.4"/><line x1="20" y1="134.4" x2="516.8" y2="134.4"/><line x1="20" y1="116.4" x2="516.8" y2="116.4"/><line x1="20" y1="98.4" x2="516.8" y2="98.4"/><line x1="20" y1="80.4" x2="516.8" y2="80.4"/><line x1="20" y1="62.4" x2="516.8" y2="62.4"/><line x1="20" y1="44.4" x2="516.8" y2="44.4"/><line x1="20" y1="26.4" x2="516.8" y2="26.4"/></g>
<line x1="20" y1="188.4" x2="530.8" y2="188.4" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t17pijl5)"/>
<line x1="120.8" y1="253.2" x2="120.8" y2="4" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t17pijl5)"/>
<text x="48.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">−2</text><text x="84.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">−1</text><text x="124.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="start">0</text><text x="156.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">1</text><text x="192.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">2</text><text x="228.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">3</text><text x="264.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">4</text><text x="300.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">5</text><text x="336.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">6</text><text x="372.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">7</text><text x="408.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">8</text><text x="444.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">9</text><text x="480.8" y="205.4" font-size="13" fill="#4b4f63" text-anchor="middle">10</text><text x="114.8" y="228.9" font-size="13" fill="#4b4f63" text-anchor="end">−1</text><text x="114.8" y="156.9" font-size="13" fill="#4b4f63" text-anchor="end">1</text><text x="114.8" y="120.9" font-size="13" fill="#4b4f63" text-anchor="end">2</text><text x="114.8" y="84.9" font-size="13" fill="#4b4f63" text-anchor="end">3</text><text x="114.8" y="48.9" font-size="13" fill="#4b4f63" text-anchor="end">4</text><text x="114.8" y="183.4" font-size="13" fill="#4b4f63" text-anchor="end">0</text>
<text x="128.8" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="520.8" y="180.4" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M20 83.8 L21.8 82.4 L23.6 81.1 L25.4 79.7 L27.2 78.4 L29 77.1 L30.8 75.9 L32.6 74.7 L34.4 73.5 L36.2 72.4 L38 71.3 L39.8 70.3 L41.6 69.3 L43.4 68.4 L45.2 67.6 L47 66.8 L48.8 66 L50.6 65.3 L52.4 64.7 L54.2 64.2 L56 63.7 L57.8 63.3 L59.6 63 L61.4 62.7 L63.2 62.5 L65 62.4 L66.8 62.4 L68.6 62.4 L70.4 62.5 L72.2 62.7 L74 63 L75.8 63.3 L77.6 63.7 L79.4 64.2 L81.2 64.7 L83 65.3 L84.8 66 L86.6 66.8 L88.4 67.6 L90.2 68.4 L92 69.3 L93.8 70.3 L95.6 71.3 L97.4 72.4 L99.2 73.5 L101 74.7 L102.8 75.9 L104.6 77.1 L106.4 78.4 L108.2 79.7 L110 81.1 L111.8 82.4 L113.6 83.8 L115.4 85.2 L117.2 86.6 L119 88 L120.8 89.4 L122.6 90.8 L124.4 92.2 L126.2 93.6 L128 95 L129.8 96.4 L131.6 97.7 L133.4 99.1 L135.2 100.4 L137 101.7 L138.8 102.9 L140.6 104.1 L142.4 105.3 L144.2 106.4 L146 107.5 L147.8 108.5 L149.6 109.5 L151.4 110.4 L153.2 111.2 L155 112 L156.8 112.8 L158.6 113.5 L160.4 114.1 L162.2 114.6 L164 115.1 L165.8 115.5 L167.6 115.8 L169.4 116.1 L171.2 116.3 L173 116.4 L174.8 116.4 L176.6 116.4 L178.4 116.3 L180.2 116.1 L182 115.8 L183.8 115.5 L185.6 115.1 L187.4 114.6 L189.2 114.1 L191 113.5 L192.8 112.8 L194.6 112 L196.4 111.2 L198.2 110.4 L200 109.5 L201.8 108.5 L203.6 107.5 L205.4 106.4 L207.2 105.3 L209 104.1 L210.8 102.9 L212.6 101.7 L214.4 100.4 L216.2 99.1 L218 97.7 L219.8 96.4 L221.6 95 L223.4 93.6 L225.2 92.2 L227 90.8 L228.8 89.4 L230.6 88 L232.4 86.6 L234.2 85.2 L236 83.8 L237.8 82.4 L239.6 81.1 L241.4 79.7 L243.2 78.4 L245 77.1 L246.8 75.9 L248.6 74.7 L250.4 73.5 L252.2 72.4 L254 71.3 L255.8 70.3 L257.6 69.3 L259.4 68.4 L261.2 67.6 L263 66.8 L264.8 66 L266.6 65.3 L268.4 64.7 L270.2 64.2 L272 63.7 L273.8 63.3 L275.6 63 L277.4 62.7 L279.2 62.5 L281 62.4 L282.8 62.4 L284.6 62.4 L286.4 62.5 L288.2 62.7 L290 63 L291.8 63.3 L293.6 63.7 L295.4 64.2 L297.2 64.7 L299 65.3 L300.8 66 L302.6 66.8 L304.4 67.6 L306.2 68.4 L308 69.3 L309.8 70.3 L311.6 71.3 L313.4 72.4 L315.2 73.5 L317 74.7 L318.8 75.9 L320.6 77.1 L322.4 78.4 L324.2 79.7 L326 81.1 L327.8 82.4 L329.6 83.8 L331.4 85.2 L333.2 86.6 L335 88 L336.8 89.4 L338.6 90.8 L340.4 92.2 L342.2 93.6 L344 95 L345.8 96.4 L347.6 97.7 L349.4 99.1 L351.2 100.4 L353 101.7 L354.8 102.9 L356.6 104.1 L358.4 105.3 L360.2 106.4 L362 107.5 L363.8 108.5 L365.6 109.5 L367.4 110.4 L369.2 111.2 L371 112 L372.8 112.8 L374.6 113.5 L376.4 114.1 L378.2 114.6 L380 115.1 L381.8 115.5 L383.6 115.8 L385.4 116.1 L387.2 116.3 L389 116.4 L390.8 116.4 L392.6 116.4 L394.4 116.3 L396.2 116.1 L398 115.8 L399.8 115.5 L401.6 115.1 L403.4 114.6 L405.2 114.1 L407 113.5 L408.8 112.8 L410.6 112 L412.4 111.2 L414.2 110.4 L416 109.5 L417.8 108.5 L419.6 107.5 L421.4 106.4 L423.2 105.3 L425 104.1 L426.8 102.9 L428.6 101.7 L430.4 100.4 L432.2 99.1 L434 97.7 L435.8 96.4 L437.6 95 L439.4 93.6 L441.2 92.2 L443 90.8 L444.8 89.4 L446.6 88 L448.4 86.6 L450.2 85.2 L452 83.8 L453.8 82.4 L455.6 81.1 L457.4 79.7 L459.2 78.4 L461 77.1 L462.8 75.9 L464.6 74.7 L466.4 73.5 L468.2 72.4 L470 71.3 L471.8 70.3 L473.6 69.3 L475.4 68.4 L477.2 67.6 L479 66.8 L480.8 66 L482.6 65.3 L484.4 64.7 L486.2 64.2 L488 63.7 L489.8 63.3 L491.6 63 L493.4 62.7 L495.2 62.5 L497 62.4 L498.8 62.4 L500.6 62.4 L502.4 62.5 L504.2 62.7 L506 63 L507.8 63.3 L509.6 63.7 L511.4 64.2 L513.2 64.7 L515 65.3 L516.8 66" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg></figure>
<p>Bij deze grafiek hoort een functie met een formule van de vorm</p>
\[ D = a + b \cdot \sin\left(c \cdot (t - d)\right) \]`,
          tekst: String.raw`<p>Bereken mogelijke waarden voor \(a\), \(b\), \(c\) en \(d\) in deze formule.</p>`,
          uitwerking: String.raw`<p>\(D\) is maximaal 3,5 en minimaal 2.</p>
<p>Dit geeft</p>
\[ a = \text{evenwichtsstand} = \frac{\text{maximum} + \text{minimum}}{2} = \frac{3{,}5 + 2}{2} = 2{,}75 \]
<p>en</p>
\[ b = \text{amplitude} = \text{maximum} - \text{evenwichtsstand} = 3{,}5 - 2{,}75 = 0{,}75 \]
\[ \left(= \text{evenwichtsstand} - \text{minimum} = \frac{\text{maximum} - \text{minimum}}{2}\right) \]
<p>De periode is 6, dit geeft \(c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{6} = \frac{1}{3}\pi\).</p>
<p>Op \(t = 0\) gaat \(D\) dalend door de evenwichtsstand.<br>Een halve periode later gaat \(D\) stijgend door de evenwichtsstand. Dit geeft \(d = 3\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Twee groeimodellen',
      intro: String.raw`<p>Het aantal gebruikers van het sociale media platform Y wordt gegeven door de formule</p>
\[ N_Y = 2{,}5 \cdot 1{,}5^t \]
<p>In deze formule is \(N_Y\) het aantal gebruikers in miljoenen en is \(t\) de tijd in jaren.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop platform Y 100 miljoen gebruikers zal hebben.</p>`,
          uitwerking: String.raw`\[ 2{,}5 \cdot 1{,}5^t = 100 \Leftrightarrow 1{,}5^t = 40 \Leftrightarrow t = {}^{1{,}5}\!\log(40) \approx 9{,}0979 \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Het aantal gebruikers van het sociale media platform Z wordt gegeven door de formule</p>
\[ N_Z = \frac{200}{1 + 4\mathrm{e}^{-0{,}15t}} \]
<p>In deze formule is \(N_Z\) het aantal gebruikers in miljoenen en is \(t\) de tijd in jaren.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop platform Z 100 miljoen gebruikers zal hebben.</p>`,
          uitwerking: String.raw`\[ \frac{200}{1 + 4\mathrm{e}^{-0{,}15t}} = 100 \Leftrightarrow 1 + 4\mathrm{e}^{-0{,}15t} = 2 \Leftrightarrow 4\mathrm{e}^{-0{,}15t} = 1 \Leftrightarrow \mathrm{e}^{-0{,}15t} = 0{,}25 \]
<p>Dit geeft</p>
\[ -0{,}15t = \ln(0{,}25) \Leftrightarrow t = \frac{\ln(0{,}25)}{-0{,}15} \approx 9{,}2420 \]`,
        },
      ],
    },
  ],
};
