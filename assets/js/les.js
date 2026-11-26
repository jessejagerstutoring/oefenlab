/*
 * Leren: de lesspeler en de interactieve grafieken.
 *
 * leren.html             overzicht van alle lessen per onderdeel, met een vinkje als je een les gevolgd hebt
 * leren.html?v=<id>      één les: kaarten één voor één, met grafieken om mee te spelen, controlevragen en voorbeelden
 *
 * De inhoud komt uit content/lessen.js (maakLes); hier staat alleen de weergave. Elke widget heeft
 * sliders(s) (welke schuifjes), teken(s) (de svg) en lees(s) (wat je onder de grafiek ziet).
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const LV = Voortgang.cursus(`${VAK.id}-lessen`);
  const klaar = () => LV.prefs.klaar || {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = (x, dp = 2) => { let s = (Math.round(x * 10 ** dp) / 10 ** dp).toFixed(dp); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ',').replace(/^-/, '−'); };
  const pct = x => num(x * 100, 1) + '%';

  /* ---------- tekenen ---------- */
  const W = 640, H = 340, ML = 46, MR = 16, MT = 16, MB = 34;
  function vlak(x0, x1, y0, y1, geenY = false) {
    const sx = x => ML + (x - x0) / (x1 - x0) * (W - ML - MR), sy = y => H - MB - (y - y0) / (y1 - y0) * (H - MT - MB);
    const stap = r => { const ruw = r / 6, m = 10 ** Math.floor(Math.log10(ruw)), f = ruw / m; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * m; };
    const g = [];
    const dx = stap(x1 - x0), dy = stap(y1 - y0);
    for (let x = Math.ceil(x0 / dx) * dx; x <= x1 + 1e-9; x += dx) g.push(`<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${MT}" y2="${H - MB}"/><text class="tick" x="${sx(x)}" y="${H - MB + 18}" text-anchor="middle">${num(x)}</text>`);
    if (!geenY) for (let y = Math.ceil(y0 / dy) * dy; y <= y1 + 1e-9; y += dy) g.push(`<line class="grid" x1="${ML}" x2="${W - MR}" y1="${sy(y)}" y2="${sy(y)}"/><text class="tick" x="${ML - 8}" y="${sy(y) + 4}" text-anchor="end">${num(y)}</text>`);
    if (y0 <= 0 && y1 >= 0) g.push(`<line class="axis" x1="${ML}" x2="${W - MR}" y1="${sy(0)}" y2="${sy(0)}"/>`);
    if (x0 <= 0 && x1 >= 0) g.push(`<line class="axis" x1="${sx(0)}" x2="${sx(0)}" y1="${MT}" y2="${H - MB}"/>`);
    const pad = (f, a = x0, b = x1, n = 240) => { let d = '', pen = false; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`; pen = true; } return d; };
    return {
      sx, sy, raster: g.join(''),
      kromme: (f, cls = 'c1', a, b) => `<path class="${cls}" d="${pad(f, a, b)}"/>`,
      vul: (f, a, b, cls = 'shade') => `<path class="${cls}" d="${pad(f, a, b)} L${sx(b).toFixed(1)} ${sy(Math.max(y0, 0)).toFixed(1)} L${sx(a).toFixed(1)} ${sy(Math.max(y0, 0)).toFixed(1)} Z"/>`,
      punt: (x, y, cls = 'pt', r = 6) => `<circle class="${cls}" cx="${sx(x)}" cy="${sy(y)}" r="${r}"/>`,
      lijn: (xa, ya, xb, yb, cls = 'hl') => `<line class="${cls}" x1="${sx(xa)}" y1="${sy(ya)}" x2="${sx(xb)}" y2="${sy(yb)}"/>`,
      tekst: (x, y, t, cls = 'lab', anchor = 'middle') => `<text class="${cls}" x="${sx(x)}" y="${sy(y)}" text-anchor="${anchor}">${t}</text>`,
    };
  }
  const svgWrap = (inner, label) => `<svg class="les-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${inner}</svg>`;
  const kleur = () => document.documentElement.style.getPropertyValue('--les-c') || '#2563eb';

  /* ---------- de widgets ---------- */
  const R = (key, label, min, max, step, fmt) => ({ key, label, min, max, step, fmt: fmt || (v => num(v)) });
  const KEUZE = (key, label, opties) => ({ key, label, opties });
  const f3 = x => -(x ** 3) / 3 + 2 * x * x, d3 = x => -x * x + 4 * x;
  const WIDGET = {
    parabool: {
      sliders: () => [R('a', 'a', -3, 3, 1), R('b', 'b', -6, 6, 1), R('c', 'c', -6, 6, 1)],
      fix: s => { if (s.a === 0) s.a = 1; },
      teken(s) {
        const v = vlak(-6, 6, -8, 8), f = x => s.a * x * x + s.b * x + s.c, D = s.b * s.b - 4 * s.a * s.c;
        const xs = D > 0 ? [(-s.b - Math.sqrt(D)) / (2 * s.a), (-s.b + Math.sqrt(D)) / (2 * s.a)] : D === 0 ? [-s.b / (2 * s.a)] : [];
        return svgWrap(v.raster + v.kromme(f) + xs.map(x => v.punt(x, 0, 'pt res')).join(''), 'Parabool');
      },
      lees(s) {
        const D = s.b * s.b - 4 * s.a * s.c;
        return `<b>y = ${s.a === 1 ? '' : s.a === -1 ? '−' : num(s.a)}x² ${s.b < 0 ? '−' : '+'} ${num(Math.abs(s.b))}x ${s.c < 0 ? '−' : '+'} ${num(Math.abs(s.c))}</b><span>D = b² − 4ac = ${num(D)} → ${D > 0 ? 'twee snijpunten met de x-as' : D === 0 ? 'precies één snijpunt' : 'geen snijpunten'}</span>`;
      },
    },
    lijn: {
      sliders: () => [R('a', 'richtingscoëfficiënt a', -4, 4, 1), R('b', 'snijpunt y-as b', -6, 6, 1)],
      teken(s) { const v = vlak(-5, 5, -8, 8); return svgWrap(v.raster + v.kromme(x => 2 * x + 1, 'c2 dash') + v.kromme(x => s.a * x + s.b) + v.punt(0, -3, 'pt ghost') + v.punt(0, s.b), 'Lijn'); },
      lees: s => `<b>y = ${num(s.a)}x ${s.b < 0 ? '−' : '+'} ${num(Math.abs(s.b))}</b><span>Gestippeld: y = 2x + 1. Het open rondje is (0, −3).</span>`,
    },
    raaklijn: {
      sliders: () => [R('x', 'x', -1, 6, 0.05)],
      teken(s) {
        const v = vlak(-1, 6.2, -4, 12), y = f3(s.x), m = d3(s.x), dx = 1.4;
        return svgWrap(v.raster + v.kromme(f3) + v.lijn(s.x - dx, y - m * dx, s.x + dx, y + m * dx, 'tan') + v.punt(s.x, y), 'Grafiek met raaklijn');
      },
      lees(s) { const m = d3(s.x); return `<b>f(x) = −⅓x³ + 2x²</b><span>In x = ${num(s.x)}: f′(x) = ${num(m)} → ${Math.abs(m) < 0.15 ? 'horizontale raaklijn' : m > 0 ? 'de grafiek stijgt' : 'de grafiek daalt'}</span>`; },
    },
    rij: {
      sliders: s => [KEUZE('soort', 'soort rij', [['reken', 'rekenkundig (+v)'], ['meet', 'meetkundig (×r)']]), R('u1', 'eerste term', 1, 10, 1), s.soort === 'meet' ? R('v', 'reden r', 1, 4, 1) : R('v', 'verschil v', -3, 6, 1), R('n', 'aantal termen n', 2, 10, 1)],
      teken(s) {
        const t = Array.from({ length: s.n }, (_, i) => s.soort === 'meet' ? s.u1 * s.v ** i : s.u1 + i * s.v);
        const mx = Math.max(1, ...t), mn = Math.min(0, ...t), v = vlak(0.3, s.n + 0.7, mn, mx * 1.15);
        const bw = (W - ML - MR) / (s.n + 0.4) * 0.6;
        return svgWrap(v.raster + t.map((x, i) => `<rect class="bar" x="${v.sx(i + 1) - bw / 2}" y="${v.sy(Math.max(0, x))}" width="${bw}" height="${Math.abs(v.sy(x) - v.sy(0))}"/>${v.tekst(i + 1, Math.max(0, x) + (mx - mn) * 0.04, num(x, 1), 'lab small')}`).join(''), 'Staafjes van de rij');
      },
      lees(s) {
        const t = Array.from({ length: s.n }, (_, i) => s.soort === 'meet' ? s.u1 * s.v ** i : s.u1 + i * s.v), S = t.reduce((a, b) => a + b, 0);
        return `<b>Som van de ${s.n} termen: ${num(S)}</b><span>${s.soort === 'meet' ? (s.v === 1 ? `r = 1: elke term is ${s.u1}` : `S = u₁ · (rⁿ − 1)/(r − 1) = ${s.u1} · (${s.v}^${s.n} − 1)/(${s.v} − 1)`) : `S = n/2 · (u₁ + uₙ) = ${s.n}/2 · (${num(t[0])} + ${num(t[s.n - 1])})`}</span>`;
      },
    },
    groei: {
      sliders: s => [R('b', 'beginwaarde b', 1, 100, 1), R('g', 'groeifactor g', 0.5, 2, 0.01), ...(s.lin !== undefined ? [KEUZE('lin', 'vergelijk met', [[true, 'lineair ernaast'], [false, 'alleen exponentieel']])] : [])],
      teken(s) {
        const top = Math.max(s.b * Math.max(1, s.g ** 8), s.b * 2.2, 10), v = vlak(0, 8, 0, top * 1.05), f = t => s.b * s.g ** t;
        let extra = '';
        if (s.lin) { const toename = s.b * (s.g - 1); extra += v.kromme(t => s.b + toename * t, 'c2'); }
        const T = Math.log(2) / Math.log(s.g);
        if (s.g > 1 && T < 8) extra += v.lijn(T, 0, T, s.b * 2, 'hl dash') + v.punt(T, s.b * 2, 'pt res') + v.tekst(T, s.b * 2 + top * 0.06, '2b');
        return svgWrap(v.raster + extra + v.kromme(f) + v.punt(0, s.b), 'Exponentiële groei');
      },
      lees(s) {
        const T = Math.log(2) / Math.log(s.g);
        return `<b>N = ${num(s.b)} · ${num(s.g)}<sup>t</sup></b><span>${s.g > 1 ? `groei ${num((s.g - 1) * 100, 0)}% per stap · verdubbelingstijd log 2 / log g ≈ ${num(T)}` : s.g < 1 ? `afname ${num((1 - s.g) * 100, 0)}% per stap · halveringstijd ≈ ${num(-T)}` : 'g = 1: er verandert niets'}${s.lin ? ' · groen: lineair met dezelfde eerste stap' : ''}</span>`;
      },
    },
    begrensd: {
      sliders: () => [R('G', 'grenswaarde G', 10, 120, 10), R('k', 'snelheid k', 0.05, 1, 0.05)],
      teken(s) { const v = vlak(0, 20, 0, 130), f = t => s.G - (s.G - 5) * Math.exp(-s.k * t); return svgWrap(v.raster + v.lijn(0, s.G, 20, s.G, 'hl dash') + v.tekst(19, s.G + 5, `G = ${num(s.G)}`, 'lab', 'end') + v.kromme(f), 'Begrensde groei'); },
      lees: s => `<b>N = ${num(s.G)} − ${num(s.G - 5)} · e<sup>−${num(s.k)}t</sup></b><span>Op den duur gaat e<sup>−${num(s.k)}t</sup> naar 0, dus N nadert ${num(s.G)}.</span>`,
    },
    sinus: {
      sliders: () => [R('a', 'evenwichtsstand a', 0, 15, 1), R('b', 'amplitude b', 0, 8, 1), KEUZE('P', 'periode', [[4, '4'], [6, '6'], [8, '8'], [12, '12'], [24, '24']]), R('d', 'beginpunt d', 0, 12, 1)],
      teken(s) {
        const v = vlak(0, 24, 0, 20), f = t => s.a + s.b * Math.sin(2 * Math.PI / s.P * (t - s.d));
        return svgWrap(v.raster + v.lijn(0, s.a, 24, s.a, 'hl dash') + v.lijn(0, s.a + s.b, 24, s.a + s.b, 'hl faint') + v.lijn(0, s.a - s.b, 24, s.a - s.b, 'hl faint') + v.kromme(f) + v.punt(s.d, s.a, 'pt res'), 'Sinusoïde');
      },
      lees: s => `<b>y = ${num(s.a)} + ${num(s.b)} sin(2π/${s.P} · (t − ${num(s.d)}))</b><span>max ${num(s.a + s.b)} · min ${num(s.a - s.b)} · periode ${s.P} · eerste top op t = ${num((s.d + s.P / 4) % s.P)} · groen punt: stijgend door de evenwichtsstand</span>`,
    },
    normaal: {
      sliders: s => [R('lo', 'linkergrens', s.mu - 4 * s.sd, s.mu + 4 * s.sd, s.sd / 2), R('hi', 'rechtergrens', s.mu - 4 * s.sd, s.mu + 4 * s.sd, s.sd / 2)],
      fix: s => { if (s.lo > s.hi) [s.lo, s.hi] = [s.hi, s.lo]; },
      teken(s) {
        const dn = x => Math.exp(-(((x - s.mu) / s.sd) ** 2) / 2) / (s.sd * Math.sqrt(2 * Math.PI)), top = dn(s.mu);
        const v = vlak(s.mu - 4 * s.sd, s.mu + 4 * s.sd, 0, top * 1.15, true);
        const marks = [-2, -1, 0, 1, 2].map(k => v.lijn(s.mu + k * s.sd, 0, s.mu + k * s.sd, dn(s.mu + k * s.sd), 'hl faint') + v.tekst(s.mu + k * s.sd, top * 1.08, k === 0 ? 'μ' : `${k > 0 ? '+' : '−'}${Math.abs(k) === 1 ? '' : Math.abs(k)}σ`, 'lab small')).join('');
        return svgWrap(v.raster + v.vul(dn, s.lo, s.hi) + marks + v.kromme(dn), 'Normale verdeling');
      },
      lees: s => `<b>P(${num(s.lo)} < X < ${num(s.hi)}) ≈ ${pct(lesPhi((s.hi - s.mu) / s.sd) - lesPhi((s.lo - s.mu) / s.sd))}</b><span>μ = ${num(s.mu)}, σ = ${num(s.sd)} · grenzen: μ ${s.lo - s.mu < 0 ? '−' : '+'} ${num(Math.abs(s.lo - s.mu) / s.sd)}σ en μ ${s.hi - s.mu < 0 ? '−' : '+'} ${num(Math.abs(s.hi - s.mu) / s.sd)}σ</span>`,
    },
    som: {
      sliders: () => [R('n', 'aantal stuks n', 1, 36, 1)],
      teken(s) {
        const v = vlak(0, 4, 0, Math.max(36 * s.sd, 1) * 1.05);
        const bars = [[1, s.sd, 'één stuk'], [2, Math.sqrt(s.n) * s.sd, s.gem ? 'σ / √n' : '√n · σ'], [3, s.n * s.sd, 'n · σ (fout)']];
        if (s.gem) bars[1][1] = s.sd / Math.sqrt(s.n), bars[2] = [3, s.sd / s.n, 'σ / n (fout)'];
        const bw = 90;
        return svgWrap(v.raster + bars.map(([x, h, l], i) => `<rect class="bar${i === 2 ? ' fout' : i === 1 ? ' goed' : ''}" x="${v.sx(x) - bw / 2}" y="${v.sy(h)}" width="${bw}" height="${v.sy(0) - v.sy(h)}"/>${v.tekst(x, h + 36 * s.sd * 0.03, num(h), 'lab small')}<text class="lab small" x="${v.sx(x)}" y="${H - 8}" text-anchor="middle">${l}</text>`).join(''), 'Spreiding van een som');
      },
      lees: s => s.gem ? `<b>σ van het gemiddelde van ${s.n} stuks: ${num(s.sd)} / √${s.n} = ${num(s.sd / Math.sqrt(s.n))}</b><span>Hoe meer stuks, hoe dichter het gemiddelde bij μ ligt.</span>`
        : `<b>σ van het totaal van ${s.n} stuks: √${s.n} · ${num(s.sd)} = ${num(Math.sqrt(s.n) * s.sd)}</b><span>Niet n · σ = ${num(s.n * s.sd)}: afwijkingen heffen elkaar deels op.</span>`,
    },
    toets: {
      sliders: s => [R('xbar', 'steekproefgemiddelde x̄', s.mu0 - 3 * s.sd / Math.sqrt(s.n), s.mu0 + 1 * s.sd / Math.sqrt(s.n), 0.5)],
      teken(s) {
        const se = s.sd / Math.sqrt(s.n), dn = x => Math.exp(-(((x - s.mu0) / se) ** 2) / 2), v = vlak(s.mu0 - 4 * se, s.mu0 + 4 * se, 0, 1.2, true);
        const grens = s.mu0 - 1.645 * se;
        return svgWrap(v.raster + v.vul(dn, s.mu0 - 4 * se, grens, 'shade bad') + v.vul(dn, s.mu0 - 4 * se, Math.min(s.xbar, s.mu0 + 4 * se), 'shade') + v.kromme(dn) + v.lijn(s.xbar, 0, s.xbar, 1.1, 'hl') + v.tekst(s.xbar, 1.13, 'x̄') + v.tekst(s.mu0, -0.06 + 1.2 * 0.02, '', 'lab'), 'Toetsingsgrootheid');
      },
      lees(s) {
        const se = s.sd / Math.sqrt(s.n), p = lesPhi((s.xbar - s.mu0) / se);
        return `<b>Overschrijdingskans P(x̄ ≤ ${num(s.xbar, 1)}) ≈ ${num(p, 3)}</b><span>H₀: μ = ${s.mu0}, σ van x̄ = ${num(s.sd)}/√${s.n} = ${num(se)} · rood: de 5% meest uitzonderlijke uitkomsten · ${p < 0.05 ? 'kleiner dan α = 0,05: H₀ verwerpen' : 'niet kleiner dan α = 0,05: H₀ niet verwerpen'}</span>`;
      },
    },
    binom: {
      sliders: () => [R('n', 'aantal keer n', 2, 20, 1), R('p', 'kans per keer p', 0.05, 0.95, 0.05)],
      teken(s) {
        const ps = Array.from({ length: s.n + 1 }, (_, k) => lesBinomP(s.n, s.p, k)), mx = Math.max(...ps), top = lesArgmaxBinom(s.n, s.p);
        const v = vlak(-0.7, s.n + 0.7, 0, mx * 1.18), bw = Math.min(40, (W - ML - MR) / (s.n + 2) * 0.7);
        return svgWrap(v.raster + ps.map((q, k) => `<rect class="bar${k === top ? ' goed' : ''}" x="${v.sx(k) - bw / 2}" y="${v.sy(q)}" width="${bw}" height="${v.sy(0) - v.sy(q)}"/>${s.n <= 12 ? v.tekst(k, q + mx * 0.04, num(q, 3), 'lab small') : ''}`).join(''), 'Binomiale verdeling');
      },
      lees: s => `<b>X binomiaal, n = ${s.n}, p = ${num(s.p)}</b><span>E(X) = n · p = ${num(s.n * s.p)} · σ = √(np(1 − p)) = ${num(Math.sqrt(s.n * s.p * (1 - s.p)))} · groen: de meest waarschijnlijke uitkomst X = ${lesArgmaxBinom(s.n, s.p)}</span>`,
    },
    boom: {
      sliders: () => [R('p', 'kans op succes per keer', 0.05, 0.95, 0.05)],
      teken(s) {
        const n = 3, X0 = 70, dx = 180, rij = [];
        const knoop = (lvl, idx, pad) => { const y = MT + 20 + (idx + 0.5) * ((H - MT - 40) / 2 ** lvl); return { x: X0 + lvl * dx, y, pad }; };
        let lijnen = '', labels = '';
        for (let lvl = 0; lvl < n; lvl++) for (let i = 0; i < 2 ** lvl; i++) {
          const a = knoop(lvl, i), kinderen = [knoop(lvl + 1, 2 * i), knoop(lvl + 1, 2 * i + 1)];
          kinderen.forEach((k, j) => {
            const geen = j === 1;
            lijnen += `<line class="tak${geen && rij.length === 0 ? '' : ''}" x1="${a.x}" y1="${a.y}" x2="${k.x}" y2="${k.y}"/>`;
            labels += `<text class="lab small" x="${(a.x + k.x) / 2}" y="${(a.y + k.y) / 2 - 6}" text-anchor="middle">${geen ? num(1 - s.p) : num(s.p)}</text>`;
          });
        }
        const laatste = 2 ** n - 1, kn = knoop(n, laatste);
        return svgWrap(`${lijnen}<line class="tak geen" x1="${knoop(0, 0).x}" y1="${knoop(0, 0).y}" x2="${knoop(1, 1).x}" y2="${knoop(1, 1).y}"/><line class="tak geen" x1="${knoop(1, 1).x}" y1="${knoop(1, 1).y}" x2="${knoop(2, 3).x}" y2="${knoop(2, 3).y}"/><line class="tak geen" x1="${knoop(2, 3).x}" y1="${knoop(2, 3).y}" x2="${kn.x}" y2="${kn.y}"/>${labels}<text class="lab" x="${kn.x + 12}" y="${kn.y + 5}">geen enkele: ${num((1 - s.p) ** n, 3)}</text>`, 'Kansboom');
      },
      lees: s => `<b>P(minstens één succes in 3 keer) = 1 − ${num(1 - s.p)}³ = ${num(1 - (1 - s.p) ** 3, 3)}</b><span>Rood: de enige tak zonder succes. Alle andere zeven takken samen zijn "minstens één".</span>`,
    },
    kruistabel: {
      sliders: () => [R('prev', 'deel dat ziek is', 0.01, 0.2, 0.01, v => pct(v)), R('sens', 'positief als ziek', 0.5, 1, 0.05, v => pct(v)), R('fp', 'positief als gezond (vals positief)', 0.01, 0.2, 0.01, v => pct(v))],
      teken(s) {
        const N = 10000, z = N * s.prev, g = N - z, zp = z * s.sens, gp = g * s.fp;
        const c = (x, y, t, cls = '') => `<text class="kt ${cls}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
        return svgWrap(`<rect class="kt-bg" x="60" y="40" width="520" height="240" rx="14"/>
          ${c(250, 80, 'positief', 'h')}${c(420, 80, 'negatief', 'h')}${c(540, 80, 'totaal', 'h')}
          ${c(110, 140, 'ziek', 'h')}${c(110, 200, 'gezond', 'h')}${c(110, 255, 'totaal', 'h')}
          ${c(250, 140, num(zp, 0), 'goed')}${c(420, 140, num(z - zp, 0))}${c(540, 140, num(z, 0))}
          ${c(250, 200, num(gp, 0), 'fout')}${c(420, 200, num(g - gp, 0))}${c(540, 200, num(g, 0))}
          ${c(250, 255, num(zp + gp, 0), 'h')}${c(420, 255, num(N - zp - gp, 0))}${c(540, 255, '10.000')}`, 'Kruistabel');
      },
      lees(s) { const zp = s.prev * s.sens, gp = (1 - s.prev) * s.fp; return `<b>P(ziek | positief) = ${num(zp * 10000, 0)} / ${num((zp + gp) * 10000, 0)} ≈ ${num(zp / (zp + gp), 3)}</b><span>Je deelt door alle positieven (onderste rij van de kolom "positief"), niet door alle 10.000.</span>`; },
    },
    rooster: {
      sliders: () => [R('som', 'som van de ogen', 2, 12, 1)],
      teken(s) {
        const x0 = 170, y0 = 30, w = 46;
        let cel = '';
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) cel += `<rect class="cel${a + b === s.som ? ' aan' : ''}" x="${x0 + (b - 1) * w}" y="${y0 + (a - 1) * w}" width="${w - 4}" height="${w - 4}" rx="8"/><text class="lab small" x="${x0 + (b - 1) * w + (w - 4) / 2}" y="${y0 + (a - 1) * w + (w - 4) / 2 + 5}" text-anchor="middle">${a + b}</text>`;
        const kop = [1, 2, 3, 4, 5, 6].map(i => `<text class="lab" x="${x0 + (i - 1) * w + (w - 4) / 2}" y="${y0 - 8}" text-anchor="middle">${i}</text><text class="lab" x="${x0 - 14}" y="${y0 + (i - 1) * w + (w - 4) / 2 + 5}" text-anchor="middle">${i}</text>`).join('');
        return svgWrap(kop + cel, 'Rooster van twee dobbelstenen');
      },
      lees(s) { const k = 6 - Math.abs(7 - s.som); return `<b>Som ${s.som}: ${k} van de 36 vakjes → P = ${k}/36 ≈ ${num(k / 36, 3)}</b><span>Elk vakje is even waarschijnlijk. (2, 5) en (5, 2) zijn twee verschillende vakjes.</span>`; },
    },
    procent: {
      sliders: () => [R('oud', 'oude waarde', 10, 200, 5), R('nieuw', 'nieuwe waarde', 10, 200, 5)],
      teken(s) {
        const v = vlak(0, 3, 0, 220), bw = 120;
        return svgWrap(v.raster + `<rect class="bar" x="${v.sx(1) - bw / 2}" y="${v.sy(s.oud)}" width="${bw}" height="${v.sy(0) - v.sy(s.oud)}"/><rect class="bar ${s.nieuw >= s.oud ? 'goed' : 'fout'}" x="${v.sx(2) - bw / 2}" y="${v.sy(s.nieuw)}" width="${bw}" height="${v.sy(0) - v.sy(s.nieuw)}"/>` + v.tekst(1, s.oud + 8, `oud ${num(s.oud)}`) + v.tekst(2, s.nieuw + 8, `nieuw ${num(s.nieuw)}`), 'Oude en nieuwe waarde');
      },
      lees: s => `<b>(${num(s.nieuw)} − ${num(s.oud)}) / ${num(s.oud)} · 100% = ${num((s.nieuw - s.oud) / s.oud * 100, 1)}%</b><span>${s.nieuw >= s.oud ? 'toename' : 'afname'} · je deelt altijd door de oude waarde</span>`,
    },
  };

  /* ---------- een widget op de pagina zetten ---------- */
  function zetWidget(el, naam, start, opVerandering) {
    const w = WIDGET[naam], s = JSON.parse(JSON.stringify(start));
    const teken = () => {
      if (w.fix) w.fix(s);
      el.querySelector('.les-graph').innerHTML = w.teken(s);
      el.querySelector('.les-lees').innerHTML = w.lees(s);
      el.querySelector('.les-sliders').innerHTML = w.sliders(s).map(sl => sl.opties
        ? `<div class="les-sl"><span class="lab">${sl.label}</span><div class="seg" role="radiogroup">${sl.opties.map(([val, lab]) => `<button type="button" role="radio" aria-checked="${String(s[sl.key]) === String(val)}" data-k="${sl.key}" data-v="${val}">${lab}</button>`).join('')}</div></div>`
        : `<label class="les-sl"><span class="lab">${sl.label} <b>${sl.fmt(s[sl.key])}</b></span><input type="range" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${s[sl.key]}" data-k="${sl.key}"></label>`).join('');
      el.querySelectorAll('input[type=range]').forEach(inp => inp.oninput = () => {
        s[inp.dataset.k] = Math.round(Number(inp.value) / Number(inp.step)) * Number(inp.step);
        s[inp.dataset.k] = Number(s[inp.dataset.k].toFixed(6));
        if (w.fix) w.fix(s);
        el.querySelector('.les-graph').innerHTML = w.teken(s);
        el.querySelector('.les-lees').innerHTML = w.lees(s);
        inp.previousElementSibling.querySelector('b').textContent = w.sliders(s).find(x => x.key === inp.dataset.k).fmt(s[inp.dataset.k]);
        opVerandering && opVerandering(s);
      });
      el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        const val = b.dataset.v; s[b.dataset.k] = val === 'true' ? true : val === 'false' ? false : isNaN(val) ? val : Number(val);
        if (b.dataset.k === 'soort') s.v = s.soort === 'meet' ? Math.max(1, Math.min(4, s.v)) : s.v;
        teken(); opVerandering && opVerandering(s);
      });
    };
    teken();
    return s;
  }

  /* ---------- formules zetten ---------- */
  function typeset(el) {
    const MJ = window.MathJax;
    if (MJ && MJ.typesetPromise && MJ.startup && MJ.startup.promise) MJ.startup.promise.then(() => MJ.typesetPromise([el])).catch(() => {});
    else setTimeout(() => typeset(el), 150);
  }

  /* ---------- de lesspeler ---------- */
  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17.5v.5"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  };
  const art = (o, id) => { const f = typeof ILLUSTRATIE !== 'undefined' && (ILLUSTRATIE[id] || null); return f ? f(o.kleur) : `<span class="les-sym" style="color:${o.kleur}">${o.symbool}</span>`; };

  function speelLes(id) {
    const les = maakLes(id);
    if (!les) return renderLijst();
    const od = les.onderdeel, h = VAK.hoofdstukVan(id), o = { ...od, kleur: h.kleur, zacht: h.zacht, titel: h.titel }, el = $('les');
    document.body.classList.add('les-modus');
    document.documentElement.style.setProperty('--les-c', o.kleur); document.documentElement.style.setProperty('--les-s', o.zacht);
    document.title = `Les: ${les.titel.replace(/­/g, '')} · ${VAK.titel}`;
    // ?k=3 opent de les bij kaart 4 (handig om een kaart te delen of te testen)
    const st = { i: Math.max(0, Math.min(les.kaarten.length - 1, Number(new URLSearchParams(location.search).get('k')) || 0)), af: new Set(), regels: 0 };
    const kanVerder = k => ['intro', 'uitleg', 'letop', 'klaar'].includes(k.t) || (k.t === 'speel' && (!k.doel || st.af.has(st.i))) || (k.t === 'voorbeeld' && st.regels >= k.regels.length) || (k.t === 'beurt' && st.af.has(st.i)) || (k.t === 'vraag' && st.af.has(st.i));
    const volgende = () => VAK.volgorde[VAK.volgorde.indexOf(id) + 1] || null;

    function toon() {
      const k = les.kaarten[st.i];
      st.regels = 0;
      $('les-top').style.setProperty('--w', `${(st.i / (les.kaarten.length - 1)) * 100}%`);
      $('les-count').textContent = `${st.i + 1} / ${les.kaarten.length}`;
      let body = '';
      if (k.t === 'intro') body = k.html
        ? `<div class="les-art">${art(o, id)}</div><div class="les-tekst">${k.html}</div><p class="les-chip"><b>Zo herken je het:</b> ${k.herken}</p>`
        : `<div class="les-art">${art(o, id)}</div><p class="les-lead">${k.kort}</p><p class="les-chip"><b>Zo herken je het:</b> ${k.herken}</p>`;
      if (k.t === 'vraag') body = `<p class="les-vraag">${k.q}</p><div class="les-opties">${k.opties.map((x, q) => `<button type="button" class="opt" data-q="${q}"><span class="k">${'ABCDE'[q]}</span><span class="t">${x.h}</span></button>`).join('')}</div><div id="les-fb" class="les-fb" role="status"></div>`;
      if (k.t === 'uitleg') body = `<div class="les-tekst">${k.html}</div>`;
      if (k.t === 'speel') body = `${k.doel ? `<p class="les-opdracht">${k.doel.tekst}</p>` : `<p class="les-sub">${k.uitleg}</p>`}
        <div class="les-widget"><div class="les-graph"></div><div class="les-side"><div class="les-lees"></div><div class="les-sliders"></div>
        ${k.doel ? '<button class="btn primary" id="les-controleer">Controleer</button>' : ''}</div></div><div id="les-fb" class="les-fb" role="status"></div>`;
      if (k.t === 'voorbeeld') body = `<p class="les-vraag">${k.vraag}</p><ol class="les-regels">${k.regels.map((r, i) => `<li hidden>${k.uitleg && k.uitleg[i] ? `<p class="les-regel-uitleg">${k.uitleg[i]}</p>` : ''}\\(${r}\\)</li>`).join('')}</ol><button class="btn" id="les-regel">Laat de volgende stap zien ${ICON.arrow}</button>${k.valkuil ? `<div class="les-warn" id="les-valkuil" hidden>${ICON.warn}<div><b>Let op</b><p>${k.valkuil}</p></div></div>` : ''}`;
      if (k.t === 'beurt') body = `<div id="les-beurt"></div>`;
      if (k.t === 'letop') body = `<p class="les-sub">Zo pak je het aan, van begin tot eind.</p><ol class="les-stappen">${k.stappen.map(x => `<li>${x}</li>`).join('')}</ol>
        <div class="les-warn">${ICON.warn}<div><b>Hier gaat het vaak mis</b><p>${k.valkuil}</p></div></div>${k.tentamen ? `<p class="les-chip"><b>Op het tentamen:</b> ${k.tentamen}</p>` : ''}`;
      if (k.t === 'klaar') body = `<div class="les-klaar"><span class="badge">${ICON.check}</span><p class="les-lead">Dit was de les over <b>${les.titel}</b>. Het beste onthoud je het door het zelf te doen. Kies hieronder hoe je verdergaat: met de volgende les, of met vragen over dit onderwerp uit echte tentamens.</p>
        <div class="row">${volgende() ? `<a class="btn primary big" href="leren.html?v=${volgende()}">Volgende les: ${VAK.vaardigheden[volgende()].titel} ${ICON.arrow}</a>` : `<a class="btn primary big" href="leren.html">Terug naar Leren ${ICON.arrow}</a>`}<a class="btn big" href="onderwerp.html?v=${id}">Meer oefenen met dit onderwerp</a></div></div>`;
      el.innerHTML = `<article class="les-kaart les-${k.t}" style="--c:${o.kleur};--s:${o.zacht}"><span class="eyebrow" style="color:${o.kleur}">${o.titel}</span><h1>${k.titel}</h1>${body}</article>`;
      if (!reduced) el.firstElementChild.classList.add('view-in');
      if (k.t === 'speel') speelKaart(k);
      if (k.t === 'voorbeeld') {
        const toonRegel = () => { const li = el.querySelectorAll('.les-regels li')[st.regels]; if (li) { li.hidden = false; li.classList.add('pop'); st.regels++; } if (st.regels >= k.regels.length) { $('les-regel').hidden = true; if ($('les-valkuil')) { $('les-valkuil').hidden = false; $('les-valkuil').classList.add('pop'); } knop(); } };
        $('les-regel').onclick = toonRegel; toonRegel();
      }
      if (k.t === 'beurt') beurtKaart(k);
      if (k.t === 'vraag') el.querySelectorAll('.les-opties .opt').forEach(b => b.onclick = () => {
        const x = k.opties[+b.dataset.q], fb = $('les-fb');
        if (x.ok) { b.classList.add('right'); el.querySelectorAll('.les-opties .opt').forEach(z => z.disabled = true); st.af.add(st.i); fb.className = 'les-fb ok'; fb.innerHTML = `${ICON.check}<span>${x.why}</span>`; knop(); }
        else { b.classList.add('wrong'); b.disabled = true; fb.className = 'les-fb no'; fb.innerHTML = `<span>${x.why}</span>`; }
        typeset(fb);
      });
      if (k.t === 'klaar') LV.setPrefs({ klaar: { ...klaar(), [id]: Date.now() } });
      knop();
      typeset(el);
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
    function speelKaart(k) {
      const box = el.querySelector('.les-widget'); let s = zetWidget(box, k.widget, k.start, ns => { s = ns; });
      if (!k.doel) return;
      let pogingen = 0;
      $('les-controleer').onclick = () => {
        const fb = $('les-fb');
        if (k.doel.check(s)) { st.af.add(st.i); fb.className = 'les-fb ok'; fb.innerHTML = `${ICON.check}<span><b>Klopt.</b> ${k.doel.goed}</span>`; knop(); return; }
        pogingen++;
        fb.className = 'les-fb no';
        fb.innerHTML = `<span><b>Nog niet.</b> ${k.doel.hint}</span>${pogingen >= 2 ? `<button class="linkbtn" id="les-toon">${ICON.eye}Laat zien</button>` : ''}`;
        const t = $('les-toon');
        if (t) t.onclick = () => { s = zetWidget(box, k.widget, k.doel.oplossing, ns => { s = ns; }); st.af.add(st.i); fb.className = 'les-fb ok'; fb.innerHTML = `${ICON.check}<span>Zo klopt het. ${k.doel.goed}</span>`; knop(); };
      };
    }
    // jouw beurt: een echte oefensom, stap voor stap; elke volgende stap verschijnt pas als de vorige goed is
    function beurtKaart(k) {
      const B = lesBeurt(k.vaardigheid), box = $('les-beurt');
      if (!B) { st.af.add(st.i); box.innerHTML = '<p class="les-sub">Voor deze vaardigheid ga je meteen naar de oefensommen.</p>'; return; }
      box.innerHTML = `<div class="les-som">${B.prompt}</div><div class="les-stapjes"></div>`;
      const lijst = box.querySelector('.les-stapjes');
      const stap = j => {
        if (j >= B.steps.length) {
          st.af.add(st.i);
          lijst.insertAdjacentHTML('beforeend', `<div class="les-fb ok">${ICON.check}<span><b>Mooi zo.</b> ${B.alle > B.steps.length ? `Dit waren de eerste ${B.steps.length} van de ${B.alle} stappen. De rest doe je straks bij het oefenen.` : 'Je hebt de hele som zelf opgelost.'}</span></div>`);
          knop(); return;
        }
        const S = B.steps[j], d = document.createElement('div');
        d.className = 'les-stap pop';
        d.innerHTML = `<span class="les-stapnr">Stap ${j + 1}</span><p class="les-vraag">${S.q}</p>${S.kind === 'mc'
          ? `<div class="les-opties">${S.options.map((x, q) => `<button type="button" class="opt" data-q="${q}"><span class="k">${'ABCDE'[q]}</span><span class="t">${x.h}</span></button>`).join('')}</div>`
          : `<form class="les-num"><input class="inp" inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord" placeholder="Jouw antwoord"><button class="btn primary">Controleer</button></form>`}<div class="les-fb" role="status"></div>`;
        lijst.appendChild(d);
        const fb = d.querySelector('.les-fb');
        const goed = (extra, hersteld) => { fb.className = 'les-fb ok'; fb.innerHTML = `${ICON.check}<span><b>${hersteld ? 'Zie je, zo lukt het wel.' : 'Klopt.'}</b> ${zonderKlopt(extra)}</span>`; typeset(fb); stap(j + 1); };
        if (S.intro) d.querySelector('.les-vraag').insertAdjacentHTML('beforebegin', `<p class="docent">${S.intro}</p>`);
        if (S.kind === 'mc') d.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const x = S.options[+b.dataset.q];
          if (x.ok) { b.classList.add('right'); d.querySelectorAll('.opt').forEach(z => z.disabled = true); goed(x.why, d.querySelector('.opt.wrong')); }
          else { b.classList.add('wrong'); b.disabled = true; fb.className = 'les-fb no'; fb.innerHTML = `<span><b>Nog niet.</b> ${x.why}</span>`; typeset(fb); }
        });
        else {
          let fout = 0;
          const inp = d.querySelector('input');
          d.querySelector('form').onsubmit = e => {
            e.preventDefault();
            const r = checkAns(S.answers, inp.value, S.dp ?? 3);
            if (r.ok) { inp.disabled = true; d.querySelector('form button').disabled = true; goed(S.goed || ((S.write || []).length ? `\\(${S.write[S.write.length - 1]}\\)` : ''), fout > 0); return; }
            if (r.msg === 'Vul eerst een antwoord in.') { fb.className = 'les-fb no'; fb.textContent = r.msg; return; }
            fout++;
            const diag = typeof diagnose === 'function' ? diagnose(S, inp.value) : null;
            fb.className = 'les-fb no';
            fb.innerHTML = `<span><b>Nog niet.</b> ${diag || (fout >= 2 && S.hint ? `${r.msg} Tip: ${S.hint}` : r.msg)}</span>${fout >= 2 ? `<button class="linkbtn" type="button">${ICON.eye}Laat het antwoord zien</button>` : ''}`;
            const t = fb.querySelector('button');
            if (t) t.onclick = () => { inp.value = B.C.ansText(S.answers, S.dp ?? 3); inp.disabled = true; d.querySelector('form button').disabled = true; fb.className = 'les-fb ok'; fb.innerHTML = `<span>Het antwoord is ${B.C.ansText(S.answers, S.dp ?? 3)}.</span>`; stap(j + 1); };
            typeset(fb);
          };
          setTimeout(() => inp.focus({ preventScroll: true }), 50);
        }
        typeset(d);
        if (j) d.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      };
      stap(0);
      typeset(box);
    }
    function knop() {
      const k = les.kaarten[st.i], b = $('les-verder');
      b.hidden = k.t === 'klaar';
      b.disabled = !kanVerder(k);
      b.innerHTML = `${k.t === 'voorbeeld' && !kanVerder(k) ? 'Bekijk eerst alle regels' : (k.t === 'speel' && k.doel || k.t === 'beurt') && !st.af.has(st.i) ? 'Probeer eerst' : 'Verder'} ${ICON.arrow}`;
      $('les-terug').hidden = st.i === 0;
      $('les-skip').hidden = !((k.t === 'speel' && k.doel || k.t === 'beurt') && !st.af.has(st.i));
    }
    $('les-nav').hidden = false; $('les-top').hidden = false;
    $('les-verder').onclick = () => { if (st.i < les.kaarten.length - 1 && kanVerder(les.kaarten[st.i])) { st.i++; toon(); } };
    $('les-terug').onclick = () => { if (st.i > 0) { st.i--; toon(); } };
    $('les-skip').onclick = () => { st.af.add(st.i); st.i++; toon(); };
    addEventListener('keydown', e => { if (e.key === 'Enter' && !e.target.closest('button,a,input,form') && !$('les-verder').disabled) $('les-verder').click(); });
    toon();
  }

  /* ---------- overzicht van alle lessen ---------- */
  function renderLijst() {
    document.body.classList.remove('les-modus');
    $('les-nav').hidden = true; $('les-top').hidden = true; $('les-count').textContent = '';
    const k = klaar(), ids = VAK.volgorde, gedaan = ids.filter(x => k[x]).length, nx = ids.find(x => !k[x]);
    const kaart = (h, x, i) => { const w = VAK.vaardigheden[x], sp = LES_SPEEL[x];
      return `<div class="card les-card${k[x] ? ' af' : ''}" style="--i:${i};--c:${h.kleur};--s:${h.zacht}"><a class="les-card-hoofd" href="leren.html?v=${x}"><span class="les-card-art">${art(h, x)}</span><b>${w.titel}</b><span class="meta">${k[x] ? `${ICON.check} gevolgd` : `${sp ? 'met grafiek · ' : ''}± 3 min`}</span></a><a class="les-card-naslag" href="naslag.html#${x}">Naslag</a></div>`; };
    $('les').innerHTML = `
      <section class="home-hero">
        <div class="hero-t"><span class="eyebrow">Begin bij de basis</span><h1>Leren</h1>
          <p>Alle onderwerpen van ${VAK.titel}, uitgelegd in korte lessen. Volg ze op volgorde, of kies zelf een onderwerp. Elke les eindigt met een som om het meteen te proberen.</p></div>
        <div class="card resume" style="--i:1"><span class="eyebrow">Jouw lessen</span>
          <div class="resume-row"><span class="les-big">${gedaan}<small>/${ids.length}</small></span><div><b>${gedaan ? 'lessen gevolgd' : 'Nog geen les gevolgd'}</b><span>${nx ? (gedaan ? `Hierna: ${VAK.vaardigheden[nx].titel}` : 'We beginnen bij de basis') : 'Je hebt alle lessen gevolgd'}</span></div></div>
          <div class="bar"><i style="--w:${gedaan / ids.length * 100}%"></i></div>
          ${nx ? `<a class="btn primary big" href="leren.html?v=${nx}">${gedaan ? 'Ga verder waar je was' : 'Begin met de eerste les'} ${ICON.arrow}</a>` : '<b>Alles gevolgd. Mooi werk.</b>'}</div>
      </section>
      ${VAK.hoofdstukken.map((h, hi) => { const hid = h.groepen.flatMap(g => g.ids), af = hid.filter(x => k[x]).length;
        return `<section class="les-groep" id="h-${h.id}"><div class="section-h"><h2><span class="hs-nr" style="--c:${h.kleur};--s:${h.zacht}">${hi + 1}</span>${h.titel}</h2><span class="note">${af} van ${hid.length} gevolgd</span></div>
        <p class="hs-blurb">${h.blurb}</p>
        ${h.groepen.map(g => `${g.titel ? `<h3 class="hs-groep">${g.titel}</h3>` : ''}<div class="les-grid">${g.ids.map((x, i) => kaart(h, x, i)).join('')}</div>`).join('')}</section>`; }).join('')}`;
    document.title = `Leren · ${VAK.titel}`;
  }

  const v = new URLSearchParams(location.search).get('v');
  v && VAK.vaardigheden[v] ? speelLes(v) : renderLijst();
  Voortgang.onChange(() => { if (!new URLSearchParams(location.search).get('v')) renderLijst(); });
  Account.init({ courses: [`${VAK.id}-lessen`], root: '../', require: true });
  window.LES_WIDGET = WIDGET; // voor de tests in de browser
})();
