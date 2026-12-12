---
name: blog-entry
description: Interview the user, then write one short blog entry into this site's Astro content collection (src/content/blog) in the project's voice — frontmatter from the site schema, tags that drive the lens filter, project ids from src/data/projects.ts, and citations/screenshots integrated as base-safe artifacts. Use when adding a note to the blog, drafting an entry from a project, or turning a piece of work into a short write-up.
---

# Writing a blog entry

One entry per piece of work: a file in `src/content/blog/<slug>.md`, rendered at
`/blog/<slug>/`. Curate, don't enumerate. This site's notes are 120–200 words,
not articles.

Work through the steps in order. Steps 1–3 are a conversation; the file only
appears at step 5, after the user has confirmed the summary.

## Step 0 — read before you write

- `AGENTS.md` (project principles) and `docs/INVENTORY.md` (facts about the
  projects: stacks, LOC, CI, provenance, upstream PRs). Facts come from there or
  from the user — never from memory.
- `src/data/projects.ts` — the only valid `projects:` ids.
- `src/data/profile.ts` (`lenses`) — the tag vocabulary that drives the notes
  filter.

`docs/MANIFESTO.md` is a **style reference only**. Extract rules from it (see
"Voice" below). Its text is never published: no quotation, no paraphrase, no
lifted metaphors, no spoken-word line breaks, no attribution to it in the entry.

## Step 1 — interview the user

Ask these as one numbered list in a single message, so the user can answer in
one pass. Ask follow-ups only where an answer is vague or missing.

1. What is this entry about, in one sentence?
2. What was the non-obvious part — the thing that cost time, surprised you, or
   changed your mind?
3. What trade-off or bet did you make? What did you give up?
4. What is the one concrete fact that makes it credible — a number, a test, a
   release, a bug, a rollback?
5. Which project id(s) does this belong to? (Offer the ids from
   `src/data/projects.ts`.)
6. How was the work produced — by hand, AI-assisted, agent-coded? (Only ask if
   the entry will make a claim about the work; the answer is disclosed plainly
   if it matters.)
7. Anything the entry must **not** claim?

Do not interview with leading questions and do not fill gaps with plausible
detail. If the user does not have a concrete fact, the entry is shorter — not
invented.

## Step 2 — ask about artifacts

Ask explicitly, and treat "none" as a complete answer:

> Any citations from the work — a PR, issue, commit, release, doc or
> benchmark — or screenshots, plots, recordings, or logs?

For each artifact, capture four things before writing: **what it is**, **where
it lives** (URL or local path), **what it shows**, and **the caption**.

Integration rules:

- **Links** (PRs, issues, commits, crates, docs) are cited inline where they
  support a claim — once each, with descriptive link text, never a bare URL and
  never a "links" dump at the end.
- **Local images** go in `src/content/blog/<slug>/` and are referenced
  relative to the entry: `![alt text](./<slug>/plot.png)`.
  Astro resolves that path, prefixes the configured base, and optimizes the
  image. Do **not** use `/...` absolute paths or `public/` — this site deploys
  under a base path (`/repo-name`), and absolute URLs break there.
- **Alt text is mandatory** and describes what the artifact shows ("Envelope
  before and after the cutoff change", not "screenshot").
- **Caption** goes on the line after the image as italic text:
  `*Envelope before and after the cutoff change.*`
- Ask before embedding anything from a third party that is not already public.
- If an artifact is too large or too specific to embed, cite it as a link to the
  file instead of pasting it.

## Step 3 — verify the summary

Play back what you understood as 4–6 short bullets: subject, the hard part, the
trade-off, the concrete fact, provenance, project ids, artifacts, tags,
approximate length. Ask: "Is this right — anything to correct?"

Only write the file after the user confirms. If a correction lands, update the
bullets and move on; do not re-interview.

## Step 4 — propose tags

Propose 3–5 lowercase tags, then let the user adjust them. Tags are not free
text — the notes index sorts entries by lens using `lenses` in
`src/data/profile.ts`:

| Lens | Tags that match |
|---|---|
| Teams | `team`, `teams`, `collaboration`, `process`, `testing`, `ci` |
| Audio | `audio`, `dsp` |
| Rust | `rust` |
| Product | `product`, `design`, `ux`, `accessibility` |

Rules:

- Every entry carries **at least one lens tag**, so it sorts under a frame
  instead of falling to "the rest". Two is fine when both are honest.
- Reuse existing vocabulary (`rust`, `audio`, `testing`, `webgl`, `browser`,
  `wasm`, `privacy`, `process`, `git`, `open source`, `docs`, `design`,
  `accessibility`, `ci`, `solid`, `tauri`). Invent a tag only when a real
  cluster of entries will share it.
- Tags describe what the entry is about, not what would get it seen.

## Step 5 — write the entry

**File name** — the slug, and therefore the URL: 2–5 lowercase hyphenated words,
e.g. `audible-snapshots.md`. Check the name is unused.

**Frontmatter** — exactly these fields, in this order (schema:
`src/content.config.ts`):

```markdown
---
title: "A chime on every surface"
date: 2026-12-13
summary: "One Rust core, three native shells — the hard part is the audio session, not the UI."
tags: ["rust", "audio", "crux"]
projects: ["red-siren"]
---
```

- `title`: sentence case, a phrase rather than a pun, no trailing full stop.
- `date`: **today's date**, unquoted, `YYYY-MM-DD`. Get it from the system
  (`date +%F`), never from a neighbouring entry or the conversation date.
- `summary`: one sentence, roughly 8–16 words, ending with a full stop. It is
  the card text and the page description, so it must stand alone.
- `tags`: as agreed in step 4.
- `projects`: ids from `src/data/projects.ts`. Unknown ids fail the build on
  purpose (`resolveProjects`) — if a real project is missing there, add it,
  don't invent an id.
- `draft: true` only if the user wants it written but unpublished; drafts never
  reach the build.

**Body** — 120–200 words, three or four paragraphs, no headings, no
introduction paragraph that restates the title. A three-item list is allowed
when the entry really is three rules; otherwise prose.

## Voice

These rules are distilled from `docs/MANIFESTO.md`. Apply them; quote none of
it. Each rule is a **do**, then a **don't**. When a do and a don't conflict,
the don't wins.

**Sentences.**

1. **Lead with the claim.** Open on the thing itself; setup comes later or not
   at all. Don't open on context, a date, or "Recently I …".
2. **One idea per sentence.** Short, declarative, full stops instead of
   comma-chains. A long sentence must be carrying more than one idea — and
   earning it. Don't pile clauses.
3. **Contrast once, at most.** Saying what it isn't before what it is sharpens
   one claim. Don't make every paragraph a reversal, or the tic replaces the
   thought.

**Words.**

4. **Verbs of direction, not production.** direct, research, design, evaluate,
   decide, test, throw away, try again. Don't `leverage`, `utilize`, `seamless`,
   `powerful`, `robust`, `unlock`.
5. **Name the trade-off and take a side.** "The bet is …" beats "there are pros
   and cons". One position per entry. Don't hedge both ways and call it
   balance.
6. **Concrete over confident.** A number, a test, a bug, a rollback beats an
   adjective. Don't assert what the evidence won't carry.

**Point of view.**

7. **The work is the subject, not the author.** No first-person "I …"
   narration; let the constraint, the project, or the decision carry the
   sentence. Don't reach for "I found", "I realised", "I built".
8. **Disclose provenance as a fact.** Agent-coded, AI-assisted, or by hand — a
   plain label, not an apology and not a boast. Don't bury it, and don't make
   it the headline.

**Shape.**

9. **One controlling image**, and it must carry a fact, not decorate one. Don't
   stack metaphors.
10. **End on a turn, not a summary.** The last line restates the opening idea
    changed, as a claim — not a recap of the paragraphs above. Don't append a
    lesson, a moral, or an authority you can't point to.

**The manifesto is never published.** Reuse none of its phrasing, its
rhetorical questions, or its line-broken rhythm — not even rearranged.

Mechanics: em dashes sparingly; no exclamation marks; no emoji; no bold as
emphasis (the prose styles carry no bold contract); backticks for code, file,
crate and project names; sentence case in titles.

## Step 6 — link the work

- Name each project at least once in the body, in backticks, the first time it
  appears. The entry page renders `projects:` as links in the header, so the
  body does not need to repeat the URL.
- When the entry is about a contribution rather than a project, link the
  upstream repo or PR inline instead of adding a project id that doesn't exist.
- `docs/INVENTORY.md` stays the exhaustive record. The entry gets one or two
  specifics, not the inventory row.

## Step 7 — check before handing back

1. `npm run check` and `npm run build` — the build catches unknown project ids
   and frontmatter that violates the schema.
2. Confirm in `dist/blog/<slug>/index.html` that the header lists the projects,
   and that any embedded image resolved to a base-prefixed `/_astro/...` path.
3. Read it as a stranger: does the first sentence say what happened? Is there
   one concrete fact? Does the last line earn its place? Cut a sentence if in
   doubt.
4. Confirm no text from `docs/MANIFESTO.md`, no invented numbers or claims, the
   date is today, and at least one lens tag is present.

## Never

- Never publish or paraphrase `docs/MANIFESTO.md`.
- Never invent a fact, number, project id, or citation.
- Never write a placeholder or mock entry, and never edit an existing entry to
  make room for a new one.
- Never use `/...` absolute paths for images, or put artifacts in `public/`.
- Never add headings, a hero image, or a "further reading" section (all three
  are out of scope for the notes).
