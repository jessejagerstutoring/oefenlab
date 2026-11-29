/*
 * Wiskunde A · Kansrekening en combinatoriek
 * Contexten zoals op het tentamen: dobbelstenen, spellen, trekken uit een zak,
 * een vaste kans per stuk (binomiaal) en de verwachte winst van een spel.
 */
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const binom = (n, p, k) => nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
const frac = (a, b) => { const g = gcd(a, b); return `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = gcd(a, b); return b / g === 1 ? `${a / g}` : `\\tfrac{${a / g}}{${b / g}}`; };

/* ---------- kansboom en minstens één ---------- */
function randBoom(lvl) {
  return { vorm: pick(lvl === 1 ? ['minstens', 'zonder'] : ['minstens', 'zonder', 'zonder3']), p: pick([0.05, 0.1, 0.15, 0.2, 0.25]), n: ri(2, lvl === 3 ? 6 : 4), r: ri(3, 6), g: ri(4, 8), c: ri(0, 2) };
}
function buildBoom({ vorm, p, n, r, g, c }) {
  if (vorm === 'minstens') {
    const ctx = [['peer', 'peren', 'rot'], ['lamp', 'lampen', 'kapot'], ['ei', 'eieren', 'gebroken']][c];
    const geen = Math.pow(1 - p, n), ans = 1 - geen;
    return {
      type: 'kans', pts: 4, prompt: `De kans dat een ${ctx[0]} ${ctx[2]} is, is ${nl(p)}. Je koopt ${n} ${ctx[1]}. Bereken de kans dat er minstens één ${ctx[2]} is. Rond af op 4 decimalen.`,
      steps: [
        mc('Aanpak', 'Wat is de handigste aanpak?', [
          opt('1 − P(geen enkele)', true, `Klopt. "Minstens één" heeft veel routes; "geen enkele" maar één.`),
          opt(`${n} · ${nl(p)}`, false, 'Kansen van verschillende stuks mag je niet zomaar optellen: dan kom je bij veel stuks boven 1 uit.'),
          opt(`${nl(p)}^${n}`, false, `Dat is de kans dat ze allemaal ${ctx[2]} zijn.`),
        ], { keepOrder: true, th: ['kans-boom'] }),
        num('P(geen)', `Bereken de kans dat geen enkele ${ctx[0]} ${ctx[2]} is. Rond af op 4 decimalen.`, [geen], { dp: 4, hint: `(1 − ${nl(p)})^${n}`, write: [`P(\\text{geen}) = ${td(1 - p)}^{${n}} \\approx ${dec(geen, 4).replace(',', '{,}')}`] }),
        num('Antwoord', 'Bereken nu de kans op minstens één. Rond af op 4 decimalen.', [ans], { dp: 4, write: [`P(\\text{minstens één}) = 1 - ${dec(geen, 4).replace(',', '{,}')} \\approx ${dec(ans, 4).replace(',', '{,}')}`] }),
      ],
      final: [{ label: 'P', answers: [ans], dp: 4 }],
      verify: () => { let s = 0; for (let k = 1; k <= n; k++) s += binom(n, p, k); return near(s, ans, 1e-9); },
    };
  }
  const N = r + g, k = vorm === 'zonder3' ? 3 : 2;
  const fac = Array.from({ length: k }, (_, i) => [r - i, N - i]), ans = fac.reduce((s, [a, b]) => s * a / b, 1);
  return {
    type: 'kans', pts: 4, prompt: `In een zak zitten ${r} rode en ${g} groene knikkers. Je pakt zonder terugleggen ${k} knikkers. Bereken de kans dat ze allemaal rood zijn. Rond af op 4 decimalen.`,
    steps: [
      num('Eerste knikker', 'Wat is de kans dat de eerste rood is? (Breuk mag.)', [r / N], { dp: 4, write: [`P(\\text{1e rood}) = ${fracTex(r, N)}`], th: ['kans-boom'] }),
      mc('Tweede knikker', 'De eerste was rood. Wat is de kans dat de tweede ook rood is?', [
        opt(M(fracTex(r - 1, N - 1)), true, `Klopt: er zitten nog ${r - 1} rode in, van de ${N - 1}.`),
        opt(M(fracTex(r, N)), false, 'Zonder terugleggen verandert de zak: er is één rode minder.'),
        opt(M(fracTex(r - 1, N)), false, `Er zitten ook in totaal minder knikkers in: ${N - 1}.`),
      ]),
      num('Kans', 'Vermenigvuldig langs de tak. Rond af op 4 decimalen.', [ans], { dp: 4, write: [`P = ${fac.map(([a, b]) => `\\tfrac{${a}}{${b}}`).join(' \\cdot ')} \\approx ${dec(ans, 4).replace(',', '{,}')}`] }),
    ],
    final: [{ label: 'P', answers: [ans], dp: 4 }],
    verify: () => near(nCr(r, k) / nCr(N, k), ans, 1e-12),
  };
}

/* ---------- kruistabel en voorwaardelijke kans ---------- */
function randKruis(lvl) {
  return { c: ri(0, 2), p: pick([0.01, 0.02, 0.04, 0.05, 0.1]), sens: pick([0.6, 0.7, 0.8, 0.9, 0.95]), fp: pick([0.01, 0.02, 0.05, 0.1]), vraag: lvl === 1 ? 'pos' : pick(['pos', 'pos', 'neg']) };
}
function buildKruis({ c, p, sens, fp, vraag }) {
  const N = 10000, X = [
    { mv: 'sporters', ev: 'een sporter', wel: 'gebruikt doping', welMv: 'gebruiken doping', welEv: 'doping gebruikt', niet: 'clean is', test: 'dopingtest', rest: 'overige sporters' },
    { mv: 'koeien', ev: 'een koe', wel: 'heeft de ziekte', welMv: 'hebben de ziekte', welEv: 'de ziekte heeft', niet: 'gezond is', test: 'bloedtest', rest: 'gezonde koeien' },
    { mv: 'koffers', ev: 'een koffer', wel: 'bevat iets verbodens', welMv: 'bevatten iets verbodens', welEv: 'iets verbodens bevat', niet: 'in orde is', test: 'scanner', rest: 'overige koffers' },
  ][c];
  const ziek = N * p, gezond = N - ziek, zp = ziek * sens, zn = ziek - zp, gp = gezond * fp, gn = gezond - gp;
  const pos = zp + gp, neg = zn + gn;
  const ans = vraag === 'pos' ? zp / pos : gn / neg;
  const pct = nl(p * 100, 1);
  const vraagTxt = vraag === 'pos' ? `de kans dat ${X.ev} met een positieve uitslag echt ${X.welEv}` : `de kans dat ${X.ev} met een negatieve uitslag echt ${X.niet}`;
  return {
    type: 'kruistabel', pts: 5,
    prompt: `Van alle ${X.mv} ${X.wel.split(' ')[0]} ${pct}% ${X.wel.split(' ').slice(1).join(' ')}. Een ${X.test} geeft bij ${nl(sens * 100, 0)}% van die ${X.mv} een positieve uitslag, maar ook bij ${nl(fp * 100, 0)}% van de ${X.rest} (vals positief). Bereken ${vraagTxt}. Rond af op 3 decimalen.`,
    steps: [
      mc('Aanpak', 'Hoe pak je dit het handigst aan?', [
        opt(`Kruistabel met aantallen, bijvoorbeeld van ${N.toLocaleString('nl-NL')} gevallen`, true, 'Klopt. Met aantallen zie je precies welke groep je moet delen door welke.'),
        opt(`De kans is gewoon ${nl(vraag === 'pos' ? sens : 1 - fp, 2)}`, false, `Dat is de kans op een ${vraag === 'pos' ? 'positieve' : 'negatieve'} uitslag als je de groep al kent. Hier is het andersom: je kent de uitslag.`),
        opt('Binomiale verdeling', false, 'Er wordt niet herhaald met een vaste kans en geteld. Het gaat om twee kenmerken tegelijk: een kruistabel.'),
      ], { keepOrder: true, th: ['kans-kruistabel'] }),
      num('Groep', `Neem ${N.toLocaleString('nl-NL')} ${X.mv}. Hoeveel daarvan ${X.welMv}?`, [ziek], { dp: 0, write: [`${nl(p * 100, 1)}\\% \\text{ van } ${N} = ${ziek}`] }),
      num('Positief én in de groep', `Hoeveel daarvan krijgen een positieve uitslag?`, [zp], { dp: 1, write: [`${ziek} \\cdot ${td(sens, 2)} = ${td(zp, 1)}`] }),
      num('Vals positief', `Hoeveel van de ${gezond.toLocaleString('nl-NL')} ${X.rest} krijgen toch een positieve uitslag?`, [gp], { dp: 1, write: [`${gezond} \\cdot ${td(fp, 2)} = ${td(gp, 1)}`] }),
      mc('Delen door', vraag === 'pos' ? 'Je weet dat de uitslag positief is. Door welk aantal deel je?' : 'Je weet dat de uitslag negatief is. Door welk aantal deel je?', [
        opt(vraag === 'pos' ? `Alle positieven: ${nl(pos, 1)}` : `Alle negatieven: ${nl(neg, 1)}`, true, 'Klopt. Je kijkt alleen nog naar de groep met deze uitslag.'),
        opt(`Alle ${N.toLocaleString('nl-NL')} ${X.mv}`, false, 'Dan reken je de kans op beide tegelijk uit. Je kent de uitslag al, dus je deelt door die groep.'),
        opt(vraag === 'pos' ? `Alle ${X.mv} die ${X.welMv.split(' ').slice(1).join(' ')} ${X.welMv.split(' ')[0]} (${nl(ziek, 0)})` : `Alle ${X.rest} (${nl(gezond, 0)})`, false, 'Dat is de groep die je níet kent. Je kent de uitslag, dus je deelt door het totaal van die uitslag.'),
      ]),
      num('Kans', 'Bereken de kans. Rond af op 3 decimalen.', [ans], { dp: 3, write: [vraag === 'pos' ? `P = \\dfrac{${td(zp, 1)}}{${td(zp, 1)} + ${td(gp, 1)}} \\approx ${td(ans, 3)}` : `P = \\dfrac{${td(gn, 1)}}{${td(zn, 1)} + ${td(gn, 1)}} \\approx ${td(ans, 3)}`] }),
    ],
    final: [{ label: 'P', answers: [ans], dp: 3 }],
    verify: () => near(ans, vraag === 'pos' ? p * sens / (p * sens + (1 - p) * fp) : (1 - p) * (1 - fp) / ((1 - p) * (1 - fp) + p * (1 - sens)), 1e-9),
  };
}

/* ---------- binomiale kans ----------
 * Teksten volgens STIJLGIDS.md hoofdstuk 8: de som in tentamentaal, de begeleiding in docententaal.
 * Elke context heeft eigen zinnen, zodat de som goed loopt; 'laag' = kleine kans per keer (geschikt voor hoogstens/minstens,
 * anders worden de antwoorden 0,0000). */
const BINOM_CTX = [
  { laag: false, p: () => 1 / 6, ptxt: '1/6', opzet: n => `Bij een bordspel gooi je ${n} keer met een gewone dobbelsteen.`, kans: p => `De kans op een zes is bij elke worp ${p}.`,
    X: 'het aantal keer dat je zes gooit', een: 'keer zes', vraag: k => `je precies ${k} keer zes gooit`, hoog: 'je hoogstens 1 keer zes gooit', min: 'je minstens 1 keer zes gooit' },
  { laag: false, p: () => pick([0.7, 0.8]), opzet: n => `Een tuinder zaait ${n} zaadjes van een nieuwe tomatensoort.`, kans: p => `De kans dat een zaadje kiemt, is ${p}.`,
    X: 'het aantal zaadjes dat kiemt', vraag: k => k === 1 ? 'precies 1 zaadje kiemt' : `precies ${k} zaadjes kiemen`, hoog: '', min: '' },
  { laag: false, p: () => pick([0.7, 0.8, 0.9]), opzet: n => `Een vakantiepark heeft voor het weekend ${n} bungalows verhuurd.`, kans: p => `De kans dat een huurder ook echt komt, is ${p}.`,
    X: 'het aantal huurders dat komt', vraag: k => k === 1 ? 'precies 1 huurder komt' : `precies ${k} huurders komen`, hoog: '', min: '' },
  { laag: true, p: () => pick([0.05, 0.1, 0.15, 0.2]), opzet: n => `Een fabriek verpakt lampjes in dozen van ${n}.`, kans: p => `De kans dat een lampje kapot is, is ${p}.`,
    X: 'het aantal kapotte lampjes in een doos', vraag: k => k === 1 ? 'er precies 1 lampje in een doos kapot is' : `er precies ${k} lampjes in een doos kapot zijn`, hoog: 'er hoogstens 1 lampje in een doos kapot is', min: 'er minstens 1 lampje in een doos kapot is' },
  { laag: true, p: () => 0.25, ptxt: '0,25', opzet: n => `Mila maakt een toets met ${n} meerkeuzevragen. Ze weet geen enkel antwoord en gokt bij elke vraag. Elke vraag heeft vier antwoorden, waarvan er één goed is.`, kans: () => '',
    X: 'het aantal vragen dat Mila goed heeft', vraag: k => `Mila precies ${k} ${k === 1 ? 'vraag' : 'vragen'} goed heeft`, hoog: 'Mila hoogstens 1 vraag goed heeft', min: 'Mila minstens 1 vraag goed heeft' },
];
function randBinom(lvl) {
  const vorm = pick(lvl === 1 ? ['precies'] : ['precies', 'precies', 'hoogstens', 'minstens']);
  const kies = BINOM_CTX.map((x, i) => i).filter(i => vorm === 'precies' || BINOM_CTX[i].laag);
  const c = pick(kies);
  return { vorm, n: ri(lvl === 1 ? 5 : 6, lvl === 3 ? 20 : 12), p: BINOM_CTX[c].p(), c };
}
function buildBinom({ vorm, n, p, c }) {
  const C = BINOM_CTX[c] || BINOM_CTX[0];
  const pp = c === 0 ? 1 / 6 : p, ptxt = C.ptxt || nl(pp), qtxt = c === 0 ? '5/6' : nl(1 - pp);
  const ptex = c === 0 ? '\\tfrac16' : td(pp), qtex = c === 0 ? '\\tfrac56' : td(1 - pp);
  const k = vorm === 'precies' ? Math.max(1, Math.min(n - 1, Math.round(n * pp) + pick([-1, 0, 1]))) : 1;
  const P = j => binom(n, pp, j), d4 = x => dec(x, 4).replace(',', '{,}');
  const ans = vorm === 'precies' ? P(k) : vorm === 'hoogstens' ? P(0) + P(1) : 1 - P(0);
  const vraag = vorm === 'precies' ? C.vraag(k) : vorm === 'hoogstens' ? C.hoog : C.min;
  const steps = [
    mc('Verdeling', `X is ${C.X}. Welke verdeling heeft X?`, [
      opt(`Binomiaal, met n = ${n} en p = ${ptxt}`, true, `Klopt. Je doet ${n} keer hetzelfde, met steeds dezelfde kans ${ptxt}, en je telt hoe vaak het lukt.`),
      opt(`Binomiaal, met n = ${ptxt} en p = ${n}`, false, 'Je hebt n en p omgedraaid. n is het aantal keer, dus een heel getal. p is de kans per keer, dus een getal tussen 0 en 1.'),
      opt('Normaal verdeeld', false, 'De normale verdeling gebruik je voor dingen die je meet, zoals lengte of gewicht. Hier tel je hoe vaak iets gebeurt. Welke verdeling telt?'),
    ], { th: ['kans-binom'], write: [`X \\sim \\text{Bin}(n = ${n}\\text{, } p = ${ptex})`] }),
  ];
  if (vorm === 'precies') {
    const zonder = Math.pow(pp, k) * Math.pow(1 - pp, n - k), om = nCr(n, k) * Math.pow(1 - pp, k) * Math.pow(pp, n - k);
    steps.push(num('Kans', `Bereken P(X = ${k}). Rond af op 4 decimalen.`, [ans], {
      dp: 4, intro: 'Nu de formule. Let goed op welke kans bij welk aantal hoort.',
      hint: `Vul in: (${n} boven ${k}) · ${ptxt}^${k} · ${qtxt}^${n - k}. Het getal "${n} boven ${k}" vind je op je rekenmachine met nCr.`,
      goed: k === 1 ? `Het stuk (${n} boven 1) = ${n} telt bij welke van de ${n} keer het ene succes valt.` : `Het stuk (${n} boven ${k}) telt op hoeveel manieren die ${k} keer succes over de ${n} keer verdeeld kunnen zijn.`,
      fouten: [
        { waarde: zonder, why: `Je bent (${n} boven ${k}) vergeten. Dan reken je maar één volgorde uit, terwijl ${k === 1 ? 'dat ene succes bij elke keer kan vallen' : `de ${k} keer succes op veel plekken kunnen vallen`}.` },
        { waarde: om, why: `Je hebt ${ptxt} en ${qtxt} omgedraaid. De kans op succes, ${ptxt}, hoort bij de ${k} keer succes.` },
      ],
      write: [`P(X = ${k}) = \\binom{${n}}{${k}} \\cdot (${ptex})^{${k}} \\cdot (${qtex})^{${n - k}} \\approx ${d4(ans)}`] }));
  } else if (vorm === 'hoogstens') {
    steps.push(
      mc('Hoogstens', '"Hoogstens 1" betekent:', [
        opt('0 of 1 keer', true, 'Klopt. Hoogstens 1 is 1 of minder, en 0 telt dus ook mee.'),
        opt('Precies 1 keer', false, 'Dan zou er "precies 1" staan. Hoogstens 1 betekent 1 of minder. Wat valt daar nog meer onder?'),
        opt('1 keer of vaker', false, 'Dat is "minstens 1". Hoogstens is juist de andere kant op: 1 of minder.'),
      ], { keepOrder: true, intro: 'Hier gaat het vaak mis, dus we kijken eerst goed naar het woord "hoogstens".', write: [`P(X \\le 1) = P(X = 0) + P(X = 1)`] }),
      num('P(X = 0)', 'Bereken eerst P(X = 0). Rond af op 4 decimalen.', [P(0)], { dp: 4, hint: `Nul keer succes betekent ${n} keer mislukt: ${qtxt}^${n}.`, goed: `Dat is de kans dat het alle ${n} keer misgaat.`, write: [`P(X = 0) = (${qtex})^{${n}} \\approx ${d4(P(0))}`] }),
      num('P(X ≤ 1)', 'Tel P(X = 1) erbij op. Rond af op 4 decimalen.', [ans], { dp: 4, hint: `P(X = 1) = ${n} · ${ptxt} · ${qtxt}^${n - 1}.`,
        goed: 'Je hebt de kansen op 0 en op 1 keer bij elkaar opgeteld.',
        fouten: [{ waarde: P(1), why: 'Dit is alleen P(X = 1). Bij hoogstens 1 hoort ook P(X = 0). Tel die er nog bij op.' }, { waarde: 1 - ans, why: 'Dit is juist de kans op 2 keer of meer. Hoogstens 1 is P(X = 0) + P(X = 1).' }],
        write: [`P(X \\le 1) \\approx ${d4(P(0))} + ${d4(P(1))} \\approx ${d4(ans)}`] }));
  } else {
    steps.push(
      mc('Minstens', 'Hoe bereken je "minstens 1" het snelst?', [
        opt('1 − P(X = 0)', true, 'Klopt. Het enige geval dat niet meetelt, is 0 keer. Dat haal je van 1 af.'),
        opt('P(X = 1)', false, 'Dat is precies 1 keer. Minstens 1 is ook 2, 3 of meer keer.'),
        opt(`P(X = 1) + P(X = 2) + … + P(X = ${n})`, false, `Dat klopt wel, maar dan reken je ${n} kansen uit. Het kan veel sneller: welk geval telt níet mee?`),
      ], { keepOrder: true, intro: 'Bij "minstens 1" is er een handige omweg.', write: [`P(X \\ge 1) = 1 - P(X = 0)`] }),
      num('Antwoord', 'Bereken P(X ≥ 1). Rond af op 4 decimalen.', [ans], { dp: 4, hint: `P(X = 0) = ${qtxt}^${n}. Trek dat af van 1.`,
        goed: 'Via de complementregel hoef je maar één kans uit te rekenen.',
        fouten: [{ waarde: P(0), why: 'Dit is P(X = 0): de kans dat het nooit lukt. Die moet je nog van 1 aftrekken.' }, { waarde: P(1), why: 'Dit is de kans op precies 1 keer. Minstens 1 is ook 2, 3 of meer keer.' }],
        write: [`P(X \\ge 1) = 1 - (${qtex})^{${n}} \\approx ${d4(ans)}`] }));
  }
  const prompt = `${C.opzet(n)} ${C.kans(ptxt)}`.trim() + ` Bereken de kans dat ${vraag}. Rond af op 4 decimalen.`;
  return { type: 'kans', pts: 4, prompt, steps, final: [{ label: 'P', answers: [ans], dp: 4 }],
    verify: () => { const pr = Array.from({ length: n + 1 }, (_, j) => P(j)); return near(pr.reduce((t, x) => t + x, 0), 1, 1e-9) && near(vorm === 'precies' ? pr[k] : vorm === 'hoogstens' ? pr[0] + pr[1] : pr.slice(1).reduce((t, x) => t + x, 0), ans, 1e-12) && ans > 0.00005; } };
}

/* ---------- kansverdeling en verwachte winst ---------- */
// inzet en prijzen passen bij elkaar: de verwachte uitbetaling ligt tussen de helft van de inzet en iets meer dan de inzet
function randVerwacht(lvl) { for (;;) { const inzet = pick([1, 2, 3, 4, 5]), A = pick([20, 25, 30, 50, 100]), B = pick([2, 3, 4, 5, 6]), uit = (A + 5 * B) / 36; if (uit >= inzet * 0.5 && uit <= inzet * 1.1) return { inzet, A, B, org: lvl >= 2 && Math.random() < 0.5 }; } }
function buildVerwacht({ inzet, A, B, org }) {
  // twee dobbelstenen: dubbel zes geeft A, een ander dubbel geeft B, de rest niets
  const pA = 1 / 36, pB = 5 / 36, p0 = 30 / 36, E = (A - inzet) * pA + (B - inzet) * pB - inzet * p0, ans = org ? -E : E;
  return {
    type: 'kans', pts: 5,
    prompt: `Bij een spel op een clubavond betaal je € ${inzet} en gooi je met twee dobbelstenen. Gooi je dubbel zes, dan krijg je € ${A}. Gooi je een ander dubbel, dan krijg je € ${B}. Anders krijg je niets. Bereken de verwachte winst per spel voor ${org ? 'de club' : 'de speler'}. Rond af op 2 decimalen.`,
    steps: [
      num('Dubbel zes', 'Wat is de kans op dubbel zes? (Breuk mag.)', [pA], { dp: 4, write: [`P(\\text{dubbel zes}) = \\tfrac{1}{36}`], th: ['kans-verwachting', 'kans-dobbel'] }),
      num('Ander dubbel', 'Wat is de kans op een ander dubbel?', [pB], { dp: 4, hint: 'Er zijn 6 dubbels; dubbel zes telt hier niet mee.', write: [`P(\\text{ander dubbel}) = \\tfrac{5}{36}`] }),
      mc('Winst', 'Wat is de winst van de speler bij dubbel zes?', [
        opt(`€ ${A - inzet}`, true, `Klopt: je krijgt ${A}, maar je had ${inzet} betaald.`),
        opt(`€ ${A}`, false, 'Je moet de inzet er nog vanaf halen.'),
        opt(`€ ${A + inzet}`, false, 'De inzet ben je kwijt: die gaat eraf, niet erbij.'),
      ], { write: [`W \\in \\{${A - inzet},\\; ${B - inzet},\\; -${inzet}\\}`] }),
      num('Verwachting', `Bereken de verwachte winst per spel voor ${org ? 'de club (het omgekeerde van de speler)' : 'de speler'}. Rond af op 2 decimalen.`, [ans], { dp: 2, hint: 'E(W) = som van winst · kans.', write: [`E(W_{\\text{speler}}) = ${A - inzet} \\cdot \\tfrac{1}{36} + ${B - inzet} \\cdot \\tfrac{5}{36} - ${inzet} \\cdot \\tfrac{30}{36} \\approx ${dec(E, 2).replace(',', '{,}')}`, ...(org ? [`E(W_{\\text{club}}) \\approx ${dec(-E, 2).replace(',', '{,}')}`] : [])] }),
    ],
    final: [{ label: 'E', answers: [ans], dp: 2 }],
    verify: () => { let s = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) s += (i === j ? (i === 6 ? A : B) : 0) - inzet; return near(org ? -s / 36 : s / 36, ans, 1e-12); },
  };
}

/* ---------- dobbelstenen ---------- */
function randDobbel(lvl) { return { vorm: pick(lvl === 1 ? ['som'] : ['som', 'minstens', 'gelijk']), s: ri(4, 11), m: ri(8, 11), d: pick([3, 4]) }; }
function buildDobbel({ vorm, s, m, d }) {
  let gunst = 0, tot = 36, vraag, uitleg;
  if (vorm === 'som') { for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) gunst++; vraag = `de som van de ogen precies ${s} is`; uitleg = `Tel de paren met som ${s}, en tel 2+5 en 5+2 als twee.`; }
  else if (vorm === 'minstens') { for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j >= m) gunst++; vraag = `de som van de ogen minstens ${m} is`; uitleg = `Tel alle paren met som ${m} of meer.`; }
  else { tot = Math.pow(6, d); gunst = 6; vraag = `alle ${d} dobbelstenen hetzelfde aantal ogen hebben`; uitleg = `Er zijn 6 mogelijkheden: allemaal 1, allemaal 2, …`; }
  const n = vorm === 'gelijk' ? d : 2, ans = gunst / tot;
  return {
    type: 'kans', pts: 3, prompt: `Je gooit met ${n} gewone dobbelstenen. Bereken de kans dat ${vraag}.`,
    steps: [
      num('Totaal', `Hoeveel uitkomsten zijn er in totaal met ${n} dobbelstenen?`, [tot], { hint: `6 keer 6${n > 2 ? ' keer 6…' : ''}`, write: [`\\text{totaal} = 6^{${n}} = ${tot}`], th: ['kans-dobbel'] }),
      num('Gunstig', 'Hoeveel daarvan zijn gunstig?', [gunst], { hint: uitleg, write: [`\\text{gunstig} = ${gunst}`], fig: n === 2 ? { soort: 'rooster', goed: () => false, onderschrift: 'Alle 36 uitkomsten, met in elk vakje de som van de ogen. Tel de vakjes die passen.' } : null }),
      num('Kans', 'Wat is de kans? (Breuk mag, of 4 decimalen.)', [ans], { dp: 4, write: [`P = \\dfrac{${gunst}}{${tot}} ${eqd(ans, 4)}`] }),
    ],
    final: [{ label: 'P', answers: [ans], dp: 4 }],
    verify: () => { let g = 0, t = 0; const rec = (k, arr) => { if (k === n) { t++; const sm = arr.reduce((a, b) => a + b, 0); if (vorm === 'som' ? sm === s : vorm === 'minstens' ? sm >= m : arr.every(x => x === arr[0])) g++; return; } for (let i = 1; i <= 6; i++) rec(k + 1, [...arr, i]); }; rec(0, []); return near(g / t, ans, 1e-12); },
  };
}

/* ---------- systematisch tellen ---------- */
function randTellen(lvl) { const vorm = pick(lvl === 1 ? ['volgorde', 'groep'] : ['volgorde', 'groep', 'serie']); return { vorm, n: vorm === 'groep' ? ri(18, 30) : ri(5, 10), k: ri(2, 4) }; } // een klas heeft 18 tot 30 leerlingen
function buildTellen({ vorm, n, k }) {
  let ans, prompt, telt, regel;
  if (vorm === 'volgorde') { ans = fact(k + 2); prompt = `Op hoeveel verschillende manieren kun je ${k + 2} verschillende boeken naast elkaar op een plank zetten?`; telt = true; regel = `${k + 2}! = ${Array.from({ length: k + 2 }, (_, i) => k + 2 - i).join(' \\cdot ')} = ${ans}`; }
  else if (vorm === 'groep') { ans = nCr(n, k); prompt = `Uit een klas van ${n} leerlingen kies je een groepje van ${k}. Hoeveel verschillende groepjes zijn er mogelijk?`; telt = false; regel = `\\binom{${n}}{${k}} = ${ans}`; }
  else { ans = nCr(n, k); prompt = `Je gooit ${n} keer met een munt. Op hoeveel manieren kun je precies ${k} keer kop gooien?`; telt = false; regel = `\\binom{${n}}{${k}} = ${ans}`; }
  return {
    type: 'kans', pts: 3, prompt,
    steps: [
      mc('Volgorde', vorm === 'serie' ? 'Je kiest welke worpen kop zijn. Telt de volgorde van het kiezen?' : 'Telt de volgorde?', [
        opt('Ja, de volgorde telt', telt, telt ? 'Klopt: een andere volgorde is een andere opstelling.' : vorm === 'serie' ? 'Je kiest een groepje van plekken: welke worpen kop zijn. De volgorde van kiezen telt niet.' : 'Een groepje is hetzelfde groepje, in welke volgorde je ook kiest.'),
        opt('Nee, de volgorde telt niet', !telt, !telt ? 'Klopt: dan gebruik je combinaties, nCr.' : 'Een andere volgorde van de boeken is een andere opstelling.'),
      ], { keepOrder: true, th: ['kans-tellen'] }),
      num('Aantal', 'Bereken het aantal.', [ans], { hint: telt ? 'Vermenigvuldig het aantal keuzes per plek.' : 'Gebruik nCr op je rekenmachine.', write: [regel] }),
    ],
    final: [{ label: 'aantal', answers: [ans], dp: 0 }],
    verify: () => (telt ? ans === [...Array(k + 2).keys()].reduce((s, i) => s * (i + 1), 1) : ans === nCr(n - 1, k - 1) + nCr(n - 1, k)),
  };
}

ONDERDEEL['kans'] = maakOnderdeel({
  onderdeel: 'kans',
  home: { titel: 'Kansrekening en combinatoriek', tekst: 'Weet je niet waar je moet beginnen? Kies dan de groene knop. Je begint met wat het vaakst op het tentamen staat.' },
  gens: {
    kBoom: { topic: 'kans-boom', rand: randBoom, build: buildBoom, w: 2.5 },
    kVerwacht: { topic: 'kans-verwachting', rand: randVerwacht, build: buildVerwacht, w: 2 },
    kBinom: { topic: 'kans-binom', rand: randBinom, build: buildBinom, w: 2 },
    kDobbel: { topic: 'kans-dobbel', rand: randDobbel, build: buildDobbel, w: 1 },
    kTellen: { topic: 'kans-tellen', rand: randTellen, build: buildTellen, w: 0.8 },
    kKruis: { topic: 'kans-kruistabel', rand: randKruis, build: buildKruis, w: 0.8 },
    kBinomT: toonAan({ topic: 'kans-binom', rand: randBinom, build: buildBinom }),
    kVerwachtT: toonAan({ topic: 'kans-verwachting', rand: randVerwacht, build: buildVerwacht }),
    kTellenT: toonAan({ topic: 'kans-tellen', rand: randTellen, build: buildTellen }, 0.3),
  },
});
