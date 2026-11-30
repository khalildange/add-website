/* Homepage extras borrowed from the editorial redesign preview: live counters, scroll reveal.
   Needs studios.js (window.DD). Every name drawn from data goes through DD.esc. */
(() => {
  const DD = window.DD;
  if (!DD) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = DD.esc;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('dx-js');

  /* ---------- Counters: real numbers from studios.js ---------- */
  const vals = { pillars: Object.keys(DD.CATS).length, members: DD.STUDIOS.length };
  $$('[data-count]').forEach(el => { const v = vals[el.dataset.count] ?? +el.dataset.count; el.textContent = v; el.dataset.target = v; });
  const countUp = el => {
    const end = +el.dataset.target; if (reduce || !end) return;
    const t0 = performance.now(), dur = 1400;
    const f = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
    el.textContent = 0; requestAnimationFrame(f);
  };

  /* ---------- Soft reveal ---------- */
  // Only things site.js doesn't already animate. Selected work cards stay still (they sit in a swipeable row).
  const targets = $$('.pv-formats li, .dx-stats, .dx-timeline li');
  targets.forEach(el => el.classList.add('dx-reveal'));
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      e.target.querySelectorAll('[data-target]').forEach(countUp);
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: .1 });
    targets.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 90}ms`; io.observe(el); });
  } else targets.forEach(el => el.classList.add('is-in'));
})();
