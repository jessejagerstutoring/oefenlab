/*
 * Overzicht van een vak (wiskunde-a/index.html) en de pagina Alle onderwerpen (wiskunde-a/voortgang.html).
 * Leest de onderdelen en vaardigheden uit VAK, de examentellingen uit EXAMENANALYSE en de
 * voortgang uit Voortgang. Rekent zelf niets uit wat de trainer niet ook zo doet.
 * Op beide pagina's kan de leerling zoeken naar een onderwerp, zodat iets specifieks oefenen snel gaat.
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const courseId = o => `${VAK.id}-${o.id}`;
  const lessenGevolgd = () => Object.keys(Voortgang.cursus(`${VAK.id}-lessen`).prefs.klaar || {}).length;
  const S = Voortgang.STATUS;
  // in de volgorde van vak.js: dat is de leervolgorde (eerst de basis, dan wat erop voortbouwt)
  const skills = o => Object.entries(VAK.vaardigheden).filter(([, v]) => v.onderdeel === o.id).map(([id, v]) => ({ id, ...v }));
  const rec = (o, id) => Voortgang.cursus(courseId(o)).topic(id);
  const stOf = (o, id) => Voortgang.status(rec(o, id));
  const exam = id => EXAMENANALYSE.vaardigheden[id] || { deelvragen: 0, tentamens: 0, punten: 0 };
  // opgave 1 heeft geen punten per deelvraag in de analyse: reken dan met 4 punten per deelvraag (het gemiddelde)
  const gewicht = id => exam(id).punten || exam(id).deelvragen * 4;
  const dots = r => `<span class="dots" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${r && i < r.length ? (r[i] ? 'g' : 'f') : ''}"></i>`).join('')}</span>`;
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const loep = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- zoeken ----------
   * Zoekt in de titel, de korte uitleg, het onderdeel en een paar woorden die leerlingen vaak gebruiken. */
  const ZOEKWOORDEN = {
    'afgeleide': 'afgeleide differentieren hellingsfunctie',
    'opt-afgeleide': 'afgeleide kettingregel productregel quotientregel',
    'opt-extreem': 'maximum minimum maximaal minimaal top extreme afgeleide nul',
    'opt-helling': 'stijgend dalend helling afgeleide',
    'veelterm': 'abc-formule abc kwadratisch tweedegraads ontbinden',
    'expo': 'log logaritme exponentieel',
    'formules': 'log logaritme herleiden formule',
    'groei-tijdstip': 'log logaritme exponentieel wanneer',
    'groei-factor': 'groeifactor procent groei',
    'kans-binom': 'binomiaal binompdf binomcdf',
    'kans-tellen': 'faculteit combinaties permutaties tellen rangschikken',
    'kans-boom': 'kansboom boomdiagram complement',
    'toets-hyp': 'h0 h1 nulhypothese toets toetsen',
    'toets-param': 'toets toetsen',
    'toets-conclusie': 'overschrijdingskans significantie toets toetsen conclusie',
    'nv-figuur': 'normaal normalcdf klokvorm',
    'nv-vuistregels': 'normaal 68 95 vuistregel',
    'nv-som': 'wortel-n som gemiddelde standaardafwijking',
    'sin-abcd': 'sinus periode amplitude formule',
    'sin-tijdstip': 'sinus vergelijking',
  };
  const norm = s => String(s || '').replace(/­/g, '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const index = () => VAK.onderdelen.flatMap(o => skills(o).map(s => ({ o, s, tekst: norm([s.titel, s.hover, o.titel, ZOEKWOORDEN[s.id]].join(' ')) })));
  const past = (item, q) => norm(q).split(/\s+/).filter(Boolean).every(w => item.tekst.includes(w));
  const lesUrl = s => `leren.html?v=${s.id}`;
  const oefenUrl = (o, s) => `${o.pagina}#oefen-${s.id}`;
  const zoekveld = (id, label) => `
    <div class="zoek">
      <label class="zoek-veld" for="${id}">${loep}<span class="sr-only">${label}</span>
        <input id="${id}" type="search" autocomplete="off" spellcheck="false" placeholder="Zoek een onderwerp, bijv. afgeleide">
      </label>
    </div>`;

  function aanraders(n) {
    const nodig = { nieuw: 1, lastig: 1.3, bijna: 0.7, kan: 0 };
    const all = VAK.onderdelen.flatMap(o => skills(o).map(s => ({ o, s, st: stOf(o, s.id), score: gewicht(s.id) * nodig[stOf(o, s.id)] })));
    return all.filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, n);
  }

  const OD_ART = { algebra: 'veelterm', opt: 'opt-extreem', kans: 'kans-boom', normaal: 'nv-vuistregels', sinus: 'sin-abcd', groei: 'groei-factor' };
  function renderVak() {
    const el = $('vak'), totaal = VAK.onderdelen.reduce((s, o) => s + skills(o).length, 0);
    const kan = VAK.onderdelen.reduce((s, o) => s + skills(o).filter(x => stOf(o, x.id) === 'kan').length, 0);
    const geoefend = VAK.onderdelen.some(o => skills(o).some(x => rec(o, x.id).n));
    const naam = Account.profile && Account.profile.display_name ? Account.profile.display_name.split(' ')[0] : '';
    const ring = 2 * Math.PI * 40, deel = ring * kan / totaal;
    el.innerHTML = `
      <section class="hub-head">
        <div class="hub-t">
          <span class="eyebrow">${naam ? `Hoi ${esc(naam)}` : geoefend ? 'Fijn dat je er weer bent' : 'Fijn dat je er bent'}</span>
          <h1>${VAK.titel}</h1>
          <p class="hub-sub">Waar wil je vandaag mee oefenen? Zoek een onderwerp, of kies hieronder een onderdeel.</p>
          ${zoekveld('zoek', 'Zoek een onderwerp')}
          <div class="zoek-res" id="zoek-res" hidden></div>
        </div>
        <a class="card ring-card" href="voortgang.html" style="--i:1" aria-label="Je voortgang: ${kan} van ${totaal} onderwerpen onder de knie">
          <svg width="80" height="80" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="40" fill="none" stroke="#e4e6ee" stroke-width="10"/><circle cx="48" cy="48" r="40" fill="none" stroke="#1f9d55" stroke-width="10" stroke-linecap="round" stroke-dasharray="${deel.toFixed(1)} ${ring.toFixed(1)}" transform="rotate(-90 48 48)"/><text x="48" y="54" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="20" fill="#1b1d2a">${kan}/${totaal}</text></svg>
          <span><b>Jouw voortgang</b><span class="sub">${kan ? 'onderwerpen onder de knie' : 'Bekijk alle onderwerpen'}</span></span>
        </a>
      </section>

      <section class="pad" aria-label="Zo kun je werken">
        <a class="card pad-stap" href="leren.html" style="--i:2;--c:#2563eb;--s:#e6f0ff"><span class="pad-nr">1</span><span class="pad-t"><b>Leren</b><span>Snap je iets nog niet? Een korte les legt het rustig uit, met een grafiek om mee te spelen.${lessenGevolgd() ? ` <em>${lessenGevolgd()} van ${totaal} gevolgd</em>` : ''}</span></span>${arrow}</a>
        <a class="card pad-stap" href="#onderdelen" style="--i:3;--c:#1f9d55;--s:#e8f8ef"><span class="pad-nr">2</span><span class="pad-t"><b>Oefenen</b><span>Sommen zoals op het tentamen, in kleine stappen. Loop je vast, dan helpen we je verder.</span></span>${arrow}</a>
        <a class="card pad-stap" href="oefenen.html?o=tentamen" style="--i:4;--c:#1b1d2a;--s:#eceef4"><span class="pad-nr">3</span><span class="pad-t"><b>Oefententamen</b><span>Benieuwd hoe ver je bent? Maak een heel tentamen en krijg een cijfer.</span></span>${arrow}</a>
      </section>

      <div class="section-h" id="onderdelen"><h2>Onderdelen</h2></div>

      <section class="onderdelen">${VAK.onderdelen.map((o, i) => {
        const sk = skills(o), k = sk.filter(x => stOf(o, x.id) === 'kan').length, info = EXAMENANALYSE.onderdelen[o.id] || {};
        return `<a class="card onderdeel reveal-card${i === 0 ? ' first' : ''}" href="${o.pagina}" style="--i:${i};--c:${o.kleur};--s:${o.zacht}">
          ${i === 0 ? '<span class="ribbon">Begin hier</span>' : ''}
          <span class="od-art">${typeof ILLUSTRATIE !== 'undefined' && ILLUSTRATIE[OD_ART[o.id]] ? ILLUSTRATIE[OD_ART[o.id]](o.kleur) : `<span class="od-sym">${o.symbool}</span>`}</span>
          <b>${o.titel}</b>
          <span class="meta"><span class="bar" style="--c:${o.kleur}"><i style="--w:${k / sk.length * 100}%"></i></span><span>${k}/${sk.length}</span></span>
          <span class="reveal" aria-hidden="true"><span>${o.blurb}</span><small>In ${info.tentamens || 0} van de ${EXAMENANALYSE.tentamens} tentamens${info.gemPunten ? ` · ongeveer ${Math.round(info.gemPunten)} punten` : ''}</small></span>
        </a>`;
      }).join('')}</section>

      <section>
        <div class="section-h"><h2>${geoefend ? 'Hier kun je nu het meeste winnen' : 'Hier haal je de meeste punten mee'}</h2></div>
        <div class="tips">${aanraders(3).map((x, i) => `
          <div class="card tip-card" style="--i:${i};--c:${x.o.kleur};--s:${x.o.zacht}">
            <span class="eyebrow" style="color:${x.o.kleur}">${x.o.titel}</span>
            <b>${x.s.titel}</b>
            <span class="tip-act"><a class="btn primary" href="${oefenUrl(x.o, x.s)}">Oefen ${arrow}</a><a class="btn" href="${lesUrl(x.s)}">Les</a><span class="st st-${x.st}">${S[x.st].teken} ${S[x.st].kort}</span></span>
          </div>`).join('')}</div>
      </section>`;

    // zoekresultaten onder het zoekveld
    const items = index(), inp = $('zoek'), res = $('zoek-res');
    const toon = () => {
      const q = inp.value.trim();
      if (!q) { res.hidden = true; res.innerHTML = ''; return; }
      const inTitel = x => norm(q).split(/\s+/).every(w => norm(x.s.titel).includes(w)) ? 0 : 1;
      const hits = items.filter(x => past(x, q)).sort((x, y) => inTitel(x) - inTitel(y)).slice(0, 8);
      res.hidden = false;
      res.innerHTML = hits.length ? `<ul>${hits.map(({ o, s }) => `
        <li><span class="zr-t"><b>${s.titel}</b><small><span style="color:${o.kleur}">●</span> ${o.titel}</small></span>
          <span class="zr-act"><a class="btn" href="${lesUrl(s)}">Les</a><a class="btn primary" href="${oefenUrl(o, s)}">Oefen ${arrow}</a></span></li>`).join('')}</ul>`
        : `<p class="zr-leeg">We vinden niets voor "${esc(q)}". Probeer een ander woord, of bekijk <a href="voortgang.html">alle onderwerpen</a>.</p>`;
    };
    inp.addEventListener('input', toon);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = res.querySelector('a.btn.primary'); if (a) location.href = a.href; } });
  }

  function renderVoortgang() {
    const el = $('voortgang');
    const totaal = VAK.onderdelen.reduce((s, o) => s + skills(o).length, 0);
    el.innerHTML = `
      <section class="vg-top">
        <div><h1 class="vg-h">Alle onderwerpen</h1>
          <p class="hub-sub">Alle ${totaal} onderwerpen van ${VAK.titel}, in de volgorde waarin je ze het beste leert. Je ziet ook meteen hoe ver je al bent.</p></div>
        ${zoekveld('zoek-vg', 'Zoek een onderwerp')}
        <div class="legend-st">${['kan', 'bijna', 'lastig', 'nieuw'].map(k => `<span class="st st-${k}">${S[k].teken} ${S[k].label}</span>`).join('')}</div>
      </section>
      <p class="zr-leeg" id="vg-leeg" hidden></p>
      ${VAK.onderdelen.map(o => {
        const sk = skills(o), k = sk.filter(x => stOf(o, x.id) === 'kan').length;
        return `<section class="vg-block" data-od="${o.id}">
          <div class="vg-head"><b><span style="color:${o.kleur}">●</span> ${o.titel}</b><span>${k} / ${sk.length} onder de knie</span><a href="${o.pagina}">Naar dit onderdeel</a></div>
          <ul class="vg-list">${sk.map(s => { const r = rec(o, s.id), st = stOf(o, s.id); return `
            <li data-zoek="${esc(norm([s.titel, s.hover, o.titel, ZOEKWOORDEN[s.id]].join(' ')))}"><span class="st st-${st}">${S[st].teken} ${S[st].kort}</span>${r.n ? dots(r.r) : ''}<span class="vg-name">${s.titel}</span>
              <span class="vg-act"><a class="btn" href="${lesUrl(s)}">Les</a><a class="btn primary" href="${oefenUrl(o, s)}">Oefen</a></span></li>`; }).join('')}</ul>
        </section>`;
      }).join('')}`;

    const inp = $('zoek-vg'), leeg = $('vg-leeg');
    inp.addEventListener('input', () => {
      const ws = norm(inp.value).split(/\s+/).filter(Boolean);
      let n = 0;
      el.querySelectorAll('.vg-block').forEach(b => {
        let zicht = 0;
        b.querySelectorAll('li').forEach(li => { const ok = ws.every(w => li.dataset.zoek.includes(w)); li.hidden = !ok; zicht += ok; });
        b.hidden = !zicht; n += zicht;
      });
      leeg.hidden = n > 0;
      if (!n) leeg.innerHTML = `We vinden niets voor "${esc(inp.value.trim())}". Probeer een ander woord.`;
    });
  }

  const render = () => { if ($('vak')) renderVak(); if ($('voortgang')) renderVoortgang(); };
  Voortgang.onChange(render);
  Account.onChange(render);
  render();
  Account.init({ courses: VAK.onderdelen.map(courseId), root: '../', require: true });
})();
