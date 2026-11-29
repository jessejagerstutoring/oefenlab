/* Voorbeeldtentamen Wiskunde A, 21 juli 2025. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T21 = {
  nr: 21,
  datum: '21 juli 2025',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 19, 2: 14, 3: 15, 4: 13, 5: 11, 6: 9 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = 3x^4 - 20x^3 + 36x^2 + 3\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale waarde van \(f(x)\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 3 \cdot 4x^3 - 20 \cdot 3x^2 + 36 \cdot 2x = 12x^3 - 60x^2 + 72x \\
f'(x) = 0 &\Leftrightarrow 12x(x^2 - 5x + 6) = 0 \Leftrightarrow 12x = 0 \vee x^2 - 5x + 6 = 0 \\
12x = 0 &\Leftrightarrow x = 0; \quad x^2 - 5x + 6 = 0 \Leftrightarrow (x - 2)(x - 3) = 0 \Leftrightarrow x = 2 \vee x = 3
\end{aligned} \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
\[ \begin{aligned}
f(0) &= 3 \cdot 0 - 20 \cdot 0 + 36 \cdot 0 + 3 = 3 \\
f(2) &= 3 \cdot 16 - 20 \cdot 8 + 36 \cdot 4 + 3 = 48 - 160 + 144 + 3 = 35 \\
f(3) &= 3 \cdot 81 - 20 \cdot 27 + 36 \cdot 9 + 3 = 243 - 540 + 324 + 3 = 30
\end{aligned} \]
<p>De minimale waarde van \(f(x)\) is dus \(f(0) = 3\).</p>`,
        },
        {
          deel: 'b',
          punten: 7,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = -x + \sqrt{3x^2 - 2}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor de helling van de grafiek van \(g\) in het punt \(A(x, g(x))\) gelijk is aan 2.</p>`,
          uitwerking: String.raw`\[ g'(x) = -1 + \frac{6x}{2\sqrt{3x^2 - 2}} = -1 + \frac{3x}{\sqrt{3x^2 - 2}} \]
\[ g'(x) = 2 \Leftrightarrow -1 + \frac{3x}{\sqrt{3x^2 - 2}} = 2 \Leftrightarrow \frac{3x}{\sqrt{3x^2 - 2}} = 3 \Leftrightarrow 3x = 3\sqrt{3x^2 - 2} \Leftrightarrow x = \sqrt{3x^2 - 2} \]
<p>Kwadrateren geeft \(x^2 = 3x^2 - 2 \Leftrightarrow -2x^2 = -2 \Leftrightarrow x^2 = 1 \Leftrightarrow x = 1 \vee x = -1\).</p>
\[ g'(1) = -1 + \frac{3 \cdot 1}{1} = -1 + 3 = 2; \quad g'(-1) = -1 + \frac{3 \cdot -1}{1} = -1 - 3 = -4 \]
<p>De enige oplossing is dus \(x = 1\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Los algebraïsch op: \(27^x = 9^{x-1}\)</p>`,
          uitwerking: String.raw`\[ 27^x = 9^{x-1} \Leftrightarrow 27^x = 9^x \cdot 9^{-1} \Leftrightarrow 27^x = \tfrac{1}{9} \cdot 9^x \Leftrightarrow \left(\frac{27^x}{9^x}\right) = \tfrac{1}{9} \Leftrightarrow \left(\frac{27}{9}\right)^x = \tfrac{1}{9} \Leftrightarrow 3^x = \tfrac{1}{9} \]
\[ \Leftrightarrow 3^x = \frac{1}{3^2} \Leftrightarrow 3^x = 3^{-2} \Leftrightarrow x = -2 \quad \text{of} \quad x = {}^{3}\!\log\left(\tfrac{1}{9}\right) = -2 \]
<p class="alt">Kan ook:</p>
\[ 27^x = 9^{x-1} \Leftrightarrow (3^3)^x = (3^2)^{x-1} \Leftrightarrow 3^{3x} = 3^{2(x-1)} \Leftrightarrow 3x = 2(x - 1) \Leftrightarrow 3x = 2x - 2 \Leftrightarrow x = -2 \]
<p class="alt">Kan ook:</p>
\[ 27^x = 9^{x-1} \Leftrightarrow \log(27^x) = \log(9^{x-1}) \Leftrightarrow x \cdot \log(27) = (x - 1) \cdot \log(9) \Leftrightarrow x = (x - 1) \cdot \frac{\log(9)}{\log(27)} \]
\[ \Leftrightarrow x = (x - 1) \cdot \tfrac{2}{3} \Leftrightarrow x = \tfrac{2}{3}x - \tfrac{2}{3} \Leftrightarrow \tfrac{1}{3}x = -\tfrac{2}{3} \Leftrightarrow x = -2 \]
<p class="alt">Kan ook:</p>
\[ 27^x = 9^{x-1} \Leftrightarrow {}^{3}\!\log(27^x) = {}^{3}\!\log(9^{x-1}) \Leftrightarrow x \cdot {}^{3}\!\log(27) = (x - 1) \cdot {}^{3}\!\log(9) \Leftrightarrow x \cdot 3 = (x - 1) \cdot 2 \]
\[ \Leftrightarrow 3x = 2(x - 1) \Leftrightarrow 3x = 2x - 2 \Leftrightarrow x = -2 \]`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Oude nieuwtjes',
      intro: String.raw`<p>Als een nieuw product op de markt gebracht wordt, neemt de verkoop vaak eerst snel toe om daarna weer te dalen als het nieuwtje ervan af is. Dit verschijnsel wordt voor een zeker product beschreven met de formule</p>
\[ V = \frac{700(t + 2)}{t^2 + 320} \]
<p>In deze formule is \(V\) het aantal verkochte stuks per dag <u>in duizenden</u> en is \(t\) de tijd in dagen, met \(t = 0\) op de eerste verkoopdag.</p>
<p>In de figuur hieronder ziet u de grafiek die het verband tussen \(V\) en \(t\) weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van V tegen t: stijgt snel vanaf t = 0, bereikt een top en daalt daarna langzaam">
<defs><marker id="t21pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="40" y1="190" x2="500" y2="190" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t21pijl)"/>
<line x1="70" y1="215" x2="70" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t21pijl)"/>
<text x="78" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">V</text>
<text x="484" y="180" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M70.0 159.4 L74.2 144.2 L78.4 129.5 L82.6 115.5 L86.8 102.5 L91.0 90.6 L95.2 79.9 L99.4 70.5 L103.6 62.4 L107.8 55.6 L112.0 50.0 L116.2 45.6 L120.4 42.2 L124.6 39.7 L128.8 38.1 L133.0 37.2 L137.2 36.9 L141.4 37.1 L145.6 37.8 L149.8 38.9 L154.0 40.3 L158.2 41.9 L162.4 43.7 L166.6 45.7 L170.8 47.8 L175.0 50.0 L179.2 52.2 L183.4 54.5 L187.6 56.8 L191.8 59.2 L196.0 61.5 L200.2 63.8 L204.4 66.0 L208.6 68.3 L212.8 70.5 L217.0 72.7 L221.2 74.8 L225.4 76.9 L229.6 78.9 L233.8 80.9 L238.0 82.8 L242.2 84.7 L246.4 86.5 L250.6 88.3 L254.8 90.1 L259.0 91.8 L263.2 93.4 L267.4 95.1 L271.6 96.6 L275.8 98.2 L280.0 99.6 L284.2 101.1 L288.4 102.5 L292.6 103.9 L296.8 105.2 L301.0 106.5 L305.2 107.8 L309.4 109.0 L313.6 110.2 L317.8 111.4 L322.0 112.5 L326.2 113.6 L330.4 114.7 L334.6 115.7 L338.8 116.8 L343.0 117.8 L347.2 118.7 L351.4 119.7 L355.6 120.6 L359.8 121.5 L364.0 122.4 L368.2 123.3 L372.4 124.1 L376.6 124.9 L380.8 125.7 L385.0 126.5 L389.2 127.3 L393.4 128.1 L397.6 128.8 L401.8 129.5 L406.0 130.2 L410.2 130.9 L414.4 131.6 L418.6 132.2 L422.8 132.9 L427.0 133.5 L431.2 134.1 L435.4 134.7 L439.6 135.3 L443.8 135.9 L448.0 136.5 L452.2 137.0 L456.4 137.6 L460.6 138.1 L464.8 138.6 L469.0 139.1" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Hoeveel stuks van dit product worden er op de eerste verkoopdag verkocht?</p>`,
          uitwerking: String.raw`<p>\(t = 0\) geeft \(V = \dfrac{700 \cdot (0 + 2)}{0 + 320} = \dfrac{1400}{320} = 4{,}375\). Dat zijn 4375 stuks.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal dagen waarop er 20 000 of meer stuks van dit product verkocht worden.</p>`,
          uitwerking: String.raw`\[ V = 20 \Leftrightarrow \frac{700t + 1400}{t^2 + 320} = 20 \Leftrightarrow 700t + 1400 = 20(t^2 + 320) \Leftrightarrow 700t + 1400 = 20t^2 + 6400 \]
\[ \Leftrightarrow 20t^2 - 700t + 5000 = 0 \Leftrightarrow t^2 - 35t + 250 = 0 \Leftrightarrow (t - 10)(t - 25) = 0 \Leftrightarrow t = 10 \vee t = 25 \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
<p>\(V \ge 20 \Leftrightarrow 10 \le t \le 25\)</p>
<p>Dat is van dag 11 (als \(t = 10\)) t/m dag 26 (als \(t = 25\)), dus dat is op 16 dagen.</p>`,
        },
        {
          deel: 'c',
          punten: 7,
          voor: '',
          tekst: String.raw`<p>Bereken met behulp van de afgeleide \(\dfrac{\text{d}V}{\text{d}t}\) het maximale aantal stuks van dit product dat per dag verkocht wordt.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}V}{\text{d}t} = \frac{700(t^2 + 320) - 700(t + 2) \cdot 2t}{(t^2 + 320)^2} \]
\[ \begin{aligned}
\frac{\text{d}V}{\text{d}t} = 0 &\Leftrightarrow 700(t^2 + 320) - 700(t + 2) \cdot 2t = 0 \Leftrightarrow t^2 + 320 - (t + 2) \cdot 2t = 0 \Leftrightarrow t^2 + 320 - 2t^2 - 4t = 0 \\
&\Leftrightarrow -t^2 - 4t + 320 = 0 \Leftrightarrow t^2 + 4t - 320 = 0 \Leftrightarrow (t + 20)(t - 16) = 0 \Leftrightarrow t = -20 \vee t = 16
\end{aligned} \]
<p class="alt">Kan ook:</p>
\[ t = \frac{4 \pm \sqrt{16 + 1280}}{-2} = \frac{4 \pm 36}{-2} = -2 \pm 18 \]
<p>\(t = -20\) is niet mogelijk, dus het maximum ligt op \(t = 16\).</p>
<p>Dit geeft \(V = \dfrac{700 \cdot 18}{256 + 320} = \dfrac{12\,600}{576} = 21{,}875\).</p>
<p>Het maximaal aantal verkochte stuks per dag is dus 21 875.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'De sigaren van Bert',
      intro: String.raw`<p>Bert rookt sigaren van het type “wilde cigarros”.<br>Het gewicht van deze sigaren is normaal verdeeld met een gemiddelde van \(\mu = 4{,}8\) g en een standaardafwijking van \(\sigma = 0{,}2\) g.</p>
<p>Deze sigaren worden verkocht in kistjes die 100 sigaren bevatten.<br>Het gewicht van de lege kistjes is normaal verdeeld met een gemiddelde van \(\mu = 200{,}0\) g en een standaardafwijking van \(\sigma = 1{,}5\) g.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>De standaardafwijking van het totale gewicht van een kistje gevuld met 100 sigaren is \(2{,}5\) g.</p>`,
          tekst: String.raw`<p>Toon dit aan met een algebraïsche berekening.</p>`,
          uitwerking: String.raw`\[ \sigma_{\text{sigaren}} = \sqrt{100} \cdot 0{,}2 = 2; \quad \sigma_{\text{totaal}} = \sqrt{\sigma_{\text{sigaren}}^2 + \sigma_{\text{kistje}}^2} = \sqrt{2^2 + 1{,}5^2} = \sqrt{6{,}25} = 2{,}5 \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Gebruik de vuistregels voor normale verdelingen om de kans te berekenen dat het totale gewicht van een kistje gevuld met 100 sigaren tussen \(677{,}5\) g en \(685{,}0\) g ligt.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\mu_{\text{totaal}} &= \mu_{\text{sigaren}} + \mu_{\text{kistje}} = 100 \cdot 4{,}8 + 200 = 480 + 200 = 680 \\
677{,}5 &= \mu_{\text{totaal}} - \sigma_{\text{totaal}}; \quad 685 = \mu_{\text{totaal}} + 2\sigma_{\text{totaal}}
\end{aligned} \]
<p>Volgens de vuistregels ligt 68% van de populatie tussen \(\mu - \sigma\) en \(\mu + \sigma\) en ligt 95% van de populatie tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\).</p>
<p>Dit betekent dat \(\tfrac{1}{2} \cdot 68\% = 34\%\) tussen de grenzen \(\mu - \sigma\) en \(\mu\) ligt en dat \(\tfrac{1}{2} \cdot 95\% = 47{,}5\%\) tussen de grenzen \(\mu\) en \(\mu + 2\sigma\) ligt.</p>
<p>De gevraagde kans is dus \(0{,}34 + 0{,}475 = 0{,}815\).</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Bert wil een nieuw merk cigarros proberen. Dit merk is goedkoper dan het merk dat hij gewoonlijk rookt en het smaakt net zo goed. Daarom vermoedt hij, dat het gemiddelde gewicht van deze sigaren lager is dan \(4{,}8\) g. Om dit te toetsen weegt hij 10 sigaren van dit nieuwe merk.<br>In deze toetsingsprocedure neemt hij aan dat het gewicht van de sigaren van het nieuwe merk normaal verdeeld is met een standaardafwijking van \(\sigma = 0{,}2\) g.<br>De onbetrouwbaarheidsdrempel van deze toetsingsprocedure is \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 4{,}8\); \(H_1\colon \mu < 4{,}8\)</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als het gemiddelde gewicht van deze 10 sigaren \(4{,}6\) g is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 4{,}8\) en \(\sigma_G = \dfrac{0{,}2}{\sqrt{10}} \approx 0{,}063\).</p>
<p>Bij deze linkszijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de grenswaarde van het kritieke gebied</p>
\[ g = \mu_G - 1{,}645\sigma_G = 4{,}8 - 1{,}645 \cdot \frac{0{,}2}{\sqrt{10}} \approx 4{,}696 \]
<p>De steekproefuitkomst 4,6 is kleiner dan deze grenswaarde. De nulhypothese wordt daarom verworpen.</p>
<p class="alt">Kan ook:</p>
<p>De toetsingsgrootheid \(G\) is normaal verdeeld met \(\mu_G = 4{,}8\) en \(\sigma_G = \dfrac{0{,}2}{\sqrt{10}} \approx 0{,}063\).</p>
<p>De steekproefuitkomst 4,6 ligt 0,2 g onder \(\mu_G\), dat is \(\dfrac{0{,}2}{0{,}063}\sigma_G \approx 3{,}2\sigma_G\).</p>
<p>Bij een éénzijdige toets met \(\alpha = 0{,}05\) wordt de nulhypothese verworpen als de steekproefuitkomst meer dan \(1{,}645\sigma_G\) van \(\mu_G\) ligt en dat is hier het geval.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'De dropjes van Rob en Lianne',
      intro: String.raw`<p>De Cenvo fabriek verkoopt dropjes in kleine zakjes. Om de honderdste verjaardag van deze fabriek te vieren stopt men één goud- of zilverkleurige munt in ieder zakje. In 10% van de zakjes zit een “gouden” munt, in 90% van de zakjes zit een “zilveren” munt.</p>
<p>Rob koopt 7 van deze zakjes. Het aantal “gouden” munten in deze 7 zakjes is een toevalsvariabele \(X\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken de standaardafwijking \(\sigma(X)\) van deze toevalsvariabele.</p>`,
          uitwerking: String.raw`<p>\(X\) is binomiaal verdeeld met \(n = 7\) en \(p = 0{,}1\).</p>
\[ \sigma(X) = \sqrt{n \cdot p \cdot (1 - p)} = \sqrt{7 \cdot 0{,}1 \cdot 0{,}9} = \sqrt{0{,}63} \approx 0{,}7937 \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Als je één “gouden” en vijf “zilveren” munten inlevert, krijg je een zakje Cenvo drop gratis.</p>`,
          tekst: String.raw`<p>Bereken de kans dat Rob een gratis zakje Cenvo drop kan krijgen omdat hij de benodigde munten vindt in de 7 zakjes die hij koopt.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(X = 1) &= \binom{7}{1} \cdot 0{,}1^1 \cdot 0{,}9^6 = 7 \cdot 0{,}1 \cdot 0{,}9^6 = 0{,}3720087 \\
P(X = 2) &= \binom{7}{2} \cdot 0{,}1^2 \cdot 0{,}9^5 = 21 \cdot 0{,}01 \cdot 0{,}9^5 = 0{,}1240029
\end{aligned} \]
<p>Er zijn geen andere mogelijkheden, want als Rob meer dan 2 “gouden” munten heeft, heeft hij minder dan 5 “zilveren” munten.</p>
<p>De gevraagde kans is dus \(0{,}3720087 + 0{,}1240029 = 0{,}4960116\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Lianne koopt 10 zakjes Cenvo drop. In deze zakjes zitten 2 “gouden” munten en 8 “zilveren” munten. Zij pakt blindelings 5 van deze munten.</p>`,
          tekst: String.raw`<p>Bereken de kans dat zij tenminste één “gouden” munt pakt.</p>`,
          uitwerking: String.raw`\[ P(\text{geen “gouden” munt}) = P(5 \text{ “zilveren” munten}) = \frac{8}{10} \cdot \frac{7}{9} \cdot \frac{6}{8} \cdot \frac{5}{7} \cdot \frac{4}{6} = \frac{5 \cdot 4}{10 \cdot 9} = \frac{2}{9} \quad \left( = \frac{\binom{8}{5}}{\binom{10}{5}} = \frac{56}{252} \right) \]
\[ P(\text{tenminste één “gouden” munt}) = 1 - P(\text{geen “gouden” munt}) = 1 - \frac{2}{9} = \frac{7}{9} \]
<p class="alt">Kan ook:</p>
\[ \begin{aligned}
P(\text{tenminste één “gouden” munt}) &= P(\text{één “gouden” munt}) + P(\text{twee “gouden” munten}) \\
&= \frac{\binom{2}{1}\binom{8}{4}}{\binom{10}{5}} + \frac{\binom{2}{2}\binom{8}{3}}{\binom{10}{5}} = \frac{2 \cdot 70}{252} + \frac{1 \cdot 56}{252} = \frac{5}{9} + \frac{2}{9} = \frac{7}{9}
\end{aligned} \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Twee groeimodellen',
      intro: String.raw`<p>Op 1 januari 2021 zijn 50 exemplaren van een keversoort ontsnapt uit een laboratorium op een afgelegen eiland. Aangezien deze keversoort van nature niet voorkomt op dit eiland, namen de onderzoekers aan dat deze kevers niet lang zouden overleven.<br>De kevers bleken zich echter goed thuis te voelen op het eiland en na twee jaar, dat is op 1 januari 2023, waren er al 450 kevers. De onderzoekers houden de populatie kevers daarom verder goed in de gaten en ze stellen modellen op voor de groei van het aantal kevers.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>In het eerste model gaat men ervan uit dat de populatie exponentieel groeit.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch hoeveel kevers er volgens dit model op dit eiland zullen zijn op 1 juli 2027 als hun aantal exponentieel groeit.</p>`,
          uitwerking: String.raw`<p>De groeifactor over twee jaar is \(\dfrac{450}{50} = 9\).</p>
<p>De groeifactor over één jaar is dus \(9^{\frac{1}{2}} = 3\).</p>
<p>1 juli 2027 is \(6\tfrac{1}{2}\) jaar na 1 januari 2021.</p>
<p>Het aantal kevers op 1 juli 2027 wordt zodoende gegeven door \(50 \cdot 3^{6\frac{1}{2}} \approx 63\,133\).</p>
<p class="alt">Kan ook:</p>
\[ 50 \cdot \left(\frac{450}{50}\right)^{\frac{6\frac{1}{2}}{2}} \approx 63\,133 \quad \text{en} \quad 450 \cdot 3^{4\frac{1}{2}} \approx 63\,133 \]`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>Na verloop van tijd blijkt dat het aantal kevers minder snel toeneemt dan het exponentiële model voorspelt. Daarom onderzoekt men een tweede model met een groeiformule van de vorm</p>
\[ N = \frac{150\,000}{1 + 3000 \cdot \text{e}^{-1{,}1t}} \]
<p>In deze formule is \(N\) het aantal kevers en is \(t\) de tijd in jaren, met \(t = 0\) op 1 januari 2021.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (jaar en maand) waarop er 60 000 van deze kevers op het eiland zullen zijn volgens dit tweede model.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
N = 60\,000 &\Leftrightarrow 150\,000 = 60\,000(1 + 3000\text{e}^{-1{,}1t}) \Leftrightarrow 1 + 3000\text{e}^{-1{,}1t} = \frac{150\,000}{60\,000} \\
&\Leftrightarrow 1 + 3000\text{e}^{-1{,}1t} = 2{,}5 \Leftrightarrow 3000\text{e}^{-1{,}1t} = 1{,}5 \Leftrightarrow \text{e}^{-1{,}1t} = \frac{1{,}5}{3000} = 0{,}0005
\end{aligned} \]
<p>Dit geeft \(-1{,}1t = \ln(0{,}0005) \Leftrightarrow t = \dfrac{\ln(0{,}0005)}{-1{,}1} \approx 6{,}91\).</p>
<p>6 jaar en \(0{,}91 \times 12 = 10{,}92\) maanden na 1 januari 2021 is in november 2027.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Temperatuurschommeling',
      intro: String.raw`<p>De dagelijkse schommeling van de lichaamstemperatuur van een gezond persoon wordt gemodelleerd door</p>
\[ T = a + b\sin\bigl(c(t - 8{,}9)\bigr) \]
<p>In deze formule is \(T\) de lichaamstemperatuur in \(^{\circ}\text{C}\) en is \(t\) de tijd in uren, met \(t = 0\) om middernacht.</p>
<p>De minimale lichaamstemperatuur is \(36{,}6\ ^{\circ}\text{C}\), de maximale lichaamstemperatuur is \(37{,}2\ ^{\circ}\text{C}\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de waarden van \(a\) en \(b\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
a &= \text{evenwichtsstand} = \frac{\text{minimum} + \text{maximum}}{2} = \frac{36{,}6 + 37{,}2}{2} = 36{,}9 \\
b &= \text{amplitude} = \text{maximum} - a = 37{,}2 - 36{,}9 = 0{,}3 \quad \left( = a - \text{minimum} = \frac{\text{maximum} - \text{minimum}}{2} \right)
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de waarde van \(c\) algebraïsch.</p>`,
          uitwerking: String.raw`\[ c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{24} = \frac{1}{12}\pi \quad (\approx 0{,}2618) \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de tijdstippen waarop de lichaamstemperatuur minimaal respectievelijk maximaal is. Geef uw antwoord in uren en minuten.</p>`,
          uitwerking: String.raw`<p>\(T\) heeft een beginpunt als \(t - 8{,}9 = 0 \Leftrightarrow t = 8{,}9\).</p>
<p>Het maximum is een kwart periode na \(t = 8{,}9\) en het minimum is een kwart periode vóór \(t = 8{,}9\).</p>
<p>Het maximum is dus op \(t = 8{,}9 + 6 = 14{,}9\) en het minimum is op \(t = 8{,}9 - 6 = 2{,}9\).</p>
<p>\(0{,}9\) uur \(= 0{,}9 \times 60 = 54\) minuten.</p>
<p>\(T\) is zodoende maximaal om 14:54 en minimaal om 2:54.</p>
<p class="alt">Kan ook:</p>
<p>\(T\) is maximaal als \(\sin\bigl(c(t - 8{,}9)\bigr) = 1 \Leftrightarrow c(t - 8{,}9) = \tfrac{1}{2}\pi\).</p>
<p>Dit geeft \(\tfrac{1}{12}\pi(t - 8{,}9) = \tfrac{1}{2}\pi \Leftrightarrow t - 8{,}9 = 6 \Leftrightarrow t = 14{,}9\).</p>
<p>Een halve periode eerder is \(T\) minimaal. Dat is op \(t = 14{,}9 - 12 = 2{,}9\).</p>
<p>\(0{,}9\) uur \(= 0{,}9 \times 60 = 54\) minuten.</p>
<p>\(T\) is zodoende maximaal om 14:54 en minimaal om 2:54.</p>`,
        },
      ],
    },
  ],
};
