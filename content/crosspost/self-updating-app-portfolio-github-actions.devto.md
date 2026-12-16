---
title: "A developer portfolio that updates itself from Google Play, the App Store and Shopify"
published: false
description: "How my static Next.js portfolio checks Google Play, the Apple App Store and the Shopify App Store every 30 minutes with GitHub Actions, keeps the last good data when a store fails, and only redeploys when something changed."
tags: githubactions, nextjs, flutter, webdev
canonical_url: https://ramniwas08.github.io/blog/self-updating-app-portfolio-github-actions/
---

I publish apps in three places: Google Play, the Apple App Store and the Shopify App Store. My portfolio used to list them by hand, so it was always a little out of date: a new screenshot here, a renamed app there, a new release nobody added.

Now the site keeps itself current. It is a static Next.js site on GitHub Pages, and a GitHub Actions workflow refreshes the app catalog every 30 minutes. Here is how it works and what I had to get right.

## The shape of it

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: '17,47 * * * *'
  workflow_dispatch:
```

Each run does four things:

1. **Discover** every public listing from the three stores.
2. **Download artwork** (icons and up to three screenshots) and re-encode it locally.
3. **Commit** the catalog JSON and images if anything changed.
4. **Build and deploy** only when the catalog changed, or when the run was a real push.

Running at minute 17 and 47 instead of `:00` and `:30` avoids the top-of-the-hour rush, when GitHub delays lots of scheduled jobs.

## One source per store

Each store is a function that returns normalised rows (`id`, `platform`, `title`, `url`, `summary`, `icon`, `screenshots`):

- **Apple:** the public iTunes lookup endpoint with my developer (artist) id and `entity=software`, for the US and India storefronts.
- **Google Play:** the `google-play-scraper` package's `developer()` call. Every returned app is checked to be from my developer id before it is trusted.
- **Shopify:** my partner page on the Shopify App Store is parsed for app links (following pagination, with a hard page cap), then each app page is parsed for its listing.

Every store has a sanity limit. If a store suddenly returns 200 apps, the run fails loudly instead of publishing something strange.

## Never publish a broken catalog

Scrapers break. A store changes its HTML, an endpoint times out, a rate limit kicks in. The rule is simple: **a failing store must never empty the website.**

```js
const results = await Promise.allSettled([android(), apple(), shopify()]);
```

`Promise.allSettled` lets each store succeed or fail on its own. A failed store logs a GitHub warning and its previous listings are kept from the last good snapshot. Only if **all three** fail does the run stop, and the live site stays exactly as it was.

Network calls retry up to three times with a short backoff, time out after 25 seconds, and refuse redirects.

## Artwork, safely

Store artwork is downloaded and re-encoded with `sharp`, so the site serves small local JPEGs instead of hot-linking store CDNs:

- URLs must be on an allowlist of store CDN hosts.
- The response must be an `image/*` content type.
- Downloads are capped at 10 MB, counted while streaming as well as from the header.
- `sharp` gets a pixel limit, resizes (192 px icons, 800 px screenshots), and writes to a temp file that is renamed into place.

An image is only re-downloaded when its source URL changed or the local file is missing, so most runs fetch nothing.

## Only redeploy when something changed

The catalog stores an `updatedAt` per listing that only moves when the listing's content actually changed. The workflow compares the new catalog with the committed one and sets an output:

```bash
if [ "$CATALOG_CHANGED" = 'true' ] || [ "$TRIGGER" != 'schedule' ]; then
  echo 'publish=true' >> "$GITHUB_OUTPUT"
fi
```

Most scheduled runs finish in about 20 seconds without building anything. A push to `main` always builds and deploys.

## Keeping the schedule alive

GitHub disables scheduled workflows in a repository with no activity for 60 days. A store catalog that rarely changes can go quiet for that long. So the sync writes a small maintenance file at least every 28 days, which gives the bot a commit to make and keeps the schedule running.

## Telling search engines

After each deploy, the workflow reads the live sitemap and sends every URL to **IndexNow**, which Bing and other engines use to pick up changes quickly. That step has `continue-on-error: true`, so a ping failure never fails a deploy.

## Was it worth it?

Yes. When I ship an update, the portfolio shows the new icon, screenshots and description within half an hour, with no manual step. Every app also gets its own detail page with structured data, which helps search engines connect the apps to me.

The pattern works for any site that showcases things that live somewhere else: GitHub repos, YouTube videos, Dribbble shots, npm packages. Fetch on a schedule, keep the last good copy, and redeploy only when something changed.

*I'm Ramniwas Saharan, a Flutter, Shopify and Next.js developer from Rajasthan, India. I build apps and websites for clients worldwide. [See the live catalog](https://ramniwas08.github.io/apps/) or [message me on WhatsApp](https://wa.me/917424891134).*
