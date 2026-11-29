/* Voorbeeldtentamen Wiskunde A, najaar 2018. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T1 = {
  nr: 1,
  datum: 'najaar 2018, voorbeeld 1',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },        // voorblad: cijfer = behaald aantal punten / 10 + 1
  puntentabel: { 1: 20, 2: 11, 3: 19, 4: 10, 5: 21, 6: 9 },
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
          tekst: String.raw`<p>\(3x^2 - 7x + 2 = 0\)</p>`,
          uitwerking: String.raw`<p>\(3x^2 - 7x + 2 = 0\) geeft \(D = (-7)^2 - 4 \cdot 3 \cdot 2 = 49 - 24 = 25\).</p>
<p>Oplossingen: \(x = \dfrac{7 - 5}{2 \cdot 3} = \dfrac{2}{6} = \dfrac{1}{3}\) en \(x = \dfrac{7 + 5}{2 \cdot 3} = \dfrac{12}{6} = 2\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(2x^4 - 4x^8 = 0\)</p>`,
          uitwerking: String.raw`\[ 2x^4 - 4x^8 = 0 \Leftrightarrow 2x^4(1 - 2x^4) = 0 \Leftrightarrow x^4 = 0 \vee 1 - 2x^4 = 0 \]
<p><i>Of: \(x^4(2 - 4x^4) = 0\).</i></p>
\[ x^4 = 0 \Leftrightarrow x = 0; \quad x^4 = \tfrac{1}{2} \Leftrightarrow x = \pm\left(\tfrac{1}{2}\right)^{\frac{1}{4}} = \pm\sqrt[4]{\tfrac{1}{2}} \approx \pm 0{,}841 \]
<p>De oplossingen zijn \(x = 0\), \(x \approx 0{,}841\) en \(x \approx -0{,}841\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(2 \cdot 4^x - 4 \cdot 8^x = 0\)</p>`,
          uitwerking: String.raw`\[ 2 \cdot 4^x - 4 \cdot 8^x = 0 \Leftrightarrow 2 \cdot 4^x = 4 \cdot 8^x \Leftrightarrow \frac{8^x}{4^x} = \frac{2}{4} \Leftrightarrow 2^x = \tfrac{1}{2} \Leftrightarrow x = -1 \]
<p class="alt">Kan ook:</p>
\[ 2^1 \cdot 2^{2x} = 2^2 \cdot 2^{3x} \Leftrightarrow 2^{1 + 2x} = 2^{2 + 3x} \Leftrightarrow 1 + 2x = 2 + 3x \Leftrightarrow x = -1 \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(2 \cdot 5^x - 30 = 0\)</p>`,
          uitwerking: String.raw`\[ 2 \cdot 5^x - 30 = 0 \Leftrightarrow 2 \cdot 5^x = 30 \Leftrightarrow 5^x = 15 \Leftrightarrow x = {}^{5}\!\log(15) \approx 1{,}683 \]`,
        },
        {
          deel: 'e',
          punten: 4,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = \sqrt{4x - 7}\).<br>\(P\) en \(Q\) zijn de snijpunten van de grafiek van \(f\) en de lijn \(y = \frac{1}{2}x + 1\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de punten \(P\) en \(Q\).</p>`,
          uitwerking: String.raw`\[ \sqrt{4x - 7} = \tfrac{1}{2}x + 1 \Rightarrow 4x - 7 = \left(\tfrac{1}{2}x + 1\right)^2 \Leftrightarrow 4x - 7 = \tfrac{1}{4}x^2 + x + 1 \Leftrightarrow \tfrac{1}{4}x^2 - 3x + 8 = 0 \]
\[ \Leftrightarrow x = \frac{3 + \sqrt{(-3)^2 - 4 \cdot \frac{1}{4} \cdot 8}}{2 \cdot \frac{1}{4}} = \frac{3 + 1}{\frac{1}{2}} = 8 \quad \vee \quad x = \frac{3 - \sqrt{(-3)^2 - 4 \cdot \frac{1}{4} \cdot 8}}{2 \cdot \frac{1}{4}} = \frac{3 - 1}{\frac{1}{2}} = 4 \]
<p><i>Mag ook met \(x^2 - 12x + 32 = 0 \Leftrightarrow (x - 4)(x - 8) = 0\).</i></p>
<p>Controle (na kwadrateren): \(f(4) = \sqrt{9} = 3 = \tfrac{1}{2} \cdot 4 + 1\) en \(f(8) = \sqrt{25} = 5 = \tfrac{1}{2} \cdot 8 + 1\); beide voldoen.</p>
<p>Snijpunten \((4, 3)\) en \((8, 5)\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Het maximale rendement',
      intro: String.raw`<p>Bakker Bert heeft een recept ontwikkeld voor bananentaart. Aangezien hij zelf geen geld heeft, zoekt hij een investeerder om de productie van deze bananentaarten te financieren. Om deze investeerder binnen te halen, vraagt Bert aan zijn vriend registeraccountant Rob om een model te maken waarmee hij de mogelijke winst van de investeerder kan berekenen.</p>
<p>Rob komt met het volgende model:</p>
<ul>
<li>De vaste kosten voor het produceren van de bananentaarten zijn 250 euro.</li>
<li>De variabele kosten per geproduceerde taart zijn 2 euro.</li>
<li>Als de verkoopprijs wordt vastgesteld met de formule \(p(q) = 14{,}00 - 0{,}05q\) (met \(p(q)\) in euro’s en \(q\) het aantal geproduceerde taarten) dan worden alle geproduceerde taarten verkocht.</li>
</ul>
<p>Bert gebruikt inderdaad de formule \(p(q) = 14{,}00 - 0{,}05q\) om de verkoopprijs van de taarten vast te stellen en hij wil weten bij welk aantal geproduceerde taarten de winst maximaal is. Rob rekent hem voor dat de winst in euro’s gegeven wordt door de formule</p>
\[ w(q) = -0{,}05q^2 + 12q - 250 \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Gebruik het verband \(\textit{winst} = \textit{opbrengst} - \textit{totale kosten}\) om aan te tonen dat de hierboven gegeven formule voor de winst correct is.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\textit{Opbrengst} &= q \cdot p(q) = 14q - 0{,}05q^2 \\
\textit{Totale kosten} &= 250 + 2q \\
\textit{winst} &= 14q - 0{,}05q^2 - (250 + 2q) = 14q - 0{,}05q^2 - 250 - 2q = -0{,}05q^2 + 12q - 250
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken met behulp van de afgeleide functie bij welk aantal geproduceerde taarten de winst maximaal is.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
w'(q) &= -0{,}1q + 12 \\
w'(q) = 0 &\Leftrightarrow -0{,}1q + 12 = 0 \Leftrightarrow q = 120
\end{aligned} \]
<p>De winst is maximaal bij 120 taarten.</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>Voor de investeerder is niet alleen de winst, maar ook het rendement op zijn investering van belang. Dit wordt gegeven door de formule</p>
\[ \textit{Rendement} = \frac{\textit{winst}}{\textit{investering}} \times 100\% \]
<p>Het rendement (in %) voor de investeerder in de bananentaarten van bakker Bert als functie van het aantal geproduceerde taarten \(q\) wordt zodoende gegeven door</p>
\[ R(q) = \frac{-5q^2 + 1200q - 25\,000}{250 + 2q} \]`,
          tekst: String.raw`<p>Bereken algebraïsch bij welk aantal geproduceerde taarten het rendement van de investeerder maximaal is.</p>`,
          uitwerking: String.raw`\[ R'(q) = \frac{(-10q + 1200)(250 + 2q) - (-5q^2 + 1200q - 25\,000) \cdot 2}{(250 + 2q)^2} \]
<p>Haakjes wegwerken in de teller geeft</p>
\[ -2500q - 20q^2 + 300\,000 + 2400q + 10q^2 - 2400q + 50\,000 = -10q^2 - 2500q + 350\,000 \]
\[ R'(q) = 0 \Leftrightarrow q^2 + 250q - 35\,000 = 0 \Leftrightarrow (q - 100)(q + 350) = 0 \Leftrightarrow q = 100 \vee q = -350 \]
<p><i>Mag ook met de abc-formule.</i></p>
<p>Alleen \(q = 100\) voldoet. Het rendement is maximaal bij 100 taarten.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Perenteler Paul',
      intro: String.raw`<p>Perenteler Paul is zeer trots op zijn oogst dit jaar. Zijn Conference peren zijn lekkerder en zwaarder dan ooit. Omdat over smaak niet te twisten valt, kijken we in deze opgave alleen naar het gewicht van deze peren. Dit is normaal verdeeld met een gemiddelde van 190 gram met een standaardafwijking van 7 gram.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Bij een keuring worden 10 peren willekeurig gekozen uit de oogst van Paul.</p>`,
          tekst: String.raw`<p>Bereken de kans dat deze 10 peren alle meer dan 190 gram wegen.</p>`,
          uitwerking: String.raw`<p>Voor iedere peer is de kans dat deze meer dan 190 gram weegt gelijk aan \(\frac{1}{2}\).</p>
<p>De kans dat alle 10 peren meer dan 190 gram wegen is dus \(\left(\frac{1}{2}\right)^{10} = \frac{1}{1024} \approx 0{,}000977\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De peren worden verpakt in kistjes van 36 stuks. Het lege gewicht van deze kistjes is normaal verdeeld met een gemiddelde van 500 gram en een standaardafwijking van 20 gram.</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van het totale gewicht van een kistje met 36 peren.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\mu_{\text{totaal}} &= \mu_{\text{peren}} + \mu_{\text{kistje}} = 36 \cdot 190 + 500 = 7340 \text{ gram} \\
\sigma_{\text{totaal}}^2 &= \sigma_{\text{peren}}^2 + \sigma_{\text{kistje}}^2 = 36 \cdot 7^2 + 20^2 = 2164; \quad \sigma_{\text{totaal}} = \sqrt{2164} \approx 46{,}52 \text{ gram}
\end{aligned} \]`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Een controleur merkt op dat veel van de peren die in vraag 3a gekeurd zijn, aangevreten zijn door insecten. Paul denkt dat dat wel meevalt en hij beweert dat 5% van zijn peren aangevreten is. De controleur meent daarentegen dat meer dan 5% van de peren van Paul aangevreten is.</p>
<p>De controleur en Paul besluiten dit meningsverschil te onderwerpen aan een toetsingsprocedure. Daartoe nemen ze een steekproef van 100 aselect gekozen peren uit de oogst van Paul en tellen het aantal aangevreten peren in deze steekproef. Ze spreken daarbij een significantieniveau af van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = 0{,}05\); \(H_1\colon p > 0{,}05\)</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Het resultaat van de steekproef is dat 8 van de 100 peren aangevreten zijn door insecten.</p>`,
          tekst: String.raw`<p>Bereken de kans dat als Paul gelijk heeft, er precies 8 aangevreten peren in de steekproef zitten.</p>`,
          uitwerking: String.raw`<p>\(X\) = het aantal aangevreten peren in de steekproef is binomiaal verdeeld met \(n = 100\) en \(p = 0{,}05\).</p>
\[ P(X = 8) = \binom{100}{8} \cdot 0{,}05^8 \cdot 0{,}95^{92} \approx 0{,}06487 \]`,
        },
        {
          deel: 'e',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Kunt u op grond van uw antwoord op vraag 3d een uitspraak doen in deze toetsingsprocedure? Zo ja, formuleer en motiveer dan deze uitspraak zo nauwkeurig mogelijk. Zo nee, welke kans zou u dan wel berekenen om een uitspraak te kunnen doen?</p>`,
          uitwerking: String.raw`<p>Je zou eigenlijk de overschrijdingskans \(P(X \ge 8)\) moeten berekenen, maar omdat deze kans groter is dan de kans die je bij vraag 3d hebt berekend en die kans op zijn beurt weer groter is dan \(\alpha\), weet je dat \(P(X \ge 8) > \alpha\), dus wordt \(H_0\) niet verworpen. Er is niet genoeg reden om aan te nemen dat meer dan 5% van de peren aangevreten is.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Een golvend dak',
      intro: String.raw`<p>In de figuur hieronder ziet u een dwarsdoorsnede van een sporthal met een golvend dak. Het laagste punt van dit dak bevindt zich op 10 m boven de vloer, het hoogste punt bevindt zich op 12 m boven de vloer. De breedte van de sporthal (dat is de afstand \(LR\)) is 27 meter.</p>
<figure class="tfig"><svg viewBox="0 64 520 216" role="img" aria-label="Dwarsdoorsnede van de sporthal: verticale muren in L en R, een golvend dak met eerst een top, dan een dal in het midden en weer een top; boven Q een horizontale gestreepte kabel tussen twee punten van het dak; bij P de hoogte H(x) op afstand x van L"><defs><marker id="t1pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<path d="M448 96 L448 250 L70 250 L70 96" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
<path d="M70 96 L71.4 95.5 L72.8 95 L74.2 94.5 L75.6 94.1 L77 93.6 L78.4 93.1 L79.8 92.6 L81.2 92.1 L82.6 91.7 L84 91.2 L85.4 90.8 L86.8 90.3 L88.2 89.9 L89.6 89.4 L91 89 L92.4 88.6 L93.8 88.2 L95.2 87.8 L96.6 87.4 L98 87 L99.4 86.6 L100.8 86.3 L102.2 85.9 L103.6 85.6 L105 85.3 L106.4 85 L107.8 84.7 L109.2 84.4 L110.6 84.1 L112 83.9 L113.4 83.6 L114.8 83.4 L116.2 83.2 L117.6 83 L119 82.8 L120.4 82.7 L121.8 82.5 L123.2 82.4 L124.6 82.3 L126 82.2 L127.4 82.1 L128.8 82.1 L130.2 82 L131.6 82 L133 82 L134.4 82 L135.8 82 L137.2 82.1 L138.6 82.1 L140 82.2 L141.4 82.3 L142.8 82.4 L144.2 82.5 L145.6 82.7 L147 82.8 L148.4 83 L149.8 83.2 L151.2 83.4 L152.6 83.6 L154 83.9 L155.4 84.1 L156.8 84.4 L158.2 84.7 L159.6 85 L161 85.3 L162.4 85.6 L163.8 85.9 L165.2 86.3 L166.6 86.6 L168 87 L169.4 87.4 L170.8 87.8 L172.2 88.2 L173.6 88.6 L175 89 L176.4 89.4 L177.8 89.9 L179.2 90.3 L180.6 90.8 L182 91.2 L183.4 91.7 L184.8 92.1 L186.2 92.6 L187.6 93.1 L189 93.6 L190.4 94.1 L191.8 94.5 L193.2 95 L194.6 95.5 L196 96 L197.4 96.5 L198.8 97 L200.2 97.5 L201.6 97.9 L203 98.4 L204.4 98.9 L205.8 99.4 L207.2 99.9 L208.6 100.3 L210 100.8 L211.4 101.2 L212.8 101.7 L214.2 102.1 L215.6 102.6 L217 103 L218.4 103.4 L219.8 103.8 L221.2 104.2 L222.6 104.6 L224 105 L225.4 105.4 L226.8 105.7 L228.2 106.1 L229.6 106.4 L231 106.7 L232.4 107 L233.8 107.3 L235.2 107.6 L236.6 107.9 L238 108.1 L239.4 108.4 L240.8 108.6 L242.2 108.8 L243.6 109 L245 109.2 L246.4 109.3 L247.8 109.5 L249.2 109.6 L250.6 109.7 L252 109.8 L253.4 109.9 L254.8 109.9 L256.2 110 L257.6 110 L259 110 L260.4 110 L261.8 110 L263.2 109.9 L264.6 109.9 L266 109.8 L267.4 109.7 L268.8 109.6 L270.2 109.5 L271.6 109.3 L273 109.2 L274.4 109 L275.8 108.8 L277.2 108.6 L278.6 108.4 L280 108.1 L281.4 107.9 L282.8 107.6 L284.2 107.3 L285.6 107 L287 106.7 L288.4 106.4 L289.8 106.1 L291.2 105.7 L292.6 105.4 L294 105 L295.4 104.6 L296.8 104.2 L298.2 103.8 L299.6 103.4 L301 103 L302.4 102.6 L303.8 102.1 L305.2 101.7 L306.6 101.2 L308 100.8 L309.4 100.3 L310.8 99.9 L312.2 99.4 L313.6 98.9 L315 98.4 L316.4 97.9 L317.8 97.5 L319.2 97 L320.6 96.5 L322 96 L323.4 95.5 L324.8 95 L326.2 94.5 L327.6 94.1 L329 93.6 L330.4 93.1 L331.8 92.6 L333.2 92.1 L334.6 91.7 L336 91.2 L337.4 90.8 L338.8 90.3 L340.2 89.9 L341.6 89.4 L343 89 L344.4 88.6 L345.8 88.2 L347.2 87.8 L348.6 87.4 L350 87 L351.4 86.6 L352.8 86.3 L354.2 85.9 L355.6 85.6 L357 85.3 L358.4 85 L359.8 84.7 L361.2 84.4 L362.6 84.1 L364 83.9 L365.4 83.6 L366.8 83.4 L368.2 83.2 L369.6 83 L371 82.8 L372.4 82.7 L373.8 82.5 L375.2 82.4 L376.6 82.3 L378 82.2 L379.4 82.1 L380.8 82.1 L382.2 82 L383.6 82 L385 82 L386.4 82 L387.8 82 L389.2 82.1 L390.6 82.1 L392 82.2 L393.4 82.3 L394.8 82.4 L396.2 82.5 L397.6 82.7 L399 82.8 L400.4 83 L401.8 83.2 L403.2 83.4 L404.6 83.6 L406 83.9 L407.4 84.1 L408.8 84.4 L410.2 84.7 L411.6 85 L413 85.3 L414.4 85.6 L415.8 85.9 L417.2 86.3 L418.6 86.6 L420 87 L421.4 87.4 L422.8 87.8 L424.2 88.2 L425.6 88.6 L427 89 L428.4 89.4 L429.8 89.9 L431.2 90.3 L432.6 90.8 L434 91.2 L435.4 91.7 L436.8 92.1 L438.2 92.6 L439.6 93.1 L441 93.6 L442.4 94.1 L443.8 94.5 L445.2 95 L446.6 95.5 L448 96" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="91" y1="250" x2="91" y2="89" stroke="#9aa0b4" stroke-width="1.5" stroke-dasharray="2 3"/>
<line x1="91" y1="89" x2="175" y2="89" stroke="#4b4f63" stroke-width="2.5" stroke-dasharray="8 5"/>
<line x1="238" y1="250" x2="238" y2="110.1" stroke="#9aa0b4" stroke-width="1.5" stroke-dasharray="2 3" marker-start="url(#t1pijl)" marker-end="url(#t1pijl)"/>
<text x="246" y="160" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">H(x)</text>
<line x1="72" y1="208" x2="236" y2="208" stroke="#9aa0b4" stroke-width="1.5" stroke-dasharray="2 3" marker-start="url(#t1pijl)" marker-end="url(#t1pijl)"/>
<text x="154" y="200" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic" text-anchor="middle">x</text>
<circle cx="70" cy="250" r="4.5" fill="#2563eb"/>
<text x="70" y="270" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">L</text>
<circle cx="91" cy="250" r="4.5" fill="#2563eb"/>
<text x="91" y="270" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">Q</text>
<circle cx="238" cy="250" r="4.5" fill="#4b4f63"/>
<text x="238" y="270" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">P</text>
<circle cx="448" cy="250" r="4.5" fill="#2563eb"/>
<text x="448" y="270" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">R</text></svg></figure>
<p>De hoogte van het dak boven een zeker punt \(P\) op de vloer is een functie van de afstand \(x\) van dat punt tot punt \(L\). Bij deze functie past een formule van de vorm</p>
\[ H(x) = A + B\sin(Cx) \]
<p>met \(H\) en \(x\) in meters.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Laat zien dat de hoogte van het dak boven punt \(L\) gelijk is aan \(A\) en bereken deze hoogte, dat wil zeggen: de waarde van \(A\).</p>`,
          uitwerking: String.raw`<p>De hoogte boven \(L\) wordt gegeven door \(H(0) = A + B\sin(0) = A + B \cdot 0 = A\).</p>
<p>\(A\) is de evenwichtsstand.</p>
<p>De grootste hoogte is 12 m, de kleinste hoogte is 10 m. De evenwichtsstand \(A\) is dus 11 m.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Gegeven wordt verder dat de hoogte van het dak boven punt \(R\) ook gelijk is aan \(A\).</p>`,
          tekst: String.raw`<p>Bereken nu waarden van \(B\) en \(C\) die bij bovenstaande beschrijving passen.</p>`,
          uitwerking: String.raw`<p>De amplitude \(B\) is het verschil tussen grootste hoogte en evenwichtsstand, dat is 1 m.</p>
<p>\(27 \text{ m} = 1{,}5\) periode, de periode is dus 18 m.</p>
<p>Dit geeft \(C = \dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{18} = \dfrac{1}{9}\pi \;(\approx 0{,}349)\).</p>`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>Punt \(Q\) ligt op de vloer tussen punt \(L\) en punt \(R\) op 1,5 meter van punt \(L\).<br>Recht boven punt \(Q\) is een kabel aan het dak bevestigd, die horizontaal in het vlak van de doorsnede loopt. Het andere eind van deze kabel is ook aan het dak bevestigd, zie de gestreepte lijn in de figuur hierboven.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de lengte van deze kabel.</p>`,
          uitwerking: String.raw`<p>Boven punt \(L\) (bij \(x = 0\)) is de hoogte gelijk aan de evenwichtsstand van 11 m.</p>
<p>Een halve periode, dus 9 m verder, is de hoogte weer 11 m.</p>
<p>Door de symmetrie is de hoogte 1,5 m links van dit punt gelijk aan de hoogte 1,5 m rechts van punt \(L\).</p>
<p>Dat is 7,5 m rechts van punt \(L\), dus 6 m rechts van het begin van de kabel. De kabel is 6 m lang.</p>
<p><i>Je kunt het antwoord ook vinden door de vergelijking \(H(x) = H(1{,}5) = 11{,}5\) op te lossen en na te gaan welke van de oplossingen aan de omschrijving voldoet. Dit valt echter buiten de leerstof wiskunde A.</i></p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Twee groeimodellen',
      intro: String.raw`<p>De firma Fooglebook heeft een nieuwe app ontwikkeld. Fooglebook heeft modellen laten maken voor het aantal gebruikers van deze app en voor de inkomsten die de firma daarbij genereert. Het eerste model gaat uit van 5000 gebruikers bij de introductie en een groei van het aantal gebruikers met 10% per maand.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de tijd waarin het aantal gebruikers volgens dit model verdubbelt.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 1 maand is \(g = 1 + \frac{10}{100} = 1{,}1\).</p>
<p>Voor de verdubbelingstijd \(T\) geldt \(g^T = 2\).</p>
<p>Dit geeft \(1{,}1^T = 2 \Leftrightarrow T = {}^{1{,}1}\!\log(2) \approx 7{,}27\) maanden.</p>
<p><i>Mag ook door de vergelijking \(5000 \cdot 1{,}1^t = 10\,000\) op te lossen.</i></p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De inkomsten die het gebruik van deze app volgens dit model per maand genereert worden gegeven door de formule \(I(n) = 10\,000 + 400n\).<br>In deze formule geeft \(I(n)\) de inkomsten in euro’s in maand \(n\) met \(n = 1\) in de maand waarin de app geïntroduceerd wordt.</p>`,
          tekst: String.raw`<p>Bereken, zonder de inkomsten voor iedere maand afzonderlijk uit te rekenen, de totale inkomsten die deze app volgens dit model in de eerste twee jaar na de introductie genereert. (1 jaar = 12 maanden).</p>`,
          uitwerking: String.raw`<p>De inkomsten in euro per maand vormen een rekenkundige rij met \(I(1) = 10\,000 + 400 = 10\,400\) en \(I(24) = 10\,000 + 400 \cdot 24 = 19\,600\).</p>
<p>De som van de eerste 24 termen is dan \(\frac{1}{2} \cdot 24 \cdot \big(I(1) + I(24)\big) = \frac{1}{2} \cdot 24 \cdot (10\,400 + 19\,600) = 360\,000\).</p>
<p>De totale inkomsten zijn € 360 000.</p>`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>Volgens dit eerste model zal het aantal gebruikers steeds sneller toenemen en bovendien zal het op den duur boven iedere grens uitstijgen. Omdat dit niet realistisch is, wordt een ander model ontwikkeld waarin het aantal gebruikers eerst stijgt, maar daarna afvlakt tot een grenswaarde. Het aantal gebruikers wordt volgens dit tweede model gegeven door de formule \(A(t) = 5000 \cdot (100 - 99 \cdot \mathrm{e}^{-0{,}5t})\).<br>In deze formule is \(A(t)\) het aantal gebruikers en \(t\) de tijd in maanden met \(t = 0\) op het moment dat de app geïntroduceerd wordt.</p>`,
          tekst: String.raw`<p>Bereken de grenswaarde van het aantal gebruikers volgens het tweede model.</p>`,
          uitwerking: String.raw`<p>Op den duur wordt \(\mathrm{e}^{-0{,}5t}\) vrijwel 0.</p>
<p>De grenswaarde is dus \(5000 \cdot (100 - 0) = 500\,000\).</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de groeisnelheid van het aantal gebruikers volgens het tweede model op \(t = 12\). (groeisnelheid = afgeleide groeifunctie).</p>`,
          uitwerking: String.raw`\[ A(t) = 5000 \cdot (100 - 99 \cdot \mathrm{e}^{-0{,}5t}) = 500\,000 - 495\,000 \cdot \mathrm{e}^{-0{,}5t} \]
<p>geeft \(A'(t) = -495\,000 \cdot (-0{,}5 \cdot \mathrm{e}^{-0{,}5t}) = 247\,500 \cdot \mathrm{e}^{-0{,}5t}\).</p>
<p>Hieruit volgt \(A'(12) = 247\,500 \cdot \mathrm{e}^{-6} \approx 613{,}49\) gebruikers per maand.</p>`,
        },
        {
          deel: 'e',
          punten: 4,
          voor: String.raw`<p>De formule \(A = 5000 \cdot (100 - 99 \cdot \mathrm{e}^{-0{,}5t})\) kan worden omgezet naar een formule waarmee je het tijdstip kun berekenen als het aantal gebruikers bekend is.</p>`,
          tekst: String.raw`<p>Bereken deze formule en bepaal met behulp van deze formule het tijdstip waarop de app volgens het tweede model 495 000 gebruikers heeft.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
A = 5000 \cdot (100 - 99 \cdot \mathrm{e}^{-0{,}5t}) &\Leftrightarrow 100 - 99 \cdot \mathrm{e}^{-0{,}5t} = \frac{1}{5000}A \Leftrightarrow -99 \cdot \mathrm{e}^{-0{,}5t} = \frac{1}{5000}A - 100 \\
&\Leftrightarrow \mathrm{e}^{-0{,}5t} = \frac{100}{99} - \frac{1}{495\,000}A \Leftrightarrow -0{,}5t = \ln\left(\frac{100}{99} - \frac{1}{495\,000}A\right) \Leftrightarrow t = -2\ln\left(\frac{100}{99} - \frac{1}{495\,000}A\right)
\end{aligned} \]
<p>\(A = 495\,000\) geeft dan \(t = -2\ln\left(\frac{100}{99} - 1\right) \approx 9{,}19\) maanden.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Drie dobbelstenen',
      intro: String.raw`<p>Jeroen staat op de vrijmarkt met het volgende spel:</p>
<ul>
<li>een speler betaalt een inzet aan Jeroen en werpt vervolgens met drie dobbelstenen</li>
<li>als de speler drie vijven gooit betaalt Jeroen 50 euro aan de speler</li>
<li>bij twee vijven betaalt Jeroen 8 euro aan de speler</li>
<li>bij één vijf betaalt Jeroen 2 euro aan de speler</li>
<li>als er geen enkele vijf gegooid wordt is de speler zijn inzet kwijt.</li>
</ul>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Laat zien dat de kans dat de speler 8 euro uitbetaald krijgt, gelijk is aan \(\frac{15}{216}\).</p>`,
          uitwerking: String.raw`<p>\(P(5, 5, \text{geen } 5) = \frac{1}{6} \cdot \frac{1}{6} \cdot \frac{5}{6} = \frac{5}{216}\)</p>
<p>Er zijn 3 combinaties met twee keer 5 en 1 keer een andere uitkomst, de gevraagde kans is dus inderdaad \(3 \cdot \frac{5}{216} = \frac{15}{216}\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Maak een kansverdeling van de uitbetaling per spel en bereken hoe groot de inzet van de speler minimaal moet zijn om te bereiken dat Jeroen naar verwachting winst zal maken met dit spel.</p>`,
          uitwerking: String.raw`<p>De kans op drie vijven is \(\left(\frac{1}{6}\right)^3 = \frac{1}{216}\), de kans op geen enkele vijf is \(\left(\frac{5}{6}\right)^3 = \frac{125}{216}\).</p>
<p>De kans op één vijf is \(\frac{75}{216}\) \(\left(= 1 - \left(\frac{125}{216} + \frac{15}{216} + \frac{1}{216}\right) = 3 \cdot \frac{1}{6} \cdot \left(\frac{5}{6}\right)^2\right)\).</p>
<p>De kansverdeling van de uitbetaling \(U\) (in euro) is dus</p>
<table class="ttab"><thead><tr><th>\(u\)</th><th>0</th><th>2</th><th>8</th><th>50</th></tr></thead><tbody><tr><td>\(P(U = u)\)</td><td>\(\frac{125}{216}\)</td><td>\(\frac{75}{216}\)</td><td>\(\frac{15}{216}\)</td><td>\(\frac{1}{216}\)</td></tr></tbody></table>
<p>Dit geeft \(E(U) = 0 + 2 \cdot \frac{75}{216} + 8 \cdot \frac{15}{216} + 50 \cdot \frac{1}{216} = \frac{320}{216} \approx 1{,}481\).</p>
<p>De inzet moet minimaal € 1,49 zijn.</p>`,
        },
      ],
    },
  ],
};
