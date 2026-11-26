/* Voorbeeldtentamen Wiskunde A, 20 juli 2026. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T24 = {
  nr: 24,
  datum: '20 juli 2026',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 16, 2: 14, 3: 18, 4: 13, 5: 9, 6: 11 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      intro: String.raw`<p><i>Bij het <b>algebraïsch</b> uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).<br>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</i></p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: String.raw`<p>De functies \(f\) en \(g\) worden gegeven door \(f(x) = 2x^2 - 21x + 50\) en \(g(x) = 20 - x^2\).<br>De grafieken van deze functies hebben twee snijpunten, \(A\) en \(B\), met \(x_A < x_B\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de rechte lijn door de punten \(A\) en \(B\).</p>`,
          uitwerking: String.raw`<p>\[ f(x) = g(x) \Leftrightarrow 2x^2 - 21x + 50 = 20 - x^2 \Leftrightarrow 3x^2 - 21x + 30 = 0 \]</p>
<p>Alle termen delen door 3 geeft</p>
<p>\[ x^2 - 7x + 10 = 0 \Leftrightarrow (x - 2)(x - 5) = 0 \Leftrightarrow x - 2 = 0 \vee x - 5 = 0 \Leftrightarrow x = 2 \vee x = 5 \]</p>
<p class="alt">Kan ook met de abc-formule:</p>
<p>\[ x = \frac{21 \pm \sqrt{21^2 - 4 \cdot 3 \cdot 30}}{2 \cdot 3} = \frac{21 \pm \sqrt{81}}{6} \Leftrightarrow x = \frac{21 + 9}{6} = \frac{30}{6} = 5 \vee x = \frac{21 - 9}{6} = \frac{12}{6} = 2 \]</p>
<p>of</p>
<p>\[ x = \frac{7 \pm \sqrt{7^2 - 4 \cdot 1 \cdot 10}}{2 \cdot 1} = \frac{7 \pm \sqrt{9}}{2} \Leftrightarrow x = \frac{7 + 3}{2} = \frac{10}{2} = 5 \vee x = \frac{7 - 3}{2} = \frac{4}{2} = 2 \]</p>
<p>Dit geeft \(x_A = 2\), dus \(y_A = g(2) = 20 - 4 = 16\) \((= f(2))\)<br>en \(x_B = 5\), dus \(y_B = g(5) = 20 - 25 = -5\) \((= f(5))\).</p>
<p>De helling van de rechte lijn door \(A(2, 16)\) en \(B(5, -5)\) is</p>
<p>\[ \frac{y_B - y_A}{x_B - x_A} = \frac{-5 - 16}{5 - 2} = \frac{-21}{3} = -7 \]</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = x^2 \cdot \sqrt{x + 5}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het punt / de punten op de grafiek van \(h\) waarin de raaklijn aan deze grafiek horizontaal loopt.</p>`,
          uitwerking: String.raw`<p>\[ h'(x) = 2x \cdot \sqrt{x + 5} + x^2 \cdot \left[\sqrt{x + 5}\right]' = 2x \cdot \sqrt{x + 5} + x^2 \cdot \frac{1}{2\sqrt{x + 5}} \]</p>
<p>\[ \begin{aligned} h'(x) = 0 &\Leftrightarrow 2x \cdot \sqrt{x + 5} + x^2 \cdot \frac{1}{2\sqrt{x + 5}} = 0 \Leftrightarrow 2x \cdot \sqrt{x + 5} \cdot 2\sqrt{x + 5} + x^2 = 0 \\ &\Leftrightarrow 4x(x + 5) + x^2 = 0 \Leftrightarrow 4x^2 + 20x + x^2 = 0 \Leftrightarrow 5x^2 + 20x = 0 \\ &\Leftrightarrow 5x(x + 4) = 0 \Leftrightarrow 5x = 0 \vee x + 4 = 0 \Leftrightarrow x = 0 \vee x = -4 \end{aligned} \]</p>
<p>\(h(0) = 0\), \(h(-4) = 16\), dus de punten met horizontale raaklijn zijn \((0, 0)\) en \((-4, 16)\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Los algebraïsch op: \(9 \cdot 4^x = 24 \cdot 3^x\).<br>Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ 9 \cdot 4^x = 24 \cdot 3^x \Leftrightarrow \frac{4^x}{3^x} = \frac{24}{9} \Leftrightarrow \left(\frac{4}{3}\right)^x = \frac{8}{3} \]</p>
<p>Dit geeft</p>
<p>\[ x = {}^{4/3}\!\log\left(\frac{8}{3}\right) = \frac{\log(8/3)}{\log(4/3)} \approx 3{,}4094 \]</p>
<p class="alt">Kan ook:</p>
<p>\[ \begin{aligned} 9 \cdot 4^x = 24 \cdot 3^x &\Leftrightarrow \log(9 \cdot 4^x) = \log(24 \cdot 3^x) \Leftrightarrow \log(9) + \log(4^x) = \log(24) + \log(3^x) \\ &\Leftrightarrow \log(9) + x \cdot \log(4) = \log(24) + x \cdot \log(3) \Leftrightarrow x \cdot (\log(4) - \log(3)) = \log(24) - \log(9) \\ &\Leftrightarrow x = \frac{\log(24) - \log(9)}{\log(4) - \log(3)} \quad \left(= \frac{\log(24/9)}{\log(4/3)}\right) \approx 3{,}4094 \end{aligned} \]</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Kunstmest',
      intro: String.raw`<p>Een chemische fabriek produceert kunstmest voor boeren.<br>De kosten voor de productie van deze kunstmest worden gegeven door de formule</p>
<p>\[ C = 50 + 3x \]</p>
<p>In deze formule staat \(C\) voor de kosten <u>in duizenden euro’s</u> voor het produceren van \(x\) m<sup>3</sup> van deze kunstmest.</p>
<p>De prijs waarvoor deze kunstmest wordt verkocht aan een boer is afhankelijk van de hoeveelheid kunstmest die de boer koopt. \(T\), de totale verkoopprijs <u>in duizenden euro’s</u> van \(x\) m<sup>3</sup> van deze kunstmest wordt gegeven door de formule</p>
<p>\[ T = \frac{2x^2 + 60x + 50}{x + 1} \]</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 7,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(x\) waarvoor de totale verkoopprijs \(T\) hoger is dan de kosten \(C\).</p>`,
          uitwerking: String.raw`<p>\[ \begin{aligned} T = C &\Leftrightarrow \frac{2x^2 + 60x + 50}{x + 1} = 50 + 3x \Leftrightarrow 2x^2 + 60x + 50 = (50 + 3x)(x + 1) \\ &\Leftrightarrow 2x^2 + 60x + 50 = 50x + 3x^2 + 50 + 3x \Leftrightarrow -x^2 + 7x = 0 \\ &\Leftrightarrow -x(x - 7) = 0 \Leftrightarrow x = 0 \vee x = 7 \end{aligned} \]</p>
<p>\[ T > C \Leftrightarrow -x^2 + 7x > 0 \Leftrightarrow 0 < x < 7 \]</p>
<p><i>Dit kun je aantonen door op te merken dat de grafiek van \(y = -x^2 + 7x\) een bergparabool is, die positief is tussen de nulpunten, of door het invullen van bijvoorbeeld \(x = 1\).<br>Dit geeft \(T = \frac{2 + 60 + 50}{1 + 1} = \frac{112}{2} = 56\) en \(C = 50 + 3 = 53\).</i></p>`,
        },
        {
          deel: 'b',
          punten: 7,
          voor: String.raw`<p>De winst in duizenden euro’s van de fabriek wordt gegeven door \(P = T - C\).<br>In de figuur hieronder ziet u de grafiek die het verband weergeeft tussen \(P\) en \(x\).</p>
<figure class="tfig"><svg viewBox="0 0 520 290" role="img" aria-label="Grafiek van de winst P tegen x: P stijgt vanaf x = 0 steil naar een maximum en daalt daarna; de grafiek snijdt de x-as opnieuw en loopt daarna onder de x-as."><defs><marker id="t24pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa0b4"/></marker></defs><line x1="38.8" y1="200" x2="514.6" y2="200" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t24pijl2)"/><line x1="70" y1="263" x2="70" y2="15.5" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t24pijl2)"/><polyline points="70,200 70,199.8 70.1,199.5 70.2,199 70.3,198.4 70.4,197.7 70.5,196.9 70.7,196 70.8,195.1 71,194.1 71.2,193 71.4,191.9 71.6,190.8 71.8,189.5 72,188.3 72.3,187 72.5,185.6 72.8,184.3 73,182.8 73.3,181.4 73.6,179.9 73.9,178.4 74.2,176.9 74.5,175.4 74.8,173.8 75.1,172.2 75.4,170.6 75.8,169 76.1,167.4 76.5,165.7 76.8,164.1 77.2,162.4 77.6,160.7 78,159.1 78.4,157.4 78.8,155.7 79.2,154 79.6,152.3 80,150.6 80.4,149 80.8,147.3 81.3,145.6 81.7,143.9 82.2,142.3 82.6,140.6 83.1,138.9 83.6,137.3 84,135.6 84.5,134 85,132.4 85.5,130.8 86,129.2 86.5,127.6 87,126 87.5,124.4 88,122.9 88.6,121.3 89.1,119.8 89.6,118.3 90.2,116.8 90.7,115.3 91.3,113.8 91.9,112.4 92.4,110.9 93,109.5 93.6,108.1 94.2,106.7 94.7,105.3 95.3,104 95.9,102.6 96.5,101.3 97.2,100 97.8,98.7 98.4,97.4 99,96.2 99.6,94.9 100.3,93.7 100.9,92.5 101.6,91.3 102.2,90.2 102.9,89 103.5,87.9 104.2,86.8 104.9,85.7 105.5,84.6 106.2,83.6 106.9,82.5 107.6,81.5 108.3,80.5 109,79.5 109.7,78.5 110.4,77.6 111.1,76.6 111.8,75.7 112.5,74.8 113.3,73.9 114,73.1 114.7,72.2 115.5,71.4 116.2,70.6 117,69.8 117.7,69 118.5,68.3 119.2,67.5 120,66.8 120.8,66.1 121.6,65.4 122.3,64.7 123.1,64.1 123.9,63.4 124.7,62.8 125.5,62.2 126.3,61.6 127.1,61 127.9,60.4 128.7,59.9 129.6,59.3 130.4,58.8 131.2,58.3 132,57.8 132.9,57.4 133.7,56.9 134.6,56.5 135.4,56 136.3,55.6 137.1,55.2 138,54.9 138.8,54.5 139.7,54.1 140.6,53.8 141.5,53.5 142.3,53.2 143.2,52.9 144.1,52.6 145,52.3 145.9,52 146.8,51.8 147.7,51.6 148.6,51.4 149.5,51.1 150.5,51 151.4,50.8 152.3,50.6 153.2,50.5 154.2,50.3 155.1,50.2 156,50.1 157,50 157.9,49.9 158.9,49.8 159.9,49.7 160.8,49.7 161.8,49.6 162.7,49.6 163.7,49.6 164.7,49.6 165.7,49.6 166.7,49.6 167.6,49.6 168.6,49.6 169.6,49.7 170.6,49.7 171.6,49.8 172.6,49.9 173.6,50 174.7,50.1 175.7,50.2 176.7,50.3 177.7,50.4 178.7,50.6 179.8,50.7 180.8,50.9 181.8,51 182.9,51.2 183.9,51.4 185,51.6 186,51.8 187.1,52 188.2,52.3 189.2,52.5 190.3,52.8 191.4,53 192.4,53.3 193.5,53.5 194.6,53.8 195.7,54.1 196.8,54.4 197.9,54.7 199,55 200.1,55.4 201.2,55.7 202.3,56.1 203.4,56.4 204.5,56.8 205.6,57.1 206.7,57.5 207.8,57.9 209,58.3 210.1,58.7 211.2,59.1 212.4,59.5 213.5,59.9 214.7,60.4 215.8,60.8 217,61.3 218.1,61.7 219.3,62.2 220.4,62.7 221.6,63.1 222.8,63.6 223.9,64.1 225.1,64.6 226.3,65.1 227.5,65.6 228.7,66.2 229.8,66.7 231,67.2 232.2,67.8 233.4,68.3 234.6,68.9 235.8,69.4 237,70 238.2,70.6 239.5,71.2 240.7,71.8 241.9,72.4 243.1,73 244.4,73.6 245.6,74.2 246.8,74.8 248.1,75.5 249.3,76.1 250.5,76.7 251.8,77.4 253,78 254.3,78.7 255.5,79.4 256.8,80 258.1,80.7 259.3,81.4 260.6,82.1 261.9,82.8 263.1,83.5 264.4,84.2 265.7,84.9 267,85.7 268.3,86.4 269.6,87.1 270.9,87.9 272.2,88.6 273.5,89.4 274.8,90.1 276.1,90.9 277.4,91.6 278.7,92.4 280,93.2 281.3,94 282.7,94.8 284,95.6 285.3,96.4 286.6,97.2 288,98 289.3,98.8 290.7,99.6 292,100.4 293.3,101.3 294.7,102.1 296,102.9 297.4,103.8 298.8,104.6 300.1,105.5 301.5,106.4 302.9,107.2 304.2,108.1 305.6,109 307,109.9 308.4,110.7 309.7,111.6 311.1,112.5 312.5,113.4 313.9,114.3 315.3,115.3 316.7,116.2 318.1,117.1 319.5,118 320.9,118.9 322.3,119.9 323.7,120.8 325.2,121.8 326.6,122.7 328,123.7 329.4,124.6 330.9,125.6 332.3,126.5 333.7,127.5 335.2,128.5 336.6,129.5 338,130.4 339.5,131.4 340.9,132.4 342.4,133.4 343.8,134.4 345.3,135.4 346.8,136.4 348.2,137.5 349.7,138.5 351.2,139.5 352.6,140.5 354.1,141.6 355.6,142.6 357.1,143.6 358.5,144.7 360,145.7 361.5,146.8 363,147.8 364.5,148.9 366,149.9 367.5,151 369,152.1 370.5,153.2 372,154.2 373.5,155.3 375,156.4 376.6,157.5 378.1,158.6 379.6,159.7 381.1,160.8 382.7,161.9 384.2,163 385.7,164.1 387.3,165.2 388.8,166.4 390.3,167.5 391.9,168.6 393.4,169.8 395,170.9 396.5,172 398.1,173.2 399.6,174.3 401.2,175.5 402.8,176.6 404.3,177.8 405.9,179 407.5,180.1 409.1,181.3 410.6,182.5 412.2,183.6 413.8,184.8 415.4,186 417,187.2 418.6,188.4 420.2,189.6 421.8,190.8 423.4,192 425,193.2 426.6,194.4 428.2,195.6 429.8,196.8 431.4,198 433,199.3 434.6,200.5 436.3,201.7 437.9,203 439.5,204.2 441.1,205.4 442.8,206.7 444.4,207.9 446.1,209.2 447.7,210.4 449.3,211.7 451,212.9 452.6,214.2 454.3,215.5 455.9,216.7 457.6,218 459.3,219.3 460.9,220.6 462.6,221.8 464.3,223.1 465.9,224.4 467.6,225.7 469.3,227 470.9,228.3 472.6,229.6 474.3,230.9 476,232.2 477.7,233.5 479.4,234.8 481.1,236.2 482.8,237.5 484.5,238.8 486.2,240.1 487.9,241.5 489.6,242.8 491.3,244.1 493,245.5 494.7,246.8 496.4,248.2 498.2,249.5 499.9,250.9 501.6,252.2" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="78" y="25.5" font-size="13" fill="#4b4f63" font-weight="700" font-style="italic">P</text><text x="508.6" y="190" font-size="13" fill="#4b4f63" font-weight="700" font-style="italic">x</text></svg><figcaption>figuur</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de afgeleide \(\frac{\mathrm{d}P}{\mathrm{d}x}\) om algebraïsch de waarde van \(x\) te berekenen waarvoor de winst maximaal is. Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ \frac{\mathrm{d}P}{\mathrm{d}x} = \frac{\mathrm{d}T}{\mathrm{d}x} - \frac{\mathrm{d}C}{\mathrm{d}x} \]</p>
<p>\[ \begin{aligned} \frac{\mathrm{d}T}{\mathrm{d}x} &= \frac{(4x + 60) \cdot (x + 1) - (2x^2 + 60x + 50) \cdot 1}{(x + 1)^2} = \frac{4x^2 + 60x + 4x + 60 - 2x^2 - 60x - 50}{x^2 + 2x + 1} \\ &= \frac{2x^2 + 4x + 10}{x^2 + 2x + 1} \end{aligned} \]</p>
<p>\[ \frac{\mathrm{d}C}{\mathrm{d}x} = 3 \]</p>
<p>\[ \frac{\mathrm{d}P}{\mathrm{d}x} = 0 \Leftrightarrow \frac{\mathrm{d}T}{\mathrm{d}x} - \frac{\mathrm{d}C}{\mathrm{d}x} = 0 \Leftrightarrow \frac{2x^2 + 4x + 10}{x^2 + 2x + 1} - 3 = 0 \Leftrightarrow \frac{2x^2 + 4x + 10}{x^2 + 2x + 1} = 3 \]</p>
<p>Dit geeft</p>
<p>\[ \begin{aligned} 2x^2 + 4x + 10 = 3(x^2 + 2x + 1) &\Leftrightarrow 2x^2 + 4x + 10 = 3x^2 + 6x + 3 \Leftrightarrow x^2 + 2x - 7 = 0 \\ &\Leftrightarrow x = \frac{-2 \pm \sqrt{4 + 28}}{2} = \frac{-2 \pm \sqrt{32}}{2} \end{aligned} \]</p>
<p>De enige positieve oplossing is \(x = \frac{-2 + \sqrt{32}}{2} \approx 1{,}8284\).</p>
<p class="alt">Kan ook:</p>
<p>\[ \begin{aligned} P = T - C &= \frac{2x^2 + 60x + 50}{x + 1} - (50 + 3x) = \frac{2x^2 + 60x + 50}{x + 1} - \frac{(50 + 3x)(x + 1)}{x + 1} \\ &= \frac{2x^2 + 60x + 50 - (50x + 3x^2 + 50 + 3x)}{x + 1} = \frac{7x - x^2}{x + 1} \end{aligned} \]</p>
<p>Dit geeft</p>
<p>\[ \frac{\mathrm{d}P}{\mathrm{d}x} = \frac{(7 - 2x) \cdot (x + 1) - (7x - x^2) \cdot 1}{(x + 1)^2} = \frac{7x - 2x^2 + 7 - 2x - 7x + x^2}{(x + 1)^2} = \frac{-x^2 - 2x + 7}{(x + 1)^2} \]</p>
<p>\[ \frac{\mathrm{d}P}{\mathrm{d}x} = 0 \Leftrightarrow x^2 + 2x - 7 = 0 \Leftrightarrow x = \frac{-2 \pm \sqrt{4 + 28}}{2} = \frac{-2 \pm \sqrt{32}}{2} \]</p>
<p>De enige positieve oplossing is \(x = \frac{-2 + \sqrt{32}}{2} \approx 1{,}8284\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Energiedrank',
      intro: String.raw`<p>De energiedrank Blue Cow wordt verkocht in blikjes. Het volume van de energiedrank in deze blikjes is normaal verdeeld met een gemiddelde van \(\mu = 250\) ml en een standaardafwijking van \(\sigma = 2\) ml.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling met de kansen per gebied: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min 1,5 sigma 0,044; het gekleurde gebied tussen mu min 1,5 sigma en mu min sigma; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus sigma 0,341; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023."><polygon points="147.5,230 147.5,174.8 148.3,174 149,173.1 149.8,172.3 150.5,171.4 151.3,170.6 152,169.7 152.8,168.8 153.5,168 154.3,167.1 155,166.2 155.8,165.3 156.5,164.4 157.3,163.5 158,162.6 158.8,161.7 159.5,160.7 160.3,159.8 161,158.9 161.8,157.9 162.5,157 163.3,156 164,155.1 164.8,154.1 165.5,153.1 166.3,152.2 167,151.2 167.8,150.2 168.5,149.2 169.3,148.2 170,147.3 170.8,146.3 171.5,145.3 172.3,144.3 173,143.3 173.8,142.2 174.5,141.2 175.3,140.2 176,139.2 176.8,138.2 177.5,137.2 178.3,136.1 179,135.1 179.8,134.1 180.5,133.1 181.3,132 182,131 182.8,130 183.5,129 184.3,127.9 185,126.9 185,230" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><line x1="110" y1="207" x2="110" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="147.5" y1="174.8" x2="147.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="185" y1="126.9" x2="185" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="222.5" y1="80" x2="222.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="60" x2="260" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="335" y1="126.9" x2="335" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="410" y1="207" x2="410" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="15" y1="230" x2="505" y2="230" stroke="#9aa0b4" stroke-width="1.5"/><polyline points="20,229 21.5,228.9 23,228.8 24.5,228.8 26,228.7 27.5,228.6 29,228.5 30.5,228.4 32,228.3 33.5,228.2 35,228.1 36.5,228 38,227.9 39.5,227.7 41,227.6 42.5,227.5 44,227.3 45.5,227.2 47,227 48.5,226.8 50,226.6 51.5,226.4 53,226.2 54.5,226 56,225.8 57.5,225.6 59,225.3 60.5,225.1 62,224.8 63.5,224.5 65,224.2 66.5,223.9 68,223.6 69.5,223.2 71,222.9 72.5,222.5 74,222.1 75.5,221.8 77,221.3 78.5,220.9 80,220.5 81.5,220 83,219.5 84.5,219 86,218.5 87.5,217.9 89,217.4 90.5,216.8 92,216.2 93.5,215.5 95,214.9 96.5,214.2 98,213.5 99.5,212.8 101,212 102.5,211.3 104,210.5 105.5,209.6 107,208.8 108.5,207.9 110,207 111.5,206.1 113,205.1 114.5,204.1 116,203.1 117.5,202 119,201 120.5,199.9 122,198.7 123.5,197.6 125,196.4 126.5,195.1 128,193.9 129.5,192.6 131,191.3 132.5,189.9 134,188.5 135.5,187.1 137,185.7 138.5,184.2 140,182.7 141.5,181.2 143,179.7 144.5,178.1 146,176.5 147.5,174.8 149,173.1 150.5,171.4 152,169.7 153.5,168 155,166.2 156.5,164.4 158,162.6 159.5,160.7 161,158.9 162.5,157 164,155.1 165.5,153.1 167,151.2 168.5,149.2 170,147.3 171.5,145.3 173,143.3 174.5,141.2 176,139.2 177.5,137.2 179,135.1 180.5,133.1 182,131 183.5,129 185,126.9 186.5,124.8 188,122.8 189.5,120.7 191,118.7 192.5,116.6 194,114.6 195.5,112.6 197,110.5 198.5,108.5 200,106.6 201.5,104.6 203,102.6 204.5,100.7 206,98.8 207.5,96.9 209,95.1 210.5,93.3 212,91.5 213.5,89.7 215,88 216.5,86.3 218,84.7 219.5,83.1 221,81.5 222.5,80 224,78.5 225.5,77.1 227,75.7 228.5,74.4 230,73.1 231.5,71.8 233,70.7 234.5,69.5 236,68.5 237.5,67.5 239,66.5 240.5,65.6 242,64.8 243.5,64.1 245,63.4 246.5,62.7 248,62.2 249.5,61.7 251,61.2 252.5,60.8 254,60.5 255.5,60.3 257,60.1 258.5,60 260,60 261.5,60 263,60.1 264.5,60.3 266,60.5 267.5,60.8 269,61.2 270.5,61.7 272,62.2 273.5,62.7 275,63.4 276.5,64.1 278,64.8 279.5,65.6 281,66.5 282.5,67.5 284,68.5 285.5,69.5 287,70.7 288.5,71.8 290,73.1 291.5,74.4 293,75.7 294.5,77.1 296,78.5 297.5,80 299,81.5 300.5,83.1 302,84.7 303.5,86.3 305,88 306.5,89.7 308,91.5 309.5,93.3 311,95.1 312.5,96.9 314,98.8 315.5,100.7 317,102.6 318.5,104.6 320,106.6 321.5,108.5 323,110.5 324.5,112.6 326,114.6 327.5,116.6 329,118.7 330.5,120.7 332,122.8 333.5,124.8 335,126.9 336.5,129 338,131 339.5,133.1 341,135.1 342.5,137.2 344,139.2 345.5,141.2 347,143.3 348.5,145.3 350,147.3 351.5,149.2 353,151.2 354.5,153.1 356,155.1 357.5,157 359,158.9 360.5,160.7 362,162.6 363.5,164.4 365,166.2 366.5,168 368,169.7 369.5,171.4 371,173.1 372.5,174.8 374,176.5 375.5,178.1 377,179.7 378.5,181.2 380,182.7 381.5,184.2 383,185.7 384.5,187.1 386,188.5 387.5,189.9 389,191.3 390.5,192.6 392,193.9 393.5,195.1 395,196.4 396.5,197.6 398,198.7 399.5,199.9 401,201 402.5,202 404,203.1 405.5,204.1 407,205.1 408.5,206.1 410,207 411.5,207.9 413,208.8 414.5,209.6 416,210.5 417.5,211.3 419,212 420.5,212.8 422,213.5 423.5,214.2 425,214.9 426.5,215.5 428,216.2 429.5,216.8 431,217.4 432.5,217.9 434,218.5 435.5,219 437,219.5 438.5,220 440,220.5 441.5,220.9 443,221.3 444.5,221.8 446,222.1 447.5,222.5 449,222.9 450.5,223.2 452,223.6 453.5,223.9 455,224.2 456.5,224.5 458,224.8 459.5,225.1 461,225.3 462.5,225.6 464,225.8 465.5,226 467,226.2 468.5,226.4 470,226.6 471.5,226.8 473,227 474.5,227.2 476,227.3 477.5,227.5 479,227.6 480.5,227.7 482,227.9 483.5,228 485,228.1 486.5,228.2 488,228.3 489.5,228.4 491,228.5 492.5,228.6 494,228.7 495.5,228.8 497,228.8 498.5,228.9 500,229" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="65" y="220" font-size="13" fill="#4b4f63" text-anchor="middle">0,023</text><text x="128.8" y="224" font-size="13" fill="#4b4f63" text-anchor="middle">0,044</text><text x="203.8" y="200" font-size="13" fill="#4b4f63" text-anchor="middle">0,150</text><text x="241.3" y="180" font-size="13" fill="#4b4f63" text-anchor="middle">0,191</text><text x="297.5" y="180" font-size="13" fill="#4b4f63" text-anchor="middle">0,341</text><text x="372.5" y="215" font-size="13" fill="#4b4f63" text-anchor="middle">0,136</text><text x="455" y="220" font-size="13" fill="#4b4f63" text-anchor="middle">0,023</text><text x="110" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 2σ</text><text x="185" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − σ</text><text x="260" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ</text><text x="335" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + σ</text><text x="410" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + 2σ</text><text x="147.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 1½σ</text><text x="222.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − ½σ</text></svg><figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma < X < \mu - \sigma\right) = 0{,}092\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze blikjes te berekenen dat tussen 247 ml en 253 ml energiedrank bevat.</p>`,
          uitwerking: String.raw`<p>\[ 247 = 250 - 3 = \mu - 1\tfrac{1}{2}\sigma; \quad 253 = 250 + 3 = \mu + 1\tfrac{1}{2}\sigma \]</p>
<p>Tussen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu\) ligt \(0{,}092 + 0{,}150 + 0{,}191 = 0{,}433\) deel van de populatie, dat is 43,3%.</p>
<p class="alt">Kan ook met \(0{,}5 - (0{,}044 + 0{,}023) = 0{,}433\).</p>
<p>Vanwege de symmetrie van de normale verdeling ligt dus ook 43,3% van de populatie tussen \(\mu\) en \(\mu + 1\tfrac{1}{2}\sigma\).</p>
<p>Het percentage van de populatie tussen de grenzen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\) is zodoende \(2 \times 43{,}3 = 86{,}6\).</p>
<p class="alt">Kan ook:</p>
<p>\[ 247 = 250 - 3 = \mu - 1\tfrac{1}{2}\sigma; \quad 253 = 250 + 3 = \mu + 1\tfrac{1}{2}\sigma \]</p>
<p>Volgens de figuur ligt \(0{,}092\) deel van de populatie tussen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu - \sigma\).</p>
<p>Vanwege de symmetrie ligt dus ook \(0{,}092\) deel van de populatie tussen \(\mu + \sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\).</p>
<p>Het deel van de populatie tussen de grenzen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\) is zodoende</p>
<p>\[ 0{,}092 + 0{,}150 + 0{,}191 + 0{,}341 + 0{,}092 = 0{,}866 \quad (= 2 \times (0{,}341 + 0{,}092)) \]</p>
<p>Dit is 86,6% van de populatie.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Bert koopt zes van deze blikjes.</p>`,
          tekst: String.raw`<p>Bereken de kans dat precies drie van deze blikjes minder dan 250 ml energiedrank bevatten.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal blikjes met een inhoud van minder dan 250 ml, is binomiaal verdeeld met \(n = 6\) en \(p\) = deel van de populatie kleiner dan \(\mu\) = 0,5.</p>
<p>\[ P(X = 3) = \binom{6}{3} \cdot 0{,}5^3 \cdot 0{,}5^3 = 20 \cdot 0{,}015625 = 0{,}3125 \]</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>De fabrikant van de Blue Cow energiedrank stelt dat deze blikjes 75 mg cafeïne per blikje bevatten. Een consumentenorganisatie beweert echter dat deze blikjes meer dan 75 mg cafeïne per blikje bevatten. Om dit te toetsen, wordt het gewicht van de cafeïne in 16 blikjes gemeten. In deze toetsingsprocedure wordt aangenomen dat het gewicht van de cafeïne in de Blue Cow blikjes normaal verdeeld is met een standaardafwijking van \(\sigma = 1{,}1\) mg.<br>De onbetrouwbaarheidsdrempel van deze toetsingsprocedure is \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\[ H_0\colon\ \mu = 75; \quad H_1\colon\ \mu > 75 \]</p>`,
        },
        {
          deel: 'd',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als het gemiddelde gewicht van de cafeïne in deze 16 blikjes 75,5 mg is?<br>Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 75\) en \(\sigma_G = \frac{1{,}1}{\sqrt{16}} = 0{,}275\).</p>
<p>Bij deze rechtszijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de grenswaarde van het kritieke gebied</p>
<p>\[ g_r = \mu_G + 1{,}645\sigma_G = 75 + 1{,}645 \cdot 0{,}275 \approx 75{,}45 \]</p>
<p>De steekproefuitkomst 75,5 is groter dan deze grenswaarde.<br>De nulhypothese wordt daarom verworpen.</p>
<p class="alt">Kan ook:</p>
<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 75\) en \(\sigma_G = \frac{1{,}1}{\sqrt{16}} = 0{,}275\).</p>
<p>De steekproefuitkomst 75,5 ligt 0,5 mg boven \(\mu_G\), dat is \(\frac{0{,}5}{0{,}275}\sigma_G \approx 1{,}82\sigma_G\).</p>
<p>Bij een rechtszijdige toets met \(\alpha = 0{,}05\) wordt de nulhypothese verworpen als de steekproefuitkomst meer dan \(1{,}645\sigma_G\) van \(\mu_G\) ligt en dat is hier het geval.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Extra inkomsten voor het buurthuis',
      intro: String.raw`<figure class="tfig"><svg viewBox="0 0 200 185" style="max-width:220px" role="img" aria-label="Viervlaksdobbelsteen: op elk zijvlak staan drie getallen; de uitkomst is het getal dat bovenaan staat, hier 4."><polygon points="100,14 22,150 112,172" fill="#c7d7fb" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><polygon points="100,14 112,172 182,128" fill="#c7d7fb" fill-opacity="0.5" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="86.5" y="79.2" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">4</text><text x="56.4" y="131.7" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">3</text><text x="91.1" y="140.1" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">1</text><text x="119.2" y="74.7" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">4</text><text x="123.9" y="135.6" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">1</text><text x="150.9" y="118.7" font-size="16" font-weight="700" fill="#4b4f63" text-anchor="middle">2</text></svg><figcaption>viervlaksdobbelsteen (uitkomst 4)</figcaption></figure>
<p>Om geld in te zamelen voor de activiteiten van het buurthuis wordt een spel gespeeld met een viervlaksdobbelsteen. Met zo'n dobbelsteen zijn de uitkomsten 1, 2, 3 en 4 even waarschijnlijk (zie de afbeelding - de uitkomst is het getal dat bovenaan staat).</p>
<p>Deelnemers betalen 5 euro om mee te spelen.<br>Vervolgens gooien ze vier keer met de viervlaksdobbelsteen.<br>Ze winnen een prijs als ze een van de volgende resultaten behalen:</p>
<ul><li><i>Grand Slam:</i> alle vier de worpen hebben dezelfde uitkomst</li><li><i>Twee Paren:</i> bijvoorbeeld 1122 en 3434</li></ul>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>De kans dat een deelnemer een Grand Slam behaalt is ongeveer 0,016.</p>`,
          tekst: String.raw`<p>Toon dit aan door de exacte waarde van deze kans te berekenen.</p>`,
          uitwerking: String.raw`<p>\[ P(1111) = \frac{1}{4} \cdot \frac{1}{4} \cdot \frac{1}{4} \cdot \frac{1}{4} \]</p>
<p>\(P(2222)\), \(P(3333)\) en \(P(4444)\) zijn even groot, dus</p>
<p>\[ P(\text{Grand Slam}) = 4 \cdot \left(\frac{1}{4}\right)^4 = \left(\frac{1}{4}\right)^3 = \frac{1}{64} = 0{,}015625 \]</p>
<p class="alt">Kan ook:</p>
<p>De eerste dobbelsteen kan elke uitkomst hebben, de tweede, derde en vierde dobbelsteen moeten dezelfde uitkomst hebben als de eerste, dus</p>
<p>\[ P(\text{Grand Slam}) = 1 \cdot \frac{1}{4} \cdot \frac{1}{4} \cdot \frac{1}{4} = \left(\frac{1}{4}\right)^3 = \frac{1}{64} = 0{,}015625 \]</p>
<p class="alt">Kan ook:</p>
<p>Er zijn \(4^4 = 256\) mogelijke uitkomsten voor het vier keer werpen met deze dobbelsteen.<br>Van deze 256 mogelijke uitkomsten zijn er 4 gunstig, namelijk 1111, 2222, 3333 en 4444, dus</p>
<p>\[ P(\text{Grand Slam}) = \frac{4}{256} = \frac{1}{64} = 0{,}015625 \]</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De kans dat een deelnemer geen prijs wint is ongeveer 0,884.</p>`,
          tekst: String.raw`<p>Bereken deze kans afgerond op 5 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ P(\text{geen prijs}) = 1 - \big(P(\text{Grand Slam}) + P(\text{Twee Paren})\big) \]</p>
<p>\[ P(\text{2 keer een 1 en twee keer een 2}) = \binom{4}{2} \cdot \left(\frac{1}{4}\right)^2 \cdot \left(\frac{1}{4}\right)^2 \]</p>
<p>Er zijn \(\binom{4}{2} = 6\) combinaties van twee getallen uit totaal vier getallen.</p>
<p>Dit geeft</p>
<p>\[ P(\text{Twee Paren}) = 6 \cdot \binom{4}{2} \cdot \left(\frac{1}{4}\right)^2 \cdot \left(\frac{1}{4}\right)^2 = 6 \cdot 6 \cdot \left(\frac{1}{4}\right)^4 = \frac{36}{256} = \frac{9}{64} \]</p>
<p>en</p>
<p>\[ P(\text{geen prijs}) = 1 - \left(\frac{1}{64} + \frac{9}{64}\right) = 1 - \frac{10}{64} = \frac{54}{64} = 0{,}84375 \]</p>
<p class="alt">Kan ook (voor het berekenen van \(P(\text{Twee Paren})\)):</p>
<p>Er zijn \(4^4 = 256\) mogelijke uitkomsten voor het vier keer werpen met deze dobbelsteen.<br>Er zijn \(\binom{4}{2} = 6\) combinaties van twee getallen uit vier getallen.<br>Voor ieder van deze 6 combinaties zijn er \(\binom{4}{2} = 6\) volgordes waarin deze geworpen kan worden.<br>Er zijn dus \(6 \cdot 6 = 36\) gunstige uitkomsten voor <i>Twee Paren</i>.</p>
<p>Dit geeft</p>
<p>\[ P(\text{Twee Paren}) = \frac{36}{256} = \frac{9}{64} \]</p>
<p><i>Let op: in de opgave staat 'ongeveer 0,884', maar de exacte kans \(0{,}84375\) is afgerond \(0{,}844\). Het getal in de opgave is waarschijnlijk een tikfout.</i></p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De prijs voor een <i>Grand Slam</i> is 100 euro.<br>De prijs voor <i>Twee Paren</i> is 10 euro.<br>Deze prijzen worden door het buurthuis uitbetaald aan de winnende deelnemers.<br>Zoals hierboven aangegeven moeten deelnemers 5 euro betalen voor iedere keer dat zij aan het spel meedoen.</p>`,
          tekst: String.raw`<p>Bereken de verwachte winst per spel voor het buurthuis.<br>Rond uw antwoord af op twee cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p><i>Met gebruik van de berekeningen in vraag a en b:</i></p>
<p>De verwachte uitbetaling per spel is</p>
<p>\[ 100 \cdot P(\text{Grand Slam}) + 10 \cdot P(\text{Twee Paren}) = 100 \cdot \frac{1}{64} + 10 \cdot \frac{9}{64} = \frac{190}{64} \approx 2{,}97 \text{ euro} \]</p>
<p>De verwachte winst per spel is dus (afgerond) \(5{,}00 - 2{,}97 = 2{,}03\) euro.</p>
<p class="alt">Kan ook:</p>
<p>De winst voor het buurthuis is 5 euro bij geen prijs, is \(5 - 10 = -5\) euro bij <i>Twee Paren</i> en is \(5 - 100 = -95\) euro bij <i>Grand Slam</i> (verlies = negatieve winst).<br>De verwachte winst per spel voor het buurthuis is dus</p>
<p>\[ 5 \cdot \frac{54}{64} - 5 \cdot \frac{9}{64} - 95 \cdot \frac{1}{64} = \frac{130}{64} \approx 2{,}03 \text{ euro} \]</p>
<p><i>Uitwerking met gebruik van de bij vraag a en b gegeven kansen:</i></p>
<p>De verwachte uitbetaling per spel is \(100 \cdot P(\text{Grand Slam}) + 10 \cdot P(\text{Twee Paren})\).</p>
<p>\[ P(\text{Twee Paren}) = 1 - \big(P(\text{Grand Slam}) + P(\text{geen prijs})\big) = 1 - (0{,}016 + 0{,}884) = 0{,}100 \]</p>
<p>De verwachte uitbetaling per spel is zodoende \(100 \cdot 0{,}016 + 10 \cdot 0{,}100 = 2{,}60\) euro.<br>De verwachte winst per spel is dan \(5{,}00 - 2{,}60 = 2{,}40\) euro.</p>
<p class="alt">Kan ook:</p>
<p>De winst voor het buurthuis is 5 euro bij geen prijs, is \(5 - 10 = -5\) euro bij <i>Twee Paren</i> en is \(5 - 100 = -95\) euro bij <i>Grand Slam</i> (verlies = negatieve winst).</p>
<p>\[ P(\text{Twee Paren}) = 1 - \big(P(\text{Grand Slam}) + P(\text{geen prijs})\big) = 1 - (0{,}016 + 0{,}884) = 0{,}100 \]</p>
<p>De verwachte winst per spel voor het buurthuis is dus</p>
<p>\[ 5 \cdot 0{,}884 - 5 \cdot 0{,}100 - 95 \cdot 0{,}016 = 2{,}40 \text{ euro} \]</p>
<p><i>Let op: het verschil tussen 2,03 en 2,40 euro komt doordat de gegeven kans 0,884 niet klopt (de exacte kans op geen prijs is 0,84375). Met de exacte kansen is het antwoord 2,03 euro.</i></p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Verkeer naar een pretpark',
      intro: String.raw`<p>Op een zonnige dag varieert de verkeersintensiteit op de weg naar een pretpark gedurende de dag. Tussen 6.00 uur en 22.00 uur kan de relatie tussen \(I\), de verkeersintensiteit op een bepaald punt op deze weg, uitgedrukt in het aantal auto's per uur dat dit punt passeert (in beide richtingen), en \(t\), de tijd in uren sinds middernacht, worden benaderd door een formule van de vorm</p>
<p>\[ I = a + b\sin\big(c(t - d)\big) \]</p>
<p>In de figuur hieronder ziet u de grafiek die bij deze formule hoort.</p>
<figure class="tfig"><svg viewBox="0 0 540 310" role="img" aria-label="Grafiek van I tegen t van t = 6 tot t = 22: minimum 500 bij t = 6, 14 en 22, maximum 3000 bij t = 10 en t = 18."><defs><marker id="t24pijl5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9aa0b4"/></marker></defs><line x1="69" y1="275" x2="69" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="88" y1="275" x2="88" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="107" y1="275" x2="107" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="126" y1="275" x2="126" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="145" y1="275" x2="145" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="164" y1="275" x2="164" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="183" y1="275" x2="183" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="202" y1="275" x2="202" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="221" y1="275" x2="221" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="240" y1="275" x2="240" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="259" y1="275" x2="259" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="278" y1="275" x2="278" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="297" y1="275" x2="297" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="316" y1="275" x2="316" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="335" y1="275" x2="335" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="354" y1="275" x2="354" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="373" y1="275" x2="373" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="392" y1="275" x2="392" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="411" y1="275" x2="411" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="430" y1="275" x2="430" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="449" y1="275" x2="449" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="468" y1="275" x2="468" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="487" y1="275" x2="487" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="506" y1="275" x2="506" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="525" y1="275" x2="525" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="257" x2="525" y2="257" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="239" x2="525" y2="239" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="221" x2="525" y2="221" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="203" x2="525" y2="203" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="185" x2="525" y2="185" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="167" x2="525" y2="167" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="149" x2="525" y2="149" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="131" x2="525" y2="131" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="113" x2="525" y2="113" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="95" x2="525" y2="95" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="77" x2="525" y2="77" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="59" x2="525" y2="59" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="41" x2="525" y2="41" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="275" x2="536.4" y2="275" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t24pijl5)"/><line x1="50" y1="275" x2="50" y2="24.4" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t24pijl5)"/><text x="69" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">1</text><text x="88" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">2</text><text x="107" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">3</text><text x="126" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">4</text><text x="145" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">5</text><text x="164" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">6</text><text x="183" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">7</text><text x="202" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">8</text><text x="221" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">9</text><text x="240" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">10</text><text x="259" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">11</text><text x="278" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">12</text><text x="297" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">13</text><text x="316" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">14</text><text x="335" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">15</text><text x="354" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">16</text><text x="373" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">17</text><text x="392" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">18</text><text x="411" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">19</text><text x="430" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">20</text><text x="449" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">21</text><text x="468" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">22</text><text x="487" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">23</text><text x="506" y="293" font-size="13" fill="#4b4f63" text-anchor="middle">24</text><text x="42" y="293" font-size="13" fill="#4b4f63" text-anchor="end">0</text><text x="44" y="243" font-size="13" fill="#4b4f63" text-anchor="end">500</text><text x="44" y="207" font-size="13" fill="#4b4f63" text-anchor="end">1000</text><text x="44" y="171" font-size="13" fill="#4b4f63" text-anchor="end">1500</text><text x="44" y="135" font-size="13" fill="#4b4f63" text-anchor="end">2000</text><text x="44" y="99" font-size="13" fill="#4b4f63" text-anchor="end">2500</text><text x="44" y="63" font-size="13" fill="#4b4f63" text-anchor="end">3000</text><polyline points="164,239 165,238.9 165.9,238.7 166.9,238.4 167.8,237.9 168.8,237.3 169.7,236.5 170.6,235.6 171.6,234.6 172.6,233.4 173.5,232.1 174.5,230.7 175.4,229.2 176.4,227.5 177.3,225.7 178.3,223.8 179.2,221.8 180.2,219.7 181.1,217.4 182.1,215.1 183,212.6 184,210.1 184.9,207.5 185.9,204.7 186.8,201.9 187.8,199 188.7,196 189.7,193 190.6,189.9 191.6,186.7 192.5,183.4 193.5,180.2 194.4,176.8 195.4,173.4 196.3,170 197.3,166.6 198.2,163.1 199.2,159.6 200.1,156.1 201.1,152.5 202,149 203,145.5 203.9,141.9 204.9,138.4 205.8,134.9 206.8,131.4 207.7,128 208.7,124.6 209.6,121.2 210.6,117.8 211.5,114.6 212.5,111.3 213.4,108.1 214.4,105 215.3,102 216.3,99 217.2,96.1 218.2,93.3 219.1,90.5 220.1,87.9 221,85.4 222,82.9 222.9,80.6 223.9,78.3 224.8,76.2 225.8,74.2 226.7,72.3 227.7,70.5 228.6,68.8 229.6,67.3 230.5,65.9 231.5,64.6 232.4,63.4 233.4,62.4 234.3,61.5 235.3,60.7 236.2,60.1 237.2,59.6 238.1,59.3 239.1,59.1 240,59 241,59.1 241.9,59.3 242.9,59.6 243.8,60.1 244.8,60.7 245.7,61.5 246.7,62.4 247.6,63.4 248.6,64.6 249.5,65.9 250.5,67.3 251.4,68.8 252.4,70.5 253.3,72.3 254.3,74.2 255.2,76.2 256.2,78.3 257.1,80.6 258,82.9 259,85.4 260,87.9 260.9,90.5 261.9,93.3 262.8,96.1 263.8,99 264.7,102 265.7,105 266.6,108.1 267.5,111.3 268.5,114.6 269.5,117.8 270.4,121.2 271.4,124.6 272.3,128 273.3,131.4 274.2,134.9 275.2,138.4 276.1,141.9 277,145.5 278,149 279,152.5 279.9,156.1 280.9,159.6 281.8,163.1 282.8,166.6 283.7,170 284.7,173.4 285.6,176.8 286.5,180.2 287.5,183.4 288.5,186.7 289.4,189.9 290.4,193 291.3,196 292.3,199 293.2,201.9 294.2,204.7 295.1,207.5 296,210.1 297,212.6 298,215.1 298.9,217.4 299.9,219.7 300.8,221.8 301.8,223.8 302.7,225.7 303.7,227.5 304.6,229.2 305.5,230.7 306.5,232.1 307.5,233.4 308.4,234.6 309.4,235.6 310.3,236.5 311.3,237.3 312.2,237.9 313.2,238.4 314.1,238.7 315.1,238.9 316,239 317,238.9 317.9,238.7 318.9,238.4 319.8,237.9 320.8,237.3 321.7,236.5 322.7,235.6 323.6,234.6 324.6,233.4 325.5,232.1 326.5,230.7 327.4,229.2 328.4,227.5 329.3,225.7 330.3,223.8 331.2,221.8 332.2,219.7 333.1,217.4 334.1,215.1 335,212.6 336,210.1 336.9,207.5 337.9,204.7 338.8,201.9 339.8,199 340.7,196 341.7,193 342.6,189.9 343.6,186.7 344.5,183.4 345.5,180.2 346.4,176.8 347.4,173.4 348.3,170 349.3,166.6 350.2,163.1 351.2,159.6 352.1,156.1 353.1,152.5 354,149 355,145.5 355.9,141.9 356.8,138.4 357.8,134.9 358.8,131.4 359.7,128 360.7,124.6 361.6,121.2 362.6,117.8 363.5,114.6 364.5,111.3 365.4,108.1 366.3,105 367.3,102 368.3,99 369.2,96.1 370.2,93.3 371.1,90.5 372.1,87.9 373,85.4 374,82.9 374.9,80.6 375.8,78.3 376.8,76.2 377.8,74.2 378.7,72.3 379.7,70.5 380.6,68.8 381.6,67.3 382.5,65.9 383.5,64.6 384.4,63.4 385.3,62.4 386.3,61.5 387.3,60.7 388.2,60.1 389.2,59.6 390.1,59.3 391.1,59.1 392,59 393,59.1 393.9,59.3 394.8,59.6 395.8,60.1 396.8,60.7 397.7,61.5 398.7,62.4 399.6,63.4 400.6,64.6 401.5,65.9 402.5,67.3 403.4,68.8 404.3,70.5 405.3,72.3 406.3,74.2 407.2,76.2 408.2,78.3 409.1,80.6 410.1,82.9 411,85.4 412,87.9 412.9,90.5 413.9,93.3 414.8,96.1 415.8,99 416.7,102 417.7,105 418.6,108.1 419.6,111.3 420.5,114.6 421.5,117.8 422.4,121.2 423.4,124.6 424.3,128 425.3,131.4 426.2,134.9 427.2,138.4 428.1,141.9 429.1,145.5 430,149 431,152.5 431.9,156.1 432.9,159.6 433.8,163.1 434.8,166.6 435.7,170 436.7,173.4 437.6,176.8 438.6,180.2 439.5,183.4 440.5,186.7 441.4,189.9 442.4,193 443.3,196 444.3,199 445.2,201.9 446.2,204.7 447.1,207.5 448.1,210.1 449,212.6 450,215.1 450.9,217.4 451.9,219.7 452.8,221.8 453.8,223.8 454.7,225.7 455.7,227.5 456.6,229.2 457.6,230.7 458.5,232.1 459.5,233.4 460.4,234.6 461.4,235.6 462.3,236.5 463.3,237.3 464.2,237.9 465.2,238.4 466.1,238.7 467.1,238.9 468,239" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="58" y="32.4" font-size="13" fill="#4b4f63" font-weight="700" font-style="italic">I</text><text x="532.4" y="267" font-size="13" fill="#4b4f63" font-weight="700" font-style="italic">t</text></svg><figcaption>figuur</figcaption></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bepaal waarden voor \(a\), \(b\), \(c\) en \(d\) in de formule die passen bij de grafiek in deze figuur.</p>`,
          uitwerking: String.raw`<p>Het minimum is 500, het maximum is 3000.</p>
<p>Dit geeft</p>
<p>\[ a = \text{evenwichtsstand} = \frac{\text{minimum} + \text{maximum}}{2} = \frac{500 + 3000}{2} = 1750 \]</p>
<p>en</p>
<p>\[ b = \text{maximum} - \text{evenwichtsstand} = 3000 - 1750 = 1250 \]</p>
<p class="alt">Kan ook met: \(b = \text{evenwichtsstand} - \text{minimum}\) en \(b = \frac{\text{maximum} - \text{minimum}}{2}\).</p>
<p>De periode is de afstand tussen twee opeenvolgende minima, of de afstand tussen de maxima.<br>Dat is \(14 - 6 = 22 - 14 = 18 - 10 = 8\) uur.</p>
<p>Dit geeft</p>
<p>\[ c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{8} = \frac{1}{4}\pi \quad (\approx 0{,}7854) \]</p>
<p>De grafiek gaat op \(t = 8\) stijgend door de evenwichtsstand \(I = 1750\) (dit is halverwege het minimum bij \(t = 6\) en het maximum bij \(t = 10\)).<br>Dit geeft \(d = 8\).</p>
<p><i>Omdat de periode 8 is, zijn \(d = 0\) en \(d = 16\) ook correct.</i></p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Om 6 minuten over 9, dat is op \(t = 9{,}1\), is de verkeersintensiteit volgens de formule \(I = 2700\).</p>`,
          tekst: String.raw`<p>Bereken gedurende hoeveel <u>minuten</u> de verkeersintensiteit volgens de formule hoger is dan 2700 tussen 6.00 uur en 22.00 uur op deze dag.</p>`,
          uitwerking: String.raw`<p>6 minuten na 9 uur is 54 minuten voor het maximum op \(t = 10\).<br>54 minuten na dit maximum daalt de verkeersintensiteit weer tot onder 2700.<br>De verkeersintensiteit is ook van 54 minuten voor tot 54 minuten na het tweede maximum hoger dan 2700.</p>
<p>Het aantal minuten dat de verkeersintensiteit hoger is dan 2700 is dus \(2 \times (54 + 54) = 216\).</p>
<p class="alt">Kan ook met het oplossen van de ongelijkheid \(I > 2700\) (geen vwo wiskunde A leerstof, maar kan wel bekend zijn, bijvoorbeeld uit wiskunde B):</p>
<p>\[ \begin{aligned} I = 2700 &\Leftrightarrow 1750 + 1250\sin\left(\tfrac{1}{4}\pi(t - 8)\right) = 2700 \Leftrightarrow 1250\sin\left(\tfrac{1}{4}\pi(t - 8)\right) = 950 \\ &\Leftrightarrow \sin\left(\tfrac{1}{4}\pi(t - 8)\right) = \frac{950}{1250} = 0{,}76 \end{aligned} \]</p>
<p>\(\sin^{-1}(0{,}76) \approx 0{,}8633\), dus volgt</p>
<p>\[ \tfrac{1}{4}\pi(t - 8) \approx 0{,}8633 + k \cdot 2\pi \ \vee\ \tfrac{1}{4}\pi(t - 8) \approx \pi - 0{,}8633 + k \cdot 2\pi \]</p>
<p>Dit geeft</p>
<p>\[ t \approx \frac{4}{\pi} \cdot 0{,}8633 + 8 + k \cdot 8 \approx 9{,}1 + k \cdot 8 \ \vee\ t \approx 4 - \frac{4}{\pi} \cdot 0{,}8633 + 8 + k \cdot 8 \approx 10{,}9 + k \cdot 8 \]</p>
<p>De verkeersintensiteit is hoger dan 2700 tussen \(t = 9{,}1\) en \(t = 10{,}9\) en tussen \(t = 17{,}1\) en \(t = 18{,}9\).<br>Dat is \(2 \times 1{,}8\) uur \(= 2 \times 1{,}8 \times 60 = 216\) minuten.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Gras op een vulkanisch eiland',
      intro: String.raw`<p>Na een vulkaanuitbarsting midden in de oceaan ontstaat er soms een nieuw eiland. Al snel groeien er planten en grassen op zo'n eiland, gevolgd door vogels en andere dieren die zich voeden met deze planten en grassen. In deze vraag bekijken we een eiland waar op een bepaald tijdstip \((t = 0)\) 5% van het eiland bedekt is met een bepaalde grassoort. Twee jaar later is 20% van dit eiland bedekt met deze grassoort.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (in jaren) waarop 50% van het eiland bedekt is met deze grassoort als dit percentage exponentieel blijft groeien.<br>Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 2 jaar is \(\frac{20}{5} = 4\), dus de groeifactor over 1 jaar is \(4^{\frac{1}{2}} = 2\).</p>
<p>De groeiformule is zodoende \(P = 5 \cdot 2^t\).</p>
<p>\[ 5 \cdot 2^t = 50 \Leftrightarrow 2^t = 10 \Leftrightarrow t = {}^{2}\!\log(10) \approx 3{,}3219 \]</p>
<p class="alt">Kan ook:</p>
<p>De groeifactor over 2 jaar is \(\frac{20}{5} = 4\).<br>De groeiformule met 2 jaar als tijdseenheid is zodoende \(P = 5 \cdot 4^t\).</p>
<p>\[ 5 \cdot 4^t = 50 \Leftrightarrow 4^t = 10 \Leftrightarrow t = {}^{4}\!\log(10) \approx 1{,}66096 \]</p>
<p>Het tijdstip in jaren is dus \(2 \times 1{,}66096 \approx 3{,}3219\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>Een meer realistisch model houdt er rekening mee dat deze grassoort gegeten wordt door dieren en dat deze verdrongen wordt door andere planten. Volgens dit model wordt het percentage van het eiland dat bedekt wordt door deze grassoort gegeven door</p>
<p>\[ P = 5 \cdot \mathrm{e}^{t - 0{,}125t^2} \]</p>
<p>met \(t\) in jaren.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de maximale waarde van \(P\).<br>Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ \frac{\mathrm{d}P}{\mathrm{d}t} = 5 \cdot \mathrm{e}^{t - 0{,}125t^2} \cdot \left[t - 0{,}125t^2\right]' = 5 \cdot \mathrm{e}^{t - 0{,}125t^2} \cdot (1 - 0{,}125 \cdot 2t) = 5 \cdot \mathrm{e}^{t - 0{,}125t^2} \cdot (1 - 0{,}25t) \]</p>
<p>\[ \frac{\mathrm{d}P}{\mathrm{d}t} = 0 \Leftrightarrow 1 - 0{,}25t = 0 \Leftrightarrow 0{,}25t = 1 \Leftrightarrow t = 4 \]</p>
<p>\(t = 4\) geeft</p>
<p>\[ P = 5 \cdot \mathrm{e}^{4 - 0{,}125 \cdot 16} = 5 \cdot \mathrm{e}^{4 - 2} = 5 \cdot \mathrm{e}^2 \approx 36{,}9453 \]</p>`,
        },
      ],
    },
  ],
};
