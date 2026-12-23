/* cards-fx: floating offer cards (.sgc) as live app moments. Each plays when its scene turns .son. */
(() => {
  const PTS = 2350;
  const fmt = (n) => n.toLocaleString('en-US');
  document.querySelectorAll('.sgc').forEach((c) => {
    const bd = c.querySelector('.sgbd'); if (!bd) return;
    // fan strip: who + seat + points, same on every card
    const me = document.createElement('div'); me.className = 'sgme';
    me.innerHTML = '<span class="av">S</span><span class="who"><b>Sara</b><small>Block 112 · F9</small></span><span class="pt"><i>★</i><em>' + fmt(PTS) + '</em></span>';
    bd.prepend(me);
    if (c.classList.contains('c-pay')) {
      bd.querySelector('p').innerHTML = '<span class="mini-visa"></span>Sahl Al Nassr Visa •••• 4821';
      const fl = document.createElement('span'); fl.className = 'plus'; fl.textContent = '+30'; me.appendChild(fl);
    }
    if (c.classList.contains('c-rd')) {
      const r = document.createElement('div'); r.className = 'sgroute'; r.innerHTML = '<i class="car"></i><span>You</span><span>Gate B</span>';
      bd.querySelector('p').after(r);
    }
    if (c.classList.contains('c-wait')) {
      const q = document.createElement('div'); q.className = 'sgq'; q.innerHTML = '<span><b>4th</b> in line</span><i><em></em></i>';
      bd.querySelector('p').after(q);
    }
  });

  const T = new Map();
  const run = (scene) => {
    (T.get(scene) || []).forEach(clearTimeout); const ts = []; T.set(scene, ts); const at = (ms, f) => ts.push(setTimeout(f, ms));
    scene.querySelectorAll('.sgc').forEach((c) => {
      const h = c.querySelector('.sgh>b'), btn = c.querySelector('.sgbtn'), pt = c.querySelector('.pt em');
      c.classList.remove('done'); if (pt) pt.textContent = fmt(PTS);
      if (c.classList.contains('c-pay')) {
        btn.dataset.t = btn.dataset.t || btn.innerHTML; btn.innerHTML = btn.dataset.t;
        at(2600, () => btn.classList.add('press'));
        at(2900, () => { btn.classList.remove('press'); c.classList.add('done'); btn.innerHTML = '<b class="tick">✓</b>Paid · SAR 30';
          let n = PTS; const step = () => { n = Math.min(PTS + 30, n + 2); pt.textContent = fmt(n); if (n < PTS + 30) ts.push(setTimeout(step, 28)); }; at(350, step); });
      }
      if (c.classList.contains('c-rd')) {
        h.textContent = '3 min';
        at(2400, () => h.textContent = '2 min'); at(3800, () => h.textContent = '1 min');
        at(5200, () => { h.textContent = 'Here'; c.classList.add('done'); });
      }
      if (c.classList.contains('c-wait')) {
        const q = c.querySelector('.sgq b'); h.textContent = '3 min'; q.textContent = '4th';
        at(2400, () => q.textContent = '3rd'); at(3400, () => { q.textContent = '2nd'; h.textContent = '2 min'; });
        at(4400, () => { q.textContent = 'Next'; h.textContent = '1 min'; c.classList.add('done'); });
      }
    });
  };
  document.querySelectorAll('.scene').forEach((sc) => {
    if (!sc.querySelector('.sgc')) return;
    let was = false;
    const chk = () => { const on = sc.classList.contains('son') && sc.closest('.slide').classList.contains('on'); if (on && !was) run(sc); was = on; };
    new MutationObserver(chk).observe(sc, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(chk).observe(sc.closest('.slide'), { attributes: true, attributeFilter: ['class'] });
    chk();
  });
})();
