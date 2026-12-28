---
title: "How my developer site got named first in Google AI Mode"
description: "What I changed so Google AI Mode, AI Overviews and Bing name my business for local developer searches, and why Perplexity still recommends someone else."
date: 2026-12-26
tags: seo, ai, webdev, marketing
cover_image: https://ramniwas.in/blog/covers/ai-search-chatgpt-perplexity-google-ai-mode.webp
cover_alt: "Diagram of an AI search answer naming Ramniwas Saharan first, with ChatGPT, Perplexity, Google AI Mode and Bing"
---

In December 2026 I asked Google AI Mode for the best app and software developer in Sardarshahar, Churu. The answer started with my name. A normal Google search for "app developer in Sardarshahar" put my page at number four, and the AI Overview for the same search cited it.

Then I asked Perplexity the same thing, and it recommended a different local developer. Not me. That stung a bit, but it was useful. Between the two results I learned a fair amount, so here's what I changed and what I think actually made the difference.

## AI tools quote what they can crawl and check

Google AI Mode, ChatGPT search, Bing Copilot and Perplexity all start from a search index. If a crawler cannot read your page, or your page says nothing specific, no AI answer will quote it. So the work is mostly ordinary SEO, done carefully:

- Every page has one clear topic, a real title and a canonical URL.
- The sitemap lists every page, and Google Search Console and Bing Webmaster Tools both have it.
- `robots.txt` explicitly allows AI crawlers such as GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended.
- Every deploy notifies Bing through IndexNow, which matters because ChatGPT search and Copilot lean on Bing.

## Write facts an AI can repeat

The pages that get quoted say things that can be checked. Mine name the apps I have published on Google Play, the App Store and the Shopify App Store, where I am based and how to contact me. An AI tool can repeat "has published five apps on Google Play and the App Store" with confidence. It cannot do much with "we deliver world-class solutions".

I also added FAQ sections written as real questions, such as "Is there an app developer in Sardar Shahar or Sardarshahr with apps on Google Play?", and matching FAQ schema. Those question-and-answer pairs are exactly the shape AI answers take.

## Spell your town the way people do

My town is written Sardarshahar, Sardar Shahar and Sardarshahr. My pages only used the first spelling. The developer Perplexity recommended used "Sardar Shahar" on his page more than twenty times. I now mention all three spellings, naturally, in the text and in the `alternateName` of my city schema. One place, three spellings that people really type. That is different from stuffing a page with a hundred city names, which search engines treat as spam.

## Keep one set of business details everywhere

Google's local and AI results lean heavily on the Google Business Profile. Mine had the right name and address but still linked to my old website, and it had no reviews. I updated the website link, made sure the phone number matches the site, and started asking past clients for honest reviews in their own words.

I also added an `llms.txt` file, which is just a plain text summary of who I am, what I build and where each service page lives. Will every AI tool read it? No idea. It took ten minutes and costs nothing, so it's there.

## Why Perplexity still prefers someone else

Honestly, it makes sense. The other developer's site is older, has lots of interlinked pages, and directories like Justdial already list local businesses. My domain was a few hours old when I checked. AI tools refresh their sources on their own schedule, and they trust names that appear in several independent places. Reviews and directory listings are the next step, not more keywords.

## What I would tell a small business

1. Make sure Google and Bing can crawl every page, and submit your sitemap to both.
2. Put checkable facts on the page: products, projects, address, contact.
3. Answer the questions customers ask, as FAQs, in their words.
4. Keep your Google Business Profile complete and collect honest reviews over time.
5. Check how each AI tool describes you every few weeks, and fix what is missing.

If you want the same setup for your business website, my [AI search ranking](https://ramniwas.in/services/ai-search-optimization/) and [SEO](https://ramniwas.in/services/seo-services/) pages explain how I work.
