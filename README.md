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
