/* Formulelijst Wiskunde A, zoals achterin elk tentamen. Bron: CCVX (ccvx.nl). Zie docs/adr/0002. */
var FORMULELIJST = (typeof window !== 'undefined' ? window : globalThis).FORMULELIJST = (typeof window !== 'undefined' ? window : globalThis).FORMULELIJST || {};
FORMULELIJST['wiskunde-a'] = [
  {
    kop: 'Tweedegraadsvergelijkingen',
    html: String.raw`<p>De oplossingen van de vergelijking \(ax^2 + bx + c = 0\) met \(a \ne 0\) en \(b^2 - 4ac \ge 0\) zijn</p>
\[ x = \frac{-b + \sqrt{b^2 - 4ac}}{2a} \quad \text{en} \quad x = \frac{-b - \sqrt{b^2 - 4ac}}{2a} \]`
  },
  {
    kop: 'Differentiëren',
    html: String.raw`<table class="ttab"><thead><tr><th>Naam van de regel</th><th>Functie</th><th>Afgeleide</th></tr></thead><tbody>
<tr><td>Somregel</td><td>\(s(x) = f(x) + g(x)\)</td><td>\(s'(x) = f'(x) + g'(x)\)</td></tr>
<tr><td>Productregel</td><td>\(p(x) = f(x) \cdot g(x)\)</td><td>\(p'(x) = f'(x) \cdot g(x) + f(x) \cdot g'(x)\)</td></tr>
<tr><td>Quotiëntregel</td><td>\(q(x) = \dfrac{f(x)}{g(x)}\)</td><td>\(q'(x) = \dfrac{f'(x) \cdot g(x) - f(x) \cdot g'(x)}{\big(g(x)\big)^2}\)</td></tr>
<tr><td>Kettingregel</td><td>\(k(x) = f(g(x))\)</td><td>\(k'(x) = f'\big(g(x)\big) \cdot g'(x)\) ofwel \(\dfrac{dk}{dx} = \dfrac{df}{dg} \cdot \dfrac{dg}{dx}\)</td></tr>
</tbody></table>`
  },
  {
    kop: 'Logaritmen',
    html: String.raw`<table class="ttab"><thead><tr><th>Regel</th><th>Voorwaarden</th></tr></thead><tbody>
<tr><td>\({}^{g}\!\log a + {}^{g}\!\log b = {}^{g}\!\log ab\)</td><td>\(g > 0,\ g \ne 1,\ a > 0,\ b > 0\)</td></tr>
<tr><td>\({}^{g}\!\log a - {}^{g}\!\log b = {}^{g}\!\log \dfrac{a}{b}\)</td><td>\(g > 0,\ g \ne 1,\ a > 0,\ b > 0\)</td></tr>
<tr><td>\({}^{g}\!\log a^p = p \cdot {}^{g}\!\log a\)</td><td>\(g > 0,\ g \ne 1,\ a > 0\)</td></tr>
<tr><td>\({}^{g}\!\log a = \dfrac{{}^{p}\!\log a}{{}^{p}\!\log g}\)</td><td>\(g > 0,\ g \ne 1,\ a > 0,\ p > 0,\ p \ne 1\)</td></tr>
</tbody></table>`
  },
  {
    kop: 'Rijen',
    html: String.raw`<table class="ttab"><tbody>
<tr><td><b>rekenkundige rij:</b></td><td>\(\text{Som} = \frac{1}{2} \cdot \text{aantal termen} \cdot (u_e + u_l)\)</td></tr>
<tr><td><b>meetkundige rij:</b></td><td>\(\text{Som} = \dfrac{u_{l+1} - u_e}{r - 1} \quad (r \ne 1)\)</td></tr>
<tr><td><i>In beide formules geldt:</i></td><td>\(e\) = rangnummer eerste term; \(l\) = rangnummer laatste term</td></tr>
</tbody></table>`
  },
  {
    kop: 'Kansrekening',
    html: String.raw`<p>Voor alle toevalsvariabelen \(X\) en \(Y\) geldt: \(E(X + Y) = E(X) + E(Y)\)</p>
<p>Voor onafhankelijke toevalsvariabelen \(X\) en \(Y\) geldt: \(\sigma(X + Y) = \sqrt{\sigma^2(X) + \sigma^2(Y)}\)</p>
<p>\(\sqrt{n}\)-wet:<br>Bij een serie van \(n\) onafhankelijk van elkaar herhaalde experimenten geldt voor de som \(S\) en voor het gemiddelde \(\overline{X}\) van de uitkomsten \(X\):</p>
\[ \begin{aligned} E(S) &= n \cdot E(X) & \qquad \sigma(S) &= \sqrt{n} \cdot \sigma(X) \\ E(\overline{X}) &= E(X) & \qquad \sigma(\overline{X}) &= \frac{\sigma(X)}{\sqrt{n}} \end{aligned} \]`
  },
  {
    kop: 'Binomiale verdeling',
    html: String.raw`<p>Voor de binomiaal verdeelde toevalsvariabele \(X\), waarbij \(n\) het aantal experimenten is en \(p\) de kans op succes per keer, geldt:</p>
\[ P(X = k) = \binom{n}{k} \cdot p^k \cdot (1 - p)^{n-k} \quad \text{met} \quad k = 0, 1, 2, \ldots, n \]
<p>Verwachtingswaarde: \(E(X) = np\)</p>
<p>Standaardafwijking: \(\sigma(X) = \sqrt{n \cdot p \cdot (1 - p)}\)</p>
<p>\(n\) en \(p\) zijn de parameters van de binomiale verdeling.</p>`
  },
  {
    kop: 'Normale verdeling',
    html: String.raw`<p>Voor een toevalsvariabele \(X\) die normaal verdeeld is met gemiddelde \(\mu\) en standaardafwijking \(\sigma\) geldt:</p>
<p>\(Z = \dfrac{X - \mu}{\sigma}\) is standaard normaal verdeeld en \(P(X < g) = P\left(Z < \dfrac{g - \mu}{\sigma}\right)\)</p>
<p>\(\mu\) en \(\sigma\) zijn de parameters van de normale verdeling.</p>`
  },
  {
    kop: 'Toetsen van hypothesen',
    html: String.raw`<p>Bij een toetsingsprocedure waarbij de toetsingsgrootheid \(T\) normaal verdeeld is met gemiddelde \(\mu_T\) en standaardafwijking \(\sigma_T\) zijn de grenswaarden voor het beslissingscriterium:</p>
<table class="ttab"><thead><tr><th>\(\alpha\)</th><th>linkszijdig</th><th>rechtszijdig</th><th>tweezijdig</th></tr></thead><tbody>
<tr><td>\(0{,}05\)</td><td>\(g = \mu_T - 1{,}645\sigma_T\)</td><td>\(g = \mu_T + 1{,}645\sigma_T\)</td><td>\(g_l = \mu_T - 1{,}96\sigma_T\)<br>\(g_r = \mu_T + 1{,}96\sigma_T\)</td></tr>
<tr><td>\(0{,}01\)</td><td>\(g = \mu_T - 2{,}33\sigma_T\)</td><td>\(g = \mu_T + 2{,}33\sigma_T\)</td><td>\(g_l = \mu_T - 2{,}58\sigma_T\)<br>\(g_r = \mu_T + 2{,}58\sigma_T\)</td></tr>
</tbody></table>`
  }
];
