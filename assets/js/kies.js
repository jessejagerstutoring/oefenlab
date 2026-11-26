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
  // geopend vanaf de pagina van een onderwerp: toon dat onderwerp, in de kleur van zijn hoofdstuk
  const m = (location.hash || '').match(/^#(?:oefen|reeks|leer)-([\w-]+)$/), v = m && VAK.vaardigheden[m[1]];
  const h = v && VAK.hoofdstukVan ? VAK.hoofdstukVan(m[1]) : null;
  const titel = COURSE.tentamen ? 'Nieuw tentamen (bèta)' : v ? v.titel.replace(/\u00AD/g, '') : od.titel;
  document.title = `${titel} · ${VAK.titel}`;
  const b = document.getElementById('h-brand-t'), l = document.getElementById('h-logo');
  if (b) b.textContent = titel;
  if (l) { l.textContent = COURSE.tentamen ? '✓' : h ? h.symbool : od.symbool; l.style.background = COURSE.tentamen ? '#1b1d2a' : h ? h.kleur : od.kleur; }
})();
