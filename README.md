# Ravi Enterprises website

Static multi-page site (no framework, no runtime dependencies). Node 18+ is only needed to generate the HTML.

## Run and build

```powershell
node build.mjs                                   # builds dist/ (no domain yet)
node serve.mjs dist 4173                         # preview at http://localhost:4173
$env:SITE_URL="https://your-domain.in"; node build.mjs   # production build
```

With `SITE_URL` set, the build also writes canonical URLs, `og:url`/`og:image`, schema URLs, `sitemap.xml`, and the `Sitemap:` line in `robots.txt`. Without it these are skipped on purpose (no fake domain).

Upload the contents of `dist/` to the **root** of any static host (paths are root-relative, e.g. `/assets/...`).

## Where to edit

- `src/site.config.mjs`: phones, address, email, links, categories, products, brands. Change a detail once and rebuild.
- `build.mjs`: page templates, header/footer, schema.
- `src/styles.css`, `src/main.js`: design and behaviour.

## Pages

`/`, `/sanitaryware-plumbing/`, `/pumps-water/`, `/paints-waterproofing/`, `/hardware-locks/`, `/bathroom-accessories-mirrors/`, `/contact/`, plus `404.html` (noindex).

## Images

All photos come from the original Carrd site (originals kept in `assets/img/original/`; the web versions are WebP in `assets/img/`). The hero bathroom photo is a crop of `image06.jpg` (brand-logo strip removed). The small product thumbnails are shown at their native size rather than enlarged.

## Still needed from the owner

1. Production domain (`SITE_URL`).
2. Opening hours (set `openingHours` in the config; add to schema once confirmed).
3. A Google Form link for an enquiry form (`enquiryFormUrl`); until then the Contact page uses call / WhatsApp / email.
4. Google Search Console verification and analytics IDs, once the site is live.
5. Google Business Profile link (optional), to compare name, address and phone with the site.
