---
title: "What the eye leaves to the ear"
date: 2026-05-05
summary: "Visual snapshots of FunDSP audio units, and the sound the picture cannot confirm."
tags: ["rust", "audio", "dsp", "testing"]
projects: ["insta-fun"]
---

The eye is quick, and it leaves a record; the ear is subtler, but its testimony does not keep. Music is made for the ear, yet the ear is the hardest witness to summon into a test.

`insta-fun` began for a homely reason: building `red-siren`, one wanted to understand one's own FunDSP audio units, and trusted the eye enough to make the sound visible. Each unit's output is rendered to SVG and to WAV, and `insta` snapshots both — six and a half thousand lines of Rust, [published to crates.io](https://crates.io/crates/insta-fun).

Sight was expected to settle the matter, and settled half of it. The eye reads the envelope, the shape of a wave, a change from one render to the next; it cannot say whether a thing sounds as it was meant to. So the WAV was kept, and the two were read together. Neither, alone, sufficed.

The difficulty, unglamorous and plain, is that `insta` keeps binary snapshots, and so there is no diff to read: a reviewer opens two SVGs side by side, or listens to two recordings, while [a gallery of every unit's snapshot](https://anvlkv.github.io/insta-fun) documents what each should sound like. Through 0.x and 1.x the crate was hand-built; Copilot arrived later, and under review. An instrument that shows the sound is not yet one that says what changed; that, rather than the pictures, is the unfinished part.
