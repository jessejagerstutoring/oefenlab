/* Voorbeeldtentamen Wiskunde A, 22 juli 2022. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T12 = {
  nr: 12,
  datum: '22 juli 2022',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 22, 2: 18, 3: 15, 4: 16, 5: 10 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^4 + 7x^3 - 9x^2 + 2x - 7\).<br>De lijn \(\ell\) wordt gegeven door de vergelijking \(y = 2x + 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) waarvoor geldt dat de raaklijn aan de grafiek van \(f\) in het punt \((a, f(a))\) evenwijdig loopt aan lijn \(\ell\).</p>`,
          uitwerking: String.raw`<p>\(f(x) = x^4 + 7x^3 - 9x^2 + 2x - 7\) geeft \(f'(x) = 4x^3 + 21x^2 - 18x + 2\).</p>
<p>Op te lossen is dus</p>
\[ \begin{aligned}
4a^3 + 21a^2 - 18a + 2 = 2 &\Leftrightarrow 4a^3 + 21a^2 - 18a = 0 \\
&\Leftrightarrow a(4a^2 + 21a - 18) = 0 \Leftrightarrow a = 0 \vee 4a^2 + 21a - 18 = 0
\end{aligned} \]
\[ 4a^2 + 21a - 18 = 0 \Leftrightarrow a = \frac{-21 \pm \sqrt{21^2 - 4 \cdot 4 \cdot (-18)}}{2 \cdot 4} = \frac{-21 \pm 27}{8} \]
<p>De oplossingen zijn dus \(a = 0\), \(a = \frac{-21 + 27}{8} = \frac{3}{4}\) en \(a = \frac{-21 - 27}{8} = -6\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door</p>
\[ g(x) = \frac{x}{(x - 3)^2} \]`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het/de punt(en) op de grafiek van \(g\) waarin de raaklijn aan deze grafiek horizontaal loopt.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{(x - 3)^2 - x \cdot 2(x - 3)}{(x - 3)^4} = \frac{(x - 3)(x - 3) - 2x(x - 3)}{(x - 3)(x - 3)^3} = \frac{(x - 3) - x \cdot 2}{(x - 3)^3} = \frac{x - 3 - 2x}{(x - 3)^3} = \frac{-x - 3}{(x - 3)^3} \]
\[ g'(x) = 0 \Leftrightarrow -x - 3 = 0 \Leftrightarrow x = -3; \quad \text{dit geeft } y = g(-3) = \frac{-3}{(-6)^2} = \frac{-3}{36} = -\frac{1}{12} \]
<p>Het gevraagde punt is dus \(\left(-3, -\frac{1}{12}\right)\).</p>
<p class="alt">Kan ook:</p>
\[ g'(x) = \frac{(x - 3)^2 - x \cdot 2(x - 3)}{(x - 3)^4} \]
\[ (x - 3)^2 - x \cdot 2(x - 3) = 0 \Leftrightarrow (x^2 - 6x + 9) - 2x(x - 3) = 0 \Leftrightarrow -x^2 + 9 = 0 \Leftrightarrow x^2 = 9 \Leftrightarrow x = \pm 3 \]
<p>\(x = -3\) geeft \(y = g(-3) = \frac{-3}{(-6)^2} = \frac{-3}{36} = -\frac{1}{12}\).</p>
<p>\(x = 3\) geeft \(x - 3 = 0\), dus dit is geen oplossing van de vergelijking \(g'(x) = 0\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Gegeven wordt een meetkundige rij met tweede term \(u_2 = 5120\) en vijfde term \(u_5 = 640\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de som van de eerste tien termen van deze rij, dat is \(u_1 + u_2 + \cdots + u_9 + u_{10}\).</p>`,
          uitwerking: String.raw`<p>Voor een meetkundige rij geldt \(u_2 = u_1 \cdot r\) en \(u_5 = u_1 \cdot r^4\).</p>
<p>Dit geeft \(\frac{u_5}{u_2} = \frac{u_1 \cdot r^4}{u_1 \cdot r} = r^3\), dus \(r^3 = \frac{640}{5120} = \frac{1}{8} \Leftrightarrow r = \frac{1}{2}\).</p>
<p>Hieruit volgt</p>
\[ u_1 = \frac{u_2}{r} = \frac{5120}{\frac{1}{2}} = 5120 \cdot 2 = 10\,240 \quad \text{en} \quad u_{11} = u_1 \cdot r^{10} = 10\,240 \cdot \left(\tfrac{1}{2}\right)^{10} = 10\,240 \cdot \frac{1}{1024} = 10 \]
<p>De somformule geeft:</p>
\[ \text{Som} = \frac{u_{l+1} - u_e}{r - 1} = \frac{u_{11} - u_1}{\frac{1}{2} - 1} = \frac{10 - 10\,240}{-\frac{1}{2}} = -10\,230 \cdot -2 = 20\,460 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>Het verband tussen de grootheden \(P\) en \(L\) wordt gegeven door de formule</p>
\[ \log(P) = 0{,}16\log(L) - 0{,}20 \]
<p>Deze formule kan worden omgewerkt tot een formule van de vorm</p>
\[ L = a \cdot P^b \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) en \(b\) in deze tweede formule.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\log(P) = 0{,}16\log(L) - 0{,}20 &\Leftrightarrow 0{,}16\log(L) = \log(P) + 0{,}20 \Leftrightarrow \log(L) = 6{,}25\log(P) + 1{,}25 \\
&\Leftrightarrow 10^{\log(L)} = 10^{6{,}25\log(P) + 1{,}25} \\
&\Leftrightarrow L = 10^{6{,}25\log(P) + 1{,}25} = 10^{6{,}25\log(P)} \cdot 10^{1{,}25} = \left(10^{\log(P)}\right)^{6{,}25} \cdot 10^{1{,}25} = P^{6{,}25} \cdot 10^{1{,}25}
\end{aligned} \]
<p>Dit geeft \(a = 10^{1{,}25} \approx 17{,}78\) en \(b = 6{,}25\).</p>
<p class="alt">Kan ook:</p>
\[ \begin{aligned}
\log(P) = 0{,}16\log(L) - 0{,}20 &\Leftrightarrow 10^{\log(P)} = 10^{0{,}16\log(L) - 0{,}20} \\
&\Leftrightarrow P = 10^{0{,}16\log(L) - 0{,}20} = 10^{0{,}16\log(L)} \cdot 10^{-0{,}20} = \left(10^{\log(L)}\right)^{0{,}16} \cdot 10^{-0{,}20} = L^{0{,}16} \cdot 10^{-0{,}20} \\
&\Leftrightarrow L^{0{,}16} = P \cdot 10^{0{,}20} \Leftrightarrow L = P^{\frac{1}{0{,}16}} \cdot 10^{\frac{0{,}20}{0{,}16}}
\end{aligned} \]
<p>Dit geeft \(a = 10^{\frac{0{,}20}{0{,}16}} = 10^{1{,}25} \approx 17{,}78\) en \(b = \frac{1}{0{,}16} = 6{,}25\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Groeimodellen',
      intro: String.raw`<p>Een bioloog bestudeert de groei van een kolonie bacteriën. Op een zeker moment \((t = 0)\) is het gewicht van deze kolonie 576 milligram. Eén uur later \((t = 1)\) is het gewicht van deze kolonie 720 milligram.</p>
<p>De bioloog modelleert dit groeiproces met een formule van de vorm</p>
\[ W = a \cdot \mathrm{e}^{bt} \]
<p>In deze formule is \(W\) het gewicht van de kolonie in milligram en is \(t\) de tijd in uren.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) en \(b\) die passen bij bovenstaande gegevens.</p>`,
          uitwerking: String.raw`<p>\(t = 0\) geeft \(a \cdot \mathrm{e}^0 = 576 \Leftrightarrow a \cdot 1 = 576 \Leftrightarrow a = 576\)</p>
<p>\(t = 1\) geeft \(a \cdot \mathrm{e}^b = 720 \Leftrightarrow 576 \cdot \mathrm{e}^b = 720 \Leftrightarrow \mathrm{e}^b = \frac{720}{576} \Leftrightarrow \mathrm{e}^b = 1{,}25 \Leftrightarrow b = \ln(1{,}25) \; (\approx 0{,}2231)\)</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Vervolgens modelleert de bioloog dit groeiproces met de formule</p>
\[ W = (576 - 216t) \cdot \mathrm{e}^{0{,}69315t} \]
<p>met \(W\) en \(t\) zoals hierboven aangegeven.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de groeisnelheid \(\frac{\mathrm{d}W}{\mathrm{d}t}\) op \(t = 1\).<br>Geef uw antwoord in milligram per uur nauwkeurig.</p>`,
          uitwerking: String.raw`\[ \frac{\mathrm{d}W}{\mathrm{d}t} = -216 \cdot \mathrm{e}^{0{,}69315t} + (576 - 216t) \cdot \mathrm{e}^{0{,}69315t} \cdot 0{,}69315 \]
<p>Invullen van \(t = 1\) geeft</p>
\[ \begin{aligned}
\frac{\mathrm{d}W}{\mathrm{d}t} &= -216 \cdot \mathrm{e}^{0{,}69315} + (576 - 216) \cdot \mathrm{e}^{0{,}69315} \cdot 0{,}69315 \\
&\approx -216 \cdot 2{,}00001 + 360 \cdot 2{,}00001 \cdot 0{,}69315 \approx 67 \text{ milligram per uur}
\end{aligned} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De bioloog onderzoekt de invloed van de temperatuur op de groei van de bacteriën. Hij vindt daarbij het volgende verband tussen \(T\), de temperatuur van een kolonie in graden Celsius, en \(P\), het groeipercentage van het gewicht van deze kolonie over één uur:</p>
\[ P = \sqrt{111T + 54T^2 - T^3} - 100 \]
<p>Deze formule geldt voor temperaturen tussen \(15\,^\circ\text{C}\) en \(50\,^\circ\text{C}\).</p>`,
          tekst: String.raw`<p>Bereken in milligram nauwkeurig het gewicht van een kolonie na één uur, als gegeven wordt dat dit gewicht aan het begin van dit uur 110 milligram is en dat de temperatuur in dit uur gelijk gehouden wordt aan \(25\,^\circ\text{C}\).</p>`,
          uitwerking: String.raw`\[ T = 25 \text{ geeft } P = \sqrt{111 \cdot 25 + 54 \cdot 25^2 - 25^3} - 100 = \sqrt{20\,900} - 100 \approx 44{,}568 \]
<p>Een groeipercentage van \(44{,}568\) geeft een groeifactor van \(1{,}44568\).</p>
<p>Het gewicht na één uur is dus \(1{,}44568 \cdot 110 \approx 159\) milligram.</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de temperatuur tussen \(15\,^\circ\text{C}\) en \(50\,^\circ\text{C}\) waarvoor het groeipercentage van het gewicht van een kolonie maximaal is.</p>`,
          uitwerking: String.raw`\[ \frac{\mathrm{d}P}{\mathrm{d}T} = \frac{111 + 108T - 3T^2}{2\sqrt{111T + 54T^2 - T^3}} \]
\[ \frac{\mathrm{d}P}{\mathrm{d}T} = 0 \Leftrightarrow 111 + 108T - 3T^2 = 0 \Leftrightarrow T^2 - 36T - 37 = 0 \]
<p>Dit geeft \((T - 37)(T + 1) = 0\) of</p>
\[ T = \frac{36 \pm \sqrt{36^2 + 4 \cdot 37}}{2} = \frac{36 \pm \sqrt{1444}}{2} = \frac{36 \pm 38}{2} \Leftrightarrow T = -1 \vee T = 37 \]
<p>De enige oplossing met \(15 &lt; T &lt; 50\) is \(T = 37\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Fluit of munt',
      intro: String.raw`<p>Diederik is scheidsrechter bij het amateurvoetbal. Voorafgaande aan een wedstrijd gebruikt hij doorgaans een munt om te bepalen welke club mag aftrappen. Op een zekere dag is Diederik vergeten een munt mee te nemen en gebruikt hij zijn scheidsrechterfluit om te tossen. Daarbij geeft hij de keus op &ldquo;gaatje boven&rdquo; of niet (dus gaatje onder of op de zijkant).</p>
<p>Later vraagt Diederik zich af of de kans op &ldquo;gaatje boven&rdquo; gelijk is aan \(0{,}5\) of niet. Hij besluit om zes maal met de fluit te gooien en iedere keer te noteren of het gaatje wel (W) of niet (N) boven ligt. De serie komt er bijvoorbeeld zo uit te zien: WWNNWN.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Hoeveel verschillende series van zes zijn er mogelijk?</p>`,
          uitwerking: String.raw`<p>Er zijn \(2^6 = 64\) mogelijkheden.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Als in een serie een W gevolgd wordt door een N, of als een N gevolgd wordt door een W, noemen we dat een wisseling. Zo heeft de serie WWWWWW geen wisselingen, maar de serie WNWWWN heeft drie wisselingen.</p>`,
          tekst: String.raw`<p>Hoeveel series van zes zijn er met twee wisselingen?</p>`,
          uitwerking: String.raw`<p>In een rij van zes kunnen de twee wisselingen op \(\binom{5}{2} = 10\) manieren geplaatst worden.</p>
<p>Er zijn 10 series die met W beginnen en ook 10 die met een N beginnen, dat zijn er samen 20.</p>`,
        },
        {
          deel: 'c',
          punten: 1,
          voor: String.raw`<p>Afgaande op zijn ervaringen tot nu toe, heeft Diederik het idee dat de kans op &ldquo;gaatje boven&rdquo; kleiner is dan \(0{,}5\). Hij besluit dit te toetsen door de fluit 50 keer op te gooien. Bij 20 van deze 50 worpen is het resultaat &ldquo;gaatje boven&rdquo;.</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = 0{,}5\); \(H_1\colon p &lt; 0{,}5\)</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat het resultaat &ldquo;gaatje boven&rdquo; is bij precies 20 van deze 50 worpen als de kans op &ldquo;gaatje boven&rdquo; gelijk is aan \(0{,}5\).</p>`,
          uitwerking: String.raw`\[ P(X = 20) = \binom{50}{20} \cdot 0{,}5^{20} \cdot 0{,}5^{30} \approx 0{,}0419 \]`,
        },
        {
          deel: 'e',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Kunt u een conclusie trekken uit deze toetsingsprocedure?<br>Zo ja, wat is deze conclusie en waarom?<br>Zo nee, geef dan alle informatie aan die u nog meer nodig heeft om een conclusie te kunnen trekken.</p>`,
          uitwerking: String.raw`<p>Je kunt geen conclusie trekken uit deze toetsingsprocedure, want daarvoor moet je de overschrijdingskans \(P(X \le 20)\) vergelijken met de onbetrouwbaarheidsdrempel en beide zijn niet bekend.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Genoeg tijd voor het tentamen?',
      intro: String.raw`<p>Een tentamen bestaat uit open vragen en multiple choice vragen.</p>
<p>De tijd die kandidaten nodig hebben om de open vragen te beantwoorden is normaal verdeeld met een gemiddelde van 50 minuten en een standaardafwijking van 5 minuten.</p>
<p>Er nemen 2500 kandidaten deel aan dit tentamen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 30 520 240" role="img" aria-label="normale kromme met de oppervlakten 0,023, 0,136, 0,150, 0,191, 0,191, 0,150 (gekleurd), 0,136 en 0,023 tussen de grenzen mu min 2 sigma tot mu plus 2 sigma">
<path d="M295.0 200.0 L295.0 67.6 L295.7 68.3 L296.4 69.0 L297.1 69.7 L297.8 70.4 L298.5 71.1 L299.2 71.8 L299.9 72.5 L300.6 73.2 L301.3 74.0 L302.0 74.7 L302.7 75.5 L303.4 76.2 L304.1 77.0 L304.8 77.8 L305.5 78.6 L306.2 79.4 L306.9 80.2 L307.6 81.0 L308.3 81.8 L309.0 82.6 L309.7 83.4 L310.4 84.2 L311.1 85.1 L311.8 85.9 L312.5 86.8 L313.2 87.6 L313.9 88.5 L314.6 89.3 L315.3 90.2 L316.0 91.1 L316.7 92.0 L317.4 92.8 L318.1 93.7 L318.8 94.6 L319.5 95.5 L320.2 96.4 L320.9 97.3 L321.6 98.2 L322.3 99.1 L323.0 100.0 L323.7 100.9 L324.4 101.8 L325.1 102.7 L325.8 103.6 L326.5 104.5 L327.2 105.4 L327.9 106.3 L328.6 107.2 L329.3 108.1 L330.0 109.0 L330.0 200.0 Z" fill="#c7d7fb"/>
<line x1="20" y1="200" x2="500" y2="200" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="120.0" y1="179.7" x2="120.0" y2="206" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="190.0" y1="109.0" x2="190.0" y2="206" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="225.0" y1="67.6" x2="225.0" y2="222" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="260.0" y1="50.0" x2="260.0" y2="206" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="295.0" y1="67.6" x2="295.0" y2="222" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="330.0" y1="109.0" x2="330.0" y2="206" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="400.0" y1="179.7" x2="400.0" y2="206" stroke="#9aa0b4" stroke-width="1.5"/>
<path d="M22.0 199.5 L23.4 199.5 L24.8 199.5 L26.2 199.4 L27.6 199.4 L29.0 199.4 L30.4 199.3 L31.8 199.3 L33.2 199.2 L34.6 199.2 L36.0 199.1 L37.4 199.0 L38.8 199.0 L40.2 198.9 L41.6 198.8 L43.0 198.8 L44.4 198.7 L45.8 198.6 L47.2 198.5 L48.6 198.4 L50.0 198.3 L51.4 198.2 L52.8 198.1 L54.2 198.0 L55.6 197.9 L57.0 197.8 L58.4 197.6 L59.8 197.5 L61.2 197.3 L62.6 197.2 L64.0 197.0 L65.4 196.9 L66.8 196.7 L68.2 196.5 L69.6 196.3 L71.0 196.1 L72.4 195.9 L73.8 195.6 L75.2 195.4 L76.6 195.2 L78.0 194.9 L79.4 194.6 L80.8 194.3 L82.2 194.0 L83.6 193.7 L85.0 193.4 L86.4 193.1 L87.8 192.7 L89.2 192.4 L90.6 192.0 L92.0 191.6 L93.4 191.2 L94.8 190.7 L96.2 190.3 L97.6 189.8 L99.0 189.3 L100.4 188.9 L101.8 188.3 L103.2 187.8 L104.6 187.2 L106.0 186.7 L107.4 186.1 L108.8 185.4 L110.2 184.8 L111.6 184.1 L113.0 183.5 L114.4 182.8 L115.8 182.0 L117.2 181.3 L118.6 180.5 L120.0 179.7 L121.4 178.9 L122.8 178.0 L124.2 177.2 L125.6 176.3 L127.0 175.3 L128.4 174.4 L129.8 173.4 L131.2 172.4 L132.6 171.4 L134.0 170.3 L135.4 169.2 L136.8 168.1 L138.2 167.0 L139.6 165.8 L141.0 164.6 L142.4 163.4 L143.8 162.2 L145.2 160.9 L146.6 159.6 L148.0 158.3 L149.4 156.9 L150.8 155.6 L152.2 154.2 L153.6 152.8 L155.0 151.3 L156.4 149.8 L157.8 148.3 L159.2 146.8 L160.6 145.3 L162.0 143.7 L163.4 142.1 L164.8 140.5 L166.2 138.9 L167.6 137.2 L169.0 135.6 L170.4 133.9 L171.8 132.2 L173.2 130.5 L174.6 128.7 L176.0 127.0 L177.4 125.2 L178.8 123.5 L180.2 121.7 L181.6 119.9 L183.0 118.1 L184.4 116.3 L185.8 114.5 L187.2 112.7 L188.6 110.8 L190.0 109.0 L191.4 107.2 L192.8 105.4 L194.2 103.6 L195.6 101.8 L197.0 100.0 L198.4 98.2 L199.8 96.4 L201.2 94.6 L202.6 92.8 L204.0 91.1 L205.4 89.3 L206.8 87.6 L208.2 85.9 L209.6 84.2 L211.0 82.6 L212.4 81.0 L213.8 79.4 L215.2 77.8 L216.6 76.2 L218.0 74.7 L219.4 73.2 L220.8 71.8 L222.2 70.4 L223.6 69.0 L225.0 67.6 L226.4 66.3 L227.8 65.1 L229.2 63.8 L230.6 62.7 L232.0 61.5 L233.4 60.4 L234.8 59.4 L236.2 58.4 L237.6 57.5 L239.0 56.6 L240.4 55.8 L241.8 55.0 L243.2 54.3 L244.6 53.6 L246.0 53.0 L247.4 52.4 L248.8 51.9 L250.2 51.5 L251.6 51.1 L253.0 50.7 L254.4 50.5 L255.8 50.3 L257.2 50.1 L258.6 50.0 L260.0 50.0 L261.4 50.0 L262.8 50.1 L264.2 50.3 L265.6 50.5 L267.0 50.7 L268.4 51.1 L269.8 51.5 L271.2 51.9 L272.6 52.4 L274.0 53.0 L275.4 53.6 L276.8 54.3 L278.2 55.0 L279.6 55.8 L281.0 56.6 L282.4 57.5 L283.8 58.4 L285.2 59.4 L286.6 60.4 L288.0 61.5 L289.4 62.7 L290.8 63.8 L292.2 65.1 L293.6 66.3 L295.0 67.6 L296.4 69.0 L297.8 70.4 L299.2 71.8 L300.6 73.2 L302.0 74.7 L303.4 76.2 L304.8 77.8 L306.2 79.4 L307.6 81.0 L309.0 82.6 L310.4 84.2 L311.8 85.9 L313.2 87.6 L314.6 89.3 L316.0 91.1 L317.4 92.8 L318.8 94.6 L320.2 96.4 L321.6 98.2 L323.0 100.0 L324.4 101.8 L325.8 103.6 L327.2 105.4 L328.6 107.2 L330.0 109.0 L331.4 110.8 L332.8 112.7 L334.2 114.5 L335.6 116.3 L337.0 118.1 L338.4 119.9 L339.8 121.7 L341.2 123.5 L342.6 125.2 L344.0 127.0 L345.4 128.7 L346.8 130.5 L348.2 132.2 L349.6 133.9 L351.0 135.6 L352.4 137.2 L353.8 138.9 L355.2 140.5 L356.6 142.1 L358.0 143.7 L359.4 145.3 L360.8 146.8 L362.2 148.3 L363.6 149.8 L365.0 151.3 L366.4 152.8 L367.8 154.2 L369.2 155.6 L370.6 156.9 L372.0 158.3 L373.4 159.6 L374.8 160.9 L376.2 162.2 L377.6 163.4 L379.0 164.6 L380.4 165.8 L381.8 167.0 L383.2 168.1 L384.6 169.2 L386.0 170.3 L387.4 171.4 L388.8 172.4 L390.2 173.4 L391.6 174.4 L393.0 175.3 L394.4 176.3 L395.8 177.2 L397.2 178.0 L398.6 178.9 L400.0 179.7 L401.4 180.5 L402.8 181.3 L404.2 182.0 L405.6 182.8 L407.0 183.5 L408.4 184.1 L409.8 184.8 L411.2 185.4 L412.6 186.1 L414.0 186.7 L415.4 187.2 L416.8 187.8 L418.2 188.3 L419.6 188.9 L421.0 189.3 L422.4 189.8 L423.8 190.3 L425.2 190.7 L426.6 191.2 L428.0 191.6 L429.4 192.0 L430.8 192.4 L432.2 192.7 L433.6 193.1 L435.0 193.4 L436.4 193.7 L437.8 194.0 L439.2 194.3 L440.6 194.6 L442.0 194.9 L443.4 195.2 L444.8 195.4 L446.2 195.6 L447.6 195.9 L449.0 196.1 L450.4 196.3 L451.8 196.5 L453.2 196.7 L454.6 196.9 L456.0 197.0 L457.4 197.2 L458.8 197.3 L460.2 197.5 L461.6 197.6 L463.0 197.8 L464.4 197.9 L465.8 198.0 L467.2 198.1 L468.6 198.2 L470.0 198.3 L471.4 198.4 L472.8 198.5 L474.2 198.6 L475.6 198.7 L477.0 198.8 L478.4 198.8 L479.8 198.9 L481.2 199.0 L482.6 199.0 L484.0 199.1 L485.4 199.2 L486.8 199.2 L488.2 199.3 L489.6 199.3 L491.0 199.4 L492.4 199.4 L493.8 199.4 L495.2 199.5 L496.6 199.5 L498.0 199.5" fill="none" stroke="#2563eb" stroke-width="3"/>
<text x="67.5" y="186.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<text x="155.0" y="180.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="207.5" y="158.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text>
<text x="365.0" y="180.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="452.5" y="186.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<text x="256.0" y="138.0" fill="#4b4f63" text-anchor="end" font-size="11.5" font-weight="600">0,191</text>
<text x="264.0" y="138.0" fill="#4b4f63" text-anchor="start" font-size="11.5" font-weight="600">0,191</text>
<text x="120.0" y="222.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − 2σ</text>
<text x="190.0" y="222.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − σ</text>
<text x="260.0" y="222.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ</text>
<text x="330.0" y="222.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + σ</text>
<text x="400.0" y="222.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + 2σ</text>
<text x="225.0" y="240.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − ½σ</text>
<text x="295.0" y="240.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + ½σ</text>
</svg>
<figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\)</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het verwachte aantal kandidaten te berekenen dat na 60 minuten nog niet klaar is met het beantwoorden van de open vragen.</p>`,
          uitwerking: String.raw`<p>\(60 = 50 + 10 = \mu + 2\sigma\). De kans dat een kandidaat meer dan 60 minuten nodig heeft is dus \(0{,}023\).</p>
<p>De verwachtingswaarde van het aantal kandidaten dat meer dan 60 minuten nodig heeft is dan \(0{,}023 \cdot 2500 = 57{,}5\).</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Er zijn zes multiple choice vragen. Voor elk van deze vragen is de tijd die kandidaten nodig hebben om de vraag te beantwoorden normaal verdeeld met een gemiddelde van 10 minuten en een standaardafwijking van 2 minuten.</p>`,
          tekst: String.raw`<p>Bereken de kans dat een kandidaat meer dan 60 minuten nodig heeft om alle 6 de multiple choice vragen te beantwoorden.</p>`,
          uitwerking: String.raw`<p>Het gemiddelde van de totale tijd die een kandidaat nodig heeft is \(6 \cdot 10 = 60\) minuten.</p>
<p>De kans op een uitkomst boven het gemiddelde is bij iedere normale verdeling gelijk aan \(\frac{1}{2}\), dus ook in dit geval.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de standaardafwijking van de totale tijd die kandidaten nodig hebben om alle vragen (<u>open + multiple choice</u>) van het tentamen te beantwoorden.</p>`,
          uitwerking: String.raw`<p>Met \(X\) de tijd voor de open vragen en \(Y\) de tijd voor de multiple choice vragen volgt</p>
\[ \sigma_X^2 = 5^2 = 25; \quad \sigma_Y^2 = 6 \cdot 2^2 = 24 \]
\[ \text{Dus } \sigma_{X+Y} = \sqrt{\sigma_X^2 + \sigma_Y^2} = \sqrt{25 + 24} = \sqrt{49} = 7 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>Drie van de multiple choice vragen hebben 3 antwoordopties, de andere drie hebben 4 antwoordopties. Sandra beantwoordt alle multiple choice vragen op de gok.</p>`,
          tekst: String.raw`<p>Bereken de kans dat Sandra precies één van de multiple choice vragen goed beantwoordt.</p>`,
          uitwerking: String.raw`<p>De kans dat Sandra precies één van de drie vragen met 3 opties en geen vragen met 4 opties goed gokt is</p>
\[ 3 \cdot \frac{1}{3} \cdot \left(\frac{2}{3}\right)^2 \cdot \left(\frac{3}{4}\right)^3 = \frac{2^2 \cdot 3^4}{3^3 \cdot 4^3} = \frac{3}{16} \]
<p>De kans dat Sandra precies één van de drie vragen met 4 opties en geen vragen met 3 opties goed gokt is</p>
\[ 3 \cdot \frac{1}{4} \cdot \left(\frac{3}{4}\right)^2 \cdot \left(\frac{2}{3}\right)^3 = \frac{3^3 \cdot 2^3}{4^3 \cdot 3^3} = \frac{1}{8} \]
<p>De gevraagde kans is dus</p>
\[ \frac{3}{16} + \frac{1}{8} = \frac{3}{16} + \frac{2}{16} = \frac{5}{16} \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Eb en vloed',
      intro: String.raw`<p>De waterhoogte in de Westerschelde (een zeearm in Zeeland) verandert door de invloed van eb en vloed.</p>
<p>Voor een zekere week kan de waterhoogte benaderd worden met de formule</p>
\[ H = 25 + 175\sin(0{,}5t) \]
<p>In deze formule is \(H\) de waterhoogte in centimeters boven het gemiddelde zeeniveau en is \(t\) de tijd in uren met \(t = 0\) om middernacht op zondag.<br>Merk op dat \(0{,}5t\) in radialen is.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de minimale en de maximale waterhoogte.</p>`,
          uitwerking: String.raw`<p>De sinus is minimaal \(-1\) en maximaal 1, dus minimumhoogte \(25 - 175 = -150\) centimeter en maximumhoogte \(25 + 175 = 200\) centimeter.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch met hoeveel procent de waterhoogte toeneemt tussen 1 uur \((t = 1)\) en 2 uur \((t = 2)\) op zondagmorgen.</p>`,
          uitwerking: String.raw`<p>\(t = 1\) geeft \(H = 25 + 175\sin(0{,}5) \approx 108{,}9\) cm, \(t = 2\) geeft \(H = 25 + 175\sin(1) \approx 172{,}3\) cm.</p>
\[ \text{Dat is een toename van } \frac{172{,}3 - 108{,}9}{108{,}9} \times 100\% \approx 58\% \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de eerste twee tijdstippen na \(t = 1\) waarop de waterhoogte gelijk is aan die op \(t = 1\).</p>`,
          uitwerking: String.raw`<p>De periode van \(H\) is \(\frac{2\pi}{0{,}5} = 4\pi \approx 12{,}566\) uur.</p>
<p>De hoogte is dus ook gelijk aan de hoogte op \(t = 1\) voor \(t = 1 + 12{,}566 = 13{,}566\).</p>
<p>Op \(t = 0\) is de hoogte op de evenwichtsstand. Een halve periode later, dat is op \(t = 2\pi \approx 6{,}283\), is de hoogte ook op de evenwichtsstand.</p>
<p>En 1 uur voordat de hoogte ook op de evenwichtsstand is, is de hoogte gelijk aan die op \(t = 1\).</p>
<p>Dat is op \(t = 6{,}283 - 1 = 5{,}283\) uur.</p>
<p>De eerste twee tijdstippen na \(t = 1\) zijn dus \(t \approx 5{,}283\) en \(t \approx 13{,}566\).</p>`,
        },
      ],
    },
  ],
};
