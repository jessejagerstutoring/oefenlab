/* Voorbeeldtentamen Wiskunde A, 19 december 2018. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T3 = {
  nr: 3,
  datum: '19 december 2018',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },
  puntentabel: { 1: 18, 2: 10, 3: 18, 4: 18, 5: 14, 6: 12 },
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
          tekst: String.raw`<p>\(9x^3 + 25x = 30x^2\)</p>`,
          uitwerking: String.raw`\[ 9x^3 + 25x = 30x^2 \Leftrightarrow 9x^3 - 30x^2 + 25x = 0 \Leftrightarrow x(9x^2 - 30x + 25) = 0 \]
\[ 9x^2 - 30x + 25 = 0 \Leftrightarrow (3x - 5)^2 = 0 \Leftrightarrow 3x = 5 \Leftrightarrow x = \tfrac{5}{3} \]
<p class="alt">Kan ook:</p>
\[ D = 30^2 - 4 \cdot 9 \cdot 25 = 900 - 900 = 0 \Rightarrow x = \frac{30}{2 \cdot 9} = \frac{5}{3} \]
<p>Oplossingen: \(x = 0\); \(x = \tfrac{5}{3}\)</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>\(5 \cdot 4^x = 2 \cdot 5^x\)</p>`,
          uitwerking: String.raw`\[ 5 \cdot 4^x = 2 \cdot 5^x \Leftrightarrow \frac{4^x}{5^x} = \frac{2}{5} \Leftrightarrow \left(\frac{4}{5}\right)^x = \frac{2}{5} \Leftrightarrow x = {}^{0{,}8}\!\log(0{,}4) \approx 4{,}106 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Gegeven worden de functie \(f\) met functievoorschrift \(f(x) = \sqrt{8x - 12}\) en de lijn \(l\) met vergelijking \(y = 2x - 6\).</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide functie van \(f\) om aan te tonen dat de grafiek van \(f\) in het punt \(A(2, 2)\) evenwijdig loopt met lijn \(l\).</p>`,
          uitwerking: String.raw`\[ f'(x) = \frac{8}{2 \cdot \sqrt{8x - 12}} \Rightarrow f'(2) = \frac{8}{2 \cdot 2} = 2 \]
<p>Dit is precies de richtingscoëfficiënt van lijn \(l\).</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) snijpunt(en) van de grafiek van \(f\) en lijn \(l\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\sqrt{8x - 12} = 2x - 6 &\Rightarrow 8x - 12 = (2x - 6)^2 \Leftrightarrow 8x - 12 = 4x^2 - 24x + 36 \\
&\Leftrightarrow 4x^2 - 32x + 48 = 0 \Leftrightarrow x^2 - 8x + 12 = 0 \Leftrightarrow x = 2 \vee x = 6
\end{aligned} \]
<p>Alleen \(x = 6\) is oplossing van de oorspronkelijke vergelijking.</p>
<p>Snijpunt: \((6, 6)\)</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Geboortegolf',
      intro: String.raw`<p>Het aantal geboorten per jaar in land L is al jaren stabiel, maar het aantal geboorten per week varieert door het jaar heen. Volgens het Statistisch Bureau van land L wordt dit aantal gegeven door de formule</p>
\[ B(t) = 5200 + 200\sin\left(\frac{\pi}{13}\left(t - 8\tfrac{1}{2}\right)\right) \]
<p>In deze formule is \(B\) het aantal geboorten per week en is \(t\) de tijd in weken, met \(t = 0\) op 1 januari.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de periode van de functie \(B\) algebraïsch.</p>`,
          uitwerking: String.raw`\[ \frac{2\pi}{\pi / 13} = 2\pi \cdot \frac{13}{\pi} = 26 \text{ weken} \]`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de maximale waarde van \(B\) algebraïsch.</p>`,
          uitwerking: String.raw`<p>De maximale waarde van de sinus is 1, dus \(B_{\max} = 5200 + 200 \cdot 1 = 5400\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch alle tijdstippen tussen \(t = 0\) en \(t = 52\) waarop het aantal geboorten per week volgens deze formule gelijk is aan 5000.</p>`,
          uitwerking: String.raw`<p>\(5000 = 5200 - 200\) is de minimale waarde van \(B\).</p>
<p>\(B\) heeft een beginpunt op \(t = 8\tfrac{1}{2}\). Het eerstvolgende minimum is \(\tfrac{3}{4}\) periode later, dat is op</p>
\[ t = 8\tfrac{1}{2} + \tfrac{3}{4} \cdot 26 = 8\tfrac{1}{2} + 19\tfrac{1}{2} = 28 \]
<p>Het andere minimum is \(t = 8\tfrac{1}{2} - \tfrac{1}{4} \cdot 26 = 2\) \((= 28 - 26)\).</p>
<p class="alt">Kan ook:</p>
\[ \begin{aligned}
5200 + 200\sin\left(\frac{\pi}{13}\left(t - 8\tfrac{1}{2}\right)\right) = 5000 &\Leftrightarrow \sin\left(\frac{\pi}{13}\left(t - 8\tfrac{1}{2}\right)\right) = -1 \\
\sin\left(-\tfrac{1}{2}\pi\right) = -1 \Rightarrow \frac{\pi}{13}\left(t - 8\tfrac{1}{2}\right) = -\tfrac{1}{2}\pi &\Leftrightarrow t - 8\tfrac{1}{2} = -6\tfrac{1}{2} \Leftrightarrow t = 2 \\
\sin\left(1\tfrac{1}{2}\pi\right) = -1 \Rightarrow \frac{\pi}{13}\left(t - 8\tfrac{1}{2}\right) = 1\tfrac{1}{2}\pi &\Leftrightarrow t - 8\tfrac{1}{2} = 19\tfrac{1}{2} \Leftrightarrow t = 28 \quad (= 2 + 26)
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken het totale aantal geboorten in een jaar (= 52 weken) volgens deze formule.</p>`,
          uitwerking: String.raw`<p>Gemiddeld zijn er 5200 geboorten per week, dus zijn er \(5200 \times 52 = 270\,400\) geboorten in een jaar.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een medicijn',
      intro: String.raw`<p>Een medicijn wordt geïnjecteerd in de bloedbaan van een patiënt. De concentratie van dit medicijn in het bloed dat door de longen stroomt wordt, in een eerste model, gegeven door</p>
\[ C_1(t) = \frac{13t}{t^2 + 4} \]
<p>(\(C_1\) in milligram per liter, \(t\) is de tijd in uren na het toedienen van het medicijn).</p>
<p>In figuur 1 ziet u een schets van de grafiek van \(C_1\).</p>
<figure class="tfig"><svg viewBox="0 0 520 210" role="img" aria-label="schets van de grafiek van C1: stijgt vanaf de oorsprong snel naar een top en daalt daarna langzaam">
<defs><marker id="t3pijl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60" y1="175" x2="505" y2="175" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t3pijl1)"/>
<line x1="60" y1="175" x2="60" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t3pijl1)"/>
<text x="68" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">C</text>
<text x="492" y="165" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60.0 175.0 L61.4 168.5 L62.9 162.0 L64.3 155.6 L65.7 149.3 L67.2 143.0 L68.6 136.9 L70.0 130.9 L71.5 125.0 L72.9 119.3 L74.3 113.8 L75.8 108.5 L77.2 103.4 L78.6 98.6 L80.1 93.9 L81.5 89.5 L82.9 85.3 L84.4 81.4 L85.8 77.7 L87.2 74.2 L88.7 71.0 L90.1 68.0 L91.5 65.2 L93.0 62.6 L94.4 60.3 L95.8 58.1 L97.3 56.2 L98.7 54.4 L100.1 52.9 L101.6 51.4 L103.0 50.2 L104.4 49.1 L105.9 48.2 L107.3 47.4 L108.7 46.7 L110.2 46.2 L111.6 45.7 L113.0 45.4 L114.5 45.2 L115.9 45.0 L117.3 45.0 L118.8 45.0 L120.2 45.2 L121.6 45.3 L123.1 45.6 L124.5 45.9 L125.9 46.3 L127.4 46.7 L128.8 47.1 L130.2 47.6 L131.7 48.2 L133.1 48.7 L134.5 49.3 L136.0 50.0 L137.4 50.6 L138.8 51.3 L140.3 52.0 L141.7 52.7 L143.1 53.5 L144.6 54.2 L146.0 55.0 L147.4 55.8 L148.9 56.6 L150.3 57.3 L151.7 58.1 L153.2 58.9 L154.6 59.8 L156.0 60.6 L157.5 61.4 L158.9 62.2 L160.3 63.0 L161.8 63.8 L163.2 64.6 L164.6 65.4 L166.1 66.2 L167.5 67.0 L168.9 67.8 L170.4 68.6 L171.8 69.4 L173.2 70.2 L174.7 71.0 L176.1 71.8 L177.5 72.5 L179.0 73.3 L180.4 74.1 L181.8 74.8 L183.3 75.6 L184.7 76.3 L186.1 77.1 L187.6 77.8 L189.0 78.5 L190.4 79.2 L191.9 79.9 L193.3 80.6 L194.7 81.3 L196.2 82.0 L197.6 82.7 L199.0 83.4 L200.5 84.0 L201.9 84.7 L203.3 85.3 L204.8 86.0 L206.2 86.6 L207.6 87.3 L209.1 87.9 L210.5 88.5 L211.9 89.1 L213.4 89.7 L214.8 90.3 L216.2 90.9 L217.7 91.5 L219.1 92.1 L220.5 92.6 L222.0 93.2 L223.4 93.8 L224.8 94.3 L226.3 94.9 L227.7 95.4 L229.1 95.9 L230.6 96.5 L232.0 97.0 L233.4 97.5 L234.9 98.0 L236.3 98.5 L237.7 99.0 L239.2 99.5 L240.6 100.0 L242.0 100.5 L243.5 101.0 L244.9 101.5 L246.3 101.9 L247.8 102.4 L249.2 102.8 L250.6 103.3 L252.1 103.7 L253.5 104.2 L254.9 104.6 L256.4 105.1 L257.8 105.5 L259.2 105.9 L260.7 106.3 L262.1 106.7 L263.5 107.1 L265.0 107.6 L266.4 108.0 L267.8 108.3 L269.3 108.7 L270.7 109.1 L272.1 109.5 L273.6 109.9 L275.0 110.3 L276.4 110.6 L277.9 111.0 L279.3 111.4 L280.7 111.7 L282.2 112.1 L283.6 112.4 L285.0 112.8 L286.5 113.1 L287.9 113.5 L289.3 113.8 L290.8 114.2 L292.2 114.5 L293.6 114.8 L295.1 115.1 L296.5 115.5 L297.9 115.8 L299.4 116.1 L300.8 116.4 L302.2 116.7 L303.7 117.0 L305.1 117.3 L306.5 117.6 L308.0 117.9 L309.4 118.2 L310.8 118.5 L312.3 118.8 L313.7 119.1 L315.1 119.4 L316.6 119.7 L318.0 119.9 L319.4 120.2 L320.9 120.5 L322.3 120.8 L323.7 121.0 L325.2 121.3 L326.6 121.6 L328.0 121.8 L329.5 122.1 L330.9 122.3 L332.3 122.6 L333.8 122.8 L335.2 123.1 L336.6 123.3 L338.1 123.6 L339.5 123.8 L340.9 124.1 L342.4 124.3 L343.8 124.5 L345.2 124.8 L346.7 125.0 L348.1 125.2 L349.5 125.5 L351.0 125.7 L352.4 125.9 L353.8 126.1 L355.3 126.3 L356.7 126.6 L358.1 126.8 L359.6 127.0 L361.0 127.2 L362.4 127.4 L363.9 127.6 L365.3 127.8 L366.7 128.0 L368.2 128.2 L369.6 128.4 L371.0 128.6 L372.5 128.8 L373.9 129.0 L375.3 129.2 L376.8 129.4 L378.2 129.6 L379.6 129.8 L381.1 130.0 L382.5 130.2 L383.9 130.4 L385.4 130.6 L386.8 130.7 L388.2 130.9 L389.7 131.1 L391.1 131.3 L392.5 131.5 L394.0 131.6 L395.4 131.8 L396.8 132.0 L398.3 132.2 L399.7 132.3 L401.1 132.5 L402.6 132.7 L404.0 132.8 L405.4 133.0 L406.9 133.2 L408.3 133.3 L409.7 133.5 L411.2 133.7 L412.6 133.8 L414.0 134.0 L415.5 134.1 L416.9 134.3 L418.3 134.4 L419.8 134.6 L421.2 134.7 L422.6 134.9 L424.1 135.0 L425.5 135.2 L426.9 135.3 L428.4 135.5 L429.8 135.6 L431.2 135.8 L432.7 135.9 L434.1 136.1 L435.5 136.2 L437.0 136.4 L438.4 136.5 L439.8 136.6 L441.3 136.8 L442.7 136.9 L444.1 137.0 L445.6 137.2 L447.0 137.3 L448.4 137.4 L449.9 137.6 L451.3 137.7 L452.7 137.8 L454.2 138.0 L455.6 138.1 L457.0 138.2 L458.5 138.3 L459.9 138.5 L461.3 138.6 L462.8 138.7 L464.2 138.8 L465.6 139.0 L467.1 139.1 L468.5 139.2 L469.9 139.3 L471.4 139.5 L472.8 139.6 L474.2 139.7 L475.7 139.8 L477.1 139.9 L478.5 140.0 L480.0 140.2 L481.4 140.3 L482.8 140.4 L484.3 140.5 L485.7 140.6 L487.1 140.7 L488.6 140.8 L490.0 140.9" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg>
<figcaption>figuur 1</figcaption></figure>
<p>Het medicijn is werkzaam als de concentratie meer dan 1,25 milligram per liter is.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Los de vergelijking \(C_1(t) = 1{,}25\) algebraïsch op en bereken hoe lang het medicijn werkzaam is. Geef uw antwoord in minuten.</p>`,
          uitwerking: String.raw`\[ \frac{13t}{t^2 + 4} = 1{,}25 \Leftrightarrow 13t = 1{,}25t^2 + 5 \Leftrightarrow 1{,}25t^2 - 13t + 5 = 0 \]
\[ \Leftrightarrow t = \frac{13 \pm \sqrt{13^2 - 4 \cdot 1{,}25 \cdot 5}}{2 \cdot 1{,}25} = \frac{13 \pm \sqrt{144}}{2{,}5} \Leftrightarrow t = \frac{13 + 12}{2{,}5} = 10 \vee t = \frac{13 - 12}{2{,}5} = 0{,}4 \]
<p>Het medicijn is dus \(10 - 0{,}4 = 9{,}6\) uur werkzaam, dat zijn 576 minuten.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de maximale waarde van \(C_1(t)\) algebraïsch.</p>`,
          uitwerking: String.raw`\[ C_1'(t) = \frac{13(t^2 + 4) - 13t \cdot 2t}{(t^2 + 4)^2} = \frac{52 - 13t^2}{(t^2 + 4)^2} \]
\[ C_1'(t) = 0 \Leftrightarrow 52 - 13t^2 = 0 \Leftrightarrow t^2 = 4 \Leftrightarrow t = 2 \quad (\text{N.B.: } t \ge 0) \]
\[ C_1(2) = \frac{13 \cdot 2}{4 + 4} = \frac{26}{8} = 3{,}25 \text{ mg/l} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Volgens een tweede model wordt de concentratie van het medicijn in het bloed dat door de longen stroomt gegeven door de formule</p>
\[ C_2(t) = 4{,}5t \cdot \mathrm{e}^{-0{,}5t} \]
<p>met \(C_2\) in milligram per liter en \(t\) zoals hierboven.</p>
<p>De grafiek van deze functie ziet u in figuur 2.</p>
<figure class="tfig"><svg viewBox="0 0 520 210" role="img" aria-label="grafiek van C2: stijgt vanaf de oorsprong snel naar een top en daalt daarna naar bijna nul">
<defs><marker id="t3pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60" y1="175" x2="505" y2="175" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t3pijl2)"/>
<line x1="60" y1="175" x2="60" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t3pijl2)"/>
<text x="68" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">C</text>
<text x="492" y="165" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60.0 175.0 L61.4 166.2 L62.9 157.9 L64.3 150.0 L65.7 142.4 L67.2 135.3 L68.6 128.5 L70.0 122.1 L71.5 116.1 L72.9 110.3 L74.3 104.9 L75.8 99.8 L77.2 95.0 L78.6 90.5 L80.1 86.2 L81.5 82.2 L82.9 78.5 L84.4 75.0 L85.8 71.7 L87.2 68.7 L88.7 65.8 L90.1 63.2 L91.5 60.8 L93.0 58.5 L94.4 56.5 L95.8 54.6 L97.3 52.8 L98.7 51.3 L100.1 49.9 L101.6 48.6 L103.0 47.5 L104.4 46.5 L105.9 45.6 L107.3 44.8 L108.7 44.2 L110.2 43.7 L111.6 43.3 L113.0 43.0 L114.5 42.7 L115.9 42.6 L117.3 42.6 L118.8 42.6 L120.2 42.7 L121.6 42.9 L123.1 43.2 L124.5 43.5 L125.9 43.9 L127.4 44.4 L128.8 44.9 L130.2 45.5 L131.7 46.1 L133.1 46.7 L134.5 47.5 L136.0 48.2 L137.4 49.0 L138.8 49.8 L140.3 50.7 L141.7 51.6 L143.1 52.6 L144.6 53.5 L146.0 54.5 L147.4 55.5 L148.9 56.6 L150.3 57.6 L151.7 58.7 L153.2 59.8 L154.6 60.9 L156.0 62.1 L157.5 63.2 L158.9 64.4 L160.3 65.5 L161.8 66.7 L163.2 67.9 L164.6 69.1 L166.1 70.3 L167.5 71.5 L168.9 72.7 L170.4 73.9 L171.8 75.1 L173.2 76.3 L174.7 77.6 L176.1 78.8 L177.5 80.0 L179.0 81.2 L180.4 82.4 L181.8 83.6 L183.3 84.8 L184.7 86.0 L186.1 87.2 L187.6 88.4 L189.0 89.6 L190.4 90.8 L191.9 92.0 L193.3 93.2 L194.7 94.3 L196.2 95.5 L197.6 96.6 L199.0 97.8 L200.5 98.9 L201.9 100.0 L203.3 101.1 L204.8 102.2 L206.2 103.3 L207.6 104.4 L209.1 105.5 L210.5 106.5 L211.9 107.6 L213.4 108.6 L214.8 109.7 L216.2 110.7 L217.7 111.7 L219.1 112.7 L220.5 113.7 L222.0 114.7 L223.4 115.7 L224.8 116.6 L226.3 117.6 L227.7 118.5 L229.1 119.4 L230.6 120.3 L232.0 121.2 L233.4 122.1 L234.9 123.0 L236.3 123.9 L237.7 124.7 L239.2 125.6 L240.6 126.4 L242.0 127.2 L243.5 128.0 L244.9 128.8 L246.3 129.6 L247.8 130.4 L249.2 131.2 L250.6 131.9 L252.1 132.7 L253.5 133.4 L254.9 134.2 L256.4 134.9 L257.8 135.6 L259.2 136.3 L260.7 137.0 L262.1 137.6 L263.5 138.3 L265.0 138.9 L266.4 139.6 L267.8 140.2 L269.3 140.8 L270.7 141.5 L272.1 142.1 L273.6 142.7 L275.0 143.3 L276.4 143.8 L277.9 144.4 L279.3 145.0 L280.7 145.5 L282.2 146.0 L283.6 146.6 L285.0 147.1 L286.5 147.6 L287.9 148.1 L289.3 148.6 L290.8 149.1 L292.2 149.6 L293.6 150.1 L295.1 150.5 L296.5 151.0 L297.9 151.4 L299.4 151.9 L300.8 152.3 L302.2 152.8 L303.7 153.2 L305.1 153.6 L306.5 154.0 L308.0 154.4 L309.4 154.8 L310.8 155.2 L312.3 155.6 L313.7 155.9 L315.1 156.3 L316.6 156.7 L318.0 157.0 L319.4 157.4 L320.9 157.7 L322.3 158.0 L323.7 158.4 L325.2 158.7 L326.6 159.0 L328.0 159.3 L329.5 159.6 L330.9 159.9 L332.3 160.2 L333.8 160.5 L335.2 160.8 L336.6 161.1 L338.1 161.3 L339.5 161.6 L340.9 161.9 L342.4 162.1 L343.8 162.4 L345.2 162.6 L346.7 162.9 L348.1 163.1 L349.5 163.3 L351.0 163.6 L352.4 163.8 L353.8 164.0 L355.3 164.2 L356.7 164.5 L358.1 164.7 L359.6 164.9 L361.0 165.1 L362.4 165.3 L363.9 165.5 L365.3 165.7 L366.7 165.9 L368.2 166.0 L369.6 166.2 L371.0 166.4 L372.5 166.6 L373.9 166.7 L375.3 166.9 L376.8 167.1 L378.2 167.2 L379.6 167.4 L381.1 167.5 L382.5 167.7 L383.9 167.8 L385.4 168.0 L386.8 168.1 L388.2 168.3 L389.7 168.4 L391.1 168.5 L392.5 168.7 L394.0 168.8 L395.4 168.9 L396.8 169.1 L398.3 169.2 L399.7 169.3 L401.1 169.4 L402.6 169.5 L404.0 169.6 L405.4 169.8 L406.9 169.9 L408.3 170.0 L409.7 170.1 L411.2 170.2 L412.6 170.3 L414.0 170.4 L415.5 170.5 L416.9 170.6 L418.3 170.7 L419.8 170.7 L421.2 170.8 L422.6 170.9 L424.1 171.0 L425.5 171.1 L426.9 171.2 L428.4 171.3 L429.8 171.3 L431.2 171.4 L432.7 171.5 L434.1 171.6 L435.5 171.6 L437.0 171.7 L438.4 171.8 L439.8 171.8 L441.3 171.9 L442.7 172.0 L444.1 172.0 L445.6 172.1 L447.0 172.2 L448.4 172.2 L449.9 172.3 L451.3 172.3 L452.7 172.4 L454.2 172.4 L455.6 172.5 L457.0 172.5 L458.5 172.6 L459.9 172.7 L461.3 172.7 L462.8 172.8 L464.2 172.8 L465.6 172.8 L467.1 172.9 L468.5 172.9 L469.9 173.0 L471.4 173.0 L472.8 173.1 L474.2 173.1 L475.7 173.1 L477.1 173.2 L478.5 173.2 L480.0 173.3 L481.4 173.3 L482.8 173.3 L484.3 173.4 L485.7 173.4 L487.1 173.4 L488.6 173.5 L490.0 173.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
</svg>
<figcaption>figuur 2</figcaption></figure>`,
          tekst: String.raw`<p>Bereken het relatieve verschil tussen de concentraties volgens deze twee formules op \(t = 3\). Geef uw antwoord als een percentage van de concentratie volgens de eerste formule.</p>`,
          uitwerking: String.raw`\[ C_1(3) = \frac{13 \cdot 3}{9 + 4} = 3; \quad C_2(3) = 4{,}5 \cdot 3\mathrm{e}^{-1{,}5} = 3{,}0123 \]
\[ \frac{C_2(3) - C_1(3)}{C_1(3)} \times 100\% = \frac{0{,}0123}{3} \times 100\% = 0{,}41\% \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Volgens de tweede formule is de concentratie van het medicijn maximaal op \(t = 2\).</p>`,
          tekst: String.raw`<p>Toon met behulp van de afgeleide aan dat dit inderdaad het geval is.</p>`,
          uitwerking: String.raw`\[ C_2'(t) = 4{,}5\mathrm{e}^{-0{,}5t} + 4{,}5t \cdot \left(-0{,}5\mathrm{e}^{-0{,}5t}\right) \]
\[ C_2'(2) = 4{,}5 \cdot \mathrm{e}^{-1} + 4{,}5 \cdot 2 \cdot \left(-0{,}5\mathrm{e}^{-1}\right) = 4{,}5\mathrm{e}^{-1} - 4{,}5\mathrm{e}^{-1} = 0 \]`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Hoge nood',
      intro: String.raw`<p>Als je de toiletten wilt gebruiken op een groot treinstation in Nederland, moet je 70 cent betalen. Daarvoor kun je een waardebon krijgen, waarmee je 50 cent korting krijgt bij een aankoop in één van de stationswinkels. Deze waardebonnen zijn geldig tot drie maanden na je bezoek aan de toiletten. Veel mensen vergeten om deze waardebonnen mee te nemen, deze waardebonnen laten we in deze vraag buiten beschouwing.</p>
<p>Uit een statistisch onderzoek is gebleken dat 60% van de waardebonnen die wel meegenomen zijn, niet binnen drie maanden worden gebruikt.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat bij een steekproef van 10 meegenomen waardebonnen, meer dan 7 van deze 10 waardebonnen niet binnen drie maanden gebruikt worden. Geef het antwoord afgerond op 4 decimalen.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(X > 7) &= P(X = 8) + P(X = 9) + P(X = 10) \\
&= \binom{10}{8} \cdot 0{,}6^8 \cdot 0{,}4^2 + 10 \cdot 0{,}6^9 \cdot 0{,}4 + 0{,}6^{10} = 0{,}1673
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>In de afgelopen tijd heeft Bram regelmatig gebruik gemaakt van de toiletten op één van de grote treinstations in Nederland. Hij heeft zodoende een aantal waardebonnen verzameld, die hij thuis in de keukenlade bewaart. Op een dag pakt hij, zonder op de datum te letten, zes van deze waardebonnen uit zijn keukenlade en stopt ze in zijn zak. Drie van deze waardebonnen zijn nog geldig, de andere drie zijn niet meer geldig. Bij het betalen bij een stationswinkel pakt hij een willekeurige waardebon uit zijn zak. Indien nodig herhaalt hij dit totdat hij een geldige waardebon heeft.</p>
<p>Het aantal waardebonnen dat hij uit zijn zak haalt is een toevalsvariabele \(X\).</p>`,
          tekst: String.raw`<p>Toon aan dat \(P(X = 2) = 0{,}30\) en \(P(X = 3) = 0{,}15\).</p>`,
          uitwerking: String.raw`<p>Code: G = geldig; N = niet geldig</p>
\[ P(X = 2) = P(NG) = \frac{3}{6} \cdot \frac{3}{5} = \frac{3}{10}; \quad P(X = 3) = P(NNG) = \frac{3}{6} \cdot \frac{2}{5} \cdot \frac{3}{4} = \frac{3}{20} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Noteer de complete kansverdeling van \(X\).</p>`,
          uitwerking: String.raw`\[ P(X = 1) = P(G) = \frac{3}{6} = 0{,}50; \quad P(X = 2) = 0{,}30; \quad P(X = 3) = 0{,}15 \]
\[ P(X = 4) = P(NNNG) = \frac{3}{6} \cdot \frac{2}{5} \cdot \frac{1}{4} \cdot \frac{3}{3} = \frac{1}{20} \quad \bigl(= 1 - (0{,}50 + 0{,}30 + 0{,}15)\bigr) \]
<table class="ttab"><thead><tr><th>\(x\)</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>\(P(X = x)\)</td><td>0,50</td><td>0,30</td><td>0,15</td><td>0,05</td></tr></tbody></table>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken \(E(X)\).</p>`,
          uitwerking: String.raw`\[ E(X) = 1 \cdot 0{,}50 + 2 \cdot 0{,}30 + 3 \cdot 0{,}15 + 4 \cdot 0{,}05 = 1{,}75 \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Twee groeimodellen',
      intro: String.raw`<p>Een speelgoedfabriek brengt een nieuw speeltje op de markt. In het eerste jaar dat dit speeltje te koop is, neemt het aantal verkochte speeltjes toe met 1% per week.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Met hoeveel procent neemt het aantal speeltjes dat per week verkocht wordt toe in een jaar? (1 jaar = 52 weken)</p>`,
          uitwerking: String.raw`\[ 1{,}01^{52} = 1{,}6777 \Rightarrow 67{,}77\% \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>In de eerste week worden 10 000 speeltjes verkocht. Dit betekent dat het aantal speeltjes dat in week \(n\) van het eerste jaar verkocht wordt gegeven wordt door \(S(n) = 10\,000 \cdot 1{,}01^{n-1}\).</p>`,
          tekst: String.raw`<p>Bereken het totale aantal speeltjes dat volgens deze formule in het eerste jaar verkocht wordt.</p>`,
          uitwerking: String.raw`<p>De aantallen verkochte speeltjes per week vormen een meetkundige rij met \(r = 1{,}01\).</p>
\[ S(1) = 10\,000 \cdot 1{,}01^0 = 10\,000; \quad S(53) = 10\,000 \cdot 1{,}01^{52} = 16\,776{,}89 \]
\[ \text{Som} = \frac{S(53) - S(1)}{1{,}01 - 1} = \frac{16\,776{,}89 - 10\,000}{0{,}01} = 677\,689 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Op den duur zal het aantal speeltjes dat volgens bovenstaande formule per week verkocht wordt boven iedere grens uitstijgen. Daarom bekijken we een andere formule om het aantal verkochte speeltjes per week te voorspellen. Deze formule wordt gegeven door</p>
\[ S(t) = \frac{100\,000}{2 + 8\mathrm{e}^{-0{,}014t}} \]
<p>In deze formule is \(t\) de tijd in weken met \(t = 0\) in de week waarin het nieuwe speeltje op de markt gebracht wordt.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch op welk tijdstip de speelgoedfabrikant volgens deze tweede formule 25 000 speeltjes per week verkoopt.</p>`,
          uitwerking: String.raw`\[ \frac{100\,000}{2 + 8\mathrm{e}^{-0{,}014t}} = 25\,000 \Leftrightarrow 2 + 8\mathrm{e}^{-0{,}014t} = 4 \Leftrightarrow \mathrm{e}^{-0{,}014t} = 0{,}25 \Leftrightarrow -0{,}014t = \ln(0{,}25) \]
\[ t = \frac{\ln(0{,}25)}{-0{,}014} = 99{,}0 \text{ weken} \]`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Hoeveel speeltjes zullen er volgens de tweede formule op den duur per week verkocht worden?</p>`,
          uitwerking: String.raw`<p>Op den duur wordt de term \(\mathrm{e}^{-0{,}014t}\) (vrijwel) 0, dus</p>
\[ S(t) \to \frac{100\,000}{2 + 0} = 50\,000 \quad (t \to \infty) \]`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Tentamens beoordelen',
      intro: String.raw`<p>Bij de University of Sciencetown worden de tentamenbeoordelingen vastgesteld op basis van de scores voor het tentamen. Eerst worden het gemiddelde en de standaardafwijking bepaald van de scores van alle deelnemers. Daarna wordt de grens voor zakken of slagen bepaald op één standaarddeviatie onder de gemiddelde score. Deelnemers met een score die meer dan twee keer de standaardafwijking boven het gemiddelde ligt, krijgen de beoordeling Excellent. Kandidaten met een score die tussen één en twee keer de standaardafwijking boven het gemiddelde ligt, krijgen de beoordeling Goed.</p>
<p>3000 studenten nemen deel aan een tentamen van de University of Sciencetown. We nemen aan dat hun scores normaal verdeeld zijn.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Hoeveel van deze studenten krijgen volgens de vuistregels de beoordeling Goed?</p>`,
          uitwerking: String.raw`<p>Volgens de vuistregels ligt 68% van de scores tussen de grenzen \(\mu - \sigma\) en \(\mu + \sigma\). De symmetrie van de normale verdeling geeft dan:</p>
\[ (100\% - 68\%) \cdot \tfrac{1}{2} = 16\% \text{ is groter dan } \mu + \sigma \]
<p>Volgens de vuistregels ligt 95% van de scores tussen de grenzen \(\mu - 2\sigma\) en \(\mu + 2\sigma\). De symmetrie van de normale verdeling geeft dan:</p>
\[ (100\% - 95\%) \cdot \tfrac{1}{2} = 2{,}5\% \text{ is groter dan } \mu + 2\sigma \]
<p>\(16\% - 2{,}5\% = 13{,}5\%\) van de scores is "Goed"; \(13{,}5\% \times 3000 = 405\).</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Omdat het percentage kandidaten dat zakt bij deze manier van beoordelen altijd ongeveer gelijk zal zijn, moet de kwaliteit van de tentamens volgens andere criteria gecontroleerd worden. Een van die criteria is het gemiddelde van de scores. In de vorige jaren waren de scores normaal verdeeld met een gemiddelde van 550 punten en een standaardafwijking van 90 punten.</p>
<p>Voor dit jaar nemen we aan dat de scores nog steeds normaal verdeeld zijn met een standaardafwijking van 90 punten. Om te toetsen of het gemiddelde nog steeds hetzelfde is, worden de resultaten van 100 willekeurig geselecteerde deelnemers onderzocht. Bij deze toetsingsprocedure nemen we als significantieniveau \(\alpha = 5\%\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0: \mu = 550; \quad H_1: \mu \ne 550 \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>De gemiddelde score van de 100 deelnemers uit de steekproef is 567 punten. Dit geeft een overschrijdingskans van 0,029.</p>`,
          tekst: String.raw`<p>Bepaal de parameters van de toetsingsgrootheid die gebruikt is om deze overschrijdingskans te berekenen.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\) is normaal verdeeld met \(\mu_T = 550\) en \(\sigma_T = \dfrac{90}{\sqrt{100}} = 9\).</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure bij deze steekproefuitkomst? Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`\[ 0{,}029 > \tfrac{1}{2}\alpha = 0{,}025 \]
<p>De nulhypothese wordt niet verworpen. Er is niet genoeg reden om aan te nemen dat de gemiddelde score niet gelijk is aan 550.</p>`,
        },
      ],
    },
  ],
};
