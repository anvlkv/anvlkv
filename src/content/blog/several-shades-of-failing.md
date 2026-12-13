---
title: "Several shades of failing"
date: 2018-07-28
summary: "A Karma reporter that gave the test run a colour, and the room its mood."
tags: ["devx", "tdd", "ux"]
projects: ["karma-hue-reporter"]
---

A test suite, whatever it says of itself, is an instrument for producing a mood; and a mood asks to be seen. Green means the day is safe, red that it is not, and the eye has the news long before the log can be read. `karma-hue-reporter` — some hundred and thirty lines, written by hand in 2018 — gave that news to the room: a Karma reporter that sets the Philips Hue lamps to the result of the run, and went to [npm](https://www.npmjs.com/package/karma-hue-reporter) under its own name.

GitHub still records it as a fork of `tmcgee123/karma-spec-reporter`, but the inheritance was nominal. A formatter of lines had to become a writer of light; the spec reporter was gutted to make room, and little of the original survived the exchange.

The first version was coarse, as first versions are: one failing test turned the whole room red, the sort of alarm that teaches one to ignore alarms. So the verdict became a scale — all passing, a bright green and permission to go home; a few failures, a comfortable light with a hint of trouble in it; more, a warmth turning unpleasant; all failing, red, unqualified.

It was finished, and then outlived by its circumstances: the Angular tests grew fewer, and the lamps stayed behind in another flat. What remains is the correction it made to the obvious — failure is rarely one colour, and a verdict without degrees is only noise.

<div style='padding:56.25% 0 0 0;position:relative;'><iframe src='https://player.vimeo.com/video/1254907105' title='Karma-hue-reporter: the Hue lamps following a test run' allow='autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share' loading='lazy' frameborder='0' style='position:absolute;top:0;left:0;width:100%;height:100%;'></iframe></div>

*The lamps following a run, forty-four seconds of it; the clip also opens [on Vimeo](https://vimeo.com/1254907105).*
