// Controleert alle lessen (content/lessen.js) en de interactieve grafieken (assets/js/les.js).
// Draaien (in de map website): node tests/lessen.test.mjs
//
// Per vaardigheid: de les bestaat, begint met de intro en eindigt met 'klaar', heeft een voorbeeld en 'jouw beurt';
// 'jouw beurt' levert altijd een echte oefensom (elke keuzevraag precies één goed antwoord met uitleg, elk antwoord een
// getal); elk voorbeeld heeft regels; het idee is kort. Per grafiek-opdracht: de oplossing is te bereiken met de
// schuifjes (binnen het bereik, op de stapgrootte), de beginstand lost de opdracht nog niet op, en de grafiek en de tekst
// eronder tonen nergens NaN of undefined, ook niet bij honderden willekeurige standen.
import { readFileSync, readdirSync } from 'node:fs';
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
  document: { getElementById: () => stub(), documentElement: stub(), body: stub(), title: '' },
  Voortgang: { cursus: () => ({ prefs: {}, setPrefs() {} }), onChange() {} }, Account: { init() {} },
});
ctx.window = ctx;
const LESTEKSTEN = readdirSync(new URL('../content/wiskunde-a/lesteksten/', import.meta.url)).filter(f => f.endsWith('.js')).sort().map(f => `content/wiskunde-a/lesteksten/${f}`);
const BOUWERS = ['algebra', 'optimaliseren', 'kansrekening', 'normaal-en-toetsen', 'periodiek', 'groeimodellen'].map(x => `content/wiskunde-a/${x}.js`);
vm.runInContext(['content/gedeeld.js', 'content/wiskunde-a/vak.js', 'content/wiskunde-a/naslag.js', ...LESTEKSTEN, ...BOUWERS, 'content/lessen.js', 'assets/js/illustraties.js', 'assets/js/les.js'].map(lees).join('\n;\n')
  + ';this.VAK = VAK; this.maakLes = maakLes; this.lesBeurt = lesBeurt; this.LES_SPEEL = LES_SPEEL; this.ILLUSTRATIE = ILLUSTRATIE; this.REEKS = REEKS; this.LES_TEKST = LES_TEKST; this.lesSoort = lesSoort; this.diagnose = diagnose; this.ONDERDEEL = ONDERDEEL; this.checkAns = checkAns;', ctx);
const { VAK, maakLes, lesBeurt, LES_SPEEL, LES_WIDGET, ILLUSTRATIE, REEKS, LES_TEKST, lesSoort, diagnose, ONDERDEEL, checkAns } = ctx;

const fails = [];
let kaarten = 0, opdrachten = 0, standen = 0;
const slecht = s => /NaN|undefined|Infinity/.test(s);

// reeks van 5: elke som heeft een getal als antwoord, en geen enkele 'denkfout' valt samen met het goede antwoord
let reeksSommen = 0;
for (const [id, R] of Object.entries(REEKS)) for (let i = 0; i < 400; i++) {
  const S = R(); reeksSommen++;
  const tekst = S.vraag + S.hint + S.goed + (S.fouten || []).map(f => f.why).join(' ');
  if (!S.answers.length || !S.answers.every(Number.isFinite)) fails.push(`reeks ${id}: antwoord is geen getal`);
  if (slecht(tekst)) fails.push(`reeks ${id}: NaN/undefined in de tekst`);
  if (!checkAns(S.answers, S.answers.map(a => String(Math.round(a * 100) / 100).replace('.', ',')).join(' ; '), S.dp).ok) fails.push(`reeks ${id}: het eigen antwoord wordt afgekeurd (${S.answers})`);
  for (const f of S.fouten || []) if (Math.abs(f.waarde - S.answers[0]) <= 0.5 * 10 ** -S.dp) fails.push(`reeks ${id}: denkfout gelijk aan het antwoord`);
}
// denkfouten in oefensommen: de trainer mag een goed antwoord nooit als denkfout aanwijzen
let fouten = 0;
for (const C of Object.values(ONDERDEEL)) for (const key of Object.keys(C.gens)) for (let i = 0; i < 60; i++) {
  const P = C.makeProblem(key, null, null, 1 + (i % 3));
  for (const S of P.steps) for (const f of S.fouten || []) {
    fouten++;
    if (!Number.isFinite(f.waarde) || !f.why) fails.push(`${key}: denkfout zonder waarde of uitleg`);
    if (diagnose(S, S.answers.map(a => String(a).replace('.', ',')).join(' ; '))) fails.push(`${key}: goed antwoord wordt als denkfout gezien`);
  }
}

for (const id of Object.keys(VAK.vaardigheden)) {
  const les = maakLes(id), bad = m => fails.push(`${id}: ${m}`);
  if (!les) { bad('geen les'); continue; }
  const k = les.kaarten;
  kaarten += k.length;
  if (k.length < (LES_TEKST[id] && lesSoort(id) === 'handigheid' ? 4 : 5)) bad(`maar ${k.length} kaarten`);
  if (k[0].t !== 'intro') bad('begint niet met de intro');
  if (k[k.length - 1].t !== 'klaar') bad('eindigt niet met klaar');
  if (!k.some(x => x.t === 'voorbeeld')) bad('geen voorbeeld');
  if (!ILLUSTRATIE[id]) bad('geen plaatje');
  const idee = k.find(x => x.t === 'uitleg');
  const kortMetTekst = LES_TEKST[id] && lesSoort(id) === 'handigheid';
  if (!idee && !kortMetTekst) bad('geen idee'); else if (idee) if (idee.html.replace(/<[^>]+>/g, '').length > 700) bad(`idee te lang (${idee.html.replace(/<[^>]+>/g, '').length} tekens)`);
  if (!k.some(x => x.t === 'beurt')) bad('geen jouw beurt');
  for (let i = 0; i < 40; i++) {
    const B = lesBeurt(id);
    if (!B || !B.steps.length) { bad('jouw beurt geeft geen som'); break; }
    for (const S of B.steps) {
      if (S.kind === 'mc' && S.options.filter(o => o.ok).length !== 1) bad(`jouw beurt: keuzevraag met ${S.options.filter(o => o.ok).length} goede antwoorden`);
      if (S.kind === 'mc' && S.options.some(o => !o.why)) bad('jouw beurt: keuze zonder uitleg');
      if (S.kind === 'num' && !S.answers.every(Number.isFinite)) bad('jouw beurt: antwoord is geen getal');
      if (slecht(S.q + B.prompt)) bad('jouw beurt: NaN/undefined in de tekst');
    }
  }
  if (kortMetTekst && !(k[0].html)) bad('korte les zonder "zo werkt het"');
  if (LES_TEKST[id] && lesSoort(id) === 'begrip' && !k.some(x => x.t === 'vraag')) bad('begripsles zonder valkuilvraag');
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

// lesteksten (route Leren): elk onderwerp heeft een uitleggende intro, een aanpak en een valkuil; voorbeelduitleg past bij de regels
{
  const LT = vm.runInContext('typeof LESTEKST !== "undefined" ? LESTEKST : {}', ctx);
  const NS = vm.runInContext('NASLAG', ctx);
  const zonderTex = t => String(t).replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, '');
  for (const id of Object.keys(VAK.vaardigheden)) {
    const t = LT[id];
    if (!t) { fails.push(`${id}: geen lesteksten`); continue; }
    for (const veld of ['intro', 'stappen', 'valkuil']) if (!t[veld] || (Array.isArray(t[veld]) && !t[veld].length)) fails.push(`${id}: lesteksten mist ${veld}`);
    const vb = NS[id] && NS[id].voorbeelden && NS[id].voorbeelden[0];
    if (t.voorbeeldUitleg && vb && t.voorbeeldUitleg.length !== vb.regels.length) fails.push(`${id}: voorbeeldUitleg ${t.voorbeeldUitleg.length} zinnen, voorbeeld heeft ${vb.regels.length} regels`);
    for (const [veld, w] of Object.entries(t)) for (const tekst of [].concat(w)) {
      const n = re => (String(tekst).match(re) || []).length;
      if (n(/\\\(/g) !== n(/\\\)/g) || n(/\\\[/g) !== n(/\\\]/g)) fails.push(`${id}.${veld}: TeX-haakjes niet in paren`);
      const kaal = zonderTex(tekst).replace(/<[^>]+>/g, ' ').match(/(^|[\s(])[a-zA-Z]\s?[=<>]\s?[−-]?\d/);
      if (kaal) fails.push(`${id}.${veld}: wiskunde zonder TeX: "${kaal[0].trim()}"`);
    }
  }
}
if (fails.length) { console.log(`✗ ${fails.length} problemen:`); fails.slice(0, 40).forEach(f => console.log('  - ' + f)); process.exit(1); }
console.log(`✓ ${Object.keys(VAK.vaardigheden).length} lessen, ${kaarten} kaarten, ${metGrafiek} met een grafiek (${grafieken.size} soorten), ${opdrachten} opdrachten oplosbaar, ${standen} grafiekstanden zonder fouten; ${reeksSommen} reekssommen en ${fouten} denkfouten nagelopen.`);
