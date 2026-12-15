---
title: "A second opinion"
date: 2026-12-15
summary: "A sleepless release night, and the defect an independent reference turned up instead of praise."
tags: ["audio", "testing", "process", "i18n"]
projects: ["hey-listen"]
---

An instrument that agrees with itself has said nothing; to know whether a measurement is right, one must have it repeated by someone with no stake in the answer. `hey-listen` now submits its analyses to just such an indifferent witness: expected values computed independently with NumPy, SciPy, librosa and pyloudnorm, and published as an [accuracy table](https://anvlkv.github.io/hey-listen/accuracy/).

The exercise repaid itself unexpectedly. The disagreement lay not in `hey-listen` but in a Rust dependency whose arithmetic had long passed for reasonable; an issue was filed and a fix proposed upstream.

The night before the almost-finished v0.10.0 had gone otherwise: coverage extended while the end-to-end suite ran, the intervals filled with yoga and, in the morning, oatmeal — the honest weather of a release, not a lesson in it. Nor was the ear idle; the agent walked through bird-vocalization renders, asking what one had heard and saying what to look for, until the analysis was understood rather than merely trusted. The interface now speaks nine languages (en, ja, de, zh-CN, es, fr, pt-BR, ko, ru), translated by DeepL CLI and agent and reviewed closely, though the corrections ran to the implementation rather than the wording; the work, like the project, agent-coded.

A second opinion cannot make an instrument right; it can only earn one's trust for it.
