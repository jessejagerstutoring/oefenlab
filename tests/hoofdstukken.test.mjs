// Elke vaardigheid staat precies één keer in een hoofdstuk (vak.js), zodat Leren en Oefenen per onderwerp compleet zijn.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../content/wiskunde-a/vak.js', import.meta.url), 'utf8') + ';window.VAK=VAK;', ctx);
const VAK = ctx.window.VAK;
const alle = Object.keys(VAK.vaardigheden);
const inH = VAK.hoofdstukken.flatMap(h => h.groepen.flatMap(g => g.ids));
const dubbel = inH.filter((id, i) => inH.indexOf(id) !== i);
const mist = alle.filter(id => !inH.includes(id));
const onbekend = inH.filter(id => !alle.includes(id));
if (dubbel.length || mist.length || onbekend.length) { console.error({ dubbel, mist, onbekend }); process.exit(1); }
console.log(`hoofdstukken: ${VAK.hoofdstukken.length}, onderwerpen: ${inH.length} (alle ${alle.length} precies één keer)`);
