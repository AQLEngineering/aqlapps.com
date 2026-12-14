/* AQL Fisio public demo shell. No registration or billing logic. */
(() => {
  const root = document.getElementById('root');
  const inDemo = () => new URLSearchParams(location.search).get('mode') === 'demo';
  if (!root || !inDemo()) return;
  const links = new Map();
  let queued = false;
  function makeLink() {
    const a = document.createElement('a');
    a.className = 'aql-demo-purchase';
    a.href = '/fisio/?signup=1';
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function reconcile() {
    queued = false;
    const es = document.documentElement.lang.toLowerCase().startsWith('es');
    const docks = inDemo() && root.childElementCount ? Array.from(root.querySelectorAll('button[title],button[aria-label]')).filter(b => {
      if (![b.title,b.getAttribute('aria-label')].some(s => /^(Atualizar aplicação|Actualizar aplicación|Update application)$/.test(s || ''))) return false;
      const row = b.parentElement?.parentElement;
      return Boolean(b.closest('header') || row?.classList.contains('sticky'));
    }).map(b => b.parentElement) : [];
    const wanted = new Set(docks.length ? docks : inDemo() && root.childElementCount ? [document.body] : []);
    for (const [dock, link] of links) if (!wanted.has(dock)) { link.remove(); links.delete(dock); }
    for (const dock of wanted) {
      let link = links.get(dock);
      if (!link) { link = makeLink(); links.set(dock, link); }
      const label = 'Comprar';
      const accessible = es ? 'Comprar AQL Fisio (abre en otra pestaña)' : 'Comprar AQL Fisio (abre noutro separador)';
      if (link.textContent !== label) link.textContent = label;
      if (link.getAttribute('aria-label') !== accessible) link.setAttribute('aria-label', accessible);
      if (dock === document.body) link.classList.add('aql-demo-purchase--fallback');
      if (link.parentElement !== dock) dock.prepend(link);
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(reconcile); } };
  const observer = new MutationObserver(queue);
  observer.observe(root, {childList:true, subtree:true});
  observer.observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  addEventListener('popstate', queue);
  addEventListener('pageshow', queue);
  queue();
})();
