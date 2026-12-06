/*
 * Plaatjes per vaardigheid. Elk plaatje is berekend uit een echte functie, verdeling of rij,
 * zodat nulpunten, snijpunten, toppen en oppervlaktes kloppen met de wiskunde erachter.
 * ILLUSTRATIE[id](kleur) geeft een <svg> van 124 bij 72.
 *
 * Stijl (6 december 2026): rustig, zoals een figuur in een wiskundeboek. Dunne lijnen, assen met een pijltje,
 * kleine punten, letters cursief met schreef. Raaklijnen doorgetrokken en dun; hulplijnen gestippeld;
 * asymptoten gestreept. De kleur van het onderdeel voor de grafiek, oranje voor wat je moet zien.
 */
const ILLUSTRATIE = (() => {
  const W = 124, H = 72, P = 7;
  const AC = '#d97706', AX = 'rgba(27, 29, 42, .45)', HULP = 'rgba(27, 29, 42, .38)';
  const r1 = n => +n.toFixed(1);

  const svg = body => `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${body}</svg>`;
  const line = (d, c, w = 2.4, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  // hulplijn (aflezen): fijn gestippeld; asymptoot of tweede tak: gestreept
  const dashed = (d, c = HULP, w = 1.3) => line(d, c, w, ' stroke-dasharray="1.2 3"');
  const streep = (d, c = HULP, w = 1.3) => line(d, c, w, ' stroke-dasharray="4 3" stroke-linecap="butt"');
  const fill = (d, c, op) => `<path d="${d}" fill="${c}" fill-opacity="${op}"/>`;
  const dot = (x, y, c, open) => `<circle cx="${x}" cy="${y}" r="${open ? 2.8 : 3}" fill="${open ? '#fff' : c}" stroke="${c}" stroke-width="1.6"/>`;
  // letters zoals in een formule (cursief, met schreef) en gewone woorden of getallen
  const label = (x, y, t, c, size = 11, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${size}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
  const woord = (x, y, t, c, size = 8, anchor = 'middle', gewicht = 600) => `<text x="${x}" y="${y}" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="${gewicht}" font-size="${size}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
  const pijlpunt = (x, y, dx, dy, c = AX, w = 1.2) => `<path d="M${r1(x - 4 * dx - 2.6 * dy)} ${r1(y - 4 * dy - 2.6 * dx)}L${r1(x)} ${r1(y)}L${r1(x - 4 * dx + 2.6 * dy)} ${r1(y - 4 * dy + 2.6 * dx)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // assenstelsel: x-bereik en y-bereik naar een vak in pixels
  function frame(xr, yr, box = [P, W - P, P, H - P]) {
    const [l, r, t, b] = box;
    const X = x => r1(l + (x - xr[0]) / (xr[1] - xr[0]) * (r - l));
    const Y = y => r1(b - (y - yr[0]) / (yr[1] - yr[0]) * (b - t));
    const pts = (fn, a, z, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (z - a) * i / n; return [X(x), Y(fn(x))]; });
    const curve = (fn, a = xr[0], z = xr[1]) => pts(fn, a, z).map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
    const area = (fn, a, z, base = 0) => `M${X(a)} ${Y(base)}` + pts(fn, a, z).map(([x, y]) => `L${x} ${y}`).join('') + `L${X(z)} ${Y(base)}Z`;
    const seg = (x1, y1, x2, y2) => `M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}`;
    // assen door de oorsprong als die in beeld is, anders langs de rand; met een pijltje aan het eind
    const x0 = xr[0] < 0 && xr[1] > 0 ? 0 : xr[0], y0 = yr[0] < 0 && yr[1] > 0 ? 0 : yr[0];
    const axes = () => line(seg(xr[0], y0, xr[1], y0), AX, 1.1) + pijlpunt(X(xr[1]), Y(y0), 1, 0)
      + line(seg(x0, yr[0], x0, yr[1]), AX, 1.1) + pijlpunt(X(x0), Y(yr[1]), 0, -1);
    const xas = () => line(seg(xr[0], y0, xr[1], y0), AX, 1.1);
    // raaklijn in x = a met helling s, van a − l tot a + r
    const raak = (f, a, s, l, r) => line(seg(a - l, f(a) - s * l, a + r, f(a) + s * r), AC, 1.6);
    return { X, Y, curve, area, seg, axes, xas, raak };
  }
  const bars = (vals, c, hi = -1, x0 = 10, x1 = 114, max = Math.max(...vals)) => {
    const step = (x1 - x0) / vals.length, w = Math.min(13, step * 0.62);
    return vals.map((v, i) => { const h = r1(v / max * 56); return `<rect x="${r1(x0 + i * step + (step - w) / 2)}" y="${r1(H - P - h)}" width="${r1(w)}" height="${h}" rx="1" fill="${i === hi ? AC : c}" fill-opacity="${i === hi ? 1 : 0.85}"/>`; }).join('')
      + line(`M${x0 - 2} ${H - P}H${x1 + 2}`, AX, 1.1);
  };
  const phi = z => Math.exp(-z * z / 2);
  const binom = (n, p) => { const c = k => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }; return Array.from({ length: n + 1 }, (_, k) => c(k) * p ** k * (1 - p) ** (n - k)); };
  const sub = (t, s) => `${t}<tspan dy="2.5" font-size="7.5">${s}</tspan>`;

  // sinusoïde y = sin(2π(t − 0,5)/4): evenwichtsstand 0, amplitude 1, periode 4, beginpunt 0,5
  const SIN = { xr: [0, 9], yr: [-1.4, 1.4], f: t => Math.sin(2 * Math.PI * (t - 0.5) / 4) };

  const A = {
    mix: c => svg(`<circle cx="24" cy="36" r="13" fill="#2563eb" fill-opacity=".85"/><rect x="49" y="23" width="26" height="26" rx="3" fill="#db2777" fill-opacity=".85"/><path d="M90 49 L104 23 L118 49 Z" fill="#ca8a04" fill-opacity=".85"/><path d="M6 64 C 40 58, 80 70, 118 60" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`),

    // f(x) = ¼(x + 2)(x − 1)(x − 3): nulpunten −2, 1 en 3
    veelterm: c => { const F = frame([-2.6, 3.6], [-3.2, 2.6]), f = x => (x + 2) * (x - 1) * (x - 3) / 4;
      return svg(F.axes() + line(F.curve(f, -2.5, 3.55), c) + [-2, 1, 3].map(x => dot(F.X(x), F.Y(0), AC, true)).join('')); },
    // 2^x = 5 geeft x = log₂ 5 ≈ 2,32
    expo: c => { const F = frame([-3, 3.2], [-0.6, 9.6]), x = Math.log2(5);
      return svg(F.axes() + dashed(F.seg(-3, 5, x, 5) + F.seg(x, 5, x, 0)) + line(F.curve(x => 2 ** x, -3, 3.2), c) + dot(F.X(x), F.Y(5), c)
        + dot(F.X(x), F.Y(0), AC) + label(F.X(-2.2), F.Y(5) - 3, '5', HULP, 9)); },
    // √(x + 7) = x + 1: x = 2 klopt, x = −3 hoort bij −√(x + 7) en valt af
    wortel: c => { const F = frame([-7.6, 4.2], [-3.8, 5.4]);
      return svg(F.axes() + streep(F.curve(x => -Math.sqrt(Math.max(0, x + 7)), -7, 4.2), c + '88') + line(F.seg(-4.6, -3.6, 4.2, 5.2), AC, 1.8)
        + line(F.curve(x => Math.sqrt(Math.max(0, x + 7)), -7, 4.2), c) + dot(F.X(-3), F.Y(-2), AC, true) + dot(F.X(2), F.Y(3), c)); },
    // f(x) = ⅓x³ − x: raaklijn in x = −1,6 (helling f′(−1,6) = 1,56) en een horizontale raaklijn in het dal x = 1
    afgeleide: c => { const F = frame([-2.15, 2.15], [-1.3, 1.3]), f = x => x ** 3 / 3 - x, a = -1.6;
      return svg(F.axes() + line(F.curve(f), c) + F.raak(f, a, a * a - 1, 0.5, 0.6) + F.raak(f, 1, 0, 0.55, 0.55)
        + dot(F.X(a), F.Y(f(a)), c) + dot(F.X(1), F.Y(f(1)), c)); },
    // y = log x: van R = 6 naar log R ≈ 0,78 en terug
    formules: c => { const F = frame([0, 10.5], [-0.6, 1.15]), y = Math.log10(6);
      return svg(F.axes() + dashed(F.seg(6, 0, 6, y) + F.seg(0, y, 6, y)) + line(F.curve(Math.log10, 0.26, 10.5), c) + dot(F.X(6), F.Y(y), c)); },
    // y = ½x + 1 en y = −x + 4 snijden in (2, 2); hellingsdriehoek met Δx = 1,5 en Δy = 0,75
    lijnen: c => { const F = frame([-0.5, 5], [-0.5, 5]);
      return svg(F.axes() + line(F.seg(3, 2.5, 4.5, 2.5) + F.seg(4.5, 2.5, 4.5, 3.25), HULP, 1.1) + line(F.seg(-0.4, 4.4, 4.4, -0.4), AC, 1.8)
        + line(F.seg(-0.5, 0.75, 5, 3.5), c) + dot(F.X(2), F.Y(2), c)); },
    // meetkundige rij u(n) = 1,5ⁿ: elke term 1,5 keer de vorige
    rijen: c => svg(bars([0, 1, 2, 3, 4].map(n => 1.5 ** n), c)),

    // opbrengst R = 10q − q², kosten K = 2q + 4: winst waar R boven K ligt (q = 4 ± √12)
    'opt-formule': c => { const F = frame([0, 10], [-2, 27]), R = q => 10 * q - q * q, K = q => 2 * q + 4, a = 4 - Math.sqrt(12), b = 4 + Math.sqrt(12);
      const band = `M${F.X(a)} ${F.Y(K(a))}` + F.curve(R, a, b).replace(/^M/, 'L') + `L${F.X(b)} ${F.Y(K(b))}Z`;
      return svg(F.axes() + fill(band, c, 0.16) + line(F.curve(K, 0, 10), AC, 1.8) + line(F.curve(R), c) + label(F.X(9.6), F.Y(K(9.6)) - 4, 'K', AC, 10) + label(F.X(1.2), F.Y(R(1.2)) - 6, 'R', c, 10)); },
    // f(x) = 8x/(x + 1), raaklijn in x = 1 met helling f′(1) = 8/(1 + 1)² = 2
    'opt-afgeleide': c => { const F = frame([-0.3, 6.3], [-0.6, 8]), f = x => 8 * x / (x + 1);
      return svg(F.axes() + F.raak(f, 1, 2, 1.1, 1.6) + line(F.curve(f, 0, 6.3), c) + dot(F.X(1), F.Y(4), c)); },
    // machtsregel: f(x) = ⅓x³ − x en f′(x) = x² − 1 (oranje): de macht wordt één lager; f′ = 0 waar f een top heeft
    'afg-macht': c => { const F = frame([-2.1, 2.1], [-1.5, 1.9]), f = x => x ** 3 / 3 - x, d = x => x * x - 1;
      return svg(F.axes() + dashed(F.seg(-1, 0, -1, f(-1)) + F.seg(1, 0, 1, f(1))) + line(F.curve(d, -1.68, 1.68), AC, 1.8) + line(F.curve(f, -2.1, 2.1), c)
        + dot(F.X(-1), F.Y(0), AC, true) + dot(F.X(1), F.Y(0), AC, true) + label(F.X(-0.6), F.Y(1.1), 'f', c) + label(F.X(1.9), F.Y(1.55), 'f′', AC)); },
    // productregel als rechthoek: f · g (vlak), met de stroken f′ · g (rechts) en f · g′ (boven) als de toename
    'afg-product': c => svg(`<rect x="24" y="24" width="60" height="36" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.6"/>`
      + `<rect x="84" y="24" width="12" height="36" fill="${AC}" fill-opacity=".55" stroke="${AC}" stroke-width="1.2"/><rect x="24" y="12" width="60" height="12" fill="${AC}" fill-opacity=".3" stroke="${AC}" stroke-width="1.2"/>`
      + label(54, 46, 'f · g', c, 12) + label(54, 69, 'f', c, 10) + label(15, 45, 'g', c, 10) + label(108, 45, 'f′g', AC, 9) + label(54, 21, 'fg′', AC, 9)),
    // kettingregel: x gaat eerst door de binnenkant u en dan door de buitenkant √u
    'afg-ketting': c => svg(`<rect x="34" y="20" width="32" height="28" rx="3" fill="${AC}" fill-opacity=".12" stroke="${AC}" stroke-width="1.5"/>`
      + `<rect x="82" y="20" width="32" height="28" rx="3" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.5"/>`
      + line('M16 34H32M66 34H80', AX, 1.2) + pijlpunt(33, 34, 1, 0) + pijlpunt(81, 34, 1, 0)
      + label(10, 38, 'x', c, 12) + label(50, 38, 'u', AC, 13) + label(98, 39, '√u', c, 13) + woord(50, 61, 'binnen', AC) + woord(98, 61, 'buiten', c)),
    // y = eˣ: in x = 1 is de helling e, even groot als de hoogte (hellingsdriehoek met Δx = 1 en Δy = e)
    'afg-emacht': c => { const F = frame([-2.3, 2.1], [-0.4, 7.6]), e = Math.E;
      return svg(F.axes() + line(F.seg(1, e, 2, e) + F.seg(2, e, 2, 2 * e), HULP, 1.1) + F.raak(Math.exp, 1, e, 1.15, 1.1)
        + line(F.curve(Math.exp, -2.3, 2.02), c) + dot(F.X(1), F.Y(e), c) + woord(F.X(1.5), F.Y(e) + 9, '1', HULP, 8, 'middle', 500) + label(F.X(2) + 5, F.Y(1.5 * e) + 4, 'e', AC, 10)); },
    // f(x) = 20x/(x² + 4): maximum 5 bij x = 2 (f′(2) = 0)
    'opt-extreem': c => { const F = frame([-0.3, 9], [-0.6, 6.2]), f = x => 20 * x / (x * x + 4);
      return svg(F.axes() + dashed(F.seg(2, 0, 2, 5)) + F.raak(f, 2, 0, 1.1, 1.3) + line(F.curve(f, 0, 9), c) + dot(F.X(2), F.Y(5), c) + dot(F.X(2), F.Y(0), AC)); },
    // 20x/(x² + 4) > 4 precies als 1 < x < 4
    'opt-vergelijking': c => { const F = frame([-0.3, 9], [-0.6, 6.2]), f = x => 20 * x / (x * x + 4);
      return svg(F.axes() + dashed(F.seg(1, 0, 1, 4) + F.seg(4, 0, 4, 4)) + line(F.seg(1, 0, 4, 0), AC, 3, ' stroke-linecap="butt"') + line(F.seg(-0.3, 4, 9, 4), AC, 1.3)
        + line(F.curve(f, 0, 9), c + '66', 2.2) + line(F.curve(f, 1, 4), c) + dot(F.X(1), F.Y(4), c, true) + dot(F.X(4), F.Y(4), c, true)); },
    // f(x) = ⅓x³ − x stijgt voor x < −1 en x > 1 (f′ > 0) en daalt daartussen (f′ < 0)
    'opt-helling': c => { const F = frame([-2.15, 2.15], [-1.3, 1.3]), f = x => x ** 3 / 3 - x;
      return svg(F.axes() + line(F.curve(f, -2.15, -1), c) + line(F.curve(f, -1, 1), AC) + line(F.curve(f, 1, 2.15), c)
        + dot(F.X(-1), F.Y(f(-1)), c, true) + dot(F.X(1), F.Y(f(1)), c, true)); },
    // route A → B → C met een 3-4-5-driehoek, op schaal
    'opt-meetkunde': c => { const F = frame([-0.5, 8.5], [-1.1, 3.645]);
      return svg(line(F.seg(-0.5, 0, 8.5, 0), AX, 1.1) + dashed(F.seg(8, 0, 8, 3)) + line(`M${F.X(7.45)} ${F.Y(0)}L${F.X(7.45)} ${F.Y(0.55)}L${F.X(8)} ${F.Y(0.55)}`, HULP, 1)
        + line(F.seg(0, 0, 4, 0) + `L${F.X(8)} ${F.Y(3)}`, c) + dot(F.X(0), F.Y(0), c) + dot(F.X(4), F.Y(0), c) + dot(F.X(8), F.Y(3), c)
        + woord(F.X(6), F.Y(-0.95), '4', HULP, 9, 'middle', 500) + woord(F.X(8.32), F.Y(1.25), '3', HULP, 9, 'middle', 500) + woord(F.X(5.6), F.Y(2.15), '5', AC, 9, 'middle', 700)); },

    // 3 · 2 = 6 mogelijkheden
    'kans-tellen': c => { const L1 = [12, 36, 60], e = [], n = [];
      L1.forEach(y => { e.push(`M14 36L60 ${y}`); [-6, 6].forEach(d => { e.push(`M60 ${y}L106 ${y + d}`); n.push(dot(106, y + d, AC)); }); n.push(dot(60, y, c)); });
      return svg(line(e.join(''), c, 1.5) + dot(14, 36, c) + n.join('')); },
    // rooster van twee dobbelstenen: de 6 worpen met som 7
    'kans-dobbel': c => { const s = 9.5, x0 = (W - 6 * s) / 2, y0 = (H - 6 * s) / 2, r = [];
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) r.push(`<rect x="${r1(x0 + (j - 1) * s)}" y="${r1(y0 + (i - 1) * s)}" width="${s}" height="${s}" fill="${i + j === 7 ? AC : '#fff'}" fill-opacity="${i + j === 7 ? 0.8 : 1}" stroke="${c}" stroke-opacity=".4" stroke-width=".8"/>`);
      return svg(r.join('')); },
    // kansboom: P(minstens één) = 1 − P(geen), het pad 'geen, geen' oranje
    'kans-boom': c => svg(line('M12 36L58 18M58 18L104 9M58 18L104 27M12 36L58 54M58 54L104 45', c, 1.5) + line('M12 36L58 54L104 63', AC, 2.2)
      + [[12, 36], [58, 18], [104, 9], [104, 27], [104, 45]].map(([x, y]) => dot(x, y, c)).join('') + dot(58, 54, AC) + dot(104, 63, AC)),
    // binomiale verdeling n = 8, p = 0,4; P(X = 3) uitgelicht
    'kans-binom': c => svg(bars(binom(8, 0.4), c, 3)),
    // winst −2, 3, 8 met kansen 0,6; 0,3; 0,1 → E(W) = 0,5 (het zwaartepunt)
    'kans-verwachting': c => { const F = frame([-4, 10], [0, 0.66]), v = [[-2, 0.6], [3, 0.3], [8, 0.1]];
      return svg(line(F.seg(-4, 0, 10, 0), AX, 1.1) + v.map(([x, p]) => `<rect x="${F.X(x) - 5}" y="${F.Y(p)}" width="10" height="${r1(F.Y(0) - F.Y(p))}" rx="1" fill="${c}" fill-opacity=".85"/>`).join('')
        + dashed(F.seg(0.5, 0, 0.5, 0.64), AC, 1.3) + `<path d="M${F.X(0.5) - 4.5} ${F.Y(0) + 6}L${F.X(0.5)} ${F.Y(0) + 0.5}L${F.X(0.5) + 4.5} ${F.Y(0) + 6}Z" fill="${AC}"/>`); },

    // normale verdeling: 68% binnen μ ± σ, 95% binnen μ ± 2σ
    'nv-vuistregels': c => { const F = frame([-3.3, 3.3], [0, 1.08]);
      return svg(fill(F.area(phi, -2, 2), c, 0.14) + fill(F.area(phi, -1, 1), c, 0.28) + F.xas() + line(F.curve(phi), c)
        + [-2, -1, 1, 2].map(z => line(F.seg(z, 0, z, phi(z)), c, 0.8)).join('')); },
    // gegeven rechterstaart en de gespiegelde linkerstaart (symmetrie)
    'nv-figuur': c => { const F = frame([-3.3, 3.3], [0, 1.08]);
      return svg(fill(F.area(phi, 1, 3.3), AC, 0.55) + fill(F.area(phi, -3.3, -1), AC, 0.2) + dashed(F.seg(0, 0, 0, 1)) + F.xas() + line(F.curve(phi), c)); },
    // √n-wet: het gemiddelde van 4 waarnemingen heeft σ/2, dus een twee keer zo smalle en hoge kromme
    'nv-som': c => { const F = frame([-3.3, 3.3], [0, 1.08]);
      return svg(F.xas() + line(F.curve(z => 0.5 * phi(z)), AC, 1.6) + line(F.curve(z => phi(2 * z)), c)); },
    // eerst een normale kans, daarna binomiaal (n = 5, p = 0,3)
    'nv-binom': c => { const F = frame([-3, 3], [0, 1.08], [6, 58, P, H - P]);
      return svg(fill(F.area(phi, 0.52, 3), AC, 0.55) + F.xas() + line(F.curve(phi), c, 2.2) + line('M61 36h8', AX, 1.2) + pijlpunt(69, 36, 1, 0) + bars(binom(5, 0.3), c, -1, 72, 118)); },
    // N(−1; 0,7) en N(1,2; 1) met dezelfde grens 0,4
    'nv-vergelijk': c => { const F = frame([-3.4, 4.4], [0, 1.5]), f1 = z => phi((z + 1) / 0.7) / 0.7, f2 = z => phi(z - 1.2);
      return svg(fill(F.area(f1, 0.4, 4.4), c, 0.3) + fill(F.area(f2, 0.4, 4.4), AC, 0.2) + F.xas()
        + line(F.curve(f2), AC, 1.8) + line(F.curve(f1), c, 2.2) + dashed(F.seg(0.4, 0, 0.4, 1.45))); },
    // H₀ in het midden, H₁ wijst naar rechts
    'toets-hyp': c => { const F = frame([-3.3, 3.3], [0, 1.4]);
      return svg(F.xas() + dashed(F.seg(0, 0, 0, 1)) + line(F.curve(phi), c)
        + label(F.X(0), F.Y(1.1), sub('H', '0'), c, 12) + line(`M${F.X(1.6)} ${F.Y(0.62)}h18`, AC, 1.6) + pijlpunt(F.X(1.6) + 18, F.Y(0.62), 1, 0, AC, 1.6) + label(F.X(2.45), F.Y(0.8), sub('H', '1'), AC, 12)); },
    // σ is de afstand van het midden tot het buigpunt (hoogte φ(1))
    'toets-param': c => { const F = frame([-3.3, 3.3], [0, 1.08]), h = phi(1);
      return svg(F.xas() + dashed(F.seg(0, 0, 0, 1) + F.seg(1, 0, 1, h)) + line(F.curve(phi), c)
        + line(F.seg(0, h, 1, h), AC, 1.4) + pijlpunt(F.X(1), F.Y(h), 1, 0, AC, 1.4) + pijlpunt(F.X(0), F.Y(h), -1, 0, AC, 1.4) + label(F.X(0.5), F.Y(h) - 4, 'σ', AC, 12)); },
    // verwerpingsgebied rechts van μ + 1,645σ (α = 0,05) met een uitkomst erin
    'toets-conclusie': c => { const F = frame([-3.3, 3.3], [0, 1.08], [P, W - P, P, H - P - 6]);
      return svg(fill(F.area(phi, 1.645, 3.3), AC, 0.55) + F.xas() + dashed(F.seg(1.645, 0, 1.645, 0.7), AC) + line(F.curve(phi), c) + `<path d="M${F.X(2.3) - 4} ${F.Y(0) + 7}L${F.X(2.3)} ${F.Y(0) + 1.5}L${F.X(2.3) + 4} ${F.Y(0) + 7}Z" fill="${c}"/>`); },

    // y = a + b·sin(c(t − d)): evenwichtsstand a, amplitude b, beginpunt d en de periode (van top tot top; c = 2π/periode)
    'sin-abcd': c => { const F = frame([0, 9], [-1.25, 1.95]), f = SIN.f;
      return svg(dashed(F.seg(0, 0, 9, 0)) + line(F.curve(f), c)
        + line(F.seg(1.5, 0, 1.5, 1), AC, 1.3) + pijlpunt(F.X(1.5), F.Y(1), 0, -1, AC, 1.3) + label(F.X(1.5) + 6, F.Y(0.12), 'b', AC, 10)
        + line(F.seg(1.5, 1.35, 5.5, 1.35) + F.seg(1.5, 1.22, 1.5, 1.48) + F.seg(5.5, 1.22, 5.5, 1.48), AC, 1.2) + woord(F.X(3.5), F.Y(1.5), 'periode', AC, 7.5)
        + dot(F.X(0.5), F.Y(0), AC, true) + label(F.X(0.85), F.Y(-0.62), 'd', AC, 10) + label(F.X(7.6), F.Y(0) - 3, 'a', HULP, 10)); },
    'sin-minmax': c => { const F = frame(SIN.xr, SIN.yr);
      return svg(dashed(F.seg(0, 1, 9, 1), AC) + dashed(F.seg(0, -1, 9, -1), AC) + dashed(F.seg(0, 0, 9, 0)) + line(F.curve(SIN.f), c)
        + [1.5, 5.5].map(t => dot(F.X(t), F.Y(1), c)).join('') + [3.5, 7.5].map(t => dot(F.X(t), F.Y(-1), c, true)).join('')); },
    // sin(…) = 0,3: per periode twee oplossingen
    'sin-tijdstip': c => { const F = frame(SIN.xr, SIN.yr), u = Math.asin(0.3) * 4 / (2 * Math.PI), ts = [];
      for (let k = 0; k < 3; k++) ts.push(0.5 + u + 4 * k, 0.5 + 2 - u + 4 * k);
      return svg(line(F.seg(0, 0.3, 9, 0.3), AC, 1.3) + line(F.curve(SIN.f), c) + ts.filter(t => t <= 9).map(t => dot(F.X(t), F.Y(0.3), AC)).join('')); },
    // de top ligt een kwart periode na het beginpunt
    'sin-top': c => { const F = frame(SIN.xr, [-2.05, 1.3]);
      return svg(dashed(F.seg(0, 0, 9, 0)) + dashed(F.seg(1.5, 0, 1.5, 1), AC) + line(F.seg(0.5, -0.2, 1.5, -0.2) + F.seg(0.5, -0.3, 0.5, -0.1) + F.seg(1.5, -0.3, 1.5, -0.1), AC, 1.2)
        + woord(F.X(0.4), F.Y(-1.72), '¼ periode', AC, 7.5, 'start') + line(F.curve(SIN.f), c) + dot(F.X(0.5), F.Y(0), c, true) + dot(F.X(1.5), F.Y(1), AC)); },

    // groeifactor 1,25: elke staaf is 1,25 keer de vorige
    'groei-factor': c => { const F = frame([-0.6, 5.6], [0, 3.3]), xm = (F.X(0) + F.X(1)) / 2;
      return svg([0, 1, 2, 3, 4, 5].map(n => `<rect x="${F.X(n - 0.25)}" y="${F.Y(1.25 ** n)}" width="${r1(F.X(0.25) - F.X(-0.25))}" height="${r1(F.Y(0) - F.Y(1.25 ** n))}" rx="1" fill="${c}" fill-opacity=".85"/>`).join('')
        + line(F.seg(-0.6, 0, 5.6, 0), AX, 1.1) + line(`M${F.X(0)} ${F.Y(1) - 3}Q${r1(xm)} ${F.Y(1.75)} ${F.X(1)} ${F.Y(1.25) - 3}`, AC, 1.2) + pijlpunt(F.X(1), F.Y(1.25) - 3, 0.45, 0.9, AC, 1.2)
        + woord(r1(xm) + 2, F.Y(1.9), '×1,25', AC, 8, 'middle', 700)); },
    // N = 2^(t/2): verdubbelingstijd 2
    'groei-verdubbel': c => { const F = frame([-0.3, 6.4], [-0.5, 9.4]), f = t => 2 ** (t / 2);
      return svg(F.axes() + [2, 4, 6].map(t => dashed(F.seg(t, 0, t, f(t)) + F.seg(0, f(t), t, f(t)))).join('') + line(F.curve(f, 0, 6.4), c) + [0, 2, 4, 6].map(t => dot(F.X(t), F.Y(f(t)), c)).join('')); },
    // 1,3^t = 5 geeft t = log 5 / log 1,3 ≈ 6,13
    'groei-tijdstip': c => { const F = frame([-0.3, 8.2], [-0.5, 8.9]), t = Math.log(5) / Math.log(1.3);
      return svg(F.axes() + line(F.seg(0, 5, 8.2, 5), AC, 1.3) + dashed(F.seg(t, 0, t, 5)) + line(F.curve(x => 1.3 ** x, 0, 8.2), c) + dot(F.X(t), F.Y(5), c) + dot(F.X(t), F.Y(0), AC)); },
    // lineair N = 1 + 0,6t tegenover exponentieel N = 1,35^t, zelfde begin
    'groei-model': c => { const F = frame([-0.3, 7.2], [-0.5, 8.8]);
      return svg(F.axes() + line(F.seg(0, 1, 7.2, 1 + 0.6 * 7.2), AC, 1.8) + line(F.curve(t => 1.35 ** t, 0, 7.2), c) + dot(F.X(0), F.Y(1), c)); },
    // N = 8 − 7 · 0,7^t nadert de grenswaarde 8
    'groei-grens': c => { const F = frame([-0.3, 10], [-0.5, 9.2]);
      return svg(F.axes() + streep(F.seg(0, 8, 10, 8), AC) + line(F.curve(t => 8 - 7 * 0.7 ** t, 0, 10), c)); },
    // N = 1,4^t, raaklijn in t = 4 met helling N′(4) = 1,4⁴ · ln 1,4
    'groei-snelheid': c => { const F = frame([-0.3, 6.1], [-0.5, 8]), f = t => 1.4 ** t;
      return svg(F.axes() + F.raak(f, 4, f(4) * Math.log(1.4), 1.6, 1.5) + line(F.curve(f, 0, 6.1), c) + dot(F.X(4), F.Y(f(4)), c)); },
    // rekenkundige rij u(n) = 2 + 1,2n: elke stap evenveel erbij, de toppen liggen op een rechte lijn
    'groei-rij': c => svg(bars([0, 1, 2, 3, 4, 5, 6].map(n => 2 + 1.2 * n), c) + line(`M${r1(10 + 104 / 14)} ${r1(H - P - 2 / 9.2 * 56)}L${r1(114 - 104 / 14)} ${r1(H - P - 56)}`, AC, 1.3)),
    // y = 2/(x − 1) + 1: twee takken en de asymptoten x = 1 en y = 1
    'gebroken': c => { const F = frame([-3, 6], [-4, 6]), f = x => 2 / (x - 1) + 1;
      return svg(F.axes() + streep(F.seg(1, -4, 1, 6) + F.seg(-3, 1, 6, 1), AC) + line(F.curve(f, -3, 0.6), c) + line(F.curve(f, 1.4, 6), c)); },
    // y = x² en y = √x: elkaars spiegelbeeld in y = x
    'machten': c => { const F = frame([-0.2, 3.2], [-0.2, 3.2]);
      return svg(F.axes() + dashed(F.seg(0, 0, 3.1, 3.1)) + line(F.curve(x => x * x, 0, 1.78), c) + line(F.curve(x => Math.sqrt(x), 0, 3.2), AC, 2) + dot(F.X(1), F.Y(1), c)); },
    // van 100 naar 125: +25%
    'procent': c => svg(`<rect x="24" y="${H - P - 40}" width="24" height="40" rx="1" fill="${c}" fill-opacity=".3"/><rect x="76" y="${H - P - 50}" width="24" height="50" rx="1" fill="${c}" fill-opacity=".85"/>`
      + line(`M10 ${H - P}H114`, AX, 1.1) + woord(36, H - P - 6, '100', c, 9) + woord(88, H - P - 6, '125', '#fff', 9)
      + line(`M50 ${H - P - 41}L73 ${H - P - 51}`, AC, 1.4) + pijlpunt(74, H - P - 51.4, 0.92, -0.4, AC, 1.4) + woord(36, H - P - 45, '+25%', AC, 10, 'middle', 700)),
    // kruistabel met totalen: P(A | B) = 12/30, de rij B is je nieuwe totaal
    'kans-kruistabel': c => { const x = [14, 40, 64, 90, 114], y = [8, 22, 37, 52, 66], T = [['', 'A', 'niet A', 'totaal'], ['B', '12', '18', '30'], ['niet B', '8', '62', '70'], ['totaal', '20', '80', '100']];
      let s = `<rect x="${x[0]}" y="${y[1]}" width="${x[4] - x[0]}" height="${y[2] - y[1]}" fill="${c}" fill-opacity=".14"/><rect x="${x[1]}" y="${y[1]}" width="${x[2] - x[1]}" height="${y[2] - y[1]}" fill="${AC}" fill-opacity=".35"/>`;
      s += line(`M${x[0]} ${y[1]}H${x[4]}M${x[0]} ${y[3]}H${x[4]}M${x[1]} ${y[0]}V${y[4]}M${x[3]} ${y[0]}V${y[4]}`, AX, 1) + line(`M${x[0]} ${y[2]}H${x[4]}M${x[2]} ${y[0]}V${y[4]}`, AX, 0.6);
      T.forEach((rij, i) => rij.forEach((t, j) => { if (t) s += woord((x[j] + x[j + 1]) / 2, y[i] + 10, t, i === 1 && j === 1 ? AC : i && j ? '#3b3f52' : c, i && j ? 8 : 6.5, 'middle', i === 1 && (j === 1 || j === 3) ? 700 : 500); }));
      return svg(s); },
  };
  return A;
})();
