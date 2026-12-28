---
title: "Why Packly hit the Shopify Functions limit at 20 bundles"
description: "A cart with 20 pack lines took 12.3 million instructions in JavaScript and 1.7 million in Rust. Here’s what changed and how I checked the prices."
date: 2026-12-16
tags: shopify, rust, webassembly, javascript
cover_image: https://ramniwas.in/blog/covers/shopify-functions-javascript-to-rust.webp
cover_alt: "Bar chart: 12.3 million instructions in JavaScript versus 1.7 million in Rust for a 20-line cart, against an 11 million limit"
---

Three shirts for ₹100. Which one costs ₹33.34?

That last paisa mattered when I rewrote the cart transform for [Packly](https://apps.shopify.com/packly-2). Shopify needs a price for the items inside the pack. Three lots of ₹33.33 leave the order a paisa short. Packly puts the remainder on one unit. The buyer still pays ₹100.

Now change the cart quantity to two. The function should still describe **one** pack. Shopify multiplies the result by two. An earlier version multiplied first, so two packs became four.

Those were exactly the kind of bugs I wanted nailed down before I even thought about making it faster.

## The cart that crossed the line

I ran a series of test carts with ten units per pack and five distinct choices. The budget I was measuring against was 11 million instructions. At 16 lines the JavaScript version still fit. Four more lines pushed it over.

| Pack lines | JavaScript instructions | Rust instructions |
| --- | --- | --- |
| 1 | 892,811 | 88,724 |
| 10 | 6,309,131 | 851,324 |
| 16 | 9,906,680 | 1,358,310 |
| 20 | 12,314,132 | 1,696,117 |
| 50 | 30,302,261 | 4,234,428 |
| 100 | 60,287,762 | 8,466,497 |

These are local benchmark counts. They tell me how much work the function did. They can't tell a shopper how many seconds checkout will take.

## Why I stopped working on the parser

In a smaller experiment I tried scanning the input by hand. The count went from roughly 808,000 to 853,000. I'd made the code harder to follow and spent more instructions.

Changing the test data was more informative. Going from ten units to twenty barely moved one run, from 16.98 million to 16.97 million. Changing the number of distinct selections from one to two to five moved it from about 7 million to 9.3 million to 17 million. Ten identical shirts and ten shirts in five colours put very different demands on the same code.

## What had to survive the port

I compared the JSON output for 32 fixtures. Matching totals alone would have missed a wrong variant or an extra shirt. The variant IDs, quantities and price allocations all had to agree.

There was another boundary to check. The shopper's browser sends the choices in `_packly_items`. Someone can edit that property. The function checks the allowed variants and the pack size again. An invalid selection stays unexpanded and validation blocks checkout. Otherwise the order could carry the parent pack while the stock for the actual shirts never moves.

For the 20-line cart, Rust used about one seventh as many instructions. My favourite regression case is still the cheap one. Put two ₹100 three-packs in the cart, count six shirts and check that the bill is exactly ₹200.

[How Packly handles mixed colours](https://ramniwas.in/packly/) · [Other projects](https://ramniwas.in/) · [Ask about a cart transform](https://wa.me/917424891134)
