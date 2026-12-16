---
title: "Building Aurelien, a Shopify fashion theme on Skeleton: lessons from 94 design references and 4 QA stores"
published: false
description: "How I'm building Aurelien, an editorial fashion theme for Shopify, on Shopify's Skeleton theme: lean architecture, no app or backend dependencies, honest demo content, and testing across four QA development stores."
tags: shopify, liquid, webdev, css
canonical_url: https://ramniwas08.github.io/blog/aurelien-shopify-theme-skeleton/
---

**Aurelien** is an editorial fashion theme for Shopify that I'm building for the Shopify Theme Store: warm ivory backgrounds, dark espresso text, serif headings and plenty of whitespace. It isn't submitted yet, so this is a build log rather than a launch post. There is a [public setup guide](https://ramniwas08.github.io/aurelien-theme-guide/) for merchants.

## Starting point: Skeleton, not a big theme

My first attempt started from Shopify's Horizon theme. It worked, but a big existing theme comes with a lot of features, settings and files you then have to understand, keep or remove. I threw that version out and started again from **Shopify's Skeleton theme**, a minimal base that follows Shopify's theme architecture and nothing else.

The rule for the code is to add a file only when Shopify's architecture needs one:

- Templates are JSON and only arrange sections.
- Each section a merchant can configure is one section file, as Shopify expects.
- Snippets are only for markup reused in more than one place.
- Shared CSS and JavaScript live in the theme assets, not one stylesheet per section.

## Designs as the source of truth

The design set covers desktop pages, mobile pages, drawers and states: **94 AURELIEN reference images**, out of 96 reviewed (two belonged to a different brand and were set aside). The homepage is the master. Its header, colours, type, spacing, buttons and footer carry through every other template.

Before writing code I audited every image and wrote down what was missing. The mockups had no designs for things like newsletter success and error states, so those use Shopify-native, accessible behaviour instead of invented screens.

## Version 1: no apps, no backend

To be easy to install and approve, version 1 of Aurelien uses only what Shopify and the theme provide:

- No paid apps, no Shopify Plus-only features, no external backend.
- No built-in wishlist or product comparison. Those should come from compatible apps the merchant chooses.
- Gift cards, pickup, customer accounts, cookie consent and forms use Shopify's native features.

## Demo content must stay honest

Mockups are full of sample claims: free shipping over a set amount, 24/7 support, reviews, a founding story. None of that is true for a real store, so the theme reads products, prices, stock, policies and contact details from the merchant's own Shopify data and settings. Unavailable variant combinations are shown differently from variants that are really sold out, and cart totals come from Shopify, not from the theme's own maths.

## Testing on four QA stores

One demo store hides bugs. Aurelien is tested on four development stores, each set up for a different case:

| Store | What it checks |
|---|---|
| Empty | No products, no collections: every section needs a graceful empty state |
| Catalog | A full catalog: collection pages, filters, pagination |
| Variants | Many options and sold-out combinations |
| Mobile | Phone layouts and the mobile drawer |

Hosted tests covered country switching, filtering by decimal prices, changing variants, adding to cart and updating the cart. Theme Check runs on every change, and Lighthouse runs on Shopify's hosted preview of the final ZIP, because that is how the Theme Store will judge it.

## What I'd do the same way again

1. **Start from the smallest base** and add only what the designs need.
2. **Audit the designs before coding**, and list missing states up front.
3. **Test the empty store first.** It is where most themes break.
4. **Never hard-code what the store owns:** prices, policies, contact details and claims.

*I'm Ramniwas Saharan, a Shopify theme and app developer from Rajasthan, India, and the creator of [Packly](https://apps.shopify.com/packly-2). Need a custom Shopify theme or store? [Message me on WhatsApp](https://wa.me/917424891134).*
