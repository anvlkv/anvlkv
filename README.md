# Hi, I'm @anvlkv 👋

<!--
  This file renders on your GitHub profile at https://github.com/anvlkv
  (repo name == username). Keep profile-facing content above the fold.
  TODO: real bio, links, and project highlights — placeholder for now.
-->

The interactive version of this profile is a small **Astro + SolidJS islands**
site built from this repo and deployed with GitHub Pages.

**Live site → https://anvlkv.github.io/anvlkv/**

---

<details>
<summary>🛠️ About this repo (development &amp; deployment)</summary>

## Structure

```
src/
├── pages/index.astro            # the profile page (composes the sections)
├── layouts/BaseLayout.astro     # <html> shell, theme bootstrap, global CSS
├── components/
│   ├── ProfileHeader.astro      # static, server-rendered
│   └── islands/
│       ├── ThemeToggle.tsx      # Solid island  — client:load
│       ├── ContributionGraph.tsx# Solid island  — client:visible
│       └── RepoExplorer.tsx     # Solid island  — client:visible
├── data/profile.ts              # types + placeholder data (swap for GitHub API)
└── styles/global.css            # theme variables + layout styles
```

## Commands

| Command           | Action                                       |
| ----------------- | -------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start the dev server at localhost:4321       |
| `npm run build`   | Build the production site to `./dist/`       |
| `npm run preview` | Preview the production build locally         |
| `npm run check`   | Type-check `.astro` / `.ts` / `.tsx` files   |

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages
on every push to `main` (and on manual dispatch).

- A step derives `SITE` and `BASE_PATH` from the repository; `astro.config.mjs`
  reads them via `process.env`. For this repo (`anvlkv/anvlkv`) that is
  `site: https://anvlkv.github.io` and `base: /anvlkv`.
- `withastro/action` runs the build; `actions/deploy-pages` publishes it.
- **One-time:** repo **Settings → Pages → Source → "GitHub Actions"**.

## Notes

- `src/data/profile.ts` holds placeholder data. Replace it with real values from
  the GitHub REST API (`/users/:login`, `/users/:login/repos`) or GraphQL.
- Static parts render as plain HTML; only the `client:*` islands ship JS.

</details>
