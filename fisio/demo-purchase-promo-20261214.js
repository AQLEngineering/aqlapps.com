/* AQL Fisio public demo shell. No registration or billing logic. */
(() => {
  const root = document.getElementById('root');
  const inDemo = () => new URLSearchParams(location.search).get('mode') === 'demo';
  if (!root || !inDemo()) return;
  const promoEnds = Date.UTC(2027, 0, 1); // Midnight in Lisbon, end of the published campaign.
  const links = new Map();
  let queued = false;
  function makeLink() {
    const a = document.createElement('a');
    a.className = 'aql-demo-purchase';
    const title = document.createElement('span');
    title.className = 'aql-demo-purchase__label';
    title.textContent = 'Comprar ↗';
    const badge = document.createElement('span');
    badge.className = 'aql-demo-purchase__badge';
    a.append(title, badge);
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
      const promoActive = Date.now() < promoEnds;
      const badge = link.querySelector('.aql-demo-purchase__badge');
      const badgeText = es ? 'Oferta hasta el 31 dic.' : 'Oferta até 31 dez.';
      if (badge.textContent !== badgeText) badge.textContent = badgeText;
      badge.hidden = !promoActive;
      const action = es ? 'Comprar AQL Fisio (abre en otra pestaña)' : 'Comprar AQL Fisio (abre noutro separador)';
      const accessible = promoActive ? action + '. ' + badgeText : action;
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
  const remaining = promoEnds - Date.now();
  if (remaining > 0 && remaining < 2147483647) setTimeout(queue, remaining);
  queue();
})();
