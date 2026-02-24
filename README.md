# camcare® Website — v2

Complete responsive website for camcare® CCTV & Network Security.

## Project Structure
```
camcare/
├── index.html              ← Homepage
├── css/style.css           ← All styles (mobile-first)
├── js/
│   ├── components.js       ← Shared navbar + footer (auto-injected)
│   └── main.js             ← Interactions, scroll, form
├── images/
│   └── logo.png            ← camcare® logo
└── pages/
    ├── services.html
    ├── solutions.html
    ├── about.html
    └── contact.html
```

## Fixed in v2
- ✅ Mobile navbar fully working (hamburger → slide-in drawer)
- ✅ camcare® brand name + real logo throughout
- ✅ Rich SVG CCTV camera illustrations on every page
- ✅ 4-feed live dashboard on homepage hero
- ✅ Camera product showcase section (dome, bullet, PTZ, thermal)
- ✅ Camera scene SVGs in services page (per service)
- ✅ Fully mobile-first CSS (works on all screen sizes)
- ✅ No separate CSS for inner pages — one style.css

## Running Locally
```bash
# Just open in browser:
open index.html

# Or serve with Python:
python3 -m http.server 3000
# → http://localhost:3000
```

## Fonts (CDN — needs internet)
- Syne — headings
- Inter — body text
- Font Awesome 6.5 — icons

## Customise
- **Brand**: Replace `images/logo.png` with your actual logo file
- **Phone/email**: Search for `+1 800 123 4567` / `info@camcare.com`
- **Colours**: Edit `:root` variables in `css/style.css`
- **Pricing**: Edit pricing section in `pages/services.html`

## Git Push
```bash
git init
git add .
git commit -m "camcare website v2 — mobile-first redesign with CCTV visuals"
git remote add origin <your-repo-url>
git push -u origin main
```
