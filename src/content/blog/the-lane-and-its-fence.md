---
title: "The lane and its fence"
date: 2026-12-03
summary: "A small Tauri/Solid scaffold exists to keep an agent from overreaching."
tags: ["tauri", "solid", "process", "testing"]
projects: ["tauri-solid-stack-tmpl"]
---

An agent, like any willing collaborator, is at its best when the work is small enough to be seen whole. Give it a hundred thousand lines and a free hand, and its enthusiasm curdles into haste: working things broken in the name of finishing, everything attempted at once. The lesson arrived while building [hey-listen](https://github.com/anvlkv/hey-listen) — a large, live project which, once the pattern was right, went together briskly. So the pattern became `tauri-solid-stack-tmpl`: the dull decisions — tabs, themes, two locales, an Astro landing, tests, CI — settled in advance, with guardrails.

Those guardrails held from the first attempt. A small scaffold is its own discipline; there is little enough room that overreach has nowhere to go, and a `check:template` command reports when the shape has drifted. The template is agent-coded and says so; its `AGENTS.md` addresses the agent first, the reader the fence is for.

What it declines to do deserves stating. It holds one settled shape, for the dull and useful class of application: a tool, not a game; the stack, too, is settled. Narrowness is the point, since a template meant to suit everything would guard nothing; a fence is only as useful as the field it encloses.
