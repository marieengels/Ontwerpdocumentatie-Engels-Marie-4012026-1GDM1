# Changelog

All notable changes made by the assistant (summary)

## 2026-01-04 — Tailwind migration & polish

- Migrated legacy CSS into the Tailwind build (`src/input.css`) and removed duplicate legacy stylesheet links from pages.
- Standardized page shell across site: added `body class="min-h-screen flex flex-col"`, outer `<main class="flex-1">` wrapper, and a consistent Tailwind-styled footer.
- Unified navigation markup and compacted nav button styles (`.vertical-buttons`, `.home-btn`).
- Converted content panels into consistent card/grid layout (`.two-columns` / `.column`) and improved image card styles.
- Reworked responsive rules and spacing in `src/input.css` (grid-based `.two-columns`, nav stacking on mobile, extra bottom padding to prevent footer overlap).
- Rebuilt `dist/output.css` multiple times to include updates.
- Created archive copies of original CSS under `assets/legacy/` and `public/assets/legacy/` for rollback.
- Started a local server for preview (`node server.js`).

Files edited (high level):
- `src/input.css` (major edits and responsive fixes)
- `dist/output.css` (regenerated)
- Multiple HTML pages updated to use the standardized shell and footer (e.g., `index.html`, `lesweek 1.html` .. `lesweek 12.html`, `public/*`).

Notes:
- Browserslist reported a non-blocking `caniuse-lite` warning during builds; run `npx update-browserslist-db@latest` if you want to silence it.
- Server: run `node server.js` and open `http://localhost:3000` to preview pages locally.

If you want these changes committed to Git, I can do that next time.
