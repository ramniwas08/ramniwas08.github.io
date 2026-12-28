---
title: "The four lines that changed my app portfolio"
description: "Follow a Packly listing edit through a scheduled GitHub Actions job, a JSON diff and a static Next.js deployment."
date: 2026-12-16
tags: githubactions, nextjs, flutter, webdev
cover_image: https://ramniwas.in/blog/covers/self-updating-app-portfolio-github-actions.webp
cover_alt: "Git diff of store-catalog.json changing the Packly summary, with the GitHub Actions schedule"
---

[Commit 53f217d](https://github.com/ramniwas08/ramniwas.in/commit/53f217d2d1a662161bf451f2acf80d4a515f12b1) has four additions and four deletions. The bot touched one file, `data/store-catalog.json`. On the page, the useful part of that diff was just a few words.

“Sell packs” became “Sell 3-packs, 6-packs and build-your-own boxes”. Tiny change. But a shop owner could finally tell what Packly meant by a pack.

Two lines held the summary and description. The other two recorded when the entry and the catalogue changed. Those timestamps are the easiest part of this job to get wrong.

## The timestamp trap

My [apps page](https://ramniwas.in/apps/) is a static export. GitHub Actions schedules a check at minutes 17 and 47 past each hour. If the script stamped every record with the time it fetched it, every run would have a diff. I'd be rebuilding the entire site to announce that nothing had happened.

So the script compares the listing fields first. An unchanged entry keeps its previous timestamp. A scheduled run with no catalogue changes can skip the deployment. The schedule gives the job two chances an hour to start. It doesn't promise a store edit will be live within thirty minutes.

## When one store goes quiet

The script checks Google Play, Apple's App Store and the Shopify App Store. The Shopify lookup starts with the partner listing. The page reads the saved catalogue and local artwork, so opening the portfolio doesn't require three live store requests.

I use `Promise.allSettled` to see which lookups completed. Say Google Play times out while Shopify returns a new description. I want that Packly edit to go through, and I want the Android apps to stay exactly where they were. The failed source keeps its last good entries. If every lookup fails, the job stops.

## Where I look when the page is stale

First I check the catalogue diff. If the new wording is there, the fetch worked. Then I look at the workflow's publish decision. Saving the bot's change and deploying the site are separate steps. A template edit still needs to ship even on a day when every app description stayed the same.

That little December diff is a useful example to keep around. It shows what a routine update should look like, right down to the two dates.

[Ask me about syncing a catalogue](https://wa.me/917424891134)
