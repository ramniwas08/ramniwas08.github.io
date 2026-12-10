# Ramniwas Saharan — personal website

A light, responsive developer portfolio. Built with Next.js, React, GSAP and Lenis, exported as static HTML and hosted on GitHub Pages.

Live: https://ramniwas08.github.io/

## Run

`npm ci` then `npm run dev`. `npm run build` exports the website to `out/`.

Push to `main` to publish through the GitHub Pages workflow. Keep the Google verification file in `public/`.

## Content sources

Content was checked on 10 December 2026 against Ramniwas's GitHub profile and existing public portfolio, Packly's Shopify listing, TapCardo's website and store listings, and Aurelien's public support website. No private project code or credentials are published.

- https://github.com/ramniwas08
- https://github.com/ramniwas08/portfolio
- https://apps.shopify.com/packly-2
- https://tapcardo.com/
- https://play.google.com/store/apps/details?id=com.scratchgo.rewards
- https://apps.apple.com/app/id6758565065
- https://ramniwas08.github.io/aurelien-theme-guide/

## Contact

- Email: ramniwassharan902@gmail.com
- Instagram: https://instagram.com/ramniwas_s08
- WhatsApp: https://wa.me/917424891134

## App directory

The app catalog lives in `data/apps.js`. `/apps/` and five detail pages are statically generated with official store icons, screenshots, platform-specific names and listing links. School apps are described as published on the account rather than claiming sole authorship. `app/sitemap.js` generates the sitemap from the same catalog.

Public developer accounts checked: Google Play `6815983645397372420` (three Android listings) and Apple `1872939489` (three iOS listings). ScratchGo on Android and TapCardo on iOS are presented together with their current platform-specific names.

## Automatic store discovery

GitHub Actions checks public listings at minutes 17 and 47 of every UTC hour, on a push to main, or via a manual run of **Sync apps and publish website**. It is polling, not instantaneous: store caching, country availability and GitHub queue delays can add time. No private API credentials are required.

Sources in `data/store-sources.json`: Google Play developer 6815983645397372420 and Apple artist 1872939489, both US and India, plus the Shopify public developer page. Shopify's profile is re-resolved from a known live app's verified developer link. Google Play pagination and Shopify page traversal have guards against silently publishing incomplete results.

`npm run sync:apps` updates `data/store-catalog.json` and artwork in `public/store-assets/`. `data/apps.js` merges it with editorial entries in `data/curated-apps.js`. Known cross-platform mappings keep existing page URLs. New apps are never merged by name alone. New page URLs use stable store IDs. Existing editorial copy stays curated; newly discovered apps use official listing text. Store titles, links and artwork refresh automatically.

Each new public listing gets a card, detail page, images and sitemap entry. Changed data is committed and built/deployed in the same workflow. Unchanged scheduled runs skip publishing. A maintenance commit every 28 days keeps the repository active to avoid GitHub's scheduled-workflow inactivity rule.

If one store fails or returns empty/malformed data, its last known good entries stay and other stores can update. If every store fails, the workflow fails without publishing. Missing or delisted apps are not automatically removed; review removals manually. Public store parser changes can require maintenance. Each run includes per-store summaries and warnings in Actions.

To force a check, open Actions, select **Sync apps and publish website**, then **Run workflow**. `npm test` covers matching, duplicate prevention, publisher identity, changed Shopify handles, retention, and artwork URL restrictions. Artwork comes only from allowlisted HTTPS store CDNs with size limits and JPEG re-encoding.
