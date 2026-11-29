/* Voorbeeldtentamen Wiskunde A, 20 april 2023. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T14 = {
  nr: 14,
  datum: '20 april 2023',
  duur: 150,
  cijfer: { deler: 8, plus: 1 },
  puntentabel: { 1: 16, 2: 15, 3: 16, 4: 13, 5: 12 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^4 - 4x^3 - 8x^2\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale waarde van \(f(x)\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 4x^3 - 12x^2 - 16x \\
f'(x) = 0 &\Leftrightarrow 4x(x^2 - 3x - 4) = 0 \Leftrightarrow x = 0 \vee x^2 - 3x - 4 = 0 \\
x^2 - 3x - 4 = 0 &\Leftrightarrow (x + 1)(x - 4) = 0 \Leftrightarrow x = -1 \vee x = 4
\end{aligned} \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
\[ f(0) = 0; \quad f(-1) = -3; \quad f(4) = -128 \]
<p>De minimumwaarde is dus \(f(4) = -128\).</p>
<p>Want voor grote negatieve of positieve waarden van \(x\) is \(f(x)\) een groot positief getal.</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = \sqrt{4x^2 + 48}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(a\) waarvoor de raaklijn aan de grafiek van \(g\) in het punt \(A(a, g(a))\) evenwijdig loopt aan de lijn \(y = -x\).</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{4 \cdot 2x}{2 \cdot \sqrt{4x^2 + 48}} \]
\[ g'(x) = -1 \Leftrightarrow 4 \cdot 2x = -2 \cdot \sqrt{4x^2 + 48} \Leftrightarrow 4x = -\sqrt{4x^2 + 48} \Rightarrow 16x^2 = 4x^2 + 48 \]
<p>Dit geeft \(12x^2 = 48 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2 \vee x = -2\).</p>
<p>\(g'(2) = 1\) en \(g'(-2) = -1\), dus alleen \(x = -2\) voldoet. De gevraagde waarde is \(a = -2\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Het verband tussen de grootheden \(Q\) en \(R\) wordt gegeven door de formule</p>
\[ \log(R) = 2\log(Q) + 3 \]
<p>Deze formule kan worden herleid tot een formule van de vorm</p>
\[ R = c \cdot Q^d \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(c\) en \(d\) in deze tweede formule.</p>`,
          uitwerking: String.raw`\[ \log(R) = 2\log(Q) + 3 \Leftrightarrow 10^{\log(R)} = 10^{2\log(Q) + 3} \Leftrightarrow R = 10^{2\log(Q) + 3} \]
<p>Dit geeft \(R = 10^{2\log(Q)} \cdot 10^3 = 10^{\log(Q^2)} \cdot 10^3 = Q^2 \cdot 1000\).</p>
<p>Hieruit volgt \(c = 1000\) en \(d = 2\).</p>
<p class="alt">Kan ook:</p>
\[ 2\log(Q) + 3 = \log(Q^2) + \log(1000) = \log(Q^2 \cdot 1000) \]
<p>Dit geeft \(\log(R) = \log(Q^2 \cdot 1000) \Leftrightarrow R = Q^2 \cdot 1000\).</p>
<p>Hieruit volgt \(c = 1000\) en \(d = 2\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'De verspreiding van een ziekte',
      intro: String.raw`<p>Wanneer een nieuwe virusziekte opduikt, stijgt het percentage van de bevolking dat door deze ziekte is getroffen vaak eerst, maar zal dit later weer dalen. Voor een bepaalde ziekte worden twee modellen geïntroduceerd voor de verspreiding van deze ziekte.</p>
<p>In het eerste model wordt \(P\), het percentage van de bevolking dat door de ziekte is getroffen, gegeven door de formule</p>
\[ P = \frac{30t}{t^2 + 36} \]
<p>In deze formule is \(t\) de tijd in weken nadat de ziekte voor het eerst ontdekt is.</p>
<p>In de figuur hieronder ziet u de grafiek die het verband weergeeft tussen \(P\) en \(t\).</p>
<figure class="tfig"><svg viewBox="0 0 600 200" role="img" aria-label="grafiek van P tegen t: stijgt vanaf de oorsprong naar een top en daalt daarna langzaam">
<defs><marker id="t14pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="20" y1="150" x2="594" y2="150" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t14pijl)"/>
<line x1="90" y1="192" x2="90" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t14pijl)"/>
<text x="98" y="24" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">P</text>
<text x="578" y="140" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M90.0 150.0 L95.4 144.3 L100.8 138.7 L106.2 133.2 L111.6 127.7 L117.0 122.4 L122.4 117.3 L127.8 112.4 L133.2 107.7 L138.6 103.2 L144.0 99.0 L149.4 95.1 L154.8 91.4 L160.2 88.0 L165.6 84.9 L171.0 82.0 L176.4 79.4 L181.8 77.1 L187.2 75.0 L192.6 73.2 L198.0 71.5 L203.4 70.1 L208.8 68.9 L214.2 67.9 L219.6 67.1 L225.0 66.4 L230.4 65.9 L235.8 65.5 L241.2 65.2 L246.6 65.0 L252.0 65.0 L257.4 65.0 L262.8 65.2 L268.2 65.4 L273.6 65.7 L279.0 66.0 L284.4 66.4 L289.8 66.8 L295.2 67.3 L300.6 67.8 L306.0 68.4 L311.4 69.0 L316.8 69.6 L322.2 70.2 L327.6 70.9 L333.0 71.5 L338.4 72.2 L343.8 72.9 L349.2 73.6 L354.6 74.3 L360.0 75.0 L365.4 75.7 L370.8 76.4 L376.2 77.1 L381.6 77.8 L387.0 78.5 L392.4 79.2 L397.8 79.9 L403.2 80.6 L408.6 81.3 L414.0 82.0 L419.4 82.7 L424.8 83.3 L430.2 84.0 L435.6 84.7 L441.0 85.3 L446.4 86.0 L451.8 86.6 L457.2 87.2 L462.6 87.8 L468.0 88.4 L473.4 89.1 L478.8 89.6 L484.2 90.2 L489.6 90.8 L495.0 91.4 L500.4 91.9 L505.8 92.5 L511.2 93.0 L516.6 93.6 L522.0 94.1 L527.4 94.6 L532.8 95.1 L538.2 95.7 L543.6 96.2 L549.0 96.6 L554.4 97.1 L559.8 97.6 L565.2 98.1 L570.6 98.5 L576.0 99.0" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het aantal weken waarin volgens dit eerste model meer dan 2% van de bevolking getroffen is door deze ziekte.</p>`,
          uitwerking: String.raw`\[ P = 2 \Leftrightarrow \frac{30t}{t^2 + 36} = 2 \Leftrightarrow 30t = 2(t^2 + 36) \Leftrightarrow 15t = t^2 + 36 \Leftrightarrow t^2 - 15t + 36 = 0 \]
\[ \Leftrightarrow (t - 3)(t - 12) = 0 \Leftrightarrow t = 3 \vee t = 12 \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
<p>\(P > 2\) als \(3 &lt; t &lt; 12\), dat is gedurende \(12 - 3 = 9\) weken.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het maximale percentage van de bevolking dat volgens dit eerste model getroffen is door de ziekte.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}P}{\text{d}t} = \frac{30(t^2 + 36) - 30t \cdot 2t}{(t^2 + 36)^2} \]
\[ \frac{\text{d}P}{\text{d}t} = 0 \Leftrightarrow 30(t^2 + 36) - 30 \cdot 2t^2 = 0 \Leftrightarrow t^2 + 36 - 2t^2 = 0 \Leftrightarrow 36 - t^2 = 0 \Leftrightarrow t^2 = 36 \Leftrightarrow t = \pm 6 \]
<p>\(t = 6\) geeft \(P = \dfrac{30 \cdot 6}{36 + 36} = \dfrac{180}{72} = 2{,}5\); \(t = -6\) valt buiten het domein van \(P\).</p>
<p>Het maximale percentage is dus 2,5%.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>In het tweede model wordt \(P\), het percentage van de bevolking dat door de ziekte is getroffen, gegeven door de formule</p>
\[ P = 1{,}4t \cdot \text{e}^{-0{,}2t} \]
<p>In deze formule is \(t\) weer de tijd in weken nadat de ziekte voor het eerst ontdekt is.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop het percentage van de bevolking dat getroffen door de ziekte maximaal is volgens dit tweede model.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}P}{\text{d}t} = 1{,}4 \cdot \text{e}^{-0{,}2t} + 1{,}4t \cdot \text{e}^{-0{,}2t} \cdot -0{,}2 \]
\[ \frac{\text{d}P}{\text{d}t} = 0 \Leftrightarrow 1{,}4 \cdot \text{e}^{-0{,}2t} - 1{,}4 \cdot 0{,}2t \cdot \text{e}^{-0{,}2t} = 0 \Leftrightarrow 1{,}4\text{e}^{-0{,}2t} = 1{,}4 \cdot 0{,}2t \cdot \text{e}^{-0{,}2t} \Leftrightarrow 1 = 0{,}2t \Leftrightarrow t = 5 \]
<p>Het percentage is dus maximaal 5 weken nadat de ziekte voor het eerst ontdekt is.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Pachisi',
      intro: String.raw`<p>Pachisi is een eeuwenoud Indiaas bordspel dat gezien kan worden als een voorloper van het Britse spel Ludo en het Nederlandse spel Mens-Erger-Je-Niet. In plaats van een dobbelsteen wordt het aantal zetten dat een speler bij elke beurt kan doen, bepaald door een worp van zes kaurischelpen.</p>
<p>In de onderstaande tabel staan voor een bepaalde set van zes kaurischelpen de mogelijke uitkomsten van elke worp en de bijbehorende kansen.</p>
<table class="ttab"><thead><tr><th>Aantal schelpen met de opening boven</th><th>6</th><th>5</th><th>4</th><th>3</th><th>2</th><th>1</th><th>0</th></tr></thead>
<tbody><tr><td>Aantal zetten</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>10</td><td>25</td></tr>
<tr><td>Kans</td><td>0,10</td><td>0,13</td><td>0,17</td><td>0,20</td><td>0,25</td><td>0,10</td><td>0,05</td></tr></tbody></table>
<p>Albert speelt dit spel met zijn vrouw Betty.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken het verwachte aantal zetten dat Albert krijgt bij zijn eerste worp van de zes kaurischelpen.</p>`,
          uitwerking: String.raw`<p>Als \(X\) het aantal zetten is dat Albert bij de eerste worp krijgt, dan geldt:</p>
\[ \begin{aligned}
E(X) &= 6 \cdot P(X = 6) + 5 \cdot P(X = 5) + 4 \cdot P(X = 4) + 3 \cdot P(X = 3) + 2 \cdot P(X = 2) \\
&\quad + 10 \cdot P(X = 10) + 25 \cdot P(X = 25) \\
&= 6 \cdot 0{,}10 + 5 \cdot 0{,}13 + 4 \cdot 0{,}17 + 3 \cdot 0{,}20 + 2 \cdot 0{,}25 + 10 \cdot 0{,}10 + 25 \cdot 0{,}05 = 5{,}28
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat Albert precies 12 zetten krijgt uit zijn eerste <u>twee</u> worpen met de zes kaurischelpen.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(\text{beide worpen } 6) &= 0{,}10 \cdot 0{,}10 = 0{,}01 \\
P(\text{eerste worp } 2\text{, tweede worp } 10) &= 0{,}25 \cdot 0{,}10 = 0{,}025 \\
P(\text{eerste worp } 10\text{, tweede worp } 2) &= 0{,}10 \cdot 0{,}25 = 0{,}025
\end{aligned} \]
<p>De gevraagde kans is dus \(0{,}01 + 0{,}025 + 0{,}025 = 0{,}06\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat Albert tenminste 11 zetten krijgt uit zijn eerste <u>vijf</u> worpen met de zes kaurischelpen.</p>`,
          uitwerking: String.raw`<p>Albert krijgt meer dan 10 zetten als hij tenminste één keer geen 2 zetten krijgt.</p>
<p>De kans dat hij bij alle worpen 2 zetten krijgt is \(0{,}25^5\).</p>
<p>De gevraagde kans is dus \(1 - 0{,}25^5 = 0{,}9990234375\).</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Na een tijdje willen hun dochters, Carla en Dinie, en hun zonen, Eddie en Freddie, meespelen met Albert en Betty. Ze vormen daarvoor door loting twee teams van drie.</p>`,
          tekst: String.raw`<p>Bereken de kans dat één van deze teams geheel uit mannen bestaat en het andere team geheel uit vrouwen.</p>`,
          uitwerking: String.raw`<p>Het team van Albert bestaat alleen uit mannen als Eddie en Freddie beide bij hem in het team zitten. Het andere team bestaat dan alleen uit vrouwen.</p>
<p>Er zijn \(\binom{5}{2} = 10\) manieren waarop de andere twee spelers in het team van Albert gekozen kunnen worden. Bij precies één van die manieren komen Eddie en Freddie in het team van Albert.</p>
<p>De kans dat dit gebeurt is dus \(\dfrac{1}{10}\).</p>
<p class="alt">Kan ook:</p>
<p>Er zijn \(\binom{6}{3} = 20\) manieren om een team van 3 van de zes spelers te vormen.</p>
<p>Bij één van die manieren bestaat het eerste team dat gevormd wordt uit mannen (en het andere team uit vrouwen). Er is ook één manier waarop het eerste team dat gevormd wordt uit vrouwen bestaat (en het andere uit mannen).</p>
<p>Bij 2 van de 20 manieren bestaan de teams dus uit alleen mannen en alleen vrouwen. De kans hierop is \(\dfrac{2}{20} = \dfrac{1}{10}\).</p>
<p class="alt">Kan ook:</p>
<p>Je kunt de teams vormen door de zes spelers op een rij te zetten.</p>
\[ P(MMMVVV) = \frac{3}{6} \cdot \frac{2}{5} \cdot \frac{1}{4} \cdot \frac{3}{3} \cdot \frac{2}{2} \cdot \frac{1}{1} = \frac{1}{20} \]
\[ P(VVVMMM) = \frac{3}{6} \cdot \frac{2}{5} \cdot \frac{1}{4} \cdot \frac{3}{3} \cdot \frac{2}{2} \cdot \frac{1}{1} = \frac{1}{20} \]
<p>De gevraagde kans is dus \(\dfrac{1}{20} + \dfrac{1}{20} = \dfrac{1}{10}\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Otterpopulaties',
      intro: String.raw`<p>De Euraziatische otter is een semiaquatisch zoogdier afkomstig uit Europa en Azië. In Nederland was de otter bijna uitgestorven, maar de laatste jaren bloeien de populaties weer op.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>In een zeker natuurgebied waren er 45 otters in 2010, waren er 60 otters in 2015 en waren er 80 otters in 2020.</p>`,
          tekst: String.raw`<p>Wat voor groeimodel past het best bij deze data, een lineair model of een exponentieel model? Verklaar uw antwoord!</p>`,
          uitwerking: String.raw`<p>Bij lineaire groei neemt het aantal otters van 2015 tot 2020 evenveel toe als tussen 2010 en 2015. Dit is hier niet het geval want \(80 - 60 \ne 60 - 45\).</p>
<p>Bij exponentiële groei groeit het aantal otters van 2015 tot 2020 met dezelfde factor als tussen 2010 en 2015. Dit is hier wel het geval want \(\dfrac{80}{60} = \dfrac{60}{45} = \dfrac{4}{3}\).</p>
<p>Een exponentieel model past dus het beste bij deze gegevens.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>In een tweede natuurgebied neemt het aantal otters met 4% per jaar toe.</p>`,
          tekst: String.raw`<p>Bereken de tijd in maanden waarin het aantal otters in dit tweede natuurgebied zal verdubbelen als de populatie met 4% per jaar blijft groeien.</p>`,
          uitwerking: String.raw`<p>Groeiformule: \(A = b \cdot g^t\) met \(g = 1{,}04\).</p>
<p>Verdubbeling geeft \(1{,}04^t = 2\), dus \(t = {}^{1{,}04}\!\log(2) \approx 17{,}67\) jaar.</p>
<p>Dit is \(12 \times 17{,}67 \approx 212\) maanden (ofwel 17 jaar en 8 maanden).</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>In een derde natuurgebied was het aantal otters zo groot, dat er niet genoeg vissen meer waren om ze te voeden. Daarom nam het aantal otters af, maar toen nam het aantal vissen weer toe, gevolgd door een toename van het aantal otters. En toen nam het aantal vissen weer af en herhaalde het proces zich. In de jaren 2010, 2014, 2018 en 2022 bereikte het aantal otters in dit natuurgebied zijn maximum van 120. In de jaren 2012, 2016 en 2020 bereikte het aantal otters in dit natuurgebied zijn minimum van 70.</p>
<p>Het aantal otters in dit natuurgebied kan worden gemodelleerd met een formule van de vorm</p>
\[ A = a + b \cdot \sin(c(t - d)) \]
<p>In deze formule is \(A\) het aantal otters in dit natuurgebied en is \(t\) de tijd in jaren, met \(t = 0\) in 2010.</p>`,
          tekst: String.raw`<p>Bepaal de waarden van \(a\), \(b\), \(c\) en \(d\) in deze formule. Licht je antwoorden toe.</p>`,
          uitwerking: String.raw`<p>De minimale waarde van \(A\) is 70, de maximale waarde van \(A\) is 120.</p>
<p>Dit geeft \(a = \text{evenwichtsstand} = \dfrac{70 + 120}{2} = \dfrac{190}{2} = 95\)</p>
<p>en \(b = \text{amplitude} = 120 - 95 = 95 - 70 = 25\).</p>
<p>\(\text{periode} = \dfrac{2\pi}{c}\) geeft \(c = \dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{4} = \tfrac{1}{2}\pi\).</p>
<p>Op \(t = 0\) is \(A\) maximaal, dus is \(\sin(c(t - d)) = \sin\left(\tfrac{1}{2}\pi \cdot -d\right)\) gelijk aan \(\sin\left(\tfrac{1}{2}\pi\right)\).</p>
<p>Dit geeft \(-d = 1 \Leftrightarrow d = -1\).</p>
<p class="alt">Kan ook (berekening van \(d\)):</p>
<p>De evenwichtsstand wordt stijgend gepasseerd op \(t = \tfrac{3}{4}\,\text{periode} = \tfrac{3}{4} \cdot 4 = 3\).</p>
<p>\(t - d = 0\) geeft dan \(3 - d = 0 \Leftrightarrow d = 3\).</p>
<p>Ook goed zijn \(d = -5\), \(d = -9\) enzovoort en \(d = 7\), \(d = 11\) enzovoort.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Bonobo’s',
      intro: String.raw`<p>De bonobo (Pan paniscus), historisch ook wel de dwergchimpansee genoemd, is een met uitsterven bedreigde mensapensoort en een van de twee soorten die deel uitmaken van het geslacht Pan, de andere is de gewone chimpansee (Pan troglodytes). De bonobo komt voor in een gebied van 500.000 km<sup>2</sup> in het Congobekken in de Democratische Republiek Congo, Centraal-Afrika. Bron: Wikipedia.</p>
<p>De lengte van volwassen bonobo’s in het wild is normaal verdeeld met een gemiddelde van \(\mu = 76{,}5\) cm en een standaardafwijking van \(\sigma = 2{,}2\) cm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Gebruik de vuistregels om het percentage van deze apen te bepalen dat een lengte heeft die tussen 72,1 cm en 78,7 cm ligt.</p>`,
          uitwerking: String.raw`<p>\(72{,}1 = 76{,}5 - 2 \cdot 2{,}2 = \mu - 2\sigma\); \(78{,}7 = 76{,}5 + 2{,}2 = \mu + \sigma\)</p>
<p>Volgens de vuistregels heeft 68% een lengte tussen \(\mu - \sigma\) en \(\mu + \sigma\) en heeft 95% een lengte tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\).</p>
<p>Dit betekent dat \(\dfrac{68}{2} = 34\)% een lengte heeft tussen \(\mu\) en \(\mu + \sigma\) en dat \(\dfrac{95}{2} = 47{,}5\)% een lengte heeft tussen \(\mu - 2\sigma\) en \(\mu\).</p>
<p>Hieruit volgt dat \(47{,}5 + 34 = 81{,}5\)% een lengte heeft tussen \(\mu - 2\sigma\) en \(\mu + \sigma\).</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Een dierentuin heeft een grote populatie bonobo’s. De verzorgers willen toetsen of de gemiddelde lengte van hun bonobo’s afwijkt van de gemiddelde lengte van de bonobo’s in het wild. Voor deze toetsingsprocedure meten ze de lengte van 16 volwassen bonobo’s in de dierentuin. Ze gaan ervan uit dat de lengte van de bonobo’s in de dierentuin normaal verdeeld is met een standaardafwijking van \(\sigma = 2{,}2\) cm en nemen een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0\colon \mu = 76{,}5; \quad H_1\colon \mu \ne 76{,}5 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als de gemiddelde lengte van de 16 bonobo’s uit de dierentuin 75,5 cm is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\), de gemiddelde lengte van de bonobo’s in de steekproef, is normaal verdeeld met \(\mu_T = 76{,}5\) en \(\sigma_T = \dfrac{2{,}2}{\sqrt{16}} = \dfrac{2{,}2}{4} = 0{,}55\).</p>
<p>De linker grens bij deze tweezijdige toetsingsprocedure met \(\alpha = 0{,}05\) is</p>
\[ g_l = \mu_T - 1{,}96\sigma_T = 76{,}5 - 1{,}96 \cdot 0{,}55 = 75{,}422 \]
<p>De gevonden steekproefuitkomst ligt tussen deze linker grens en \(\mu_T\) (en dus ook tussen deze linker grens en de rechter grens \(g_r = \mu_T + 1{,}96\sigma_T\)).</p>
<p>Dit betekent dat de nulhypothese niet wordt verworpen.</p>
<p>(De gemiddelde lengte van de bonobo’s in de dierentuin wijkt dus niet significant af van de gemiddelde lengte van de bonobo’s in het wild.)</p>`,
        },
      ],
    },
  ],
};
