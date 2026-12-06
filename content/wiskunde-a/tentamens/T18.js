/* Voorbeeldtentamen Wiskunde A, 22 juli 2024. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T18 = {
  nr: 18,
  datum: '22 juli 2024',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 16, 3: 9, 4: 14, 5: 13, 6: 12 },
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
          voor: String.raw`<p>Gegeven zijn de functies \(f(x) = x^3 - 7x^2 + 15x + 4\) en \(g(x) = 3x + 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de snijpunten van de grafieken van \(f\) en \(g\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = g(x) &\Leftrightarrow x^3 - 7x^2 + 15x + 4 = 3x + 4 \Leftrightarrow x^3 - 7x^2 + 12x = 0 \Leftrightarrow x(x^2 - 7x + 12) = 0 \\
&\Leftrightarrow x = 0 \vee x^2 - 7x + 12 = 0
\end{aligned} \]
<p>\(x = 0\) geeft \(f(x) = g(x) = 4\), dus snijpunt \((0, 4)\).</p>
\[ x^2 - 7x + 12 = 0 \Leftrightarrow (x - 3)(x - 4) = 0 \Leftrightarrow x = 3 \vee x = 4 \]
<p><i>Mag uiteraard ook met de abc-formule.</i></p>
<p>\(x = 3\) geeft \(f(x) = g(x) = 13\), \(x = 4\) geeft \(f(x) = g(x) = 16\), dus snijpunten \((3, 13)\) en \((4, 16)\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = \sqrt{x^2 + 5}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de helling van de grafiek van \(h\) in het punt \((2, 3)\).</p>`,
          uitwerking: String.raw`\[ h'(x) = \frac{2x}{2\sqrt{x^2 + 5}} \quad \Rightarrow \quad h'(2) = \frac{2 \cdot 2}{2 \cdot \sqrt{4 + 5}} = \frac{2}{\sqrt{9}} = \frac{2}{3} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>P is het snijpunt van de grafiek van \(h\) en de lijn \(x + y = 3\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van punt P.</p>`,
          uitwerking: String.raw`<p>\(x + y = 3 \Leftrightarrow y = 3 - x\), dus op te lossen is \(\sqrt{x^2 + 5} = 3 - x\).</p>
<p>Kwadrateren geeft</p>
\[ x^2 + 5 = (3 - x)^2 \Leftrightarrow x^2 + 5 = 9 - 6x + x^2 \Leftrightarrow 5 = 9 - 6x \Leftrightarrow 6x = 4 \Leftrightarrow x = \tfrac{2}{3} \]
<p>\(x = \tfrac{2}{3}\) geeft \(y = 3 - x = 2\tfrac{1}{3}\), dus snijpunt \(P\left(\tfrac{2}{3}, 2\tfrac{1}{3}\right)\).</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Tussen twee variabelen \(G\) en \(t\) bestaat een verband, waarvoor de volgende tabel geldt:</p>
<table class="ttab"><thead><tr><th>\(t\)</th><th>\(G\)</th></tr></thead><tbody>
<tr><td>3</td><td>1,2</td></tr>
<tr><td>7</td><td>3,6</td></tr>
<tr><td>10</td><td>6,0</td></tr>
</tbody></table>`,
          tekst: String.raw`<p>Onderzoek of dit verband lineair kan zijn, exponentieel kan zijn of geen van beide kan zijn.</p>`,
          uitwerking: String.raw`<p>Tussen de eerste twee rijen van de tabel geldt \(\dfrac{\Delta G}{\Delta t} = \dfrac{3{,}6 - 1{,}2}{7 - 3} = \dfrac{2{,}4}{4} = 0{,}6\).</p>
<p>Tussen de tweede en de derde rij geldt \(\dfrac{\Delta G}{\Delta t} = \dfrac{6{,}0 - 3{,}6}{10 - 7} = \dfrac{2{,}4}{3} = 0{,}8\).</p>
<p>Bij een lineair verband zijn deze uitkomsten gelijk, dus er is geen lineair verband.</p>
<p>Tussen de eerste twee rijen van de tabel geldt \(g = \sqrt[4]{\dfrac{G(7)}{G(3)}} = \sqrt[4]{\dfrac{3{,}6}{1{,}2}} = \sqrt[4]{3} \approx 1{,}316\).</p>
<p>Tussen de tweede en de derde rij geldt \(g = \sqrt[3]{\dfrac{G(10)}{G(7)}} = \sqrt[3]{\dfrac{6{,}0}{3{,}6}} = \sqrt[3]{\dfrac{5}{3}} \approx 1{,}186\).</p>
<p>Bij een exponentieel verband zijn deze uitkomsten gelijk, dus er is ook geen exponentieel verband.</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Verspreiding van een virusziekte',
      intro: String.raw`<p>Als er een nieuw virus opduikt, neemt het aantal besmettingen vaak eerst snel toe, om later weer geleidelijk af te nemen. Zo werd de wereld in de jaren 80 van de twintigste eeuw geconfronteerd met de uitbraak van het HIV virus.</p>
<p>Het gezondheidscentrum van land L heeft toen modellen opgesteld die het verband geven tussen het aantal nieuwe besmettingen per jaar in land L (\(N\)) en de tijd \(t\) in jaren met \(t = 0\) op 1 januari 1980.</p>
<p>In een eerste model wordt dit verband gegeven door de formule</p>
\[ N = \frac{50\,000\,t}{t^2 + 25} \]
<p>In de figuur hieronder ziet u een grafiek die dit verband weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van N tegen t: stijgt vanaf de oorsprong snel naar een top en daalt daarna geleidelijk">
<defs><marker id="t18pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60" y1="200" x2="500" y2="200" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t18pijl2)"/>
<line x1="60" y1="200" x2="60" y2="12" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t18pijl2)"/>
<text x="68" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">N</text>
<text x="490" y="190" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60.0 200.0 L62.2 193.2 L64.4 186.4 L66.6 179.7 L68.8 173.0 L71.0 166.3 L73.2 159.8 L75.4 153.3 L77.6 147.0 L79.8 140.7 L82.0 134.6 L84.2 128.7 L86.4 122.8 L88.6 117.2 L90.8 111.7 L93.0 106.4 L95.2 101.3 L97.4 96.4 L99.6 91.6 L101.8 87.1 L104.0 82.8 L106.2 78.6 L108.4 74.7 L110.6 70.9 L112.8 67.4 L115.0 64.0 L117.2 60.8 L119.4 57.9 L121.6 55.1 L123.8 52.4 L126.0 50.0 L128.2 47.7 L130.4 45.6 L132.6 43.7 L134.8 41.9 L137.0 40.3 L139.2 38.8 L141.4 37.4 L143.6 36.2 L145.8 35.1 L148.0 34.1 L150.2 33.3 L152.4 32.6 L154.6 31.9 L156.8 31.4 L159.0 30.9 L161.2 30.6 L163.4 30.3 L165.6 30.1 L167.8 30.0 L170.0 30.0 L172.2 30.0 L174.4 30.1 L176.6 30.3 L178.8 30.5 L181.0 30.8 L183.2 31.1 L185.4 31.4 L187.6 31.9 L189.8 32.3 L192.0 32.8 L194.2 33.3 L196.4 33.9 L198.6 34.4 L200.8 35.1 L203.0 35.7 L205.2 36.3 L207.4 37.0 L209.6 37.7 L211.8 38.5 L214.0 39.2 L216.2 39.9 L218.4 40.7 L220.6 41.5 L222.8 42.3 L225.0 43.1 L227.2 43.9 L229.4 44.7 L231.6 45.5 L233.8 46.4 L236.0 47.2 L238.2 48.0 L240.4 48.9 L242.6 49.7 L244.8 50.6 L247.0 51.4 L249.2 52.3 L251.4 53.1 L253.6 54.0 L255.8 54.8 L258.0 55.7 L260.2 56.5 L262.4 57.4 L264.6 58.2 L266.8 59.0 L269.0 59.9 L271.2 60.7 L273.4 61.5 L275.6 62.4 L277.8 63.2 L280.0 64.0 L282.2 64.8 L284.4 65.6 L286.6 66.4 L288.8 67.2 L291.0 68.0 L293.2 68.8 L295.4 69.6 L297.6 70.4 L299.8 71.1 L302.0 71.9 L304.2 72.7 L306.4 73.4 L308.6 74.2 L310.8 74.9 L313.0 75.7 L315.2 76.4 L317.4 77.1 L319.6 77.9 L321.8 78.6 L324.0 79.3 L326.2 80.0 L328.4 80.7 L330.6 81.4 L332.8 82.1 L335.0 82.8 L337.2 83.4 L339.4 84.1 L341.6 84.8 L343.8 85.4 L346.0 86.1 L348.2 86.7 L350.4 87.4 L352.6 88.0 L354.8 88.6 L357.0 89.3 L359.2 89.9 L361.4 90.5 L363.6 91.1 L365.8 91.7 L368.0 92.3 L370.2 92.9 L372.4 93.5 L374.6 94.1 L376.8 94.6 L379.0 95.2 L381.2 95.8 L383.4 96.3 L385.6 96.9 L387.8 97.5 L390.0 98.0 L392.2 98.5 L394.4 99.1 L396.6 99.6 L398.8 100.1 L401.0 100.7 L403.2 101.2 L405.4 101.7 L407.6 102.2 L409.8 102.7 L412.0 103.2 L414.2 103.7 L416.4 104.2 L418.6 104.7 L420.8 105.2 L423.0 105.6 L425.2 106.1 L427.4 106.6 L429.6 107.0 L431.8 107.5 L434.0 108.0 L436.2 108.4 L438.4 108.9 L440.6 109.3 L442.8 109.8 L445.0 110.2 L447.2 110.6 L449.4 111.1 L451.6 111.5 L453.8 111.9 L456.0 112.3 L458.2 112.7 L460.4 113.1 L462.6 113.6 L464.8 114.0 L467.0 114.4 L469.2 114.8 L471.4 115.2 L473.6 115.5 L475.8 115.9 L478.0 116.3" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch in welke jaren het aantal nieuwe besmettingen per jaar volgens dit model gelijk is aan 4000.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
N = 4000 &\Leftrightarrow \frac{50\,000\,t}{t^2 + 25} = 4000 \Leftrightarrow 50\,000\,t = 4000(t^2 + 25) \\
&\Leftrightarrow \frac{50\,000}{4000}\,t = t^2 + 25 \Leftrightarrow 12{,}5t = t^2 + 25 \Leftrightarrow t^2 - 12{,}5t + 25 = 0
\end{aligned} \]
<p>Dit geeft</p>
\[ t = \frac{12{,}5 \pm \sqrt{156{,}25 - 100}}{2} = \frac{12{,}5 \pm 7{,}5}{2} \]
<p>\(t = \dfrac{12{,}5 - 7{,}5}{2} = \dfrac{5}{2} = 2\tfrac{1}{2}\), dat is in 1982.</p>
<p>\(t = \dfrac{12{,}5 + 7{,}5}{2} = \dfrac{20}{2} = 10\), dat is in 1990.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\dfrac{\text{d}N}{\text{d}t}\) om algebraïsch het maximale aantal nieuwe besmettingen per jaar te berekenen dat er volgens dit eerste model in land L geweest zijn.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}N}{\text{d}t} = \frac{50\,000 \cdot (t^2 + 25) - 50\,000\,t \cdot 2t}{(t^2 + 25)^2} \]
\[ \frac{\text{d}N}{\text{d}t} = 0 \Leftrightarrow 50\,000\,t^2 + 50\,000 \cdot 25 - 50\,000 \cdot 2t^2 = 0 \Leftrightarrow 25 - t^2 = 0 \Leftrightarrow t^2 = 25 \Rightarrow t = 5 \]
<p>\(t = 5\) geeft \(N = \dfrac{50\,000 \cdot 5}{25 + 25} = 5000\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>In een tweede model wordt het verband tussen \(N\) en \(t\) gegeven door de formule</p>
\[ N = t \cdot \text{e}^{8 - 0{,}16t} \]
<p>In dit tweede model geldt dat de helling van de bijbehorende grafiek op \(t = 5\) gelijk is aan \(0{,}2\text{e}^{7{,}2}\).</p>`,
          tekst: String.raw`<p>Toon dit algebraïsch aan.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}N}{\text{d}t} = 1 \cdot \text{e}^{8 - 0{,}16t} + t \cdot \text{e}^{8 - 0{,}16t} \cdot -0{,}16 = \text{e}^{8 - 0{,}16t} - 0{,}16t \cdot \text{e}^{8 - 0{,}16t} = (1 - 0{,}16t)\,\text{e}^{8 - 0{,}16t} \]
<p>\(t = 5\) geeft</p>
\[ \frac{\text{d}N}{\text{d}t} = (1 - 0{,}16 \cdot 5)\,\text{e}^{8 - 0{,}16 \cdot 5} = (1 - 0{,}8)\,\text{e}^{8 - 0{,}8} = 0{,}2\text{e}^{7{,}2} \]`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Ligt de piek van het aantal nieuwe besmettingen volgens het tweede model eerder of later dan \(t = 5\)?<br>Beredeneer uw antwoord.</p>`,
          uitwerking: String.raw`<p>Op \(t = 5\) geldt \(\dfrac{\text{d}N}{\text{d}t} = 0{,}2\text{e}^{7{,}2} > 0\).</p>
<p>Het aantal nieuwe besmettingen neemt dus op \(t = 5\) nog toe, de piek ligt dus later dan \(t = 5\).</p>
<p class="alt">Kan ook:</p>
<p>\(\dfrac{\text{d}N}{\text{d}t} = 0 \Leftrightarrow 1 - 0{,}16t = 0\). Dit geeft \(t = \dfrac{1}{0{,}16} = 6{,}25 > 5\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een windmolen',
      intro: String.raw`<p>Boer Bert heeft een windmolen op zijn land staan. Op één van de wieken van deze windmolen is een sensor gemonteerd, die onder meer de windsnelheid meet.</p>
<p>Op een gunstige dag waait de wind constant en draaien de wieken van deze molen met een constante snelheid. In de figuur hieronder ziet u de grafiek die het verband geeft tussen \(H\), de hoogte van de sensor boven de grond in meters, en \(t\), de tijd in seconden.</p>
<figure class="tfig"><svg viewBox="0 0 520 310" role="img" aria-label="grafiek van H tegen t op roosterpapier: sinusvormig tussen 40 en 70, beginnend bij 55 en stijgend, met toppen bij ongeveer t = 1,25; 6,25; 11,25; 16,25 en 21,25">
<defs><marker id="t18pijl3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="78" y1="280" x2="78" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="96" y1="280" x2="96" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="114" y1="280" x2="114" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="132" y1="280" x2="132" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="168" y1="280" x2="168" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="186" y1="280" x2="186" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="204" y1="280" x2="204" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="222" y1="280" x2="222" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="258" y1="280" x2="258" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="276" y1="280" x2="276" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="294" y1="280" x2="294" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="312" y1="280" x2="312" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="348" y1="280" x2="348" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="366" y1="280" x2="366" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="384" y1="280" x2="384" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="402" y1="280" x2="402" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="438" y1="280" x2="438" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="456" y1="280" x2="456" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="474" y1="280" x2="474" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="492" y1="280" x2="492" y2="16.0" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="274" x2="501" y2="274" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="268" x2="501" y2="268" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="262" x2="501" y2="262" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="256" x2="501" y2="256" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="244" x2="501" y2="244" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="238" x2="501" y2="238" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="232" x2="501" y2="232" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="226" x2="501" y2="226" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="214" x2="501" y2="214" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="208" x2="501" y2="208" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="202" x2="501" y2="202" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="196" x2="501" y2="196" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="184" x2="501" y2="184" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="178" x2="501" y2="178" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="172" x2="501" y2="172" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="166" x2="501" y2="166" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="154" x2="501" y2="154" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="148" x2="501" y2="148" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="142" x2="501" y2="142" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="136" x2="501" y2="136" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="124" x2="501" y2="124" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="118" x2="501" y2="118" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="112" x2="501" y2="112" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="106" x2="501" y2="106" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="94" x2="501" y2="94" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="88" x2="501" y2="88" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="82" x2="501" y2="82" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="76" x2="501" y2="76" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="64" x2="501" y2="64" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="58" x2="501" y2="58" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="52" x2="501" y2="52" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="46" x2="501" y2="46" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="34" x2="501" y2="34" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="28" x2="501" y2="28" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="22" x2="501" y2="22" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="60" y1="16" x2="501" y2="16" stroke="#e4e6ee" stroke-width="0.8"/>
<line x1="150" y1="280" x2="150" y2="16.0" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="150" y="300" font-size="13" fill="#4b4f63" text-anchor="middle">5</text>
<line x1="240" y1="280" x2="240" y2="16.0" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="240" y="300" font-size="13" fill="#4b4f63" text-anchor="middle">10</text>
<line x1="330" y1="280" x2="330" y2="16.0" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="330" y="300" font-size="13" fill="#4b4f63" text-anchor="middle">15</text>
<line x1="420" y1="280" x2="420" y2="16.0" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="420" y="300" font-size="13" fill="#4b4f63" text-anchor="middle">20</text>
<line x1="60" y1="250" x2="501" y2="250" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="254" font-size="13" fill="#4b4f63" text-anchor="end">10</text>
<line x1="60" y1="220" x2="501" y2="220" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="224" font-size="13" fill="#4b4f63" text-anchor="end">20</text>
<line x1="60" y1="190" x2="501" y2="190" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="194" font-size="13" fill="#4b4f63" text-anchor="end">30</text>
<line x1="60" y1="160" x2="501" y2="160" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="164" font-size="13" fill="#4b4f63" text-anchor="end">40</text>
<line x1="60" y1="130" x2="501" y2="130" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="134" font-size="13" fill="#4b4f63" text-anchor="end">50</text>
<line x1="60" y1="100" x2="501" y2="100" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="104" font-size="13" fill="#4b4f63" text-anchor="end">60</text>
<line x1="60" y1="70" x2="501" y2="70" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="74" font-size="13" fill="#4b4f63" text-anchor="end">70</text>
<line x1="60" y1="40" x2="501" y2="40" stroke="#9aa0b4" stroke-width="0.8" opacity="0.6"/>
<text x="52" y="44" font-size="13" fill="#4b4f63" text-anchor="end">80</text>
<text x="52" y="300" font-size="13" fill="#4b4f63" text-anchor="end">0</text>
<line x1="60" y1="280" x2="510" y2="280" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t18pijl3)"/>
<line x1="60" y1="280" x2="60" y2="8" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t18pijl3)"/>
<text x="68" y="20" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">H</text>
<text x="504" y="272" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60.0 115.0 L60.9 112.2 L61.8 109.4 L62.7 106.6 L63.6 103.8 L64.5 101.1 L65.4 98.4 L66.3 95.8 L67.2 93.3 L68.1 90.9 L69.0 88.5 L69.9 86.3 L70.8 84.2 L71.7 82.2 L72.6 80.3 L73.5 78.6 L74.4 77.0 L75.3 75.6 L76.2 74.3 L77.1 73.2 L78.0 72.2 L78.9 71.4 L79.8 70.8 L80.7 70.4 L81.6 70.1 L82.5 70.0 L83.4 70.1 L84.3 70.4 L85.2 70.8 L86.1 71.4 L87.0 72.2 L87.9 73.2 L88.8 74.3 L89.7 75.6 L90.6 77.0 L91.5 78.6 L92.4 80.3 L93.3 82.2 L94.2 84.2 L95.1 86.3 L96.0 88.5 L96.9 90.9 L97.8 93.3 L98.7 95.8 L99.6 98.4 L100.5 101.1 L101.4 103.8 L102.3 106.6 L103.2 109.4 L104.1 112.2 L105.0 115.0 L105.9 117.8 L106.8 120.6 L107.7 123.4 L108.6 126.2 L109.5 128.9 L110.4 131.6 L111.3 134.2 L112.2 136.7 L113.1 139.1 L114.0 141.5 L114.9 143.7 L115.8 145.8 L116.7 147.8 L117.6 149.7 L118.5 151.4 L119.4 153.0 L120.3 154.4 L121.2 155.7 L122.1 156.8 L123.0 157.8 L123.9 158.6 L124.8 159.2 L125.7 159.6 L126.6 159.9 L127.5 160.0 L128.4 159.9 L129.3 159.6 L130.2 159.2 L131.1 158.6 L132.0 157.8 L132.9 156.8 L133.8 155.7 L134.7 154.4 L135.6 153.0 L136.5 151.4 L137.4 149.7 L138.3 147.8 L139.2 145.8 L140.1 143.7 L141.0 141.5 L141.9 139.1 L142.8 136.7 L143.7 134.2 L144.6 131.6 L145.5 128.9 L146.4 126.2 L147.3 123.4 L148.2 120.6 L149.1 117.8 L150.0 115.0 L150.9 112.2 L151.8 109.4 L152.7 106.6 L153.6 103.8 L154.5 101.1 L155.4 98.4 L156.3 95.8 L157.2 93.3 L158.1 90.9 L159.0 88.5 L159.9 86.3 L160.8 84.2 L161.7 82.2 L162.6 80.3 L163.5 78.6 L164.4 77.0 L165.3 75.6 L166.2 74.3 L167.1 73.2 L168.0 72.2 L168.9 71.4 L169.8 70.8 L170.7 70.4 L171.6 70.1 L172.5 70.0 L173.4 70.1 L174.3 70.4 L175.2 70.8 L176.1 71.4 L177.0 72.2 L177.9 73.2 L178.8 74.3 L179.7 75.6 L180.6 77.0 L181.5 78.6 L182.4 80.3 L183.3 82.2 L184.2 84.2 L185.1 86.3 L186.0 88.5 L186.9 90.9 L187.8 93.3 L188.7 95.8 L189.6 98.4 L190.5 101.1 L191.4 103.8 L192.3 106.6 L193.2 109.4 L194.1 112.2 L195.0 115.0 L195.9 117.8 L196.8 120.6 L197.7 123.4 L198.6 126.2 L199.5 128.9 L200.4 131.6 L201.3 134.2 L202.2 136.7 L203.1 139.1 L204.0 141.5 L204.9 143.7 L205.8 145.8 L206.7 147.8 L207.6 149.7 L208.5 151.4 L209.4 153.0 L210.3 154.4 L211.2 155.7 L212.1 156.8 L213.0 157.8 L213.9 158.6 L214.8 159.2 L215.7 159.6 L216.6 159.9 L217.5 160.0 L218.4 159.9 L219.3 159.6 L220.2 159.2 L221.1 158.6 L222.0 157.8 L222.9 156.8 L223.8 155.7 L224.7 154.4 L225.6 153.0 L226.5 151.4 L227.4 149.7 L228.3 147.8 L229.2 145.8 L230.1 143.7 L231.0 141.5 L231.9 139.1 L232.8 136.7 L233.7 134.2 L234.6 131.6 L235.5 128.9 L236.4 126.2 L237.3 123.4 L238.2 120.6 L239.1 117.8 L240.0 115.0 L240.9 112.2 L241.8 109.4 L242.7 106.6 L243.6 103.8 L244.5 101.1 L245.4 98.4 L246.3 95.8 L247.2 93.3 L248.1 90.9 L249.0 88.5 L249.9 86.3 L250.8 84.2 L251.7 82.2 L252.6 80.3 L253.5 78.6 L254.4 77.0 L255.3 75.6 L256.2 74.3 L257.1 73.2 L258.0 72.2 L258.9 71.4 L259.8 70.8 L260.7 70.4 L261.6 70.1 L262.5 70.0 L263.4 70.1 L264.3 70.4 L265.2 70.8 L266.1 71.4 L267.0 72.2 L267.9 73.2 L268.8 74.3 L269.7 75.6 L270.6 77.0 L271.5 78.6 L272.4 80.3 L273.3 82.2 L274.2 84.2 L275.1 86.3 L276.0 88.5 L276.9 90.9 L277.8 93.3 L278.7 95.8 L279.6 98.4 L280.5 101.1 L281.4 103.8 L282.3 106.6 L283.2 109.4 L284.1 112.2 L285.0 115.0 L285.9 117.8 L286.8 120.6 L287.7 123.4 L288.6 126.2 L289.5 128.9 L290.4 131.6 L291.3 134.2 L292.2 136.7 L293.1 139.1 L294.0 141.5 L294.9 143.7 L295.8 145.8 L296.7 147.8 L297.6 149.7 L298.5 151.4 L299.4 153.0 L300.3 154.4 L301.2 155.7 L302.1 156.8 L303.0 157.8 L303.9 158.6 L304.8 159.2 L305.7 159.6 L306.6 159.9 L307.5 160.0 L308.4 159.9 L309.3 159.6 L310.2 159.2 L311.1 158.6 L312.0 157.8 L312.9 156.8 L313.8 155.7 L314.7 154.4 L315.6 153.0 L316.5 151.4 L317.4 149.7 L318.3 147.8 L319.2 145.8 L320.1 143.7 L321.0 141.5 L321.9 139.1 L322.8 136.7 L323.7 134.2 L324.6 131.6 L325.5 128.9 L326.4 126.2 L327.3 123.4 L328.2 120.6 L329.1 117.8 L330.0 115.0 L330.9 112.2 L331.8 109.4 L332.7 106.6 L333.6 103.8 L334.5 101.1 L335.4 98.4 L336.3 95.8 L337.2 93.3 L338.1 90.9 L339.0 88.5 L339.9 86.3 L340.8 84.2 L341.7 82.2 L342.6 80.3 L343.5 78.6 L344.4 77.0 L345.3 75.6 L346.2 74.3 L347.1 73.2 L348.0 72.2 L348.9 71.4 L349.8 70.8 L350.7 70.4 L351.6 70.1 L352.5 70.0 L353.4 70.1 L354.3 70.4 L355.2 70.8 L356.1 71.4 L357.0 72.2 L357.9 73.2 L358.8 74.3 L359.7 75.6 L360.6 77.0 L361.5 78.6 L362.4 80.3 L363.3 82.2 L364.2 84.2 L365.1 86.3 L366.0 88.5 L366.9 90.9 L367.8 93.3 L368.7 95.8 L369.6 98.4 L370.5 101.1 L371.4 103.8 L372.3 106.6 L373.2 109.4 L374.1 112.2 L375.0 115.0 L375.9 117.8 L376.8 120.6 L377.7 123.4 L378.6 126.2 L379.5 128.9 L380.4 131.6 L381.3 134.2 L382.2 136.7 L383.1 139.1 L384.0 141.5 L384.9 143.7 L385.8 145.8 L386.7 147.8 L387.6 149.7 L388.5 151.4 L389.4 153.0 L390.3 154.4 L391.2 155.7 L392.1 156.8 L393.0 157.8 L393.9 158.6 L394.8 159.2 L395.7 159.6 L396.6 159.9 L397.5 160.0 L398.4 159.9 L399.3 159.6 L400.2 159.2 L401.1 158.6 L402.0 157.8 L402.9 156.8 L403.8 155.7 L404.7 154.4 L405.6 153.0 L406.5 151.4 L407.4 149.7 L408.3 147.8 L409.2 145.8 L410.1 143.7 L411.0 141.5 L411.9 139.1 L412.8 136.7 L413.7 134.2 L414.6 131.6 L415.5 128.9 L416.4 126.2 L417.3 123.4 L418.2 120.6 L419.1 117.8 L420.0 115.0 L420.9 112.2 L421.8 109.4 L422.7 106.6 L423.6 103.8 L424.5 101.1 L425.4 98.4 L426.3 95.8 L427.2 93.3 L428.1 90.9 L429.0 88.5 L429.9 86.3 L430.8 84.2 L431.7 82.2 L432.6 80.3 L433.5 78.6 L434.4 77.0 L435.3 75.6 L436.2 74.3 L437.1 73.2 L438.0 72.2 L438.9 71.4 L439.8 70.8 L440.7 70.4 L441.6 70.1 L442.5 70.0 L443.4 70.1 L444.3 70.4 L445.2 70.8 L446.1 71.4 L447.0 72.2 L447.9 73.2 L448.8 74.3 L449.7 75.6 L450.6 77.0 L451.5 78.6 L452.4 80.3 L453.3 82.2 L454.2 84.2 L455.1 86.3 L456.0 88.5 L456.9 90.9 L457.8 93.3 L458.7 95.8 L459.6 98.4 L460.5 101.1 L461.4 103.8 L462.3 106.6 L463.2 109.4 L464.1 112.2 L465.0 115.0 L465.9 117.8 L466.8 120.6 L467.7 123.4 L468.6 126.2 L469.5 128.9 L470.4 131.6 L471.3 134.2 L472.2 136.7 L473.1 139.1 L474.0 141.5 L474.9 143.7 L475.8 145.8 L476.7 147.8 L477.6 149.7 L478.5 151.4 L479.4 153.0 L480.3 154.4 L481.2 155.7 L482.1 156.8 L483.0 157.8 L483.9 158.6 L484.8 159.2 L485.7 159.6 L486.6 159.9 L487.5 160.0 L488.4 159.9 L489.3 159.6 L490.2 159.2 L491.1 158.6 L492.0 157.8 L492.9 156.8 L493.8 155.7 L494.7 154.4 L495.6 153.0 L496.5 151.4 L497.4 149.7" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Bij deze figuur past een formule van de vorm \(H = a + b\sin(ct)\).</p>`,
          tekst: String.raw`<p>Gebruik de figuur om \(a\), \(b\) en \(c\) te bepalen.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
a &= \text{evenwichtsstand} = \frac{70 + 40}{2} = 55 \\
b &= \text{amplitude} = 70 - 55 = 55 - 40 = \frac{70 - 40}{2} = 15 \\
\text{periode} &= 5 = \frac{2\pi}{c} \Leftrightarrow c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{5} = \tfrac{2}{5}\pi
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Voor een andere windmolen wordt het verband tussen de hoogte van de sensor (in meters boven de grond) en de tijd (in seconden) gegeven door de formule</p>
\[ H = 55 - 18\sin\bigl(0{,}25\pi(t - 1{,}5)\bigr) \]`,
          tekst: String.raw`<p>Bereken algebraïsch de eerste drie tijdstippen na \(t = 0\) waarop de sensor op zijn hoogste punt is.</p>`,
          uitwerking: String.raw`<p>De periode van \(H\) is \(\dfrac{2\pi}{0{,}25\pi} = 8\).</p>
<p>Als \(t - 1{,}5 = 0 \Leftrightarrow t = 1{,}5\) gaat de grafiek van \(H\) dalend door de evenwichtsstand \(H = 55\).</p>
<p>Het maximum wordt \(\tfrac{3}{4}\) periode later bereikt, dat is op \(t = 1{,}5 + \tfrac{3}{4} \cdot 8 = 1{,}5 + 6 = 7{,}5\).</p>
<p class="alt">Kan ook:</p>
<p>Oplossen van \(\sin\bigl(0{,}25\pi(t - 1{,}5)\bigr) = \sin(1{,}5\pi) \Rightarrow 0{,}25\pi(t - 1{,}5) = 1{,}5\pi \Leftrightarrow t - 1{,}5 = 6 \Leftrightarrow t = 7{,}5\).</p>
<p>De volgende twee tijdstippen waarop \(H\) maximaal is, zijn \(t = 7{,}5 + 8 = 15{,}5\) en \(t = 15{,}5 + 8 = 23{,}5\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Europese verkiezingen',
      intro: String.raw`<p>Bij de recente Europese verkiezingen in land L stemde 30% van de kiesgerechtigden op een pro-Europese partij. 20% van de kiesgerechtigden stemde op een eurosceptische partij en 50% van de kiesgerechtigden ging niet stemmen.</p>
<p>Een talkshow nodigt drie willekeurig geselecteerde kiesgerechtigden uit om het resultaat van deze verkiezingen te bespreken.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de talkshow één kiesgerechtigde uitnodigt uit elke categorie (Pro-Europees, eurosceptisch of niet-stemmer).</p>`,
          uitwerking: String.raw`<p>\(P(\text{eerste pro-Europees, tweede eurosceptisch, derde niet-stemmer}) = 0{,}3 \cdot 0{,}2 \cdot 0{,}5\)</p>
<p>Er zijn \(3! = 6\) volgordes waarin de kiezers uitgenodigd kunnen worden.</p>
<p>De gevraagde kans is dus \(6 \cdot 0{,}3 \cdot 0{,}2 \cdot 0{,}5 = 0{,}18\).</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>De leider van één van de eurosceptische partijen beweert dat meer dan 60% van de niet-stemmers op een eurosceptische partij zou hebben gestemd als zij verplicht waren geweest om te gaan stemmen. Om dit te toetsen vraagt de talkshow aan 100 willekeurig geselecteerde niet-stemmers wat ze gestemd zouden hebben als ze verplicht waren geweest om te stemmen. 64 van deze niet-stemmers zeggen dat zij dan op een eurosceptische partij zouden hebben gestemd. In deze toetsingsprocedure neemt men een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon p = 0{,}6\); \(H_1\colon p > 0{,}6\)</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De kans dat 64 van de 100 willekeurig geselecteerde niet-stemmers op een eurosceptische partij zou hebben gestemd als 60% van alle niet-stemmers op een eurosceptische partij zou hebben gestemd is ongeveer gelijk aan 0,06.</p>`,
          tekst: String.raw`<p>Bereken deze kans afgerond op 6 cijfers achter de komma.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal kiezers dat eurosceptisch zou stemmen in de steekproef, is binomiaal verdeeld met \(n = 100\) en \(p = 0{,}6\).</p>
\[ P(X = 64) = \binom{100}{64} \cdot 0{,}6^{64} \cdot 0{,}4^{36} \approx 0{,}059141 \]`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Kunt u een conclusie trekken uit deze toetsingsprocedure?<br>Zo ja, motiveer deze conclusie. Zo nee, leg uit waarom.</p>`,
          uitwerking: String.raw`<p>De overschrijdingskans, \(P(X \ge 64)\), is groter dan \(P(X = 64) \approx 0{,}06\).</p>
<p>De overschrijdingskans is zodoende zeker groter dan \(\alpha = 0{,}05\).</p>
<p>De nulhypothese wordt dus niet verworpen, er is onvoldoende reden om aan te nemen dat de partijleider gelijk heeft.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Conference peren',
      intro: String.raw`<p>De Conference peer is een soort peer die werd geïntroduceerd op de National British Pear Conference in London in 1885, waar deze de eerste prijs won.</p>
<p>Het gewicht van conference peren is normaal verdeeld met een gemiddelde van \(\mu = 226\) g en een standaardafwijking van \(\sigma = 4\) g.</p>
<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="normale kromme met verticale lijnen bij μ − 2σ, μ − σ, μ − ½σ, μ, μ + ½σ, μ + σ en μ + 2σ en de oppervlaktes van de stukken; het stuk van μ + ½σ tot μ + σ is gekleurd">
<path d="M296.0 200.0 L296.0 58.8 L297.8 60.6 L299.6 62.5 L301.4 64.4 L303.2 66.4 L305.0 68.4 L306.8 70.5 L308.6 72.6 L310.4 74.8 L312.2 77.0 L314.0 79.2 L315.8 81.5 L317.6 83.8 L319.4 86.2 L321.2 88.5 L323.0 90.9 L324.8 93.3 L326.6 95.7 L328.4 98.1 L330.2 100.5 L332.0 103.0 L332.0 200.0 Z" fill="#c7d7fb" stroke="none"/>
<line x1="10" y1="200" x2="510" y2="200" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="116.0" y1="200" x2="116.0" y2="178.3" stroke="#4b4f63" stroke-width="1"/>
<line x1="188.0" y1="200" x2="188.0" y2="103.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="224.0" y1="214" x2="224.0" y2="58.8" stroke="#4b4f63" stroke-width="1"/>
<line x1="260.0" y1="200" x2="260.0" y2="40.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="296.0" y1="214" x2="296.0" y2="58.8" stroke="#4b4f63" stroke-width="1"/>
<line x1="332.0" y1="200" x2="332.0" y2="103.0" stroke="#4b4f63" stroke-width="1"/>
<line x1="404.0" y1="200" x2="404.0" y2="178.3" stroke="#4b4f63" stroke-width="1"/>
<text x="116.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − 2σ</text>
<text x="188.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − σ</text>
<text x="260.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ</text>
<text x="332.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + σ</text>
<text x="404.0" y="220" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + 2σ</text>
<text x="224.0" y="244" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − ½σ</text>
<text x="296.0" y="244" font-size="13" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + ½σ</text>
<text x="58.4" y="188" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<text x="152.0" y="176" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="206.0" y="164" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text>
<text x="242.0" y="144" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text>
<text x="278.0" y="144" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text>
<text x="368.0" y="176" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text>
<text x="461.6" y="188" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<path d="M15.2 199.5 L18.8 199.4 L22.4 199.3 L26.0 199.2 L29.6 199.0 L33.2 198.9 L36.8 198.7 L40.4 198.5 L44.0 198.2 L47.6 197.9 L51.2 197.6 L54.8 197.2 L58.4 196.8 L62.0 196.4 L65.6 195.8 L69.2 195.2 L72.8 194.6 L76.4 193.8 L80.0 193.0 L83.6 192.0 L87.2 191.0 L90.8 189.9 L94.4 188.6 L98.0 187.3 L101.6 185.8 L105.2 184.1 L108.8 182.4 L112.4 180.4 L116.0 178.3 L119.6 176.1 L123.2 173.7 L126.8 171.1 L130.4 168.3 L134.0 165.4 L137.6 162.3 L141.2 159.0 L144.8 155.5 L148.4 151.9 L152.0 148.1 L155.6 144.1 L159.2 140.0 L162.8 135.7 L166.4 131.3 L170.0 126.7 L173.6 122.1 L177.2 117.4 L180.8 112.6 L184.4 107.8 L188.0 103.0 L191.6 98.1 L195.2 93.3 L198.8 88.5 L202.4 83.8 L206.0 79.2 L209.6 74.8 L213.2 70.5 L216.8 66.4 L220.4 62.5 L224.0 58.8 L227.6 55.4 L231.2 52.3 L234.8 49.5 L238.4 47.0 L242.0 44.9 L245.6 43.2 L249.2 41.8 L252.8 40.8 L256.4 40.2 L260.0 40.0 L263.6 40.2 L267.2 40.8 L270.8 41.8 L274.4 43.2 L278.0 44.9 L281.6 47.0 L285.2 49.5 L288.8 52.3 L292.4 55.4 L296.0 58.8 L299.6 62.5 L303.2 66.4 L306.8 70.5 L310.4 74.8 L314.0 79.2 L317.6 83.8 L321.2 88.5 L324.8 93.3 L328.4 98.1 L332.0 103.0 L335.6 107.8 L339.2 112.6 L342.8 117.4 L346.4 122.1 L350.0 126.7 L353.6 131.3 L357.2 135.7 L360.8 140.0 L364.4 144.1 L368.0 148.1 L371.6 151.9 L375.2 155.5 L378.8 159.0 L382.4 162.3 L386.0 165.4 L389.6 168.3 L393.2 171.1 L396.8 173.7 L400.4 176.1 L404.0 178.3 L407.6 180.4 L411.2 182.4 L414.8 184.1 L418.4 185.8 L422.0 187.3 L425.6 188.6 L429.2 189.9 L432.8 191.0 L436.4 192.0 L440.0 193.0 L443.6 193.8 L447.2 194.6 L450.8 195.2 L454.4 195.8 L458.0 196.4 L461.6 196.8 L465.2 197.2 L468.8 197.6 L472.4 197.9 L476.0 198.2 L479.6 198.5 L483.2 198.7 L486.8 198.9 L490.4 199.0 L494.0 199.2 L497.6 199.3 L501.2 199.4 L504.8 199.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>
<figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage conference peren te berekenen dat een gewicht heeft tussen 218 g en 230 g.</p>`,
          uitwerking: String.raw`<p>\(218 = 226 - 8 = \mu - 2\sigma\); \(230 = 226 + 4 = \mu + \sigma\)</p>
<p>Het deel van de peren met een gewicht tussen deze grenzen is \(0{,}136 + 0{,}150 + 0{,}191 + 0{,}191 + 0{,}150\).</p>
<p>Dat is \(0{,}818\) deel, ofwel 81,8%.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Een supermarkt verkoopt Conference peren in kistjes die 10 peren bevatten.<br>Het gewicht van de lege kistjes is normaal verdeeld met een gemiddelde van \(\mu = 53\) g en een standaardafwijking van \(\sigma = 3\) g.</p>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om het percentage van deze kistjes te berekenen dat een totaal gewicht (kistje + 10 peren) heeft van minder dan 2300 g.</p>`,
          uitwerking: String.raw`<p>\(T\), het totale gewicht van een kistje, is normaal verdeeld met \(\mu_T = 10 \cdot 226 + 53 = 2313\) g.</p>
<p>\(\sigma_T^2 = 10 \cdot 4^2 + 3^2 = 169\), dus \(\sigma_T = 13\) g.</p>
<p>\(2300 = 2313 - 13 = \mu_T - \sigma_T\)</p>
<p>De oppervlakte die hierbij hoort in de figuur is \(0{,}136 + 0{,}023\). Dat is \(0{,}159\) deel, ofwel 15,9%.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Eva koopt één van deze kistjes. Helaas zijn 4 van de 10 peren in dit kistje rot.<br>Ze pakt twee willekeurige peren uit dit kistje.</p>`,
          tekst: String.raw`<p>Bereken de kans dat tenminste één van deze twee peren rot is.</p>`,
          uitwerking: String.raw`<p>De kans dat geen van beide peren rot is, is gelijk aan \(\dfrac{6}{10} \cdot \dfrac{5}{9}\).</p>
<p>De kans dat tenminste één peer rot is, is dus \(1 - \dfrac{6}{10} \cdot \dfrac{5}{9} = 1 - \dfrac{1}{3} = \dfrac{2}{3}\).</p>
<p class="alt">Kan ook:</p>
<p>De kans dat precies één van de twee peren rot is, is gelijk aan \(\dfrac{4}{10} \cdot \dfrac{6}{9} + \dfrac{6}{10} \cdot \dfrac{4}{9} = \dfrac{8}{15}\).</p>
<p>De kans dat beide peren rot zijn, is gelijk aan \(\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{2}{15}\).</p>
<p>De kans dat tenminste één peer rot is, is dus \(\dfrac{8}{15} + \dfrac{2}{15} = \dfrac{2}{3}\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Een betaalkaart voor het openbaar vervoer',
      intro: String.raw`<p>In land L werd op 1 januari 2010 een nieuwe betaalkaart voor het openbaar vervoer geïntroduceerd. Het aantal gebruikers van deze kaart wordt gegeven door de formule</p>
\[ N = \frac{30}{2 + 3\text{e}^{-0{,}2t}} \]
<p>In deze formule is \(N\) het aantal gebruikers van deze kaart in miljoenen en is \(t\) de tijd in jaren, met \(t = 0\) op 1 januari 2010.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het percentage waarmee het aantal gebruikers van deze kaart toenam tussen 1 januari 2010 en 1 januari 2011.</p>`,
          uitwerking: String.raw`<p>\(t = 0\) geeft \(N = \dfrac{30}{2 + 3 \cdot 1} = \dfrac{30}{5} = 6\); \(t = 1\) geeft \(N = \dfrac{30}{2 + 3 \cdot \text{e}^{-0{,}2}} \approx 6{,}7322\).</p>
<p>Groeipercentage: \(\dfrac{6{,}7322 - 6}{6} \times 100\% \approx 12{,}2\%\)</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip (jaar en maand) waarop deze kaart 10 miljoen gebruikers had.</p>`,
          uitwerking: String.raw`\[ N = 10 \Leftrightarrow \frac{30}{2 + 3\text{e}^{-0{,}2t}} = 10 \Leftrightarrow \frac{30}{10} = 2 + 3\text{e}^{-0{,}2t} \Leftrightarrow 2 + 3\text{e}^{-0{,}2t} = 3 \Leftrightarrow 3\text{e}^{-0{,}2t} = 1 \Leftrightarrow \text{e}^{-0{,}2t} = \tfrac{1}{3} \]
<p>Dit geeft</p>
\[ -0{,}2t = \ln\left(\tfrac{1}{3}\right) \Leftrightarrow t = \frac{\ln\left(\frac{1}{3}\right)}{-0{,}2} \approx 5{,}493 \text{ jaar} \]
<p>Dat is net voor de helft van 2015, dus in juni 2015.</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken het maximale aantal gebruikers van deze kaart volgens de hierboven gegeven formule.</p>`,
          uitwerking: String.raw`<p>Als \(t\) groot wordt, wordt \(\text{e}^{-0{,}2t}\) vrijwel 0.</p>
<p>De maximumwaarde van \(N\) is zodoende \(\dfrac{30}{2 + 3 \cdot 0} = \dfrac{30}{2} = 15\), er zijn dus maximaal 15 miljoen gebruikers.</p>`,
        },
      ],
    },
  ],
};
