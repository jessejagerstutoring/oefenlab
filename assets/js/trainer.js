/*
 * De trainer: menu, oefenscherm, feedback en tentamens.
 *
 * Dit bestand weet niets van wiskunde. Alle inhoud komt uit het COURSE-object van het
 * inhoudsbestand dat ervoor geladen wordt, en alle voortgang gaat via Voortgang.
 * Zo draait dezelfde trainer elk onderdeel van elk vak, en ook een heel oefententamen (COURSE.tentamen).
 */
(() => {
  'use strict';
  const C = COURSE;
  const V = Voortgang.cursus(C.id);
  const $ = id => document.getElementById(id);
  const GOAL = 5; // zoveel sommen zonder hulp en een onderwerp telt als "onder de knie"
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // een deelvraag van een tentamenopgave kan een vaardigheid uit een ander onderdeel oefenen
  const topicOf = id => C.topics.find(t => t.id === id) || skillTopic(id);
  function skillTopic(id) {
    const v = typeof VAK !== 'undefined' && VAK.vaardigheden[id];
    if (!v) return null;
    const o = VAK.onderdelen.find(x => x.id === v.onderdeel);
    return { id, title: v.titel, short: v.titel, color: o.kleur, soft: o.zacht };
  }
  const OPG = C.opgaven || {};
  const figHtml = spec => !spec ? '' : spec.soort === 'plot' ? `<figure class="fig">${drawPlot(spec, false, false)}${spec.onderschrift ? `<figcaption>${spec.onderschrift}</figcaption>` : ''}</figure>` : typeof FIGUUR === 'undefined' ? '' : FIGUUR(spec);
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const LEVELS = [['1', 'Basis'], ['2', 'Tentamen'], ['3', 'Pittig']];
  const MODES = [['step', 'Met hulp'], ['self', 'Zonder hulp']];
  /* Feedback in docententaal (zie STIJLGIDS.md, hoofdstuk 8): geen losse lofwoorden. De kop is kort en neutraal; de zin
   * eronder zegt wát er goed of fout was. Warme zinnen alleen op vaste momenten (zie kopGoed). */
  const KOP = {
    goed: 'Klopt',
    hersteld: ['Zie je, zo lukt het wel', 'Nu klopt het', 'Goed dat je doorzette', 'Gelukt, mooi zo'],
    rij: ['Drie goed op rij', 'Je zit lekker in je ritme', 'Dit gaat goed', 'Je hebt het door'],
    fout: 'Nog niet',
  };
  const HIER = location.pathname + location.search; // ?o=kans hoort bij de pagina
  // de oefenmodule opent altijd vanaf de pagina van één onderwerp (Extra oefenen); sluiten gaat daarheen terug
  let TERUG = null;

  const st = {
    view: 'home', source: 'new', topic: 'mix', level: V.prefs.level || '2', mode: V.prefs.mode || 'step',
    exam: null, prob: null, si: 0, tries: 0, helped: new Set(), lines: [], finished: false, gaveUp: false,
    panel: null, lastKey: null, recorded: false,
  };

  /* ---------- iconen en tekeningen ---------- */
  const svg = (d, w = 2.4) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 3.2),
    cross: svg('<path d="M18 6 6 18M6 6l12 12"/>', 3),
    back: svg('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
    bulb: svg('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>', 2.2),
    book: svg('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>', 2.2),
    chart: svg('<path d="M3 3v18h18"/><path d="M7 15c3-8 6-8 11-9"/>', 2.2),
    eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', 2.2),
    flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>',
    redo: svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    flag: svg('<path d="M5 21V4"/><path d="M5 4h12l-2.5 4 2.5 4H5"/>', 2.2),
    vlag: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 2h2.5v20H4z"/><path d="M6.5 3H19l-3 4.5 3 4.5H6.5z"/></svg>',
  };
  const MIX = { id: 'mix', title: 'Alles door elkaar', blurb: 'Een mix, net als op het tentamen', color: C.color || '#1f9d55', soft: '#e8f8ef', art: 'mix' };
  const artFor = t => { const f = ILLUSTRATIE[t.art] || ILLUSTRATIE[t.id]; return f ? f(t.color) : `<span class="sym" style="color:${t.color}">${t.sym || '?'}</span>`; };
  const EA = typeof EXAMENANALYSE !== 'undefined' ? EXAMENANALYSE : null;
  const VK = typeof VAK !== 'undefined' ? VAK : null;
  const examInfo = id => EA && EA.vaardigheden[id] ? EA.vaardigheden[id] : null;
  const skillInfo = id => VK && VK.vaardigheden[id] ? VK.vaardigheden[id] : null;
  // het belangrijkste eerst: vaardigheden die op het tentamen de meeste punten opleveren
  if (EA) C.topics.sort((a, b) => ((examInfo(b.id) || {}).punten || 0) - ((examInfo(a.id) || {}).punten || 0));

  /* ---------- formules zetten ---------- */
  function typeset(el) {
    const MJ = window.MathJax;
    if (MJ && MJ.typesetPromise && MJ.startup && MJ.startup.promise) MJ.startup.promise.then(() => MJ.typesetPromise([el])).then(() => fitWide(el)).catch(() => {});
    else setTimeout(() => typeset(el), 120);
  }
  // Formules breken niet af. Is iets te breed, dan eerst één kolom antwoorden en daarna de formules kleiner.
  function fitWide(root) {
    const over = el => el.scrollWidth > el.clientWidth + 1;
    const sel = '.prompt, .ask, .opt, .fbar-t, .mx, .panel';
    root.querySelectorAll('.opts.two').forEach(g => { if ([...g.children].some(over)) g.classList.remove('two'); });
    const els = [...root.querySelectorAll(sel)];
    if (root.matches && root.matches(sel)) els.push(root);
    els.forEach(el => {
      const mj = [...el.querySelectorAll('mjx-container')];
      mj.forEach(m => m.style.removeProperty('font-size'));
      if (!mj.length || !over(el)) return;
      const base = parseFloat(getComputedStyle(mj[0]).fontSize), parent = parseFloat(getComputedStyle(mj[0].parentElement).fontSize);
      for (let f = 0.94; f >= 0.7 && over(el); f -= 0.06) mj.forEach(m => m.style.setProperty('font-size', (base * f / parent * 100).toFixed(1) + '%', 'important'));
    });
  }
  let fitTimer;
  addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => fitWide(document.body), 150); });

  /* ---------- schermen ---------- */
  function setView(v, push = true) {
    if (v === 'home' && TERUG && st.view !== 'home') { location.replace(TERUG); return; }
    st.view = v;
    ['home', 'practice', 'learn', 'reeks'].forEach(k => { if ($('v-' + k)) $('v-' + k).hidden = v !== k; });
    const prac = v === 'practice';
    $('h-home').hidden = prac; $('h-close').hidden = !prac;
    document.body.classList.toggle('oefent', prac);
    if (v === 'learn' || v === 'reeks') { $('h-home').hidden = false; }
    $('h-bar').hidden = !prac || st.mode !== 'step'; $('h-count').hidden = !prac || st.mode !== 'step'; $('h-mode').hidden = !prac || st.mode === 'step';
    if (!prac) hideBar();
    if (v === 'home') renderHome();
    if (v === 'learn') renderLearn();
    if (v === 'reeks') renderReeks();
    replay($('v-' + v), 'view-in');
    window.scrollTo(0, 0);
    if (push) { try { history.pushState({ v }, '', v === 'home' ? HIER : HIER + '#' + ({ practice: 'oefenen', learn: 'uitleg' })[v]); } catch (e) {} }
  }
  addEventListener('popstate', () => setView('home', false));
  $('h-close').onclick = () => { try { if (history.state && history.state.v) return history.back(); } catch (e) {} setView('home', false); };
  function renderStreak(bump) {
    const s = V.stats.s, el = $('h-streak');
    el.hidden = !s;
    el.innerHTML = `${ICON.flame}${s} op rij`;
    el.title = `${s} ${s === 1 ? 'som' : 'sommen'} op rij zonder hulp`;
    if (bump && s) replay(el, 'bump');
  }

  /* ---------- menu ---------- */
  function seg(items, value, attr) {
    return `<div class="seg" role="radiogroup">${items.map(([v, t]) => `<button type="button" role="radio" aria-checked="${v === value}" data-${attr}="${v}">${t}</button>`).join('')}</div>`;
  }
  function dots(r) { return `<span class="dots" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${r && i < r.length ? (r[i] ? 'g' : 'f') : ''}"></i>`).join('')}</span>`; }
  function topicCard(t, i) {
    const pr = t.id === 'mix' ? null : V.topic(t.id), stt = pr ? Voortgang.status(pr) : null, info = examInfo(t.id), sk = skillInfo(t.id);
    const meta = pr ? `<span class="st st-${stt}">${Voortgang.STATUS[stt].teken} ${Voortgang.STATUS[stt].kort}</span>${pr.n ? dots(pr.r) : ''}` : '';
    const tekst = t.id === 'mix' ? 'Alles door elkaar, net als op het tentamen. Goed om te kijken wat je al kunt.' : (sk ? sk.hover : t.blurb || '');
    const learn = t.id !== 'mix' && sk ? `<button type="button" class="topic-learn" data-learn="${t.id}" aria-label="Uitleg: ${t.title}">${ICON.book}</button>` : '';
    return `<div class="card topic reveal-card" style="--i:${i};--c:${t.color};--s:${t.soft}">
      <button type="button" class="topic-go" data-topic="${t.id}" aria-label="Oefen ${t.title}">
        <span class="art" style="--s:${t.soft}">${artFor(t)}</span>
        <b>${t.title}</b><span class="meta">${meta}</span></button>${learn}
      <span class="reveal" aria-hidden="true"><span>${tekst}</span>${info ? `<small>In ${info.tentamensMetNeven || info.tentamens} van de ${EA.tentamens} tentamens</small>` : ''}</span></div>`;
  }
  function nextTopic() { return C.topics.find(t => Voortgang.status(V.topic(t.id)) !== 'kan') || null; }
  function heroCard() {
    const r = V.resume;
    if (r) {
      const t = r.exam ? null : topicOf(r.topic) || MIX;
      const title = r.exam ? ((OPG[r.exam.opg] || {}).titel || 'Tentamenopgave') : t.title;
      const sub = r.exam ? `Je was bij vraag ${r.exam.idx + 1}`
        : r.key && r.mode === 'step' ? `Je was bij stap ${r.si + 1}` : 'Ga verder met een nieuwe som';
      const art = t || { soft: '#fde8f1', color: '#db2777', art: 'mix' };
      return `<div class="card resume" style="--i:1">
        <span class="eyebrow">Ga verder</span>
        <div class="resume-row"><span class="art" style="--s:${art.soft}">${artFor(art)}</span><div><b>${title}</b><span>${sub}</span></div></div>
        <button class="btn primary big" id="b-resume">Verder oefenen ${ICON.arrow}</button></div>`;
    }
    if (!V.stats.n) return `<div class="card resume" style="--i:1">
        <span class="eyebrow">Nieuw hier? Zo werkt het</span>
        <ol class="steps3"><li><i>1</i>Kies hieronder een vaardigheid</li><li><i>2</i>We lossen de som samen op, in kleine stappen</li><li><i>3</i>Je ziet meteen hoe je het op je tentamen opschrijft</li></ol>
        <button class="btn primary big" data-topic="${C.topics[0].id}">Begin met de belangrijkste ${ICON.arrow}</button></div>`;
    const t = nextTopic();
    if (!t) return `<div class="card resume" style="--i:1"><span class="eyebrow">Alles onder de knie</span><b style="font-size:18px">Mooi werk. Klaar voor een heel tentamen?</b><span style="color:var(--muted);font-weight:700">In het oefententamen komen alle onderdelen langs, en je krijgt een cijfer.</span><a class="btn primary big" href="oefenen.html?o=tentamen">Oefententamen maken ${ICON.arrow}</a></div>`;
    const pr = V.topic(t.id), stt = Voortgang.status(pr);
    return `<div class="card resume" style="--i:1">
      <span class="eyebrow">Dit raden we je nu aan</span>
      <div class="resume-row"><span class="art" style="--s:${t.soft}">${artFor(t)}</span><div><b>${t.title}</b><span>${Voortgang.STATUS[stt].label}${pr.n ? ` · ${pr.n} keer geoefend` : ''}</span></div></div>
      <button class="btn primary big" data-topic="${t.id}">Oefen deze vaardigheid ${ICON.arrow}</button></div>`;
  }
  // oefententamen: geen vaardigheden, maar één knop voor een heel tentamen met alle onderdelen
  function renderTentamenHome() {
    const el = $('v-home'), O = OPG.tentamen, best = V.exam('tentamen'), bd = EA && EA.blauwdruk ? EA.blauwdruk.tentamen : null;
    el.innerHTML = `
      <section class="home-hero">
        <div class="hero-t"><h1>Oefententamen</h1><p>Alle onderdelen achter elkaar, zoals op het echte tentamen: ${O.vragen} vragen, ongeveer ${O.punten} punten. Elke keer andere verhalen en getallen.</p></div>
        <div class="card resume" style="--i:1">
          <span class="eyebrow">Zo werkt het</span>
          <ol class="steps3"><li><i>1</i>Kies Zonder hulp als je het echt als tentamen wilt doen</li><li><i>2</i>Werk de opgaven op papier uit en vul je antwoorden in</li><li><i>3</i>Aan het eind zie je je punten en je cijfer, zoals de CCVX het berekent</li></ol>
          <div class="settings" style="margin:4px 0 12px"><span class="setting"><span class="lab">Werkwijze</span>${seg(MODES, st.mode, 'mode')}</span></div>
          <button class="btn primary big" id="b-tent">Start het oefententamen ${ICON.arrow}</button>
          ${best ? `<span style="color:var(--muted);font-weight:700">Je beste score tot nu toe: ${best.best} van ${best.tot} punten</span>` : ''}
        </div>
      </section>
      ${bd ? `<p class="note">De opbouw (${bd.opgaven} opgaven, ${bd.punten} punten) volgt het gewone CCVX-tentamen: de mediaan van ${bd.gewoneTentamens} voorbeeldtentamens.</p>` : ''}`;
    el.querySelectorAll('[data-mode]').forEach(x => x.onclick = () => { st.mode = x.dataset.mode; V.setPrefs({ mode: st.mode }); renderTentamenHome(); });
    $('b-tent').onclick = () => startPractice({ source: 'opg', opg: 'tentamen' });
    if (V.resume && V.resume.exam) { $('b-tent').insertAdjacentHTML('beforebegin', '<button class="btn big" id="b-resume" style="margin-bottom:8px">Ga verder waar je was</button>'); $('b-resume').onclick = resume; }
    renderStreak();
  }
  function renderHome() {
    if (C.tentamen) return renderTentamenHome();
    const el = $('v-home');
    el.innerHTML = `
      <section class="home-hero">
        <div class="hero-t"><h1>${C.home ? C.home.titel : C.title}</h1><p>${C.home ? C.home.tekst : 'Weet je niet waar je moet beginnen? Kies dan de groene knop. Je begint met wat het vaakst op het tentamen staat.'}</p></div>
        ${heroCard()}
      </section>
      <section>
        <div class="section-h"><h2>Vaardigheden</h2>
          <div class="settings"><span class="setting"><span class="lab" title="Met hulp: we lossen de som stap voor stap samen op. Zonder hulp: je werkt de som zelf uit en vult je eindantwoord in.">Werkwijze</span>${seg(MODES, st.mode, 'mode')}</span><span class="setting"><span class="lab" title="Basis is makkelijker dan het tentamen, Pittig is iets moeilijker.">Niveau</span>${seg(LEVELS, st.level, 'level')}</span></div>
        </div>
        <div class="topics">${[MIX, ...C.topics].map(topicCard).join('')}</div>
      </section>
      ${Object.keys(OPG).length ? `<section>
        <div class="section-h"><h2>Tentamenopgaven</h2></div>
        <p class="note" style="margin:0 0 16px">Wil je het oefenen zoals op het echte tentamen? Een tentamenopgave is één verhaal, met vragen die op elkaar voortbouwen.</p>
        <div class="opgaven">${Object.entries(OPG).map(([k, O], i) => `<button type="button" class="card opgave" data-opg="${k}" style="--i:${i}"><span class="eyebrow">${O.soort}</span><b>${O.titel}</b><span>${O.vragen} vragen · ${O.punten} punten</span>${ICON.arrow}</button>`).join('')}</div>
      </section>` : ''}
      <section class="extras">
        <a class="card dark extra" href="oefenen.html?o=tentamen" style="--i:2"><span><b>Oefententamen</b><span>Benieuwd hoe ver je bent? Maak een heel tentamen en krijg een cijfer.</span></span>${ICON.arrow}</a>
      </section>`;
    el.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => kiesStart(b.dataset.topic));
    el.querySelectorAll('[data-learn]').forEach(b => b.onclick = () => openLearn(b.dataset.learn));
    el.querySelectorAll('[data-opg]').forEach(b => b.onclick = () => startPractice({ source: 'opg', opg: b.dataset.opg }));
    el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { st.mode = b.dataset.mode; V.setPrefs({ mode: st.mode }); renderHome(); });
    el.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { st.level = b.dataset.level; V.setPrefs({ level: st.level }); renderHome(); });
    if ($('b-resume')) $('b-resume').onclick = resume;
    renderStreak();
  }
  /* ---------- les of meteen oefenen ----------
   * Bij een vaardigheid die je nog nooit geoefend hebt en waarvan je de les nog niet volgde, mag je kiezen:
   * eerst de korte les (leren.html), of meteen aan de slag. Je keuze 'meteen' onthouden we per vaardigheid. */
  const LV = VK ? Voortgang.cursus(`${VK.id}-lessen`) : null;
  const lesGevolgd = id => !!(LV && (LV.prefs.klaar || {})[id]);
  function kiesStart(id) {
    const overslaan = (V.prefs.zonderLes || {})[id];
    if (id === 'mix' || !skillInfo(id) || V.topic(id).n || lesGevolgd(id) || overslaan) return startPractice({ source: 'new', topic: id });
    let d = $('les-keuze');
    if (!d) { d = document.createElement('dialog'); d.id = 'les-keuze'; d.setAttribute('aria-labelledby', 'lk-h'); document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    const v = skillInfo(id), t = topicOf(id);
    d.innerHTML = `<div class="dlg-h"><h2 id="lk-h">${v.titel}</h2><button class="btn iconbtn" id="lk-x" aria-label="Sluiten">${ICON.cross}</button></div>
      <p class="dlg-intro">Dit heb je nog niet eerder geoefend. Wil je eerst even zien hoe het werkt?</p>
      <div class="les-keuze">
        <a class="card" href="leren.html?v=${id}" style="--c:${t.color};--s:${t.soft}"><span class="art" style="--s:${t.soft}">${artFor(t)}</span><span><b>Eerst de les</b><span>Een paar minuten. We leggen het idee uit, met een grafiek en een voorbeeld.</span></span>${ICON.arrow}</a>
        <button class="card" id="lk-go" type="button"><span class="art ic" style="--s:#e8f8ef">${ICON.check}</span><span><b>Meteen oefenen</b><span>Ik weet hoe het werkt. Geef me maar een som.</span></span>${ICON.arrow}</button>
      </div>`;
    $('lk-x').onclick = () => d.close();
    $('lk-go').onclick = () => { V.setPrefs({ zonderLes: { ...(V.prefs.zonderLes || {}), [id]: 1 } }); d.close(); startPractice({ source: 'new', topic: id }); };
    d.showModal();
  }

  /* ---------- uitleg bij een vaardigheid ---------- */
  function openLearn(id) { st.learn = id; setView('learn'); }
  function renderLearn() {
    const id = st.learn, v = skillInfo(id), t = topicOf(id), info = examInfo(id), el = $('v-learn');
    if (!v || !el) return setView('home', false);
    const o = VK.onderdelen.find(x => x.id === v.onderdeel);
    el.innerHTML = `
      <button class="btn ghost backlink" id="l-back">${ICON.back}Terug</button>
      <section class="learn-head" style="--c:${o.kleur};--s:${o.zacht}">
        <span class="eyebrow" style="color:${o.kleur}">${o.titel}</span>
        <h1>${v.titel}</h1>
        <p class="lead">${v.kort}</p>
        ${info ? `<div class="chips" style="justify-content:flex-start"><span class="chip" style="--i:0">In ${info.tentamens} van ${EA.tentamens} tentamens</span><span class="chip" style="--i:1">${info.deelvragen} deelvragen</span>${info.punten ? `<span class="chip" style="--i:2">${info.punten} punten in totaal</span>` : ''}</div>` : ''}
      </section>
      <div class="learn-grid">
        <section class="lcard"><h2>Zo herken je het</h2><p>${v.herken}</p></section>
        <section class="lcard"><h2>Stappenplan</h2><ol class="lsteps">${v.stappen.map(x => `<li>${x}</li>`).join('')}</ol></section>
        <section class="lcard lvb"><h2>Voorbeeld</h2><p class="lq">${v.voorbeeld.vraag}</p>
          <ol class="luitw" id="l-uitw">${v.voorbeeld.regels.map((x, i) => `<li${i ? ' hidden' : ''}>${x}</li>`).join('')}</ol>
          ${v.voorbeeld.regels.length > 1 ? `<button class="btn" id="l-more">Volgende regel ${ICON.arrow}</button>` : ''}</section>
        <section class="lcard lwarn"><h2>Let op</h2><p>${v.valkuil}</p></section>
      </div>
      <div class="learn-act">${t ? `<button class="btn primary big" id="l-go">Oefen deze vaardigheid ${ICON.arrow}</button>` : ''}${heeftReeks(id) ? '<button class="btn big" id="l-reeks">Reeks van 5</button>' : ''}<a class="btn big" href="leren.html?v=${id}">${lesGevolgd(id) ? 'Les nog eens volgen' : 'Volg de les'}</a><a class="btn big ghost" href="naslag.html#${id}">${ICON.book}Lees alles over dit onderwerp</a></div>`;
    $('l-back').onclick = () => $('h-close').onclick();
    if ($('l-go')) $('l-go').onclick = () => startPractice({ source: 'new', topic: id });
    if ($('l-reeks')) $('l-reeks').onclick = () => startReeks(id);
    if ($('l-more')) $('l-more').onclick = () => {
      const next = $('l-uitw').querySelector('li[hidden]');
      if (next) { next.hidden = false; replay(next, 'view-in'); }
      if (!$('l-uitw').querySelector('li[hidden]')) $('l-more').hidden = true;
    };
    typeset(el);
  }

  /* ---------- reeks van 5 ----------
   * Voor handigheden: vijf korte sommen met één antwoord achter elkaar, direct feedback, en aan het eind een score.
   * De sommen komen uit REEKS[vaardigheid] (content/gedeeld.js). De beste score per vaardigheid bewaren we in de prefs. */
  const heeftReeks = id => typeof REEKS !== 'undefined' && !!REEKS[id];
  function startReeks(id) { st.reeks = { id, i: 0, goed: 0, som: REEKS[id](), tries: 0, af: false, uitslag: [] }; setView('reeks'); }
  function renderReeks() {
    const R = st.reeks, el = $('v-reeks'), v = skillInfo(R.id), o = VK.onderdelen.find(x => x.id === v.onderdeel);
    const stip = i => `<i class="${i < R.uitslag.length ? (R.uitslag[i] ? 'g' : 'f') : i === R.i ? 'nu' : ''}"></i>`;
    if (R.i >= 5) {
      const best = Math.max(R.goed, (V.prefs.reeks || {})[R.id] || 0);
      V.setPrefs({ reeks: { ...(V.prefs.reeks || {}), [R.id]: best } });
      const zin = R.goed === 5 ? 'Alle vijf goed. Dit zit erin.' : R.goed >= 3 ? 'Goed bezig. Nog een reeks, en het zit erin.' : 'Dit vraagt nog wat oefening. Kijk nog even naar het voorbeeld in de les en probeer het daarna opnieuw.';
      el.innerHTML = `<section class="reeks-kaart klaar" style="--c:${o.kleur};--s:${o.zacht}">${R.goed === 5 ? confetti() : ''}
        <span class="eyebrow" style="color:${o.kleur}">${v.titel} · reeks van 5</span>
        <div class="reeks-score"><b>${R.goed}</b><span>van de 5 goed</span></div>
        <div class="reeks-stippen" aria-hidden="true">${[0, 1, 2, 3, 4].map(stip).join('')}</div>
        <p class="ask">${zin}</p>
        <div class="row"><button class="btn primary big" id="r-weer">Nog een reeks ${ICON.arrow}</button>${topicOf(R.id) ? '<button class="btn big" id="r-som">Een hele tentamensom</button>' : ''}<button class="btn big ghost" id="r-terug">Terug</button></div></section>`;
      $('r-weer').onclick = () => startReeks(R.id);
      if ($('r-som')) $('r-som').onclick = () => startPractice({ source: 'new', topic: R.id });
      $('r-terug').onclick = () => setView('home');
      $('r-weer').focus({ preventScroll: true });
      return;
    }
    const S = R.som;
    el.innerHTML = `<section class="reeks-kaart" style="--c:${o.kleur};--s:${o.zacht}">
        <div class="reeks-top"><span class="eyebrow" style="color:${o.kleur}">${v.titel} · reeks van 5</span><span class="reeks-stippen" aria-label="Som ${R.i + 1} van 5">${[0, 1, 2, 3, 4].map(stip).join('')}</span></div>
        <p class="reeks-vraag">${S.vraag}</p>
        <form class="field" id="r-form"><input id="r-inp" inputmode="decimal" autocomplete="off" placeholder="Jouw antwoord" aria-label="Jouw antwoord"><button class="btn primary big" id="r-check">Controleer</button></form>
        <div class="reeks-fb" id="r-fb" role="status"></div>
      </section>`;
    const fb = $('r-fb'), inp = $('r-inp');
    const volgende = () => { R.i++; R.som = R.i < 5 ? REEKS[R.id]() : null; R.tries = 0; R.af = false; renderReeks(); };
    const klaar = (ok, tekst) => {
      R.af = true; R.uitslag.push(ok); if (ok) R.goed++;
      inp.disabled = true;
      fb.className = `reeks-fb ${ok ? 'ok' : 'toon'}`;
      fb.innerHTML = `<span><b>${ok ? (R.tries ? pickOne(KOP.hersteld) : KOP.goed) : 'Zo zit het'}.</b> ${tekst}</span><button class="btn primary" id="r-next" type="button">${R.i < 4 ? 'Volgende' : 'Bekijk je score'} ${ICON.arrow}</button>`;
      $('r-check').hidden = true;
      $('r-next').onclick = volgende; $('r-next').focus({ preventScroll: true });
      typeset(fb);
    };
    $('r-form').onsubmit = e => {
      e.preventDefault();
      if (R.af) return volgende();
      const r = C.checkAns(S.answers, inp.value, S.dp);
      if (r.ok) return klaar(true, S.goed);
      if (r.msg === 'Vul eerst een antwoord in.') { fb.className = 'reeks-fb no'; fb.textContent = r.msg; return; }
      R.tries++;
      replay(inp, 'shake');
      if (R.tries >= 2) return klaar(false, `Het antwoord is ${C.ansText(S.answers, S.dp)}. ${S.goed}`);
      const diag = C.diagnose({ fouten: S.fouten, dp: S.dp, answers: S.answers }, inp.value);
      fb.className = 'reeks-fb no';
      fb.innerHTML = `<span><b>${KOP.fout}.</b> ${diag || `${r.msg} Tip: ${S.hint}`}</span>`;
      typeset(fb); inp.select();
    };
    typeset(el);
    setTimeout(() => inp.focus({ preventScroll: true }), 60);
  }

  /* ---------- oefenen starten ---------- */
  function startPractice(o) {
    st.source = o.source; st.topic = o.topic || 'mix'; st.lastKey = null;
    setView('practice');
    if (o.source === 'opg') startOpgave(o.opg); else newProblem();
  }
  function resume() {
    try { resumeFrom(V.resume); } catch (e) { V.setResume(null); newProblem(); }
  }
  function resumeFrom(r) {
    Object.assign(st, { source: r.source, topic: r.topic, level: r.level, mode: r.mode });
    setView('practice');
    if (r.exam && r.exam.opg && OPG[r.exam.opg]) st.exam = nieuwExam(r.exam.opg, C.maakOpgave(r.exam.opg, r.exam.params), r.exam.idx, r.exam.res, r.exam.vlag);
    else st.exam = null;
    if (!r.key) return st.exam ? loadPart() : newProblem();
    // bij een tentamen komt de vraag uit dezelfde opgave (zelfde getallen); losse sommen bouwen we opnieuw op
    if (st.exam && st.exam.built.delen[st.exam.idx].key === r.key) st.prob = st.exam.built.delen[st.exam.idx];
    else if (st.exam) return loadPart();
    else st.prob = C.makeProblem(r.key, r.params, r.src);
    resetProblem(false);
    if (st.mode === 'step') {
      st.si = Math.min(r.si, st.prob.steps.length - 1); st.helped = new Set(r.helped);
      for (let i = 0; i < st.si; i++) (st.prob.steps[i].write || []).forEach(tex => st.lines.push({ n: i + 1, tex }));
      render();
    }
  }
  function saveResume() {
    const p = st.prob;
    if (st.exam && st.exam.klaar) return;
    V.setResume({
      source: st.source, topic: st.topic, level: st.level, mode: st.mode,
      key: st.finished ? null : p.key, params: st.finished ? null : p.params, src: p.src, si: st.si, helped: [...st.helped],
      exam: st.exam ? { opg: st.exam.opg, params: st.exam.params, idx: st.exam.idx, res: st.exam.res, vlag: st.exam.vlag } : null,
    });
  }
  function newProblem() {
    st.exam = null;
    {
      const keys = Object.keys(C.gens).filter(k => st.topic === 'mix' || C.gens[k].topic === st.topic);
      let key;
      do {
        const tot = keys.reduce((s, k) => s + C.gens[k].w, 0);
        let r = Math.random() * tot; key = keys.find(k => (r -= C.gens[k].w) < 0) || keys[0];
      } while (keys.length > 1 && key === st.lastKey);
      st.lastKey = key;
      st.prob = C.makeProblem(key, null, null, +st.level);
    }
    resetProblem();
  }
  function resetProblem(save = true) {
    Object.assign(st, { si: 0, tries: 0, helped: new Set(), lines: [], finished: false, gaveUp: false, panel: null, recorded: false });
    hideBar();
    render();
    replay($('v-practice'), 'view-in');
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    if (save) saveResume();
  }

  /* ---------- tentamen ----------
   * Je springt vrij tussen de vragen (de knopjes bovenaan) en zet een vlaggetje bij een vraag waar je later nog op
   * terug wilt komen. Per vraag onthouden we hoe ver je was: kom je terug, dan ga je verder waar je bleef. */
  const nieuwExam = (key, b, idx = 0, res = [], vlag = []) => ({ opg: key, params: b.params, built: b, items: b.delen.map(d => ({ pt: d.pt })), idx, res, vlag: vlag || [], staat: [] });
  const regelsVan = p => p.steps.flatMap((s, i) => (s.write || []).map(tex => ({ n: i + 1, tex })));
  function loadPart() {
    const ex = st.exam, p = st.prob = ex.built.delen[ex.idx], r = ex.res[ex.idx];
    let z = ex.staat[ex.idx];
    if (z && z.mode !== st.mode) z = null;
    if (!z && !r) return resetProblem();
    // al gemaakt (bijvoorbeeld na het verdergaan op een later moment): dan tonen we de vraag afgerond, met de uitwerking
    if (!z) {
      const n = p.steps.length, zelf = Math.round(r.earned / r.pts * n);
      z = { si: n, tries: 0, helped: new Set(p.steps.map((_, i) => i).slice(zelf)), lines: regelsVan(p), finished: true, gaveUp: r.earned === 0, recorded: true, keuze: null, waarden: [] };
    }
    Object.assign(st, { si: z.si, tries: z.tries, helped: new Set(z.helped), lines: z.lines.slice(), finished: z.finished, gaveUp: z.gaveUp, recorded: z.recorded, panel: null });
    p.steps.forEach((s, i) => { if (i < st.si) s.done = true; });
    hideBar();
    render();
    if (st.mode === 'self') {
      z.waarden.forEach((v, i) => { if ($('fin' + i)) $('fin' + i).value = v; });
      const b = z.keuze != null && document.querySelector(`#zelf-keuze [data-k="${z.keuze}"]`);
      if (b) { st.keuze = z.keuze; b.classList.add('gekozen'); b.setAttribute('aria-pressed', 'true'); }
      if (st.finished) {
        document.querySelectorAll('#work input, #work button').forEach(x => x.disabled = true);
        showBar(st.gaveUp ? 'bad' : 'ok', st.gaveUp ? 'Deze vraag had je nog niet goed' : 'Deze vraag had je goed', 'Bij <b>Jouw uitwerking</b> zie je hoe het moet.', partLabel(), nextPart);
      }
    }
    replay($('v-practice'), 'view-in');
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    saveResume();
  }
  // onthoud hoe ver je bij deze vraag was, voordat je naar een andere vraag gaat
  function bewaarDeel() {
    const ex = st.exam, p = st.prob;
    if (!ex || !p || ex.overzicht) return;
    // stap goed, maar nog niet doorgeklikt: dan telt die stap als gedaan
    if (st.mode === 'step' && !st.finished && p.steps[st.si] && p.steps[st.si].done) {
      st.si++;
      if (st.si >= p.steps.length) { st.finished = true; V.finish(p.topic, !st.helped.size); recordPart(); }
    }
    ex.staat[ex.idx] = {
      mode: st.mode, si: st.si, tries: st.tries, helped: new Set(st.helped), finished: st.finished, gaveUp: st.gaveUp, recorded: st.recorded,
      // zonder hulp: de uitwerking hoort alleen bij een afgeronde vraag (ook niet als je halverwege het zelf nakijken wegging)
      lines: st.mode === 'step' || st.finished ? st.lines.slice() : [],
      keuze: st.keuze, waarden: [...document.querySelectorAll('#work input[id^="fin"]')].map(i => i.value),
    };
  }
  function gaNaarDeel(i) {
    const ex = st.exam;
    if (!ex || ex.klaar || i < 0 || i >= ex.items.length || (i === ex.idx && !ex.overzicht)) return;
    bewaarDeel();
    ex.overzicht = false; ex.idx = i;
    loadPart();
  }
  function toggleVlag() {
    const ex = st.exam, i = ex.idx;
    ex.vlag = ex.vlag.includes(i) ? ex.vlag.filter(x => x !== i) : [...ex.vlag, i];
    saveResume(); renderExamStrip();
    const b = $('b-vlag'); if (b) b.focus({ preventScroll: true });
  }
  // een tentamenopgave: één verhaal met deelvragen a, b, c, …; de getallen zijn elke keer anders
  function startOpgave(key, params) {
    const b = C.maakOpgave(key, params || null, +st.level);
    st.exam = nieuwExam(key, b);
    st.ctxOpen = true;
    loadPart();
  }
  function recordPart() {
    if (!st.exam || st.recorded) return;
    st.recorded = true;
    const p = st.prob, it = st.exam.items[st.exam.idx];
    const earned = st.mode === 'step' ? Math.round(p.pts * (p.steps.length - st.helped.size) / p.steps.length) : st.gaveUp ? 0 : p.pts;
    st.exam.res[st.exam.idx] = { pt: it.pt, pts: p.pts, earned };
    renderExamStrip();
  }
  function renderExamStrip() {
    const el = $('exstrip'), ex = st.exam;
    if (!ex) { el.hidden = true; return; }
    el.hidden = false;
    const nav = !ex.klaar, hier = !ex.overzicht && !ex.klaar, vl = ex.vlag.includes(ex.idx);
    const tent = !!ex.built.tentamen;
    el.innerHTML = `<span>${ex.built.titel}</span><span class="pills"${nav ? ' role="group" aria-label="Kies een vraag"' : ''}>${ex.items.map((it, i) => {
      const r = ex.res[i], cur = hier && i === ex.idx, v = ex.vlag.includes(i);
      const cls = [r ? (r.earned === r.pts ? 'ok' : r.earned > 0 ? 'half' : 'no') : '', cur ? 'cur' : '', v ? 'vlag' : ''].filter(Boolean).join(' ');
      const stand = r ? (r.earned === r.pts ? 'goed' : r.earned > 0 ? 'deels goed' : 'nog niet goed') : 'nog open';
      const inhoud = `${it.pt}${v ? `<i class="vl">${ICON.vlag}</i>` : ''}`;
      return nav ? `<button type="button" class="${cls}" data-deel="${i}" aria-label="Vraag ${it.pt}, ${stand}${v ? ', met vlaggetje' : ''}"${cur ? ' aria-current="step"' : ''}>${inhoud}</button>`
        : `<span class="${cls}" title="Vraag ${it.pt}">${inhoud}</span>`;
    }).join('')}</span>${nav ? `<span class="ex-acties">${hier ? `<button type="button" class="ex-knop${vl ? ' aan' : ''}" id="b-vlag" aria-pressed="${vl}">${ICON.flag}${vl ? 'Vlaggetje weghalen' : 'Vlaggetje zetten'}</button>` : ''}<button type="button" class="ex-knop" id="b-inlever">${tent ? 'Tentamen afronden' : 'Opgave afronden'}</button></span>` : ''}`;
  }
  $('exstrip').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !st.exam) return;
    if (b.dataset.deel != null) gaNaarDeel(+b.dataset.deel);
    else if (b.id === 'b-vlag') toggleVlag();
    else if (b.id === 'b-inlever') afronden();
  });
  function nextPart() {
    const ex = st.exam;
    if (ex.idx === ex.items.length - 1) return afronden();
    gaNaarDeel(ex.idx + 1);
  }
  function partLabel() { const ex = st.exam, last = ex.idx === ex.items.length - 1; return last ? (ex.built.tentamen ? 'Tentamen afronden' : 'Opgave afronden') : `Naar vraag ${ex.items[ex.idx + 1].pt}`; }
  // voor het nakijken: laat zien welke vragen nog open staan of een vlaggetje hebben
  function afronden() {
    const ex = st.exam;
    bewaarDeel();
    const open = ex.items.map((_, i) => i).filter(i => !ex.res[i]), vlag = ex.vlag.slice().sort((a, b) => a - b);
    if (!open.length && !vlag.length) return renderExamSummary();
    ex.overzicht = true;
    hideBar(); renderExamStrip();
    $('qpill').textContent = ex.built.titel; renderContext(true); $('pq').textContent = 'Klaar om af te ronden?'; $('tools').innerHTML = ''; $('panel').hidden = true;
    $('side-sub').textContent = ''; $('sheet').innerHTML = '<p class="empty">Kies een vraag om verder te gaan, of rond af en kijk je score.</p>';
    const knopjes = l => `<span class="pills">${l.map(i => { const r = ex.res[i]; return `<button type="button" class="${r ? (r.earned === r.pts ? 'ok' : r.earned > 0 ? 'half' : 'no') : ''}" data-naar="${i}" aria-label="Naar vraag ${ex.items[i].pt}">${ex.items[i].pt}</button>`; }).join('')}</span>`;
    const eerste = open.length ? open[0] : vlag[0];
    const w = $('work');
    w.className = 'stepcard';
    w.innerHTML = `
      ${open.length ? `<div class="af-groep"><p class="ask">${open.length === 1 ? 'Deze vraag heb je nog niet gemaakt' : `Deze ${open.length} vragen heb je nog niet gemaakt`}</p><p class="help" style="margin:0">Rond je nu af, dan krijg je daar 0 punten voor.</p>${knopjes(open)}</div>` : ''}
      ${vlag.length ? `<div class="af-groep"><p class="ask"><span class="af-vlag">${ICON.vlag}</span>${vlag.length === 1 ? 'Bij deze vraag staat een vlaggetje' : 'Bij deze vragen staat een vlaggetje'}</p><p class="help" style="margin:0">Je wilde hier nog even naar kijken.</p>${knopjes(vlag)}</div>` : ''}
      <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary big" id="b-score">Toch afronden en nakijken ${ICON.arrow}</button><button class="btn big" id="b-naar">Naar vraag ${ex.items[eerste].pt}</button></div>`;
    w.querySelectorAll('[data-naar]').forEach(b => b.onclick = () => gaNaarDeel(+b.dataset.naar));
    $('b-naar').onclick = () => gaNaarDeel(eerste);
    $('b-score').onclick = renderExamSummary;
    replay(w, 'enter');
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
  function renderExamSummary() {
    const ex = st.exam;
    bewaarDeel();
    ex.overzicht = true; ex.klaar = true;
    // een vraag die je niet maakte, telt mee met 0 punten
    const rows = ex.items.map((it, i) => ex.res[i] || { pt: it.pt, pts: ex.built.delen[i].pts, earned: 0, open: true });
    const tot = rows.reduce((s, r) => s + r.pts, 0), got = rows.reduce((s, r) => s + r.earned, 0);
    const cijfer = Math.max(1, Math.min(10, 9 * got / tot + 1)), tent = !!ex.built.tentamen;
    V.examDone(ex.opg, got, tot);
    V.setResume(null);
    hideBar(); renderExamStrip();
    $('qpill').textContent = ex.built.titel; renderContext(true); $('pq').textContent = 'Je score'; $('tools').innerHTML = ''; $('panel').hidden = true;
    $('h-bar').style.setProperty('--w', '100%');
    const w = $('work');
    w.className = 'stepcard done';
    w.innerHTML = `
      <span class="badge${got >= tot * 0.6 ? '' : ' half'}">${ICON.check}</span>
      <div class="bigscore">${got} <small>van ${tot} punten</small></div>
      ${tent ? `<p class="cijfer">Cijfer <b>${dec(cijfer, 1)}</b> <small>${cijfer >= 5.5 ? 'geslaagd' : 'nog niet geslaagd'} · zoals de CCVX rekent: punten / ${dec(tot / 9, 1)} + 1</small></p>` : ''}
      <h2>${got === tot ? 'Alles goed. Dit heb je onder de knie!' : got >= tot * 0.6 ? 'Mooi resultaat. Je bent goed op weg.' : 'Goed dat je het geoefend hebt. Kijk welke vragen nog lastig waren.'}</h2>
      <table class="score">${rows.map((r, i) => `<tr><td>Vraag ${r.pt}${tent ? ` <small>${(topicOf(ex.built.delen[i].topic) || {}).title || ''}</small>` : ''}${r.open ? ' <small>niet gemaakt</small>' : ''}</td><td>${r.earned} / ${r.pts}</td></tr>`).join('')}<tr><td>Totaal</td><td>${got} / ${tot}</td></tr></table>
      <p class="note">${st.mode === 'step' ? 'Met hulp tellen alleen de stappen die je zelf deed.' : 'Bij een goed eindantwoord krijg je alle punten, net als bij een goede uitwerking.'}</p>
      <div class="row"><button class="btn primary big" id="b-nextex">${tent ? 'Nieuw oefententamen' : 'Volgende opgave'} ${ICON.arrow}</button><button class="btn big" id="b-again">${ICON.redo}${tent ? 'Zelfde tentamen, nieuwe getallen' : 'Zelfde opgave, nieuwe getallen'}</button></div>`;
    if (got === tot) w.insertAdjacentHTML('afterbegin', confetti());
    const keys = Object.keys(OPG);
    $('b-nextex').onclick = () => startOpgave(tent ? ex.opg : keys[(keys.indexOf(ex.opg) + 1) % keys.length]);
    $('b-again').onclick = () => startOpgave(ex.opg, tent ? ex.built.params.map(([od, k]) => [od, k, null]) : null);
    $('b-nextex').focus({ preventScroll: true });
  }

  /* ---------- oefenscherm ---------- */
  function render() {
    const p = st.prob;
    renderExamStrip(); renderMeta(); renderProgress(); renderContext();
    const pq = $('pq');
    pq.innerHTML = p.prompt;
    pq.classList.toggle('long', p.prompt.replace(/\\\(.*?\\\)/g, 'xxxxxxxx').length > 90);
    typeset(pq);
    renderSheet(); renderStats();
    st.mode === 'step' ? renderStep() : renderSelf();
  }
  // bij een tentamenopgave staan het verhaal, de figuur en de extra informatie van eerdere vragen boven de vraag
  function renderContext(hide) {
    let el = $('ctx');
    if (!el) { el = document.createElement('details'); el.id = 'ctx'; el.className = 'ctx'; $('qpill').before(el); el.addEventListener('toggle', () => { st.ctxOpen = el.open; }); }
    const ex = st.exam;
    if (hide || !ex || !ex.opg) { el.hidden = true; return; }
    const cur = ex.built.delen[ex.idx], b = ex.built.opgaven ? ex.built.opgaven[cur.opgIdx] : ex.built;
    const delen = ex.built.delen.slice(0, ex.idx + 1).filter(d => d.opgIdx === cur.opgIdx);
    const body = `${b.intro || ''}${figHtml(b.figuur)}${delen.map(d => (d.info ? `<div class="ctx-info">${d.info}${figHtml(d.infoFig)}</div>` : '')).join('')}`;
    // geen verhaal (opgave 1): dan alleen de kop, zonder tonen/verbergen
    const leeg = !body.replace(/<[^>]*>/g, '').trim() && !/<(svg|img|figure)/.test(body);
    el.hidden = false; el.open = leeg || st.ctxOpen !== false;
    el.classList.toggle('zonder-verhaal', leeg);
    const info = b.instructie ? `<button type="button" class="info-knop" id="ctx-info-knop" aria-expanded="false" aria-controls="ctx-info" aria-label="Algemene aanwijzing">i</button>` : '';
    el.innerHTML = `<summary${leeg ? ' tabindex="-1"' : ''}><span class="eyebrow">${ex.built.opgaven ? `Opgave ${cur.opgIdx + 1}${/^opgave/i.test(b.soort) ? '' : ` · ${b.soort}`}` : b.soort}</span><b>${b.titel}${info}</b>${leeg ? '' : `<span class="ctx-toggle">${el.open ? 'Verberg' : 'Toon'} het verhaal</span>`}</summary>
      ${b.instructie ? `<div class="info-box" id="ctx-info" hidden><b>Algemene aanwijzing</b>${b.instructie}</div>` : ''}
      ${leeg ? '' : `<div class="ctx-body">${body}</div>`}`;
    el.querySelector('summary').onclick = e => {
      const k = e.target.closest('#ctx-info-knop');
      if (k) {
        e.preventDefault();
        const box = $('ctx-info'), aan = box.hidden;
        box.hidden = !aan; k.setAttribute('aria-expanded', aan);
        if (aan && !el.open) el.open = true;
        return;
      }
      if (leeg) { e.preventDefault(); return; }
      setTimeout(() => { el.querySelector('.ctx-toggle').textContent = `${el.open ? 'Verberg' : 'Toon'} het verhaal`; });
    };
    typeset(el);
  }
  function renderMeta() {
    const p = st.prob, t = topicOf(p.topic);
    const hideType = st.mode === 'step' && st.si === 0 && !st.finished && p.steps[0].label === 'Herkennen' && (st.topic === 'mix' || st.source !== 'new');
    const pill = $('qpill');
    pill.style.setProperty('--s', hideType ? '#eef0f5' : t.soft); pill.style.setProperty('--c', hideType ? 'var(--ink-2)' : t.color);
    const where = st.exam ? `Vraag ${st.exam.items[st.exam.idx].pt}` : p.src || ({ 1: 'Oefensom, basis', 2: 'Oefensom, tentamenniveau', 3: 'Oefensom, pittig' })[st.level];
    pill.textContent = `${hideType ? 'Wat voor som is dit?' : t.title} · ${p.pts} punten · ${where}`;
  }
  function renderProgress() {
    const p = st.prob, n = p.steps.length;
    $('h-bar').hidden = st.mode !== 'step'; $('h-count').hidden = st.mode !== 'step'; $('h-mode').hidden = st.mode === 'step';
    $('h-bar').style.setProperty('--w', (st.finished ? 100 : st.si / n * 100) + '%');
    $('h-count').textContent = `${Math.min(st.si + 1, n)} / ${n}`;
  }
  function renderStats(bump) {
    [['st-n', 'n'], ['st-c', 'c'], ['st-s', 's']].forEach(([id, k]) => {
      const el = $(id), v = String(V.stats[k]), changed = el.textContent !== v;
      el.textContent = v;
      if (bump && changed) replay(el, 'bump');
    });
    renderStreak(bump);
  }
  function renderSheet(newFrom = Infinity) {
    const el = $('sheet'), p = st.prob;
    $('side-sub').textContent = st.mode === 'step' ? 'zo schrijf je het op' : st.finished ? 'zo had het gekund' : 'komt na het controleren';
    let html = st.lines.length
      ? `<div class="lines" id="lines">${st.lines.map((l, i) => `<div class="ln${i >= newFrom ? ' new' : ''}" style="--i:${Math.max(0, i - newFrom)}"><span class="mg">${l.n}</span><div class="mx">\\(\\displaystyle ${l.tex}\\)</div></div>`).join('')}</div>`
      : `<p class="empty">${st.mode === 'step' ? 'Elke stap die je afrondt, komt hier te staan. Zo zie je precies wat je op je tentamen opschrijft.' : 'Werk de som eerst zelf uit op papier. Daarna kun je hier je uitwerking vergelijken.'}</p>`;
    if (st.mode === 'self' && st.finished) html += `<h3 style="font-size:16px;margin-top:6px">Waarom zo?</h3><ol class="why">${p.steps.map(s => {
      const o = s.kind === 'mc' ? s.options.find(o => o.ok) : null;
      const txt = s.kind === 'mc' ? `${o.h.replace(/<small>.*<\/small>/, '')}. ${o.why}` : `${C.ansText(s.answers, s.dp)}. ${s.explain || s.hint || ''}`;
      return `<li><b>${s.label}.</b> ${txt}</li>`;
    }).join('')}</ol>`;
    el.innerHTML = html;
    const box = $('lines'); if (box && newFrom !== Infinity) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    typeset(el);
  }
  function pushLines(i) {
    const from = st.lines.length;
    (st.prob.steps[i].write || []).forEach(tex => st.lines.push({ n: i + 1, tex }));
    renderSheet(from);
  }

  /* hulpmiddelen onder de stap: tip, theorie, grafiek, antwoord */
  function renderTools() {
    const p = st.prob, s = st.mode === 'step' && !st.finished ? p.steps[st.si] : null;
    if (p.plot === undefined) { try { p.plot = C.plotSpec(p); } catch (e) { p.plot = null; } }
    const th = s ? theoryHtml(s.th || []) : '';
    const b = [];
    if (s && s.hint && !s.done) b.push(`<button class="btn" data-panel="tip" aria-pressed="${st.panel === 'tip'}"><span class="ic-tip">${ICON.bulb}</span>Tip</button>`);
    if (th) b.push(`<button class="btn" data-panel="th" aria-pressed="${st.panel === 'th'}"><span class="ic-th">${ICON.book}</span>Hoe zat het?</button>`);
    // zonder hulp pas na afloop: de grafiek verraadt anders het antwoord (bijvoorbeeld de evenwichtsstand a)
    if (p.plot && (st.mode === 'step' || st.finished)) b.push(`<button class="btn" data-panel="graph" aria-pressed="${st.panel === 'graph'}"><span class="ic-gr">${ICON.chart}</span>Grafiek</button>`);
    if (s && !s.done) b.push(`<button class="btn" id="b-show"><span class="ic-eye">${ICON.eye}</span>Laat het antwoord zien</button>`);
    $('tools').innerHTML = b.join('');
    $('tools').querySelectorAll('[data-panel]').forEach(x => x.onclick = () => {
      st.panel = st.panel === x.dataset.panel ? null : x.dataset.panel;
      if (st.panel === 'tip' && s && !s.done) { st.helped.add(st.si); saveResume(); }
      renderTools(); renderPanel(true);
    });
    if ($('b-show')) $('b-show').onclick = reveal;
    renderPanel(false);
  }
  const theoryHtml = keys => [...new Set(keys)].filter(k => C.theory[k]).map(k => `<div class="th"><b>${C.theory[k][0]}</b>${C.theory[k][1]}</div>`).join('');
  function renderPanel(animate) {
    const el = $('panel'), p = st.prob, s = p.steps[st.si];
    if (st.panel === 'tip' && !(s && s.hint)) st.panel = null;
    if (!st.panel) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    if (st.panel === 'tip') { el.className = 'panel tip'; el.innerHTML = `<div class="kick">Een tip voor deze stap</div>${s.hint}`; }
    if (st.panel === 'th') { el.className = 'panel'; el.innerHTML = `<div class="kick">Hoe zat het ook alweer?</div>${theoryHtml((s && s.th) || [])}`; }
    if (st.panel === 'graph') {
      const g = p.plot;
      el.className = 'panel graph';
      el.innerHTML = `<figure>${drawPlot(g, st.finished, animate)}<div class="legend">${g.curves.map((c, i) => `<span><i class="${i ? 'd' : ''}"></i>\\(${c.tex}\\)</span>`).join('')}</div><figcaption>${st.finished ? g.after : g.before}</figcaption></figure>`;
    }
    typeset(el);
  }

  function renderStep() {
    const p = st.prob, w = $('work');
    if (st.finished) return renderDone();
    const s = p.steps[st.si];
    w.className = 'stepcard';
    w.innerHTML = `
      <div class="stephead"><span class="eyebrow">Stap ${st.si + 1} · ${s.label}</span></div>
      ${s.intro ? `<p class="docent">${s.intro}</p>` : ''}
      <p class="ask">${s.q}</p>
      ${figHtml(s.fig)}
      <div id="act"></div>`;
    const act = $('act');
    if (s.kind === 'mc') {
      act.className = s.options.length > 2 && innerWidth >= 700 ? 'opts two' : 'opts';
      act.innerHTML = s.options.map((o, i) => `<button class="opt" data-i="${i}" style="--i:${i}"><span class="k">${'ABCDEF'[i]}</span><span class="t">${o.h}</span></button>`).join('');
      act.querySelectorAll('.opt').forEach(b => b.onclick = () => pickOpt(+b.dataset.i, b));
    } else {
      act.className = '';
      act.innerHTML = `<div class="field"><input id="inp" inputmode="text" autocomplete="off" placeholder="Typ je antwoord, bijv. 0 ; 1/3 ; -2" aria-label="Jouw antwoord"><button class="btn primary big" id="b-check">Controleer</button></div><p class="help" style="margin-top:14px">Meer antwoorden? Zet er een puntkomma tussen. Breuken mogen als 2/3, decimalen met een komma.</p>`;
      $('b-check').onclick = checkStep;
      $('inp').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); checkStep(); } });
      $('inp').addEventListener('input', () => { if ($('fbar').classList.contains('bad')) hideBar(); });
    }
    renderTools();
    typeset(w);
    if (s.kind === 'num' && matchMedia('(hover: hover)').matches) $('inp').focus({ preventScroll: true });
  }
  function pickOpt(i, btn) {
    const s = st.prob.steps[st.si], o = s.options[i];
    if (s.done || btn.disabled) return;
    if (o.ok) { btn.classList.add('right'); complete(o.why); return; }
    btn.classList.add('wrong'); btn.disabled = true; st.tries++; st.helped.add(st.si); saveResume();
    showBar('bad', KOP.fout, o.why, 'Probeer opnieuw', hideBar);
  }
  function checkStep() {
    const s = st.prob.steps[st.si];
    if (s.done) return;
    const r = C.checkAns(s.answers, $('inp').value, s.dp);
    if (r.ok) return complete(s.goed || `Het antwoord is ${C.ansText(s.answers, s.dp)}.`);
    const empty = r.msg === 'Vul eerst een antwoord in.';
    if (!empty) { st.tries++; st.helped.add(st.si); saveResume(); }
    replay($('inp'), 'shake');
    // bekende denkfout herkennen: dan zeggen we wat je waarschijnlijk deed, in plaats van een algemene zin
    const diag = !empty && C.diagnose ? C.diagnose(s, $('inp').value) : null;
    const tekst = diag || (st.tries >= 2 && s.hint ? `${r.msg} Tip: ${s.hint}` : r.msg);
    if (st.tries >= 2) showBar('bad', KOP.fout, tekst, 'Laat zien hoe het moet', reveal);
    else showBar('bad', empty ? 'Even je antwoord nog' : KOP.fout, tekst, 'Probeer opnieuw', () => { hideBar(); $('inp').focus(); });
  }
  function reveal() {
    const s = st.prob.steps[st.si];
    if (s.done) return;
    st.helped.add(st.si); st.getoond = true;
    if (s.kind === 'mc') {
      const i = s.options.findIndex(o => o.ok);
      const b = document.querySelector(`#act .opt[data-i="${i}"]`); if (b) b.classList.add('right');
      complete(s.options[i].why);
    } else {
      $('inp').value = C.ansText(s.answers, s.dp);
      complete(`Het antwoord is ${C.ansText(s.answers, s.dp)}.${s.goed ? ' ' + s.goed : ''}`);
    }
  }
  function complete(msg) {
    const p = st.prob, s = p.steps[st.si];
    s.done = true;
    document.querySelectorAll('#act .opt, #act input, #act button').forEach(b => b.disabled = true);
    if ($('inp')) $('inp').classList.add('good');
    pushLines(st.si);
    if (st.panel === 'tip') st.panel = null;
    renderTools();
    const last = st.si === p.steps.length - 1;
    showBar('ok', kopGoed(), [zonderKlopt(msg), s.explain].filter(Boolean).join(' '), last ? 'Bekijk je resultaat' : 'Volgende stap', nextStep);
  }
  function kopGoed() {
    if (st.getoond) { st.getoond = false; st.rij = 0; return 'Geen probleem, zo zit het'; }
    if (st.tries > 0) { st.rij = 0; return pickOne(KOP.hersteld); }
    st.rij = (st.rij || 0) + 1;
    return st.rij % 3 === 0 ? pickOne(KOP.rij) : KOP.goed;
  }
  function nextStep() {
    const w = $('work');
    if (w.classList.contains('leave')) return;
    hideBar();
    w.classList.add('leave');
    setTimeout(() => {
      st.si++; st.tries = 0; st.panel = st.panel === 'graph' ? 'graph' : null;
      if (st.si >= st.prob.steps.length) {
        st.finished = true;
        V.finish(st.prob.topic, !st.helped.size);
        recordPart();
      }
      saveResume();
      renderMeta(); renderProgress(); renderStats(true);
      w.classList.remove('leave');
      renderStep();
      replay(w, 'enter');
      if (!st.finished) w.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    }, 170);
  }
  function confetti() {
    const cols = ['#1f9d55', '#2563eb', '#db2777', '#e08600', '#7c3aed', '#0d9488'];
    return `<div class="confetti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${4 + Math.random() * 92}%;--c:${cols[i % cols.length]};--d:${(Math.random() * .35).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg"></i>`).join('')}</div>`;
  }
  function renderDone() {
    const p = st.prob, n = p.steps.length, clean = n - st.helped.size, all = clean === n, w = $('work');
    const r = st.exam && st.exam.res[st.exam.idx];
    const t = topicOf(p.topic), tp = V.topic(p.topic);
    const chips = [
      `<span class="chip ${all ? 'g' : 'a'}" style="--i:0">${clean} van ${n} stappen zelf</span>`,
      r ? `<span class="chip" style="--i:1">${r.earned} van ${r.pts} punten</span>` : '',
      !st.exam && t ? `<span class="chip" style="--i:2">${t.short}: ${Math.min(tp.c, GOAL)}/${GOAL} zonder hulp</span>` : '',
      V.stats.s >= 2 ? `<span class="chip a" style="--i:3">${V.stats.s} op rij</span>` : '',
    ].join('');
    w.className = 'stepcard done';
    w.innerHTML = `${all ? confetti() : ''}
      <span class="badge${all ? '' : ' half'}">${ICON.check}</span>
      <h2>${all ? 'Alles zelf gedaan!' : 'Som af!'}</h2>
      <div class="chips">${chips}</div>
      <p class="ask">${all ? 'Elke stap in één keer goed. Dit soort som snap je.' : 'Bij de stappen waar je hulp gebruikte, valt nog wat te winnen. Let daar bij de volgende som extra op.'}${p.plot ? ' Bekijk ook de grafiek: daar zie je je antwoord terug.' : ''}</p>
      <div class="row">${st.exam ? `<button class="btn primary big" id="b-part">${partLabel()} ${ICON.arrow}</button>`
        : `<button class="btn primary big" id="b-new">Volgende som ${ICON.arrow}</button>${p.src ? '' : '<button class="btn big" id="b-same">Nog eentje van deze soort</button>'}${heeftReeks(p.topic) ? '<button class="btn big" id="b-reeks">Reeks van 5</button>' : ''}`}</div>`;
    renderTools();
    if (st.exam) { $('b-part').onclick = nextPart; $('b-part').focus({ preventScroll: true }); return; }
    $('b-new').onclick = newProblem;
    if ($('b-reeks')) $('b-reeks').onclick = () => startReeks(p.topic);
    if ($('b-same')) $('b-same').onclick = () => { st.prob = C.makeProblem(st.prob.key, null, null, +st.level); resetProblem(); };
    $('b-new').focus({ preventScroll: true });
  }

  /* zonder hulp
   * Je werkt de som zelf uit en vult je eindantwoord in. Eindigt de som met een conclusie (meerkeuze), dan kies je die ook.
   * Bij "Toon aan", "Laat zien" en "Formuleer" is er niets in te vullen: je bekijkt de uitwerking en kijkt jezelf na. */
  const isZelfNakijken = p => /\b(toon\b[^.]*\baan|laat (met een berekening )?zien|formuleer)\b/i.test(p.prompt.replace(/<[^>]+>/g, ' '));
  const keuzeVan = p => { const s = p.steps[p.steps.length - 1]; return s && s.kind === 'mc' ? s : null; };
  function renderSelf() {
    const p = st.prob, w = $('work');
    const labelHelp = { helling: 'de helling', min: 'de minimale waarde', som: 'de som' };
    w.className = 'stepcard';
    if (isZelfNakijken(p)) {
      w.innerHTML = `
        <div class="stephead"><span class="eyebrow">Zonder hulp · zelf nakijken</span></div>
        <p class="ask">Pak pen en papier en schrijf de hele berekening op, net als op je tentamen. Klaar? Bekijk dan de uitwerking en kijk jezelf na.</p>
        <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary big" id="b-uitw">Bekijk de uitwerking</button></div>`;
      $('b-uitw').onclick = toonVoorNakijken;
      renderTools(); typeset(w);
      return;
    }
    const k = keuzeVan(p);
    st.keuze = null;
    w.innerHTML = `
      <div class="stephead"><span class="eyebrow">Zonder hulp</span></div>
      <p class="ask">Pak pen en papier en werk de som uit, net als op je tentamen. Vul daarna je ${p.final.length ? 'eindantwoord' : 'conclusie'} in.</p>
      ${p.final.map((f, i) => `<div class="field"><label for="fin${i}">${f.label} =</label><input id="fin${i}" autocomplete="off" aria-label="${labelHelp[f.label] || f.label}" placeholder="${p.final.length > 1 || f.answers.length === 1 ? 'bijv. 2/3 of 1,683' : 'bijv. 0 ; 1/3 ; -2'}"></div>`).join('')}
      ${p.final.length ? '<p class="help" style="margin-top:0">Meer antwoorden? Zet er een puntkomma tussen. Breuken mogen als 2/3, decimalen met een komma.</p>' : ''}
      ${k ? `<p class="zelf-keuze-v">${k.label}</p><div class="opts" id="zelf-keuze">${k.options.map((o, i) => `<button type="button" class="opt" data-k="${i}" aria-pressed="false"><span class="k">${'ABCDEF'[i]}</span><span class="t">${o.h}</span></button>`).join('')}</div>` : ''}
      <div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button class="btn primary big" id="b-fin">Controleer</button><button class="btn big" id="b-give">Ik kom er niet uit</button></div>`;
    $('b-fin').onclick = checkFinal;
    $('b-give').onclick = () => showSolution(false);
    p.final.forEach((_, i) => $('fin' + i).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); checkFinal(); } }));
    if (k) w.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      if (st.finished) return;
      st.keuze = +b.dataset.k;
      w.querySelectorAll('[data-k]').forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.toggle('gekozen', x === b); x.classList.remove('wrong'); });
      if ($('fbar').classList.contains('bad')) hideBar();
    });
    renderTools();
    typeset(w);
  }
  function checkFinal() {
    const p = st.prob, k = keuzeVan(p);
    if (st.finished) return;
    const res = p.final.map((f, i) => C.checkAns(f.answers, $('fin' + i).value, f.dp || 3));
    if (res.some(r => r.msg === 'Vul eerst een antwoord in.') || (k && st.keuze == null)) return showBar('bad', 'Even je antwoord nog', k && p.final.length ? 'Vul eerst alle vakjes in en kies een antwoord.' : k ? 'Kies eerst een antwoord.' : 'Vul eerst alle vakjes in.', 'Terug naar de som', hideBar);
    const keuzeOk = !k || k.options[st.keuze].ok;
    if (res.every(r => r.ok) && keuzeOk) {
      p.final.forEach((_, i) => $('fin' + i).classList.add('good'));
      if (k) document.querySelector(`#zelf-keuze [data-k="${st.keuze}"]`).classList.add('right');
      return showSolution(true);
    }
    st.tries++;
    res.forEach((r, i) => { if (!r.ok) replay($('fin' + i), 'shake'); });
    if (!keuzeOk) { const b = document.querySelector(`#zelf-keuze [data-k="${st.keuze}"]`); b.classList.add('wrong'); replay(b, 'shake'); }
    const msgs = res.map((r, i) => r.ok ? '' : `<b>${p.final[i].label}:</b> ${r.msg}`).filter(Boolean);
    if (!keuzeOk) msgs.push(`<b>${k.label}:</b> dat klopt nog niet. Kijk nog eens naar je berekening.`);
    showBar('bad', KOP.fout, msgs.join(' '), 'Probeer opnieuw', hideBar);
  }
  function vulUitwerking() {
    const p = st.prob;
    st.lines = []; p.steps.forEach((s, i) => (s.write || []).forEach(tex => st.lines.push({ n: i + 1, tex })));
  }
  function showSolution(won) {
    const p = st.prob, k = keuzeVan(p);
    st.finished = true; st.gaveUp = !won;
    V.finish(p.topic, won && !st.tries);
    vulUitwerking();
    recordPart(); saveResume();
    document.querySelectorAll('#work input, #work button').forEach(i => i.disabled = true);
    renderSheet(0); renderStats(true); renderMeta(); renderTools();
    const next = st.exam ? [partLabel(), nextPart] : ['Volgende som', newProblem];
    const ans = [...p.final.map(f => `${f.label} = ${C.ansText(f.answers, f.dp || 3)}`), ...(k ? [`${k.label.toLowerCase()}: ${k.options.find(o => o.ok).h}`] : [])].join(', ');
    if (won) showBar('ok', st.tries ? 'Gelukt, goed dat je doorzette' : 'Goed in één keer', `Vergelijk je eigen uitwerking nog even met <b>Jouw uitwerking</b>. Staat elke stap erin?`, next[0], next[1]);
    else showBar('bad', 'Geen probleem, zo zit het', `Het antwoord is ${ans}. Lees de uitwerking rustig door. Daarna lukt de volgende vast.`, next[0], next[1]);
    naarUitwerking();
  }
  const naarUitwerking = () => { if (innerWidth < 1180) $('v-practice').querySelector('.side').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); };
  // zelf nakijken: eerst de uitwerking laten zien, dan zeg je zelf of je het goed had
  function toonVoorNakijken() {
    const w = $('work');
    vulUitwerking();
    st.finished = true; renderSheet(0); st.finished = false;
    w.innerHTML = `
      <div class="stephead"><span class="eyebrow">Zonder hulp · zelf nakijken</span></div>
      <p class="ask">Leg je eigen uitwerking naast de uitwerking bij <b>Jouw uitwerking</b>. Staat elke stap erin, en kom je op hetzelfde uit?</p>
      <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary big" id="b-ja">${ICON.check}Ja, ik had het goed</button><button class="btn big" id="b-nee">Nee, nog niet helemaal</button></div>`;
    $('b-ja').onclick = () => klaarNakijken(true);
    $('b-nee').onclick = () => klaarNakijken(false);
    naarUitwerking();
  }
  function klaarNakijken(goed) {
    const p = st.prob;
    st.finished = true; st.gaveUp = !goed;
    V.finish(p.topic, goed);
    recordPart(); saveResume();
    document.querySelectorAll('#work button').forEach(b => b.disabled = true);
    renderStats(true); renderMeta(); renderTools();
    const next = st.exam ? [partLabel(), nextPart] : ['Volgende som', newProblem];
    if (goed) showBar('ok', 'Mooi zo', 'Dit soort som kun je zelf opschrijven. Op naar de volgende.', next[0], next[1]);
    else showBar('bad', 'Goed dat je eerlijk nakijkt', 'Kijk bij welke stap het anders ging en lees die nog eens rustig door. Bij de volgende som let je daar extra op.', next[0], next[1]);
  }

  /* ---------- feedbackbalk onderin ---------- */
  let barAction = null;
  function showBar(kind, title, body, label, action) {
    const b = $('fbar');
    b.className = 'fbar ' + kind;
    $('fbar-ic').innerHTML = kind === 'ok' ? ICON.check : ICON.cross;
    $('fbar-title').textContent = title;
    $('fbar-body').innerHTML = body || '';
    $('fbar-btn').innerHTML = `${label}${kind === 'ok' ? ' ' + ICON.arrow : ''}`;
    barAction = action;
    void b.offsetWidth; b.classList.add('on');
    typeset($('fbar-body'));
    if (kind === 'ok') $('fbar-btn').focus({ preventScroll: true });
  }
  function hideBar() { $('fbar').classList.remove('on'); barAction = null; }
  $('fbar-btn').onclick = () => barAction && barAction();

  /* ---------- toetsenbord: A–F kiest, Enter gaat door ---------- */
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || $('plans').open || st.view !== 'practice') return;
    if (e.key === 'Enter') {
      if ($('fbar').classList.contains('on') && barAction && document.activeElement !== $('fbar-btn')) { e.preventDefault(); barAction(); return; }
      const nx = ['b-new', 'b-part', 'b-nextex', 'b-score'].map($).find(b => b && !b.disabled);
      if (nx && document.activeElement !== nx && !/INPUT|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); nx.click(); }
      return;
    }
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const i = 'abcdef'.indexOf(e.key.toLowerCase());
    if (i >= 0 && st.mode === 'step' && !st.finished) { const b = document.querySelector(`#act .opt[data-i="${i}"]`); if (b && !b.disabled) { hideBar(); b.click(); } }
  });

  /* ---------- grafiek tekenen ---------- */
  const niceStep = r => { const m = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 5, 10].map(k => k * m).find(v => v >= r); };
  const fmtNum = v => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');
  function drawPlot(spec, done, animate) {
    // op een telefoon een smaller assenstelsel, zodat de getallen langs de assen leesbaar blijven
    const narrow = innerWidth < 560, W = narrow ? 360 : 600, H = narrow ? 250 : 340, ml = narrow ? 36 : 40, mr = 14, mt = 18, mb = 28;
    let lo = Math.min(...spec.keys), hi = Math.max(...spec.keys);
    const pad = Math.max(2, (hi - lo) * 0.4);
    let x0 = lo - pad, x1 = hi + pad;
    if (x1 - x0 < 6) { const c = (x0 + x1) / 2; x0 = c - 3; x1 = c + 3; }
    // buiten het domein (bijvoorbeeld negatieve tijd) tekenen we niets
    const dom = spec.domain || [-Infinity, Infinity];
    if (x0 < dom[0]) { x1 += Math.min(dom[0] - x0, pad); x0 = dom[0] - (x1 - dom[0]) * 0.03; }
    if (x1 > dom[1]) x1 = dom[1] + (dom[1] - x0) * 0.03;
    spec = { ...spec, curves: spec.curves.map(c => ({ ...c, f: x => (x < dom[0] - 1e-9 || x > dom[1] + 1e-9 ? NaN : c.f(x)) })) };
    if (spec.curves.some(c => !isFinite(c.f(x0)))) { const ok = []; for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200; if (isFinite(spec.curves[0].f(x))) ok.push(x); } if (ok.length) x0 = Math.max(x0, ok[0] - (x1 - x0) * 0.08); }
    const ys = [];
    const wx0 = Math.max(x0, lo - 1.5), wx1 = Math.min(x1, hi + 1.5);
    spec.curves.forEach(c => { for (let i = 0; i <= 240; i++) { const y = c.f(wx0 + (wx1 - wx0) * i / 240); if (isFinite(y)) ys.push(y); } });
    ys.sort((a, b) => a - b);
    // ook de functiewaarden in de belangrijke punten moeten in beeld zijn (bijvoorbeeld de beginwaarde)
    const mys = spec.marks.map(m => m.y).concat(spec.given ? [spec.given.y] : [], spec.keys.map(k => spec.curves[0].f(k))).filter(isFinite);
    let y0 = Math.min(ys[Math.floor(ys.length * 0.06)] ?? 0, ...mys), y1 = Math.max(ys[Math.floor(ys.length * 0.94)] ?? 1, ...mys);
    const sp = y1 - y0 || 2;
    if (y0 > 0 && y0 < sp * 0.6) y0 = 0; if (y1 < 0 && -y1 < sp * 0.6) y1 = 0;
    if (y1 - y0 < 2) { const c = (y0 + y1) / 2; y0 = c - 1; y1 = c + 1; }
    const yp = (y1 - y0) * 0.14; y0 -= yp; y1 += yp;
    const sx = x => ml + (x - x0) / (x1 - x0) * (W - ml - mr), sy = y => mt + (y1 - y) / (y1 - y0) * (H - mt - mb);
    const g = [];
    const xs = niceStep((x1 - x0) / (narrow ? 5 : 7)), yst = niceStep((y1 - y0) / (narrow ? 4 : 5));
    for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) g.push(`<line class="${Math.abs(v) < 1e-9 ? 'axis' : 'grid'}" x1="${sx(v)}" x2="${sx(v)}" y1="${mt}" y2="${H - mb}"/><text x="${sx(v)}" y="${H - mb + 17}" text-anchor="middle">${fmtNum(v)}</text>`);
    for (let v = Math.ceil(y0 / yst) * yst; v <= y1 + 1e-9; v += yst) g.push(`<line class="${Math.abs(v) < 1e-9 ? 'axis' : 'grid'}" x1="${ml}" x2="${W - mr}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${ml - 7}" y="${sy(v) + 4}" text-anchor="end">${fmtNum(v)}</text>`);
    const path = f => {
      let d = '', pen = false, prev = null;
      for (let i = 0; i <= 500; i++) {
        const x = x0 + (x1 - x0) * i / 500, y = f(x), Y = sy(y);
        if (!isFinite(y) || Y < -H || Y > 2 * H || (prev !== null && Math.abs(Y - prev) > H * 0.9)) { pen = false; prev = isFinite(Y) ? Y : null; continue; }
        d += (pen ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + Y.toFixed(1); pen = true; prev = Y;
      }
      return d;
    };
    let shade = '';
    if (spec.shade) {
      const f0 = spec.curves[0].f, a0 = Math.max(x0, spec.shade.from), a1 = Math.min(x1, spec.shade.to);
      let d = `M${sx(a0).toFixed(1)} ${sy(0).toFixed(1)}`;
      for (let i = 0; i <= 120; i++) { const x = a0 + (a1 - a0) * i / 120; d += ` L${sx(x).toFixed(1)} ${sy(f0(x)).toFixed(1)}`; }
      shade = `<path class="shade" d="${d} L${sx(a1).toFixed(1)} ${sy(0).toFixed(1)} Z"/>`;
    }
    const curves = shade + spec.curves.map((c, i) => `<path class="c${i ? 2 : 1} ${animate ? (i ? 'fade' : 'draw') : ''}" d="${path(c.f)}"/>`).join('');
    let marks = '';
    if (spec.given && !done) marks += `<circle class="pt" cx="${sx(spec.given.x)}" cy="${sy(spec.given.y)}" r="5.5"/>`;
    if (done) spec.marks.forEach((m, i) => {
      if (m.m !== undefined) { const kx = (W - ml - mr) / (x1 - x0), ky = (H - mt - mb) / (y1 - y0), dx = 64 / Math.sqrt(kx * kx + m.m * m.m * ky * ky); marks += `<line class="tan" style="animation-delay:${.15 + i * .12}s" x1="${sx(m.x - dx)}" y1="${sy(m.y - m.m * dx)}" x2="${sx(m.x + dx)}" y2="${sy(m.y + m.m * dx)}"/>`; }
      marks += `<circle class="pt res" style="animation-delay:${i * .12}s" cx="${sx(m.x)}" cy="${sy(m.y)}" r="6"/><text class="ptlab" x="${sx(m.x)}" y="${sy(m.y) - 13}" text-anchor="middle">${m.lab || 'x = ' + fmtNum(m.x)}</text>`;
    });
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafiek bij de som"><defs><clipPath id="clip"><rect x="${ml}" y="${mt - 8}" width="${W - ml - mr}" height="${H - mt - mb + 8}"/></clipPath></defs>${g.join('')}<g clip-path="url(#clip)">${curves}${marks}</g></svg>`;
  }

  /* ---------- stappenplannen ---------- */
  if (C.plannen) {
    $('plans').querySelector('.dlg-intro').innerHTML = C.plannen.intro;
    $('plans').querySelector('.plans').innerHTML = C.plannen.html;
    $('plans').querySelector('.rules').innerHTML = C.plannen.regels;
  } else $('b-plans').hidden = true;
  $('b-plans').onclick = () => $('plans').showModal();
  $('b-close').onclick = () => $('plans').close();
  $('plans').addEventListener('click', e => { if (e.target === $('plans')) $('plans').close(); });

  /* ---------- start ---------- */
  // na inloggen of uitloggen kan de voortgang veranderen: menu en tellers opnieuw tonen
  Voortgang.onChange(() => {
    st.level = V.prefs.level || st.level; if (!TERUG) st.mode = V.prefs.mode || st.mode;
    if (st.view === 'home') renderHome(); else if (st.prob) renderStats();
  });
  const deep = (location.hash || '').match(/^#(leer|oefen|zelf|reeks)-([\w-]+)$/);
  // Extra oefenen kiest de werkwijze met de link: #oefen- is met hulp, #zelf- is zonder hulp (niet onthouden als voorkeur)
  if (deep && (deep[1] === 'oefen' || deep[1] === 'zelf')) st.mode = deep[1] === 'zelf' ? 'self' : 'step';
  // zonder onderwerp hoort deze pagina niet meer bij de site (het oude menu per onderdeel): naar Oefenen per onderwerp
  if (!C.tentamen && !deep) { location.replace('onderwerpen.html'); return; }
  TERUG = deep && !C.tentamen ? `onderwerp.html?v=${deep[2]}&tab=extra` : null;
  try { if (location.hash) history.replaceState(null, '', HIER); } catch (e) {}
  setView('home', false);
  if (deep && deep[1] === 'reeks' && heeftReeks(deep[2]) && skillInfo(deep[2])) startReeks(deep[2]);
  else if (deep && topicOf(deep[2]) && Object.values(C.gens).some(g => g.topic === deep[2])) { deep[1] === 'leer' && skillInfo(deep[2]) ? openLearn(deep[2]) : startPractice({ source: 'new', topic: deep[2] }); }
  Account.init({ courses: [C.id, ...(VK ? [`${VK.id}-lessen`] : [])], root: '../', require: true });
})();
