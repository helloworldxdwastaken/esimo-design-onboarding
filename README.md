# eSIMo Design onboarding

Static site, no build step. Open `index.html` in a browser.

- `index.html` Start: first two weeks, how we talk, team
- `map.html` Google Drive and Figma folders, "if you are working on…"
- `brand.html` logo, colors, Manrope, mascot
- `tools.html` AI and design tools, landing pages, how a page gets made
- `chrome.js` shared nav and footer, plus the footer links (edit `LINKS` at the top)
- `styles.css` all styles; Manrope is bundled in `assets/fonts`, so it works offline

To add a teammate: copy a `<article class="person">` block, or replace a `<div class="spare">` slot, in `index.html`.
Checklist ticks are saved in the browser (localStorage).
