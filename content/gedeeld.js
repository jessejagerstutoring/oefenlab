/*
 * Gedeelde bouwstenen voor alle inhoud: rekenhulpjes, het maken van stappen en het
 * controleren van antwoorden. Elk inhoudsbestand (opgave 1, groeimodellen, …) laadt dit eerst.
 */
/* ---------- rekenhulpjes ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
function asFrac(x) { for (let d = 1; d <= 24; d++) { const n = Math.round(x * d); if (near(n / d, x, 1e-9)) return [n, d]; } return null; }
const dec = (x, dp = 3) => { let s = x.toFixed(dp); if (/^-0\.?0*$/.test(s)) s = s.slice(1); return s.replace('.', ','); };
function tn(x, dp = 3) {
  const f = asFrac(x);
  if (!f) { let s = dec(x, dp); if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, ''); return s.replace(',', '{,}'); }
  const [n, d] = f;
  if (d === 1) return String(n);
  return (n < 0 ? '-' : '') + `\\tfrac{${Math.abs(n)}}{${d}}`;
}
const tnp = x => (x < 0 ? `(${tn(x)})` : tn(x));
const eqv = (x, dp = 3) => asFrac(x) ? `= ${tn(x)}` : `\\approx ${dec(x, dp).replace(',', '{,}')}`;
function plain(x, dp = 3) { const f = asFrac(x); if (!f) return dec(x, dp); return f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`; }
const uniqSort = arr => { const out = []; [...arr].sort((a, b) => a - b).forEach(v => { if (!out.some(o => near(o, v, 1e-7))) out.push(v); }); return out; };
const nice = x => !!asFrac(x);

function poly(terms, v = 'x') {
  const t = terms.filter(([c]) => !near(c, 0));
  if (!t.length) return '0';
  return t.map(([c, p], i) => {
    const neg = c < 0, a = Math.abs(c);
    const co = (near(a, 1) && p !== 0) ? '' : tn(a);
    const xs = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
    return (i === 0 ? (neg ? '-' : '') : (neg ? ' - ' : ' + ')) + co + xs;
  }).join('');
}
const mapTerms = m => Object.keys(m).map(Number).sort((a, b) => b - a).filter(p => !near(m[p], 0)).map(p => [m[p], p]);
const ptex = (m, v = 'x') => poly(mapTerms(m), v);
const deriv = m => { const d = {}; Object.keys(m).map(Number).forEach(p => { if (p > 0) d[p - 1] = (d[p - 1] || 0) + p * m[p]; }); return d; };
const evalP = (m, x) => Object.keys(m).reduce((s, p) => s + m[p] * Math.pow(x, Number(p)), 0);
const maxDeg = m => Math.max(...Object.keys(m).map(Number).filter(p => !near(m[p], 0)));
function combine(lhs, rhs) {
  const P = {};
  lhs.forEach(([c, p]) => P[p] = (P[p] || 0) + c);
  rhs.forEach(([c, p]) => P[p] = (P[p] || 0) - c);
  Object.keys(P).forEach(k => { if (near(P[k], 0)) delete P[k]; });
  return P;
}
const subP = (f, g) => { const P = { ...f }; Object.keys(g).forEach(k => P[k] = (P[k] || 0) - g[k]); Object.keys(P).forEach(k => { if (near(P[k], 0)) delete P[k]; }); return P; };
const scaleP = (P, s) => Object.fromEntries(Object.entries(P).map(([k, v]) => [k, v * s]));
const eqTex = (lhs, rhs) => `${poly(lhs)} = ${rhs.length ? poly(rhs) : '0'}`;
const pw = (n, v = 'x') => n === 1 ? v : `${v}^{${n}}`;
const coefDot = a => a === 1 ? '' : `${tn(a)} \\cdot `;
const coefX = v => near(v, 1) ? '' : near(v, -1) ? '-' : tn(v);
const sgnNum = c => (c < 0 ? ' - ' : ' + ') + tn(Math.abs(c));
function quad(a, b, c) {
  const D = b * b - 4 * a * c;
  if (D < -1e-9) return { D, roots: [] };
  if (near(D, 0, 1e-9)) return { D: 0, roots: [-b / (2 * a)] };
  const s = Math.sqrt(D);
  return { D, roots: uniqSort([(-b - s) / (2 * a), (-b + s) / (2 * a)]) };
}
function intNorm(arr) {
  let L = 1;
  arr.forEach(v => { const f = asFrac(v); if (f) L = L * f[1] / gcd(L, f[1]); });
  let r = arr.map(v => Math.round(v * L));
  const g = r.reduce((a, b) => gcd(a, b), 0) || 1;
  r = r.map(v => v / g);
  if (r[0] < 0) r = r.map(v => -v);
  return r;
}
function abcXLines(a, b, c, dp = 3, v = 'x') {
  const { D, roots } = quad(a, b, c);
  const L = [`D = ${tnp(b)}^2 - 4 \\cdot ${tnp(a)} \\cdot ${tnp(c)} = ${tn(D)}`];
  if (!roots.length) L.push(`D < 0 \\;\\Rightarrow\\; \\text{geen oplossingen}`);
  else if (roots.length === 1) L.push(`${v} = \\frac{${tn(-b)}}{${tn(2 * a)}} ${eqv(roots[0], dp)}`);
  else {
    const sD = asFrac(Math.sqrt(D)) ? tn(Math.sqrt(D)) : `\\sqrt{${tn(D)}}`;
    const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
    L.push(`${v} = \\frac{${tn(-b)} - ${sD}}{${tn(2 * a)}} ${eqv(r1, dp)}`);
    L.push(`\\vee\\; ${v} = \\frac{${tn(-b)} + ${sD}}{${tn(2 * a)}} ${eqv(r2, dp)}`);
  }
  return L;
}
const solsLine = (sols, dp = 3, v = 'x') => sols.length ? sols.map(r => `${v} ${eqv(r, dp)}`).join(' \\;\\vee\\; ') : `\\text{geen oplossingen}`;
const ptsTex = (xs, ys) => xs.map((x, i) => `(${tn(x)},\\, ${tn(ys[i])})`).join(' \\text{ en } ');
const lvlOf = l => (l === 1 || l === 3 ? l : 2);

/* ---------- stappen ---------- */
const M = s => `\\(${s}\\)`;
const opt = (h, ok, why) => ({ h, ok, why });
function mc(label, q, options, extra = {}) {
  const seen = new Set(), clean = [];
  options.filter(Boolean).forEach(o => { if (!seen.has(o.h)) { seen.add(o.h); clean.push(o); } });
  return { kind: 'mc', label, q, options: extra.keepOrder ? clean : shuffle(clean), write: [], th: [], ...extra };
}
const num = (label, q, answers, extra = {}) => ({ kind: 'num', label, q, answers, dp: 3, write: [], th: [], ...extra });

/* ---------- invoer controleren ---------- */
function parseNums(t) {
  t = t.replace(/[−–]/g, '-').replace(/∨/g, ';').toLowerCase();
  t = t.replace(/[a-z]+'?\s*(\([^)]*\))?\s*=/g, ' ').replace(/\b(en|of)\b/g, ';');
  const toks = t.split(/[;\s]+/).map(s => s.replace(/[.,]+$/, '')).filter(Boolean);
  const out = [];
  for (const tok of toks) {
    const pm = tok.startsWith('±'), s = pm ? tok.slice(1) : tok;
    let v;
    if (s.includes('/')) { const [a, b] = s.split('/').map(z => Number(z.replace(',', '.'))); v = a / b; }
    else v = Number(s.replace(',', '.'));
    if (!isFinite(v)) return null;
    out.push(v); if (pm) out.push(-v);
  }
  return out;
}
function checkAns(expected, txt, dp = 3) {
  const t = txt.trim().toLowerCase();
  const exps = uniqSort(expected);
  if (!t) return { ok: false, msg: 'Vul eerst een antwoord in.' };
  if (!exps.length) return /geen|∅/.test(t) ? { ok: true } : { ok: false, msg: 'Deze vergelijking heeft geen oplossing. Dan typ je "geen".' };
  if (/geen/.test(t)) return { ok: false, msg: 'Er zijn wel oplossingen. Kijk nog eens rustig naar je vergelijking.' };
  const vals = parseNums(t);
  if (!vals || !vals.length) return { ok: false, msg: 'We kunnen je antwoord nog niet goed lezen. Typ alleen getallen, met een puntkomma ertussen. Bijvoorbeeld: 0 ; 1/3 ; -2 of 1,683.' };
  const u = uniqSort(vals);
  if (u.length !== exps.length) return { ok: false, msg: `Je gaf ${u.length} ${u.length === 1 ? 'getal' : 'getallen'}, maar er ${exps.length === 1 ? 'hoort er maar 1 te zijn' : `horen er ${exps.length} te zijn`}. ${u.length < exps.length ? 'Mis je er nog een?' : 'Klopt er eentje niet?'}` };
  // goed: de exacte breuk, of netjes afgerond op het gevraagde aantal decimalen
  const tol = v => Math.max(asFrac(v) ? 0.0006 : 0, 0.5 * Math.pow(10, -dp) + 1e-9);
  const used = new Set();
  for (const e of exps) {
    const i = u.findIndex((v, j) => !used.has(j) && Math.abs(v - e) <= tol(e));
    if (i < 0) return { ok: false, msg: exps.length > 1 ? 'Het aantal klopt al, maar een van de getallen nog niet. Reken die nog eens na.' : 'Dit getal klopt nog niet. Reken het nog eens rustig na.' };
    used.add(i);
  }
  return { ok: true };
}
const ansText = (arr, dp = 3) => arr.length ? uniqSort(arr).map(v => plain(v, dp).replace(/^(-?\d+)\/(\d+)$/, '$1/$2')).join(' ; ') : 'geen';

const fmt = v => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');

/* ---------- een onderdeel bouwen uit de vaardighedenlijst (vak.js) ----------
 * Elk onderdeel (optimaliseren, groeimodellen, …) levert alleen generators aan.
 * Onderwerpen, kleuren en de uitleg bij "Hoe zat het?" komen uit VAK, zodat alles
 * op één plek staat en de uitleg overal hetzelfde is.
 */
function vakTheorie() {
  const T = {};
  Object.entries(VAK.vaardigheden).forEach(([id, v]) => {
    T[id] = [v.titel, `<p>${v.kort}</p><ol>${v.stappen.map(s => `<li>${s}</li>`).join('')}</ol><p><b>Let op:</b> ${v.valkuil}</p>`];
  });
  return T;
}
// Een getal als 37{,}5 is LaTeX en hoort binnen \( \). In gewone tekst (vraag, hint, uitleg) wordt het 37,5.
const TEKSTVELDEN = new Set(['prompt', 'q', 'hint', 'why', 'before', 'after']);
function zonderTexKomma(o, k) {
  if (typeof o === 'string') return TEKSTVELDEN.has(k) ? o.replace(/(\\\([\s\S]*?\\\))|\{,\}/g, (m, wiskunde) => wiskunde || ',') : o;
  if (Array.isArray(o)) return o.map(x => zonderTexKomma(x, k));
  if (Object.prototype.toString.call(o) === '[object Object]') { for (const key of Object.keys(o)) o[key] = zonderTexKomma(o[key], key); }
  return o;
}
// laatste afwerking van een som of deelvraag: grafiek vanaf 0 en geen LaTeX-code in gewone tekst
function afwerken(p) {
  if (p.plot && !p.plot.domain) p.plot.domain = [0, Infinity];
  ['prompt', 'steps', 'plot'].forEach(k => { if (p[k]) p[k] = zonderTexKomma(p[k], k); });
  return p;
}
/* Een tentamenopgave: één verhaal (intro, figuur) met deelvragen a, b, c, …
 * build(params) geeft { intro, figuur, delen: [{ pt, info?, infoFig?, topic, prompt, steps, final, pts, verify }] }. */
function maakOpgaven(opgaven) {
  const meta = {};
  Object.entries(opgaven).forEach(([k, O]) => {
    const b = O.build(O.rand(2));
    meta[k] = { titel: O.titel, soort: O.soort, vragen: b.delen.length, punten: b.delen.reduce((s, d) => s + d.pts, 0) };
  });
  const maak = (key, params, lvl) => {
    const O = opgaven[key], prm = params || O.rand(lvlOf(lvl));
    const b = O.build(JSON.parse(JSON.stringify(prm)));
    b.delen.forEach(d => { afwerken(d); d.params = null; d.src = null; if (d.info) d.info = zonderTexKomma(d.info, 'prompt'); });
    return { ...b, params: prm, titel: O.titel, soort: O.soort, intro: zonderTexKomma(b.intro, 'prompt') };
  };
  return { meta, maak };
}
/* Alle onderdelen van een vak melden zich hier aan (ONDERDEEL.kans = maakOnderdeel(...)); de pagina kiest er één,
 * of stelt er een oefententamen van samen. Zo kunnen alle inhoudsbestanden samen op één pagina staan. */
const ONDERDEEL = {};
const nCr = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
function maakOnderdeel({ onderdeel, gens, home, opgaven, theorie, plotSpec, plannen, antwoordTekst }) {
  // tentamenopgaven voor dit onderdeel staan in content/<vak>/tentamenopgaven.js
  if (!opgaven && typeof TENTAMENOPGAVEN !== 'undefined') opgaven = TENTAMENOPGAVEN[onderdeel] || null;
  const opg = opgaven ? maakOpgaven(opgaven) : { meta: {}, maak: null };
  const o = VAK.onderdelen.find(x => x.id === onderdeel);
  const topics = Object.entries(VAK.vaardigheden).filter(([id, v]) => v.onderdeel === onderdeel && Object.values(gens).some(g => g.topic === id))
    .map(([id, v]) => ({ id, title: v.titel, short: v.titel, blurb: v.kort, color: o.kleur, soft: o.zacht, sym: o.symbool }));
  return {
    id: `${VAK.id}-${onderdeel}`,
    vak: VAK.id,
    onderdeel,
    subject: VAK.titel,
    title: o.titel,
    color: o.kleur,
    home: home || null,
    topics,
    typeNames: {},
    gens,
    bank: [],
    missing: {},
    theory: { ...vakTheorie(), ...(theorie || {}) },
    plannen: plannen || null,
    makeProblem(key, params, src, lvl) {
      const G = gens[key];
      const prm = params || G.rand(lvlOf(lvl));
      const p = G.build(JSON.parse(JSON.stringify(prm)));
      p.params = prm; p.key = key; p.src = src || null; p.topic = G.topic;
      return afwerken(p);
    },
    opgaven: opg.meta,
    maakOpgave: opg.maak,
    checkAns, diagnose,
    ansText: antwoordTekst || ansDec,
    plotSpec: plotSpec || (() => null),
  };
}
/* Reeks van 5: korte sommen met één antwoord, voor handigheden (STIJLGIDS.md hoofdstuk 8).
 * REEKS[vaardigheid]() geeft { vraag, answers, dp, hint, goed, fouten?: [{ waarde, why }] }. */
const REEKS = {};

/* De kop van de feedback zegt al 'Klopt'; begint de uitleg daar ook mee, dan halen we dat weg. */
const zonderKlopt = t => String(t || '').replace(/^\s*(Klopt|Precies|Juist|Goed)\s*[.:!]\s*/, '').replace(/^./, c => c.toUpperCase());

/* Bekende denkfout herkennen bij een rekenstap. Een stap kan `fouten: [{ waarde, why }]` hebben: komt het antwoord van de
 * leerling (op de gevraagde afronding) overeen met zo'n waarde, dan geeft de trainer die uitleg in plaats van een
 * algemene zin. Geeft null als er niets herkend wordt. */
function diagnose(step, txt) {
  if (!step || !step.fouten || !step.fouten.length) return null;
  const vals = parseNums(String(txt).trim().toLowerCase());
  if (!vals || vals.length !== 1) return null;
  const tol = 0.5 * Math.pow(10, -(step.dp ?? 3)) + 1e-9;
  const f = step.fouten.find(x => Number.isFinite(x.waarde) && Math.abs(vals[0] - x.waarde) <= tol && !(step.answers || []).some(a => Math.abs(a - x.waarde) <= tol));
  return f ? f.why : null;
}
/* getallen netjes in een zin: 1234,5 en 1,25 */
const nl = (x, dp = 2) => { let s = dec(x, dp); if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, ''); return s; };
const mathAns = (x, dp) => `\\(${dec(x, dp).replace(',', '{,}')}\\)`;
/* decimale getallen in formules, zoals het tentamen ze schrijft (geen breuken als 5/4) */
function td(x, dp = 3) { let s = dec(x, dp); if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, ''); return s.replace(',', '{,}'); }
const eqd = (x, dp = 3) => (Math.abs(x - Number(dec(x, dp).replace(',', '.'))) < 1e-9 ? '= ' : '\\approx ') + td(x, dp);
const ansDec = (arr, dp = 3) => arr.length ? uniqSort(arr).map(v => nl(v, dp)).join(' ; ') : 'geen';

/* Een oefententamen: per onderdeel één tentamenopgave, in de volgorde van het tentamen (algebra eerst).
 * De vragen heten 1a, 1b, 2a, …; params is een lijst [onderdeel, opgave, getallen] zodat hetzelfde tentamen terug te halen is. */
function maakTentamen() {
  const ods = VAK.onderdelen.map(o => o.id).filter(id => ONDERDEEL[id] && ONDERDEEL[id].maakOpgave && Object.keys(ONDERDEEL[id].opgaven).length);
  const kies = () => ods.map(od => { const ks = Object.keys(ONDERDEEL[od].opgaven); return [od, ks[Math.floor(Math.random() * ks.length)], null]; });
  const maak = (key, params, lvl) => {
    const lijst = (params || kies()).map(([od, k, prm]) => ({ od, k, b: ONDERDEEL[od].maakOpgave(k, prm, lvl || 2) }));
    const opgaven = lijst.map(x => x.b), delen = [];
    opgaven.forEach((b, i) => b.delen.forEach(d => delen.push({ ...d, pt: `${i + 1}${d.pt}`, opgIdx: i })));
    return { titel: 'Oefententamen', soort: `${opgaven.length} opgaven`, intro: '', figuur: null, tentamen: true,
      opgaven, delen, params: lijst.map(x => [x.od, x.k, x.b.params]) };
  };
  const proef = maak('tentamen');
  const theorie = {};
  ods.forEach(od => Object.assign(theorie, ONDERDEEL[od].theory));
  return {
    id: `${VAK.id}-tentamen`, vak: VAK.id, onderdeel: 'tentamen', subject: VAK.titel, title: 'Oefententamen', color: '#1b1d2a',
    tentamen: true, home: null, topics: [], typeNames: {}, gens: {}, theory: theorie, plannen: null,
    opgaven: { tentamen: { titel: 'Oefententamen', soort: 'Heel tentamen', vragen: proef.delen.length, punten: proef.delen.reduce((s, d) => s + d.pts, 0) } },
    maakOpgave: maak,
    makeProblem: () => { throw new Error('Een oefententamen bestaat alleen uit tentamenopgaven'); },
    checkAns, diagnose, ansText: ansDec, plotSpec: () => null,
  };
}

/* "Toon aan"-variant van een bouwer: dezelfde som, maar de uitkomst staat al in de vraag, zoals de CCVX vaak vraagt
 * ("Toon aan dat de kans afgerond 0,2702 is"). De stappen blijven gelijk; de laatste stap laat zien waar je op uit moet komen. */
function toonAan(G, w = 0.4) {
  return {
    topic: G.topic, rand: G.rand, w,
    build(prm) {
      const p = G.build(prm), f = p.final[0], v = f.answers[0], dp = f.dp ?? 3;
      const waarde = Number.isInteger(v) && dp === 0 ? String(v) : nl(v, dp), af = Number.isInteger(v) ? '' : 'afgerond ';
      const zinnen = p.prompt.split(/(?<=[.?])\s+(?=[A-Z])/);
      let wat = null;
      const rest = zinnen.filter(z => {
        let m = z.match(/^Bereken (?:algebraïsch )?(.+?)\.$/);
        if (m) { wat = m[1]; return false; }
        m = z.match(/^Gebruik de afgeleide om (?:algebraïsch )?(.+?) te berekenen\.$/);
        if (m) { wat = m[1]; return false; }
        return !/^Rond af/.test(z);
      });
      p.prompt = wat ? `${rest.join(' ')} Toon met een berekening aan dat ${wat} ${af}gelijk is aan ${waarde}.`
        : `${rest.join(' ')} Toon met een berekening aan dat het antwoord ${af}${waarde} is.`;
      const laatste = [...p.steps].reverse().find(s => s.kind === 'num');
      if (laatste) laatste.q = `${laatste.q} Je moet uitkomen op ${waarde}.`;
      p.pts = Math.max(2, p.pts - 1);
      return p;
    },
  };
}
