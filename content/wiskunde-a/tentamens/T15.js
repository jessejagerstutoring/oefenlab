/* Voorbeeldtentamen Wiskunde A, 24 juli 2023. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T15 = {
  nr: 15,
  datum: '24 juli 2023',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 12, 2: 11, 3: 14, 4: 16, 5: 13, 6: 15 },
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
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = 15x^6 - 24x^5 + 10x^4\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de minimale waarde van \(f(x)\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f'(x) &= 15 \cdot 6x^5 - 24 \cdot 5x^4 + 10 \cdot 4x^3 = 90x^5 - 120x^4 + 40x^3 \\
f'(x) = 0 &\Leftrightarrow 90x^5 - 120x^4 + 40x^3 = 0 \Leftrightarrow 10x^3(9x^2 - 12x + 4) = 0 \Leftrightarrow x = 0 \vee 9x^2 - 12x + 4 = 0 \\
9x^2 - 12x + 4 = 0 &\Leftrightarrow x = \frac{12 \pm \sqrt{0}}{2 \cdot 9} = \frac{12}{18} = \frac{2}{3}
\end{aligned} \]
<p>Dit geeft \(f\left(\tfrac{2}{3}\right) = 15 \cdot \dfrac{2^6}{3^6} - 24 \cdot \dfrac{2^5}{3^5} + 10 \cdot \dfrac{2^4}{3^4} = \dfrac{32}{243}\).</p>
<p>De minimale waarde is dus \(f(0) = 0\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door \(g(x) = x \cdot \sqrt{2x^2 + 7}\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch een vergelijking van de raaklijn aan de grafiek van \(g\) in het punt \(A(1, 3)\).</p>`,
          uitwerking: String.raw`\[ g'(x) = 1 \cdot \sqrt{2x^2 + 7} + x \cdot \frac{4x}{2\sqrt{2x^2 + 7}} \]
\[ g'(1) = \sqrt{9} + \frac{4}{2\sqrt{9}} = 3 + \frac{2}{3} = 3\tfrac{2}{3} \]
<p>Een vergelijking van de raaklijn is dus \(y - 3 = 3\tfrac{2}{3}(x - 1)\) \(\left(\Leftrightarrow y = 3\tfrac{2}{3}x - \tfrac{2}{3}\right)\).</p>
<p class="alt">Kan ook:</p>
<p>De vergelijking van de raaklijn heeft de vorm \(y = 3\tfrac{2}{3}x + b\).</p>
<p>Invullen van \(y = 3\) en \(x = 1\) geeft \(3 = 3\tfrac{2}{3} + b \Leftrightarrow b = -\tfrac{2}{3}\).</p>
<p>Dit geeft als vergelijking: \(y = 3\tfrac{2}{3}x - \tfrac{2}{3}\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Vlees van Vis, da’s niet mis!',
      intro: String.raw`<p>Marktkoopman Vis staat iedere dag met eersteklas vlees op de markt. Zijn broer, een bekend econoom, heeft de omzetgegevens van marktkoopman Vis bestudeerd en hij heeft daarbij de volgende formule opgesteld voor het verband tussen de winst die Vis op een dag maakt en de hoeveelheid vlees die hij voor die dag inkoopt.</p>
\[ W = 18 - 3Q - \frac{64}{3Q + 2} \]
<p>Hierin is \(W\) de winst in honderden euro’s en is \(Q\) de ingekochte hoeveelheid vlees in honderden kilo’s.</p>
<p>In de figuur hieronder ziet u een schets van de grafiek van \(W\) als functie van \(Q\).</p>
<figure class="tfig"><svg viewBox="0 0 520 240" role="img" aria-label="schets van de grafiek van W als functie van Q: een bergvormige kromme die de Q-as twee keer snijdt">
<defs><marker id="t15pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="40" y1="175" x2="500" y2="175" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t15pijl)"/>
<line x1="70" y1="228" x2="70" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t15pijl)"/>
<text x="78" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">W</text>
<text x="484" y="165" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">Q</text>
<text x="52" y="194" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">O</text>
<path d="M112.9 212.9 L116.8 195.5 L120.7 179.9 L124.6 165.7 L128.5 152.9 L132.4 141.3 L136.3 130.7 L140.2 121.1 L144.1 112.5 L148.0 104.6 L151.9 97.5 L155.8 91.0 L159.7 85.2 L163.6 79.9 L167.5 75.2 L171.4 70.9 L175.3 67.1 L179.2 63.7 L183.1 60.7 L187.0 58.1 L190.9 55.8 L194.8 53.8 L198.7 52.1 L202.6 50.7 L206.5 49.5 L210.4 48.6 L214.3 47.9 L218.2 47.4 L222.1 47.1 L226.0 47.0 L229.9 47.1 L233.8 47.3 L237.7 47.8 L241.6 48.3 L245.5 49.1 L249.4 49.9 L253.3 50.9 L257.2 52.0 L261.1 53.2 L265.0 54.6 L268.9 56.0 L272.8 57.6 L276.7 59.2 L280.6 61.0 L284.5 62.8 L288.4 64.7 L292.3 66.7 L296.2 68.8 L300.1 71.0 L304.0 73.2 L307.9 75.5 L311.8 77.8 L315.7 80.3 L319.6 82.8 L323.5 85.3 L327.4 87.9 L331.3 90.6 L335.2 93.3 L339.1 96.0 L343.0 98.8 L346.9 101.7 L350.8 104.6 L354.7 107.5 L358.6 110.5 L362.5 113.6 L366.4 116.6 L370.3 119.7 L374.2 122.9 L378.1 126.1 L382.0 129.3 L385.9 132.5 L389.8 135.8 L393.7 139.1 L397.6 142.5 L401.5 145.8 L405.4 149.2 L409.3 152.7 L413.2 156.1 L417.1 159.6 L421.0 163.1 L424.9 166.7 L428.8 170.2 L432.7 173.8 L436.6 177.4 L440.5 181.0 L444.4 184.7 L448.3 188.3 L452.2 192.0 L456.1 195.7 L460.0 199.5 L463.9 203.2 L467.8 207.0 L471.7 210.8" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(Q\) waarvoor geldt \(W = 0\).<br>(De break-even waarden.)</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
W = 0 &\Leftrightarrow 18 - 3Q - \frac{64}{3Q + 2} = 0 \Leftrightarrow (18 - 3Q)(3Q + 2) - 64 = 0 \Leftrightarrow 54Q - 9Q^2 + 36 - 6Q - 64 = 0 \\
&\Leftrightarrow -9Q^2 + 48Q - 28 = 0
\end{aligned} \]
<p>\(D = 48^2 - 4 \cdot (-9) \cdot (-28) = 2304 - 1008 = 1296\); \(\sqrt{1296} = 36\).</p>
<p>Oplossingen: \(Q = \dfrac{-48 + 36}{2 \cdot (-9)} = \dfrac{2}{3}\) en \(Q = \dfrac{-48 - 36}{2 \cdot (-9)} = 4\tfrac{2}{3}\).</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de maximale winst die Vis op een dag kan maken.</p>`,
          uitwerking: String.raw`<p>\(W = 18 - 3Q - 64(3Q + 2)^{-1}\) geeft</p>
\[ \frac{\text{d}W}{\text{d}Q} = -3 - 64 \cdot -(3Q + 2)^{-2} \cdot 3 = -3 + \frac{192}{(3Q + 2)^2} \]
<p class="alt">Kan ook:</p>
<p>Met de quotiëntregel krijg je \(\dfrac{\text{d}W}{\text{d}Q} = -3 - \dfrac{0 \cdot (3Q + 2) - 64 \cdot 3}{(3Q + 2)^2} = -3 + \dfrac{192}{(3Q + 2)^2}\).</p>
\[ \frac{\text{d}W}{\text{d}Q} = 0 \Leftrightarrow \frac{192}{(3Q + 2)^2} = 3 \Leftrightarrow (3Q + 2)^2 = 64 \]
<p>Dit geeft \(3Q + 2 = 8 \Leftrightarrow Q = 2\) of \(3Q + 2 = -8 \Leftrightarrow Q = -\tfrac{10}{3}\).</p>
<p>\(Q = -\tfrac{10}{3}\) is niet mogelijk.</p>
<p>Maximale winst: \(W(2) = 18 - 6 - \dfrac{64}{8} = 4\) (\(= 400\) euro).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Ganzenborden',
      intro: String.raw`<p>Ganzenborden is een spel waarin twee of meer spelers met hun pionnen (vaak in de vorm van een gans) een parcours van genummerde velden afleggen. Het aantal velden dat een gans vooruit gaat, wordt bepaald door een worp met twee gewone dobbelstenen.</p>
<p>Er is een aantal speciale velden, zoals veld 5, veld 6, veld 9 en veld 12. In vraag a en c hoeft u geen rekening te houden met de betekenis van deze velden.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: String.raw`<p>Bert en Ernie spelen dit spel. In zijn eerste beurt landt de gans van Bert op veld 4.</p>`,
          tekst: String.raw`<p>Bereken de kans dat de gans van Ernie landt op een veld dat verder van de start ligt.</p>`,
          uitwerking: String.raw`<p>De kans dat Ernie op veld 1 landt, is 0.</p>
<p>De kans dat Ernie op veld 2 landt, is \(\tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{1}{36}\) (beide dobbelstenen op 1).</p>
<p>De kans dat Ernie op veld 3 landt, is \(2 \cdot \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{2}{36}\) (worpen 1 + 2 en 2 + 1).</p>
<p>De kans dat Ernie op veld 4 landt, is \(3 \cdot \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{3}{36}\) (worpen 1 + 3, 2 + 2 en 3 + 1).</p>
<p>De kans dat Ernie niet verder komt dan Bert is dus \(\tfrac{1}{36} + \tfrac{2}{36} + \tfrac{3}{36} = \tfrac{6}{36} = \tfrac{1}{6}\).</p>
<p>De kans dat Ernie wel verder komt dan Bert is zodoende \(1 - \tfrac{1}{6} = \tfrac{5}{6}\).</p>
<p class="alt">Kan ook:</p>
<p>Er zijn 36 even waarschijnlijke uitkomsten voor een worp met twee dobbelstenen.</p>
<p>De som van de ogen is groter dan 4 als de som van de ogen 5 t/m 12 is.</p>
<p>Dit is het geval bij \(4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 30\) uitkomsten.</p>
<p>(Ook: dit is niet het geval bij \(1 + 2 + 3 = 6\) uitkomsten (zie hierboven), dus wel bij \(36 - 6 = 30\) uitkomsten.)</p>
<p>De kans hierop is \(\tfrac{30}{36} = \tfrac{5}{6}\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Twee van de speciale velden zijn de put (veld 31) en de gevangenis (veld 52). Als een gans op één van deze velden landt, moet de speler wachten totdat een andere gans op dit veld landt. Als er maar twee spelers zijn, is er een kans van 22% dat één van de spelers in de put landt en de andere in de gevangenis. In dat geval eindigt het spel onbeslist.</p>`,
          tekst: String.raw`<p>Bereken de kans dat Bert 4 van de eerste 10 spellen wint, aangenomen dat bij elk spel iedere speler evenveel kans heeft om te winnen.</p>`,
          uitwerking: String.raw`<p>De kans dat een spel een winnaar heeft, is \(1 - 0{,}22 = 0{,}78\).</p>
<p>De kans dat Bert een spel wint, is zodoende \(\dfrac{0{,}78}{2} = 0{,}39\).</p>
<p>De kans dat Bert 4 van de 10 spellen wint, is dan</p>
\[ \binom{10}{4} \cdot 0{,}39^4 \cdot (1 - 0{,}39)^6 \approx 0{,}250298 \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Later doet Tommy ook mee met het spel.</p>`,
          tekst: String.raw`<p>Bereken de kans dat de ganzen van Bert, Ernie en Tommy in de eerste beurt van een spel alle drie op veld 7 landen.</p>`,
          uitwerking: String.raw`<p>Een speler landt op veld 7 bij 6 van de 36 mogelijke uitkomsten van de worp met twee dobbelstenen, namelijk 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2 en 6 + 1.</p>
<p>Voor iedere speler is de kans om op veld 7 te landen dus \(\tfrac{6}{36} = \tfrac{1}{6}\).</p>
<p>De kans dat elk van de drie spelers op veld 7 landt, is zodoende \(\left(\tfrac{1}{6}\right)^3 = \tfrac{1}{216} \approx 0{,}004630\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Olijfolie',
      intro: String.raw`<p>De Olivia fabriek verkoopt olijfolie in glazen flessen. De inhoud van de olijfolie in deze flessen is normaal verdeeld met een gemiddelde van \(\mu = 450\) ml en een standaardafwijking van \(\sigma = 2\) ml.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik de figuur hieronder om het percentage van deze flessen te berekenen dat tussen 448 en 451 ml olijfolie bevat.</p>
<figure class="tfig"><svg viewBox="0 0 520 250" role="img" aria-label="normale kansverdeling met de oppervlaktes tussen mu min 2 sigma, mu min anderhalve sigma, mu min sigma, mu min halve sigma, mu, mu plus sigma en mu plus 2 sigma; het vlakdeel tussen mu min anderhalve sigma en mu min sigma is gekleurd">
<path d="M155.0 190 L155.0 141.3 L158.5 137.6 L162.0 133.7 L165.5 129.7 L169.0 125.6 L172.5 121.3 L176.0 117.0 L179.5 112.6 L183.0 108.1 L186.5 103.6 L190.0 99.0 L190.0 190 Z" fill="#c7d7fb" stroke="none"/>
<line x1="10" y1="190" x2="510" y2="190" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="120" y1="190" x2="120" y2="169.7" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="155" y1="218" x2="155" y2="141.3" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="190" y1="190" x2="190" y2="99.0" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="225" y1="218" x2="225" y2="57.6" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="260" y1="190" x2="260" y2="40.0" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="330" y1="190" x2="330" y2="99.0" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="400" y1="190" x2="400" y2="169.7" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="120" y1="190" x2="120" y2="196" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="190" y1="190" x2="190" y2="196" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="260" y1="190" x2="260" y2="196" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="330" y1="190" x2="330" y2="196" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="400" y1="190" x2="400" y2="196" stroke="#9aa0b4" stroke-width="1.5"/>
<path d="M22.0 189.5 L25.5 189.5 L29.0 189.4 L32.5 189.2 L36.0 189.1 L39.5 188.9 L43.0 188.8 L46.5 188.6 L50.0 188.3 L53.5 188.1 L57.0 187.8 L60.5 187.4 L64.0 187.0 L67.5 186.6 L71.0 186.1 L74.5 185.5 L78.0 184.9 L81.5 184.2 L85.0 183.4 L88.5 182.5 L92.0 181.6 L95.5 180.5 L99.0 179.3 L102.5 178.1 L106.0 176.7 L109.5 175.1 L113.0 173.5 L116.5 171.7 L120.0 169.7 L123.5 167.6 L127.0 165.3 L130.5 162.9 L134.0 160.3 L137.5 157.6 L141.0 154.6 L144.5 151.5 L148.0 148.3 L151.5 144.9 L155.0 141.3 L158.5 137.6 L162.0 133.7 L165.5 129.7 L169.0 125.6 L172.5 121.3 L176.0 117.0 L179.5 112.6 L183.0 108.1 L186.5 103.6 L190.0 99.0 L193.5 94.5 L197.0 90.0 L200.5 85.5 L204.0 81.1 L207.5 76.8 L211.0 72.6 L214.5 68.6 L218.0 64.7 L221.5 61.1 L225.0 57.6 L228.5 54.4 L232.0 51.5 L235.5 48.9 L239.0 46.6 L242.5 44.6 L246.0 43.0 L249.5 41.7 L253.0 40.7 L256.5 40.2 L260.0 40.0 L263.5 40.2 L267.0 40.7 L270.5 41.7 L274.0 43.0 L277.5 44.6 L281.0 46.6 L284.5 48.9 L288.0 51.5 L291.5 54.4 L295.0 57.6 L298.5 61.1 L302.0 64.7 L305.5 68.6 L309.0 72.6 L312.5 76.8 L316.0 81.1 L319.5 85.5 L323.0 90.0 L326.5 94.5 L330.0 99.0 L333.5 103.6 L337.0 108.1 L340.5 112.6 L344.0 117.0 L347.5 121.3 L351.0 125.6 L354.5 129.7 L358.0 133.7 L361.5 137.6 L365.0 141.3 L368.5 144.9 L372.0 148.3 L375.5 151.5 L379.0 154.6 L382.5 157.6 L386.0 160.3 L389.5 162.9 L393.0 165.3 L396.5 167.6 L400.0 169.7 L403.5 171.7 L407.0 173.5 L410.5 175.1 L414.0 176.7 L417.5 178.1 L421.0 179.3 L424.5 180.5 L428.0 181.6 L431.5 182.5 L435.0 183.4 L438.5 184.2 L442.0 184.9 L445.5 185.5 L449.0 186.1 L452.5 186.6 L456.0 187.0 L459.5 187.4 L463.0 187.8 L466.5 188.1 L470.0 188.3 L473.5 188.6 L477.0 188.8 L480.5 188.9 L484.0 189.1 L487.5 189.2 L491.0 189.4 L494.5 189.5 L498.0 189.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<g font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">
<text x="72" y="176" font-size="11.5" font-weight="600">0,023</text>
<text x="137" y="184" font-size="11.5" font-weight="600">0,044</text>
<text x="208" y="152" font-size="11.5" font-weight="600">0,150</text>
<text x="243" y="122" font-size="11.5" font-weight="600">0,191</text>
<text x="295" y="122" font-size="11.5" font-weight="600">0,341</text>
<text x="365" y="168" font-size="11.5" font-weight="600">0,136</text>
<text x="448" y="176" font-size="11.5" font-weight="600">0,023</text>
</g>
<g font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle" font-style="italic">
<text x="120" y="212">μ − 2σ</text>
<text x="190" y="212">μ − σ</text>
<text x="260" y="212">μ</text>
<text x="330" y="212">μ + σ</text>
<text x="400" y="212">μ + 2σ</text>
<text x="155" y="236">μ − 1½σ</text>
<text x="225" y="236">μ − ½σ</text>
</g>
</svg>
<figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu - 1\tfrac{1}{2}\sigma < X < \mu - \sigma\right) = 0{,}092\).</figcaption></figure>`,
          uitwerking: String.raw`<p>\(448 = 450 - 2 = \mu - \sigma\); \(451 = 450 + 1 = \mu + \tfrac{1}{2}\sigma\).</p>
<p>19,1% van de flessen heeft een inhoud tussen \(\mu - \tfrac{1}{2}\sigma\) en \(\mu\), dus heeft ook 19,1% van de flessen een inhoud tussen \(\mu\) en \(\mu + \tfrac{1}{2}\sigma\).</p>
<p>Het percentage flessen met een inhoud tussen \(\mu - \sigma\) en \(\mu + \tfrac{1}{2}\sigma\) is dus \(15{,}0 + 19{,}1 + 19{,}1 = 34{,}1 + 19{,}1 = 53{,}2\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Bij kamertemperatuur (\(20\ ^{\circ}\text{C}\)) is de dichtheid van deze olijfolie \(920\ \text{kg/m}^3\). Dit betekent dat het gewicht van de olijfolie in een fles van Olivia normaal verdeeld is met een gemiddelde van \(\mu = 414\) g en een standaardafwijking van \(\sigma = 1{,}84\) g.<br>Het gewicht van een met olijfolie gevulde fles is normaal verdeeld met een gemiddelde van \(\mu = 500\) g en een standaardafwijking van \(\sigma = 3\) g.</p>`,
          tekst: String.raw`<p>Bereken het gemiddelde en de standaardafwijking van het gewicht van een lege fles.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\mu_{\text{totaal}} &= \mu_{\text{inhoud}} + \mu_{\text{fles}} \Leftrightarrow \mu_{\text{fles}} = \mu_{\text{totaal}} - \mu_{\text{inhoud}} = 500 - 414 = 86 \\
\sigma_{\text{totaal}}^2 &= \sigma_{\text{inhoud}}^2 + \sigma_{\text{fles}}^2 \Leftrightarrow \sigma_{\text{fles}}^2 = \sigma_{\text{totaal}}^2 - \sigma_{\text{inhoud}}^2 = 3^2 - 1{,}84^2 = 5{,}6144
\end{aligned} \]
<p>Dus \(\sigma_{\text{fles}} = \sqrt{5{,}6144} \approx 2{,}37\).</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Bij een kwaliteitscontrole wil de Olivia fabriek toetsen of de gemiddelde inhoud van de olijfolie in een fles inderdaad 450 ml is. Daartoe wordt de inhoud van 25 flessen olijfolie gemeten. Men neemt aan dat deze inhoud normaal verdeeld is met een standaardafwijking van \(\sigma = 2\) ml en men neemt als onbetrouwbaarheidsdrempel \(\alpha = 0{,}05\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 450\); \(H_1\colon \mu \neq 450\)</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als de gemiddelde inhoud van de 25 onderzochte flessen 450,7 ml is?</p>`,
          uitwerking: String.raw`<p>Als \(H_0\) waar is, is de gemiddelde inhoud \(G\) van de 25 flessen normaal verdeeld met \(\mu_G = 450\) en \(\sigma_G = \dfrac{\sigma}{\sqrt{25}} = \dfrac{2}{5}\).</p>
<p>Dit is een tweezijdige toets met \(\alpha = 0{,}05\).</p>
<p>De grens van het rechter verwerpingsgebied is dus \(g_r = \mu_G + 1{,}96\sigma_G = 450 + 1{,}96 \cdot 0{,}4 = 450{,}784\).</p>
<p>Aangezien de gevonden uitkomst tussen \(\mu_G\) en deze grens ligt, wordt de nulhypothese niet verworpen.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'UV-index en Wolfgetal',
      intro: String.raw`<p>De UV-index is een maat voor de hoeveelheid ultraviolette straling in het zonlicht die de aarde bereikt. Deze straling is de oorzaak van het verbranden van de huid. Hoe hoger de UV-index, hoe korter de tijd dat iemand aan direct zonlicht kan worden blootgesteld voordat de huid verbrandt, zie de tabel hieronder.</p>
<table class="ttab"><thead><tr><th>UV-index (\(U\))</th><th>2</th><th>5</th><th>7</th></tr></thead><tbody><tr><td>Minuten totdat de huid verbrandt (\(m\))</td><td>50</td><td>20</td><td>15</td></tr></tbody></table>
<p>Het is duidelijk dat het verband tussen de variabelen \(U\) en \(m\) niet lineair is.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Onderzoek of er een exponentieel verband bestaat tussen \(U\) en \(m\).</p>`,
          uitwerking: String.raw`<p>Bij een exponentiële grafiek door de punten \((2, 50)\) en \((5, 20)\) geldt</p>
\[ 20 = 50 \cdot g^3 \Leftrightarrow g^3 = 0{,}4 \Leftrightarrow g = 0{,}4^{\frac{1}{3}} \approx 0{,}7368 \]
<p>Bij een exponentiële grafiek door de punten \((5, 20)\) en \((7, 15)\) geldt</p>
\[ 15 = 20 \cdot g^2 \Leftrightarrow g^2 = 0{,}75 \Leftrightarrow g = 0{,}75^{\frac{1}{2}} \approx 0{,}8660 \]
<p>Deze groeifactoren zijn niet gelijk, dus er is geen exponentieel verband.</p>
<p class="alt">Kan ook:</p>
<p>Bij een exponentiële grafiek door de punten \((2, 50)\) en \((5, 20)\) geldt</p>
\[ 20 = 50 \cdot g^3 \Leftrightarrow g^3 = 0{,}4 \Leftrightarrow g = 0{,}4^{\frac{1}{3}} \approx 0{,}7368 \]
<p>Voor \(U = 7\) geeft dit: \(m = 20 \cdot g^2 \approx 20 \cdot 0{,}7368^2 \approx 10{,}9\).</p>
<p>Dit is niet gelijk aan \(m = 15\), dus er is geen exponentieel verband.</p>`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>In Nederland is de gemiddelde waarde van de UV-index minimaal in januari en maximaal in juli. Dit gemiddelde kan worden benaderd met een formule van de vorm</p>
\[ U = a + b\sin\bigl(c(t - d)\bigr) \]
<p>In deze formule is \(t\) de tijd in maanden met \(t = 0\) op 1 januari.</p>`,
          tekst: String.raw`<p>Bepaal de waarden van \(a\), \(b\), \(c\) en \(d\) in deze formule als gegeven wordt dat de minimale waarde \(U = 0{,}4\) op 1 januari bereikt wordt en dat de maximale waarde \(U = 7{,}0\) op 1 juli bereikt wordt.<br>Verklaar uw antwoorden.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
a &= \text{evenwichtsstand} = \frac{\text{maximum} + \text{minimum}}{2} = \frac{7{,}0 + 0{,}4}{2} = 3{,}7 \\
b &= \text{amplitude} = \text{maximum} - \text{evenwichtsstand} = 7{,}0 - 3{,}7 = 3{,}3 \quad \left( = \text{evenwichtsstand} - \text{minimum} = \frac{\text{maximum} - \text{minimum}}{2} \right) \\
c &= \frac{2\pi}{\text{periode}} = \frac{2\pi}{12} = \frac{1}{6}\pi
\end{aligned} \]
<p>Op \(t = 0\) geldt \(\sin\bigl(c(t - d)\bigr) = -1\).</p>
<p>Dit geeft \(-cd = -\tfrac{1}{2}\pi \Leftrightarrow \tfrac{1}{6}\pi \cdot d = \tfrac{1}{2}\pi\) of \(-cd = \tfrac{3}{2}\pi \Leftrightarrow -\tfrac{1}{6}\pi \cdot d = \tfrac{3}{2}\pi\).</p>
<p>Hieruit volgt \(d = 3\) of \(d = -9\).</p>
<p class="alt">Kan ook (voor de berekening van \(d\)):</p>
<p>De grafiek van \(U\) gaat stijgend door de evenwichtsstand op \(t = \tfrac{1}{4} \cdot \text{periode} = \tfrac{1}{4} \cdot 12 = 3\).</p>
<p>Op dat moment geldt \(t - d = 0 \Leftrightarrow d = t = 3\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Het Wolfgetal is een maat voor het aantal zonnevlekken op de oppervlakte van de Zon. Dit getal kan worden benaderd door de formule</p>
\[ W = 87 + 73 \cdot \sin\left(\frac{2\pi}{11}(t - 2{,}75)\right) \]
<p>In deze formule is \(t\) de tijd in jaren met \(t = 0\) op 1 januari 1976.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de jaren tussen 1976 en 2023 waarin het Wolfgetal volgens deze formule maximaal was.</p>`,
          uitwerking: String.raw`<p>\(W\) is maximaal als \(\sin\left(\dfrac{2\pi}{11}(t - 2{,}75)\right) = 1 = \sin\left(\tfrac{1}{2}\pi\right)\).</p>
<p>Dit geeft \(\dfrac{2\pi}{11}(t - 2{,}75) = \tfrac{1}{2}\pi \Leftrightarrow t - 2{,}75 = 2{,}75 \Leftrightarrow t = 5{,}5\).</p>
\[ \text{periode} = \frac{2\pi}{c} = \frac{2\pi}{\frac{2\pi}{11}} = 11 \]
<p>Het Wolfgetal was \(5\tfrac{1}{2}\) jaar na 1 januari 1976 maximaal, dat is in 1981, en verder telkens na 11 jaar, dus in 1992, 2003 en 2014.</p>
<p class="alt">Kan ook:</p>
<p>De periode is 11 (zie hierboven). Het maximum wordt bereikt op \(t - 2{,}75 = \tfrac{1}{4} \cdot \text{periode}\).</p>
<p>Dit geeft (net als hierboven) \(t - 2{,}75 = 2{,}75 \Leftrightarrow t = 5{,}5\), enzovoort.</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Een warm huis',
      intro: String.raw`<p>Eén van de eerste dingen die Rob doet als hij terugkomt van een vakantie in de winter is het aanzetten van de verwarming in zijn woonkamer. Vanaf dat moment wordt de temperatuur in deze kamer gegeven door de formule</p>
\[ T = 4 \cdot (5 - 3 \cdot \text{e}^{-0{,}5t}) \]
<p>In deze formule is \(T\) de temperatuur in \(^{\circ}\text{C}\) en is \(t\) de tijd in uren, met \(t = 0\) op het moment dat Rob de verwarming aan zet.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het percentage waarmee de waarde van \(T\) toeneemt tussen \(t = 0\) en \(t = 2\).</p>`,
          uitwerking: String.raw`<p>Op \(t = 0\) geldt \(T = 4 \cdot (5 - 3 \cdot \text{e}^{0}) = 4 \cdot (5 - 3 \cdot 1) = 4 \cdot 2 = 8\).</p>
<p>Op \(t = 2\) geldt \(T = 4 \cdot (5 - 3 \cdot \text{e}^{-1}) \approx 15{,}585\).</p>
<p>Groeipercentage \(= \dfrac{15{,}585 - 8}{8} \times 100 = 94{,}818\) (ofwel een groei met 95%).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik de afgeleide \(\dfrac{\text{d}T}{\text{d}t}\) om algebraïsch de snelheid in \(^{\circ}\text{C}\) per uur te berekenen waarmee de waarde van \(T\) toeneemt op \(t = 1\).</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}T}{\text{d}t} = 4 \cdot -3 \cdot \text{e}^{-0{,}5t} \cdot -0{,}5 = 6 \cdot \text{e}^{-0{,}5t} \]
<p>\(t = 1\) geeft \(\dfrac{\text{d}T}{\text{d}t} = 6 \cdot \text{e}^{-0{,}5} \approx 3{,}6\) graden per uur.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop de temperatuur \(16\ ^{\circ}\text{C}\) is.<br>Geef uw antwoord in minuten nauwkeurig.</p>`,
          uitwerking: String.raw`\[ T = 16 \Leftrightarrow 4(5 - 3\text{e}^{-0{,}5t}) = 16 \Leftrightarrow 5 - 3\text{e}^{-0{,}5t} = 4 \Leftrightarrow 3\text{e}^{-0{,}5t} = 1 \Leftrightarrow \text{e}^{-0{,}5t} = \frac{1}{3} \]
<p>Dit geeft \(-0{,}5t = \ln\left(\tfrac{1}{3}\right) \Leftrightarrow t = \dfrac{\ln\left(\frac{1}{3}\right)}{-0{,}5} \approx 2{,}197\) uur.</p>
<p>Dat is 2 uur en 12 minuten (ofwel 132 minuten).</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Bereken de maximale temperatuur in de woonkamer van Rob volgens de hierboven gegeven formule.</p>`,
          uitwerking: String.raw`<p>Als \(t \to \infty\) wordt \(\text{e}^{-0{,}5t}\) vrijwel 0.</p>
<p>De maximale temperatuur is zodoende \(4(5 - 0) = 20\) graden.</p>`,
        },
      ],
    },
  ],
};
