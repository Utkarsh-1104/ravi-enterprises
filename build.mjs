// Static site generator for Ravi Enterprises. No dependencies.
//   node build.mjs                      -> dist/ (no canonical/sitemap until a domain is set)
//   SITE_URL=https://example.in node build.mjs
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { business as b, siteUrl, images, categories, stages, brandGroups } from './src/site.config.mjs';

const OUT = process.env.OUT_DIR || 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('assets', join(OUT, 'assets'), { recursive: true, filter: (s) => !s.includes('original') });
cpSync('src/styles.css', join(OUT, 'assets', 'styles.css'));
cpSync('src/main.js', join(OUT, 'assets', 'main.js'));
cpSync('src/favicon.svg', join(OUT, 'favicon.svg'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (msg) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(msg)}`;
const waGeneral = wa('Hello Ravi Enterprises, I would like to enquire about your products.');
const primaryTel = b.phones[0].tel;
const addrOneLine = `${b.streetAddress}, ${b.city}, ${b.region} ${b.postalCode}`;

const I = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.68-.8-.23-.08-.4-.12-.56.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.65 1.52.65 2.1.7 2.86.59.46-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.5 7.5v1.2L12 13.4l7.5-4.7V7.5z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" class="arrow"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.4v3.2h2.8V22z"/></svg>',
};

const img = (key, alt, { eager = false, cls = '', sizes = '' } = {}) => {
  const i = images[key];
  return `<img src="/assets/img/${i.src}" width="${i.w}" height="${i.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

const btn = (href, label, kind = 'primary', icon = '', extra = '') =>
  `<a class="btn btn-${kind}" href="${href}"${extra}>${icon}<span>${label}</span></a>`;

function header(active) {
  const links = [
    ['Products', '/#categories'],
    ['Brands', '/#brands'],
    ['Services', '/#services'],
    ['Contact', '/contact/'],
  ];
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="/" aria-label="Ravi Enterprises, home">${img('logo', 'Ravi Enterprises logo', { eager: true, cls: 'brand-logo' })}<span class="brand-text"><strong>Ravi Enterprises</strong><small>Bilaspur</small></span></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>
    <nav id="nav" class="nav" aria-label="Main">
      <ul>${links.map(([t, h]) => `<li><a href="${h}"${active === h ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
      <a class="btn btn-primary btn-sm nav-cta" href="tel:${primaryTel}">${I.phone}<span>Call now</span></a>
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <p class="footer-brand">Ravi Enterprises</p>
      <p>A multi-brand retail store for sanitaryware, plumbing, pumps, paints, hardware and interior accessories in ${b.locality}, ${b.city}.</p>
      <p class="fine">Brand names and logos belong to their respective owners. Ravi Enterprises is a retailer of these brands.</p>
    </div>
    <div>
      <h2>Products</h2>
      <ul>${categories.map((c) => `<li><a href="/${c.slug}/">${c.nav}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>Visit or call</h2>
      <address>${b.streetLines.join('<br>')}<br>${b.locality}, ${b.city}<br>${b.region} ${b.postalCode}</address>
      <ul>
        ${b.phones.map((p) => `<li><a href="tel:${p.tel}">${p.display}</a></li>`).join('')}
        <li><a href="mailto:${b.email}">${b.email}</a></li>
        <li><a href="${b.mapsUrl}" rel="noopener" target="_blank">Get directions</a></li>
        <li><a href="${b.facebook}" rel="noopener" target="_blank">Facebook</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap fine footer-base">&copy; <span data-year>2026</span> Ravi Enterprises, Bilaspur</div>
</footer>
<div class="mobile-bar" role="navigation" aria-label="Quick contact">
  <a href="tel:${primaryTel}">${I.phone}<span>Call</span></a>
  <a href="${waGeneral}" rel="noopener" target="_blank">${I.wa}<span>WhatsApp</span></a>
  <a href="${b.mapsUrl}" rel="noopener" target="_blank">${I.pin}<span>Directions</span></a>
</div>`;
}

const localBusinessLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'HardwareStore',
  '@id': siteUrl ? `${siteUrl}/#store` : undefined,
  name: b.name,
  description:
    'Multi-brand retail store for sanitaryware, plumbing, pumps, paints, hardware and interior accessories in Mopka, Bilaspur, Chhattisgarh.',
  url: siteUrl ? `${siteUrl}/` : undefined,
  image: siteUrl ? `${siteUrl}/assets/img/storefront-night.webp` : undefined,
  logo: siteUrl ? `${siteUrl}/assets/img/logo.webp` : undefined,
  telephone: b.phones.map((p) => p.tel),
  email: b.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: b.streetAddress,
    addressLocality: b.city,
    addressRegion: b.region,
    postalCode: b.postalCode,
    addressCountry: b.country,
  },
  hasMap: b.mapsUrl,
  sameAs: [b.facebook],
});

function page({ path, title, description, active, body, extraLd = [], ogImage = 'social-card.jpg', noindex = false }) {
  const canonical = siteUrl && !noindex ? `${siteUrl}${path}` : '';
  const ld = [localBusinessLd(), ...extraLd];
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta name="theme-color" content="#183D35">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ravi Enterprises">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:locale" content="en_IN">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
${siteUrl ? `<meta property="og:image" content="${siteUrl}/assets/img/${ogImage}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700&display=swap">
<link rel="stylesheet" href="/assets/styles.css">
<script>document.documentElement.classList.add('js')</script>
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/main.js" defer></script>
</body>
</html>
`;
}

const write = (path, html) => {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};

const breadcrumbLd = (items) =>
  siteUrl
    ? [{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${siteUrl}${path}` })),
      }]
    : [];

/* ---------- Shared blocks ---------- */
const contactBlock = (heading = 'Visit the store') => `
<section class="section contact" id="contact">
  <div class="wrap contact-grid">
    <div class="reveal">
      <p class="eyebrow">Find us</p>
      <h2>${heading}</h2>
      <address class="addr">
        <strong>Ravi Enterprises</strong><br>
        ${b.streetLines.join('<br>')}<br>
        ${b.locality}, ${b.city}<br>
        ${b.region} ${b.postalCode}
      </address>
      <ul class="contact-list">
        ${b.phones.map((p) => `<li>${I.phone}<a href="tel:${p.tel}">${p.display}</a></li>`).join('')}
        <li>${I.mail}<a href="mailto:${b.email}">${b.email}</a></li>
      </ul>
      <div class="btn-row">
        ${btn(`tel:${primaryTel}`, 'Call the store', 'primary', I.phone)}
        ${btn(waGeneral, 'Enquire on WhatsApp', 'ghost', I.wa, ' rel="noopener" target="_blank"')}
        ${btn(b.mapsUrl, 'Get directions', 'ghost', I.pin, ' rel="noopener" target="_blank"')}
      </div>
    </div>
    <figure class="reveal contact-photo">
      ${img('storefront', 'Ravi Enterprises storefront at night with Parryware signage on Seepat Road, Mopka')}
      <figcaption>Look for the Ravi Enterprises board at Nikhil Tower, in front of Gulab Nagar Gate, Seepat Road.</figcaption>
    </figure>
  </div>
</section>`;

const servicesBlock = `
<section class="section services" id="services">
  <div class="wrap services-grid">
    <div class="reveal">
      <p class="eyebrow">Services and support</p>
      <h2>Plumber, painter and carpenter, through the store</h2>
      <p>Ravi Enterprises can connect you with trained plumbers, painters and carpenters serving Bilaspur city. They are independent professionals: the store puts you in touch, it does not employ them.</p>
      <p>The store also offers a home delivery service. Ask us about it when you enquire.</p>
      <div class="btn-row">
        ${btn(wa('Hello Ravi Enterprises, I need a plumber / painter / carpenter in Bilaspur. Can you connect me?'), 'Ask for a plumber, painter or carpenter', 'primary', I.wa, ' rel="noopener" target="_blank"')}
      </div>
    </div>
    <div class="reveal services-img">${img('services', 'Illustration of a plumber, a painter and a carpenter')}</div>
  </div>
</section>`;

/* ---------- Home ---------- */
function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Multi-brand store · ${b.locality}, ${b.city}</p>
      <h1>Your one-stop store for bathroom, plumbing, paint &amp; hardware in ${b.city}</h1>
      <p class="lead">Sanitaryware, pipes and fittings, pumps, paints, locks, mirrors and interior accessories from well-known brands, all at ${b.name} on Seepat Road, ${b.locality}.</p>
      <div class="btn-row">
        ${btn('#categories', 'Explore products', 'primary', '')}
        ${btn('/contact/', 'Contact the store', 'ghost', '')}
      </div>
      <p class="hero-note">${I.pin}<span>${b.streetLines[0]}, ${b.locality}, ${b.city}</span></p>
    </div>
    <div class="hero-media">
      ${img('bathroom', 'A finished bathroom with a shower area, wall-hung commode and wash basin', { eager: true, cls: 'hero-main', sizes: '(min-width: 900px) 520px, 100vw' })}
      <figure class="hero-inset">
        ${img('storefront', 'Ravi Enterprises storefront at night, Seepat Road, Mopka', { eager: true })}
        <figcaption>Our store, Seepat Road, ${b.locality}</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="strip" aria-label="Highlights">
  <ul class="wrap strip-list">
    <li>Authorized dealer for leading brands</li>
    <li>Products for every stage of construction</li>
    <li>Home delivery service</li>
    <li>Plumbers, painters and carpenters connected through the store</li>
  </ul>
</section>

<section class="section" id="categories">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">Product categories</p>
      <h2>Everything for your home and building project</h2>
      <p>Choose a category to see what we stock and which brands we carry.</p>
    </div>
    <div class="cards">
      ${categories
        .map(
          (c) => `<a class="card reveal" href="/${c.slug}/">
        <div class="card-img${c.cardContain ? ' contain' : ''}">${img(c.cardImage, c.cardAlt)}</div>
        <div class="card-body"><h3>${c.nav}</h3><p>${c.short}</p><span class="more">Explore ${I.arrow}</span></div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section stages" id="stages">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">By stage of construction</p>
      <h2>Find what you need, step by step</h2>
      <p>Building or renovating? Here is what the store offers at each stage, with the brands for that stage.</p>
    </div>
    <ol class="stage-list">
      ${stages
        .map(
          (s) => `<li class="stage reveal"><span class="stage-n">${s.n}</span>
        <div><h3>${s.title}</h3><ul>${s.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
        <p class="stage-brands"><span>Brands</span>${s.brands}</p>
        <a class="stage-link" href="/${s.link}/" aria-label="See ${s.title} products">${I.arrow}</a></li>`
        )
        .join('')}
    </ol>
  </div>
</section>

<section class="section" id="brands">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">Brands we stock</p>
      <h2>Established manufacturers, one local store</h2>
      <p>Ravi Enterprises is the retailer. The names below belong to the manufacturers whose products we sell, with the relationship described as stated by the store.</p>
    </div>
    <div class="brand-groups">
      ${brandGroups
        .map(
          (g) => `<div class="brand-group reveal"><h3>${g.label} <small>${g.note}</small></h3><ul>${g.names.map((n) => `<li>${n}</li>`).join('')}</ul></div>`
        )
        .join('')}
    </div>
    <p class="fine center">Brand names belong to their respective owners. This list is not exhaustive: the store carries other brands too.</p>
  </div>
</section>

<section class="section why">
  <div class="wrap why-grid">
    <div class="reveal">
      <p class="eyebrow">Why shop at Ravi Enterprises</p>
      <h2>A convenient local stop for homes and sites</h2>
    </div>
    <ul class="why-list">
      <li class="reveal"><h3>Wide range, one place</h3><p>Sanitaryware, plumbing, pumps, paints, hardware and interiors under one roof.</p></li>
      <li class="reveal"><h3>Multiple brands</h3><p>Products from many manufacturers, so you can compare and choose.</p></li>
      <li class="reveal"><h3>Help choosing</h3><p>Talk to the store about your bathroom, plumbing or painting requirement.</p></li>
      <li class="reveal"><h3>Easy to reach</h3><p>Call, message on WhatsApp or visit us in ${b.locality}, ${b.city}.</p></li>
    </ul>
  </div>
</section>

<section class="section audiences">
  <div class="wrap aud-grid">
    <article class="aud reveal">
      <p class="eyebrow">For homeowners</p>
      <h2>Building, renovating or repairing?</h2>
      <p>Explore bathroom fittings, paints, mirrors, locks and everyday hardware, then call or message us to ask about a specific product.</p>
      <div class="btn-row">${btn('/sanitaryware-plumbing/', 'Bathroom & plumbing', 'primary')} ${btn('/paints-waterproofing/', 'Paints', 'ghost')}</div>
    </article>
    <article class="aud aud-dark reveal">
      <p class="eyebrow">For contractors &amp; professionals</p>
      <h2>Sourcing materials for a project?</h2>
      <p>See pipes, fittings, pumps, tanks, waterproofing and hardware by stage of construction, and contact the store about your project requirements.</p>
      <div class="btn-row">${btn('#stages', 'See stages', 'sand')} ${btn(wa('Hello Ravi Enterprises, I am enquiring about materials for a project.'), 'Enquire on WhatsApp', 'ghost-light', I.wa, ' rel="noopener" target="_blank"')}</div>
    </article>
  </div>
</section>

${servicesBlock}

<section class="section gallery">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">Inside the store</p>
      <h2>Come and see the range</h2>
    </div>
    <div class="gallery-grid">
      ${img('show1', 'Ravi Enterprises showroom wall with designer wash basins and taps', { cls: 'reveal' })}
      ${img('show4', 'Wash basins and fittings on display at Ravi Enterprises', { cls: 'reveal' })}
      ${img('show2', 'Wall of wash basins and shower panels at the store', { cls: 'reveal' })}
      ${img('show3', 'Wash basins, bath fittings and a water heater on display', { cls: 'reveal' })}
    </div>
  </div>
</section>

${contactBlock()}`;
  return page({
    path: '/',
    title: 'Ravi Enterprises, Bilaspur | Sanitaryware, Plumbing, Paints & Hardware',
    description:
      'Multi-brand store in Mopka, Bilaspur for sanitaryware, plumbing, pumps, Nerolac paints, locks, mirrors and hardware. Parryware, Finolex, Hindware, Crompton.',
    active: '/',
    body,
  });
}

/* ---------- Category pages ---------- */
function categoryPage(c) {
  const bc = [['Home', '/'], [c.nav, `/${c.slug}/`]];
  const enq = wa(`Hello Ravi Enterprises, I would like to enquire about ${c.enquiry}.`);
  const body = `
<section class="page-hero">
  <div class="wrap page-hero-grid">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>${c.nav}</span></nav>
      <h1>${c.h1}</h1>
      <p class="lead">${c.intro}</p>
      <div class="btn-row">
        ${btn(enq, 'Ask about a product', 'primary', I.wa, ' rel="noopener" target="_blank"')}
        ${btn(`tel:${primaryTel}`, 'Call now', 'ghost', I.phone)}
      </div>
    </div>
    <div class="page-hero-img${c.heroSmall ? ' small' : ''}">${img(c.heroImage, c.heroAlt, { eager: true })}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">What we offer</p><h2>${c.nav}: products available</h2></div>
    <div class="groups">
      ${c.groups.map((g) => `<div class="group reveal"><h3>${g.title}</h3><ul>${g.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('')}
    </div>
    ${c.secondImage ? `<div class="second-img reveal${c.secondSmall ? ' small' : ''}">${img(c.secondImage, c.secondAlt)}</div>` : ''}
  </div>
</section>

<section class="section brands-page">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Brands</p><h2>Brands available for ${c.nav.toLowerCase()}</h2>
    <p>Ravi Enterprises is a retailer. These manufacturers' products are available at the store, with the relationship stated as on the store's own listing.</p></div>
    <ul class="brand-table">
      ${c.brands.map((br) => `<li class="reveal"><strong>${br.name}</strong><span>${br.role}</span></li>`).join('')}
    </ul>
    <p class="fine">Brand names belong to their respective owners. Availability of specific models varies, so please contact the store before visiting.</p>
  </div>
</section>

<section class="section cta-band">
  <div class="wrap cta-inner">
    <div><h2>Looking for something specific?</h2><p>Tell us the product, brand or quantity and the store will get back to you.</p></div>
    <div class="btn-row">
      ${btn(enq, 'Enquire on WhatsApp', 'sand', I.wa, ' rel="noopener" target="_blank"')}
      ${btn(`tel:${primaryTel}`, 'Call ' + b.phones[0].display, 'ghost-light', I.phone)}
      ${btn(b.mapsUrl, 'Get directions', 'ghost-light', I.pin, ' rel="noopener" target="_blank"')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Also explore</p><h2>More from Ravi Enterprises</h2></div>
    <div class="cards three">
      ${c.related
        .map((slug) => categories.find((x) => x.slug === slug))
        .map(
          (r) => `<a class="card reveal" href="/${r.slug}/"><div class="card-img${r.cardContain ? ' contain' : ''}">${img(r.cardImage, r.cardAlt)}</div><div class="card-body"><h3>${r.nav}</h3><p>${r.short}</p><span class="more">Explore ${I.arrow}</span></div></a>`
        )
        .join('')}
    </div>
  </div>
</section>`;
  return page({ path: `/${c.slug}/`, title: c.title, description: c.description, active: '/#categories', body, extraLd: breadcrumbLd(bc) });
}

/* ---------- Contact ---------- */
function contact() {
  const body = `
<section class="page-hero compact">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Contact</span></nav>
    <h1>Contact Ravi Enterprises, ${b.locality}, ${b.city}</h1>
    <p class="lead">Call, message on WhatsApp or visit the store on Seepat Road. Tell us what you are looking for and we will help.</p>
  </div>
</section>
${contactBlock('Store address and contact')}
${
  b.enquiryFormUrl
    ? `<section class="section"><div class="wrap"><h2>Send an enquiry</h2><iframe class="gform" src="${esc(b.enquiryFormUrl)}" title="Enquiry form" loading="lazy">Loading…</iframe></div></section>`
    : ''
}
${servicesBlock}`;
  return page({
    path: '/contact/',
    title: 'Contact & Location | Ravi Enterprises, Mopka, Bilaspur',
    description:
      'Visit Ravi Enterprises at Shop No. 14, Nikhil Tower, Seepat Road, Mopka, Bilaspur 495006. Call 88843 69639 or 98068 03321, or message on WhatsApp.',
    active: '/contact/',
    body,
    extraLd: breadcrumbLd([['Home', '/'], ['Contact', '/contact/']]),
  });
}

/* ---------- Build ---------- */
writeFileSync(join(OUT, 'index.html'), home());
categories.forEach((c) => write(c.slug, categoryPage(c)));
write('contact', contact());
writeFileSync(
  join(OUT, '404.html'),
  page({
    path: '/404.html',
    title: 'Page not found | Ravi Enterprises',
    description: 'This page could not be found.',
    noindex: true,
    body: `<section class="page-hero compact"><div class="wrap"><h1>Page not found</h1><p class="lead">The page you were looking for does not exist.</p><div class="btn-row">${btn('/', 'Back to home', 'primary')}</div></div></section>`,
  })
);

const paths = ['/', ...categories.map((c) => `/${c.slug}/`), '/contact/'];
if (siteUrl) {
  writeFileSync(
    join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n')}\n</urlset>\n`
  );
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
} else {
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n`);
  console.warn('! SITE_URL not set: canonical URLs, og:url/og:image, sitemap.xml and schema URLs were skipped. Rebuild with SITE_URL=https://your-domain once known.');
}
console.log(`Built ${paths.length} pages + 404 to ${OUT}/`);
