# rubait — portfolio

Multi-page portfolio site for [rubait.me](https://rubait.me): projects,
homelab, demos, and about. Plain HTML/CSS/JS, no build step.

## Structure

- `site/` — deploy root (Cloudflare Pages output)
  - `index.html` — home
  - `projects/` — catalogue + dedicated case studies for SimpleArch,
    JADMan, Cookie Master, and task-idea
  - `homelab/`, `demos/`, `about/`, `404.html`
  - `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`
- `wrangler.toml` — Cloudflare Pages project `rubait-portfolio`
- `.github/workflows/deploy.yml` — deploy on push to `main`

## Deploy

```bash
npx wrangler pages deploy site --project-name=rubait-portfolio --branch=main
```

Pushes to `main` deploy automatically via GitHub Actions.

## License

MIT — see [LICENSE](LICENSE).

## Social preview images

Text-based 1280x640 cards live in `site/assets/social/` and double as the
site og:image set (`rubait.png`, `simplearch.png`). GitHub repo social
previews cannot be set via API — upload manually per repo:
Settings > General > Social preview > Edit > Upload an image.

- `jadman.png` -> snowfox-rubait/jadman
- `task-idea.png` -> snowfox-rubait/task-idea
- `cookie-master.png` -> snowfox-rubait/cookie-master
- `browser-ricing.png` -> snowfox-rubait/browser-ricing
