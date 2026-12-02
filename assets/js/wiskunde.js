/*
 * Wiskunde op de pagina: laadt MathJax pas als het nodig is, en zet formules (\( \) en \[ \]) om.
 * Gebruik: Wiskunde.zet(element) — geeft een Promise.
 */
const Wiskunde = (() => {
  const EIGEN = new URL('../vendor/mathjax/tex-svg.js', document.currentScript ? document.currentScript.src : location.href).href;
  let laden = null;
  function laad() {
    if (window.MathJax && window.MathJax.typesetPromise) return Promise.resolve();
    if (laden) return laden;
    window.MathJax = window.MathJax || {
      tex: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']] },
      svg: { fontCache: 'global', displayAlign: 'left', displayIndent: '0' },
      startup: { typeset: false },
    };
    // Eerst de kopie op onze eigen server (een blokker of trage verbinding op iPhone/iPad hield de CDN soms tegen),
    // lukt dat niet, dan de CDN.
    const script = src => new Promise((ok, fout) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => (window.MathJax.startup && window.MathJax.startup.promise ? window.MathJax.startup.promise : Promise.resolve()).then(ok, ok);
      s.onerror = () => { s.remove(); fout(new Error('laden mislukt: ' + src)); };
      document.head.appendChild(s);
    });
    laden = script(EIGEN).catch(() => script('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js'));
    laden.catch(() => { laden = null; });
    return laden;
  }
  let rij = Promise.resolve();
  function zet(el) {
    rij = rij.then(() => laad()).then(() => window.MathJax.typesetPromise(el ? [el] : undefined)).catch(e => console.warn('Formules zetten mislukt', e));
    return rij;
  }
  return { laad, zet };
})();
