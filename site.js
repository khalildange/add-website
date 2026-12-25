/* ==========================================================================
   SITE SETTINGS — edit these before launch
   ========================================================================== */
window.SITE = {
  // Where messages go if no form service is set up (opens the visitor's email app).
  email: 'hello@example.com',

  // Form service endpoint, e.g. Formspree: 'https://formspree.io/f/abcdwxyz'
  // When set, every form on the site (enquiries, contact, listing applications,
  // RSVPs, newsletter) is sent straight to it, with no email app needed.
  formEndpoint: '',

  // Your WhatsApp number in international format, digits only (e.g. '2348012345678').
  // PLACEHOLDER: replace before launch.
  // Left empty until ADD's number is confirmed: WhatsApp buttons stay hidden.
  whatsapp: '',

  // Link to your WhatsApp Channel (from WhatsApp > Updates > Channels > Share). Leave '' to hide.
  whatsappChannel: '',

  // Social accounts. Leave '' and the footer shows "soon" instead of a dead link.
  social: { instagram: '', linkedin: '', x: '', tiktok: '' }
};

/* ---------- Events (events page, homepage and ADD page) ----------
   No fixed dates yet: ADD launches in 2027 and Abuja Creates follows from late 2027. */
/* ---------- One sector per quarter ----------
   3 or 4 times a year (once a quarter) one sector (pillar) is in focus.
   Keep 4 rows for four a year, or delete one for three. Fill in `sector` with a pillar key
   (architecture, interiors, art, fashion, objects, craft, media) once the order is decided.
   Leave it '' to show "Sector to be announced". */
window.SECTOR_QUARTERS = [
  { q: 'Q1', year: 2027, sector: '' },
  { q: 'Q2', year: 2027, sector: '' },
  { q: 'Q3', year: 2027, sector: '' },
  { q: 'Q4', year: 2027, sector: '' },
];
window.SECTOR_NAMES = { architecture: 'Architecture', interiors: 'Interiors', art: 'Art & Galleries', fashion: 'Fashion & Textiles', objects: 'Furniture & Objects', craft: 'Craft & Heritage', media: 'Media & Experience' };

// An event with `tba: true` shows its month and "To be announced", with no RSVP.
window.EVENTS = [
  { id: 'launch-2027', big: '2027', small: 'Launch', title: 'ADD launches in 2027', tba: true },
  { id: 'abuja-creates', big: 'Late', small: '2027', title: 'Abuja Creates, our annual festival', tba: true }
];

/* ==========================================================================
   Behaviour
   ========================================================================== */
(function () {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: compact on scroll ---------- */
  const header = document.querySelector('header.site');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Navigation: dropdowns + mobile panel ---------- */
  const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('nav');
  const triggers = $$('.nav-trigger');
  // Escape (or a second click) also closes a menu the mouse is resting on; it opens on hover again once the mouse has left
  const dismiss = t => { const g = t.closest('.nav-group'); if (!g.matches(':hover')) return; g.classList.add('is-dismissed'); g.addEventListener('mouseleave', () => g.classList.remove('is-dismissed'), { once: true }); };
  const closeMenus = except => triggers.forEach(t => { if (t !== except) t.setAttribute('aria-expanded', 'false'); });
  triggers.forEach(t => {
    t.addEventListener('click', e => {
      e.stopPropagation();
      const open = t.getAttribute('aria-expanded') !== 'true';
      closeMenus(t);
      t.setAttribute('aria-expanded', open);
      if (open) t.closest('.nav-group').classList.remove('is-dismissed'); else dismiss(t);
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav-group')) closeMenus(); });

  const setPanel = open => {
    if (!nav || !toggle) return;
    if (open && header) document.documentElement.style.setProperty('--header-h', Math.round(header.getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    $$('main, footer.site').forEach(el => { el.inert = open; });
    toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    if (open) setTimeout(() => nav.querySelector('a, button')?.focus(), 0);
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setPanel(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setPanel(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1024 && nav.classList.contains('open')) setPanel(false); });
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const openTrigger = triggers.find(t => t.getAttribute('aria-expanded') === 'true');
    const hovered = triggers.find(t => t.closest('.nav-group').matches(':hover'));
    if (hovered) dismiss(hovered);
    if (openTrigger) { closeMenus(); openTrigger.focus(); }
    else if (nav?.classList.contains('open')) { setPanel(false); toggle.focus(); }
  });

  /* ---------- WhatsApp links: <a data-wa data-wa-text="..." data-wa-number="(optional)"> ---------- */
  window.waLink = (number, text) => `https://wa.me/${String(number).replace(/\D/g, '')}${text ? '?text=' + encodeURIComponent(text) : ''}`;
  window.applyWhatsApp = (root = document) => $$('[data-wa]', root).forEach(a => {
    const num = a.dataset.waNumber || SITE.whatsapp;
    if (!num) { a.hidden = true; return; }
    a.href = waLink(num, a.dataset.waText || '');
    a.target = '_blank'; a.rel = 'noopener';
  });
  applyWhatsApp();

  $$('[data-wa-channel]').forEach(a => { if (SITE.whatsappChannel) { a.href = SITE.whatsappChannel; a.target = '_blank'; a.rel = 'noopener'; } else a.hidden = true; });

  $$('[data-social]').forEach(a => {
    const url = SITE.social[a.dataset.social];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else a.closest('li').hidden = true;
  });
  // Hide a list (e.g. the footer's Follow column) when none of its channels are live yet.
  $$('footer.site .foot-grid > div:not(.foot-about)').forEach(col => {
    if (col.querySelector('[data-social], [data-wa-channel]') && !col.querySelector('li:not([hidden]) a:not([hidden])')) {
      col.hidden = true; col.closest('.foot-grid').classList.add('no-follow');
    }
  });

  /* ---------- Form validation: clear, inline, friendly ---------- */
  const labelText = el => {
    const l = el.closest('label') || document.querySelector(`label[for="${el.id}"]`);
    const t = l ? [...l.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim() : '';
    return (t || el.placeholder || el.name || 'this field').replace(/\s+/g, ' ').trim();
  };
  const messageFor = el => {
    const v = el.validity;
    if (el.dataset.error && !v.valueMissing) return el.dataset.error;
    if (v.valueMissing) {
      if (el.type === 'checkbox') return 'Please tick this box to continue.';
      if (el.type === 'email') return 'Please enter your email address.';
      return `${el.tagName === 'SELECT' ? 'Please choose' : 'Please fill in'} “${labelText(el)}”.`;
    }
    if (v.typeMismatch && el.type === 'email') return 'Please enter a valid email address, like name@example.com.';
    if (v.typeMismatch && el.type === 'url') return 'Please enter a full web address, starting with https://';
    if (v.patternMismatch) return el.title || 'Please check the format.';
    return el.validationMessage;
  };
  const isLive = el => el.willValidate && !el.closest('[hidden]') && el.type !== 'hidden' && el.name !== '_gotcha';
  const showError = (el, msg) => {
    const host = el.closest('label') || el.parentElement;
    let err = host.querySelector(':scope > .field-error');
    if (!msg) { el.removeAttribute('aria-invalid'); if (err) { el.removeAttribute('aria-describedby'); err.remove(); } return true; }
    if (!err) {
      err = document.createElement('span'); err.className = 'field-error';
      err.id = (el.id || el.name) + '-err-' + Math.random().toString(36).slice(2, 6);
      host.appendChild(err);
    }
    err.textContent = msg;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', err.id);
    return false;
  };
  const check = el => showError(el, el.checkValidity() ? '' : messageFor(el));
  const validate = scope => {
    const fields = $$('input, select, textarea', scope).filter(isLive);
    const bad = fields.filter(el => !check(el));
    if (bad.length) bad[0].focus({ preventScroll: false });
    return !bad.length;
  };

  /* ---------- Multi-step forms: <fieldset class="form-step" data-title="..."> ---------- */
  const setupSteps = form => {
    const steps = $$('.form-step', form);
    if (steps.length < 2) return null;
    const bar = document.createElement('ol'); bar.className = 'step-bar'; bar.setAttribute('aria-label', 'Form progress');
    bar.innerHTML = steps.map((s, i) => `<li><span>${i + 1}</span>${s.dataset.title}</li>`).join('');
    form.prepend(bar);
    const nav = document.createElement('div'); nav.className = 'step-nav full';
    nav.innerHTML = '<button type="button" class="btn" data-back>← Back</button><button type="button" class="btn solid" data-next>Continue →</button>';
    const foot = form.querySelector('.form-foot'); foot.before(nav);
    let i = 0;
    const visible = s => !s.dataset.skip;
    const go = n => {
      i = n;
      steps.forEach((s, k) => s.hidden = k !== i);
      $$('li', bar).forEach((li, k) => { li.classList.toggle('done', k < i); li.classList.toggle('now', k === i); li.toggleAttribute('hidden', !visible(steps[k])); });
      const last = steps.slice(i + 1).every(s => !visible(s));
      nav.querySelector('[data-back]').hidden = i === 0;
      nav.querySelector('[data-next]').hidden = last;
      foot.hidden = !last;
    };
    const move = dir => { let n = i + dir; while (steps[n] && !visible(steps[n])) n += dir; if (steps[n]) { go(n); form.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' }); steps[n].querySelector('input, select, textarea')?.focus({ preventScroll: true }); } };
    nav.querySelector('[data-next]').addEventListener('click', () => { if (validate(steps[i])) move(1); });
    nav.querySelector('[data-back]').addEventListener('click', () => move(-1));
    form.addEventListener('stepschange', () => go(i));
    go(0);
    return {
      reset: () => go(0),
      // True when no later step is left to fill in (the submit button is showing)
      onLast: () => steps.slice(i + 1).every(s => !visible(s)),
      // Pressing Enter on an earlier step: check this step, then move on instead of sending
      advance: () => { if (validate(steps[i])) move(1); }
    };
  };

  // ADD's address, or nothing while it is still the placeholder: never send visitors to an inbox that doesn't exist
  const inbox = /example\.com$/.test(SITE.email || '') ? '' : SITE.email;

  /* ---------- Forms: <form data-form data-subject="..." [data-to="..."]> with a [data-status] element ---------- */
  window.wireForms = (root = document) => $$('form[data-form]', root).forEach(form => {
    if (form.dataset.wired) return;
    form.dataset.wired = '1';
    form.noValidate = true;
    const steps = setupSteps(form);
    // The message line can sit inside the form or right next to it (as on the newsletter bands)
    const status = form.querySelector('[data-status]') || form.parentElement?.querySelector(':scope > [data-status]');
    const say = (msg, ok) => { if (status) { status.textContent = msg; status.className = 'form-status ' + (ok ? 'ok' : 'err'); } };

    // Validate a field when the visitor leaves it, then live as they fix it.
    form.addEventListener('focusout', e => { const el = e.target; if (isLive(el) && (el.value || el.dataset.touched)) { el.dataset.touched = 1; check(el); } });
    // Once the last highlighted field is fixed, the "check the highlighted fields" line goes too.
    const recheck = e => {
      if (!e.target.getAttribute('aria-invalid')) return;
      check(e.target);
      if (status?.classList.contains('err') && !form.querySelector('[aria-invalid]')) say('', true);
    };
    form.addEventListener('input', recheck);
    form.addEventListener('change', recheck);

    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      if (form.querySelector('[name=_gotcha]')?.value) return; // spam trap
      if (steps && !steps.onLast()) { steps.advance(); return; } // not on the last step yet
      if (!validate(form)) { say('Please check the highlighted fields.', false); return; }
      const data = new FormData(form);
      data.delete('_gotcha');
      $$('[hidden] [name]', form).forEach(el => { if (!el.closest('.form-step:not([data-skip])')) data.delete(el.name); });
      const subject = form.dataset.subject || 'Website message';
      const btn = form.querySelector('[type=submit]');

      if (SITE.formEndpoint) {
        data.append('_subject', subject);
        if (form.dataset.to) data.append('studio_email', form.dataset.to);
        btn.disabled = true; btn.classList.add('is-loading'); say('Sending…', true);
        try {
          const r = await fetch(SITE.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!r.ok) throw new Error(r.status);
          form.reset(); steps?.reset();
          // Back on step 1 the row with the submit button is hidden, so the thank-you line moves out from it
          if (steps && status) form.querySelector('.form-foot').after(status);
          form.classList.add('is-sent');
          say(form.dataset.success || 'Thank you. Your message has been sent.', true);
          status?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        } catch (e) {
          say(`Sorry, that didn't send. Please try again${inbox ? `, or email ${inbox}` : ' in a few minutes'}.`, false);
        } finally { btn.disabled = false; btn.classList.remove('is-loading'); }
      } else if (!form.dataset.to && !inbox) {
        // Neither a form service nor an address is set: say so, and keep what the visitor typed
        say("Sorry, this form isn't connected yet, so nothing was sent. Please check back soon.", false);
      } else {
        // No form service yet: open the visitor's email app with the message filled in.
        const body = [...data.entries()].filter(([, v]) => typeof v === 'string' && v.trim())
          .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join('\n');
        location.href = `mailto:${form.dataset.to || inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + '\n\n(Sent via ADD, Abuja Design District)')}`;
        say('Your email app should open with your message ready to send.', true);
      }
    });
  });
  wireForms();

  /* ---------- Compact event lists: <div class="events" data-events="3"> ---------- */
  $$('[data-events]').forEach(el => {
    el.innerHTML = EVENTS.slice(0, +el.dataset.events || EVENTS.length).map(e => `
      <div class="event"><time>${e.big}<small>${e.small}</small></time>
        <div><h3>${e.title}</h3></div>
        ${e.tba ? '<span class="ec-tba">Details soon</span>' : `<a class="btn" href="events.html#${e.id}">${e.id === 'abuja-creates' ? 'Register interest' : 'RSVP'}</a>`}</div>`).join('');
  });

  /* ---------- Event cards: <div class="event-cards" data-event-cards="4"> ---------- */
  $$('[data-event-cards]').forEach(el => {
    el.innerHTML = EVENTS.slice(0, +el.dataset.eventCards || EVENTS.length).map(e => e.tba ? `
      <div class="event-card tba">
        <span class="ec-date"><b>${e.big}</b><small>${e.small}</small></span>
        <h3>${e.title}</h3>
        <span class="ec-tba">Details soon</span>
      </div>` : `
      <a class="event-card" href="events.html#${e.id}">
        <span class="ec-date"><b>${e.big}</b><small>${e.small}</small></span>
        <h3>${e.title}</h3>
        <span class="ec-go">${e.id === 'abuja-creates' ? 'Register interest' : 'RSVP'} <i aria-hidden="true">↗</i></span>
      </a>`).join('');
  });

  /* ---------- One sector per quarter: <div data-sector-quarters> ---------- */
  $$('[data-sector-quarters]').forEach(el => {
    const used = new Set(SECTOR_QUARTERS.map(x => x.sector).filter(Boolean));
    el.innerHTML = SECTOR_QUARTERS.map((x, i) => `
      <div class="sq${x.sector ? '' : ' tba'}${i === 0 ? ' first' : ''}">
        <span class="sq-when"><b>${x.q}</b></span>
        <span class="sq-sector">${x.sector ? SECTOR_NAMES[x.sector] : 'Sector to be announced'}</span>
      </div>`).join('') + `
      <p class="sq-rotation"><span>In the rotation</span>${Object.entries(SECTOR_NAMES).map(([k, v]) => `<a class="${used.has(k) ? 'on' : ''}" href="directory.html?cat=${k}">${v}</a>`).join('')}</p>`;
  });

  /* ---------- Sliders: a swipeable row with dots, arrows and a gentle auto-advance ---------- */
  const stillMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.makeSlider = function (track, noun) {
    const cards = [...track.children];
    track.classList.add('slider');
    track.setAttribute('tabindex', '0');
    track.setAttribute('aria-label', `${noun[0].toUpperCase() + noun.slice(1)}s, swipe or use the arrows`);
    if (cards.length < 2) return;
    const nav = document.createElement('div');
    nav.className = 'slider-nav';
    nav.innerHTML = `<div class="slider-dots">${cards.map((_, i) => `<button type="button" aria-label="Show ${noun} ${i + 1} of ${cards.length}"></button>`).join('')}</div>
      <div class="slider-arrows"><button type="button" class="prev" aria-label="Previous ${noun}">←</button><button type="button" class="next" aria-label="Next ${noun}">→</button></div>`;
    track.after(nav);
    const dots = [...nav.querySelectorAll('.slider-dots button')];
    const at = () => { const x = track.scrollLeft; let best = 0; cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - track.offsetLeft - x) < Math.abs(cards[best].offsetLeft - track.offsetLeft - x)) best = i; }); return best; };
    const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const go = i => { const n = (i + cards.length) % cards.length; track.scrollTo({ left: cards[n].offsetLeft - track.offsetLeft, behavior: stillMotion ? 'auto' : 'smooth' }); };
    const still = track.dataset.auto === 'off';
    // Still rows show one dot per place the row can stop, and no controls at all when every card already fits
    const lastStop = () => { const max = track.scrollWidth - track.clientWidth - 4; const i = cards.findIndex(c => c.offsetLeft - track.offsetLeft >= max); return i < 0 ? cards.length - 1 : i; };
    const mark = () => {
      if (!track.clientWidth) return; // hidden tab: measured when it opens
      const last = still ? lastStop() : cards.length - 1, i = atEnd() ? last : at();
      dots.forEach((d, k) => { d.setAttribute('aria-current', k === i ? 'true' : 'false'); if (still) d.hidden = k > last; });
      if (still) nav.hidden = last === 0;
    };
    if (still && 'ResizeObserver' in window) new ResizeObserver(mark).observe(track);
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    nav.querySelector('.prev').addEventListener('click', () => go(at() - 1));
    nav.querySelector('.next').addEventListener('click', () => go(atEnd() ? 0 : at() + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    mark();
    // Auto-advance every 5s while visible; pause on hover, focus or touch. data-auto="off" keeps the row still
    if (stillMotion || still) return;
    let paused = false;
    ['mouseenter', 'focusin', 'touchstart'].forEach(ev => track.parentElement.addEventListener(ev, () => { paused = true; }, { passive: true }));
    ['mouseleave', 'focusout'].forEach(ev => track.parentElement.addEventListener(ev, () => { paused = false; }));
    setInterval(() => {
      if (paused || document.hidden || track.closest('[hidden]')) return;
      const r = track.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      go(atEnd() ? 0 : at() + 1);
    }, 5000);
  };

  /* ---------- Hero video: a still frame for reduced motion; pause when off screen to save battery ---------- */
  // The clip only starts downloading once the rest of the page has loaded, so the first view appears faster.
  // Visitors with reduced motion, a data-saver setting or a 2G connection just keep the still picture.
  $$('.hero-video').forEach(v => {
    if (reduceMotion) { v.autoplay = false; v.pause(); return; }
    if (navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType))) return;
    const start = () => {
      $$('source[data-src]', v).forEach(s => { s.src = s.dataset.src; s.removeAttribute('data-src'); });
      v.load();
      v.playbackRate = 0.8;
      if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) v.play().catch(() => {}); else v.pause(); })).observe(v);
      else v.play().catch(() => {});
    };
    if (document.readyState === 'complete') setTimeout(start, 200);
    else window.addEventListener('load', () => setTimeout(start, 200), { once: true });
  });

  /* ---------- Motion: hero entrance, gentle parallax, reveals for headings and images ---------- */
  document.documentElement.classList.add('js-motion');
  if (!reduceMotion) {
    // Hero: text rises in on load; the background drifts slower than the page as you scroll
    const hero = document.querySelector('.hero-xl');
    if (hero) {
      requestAnimationFrame(() => hero.classList.add('hero-in'));
      const media = hero.querySelector('.hero-xl-media');
      if (media) {
        let ticking = false;
        const drift = () => { const y = Math.min(window.scrollY, hero.offsetHeight); media.style.transform = `translate3d(0, ${y * 0.2}px, 0)`; ticking = false; };
        window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
      }
    }
    // Section headings and images reveal as they come into view.
    // Uses a simple position check on scroll, so nothing can be skipped or left hidden.
    const targets = $$('.section-head, .wi-img, .work-gallery figure, .pp-intro, .founders-grid, .benefits li')
      .filter(el => !el.closest('.slider, .work-strip'));
    targets.forEach(el => el.classList.add('will-reveal'));
    let pend = false;
    const check = () => {
      pend = false;
      const lim = window.innerHeight * 0.92;
      targets.forEach(el => { if (!el.classList.contains('seen') && el.getBoundingClientRect().top < lim) el.classList.add('seen'); });
    };
    const queue = () => { if (!pend) { pend = true; setTimeout(check, 60); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    check();
    setTimeout(check, 400);
  }

  /* ---------- Hung pictures: each .wall-item opens as it comes into view ---------- */
  window.openUp = (els, then) => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('can-reveal');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in'); then?.(e.target); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px', threshold: .05 });
    els.forEach(el => io.observe(el));
  };

  /* ---------- Mouse only: a "View" label follows the pointer over pictures inside [data-cursor] ---------- */
  if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let pill, x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0;
    const label = () => {
      pill = document.querySelector('.cursor-pill');
      if (!pill) { pill = document.createElement('div'); pill.className = 'cursor-pill'; pill.setAttribute('aria-hidden', 'true'); pill.textContent = 'View →'; document.body.append(pill); }
      pill.hidden = false;
    };
    const move = () => { x += (tx - x) * .22; y += (ty - y) * .22; pill.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = on || Math.abs(tx - x) > .5 ? requestAnimationFrame(move) : 0; };
    document.addEventListener('pointermove', e => {
      const over = !!e.target.closest?.('[data-cursor] .wall-img');
      if (!over && !on) return;
      if (!pill) label();
      tx = e.clientX; ty = e.clientY;
      if (over && !on) { x = tx; y = ty; }
      on = over; pill.classList.toggle('is-on', on);
      if (on && !raf) raf = requestAnimationFrame(move);
    }, { passive: true });
    document.addEventListener('scroll', () => { on = false; pill?.classList.remove('is-on'); }, { passive: true });
  }

  /* ---------- Growth stages: draw the timeline and bring each stage in as it scrolls into view ---------- */
  $$('.stages').forEach(ol => {
    ol.classList.add('stages-anim');
    if (reduceMotion || !('IntersectionObserver' in window)) { ol.classList.add('in-view'); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { ol.classList.add('in-view'); io.disconnect(); } }), { threshold: .25 });
    io.observe(ol);
  });

  /* ---------- Gentle reveal on scroll (skipped for reduced motion) ---------- */
  window.reveal = (root = document) => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const io = window.__revealIO || (window.__revealIO = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' }));
    $$('.card, .pillar, .studio, .programme, .tier, .event, .event-card, .start-tile, .offer-list li, .project-card, .stages li, .steps li', root).forEach((el, k) => {
      if (el.dataset.rv || el.getBoundingClientRect().top < window.innerHeight) return; // never hide what's already on screen
      el.dataset.rv = 1; el.classList.add('rv'); el.style.transitionDelay = `${(k % 3) * 60}ms`;
      io.observe(el);
    });
  };
  window.addEventListener('load', () => reveal());
})();

/* ---------- Make every "ADD" in the visible text stand out ----------
   Wraps each standalone ADD (also "ADD's") in <span class="add-mark">. Skips the logo wordmark,
   form fields, scripts and anything already marked. Watches for text the page adds later
   (member cards, pillar panels, search results, form messages). */
(() => {
  const RE = /\bADD\b/g;
  const SKIP = 'script, style, noscript, textarea, option, title, svg, .wordmark, .add-mark, [contenteditable]';
  const mark = root => {
    if (!root || (root.nodeType === 1 && root.closest(SKIP))) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (RE.lastIndex = 0, RE.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(SKIP)))
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/(\bADD\b)/).forEach(part => {
        if (part === 'ADD') { const s = document.createElement('span'); s.className = 'add-mark'; s.textContent = 'ADD'; frag.appendChild(s); }
        else if (part) frag.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(frag, n);
    });
  };
  const start = () => {
    mark(document.body);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1) mark(n);
      else if (n.nodeType === 3 && n.parentElement) mark(n.parentElement);
    }))).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
