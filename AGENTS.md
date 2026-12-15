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
│   ├── ProjectCard.astro        # a project as a glass card (post lane)
│   └── islands/                 # ThemeToggle; BackgroundShader; CardTilt
├── data/profile.ts              # curated content from docs/INVENTORY.md
├── data/projects.ts             # project ids a blog entry may reference
├── lib/                         # base-path + blog helpers + rehype vimeo
└── styles/global.css            # theme tokens + layout
```

- Blog entries are pages: frontmatter carries date, summary, tags, and project ids; each renders at `/blog/<slug>/`. The notes index reuses the lens switcher: entries matching the frame's tags sort first, then a divider and the rest (or an empty state when nothing matches).
- Static parts render as plain HTML; islands only where interactivity is required.
- Main-page cards are glass panels on a grid. The tilt island leans every card toward the centre of the screen; the active lens picks which corner leans forward.
- Background shader: WebGL fragment shader, decorative only, respects `prefers-reduced-motion`, pauses when hidden, degrades to a flat color.

## Layout findings

Bind these when touching the page or a blog entry:

- **Lane copy is an opinion.** One short line per lens in the hero quotes' voice (aphoristic, never a summary), no `max-width` so it does not wrap for nothing.
- **Status glyphs.** Lane-card glyphs sit bottom-right (`2.2em`, inset via `clamp()`), same on the post project card; the footer legend sets them at `1.6em`. A status glyph means worked on (`♼`), resting (`◐`), or stale (`☠`). The project card reserves that corner (`padding-right` on its link) so the URL never runs under the glyph.
- **Blog post column.** One editorial column, no sidebar and no glass pane: `.post` is centred at `62ch`; `.back` sits above it. Recent notes and the project lane are below, not in a grid beside it.
- **Embeds are full screen width.** Vimeo paste snippets carry inline padding/absolute-position styles, so `src/lib/rehype-vimeo.ts` (registered in `astro.config.mjs`) rewrites the raw snippet into `<figure class="embed"><iframe class="embed-frame" style="aspect-ratio: …"><figcaption>…`. CSS breaks the figure out with `width: 100vw; margin-inline: calc(50% - 50vw)`; the caption returns to the reading column. The plugin runs before Astro's `rehype-raw`, so it parses the raw HTML string itself. The content layer caches rendered HTML in `node_modules/.astro/data-store.json` — after changing the plugin, rebuild or clear that cache, or the dev server serves stale markup.
- **Under the post, one lane.** `.post-after` follows the article (not a grid child), `.post-lane` is a single wrapping flex row: the project card(s) first, then "More on this project" links (other entries that name or link the same project, capped at 3). `.post-more` holds recent notes as a two-column list.

## .agents

Project-local agent skills, versioned with the repo.

- `skills/blog-entry/` — interviews first, verifies the summary, then writes one entry into `src/content/blog` in the site's voice. Artifacts are cited inline; images sit next to the entry and are referenced relatively.

## docs

Planning and source-of-truth content — not user-facing copy.

- `INVENTORY.md` — canonical inventory of public work; the content the page curates from.
- `PLAN.md` — phased delivery plan and open decisions; keep in sync as decisions land.
- `MANIFESTO.md` — tone/identity inspiration only; never published.

Keep `INVENTORY.md` fresh: re-run the repo listing and re-check `.archived` / fork status when the profile changes.
