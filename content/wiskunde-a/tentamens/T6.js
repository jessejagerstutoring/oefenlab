/* Voorbeeldtentamen Wiskunde A, 20 juli 2020. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T6 = {
  nr: 6,
  datum: '20 juli 2020',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },
  puntentabel: { 1: 20, 2: 15, 3: 10, 4: 9, 5: 10, 6: 12, 7: 14 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche berekeningen',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door</p>
\[ f(x) = 5 - 2x - 4x^2 \]`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) gemeenschappelijke punt(en) van de grafiek van \(f\) en de rechte lijn met vergelijking \(y = 10x + 14\).</p>`,
          uitwerking: String.raw`\[ 5 - 2x - 4x^2 = 10x + 14 \Leftrightarrow -4x^2 - 12x - 9 = 0 \Leftrightarrow 4x^2 + 12x + 9 = 0 \Leftrightarrow (2x + 3)^2 = 0 \]
<p>Hieruit volgt \(2x + 3 = 0 \Leftrightarrow x = -\tfrac{3}{2}\).</p>
<p class="alt">Kan ook met de abc-formule:</p>
<p>\(a = 4\), \(b = 12\) en \(c = 9\) geeft \(D = b^2 - 4ac = 12^2 - 4 \cdot 4 \cdot 9 = 144 - 144 = 0\), dus \(x = \dfrac{-b}{2a} = \dfrac{-12}{8} = -\tfrac{3}{2}\).</p>
<p>De \(y\)-coördinaat van het snijpunt is \(f\left(-\tfrac{3}{2}\right) = 5 + 3 - 9 = -1\) \(\left(= -10 \cdot \tfrac{3}{2} + 14\right)\).</p>
<p>Het gemeenschappelijke punt is dus \(\left(-\tfrac{3}{2}, -1\right)\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>\(l\) is de raaklijn aan de grafiek van \(f\) in punt \(A(0, 5)\).<br>\(m\) is de lijn met vergelijking \(x - 4y = 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaat van het snijpunt van lijnen \(l\) en \(m\).</p>`,
          uitwerking: String.raw`<p>\(f'(x) = -2 - 8x \Rightarrow f'(0) = -2\).</p>
<p>De raaklijn heeft dus een vergelijking van de vorm \(y = -2x + b\) met \(b = f(0) = 5\).</p>
<p>De vergelijking van \(l\) is dus \(y = -2x + 5\).</p>
<p>Voor \(m\) geldt: \(x - 4y = 4 \Leftrightarrow -4y = -x + 4 \Leftrightarrow y = \tfrac{1}{4}x - 1\).</p>
<p>Samen geeft dit</p>
\[ -2x + 5 = \tfrac{1}{4}x - 1 \Leftrightarrow -\tfrac{9}{4}x = -6 \Leftrightarrow x = \frac{24}{9} = \frac{8}{3} = 2\tfrac{2}{3} \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door</p>
\[ g(x) = \frac{x + 2}{2x + 10} \]
<p>Er liggen twee punten op de grafiek van \(g\) waarin de helling van de raaklijn aan deze grafiek gelijk is aan \(\tfrac{1}{6}\).</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide functie van \(g\) om de \(x\)-coördinaten van deze twee punten algebraïsch te berekenen.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{2x + 10 - 2(x + 2)}{(2x + 10)^2} = \frac{2x + 10 - 2x - 4}{(2x + 10)^2} = \frac{6}{(2x + 10)^2} \]
\[ g'(x) = \tfrac{1}{6} \Leftrightarrow \frac{6}{(2x + 10)^2} = \frac{1}{6} \Leftrightarrow (2x + 10)^2 = 36 \Leftrightarrow 2x + 10 = 6 \vee 2x + 10 = -6 \Leftrightarrow x = -2 \vee x = -8 \]
<p class="alt">Kan ook met wegwerken van de haakjes:</p>
\[ (2x + 10)^2 = 36 \Leftrightarrow 4x^2 + 40x + 100 = 36 \Leftrightarrow x^2 + 10x + 16 = 0 \Leftrightarrow (x + 2)(x + 8) = 0 \Leftrightarrow x = -2 \vee x = -8 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door</p>
\[ h(x) = 3 + 4 \cdot \log(5x) \]`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde van \(x\) waarvoor \(h(x) = 11\).</p>`,
          uitwerking: String.raw`\[ 3 + 4 \cdot \log(5x) = 11 \Leftrightarrow 4 \cdot \log(5x) = 8 \Leftrightarrow \log(5x) = 2 \Leftrightarrow 5x = 10^2 = 100 \Leftrightarrow x = \frac{100}{5} = 20 \]`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Spelen voor de maximale winst',
      intro: String.raw`<p>Als een nieuw speeltje op de markt gebracht wordt, neemt de winst op de verkoop van dit speeltje in het begin toe omdat veel kinderen dit nieuwe speeltje willen proberen. Later neemt de winst weer af omdat het speeltje niet meer zo nieuw is.</p>
<p>De Gelo speelgoedfabriek wil een nieuw speeltje op de markt brengen. De marketingafdeling heeft twee modellen ontwikkeld voor de winst op de verkoop van dit speeltje als functie van de tijd.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: String.raw`<p>In het eerste model wordt de winst gegeven door de formule</p>
\[ W_1(t) = 450t - 25t \cdot \sqrt{t} \]
<p>In deze formule is \(t\) de tijd in dagen met \(t = 0\) op het moment dat het speeltje op de markt gebracht wordt en is \(W_1(t)\) de winst per dag in euro’s.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de maximale winst per dag voor de Gelofabriek volgens dit eerste model.</p>`,
          uitwerking: String.raw`\[ W_1(t) = 450t - 25t^{\frac{3}{2}} \Rightarrow W_1'(t) = 450 - 25 \cdot \tfrac{3}{2}t^{\frac{1}{2}} \]
<p>of</p>
\[ W_1(t) = 450t - 25t \cdot \sqrt{t} \Rightarrow W_1'(t) = 450 - 25 \cdot \sqrt{t} - 25 \cdot t \cdot \frac{1}{2\sqrt{t}} \]
<p>Dit geeft \(W_1'(t) = 450 - 37{,}5\sqrt{t}\).</p>
\[ W_1'(t) = 0 \Leftrightarrow 37{,}5\sqrt{t} = 450 \Leftrightarrow \sqrt{t} = \frac{450}{37{,}5} = 12 \Leftrightarrow t = 144 \]
<p>De winst is dan \(W_1(144) = 450 \cdot 144 - 25 \cdot 144 \cdot 12 = 21\,600\) euro.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>In het tweede model wordt de winst gegeven door de formule</p>
\[ W_2(t) = 7{,}7t^2 \cdot \mathrm{e}^{-t/72} \]
<p>In deze formule is \(t\) weer de tijd in dagen met \(t = 0\) op het moment dat het speeltje op de markt gebracht wordt en is \(W_2(t)\) de winst per dag in euro’s.</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide functie van \(W_2(t)\) om aan te tonen dat volgens dit tweede model de winst per dag van de Gelofabriek maximaal is op \(t = 144\).</p>`,
          uitwerking: String.raw`\[ W_2'(t) = 2 \cdot 7{,}7t \cdot \mathrm{e}^{-t/72} + 7{,}7t^2 \cdot -\tfrac{1}{72} \cdot \mathrm{e}^{-t/72} = 15{,}4t \cdot \mathrm{e}^{-t/72} - \tfrac{7{,}7}{72}t^2 \cdot \mathrm{e}^{-t/72} \]
\[ W_2'(144) = 15{,}4 \cdot 144 \cdot \mathrm{e}^{-144/72} - \tfrac{7{,}7}{72} \cdot 144^2 \cdot \mathrm{e}^{-144/72} = 2217{,}6\,\mathrm{e}^{-2} - 2217{,}6\,\mathrm{e}^{-2} = 0 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Uit ervaring weet de Gelofabriek dat er twee jaar na de introductie nog steeds een kleine winst gemaakt wordt. Vier jaar na de introductie is de winst praktisch gesproken gelijk aan 0. Stel dat 1 jaar = 365 dagen.</p>`,
          tekst: String.raw`<p>Komt één van deze twee modellen overeen met deze ervaring?<br>Gebruik een berekening om uw antwoord toe te lichten.</p>`,
          uitwerking: String.raw`<p>Na twee jaar geldt \(t = 2 \cdot 365 = 730\); na vier jaar geldt \(t = 4 \cdot 365 = 1460\).</p>
<p>\(W_1(730) = -164\,588 < 0\) en \(W_1(1460) = -737\,663 < 0\), dus formule \(W_1\) komt niet overeen.<br>Het is voldoende om aan te geven dat één van beide negatief is.</p>
<p>\(W_2(730) = 162 > 0\) en \(W_2(1460) = 0{,}0256 \approx 0\), dus formule \(W_2\) komt wel overeen.<br>Deze moeten beide uitgerekend worden om dit aan te tonen.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Fietswielen',
      intro: String.raw`<p>In een fietsenfabriek wordt de kwaliteit van fietswielen getest.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<p>Bij een eerste test wordt een sensor geplaatst op de spaak van een wiel en wordt dit wiel met een constante snelheid rond zijn as gedraaid. De afstand in centimeter tussen de sensor en de vloer als functie van de tijd in seconden wordt gegeven door de formule</p>
\[ H(t) = 135 + 30\sin(10\pi t) \]`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale en de maximale waarde van \(H(t)\).</p>`,
          uitwerking: String.raw`<p>\(\sin(10\pi t)\) is minimaal \(-1\) en maximaal 1.</p>
<p>De minimale waarde is dus \(135 - 30 = 105\) cm en de maximale waarde is \(135 + 30 = 165\) cm.</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch hoeveel keer per seconde het wiel rond zijn as draait.</p>`,
          uitwerking: String.raw`\[ \text{periode} = \frac{2\pi}{10\pi} = 0{,}2 \text{ seconde} \]
<p>Dat zijn \(\dfrac{1}{0{,}2} = 5\) omwentelingen per seconde.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Bij een andere test wordt de sensor op de spaak van een tweede wiel geplaatst. Dit wiel wordt ook met een constante snelheid rond zijn as gedraaid. Bij het begin van de test (\(t = 0\)) bevindt de sensor zich op 123 cm boven de vloer. Op \(t = 0{,}07\) is de sensor voor het eerst op zijn hoogste punt, dat is op 140 cm boven de vloer. En op \(t = 0{,}21\) bevindt de sensor zich voor het eerst op zijn laagste punt, dat is op 106 cm boven de vloer.</p>
<p>De afstand in centimeters tussen de sensor en de vloer wordt gegeven door een formule van de vorm \(H(t) = A + B\sin(Ct)\).</p>`,
          tekst: String.raw`<p>Bepaal waarden voor \(A\), \(B\) en \(C\) die overeenkomen met de hierboven gegeven omschrijving.</p>`,
          uitwerking: String.raw`<p>Maximum = 140 en minimum = 106 geeft</p>
\[ A = \text{evenwichtsstand} = \frac{140 + 106}{2} = 123 \quad \text{en} \quad B = \text{amplitude} = \frac{140 - 106}{2} = 17 \quad (= 140 - 123 = 123 - 106) \]
<p>De periode is \(4 \times 0{,}07 = 0{,}28\) seconde of \(2 \times 0{,}14 = 0{,}28\) seconde.</p>
<p>Dit geeft</p>
\[ C = \frac{2\pi}{\text{periode}} = \frac{2}{0{,}28}\pi = \frac{50}{7}\pi \approx 7{,}1429\pi \approx 22{,}44 \]`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Een dagje naar het strand',
      intro: String.raw`<p>Annie (vrouw, leeftijd 18 jaar), Bert (man, leeftijd 19 jaar), Carla (vrouw, leeftijd 20 jaar), Duncan (man, leeftijd 19 jaar), Erica (vrouw, leeftijd 18 jaar), Freddie (man, leeftijd 18 jaar), Gina (vrouw, leeftijd 20 jaar) en Ivan (man, leeftijd 19 jaar) vormen een groep van 8 vrienden. Op een mooie dag willen ze samen naar het strand. De auto waarover ze beschikken, heeft echter maar plaats voor 5 van hen. Dit betekent dat 3 van hen met het openbaar vervoer naar het strand moeten gaan. Ze trekken lootjes om te bepalen wie er met het openbaar vervoer gaat.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat precies 2 van de mannen met het openbaar vervoer gaan.</p>`,
          uitwerking: String.raw`\[ P(\text{eerste M, tweede M, derde V}) = \frac{4}{8} \cdot \frac{3}{7} \cdot \frac{4}{6} \]
<p>Er zijn 3 volgordes, alle met dezelfde kans, dus</p>
\[ P(2\ \text{M}) = 3 \cdot \frac{4}{8} \cdot \frac{3}{7} \cdot \frac{4}{6} = \frac{3}{7} \approx 0{,}428571 \]
<p class="alt">Kan ook:</p>
\[ \frac{\binom{4}{2}\binom{4}{1}}{\binom{8}{3}} = \frac{6 \cdot 4}{56} = \frac{24}{56} = \frac{3}{7} \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de gemiddelde leeftijd van de 3 vrienden die met het openbaar vervoer gaan, precies 19 jaar is.</p>`,
          uitwerking: String.raw`<p>De gemiddelde leeftijd is 19 bij \(3 \times 19\) of bij \(18 + 19 + 20\).</p>
\[ P(3 \times 19) = \frac{3}{8} \cdot \frac{2}{7} \cdot \frac{1}{6} = \frac{1}{56}; \quad \text{kan ook met } \frac{1}{\binom{8}{3}} = \frac{1}{56} \]
\[ P(18 + 19 + 20) = 3! \cdot \frac{3}{8} \cdot \frac{3}{7} \cdot \frac{2}{6} = \frac{18}{56}; \quad \text{kan ook met } \frac{\binom{3}{1} \cdot \binom{3}{1} \cdot \binom{2}{1}}{\binom{8}{3}} = \frac{3 \cdot 3 \cdot 2}{56} = \frac{18}{56} \]
<p>Antwoord: \(\dfrac{1}{56} + \dfrac{18}{56} = \dfrac{19}{56} \approx 0{,}339285714\).</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'WADA',
      intro: String.raw`<p>Het Wereld Anti-Doping Agentschap WADA controleert ongeveer 250 000 in- en out-of-competition doping tests per jaar. Deze tests worden uitgevoerd door een aantal over de wereld verspreide geaccrediteerde doping laboratoria.</p>
<p>In deze opgave bekijken we een fictief doping laboratorium dat ieder jaar 10 000 keer een specifieke out-of-competition test uitvoert. Dit wil het aantal foute beschuldigingen minimaal houden en heeft daarvoor gekozen voor een test met een hoge specificiteit. Als een sporter clean is, geeft de test in 96% van de gevallen een negatieve uitslag. Een hoge specificiteit gaat vaak ten koste van de sensitiviteit van een test. Voor deze test geldt dat als een sporter doping heeft gebruikt, de test in 64% van de gevallen een positieve uitslag geeft.<br>Verder nemen we aan dat de geteste sporter bij 2% van de tests doping gebruikt heeft.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Neem de kruistabel hieronder over op uw antwoordblad en vul de ontbrekende getallen in.</p>
<table class="ttab"><thead><tr><th></th><th>Positieve test</th><th>Negatieve test</th><th></th></tr></thead><tbody>
<tr><td>Doping gebruikt</td><td></td><td></td><td>200</td></tr>
<tr><td>Clean</td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td>10 000</td></tr>
</tbody></table>`,
          uitwerking: String.raw`<table class="ttab"><thead><tr><th></th><th>Positieve test</th><th>Negatieve test</th><th></th></tr></thead><tbody>
<tr><td>Doping gebruikt</td><td>\(64\% \times 200 = \mathbf{128}\)</td><td>\(200 - 128 = \mathbf{72}\)<br>of \(36\% \times 200 = 72\)</td><td>200</td></tr>
<tr><td>Clean</td><td>\(9800 - 9408 = \mathbf{392}\)<br>of \(4\% \times 9800 = 392\)</td><td>\(96\% \times 9800 = \mathbf{9408}\)</td><td>\(10\,000 - 200 = \mathbf{9800}\)<br>of \(98\% \times 10\,000 = 9800\)</td></tr>
<tr><td></td><td>\(128 + 392 = \mathbf{520}\)</td><td>\(72 + 9408 = \mathbf{9480}\)<br>of \(10\,000 - 520 = 9480\)</td><td>10 000</td></tr>
</tbody></table>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat een sporter die positief getest wordt, inderdaad doping gebruikt heeft.</p>`,
          uitwerking: String.raw`\[ \frac{128}{520} = \frac{16}{65} \approx 0{,}24615 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>WADA controleert regelmatig hoe de geaccrediteerde doping laboratoria functioneren. Bij één van deze controles selecteert WADA lukraak 100 tests van verschillende laboratoria voor nader onderzoek. We nemen nog steeds aan dat 2% van de geteste sporters doping gebruikt heeft.</p>`,
          tekst: String.raw`<p>Bereken de kans dat in precies 3 van deze 100 tests de geteste sporter doping gebruikt heeft.</p>`,
          uitwerking: String.raw`<p>\(A\), het aantal met doping, is binomiaal verdeeld met \(n = 100\) en \(p = 0{,}02\).</p>
\[ P(A = 3) = \binom{n}{3} \cdot p^3 \cdot (1 - p)^{n-3} = \binom{100}{3} \cdot 0{,}02^3 \cdot 0{,}98^{97} \approx 0{,}182276 \]`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Kazen wegen',
      intro: String.raw`<p>Bert heeft een zuivelboerderij in de mooie streek Waterland, net ten Noorden van Amsterdam. Daar produceert hij Edammer kazen. Vorig jaar produceerde hij 2500 van deze kazen. Het gewicht van deze kazen was normaal verdeeld met een gemiddelde van 1110 g en een standaardafwijking van 20 g.</p>
<p>Het grootste deel van deze kazen is gekocht door een regionale supermarktketen. Om al te grote verschillen tussen de door hen gekochte kazen te voorkomen, heeft deze keten alleen de kazen met een gewicht tussen 1100 g en 1150 g gekocht.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling met de kansen per gebied: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min sigma 0,136; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus een half sigma 0,191; het gekleurde gebied tussen mu plus een half sigma en mu plus sigma; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023."><polygon points="297.5,230 297.5,80 298.2,80.7 299,81.5 299.8,82.3 300.5,83.1 301.2,83.9 302,84.7 302.8,85.5 303.5,86.3 304.2,87.2 305,88 305.8,88.9 306.5,89.7 307.2,90.6 308,91.5 308.8,92.4 309.5,93.3 310.2,94.2 311,95.1 311.8,96 312.5,96.9 313.2,97.9 314,98.8 314.8,99.8 315.5,100.7 316.2,101.7 317,102.6 317.8,103.6 318.5,104.6 319.2,105.6 320,106.6 320.8,107.5 321.5,108.5 322.2,109.5 323,110.5 323.8,111.5 324.5,112.6 325.2,113.6 326,114.6 326.8,115.6 327.5,116.6 328.2,117.6 329,118.7 329.8,119.7 330.5,120.7 331.2,121.7 332,122.8 332.8,123.8 333.5,124.8 334.2,125.9 335,126.9 335,230" fill="#c7d7fb" stroke="#2563eb" stroke-width="1.5"/><line x1="110" y1="207" x2="110" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="185" y1="126.9" x2="185" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="222.5" y1="80" x2="222.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="60" x2="260" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="297.5" y1="80" x2="297.5" y2="260" stroke="#9aa0b4" stroke-width="1.5"/><line x1="335" y1="126.9" x2="335" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="410" y1="207" x2="410" y2="236" stroke="#9aa0b4" stroke-width="1.5"/><line x1="15" y1="230" x2="505" y2="230" stroke="#9aa0b4" stroke-width="1.5"/><polyline points="20,229 21.5,228.9 23,228.8 24.5,228.8 26,228.7 27.5,228.6 29,228.5 30.5,228.4 32,228.3 33.5,228.2 35,228.1 36.5,228 38,227.9 39.5,227.7 41,227.6 42.5,227.5 44,227.3 45.5,227.2 47,227 48.5,226.8 50,226.6 51.5,226.4 53,226.2 54.5,226 56,225.8 57.5,225.6 59,225.3 60.5,225.1 62,224.8 63.5,224.5 65,224.2 66.5,223.9 68,223.6 69.5,223.2 71,222.9 72.5,222.5 74,222.1 75.5,221.8 77,221.3 78.5,220.9 80,220.5 81.5,220 83,219.5 84.5,219 86,218.5 87.5,217.9 89,217.4 90.5,216.8 92,216.2 93.5,215.5 95,214.9 96.5,214.2 98,213.5 99.5,212.8 101,212 102.5,211.3 104,210.5 105.5,209.6 107,208.8 108.5,207.9 110,207 111.5,206.1 113,205.1 114.5,204.1 116,203.1 117.5,202 119,201 120.5,199.9 122,198.7 123.5,197.6 125,196.4 126.5,195.1 128,193.9 129.5,192.6 131,191.3 132.5,189.9 134,188.5 135.5,187.1 137,185.7 138.5,184.2 140,182.7 141.5,181.2 143,179.7 144.5,178.1 146,176.5 147.5,174.8 149,173.1 150.5,171.4 152,169.7 153.5,168 155,166.2 156.5,164.4 158,162.6 159.5,160.7 161,158.9 162.5,157 164,155.1 165.5,153.1 167,151.2 168.5,149.2 170,147.3 171.5,145.3 173,143.3 174.5,141.2 176,139.2 177.5,137.2 179,135.1 180.5,133.1 182,131 183.5,129 185,126.9 186.5,124.8 188,122.8 189.5,120.7 191,118.7 192.5,116.6 194,114.6 195.5,112.6 197,110.5 198.5,108.5 200,106.6 201.5,104.6 203,102.6 204.5,100.7 206,98.8 207.5,96.9 209,95.1 210.5,93.3 212,91.5 213.5,89.7 215,88 216.5,86.3 218,84.7 219.5,83.1 221,81.5 222.5,80 224,78.5 225.5,77.1 227,75.7 228.5,74.4 230,73.1 231.5,71.8 233,70.7 234.5,69.5 236,68.5 237.5,67.5 239,66.5 240.5,65.6 242,64.8 243.5,64.1 245,63.4 246.5,62.7 248,62.2 249.5,61.7 251,61.2 252.5,60.8 254,60.5 255.5,60.3 257,60.1 258.5,60 260,60 261.5,60 263,60.1 264.5,60.3 266,60.5 267.5,60.8 269,61.2 270.5,61.7 272,62.2 273.5,62.7 275,63.4 276.5,64.1 278,64.8 279.5,65.6 281,66.5 282.5,67.5 284,68.5 285.5,69.5 287,70.7 288.5,71.8 290,73.1 291.5,74.4 293,75.7 294.5,77.1 296,78.5 297.5,80 299,81.5 300.5,83.1 302,84.7 303.5,86.3 305,88 306.5,89.7 308,91.5 309.5,93.3 311,95.1 312.5,96.9 314,98.8 315.5,100.7 317,102.6 318.5,104.6 320,106.6 321.5,108.5 323,110.5 324.5,112.6 326,114.6 327.5,116.6 329,118.7 330.5,120.7 332,122.8 333.5,124.8 335,126.9 336.5,129 338,131 339.5,133.1 341,135.1 342.5,137.2 344,139.2 345.5,141.2 347,143.3 348.5,145.3 350,147.3 351.5,149.2 353,151.2 354.5,153.1 356,155.1 357.5,157 359,158.9 360.5,160.7 362,162.6 363.5,164.4 365,166.2 366.5,168 368,169.7 369.5,171.4 371,173.1 372.5,174.8 374,176.5 375.5,178.1 377,179.7 378.5,181.2 380,182.7 381.5,184.2 383,185.7 384.5,187.1 386,188.5 387.5,189.9 389,191.3 390.5,192.6 392,193.9 393.5,195.1 395,196.4 396.5,197.6 398,198.7 399.5,199.9 401,201 402.5,202 404,203.1 405.5,204.1 407,205.1 408.5,206.1 410,207 411.5,207.9 413,208.8 414.5,209.6 416,210.5 417.5,211.3 419,212 420.5,212.8 422,213.5 423.5,214.2 425,214.9 426.5,215.5 428,216.2 429.5,216.8 431,217.4 432.5,217.9 434,218.5 435.5,219 437,219.5 438.5,220 440,220.5 441.5,220.9 443,221.3 444.5,221.8 446,222.1 447.5,222.5 449,222.9 450.5,223.2 452,223.6 453.5,223.9 455,224.2 456.5,224.5 458,224.8 459.5,225.1 461,225.3 462.5,225.6 464,225.8 465.5,226 467,226.2 468.5,226.4 470,226.6 471.5,226.8 473,227 474.5,227.2 476,227.3 477.5,227.5 479,227.6 480.5,227.7 482,227.9 483.5,228 485,228.1 486.5,228.2 488,228.3 489.5,228.4 491,228.5 492.5,228.6 494,228.7 495.5,228.8 497,228.8 498.5,228.9 500,229" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="60" y="212" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="147.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="203.8" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="241.3" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="278.8" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="372.5" y="215" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="460" y="212" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="110" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − 2σ</text><text x="185" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − σ</text><text x="260" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ</text><text x="335" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + σ</text><text x="410" y="250" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + 2σ</text><text x="222.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ − ½σ</text><text x="297.5" y="280" font-size="13" fill="#4b4f63" text-anchor="middle" font-weight="700">μ + ½σ</text></svg><figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma < X < \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het aantal kazen te berekenen dat Bert vorig jaar aan de supermarktketen verkocht heeft.</p>`,
          uitwerking: String.raw`\[ 1100 = 1110 - 10 = \mu - \tfrac{1}{2}\sigma, \quad 1150 = 1110 + 40 = \mu + 2\sigma \]
<p>Het gaat dus om de oppervlakte onder de kromme tussen de grenzen \(\mu - \tfrac{1}{2}\sigma\) en \(\mu + 2\sigma\).</p>
<p>Deze is gelijk aan \(0{,}191 + 0{,}191 + 0{,}150 + 0{,}136 = 0{,}668\).</p>
<p>\(0{,}668\) deel van 2500 kazen is \(0{,}668 \cdot 2500 = 1670\) kazen.</p>`,
        },
        {
          deel: 'b',
          punten: 1,
          voor: String.raw`<p>Bert wil bereiken dat het gewicht van de kazen dit jaar beter aansluit op de wensen van de supermarktketen. Daarom verandert hij het recept met de bedoeling om het gemiddelde gewicht van de kazen te verhogen. Om te toetsen of de verandering van het recept het gewenste effect heeft, weegt hij 25 kazen die volgens het nieuwe recept geproduceerd zijn. In deze toetsingsprocedure neemt hij een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\) en neemt hij aan dat de standaardafwijking van de gewichten nog steeds 20 g is.</p>`,
          tekst: String.raw`<p>Wat is de nulhypothese en wat is de alternatieve hypothese voor deze toetsingsprocedure?</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 1110\); \(H_1\colon \mu > 1110\)</p>`,
        },
        {
          deel: 'c',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Wat is de uitkomst van deze toetsingsprocedure als het gemiddelde gewicht van deze 25 kazen 1120 g is?</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\), het gemiddelde van de steekproefuitkomsten, is normaal verdeeld met \(\mu_T = 1110\) en \(\sigma_T = \dfrac{20}{\sqrt{25}} = 4\).</p>
<p>De toets is rechtszijdig, dus de grenswaarde van het verwerpingsgebied wordt gegeven door</p>
\[ g = \mu_T + 1{,}645\sigma_T = 1110 + 1{,}645 \cdot 4 = 1116{,}58 \]
<p>De gevonden steekproefuitkomst 1120 is groter dan deze grenswaarde, dus wordt de nulhypothese verworpen.</p>`,
        },
      ],
    },
    {
      nr: 7,
      titel: 'E-bikes',
      intro: String.raw`<p>Op het eiland Windbergen waren fietsen nooit populair vanwege de vele wind en het bergachtige landschap. Totdat in 2010 e-bikes werden geïntroduceerd. Van juli 2010 tot juli 2020 nam het aantal e-bikes toe met 40% per jaar. Op dit moment zijn er 70 000 e-bikes op het eiland.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch hoeveel e-bikes er op het eiland waren in juli 2010.</p>`,
          uitwerking: String.raw`<p>De groeiformule heeft de vorm \(N(t) = N(0) \cdot 1{,}4^t\).</p>
<p>\(N(10) = 70\,000\) geeft \(N(0) \cdot 1{,}4^{10} = 70\,000 \Leftrightarrow N(0) = 70\,000 \cdot 1{,}4^{-10} \approx 2420\)</p>
<p>of \(N(0) = 70\,000\) geeft \(N(-10) = 70\,000 \cdot 1{,}4^{-10} \approx 2420\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de maand waarin er 90 000 e-bikes op het eiland zouden zijn als het aantal e-bikes exponentieel zou blijven groeien.</p>`,
          uitwerking: String.raw`<p>Met \(t = 0\) in juli 2020 krijgen we:</p>
\[ N(t) = 90\,000 \Leftrightarrow 70\,000 \cdot 1{,}4^t = 90\,000 \Leftrightarrow 1{,}4^t = \tfrac{9}{7} \Leftrightarrow t = {}^{1{,}4}\!\log\left(\tfrac{9}{7}\right) \approx 0{,}747 \]
<p>Met \(t = 0\) in juli 2010 krijgen we:</p>
\[ N(t) = 90\,000 \Leftrightarrow 2420 \cdot 1{,}4^t = 90\,000 \Leftrightarrow 1{,}4^t = 37{,}19 \Leftrightarrow t = {}^{1{,}4}\!\log(37{,}19) \approx 10{,}747 \]
<p>0,747 jaar is bijna 9 maanden na juli 2020, dat is in april 2021 (of in maart 2021 als je van 1 juli uitgaat).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Omdat een groot deel van de inwoners nu een e-bike heeft, wordt er voorspeld dat het aantal e-bikes van nu af aan niet meer met 40% per jaar zal groeien. In plaats hiervan wordt de groei van het aantal e-bikes gemodelleerd met de formule</p>
\[ N(t) = 5 \cdot \left(24 - 10 \cdot \mathrm{e}^{-0{,}04t}\right) \]
<p>In deze formule is \(N(t)\) het aantal e-bikes in duizenden en is \(t\) de tijd in maanden met \(t = 0\) op 1 juli 2020.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de maand waarin er volgens deze formule 90 000 e-bikes zullen zijn op Windbergen.</p>`,
          uitwerking: String.raw`<p>90 000 e-bikes betekent \(N(t) = 90\) (!).</p>
\[ N(t) = 90 \Leftrightarrow 5 \cdot \left(24 - 10 \cdot \mathrm{e}^{-0{,}04t}\right) = 90 \Leftrightarrow 24 - 10 \cdot \mathrm{e}^{-0{,}04t} = 18 \Leftrightarrow 10 \cdot \mathrm{e}^{-0{,}04t} = 6 \Leftrightarrow \mathrm{e}^{-0{,}04t} = 0{,}6 \]
<p>Dit geeft \(-0{,}04t = \ln(0{,}6) \Leftrightarrow t = \dfrac{\ln(0{,}6)}{-0{,}04} \approx 12{,}77\) maand.</p>
<p>Ruim \(12\tfrac{1}{2}\) maand na 1 juli 2020 is in juli 2021.</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat zal volgens deze formule het maximale aantal e-bikes op Windbergen kunnen worden?</p>`,
          uitwerking: String.raw`<p>Als \(t\) heel groot wordt, wordt \(\mathrm{e}^{-0{,}04t}\) vrijwel 0. Dit geeft \(N(t) \to 5 \cdot (24 - 0) = 120\), dus zal het maximale aantal e-bikes volgens deze formule \(120 \cdot 1000 = 120\,000\) worden.</p>`,
        },
      ],
    },
  ],
};
