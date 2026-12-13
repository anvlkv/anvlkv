---
title: "Slower than the game"
date: 2026-10-08
summary: "A Tauri wrapper so a lesson could begin without a network — the wrapper was the easy part."
tags: ["tauri", "accessibility", "product", "open source"]
projects: ["blockly-games-offline"]
---

A tool is only as good as the moment it arrives. A lesson cannot begin while the scenery is still being carried in; the mind to be taught has already wandered. Where scarcely anything online works without a VPN — and teaching another to use one is itself against the law — a page that must reach the network does not exist in a classroom. So [`blockly-games-offline`](https://github.com/anvlkv/blockly-games-offline) exists: Blockly Games wrapped in Tauri, Rust and JavaScript, by an agent, in five commits, so that a lesson at least begins.

The wrapper proved the small part; making a static site behave when served from a local origin — persuading it that it had an address, that its files were where it expected them — took more patience than packaging did. And a game written for children runs at its author's confidence, so the fork of `blockly-games` acquired a slider for slowing it down: a stop for the student who must think before the next step arrives.

None of it went upstream; a change made for one pupil is a courtesy, not a feature.

The lesson is modest: the best curriculum is the one already present when teaching starts.
