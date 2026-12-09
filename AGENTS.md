# anvlkv

This is a full-stack developer / UX engineer profile page.

## README.md

GitHub will display your profile README on your profile page if all of the following are true.

You've created a repository with a name that matches your GitHub username.
The repository is public.
The repository contains a file named README.md in its root.
The README.md file contains any content.

## src

Astro + SolidJS site — a single page, not a portfolio dump.

Principles that bind every change:

- **Minimalism.** Few words, whitespace over decoration. One page, four directions.
- **Accessibility first.** Semantic landmarks, keyboard-only, skip link, visible focus, `prefers-reduced-motion`, WCAG AA contrast in both themes.
- **Responsive.** One column; reads well at 320 px and 1440 px.
- **Curate, don't enumerate.** No contribution graph, follower counts, repo explorer, or per-repo pages. Content comes from `docs/INVENTORY.md`, not the GitHub API.
- **Voice.** Lead with "director" identity — directing, researching, evaluating, deciding — not typing. Provenance (agent/AI/hand) is disclosed plainly, never hidden. `docs/MANIFESTO.md` inspires tone; its text is never published.

Structure:

```
src/
├── pages/index.astro            # single page; four direction sections
├── layouts/BaseLayout.astro     # <html> shell, theme bootstrap, skip link
├── components/                  # static sections + minimal islands
│   └── islands/                 # ThemeToggle; BackgroundShader (decorative)
├── data/profile.ts              # curated content from docs/INVENTORY.md
└── styles/global.css            # theme tokens + layout
```

- Static parts render as plain HTML; islands only where interactivity is required.
- Background shader: WebGL fragment shader, decorative only, respects `prefers-reduced-motion`, pauses when hidden, degrades to a flat color.

## docs

Planning and source-of-truth content — not user-facing copy.

- `INVENTORY.md` — canonical inventory of public work; the content the page curates from.
- `PLAN.md` — phased delivery plan and open decisions; keep in sync as decisions land.
- `MANIFESTO.md` — tone/identity inspiration only; never published.

Keep `INVENTORY.md` fresh: re-run the repo listing and re-check `.archived` / fork status when the profile changes.
