/* Voorbeeldtentamen Wiskunde A, 22 juli 2019. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
(window.TENTAMENS = window.TENTAMENS || {}).T5 = {
  nr: 5,
  datum: '22 juli 2019',
  duur: 180,
  cijfer: { deler: 10, plus: 1 },
  puntentabel: { 1: 19, 2: 15, 3: 17, 4: 16, 5: 14, 6: 9 },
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
          tekst: String.raw`<p>Los de vergelijking \(16x^3 + 9x = 24x^2\) algebraïsch op.</p>`,
          uitwerking: String.raw`<p>\(x = 0 \vee x = \tfrac{3}{4}\)</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: String.raw`<p>Gegeven worden lijn \(k\) met vergelijking \(x - 4y = 2\) en lijn \(l\) met vergelijking \(y = 2x + 7\). Lijn \(m\) is evenwijdig aan lijn \(k\) en gaat door de oorsprong \(O(0, 0)\).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het snijpunt van lijn \(l\) en lijn \(m\).</p>`,
          uitwerking: String.raw`<p>\(x = -4\); \(y = -1\)</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>In de figuur hieronder ziet u de grafiek van de functie \(f(x) = \sqrt{2x + 8}\).</p>
<figure class="tfig"><svg viewBox="0 0 520 240" role="img" aria-label="grafiek van f: begint op de x-as bij x = -4 en stijgt steeds minder snel">
<defs><marker id="t5pijl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="30" y1="196" x2="504" y2="196" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl1)"/>
<line x1="206" y1="228" x2="206" y2="14" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl1)"/>
<text x="214" y="26" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">y</text>
<text x="496" y="186" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">x</text>
<text x="62" y="188" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">f</text>
<path d="M78.0 196.0 L78.0 195.6 L78.0 195.2 L78.0 194.8 L78.0 194.4 L78.1 194.0 L78.1 193.6 L78.1 193.3 L78.2 192.9 L78.2 192.5 L78.2 192.1 L78.3 191.7 L78.3 191.3 L78.4 190.9 L78.5 190.5 L78.5 190.1 L78.6 189.7 L78.7 189.3 L78.8 188.9 L78.9 188.6 L79.0 188.2 L79.1 187.8 L79.2 187.4 L79.3 187.0 L79.4 186.6 L79.5 186.2 L79.6 185.8 L79.7 185.4 L79.9 185.0 L80.0 184.6 L80.2 184.2 L80.3 183.9 L80.5 183.5 L80.6 183.1 L80.8 182.7 L80.9 182.3 L81.1 181.9 L81.3 181.5 L81.5 181.1 L81.7 180.7 L81.8 180.3 L82.0 179.9 L82.2 179.5 L82.4 179.1 L82.6 178.8 L82.9 178.4 L83.1 178.0 L83.3 177.6 L83.5 177.2 L83.8 176.8 L84.0 176.4 L84.2 176.0 L84.5 175.6 L84.7 175.2 L85.0 174.8 L85.3 174.4 L85.5 174.1 L85.8 173.7 L86.1 173.3 L86.4 172.9 L86.6 172.5 L86.9 172.1 L87.2 171.7 L87.5 171.3 L87.8 170.9 L88.1 170.5 L88.5 170.1 L88.8 169.7 L89.1 169.3 L89.4 169.0 L89.8 168.6 L90.1 168.2 L90.4 167.8 L90.8 167.4 L91.1 167.0 L91.5 166.6 L91.9 166.2 L92.2 165.8 L92.6 165.4 L93.0 165.0 L93.4 164.6 L93.7 164.3 L94.1 163.9 L94.5 163.5 L94.9 163.1 L95.3 162.7 L95.8 162.3 L96.2 161.9 L96.6 161.5 L97.0 161.1 L97.4 160.7 L97.9 160.3 L98.3 159.9 L98.8 159.6 L99.2 159.2 L99.7 158.8 L100.1 158.4 L100.6 158.0 L101.0 157.6 L101.5 157.2 L102.0 156.8 L102.5 156.4 L103.0 156.0 L103.5 155.6 L104.0 155.2 L104.5 154.8 L105.0 154.5 L105.5 154.1 L106.0 153.7 L106.5 153.3 L107.0 152.9 L107.6 152.5 L108.1 152.1 L108.6 151.7 L109.2 151.3 L109.7 150.9 L110.3 150.5 L110.9 150.1 L111.4 149.8 L112.0 149.4 L112.6 149.0 L113.1 148.6 L113.7 148.2 L114.3 147.8 L114.9 147.4 L115.5 147.0 L116.1 146.6 L116.7 146.2 L117.3 145.8 L117.9 145.4 L118.6 145.1 L119.2 144.7 L119.8 144.3 L120.5 143.9 L121.1 143.5 L121.7 143.1 L122.4 142.7 L123.0 142.3 L123.7 141.9 L124.4 141.5 L125.0 141.1 L125.7 140.7 L126.4 140.3 L127.1 140.0 L127.8 139.6 L128.5 139.2 L129.2 138.8 L129.9 138.4 L130.6 138.0 L131.3 137.6 L132.0 137.2 L132.7 136.8 L133.4 136.4 L134.2 136.0 L134.9 135.6 L135.7 135.3 L136.4 134.9 L137.2 134.5 L137.9 134.1 L138.7 133.7 L139.4 133.3 L140.2 132.9 L141.0 132.5 L141.8 132.1 L142.6 131.7 L143.3 131.3 L144.1 130.9 L144.9 130.5 L145.7 130.2 L146.5 129.8 L147.4 129.4 L148.2 129.0 L149.0 128.6 L149.8 128.2 L150.7 127.8 L151.5 127.4 L152.3 127.0 L153.2 126.6 L154.0 126.2 L154.9 125.8 L155.8 125.5 L156.6 125.1 L157.5 124.7 L158.4 124.3 L159.3 123.9 L160.1 123.5 L161.0 123.1 L161.9 122.7 L162.8 122.3 L163.7 121.9 L164.6 121.5 L165.6 121.1 L166.5 120.8 L167.4 120.4 L168.3 120.0 L169.3 119.6 L170.2 119.2 L171.1 118.8 L172.1 118.4 L173.0 118.0 L174.0 117.6 L175.0 117.2 L175.9 116.8 L176.9 116.4 L177.9 116.0 L178.9 115.7 L179.8 115.3 L180.8 114.9 L181.8 114.5 L182.8 114.1 L183.8 113.7 L184.9 113.3 L185.9 112.9 L186.9 112.5 L187.9 112.1 L188.9 111.7 L190.0 111.3 L191.0 111.0 L192.1 110.6 L193.1 110.2 L194.2 109.8 L195.2 109.4 L196.3 109.0 L197.3 108.6 L198.4 108.2 L199.5 107.8 L200.6 107.4 L201.7 107.0 L202.8 106.6 L203.9 106.3 L205.0 105.9 L206.1 105.5 L207.2 105.1 L208.3 104.7 L209.4 104.3 L210.5 103.9 L211.7 103.5 L212.8 103.1 L213.9 102.7 L215.1 102.3 L216.2 101.9 L217.4 101.5 L218.6 101.2 L219.7 100.8 L220.9 100.4 L222.1 100.0 L223.2 99.6 L224.4 99.2 L225.6 98.8 L226.8 98.4 L228.0 98.0 L229.2 97.6 L230.4 97.2 L231.6 96.8 L232.8 96.5 L234.1 96.1 L235.3 95.7 L236.5 95.3 L237.8 94.9 L239.0 94.5 L240.2 94.1 L241.5 93.7 L242.7 93.3 L244.0 92.9 L245.3 92.5 L246.5 92.1 L247.8 91.7 L249.1 91.4 L250.4 91.0 L251.7 90.6 L253.0 90.2 L254.3 89.8 L255.6 89.4 L256.9 89.0 L258.2 88.6 L259.5 88.2 L260.8 87.8 L262.1 87.4 L263.5 87.0 L264.8 86.7 L266.2 86.3 L267.5 85.9 L268.9 85.5 L270.2 85.1 L271.6 84.7 L272.9 84.3 L274.3 83.9 L275.7 83.5 L277.1 83.1 L278.5 82.7 L279.8 82.3 L281.2 82.0 L282.6 81.6 L284.0 81.2 L285.4 80.8 L286.9 80.4 L288.3 80.0 L289.7 79.6 L291.1 79.2 L292.6 78.8 L294.0 78.4 L295.4 78.0 L296.9 77.6 L298.3 77.2 L299.8 76.9 L301.3 76.5 L302.7 76.1 L304.2 75.7 L305.7 75.3 L307.2 74.9 L308.6 74.5 L310.1 74.1 L311.6 73.7 L313.1 73.3 L314.6 72.9 L316.1 72.5 L317.7 72.2 L319.2 71.8 L320.7 71.4 L322.2 71.0 L323.8 70.6 L325.3 70.2 L326.8 69.8 L328.4 69.4 L329.9 69.0 L331.5 68.6 L333.1 68.2 L334.6 67.8 L336.2 67.5 L337.8 67.1 L339.4 66.7 L340.9 66.3 L342.5 65.9 L344.1 65.5 L345.7 65.1 L347.3 64.7 L349.0 64.3 L350.6 63.9 L352.2 63.5 L353.8 63.1 L355.4 62.7 L357.1 62.4 L358.7 62.0 L360.4 61.6 L362.0 61.2 L363.7 60.8 L365.3 60.4 L367.0 60.0 L368.6 59.6 L370.3 59.2 L372.0 58.8 L373.7 58.4 L375.4 58.0 L377.1 57.7 L378.8 57.3 L380.5 56.9 L382.2 56.5 L383.9 56.1 L385.6 55.7 L387.3 55.3 L389.0 54.9 L390.8 54.5 L392.5 54.1 L394.2 53.7 L396.0 53.3 L397.7 52.9 L399.5 52.6 L401.3 52.2 L403.0 51.8 L404.8 51.4 L406.6 51.0 L408.3 50.6 L410.1 50.2 L411.9 49.8 L413.7 49.4 L415.5 49.0 L417.3 48.6 L419.1 48.2 L420.9 47.9 L422.7 47.5 L424.6 47.1 L426.4 46.7 L428.2 46.3 L430.1 45.9 L431.9 45.5 L433.7 45.1 L435.6 44.7 L437.4 44.3 L439.3 43.9 L441.2 43.5 L443.0 43.2 L444.9 42.8 L446.8 42.4 L448.7 42.0 L450.6 41.6 L452.5 41.2 L454.4 40.8 L456.3 40.4 L458.2 40.0 L460.1 39.6 L462.0 39.2" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>\(A\) is het punt op de grafiek van \(f\) waar de helling van de grafiek gelijk is aan \(\tfrac{1}{4}\).</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide functie van \(f\) om de coördinaten van punt \(A\) te berekenen.</p>`,
          uitwerking: String.raw`<p>\(x = 4\); \(y = 4\)</p>`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de coördinaten van het (de) snijpunt(en) van de grafiek van \(f\) en de rechte lijn \(y = -2x + 4\).</p>`,
          uitwerking: String.raw`<p>\(x = \tfrac{1}{2}\); \(y = 3\)</p>`,
        },
      ],
    },
    {
      nr: 2,
      titel: 'Hemelwater',
      intro: String.raw`<p>Karen heeft een boerderij in Afrika. De opbrengst van een zeker gewas hangt af van de regenval in het groeiseizoen, dat in de maanden november en december valt. Als er te weinig of te veel regen valt, zal de opbrengst lager zijn. De opbrengst van dit gewas in tonnen als functie van de hoeveelheid regenval wordt gegeven door de formule</p>
\[ R(x) = \frac{7500x}{x^2 + 2500} \]
<p>In deze formule is \(R(x)\) de opbrengst van het gewas in tonnen en is \(x\) de hoeveelheid regenval in november en december uitgedrukt in mm (1 mm regenval = 1 liter per m<sup>2</sup>).<br>De grafiek van deze functie ziet u in de figuur hieronder.</p>
<figure class="tfig"><svg viewBox="0 0 520 230" role="img" aria-label="grafiek van R: stijgt vanaf x = 0 snel naar een top en daalt daarna langzaam">
<defs><marker id="t5pijl2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="40" y1="200" x2="505" y2="200" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl2)"/>
<line x1="40" y1="200" x2="40" y2="6" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl2)"/>
<text x="48" y="18" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">R</text>
<text x="497" y="190" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">x</text>
<path d="M40.0 200.0 L40.0 200.0 L40.0 199.9 L40.0 199.8 L40.0 199.6 L40.1 199.4 L40.1 199.1 L40.1 198.8 L40.2 198.4 L40.2 198.0 L40.3 197.5 L40.3 197.0 L40.4 196.4 L40.5 195.8 L40.6 195.2 L40.6 194.4 L40.7 193.7 L40.8 192.9 L40.9 192.0 L41.0 191.1 L41.1 190.1 L41.2 189.1 L41.4 188.0 L41.5 186.9 L41.6 185.8 L41.8 184.6 L41.9 183.3 L42.1 182.0 L42.2 180.7 L42.4 179.3 L42.5 177.8 L42.7 176.3 L42.9 174.8 L43.1 173.2 L43.3 171.6 L43.4 169.9 L43.6 168.2 L43.9 166.5 L44.1 164.7 L44.3 162.8 L44.5 161.0 L44.7 159.0 L45.0 157.1 L45.2 155.1 L45.4 153.1 L45.7 151.0 L46.0 148.9 L46.2 146.8 L46.5 144.6 L46.8 142.4 L47.0 140.2 L47.3 138.0 L47.6 135.7 L47.9 133.4 L48.2 131.1 L48.5 128.8 L48.8 126.5 L49.1 124.1 L49.5 121.7 L49.8 119.3 L50.1 117.0 L50.5 114.6 L50.8 112.2 L51.2 109.8 L51.5 107.4 L51.9 105.0 L52.3 102.6 L52.6 100.2 L53.0 97.8 L53.4 95.5 L53.8 93.2 L54.2 90.8 L54.6 88.5 L55.0 86.3 L55.4 84.0 L55.8 81.8 L56.2 79.6 L56.7 77.5 L57.1 75.4 L57.6 73.3 L58.0 71.3 L58.5 69.3 L58.9 67.3 L59.4 65.4 L59.8 63.6 L60.3 61.8 L60.8 60.0 L61.3 58.3 L61.8 56.7 L62.3 55.1 L62.8 53.6 L63.3 52.1 L63.8 50.7 L64.3 49.3 L64.9 48.0 L65.4 46.8 L65.9 45.6 L66.5 44.5 L67.0 43.5 L67.6 42.5 L68.1 41.6 L68.7 40.7 L69.3 40.0 L69.8 39.2 L70.4 38.5 L71.0 37.9 L71.6 37.4 L72.2 36.9 L72.8 36.5 L73.4 36.1 L74.0 35.8 L74.7 35.5 L75.3 35.3 L75.9 35.2 L76.6 35.1 L77.2 35.0 L77.8 35.0 L78.5 35.1 L79.2 35.2 L79.8 35.3 L80.5 35.5 L81.2 35.7 L81.9 36.0 L82.6 36.3 L83.2 36.7 L83.9 37.1 L84.7 37.5 L85.4 37.9 L86.1 38.4 L86.8 39.0 L87.5 39.5 L88.3 40.1 L89.0 40.7 L89.8 41.4 L90.5 42.0 L91.3 42.7 L92.0 43.5 L92.8 44.2 L93.6 45.0 L94.3 45.7 L95.1 46.5 L95.9 47.3 L96.7 48.2 L97.5 49.0 L98.3 49.9 L99.1 50.7 L100.0 51.6 L100.8 52.5 L101.6 53.4 L102.4 54.3 L103.3 55.3 L104.1 56.2 L105.0 57.1 L105.8 58.1 L106.7 59.0 L107.6 60.0 L108.4 60.9 L109.3 61.9 L110.2 62.9 L111.1 63.8 L112.0 64.8 L112.9 65.8 L113.8 66.7 L114.7 67.7 L115.6 68.7 L116.6 69.6 L117.5 70.6 L118.4 71.6 L119.4 72.5 L120.3 73.5 L121.3 74.5 L122.2 75.4 L123.2 76.4 L124.2 77.3 L125.2 78.3 L126.1 79.2 L127.1 80.2 L128.1 81.1 L129.1 82.0 L130.1 82.9 L131.1 83.9 L132.1 84.8 L133.2 85.7 L134.2 86.6 L135.2 87.5 L136.3 88.4 L137.3 89.3 L138.4 90.1 L139.4 91.0 L140.5 91.9 L141.5 92.7 L142.6 93.6 L143.7 94.5 L144.8 95.3 L145.9 96.1 L146.9 97.0 L148.0 97.8 L149.2 98.6 L150.3 99.4 L151.4 100.2 L152.5 101.0 L153.6 101.8 L154.8 102.6 L155.9 103.3 L157.0 104.1 L158.2 104.9 L159.4 105.6 L160.5 106.4 L161.7 107.1 L162.9 107.9 L164.0 108.6 L165.2 109.3 L166.4 110.0 L167.6 110.7 L168.8 111.4 L170.0 112.1 L171.2 112.8 L172.4 113.5 L173.7 114.2 L174.9 114.8 L176.1 115.5 L177.4 116.2 L178.6 116.8 L179.9 117.5 L181.1 118.1 L182.4 118.7 L183.7 119.3 L184.9 120.0 L186.2 120.6 L187.5 121.2 L188.8 121.8 L190.1 122.4 L191.4 123.0 L192.7 123.6 L194.0 124.1 L195.3 124.7 L196.6 125.3 L198.0 125.8 L199.3 126.4 L200.7 127.0 L202.0 127.5 L203.4 128.0 L204.7 128.6 L206.1 129.1 L207.4 129.6 L208.8 130.1 L210.2 130.7 L211.6 131.2 L213.0 131.7 L214.4 132.2 L215.8 132.7 L217.2 133.2 L218.6 133.6 L220.0 134.1 L221.5 134.6 L222.9 135.1 L224.3 135.5 L225.8 136.0 L227.2 136.4 L228.7 136.9 L230.1 137.3 L231.6 137.8 L233.1 138.2 L234.5 138.7 L236.0 139.1 L237.5 139.5 L239.0 139.9 L240.5 140.4 L242.0 140.8 L243.5 141.2 L245.0 141.6 L246.6 142.0 L248.1 142.4 L249.6 142.8 L251.2 143.2 L252.7 143.6 L254.2 144.0 L255.8 144.3 L257.4 144.7 L258.9 145.1 L260.5 145.5 L262.1 145.8 L263.7 146.2 L265.3 146.5 L266.8 146.9 L268.4 147.3 L270.1 147.6 L271.7 147.9 L273.3 148.3 L274.9 148.6 L276.5 149.0 L278.2 149.3 L279.8 149.6 L281.5 150.0 L283.1 150.3 L284.8 150.6 L286.4 150.9 L288.1 151.2 L289.8 151.5 L291.4 151.9 L293.1 152.2 L294.8 152.5 L296.5 152.8 L298.2 153.1 L299.9 153.4 L301.6 153.7 L303.4 153.9 L305.1 154.2 L306.8 154.5 L308.5 154.8 L310.3 155.1 L312.0 155.4 L313.8 155.6 L315.5 155.9 L317.3 156.2 L319.1 156.4 L320.8 156.7 L322.6 157.0 L324.4 157.2 L326.2 157.5 L328.0 157.7 L329.8 158.0 L331.6 158.3 L333.4 158.5 L335.2 158.8 L337.1 159.0 L338.9 159.2 L340.7 159.5 L342.6 159.7 L344.4 160.0 L346.3 160.2 L348.1 160.4 L350.0 160.7 L351.9 160.9 L353.8 161.1 L355.6 161.3 L357.5 161.6 L359.4 161.8 L361.3 162.0 L363.2 162.2 L365.1 162.4 L367.0 162.7 L369.0 162.9 L370.9 163.1 L372.8 163.3 L374.8 163.5 L376.7 163.7 L378.7 163.9 L380.6 164.1 L382.6 164.3 L384.5 164.5 L386.5 164.7 L388.5 164.9 L390.5 165.1 L392.5 165.3 L394.4 165.5 L396.4 165.7 L398.5 165.9 L400.5 166.0 L402.5 166.2 L404.5 166.4 L406.5 166.6 L408.6 166.8 L410.6 166.9 L412.6 167.1 L414.7 167.3 L416.8 167.5 L418.8 167.6 L420.9 167.8 L423.0 168.0 L425.0 168.2 L427.1 168.3 L429.2 168.5 L431.3 168.7 L433.4 168.8 L435.5 169.0 L437.6 169.2 L439.7 169.3 L441.9 169.5 L444.0 169.6 L446.1 169.8 L448.3 169.9 L450.4 170.1 L452.6 170.3 L454.7 170.4 L456.9 170.6 L459.1 170.7 L461.2 170.9 L463.4 171.0 L465.6 171.1 L467.8 171.3 L470.0 171.4 L472.2 171.6 L474.4 171.7 L476.6 171.9 L478.8 172.0 L481.0 172.1 L483.3 172.3 L485.5 172.4 L487.8 172.6 L490.0 172.7" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>Om winst te maken, moet de opbrengst van het gewas meer dan 60 ton zijn.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de hoeveelheid regenval waarbij de opbrengst van het gewas meer dan 60 ton is.</p>`,
          uitwerking: String.raw`<p>\(25 &lt; x &lt; 100\)</p>`,
        },
        {
          deel: 'b',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch de hoeveelheid regenval waarbij de opbrengst van het gewas maximaal is.</p>`,
          uitwerking: String.raw`<p>\(x = 50\)</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Denys heeft ook een boerderij in Afrika. De opbrengst van zijn gewas als functie van de hoeveelheid regenval wordt gegeven door</p>
\[ R(x) = 2x \cdot \mathrm{e}^{-0{,}02x} \]
<p>(\(R(x)\) in tonnen, \(x\) in mm regenval in het groeiseizoen).</p>
<p>Omdat er een rivier in de buurt is die voldoende water levert, kan Denys de regenval kunstmatig verhogen door te sproeien.</p>`,
          tekst: String.raw`<p>Gebruik de afgeleide van de opbrengstfunctie om te bepalen of het een goed idee is om de regenval kunstmatig te vergroten als de natuurlijke hoeveelheid regenval in het groeiseizoen 75 mm is.</p>`,
          uitwerking: String.raw`<p>\(R'(75) = -\mathrm{e}^{-1{,}5} &lt; 0\)</p>
<p>Extra beregening leidt dus tot een afname van de opbrengst, dus dat is geen goed idee.</p>`,
        },
      ],
    },
    {
      nr: 3,
      titel: 'Rad van Fortuin',
      intro: String.raw`<p>Om in het rustige zomerseizoen klanten te trekken, geven de winkeliers in een winkelcentrum vouchers aan hun klanten. Als je zo’n voucher inlevert, kun je een draai aan een rad van fortuin geven. Daarmee kun je waardebonnen winnen waarmee je korting krijgt op de prijs van je volgende aankoop in het winkelcentrum. We nemen voorlopig aan dat alle 30 uitkomsten op het rad van fortuin even waarschijnlijk zijn.</p>
<p>Als de uitkomst een klinker is (A, E, I, O, U), win je een waardebon van 10 euro en als de uitkomst één van de 21 medeklinkers is (de Y is ook een medeklinker!), win je een waardebon van 5 euro.<br>Als de uitkomst één van de vier jokers is, moet je nog een draai aan het rad geven. Als de uitkomst van de tweede draai weer een joker is, win je een waardebon van 100 euro, anders win je een waardebon van 5 euro, ongeacht het soort letter van de uitkomst.<br>De waarde van de waardebon die je zo kunt winnen, is een toevalsvariabele \(X\).</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Toon aan dat \(P(X = 5) = \frac{734}{900}\) en \(P(X = 100) = \frac{16}{900}\).</p>`,
          uitwerking: String.raw`\[ \begin{aligned}
P(X = 100) &= \frac{4}{30} \cdot \frac{4}{30} = \frac{16}{900} \\
P(X = 5) &= \frac{21}{30} + \frac{4}{30} \cdot \frac{26}{30} = \frac{734}{900}
\end{aligned} \]
<p class="alt">Kan ook:</p>
\[ P(X = 5) = 1 - \bigl(P(X = 100) + P(X = 10)\bigr) = \frac{734}{900} \]`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>De toevalsvariabele \(X\) heeft verwachtingswaarde \(E(X) = 7{,}5222\) en standaardafwijking \(\sigma(X) = 12{,}5797\).</p>`,
          tekst: String.raw`<p>Controleer met een duidelijke berekening dat \(E(X) = 7{,}5222\).</p>`,
          uitwerking: String.raw`\[ E(X) = 5 \cdot P(X = 5) + 10 \cdot P(X = 10) + 100 \cdot P(X = 100) = 5 \cdot \frac{734}{900} + 10 \cdot \frac{5}{30} + 100 \cdot \frac{16}{900} \]`,
        },
        {
          deel: 'c',
          punten: 4,
          voor: String.raw`<p>Op een zekere dag wordt dit spel 676 keer gespeeld. De totale waarde van de waardebonnen die gewonnen worden is een toevalsvariabele \(Y\).</p>`,
          tekst: String.raw`<p>Bereken \(E(Y)\) en \(\sigma(Y)\).</p>`,
          uitwerking: String.raw`\[ E(Y) = 676 \cdot E(X) = 676 \cdot 7{,}5222 = 5085{,}0; \quad \sigma(Y) = \sqrt{676} \cdot \sigma(X) = 26 \cdot 12{,}5797 = 327{,}1 \]`,
        },
        {
          deel: 'd',
          punten: 5,
          voor: String.raw`<p>Na enige tijd vermoeden de eigenaren van het winkelcentrum dat de kans dat de uitkomst van een draai met het rad van fortuin een joker is, groter is dan op grond van de bovenstaande beschrijving verwacht kan worden. Om dit te toetsen worden de uitkomsten van 100 keer draaien met het rad genoteerd.</p>`,
          tekst: String.raw`<p>Stel een toetsingsprocedure op voor deze situatie door de volgende vragen te beantwoorden:</p>
<ul>
<li>Welke toetsingsgrootheid zou u gebruiken?</li>
<li>Wat voor kansverdeling heeft deze toetsingsgrootheid en wat zijn de parameters hiervan?</li>
<li>Wat is de nulhypothese en wat is de alternatieve hypothese?</li>
<li>Welke informatie hebt u nog meer nodig om deze toetsingsprocedure uit te voeren?</li>
</ul>`,
          uitwerking: String.raw`<p>De toetsingsgrootheid is het aantal keren dat er een joker getrokken wordt.</p>
<p>De toetsingsgrootheid is binomiaal verdeeld met \(n = 100\) en \(p = \frac{4}{30}\).</p>
<p>\(H_0\colon p = \frac{4}{30}\); \(H_1\colon p > \frac{4}{30}\)</p>
<p>Je hebt verder de onbetrouwbaarheidsdrempel \(\alpha\) nodig en het steekproefresultaat.</p>`,
        },
      ],
    },
    {
      nr: 4,
      titel: 'Patat of aardappelpuree',
      intro: String.raw`<p>Boer Fred verbouwt aardappelen voor een fabriek die patat en aardappelpureepoeder produceert. Aardappelen met een gewicht van meer dan 85 gram kunnen worden gebruikt om patat van te maken, aardappelen die minder wegen kunnen alleen gebruikt worden voor aardappelpureepoeder. Daarom betaalt de fabriek 9 cent voor iedere aardappel die meer dan 85 gram weegt en betaalt de fabriek slechts 6 cent voor iedere aardappel die minder dan 85 gram weegt.<br>Het gewicht van de aardappelen uit de oogst van dit jaar is normaal verdeeld met een gemiddelde van \(\mu = 83\) gram en een standaardafwijking van \(\sigma = 4\) gram.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: String.raw`<figure class="tfig"><svg viewBox="0 0 520 260" role="img" aria-label="normale kromme met de oppervlakten tussen de grenzen; het gekleurde vlakdeel ligt tussen mu plus een half sigma en mu plus sigma">
<path d="M293.0 200 L293.0 54.4 L293.8 55.3 L294.6 56.2 L295.5 57.2 L296.3 58.2 L297.1 59.1 L297.9 60.1 L298.8 61.2 L299.6 62.2 L300.4 63.2 L301.2 64.3 L302.1 65.3 L302.9 66.4 L303.7 67.5 L304.6 68.6 L305.4 69.7 L306.2 70.9 L307.0 72.0 L307.9 73.1 L308.7 74.3 L309.5 75.5 L310.3 76.6 L311.1 77.8 L312.0 79.0 L312.8 80.2 L313.6 81.4 L314.4 82.6 L315.3 83.8 L316.1 85.0 L316.9 86.3 L317.8 87.5 L318.6 88.7 L319.4 89.9 L320.2 91.2 L321.1 92.4 L321.9 93.7 L322.7 94.9 L323.5 96.2 L324.4 97.4 L325.2 98.7 L326.0 99.9 L326.0 200 Z" fill="#c7d7fb"/>
<line x1="20" y1="200" x2="500" y2="200" stroke="#9aa0b4" stroke-width="1.5"/>
<line x1="128.0" y1="200" x2="128.0" y2="177.7" stroke="#9aa0b4" stroke-width="1.5"/><line x1="194.0" y1="200" x2="194.0" y2="99.9" stroke="#9aa0b4" stroke-width="1.5"/><line x1="227.0" y1="200" x2="227.0" y2="54.4" stroke="#9aa0b4" stroke-width="1.5"/><line x1="260.0" y1="200" x2="260.0" y2="35.0" stroke="#9aa0b4" stroke-width="1.5"/><line x1="293.0" y1="200" x2="293.0" y2="54.4" stroke="#9aa0b4" stroke-width="1.5"/><line x1="326.0" y1="200" x2="326.0" y2="99.9" stroke="#9aa0b4" stroke-width="1.5"/><line x1="392.0" y1="200" x2="392.0" y2="177.7" stroke="#9aa0b4" stroke-width="1.5"/>
<path d="M15.8 199.8 L17.4 199.8 L19.1 199.8 L20.7 199.8 L22.3 199.7 L23.9 199.7 L25.6 199.7 L27.2 199.7 L28.8 199.6 L30.5 199.6 L32.1 199.6 L33.7 199.5 L35.3 199.5 L37.0 199.5 L38.6 199.4 L40.2 199.4 L41.8 199.3 L43.5 199.2 L45.1 199.2 L46.7 199.1 L48.4 199.0 L50.0 199.0 L51.6 198.9 L53.2 198.8 L54.9 198.7 L56.5 198.6 L58.1 198.5 L59.8 198.3 L61.4 198.2 L63.0 198.1 L64.6 197.9 L66.3 197.8 L67.9 197.6 L69.5 197.4 L71.2 197.2 L72.8 197.0 L74.4 196.8 L76.0 196.6 L77.7 196.4 L79.3 196.1 L80.9 195.8 L82.5 195.6 L84.2 195.3 L85.8 194.9 L87.4 194.6 L89.1 194.2 L90.7 193.9 L92.3 193.5 L93.9 193.0 L95.6 192.6 L97.2 192.1 L98.8 191.6 L100.5 191.1 L102.1 190.6 L103.7 190.0 L105.3 189.4 L107.0 188.8 L108.6 188.1 L110.2 187.4 L111.9 186.7 L113.5 186.0 L115.1 185.2 L116.7 184.4 L118.4 183.5 L120.0 182.6 L121.6 181.7 L123.2 180.7 L124.9 179.7 L126.5 178.7 L128.1 177.6 L129.8 176.5 L131.4 175.3 L133.0 174.1 L134.6 172.8 L136.3 171.5 L137.9 170.2 L139.5 168.8 L141.2 167.4 L142.8 165.9 L144.4 164.4 L146.0 162.8 L147.7 161.2 L149.3 159.6 L150.9 157.9 L152.6 156.2 L154.2 154.4 L155.8 152.5 L157.4 150.7 L159.1 148.8 L160.7 146.8 L162.3 144.8 L163.9 142.8 L165.6 140.7 L167.2 138.6 L168.8 136.4 L170.5 134.3 L172.1 132.0 L173.7 129.8 L175.3 127.5 L177.0 125.2 L178.6 122.9 L180.2 120.5 L181.9 118.1 L183.5 115.7 L185.1 113.3 L186.7 110.9 L188.4 108.4 L190.0 106.0 L191.6 103.5 L193.3 101.1 L194.9 98.6 L196.5 96.1 L198.1 93.7 L199.8 91.2 L201.4 88.8 L203.0 86.3 L204.6 83.9 L206.3 81.5 L207.9 79.2 L209.5 76.8 L211.2 74.5 L212.8 72.2 L214.4 70.0 L216.0 67.8 L217.7 65.7 L219.3 63.6 L220.9 61.5 L222.6 59.5 L224.2 57.6 L225.8 55.7 L227.4 53.9 L229.1 52.2 L230.7 50.5 L232.3 48.9 L234.0 47.4 L235.6 45.9 L237.2 44.6 L238.8 43.3 L240.5 42.1 L242.1 41.0 L243.7 39.9 L245.3 39.0 L247.0 38.2 L248.6 37.4 L250.2 36.8 L251.9 36.3 L253.5 35.8 L255.1 35.5 L256.7 35.2 L258.4 35.1 L260.0 35.0 L261.6 35.1 L263.3 35.2 L264.9 35.5 L266.5 35.8 L268.1 36.3 L269.8 36.8 L271.4 37.4 L273.0 38.2 L274.7 39.0 L276.3 39.9 L277.9 41.0 L279.5 42.1 L281.2 43.3 L282.8 44.6 L284.4 45.9 L286.0 47.4 L287.7 48.9 L289.3 50.5 L290.9 52.2 L292.6 53.9 L294.2 55.7 L295.8 57.6 L297.4 59.5 L299.1 61.5 L300.7 63.6 L302.3 65.7 L304.0 67.8 L305.6 70.0 L307.2 72.2 L308.8 74.5 L310.5 76.8 L312.1 79.2 L313.7 81.5 L315.4 83.9 L317.0 86.3 L318.6 88.8 L320.2 91.2 L321.9 93.7 L323.5 96.1 L325.1 98.6 L326.7 101.1 L328.4 103.5 L330.0 106.0 L331.6 108.4 L333.3 110.9 L334.9 113.3 L336.5 115.7 L338.1 118.1 L339.8 120.5 L341.4 122.9 L343.0 125.2 L344.7 127.5 L346.3 129.8 L347.9 132.0 L349.5 134.3 L351.2 136.4 L352.8 138.6 L354.4 140.7 L356.1 142.8 L357.7 144.8 L359.3 146.8 L360.9 148.8 L362.6 150.7 L364.2 152.5 L365.8 154.4 L367.4 156.2 L369.1 157.9 L370.7 159.6 L372.3 161.2 L374.0 162.8 L375.6 164.4 L377.2 165.9 L378.8 167.4 L380.5 168.8 L382.1 170.2 L383.7 171.5 L385.4 172.8 L387.0 174.1 L388.6 175.3 L390.2 176.5 L391.9 177.6 L393.5 178.7 L395.1 179.7 L396.8 180.7 L398.4 181.7 L400.0 182.6 L401.6 183.5 L403.3 184.4 L404.9 185.2 L406.5 186.0 L408.1 186.7 L409.8 187.4 L411.4 188.1 L413.0 188.8 L414.7 189.4 L416.3 190.0 L417.9 190.6 L419.5 191.1 L421.2 191.6 L422.8 192.1 L424.4 192.6 L426.1 193.0 L427.7 193.5 L429.3 193.9 L430.9 194.2 L432.6 194.6 L434.2 194.9 L435.8 195.3 L437.5 195.6 L439.1 195.8 L440.7 196.1 L442.3 196.4 L444.0 196.6 L445.6 196.8 L447.2 197.0 L448.8 197.2 L450.5 197.4 L452.1 197.6 L453.7 197.8 L455.4 197.9 L457.0 198.1 L458.6 198.2 L460.2 198.3 L461.9 198.5 L463.5 198.6 L465.1 198.7 L466.8 198.8 L468.4 198.9 L470.0 199.0 L471.6 199.0 L473.3 199.1 L474.9 199.2 L476.5 199.2 L478.2 199.3 L479.8 199.4 L481.4 199.4 L483.0 199.5 L484.7 199.5 L486.3 199.5 L487.9 199.6 L489.5 199.6 L491.2 199.6 L492.8 199.7 L494.4 199.7 L496.1 199.7 L497.7 199.7 L499.3 199.8 L500.9 199.8 L502.6 199.8 L504.2 199.8" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
<text x="65.3" y="188.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text><text x="161.0" y="178.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="210.5" y="164.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,150</text><text x="243.5" y="142.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="276.5" y="142.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,191</text><text x="359.0" y="178.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,136</text><text x="454.7" y="188.0" fill="#4b4f63" text-anchor="middle" font-size="11.5" font-weight="600">0,023</text>
<line x1="128.0" y1="200" x2="128.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="128.0" y="222" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − 2σ</text><line x1="194.0" y1="200" x2="194.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="194.0" y="222" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − σ</text><line x1="260.0" y1="200" x2="260.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="260.0" y="222" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ</text><line x1="326.0" y1="200" x2="326.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="326.0" y="222" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + σ</text><line x1="392.0" y1="200" x2="392.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="392.0" y="222" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + 2σ</text><line x1="227.0" y1="200" x2="227.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="227.0" y="244" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ − ½σ</text><line x1="293.0" y1="200" x2="293.0" y2="205" stroke="#9aa0b4" stroke-width="1.5"/><text x="293.0" y="244" font-size="14" fill="#4b4f63" text-anchor="middle" font-style="italic">μ + ½σ</text>
</svg></figure>
<p>Een normale kansverdeling \(X\). De oppervlakte van het gekleurde vlakdeel komt overeen met \(P\left(\mu + \tfrac{1}{2}\sigma &lt; X &lt; \mu + \sigma\right) = 0{,}150\).</p>`,
          tekst: String.raw`<p>Gebruik de figuur hierboven om aan te tonen dat de kans dat een aardappel uit deze oogst meer dan 85 gram weegt, gelijk is aan \(0{,}309\).</p>`,
          uitwerking: String.raw`<p>\(85 = 83 + 2 = \mu + \tfrac{1}{2}\sigma\)</p>
<p>We zoeken dus het deel van de aardappels met een gewicht dat groter is dan \(\mu + \tfrac{1}{2}\sigma\).</p>
<p>Dit is \(0{,}150 + 0{,}136 + 0{,}023 = 0{,}309\).</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Fred heeft dit jaar 850 000 aardappelen geoogst.</p>`,
          tekst: String.raw`<p>Bereken de verwachte totale prijs waarvoor Fred deze aardappelen aan de fabriek zal verkopen.</p>`,
          uitwerking: String.raw`<p>5 887 950 cent</p>`,
        },
        {
          deel: 'c',
          punten: 5,
          voor: String.raw`<p>Bij een kwaliteitscontrole worden 50 aardappelen onderzocht die willekeurig gekozen zijn uit deze oogst.</p>`,
          tekst: String.raw`<p>Bereken de kans dat precies 15 van deze 50 aardappelen een gewicht van meer dan 85 gram hebben.</p>`,
          uitwerking: String.raw`\[ \binom{50}{15} \cdot 0{,}309^{15} \cdot (1 - 0{,}309)^{35} = 0{,}121186 \]`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Boer Barney verbouwt ook aardappelen voor deze fabriek. Het gewicht van de aardappelen in zijn oogst is normaal verdeeld met een gemiddelde van \(\mu = 82\) gram en een standaardafwijking van \(\sigma = 7\) gram. Barney heeft, net als Fred, 850 000 aardappelen geoogst.</p>`,
          tekst: String.raw`<p>Is de verwachte totale prijs van Barney’s oogst hoger of lager dan de verwachte totale prijs van Freds oogst? Motiveer uw antwoord!</p>`,
          uitwerking: String.raw`<p>Barney heeft een hogere opbrengst dan Fred als een groter deel van zijn aardappelen meer dan 85 gram weegt (en een lagere als een kleiner deel meer dan 85 gram weegt).</p>
<p>Voor Barney geldt \(\mu + \tfrac{1}{2}\sigma = 82 + 3\tfrac{1}{2} = 85\tfrac{1}{2}\).</p>
<p>Dit betekent dat de kans dat een aardappel van Barney meer dan 85 gram weegt groter is dan \(0{,}309\), dus is de opbrengst van Barney (naar verwachting) hoger.</p>`,
        },
      ],
    },
    {
      nr: 5,
      titel: 'Met rente terugbetalen',
      intro: String.raw`<p>Bert heeft een mooi huis gekocht in Midden Nederland. Om dit huis te financieren, heeft hij een hypotheek en een overbruggingskrediet afgesloten. De beginwaarde van de hypotheek is 126 000 euro. De rente is 2,4% per jaar en hij lost deze hypotheek af in 30 jaar, in maandelijkse termijnen van \(126\,000 / (30 \times 12) = 350\) euro. Deze termijnen moeten op de eerste dag van iedere maand betaald worden, samen met de rente van 0,2% van de resterende hypotheekschuld in de vorige maand. De transactiedatum van de koop van het huis is 1 juli 2019, dus de eerste betaling moet op 1 augustus 2019 plaatsvinden.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 3,
          voor: '',
          tekst: String.raw`<p>Neem de tabel hieronder over op uw antwoordblad en vul de zes ontbrekende getallen in.</p>
<table class="ttab"><thead><tr><th>Maand</th><th>Restschuld in euro</th><th>Te betalen rente in euro</th></tr></thead><tbody>
<tr><td>juli 2019</td><td>126 000</td><td>--</td></tr>
<tr><td>augustus 2019</td><td>125 650</td><td>252</td></tr>
<tr><td>september 2019</td><td>125 300</td><td></td></tr>
<tr><td>oktober 2019</td><td></td><td></td></tr>
<tr><td>november 2019</td><td></td><td></td></tr>
<tr><td>juni 2049</td><td>350</td><td></td></tr>
<tr><td>juli 2049</td><td>0</td><td>0,70</td></tr>
</tbody></table>`,
          uitwerking: String.raw`<p>Restschuld 1-10-2019: 124 950; 1-11-2019: 124 600</p>
<p>Rente 1-9-2019: 251,30; 1-10-2019: 250,60; 1-11-2019: 249,90; 1-6-2049: 1,40</p>
<table class="ttab"><thead><tr><th>Maand</th><th>Restschuld in euro</th><th>Te betalen rente in euro</th></tr></thead><tbody>
<tr><td>juli 2019</td><td>126 000</td><td>--</td></tr>
<tr><td>augustus 2019</td><td>125 650</td><td>252</td></tr>
<tr><td>september 2019</td><td>125 300</td><td><b>251,30</b></td></tr>
<tr><td>oktober 2019</td><td><b>124 950</b></td><td><b>250,60</b></td></tr>
<tr><td>november 2019</td><td><b>124 600</b></td><td><b>249,90</b></td></tr>
<tr><td>juni 2049</td><td>350</td><td><b>1,40</b></td></tr>
<tr><td>juli 2049</td><td>0</td><td>0,70</td></tr>
</tbody></table>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: '',
          tekst: String.raw`<p>Bereken algebraïsch het totale bedrag dat Bert aan rente moet betalen in deze 30 jaar.</p>`,
          uitwerking: String.raw`\[ \tfrac{1}{2} \cdot 360 \cdot (252 + 0{,}70) = 45\,486 \]`,
        },
        {
          deel: 'c',
          punten: 3,
          voor: String.raw`<p>Bert heeft zijn oude huis nog niet verkocht, dus heeft hij ook een overbruggingslening nodig van 100 000 euro. Tijdens de overbruggingsperiode betaalt hij geen rente en ook geen aflossing voor deze lening. Het volledige bedrag van de lening en de rente zal betaald worden op de transactiedatum van de verkoop van zijn oude huis. Dit bedrag hangt af van de duur van de overbruggingsperiode en wordt gegeven door de formule</p>
\[ B(t) = 100\,000 \cdot \mathrm{e}^{0{,}00015t} \]
<p>In deze formule is \(B(t)\) het totale te betalen bedrag in euro en is \(t\) de tijd in dagen, met \(t = 0\) op 1 juli 2019.</p>
<p>Aangezien de meeste klanten geen wiskundigen zijn, kan de bank die de overbruggingslening verstrekt deze formule niet publiceren. In plaats daarvan publiceert de bank de zogenaamde effectieve rente op jaarbasis, dat is de rente als percentage van het geleende bedrag die een klant zou moeten betalen als hij de lening na precies één jaar zou aflossen (1 jaar = 365 dagen, de schrikkeldag wordt verwaarloosd).</p>`,
          tekst: String.raw`<p>Bereken algebraïsch de effectieve rente op jaarbasis voor Berts overbruggingslening.</p>`,
          uitwerking: String.raw`<p>5,62765%</p>`,
        },
        {
          deel: 'd',
          punten: 4,
          voor: String.raw`<p>Na een tijdje heeft Bert zijn oude huis verkocht. Het totale bedrag dat hij moet betalen voor zijn overbruggingslening blijkt 101 496 euro te zijn.</p>`,
          tekst: String.raw`<p>Hoeveel dagen heeft Bert zijn overbruggingslening nodig gehad?</p>`,
          uitwerking: String.raw`<p>99 dagen</p>`,
        },
      ],
    },
    {
      nr: 6,
      titel: 'Veldmuizen',
      intro: String.raw`<p>Het aantal veldmuizen in een weide varieert door de prooi-roofdier cyclus. Als er weinig muizen zijn, zijn er ook weinig roofdieren, dus zal de muizenpopulatie groeien. Dit trekt meer roofdieren aan, wat op den duur zal leiden tot een even laag aantal muizen, dus vertrekken de roofdieren en kan de muizenpopulatie weer groeien, enzovoorts, enzovoorts.</p>
<p>Voor een zekere weide wordt dit verschijnsel voor de maanden juli en augustus gemodelleerd door de grafiek in onderstaande figuur.</p>
<figure class="tfig"><svg viewBox="0 0 520 300" role="img" aria-label="grafiek van N tegen t: sinusvormig tussen 600 en 1400 met toppen bij t = 5, 25 en 45">
<defs><marker id="t5pijl6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0b4"/></marker></defs>
<line x1="60.0" y1="262.0" x2="60.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="72.8" y1="262.0" x2="72.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="85.6" y1="262.0" x2="85.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="98.4" y1="262.0" x2="98.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="111.2" y1="262.0" x2="111.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="124.0" y1="262.0" x2="124.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="136.8" y1="262.0" x2="136.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="149.6" y1="262.0" x2="149.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="162.4" y1="262.0" x2="162.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="175.2" y1="262.0" x2="175.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="188.0" y1="262.0" x2="188.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="200.8" y1="262.0" x2="200.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="213.6" y1="262.0" x2="213.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="226.4" y1="262.0" x2="226.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="239.2" y1="262.0" x2="239.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="252.0" y1="262.0" x2="252.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="264.8" y1="262.0" x2="264.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="277.6" y1="262.0" x2="277.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="290.4" y1="262.0" x2="290.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="303.2" y1="262.0" x2="303.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="316.0" y1="262.0" x2="316.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="328.8" y1="262.0" x2="328.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="341.6" y1="262.0" x2="341.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="354.4" y1="262.0" x2="354.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="367.2" y1="262.0" x2="367.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="380.0" y1="262.0" x2="380.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="392.8" y1="262.0" x2="392.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="405.6" y1="262.0" x2="405.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="418.4" y1="262.0" x2="418.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="431.2" y1="262.0" x2="431.2" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="444.0" y1="262.0" x2="444.0" y2="24.5" stroke="#c9ccd8" stroke-width="1"/><line x1="456.8" y1="262.0" x2="456.8" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="469.6" y1="262.0" x2="469.6" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="482.4" y1="262.0" x2="482.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="262.0" x2="482.4" y2="262.0" stroke="#c9ccd8" stroke-width="1"/><line x1="60.0" y1="249.5" x2="482.4" y2="249.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="237.0" x2="482.4" y2="237.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="224.5" x2="482.4" y2="224.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="212.0" x2="482.4" y2="212.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="199.5" x2="482.4" y2="199.5" stroke="#c9ccd8" stroke-width="1"/><line x1="60.0" y1="187.0" x2="482.4" y2="187.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="174.5" x2="482.4" y2="174.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="162.0" x2="482.4" y2="162.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="149.5" x2="482.4" y2="149.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="137.0" x2="482.4" y2="137.0" stroke="#c9ccd8" stroke-width="1"/><line x1="60.0" y1="124.5" x2="482.4" y2="124.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="112.0" x2="482.4" y2="112.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="99.5" x2="482.4" y2="99.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="87.0" x2="482.4" y2="87.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="74.5" x2="482.4" y2="74.5" stroke="#c9ccd8" stroke-width="1"/><line x1="60.0" y1="62.0" x2="482.4" y2="62.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="49.5" x2="482.4" y2="49.5" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="37.0" x2="482.4" y2="37.0" stroke="#e4e6ee" stroke-width="0.7"/><line x1="60.0" y1="24.5" x2="482.4" y2="24.5" stroke="#e4e6ee" stroke-width="0.7"/>
<line x1="60" y1="262" x2="508" y2="262" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl6)"/>
<line x1="60" y1="262" x2="60" y2="12" stroke="#9aa0b4" stroke-width="1.5" marker-end="url(#t5pijl6)"/>
<text x="68" y="24" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">N</text>
<text x="502" y="254" font-size="14" font-weight="700" fill="#4b4f63" font-style="italic">t</text>
<text x="60.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">0</text><text x="124.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">10</text><text x="188.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">20</text><text x="252.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">30</text><text x="316.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">40</text><text x="380.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">50</text><text x="444.0" y="282.0" font-size="13" fill="#4b4f63" text-anchor="middle">60</text><text x="52.0" y="203.5" font-size="13" fill="#4b4f63" text-anchor="end">500</text><text x="52.0" y="141.0" font-size="13" fill="#4b4f63" text-anchor="end">1000</text><text x="52.0" y="78.5" font-size="13" fill="#4b4f63" text-anchor="end">1500</text>
<path d="M60.0 137.0 L61.0 134.6 L62.0 132.2 L62.9 129.8 L63.9 127.5 L64.9 125.1 L65.9 122.8 L66.8 120.5 L67.8 118.3 L68.8 116.1 L69.8 114.0 L70.7 111.9 L71.7 109.8 L72.7 107.8 L73.7 105.9 L74.6 104.1 L75.6 102.3 L76.6 100.6 L77.6 99.0 L78.5 97.5 L79.5 96.1 L80.5 94.8 L81.5 93.5 L82.4 92.4 L83.4 91.4 L84.4 90.4 L85.4 89.6 L86.4 88.9 L87.3 88.3 L88.3 87.8 L89.3 87.4 L90.3 87.2 L91.2 87.0 L92.2 87.0 L93.2 87.1 L94.2 87.3 L95.1 87.6 L96.1 88.0 L97.1 88.6 L98.1 89.2 L99.0 90.0 L100.0 90.8 L101.0 91.8 L102.0 92.9 L102.9 94.0 L103.9 95.3 L104.9 96.7 L105.9 98.2 L106.8 99.7 L107.8 101.3 L108.8 103.1 L109.8 104.9 L110.8 106.7 L111.7 108.7 L112.7 110.7 L113.7 112.7 L114.7 114.9 L115.6 117.0 L116.6 119.3 L117.6 121.5 L118.6 123.8 L119.5 126.1 L120.5 128.5 L121.5 130.9 L122.5 133.2 L123.4 135.6 L124.4 138.0 L125.4 140.4 L126.4 142.8 L127.3 145.2 L128.3 147.5 L129.3 149.9 L130.3 152.2 L131.2 154.4 L132.2 156.6 L133.2 158.8 L134.2 160.9 L135.2 163.0 L136.1 165.0 L137.1 167.0 L138.1 168.9 L139.1 170.7 L140.0 172.4 L141.0 174.1 L142.0 175.6 L143.0 177.1 L143.9 178.5 L144.9 179.8 L145.9 181.0 L146.9 182.1 L147.8 183.0 L148.8 183.9 L149.8 184.7 L150.8 185.4 L151.7 185.9 L152.7 186.4 L153.7 186.7 L154.7 186.9 L155.6 187.0 L156.6 187.0 L157.6 186.8 L158.6 186.6 L159.6 186.2 L160.5 185.8 L161.5 185.2 L162.5 184.5 L163.5 183.7 L164.4 182.8 L165.4 181.8 L166.4 180.6 L167.4 179.4 L168.3 178.1 L169.3 176.7 L170.3 175.2 L171.3 173.6 L172.2 171.9 L173.2 170.2 L174.2 168.4 L175.2 166.5 L176.1 164.5 L177.1 162.5 L178.1 160.4 L179.1 158.2 L180.0 156.0 L181.0 153.8 L182.0 151.5 L183.0 149.2 L184.0 146.9 L184.9 144.5 L185.9 142.1 L186.9 139.7 L187.9 137.4 L188.8 135.0 L189.8 132.6 L190.8 130.2 L191.8 127.8 L192.7 125.5 L193.7 123.2 L194.7 120.9 L195.7 118.6 L196.6 116.4 L197.6 114.3 L198.6 112.2 L199.6 110.1 L200.5 108.1 L201.5 106.2 L202.5 104.3 L203.5 102.6 L204.4 100.9 L205.4 99.3 L206.4 97.7 L207.4 96.3 L208.4 95.0 L209.3 93.7 L210.3 92.6 L211.3 91.5 L212.3 90.6 L213.2 89.7 L214.2 89.0 L215.2 88.4 L216.2 87.9 L217.1 87.5 L218.1 87.2 L219.1 87.1 L220.1 87.0 L221.0 87.1 L222.0 87.2 L223.0 87.5 L224.0 87.9 L224.9 88.5 L225.9 89.1 L226.9 89.8 L227.9 90.7 L228.8 91.6 L229.8 92.7 L230.8 93.9 L231.8 95.1 L232.8 96.5 L233.7 97.9 L234.7 99.5 L235.7 101.1 L236.7 102.8 L237.6 104.6 L238.6 106.4 L239.6 108.4 L240.6 110.4 L241.5 112.4 L242.5 114.5 L243.5 116.7 L244.5 118.9 L245.4 121.2 L246.4 123.5 L247.4 125.8 L248.4 128.1 L249.3 130.5 L250.3 132.9 L251.3 135.3 L252.3 137.7 L253.2 140.1 L254.2 142.4 L255.2 144.8 L256.2 147.2 L257.2 149.5 L258.1 151.8 L259.1 154.1 L260.1 156.3 L261.1 158.5 L262.0 160.6 L263.0 162.7 L264.0 164.7 L265.0 166.7 L265.9 168.6 L266.9 170.4 L267.9 172.2 L268.9 173.8 L269.8 175.4 L270.8 176.9 L271.8 178.3 L272.8 179.6 L273.7 180.8 L274.7 181.9 L275.7 182.9 L276.7 183.8 L277.6 184.6 L278.6 185.3 L279.6 185.8 L280.6 186.3 L281.6 186.6 L282.5 186.9 L283.5 187.0 L284.5 187.0 L285.5 186.9 L286.4 186.6 L287.4 186.3 L288.4 185.8 L289.4 185.3 L290.3 184.6 L291.3 183.8 L292.3 182.9 L293.3 181.9 L294.2 180.8 L295.2 179.6 L296.2 178.3 L297.2 176.9 L298.1 175.4 L299.1 173.8 L300.1 172.2 L301.1 170.4 L302.0 168.6 L303.0 166.7 L304.0 164.8 L305.0 162.8 L306.0 160.7 L306.9 158.5 L307.9 156.4 L308.9 154.1 L309.9 151.9 L310.8 149.5 L311.8 147.2 L312.8 144.9 L313.8 142.5 L314.7 140.1 L315.7 137.7 L316.7 135.3 L317.7 132.9 L318.6 130.5 L319.6 128.2 L320.6 125.8 L321.6 123.5 L322.5 121.2 L323.5 119.0 L324.5 116.7 L325.5 114.6 L326.4 112.5 L327.4 110.4 L328.4 108.4 L329.4 106.5 L330.4 104.6 L331.3 102.8 L332.3 101.1 L333.3 99.5 L334.3 98.0 L335.2 96.5 L336.2 95.1 L337.2 93.9 L338.2 92.7 L339.1 91.7 L340.1 90.7 L341.1 89.9 L342.1 89.1 L343.0 88.5 L344.0 88.0 L345.0 87.5 L346.0 87.2 L346.9 87.1 L347.9 87.0 L348.9 87.0 L349.9 87.2 L350.8 87.5 L351.8 87.9 L352.8 88.4 L353.8 89.0 L354.8 89.7 L355.7 90.6 L356.7 91.5 L357.7 92.5 L358.7 93.7 L359.6 94.9 L360.6 96.3 L361.6 97.7 L362.6 99.2 L363.5 100.8 L364.5 102.5 L365.5 104.3 L366.5 106.2 L367.4 108.1 L368.4 110.1 L369.4 112.1 L370.4 114.2 L371.3 116.4 L372.3 118.6 L373.3 120.8 L374.3 123.1 L375.2 125.4 L376.2 127.8 L377.2 130.1 L378.2 132.5 L379.2 134.9 L380.1 137.3 L381.1 139.7 L382.1 142.1 L383.1 144.5 L384.0 146.8 L385.0 149.2 L386.0 151.5 L387.0 153.8 L387.9 156.0 L388.9 158.2 L389.9 160.3 L390.9 162.4 L391.8 164.5 L392.8 166.4 L393.8 168.3 L394.8 170.2 L395.7 171.9 L396.7 173.6 L397.7 175.2 L398.7 176.7 L399.6 178.1 L400.6 179.4 L401.6 180.6 L402.6 181.7 L403.6 182.8 L404.5 183.7 L405.5 184.5 L406.5 185.2 L407.5 185.8 L408.4 186.2 L409.4 186.6 L410.4 186.8 L411.4 187.0 L412.3 187.0 L413.3 186.9 L414.3 186.7 L415.3 186.4 L416.2 185.9 L417.2 185.4 L418.2 184.7 L419.2 183.9 L420.1 183.1 L421.1 182.1 L422.1 181.0 L423.1 179.8 L424.0 178.5 L425.0 177.1 L426.0 175.7 L427.0 174.1 L428.0 172.4 L428.9 170.7 L429.9 168.9 L430.9 167.0 L431.9 165.1 L432.8 163.1 L433.8 161.0 L434.8 158.9 L435.8 156.7 L436.7 154.5 L437.7 152.2 L438.7 149.9 L439.7 147.6 L440.6 145.2 L441.6 142.8 L442.6 140.5 L443.6 138.1 L444.5 135.7 L445.5 133.3 L446.5 130.9 L447.5 128.5 L448.4 126.2 L449.4 123.8 L450.4 121.5" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
</svg></figure>
<p>Bij deze grafiek past een functievoorschrift van de vorm \(N(t) = A + B\sin(Ct)\).<br>In deze formule is \(N(t)\) het aantal veldmuizen in de weide en is \(t\) de tijd in dagen, met \(t = 0\) op 1 juli.</p>`,
      deelvragen: [
        {
          deel: 'a',
          punten: 5,
          voor: '',
          tekst: String.raw`<p>Bepaal waarden voor \(A\), \(B\) en \(C\) die overeenkomen met de informatie die de grafiek geeft.</p>`,
          uitwerking: String.raw`<p>\(A = 1000\); \(B = 400\); \(C = \dfrac{2\pi}{20}\)</p>`,
        },
        {
          deel: 'b',
          punten: 4,
          voor: String.raw`<p>Op 22 juli, dat is als \(t = 21\), zijn er 1124 veldmuizen in de weide.</p>`,
          tekst: String.raw`<p>Bereken de eerste twee datums na 22 juli waarop er 1124 veldmuizen in de weide zullen zijn.</p>`,
          uitwerking: String.raw`<p>30 juli en 11 augustus</p>`,
        },
      ],
    },
  ],
};
