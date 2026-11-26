# DEV31 — Purple Blue Edition

A romantic, playful birthday website built with Vite, Three.js and GSAP.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## GitHub Pages
1. Create a GitHub repository (or use your existing `dev31` repository).
2. Upload/push these files to the `main` branch.
3. In repository Settings → Pages, choose **GitHub Actions** as the source.
4. The included workflow builds `dist/` and deploys it automatically.

The Vite base is `./`, so assets resolve correctly on a GitHub Pages project URL.

## Personalise the photos
The page currently uses elegant photo placeholders so it works immediately without uploads. Replace the placeholder blocks in `index.html` with image elements, for example:
```html
<div class="chapter-visual childhood-visual">
  <img class="memory-image" src="./src/assets/dev-childhood.jpg" alt="Dev as a child">
</div>
```
Create `src/assets/` and put your own photos there. Add `.memory-image` styling in `src/style.css`:
```css
.memory-image { width:100%; height:100%; object-fit:cover; border-radius:13px; }
```
Do not commit private photos unless you are comfortable with them being publicly accessible in a public repository.

## Personalise the story
Edit the text directly in `index.html`. The current story includes the milestones shared for the birthday tribute. Check all dates and wording before publishing.
