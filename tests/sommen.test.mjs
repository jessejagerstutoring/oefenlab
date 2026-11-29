// Controle van de oefensommen (Extra oefenen, met en zonder hulp).
// Draaien (in de map website): node tests/sommen.test.mjs [aantal per bouwer en niveau, standaard 300]
//
// Elke bouwer maakt bij elk niveau een paar honderd sommen met willekeurige getallen. Per som controleren we:
// - geen NaN, undefined, Infinity of [object …] in de vraag, de stappen, de uitleg of de antwoorden;
// - iets om te beantwoorden bij Zonder hulp (eindantwoord, conclusie of zelf nakijken), met eindige getallen van een redelijke grootte;
// - het juiste antwoord, zoals de site het laat zien, wordt ook goed gerekend (bij elke stap en bij het eindantwoord);
// - bij meerkeuze: precies één goed antwoord en geen dubbele keuzes.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const N = +process.argv[2] || 300;
const lees = p => readFileSync(new URL('../content/' + p, import.meta.url), 'utf8');
const ctx = vm.createContext({ console, Math });
vm.runInContext(['gedeeld.js', 'wiskunde-a/vak.js', 'wiskunde-a/examenanalyse.js', 'wiskunde-a/tentamenopgaven.js', 'wiskunde-a/algebra.js', 'wiskunde-a/optimaliseren.js',
  'wiskunde-a/kansrekening.js', 'wiskunde-a/normaal-en-toetsen.js', 'wiskunde-a/periodiek.js', 'wiskunde-a/groeimodellen.js'].map(lees).join('\n;\n')
  + ';this.O = ONDERDEEL; this.VAK = VAK;', ctx);
const { O, VAK } = ctx;

const fouten = new Map();
const meld = (k, m) => { const l = fouten.get(k) || []; if (l.length < 3 && !l.includes(m)) l.push(m); fouten.set(k, l); };
const RAAR = /NaN|undefined|Infinity|\[object|null\b/;
const tekst = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(tekst) : v && typeof v === 'object' ? Object.values(v).flatMap(tekst) : [];
const getal = a => typeof a === 'number' ? a : a && typeof a === 'object' && 'v' in a ? a.v : NaN;

let sommen = 0;
const dekking = {};
for (const [od, C] of Object.entries(O)) {
  for (const [k, G] of Object.entries(C.gens)) for (const lvl of [1, 2, 3]) for (let i = 0; i < N; i++) {
    const naam = `${od}/${k} (niveau ${lvl})`;
    let p;
    try { p = C.makeProblem(k, null, null, lvl); } catch (e) { meld(naam, `fout bij maken: ${e.message}`); continue; }
    sommen++; dekking[G.topic] = (dekking[G.topic] || 0) + 1;
    const vel = { prompt: p.prompt, steps: p.steps.map(s => ({ q: s.q, intro: s.intro, hint: s.hint, explain: s.explain, goed: s.goed, write: s.write, options: s.options })), final: p.final };
    for (const t of tekst(vel)) if (RAAR.test(t.replace(/\\(?:not|null)\b/g, ''))) { meld(naam, `rare tekst: …${t.slice(Math.max(0, t.search(RAAR) - 40), t.search(RAAR) + 20)}…`); break; }
    // formules netjes: geen '+ -3' en geen '-1t^3' of '+ 1x' in de vraag
    const pf = p.prompt.match(/\\\((.*?)\\\)/g) || [];
    if (pf.some(f => /\+\s*-\s*\d|(^|[^\d.,{}])1\s?[a-z]\^/.test(f))) meld(naam, `formule niet netjes: ${pf.find(f => /\+\s*-\s*\d|(^|[^\d.,{}])1\s?[a-z]\^/.test(f))}`);
    // zonder hulp (zie trainer.js): eindantwoord invullen, de conclusie kiezen (laatste stap meerkeuze) of zelf nakijken (toon aan)
    const zelfNakijken = /\b(toon\b[^.]*\baan|laat (met een berekening )?zien|formuleer)\b/i.test(p.prompt.replace(/<[^>]+>/g, ' '));
    const laatsteKeuze = p.steps.length && p.steps[p.steps.length - 1].kind === 'mc';
    if (!zelfNakijken && !laatsteKeuze && !(p.final && p.final.length)) meld(naam, 'niets om in te vullen bij Zonder hulp');
    for (const f of p.final || []) {
      if (!f.answers || !f.answers.length) { meld(naam, `eindantwoord ${f.label}: leeg`); continue; }
      for (const a of f.answers) { const x = getal(a); if (!Number.isFinite(x) || Math.abs(x) > 1e8) meld(naam, `eindantwoord ${f.label}: ${JSON.stringify(a)}`); }
      const goed = C.ansText(f.answers, f.dp || 3).replace(/\\\(|\\\)/g, '');
      if (!C.checkAns(f.answers, goed, f.dp || 3).ok) meld(naam, `eindantwoord ${f.label}: "${goed}" wordt fout gerekend`);
    }
    p.steps.forEach((s, j) => {
      if (s.kind === 'mc') {
        const ok = s.options.filter(o => o.ok).length, hs = s.options.map(o => o.h);
        if (ok !== 1) meld(naam, `stap ${j + 1}: ${ok} goede keuzes`);
        if (new Set(hs).size !== hs.length) meld(naam, `stap ${j + 1}: dubbele keuze (${hs.find((h, q) => hs.indexOf(h) !== q)})`);
      } else if (s.answers) {
        const goed = C.ansText(s.answers, s.dp).replace(/\\\(|\\\)/g, '');
        if (!C.checkAns(s.answers, goed, s.dp).ok) meld(naam, `stap ${j + 1}: "${goed}" wordt fout gerekend`);
      }
    });
  }
}
const zonder = Object.keys(VAK.vaardigheden).filter(v => !dekking[v]);
if (zonder.length) meld('dekking', `onderwerpen zonder oefensommen: ${zonder.join(', ')}`);
for (const [k, l] of fouten) console.log(`✗ ${k}\n   ${l.join('\n   ')}`);
if (fouten.size) { console.log(`\n${fouten.size} bouwers met problemen (${sommen} sommen gemaakt)`); process.exit(1); }
console.log(`sommen: ${sommen} sommen gemaakt voor ${Object.keys(dekking).length} onderwerpen, geen problemen`);
