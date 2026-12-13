---
title: "Analysis, and its explanation"
date: 2026-12-10
summary: "A workbench that analyses a recording and explains it, built by an agent under the eye of tests."
tags: ["audio", "tauri", "solid", "agent"]
projects: ["hey-listen"]
---

The ear is a noble instrument, but it reports; it does not explain. Ask it what happened in a recording and it says that something did — ask why, and it falls silent. Most listening tools take after the ear.

`hey-listen` began as a gap before it became a curiosity — analysis and DSP in one workbench, the gap making the curiosity affordable. Coming fresh to audio, one could not use the thing without asking what it meant, so it had to analyse and explain in one breath: the same passage of analysis now exists three times over, done by hand, done by an agent, and taught back to a hand by the agent.

<div style="padding:56.25% 0 0 0;position:relative;"><iframe src="https://vimeo.com/showcase/12527944/embed2" title="Video guide: the same audio analysis performed by hand, by an agent, and taught back to a hand" allow="autoplay; fullscreen; picture-in-picture; gyroscope; accelerometer; clipboard-write; encrypted-media; web-share" frameborder="0" loading="lazy" style="position:absolute;top:0;left:0;width:100%;height:100%;"></iframe></div>

*Three times over: by hand, by agent, taught back.*

The mathematics was expected to be the difficulty; the suspicion fell instead on the agent, which was expected to make a mess. The way out was end-to-end tests, and then more of them, until they had displaced the manual's chapters.

A hundred and forty thousand lines, a hundred and thirty-five test files, CI to hold them, and agent authorship stated plainly. It is turned now on birdsong for a game not yet made: an instrument that explains itself is the difference between hearing a thing and knowing it, and the explanation outlasts the sound.
