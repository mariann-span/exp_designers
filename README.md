# Luxury Guest Experience Design — website

Static site (HTML + CSS + JS). No build step, no dependencies. Works on GitHub Pages as-is.

```
index.html      page content (Greek source text)
css/style.css   design + colours (see :root at the top)
js/main.js      3D scroll scene, before/after, calculator, contact form
js/i18n.js      EL/EN switch — English texts live in the EN table
assets/         images (banner (clean photo, the title is live text in index.html), logo, before/after, ritual photos)
```

## Preview locally
    python3 -m http.server 8000      # Windows: py -m http.server 8000
then open http://localhost:8000

## Publish on GitHub Pages
1. Create a repository (e.g. `luxury-experience`) and upload **the contents of this folder** to its root
   (index.html must be at the top level, not inside a subfolder).
2. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
3. After ~1 minute: https://YOUR-USERNAME.github.io/luxury-experience/
   (Own domain? Settings → Pages → Custom domain.)

## Contact form — one-time activation (important)
The form posts to the free service FormSubmit and delivers to **ms@experience-designers.com**.
1. Once the site is live, open it and send ONE test message from the form.
2. FormSubmit emails ms@experience-designers.com an "Activate form" link — click it (check spam).
3. From then on every message arrives in that inbox. Until activated, messages are not delivered.
To change the recipient, edit the address in the `<form action=...>` line of index.html.

## Language
Default follows the visitor's browser (Greek browsers → Greek, others → English); the choice is remembered.
Force a language with `?lang=en` or `?lang=el` at the end of the link (handy for email campaigns).
To change an English text, edit its number in the EN table in js/i18n.js.

## Updated version
- Greek and English copy, focused on perceived value and premium pricing.
- Original scroll effects, founder photograph, booking link and FormSubmit recipient retained.
- Before/after images are illustrative generated concept visualisations, not actual client photographs.
- Package calculator: projected annual room revenue uplift at +12% ADR, with constant occupied nights. Up to €2,500: free assessment; above €2,500 through €3,500: Standard; above €3,500 through €5,000: Growth & Insights; above €5,000 through €6,000: Premium; above €6,000: (Semi) Annual Partnership.
- Revenue scenario: 100 bookings × €300 × 2 nights = €60,000; all three +10% = €79,860, or €19,860 additional gross room revenue.
- Artworks link is below the packages. Social profile links were not present in the supplied repository; add verified profile URLs before publishing if desired.
