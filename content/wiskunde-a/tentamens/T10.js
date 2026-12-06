/* Voorbeeldtentamen Wiskunde A, 17 december 2021. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T10 = {
  nr: 10,
  datum: '17 december 2021',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 15, 2: 14, 3: 12, 4: 15, 5: 17, 6: 8 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^3 - 3x^2 + 4\).<br>De lijn \(\ell\) wordt gegeven door de vergelijking \(y = -\frac{9}{4}x + 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de gemeenschappelijke punten van de grafiek van \(f\) en de lijn \(\ell\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = -\tfrac{9}{4}x + 4 &\Leftrightarrow x^3 - 3x^2 + 4 = -\tfrac{9}{4}x + 4 \Leftrightarrow x^3 - 3x^2 + \tfrac{9}{4}x = 0 \\
&\Leftrightarrow x\left(x^2 - 3x + \tfrac{9}{4}\right) = 0 \Leftrightarrow x = 0 \vee x^2 - 3x + \tfrac{9}{4} = 0 \\
x^2 - 3x + \tfrac{9}{4} = 0 &\Leftrightarrow \left(x - \tfrac{3}{2}\right)^2 = 0 \Leftrightarrow x = \tfrac{3}{2} \quad \text{of} \quad x = \frac{3 \pm \sqrt{9 - 9}}{2} \Leftrightarrow x = \tfrac{3}{2}
\end{aligned} \]
<p>Gemeenschappelijke punten: \((0, 4)\) en \(\left(\tfrac{3}{2}, \tfrac{5}{8}\right)\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = \sqrt{2x^2 + 1}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor \(g'(x) = \frac{4}{3}\).</p>`,
          uitwerking: String.raw`\[ g'(x) = \tfrac{4}{3} \Leftrightarrow \frac{4x}{2\sqrt{2x^2 + 1}} = \frac{4}{3} \Leftrightarrow \tfrac{3}{2}x = \sqrt{2x^2 + 1} \]
<p>Dit geeft \(\tfrac{9}{4}x^2 = 2x^2 + 1 \Leftrightarrow \tfrac{1}{4}x^2 = 1 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2 \vee x = -2\).</p>
<p>Alleen \(x = 2\) voldoet (bij \(x = -2\) is \(\tfrac{3}{2}x\) negatief, terwijl een wortel niet negatief is).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Het verband tussen de grootheden \(D\) en \(P\) wordt gegeven door de formule</p>
\[ D = 3 + 2\mathrm{e}^{P-1} \]
<p>Deze formule kan worden omgewerkt tot een formule van de vorm</p>
\[ P = a + \ln(D - b) \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) en \(b\) in de omgewerkte formule.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
D = 3 + 2\mathrm{e}^{P-1} &\Leftrightarrow 2\mathrm{e}^{P-1} = D - 3 \Leftrightarrow \mathrm{e}^{P-1} = \tfrac{1}{2}D - \tfrac{3}{2} \Leftrightarrow P - 1 = \ln\left(\tfrac{1}{2}D - \tfrac{3}{2}\right) \\
&\Leftrightarrow P = 1 + \ln\left(\tfrac{1}{2}D - \tfrac{3}{2}\right) = 1 + \ln\left(\frac{D - 3}{2}\right) = 1 + \ln(D - 3) - \ln(2)
\end{aligned} \]
<p>Hieruit volgt \(a = 1 - \ln(2)\) \((\approx 0{,}3069)\) en \(b = 3\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Corona-informatie van de overheid',
      intro: String.raw`<p>Ook in land L houdt de regering regelmatig persconferenties over de coronamaatregelen. De details van deze maatregelen worden direct na de persconferentie gepubliceerd op een speciale website. Het aantal bezoekers van deze website wordt benaderd door de formule</p>
\[ A = \frac{5000t}{16 + t^2} \]
<p>In deze formule is \(A\) het aantal bezoekers dat is ingelogd op de website in duizenden en is \(t\) de tijd in minuten, met \(t = 0\) op het moment dat de website online gaat.</p>
<p>In de figuur hieronder ziet u de grafiek die het verband tussen \(A\) en \(t\) weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van A tegen t: stijgt snel vanaf de oorsprong naar een top en daalt daarna langzaam"><defs><marker id="t10pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs><line x1="70" y1="200" x2="510" y2="200" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t10pijl)"/><line x1="70" y1="200" x2="70" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t10pijl)"/><text x="78" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">A</text><text x="496" y="190" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text><polyline points="70,200 72.5,191.5 74.9,183 77.4,174.6 79.9,166.3 82.4,158.2 84.8,150.1 87.3,142.3 89.8,134.6 92.2,127.2 94.7,120 97.2,113.1 99.6,106.4 102.1,100.1 104.6,94 107.1,88.2 109.5,82.8 112,77.6 114.5,72.8 116.9,68.2 119.4,64 121.9,60.1 124.4,56.4 126.8,53.1 129.3,50 131.8,47.2 134.2,44.6 136.7,42.3 139.2,40.3 141.6,38.4 144.1,36.8 146.6,35.4 149.1,34.1 151.5,33.1 154,32.2 156.5,31.5 158.9,30.9 161.4,30.5 163.9,30.2 166.4,30.1 168.8,30 171.3,30.1 173.8,30.2 176.2,30.4 178.7,30.8 181.2,31.2 183.6,31.6 186.1,32.2 188.6,32.8 191.1,33.4 193.5,34.1 196,34.9 198.5,35.7 200.9,36.5 203.4,37.4 205.9,38.3 208.4,39.2 210.8,40.1 213.3,41.1 215.8,42.1 218.2,43.1 220.7,44.1 223.2,45.1 225.6,46.1 228.1,47.2 230.6,48.2 233.1,49.3 235.5,50.4 238,51.4 240.5,52.5 242.9,53.5 245.4,54.6 247.9,55.7 250.4,56.7 252.8,57.8 255.3,58.8 257.8,59.9 260.2,60.9 262.7,61.9 265.2,63 267.6,64 270.1,65 272.6,66 275.1,67 277.5,68 280,69 282.5,70 284.9,71 287.4,71.9 289.9,72.9 292.4,73.8 294.8,74.7 297.3,75.7 299.8,76.6 302.2,77.5 304.7,78.4 307.2,79.3 309.6,80.2 312.1,81 314.6,81.9 317.1,82.8 319.5,83.6 322,84.4 324.5,85.3 326.9,86.1 329.4,86.9 331.9,87.7 334.4,88.5 336.8,89.3 339.3,90 341.8,90.8 344.2,91.6 346.7,92.3 349.2,93 351.6,93.8 354.1,94.5 356.6,95.2 359.1,95.9 361.5,96.6 364,97.3 366.5,98 368.9,98.7 371.4,99.3 373.9,100 376.4,100.7 378.8,101.3 381.3,101.9 383.8,102.6 386.2,103.2 388.7,103.8 391.2,104.4 393.6,105 396.1,105.6 398.6,106.2 401.1,106.8 403.5,107.4 406,108 408.5,108.5 410.9,109.1 413.4,109.6 415.9,110.2 418.4,110.7 420.8,111.3 423.3,111.8 425.8,112.3 428.2,112.8 430.7,113.4 433.2,113.9 435.6,114.4 438.1,114.9 440.6,115.4 443.1,115.8 445.5,116.3 448,116.8 450.5,117.3 452.9,117.7 455.4,118.2 457.9,118.7 460.4,119.1 462.8,119.6 465.3,120 467.8,120.4 470.2,120.9 472.7,121.3 475.2,121.7 477.6,122.2 480.1,122.6 482.6,123 485.1,123.4 487.5,123.8 490,124.2" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>
<p>Als er meer dan 500 000 bezoekers ingelogd zijn, is de website overbelast. Men kan dan nog wel inloggen, maar het duurt lang voordat de gevraagde informatie wordt getoond.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal minuten gedurende welke de website volgens bovenstaande formule overbelast is.</p>`,
          uitwerking: String.raw`\[ A = 500 \Leftrightarrow \frac{5000t}{16 + t^2} = 500 \Leftrightarrow \frac{10t}{16 + t^2} = 1 \Leftrightarrow 10t = 16 + t^2 \Leftrightarrow t^2 - 10t + 16 = 0 \]
<p>Dit geeft \((t - 2)(t - 8) = 0\) of \(t = \dfrac{10 \pm \sqrt{100 - 64}}{2}\), dus \(t = 2 \vee t = 8\).</p>
<p>De website is gedurende \(8 - 2 = 6\) minuten overbelast.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het maximale aantal ingelogde bezoekers van de website volgens bovenstaande formule.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}A}{\text{d}t} = \frac{5000(16 + t^2) - 5000t \cdot 2t}{(16 + t^2)^2} \]
\[ \frac{\text{d}A}{\text{d}t} = 0 \Leftrightarrow 5000(16 + t^2 - 2t^2) = 0 \Leftrightarrow 16 - t^2 = 0 \Leftrightarrow t^2 = 16 \Rightarrow t = 4 \]
<p>\(t = 4\) geeft \(A = \dfrac{20\,000}{32} = 625\), dus zijn er maximaal 625 000 ingelogde bezoekers.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Het aantal ingelogde bezoekers kan ook worden gemodelleerd met de formule</p>
\[ B = t \cdot \mathrm{e}^{-0{,}25t + 6{,}05} \]
<p>In deze formule is \(B\) het aantal bezoekers dat is ingelogd op de website in duizenden en is \(t\) weer de tijd in minuten, met \(t = 0\) op het moment dat de website online gaat.</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide \(\dfrac{\text{d}B}{\text{d}t}\) om te onderzoeken of volgens deze tweede formule op \(t = 5\) het aantal ingelogde bezoekers nog toeneemt.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}B}{\text{d}t} = 1 \cdot \mathrm{e}^{-0{,}25t + 6{,}05} + t \cdot \mathrm{e}^{-0{,}25t + 6{,}05} \cdot (-0{,}25) = (1 - 0{,}25t) \cdot \mathrm{e}^{-0{,}25t + 6{,}05} \]
<p>\(t = 5\) geeft \(\dfrac{\text{d}B}{\text{d}t} = (1 - 1{,}25) \cdot \mathrm{e}^{-1{,}25 + 6{,}05} = -0{,}25 \cdot \mathrm{e}^{4{,}8}\) \((\approx -30{,}38)\).</p>
<p>Dit is kleiner dan 0, dus het aantal ingelogde bezoekers neemt af op \(t = 5\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Steenuilen in de Achterhoek en in de Liemers',
      intro: String.raw`<p>De steenuil is een kleine bruingrijze gedrongen uil van ongeveer 21 tot 27 cm lang en is op de dwerguil na, de kleinste uil die voorkomt in Nederland. De steenuil broedt maar één keer per jaar van eind maart tot in juni.<br>Een broedpoging heet succesvol als er minstens één jong wordt geboren.<br>Uit een onderzoek in de Achterhoek, een regio in het oosten van de provincie Gelderland, blijkt dat de kans op een succesvolle broedpoging in die regio gelijk is aan \(\frac{3}{4}\).</p>
<p>Eén op de 10 steenuil paren doet na een mislukte broedpoging een tweede broedpoging maar geen enkel paar doet een derde poging.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken het verwachte aantal paren met een succesvolle broedpoging bij een populatie van 284 steenuil paren in de Achterhoek.</p>`,
          uitwerking: String.raw`<p>\(\tfrac{3}{4} \times 284 = 213\) paren zijn naar verwachting succesvol bij de eerste poging.</p>
<p>\(\tfrac{1}{4} \times 284 = 71\) paren hebben naar verwachting geen succes, 10% daarvan is \(7{,}1\).</p>
<p>\(\tfrac{3}{4} \times 7{,}1 = 5{,}325\) paren zijn naar verwachting succesvol bij de tweede poging.</p>
<p>Naar verwachting zijn er dus \(213 + 5{,}325 = 218{,}325\) succesvolle broedpogingen.</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>De Liemers is een regio in Gelderland net ten zuidwesten van de Achterhoek. Men wil toetsen of de kans op een succesvolle broedpoging in deze regio ook \(\frac{3}{4}\) is.<br>Men neemt daarbij een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = \tfrac{3}{4}\); \(H_1\colon p \ne \tfrac{3}{4}\)</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>In de Liemers worden 100 willekeurig gekozen broedpogingen onderzocht.</p>`,
          tekst: String.raw`<p>Bereken de kans dat precies 70 van deze 100 broedpogingen succesvol zijn als de kans op succes in deze regio ook \(\frac{3}{4}\) is.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal succesvolle broedparen, is binomiaal verdeeld met \(n = 100\) en \(p = \tfrac{3}{4}\).</p>
\[ P(X = 70) = \binom{100}{70} \cdot \left(\tfrac{3}{4}\right)^{70} \cdot \left(\tfrac{1}{4}\right)^{30} \approx 0{,}0458 \]`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Kunt u op grond van uw antwoord van vraag c een conclusie trekken voor deze toetsingsprocedure?<br>Zo ja, formuleer en motiveer deze conclusie, zo nee, leg uit waarom niet.</p>`,
          uitwerking: String.raw`<p>Bij de alternatieve hypothese \(H_1\colon p \ne \tfrac{3}{4}\) moet de overschrijdingskans \(P(X \le 70)\) vergeleken worden met \(\tfrac{1}{2}\alpha = 0{,}025\).</p>
<p>\(P(X \le 70) \ge P(X = 70) > \tfrac{1}{2}\alpha\), dus \(H_0\) wordt niet verworpen.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Steenuilen in heel Nederland',
      intro: String.raw`<p>In 2018 is op basis van uitgebreide tellingen in heel Nederland vastgesteld dat het percentage succesvolle broedsels per populatie steenuilen normaal verdeeld was. In 2,5% van de populaties was dit percentage minder dan 62,6. In 97,5% van de populaties was dit percentage minder dan 69.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken met behulp van de vuistregels de kans dat het percentage succesvolle broedsels in een populatie kleiner was dan 64,2.</p>`,
          uitwerking: String.raw`<p>Volgens de vuistregels ligt 68% van de percentages tussen \(\mu - \sigma\) en \(\mu + \sigma\) en ligt 95% van de percentages tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\).</p>
<p>Dit geeft \(\mu - 2\sigma = 62{,}6\) en \(\mu + 2\sigma = 69\).</p>
<p>Hieruit volgt \(\mu = \dfrac{62{,}6 + 69}{2} = 65{,}8\) en \(\sigma = \dfrac{69 - \mu}{2} = 1{,}6\) \(\left( = \dfrac{69 - 62{,}6}{4} = \dfrac{\mu - 62{,}6}{2} \right)\).</p>
<p>\(64{,}2 = 65{,}8 - 1{,}6 = \mu - \sigma\)</p>
<p>Dit betekent dat \(\dfrac{100 - 68}{2} = 16\%\) van de percentages kleiner is dan 64,2.</p>
<p>De kans op een percentage kleiner dan 64,2 was dus \(0{,}16\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De gewichten van zowel mannetjes- als vrouwtjessteenuilen zijn normaal verdeeld. Mannetjes wegen gemiddeld 180 gram met een standaardafwijking van 6 gram, vrouwtjes wegen gemiddeld 200 gram met een standaardafwijking van 8 gram.</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling met de kansen per gebied: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min sigma 0,136; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus een half sigma 0,191; het gekleurde gebied tussen mu plus een half sigma en mu plus sigma; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023."><polygon points="297.5,230 297.5,80 298.2,80.7 299,81.5 299.8,82.3 300.5,83.1 301.2,83.9 302,84.7 302.8,85.5 303.5,86.3 304.2,87.2 305,88 305.8,88.9 306.5,89.7 307.2,90.6 308,91.5 308.8,92.4 309.5,93.3 310.2,94.2 311,95.1 311.8,96 312.5,96.9 313.2,97.9 314,98.8 314.8,99.8 315.5,100.7 316.2,101.7 317,102.6 317.8,103.6 318.5,104.6 319.2,105.6 320,106.6 320.8,107.5 321.5,108.5 322.2,109.5 323,110.5 323.8,111.5 324.5,112.6 325.2,113.6 326,114.6 326.8,115.6 327.5,116.6 328.2,117.6 329,118.7 329.8,119.7 330.5,120.7 331.2,121.7 332,122.8 332.8,123.8 333.5,124.8 334.2,125.9 335,126.9 335,230" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><line x1="110" y1="207" x2="110" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="185" y1="126.9" x2="185" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="222.5" y1="80" x2="222.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="60" x2="260" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="297.5" y1="80" x2="297.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="335" y1="126.9" x2="335" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="410" y1="207" x2="410" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="15" y1="230" x2="505" y2="230" stroke="#9aa0b4" stroke-width="1.5"/><polyline points="20,229 21.5,228.9 23,228.8 24.5,228.8 26,228.7 27.5,228.6 29,228.5 30.5,228.4 32,228.3 33.5,228.2 35,228.1 36.5,228 38,227.9 39.5,227.7 41,227.6 42.5,227.5 44,227.3 45.5,227.2 47,227 48.5,226.8 50,226.6 51.5,226.4 53,226.2 54.5,226 56,225.8 57.5,225.6 59,225.3 60.5,225.1 62,224.8 63.5,224.5 65,224.2 66.5,223.9 68,223.6 69.5,223.2 71,222.9 72.5,222.5 74,222.1 75.5,221.8 77,221.3 78.5,220.9 80,220.5 81.5,220 83,219.5 84.5,219 86,218.5 87.5,217.9 89,217.4 90.5,216.8 92,216.2 93.5,215.5 95,214.9 96.5,214.2 98,213.5 99.5,212.8 101,212 102.5,211.3 104,210.5 105.5,209.6 107,208.8 108.5,207.9 110,207 111.5,206.1 113,205.1 114.5,204.1 116,203.1 117.5,202 119,201 120.5,199.9 122,198.7 123.5,197.6 125,196.4 126.5,195.1 128,193.9 129.5,192.6 131,191.3 132.5,189.9 134,188.5 135.5,187.1 137,185.7 138.5,184.2 140,182.7 141.5,181.2 143,179.7 144.5,178.1 146,176.5 147.5,174.8 149,173.1 150.5,171.4 152,169.7 153.5,168 155,166.2 156.5,164.4 158,162.6 159.5,160.7 161,158.9 162.5,157 164,155.1 165.5,153.1 167,151.2 168.5,149.2 170,147.3 171.5,145.3 173,143.3 174.5,141.2 176,139.2 177.5,137.2 179,135.1 180.5,133.1 182,131 183.5,129 185,126.9 186.5,124.8 188,122.8 189.5,120.7 191,118.7 192.5,116.6 194,114.6 195.5,112.6 197,110.5 198.5,108.5 200,106.6 201.5,104.6 203,102.6 204.5,100.7 206,98.8 207.5,96.9 209,95.1 210.5,93.3 212,91.5 213.5,89.7 215,88 216.5,86.3 218,84.7 219.5,83.1 221,81.5 222.5,80 224,78.5 225.5,77.1 227,75.7 228.5,74.4 230,73.1 231.5,71.8 233,70.7 234.5,69.5 236,68.5 237.5,67.5 239,66.5 240.5,65.6 242,64.8 243.5,64.1 245,63.4 246.5,62.7 248,62.2 249.5,61.7 251,61.2 252.5,60.8 254,60.5 255.5,60.3 257,60.1 258.5,60 260,60 261.5,60 263,60.1 264.5,60.3 266,60.5 267.5,60.8 269,61.2 270.5,61.7 272,62.2 273.5,62.7 275,63.4 276.5,64.1 278,64.8 279.5,65.6 281,66.5 282.5,67.5 284,68.5 285.5,69.5 287,70.7 288.5,71.8 290,73.1 291.5,74.4 293,75.7 294.5,77.1 296,78.5 297.5,80 299,81.5 300.5,83.1 302,84.7 303.5,86.3 305,88 306.5,89.7 308,91.5 309.5,93.3 311,95.1 312.5,96.9 314,98.8 315.5,100.7 317,102.6 318.5,104.6 320,106.6 321.5,108.5 323,110.5 324.5,112.6 326,114.6 327.5,116.6 329,118.7 330.5,120.7 332,122.8 333.5,124.8 335,126.9 336.5,129 338,131 339.5,133.1 341,135.1 342.5,137.2 344,139.2 345.5,141.2 347,143.3 348.5,145.3 350,147.3 351.5,149.2 353,151.2 354.5,153.1 356,155.1 357.5,157 359,158.9 360.5,160.7 362,162.6 363.5,164.4 365,166.2 366.5,168 368,169.7 369.5,171.4 371,173.1 372.5,174.8 374,176.5 375.5,178.1 377,179.7 378.5,181.2 380,182.7 381.5,184.2 383,185.7 384.5,187.1 386,188.5 387.5,189.9 389,191.3 390.5,192.6 392,193.9 393.5,195.1 395,196.4 396.5,197.6 398,198.7 399.5,199.9 401,201 402.5,202 404,203.1 405.5,204.1 407,205.1 408.5,206.1 410,207 411.5,207.9 413,208.8 414.5,209.6 416,210.5 417.5,211.3 419,212 420.5,212.8 422,213.5 423.5,214.2 425,214.9 426.5,215.5 428,216.2 429.5,216.8 431,217.4 432.5,217.9 434,218.5 435.5,219 437,219.5 438.5,220 440,220.5 441.5,220.9 443,221.3 444.5,221.8 446,222.1 447.5,222.5 449,222.9 450.5,223.2 452,223.6 453.5,223.9 455,224.2 456.5,224.5 458,224.8 459.5,225.1 461,225.3 462.5,225.6 464,225.8 465.5,226 467,226.2 468.5,226.4 470,226.6 471.5,226.8 473,227 474.5,227.2 476,227.3 477.5,227.5 479,227.6 480.5,227.7 482,227.9 483.5,228 485,228.1 486.5,228.2 488,228.3 489.5,228.4 491,228.5 492.5,228.6 494,228.7 495.5,228.8 497,228.8 498.5,228.9 500,229" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="65" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="147.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="203.8" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="241.3" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="278.8" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="372.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="455" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="110" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 2σ</text><text x="185" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − σ</text><text x="260" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ</text><text x="335" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + σ</text><text x="410" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + 2σ</text><text x="222.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − ½σ</text><text x="297.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + ½σ</text></svg><figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma < X < \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
          tekst: String.raw`<p>Bereken met behulp van de figuur hierboven de kans dat een broedpaar een gewicht heeft tussen 385 en 400 gram.</p>`,
          uitwerking: String.raw`<p>Het gewicht van een paartje is normaal verdeeld met \(\mu = 180 + 200 = 380\) en \(\sigma = \sqrt{6^2 + 8^2} = 10\).</p>
<p>\(385 = \mu + \tfrac{1}{2}\sigma\); \(400 = \mu + 2\sigma\)</p>
<p>De oppervlakte onder de grafiek tussen deze grenzen is \(0{,}150 + 0{,}136 = 0{,}286\), dus de gevraagde kans is \(0{,}286\) (ofwel 28,6%).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Nadat een jong uit het ei gekropen is, blijft het nog ruim een maand in het nest totdat het uitvliegt. Daarbij heeft een jong iedere dag een kans van 0,99 om te overleven tot de volgende dag.<br>Bij een broedpaar zijn op dezelfde dag twee jongen uit het ei gekropen.</p>`,
          tekst: String.raw`<p>Bereken de kans dat precies één van deze twee jongen 30 dagen later nog leeft.</p>`,
          uitwerking: String.raw`<p>Voor elk van de jongen is de kans om na 30 dagen nog te leven \(0{,}99^{30} \approx 0{,}7397\).</p>
<p>De kans dat een jong na 30 dagen niet meer leeft is dus \(1 - 0{,}7397 = 0{,}2603\).</p>
<p>De kans dat het eerste jong overleeft en het tweede niet is \(0{,}7397 \times 0{,}2603 = 0{,}1925\).</p>
<p>De kans dat het tweede jong overleeft en het eerste niet is ook \(0{,}1925\).</p>
<p>De kans dat er precies één jong overleeft is dus \(2 \times 0{,}1925 = 0{,}385\).</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Fietshelmen',
      intro: String.raw`<p>Ook in land L wordt gewerkt aan de verbetering van de verkeersveiligheid.<br>Eén van de maatregelen die daarbij genomen wordt is het verplicht dragen van een helm voor fietsers. Na het afkondigen van deze helmplicht neemt het percentage fietsers dat een helm draagt flink toe. Op de dag dat de maatregel afgekondigd wordt draagt 4% van de fietsers een helm, twee weken later draagt 9% van de fietsers een helm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch hoe lang na de afkondiging van de helmplicht 50% van de fietsers een helm draagt als dit percentage <b>lineair</b> toeneemt. Geef uw antwoord in dagen nauwkeurig.</p>`,
          uitwerking: String.raw`<p>Het percentage helmdragers neemt toe met 5 per 2 weken, dat is met 2,5 per week, of \(\tfrac{5}{14}\) per dag.</p>
\[ 50 - 4 = 46; \quad \frac{46}{5} = 9{,}2; \quad \frac{46}{2{,}5} = 18{,}4; \quad \frac{46}{\frac{5}{14}} = 128{,}8 \]
<p>Het duurt dus \(9{,}2 \times 14 = 18{,}4 \times 7 \approx 129\) dagen om het percentage van 4 naar 50 te laten stijgen.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch hoe lang na de afkondiging van de helmplicht 50% van de fietsers een helm draagt als dit percentage <b>exponentieel</b> toeneemt. Geef uw antwoord weer in dagen nauwkeurig.</p>`,
          uitwerking: String.raw`<p>Het percentage helmdragers wordt gegeven door een formule van de vorm \(p = b \cdot g^t\) met \(b = 4\) (met \(t\) in perioden van twee weken).</p>
<p>De groeifactor over twee weken is \(g = \tfrac{9}{4}\).</p>
\[ b \cdot g^t = 50 \Leftrightarrow 4 \cdot \left(\tfrac{9}{4}\right)^t = 50 \Leftrightarrow \left(\tfrac{9}{4}\right)^t = 12{,}5 \]
<p>Dit geeft \(t = {}^{9/4}\!\log(12{,}5) \approx 3{,}1146\).</p>
<p>Dat is \(3{,}1146 \times 14 \approx 44\) dagen.</p>
<p class="alt">Kan ook:</p>
<p>Met de groeifactor over één week, \(\left(\tfrac{9}{4}\right)^{\frac{1}{2}} = \tfrac{3}{2}\), of over één dag, \(\left(\tfrac{9}{4}\right)^{\frac{1}{14}} \approx 1{,}0596\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Na verloop van tijd zal het percentage fietsers dat een helm draagt niet meer lineair of exponentieel toenemen. Een formule waarmee dit goed gemodelleerd wordt, is</p>
\[ p = \frac{180}{2 + 43 \cdot 2^{-t}} \]
<p>In deze formule is \(p\) het percentage fietsers dat een helm draagt en is \(t\) de tijd in weken, met \(t = 0\) op het moment dat de maatregel afgekondigd wordt.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop volgens deze formule 50% van de fietsers een helm draagt.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
p = 50 &\Leftrightarrow \frac{180}{2 + 43 \cdot 2^{-t}} = 50 \Leftrightarrow 2 + 43 \cdot 2^{-t} = \frac{180}{50} \\
&\Leftrightarrow 43 \cdot 2^{-t} = \frac{180}{50} - 2 \Leftrightarrow 43 \cdot 2^{-t} = 1{,}6 \Leftrightarrow 2^{-t} = \frac{1{,}6}{43} \Leftrightarrow 2^{-t} \approx 0{,}0372
\end{aligned} \]
<p>Dit geeft \(-t = {}^{2}\!\log(0{,}0372)\), dus \(t = -{}^{2}\!\log(0{,}0372) \approx 4{,}75\) (weken).</p>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Zullen volgens deze formule op de lange duur alle fietsers in land L een helm dragen? Zo ja, leg uit waarom. Zo nee, hoeveel procent van de fietsers zal volgens deze formule op de lange duur geen helm dragen?</p>`,
          uitwerking: String.raw`<p>Als \(t\) groot wordt, gaat \(2^{-t} = 0{,}5^t\) naar 0. Dan gaat \(p\) naar \(\dfrac{180}{2 + 0} = 90\).</p>
<p>\(100 - 90 = 10\%\) van de fietsers zal op de lange duur geen helm dragen.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'De haven van Herm',
      intro: String.raw`<p>Herm is één van de kleinere Kanaaleilanden, dat voornamelijk bezocht wordt door dagtoeristen die met een ferry vanaf het nabijgelegen Guernsey komen.<br>De waterstand in de haven van Herm is uiteraard afhankelijk van het tij. Voor een zekere dag wordt deze waterstand gegeven door de formule</p>
\[ H = 4 + 3{,}5\sin\left(\tfrac{1}{2}t\right) \]
<p>In deze formule is \(t\) de tijd in uren met \(t = 0\) om middernacht en is \(H\) de waterstand in meters.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de minimale en de maximale waterstand in de haven van Herm op deze dag?</p>`,
          uitwerking: String.raw`<p>De sinus is maximaal 1 en minimaal \(-1\).</p>
<p>De hoogste waterstand is dus \(4 + 3{,}5 = 7{,}5\) meter en de laagste is \(4 - 3{,}5 = 0{,}5\) meter.</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>De periode van \(H\) is, afgerond op hele minuten, gelijk aan 754.</p>`,
          tekst: String.raw`<p>Laat dit met een berekening zien.</p>`,
          uitwerking: String.raw`<p>De periode in uren is \(\dfrac{2\pi}{\frac{1}{2}} = 4\pi\); de periode in minuten is \(4\pi \cdot 60 \approx 753{,}98\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Als de waterstand in de haven minder dan 1,5 meter is, kunnen de ferry’s niet aanleggen in de haven. Ze wijken dan uit naar een aanlegsteiger aan de kust.<br>Op bovengenoemde dag daalt de waterstand om 7:52 uur (8 minuten voor 8) voor het eerst onder de 1,5 meter.</p>`,
          tekst: String.raw`<p>Bereken het eerste tijdstip na 7:52 uur waarop de ferry’s weer kunnen aanleggen in de haven omdat de waterstand weer boven de 1,5 meter stijgt.</p>`,
          uitwerking: String.raw`<p>7:52 is \(7 \times 60 + 52 = 472\) minuten na \(t = 0\).</p>
<p>Dit is \(472 - \tfrac{1}{2} \cdot 754 = 95\) minuten nadat de waterstand dalend door de 4 meter gaat.</p>
<p>De waterstand gaat dus weer stijgend door de 1,5 meter op 95 minuten voordat hij weer stijgend door de 4 meter gaat, dat is 754 minuten na \(t = 0\).</p>
<p>Dat is op 659 minuten na \(t = 0\), ofwel om 10:59 uur.</p>`,
        },
      ],
    },
  ],
};
