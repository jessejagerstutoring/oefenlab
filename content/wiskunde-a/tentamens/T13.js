/* Voorbeeldtentamen Wiskunde A, 15 december 2022. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T13 = {
  nr: 13,
  datum: '15 december 2022',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 19, 2: 10, 3: 17, 4: 14, 5: 8, 6: 13 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = 48x^4 - 64x^3 + 24x^2 - 1\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale waarde van \(f(x)\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 48 \cdot 4x^3 - 64 \cdot 3x^2 + 24 \cdot 2x = 192x^3 - 192x^2 + 48x \\
f'(x) = 0 &\Leftrightarrow 48x(4x^2 - 4x + 1) = 0 \Leftrightarrow x = 0 \vee 4x^2 - 4x + 1 = 0 \\
4x^2 - 4x + 1 = 0 &\Leftrightarrow (2x - 1)^2 = 0 \Leftrightarrow x = \tfrac{1}{2} \quad \text{of} \quad x = \frac{4 \pm 0}{2 \cdot 4} = \tfrac{1}{2}
\end{aligned} \]
<p>\(f(0) = -1\); \(f\left(\tfrac{1}{2}\right) = 0\), de minimumwaarde is dus \(f(0) = -1\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = x \cdot \text{e}^{-2x}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch een vergelijking van de raaklijn aan de grafiek van \(g\) in de oorsprong \(O(0, 0)\).</p>`,
          uitwerking: String.raw`\[ g'(x) = 1 \cdot \text{e}^{-2x} + x \cdot \text{e}^{-2x} \cdot -2 = \text{e}^{-2x} - 2x\text{e}^{-2x} \]
\[ g'(0) = 1 \cdot \text{e}^{0} - 0 \cdot \text{e}^{0} = 1 - 0 = 1 \]
<p>De vergelijking van de raaklijn is dus \(y = x\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = 3 \cdot 4^x\).</p>`,
          tekst: String.raw`<p>Los de vergelijking \(h(x) = 108\) algebraïsch op.<br>Geef een benadering van uw antwoord afgerond op 3 cijfers achter de decimale komma.</p>`,
          uitwerking: String.raw`\[ h(x) = 108 \Leftrightarrow 3 \cdot 4^x = 108 \Leftrightarrow 4^x = 36 \Leftrightarrow x = {}^{4}\!\log(36) = \frac{\log(36)}{\log(4)} \approx 2{,}585 \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Het verband tussen de grootheden \(Q\) en \(R\) wordt gegeven door de formule</p>
\[ \log(R) = \tfrac{1}{5}Q - 3 \]
<p>Deze formule kan worden herleid tot een formule van de vorm</p>
\[ R = c \cdot d^{Q} \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(c\) en \(d\) in deze tweede formule.</p>`,
          uitwerking: String.raw`\[ \log(R) = \tfrac{1}{5}Q - 3 \Leftrightarrow 10^{\log(R)} = 10^{\frac{1}{5}Q - 3} \Leftrightarrow R = 10^{\frac{1}{5}Q - 3} = 10^{\frac{1}{5}Q} \cdot 10^{-3} = \left(10^{\frac{1}{5}}\right)^{Q} \cdot 10^{-3} \]
<p>Hieruit volgt \(c = 10^{-3} = 0{,}001\) en \(d = 10^{\frac{1}{5}} = \sqrt[5]{10} \approx 1{,}5849\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Tegels in een patio',
      intro: String.raw`<p>Bert legt tegels in zijn patio.<br>In de eerste stap legt hij een rode tegel aan de rand van de patio.<br>In de tweede stap voegt hij links en rechts een groene tegel toe en legt hij een rij groene tegels boven de eerste drie tegels.<br>In de volgende stappen voegt hij op een vergelijkbare manier rode en groene tegels toe.</p>
<p>In de figuur hieronder ziet u het patroon van de tegels na vijf stappen.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" style="max-width:520px" role="img" aria-label="Patroon van rode en groene tegels na vijf stappen: 9 tegels breed en 5 tegels hoog, met afwisselend rode en groene lagen in de vorm van omgekeerde U's rond één rode tegel onderaan in het midden"><rect x="80" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="120" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="160" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="200" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="240" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="280" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="320" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="360" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="400" y="20" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="80" y="60" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="120" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="160" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="200" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="240" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="280" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="320" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="360" y="60" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="400" y="60" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="80" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="120" y="100" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="160" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="200" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="240" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="280" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="320" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="360" y="100" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="400" y="100" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="80" y="140" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="120" y="140" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="160" y="140" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="200" y="140" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="240" y="140" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="280" y="140" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="320" y="140" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="360" y="140" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="400" y="140" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="80" y="180" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="120" y="180" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="160" y="180" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="200" y="180" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="240" y="180" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="280" y="180" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="320" y="180" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><rect x="360" y="180" width="40" height="40" fill="#3fb565" stroke="#4b4f63" stroke-width="1"/><rect x="400" y="180" width="40" height="40" fill="#e5484d" stroke="#4b4f63" stroke-width="1"/><line x1="10" y1="220" x2="510" y2="220" stroke="#4b4f63" stroke-width="3"/></svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Hoeveel groene tegels worden er in de zesde stap toegevoegd?</p>`,
          uitwerking: String.raw`<p>5 tegels links, 5 tegels rechts en \(9 + 2\) tegels boven geeft 21 tegels.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Het aantal tegels dat in stap \(n\) wordt toegevoegd, wordt gegeven door de recursieve formule</p>
\[ \left\{ \begin{aligned} a(n + 1) &= a(n) + 4 \\ a(1) &= 1 \end{aligned} \right. \]
<p>De directe formule voor dit aantal is \(a(n) = 4n - 3\).</p>`,
          tekst: String.raw`<p>Laat zien hoe deze directe formule wordt afgeleid uit de recursieve formule.</p>`,
          uitwerking: String.raw`<p>\(a(n)\) is een rekenkundige rij waarbij iedere term 4 groter is dan de vorige.</p>
<p>Dit geeft \(a(n) = a(1) + (n - 1) \cdot 4 = 1 + (n - 1) \cdot 4 = 1 + 4n - 4 = 4n - 3\).</p>
<p class="alt">Kan ook:</p>
<p>De directe formule voor een rekenkundige rij \(u(n)\) (lineair verband) wordt gegeven door \(u(n) = b + an\) met \(b = u(0)\).</p>
<p>Uit de recursieve formule volgt \(a = 4\).</p>
<p>Uit \(a(n + 1) = a(n) + 4\) volgt \(a(1) = a(0) + 4 \Leftrightarrow a(0) = a(1) - 4 = 1 - 4 = -3\).</p>
<p>Dit geeft \(a(n) = -3 + 4n = 4n - 3\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Het totale aantal tegels dat na stap \(n\) gelegd is, wordt gegeven door een formule van de vorm \(t(n) = pn^2 - qn\).</p>`,
          tekst: String.raw`<p>Bereken met behulp van de somformule van een rekenkundige rij de waarden van \(p\) en \(q\) in deze formule.</p>`,
          uitwerking: String.raw`\[ \text{Som} = \tfrac{1}{2} \cdot \text{aantal termen} \cdot (u_e + u_l) \quad \text{met} \quad u_e = a(1) = 1 \quad \text{en} \quad u_l = a(n) = 4n - 3 \]
<p>Dit geeft</p>
\[ \text{Som} = \tfrac{1}{2} \cdot n \cdot (1 + 4n - 3) = \tfrac{1}{2} \cdot n \cdot (4n - 2) = \tfrac{1}{2} \cdot (4n^2 - 2n) = 2n^2 - n \]
<p>Hieruit volgt \(p = 2\) en \(q = 1\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Fruit en een raaf',
      intro: String.raw`<p>Het spelletje Boomgaard gaat over een fruitmand met vier kleuren fruit en een raaf, die probeert om de fruitmand te stelen.<br>Bij het begin van een beurt moet een speler werpen met een dobbelsteen met vier gekleurde zijden (groen, blauw, rood en geel), een zijde met de raaf en een zijde met een fruitmand. Als één van de kleuren boven komt, wordt een stuk fruit van die kleur in de fruitmand gelegd en als de fruitmand boven komt, mag de speler een stuk fruit van de kleur van zijn keuze in de fruitmand leggen.<br>Maar als de raaf boven komt, komt hij een stap dichter bij het stelen van de fruitmand.</p>
<p>Neem in vraag a en b aan dat de dobbelsteen eerlijk is, dus dat elk van de zes zijden een even grote kans heeft om boven te komen bij elke worp.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Hielke speelt dit spelletje met zijn kleinkinderen. Ze merken op dat de zijde met de raaf in de eerste 40 beurten geen enkele keer boven komt. Na wat rekenwerk neemt Hielke aan dat de kans hierop kleiner is dan 1 op 1500.</p>`,
          tekst: String.raw`<p>Onderzoek of Hielkes aanname juist is.</p>`,
          uitwerking: String.raw`<p>Voor iedere beurt is de kans dat de raaf niet boven komt gelijk aan \(\tfrac{5}{6}\).</p>
<p>De kans dat de raaf niet boven komt in 40 beurten is dus \(\left(\tfrac{5}{6}\right)^{40} \approx 0{,}00068\).</p>
<p>\(\tfrac{1}{1500} \approx 0{,}00067\), dus Hielke heeft (net aan) niet gelijk.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de zijde met de fruitmand tenminste twee keer boven komt in de eerste tien worpen van een spel.</p>`,
          uitwerking: String.raw`<p>De kans dat de fruitmand geen enkele keer boven komt is \(\left(\tfrac{5}{6}\right)^{10}\).</p>
<p>De kans dat de fruitmand precies één keer boven komt is \(\binom{10}{1} \cdot \tfrac{1}{6} \cdot \left(\tfrac{5}{6}\right)^{9}\).</p>
<p>De kans dat de fruitmand minstens twee keer boven komt is</p>
\[ 1 - \left( \left(\tfrac{5}{6}\right)^{10} + \binom{10}{1} \cdot \tfrac{1}{6} \cdot \left(\tfrac{5}{6}\right)^{9} \right) \approx 0{,}5155 \]`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Nadat ze dit spel een aantal keer gespeeld hebben, vermoedt Hielke dat de dobbelsteen niet eerlijk is. Hij besluit om dit te toetsen door 100 keer met deze dobbelsteen te werpen en te tellen hoeveel keer de zijde met de raaf boven komt in deze 100 worpen.</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = \tfrac{1}{6}\); \(H_1\colon p \ne \tfrac{1}{6}\)</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>In deze 100 worpen komt de zijde met de raaf 10 keer boven. Dit geeft een overschrijdingskans van 0,0477.</p>`,
          tekst: String.raw`<p>Bereken de verwachtingswaarde en de standaardafwijking van de toetsingsgrootheid die gebruikt is om deze overschrijdingskans te berekenen.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(X\), het aantal malen "raaf" bij deze 100 worpen, is binomiaal verdeeld met \(n = 100\) en \(p = \tfrac{1}{6}\).</p>
\[ E(X) = np = 100 \cdot \tfrac{1}{6} = 16\tfrac{2}{3} \approx 16{,}67; \quad \sigma(X) = \sqrt{n \cdot p \cdot (1 - p)} = \sqrt{100 \cdot \tfrac{1}{6} \cdot \tfrac{5}{6}} \approx 3{,}7268 \]`,
        },
        {
          deel: 'e',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Kunt u een conclusie trekken uit deze toetsingsprocedure?<br>Zo ja, wat is deze conclusie en waarom?<br>Zo nee, geef dan alle informatie aan die u nog meer nodig heeft om een conclusie te kunnen trekken.</p>`,
          uitwerking: String.raw`<p>Je kunt geen conclusie trekken uit deze toetsingsprocedure, want daarvoor moet je de gegeven overschrijdingskans vergelijken met de onbetrouwbaarheidsdrempel en deze is niet bekend.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Appels in een doosje',
      intro: String.raw`<p>Het gewicht van de bekende Nederlandse Elstar appels is normaal verdeeld met een gemiddelde van \(\mu = 145\) g en een standaardafwijking van \(\sigma = 10\) g.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling met de kansen per gebied: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min 1,5 sigma 0,044; het gekleurde gebied tussen mu min 1,5 sigma en mu min sigma; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus sigma 0,341; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023."><polygon points="147.5,230 147.5,174.8 148.3,174 149,173.1 149.8,172.3 150.5,171.4 151.3,170.6 152,169.7 152.8,168.8 153.5,168 154.3,167.1 155,166.2 155.8,165.3 156.5,164.4 157.3,163.5 158,162.6 158.8,161.7 159.5,160.7 160.3,159.8 161,158.9 161.8,157.9 162.5,157 163.3,156 164,155.1 164.8,154.1 165.5,153.1 166.3,152.2 167,151.2 167.8,150.2 168.5,149.2 169.3,148.2 170,147.3 170.8,146.3 171.5,145.3 172.3,144.3 173,143.3 173.8,142.2 174.5,141.2 175.3,140.2 176,139.2 176.8,138.2 177.5,137.2 178.3,136.1 179,135.1 179.8,134.1 180.5,133.1 181.3,132 182,131 182.8,130 183.5,129 184.3,127.9 185,126.9 185,230" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><line x1="110" y1="207" x2="110" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="147.5" y1="174.8" x2="147.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="185" y1="126.9" x2="185" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="222.5" y1="80" x2="222.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="60" x2="260" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="335" y1="126.9" x2="335" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="410" y1="207" x2="410" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="15" y1="230" x2="505" y2="230" stroke="#9aa0b4" stroke-width="1.5"/><polyline points="20,229 21.5,228.9 23,228.8 24.5,228.8 26,228.7 27.5,228.6 29,228.5 30.5,228.4 32,228.3 33.5,228.2 35,228.1 36.5,228 38,227.9 39.5,227.7 41,227.6 42.5,227.5 44,227.3 45.5,227.2 47,227 48.5,226.8 50,226.6 51.5,226.4 53,226.2 54.5,226 56,225.8 57.5,225.6 59,225.3 60.5,225.1 62,224.8 63.5,224.5 65,224.2 66.5,223.9 68,223.6 69.5,223.2 71,222.9 72.5,222.5 74,222.1 75.5,221.8 77,221.3 78.5,220.9 80,220.5 81.5,220 83,219.5 84.5,219 86,218.5 87.5,217.9 89,217.4 90.5,216.8 92,216.2 93.5,215.5 95,214.9 96.5,214.2 98,213.5 99.5,212.8 101,212 102.5,211.3 104,210.5 105.5,209.6 107,208.8 108.5,207.9 110,207 111.5,206.1 113,205.1 114.5,204.1 116,203.1 117.5,202 119,201 120.5,199.9 122,198.7 123.5,197.6 125,196.4 126.5,195.1 128,193.9 129.5,192.6 131,191.3 132.5,189.9 134,188.5 135.5,187.1 137,185.7 138.5,184.2 140,182.7 141.5,181.2 143,179.7 144.5,178.1 146,176.5 147.5,174.8 149,173.1 150.5,171.4 152,169.7 153.5,168 155,166.2 156.5,164.4 158,162.6 159.5,160.7 161,158.9 162.5,157 164,155.1 165.5,153.1 167,151.2 168.5,149.2 170,147.3 171.5,145.3 173,143.3 174.5,141.2 176,139.2 177.5,137.2 179,135.1 180.5,133.1 182,131 183.5,129 185,126.9 186.5,124.8 188,122.8 189.5,120.7 191,118.7 192.5,116.6 194,114.6 195.5,112.6 197,110.5 198.5,108.5 200,106.6 201.5,104.6 203,102.6 204.5,100.7 206,98.8 207.5,96.9 209,95.1 210.5,93.3 212,91.5 213.5,89.7 215,88 216.5,86.3 218,84.7 219.5,83.1 221,81.5 222.5,80 224,78.5 225.5,77.1 227,75.7 228.5,74.4 230,73.1 231.5,71.8 233,70.7 234.5,69.5 236,68.5 237.5,67.5 239,66.5 240.5,65.6 242,64.8 243.5,64.1 245,63.4 246.5,62.7 248,62.2 249.5,61.7 251,61.2 252.5,60.8 254,60.5 255.5,60.3 257,60.1 258.5,60 260,60 261.5,60 263,60.1 264.5,60.3 266,60.5 267.5,60.8 269,61.2 270.5,61.7 272,62.2 273.5,62.7 275,63.4 276.5,64.1 278,64.8 279.5,65.6 281,66.5 282.5,67.5 284,68.5 285.5,69.5 287,70.7 288.5,71.8 290,73.1 291.5,74.4 293,75.7 294.5,77.1 296,78.5 297.5,80 299,81.5 300.5,83.1 302,84.7 303.5,86.3 305,88 306.5,89.7 308,91.5 309.5,93.3 311,95.1 312.5,96.9 314,98.8 315.5,100.7 317,102.6 318.5,104.6 320,106.6 321.5,108.5 323,110.5 324.5,112.6 326,114.6 327.5,116.6 329,118.7 330.5,120.7 332,122.8 333.5,124.8 335,126.9 336.5,129 338,131 339.5,133.1 341,135.1 342.5,137.2 344,139.2 345.5,141.2 347,143.3 348.5,145.3 350,147.3 351.5,149.2 353,151.2 354.5,153.1 356,155.1 357.5,157 359,158.9 360.5,160.7 362,162.6 363.5,164.4 365,166.2 366.5,168 368,169.7 369.5,171.4 371,173.1 372.5,174.8 374,176.5 375.5,178.1 377,179.7 378.5,181.2 380,182.7 381.5,184.2 383,185.7 384.5,187.1 386,188.5 387.5,189.9 389,191.3 390.5,192.6 392,193.9 393.5,195.1 395,196.4 396.5,197.6 398,198.7 399.5,199.9 401,201 402.5,202 404,203.1 405.5,204.1 407,205.1 408.5,206.1 410,207 411.5,207.9 413,208.8 414.5,209.6 416,210.5 417.5,211.3 419,212 420.5,212.8 422,213.5 423.5,214.2 425,214.9 426.5,215.5 428,216.2 429.5,216.8 431,217.4 432.5,217.9 434,218.5 435.5,219 437,219.5 438.5,220 440,220.5 441.5,220.9 443,221.3 444.5,221.8 446,222.1 447.5,222.5 449,222.9 450.5,223.2 452,223.6 453.5,223.9 455,224.2 456.5,224.5 458,224.8 459.5,225.1 461,225.3 462.5,225.6 464,225.8 465.5,226 467,226.2 468.5,226.4 470,226.6 471.5,226.8 473,227 474.5,227.2 476,227.3 477.5,227.5 479,227.6 480.5,227.7 482,227.9 483.5,228 485,228.1 486.5,228.2 488,228.3 489.5,228.4 491,228.5 492.5,228.6 494,228.7 495.5,228.8 497,228.8 498.5,228.9 500,229" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="65" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="128.8" y="224" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,044</text><text x="203.8" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="241.3" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="297.5" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,341</text><text x="372.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="455" y="220" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="110" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 2σ</text><text x="185" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − σ</text><text x="260" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ</text><text x="335" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + σ</text><text x="410" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + 2σ</text><text x="147.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 1½σ</text><text x="222.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − ½σ</text></svg><figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma < X < \mu - \sigma\right) = 0{,}092\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze appels te berekenen die een gewicht hebben tussen 145 g en 160 g.</p>`,
          uitwerking: String.raw`<p>De oppervlakte onder de kromme tussen \(\mu = 145\) en \(\mu + 1\tfrac{1}{2}\sigma = 160\) is even groot als de oppervlakte onder de kromme tussen \(\mu - 1\tfrac{1}{2}\sigma\) en \(\mu\).</p>
<p>Deze oppervlakte is gelijk aan \(0{,}092 + 0{,}150 + 0{,}191 = 0{,}092 + 0{,}341 = 0{,}433\), dus 43,3% van de appels heeft een gewicht tussen 145 en 160 gram.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Een supermarkt verkoopt deze appels in doosjes met vier appels per doosje. Het gewicht van de lege doosjes is normaal verdeeld met een gemiddelde van \(\mu = 20\) g en een standaardafwijking van \(\sigma = 1\) g.</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van het totale gewicht (<u>appels + lege doosje</u>) van zo'n doosje.</p>`,
          uitwerking: String.raw`<p>Gemiddelde: \(4 \cdot 145 + 20 = 600\) g; standaardafwijking: \(\sqrt{4 \cdot 10^2 + 1^2} = \sqrt{401} \approx 20{,}02\) g.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Saskia koopt drie van deze doosjes en zij weegt de twaalf appels in deze doosjes. Vijf van deze appels wegen meer dan 150 g. Nadat ze de appels gewogen heeft, legt Saskia deze in een fruitmand.<br>Peter pakt lukraak drie appels uit deze fruitmand.</p>`,
          tekst: String.raw`<p>Bereken de kans dat precies twee van de appels die Peter pakt meer dan 150 g wegen.</p>`,
          uitwerking: String.raw`<p>Noteer \(W\) = wel boven de 150 gram, \(N\) = niet boven de 150 gram.</p>
\[ P(WWN) = \tfrac{5}{12} \cdot \tfrac{4}{11} \cdot \tfrac{7}{10}; \quad P(WNW) = \tfrac{5}{12} \cdot \tfrac{7}{11} \cdot \tfrac{4}{10}; \quad P(NWW) = \tfrac{7}{12} \cdot \tfrac{5}{11} \cdot \tfrac{4}{10} \]
<p>De gevraagde kans is dus \(3 \cdot \tfrac{5}{12} \cdot \tfrac{4}{11} \cdot \tfrac{7}{10} = \tfrac{7}{22} \approx 0{,}3182\).</p>
<p class="alt">Kan ook:</p>
\[ \frac{\binom{5}{2} \cdot \binom{7}{1}}{\binom{12}{3}} = \frac{10 \cdot 7}{220} = \frac{7}{22} \approx 0{,}3182 \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Verkeersdrempels',
      intro: String.raw`<p>In België zijn vorm en afmetingen van verkeersdrempels sinds 1983 wettelijk vastgelegd. Het zijaanzicht van een verkeersdrempel heeft de vorm van een hele sinusgolf. Zie de onderstaande figuur.</p>
<figure class="tfig"><svg viewBox="0 0 520 160" role="img" aria-label="Zijaanzicht van een verkeersdrempel in de vorm van een hele sinusgolf: hoogte 12 cm, de lengte is aangegeven met een pijl onder de drempel"><defs><marker id="t13pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#4b4f63"/></marker></defs><polygon points="40,110 40.0,110.0 42.2,110.0 44.4,109.9 46.6,109.8 48.8,109.7 51.0,109.6 53.2,109.4 55.4,109.2 57.6,108.9 59.8,108.6 62.0,108.3 64.2,107.9 66.4,107.5 68.6,107.1 70.8,106.7 73.0,106.2 75.2,105.7 77.4,105.1 79.6,104.6 81.8,103.9 84.0,103.3 86.2,102.7 88.4,102.0 90.6,101.3 92.8,100.5 95.0,99.7 97.2,99.0 99.4,98.1 101.6,97.3 103.8,96.5 106.0,95.6 108.2,94.7 110.4,93.8 112.6,92.8 114.8,91.9 117.0,90.9 119.2,89.9 121.4,88.9 123.6,87.9 125.8,86.9 128.0,85.8 130.2,84.8 132.4,83.7 134.6,82.6 136.8,81.6 139.0,80.5 141.2,79.4 143.4,78.3 145.6,77.2 147.8,76.1 150.0,75.0 152.2,73.9 154.4,72.8 156.6,71.7 158.8,70.6 161.0,69.5 163.2,68.4 165.4,67.4 167.6,66.3 169.8,65.2 172.0,64.2 174.2,63.1 176.4,62.1 178.6,61.1 180.8,60.1 183.0,59.1 185.2,58.1 187.4,57.2 189.6,56.2 191.8,55.3 194.0,54.4 196.2,53.5 198.4,52.7 200.6,51.9 202.8,51.0 205.0,50.3 207.2,49.5 209.4,48.7 211.6,48.0 213.8,47.3 216.0,46.7 218.2,46.1 220.4,45.4 222.6,44.9 224.8,44.3 227.0,43.8 229.2,43.3 231.4,42.9 233.6,42.5 235.8,42.1 238.0,41.7 240.2,41.4 242.4,41.1 244.6,40.8 246.8,40.6 249.0,40.4 251.2,40.3 253.4,40.2 255.6,40.1 257.8,40.0 260.0,40.0 262.2,40.0 264.4,40.1 266.6,40.2 268.8,40.3 271.0,40.4 273.2,40.6 275.4,40.8 277.6,41.1 279.8,41.4 282.0,41.7 284.2,42.1 286.4,42.5 288.6,42.9 290.8,43.3 293.0,43.8 295.2,44.3 297.4,44.9 299.6,45.4 301.8,46.1 304.0,46.7 306.2,47.3 308.4,48.0 310.6,48.7 312.8,49.5 315.0,50.3 317.2,51.0 319.4,51.9 321.6,52.7 323.8,53.5 326.0,54.4 328.2,55.3 330.4,56.2 332.6,57.2 334.8,58.1 337.0,59.1 339.2,60.1 341.4,61.1 343.6,62.1 345.8,63.1 348.0,64.2 350.2,65.2 352.4,66.3 354.6,67.4 356.8,68.4 359.0,69.5 361.2,70.6 363.4,71.7 365.6,72.8 367.8,73.9 370.0,75.0 372.2,76.1 374.4,77.2 376.6,78.3 378.8,79.4 381.0,80.5 383.2,81.6 385.4,82.6 387.6,83.7 389.8,84.8 392.0,85.8 394.2,86.9 396.4,87.9 398.6,88.9 400.8,89.9 403.0,90.9 405.2,91.9 407.4,92.8 409.6,93.8 411.8,94.7 414.0,95.6 416.2,96.5 418.4,97.3 420.6,98.1 422.8,99.0 425.0,99.7 427.2,100.5 429.4,101.3 431.6,102.0 433.8,102.7 436.0,103.3 438.2,103.9 440.4,104.6 442.6,105.1 444.8,105.7 447.0,106.2 449.2,106.7 451.4,107.1 453.6,107.5 455.8,107.9 458.0,108.3 460.2,108.6 462.4,108.9 464.6,109.2 466.8,109.4 469.0,109.6 471.2,109.7 473.4,109.8 475.6,109.9 477.8,110.0 480.0,110.0 480,110" fill="#c7d7fb"/><polyline points="40.0,110.0 42.2,110.0 44.4,109.9 46.6,109.8 48.8,109.7 51.0,109.6 53.2,109.4 55.4,109.2 57.6,108.9 59.8,108.6 62.0,108.3 64.2,107.9 66.4,107.5 68.6,107.1 70.8,106.7 73.0,106.2 75.2,105.7 77.4,105.1 79.6,104.6 81.8,103.9 84.0,103.3 86.2,102.7 88.4,102.0 90.6,101.3 92.8,100.5 95.0,99.7 97.2,99.0 99.4,98.1 101.6,97.3 103.8,96.5 106.0,95.6 108.2,94.7 110.4,93.8 112.6,92.8 114.8,91.9 117.0,90.9 119.2,89.9 121.4,88.9 123.6,87.9 125.8,86.9 128.0,85.8 130.2,84.8 132.4,83.7 134.6,82.6 136.8,81.6 139.0,80.5 141.2,79.4 143.4,78.3 145.6,77.2 147.8,76.1 150.0,75.0 152.2,73.9 154.4,72.8 156.6,71.7 158.8,70.6 161.0,69.5 163.2,68.4 165.4,67.4 167.6,66.3 169.8,65.2 172.0,64.2 174.2,63.1 176.4,62.1 178.6,61.1 180.8,60.1 183.0,59.1 185.2,58.1 187.4,57.2 189.6,56.2 191.8,55.3 194.0,54.4 196.2,53.5 198.4,52.7 200.6,51.9 202.8,51.0 205.0,50.3 207.2,49.5 209.4,48.7 211.6,48.0 213.8,47.3 216.0,46.7 218.2,46.1 220.4,45.4 222.6,44.9 224.8,44.3 227.0,43.8 229.2,43.3 231.4,42.9 233.6,42.5 235.8,42.1 238.0,41.7 240.2,41.4 242.4,41.1 244.6,40.8 246.8,40.6 249.0,40.4 251.2,40.3 253.4,40.2 255.6,40.1 257.8,40.0 260.0,40.0 262.2,40.0 264.4,40.1 266.6,40.2 268.8,40.3 271.0,40.4 273.2,40.6 275.4,40.8 277.6,41.1 279.8,41.4 282.0,41.7 284.2,42.1 286.4,42.5 288.6,42.9 290.8,43.3 293.0,43.8 295.2,44.3 297.4,44.9 299.6,45.4 301.8,46.1 304.0,46.7 306.2,47.3 308.4,48.0 310.6,48.7 312.8,49.5 315.0,50.3 317.2,51.0 319.4,51.9 321.6,52.7 323.8,53.5 326.0,54.4 328.2,55.3 330.4,56.2 332.6,57.2 334.8,58.1 337.0,59.1 339.2,60.1 341.4,61.1 343.6,62.1 345.8,63.1 348.0,64.2 350.2,65.2 352.4,66.3 354.6,67.4 356.8,68.4 359.0,69.5 361.2,70.6 363.4,71.7 365.6,72.8 367.8,73.9 370.0,75.0 372.2,76.1 374.4,77.2 376.6,78.3 378.8,79.4 381.0,80.5 383.2,81.6 385.4,82.6 387.6,83.7 389.8,84.8 392.0,85.8 394.2,86.9 396.4,87.9 398.6,88.9 400.8,89.9 403.0,90.9 405.2,91.9 407.4,92.8 409.6,93.8 411.8,94.7 414.0,95.6 416.2,96.5 418.4,97.3 420.6,98.1 422.8,99.0 425.0,99.7 427.2,100.5 429.4,101.3 431.6,102.0 433.8,102.7 436.0,103.3 438.2,103.9 440.4,104.6 442.6,105.1 444.8,105.7 447.0,106.2 449.2,106.7 451.4,107.1 453.6,107.5 455.8,107.9 458.0,108.3 460.2,108.6 462.4,108.9 464.6,109.2 466.8,109.4 469.0,109.6 471.2,109.7 473.4,109.8 475.6,109.9 477.8,110.0 480.0,110.0" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><line x1="10" y1="110" x2="510" y2="110" stroke="#9aa0b4" stroke-width="1.5"/><line x1="18" y1="40" x2="260.0" y2="40" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="4 3"/><line x1="24" y1="42" x2="24" y2="108" stroke="#4b4f63" stroke-width="1.5" marker-start="url(#t13pijl)" marker-end="url(#t13pijl)"/><text x="32" y="80.0" font-size="13" font-weight="700" fill="#4b4f63">12 cm</text><line x1="42" y1="132" x2="478" y2="132" stroke="#4b4f63" stroke-width="1.5" marker-start="url(#t13pijl)" marker-end="url(#t13pijl)"/><text x="260.0" y="152" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">lengte</text></svg></figure>
<p>Voor de verkeersdrempel van de figuur hierboven, die hoort bij een maximumsnelheid van 30 km/uur, is de volgende formule opgesteld:</p>
\[ h = 0{,}06 + 0{,}06 \cdot \sin\left(\tfrac{1}{2}\pi x - \tfrac{1}{2}\pi\right) \]
<p>Hierin is \(h\) de hoogte en \(x\) de horizontale afstand vanaf het (linker-)begin van de drempel, beide in meter.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de lengte van deze verkeersdrempel.</p>`,
          uitwerking: String.raw`<p>De periode van \(h\) wordt gegeven door \(\dfrac{2\pi}{c}\) met \(c = \tfrac{1}{2}\pi\), de periode is dus \(\dfrac{2\pi}{\frac{1}{2}\pi} = \dfrac{2}{\frac{1}{2}} = 2 \cdot 2 = 4\).</p>
<p>De lengte van de verkeersdrempel is zodoende 4 meter.</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>Een verkeersdrempel die hoort bij een maximumsnelheid van 60 km/uur is 12 meter lang en 14 cm hoog. Daarbij hoort een formule van de vorm:</p>
\[ h = a + b \cdot \sin\big(c(x - d)\big) \]
<p>Hierin is \(h\) weer de hoogte en is \(x\) weer de horizontale afstand vanaf het (linker-)begin van de drempel, beide in meter.</p>`,
          tekst: String.raw`<p>Bepaal de waarden van \(a\), \(b\), \(c\) en \(d\) in deze formule.<br>Licht je antwoorden toe.</p>`,
          uitwerking: String.raw`<p>De minimale waarde van \(h\) is 0 m, de maximale waarde van \(h\) is 0,14 m.</p>
<p>Dit geeft \(a = \text{evenwichtsstand} = \dfrac{0 + 0{,}14}{2} = 0{,}07\) en \(b = \text{amplitude} = 0{,}14 - 0{,}07 = 0{,}07\).</p>
<p>\(\text{periode} = \dfrac{2\pi}{c}\) geeft \(c = \dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{12} = \tfrac{1}{6}\pi\).</p>
<p>De evenwichtsstand (stijgend) wordt bereikt op \(x = \tfrac{1}{4} \cdot \text{periode} = \tfrac{1}{4} \cdot 12 = 3\).</p>
<p>\(x - d = 0\) geeft dan \(3 - d = 0 \Leftrightarrow d = 3\).</p>
<p class="alt">Kan ook (berekening van \(d\)):</p>
<p>Als \(x = 0\) is \(h\) minimaal, dus is \(\sin\left(\tfrac{1}{6}\pi(x - d)\right) = -1 \Leftrightarrow \sin\left(-d \cdot \tfrac{1}{6}\pi\right) = \sin\left(-\tfrac{1}{2}\pi\right)\).</p>
\[ -d \cdot \tfrac{1}{6}\pi = -\tfrac{1}{2}\pi \Leftrightarrow -d = \frac{-\frac{1}{2}\pi}{\frac{1}{6}\pi} \Leftrightarrow d = \tfrac{1}{2} \cdot 6 = 3 \]
<p>Ook goed is</p>
\[ \sin\left(-d \cdot \tfrac{1}{6}\pi\right) = \sin\left(1\tfrac{1}{2}\pi\right) \Leftrightarrow -d \cdot \tfrac{1}{6}\pi = 1\tfrac{1}{2}\pi \Leftrightarrow -d = \frac{1\frac{1}{2}\pi}{\frac{1}{6}\pi} \Leftrightarrow d = -1\tfrac{1}{2} \cdot 6 = -9 \]`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Leeglopend vat',
      intro: String.raw`<p>In de figuur hieronder ziet u een liggend vat dat gedeeltelijk gevuld is met een vloeistof. De cirkelvormige voor- en achterkant hebben een diameter van 1,8 meter.</p>
<figure class="tfig"><svg viewBox="0 0 520 220" style="max-width:480px" role="img" aria-label="Liggend cilindervormig vat, gedeeltelijk gevuld met vloeistof; H is de hoogte van de vloeistofspiegel boven de bodem van het vat"><defs><marker id="t13pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#4b4f63"/></marker></defs><path d="M150.0,117.5 L409.8,117.5 A30,75 0 0 1 380.0,185.0 L150.0,185.0 Z" fill="#c7d7fb"/><line x1="150" y1="35" x2="380" y2="35" stroke="#4b4f63" stroke-width="1.5"/><line x1="150" y1="185" x2="380" y2="185" stroke="#4b4f63" stroke-width="1.5"/><path d="M380,35 A30,75 0 0 1 380,185" fill="none" stroke="#4b4f63" stroke-width="1.5"/><path d="M380,35 A30,75 0 0 0 380,185" fill="none" stroke="#9aa0b4" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="179.8" y1="117.5" x2="409.8" y2="117.5" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/><ellipse cx="150" cy="110" rx="30" ry="75" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><path d="M120.2,117.5 L179.8,117.5 A30,75 0 0 1 120.2,117.5 Z" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><ellipse cx="150" cy="110" rx="30" ry="75" fill="none" stroke="#4b4f63" stroke-width="1.5"/><line x1="90" y1="185" x2="150" y2="185" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="3 3"/><line x1="90" y1="117.5" x2="120.2" y2="117.5" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="3 3"/><line x1="98" y1="119.5" x2="98" y2="183" stroke="#4b4f63" stroke-width="1.5" marker-start="url(#t13pijl2)" marker-end="url(#t13pijl2)"/><text x="72" y="156.2" font-size="14" font-weight="700" font-style="italic" fill="#4b4f63">H</text></svg></figure>
<p>Men laat het vat vanuit de gegeven situatie leeglopen.<br>De hoogte \(H\) (in meters) van de vloeistofspiegel \(t\) minuten na het begin van het leeglopen, wordt gegeven door de formule</p>
\[ H = 1{,}8 - (0{,}216 + 0{,}0039 \cdot t)^{\frac{2}{3}} \]`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de hoogte van de vloeistofspiegel een half uur nadat het leeglopen gestart is.</p>`,
          uitwerking: String.raw`<p>\(t = 30\) geeft</p>
\[ H = 1{,}8 - (0{,}216 + 0{,}0039 \cdot 30)^{\frac{2}{3}} = 1{,}8 - 0{,}333^{\frac{2}{3}} \approx 1{,}8 - 0{,}48 = 1{,}32 \]
<p>De hoogte is dus ongeveer 1,32 meter.</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>Op een gegeven moment is het vat nog half vol.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop dit het geval is.<br>Geef uw antwoord in seconden nauwkeurig.</p>`,
          uitwerking: String.raw`<p>Half vol betekent \(H = 0{,}9\) (de helft van de diameter).</p>
\[ H = 0{,}9 \Leftrightarrow 1{,}8 - (0{,}216 + 0{,}0039 \cdot t)^{\frac{2}{3}} = 0{,}9 \Leftrightarrow (0{,}216 + 0{,}0039 \cdot t)^{\frac{2}{3}} = 0{,}9 \Leftrightarrow 0{,}216 + 0{,}0039 \cdot t = 0{,}9^{\frac{3}{2}} \]
<p>Hieruit volgt</p>
\[ 0{,}216 + 0{,}0039 \cdot t = 0{,}8538 \Leftrightarrow 0{,}0039 \cdot t = 0{,}6378 \Leftrightarrow t = \frac{0{,}6378}{0{,}0039} = 163{,}5423 \]
<p>Dat is na 9813 seconden (163 minuten en 33 seconden).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken met behulp van de afgeleide \(\dfrac{\text{d}H}{\text{d}t}\) algebraïsch de snelheid in centimeters per minuut waarmee de vloeistofspiegel daalt op \(t = 10\).</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}H}{\text{d}t} = -\tfrac{2}{3}(0{,}216 + 0{,}0039 \cdot t)^{-\frac{1}{3}} \cdot 0{,}0039 \]
<p>Invullen van \(t = 10\) geeft</p>
\[ \frac{\text{d}H}{\text{d}t} = -\tfrac{2}{3}(0{,}216 + 0{,}0039 \cdot 10)^{-\frac{1}{3}} \cdot 0{,}0039 = -\tfrac{2}{3} \cdot 0{,}255^{-\frac{1}{3}} \cdot 0{,}0039 \approx -0{,}0041 \]
<p>Het vloeistofniveau neemt dus af met 0,41 centimeter per minuut.</p>`,
        },
      ],
    },
  ],
};
