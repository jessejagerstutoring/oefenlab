/*
 * Lessen: korte, interactieve uitleg per vaardigheid, vóór het oefenen (in de stijl van Brilliant).
 *
 * Een les is een reeks kaarten die de leerling één voor één doorloopt:
 *   uitleg     { t: 'uitleg', titel, html }
 *   speel      { t: 'speel', widget, start, doel? }    interactieve grafiek met schuifjes; doel = opdracht met controle
 *   vraag      { t: 'vraag', q, opties: [{ h, ok, why }] }   korte controlevraag, direct feedback
 *   voorbeeld  { t: 'voorbeeld', vraag, regels: [tex] }      voorgerekend, regel voor regel te openen
 *   klaar      { t: 'klaar' }                                  door naar de oefensommen
 *
 * maakLes(id) bouwt de les uit vak.js (kort, herken, stappen, valkuil) en naslag.js (idee, voorbeelden), plus een widget
 * en een opdracht uit LES_SPEEL. Dit bestand is puur (geen DOM), zodat tests/lessen.test.mjs alles kan nalopen.
 * De widgets zelf (tekenen en schuifjes) staan in assets/js/les.js; elke widget heeft daar dezelfde naam.
 */

/* Per vaardigheid: welke interactieve grafiek, met welke beginstand en welke opdracht.
 * Een doel heeft: tekst (de opdracht), check(s) (klopt de stand?), oplossing (een stand die klopt, voor de tests),
 * hint (als het na een poging nog niet klopt) en goed (wat je ziet als het klopt). */
const LES_SPEEL = {
  veelterm: { widget: 'parabool', start: { a: 1, b: -2, c: -3 }, doel: {
    tekst: 'Stel de schuifjes zo in dat de parabool de x-as precies één keer raakt.',
    check: s => Math.abs(s.b * s.b - 4 * s.a * s.c) < 1e-9, oplossing: { a: 1, b: 2, c: 1 },
    hint: 'Precies één snijpunt met de x-as betekent dat de discriminant D = b² − 4ac gelijk is aan 0.',
    goed: 'Precies: D = 0. Dan heeft de vergelijking ax² + bx + c = 0 maar één oplossing.' } },
  lijnen: { widget: 'lijn', start: { a: -1, b: 2 }, doel: {
    tekst: 'Maak een lijn die evenwijdig loopt aan de gestippelde lijn y = 2x + 1 en door het punt (0, −3) gaat.',
    check: s => s.a === 2 && s.b === -3, oplossing: { a: 2, b: -3 },
    hint: 'Evenwijdig: dezelfde richtingscoëfficiënt a. Door (0, −3): dat is het snijpunt met de y-as, dus b.',
    goed: 'Klopt: rc 2 (evenwijdig) en b = −3 (door (0, −3)).' } },
  afgeleide: { widget: 'raaklijn', start: { x: 1 }, doel: {
    tekst: 'Schuif het punt over de grafiek naar een plek waar de raaklijn horizontaal loopt (rechts van de oorsprong).',
    check: s => Math.abs(s.x - 4) < 0.15, oplossing: { x: 4 },
    hint: 'Horizontaal betekent helling 0. Kijk naar het getal f′(x) onder de grafiek.',
    goed: 'Daar is f′(x) = 0: de raaklijn is horizontaal en de grafiek heeft een top.' } },
  'opt-extreem': { widget: 'raaklijn', start: { x: 1 }, doel: {
    tekst: 'Zoek de x waarbij f(x) maximaal is. Let op de helling.',
    check: s => Math.abs(s.x - 4) < 0.15, oplossing: { x: 4 },
    hint: 'In de top is de helling precies 0: links stijgt de grafiek, rechts daalt hij.',
    goed: 'In het maximum is f′(x) = 0. Daarom los je op het tentamen f′(x) = 0 op.' } },
  'opt-helling': { widget: 'raaklijn', start: { x: 5 }, doel: {
    tekst: 'Zoek een plek waar de grafiek stijgt met een helling van ongeveer 3.',
    check: s => Math.abs((-(s.x * s.x) + 4 * s.x) - 3) < 0.3, oplossing: { x: 1 },
    hint: 'De helling is f′(x). Positief: stijgend. Schuif tot er ongeveer 3 staat.',
    goed: 'f′(x) ≈ 3: daar neemt f toe met ongeveer 3 per eenheid.' } },
  'opt-afgeleide': { widget: 'raaklijn', start: { x: 2 } },
  'groei-snelheid': { widget: 'raaklijn', start: { x: 2 } },
  rijen: { widget: 'rij', start: { soort: 'meet', u1: 2, v: 3, n: 5 }, doel: {
    tekst: 'Maak een meetkundige rij die begint bij 1 en waarvan de eerste 5 termen samen 31 zijn.',
    check: s => s.soort === 'meet' && s.u1 === 1 && s.n === 5 && s.v === 2, oplossing: { soort: 'meet', u1: 1, v: 2, n: 5 },
    hint: 'Meetkundig: elke term keer r. 1 + r + r² + r³ + r⁴ = 31. Probeer kleine waarden voor r.',
    goed: '1 + 2 + 4 + 8 + 16 = 31. Met de somformule: 1 · (2⁵ − 1)/(2 − 1) = 31.' } },
  'groei-rij': { widget: 'rij', start: { soort: 'reken', u1: 3, v: 4, n: 6 } },
  expo: { widget: 'groei', start: { b: 2, g: 1.5 }, doel: {
    tekst: 'Stel de groeifactor zo in dat de grafiek op t = 4 precies op 32 uitkomt (begin 2).',
    check: s => s.b === 2 && Math.abs(s.b * s.g ** 4 - 32) < 0.5, oplossing: { b: 2, g: 2 },
    hint: '2 · g⁴ = 32, dus g⁴ = 16. Welke g geeft tot de vierde 16?',
    goed: '2 · 2⁴ = 32. Op het tentamen los je zo\'n vergelijking op met machten of de log.' } },
  'groei-factor': { widget: 'groei', start: { b: 100, g: 1.05 }, doel: {
    tekst: 'Laat de hoeveelheid groeien met 20% per stap.',
    check: s => Math.abs(s.g - 1.2) < 1e-9, oplossing: { b: 100, g: 1.2 },
    hint: 'Een groei van p% betekent een groeifactor van 1 + p/100.',
    goed: 'Groeifactor 1,2: elke stap keer 1,2, dus 20% erbij.' } },
  'groei-verdubbel': { widget: 'groei', start: { b: 10, g: 1.1 }, doel: {
    tekst: 'Stel de groeifactor zo in dat de hoeveelheid in ongeveer 5 stappen verdubbelt.',
    check: s => Math.abs(Math.log(2) / Math.log(s.g) - 5) < 0.3, oplossing: { b: 10, g: 1.15 },
    hint: 'De verdubbelingstijd is log(2) / log(g). Die staat onder de grafiek.',
    goed: 'g⁵ ≈ 2: na 5 stappen is het verdubbeld, waar je ook begint.' } },
  'groei-tijdstip': { widget: 'groei', start: { b: 50, g: 1.2 }, doel: {
    tekst: 'Begin bij 50. Stel g zo in dat de grafiek op t = 6 boven de 200 uitkomt, maar niet boven de 250.',
    check: s => s.b === 50 && s.b * s.g ** 6 > 200 && s.b * s.g ** 6 <= 250, oplossing: { b: 50, g: 1.3 },
    hint: '50 · g⁶ moet tussen 200 en 250 liggen. Dan ligt g⁶ tussen 4 en 5.',
    goed: 'Op het tentamen draai je het om: gegeven N, zoek t met de log.' } },
  'groei-model': { widget: 'groei', start: { b: 20, g: 1.5, lin: true } },
  'groei-grens': { widget: 'begrensd', start: { G: 50, k: 0.3 }, doel: {
    tekst: 'Stel het model zo in dat de hoeveelheid op den duur 80 wordt.',
    check: s => s.G === 80, oplossing: { G: 80, k: 0.3 },
    hint: 'Op den duur wordt de e-macht 0. Wat blijft er dan over?',
    goed: 'De e-macht verdwijnt, alleen G blijft over: de grenswaarde is 80.' } },
  'sin-abcd': { widget: 'sinus', start: { a: 5, b: 2, P: 8, d: 0 }, doel: {
    tekst: 'Maak een sinus met maximum 10, minimum 4 en periode 12, die op t = 3 stijgend door de evenwichtsstand gaat.',
    check: s => s.a === 7 && s.b === 3 && s.P === 12 && s.d === 3, oplossing: { a: 7, b: 3, P: 12, d: 3 },
    hint: 'a = (max + min)/2, b = (max − min)/2, en d is het moment waarop de grafiek stijgend door a gaat.',
    goed: 'a = 7, b = 3, c = 2π/12 en d = 3. Precies zoals op het tentamen.' } },
  'sin-minmax': { widget: 'sinus', start: { a: 4, b: 1, P: 6, d: 0 }, doel: {
    tekst: 'Zorg dat de grafiek schommelt tussen 2 en 12.',
    check: s => s.a === 7 && s.b === 5, oplossing: { a: 7, b: 5, P: 6, d: 0 },
    hint: 'Het midden (a) ligt halverwege 2 en 12, de amplitude (b) is de afstand van het midden tot de top.',
    goed: 'Evenwichtsstand 7 en amplitude 5: max 12 en min 2.' } },
  'sin-tijdstip': { widget: 'sinus', start: { a: 5, b: 3, P: 12, d: 0 } },
  'sin-top': { widget: 'sinus', start: { a: 5, b: 3, P: 12, d: 2 }, doel: {
    tekst: 'Verschuif de grafiek (met d) zo dat de eerste top precies op t = 6 ligt.',
    check: s => ((s.d + s.P / 4 - 6) % s.P + s.P) % s.P === 0, oplossing: { a: 5, b: 3, P: 12, d: 3 },
    hint: 'De top ligt een kwart periode na het moment dat de grafiek stijgend door het midden gaat.',
    goed: 'Top = d + ¼ · periode. Op het tentamen los je dat op met ½π.' } },
  'nv-vuistregels': { widget: 'normaal', start: { mu: 100, sd: 10, lo: 90, hi: 110 }, doel: {
    tekst: 'Kies de grenzen zo dat ongeveer 95% van de oppervlakte gearceerd is, mooi symmetrisch rond μ.',
    check: s => s.lo === s.mu - 2 * s.sd && s.hi === s.mu + 2 * s.sd, oplossing: { mu: 100, sd: 10, lo: 80, hi: 120 },
    hint: 'Vuistregel: tussen μ − 2σ en μ + 2σ ligt 95%.',
    goed: 'Tussen μ − 2σ en μ + 2σ: 95%. Tussen μ − σ en μ + σ: 68%.' } },
  'nv-figuur': { widget: 'normaal', start: { mu: 450, sd: 4, lo: 446, hi: 454 }, doel: {
    tekst: 'Arceer het deel boven μ + σ. Hoeveel procent is dat ongeveer?',
    check: s => s.lo === s.mu + s.sd && s.hi >= s.mu + 4 * s.sd, oplossing: { mu: 450, sd: 4, lo: 454, hi: 466 },
    hint: 'Zet de linkergrens op μ + σ en de rechtergrens helemaal naar rechts.',
    goed: 'Ongeveer 16%: de helft van wat er buiten μ ± σ ligt (100% − 68% = 32%, de helft is 16%).' } },
  'nv-vergelijk': { widget: 'normaal', start: { mu: 176, sd: 7, lo: 150, hi: 183 } },
  'nv-som': { widget: 'som', start: { n: 4, sd: 5 }, doel: {
    tekst: 'Bij hoeveel stuks is de standaardafwijking van het totaal precies 3 keer zo groot als die van één stuk?',
    check: s => s.n === 9, oplossing: { n: 9, sd: 5 },
    hint: 'σ van het totaal = √n · σ. Wanneer is √n gelijk aan 3?',
    goed: '√9 = 3. Niet 3 stuks: de spreiding groeit met √n, niet met n.' } },
  'toets-param': { widget: 'som', start: { n: 16, sd: 4, gem: true } },
  'toets-conclusie': { widget: 'toets', start: { mu0: 500, sd: 10, n: 25, xbar: 498 }, doel: {
    tekst: 'H₀: μ = 500, H₁: μ < 500, α = 0,05. Schuif het steekproefgemiddelde tot je H₀ net wél verwerpt.',
    check: s => { const p = lesPhi((s.xbar - s.mu0) / (s.sd / Math.sqrt(s.n))); return p < 0.05 && p > 0.02; }, oplossing: { mu0: 500, sd: 10, n: 25, xbar: 496.5 },
    hint: 'De overschrijdingskans P(x̄ ≤ waarde) moet kleiner worden dan 0,05.',
    goed: 'Overschrijdingskans kleiner dan α: de uitkomst is te uitzonderlijk als H₀ waar is. H₀ verwerpen.' } },
  'toets-hyp': { widget: 'toets', start: { mu0: 500, sd: 10, n: 25, xbar: 500 } },
  'kans-binom': { widget: 'binom', start: { n: 10, p: 0.5 }, doel: {
    tekst: 'Neem n = 10. Stel p zo in dat X = 3 de meest waarschijnlijke uitkomst is.',
    check: s => s.n === 10 && lesArgmaxBinom(s.n, s.p) === 3, oplossing: { n: 10, p: 0.3 },
    hint: 'Het hoogste staafje ligt ongeveer bij n · p.',
    goed: 'De verwachting is n · p = 3: daar ligt de top van de verdeling.' } },
  'nv-binom': { widget: 'binom', start: { n: 6, p: 0.5 } },
  'kans-boom': { widget: 'boom', start: { p: 0.2, n: 3 }, doel: {
    tekst: 'Stel de kans per keer zo in dat de kans op minstens één succes in 3 keer meer dan 0,5 is.',
    check: s => s.n === 3 && 1 - (1 - s.p) ** 3 > 0.5, oplossing: { p: 0.25, n: 3 },
    hint: 'Minstens één = 1 − P(geen enkele) = 1 − (1 − p)³.',
    goed: 'Via de complementregel: één tak (geen enkele) aftrekken in plaats van zeven takken optellen.' } },
  'kans-kruistabel': { widget: 'kruistabel', start: { prev: 0.02, sens: 0.8, fp: 0.05 }, doel: {
    tekst: 'Verander de test zo dat een positieve uitslag minstens 50% kans op "ziek" betekent.',
    check: s => s.prev * s.sens / (s.prev * s.sens + (1 - s.prev) * s.fp) >= 0.5, oplossing: { prev: 0.02, sens: 0.8, fp: 0.01 },
    hint: 'Kijk naar de vals positieven: zolang die veel groter zijn dan de echte positieven, blijft de kans klein.',
    goed: 'Pas als het aantal vals positieven klein is ten opzichte van de echte, zegt een positieve test veel.' } },
  'kans-dobbel': { widget: 'rooster', start: { som: 4 }, doel: {
    tekst: 'Welke som van twee dobbelstenen heeft de meeste vakjes? Zet de schuif daarop.',
    check: s => s.som === 7, oplossing: { som: 7 },
    hint: 'Tel voor een paar sommen de gekleurde vakjes. Waar is de diagonaal het langst?',
    goed: '7 heeft 6 van de 36 vakjes: kans 1/6.' } },
  procent: { widget: 'procent', start: { oud: 80, nieuw: 90 }, doel: {
    tekst: 'Laat de nieuwe waarde precies 25% hoger zijn dan de oude (oud = 80).',
    check: s => s.oud === 80 && s.nieuw === 100, oplossing: { oud: 80, nieuw: 100 },
    hint: '25% van 80 is 20.',
    goed: '(100 − 80)/80 = 0,25: een toename van 25%. Je deelt door de oude waarde.' } },
};

/* Normale verdelingsfunctie en de top van een binomiale verdeling (ook gebruikt door de widgets). */
function lesPhi(z) { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return 0.5 * (1 + (z >= 0 ? y : -y)); }
function lesBinomP(n, p, k) { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c * p ** k * (1 - p) ** (n - k); }
function lesArgmaxBinom(n, p) { let best = 0; for (let k = 1; k <= n; k++) if (lesBinomP(n, p, k) > lesBinomP(n, p, best) + 1e-12) best = k; return best; }

const lesShuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function maakLes(id) {
  const v = VAK.vaardigheden[id];
  if (!v) return null;
  const n = typeof NASLAG !== 'undefined' ? NASLAG[id] : null;
  const o = VAK.onderdelen.find(x => x.id === v.onderdeel);
  const zelfde = Object.entries(VAK.vaardigheden).filter(([k, w]) => k !== id && w.onderdeel === v.onderdeel);
  const anders = Object.entries(VAK.vaardigheden).filter(([k, w]) => k !== id && w.onderdeel !== v.onderdeel);
  const kaarten = [];

  // 1. wat is het, en hoe zie je dat in een vraag
  kaarten.push({ t: 'uitleg', titel: v.titel, html: `<p class="les-lead">${v.kort}</p><div class="les-herken"><b>Zo herken je het</b><p>${v.herken}</p></div>` });
  // 2. het idee (uit de naslag)
  if (n && n.idee) kaarten.push({ t: 'uitleg', titel: 'Het idee', html: n.idee });
  // 3. zelf proberen met de grafiek
  const sp = LES_SPEEL[id];
  if (sp) kaarten.push({ t: 'speel', widget: sp.widget, start: { ...sp.start }, doel: sp.doel || null,
    titel: sp.doel ? 'Probeer het zelf' : 'Speel ermee', uitleg: sp.doel ? '' : 'Verschuif de schuifjes en kijk wat er met de grafiek gebeurt.' });
  // 4. controlevraag: wat doe je eerst?
  const st = (n && n.stappen) || v.stappen;
  if (st.length >= 3) {
    kaarten.push({ t: 'vraag', titel: 'Even checken', q: 'Je krijgt zo\'n vraag op het tentamen. Wat doe je als eerste?', opties: lesShuffle([
      { h: st[0], ok: true, why: 'Klopt, daar begin je mee. Daarna: ' + st[1].charAt(0).toLowerCase() + st[1].slice(1) },
      { h: st[st.length - 1], ok: false, why: 'Dat is de laatste stap. Je begint met: ' + st[0].charAt(0).toLowerCase() + st[0].slice(1) },
      { h: st[Math.floor(st.length / 2)], ok: false, why: 'Dat komt later. Eerst: ' + st[0].charAt(0).toLowerCase() + st[0].slice(1) },
    ].filter((x, i, a) => a.findIndex(y => y.h === x.h) === i)) });
  }
  // 5. voorgerekend voorbeeld, regel voor regel
  const vb = n && n.voorbeelden && n.voorbeelden.length ? n.voorbeelden : [{ vraag: v.voorbeeld.vraag, regels: v.voorbeeld.regels.map(r => `\\text{${r.replace(/[{}\\]/g, '')}}`) }];
  kaarten.push({ t: 'voorbeeld', titel: 'Zo gaat het', vraag: vb[0].vraag, regels: vb[0].regels || [] });
  // 6. de aanpak op een rij
  kaarten.push({ t: 'uitleg', titel: 'Het stappenplan', html: `<ol class="les-stappen">${st.map(s => `<li>${s}</li>`).join('')}</ol>` });
  // 7. valkuil herkennen
  const fout = (n && n.fouten && n.fouten[0]) || v.valkuil;
  const afleiders = lesShuffle(zelfde.length >= 2 ? zelfde : [...zelfde, ...anders]).slice(0, 2).map(([, w]) => w.valkuil).filter(f => f && f !== fout);
  if (afleiders.length) {
    kaarten.push({ t: 'vraag', titel: 'Pas op', q: `Welke fout wordt het vaakst gemaakt bij <b>${v.titel.replace(/­/g, '')}</b>?`, opties: lesShuffle([
      { h: fout, ok: true, why: 'Precies. Let daar op, dan haal je de punten.' },
      ...afleiders.map(f => ({ h: f, ok: false, why: `Die fout hoort bij een ander soort vraag. Hier gaat het vaak mis bij: ${fout.charAt(0).toLowerCase() + fout.slice(1)}` })),
    ]) });
  }
  // 8. tweede voorbeeld
  if (vb[1]) kaarten.push({ t: 'voorbeeld', titel: 'Nog een voorbeeld', vraag: vb[1].vraag, regels: vb[1].regels || [] });
  // 9. door naar oefenen
  kaarten.push({ t: 'klaar', titel: 'Klaar voor de oefensommen', tentamen: n ? n.tentamen : v.herken });
  return { id, titel: v.titel, onderdeel: o, kaarten };
}
if (typeof module !== 'undefined') module.exports = { LES_SPEEL, maakLes, lesPhi, lesArgmaxBinom };
