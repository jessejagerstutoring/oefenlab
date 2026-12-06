/* Voorbeeldtentamen Wiskunde A, 17 juli 2021. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T9 = {
  nr: 9,
  datum: '17 juli 2021',
  duur: 140,
  cijfer: { deler: 8, plus: 1 },
  puntentabel: { 1: 15, 2: 10, 3: 15, 4: 13, 5: 11, 6: 8 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche berekeningen',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^4 + 2x^3 - 2x^2 + 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaten van de punten op de grafiek van \(f\) waar de raaklijn horizontaal loopt.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 4x^3 + 6x^2 - 4x \\
f'(x) = 0 &\Leftrightarrow x \cdot (4x^2 + 6x - 4) = 0 \Leftrightarrow x = 0 \vee 4x^2 + 6x - 4 = 0 \\
4x^2 + 6x - 4 = 0 &\Leftrightarrow x = \frac{-6 \pm \sqrt{36 + 64}}{8} = \frac{-6 \pm 10}{8} \Leftrightarrow x = -\frac{16}{8} = -2 \vee x = \frac{4}{8} = \frac{1}{2}
\end{aligned} \]
<p class="alt">Kan ook met de abc-formule in \(2x^2 + 3x - 2 = 0\) of met ontbinden in factoren:</p>
\[ \begin{aligned}
4x^2 + 6x - 4 = 0 &\Leftrightarrow (2x)^2 + 3 \cdot 2x - 4 = 0 \Leftrightarrow (2x - 1)(2x + 4) = 0 \\
2x^2 + 3x - 2 = 0 &\Leftrightarrow (2x - 1)(x + 2) = 0
\end{aligned} \]
<p>Oplossingen: \(x = 0\), \(x = -2\) en \(x = \frac{1}{2}\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De functies \(g\) en \(h\) worden gegeven door \(g(x) = 3 \cdot 2^x\) en \(h(x) = 12^x\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaat van het snijpunt van de grafieken van \(g\) en \(h\). Geef een benadering van uw antwoord afgerond op twee cijfers achter de komma.</p>`,
          uitwerking: String.raw`\[ 3 \cdot 2^x = 12^x \Leftrightarrow \frac{12^x}{2^x} = 3 \Leftrightarrow \left(\frac{12}{2}\right)^x = 3 \Leftrightarrow 6^x = 3 \Leftrightarrow x = {}^{6}\!\log 3 \approx 0{,}61 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>De functie \(k\) wordt gegeven door \(k(x) = \sqrt{3x^2 - 4}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor \(k'(x) = 3\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
k'(x) = 3 &\Leftrightarrow \frac{6x}{2\sqrt{3x^2 - 4}} = 3 \Leftrightarrow \frac{3x}{\sqrt{3x^2 - 4}} = 3 \Leftrightarrow x = \sqrt{3x^2 - 4} \\
&\Rightarrow x^2 = 3x^2 - 4 \Leftrightarrow 2x^2 = 4 \Leftrightarrow x^2 = 2 \Leftrightarrow x = \sqrt{2} \vee x = -\sqrt{2}
\end{aligned} \]
<p>\(x = -\sqrt{2}\) voldoet niet (want \(k'(-\sqrt{2}) = -3\)), dus de enige oplossing is \(x = \sqrt{2}\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'De verspreiding van een griepvirus',
      intro: String.raw`<p>In normale winters ontstaat vaak een nieuwe variant van het griepvirus. In een zeker jaar wordt het percentage van de bevolking van land L dat ziek thuis moet blijven omdat ze besmet zijn met de nieuwe variant van het griepvirus van dat jaar, gemodelleerd met de formule</p>
\[ P = \frac{100t}{400 + t^2} \]
<p>met \(t\) in dagen.</p>
<p>In de figuur hieronder ziet u de grafiek van \(P\) die bij deze formule past.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van P tegen t: stijgt snel vanaf t = 0 naar een top en daalt daarna langzaam">
<defs><marker id="t9pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="70" y1="200" x2="505" y2="200" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t9pijl2)"/>
<line x1="70" y1="200" x2="70" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t9pijl2)"/>
<text x="78" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">P</text>
<text x="494" y="220" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M70.0 200.0 L72.2 185.3 L74.4 170.8 L76.6 156.8 L78.8 143.3 L81.1 130.7 L83.3 118.9 L85.5 108.1 L87.7 98.4 L89.9 89.7 L92.1 82.1 L94.3 75.6 L96.5 70.0 L98.7 65.4 L100.9 61.6 L103.2 58.6 L105.4 56.3 L107.6 54.6 L109.8 53.5 L112.0 52.9 L114.2 52.7 L116.4 52.9 L118.6 53.3 L120.8 54.1 L123.1 55.1 L125.3 56.3 L127.5 57.6 L129.7 59.1 L131.9 60.6 L134.1 62.3 L136.3 64.0 L138.5 65.8 L140.7 67.6 L142.9 69.4 L145.2 71.2 L147.4 73.1 L149.6 74.9 L151.8 76.7 L154.0 78.6 L156.2 80.4 L158.4 82.1 L160.6 83.9 L162.8 85.6 L165.1 87.3 L167.3 89.0 L169.5 90.6 L171.7 92.3 L173.9 93.8 L176.1 95.4 L178.3 96.9 L180.5 98.4 L182.7 99.9 L184.9 101.3 L187.2 102.7 L189.4 104.0 L191.6 105.4 L193.8 106.7 L196.0 107.9 L198.2 109.2 L200.4 110.4 L202.6 111.6 L204.8 112.8 L207.1 113.9 L209.3 115.0 L211.5 116.1 L213.7 117.2 L215.9 118.2 L218.1 119.2 L220.3 120.2 L222.5 121.2 L224.7 122.2 L226.9 123.1 L229.2 124.0 L231.4 124.9 L233.6 125.8 L235.8 126.6 L238.0 127.5 L240.2 128.3 L242.4 129.1 L244.6 129.9 L246.8 130.7 L249.1 131.4 L251.3 132.2 L253.5 132.9 L255.7 133.6 L257.9 134.3 L260.1 135.0 L262.3 135.7 L264.5 136.3 L266.7 137.0 L268.9 137.6 L271.2 138.2 L273.4 138.8 L275.6 139.4 L277.8 140.0 L280.0 140.6 L282.2 141.2 L284.4 141.7 L286.6 142.3 L288.8 142.8 L291.1 143.3 L293.3 143.9 L295.5 144.4 L297.7 144.9 L299.9 145.4 L302.1 145.8 L304.3 146.3 L306.5 146.8 L308.7 147.2 L310.9 147.7 L313.2 148.1 L315.4 148.6 L317.6 149.0 L319.8 149.4 L322.0 149.9 L324.2 150.3 L326.4 150.7 L328.6 151.1 L330.8 151.5 L333.1 151.8 L335.3 152.2 L337.5 152.6 L339.7 153.0 L341.9 153.3 L344.1 153.7 L346.3 154.0 L348.5 154.4 L350.7 154.7 L352.9 155.1 L355.2 155.4 L357.4 155.7 L359.6 156.0 L361.8 156.4 L364.0 156.7 L366.2 157.0 L368.4 157.3 L370.6 157.6 L372.8 157.9 L375.1 158.2 L377.3 158.5 L379.5 158.8 L381.7 159.0 L383.9 159.3 L386.1 159.6 L388.3 159.9 L390.5 160.1 L392.7 160.4 L394.9 160.6 L397.2 160.9 L399.4 161.2 L401.6 161.4 L403.8 161.6 L406.0 161.9 L408.2 162.1 L410.4 162.4 L412.6 162.6 L414.8 162.8 L417.1 163.1 L419.3 163.3 L421.5 163.5 L423.7 163.7 L425.9 164.0 L428.1 164.2 L430.3 164.4 L432.5 164.6 L434.7 164.8 L436.9 165.0 L439.2 165.2 L441.4 165.4 L443.6 165.6 L445.8 165.8 L448.0 166.0 L450.2 166.2 L452.4 166.4 L454.6 166.6 L456.8 166.8 L459.1 166.9 L461.3 167.1 L463.5 167.3 L465.7 167.5 L467.9 167.7 L470.1 167.8 L472.3 168.0 L474.5 168.2 L476.7 168.3 L478.9 168.5 L481.2 168.7 L483.4 168.8 L485.6 169.0 L487.8 169.2 L490.0 169.3" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het maximale percentage van de bevolking van land L dat ziek thuis moet blijven omdat ze besmet zijn met deze nieuwe variant van het griepvirus.</p>`,
          uitwerking: String.raw`\[ \frac{\mathrm{d}P}{\mathrm{d}t} = \frac{100 \cdot (400 + t^2) - 100t \cdot 2t}{(400 + t^2)^2} \]
\[ \frac{\mathrm{d}P}{\mathrm{d}t} = 0 \Leftrightarrow 100 \cdot (400 + t^2 - 2t^2) = 0 \Leftrightarrow 400 - t^2 = 0 \Leftrightarrow t^2 = 400 \]
<p>Dit geeft \(t = 20\) (want \(t \ge 0\)) en \(P = \dfrac{100 \cdot 20}{400 + 400} = \dfrac{2000}{800} = 2{,}5\).</p>
<p>Het maximale percentage is dus \(2{,}5\%\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal dagen waarop meer dan 2% van de bevolking van land L ziek thuis moet blijven omdat ze besmet zijn met deze nieuwe variant van het griepvirus.</p>`,
          uitwerking: String.raw`\[ P = 2 \Leftrightarrow 100t = 2(400 + t^2) \Leftrightarrow 100t = 800 + 2t^2 \Leftrightarrow 2t^2 - 100t + 800 = 0 \]
<p>De oplossingen van deze vergelijking zijn \(t = 10\) en \(t = 40\).</p>
<p class="alt">Kan met:</p>
\[ t^2 - 50t + 400 = 0 \Leftrightarrow (t - 10)(t - 40) = 0 \]
<p>of met de abc-formule.</p>
<p>Het percentage is dus \(40 - 10 = 30\) dagen boven de 2.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Twee dobbelstenen',
      intro: String.raw`<p>Bij een spelletje wordt geworpen met twee dobbelstenen. Een van deze dobbelstenen is een gewone dobbelsteen, met zes vlakken waarop de cijfers 1 t/m 6 staan. De andere is een speciale dobbelsteen: deze heeft ook zes vlakken maar op een van de vlakken staat het cijfer 1, op twee zijvlakken staat het cijfer 2, en op de drie andere zijvlakken staat het cijfer 3. Bij elke ronde van het spelletje wordt eenmaal met de ene en eenmaal met de andere dobbelsteen gegooid en vervolgens wordt de som van de geworpen cijfers geteld.</p>
<p>In vraag a en b nemen we aan dat beide dobbelstenen “eerlijk” zijn, dat wil zeggen dat elk vlak evenveel kans heeft om geworpen te worden.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de som van de cijfers op de beide dobbelstenen gelijk is aan 7.</p>`,
          uitwerking: String.raw`<p>De som is 7 bij de uitkomsten \(6 + 1\), \(5 + 2\) en \(4 + 3\) (gewone + speciale dobbelsteen).</p>
\[ P(6 + 1) = \tfrac{1}{6} \cdot \tfrac{1}{6}; \quad P(5 + 2) = \tfrac{1}{6} \cdot \tfrac{2}{6}; \quad P(4 + 3) = \tfrac{1}{6} \cdot \tfrac{3}{6} \]
<p>De gevraagde kans is dus</p>
\[ \tfrac{1}{6} \cdot \tfrac{1}{6} + \tfrac{1}{6} \cdot \tfrac{2}{6} + \tfrac{1}{6} \cdot \tfrac{3}{6} = \tfrac{1}{36} + \tfrac{2}{36} + \tfrac{3}{36} = \tfrac{6}{36} \quad \left(= \tfrac{1}{6} \approx 0{,}1667\right) \]
<p class="alt">Kan ook:</p>
<p>Maak een kruistabel met \(6 \times 6\) uitkomsten en geef aan dat de som 7 is bij 6 van de 36 uitkomsten in deze tabel.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Twee kinderen, Astrid en Bartje, doen het volgende spelletje. In elke ronde wordt eenmaal met beide dobbelstenen gegooid; als de som van de cijfers op de twee dobbelstenen even is krijgt Astrid een punt, en als die som oneven is, krijgt Bartje een punt. Wie het eerst drie punten heeft verzameld, heeft gewonnen.</p>`,
          tekst: String.raw`<p>Bereken de kans dat dit spelletje in precies vier ronden is afgelopen.</p>`,
          uitwerking: String.raw`\[ P(\text{even som}) = P(\text{oneven} + \text{oneven}) + P(\text{even} + \text{even}) = \tfrac{3}{6} \cdot \tfrac{4}{6} + \tfrac{3}{6} \cdot \tfrac{2}{6} = \tfrac{18}{36} = \tfrac{1}{2} \]
<p>De kans op een oneven som is (dus) ook \(\frac{1}{2}\).</p>
<p class="alt">Kan ook:</p>
<p>Geef aan dat de som bij de helft van de vakjes in de \(6 \times 6\) kruistabel even is.</p>
<p>Het spelletje is precies in de vierde ronde afgelopen bij de volgende winnaars per ronde (A = Astrid, B = Bartje):</p>
<p>AABA; ABAA; BAAA; BBAB; BABB; ABBB</p>
<p>Voor elk van deze mogelijkheden is de kans \(\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2}\).</p>
<p>De gevraagde kans is dus \(6 \cdot \left(\frac{1}{2}\right)^4 = \frac{6}{16} = \frac{3}{8}\).</p>`,
        },
        {
          deel: 'c',
          punten: 1,
          voor: String.raw`<p>Na verloop van tijd blijkt dat de som van de cijfers minder vaak gelijk is aan 7 dan op grond van de uitkomst van vraag a verwacht mag worden. Astrid vermoedt dat dit komt omdat bij de speciale dobbelsteen de kans dat het cijfer 1 geworpen wordt groter is dan bij een eerlijke dobbelsteen. Om dit te toetsen werpt zij 36 keer met deze dobbelsteen. In deze 36 worpen wordt 10 keer het cijfer 1 geworpen.</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0\colon\ p = \tfrac{1}{6}; \quad H_1\colon\ p > \tfrac{1}{6} \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat als de speciale dobbelsteen eerlijk is, het cijfer 1 in 10 van de 36 keer geworpen wordt.</p>`,
          uitwerking: String.raw`<p>Bij een eerlijke dobbelsteen is \(X\), het aantal keer dat 1 geworpen wordt, binomiaal verdeeld met \(n = 36\) en \(p = \frac{1}{6}\).</p>
\[ P(X = 10) = \binom{36}{10} \cdot \left(\tfrac{1}{6}\right)^{10} \cdot \left(\tfrac{5}{6}\right)^{26} = 254\,186\,856 \cdot \frac{5^{26}}{6^{36}} \approx 0{,}03672 \]
<p>Mag in één keer op de rekenmachine.</p>`,
        },
        {
          deel: 'e',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Kunt u op grond van uw antwoord van vraag d een conclusie trekken voor deze toetsingsprocedure? Zo ja, formuleer en motiveer deze conclusie, zo nee, leg uit waarom niet.</p>`,
          uitwerking: String.raw`<p>Nee. Om een conclusie te kunnen trekken moet je ook de onbetrouwbaarheidsdrempel weten en moet je de overschrijdingskans \(P(X \ge 10)\) weten. Eén van beide redenen volstaat!</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Zeearenden in Nederland',
      intro: String.raw`<p>Zeearenden hebben de bijnaam ‘vliegende deuren’ vanwege hun enorme en massieve vleugels die een spanbreedte kunnen hebben van bijna 2,5 meter. Gedurende een lange periode kwamen zeearenden niet in Nederland voor, tot in 2006 een eerste zeearendenpaar zich in de Oostvaardersplassen vestigde.</p>
<p>In elf jaar tijd, van 2009 tot en met 2020, is het aantal broedparen echter bij benadering exponentieel toegenomen van 2 naar 15. We gebruiken daarom een model met een exponentieel verband tussen het aantal broedparen \(A\) en de tijd in jaren \(t\), met \(A = 2\) op \(t = 0\) en \(A = 15\) op \(t = 11\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch met hoeveel procent per jaar het aantal broedparen volgens dit model is toegenomen van 2009 tot 2020.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 11 jaar is \(\frac{15}{2}\), de groeifactor over één jaar is dus \(\sqrt[11]{\frac{15}{2}}\).</p>
<p>Dit is (afgerond) gelijk aan \(1{,}201022\).</p>
<p>Het bijbehorende groeipercentage is \((1{,}201022 - 1) \times 100 = 20{,}1022\%\).</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Nadat een jonge zeearend uit het ei gekomen is (dit noemt men de geboortedag), duurt het 70 tot 90 dagen totdat het jong het nest verlaat. Deze tijdsperiode noemt men de uitvliegtijd en deze is normaal verdeeld met gemiddelde \(\mu = 80\) dagen en standaardafwijking \(\sigma = \frac{10}{3}\) dagen.</p>
<figure class="tfig"><svg viewBox="0 0 520 250" role="img" aria-label="normale kromme met verticale lijnen bij mu min 2 sigma, mu min sigma, mu min een half sigma, mu, mu plus een half sigma, mu plus sigma en mu plus 2 sigma, met de oppervlakten van de stukken; het stuk tussen mu plus een half sigma en mu plus sigma is gekleurd">
<path d="M294.8 190 L294.8 48.8 L296.6 50.6 L298.3 52.5 L300.1 54.4 L301.8 56.4 L303.6 58.4 L305.3 60.5 L307.0 62.6 L308.8 64.8 L310.5 67.0 L312.3 69.2 L314.0 71.5 L315.8 73.8 L317.5 76.2 L319.2 78.5 L321.0 80.9 L322.7 83.3 L324.5 85.7 L326.2 88.1 L328.0 90.5 L329.7 93.0 L329.7 190 Z" fill="#c7d7fb" stroke="none"/>
<line x1="20" y1="190" x2="500" y2="190" stroke="#9aa0b4" stroke-width="1.5"/>
<g stroke="#9aa0b4" stroke-width="1.5">
<line x1="120.6" y1="168.3" x2="120.6" y2="198"/>
<line x1="190.3" y1="93.0" x2="190.3" y2="198"/>
<line x1="225.2" y1="48.8" x2="225.2" y2="222"/>
<line x1="260.0" y1="30.0" x2="260.0" y2="198"/>
<line x1="294.8" y1="48.8" x2="294.8" y2="222"/>
<line x1="329.7" y1="93.0" x2="329.7" y2="198"/>
<line x1="399.4" y1="168.3" x2="399.4" y2="198"/>
</g>
<path d="M30.0 189.3 L33.5 189.2 L37.0 189.0 L40.5 188.9 L43.9 188.7 L47.4 188.5 L50.9 188.2 L54.4 187.9 L57.9 187.6 L61.4 187.2 L64.8 186.8 L68.3 186.4 L71.8 185.8 L75.3 185.2 L78.8 184.6 L82.3 183.8 L85.8 183.0 L89.2 182.0 L92.7 181.0 L96.2 179.9 L99.7 178.6 L103.2 177.3 L106.7 175.8 L110.2 174.1 L113.6 172.4 L117.1 170.4 L120.6 168.3 L124.1 166.1 L127.6 163.7 L131.1 161.1 L134.5 158.3 L138.0 155.4 L141.5 152.3 L145.0 149.0 L148.5 145.5 L152.0 141.9 L155.5 138.1 L158.9 134.1 L162.4 130.0 L165.9 125.7 L169.4 121.3 L172.9 116.7 L176.4 112.1 L179.8 107.4 L183.3 102.6 L186.8 97.8 L190.3 93.0 L193.8 88.1 L197.3 83.3 L200.8 78.5 L204.2 73.8 L207.7 69.2 L211.2 64.8 L214.7 60.5 L218.2 56.4 L221.7 52.5 L225.2 48.8 L228.6 45.4 L232.1 42.3 L235.6 39.5 L239.1 37.0 L242.6 34.9 L246.1 33.2 L249.5 31.8 L253.0 30.8 L256.5 30.2 L260.0 30.0 L263.5 30.2 L267.0 30.8 L270.5 31.8 L273.9 33.2 L277.4 34.9 L280.9 37.0 L284.4 39.5 L287.9 42.3 L291.4 45.4 L294.8 48.8 L298.3 52.5 L301.8 56.4 L305.3 60.5 L308.8 64.8 L312.3 69.2 L315.8 73.8 L319.2 78.5 L322.7 83.3 L326.2 88.1 L329.7 93.0 L333.2 97.8 L336.7 102.6 L340.2 107.4 L343.6 112.1 L347.1 116.7 L350.6 121.3 L354.1 125.7 L357.6 130.0 L361.1 134.1 L364.5 138.1 L368.0 141.9 L371.5 145.5 L375.0 149.0 L378.5 152.3 L382.0 155.4 L385.5 158.3 L388.9 161.1 L392.4 163.7 L395.9 166.1 L399.4 168.3 L402.9 170.4 L406.4 172.4 L409.8 174.1 L413.3 175.8 L416.8 177.3 L420.3 178.6 L423.8 179.9 L427.3 181.0 L430.8 182.0 L434.2 183.0 L437.7 183.8 L441.2 184.6 L444.7 185.2 L448.2 185.8 L451.7 186.4 L455.2 186.8 L458.6 187.2 L462.1 187.6 L465.6 187.9 L469.1 188.2 L472.6 188.5 L476.1 188.7 L479.5 188.9 L483.0 189.0 L486.5 189.2 L490.0 189.3" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
<g font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">
<text x="62" y="182" font-size="11.5" font-weight="600">0,023</text>
<text x="157" y="168" font-size="11.5" font-weight="600">0,136</text>
<text x="208" y="150" font-size="11.5" font-weight="600">0,150</text>
<text x="243" y="120" font-size="11.5" font-weight="600">0,191</text>
<text x="277" y="120" font-size="11.5" font-weight="600">0,191</text>
<text x="363" y="168" font-size="11.5" font-weight="600">0,136</text>
<text x="458" y="182" font-size="11.5" font-weight="600">0,023</text>
</g>
<g font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">
<text x="120.6" y="214"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text>
<text x="190.3" y="214"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text>
<text x="260.0" y="214" font-style="italic">μ</text>
<text x="329.7" y="214"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text>
<text x="399.4" y="214"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text>
<text x="215.2" y="240"><tspan font-style="italic">μ</tspan> − ½<tspan font-style="italic">σ</tspan></text>
<text x="304.8" y="240"><tspan font-style="italic">μ</tspan> + ½<tspan font-style="italic">σ</tspan></text>
</g>
</svg></figure>
<p>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</p>`,
          tekst: String.raw`<p>Leg met behulp van de figuur hierboven uit dat er vrijwel geen jonge zeearenden zijn die een uitvliegtijd van minder dan 70 of meer dan 90 dagen hebben.</p>`,
          uitwerking: String.raw`<p>\(90 = \mu + 3\sigma\) en \(70 = \mu - 3\sigma\), en de oppervlakte onder de kromme rechts van \(\mu + 3\sigma\) en links van \(\mu - 3\sigma\) is vrijwel gelijk aan 0.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken met behulp van de figuur hierboven de kans dat een jonge zeearend een uitvliegtijd van minder dan 81 dagen en 16 uur heeft.</p>`,
          uitwerking: String.raw`<p>81 dagen en 16 uur is 80 dagen \(+\ 1\frac{2}{3}\) dag, dit komt overeen met \(\mu + \frac{1}{2}\sigma\) (want \(\frac{1}{2} \cdot \frac{10}{3} = 1\frac{2}{3}\)).</p>
<p>Hierbij horen de getallen \(0{,}023 + 0{,}136 + 0{,}150 + 0{,}191 + 0{,}191\) \((= 0{,}5 + 0{,}191)\).</p>
<p>Antwoord: \(0{,}691\), dus \(69{,}1\%\).</p>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: String.raw`<p>In 2020 zijn in Nederland 20 jonge zeearenden uitgevlogen. De totale uitvliegtijd van deze 20 jongen is een normaal verdeelde toevalsvariabele \(T\).</p>`,
          tekst: String.raw`<p>Bereken \(\mu_T\) en \(\sigma_T\).</p>`,
          uitwerking: String.raw`\[ \mu_T = 20 \times \mu = 20 \times 80 = 1600; \quad \sigma_T = \sqrt{20} \times \sigma = \sqrt{20} \times \tfrac{10}{3} \approx 14{,}9071 \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Bol in reservoir met een stroperige vloeistof',
      intro: String.raw`<p>In de figuur hieronder ziet u een reservoir gevuld met een stroperige vloeistof. In het reservoir bevindt zich, bevestigd aan de bodem, een bol. De bol is verbonden met een punt P door een uitgerekte veer.</p>
<figure class="tfig"><svg viewBox="0 0 160 260" style="max-width:180px" role="img" aria-label="reservoir met vloeistof; bovenaan een balkje met punt P, daaraan een veer naar beneden met onderaan een bol op de bodem">
<rect x="21" y="40" width="118" height="199" fill="#c7d7fb" opacity="0.6"/>
<path d="M20 22 L20 240 L140 240 L140 22" fill="none" stroke="#9aa0b4" stroke-width="3"/>
<line x1="56" y1="28" x2="104" y2="28" stroke="#4b4f63" stroke-width="3"/>
<text x="80" y="18" font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">P</text>
<path d="M80 28 L80 40 L92 46 L68 58 L92 70 L68 82 L92 94 L68 106 L92 118 L68 130 L92 142 L68 154 L92 166 L68 178 L92 190 L80 196 L80 204" fill="none" stroke="#4b4f63" stroke-width="2" stroke-linejoin="round"/>
<circle cx="80" cy="221" r="18" fill="#2563eb"/>
</svg></figure>
<p>Als de bol wordt losgemaakt van de bodem van het reservoir, begint de bol een verticale beweging omhoog. Uit onderzoek is gebleken dat \(t\) seconden na het moment van losmaken, de afstand \(D\) van het middelpunt van de bol tot punt P wordt gegeven door de formule</p>
\[ D = 10 + (5 - t)\mathrm{e}^{-0{,}05t} \]
<p>In deze formule is \(D\) in centimeter.</p>
<p>In de figuur hieronder ziet u de grafiek van \(D\) die bij deze formule past.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van D tegen t: daalt vanaf t = 0 naar een minimum en stijgt daarna langzaam naar een horizontale asymptoot">
<defs><marker id="t9pijl5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="40" y1="190" x2="505" y2="190" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t9pijl5)"/>
<line x1="70" y1="215" x2="70" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t9pijl5)"/>
<text x="78" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="494" y="210" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M70.0 40.0 L72.8 52.0 L75.6 62.9 L78.4 72.8 L81.2 81.8 L84.0 90.0 L86.8 97.4 L89.6 104.1 L92.4 110.1 L95.2 115.5 L98.0 120.3 L100.8 124.6 L103.6 128.4 L106.4 131.8 L109.2 134.7 L112.0 137.2 L114.8 139.4 L117.6 141.3 L120.4 142.9 L123.2 144.1 L126.0 145.2 L128.8 146.0 L131.6 146.6 L134.4 147.0 L137.2 147.2 L140.0 147.3 L142.8 147.2 L145.6 147.0 L148.4 146.7 L151.2 146.3 L154.0 145.8 L156.8 145.2 L159.6 144.5 L162.4 143.8 L165.2 143.0 L168.0 142.1 L170.8 141.2 L173.6 140.3 L176.4 139.4 L179.2 138.4 L182.0 137.4 L184.8 136.3 L187.6 135.3 L190.4 134.3 L193.2 133.2 L196.0 132.2 L198.8 131.1 L201.6 130.1 L204.4 129.0 L207.2 128.0 L210.0 126.9 L212.8 125.9 L215.6 124.9 L218.4 123.9 L221.2 122.9 L224.0 122.0 L226.8 121.0 L229.6 120.1 L232.4 119.2 L235.2 118.3 L238.0 117.4 L240.8 116.5 L243.6 115.7 L246.4 114.9 L249.2 114.0 L252.0 113.3 L254.8 112.5 L257.6 111.8 L260.4 111.0 L263.2 110.3 L266.0 109.6 L268.8 109.0 L271.6 108.3 L274.4 107.7 L277.2 107.1 L280.0 106.5 L282.8 105.9 L285.6 105.3 L288.4 104.8 L291.2 104.2 L294.0 103.7 L296.8 103.2 L299.6 102.8 L302.4 102.3 L305.2 101.8 L308.0 101.4 L310.8 101.0 L313.6 100.6 L316.4 100.2 L319.2 99.8 L322.0 99.4 L324.8 99.1 L327.6 98.7 L330.4 98.4 L333.2 98.1 L336.0 97.8 L338.8 97.5 L341.6 97.2 L344.4 96.9 L347.2 96.7 L350.0 96.4 L352.8 96.2 L355.6 95.9 L358.4 95.7 L361.2 95.5 L364.0 95.2 L366.8 95.0 L369.6 94.8 L372.4 94.7 L375.2 94.5 L378.0 94.3 L380.8 94.1 L383.6 94.0 L386.4 93.8 L389.2 93.6 L392.0 93.5 L394.8 93.4 L397.6 93.2 L400.4 93.1 L403.2 93.0 L406.0 92.9 L408.8 92.7 L411.6 92.6 L414.4 92.5 L417.2 92.4 L420.0 92.3 L422.8 92.2 L425.6 92.1 L428.4 92.0 L431.2 92.0 L434.0 91.9 L436.8 91.8 L439.6 91.7 L442.4 91.7 L445.2 91.6 L448.0 91.5 L450.8 91.5 L453.6 91.4 L456.4 91.3 L459.2 91.3 L462.0 91.2 L464.8 91.2 L467.6 91.1 L470.4 91.1 L473.2 91.0 L476.0 91.0 L478.8 91.0 L481.6 90.9 L484.4 90.9 L487.2 90.8 L490.0 90.8" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg></figure>
<p>Zoals u in de grafiek kunt zien is \(D\) op een zeker moment minimaal. De bol is dan op zijn hoogste punt. Daarna zakt deze weer langzaam terug in de vloeistof.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Toon met behulp van de afgeleide functie aan dat de bol de minimale afstand tot punt P bereikt op \(t = 25\).</p>`,
          uitwerking: String.raw`<p>Op het punt waar \(D\) minimaal is geldt \(\frac{\mathrm{d}D}{\mathrm{d}t} = 0\).</p>
\[ \frac{\mathrm{d}D}{\mathrm{d}t} = [5 - t]' \cdot \mathrm{e}^{-0{,}05t} + (5 - t) \cdot \left[\mathrm{e}^{-0{,}05t}\right]' \quad \text{met} \quad \left[\mathrm{e}^{-0{,}05t}\right]' = -0{,}05\mathrm{e}^{-0{,}05t} \]
<p>Dit geeft</p>
\[ \frac{\mathrm{d}D}{\mathrm{d}t} = -\mathrm{e}^{-0{,}05t} - 0{,}05(5 - t)\mathrm{e}^{-0{,}05t} \]
<p>\(t = 25\) geeft</p>
\[ \frac{\mathrm{d}D}{\mathrm{d}t} = -\mathrm{e}^{-1{,}25} - 0{,}05 \cdot (-20)\mathrm{e}^{-1{,}25} = -\mathrm{e}^{-1{,}25} + \mathrm{e}^{-1{,}25} = 0 \]`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Op den duur komt de bol stil te hangen in de vloeistof.</p>`,
          tekst: String.raw`<p>Bereken de afstand tussen het middelpunt van de bol en P die op den duur bereikt wordt.</p>`,
          uitwerking: String.raw`<p>Op den duur wordt de term met de e-macht 0. Dit geeft \(D = 10\) cm.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De hoogte van het reservoir is gelijk aan de afstand van P tot de bodem van het reservoir. Het volume van de bol is \(33{,}51\ \text{cm}^3\). Het verband tussen het volume \(V\) en de straal \(r\) van de bol wordt gegeven door \(V = \frac{4}{3}\pi r^3\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de hoogte van het reservoir in cm.<br>Aanwijzing: bereken eerst de straal \(r\) van de bol.</p>`,
          uitwerking: String.raw`<p>\(V = \frac{4}{3}\pi r^3\) geeft \(r^3 = V \cdot \frac{3}{4\pi}\). Met \(V = 33{,}51\) geeft dit</p>
\[ r = \sqrt[3]{33{,}51 \cdot \frac{3}{4\pi}} \approx \sqrt[3]{8{,}000} = 2 \]
<p>De hoogte van het reservoir is de gevonden \(r\) plus de waarde van \(D\) op \(t = 0\).</p>
<p>Dat is \(2 + 10 + 5 \cdot \mathrm{e}^0 = 2 + 10 + 5 = 17\) cm.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Bol in vacuüm vat',
      intro: String.raw`<p>De bol uit opgave 5 wordt nu niet in een reservoir met een stroperige vloeistof opgehangen, maar in een vat dat vacuüm gezogen is. De beweging van de bol wordt dan niet geremd, zodat de bol nadat hij van de bodem is losgemaakt op en neer blijft bewegen. De afstand tussen het middelpunt van de bol en het bevestigingspunt P van de veer wordt dan gegeven door een formule van de vorm</p>
\[ D = a + b\sin\left(ct + \tfrac{1}{2}\pi\right) \]
<p>In deze formule is \(D\) weer in cm en is \(t\) weer in seconden.</p>
<p>Op \(t = 0\) wordt de bol van de bodem losgemaakt en is de afstand tussen P en het middelpunt van de bol gelijk aan 25 cm. Dit is de maximale waarde van \(D\).<br>Op \(t = 12\) bereikt de bol voor het eerst zijn hoogste punt en is de afstand tussen P en het middelpunt van de bol dus voor het eerst minimaal. Deze minimale afstand is 12 cm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\), \(b\) en \(c\) in de formule voor \(D\).</p>`,
          uitwerking: String.raw`<p><b>Berekening \(a\) en \(b\):</b></p>
\[ a = \text{evenwichtsstand} = \frac{\text{maximum} + \text{minimum}}{2} = \frac{25 + 12}{2} = 18\tfrac{1}{2} \]
\[ b = \text{amplitude} = \frac{\text{maximum} - \text{minimum}}{2} = \frac{25 - 12}{2} = 6\tfrac{1}{2} \quad (= 25 - a = a - 12) \]
<p class="alt">Kan ook:</p>
<p>\(D\) is maximaal als de sinus 1 is en is minimaal als de sinus \(-1\) is. Dit geeft</p>
\[ \begin{cases} a + b = 25 \\ a - b = 12 \end{cases} \]
<p>Dit stelsel oplossen met eliminatie en/of substitutie geeft \(a = 18\frac{1}{2}\) en \(b = 6\frac{1}{2}\).</p>
<p><b>Berekening \(c\):</b></p>
<p>Tussen een maximum en een minimum zit een halve periode. De periode van \(D\) is dus \(2 \times 12 = 24\).</p>
\[ c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{24} = \tfrac{1}{12}\pi \quad (\approx 0{,}2618) \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Op \(t = 8\) is de afstand tussen het middelpunt van de bol en P 15,25 cm.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de eerste drie tijdstippen na \(t = 8\) waarop deze afstand 15,25 cm is.</p>`,
          uitwerking: String.raw`<p>De periode van \(D\) is 24. \(D\) is dus ook gelijk aan 15,25 cm op \(t = 8 + 24 = 32\).</p>
<p>\(t = 8\) is 4 seconden voordat het minimum bereikt wordt, ofwel op \(\frac{1}{3}\) van de periode. \(D\) is dus 4 seconden nadat het minimum bereikt is, ofwel op \(\frac{2}{3}\) van de periode, weer gelijk aan 15,25; dat is op \(t = 12 + 4 = 16\) ofwel op \(t = \frac{2}{3} \cdot 24 = 16\).</p>
<p>Het derde tijdstip is \(t = 16 + 24 = 40\).</p>
<p>De eerste drie tijdstippen na \(t = 8\) zijn dus \(t = 16\), \(t = 32\) en \(t = 40\).</p>`,
        },
      ],
    },
  ],
};
