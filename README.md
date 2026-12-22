# Rudrayaan Studios — website source (updated 21 Dec 2026)

## Pages
- `index.html` — homepage: hero, client wall (8 clients), portfolio categories, featured films, services, process, contact brief.
- `work.html` — full portfolio, organised Category → Project → Films, with sticky category tabs and a protected player.
- `ai-visual-worlds.html` — old link; now forwards to `work.html#ai-visual-worlds`.

## Direct links to each category
- work.html#ai-visual-worlds — AI Films & Visual Worlds (Lord of the Western Sea EN/KN, Vikruta Veerappan trailer + 4)
- work.html#celebration-ai — Celebration AI Videos (Ekasmai, Vishvak CK)
- work.html#award-shows — Award Shows & Events (CFCA 2025 trailer, Best Debut Producer, Best Minister, 10-sec promo)
- work.html#ugc — UGC & Brand Content (Ghar Soaps ×2, Sanfe, Super Nova)

## Files
- `portfolio-data.js` — THE list of every category, project and film (titles, durations, descriptions). Edit here only.
- `player.js` — protected video player (playlist, moving watermark, stage fullscreen).
- `work.js` / `app.js` — portfolio page / homepage behaviour.
- `protection.js` + `protection.css` — content protection (see CONTENT-PROTECTION.md).
- `style.css` (base design), `portfolio.css` (portfolio, player, clients), `scene.js` (Three.js particles).
- `.htaccess` — server protection for Apache/cPanel hosting (hotlink + direct-URL blocking, no folder listing). **Ignored by GitHub Pages**; kept so the same files can still go to Hostinger.
- `.nojekyll` — tells GitHub Pages to serve files as-is (no Jekyll processing).
- `404.html` — page GitHub Pages shows for broken links.
- `docs/` — notes for the team: `CONTENT-PROTECTION.md`, `PORTFOLIO-UPLOAD-GUIDE.md`, `HOSTING-ON-GITHUB.md`.

## Assets — one folder per category
    assets/videos/<category>/<film>.mp4      (720p H.264, watermarked, fast-start)
    assets/posters/<category>/<film>.jpg
    assets/clients/*.webp                    (8 client logos)
    assets/logo-mark.png, logo-full.png, favicon.png  (new studio logo)

## Run locally
    python3 -m http.server 8000
then open http://localhost:8000

## Publish
- **GitHub Pages:** see `docs/HOSTING-ON-GITHUB.md`. Push this folder as the repository root; no build step.
- **Hostinger / cPanel:** upload the CONTENTS of this folder (including the hidden `.htaccess`) into `public_html`.
After uploading, hard-refresh (Ctrl+Shift+R). CSS/JS links carry `?v=` version tags — bump them when you edit a file.
