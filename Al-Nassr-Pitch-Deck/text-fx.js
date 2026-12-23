/* text-fx: headline words rise in, supporting text soft-fades up.
   Plays when a slide turns .on, or when a step scene ([data-s]) turns .son. Layer on top of the existing .a fades. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SKIP = '.ph,.scr,.tph,.sqph,.squi,.tyfr,.p3d,.fti,.rail,.hmtag,svg,#ui,.acchips,.acfloat,.ghost,canvas,iframe';
  const HEAD = 'h1,h2';
  const BODY = 'p,.lead,.ey,.ankick,.quote,.tl-st>small,.tl-st>b,figcaption,.fact,.cap';
  const scopeOf = (el) => el.closest('[data-s]') || el.closest('.slide');
  const order = new Map();                       // scope -> next body index
  const mark = (el) => el.classList.add(el.closest('[data-s]') ? 'txs' : 'tx');

  // 1. headlines: split into word spans, keep <br>/<em>/inline tags
  document.querySelectorAll('.slide').forEach((s) => s.querySelectorAll(HEAD).forEach((h) => {
    if (h.closest(SKIP) || h.dataset.fx) return; h.dataset.fx = 1;
    let n = 0;
    const walk = (node) => [...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const parts = c.textContent.split(/(\s+)/); if (!c.textContent.trim()) return;
        const f = document.createDocumentFragment();
        parts.forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
          const w = document.createElement('span'); w.className = 'w'; w.textContent = p; w.style.setProperty('--td', (0.12 + n++ * 0.055).toFixed(3) + 's'); f.appendChild(w); });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    walk(h); mark(h);
    order.set(scopeOf(h), Math.max(order.get(scopeOf(h)) || 0, 0)); h.dataset.words = n;
  }));

  // 2. supporting text: soft fade-up after the headline
  document.querySelectorAll('.slide').forEach((s) => s.querySelectorAll(BODY).forEach((el) => {
    if (el.closest(SKIP) || el.classList.contains('a') || el.closest('.tb')) return;
    const sc = scopeOf(el), hd = sc.querySelector('[data-words]'), base = hd ? 0.3 + Math.min(+hd.dataset.words, 8) * 0.04 : 0.2;
    const i = order.get(sc) || 0; order.set(sc, i + 1);
    el.classList.add('tb'); el.style.setProperty('--td', Math.min(base + i * 0.08, 1.4).toFixed(2) + 's'); mark(el);
  }));
})();
