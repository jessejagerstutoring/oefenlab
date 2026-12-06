/* Voorbeeldtentamen Wiskunde A, 16 december 2024. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T19 = {
  nr: 19,
  datum: '16 december 2024',
  duur: 180,
  cijfer: { deler: 9, plus: 1 },
  puntentabel: { 1: 15, 2: 16, 3: 9, 4: 16, 5: 12, 6: 13 },
  opgaven: [
    {
      nr: 1,
      titel: 'Algebraïsche vaardigheden',
      instructie: String.raw`<p>Bij het algebraïsch uitwerken van opgaven moet de berekening volledig op papier worden gegeven. Het aflezen van functiewaarden uit een al dan niet met een rekenmachine gemaakte tabel is geen algebraïsche berekening. De rekenmachine mag wel gebruikt worden voor eenvoudige berekeningen en voor het benaderen van getallen zoals \(\sqrt{2}\) en \(\log(3)\).</p><p>Tenzij anders vermeld, dienen alle berekeningen in dit tentamen algebraïsch te worden uitgewerkt.</p>`,
      intro: String.raw``,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>De functie \(f\) wordt gegeven door \(f(x) = x^4 + x^3 - 30x^2\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de \(x\)-coördinaten van de snijpunten van de grafiek van \(f\) met de \(x\)-as.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = 0 &\Leftrightarrow x^4 + x^3 - 30x^2 = 0 \Leftrightarrow x^2(x^2 + x - 30) = 0 \Leftrightarrow x^2(x - 5)(x + 6) = 0 \\
&\Leftrightarrow x = 0 \vee x = 5 \vee x = -6
\end{aligned} \]
<p class="alt">Kan ook:</p>
\[ x = 0 \vee x = \frac{-1 \pm \sqrt{1 - 4 \cdot 1 \cdot (-30)}}{2} = \frac{-1 \pm \sqrt{121}}{2} = \frac{-1 \pm 11}{2} \]`,
        },
        {
          deel: 'b',
          punten: 6,
          voor: String.raw`<p>De functie \(g\) wordt gegeven door</p>
\[ g(x) = \frac{2x + 3}{x^2 + 2x + 3} \]`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van de punten op de grafiek van \(g\) waarin de raaklijn aan deze grafiek horizontaal loopt.</p>`,
          uitwerking: String.raw`\[ g'(x) = \frac{2(x^2 + 2x + 3) - (2x + 3)(2x + 2)}{(x^2 + 2x + 3)^2} \]
\[ \begin{aligned}
g'(x) = 0 &\Leftrightarrow 2(x^2 + 2x + 3) - (2x + 3)(2x + 2) = 0 \\
&\Leftrightarrow 2x^2 + 4x + 6 - (4x^2 + 10x + 6) = 0 \\
&\Leftrightarrow 2x^2 + 4x + 6 - 4x^2 - 10x - 6 = 0 \Leftrightarrow -2x^2 - 6x = 0 \\
&\Leftrightarrow x(-2x - 6) = 0 \Leftrightarrow x = 0 \vee -2x - 6 = 0 \Leftrightarrow x = 0 \vee x = -3
\end{aligned} \]
\[ g(0) = \frac{3}{3} = 1, \quad g(-3) = \frac{-3}{6} = -\frac{1}{2} \]
<p>De punten zijn \((0,\ 1)\) en \(\left(-3,\ -\frac{1}{2}\right)\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>De functie \(h\) wordt gegeven door \(h(x) = 5 \cdot 4^{x+2} + 25\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de waarde van \(x\) waarvoor geldt \(h(x) = 225\).<br>Geef het antwoord afgerond op twee cijfers achter de komma.</p>`,
          uitwerking: String.raw`\[ h(x) = 225 \Leftrightarrow 5 \cdot 4^{x+2} + 25 = 225 \Leftrightarrow 5 \cdot 4^{x+2} = 200 \Leftrightarrow 4^{x+2} = 40 \]
<p>Dit geeft</p>
\[ x + 2 = {}^{4}\!\log(40) \Leftrightarrow x = {}^{4}\!\log(40) - 2 \approx 0{,}66 \]
<p class="alt">Kan ook:</p>
\[ \begin{aligned}
h(x) = 225 &\Leftrightarrow 5 \cdot 4^{x+2} + 25 = 225 \Leftrightarrow 5 \cdot 4^x \cdot 4^2 + 25 = 225 \Leftrightarrow 5 \cdot 4^x \cdot 16 + 25 = 225 \\
&\Leftrightarrow 80 \cdot 4^x + 25 = 225 \Leftrightarrow 80 \cdot 4^x = 200 \Leftrightarrow 4^x = 2{,}5
\end{aligned} \]
<p>Dit geeft \(x = {}^{4}\!\log(2{,}5) \approx 0{,}66\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Winstgevende zomerjurken',
      intro: String.raw`<p>Een modeontwerpster presenteert regelmatig nieuwe ontwerpen voor zomerjurken, die zij vervolgens op bestelling produceert. Het aantal bestellingen \(Q\) van een ontwerp is uitsluitend afhankelijk van de prijs in euro’s \(P\). Hiervoor geldt de formule</p>
\[ Q = \sqrt{90\,000 - P^2} \]
<p>De kosten in euro’s \(K\) voor het ontwerpen en produceren van de jurken zijn afhankelijk van het aantal geproduceerde jurken, dat zoals gezegd gelijk is aan het aantal bestelde jurken \(Q\). Hiervoor geldt de formule</p>
\[ K = 35 \cdot (400 + 3Q) \]
<p>De winst in euro’s \(W\) van de ontwerpster op een ontwerp, dat is de opbrengst van de verkoop van de jurken \((= PQ)\) minus de kosten voor het ontwerpen en produceren, wordt gegeven door</p>
\[ W = (P - 105) \cdot \sqrt{90\,000 - P^2} - 14\,000 \]
<p>In de figuur hieronder ziet u een deel van de grafiek die het verband tussen \(W\) en \(P\) weergeeft.</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Grafiek van de winst W tegen de prijs P: de grafiek stijgt, snijdt de P-as, bereikt een top en daalt dan steil tot het eindpunt bij P = 300"><line x1="30" y1="110" x2="500" y2="110" stroke="#9aa0b4" stroke-width="1.5"/><path d="M492 106 L500 110 L492 114" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><line x1="70" y1="295" x2="70" y2="10" stroke="#9aa0b4" stroke-width="1.5"/><path d="M66 18 L70 10 L74 18" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><text x="78" y="22" font-size="14" font-weight="700" fill="#4b4f63">W</text><text x="488" y="100" font-size="14" font-weight="700" fill="#4b4f63">P</text><path d="M170.6 286 L172.1 283.4 L173.5 280.7 L174.9 278.1 L176.4 275.5 L177.8 272.9 L179.2 270.3 L180.7 267.7 L182.1 265.2 L183.5 262.6 L184.9 260.1 L186.3 257.6 L187.7 255.1 L189.1 252.5 L190.5 250.1 L191.9 247.6 L193.3 245.1 L194.7 242.7 L196.1 240.2 L197.5 237.8 L198.8 235.4 L200.2 233 L201.6 230.6 L202.9 228.2 L204.3 225.8 L205.7 223.5 L207 221.1 L208.4 218.8 L209.7 216.5 L211.1 214.2 L212.4 211.9 L213.7 209.6 L215.1 207.3 L216.4 205.1 L217.7 202.8 L219 200.6 L220.4 198.4 L221.7 196.2 L223 194 L224.3 191.8 L225.6 189.7 L226.9 187.5 L228.2 185.4 L229.5 183.3 L230.8 181.2 L232.1 179.1 L233.3 177 L234.6 174.9 L235.9 172.9 L237.2 170.8 L238.4 168.8 L239.7 166.8 L241 164.8 L242.2 162.8 L243.5 160.9 L244.7 158.9 L246 157 L247.2 155 L248.5 153.1 L249.7 151.2 L250.9 149.3 L252.2 147.5 L253.4 145.6 L254.6 143.8 L255.8 142 L257 140.1 L258.2 138.3 L259.4 136.6 L260.6 134.8 L261.8 133 L263 131.3 L264.2 129.6 L265.4 127.9 L266.6 126.2 L267.8 124.5 L269 122.8 L270.1 121.2 L271.3 119.5 L272.5 117.9 L273.6 116.3 L274.8 114.7 L276 113.1 L277.1 111.6 L278.3 110 L279.4 108.5 L280.5 106.9 L281.7 105.4 L282.8 103.9 L283.9 102.5 L285.1 101 L286.2 99.6 L287.3 98.1 L288.4 96.7 L289.5 95.3 L290.6 93.9 L291.8 92.5 L292.9 91.2 L294 89.8 L295 88.5 L296.1 87.2 L297.2 85.9 L298.3 84.6 L299.4 83.3 L300.5 82.1 L301.5 80.8 L302.6 79.6 L303.7 78.4 L304.7 77.2 L305.8 76 L306.8 74.8 L307.9 73.7 L308.9 72.5 L310 71.4 L311 70.3 L312.1 69.2 L313.1 68.1 L314.1 67.1 L315.1 66 L316.2 65 L317.2 63.9 L318.2 62.9 L319.2 61.9 L320.2 61 L321.2 60 L322.2 59 L323.2 58.1 L324.2 57.2 L325.2 56.3 L326.2 55.4 L327.2 54.5 L328.2 53.7 L329.1 52.8 L330.1 52 L331.1 51.2 L332 50.4 L333 49.6 L333.9 48.8 L334.9 48 L335.8 47.3 L336.8 46.5 L337.7 45.8 L338.7 45.1 L339.6 44.4 L340.5 43.8 L341.5 43.1 L342.4 42.5 L343.3 41.8 L344.2 41.2 L345.1 40.6 L346.1 40 L347 39.4 L347.9 38.9 L348.8 38.3 L349.7 37.8 L350.5 37.3 L351.4 36.8 L352.3 36.3 L353.2 35.8 L354.1 35.3 L355 34.9 L355.8 34.4 L356.7 34 L357.6 33.6 L358.4 33.2 L359.3 32.8 L360.1 32.5 L361 32.1 L361.8 31.8 L362.7 31.4 L363.5 31.1 L364.3 30.8 L365.2 30.5 L366 30.3 L366.8 30 L367.6 29.8 L368.4 29.5 L369.2 29.3 L370.1 29.1 L370.9 28.9 L371.7 28.7 L372.5 28.6 L373.3 28.4 L374 28.3 L374.8 28.2 L375.6 28 L376.4 27.9 L377.2 27.9 L377.9 27.8 L378.7 27.7 L379.5 27.7 L380.2 27.6 L381 27.6 L381.8 27.6 L382.5 27.6 L383.2 27.6 L384 27.6 L384.7 27.7 L385.5 27.7 L386.2 27.8 L386.9 27.9 L387.7 28 L388.4 28.1 L389.1 28.2 L389.8 28.3 L390.5 28.5 L391.2 28.6 L391.9 28.8 L392.6 28.9 L393.3 29.1 L394 29.3 L394.7 29.5 L395.4 29.8 L396.1 30 L396.8 30.2 L397.4 30.5 L398.1 30.8 L398.8 31.1 L399.4 31.4 L400.1 31.7 L400.7 32 L401.4 32.3 L402 32.6 L402.7 33 L403.3 33.4 L404 33.7 L404.6 34.1 L405.2 34.5 L405.9 34.9 L406.5 35.3 L407.1 35.8 L407.7 36.2 L408.3 36.7 L409 37.1 L409.6 37.6 L410.2 38.1 L410.8 38.6 L411.4 39.1 L411.9 39.6 L412.5 40.1 L413.1 40.7 L413.7 41.2 L414.3 41.8 L414.8 42.4 L415.4 42.9 L416 43.5 L416.5 44.1 L417.1 44.7 L417.7 45.3 L418.2 46 L418.8 46.6 L419.3 47.3 L419.8 47.9 L420.4 48.6 L420.9 49.3 L421.4 50 L422 50.7 L422.5 51.4 L423 52.1 L423.5 52.8 L424 53.6 L424.6 54.3 L425.1 55.1 L425.6 55.8 L426.1 56.6 L426.5 57.4 L427 58.2 L427.5 59 L428 59.8 L428.5 60.6 L429 61.4 L429.4 62.3 L429.9 63.1 L430.4 64 L430.8 64.8 L431.3 65.7 L431.7 66.6 L432.2 67.5 L432.6 68.4 L433.1 69.3 L433.5 70.2 L434 71.1 L434.4 72.1 L434.8 73 L435.2 73.9 L435.7 74.9 L436.1 75.9 L436.5 76.8 L436.9 77.8 L437.3 78.8 L437.7 79.8 L438.1 80.8 L438.5 81.8 L438.9 82.8 L439.3 83.8 L439.7 84.9 L440.1 85.9 L440.4 86.9 L440.8 88 L441.2 89 L441.6 90.1 L441.9 91.2 L442.3 92.3 L442.6 93.3 L443 94.4 L443.3 95.5 L443.7 96.6 L444 97.8 L444.4 98.9 L444.7 100 L445 101.1 L445.4 102.3 L445.7 103.4 L446 104.6 L446.3 105.7 L446.6 106.9 L446.9 108.1 L447.2 109.2 L447.5 110.4 L447.8 111.6 L448.1 112.8 L448.4 114 L448.7 115.2 L449 116.4 L449.3 117.6 L449.6 118.8 L449.8 120.1 L450.1 121.3 L450.4 122.5 L450.6 123.8 L450.9 125 L451.1 126.3 L451.4 127.5 L451.6 128.8 L451.9 130 L452.1 131.3 L452.4 132.6 L452.6 133.9 L452.8 135.2 L453 136.4 L453.3 137.7 L453.5 139 L453.7 140.3 L453.9 141.6 L454.1 142.9 L454.3 144.3 L454.5 145.6 L454.7 146.9 L454.9 148.2 L455.1 149.5 L455.3 150.9 L455.5 152.2 L455.7 153.5 L455.8 154.9 L456 156.2 L456.2 157.6 L456.3 158.9 L456.5 160.3 L456.7 161.7 L456.8 163 L457 164.4 L457.1 165.7 L457.2 167.1 L457.4 168.5 L457.5 169.9 L457.7 171.2 L457.8 172.6 L457.9 174 L458 175.4 L458.1 176.8 L458.3 178.2 L458.4 179.6 L458.5 181 L458.6 182.4 L458.7 183.7 L458.8 185.2 L458.9 186.6 L459 188 L459 189.4 L459.1 190.8 L459.2 192.2 L459.3 193.6 L459.3 195 L459.4 196.4 L459.5 197.8 L459.5 199.2 L459.6 200.7 L459.6 202.1 L459.7 203.5 L459.7 204.9 L459.8 206.3 L459.8 207.8 L459.9 209.2 L459.9 210.6 L459.9 212 L459.9 213.5 L460 214.9 L460 216.3 L460 217.7 L460 219.1 L460 220.6 L460 222" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Laat zien hoe de formule voor \(W\) volgt uit de formules voor \(Q\) en \(K\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
W &= \text{opbrengst} - \text{kosten} = PQ - 35(400 + 3Q) \\
&= PQ - 14\,000 - 105Q = PQ - 105Q - 14\,000 = (P - 105)Q - 14\,000 \\
&= (P - 105) \cdot \sqrt{90\,000 - P^2} - 14\,000
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de winst als er 84 jurken besteld worden.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
Q = 84 &\Leftrightarrow \sqrt{90\,000 - P^2} = 84 \Leftrightarrow 90\,000 - P^2 = 84^2 \\
&\Leftrightarrow P^2 = 90\,000 - 84^2 = 90\,000 - 7056 = 82\,944 \Rightarrow P = \sqrt{82\,944} = 288
\end{aligned} \]
<p>Dit geeft \(W = (288 - 105) \cdot 84 - 14\,000 = 1372\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>De afgeleide van de winstfunctie kan geschreven worden als</p>
\[ \frac{\text{d}W}{\text{d}P} = \frac{90\,000 - 2P^2 + 105P}{\sqrt{90\,000 - P^2}} \]`,
          tekst: String.raw`<p>Toon dit aan.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\frac{\text{d}W}{\text{d}P} &= \sqrt{90\,000 - P^2} + (P - 105) \cdot \frac{-2P}{2\sqrt{90\,000 - P^2}} = \sqrt{90\,000 - P^2} - \frac{(P - 105)P}{\sqrt{90\,000 - P^2}} \\
&= \frac{90\,000 - P^2}{\sqrt{90\,000 - P^2}} - \frac{P^2 - 105P}{\sqrt{90\,000 - P^2}} = \frac{90\,000 - P^2 - P^2 + 105P}{\sqrt{90\,000 - P^2}} = \frac{90\,000 - 2P^2 + 105P}{\sqrt{90\,000 - P^2}}
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de prijs waarbij de winst op een ontwerp maximaal is.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
\frac{\text{d}W}{\text{d}P} = 0 &\Leftrightarrow 90\,000 - 2P^2 + 105P = 0 \Leftrightarrow 2P^2 - 105P - 90\,000 = 0 \\
&\Leftrightarrow P = \frac{105 \pm \sqrt{105^2 + 4 \cdot 2 \cdot 90\,000}}{2 \cdot 2} = \frac{105 \pm 855}{4}
\end{aligned} \]
<p>De enige positieve oplossing is \(P = \frac{105 + 855}{4} = 240\).</p>`,
        },
        {
          deel: 'e',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Wat is de maximaal mogelijke prijs die de modeontwerpster volgens bovenstaande formules voor een jurk kan vragen?</p>`,
          uitwerking: String.raw`<p>De formules voor \(Q\) en \(W\) gelden alleen als \(90\,000 - P^2 \ge 0\), dat is als \(P^2 \le 90\,000\).</p>
<p>\(P = \sqrt{90\,000} = 300\) is dus de maximaal mogelijke waarde voor \(P\).</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Een omgekeerde verkeersdrempel',
      intro: String.raw`<p>In sommige fietspaden ligt, om de snelheid van de fietsers te beperken, een dubbele uitholling, die werkt als een omgekeerde verkeersdrempel.<br>Hiernaast ziet u zo’n uitholling op het Statenpad in Ede.</p>
<figure class="tfig"><img src="../content/wiskunde-a/tentamens/img/T19-3.png" alt="Foto van een fietspad met een dubbele uitholling, gemarkeerd met witte strepen"></figure>
<p>Deze dubbele uitholling heeft de vorm van een sinusfunctie. De afstand tussen het begin en het eind van de dubbele uitholling is 250 cm.<br>De diepste punten van de dubbele uitholling liggen op 20 cm onder het originele niveau van het fietspad. Zie de figuur hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 520 110" role="img" aria-label="Doorsnede van de dubbele uitholling: de grafiek van H begint bij x = 0 op niveau 0, daalt tot 20 cm onder het fietspad, stijgt weer tot 0, daalt opnieuw tot 20 cm eronder en komt bij x = 250 terug op 0"><line x1="12.5" y1="40" x2="510" y2="40" stroke="#9aa0b4" stroke-width="1.5"/><path d="M502 36 L510 40 L502 44" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><line x1="80" y1="100" x2="80" y2="6" stroke="#9aa0b4" stroke-width="1.5"/><path d="M76 14 L80 6 L84 14" fill="none" stroke="#9aa0b4" stroke-width="1.5"/><text x="86" y="16" font-size="13" font-weight="700" fill="#4b4f63">H</text><text x="500" y="30" font-size="13" font-weight="700" fill="#4b4f63">x</text><text x="70" y="56" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">0</text><text x="455" y="56" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">250</text><path d="M20 40 L80 40 L81.9 40 L83.8 40.1 L85.6 40.3 L87.5 40.5 L89.4 40.7 L91.2 41.1 L93.1 41.4 L95 41.9 L96.9 42.3 L98.8 42.9 L100.6 43.4 L102.5 44.1 L104.4 44.7 L106.2 45.4 L108.1 46.2 L110 47 L111.9 47.8 L113.8 48.6 L115.6 49.5 L117.5 50.4 L119.4 51.3 L121.2 52.2 L123.1 53.1 L125 54.1 L126.9 55 L128.8 55.9 L130.6 56.9 L132.5 57.8 L134.4 58.7 L136.2 59.6 L138.1 60.5 L140 61.4 L141.9 62.2 L143.8 63 L145.6 63.8 L147.5 64.6 L149.4 65.3 L151.2 65.9 L153.1 66.6 L155 67.1 L156.9 67.7 L158.8 68.1 L160.6 68.6 L162.5 68.9 L164.4 69.3 L166.2 69.5 L168.1 69.7 L170 69.9 L171.9 70 L173.8 70 L175.6 70 L177.5 69.9 L179.4 69.7 L181.2 69.5 L183.1 69.3 L185 68.9 L186.9 68.6 L188.8 68.1 L190.6 67.7 L192.5 67.1 L194.4 66.6 L196.2 65.9 L198.1 65.3 L200 64.6 L201.9 63.8 L203.8 63 L205.6 62.2 L207.5 61.4 L209.4 60.5 L211.2 59.6 L213.1 58.7 L215 57.8 L216.9 56.9 L218.8 55.9 L220.6 55 L222.5 54.1 L224.4 53.1 L226.2 52.2 L228.1 51.3 L230 50.4 L231.9 49.5 L233.8 48.6 L235.6 47.8 L237.5 47 L239.4 46.2 L241.2 45.4 L243.1 44.7 L245 44.1 L246.9 43.4 L248.8 42.9 L250.6 42.3 L252.5 41.9 L254.4 41.4 L256.2 41.1 L258.1 40.7 L260 40.5 L261.9 40.3 L263.8 40.1 L265.6 40 L267.5 40 L269.4 40 L271.2 40.1 L273.1 40.3 L275 40.5 L276.9 40.7 L278.8 41.1 L280.6 41.4 L282.5 41.9 L284.4 42.3 L286.2 42.9 L288.1 43.4 L290 44.1 L291.9 44.7 L293.8 45.4 L295.6 46.2 L297.5 47 L299.4 47.8 L301.2 48.6 L303.1 49.5 L305 50.4 L306.9 51.3 L308.8 52.2 L310.6 53.1 L312.5 54.1 L314.4 55 L316.2 55.9 L318.1 56.9 L320 57.8 L321.9 58.7 L323.8 59.6 L325.6 60.5 L327.5 61.4 L329.4 62.2 L331.2 63 L333.1 63.8 L335 64.6 L336.9 65.3 L338.8 65.9 L340.6 66.6 L342.5 67.1 L344.4 67.7 L346.2 68.1 L348.1 68.6 L350 68.9 L351.9 69.3 L353.8 69.5 L355.6 69.7 L357.5 69.9 L359.4 70 L361.2 70 L363.1 70 L365 69.9 L366.9 69.7 L368.8 69.5 L370.6 69.3 L372.5 68.9 L374.4 68.6 L376.2 68.1 L378.1 67.7 L380 67.1 L381.9 66.6 L383.8 65.9 L385.6 65.3 L387.5 64.6 L389.4 63.8 L391.2 63 L393.1 62.2 L395 61.4 L396.9 60.5 L398.8 59.6 L400.6 58.7 L402.5 57.8 L404.4 56.9 L406.2 55.9 L408.1 55 L410 54.1 L411.9 53.1 L413.8 52.2 L415.6 51.3 L417.5 50.4 L419.4 49.5 L421.2 48.6 L423.1 47.8 L425 47 L426.9 46.2 L428.8 45.4 L430.6 44.7 L432.5 44.1 L434.4 43.4 L436.2 42.9 L438.1 42.3 L440 41.9 L441.9 41.4 L443.8 41.1 L445.6 40.7 L447.5 40.5 L449.4 40.3 L451.2 40.1 L453.1 40 L455 40 L492.5 40" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>
<p>Bij deze figuur past een formule van de vorm \(H = a + b\sin(c(x - d))\) met \(H\) en \(x\) in cm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de waarden van \(a\), \(b\), \(c\) en \(d\) in deze formule.</p>`,
          uitwerking: String.raw`\[ a = \text{evenwichtsstand} = \frac{-20}{2} = -10; \quad b = \text{amplitude} = \frac{20}{2} = 10 \]
\[ \text{periode} = \frac{250}{2} = 125 \]
\[ \text{periode} = \frac{2\pi}{c} \Leftrightarrow c = \frac{2\pi}{\text{periode}} = \frac{2\pi}{125} = 0{,}016\pi \]
<p>De grafiek gaat op \(\frac{3}{4}\) periode stijgend door de evenwichtsstand, dus \(d = \frac{3}{4} \cdot 125 = 93{,}75\).</p>
<p class="alt">Kan ook:</p>
<p>De sinusoïde gaat op \(\frac{1}{4}\) periode vóór \(x = 0\) stijgend door de evenwichtsstand. Dit geeft \(d = -\frac{1}{4} \cdot 125 = -31{,}25\).</p>
<p>Of met</p>
\[ 0{,}016\pi(0 - d) = \tfrac{1}{2}\pi \Leftrightarrow d = -\frac{0{,}5}{0{,}016} = -31{,}25 \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Als \(x = 15{,}8\) ligt het fietspad 3,0 cm onder zijn originele niveau.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de andere drie waarden van \(x\) waarvoor geldt dat het fietspad 3,0 cm onder zijn originele niveau ligt.</p>`,
          uitwerking: String.raw`<p>1 periode na \(x = 15{,}8\) is \(H\) ook gelijk aan \(-3{,}0\), dat is als \(x = 15{,}8 + 125 = 140{,}8\).</p>
<p>De andere twee punten liggen 15,8 cm vóór de toppen bij \(x = 125\) en \(x = 250\).</p>
<p>Dat is bij \(x = 125 - 15{,}8 = 109{,}2\) en bij \(x = 250 - 15{,}8 = 234{,}2\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Chocoladereepjes',
      intro: String.raw`<p>Een supermarkt verkoopt mini chocoladereepjes in zakjes. In ieder zakje zitten 4 reepjes melkchocolade, 3 reepjes pure chocolade en 2 reepjes witte chocolade.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: String.raw`<p>Erik koopt één van deze zakjes en hij eet drie willekeurige reepjes uit dit zakje op.</p>`,
          tekst: String.raw`<p>Bereken de kans dat Erik precies één reepje van iedere soort opeet.</p>`,
          uitwerking: String.raw`\[ P(\text{eerste melk, tweede puur, derde wit}) = \frac{4}{9} \cdot \frac{3}{8} \cdot \frac{2}{7} = \frac{1}{21} \]
<p>Er zijn \(3! = 6\) volgordes waarin de soorten gekozen kunnen worden, alle met dezelfde kans.</p>
<p>De gevraagde kans is dus \(6 \cdot \frac{1}{21} = \frac{2}{7}\ (\approx 0{,}2857)\).</p>
<p class="alt">Kan ook:</p>
\[ \frac{\binom{4}{1} \cdot \binom{3}{1} \cdot \binom{2}{1}}{\binom{9}{3}} = \frac{4 \cdot 3 \cdot 2}{84} = \frac{2}{7} \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat Erik tenminste één reepje witte chocolade opeet.</p>`,
          uitwerking: String.raw`\[ P(\text{geen wit}) = \frac{7}{9} \cdot \frac{6}{8} \cdot \frac{5}{7} = \frac{5}{12} \]
\[ P(\text{tenminste één wit}) = 1 - P(\text{geen wit}) = 1 - \frac{5}{12} = \frac{7}{12}\ (\approx 0{,}5833) \]
<p class="alt">Kan ook:</p>
\[ P(\text{één wit}) = 3 \cdot \frac{2}{9} \cdot \frac{7}{8} \cdot \frac{6}{7} = \frac{1}{2}; \quad P(\text{twee wit}) = 3 \cdot \frac{2}{9} \cdot \frac{1}{8} \cdot \frac{7}{7} = \frac{1}{12} \]
\[ P(\text{tenminste één wit}) = \frac{1}{2} + \frac{1}{12} = \frac{7}{12} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Martin koopt 10 van deze zakjes en hij eet één willekeurig reepje uit elk van deze 10 zakjes op.</p>`,
          tekst: String.raw`<p>Bereken de kans dat Martin precies 5 reepjes melkchocolade opeet.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal melkchocoladereepjes dat Martin pakt, is binomiaal verdeeld met \(n = 10\) en \(p = \frac{4}{9}\).</p>
\[ P(X = 5) = \binom{10}{5} \cdot \left(\frac{4}{9}\right)^5 \cdot \left(\frac{5}{9}\right)^5 \approx 0{,}2313 \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de verwachtingswaarde en de standaardafwijking van het aantal reepjes witte chocolade dat Martin opeet.</p>`,
          uitwerking: String.raw`<p>\(X\), het aantal reepjes witte chocolade dat Martin pakt, is binomiaal verdeeld met \(n = 10\) en \(p = \frac{2}{9}\).</p>
\[ E(X) = np = 10 \cdot \frac{2}{9} = \frac{20}{9}\ (\approx 2{,}2222) \]
\[ \sigma(X) = \sqrt{n \cdot p \cdot (1 - p)} = \sqrt{10 \cdot \frac{2}{9} \cdot \frac{7}{9}} \approx 1{,}3147 \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Het gewicht van de chocoladereepjes',
      intro: String.raw`<p>Volgens de supermarkt is het gewicht van alle soorten chocoladereepjes uit opgave 4 normaal verdeeld met een gemiddelde van \(\mu = 21{,}0\) g en een standaardafwijking van \(\sigma = 0{,}5\) g.</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="Normale kansverdeling X met de oppervlaktes: links van mu min 2 sigma 0,023; tussen mu min 2 sigma en mu min sigma 0,136; tussen mu min sigma en mu min een half sigma 0,150; tussen mu min een half sigma en mu 0,191; tussen mu en mu plus een half sigma 0,191; het gearceerde deel tussen mu plus een half sigma en mu plus sigma; tussen mu plus sigma en mu plus 2 sigma 0,136; rechts van mu plus 2 sigma 0,023"><defs><pattern id="T19-arcering" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#c7d7fb"/><line x1="0" y1="0" x2="0" y2="8" stroke="#2563eb" stroke-width="3"/></pattern></defs><path d="M299 225 L299 63 L299.6 63.7 L300.3 64.4 L300.9 65.1 L301.6 65.8 L302.2 66.5 L302.9 67.2 L303.6 68 L304.2 68.7 L304.9 69.4 L305.5 70.2 L306.1 71 L306.8 71.7 L307.4 72.5 L308.1 73.3 L308.8 74 L309.4 74.8 L310.1 75.6 L310.7 76.4 L311.4 77.2 L312 78.1 L312.6 78.9 L313.3 79.7 L313.9 80.5 L314.6 81.4 L315.2 82.2 L315.9 83 L316.6 83.9 L317.2 84.8 L317.9 85.6 L318.5 86.5 L319.1 87.3 L319.8 88.2 L320.4 89.1 L321.1 90 L321.8 90.9 L322.4 91.7 L323.1 92.6 L323.7 93.5 L324.4 94.4 L325 95.3 L325.6 96.2 L326.3 97.1 L326.9 98 L327.6 98.9 L328.2 99.9 L328.9 100.8 L329.6 101.7 L330.2 102.6 L330.9 103.5 L331.5 104.4 L332.1 105.4 L332.8 106.3 L333.4 107.2 L334.1 108.1 L334.8 109.1 L335.4 110 L336.1 110.9 L336.7 111.8 L337.4 112.8 L338 113.7 L338 225 Z" fill="url(#T19-arcering)" stroke="#2563eb" stroke-width="1.5"/><line x1="8" y1="225" x2="512" y2="225" stroke="#9aa0b4" stroke-width="1.5"/><line x1="104" y1="231" x2="104" y2="200.2" stroke="#9aa0b4" stroke-width="1.5"/><line x1="182" y1="231" x2="182" y2="113.7" stroke="#9aa0b4" stroke-width="1.5"/><line x1="221" y1="231" x2="221" y2="63" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260" y1="231" x2="260" y2="41.5" stroke="#9aa0b4" stroke-width="1.5"/><line x1="299" y1="231" x2="299" y2="63" stroke="#9aa0b4" stroke-width="1.5"/><line x1="338" y1="231" x2="338" y2="113.7" stroke="#9aa0b4" stroke-width="1.5"/><line x1="416" y1="231" x2="416" y2="200.2" stroke="#9aa0b4" stroke-width="1.5"/><path d="M10.4 223.9 L12.1 223.8 L13.7 223.7 L15.4 223.7 L17.1 223.6 L18.7 223.5 L20.4 223.4 L22 223.3 L23.7 223.1 L25.4 223 L27 222.9 L28.7 222.7 L30.4 222.6 L32 222.4 L33.7 222.3 L35.4 222.1 L37 221.9 L38.7 221.7 L40.4 221.5 L42 221.3 L43.7 221.1 L45.3 220.8 L47 220.6 L48.7 220.3 L50.3 220 L52 219.8 L53.7 219.5 L55.3 219.1 L57 218.8 L58.7 218.4 L60.3 218.1 L62 217.7 L63.6 217.3 L65.3 216.9 L67 216.4 L68.6 215.9 L70.3 215.5 L72 215 L73.6 214.4 L75.3 213.9 L77 213.3 L78.6 212.7 L80.3 212.1 L82 211.4 L83.6 210.8 L85.3 210.1 L86.9 209.3 L88.6 208.6 L90.3 207.8 L91.9 207 L93.6 206.1 L95.3 205.3 L96.9 204.4 L98.6 203.4 L100.3 202.5 L101.9 201.5 L103.6 200.4 L105.2 199.4 L106.9 198.3 L108.6 197.1 L110.2 195.9 L111.9 194.7 L113.6 193.5 L115.2 192.2 L116.9 190.9 L118.6 189.5 L120.2 188.2 L121.9 186.7 L123.6 185.3 L125.2 183.8 L126.9 182.2 L128.5 180.6 L130.2 179 L131.9 177.4 L133.5 175.7 L135.2 174 L136.9 172.2 L138.5 170.4 L140.2 168.6 L141.9 166.7 L143.5 164.8 L145.2 162.9 L146.8 160.9 L148.5 158.9 L150.2 156.9 L151.8 154.8 L153.5 152.7 L155.2 150.6 L156.8 148.5 L158.5 146.3 L160.2 144.1 L161.8 141.9 L163.5 139.6 L165.2 137.4 L166.8 135.1 L168.5 132.8 L170.1 130.5 L171.8 128.2 L173.5 125.8 L175.1 123.5 L176.8 121.1 L178.5 118.7 L180.1 116.4 L181.8 114 L183.5 111.6 L185.1 109.2 L186.8 106.9 L188.4 104.5 L190.1 102.2 L191.8 99.8 L193.4 97.5 L195.1 95.2 L196.8 92.9 L198.4 90.6 L200.1 88.4 L201.8 86.1 L203.4 83.9 L205.1 81.8 L206.8 79.6 L208.4 77.5 L210.1 75.5 L211.7 73.5 L213.4 71.5 L215.1 69.5 L216.7 67.7 L218.4 65.8 L220.1 64 L221.7 62.3 L223.4 60.6 L225.1 59 L226.7 57.5 L228.4 56 L230 54.5 L231.7 53.2 L233.4 51.9 L235 50.6 L236.7 49.5 L238.4 48.4 L240 47.4 L241.7 46.5 L243.4 45.6 L245 44.8 L246.7 44.1 L248.4 43.5 L250 43 L251.7 42.5 L253.3 42.2 L255 41.9 L256.7 41.7 L258.3 41.5 L260 41.5 L261.7 41.5 L263.3 41.7 L265 41.9 L266.7 42.2 L268.3 42.5 L270 43 L271.6 43.5 L273.3 44.1 L275 44.8 L276.6 45.6 L278.3 46.5 L280 47.4 L281.6 48.4 L283.3 49.5 L285 50.6 L286.6 51.9 L288.3 53.2 L290 54.5 L291.6 56 L293.3 57.5 L294.9 59 L296.6 60.6 L298.3 62.3 L299.9 64 L301.6 65.8 L303.3 67.7 L304.9 69.5 L306.6 71.5 L308.3 73.5 L309.9 75.5 L311.6 77.5 L313.2 79.6 L314.9 81.8 L316.6 83.9 L318.2 86.1 L319.9 88.4 L321.6 90.6 L323.2 92.9 L324.9 95.2 L326.6 97.5 L328.2 99.8 L329.9 102.2 L331.6 104.5 L333.2 106.9 L334.9 109.2 L336.5 111.6 L338.2 114 L339.9 116.4 L341.5 118.7 L343.2 121.1 L344.9 123.5 L346.5 125.8 L348.2 128.2 L349.9 130.5 L351.5 132.8 L353.2 135.1 L354.8 137.4 L356.5 139.6 L358.2 141.9 L359.8 144.1 L361.5 146.3 L363.2 148.5 L364.8 150.6 L366.5 152.7 L368.2 154.8 L369.8 156.9 L371.5 158.9 L373.2 160.9 L374.8 162.9 L376.5 164.8 L378.1 166.7 L379.8 168.6 L381.5 170.4 L383.1 172.2 L384.8 174 L386.5 175.7 L388.1 177.4 L389.8 179 L391.5 180.6 L393.1 182.2 L394.8 183.8 L396.4 185.3 L398.1 186.7 L399.8 188.2 L401.4 189.5 L403.1 190.9 L404.8 192.2 L406.4 193.5 L408.1 194.7 L409.8 195.9 L411.4 197.1 L413.1 198.3 L414.8 199.4 L416.4 200.4 L418.1 201.5 L419.7 202.5 L421.4 203.4 L423.1 204.4 L424.7 205.3 L426.4 206.1 L428.1 207 L429.7 207.8 L431.4 208.6 L433.1 209.3 L434.7 210.1 L436.4 210.8 L438 211.4 L439.7 212.1 L441.4 212.7 L443 213.3 L444.7 213.9 L446.4 214.4 L448 215 L449.7 215.5 L451.4 215.9 L453 216.4 L454.7 216.9 L456.4 217.3 L458 217.7 L459.7 218.1 L461.3 218.4 L463 218.8 L464.7 219.1 L466.3 219.5 L468 219.8 L469.7 220 L471.3 220.3 L473 220.6 L474.7 220.8 L476.3 221.1 L478 221.3 L479.6 221.5 L481.3 221.7 L483 221.9 L484.6 222.1 L486.3 222.3 L488 222.4 L489.6 222.6 L491.3 222.7 L493 222.9 L494.6 223 L496.3 223.1 L498 223.3 L499.6 223.4 L501.3 223.5 L502.9 223.6 L504.6 223.7 L506.3 223.7 L507.9 223.8 L509.6 223.9" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><text x="57.2" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="143" y="206" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="201.5" y="180" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="240.5" y="150" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="279.5" y="150" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="377" y="206" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="462.8" y="200" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="104" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − 2σ</text><text x="182" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − σ</text><text x="260" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ</text><text x="338" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + σ</text><text x="416" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + 2σ</text><text x="221" y="278" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ − ½σ</text><text x="299" y="278" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">μ + ½σ</text></svg>
  <figcaption>Een normale kansverdeling \(X\). De oppervlakte van het gearceerde vlakdeel komt overeen met \(P\left(\mu + \frac{1}{2}\sigma < X < \mu + \sigma\right) = 0{,}150\).</figcaption></figure>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 6,
          voor: '',
          tekst: String.raw`<p>Gebruik de figuur bij deze opgave om, uitgaande van de bewering van de supermarkt, te berekenen hoeveel procent van de zakken met 9 chocoladereepjes een totaalgewicht heeft van meer dan 190,5 g.</p>`,
          uitwerking: String.raw`<p>\(T\), het totaalgewicht van de reepjes in een zakje, is normaal verdeeld met \(\mu_T = 9 \cdot 21 = 189\) en</p>
\[ \sigma_T = \sqrt{9} \cdot 0{,}5 = 1{,}5 \]
\[ 190{,}5 = \mu_T + \sigma_T \]
<p>In de figuur ligt \(0{,}136 + 0{,}023 = 0{,}159\) deel van de verdeling boven \(\mu + \sigma\).</p>
<p>Dus 15,9% van de zakjes heeft een totaalgewicht van meer dan 190,5 g.</p>`,
        },
        {
          deel: 'b',
          punten: 1,
          voor: String.raw`<p>Een consumentenorganisatie vermoedt dat het gemiddelde gewicht van de chocoladereepjes lager is dan 21 g. Om dit te toetsen weegt de consumentenorganisatie 9 willekeurig geselecteerde chocoladereepjes.<br>Bij deze toetsingsprocedure neemt men een onbetrouwbaarheidsdrempel van \(\alpha = 0{,}05\) en neemt men aan dat de standaardafwijking van het gewicht van één chocoladereepje gelijk is aan \(\sigma = 0{,}5\) g.</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`\[ H_0\colon\ \mu = 21; \quad H_1\colon\ \mu < 21 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure als het gemiddelde gewicht van deze 9 chocoladereepjes gelijk is aan 20,5 g?</p>`,
          uitwerking: String.raw`<p>\(G\), het gemiddelde gewicht van de 9 reepjes, is normaal verdeeld met \(\mu_G = 21\) en \(\sigma_G = \frac{0{,}5}{\sqrt{9}} \approx 0{,}1667\).</p>
<p>Bij deze linkszijdige toetsingsprocedure met \(\alpha = 0{,}05\) is de grenswaarde van het kritieke gebied</p>
\[ g = \mu_G - 1{,}645\sigma_G \approx 21 - 1{,}645 \cdot 0{,}1667 \approx 20{,}73 \]
<p>De steekproefuitkomst 20,5 is kleiner dan deze grenswaarde; de nulhypothese wordt daarom verworpen.</p>
<p class="alt">Kan ook:</p>
<p>Bij een linkszijdige toets wordt de nulhypothese verworpen als de steekproefuitkomst meer dan \(1{,}645 \cdot \sigma_G\) onder \(\mu_G\) ligt, en dat is hier het geval, want \(21 - 20{,}5 = 0{,}5 = 3\sigma_G\).</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Het zoutgehalte van het IJsselmeer',
      intro: String.raw`<p>Het IJsselmeer is in 1932 ontstaan door de afsluiting van de Zuiderzee met de Afsluitdijk. Vanaf dat moment nam de zoutconcentratie in het IJsselmeer geleidelijk af. Deze zoutconcentratie wordt goed benaderd door de formule</p>
\[ C = \frac{58\text{e}^{-t} + 1}{10} \]
<p>In deze formule is \(C\) de zoutconcentratie in kg/m<sup>3</sup> en is \(t\) de tijd in jaren met \(t = 0\) in 1932.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het percentage waarmee de zoutconcentratie in het IJsselmeer afnam in het eerste jaar na de afsluiting van de Zuiderzee.</p>`,
          uitwerking: String.raw`<p>\(t = 0\) geeft \(C = \frac{58 \cdot 1 + 1}{10} = \frac{59}{10} = 5{,}9\); \(t = 1\) geeft \(C = \frac{58 \cdot \text{e}^{-1} + 1}{10} \approx 2{,}2337\).</p>
\[ \frac{C_{\text{nieuw}} - C_{\text{oud}}}{C_{\text{oud}}} = \frac{2{,}2337 - 5{,}9}{5{,}9} \approx -0{,}6214 \]
<p>Het zoutgehalte is dus met 62,14% afgenomen.</p>
<p class="alt">Kan ook:</p>
<p>De groeifactor is \(\frac{C(1)}{C(0)} \approx \frac{2{,}2337}{5{,}9} \approx 0{,}3786\), dat is een afname van \((1 - 0{,}3786) \times 100\% = 62{,}14\%\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop de zoutconcentratie in het IJsselmeer gelijk was aan 3 kg/m<sup>3</sup>.</p>`,
          uitwerking: String.raw`\[ C = 3 \Leftrightarrow \frac{58\text{e}^{-t} + 1}{10} = 3 \Leftrightarrow 58\text{e}^{-t} + 1 = 30 \Leftrightarrow 58\text{e}^{-t} = 29 \Leftrightarrow \text{e}^{-t} = \frac{1}{2} \]
<p>Dit geeft</p>
\[ -t = \ln\left(\frac{1}{2}\right) \Leftrightarrow t = -\ln\left(\frac{1}{2}\right) \approx 0{,}69 \text{ jaar} \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de snelheid in kg/m<sup>3</sup> per jaar waarmee de zoutconcentratie afnam op \(t = 2\).</p>`,
          uitwerking: String.raw`\[ \frac{\text{d}C}{\text{d}t} = -5{,}8\text{e}^{-t} \]
<p>\(t = 2\) geeft \(\frac{\text{d}C}{\text{d}t} = -5{,}8\text{e}^{-2} \approx -0{,}7849\).</p>
<p>De afnamesnelheid is dus 0,7849 kg/m<sup>3</sup> per jaar.</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: String.raw`<p>Na een aantal jaren is de zoutconcentratie in het IJsselmeer gelijk geworden aan de zoutconcentratie in de IJssel, de belangrijkste rivier die uitmondt in het IJsselmeer.</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de zoutconcentratie in de IJssel, dat is dus de zoutconcentratie in het IJsselmeer na een aantal jaren.</p>`,
          uitwerking: String.raw`<p>Als \(t\) groot wordt, wordt \(\text{e}^{-t}\) vrijwel 0.</p>
<p>De zoutconcentratie in het IJsselmeer is dus na een aantal jaren \(\frac{58 \cdot 0 + 1}{10} = 0{,}1\) kg/m<sup>3</sup>.</p>`,
        },
      ],
    },
  ],
};
