# anvlkv

This is a full-stack developer / UX engineer profile page.

## README.md

GitHub will display your profile README on your profile page if all of the following are true.

You've created a repository with a name that matches your GitHub username.
The repository is public.
The repository contains a file named README.md in its root.
The README.md file contains any content.

## src

Astro + SolidJS site — one main page and a small blog, not a portfolio dump.

Principles that bind every change:

- **Minimalism.** Few words, whitespace over decoration. One main page, four directions, plus short blog entries.
- **Accessibility first.** Semantic landmarks, keyboard-only, skip link, visible focus, `prefers-reduced-motion`, WCAG AA contrast in both themes.
- **Responsive.** One column; reads well at 320 px and 1440 px.
- **Curate, don't enumerate.** No contribution graph, follower counts, repo explorer, or per-repo pages. Content comes from `docs/INVENTORY.md`, not the GitHub API.
- **Voice.** Lead with "director" identity — directing, researching, evaluating, deciding — not typing. A per-lens quote carries the hero; first-person "I …" copy is avoided. Provenance (agent/AI/hand) is disclosed plainly in the project tags, never hidden. `docs/MANIFESTO.md` inspires tone; its text is never published.

Structure:

```
src/
├── pages/index.astro            # main page: hero quote, recent notes, four directions
├── pages/blog/                  # blog index + [slug] entry pages
├── content/blog/                # Markdown entries (content collection)
├── layouts/BaseLayout.astro     # <html> shell, theme bootstrap, skip link
├── components/                  # static sections + minimal islands
│   └── islands/                 # ThemeToggle; BackgroundShader; CardTilt
├── data/profile.ts              # curated content from docs/INVENTORY.md
├── data/projects.ts             # project ids a blog entry may reference
├── lib/                         # base-path + blog helpers
└── styles/global.css            # theme tokens + layout
```

- Blog entries are pages: frontmatter carries date, summary, tags, and project ids; each renders at `/blog/<slug>/` and gets a sidebar of recent entries. The notes index reuses the lens switcher: entries matching the frame's tags sort first, then a divider and the rest (or an empty state when nothing matches).
- Static parts render as plain HTML; islands only where interactivity is required.
- Main-page cards are glass panels on a grid. The tilt island leans every card toward the centre of the screen; the active lens picks which corner leans forward.
- Background shader: WebGL fragment shader, decorative only, respects `prefers-reduced-motion`, pauses when hidden, degrades to a flat color.

## .agents

Project-local agent skills, versioned with the repo.

- `skills/blog-entry/` — interviews first, verifies the summary, then writes one entry into `src/content/blog` in the site's voice. Artifacts are cited inline; images sit next to the entry and are referenced relatively.

## docs

Planning and source-of-truth content — not user-facing copy.

- `INVENTORY.md` — canonical inventory of public work; the content the page curates from.
- `PLAN.md` — phased delivery plan and open decisions; keep in sync as decisions land.
- `MANIFESTO.md` — tone/identity inspiration only; never published.

Keep `INVENTORY.md` fresh: re-run the repo listing and re-check `.archived` / fork status when the profile changes.
