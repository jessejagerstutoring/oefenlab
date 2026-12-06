/* Voorbeeldtentamen Wiskunde A, 21 april 2022. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T11 = {
  nr: 11,
  datum: '21 april 2022',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 17, 2: 13, 3: 16, 4: 12, 5: 14, 6: 9 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = 2x^4 - 8x^3 + 9x^2 + 5x - 7\).<br>De lijn \(\ell\) wordt gegeven door de vergelijking \(y = 5x + 4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\) waarvoor geldt dat de raaklijn aan de grafiek van \(f\) in het punt \((a, f(a))\) evenwijdig loopt aan lijn \(\ell\).</p>`,
          uitwerking: String.raw`<p>\(f(x) = 2x^4 - 8x^3 + 9x^2 + 5x - 7\) geeft \(f'(x) = 8x^3 - 24x^2 + 18x + 5\).</p>
<p>De raaklijn is evenwijdig aan \(\ell\) als de helling gelijk is aan 5. Op te lossen is dus</p>
\[ \begin{aligned}
8a^3 - 24a^2 + 18a + 5 = 5 &\Leftrightarrow 8a^3 - 24a^2 + 18a = 0 \\
&\Leftrightarrow a(8a^2 - 24a + 18) = 0 \Leftrightarrow a = 0 \vee 8a^2 - 24a + 18 = 0
\end{aligned} \]
\[ 8a^2 - 24a + 18 = 0 \Leftrightarrow a = \frac{24 \pm \sqrt{576 - 576}}{16} = \frac{24}{16} = \frac{3}{2} \]
<p class="alt">Kan ook:</p>
\[ 8a^2 - 24a + 18 = 0 \Leftrightarrow 4a^2 - 12a + 9 = 0 \Leftrightarrow (2a - 3)^2 = 0 \Leftrightarrow a = \tfrac{3}{2} \]
<p>De oplossingen zijn dus \(a = 0\) en \(a = \tfrac{3}{2}\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = 3\sqrt{4x^2 - 7}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde(n) van \(x\) waarvoor geldt dat de helling van de grafiek van \(g\) in het punt \((x, g(x))\) gelijk is aan 8.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{3 \cdot 4 \cdot 2x}{2\sqrt{4x^2 - 7}} = \frac{12x}{\sqrt{4x^2 - 7}} \]
\[ g'(x) = 8 \Leftrightarrow \frac{12x}{\sqrt{4x^2 - 7}} = 8 \Leftrightarrow 12x = 8\sqrt{4x^2 - 7} \Leftrightarrow \tfrac{3}{2}x = \sqrt{4x^2 - 7} \]
<p>Kwadrateren geeft \(\tfrac{9}{4}x^2 = 4x^2 - 7 \Leftrightarrow -\tfrac{7}{4}x^2 = -7 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2 \vee x = -2\).</p>
\[ g'(2) = \frac{12 \cdot 2}{\sqrt{9}} = \frac{24}{3} = 8; \quad g'(-2) = \frac{12 \cdot -2}{\sqrt{9}} = -8 \]
<p>Alleen \(x = 2\) voldoet.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaat van het snijpunt van de grafieken van \(h(x) = 3 \cdot 2^x\) en \(k(x) = \tfrac{1}{3} \cdot 4^x\).<br>Geef een benadering van het antwoord afgerond op 4 cijfers achter de komma.</p>`,
          uitwerking: String.raw`\[ 3 \cdot 2^x = \tfrac{1}{3} \cdot 4^x \Leftrightarrow 3 \cdot 3 = \frac{4^x}{2^x} \Leftrightarrow \left(\frac{4}{2}\right)^x = 9 \Leftrightarrow 2^x = 9 \]
<p>Kan ook omgewerkt worden naar \(\left(\tfrac{1}{2}\right)^x = \tfrac{1}{9}\).</p>
<p>Dit geeft \(x = {}^{2}\!\log(9) \approx 3{,}1699\) \(\left(\text{of } x = {}^{\frac{1}{2}}\!\log\left(\tfrac{1}{9}\right)\right)\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Alcoholcontrole',
      intro: String.raw`<p>Een proefpersoon drinkt in een zeer korte tijd een aantal glazen sterke drank. Vervolgens wordt het alcoholgehalte gemeten in de lucht die hij uitademt. Dit alcoholgehalte neemt direct na het drinken van de sterke drank snel toe, maar neemt na enige tijd weer af. Het verband tussen het alcoholgehalte en de tijd wordt bij benadering gegeven door de formule</p>
\[ A = \frac{4510\,t}{2t^2 + 5} \]
<p>In deze formule is \(A\) het alcoholgehalte in de uitgeademde lucht, gemeten in microgram per liter (\(\mu\text{g}/\text{l}\), door de politie meestal verbasterd tot ugl) en is \(t\) de tijd in uren, met \(t = 0\) op het moment dat de proefpersoon de sterke drank drinkt.</p>
<p>In de figuur hieronder ziet u de grafiek die het verband tussen \(A\) en \(t\) weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 520 280" role="img" aria-label="grafiek van A tegen t: begint in de oorsprong, stijgt snel tot een top kort na t = 1,5 en daalt daarna langzaam">
<defs><marker id="t11pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60" y1="250" x2="510" y2="250" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t11pijl)"/>
<line x1="60" y1="250" x2="60" y2="18" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t11pijl)"/>
<text x="68" y="28" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">A</text>
<text x="502" y="240" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M60.0 250.0 L61.6 238.2 L63.1 226.4 L64.7 214.8 L66.2 203.4 L67.8 192.2 L69.3 181.4 L70.9 171.0 L72.4 161.0 L74.0 151.4 L75.6 142.4 L77.1 133.8 L78.7 125.8 L80.2 118.3 L81.8 111.4 L83.3 105.0 L84.9 99.2 L86.4 93.9 L88.0 89.1 L89.6 84.7 L91.1 80.9 L92.7 77.5 L94.2 74.5 L95.8 71.9 L97.3 69.7 L98.9 67.9 L100.4 66.3 L102.0 65.1 L103.6 64.2 L105.1 63.5 L106.7 63.1 L108.2 62.8 L109.8 62.8 L111.3 63.0 L112.9 63.3 L114.4 63.8 L116.0 64.4 L117.6 65.1 L119.1 65.9 L120.7 66.9 L122.2 67.9 L123.8 69.0 L125.3 70.1 L126.9 71.3 L128.4 72.6 L130.0 73.9 L131.6 75.2 L133.1 76.6 L134.7 78.0 L136.2 79.4 L137.8 80.9 L139.3 82.3 L140.9 83.8 L142.4 85.3 L144.0 86.7 L145.6 88.2 L147.1 89.7 L148.7 91.2 L150.2 92.7 L151.8 94.1 L153.3 95.6 L154.9 97.0 L156.4 98.5 L158.0 99.9 L159.6 101.3 L161.1 102.7 L162.7 104.1 L164.2 105.5 L165.8 106.9 L167.3 108.2 L168.9 109.5 L170.4 110.9 L172.0 112.2 L173.6 113.4 L175.1 114.7 L176.7 116.0 L178.2 117.2 L179.8 118.4 L181.3 119.6 L182.9 120.8 L184.4 122.0 L186.0 123.2 L187.6 124.3 L189.1 125.4 L190.7 126.6 L192.2 127.7 L193.8 128.7 L195.3 129.8 L196.9 130.9 L198.4 131.9 L200.0 132.9 L201.6 133.9 L203.1 134.9 L204.7 135.9 L206.2 136.9 L207.8 137.8 L209.3 138.8 L210.9 139.7 L212.4 140.6 L214.0 141.5 L215.6 142.4 L217.1 143.2 L218.7 144.1 L220.2 145.0 L221.8 145.8 L223.3 146.6 L224.9 147.4 L226.4 148.2 L228.0 149.0 L229.6 149.8 L231.1 150.6 L232.7 151.4 L234.2 152.1 L235.8 152.8 L237.3 153.6 L238.9 154.3 L240.4 155.0 L242.0 155.7 L243.6 156.4 L245.1 157.1 L246.7 157.8 L248.2 158.4 L249.8 159.1 L251.3 159.7 L252.9 160.4 L254.4 161.0 L256.0 161.6 L257.6 162.2 L259.1 162.8 L260.7 163.4 L262.2 164.0 L263.8 164.6 L265.3 165.2 L266.9 165.7 L268.4 166.3 L270.0 166.9 L271.6 167.4 L273.1 168.0 L274.7 168.5 L276.2 169.0 L277.8 169.5 L279.3 170.1 L280.9 170.6 L282.4 171.1 L284.0 171.6 L285.6 172.1 L287.1 172.5 L288.7 173.0 L290.2 173.5 L291.8 174.0 L293.3 174.4 L294.9 174.9 L296.4 175.3 L298.0 175.8 L299.6 176.2 L301.1 176.7 L302.7 177.1 L304.2 177.5 L305.8 178.0 L307.3 178.4 L308.9 178.8 L310.4 179.2 L312.0 179.6 L313.6 180.0 L315.1 180.4 L316.7 180.8 L318.2 181.2 L319.8 181.6 L321.3 181.9 L322.9 182.3 L324.4 182.7 L326.0 183.1 L327.6 183.4 L329.1 183.8 L330.7 184.1 L332.2 184.5 L333.8 184.8 L335.3 185.2 L336.9 185.5 L338.4 185.9 L340.0 186.2 L341.6 186.5 L343.1 186.9 L344.7 187.2 L346.2 187.5 L347.8 187.8 L349.3 188.1 L350.9 188.5 L352.4 188.8 L354.0 189.1 L355.6 189.4 L357.1 189.7 L358.7 190.0 L360.2 190.3 L361.8 190.6 L363.3 190.8 L364.9 191.1 L366.4 191.4 L368.0 191.7 L369.6 192.0 L371.1 192.2 L372.7 192.5 L374.2 192.8 L375.8 193.1 L377.3 193.3 L378.9 193.6 L380.4 193.9 L382.0 194.1 L383.6 194.4 L385.1 194.6 L386.7 194.9 L388.2 195.1 L389.8 195.4 L391.3 195.6 L392.9 195.9 L394.4 196.1 L396.0 196.3 L397.6 196.6 L399.1 196.8 L400.7 197.0 L402.2 197.3 L403.8 197.5 L405.3 197.7 L406.9 198.0 L408.4 198.2 L410.0 198.4 L411.6 198.6 L413.1 198.8 L414.7 199.1 L416.2 199.3 L417.8 199.5 L419.3 199.7 L420.9 199.9 L422.4 200.1 L424.0 200.3 L425.6 200.5 L427.1 200.7 L428.7 200.9 L430.2 201.1 L431.8 201.3 L433.3 201.5 L434.9 201.7 L436.4 201.9 L438.0 202.1 L439.6 202.3 L441.1 202.5 L442.7 202.7 L444.2 202.8 L445.8 203.0 L447.3 203.2 L448.9 203.4 L450.4 203.6 L452.0 203.7 L453.6 203.9 L455.1 204.1 L456.7 204.3 L458.2 204.4 L459.8 204.6 L461.3 204.8 L462.9 205.0 L464.4 205.1 L466.0 205.3 L467.6 205.5 L469.1 205.6 L470.7 205.8 L472.2 206.0 L473.8 206.1 L475.3 206.3 L476.9 206.4 L478.4 206.6 L480.0 206.7" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch met hoeveel procent het alcoholgehalte volgens bovenstaande formule toeneemt tussen \(t = \tfrac{1}{2}\) en \(t = 1\).<br>Geef het antwoord afgerond op hele procenten.</p>`,
          uitwerking: String.raw`<p>\(t = \tfrac{1}{2}\) geeft \(A = \dfrac{4510 \cdot \frac{1}{2}}{2 \cdot \frac{1}{4} + 5} = \dfrac{2255}{5{,}5} = 410\); \(t = 1\) geeft \(A = \dfrac{4510}{2 + 5} \approx 644{,}29\).</p>
<p>De toename is dus \(644{,}29 - 410 = 234{,}29\).</p>
<p>Dat is een toename van \(\dfrac{234{,}29}{410} \times 100\% \approx 57\%\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>In Nederland mag een persoon niet aan het verkeer deelnemen als het alcoholgehalte in de uitgeademde lucht hoger is dan 220 microgram per liter.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch het eerste tijdstip na \(t = 1\) waarop de proefpersoon volgens bovenstaande formule weer aan het verkeer mag deelnemen.</p>`,
          uitwerking: String.raw`\[ A = 220 \Leftrightarrow \frac{4510t}{2t^2 + 5} = 220 \Leftrightarrow \frac{4510t}{220} = 2t^2 + 5 \Leftrightarrow 20{,}5t = 2t^2 + 5 \Leftrightarrow 2t^2 - 20{,}5t + 5 = 0 \]
\[ \Leftrightarrow t = \frac{20{,}5 \pm \sqrt{20{,}5^2 - 4 \cdot 2 \cdot 5}}{4} = \frac{20{,}5 \pm \sqrt{380{,}25}}{4} = \frac{20{,}5 \pm 19{,}5}{4} \]
<p>Dit geeft \(t = \tfrac{1}{4}\) of \(t = 10\). De enige oplossing met \(t > 1\) is \(t = \dfrac{20{,}5 + 19{,}5}{4} = \dfrac{40}{4} = 10\).</p>
<p>Na \(t = 10\) is het alcoholgehalte niet meer hoger dan 220 microgram per liter, dus de proefpersoon mag op \(t = 10\) (10 uur na het drinken) weer aan het verkeer deelnemen.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop het alcoholgehalte in de uitgeademde lucht volgens bovenstaande formule maximaal is.<br>Geef het antwoord in minuten nauwkeurig.</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}A}{\text{d}t} = \frac{4510(2t^2 + 5) - 4510t \cdot 4t}{(2t^2 + 5)^2} \]
\[ \frac{\text{d}A}{\text{d}t} = 0 \Leftrightarrow 4510(2t^2 + 5 - 4t^2) = 0 \Leftrightarrow 5 - 2t^2 = 0 \Leftrightarrow t^2 = \frac{5}{2} \Rightarrow t = \sqrt{\frac{5}{2}} \]
<p>(\(t = -\sqrt{\tfrac{5}{2}}\) valt af, want \(t \ge 0\).)</p>
<p>\(\sqrt{\tfrac{5}{2}} \approx 1{,}5811\), dat is 1 uur en \(0{,}5811 \times 60 \approx 35\) minuten, ofwel 95 minuten.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Dominostenen',
      intro: String.raw`<p>Domino is een spel dat met speciale dominostenen wordt gespeeld. Deze stenen zijn vaak gemaakt van plastic of hout. De stenen zijn langwerpig van vorm en verdeeld in twee vierkante helften, ieder gemerkt met ogen. In de standaarddomino-uitvoering hebben de helften nul tot en met zes ogen. (bron: Wikipedia).</p>
<p>In de standaarduitvoering bestaat een set uit 28 dominostenen, zoals weergegeven in de figuur hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 532 282" role="img" aria-label="de 28 stenen van een standaard dominospel in een driehoek: rij 1 van 6-0 tot en met 0-0, rij 2 van 6-1 tot en met 1-1, enzovoort tot rij 7 met alleen 6-6">
<rect x="20" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="15" x2="50" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="27.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="34.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="27.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="34.5" r="2.8" fill="#4b4f63"/>
<rect x="92" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="15" x2="122" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="34.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="34.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="27.0" r="2.8" fill="#4b4f63"/>
<rect x="164" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="194" y1="15" x2="194" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="171.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="171.5" cy="34.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="34.5" r="2.8" fill="#4b4f63"/>
<rect x="236" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="266" y1="15" x2="266" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="243.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="251.0" cy="27.0" r="2.8" fill="#4b4f63"/><circle cx="258.5" cy="34.5" r="2.8" fill="#4b4f63"/>
<rect x="308" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="338" y1="15" x2="338" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="315.5" cy="19.5" r="2.8" fill="#4b4f63"/><circle cx="330.5" cy="34.5" r="2.8" fill="#4b4f63"/>
<rect x="380" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="410" y1="15" x2="410" y2="39" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="395.0" cy="27.0" r="2.8" fill="#4b4f63"/>
<rect x="452" y="12" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="482" y1="15" x2="482" y2="39" stroke="#9aa0b4" stroke-width="1.5"/>
<rect x="20" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="53" x2="50" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="65.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="65.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="65.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="92" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="53" x2="122" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="65.0" r="2.8" fill="#4b4f63"/><circle cx="137.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="164" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="194" y1="53" x2="194" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="171.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="171.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="209.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="236" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="266" y1="53" x2="266" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="243.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="251.0" cy="65.0" r="2.8" fill="#4b4f63"/><circle cx="258.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="281.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="308" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="338" y1="53" x2="338" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="315.5" cy="57.5" r="2.8" fill="#4b4f63"/><circle cx="330.5" cy="72.5" r="2.8" fill="#4b4f63"/><circle cx="353.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="380" y="50" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="410" y1="53" x2="410" y2="77" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="395.0" cy="65.0" r="2.8" fill="#4b4f63"/><circle cx="425.0" cy="65.0" r="2.8" fill="#4b4f63"/>
<rect x="20" y="88" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="91" x2="50" y2="115" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="103.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="103.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="110.5" r="2.8" fill="#4b4f63"/>
<rect x="92" y="88" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="91" x2="122" y2="115" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="103.0" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="110.5" r="2.8" fill="#4b4f63"/>
<rect x="164" y="88" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="194" y1="91" x2="194" y2="115" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="171.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="171.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="201.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="216.5" cy="110.5" r="2.8" fill="#4b4f63"/>
<rect x="236" y="88" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="266" y1="91" x2="266" y2="115" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="243.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="251.0" cy="103.0" r="2.8" fill="#4b4f63"/><circle cx="258.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="273.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="288.5" cy="110.5" r="2.8" fill="#4b4f63"/>
<rect x="308" y="88" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="338" y1="91" x2="338" y2="115" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="315.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="330.5" cy="110.5" r="2.8" fill="#4b4f63"/><circle cx="345.5" cy="95.5" r="2.8" fill="#4b4f63"/><circle cx="360.5" cy="110.5" r="2.8" fill="#4b4f63"/>
<rect x="20" y="126" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="129" x2="50" y2="153" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="65.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="148.5" r="2.8" fill="#4b4f63"/>
<rect x="92" y="126" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="129" x2="122" y2="153" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="137.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="148.5" r="2.8" fill="#4b4f63"/>
<rect x="164" y="126" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="194" y1="129" x2="194" y2="153" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="171.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="171.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="201.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="209.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="216.5" cy="148.5" r="2.8" fill="#4b4f63"/>
<rect x="236" y="126" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="266" y1="129" x2="266" y2="153" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="243.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="251.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="258.5" cy="148.5" r="2.8" fill="#4b4f63"/><circle cx="273.5" cy="133.5" r="2.8" fill="#4b4f63"/><circle cx="281.0" cy="141.0" r="2.8" fill="#4b4f63"/><circle cx="288.5" cy="148.5" r="2.8" fill="#4b4f63"/>
<rect x="20" y="164" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="167" x2="50" y2="191" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="179.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="179.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="186.5" r="2.8" fill="#4b4f63"/>
<rect x="92" y="164" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="167" x2="122" y2="191" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="179.0" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="186.5" r="2.8" fill="#4b4f63"/>
<rect x="164" y="164" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="194" y1="167" x2="194" y2="191" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="171.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="171.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="186.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="201.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="216.5" cy="171.5" r="2.8" fill="#4b4f63"/><circle cx="201.5" cy="186.5" r="2.8" fill="#4b4f63"/><circle cx="216.5" cy="186.5" r="2.8" fill="#4b4f63"/>
<rect x="20" y="202" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="205" x2="50" y2="229" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="217.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="217.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="65.0" cy="217.0" r="2.8" fill="#4b4f63"/>
<rect x="92" y="202" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="122" y1="205" x2="122" y2="229" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="99.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="99.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="114.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="107.0" cy="217.0" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="209.5" r="2.8" fill="#4b4f63"/><circle cx="129.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="144.5" cy="224.5" r="2.8" fill="#4b4f63"/><circle cx="137.0" cy="217.0" r="2.8" fill="#4b4f63"/>
<rect x="20" y="240" width="60" height="30" rx="4" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="50" y1="243" x2="50" y2="267" stroke="#9aa0b4" stroke-width="1.5"/><circle cx="27.5" cy="247.5" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="255.0" r="2.8" fill="#4b4f63"/><circle cx="27.5" cy="262.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="247.5" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="255.0" r="2.8" fill="#4b4f63"/><circle cx="42.5" cy="262.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="247.5" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="255.0" r="2.8" fill="#4b4f63"/><circle cx="57.5" cy="262.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="247.5" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="255.0" r="2.8" fill="#4b4f63"/><circle cx="72.5" cy="262.5" r="2.8" fill="#4b4f63"/>
</svg></figure>
<p>Je ziet in de figuur dat er 7 dubbele dominostenen zijn, dat zijn stenen met hetzelfde aantal ogen op beide helften (6-6, 5-5, 4-4, 3-3, 2-2, 1-1 en 0-0).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Twee spelers, Yassine en Zaher spelen met een set standaard dominostenen. Bij de start van het spel liggen de stenen met de ogen naar beneden op tafel. Vervolgens pakken beide spelers willekeurig 7 dominostenen.<br>Wie er mag beginnen, wordt als volgt bepaald:</p>
<ol>
<li>Als beide spelers een dubbele steen hebben, begint degene met het hoogste aantal ogen op de dubbele steen (5-5 gaat daarbij dus voor 3-3).</li>
<li>Als slechts één van beide spelers een dubbele steen heeft, begint de speler met de dubbele steen.</li>
<li>Als geen van beide spelers een dubbele steen heeft, worden alle stenen weer teruggelegd op tafel en pakken beide spelers opnieuw blindelings 7 stenen.</li>
</ol>
<p>De kans dat geen van beide spelers een dubbele steen heeft is, afgerond op vier decimalen, gelijk aan \(0{,}0029\).</p>`,
          tekst: String.raw`<p>Toon dit aan met een berekening.</p>`,
          uitwerking: String.raw`<p>Bij de start van een spel worden er in totaal 14 van de 28 stenen gepakt. Dit kan op \(\binom{28}{14}\) manieren.</p>
<p>Geen van beide spelers heeft een dubbele steen als deze 14 stenen gepakt worden uit de 21 stenen met twee verschillende aantallen ogen. Dit kan op \(\binom{21}{14}\) manieren.</p>
<p>De kans dat geen van beide spelers een dubbele steen heeft, is dus</p>
\[ \frac{\binom{21}{14}}{\binom{28}{14}} \quad \left( = \frac{116\,280}{40\,116\,600} \right) \approx 0{,}0029 \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat Yassine direct met het eerste spel mag beginnen (dus zonder dat de spelers opnieuw stenen moeten pakken).</p>`,
          uitwerking: String.raw`<p>De kans dat er wel tenminste één dubbele steen gepakt wordt, is \(1 - 0{,}0029 = 0{,}9971\).</p>
<p>In dat geval hebben beide spelers evenveel kans om te mogen beginnen.</p>
<p>De kans dat Yassine het spel begint is dus \(0{,}9971 / 2 = 0{,}49855\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Naast de standaarduitvoering bestaan er ook versies met 0 t/m 9 ogen en met 0 t/m 18 ogen.</p>
<p>Net als de standaarduitvoering, bestaat een set uit alle combinaties van 0 t/m 9 respectievelijk 0 t/m 18 ogen en uit alle mogelijke dubbele stenen. Hieronder ziet u bijvoorbeeld de dominosteen met 18 en 17 ogen uit de versie met 0 t/m 18 ogen.</p>
<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="dominosteen met 18 ogen op de bovenste helft en 17 ogen op de onderste helft">
<g transform="translate(170,0)"><rect x="10" y="10" width="160" height="240" rx="8" fill="#ffffff" stroke="#4b4f63" stroke-width="1.5"/><line x1="14" y1="130" x2="166" y2="130" stroke="#4b4f63" stroke-width="1.5"/>
<circle cx="38" cy="30" r="10" fill="#4b4f63"/><circle cx="38" cy="56" r="10" fill="#4b4f63"/><circle cx="38" cy="82" r="10" fill="#4b4f63"/><circle cx="38" cy="108" r="10" fill="#4b4f63"/><circle cx="66" cy="30" r="10" fill="#4b4f63"/><circle cx="66" cy="56" r="10" fill="#4b4f63"/><circle cx="66" cy="82" r="10" fill="#4b4f63"/><circle cx="66" cy="108" r="10" fill="#4b4f63"/><circle cx="114" cy="30" r="10" fill="#4b4f63"/><circle cx="114" cy="56" r="10" fill="#4b4f63"/><circle cx="114" cy="82" r="10" fill="#4b4f63"/><circle cx="114" cy="108" r="10" fill="#4b4f63"/><circle cx="142" cy="30" r="10" fill="#4b4f63"/><circle cx="142" cy="56" r="10" fill="#4b4f63"/><circle cx="142" cy="82" r="10" fill="#4b4f63"/><circle cx="142" cy="108" r="10" fill="#4b4f63"/><circle cx="90" cy="43" r="10" fill="#4b4f63"/><circle cx="90" cy="95" r="10" fill="#4b4f63"/>
<circle cx="38" cy="152" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="38" cy="178" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="38" cy="204" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="38" cy="230" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="66" cy="152" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="66" cy="178" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="66" cy="204" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="66" cy="230" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="114" cy="152" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="114" cy="178" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="114" cy="204" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="114" cy="230" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="142" cy="152" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="142" cy="178" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="142" cy="204" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="142" cy="230" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/><circle cx="90" cy="191" r="10" fill="#9aa0b4" stroke="#4b4f63" stroke-width="1.5"/></g>
</svg></figure>`,
          tekst: String.raw`<p>Bereken het aantal dominostenen in een set van de versie met 0 t/m 18 ogen.</p>`,
          uitwerking: String.raw`<p>Er zijn 19 stenen met 18 ogen op één helft (18-0 t/m 18-18), daarnaast nog 18 stenen met 17 ogen als hoogste aantal (17-0 t/m 17-17), enzovoort.</p>
<p>Het totale aantal stenen is dus \(19 + 18 + 17 + 16 + \dots + 3 + 2 + 1\).</p>
<p>Dit is de som van 19 termen van een rekenkundige rij met \(u_e = 1\) en \(u_l = 19\), dus dit is gelijk aan</p>
\[ \tfrac{1}{2} \cdot 19 \cdot (19 + 1) = \tfrac{1}{2} \cdot 19 \cdot 20 = 19 \cdot 10 = 190 \]
<p class="alt">Kan ook:</p>
<p>Het aantal stenen met twee verschillende aantallen ogen is \(\binom{19}{2}\).</p>
<p>Er zijn verder 19 dubbele stenen.</p>
<p>In totaal zijn er dus \(\binom{19}{2} + 19 = 171 + 19 = 190\) stenen.</p>`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: String.raw`<p>We nemen nu een set dominostenen met 0 t/m 9 ogen.</p>`,
          tekst: String.raw`<p>Bereken het aantal dominostenen in deze set waarbij het totale aantal ogen (de som van de ogen op de beide helften) groter is dan 12.</p>`,
          uitwerking: String.raw`<ul>
<li>Er is één steen met in totaal 18 ogen (9 + 9).</li>
<li>Er is één steen met in totaal 17 ogen (9 + 8).</li>
<li>Er zijn twee stenen met in totaal 16 ogen (9 + 7 en 8 + 8).</li>
<li>Er zijn twee stenen met in totaal 15 ogen (9 + 6 en 8 + 7).</li>
<li>Er zijn drie stenen met in totaal 14 ogen (9 + 5, 8 + 6 en 7 + 7).</li>
<li>Er zijn drie stenen met in totaal 13 ogen (9 + 4, 8 + 5 en 6 + 7).</li>
</ul>
<p>In totaal zijn er dus \(1 + 1 + 2 + 2 + 3 + 3 = 12\) stenen met meer dan 12 ogen.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Het gewicht van de dominostenen',
      intro: String.raw`<p>Het gewicht van de houten dominostenen uit de Onimod fabriek is normaal verdeeld met een gemiddelde van \(5{,}4\) gram en een standaardafwijking van \(0{,}2\) gram.</p>
<p>Wim pakt aselect zeven stenen uit een dominospel met 28 stenen.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="normale kromme met verticale lijnen bij μ − 2σ, μ − σ, μ − ½σ, μ, μ + ½σ, μ + σ en μ + 2σ en de oppervlaktes van de stukken; het stuk van μ + ½σ tot μ + σ is gekleurd">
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
          tekst: String.raw`<p>Bereken met behulp van de figuur hierboven de kans dat elk van de zeven stenen die Wim pakt een gewicht heeft tussen \(5{,}3\) gram en \(5{,}8\) gram.</p>`,
          uitwerking: String.raw`\[ 5{,}3 = 5{,}4 - 0{,}1 = \mu - \tfrac{1}{2}\sigma; \quad 5{,}8 = 5{,}4 + 0{,}4 = \mu + 2\sigma \]
<p>De kans op een steen met een gewicht tussen deze grenzen is dus \(0{,}191 + 0{,}191 + 0{,}150 + 0{,}136 = 0{,}668\).</p>
<p>De kans dat alle 7 stenen een gewicht tussen deze grenzen hebben is zodoende \(0{,}668^7\).</p>
<p>Dit is afgerond gelijk aan \(0{,}05935\).</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Bij een kwaliteitscontrole van de machine die de dominostenen produceert, wordt getoetst of het gemiddelde gewicht van de stenen nog steeds \(5{,}4\) gram is. Hiervoor wordt het gewicht van 36 door deze machine geproduceerde stenen gemeten. In deze toetsingsprocedure wordt aangenomen dat de standaardafwijking van het gewicht van de dominostenen nog steeds \(0{,}2\) g is en neemt men een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 5{,}4\); \(H_1\colon \mu \ne 5{,}4\)</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Het gemiddelde gewicht van de 36 stenen is \(5{,}46\) g.<br>Dit geeft een overschrijdingskans van \(0{,}03593\).</p>`,
          tekst: String.raw`<p>Bereken de parameters \(\mu\) en \(\sigma\) van de toetsingsgrootheid die is gebruikt om deze overschrijdingskans te berekenen.</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid is het gemiddelde gewicht \(G\) van de stenen in de steekproef.</p>
\[ \mu_G = 5{,}4 \text{ g}; \quad \sigma_G = \frac{0{,}2}{\sqrt{36}} = \frac{0{,}2}{6} = \frac{1}{30} \approx 0{,}0333 \text{ g} \]`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure?<br>Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>Bij de alternatieve hypothese \(H_1\colon \mu \ne 5{,}4\) (tweezijdig toetsen) moet de overschrijdingskans \(0{,}03593\) vergeleken worden met \(\tfrac{1}{2}\alpha = 0{,}025\).</p>
<p>\(0{,}03593 > \tfrac{1}{2}\alpha\), dus \(H_0\) wordt niet verworpen.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Luchtdruk',
      intro: String.raw`<p>De luchtdruk neemt bij benadering exponentieel af met toenemende hoogte. De luchtdruk wordt gemeten in hectoPascal (hPa).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>Op een zeker moment wordt op een hoogte van 1 km een luchtdruk gemeten van 890 hPa en wordt op een hoogte van 5 km een luchtdruk gemeten van 542 hPa.</p>`,
          tekst: String.raw`<p>Bereken voor deze situatie algebraïsch de luchtdruk op 0 km hoogte.</p>`,
          uitwerking: String.raw`<p>Het verband tussen de luchtdruk \(P\) en de hoogte \(h\) (in km) wordt gegeven door een formule van de vorm \(P = b \cdot g^h\).</p>
<p>Uit de gegevens volgt: \(b \cdot g^1 = 890\) en \(b \cdot g^5 = 542\).</p>
\[ \frac{b \cdot g^5}{b \cdot g^1} = \frac{542}{890} \Leftrightarrow g^{5-1} = \frac{542}{890} \Leftrightarrow g^4 = \frac{542}{890} \Leftrightarrow g = \left(\frac{542}{890}\right)^{\frac{1}{4}} \approx 0{,}8834 \]
<p>Uit \(b \cdot g^1 = 890\) volgt \(b = \dfrac{890}{g}\).</p>
<p>De luchtdruk op hoogte nul is dus \(b = \dfrac{890}{0{,}8834} \approx 1007\) hPa.</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Naast de hoogte is ook de temperatuur van invloed op de luchtdruk.<br>In het vervolg van deze opgave nemen we aan dat de luchtdruk wordt gegeven door de formule</p>
\[ P = 1013 \cdot \mathrm{e}^{\frac{-0{,}034h}{t + 273{,}15}} \]
<p>In deze formule is \(P\) de luchtdruk in hPa, \(t\) de temperatuur van de lucht in graden Celsius (\(^{\circ}\text{C}\)) en \(h\) de hoogte in meters.<br>Op 1 km (= 1000 meter) hoogte is de temperatuur op een zeker moment \(0\ ^{\circ}\text{C}\).</p>`,
          tekst: String.raw`<p>Bereken met behulp van de afgeleide \(\dfrac{\text{d}P}{\text{d}h}\) met hoeveel hPa/meter de luchtdruk afneemt op een hoogte van 1 km bij een temperatuur van \(0\ ^{\circ}\text{C}\).</p>`,
          uitwerking: String.raw`<p>Bij \(t = 0\) geldt \(P = 1013 \cdot \mathrm{e}^{-0{,}034h/273{,}15}\).</p>
\[ \frac{\text{d}P}{\text{d}h} = 1013 \cdot \mathrm{e}^{-0{,}034h/273{,}15} \cdot \frac{-0{,}034}{273{,}15} \]
<p>\(h = 1000\) geeft</p>
\[ \frac{\text{d}P}{\text{d}h} = 1013 \cdot \mathrm{e}^{-34/273{,}15} \cdot \frac{-0{,}034}{273{,}15} \approx -0{,}1113 \]
<p>De luchtdruk neemt dan dus af met \(0{,}1113\) hPa/meter.</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Stel dat iemand zich bevindt in een heteluchtballon met een barometer (= luchtdrukmeter) en een thermometer (= temperatuurmeter). Met de gegeven formule is dan de hoogte te berekenen.</p>`,
          tekst: String.raw`<p>Herleid de gegeven formule tot een formule waarbij de hoogte \(h\) wordt uitgedrukt in de luchtdruk \(P\) en de temperatuur \(t\).</p>`,
          uitwerking: String.raw`\[ P = 1013 \cdot \mathrm{e}^{\frac{-0{,}034h}{t + 273{,}15}} \Leftrightarrow \mathrm{e}^{\frac{-0{,}034h}{t + 273{,}15}} = \frac{P}{1013} \]
<p>Dit geeft \(\dfrac{-0{,}034h}{t + 273{,}15} = \ln\left(\dfrac{P}{1013}\right)\).</p>
<p>Hieruit volgt \(-0{,}034h = (t + 273{,}15) \cdot \ln\left(\dfrac{P}{1013}\right)\).</p>
\[ \text{Dus } h = -\frac{t + 273{,}15}{0{,}034} \cdot \ln\left(\frac{P}{1013}\right) \]`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Elektrische fiets',
      intro: String.raw`<p>In Nederland is het gebruik van fietsen met een elektrische motor die trapondersteuning geeft (meestal e-bike genoemd) de laatste jaren erg populair geworden. De ondersteuning die de motor geeft, is afhankelijk van de uitgeoefende spierkracht en de snelheid van de fiets. Deze snelheid wordt gemeten met behulp van een sensor die op één van de spaken van het achterwiel is bevestigd.</p>
<p>Op een mooie dag rijdt Bert met een constante snelheid met wind mee over een lange rechte weg. In de grafiek hieronder ziet u het verband tussen \(H\), de hoogte van de sensor boven de weg in cm en \(t\), de tijd in seconden.</p>
<figure class="tfig"><svg viewBox="0 0 520 290" role="img" aria-label="grafiek van H tegen t van t = 0 tot ongeveer t = 3,4: een sinusvormige golf tussen H = 10 en H = 65, beginnend op H = 37,5 en stijgend; de toppen liggen bij t = 1/12, 5/12, 3/4, enzovoort">
<defs><marker id="t11pijl6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="82.4" y1="250.0" x2="82.4" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="114.7" y1="250.0" x2="114.7" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="147.1" y1="250.0" x2="147.1" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="179.4" y1="250.0" x2="179.4" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="211.8" y1="250.0" x2="211.8" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="244.1" y1="250.0" x2="244.1" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="276.5" y1="250.0" x2="276.5" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="308.8" y1="250.0" x2="308.8" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="341.2" y1="250.0" x2="341.2" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="373.5" y1="250.0" x2="373.5" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="405.9" y1="250.0" x2="405.9" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="438.2" y1="250.0" x2="438.2" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="470.6" y1="250.0" x2="470.6" y2="30.0" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="234.3" x2="490.0" y2="234.3" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="218.6" x2="490.0" y2="218.6" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="202.9" x2="490.0" y2="202.9" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="187.1" x2="490.0" y2="187.1" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="171.4" x2="490.0" y2="171.4" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="155.7" x2="490.0" y2="155.7" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="140.0" x2="490.0" y2="140.0" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="124.3" x2="490.0" y2="124.3" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="108.6" x2="490.0" y2="108.6" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="92.9" x2="490.0" y2="92.9" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="77.1" x2="490.0" y2="77.1" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="61.4" x2="490.0" y2="61.4" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="45.7" x2="490.0" y2="45.7" stroke="#e4e6ee" stroke-width="1"/><line x1="50" y1="30.0" x2="490.0" y2="30.0" stroke="#e4e6ee" stroke-width="1"/>
<line x1="50" y1="250" x2="510.0" y2="250" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t11pijl6)"/>
<line x1="50" y1="250" x2="50" y2="12" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t11pijl6)"/>
<text x="58" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">H</text>
<text x="502.0" y="240" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<text x="42" y="192.1" font-size="13" fill="#4b4f63" text-anchor="end">20</text><text x="42" y="129.3" font-size="13" fill="#4b4f63" text-anchor="end">40</text><text x="42" y="66.4" font-size="13" fill="#4b4f63" text-anchor="end">60</text><text x="50.0" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">0</text><text x="114.7" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">0,5</text><text x="179.4" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">1</text><text x="244.1" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">1,5</text><text x="308.8" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">2</text><text x="373.5" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">2,5</text><text x="438.2" y="270" font-size="13" fill="#4b4f63" text-anchor="middle">3</text>
<path d="M50.0 132.1 L50.3 128.1 L50.6 124.0 L51.0 120.0 L51.3 115.9 L51.6 112.0 L51.9 108.0 L52.3 104.1 L52.6 100.3 L52.9 96.6 L53.2 92.9 L53.6 89.3 L53.9 85.8 L54.2 82.4 L54.5 79.2 L54.9 76.0 L55.2 73.0 L55.5 70.1 L55.8 67.3 L56.1 64.7 L56.5 62.2 L56.8 59.9 L57.1 57.8 L57.4 55.8 L57.8 53.9 L58.1 52.3 L58.4 50.8 L58.7 49.5 L59.1 48.4 L59.4 47.5 L59.7 46.8 L60.0 46.2 L60.4 45.9 L60.7 45.7 L61.0 45.8 L61.3 46.0 L61.6 46.4 L62.0 47.0 L62.3 47.8 L62.6 48.8 L62.9 49.9 L63.3 51.3 L63.6 52.8 L63.9 54.5 L64.2 56.4 L64.6 58.5 L64.9 60.7 L65.2 63.0 L65.5 65.5 L65.9 68.2 L66.2 71.0 L66.5 74.0 L66.8 77.1 L67.1 80.2 L67.5 83.6 L67.8 87.0 L68.1 90.5 L68.4 94.1 L68.8 97.8 L69.1 101.6 L69.4 105.4 L69.7 109.3 L70.1 113.3 L70.4 117.3 L70.7 121.3 L71.0 125.4 L71.4 129.4 L71.7 133.5 L72.0 137.6 L72.3 141.6 L72.6 145.7 L73.0 149.7 L73.3 153.6 L73.6 157.6 L73.9 161.4 L74.3 165.2 L74.6 168.9 L74.9 172.6 L75.2 176.1 L75.6 179.6 L75.9 182.9 L76.2 186.2 L76.5 189.3 L76.9 192.3 L77.2 195.1 L77.5 197.9 L77.8 200.4 L78.1 202.9 L78.5 205.1 L78.8 207.2 L79.1 209.2 L79.4 210.9 L79.8 212.5 L80.1 213.9 L80.4 215.1 L80.7 216.2 L81.1 217.0 L81.4 217.7 L81.7 218.2 L82.0 218.5 L82.4 218.6 L82.7 218.5 L83.0 218.2 L83.3 217.7 L83.6 217.0 L84.0 216.2 L84.3 215.1 L84.6 213.9 L84.9 212.5 L85.3 210.9 L85.6 209.2 L85.9 207.2 L86.2 205.1 L86.6 202.9 L86.9 200.4 L87.2 197.9 L87.5 195.1 L87.9 192.3 L88.2 189.3 L88.5 186.2 L88.8 182.9 L89.1 179.6 L89.5 176.1 L89.8 172.6 L90.1 168.9 L90.4 165.2 L90.8 161.4 L91.1 157.6 L91.4 153.6 L91.7 149.7 L92.1 145.7 L92.4 141.6 L92.7 137.6 L93.0 133.5 L93.4 129.4 L93.7 125.4 L94.0 121.3 L94.3 117.3 L94.6 113.3 L95.0 109.3 L95.3 105.4 L95.6 101.6 L95.9 97.8 L96.3 94.1 L96.6 90.5 L96.9 87.0 L97.2 83.6 L97.6 80.2 L97.9 77.1 L98.2 74.0 L98.5 71.0 L98.9 68.2 L99.2 65.5 L99.5 63.0 L99.8 60.7 L100.1 58.5 L100.5 56.4 L100.8 54.5 L101.1 52.8 L101.4 51.3 L101.8 49.9 L102.1 48.8 L102.4 47.8 L102.7 47.0 L103.1 46.4 L103.4 46.0 L103.7 45.8 L104.0 45.7 L104.4 45.9 L104.7 46.2 L105.0 46.8 L105.3 47.5 L105.6 48.4 L106.0 49.5 L106.3 50.8 L106.6 52.3 L106.9 53.9 L107.3 55.8 L107.6 57.8 L107.9 59.9 L108.2 62.2 L108.6 64.7 L108.9 67.3 L109.2 70.1 L109.5 73.0 L109.9 76.0 L110.2 79.2 L110.5 82.4 L110.8 85.8 L111.1 89.3 L111.5 92.9 L111.8 96.6 L112.1 100.3 L112.4 104.1 L112.8 108.0 L113.1 112.0 L113.4 115.9 L113.7 120.0 L114.1 124.0 L114.4 128.1 L114.7 132.1 L115.0 136.2 L115.4 140.3 L115.7 144.3 L116.0 148.3 L116.3 152.3 L116.6 156.3 L117.0 160.1 L117.3 164.0 L117.6 167.7 L117.9 171.4 L118.3 175.0 L118.6 178.5 L118.9 181.8 L119.2 185.1 L119.6 188.3 L119.9 191.3 L120.2 194.2 L120.5 197.0 L120.9 199.6 L121.2 202.1 L121.5 204.4 L121.8 206.5 L122.1 208.5 L122.5 210.3 L122.8 212.0 L123.1 213.5 L123.4 214.8 L123.8 215.9 L124.1 216.8 L124.4 217.5 L124.7 218.0 L125.1 218.4 L125.4 218.6 L125.7 218.5 L126.0 218.3 L126.4 217.9 L126.7 217.3 L127.0 216.5 L127.3 215.5 L127.6 214.3 L128.0 213.0 L128.3 211.5 L128.6 209.8 L128.9 207.9 L129.3 205.8 L129.6 203.6 L129.9 201.3 L130.2 198.7 L130.6 196.1 L130.9 193.3 L131.2 190.3 L131.5 187.2 L131.9 184.0 L132.2 180.7 L132.5 177.3 L132.8 173.8 L133.1 170.2 L133.5 166.5 L133.8 162.7 L134.1 158.9 L134.4 154.9 L134.8 151.0 L135.1 147.0 L135.4 143.0 L135.7 138.9 L136.1 134.9 L136.4 130.8 L136.7 126.7 L137.0 122.7 L137.4 118.6 L137.7 114.6 L138.0 110.6 L138.3 106.7 L138.6 102.9 L139.0 99.1 L139.3 95.3 L139.6 91.7 L139.9 88.1 L140.3 84.7 L140.6 81.3 L140.9 78.1 L141.2 75.0 L141.6 72.0 L141.9 69.1 L142.2 66.4 L142.5 63.9 L142.9 61.4 L143.2 59.2 L143.5 57.1 L143.8 55.1 L144.1 53.4 L144.5 51.8 L144.8 50.4 L145.1 49.1 L145.4 48.1 L145.8 47.2 L146.1 46.6 L146.4 46.1 L146.7 45.8 L147.1 45.7 L147.4 45.8 L147.7 46.1 L148.0 46.6 L148.4 47.2 L148.7 48.1 L149.0 49.1 L149.3 50.4 L149.6 51.8 L150.0 53.4 L150.3 55.1 L150.6 57.1 L150.9 59.2 L151.3 61.4 L151.6 63.9 L151.9 66.4 L152.2 69.1 L152.6 72.0 L152.9 75.0 L153.2 78.1 L153.5 81.3 L153.9 84.7 L154.2 88.1 L154.5 91.7 L154.8 95.3 L155.1 99.1 L155.5 102.9 L155.8 106.7 L156.1 110.6 L156.4 114.6 L156.8 118.6 L157.1 122.7 L157.4 126.7 L157.7 130.8 L158.1 134.9 L158.4 138.9 L158.7 143.0 L159.0 147.0 L159.4 151.0 L159.7 154.9 L160.0 158.9 L160.3 162.7 L160.6 166.5 L161.0 170.2 L161.3 173.8 L161.6 177.3 L161.9 180.7 L162.3 184.0 L162.6 187.2 L162.9 190.3 L163.2 193.3 L163.6 196.1 L163.9 198.7 L164.2 201.3 L164.5 203.6 L164.9 205.8 L165.2 207.9 L165.5 209.8 L165.8 211.5 L166.1 213.0 L166.5 214.3 L166.8 215.5 L167.1 216.5 L167.4 217.3 L167.8 217.9 L168.1 218.3 L168.4 218.5 L168.7 218.6 L169.1 218.4 L169.4 218.0 L169.7 217.5 L170.0 216.8 L170.4 215.9 L170.7 214.8 L171.0 213.5 L171.3 212.0 L171.6 210.3 L172.0 208.5 L172.3 206.5 L172.6 204.4 L172.9 202.1 L173.3 199.6 L173.6 197.0 L173.9 194.2 L174.2 191.3 L174.6 188.3 L174.9 185.1 L175.2 181.8 L175.5 178.5 L175.9 175.0 L176.2 171.4 L176.5 167.7 L176.8 164.0 L177.1 160.1 L177.5 156.3 L177.8 152.3 L178.1 148.3 L178.4 144.3 L178.8 140.3 L179.1 136.2 L179.4 132.1 L179.7 128.1 L180.1 124.0 L180.4 120.0 L180.7 115.9 L181.0 112.0 L181.4 108.0 L181.7 104.1 L182.0 100.3 L182.3 96.6 L182.6 92.9 L183.0 89.3 L183.3 85.8 L183.6 82.4 L183.9 79.2 L184.3 76.0 L184.6 73.0 L184.9 70.1 L185.2 67.3 L185.6 64.7 L185.9 62.2 L186.2 59.9 L186.5 57.8 L186.9 55.8 L187.2 53.9 L187.5 52.3 L187.8 50.8 L188.1 49.5 L188.5 48.4 L188.8 47.5 L189.1 46.8 L189.4 46.2 L189.8 45.9 L190.1 45.7 L190.4 45.8 L190.7 46.0 L191.1 46.4 L191.4 47.0 L191.7 47.8 L192.0 48.8 L192.4 49.9 L192.7 51.3 L193.0 52.8 L193.3 54.5 L193.6 56.4 L194.0 58.5 L194.3 60.7 L194.6 63.0 L194.9 65.5 L195.3 68.2 L195.6 71.0 L195.9 74.0 L196.2 77.1 L196.6 80.2 L196.9 83.6 L197.2 87.0 L197.5 90.5 L197.9 94.1 L198.2 97.8 L198.5 101.6 L198.8 105.4 L199.1 109.3 L199.5 113.3 L199.8 117.3 L200.1 121.3 L200.4 125.4 L200.8 129.4 L201.1 133.5 L201.4 137.6 L201.7 141.6 L202.1 145.7 L202.4 149.7 L202.7 153.6 L203.0 157.6 L203.4 161.4 L203.7 165.2 L204.0 168.9 L204.3 172.6 L204.6 176.1 L205.0 179.6 L205.3 182.9 L205.6 186.2 L205.9 189.3 L206.3 192.3 L206.6 195.1 L206.9 197.9 L207.2 200.4 L207.6 202.9 L207.9 205.1 L208.2 207.2 L208.5 209.2 L208.9 210.9 L209.2 212.5 L209.5 213.9 L209.8 215.1 L210.1 216.2 L210.5 217.0 L210.8 217.7 L211.1 218.2 L211.4 218.5 L211.8 218.6 L212.1 218.5 L212.4 218.2 L212.7 217.7 L213.1 217.0 L213.4 216.2 L213.7 215.1 L214.0 213.9 L214.4 212.5 L214.7 210.9 L215.0 209.2 L215.3 207.2 L215.6 205.1 L216.0 202.9 L216.3 200.4 L216.6 197.9 L216.9 195.1 L217.3 192.3 L217.6 189.3 L217.9 186.2 L218.2 182.9 L218.6 179.6 L218.9 176.1 L219.2 172.6 L219.5 168.9 L219.9 165.2 L220.2 161.4 L220.5 157.6 L220.8 153.6 L221.1 149.7 L221.5 145.7 L221.8 141.6 L222.1 137.6 L222.4 133.5 L222.8 129.4 L223.1 125.4 L223.4 121.3 L223.7 117.3 L224.1 113.3 L224.4 109.3 L224.7 105.4 L225.0 101.6 L225.4 97.8 L225.7 94.1 L226.0 90.5 L226.3 87.0 L226.6 83.6 L227.0 80.2 L227.3 77.1 L227.6 74.0 L227.9 71.0 L228.3 68.2 L228.6 65.5 L228.9 63.0 L229.2 60.7 L229.6 58.5 L229.9 56.4 L230.2 54.5 L230.5 52.8 L230.9 51.3 L231.2 49.9 L231.5 48.8 L231.8 47.8 L232.1 47.0 L232.5 46.4 L232.8 46.0 L233.1 45.8 L233.4 45.7 L233.8 45.9 L234.1 46.2 L234.4 46.8 L234.7 47.5 L235.1 48.4 L235.4 49.5 L235.7 50.8 L236.0 52.3 L236.4 53.9 L236.7 55.8 L237.0 57.8 L237.3 59.9 L237.6 62.2 L238.0 64.7 L238.3 67.3 L238.6 70.1 L238.9 73.0 L239.3 76.0 L239.6 79.2 L239.9 82.4 L240.2 85.8 L240.6 89.3 L240.9 92.9 L241.2 96.6 L241.5 100.3 L241.9 104.1 L242.2 108.0 L242.5 112.0 L242.8 115.9 L243.1 120.0 L243.5 124.0 L243.8 128.1 L244.1 132.1 L244.4 136.2 L244.8 140.3 L245.1 144.3 L245.4 148.3 L245.7 152.3 L246.1 156.3 L246.4 160.1 L246.7 164.0 L247.0 167.7 L247.4 171.4 L247.7 175.0 L248.0 178.5 L248.3 181.8 L248.6 185.1 L249.0 188.3 L249.3 191.3 L249.6 194.2 L249.9 197.0 L250.3 199.6 L250.6 202.1 L250.9 204.4 L251.2 206.5 L251.6 208.5 L251.9 210.3 L252.2 212.0 L252.5 213.5 L252.9 214.8 L253.2 215.9 L253.5 216.8 L253.8 217.5 L254.1 218.0 L254.5 218.4 L254.8 218.6 L255.1 218.5 L255.4 218.3 L255.8 217.9 L256.1 217.3 L256.4 216.5 L256.7 215.5 L257.1 214.3 L257.4 213.0 L257.7 211.5 L258.0 209.8 L258.4 207.9 L258.7 205.8 L259.0 203.6 L259.3 201.3 L259.6 198.7 L260.0 196.1 L260.3 193.3 L260.6 190.3 L260.9 187.2 L261.3 184.0 L261.6 180.7 L261.9 177.3 L262.2 173.8 L262.6 170.2 L262.9 166.5 L263.2 162.7 L263.5 158.9 L263.9 154.9 L264.2 151.0 L264.5 147.0 L264.8 143.0 L265.1 138.9 L265.5 134.9 L265.8 130.8 L266.1 126.7 L266.4 122.7 L266.8 118.6 L267.1 114.6 L267.4 110.6 L267.7 106.7 L268.1 102.9 L268.4 99.1 L268.7 95.3 L269.0 91.7 L269.4 88.1 L269.7 84.7 L270.0 81.3 L270.3 78.1 L270.6 75.0 L271.0 72.0 L271.3 69.1 L271.6 66.4 L271.9 63.9 L272.3 61.4 L272.6 59.2 L272.9 57.1 L273.2 55.1 L273.6 53.4 L273.9 51.8 L274.2 50.4 L274.5 49.1 L274.9 48.1 L275.2 47.2 L275.5 46.6 L275.8 46.1 L276.1 45.8 L276.5 45.7 L276.8 45.8 L277.1 46.1 L277.4 46.6 L277.8 47.2 L278.1 48.1 L278.4 49.1 L278.7 50.4 L279.1 51.8 L279.4 53.4 L279.7 55.1 L280.0 57.1 L280.4 59.2 L280.7 61.4 L281.0 63.9 L281.3 66.4 L281.6 69.1 L282.0 72.0 L282.3 75.0 L282.6 78.1 L282.9 81.3 L283.3 84.7 L283.6 88.1 L283.9 91.7 L284.2 95.3 L284.6 99.1 L284.9 102.9 L285.2 106.7 L285.5 110.6 L285.9 114.6 L286.2 118.6 L286.5 122.7 L286.8 126.7 L287.1 130.8 L287.5 134.9 L287.8 138.9 L288.1 143.0 L288.4 147.0 L288.8 151.0 L289.1 154.9 L289.4 158.9 L289.7 162.7 L290.1 166.5 L290.4 170.2 L290.7 173.8 L291.0 177.3 L291.4 180.7 L291.7 184.0 L292.0 187.2 L292.3 190.3 L292.6 193.3 L293.0 196.1 L293.3 198.7 L293.6 201.3 L293.9 203.6 L294.3 205.8 L294.6 207.9 L294.9 209.8 L295.2 211.5 L295.6 213.0 L295.9 214.3 L296.2 215.5 L296.5 216.5 L296.9 217.3 L297.2 217.9 L297.5 218.3 L297.8 218.5 L298.1 218.6 L298.5 218.4 L298.8 218.0 L299.1 217.5 L299.4 216.8 L299.8 215.9 L300.1 214.8 L300.4 213.5 L300.7 212.0 L301.1 210.3 L301.4 208.5 L301.7 206.5 L302.0 204.4 L302.4 202.1 L302.7 199.6 L303.0 197.0 L303.3 194.2 L303.6 191.3 L304.0 188.3 L304.3 185.1 L304.6 181.8 L304.9 178.5 L305.3 175.0 L305.6 171.4 L305.9 167.7 L306.2 164.0 L306.6 160.1 L306.9 156.3 L307.2 152.3 L307.5 148.3 L307.9 144.3 L308.2 140.3 L308.5 136.2 L308.8 132.1 L309.1 128.1 L309.5 124.0 L309.8 120.0 L310.1 115.9 L310.4 112.0 L310.8 108.0 L311.1 104.1 L311.4 100.3 L311.7 96.6 L312.1 92.9 L312.4 89.3 L312.7 85.8 L313.0 82.4 L313.4 79.2 L313.7 76.0 L314.0 73.0 L314.3 70.1 L314.6 67.3 L315.0 64.7 L315.3 62.2 L315.6 59.9 L315.9 57.8 L316.3 55.8 L316.6 53.9 L316.9 52.3 L317.2 50.8 L317.6 49.5 L317.9 48.4 L318.2 47.5 L318.5 46.8 L318.9 46.2 L319.2 45.9 L319.5 45.7 L319.8 45.8 L320.1 46.0 L320.5 46.4 L320.8 47.0 L321.1 47.8 L321.4 48.8 L321.8 49.9 L322.1 51.3 L322.4 52.8 L322.7 54.5 L323.1 56.4 L323.4 58.5 L323.7 60.7 L324.0 63.0 L324.4 65.5 L324.7 68.2 L325.0 71.0 L325.3 74.0 L325.6 77.1 L326.0 80.2 L326.3 83.6 L326.6 87.0 L326.9 90.5 L327.3 94.1 L327.6 97.8 L327.9 101.6 L328.2 105.4 L328.6 109.3 L328.9 113.3 L329.2 117.3 L329.5 121.3 L329.9 125.4 L330.2 129.4 L330.5 133.5 L330.8 137.6 L331.1 141.6 L331.5 145.7 L331.8 149.7 L332.1 153.6 L332.4 157.6 L332.8 161.4 L333.1 165.2 L333.4 168.9 L333.7 172.6 L334.1 176.1 L334.4 179.6 L334.7 182.9 L335.0 186.2 L335.4 189.3 L335.7 192.3 L336.0 195.1 L336.3 197.9 L336.6 200.4 L337.0 202.9 L337.3 205.1 L337.6 207.2 L337.9 209.2 L338.3 210.9 L338.6 212.5 L338.9 213.9 L339.2 215.1 L339.6 216.2 L339.9 217.0 L340.2 217.7 L340.5 218.2 L340.9 218.5 L341.2 218.6 L341.5 218.5 L341.8 218.2 L342.1 217.7 L342.5 217.0 L342.8 216.2 L343.1 215.1 L343.4 213.9 L343.8 212.5 L344.1 210.9 L344.4 209.2 L344.7 207.2 L345.1 205.1 L345.4 202.9 L345.7 200.4 L346.0 197.9 L346.4 195.1 L346.7 192.3 L347.0 189.3 L347.3 186.2 L347.6 182.9 L348.0 179.6 L348.3 176.1 L348.6 172.6 L348.9 168.9 L349.3 165.2 L349.6 161.4 L349.9 157.6 L350.2 153.6 L350.6 149.7 L350.9 145.7 L351.2 141.6 L351.5 137.6 L351.9 133.5 L352.2 129.4 L352.5 125.4 L352.8 121.3 L353.1 117.3 L353.5 113.3 L353.8 109.3 L354.1 105.4 L354.4 101.6 L354.8 97.8 L355.1 94.1 L355.4 90.5 L355.7 87.0 L356.1 83.6 L356.4 80.2 L356.7 77.1 L357.0 74.0 L357.4 71.0 L357.7 68.2 L358.0 65.5 L358.3 63.0 L358.6 60.7 L359.0 58.5 L359.3 56.4 L359.6 54.5 L359.9 52.8 L360.3 51.3 L360.6 49.9 L360.9 48.8 L361.2 47.8 L361.6 47.0 L361.9 46.4 L362.2 46.0 L362.5 45.8 L362.9 45.7 L363.2 45.9 L363.5 46.2 L363.8 46.8 L364.1 47.5 L364.5 48.4 L364.8 49.5 L365.1 50.8 L365.4 52.3 L365.8 53.9 L366.1 55.8 L366.4 57.8 L366.7 59.9 L367.1 62.2 L367.4 64.7 L367.7 67.3 L368.0 70.1 L368.4 73.0 L368.7 76.0 L369.0 79.2 L369.3 82.4 L369.6 85.8 L370.0 89.3 L370.3 92.9 L370.6 96.6 L370.9 100.3 L371.3 104.1 L371.6 108.0 L371.9 112.0 L372.2 115.9 L372.6 120.0 L372.9 124.0 L373.2 128.1 L373.5 132.1 L373.9 136.2 L374.2 140.3 L374.5 144.3 L374.8 148.3 L375.1 152.3 L375.5 156.3 L375.8 160.1 L376.1 164.0 L376.4 167.7 L376.8 171.4 L377.1 175.0 L377.4 178.5 L377.7 181.8 L378.1 185.1 L378.4 188.3 L378.7 191.3 L379.0 194.2 L379.4 197.0 L379.7 199.6 L380.0 202.1 L380.3 204.4 L380.6 206.5 L381.0 208.5 L381.3 210.3 L381.6 212.0 L381.9 213.5 L382.3 214.8 L382.6 215.9 L382.9 216.8 L383.2 217.5 L383.6 218.0 L383.9 218.4 L384.2 218.6 L384.5 218.5 L384.9 218.3 L385.2 217.9 L385.5 217.3 L385.8 216.5 L386.1 215.5 L386.5 214.3 L386.8 213.0 L387.1 211.5 L387.4 209.8 L387.8 207.9 L388.1 205.8 L388.4 203.6 L388.7 201.3 L389.1 198.7 L389.4 196.1 L389.7 193.3 L390.0 190.3 L390.4 187.2 L390.7 184.0 L391.0 180.7 L391.3 177.3 L391.6 173.8 L392.0 170.2 L392.3 166.5 L392.6 162.7 L392.9 158.9 L393.3 154.9 L393.6 151.0 L393.9 147.0 L394.2 143.0 L394.6 138.9 L394.9 134.9 L395.2 130.8 L395.5 126.7 L395.9 122.7 L396.2 118.6 L396.5 114.6 L396.8 110.6 L397.1 106.7 L397.5 102.9 L397.8 99.1 L398.1 95.3 L398.4 91.7 L398.8 88.1 L399.1 84.7 L399.4 81.3 L399.7 78.1 L400.1 75.0 L400.4 72.0 L400.7 69.1 L401.0 66.4 L401.4 63.9 L401.7 61.4 L402.0 59.2 L402.3 57.1 L402.6 55.1 L403.0 53.4 L403.3 51.8 L403.6 50.4 L403.9 49.1 L404.3 48.1 L404.6 47.2 L404.9 46.6 L405.2 46.1 L405.6 45.8 L405.9 45.7 L406.2 45.8 L406.5 46.1 L406.9 46.6 L407.2 47.2 L407.5 48.1 L407.8 49.1 L408.1 50.4 L408.5 51.8 L408.8 53.4 L409.1 55.1 L409.4 57.1 L409.8 59.2 L410.1 61.4 L410.4 63.9 L410.7 66.4 L411.1 69.1 L411.4 72.0 L411.7 75.0 L412.0 78.1 L412.4 81.3 L412.7 84.7 L413.0 88.1 L413.3 91.7 L413.6 95.3 L414.0 99.1 L414.3 102.9 L414.6 106.7 L414.9 110.6 L415.3 114.6 L415.6 118.6 L415.9 122.7 L416.2 126.7 L416.6 130.8 L416.9 134.9 L417.2 138.9 L417.5 143.0 L417.9 147.0 L418.2 151.0 L418.5 154.9 L418.8 158.9 L419.1 162.7 L419.5 166.5 L419.8 170.2 L420.1 173.8 L420.4 177.3 L420.8 180.7 L421.1 184.0 L421.4 187.2 L421.7 190.3 L422.1 193.3 L422.4 196.1 L422.7 198.7 L423.0 201.3 L423.4 203.6 L423.7 205.8 L424.0 207.9 L424.3 209.8 L424.6 211.5 L425.0 213.0 L425.3 214.3 L425.6 215.5 L425.9 216.5 L426.3 217.3 L426.6 217.9 L426.9 218.3 L427.2 218.5 L427.6 218.6 L427.9 218.4 L428.2 218.0 L428.5 217.5 L428.9 216.8 L429.2 215.9 L429.5 214.8 L429.8 213.5 L430.1 212.0 L430.5 210.3 L430.8 208.5 L431.1 206.5 L431.4 204.4 L431.8 202.1 L432.1 199.6 L432.4 197.0 L432.7 194.2 L433.1 191.3 L433.4 188.3 L433.7 185.1 L434.0 181.8 L434.4 178.5 L434.7 175.0 L435.0 171.4 L435.3 167.7 L435.6 164.0 L436.0 160.1 L436.3 156.3 L436.6 152.3 L436.9 148.3 L437.3 144.3 L437.6 140.3 L437.9 136.2 L438.2 132.1 L438.6 128.1 L438.9 124.0 L439.2 120.0 L439.5 115.9 L439.9 112.0 L440.2 108.0 L440.5 104.1 L440.8 100.3 L441.1 96.6 L441.5 92.9 L441.8 89.3 L442.1 85.8 L442.4 82.4 L442.8 79.2 L443.1 76.0 L443.4 73.0 L443.7 70.1 L444.1 67.3 L444.4 64.7 L444.7 62.2 L445.0 59.9 L445.4 57.8 L445.7 55.8 L446.0 53.9 L446.3 52.3 L446.6 50.8 L447.0 49.5 L447.3 48.4 L447.6 47.5 L447.9 46.8 L448.3 46.2 L448.6 45.9 L448.9 45.7 L449.2 45.8 L449.6 46.0 L449.9 46.4 L450.2 47.0 L450.5 47.8 L450.9 48.8 L451.2 49.9 L451.5 51.3 L451.8 52.8 L452.1 54.5 L452.5 56.4 L452.8 58.5 L453.1 60.7 L453.4 63.0 L453.8 65.5 L454.1 68.2 L454.4 71.0 L454.7 74.0 L455.1 77.1 L455.4 80.2 L455.7 83.6 L456.0 87.0 L456.4 90.5 L456.7 94.1 L457.0 97.8 L457.3 101.6 L457.6 105.4 L458.0 109.3 L458.3 113.3 L458.6 117.3 L458.9 121.3 L459.3 125.4 L459.6 129.4 L459.9 133.5 L460.2 137.6 L460.6 141.6 L460.9 145.7 L461.2 149.7 L461.5 153.6 L461.9 157.6 L462.2 161.4 L462.5 165.2 L462.8 168.9 L463.1 172.6 L463.5 176.1 L463.8 179.6 L464.1 182.9 L464.4 186.2 L464.8 189.3 L465.1 192.3 L465.4 195.1 L465.7 197.9 L466.1 200.4 L466.4 202.9 L466.7 205.1 L467.0 207.2 L467.4 209.2 L467.7 210.9 L468.0 212.5 L468.3 213.9 L468.6 215.1 L469.0 216.2 L469.3 217.0 L469.6 217.7 L469.9 218.2 L470.3 218.5 L470.6 218.6 L470.9 218.5 L471.2 218.2 L471.6 217.7 L471.9 217.0 L472.2 216.2 L472.5 215.1 L472.9 213.9 L473.2 212.5 L473.5 210.9 L473.8 209.2 L474.1 207.2 L474.5 205.1 L474.8 202.9 L475.1 200.4 L475.4 197.9 L475.8 195.1 L476.1 192.3 L476.4 189.3 L476.7 186.2 L477.1 182.9 L477.4 179.6 L477.7 176.1 L478.0 172.6 L478.4 168.9 L478.7 165.2 L479.0 161.4 L479.3 157.6 L479.6 153.6 L480.0 149.7 L480.3 145.7 L480.6 141.6 L480.9 137.6 L481.3 133.5 L481.6 129.4 L481.9 125.4 L482.2 121.3 L482.6 117.3 L482.9 113.3 L483.2 109.3 L483.5 105.4 L483.9 101.6 L484.2 97.8 L484.5 94.1 L484.8 90.5 L485.1 87.0 L485.5 83.6 L485.8 80.2 L486.1 77.1 L486.4 74.0 L486.8 71.0 L487.1 68.2 L487.4 65.5 L487.7 63.0 L488.1 60.7 L488.4 58.5 L488.7 56.4 L489.0 54.5 L489.4 52.8 L489.7 51.3 L490.0 49.9" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>Bij deze grafiek past een formule van de vorm \(H = a + b\sin(ct)\).</p>`,
          tekst: String.raw`<p>Bereken de waarden van \(a\), \(b\) en \(c\) in deze formule.</p>`,
          uitwerking: String.raw`<p>De maximale hoogte is 65 cm en de minimale hoogte is 10 cm.</p>
\[ \begin{aligned}
a &= \text{evenwichtsstand} = \frac{65 + 10}{2} = 37{,}5 \\
b &= \text{amplitude} = 65 - a = 27{,}5 \quad \left( = a - 10 = \frac{65 - 10}{2} \right)
\end{aligned} \]
<p>Per seconde zijn er 3 omwentelingen, de periode van \(H\) is dus \(\tfrac{1}{3}\) seconde.</p>
<p>Dit geeft \(c = \dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{\frac{1}{3}} = 2\pi \cdot 3 = 6\pi\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Op de terugweg heeft Bert de wind tegen, dus rijdt hij met een lagere, maar nog wel constante, snelheid. Bij deze snelheid geldt \(c = 16\).<br>Per omwenteling van het achterwiel legt de fiets 235 cm af.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de snelheid in km/uur waarmee Bert dan fietst.<br>Geef uw antwoord afgerond op één cijfer achter de komma.<br>(1 uur = 3600 seconden, 1 km = 100 000 cm)</p>`,
          uitwerking: String.raw`<p>\(\text{periode} = \dfrac{2\pi}{c} = \dfrac{2\pi}{16} \approx 0{,}3927\) seconde.</p>
<p>Het wiel maakt dus 1 omwenteling per \(0{,}3927\) seconde, dat zijn \(\dfrac{1}{0{,}3927}\) omwentelingen per seconde, ofwel \(3600 \times \dfrac{1}{0{,}3927} \approx 9167{,}3\) omwentelingen per uur.</p>
<p>Dat komt overeen met een afstand van \(9167{,}3 \times 235 \approx 2\,154\,321\) cm per uur.</p>
<p>Kan ook berekend worden met \(235 \times \dfrac{1}{0{,}3927} \times 3600\).</p>
<p>De snelheid is dus \(\dfrac{2\,154\,321}{100\,000} \approx 21{,}5\) km/uur.</p>`,
        },
      ],
    },
  ],
};
