# Shreeyash Helchal — Portfolio

A fully animated, responsive developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## Design concept
A camera-viewfinder motif ties your developer work to your cinematography/photography interest:
- Viewfinder corner brackets that focus in on hero/contact
- EXIF-style metadata line under your name
- Camera-setting labels (f/1.8, f/2.8...) instead of generic numbered sections
- Film-strip project gallery with sprocket holes
- Scroll progress bar, scroll-spy nav, mobile drawer menu

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
```
Output goes to `dist/`.

## Deploy to GitHub Pages
1. `npm install --save-dev gh-pages`
2. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Set `base: '/YOUR_REPO_NAME/'` in `vite.config.js` (or keep `'./'` if using a custom domain / root repo)
4. `npm run deploy`

## Editing content
All resume content (skills, projects, experience, education) lives in one place:
`src/data/portfolio.js` — edit that file to update anything on the site, no need to touch components.

## Customizing colors
Edit `tailwind.config.js` → `theme.extend.colors`:
- `ink` — background
- `paper` — main text
- `brass` — primary accent
- `focusRed` — secondary accent (used sparingly)
