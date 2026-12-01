# Tiny Bosses Cleaning Co. — website

Static, dependency-free site (plain HTML, CSS and vanilla JavaScript). No build step, no npm install.

## Files

```
index.html            Home
instant-quote.html    Instant quote builder + booking summary
specials.html         Seasonal offers ($149 Holiday Fresh Clean, 20% first-time)
vip.html              VIP Shine Club perks, stamp card, 1-tap rebook
checklist.html        Room-by-room basic + deep clean checklist and add-on prices
css/styles.css        All styling
js/app.js             Pricing engine, quote builder, booking drawer, mobile menu
assets/hero.jpg       Hero photo
```

## Run it locally

Any static file server works. From this folder:

```bash
# Option 1 — Python (already installed on macOS/Linux)
python3 -m http.server 3000
# then open http://localhost:3000

# Option 2 — Node
npx serve .

# Option 3 — VS Code
Install the "Live Server" extension, right-click index.html, "Open with Live Server"
```

Opening `index.html` by double-clicking also works in most browsers, but a local server is
recommended so relative paths, fonts and `fetch`-free assets behave exactly as they will online.

## Editing notes

- The header, mobile menu, footer and booking drawer are duplicated in each of the five HTML
  files (no templating). Change one, copy the change to the other four.
- Booking is front-end only: nothing is charged, stored or emailed. The confirmation receipt
  is generated in the browser.
