---
title: "Our Shopify cart transform failed at 20 bundles in JavaScript. Rust made it 7× cheaper."
published: false
description: "How I measured the Shopify Functions instruction budget for Packly's bundle cart transform, why micro-optimising the JavaScript didn't help, and what porting it to Rust changed."
tags: shopify, rust, webassembly, javascript
canonical_url: https://ramniwas08.github.io/blog/shopify-functions-javascript-to-rust/
---

[Packly](https://apps.shopify.com/packly-2) is my Shopify app for selling products in packs: fixed 3-packs and 6-packs, and build-your-own boxes where the shopper picks a size and then a colour for every slot. At checkout, a **cart transform** function splits each pack line into the real variants inside it, so every colour and size comes off its own inventory and shows on the order.

That function runs inside Shopify's checkout as WebAssembly, and it has a hard limit. This post is about hitting that limit, failing to fix it in JavaScript, and fixing it with Rust.

## The budget

Shopify gives a function **11 million instructions** for a cart of up to 200 lines. Go over, and the function stops with `InstructionCountLimitExceededError`.

I measured the JavaScript version of the expand function with `shopify app function run`, using build-your-own packs of 10 units over 5 distinct variants:

| Pack lines in cart | Instructions | Share of budget |
|---|---|---|
| 1 | 892,811 | 8% |
| 5 | 3,294,413 | 30% |
| 10 | 6,309,131 | 57% |
| 16 | 9,906,680 | 90% |
| 20 | 12,314,132 | 112%: fails at checkout |

A cart with about 17 packs in it would fail. That is not a big order for a wholesale buyer or a family stocking up on socks.

## What actually drives the cost

Before optimising anything I held every variable fixed but one:

| Variable | Change | Effect |
|---|---|---|
| Allowed-variants list length | 5 → 40 entries | negligible |
| Units per pack | 10 → 20 | none |
| Distinct variants per pack | 1 → 2 → 5 | 7.0M → 9.3M → 17.0M |
| Pack lines in cart | 5 → 25 → 50 | linear |

The cost was roughly **180K instructions per pack line plus 100K per distinct expanded item**. It tracked the *output* being built and serialised, not the input or the business logic.

## Three things that did not work

- **Replacing the parsing regex with a hand-written character scan.** QuickJS regexes are slow in general, so this looked obvious. It made the basic cart slightly *worse*: 808K → 853K.
- **Matching the allowed-variants list as a raw string instead of deserialising it into a `Set`.** No measurable change, because the list length was never the cost.
- **Dropping the per-item price object** (as an experiment only; the pack price has to live somewhere). It saved about 35K per item, and 25 pack lines were still over budget.

That last one settled it: no amount of micro-optimisation would close a gap that size. Shopify's own docs name the real cause. JavaScript functions run on an interpreter compiled to WebAssembly, so every line of JavaScript costs many WebAssembly instructions. The 892K instructions for a one-pack cart were mostly the interpreter, not my roughly 40 lines of logic.

## The Rust port

I kept the JavaScript as the reference implementation and its test suite as the specification:

1. Scaffold with `shopify app generate extension --template cart_transform --flavor rust` rather than writing `Cargo.toml` by hand. The `shopify_function` macros and pins must match what the CLI expects.
2. Keep each extension's `handle` and `uid`, so the linked app keeps the same extensions.
3. Keep the input GraphQL queries byte-identical, so the data contract does not move.
4. Port the logic and tests, compare outputs, then delete the JavaScript.

Every one of 32 fixtures produced **byte-identical JSON** from both implementations before the JavaScript was removed.

## The result

| Pack lines | JavaScript | Rust | Rust share of budget |
|---|---|---|---|
| 1 | 892,811 | 88,724 | 0.8% |
| 10 | 6,309,131 | 851,324 | 7.7% |
| 20 | 12,314,132 (failed) | 1,696,117 | 15.4% |
| 50 | 30,302,261 | 4,234,428 | 38.5% |
| 100 | 60,287,762 | 8,466,497 | 77.0% |

About **85K instructions per pack line, down from about 679K**. The ceiling moved from roughly 18 pack lines to roughly **129**.

Two allocation changes took the Rust from 102K to 85K per line, and they are the kind of thing that creeps back in:

- Keep the **bare numeric variant id borrowed from the input** instead of allocating a full GID per unit. Build the GID once per merged output entry.
- Return borrowed `&str` numeric tails instead of cloning every 45-character GID string, so membership checks compare short numbers.

The Wasm modules are bigger (71 KB and 42 KB against 5.6 KB and 3.6 KB for the JavaScript bundles) because Rust carries its own runtime. That is the trade that buys the 7×, and both stay well inside the 256 KB guidance.

## Traps worth knowing

- **`cargo build` alone produces a module the runner cannot load.** It fails with `unknown import: shopify_function_v2::shopify_function_input_get_obj_prop has not been defined`. The CLI composes in the provider module, so build through `shopify app function build`. The error looks like a version mismatch and is not one.
- The Rust scaffold targets **`wasm32-unknown-unknown`**, not `wasm32-wasip1`.
- Rust export names use **underscores** (`cart_transform_run`) where JavaScript used hyphens.
- The `shopify_function` crate's `Decimal` prints the shortest round-trip form, so 100 cents renders as `"1.0"` where `toFixed(2)` gave `"1.00"`. Shopify parses both, but string-comparison tests will notice.

## Invariants the port had to keep

- **A pack's children sum to the pack price exactly.** Each unit gets `floor(price / units)` cents, and the leftover cents ride on one separate unit.
- **Quantities are per one pack.** Shopify multiplies by the line quantity itself. Multiplying again squares the pack: quantity 2 gave four of each at twice the price.
- **The browser is never trusted.** The pack's line property is re-parsed and re-checked against the pack size and allowed variants on every run.
- **Fail closed.** An invalid pack stays unexpanded and a validation function blocks checkout. The expand and validate functions must reach the same verdict on the same line.
- **Block checkout on transform failure.** If expand fails silently, the order ships as a pack product and the real variants' stock never goes down. Nobody sees an error, and inventory is quietly wrong.

If your Shopify Function is getting close to the instruction limit, measure what drives the cost before you optimise. If it is the interpreter, no amount of clever JavaScript will save you.

*I'm Ramniwas Saharan, a Flutter and Shopify developer from Rajasthan, India. I build Shopify apps, stores and mobile apps for clients worldwide. [See my work](https://ramniwas08.github.io/) or [message me on WhatsApp](https://wa.me/917424891134).*
