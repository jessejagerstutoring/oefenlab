/*
 * Kiest wat deze oefenpagina draait: een onderdeel (oefenen.html?o=kans) of een oefententamen (?o=tentamen).
 * Alle inhoudsbestanden van het vak staan op de pagina en melden zich aan in ONDERDEEL (zie content/gedeeld.js).
 */
const COURSE = (() => {
  const o = new URLSearchParams(location.search).get('o');
  if (o === 'tentamen') return maakTentamen();
  return ONDERDEEL[o] || ONDERDEEL[VAK.onderdelen[0].id];
})();
(() => {
  const od = VAK.onderdelen.find(x => x.id === COURSE.onderdeel);
  const titel = COURSE.tentamen ? 'Oefententamen' : od.titel;
  document.title = `${titel} · ${VAK.titel}`;
  const b = document.getElementById('h-brand-t'), l = document.getElementById('h-logo');
  if (b) b.textContent = titel;
  if (l) { l.textContent = COURSE.tentamen ? '✓' : od.symbool; l.style.background = COURSE.tentamen ? '#1b1d2a' : od.kleur; }
})();
