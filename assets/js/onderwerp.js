/*
 * Oefenen per onderwerp: de pagina van één onderwerp (wiskunde-a/onderwerp.html?v=<id>).
 * Twee tabbladen: Tentamenvragen (deelvragen uit de voorbeeldtentamens met dit onderwerp als hoofdvaardigheid, met het
 * verhaal van de opgave en de uitwerking) en Extra oefenen (de oefensommen van de bouwers, in de trainer).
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
  const vragen = TW.index().filter(t => t.beschikbaar).sort((a, b) => b.nr - a.nr)
    .flatMap(t => t.deelvragen.filter(d => d[4] === id).map(d => ({ nr: t.nr, datum: t.datum, opg: d[1], deel: d[2], punten: d[3], key: `T${t.nr}-${d[0]}` })));
  const nogNiet = TW.index().filter(t => !t.beschikbaar && t.deelvragen.some(d => d[4] === id)).length;
  let tab = new URLSearchParams(location.search).get('tab') || (vragen.length ? 'tentamen' : 'extra');

  document.title = `${v.titel.replace(/­/g, '')} · Oefenen · ${VAK.titel}`;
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
  $('paneel-extra').innerHTML = `
    <div class="card extra-card">
      <b>Oefen met nieuwe sommen</b>
      <p>Sommen zoals op het tentamen, maar met steeds andere getallen en verhalen. We lossen ze stap voor stap samen op. Loop je vast, dan krijg je een tip of uitleg.</p>
      <div class="row"><a class="btn primary big" href="oefenen.html?o=${od.id}#oefen-${id}">Start met oefenen ${arrow}</a></div>
      ${rec.n ? `<span class="note">Je hebt hier ${rec.n} ${rec.n === 1 ? 'som' : 'sommen'} gemaakt, ${rec.c} zonder hulp.</span>` : ''}
    </div>`;

  /* ---------- Tentamenvragen ---------- */
  // één vraag tegelijk, met een nummerbalk en vorige/volgende; #T22-3b opent die vraag direct
  let TT = null, cur = Math.max(0, vragen.findIndex(q => `#${q.key}` === location.hash));
  function renderVragen(T) {
    TT = T || TT;
    const g = gemaakt(), af = vragen.filter(q => g[q.key]).length, q = vragen[cur];
    const opg = TT[`T${q.nr}`].opgaven.find(o => o.nr === q.opg), d = opg.deelvragen.find(x => x.deel === q.deel);
    const ctx = TW.context(opg, q.deel);
    $('paneel-tentamen').innerHTML = `
      <p class="note tv-intro">${vragen.length === 1 ? 'Deze vraag is' : `Deze ${vragen.length} vragen zijn`} echt op een CCVX-tentamen gevraagd, de nieuwste eerst. Maak de vraag eerst zelf op papier. Kijk daarna naar de uitwerking.</p>
      ${vragen.length > 1 ? `<nav class="tv-pager" aria-label="Kies een vraag">${vragen.map((x, i) => `<button type="button" data-ga="${i}" class="${g[x.key] ? 'af' : ''}" aria-current="${i === cur ? 'true' : 'false'}" aria-label="Vraag ${i + 1}${g[x.key] ? ', gemaakt' : ''}">${i + 1}</button>`).join('')}<span class="tv-telling">${af} van ${vragen.length} gemaakt</span></nav>` : ''}
      <article class="card tv" id="${q.key}">
        <header class="tv-kop"><span class="tv-bron">Vraag ${cur + 1} van ${vragen.length} · ${TW.Hoofd(TW.kortDatum(q.datum))}, opgave ${q.opg}${q.deel}</span><span class="pill">${q.punten} ${q.punten === 1 ? 'punt' : 'punten'}</span>
          <button type="button" class="gemaakt${g[q.key] ? ' aan' : ''}" data-gemaakt="${q.key}" aria-pressed="${!!g[q.key]}">${check}<span>${g[q.key] ? 'Gemaakt' : 'Markeer als gemaakt'}</span></button></header>
        ${ctx ? `<details class="tv-ctx" open><summary>Het verhaal van opgave ${q.opg}: ${opg.titel}</summary><div class="tt">${ctx}</div></details>` : ''}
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
