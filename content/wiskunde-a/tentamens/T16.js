/* Voorbeeldtentamen Wiskunde A, 18 december 2023. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T16 = {
  nr: 16,
  datum: '18 december 2023',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 11, 3: 21, 4: 8, 5: 8, 6: 16 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = 4x^3 + 9x^2 - 12x\).<br>De grafiek van \(f\) heeft een minimum in punt \(A\) en een maximum in punt \(B\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de rechte lijn door punt \(A\) en punt \(B\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 12x^2 + 18x - 12 \\
f'(x) = 0 &\Leftrightarrow x = \frac{-18 \pm \sqrt{18^2 - 4 \cdot 12 \cdot -12}}{2 \cdot 12} = \frac{-18 \pm \sqrt{900}}{24}
\end{aligned} \]
<p>Dit geeft \(x = \frac{-18 + 30}{24} = \frac{12}{24} = \frac{1}{2}\) of \(x = \frac{-18 - 30}{24} = \frac{-48}{24} = -2\).</p>
\[ f\left(\tfrac{1}{2}\right) = \tfrac{4}{8} + \tfrac{9}{4} - 6 = -3\tfrac{1}{4}; \quad f(-2) = -32 + 36 + 24 = 28 \]
<p>Dus \(A\left(\frac{1}{2}, -3\frac{1}{4}\right)\) en \(B(-2, 28)\). Dit geeft</p>
\[ \frac{y_B - y_A}{x_B - x_A} = \frac{28 - \left(-3\frac{1}{4}\right)}{-2 - \frac{1}{2}} = \frac{31\frac{1}{4}}{-2\frac{1}{2}} = -12\tfrac{1}{2} \]`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = \dfrac{x - 2}{3x - 2}\).<br>Punt \(C\) en punt \(D\) zijn de punten op de grafiek van \(g\) waar de raaklijn aan deze grafiek evenwijdig loopt met de lijn met vergelijking \(y = x\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaten van punt \(C\) en punt \(D\).</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{1 \cdot (3x - 2) - (x - 2) \cdot 3}{(3x - 2)^2} = \frac{4}{(3x - 2)^2} \]
<p>De raaklijn is evenwijdig met \(y = x\) als de helling 1 is:</p>
\[ g'(x) = 1 \Leftrightarrow (3x - 2)^2 = 4 \Leftrightarrow 3x - 2 = 2 \vee 3x - 2 = -2 \Leftrightarrow 3x = 4 \vee 3x = 0 \Leftrightarrow x = \tfrac{4}{3} \vee x = 0 \]
<p class="alt">Kan ook:</p>
\[ \begin{aligned}
g'(x) = 1 &\Leftrightarrow (3x - 2)^2 = 4 \Leftrightarrow 9x^2 - 12x + 4 = 4 \Leftrightarrow 9x^2 - 12x = 0 \\
&\Leftrightarrow x(9x - 12) = 0 \Leftrightarrow x = 0 \vee 9x = 12 \Leftrightarrow x = 0 \vee x = \tfrac{4}{3}
\end{aligned} \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Het verband tussen de variabelen \(P\) en \(Q\) wordt gegeven door de formule</p>
\[ \log(P) = 4 + 2 \cdot \log(Q) \]
<p>Dit verband kan ook worden weergegeven met een formule van de vorm</p>
\[ Q = a \cdot P^b \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) en \(b\) in deze tweede formule.</p>`,
          uitwerking: String.raw`<p>Eerst \(P\) vrijmaken geeft:</p>
\[ \begin{aligned}
\log(P) = 4 + 2\log(Q) &\Leftrightarrow 10^{\log(P)} = 10^{4 + 2\log(Q)} \Leftrightarrow P = 10^{4 + 2\log(Q)} \\
10^{4 + 2\log(Q)} &= 10^4 \cdot 10^{2\log(Q)} = 10\,000 \cdot 10^{\log\left(Q^2\right)} = 10\,000 \cdot Q^2 \\
P = 10\,000 \cdot Q^2 &\Leftrightarrow Q^2 = \frac{P}{10\,000} \Leftrightarrow Q = \frac{\sqrt{P}}{\sqrt{10\,000}} = \frac{P^{\frac{1}{2}}}{100}
\end{aligned} \]
<p>Dit geeft \(a = \frac{1}{100}\) en \(b = \frac{1}{2}\).</p>
<p class="alt">Kan ook (eerst \(\log(Q)\) vrijmaken):</p>
\[ \begin{aligned}
\log(P) = 4 + 2\log(Q) &\Leftrightarrow 2\log(Q) = \log(P) - 4 \Leftrightarrow \log(Q) = \tfrac{1}{2}\log(P) - 2 \\
10^{\log(Q)} = 10^{\frac{1}{2}\log(P) - 2} &\Leftrightarrow Q = 10^{\frac{1}{2}\log(P) - 2} \\
10^{\frac{1}{2}\log(P) - 2} &= 10^{\frac{1}{2}\log(P)} \cdot 10^{-2} = 10^{\log\left(P^{\frac{1}{2}}\right)} \cdot \frac{1}{100} = P^{\frac{1}{2}} \cdot \frac{1}{100}
\end{aligned} \]
<p>\(Q = \frac{1}{100} P^{\frac{1}{2}}\) geeft \(a = \frac{1}{100}\) en \(b = \frac{1}{2}\).</p>
<p class="alt">Kan ook (eerst \(Q^2\) vrijmaken):</p>
\[ \begin{aligned}
\log(P) = 4 + 2\log(Q) &\Leftrightarrow 2\log(Q) = \log(P) - 4 \Leftrightarrow \log\left(Q^2\right) = \log(P) - 4 \Leftrightarrow Q^2 = 10^{\log(P) - 4} \\
10^{\log(P) - 4} &= 10^{\log(P)} \cdot 10^{-4} = P \cdot 10^{-4}, \text{ dus } Q^2 = 10^{-4} \cdot P \Leftrightarrow Q = 10^{-2} \cdot P^{\frac{1}{2}}
\end{aligned} \]
<p>Dit geeft \(a = 10^{-2} = \frac{1}{100}\) en \(b = \frac{1}{2}\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Fietsen van A naar B',
      intro: String.raw`<p>De gemeente Fytsinga wil een fietspad aanleggen van A naar B door een natuurgebied (de gekleurde strook in de figuur hieronder).</p>
<figure class="tfig"><svg viewBox="0 0 520 210" role="img" aria-label="gekleurde strook van 4 km breed; punten A, D en C op de onderrand, B op de bovenrand recht boven C; afstand AC is 7 km; fietspad van D schuin naar B">
<defs><marker id="t16maat" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#4b4f63"/></marker></defs>
<rect x="90" y="40" width="330" height="100" fill="#c7d7fb"/>
<line x1="90" y1="40" x2="440" y2="40" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="90" y1="140" x2="440" y2="140" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="255" y1="140" x2="305" y2="40" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
<circle cx="130" cy="140" r="4" fill="#4b4f63"/><circle cx="255" cy="140" r="4" fill="#4b4f63"/><circle cx="305" cy="140" r="4" fill="#4b4f63"/><circle cx="305" cy="40" r="4" fill="#4b4f63"/>
<text x="130" y="160" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic" text-anchor="middle">A</text>
<text x="243" y="132" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic" text-anchor="middle">D</text>
<text x="305" y="160" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic" text-anchor="middle">C</text>
<text x="305" y="30" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic" text-anchor="middle">B</text>
<line x1="134" y1="178" x2="301" y2="178" stroke="#4b4f63" stroke-width="1.5" marker-start="url(#t16maat)" marker-end="url(#t16maat)"/>
<text x="217" y="198" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">7 km</text>
<line x1="430" y1="44" x2="430" y2="136" stroke="#4b4f63" stroke-width="1.5" marker-start="url(#t16maat)" marker-end="url(#t16maat)"/>
<text x="440" y="95" font-size="13" font-weight="700" fill="#4b4f63">4 km</text>
</svg></figure>
<p>De kosten voor een fietspad langs de rand van het natuurgebied (van punt A in de richting van punt C, dat recht onder punt B ligt) zijn 30 000 euro per kilometer. De kosten voor een fietspad dwars door het natuurgebied zijn 50 000 euro per kilometer.</p>
<p>De gemeente is op zoek naar een punt D tussen A en C zo dat de kosten voor een fietspad van A via D naar B minimaal zijn.</p>
<p>Als we de afstand in kilometers tussen A en D aangeven met \(x\), dan wordt de afstand in kilometers tussen D en B gegeven door \(\sqrt{x^2 - 14x + 65}\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Toon dit aan met behulp van de Stelling van Pythagoras.</p>`,
          uitwerking: String.raw`<p>\(d(DC) = 7 - x\), \(d(CB) = 4\)</p>
\[ \left(d(DB)\right)^2 = \left(d(DC)\right)^2 + \left(d(CB)\right)^2 = (7 - x)^2 + 4^2 \]
<p>Dit geeft</p>
\[ d(DB) = \sqrt{(7 - x)^2 + 16} = \sqrt{49 - 14x + x^2 + 16} = \sqrt{x^2 - 14x + 65} \]`,
        },
        {
          deel: 'b',
          punten: 8,
          voor: String.raw`<p>De totale kosten voor de aanleg van het fietspad van A via D naar B in tienduizenden euro’s worden gegeven door</p>
\[ TK = 3x + 5\sqrt{x^2 - 14x + 65} \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde van \(x\) waarvoor \(TK\) minimaal is.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}TK}{\text{d}x} = 3 + 5 \cdot \frac{2x - 14}{2\sqrt{x^2 - 14x + 65}} \]
\[ \frac{\text{d}TK}{\text{d}x} = 0 \Leftrightarrow 5 \cdot \frac{2x - 14}{2\sqrt{x^2 - 14x + 65}} = -3 \Leftrightarrow 5 \cdot \frac{x - 7}{\sqrt{x^2 - 14x + 65}} = -3 \Leftrightarrow 5(x - 7) = -3\sqrt{x^2 - 14x + 65} \]
<p>Kwadrateren geeft</p>
\[ \begin{aligned}
25(x - 7)^2 = 9(x^2 - 14x + 65) &\Leftrightarrow 25(x^2 - 14x + 49) = 9(x^2 - 14x + 65) \\
&\Leftrightarrow 25x^2 - 350x + 1225 = 9x^2 - 126x + 585 \Leftrightarrow 16x^2 - 224x + 640 = 0 \\
&\Leftrightarrow x^2 - 14x + 40 = 0 \Leftrightarrow (x - 4)(x - 10) = 0 \Leftrightarrow x = 4 \vee x = 10
\end{aligned} \]
<p><i>Kan uiteraard ook met de abc-formule.</i></p>
<p>Alleen \(x = 4\) voldoet (bij \(x = 10\) is \(5(x - 7) = 15\) positief, terwijl \(-3\sqrt{x^2 - 14x + 65}\) negatief is).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een zak met schone sokken',
      intro: String.raw`<p>Nadat hij de was gedaan heeft, doet George zijn schone sokken in een zak. Op een gegeven moment zitten er 4 rode sokken, 4 gele sokken en twee blauwe sokken in deze zak. George pakt (aselect en zonder terugleggen) sokken uit deze zak totdat hij twee sokken met dezelfde kleur heeft. Het aantal sokken dat hij uit de zak pakt is een toevalsvariabele \(X\).</p>
<p>Als George de sokken pakt in de volgorde rood, geel, blauw, rood dan heeft hij 2 sokken van dezelfde kleur nadat hij 4 sokken heeft gepakt en dan geldt dus \(X = 4\).</p>
<p>Voor deze toevalsvariabele geldt: \(P(X = 2) = \frac{13}{45}\) en \(P(X = 4) = \frac{12}{45}\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 7,
          voor: '',
          tekst: String.raw`<p>Toon dit aan.</p>`,
          uitwerking: String.raw`<p>\(X = 2\) als de eerste twee sokken die George pakt dezelfde kleur hebben.</p>
\[ P(RR) = \tfrac{4}{10} \cdot \tfrac{3}{9}; \quad P(GG) = \tfrac{4}{10} \cdot \tfrac{3}{9}; \quad P(BB) = \tfrac{2}{10} \cdot \tfrac{1}{9} \]
<p>Dit geeft \(P(X = 2) = \frac{12}{90} + \frac{12}{90} + \frac{2}{90} = \frac{26}{90} = \frac{13}{45}\).</p>
<p>\(X = 4\) als de eerste drie sokken die George pakt drie verschillende kleuren hebben (de vierde sok is dan automatisch van een kleur die hij al gepakt heeft).</p>
\[ P(RGB) = \tfrac{4}{10} \cdot \tfrac{4}{9} \cdot \tfrac{2}{8} = \tfrac{32}{720} = \tfrac{2}{45} \]
<p>Er zijn \(3! = 6\) volgordes waarin George deze drie kleuren kan pakken, alle met dezelfde kans.</p>
<p>Dit geeft \(P(X = 4) = 6 \cdot \frac{2}{45} = \frac{12}{45}\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken \(E(X)\).</p>`,
          uitwerking: String.raw`<p>De enige andere mogelijkheid is \(X = 3\).</p>
\[ P(X = 3) = 1 - \left(P(X = 2) + P(X = 4)\right) = 1 - \left(\tfrac{13}{45} + \tfrac{12}{45}\right) = 1 - \tfrac{25}{45} = \tfrac{20}{45} \]
\[ E(X) = 2 \cdot P(X = 2) + 3 \cdot P(X = 3) + 4 \cdot P(X = 4) = 2 \cdot \tfrac{13}{45} + 3 \cdot \tfrac{20}{45} + 4 \cdot \tfrac{12}{45} = \tfrac{26 + 60 + 48}{45} = \tfrac{134}{45} \approx 2{,}9778 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Op een regenachtige dag meet George het gewicht van zijn sokken. Hij concludeert dat dit gewicht normaal verdeeld is met een gemiddelde van \(\mu = 13\) g en een standaardafwijking van \(\sigma = 0{,}5\) g.<br>In het vervolg van deze opgave en in opgave 4 mag u aannemen dat deze conclusie klopt.</p>
<p>Op een gegeven moment besluit George om iets nuttigers te gaan doen en hij stopt zijn was in de wasmachine. Hierbij zitten onder andere 13 paar (= 26) sokken.</p>`,
          tekst: String.raw`<p>Hoeveel van deze sokken hebben volgens de vuistregels een gewicht tussen \(12{,}5\) g en \(14\) g?</p>`,
          uitwerking: String.raw`<p>\(12{,}5 = 13 - 0{,}5 = \mu - \sigma\); \(14 = 13 + 1 = \mu + 2\sigma\)</p>
<p>Volgens de vuistregels heeft 68% een gewicht tussen \(\mu - \sigma\) en \(\mu + \sigma\) en heeft 95% een gewicht tussen \(\mu - 2\sigma\) en \(\mu + 2\sigma\).</p>
<p>Uit de symmetrie van de normale verdeling volgt dan dat 34% een gewicht heeft tussen \(\mu - \sigma\) en \(\mu\) en dat 47,5% een gewicht heeft tussen \(\mu\) en \(\mu + 2\sigma\).</p>
<p>Het percentage sokken met een gewicht tussen \(\mu - \sigma\) en \(\mu + 2\sigma\) is dus \(34 + 47{,}5 = 81{,}5\).</p>
<p>81,5% van 26 sokken is (afgerond) 21 sokken.</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat precies 5 van de 10 sokken die oorspronkelijk in de zak zaten meer dan \(13\) g wegen.</p>`,
          uitwerking: String.raw`<p>Voor iedere sok is de kans dat het gewicht groter is dan \(\mu = 13\) g gelijk aan \(\frac{1}{2}\).</p>
<p>De kans dat precies 5 van de 10 sokken een gewicht groter dan \(13\) g hebben is zodoende</p>
\[ \binom{10}{5} \cdot \left(\tfrac{1}{2}\right)^5 \cdot \left(\tfrac{1}{2}\right)^5 = \tfrac{252}{1024} \approx 0{,}2461 \]`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Nieuwe sokken kopen',
      intro: String.raw`<p>George wil nieuwe sokken kopen. Voordat hij een groot aantal sokken koopt, wil hij toetsen of het gewicht van de sokken in de winkel gelijk is aan het gewicht van de sokken die hij in opgave 3 gewogen heeft. Daar had hij gevonden dat \(\mu = 13\). Om dit te toetsen koopt hij 8 paar sokken (= 16 sokken). In deze toetsingsprocedure neemt hij aan dat het gewicht van de sokken in de winkel normaal verdeeld is met een standaardafwijking van \(\sigma = 0{,}5\) g en neemt hij een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 13\); \(H_1\colon \mu \ne 13\)</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Het gemiddelde gewicht van de 16 sokken is \(12{,}77\) g.<br>Dit geeft een overschrijdingskans van \(0{,}033\).</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van de toetsingsgrootheid die gebruikt is om deze overschrijdingskans te bepalen.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\) is het gemiddelde gewicht van de 16 sokken in de steekproef.</p>
\[ \mu_T = \mu = 13; \quad \sigma_T = \frac{\sigma}{\sqrt{16}} = \frac{0{,}5}{4} = 0{,}125 \]`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure?<br>Licht uw antwoord toe!</p>`,
          uitwerking: String.raw`<p>De toets is tweezijdig: \(0{,}033 > \frac{1}{2}\alpha = 0{,}025\), dus moet \(H_0\) niet verworpen worden.</p>
<p class="alt">Kan ook:</p>
\[ g_l = \mu_T - 1{,}96\sigma_T = 13 - 1{,}96 \cdot 0{,}125 = 12{,}755 \]
<p>\(g_l < 12{,}77 < \mu_T\), dus moet \(H_0\) niet verworpen worden.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Zuigers in cilinders',
      intro: String.raw`<p>Een belangrijk onderdeel van een benzinemotor is de cilinder. Hierin beweegt een zuiger op en neer. Zo wordt de energie die vrijkomt bij het verbranden van de benzine boven in de cilinder omgezet in een roterende beweging van de stang onderin de cilinder. De motor van een benzineauto bevat doorgaans 4 of 8 cilinders.</p>
<p>In de figuur hieronder is het verband weergegeven tussen de afstand van de bovenkant van een bepaald type cilinder en de bovenkant van de zuiger in centimeters (\(D\)) en de tijd in seconden (\(t\)).</p>
<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="grafiek van D tegen t: een sinusgrafiek die op en neer gaat tussen 5 en 20, met periode 2; begint bij t = 0 op 12,5 en stijgend">
<defs><marker id="t16pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<path d="M70.5 222.0 V33.0 M81.0 222.0 V33.0 M91.5 222.0 V33.0 M102.0 222.0 V33.0 M112.5 222.0 V33.0 M123.0 222.0 V33.0 M133.5 222.0 V33.0 M144.0 222.0 V33.0 M154.5 222.0 V33.0 M165.0 222.0 V33.0 M175.5 222.0 V33.0 M186.0 222.0 V33.0 M196.5 222.0 V33.0 M207.0 222.0 V33.0 M217.5 222.0 V33.0 M228.0 222.0 V33.0 M238.5 222.0 V33.0 M249.0 222.0 V33.0 M259.5 222.0 V33.0 M270.0 222.0 V33.0 M280.5 222.0 V33.0 M291.0 222.0 V33.0 M301.5 222.0 V33.0 M312.0 222.0 V33.0 M322.5 222.0 V33.0 M333.0 222.0 V33.0 M343.5 222.0 V33.0 M354.0 222.0 V33.0 M364.5 222.0 V33.0 M375.0 222.0 V33.0 M385.5 222.0 V33.0 M396.0 222.0 V33.0 M406.5 222.0 V33.0 M417.0 222.0 V33.0 M427.5 222.0 V33.0 M438.0 222.0 V33.0 M448.5 222.0 V33.0 M459.0 222.0 V33.0 M469.5 222.0 V33.0 M480.0 222.0 V33.0 M60.0 213.0 H490.5 M60.0 204.0 H490.5 M60.0 195.0 H490.5 M60.0 186.0 H490.5 M60.0 177.0 H490.5 M60.0 168.0 H490.5 M60.0 159.0 H490.5 M60.0 150.0 H490.5 M60.0 141.0 H490.5 M60.0 132.0 H490.5 M60.0 123.0 H490.5 M60.0 114.0 H490.5 M60.0 105.0 H490.5 M60.0 96.0 H490.5 M60.0 87.0 H490.5 M60.0 78.0 H490.5 M60.0 69.0 H490.5 M60.0 60.0 H490.5 M60.0 51.0 H490.5 M60.0 42.0 H490.5 M60.0 33.0 H490.5" stroke="#e4e6ee" stroke-width="1" fill="none"/>
<line x1="60" y1="222" x2="512" y2="222" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t16pijl)"/>
<line x1="60" y1="222" x2="60" y2="12" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t16pijl)"/>
<text x="68" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">D</text>
<text x="502" y="214" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<text x="52" y="182" font-size="13" fill="#4b4f63" text-anchor="end">5</text>
<text x="52" y="137" font-size="13" fill="#4b4f63" text-anchor="end">10</text>
<text x="52" y="92" font-size="13" fill="#4b4f63" text-anchor="end">15</text>
<text x="52" y="47" font-size="13" fill="#4b4f63" text-anchor="end">20</text>
<text x="60" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">0</text>
<text x="102" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">1</text>
<text x="144" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">2</text>
<text x="186" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">3</text>
<text x="228" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">4</text>
<text x="270" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">5</text>
<text x="312" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">6</text>
<text x="354" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">7</text>
<text x="396" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">8</text>
<text x="438" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">9</text>
<text x="480" y="242" font-size="13" fill="#4b4f63" text-anchor="middle">10</text>
<path d="M60.0 109.5 L61.0 104.2 L62.1 98.9 L63.1 93.7 L64.2 88.6 L65.2 83.7 L66.3 78.9 L67.3 74.2 L68.4 69.8 L69.5 65.7 L70.5 61.8 L71.5 58.2 L72.6 54.9 L73.7 51.9 L74.7 49.4 L75.8 47.1 L76.8 45.3 L77.8 43.9 L78.9 42.8 L80.0 42.2 L81.0 42.0 L82.0 42.2 L83.1 42.8 L84.2 43.9 L85.2 45.3 L86.2 47.1 L87.3 49.4 L88.3 51.9 L89.4 54.9 L90.5 58.2 L91.5 61.8 L92.6 65.7 L93.6 69.8 L94.7 74.2 L95.7 78.9 L96.8 83.7 L97.8 88.6 L98.8 93.7 L99.9 98.9 L100.9 104.2 L102.0 109.5 L103.0 114.8 L104.1 120.1 L105.2 125.3 L106.2 130.4 L107.2 135.3 L108.3 140.1 L109.3 144.8 L110.4 149.2 L111.5 153.3 L112.5 157.2 L113.5 160.8 L114.6 164.1 L115.7 167.1 L116.7 169.6 L117.8 171.9 L118.8 173.7 L119.8 175.1 L120.9 176.2 L122.0 176.8 L123.0 177.0 L124.0 176.8 L125.1 176.2 L126.1 175.1 L127.2 173.7 L128.2 171.9 L129.3 169.6 L130.4 167.1 L131.4 164.1 L132.4 160.8 L133.5 157.2 L134.6 153.3 L135.6 149.2 L136.6 144.8 L137.7 140.1 L138.8 135.3 L139.8 130.4 L140.9 125.3 L141.9 120.1 L142.9 114.8 L144.0 109.5 L145.1 104.2 L146.1 98.9 L147.2 93.7 L148.2 88.6 L149.2 83.7 L150.3 78.9 L151.3 74.2 L152.4 69.8 L153.4 65.7 L154.5 61.8 L155.6 58.2 L156.6 54.9 L157.7 51.9 L158.7 49.4 L159.8 47.1 L160.8 45.3 L161.8 43.9 L162.9 42.8 L163.9 42.2 L165.0 42.0 L166.1 42.2 L167.1 42.8 L168.2 43.9 L169.2 45.3 L170.2 47.1 L171.3 49.4 L172.3 51.9 L173.4 54.9 L174.4 58.2 L175.5 61.8 L176.6 65.7 L177.6 69.8 L178.7 74.2 L179.7 78.9 L180.8 83.7 L181.8 88.6 L182.8 93.7 L183.9 98.9 L184.9 104.2 L186.0 109.5 L187.1 114.8 L188.1 120.1 L189.2 125.3 L190.2 130.4 L191.2 135.3 L192.3 140.1 L193.3 144.8 L194.4 149.2 L195.5 153.3 L196.5 157.2 L197.5 160.8 L198.6 164.1 L199.7 167.1 L200.7 169.6 L201.8 171.9 L202.8 173.7 L203.8 175.1 L204.9 176.2 L206.0 176.8 L207.0 177.0 L208.0 176.8 L209.1 176.2 L210.2 175.1 L211.2 173.7 L212.2 171.9 L213.3 169.6 L214.3 167.1 L215.4 164.1 L216.5 160.8 L217.5 157.2 L218.5 153.3 L219.6 149.2 L220.7 144.8 L221.7 140.1 L222.8 135.3 L223.8 130.4 L224.8 125.3 L225.9 120.1 L227.0 114.8 L228.0 109.5 L229.1 104.2 L230.1 98.9 L231.2 93.7 L232.2 88.6 L233.2 83.7 L234.3 78.9 L235.3 74.2 L236.4 69.8 L237.4 65.7 L238.5 61.8 L239.6 58.2 L240.6 54.9 L241.7 51.9 L242.7 49.4 L243.8 47.1 L244.8 45.3 L245.8 43.9 L246.9 42.8 L247.9 42.2 L249.0 42.0 L250.1 42.2 L251.1 42.8 L252.2 43.9 L253.2 45.3 L254.2 47.1 L255.3 49.4 L256.4 51.9 L257.4 54.9 L258.4 58.2 L259.5 61.8 L260.6 65.7 L261.6 69.8 L262.6 74.2 L263.7 78.9 L264.8 83.7 L265.8 88.6 L266.9 93.7 L267.9 98.9 L268.9 104.2 L270.0 109.5 L271.1 114.8 L272.1 120.1 L273.1 125.3 L274.2 130.4 L275.2 135.3 L276.3 140.1 L277.4 144.8 L278.4 149.2 L279.4 153.3 L280.5 157.2 L281.6 160.8 L282.6 164.1 L283.6 167.1 L284.7 169.6 L285.8 171.9 L286.8 173.7 L287.9 175.1 L288.9 176.2 L289.9 176.8 L291.0 177.0 L292.1 176.8 L293.1 176.2 L294.1 175.1 L295.2 173.7 L296.2 171.9 L297.3 169.6 L298.4 167.1 L299.4 164.1 L300.4 160.8 L301.5 157.2 L302.6 153.3 L303.6 149.2 L304.6 144.8 L305.7 140.1 L306.8 135.3 L307.8 130.4 L308.9 125.3 L309.9 120.1 L310.9 114.8 L312.0 109.5 L313.1 104.2 L314.1 98.9 L315.1 93.7 L316.2 88.6 L317.2 83.7 L318.3 78.9 L319.3 74.2 L320.4 69.8 L321.4 65.7 L322.5 61.8 L323.6 58.2 L324.6 54.9 L325.7 51.9 L326.7 49.4 L327.8 47.1 L328.8 45.3 L329.8 43.9 L330.9 42.8 L331.9 42.2 L333.0 42.0 L334.1 42.2 L335.1 42.8 L336.2 43.9 L337.2 45.3 L338.2 47.1 L339.3 49.4 L340.3 51.9 L341.4 54.9 L342.4 58.2 L343.5 61.8 L344.6 65.7 L345.6 69.8 L346.7 74.2 L347.7 78.9 L348.8 83.7 L349.8 88.6 L350.8 93.7 L351.9 98.9 L352.9 104.2 L354.0 109.5 L355.1 114.8 L356.1 120.1 L357.2 125.3 L358.2 130.4 L359.2 135.3 L360.3 140.1 L361.3 144.8 L362.4 149.2 L363.4 153.3 L364.5 157.2 L365.6 160.8 L366.6 164.1 L367.7 167.1 L368.7 169.6 L369.8 171.9 L370.8 173.7 L371.8 175.1 L372.9 176.2 L373.9 176.8 L375.0 177.0 L376.1 176.8 L377.1 176.2 L378.2 175.1 L379.2 173.7 L380.2 171.9 L381.3 169.6 L382.3 167.1 L383.4 164.1 L384.4 160.8 L385.5 157.2 L386.6 153.3 L387.6 149.2 L388.7 144.8 L389.7 140.1 L390.8 135.3 L391.8 130.4 L392.8 125.3 L393.9 120.1 L394.9 114.8 L396.0 109.5 L397.1 104.2 L398.1 98.9 L399.1 93.7 L400.2 88.6 L401.2 83.7 L402.3 78.9 L403.4 74.2 L404.4 69.8 L405.4 65.7 L406.5 61.8 L407.6 58.2 L408.6 54.9 L409.6 51.9 L410.7 49.4 L411.8 47.1 L412.8 45.3 L413.9 43.9 L414.9 42.8 L415.9 42.2 L417.0 42.0 L418.1 42.2 L419.1 42.8 L420.1 43.9 L421.2 45.3 L422.2 47.1 L423.3 49.4 L424.4 51.9 L425.4 54.9 L426.4 58.2 L427.5 61.8 L428.6 65.7 L429.6 69.8 L430.6 74.2 L431.7 78.9 L432.8 83.7 L433.8 88.6 L434.9 93.7 L435.9 98.9 L436.9 104.2 L438.0 109.5 L439.1 114.8 L440.1 120.1 L441.1 125.3 L442.2 130.4 L443.2 135.3 L444.3 140.1 L445.4 144.8 L446.4 149.2 L447.4 153.3 L448.5 157.2 L449.6 160.8 L450.6 164.1 L451.6 167.1 L452.7 169.6 L453.8 171.9 L454.8 173.7 L455.9 175.1 L456.9 176.2 L457.9 176.8 L459.0 177.0 L460.1 176.8 L461.1 176.2 L462.1 175.1 L463.2 173.7 L464.2 171.9 L465.3 169.6 L466.4 167.1 L467.4 164.1 L468.4 160.8 L469.5 157.2 L470.6 153.3 L471.6 149.2 L472.6 144.8 L473.7 140.1 L474.8 135.3 L475.8 130.4 L476.9 125.3 L477.9 120.1 L478.9 114.8 L480.0 109.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>Bij deze figuur past een formule van de vorm \(D = a + b\sin(ct)\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bepaal de waarden van \(a\), \(b\) en \(c\) in deze formule.</p>`,
          uitwerking: String.raw`<p>\(D\) is maximaal 20 en minimaal 5.</p>
<p>Dit geeft \(a = \text{evenwichtsstand} = \dfrac{\text{maximum} + \text{minimum}}{2} = \dfrac{20 + 5}{2} = 12\frac{1}{2}\)</p>
<p>en \(b = \text{amplitude} = \text{maximum} - \text{evenwichtsstand} = 20 - 12\frac{1}{2} = 7\frac{1}{2}\)</p>
<p>\(\left(= \text{evenwichtsstand} - \text{minimum} = \dfrac{\text{maximum} - \text{minimum}}{2}\right)\)</p>
<p>De periode is 2; dit geeft \(c = \dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{2} = \pi\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Voor een ander type cilinder wordt het verband tussen de afstand tussen de bovenkant van de cilinder en de bovenkant van de zuiger in centimeters (\(D\)) en de tijd in seconden (\(t\)) gegeven door</p>
\[ D = 20 + 10\sin\left(\tfrac{2}{3}\pi t - \tfrac{3}{4}\pi\right) \]`,
          tekst: String.raw`<p>Bereken algebraïsch de eerste drie tijdstippen na \(t = 0\) waarop \(D\) minimaal is volgens deze formule.</p>`,
          uitwerking: String.raw`<p>\(D\) is minimaal als \(\sin\left(\frac{2}{3}\pi t - \frac{3}{4}\pi\right) = -1 = \sin\left(\frac{3}{2}\pi\right)\) \(\left(= \sin\left(-\frac{1}{2}\pi\right)\right)\).</p>
\[ \begin{aligned}
&\tfrac{2}{3}\pi t - \tfrac{3}{4}\pi = \tfrac{3}{2}\pi \Leftrightarrow \tfrac{2}{3}t - \tfrac{3}{4} = \tfrac{3}{2} \Leftrightarrow \tfrac{2}{3}t = \tfrac{9}{4} \Leftrightarrow t = \tfrac{27}{8} = 3\tfrac{3}{8} \\
\text{of } &\tfrac{2}{3}\pi t - \tfrac{3}{4}\pi = -\tfrac{1}{2}\pi \Leftrightarrow \tfrac{2}{3}t - \tfrac{3}{4} = -\tfrac{1}{2} \Leftrightarrow \tfrac{2}{3}t = \tfrac{1}{4} \Leftrightarrow t = \tfrac{3}{8}
\end{aligned} \]
<p>De periode is \(\dfrac{2\pi}{c} = \dfrac{2\pi}{\frac{2}{3}\pi} = 3\).</p>
<p>De eerste drie tijdstippen na \(t = 0\) waarop \(D\) minimaal is, zijn dus \(t = \frac{3}{8}\) \(\left(= 3\frac{3}{8} - 3\right)\); \(t = 3\frac{3}{8}\) en \(t = 6\frac{3}{8}\).</p>
<p class="alt">Kan ook:</p>
<p>De periode is \(\dfrac{2\pi}{c} = \dfrac{2\pi}{\frac{2}{3}\pi} = 3\).</p>
<p>Voor het beginpunt geldt \(\frac{2}{3}\pi t - \frac{3}{4}\pi = 0 \Leftrightarrow \frac{2}{3}t = \frac{3}{4} \Leftrightarrow t = \frac{9}{8}\).</p>
<p>Het minimum wordt bereikt op \(\frac{3}{4}\) periode na \(t = \frac{9}{8}\), dat is op \(t = \frac{9}{8} + \frac{3}{4} \cdot 3 = \frac{27}{8} = 3\frac{3}{8}\),</p>
<p>of op \(\frac{1}{4}\) periode vóór \(t = \frac{9}{8}\), dat is op \(t = \frac{9}{8} - \frac{1}{4} \cdot 3 = \frac{3}{8}\).</p>
<p>De eerste drie tijdstippen na \(t = 0\) waarop \(D\) minimaal is, zijn dus \(t = \frac{3}{8}\) \(\left(= 3\frac{3}{8} - 3\right)\); \(t = 3\frac{3}{8}\) en \(t = 6\frac{3}{8}\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'De groei van twee steden',
      intro: String.raw`<p>Tussen 1950 en 2000 groeide het aantal inwoners van stad A exponentieel.<br>Het groeipercentage was 44% per 10 jaar.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de tijd in maanden waarin het aantal inwoners van stad A verdubbelde tussen 1950 en 2000.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 10 jaar is \(1 + \frac{44}{100} = 1{,}44\).</p>
<p>Verdubbeling betekent \(A(t) = 2A(0) \Leftrightarrow A(0) \cdot g^t = 2A(0) \Leftrightarrow g^t = 2\).</p>
\[ 1{,}44^t = 2 \Leftrightarrow t = {}^{1{,}44}\!\log(2) \approx 1{,}9009 \quad (\times 10 \text{ jaar}) \]
<p>Dit is afgerond 228 maanden, ofwel 19 jaar en 0 maanden.</p>
<p class="alt">Kan ook:</p>
<p>De groeifactor over één maand is \(\left(1 + \frac{44}{100}\right)^{1/120} = 1{,}44^{\frac{1}{120}} \approx 1{,}003043314\).</p>
<p>Verdubbeling betekent \(A(t) = 2A(0) \Leftrightarrow A(0) \cdot g^t = 2A(0) \Leftrightarrow g^t = 2\).</p>
\[ 1{,}003043314^t = 2 \Leftrightarrow t = {}^{1{,}003043314}\!\log(2) \approx 228 \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het percentage waarmee het aantal inwoners van stad A groeide tussen 1 januari 1985 en 1 januari 1990.</p>`,
          uitwerking: String.raw`<p>De groeifactor over 10 jaar is \(1 + \frac{44}{100} = 1{,}44\).</p>
<p>De groeifactor over 5 jaar is dus \(\sqrt{1{,}44} = 1{,}2\).</p>
<p>Dit komt overeen met een groei van 20%.</p>
<p class="alt">Kan ook met \(t = 0\) in 1950 en 10 jaar als tijdseenheid:</p>
\[ \frac{N(4) - N(3{,}5)}{N(3{,}5)} \times 100\% = \frac{N(0) \cdot 1{,}44^4 - N(0) \cdot 1{,}44^{3{,}5}}{N(0) \cdot 1{,}44^{3{,}5}} \times 100\% = \frac{1{,}44^4 - 1{,}44^{3{,}5}}{1{,}44^{3{,}5}} \times 100\% = 20\% \]`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: String.raw`<p>Het aantal inwoners van stad B wordt gegeven door de formule</p>
\[ N = 20 \cdot \left(25 - 20\text{e}^{-0{,}2t}\right). \]
<p>In deze formule is \(N\) het aantal inwoners van stad B in duizenden en is \(t\) de tijd in jaren, met \(t = 0\) op 1 januari 1950.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (jaar en maand) waarop het aantal inwoners van stad B gelijk was aan 200 000.</p>`,
          uitwerking: String.raw`\[ N = 200 \Leftrightarrow 20\left(25 - 20\text{e}^{-0{,}2t}\right) = 200 \Leftrightarrow 25 - 20\text{e}^{-0{,}2t} = 10 \Leftrightarrow -20\text{e}^{-0{,}2t} = -15 \Leftrightarrow \text{e}^{-0{,}2t} = 0{,}75 \]
<p>Dit geeft \(-0{,}2t = \ln(0{,}75) \Leftrightarrow t = \dfrac{\ln(0{,}75)}{-0{,}2} \approx 1{,}4384\).</p>
<p>Dat is 1 jaar en 5,26 maanden na 1 januari 1950, dus in juni 1951.</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken het maximale aantal inwoners van stad B volgens de hierboven gegeven formule.</p>`,
          uitwerking: String.raw`<p>Als \(t \to \infty\) wordt \(\text{e}^{-0{,}2t}\) vrijwel 0.</p>
<p>Het maximale aantal inwoners is dus \(20(25 - 20 \cdot 0) \times 1000 = 500\,000\).</p>`,
        },
      ],
    },
  ],
};
