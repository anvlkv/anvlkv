---
title: "A range, not a type"
date: 2025-11-26
summary: "A proc-macro that matches a range of typenum constants, at the compiler's expense."
tags: ["rust", "agent", "process"]
projects: ["u-num-it"]
---

Repetition is a tax paid twice: in the writing, and in the reading. A match over every numeral from minus five to five, each arm naming its own `typenum` constant, is that tax paid in full; it is what one wrote, until it was not.

`u-num-it` exists because `red-siren`, built on FunDSP, needed a range matched and not a single type. Nothing else was attempted — not an expanded `macro_rules!`, not a blanket impl — the proc-macro being the only method one would tolerate. It takes `-5..5`, or an array, and yields a match whose arms are keyed `N`, `False`, `P`, with `NumType` bound to the constant matched:

```rust
let y = u_num_it::u_num_it!(-5..5, match x {
    N => NumType::to_int(),
    False => NumType::to_u8() as isize,
    P => NumType::to_int(),
});
```

The zero arm is the wrinkle: `False` is `B0`, a Bit and not an Integer, so it is cast rather than converted. Six hundred lines, CI, [a published crate](https://crates.io/crates/u-num-it); the first version was hand-written and found good enough for an agent to extend, which ten of its thirty-one commits testify to. The objection stands: a wide range becomes many arms, and the compiler pays for the convenience — a trade one may accept or decline, not one this crate settles. Every shortcut, it seems, moves the labour to another ledger.
