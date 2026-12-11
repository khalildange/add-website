// Member listings shared by the directory, The District, the homepage and profiles.
window.DD = {
  // The seven ADD pillars, in their official order. Directory, Abuja page and homepage all use these.
  CATS: {
    architecture: 'Architecture',
    interiors: 'Interiors',
    art: 'Art & Galleries',
    fashion: 'Fashion & Textiles',
    objects: 'Furniture & Objects',
    craft: 'Craft & Heritage',
    media: 'Media & Experience'
  },
  CAT_INFO: {
    architecture: 'Architecture firms, landscape architects and urban designers',
    interiors: 'Interior designers, lighting and finishing specialists, and fit-out firms: the main specifiers of members\' work',
    fashion: 'Fashion houses, modest fashion, accessories, scarves, textile designers and weavers',
    objects: 'Furniture makers, product designers, ceramicists, metalworkers and lighting makers',
    craft: 'Traditional artisans and craft guilds: dyers, brass and glass workers, leatherworkers and carvers',
    art: 'Painters, sculptors, mixed-media and textile artists; galleries and curators; printmakers and fabricators; and art advisors. The pillar connects artists with the architects and interior designers who commission and specify art for hotels, offices and homes. Collectors join as Friends of ADD.',
    media: 'Editorial, photography, film, branding and social media studios, and event producers'
  },
  // Membership tiers. Only patron and maker show a badge on cards.
  TIERS: { patron: 'Founding Patron', studio: 'Studio Member', maker: 'Maker' },
  CITIES: ['Abuja'],
  // ADD members. Pillars with no members show "coming soon".
  STUDIOS: [
    // Only add details the member has confirmed. Optional: tier, area, blurb, tags,
    // logo (image path), logoBg (the logo's background colour), logoWide (true for a wide wordmark).
    // ---- Architecture (By Ngogo also works in interiors; Architecture is its primary pillar) ----
    { name: 'Phantom Grey Dynamic Ltd.', cat: 'architecture', discipline: 'Architecture & building consultancy', city: 'Abuja', art: 'p-concrete', logo: 'img/members/phantom-grey-dynamic-ltd-wide.webp', logoBg: '#efeeea', logoWide: true, blurb: 'A building consultancy offering architecture, consultancy, training and retreats.', tags: ['Architecture', 'Consultancy', 'Training', 'Retreats'] },
    { name: 'By Ngogo', cat: 'architecture', discipline: 'Biophilic architecture & photography', city: 'Abuja', art: 'p-sun', logo: 'img/members/by-ngogo.webp', logoBg: '#ece7e4', blurb: 'Biophilic architecture and light-and-shadow photography: a blend of architecture and photography.', tags: ['Biophilic architecture', 'Landscape design', 'Architectural photography', 'Interior photography'] },
    // ---- Interiors ----
    { name: 'Studio ATÓR', cat: 'interiors', discipline: 'Interior design', city: 'Abuja', art: 'p-breeze', logo: 'img/members/studio-ator.webp', logoBg: '#a5a195', blurb: 'An interior design studio curating spaces with intention, from living and dining rooms to kitchens, bedrooms and bathrooms.', tags: ['Interior design', 'Residential interiors', 'Kitchens & bathrooms'] }, // TODO: Studio ATÓR to confirm the longer blurb and the two new tags (taken from their project photos)
    // ---- Fashion & Textiles ----
    { name: 'House of Arya', cat: 'fashion', city: 'Abuja', art: 'p-indigo-dye', logo: 'img/members/house-of-arya.webp', logoBg: '#000', blurb: 'Ready-to-wear, bespoke tailoring and made-to-measure clothing.', tags: ['Ready to wear', 'Bespoke tailoring', 'Made to measure'] },
    { name: 'AW Clothiers', cat: 'fashion', discipline: 'Embroidery & tailoring', city: 'Abuja', area: 'Gwarinpa', art: 'p-asooke', logo: 'img/members/aw-clothiers.webp', logoBg: '#f7f4e5', blurb: 'High-end embroidered ready-to-wear, made in Nigeria. Experts in embroidery, sequin beading and tailoring.', tags: ['Embroidery', 'Sequin beading', 'Tailoring', 'Ready to wear'] },
    { name: 'Shirohige', cat: 'fashion', discipline: 'Bespoke, ready-to-wear & couture', city: 'Abuja', area: 'Gwarinpa', art: 'p-indigo-dye', logo: 'img/members/shirohige.webp', logoBg: '#ffffff', blurb: 'A Gwarinpa fashion house making bespoke, ready-to-wear and couture pieces for women.', tags: ['Bespoke', 'Ready to wear', 'Couture', 'Kaftans'] },
    // ---- Art & Galleries ----
    { name: 'Salim Arts', cat: 'art', city: 'Abuja', art: 'p-palm' },
  ]
};

// Profile details, keyed by slug (see DD.slug). Studios without an entry get a simpler profile.
// projects: [title, type, year, pattern]
DD.DETAILS = {
  // 'studio-slug': { founded: 2020, team: '5 people', about: ['…'], services: ['…'], email: '' },
  'shirohige': { galleryShape: 'portrait',
    address: 'No. 6 Sunday Awoniyi Street, Gwarinpa, Abuja',
    gallery: [
      ['img/members/shirohige/embroidered-kaftan.webp', 'Embroidered kaftan'],
      ['img/members/shirohige/embellished-set.webp', 'Embellished set'],
      ['img/members/shirohige/rust-gown.webp', 'Rust gown'],
      ['img/members/shirohige/lace-gown.webp', 'Lace gown'],
      ['img/members/shirohige/print-fitting.webp', 'Print gown at a fitting'],
      ['img/members/shirohige/print-dress.webp', 'Print dress'],
    ] },
  'phantom-grey-dynamic-ltd': { founded: 2016,
    gallery: [
      ['img/members/phantom-grey/meethaq-hotel.webp', 'Meethaq Hotel, design image', 'wide'],
      ['img/members/phantom-grey/ambiiflora-lounge.webp', 'Ambiiflora, lounge'],
      ['img/members/phantom-grey/ambiiflora-bed1.webp', 'Ambiiflora, bedroom'],
    ] },
  'aw-clothiers': { founded: 2016, galleryShape: 'portrait', cover: 'img/members/aw-clothiers/runway-2.webp',
    address: 'No 16, Joseph Waku Street, off First Avenue, Gwarinpa, Abuja',
    // Garment and detail shots, plus two AI-generated runway images
    gallery: [
      ['img/members/aw-clothiers/runway.webp', 'On the runway'],
      ['img/members/aw-clothiers/runway-2.webp', 'On the runway'],
      ['img/members/aw-clothiers/embroidered-neckline.webp', 'Embroidered neckline'],
      ['img/members/aw-clothiers/lace-applique-sleeve.webp', 'Lace appliqué sleeve'],
      ['img/members/aw-clothiers/fringe-flower-embroidery.webp', 'Fringed flower embroidery'],
      ['img/members/aw-clothiers/embroidery-detail.webp', 'Embroidery detail'],
    ] },
  'by-ngogo': { cover: 'img/members/by-ngogo/ambiiflora-lounge.webp',
    gallery: [
      ['img/members/by-ngogo/emirs-palace-bida.webp', "The Emir's Palace, Bida, Niger State"],
      ['img/members/by-ngogo/garden-retreat.webp', 'Garden retreat: rattan, wood and greenery', 'wide'],
      ['img/members/by-ngogo/ambiiflora-lounge.webp', 'Ambiiflora Residences, lounge'],
      ['img/members/by-ngogo/ibn-tulun-mosque.webp', 'Ibn Tulun Mosque, Cairo'],
      ['img/members/by-ngogo/outdoor-lounge.webp', 'Outdoor lounge', 'wide'],
      ['img/members/by-ngogo/ambiiflora-bedroom.webp', 'Ambiiflora Residences, bedroom'],
    ] },
  'studio-ator': {
    // gallery: [image, caption, shape]. Shape is 'wide' or 'square'; leave it out for upright photos
    gallery: [
      ['img/members/studio-ator/dining-room.webp', 'Dining room', 'wide'],
      ['img/members/studio-ator/living-room.webp', 'Living room', 'wide'],
      ['img/members/studio-ator/staircase.webp', 'Staircase and landing', 'square'],
      ['img/members/studio-ator/bedroom.webp', 'Bedroom'],
      ['img/members/studio-ator/kitchen.webp', 'Kitchen and dining', 'wide'],
      ['img/members/studio-ator/vanity.webp', 'Bathroom vanity', 'square'],
    ] },
};

DD.slug = name => name.replace(/[Ƙƙ]/g, m => m === 'Ƙ' ? 'K' : 'k').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
DD.STUDIOS.forEach(s => { s.slug = DD.slug(s.name); });
DD.find = slug => DD.STUDIOS.find(s => s.slug === slug);
DD.url = s => `studio.html?s=${s.slug}`;

DD.esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
DD.place = s => [s.area, s.city].filter(Boolean).join(', ');
// Photo sizes, written by build.py: src: [width, height, [widths of the smaller copies in img/sized/]]
DD.IMAGES = {
  'img/members/aw-clothiers/embroidered-neckline.webp': [769, 1365, [360, 540]],
  'img/members/aw-clothiers/embroidery-detail.webp': [769, 1365, [360, 540]],
  'img/members/aw-clothiers/fringe-flower-embroidery.webp': [769, 1365, [360, 540]],
  'img/members/aw-clothiers/lace-applique-sleeve.webp': [769, 1365, [360, 540]],
  'img/members/aw-clothiers/runway-2.webp': [1024, 1365, [360, 540, 720]],
  'img/members/aw-clothiers/runway.webp': [1024, 1365, [360, 540, 720]],
  'img/members/by-ngogo/ambiiflora-bedroom.webp': [1080, 1439, [360, 540, 720]],
  'img/members/by-ngogo/ambiiflora-lounge.webp': [1080, 1440, [360, 540, 720]],
  'img/members/by-ngogo/emirs-palace-bida.webp': [1080, 1440, [360, 540, 720]],
  'img/members/by-ngogo/garden-retreat.webp': [940, 560, [360, 540, 720]],
  'img/members/by-ngogo/ibn-tulun-mosque.webp': [1080, 1445, [360, 540, 720]],
  'img/members/by-ngogo/outdoor-lounge.webp': [940, 560, [360, 540, 720]],
  'img/members/phantom-grey/ambiiflora-bed1.webp': [1280, 1600, [360, 540, 720, 1080]],
  'img/members/phantom-grey/ambiiflora-lounge.webp': [1280, 1600, [360, 540, 720, 1080]],
  'img/members/phantom-grey/meethaq-hotel.webp': [1440, 1000, [360, 540, 720, 1080]],
  'img/members/shirohige/embellished-set.webp': [768, 1244, [360, 540]],
  'img/members/shirohige/embroidered-kaftan.webp': [769, 1365, [360, 540]],
  'img/members/shirohige/lace-gown.webp': [768, 1365, [360, 540]],
  'img/members/shirohige/print-dress.webp': [768, 1365, [360, 540]],
  'img/members/shirohige/print-fitting.webp': [768, 1180, [360, 540]],
  'img/members/shirohige/rust-gown.webp': [768, 1365, [360, 540]],
  'img/members/studio-ator/bedroom.webp': [1200, 1600, [360, 540, 720, 1080]],
  'img/members/studio-ator/dining-room.webp': [1600, 902, [360, 540, 720, 1080]],
  'img/members/studio-ator/kitchen.webp': [900, 506, [360, 540, 720]],
  'img/members/studio-ator/living-room.webp': [1600, 844, [360, 540, 720, 1080]],
  'img/members/studio-ator/staircase.webp': [1200, 1200, [360, 540, 720, 1080]],
  'img/members/studio-ator/vanity.webp': [1600, 1600, [360, 540, 720, 1080]],
};
// srcset and sizes, so each screen downloads a photo no bigger than it needs (about twice its displayed size is enough, even on 3x phones). Same rule as fit() in build.py.
// phone / wide: how wide the box is on phones and on larger screens. ratio: box width / height.
DD.fit = (src, phone, wide, ratio) => {
  if (!DD.IMAGES[src]) return '';
  const [w, h, widths] = DD.IMAGES[src], m = Math.max(1, w / h / ratio);
  const urls = [...widths.map(n => `${src.replace('img/', `img/sized/${n}/`)} ${n}w`), `${src} ${w}w`];
  return ` srcset="${urls.join(', ')}" sizes="(max-width: 760px) and (min-resolution: 2.5dppx) calc(${phone} * ${(m * .6).toFixed(2)}), (max-width: 760px) calc(${phone} * ${m.toFixed(2)}), calc(${wide} * ${m.toFixed(2)})"`;
};
// Picture for a member: their logo if we have one, otherwise a pattern placeholder.
DD.pic = (s, shape) => s.logo
  ? `<div class="art ${shape} logo-tile${s.logoWide ? ' logo-wide' : ''}" style="background:${DD.esc(s.logoBg || '#fff')}"><img src="${DD.esc(s.logo)}" alt="${DD.esc(s.name)} logo" loading="lazy"></div>`
  : `<div class="art ${shape} ${s.art} zoom" data-caption="${DD.esc(DD.place(s))}"></div>`;
// Cover photo for a member: `cover` in DD.DETAILS, otherwise the first gallery image. None = logo tile.
DD.cover = s => { const d = DD.DETAILS[s.slug] || {}; return d.cover || (d.gallery && d.gallery[0] && d.gallery[0][0]) || ''; };
// A project photo with the member's logo as a small corner badge (falls back to the logo tile)
DD.coverPic = s => DD.cover(s)
  ? `<div class="art square cover-tile"><img src="${DD.esc(DD.cover(s))}"${DD.fit(DD.cover(s), '84vw', 'clamp(310px, 29vw, 402px)', 4 / 3)} alt="" loading="lazy">${s.logo ? `<span class="logo-badge${s.logoWide ? ' logo-badge-wide' : ''}" style="background:${DD.esc(s.logoBg || '#fff')}"><img src="${DD.esc(s.logo)}" alt="" loading="lazy"></span>` : ''}</div>`
  : DD.pic(s, 'square');
// DD.card(s) shows the logo; DD.card(s, true) shows a project photo with a logo badge.
DD.card = (s, withCover) => `
  <article class="studio" data-pillar="${s.cat}">
    <a class="frame" href="${DD.url(s)}" tabindex="-1" aria-hidden="true">${withCover === true ? DD.coverPic(s) : DD.pic(s, 'square')}</a>
    <div class="studio-body">
      <div class="meta"><b>${DD.esc(s.discipline || DD.CATS[s.cat])}</b>${s.tier && s.tier !== 'studio' ? `<span class="badge ${s.tier}">${DD.TIERS[s.tier]}</span>` : ''}</div>
      <h3><a href="${DD.url(s)}">${DD.esc(s.name)}</a></h3>
      ${s.blurb ? `<p>${DD.esc(s.blurb)}</p>` : ''}
      ${(s.tags || []).length ? `<ul class="tags">${s.tags.map(t => `<li>${DD.esc(t)}</li>`).join('')}</ul>` : ''}
      <div class="studio-foot"><span>${DD.esc(DD.place(s))}</span><a href="${DD.url(s)}">View profile →</a></div>
    </div>
  </article>`;

/* ---------- Open pillars: the "Founding spots open" card (homepage and directory) ---------- */
// Who each pillar is for (from DD.CAT_INFO), shown on pillars that have no members yet.
DD.WHO = {
  architecture: ['Architecture firms', 'Landscape architects', 'Urban designers'],
  interiors: ['Interior designers', 'Lighting', 'Finishing specialists', 'Fit-out firms'],
  fashion: ['Fashion houses', 'Modest fashion', 'Accessories', 'Textile designers', 'Weavers'],
  objects: ['Furniture makers', 'Product designers', 'Ceramicists', 'Metalworkers', 'Lighting makers'],
  craft: ['Dyers', 'Brass & glass workers', 'Leatherworkers', 'Carvers', 'Craft guilds'],
  art: ['Painters', 'Sculptors', 'Mixed-media & textile artists', 'Galleries & curators', 'Printmakers & fabricators', 'Art advisors'],
  media: ['Editorial', 'Photography', 'Film', 'Branding', 'Social media studios', 'Event producers']
};
// Who ADD is looking for in each pillar that has no members yet (shown on its "Founding spots open" card)
DD.PITCH = {
  objects: 'We\'re looking for furniture makers, product designers, ceramicists and metalworkers whose pieces belong in Nigerian homes, hotels and offices. The first makers in will shape this pillar.',
  craft: 'We\'re looking for dyers, brass and glass workers, leatherworkers, carvers and craft guilds keeping Nigerian techniques alive, ready to work alongside today\'s designers.',
  media: 'We\'re looking for editorial, photography, film, branding and event studios who can tell the story of Nigerian design as ADD takes shape.'
};
// The empty plinth on "Founding spots open" cards, drawn like a blueprint
DD.PLINTH = `<svg class="bp-plinth" viewBox="0 0 240 300" aria-hidden="true">
  <path class="bp-arch" d="M44 214V116a76 76 0 0 1 152 0v98"/>
  <path class="bp-solid" d="M70 196l50-18 50 18-50 18zM70 196v62l50 18v-62M170 196v62l-50 18"/>
  <path class="bp-dim" d="M44 24H196M44 18v12M196 18v12M216 40V214M210 40h12M210 214h12"/>
  <path class="bp-cross" d="M120 112v24M108 124h24"/></svg>`;
DD.openCard = k => `<div class="bp" data-accent="${k}">
  <span class="bp-x" aria-hidden="true"></span>
  <div class="bp-copy">
    <p class="bp-meta">Pillar 0${Object.keys(DD.CATS).indexOf(k) + 1} / 07 · Founding spots open</p>
    <p class="bp-title">Claim a founding spot in <em>${DD.esc(DD.CATS[k])}.</em></p>
    <p class="bp-lede">${DD.PITCH[k] || DD.esc(DD.CAT_INFO[k] || '')}</p>
    <p class="bp-who">Who it's for</p>
    <ul class="tags">${DD.WHO[k].map(t => `<li>${t}</li>`).join('')}</ul>
    <div class="cta-row bp-ctas">
      <a class="btn solid" href="membership.html"><span aria-hidden="true">+</span> Claim a founding spot</a>
      <a class="bp-link" href="contact.html?topic=membership">Questions? Talk to us</a>
    </div>
    <p class="bp-note">Founding membership launches in 2027.</p>
  </div>
  ${DD.PLINTH}
</div>`;

DD.rank = s => ({ patron: 2, studio: 1, maker: 1 })[s.tier] || 0;

/* ---------- Projects (built from each member's selected work) ----------
   No projects yet: add `projects: [[title, type, year, pattern, [collaboratorSlugs]], ...]`
   to a member in DD.DETAILS and they appear on the Projects page, the homepage and the profile. */
DD.SCOPE = {
  architecture: ['Concept design', 'Technical design', 'Site supervision'],
  interiors: ['Concept design', 'Space planning', 'Finishes'],
  fashion: ['Design', 'Sampling', 'Production'],
  objects: ['Design', 'Prototyping', 'Making'],
  craft: ['Materials', 'Hand production', 'Finishing'],
  art: ['Curation', 'Commission', 'Installation'],
  media: ['Creative direction', 'Production', 'Post-production']
};
DD.ARTS = ['p-laterite', 'p-concrete', 'p-breeze', 'p-adire', 'p-indigo-dye', 'p-asooke', 'p-palm', 'p-sun'];
DD.PROJECTS = [];
DD.STUDIOS.forEach(st => (DD.DETAILS[st.slug]?.projects || []).forEach(([title, type, year, art, withSlugs]) => {
  DD.PROJECTS.push({ id: `${st.slug}--${DD.slug(title)}`, title, type, year, art, studio: st, cat: st.cat, area: st.area, city: st.city,
    with: (withSlugs || []).map(DD.find).filter(Boolean) });
}));
DD.PROJECTS.sort((a, b) => b.year - a.year || DD.rank(b.studio) - DD.rank(a.studio));
DD.findProject = id => DD.PROJECTS.find(p => p.id === id);
DD.projectUrl = p => `project.html?p=${p.id}`;
DD.projectCard = p => `
  <a class="project-card" href="${DD.projectUrl(p)}">
    <div class="pc-media"><div class="art ${p.art}"></div><span class="pc-view">View project →</span></div>
    <div class="pc-info">
      <div class="pc-meta"><span>${DD.esc(DD.CATS[p.cat])}</span><span>${p.year}</span></div>
      <h3>${DD.esc(p.title)}</h3>
      <p>${DD.esc(p.studio.name)}${p.with.length ? ' with ' + p.with.map(w => DD.esc(w.name)).join(' &amp; ') : ''} · ${DD.esc(p.area)}</p>
    </div>
  </a>`;
