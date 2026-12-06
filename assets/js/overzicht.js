/*
 * De hoofdpagina van een vak (wiskunde-a/index.html) met de drie routes, en het overzicht van Oefenen per onderwerp
 * (wiskunde-a/onderwerpen.html). Leest de hoofdstukken en onderwerpen uit VAK, de tentamens uit TENTAMENINDEX en de
 * voortgang uit Voortgang. Op beide pagina's kan de leerling zoeken naar een onderwerp.
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = Voortgang.STATUS;
  const OD = id => VAK.onderdelen.find(o => o.id === VAK.vaardigheden[id].onderdeel);
  const rec = id => Voortgang.cursus(`${VAK.id}-${OD(id).id}`).topic(id);
  const stOf = id => Voortgang.status(rec(id));
  const lessen = () => Voortgang.cursus(`${VAK.id}-lessen`).prefs.klaar || {};
  const TV = () => Voortgang.cursus(`${VAK.id}-tentamens`);
  const gemaakt = () => Voortgang.cursus(`${VAK.id}-tentamenvragen`).prefs.gemaakt || {};
  const INDEX = (window.TENTAMENINDEX || {})[VAK.id] || [];
  const tvVoor = id => INDEX.filter(t => t.beschikbaar).flatMap(t => t.deelvragen.filter(d => d[4] === id || (d[5] || []).includes(id)).map(d => `T${t.nr}-${d[0]}`));
  const dots = r => `<span class="dots" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${r && i < r.length ? (r[i] ? 'g' : 'f') : ''}"></i>`).join('')}</span>`;
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const loep = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const komma = x => String(Math.round(x * 10) / 10).replace('.', ',');

  /* ---------- zoeken ---------- */
  const ZOEKWOORDEN = {
    'afgeleide': 'afgeleide differentieren helling raaklijn evenwijdig horizontaal hellingsfunctie',
    'opt-afgeleide': 'afgeleide differentieren quotientregel breuk noemer teller',
    'afg-macht': 'afgeleide differentieren machtsregel macht veelterm',
    'afg-product': 'afgeleide differentieren productregel product keer',
    'afg-ketting': 'afgeleide differentieren kettingregel wortel binnenkant buitenkant',
    'afg-emacht': 'afgeleide differentieren e-macht e macht exponent ln euler getal e e^x groeisnelheid',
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
  const zoektekst = id => { const v = VAK.vaardigheden[id], h = VAK.hoofdstukVan(id); return norm([v.titel, v.hover, h.titel, ZOEKWOORDEN[id]].join(' ')); };
  const zoekveld = (id, label) => `
    <div class="zoek">
      <label class="zoek-veld" for="${id}">${loep}<span class="sr-only">${label}</span>
        <input id="${id}" type="search" autocomplete="off" spellcheck="false" placeholder="Zoek een onderwerp, bijv. afgeleide">
      </label>
    </div>`;

  /* ---------- hoofdpagina van het vak: drie routes ---------- */
  const ICOON = {
    leren: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 11c6-3 12-3 18 1v27c-6-4-12-4-18-1z"/><path d="M42 11c-6-3-12-3-18 1v27c6-4 12-4 18-1z"/></svg>',
    oefenen: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3" fill="currentColor"/></svg>',
    tentamens: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="6" width="28" height="36" rx="4"/><path d="M17 16h14M17 23h14M17 30h7"/><path d="m27 33 3 3 6-7"/></svg>',
  };
  function renderVak() {
    const el = $('vak'), alle = VAK.volgorde, k = lessen(), gevolgd = alle.filter(x => k[x]).length, nx = alle.find(x => !k[x]);
    const kan = alle.filter(x => stOf(x) === 'kan').length, geoefend = alle.filter(x => rec(x).n).length;
    const cijfers = TV().prefs.cijfers || {}, gemaaktT = Object.keys(cijfers).length;
    const besteC = gemaaktT ? Math.max(...Object.values(cijfers)) : null;
    const beschikbaar = INDEX.filter(t => t.beschikbaar).length;
    const totTv = INDEX.filter(t => t.beschikbaar).reduce((s, t) => s + t.deelvragen.length, 0);
    el.innerHTML = `
      <section class="hub-head">
        <div class="hub-t">
          <span class="eyebrow">${gevolgd || geoefend || gemaaktT ? 'Fijn dat je er weer bent' : 'Fijn dat je er bent'}</span>
          <h1>${VAK.titel}</h1>
          <p class="hub-sub">Hoe wil je vandaag aan de slag? Kies een van de drie routes. Zoek je één onderwerp? Typ het hieronder.</p>
          ${zoekveld('zoek', 'Zoek een onderwerp')}
          <div class="zoek-res" id="zoek-res" hidden></div>
        </div>
      </section>

      <section class="routes" aria-label="Kies een route">
        <a class="card route" href="leren.html" style="--i:1;--c:#2563eb;--s:#e6f0ff">
          <span class="route-ic">${ICOON.leren}</span>
          <span class="route-nr">Route 1</span>
          <b>Leren</b>
          <span class="route-t">Begin bij de basis. Elk onderwerp wordt rustig uitgelegd in een korte les, in een vaste volgorde. Aan het eind probeer je het meteen zelf.</span>
          <span class="route-meta"><span class="bar"><i style="--w:${gevolgd / alle.length * 100}%"></i></span><span>${gevolgd} van ${alle.length} lessen gevolgd</span></span>
          <span class="btn primary">${nx ? (gevolgd ? 'Ga verder met leren' : 'Begin met de eerste les') : 'Bekijk de lessen'} ${arrow}</span>
        </a>
        <a class="card route" href="onderwerpen.html" style="--i:2;--c:#1f9d55;--s:#e8f8ef">
          <span class="route-ic">${ICOON.oefenen}</span>
          <span class="route-nr">Route 2</span>
          <b>Oefenen per onderwerp</b>
          <span class="route-t">Oefen gericht één onderwerp: met vragen die echt op het tentamen zijn gevraagd${totTv ? ` (${totTv} tot nu toe)` : ''}, en met extra oefensommen als je verder wilt.</span>
          <span class="route-meta"><span class="bar"><i style="--w:${kan / alle.length * 100}%"></i></span><span>${kan} van ${alle.length} onderwerpen onder de knie</span></span>
          <span class="btn primary">Kies een onderwerp ${arrow}</span>
        </a>
        <a class="card route" href="tentamens.html" style="--i:3;--c:#1b1d2a;--s:#eceef4">
          <span class="route-ic">${ICOON.tentamens}</span>
          <span class="route-nr">Route 3</span>
          <b>Tentamens oefenen</b>
          <span class="route-t">Maak een heel voorbeeldtentamen van de CCVX: met hulp, of voor het echt met een timer. Daarna kijk je jezelf na en zie je je cijfer.</span>
          <span class="route-meta"><span>${besteC !== null ? `Je beste cijfer: <b>${komma(besteC)}</b>` : `${beschikbaar} ${beschikbaar === 1 ? 'tentamen' : 'tentamens'} klaar om te maken`}</span></span>
          <span class="btn primary">Kies een tentamen ${arrow}</span>
        </a>
      </section>

      <section class="card examen-info" style="--i:4">
        <b>Zo ziet het tentamen eruit</b>
        <ul><li><b>3 uur</b><span>tijd</span></li><li><b>6</b><span>opgaven</span></li><li><b>± 81</b><span>punten</span></li><li><b>5,5</b><span>om te slagen</span></li></ul>
        <p>Je mag alleen een gewone wetenschappelijke rekenmachine gebruiken, geen grafische. Achterin het tentamen staat een <button class="linkbtn" type="button" data-formulelijst>formulelijst</button>.</p>
      </section>`;
    zoeken();
  }

  function zoeken() {
    const inp = $('zoek'), res = $('zoek-res'), items = VAK.volgorde.map(id => ({ id, tekst: zoektekst(id) }));
    const toon = () => {
      const q = inp.value.trim();
      if (!q) { res.hidden = true; res.innerHTML = ''; return; }
      const ws = norm(q).split(/\s+/).filter(Boolean);
      const inTitel = x => ws.every(w => norm(VAK.vaardigheden[x.id].titel).includes(w)) ? 0 : 1;
      const hits = items.filter(x => ws.every(w => x.tekst.includes(w))).sort((a, b) => inTitel(a) - inTitel(b)).slice(0, 8);
      res.hidden = false;
      res.innerHTML = hits.length ? `<ul>${hits.map(({ id }) => { const h = VAK.hoofdstukVan(id); return `
        <li><span class="zr-t"><b>${VAK.vaardigheden[id].titel}</b><small><span style="color:${h.kleur}">●</span> ${h.titel}</small></span>
          <span class="zr-act"><a class="btn" href="leren.html?v=${id}">Les</a><a class="btn primary" href="onderwerp.html?v=${id}">Oefen ${arrow}</a></span></li>`; }).join('')}</ul>`
        : `<p class="zr-leeg">We vinden niets voor "${esc(q)}". Probeer een ander woord, of bekijk <a href="onderwerpen.html">alle onderwerpen</a>.</p>`;
    };
    inp.addEventListener('input', toon);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = res.querySelector('a.btn.primary'); if (a) location.href = a.href; } });
  }

  /* ---------- Oefenen per onderwerp: overzicht per hoofdstuk ---------- */
  function renderOnderwerpen() {
    const el = $('onderwerpen'), g = gemaakt();
    el.innerHTML = `
      <section class="vg-top">
        <div><span class="eyebrow">Route 2</span><h1 class="vg-h">Oefenen per onderwerp</h1>
          <p class="hub-sub">Kies een onderwerp. Je oefent met vragen die echt op het tentamen zijn gevraagd, en met extra oefensommen als je verder wilt.</p></div>
        ${zoekveld('zoek-vg', 'Zoek een onderwerp')}
        <div class="legend-st">${['kan', 'bijna', 'lastig', 'nieuw'].map(k => `<span class="st st-${k}">${S[k].teken} ${S[k].kort}</span>`).join('')}</div>
      </section>
      <p class="zr-leeg" id="vg-leeg" hidden></p>
      ${VAK.hoofdstukken.map((h, hi) => {
        const ids = h.groepen.flatMap(gr => gr.ids), kan = ids.filter(x => stOf(x) === 'kan').length;
        return `<section class="vg-block" data-h="${h.id}" style="--c:${h.kleur};--s:${h.zacht}">
          <div class="vg-head"><b><span class="hs-nr">${hi + 1}</span>${h.titel}</b><span>${kan} van ${ids.length} onder de knie</span></div>
          ${h.groepen.map(gr => `${gr.titel ? `<h3 class="hs-groep" data-groep>${gr.titel}</h3>` : ''}<ul class="vg-list">${gr.ids.map(id => {
            const r = rec(id), st = stOf(id), tv = tvVoor(id), af = tv.filter(x => g[x]).length;
            return `<li data-zoek="${esc(zoektekst(id))}"><span class="st st-${st}">${S[st].teken} ${S[st].kort}</span>${r.n ? dots(r.r) : ''}
              <a class="vg-name" href="onderwerp.html?v=${id}">${VAK.vaardigheden[id].titel}<small>${tv.length ? `${tv.length} tentamen${tv.length === 1 ? 'vraag' : 'vragen'}${af ? ` · ${af} gemaakt` : ''}` : 'Extra oefensommen'}</small></a>
              <span class="vg-act"><a class="btn primary" href="onderwerp.html?v=${id}">Oefen ${arrow}</a></span></li>`; }).join('')}</ul>`).join('')}
        </section>`;
      }).join('')}`;

    const inp = $('zoek-vg'), leeg = $('vg-leeg');
    inp.addEventListener('input', () => {
      const ws = norm(inp.value).split(/\s+/).filter(Boolean);
      let n = 0;
      el.querySelectorAll('.vg-block').forEach(b => {
        let zicht = 0;
        b.querySelectorAll('.vg-list').forEach(ul => {
          let z = 0;
          ul.querySelectorAll('li').forEach(li => { const ok = ws.every(w => li.dataset.zoek.includes(w)); li.hidden = !ok; z += ok; });
          ul.hidden = !z; const kop = ul.previousElementSibling; if (kop && kop.matches('[data-groep]')) kop.hidden = !z;
          zicht += z;
        });
        b.hidden = !zicht; n += zicht;
      });
      leeg.hidden = n > 0;
      if (!n) leeg.innerHTML = `We vinden niets voor "${esc(inp.value.trim())}". Probeer een ander woord.`;
    });
  }

  const render = () => { if ($('vak')) renderVak(); if ($('onderwerpen')) renderOnderwerpen(); };
  Voortgang.onChange(render);
  render();
  Account.init({ courses: [...VAK.onderdelen.map(o => `${VAK.id}-${o.id}`), `${VAK.id}-lessen`, `${VAK.id}-tentamens`, `${VAK.id}-tentamenvragen`], root: '../' });
})();
