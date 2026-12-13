---
title: "The ledger of borrowed work"
date: 2026-10-14
summary: "A CLI that turns a project's dependencies into one long list of the people behind them."
tags: ["rust", "open source", "docs"]
projects: ["acknowledgements"]
---

Every piece of software is a crowd wearing a single name, and the crowd is seldom thanked. `acknowledgements` began from that small unease: nothing here exists without the crates beneath it, and the credits, where kept, were a paragraph rather than a roll. The wish was partly for a long list — gratitude being more convincing in quantity — and partly for a map: who makes what, and whom one might usefully follow.

The `acknowledge` CLI reads a project's manifests — `Cargo.toml` at first, now npm, Python, Go and others, as the [specs](https://github.com/anvlkv/acknowledgements/tree/main/.specs) lay them out — and asks the GitHub and GitLab APIs for the people behind each dependency. GitHub answers readily; GitLab keeps mostly no profiles, so the map thins there and the tool would rather say nothing than invent. A [sample acknowledgement file](https://github.com/anvlkv/acknowledgements/blob/main/ACKNOWLEDGEMENTS-NameAndDeps.md) shows the shape of it. That file, it should be confessed, shipped with a spelling mistake, which no one saw fit to report.

The objections are reasonable: the caching could be wiser and the output grows long. It is a small tool doing one thing, written by hand; gratitude, it turns out, is easy to record and hard to make anyone read.
