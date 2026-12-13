---
name: blog-entry
description: Interview the user, then write one short blog entry into this site's Astro content collection (src/content/blog) in the project's voice — frontmatter from the site schema, tags that drive the lens filter, project ids from src/data/projects.ts, and citations/screenshots integrated as base-safe artifacts. Use when adding a note to the blog, drafting an entry from a project, or turning a piece of work into a short write-up.
---

# Writing a blog entry

One entry per piece of work: a file in `src/content/blog/<slug>.md`, rendered at
`/blog/<slug>/`. Curate, don't enumerate. These notes are short — roughly
120–200 words is the target, but a little over is fine; don't clip a good
sentence to hit a number, and don't pad.

Work through the steps in order. Steps 1–3 are a conversation; the file only
appears at step 5, after the user has confirmed the summary.

## Step 0 — read before you write

- `AGENTS.md` (project principles) and `docs/INVENTORY.md` (facts about the
  projects: stacks, LOC, CI, provenance, upstream PRs). Facts come from there or
  from the user — never from memory.
- `src/data/projects.ts` — the only valid `projects:` ids.
- `src/data/profile.ts` (`lenses`) — the tag vocabulary that drives the notes
  filter.

## Step 1 — interview the user

Interview with the `ask_user` tool. **One question per call.** Never batch two
questions in one message, never send a numbered list, and never ask a question
whose answer you already have.

For every question:

- **Offer the priors as `options`.** Anything already known — from the
  conversation, the project the user attached, `docs/INVENTORY.md`, or
  `src/data/projects.ts` — becomes a short list of answers they can pick.
  Options are a shortcut, not a cage.
- **Always set `allow_free_text: true`.** The user must be able to reject every
  option and say something else; that answer redirects the interview.
- **Keep it neutral.** Don't put the answer you expect into the question or the
  option wording.

An entry is interesting when it contains a surprise, a cost, or a disagreement
with the obvious. The interview's job is to find that — not to collect a summary
of the work.

### Start with the why

The first call is always motivation: **why does this exist?** What prompted it —
a frustration, a gap, a curiosity, something that should have worked and didn't?

```
question: "What made you start this?"
options: ["A frustration with how it already worked", "Curiosity — I wanted to see if it would"]
allow_free_text: true
```

- The why is the entry's spine: everything after it is chosen to serve it. Don't
  move on until it is answered.
- If the user opens somewhere else — a fact, a screenshot, a decision — take it,
  then fold the why in next.

### Then ask what makes it interesting

Pick the questions whose answers would make the entry worth reading: the
non-obvious part, the cost, the thing that changed. Choose two or three from
this bank by what the motivation opened, and skip any that don't apply.

- What did you expect, and what actually happened?
- What did you try first that didn't work?
- What was the moment you doubted it?
- What constraint forced the design?
- What would a peer push back on?
- What did it cost — time, a feature, simplicity?
- Where does it still not hold?
- What did you decide against, and why?
- What would you do differently now?
- What is the smallest thing that proves it works?

Ask one, read the answer, then choose the next. Prefer the answer that yields a
specific claim; drop a question the moment its answer turns generic, and follow
the answer that surprises you even if it wasn't on the list.

### Then fall back to the defaults

Only for the gaps the conversation has not filled:

1. **Subject** — what is the entry about, in one sentence?
2. **The trade-off** — what was given up, and what was the bet?
3. **The concrete fact** — a number, a test, a release, a bug, a rollback.
4. **Project ids** — options drawn from `src/data/projects.ts`.
5. **Provenance** — by hand, AI-assisted, or agent-coded. Ask only if the entry
   will make a claim about the work; if asked, the answer is disclosed plainly.
6. **The boundary** — anything the entry must not claim?

### Guardrails

- **Don't lead.** Ask what happened, not "was it the audio session?" Offer
  options that are genuinely different answers, not one right one.
- **Don't fill gaps.** If a fact is missing, ask once more; if it still isn't
  there, the entry is shorter — not invented.
- **"No", "I don't know" and "none" are answers.** Record them, move on, and
  write around the gap.
- **The answers outrank these lists.** If a reply turns the entry toward
  different ground, follow it and rebuild the remaining questions around it.

## Step 2 — ask about artifacts

Ask with one `ask_user` call — same mechanics as step 1: offered options, free
text always allowed — and treat "none" as a complete answer.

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

Play back what you understood as 4–6 short bullets, leading with the why: why
it exists, the surprise or cost that makes it worth reading, the trade-off, the
concrete fact, then provenance, project ids, artifacts, tags and approximate
length. Ask: "Is this right — anything to correct?"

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

- `title`: sentence case, no trailing full stop, and in the voice — a noun
  phrase or a short proposition that names the idea rather than a dry description
  of the work ("The ear, and its better instrument" over "Testing audio units
  by eye"). Prefer the general over the literal; don't force a pun.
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

**Body** — around 120–200 words (an entry that lands at 210 for a necessary
clause is fine), three or four paragraphs, no headings, no introduction
paragraph that restates the title. A three-item list is allowed when the entry
really is three rules; otherwise prose.

## Voice

Write in the manner of Aldous Huxley's essays: a poised, slightly ironic
intelligence examining a small subject with precision, detachment, and
understated pleasure. The style is the opposite of the clipped modern note —
sentences are balanced and periodic rather than short, and the register is
reflective rather than punchy.

- **Open with a general proposition.** State a small truth about the world
  ("the ear is a noble instrument, yet it may be deceived"), then bring it down
  to the particular project. Don't open on the project's name, a date, or a
  summary of what was built.
- **Build balanced, periodic sentences.** Subordinate clauses, semicolons,
  parenthetical asides, apposition — one idea qualifying the next — rather than
  a chain of full stops. A sentence may run long, but every clause must advance
  or qualify the thought; cut the clause that only decorates.
- **Observe from a little distance.** A wry, slightly amused detachment:
  litotes ("not without difficulty", "scarcely obvious"), understatement, the
  impersonal "one" and "we". Never the confessional "I"; the irony is at the
  expense of the work or the author, never the reader.
- **Precise vocabulary, no ornament.** Exact words, terms used correctly; a
  literary or classical allusion is welcome when it lands lightly and
  unannounced. No empty adjectives, no superlatives, no exclamation marks.
- **Examine, don't assert.** Turn the subject over — what it does when it
  behaves, what it does when it misbehaves, what it declines to claim. The
  restraint is the point: left alone, an agent will state a louder claim than
  the evidence carried, and the prose corrects for that.
- **Disclose provenance as a fact.** Agent-coded, AI-assisted, or by hand —
  stated plainly, without apology or boast, where the entry claims anything
  about how the work was made.
- **Close on a reflection.** The last sentence lifts the particular back to the
  general — an aphorism, a quiet irony — rather than a recap. It restates the
  opening idea, changed.

Mechanics: semicolons and parentheses are tools, not tics; no emoji, no bold as
emphasis, backticks for code, file, crate and project names, sentence case in
titles.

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
3. Read it as a stranger: does the first sentence state a small general truth
   that the entry then lands on? Is there one concrete fact? Does the last line
   reflect rather than recap? Cut a sentence if in doubt.
4. Confirm no invented numbers or claims, the date is today, and at least one
   lens tag is present.

## Never

- Never invent a fact, number, project id, or citation.
- Never write a placeholder or mock entry, and never edit an existing entry to
  make room for a new one.
- Never use `/...` absolute paths for images, or put artifacts in `public/`.
- Never add headings, a hero image, or a "further reading" section (all three
  are out of scope for the notes).
