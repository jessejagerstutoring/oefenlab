/* Voorbeeldtentamen Wiskunde A, 19 april 2019. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T4 = {
  nr: 4,
  datum: '19 april 2019',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },
  puntentabel: { 1: 19, 2: 10, 3: 18, 4: 17, 5: 13, 6: 13 },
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
          voor: '',
          tekst: String.raw`<p>Los de vergelijking \(2x^2 - 3x^3 = x\) algebraïsch op.</p>`,
          uitwerking: String.raw`\[ 2x^2 - 3x^3 = x \Leftrightarrow 3x^3 - 2x^2 + x = 0 \Leftrightarrow x(3x^2 - 2x + 1) = 0 \Leftrightarrow x = 0 \vee 3x^2 - 2x + 1 = 0 \]
<p>\(3x^2 - 2x + 1 = 0\) geeft \(D = b^2 - 4ac = 4 - 4 \cdot 3 \cdot 1 = -8\).</p>
<p>\(D &lt; 0\), dus \(3x^2 - 2x + 1 = 0\) heeft geen oplossing.</p>
<p>De enige oplossing is zodoende \(x = 0\).</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Gegeven worden lijn \(k\) met vergelijking \(2x - 3y = 5\) en lijn \(l\) met vergelijking \(y = 3x - 2\). Lijn \(m\) is evenwijdig aan lijn \(k\) en gaat door de oorsprong \(O(0, 0)\).</p>`,
          tekst: String.raw`<p>Bereken de coördinaten van het snijpunt van lijn \(l\) en lijn \(m\).</p>`,
          uitwerking: String.raw`\[ 2x - 3y = 5 \Leftrightarrow 3y = 2x - 5 \Leftrightarrow y = \tfrac{2}{3}x - \tfrac{5}{3} \]
<p>\(m\) is dus de lijn door de oorsprong met richtingscoëfficiënt \(\tfrac{2}{3}\), dat is de lijn \(y = \tfrac{2}{3}x\).</p>
<p>Snijpunt met \(l\):</p>
\[ 3x - 2 = \tfrac{2}{3}x \Leftrightarrow \tfrac{7}{3}x = 2 \Leftrightarrow x = \tfrac{6}{7} \quad \text{en} \quad y = \tfrac{2}{3} \cdot \tfrac{6}{7} = \tfrac{4}{7} \]
<p>Het snijpunt is \(\left(\tfrac{6}{7}, \tfrac{4}{7}\right)\).</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>In de figuur hieronder ziet u de grafiek van de functie \(f\) met functievoorschrift</p>
\[ f(x) = \frac{6x}{x^2 + 9} \]
<figure class="tfig"><svg viewBox="0 0 520 140" role="img" aria-label="grafiek van f: gaat door de oorsprong, met een laagste punt links van de y-as en een hoogste punt rechts van de y-as; voor grote positieve en negatieve x nadert de grafiek de x-as">
<defs><marker id="t4pijl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="16" y1="75" x2="508" y2="75" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t4pijl1)"/>
<line x1="260" y1="130" x2="260" y2="10" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t4pijl1)"/>
<path d="M20.0 88.2 L22.4 88.3 L24.8 88.4 L27.2 88.5 L29.6 88.7 L32.0 88.8 L34.4 88.9 L36.8 89.0 L39.2 89.1 L41.6 89.3 L44.0 89.4 L46.4 89.5 L48.8 89.7 L51.2 89.8 L53.6 89.9 L56.0 90.1 L58.4 90.2 L60.8 90.3 L63.2 90.5 L65.6 90.6 L68.0 90.8 L70.4 90.9 L72.8 91.1 L75.2 91.2 L77.6 91.4 L80.0 91.6 L82.4 91.7 L84.8 91.9 L87.2 92.0 L89.6 92.2 L92.0 92.4 L94.4 92.6 L96.8 92.7 L99.2 92.9 L101.6 93.1 L104.0 93.3 L106.4 93.4 L108.8 93.6 L111.2 93.8 L113.6 94.0 L116.0 94.2 L118.4 94.4 L120.8 94.6 L123.2 94.8 L125.6 95.0 L128.0 95.2 L130.4 95.4 L132.8 95.6 L135.2 95.8 L137.6 96.0 L140.0 96.2 L142.4 96.4 L144.8 96.6 L147.2 96.8 L149.6 97.0 L152.0 97.2 L154.4 97.3 L156.8 97.5 L159.2 97.7 L161.6 97.9 L164.0 98.0 L166.4 98.2 L168.8 98.3 L171.2 98.5 L173.6 98.6 L176.0 98.7 L178.4 98.8 L180.8 98.9 L183.2 99.0 L185.6 99.0 L188.0 99.0 L190.4 99.0 L192.8 98.9 L195.2 98.9 L197.6 98.8 L200.0 98.6 L202.4 98.4 L204.8 98.2 L207.2 97.9 L209.6 97.6 L212.0 97.2 L214.4 96.7 L216.8 96.2 L219.2 95.6 L221.6 94.9 L224.0 94.2 L226.4 93.4 L228.8 92.5 L231.2 91.6 L233.6 90.5 L236.0 89.4 L238.4 88.2 L240.8 87.0 L243.2 85.6 L245.6 84.2 L248.0 82.8 L250.4 81.3 L252.8 79.8 L255.2 78.2 L257.6 76.6 L260.0 75.0 L262.4 73.4 L264.8 71.8 L267.2 70.2 L269.6 68.7 L272.0 67.2 L274.4 65.8 L276.8 64.4 L279.2 63.0 L281.6 61.8 L284.0 60.6 L286.4 59.5 L288.8 58.4 L291.2 57.5 L293.6 56.6 L296.0 55.8 L298.4 55.1 L300.8 54.4 L303.2 53.8 L305.6 53.3 L308.0 52.8 L310.4 52.4 L312.8 52.1 L315.2 51.8 L317.6 51.6 L320.0 51.4 L322.4 51.2 L324.8 51.1 L327.2 51.1 L329.6 51.0 L332.0 51.0 L334.4 51.0 L336.8 51.0 L339.2 51.1 L341.6 51.2 L344.0 51.3 L346.4 51.4 L348.8 51.5 L351.2 51.7 L353.6 51.8 L356.0 52.0 L358.4 52.1 L360.8 52.3 L363.2 52.5 L365.6 52.7 L368.0 52.8 L370.4 53.0 L372.8 53.2 L375.2 53.4 L377.6 53.6 L380.0 53.8 L382.4 54.0 L384.8 54.2 L387.2 54.4 L389.6 54.6 L392.0 54.8 L394.4 55.0 L396.8 55.2 L399.2 55.4 L401.6 55.6 L404.0 55.8 L406.4 56.0 L408.8 56.2 L411.2 56.4 L413.6 56.6 L416.0 56.7 L418.4 56.9 L420.8 57.1 L423.2 57.3 L425.6 57.4 L428.0 57.6 L430.4 57.8 L432.8 58.0 L435.2 58.1 L437.6 58.3 L440.0 58.4 L442.4 58.6 L444.8 58.8 L447.2 58.9 L449.6 59.1 L452.0 59.2 L454.4 59.4 L456.8 59.5 L459.2 59.7 L461.6 59.8 L464.0 59.9 L466.4 60.1 L468.8 60.2 L471.2 60.3 L473.6 60.5 L476.0 60.6 L478.4 60.7 L480.8 60.9 L483.2 61.0 L485.6 61.1 L488.0 61.2 L490.4 61.3 L492.8 61.5 L495.2 61.6 L497.6 61.7 L500.0 61.8" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<text x="268" y="22" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">y</text>
<text x="496" y="93" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">x</text>
</svg></figure>`,
          tekst: String.raw`<p>Gebruik de afgeleide functie van \(f\) om de minimale en de maximale waarde van \(f(x)\) te berekenen.</p>`,
          uitwerking: String.raw`\[ f'(x) = \frac{6(x^2 + 9) - 6x \cdot 2x}{(x^2 + 9)^2} = \frac{54 - 6x^2}{(x^2 + 9)^2} \]
\[ f'(x) = 0 \Leftrightarrow 54 - 6x^2 = 0 \Leftrightarrow x^2 = 9 \Leftrightarrow x = 3 \vee x = -3 \]
<p>Minimum: \(f(-3) = \dfrac{-18}{9 + 9} = -1\); maximum: \(f(3) = \dfrac{18}{9 + 9} = 1\).</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) snijpunt(en) van de grafiek van \(f\) met de grafiek van de functie \(g\) met functievoorschrift</p>
\[ g(x) = \frac{3}{2x + 3} \]`,
          uitwerking: String.raw`\[ \begin{aligned}
f(x) = g(x) &\Leftrightarrow \frac{6x}{x^2 + 9} = \frac{3}{2x + 3} \Leftrightarrow 6x(2x + 3) = 3(x^2 + 9) \Leftrightarrow 12x^2 + 18x = 3x^2 + 27 \\
&\Leftrightarrow 9x^2 + 18x - 27 = 0 \Leftrightarrow x^2 + 2x - 3 = 0 \Leftrightarrow (x - 1)(x + 3) = 0 \Leftrightarrow x = 1 \vee x = -3
\end{aligned} \]
<p>\(f(1) = g(1) = \tfrac{3}{5}\); \(f(-3) = g(-3) = -1\), dus de snijpunten zijn \(\left(1, \tfrac{3}{5}\right)\) en \((-3, -1)\).</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Een modelpatiënt',
      intro: String.raw`<p>De temperatuur van een patiënt in een ziekenhuis wordt gedurende 48 uur continu gemeten. Het resultaat van deze metingen is weergegeven in onderstaande grafiek.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van de temperatuur T in graden Celsius tegen de tijd t in uren, van t = 0 tot t = 48: een sinusoïde tussen 36,5 en 37,5 met toppen bij ongeveer t = 4,5 en t = 28,5 en dalen bij ongeveer t = 16,5 en t = 40,5">
<defs><marker id="t4pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="58.8" y1="200.0" x2="58.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="67.6" y1="200.0" x2="67.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="76.4" y1="200.0" x2="76.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="85.2" y1="200.0" x2="85.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="102.8" y1="200.0" x2="102.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="111.6" y1="200.0" x2="111.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="120.4" y1="200.0" x2="120.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="129.2" y1="200.0" x2="129.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="146.8" y1="200.0" x2="146.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="155.6" y1="200.0" x2="155.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="164.4" y1="200.0" x2="164.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="173.2" y1="200.0" x2="173.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="190.8" y1="200.0" x2="190.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="199.6" y1="200.0" x2="199.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="208.4" y1="200.0" x2="208.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="217.2" y1="200.0" x2="217.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="234.8" y1="200.0" x2="234.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="243.6" y1="200.0" x2="243.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="252.4" y1="200.0" x2="252.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="261.2" y1="200.0" x2="261.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="278.8" y1="200.0" x2="278.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="287.6" y1="200.0" x2="287.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="296.4" y1="200.0" x2="296.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="305.2" y1="200.0" x2="305.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="322.8" y1="200.0" x2="322.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="331.6" y1="200.0" x2="331.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="340.4" y1="200.0" x2="340.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="349.2" y1="200.0" x2="349.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="366.8" y1="200.0" x2="366.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="375.6" y1="200.0" x2="375.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="384.4" y1="200.0" x2="384.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="393.2" y1="200.0" x2="393.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="410.8" y1="200.0" x2="410.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="419.6" y1="200.0" x2="419.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="428.4" y1="200.0" x2="428.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="437.2" y1="200.0" x2="437.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="454.8" y1="200.0" x2="454.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="463.6" y1="200.0" x2="463.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="472.4" y1="200.0" x2="472.4" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="481.2" y1="200.0" x2="481.2" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="498.8" y1="200.0" x2="498.8" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="507.6" y1="200.0" x2="507.6" y2="44.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="194.0" x2="507.6" y2="194.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="170.0" x2="507.6" y2="170.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="158.0" x2="507.6" y2="158.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="146.0" x2="507.6" y2="146.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="134.0" x2="507.6" y2="134.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="110.0" x2="507.6" y2="110.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="98.0" x2="507.6" y2="98.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="86.0" x2="507.6" y2="86.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="74.0" x2="507.6" y2="74.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="50.0" x2="507.6" y2="50.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50.0" y1="38.0" x2="507.6" y2="38.0" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="94.0" y1="200.0" x2="94.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="94.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">5</text>
<line x1="138.0" y1="200.0" x2="138.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="138.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">10</text>
<line x1="182.0" y1="200.0" x2="182.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="182.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">15</text>
<line x1="226.0" y1="200.0" x2="226.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="226.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">20</text>
<line x1="270.0" y1="200.0" x2="270.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="270.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">25</text>
<line x1="314.0" y1="200.0" x2="314.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="314.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">30</text>
<line x1="358.0" y1="200.0" x2="358.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="358.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">35</text>
<line x1="402.0" y1="200.0" x2="402.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="402.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">40</text>
<line x1="446.0" y1="200.0" x2="446.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="446.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">45</text>
<line x1="490.0" y1="200.0" x2="490.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="490.0" y="218.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">50</text>
<line x1="50.0" y1="182.0" x2="507.6" y2="182.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42.0" y="187.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">36</text>
<line x1="50.0" y1="122.0" x2="507.6" y2="122.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42.0" y="127.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">37</text>
<line x1="50.0" y1="62.0" x2="507.6" y2="62.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42.0" y="67.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">38</text>
<line x1="50.0" y1="200.0" x2="50.0" y2="32.0" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t4pijl2)"/>
<text x="58.0" y="42.0" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">T</text>
<text x="513.6" y="218.0" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<path d="M50.0 110.9 L52.2 109.1 L54.4 107.3 L56.6 105.6 L58.8 104.0 L61.0 102.5 L63.2 101.1 L65.4 99.7 L67.6 98.4 L69.8 97.3 L72.0 96.2 L74.2 95.3 L76.4 94.4 L78.6 93.7 L80.8 93.1 L83.0 92.6 L85.2 92.3 L87.4 92.1 L89.6 92.0 L91.8 92.0 L94.0 92.2 L96.2 92.5 L98.4 92.9 L100.6 93.5 L102.8 94.2 L105.0 94.9 L107.2 95.8 L109.4 96.9 L111.6 98.0 L113.8 99.2 L116.0 100.5 L118.2 102.0 L120.4 103.5 L122.6 105.1 L124.8 106.7 L127.0 108.4 L129.2 110.2 L131.4 112.0 L133.6 113.9 L135.8 115.8 L138.0 117.8 L140.2 119.7 L142.4 121.7 L144.6 123.6 L146.8 125.6 L149.0 127.5 L151.2 129.5 L153.4 131.3 L155.6 133.2 L157.8 135.0 L160.0 136.7 L162.2 138.4 L164.4 140.0 L166.6 141.6 L168.8 143.0 L171.0 144.4 L173.2 145.6 L175.4 146.8 L177.6 147.8 L179.8 148.8 L182.0 149.6 L184.2 150.3 L186.4 150.9 L188.6 151.4 L190.8 151.7 L193.0 151.9 L195.2 152.0 L197.4 152.0 L199.6 151.8 L201.8 151.5 L204.0 151.0 L206.2 150.5 L208.4 149.8 L210.6 149.0 L212.8 148.1 L215.0 147.1 L217.2 146.0 L219.4 144.7 L221.6 143.4 L223.8 142.0 L226.0 140.5 L228.2 138.9 L230.4 137.2 L232.6 135.5 L234.8 133.7 L237.0 131.9 L239.2 130.0 L241.4 128.1 L243.6 126.2 L245.8 124.2 L248.0 122.2 L250.2 120.3 L252.4 118.3 L254.6 116.4 L256.8 114.5 L259.0 112.6 L261.2 110.7 L263.4 108.9 L265.6 107.2 L267.8 105.5 L270.0 103.9 L272.2 102.4 L274.4 101.0 L276.6 99.6 L278.8 98.3 L281.0 97.2 L283.2 96.1 L285.4 95.2 L287.6 94.4 L289.8 93.7 L292.0 93.1 L294.2 92.6 L296.4 92.3 L298.6 92.1 L300.8 92.0 L303.0 92.1 L305.2 92.2 L307.4 92.5 L309.6 93.0 L311.8 93.5 L314.0 94.2 L316.2 95.0 L318.4 95.9 L320.6 96.9 L322.8 98.1 L325.0 99.3 L327.2 100.6 L329.4 102.1 L331.6 103.6 L333.8 105.2 L336.0 106.8 L338.2 108.6 L340.4 110.3 L342.6 112.2 L344.8 114.1 L347.0 116.0 L349.2 117.9 L351.4 119.9 L353.6 121.8 L355.8 123.8 L358.0 125.7 L360.2 127.7 L362.4 129.6 L364.6 131.5 L366.8 133.3 L369.0 135.1 L371.2 136.9 L373.4 138.5 L375.6 140.1 L377.8 141.7 L380.0 143.1 L382.2 144.5 L384.4 145.7 L386.6 146.9 L388.8 147.9 L391.0 148.8 L393.2 149.7 L395.4 150.4 L397.6 150.9 L399.8 151.4 L402.0 151.7 L404.2 151.9 L406.4 152.0 L408.6 151.9 L410.8 151.8 L413.0 151.4 L415.2 151.0 L417.4 150.5 L419.6 149.8 L421.8 149.0 L424.0 148.0 L426.2 147.0 L428.4 145.9 L430.6 144.6 L432.8 143.3 L435.0 141.9 L437.2 140.4 L439.4 138.8 L441.6 137.1 L443.8 135.4 L446.0 133.6 L448.2 131.7 L450.4 129.9 L452.6 128.0 L454.8 126.0 L457.0 124.1 L459.2 122.1 L461.4 120.1 L463.6 118.2 L465.8 116.2 L468.0 114.3 L470.2 112.4 L472.4 110.6" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>De functie in deze grafiek heeft een formule van de vorm</p>
\[ T(t) = A + B \sin\big(0{,}262(t + 1{,}45)\big) \]
<p>In deze formule is \(T\) de temperatuur van de patiënt in \(^\circ\text{C}\) en is \(t\) de tijd in uren, met \(t = 0\) om 12 uur 's middags (12:00) op de eerste dag.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Bepaal de waarden van \(A\) en \(B\).</p>`,
          uitwerking: String.raw`<p>Aflezen uit de grafiek: \(T_{\text{maximaal}} \approx 37{,}5\,^\circ\text{C}\) en \(T_{\text{minimaal}} \approx 36{,}5\,^\circ\text{C}\).</p>
<p>Dit geeft \(A = \dfrac{37{,}5 + 36{,}5}{2} = 37{,}0\,^\circ\text{C}\) en \(B = 37{,}5 - A = 0{,}5\,^\circ\text{C}\).</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Laat zien dat het getal 0,262 in de formule overeenkomt met de informatie die is weergegeven in de grafiek.</p>`,
          uitwerking: String.raw`<p>0,262 moet gelijk zijn aan \(\dfrac{2\pi}{\text{periode}}\).</p>
<p>Aflezen uit de grafiek (of afleiden uit de context): periode \(= 24\) (uur).</p>
<p>Dit geeft \(\dfrac{2\pi}{\text{periode}} = \dfrac{2\pi}{24} \approx 0{,}2618\).</p>`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop de temperatuur van de patiënt iedere dag maximaal is. Geef uw antwoord in de vorm uu:mm.</p>`,
          uitwerking: String.raw`<p>De temperatuur is maximaal als de sinus maximaal is, dat is als \(0{,}262(t + 1{,}45) = \tfrac{1}{2}\pi\).</p>
\[ t + 1{,}45 = \frac{\frac{1}{2}\pi}{0{,}262} \approx 6{,}00 \]
<p class="alt">Kan ook:</p>
<p>De sinus is maximaal op \(\tfrac{1}{4}\) periode \(= 6\) uur na het passeren van de evenwichtsstand (stijgend) op \(t = -1{,}45\).</p>
<p>Op beide manieren volgt \(t = 4{,}55\).</p>
<p>Dat is 4 uur en \(0{,}55 \cdot 60 = 33\) minuten na 12:00 uur, dat is om 16:33 uur.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Winst vergroten',
      intro: String.raw`<p>In een zekere stad is er een bedrijf dat de enige verkoper is van goed G. De vraag naar dit goed is zo groot, dat het gehele aanbod van dit goed wordt verkocht. De prijs waarvoor dit goed op een bepaalde dag verkocht wordt, hangt echter wel af van de grootte van het aanbod op die dag. Deze prijs wordt gegeven door de formule</p>
\[ P(Q) = 10 - \sqrt{3Q} \]
<p>(\(P(Q)\) is de prijs in euro's per kg, het aanbod \(Q\) is in duizenden kg).</p>
<p>De winst (in duizenden euro's) van het bedrijf wordt gegeven door de formule</p>
\[ W(Q) = 7Q - \sqrt{3Q^3} - 6 \]
<p>Op dit moment biedt het bedrijf iedere dag 12 000 kg van goed G aan.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken de totale opbrengst in euro's op een dag waarop het aanbod 12 000 kg is.<br>Bereken ook de winst in euro's op zo'n dag.</p>`,
          uitwerking: String.raw`<p>Bij \(Q = 12\) is de prijs \(P(12) = 10 - \sqrt{3 \cdot 12} = 10 - \sqrt{36} = 10 - 6 = 4\).</p>
<p>De opbrengst is dan \(12\,000 \cdot 4 = 48\,000\) euro.</p>
\[ W(12) = 7 \cdot 12 - \sqrt{3 \cdot 12^3} - 6 = 84 - \sqrt{5184} - 6 = 84 - 72 - 6 = 6 \]
<p>De winst is dus 6000 euro.</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Gebruik het verband \(\text{Winst} = \text{Opbrengst} - \text{Kosten}\) om een formule te bepalen voor de kosten als functie van \(Q\).</p>`,
          uitwerking: String.raw`<p>De opbrengst (in duizenden euro's) als functie van \(Q\) is</p>
\[ R(Q) = P(Q) \cdot Q = \big(10 - \sqrt{3Q}\big) \cdot Q = 10Q - \sqrt{3Q} \cdot \sqrt{Q^2} = 10Q - \sqrt{3Q^3} \]
<p>De kosten (in duizenden euro's) worden dus gegeven door</p>
\[ C(Q) = R(Q) - W(Q) = 10Q - \sqrt{3Q^3} - \big(7Q - \sqrt{3Q^3} - 6\big) = 3Q + 6 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Het bedrijf vraagt je om te onderzoeken of vergroting van het dagelijkse aanbod van 12 000 kg zal leiden tot vergroting van de winst.</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide van de winstfunctie om deze vraag te beantwoorden.</p>`,
          uitwerking: String.raw`<p>Met de kettingregel krijgen we</p>
\[ W'(Q) = 7 - \frac{1}{2\sqrt{3Q^3}} \cdot 3 \cdot 3Q^2 \]
\[ W'(12) = 7 - \frac{9 \cdot 144}{2\sqrt{5184}} = 7 - \frac{1296}{144} = 7 - 9 = -2 \]
<p class="alt">Kan ook:</p>
\[ W(Q) = 7Q - \sqrt{3} \cdot Q^{\frac{3}{2}} - 6 \quad \text{geeft} \quad W'(Q) = 7 - \tfrac{3}{2}\sqrt{3} \cdot \sqrt{Q} \]
\[ W'(12) = 7 - \tfrac{3}{2}\sqrt{36} = 7 - 9 = -2 \]
<p>\(W'(12) &lt; 0\), dus de winst daalt als \(Q\) toeneemt.</p>
<p><i>Om de winst te laten stijgen, moet de productie juist afnemen!</i></p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>De winstfunctie van een ander goed wordt gegeven door \(W(Q) = 3Q \cdot \mathrm{e}^{-0{,}4Q}\).<br>In de figuur hieronder ziet u de grafiek van deze functie.</p>
<figure class="tfig"><svg viewBox="0 0 520 270" role="img" aria-label="grafiek van de winst W tegen Q van Q = 0 tot Q = 10: begint in de oorsprong, stijgt naar een top van ongeveer 2,76 bij Q = 2,5 en daalt daarna langzaam naar ongeveer 0,55 bij Q = 10">
<defs><marker id="t4pijl3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="58.4" y1="230" x2="58.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="66.8" y1="230" x2="66.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="75.2" y1="230" x2="75.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="83.6" y1="230" x2="83.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="100.4" y1="230" x2="100.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="108.8" y1="230" x2="108.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="117.2" y1="230" x2="117.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="125.6" y1="230" x2="125.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="142.4" y1="230" x2="142.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="150.8" y1="230" x2="150.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="159.2" y1="230" x2="159.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="167.6" y1="230" x2="167.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="184.4" y1="230" x2="184.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="192.8" y1="230" x2="192.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="201.2" y1="230" x2="201.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="209.6" y1="230" x2="209.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="226.4" y1="230" x2="226.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="234.8" y1="230" x2="234.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="243.2" y1="230" x2="243.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="251.6" y1="230" x2="251.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="268.4" y1="230" x2="268.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="276.8" y1="230" x2="276.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="285.2" y1="230" x2="285.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="293.6" y1="230" x2="293.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="310.4" y1="230" x2="310.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="318.8" y1="230" x2="318.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="327.2" y1="230" x2="327.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="335.6" y1="230" x2="335.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="352.4" y1="230" x2="352.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="360.8" y1="230" x2="360.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="369.2" y1="230" x2="369.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="377.6" y1="230" x2="377.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="394.4" y1="230" x2="394.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="402.8" y1="230" x2="402.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="411.2" y1="230" x2="411.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="419.6" y1="230" x2="419.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="436.4" y1="230" x2="436.4" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="444.8" y1="230" x2="444.8" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="453.2" y1="230" x2="453.2" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="461.6" y1="230" x2="461.6" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="217.6" x2="470.0" y2="217.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="205.2" x2="470.0" y2="205.2" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="192.8" x2="470.0" y2="192.8" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="180.4" x2="470.0" y2="180.4" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="155.6" x2="470.0" y2="155.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="143.2" x2="470.0" y2="143.2" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="130.8" x2="470.0" y2="130.8" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="118.4" x2="470.0" y2="118.4" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="93.6" x2="470.0" y2="93.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="81.2" x2="470.0" y2="81.2" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="68.8" x2="470.0" y2="68.8" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="56.4" x2="470.0" y2="56.4" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="50" y1="31.6" x2="470.0" y2="31.6" stroke="#e4e6ee" stroke-width="0.6"/>
<line x1="92.0" y1="230" x2="92.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="92.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">1</text>
<line x1="134.0" y1="230" x2="134.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="134.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">2</text>
<line x1="176.0" y1="230" x2="176.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="176.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">3</text>
<line x1="218.0" y1="230" x2="218.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="218.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">4</text>
<line x1="260.0" y1="230" x2="260.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="260.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">5</text>
<line x1="302.0" y1="230" x2="302.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="302.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">6</text>
<line x1="344.0" y1="230" x2="344.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="344.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">7</text>
<line x1="386.0" y1="230" x2="386.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="386.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">8</text>
<line x1="428.0" y1="230" x2="428.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="428.0" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">9</text>
<line x1="470.0" y1="230" x2="470.0" y2="31.6" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42" y="250" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">0</text>
<line x1="50" y1="168.0" x2="470.0" y2="168.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42" y="173.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">1</text>
<line x1="50" y1="106.0" x2="470.0" y2="106.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42" y="111.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">2</text>
<line x1="50" y1="44.0" x2="470.0" y2="44.0" stroke="#9aa0b4" stroke-width="0.8"/>
<text x="42" y="49.0" font-size="13" font-weight="700" fill="#4b4f63" text-anchor="end">3</text>
<line x1="50" y1="230" x2="490.0" y2="230" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t4pijl3)"/>
<line x1="50" y1="230" x2="50" y2="17.6" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t4pijl3)"/>
<text x="58" y="27.6" font-size="14" font-weight="700" fill="#4b4f63">Winst</text>
<text x="478.0" y="222" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">Q</text>
<path d="M50.0 230.0 L52.1 220.9 L54.2 212.1 L56.3 203.7 L58.4 195.7 L60.5 187.9 L62.6 180.5 L64.7 173.4 L66.8 166.6 L68.9 160.1 L71.0 153.9 L73.1 147.9 L75.2 142.2 L77.3 136.8 L79.4 131.6 L81.5 126.7 L83.6 121.9 L85.7 117.5 L87.8 113.2 L89.9 109.2 L92.0 105.3 L94.1 101.7 L96.2 98.2 L98.3 95.0 L100.4 91.9 L102.5 89.0 L104.6 86.2 L106.7 83.7 L108.8 81.3 L110.9 79.0 L113.0 76.9 L115.1 74.9 L117.2 73.1 L119.3 71.4 L121.4 69.8 L123.5 68.4 L125.6 67.0 L127.7 65.8 L129.8 64.7 L131.9 63.7 L134.0 62.8 L136.1 62.1 L138.2 61.4 L140.3 60.8 L142.4 60.3 L144.5 59.9 L146.6 59.5 L148.7 59.3 L150.8 59.1 L152.9 59.0 L155.0 58.9 L157.1 59.0 L159.2 59.1 L161.3 59.2 L163.4 59.5 L165.5 59.7 L167.6 60.1 L169.7 60.5 L171.8 60.9 L173.9 61.4 L176.0 61.9 L178.1 62.5 L180.2 63.1 L182.3 63.8 L184.4 64.5 L186.5 65.3 L188.6 66.0 L190.7 66.8 L192.8 67.7 L194.9 68.6 L197.0 69.5 L199.1 70.4 L201.2 71.4 L203.3 72.3 L205.4 73.3 L207.5 74.4 L209.6 75.4 L211.7 76.5 L213.8 77.6 L215.9 78.7 L218.0 79.8 L220.1 80.9 L222.2 82.1 L224.3 83.2 L226.4 84.4 L228.5 85.6 L230.6 86.8 L232.7 88.0 L234.8 89.2 L236.9 90.4 L239.0 91.6 L241.1 92.9 L243.2 94.1 L245.3 95.4 L247.4 96.6 L249.5 97.9 L251.6 99.1 L253.7 100.4 L255.8 101.6 L257.9 102.9 L260.0 104.1 L262.1 105.4 L264.2 106.7 L266.3 107.9 L268.4 109.2 L270.5 110.4 L272.6 111.7 L274.7 112.9 L276.8 114.2 L278.9 115.4 L281.0 116.6 L283.1 117.9 L285.2 119.1 L287.3 120.3 L289.4 121.6 L291.5 122.8 L293.6 124.0 L295.7 125.2 L297.8 126.4 L299.9 127.6 L302.0 128.8 L304.1 129.9 L306.2 131.1 L308.3 132.3 L310.4 133.4 L312.5 134.6 L314.6 135.7 L316.7 136.9 L318.8 138.0 L320.9 139.1 L323.0 140.2 L325.1 141.3 L327.2 142.4 L329.3 143.5 L331.4 144.6 L333.5 145.6 L335.6 146.7 L337.7 147.7 L339.8 148.8 L341.9 149.8 L344.0 150.8 L346.1 151.8 L348.2 152.8 L350.3 153.8 L352.4 154.8 L354.5 155.8 L356.6 156.8 L358.7 157.7 L360.8 158.7 L362.9 159.6 L365.0 160.5 L367.1 161.5 L369.2 162.4 L371.3 163.3 L373.4 164.2 L375.5 165.1 L377.6 165.9 L379.7 166.8 L381.8 167.7 L383.9 168.5 L386.0 169.3 L388.1 170.2 L390.2 171.0 L392.3 171.8 L394.4 172.6 L396.5 173.4 L398.6 174.2 L400.7 175.0 L402.8 175.7 L404.9 176.5 L407.0 177.2 L409.1 178.0 L411.2 178.7 L413.3 179.4 L415.4 180.1 L417.5 180.9 L419.6 181.6 L421.7 182.2 L423.8 182.9 L425.9 183.6 L428.0 184.3 L430.1 184.9 L432.2 185.6 L434.3 186.2 L436.4 186.8 L438.5 187.5 L440.6 188.1 L442.7 188.7 L444.8 189.3 L446.9 189.9 L449.0 190.5 L451.1 191.0 L453.2 191.6 L455.3 192.2 L457.4 192.7 L459.5 193.3 L461.6 193.8 L463.7 194.4 L465.8 194.9 L467.9 195.4 L470.0 195.9" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>In de figuur lijkt deze tweede winstfunctie een maximum te hebben voor \(Q = 2{,}5\).</p>`,
          tekst: String.raw`<p>Toon met behulp van de afgeleide van deze tweede winstfunctie aan dat dit inderdaad het geval is.</p>`,
          uitwerking: String.raw`\[ W'(Q) = 3 \cdot \mathrm{e}^{-0{,}4Q} + 3Q \cdot \mathrm{e}^{-0{,}4Q} \cdot -0{,}4 = (3 - 1{,}2Q) \cdot \mathrm{e}^{-0{,}4Q} \]
\[ W'(2{,}5) = (3 - 1{,}2 \cdot 2{,}5) \cdot \mathrm{e}^{-0{,}4 \cdot 2{,}5} = (3 - 3) \cdot \mathrm{e}^{-1} = 0 \]
<p>Voor \(Q &lt; 2{,}5\) is \(3 - 1{,}2Q > 0\), dus \(W'(Q) > 0\); voor \(Q > 2{,}5\) is \(W'(Q) &lt; 0\). De winst heeft dus inderdaad een maximum voor \(Q = 2{,}5\).</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Twee dobbelstenen',
      intro: String.raw`<p>Johan heeft twee dobbelstenen: een gewone dobbelsteen, waarbij de uitkomsten 1, 2, 3, 4, 5 en 6 even waarschijnlijk zijn, en een viervlaksdobbelsteen, waarbij de uitkomsten 1, 2, 3 en 4 even waarschijnlijk zijn.</p>
<p>De uitkomst van een worp met de gewone dobbelsteen is een toevalsvariabele \(X\) met verwachtingswaarde \(E(X) = 3\tfrac{1}{2}\) en standaardafwijking \(\sigma(X) = \sqrt{\tfrac{35}{12}}\).</p>
<p>De uitkomst van een worp met de viervlaksdobbelsteen is een toevalsvariabele \(Y\) met verwachtingswaarde \(E(Y) = 2\tfrac{1}{2}\) en standaardafwijking \(\sigma(Y) = \sqrt{\tfrac{5}{4}}\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Controleer met een duidelijke berekening dat \(E(Y) = 2\tfrac{1}{2}\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
E(Y) &= 1 \cdot P(Y = 1) + 2 \cdot P(Y = 2) + 3 \cdot P(Y = 3) + 4 \cdot P(Y = 4) \\
&= 1 \cdot \tfrac{1}{4} + 2 \cdot \tfrac{1}{4} + 3 \cdot \tfrac{1}{4} + 4 \cdot \tfrac{1}{4} = \tfrac{10}{4} = 2\tfrac{1}{2}
\end{aligned} \]`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: String.raw`<p>Johan werpt met beide dobbelstenen tegelijk. De som van de uitkomsten van beide dobbelstenen is een toevalsvariabele \(S\).</p>`,
          tekst: String.raw`<p>Bereken \(\sigma(S)\).</p>`,
          uitwerking: String.raw`\[ \sigma(S) = \sqrt{\sigma^2(X) + \sigma^2(Y)} = \sqrt{\tfrac{35}{12} + \tfrac{5}{4}} = \sqrt{\tfrac{35}{12} + \tfrac{15}{12}} = \sqrt{\tfrac{50}{12}} = \sqrt{\tfrac{25}{6}} \approx 2{,}04 \]`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken de kans dat de som van de uitkomsten van beide dobbelstenen gelijk is aan \(E(S)\).</p>`,
          uitwerking: String.raw`\[ E(S) = E(X) + E(Y) = 3\tfrac{1}{2} + 2\tfrac{1}{2} = 6 \]
\[ \begin{aligned}
P(S = 6) &= P(X = 2 \wedge Y = 4) + P(X = 3 \wedge Y = 3) + P(X = 4 \wedge Y = 2) + P(X = 5 \wedge Y = 1) \\
&= 4 \cdot \tfrac{1}{6} \cdot \tfrac{1}{4} = \tfrac{1}{6}
\end{aligned} \]`,
        },
        {
          deel: 'd',
          punten: 6,
          voor: String.raw`<p>Vervolgens werpt Johan 10 keer met de gewone dobbelsteen.</p>`,
          tekst: String.raw`<p>Bereken de kans dat bij ten hoogste 7 van deze 10 worpen de uitkomst niet gelijk is aan 6.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(\text{uitkomst} \ne 6 \text{ bij één worp}) &= \tfrac{5}{6} \\
P(\text{uitkomst} \ne 6 \text{ bij 8 van de 10 worpen}) &= \binom{10}{8} \cdot \left(\tfrac{5}{6}\right)^8 \cdot \left(\tfrac{1}{6}\right)^2 \approx 0{,}29071 \\
P(\text{uitkomst} \ne 6 \text{ bij 9 van de 10 worpen}) &= \binom{10}{9} \cdot \left(\tfrac{5}{6}\right)^9 \cdot \tfrac{1}{6} \approx 0{,}32301 \\
P(\text{uitkomst} \ne 6 \text{ bij 10 van de 10 worpen}) &= \left(\tfrac{5}{6}\right)^{10} \approx 0{,}16151
\end{aligned} \]
\[ P(\text{uitkomst} \ne 6 \text{ bij ten hoogste 7 van de 10 worpen}) = 1 - (0{,}29071 + 0{,}32301 + 0{,}16151) = 0{,}22477 \]`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Werk in uitvoering',
      intro: String.raw`<p>Bert heeft voor een verbouwing balken nodig met een lengte van tenminste 200 cm. In het dorp waar hij woont zijn er twee houthandels die deze balken verkopen.</p>
<p>De lengte van de balken die houthandel A op voorraad heeft is normaal verdeeld met gemiddelde \(\mu_A = 203\) cm en standaardafwijking \(\sigma_A = 6\) cm.</p>
<p>De lengte van de balken die houthandel B op voorraad heeft is normaal verdeeld met gemiddelde \(\mu_B = 207\) cm en standaardafwijking \(\sigma_B = 12\) cm.</p>
<p>Bert koopt één balk bij houthandel A en één balk bij houthandel B.</p>
<p>\(P_A\) is de kans dat de lengte van de balk die Bert bij houthandel A koopt groter is dan 200 cm, \(P_B\) is de kans dat de lengte van de balk die Bert bij houthandel B koopt groter is dan 200 cm.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 250" role="img" aria-label="normale kromme met verticale lijnen bij mu min 2 sigma, mu min sigma, mu min een half sigma, mu, mu plus een half sigma, mu plus sigma en mu plus 2 sigma, met de oppervlakten van de stukken; het stuk tussen mu plus een half sigma en mu plus sigma is gekleurd">
<path d="M294.8 190 L294.8 48.8 L296.6 50.6 L298.3 52.5 L300.1 54.4 L301.8 56.4 L303.6 58.4 L305.3 60.5 L307.0 62.6 L308.8 64.8 L310.5 67.0 L312.3 69.2 L314.0 71.5 L315.8 73.8 L317.5 76.2 L319.2 78.5 L321.0 80.9 L322.7 83.3 L324.5 85.7 L326.2 88.1 L328.0 90.5 L329.7 93.0 L329.7 190 Z" fill="#c7d7fb" stroke="none"/>
<line x1="20" y1="190" x2="500" y2="190" stroke="#9aa0b4" stroke-width="1.5"/>
<g stroke="#9aa0b4" stroke-width="1.5">
<line x1="120.6" y1="168.3" x2="120.6" y2="198"/>
<line x1="190.3" y1="93.0" x2="190.3" y2="198"/>
<line x1="225.2" y1="48.8" x2="225.2" y2="222"/>
<line x1="260.0" y1="30.0" x2="260.0" y2="198"/>
<line x1="294.8" y1="48.8" x2="294.8" y2="222"/>
<line x1="329.7" y1="93.0" x2="329.7" y2="198"/>
<line x1="399.4" y1="168.3" x2="399.4" y2="198"/>
</g>
<path d="M30.0 189.3 L33.5 189.2 L37.0 189.0 L40.5 188.9 L43.9 188.7 L47.4 188.5 L50.9 188.2 L54.4 187.9 L57.9 187.6 L61.4 187.2 L64.8 186.8 L68.3 186.4 L71.8 185.8 L75.3 185.2 L78.8 184.6 L82.3 183.8 L85.8 183.0 L89.2 182.0 L92.7 181.0 L96.2 179.9 L99.7 178.6 L103.2 177.3 L106.7 175.8 L110.2 174.1 L113.6 172.4 L117.1 170.4 L120.6 168.3 L124.1 166.1 L127.6 163.7 L131.1 161.1 L134.5 158.3 L138.0 155.4 L141.5 152.3 L145.0 149.0 L148.5 145.5 L152.0 141.9 L155.5 138.1 L158.9 134.1 L162.4 130.0 L165.9 125.7 L169.4 121.3 L172.9 116.7 L176.4 112.1 L179.8 107.4 L183.3 102.6 L186.8 97.8 L190.3 93.0 L193.8 88.1 L197.3 83.3 L200.8 78.5 L204.2 73.8 L207.7 69.2 L211.2 64.8 L214.7 60.5 L218.2 56.4 L221.7 52.5 L225.2 48.8 L228.6 45.4 L232.1 42.3 L235.6 39.5 L239.1 37.0 L242.6 34.9 L246.1 33.2 L249.5 31.8 L253.0 30.8 L256.5 30.2 L260.0 30.0 L263.5 30.2 L267.0 30.8 L270.5 31.8 L273.9 33.2 L277.4 34.9 L280.9 37.0 L284.4 39.5 L287.9 42.3 L291.4 45.4 L294.8 48.8 L298.3 52.5 L301.8 56.4 L305.3 60.5 L308.8 64.8 L312.3 69.2 L315.8 73.8 L319.2 78.5 L322.7 83.3 L326.2 88.1 L329.7 93.0 L333.2 97.8 L336.7 102.6 L340.2 107.4 L343.6 112.1 L347.1 116.7 L350.6 121.3 L354.1 125.7 L357.6 130.0 L361.1 134.1 L364.5 138.1 L368.0 141.9 L371.5 145.5 L375.0 149.0 L378.5 152.3 L382.0 155.4 L385.5 158.3 L388.9 161.1 L392.4 163.7 L395.9 166.1 L399.4 168.3 L402.9 170.4 L406.4 172.4 L409.8 174.1 L413.3 175.8 L416.8 177.3 L420.3 178.6 L423.8 179.9 L427.3 181.0 L430.8 182.0 L434.2 183.0 L437.7 183.8 L441.2 184.6 L444.7 185.2 L448.2 185.8 L451.7 186.4 L455.2 186.8 L458.6 187.2 L462.1 187.6 L465.6 187.9 L469.1 188.2 L472.6 188.5 L476.1 188.7 L479.5 188.9 L483.0 189.0 L486.5 189.2 L490.0 189.3" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
<g font-size="13" font-weight="700" fill="#4b4f63" text-anchor="middle">
<text x="62" y="182" font-size="11.5" font-weight="600">0,023</text>
<text x="157" y="168" font-size="11.5" font-weight="600">0,136</text>
<text x="208" y="150" font-size="11.5" font-weight="600">0,150</text>
<text x="243" y="120" font-size="11.5" font-weight="600">0,191</text>
<text x="277" y="120" font-size="11.5" font-weight="600">0,191</text>
<text x="363" y="168" font-size="11.5" font-weight="600">0,136</text>
<text x="458" y="182" font-size="11.5" font-weight="600">0,023</text>
</g>
<g font-size="14" font-weight="700" fill="#4b4f63" text-anchor="middle">
<text x="120.6" y="214"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text>
<text x="190.3" y="214"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text>
<text x="260.0" y="214" font-style="italic">μ</text>
<text x="329.7" y="214"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text>
<text x="399.4" y="214"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text>
<text x="215.2" y="240"><tspan font-style="italic">μ</tspan> − ½<tspan font-style="italic">σ</tspan></text>
<text x="304.8" y="240"><tspan font-style="italic">μ</tspan> + ½<tspan font-style="italic">σ</tspan></text>
</g>
</svg></figure>
<p>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</p>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om \(P_A\) te bepalen.</p>`,
          uitwerking: String.raw`\[ 200 = 203 - 3 = \mu_A - \tfrac{1}{2}\sigma_A \]
<p>\(P_A\) is zodoende \(0{,}191 + 0{,}191 + 0{,}150 + 0{,}136 + 0{,}023 = 0{,}191 + 0{,}500 = 0{,}691\).</p>`,
        },
        {
          deel: 'b',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Is \(P_B\) groter of kleiner dan \(P_A\)?<br>Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`\[ 200 = 207 - 7 = \mu_B - \tfrac{7}{12}\sigma_B \]
<p>De grens van het oppervlak dat overeenkomt met \(P_B\) ligt dus links van \(\mu_B - \tfrac{1}{2}\sigma_B = 201\).</p>
<p>\(P_B\) is dus groter dan \(P_A\).</p>`,
        },
        {
          deel: 'c',
          punten: 2,
          voor: String.raw`<p>Bert kan zijn balken ook kopen bij houthandel C in het volgende dorp. Deze houthandel beweert dat de balken die hij in voorraad heeft, een gemiddelde lengte hebben van 205 cm met een standaardafwijking van 10 cm. Om dit te toetsen meet Bert de lengte van de balken in een steekproef van 16 van deze balken. Hij neemt daarbij aan dat de standaardafwijking inderdaad 10 cm is en hij neemt een significantieniveau van \(\alpha = 5\%\).</p>`,
          tekst: String.raw`<p>Formuleer de nulhypothese en de alternatieve hypothese voor deze toetsingsprocedure.</p>`,
          uitwerking: String.raw`<p>\(H_0\colon \mu = 205\); \(H_1\colon \mu \ne 205\)</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>De gemiddelde lengte van de 16 balken in de steekproef is 200,5 cm.</p>`,
          tekst: String.raw`<p>Wat is de conclusie van deze toetsingsprocedure bij deze steekproefuitkomst? Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid \(T\) is normaal verdeeld met \(\mu_T = 205\) en \(\sigma_T = \dfrac{10}{\sqrt{16}} = 2{,}5\).</p>
<p>De grens van het verwerpingsgebied bij een tweezijdige toets met \(\alpha = 5\%\) is</p>
\[ g_l = \mu_T - 1{,}96\sigma_T = 205 - 1{,}96 \cdot 2{,}5 = 200{,}1 \]
<p>De gevonden steekproefuitkomst is groter dan deze grens, dus wordt \(H_0\) niet verworpen. <i>Er is niet genoeg reden om de bewering van houthandel C te verwerpen.</i></p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Een kolonie bacteriën',
      intro: String.raw`<p>In deze opgave onderzoeken we de groei van het gewicht van een kolonie bacteriën. Gedurende de eerste 10 uur van dit onderzoek groeit het gewicht van deze kolonie exponentieel. In deze periode wordt het gewicht bij benadering gegeven door</p>
\[ W_E(t) = 600 \cdot 1{,}5^t \]
<p>In deze formule is \(W_E(t)\) het gewicht van de kolonie in microgram (\(1\,\mu\text{g} = 10^{-6}\,\text{g}\)) en is \(t\) de tijd in uren.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de tijd waarin het gewicht van de kolonie volgens deze formule verdubbelt. Geef uw antwoord afgerond op hele minuten.</p>`,
          uitwerking: String.raw`<p>Voor de verdubbelingstijd \(T\) geldt</p>
\[ 1{,}5^T = 2 \Leftrightarrow T = {}^{1{,}5}\!\log(2) = \frac{\log(2)}{\log(1{,}5)} \approx 1{,}7095 \text{ uur} \]
<p>\(0{,}7095 \cdot 60 \approx 43\) minuten, dus de verdubbelingstijd is ongeveer 1 uur en 43 minuten.</p>`,
        },
        {
          deel: 'b',
          punten: 2,
          voor: String.raw`<p>Omdat de beschikbare hoeveelheid voedsel en de beschikbare ruimte beperkt zijn, is het exponentiële groeimodel na 10 uur niet meer geldig. In deze periode wordt het gewicht van de kolonie bij benadering gegeven door</p>
\[ W_B(t) = 250 \cdot \big(700 - 1527\mathrm{e}^{-0{,}1t}\big) \]
<p>In deze formule is \(W_B(t)\) het gewicht van de kolonie in microgram en is \(t\) de tijd in uren.</p>`,
          tekst: String.raw`<p>Toon aan dat het gewicht van de kolonie op \(t = 10\) volgens de tweede formule bij benadering gelijk is aan het gewicht van de kolonie op \(t = 10\) volgens de eerste formule.</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
W_E(10) &= 600 \cdot 1{,}5^{10} \approx 34\,599 \\
W_B(10) &= 250 \cdot \big(700 - 1527\mathrm{e}^{-0{,}1 \cdot 10}\big) = 250 \cdot \big(700 - 1527\mathrm{e}^{-1}\big) \approx 34\,562
\end{aligned} \]
<p>Beide zijn ongeveer 34 600 microgram.</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het tijdstip waarop het gewicht van de kolonie volgens de tweede formule gelijk is aan 0,17 g.</p>`,
          uitwerking: String.raw`<p>0,17 g is \(0{,}17 \cdot 10^6\) microgram. Op te lossen:</p>
\[ 250 \cdot \big(700 - 1527\mathrm{e}^{-0{,}1t}\big) = 0{,}17 \cdot 10^6 \]
<p>Links en rechts delen door 250 geeft \(700 - 1527\mathrm{e}^{-0{,}1t} = 680\), dus</p>
\[ 1527\mathrm{e}^{-0{,}1t} = 20 \Leftrightarrow \mathrm{e}^{-0{,}1t} = \frac{20}{1527} \Leftrightarrow -0{,}1t = \ln\left(\frac{20}{1527}\right) \Leftrightarrow t = -10 \cdot \ln\left(\frac{20}{1527}\right) \approx 43{,}35 \]
<p>Dat is op \(t \approx 43{,}35\) uur.</p>`,
        },
        {
          deel: 'd',
          punten: 2,
          voor: '',
          tekst: String.raw`<p>Hoe groot zal het gewicht van de kolonie volgens de tweede formule op den duur worden?</p>`,
          uitwerking: String.raw`<p>Als \(t\) groot wordt, dan wordt \(\mathrm{e}^{-0{,}1t}\) vrijwel 0.</p>
<p>Het gewicht wordt daarom vrijwel \(250 \cdot 700 = 175\,000\) microgram (dat is 0,175 g).</p>`,
        },
      ],
    },
  ],
};
