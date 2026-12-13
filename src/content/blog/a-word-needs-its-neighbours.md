---
title: "A word needs its neighbours"
date: 2024-12-20
summary: "A prototype in clear language, and the context no single word could be explained without."
tags: ["rust", "wasm", "accessibility", "browser"]
projects: ["ya-ya"]
---

Clarity is thought a property of the sentence; it is more nearly a property of what the sentence assumes. A word apart from its neighbours is neither plain nor obscure, only unmoored.

`ya-ya` began at «Антон тут рядом», a foundation for adults on the autism spectrum, after a course in Clear Language had shown the craft belonged to the students, not the staff. The experiment was to hand it over: a Firefox add-on, Rust compiled to WASM with a Python side, which takes a paragraph, a phrase, or a word from a page and returns it in clear language — and WASM in an extension, incidentally.

The model explained more readily than it simplified, and its explanations wanted explaining in turn; the prompts only grew. Whole-page rewriting gave way to words and fragments, each carrying enough of its surroundings to mean anything. What stayed difficult was mechanical: finding the word on arbitrary pages, and placing the tooltip.

Built by hand, in twenty-two commits, and never released — a prototype, as a colleague would not have scrupled to say; [the repository](https://github.com/anvlkv/ya-ya) keeps the record. What it showed outlived it: plainness attaches not to a word but to the company it keeps.
