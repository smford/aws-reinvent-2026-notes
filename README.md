# AWS re:Invent 2026 Notes

Engineering & SRE field notes from **AWS re:Invent 2026**, captured as fast raw Markdown and published as a searchable, diagram-rich static site on GitHub Pages using **VitePress**.

- **Published Site:** `https://smford.github.io/aws-reinvent-2026-notes/`
- **Raw Notes:** [`raw/`](./raw/)
- **Published Docs:** [`docs/sessions/`](./docs/sessions/)
- **Conversion Rules:** [`AGENTS.md`](./AGENTS.md)

## Local Development

```bash
npm install
npm run docs:dev       # Start local dev server with hot reload
npm run docs:build     # Production build (checks links, Mermaid, frontmatter)
npm run docs:preview   # Preview production build locally
```

## Adding New Conference Notes

1. Capture quick notes in `raw/<day>.md` (e.g., `raw/tuesday.md`).
2. Scaffold or convert into `docs/sessions/<day>/<slug>.md`:
   ```bash
   npm run new:session -- --day tuesday --slug my-talk --title "My Talk Title" --track "Observability"
   ```
3. Run `npm run docs:build` to verify zero errors.
4. Push to `main` — GitHub Actions automatically builds and deploys to GitHub Pages.

## One-Time GitHub Pages Setup

In your GitHub repository settings:
1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` to trigger the deploy workflow.
