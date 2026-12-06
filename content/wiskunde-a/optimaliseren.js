/*
 * Wiskunde A · Differentiëren en optimaliseren
 * Het tentamen gebruikt drie soorten modellen: winst = opbrengst − kosten (kwadratisch),
 * een breuk (aantal bezoekers, besmettingen) en een product met een e-macht. Alle drie komen
 * hier terug, in dezelfde vraagvormen: formule opstellen, maximum, wanneer meer dan, stijgen/dalen.
 */
const OPT_CTX = [
  { wie: 'Een bakker', wat: 'taarten', eenheid: 'taart' },
  { wie: 'Een fabriek', wat: 'fietsen', eenheid: 'fiets' },
  { wie: 'Een modeontwerpster', wat: 'jurken', eenheid: 'jurk' },
  { wie: 'Een kaasboer', wat: 'kazen', eenheid: 'kaas' },
];
const BREUK_CTX = [
  { wat: 'het aantal bezoekers van een website', ev: 'bezoekers', N: 'B', t: 'uur' },
  { wat: 'het percentage zieken in een land', ev: 'procent', N: 'P', t: 'week' },
  { wat: 'het aantal verkochte kaartjes per dag', ev: 'kaartjes', N: 'K', t: 'dag' },
];
const kwad = (a, b, c) => { const D = b * b - 4 * a * c; if (D < 0) return []; return uniqSort([(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)]); };

/* winstmodel W = R − K, met R = p·q − b·q² en K = c + d·q */
function randWinst(lvl) {
  const b = pick(lvl === 1 ? [0.05, 0.1] : [0.02, 0.04, 0.05, 0.1, 0.25]);
  const qs = pick([40, 60, 80, 100, 120, 150, 200]), d = pick([2, 3, 4, 5, 6]);
  // vaste kosten zo kiezen dat de maximale winst positief is en er twee break-evenpunten zijn
  const c = Math.max(10, Math.round(b * qs * qs * pick([0.3, 0.45, 0.6]) / 10) * 10);
  return { b, qs, d, p: Math.round((d + 2 * b * qs) * 100) / 100, c, k: ri(0, OPT_CTX.length - 1) };
}
const winstTex = ({ b, p, c, d }) => ({ R: `R = ${td(p)}q - ${td(b)}q^2`, K: `K = ${c} + ${d}q`, W: `W = -${td(b)}q^2 + ${td(p - d)}q - ${c}` });

/* ---------- maximum of minimum ---------- */
function randExtreem(lvl) {
  const vorm = pick(lvl === 1 ? ['winst', 'winst', 'breuk'] : ['winst', 'breuk', 'emacht']);
  return { vorm, w: randWinst(lvl), A: pick([60, 120, 200, 480, 600]), B: pick([4, 9, 16, 25, 36]), k: pick([0.1, 0.125, 0.2, 0.25, 0.5]), a: pick([5, 10, 20, 40]), c: ri(0, 2) };
}
function buildExtreem({ vorm, w, A, B, k, a, c }) {
  if (vorm === 'winst') {
    const ctx = OPT_CTX[w.k], T = winstTex(w), qs = (w.p - w.d) / (2 * w.b), W = q => -w.b * q * q + (w.p - w.d) * q - w.c, Wm = W(qs);
    return {
      type: 'opt', pts: 6,
      prompt: `${ctx.wie} verkoopt per dag \\(q\\) ${ctx.wat}. De opbrengst in euro is \\(${T.R}\\) en de kosten in euro zijn \\(${T.K}\\). Bereken algebraïsch de maximale winst per dag.`,
      steps: [
        mc('Formule voor de winst', 'Wat is de formule voor de winst W?', [
          opt(M(T.W), true, 'Klopt: W = R − K, met haakjes om K, zodat 4q ook van teken wisselt.'),
          opt(M(`W = -${td(w.b)}q^2 + ${td(w.p + w.d)}q - ${w.c}`), false, `Je hebt +${w.d}q gedaan. Door de haakjes om K wordt het −${w.d}q.`),
          opt(M(`W = -${td(w.b)}q^2 + ${td(w.p - w.d)}q + ${w.c}`), false, `De vaste kosten ${w.c} gaan eraf: −${w.c}.`),
        ], { th: ['opt-formule'], write: [`W = R - K = ${T.W.slice(4)}`] }),
        mc('Afgeleide', 'Wat is W′(q)?', [
          opt(M(`W'(q) = -${td(2 * w.b)}q + ${td(w.p - w.d)}`), true, 'Klopt: machtsregel op elke term, het losse getal valt weg.'),
          opt(M(`W'(q) = -${td(w.b)}q + ${td(w.p - w.d)}`), false, `Bij q² komt er een 2 voor: 2 · ${td(w.b)} = ${td(2 * w.b)}.`),
          opt(M(`W'(q) = -${td(2 * w.b)}q + ${td(w.p - w.d)} - ${w.c}`), false, 'Een los getal wordt 0 bij differentiëren.'),
        ], { th: ['opt-extreem', 'afgeleide'], write: [`W'(q) = -${td(2 * w.b)}q + ${td(w.p - w.d)}`] }),
        num('Top', 'Los W′(q) = 0 op. Bij welke q is de winst maximaal?', [qs], { hint: `${td(w.p - w.d)} = ${td(2 * w.b)}q, dus deel door ${td(2 * w.b)}.`, write: [`-${td(2 * w.b)}q + ${td(w.p - w.d)} = 0 \\;\\Rightarrow\\; q = ${td(qs)}`] }),
        num('Maximale winst', `Bereken de maximale winst in euro. Rond af op hele euro's.`, [Math.round(Wm)], { dp: 0, hint: `Vul q = ${td(qs)} in de formule voor W in (niet in W′).`, write: [`W(${td(qs)}) \\approx ${Math.round(Wm)} \\text{ euro}`] }),
      ],
      final: [{ label: 'winst', answers: [Math.round(Wm)], dp: 0 }],
      plot: { curves: [{ f: W, tex: T.W }], keys: [0, 2 * qs], marks: [{ x: qs, y: Wm, m: 0, lab: `max ≈ ${Math.round(Wm)}` }], before: 'De winst is een bergparabool. Waar ligt de top?', after: 'In de top is de helling 0: daar is de winst maximaal.' },
      verify: () => [qs - 1, qs + 1].every(x => W(x) < Wm) && Math.abs(-2 * w.b * qs + w.p - w.d) < 1e-9,
    };
  }
  if (vorm === 'breuk') {
    const ctx = BREUK_CTX[c], f = t => A * t / (t * t + B), ts = Math.sqrt(B), mx = f(ts);
    const tex = `${ctx.N}(t) = \\dfrac{${A}t}{t^2 + ${B}}`;
    return {
      type: 'opt', pts: 7,
      prompt: `Voor ${ctx.wat} geldt \\(${tex}\\), met \\(t\\) in ${ctx.t === 'uur' ? 'uren' : ctx.t === 'week' ? 'weken' : 'dagen'}. Gebruik de afgeleide om algebraïsch het maximum te berekenen. Rond af op 2 decimalen.`,
      steps: [
        mc('Regel', 'Met welke regel differentieer je deze formule?', [
          opt('De quotiëntregel', true, 'Klopt: een breuk met t in de teller en in de noemer.'),
          opt('De kettingregel', false, 'Er staat geen functie ín een andere functie, maar een breuk.'),
          opt('Teller en noemer apart differentiëren', false, 'Dat mag niet: (t/n)′ is niet t′/n′.'),
        ], { keepOrder: true, th: ['opt-afgeleide'] }),
        mc('Teller van de afgeleide', `Teller t = ${A}t, noemer n = t² + ${B}. Wat is de teller van ${ctx.N}′(t)?`, [
          opt(M(`${A}(t^2 + ${B}) - ${A}t \\cdot 2t = ${A * B} - ${A}t^2`), true, `Klopt: t′ · n − t · n′, en dat vereenvoudigt tot ${A * B} − ${A}t².`),
          opt(M(`${A}t \\cdot 2t - ${A}(t^2 + ${B})`), false, 'De volgorde is omgedraaid: eerst t′ · n, dan min t · n′.'),
          opt(M(`${A}(t^2 + ${B}) + ${A}t \\cdot 2t`), false, 'In de quotiëntregel staat een min, geen plus.'),
        ], { write: [`${ctx.N}'(t) = \\dfrac{${A * B} - ${A}t^2}{(t^2 + ${B})^2}`] }),
        num('Top', `Een breuk is 0 als de teller 0 is. Los ${A * B} − ${A}t² = 0 op (t > 0).`, [ts], { hint: `t² = ${B}.`, write: [`${A * B} - ${A}t^2 = 0 \\;\\Rightarrow\\; t = ${td(ts)}`] }),
        num('Maximum', `Bereken het maximum van ${ctx.N}. Rond af op 2 decimalen.`, [mx], { dp: 2, hint: `Vul t = ${td(ts)} in de formule in.`, write: [`${ctx.N}(${td(ts)}) \\approx ${dec(mx, 2).replace(',', '{,}')}`] }),
      ],
      final: [{ label: 'max', answers: [mx], dp: 2 }],
      plot: { curves: [{ f, tex }], keys: [0, 3 * ts], marks: [{ x: ts, y: mx, m: 0, lab: `max ≈ ${dec(mx, 2)}` }], before: 'Eerst stijgt het, daarna daalt het. Waar ligt de piek?', after: 'Op de piek is de afgeleide 0.' },
      verify: () => [0.9, 1.1].every(r => f(ts * r) < mx),
    };
  }
  const f = t => a * t * Math.exp(-k * t), ts = 1 / k, mx = f(ts);
  const tex = `P = ${a}t \\cdot e^{-${td(k)}t}`;
  return {
    type: 'opt', pts: 6,
    prompt: `De concentratie van een medicijn in het bloed is \\(${tex}\\), met \\(t\\) in uren. Bereken algebraïsch de maximale concentratie. Rond af op 4 decimalen.`,
    steps: [
      mc('Regel', 'Met welke regel differentieer je dit?', [
        opt('Productregel, met de kettingregel voor de e-macht', true, `Klopt: ${a}t keer een e-macht, en in de e-macht staat −${td(k)}t.`),
        opt('Alleen de kettingregel', false, `Er staan twee stukken met t die je vermenigvuldigt: ${a}t en de e-macht.`),
        opt('Quotiëntregel', false, 'Er staat geen breuk.'),
      ], { keepOrder: true, th: ['groei-snelheid', 'opt-afgeleide'] }),
      mc('Afgeleide', 'Wat is P′(t)?', [
        opt(M(`P'(t) = ${a}e^{-${td(k)}t}(1 - ${td(k)}t)`), true, `Klopt: ${a} · e^… + ${a}t · (−${td(k)}) · e^…, en dan ${a}e^… buiten haakjes.`),
        opt(M(`P'(t) = ${a}e^{-${td(k)}t}`), false, 'Je bent het tweede deel van de productregel vergeten.'),
        opt(M(`P'(t) = -${td(a * k)}t \\cdot e^{-${td(k)}t}`), false, 'Je bent het eerste deel van de productregel vergeten.'),
      ], { write: [`P'(t) = ${a}e^{-${td(k)}t}(1 - ${td(k)}t)`] }),
      num('Top', 'Een e-macht is nooit 0. Los 1 − kt = 0 op.', [ts], { hint: `1 − ${td(k)}t = 0`, write: [`1 - ${td(k)}t = 0 \\;\\Rightarrow\\; t = ${td(ts)}`] }),
      num('Maximum', 'Bereken de maximale concentratie. Rond af op 4 decimalen.', [mx], { dp: 4, hint: `Vul t = ${td(ts)} in P in.`, write: [`P(${td(ts)}) \\approx ${dec(mx, 4).replace(',', '{,}')}`] }),
    ],
    final: [{ label: 'max', answers: [mx], dp: 4 }],
    plot: { curves: [{ f, tex }], keys: [0, 3 * ts], marks: [{ x: ts, y: mx, m: 0 }], before: 'De concentratie stijgt snel en zakt dan langzaam weg.', after: 'In de top is de helling 0.' },
    verify: () => [0.95, 1.05].every(r => f(ts * r) < mx),
  };
}

/* ---------- wanneer is het meer dan … ---------- */
function randVergelijking(lvl) {
  return { vorm: pick(lvl === 1 ? ['winst'] : ['winst', 'breuk']), w: randWinst(lvl), A: pick([60, 120, 200]), B: pick([4, 9, 16, 25]), c: ri(0, 2), f: pick([0.5, 0.6, 0.75, 0.8]) };
}
function buildVergelijking({ vorm, w, A, B, c, f }) {
  if (vorm === 'winst') {
    const ctx = OPT_CTX[w.k], T = winstTex(w), r = kwad(-w.b, w.p - w.d, -w.c), W = q => -w.b * q * q + (w.p - w.d) * q - w.c;
    const lo = Math.floor(r[0] + 1e-6) + 1, hi = Math.ceil(r[1] - 1e-6) - 1;
    return {
      type: 'opt', pts: 5,
      prompt: `${ctx.wie} maakt per dag \\(q\\) ${ctx.wat}. De winst in euro is \\(${T.W}\\). Bereken algebraïsch voor welke aantallen de winst positief is.`,
      steps: [
        mc('Aanpak', 'Hoe begin je?', [
          opt('Los eerst W = 0 op', true, 'Klopt. De grenzen waar de winst 0 is, bepalen waar hij positief is.'),
          opt('Vul q = 0 in', false, 'Dan weet je alleen de winst bij 0 stuks.'),
          opt('Los W′(q) = 0 op', false, 'Dat geeft de top, niet waar de winst positief wordt.'),
        ], { keepOrder: true, th: ['opt-vergelijking', 'abc'] }),
        num('Grenzen', 'Los W = 0 op met de abc-formule. Geef beide oplossingen, afgerond op 1 decimaal.', r, { dp: 1, hint: `a = −${td(w.b)}, b = ${td(w.p - w.d)}, c = −${w.c}.`, write: [`W = 0 \\;\\Rightarrow\\; q \\approx ${dec(r[0], 1).replace(',', '{,}')} \\;\\vee\\; q \\approx ${dec(r[1], 1).replace(',', '{,}')}`] }),
        mc('Welk stuk?', 'Waar is de winst positief?', [
          opt(`Tussen ${dec(r[0], 1)} en ${dec(r[1], 1)}`, true, 'Klopt: het is een bergparabool, dus tussen de nulpunten ligt hij boven 0.'),
          opt(`Onder ${dec(r[0], 1)} en boven ${dec(r[1], 1)}`, false, 'Dat zou bij een dalparabool horen. Kijk naar het minteken voor q².'),
        ], { keepOrder: true }),
        num('Antwoord', `Wat is het kleinste hele aantal ${ctx.wat} met winst?`, [lo], { dp: 0, hint: 'Rond de linkergrens naar boven af: je wilt echt boven 0 zitten.', write: [`W > 0 \\text{ voor } ${lo} \\le q \\le ${hi}`] }),
      ],
      final: [{ label: 'kleinste aantal', answers: [lo], dp: 0 }, { label: 'grootste aantal', answers: [hi], dp: 0 }],
      plot: { curves: [{ f: W, tex: T.W }, { f: () => 0, tex: 'y = 0' }], keys: r, marks: r.map(x => ({ x, y: 0, lab: `q ≈ ${dec(x, 1)}` })), before: 'Waar ligt de grafiek boven de x-as?', after: 'Tussen de twee snijpunten is de winst positief.' },
      verify: () => W(lo) > 1e-9 && W(lo - 1) <= 1e-6 && W(hi) > 1e-9 && W(hi + 1) <= 1e-6,
    };
  }
  const ctx = BREUK_CTX[c], g = t => A * t / (t * t + B), h = Math.round(g(Math.sqrt(B)) * f * 10) / 10;
  const r = kwad(h, -A, h * B), duur = r[1] - r[0], tex = `${ctx.N}(t) = \\dfrac{${A}t}{t^2 + ${B}}`;
  return {
    type: 'opt', pts: 5,
    prompt: `Voor ${ctx.wat} geldt \\(${tex}\\), met \\(t\\) in ${ctx.t === 'uur' ? 'uren' : ctx.t === 'week' ? 'weken' : 'dagen'}. Bereken algebraïsch hoe lang ${ctx.N} groter is dan ${td(h)}. Rond af op 2 decimalen.`,
    steps: [
      mc('Vergelijking', `Je lost eerst ${ctx.N}(t) = ${td(h)} op. Welke vergelijking krijg je na kruislings vermenigvuldigen?`, [
        opt(M(`${td(h)}t^2 - ${A}t + ${td(h * B)} = 0`), true, `Klopt: ${A}t = ${td(h)}(t² + ${B}), alles naar één kant.`),
        opt(M(`${A}t = ${td(h)}t^2 + ${B}`), false, `Je bent vergeten ${td(h)} ook met ${B} te vermenigvuldigen.`),
        opt(M(`${A}t - ${td(h)} = t^2 + ${B}`), false, 'Kruislings vermenigvuldigen betekent keer de noemer, niet min.'),
      ], { th: ['opt-vergelijking'], write: [`${td(h)}t^2 - ${A}t + ${td(h * B)} = 0`] }),
      num('Oplossingen', 'Los op met de abc-formule. Geef beide oplossingen, afgerond op 2 decimalen.', r, { dp: 2, write: [`t \\approx ${dec(r[0], 2).replace(',', '{,}')} \\;\\vee\\; t \\approx ${dec(r[1], 2).replace(',', '{,}')}`] }),
      num('Hoe lang', `Hoe lang is ${ctx.N} groter dan ${td(h)}? Rond af op 2 decimalen.`, [duur], { dp: 2, hint: 'Het verschil tussen de twee tijdstippen.', write: [`${dec(r[1], 2).replace(',', '{,}')} - ${dec(r[0], 2).replace(',', '{,}')} \\approx ${dec(duur, 2).replace(',', '{,}')}`] }),
    ],
    final: [{ label: 'duur', answers: [duur], dp: 2 }],
    plot: { curves: [{ f: g, tex }, { f: () => h, tex: `y = ${td(h)}` }], keys: r, marks: r.map(x => ({ x, y: h })), before: `Waar ligt de grafiek boven y = ${td(h)}?`, after: 'Tussen de twee snijpunten: dat is de gevraagde tijd.' },
    verify: () => r.every(t => near(g(t), h, 1e-6)) && g((r[0] + r[1]) / 2) > h,
  };
}

/* ---------- formule opstellen ---------- */
function randFormule() { return { p0: pick([20, 25, 30, 40]), s: pick([0.01, 0.02, 0.05]), c: pick([300, 500, 800]), d: pick([3, 4, 5, 6]), k: ri(0, OPT_CTX.length - 1) }; }
function buildFormule({ p0, s, c, d, k }) {
  const ctx = OPT_CTX[k], a = p0 - d;
  return {
    type: 'opt', pts: 3,
    prompt: `${ctx.wie} verkoopt \\(q\\) ${ctx.wat}. De prijs per ${ctx.eenheid} is \\(p = ${p0} - ${td(s)}q\\) euro. De kosten zijn \\(K = ${c} + ${d}q\\). Toon aan dat voor de winst geldt: \\(W = -${td(s)}q^2 + ${a}q - ${c}\\).`,
    steps: [
      mc('Opbrengst', 'Wat is de opbrengst R?', [
        opt(M(`R = q(${p0} - ${td(s)}q) = ${p0}q - ${td(s)}q^2`), true, 'Klopt: opbrengst = prijs keer aantal.'),
        opt(M(`R = ${p0} - ${td(s)}q`), false, 'Dat is de prijs van één stuk. Vermenigvuldig met het aantal q.'),
        opt(M(`R = ${p0}q - ${td(s)}q`), false, `q · ${td(s)}q = ${td(s)}q², niet ${td(s)}q.`),
      ], { th: ['opt-formule'], write: [`R = q(${p0} - ${td(s)}q) = ${p0}q - ${td(s)}q^2`] }),
      mc('Winst', 'Wat is W = R − K, uitgewerkt?', [
        opt(M(`W = ${p0}q - ${td(s)}q^2 - ${c} - ${d}q`), true, 'Klopt: het minteken geldt voor alles tussen de haakjes van K.'),
        opt(M(`W = ${p0}q - ${td(s)}q^2 - ${c} + ${d}q`), false, `Door de haakjes om K wordt +${d}q ook −${d}q.`),
      ], { write: [`W = ${p0}q - ${td(s)}q^2 - (${c} + ${d}q) = -${td(s)}q^2 + ${a}q - ${c}`] }),
      num('Samennemen', `${p0}q − ${d}q = …q. Welk getal?`, [a], { write: [] }),
    ],
    final: [{ label: 'coëfficiënt', answers: [a], dp: 0 }],
    verify: () => [3, 17, 50].every(q => near(q * (p0 - s * q) - (c + d * q), -s * q * q + a * q - c, 1e-9)),
  };
}

/* ---------- stijgen of dalen ---------- */
function randHelling(lvl) { return { A: pick([60, 120, 200]), B: pick([4, 9, 16, 25]), t0: ri(1, 8), c: ri(0, 2), poly: lvl === 1 || Math.random() < 0.3, a: pick([0.5, 1, 2]), b: pick([6, 9, 12]) }; }
function buildHelling({ A, B, t0, c, poly: isPoly, a, b }) {
  if (isPoly) {
    const f = t => -a * t ** 3 + b * t * t, d = t => -3 * a * t * t + 2 * b * t, v = d(t0);
    if (near(v, 0)) return buildHelling({ A, B, t0: t0 + 1, c, poly: true, a, b });
    const tex = `N(t) = -${a === 1 ? '' : td(a)}t^3 + ${b}t^2`;
    return {
      type: 'opt', pts: 4, prompt: `Het aantal gebruikers (in duizenden) is \\(${tex}\\), met \\(t\\) in maanden. Gebruik de afgeleide om te onderzoeken of het aantal op \\(t = ${t0}\\) toeneemt of afneemt.`,
      steps: [
        num('Afgeleide invullen', `N′(t) = −${td(3 * a)}t² + ${2 * b}t. Bereken N′(${t0}).`, [v], { dp: 2, th: ['opt-helling', 'afgeleide'], write: [`N'(t) = -${td(3 * a)}t^2 + ${2 * b}t`, `N'(${t0}) = ${td(v)}`] }),
        mc('Conclusie', 'Neemt het aantal toe of af?', [
          opt('Het neemt toe', v > 0, v > 0 ? 'Klopt: de afgeleide is positief.' : 'De afgeleide is negatief, dus het neemt af.'),
          opt('Het neemt af', v < 0, v < 0 ? 'Klopt: de afgeleide is negatief.' : 'De afgeleide is positief, dus het neemt toe.'),
        ], { keepOrder: true, write: [v > 0 ? "N'(" + t0 + ') > 0 \\Rightarrow \\text{neemt toe}' : "N'(" + t0 + ') < 0 \\Rightarrow \\text{neemt af}'] }),
      ],
      final: [{ label: 'N′', answers: [v], dp: 2 }],
      plot: { curves: [{ f, tex }], keys: [0, t0 + 2], marks: [{ x: t0, y: f(t0), m: v }], before: 'Loopt de grafiek daar omhoog of omlaag?', after: 'De raaklijn laat zien of het stijgt of daalt.' },
      verify: () => near((f(t0 + 1e-6) - f(t0 - 1e-6)) / 2e-6, v, 1e-4),
    };
  }
  const ctx = BREUK_CTX[c], f = t => A * t / (t * t + B), d = t => (A * B - A * t * t) / (t * t + B) ** 2, tt = near(t0 * t0, B) ? t0 + 1 : t0, v = d(tt);
  const tex = `${ctx.N}(t) = \\dfrac{${A}t}{t^2 + ${B}}`;
  return {
    type: 'opt', pts: 5, prompt: `Voor ${ctx.wat} geldt \\(${tex}\\). Gebruik de afgeleide om te onderzoeken of ${ctx.N} op \\(t = ${tt}\\) nog toeneemt.`,
    steps: [
      mc('Afgeleide', `Wat is ${ctx.N}′(t)?`, [
        opt(M(`\\dfrac{${A * B} - ${A}t^2}{(t^2 + ${B})^2}`), true, 'Klopt: quotiëntregel en de teller uitgewerkt.'),
        opt(M(`\\dfrac{${A}}{2t}`), false, 'Teller en noemer apart differentiëren mag niet.'),
        opt(M(`\\dfrac{${A}t^2 - ${A * B}}{(t^2 + ${B})^2}`), false, 'De teller heeft het verkeerde teken: eerst t′ · n.'),
      ], { th: ['opt-helling', 'opt-afgeleide'], write: [`${ctx.N}'(t) = \\dfrac{${A * B} - ${A}t^2}{(t^2 + ${B})^2}`] }),
      num('Invullen', `Bereken ${ctx.N}′(${tt}). Rond af op 3 decimalen.`, [v], { dp: 3, write: [`${ctx.N}'(${tt}) \\approx ${dec(v, 3).replace(',', '{,}')}`] }),
      mc('Conclusie', 'Neemt het nog toe?', [
        opt('Ja, het neemt toe', v > 0, v > 0 ? 'Klopt: positieve afgeleide.' : 'De afgeleide is negatief: het neemt af.'),
        opt('Nee, het neemt af', v < 0, v < 0 ? 'Klopt: negatieve afgeleide.' : 'De afgeleide is positief: het neemt nog toe.'),
      ], { keepOrder: true }),
    ],
    final: [{ label: 'afgeleide', answers: [v], dp: 3 }],
    plot: { curves: [{ f, tex }], keys: [0, Math.max(tt + 2, 2 * Math.sqrt(B))], marks: [{ x: tt, y: f(tt), m: v }], before: 'Kijk naar de helling op het gevraagde tijdstip.', after: 'De raaklijn laat zien of het stijgt of daalt.' },
    verify: () => near((f(tt + 1e-6) - f(tt - 1e-6)) / 2e-6, v, 1e-5),
  };
}

/* ---------- afgeleide van een breuk ---------- */
function randAfgeleide() { return { a: pick([20, 30, 40, 50]), b: pick([5, 10, 20]), c: pick([1, 2, 4, 5]) }; }
function buildAfgeleide({ a, b, c }) {
  const k = a * c - b, f = t => (a * t + b) / (t + c);
  return {
    type: 'opt', pts: 4, prompt: `Het aantal leden van een club is \\(L(t) = \\dfrac{${a}t + ${b}}{t + ${c}}\\). Toon aan dat \\(L'(t) = \\dfrac{${k}}{(t + ${c})^2}\\).`,
    steps: [
      mc('Teller en noemer', 'Wat zijn t′ en n′?', [
        opt(M(`t' = ${a},\\; n' = 1`), true, 'Klopt.'),
        opt(M(`t' = ${a}t,\\; n' = t`), false, 'Differentieer: de afgeleide van ' + a + 't is ' + a + '.'),
        opt(M(`t' = ${a + b},\\; n' = ${1 + c}`), false, 'Losse getallen worden 0.'),
      ], { th: ['opt-afgeleide'], write: [`t = ${a}t + ${b},\\; t' = ${a};\\;\\; n = t + ${c},\\; n' = 1`] }),
      mc('Quotiëntregel', 'Wat is de teller van L′(t)?', [
        opt(M(`${a}(t + ${c}) - (${a}t + ${b}) \\cdot 1`), true, "Klopt: t′ · n − t · n′."),
        opt(M(`(${a}t + ${b}) \\cdot 1 - ${a}(t + ${c})`), false, 'Omgedraaid: eerst t′ · n.'),
      ], { write: [`L'(t) = \\dfrac{${a}(t + ${c}) - (${a}t + ${b})}{(t + ${c})^2}`] }),
      num('Uitwerken', `Werk de teller uit: ${a}t + ${a * c} − ${a}t − ${b} = …`, [k], { write: [`L'(t) = \\dfrac{${k}}{(t + ${c})^2}`] }),
    ],
    final: [{ label: 'teller', answers: [k], dp: 0 }],
    verify: () => [0.5, 2, 7].every(t => near((f(t + 1e-6) - f(t - 1e-6)) / 2e-6, k / (t + c) ** 2, 1e-5)),
  };
}

/* ---------- kortste route met Pythagoras ---------- */
function randMeetkunde() { const [L, Z] = pick([[3, 5], [6, 10], [4, 5], [12, 13]]); return { L, Z, h: pick([4, 6, 8, 12]), D: pick([15, 20, 25, 30]) }; }
function buildMeetkunde({ L, Z, h, D }) {
  const r = L / Z, u = r * h / Math.sqrt(1 - r * r), xs = D - u, K = x => L * x + Z * Math.sqrt((D - x) ** 2 + h * h), Km = K(xs);
  return {
    type: 'opt', pts: 8,
    prompt: `Een eiland ligt ${h} km uit de kust. Een stroomkabel loopt vanaf de centrale eerst \\(x\\) km langs de kust en dan schuin door het water naar het eiland. De centrale ligt ${D} km verderop langs de kust dan het punt recht tegenover het eiland. Een km kabel over land kost ${L} ton euro, door het water ${Z} ton euro. Bereken algebraïsch de minimale kosten. Rond af op 1 decimaal.`,
    steps: [
      mc('Formule', 'Wat zijn de kosten K(x) in ton euro?', [
        opt(M(`K = ${L}x + ${Z}\\sqrt{(${D} - x)^2 + ${h * h}}`), true, `Klopt: het schuine stuk is de schuine zijde van een driehoek met zijden ${D} − x en ${h}.`),
        opt(M(`K = ${L}x + ${Z}(${D} - x + ${h})`), false, 'Het schuine stuk is korter dan de twee rechte zijden samen: gebruik Pythagoras.'),
        opt(M(`K = ${Z}x + ${L}\\sqrt{(${D} - x)^2 + ${h * h}}`), false, 'De prijzen staan omgedraaid.'),
      ], { th: ['opt-meetkunde'], write: [`K(x) = ${L}x + ${Z}\\sqrt{(${D} - x)^2 + ${h * h}}`] }),
      num('Minimum', `Los K′(x) = 0 op. Bij welke x zijn de kosten minimaal? Rond af op 2 decimalen.`, [xs], { dp: 2, hint: `K′(x) = ${L} − ${Z}(${D} − x)/√((${D} − x)² + ${h * h}). Stel gelijk aan 0 en kwadrateer.`, write: [`K'(x) = ${L} - \\dfrac{${Z}(${D} - x)}{\\sqrt{(${D} - x)^2 + ${h * h}}} = 0 \\;\\Rightarrow\\; x \\approx ${dec(xs, 2).replace(',', '{,}')}`] }),
      num('Kosten', 'Bereken de minimale kosten. Rond af op 1 decimaal.', [Km], { dp: 1, write: [`K(${dec(xs, 2).replace(',', '{,}')}) \\approx ${dec(Km, 1).replace(',', '{,}')}`] }),
    ],
    final: [{ label: 'kosten', answers: [Km], dp: 1 }],
    plot: { curves: [{ f: K, tex: 'K(x)' }], keys: [0, D], marks: [{ x: xs, y: Km, m: 0 }], before: 'Waar zijn de kosten het laagst?', after: 'In het dal is de helling 0.' },
    verify: () => [xs - 0.05, xs + 0.05].every(x => K(x) > Km),
  };
}

/* ---------- formules in een context: invullen met eenheden, en tot waar een formule zinvol is ---------- */
function randInvullen(lvl) {
  return { vorm: lvl === 1 ? 'invullen' : pick(['invullen', 'invullen', 'domein']), a: pick([0.02, 0.05, 0.1, 0.2]), b: pick([20, 25, 30, 40]), k: pick([200, 300, 500]), v: pick([3, 4, 5, 6]), c: ri(0, 2) };
}
function buildInvullen({ vorm, a, b, k, v, c }) {
  const ctx = [['Een kaasboer', 'kazen', 'kaas'], ['Een bakker', 'taarten', 'taart'], ['Een ontwerper', 'jurken', 'jurk']][c];
  const prijs = q => b - a * q, qmax = b / a;
  if (vorm === 'domein') {
    return {
      type: 'opt', pts: 3, prompt: `${ctx[0]} verkoopt \\(q\\) ${ctx[1]}. De prijs per ${ctx[2]} is \\(p = ${b} - ${td(a)}q\\) euro. Leg uit wat het grootste aantal ${ctx[1]} is waarvoor deze formule zinvol is.`,
      steps: [
        mc('Grens', 'Wanneer is de formule niet meer zinvol?', [
          opt('Als de prijs negatief wordt', true, `Klopt. Een negatieve prijs kan niet: je zou geld toe moeten geven bij elke ${ctx[2]}.`),
          opt('Als de winst kleiner wordt', false, 'De formule kan dan nog prima kloppen; alleen is het dan niet slim om zoveel te maken.'),
          opt('Als q groter is dan 100', false, 'Er staat nergens een grens van 100. Kijk naar wat de formule zelf toelaat.'),
        ], { keepOrder: true, th: ['opt-formule'] }),
        num('Prijs nul', 'Bij welke q is de prijs precies 0?', [qmax], { dp: 0, hint: `Los op: ${b} − ${nl(a)}q = 0.`, write: [`${b} - ${td(a)}q = 0`, `q = \\dfrac{${b}}{${td(a)}} = ${td(qmax, 0)}`] }),
        mc('Conclusie', 'Wat schrijf je op?', [
          opt(`De formule is zinvol tot ${nl(qmax, 0)} ${ctx[1]}: daarboven wordt de prijs negatief.`, true, 'Klopt. Een redenering met de berekening erbij.'),
          opt(`Bij ${nl(qmax, 0)} ${ctx[1]} is de winst maximaal.`, false, 'De prijs is daar 0, dus er is dan juist geen opbrengst meer.'),
        ], { keepOrder: true }),
      ],
      final: [{ label: 'q', answers: [qmax], dp: 0 }],
      verify: () => near(prijs(qmax), 0, 1e-9),
    };
  }
  const q = Math.round(qmax * pick([0.2, 0.3, 0.4]) / 10) * 10, P = prijs(q), R = P * q, K = k + v * q, W = R - K;
  return {
    type: 'opt', pts: 3, prompt: `${ctx[0]} verkoopt \\(q\\) ${ctx[1]} per week. De prijs per ${ctx[2]} is \\(p = ${b} - ${td(a)}q\\) euro en de kosten zijn \\(K = ${k} + ${v}q\\) euro. Bereken de winst in een week waarin ${q} ${ctx[1]} verkocht worden.`,
    steps: [
      num('Prijs', `Bereken de prijs per ${ctx[2]} bij q = ${q}.`, [P], { dp: 2, write: [`p = ${b} - ${td(a)} \\cdot ${q} = ${td(P, 2)}`], th: ['opt-formule'] }),
      mc('Opbrengst', 'Hoe bereken je de opbrengst?', [
        opt('prijs · aantal', true, 'Klopt: elke verkochte ' + ctx[2] + ' levert de prijs op.'),
        opt('prijs − kosten', false, 'Dat is (bijna) de winst per stuk, niet de opbrengst.'),
        opt('alleen de prijs', false, 'De prijs geldt per stuk; je verkoopt er ' + q + '.'),
      ], { keepOrder: true }),
      num('Opbrengst', 'Bereken de opbrengst.', [R], { dp: 2, write: [`R = ${td(P, 2)} \\cdot ${q} = ${td(R, 2)}`] }),
      num('Winst', 'Bereken de winst: opbrengst − kosten.', [W], { dp: 2, write: [`K = ${k} + ${v} \\cdot ${q} = ${K}`, `W = ${td(R, 2)} - ${K} = ${td(W, 2)} \\text{ euro}`] }),
    ],
    final: [{ label: 'W', answers: [W], dp: 2 }],
    verify: () => near(W, (b - a * q) * q - k - v * q, 1e-9),
  };
}

/* ---------- Differentiëren per regel (besluit 6 december 2026) ----------
 * Korte sommen per regel: herken de regel aan de formule, kies de goede afgeleide (de foute keuzes zijn de bekende
 * denkfouten) en vul in. De vormen komen uit de voorbeeldtentamens (zie analyse/wiskunde-a/LOGBOEK.md). */
const REGELS = {
  'afg-macht': { h: 'Alleen de machtsregel', d: 'alleen losse machten van x, zoals 3x² of 4/x', mis: 'Er staat meer dan losse machten. Kijk of er iets vermenigvuldigd wordt, of er een breuk staat, of iets ín een wortel of e-macht.' },
  'afg-product': { h: 'De productregel', d: 'iets met x keer iets met x', mis: 'Er worden hier geen twee stukken met de variabele met elkaar vermenigvuldigd.' },
  'opt-afgeleide': { h: 'De quotiëntregel', d: 'een breuk met x in de noemer', mis: 'Er staat geen breuk met de variabele in de noemer.' },
  'afg-ketting': { h: 'De kettingregel', d: 'iets met x ín een wortel of macht', mis: 'Er staat geen wortel of macht met meer dan alleen de variabele erin.' },
  'afg-emacht': { h: 'De regel voor e-machten', d: 'een e met x in de exponent', mis: 'Er staat geen e-macht in de formule.' },
};
function regelStap(juist, cue, over = {}) {
  return {
    kind: 'mc', label: 'Herkennen', keepOrder: true, write: [], th: [juist],
    q: 'Welke regel heb je als eerste nodig? Kijk naar de vorm van de formule.',
    hint: 'Wat zou je als laatste doen als je de formule met een getal uitrekent? Delen: quotiëntregel. Twee stukken met x vermenigvuldigen: productregel. Een wortel of e-macht nemen van iets met x: kettingregel of e-regel.',
    options: Object.keys(REGELS).map(k => opt(`<b>${REGELS[k].h}</b><small>${REGELS[k].d}</small>`, k === juist, k === juist ? cue : (over[k] || REGELS[k].mis))),
  };
}
const regelVerify = (f, d, xs) => () => xs.every(x => near((f(x + 1e-6) - f(x - 1e-6)) / 2e-6, d(x), 1e-4 * Math.max(1, Math.abs(d(x)))));
const afrond = (v, dp = 2) => asFrac(v) ? `= ${tn(v)}` : `\\approx ${td(v, dp)}`;
const vraagAfronding = v => asFrac(v) ? '' : ' Rond af op twee decimalen.';
const sg = (c, first) => (c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + '));

/* machtsregel: veelterm, eventueel met k/x of k√x */
function randMacht(lvl) {
  const a = pick([1, 2, 3, -1, -2]), b = pick([0, 2, -3, 4, -6]), c = pick([-5, -4, 3, 6, 9]), d = pick([7, -2, 10, 1]);
  const extra = lvl === 1 ? null : pick(['breuk', 'wortel', null]);
  const k = extra === 'breuk' ? pick([4, 8, 12, 16]) : extra === 'wortel' ? pick([2, 4, 6]) : 0;
  const x0 = extra === 'wortel' ? pick([1, 4]) : pick([1, 2, 3]);
  return { a, b, c, d, extra, k, x0 };
}
function buildMacht({ a, b, c, d, extra, k, x0 }) {
  const P = { 3: a, 2: b, 1: c, 0: d }, dP = deriv(P);
  const ext = extra === 'breuk' ? ` + \\dfrac{${k}}{x}` : extra === 'wortel' ? ` + ${k}\\sqrt{x}` : '';
  const dExt = extra === 'breuk' ? ` - \\dfrac{${k}}{x^{2}}` : extra === 'wortel' ? ` + \\dfrac{${k / 2}}{\\sqrt{x}}` : '';
  const f = x => evalP(P, x) + (extra === 'breuk' ? k / x : extra === 'wortel' ? k * Math.sqrt(x) : 0);
  const df = x => evalP(dP, x) + (extra === 'breuk' ? -k / (x * x) : extra === 'wortel' ? k / (2 * Math.sqrt(x)) : 0);
  const ftex = ptex(P) + ext, ok = ptex(dP) + dExt, val = df(x0);
  const nietLager = ptex({ 3: 3 * a, 2: 2 * b, 1: c }) + dExt, metGetal = ptex({ ...dP, 0: d }) + dExt;
  const steps = [
    regelStap('afg-macht', extra ? 'Klopt. De breuk en de wortel bevatten alleen x, dus die schrijf je als macht. Daarna is het overal de machtsregel.' : 'Klopt. Er staan alleen losse machten van x.'),
    mc('Afgeleide', 'Wat is f′(x)?', [
      opt(M(`f'(x) = ${ok}`), true, extra === 'wortel' ? `Goed. \\(${k}\\sqrt{x} = ${k}x^{\\frac{1}{2}}\\) wordt \\(${k / 2}x^{-\\frac{1}{2}} = \\dfrac{${k / 2}}{\\sqrt{x}}\\).` : extra === 'breuk' ? `Goed. \\(\\dfrac{${k}}{x} = ${k}x^{-1}\\) wordt \\(-${k}x^{-2} = -\\dfrac{${k}}{x^{2}}\\).` : 'Goed: elke macht naar voren en één lager, het losse getal valt weg.'),
      opt(M(`f'(x) = ${nietLager}`), false, 'Je hebt de macht naar voren gehaald, maar niet verlaagd. Bij \\(x^3\\) hoort \\(3x^2\\), niet \\(3x^3\\).'),
      opt(M(`f'(x) = ${metGetal}`), false, `Het losse getal ${d} valt weg: het maakt de grafiek niet steiler.`),
      extra === 'breuk' ? opt(M(`f'(x) = ${ptex(dP)} + \\dfrac{${k}}{x^{2}}`), false, `Let op het minteken: \\(${k}x^{-1}\\) wordt \\(-1 \\cdot ${k}x^{-2}\\).`) : null,
    ], { hint: 'Machtsregel: \\(a \\cdot x^n\\) wordt \\(n \\cdot a \\cdot x^{n-1}\\). Een los getal valt weg.', th: ['afg-macht'], write: [`f'(x) = ${ok}`] }),
    num('Invullen', `Bereken \\(f'(${x0})\\).${vraagAfronding(val)}`, [val], { dp: 2, hint: `Vul \\(x = ${x0}\\) in de afgeleide in.`, write: [`f'(${x0}) ${afrond(val)}`] }),
  ];
  return { type: 'opt', name: 'Machtsregel', pts: 3, prompt: `De functie \\(f\\) wordt gegeven door \\(f(x) = ${ftex}\\). Bereken \\(f'(${x0})\\).`, steps,
    final: [{ label: "f'", answers: [val], dp: 2 }], verify: regelVerify(f, df, [x0, x0 + 0.5]) };
}

/* productregel: x^n · (ax + b), of x · √(x + r) */
function randProduct(lvl) {
  if (lvl > 1 && Math.random() < 0.5) { const s = pick([2, 3, 4]), x0 = pick([1, 2, 3, 4]); return { vorm: 'wortel', r: s * s - x0, x0 }; }
  return { vorm: 'veelterm', n: lvl === 1 ? 2 : pick([1, 2]), a: pick([2, 3, 4, -2]), b: pick([-1, 5, -3, 1]), x0: pick([1, 2, -1]) };
}
function buildProduct({ vorm, n, a, b, r, x0 }) {
  let ftex, ok, fout1, fout2, fout3, f, df, stukken;
  if (vorm === 'wortel') {
    const W = `\\sqrt{${poly([[1, 1], [r, 0]])}}`;
    ftex = `x \\cdot ${W}`; f = x => x * Math.sqrt(x + r); df = x => Math.sqrt(x + r) + x / (2 * Math.sqrt(x + r));
    ok = `1 \\cdot ${W} + x \\cdot \\dfrac{1}{2${W}}`; fout1 = `1 \\cdot \\dfrac{1}{2${W}}`; fout2 = `1 \\cdot ${W}`; fout3 = `1 \\cdot ${W} - x \\cdot \\dfrac{1}{2${W}}`;
    stukken = `f = x,\; f' = 1,\; g = ${W},\; g' = \\dfrac{1}{2${W}}`;
  } else {
    const g = poly([[a, 1], [b, 0]]), fx = n === 1 ? 'x' : 'x^{2}', dfx = n === 1 ? '1' : '2x';
    ftex = `${fx}(${g})`; f = x => x ** n * (a * x + b); df = x => n * x ** (n - 1) * (a * x + b) + x ** n * a;
    ok = `${n === 1 ? '1 \\cdot ' : '2x'}(${g}) + ${fx} \\cdot ${tnp(a)}`; fout1 = `${dfx} \\cdot ${tnp(a)}`; fout2 = `${n === 1 ? '1 \\cdot ' : '2x'}(${g})`; fout3 = `${n === 1 ? '1 \\cdot ' : '2x'}(${g}) - ${fx} \\cdot ${tnp(a)}`;
    stukken = `f = ${fx},\; f' = ${dfx},\; g = ${g},\; g' = ${tn(a)}`;
  }
  const val = df(x0);
  const steps = [
    regelStap('afg-product', 'Klopt. Er worden twee stukken met x met elkaar vermenigvuldigd.', vorm === 'wortel' ? { 'afg-ketting': 'De wortel vraagt straks ook om de kettingregel, maar eerst zie je x kéér een wortel. Daarom begin je met de productregel.' } : { 'afg-macht': 'Je kunt eerst de haakjes uitwerken en dan de machtsregel gebruiken. Dat mag, maar hier oefen je de productregel: x keer iets met x.' }),
    mc('Afgeleide', 'Wat is f′(x)?', [
      opt(M(`f'(x) = ${ok}`), true, 'Goed: f′ · g + f · g′. Eerst differentieer je het ene stuk, dan het andere.'),
      opt(M(`f'(x) = ${fout1}`), false, 'Je hebt de twee afgeleiden met elkaar vermenigvuldigd. De productregel is f′ · g + f · g′, niet f′ · g′.'),
      opt(M(`f'(x) = ${fout2}`), false, 'Dit is maar de helft. Na f′ · g komt er nog f · g′ bij.'),
      opt(M(`f'(x) = ${fout3}`), false, 'In de productregel staat een plus. Een min staat in de quotiëntregel.'),
    ], { hint: `Schrijf de stukken op: \\(${stukken}\\).`, th: ['afg-product'], write: [stukken, `f'(x) = ${ok}`] }),
    num('Invullen', `Bereken \\(f'(${x0})\\).${vraagAfronding(val)}`, [val], { dp: 2, hint: `Vul \\(x = ${x0}\\) in de afgeleide in.`, write: [`f'(${x0}) ${afrond(val)}`] }),
  ];
  return { type: 'opt', name: 'Productregel', pts: 4, prompt: `De functie \\(f\\) wordt gegeven door \\(f(x) = ${ftex}\\). Bereken \\(f'(${x0})\\).`, steps,
    final: [{ label: "f'", answers: [val], dp: 2 }], verify: regelVerify(f, df, [x0, x0 + 0.5]) };
}

/* quotiëntregel: (ax + b) / (x + c), of ax / (x² + c) */
function randQuotient(lvl) {
  if (lvl === 1 || Math.random() < 0.5) { let a, b, c; do { a = pick([2, 3, 4, 5]); b = pick([1, -1, 3, -2, 6]); c = pick([1, 2, 3, 4]); } while (a * c === b); return { vorm: 'lin', a, b, c, x0: pick([0, 1, 2]) }; }
  return { vorm: 'kwad', a: pick([10, 20, 40]), c: pick([4, 9, 16, 25]), x0: pick([1, 2, 3]) };
}
function buildQuotient({ vorm, a, b, c, x0 }) {
  let T, N, dT, dN, f, df, ok, fA, fB, fC;
  if (vorm === 'lin') {
    T = poly([[a, 1], [b, 0]]); N = poly([[1, 1], [c, 0]]); dT = tn(a); dN = '1';
    f = x => (a * x + b) / (x + c); df = x => (a * c - b) / (x + c) ** 2;
    ok = `\\dfrac{${a}(${N}) - (${T}) \\cdot 1}{(${N})^{2}}`; fA = `\\dfrac{${a}}{1}`; fB = `\\dfrac{(${T}) \\cdot 1 - ${a}(${N})}{(${N})^{2}}`; fC = `\\dfrac{${a}(${N}) - (${T}) \\cdot 1}{${N}}`;
  } else {
    T = `${a}x`; N = `x^{2} + ${c}`; dT = String(a); dN = '2x';
    f = x => a * x / (x * x + c); df = x => (a * c - a * x * x) / (x * x + c) ** 2;
    ok = `\\dfrac{${a}(${N}) - ${a}x \\cdot 2x}{(${N})^{2}}`; fA = `\\dfrac{${a}}{2x}`; fB = `\\dfrac{${a}x \\cdot 2x - ${a}(${N})}{(${N})^{2}}`; fC = `\\dfrac{${a}(${N}) - ${a}x \\cdot 2x}{${N}}`;
  }
  const val = df(x0), stukken = `t = ${T},\; t' = ${dT},\; n = ${N},\; n' = ${dN}`;
  const steps = [
    regelStap('opt-afgeleide', 'Klopt. Het is een breuk met x in de noemer.'),
    mc('Afgeleide', 'Wat is f′(x)?', [
      opt(M(`f'(x) = ${ok}`), true, 'Goed: t′ · n − t · n′ boven de streep, de noemer in het kwadraat eronder.'),
      opt(M(`f'(x) = ${fA}`), false, 'Je hebt teller en noemer los gedifferentieerd. Een breuk vraagt om de hele quotiëntregel.'),
      opt(M(`f'(x) = ${fB}`), false, 'De volgorde in de teller is omgedraaid. Het is t′ · n − t · n′: eerst de afgeleide van de teller.'),
      opt(M(`f'(x) = ${fC}`), false, 'De noemer moet in het kwadraat.'),
    ], { hint: `Schrijf de stukken op: \\(${stukken}\\). Quotiëntregel: \\(\\dfrac{t' \\cdot n - t \\cdot n'}{n^2}\\).`, th: ['opt-afgeleide'], write: [stukken, `f'(x) = ${ok}`] }),
    num('Invullen', `Bereken \\(f'(${x0})\\).${vraagAfronding(val)}`, [val], { dp: 2, hint: `Vul \\(x = ${x0}\\) in de afgeleide in.`, write: [`f'(${x0}) ${afrond(val)}`] }),
  ];
  return { type: 'opt', name: 'Quotiëntregel', pts: 4, prompt: `De functie \\(f\\) wordt gegeven door \\(f(x) = \\dfrac{${T}}{${N}}\\). Bereken \\(f'(${x0})\\).`, steps,
    final: [{ label: "f'", answers: [val], dp: 2 }], verify: regelVerify(f, df, [x0, x0 + 0.5]) };
}

/* kettingregel: a√(bx² + c), of k / (px + q) */
function randKetting(lvl) {
  if (lvl > 1 && Math.random() < 0.4) return { vorm: 'macht', k: pick([6, 12, 20]), p: pick([2, 3]), q: pick([1, 2, 5]), x0: pick([0, 1, 2]) };
  const b = pick([1, 2, 3, 4]), x0 = pick([1, 2]), s = pick([3, 4, 5, 6, 7].filter(s => s * s > b * x0 * x0));
  return { vorm: 'wortel', a: lvl === 1 ? 1 : pick([1, 2, 3]), b, c: s * s - b * x0 * x0, x0 };
}
function buildKetting({ vorm, a, b, c, k, p, q, x0 }) {
  let ftex, ok, fA, fB, fC, f, df, binnen;
  if (vorm === 'macht') {
    const L = poly([[p, 1], [q, 0]]);
    ftex = `\\dfrac{${k}}{${L}}`; f = x => k / (p * x + q); df = x => -k * p / (p * x + q) ** 2; binnen = `${k}(${L})^{-1},\; u = ${L},\; u' = ${p}`;
    ok = `-${k}(${L})^{-2} \\cdot ${p}`; fA = `-${k}(${L})^{-2}`; fB = `${k}(${L})^{-2} \\cdot ${p}`; fC = `-${k}(${L})^{0} \\cdot ${p}`;
  } else {
    const I = poly([[b, 2], [c, 0]]), co = a === 1 ? '' : `${a} \\cdot `;
    ftex = `${a === 1 ? '' : a}\\sqrt{${I}}`; f = x => a * Math.sqrt(b * x * x + c); df = x => a * b * x / Math.sqrt(b * x * x + c); binnen = `u = ${I},\; u' = ${2 * b}x`;
    ok = `${co}\\dfrac{${2 * b}x}{2\\sqrt{${I}}}`; fA = `${co}\\dfrac{1}{2\\sqrt{${I}}}`; fB = `${co}\\dfrac{${2 * b}x}{\\sqrt{${I}}}`; fC = `${co}\\dfrac{${2 * b}x}{2(${I})}`;
  }
  const val = df(x0);
  const steps = [
    regelStap('afg-ketting', vorm === 'macht' ? 'Klopt. Je kunt dit schrijven als een macht van iets met x: \\(' + `${k}(${poly([[p, 1], [q, 0]])})^{-1}` + '\\). Dan is het de kettingregel.' : 'Klopt. Onder de wortel staat meer dan alleen x.', vorm === 'macht' ? { 'opt-afgeleide': 'Met de quotiëntregel kan het ook (de teller is een getal, dus t′ = 0). Maar sneller is: schrijf het als macht en gebruik de kettingregel.' } : {}),
    mc('Afgeleide', 'Wat is f′(x)?', [
      opt(M(`f'(x) = ${ok}`), true, 'Goed: de afgeleide van de buitenkant, keer de afgeleide van de binnenkant.'),
      opt(M(`f'(x) = ${fA}`), false, 'Je bent de afgeleide van de binnenkant vergeten. Dat is precies de kettingregel.'),
      opt(M(`f'(x) = ${fB}`), false, vorm === 'macht' ? 'Let op het minteken: de macht \\(-1\\) komt naar voren.' : 'De 2 in de noemer is weg. \\((\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}\\).'),
      opt(M(`f'(x) = ${fC}`), false, vorm === 'macht' ? 'De macht moet één lager: van \\(-1\\) naar \\(-2\\), niet naar \\(0\\).' : 'In de noemer hoort de wortel te blijven staan.'),
    ], { hint: `Binnenkant: \\(${binnen}\\).`, th: ['afg-ketting'], write: [binnen, `f'(x) = ${ok}`] }),
    num('Invullen', `Bereken \\(f'(${x0})\\).${vraagAfronding(val)}`, [val], { dp: 2, hint: `Vul \\(x = ${x0}\\) in de afgeleide in.`, write: [`f'(${x0}) ${afrond(val)}`] }),
  ];
  return { type: 'opt', name: 'Kettingregel', pts: 4, prompt: `De functie \\(f\\) wordt gegeven door \\(f(x) = ${ftex}\\). Bereken \\(f'(${x0})\\).`, steps,
    final: [{ label: "f'", answers: [val], dp: 2 }], verify: regelVerify(f, df, [x0, x0 + 0.5]) };
}

/* e-machten: A − B·e^(−kt), a·t·e^(−kt) of a·e^(bt − ct²), in een context */
const E_CTX = [
  { wat: 'het aantal gebruikers van een nieuwe app (in duizenden)', N: 'N', t: 'maanden', per: 'duizend gebruikers per maand' },
  { wat: 'de temperatuur van een oven in °C', N: 'T', t: 'minuten', per: '°C per minuut' },
  { wat: 'de hoeveelheid medicijn in het bloed in mg', N: 'M', t: 'uren', per: 'mg per uur' },
];
function randEmacht(lvl) {
  const vorm = lvl === 1 ? pick(['grens', 'grens', 'product']) : pick(['grens', 'product', 'product', 'exponent']);
  const ci = vorm === 'product' ? 2 : vorm === 'exponent' ? 0 : pick([0, 1]);
  if (vorm === 'grens') { const A = pick([500, 800, 200]); return { vorm, A, B: A - pick([20, 50, 100]), k: pick([0.1, 0.2, 0.25, 0.5]), t0: pick([2, 4, 5]), ci }; }
  if (vorm === 'product') return { vorm, a: pick([3, 5, 12, 20]), k: pick([0.2, 0.25, 0.4, 0.5]), t0: pick([1, 2, 3]), ci };
  let b, c, t0; do { b = pick([1, 2]); c = pick([0.1, 0.25, 0.5]); t0 = pick([1, 2, 3]); } while (near(b - 2 * c * t0, 0));
  return { vorm, a: pick([2, 5, 10]), b, c, t0, ci };
}
const cfx = v => near(v, 1) ? '' : near(v, -1) ? '-' : td(v);
function buildEmacht({ vorm, A, B, k, a, b, c, t0, ci }) {
  const C = E_CTX[ci], N = C.N;
  let ftex, ok, fA, fB, fC, f, df, cue, over = {}, hint, uitw;
  if (vorm === 'grens') {
    const E = `e^{-${td(k)}t}`;
    ftex = `${A} - ${B}${E}`; f = t => A - B * Math.exp(-k * t); df = t => B * k * Math.exp(-k * t);
    ok = `${td(B * k)}${E}`; fA = `-${B}${E}`; fB = `-${td(B * k)}${E}`; fC = `-${B} \\cdot -${td(k)}t \\cdot e^{-${td(k)}t - 1}`;
    cue = 'Klopt. Er staat een getal keer een e-macht, dus alleen de e-regel.'; hint = `De ${A} valt weg. \\((${E})' = -${td(k)}${E}\\), en de ${B} blijft ervoor staan.`;
    uitw = [`${N}'(t) = -${B} \\cdot -${td(k)}${E} = ${td(B * k)}${E}`];
    over['afg-product'] = `${B} is een gewoon getal, geen stuk met t. Dan heb je de productregel niet nodig.`;
  } else if (vorm === 'product') {
    const E = `e^{-${td(k)}t}`;
    ftex = `${a}t \\cdot ${E}`; f = t => a * t * Math.exp(-k * t); df = t => a * (1 - k * t) * Math.exp(-k * t);
    ok = `(${a} - ${cfx(a * k)}t)${E}`; fA = `${cfx(-a * k)}${E}`; fB = `${a}${E}`; fC = `(${a} - ${a}t)${E}`;
    cue = 'Klopt. Er staat iets met t keer een e-macht. Eerst de productregel, en voor de e-macht daarin de e-regel.'; hint = `\\(f = ${a}t,\; f' = ${a},\; g = ${E},\; g' = -${td(k)}${E}\\). Haal daarna \\(${E}\\) buiten haakjes.`;
    uitw = [`${N}'(t) = ${a} \\cdot ${E} + ${a}t \\cdot -${td(k)}${E}`, `${N}'(t) = (${a} - ${cfx(a * k)}t)${E}`];
    over['afg-emacht'] = 'Die heb je straks ook nodig, maar eerst zie je t kéér een e-macht. Daarom begin je met de productregel.';
  } else {
    const X = `${b === 1 ? '' : b}t - ${td(c)}t^{2}`, E = `e^{${X}}`;
    ftex = `${a}${E}`; f = t => a * Math.exp(b * t - c * t * t); df = t => a * (b - 2 * c * t) * Math.exp(b * t - c * t * t);
    ok = `${a}(${b} - ${cfx(2 * c)}t)${E}`; fA = `${a}${E}`; fB = `${a}(${X})${E}`; fC = `${a}(${b} - ${td(c)}t)${E}`;
    cue = 'Klopt. Er staat een e-macht met een hele formule in de exponent. De e-macht blijft staan, keer de afgeleide van de exponent.'; hint = `De exponent is \\(${X}\\), met afgeleide \\(${b} - ${cfx(2 * c)}t\\).`;
    uitw = [`${N}'(t) = ${a} \\cdot ${E} \\cdot (${b} - ${cfx(2 * c)}t)`];
    over['afg-ketting'] = 'Eigenlijk is de e-regel een kettingregel. Bij een e-macht onthoud je het zo: de e-macht blijft staan, keer de afgeleide van de exponent.';
  }
  const val = df(t0);
  const steps = [
    regelStap('afg-emacht', cue, over),
    mc('Afgeleide', `Wat is \\(${N}'(t)\\)?`, [
      opt(M(`${N}'(t) = ${ok}`), true, 'Goed. De e-macht blijft staan, en de afgeleide van de exponent komt erbij.'),
      opt(M(`${N}'(t) = ${fA}`), false, vorm === 'grens' ? `Je bent de factor \\(-${td(k)}\\) uit de exponent vergeten.` : vorm === 'product' ? 'Je hebt de twee afgeleiden met elkaar vermenigvuldigd. De productregel is f′ · g + f · g′.' : 'Je bent de afgeleide van de exponent vergeten. Die komt er als factor bij.'),
      opt(M(`${N}'(t) = ${fB}`), false, vorm === 'grens' ? 'Let op de tekens: min keer min is plus. Een groeisnelheid van een stijgende grafiek is positief.' : vorm === 'product' ? 'Dit is maar de helft van de productregel: de term f · g′ ontbreekt.' : 'Je hebt de exponent zelf ervoor gezet. Het moet de afgeleide van de exponent zijn.'),
      opt(M(`${N}'(t) = ${fC}`), false, vorm === 'grens' ? 'Dit is de machtsregel. Die werkt niet voor e-machten: de e-macht blijft gewoon staan.' : vorm === 'product' ? `Je bent bij de e-macht de factor \\(-${td(k)}\\) vergeten.` : `De afgeleide van \\(-${td(c)}t^{2}\\) is \\(-${cfx(2 * c)}t\\): de 2 komt naar voren.`),
    ], { hint, th: ['afg-emacht'], write: uitw }),
    num('Invullen', `Bereken de snelheid op \\(t = ${t0}\\): hoeveel is \\(${N}'(${t0})\\)?${vraagAfronding(val)}`, [val], { dp: 2, hint: `Vul \\(t = ${t0}\\) in de afgeleide in. Een e-macht reken je uit met de \\(e^x\\)-knop.`, write: [`${N}'(${t0}) ${afrond(val)} \\text{ ${C.per}}`] }),
  ];
  return { type: 'opt', name: 'Differentiëren met e-machten', pts: vorm === 'grens' ? 3 : 4,
    prompt: `Voor ${C.wat} geldt \\(${N} = ${ftex}\\), met \\(t\\) in ${C.t}. Bereken met de afgeleide hoe snel \\(${N}\\) verandert op \\(t = ${t0}\\).`, steps,
    final: [{ label: `${N}'`, answers: [val], dp: 2 }], verify: regelVerify(f, df, [t0, t0 + 0.5]) };
}

ONDERDEEL['opt'] = maakOnderdeel({
  onderdeel: 'opt',
  home: { titel: 'Differentiëren en optimaliseren', tekst: 'Weet je niet waar je moet beginnen? Kies dan de groene knop. Je begint met wat het vaakst op het tentamen staat.' },
  gens: {
    oExtreem: { topic: 'opt-extreem', rand: randExtreem, build: buildExtreem, w: 3 },
    oVergelijking: { topic: 'opt-vergelijking', rand: randVergelijking, build: buildVergelijking, w: 2 },
    oFormule: { topic: 'opt-formule', rand: randFormule, build: buildFormule, w: 1 },
    oHelling: { topic: 'opt-helling', rand: randHelling, build: buildHelling, w: 1 },
    oExtreemT: toonAan({ topic: 'opt-extreem', rand: randExtreem, build: buildExtreem }, 0.8),
    oInvullen: { topic: 'opt-formule', rand: randInvullen, build: buildInvullen, w: 0.7 },
    oAfgeleide: { topic: 'opt-afgeleide', rand: randAfgeleide, build: buildAfgeleide, w: 1 },
    oMeetkunde: { topic: 'opt-meetkunde', rand: randMeetkunde, build: buildMeetkunde, w: 0.7 },
    rMacht: { topic: 'afg-macht', rand: randMacht, build: buildMacht, w: 0.5 },
    rProduct: { topic: 'afg-product', rand: randProduct, build: buildProduct, w: 0.5 },
    rQuotient: { topic: 'opt-afgeleide', rand: randQuotient, build: buildQuotient, w: 0.5 },
    rKetting: { topic: 'afg-ketting', rand: randKetting, build: buildKetting, w: 0.5 },
    rEmacht: { topic: 'afg-emacht', rand: randEmacht, build: buildEmacht, w: 0.8 },
  },
});
