// Dekkingsrapport (stap 8 van docs/methode.md): legt de vraagsoorten uit de inventarisatie naast de bouwers.
// Draaien (in de map website): node tests/dekking.test.mjs
//
// Voor elke vaardigheid kijken we welke vraagvormen (bereken, bereken algebraïsch, toon aan, leg uit, ...) de
// voorbeeldtentamens gebruiken, en welke vraagvormen de bouwers en tentamenopgaven echt maken. De vraagvorm van een
// oefensom herkennen we aan het werkwoord in de vraag, net zoals bij het labelen.
// Een combinatie die op het tentamen minstens twee keer voorkomt en geen oefensom heeft, is een gat.
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const lees = p => readFileSync(new URL('../content/' + p, import.meta.url), 'utf8');
const INV = new URL('../../analyse/wiskunde-a/inventarisatie.json', import.meta.url);
if (!existsSync(INV)) { console.log('Geen inventarisatie gevonden (analyse/ staat alleen in de privé-repo); dekking overgeslagen.'); process.exit(0); }
const ctx = vm.createContext({ console, Math });
vm.runInContext(['gedeeld.js', 'wiskunde-a/vak.js', 'wiskunde-a/examenanalyse.js', 'wiskunde-a/tentamenopgaven.js', 'wiskunde-a/algebra.js', 'wiskunde-a/optimaliseren.js',
  'wiskunde-a/kansrekening.js', 'wiskunde-a/normaal-en-toetsen.js', 'wiskunde-a/periodiek.js', 'wiskunde-a/groeimodellen.js', 'wiskunde-a/naslag.js'].map(lees).join('\n;\n')
  + ';this.O = ONDERDEEL; this.VAK = VAK; this.NASLAG = NASLAG;', ctx);
const { O, VAK, NASLAG } = ctx;

const vorm = t => {
  t = String(t).replace(/<[^>]+>/g, ' ');
  if (/\b(toon|laat (met een berekening )?zien|controleer met|toon (dit|algebraïsch) aan)\b/i.test(t) || /\btoon\b.*\baan\b/i.test(t)) return 'toon-aan';
  if (/\b(formuleer|stel (een|de) .*op)\b/i.test(t)) return 'stel-op';
  if (/\b(herleid|schrijf .* in de vorm|werk .* om)\b/i.test(t)) return 'herleid';
  if (/\b(leg uit|verklaar|motiveer|kun je|kunt u|hoger of lager|groter of kleiner|toe of af|onderzoek(en)? of|beredeneer|licht( (je|uw) antwoord(en)?)? toe|wat is de conclusie|wat is de uitkomst)\b/i.test(t)
    || /\b(of|welk|welke)\b[^.?]*\?\s*$/i.test(t.trim())) return /conclusie|uitkomst/i.test(t) ? 'bepaal' : 'leg-uit';
  if (/\b(algebraïsch|los .* op|exact)\b/i.test(t)) return 'bereken-algebraisch';
  if (/\b(bepaal|lees af|gebruik de figuur)\b/i.test(t)) return 'bepaal';
  if (/\b(noteer|geef|maak een kansverdeling|vul .* in)\b/i.test(t)) return 'geef';
  return 'bereken';
};
// zelfde vraagvorm in de praktijk: bereken en bereken-algebraisch oefen je met dezelfde sommen als de rekenmachine niet helpt;
// leg-uit en bepaal (conclusie trekken) ook. Een gat telt alleen als ook de verwante vorm ontbreekt.
const VERWANT = { 'bereken': ['bereken-algebraisch', 'bepaal'], 'bereken-algebraisch': ['bereken'], 'leg-uit': ['bepaal'], 'bepaal': ['leg-uit', 'bereken'], 'geef': ['bereken'], 'stel-op': ['geef'], 'herleid': ['bereken-algebraisch'] };

const heeft = {};
const zet = (topic, v) => { (heeft[topic] = heeft[topic] || new Set()).add(v); };
for (const C of Object.values(O)) {
  for (const [k, G] of Object.entries(C.gens)) for (const lvl of [1, 2, 3]) for (let i = 0; i < 60; i++) {
    const p = C.makeProblem(k, null, null, lvl); zet(G.topic, vorm(p.prompt));
  }
  for (const key of Object.keys(C.opgaven || {})) for (let i = 0; i < 40; i++) C.maakOpgave(key, null, 2).delen.forEach(d => zet(d.topic, vorm(d.prompt)));
}

const inv = JSON.parse(readFileSync(INV, 'utf8')).deelvragen;
const nodig = {};
inv.forEach(d => { const k = `${d.hoofdvaardigheid}|${d.vraagvorm}`; nodig[k] = (nodig[k] || 0) + 1; });

const gaten = [], gedekt = [];
for (const [k, n] of Object.entries(nodig).sort((a, b) => b[1] - a[1])) {
  const [vv, vf] = k.split('|'), h = heeft[vv] || new Set();
  if (h.has(vf)) gedekt.push(k);
  else if (n >= 2 && !(VERWANT[vf] || []).some(x => h.has(x))) gaten.push(`${vv} · ${vf} (${n}× op het tentamen; bouwers maken: ${[...h].join(', ') || 'niets'})`);
  else gedekt.push(k + ' (via verwante vorm)');
}
const zonderBouwer = Object.keys(VAK.vaardigheden).filter(v => !heeft[v]);
const zonderNaslag = Object.keys(VAK.vaardigheden).filter(v => !NASLAG[v]);
const zonderOpgaven = VAK.onderdelen.filter(o => !O[o.id] || !Object.keys(O[o.id].opgaven || {}).length).map(o => o.id);

console.log(`Vraagsoorten (vaardigheid · vraagvorm) in de inventarisatie: ${Object.keys(nodig).length}; gedekt: ${gedekt.length}`);
console.log(`Vaardigheden zonder bouwer: ${zonderBouwer.join(', ') || 'geen'}`);
console.log(`Vaardigheden zonder naslag: ${zonderNaslag.join(', ') || 'geen'}`);
console.log(`Onderdelen zonder tentamenopgave: ${zonderOpgaven.join(', ') || 'geen'}`);
if (gaten.length) { console.log(`\n${gaten.length} gaten (minstens 2× op het tentamen, geen passende oefensom):`); gaten.forEach(g => console.log('  - ' + g)); }
const ok = !zonderBouwer.length && !zonderNaslag.length && !zonderOpgaven.length && !gaten.length;
console.log(ok ? '\n✓ Alles uit de inventarisatie heeft een passende oefensom.' : '\n✗ Nog niet alles gedekt.');
process.exit(ok ? 0 : 1);
