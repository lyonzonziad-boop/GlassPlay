# GlassPlay Website

Static landing page for **GlassPlay** — ready for Vercel.

## Structure

```
glassplay-website/
├── index.html      # Main page
├── styles.css      # Styles
├── script.js       # Intro animation + interactions
├── logo.png        # Your logo
├── vercel.json     # Vercel config
└── README.md
```

## Deploy on Vercel

### Option 1 — Drag & drop
1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag the entire `glassplay-website` folder

### Option 2 — CLI
```bash
cd glassplay-website
npx vercel
```

### Option 3 — GitHub
1. Push this folder to a GitHub repository
2. Import the repo on Vercel
3. Framework Preset: **Other**
4. Deploy

## Customize

In `script.js`, replace the placeholder URLs:

```js
const githubUrl = "https://github.com/YOUR_USERNAME/GlassPlay";
const releaseUrl = "https://github.com/YOUR_USERNAME/GlassPlay/releases/latest";
```

## Local preview

Open `index.html` in a browser, or:

```bash
npx serve .
```
