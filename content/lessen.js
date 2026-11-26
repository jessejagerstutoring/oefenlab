/*
 * Lessen: korte, interactieve uitleg per vaardigheid, vóór het oefenen (in de stijl van Brilliant).
 *
 * Een les is een reeks korte kaarten die de leerling één voor één doorloopt (zie maakLes hieronder). De inhoud komt uit
 * vak.js en naslag.js; de grafiek en de opdracht uit LES_SPEEL; 'jouw beurt' is een echte oefensom van de bouwers.
 * Dit bestand is puur (geen DOM), zodat tests/lessen.test.mjs alles kan nalopen.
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


/* Het idee kort: de eerste alinea's tot en met de gemarkeerde kernformule (class nb), meer niet. */
function kortIdee(html) {
  const delen = html.split(/(?<=<\/p>|<\/ul>|<\/ol>|<\/div>)/).map(x => x.trim()).filter(Boolean);
  const uit = [], tekst = x => x.replace(/<[^>]+>/g, '').trim();
  for (const d of delen) {
    uit.push(d);
    const lengte = uit.map(tekst).join(' ').length;
    if (tekst(d).endsWith(':')) continue;            // nooit eindigen op 'zo:'; het lijstje hoort erbij
    if (/class="nb"/.test(d) || lengte > 380) break;
  }
  return uit.join('');
}

/* Soort vaardigheid (GLOSSARY.md): een begripsvaardigheid krijgt meer uitleg, een handigheid een korte les en een reeks. */
const LES_BEGRIP = new Set(['rijen', 'opt-formule', 'opt-extreem', 'opt-helling', 'kans-tellen', 'kans-boom', 'kans-kruistabel', 'kans-binom',
  'kans-verwachting', 'nv-vuistregels', 'nv-som', 'nv-vergelijk', 'nv-binom', 'toets-hyp', 'toets-param', 'toets-conclusie', 'sin-abcd',
  'groei-model', 'groei-grens', 'groei-snelheid']);
const lesSoort = id => (LES_BEGRIP.has(id) ? 'begrip' : 'handigheid');

/* Met de hand geschreven lesteksten in docententaal (STIJLGIDS.md hoofdstuk 8). Een vaardigheid met een tekst hier krijgt
 * de nieuwe opbouw; de andere houden voorlopig de algemene opbouw.
 *   begrip:      waarom (een herkenbare situatie), idee, valkuil (keuzevraag die de verkeerde aanpak uitlokt)
 *   handigheid:  zo (het hele idee op één scherm), valkuil (één zin onder het voorbeeld) */
const LES_TEKST = {
  // proef met de nieuwe toon (november 2026): direct tegen de leerling, met een situatie en een voorbeeld dat vertelt wat je doet
  'opt-helling': {
    waarom: `<p>Een nieuwe app wint in het begin snel gebruikers. Daarna gaat het langzamer, en na een tijdje haken er zelfs mensen af.</p>
      <p>Stel dat je wilt weten of het aantal gebruikers op een bepaald moment nog groeit. Dan hoef je niet de hele grafiek te tekenen. De afgeleide vertelt het je in één keer.</p>`,
    idee: `<p>De afgeleide \\(f'(t)\\) is de helling van de grafiek op tijdstip \\(t\\). Zo lees je hem:</p>
      <ul><li>\\(f'(t) > 0\\): de grafiek gaat omhoog. Er komt iets bij.</li><li>\\(f'(t) < 0\\): de grafiek gaat omlaag. Er gaat iets af.</li></ul>
      <p>Het getal zelf is de snelheid. Is \\(f'(5) = 3\\), dan komen er op dat moment 3 bij per tijdseenheid.</p>`,
    valkuil: { q: 'Voor het aantal gebruikers geldt \\(N = 200 + 30t - t^2\\). Je wilt weten of \\(N\\) op \\(t = 20\\) nog toeneemt. Waar vul je \\(t = 20\\) in?', opties: [
      { h: 'In de formule \\(N\\) zelf', ok: false, why: 'Dan weet je hoeveel gebruikers er zijn, maar niet of het aantal stijgt of daalt. Daarvoor heb je de helling nodig.' },
      { h: "In de afgeleide \\(N'\\)", ok: true, why: 'Precies. De afgeleide is \\(30 - 2t\\), en op \\(t = 20\\) is dat \\(-10\\). Negatief, dus het aantal gebruikers daalt dan al.' },
      { h: 'Ik vergelijk \\(t = 19\\) en \\(t = 21\\)', ok: false, why: 'Dat geeft een aardige indruk. Maar op het tentamen staat er vaak "gebruik de afgeleide", en dan levert dit geen punten op.' },
    ] },
  },
  'kans-binom': {
    waarom: `<p>Je gooit tien keer met een dobbelsteen. Hoe groot is de kans dat je precies twee keer zes gooit?</p>
      <p>Je zou kunnen denken: \\((\\tfrac16)^2 \\cdot (\\tfrac56)^8\\). Dat is de kans dat de eerste twee worpen een zes zijn en de rest niet.</p>
      <p>Maar de twee zessen kunnen ook bij worp 3 en 7 vallen. Of bij worp 1 en 10. Elke volgorde heeft dezelfde kans, dus je moet nog tellen <b>hoeveel volgordes</b> er zijn.</p>`,
    idee: `<p>Dat tellen doet \\(\\binom{10}{2}\\), op je rekenmachine 10 nCr 2. Dat zijn 45 volgordes. Zo kom je bij de formule:</p>
      <p class="nb">\\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n - k}\\)</p>
      <p>Je mag hem gebruiken als drie dingen kloppen: je doet iets een <b>vast aantal keer</b>, de kans is <b>elke keer hetzelfde</b>, en de keren hebben <b>geen invloed op elkaar</b>.</p>`,
    valkuil: { q: 'Je trekt 3 kaarten uit een stapel van 52 en legt ze niet terug. Je telt hoeveel harten je hebt. Is dat aantal binomiaal verdeeld?', opties: [
      { h: 'Ja: je trekt 3 keer en telt de harten', ok: false, why: 'Het aantal keer ligt vast, dat klopt. Maar kijk naar de kans: is die bij de tweede kaart nog steeds 13 op 52?' },
      { h: 'Ja: de kans op harten is 1/4', ok: false, why: 'Bij de eerste kaart wel. Maar was die kaart harten, dan zijn er nog 12 harten over van de 51 kaarten. De kans verandert dus.' },
      { h: 'Nee: na elke kaart verandert de kans', ok: true, why: 'Precies. Zonder terugleggen is de kans niet elke keer hetzelfde, dus het is niet binomiaal. Met terugleggen zou het wel kloppen.' },
    ] },
  },
  procent: {
    zo: `<p>Twintig euro erbij is veel op een broodje, maar weinig op een auto. Daarom reken je een verandering om naar procenten van <b>waar je vandaan komt</b>.</p>
      <p class="nb">\\(\\dfrac{\\text{nieuw} - \\text{oud}}{\\text{oud}} \\cdot 100\\)</p>
      <p>Een negatief antwoord betekent een daling.</p>`,
    valkuil: 'Deel nooit door de nieuwe waarde. Het percentage gaat altijd over het begin.',
  },
};

/* Een les in de stijl van Brilliant: per scherm één korte gedachte, en zoveel mogelijk zelf doen.
 *   begrip (met tekst):     intro · waarom · idee · speel · valkuil · voorbeeld · jouw beurt · onthoud dit · klaar
 *   handigheid (met tekst): intro (zo werkt het) · voorbeeld (met valkuil) · jouw beurt · klaar (reeks van 5)
 *   zonder tekst:           intro · idee · speel · voorbeeld · jouw beurt · onthoud dit · klaar */
function maakLes(id) {
  const v = VAK.vaardigheden[id];
  if (!v) return null;
  const n = typeof NASLAG !== 'undefined' ? NASLAG[id] : null;
  const o = VAK.onderdelen.find(x => x.id === v.onderdeel);
  const T = LES_TEKST[id], soort = lesSoort(id), sp = LES_SPEEL[id];
  const vb = n && n.voorbeelden && n.voorbeelden.length ? n.voorbeelden[0] : null;
  const st = (n && n.stappen) || v.stappen, valkuil = (n && n.fouten && n.fouten[0]) || v.valkuil;
  const speel = () => sp && { t: 'speel', widget: sp.widget, start: { ...sp.start }, doel: sp.doel || null,
    titel: sp.doel ? 'Probeer het zelf' : 'Ontdek het zelf', uitleg: sp.doel ? '' : 'Schuif maar eens, en kijk wat er met de grafiek gebeurt.' };
  const LT = (typeof LESTEKST !== 'undefined' && LESTEKST[id]) || {};
  const intro = LT.intro ? { t: 'intro', titel: v.titel, html: LT.intro, herken: LT.herken || v.herken } : null;
  const voorbeeld = () => vb && { t: 'voorbeeld', titel: 'Stap voor stap', vraag: LT.voorbeeldVraag || vb.vraag, regels: vb.regels || [], uitleg: LT.voorbeeldUitleg || vb.uitleg || [] };
  const opRij = { t: 'letop', titel: 'Alles op een rij', stappen: LT.stappen || st, valkuil: LT.valkuil || valkuil, tentamen: n ? n.tentamen : v.herken };
  const kaarten = [];
  if (T && soort === 'handigheid') {
    if (intro) { kaarten.push(intro); if (T.zo) kaarten.push({ t: 'uitleg', titel: 'Het idee', html: LT.idee || T.zo }); }
    else kaarten.push({ t: 'intro', titel: v.titel, kort: v.kort, herken: LT.herken || v.herken, html: T.zo });
    if (vb) kaarten.push({ ...voorbeeld(), valkuil: T.valkuil });
    kaarten.push({ t: 'beurt', titel: 'Nu jij', vaardigheid: id });
    kaarten.push(opRij);
    kaarten.push({ t: 'klaar', titel: 'Je bent door de les heen', tentamen: n ? n.tentamen : v.herken, reeks: typeof REEKS !== 'undefined' && !!REEKS[id] });
  } else {
    kaarten.push(intro || { t: 'intro', titel: v.titel, kort: v.kort, herken: LT.herken || v.herken });
    if (T && T.waarom) kaarten.push({ t: 'uitleg', titel: 'Stel je voor', html: T.waarom });
    if (LT.idee) kaarten.push({ t: 'uitleg', titel: 'Het idee', html: LT.idee });
    else if (T && T.idee) kaarten.push({ t: 'uitleg', titel: 'Het idee', html: T.idee });
    else if (n && n.idee) kaarten.push({ t: 'uitleg', titel: 'Het idee', html: kortIdee(n.idee) });
    if (sp) kaarten.push(speel());
    if (T && T.valkuil && T.valkuil.opties) kaarten.push({ t: 'vraag', titel: 'Wat denk jij?', q: T.valkuil.q, opties: T.valkuil.opties });
    if (vb) kaarten.push(voorbeeld());
    kaarten.push({ t: 'beurt', titel: 'Nu jij', vaardigheid: id });
    kaarten.push(opRij);
    kaarten.push({ t: 'klaar', titel: 'Je bent door de les heen', tentamen: n ? n.tentamen : v.herken });
  }
  return { id, titel: v.titel, soort, onderdeel: o, kaarten };
}

/* De oefensom voor 'jouw beurt': een bouwer van deze vaardigheid (geen toon-aan-variant), op basisniveau. */
function lesBeurt(id) {
  if (typeof ONDERDEEL === 'undefined') return null;
  const od = VAK.vaardigheden[id].onderdeel, C = ONDERDEEL[od];
  if (!C) return null;
  const keys = Object.keys(C.gens).filter(k => C.gens[k].topic === id && !/T$/.test(k));
  if (!keys.length) return null;
  const p = C.makeProblem(keys[Math.floor(Math.random() * keys.length)], null, null, 1);
  // de herkenvraag ('wat voor som is dit?') slaan we over: in de les weet je al welke soort som het is
  const steps = p.steps.filter(x => x.label !== 'Herkennen');
  return { prompt: p.prompt, steps: steps.slice(0, Math.min(3, steps.length)), alle: steps.length, pts: p.pts, C };
}
if (typeof module !== 'undefined') module.exports = { LES_SPEEL, LES_TEKST, lesSoort, maakLes, lesBeurt, lesPhi, lesArgmaxBinom };
