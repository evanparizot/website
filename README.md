# evanparizot/website

Personal website, served at **https://evan.parizot.dev**. Built with [Astro](https://astro.build).

## Editing

Content lives in two files:

- `src/data/profile.ts`: intro, links, experience, education, certifications
- `src/data/projects.ts`: the projects grid (images in `public/images/projects/`)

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
