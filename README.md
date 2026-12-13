# evanparizot/website

Personal website, served at **https://evan.parizot.dev**. Built with [Astro](https://astro.build).

## Editing

- `src/data/profile.ts`: intro, links, experience, education, certifications
- `src/content/projects/<slug>/`: one folder per project
  - `index.md`: title, description, order, tags, links (frontmatter) and the write-up (Markdown)
  - `cover.jpg`: card and page header image (optional)
  - `photos/`: the gallery, shown in filename order (`01.jpg`, `02.jpg`, ...)

  A new project is a new folder; it gets a page at `/projects/<slug>/` and a card on the
  projects page automatically. Photos are resized and converted to WebP at build time, so
  commit reasonably sized originals (about 2000 px on the long edge).

Pages are in `src/pages/`, shared layout in `src/layouts/Base.astro`.

```bash
npm install      # needs Node >= 22.23.4 (Astro 7)
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`
to the `deploy` branch. On the homelab cluster ([evanparizot/homelab](https://github.com/evanparizot/homelab),
`static-site/`), nginx serves that branch through a git-sync sidecar that pulls it every minute, and a
Cloudflare tunnel exposes it publicly.

The previous Angular version of this site is preserved in the `legacy-angular` branch.
