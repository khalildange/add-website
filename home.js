/* Homepage only. Needs site.js (makeSlider) and studios.js (window.DD).
   Every name drawn from data goes through DD.esc. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keys = ['featured', ...Object.keys(DD.CATS)];
  const tabs = document.getElementById('pillar-tabs'), panels = document.getElementById('pillar-panels');
  const sorted = list => list.sort((a, b) => DD.rank(b) - DD.rank(a) || a.name.localeCompare(b.name));
  // Featured: one member from each pillar that has members, in pillar order
  // Featured: members with a logo or photos, one per pillar first, topped up to three
  const featured = () => {
    const withPic = DD.STUDIOS.filter(s => s.logo);
    const picks = Object.keys(DD.CATS).map(k => sorted(withPic.filter(s => s.cat === k))[0]).filter(Boolean);
    sorted([...withPic]).forEach(s => { if (picks.length < 3 && !picks.includes(s)) picks.push(s); });
    return picks.slice(0, 3);
  };
  const byCat = k => k === 'featured' ? featured() : sorted(DD.STUDIOS.filter(s => s.cat === k));
  const label = k => k === 'featured' ? 'Featured' : DD.CATS[k];
  // Pillar intro image: a member's cover photo where there is one, otherwise the pillar's own mark
  const photo = (k, members) => {
    const lead = { architecture: 'phantom-grey-dynamic-ltd' }; // whose photo best represents the pillar
    const m = members.find(s => s.slug === lead[k] && DD.cover(s)) || members.find(s => DD.cover(s));
    return m
      ? `<figure class="pp-photo"><img src="${DD.esc(DD.cover(m))}"${DD.fit(DD.cover(m), '92vw', '430px', 4 / 3)} alt="Work by ${DD.esc(m.name)}" loading="lazy" decoding="async"><figcaption><a href="${DD.esc(DD.url(m))}">${DD.esc(m.name)}</a></figcaption></figure>`
      : `<div class="pillar-mark"><img src="img/pillars/${k}.svg" alt="" width="159" height="162" loading="lazy"></div>`;
  };
  tabs.innerHTML = keys.map((k, i) => { const n = byCat(k).length; return `<button type="button" role="tab" id="tab-${k}" data-pillar="${k}" aria-controls="panel-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"${n ? '' : ' class="is-open"'}><span class="pt-label">${label(k)}</span> <span class="pt-n${n ? '' : ' pt-open'}">${n ? n : 'Open'}</span>${n ? '' : '<span class="sr-only"> (founding spots open)</span>'}${n ? `<span class="sr-only">${n === 1 ? ' member' : ' members'}</span>` : ''}</button>`; }).join('');
  panels.innerHTML = keys.map((k, i) => {
    const members = byCat(k);
    return `<div class="pillar-panel" role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}" tabindex="0"${i ? ' hidden' : ''}>
      ${k === 'featured'
        ? `<div class="pp-intro"><span class="n">Across the pillars</span><h2>A first look</h2><p>A few of our members, from architecture and interiors to fashion. Use the tabs to see everyone in a pillar.</p></div>`
        : `<div class="pp-intro">${photo(k, members)}<span class="n">0${Object.keys(DD.CATS).indexOf(k) + 1}</span><h2>${DD.CATS[k]}</h2><p>${DD.CAT_INFO[k]}</p>${members.length ? `<a class="btn" href="directory.html?cat=${k}">All ${DD.esc(DD.CATS[k])} members</a>` : ''}</div>`}
      ${members.length ? `<div class="studio-grid pp-members${k === 'featured' ? ' pp-featured' : ''}">${members.map(s => DD.card(s, true)).join('')}</div>` : DD.openCard(k)}
    </div>`;
  }).join('');
  const btns = [...tabs.querySelectorAll('[role=tab]')];
  const section = document.getElementById('whos-in');
  const select = b => {
    section.dataset.pillar = b.dataset.pillar; // colours the section with the pillar's accent
    btns.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    // Phones: bring the chosen tab to the middle of the row
    const r = b.getBoundingClientRect(), t = tabs.getBoundingClientRect();
    tabs.scrollBy({ left: r.left - t.left - (t.width - r.width) / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  // The fade on the right of the row goes once the last tab is in view
  const tabsEnd = () => tabs.classList.toggle('at-end', tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 8);
  tabs.addEventListener('scroll', tabsEnd, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(tabsEnd).observe(tabs);
  tabsEnd();
  // ---- Member cards: a swipeable row with dots and arrows. It stays on the first card until the visitor moves it ----
  // The controls live in the intro: at its foot on wide screens, in one row beside or under the copy on small ones.
  document.querySelectorAll('.pp-members').forEach(t => {
    t.dataset.auto = 'off';
    makeSlider(t, 'member');
    t.scrollLeft = 0;
    const nav = t.parentElement.querySelector('.slider-nav'), intro = t.parentElement.querySelector('.pp-intro');
    if (nav) intro.append(nav);
  });

  section.dataset.pillar = 'featured';
  btns.forEach((b, i) => {
    b.addEventListener('click', () => { select(b);  });
    b.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const t = e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : d ? (i + d + btns.length) % btns.length : -1;
      if (t < 0) return;
      e.preventDefault(); const n = btns[t]; select(n); n.focus();
    });
  });

  /* ---------- Pillar strip: repeat the set to fill the width; each name opens its tab ---------- */
  const strip = document.querySelector('.strip-track');
  if (strip) {
    if (!reduce) {
      const set = [...strip.children];
      for (let n = 0; n < 3; n++) set.forEach(a => { const c = a.cloneNode(true); c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); strip.append(c); });
      strip.classList.add('is-moving');
    }
    strip.addEventListener('click', e => {
      const a = e.target.closest('[data-jump]'); if (!a) return;
      e.preventDefault();
      const tab = document.getElementById('tab-' + a.dataset.jump);
      select(tab);
      section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      tab.focus({ preventScroll: true });
    });
  }

  /* ---------- Accent: hovering anything tagged with a pillar tints the page accent ---------- */
  const root = document.documentElement;
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a[data-pillar], button[data-pillar], .studio[data-pillar]');
    if (t && t.dataset.pillar !== 'featured') root.dataset.accent = t.dataset.pillar; else delete root.dataset.accent;
  });

  /* ---------- Real numbers from studios.js, counted up once when seen ---------- */
  const vals = { pillars: Object.keys(DD.CATS).length, members: DD.STUDIOS.length };
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = el.dataset.target = vals[el.dataset.count] ?? +el.dataset.count; });
  const countUp = el => {
    const end = +el.dataset.target, t0 = performance.now();
    const f = t => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };

  /* ---------- District diagram: one pin per founding member, a trail, then a central home ----------
     Positions are illustrative (the caption says so), never real addresses. */
  const live = document.getElementById('sm-live');
  const SPOTS = [[150, 70], [62, 138], [96, 250], [204, 300], [318, 262], [352, 168], [262, 92], [168, 160], [280, 196], [40, 210], [236, 30], [140, 312], [410, 240], [110, 40]];
  if (live) {
    const HUB = [214, 190];
    const pins = DD.STUDIOS.slice(0, SPOTS.length).map((s, i) => ({ p: SPOTS[i], cat: s.cat }));
    const loop = [...pins].sort((a, b) => Math.atan2(a.p[1] - HUB[1], a.p[0] - HUB[0]) - Math.atan2(b.p[1] - HUB[1], b.p[0] - HUB[0])).map(x => x.p);
    // A smooth closed line through every pin
    const at = i => loop[(i + loop.length) % loop.length];
    let d = `M${at(0)}`;
    loop.forEach((_, i) => { const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(n => n.toFixed(1)).join(' ')}`; });
    live.innerHTML = `<defs><mask id="sm-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="340"><path class="sm-draw" pathLength="1" d="${d}"/></mask></defs>
      <g class="sm-spokes">${pins.map(({ p }) => `<path pathLength="1" d="M${HUB}L${p}"/>`).join('')}<path class="sm-out" pathLength="1" d="M${HUB}L214 4"/><path class="sm-out" pathLength="1" d="M${HUB}L4 92"/><path class="sm-out" pathLength="1" d="M${HUB}L470 318"/></g>
      <path class="sm-trail" mask="url(#sm-draw)" d="${d}"/>
      <g class="sm-hub" transform="translate(${HUB})"><circle class="sm-pulse" r="20"/><path d="M-15 14V-2a15 15 0 0 1 30 0v16z"/></g>
      ${pins.map(({ p, cat }, i) => `<g class="sm-pin" data-pillar="${cat}" transform="translate(${p})"><g style="--i:${i}"><circle r="12"/><circle r="5.5"/></g></g>`).join('')}`;
  }

  /* ---------- Scroll story: the stage nearest the middle of the screen drives the diagram ---------- */
  const story = document.querySelector('.story');
  const wide = matchMedia('(min-width: 960px)');
  const stages = [...document.querySelectorAll('.story-stages > li')];
  const setStage = n => { story.dataset.stage = n; stages.forEach(li => li.classList.toggle('is-now', !wide.matches || li.dataset.stage === String(n))); };
  if (story && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && wide.matches) setStage(e.target.dataset.stage); }), { rootMargin: '-45% 0px -45% 0px' });
    stages.forEach(li => io.observe(li));
    // Small screens have no sticky column: the diagram builds through its three stages once, when it comes into view
    const map = document.getElementById('story-map');
    const fit = () => setStage(wide.matches || !reduce ? story.dataset.stage : 3);
    wide.addEventListener('change', fit); fit();
    const play = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      play.disconnect();
      if (wide.matches || reduce) return;
      [[2, 900], [3, 3000]].forEach(([n, ms]) => setTimeout(() => { if (!wide.matches) setStage(n); }, ms));
    }, { threshold: .5 });
    play.observe(map);
  } else if (story) setStage(3);

  /* ---------- Reveals: pictures open like a curtain, the rest rises softly ---------- */
  const rise = [...document.querySelectorAll('.wall-item, .pv-formats li, .story-stats')];
  openUp(rise, el => el.querySelectorAll('[data-target]').forEach(countUp));

  /* ---------- Mouse only: hero cards drift ---------- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = document.querySelector('.ed-hero'), stage = document.getElementById('hero-stage');
    hero.addEventListener('pointermove', e => {
      stage.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); stage.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
    });
  }
})();
