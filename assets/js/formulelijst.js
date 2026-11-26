/*
 * De formulelijst van het tentamen in een venster. Elke knop of link met data-formulelijst opent hem.
 * De inhoud staat in content/<vak>/formulelijst.js (FORMULELIJST). Bron: CCVX.
 */
(() => {
  'use strict';
  const vak = () => document.body.dataset.vak || 'wiskunde-a';
  let d = null;
  function open() {
    const lijst = (window.FORMULELIJST || {})[vak()];
    if (!lijst) return;
    if (!d) {
      d = document.createElement('dialog');
      d.id = 'formulelijst'; d.className = 'dlg-wide'; d.setAttribute('aria-labelledby', 'fl-h');
      d.innerHTML = `<div class="dlg-h"><h2 id="fl-h">Formulelijst</h2><button class="btn iconbtn" type="button" aria-label="Sluiten" data-sluit><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
        <p class="dlg-intro">Deze lijst staat ook achterin het echte tentamen. Je mag hem daar dus gebruiken.</p>
        <div class="fl">${lijst.map(s => `<section><h3>${s.kop}</h3>${s.html}</section>`).join('')}</div>
        <p class="bron">Bron: <a href="https://www.ccvx.nl" target="_blank" rel="noopener">CCVX</a></p>`;
      document.body.appendChild(d);
      d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-sluit]')) d.close(); });
      Wiskunde.zet(d);
    }
    d.showModal();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-formulelijst]'); if (b) { e.preventDefault(); open(); } });
})();
