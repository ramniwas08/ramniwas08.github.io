---
title: "What should a Shopify search page show before the first search?"
description: "Two empty search screens, an optional gift card form and the four development stores I use to check the Aurelien fashion theme."
date: 2026-12-16
tags: shopify, liquid, webdev, css
cover_image: https://ramniwas.in/blog/covers/aurelien-shopify-theme-skeleton.webp
cover_alt: "Wireframe of a Shopify theme search page before the first search, with popular searches and recently viewed products"
---

Try this. Open the search page and leave the box empty. Then type something that matches nothing at all. Both screens show zero products. But only one of those shoppers actually tried to find something, and they shouldn't get the same screen.

That distinction ended up in `sections/collection.liquid` in Aurelien. Search and collections share a grid, so a single check for zero results would be tempting. It would also tell a visitor their search failed before they'd touched the keyboard.

## The first five collections

At the start of a search I give the visitor collections to explore. After an unsuccessful query I give them suggestions for trying again. The first screen has its own state, `search_start`.

Even that small row of collection links needs a rule. A merchant can have several collections set up and only one with products. I check `entry.all_products_count > 0` before counting a link towards the limit of five. Taking the first five collections and then dropping the empty ones could hide the only useful link in position six.

## What the reference images left out

I started with Horizon and moved to Skeleton. For the visual direction I kept 94 of 96 references, dropping two from a different brand. They were useful for judging how much space a photograph should take. They couldn't tell me what to submit when someone changes their mind about sending a gift card.

On the product page the recipient inputs stay disabled until the buyer opts in. Try entering an email and then unticking the option. Hiding the fields with CSS alone would leave the browser free to submit that address.

A size selector has a similar wrinkle. A blue medium that sold out and a blue medium the merchant never made both stop the sale. Only one is a real variant.

## Four stores, four different questions

- **Empty** — What can someone do before the merchant adds a catalogue?
- **Catalog** — Can a shopper reach a populated collection even when earlier ones are empty?
- **Variants** — Does the size picker distinguish a missing combination from a sold-out one?
- **Mobile** — With the keyboard open, can someone edit a failed search and try again?

The [Aurelien theme guide](https://ramniwas.in/aurelien-theme-guide/) covers the theme setup. For a different variant problem, [Packly](https://apps.shopify.com/packly-2) lets a shopper choose a colour for each item in a pack.

[Send me a theme question](https://wa.me/917424891134)
