/*
 * Tentamens oefenen: het overzicht (wiskunde-a/tentamens.html) en één voorbeeldtentamen maken (wiskunde-a/tentamen.html?t=<nr>).
 *
 * Twee manieren (zie GLOSSARY.md): Met hulp (geen tijd, per deelvraag een tip en de uitwerking, meteen jezelf punten geven)
 * en Voor het echt (timer met de officiële duur, geen tips; daarna nakijken met de uitwerking).
 * Een sessie (antwoorden, punten, resterende tijd, waar je was) staat in Voortgang, cursus '<vak>-tentamens', prefs.sessies,
 * zodat je verder kunt als je het tabblad sluit. De timer loopt niet door als de pagina dicht is.
 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const back = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
  const klok = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = Voortgang.cursus(`${VAK.id}-tentamens`);
  const sessies = () => C.prefs.sessies || {};
  const cijfers = () => C.prefs.cijfers || {};
  const uren = min => (min % 60 ? `${Math.floor(min / 60)} uur en ${min % 60} minuten` : `${min / 60} uur`);

  /* =================== overzicht =================== */
  function renderOverzicht() {
    const el = $('tentamens'), lijst = [...TW.index()].sort((a, b) => b.nr - a.nr), cf = cijfers(), ss = sessies();
    const kaart = (t, i) => {
      const best = cf[t.nr], bezig = ss[`T${t.nr}`] && ss[`T${t.nr}`].fase !== 'klaar';
      if (!t.beschikbaar) return `<div class="card tk tk-later" style="--i:${Math.min(i, 8)}"><span class="tk-datum">${TW.Hoofd(t.datum)}</span><span class="tk-meta">${uren(t.duur)} · ${t.opgaven} opgaven · ${t.punten} punten</span><span class="pill zacht">Komt binnenkort</span></div>`;
      return `<a class="card tk" href="tentamen.html?t=${t.nr}" style="--i:${Math.min(i, 8)}">
        <span class="tk-datum">${TW.Hoofd(t.datum)}</span>
        <span class="tk-meta">${uren(t.duur)} · ${t.opgaven} opgaven · ${t.punten} punten</span>
        <span class="tk-chips">${t.uitschieter ? '<span class="pill zacht">Korter tentamen</span>' : ''}${bezig ? '<span class="pill amber">Bezig</span>' : ''}${best !== undefined ? `<span class="pill groen">Beste cijfer ${TW.komma(best)}</span>` : ''}</span>
        <span class="tk-go">${bezig ? 'Ga verder' : best !== undefined ? 'Opnieuw maken' : 'Maak dit tentamen'} ${arrow}</span></a>`;
    };
    el.innerHTML = `
      <section class="vg-top">
        <div><span class="eyebrow">Route 3</span><h1 class="vg-h">Tentamens oefenen</h1>
          <p class="hub-sub">Maak een heel voorbeeldtentamen van de CCVX. Kies daarna of je het <b>met hulp</b> doet, of <b>voor het echt</b> met een timer. Aan het eind kijk je jezelf na met de uitwerking van de CCVX.</p></div>
      </section>
      <section class="tk-grid">${lijst.map(kaart).join('')}</section>
      <a class="card beta-card" href="oefenen.html?o=tentamen" style="--i:3">
        <span><span class="pill paars">Bèta</span><b>Laat een nieuw tentamen maken</b><span>Een oefententamen met nieuwe opgaven die Oefenlab zelf maakt, in de stijl van het tentamen en elke keer anders. Deze functie is nog in ontwikkeling.</span></span>${arrow}</a>
      ${TW.bron('Voorbeeldtentamens en uitwerkingen: CCVX')}`;
  }

  /* =================== één tentamen =================== */
  const nr = Number(new URLSearchParams(location.search).get('t'));
  const key = `T${nr}`;
  let T = null, s = null, timer = null, opslaanTimer = null;

  const leeg = modus => ({ modus, fase: 'maken', opg: 0, antwoorden: {}, scores: {}, rest: modus === 'echt' ? T.duur * 60 : null, gestart: Date.now() });
  const bewaar = (meteen = false) => {
    clearTimeout(opslaanTimer);
    const doe = () => C.setPrefs({ sessies: { ...sessies(), [key]: s } });
    meteen ? doe() : (opslaanTimer = setTimeout(doe, 400));
  };
  const dvs = () => T.opgaven.flatMap(o => o.deelvragen.map(d => ({ o, d, k: `${o.nr}${d.deel}` })));
  const punten = () => dvs().reduce((t, x) => t + (s.scores[x.k] || 0), 0);
  const tijd = sec => { const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), ss = sec % 60; return `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };

  function kop(titel, sub) {
    $('h-sub').textContent = `${VAK.titel} · ${titel}`;
  }

  function renderKies() {
    const el = $('tentamen'), oud = sessies()[key], t = TW.index().find(x => x.nr === nr);
    kop(`Tentamen ${TW.kortDatum(T.datum)}`, 'Tentamens oefenen');
    el.innerHTML = `
      <a class="backlink btn ghost" href="tentamens.html">${back}Alle tentamens</a>
      <section class="vg-top">
        <div><span class="eyebrow">Voorbeeldtentamen</span><h1 class="vg-h">${TW.Hoofd(T.datum)}</h1>
          <p class="hub-sub">${uren(T.duur)} · ${T.opgaven.length} opgaven · ${TW.totaal(T)} punten${t && t.uitschieter ? ' · dit tentamen was korter dan normaal' : ''}. ${Number.isInteger(T.cijfer.deler) ? `Je cijfer is je aantal punten gedeeld door ${T.cijfer.deler}, plus ${T.cijfer.plus}.` : 'Je cijfer reken je uit met de formule van het voorblad: alle punten goed is een 10.'} Met een 5,5 ben je geslaagd.</p></div>
      </section>
      ${oud && oud.fase !== 'klaar' ? `<div class="card verder-card"><span class="eyebrow">Je was hiermee bezig</span><b>${oud.modus === 'echt' ? 'Voor het echt' : 'Met hulp'}${oud.fase === 'nakijken' ? ', aan het nakijken' : oud.rest !== null ? `, nog ${tijd(oud.rest)} over` : ''}</b>
        <div class="row"><button class="btn primary big" type="button" id="b-verder">Ga verder waar je was ${arrow}</button><button class="btn big ghost" type="button" id="b-opnieuw">Opnieuw beginnen</button></div></div>` : ''}
      <section class="modus-grid">
        <button class="card modus" type="button" data-modus="hulp" style="--c:#1f9d55;--s:#e8f8ef">
          <span class="eyebrow" style="color:#1f9d55">Rustig oefenen</span><b>Met hulp</b>
          <ul><li>Geen tijdslimiet</li><li>Bij elke vraag een tip: de les en naslag van het onderwerp</li><li>Bekijk de uitwerking wanneer je wilt, en geef jezelf meteen punten</li></ul>
          <span class="btn primary">Start met hulp ${arrow}</span></button>
        <button class="card modus" type="button" data-modus="echt" style="--c:#1b1d2a;--s:#eceef4">
          <span class="eyebrow">Zoals op de dag zelf</span><b>Voor het echt</b>
          <ul><li>Een timer van ${uren(T.duur)}</li><li>Geen tips en geen uitwerkingen</li><li>Daarna kijk je jezelf na met de uitwerking van de CCVX en zie je je cijfer</li></ul>
          <span class="btn primary">Start voor het echt ${arrow}</span></button>
      </section>
      <p class="note">Werk je antwoorden uit op papier, zoals op het tentamen. In de antwoordvakjes zet je je eindantwoord of een korte aantekening. Een gewone wetenschappelijke rekenmachine en de <button class="linkbtn" type="button" data-formulelijst>formulelijst</button> mag je gebruiken.</p>
      ${TW.bron('Tentamen en uitwerkingen: CCVX')}`;
    el.querySelectorAll('[data-modus]').forEach(b => b.onclick = () => {
      if (oud && oud.fase !== 'klaar' && !confirm('Je bent al met dit tentamen bezig. Wil je opnieuw beginnen? Je antwoorden van de vorige keer gaan dan weg.')) return;
      s = leeg(b.dataset.modus); bewaar(true); renderMaken();
    });
    if ($('b-verder')) $('b-verder').onclick = () => { s = { ...oud }; s.fase === 'nakijken' ? renderNakijken() : renderMaken(); };
    if ($('b-opnieuw')) $('b-opnieuw').onclick = () => { const ss = { ...sessies() }; delete ss[key]; C.setPrefs({ sessies: ss }); renderKies(); };
  }

  /* ---------- maken ---------- */
  function renderMaken() {
    const echt = s.modus === 'echt', o = T.opgaven[s.opg];
    document.body.classList.add('tentamen-bezig');
    kop(`Tentamen ${TW.kortDatum(T.datum)}`, echt ? 'Voor het echt' : 'Met hulp');
    const el = $('tentamen');
    el.innerHTML = `
      <div class="tm-balk">
        <nav class="tm-opg" aria-label="Opgaven">${T.opgaven.map((x, i) => { const klaar = x.deelvragen.every(d => (s.antwoorden[`${x.nr}${d.deel}`] || '').trim()); return `<button type="button" data-opg="${i}" aria-current="${i === s.opg ? 'step' : 'false'}" class="${klaar ? 'klaar' : ''}">${x.nr}</button>`; }).join('')}</nav>
        <span class="tm-sp"></span>
        ${echt ? `<span class="tm-klok" id="klok" role="timer" aria-live="off">${klok}<b>${tijd(s.rest)}</b></span>` : `<span class="pill groen">Met hulp</span>`}
        <button class="btn" type="button" data-formulelijst>Formulelijst</button>
        <button class="btn primary" type="button" id="b-inleveren">${echt ? 'Inleveren' : 'Klaar'}</button>
      </div>
      <article class="tm-opgave">
        <span class="eyebrow">Opgave ${o.nr} van ${T.opgaven.length}</span>
        <h1>${o.titel}</h1>
        ${o.instructie ? `<div class="info-box tt"><b>Algemene aanwijzing</b>${o.instructie}</div>` : ''}
        ${o.intro ? `<div class="tt">${o.intro}</div>` : ''}
        ${o.deelvragen.map(d => {
          const k = `${o.nr}${d.deel}`, ow = TW.onderwerp(nr, o.nr, d.deel), v = ow && VAK.vaardigheden[ow];
          return `${d.voor ? `<div class="tt">${d.voor}</div>` : ''}
          <section class="card tm-dv" id="dv-${k}">
            <div class="tv-vraag tt"><span class="tv-nr">${d.deel}</span><div>${d.tekst}</div><span class="pill">${d.punten} ${d.punten === 1 ? 'punt' : 'punten'}</span></div>
            <label class="tm-antw"><span>Jouw antwoord</span><textarea rows="2" data-antw="${k}" placeholder="Je eindantwoord of een korte aantekening">${esc(s.antwoorden[k] || '')}</textarea></label>
            ${echt ? '' : `<div class="tv-act">
              ${v ? `<button class="btn" type="button" data-tip="${k}">Tip</button>` : ''}
              <button class="btn" type="button" data-uitw="${k}">Bekijk de uitwerking</button></div>
              ${v ? `<div class="tm-tip" id="tip-${k}" hidden><b>Deze vraag gaat over: ${v.titel}</b><p>${v.herken || v.hover}</p><p><a href="leren.html?v=${ow}" target="_blank" rel="noopener">Open de les</a> · <a href="naslag.html#${ow}" target="_blank" rel="noopener">Open de naslag</a></p></div>` : ''}
              <div class="tv-uitw tt" id="u-${k}" ${s.scores[k] !== undefined ? '' : 'hidden'}><h3>Uitwerking</h3>${d.uitwerking}<div class="tm-geef"><b>Hoeveel punten geef je jezelf?</b>${TW.scoreKnoppen(k, d.punten, s.scores[k])}</div></div>`}
          </section>`;
        }).join('')}
        <div class="tm-nav">
          ${s.opg > 0 ? `<button class="btn big" type="button" data-opg="${s.opg - 1}">${back}Vorige opgave</button>` : '<span></span>'}
          ${s.opg < T.opgaven.length - 1 ? `<button class="btn primary big" type="button" data-opg="${s.opg + 1}">Volgende opgave ${arrow}</button>` : `<button class="btn primary big" type="button" id="b-inleveren2">${echt ? 'Inleveren en nakijken' : 'Klaar, bekijk je cijfer'} ${arrow}</button>`}
        </div>
      </article>
      ${TW.bron('Tentamen en uitwerkingen: CCVX')}`;
    TW.bronFiguren(el); Wiskunde.zet(el);
    el.querySelectorAll('[data-antw]').forEach(t => t.addEventListener('input', () => { s.antwoorden[t.dataset.antw] = t.value; bewaar(); }));
    el.querySelectorAll('[data-opg]').forEach(b => b.onclick = () => { s.opg = +b.dataset.opg; bewaar(true); renderMaken(); window.scrollTo(0, 0); });
    el.querySelectorAll('[data-tip]').forEach(b => b.onclick = () => { const t = $(`tip-${b.dataset.tip}`); t.hidden = !t.hidden; });
    el.querySelectorAll('[data-uitw]').forEach(b => b.onclick = () => { const u = $(`u-${b.dataset.uitw}`); u.hidden = !u.hidden; b.textContent = u.hidden ? 'Bekijk de uitwerking' : 'Verberg de uitwerking'; });
    scoreKlik(el);
    const inleveren = () => {
      const open = dvs().filter(x => !(s.antwoorden[x.k] || '').trim()).length;
      if (echt && !confirm(open ? `Je hebt nog ${open} ${open === 1 ? 'vraag' : 'vragen'} zonder antwoord. Wil je toch inleveren en gaan nakijken?` : 'Wil je inleveren en gaan nakijken?')) return;
      stopKlok();
      echt ? (s.fase = 'nakijken', bewaar(true), renderNakijken()) : klaar();
    };
    $('b-inleveren').onclick = inleveren; if ($('b-inleveren2')) $('b-inleveren2').onclick = inleveren;
    if (echt) startKlok();
  }

  function scoreKlik(el) {
    el.querySelectorAll('[data-score]').forEach(b => b.onclick = () => {
      s.scores[b.dataset.score] = +b.dataset.p; bewaar(true);
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b));
      if ($('tm-tot')) $('tm-tot').innerHTML = totaalHTML();
    });
  }

  function startKlok() {
    stopKlok();
    let laatst = Date.now();
    timer = setInterval(() => {
      const nu = Date.now(), dt = Math.floor((nu - laatst) / 1000);
      if (dt < 1) return;
      laatst += dt * 1000; s.rest = Math.max(0, s.rest - dt); // de rest van een seconde telt bij de volgende tik
      const k = $('klok'); if (k) { k.querySelector('b').textContent = tijd(s.rest); k.classList.toggle('bijna', s.rest <= 600); }
      if (s.rest % 15 === 0) bewaar(true);
      if (!s.rest) { stopKlok(); s.fase = 'nakijken'; s.tijdOm = true; bewaar(true); renderNakijken(); }
    }, 250);
  }
  function stopKlok() { clearInterval(timer); timer = null; }
  addEventListener('pagehide', () => { if (s && T) bewaar(true); });

  /* ---------- nakijken (na Voor het echt) ---------- */
  const totaalHTML = () => { const p = punten(), c = TW.cijfer(T, p); return `<b>${p}</b> van ${TW.totaal(T)} punten · cijfer <b class="${c >= 5.5 ? 'gs' : ''}">${TW.komma(c.toFixed(1))}</b>`; };
  function renderNakijken() {
    document.body.classList.add('tentamen-bezig');
    kop(`Tentamen ${TW.kortDatum(T.datum)}`, 'Nakijken');
    const el = $('tentamen'), alles = dvs(), gedaan = alles.filter(x => s.scores[x.k] !== undefined).length;
    el.innerHTML = `
      <div class="tm-balk"><b class="tm-balk-t">Nakijken</b><span class="tm-sp"></span><span class="tm-tot" id="tm-tot">${totaalHTML()}</span><button class="btn primary" type="button" id="b-klaar">Klaar met nakijken</button></div>
      <section class="vg-top">
        <div><span class="eyebrow">${s.tijdOm ? 'De tijd is om' : 'Ingeleverd'}</span><h1 class="vg-h">Kijk je antwoorden na</h1>
          <p class="hub-sub">Vergelijk bij elke vraag je antwoord met de uitwerking van de CCVX. Kijk ook naar je berekening op papier: op het tentamen krijg je punten voor de stappen. Geef jezelf dan eerlijk punten.</p></div>
      </section>
      ${T.opgaven.map(o => `<section class="nk-opg"><h2>Opgave ${o.nr}: ${o.titel}</h2>${o.deelvragen.map(d => {
        const k = `${o.nr}${d.deel}`;
        return `<article class="card nk" id="dv-${k}">
          <div class="tv-vraag tt"><span class="tv-nr">${d.deel}</span><div>${d.tekst}</div><span class="pill">${d.punten} ${d.punten === 1 ? 'punt' : 'punten'}</span></div>
          <div class="nk-twee"><div class="nk-jij"><h3>Jouw antwoord</h3><p>${(s.antwoorden[k] || '').trim() ? esc(s.antwoorden[k]).replace(/\n/g, '<br>') : '<i>Geen antwoord ingevuld</i>'}</p></div>
            <div class="tv-uitw tt"><h3>Uitwerking</h3>${d.uitwerking}</div></div>
          <div class="tm-geef"><b>Hoeveel punten geef je jezelf?</b>${TW.scoreKnoppen(k, d.punten, s.scores[k])}</div>
        </article>`; }).join('')}</section>`).join('')}
      <div class="tm-nav"><span class="note">${gedaan} van ${alles.length} vragen nagekeken</span><button class="btn primary big" type="button" id="b-klaar2">Klaar, bekijk je cijfer ${arrow}</button></div>
      ${TW.bron('Tentamen en uitwerkingen: CCVX')}`;
    TW.bronFiguren(el); Wiskunde.zet(el);
    scoreKlik(el);
    const af = () => {
      const open = dvs().filter(x => s.scores[x.k] === undefined).length;
      if (open && !confirm(`Je hebt ${open} ${open === 1 ? 'vraag' : 'vragen'} nog geen punten gegeven. Die tellen als 0 punten. Toch afronden?`)) return;
      klaar();
    };
    $('b-klaar').onclick = af; $('b-klaar2').onclick = af;
    window.scrollTo(0, 0);
  }

  /* ---------- resultaat ---------- */
  function klaar() {
    stopKlok();
    const p = punten(), tot = TW.totaal(T), c = TW.cijfer(T, p);
    s.fase = 'klaar'; s.klaar = Date.now(); bewaar(true);
    C.examDone(key, p, tot);
    const cf = cijfers(); C.setPrefs({ cijfers: { ...cf, [nr]: Math.max(c, cf[nr] || 0) } });
    // per onderwerp: hoeveel punten liet je liggen?
    const mis = {};
    dvs().forEach(x => { const ow = TW.onderwerp(nr, x.o.nr, x.d.deel); if (!ow) return; mis[ow] = (mis[ow] || 0) + x.d.punten - (s.scores[x.k] || 0); });
    const top = Object.entries(mis).filter(([, m]) => m > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
    document.body.classList.remove('tentamen-bezig');
    kop(`Tentamen ${TW.kortDatum(T.datum)}`, 'Je resultaat');
    $('tentamen').innerHTML = `
      <section class="card resultaat ${c >= 5.5 ? 'gehaald' : ''}">
        <span class="eyebrow">${s.modus === 'echt' ? 'Voor het echt' : 'Met hulp'}</span>
        <span class="res-cijfer">${TW.komma(c.toFixed(1))}</span>
        <b>${c >= 5.5 ? 'Dit tentamen had je gehaald.' : 'Nog niet gehaald, maar je weet nu waar je moet oefenen.'}</b>
        <span class="note">${p} van ${tot} punten</span>
      </section>
      ${top.length ? `<section><div class="section-h"><h2>Hier kun je het meeste winnen</h2></div>
        <ul class="vg-list winst">${top.map(([ow, m]) => { const h = VAK.hoofdstukVan(ow); return `<li><span class="vg-name">${VAK.vaardigheden[ow].titel}<small><span style="color:${h.kleur}">●</span> ${h.titel} · ${m} ${m === 1 ? 'punt' : 'punten'} laten liggen</small></span><span class="vg-act"><a class="btn" href="leren.html?v=${ow}">Les</a><a class="btn primary" href="onderwerp.html?v=${ow}">Oefen</a></span></li>`; }).join('')}</ul></section>` : ''}
      <div class="row"><a class="btn primary big" href="tentamens.html">Naar alle tentamens ${arrow}</a><button class="btn big" type="button" id="b-terugkijk">Bekijk je antwoorden nog eens</button></div>`;
    $('b-terugkijk').onclick = () => { s.fase = 'nakijken'; renderNakijken(); };
    window.scrollTo(0, 0);
  }

  /* =================== start =================== */
  if ($('tentamens')) renderOverzicht();
  if ($('tentamen')) {
    const t = TW.index().find(x => x.nr === nr);
    if (!t || !t.beschikbaar) location.replace('tentamens.html');
    else TW.laad([nr]).then(TT => { T = TT[key]; renderKies(); }).catch(() => { $('tentamen').innerHTML = '<p class="note">Dit tentamen kon niet worden geladen. Ververs de pagina en probeer het opnieuw.</p>'; });
  }
  Account.init({ courses: [`${VAK.id}-tentamens`], root: '../' });
})();
