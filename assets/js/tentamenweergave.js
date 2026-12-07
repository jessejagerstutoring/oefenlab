/*
 * Gedeelde hulpjes voor de voorbeeldtentamens (Oefenen per onderwerp en Tentamens oefenen).
 * De tentamens staan elk in content/<vak>/tentamens/T<nr>.js (TENTAMENS) en worden pas geladen als ze nodig zijn;
 * het overzicht (welke deelvragen, punten, onderwerpen) staat in content/<vak>/tentamens/index.js (TENTAMENINDEX).
 * Bron van de tentamentekst: CCVX (zie docs/adr/0002).
 */
const TW = (() => {
  const vak = () => document.body.dataset.vak || 'wiskunde-a';
  const index = () => (window.TENTAMENINDEX || {})[vak()] || [];
  const geladen = {};
  const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

  // laad één of meer tentamens; geeft een Promise met { T19: {...}, ... }
  function laad(nrs) {
    return Promise.all(nrs.map(nr => {
      const key = `T${nr}`;
      if (window.TENTAMENS && window.TENTAMENS[key]) return Promise.resolve();
      if (!geladen[key]) geladen[key] = new Promise((ok, fout) => {
        const s = document.createElement('script');
        s.src = `../content/${vak()}/tentamens/${key}.js?v=${(index().find(t => t.nr === nr) || {}).v || 1}`;
        s.onload = ok; s.onerror = fout;
        document.head.appendChild(s);
      });
      return geladen[key];
    })).then(() => window.TENTAMENS || {});
  }

  // 'Najaar 2018' blijft staan; '20 juli 2026' wordt 'juli 2026' voor korte labels
  const kortDatum = d => { const m = String(d).match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/i); return m ? `${m[2]} ${m[3]}` : d; };
  const Hoofd = s => s.charAt(0).toUpperCase() + s.slice(1);

  // het verhaal van een opgave tot en met een deelvraag: intro + alle 'voor'-teksten,
  // behalve de intro of de 'voor'-teksten van eerdere deelvragen in 'verberg' (zie content/<vak>/tentamens/context.js)
  function context(opg, deel, verberg = []) {
    const i = opg.deelvragen.findIndex(d => d.deel === deel);
    return [verberg.includes('intro') ? '' : opg.intro || '', ...opg.deelvragen.slice(0, i + 1).map(d => (d.deel !== deel && verberg.includes(d.deel) ? '' : d.voor || ''))].filter(Boolean).join('');
  }

  // cijfer volgens de formule van het voorblad, tussen 1 en 10, op één decimaal
  function cijfer(T, punten) {
    const c = punten / T.cijfer.deler + T.cijfer.plus;
    return Math.max(1, Math.min(10, Math.round(c * 10) / 10));
  }
  const komma = x => String(x).replace('.', ',');
  const totaal = T => T.opgaven.reduce((s, o) => s + o.deelvragen.reduce((t, d) => t + d.punten, 0), 0);

  // het onderwerp (hoofdvaardigheid) van een deelvraag uit de index
  function onderwerp(nr, opgNr, deel) {
    const t = index().find(x => x.nr === nr);
    const d = t && t.deelvragen.find(x => x[1] === opgNr && x[2] === deel);
    return d ? d[4] : null;
  }

  const bron = (tekst = 'Bron: CCVX') => `<p class="bron">${tekst} · <a href="https://www.ccvx.nl" target="_blank" rel="noopener">ccvx.nl</a></p>`;

  // knoppen om jezelf punten te geven: 0 … max
  function scoreKnoppen(naam, max, waarde) {
    return `<div class="score" role="radiogroup" aria-label="Hoeveel punten geef je jezelf?">${Array.from({ length: max + 1 }, (_, p) =>
      `<button type="button" role="radio" aria-checked="${waarde === p}" data-score="${naam}" data-p="${p}">${p}</button>`).join('')}<span class="score-max">van ${max}</span></div>`;
  }

  // bij elke figuur uit een tentamen de bron vermelden (ook nagetekende figuren zijn gebaseerd op de CCVX)
  function bronFiguren(el) {
    (el || document).querySelectorAll('.tfig').forEach(f => {
      if (f.querySelector('.fig-bron')) return;
      const p = document.createElement('p'); p.className = 'fig-bron'; p.textContent = 'Bron: CCVX';
      f.appendChild(p);
    });
  }

  return { bronFiguren, laad, index, kortDatum, Hoofd, context, cijfer, komma, totaal, onderwerp, bron, scoreKnoppen, MAANDEN };
})();
