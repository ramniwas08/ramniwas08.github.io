---
title: "SEO for a static Next.js site: the checklist behind ramniwas.in"
description: "What I set up on my own Next.js static export so Google, Bing and AI search can read it: canonical URLs, sitemap, structured data, hreflang, html lang, IndexNow and Search Console."
date: 2026-12-28
tags: nextjs, seo, webdev, react
cover_image: https://ramniwas.in/blog/covers/nextjs-static-site-seo-checklist.webp
cover_alt: "Checklist for a static Next.js site: metadata, sitemap, JSON-LD, hreflang, html lang and IndexNow, next to a search result for ramniwas.in"
---

The site you're reading is a plain Next.js static export sitting on GitHub Pages. There's no server and no database, and hosting costs me nothing. It still comes up first when you search my name, and when I moved it to ramniwas.in, Google was showing 99 of its pages about two days later.

People sometimes assume a free static site can't do proper SEO. It can. A static site is already fast, which is half the battle. The other half is a list of small things, and this is mine.

## 1. The export settings

```js
// next.config.mjs
export default { output: 'export', trailingSlash: true, images: { unoptimized: true } };
```

`trailingSlash: true` turns every page into a folder with an `index.html`, which GitHub Pages serves cleanly. Whatever style you pick, stick to it. Linking to `/about` in one place and `/about/` in another just makes Google do extra work.

## 2. Every page gets its own title, description and canonical

In the App Router each page exports `metadata` (or `generateMetadata`). I set `metadataBase` once in the root layout, then every page says who it is:

```js
export const metadata = {
  title: { absolute: 'Flutter App Developer in India — Ramniwas Saharan' },
  description: 'Senior Flutter developer with 10+ apps on Google Play and the App Store.',
  alternates: { canonical: '/services/flutter-app-developer/' },
};
```

Notice the title starts with what someone would type, and my name comes last. Brand-first titles look nice and get fewer clicks.

## 3. The sitemap builds itself

`app/sitemap.js` reads the same data arrays that generate the service, location and blog pages. Add a page, and it's in the sitemap. I also made the build fail if a page is missing from it, because I don't trust myself to remember.

## 4. Structured data, so machines know who you are

The root layout has JSON-LD for a `Person`: name, photo, job, where I'm based, skills, and links to GitHub, LinkedIn, Play Store and App Store (`sameAs`). Service pages add `ProfessionalService` and `FAQPage`, blog posts add `BlogPosting` with me as author.

This is the bit that helps Google, and AI assistants, connect "Ramniwas Saharan" to this site and to the apps.

## 5. Hindi and English, done right

Every English post here has a Hindi version, and both point at each other through `alternates.languages`, which Next turns into `hreflang` tags.

One annoying catch with static export: the root layout renders `<html lang="en">` on every page, Hindi ones included. My fix is a tiny script that runs after `next build` and switches those pages to `lang="hi"`. And yes, the build check fails if it misses one.

## 6. robots.txt and llms.txt

`robots.txt` lets search and AI crawlers in and points them to the sitemap. I also keep a plain `llms.txt` that says who I am, what I build and which pages matter. It's a short text file. It costs nothing to have.

## 7. Tell search engines when things change

The deploy workflow pings IndexNow with the changed URLs after every push, so Bing hears about updates the same day.

For Google, I use a Domain property in Search Console. After a big change I resubmit the sitemap and request indexing for the pages I care about most. Google only lets you do around ten of those a day, so pick carefully.

## 8. Let CI catch SEO mistakes

Before anything deploys, a script opens the exported HTML and checks canonicals, sitemap entries, language links and the `lang` attribute. If something's off, the build fails. Finding that out in CI takes a minute. Finding it in Search Console takes three weeks.

None of this makes a weak page rank. It just makes sure that when you've written something useful, search engines can find it and understand it.

If you want a fast site built like this, see my [Next.js](https://ramniwas.in/services/nextjs-developer/), [website development](https://ramniwas.in/services/website-developer/) and [SEO](https://ramniwas.in/services/seo-services/) pages.
