# Project Inventory

Public repositories for [@anvlkv](https://github.com/anvlkv) — active projects grouped by how the code was produced, plus upstream contributions and archived work.

_Last reviewed: 2026-12-09 — 26 public repos (17 active, 9 archived) · ~168k LOC active · ★18 · 29 upstream PRs across 22 external repos._

## How provenance was classified

Labels are inferred from the repositories themselves (README disclosures, `AGENTS.md`, `.agents/` skill packs, `.zed/`, Copilot/bot commit authors and `Co-authored-by` trailers). They describe how the code was produced, not who owns it.

- **Agent coded** — substantial AI-agent authorship; repo carries agent guidance (`AGENTS.md`, `.agents/skills`) and/or an explicit disclosure.
- **AI assistance** — AI tools contributed to parts (bot commits, Copilot trailers, disclosure), but the project is human-led.
- **Manually coded** — no AI markers found in history, config, or docs.

A GitHub fork is listed as its own project when the code diverged into a distinct tool; that is called out inline. Forks kept only to open pull requests are treated as contribution working copies and listed separately.

Legend: **LOC** = code lines, **CI** = GitHub Actions workflows present.

---

## Agent coded

### [hey-listen](https://github.com/anvlkv/hey-listen)
- Audio analysis workbench + CLI + MCP. Tauri 2 · Solid · Rust · Astro.
- ~141k LOC · 135 test files · CI · pushed 2026-12-09.
- **Evidence:** README states "developed with the help of AI coding agents"; `AGENTS.md`, `.agents/skills` (15+ skill packs incl. a `video/` set), `.zed/`.

### [tauri-solid-stack-tmpl](https://github.com/anvlkv/tauri-solid-stack-tmpl)
- Tauri 2 + SolidJS desktop template: docked tabs, themes, i18n (en/zh-CN), E2E + unit tests, Astro landing, CI.
- ~3.2k LOC · CI · pushed 2026-12-03.
- **Evidence:** `AGENTS.md` ("Guidance for AI coding agents"), `.agents/skills` (7 packs), `.zed/`; 7 commits, template/`check:template` tooling.

### [tauri-solid-stack-smoke](https://github.com/anvlkv/tauri-solid-stack-smoke)
- Live smoke-test instance generated from the template above.
- ~3.2k LOC · CI · 1 commit · pushed 2026-12-03.
- **Evidence:** same `AGENTS.md` / `.agents/skills` / `.zed/` as the template; derived scaffold.

## AI assistance

### [insta-fun](https://github.com/anvlkv/insta-fun)
- SVG + WAV snapshot testing for FunDSP audio units (`insta`).
- Rust · ~6.5k LOC · CI · [crates.io](https://crates.io/crates/insta-fun) · pushed 2026-05-05.
- **Evidence:** README: "developed with AI coding tools (GitHub Copilot) and reviewed by the maintainer"; bundled Copilot skill; one `copilot-swe-agent[bot]` commit + `Co-authored-by: Copilot`.

### [u-num-it](https://github.com/anvlkv/u-num-it)
- Proc-macro for matching `typenum::consts` over ranges/arrays.
- Rust · ~626 LOC · CI · [crates.io](https://crates.io/crates/u-num-it) · ★1 · pushed 2025-11-26.
- **Evidence:** ~10 of 31 commits by `copilot-swe-agent[bot]`, `Co-authored-by: Copilot` trailers.

## Manually coded

### [acknowledgements](https://github.com/anvlkv/acknowledgements)
- `acknowledge` CLI → generates `ACKNOWLEDGEMENTS.md` from `Cargo.toml` via GitHub/GitLab APIs.
- Rust · ~1.5k LOC · CI · [crates.io: `acknowledgements-rs`](https://crates.io/crates/acknowledgements-rs) · pushed 2026-10-14.
- **Evidence:** all-human history, no agent config or AI disclosures.

### [polymathic](https://github.com/anvlkv/polymathic)
- Zola portfolio theme — most-starred owned repo.
- HTML/SCSS · ★13 · 2 forks · [demo](https://main--polymathic-demo.netlify.app/) · pushed 2026-08-12.
- **Evidence:** 2018–2023-era history, all-human commits (one external contributor), no AI markers.

### [polymathic-demo](https://github.com/anvlkv/polymathic-demo)
- Demo site for the `polymathic` theme.
- Zola · ★3 · 1 fork · pushed 2023-11-02.
- **Evidence:** all-human history, no AI markers.

### [anvlkv](https://github.com/anvlkv/anvlkv)
- Profile README + Astro profile site (this repository).
- Astro/TS · ~400 LOC · CI · [site](https://anvlkv.github.io/anvlkv/) · pushed 2026-12-09.
- **Evidence:** 2 commits, no AI markers.

### [blockly-games-offline](https://github.com/anvlkv/blockly-games-offline)
- Tauri wrapper to run Blockly Games offline.
- Rust/JS · CI · pushed 2026-10-08.
- **Evidence:** 5 human commits, no AI markers.

### [red-siren](https://github.com/anvlkv/red-siren)
- Cross-platform "noise chime" app on Crux (Rust core + Android/iOS shells). Work in progress.
- Rust/Swift/TS · ~9.2k LOC · pushed 2026-08-12.
- **Evidence:** 34 human commits since 2018, no AI markers.

### [ya-ya](https://github.com/anvlkv/ya-ya)
- "Plain language" text explainer as a Firefox extension (Rust/WASM + Python).
- Rust/Python · ~1.9k LOC · pushed 2024-12-20.
- **Evidence:** 22 human commits, no AI markers.

### [1-new-message](https://github.com/anvlkv/1-new-message)
- VS Code extension prompting for a commit message per file change.
- TypeScript · ~474 LOC · pushed 2020-10-15.
- **Evidence:** human history (plus VS Code sample scaffolding by Erich Gamma), no AI markers.

### [MechanicalMonk](https://github.com/anvlkv/MechanicalMonk)
- watchOS watch app.
- Swift · ~392 LOC · pushed 2024-09-11.
- **Evidence:** 11 human commits, no AI markers.

### [karma-hue-reporter](https://github.com/anvlkv/karma-hue-reporter)
- Karma reporter that sets Philips Hue lights based on test results. Repurposed from a spec reporter rather than kept as a mirror.
- JavaScript · ~130 LOC · pushed 2018-07-28 · ★1.
- GitHub still records it as a fork of `tmcgee123/karma-spec-reporter`, but the 8 commits rename the package to `karma-hue-reporter` and rewrite `index.js`/tests to drive Hue (≈91 insertions vs 639 deletions upstream), so it is best treated as its own project.
- **Evidence:** all-human 2018 history, no AI markers.

## Mirror forks (contribution setup)

These are kept mainly as working copies for upstream pull requests, not as standalone products.

- [symbios-texture](https://github.com/anvlkv/symbios-texture) — fork of `TheJanusStream/symbios-texture` (procedural PBR texture core, on crates.io). Rust · ~28.6k LOC. Upstream-authored (27/28 commits); the fork carries an **open PR** upstream: "add examples, render them" (2026-12-05).
- [blockly-games](https://github.com/anvlkv/blockly-games) — fork of `blockly-games/blockly-games` (★1.4k). Two local commits: an execution pace slider/step-through control and a dash-shell (`/bin/sh`) offline build fix. These back the `blockly-games-offline` wrapper; no upstream PR was opened.

## Upstream contributions

External repos where PRs were authored. `merged` = landed in public code; `closed` = proposed but not merged; `open` = pending.

### Merged

| Upstream repo | Contribution | Year |
|---|---|---|
| ngs/jquery-selectorator | replaced `.size()` with `.length` | 2016 |
| Jackong/koa-mongoose | use `openUri`, optional `options.uri` | 2017 |
| DefinitelyTyped/DefinitelyTyped | `Layer.paramNames` / `ParamName` typings | 2018 |
| getzola/themes | add and update the `polymathic` theme | 2023 |
| redbadger/crux | customizable typegen extensions; clearer Typegen errors | 2023, 2025 |
| libpd/libpd | use input buffer only when used; expose `set_verbose` to Android | 2024 |
| alisomay/libpd-rs | mention build deps | 2024 |
| leptos-rs/book | custom admonition for code sandbox | 2024 |
| talhahasanzia/string-resource-utility | minor improvements; README update | 2024, 2025 |
| ManevilleF/bevy_life | bump Bevy to 0.20 | 2026 |

### Closed (not merged)

- datariot/meteor-ganalytics — social actions, screen views, timing, exceptions (2016)
- StephenGrider/Lyrical-GraphQL — fix issue #4 (2017)
- NagRock/ts-mockito — `DeepEqualMatcher` update (2018)
- doshprompt/angular-localization — module suffix + dependency update (2018)
- jhchen/fast-diff — export default (2018)
- hurrymaplelad/chai-json-equal — add types (2018)
- DougLau/footile — `fill_with`, `arc`, `transform` drafts (2022)
- freya-rs/freya — components preview POC (2024)
- RustAudio/cpal — AudioWorklet draft (2024)
- zed-industries/zed — YandexGPT assistant provider (2024)
- redbadger/crux — full error message (2023)

### Open

- [Dial-WTF/100ms-ios-sdk](https://github.com/Dial-WTF/100ms-ios-sdk) — fix `AVAudioSession` race conditions with CallKit integration (2025)
- [TheJanusStream/symbios-texture](https://github.com/TheJanusStream/symbios-texture) — add examples, render them (2026)

> Several contributions came from throwaway forks that no longer exist, e.g. `cpal`, `libpd`, `libpd-rs`, `themes`, `string-resource-utility`; their merged PRs are still listed above.

## Archived

### Archived experiments (owned)

- [a-nvlkv-com-portfolio](https://github.com/anvlkv/a-nvlkv-com-portfolio) — Meteor portfolio/blog app, ~14.8k LOC, 30 test files (2017).
- [the-work-in-progress](https://github.com/anvlkv/the-work-in-progress) — Remotion podcast/video editing + local TTS pipeline (2023).
- [cellular-automaton](https://github.com/anvlkv/cellular-automaton) — early Rust cellular-automaton experiment (2021).
- [timeline-app](https://github.com/anvlkv/timeline-app) — JS/HTML timeline toy (2016).
- [tumbleweed](https://github.com/anvlkv/tumbleweed) — Rust points POC (2022).

### Archived forks (used for upstream work)

- [bevy_life](https://github.com/anvlkv/bevy_life) ← `ManevilleF/bevy_life` — local Bevy 0.20 update, merged upstream (2026).
- [crux](https://github.com/anvlkv/crux) ← `redbadger/crux` — typegen extensions and error-message work, merged upstream (2023–2025).
- [footile](https://github.com/anvlkv/footile) ← `DougLau/footile` — `fill_with` / `arc` / `transform` drafts; upstream PRs closed (2022).
- [pd-else](https://github.com/anvlkv/pd-else) ← `porres/pd-else` — local scripts and an Xcode project only; no upstream PR (2024).

