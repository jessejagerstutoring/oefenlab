/* Voorbeeldtentamen Wiskunde A, 17 april 2026. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T23 = {
  nr: 23,
  datum: '17 april 2026',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 14, 3: 15, 4: 13, 5: 14, 6: 8 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 7,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^4 - 10x^3 + 28x^2 - 64\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale waarde van \(f(x)\).</p>`,
          uitwerking: String.raw`<p>\[ \begin{aligned}
f'(x) &= 4x^3 - 30x^2 + 56x \\
f'(x) = 0 &\Leftrightarrow x(4x^2 - 30x + 56) = 0 \Leftrightarrow x = 0 \vee 4x^2 - 30x + 56 = 0
\end{aligned} \]</p>
<p>\[ 4x^2 - 30x + 56 = 0 \Leftrightarrow x = \frac{30 \pm \sqrt{30^2 - 4 \cdot 4 \cdot 56}}{2 \cdot 4} = \frac{30 \pm \sqrt{4}}{8} = \frac{30 \pm 2}{8} \Leftrightarrow x = \frac{32}{8} = 4 \vee x = \frac{28}{8} = 3\tfrac{1}{2} \]</p>
<p>\[ \begin{aligned}
f(0) &= -64 \\
f\left(3\tfrac{1}{2}\right) &= \left(3\tfrac{1}{2}\right)^4 - 10 \cdot \left(3\tfrac{1}{2}\right)^3 + 28 \cdot \left(3\tfrac{1}{2}\right)^2 - 64 = \tfrac{5}{16} = 0{,}3125 \\
f(4) &= 4^4 - 10 \cdot 4^3 + 28 \cdot 4^2 - 64 = 0
\end{aligned} \]</p>
<p>De minimumwaarde van \(f(x)\) is dus \(f(0) = -64\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door</p>
<p>\[ g(x) = \frac{2 - x^2}{x + 2} \]</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor de grafiek van \(g\) in het punt \(A\big(x, g(x)\big)\) evenwijdig loopt aan de lijn met vergelijking \(y = x - 4\).</p>`,
          uitwerking: String.raw`<p>\[ g'(x) = \frac{-2x \cdot (x + 2) - (2 - x^2) \cdot 1}{(x + 2)^2} = \frac{-2x^2 - 4x - 2 + x^2}{x^2 + 4x + 4} = \frac{-x^2 - 4x - 2}{x^2 + 4x + 4} \]</p>
<p>De helling van de lijn \(y = x - 4\) is 1, dus op te lossen is</p>
<p>\[ \begin{aligned}
g'(x) = 1 &\Leftrightarrow -x^2 - 4x - 2 = x^2 + 4x + 4 \Leftrightarrow -2x^2 - 8x - 6 = 0 \Leftrightarrow x^2 + 4x + 3 = 0 \\
&\Leftrightarrow (x + 3)(x + 1) = 0 \Leftrightarrow x = -3 \vee x = -1
\end{aligned} \]</p>
<p class="alt">Kan ook met de abc-formule:</p>
<p>\[ x = \frac{8 \pm \sqrt{8^2 - 4 \cdot -2 \cdot -6}}{2 \cdot -2} = \frac{8 \pm \sqrt{16}}{-4} = \frac{8 \pm 4}{-4} \]</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de som van de machten van 3 die tussen 10 en 10 miljoen liggen.</p>
<p><i>Hint: De grootste macht van 3 kleiner dan \(10\,000\,000\) is \(3^{14} = 4\,782\,969\), dus u moet \(27 + 81 + \dots + 1\,594\,323 + 4\,782\,969\) berekenen.</i></p>`,
          uitwerking: String.raw`<p>Dit is de som van de termen van een meetkundige rij met \(u_e = 27\) \((= 3^3)\) en \(r = 3\).</p>
<p>\[ u_{\ell+1} = 3 \cdot 4\,782\,969 = 14\,348\,907 \quad (= 3 \cdot 3^{14} = 3^{15}) \]</p>
<p>De som is zodoende</p>
<p>\[ \frac{u_{\ell+1} - u_e}{r - 1} = \frac{14\,348\,907 - 27}{3 - 1} = \frac{14\,348\,880}{2} = 7\,174\,440 \quad \left(= \frac{3^{15} - 3^3}{3 - 1}\right) \]</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Het WK voetbal op je smartphone',
      intro: String.raw`<p>Op 1 juni zal er een app gelanceerd worden met informatie over de prestaties van het Nederlands Elftal op het wereldkampioenschap voetbal. Er zijn twee modellen voor het aantal gebruikers van deze app in de maanden na de lancering.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: String.raw`<p>In het eerste model wordt het aantal gebruikers gegeven door</p>
<p>\[ N_1 = t^2 \cdot \sqrt{8 - 3t^2} \]</p>
<p>In deze formule is \(N_1\) het aantal gebruikers <u>in miljoenen</u> volgens het eerste model en is \(t\) de tijd in maanden, met \(t = 0\) op 1 juni.<br>In de figuur hieronder ziet u de grafiek die het verband tussen \(N_1\) en \(t\) weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 440 290" role="img" aria-label="Grafiek van N1 tegen t: de grafiek begint in de oorsprong, stijgt naar een top en daalt daarna steil naar nul">
<line x1="60" y1="272" x2="60" y2="22" stroke="#9aa0b4" stroke-width="1.5"/>
<polyline points="55,30 60,22 65,30" fill="none" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="38" y1="250" x2="422" y2="250" stroke="#9aa0b4" stroke-width="1.5"/>
<polyline points="414,245 422,250 414,255" fill="none" stroke="#9aa0b4" stroke-width="1.5"/>
<text x="70" y="30" font-size="14" font-weight="700" fill="#4b4f63">N</text>
<text x="414" y="272" font-size="14" font-weight="700" fill="#4b4f63">t</text>
<polyline fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" points="60.0,250.0 70.8,249.5 81.4,247.9 91.8,245.4 102.1,241.9 112.2,237.7 122.1,232.6 131.8,226.9 141.3,220.6 150.6,213.7 159.8,206.4 168.8,198.7 177.6,190.7 186.2,182.5 194.6,174.1 202.9,165.6 211.0,157.1 218.9,148.7 226.6,140.3 234.1,132.1 241.4,124.2 248.6,116.5 255.6,109.2 262.4,102.2 269.0,95.7 275.5,89.6 281.7,84.1 287.8,79.1 293.7,74.6 299.4,70.8 304.9,67.6 310.3,65.0 315.5,63.1 320.5,61.9 325.3,61.3 329.9,61.5 334.3,62.3 338.6,63.8 342.7,66.1 346.6,69.0 350.3,72.5 353.8,76.8 357.2,81.7 360.4,87.2 363.4,93.3 366.2,100.1 368.8,107.3 371.3,115.2 373.5,123.5 375.6,132.3 377.5,141.5 379.3,151.2 380.8,161.2 382.2,171.6 383.3,182.2 384.3,193.1 385.1,204.2 385.8,215.5 386.2,226.9 386.5,238.5 386.6,250.0"/>
</svg></figure>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop volgens het eerste model het aantal gebruikers van deze app maximaal is.</p>`,
          uitwerking: String.raw`<p>\[ \frac{\mathrm{d}N_1}{\mathrm{d}t} = 2t \cdot \sqrt{8 - 3t^2} + \frac{t^2 \cdot -6t}{2\sqrt{8 - 3t^2}} \]</p>
<p>\[ \begin{aligned}
\frac{\mathrm{d}N_1}{\mathrm{d}t} = 0 &\Leftrightarrow 2t \cdot \sqrt{8 - 3t^2} - \frac{3t^3}{\sqrt{8 - 3t^2}} = 0 \Leftrightarrow 2t \cdot \sqrt{8 - 3t^2} = \frac{3t^3}{\sqrt{8 - 3t^2}} \Leftrightarrow 2t \cdot (8 - 3t^2) = 3t^3 \\
&\Leftrightarrow 16t - 6t^3 = 3t^3 \Leftrightarrow 16t - 9t^3 = 0 \Leftrightarrow t(16 - 9t^2) = 0 \Leftrightarrow t = 0 \vee 9t^2 = 16 \\
&\Leftrightarrow t = 0 \vee t^2 = \tfrac{16}{9} \Leftrightarrow t = 0 \vee t = \tfrac{4}{3} \vee t = -\tfrac{4}{3}
\end{aligned} \]</p>
<p>Gezien de grafiek ligt het maximum dus bij \(t = \frac{4}{3}\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>In het tweede model wordt het aantal gebruikers gegeven door</p>
<p>\[ N_2 = \mathrm{e}^{-t^2 + 4t - 2} \]</p>
<p>In deze formule is \(N_2\) het aantal gebruikers <u>in miljoenen</u> volgens het tweede model en is \(t\) weer de tijd in maanden, met \(t = 0\) op 1 juni.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch met welk percentage het aantal gebruikers van de app op \(t = 1\) volgens het tweede model verschilt van het aantal gebruikers van de app op \(t = 1\) volgens het eerste model.</p>`,
          uitwerking: String.raw`<p>Het aantal gebruikers volgens het eerste model is \(1 \cdot \sqrt{8 - 3} = \sqrt{5} \approx 2{,}236\) (miljoen).</p>
<p>Het aantal gebruikers volgens het tweede model is \(\mathrm{e}^{-1 + 4 - 2} = \mathrm{e}^1 = \mathrm{e} \approx 2{,}718\) (miljoen).</p>
<p>Het verschil in procenten is dus</p>
<p>\[ \frac{\mathrm{e} - \sqrt{5}}{\sqrt{5}} \times 100\% \approx 21{,}57\% \]</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\frac{\mathrm{d}N_2}{\mathrm{d}t}\) om te bepalen of, volgens het tweede model, het aantal gebruikers van de app toeneemt of afneemt op 16 juli (dat is als \(t = 1{,}5\)).</p>`,
          uitwerking: String.raw`<p>\[ \frac{\mathrm{d}N_2}{\mathrm{d}t} = (-2t + 4) \cdot \mathrm{e}^{-t^2 + 4t - 2} \]</p>
<p>\(t = 1{,}5\) invullen geeft</p>
<p>\[ \frac{\mathrm{d}N_2}{\mathrm{d}t} = (-3 + 4) \cdot \mathrm{e}^{-2{,}25 + 6 - 2} = \mathrm{e}^{1{,}75} \]</p>
<p>Dit is groter dan 0, dus stijgt het aantal gebruikers op \(t = 1{,}5\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Pakketten bezorgen',
      intro: String.raw`<p>Een webwinkel gebruikt al jaren bezorgdienst V&amp;Z (veilig en zeker) om de bestelde pakketten bij de klanten te bezorgen. Bij V&amp;Z is de levertijd van de pakketten normaal verdeeld met een gemiddelde van \(\mu = 60\) uur en een standaardafwijking van \(\sigma = 12\) uur.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 285" role="img" aria-label="Normale kansverdeling met grenzen mu min 2 sigma tot mu plus 2 sigma en de oppervlakten tussen de grenzen">
<line x1="0" y1="230" x2="520" y2="230" stroke="#9aa0b4" stroke-width="1.5"/>
<polygon fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5" points="140.0,230 140.0,165.1 144.0,160.1 148.0,154.9 152.0,149.6 156.0,144.1 160.0,138.4 164.0,132.6 168.0,126.8 172.0,120.8 176.0,114.8 180.0,108.7 180.0,230"/>
<g stroke="#9aa0b4" stroke-width="1.5">
<line x1="100" y1="202.9" x2="100" y2="238"/>
<line x1="140" y1="165.1" x2="140" y2="238"/>
<line x1="180" y1="108.7" x2="180" y2="238"/>
<line x1="220" y1="53.5" x2="220" y2="238"/>
<line x1="260" y1="30.0" x2="260" y2="238"/>
<line x1="340" y1="108.7" x2="340" y2="238"/>
<line x1="420" y1="202.9" x2="420" y2="238"/>
</g>
<polyline fill="none" stroke="#4b4f63" stroke-width="3" stroke-linejoin="round" points="4.0,228.8 8.0,228.6 12.0,228.4 16.0,228.1 20.0,227.8 24.0,227.4 28.0,227.0 32.0,226.6 36.0,226.0 40.0,225.4 44.0,224.8 48.0,224.0 52.0,223.2 56.0,222.3 60.0,221.2 64.0,220.1 68.0,218.8 72.0,217.4 76.0,215.8 80.0,214.1 84.0,212.2 88.0,210.2 92.0,207.9 96.0,205.5 100.0,202.9 104.0,200.1 108.0,197.1 112.0,193.9 116.0,190.4 120.0,186.7 124.0,182.9 128.0,178.7 132.0,174.4 136.0,169.8 140.0,165.1 144.0,160.1 148.0,154.9 152.0,149.6 156.0,144.1 160.0,138.4 164.0,132.6 168.0,126.8 172.0,120.8 176.0,114.8 180.0,108.7 184.0,102.6 188.0,96.6 192.0,90.6 196.0,84.8 200.0,79.0 204.0,73.5 208.0,68.1 212.0,62.9 216.0,58.1 220.0,53.5 224.0,49.3 228.0,45.4 232.0,41.9 236.0,38.8 240.0,36.2 244.0,34.0 248.0,32.2 252.0,31.0 256.0,30.2 260.0,30.0 264.0,30.2 268.0,31.0 272.0,32.2 276.0,34.0 280.0,36.2 284.0,38.8 288.0,41.9 292.0,45.4 296.0,49.3 300.0,53.5 304.0,58.1 308.0,62.9 312.0,68.1 316.0,73.5 320.0,79.0 324.0,84.8 328.0,90.6 332.0,96.6 336.0,102.6 340.0,108.7 344.0,114.8 348.0,120.8 352.0,126.8 356.0,132.6 360.0,138.4 364.0,144.1 368.0,149.6 372.0,154.9 376.0,160.1 380.0,165.1 384.0,169.8 388.0,174.4 392.0,178.7 396.0,182.9 400.0,186.7 404.0,190.4 408.0,193.9 412.0,197.1 416.0,200.1 420.0,202.9 424.0,205.5 428.0,207.9 432.0,210.2 436.0,212.2 440.0,214.1 444.0,215.8 448.0,217.4 452.0,218.8 456.0,220.1 460.0,221.2 464.0,222.3 468.0,223.2 472.0,224.0 476.0,224.8 480.0,225.4 484.0,226.0 488.0,226.6 492.0,227.0 496.0,227.4 500.0,227.8 504.0,228.1 508.0,228.4 512.0,228.6 516.0,228.8"/>
<g font-size="13" fill="#4b4f63" text-anchor="middle">
<text x="50" y="212" font-size="11.5" font-weight="600">0,023</text>
<text x="120" y="224" font-size="11.5" font-weight="600">0,044</text>
<text x="200" y="200" font-size="11.5" font-weight="600">0,150</text>
<text x="240" y="170" font-size="11.5" font-weight="600">0,191</text>
<text x="300" y="170" font-size="11.5" font-weight="600">0,341</text>
<text x="380" y="212" font-size="11.5" font-weight="600">0,136</text>
<text x="470" y="212" font-size="11.5" font-weight="600">0,023</text>
</g>
<g font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">
<text x="100" y="254">μ − 2σ</text>
<text x="180" y="254">μ − σ</text>
<text x="260" y="254">μ</text>
<text x="340" y="254">μ + σ</text>
<text x="420" y="254">μ + 2σ</text>
<text x="140" y="278">μ − 1½σ</text>
<text x="220" y="278">μ − ½σ</text>
</g>
</svg>
<figcaption><i>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma &lt; X &lt; \mu - \sigma\right) = 0{,}092\).</i></figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze pakketten te berekenen met een levertijd tussen \(60\) uur en \(78\) uur.</p>`,
          uitwerking: String.raw`<p>\(78 = 60 + 18 = \mu + 1\tfrac{1}{2}\sigma\); \(60 = \mu\)</p>
<p>\(0{,}092\) deel van de populatie ligt tussen de grenzen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu - \sigma\), dus tussen de grenzen \(\mu + \sigma\) en \(\mu + 1\tfrac{1}{2}\sigma\) ligt ook \(0{,}092\) deel van de populatie.</p>
<p>Het deel van de populatie tussen de grenzen \(\mu\) en \(\mu + 1\tfrac{1}{2}\sigma\) is zodoende \(0{,}341 + 0{,}092\).</p>
<p>Dat is \(0{,}433\) deel, ofwel \(43{,}3\%\) van de populatie.</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>De webwinkel is op zoek naar een bezorgdienst die beter aansluit bij hun wensen. Bij bezorgdienst B&amp;B (beter en betrouwbaar) is de levertijd van de pakketten normaal verdeeld met een gemiddelde van \(\mu = 62\) uur en een standaardafwijking van \(\sigma = 8\) uur.</p>`,
          tekst: String.raw`<p>Bij welk van deze twee bezorgdiensten is het percentage pakketten met een levertijd van minder dan \(75\) uur het hoogst?<br>Licht uw antwoord toe met een berekening of een redenering!</p>`,
          uitwerking: String.raw`<p>Voor V&amp;Z geldt: \(75 = 60 + 15 = \mu + \frac{15}{12}\sigma = \mu + 1{,}25\sigma\)</p>
<p>Voor B&amp;B geldt: \(75 = 62 + 13 = \mu + \frac{13}{8}\sigma = \mu + 1{,}625\sigma\)</p>
<p>De grens van 75 ligt dus bij B&amp;B relatief verder van het gemiddelde dan bij V&amp;Z. Dat betekent dat het percentage pakketten met een levertijd van minder dan 75 uur het hoogst is bij B&amp;B.</p>
<p class="alt">Kan ook:</p>
<p>Voor V&amp;Z geldt: \(\mu + 1{,}5\sigma = 60 + 18 = 78 &gt; 75\)</p>
<p>Voor B&amp;B geldt: \(\mu + 1{,}5\sigma = 62 + 12 = 74 &lt; 75\)</p>
<p>Dit betekent:</p>
<ul>
<li>percentage onder 75 bij B&amp;B \(&gt;\) percentage onder \(\mu + 1{,}5\sigma\)</li>
<li>percentage onder 75 bij V&amp;Z \(&lt;\) percentage onder \(\mu + 1{,}5\sigma\)</li>
</ul>
<p>Hieruit volgt: percentage onder 75 bij B&amp;B \(&gt;\) percentage onder 75 bij V&amp;Z.</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Bezorgdienst G&amp;G (goed en goedkoop) beweert, dat bij hen de gemiddelde levertijd 60 uur is. Aangezien G&amp;G veel goedkoper is dan V&amp;Z, vermoedt de webwinkel dat de levertijd bij G&amp;G langer is dan 60 uur. Om dit te toetsen worden onafhankelijk van elkaar 40 pakketten verstuurd met G&amp;G. Bij deze toetsingsprocedure nemen we aan dat de levertijd van de pakketten normaal verdeeld is met een standaardafwijking van \(12\) uur en nemen we een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\[ H_0\colon \mu = 60; \quad H_1\colon \mu &gt; 60 \]</p>`,
        },
        {
          deel: 'd',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als de gemiddelde levertijd van deze 40 pakketten \(64\) uur is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 60\) en \(\sigma_G = \frac{12}{\sqrt{40}} \approx 1{,}8974\).</p>
<p>Bij deze rechtszijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de grenswaarde van het kritieke gebied</p>
<p>\[ g_r = \mu_G + 1{,}645\sigma_G \approx 60 + 1{,}645 \cdot 1{,}8974 \approx 63{,}12 \]</p>
<p>De steekproefuitkomst \(64\) is groter dan deze grenswaarde. De nulhypothese wordt daarom verworpen.</p>
<p class="alt">Kan ook:</p>
<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 60\) en \(\sigma_G = \frac{12}{\sqrt{40}} \approx 1{,}8974\).</p>
<p>De steekproefuitkomst \(64\) ligt \(4\) uur boven \(\mu_G\), dat is \(\frac{4}{1{,}8974}\sigma_G \approx 2{,}1\sigma_G\).</p>
<p>Bij een rechtszijdige toets met \(\alpha = 0{,}05\) wordt de nulhypothese verworpen als de steekproefuitkomst meer dan \(1{,}645\sigma_G\) van \(\mu_G\) ligt en dat is hier het geval.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Een intermezzo op een bingoavond',
      intro: String.raw`<p>Tijdens de pauze van een bingoavond kan een kort spel gespeeld worden.<br>In dit spel pakt een deelnemer blindelings vier verschillende munten uit een kom, waarin 15 rode, 15 blauwe, 15 groene en 5 goudkleurige munten zitten.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de vier munten die een deelnemer pakt, vier verschillende kleuren hebben.<br>Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ P(\text{eerste rood, tweede blauw, derde groen, vierde goudkleurig}) = \frac{15}{50} \cdot \frac{15}{49} \cdot \frac{15}{48} \cdot \frac{5}{47} \]</p>
<p>Er zijn \(4! = 24\) volgordes waarin de vier kleuren gepakt kunnen worden.</p>
<p>De gevraagde kans is dus</p>
<p>\[ 24 \cdot \frac{15}{50} \cdot \frac{15}{49} \cdot \frac{15}{48} \cdot \frac{5}{47} \approx 0{,}0733 \]</p>
<p class="alt">Kan ook:</p>
<p>\[ \frac{\binom{15}{1} \cdot \binom{15}{1} \cdot \binom{15}{1} \cdot \binom{5}{1}}{\binom{50}{4}} \approx 0{,}0733 \]</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>In dit spel winnen de deelnemers een prijs als zij tenminste één goudkleurige munt pakken. De kans dat een deelnemer een prijs wint is ongeveer \(0{,}3530\).</p>`,
          tekst: String.raw`<p>Bereken deze kans afgerond op 6 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\[ P(\text{geen goudkleurige munt}) = \frac{45}{50} \cdot \frac{44}{49} \cdot \frac{43}{48} \cdot \frac{42}{47} \approx 0{,}646960 \]</p>
<p class="alt">Kan ook:</p>
<p>\[ \frac{\binom{5}{0}\binom{45}{4}}{\binom{50}{4}} = \frac{1 \cdot 148\,995}{230\,300} \]</p>
<p>Dan:</p>
<p>\[ P(\text{minstens 1 goudkleurige munt}) = 1 - P(\text{geen goudkleurige munt}) \approx 0{,}353040 \]</p>
<p class="alt">Kan ook (wel goed, maar niet aanbevolen):</p>
<p>\[ \begin{aligned}
&P(\text{1 goudkleurige}) + P(\text{2 goudkleurige}) + P(\text{3 goudkleurige}) + P(\text{4 goudkleurige}) \\
&= \binom{4}{1} \cdot \frac{5}{50} \cdot \frac{45}{49} \cdot \frac{44}{48} \cdot \frac{43}{47} + \binom{4}{2} \cdot \frac{5}{50} \cdot \frac{4}{49} \cdot \frac{45}{48} \cdot \frac{44}{47} + \binom{4}{3} \cdot \frac{5}{50} \cdot \frac{4}{49} \cdot \frac{3}{48} \cdot \frac{45}{47} + \binom{4}{4} \cdot \frac{5}{50} \cdot \frac{4}{49} \cdot \frac{3}{48} \cdot \frac{2}{47}
\end{aligned} \]</p>
<p>of</p>
<p>\[ \frac{\binom{5}{1}\binom{45}{3}}{\binom{50}{4}} + \frac{\binom{5}{2}\binom{45}{2}}{\binom{50}{4}} + \frac{\binom{5}{3}\binom{45}{1}}{\binom{50}{4}} + \frac{\binom{5}{4}\binom{45}{0}}{\binom{50}{4}} \]</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Een deelnemer speelt dit spel 10 keer.</p>`,
          tekst: String.raw`<p>Bereken de kans dat deze deelnemer in precies 4 van deze 10 keer een prijs wint.<br>Rond uw antwoord af op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal keer dat de deelnemer een prijs wint, is binomiaal verdeeld met \(n = 10\) en \(p = 0{,}3530\) (de kans uit vraag b).</p>
<p>\[ P(X = 4) = \binom{10}{4} \cdot p^4 \cdot (1 - p)^6 = 210 \cdot 0{,}353^4 \cdot 0{,}647^6 \approx 0{,}2392 \]</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Twee groeimodellen',
      intro: String.raw`<p>In het voorjaar van 1995 werden mobiele telefoons geïntroduceerd in land L.<br>In de eerste tien jaar, dat is van 1995 tot 2005, groeide het percentage van de bevolking van land L dat (één of meer) mobiele telefoons gebruikte exponentieel.<br>Op 1 juli 1996 gebruikte 0,96% van de bevolking een mobiele telefoon.<br>Op 1 juli 2000 gebruikte 4,86% van de bevolking een mobiele telefoon.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het percentage van de bevolking van land L dat mobiele telefoons gebruikte op 1 januari 1999.</p>`,
          uitwerking: String.raw`<p>1 januari 1999 is 2,5 jaar na 1 juli 1996.</p>
<p>De groeifactor over 4 jaar is \(\frac{4{,}86}{0{,}96} = 5{,}0625\).</p>
<p>De groeifactor over 1 jaar is dus \(\sqrt[4]{5{,}0625} = 1{,}5\) en de groeifactor over 2,5 jaar is \(1{,}5^{2{,}5}\).</p>
<p class="alt">Kan ook in één keer: de groeifactor over 2,5 jaar is \(5{,}0625^{\frac{2{,}5}{4}}\).</p>
<p>Het percentage op 1 januari 1999 is dus</p>
<p>\[ 0{,}96 \cdot 1{,}5^{2{,}5} = 0{,}96 \cdot 5{,}0625^{\frac{2{,}5}{4}} \approx 2{,}6454 \]</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Leg uit waarom het exponentiële groeimodel niet kan gelden voor de volgende periode van 10 jaar (dat is van 2005 tot 2015).</p>`,
          uitwerking: String.raw`<p>Bij exponentiële groei blijft het percentage groeien. Het zal dus op een gegeven moment over de 100 gaan, en dat is niet mogelijk. Dit gebeurt al vóór 2015.</p>
<p>Bijvoorbeeld: op 1 juli 2008 geldt \(P = 0{,}96 \cdot \left(\frac{4{,}86}{0{,}96}\right)^3 = 4{,}86 \cdot \left(\frac{4{,}86}{0{,}96}\right)^2 \approx 125\)<br>en op 1 juli 2015 geldt \(P = 0{,}96 \cdot 1{,}5^{19} \approx 2128\).</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>Volgens telefoonprovider Letrebil wordt het percentage van de bevolking van land L dat mobiele telefoons gebruikte na 2005 gegeven door de formule</p>
<p>\[ P = 9\left(10 - 5{,}9\mathrm{e}^{-0{,}28t}\right) \]</p>
<p>(\(t\) in jaren, \(t = 0\) op 1 juli 2005)</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (jaar en maand) waarop volgens de formule van Letrebil 81% van de bevolking van land L mobiele telefoons gebruikte.</p>`,
          uitwerking: String.raw`<p>\[ 9\left(10 - 5{,}9\mathrm{e}^{-0{,}28t}\right) = 81 \Leftrightarrow 10 - 5{,}9\mathrm{e}^{-0{,}28t} = 9 \Leftrightarrow 5{,}9\mathrm{e}^{-0{,}28t} = 1 \Leftrightarrow \mathrm{e}^{-0{,}28t} = \frac{1}{5{,}9} \]</p>
<p>Hieruit volgt</p>
<p>\[ -0{,}28t = \ln\left(\frac{1}{5{,}9}\right) \Leftrightarrow t = \frac{\ln\left(\frac{1}{5{,}9}\right)}{-0{,}28} \approx 6{,}339 \]</p>
<p>Dit is 6 jaar en \(0{,}339 \times 12 \approx 4{,}07\) maanden na 1 juli 2005, dus in november 2011.</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat zal op de lange duur het percentage van de bevolking van land L zijn dat mobiele telefoons gebruikt volgens deze formule?</p>`,
          uitwerking: String.raw`<p>Op de lange duur wordt \(\mathrm{e}^{-0{,}28t}\) vrijwel 0. Het percentage wordt dus \(9(10 - 0) = 90\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Zonuren',
      intro: String.raw`<p>Een zonnepark heeft het langjarig gemiddelde aantal zonuren per dag geregistreerd voor iedere dag van het jaar. Dit aantal kan worden benaderd met de formule</p>
<p>\[ Z = 4{,}6 + 2{,}8\sin\big(0{,}017214(t - 75)\big) \]</p>
<p>In deze formule is \(t\) het dagnummer, bijvoorbeeld \(t = 1\) op 1 januari en \(t = 365\) op 31 december. <i>In deze opgave verwaarlozen we een eventuele schrikkeldag.</i></p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Verklaar de factor \(0{,}017214\) in deze formule.</p>`,
          uitwerking: String.raw`<p>De factor op deze plaats in de formule is \(\frac{2\pi}{\text{periode}}\).</p>
<p>De periode is 365.</p>
<p>\[ \frac{2\pi}{365} \approx 0{,}017214 \]</p>
<p class="alt">Kan ook omgekeerd:</p>
<p>\[ \text{periode} = \frac{2\pi}{0{,}017214} \approx 365 \]</p>
<p>En dat is precies de periode die bij deze formule hoort.</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bepaal het minimale en het maximale gemiddelde aantal zonuren per dag volgens deze formule.</p>`,
          uitwerking: String.raw`<p>Een sinus is maximaal 1 en minimaal \(-1\).</p>
<p>Het maximale gemiddelde aantal zonuren is dus \(4{,}6 + 2{,}8 = 7{,}4\) en het minimale gemiddelde aantal zonuren is \(4{,}6 - 2{,}8 = 1{,}8\).</p>`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het nummer van de dag waarop het gemiddelde aantal zonuren maximaal is volgens bovenstaande formule.</p>`,
          uitwerking: String.raw`<p>\(Z\) heeft een startpunt voor \(t - 75 = 0 \Leftrightarrow t = 75\).</p>
<p>Het maximum wordt een kwart periode later bereikt. De periode is 365 dagen.</p>
<p>Voor het maximum geldt dus \(t = 75 + \frac{1}{4} \cdot 365 = 166\tfrac{1}{4}\), dat is dus dagnummer 166.</p>
<p class="alt">Kan ook:</p>
<p>\(Z\) is maximaal als \(\sin\big(0{,}017214(t - 75)\big) = 1\). Dit geeft</p>
<p>\[ 0{,}017214(t - 75) = \tfrac{1}{2}\pi \Leftrightarrow t = \frac{\frac{1}{2}\pi}{0{,}017214} + 75 \approx 91{,}25 + 75 = 166{,}25 \]</p>
<p>dat is dus dagnummer 166.</p>`,
        },
      ],
    },
  ],
};
