---
title: "Moving a GitHub Pages site to a custom domain without losing Google rankings"
description: "The exact order I used to move ramniwas08.github.io to ramniwas.in: DNS records, GitHub Pages settings, HTTPS, canonicals, Search Console change of address and Bing."
date: 2026-12-26
tags: github, seo, dns, webdev
cover_image: https://ramniwas.in/blog/covers/github-pages-custom-domain-without-losing-rankings.webp
cover_alt: "DNS records for GitHub Pages and a 301 redirect from ramniwas08.github.io to ramniwas.in"
---

For a long time my portfolio lived at `ramniwas08.github.io`, and it was doing fine on Google, number one for my own name. But a github.io address doesn't look great on a visiting card, so I bought `ramniwas.in`. The scary part was losing the rankings I already had.

It took one afternoon. And honestly, the order of the steps mattered more than any single step, so here they are in the order I did them.

## 1. Set DNS first, and wait for it

GitHub Pages serves apex domains from four IP addresses. At the registrar I replaced the parking record with four `A` records for `@`:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | ramniwas08.github.io |

Then I waited. I kept running `dig +short ramniwas.in A @8.8.8.8` until it came back with those four addresses. A fresh `.in` domain took a few minutes to show up. Don't rush this bit: switch the site before DNS works and GitHub starts redirecting your old URL to a domain that doesn't open yet. Google sees a wall of errors.

## 2. Change every URL in the code before you switch

Search engines read the canonical URL, the sitemap and the structured data. I replaced the old host everywhere in one commit: `metadataBase`, canonicals, `sitemap.xml`, `robots.txt`, JSON-LD, the RSS feed, `llms.txt` and the IndexNow step in the deploy workflow. A build check confirms that every exported page has the new canonical and is in the sitemap.

## 3. Turn on the custom domain and HTTPS

My site deploys through GitHub Actions, so a `CNAME` file in the repository is not used. I set the domain in the Pages settings, which you can also do from the command line:

```bash
gh api -X PUT repos/OWNER/OWNER.github.io/pages -f cname=ramniwas.in
gh api -X PUT repos/OWNER/OWNER.github.io/pages -F https_enforced=true
```

GitHub issued a certificate for both `ramniwas.in` and `www.ramniwas.in` within minutes. After HTTPS was enforced, plain `http://` requests started returning a 301 to `https://` a couple of minutes later.

## 4. Check the redirects page by page

For a user site, GitHub now answers every old URL with a 301 to the same path on the new domain. I checked the home page, a blog post and two project sites hosted under the same account:

```bash
curl -sL -o /dev/null -w "%{url_effective}\n" https://ramniwas08.github.io/blog/app-banwane-ka-kharcha/
```

Each one landed on the matching `ramniwas.in` page. Keep the old repository and its name, because that repository is what serves the redirects.

## 5. Tell Google and Bing

- **Google Search Console:** I added `ramniwas.in` as a Domain property and verified it with a DNS TXT record. The first try failed, which had me worried for a minute, but it was just Google's resolver holding on to old records. Same button, few minutes later, it passed. Then I submitted the sitemap and ran **Change of address** from the old property. Validation checks the homepage redirect and that you own both sites.
- **Bing Webmaster Tools:** I added the new site and verified it with the same `BingSiteAuth.xml` file the old site already served, then submitted the sitemap. IndexNow sends every URL to Bing on each deploy.
- **URL Inspection:** for the most important pages I used **Request indexing**, which Google limits to about ten a day.

## 6. Update the links you control

Old links still work through the redirect, but direct links are stronger. I changed the website field on my Google Business Profile, GitHub profile, LinkedIn and the GitHub profile README.

## What to expect

For the first couple of days `site:ramniwas.in` showed zero results, which is unnerving. Then Google picked up 99 pages in about two days. Expect a few weeks of old and new URLs mixed together in results. The old ones redirect, so visitors end up in the right place either way, and the rankings shift over as Google recrawls.

If you need the same move for your own site, see my [SEO services](https://ramniwas.in/services/seo-services/).
