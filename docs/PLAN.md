# Profile delivery plan

Two surfaces, two jobs: the **README** is the elevator pitch (a developer glances ~15 s); the **site** is the self-selecting deep dive. `INVENTORY.md` is the source of truth for content — not the narrative.

## Principles

- **Minimalism** — one page, few words, whitespace over decoration.
- **Accessibility first** — semantic landmarks, keyboard-only, reduced-motion safe, WCAG AA contrast.
- **Responsive** — one column, reads well at 320 px and 1440 px.
- **No noise** — no repo dumps, no closed-PR lists, no contribution graphs. Curate to signal.

## Voice

`MANIFESTO.md` is inspiration, not copy — its ideas shape the identity, its poem is never published. Three ideas carry the voice:

- **"Director" over "typer."** The work is directing, researching, designing, evaluating, deciding — not the motion of typing. Identity line leads with this.
- **"Transparency enables informed distrust."** Disclose how work is produced, then invite judgment of the work *itself*: does it work, is it useful, is it well made, can it be maintained and improved.
- **Exploration over ceremony.** The love is turning an idea into something real — and the changed cost of trying. Curiosity is a stated value, not a footnote.

Provenance is therefore a deliberate, visible stance — **not** a weakness to bury. Agent-assisted work is labelled plainly and owned as directed work.

## Content model

Four directions, each with one anchor + supporting evidence:

| Direction | Anchor | Support |
|---|---|---|
| Audio / DSP | `hey-listen` | `libpd`, `libpd-rs`, `cpal` |
| Rust (systems) | crates (`insta-fun`, `u-num-it`, `acknowledgements`) | `crux`, `bevy_life`, `leptos` |
| Cross-platform + UX | Tauri/Solid/Astro (`blockly-games-offline`, this site) | VS Code / Firefox / watchOS, `red-siren` |
| Open-source citizenship | 29 PRs / 22 repos, 2016–2026 | `DefinitelyTyped` → `bevy_life` |

Serve each direction through an audience lens so a visitor self-selects the angle relevant to them:

- **Hiring / team** — can they ship + maintain? (`hey-listen` tests/CI, crates, merged PRs)
- **Audio peer** — do they know audio? (`hey-listen` + `libpd` work)
- **Rust engineer** — idiomatic, published Rust? (crates + upstream)
- **Product / UX** — do people use what they make? (`polymathic` ★13, extensions, this site)

## Phases

### Phase 1 — README
Rewrite `README.md` above the fold to the signpost:
- One-line identity — "I direct software from idea to working, shared code — with agents and by hand."
- Four direction links.
- One link to the site.

Drop the repo-structure details block (move to `docs/` if kept at all).

### Phase 2 — Content (single source)
Replace `src/data/profile.ts` placeholders with real values from `docs/INVENTORY.md`:
- Real profile (name, login, bio).
- Curated direction data (anchor + 2–3 supports each, one line each).
- Drop `repos`, `contributions`, `levelFor`, and the sample generator.

### Phase 3 — Site structure (one page)
Rebuild `index.astro` to:
- Minimal header (name, handle, theme toggle).
- Four sections, one per direction, each filtered by lens.
- Footer (external links only: GitHub, site, crates.io).

Remove `ContributionGraph` and `RepoExplorer` islands. Keep `ThemeToggle`.

### Phase 4 — Background shader (progressive enhancement)
- A lightweight WebGL fragment shader as a static backdrop behind content.
- Respects `prefers-reduced-motion` (falls back to a flat color), pauses when hidden, degrades gracefully if WebGL is unavailable.
- Purely decorative — no interaction, no text, low contrast behind readable content.

### Phase 5 — Polish + a11y
- Keyboard focus states, skip link, `aria-labelledby` headings, `prefers-reduced-motion` media query, contrast check in both themes.
- Verify at 320 / 768 / 1440 px; run `npm run check` and `npm run build`.

## Explicitly out of scope

- Contribution graph, follower counts, repository explorer, per-repo detail pages.
- Listing every repo / PR / archived fork (live in `docs/INVENTORY.md` only).
- Pasting `MANIFESTO.md` verbatim — it informs tone only, never the copy.

## Decisions (resolved)

1. **Lenses** — keep the four above, unchanged.
2. **Weaknesses** — a short wry "about" line on the page (owned strengths *and* weaknesses, no shame); `INVENTORY.md` stays the exhaustive record.
3. **Director voice** — a single identity line *plus* a one-sentence disclosure block (provenance disclosed plainly).
