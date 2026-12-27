# Denis Pham — Portfolio

A light, bilingual (EN/VI) portfolio and CV site.
Pure HTML + CSS + JavaScript — no frameworks, no build tools.

## Sections

Hero (with the SOP → daily tasks → KPI diagram) → Systems at Hasaki → Experience → Try them yourself → Skills and education → Contact

## Files

| File | What it does |
|---|---|
| `index.html` | Home page structure and the English interface text |
| `script.js` | **All content lives here**: data arrays, Vietnamese interface text, render functions |
| `figures.js` | Drawn illustrations with sample data, shared by the home page and case studies |
| `style.css` | The one stylesheet for every page; colours are variables at the top |
| `case-study.html` / `case-study.js` | Case studies, one entry per `?id=` |
| `cv.html` | Two-page CV built from `script.js`; printed to `cv.pdf` and `cv-vi.pdf` |
| `demo/` | Two static demos with made-up data |
| `og-image-src.html` | Source of the social-share image |
| `README.md` | This file |

## How to edit

See `EDIT-CONTENT.md` (Vietnamese). In short: change text in `script.js`, refresh, then print the CV again.

## How to run locally

```bash
python3 -m http.server 5173
```

Open <http://localhost:5173>. Press `Ctrl+C` to stop.

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit — portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then on github.com: **Settings → Pages → Source: Deploy from a branch → main → / (root) → Save.**
Live at `https://<your-username>.github.io/<repo-name>/` in ~1 minute.

## Print the CV

Serve the folder locally, then run `rebuild-cv.bat`, or open `cv.html?lang=en` and `cv.html?lang=vi`
in Chrome and save each as PDF with default margins and background graphics on. Each must stay two A4 pages.

## Colours

Variables at the top of `style.css`. Each colour has a meaning, so keep them in their roles:
teal is the SOP (and the main button), blue is daily work (and links), amber is the KPI score.

> Pilot: quan ly boi Claude Code + Hermes collab tu 2026-07-10.
