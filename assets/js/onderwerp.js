/*
 * Oefenen per onderwerp: de pagina van één onderwerp (wiskunde-a/onderwerp.html?v=<id>).
 * Twee tabbladen: Tentamenvragen (deelvragen uit de voorbeeldtentamens met dit onderwerp als hoofdvaardigheid, daarna die met
 * dit onderwerp als nevenvaardigheid ('komt ook voor'), met het
 * verhaal van de opgave, de uitwerking en de algemene aanwijzing achter een i-knop) en Extra oefenen (de oefensommen van de bouwers, in de trainer: zonder hulp #zelf- of met hulp #oefen-).
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const id = new URLSearchParams(location.search).get('v');
  const v = VAK.vaardigheden[id];
  const main = $('onderwerp');
  if (!v) { location.replace('onderwerpen.html'); return; }
  const h = VAK.hoofdstukVan(id), od = VAK.onderdelen.find(o => o.id === v.onderdeel);
  const GV = Voortgang.cursus(`${VAK.id}-tentamenvragen`);
  const gemaakt = () => GV.prefs.gemaakt || {};
  const rec = Voortgang.cursus(`${VAK.id}-${od.id}`).topic(id), st = Voortgang.status(rec);
  const S = Voortgang.STATUS;
  // nieuwste tentamen eerst; alleen tentamens die al in onze stijl op de site staan
  const lijst = neven => TW.index().filter(t => t.beschikbaar).sort((a, b) => b.nr - a.nr)
    .flatMap(t => t.deelvragen.filter(d => (neven ? (d[5] || []).includes(id) : d[4] === id))
      .map(d => ({ nr: t.nr, datum: t.datum, opg: d[1], deel: d[2], punten: d[3], key: `T${t.nr}-${d[0]}`, neven })));
  const vragen = [...lijst(false), ...lijst(true)], nHoofd = vragen.filter(q => !q.neven).length, nNeven = vragen.length - nHoofd;
  const nogNiet = TW.index().filter(t => !t.beschikbaar && t.deelvragen.some(d => d[4] === id || (d[5] || []).includes(id))).length;
  let tab = new URLSearchParams(location.search).get('tab') || (vragen.length ? 'tentamen' : 'extra');

  document.title = `${v.titel.replace(/­/g, '')} · CCVX ${VAK.titel} oefenen · Oefenlab`;
  { // vast adres en beschrijving voor zoekmachines en bij delen
    const zet = (tag, sleutel, naam, attr, w) => { let e = document.head.querySelector(`${tag}[${sleutel}="${naam}"]`); if (!e) { e = document.createElement(tag); e.setAttribute(sleutel, naam); document.head.appendChild(e); } e.setAttribute(attr, w); };
    const url = location.origin + location.pathname + '?v=' + encodeURIComponent(id), besch = `${v.titel.replace(/\u00AD/g, '')}: ${v.kort} Oefen met tentamenvragen en extra sommen voor het CCVX-tentamen ${VAK.titel}.`;
    zet('link', 'rel', 'canonical', 'href', url);
    zet('meta', 'name', 'description', 'content', besch);
    zet('meta', 'property', 'og:url', 'content', url);
    zet('meta', 'property', 'og:title', 'content', document.title);
    zet('meta', 'property', 'og:description', 'content', besch);
  }
  document.documentElement.style.setProperty('--hc', h.kleur); document.documentElement.style.setProperty('--hs', h.zacht);

  main.innerHTML = `
    <a class="backlink btn ghost" href="onderwerpen.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Alle onderwerpen</a>
    <section class="ow-head" style="--c:${h.kleur};--s:${h.zacht}">
      <div>
        <span class="eyebrow" style="color:${h.kleur}">${h.titel}</span>
        <h1>${v.titel}</h1>
        <p class="hub-sub">${v.hover}</p>
        <div class="ow-act">
          <a class="btn" href="leren.html?v=${id}">Les</a>
          <a class="btn" href="naslag.html#${id}">Naslag</a>
          <button class="btn" type="button" data-formulelijst>Formulelijst</button>
          <span class="st st-${st}">${S[st].teken} ${S[st].label}</span>
        </div>
      </div>
    </section>
    <div class="tabs" role="tablist">
      <button role="tab" type="button" id="tab-tentamen" aria-selected="${tab === 'tentamen'}" ${vragen.length ? '' : 'disabled'}>Tentamenvragen <span class="tel">${vragen.length}</span></button>
      <button role="tab" type="button" id="tab-extra" aria-selected="${tab === 'extra'}">Extra oefenen</button>
    </div>
    <section id="paneel-tentamen" role="tabpanel" ${tab === 'tentamen' ? '' : 'hidden'}></section>
    <section id="paneel-extra" role="tabpanel" ${tab === 'extra' ? '' : 'hidden'}></section>`;

  /* ---------- Extra oefenen ---------- */
  const hulp = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';
  const pen = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
  $('paneel-extra').innerHTML = `
    <p class="note tv-intro">Nieuwe sommen zoals op het tentamen, met steeds andere getallen en verhalen. Kies hoe je wilt oefenen.</p>
    <div class="extra-keuze">
      <a class="card extra-optie" href="oefenen.html?o=${od.id}#zelf-${id}">
        <span class="extra-ic">${pen}</span>
        <span><b>Zonder hulp</b><span>Je krijgt een som, werkt hem uit op papier en vult je eindantwoord in. We kijken het meteen na. Daarna zie je de hele uitwerking.</span></span>${arrow}
      </a>
      <a class="card extra-optie" href="oefenen.html?o=${od.id}#oefen-${id}">
        <span class="extra-ic">${hulp}</span>
        <span><b>Met hulp</b><span>We lossen de som stap voor stap samen op. Loop je vast, dan krijg je een tip of uitleg. Handig als het onderwerp nog niet helemaal zit.</span></span>${arrow}
      </a>
    </div>
    ${rec.n ? `<p class="note">Je hebt hier ${rec.n} ${rec.n === 1 ? 'som' : 'sommen'} gemaakt, ${rec.c} zonder hulp.</p>` : ''}
    <p class="note">Wil je het onderwerp eerst (opnieuw) uitgelegd krijgen? Volg dan de <a href="leren.html?v=${id}">les</a>.</p>`;

  /* ---------- Tentamenvragen ---------- */
  // één vraag tegelijk, met een nummerbalk en vorige/volgende; #T22-3b opent die vraag direct
  let TT = null, cur = Math.max(0, vragen.findIndex(q => `#${q.key}` === location.hash));
  function renderVragen(T) {
    TT = T || TT;
    const g = gemaakt(), af = vragen.filter(q => g[q.key]).length, q = vragen[cur];
    const opg = TT[`T${q.nr}`].opgaven.find(o => o.nr === q.opg), d = opg.deelvragen.find(x => x.deel === q.deel);
    // alleen de gegevens die bij deze deelvraag horen; de hele opgave kan de leerling openklappen
    const cx = (window.TENTAMENCONTEXT || {})[q.key] || {}, verberg = cx.weg || [];
    const ctx = TW.context(opg, q.deel, verberg);
    // eerdere deelvragen waarop deze vraag voortbouwt: de vraag, en het antwoord om open te klappen
    const eerder = (cx.eerder || []).map(l => opg.deelvragen.find(x => x.deel === l)).filter(Boolean);
    // de algemene aanwijzing staat bij opgave 1, maar geldt voor het hele tentamen
    const instructie = TT[`T${q.nr}`].opgaven[0].instructie || '';
    $('paneel-tentamen').innerHTML = `
      <p class="note tv-intro">${vragen.length === 1 ? 'Deze vraag is' : `Deze ${vragen.length} vragen zijn`} echt op een CCVX-tentamen gevraagd, de nieuwste eerst.${nNeven ? ` ${nHoofd ? `Bij de eerste ${nHoofd === 1 ? 'vraag' : nHoofd} gaat het vooral om dit onderwerp. ` : ''}Bij ${nHoofd ? 'de andere ' : ''}${nNeven === 1 ? 'één vraag' : `${nNeven} vragen`} heb je het onderweg nodig, als tussenstap in een grotere vraag.` : ''} Maak de vraag eerst zelf op papier. Kijk daarna naar de uitwerking.</p>
      ${vragen.length > 1 ? `<nav class="tv-pager" aria-label="Kies een vraag">${vragen.map((x, i) => `<button type="button" data-ga="${i}" class="${g[x.key] ? 'af' : ''}" aria-current="${i === cur ? 'true' : 'false'}" aria-label="Vraag ${i + 1}${g[x.key] ? ', gemaakt' : ''}">${i + 1}</button>`).join('')}<span class="tv-telling">${af} van ${vragen.length} gemaakt</span></nav>` : ''}
      <article class="card tv" id="${q.key}">
        <header class="tv-kop"><span class="tv-bron">Vraag ${cur + 1} van ${vragen.length} · ${TW.Hoofd(TW.kortDatum(q.datum))}, opgave ${q.opg}${q.deel}</span>${q.neven ? '<span class="pill">Komt ook voor</span>' : ''}<span class="pill">${q.punten} ${q.punten === 1 ? 'punt' : 'punten'}</span>
          ${instructie ? `<button type="button" class="info-knop" data-info="${q.key}" aria-expanded="false" aria-controls="info-${q.key}" title="Wat betekent algebraïsch uitwerken?" aria-label="Algemene aanwijzing: wat betekent algebraïsch uitwerken?">i</button>` : ''}
          <button type="button" class="gemaakt${g[q.key] ? ' aan' : ''}" data-gemaakt="${q.key}" aria-pressed="${!!g[q.key]}">${check}<span>${g[q.key] ? 'Gemaakt' : 'Markeer als gemaakt'}</span></button></header>
        ${instructie ? `<div class="info-box tt" id="info-${q.key}" hidden><b>Algemene aanwijzing van de CCVX</b>${instructie}</div>` : ''}
        ${ctx || verberg.length ? `<div class="tv-ctx tt" id="ctx-${q.key}"${ctx ? '' : ' hidden'}>${ctx}</div>` : ''}
        ${verberg.length ? `<p class="tv-meer"><button type="button" class="linkknop" data-heel="${q.key}">Toon de hele opgave</button> <span>Een deel van het verhaal heb je bij deze vraag niet nodig.</span></p>` : ''}
        ${eerder.length ? `<div class="tv-eerder tt"><p class="tv-eerder-kop">Eerder in deze opgave</p>${eerder.map(e => `<div class="tv-vraag"><span class="tv-nr">${e.deel}</span><div>${e.tekst}<details><summary>Antwoord van vraag ${e.deel}</summary>${e.uitwerking}</details></div></div>`).join('')}</div>` : ''}
        <div class="tv-vraag tt"><span class="tv-nr">${q.deel}</span><div>${d.tekst}</div></div>
        <div class="tv-act"><button class="btn" type="button" data-uitw="${q.key}">Bekijk de uitwerking</button><a class="btn ghost" href="tentamen.html?t=${q.nr}">Dit hele tentamen maken</a></div>
        <div class="tv-uitw tt" id="u-${q.key}" hidden><h3>Uitwerking</h3>${d.uitwerking}</div>
      </article>
      <div class="tm-nav">
        ${cur > 0 ? `<button class="btn big" type="button" data-ga="${cur - 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Vorige vraag</button>` : '<span></span>'}
        ${cur < vragen.length - 1 ? `<button class="btn primary big" type="button" data-ga="${cur + 1}">Volgende vraag ${arrow}</button>` : `<button class="btn big" type="button" data-tab="extra">Verder met extra oefenen ${arrow}</button>`}
      </div>
      ${nogNiet ? `<p class="note">Er ${nogNiet === 1 ? 'komt' : 'komen'} nog vragen bij uit ${nogNiet} ${nogNiet === 1 ? 'ouder tentamen' : 'oudere tentamens'}.</p>` : ''}
      ${TW.bron('Tentamenvragen en uitwerkingen: CCVX')}`;
    TW.bronFiguren($('paneel-tentamen'));
    Wiskunde.zet($('paneel-tentamen'));
  }
  function gaNaar(i) {
    cur = Math.max(0, Math.min(vragen.length - 1, i));
    try { history.replaceState(null, '', `?v=${id}&tab=tentamen#${vragen[cur].key}`); } catch (er) {}
    renderVragen();
    $('tab-tentamen').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  main.addEventListener('click', e => {
    const ga = e.target.closest('[data-ga]');
    if (ga) { gaNaar(+ga.dataset.ga); return; }
    const nt = e.target.closest('[data-tab]');
    if (nt) { $(`tab-${nt.dataset.tab}`).click(); return; }
    const inf = e.target.closest('[data-info]');
    if (inf) { const box = $(`info-${inf.dataset.info}`), open = box.hidden; box.hidden = !open; inf.setAttribute('aria-expanded', open); return; }
    const heel = e.target.closest('[data-heel]');
    if (heel) {
      const q = vragen[cur], opg = TT[`T${q.nr}`].opgaven.find(o => o.nr === q.opg), box = $(`ctx-${q.key}`);
      box.innerHTML = TW.context(opg, q.deel); box.hidden = false; heel.parentElement.remove();
      TW.bronFiguren(box); Wiskunde.zet(box); return;
    }
    const u = e.target.closest('[data-uitw]');
    if (u) { const box = $(`u-${u.dataset.uitw}`); box.hidden = !box.hidden; u.textContent = box.hidden ? 'Bekijk de uitwerking' : 'Verberg de uitwerking'; return; }
    const g = e.target.closest('[data-gemaakt]');
    if (g) {
      const k = g.dataset.gemaakt, nu = { ...gemaakt() };
      if (nu[k]) delete nu[k]; else nu[k] = Date.now();
      GV.setPrefs({ gemaakt: nu });
      renderVragen();
      return;
    }
    const t = e.target.closest('[role=tab]');
    if (t && !t.disabled) {
      tab = t.id.replace('tab-', '');
      main.querySelectorAll('[role=tab]').forEach(b => b.setAttribute('aria-selected', b === t));
      $('paneel-tentamen').hidden = tab !== 'tentamen'; $('paneel-extra').hidden = tab !== 'extra';
      try { history.replaceState(null, '', `?v=${id}&tab=${tab}`); } catch (er) {}
    }
  });

  if (vragen.length) {
    $('paneel-tentamen').innerHTML = '<p class="note">Vragen laden…</p>';
    TW.laad([...new Set(vragen.map(q => q.nr))]).then(renderVragen).catch(() => { $('paneel-tentamen').innerHTML = '<p class="note">De vragen konden niet worden geladen. Ververs de pagina en probeer het opnieuw.</p>'; });
  }
  Account.init({ courses: [`${VAK.id}-tentamenvragen`, `${VAK.id}-${od.id}`], root: '../' });
})();
