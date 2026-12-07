// Controle van de overgezette voorbeeldtentamens (content/wiskunde-a/tentamens/T<nr>.js):
// - het bestand laadt, elke deelvraag heeft tekst en uitwerking, en de punten tellen per opgave op tot de puntentabel;
// - de deelvragen en punten zijn gelijk aan het overzicht uit de inventarisatie (tentamens/index.js);
// - TeX-haakjes \( \) en \[ \] zijn in paren.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const dir = new URL('../content/wiskunde-a/tentamens/', import.meta.url);
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('index.js', dir), 'utf8'), ctx);
const INDEX = ctx.window.TENTAMENINDEX['wiskunde-a'];
const files = readdirSync(dir).filter(f => /^T\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
let fout = 0;
const meld = (t, m) => { fout++; console.error(`${t}: ${m}`); };
for (const f of files) {
  const key = f.replace('.js', ''), nr = +key.slice(1);
  vm.runInContext(readFileSync(new URL(f, dir), 'utf8'), ctx);
  const T = ctx.window.TENTAMENS[key];
  if (!T) { meld(key, 'laadt niet'); continue; }
  if (T.nr !== nr) meld(key, `nr ${T.nr} past niet bij de bestandsnaam`);
  if (!T.duur || !T.cijfer || !T.cijfer.deler) meld(key, 'duur of cijferformule ontbreekt');
  if (!T.opgaven[0].instructie) meld(key, 'opgave 1 heeft geen instructie (algebraïsch uitwerken)');
  for (const o of T.opgaven) {
    if (/uitwerken van opgaven|Tenzij anders vermeld/.test(o.intro || '')) meld(key, `opgave ${o.nr}: de algemene aanwijzing staat nog in de intro`);
    const som = o.deelvragen.reduce((s, d) => s + d.punten, 0);
    if (som !== T.puntentabel[o.nr]) meld(key, `opgave ${o.nr}: punten ${som}, puntentabel ${T.puntentabel[o.nr]}`);
    for (const d of o.deelvragen) {
      if (!d.tekst || !d.uitwerking) meld(key, `${o.nr}${d.deel}: tekst of uitwerking ontbreekt`);
      for (const veld of ['instructie', 'intro', 'voor', 'tekst', 'uitwerking']) {
        const s = veld === 'intro' || veld === 'instructie' ? (d === o.deelvragen[0] ? o[veld] || '' : '') : d[veld] || '';
        const n = (re) => (s.match(re) || []).length;
        if (n(/\\\(/g) !== n(/\\\)/g) || n(/\\\[/g) !== n(/\\\]/g)) meld(key, `${o.nr}${d.deel} ${veld}: TeX-haakjes niet in paren`);
      }
    }
  }
  const I = INDEX.find(t => t.nr === nr);
  const site = T.opgaven.flatMap(o => o.deelvragen.map(d => `${o.nr}${d.deel}:${d.punten}`)).join(' ');
  const inv = I ? I.deelvragen.map(d => `${d[0]}:${d[3]}`).join(' ') : '';
  if (site !== inv) meld(key, `deelvragen wijken af van de inventarisatie\n   site: ${site}\n   inv:  ${inv}`);
  if (I && !I.beschikbaar) meld(key, 'staat niet als beschikbaar in index.js: draai python3 analyse/bouw_tentamenindex.py');
}
// context.js: welke gegevens een losse vraag niet toont (analyse/bouw_context.mjs); alleen eerdere deelvragen met tekst
vm.runInContext(readFileSync(new URL('context.js', dir), 'utf8'), ctx);
const CX = ctx.window.TENTAMENCONTEXT || {};
for (const [k, r] of Object.entries(CX)) {
  const m = k.match(/^T(\d+)-(\d+)([a-z])$/), T = m && ctx.window.TENTAMENS[`T${m[1]}`];
  const o = T && T.opgaven.find(x => x.nr === +m[2]);
  if (!o || !o.deelvragen.some(d => d.deel === m[3])) { meld('context.js', `${k} bestaat niet`); continue; }
  for (const l of r.weg || []) {
    if (l === 'intro') { if (!o.intro) meld('context.js', `${k}: opgave heeft geen intro`); continue; }
    const d = o.deelvragen.find(x => x.deel === l); if (!d || l >= m[3] || !d.voor) meld('context.js', `${k}: deelvraag ${l} is geen eerdere deelvraag met tekst`);
  }
  for (const l of r.eerder || []) if ((r.weg || []).includes(l)) meld('context.js', `${k}: ${l} staat zowel bij eerder als bij weg`);
  for (const l of r.eerder || []) if (!o.deelvragen.some(x => x.deel === l) || l >= m[3]) meld('context.js', `${k}: eerder ${l} is geen eerdere deelvraag`);
}
if (fout) process.exit(1);
console.log(`tentamens: ${files.length} gecontroleerd (${files.join(', ').replace(/\.js/g, '')}); ${Object.values(CX).filter(r => r.weg).length} losse vragen met minder verhaal, ${Object.values(CX).filter(r => r.eerder).length} met eerdere deelvragen`);
