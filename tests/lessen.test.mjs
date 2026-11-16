// Controleert alle lessen (content/lessen.js) en de interactieve grafieken (assets/js/les.js).
// Draaien (in de map website): node tests/lessen.test.mjs
//
// Per vaardigheid: de les bestaat, begint met uitleg en eindigt met 'klaar'; elke controlevraag heeft precies één goed
// antwoord en uitleg bij elke optie; elk voorbeeld heeft regels. Per grafiek-opdracht: de oplossing is te bereiken met de
// schuifjes (binnen het bereik, op de stapgrootte), de beginstand lost de opdracht nog niet op, en de grafiek en de tekst
// eronder tonen nergens NaN of undefined, ook niet bij honderden willekeurige standen.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const lees = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
// een minimale pagina, zodat les.js kan laden zonder browser
const stub = () => new Proxy({ style: { setProperty() {} }, classList: { add() {}, remove() {} }, dataset: {} }, {
  get: (t, k) => (k in t ? t[k] : k === 'querySelectorAll' ? () => [] : k === 'querySelector' ? () => stub() : k === 'firstElementChild' ? stub() : undefined),
  set: (t, k, v) => { t[k] = v; return true; },
});
const ctx = vm.createContext({
  console, Math, setTimeout, URLSearchParams,
  location: { search: '' }, matchMedia: () => ({ matches: true }), addEventListener() {}, scrollTo() {},
  document: { getElementById: () => stub(), documentElement: stub(), title: '' },
  Voortgang: { cursus: () => ({ prefs: {}, setPrefs() {} }), onChange() {} }, Account: { init() {} },
});
ctx.window = ctx;
vm.runInContext(['content/gedeeld.js', 'content/wiskunde-a/vak.js', 'content/wiskunde-a/naslag.js', 'content/lessen.js', 'assets/js/les.js'].map(lees).join('\n;\n')
  + ';this.VAK = VAK; this.maakLes = maakLes; this.LES_SPEEL = LES_SPEEL;', ctx);
const { VAK, maakLes, LES_SPEEL, LES_WIDGET } = ctx;

const fails = [];
let kaarten = 0, opdrachten = 0, standen = 0;
const slecht = s => /NaN|undefined|Infinity/.test(s);

for (const id of Object.keys(VAK.vaardigheden)) {
  const les = maakLes(id), bad = m => fails.push(`${id}: ${m}`);
  if (!les) { bad('geen les'); continue; }
  const k = les.kaarten;
  kaarten += k.length;
  if (k.length < 5) bad(`maar ${k.length} kaarten`);
  if (k[0].t !== 'uitleg') bad('begint niet met uitleg');
  if (k[k.length - 1].t !== 'klaar') bad('eindigt niet met klaar');
  if (!k.some(x => x.t === 'vraag')) bad('geen controlevraag');
  if (!k.some(x => x.t === 'voorbeeld')) bad('geen voorbeeld');
  for (const c of k) {
    if (slecht(JSON.stringify(c, (key, v) => (typeof v === 'function' ? undefined : v)).replace(/"(check|doel)":/g, ''))) bad(`kaart ${c.t} bevat NaN/undefined`);
    if (c.t === 'vraag') {
      if (c.opties.length < 2) bad('vraag met minder dan 2 opties');
      if (c.opties.filter(o => o.ok).length !== 1) bad(`vraag met ${c.opties.filter(o => o.ok).length} goede antwoorden`);
      if (c.opties.some(o => !o.why)) bad('optie zonder uitleg');
      if (new Set(c.opties.map(o => o.h)).size !== c.opties.length) bad('dubbele opties');
    }
    if (c.t === 'voorbeeld' && !c.regels.length) bad('voorbeeld zonder regels');
    if (c.t === 'speel') {
      const W = LES_WIDGET[c.widget];
      if (!W) { bad(`onbekende grafiek ${c.widget}`); continue; }
      const probeer = (s, waar) => {
        standen++;
        let svg, txt;
        try { svg = W.teken(s); txt = W.lees(s); } catch (e) { return bad(`${c.widget} (${waar}) crasht: ${e.message}`); }
        if (slecht(svg) || slecht(txt)) bad(`${c.widget} (${waar}) toont NaN/undefined`);
      };
      probeer({ ...c.start }, 'begin');
      // willekeurige standen binnen de schuifjes
      for (let i = 0; i < 150; i++) {
        const s = { ...c.start };
        for (const sl of W.sliders(s)) {
          if (sl.opties) s[sl.key] = sl.opties[Math.floor(Math.random() * sl.opties.length)][0];
          else s[sl.key] = Number((sl.min + Math.round(Math.random() * (sl.max - sl.min) / sl.step) * sl.step).toFixed(6));
        }
        if (W.fix) W.fix(s);
        probeer(s, 'willekeurig');
      }
      if (c.doel) {
        opdrachten++;
        const sol = { ...c.start, ...c.doel.oplossing };
        if (!c.doel.check(sol)) bad(`${c.widget}: de oplossing klopt niet volgens de eigen controle`);
        if (c.doel.check({ ...c.start })) bad(`${c.widget}: de beginstand lost de opdracht al op`);
        for (const sl of W.sliders(sol)) {
          const v = sol[sl.key];
          if (sl.opties) { if (!sl.opties.some(([x]) => String(x) === String(v))) bad(`${c.widget}: ${sl.key} = ${v} staat niet tussen de keuzes`); continue; }
          if (v < sl.min - 1e-9 || v > sl.max + 1e-9) bad(`${c.widget}: ${sl.key} = ${v} ligt buiten het schuifje (${sl.min} t/m ${sl.max})`);
          const n = (v - sl.min) / sl.step;
          if (Math.abs(n - Math.round(n)) > 1e-6) bad(`${c.widget}: ${sl.key} = ${v} ligt niet op de stapgrootte ${sl.step}`);
        }
        probeer(sol, 'oplossing');
        for (const veld of ['tekst', 'hint', 'goed']) if (!c.doel[veld]) bad(`${c.widget}: opdracht zonder ${veld}`);
      }
    }
  }
}
const metGrafiek = Object.keys(VAK.vaardigheden).filter(id => LES_SPEEL[id]).length;
const grafieken = new Set(Object.values(LES_SPEEL).map(x => x.widget));
const ongebruikt = Object.keys(LES_WIDGET).filter(w => !grafieken.has(w));
if (ongebruikt.length) fails.push(`grafieken die in geen enkele les zitten: ${ongebruikt.join(', ')}`);

if (fails.length) { console.log(`✗ ${fails.length} problemen:`); fails.slice(0, 40).forEach(f => console.log('  - ' + f)); process.exit(1); }
console.log(`✓ ${Object.keys(VAK.vaardigheden).length} lessen, ${kaarten} kaarten, ${metGrafiek} met een grafiek (${grafieken.size} soorten), ${opdrachten} opdrachten oplosbaar, ${standen} grafiekstanden zonder fouten.`);
