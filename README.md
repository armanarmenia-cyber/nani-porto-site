# Nani Bistrot — site

Static site on Netlify. All editable content lives in `data/site.json`;
the team edits it at `/admin` (password) → Netlify Function commits to GitHub → auto-deploy.

- `index.html` — homepage (renders from site.json)
- `menu/index.html` — full menu (renders from site.json)
- `admin/index.html` — team editor
- `netlify/functions/update-site.mjs` — save + photo upload
- `photos/` — all images
