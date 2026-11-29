/* Voorbeeldtentamen Wiskunde A, 15 december 2025. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
/* Let op: op het voorblad staat bij opgave 3 vraag d op 6 punten (totaal 16); in de tekst op 5. De tekst is aangehouden. */
(window.TENTAMENS = window.TENTAMENS || {}).T22 = {
  nr: 22,
  datum: '15 december 2025',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 16, 2: 13, 3: 15, 4: 13, 5: 10, 6: 13 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = (x - 2)(x^2 + 5x - 35)\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaten van de punten op de grafiek van \(f\) waarin de raaklijn aan deze grafiek horizontaal loopt.</p>`,
          uitwerking: String.raw`<p>Haakjes wegwerken geeft</p>
\[ f(x) = x^3 + 5x^2 - 35x - 2x^2 - 10x + 70 = x^3 + 3x^2 - 45x + 70 \]
<p>Hieruit volgt \(f'(x) = 3x^2 + 6x - 45\).</p>
\[ f'(x) = 0 \Leftrightarrow x^2 + 2x - 15 = 0 \Leftrightarrow (x + 5)(x - 3) = 0 \Leftrightarrow x = -5 \vee x = 3 \]
<p class="alt">Kan ook:</p>
<p>De productregel geeft</p>
\[ f'(x) = 1 \cdot (x^2 + 5x - 35) + (x - 2)(2x + 5) = x^2 + 5x - 35 + 2x^2 + 5x - 4x - 10 = 3x^2 + 6x - 45 \]
\[ \begin{aligned} f'(x) = 0 &\Leftrightarrow 3x^2 + 6x - 45 = 0 \Leftrightarrow x = \frac{-6 \pm \sqrt{36 - 4 \cdot 3 \cdot -45}}{2 \cdot 3} = \frac{-6 \pm \sqrt{576}}{6} \\ &\Leftrightarrow x = \frac{-6 + 24}{6} = \frac{18}{6} = 3 \ \text{ of } \ x = \frac{-6 - 24}{6} = \frac{-30}{6} = -5 \end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = \sqrt{12 - 2x^2}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor de helling van de grafiek van \(g\) in het punt \(A(x, g(x))\) gelijk is aan 2.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{-2 \cdot 2x}{2\sqrt{12 - 2x^2}} = \frac{-2x}{\sqrt{12 - 2x^2}} \]
\[ g'(x) = 2 \Leftrightarrow \frac{-2x}{\sqrt{12 - 2x^2}} = 2 \Leftrightarrow -2x = 2\sqrt{12 - 2x^2} \Leftrightarrow -x = \sqrt{12 - 2x^2} \]
<p>Kwadrateren geeft</p>
\[ x^2 = 12 - 2x^2 \Leftrightarrow 3x^2 = 12 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2 \vee x = -2 \]
\[ g'(2) = \frac{-4}{\sqrt{12 - 8}} = \frac{-4}{2} = -2; \quad g'(-2) = \frac{4}{\sqrt{12 - 8}} = \frac{4}{2} = 2 \]
<p>De enige oplossing is dus \(x = -2\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de som van de oneven getallen tussen 100 en 1000, dat is \(101 + 103 + \dots + 997 + 999\).</p>`,
          uitwerking: String.raw`<p>Er zijn 500 oneven getallen tussen 0 en 1000 en er zijn 50 oneven getallen tussen 0 en 100, dus er zijn 450 oneven getallen tussen 100 en 1000. We moeten zodoende de som berekenen van een rekenkundige rij met 450 termen. Dit geeft:</p>
\[ \text{Som} = \tfrac{1}{2} \cdot 450 \cdot (\text{eerste term} + \text{laatste term}) = \tfrac{1}{2} \cdot 450 \cdot (101 + 999) = \tfrac{1}{2} \cdot 450 \cdot 1100 = 247\,500 \]`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Adverteren op sociale media',
      intro: String.raw`<p>Een wereldwijd opererende online winkel lanceert een campagne met advertenties op sociale media.</p>
<p>Op tijdstip \(t\) wordt het aantal bezoekers van de website van deze winkel die deze website hebben bereikt door op deze advertenties te klikken, gegeven door de formule</p>
\[ V = \frac{1000t}{16t^2 + 49} \]
<p>In deze formule is \(V\) het aantal bezoekers <u>in duizenden</u> en is \(t\) de tijd in dagen met \(t = 0\) bij de start van de campagne.</p>
<p>In de figuur hieronder ziet u de grafiek die het verband weergeeft tussen \(V\) en \(t\).</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Grafiek van de winst W tegen de prijs P: de grafiek stijgt, snijdt de P-as, bereikt een top en daalt dan steil tot het eindpunt bij P = 300"><line x1="30" y1="110" x2="500" y2="110" stroke="#9aa0b4" stroke-width="1.5"/><path d="M492 106 L500 110 L492 114" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><line x1="70" y1="295" x2="70" y2="10" stroke="#9aa0b4" stroke-width="1.5"/><path d="M66 18 L70 10 L74 18" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><text x="78" y="22" font-size="14" font-weight="700" fill="#4b4f63">W</text><text x="488" y="100" font-size="14" font-weight="700" fill="#4b4f63">P</text><path d="M170.6 286 L172.1 283.4 L173.5 280.7 L174.9 278.1 L176.4 275.5 L177.8 272.9 L179.2 270.3 L180.7 267.7 L182.1 265.2 L183.5 262.6 L184.9 260.1 L186.3 257.6 L187.7 255.1 L189.1 252.5 L190.5 250.1 L191.9 247.6 L193.3 245.1 L194.7 242.7 L196.1 240.2 L197.5 237.8 L198.8 235.4 L200.2 233 L201.6 230.6 L202.9 228.2 L204.3 225.8 L205.7 223.5 L207 221.1 L208.4 218.8 L209.7 216.5 L211.1 214.2 L212.4 211.9 L213.7 209.6 L215.1 207.3 L216.4 205.1 L217.7 202.8 L219 200.6 L220.4 198.4 L221.7 196.2 L223 194 L224.3 191.8 L225.6 189.7 L226.9 187.5 L228.2 185.4 L229.5 183.3 L230.8 181.2 L232.1 179.1 L233.3 177 L234.6 174.9 L235.9 172.9 L237.2 170.8 L238.4 168.8 L239.7 166.8 L241 164.8 L242.2 162.8 L243.5 160.9 L244.7 158.9 L246 157 L247.2 155 L248.5 153.1 L249.7 151.2 L250.9 149.3 L252.2 147.5 L253.4 145.6 L254.6 143.8 L255.8 142 L257 140.1 L258.2 138.3 L259.4 136.6 L260.6 134.8 L261.8 133 L263 131.3 L264.2 129.6 L265.4 127.9 L266.6 126.2 L267.8 124.5 L269 122.8 L270.1 121.2 L271.3 119.5 L272.5 117.9 L273.6 116.3 L274.8 114.7 L276 113.1 L277.1 111.6 L278.3 110 L279.4 108.5 L280.5 106.9 L281.7 105.4 L282.8 103.9 L283.9 102.5 L285.1 101 L286.2 99.6 L287.3 98.1 L288.4 96.7 L289.5 95.3 L290.6 93.9 L291.8 92.5 L292.9 91.2 L294 89.8 L295 88.5 L296.1 87.2 L297.2 85.9 L298.3 84.6 L299.4 83.3 L300.5 82.1 L301.5 80.8 L302.6 79.6 L303.7 78.4 L304.7 77.2 L305.8 76 L306.8 74.8 L307.9 73.7 L308.9 72.5 L310 71.4 L311 70.3 L312.1 69.2 L313.1 68.1 L314.1 67.1 L315.1 66 L316.2 65 L317.2 63.9 L318.2 62.9 L319.2 61.9 L320.2 61 L321.2 60 L322.2 59 L323.2 58.1 L324.2 57.2 L325.2 56.3 L326.2 55.4 L327.2 54.5 L328.2 53.7 L329.1 52.8 L330.1 52 L331.1 51.2 L332 50.4 L333 49.6 L333.9 48.8 L334.9 48 L335.8 47.3 L336.8 46.5 L337.7 45.8 L338.7 45.1 L339.6 44.4 L340.5 43.8 L341.5 43.1 L342.4 42.5 L343.3 41.8 L344.2 41.2 L345.1 40.6 L346.1 40 L347 39.4 L347.9 38.9 L348.8 38.3 L349.7 37.8 L350.5 37.3 L351.4 36.8 L352.3 36.3 L353.2 35.8 L354.1 35.3 L355 34.9 L355.8 34.4 L356.7 34 L357.6 33.6 L358.4 33.2 L359.3 32.8 L360.1 32.5 L361 32.1 L361.8 31.8 L362.7 31.4 L363.5 31.1 L364.3 30.8 L365.2 30.5 L366 30.3 L366.8 30 L367.6 29.8 L368.4 29.5 L369.2 29.3 L370.1 29.1 L370.9 28.9 L371.7 28.7 L372.5 28.6 L373.3 28.4 L374 28.3 L374.8 28.2 L375.6 28 L376.4 27.9 L377.2 27.9 L377.9 27.8 L378.7 27.7 L379.5 27.7 L380.2 27.6 L381 27.6 L381.8 27.6 L382.5 27.6 L383.2 27.6 L384 27.6 L384.7 27.7 L385.5 27.7 L386.2 27.8 L386.9 27.9 L387.7 28 L388.4 28.1 L389.1 28.2 L389.8 28.3 L390.5 28.5 L391.2 28.6 L391.9 28.8 L392.6 28.9 L393.3 29.1 L394 29.3 L394.7 29.5 L395.4 29.8 L396.1 30 L396.8 30.2 L397.4 30.5 L398.1 30.8 L398.8 31.1 L399.4 31.4 L400.1 31.7 L400.7 32 L401.4 32.3 L402 32.6 L402.7 33 L403.3 33.4 L404 33.7 L404.6 34.1 L405.2 34.5 L405.9 34.9 L406.5 35.3 L407.1 35.8 L407.7 36.2 L408.3 36.7 L409 37.1 L409.6 37.6 L410.2 38.1 L410.8 38.6 L411.4 39.1 L411.9 39.6 L412.5 40.1 L413.1 40.7 L413.7 41.2 L414.3 41.8 L414.8 42.4 L415.4 42.9 L416 43.5 L416.5 44.1 L417.1 44.7 L417.7 45.3 L418.2 46 L418.8 46.6 L419.3 47.3 L419.8 47.9 L420.4 48.6 L420.9 49.3 L421.4 50 L422 50.7 L422.5 51.4 L423 52.1 L423.5 52.8 L424 53.6 L424.6 54.3 L425.1 55.1 L425.6 55.8 L426.1 56.6 L426.5 57.4 L427 58.2 L427.5 59 L428 59.8 L428.5 60.6 L429 61.4 L429.4 62.3 L429.9 63.1 L430.4 64 L430.8 64.8 L431.3 65.7 L431.7 66.6 L432.2 67.5 L432.6 68.4 L433.1 69.3 L433.5 70.2 L434 71.1 L434.4 72.1 L434.8 73 L435.2 73.9 L435.7 74.9 L436.1 75.9 L436.5 76.8 L436.9 77.8 L437.3 78.8 L437.7 79.8 L438.1 80.8 L438.5 81.8 L438.9 82.8 L439.3 83.8 L439.7 84.9 L440.1 85.9 L440.4 86.9 L440.8 88 L441.2 89 L441.6 90.1 L441.9 91.2 L442.3 92.3 L442.6 93.3 L443 94.4 L443.3 95.5 L443.7 96.6 L444 97.8 L444.4 98.9 L444.7 100 L445 101.1 L445.4 102.3 L445.7 103.4 L446 104.6 L446.3 105.7 L446.6 106.9 L446.9 108.1 L447.2 109.2 L447.5 110.4 L447.8 111.6 L448.1 112.8 L448.4 114 L448.7 115.2 L449 116.4 L449.3 117.6 L449.6 118.8 L449.8 120.1 L450.1 121.3 L450.4 122.5 L450.6 123.8 L450.9 125 L451.1 126.3 L451.4 127.5 L451.6 128.8 L451.9 130 L452.1 131.3 L452.4 132.6 L452.6 133.9 L452.8 135.2 L453 136.4 L453.3 137.7 L453.5 139 L453.7 140.3 L453.9 141.6 L454.1 142.9 L454.3 144.3 L454.5 145.6 L454.7 146.9 L454.9 148.2 L455.1 149.5 L455.3 150.9 L455.5 152.2 L455.7 153.5 L455.8 154.9 L456 156.2 L456.2 157.6 L456.3 158.9 L456.5 160.3 L456.7 161.7 L456.8 163 L457 164.4 L457.1 165.7 L457.2 167.1 L457.4 168.5 L457.5 169.9 L457.7 171.2 L457.8 172.6 L457.9 174 L458 175.4 L458.1 176.8 L458.3 178.2 L458.4 179.6 L458.5 181 L458.6 182.4 L458.7 183.7 L458.8 185.2 L458.9 186.6 L459 188 L459 189.4 L459.1 190.8 L459.2 192.2 L459.3 193.6 L459.3 195 L459.4 196.4 L459.5 197.8 L459.5 199.2 L459.6 200.7 L459.6 202.1 L459.7 203.5 L459.7 204.9 L459.8 206.3 L459.8 207.8 L459.9 209.2 L459.9 210.6 L459.9 212 L459.9 213.5 L460 214.9 L460 216.3 L460 217.7 L460 219.1 L460 220.6 L460 222" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>

  <figcaption>figuur</figcaption></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 7,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\frac{\mathrm{d}V}{\mathrm{d}t}\) om algebraïsch het maximale aantal bezoekers van de website te berekenen die de website bereikt hebben door op deze advertenties te klikken.</p>`,
          uitwerking: String.raw`\[ \frac{\mathrm{d}V}{\mathrm{d}t} = \frac{1000 \cdot (16t^2 + 49) - 1000t \cdot 32t}{(16t^2 + 49)^2} \]
\[ \begin{aligned} \frac{\mathrm{d}V}{\mathrm{d}t} = 0 &\Leftrightarrow 1000 \cdot (16t^2 + 49) - 1000t \cdot 32t = 0 \Leftrightarrow 16t^2 + 49 - 32t^2 = 0 \\ &\Leftrightarrow -16t^2 + 49 = 0 \Leftrightarrow 16t^2 = 49 \Leftrightarrow t^2 = \frac{49}{16} \Rightarrow t = \frac{7}{4} \end{aligned} \]
<p>\(t = -\frac{7}{4}\) is niet mogelijk.</p>
<p>Dit geeft</p>
\[ V = \frac{1000 \cdot \frac{7}{4}}{16 \cdot \frac{49}{16} + 49} = \frac{1750}{98} \approx 17{,}8571 \]
<p>Er zijn dus maximaal 17&#8239;857 bezoekers via de advertenties.</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De campagne wordt gestopt als het aantal bezoekers van de website die de website bereikt hebben door op deze advertenties te klikken onder de 5000 zakt.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop de campagne gestopt wordt.</p>`,
          uitwerking: String.raw`<p>Op te lossen is \(V = 5\).</p>
\[ \begin{aligned} &\Leftrightarrow \frac{1000t}{16t^2 + 49} = 5 \Leftrightarrow 1000t = 5(16t^2 + 49) \Leftrightarrow 200t = 16t^2 + 49 \Leftrightarrow 16t^2 - 200t + 49 = 0 \\ &\Leftrightarrow t = \frac{200 \pm \sqrt{40000 - 4 \cdot 16 \cdot 49}}{2 \cdot 16} = \frac{200 \pm \sqrt{36864}}{32} = \frac{200 \pm 192}{32} \end{aligned} \]
<p>Dit geeft \(t = \frac{200 + 192}{32} = \frac{392}{32} = 12{,}25\) of \(t = \frac{200 - 192}{32} = \frac{8}{32} = 0{,}25\).</p>
<p>De campagne wordt dus op \(t = 12{,}25\) gestopt.</p>
<p class="alt">Kan ook:</p>
\[ \begin{aligned} &1000t = 5(16t^2 + 49) \Leftrightarrow 1000t = 80t^2 + 245 \Leftrightarrow 80t^2 - 1000t + 245 = 0 \\ &\Leftrightarrow t = \frac{1000 \pm \sqrt{1000^2 - 4 \cdot 80 \cdot 245}}{2 \cdot 80} = \frac{1000 \pm \sqrt{921600}}{160} = \frac{1000 \pm 960}{160} \\ &\Leftrightarrow t = \frac{40}{160} = 0{,}25 \vee t = \frac{1960}{160} = 12{,}25 \end{aligned} \]`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'De lengte van Nederlandse en Belgische mannen',
      intro: String.raw`<p>De lengte van de Nederlandse mannen die in 1980 geboren zijn is normaal verdeeld met een gemiddelde van \(\mu = 184\) cm en een standaardafwijking van \(\sigma = 10\) cm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 110" role="img" aria-label="Doorsnede van de dubbele uitholling: de grafiek van H begint bij x = 0 op niveau 0, daalt tot 20 cm onder het fietspad, stijgt weer tot 0, daalt opnieuw tot 20 cm eronder en komt bij x = 250 terug op 0"><line x1="18" y1="40" x2="505" y2="40" stroke="#9aa0b4" stroke-width="1.5"/><path d="M497 36 L505 40 L497 44" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><line x1="90" y1="100" x2="90" y2="6" stroke="#9aa0b4" stroke-width="1.5"/><path d="M86 14 L90 6 L94 14" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><text x="96" y="16" font-size="13" font-weight="700" fill="#4b4f63">H</text><text x="494" y="30" font-size="13" font-weight="700" fill="#4b4f63">x</text><text x="80" y="56" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">0</text><text x="490" y="56" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">250</text><path d="M26 40 L90 40 L92 40 L94 40.1 L96 40.3 L98 40.5 L100 40.8 L102 41.1 L104 41.5 L106 42 L108 42.5 L110 43.1 L112 43.7 L114 44.3 L116 45 L118 45.8 L120 46.6 L122 47.4 L124 48.3 L126 49.2 L128 50.1 L130 51.1 L132 52 L134 53 L136 54 L138 55 L140 56 L142 57 L144 58 L146 59 L148 60 L150 60.9 L152 61.9 L154 62.8 L156 63.7 L158 64.6 L160 65.4 L162 66.2 L164 67 L166 67.7 L168 68.3 L170 68.9 L172 69.5 L174 70 L176 70.5 L178 70.9 L180 71.2 L182 71.5 L184 71.7 L186 71.9 L188 72 L190 72 L192 72 L194 71.9 L196 71.7 L198 71.5 L200 71.2 L202 70.9 L204 70.5 L206 70 L208 69.5 L210 68.9 L212 68.3 L214 67.7 L216 67 L218 66.2 L220 65.4 L222 64.6 L224 63.7 L226 62.8 L228 61.9 L230 60.9 L232 60 L234 59 L236 58 L238 57 L240 56 L242 55 L244 54 L246 53 L248 52 L250 51.1 L252 50.1 L254 49.2 L256 48.3 L258 47.4 L260 46.6 L262 45.8 L264 45 L266 44.3 L268 43.7 L270 43.1 L272 42.5 L274 42 L276 41.5 L278 41.1 L280 40.8 L282 40.5 L284 40.3 L286 40.1 L288 40 L290 40 L292 40 L294 40.1 L296 40.3 L298 40.5 L300 40.8 L302 41.1 L304 41.5 L306 42 L308 42.5 L310 43.1 L312 43.7 L314 44.3 L316 45 L318 45.8 L320 46.6 L322 47.4 L324 48.3 L326 49.2 L328 50.1 L330 51.1 L332 52 L334 53 L336 54 L338 55 L340 56 L342 57 L344 58 L346 59 L348 60 L350 60.9 L352 61.9 L354 62.8 L356 63.7 L358 64.6 L360 65.4 L362 66.2 L364 67 L366 67.7 L368 68.3 L370 68.9 L372 69.5 L374 70 L376 70.5 L378 70.9 L380 71.2 L382 71.5 L384 71.7 L386 71.9 L388 72 L390 72 L392 72 L394 71.9 L396 71.7 L398 71.5 L400 71.2 L402 70.9 L404 70.5 L406 70 L408 69.5 L410 68.9 L412 68.3 L414 67.7 L416 67 L418 66.2 L420 65.4 L422 64.6 L424 63.7 L426 62.8 L428 61.9 L430 60.9 L432 60 L434 59 L436 58 L438 57 L440 56 L442 55 L444 54 L446 53 L448 52 L450 51.1 L452 50.1 L454 49.2 L456 48.3 L458 47.4 L460 46.6 L462 45.8 L464 45 L466 44.3 L468 43.7 L470 43.1 L472 42.5 L474 42 L476 41.5 L478 41.1 L480 40.8 L482 40.5 L484 40.3 L486 40.1 L488 40 L490 40 L538 40" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>

  <figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma < X < \mu - \sigma\right) = 0{,}092\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze mannen te berekenen met een lengte tussen 164 cm en 199 cm.</p>`,
          uitwerking: String.raw`<p>Voor de Nederlandse mannen die geboren zijn in 1980 geldt:</p>
\[ 164 = 184 - 20 = \mu - 2\sigma; \quad 199 = 184 + 15 = \mu + 1\tfrac{1}{2}\sigma \]
<p>\(0{,}092\) deel van de populatie ligt tussen de grenzen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu - \sigma\), dus tussen de grenzen \(\mu + \sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\) ligt ook \(0{,}092\) deel van de populatie.</p>
<p>Het deel van de populatie tussen de grenzen \(\mu - 2\sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\) is zodoende</p>
\[ 0{,}044 + 0{,}092 + 0{,}150 + 0{,}191 + 0{,}341 + 0{,}092 = 0{,}136 + 0{,}341 + 0{,}341 + 0{,}092 = 0{,}91 \]
<p>Dat is \(91\%\) van de populatie.</p>
<p class="alt">Kan ook:</p>
\[ 164 = 184 - 20 = \mu - 2\sigma; \quad 199 = 184 + 15 = \mu + 1\tfrac{1}{2}\sigma \]
<p>Het deel van de populatie tussen deze grenzen is gelijk aan het deel van de populatie tussen de grenzen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu + 2\sigma\).</p>
<p>Dat is \(1 - 0{,}023 - 0{,}044 - 0{,}023 = 1 - 0{,}09 = 0{,}91\) deel, ofwel \(91\%\) van de populatie.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>De lengte van de Belgische mannen die geboren zijn in 1980 is normaal verdeeld met een gemiddelde van \(\mu = 176\) cm en een standaardafwijking van \(\sigma = 9\) cm.</p>`,
          tekst: String.raw`<p>Is het percentage van de Belgische mannen die in 1980 geboren zijn met een lengte tussen 158 cm en 190 cm hoger of lager dan het percentage van de Nederlandse mannen die in 1980 geboren zijn met een lengte tussen 164 cm en 199 cm?</p>
<p>Licht uw antwoord toe met een berekening!</p>`,
          uitwerking: String.raw`<p>Voor de Nederlandse mannen die geboren zijn in 1980 geldt:</p>
\[ 164 = 184 - 20 = \mu - 2\sigma; \quad 199 = 184 + 15 = \mu + 1\tfrac{1}{2}\sigma \]
<p>Voor de Belgische mannen die geboren zijn in 1980 geldt:</p>
\[ 158 = 176 - 18 = \mu - 2\sigma; \quad 190 = 176 + 14 = \mu + \tfrac{14}{9}\sigma \approx \mu + 1{,}56\sigma \]
<p>De grens van 158 bij de Belgen ligt dus relatief even ver van het gemiddelde als de grens van 164 bij de Nederlanders, maar de grens van 190 bij de Belgen ligt relatief net iets verder van het gemiddelde dan de grens van 199 bij de Nederlanders.</p>
<p>Ook: het deel van een populatie tussen de grenzen \(\mu - 2\sigma\) en \(\mu + \tfrac{14}{9}\sigma\) is groter dan het deel van een populatie tussen de grenzen \(\mu - 2\sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\).</p>
<p>Dit betekent dat het percentage van de Belgische mannen die geboren zijn in 1980 met een lengte tussen 158 cm en 190 cm net iets <b>hoger</b> is dan het percentage van de Nederlandse mannen die geboren zijn in 1980 met een lengte tussen 164 cm en 199 cm.</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Een hoogleraar wil toetsen of de gemiddelde lengte van zijn huidige mannelijke studenten (allemaal geboren na 2000) gelijk is aan de lengte van de Nederlandse mannen die in 1980 geboren zijn. Om dit te toetsen meet hij de lengte van 25 van zijn huidige studenten.</p>
<p>In deze toetsingsprocedure neemt hij aan dat de lengte van zijn huidige studenten normaal verdeeld is met een standaardafwijking van \(\sigma = 10\) cm.</p>
<p>De onbetrouwbaarheidsdrempel van deze toetsingsprocedure is \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0: \mu = 184; \quad H_1: \mu \neq 184 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als de gemiddelde lengte van deze 25 studenten \(180{,}5\) cm is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 184\) en \(\sigma_G = \frac{10}{\sqrt{25}} = \frac{10}{5} = 2\).</p>
<p>Bij deze tweezijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de linker grenswaarde van het kritieke gebied</p>
\[ g_l = \mu_G - 1{,}96\sigma_G = 184 - 1{,}96 \cdot 2 = 180{,}08 \]
<p>De steekproefuitkomst \(180{,}5\) is groter dan deze grenswaarde.</p>
<p>De nulhypothese wordt daarom niet verworpen.</p>
<p class="alt">Kan ook:</p>
<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 184\) en \(\sigma_G = \frac{10}{\sqrt{25}} = \frac{10}{5} = 2\).</p>
<p>De steekproefuitkomst \(180{,}5\) ligt \(3{,}5\) cm onder \(\mu_G\), dat is \(\frac{3{,}5}{2}\sigma_G = 1{,}75\sigma_G\).</p>
<p>Bij een tweezijdige toets met \(\alpha = 0{,}05\) wordt de nulhypothese verworpen als de steekproefuitkomst meer dan \(1{,}96\sigma_G\) van \(\mu_G\) ligt en dat is hier niet het geval.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Clubavond',
      intro: String.raw`<p>Tijdens een clubavond van een studentenvereniging kunnen er een paar gokspelletjes gespeeld worden. Eén van deze spelletjes bestaat uit het gooien van vijf speciale dobbelstenen. Elke dobbelsteen heeft drie verschillende afbeeldingen: een hart, een klaver en een ruit, gelijkmatig verdeeld over de dobbelsteen (twee zijden met een hart, twee zijden met een klaver en twee zijden met een ruit).</p>
<p>Een deelnemer mag één keer met deze vijf dobbelstenen gooien.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>Er wordt een Yahtzee gegooid als hetzelfde symbool vijf keer in één worp voorkomt. De kans hierop is ongeveer 0,01.</p>`,
          tekst: String.raw`<p>Bereken de kans op een Yahtzee afgerond op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`\[ P(\text{5 harten}) = \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} = \left(\tfrac{1}{3}\right)^5 = \tfrac{1}{243} \]
\[ P(\text{5 klaveren}) = P(\text{5 ruiten}) = P(\text{5 harten}) = \tfrac{1}{243} \]
\[ P(\text{Yahtzee}) = P(\text{5 harten}) + P(\text{5 klaveren}) + P(\text{5 ruiten}) = \tfrac{3}{243} = \tfrac{1}{81} \approx 0{,}0123 \]
<p class="alt">Kan ook:</p>
\[ P(\text{Yahtzee}) = P(\text{eerste willekeurig; tweede, derde, vierde en vijfde gelijk aan eerste}) = 1 \cdot \left(\tfrac{1}{3}\right)^4 \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Er wordt een Full House gegooid als er in één worp twee verschillende symbolen geworpen worden met drie dobbelstenen met het ene symbool en twee dobbelstenen met het andere symbool. Bijvoorbeeld: 3 klaveren en 2 ruiten, of 3 ruiten en 2 klaveren.</p>
<p>We bekijken eerst de volgende optie: 3 harten en 2 klaveren.</p>
<p>De kans op deze uitkomst is \(\frac{10}{243}\).</p>`,
          tekst: String.raw`<p>Toon dit aan.</p>`,
          uitwerking: String.raw`\[ P(\text{hart, hart, hart, klaver, klaver}) = \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} \cdot \tfrac{1}{3} = \left(\tfrac{1}{3}\right)^5 = \tfrac{1}{243} \]
<p>Er zijn \(\binom{5}{3}\) uitkomsten met 3 harten en 2 klaveren in willekeurige volgorde.</p>
<p>De kans op 3 harten en 2 klaveren is dus</p>
\[ \binom{5}{3} \cdot \tfrac{1}{243} = 10 \cdot \tfrac{1}{243} = \tfrac{10}{243} \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>De kans op een Full House is ongeveer 0,25.</p>`,
          tekst: String.raw`<p>Bereken de kans op een Full House afgerond op vier cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>Voor een Full House zijn er 3 mogelijkheden voor het symbool waarvan er 3 zijn en dan nog 2 mogelijkheden voor het andere symbool.</p>
<p>De kans op een Full House is dus</p>
\[ 3 \cdot 2 \cdot \tfrac{10}{243} = \tfrac{60}{243} = \tfrac{20}{81} \approx 0{,}2469 \]`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: String.raw`<p>De studentenvereniging betaalt de volgende bedragen per worp:<br>Voor een Yahtzee – €10, voor een Full House – €2, voor andere uitkomsten – €0.</p>`,
          tekst: String.raw`<p>Bereken de verwachte uitbetaling per worp.</p>`,
          uitwerking: String.raw`\[ \begin{aligned} E(\text{uitbetaling}) &= 10 \cdot P(\text{Yahtzee}) + 2 \cdot P(\text{Full House}) + 0 \cdot P(\text{geen prijs}) \\ &= 10 \cdot \tfrac{1}{81} + 2 \cdot \tfrac{20}{81} + 0 = \tfrac{50}{81} \approx 0{,}6173 \end{aligned} \]
<p>Ook goed zijn: \(10 \cdot 0{,}0123 + 2 \cdot 0{,}2469 + 0 = 0{,}6168\) en \(10 \cdot 0{,}01 + 2 \cdot 0{,}25 + 0 = 0{,}6\).</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Het reuzenrad op de Pier van Scheveningen',
      intro: String.raw`<p>Scheveningen was vroeger een vissersdorp aan de kust bij Den Haag, maar is tegenwoordig een bloeiende badplaats met een beroemde pier. Op deze pier is onlangs een reuzenrad gebouwd.</p>
<p>Passagiers betreden de cabines op het laagste punt, dat is op 10 meter boven zeeniveau. Het hoogste punt van een cabine is op 60 meter boven zeeniveau.</p>
<p>Wanneer alle passagiers zijn ingestapt, maakt het reuzenrad twee volledige ronden met een constante snelheid. De hoogte van één van de cabines wordt daarna gegeven door een formule van de vorm</p>
\[ H = a + b\sin(ct) \]
<p>In deze formule is \(H\) de hoogte van deze cabine in meters en is \(t\) de tijd in minuten.</p>
<p>Op een rustige dag draait het reuzenrad met een gematigde snelheid en duurt het 5 minuten om de twee ronden te voltooien.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de hoogte van deze cabine op \(t = 0\).</p>`,
          uitwerking: String.raw`<p>\(t = 0\) geeft \(H = a + b \cdot \sin(0) = a + b \cdot 0 = a\).</p>
\[ a = \text{evenwichtsstand} = \frac{\text{minimum} + \text{maximum}}{2} = \frac{60 + 10}{2} = 35 \]
<p>De cabine bevindt zich dus op 35 m hoogte.</p>
<p><i>Je kunt natuurlijk ook eerst vraag b beantwoorden, dan moet hier alleen nog \(t = 0\) ingevuld worden.</i></p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch waarden van \(a\), \(b\) en \(c\) in de formule die overeenkomen met de beschrijving hierboven.</p>`,
          uitwerking: String.raw`\[ a = \text{evenwichtsstand} = \frac{\text{minimum} + \text{maximum}}{2} = \frac{60 + 10}{2} = 35 \]
\[ b = \text{amplitude} = \text{maximum} - a = 60 - 35 = 25 \]
<p>De periode is \(5 \text{ minuten} \times \tfrac{1}{2} = 2\tfrac{1}{2}\) minuut.</p>
<p>Dit geeft</p>
\[ c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{2\frac{1}{2}} = 2\pi \cdot \frac{2}{5} = \frac{4}{5}\pi \quad (\approx 2{,}5133) \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Op een drukke dag draait het reuzenrad met een hogere snelheid. De hoogte van een andere cabine wordt dan gegeven door de formule</p>
\[ H = a + b\sin\left(\pi\left(t - \tfrac{1}{3}\right)\right) \]
<p>In deze formule is \(H\) weer de hoogte van deze cabine in meters en is \(t\) weer de tijd in minuten. De waarden van \(a\) en \(b\) zijn gelijk aan hierboven, dus hoeft u deze niet opnieuw te berekenen.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de tijdstippen in de twee volledige ronden waarop deze cabine op zijn hoogste punt is.</p>`,
          uitwerking: String.raw`<p>\(H\) heeft een beginpunt als \(t - \frac{1}{3} = 0 \Leftrightarrow t = \frac{1}{3}\).</p>
<p>Het eerste maximum is een kwart periode na \(t = \frac{1}{3}\).</p>
<p>De periode is \(\frac{2\pi}{\pi} = 2\).</p>
<p>Het eerste maximum is dus op \(t = \frac{1}{3} + \frac{1}{4} \cdot 2 = \frac{5}{6}\).</p>
<p>Het tweede maximum is een periode later, dat is op \(t = 2\frac{5}{6}\).</p>
<p class="alt">Kan ook:</p>
<p>\(H\) is maximaal als \(t = d + \frac{1}{4} \cdot \text{periode} = \frac{1}{3} + \frac{1}{4} \cdot \text{periode}\).</p>
<p>De periode is \(\frac{2\pi}{\pi} = 2\).</p>
<p>Het eerste maximum is dus op \(t = \frac{1}{3} + \frac{1}{4} \cdot 2 = \frac{5}{6}\).</p>
<p>Het tweede maximum is een periode later, dat is op \(t = 2\frac{5}{6}\).</p>
<p class="alt">Kan ook:</p>
\[ H \text{ is maximaal als } \sin\left(\pi\left(t - \tfrac{1}{3}\right)\right) = 1 \Leftrightarrow \pi\left(t - \tfrac{1}{3}\right) = \tfrac{1}{2}\pi \]
<p>Dit geeft \(t - \frac{1}{3} = \frac{1}{2} \Leftrightarrow t = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}\).</p>
<p>De periode is \(\frac{2\pi}{\pi} = 2\).</p>
<p>\(H\) is dus ook maximaal als \(t = \frac{5}{6} + 2 = 2\frac{5}{6}\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'De groei van een nieuwe woonwijk',
      intro: String.raw`<p>Om te voorzien in de behoefte aan nieuwe woningen voor een stad, wordt een nabijgelegen landelijk gebied ontwikkeld tot een nieuwe woonwijk. Bij de officiële start van het project, op 1 januari 2022, telde dit gebied 1000 inwoners. Drie jaar later, op 1 januari 2025, telde dit gebied 10.000 inwoners. In deze periode groeide het aantal inwoners van dit gebied exponentieel.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal inwoners van dit gebied op zowel 1 januari 2023 als op 1 januari 2024.</p>`,
          uitwerking: String.raw`<p>De groeifactor over drie jaar is \(\frac{10000}{1000} = 10\).</p>
<p>De groeifactor over één jaar is dan \(10^{\frac{1}{3}}\).</p>
<p>Het aantal inwoners op tijdstip \(t\) (met \(t\) in jaren na 1 januari 2022) wordt zodoende gegeven door \(1000 \cdot 10^{\frac{t}{3}}\).</p>
<p>Het aantal inwoners op 1 januari 2023 is \(1000 \cdot 10^{\frac{1}{3}} \approx 2154\).</p>
<p>Het aantal inwoners op 1 januari 2024 is \(1000 \cdot 10^{\frac{2}{3}} \approx 4642\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De groei van de bevolking van deze nieuwe woonwijk na 1 januari 2025 wordt gemodelleerd door de formule</p>
\[ N = \frac{250\,000}{4 + 21 \cdot \mathrm{e}^{-t}} \]
<p>In deze formule is \(N\) het aantal inwoners van de nieuwe woonwijk en is \(t\) de tijd in jaren, met \(t = 0\) op 1 januari 2025.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (jaar en maand) waarop deze nieuwe woonwijk 60.000 inwoners zal hebben volgens de gegeven formule.</p>`,
          uitwerking: String.raw`\[ \begin{aligned} N = 60\,000 &\Leftrightarrow \frac{250\,000}{4 + 21\mathrm{e}^{-t}} = 60\,000 \Leftrightarrow 250\,000 = 60\,000(4 + 21\mathrm{e}^{-t}) \Leftrightarrow 4 + 21\mathrm{e}^{-t} = \frac{250\,000}{60\,000} \\ &\Leftrightarrow 4 + 21\mathrm{e}^{-t} = \frac{25}{6} \Leftrightarrow 21\mathrm{e}^{-t} = \frac{1}{6} \Leftrightarrow \mathrm{e}^{-t} = \frac{1}{126} \approx 0{,}0079365 \end{aligned} \]
<p>Dit geeft</p>
\[ -t = \ln\left(\frac{1}{126}\right) \Leftrightarrow t = -\ln\left(\frac{1}{126}\right) \approx 4{,}836 \]
<p>4 jaar en \(0{,}836 \times 12 \approx 10{,}03\) maanden na 1 januari 2025 is in november 2029.</p>
<p class="alt">Kan ook:</p>
<p>4 jaar en \(0{,}836 \times 365 \approx 305\) dagen na 1 januari 2025 is in november 2029.</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Volgens de gegeven formule zal het aantal inwoners op den duur een zeker maximaal aantal bereiken.</p>`,
          tekst: String.raw`<p>Bereken dit maximale aantal algebraïsch.</p>`,
          uitwerking: String.raw`<p>Als \(t\) groot wordt, wordt \(\mathrm{e}^{-t}\) vrijwel 0.</p>
<p>Dit geeft</p>
\[ N = \frac{250\,000}{4 + 21 \cdot 0} = \frac{250\,000}{4} = 62\,500 \]`,
        },
      ],
    },
  ],
};
